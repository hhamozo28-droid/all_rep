import { Pool } from "pg";
import { PgDialect } from "drizzle-orm/pg-core";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { NodePgSession } from "drizzle-orm/node-postgres/session";
import { PgSession } from "drizzle-orm/pg-core/session";
import type {
  PgPreparedQuery,
  PgQueryResultHKT,
  PgTransaction,
  PgTransactionConfig,
  PreparedQueryConfig,
} from "drizzle-orm/pg-core/session";
import { localDbDir } from "@/lib/localFiles";
import type { SyncRowError } from "./sync";
import { getLocalPendingCounts, getLocalSession } from "./local";

/**
 * Resilient database entry point.
 *
 * The app always talks to `db` (the same drizzle API as before). Under the
 * hood every query is routed through a failover session:
 *
 *  - normal mode: queries run on the original (remote) PostgreSQL pool;
 *  - if the remote database becomes unreachable (network error, Neon quota
 *    exceeded, missing DATABASE_URL, ...) the query is transparently retried
 *    on a local embedded PostgreSQL (PGlite) persisted under `.local-data/`;
 *  - while offline, local writes are captured by triggers into an outbox and
 *    uploaded files are queued locally;
 *  - the remote database is probed periodically. Once it is reachable again
 *    the queued files are uploaded and the outbox is replayed on the remote
 *    database, then normal remote mode resumes.
 */

export type DbMode = "remote" | "local";

const AVOID_REPEAT_LOG_MS = 60_000;

const AVAILABILITY_CODES = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ENOTFOUND",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "ENETDOWN",
  "ENETRESET",
  "EAI_AGAIN",
  "EPIPE",
  "PROTOCOL_CONNECTION_LOST",
  "08000",
  "08001",
  "08003",
  "08004",
  "08006",
  "08P01",
  "53000",
  "53100",
  "53200",
  "53300",
  "53400",
  "57P01",
  "57P02",
  "57P03",
]);

const AVAILABILITY_MESSAGE =
  /connection terminated|connection timeout|timeout exceeded when trying to connect|connect etimedout|connect econnrefused|getaddrinfo|econnrefused|econnreset|enotfound|ehostunreach|network is unreachable|the database system is starting up|the database system is in recovery mode|too many connections|exceeded the quota|insufficient resources|cannot connect now|cannot_connect_now|server closed the connection|client has encountered a connection error|terminating connection due to administrator command|the server closed the connection unexpectedly/i;

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

/** Walk drizzle's `cause` chain and pg's aggregate errors looking for a code/message. */
export function isAvailabilityError(error: unknown): boolean {
  const seen = new Set<unknown>();
  const queue: unknown[] = [error];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    const record = current as { code?: unknown; message?: unknown; cause?: unknown; errors?: unknown };
    if (typeof record.code === "string" && AVAILABILITY_CODES.has(record.code)) return true;
    if (typeof record.message === "string" && AVAILABILITY_MESSAGE.test(record.message)) return true;
    if (record.cause) queue.push(record.cause);
    if (Array.isArray(record.errors)) queue.push(...record.errors);
  }
  return false;
}

function localFallbackEnabled(): boolean {
  const flag = process.env.LOCAL_DB_FALLBACK?.trim().toLowerCase();
  if (flag === "0" || flag === "false" || flag === "off") return false;
  if (flag === "1" || flag === "true" || flag === "on") return true;
  // Serverless deployments have no persistent writable disk. Keep the old
  // graceful-degradation behavior unless a local directory is configured.
  if (process.env.VERCEL && !process.env.LOCAL_DATA_DIR && !process.env.LOCAL_DB_DIR) {
    return false;
  }
  return true;
}

/**
 * Explicit opt-in for local-only testing: never connect to or sync with the
 * remote database while this flag is set (e.g. LOCAL_DB_ONLY=1 in .env.local).
 */
function localOnlyMode(): boolean {
  const flag = process.env.LOCAL_DB_ONLY?.trim().toLowerCase();
  return flag === "1" || flag === "true" || flag === "on";
}

function remoteRetryMs(): number {
  const raw = Number(process.env.REMOTE_RETRY_MS ?? 30_000);
  if (!Number.isFinite(raw) || raw <= 0) return 30_000;
  return Math.min(Math.max(Math.round(raw), 1_000), 10 * 60_000);
}

type ReconnectResult =
  | {
      ok: true;
      mode: "remote";
      applied: number;
      uploads: { lessons: number; guides: number; programs: number };
      rowErrors: SyncRowError[];
    }
  | { ok: false; mode: DbMode; error: string };

type RuntimeState = {
  mode: DbMode;
  configured: boolean;
  localEnabled: boolean;
  dialect: PgDialect;
  remotePool: Pool | null;
  remoteSession: NodePgSession<Record<string, never>, Record<string, never>> | null;
  lastError: string | null;
  lastWarningAt: number;
  lastSwitchAt: string | null;
  lastSyncAt: string | null;
  lastProbeAt: number;
  lastSyncErrors: SyncRowError[];
  syncing: boolean;
  syncPromise: Promise<void> | null;
  reconnectPromise: Promise<ReconnectResult> | null;
  retryTimer: ReturnType<typeof setInterval> | null;
};

type AppDatabase = NodePgDatabase<Record<string, never>> & { $client: Pool | null };

type Runtime = {
  state: RuntimeState;
  pool: Pool | null;
  db: AppDatabase;
};

function warnUnavailable(state: RuntimeState, message: string): void {
  const now = Date.now();
  if (now - state.lastWarningAt > AVOID_REPEAT_LOG_MS) {
    state.lastWarningAt = now;
    console.warn(
      `[db] primary database unavailable (${message}); using the local fallback database instead.`,
    );
  }
}

function markRemoteUnavailable(state: RuntimeState, error: unknown): void {
  if (!state.localEnabled) return;
  const message = errorMessage(error);
  if (state.mode !== "local") {
    state.mode = "local";
    state.lastSwitchAt = new Date().toISOString();
    state.lastProbeAt = Date.now();
    state.lastError = message;
    warnUnavailable(state, message);
    ensureRetryLoop(state);
    return;
  }
  state.lastError = message;
  warnUnavailable(state, message);
}

function ensureRetryLoop(state: RuntimeState): void {
  if (!state.localEnabled || !state.configured || state.retryTimer) return;
  const timer = setInterval(() => {
    void attemptReconnect(state);
  }, remoteRetryMs());
  timer.unref?.();
  state.retryTimer = timer;
}

function stopRetryLoop(state: RuntimeState): void {
  if (!state.retryTimer) return;
  clearInterval(state.retryTimer);
  state.retryTimer = null;
}

function schedulePassiveProbe(state: RuntimeState): void {
  if (!state.localEnabled || !state.configured) return;
  if (state.syncing || state.reconnectPromise) return;
  if (Date.now() - state.lastProbeAt < remoteRetryMs()) return;
  void attemptReconnect(state);
}

async function probeRemote(pool: Pool): Promise<void> {
  await pool.query({ text: "SELECT 1" });
}

function emptyUploads(): { lessons: number; guides: number; programs: number } {
  return { lessons: 0, guides: 0, programs: 0 };
}

function attemptReconnect(state: RuntimeState): Promise<ReconnectResult> {
  if (state.reconnectPromise) return state.reconnectPromise;
  const run = (async (): Promise<ReconnectResult> => {
    state.lastProbeAt = Date.now();
    if (!state.remotePool) {
      const error = "DATABASE_URL is not configured";
      state.lastError = error;
      return { ok: false, mode: state.mode, error };
    }
    try {
      await probeRemote(state.remotePool);
    } catch (error) {
      const message = errorMessage(error);
      state.lastError = message;
      return { ok: false, mode: state.mode, error: message };
    }

    // Remote is reachable. While the queued local work is being flushed new
    // local-mode queries wait on this gate, so nothing can slip into the
    // local database after the outbox was drained.
    state.syncing = true;
    let releaseGate: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      releaseGate = resolve;
    });
    state.syncPromise = gate;
    try {
      const { syncLocalToRemote } = await import("./sync");
      const result = await syncLocalToRemote(state.remotePool);
      state.mode = "remote";
      state.lastSyncAt = new Date().toISOString();
      state.lastSyncErrors = result.rowErrors;
      state.lastError = null;
      stopRetryLoop(state);
      const totalUploads = result.uploads.lessons + result.uploads.guides + result.uploads.programs;
      console.info(
        `[db] primary database reachable again; synced ${result.applied} change(s) and ${totalUploads} file(s).` +
          (result.rowErrors.length > 0 ? ` (${result.rowErrors.length} row(s) skipped)` : ""),
      );
      return {
        ok: true,
        mode: "remote",
        applied: result.applied,
        uploads: result.uploads,
        rowErrors: result.rowErrors,
      };
    } catch (error) {
      const message = errorMessage(error);
      state.lastError = message;
      console.error(`[db] reconnect/sync failed: ${message}`);
      return { ok: false, mode: state.mode, error: message };
    } finally {
      state.syncing = false;
      state.syncPromise = null;
      releaseGate();
    }
  })();

  state.reconnectPromise = run;
  return run.finally(() => {
    if (state.reconnectPromise === run) state.reconnectPromise = null;
  });
}

/** Run a drizzle prepared query on remote with fallback to local. */
class FailoverPreparedQuery<T extends PreparedQueryConfig> {
  private readonly state: RuntimeState;
  private readonly remote: PgPreparedQuery<T>;
  private readonly prepareLocal: () => Promise<PgPreparedQuery<T>>;

  constructor(
    state: RuntimeState,
    remote: PgPreparedQuery<T>,
    prepareLocal: () => Promise<PgPreparedQuery<T>>,
  ) {
    this.state = state;
    this.remote = remote;
    this.prepareLocal = prepareLocal;
  }

  setToken(): this {
    return this;
  }

  getQuery() {
    return this.remote.getQuery();
  }

  mapResult(response: unknown) {
    return response;
  }

  private async run<R>(exec: (query: PgPreparedQuery<T>) => Promise<R>): Promise<R> {
    const state = this.state;
    if (state.mode === "local") {
      if (state.syncPromise) await state.syncPromise;
      if (state.mode === "local") {
        schedulePassiveProbe(state);
        const local = await this.prepareLocal();
        return exec(local);
      }
    }
    try {
      return await exec(this.remote);
    } catch (error) {
      if (!state.localEnabled || !isAvailabilityError(error)) throw error;
      markRemoteUnavailable(state, error);
      const local = await this.prepareLocal();
      return exec(local);
    }
  }

  execute(placeholderValues?: Record<string, unknown>): Promise<T["execute"]> {
    return this.run((query) => query.execute(placeholderValues) as Promise<T["execute"]>);
  }

  all(placeholderValues?: Record<string, unknown>): Promise<T["all"]> {
    return this.run(
      (query) =>
        (query as unknown as { all: (values?: Record<string, unknown>) => Promise<T["all"]> }).all(
          placeholderValues,
        ),
    );
  }
}

class FailoverSession extends PgSession {
  constructor(
    private readonly state: RuntimeState,
    private readonly dialectInstance: PgDialect,
    private readonly remoteSession: NodePgSession<Record<string, never>, Record<string, never>>,
  ) {
    super(dialectInstance);
  }

  override prepareQuery<T extends PreparedQueryConfig = PreparedQueryConfig>(
    query: Parameters<PgSession["prepareQuery"]>[0],
    fields: Parameters<PgSession["prepareQuery"]>[1],
    name: Parameters<PgSession["prepareQuery"]>[2],
    isResponseInArrayMode: Parameters<PgSession["prepareQuery"]>[3],
    customResultMapper?: Parameters<PgSession["prepareQuery"]>[4],
    queryMetadata?: Parameters<PgSession["prepareQuery"]>[5],
    cacheConfig?: Parameters<PgSession["prepareQuery"]>[6],
  ): PgPreparedQuery<T> {
    const args = [
      query,
      fields,
      name,
      isResponseInArrayMode,
      customResultMapper,
      queryMetadata,
      cacheConfig,
    ] as const;
    const remote = this.remoteSession.prepareQuery<T>(...args);
    const prepared = new FailoverPreparedQuery<T>(this.state, remote, async () => {
      const local = await getLocalSession(this.dialectInstance);
      return (local as unknown as PgSession).prepareQuery<T>(...args);
    });
    return prepared as unknown as PgPreparedQuery<T>;
  }

  override async transaction<T>(
    transaction: (
      tx: PgTransaction<PgQueryResultHKT, Record<string, never>, Record<string, never>>,
    ) => Promise<T>,
    config?: PgTransactionConfig,
  ): Promise<T> {
    const state = this.state;
    if (state.mode === "local") {
      if (state.syncPromise) await state.syncPromise;
      if (state.mode === "local") {
        schedulePassiveProbe(state);
        const local = await getLocalSession(this.dialectInstance);
        return (local as unknown as PgSession).transaction(transaction as never, config) as Promise<T>;
      }
    }
    try {
      return await this.remoteSession.transaction(transaction as never, config);
    } catch (error) {
      if (!state.localEnabled || !isAvailabilityError(error)) throw error;
      markRemoteUnavailable(state, error);
      const local = await getLocalSession(this.dialectInstance);
      return (local as unknown as PgSession).transaction(transaction as never, config) as Promise<T>;
    }
  }
}

function createRuntime(): Runtime {
  const localOnly = localOnlyMode();
  const databaseUrl = localOnly ? "" : process.env.DATABASE_URL?.trim() || "";
  const state: RuntimeState = {
    mode: databaseUrl ? "remote" : "local",
    configured: Boolean(databaseUrl),
    localEnabled: localFallbackEnabled(),
    dialect: new PgDialect(),
    remotePool: null,
    remoteSession: null,
    lastError: null,
    lastWarningAt: 0,
    lastSwitchAt: null,
    lastSyncAt: null,
    lastProbeAt: Date.now(),
    lastSyncErrors: [],
    syncing: false,
    syncPromise: null,
    reconnectPromise: null,
    retryTimer: null,
  };

  if (!databaseUrl && !state.localEnabled) {
    throw new Error("DATABASE_URL is required");
  }

  let pool: Pool | null = null;
  let remoteSession: NodePgSession<Record<string, never>, Record<string, never>> | null = null;
  if (databaseUrl) {
    pool = new Pool({
      connectionString: databaseUrl,
      connectionTimeoutMillis: Number(process.env.REMOTE_CONNECT_TIMEOUT_MS ?? 6000),
      idleTimeoutMillis: 10_000,
      query_timeout: 20_000,
    });
    pool.on("error", (error) => {
      // Idle clients can be dropped by the server (or Neon quota); never let
      // that crash the process. The next query will fail over to local mode.
      if (state.mode === "remote") {
        console.warn(`[db] idle pool error: ${errorMessage(error)}`);
      }
    });
    remoteSession = new NodePgSession(
      pool,
      state.dialect,
      undefined,
      {},
    ) as unknown as NodePgSession<Record<string, never>, Record<string, never>>;
  }
  state.remotePool = pool;
  state.remoteSession = remoteSession;

  const session = remoteSession
    ? new FailoverSession(state, state.dialect, remoteSession)
    : new FailoverSession(
        state,
        state.dialect,
        // A dummy remote session is never called when mode starts as local
        // without DATABASE_URL; FailoverSession only executes it in remote mode.
        new NodePgSession(
          new Pool({ connectionString: "postgresql://invalid:invalid@127.0.0.1:1/invalid" }),
          state.dialect,
          undefined,
          {},
        ) as unknown as NodePgSession<Record<string, never>, Record<string, never>>,
      );

  const resilientDb = new NodePgDatabase(
    state.dialect,
    session as unknown as NodePgSession<Record<string, never>, Record<string, never>>,
    undefined,
  ) as unknown as AppDatabase;
  resilientDb.$client = pool;

  if (!databaseUrl) {
    console.warn(
      localOnly
        ? "[db] LOCAL_DB_ONLY is enabled; using the local database and skipping the remote database."
        : "[db] DATABASE_URL is not configured; using the local fallback database.",
    );
  }
  return { state, pool, db: resilientDb };
}

const globalForDb = globalThis as typeof globalThis & {
  __dordocDbRuntime?: Runtime;
};

const runtime = globalForDb.__dordocDbRuntime ?? createRuntime();
globalForDb.__dordocDbRuntime = runtime;

export const db = runtime.db;
export const pool = runtime.pool;

/** True while the app is serving from the local fallback database. */
export function isLocalDbActive(): boolean {
  return runtime.state.mode === "local";
}

export type DbStatus = {
  mode: DbMode;
  configured: boolean;
  localFallbackEnabled: boolean;
  localDir: string;
  pendingOutbox: number;
  pendingUploads: number;
  syncing: boolean;
  lastError: string | null;
  lastSwitchAt: string | null;
  lastSyncAt: string | null;
  lastSyncErrors: SyncRowError[];
  retryMs: number;
};

export async function getDbStatus(): Promise<DbStatus> {
  const state = runtime.state;
  let pendingOutbox = 0;
  let pendingUploads = 0;
  if (state.mode === "local" && state.localEnabled) {
    try {
      const counts = await getLocalPendingCounts();
      pendingOutbox = counts.pendingOutbox;
      pendingUploads = counts.pendingUploads;
    } catch {
      // Local database not ready yet.
    }
  }
  return {
    mode: state.mode,
    configured: state.configured,
    localFallbackEnabled: state.localEnabled,
    localDir: localDbDir(),
    pendingOutbox,
    pendingUploads,
    syncing: state.syncing,
    lastError: state.lastError,
    lastSwitchAt: state.lastSwitchAt,
    lastSyncAt: state.lastSyncAt,
    lastSyncErrors: state.lastSyncErrors,
    retryMs: remoteRetryMs(),
  };
}

/** Admin action: immediately retry the remote connection and flush local changes. */
export async function forceRemoteSync(): Promise<
  | ReconnectResult
  | { ok: true; mode: "remote"; applied: number; uploads: { lessons: number; guides: number; programs: number }; rowErrors: SyncRowError[] }
> {
  const state = runtime.state;
  if (state.mode === "remote") {
    if (!state.remotePool) {
      return { ok: false, mode: state.mode, error: "DATABASE_URL is not configured" };
    }
    try {
      await probeRemote(state.remotePool);
      return { ok: true, mode: "remote", applied: 0, uploads: emptyUploads(), rowErrors: [] };
    } catch (error) {
      if (state.localEnabled && isAvailabilityError(error)) {
        markRemoteUnavailable(state, error);
      }
      return { ok: false, mode: state.mode, error: errorMessage(error) };
    }
  }
  if (!state.localEnabled) {
    return { ok: false, mode: state.mode, error: "local-fallback-disabled" };
  }
  return attemptReconnect(state);
}

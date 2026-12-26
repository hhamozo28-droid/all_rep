import { mkdirSync } from "node:fs";
import type { PGlite } from "@electric-sql/pglite";
import type { PgDialect } from "drizzle-orm/pg-core";
import type { PgliteSession } from "drizzle-orm/pglite/session";
import { localDbDir } from "@/lib/localFiles";
import { LOCAL_SCHEMA_DDL } from "./localSchema";

/**
 * Embedded local PostgreSQL (PGlite) used only when the primary database is
 * unreachable. The module is loaded lazily through dynamic import so the
 * normal online path never pays for the WASM engine.
 */

type LocalHolder = {
  pglite: PGlite | null;
  initPromise: Promise<PGlite> | null;
  dir: string | null;
};

const globalForLocal = globalThis as typeof globalThis & {
  __dordocLocalPglite?: LocalHolder;
};

function holder(): LocalHolder {
  if (!globalForLocal.__dordocLocalPglite) {
    globalForLocal.__dordocLocalPglite = { pglite: null, initPromise: null, dir: null };
  }
  return globalForLocal.__dordocLocalPglite;
}

async function createLocalDatabase(): Promise<PGlite> {
  const dir = localDbDir();
  mkdirSync(dir, { recursive: true });
  const { PGlite } = await import("@electric-sql/pglite");
  const pg = new PGlite(dir);
  await pg.waitReady;
  for (const statement of LOCAL_SCHEMA_DDL) {
    await pg.exec(statement);
  }
  const h = holder();
  h.dir = dir;
  h.pglite = pg;
  return pg;
}

export function getLocalPglite(): Promise<PGlite> {
  const h = holder();
  if (h.pglite) return Promise.resolve(h.pglite);
  if (!h.initPromise) {
    h.initPromise = createLocalDatabase().catch((error) => {
      h.initPromise = null;
      throw error;
    });
  }
  return h.initPromise;
}

export async function getLocalSession(
  dialect: PgDialect,
): Promise<PgliteSession<Record<string, unknown>, Record<string, never>>> {
  const pg = await getLocalPglite();
  const { PgliteSession } = await import("drizzle-orm/pglite/session");
  return new PgliteSession(
    pg,
    dialect,
    undefined,
    {},
  ) as unknown as PgliteSession<Record<string, unknown>, Record<string, never>>;
}

/** Row counts used by the admin status endpoint. */
export async function getLocalPendingCounts(): Promise<{
  pendingOutbox: number;
  pendingUploads: number;
}> {
  const pg = await getLocalPglite();
  const outbox = await pg.query<{ c: number }>(
    "SELECT count(*)::int AS c FROM _local_sync_outbox",
  );
  const uploads = await pg.query<{ c: number }>(
    "SELECT count(*)::int AS c FROM _local_uploads WHERE status IN ('pending', 'failed')",
  );
  return {
    pendingOutbox: Number(outbox.rows[0]?.c ?? 0),
    pendingUploads: Number(uploads.rows[0]?.c ?? 0),
  };
}

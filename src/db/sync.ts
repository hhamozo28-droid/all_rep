import type { Pool, PoolClient } from "pg";
import { readLocalFile } from "@/lib/localFiles";
import { isS3Configured, putObject } from "@/lib/storage";
import {
  guideMimeType,
  uploadGuide,
  uploadLesson,
} from "@/lib/githubGuides";
import { isArchiveConfigured, uploadToArchive } from "@/lib/archiveUpload";
import { getLocalPglite } from "./local";
import { APP_TABLE_DDL, SYNC_TABLES } from "./localSchema";

const PROGRAMS_ARCHIVE_ITEM =
  process.env.ARCHIVE_COMPETENCIES_ITEM || "dordoc-competencies";

export type SyncRowError = {
  seq: number;
  table: string;
  op: string;
  error: string;
};

export type SyncResult = {
  applied: number;
  rowErrors: SyncRowError[];
  uploads: { lessons: number; guides: number; programs: number };
};

type OutboxRow = {
  seq: string | number;
  table_name: string;
  op: string;
  row_data: unknown;
};

type LocalUploadRow = {
  id: string;
  kind: string;
  item_id: string;
  rel_path: string;
  file_name: string;
  mime_type: string;
  sha: string | null;
  status: string;
};

const SAFE_IDENT = /^[a-z_][a-z0-9_]*$/i;

function quoteIdent(name: string): string {
  if (!SAFE_IDENT.test(name)) throw new Error(`unsafe-identifier:${name}`);
  return `"${name}"`;
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

function parseRowData(value: unknown): Record<string, unknown> {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (value && typeof value === "object") return value as Record<string, unknown>;
  return {};
}

async function ensureRemoteSchema(client: PoolClient): Promise<void> {
  for (const statement of APP_TABLE_DDL) {
    await client.query(statement);
  }
}

async function remoteTableColumns(
  client: PoolClient,
  table: string,
  cache: Map<string, Set<string>>,
): Promise<Set<string>> {
  const cached = cache.get(table);
  if (cached) return cached;
  const result = await client.query<{ column_name: string }>(
    `SELECT column_name FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = $1`,
    [table],
  );
  const columns = new Set(result.rows.map((row) => row.column_name));
  cache.set(table, columns);
  return columns;
}

async function applyOutboxRow(
  client: PoolClient,
  row: OutboxRow,
  remoteColumns: Map<string, Set<string>>,
): Promise<void> {
  const meta = SYNC_TABLES[row.table_name];
  if (!meta) return; // local-only or staging table: nothing to replicate
  const table = row.table_name;
  const data = parseRowData(row.row_data);
  const columns = await remoteTableColumns(client, table, remoteColumns);

  if (row.op === "DELETE") {
    const where = meta.pk
      .map((column, index) => `${quoteIdent(column)} = $${index + 1}`)
      .join(" AND ");
    await client.query(
      `DELETE FROM ${quoteIdent(table)} WHERE ${where}`,
      meta.pk.map((column) => data[column] ?? null),
    );
    return;
  }

  const cols = Object.keys(data).filter((column) => columns.has(column));
  for (const pk of meta.pk) {
    if (!cols.includes(pk)) throw new Error(`missing-primary-key:${pk}`);
  }
  if (cols.length === 0) return;

  const columnList = cols.map(quoteIdent).join(", ");
  const selectList = cols.map(quoteIdent).join(", ");
  const conflictCols = meta.pk.map(quoteIdent).join(", ");
  const updates = cols
    .filter((column) => !meta.pk.includes(column))
    .map((column) => `${quoteIdent(column)} = EXCLUDED.${quoteIdent(column)}`)
    .join(", ");

  const statement =
    `INSERT INTO ${quoteIdent(table)} (${columnList}) ` +
    `SELECT ${selectList} FROM jsonb_populate_record(NULL::${quoteIdent(table)}, $1::jsonb) ` +
    `ON CONFLICT (${conflictCols}) ` +
    (updates ? `DO UPDATE SET ${updates}` : "DO NOTHING");

  await client.query(statement, [JSON.stringify(data)]);
}

async function recordUploadFailure(
  pg: Awaited<ReturnType<typeof getLocalPglite>>,
  rowId: string,
  message: string,
): Promise<void> {
  await pg.query(
    `UPDATE _local_uploads
     SET status = 'failed', last_error = $2, attempts = attempts + 1
     WHERE id = $1::uuid`,
    [rowId, message.slice(0, 500)],
  );
}

async function markUploadDone(
  pg: Awaited<ReturnType<typeof getLocalPglite>>,
  rowId: string,
): Promise<void> {
  await pg.query(
    `UPDATE _local_uploads
     SET status = 'uploaded', uploaded_at = now(), last_error = NULL, attempts = attempts + 1
     WHERE id = $1::uuid`,
    [rowId],
  );
}

async function itemExists(
  pg: Awaited<ReturnType<typeof getLocalPglite>>,
  kind: string,
  itemId: string,
): Promise<boolean> {
  const table =
    kind === "lesson" ? "lesson_files" : kind === "guide" ? "guides" : "training_programs";
  const result = await pg.query(
    `SELECT 1 FROM ${quoteIdent(table)} WHERE id = $1::uuid LIMIT 1`,
    [itemId],
  );
  return result.rows.length > 0;
}

async function ensureHostedRow(
  pg: Awaited<ReturnType<typeof getLocalPglite>>,
  kind: "lesson" | "guide",
  row: LocalUploadRow,
  size: number,
): Promise<void> {
  const existing = await pg.query(
    `SELECT 1 FROM hosted_files WHERE kind = $1 AND item_id = $2::uuid LIMIT 1`,
    [kind, row.item_id],
  );
  if (existing.rows.length > 0) return;
  await pg.query(
    `INSERT INTO hosted_files
      (kind, item_id, link_index, object_key, size_bytes, mime_type, sha256, file_name)
     VALUES ($1, $2::uuid, NULL, $3, $4, $5, $6, $7)`,
    [kind, row.item_id, row.rel_path, size, row.mime_type, row.sha, row.file_name],
  );
}

async function uploadPendingLocalFiles(
  pg: Awaited<ReturnType<typeof getLocalPglite>>,
): Promise<SyncResult["uploads"]> {
  const counts = { lessons: 0, guides: 0, programs: 0 };
  const pending = await pg.query<LocalUploadRow>(
    `SELECT id, kind, item_id, rel_path, file_name, mime_type, sha, status
     FROM _local_uploads
     WHERE status IN ('pending', 'failed')
     ORDER BY created_at ASC, id ASC`,
  );

  for (const row of pending.rows) {
    try {
      if (!(await itemExists(pg, row.kind, row.item_id))) {
        // The item was deleted locally before it could be uploaded.
        await markUploadDone(pg, row.id);
        continue;
      }
      const buffer = readLocalFile(row.rel_path);
      if (!buffer) throw new Error("local-file-missing");

      if (row.kind === "lesson") {
        if (isS3Configured()) {
          const contentType = row.mime_type;
          await putObject(row.rel_path, buffer, contentType);
          await ensureHostedRow(pg, "lesson", row, buffer.length);
        } else {
          const uploaded = await uploadLesson(row.file_name, buffer);
          await pg.query(
            `UPDATE lesson_files SET path = $1, sha = $2 WHERE id = $3::uuid`,
            [uploaded.path, uploaded.sha, row.item_id],
          );
        }
        counts.lessons += 1;
      } else if (row.kind === "guide") {
        if (isS3Configured()) {
          const contentType = guideMimeType(row.file_name);
          await putObject(row.rel_path, buffer, contentType);
          await ensureHostedRow(pg, "guide", row, buffer.length);
        } else {
          const uploaded = await uploadGuide(row.file_name, buffer);
          await pg.query(
            `UPDATE guides SET path = $1, sha = $2 WHERE id = $3::uuid`,
            [uploaded.path, uploaded.sha, row.item_id],
          );
        }
        counts.guides += 1;
      } else if (row.kind === "program") {
        if (!isArchiveConfigured()) throw new Error("archive-not-configured");
        const uploaded = await uploadToArchive(
          PROGRAMS_ARCHIVE_ITEM,
          row.rel_path,
          buffer,
          "application/pdf",
        );
        await pg.query(
          `UPDATE training_programs SET archive_path = $1, archive_url = $2 WHERE id = $3::uuid`,
          [row.rel_path, uploaded.url, row.item_id],
        );
        counts.programs += 1;
      } else {
        throw new Error(`unknown-upload-kind:${row.kind}`);
      }
      await markUploadDone(pg, row.id);
    } catch (error) {
      const message = errorMessage(error);
      await recordUploadFailure(pg, row.id, message);
      throw new Error(`upload-${row.kind}-failed: ${message}`);
    }
  }
  return counts;
}

/**
 * Flush every locally queued change to the remote database.
 *
 * 1. Upload deferred file binaries to the remote storage and update the local
 *    rows (new paths/URLs) — those updates are captured by the outbox too.
 * 2. Replay the outbox in sequence order inside one remote transaction using
 *    savepoints so a single bad row never blocks the whole sync.
 */
export async function syncLocalToRemote(
  pool: Pool,
  options: { signal?: AbortSignal } = {},
): Promise<SyncResult> {
  const pg = await getLocalPglite();
  const client = await pool.connect();
  const rowErrors: SyncRowError[] = [];
  let applied = 0;

  try {
    await client.query("BEGIN");
    await ensureRemoteSchema(client);
    await client.query("COMMIT");
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // ignore
    }
    client.release();
    throw error;
  }
  client.release();

  const uploads = await uploadPendingLocalFiles(pg);

  const remoteColumns = new Map<string, Set<string>>();

  // Replay in batches; uploading may have added new outbox rows.
  for (let round = 0; round < 200; round += 1) {
    if (options.signal?.aborted) throw new Error("sync-aborted");
    const batch = await pg.query<OutboxRow>(
      `SELECT seq, table_name, op, row_data
       FROM _local_sync_outbox
       ORDER BY seq ASC
       LIMIT 200`,
    );
    if (batch.rows.length === 0) break;

    const batchClient = await pool.connect();
    const processed: string[] = [];
    try {
      await batchClient.query("BEGIN");
      for (const row of batch.rows) {
        await batchClient.query("SAVEPOINT sync_row");
        try {
          await applyOutboxRow(batchClient, row, remoteColumns);
          await batchClient.query("RELEASE SAVEPOINT sync_row");
          applied += 1;
        } catch (error) {
          await batchClient.query("ROLLBACK TO SAVEPOINT sync_row");
          await batchClient.query("RELEASE SAVEPOINT sync_row");
          const meta = SYNC_TABLES[row.table_name];
          if (meta) {
            rowErrors.push({
              seq: Number(row.seq),
              table: row.table_name,
              op: row.op,
              error: errorMessage(error).slice(0, 300),
            });
          }
        }
        processed.push(String(row.seq));
      }
      await batchClient.query("COMMIT");
    } catch (error) {
      try {
        await batchClient.query("ROLLBACK");
      } catch {
        // ignore
      }
      throw error;
    } finally {
      batchClient.release();
    }

    await pg.query(
      `DELETE FROM _local_sync_outbox WHERE seq = ANY($1::bigint[])`,
      [processed],
    );
  }

  return { applied, rowErrors, uploads };
}

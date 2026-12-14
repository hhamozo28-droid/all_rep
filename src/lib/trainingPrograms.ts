import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { db } from "@/db";

/** Archive.org item that hosts training programs (created on first upload). */
export const PROGRAMS_ARCHIVE_ITEM =
  process.env.ARCHIVE_COMPETENCIES_ITEM || "dordoc-competencies";

export async function ensureTrainingProgramsTable(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS training_programs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      code text NOT NULL,
      title text NOT NULL,
      kind text NOT NULL DEFAULT 'pe',
      file_name text NOT NULL,
      archive_path text NOT NULL,
      archive_url text NOT NULL,
      size integer NOT NULL DEFAULT 0,
      uploaded_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS training_programs_code_idx ON training_programs (code)
  `);
}

/** Staging rows for chunked program uploads (base64 text, like guides). */
export async function ensureProgramUploadChunksTable(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS program_upload_chunks (
      session_id text NOT NULL,
      part_index integer NOT NULL,
      data text NOT NULL,
      uploaded_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (session_id, part_index)
    )
  `);
}

export type TrainingProgramRow = {
  id: string;
  code: string;
  title: string;
  kind: string;
  file_name: string;
  archive_url: string;
  archive_path: string;
  size: number;
  uploaded_at: string;
};

export function programKindFromText(value: string): "pe" | "peapp" {
  return /peapp/i.test(String(value ?? "")) ? "peapp" : "pe";
}

/** Normalize a stored kind so `PEAPP` / anything else compares predictably. */
export function normalizeProgramKind(value: string): "pe" | "peapp" {
  return String(value ?? "").toLowerCase() === "peapp" ? "peapp" : "pe";
}

export type ProgramConflict = {
  id: string;
  code: string;
  title: string;
  kind: "pe" | "peapp";
  fileName: string;
  size: number;
  uploadedAt: string;
  archiveUrl: string;
};

export function toProgramConflict(row: TrainingProgramRow): ProgramConflict {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    kind: normalizeProgramKind(row.kind),
    fileName: row.file_name,
    size: Number(row.size) || 0,
    uploadedAt: row.uploaded_at,
    archiveUrl: row.archive_url,
  };
}

/**
 * Load every stored program whose code matches one of `codes`
 * (case-insensitive). Used to block uploading the same specialty twice.
 */
export async function listProgramsByCodes(codes: string[]): Promise<TrainingProgramRow[]> {
  const normalized = Array.from(
    new Set(codes.map((code) => String(code ?? "").trim().toUpperCase()).filter(Boolean)),
  );
  if (normalized.length === 0) return [];
  await ensureTrainingProgramsTable();
  const codeList = sql.join(normalized.map((code) => sql`${code}`), sql`, `);
  const result = await db.execute(sql`
    SELECT id, code, title, kind, file_name, archive_url, archive_path, size, uploaded_at
    FROM training_programs
    WHERE upper(code) IN (${codeList})
    ORDER BY uploaded_at DESC
  `);
  return (result as unknown as { rows?: TrainingProgramRow[] }).rows ?? [];
}

/** Same code + same kind = a real duplicate of the same document. */
export function isSameProgram(
  row: TrainingProgramRow,
  code: string,
  kind: "pe" | "peapp",
): boolean {
  return (
    row.code.trim().toUpperCase() === String(code ?? "").trim().toUpperCase() &&
    normalizeProgramKind(row.kind) === kind
  );
}

/**
 * Extract a specialty code from free text (usually the uploaded file name).
 * Handles suffixes written in the Word catalog: PEAPP / APP / PE / P / Q.
 * Examples: INT0703P, THC1204PEAPP, THC1202PE, HRT04Q, MES01Q.
 */
export function extractProgramCode(value: string): string {
  const compact = String(value ?? "")
    .toUpperCase()
    .replace(/[\s_\-]+/g, "");
  const match = compact.match(/[A-Z]{2,5}\d{2,4}(?:PEAPP|APP|PE|P|Q)?/);
  return match ? match[0] : "";
}

/** Unique archive key. UUID prevents overwriting an existing item file. */
export function programArchiveKey(
  code: string,
  kind: "pe" | "peapp",
  fileName: string,
): string {
  const safeCode = (code || "GENERAL").replace(/[^A-Z0-9]/gi, "").toUpperCase() || "GENERAL";
  const safeName = fileName
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    ?.replace(/[^A-Za-z0-9._\-]+/g, "_")
    .replace(/^_+|_+$/g, "") || "program.pdf";
  return `competencies/${safeCode}/${kind}/${randomUUID()}-${safeName}`;
}

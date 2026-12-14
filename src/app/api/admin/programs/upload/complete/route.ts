import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql } from "drizzle-orm";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import { db } from "@/db";
import {
  PROGRAMS_ARCHIVE_ITEM,
  ensureProgramUploadChunksTable,
  ensureTrainingProgramsTable,
  extractProgramCode,
  isSameProgram,
  listProgramsByCodes,
  programArchiveKey,
  programKindFromText,
  toProgramConflict,
} from "@/lib/trainingPrograms";
import { deleteFromArchive, isArchiveConfigured, uploadToArchive } from "@/lib/archiveUpload";
import { MAX_GUIDE_FILE_BYTES } from "@/lib/uploadLimits";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: adminResponseHeaders });

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return fail("unauthorized", 401);
  }
  if (!isArchiveConfigured()) return fail("archive-not-configured", 503);

  const body = (await request.json().catch(() => null)) as {
    sessionId?: string;
    fileName?: string;
    code?: string;
    title?: string;
    kind?: string;
    replace?: boolean;
  } | null;
  const sessionId = String(body?.sessionId ?? "").trim();
  const fileName = String(body?.fileName ?? "").trim();
  if (!UUID_RE.test(sessionId) || !/\.pdf$/i.test(fileName)) return fail("bad-request", 400);

  await ensureProgramUploadChunksTable();
  const result = await db.execute(sql`
    SELECT part_index, data FROM program_upload_chunks
    WHERE session_id = ${sessionId} ORDER BY part_index ASC
  `);
  type ChunkRow = { part_index: number; data: string };
  const rows = ((result as unknown as { rows?: ChunkRow[] }).rows ?? [])
    .slice()
    .sort((a, b) => Number(a.part_index) - Number(b.part_index));
  const clearSession = () =>
    db.execute(sql`DELETE FROM program_upload_chunks WHERE session_id = ${sessionId}`);

  if (rows.length === 0) return fail("bad-request", 400);
  const buffer = Buffer.concat(rows.map((row) => Buffer.from(row.data, "base64")));
  if (buffer.length === 0) {
    await clearSession();
    return fail("empty-file", 400);
  }
  if (buffer.length > MAX_GUIDE_FILE_BYTES) {
    await clearSession();
    return fail("file-too-big", 413);
  }
  if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    await clearSession();
    return fail("bad-file", 400);
  }

  const typedCode = extractProgramCode(String(body?.code ?? ""));
  const code = typedCode || extractProgramCode(fileName) || "GENERAL";
  const title = String(body?.title ?? "").trim() || fileName.replace(/\.pdf$/i, "").trim() || fileName;
  const kind = programKindFromText(String(body?.kind ?? fileName));
  const key = programArchiveKey(code, kind, fileName);
  const replace = body?.replace === true;

  // Block uploading the same specialty (same code + same kind) twice.
  let existing: Awaited<ReturnType<typeof listProgramsByCodes>> = [];
  try {
    existing = (await listProgramsByCodes([code])).filter((row) => isSameProgram(row, code, kind));
  } catch (error) {
    console.error("program duplicate lookup failed", error);
    await clearSession();
    return fail("internal", 500);
  }
  if (existing.length > 0 && !replace) {
    await clearSession();
    return NextResponse.json(
      {
        error: "duplicate-program",
        code,
        kind,
        existing: existing.map(toProgramConflict),
      },
      { status: 409, headers: adminResponseHeaders },
    );
  }

  try {
    const uploaded = await uploadToArchive(PROGRAMS_ARCHIVE_ITEM, key, buffer, "application/pdf");
    await clearSession();
    await ensureTrainingProgramsTable();
    const inserted = await db.execute(sql`
      INSERT INTO training_programs (code, title, kind, file_name, archive_path, archive_url, size)
      VALUES (${code}, ${title}, ${kind}, ${fileName}, ${key}, ${uploaded.url}, ${buffer.length})
      RETURNING id
    `);
    const id = (inserted as unknown as { rows?: { id: string }[] }).rows?.[0]?.id ?? null;
    if (replace && existing.length > 0) {
      for (const row of existing) {
        if (row.archive_path) await deleteFromArchive(PROGRAMS_ARCHIVE_ITEM, row.archive_path);
        await db.execute(sql`DELETE FROM training_programs WHERE id = ${row.id}`);
      }
    }
    return NextResponse.json(
      { ok: true, id, code, title, kind, url: uploaded.url, replaced: replace ? existing.length : 0 },
      { headers: adminResponseHeaders },
    );
  } catch (error) {
    console.error("chunked program upload failed", error);
    await clearSession().catch(() => undefined);
    return fail("archive-upload-failed", 502);
  }
}

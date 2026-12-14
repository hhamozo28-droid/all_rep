import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql } from "drizzle-orm";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import { db } from "@/db";
import {
  PROGRAMS_ARCHIVE_ITEM,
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

export async function POST(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return fail("unauthorized", 401);
  }
  if (!isArchiveConfigured()) return fail("archive-not-configured", 503);

  const form = await request.formData().catch(() => null);
  if (!form) return fail("bad-request", 400);
  const file = form.get("file");
  if (!(file instanceof File) || !/\.pdf$/i.test(file.name)) return fail("bad-file", 400);
  if (file.size === 0) return fail("empty-file", 400);
  if (file.size > MAX_GUIDE_FILE_BYTES) return fail("file-too-big", 413);

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") return fail("bad-file", 400);

  const typedCode = extractProgramCode(String(form.get("code") ?? ""));
  const code = typedCode || extractProgramCode(file.name) || "GENERAL";
  const title = String(form.get("title") ?? "").trim() || file.name.replace(/\.pdf$/i, "").trim() || file.name;
  const kind = programKindFromText(String(form.get("kind") ?? file.name));
  const key = programArchiveKey(code, kind, file.name);
  const replace = String(form.get("replace") ?? "") === "1";

  // Block uploading the same specialty (same code + same kind) twice.
  let existing: Awaited<ReturnType<typeof listProgramsByCodes>> = [];
  try {
    existing = (await listProgramsByCodes([code])).filter((row) => isSameProgram(row, code, kind));
  } catch (error) {
    console.error("program duplicate lookup failed", error);
    return fail("internal", 500);
  }
  if (existing.length > 0 && !replace) {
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

  let uploaded: { url: string };
  try {
    uploaded = await uploadToArchive(PROGRAMS_ARCHIVE_ITEM, key, buffer, "application/pdf");
  } catch (error) {
    console.error("program archive upload failed", error);
    return fail("archive-upload-failed", 502);
  }

  try {
    await ensureTrainingProgramsTable();
    const result = await db.execute(sql`
      INSERT INTO training_programs (code, title, kind, file_name, archive_path, archive_url, size)
      VALUES (${code}, ${title}, ${kind}, ${file.name}, ${key}, ${uploaded.url}, ${buffer.length})
      RETURNING id
    `);
    const id = (result as unknown as { rows?: { id: string }[] }).rows?.[0]?.id ?? null;
    // Replacement is applied only after the new file is safely stored.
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
    console.error("program db insert failed", error);
    return fail("internal", 500);
  }
}

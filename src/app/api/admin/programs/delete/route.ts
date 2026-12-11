import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql } from "drizzle-orm";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import { db } from "@/db";
import { deleteFromArchive } from "@/lib/archiveUpload";
import {
  PROGRAMS_ARCHIVE_ITEM,
  ensureTrainingProgramsTable,
  type TrainingProgramRow,
} from "@/lib/trainingPrograms";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: adminResponseHeaders });

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return fail("unauthorized", 401);
  }

  const body = (await request.json().catch(() => null)) as { id?: string } | null;
  const id = String(body?.id ?? "").trim();
  if (!UUID_RE.test(id)) return fail("bad-request", 400);

  await ensureTrainingProgramsTable();
  const found = await db.execute(sql`
    SELECT id, archive_path FROM training_programs WHERE id = ${id} LIMIT 1
  `);
  const row = ((found as unknown as { rows?: TrainingProgramRow[] }).rows ?? [])[0];
  if (!row) return fail("not-found", 404);

  if (row.archive_path) {
    await deleteFromArchive(PROGRAMS_ARCHIVE_ITEM, row.archive_path);
  }
  await db.execute(sql`DELETE FROM training_programs WHERE id = ${id}`);
  return NextResponse.json({ ok: true }, { headers: adminResponseHeaders });
}

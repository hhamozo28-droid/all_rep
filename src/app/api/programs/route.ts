import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { getSessionState } from "@/lib/auth";
import { ensureTrainingProgramsTable, type TrainingProgramRow } from "@/lib/trainingPrograms";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const session = await getSessionState();
  if (session.status !== "ok") return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  try {
    await ensureTrainingProgramsTable();
    const result = await db.execute(sql`
      SELECT id, code, title, kind, file_name, archive_url, size, uploaded_at
      FROM training_programs
      ORDER BY uploaded_at DESC
    `);
    const rows = ((result as unknown as { rows?: TrainingProgramRow[] }).rows ?? []).map((row) => ({
      id: row.id,
      code: row.code,
      title: row.title,
      kind: row.kind === "peapp" ? "peapp" : "pe",
      fileName: row.file_name,
      archiveUrl: row.archive_url,
      size: Number(row.size) || 0,
      uploadedAt: row.uploaded_at,
    }));
    return NextResponse.json({ programs: rows });
  } catch {
    return NextResponse.json({ error: "internal" }, { status: 500 });
  }
}

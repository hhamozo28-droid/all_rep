import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql } from "drizzle-orm";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import { db } from "@/db";
import { ensureProgramUploadChunksTable } from "@/lib/trainingPrograms";
import { CHUNK_SIZE } from "@/lib/uploadLimits";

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

  const params = new URL(request.url).searchParams;
  const sessionId = String(params.get("sessionId") ?? "").trim();
  const indexText = String(params.get("index") ?? "").trim();
  if (!UUID_RE.test(sessionId) || !/^\d+$/.test(indexText)) return fail("bad-request", 400);

  const data = Buffer.from(await request.arrayBuffer());
  if (data.length === 0 || data.length > CHUNK_SIZE) return fail("file-too-big", 413);
  const encoded = data.toString("base64");

  await ensureProgramUploadChunksTable();
  await db.execute(sql`
    INSERT INTO program_upload_chunks (session_id, part_index, data)
    VALUES (${sessionId}, ${Number(indexText)}, ${encoded})
    ON CONFLICT (session_id, part_index) DO UPDATE SET data = EXCLUDED.data
  `);
  return NextResponse.json({ ok: true, sessionId }, { headers: adminResponseHeaders });
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { specialties, specialtyTrackOverrides } from "@/db/schema";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import { ensureSpecialtyTrack } from "@/lib/ensureSpecialtyTrack";
import { normalizeTrack, trackFromCode } from "@/lib/specialtyTrack";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: adminResponseHeaders });

export async function GET() {
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return fail("unauthorized", 401);
  try {
    await ensureSpecialtyTrack();
    const rows = await db.select().from(specialtyTrackOverrides);
    return NextResponse.json(
      { overrides: Object.fromEntries(rows.map((r) => [r.code, r.track])) },
      { headers: adminResponseHeaders },
    );
  } catch {
    return fail("track-unavailable", 503);
  }
}

export async function POST(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return fail("unauthorized", 401);

  const body = await request.json().catch(() => null);
  const code = typeof body?.code === "string" ? body.code.trim().split(/\s+/)[0] : "";
  if (!code) return fail("bad-request", 400);

  // null / "auto" means: fall back to the Word column, upload default, or the code suffix.
  const requested = body?.track === null || body?.track === "auto" ? null : body?.track;
  const track = normalizeTrack(requested);
  if (requested !== null && !track) return fail("bad-track", 400);

  try {
    await ensureSpecialtyTrack();
    await db
      .insert(specialtyTrackOverrides)
      .values({ code, track, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: specialtyTrackOverrides.code,
        set: { track, updatedAt: new Date() },
      });
    const effective = track ?? trackFromCode(code) ?? "default";
    await db
      .update(specialties)
      .set({ track: effective })
      .where(sql`split_part(${specialties.code}, ' ', 1) = ${code}`);
    return NextResponse.json({ ok: true, code, track: effective }, { headers: adminResponseHeaders });
  } catch {
    return fail("track-unavailable", 503);
  }
}

export async function DELETE(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return fail("unauthorized", 401);
  const code = new URL(request.url).searchParams.get("code")?.trim().split(/\s+/)[0] || "";
  if (!code) return fail("bad-request", 400);
  try {
    await ensureSpecialtyTrack();
    await db.delete(specialtyTrackOverrides).where(eq(specialtyTrackOverrides.code, code));
    const derived = trackFromCode(code) ?? "default";
    await db
      .update(specialties)
      .set({ track: derived })
      .where(sql`split_part(${specialties.code}, ' ', 1) = ${code}`);
    return NextResponse.json({ ok: true, code, track: derived }, { headers: adminResponseHeaders });
  } catch {
    return fail("track-unavailable", 503);
  }
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { desc, eq, isNull, sql } from "drizzle-orm";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders } from "@/lib/admin-http";
import { db } from "@/db";
import { profiles, specialties, specialtyDownloads } from "@/db/schema";
import { ensureSpecialtyDownloadsTable } from "@/lib/specialtyStats";
import { ensureWelcomeColumn } from "@/lib/ensureWelcomeColumn";

export const dynamic = "force-dynamic";

type TopSpecialty = { code: string; name: string; downloads: number };

export async function GET() {
  const cookie = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!isAuthorizedAdmin(cookie)) {
    return NextResponse.json({ ok: false }, { status: 401, headers: adminResponseHeaders });
  }
  try {
    await ensureWelcomeColumn();
    await ensureSpecialtyDownloadsTable();

    // Parallelize independent profiles queries to reduce latency.
    const profilesResults = await Promise.all([
      db.select({ total: sql<number>`coalesce(sum(${profiles.downloads}), 0)::int` }).from(profiles),
      db.select({ count: sql<number>`coalesce(count(*) FILTER (WHERE ${profiles.deletedAt} IS NULL), 0)::int` }).from(profiles),
      db.select({ count: sql<number>`coalesce(count(*) FILTER (WHERE ${profiles.deletedAt} IS NULL AND ${profiles.blocked}), 0)::int` }).from(profiles),
      db.select({ count: sql<number>`coalesce(count(*) FILTER (WHERE ${profiles.deletedAt} IS NULL AND ${profiles.blocked} = false AND ${profiles.downloadLimit} IS NOT NULL AND ${profiles.downloads} >= ${profiles.downloadLimit}), 0)::int` }).from(profiles),
      db.select({ count: sql<number>`coalesce(count(*) FILTER (WHERE ${profiles.deletedAt} IS NULL AND ${profiles.blocked} = false AND (${profiles.downloadLimit} IS NULL OR ${profiles.downloads} < ${profiles.downloadLimit})), 0)::int` }).from(profiles),
    ]);

    const total = profilesResults[0][0]?.total ?? 0;
    const totalAccounts = profilesResults[1][0]?.count ?? 0;
    const blockedCount = profilesResults[2][0]?.count ?? 0;
    const exhaustedCount = profilesResults[3][0]?.count ?? 0;
    const activeCount = profilesResults[4][0]?.count ?? 0;

    // 2. The specialty with the most download operations overall.
    const topSpecialtyRows = await db
      .select({
        specialtyId: specialtyDownloads.specialtyId,
        total: sql<number>`coalesce(sum(${specialtyDownloads.downloads}), 0)::int`,
      })
      .from(specialtyDownloads)
      .groupBy(specialtyDownloads.specialtyId)
      .orderBy(desc(sql`coalesce(sum(${specialtyDownloads.downloads}), 0)::int`), desc(specialtyDownloads.specialtyId))
      .limit(1);

    let topSpecialty: TopSpecialty | null = null;
    if (topSpecialtyRows[0]) {
      const spRows = await db
        .select({ code: specialties.code, name: specialties.name })
        .from(specialties)
        .where(eq(specialties.id, topSpecialtyRows[0].specialtyId))
        .limit(1);
      if (spRows[0]) {
        topSpecialty = { code: spRows[0].code, name: spRows[0].name, downloads: topSpecialtyRows[0].total };
      }
    }

    // 3. The account with the most downloads.
    const topAccountRows = await db
      .select({ email: profiles.email, downloads: profiles.downloads })
      .from(profiles)
      .where(isNull(profiles.deletedAt))
      .orderBy(desc(profiles.downloads), desc(profiles.email))
      .limit(1);

    return NextResponse.json(
      {
        ok: true,
        total,
        totalAccounts,
        blockedCount,
        exhaustedCount,
        activeCount,
        topSpecialty,
        topAccount: topAccountRows[0] ?? null,
      },
      { headers: adminResponseHeaders },
    );
  } catch (error) {
    const e = error as { message?: string; cause?: { message?: string } };
    return NextResponse.json(
      { ok: false, error: e?.message ?? String(error), cause: e?.cause?.message ?? "" },
      { status: 500, headers: adminResponseHeaders },
    );
  }
}

import { NextResponse } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { meta, profiles, specialties } from "@/db/schema";

export const dynamic = "force-dynamic";

/** Public, non-sensitive platform counters shown on the sign-in screen. */
export async function GET() {
  try {
    const [[countRow], [latestRow], [downloadsRow], [versionRow]] = await Promise.all([
      db.select({ c: sql<number>`count(*)::int` }).from(specialties),
      db
        .select({ publishedAt: specialties.publishedAt })
        .from(specialties)
        .orderBy(desc(specialties.publishedAt))
        .limit(1),
      db
        .select({ total: sql<number>`coalesce(sum(${profiles.downloads}), 0)::int` })
        .from(profiles),
      db.select({ value: meta.value }).from(meta).where(eq(meta.key, "catalog_version")).limit(1),
    ]);

    const publishedAt = latestRow?.publishedAt
      ? latestRow.publishedAt instanceof Date
        ? latestRow.publishedAt.toISOString()
        : new Date(latestRow.publishedAt).toISOString()
      : null;

    return NextResponse.json(
      {
        ok: true,
        specialtiesCount: countRow?.c ?? 0,
        totalDownloads: downloadsRow?.total ?? 0,
        publishedAt,
        version: Number(versionRow?.value ?? "0") || 0,
      },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch {
    return NextResponse.json({ error: "internal" }, { status: 500 });
  }
}

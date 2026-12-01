import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { hostedFiles, specialties } from "@/db/schema";
import { getSessionState } from "@/lib/auth";
import { appOnlyGate } from "@/lib/appOnly";
import { consumeUserDownload } from "@/lib/consumeDownload";
import { createGrant, ensureDownloadTables } from "@/lib/downloadGrants";
import { downloadsPaused } from "@/lib/maintenance";
import { recordSpecialtyDownload } from "@/lib/specialtyStats";
import { storageHeaders } from "@/lib/storage";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: storageHeaders });

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      specialtyId?: string;
      linkIndex?: number;
      source?: "specialty" | "other";
      mode?: "open" | "download";
    } | null;
    const s = await getSessionState();
    if (s.status !== "ok") return fail("unauthorized", 401);
    const blocked = await appOnlyGate(request);
    if (blocked) return blocked;
    if (await downloadsPaused()) return fail("maintenance", 503);

    const specialtyId = body?.specialtyId;
    const linkIndex = body?.linkIndex;
    const source = body?.source === "other" ? "other" : "specialty";
    const mode = body?.mode === "open" ? "open" : "download";
    if (
      !specialtyId ||
      !UUID_RE.test(specialtyId) ||
      !Number.isInteger(linkIndex) ||
      (linkIndex as number) < 0
    ) {
      return fail("bad-request", 400);
    }

    await ensureDownloadTables();
    const [row] = await db
      .select()
      .from(specialties)
      .where(eq(specialties.id, specialtyId))
      .limit(1);
    if (!row) return fail("not-found", 404);

    if (source === "other") {
      // Archive mirrors used to be direct, quota-free anchors. Both previewing
      // and downloading them must now consume the same balance as other files.
      const link = row.otherLinks?.[linkIndex as number];
      if (!link || !/^https?:\/\//i.test(link.url)) return fail("bad-request", 400);
    } else {
      const [hosted] = await db
        .select({ id: hostedFiles.id })
        .from(hostedFiles)
        .where(
          and(
            eq(hostedFiles.kind, "specialty"),
            eq(hostedFiles.itemId, specialtyId),
            eq(hostedFiles.linkIndex, linkIndex as number),
          ),
        )
        .limit(1);
      const legacyExists = Array.isArray(row.links) && (linkIndex as number) < row.links.length;
      if (!hosted && !legacyExists) return fail("bad-request", 400);
    }

    const ok = await consumeUserDownload(s.user.id);
    if (!ok) return fail("download-limit", 403);

    await recordSpecialtyDownload(s.user.id, specialtyId);
    const grant = await createGrant({
      userId: s.user.id,
      kind: source,
      itemId: specialtyId,
      linkIndex: linkIndex as number,
      mode,
    });
    return NextResponse.json(
      { ok: true, url: grant.url, expiresAt: grant.expiresAt },
      { headers: storageHeaders },
    );
  } catch {
    return fail("internal", 500);
  }
}

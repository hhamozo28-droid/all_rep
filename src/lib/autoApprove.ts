import { and, eq, isNull, lte, sql } from "drizzle-orm";
import { db } from "@/db";
import { meta, profiles } from "@/db/schema";

const KEY_AUTO = "autoApprove";
const KEY_HOURS = "autoApproveAfterHours";
const KEY_LAST_ADMIN = "lastAdminSeenAt";

/**
 * Parse the auto-approval delay stored in meta.
 * - missing row (undefined): legacy default of 24 hours;
 * - empty value: auto-approval is immediate (no delay);
 * - positive number: hours of admin absence before auto-approval.
 */
export function parseAutoApproveHours(value: string | undefined): number | null {
  if (value === undefined) return 24;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const hours = Number(trimmed);
  if (!Number.isFinite(hours) || hours < 1) return 24;
  return Math.min(720, Math.max(1, Math.round(hours)));
}

async function readAutoApproveState(): Promise<{ enabled: boolean; hours: number | null }> {
  const [autoRows, hoursRows] = await Promise.all([
    db.select().from(meta).where(eq(meta.key, KEY_AUTO)).limit(1),
    db.select().from(meta).where(eq(meta.key, KEY_HOURS)).limit(1),
  ]);
  return {
    enabled: autoRows[0]?.value === "1",
    hours: parseAutoApproveHours(hoursRows[0]?.value),
  };
}

/**
 * True when the admin enabled auto-approval and left the hours field empty:
 * new registrations are approved immediately at registration time.
 */
export async function isImmediateAutoApproveEnabled(): Promise<boolean> {
  const { enabled, hours } = await readAutoApproveState();
  return enabled && hours === null;
}

/**
 * When the admin enables unattended approval:
 * - if the hours field is empty, every pending registration is approved
 *   immediately (no absence wait);
 * - otherwise, pending registrations older than the configured absence window
 *   are approved once the admin has not been seen for that many hours.
 * Returns the number of approved accounts.
 */
export async function maybeAutoApprove(): Promise<number> {
  const [autoRows, hoursRows, lastRows] = await Promise.all([
    db.select().from(meta).where(eq(meta.key, KEY_AUTO)).limit(1),
    db.select().from(meta).where(eq(meta.key, KEY_HOURS)).limit(1),
    db.select().from(meta).where(eq(meta.key, KEY_LAST_ADMIN)).limit(1),
  ]);
  if (autoRows[0]?.value !== "1") return 0;

  const hours = parseAutoApproveHours(hoursRows[0]?.value);
  const now = Date.now();
  if (hours !== null) {
    const lastSeen = lastRows[0]?.value;
    const lastSeenMs = lastSeen ? Date.parse(lastSeen) : 0;
    if (Number.isFinite(lastSeenMs) && now - lastSeenMs < hours * 3_600_000) {
      return 0;
    }
  }

  const approved = await db
    .update(profiles)
    .set({
      approved: true,
      downloadLimit: sql`CASE WHEN ${profiles.downloadLimit} = 6 THEN 10 ELSE ${profiles.downloadLimit} END`,
    })
    .where(
      and(
        eq(profiles.approved, false),
        isNull(profiles.deletedAt),
        hours === null
          ? undefined
          : lte(profiles.createdAt, new Date(now - hours * 3_600_000)),
      ),
    )
    .returning({ id: profiles.id });
  return approved.length;
}

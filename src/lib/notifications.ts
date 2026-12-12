import { and, desc, eq, isNull, notInArray, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { notificationReads, notifications, profiles } from "@/db/schema";

export async function ensureNotificationTables(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS notifications (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      message text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`ALTER TABLE notifications ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES profiles(id) ON DELETE CASCADE`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS notification_reads (
      user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
      notification_id uuid NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
      read_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (user_id, notification_id)
    )
  `);
}

/**
 * userId omitted = message for every active account; provided = private
 * message for that account.
 *
 * Notifications are transient: a message sent to everyone is stored as one row
 * per account (never as a shared broadcast), so each row can be deleted the
 * moment that account displays it. Nothing is kept as a notification history.
 */
export async function createNotification(message: string, userId?: string | null): Promise<void> {
  const clean = String(message ?? "").trim().slice(0, 500);
  if (!clean) return;
  await ensureNotificationTables();
  if (userId) {
    await db.insert(notifications).values({ message: clean, userId });
    return;
  }
  const recipients = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(
      and(
        isNull(profiles.deletedAt),
        eq(profiles.blocked, false),
        eq(profiles.approved, true),
      ),
    );
  if (recipients.length === 0) return;
  // Chunk the insert to stay well below PostgreSQL's parameter limit.
  for (let i = 0; i < recipients.length; i += 500) {
    await db.insert(notifications).values(
      recipients.slice(i, i + 500).map((row) => ({ message: clean, userId: row.id })),
    );
  }
}

export type UserNotification = {
  id: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export async function listNotifications(userId: string): Promise<UserNotification[]> {
  await ensureNotificationTables();
  const reads = await db.select({ notificationId: notificationReads.notificationId })
    .from(notificationReads)
    .where(eq(notificationReads.userId, userId));
  const readIds = reads.map((r) => r.notificationId);
  // Private notifications are deleted as soon as they are displayed. The read
  // list below only covers legacy broadcasts created before the fan-out change.
  const conditions = [or(isNull(notifications.userId), eq(notifications.userId, userId))];
  if (readIds.length > 0) conditions.push(notInArray(notifications.id, readIds));
  const rows = await db.select().from(notifications)
    .where(and(...conditions))
    .orderBy(desc(notifications.createdAt))
    .limit(50);
  return rows.map((row) => ({
    id: row.id,
    message: row.message,
    createdAt: row.createdAt.toISOString(),
    read: false,
  }));
}

/**
 * Reading a notification deletes it from this user's account.
 * A single id deletes only that notification; without an id, all visible ones.
 * Broadcasts remain for other users (read row = deleted for this user only),
 * while private notifications are deleted outright.
 */
export async function markNotificationsRead(userId: string, notificationId?: string): Promise<void> {
  await ensureNotificationTables();
  const visible = notificationId
    ? and(eq(notifications.id, notificationId), or(isNull(notifications.userId), eq(notifications.userId, userId)))
    : or(isNull(notifications.userId), eq(notifications.userId, userId));
  const rows = await db.select({ id: notifications.id, userId: notifications.userId })
    .from(notifications)
    .where(visible);
  if (rows.length === 0) return;
  const broadcast = rows.filter((row) => row.userId === null);
  if (broadcast.length > 0) {
    await db.insert(notificationReads).values(
      broadcast.map((row) => ({ userId, notificationId: row.id })),
    ).onConflictDoNothing();
  }
  if (notificationId) {
    await db.delete(notifications).where(and(eq(notifications.id, notificationId), eq(notifications.userId, userId)));
  } else {
    await db.delete(notifications).where(eq(notifications.userId, userId));
  }
}

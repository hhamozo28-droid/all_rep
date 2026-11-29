import { eq } from "drizzle-orm";
import { ImapFlow } from "imapflow";
import { db } from "@/db";
import { meta, profiles } from "@/db/schema";

const KEY_LAST_UID = "bounceLastUid";
const KEY_LIST = "bouncedEmails";
const KEY_LAST_SCAN = "lastBounceScanAt";
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

async function metaSet(key: string, value: string): Promise<void> {
  await db.insert(meta).values({ key, value }).onConflictDoUpdate({ target: meta.key, set: { value } });
}

async function metaGet(key: string): Promise<string | null> {
  const [row] = await db.select().from(meta).where(eq(meta.key, key)).limit(1);
  return row?.value ?? null;
}

/** Block a profile whose mailbox rejected the welcome email. */
export async function blockBouncedAccount(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized || normalized === (process.env.SMTP_USER ?? "").toLowerCase()) return false;

  const updated = await db
    .update(profiles)
    .set({ blocked: true })
    .where(eq(profiles.email, normalized))
    .returning({ id: profiles.id });
  if (updated.length === 0) return false;

  let list: string[] = [];
  try {
    list = JSON.parse((await metaGet(KEY_LIST)) ?? "[]") as string[];
  } catch {
    list = [];
  }
  if (!list.includes(normalized)) list.push(normalized);
  await metaSet(KEY_LIST, JSON.stringify(list));
  return true;
}

/** Extract the failed recipient from a mailer-daemon bounce body. */
export function parseBouncedEmail(source: string): string | null {
  // Ignore headers: they contain postmaster/Return-Path addresses, not the failed recipient.
  const split = source.search(/\r?\n\r?\n/);
  const rawBody = split >= 0 ? source.slice(split) : source;
  const text = rawBody.replace(/=\r?\n/g, "").replace(/=([0-9A-F]{2})/gi, (_, hex: string) =>
    String.fromCharCode(parseInt(hex, 16)),
  );
  const curated = [
    /تسليم\s+رسالتك\s+إلى\s*[:>]?\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i,
    /إلى\s*[:>]?\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i,
    /recipient\s*[:>]?\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i,
    /failed\s+recipient[^\n]*?\b([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i,
    /could\s+not\s+be\s+delivered\s+to\s+([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i,
  ];
  for (const re of curated) {
    const m = text.match(re);
    if (m?.[1]) return m[1].toLowerCase();
  }
  const all = text.match(EMAIL_RE) ?? [];
  const sender = (process.env.SMTP_USER ?? "").toLowerCase();
  const candidate = all.find((entry) => {
    const lower = entry.toLowerCase();
    return (
      lower !== sender &&
      !lower.startsWith("postmaster@") &&
      !lower.startsWith("mailer-daemon@") &&
      !lower.endsWith("@googlemail.com")
    );
  });
  return candidate?.toLowerCase() ?? null;
}

/** Poll the sender mailbox for bounce notices and block matching accounts. */
export async function scanBounces(): Promise<{ scanned: number; blocked: string[]; lastUid: number }> {
  const host = process.env.IMAP_HOST?.trim() || "imap.gmail.com";
  const port = Number(process.env.IMAP_PORT?.trim() || 993);
  const user = (process.env.IMAP_USER?.trim() || process.env.SMTP_USER?.trim() || "");
  const pass = (process.env.IMAP_PASSWORD?.trim() || process.env.SMTP_PASSWORD?.trim() || "");
  if (!user || !pass) return { scanned: 0, blocked: [], lastUid: 0 };

  const lastUid = Number((await metaGet(KEY_LAST_UID)) ?? "0") || 0;
  const client = new ImapFlow({
    host,
    port,
    secure: port === 993,
    auth: { user, pass },
    logger: false,
  });
  const blocked: string[] = [];
  let scanned = 0;
  let maxUid = lastUid;

  try {
    await client.connect();
    const lock = await client.getMailboxLock("INBOX");
    try {
      const uids = (await client.search(
        { or: [{ from: "mailer-daemon@googlemail.com" }, { from: "MAILER-DAEMON" }] },
        { uid: true },
      )) as number[];
      for (const uid of uids) {
        if (uid <= lastUid) continue;
        scanned++;
        if (uid > maxUid) maxUid = uid;
        const fetched = await client.fetchOne(String(uid), { source: true, uid: true, envelope: true }, { uid: true });
        const source = fetched && "source" in fetched ? fetched.source?.toString("utf8") ?? "" : "";
        const email = parseBouncedEmail(source);
        console.log(`[bounce] uid=${uid} from=${JSON.stringify(fetched && "envelope" in fetched ? fetched.envelope?.from : "")} parsed=${JSON.stringify(email)} snippet=${JSON.stringify(source.slice(0, 300))}`);
        if (email && (await blockBouncedAccount(email))) blocked.push(email);
      }
    } finally {
      lock.release();
    }
  } finally {
    await client.logout().catch(() => {});
  }

  if (maxUid > lastUid) await metaSet(KEY_LAST_UID, String(maxUid));
  await metaSet(KEY_LAST_SCAN, new Date().toISOString());
  return { scanned, blocked, lastUid: maxUid };
}

/** Throttled scan used from auth flows when no cron job is available. */
export async function maybeScanBounces(intervalMs = 5 * 60_000): Promise<void> {
  const last = await metaGet(KEY_LAST_SCAN);
  if (last && Date.now() - Date.parse(last) < intervalMs) return;
  try {
    await scanBounces();
  } catch {
    /* IMAP failures must never break login/registration */
  }
}

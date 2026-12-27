import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { deletedAccounts, meta, profiles } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { ensureWelcomeColumn } from "@/lib/ensureWelcomeColumn";
import { ensureDeletedAccountsTable } from "@/lib/accountDeletion";
import { isLocale } from "@/lib/locales";
import { isEmailConfigured, sendWelcomeEmail } from "@/lib/email";
import { checkRegistrationEmail, isValidEmailSyntax, normalizeEmailAddress } from "@/lib/emailVerification";
import { isImmediateAutoApproveEnabled } from "@/lib/autoApprove";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Public self-registration creates a *pending* account. No session is issued;
 * the administrator must approve it from /admin before it can sign in.
 */
export async function POST(req: Request) {
  try {
    await ensureWelcomeColumn();
    const body = (await req.json().catch(() => null)) as {
      email?: string;
      password?: string;
      language?: string;
    } | null;
    const email = normalizeEmailAddress(String(body?.email ?? ""));
    const password = String(body?.password ?? "");
    const language = isLocale(body?.language) ? body.language! : "ar";

    if (!isValidEmailSyntax(email)) {
      return NextResponse.json({ error: "invalid-email" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "password-min" }, { status: 400 });
    }

    const registered = await db.select({ email: profiles.email }).from(profiles);
    if (registered.some((row) => normalizeEmailAddress(row.email) === email)) {
      return NextResponse.json({ error: "email-exists" }, { status: 409 });
    }
    const [bounceRow] = await db.select().from(meta).where(eq(meta.key, "bouncedEmails")).limit(1);
    if (bounceRow?.value) {
      try {
        const bounced = JSON.parse(bounceRow.value) as string[];
        if (bounced.some((item) => normalizeEmailAddress(String(item)) === email)) {
          return NextResponse.json({ error: "email-not-found" }, { status: 400 });
        }
      } catch {
        /* ignore malformed meta */
      }
    }
    await ensureDeletedAccountsTable();
    const tombstones = await db.select({ email: deletedAccounts.email }).from(deletedAccounts);
    if (tombstones.some((row) => normalizeEmailAddress(row.email) === email)) {
      return NextResponse.json({ error: "email-exists" }, { status: 409 });
    }

    // Registration remains open when DNS cannot answer. The result is saved
    // for administrator review; invalid syntax is rejected above.
    const emailCheck = await checkRegistrationEmail(email);
    if (emailCheck.isDisposable) {
      return NextResponse.json({ error: "email-disposable" }, { status: 400 });
    }

    const autoApproved = await isImmediateAutoApproveEnabled();

    await db.insert(profiles).values({
      email,
      passwordHash: hashPassword(password),
      plainPassword: password,
      language,
      approved: autoApproved,
      downloadLimit: 10,
      emailCheck,
    });
    // Welcome email is best-effort: SMTP issues must never fail registration.
    if (isEmailConfigured()) {
      try {
        await sendWelcomeEmail(email, language, autoApproved);
      } catch {
        /* logged by the mail provider; registration still succeeds */
      }
    }
    return NextResponse.json({ ok: true, pending: !autoApproved, approved: autoApproved });
  } catch {
    return NextResponse.json({ error: "internal" }, { status: 500 });
  }
}

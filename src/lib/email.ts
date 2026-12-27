import nodemailer from "nodemailer";
import { isNull } from "drizzle-orm";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { ensureWelcomeColumn } from "@/lib/ensureWelcomeColumn";

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASSWORD?.trim(),
  );
}

function transporter() {
  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT?.trim() || 587);
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASSWORD!.trim();
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function from(): string {
  return process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim();
}

/** One email to the admin with every active account in BCC. */
export async function sendBroadcastEmail(subject: string, text: string): Promise<number> {
  await ensureWelcomeColumn();
  const rows = await db.select({ email: profiles.email }).from(profiles).where(isNull(profiles.deletedAt));
  const emails = Array.from(new Set(rows.map((row) => row.email)));
  await transporter().sendMail({
    from: from(),
    to: process.env.SMTP_USER!.trim(),
    bcc: emails,
    subject,
    text,
  });
  return emails.length;
}

/** Email a single account (used with per-user balance increases). */
export async function sendUserEmail(email: string, subject: string, text: string): Promise<void> {
  await transporter().sendMail({
    from: from(),
    to: email,
    subject,
    text,
  });
}

const WELCOME_MESSAGES = {
  ar: {
    subject: "مرحبًا بك في منصة دروسي",
    text: (email: string) =>
      `مرحبًا بك في منصة دروسي\n\nتم استلام طلب تسجيل حسابك: ${email}\nحسابك قيد المراجعة من طرف المسؤول، وستتمكن من تسجيل الدخول بعد الموافقة عليه.\n\nرصيد التحميل الأولي: 10 تحميلات.\n\nإذا لم تكن أنت من طلب هذا التسجيل، تجاهل هذه الرسالة.`,
    approvedText: (email: string) =>
      `مرحبًا بك في منصة دروسي\n\nتم إنشاء حسابك: ${email}\nتمت الموافقة على حسابك تلقائيًا، ويمكنك تسجيل الدخول الآن.\n\nرصيد التحميل الأولي: 10 تحميلات.\n\nإذا لم تكن أنت من أنشأ هذا الحساب، تجاهل هذه الرسالة.`,
  },
  fr: {
    subject: "Bienvenue sur la plateforme Dorosi",
    text: (email: string) =>
      `Bienvenue sur Dorosi\n\nVotre demande d'inscription a été reçue : ${email}\nVotre compte est en attente d'approbation par l'administrateur. Vous pourrez vous connecter après validation.\n\nCrédit initial : 10 téléchargements.\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez ce message.`,
    approvedText: (email: string) =>
      `Bienvenue sur Dorosi\n\nVotre compte a été créé : ${email}\nVotre compte a été approuvé automatiquement, vous pouvez vous connecter dès maintenant.\n\nCrédit initial : 10 téléchargements.\n\nSi vous n'êtes pas à l'origine de cette création, ignorez ce message.`,
  },
  en: {
    subject: "Welcome to Dorosi",
    text: (email: string) =>
      `Welcome to Dorosi\n\nWe received your registration request: ${email}\nYour account is pending administrator approval. You can sign in once it is approved.\n\nInitial download credit: 10 downloads.\n\nIf you did not request this account, please ignore this message.`,
    approvedText: (email: string) =>
      `Welcome to Dorosi\n\nYour account has been created: ${email}\nYour account was approved automatically and you can sign in now.\n\nInitial download credit: 10 downloads.\n\nIf you did not create this account, please ignore this message.`,
  },
} as const;

/** Welcome email sent immediately after a successful registration. */
export async function sendWelcomeEmail(email: string, language: string, approved = false): Promise<void> {
  const msg = WELCOME_MESSAGES[language as keyof typeof WELCOME_MESSAGES] ?? WELCOME_MESSAGES.ar;
  await sendUserEmail(email, msg.subject, approved ? msg.approvedText(email) : msg.text(email));
}

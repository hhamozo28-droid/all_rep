import { promises as dns } from "node:dns";
import { eq, sql } from "drizzle-orm";
import disposableDomains from "disposable-email-domains/index.json";
import wildcardDisposableDomains from "disposable-email-domains/wildcard.json";
import additionalDisposableDomains from "./additional-disposable-domains.json";
import { db } from "@/db";
import { meta } from "@/db/schema";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type RegistrationEmailCheckStatus = "ok" | "risky" | "invalid" | "unknown";

export type RegistrationEmailCheck = {
  checkedAt: string;
  status: RegistrationEmailCheckStatus;
  syntaxValid: boolean;
  /** True when at least one usable MX record exists; null when DNS checking failed. */
  mxValid: boolean | null;
  /** Known disposable-domain or known disposable-MX match; not a guarantee about every provider. */
  isDisposable: boolean;
};

type DisposableDomainsCache = { fetchedAt: number; domains: string[] };
type MxCheck = { mxValid: boolean | null; mxExchanges: string[] };

const DISPOSABLE_CACHE_KEY = "disposableEmailDomainsCache";
const DISPOSABLE_LIST_URL =
  process.env.DISPOSABLE_EMAIL_DOMAINS_URL ||
  "https://raw.githubusercontent.com/disposable-email-domains/disposable-email-domains/main/disposable_email_blocklist.conf";
const DISPOSABLE_REFRESH_MS = 7 * 24 * 60 * 60 * 1000;
const MX_TIMEOUT_MS = 3000;
const REMOTE_LIST_TIMEOUT_MS = 5000;

function normalizeDomain(domain: string): string {
  return domain.trim().toLowerCase().replace(/^\*\./, "").replace(/\.$/, "");
}

/** Open-source disposable/temporary providers plus locally requested additions. */
const BUNDLED_DISPOSABLE_DOMAINS = new Set(
  [...disposableDomains, ...wildcardDisposableDomains, ...additionalDisposableDomains]
    .map(normalizeDomain)
    .filter(Boolean),
);

/**
 * Conservative MX fingerprints. These are only an admin-review signal, not an
 * automatic verdict about a person or mailbox. Shared providers that cannot be
 * identified from MX alone are intentionally not guessed here.
 */
const DISPOSABLE_MX_HOSTS = new Set([
  "discard.email",
  "getnada.com",
  "guerrillamail.com",
  "mail.disposablemail.com",
  "mail.getnada.com",
  "mail.mailinator.com",
  "mail.tempmail.net",
  "mail2.mailinator.com",
  "mailinator.com",
  "mailnesia.com",
  "mx.discard.email",
  "mx.maildrop.cc",
  "smtp.trashmail.com",
  "smtp.yopmail.com",
  "mintserver.mintemail.com",
  "trashmail.com",
  "yopmail.com",
]);

let remoteCache: DisposableDomainsCache | null = null;
let refreshPromise: Promise<number> | null = null;

function matchDomainInSet(rawDomain: string, domains: ReadonlySet<string>): boolean {
  const domain = normalizeDomain(rawDomain);
  if (!domain) return false;
  if (domains.has(domain)) return true;
  const parts = domain.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    if (domains.has(parts.slice(i).join("."))) return true;
  }
  return false;
}

function remoteDomainsMatch(domain: string): boolean {
  return remoteCache ? matchDomainInSet(domain, new Set(remoteCache.domains)) : false;
}

export function isValidEmailSyntax(email: string): boolean {
  return EMAIL_RE.test(email);
}

/** Check the bundled list. `checkRegistrationEmail` also checks the weekly cache. */
export function isDisposableEmailDomain(email: string): boolean {
  const at = email.lastIndexOf("@");
  if (at < 0) return false;
  return matchDomainInSet(email.slice(at + 1), BUNDLED_DISPOSABLE_DOMAINS);
}

export function isDisposableMxExchange(exchange: string): boolean {
  return matchDomainInSet(exchange.trim().toLowerCase().replace(/\.$/, ""), DISPOSABLE_MX_HOSTS);
}

/** Canonicalize duplicate aliases while retaining normal addressing rules for other domains. */
export function normalizeEmailAddress(rawEmail: string): string {
  const trimmed = rawEmail.trim().toLowerCase();
  const at = trimmed.lastIndexOf("@");
  if (at <= 0 || at === trimmed.length - 1) return trimmed;

  let local = trimmed.slice(0, at);
  let domain = normalizeDomain(trimmed.slice(at + 1));
  if (domain === "googlemail.com") domain = "gmail.com";

  if (domain === "gmail.com") {
    const plus = local.indexOf("+");
    if (plus >= 0) local = local.slice(0, plus);
    local = local.replace(/\./g, "");
  }

  return `${local}@${domain}`;
}

function dnsErrorCode(error: unknown): string {
  if (typeof error !== "object" || error === null) return "";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : "";
}

async function checkMxRecords(domain: string): Promise<MxCheck> {
  let timer: NodeJS.Timeout | undefined;
  try {
    const timeout = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), MX_TIMEOUT_MS);
    });
    const result = await Promise.race([dns.resolveMx(domain), timeout]);
    if (result === null) return { mxValid: null, mxExchanges: [] };
    const mxExchanges = result
      .map((record) => record.exchange.trim().replace(/\.$/, ""))
      .filter((exchange) => exchange !== "" && exchange !== ".");
    return { mxValid: mxExchanges.length > 0, mxExchanges };
  } catch (error) {
    // NXDOMAIN/NODATA means there is no usable MX record. Resolver/network
    // failures remain unknown rather than falsely marking an email invalid.
    const code = dnsErrorCode(error);
    const mxValid = code === "ENOTFOUND" || code === "ENODATA" || code === "ENOTIMP" || code === "ENOTSUP" ? false : null;
    return { mxValid, mxExchanges: [] };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function parseRemoteCache(value: string | undefined): DisposableDomainsCache | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as Partial<DisposableDomainsCache>;
    if (typeof parsed.fetchedAt !== "number" || !Number.isFinite(parsed.fetchedAt) || !Array.isArray(parsed.domains)) return null;
    return {
      fetchedAt: parsed.fetchedAt,
      domains: parsed.domains.filter((domain): domain is string => typeof domain === "string").map(normalizeDomain).filter(Boolean),
    };
  } catch {
    return null;
  }
}

async function readPersistentCache(): Promise<DisposableDomainsCache | null> {
  try {
    await db.execute(sql`CREATE TABLE IF NOT EXISTS meta (key text PRIMARY KEY, value text NOT NULL)`);
    const [row] = await db.select({ value: meta.value }).from(meta).where(eq(meta.key, DISPOSABLE_CACHE_KEY)).limit(1);
    return parseRemoteCache(row?.value);
  } catch {
    return null;
  }
}

async function writePersistentCache(cache: DisposableDomainsCache): Promise<void> {
  const value = JSON.stringify(cache);
  await db.execute(sql`CREATE TABLE IF NOT EXISTS meta (key text PRIMARY KEY, value text NOT NULL)`);
  await db.insert(meta)
    .values({ key: DISPOSABLE_CACHE_KEY, value })
    .onConflictDoUpdate({ target: meta.key, set: { value } });
}

async function fetchRemoteDisposableDomains(): Promise<string[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REMOTE_LIST_TIMEOUT_MS);
  try {
    const response = await fetch(DISPOSABLE_LIST_URL, { signal: controller.signal, headers: { accept: "text/plain" } });
    if (!response.ok) throw new Error(`Disposable list HTTP ${response.status}`);
    const text = await response.text();
    const domains = [...new Set(
      text.split(/\r?\n/)
        .map((line) => normalizeDomain(line))
        .filter((line) => line !== "" && !line.startsWith("#")),
    )].sort();
    if (domains.length < 1000) throw new Error("Disposable list download was incomplete");
    return domains;
  } finally {
    clearTimeout(timer);
  }
}

/** Fetch and persist the upstream list. Safe to call from a weekly Cron job. */
export async function refreshDisposableEmailDomains(): Promise<number> {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    const domains = await fetchRemoteDisposableDomains();
    const cache = { fetchedAt: Date.now(), domains };
    remoteCache = cache;
    await writePersistentCache(cache);
    return domains.length;
  })();
  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export async function checkDisposableEmailDomain(email: string): Promise<boolean> {
  const at = email.lastIndexOf("@");
  if (at < 0) return false;
  const domain = email.slice(at + 1);
  if (matchDomainInSet(domain, BUNDLED_DISPOSABLE_DOMAINS)) return true;
  if (remoteDomainsMatch(domain)) return true;

  if (!remoteCache) {
    const persistent = await readPersistentCache();
    if (persistent) remoteCache = persistent;
  }
  if (remoteDomainsMatch(domain)) return true;

  if (remoteCache && Date.now() - remoteCache.fetchedAt < DISPOSABLE_REFRESH_MS) return false;

  try {
    await refreshDisposableEmailDomains();
  } catch {
    // Bundled matching and any previously cached remote list remain available.
  }
  return remoteDomainsMatch(domain);
}

/**
 * Free registration check. This verifies syntax, DNS MX availability and
 * disposable-domain/MX signals. It does NOT probe SMTP port 25 or claim that a
 * particular mailbox exists.
 */
export async function checkRegistrationEmail(rawEmail: string): Promise<RegistrationEmailCheck> {
  const checkedAt = new Date().toISOString();
  const email = normalizeEmailAddress(rawEmail);
  const syntaxValid = isValidEmailSyntax(email);
  let isDisposable = syntaxValid && (await checkDisposableEmailDomain(email));
  let mxValid: boolean | null = null;

  if (syntaxValid) {
    const domain = email.slice(email.lastIndexOf("@") + 1).replace(/\.$/, "");
    const mxCheck = await checkMxRecords(domain);
    mxValid = mxCheck.mxValid;
    if (mxCheck.mxExchanges.some(isDisposableMxExchange)) isDisposable = true;
  }

  const status: RegistrationEmailCheckStatus = !syntaxValid
    ? "invalid"
    : isDisposable
      ? "risky"
      : mxValid === false
        ? "invalid"
        : mxValid === true
          ? "ok"
          : "unknown";

  return { checkedAt, status, syntaxValid, mxValid, isDisposable };
}

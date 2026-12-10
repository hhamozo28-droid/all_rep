import { promises as dns } from "node:dns";
import disposableDomains from "disposable-email-domains/index.json";
import wildcardDisposableDomains from "disposable-email-domains/wildcard.json";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type RegistrationEmailCheckStatus = "ok" | "risky" | "invalid" | "unknown";

export type RegistrationEmailCheck = {
  checkedAt: string;
  status: RegistrationEmailCheckStatus;
  syntaxValid: boolean;
  /** True when at least one usable MX record exists; null when DNS checking failed. */
  mxValid: boolean | null;
  /** Conservative known-disposable-domain match, not a guarantee about every provider. */
  isDisposable: boolean;
};

/** Open-source disposable/temporary providers, bundled locally; no paid API is used. */
const DISPOSABLE_DOMAINS = new Set(
  [
    ...disposableDomains,
    ...wildcardDisposableDomains,
    // Common providers not present in every release of the open-source list.
    "disposablemail.com",
    "emailnator.com",
    "fake-mail.com",
    "temp-mail.io",
  ]
    .map((domain) => domain.trim().toLowerCase().replace(/^\*\./, "").replace(/\.$/, ""))
    .filter(Boolean),
);

const MX_TIMEOUT_MS = 3000;

export function isValidEmailSyntax(email: string): boolean {
  return EMAIL_RE.test(email);
}

export function isDisposableEmailDomain(email: string): boolean {
  const at = email.lastIndexOf("@");
  if (at < 0) return false;
  const domain = email.slice(at + 1).trim().toLowerCase().replace(/\.$/, "");
  if (DISPOSABLE_DOMAINS.has(domain)) return true;
  const parts = domain.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(parts.slice(i).join("."))) return true;
  }
  return false;
}

function dnsErrorCode(error: unknown): string {
  if (typeof error !== "object" || error === null) return "";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : "";
}

async function checkMxRecords(domain: string): Promise<boolean | null> {
  let timer: NodeJS.Timeout | undefined;
  try {
    const timeout = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), MX_TIMEOUT_MS);
    });
    const result = await Promise.race([dns.resolveMx(domain), timeout]);
    if (result === null) return null;
    return result.some((record) => record.exchange.trim() !== "" && record.exchange.trim() !== ".");
  } catch (error) {
    // NXDOMAIN/NODATA means there is no usable MX record. Resolver/network
    // failures remain unknown rather than falsely marking an email invalid.
    const code = dnsErrorCode(error);
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "ENOTIMP" || code === "ENOTSUP") return false;
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Free registration check. This verifies syntax, DNS MX availability and a
 * known disposable-domain list. It deliberately does NOT probe SMTP port 25 or
 * claim that a particular mailbox exists.
 */
export async function checkRegistrationEmail(rawEmail: string): Promise<RegistrationEmailCheck> {
  const checkedAt = new Date().toISOString();
  const email = rawEmail.trim().toLowerCase();
  const syntaxValid = isValidEmailSyntax(email);
  const isDisposable = syntaxValid && isDisposableEmailDomain(email);
  let mxValid: boolean | null = null;

  if (syntaxValid) {
    const domain = email.slice(email.lastIndexOf("@") + 1).replace(/\.$/, "");
    // A disposable match is already a strong admin signal; still check MX when
    // available, but any DNS outcome cannot change the disposable classification.
    mxValid = await checkMxRecords(domain);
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

/** Program category of a specialty, stored in `specialties.track`. */
export type TrackKey = "app" | "pe" | "p" | "q" | "default";

export const TRACK_KEYS: TrackKey[] = ["app", "pe", "p", "q", "default"];

/** Color and i18n key for each category (inline styles keep Tailwind JIT happy). */
export const TRACK_META: Record<TrackKey, { hex: string; labelKey: string }> = {
  app: { hex: "#2563EB", labelKey: "trackApp" },
  pe: { hex: "#7C3AED", labelKey: "trackPe" },
  p: { hex: "#EA580C", labelKey: "trackP" },
  q: { hex: "#059669", labelKey: "trackQ" },
  default: { hex: "#64748B", labelKey: "trackDefault" },
};

const ALIASES: Record<string, TrackKey> = {
  app: "app",
  "تمهين": "app",
  "apprentissage": "app",
  pe: "pe",
  "إقامي": "pe",
  "اقامي": "pe",
  "residence": "pe",
  p: "p",
  "معابر": "p",
  "passerelle": "p",
  q: "q",
  "كفاءة مهنية": "q",
  "competence": "q",
  "competency": "q",
  default: "default",
  "تكوين": "default",
  "formation": "default",
  "عادي": "default",
};

/** Accept stored keys, Arabic labels, or the suffix written in the Word column. */
export function normalizeTrack(value: unknown): TrackKey | null {
  if (value === null || value === undefined) return null;
  const v = String(value).trim().toLowerCase();
  if (!v) return null;
  return ALIASES[v] ?? null;
}

export function isTrackKey(value: unknown): value is TrackKey {
  return typeof value === "string" && TRACK_KEYS.includes(value as TrackKey);
}

/**
 * Derive the category from the first token of a specialty code.
 * Longest suffix first so `App` is not mistaken for `P`, and `PE` not for `P`.
 */
export function trackFromCode(code: string): TrackKey | null {
  const token = String(code ?? "").trim().split(/\s+/)[0] || "";
  const match = token.match(/(App|PE|P|Q)$/i);
  if (!match) return null;
  switch (match[1].toUpperCase()) {
    case "APP":
      return "app";
    case "PE":
      return "pe";
    case "P":
      return "p";
    case "Q":
      return "q";
    default:
      return null;
  }
}

/** Priority: admin override > Word column > upload default > code > fallback. */
export function resolveTrack(
  code: string,
  parsed: unknown,
  uploadDefault: unknown,
  override: unknown,
): TrackKey {
  return (
    normalizeTrack(override) ??
    normalizeTrack(parsed) ??
    normalizeTrack(uploadDefault) ??
    trackFromCode(code) ??
    "default"
  );
}

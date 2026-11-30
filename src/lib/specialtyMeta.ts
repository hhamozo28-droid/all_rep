import registry from "@/data/specialty-meta.json";

type MetaEntry = {
  trainingType?: string;
  sourceProgramDate?: string;
  publishedAt?: string;
  note?: string;
};

const entries = registry as Record<string, MetaEntry>;

/** First token of the stored code, e.g. "IAA0713 تربية النحل" -> "IAA0713". */
export function specialtyCodeKey(code: string): string {
  return String(code ?? "").trim().split(/\s+/)[0]?.toUpperCase() ?? "";
}

export function trainingTypeForCode(code: string): string | null {
  return entries[specialtyCodeKey(code)]?.trainingType ?? null;
}

export function specialtyNoteForCode(code: string): string | null {
  return entries[specialtyCodeKey(code)]?.note ?? null;
}

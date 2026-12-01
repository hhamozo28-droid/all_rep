/** Archive.org mirror exposed in the "other links" tab. */
export interface SpecialtyOtherLink {
  name: string;
  title?: string;
  folder: string;
  url: string;
}

export interface SpecialtyItem {
  id: string;
  idx: number;
  code: string;
  name: string;
  contentType: string | null;
  modules: number;
  lessons: number;
  filesCount: number;
  sizeMb: number;
  /** Opaque link descriptors; the real URL requires a one-attempt grant. */
  links: { index: number; name?: string }[];
  otherLinks?: SpecialtyOtherLink[];
  otherLinksCount?: number;
  otherLinksFolders?: string[];
  trainingType?: string | null;
  /** Program category: app | pe | p | q | default. */
  track: string | null;
  version: number;
  publishedAt: string;
}

export interface CatalogResponse {
  items: SpecialtyItem[];
  version: number;
  publishedAt: string | null;
  updatedAt: number;
}

export { formatMb, formatDate } from "@/lib/client";

import data from "@/data/other-links-i18n.json";

type Strings = {
  otherLinksTitle: string;
  otherLinksHint: string;
  otherLinksEmpty: string;
  noFilesInFolder: string;
  folderModulePlans: string;
  folderLessonPlans: string;
  folderNotes: string;
};

const dict = data as Record<string, Strings>;

/** Strings are read directly so remote edits to i18n.tsx cannot remove them. */
export function otherLinksText(locale: string): Strings {
  return dict[locale] ?? dict.ar;
}

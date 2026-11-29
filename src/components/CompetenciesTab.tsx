"use client";

import { useI18n } from "@/lib/i18n";
import { COMPETENCIES_ARCHIVE_ITEM } from "@/lib/archiveCompetencies";

export default function CompetenciesTab() {
  const { t } = useI18n();
  return (
    <section className="rounded-lg border border-line bg-white p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-semibold text-ink">{t("competenciesArchiveTitle")}</h2>
        <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary-deep">
          archive.org
        </span>
      </div>
      <p className="mt-2 text-sm text-soft">{t("competenciesEmpty")}</p>
      <p className="mt-3 rounded-md bg-paper p-3 text-xs leading-6 text-soft" dir="ltr">
        {COMPETENCIES_ARCHIVE_ITEM}
      </p>
    </section>
  );
}

"use client";

import { useRouter } from "next/navigation";
import DownloadLink from "@/components/DownloadLink";
import { useDownloadStatus } from "@/components/DownloadStatusProvider";
import { IconChevronRight } from "@/components/icons";
import type { SpecialtyItem } from "@/types/specialty";
import { formatMb } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { badgeStyle, cardStyle, iconLetter } from "@/lib/tint";
import { specialtyName } from "@/lib/specialtyNames";
import { otherLinksText } from "@/lib/otherLinksText";
import { TRACK_META, normalizeTrack, trackFromCode } from "@/lib/specialtyTrack";

export default function SpecialtyCard({ item }: { item: SpecialtyItem }) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const ot = otherLinksText(locale);
  const { canDownload, remaining } = useDownloadStatus();
  const sheetsLink = item.links.find((link) => link.index === 0);
  const notesLink = item.links.find((link) => link.index === 1);
  const code = item.code.split(/\s+/)[0] || item.code;
  const track = normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "pe";
  const trackMeta = TRACK_META[track];
  const trainingType = String(item.trainingType ?? "").trim();
  const number = new Intl.NumberFormat(locale);
  // New-style has "مخططات المقاييس", old-style has "المخططات" + "المemorats"
  const isNewStyle = (item.otherLinksFolders ?? []).includes("مخططات المقاييس");
  // Old-style folders: "المخططات", "المemorats", "روابط أخرى"
  const oldStyleFolders = ["المخططات", "المemorats", "روابط أخرى"];
  // New-style folders: "مخططات المقاييس", "مخططات الدروس"
  const newPlanFolders = ["مخططات المقاييس", "مخططات الدروس"];
  // For old-style: show 3 vertical buttons; for new-style: show 3 colored buttons
  const showCount = (value: number) => (value > 0 ? number.format(value) : "/");

  const hasPlanTabs = isNewStyle
    ? newPlanFolders.some((folder) => (item.otherLinksFolders ?? []).includes(folder))
    : oldStyleFolders.some((folder) => (item.otherLinksFolders ?? []).includes(folder));
  const stats: { label: string; value: string }[] = [
    { label: `${t("modules")}:`, value: showCount(item.modules) },
    { label: `${t("lessons")}:`, value: showCount(item.lessons) },
    { label: `${t("files")}:`, value: number.format(item.filesCount) },
    { label: `${t("size")}:`, value: formatMb(item.sizeMb, locale) },
  ];
  return (
    <div
      className="relative flex h-[5.5cm] w-full flex-col overflow-hidden rounded-lg border border-line p-2.5 text-start sm:h-[6.5cm] sm:w-[4.6cm]"
      style={cardStyle(item.code)}
    >
      <div className="flex h-full flex-col justify-between">
        <button
          type="button"
          onClick={() => router.push(`/specialty/${item.id}`)}
          className="block shrink-0 text-start"
        >
          <div className="flex items-center gap-1.5">
            <span dir="ltr" className="truncate text-[10px] font-mono font-semibold text-primary-deep">
              {code}
            </span>
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none text-white"
              style={{ backgroundColor: trainingType ? "#0F766E" : trackMeta.hex }}
            >
              {trainingType || t(trackMeta.labelKey)}
            </span>
          </div>
          <div className="mt-0 flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold"
              style={badgeStyle(item.code)}
            >
              {iconLetter(item.code)}
            </span>
            <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-ink">
              {specialtyName(item, locale)}
            </span>
          </div>
        </button>
        <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-0 text-[9px]">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span className="text-soft">{s.label}</span>
              <span className="font-semibold text-ink" dir="ltr">{s.value}</span>
            </div>
          ))}
        </div>
        {/* Old-style: 3 vertical buttons; New-style: 3 colored buttons (existing) */}
        {!hasPlanTabs && (
          <div className="mt-2 flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => router.push(`/specialty/${item.id}#other-links`)}
              title={ot.otherLinksHint}
              className="w-full whitespace-nowrap rounded border px-2 py-1.5 text-[9px] font-bold text-primary shadow-sm hover:opacity-90"
            >
              {ot.otherLinksTitle} ({number.format(item.otherLinksCount ?? 0)})
            </button>
            <button
              type="button"
              onClick={() => router.push(`/specialty/${item.id}?tab=المخططات#other-links`)}
              title={t("folderLessonPlans")}
              className="w-full whitespace-nowrap rounded border px-2 py-1.5 text-[9px] font-bold text-secondary shadow-sm hover:opacity-90"
            >
              {t("folderLessonPlans")}
            </button>
            <button
              type="button"
              onClick={() => router.push(`/specialty/${item.id}?tab=المmemorats#other-links`)}
              title={t("folderNotes")}
              className="w-full whitespace-nowrap rounded border px-2 py-1.5 text-[9px] font-bold text-secondary shadow-sm hover:opacity-90"
            >
              {t("folderNotes")}
            </button>
          </div>
        )}
        {hasPlanTabs && (
          <div className="mt-1 flex flex-col items-start gap-[1cm]">
            {[  { folder: "مخططات المقاييس", label: ot.folderModulePlans, color: "#059669" },
              { folder: "مخططات الدروس", label: ot.folderLessonPlans, color: "#2563EB" },
              { folder: "المmemorats", label: ot.folderNotes, color: "#EA580C" },
            ].map((tab) => (
              <button
                key={tab.folder}
                type="button"
                onClick={() =>
                  router.push(
                    `/specialty/${item.id}?tab=${encodeURIComponent(tab.folder)}#other-links`,
                  )
                }
                title={tab.label}
                style={{ backgroundColor: tab.color, borderColor: tab.color }}
                className="w-full whitespace-nowrap rounded border px-0.5 py-0 text-[7px] font-bold leading-none text-white shadow-sm hover:opacity-90"
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        {!canDownload ? (
          <p className="mt-1 text-[9px] font-medium text-danger">{t("downloadLimitMessage")}</p>
        ) : remaining !== null && remaining > 0 ? (
          <p className="mt-1 text-[9px] text-brown">
            {t("downloadsRemainingLabel").replace("%d", String(remaining))}
          </p>
        ) : null}
      </div>
      <span className="pointer-events-none absolute end-2.5 bottom-2.5 text-soft" aria-hidden="true">
        <IconChevronRight className="h-4 w-4" />
      </span>
    </div>
  );
}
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
  const newPlanFolders = ["مخططات المقاييس", "مخططات الدروس"];
  const hasPlanTabs = newPlanFolders.some((folder) =>
    (item.otherLinksFolders ?? []).includes(folder),
  );
  const showCount = (value: number) => (value > 0 ? number.format(value) : "/");
  // Numbers sit right next to their titles: "وحدات: 60", "دروس: 134", ...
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
          <div className="mt-1 flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold"
              style={badgeStyle(item.code)}
            >
              {iconLetter(item.code)}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-ink">
              {specialtyName(item, locale)}
            </span>
          </div>
        </button>
        <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span className="text-soft">{s.label}</span>
              <span className="font-semibold text-ink" dir="ltr">{s.value}</span>
            </div>
          ))}
        </div>
        <div className={`flex items-center gap-3 ${hasPlanTabs ? "" : "mt-2"}`}>
          {sheetsLink && (
            <DownloadLink
              specialtyId={item.id}
              linkIndex={sheetsLink.index}
              label={t("linkSheets")}
            />
          )}
          {notesLink && (
            <DownloadLink
              specialtyId={item.id}
              linkIndex={notesLink.index}
              label={t("linkNotes")}
            />
          )}
          {!hasPlanTabs && (
            <button
              type="button"
              onClick={() => router.push(`/specialty/${item.id}#other-links`)}
              title={ot.otherLinksHint}
              className="whitespace-nowrap font-semibold text-primary hover:underline"
            >
              {ot.otherLinksTitle} ({number.format(item.otherLinksCount ?? 0)})
            </button>
          )}
        </div>
        {hasPlanTabs && (
          <div className="mt-1 flex flex-col items-start gap-[1cm]">
            {[
              { folder: "مخططات المقاييس", label: ot.folderModulePlans, color: "#059669" },
              { folder: "مخططات الدروس", label: ot.folderLessonPlans, color: "#2563EB" },
              { folder: "المذكرات", label: ot.folderNotes, color: "#EA580C" },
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
                className="w-full whitespace-nowrap rounded border px-0.5 py-0.5 text-[8px] font-bold leading-none text-white shadow-sm hover:opacity-90"
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        {!canDownload ? (
          <p className="mt-1 text-[10px] font-medium text-danger">{t("downloadLimitMessage")}</p>
        ) : remaining !== null && remaining > 0 ? (
          <p className="mt-1 text-[10px] text-brown">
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

"use client";

import Link from "next/link";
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
  const contentType = String(item.contentType ?? "").trim();
  const name = specialtyName(item, locale);
  const number = new Intl.NumberFormat(locale);
  const newPlanFolders = ["مخططات المقاييس", "مخططات الدروس"];
  const hasPlanTabs = newPlanFolders.some((folder) =>
    (item.otherLinksFolders ?? []).includes(folder),
  );
  const showCount = (value: number) => (value > 0 ? number.format(value) : "/");
  const titleId = `specialty-title-${item.id}`;
  const stats = [
    { label: t("modules"), value: showCount(item.modules) },
    { label: t("lessons"), value: showCount(item.lessons) },
    { label: t("files"), value: number.format(item.filesCount) },
    { label: t("size"), value: formatMb(item.sizeMb, locale) },
  ];
  const planTabs = [
    { folder: "مخططات المقاييس", label: ot.folderModulePlans, color: "#059669" },
    { folder: "مخططات الدروس", label: ot.folderLessonPlans, color: "#2563EB" },
    { folder: "المذكرات", label: ot.folderNotes, color: "#EA580C" },
  ];
  const pillClass =
    "inline-flex items-center whitespace-nowrap rounded-md border border-line bg-white/75 px-2 py-1 text-[10px] font-semibold leading-none text-primary-deep shadow-sm transition hover:bg-white";

  return (
    <article
      aria-labelledby={titleId}
      className="group relative flex h-full min-h-[17rem] w-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-4 text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-primary/70 focus-within:ring-offset-2"
      style={cardStyle(item.code)}
    >
      {/* Full specialty background image */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(/backgrounds/${code}.webp)` }}
      />
      {/* Readability veil */}
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(250,249,246,0.56) 0%, rgba(250,249,246,0.70) 48%, rgba(250,249,246,0.92) 100%)",
        }}
      />

      {/* Top accent mark — start/right in Arabic */}
      <span aria-hidden="true" className="absolute top-4 start-4 z-10 h-3 w-1.5 rounded-sm bg-primary" />

      {/* Full-card link (sits under the interactive actions) */}
      <Link
        href={`/specialty/${item.id}`}
        aria-label={name}
        className="absolute inset-0 z-[1] rounded-2xl"
      />

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
        {/* Header: badge (start/right) + Latin code (end/left) */}
        <div className="flex items-start justify-between gap-2">
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm"
            style={{ backgroundColor: trainingType ? "#0F766E" : trackMeta.hex }}
          >
            {trainingType || t(trackMeta.labelKey)}
          </span>
          <span
            dir="ltr"
            className="min-w-0 truncate text-left font-mono text-[11px] font-semibold tracking-tight text-primary-deep"
          >
            {code}
          </span>
        </div>

        {/* Title + content type */}
        <div className="mt-3 flex items-start gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white shadow-sm"
            style={badgeStyle(item.code)}
          >
            {iconLetter(item.code)}
          </span>
          <div className="min-w-0 flex-1">
            <h3
              id={titleId}
              className="line-clamp-2 font-arabic-display text-base font-bold leading-snug text-ink"
            >
              {name}
            </h3>
            {contentType ? (
              <p className="mt-1 truncate text-[10px] leading-tight text-soft">{contentType}</p>
            ) : null}
          </div>
        </div>

        {/* Basic info — distributed across a two-column panel */}
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 rounded-xl border border-white/70 bg-white/60 px-3 py-2 text-[10px] shadow-sm backdrop-blur-sm">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between gap-1">
              <dt className="text-soft">{stat.label}:</dt>
              <dd dir="ltr" className="font-semibold text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Actions pinned to the bottom */}
        <div className="mt-auto pt-3 pe-5">
          {hasPlanTabs ? (
            <div className="pointer-events-auto flex flex-wrap items-center justify-start gap-1.5">
              {planTabs.map((tab) => (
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
                  className="inline-flex cursor-pointer items-center whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-bold leading-none text-white shadow-sm transition hover:opacity-90"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="pointer-events-auto flex flex-wrap items-center justify-start gap-1.5">
              <button
                type="button"
                onClick={() => router.push(`/specialty/${item.id}#other-links`)}
                title={ot.otherLinksHint}
                className="inline-flex cursor-pointer items-center whitespace-nowrap rounded-md border border-line bg-white/75 px-2 py-1 text-[10px] font-bold leading-none text-primary shadow-sm transition hover:bg-white"
              >
                {ot.otherLinksTitle}
              </button>
              <button
                type="button"
                onClick={() => router.push(`/specialty/${item.id}?tab=المخططات#other-links`)}
                title={ot.folderLessonPlans}
                className={pillClass}
              >
                {ot.folderLessonPlans}
              </button>
              <button
                type="button"
                onClick={() => router.push(`/specialty/${item.id}?tab=المذكرات#other-links`)}
                title={ot.folderNotes}
                className={pillClass}
              >
                {ot.folderNotes}
              </button>
            </div>
          )}

          {/* Direct downloads + quota status */}
          <div className="pointer-events-auto mt-2 flex flex-wrap items-center gap-1.5">
            {sheetsLink ? (
              <DownloadLink
                specialtyId={item.id}
                linkIndex={sheetsLink.index}
                label={t("linkSheets")}
                className={pillClass}
              />
            ) : null}
            {notesLink ? (
              <DownloadLink
                specialtyId={item.id}
                linkIndex={notesLink.index}
                label={t("linkNotes")}
                className={pillClass}
              />
            ) : null}
            {!canDownload ? (
              <span className="inline-flex items-center text-[10px] font-semibold leading-none text-danger">
                {t("downloadLimitMessage")}
              </span>
            ) : remaining !== null && remaining > 0 ? (
              <span className="inline-flex items-center text-[10px] font-medium leading-none text-brown">
                {t("downloadsRemainingLabel").replace("%d", String(remaining))}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-4 end-4 z-10 text-soft" aria-hidden="true">
        <IconChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      </span>
    </article>
  );
}

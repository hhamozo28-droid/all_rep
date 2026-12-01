"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DownloadLink from "@/components/DownloadLink";
import { useDownloadStatus } from "@/components/DownloadStatusProvider";
import { formatDate, formatMb } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import type { SpecialtyItem } from "@/types/specialty";
import { badgeStyle, iconLetter } from "@/lib/tint";
import { specialtyName } from "@/lib/specialtyNames";
import { TRACK_META, normalizeTrack, trackFromCode } from "@/lib/specialtyTrack";
import { otherLinksText } from "@/lib/otherLinksText";

export default function SpecialtyDetail({ item }: { item: SpecialtyItem }) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const number = new Intl.NumberFormat(locale);
  const ot = otherLinksText(locale);
  const otherLinks = item.otherLinks ?? [];
  const coreFolders = ["مخططات المقاييس", "مخططات الدروس"];
  // Measure codes: extract from otherLinks when available; fall back to known HRT04Q codes
  // when the folder is present in otherLinksFolders (API may not return full otherLinks)
  const metricMeasureCodes = (otherLinks?.length > 0
    ? otherLinks.filter((link) => link.folder === "مخططات المقاييس")
        .map((link) => {
          const match = link.name?.match(/HRT04Q_(MC[12]|MQ[12])_/);
          return match ? match[1] : null;
        })
        .filter(Boolean) as string[]
    : item.otherLinksFolders?.includes("مخططات المقاييس")
      ? ['MC1', 'MC2', 'MQ1', 'MQ2']
      : []) as string[];
  const foundFolders = [...new Set(otherLinks.map((link) => link.folder))];
  const folders = [
    ...coreFolders,
    ...foundFolders.filter((folder) => !coreFolders.includes(folder)),
  ];
  const defaultFolder =
    coreFolders.find((folder) => foundFolders.includes(folder)) ??
    foundFolders[0] ??
    coreFolders[0] ??
    "";
  const [activeFolder, setActiveFolder] = useState(defaultFolder);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    if (requested && folders.includes(requested)) setActiveFolder(requested);
  }, [folders.join("|")]);
  const currentFolder = folders.includes(activeFolder) ? activeFolder : defaultFolder;
  const shownLinks = otherLinks.filter((link) => link.folder === currentFolder);
  const track = normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "pe";
  const trackMeta = TRACK_META[track];
  const { canDownload, remaining } = useDownloadStatus();
  const showCount = (value: number) => (value > 0 ? number.format(value) : "/");
  const details = [
    [`${t("modules")}`, showCount(item.modules)],
    [`${t("lessons")}`, showCount(item.lessons)],
    [`${t("files")}`, number.format(item.filesCount)],
    [`${t("size")}`, formatMb(item.sizeMb, locale)],
  ];

  return (
    <div className="space-y-4">
      <button onClick={() => router.back()} className="text-sm text-primary">
        ← {t("back")}
      </button>

      <section className="rounded-lg border border-line bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <p dir="ltr" className="font-mono text-sm font-semibold text-primary-deep text-start">
            {metricMeasureCodes.length > 0
              ? `HRT04Q ${metricMeasureCodes.join(', ')}`
              : item.code}
          </p>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
            style={{ backgroundColor: trackMeta.hex }}
          >
            {t(trackMeta.labelKey)}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-base font-extrabold text-white"
            style={badgeStyle(item.code)}
          >
            {iconLetter(item.code)}
          </span>
          <h1 className="text-xl font-bold text-ink">{specialtyName(item, locale)}</h1>
        </div>
        {item.contentType && <p className="mt-1 text-sm text-soft">{item.contentType}</p>}
        <div className="mt-4 grid grid-cols-2 gap-y-3 border-t border-line pt-4 text-sm">
          {details.map(([label, value]) => (
            <div key={label}>
              <p className="text-soft">{label}</p>
              <p className="font-medium text-ink">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-soft">
          {t("published")}: {formatDate(item.publishedAt, locale)}
        </p>
      </section>

      <section className="rounded-lg border border-line bg-white p-5">
        <h2 className="font-semibold text-ink">{t("linksTitle")}</h2>
        <p className="mt-1 text-sm text-soft">{t("oneTimeHint")}</p>
        {!canDownload && (
          <p role="status" className="mt-4 text-sm text-danger">
            {t("downloadLimitMessage")}
          </p>
        )}
        {item.links.length === 0 ? (
          <p className="mt-4 text-sm text-soft">{t("noResults")}</p>
        ) : (
          <ol className="mt-3 divide-y divide-line">
            {item.links.map((link) => (
              <li key={link.index} className="flex items-center justify-between gap-3 py-3">
                <span className="min-w-0 truncate text-sm text-soft">
                  {link.index + 1}.{" "}
                  {link.name ??
                    (link.index === 0
                      ? t("linkSheets")
                      : link.index === 1
                        ? t("linkNotes")
                        : t("hostedFile"))}
                </span>
                <DownloadLink
                  specialtyId={item.id}
                  linkIndex={link.index}
                  label={t("download")}
                  className="shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-deep"
                />
              </li>
            ))}
          </ol>
        )}
        {canDownload && remaining !== null && remaining > 0 && (
          <p className="mt-3 text-sm text-brown">{t("downloadsRemainingLabel").replace("%d", String(remaining))}</p>
        )}
      </section>

      <section id="other-links" className="scroll-mt-4 rounded-lg border border-line bg-white p-5">
        <h2 className="font-semibold text-ink">{ot.otherLinksTitle}</h2>
        <p className="mt-1 text-sm text-soft">{ot.otherLinksHint}</p>
        {otherLinks.length === 0 ? (
          <p className="mt-3 text-sm text-soft">{ot.otherLinksEmpty}</p>
        ) : (
          <>
            <div className="mt-3 flex flex-wrap gap-1.5 border-b border-line" role="tablist">
              {folders.map((folder) => (
                <button
                  key={folder}
                  type="button"
                  role="tab"
                  aria-selected={currentFolder === folder}
                  onClick={() => setActiveFolder(folder)}
                  className={`rounded-t-lg border-b-2 pb-2 text-sm font-medium ${
                    currentFolder === folder
                      ? "border-primary text-ink"
                      : "border-transparent text-soft hover:text-ink"
                  }`}
                >
                  {folder} ({number.format(otherLinks.filter((link) => link.folder === folder).length)})
                </button>
              ))}
            </div>
            <ol className="mt-3 divide-y divide-line">
              {shownLinks.map((link) => (
                <li key={link.url} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0 truncate text-sm text-soft" dir="auto">
                    {link.title ?? (link.name.includes("/") ? link.name.split("/").pop() : link.name)}
                  </span>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md border border-line px-3 py-2 text-sm font-semibold text-primary hover:bg-paper"
                  >
                    {t("download")}
                  </a>
                </li>
              ))}
            </ol>
            {shownLinks.length === 0 && (
              <p className="mt-3 text-sm text-soft">{ot.noFilesInFolder}</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

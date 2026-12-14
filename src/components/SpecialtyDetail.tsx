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
  const plansFolder = "المخططات";
  const entries = otherLinks.map((link, index) => ({ link, index }));
  const planEntries = entries.filter((entry) => entry.link.folder === plansFolder);
  const archivedEntries = entries.filter((entry) => entry.link.folder !== plansFolder);
  const foundFolders = [...new Set(archivedEntries.map((entry) => entry.link.folder))];
  const folders = [...foundFolders];
  const defaultFolder = folders[0] ?? "";
  const [activeFolder, setActiveFolder] = useState(defaultFolder);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    if (requested && folders.includes(requested)) setActiveFolder(requested);
  }, [folders.join("|")]);
  const currentFolder = folders.includes(activeFolder) ? activeFolder : defaultFolder;
  const shownEntries = archivedEntries.filter((entry) => entry.link.folder === currentFolder);
  const metricMeasureCodes = (otherLinks.length > 0
    ? otherLinks
        .filter((link) => link.folder === "مخططات المقاييس")
        .map((link) => {
          const match = (link.title ?? link.name)?.match(/HRT04Q_(MC[12]|MQ[12])_/);
          return match ? match[1] : null;
        })
        .filter(Boolean) as string[]
    : item.otherLinksFolders?.includes("مخططات المقاييس")
      ? ["MC1", "MC2", "MQ1", "MQ2"]
      : []) as string[];
  const track = normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "pe";
  const trackMeta = TRACK_META[track];
  const code = item.code.split(/\s+/)[0] || item.code;
  const [heroStrip, setHeroStrip] = useState<string | null>(null);
  const [heroThumb, setHeroThumb] = useState<string | null>(null);
  useEffect(() => {
    if (!code) return;
    let cancelled = false;
    const wide = `/backgrounds/wide/${code}.webp`;
    const square = `/backgrounds/${code}.webp`;
    const strip = new Image();
    strip.onload = () => { if (!cancelled) setHeroStrip(wide); };
    strip.onerror = () => {
      const fallback = new Image();
      fallback.onload = () => { if (!cancelled) setHeroStrip(square); };
      fallback.onerror = () => { if (!cancelled) setHeroStrip(null); };
      fallback.src = square;
    };
    strip.src = wide;
    const thumb = new Image();
    thumb.onload = () => { if (!cancelled) setHeroThumb(square); };
    thumb.onerror = () => { if (!cancelled) setHeroThumb(null); };
    thumb.src = square;
    return () => { cancelled = true; };
  }, [code]);
  const heroImage = heroStrip ?? heroThumb;
  const { canDownload, remaining } = useDownloadStatus();
  const showCount = (value: number) => (value > 0 ? number.format(value) : "/");
  const details = [
    [`${t("modules")}`, showCount(item.modules)],
    [`${t("lessons")}`, showCount(item.lessons)],
    [`${t("files")}`, number.format(item.filesCount)],
    [`${t("size")}`, formatMb(item.sizeMb, locale)],
  ];

  const actionClass =
    "rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-deep";

  const openAction = (specialtyId: string, linkIndex: number) => (
    <DownloadLink
      specialtyId={specialtyId}
      linkIndex={linkIndex}
      source="other"
      mode="open"
      label={t("guideOpen")}
      className={actionClass}
    />
  );
  const downloadAction = (specialtyId: string, linkIndex: number) => (
    <DownloadLink
      specialtyId={specialtyId}
      linkIndex={linkIndex}
      source="other"
      mode="download"
      label={t("download")}
      className={actionClass}
    />
  );
  const linkLabel = (link: { title?: string; name: string }) =>
    link.title ?? (link.name.includes("/") ? link.name.split("/").pop() : link.name);

  return (
    <div className="space-y-4">
      <button onClick={() => router.back()} className="text-sm text-primary">
        ← {t("back")}
      </button>

      <section className="overflow-hidden rounded-lg border border-line bg-white">
        {heroImage && (
          <div
            className="relative h-[104px] w-full"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(250,249,246,0.05) 0%, rgba(255,255,255,0.46) 100%)",
              }}
            />
          </div>
        )}
        <div className={heroImage ? "relative px-5 pb-5" : "relative p-5"}>
          {heroImage && (
            <div
              aria-hidden="true"
              className="-mt-7 mb-3 h-14 w-14 rounded-2xl border-4 border-white shadow-md"
              style={{
                backgroundImage: `url(${heroThumb ?? heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          )}
        <div className="flex items-center justify-between gap-2">
          <p dir="ltr" className="font-mono text-sm font-semibold text-primary-deep text-start">
            {metricMeasureCodes.length > 0 ? `HRT04Q ${metricMeasureCodes.join(", ")}` : item.code}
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
        </div>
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
                <div className="flex shrink-0 items-center gap-2">
                  {link.index === 0 ? (
                    <DownloadLink
                      specialtyId={item.id}
                      linkIndex={link.index}
                      source="specialty"
                      mode="open"
                      label={t("guideOpen")}
                      className={actionClass}
                    />
                  ) : null}
                  <DownloadLink
                    specialtyId={item.id}
                    linkIndex={link.index}
                    source="specialty"
                    mode="download"
                    label={t("download")}
                    className={actionClass}
                  />
                </div>
              </li>
            ))}
          </ol>
        )}
        {planEntries.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-ink">{t("linkSheets")}</h3>
            <p className="mt-1 text-sm text-soft">{t("openHint")}</p>
            <ol className="mt-3 divide-y divide-line">
              {planEntries.map(({ link, index }) => (
                <li key={`${link.url}-${index}`} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0 truncate text-sm text-soft" dir="auto">
                    {linkLabel(link)}
                  </span>
                  <div className="flex shrink-0 items-center gap-2">
                    {openAction(item.id, index)}
                    {downloadAction(item.id, index)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
        {canDownload && remaining !== null && remaining > 0 && (
          <p className="mt-3 text-sm text-brown">{t("downloadsRemainingLabel").replace("%d", String(remaining))}</p>
        )}
      </section>

      {otherLinks.length > 0 && (
        <section id="other-links" className="scroll-mt-4 rounded-lg border border-line bg-white p-5">
          <h2 className="font-semibold text-ink">{ot.otherLinksTitle}</h2>
          <p className="mt-1 text-sm text-soft">{ot.otherLinksHint}</p>
          {archivedEntries.length > 0 ? (
            <>
              {folders.length > 0 && (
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
              )}
              <ol className="mt-3 divide-y divide-line">
                {shownEntries.map(({ link, index }) => (
                  <li key={`${link.url}-${index}`} className="flex items-center justify-between gap-3 py-3">
                    <span className="min-w-0 truncate text-sm text-soft" dir="auto">
                      {linkLabel(link)}
                    </span>
                    <div className="flex shrink-0 items-center gap-2">
                      {openAction(item.id, index)}
                      {downloadAction(item.id, index)}
                    </div>
                  </li>
                ))}
              </ol>
              {shownEntries.length === 0 && (
                <p className="mt-3 text-sm text-soft">{ot.noFilesInFolder}</p>
              )}
            </>
          ) : (
            <ol className="mt-3 divide-y divide-line">
              {archivedEntries.map(({ link, index }) => (
                <li key={`${link.url}-${index}`} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0 truncate text-sm text-soft" dir="auto">
                    {linkLabel(link)}
                  </span>
                  <div className="flex shrink-0 items-center gap-2">
                    {openAction(item.id, index)}
                    {downloadAction(item.id, index)}
                  </div>
                </li>
              ))}
            </ol>
          )}
          {archivedEntries.length === 0 && (
            <p className="mt-3 text-sm text-soft">{ot.noFilesInFolder}</p>
          )}
        </section>
      )}
    </div>
  );
}

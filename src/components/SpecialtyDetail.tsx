"use client";

import { useRouter } from "next/navigation";
import DownloadLink from "@/components/DownloadLink";
import { useDownloadStatus } from "@/components/DownloadStatusProvider";
import { formatDate, formatMb } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import type { SpecialtyItem } from "@/types/specialty";
import { badgeStyle, iconLetter } from "@/lib/tint";
import { specialtyName } from "@/lib/specialtyNames";
import { TRACK_META, normalizeTrack, trackFromCode } from "@/lib/specialtyTrack";

export default function SpecialtyDetail({ item }: { item: SpecialtyItem }) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const number = new Intl.NumberFormat(locale);
  const track = normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "default";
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
            {item.code}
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
                  {link.index + 1}. {t("hostedFile")}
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

    </div>
  );
}

"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { useAppOnlyDownloads } from "@/lib/appOnlyClient";
import { useDownloadStatus } from "@/components/DownloadStatusProvider";
import { ApiError, api } from "@/lib/client";
import { IconDownload } from "@/components/icons";
import { useI18n } from "@/lib/i18n";

type Props = {
  specialtyId: string;
  linkIndex: number;
  label: string;
  className?: string;
  /** `other` = Archive mirror in specialties.other_links. */
  source?: "specialty" | "other";
  /** Both modes consume one balance unit; `open` only changes the grant flag. */
  mode?: "open" | "download";
};

type GrantResponse = { url: string };

export default function DownloadLink({
  specialtyId,
  linkIndex,
  label,
  className = "",
  source = "specialty",
  mode = "download",
}: Props) {
  const { t } = useI18n();
  const appOnly = useAppOnlyDownloads();
  const { canDownload, refresh } = useDownloadStatus();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function open(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (appOnly || !canDownload || busy) return;
    setBusy(true);
    setError("");
    const tab = window.open("", "_blank");
    if (tab) {
      try {
        tab.opener = null;
      } catch {
        /* ignore */
      }
    }
    try {
      const grant = await api<GrantResponse>("/api/specialties/track", {
        method: "POST",
        body: JSON.stringify({ specialtyId, linkIndex, source, mode }),
      });
      if (tab) tab.location.assign(grant.url);
      else window.location.assign(grant.url);
      await refresh();
    } catch (cause) {
      tab?.close();
      if (cause instanceof ApiError && cause.body?.error === "maintenance") setError(t("maintenanceMessage"));
      else if (cause instanceof ApiError && cause.status === 403) setError(t("downloadLimitMessage"));
      else if (cause instanceof ApiError && cause.status === 410) setError(t("linkUsed"));
      else setError(t("error"));
    } finally {
      setBusy(false);
    }
  }

  const shared = busy ? `opacity-60 ${className}` : className;

  if (error) {
    return (
      <span role="alert" className={`text-[10px] font-semibold text-danger ${className}`}>
        {error}
      </span>
    );
  }

  if (appOnly) {
    return (
      <Link href="/download" title={t("appOnlyNotice")} className={`font-semibold text-primary hover:underline ${className}`}>
        {t("androidApp")}
      </Link>
    );
  }

  if (!canDownload) {
    return (
      <a
        role="button"
        aria-disabled="true"
        tabIndex={-1}
        className={`cursor-not-allowed text-black opacity-70 ${shared}`}
      >
        {label}
      </a>
    );
  }

  return (
    <a href="#" onClick={open} className={`hover:underline ${shared}`}>
      <IconDownload className="mr-1 inline h-3 w-3 align-[-1px]" />
      {label}
    </a>
  );
}

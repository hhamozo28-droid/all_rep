"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SpecialtyCard from "./SpecialtyCard";
import GuideTab from "./GuideTab";
import CompetenciesTab from "./CompetenciesTab";
import ContactTab from "./ContactTab";
import { IconSearch } from "./icons";
import { useInstall } from "./InstallContext";
import { ApiError, apiWithOffline, formatDate } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { TRACK_KEYS, TRACK_META, normalizeTrack, trackFromCode, type TrackKey } from "@/lib/specialtyTrack";
import type { CatalogResponse } from "@/types/specialty";

type State =
  | { status: "loading" }
  | { status: "unauthorized" }
  | { status: "error" }
  | { status: "ready"; data: CatalogResponse; offline: boolean };

const normalize = (value: string) => value.toLowerCase().replace(/[\s\-_]/g, "");

const sectorOf = (code: string) => (code.match(/^[A-Za-z]+/) || [])[0] || "";

const trackOf = (item: { code: string; track?: string | null }): TrackKey =>
  normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "pe";

export default function Home({ published = false, isAdmin = false }: { published?: boolean; isAdmin?: boolean }) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const { promptDesktopInstall, installHint } = useInstall();
  const [state, setState] = useState<State>({ status: "loading" });
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<string | null>(null);
  const [trackFilter, setTrackFilter] = useState<TrackKey | "all">("all");
  const [tab, setTab] = useState<"programs" | "specialties" | "guides" | "contact">("specialties");

  useEffect(() => {
    if (location.hash === "#guides") setTab("guides");
    else if (location.hash === "#programs") setTab("programs");
    else if (location.hash === "#contact") setTab("contact");
    else if (location.hash === "#lessons") setTab("specialties");
  }, []);

  const load = useCallback(async () => {
    try {
      const result = await apiWithOffline<CatalogResponse>("/api/specialties");
      setState({ status: "ready", data: result.data, offline: result.offline });
    } catch (error) {
      setState(
        error instanceof ApiError && error.status === 401
          ? { status: "unauthorized" }
          : { status: "error" },
      );
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const sectors = useMemo(() => {
    if (state.status !== "ready") return [] as { sector: string; count: number }[];
    const bySector = new Map<string, number>();
    for (const item of state.data.items) {
      const s = sectorOf(item.code);
      if (!s) continue;
      bySector.set(s, (bySector.get(s) ?? 0) + 1);
    }
    return [...bySector.entries()]
      .map(([sector, count]) => ({ sector, count }))
      .sort((a, b) => b.count - a.count || a.sector.localeCompare(b.sector));
  }, [state]);

  const items = useMemo(() => {
    if (state.status !== "ready") return [];
    const base = sector
      ? state.data.items.filter((item) => sectorOf(item.code) === sector)
      : state.data.items;
    const search = normalize(query.trim());
    let result = base;
    if (search) {
      result = result.filter(
        (item) => normalize(item.code).includes(search) || normalize(item.name).includes(search),
      );
    }
    if (trackFilter !== "all") {
      result = result.filter((item) => trackOf(item) === trackFilter);
    }
    return result;
  }, [query, sector, state, trackFilter]);

  if (state.status === "loading") {
    return <p className="py-12 text-center text-sm text-soft">{t("loading")}</p>;
  }

  if (state.status === "unauthorized") {
    return (
      <section className="rounded-2xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold text-ink">{t("sessionLost")}</h1>
        <p className="mt-2 text-sm text-soft">{t("sessionLostBody")}</p>
        <button
          onClick={() => router.replace("/login")}
          className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-deep transition-colors"
        >
          {t("goToLogin")}
        </button>
      </section>
    );
  }

  if (state.status === "error") {
    return (
      <section className="rounded-2xl border border-line bg-white p-8 text-center">
        <p className="text-sm text-soft">{t("error")}</p>
        <button onClick={() => void load()} className="mt-4 text-sm font-semibold text-primary hover:underline">
          {t("retry")}
        </button>
      </section>
    );
  }

  const { data, offline } = state;

  return (
    <div className="relative min-h-screen">
      {/* Decorative accent blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-64 w-64 rounded-full bg-primary-soft blur-[80px] opacity-60 sm:-top-40 sm:-left-32"
      />

      {/* Header / hero section */}
      <header className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <section className="rounded-2xl border border-line bg-white/85 p-5 shadow-sm backdrop-blur-sm">
              <h1 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {t("install")}
              </h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href="/download"
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-deep"
                >
                  {t("installPhone")}
                </Link>
                <button
                  type="button"
                  onClick={() => void promptDesktopInstall()}
                  className="rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary-deep hover:bg-primary-soft"
                >
                  {t("installDesktop")}
                </button>
              </div>
              {installHint && <p className="mt-2 text-xs text-soft">{installHint}</p>}
            </section>
            <p
              dir="rtl"
              lang="ar"
              className="mt-4 text-center font-arabic-display text-lg leading-loose text-primary-deep sm:text-xl"
            >
              {t("quranVerse")}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end sm:gap-2">
            <span dir="ltr" className="font-mono text-xs text-soft">
              v{data.version}
            </span>
            {data.publishedAt && (
              <span className="text-xs text-soft">
                {t("published")}: {formatDate(data.publishedAt, locale)}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Status messages */}
      {published && (
        <section className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 mb-6">
          <section className="rounded-xl border border-line bg-card p-4 text-sm text-success" role="status">
            {t("uploadSuccess")}
          </section>
        </section>
      )}

      {offline && (
        <section className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 mb-6">
          <p className="rounded-xl bg-accent-soft px-4 py-2.5 text-sm text-ink">
            {t("offlineNote")}
          </p>
        </section>
      )}

      <main className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Search + filters */}
        {tab !== "contact" && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="relative min-w-0 flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-soft" aria-hidden="true">
                <IconSearch className="h-4 w-4" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full rounded-xl border border-line bg-white ps-10 py-3.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {sectors.length > 0 && (
              <select
                value={sector ?? ""}
                onChange={(event) => setSector(event.target.value || null)}
                aria-label={t("sectorFilter")}
                className="rounded-xl border border-line bg-white px-4 py-3.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="">{t("allSectors")}</option>
                {sectors.map((s) => (
                  <option key={s.sector} value={s.sector}>
                    {s.sector} ({s.count})
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {/* Track filter chips */}
        {tab === "specialties" && (
          <div className="flex flex-wrap gap-2 mb-6" aria-label={t("trackFilter")}>
            <button
              type="button"
              aria-pressed={trackFilter === "all"}
              onClick={() => setTrackFilter("all")}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${trackFilter === "all" ? "border-primary bg-primary text-white" : "border-line bg-white text-soft hover:text-ink"}`}
            >
              {t("trackAll")}
            </button>
            {TRACK_KEYS.map((key) => {
              const meta = TRACK_META[key];
              const active = trackFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTrackFilter(key)}
                  className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={active
                    ? { backgroundColor: meta.hex, borderColor: meta.hex, color: "#fff" }
                    : { borderColor: meta.hex, color: meta.hex }}
                >
                  {t(meta.labelKey)}
                </button>
              );
            })}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap items-end gap-4 border-b border-line mb-8" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "specialties"}
            className={`rounded-t-xl border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${tab === "specialties" ? "border-primary bg-primary-soft text-primary-deep" : "border-transparent text-soft hover:border-line hover:bg-white/50"}`}
            onClick={() => setTab("specialties")}>{t("lessonsTab")}</button>
          <span className="mb-2 h-5 w-px bg-line" aria-hidden="true" />
          <button type="button" role="tab" aria-selected={tab === "guides"}
            className={`rounded-t-xl border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${tab === "guides" ? "border-primary bg-primary-soft text-primary-deep" : "border-transparent text-soft hover:border-line hover:bg-white/50"}`}
            onClick={() => { setTab("guides"); location.hash = "#guides"; }}>{t("guidesTab")}</button>
          <span className="mb-2 h-5 w-px bg-line" aria-hidden="true" />
          <button type="button" role="tab" aria-selected={tab === "programs"}
            className={`rounded-t-xl border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${tab === "programs" ? "border-primary bg-primary-soft text-primary-deep" : "border-transparent text-soft hover:border-line hover:bg-white/50"}`}
            onClick={() => { setTab("programs"); location.hash = "#programs"; }}>{t("programsTab")}</button>
          <span className="mb-2 h-5 w-px bg-line" aria-hidden="true" />
          <button type="button" role="tab" aria-selected={tab === "contact"}
            className={`rounded-t-xl border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${tab === "contact" ? "border-primary bg-primary-soft text-primary-deep" : "border-transparent text-soft hover:border-line hover:bg-white/50"}`}
            onClick={() => { setTab("contact"); location.hash = "#contact"; }}>{t("contactTab")}</button>
        </div>

        {/* Content */}
        {tab === "contact" ? (
          <ContactTab />
        ) : tab === "programs" ? (
          <CompetenciesTab isAdmin={isAdmin} />
        ) : tab === "specialties" ? (
          data.items.length === 0 ? (
            <p className="rounded-2xl border border-line bg-white p-8 text-sm text-soft">{t("emptyTitle")}</p>
          ) : items.length === 0 ? (
            <p className="rounded-2xl border border-line bg-white p-8 text-sm text-soft">{t("noResults")}</p>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => <SpecialtyCard key={item.id} item={item} />)}
            </div>
          )
        ) : (
          <GuideTab />
        )}
      </main>
    </div>
  );
}

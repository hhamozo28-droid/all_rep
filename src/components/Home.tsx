"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import SpecialtyCard from "./SpecialtyCard";
import GuideTab from "./GuideTab";
import CompetenciesTab from "./CompetenciesTab";
import { IconSearch } from "./icons";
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

export default function Home({ published = false, welcome = false, isAdmin = false }: { published?: boolean; welcome?: boolean; isAdmin?: boolean }) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const [state, setState] = useState<State>({ status: "loading" });
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<string | null>(null);
  const [trackFilter, setTrackFilter] = useState<TrackKey | "all">("all");
  const [tab, setTab] = useState<"programs" | "specialties" | "guides">("specialties");

  useEffect(() => {
    if (location.hash === "#guides") setTab("guides");
    else if (location.hash === "#lessons") setTab("specialties");
    else if (location.hash === "#programs") setTab("programs");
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
    return <p className="py-10 text-center text-sm text-soft">{t("loading")}</p>;
  }

  if (state.status === "unauthorized") {
    return (
      <section className="rounded-lg border border-line bg-white p-5">
        <h1 className="font-semibold">{t("sessionLost")}</h1>
        <p className="mt-1 text-sm text-soft">{t("sessionLostBody")}</p>
        <button
          onClick={() => router.replace("/login")}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          {t("goToLogin")}
        </button>
      </section>
    );
  }

  if (state.status === "error") {
    return (
      <section className="rounded-lg border border-line bg-white p-5 text-center">
        <p className="text-sm text-soft">{t("error")}</p>
        <button onClick={() => void load()} className="mt-3 text-sm font-semibold text-primary">
          {t("retry")}
        </button>
      </section>
    );
  }

  const { data, offline } = state;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/bg.jpg')] bg-cover bg-center opacity-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-16 top-2 h-48 w-48 rounded-full bg-primary-soft opacity-60 blur-xl sm:top-4"
      />
      {welcome && (
        <section className="mb-4 rounded-lg border border-line bg-card p-4 text-sm text-success" role="status">
          {t("welcomeMessage")}
        </section>
      )}

      {published && (
        <section className="mb-4 rounded-lg border border-line bg-card p-4 text-sm text-success" role="status">
          {t("uploadSuccess")}
        </section>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-soft">
        <span>
          {new Intl.NumberFormat(locale).format(data.items.length)} {t("specialties")}
          {data.publishedAt && ` · ${formatDate(data.publishedAt, locale)}`}
        </span>
        <span dir="ltr" className="font-mono text-xs">v{data.version}</span>
      </div>

      {offline && (
        <p className="mb-3 rounded-md bg-accent-soft px-3 py-2 text-sm text-ink">
          {t("offlineNote")}
        </p>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-soft" aria-hidden="true">
            <IconSearch className="h-4 w-4" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-lg border border-line bg-white ps-9 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </span>
        {sectors.length > 0 && (
          <select
            value={sector ?? ""}
            onChange={(event) => setSector(event.target.value || null)}
            aria-label={t("sectorFilter")}
            className="w-auto rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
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

      {tab === "specialties" && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5" aria-label={t("trackFilter")}>
          <button
            type="button"
            aria-pressed={trackFilter === "all"}
            onClick={() => setTrackFilter("all")}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${trackFilter === "all" ? "border-primary bg-primary text-white" : "border-line bg-white text-soft hover:text-ink"}`}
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
                className="rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors"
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

      <div className="mb-3 flex flex-wrap items-end gap-1 border-b border-line" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "specialties"}
          className={`rounded-t-lg border-b-2 px-3 pb-2 text-sm font-semibold transition-colors ${tab === "specialties" ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-transparent text-emerald-700/70 hover:border-emerald-200 hover:bg-emerald-50/60 hover:text-emerald-700"}`}
          onClick={() => setTab("specialties")}>{t("lessonsTab")}</button>
        <span className="mb-2 h-5 w-px bg-line" aria-hidden="true" />
        <button type="button" role="tab" aria-selected={tab === "guides"}
          className={`rounded-t-lg border-b-2 px-3 pb-2 text-sm font-semibold transition-colors ${tab === "guides" ? "border-amber-600 bg-amber-50 text-amber-700" : "border-transparent text-amber-700/70 hover:border-amber-200 hover:bg-amber-50/60 hover:text-amber-700"}`}
          onClick={() => { setTab("guides"); location.hash = "#guides"; }}>{t("guidesTab")}</button>
        <span className="mb-2 h-5 w-px bg-line" aria-hidden="true" />
        <button type="button" role="tab" aria-selected={tab === "programs"}
          className={`rounded-t-lg border-b-2 px-3 pb-2 text-sm font-semibold transition-colors ${tab === "programs" ? "border-violet-600 bg-violet-50 text-violet-700" : "border-transparent text-violet-700/70 hover:border-violet-200 hover:bg-violet-50/60 hover:text-violet-700"}`}
          onClick={() => setTab("programs")}>{t("programsTab")}</button>
      </div>

      {tab === "programs" ? (
        <CompetenciesTab isAdmin={isAdmin} />
      ) : tab === "specialties" ? (
        data.items.length === 0 ? (
          <p className="rounded-lg border border-line bg-white p-5 text-sm text-soft">{t("emptyTitle")}</p>
        ) : items.length === 0 ? (
          <p className="rounded-lg border border-line bg-white p-5 text-sm text-soft">{t("noResults")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fill,4.6cm)] sm:gap-[1.5cm]">
            {items.map((item) => <SpecialtyCard key={item.id} item={item} />)}
          </div>
        )
      ) : (
        <GuideTab />
      )}
    </div>
  );
}

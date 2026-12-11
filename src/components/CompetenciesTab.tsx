"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { api, apiWithOffline } from "@/lib/client";

type ProgramItem = {
  id: string;
  code: string;
  title: string;
  kind: "pe" | "peapp";
  fileName: string;
  archiveUrl: string;
  size: number;
  uploadedAt: string;
};

export default function CompetenciesTab({ isAdmin = false }: { isAdmin?: boolean }) {
  const { t, locale } = useI18n();
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"pe" | "peapp" | "all">("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadPrograms = useCallback(async () => {
    try {
      const result = await apiWithOffline<{ programs: ProgramItem[] }>("/api/programs");
      setPrograms(result.data.programs ?? []);
    } catch (error) {
      console.error("Failed to load programs:", error);
      setPrograms([]);
    }
  }, []);

  useEffect(() => {
    void loadPrograms();
  }, [loadPrograms]);

  const filteredPrograms = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesQuery = !needle ||
        [p.title, p.code, p.fileName].some((value) => String(value).toLowerCase().includes(needle));
      const matchesKind = kindFilter === "all" || p.kind === kindFilter;
      return matchesQuery && matchesKind;
    });
  }, [programs, query, kindFilter]);

  async function removeProgram(id: string) {
    if (!window.confirm(t("confirmDelete"))) return;
    setBusyId(id);
    try {
      await api("/api/admin/programs/delete", {
        method: "POST",
        body: JSON.stringify({ id }),
      });
      setPrograms((prev) => prev.filter((p) => p.id !== id));
    } catch {
      window.alert(t("uploadError"));
    } finally {
      setBusyId(null);
    }
  }

  const number = new Intl.NumberFormat(locale);

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-arabic-display text-lg font-bold text-ink">{t("programsTab")}</h2>
          <p className="mt-1 text-xs text-soft">{t("totalPrograms").replace("%d", number.format(programs.length))}</p>
        </div>
        <button
          type="button"
          onClick={() => void loadPrograms()}
          className="rounded-md border border-line bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-paper"
        >
          {t("refresh") || "تحديث"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="relative min-w-0 flex-1">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </span>
        <div className="flex gap-1" role="group" aria-label={t("kind")}>
          {(["all", "pe", "peapp"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={kindFilter === value}
              onClick={() => setKindFilter(value)}
              className={kindFilter === value
                ? "rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-semibold text-white"
                : "rounded-md border border-line bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-paper"}
            >
              {t(value === "all" ? "allKinds" : value)}
            </button>
          ))}
        </div>
      </div>

      {filteredPrograms.length === 0 ? (
        <p className="mt-5 rounded-xl border border-line bg-paper/60 p-5 text-center text-sm text-soft">
          {programs.length === 0 ? (isAdmin ? t("noProgramsYet") : t("competenciesEmpty")) : t("noResults")}
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-paper text-xs font-semibold text-soft">
                <th className="p-3 text-start font-medium">{t("code")}</th>
                <th className="p-3 text-start font-medium">{t("title")}</th>
                <th className="p-3 text-center font-medium">{t("kind")}</th>
                <th className="p-3 text-center font-medium">{t("size")}</th>
                <th className="p-3 text-end font-medium">{t("actions")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrograms.map((program) => (
                <tr key={program.id} className="border-t border-line hover:bg-primary-soft/60">
                  <td className="p-3 font-mono text-xs text-primary-deep" dir="ltr" title={program.fileName}>{program.code}</td>
                  <td className="p-3 text-ink">{program.title}</td>
                  <td className="p-3 text-center">
                    <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary-deep">
                      {t(program.kind === "pe" ? "pe" : "peapp")}
                    </span>
                  </td>
                  <td className="p-3 text-center text-soft">
                    {program.size > 0 ? `${number.format(Math.round(program.size / 1024 / 1024 * 10) / 10)} MB` : t("unknownSize")}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <a
                        href={program.archiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline hover:text-primary-deep"
                      >
                        {t("view")}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(program.archiveUrl)
                            .then(() => window.alert(t("copiedLink")))
                            .catch(() => window.alert("Unable to copy"));
                        }}
                        className="text-xs font-semibold text-primary hover:text-primary-deep"
                      >
                        {t("copy")}
                      </button>
                      {isAdmin && (
                        <button
                          type="button"
                          disabled={busyId === program.id}
                          onClick={() => void removeProgram(program.id)}
                          className="text-xs font-semibold text-danger hover:underline disabled:opacity-50"
                        >
                          {t("delete")}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

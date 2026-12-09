"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { apiWithOffline, api } from "@/lib/client";
import { TRACK_KEYS } from "@/lib/specialtyTrack";
import { useRouter } from "next/navigation";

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
  const { t } = useI18n();
  const router = useRouter();

  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"pe" | "peapp" | "all">("all");
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const loadPrograms = useCallback(async () => {
    try {
      const result: { data: { programs: ProgramItem[] }; offline: boolean } =
        await apiWithOffline("/api/programs");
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
    return programs.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.code.toLowerCase().includes(query.toLowerCase());
      const matchesKind = kindFilter === "all" || p.kind === kindFilter;
      return matchesQuery && matchesKind;
    });
  }, [programs, query, kindFilter]);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const fileName = file.name;
      let extractedCode = "";

      const match = fileName.match(/^([A-Z]+\s*\d+)/i);
      if (match) {
        extractedCode = match[1].trim();
      } else {
        const fallbackMatch = fileName.match(/^([A-Z]+ \d+[A-Z0-9]*)/i);
        if (fallbackMatch) {
          extractedCode = fallbackMatch[1].trim();
        }
      }

      setImportError(null);

      const formData = new FormData();
      formData.append("file", file);
      const kind = extractedCode && /^PE/i.test(extractedCode) ? "pe" : "peapp";
      formData.append("kind", kind);

      importProgram(file, formData, extractedCode, event);
    },
    []
  );

  const importProgram = useCallback(
    async (file: File, formData: FormData, extractedCode: string, event: React.ChangeEvent<HTMLInputElement>) => {
      setImporting(true);
      setImportError(null);

      try {
        const result: { ok: boolean; error?: string } = await api("/api/admin/programs/upload", {
          method: "POST",
          body: formData,
        });

        if (result.ok) {
          await loadPrograms();
          setQuery("");
          const input = event.target;
          if (input) {
            input.value = "";
          }
          alert(t("uploadSuccess") || "تم الرفع بنجاح");
        } else {
          const errorMsg = result.error || t("uploadError") || "حدث خطأ أثناء الرفع";
          setImportError(errorMsg);
          alert(errorMsg);
        }
      } catch (error) {
        setImportError(t("uploadError") || "حدث خطأ أثناء الرفع");
        console.error("Import error:", error);
        alert(t("uploadError") || "حدث خطأ أثناء الرفع");
      } finally {
        setImporting(false);
      }
    },
    []
  );

  const deleteProgram = useCallback(async (id: string) => {
    if (!confirm(t("confirmDelete") || "هل أنت متأكد من الحذف؟")) return;
    try {
      await api(`/api/admin/programs/${id}`, {
        method: "DELETE",
      });
      await loadPrograms();
    } catch (error) {
      setImportError(t("deleteError") || "حدث خطأ أثناء الحذف");
    }
  }, []);

  return (
    <section className="rounded-lg border border-line bg-white p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-semibold text-ink">{t("programsTab")}</h2>

        <div className="mt-2 rounded-md bg-paper p-3 text-xs leading-6 text-soft" dir="ltr">
          <span>{t("totalPrograms").replace("%d", String(programs.length))}</span>
        </div>

        {isAdmin && (
          <div className="mt-2 flex gap-1">
            <button
              type="button"
              onClick={() => setKindFilter("all")}
              className="rounded-md border border-primary bg-primary-soft px-2 py-1 text-[10px] font-semibold transition-colors text-primary"
            >
              {t("allKinds")}
            </button>
            <button
              type="button"
              onClick={() => setKindFilter("pe")}
              className={kindFilter === "pe"
                ? "rounded-md border border-primary bg-primary-soft px-2 py-1 text-[10px] font-semibold transition-colors text-primary"
                : "rounded-md border border-line bg-primary-soft px-2 py-1 text-[10px] font-semibold transition-colors text-ink hover:bg-primary-soft hover:text-primary"}
            >
              {t("pe")}
            </button>
            <button
              type="button"
              onClick={() => setKindFilter("peapp")}
              className={kindFilter === "peapp"
                ? "rounded-md border border-primary bg-primary-soft px-2 py-1 text-[10px] font-semibold transition-colors text-primary"
                : "rounded-md border border-line bg-primary-soft px-2 py-1 text-[10px] font-semibold transition-colors text-ink hover:bg-primary-soft hover:text-primary"}
            >
              {t("peapp")}
            </button>
          </div>
        )}

        {isAdmin ? (
          <div className="mt-2 flex-1">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        ) : (
          <div className="mt-2 hidden">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        )}

      </div>

      {filteredPrograms.length === 0 ? (
        <p className="mt-3 text-sm text-soft">
          {isAdmin ? t("noProgramsYet") : t("competenciesEmpty")}
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full rounded-md bg-paper">
            <thead>
              <tr className="border-b border-line">
                <th className="p-3 text-left text-xs font-semibold text-ink">{t("code")}</th>
                <th className="p-3 text-left text-xs font-semibold text-ink">{t("title")}</th>
                <th className="p-3 text-left text-xs font-semibold text-ink">{t("kind")}</th>
                <th className="p-3 text-left text-xs font-semibold text-ink">{t("size")}</th>
                <th className="p-3 text-left text-xs font-semibold text-ink">{t("actions")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrograms.map((program) => {
                return (
                  <tr key={program.id} className="hover:bg-primary-soft">
                    <td className="p-3 font-mono text-sm text-ink">{program.code}</td>
                    <td className="p-3 text-sm text-ink">{program.title}</td>
                    <td className="p-3 text-sm">
                      <span
                        className={program.kind === "pe"
                          ? "rounded-full px-2 py-0.5 text-[10px] font-semibold text-primary-deep text-primary"
                          : "rounded-full px-2 py-0.5 text-[10px] font-semibold text-primary-deep text-primary"}
                      >
                        {t(program.kind === "pe" ? "pe" : "peapp")}
                      </span>
                    </td>
                    <td className="p-3 text-sm">
                      {program.size > 0 ? `${(program.size / 1024 / 1024).toFixed(1)} MB` : t("unknownSize")}
                    </td>
                    <td className="p-3 text-sm">
                      {program.archiveUrl ? (
                        <>
                          <a
                            href={program.archiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline hover:text-primary-deep"
                          >
                            {t("view") || "عرض"}
                          </a>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard
                                .writeText(program.archiveUrl)
                                .then(() => alert(t("copiedLink") || "تم نسخ الرابط"))
                                .catch(() => alert("Unable to copy"));
                            }}
                            className="ml-2 text-sm text-primary hover:text-primary-deep"
                          >
                            {t("copy") || "نسخ"}
                          </button>
                        </>
                      ) : (
                        <span className="text-soft">{t("notUploaded") || "لا يزال Pending"}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

    </section>
  );
}
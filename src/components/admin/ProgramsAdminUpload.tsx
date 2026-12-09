"use client";

import { useRef, useState } from "react";
import { api } from "@/lib/client";
import { useI18n } from "@/lib/i18n";

const buttonClass =
  "w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-white hover:bg-primary-deep disabled:opacity-50";

const codeFromName = (name: string): string => {
  const base = name.replace(/\.pdf$/i, "").trim();
  const spaced = base.match(/^([A-Z]{2,6})\s*(\d{2,4})\b/i);
  if (spaced) return `${spaced[1].toUpperCase()} ${spaced[2]}`;
  const compact = base.match(/^([A-Z]{2,6}\d{2,4}[A-Z]?)\b/i);
  return compact ? compact[1].toUpperCase() : "";
};

export default function ProgramsAdminUpload() {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState<"pe" | "peapp">("pe");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ code: string; url: string } | null>(null);

  const code = file ? codeFromName(file.name) : "";

  async function submit() {
    if (!file) return;
    setBusy(true);
    setError("");
    setDone(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("kind", kind);
      const result = await api<{ ok: boolean; code?: string; url?: string }>(
        "/api/admin/programs/upload",
        { method: "POST", body: form },
      );
      if (result.ok && result.url) {
        setDone({ code: result.code ?? code, url: result.url });
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
      } else {
        setError(t("uploadError"));
      }
    } catch {
      setError(t("uploadError"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-lg border border-line bg-card p-4">
      <h2 className="font-semibold text-ink">{t("uploadProgram")}</h2>
      <p className="mt-1 text-sm text-soft">{t("uploadProgramHint")}</p>

      <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label={t("kind")}>
        {(["pe", "peapp"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={kind === value}
            onClick={() => setKind(value)}
            disabled={busy}
            className={kind === value
              ? "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white"
              : "rounded-md border border-line bg-card px-4 py-2 text-sm font-semibold text-primary hover:bg-paper"}
          >
            {t(value)}
          </button>
        ))}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        disabled={busy}
        onChange={(event) => {
          const picked = event.target.files?.[0] ?? null;
          setDone(null);
          setError(picked && !/\.pdf$/i.test(picked.name) ? t("badPdfFile") : "");
          setFile(picked && /\.pdf$/i.test(picked.name) ? picked : null);
        }}
        className="mt-4 block w-full text-sm text-ink file:me-3 file:rounded-md file:border-0 file:bg-paper file:px-3 file:py-2 file:font-medium"
      />

      {file && (
        <p className="mt-2 text-xs text-soft">
          {t("code")}: <span className="font-mono text-ink">{code || t("notUploaded")}</span>
        </p>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
      {done && (
        <div role="status" className="mt-3 rounded-md bg-success-soft p-3 text-sm text-success">
          <p className="font-semibold">{t("uploadSuccess")}</p>
          <p className="mt-1 font-mono text-xs" dir="ltr">{done.code}</p>
          <a href={done.url} target="_blank" rel="noopener noreferrer" className="mt-1 block truncate text-xs underline" dir="ltr">
            {done.url}
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => void submit()}
        disabled={!file || busy}
        className={`mt-4 ${buttonClass}`}
      >
        {busy ? t("uploading") : t("upload")}
      </button>
    </section>
  );
}

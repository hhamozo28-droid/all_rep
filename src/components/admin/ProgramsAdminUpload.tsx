"use client";

import { useRef, useState } from "react";
import { api } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { CHUNK_SIZE, MAX_DIRECT_UPLOAD, MAX_GUIDE_FILE_BYTES } from "@/lib/uploadLimits";

const buttonClass =
  "w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-white hover:bg-primary-deep disabled:opacity-50";

function guessCode(fileName: string): string {
  const compact = fileName.toUpperCase().replace(/[\s_\-]+/g, "");
  return compact.match(/[A-Z]{2,5}\d{2,4}(?:PEAPP|APP|PE|P|Q)?/)?.[0] ?? "";
}

export default function ProgramsAdminUpload() {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<"pe" | "peapp">("pe");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ url: string; code: string } | null>(null);

  function pickFile(picked: File | null) {
    setDone(null);
    if (!picked) {
      setFile(null);
      setError("");
      return;
    }
    if (!/\.pdf$/i.test(picked.name)) {
      setFile(null);
      setError(t("badPdfFilePdfOnly"));
      return;
    }
    if (picked.size > MAX_GUIDE_FILE_BYTES) {
      setFile(null);
      setError(t("fileTooBig"));
      return;
    }
    setError("");
    setFile(picked);
    setCode(guessCode(picked.name));
    setTitle(picked.name.replace(/\.pdf$/i, ""));
    setKind(/peapp/i.test(picked.name) ? "peapp" : "pe");
  }

  async function uploadDirect(selected: File, payload: { code: string; title: string; kind: string }) {
    const form = new FormData();
    form.append("file", selected);
    form.append("code", payload.code);
    form.append("title", payload.title);
    form.append("kind", payload.kind);
    const result = await api<{ ok?: boolean; url?: string; code?: string }>(
      "/api/admin/programs/upload",
      { method: "POST", body: form },
    );
    if (!result.ok || !result.url) throw new Error("upload-failed");
    return result;
  }

  async function uploadChunked(selected: File, payload: { code: string; title: string; kind: string }) {
    const sessionId = crypto.randomUUID();
    const total = Math.ceil(selected.size / CHUNK_SIZE);
    for (let index = 0; index < total; index += 1) {
      const part = selected.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE);
      const response = await fetch(
        `/api/admin/programs/upload/chunk?sessionId=${sessionId}&index=${index}`,
        { method: "POST", body: part },
      );
      if (!response.ok) throw new Error("chunk-failed");
      setProgress(Math.round(((index + 1) / total) * 90));
    }
    const result = await api<{ ok?: boolean; url?: string; code?: string }>(
      "/api/admin/programs/upload/complete",
      {
        method: "POST",
        body: JSON.stringify({
          sessionId,
          fileName: selected.name,
          code: payload.code,
          title: payload.title,
          kind: payload.kind,
        }),
      },
    );
    if (!result.ok || !result.url) throw new Error("upload-failed");
    setProgress(100);
    return result;
  }

  async function submit() {
    if (!file) return;
    setBusy(true);
    setError("");
    setDone(null);
    setProgress(0);
    try {
      const payload = { code: code.trim(), title: title.trim(), kind };
      const result = file.size > MAX_DIRECT_UPLOAD
        ? await uploadChunked(file, payload)
        : await uploadDirect(file, payload);
      setDone({ url: result.url!, code: result.code || payload.code || guessCode(file.name) });
      setFile(null);
      setCode("");
      setTitle("");
      if (inputRef.current) inputRef.current.value = "";
    } catch {
      setError(t("uploadError"));
    } finally {
      setBusy(false);
      setProgress(0);
    }
  }

  return (
    <section className="rounded-lg border border-line bg-card p-4">
      <h2 className="font-arabic-display font-semibold text-ink">{t("uploadProgram")}</h2>
      <p className="mt-1 text-sm text-soft">{t("uploadProgramHint")}</p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink" htmlFor="program-code">
          {t("adminLessonsCode")}
          <input
            id="program-code"
            dir="ltr"
            value={code}
            disabled={busy}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            placeholder="THC1204PEAPP"
            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 font-mono text-sm text-ink outline-none focus:border-primary"
          />
        </label>
        <label className="block text-sm font-medium text-ink" htmlFor="program-title">
          {t("title")}
          <input
            id="program-title"
            value={title}
            disabled={busy}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary"
          />
        </label>
      </div>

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
        accept=".pdf,application/pdf"
        disabled={busy}
        onChange={(event) => pickFile(event.target.files?.[0] ?? null)}
        aria-label={t("uploadProgram")}
        className="mt-4 block w-full text-sm text-ink file:me-3 file:rounded-md file:border-0 file:bg-paper file:px-3 file:py-2 file:font-medium"
      />

      {file && <p className="mt-2 truncate text-xs text-soft" dir="auto">{file.name}</p>}
      {busy && (
        <p className="mt-2 text-xs text-soft">
          {t("uploading")} {progress > 0 ? `(${progress}%)` : ""}
        </p>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
      {done && (
        <div role="status" className="mt-3 rounded-md bg-success-soft p-3 text-sm text-success">
          <p className="font-semibold">{t("uploadSuccess")}</p>
          <p className="mt-1 text-xs" dir="ltr">{done.code}</p>
          <a href={done.url} target="_blank" rel="noopener noreferrer" className="mt-1 block truncate text-xs underline" dir="ltr">
            {done.url}
          </a>
        </div>
      )}

      <button type="button" onClick={() => void submit()} disabled={!file || busy} className={`mt-4 ${buttonClass}`}>
        {busy ? t("uploading") : t("upload")}
      </button>
    </section>
  );
}

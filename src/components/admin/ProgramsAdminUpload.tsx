"use client";

import { useRef, useState } from "react";
import { ApiError, api, formatDate } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { CHUNK_SIZE, MAX_DIRECT_UPLOAD, MAX_GUIDE_FILE_BYTES } from "@/lib/uploadLimits";

const primaryButtonClass =
  "w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-white hover:bg-primary-deep disabled:opacity-50";
const fieldClass =
  "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary disabled:opacity-60";
const codeFieldClass = `${fieldClass} font-mono uppercase`;

type Kind = "pe" | "peapp";
type DraftStatus = "checking" | "ready" | "conflict" | "uploading" | "done" | "error";

type ExistingProgram = {
  id: string;
  code: string;
  title: string;
  kind: Kind;
  fileName: string;
  size: number;
  uploadedAt: string;
  archiveUrl: string;
};

type Draft = {
  key: string;
  file: File;
  code: string;
  title: string;
  kind: Kind;
  replace: boolean;
  status: DraftStatus;
  progress: number;
  errorKey: string;
  doneUrl: string;
  matches: ExistingProgram[];
  others: ExistingProgram[];
  batchDuplicate: boolean;
};

type CheckResponse = {
  ok: boolean;
  items: Array<{ code: string; kind: Kind; sameKind: ExistingProgram[]; otherKinds: ExistingProgram[] }>;
};

function guessCode(fileName: string): string {
  const compact = fileName.toUpperCase().replace(/[\s_\-]+/g, "");
  return compact.match(/[A-Z]{2,5}\d{2,4}(?:PEAPP|APP|PE|P|Q)?/)?.[0] ?? "";
}

function guessKind(fileName: string): Kind {
  return /peapp/i.test(fileName) ? "peapp" : "pe";
}

function formatSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "—";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function codeSignature(code: string, kind: string): string {
  return `${code.trim().toUpperCase()}|${kind}`;
}

/** Flag drafts that repeat the same code + kind inside the current batch. */
function markBatchDuplicates(list: Draft[]): Draft[] {
  const seen = new Set<string>();
  return list.map((draft) => {
    if (draft.status === "done") {
      return draft.batchDuplicate ? { ...draft, batchDuplicate: false } : draft;
    }
    const code = draft.code.trim().toUpperCase();
    if (!code) return draft.batchDuplicate ? { ...draft, batchDuplicate: false } : draft;
    const signature = codeSignature(code, draft.kind);
    const duplicate = seen.has(signature);
    seen.add(signature);
    return duplicate === draft.batchDuplicate ? draft : { ...draft, batchDuplicate: duplicate };
  });
}

export default function ProgramsAdminUpload() {
  const { t, locale } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const keyRef = useRef(0);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [uploadedCount, setUploadedCount] = useState(0);

  function updateDraft(key: string, patch: Partial<Draft>) {
    setDrafts((prev) => markBatchDuplicates(prev.map((draft) => (draft.key === key ? { ...draft, ...patch } : draft))));
  }

  async function checkDrafts(list: Draft[]) {
    const targets = list.filter((draft) => draft.code.trim().length > 0);
    if (targets.length === 0) return;
    // Remember what was asked: a late response must not overwrite a newer code/kind.
    const requested = new Map(
      targets.map((draft) => [draft.key, codeSignature(draft.code, draft.kind)] as const),
    );
    try {
      const result = await api<CheckResponse>("/api/admin/programs/check", {
        method: "POST",
        body: JSON.stringify({
          items: targets.map((draft) => ({ code: draft.code.trim(), kind: draft.kind })),
        }),
      });
      setDrafts((prev) =>
        prev.map((draft) => {
          if (!requested.has(draft.key) || draft.status === "uploading" || draft.status === "done") return draft;
          const signature = requested.get(draft.key)!;
          if (signature !== codeSignature(draft.code, draft.kind)) return draft;
          const hit = result.items.find((item) => codeSignature(item.code, item.kind) === signature);
          const matches = hit?.sameKind ?? [];
          const others = hit?.otherKinds ?? [];
          return {
            ...draft,
            matches,
            others,
            status: matches.length > 0 && !draft.replace ? "conflict" : "ready",
            errorKey: "",
          };
        }),
      );
    } catch {
      setDrafts((prev) =>
        prev.map((draft) => {
          if (!requested.has(draft.key) || draft.status === "done") return draft;
          if (requested.get(draft.key) !== codeSignature(draft.code, draft.kind)) return draft;
          return { ...draft, status: "error", errorKey: "uploadError" };
        }),
      );
    }
  }

  function pickFiles(picked: File[]) {
    if (picked.length === 0) return;
    setUploadedCount(0);
    const valid: File[] = [];
    let problem = "";
    for (const candidate of picked) {
      if (!/\.pdf$/i.test(candidate.name)) {
        problem = t("badPdfFilePdfOnly");
        continue;
      }
      if (candidate.size > MAX_GUIDE_FILE_BYTES) {
        problem = t("fileTooBig");
        continue;
      }
      valid.push(candidate);
    }
    setError(problem);
    if (valid.length === 0) return;

    const fresh: Draft[] = valid.map((file) => {
      keyRef.current += 1;
      return {
        key: `draft-${keyRef.current}`,
        file,
        code: guessCode(file.name),
        title: file.name.replace(/\.pdf$/i, "").trim(),
        kind: guessKind(file.name),
        replace: false,
        status: "checking",
        progress: 0,
        errorKey: "",
        doneUrl: "",
        matches: [],
        others: [],
        batchDuplicate: false,
      };
    });
    setDrafts((prev) => markBatchDuplicates([...prev, ...fresh]));
    void checkDrafts(fresh);
  }

  function changeCode(draft: Draft, raw: string) {
    const code = raw.toUpperCase();
    const hasCode = code.trim().length > 0;
    const next: Draft = {
      ...draft,
      code,
      matches: [],
      others: [],
      replace: false,
      status: hasCode ? "checking" : "error",
      errorKey: hasCode ? "" : "adminProgramCodeMissing",
    };
    updateDraft(draft.key, next);
    if (hasCode) void checkDrafts([next]);
  }

  function changeKind(draft: Draft, kind: Kind) {
    if (draft.kind === kind) return;
    const next: Draft = { ...draft, kind, matches: [], others: [], replace: false, status: "checking" };
    updateDraft(draft.key, next);
    if (draft.code.trim()) void checkDrafts([next]);
  }

  function toggleReplace(draft: Draft) {
    const replace = !draft.replace;
    updateDraft(draft.key, {
      replace,
      status: replace || draft.matches.length === 0 ? "ready" : "conflict",
    });
  }

  function removeDraft(key: string) {
    setDrafts((prev) => markBatchDuplicates(prev.filter((draft) => draft.key !== key)));
  }

  function clearDone() {
    setDrafts((prev) => markBatchDuplicates(prev.filter((draft) => draft.status !== "done")));
  }

  function setDraftProgress(key: string, progress: number) {
    setDrafts((prev) => prev.map((draft) => (draft.key === key ? { ...draft, progress } : draft)));
  }

  async function uploadDirect(draft: Draft) {
    const form = new FormData();
    form.append("file", draft.file);
    form.append("code", draft.code.trim());
    form.append("title", draft.title.trim());
    form.append("kind", draft.kind);
    if (draft.replace) form.append("replace", "1");
    const result = await api<{ ok?: boolean; url?: string }>("/api/admin/programs/upload", {
      method: "POST",
      body: form,
    });
    if (!result.ok || !result.url) throw new Error("upload-failed");
    return result;
  }

  async function uploadChunked(draft: Draft) {
    const sessionId = crypto.randomUUID();
    const total = Math.ceil(draft.file.size / CHUNK_SIZE);
    for (let index = 0; index < total; index += 1) {
      const part = draft.file.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE);
      const response = await fetch(
        `/api/admin/programs/upload/chunk?sessionId=${sessionId}&index=${index}`,
        { method: "POST", body: part },
      );
      if (!response.ok) throw new Error("chunk-failed");
      setDraftProgress(draft.key, Math.round(((index + 1) / total) * 90));
    }
    const result = await api<{ ok?: boolean; url?: string }>(
      "/api/admin/programs/upload/complete",
      {
        method: "POST",
        body: JSON.stringify({
          sessionId,
          fileName: draft.file.name,
          code: draft.code.trim(),
          title: draft.title.trim(),
          kind: draft.kind,
          replace: draft.replace,
        }),
      },
    );
    if (!result.ok || !result.url) throw new Error("upload-failed");
    return result;
  }

  async function uploadAll() {
    const targets = drafts.filter((draft) => draft.status === "ready" && !draft.batchDuplicate);
    if (targets.length === 0) return;
    setBusy(true);
    setError("");
    setUploadedCount(0);
    let uploaded = 0;

    for (const draft of targets) {
      updateDraft(draft.key, { status: "uploading", progress: 0, errorKey: "" });
      try {
        const result = draft.file.size > MAX_DIRECT_UPLOAD
          ? await uploadChunked(draft)
          : await uploadDirect(draft);
        uploaded += 1;
        updateDraft(draft.key, { status: "done", progress: 100, doneUrl: result.url ?? "" });
      } catch (cause) {
        const body = cause instanceof ApiError ? cause.body : null;
        if (cause instanceof ApiError && cause.status === 409) {
          const existing = Array.isArray(body?.existing) ? (body.existing as ExistingProgram[]) : [];
          updateDraft(draft.key, {
            status: "conflict",
            matches: existing,
            replace: false,
            errorKey: "",
          });
          setError(t("adminProgramDuplicateTitle"));
        } else {
          updateDraft(draft.key, { status: "error", errorKey: "uploadError" });
        }
      }
    }

    setBusy(false);
    setUploadedCount(uploaded);
    if (inputRef.current) inputRef.current.value = "";
  }

  function diffNotes(draft: Draft, old: ExistingProgram): string[] {
    const notes: string[] = [];
    notes.push(
      old.fileName === draft.file.name
        ? t("adminProgramDiffSameName")
        : t("adminProgramDiffDiffName"),
    );
    const delta = draft.file.size - old.size;
    if (delta === 0) notes.push(t("adminProgramDiffSameSize"));
    else {
      notes.push(
        t(delta > 0 ? "adminProgramDiffBigger" : "adminProgramDiffSmaller", {
          size: formatSize(Math.abs(delta)),
        }),
      );
    }
    notes.push(
      old.title === draft.title.trim()
        ? t("adminProgramDiffSameTitle")
        : t("adminProgramDiffDiffTitle"),
    );
    return notes;
  }

  function statusBadge(draft: Draft): { label: string; tone: string } {
    if (draft.batchDuplicate) {
      return { label: t("adminProgramWillSkip"), tone: "bg-amber-100 text-amber-900" };
    }
    switch (draft.status) {
      case "checking":
        return { label: t("adminProgramChecking"), tone: "bg-paper text-soft" };
      case "conflict":
        return { label: t("adminProgramDuplicateTitle"), tone: "bg-amber-100 text-amber-900" };
      case "ready":
        return { label: t("adminProgramWillUpload"), tone: "bg-success-soft text-success" };
      case "uploading":
        return { label: `${t("uploading")} ${draft.progress > 0 ? `${draft.progress}%` : ""}`.trim(), tone: "bg-primary-soft text-primary-deep" };
      case "done":
        return { label: t("uploadSuccess"), tone: "bg-success-soft text-success" };
      default:
        return { label: t("error"), tone: "bg-danger-soft text-danger" };
    }
  }

  const readyCount = drafts.filter((draft) => draft.status === "ready" && !draft.batchDuplicate).length;
  const hasDone = drafts.some((draft) => draft.status === "done");

  return (
    <section className="rounded-lg border border-line bg-card p-4">
      <h2 className="font-arabic-display font-semibold text-ink">{t("uploadProgram")}</h2>
      <p className="mt-1 text-sm text-soft">{t("uploadProgramHint")}</p>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,application/pdf"
        disabled={busy}
        onChange={(event) => {
          pickFiles(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
        aria-label={t("uploadProgram")}
        className="mt-4 block w-full text-sm text-ink file:me-3 file:rounded-md file:border-0 file:bg-paper file:px-3 file:py-2 file:font-medium"
      />

      <p className="mt-2 text-xs text-soft">{t("adminProgramsSelected", { n: drafts.length })}</p>
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}

      {drafts.length > 0 && (
        <ul className="mt-3 space-y-3">
          {drafts.map((draft) => {
            const badge = statusBadge(draft);
            const locked = busy || draft.status === "uploading" || draft.status === "done";
            return (
              <li key={draft.key} className="rounded-lg border border-line bg-paper/40 p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="min-w-0 flex-1 truncate text-xs font-medium text-ink" dir="auto" title={draft.file.name}>
                    {draft.file.name}
                  </p>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.tone}`}>
                    {badge.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeDraft(draft.key)}
                    disabled={locked}
                    className="shrink-0 text-xs font-semibold text-danger hover:underline disabled:opacity-50"
                  >
                    {t("adminProgramRemove")}
                  </button>
                </div>

                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-ink" htmlFor={`program-code-${draft.key}`}>
                    {t("adminLessonsCode")}
                    <input
                      id={`program-code-${draft.key}`}
                      dir="ltr"
                      value={draft.code}
                      disabled={locked}
                      onChange={(event) => changeCode(draft, event.target.value)}
                      placeholder="THC1204PEAPP"
                      className={codeFieldClass}
                    />
                  </label>
                  <label className="block text-xs font-medium text-ink" htmlFor={`program-title-${draft.key}`}>
                    {t("title")}
                    <input
                      id={`program-title-${draft.key}`}
                      value={draft.title}
                      disabled={locked}
                      onChange={(event) => updateDraft(draft.key, { title: event.target.value })}
                      className={fieldClass}
                    />
                  </label>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2" role="group" aria-label={t("kind")}>
                  <span className="text-xs text-soft">{t("kind")}:</span>
                  {(["pe", "peapp"] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={draft.kind === value}
                      disabled={locked}
                      onClick={() => changeKind(draft, value)}
                      className={draft.kind === value
                        ? "rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white"
                        : "rounded-md border border-line bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-paper"}
                    >
                      {t(value)}
                    </button>
                  ))}
                </div>

                {draft.status === "uploading" && (
                  <div
                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"
                    role="progressbar"
                    aria-valuenow={draft.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-success transition-all duration-200"
                      style={{ width: `${draft.progress}%` }}
                    />
                  </div>
                )}

                {draft.batchDuplicate && (
                  <p className="mt-2 rounded-md bg-amber-50 p-2 text-[11px] text-amber-900">
                    {t("adminProgramBatchDuplicate")}
                  </p>
                )}

                {draft.errorKey && (
                  <p role="alert" className="mt-2 text-xs text-danger">{t(draft.errorKey)}</p>
                )}

                {draft.matches.length > 0 && (
                  <div className="mt-2 rounded-md border border-amber-300 bg-amber-50 p-3 text-[11px] text-amber-950">
                    <p className="font-semibold">{t("adminProgramDuplicateTitle")}</p>
                    <p className="mt-1 leading-relaxed">{t("adminProgramDuplicateBody")}</p>

                    {draft.matches.map((old) => (
                      <div key={old.id} className="mt-2 rounded-md border border-amber-200 bg-white/80 p-2">
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[380px]">
                            <thead>
                              <tr className="text-soft">
                                <th scope="col" className="p-1 text-start font-medium">{t("adminProgramCompareField")}</th>
                                <th scope="col" className="p-1 text-start font-medium">{t("adminProgramOldFile")}</th>
                                <th scope="col" className="p-1 text-start font-medium">{t("adminProgramNewFile")}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-t border-amber-200">
                                <td className="p-1 font-medium">{t("adminProgramFileName")}</td>
                                <td className="p-1 break-all" dir="ltr">{old.fileName}</td>
                                <td className="p-1 break-all" dir="ltr">{draft.file.name}</td>
                              </tr>
                              <tr className="border-t border-amber-200">
                                <td className="p-1 font-medium">{t("size")}</td>
                                <td className="p-1">{formatSize(old.size)}</td>
                                <td className="p-1">{formatSize(draft.file.size)}</td>
                              </tr>
                              <tr className="border-t border-amber-200">
                                <td className="p-1 font-medium">{t("title")}</td>
                                <td className="p-1 break-words">{old.title}</td>
                                <td className="p-1 break-words">{draft.title}</td>
                              </tr>
                              <tr className="border-t border-amber-200">
                                <td className="p-1 font-medium">{t("kind")}</td>
                                <td className="p-1">{t(old.kind)}</td>
                                <td className="p-1">{t(draft.kind)}</td>
                              </tr>
                              <tr className="border-t border-amber-200">
                                <td className="p-1 font-medium">{t("adminProgramUploadedAt")}</td>
                                <td className="p-1">{formatDate(old.uploadedAt, locale)}</td>
                                <td className="p-1">{t("adminProgramNow")}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <ul className="mt-2 list-disc space-y-0.5 ps-4">
                          {diffNotes(draft, old).map((note, index) => <li key={index}>{note}</li>)}
                        </ul>
                        {old.archiveUrl && (
                          <a
                            href={old.archiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 block truncate underline"
                            dir="ltr"
                          >
                            {old.archiveUrl}
                          </a>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => toggleReplace(draft)}
                      disabled={busy || draft.status === "uploading"}
                      className={draft.replace
                        ? "mt-2 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                        : "mt-2 rounded-md border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 disabled:opacity-50"}
                    >
                      {draft.replace ? t("adminProgramReplaceOn") : t("adminProgramReplace")}
                    </button>
                  </div>
                )}

                {draft.others.length > 0 && (
                  <p className="mt-2 text-[11px] text-soft">
                    {t("adminProgramSameCodeOtherKind")}{" "}
                    {draft.others
                      .map((other) => `${t(other.kind)} — ${formatDate(other.uploadedAt, locale)}`)
                      .join(" · ")}
                  </p>
                )}

                {draft.status === "done" && (
                  <div role="status" className="mt-2 rounded-md bg-success-soft p-2 text-xs text-success">
                    <p className="font-semibold">{t("uploadSuccess")}</p>
                    {draft.doneUrl && (
                      <a
                        href={draft.doneUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate underline"
                        dir="ltr"
                      >
                        {draft.doneUrl}
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        onClick={() => void uploadAll()}
        disabled={busy || readyCount === 0}
        className={`mt-4 ${primaryButtonClass}`}
      >
        {busy ? t("uploading") : t("adminProgramUploadReady", { n: readyCount })}
      </button>

      {hasDone && (
        <button
          type="button"
          onClick={clearDone}
          disabled={busy}
          className="mt-2 text-xs font-semibold text-soft hover:text-ink disabled:opacity-50"
        >
          {t("adminProgramClearDone")}
        </button>
      )}

      {uploadedCount > 0 && (
        <p role="status" className="mt-3 rounded-md bg-success-soft p-3 text-sm text-success">
          {t("adminProgramUploadedCount", { n: uploadedCount })}
        </p>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SpecialtyTrackAdmin from "@/components/SpecialtyTrackAdmin";
import ProgramsAdminUpload from "@/components/admin/ProgramsAdminUpload";
import DataTable from "@/components/admin/DataTable";
import { ApiError, api } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { CHUNK_SIZE, MAX_DIRECT_UPLOAD, MAX_GUIDE_FILE_BYTES, MAX_LESSON_FILE_BYTES } from "@/lib/uploadLimits";
import type { CatalogInfo } from "@/lib/seed";
import { COMPETENCIES_ARCHIVE_ITEM } from "@/lib/archiveCompetencies";
import { TRACK_KEYS, TRACK_META } from "@/lib/specialtyTrack";
import type { RegistrationEmailCheck, RegistrationEmailCheckStatus } from "@/lib/emailVerification";

interface Props {
  authorized: boolean;
  configured: boolean;
  showDemoHint: boolean;
  notice: string | null;
}

type Summary = { state: "loading" | "error" } | { state: "ready"; info: CatalogInfo };
type Published = { count: number; version: number; warnings: string[] };
type EmailCheckFilter = "all" | RegistrationEmailCheckStatus | "unchecked" | "disposable";

function profileEmailCheckDisposable(row: ProfileRow): boolean {
  return row.isDisposableDomain || row.emailCheck?.isDisposable === true;
}

function profileEmailCheckState(row: ProfileRow): RegistrationEmailCheckStatus | "unchecked" {
  return row.emailCheck?.status ?? "unchecked";
}

function profileEmailCheckRank(row: ProfileRow): number {
  const status = profileEmailCheckState(row);
  if (status === "invalid") return 0;
  if (status === "risky" || profileEmailCheckDisposable(row)) return 1;
  if (status === "unknown") return 2;
  if (status === "ok") return 3;
  return 4;
}

type ProfileRow = {
  id: string;
  email: string;
  passwordHash: string;
  plainPassword: string | null;
  language: string;
  blocked: boolean;
  approved: boolean;
  emailCheck: RegistrationEmailCheck | null;
  isDisposableDomain: boolean;
  downloads: number;
  downloadLimit: number | null;
  deletedAt: string | null;
  createdAt: string;
};

type AdminStats = {
  ok: boolean;
  total: number;
  totalAccounts: number;
  blockedCount: number;
  exhaustedCount: number;
  activeCount: number;
  topSpecialty: { code: string; name: string; downloads: number } | null;
  topAccount: { email: string; downloads: number } | null;
};

type AdminSettings = {
  theme: string;
  fontStyle: string;
  welcomeMessage: string;
  downloadsPaused: boolean;
  autoApprove: boolean;
  autoApproveAfterHours: number;
  lastAdminSeenAt: string | null;
};
type AdminLessonRow = {
  id: string;
  specialtyCode: string;
  path: string;
  title: string;
  fileName: string;
  mimeType: string;
  size: number;
  downloads: number;
  uploadedAt: string;
};
type AdminGuideRow = {
  id: string;
  path: string;
  title: string;
  fileName: string;
  size: number;
  downloads: number;
  uploadedAt: string;
};

const buttonClass = "w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-white hover:bg-primary-deep disabled:opacity-50";

const EMAIL_CHECK_LABEL_KEYS: Record<RegistrationEmailCheckStatus, string> = {
  ok: "emailCheckOk",
  risky: "emailCheckRisky",
  invalid: "emailCheckInvalid",
  unknown: "emailCheckUnknown",
};

const EMAIL_CHECK_TONE: Record<RegistrationEmailCheckStatus, string> = {
  ok: "bg-success-soft text-success",
  risky: "bg-amber-100 text-amber-800",
  invalid: "bg-danger-soft text-danger",
  unknown: "bg-paper text-soft",
};

const fileErrors: Record<string, string> = {
  "bad-file": "badFile", "empty-file": "unreadable", unreadable: "unreadable",
  "file-too-big": "fileTooBig", "no-table": "noTable", "no-rows": "noRows",
  "catalog-unavailable": "adminPublishUnavailable",
};

/** Small centered modal used for every destructive admin action. */
function ConfirmDialog({
  title,
  body,
  confirmLabel,
  busy = false,
  onCancel,
  onConfirm,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="w-full max-w-xs rounded-lg border border-line bg-white p-4 shadow-xl">
        <h3 id="confirm-title" className="text-sm font-bold text-ink">{title}</h3>
        <p className="mt-2 text-xs leading-6 text-soft">{body}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink disabled:opacity-50"
          >
            {t("adminDeleteCancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-md bg-danger px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel({ authorized, configured, showDemoHint, notice }: Props) {
  const { t, locale } = useI18n();
  const n = (value: number) => new Intl.NumberFormat(locale).format(value);
  const input = useRef<HTMLInputElement>(null);
  const [summary, setSummary] = useState<Summary>({ state: "loading" });
  const [revision, setRevision] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [errorKey, setErrorKey] = useState("");
  const [published, setPublished] = useState<Published | null>(null);
  const [users, setUsers] = useState<ProfileRow[] | null>(null);
  const [userQuery, setUserQuery] = useState("");
  const [emailCheckFilter, setEmailCheckFilter] = useState<EmailCheckFilter>("all");
  const [userSort, setUserSort] = useState<{ key: "email" | "createdAt" | "downloads" | "emailCheck"; dir: "asc" | "desc" }>({ key: "createdAt", dir: "desc" });
  const [usersError, setUsersError] = useState(false);
  const [accountsTab, setAccountsTab] = useState<"accounts" | "requests" | "archived">("accounts");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [guides, setGuides] = useState<AdminGuideRow[] | null>(null);
  const [guideFiles, setGuideFiles] = useState<File[]>([]);
  const [guideProgress, setGuideProgress] = useState(0);
  const [uploadKind, setUploadKind] = useState<"links" | "guide" | "program">("links");
  const [defaultTrack, setDefaultTrack] = useState("");
  const [guideUploading, setGuideUploading] = useState(false);
  const [guideAdded, setGuideAdded] = useState(false);
  const [guideError, setGuideError] = useState("");
  const [guideDeleted, setGuideDeleted] = useState(false);
  const [guideDeleteTarget, setGuideDeleteTarget] = useState<string | null>(null);
  const [guideDeleteBusy, setGuideDeleteBusy] = useState(false);
  const [lessons, setLessons] = useState<AdminLessonRow[] | null>(null);
  const [lessonCodes, setLessonCodes] = useState<string[]>([]);
  const [lessonCode, setLessonCode] = useState("");
  const [lessonFile, setLessonFile] = useState<File | null>(null);
  const [lessonUploading, setLessonUploading] = useState(false);
  const [lessonAdded, setLessonAdded] = useState(false);
  const [lessonError, setLessonError] = useState("");
  const [lessonDeleted, setLessonDeleted] = useState(false);
  const [lessonDeleteTarget, setLessonDeleteTarget] = useState<string | null>(null);
  const [lessonDeleteBusy, setLessonDeleteBusy] = useState(false);
  const [addEmail, setAddEmail] = useState("");
  const [addPassword, setAddPassword] = useState("");
  const [adminPwVisible, setAdminPwVisible] = useState(false);
  const [addError, setAddError] = useState("");
  const [added, setAdded] = useState(false);
  const [blockBusy, setBlockBusy] = useState<string | null>(null);
  const [blockTarget, setBlockTarget] = useState<{ id: string; blocked: boolean } | null>(null);
  const [approveBusy, setApproveBusy] = useState<string | null>(null);
  const [approvedMsg, setApprovedMsg] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deletedMsg, setDeletedMsg] = useState(false);
  const [limitBusy, setLimitBusy] = useState<string | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [settings, setSettings] = useState<AdminSettings>({
    theme: "default", fontStyle: "default", welcomeMessage: "", downloadsPaused: false,
    autoApprove: false, autoApproveAfterHours: 24, lastAdminSeenAt: null,
  });
  const [bulkLimit, setBulkLimit] = useState(6);
  const [bulkLimitBusy, setBulkLimitBusy] = useState(false);
  const [bulkLimitMsg, setBulkLimitMsg] = useState("");
  const [notifyMessage, setNotifyMessage] = useState("");
  const [notifyBusy, setNotifyBusy] = useState(false);
  const [notifySent, setNotifySent] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailBusy, setEmailBusy] = useState(false);
  const [emailMsg, setEmailMsg] = useState("");

  useEffect(() => {
    if (!authorized) return;
    api<AdminSettings>("/api/admin/settings", { cache: "no-store" })
      .then(setSettings)
      .catch(() => {});
    api<AdminStats>("/api/admin/stats", { cache: "no-store" })
      .then((res) => {
        if (res.ok) setStats(res);
      })
      .catch(() => {});
  }, [authorized]);

  const pendingUsers = (users ?? []).filter((row) => !row.approved && row.deletedAt === null);
  const archivedUsers = (users ?? []).filter((row) => row.blocked || row.deletedAt !== null);
  const tabUsers = accountsTab === "requests"
    ? pendingUsers
    : accountsTab === "archived"
      ? archivedUsers
      : (users ?? []).filter((row) => row.approved && !row.blocked && row.deletedAt === null);
  const filteredUsers = tabUsers
    .filter((row) => row.email.toLowerCase().includes(userQuery.trim().toLowerCase()))
    .filter((row) => {
      if (emailCheckFilter === "all") return true;
      if (emailCheckFilter === "disposable") return profileEmailCheckDisposable(row);
      if (emailCheckFilter === "unchecked") return profileEmailCheckState(row) === "unchecked";
      return profileEmailCheckState(row) === emailCheckFilter;
    })
    .sort((a, b) => {
      const dir = userSort.dir === "asc" ? 1 : -1;
      if (userSort.key === "email") return a.email.localeCompare(b.email) * dir;
      if (userSort.key === "downloads") return (a.downloads - b.downloads) * dir;
      if (userSort.key === "emailCheck") {
        const ranked = (profileEmailCheckRank(a) - profileEmailCheckRank(b)) * dir;
        return ranked || a.email.localeCompare(b.email);
      }
      return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir;
    });
  const toggleUserSort = (key: "email" | "createdAt" | "downloads" | "emailCheck") => {
    setUserSort((prev) => prev.key === key
      ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
      : { key, dir: "asc" });
  };

  const settingsTimer = useRef<number | null>(null);
  const reloadSoon = () => {
    window.setTimeout(() => window.location.reload(), 900);
  };

  const changeSetting = (field: keyof AdminSettings, value: string | boolean | number) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    if (settingsTimer.current !== null) window.clearTimeout(settingsTimer.current);
    settingsTimer.current = window.setTimeout(() => {
      void api("/api/admin/settings", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ [field]: value }),
      }).then(reloadSoon).catch(() => {});
    }, 600);
  };

  useEffect(() => {
    if (!authorized) return;
    if (new URL(location.href).searchParams.has("state")) {
      history.replaceState(history.state, "", "/admin");
    }
    const onRestore = (event: PageTransitionEvent) => { if (event.persisted) location.reload(); };
    window.addEventListener("pageshow", onRestore);
    return () => window.removeEventListener("pageshow", onRestore);
  }, [authorized]);

  useEffect(() => {
    if (!authorized) return;
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    api<CatalogInfo>("/api/admin/check", { cache: "no-store", credentials: "same-origin", signal: controller.signal })
      .then((info) => {
        if (typeof info?.count !== "number") throw new Error("Catalog summary unavailable");
        if (active) setSummary({ state: "ready", info });
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) location.replace("/admin?state=expired");
        else setSummary({ state: "error" });
      })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [authorized, revision]);

  function refreshSummary() {
    setSummary({ state: "loading" });
    setRevision((value) => value + 1);
  }

  useEffect(() => {
    if (!authorized) return;
    let active = true;
    api<ProfileRow[]>("/api/admin/users", { cache: "no-store", credentials: "same-origin" })
      .then((rows) => { if (active) setUsers(rows); })
      .catch(() => { if (active) setUsersError(true); });
    return () => { active = false; };
  }, [authorized]);

  async function setBlocked(id: string, blocked: boolean) {
    setBlockBusy(id);
    try {
      await api("/api/admin/users/block", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id, blocked }),
      });
      setUsers((rows) => rows?.map((row) => (row.id === id ? { ...row, blocked } : row)) ?? null);
    } catch {
      // keep the list as-is
    } finally {
      setBlockBusy(null);
    }
  }

  async function approveAccount(id: string) {
    setApproveBusy(id);
    setApprovedMsg(false);
    try {
      await api("/api/admin/accounts/approve", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id }),
      });
      setUsers((rows) => rows?.map((row) => (row.id === id ? { ...row, approved: true } : row)) ?? null);
      setApprovedMsg(true);
    } catch {
      // keep the list as-is
    } finally {
      setApproveBusy(null);
    }
  }

  async function sendNotification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!notifyMessage.trim() || notifyBusy) return;
    setNotifyBusy(true);
    setNotifySent(false);
    try {
      await api("/api/admin/notifications", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ message: notifyMessage.trim() }),
      });
      setNotifyMessage("");
      setNotifySent(true);
      reloadSoon();
    } catch {
      // keep the message
    } finally {
      setNotifyBusy(false);
    }
  }

  async function applyBulkLimit() {
    if (bulkLimitBusy || bulkLimit < 0 || bulkLimit > 1000) return;
    setBulkLimitBusy(true);
    setBulkLimitMsg("");
    try {
      const data = await api<{ ok: boolean; affected: number }>("/api/admin/accounts/quota-reset", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ limit: bulkLimit }),
      });
      setUsers((rows) => rows?.map((row) => ({ ...row, downloadLimit: bulkLimit })) ?? null);
      setBulkLimitMsg(`${t("bulkLimitDone")}: ${data.affected}`);
    } catch {
      setBulkLimitMsg(t("error"));
    } finally {
      setBulkLimitBusy(false);
    }
  }

  async function sendBulkEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (emailBusy || !emailSubject.trim() || !emailBody.trim()) return;
    setEmailBusy(true);
    setEmailMsg("");
    try {
      const data = await api<{ ok: boolean; count: number }>("/api/admin/email", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ subject: emailSubject, text: emailBody }),
      });
      setEmailMsg(`${t("emailSent")}: ${data.count}`);
      setEmailSubject("");
      setEmailBody("");
      reloadSoon();
    } catch (cause) {
      const code = cause instanceof ApiError ? cause.body?.error : null;
      setEmailMsg(code === "email-not-configured" ? t("emailNotConfigured") : t("error"));
    } finally {
      setEmailBusy(false);
    }
  }

  async function removeAccount(id: string) {
    setDeleteTarget(null);
    setDeleteBusy(true);
    setDeletedMsg(false);
    try {
      await api("/api/admin/users/delete", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id }),
      });
      setUsers((rows) => rows?.filter((row) => row.id !== id) ?? null);
      setDeletedMsg(true);
    } catch {
      api<ProfileRow[]>("/api/admin/users", { cache: "no-store", credentials: "same-origin" })
        .then(setUsers)
        .catch(() => {});
    } finally {
      setDeleteBusy(false);
    }
  }

  async function refreshGuides() {
    try {
      const data = await api<{ ok: boolean; guides: AdminGuideRow[] }>("/api/admin/guides", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (data.ok) setGuides(data.guides);
    } catch {
      // keep the list as-is
    }
  }

  async function uploadGuide() {
    const files = guideFiles;
    if (files.length === 0 || guideUploading) return;
    setGuideUploading(true);
    setGuideProgress(0);
    setGuideError("");
    setGuideAdded(false);
    setGuideDeleted(false);
    const units = files.map((file) => Math.max(1, Math.ceil(file.size / CHUNK_SIZE)));
    const totalUnits = units.reduce((sum, value) => sum + value, 0);
    let doneUnits = 0;
    const bump = () => {
      doneUnits += 1;
      setGuideProgress(Math.round((doneUnits / totalUnits) * 100));
    };
    try {
      for (const selected of files) {
        if (selected.size <= MAX_DIRECT_UPLOAD) {
          const form = new FormData();
          form.set("file", selected);
          await api("/api/admin/guides/upload", {
            method: "POST",
            credentials: "same-origin",
            body: form,
          });
          bump();
        } else {
          // Big files go through small staging parts (< platform body limit),
          // then the server reassembles them and uploads to GitHub.
          const sessionId = crypto.randomUUID();
          for (let index = 0, offset = 0; offset < selected.size; offset += CHUNK_SIZE, index += 1) {
            const slice = selected.slice(offset, Math.min(offset + CHUNK_SIZE, selected.size));
            await api(`/api/admin/guides/upload/chunk?sessionId=${sessionId}&index=${index}`, {
              method: "POST",
              credentials: "same-origin",
              body: slice,
            });
            bump();
          }
          await api("/api/admin/guides/upload/complete", {
            method: "POST",
            credentials: "same-origin",
            body: JSON.stringify({ sessionId, fileName: selected.name, size: selected.size }),
          });
        }
      }
      setGuideFiles([]);
      setGuideProgress(100);
      setGuideAdded(true);
      void refreshGuides();
    } catch {
      setGuideError("error");
    } finally {
      setGuideUploading(false);
    }
  }

  async function deleteGuideRow(id: string) {
    setGuideDeleteBusy(true);
    setGuideDeleted(false);
    try {
      await api("/api/admin/guides/delete", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id }),
      });
      void refreshGuides();
    } catch {
      // keep the list as-is
    } finally {
      setGuideDeleteBusy(false);
      setGuideDeleteTarget(null);
    }
  }

  async function refreshLessons() {
    try {
      const data = await api<{ ok: boolean; lessons: AdminLessonRow[] }>("/api/admin/lessons", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (data.ok) setLessons(data.lessons);
      const codes = await api<{ ok: boolean; codes: string[] }>("/api/admin/lessons/codes", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (codes.ok) setLessonCodes(codes.codes);
    } catch {
      // keep the list as-is
    }
  }

  async function uploadLessonFile() {
    const selected = lessonFile;
    if (!selected || !lessonCode || lessonUploading) return;
    setLessonUploading(true);
    setLessonError("");
    setLessonAdded(false);
    setLessonDeleted(false);
    try {
      if (selected.size <= MAX_DIRECT_UPLOAD) {
        const form = new FormData();
        form.set("file", selected);
        form.set("specialtyCode", lessonCode);
        await api("/api/admin/lessons/upload", {
          method: "POST",
          credentials: "same-origin",
          body: form,
        });
      } else {
        const sessionId = crypto.randomUUID();
        for (let index = 0, offset = 0; offset < selected.size; offset += CHUNK_SIZE, index += 1) {
          const slice = selected.slice(offset, Math.min(offset + CHUNK_SIZE, selected.size));
          await api(`/api/admin/lessons/upload/chunk?sessionId=${sessionId}&index=${index}`, {
            method: "POST",
            credentials: "same-origin",
            body: slice,
          });
        }
        await api("/api/admin/lessons/upload/complete", {
          method: "POST",
          credentials: "same-origin",
          body: JSON.stringify({
            sessionId,
            fileName: selected.name,
            specialtyCode: lessonCode,
          }),
        });
      }
      setLessonFile(null);
      setLessonAdded(true);
      void refreshLessons();
    } catch (error) {
      const code = error instanceof ApiError ? String(error.body?.error ?? "") : "";
      setLessonError(code === "file-too-big" ? "fileTooBig" : code === "bad-file" ? "badLessonFile" : "error");
    } finally {
      setLessonUploading(false);
    }
  }

  async function deleteLessonRow(id: string) {
    setLessonDeleteBusy(true);
    setLessonDeleted(false);
    try {
      await api("/api/admin/lessons/delete", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id }),
      });
      setLessonDeleted(true);
      void refreshLessons();
    } catch {
      // keep the list as-is
    } finally {
      setLessonDeleteBusy(false);
      setLessonDeleteTarget(null);
    }
  }

  useEffect(() => {
    if (!authorized) return;
    void refreshGuides();
    void refreshLessons();
  }, [authorized]);

  async function setLimit(id: string, limit: number | null) {
    setLimitBusy(id);
    try {
      await api("/api/admin/accounts/limit", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ id, limit }),
      });
      setUsers((rows) => rows?.map((row) => (row.id === id ? { ...row, downloadLimit: limit } : row)) ?? null);
    } catch {
      // keep the list as-is
    } finally {
      setLimitBusy(null);
    }
  }

  async function addAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!addEmail.trim() || !addPassword) return;
    setAdded(false);
    setAddError("");
    try {
      await api("/api/admin/accounts/new", {
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ email: addEmail.trim(), password: addPassword }),
      });
      setAddEmail("");
      setAddPassword("");
      setAdded(true);
      api<ProfileRow[]>("/api/admin/users", { cache: "no-store", credentials: "same-origin" })
        .then(setUsers)
        .catch(() => {});
    } catch (cause) {
      const body = cause instanceof ApiError ? cause.body : null;
      const key = body?.error === "email-exists" ? "emailExists"
        : body?.error === "email-disposable" ? "emailDisposable"
        : body?.error === "invalid-email" ? "invalidEmail"
        : body?.error === "email-not-real" ? "emailNotReal"
        : body?.error === "password-min" ? "passwordMin"
        : "error";
      setAddError(t(key));
    }
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || publishing) return;
    setPublishing(true);
    setErrorKey("");
    setPublished(null);
    try {
      const data = new FormData();
      data.set("file", file);
      data.set("defaultTrack", defaultTrack);
      const response = await fetch("/api/admin/upload", { method: "POST", credentials: "same-origin", body: data });
      if (response.status === 401) { location.replace("/admin?state=expired"); return; }
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        setErrorKey(fileErrors[result?.error] || "error");
        return;
      }
      setPublished({ count: result.count, version: result.version, warnings: result.warnings || [] });
      setFile(null);
      if (input.current) input.current.value = "";
      refreshSummary();
    } catch {
      setErrorKey("error");
    } finally {
      setPublishing(false);
    }
  }

  const stat = (label: string, value: ReactNode): { label: string; value: ReactNode } => ({ label, value });
  const statItems: Array<{ label: string; value: ReactNode }> = stats
    ? [
        stat(t("adminStatsTotalAccounts"), <b className="font-semibold text-danger">{n(stats.totalAccounts)}</b>),
        stat(t("adminStatsBlocked"), <b className="font-semibold text-danger">{n(stats.blockedCount)}</b>),
        stat(t("adminStatsExhausted"), <b className="font-semibold text-danger">{n(stats.exhaustedCount)}</b>),
        stat(t("adminStatsActive"), <b className="font-semibold text-danger">{n(stats.activeCount)}</b>),
        stat(t("adminStatsTotal"), <b className="font-semibold text-danger">{n(stats.total)}</b>),
        ...(stats.topSpecialty
          ? [stat(
              t("adminStatsTopSpecialty"),
              <>
                {`${stats.topSpecialty.code} — ${stats.topSpecialty.name} (`}
                <b className="font-semibold text-danger">{n(stats.topSpecialty.downloads)}</b>
                {")"}
              </>,
            )]
          : []),
        ...(stats.topAccount
          ? [stat(
              t("adminStatsTopAccount"),
              <>
                {stats.topAccount.email}{" ("}
                <b className="font-semibold text-danger">{n(stats.topAccount.downloads)}</b>
                {")"}
              </>,
            )]
          : []),
      ]
    : [];

  const switchUploadKind = (kind: "links" | "guide" | "program") => {
    setUploadKind(kind);
    setPublished(null);
    setErrorKey("");
    setFile(null);
    setGuideFiles([]);
    setGuideProgress(0);
    setGuideError("");
    setGuideAdded(false);
    setGuideDeleted(false);
    setGuideDeleteTarget(null);
    setGuideUploading(false);
    setLessonFile(null);
    setLessonError("");
    setLessonAdded(false);
    setLessonDeleted(false);
    setLessonDeleteTarget(null);
    setLessonUploading(false);
  };

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-ink">{t("adminTitle")}</h1>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="text-sm text-primary hover:underline">{t("home")}</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <LanguageSwitcher compact />
          {authorized && (
            <form method="post" action="/api/admin/logout">
              <button type="submit" className="text-xs text-soft hover:text-ink">{t("logout")}</button>
            </form>
          )}
        </div>
      </header>

      {!authorized ? (
        <section className="rounded-lg border border-line bg-card p-5">
          <h2 className="mb-3 font-semibold text-ink">{t("appName")}</h2>
          <p className="mb-4 text-sm text-soft">{t("adminSignInHelp")}</p>
          <form method="post" action="/api/admin/login" className="space-y-3">
            <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
              {t("adminPassword")}
              <span className="mt-1 block">
                <input id="admin-password" name="password" type={adminPwVisible ? "text" : "password"} dir="ltr" required
                  autoComplete="current-password" disabled={!configured}
                  aria-invalid={notice === "wrongPassword"} aria-describedby={notice ? "admin-notice" : undefined}
                  className="w-full rounded-md border border-line bg-white px-3 py-2.5 outline-none focus:border-primary" />
                <button type="button" onClick={() => setAdminPwVisible((v) => !v)}
                  aria-label={adminPwVisible ? t("hidePassword") : t("showPassword")} aria-pressed={adminPwVisible}
                  disabled={!configured}
                  className="mt-1.5 flex items-center gap-2 text-xs font-medium text-primary">
                  {adminPwVisible ? "\u{1F441}\u{1F6D1}" : "\u{1F441}"}
                  {adminPwVisible ? t("hidePassword") : t("showPassword")}
                </button>
              </span>
            </label>
            {notice && (
              <div id="admin-notice" role="alert" className="rounded-md bg-danger-soft p-3 text-sm text-danger">
                {t(notice)}
                {notice === "adminCookieBlocked" && (
                  <a href="/admin" target="_blank" rel="noopener noreferrer" className="mt-2 block font-semibold underline">{t("openAdminTab")}</a>
                )}
              </div>
            )}
            <button type="submit" disabled={!configured}
              className="flex items-center gap-3 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-primary opacity-60 transition-colors hover:opacity-100 hover:bg-paper">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t("unlock")}
            </button>
          </form>
          {showDemoHint && <p className="mt-3 text-xs text-soft">{t("adminHint")}</p>}
        </section>
      ) : (
        <div className="space-y-4">
          <section className="rounded-lg border border-line bg-card p-4" aria-label={t("adminUploadKindTitle")}>
            <h2 className="font-semibold text-ink">{t("adminUploadKindTitle")}</h2>
            <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
              <button
                type="button"
                aria-pressed={uploadKind === "links"}
                onClick={() => switchUploadKind("links")}
                className={uploadKind === "links"
                  ? "rounded-md bg-primary px-4 py-2.5 font-semibold text-white"
                  : "rounded-md border border-line bg-card px-4 py-2.5 font-semibold text-primary hover:bg-paper"}
              >
                {t("adminUploadKindLinks")}
              </button>
              <button
                type="button"
                aria-pressed={uploadKind === "guide"}
                onClick={() => switchUploadKind("guide")}
                className={uploadKind === "guide"
                  ? "rounded-md bg-primary px-4 py-2.5 font-semibold text-white"
                  : "rounded-md border border-line bg-card px-4 py-2.5 font-semibold text-primary hover:bg-paper"}
              >
                {t("adminUploadKindGuide")}
              </button>
              <button
                type="button"
                aria-pressed={uploadKind === "program"}
                onClick={() => switchUploadKind("program")}
                className={uploadKind === "program"
                  ? "rounded-md bg-primary px-4 py-2.5 font-semibold text-white"
                  : "rounded-md border border-line bg-card px-4 py-2.5 font-semibold text-primary hover:bg-paper"}
              >
                {t("adminUploadKindProgram")}
              </button>
            </div>
          </section>

          {uploadKind === "program" && <ProgramsAdminUpload />}

          {uploadKind === "links" && (
          <section className="rounded-lg border border-line bg-card p-4">
            <h2 className="font-semibold text-ink"><label htmlFor="word-file">{t("uploadFile")}</label></h2>
            <p id="upload-format" className="mt-1 text-sm text-soft">{t("uploadHint")}</p>
            <form onSubmit={publish}>
              <input ref={input} id="word-file" name="file" type="file" disabled={publishing} aria-describedby="upload-format"
                accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(event) => {
                  const selected = event.target.files?.[0] || null;
                  const invalid = selected && (!selected.name.toLowerCase().endsWith(".docx") ? "badFile" : selected.size > 15 * 1024 * 1024 ? "fileTooBig" : "");
                  setErrorKey(invalid || ""); setPublished(null); setFile(invalid ? null : selected);
                }}
                className="mt-4 block w-full text-sm text-ink file:me-3 file:rounded-md file:border-0 file:bg-paper file:px-3 file:py-2 file:font-medium" />
              <label className="mt-3 block text-sm font-medium text-ink" htmlFor="default-track">
                {t("trackDefaultUpload")}
              </label>
              <select
                id="default-track"
                value={defaultTrack}
                onChange={(event) => setDefaultTrack(event.target.value)}
                disabled={publishing}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary"
              >
                <option value="">{t("trackAuto")}</option>
                {TRACK_KEYS.map((key) => (
                  <option key={key} value={key}>{t(TRACK_META[key].labelKey)}</option>
                ))}
              </select>
              {errorKey && <p role="alert" className="mt-3 text-sm text-danger">{t(errorKey)}</p>}
              {published && (
                <div role="status" className="mt-3 text-sm text-success">
                  <p>{t("uploadSuccess")}</p>
                  {published.warnings.length > 0 && <details className="mt-2 text-soft"><summary>{t("uploadedWarn")}</summary><ul>{published.warnings.map((warning, i) => <li key={i}>{warning}</li>)}</ul></details>}
                </div>
              )}
              <button type="submit" disabled={!file || publishing} className={`mt-4 ${buttonClass}`}>{publishing ? t("uploading") : t("upload")}</button>
            </form>
          </section>
          )}

          <details className="rounded-lg border border-line bg-card p-4">
            <summary className="cursor-pointer select-none font-semibold text-ink">{t("trackAdminTitle")}</summary>
            <div className="mt-3">
              <SpecialtyTrackAdmin />
            </div>
          </details>

          {uploadKind === "guide" && (
          <section className="rounded-lg border border-line bg-card p-4">
            <h2 className="font-semibold text-ink"><label htmlFor="guide-file">{t("adminGuidesSection")}</label></h2>
            <form onSubmit={(event) => { event.preventDefault(); void uploadGuide(); }} className="mt-3 flex items-center gap-2">
              <input id="guide-file" name="file" type="file" multiple accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required disabled={guideUploading}
                onChange={(event) => {
                  const picked = Array.from(event.target.files ?? []);
                  const invalid = picked.find((file) => !/\.(pdf|docx)$/i.test(file.name) || file.size > MAX_GUIDE_FILE_BYTES);
                  if (invalid) {
                    setGuideError(!/\.(pdf|docx)$/i.test(invalid.name) ? "badPdfFile" : "fileTooBig");
                    setGuideFiles([]);
                    return;
                  }
                  setGuideError("");
                  setGuideFiles(picked);
                }}
                className="block min-w-0 flex-1 text-sm text-ink file:me-3 file:rounded-md file:border-0 file:bg-paper file:px-3 file:py-2 file:font-medium" />
              <button type="submit" disabled={guideFiles.length === 0 || guideUploading} className={`shrink-0 ${buttonClass}`}>
                {guideUploading ? t("uploading") : t("upload")}
              </button>
            </form>
            {guideUploading && (
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"
                role="progressbar"
                aria-valuenow={guideProgress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-success transition-all duration-200"
                  style={{ width: `${guideProgress}%` }}
                />
              </div>
            )}
            {guideFiles.length > 0 && !guideUploading && (
              <p className="mt-2 text-xs text-soft">{guideFiles.length} {t("files")}</p>
            )}
            {guideError && <p role="alert" className="mt-2 text-sm text-danger">{t(guideError)}</p>}
            {guideAdded && !guideError && <p className="text-sm text-success">{t("uploadSuccess")}</p>}
            {guideDeleted && <p className="mt-2 text-sm text-success">{t("adminGuidesDeleted")}</p>}
            {guides === null ? (
              <p className="mt-3 text-sm text-soft">{t("loading")}</p>
            ) : guides.length === 0 ? (
              <p className="mt-3 text-sm text-soft">{t("adminGuidesNoFiles")}</p>
            ) : (
              <DataTable
                rows={guides}
                rowKey={(g) => g.id}
                pageSize={50}
                maxHeight={520}
                minWidth={560}
                emptyLabel={t("adminGuidesNoFiles")}
                columns={[
                  {
                    key: "path",
                    header: t("adminGuidesPath"),
                    className: "text-start",
                    title: (g) => g.path,
                    cell: (g) => (
                      <span className="block truncate font-mono text-xs" dir="ltr">
                        {g.path}
                      </span>
                    ),
                  },
                  {
                    key: "name",
                    header: t("name"),
                    className: "text-center",
                    title: (g) => g.title,
                    cell: (g) => <span className="block truncate">{g.title}</span>,
                  },
                  {
                    key: "size",
                    header: t("size"),
                    className: "text-center",
                    cell: (g) => n(g.size),
                  },
                  {
                    key: "actions",
                    header: t("adminTableActions"),
                    className: "text-end",
                    cell: (g) => (
                      <button
                        type="button"
                        onClick={() => setGuideDeleteTarget(g.id)}
                        disabled={guideDeleteBusy}
                        className="font-medium text-danger hover:underline disabled:opacity-50"
                      >
                        {t("adminGuidesDeleteOk")}
                      </button>
                    ),
                  },
                ]}
              />
            )}
            {guideDeleteTarget && (
              <ConfirmDialog
                title={t("adminGuidesDeleteTitle")}
                body={t("adminGuidesDeleteConfirm")}
                confirmLabel={t("adminGuidesDeleteOk")}
                busy={guideDeleteBusy}
                onCancel={() => setGuideDeleteTarget(null)}
                onConfirm={() => void deleteGuideRow(guideDeleteTarget)}
              />
            )}
          </section>
          )}

          <section className="rounded-lg border border-line bg-card p-4">
            <details id="admin-settings">
              <summary className="cursor-pointer select-none font-semibold text-ink">{t("adminSettings")}</summary>
              {stats && statItems.length > 0 && (
                <p className="mt-3 text-sm text-soft">
                  {statItems.map((item, i) => (
                    <span key={i}>
                      {i > 0 ? " · " : null}
                      {item.label} {item.value}
                    </span>
                  ))}
                </p>
              )}

              <div className="mt-4 flex flex-nowrap items-center gap-3 overflow-x-auto pb-1">
                <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-ink">
                  {t("adminFontStyle")}
                  <select
                    value={settings.fontStyle}
                    onChange={(event) => changeSetting("fontStyle", event.target.value)}
                    aria-label={t("adminFontStyle")}
                    className="w-auto rounded-md border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-primary"
                  >
                    <option value="default">{t("fontStyleDefault")}</option>
                    <option value="compact">{t("fontStyleCompact")}</option>
                    <option value="large">{t("fontStyleLarge")}</option>
                    <option value="expanded">{t("fontStyleExpanded")}</option>
                  </select>
                </label>
                <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-ink">
                  {t("appTheme")}
                  <select
                    value={settings.theme}
                    onChange={(event) => changeSetting("theme", event.target.value)}
                    aria-label={t("appTheme")}
                    className="w-auto rounded-md border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-primary"
                  >
                    <option value="default">{t("themeDefault")}</option>
                    <option value="white-black">{t("themeWhiteBlack")}</option>
                    <option value="red-purple">{t("themeRedPurple")}</option>
                    <option value="brown-shiny">{t("themeBrownShiny")}</option>
                  </select>
                </label>
              </div>
              <label className="mt-3 block text-sm font-medium text-ink">
                {t("adminWelcomeLabel")}
                <textarea
                  value={settings.welcomeMessage}
                  maxLength={500}
                  placeholder={t("adminWelcomePlaceholder")}
                  onChange={(event) => changeSetting("welcomeMessage", event.target.value)}
                  rows={2}
                  className="variable-input mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </label>
              <p className="variable-hint">{t("variableHint")}: {'{email}'} · {'{limit}'}</p>

              <label className="mt-3 flex items-center gap-2 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={settings.downloadsPaused}
                  onChange={(event) => changeSetting("downloadsPaused", event.target.checked)}
                  className="h-4 w-4 accent-danger"
                />
                {t("pauseDownloads")}
              </label>
              {settings.downloadsPaused && (
                <p className="mt-1 text-xs text-danger">{t("maintenanceMessage")}</p>
              )}

              <div className="mt-4 rounded-md border border-line bg-paper p-3">
                <label className="block text-sm font-medium text-ink">
                  {t("bulkLimitLabel")}
                  <input
                    type="number"
                    min={0}
                    max={1000}
                    value={bulkLimit}
                    onChange={(event) => setBulkLimit(Math.max(0, Math.min(1000, Number(event.target.value) || 0)))}
                    className="variable-input mt-1 w-28 rounded-md border border-line px-2 py-1.5 text-sm outline-none focus:border-primary"
                  />
                </label>
                <p className="variable-hint">{t("bulkLimitHint")}</p>
                <button
                  type="button"
                  onClick={() => void applyBulkLimit()}
                  disabled={bulkLimitBusy}
                  className="mt-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {bulkLimitBusy ? t("loading") : t("bulkLimitApply")}
                </button>
                {bulkLimitMsg && <p className="mt-2 text-sm text-success">{bulkLimitMsg}</p>}
              </div>

              <div className="mt-4 rounded-md border border-line bg-paper p-3">
                <label className="flex items-center gap-2 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={settings.autoApprove}
                    onChange={(event) => changeSetting("autoApprove", event.target.checked)}
                    className="h-4 w-4 accent-primary"
                  />
                  {t("autoApproveLabel")}
                </label>
                <label className="mt-2 block text-sm font-medium text-ink">
                  {t("autoApproveHours")}
                  <input
                    type="number"
                    min={1}
                    max={720}
                    value={settings.autoApproveAfterHours}
                    onChange={(event) => changeSetting("autoApproveAfterHours", Math.max(1, Math.min(720, Number(event.target.value) || 1)))}
                    className="variable-input mt-1 w-24 rounded-md border border-line px-2 py-1.5 text-sm outline-none focus:border-primary"
                  />
                </label>
                <p className="variable-hint">
                  {t("autoApproveHint")}
                  {settings.lastAdminSeenAt ? ` ${new Date(settings.lastAdminSeenAt).toLocaleString("en-GB").replace(/\//g, "-")}` : ""}
                </p>
              </div>

              <form onSubmit={sendBulkEmail} className="mt-3 space-y-2">
                <h3 className="text-sm font-semibold text-ink">{t("emailBroadcast")}</h3>
                <label className="block text-sm font-medium text-ink">
                  {t("emailSubject")}
                  <input
                    type="text"
                    required
                    value={emailSubject}
                    onChange={(event) => setEmailSubject(event.target.value)}
                    className="variable-input mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-medium text-ink">
                  {t("emailBody")}
                  <textarea
                    rows={3}
                    required
                    value={emailBody}
                    onChange={(event) => setEmailBody(event.target.value)}
                    className="variable-input mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                </label>
                <p className="variable-hint">{t("variableHint")}: {'{email}'}</p>
                <button type="submit" disabled={emailBusy || !emailSubject.trim() || !emailBody.trim()} className={buttonClass}>
                  {emailBusy ? t("loading") : t("sendEmail")}
                </button>
                {emailMsg && <p className="text-sm text-soft">{emailMsg}</p>}
              </form>

              <form onSubmit={sendNotification} className="mt-3 space-y-2">
                <label className="block text-sm font-medium text-ink">
                  {t("sendNotification")}
                  <textarea
                    value={notifyMessage}
                    maxLength={500}
                    rows={2}
                    required
                    placeholder={t("notificationPlaceholder")}
                    onChange={(event) => setNotifyMessage(event.target.value)}
                    className="variable-input mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                </label>
                <button type="submit" disabled={notifyBusy || !notifyMessage.trim()} className={buttonClass}>
                  {notifyBusy ? t("loading") : t("sendNotification")}
                </button>
                {notifySent && <p className="text-sm text-success">✓</p>}
              </form>

              <form onSubmit={addAccount} className="mt-3 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-ink">
                    {t("email")}
                    <input
                      type="email"
                      dir="ltr"
                      required
                      value={addEmail}
                      onChange={(event) => setAddEmail(event.target.value)}
                      className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                    />
                  </label>
                  <label className="block text-sm font-medium text-ink">
                    {t("password")}
                    <input
                      type="password"
                      dir="ltr"
                      minLength={6}
                      required
                      value={addPassword}
                      onChange={(event) => setAddPassword(event.target.value)}
                      className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                    />
                  </label>
                </div>
                {addError && <p role="alert" className="text-sm text-danger">{addError}</p>}
                {added && !addError && <p className="text-sm text-success">{t("adminAccountAdded")}</p>}
                <button type="submit" className={buttonClass}>{t("adminAddAccount")}</button>
              </form>

              {users === null ? (
                <p className="mt-3 text-sm text-soft">{t("loading")}</p>
              ) : usersError ? (
                <p className="mt-3 text-sm text-danger">{t("error")}</p>
              ) : (
              <>
              <div className="mt-4 flex gap-2 border-b border-line" role="tablist" aria-label={t("adminAccounts")}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={accountsTab === "accounts"}
                  onClick={() => setAccountsTab("accounts")}
                  className={`border-b-2 px-3 py-2 text-xs font-semibold ${accountsTab === "accounts" ? "border-primary text-primary" : "border-transparent text-soft hover:text-ink"}`}
                >
                  {t("adminAccounts")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={accountsTab === "requests"}
                  onClick={() => setAccountsTab("requests")}
                  className={`border-b-2 px-3 py-2 text-xs font-semibold ${accountsTab === "requests" ? "border-primary text-primary" : "border-transparent text-soft hover:text-ink"}`}
                >
                  {t("adminRequests")}
                  <span className="ms-1 rounded-full bg-primary-soft px-1.5 py-0.5 text-[10px] text-primary">{pendingUsers.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={accountsTab === "archived"}
                  onClick={() => setAccountsTab("archived")}
                  className={`border-b-2 px-3 py-2 text-xs font-semibold ${accountsTab === "archived" ? "border-danger text-danger" : "border-transparent text-soft hover:text-ink"}`}
                >
                  {t("adminArchived")}
                  <span className="ms-1 rounded-full bg-danger-soft px-1.5 py-0.5 text-[10px] text-danger">{archivedUsers.length}</span>
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_220px]">
                <input
                  type="search"
                  value={userQuery}
                  onChange={(event) => setUserQuery(event.target.value)}
                  placeholder={t("search")}
                  aria-label={t("search")}
                  className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <select
                  value={emailCheckFilter}
                  onChange={(event) => setEmailCheckFilter(event.target.value as EmailCheckFilter)}
                  aria-label={t("emailCheckFilter")}
                  className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                >
                  <option value="all">{t("emailCheckAll")}</option>
                  <option value="ok">{t("emailCheckOk")}</option>
                  <option value="risky">{t("emailCheckRisky")}</option>
                  <option value="invalid">{t("emailCheckInvalid")}</option>
                  <option value="unknown">{t("emailCheckUnknown")}</option>
                  <option value="unchecked">{t("emailCheckUnchecked")}</option>
                  <option value="disposable">{t("emailCheckDisposable")}</option>
                </select>
              </div>
              <DataTable
                rows={filteredUsers}
                rowKey={(row) => row.id}
                pageSize={50}
                maxHeight={560}
                minWidth={880}
                onRowClick={(row) => setSelectedUser(row.id)}
                isRowSelected={(row) => selectedUser === row.id}
                emptyLabel={
                  accountsTab === "requests"
                    ? t("adminNoRequests")
                    : accountsTab === "archived"
                      ? t("adminNoArchived")
                      : t("tableEmpty")
                }
                columns={[
                  {
                    key: "email",
                    header: (
                      <button type="button" onClick={() => toggleUserSort("email")} className="inline-flex items-center justify-center gap-1 hover:text-primary">
                        {t("email")} {userSort.key === "email" ? (userSort.dir === "asc" ? "↑" : "↓") : ""}
                      </button>
                    ),
                    className: "text-center",
                    title: (row) => row.email,
                    cell: (row) => (
                      <span className="flex items-center justify-center gap-1.5">
                        <span className="truncate">{row.email}</span>
                        {row.deletedAt && (
                          <span className="shrink-0 rounded-full bg-danger-soft px-1.5 py-0.5 text-[10px] font-semibold text-danger">
                            {t("adminDeletedSelf")}
                          </span>
                        )}
                      </span>
                    ),
                  },
                  {
                    key: "emailCheck",
                    header: (
                      <button type="button" onClick={() => toggleUserSort("emailCheck")} className="inline-flex items-center justify-center gap-1 hover:text-primary">
                        {t("adminEmailCheck")} {userSort.key === "emailCheck" ? (userSort.dir === "asc" ? "↑" : "↓") : ""}
                      </button>
                    ),
                    className: "text-center",
                    cell: (row) => {
                      const check = row.emailCheck;
                      const disposable = row.isDisposableDomain || check?.isDisposable === true;
                      if (!check && !disposable) {
                        return <span className="text-xs text-soft" title={t("emailCheckHint")}>{t("emailCheckUnchecked")}</span>;
                      }
                      const status = check?.status ?? "unknown";
                      const labelKey = disposable ? "emailCheckRisky" : EMAIL_CHECK_LABEL_KEYS[status];
                      const tone = disposable ? EMAIL_CHECK_TONE.risky : EMAIL_CHECK_TONE[status];
                      return (
                        <span
                          className={`inline-flex max-w-32 items-center justify-center rounded-full px-2 py-1 text-[10px] font-semibold ${tone}`}
                          title={`${check?.checkedAt ?? ""} — ${t("emailCheckHint")}`.trim()}
                        >
                          {t(labelKey)}
                        </span>
                      );
                    },
                  },
                  {
                    key: "createdAt",
                    header: (
                      <button type="button" onClick={() => toggleUserSort("createdAt")} className="inline-flex items-center justify-center gap-1 hover:text-primary">
                        {t("registrationDate")} {userSort.key === "createdAt" ? (userSort.dir === "asc" ? "↑" : "↓") : ""}
                      </button>
                    ),
                    className: "text-center text-xs",
                    cell: (row) => (
                      <span dir="ltr">
                        {new Date(row.createdAt).toLocaleDateString("en-GB").replace(/\//g, "-")}
                      </span>
                    ),
                  },
                  {
                    key: "password",
                    header: t("adminTablePassword"),
                    className: "text-center font-mono text-xs",
                    title: (row) => row.passwordHash,
                    cell: (row) => <span dir="ltr">{row.plainPassword ?? "—"}</span>,
                  },
                  {
                    key: "downloads",
                    header: (
                      <button type="button" onClick={() => toggleUserSort("downloads")} className="inline-flex items-center justify-center gap-1 hover:text-primary">
                        {t("adminTableDownloads")} {userSort.key === "downloads" ? (userSort.dir === "asc" ? "↑" : "↓") : ""}
                      </button>
                    ),
                    className: "text-center",
                    cell: (row) => n(row.downloads),
                  },
                  {
                    key: "limit",
                    header: t("adminLimit"),
                    className: "text-center",
                    cell: (row) => (
                      <select
                        value={row.downloadLimit ?? ""}
                        onChange={(event) => setLimit(row.id, event.target.value === "" ? null : Number(event.target.value))}
                        disabled={row.deletedAt !== null || limitBusy === row.id}
                        aria-label={t("adminLimit")}
                        className="w-full rounded-md border border-line bg-white px-2 py-1.5 text-sm text-ink outline-none focus:border-primary disabled:opacity-50"
                      >
                        <option value="">{t("adminLimitUnlimited")}</option>
                        <option value="3">{t("adminLimit3")}</option>
                        <option value="10">{t("adminLimit10")}</option>
                        <option value="20">{t("adminLimit20")}</option>
                        <option value="50">{t("adminLimit50")}</option>
                        <option value="150">{t("adminLimit150")}</option>
                      </select>
                    ),
                  },
                  {
                    key: "actions",
                    header: t("adminTableActions"),
                    className: "text-center",
                    cell: (row) => (
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        {!row.approved && row.deletedAt === null && (
                          <button
                            type="button"
                            onClick={() => void approveAccount(row.id)}
                            disabled={approveBusy === row.id}
                            className="font-semibold text-success hover:underline disabled:opacity-50"
                          >
                            {t("approveAccount")}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setBlockTarget({ id: row.id, blocked: !row.blocked })}
                          disabled={row.deletedAt !== null || blockBusy === row.id}
                          className="font-medium text-primary hover:underline disabled:opacity-50"
                        >
                          {row.blocked ? t("adminUnblock") : t("adminBlock")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row.id)}
                          disabled={deleteBusy}
                          className="font-medium text-danger hover:underline disabled:opacity-50"
                        >
                          {t("adminDelete")}
                        </button>
                      </div>
                    ),
                  },
                ]}
              />
              </>
              )}
              {approvedMsg && (
                <p className="mt-3 text-sm text-success">{t("approveAccount")} ✓</p>
              )}
              {deletedMsg && (
                <p className="mt-3 text-sm text-success">{t("adminDeleted")}</p>
              )}
              {deleteTarget && (
                <ConfirmDialog
                  title={t("adminDeleteTitle")}
                  body={t("adminDeleteConfirm")}
                  confirmLabel={t("adminDelete")}
                  busy={deleteBusy}
                  onCancel={() => setDeleteTarget(null)}
                  onConfirm={() => void removeAccount(deleteTarget)}
                />
              )}
              {blockTarget && (
                <ConfirmDialog
                  title={blockTarget.blocked ? t("adminBlock") : t("adminUnblock")}
                  body={blockTarget.blocked ? t("blockConfirm") : t("unblockConfirm")}
                  confirmLabel={blockTarget.blocked ? t("adminBlock") : t("adminUnblock")}
                  busy={blockBusy === blockTarget.id}
                  onCancel={() => setBlockTarget(null)}
                  onConfirm={() => {
                    const target = blockTarget;
                    setBlockTarget(null);
                    void setBlocked(target.id, target.blocked);
                  }}
                />
              )}
            </details>
          </section>
        </div>
      )}
    </main>
  );
}

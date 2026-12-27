"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import AdminLink from "./AdminLink";
import IdleLogout from "./IdleLogout";
import LoginDialog from "./LoginDialog";
import { BrandBackdrop } from "./BrandBackdrop";
import { InstallProvider } from "./InstallContext";
import { isLocale, useI18n, type Locale } from "@/lib/i18n";
import { IconHome, IconLogout, IconMail, IconTrash, IconX } from "./icons";
import DownloadStatusProvider from "./DownloadStatusProvider";

interface Props {
  children: ReactNode;
  user?: { email: string; language: string; downloads?: number; downloadLimit?: number | null } | null;
}

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function AppShell({ children, user }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { t, locale, setLocale } = useI18n();
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [updateReady, setUpdateReady] = useState(false);
  const [notifications, setNotifications] = useState<{ id: string; message: string; read: boolean; createdAt: string }[]>([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [popupNotification, setPopupNotification] = useState<{ id: string; message: string } | null>(null);
  const [dismissedNotification, setDismissedNotification] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [installHint, setInstallHint] = useState("");
  const syncedLanguage = useRef<string | null>(null);

  useEffect(() => {
    if (
      user &&
      isLocale(user.language) &&
      user.language !== locale &&
      syncedLanguage.current !== user.language
    ) {
      syncedLanguage.current = user.language;
      setLocale(user.language);
    }
  }, [user, locale, setLocale]);

  const loadNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications", { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setNotifications(Array.isArray(data?.notifications) ? data.notifications : []);
    } catch { /* offline */ }
  }, []);

  const markNotificationsRead = useCallback(async (notificationId?: string) => {
    try {
      await fetch("/api/notifications/read", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(notificationId ? { id: notificationId } : {}),
      });
      await loadNotifications();
    } catch { /* offline */ }
  }, [loadNotifications]);

  useEffect(() => {
    if (user) void loadNotifications();
  }, [user, loadNotifications]);

  useEffect(() => {
    // Show one message at a time and delete it from this account the moment it
    // is displayed, so a notification can never be shown twice.
    if (!user || popupNotification || notificationsOpen) return;
    const first = notifications.find((item) => !item.read);
    if (!first || first.id === dismissedNotification) return;
    setPopupNotification({ id: first.id, message: first.message });
    setDismissedNotification(first.id);
    void markNotificationsRead(first.id);
  }, [
    user,
    notifications,
    popupNotification,
    notificationsOpen,
    dismissedNotification,
    markNotificationsRead,
  ]);

  const closeNotificationPopup = () => {
    if (!popupNotification) return;
    const id = popupNotification.id;
    setPopupNotification(null);
    // Safety net: the delete request normally fires when the popup opens.
    void markNotificationsRead(id);
  };

  const closeNotificationsList = () => {
    setNotificationsOpen(false);
    // Opening the list displays the pending messages: do not keep them.
    void markNotificationsRead();
  };

  useEffect(() => {
    const onInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setInstallPrompt(null);
    window.addEventListener("beforeinstallprompt", onInstall);
    window.addEventListener("appinstalled", onInstalled);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").then((registration) => {
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              setUpdateReady(true);
            }
          });
        });
      }).catch(() => {});
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const changeLanguage = (next: Locale) => {
    setLocale(next);
    if (user) {
      fetch("/api/auth/language", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: next }),
      }).catch(() => {});
    }
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.replace("/");
  };

  const installDesktop = useCallback(async () => {
    if (!installPrompt) {
      setInstallHint(t("installDesktopHint"));
      return;
    }
    setInstallHint("");
    await installPrompt.prompt();
    setInstallPrompt(null);
  }, [installPrompt, t]);

  const installState = useMemo(
    () => ({ promptDesktopInstall: installDesktop, installHint }),
    [installDesktop, installHint],
  );

  const deleteAccount = async () => {
    if (deleteBusy) return;
    setDeleteBusy(true);
    try {
      const res = await fetch("/api/auth/delete", { method: "POST", credentials: "same-origin" });
      if (!res.ok) throw new Error("delete failed");
      router.replace("/login");
    } catch {
      setDeleteBusy(false);
    }
  };

  return (
    <DownloadStatusProvider
      initial={{ downloads: user?.downloads ?? 0, downloadLimit: user?.downloadLimit ?? null }}
    >
    <InstallProvider value={installState}>
    <div className={`min-h-dvh ${isHome ? "relative" : ""}`}>
      {isHome && <BrandBackdrop />}
      <IdleLogout />
      <LoginDialog />
      <header className={isHome ? "relative bg-transparent" : "bg-paper"}>
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-2 py-2">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => router.push("/")} aria-label={t("home")} title={t("home")} className="rounded-md border border-line p-1.5 text-primary">
              <IconHome width={16} height={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => router.push("/")} className="text-start">
              <span className="block text-base font-bold leading-tight text-ink">{t("appName")}</span>
              {!isHome && (
                <span className="block text-[11px] leading-tight text-soft">{t("appTagline")}</span>
              )}
            </button>
            <LanguageSwitcher compact onLocalChange={changeLanguage} />
            {!user && <AdminLink compact />}
          </div>
          <div className="flex flex-nowrap items-center justify-end gap-1">
            {user && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((v) => !v)}
                  aria-label={t("notifications")}
                  className="relative inline-flex items-center rounded-md border border-line px-2 py-1.5 text-xs text-ink"
                >
                  <IconMail width={13} height={13} aria-hidden="true" />
                  {notifications.some((n) => !n.read) && (
                    <span className="absolute -end-1 -top-1 rounded-full bg-danger px-1 text-[9px] font-bold text-white">
                      {notifications.filter((n) => !n.read).length}
                    </span>
                  )}
                </button>
                {notificationsOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="notifications-list-title">
                    <div className="w-full max-w-sm rounded-lg border border-line bg-white p-4 shadow-xl">
                      <div className="flex items-center justify-between gap-2">
                        <span id="notifications-list-title" className="text-sm font-semibold text-ink">{t("notifications")}</span>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={closeNotificationsList} className="text-xs font-medium text-primary hover:underline">
                            {t("markAllRead")}
                          </button>
                          <button
                            type="button"
                            onClick={closeNotificationsList}
                            aria-label={t("close")}
                            className="rounded-md p-1 text-soft hover:bg-paper hover:text-ink"
                          >
                            <IconX width={14} height={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 max-h-72 space-y-2 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <p className="text-xs text-soft">{t("noNotifications")}</p>
                        ) : notifications.map((item) => (
                          <div key={item.id} className={`flex items-start justify-between gap-2 rounded-md border p-2 text-xs ${item.read ? "border-line text-soft" : "border-primary bg-primary-soft text-ink"}`}>
                            <span className="min-w-0">{item.message}</span>
                            <button
                              type="button"
                              onClick={() => void markNotificationsRead(item.id)}
                              aria-label={t("close")}
                              className="shrink-0 rounded-md p-1 text-soft hover:bg-paper hover:text-ink"
                            >
                              <IconX width={12} height={12} aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {user && (
              <button
                type="button"
                onClick={() => setDeleteOpen(true)}
                aria-label={t("deleteAccount")}
                className="inline-flex items-center gap-1 rounded-md border border-danger px-2 py-1.5 text-xs font-semibold text-danger"
              >
                <IconTrash width={13} height={13} aria-hidden="true" />
                <span className="hidden sm:inline">{t("deleteAccount")}</span>
              </button>
            )}
            {user && (
              <button
                type="button"
                onClick={() => setLogoutOpen(true)}
                aria-label={t("logout")}
                className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1.5 text-xs text-ink"
              >
                <IconLogout width={13} height={13} aria-hidden="true" />
                <span className="hidden sm:inline">{t("logout")}</span>
              </button>
            )}
          </div>
        </div>
      </header>
      {!isHome && (
        <div className="w-full bg-primary-soft px-2 py-2 text-center">
          <p className="text-xs font-semibold text-primary-deep">{t("install")}</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
            <Link href="/download" className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white">
              {t("installPhone")}
            </Link>
            <button
              type="button"
              onClick={() => void installDesktop()}
              className="rounded-md border border-primary px-3 py-1.5 text-xs font-semibold text-primary-deep"
            >
              {t("installDesktop")}
            </button>
          </div>
          {installHint && <p className="mt-1 text-[11px] text-soft">{installHint}</p>}
        </div>
      )}
      <main className={`w-full px-2 py-4 ${isHome ? "relative" : ""}`}>{children}</main>
      <footer className={`w-full px-2 pb-3 text-center text-xs text-soft ${isHome ? "relative" : ""}`} dir="auto">
        <div className="mb-1 flex flex-wrap items-center justify-center gap-2">
          <Link href="/download" className="hover:text-ink hover:underline">
            {t("androidApp")}
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/privacy" className="hover:text-ink hover:underline">
            {t("privacyPolicy")}
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/delete-account" className="hover:text-ink hover:underline">
            {t("deleteAccount")}
          </Link>
        </div>
        <div>{t("footerByline")}</div>
      </footer>
      {updateReady && (
        <div className="fixed inset-x-0 bottom-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-sm rounded-lg border border-line bg-white p-4 shadow-lg" role="status">
          <p className="text-sm font-semibold text-ink">{t("newVersionAvailable")}</p>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setUpdateReady(false)}
              className="rounded-md border border-line px-3 py-2 text-sm text-ink"
            >
              {t("adminDeleteCancel")}
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white"
            >
              {t("reload")}
            </button>
          </div>
        </div>
      )}
      {deleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-account-title">
          <div className="w-full max-w-sm rounded-lg border border-line bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="delete-account-title" className="text-lg font-bold text-ink">{t("deleteAccount")}</h2>
              <button
                type="button"
                onClick={() => setDeleteOpen(false)}
                disabled={deleteBusy}
                aria-label={t("close")}
                className="rounded-md p-1 text-soft hover:bg-paper hover:text-ink disabled:opacity-50"
              >
                <IconX width={14} height={14} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-sm leading-7 text-ink">{t("deleteAccountConfirm")}</p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteOpen(false)}
                disabled={deleteBusy}
                className="rounded-md border border-line px-3 py-2 text-sm text-ink disabled:opacity-50"
              >
                {t("adminDeleteCancel")}
              </button>
              <button
                type="button"
                onClick={() => void deleteAccount()}
                disabled={deleteBusy}
                className="rounded-md bg-danger px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {deleteBusy ? t("loading") : t("deleteAccount")}
              </button>
            </div>
          </div>
        </div>
      )}
      {logoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="logout-title">
          <div className="w-full max-w-xs rounded-lg border border-line bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="logout-title" className="text-base font-bold text-ink">{t("exitConfirm")}</h2>
              <button
                type="button"
                onClick={() => setLogoutOpen(false)}
                aria-label={t("close")}
                className="rounded-md p-1 text-soft hover:bg-paper hover:text-ink"
              >
                <IconX width={14} height={14} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setLogoutOpen(false)}
                className="rounded-md border border-line px-3 py-2 text-sm text-ink"
              >
                {t("adminDeleteCancel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutOpen(false);
                  void logout();
                }}
                className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white"
              >
                {t("logout")}
              </button>
            </div>
          </div>
        </div>
      )}
      {popupNotification && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4" role="alertdialog" aria-modal="true" aria-labelledby="notification-popup-title">
          <div className="w-full max-w-xs rounded-lg border border-line bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <h2 id="notification-popup-title" className="text-sm font-bold text-ink">{t("notifications")}</h2>
              <button
                type="button"
                onClick={closeNotificationPopup}
                aria-label={t("close")}
                className="rounded-md p-1 text-soft hover:bg-paper hover:text-ink"
              >
                <IconX width={14} height={14} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-7 text-ink">{popupNotification.message}</p>
            <button
              type="button"
              onClick={closeNotificationPopup}
              className="mt-4 w-full rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white"
            >
              {t("close")}
            </button>
          </div>
        </div>
      )}
    </div>
    </InstallProvider>
    </DownloadStatusProvider>
  );
}

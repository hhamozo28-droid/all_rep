"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import { useI18n } from "@/lib/i18n";
import { TRACK_KEYS, TRACK_META, normalizeTrack, trackFromCode } from "@/lib/specialtyTrack";

type Item = { code: string; name: string; track: string | null };

export default function SpecialtyTrackAdmin() {
  const { t } = useI18n();
  const [items, setItems] = useState<Item[] | null>(null);
  const [overrides, setOverrides] = useState<Record<string, string | null>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const [catalog, trackResponse] = await Promise.all([
        api<{ items: Item[] }>("/api/specialties"),
        api<{ overrides: Record<string, string | null> }>("/api/admin/specialties/track"),
      ]);
      setItems(catalog.items);
      setOverrides(trackResponse.overrides ?? {});
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function change(item: Item, value: string) {
    const code = item.code.trim().split(/\s+/)[0] || item.code;
    setBusy(code);
    setMessage("");
    try {
      if (value) {
        await api("/api/admin/specialties/track", {
          method: "POST",
          body: JSON.stringify({ code, track: value }),
        });
      } else {
        await api(`/api/admin/specialties/track?code=${encodeURIComponent(code)}`, {
          method: "DELETE",
        });
      }
      await load();
      setMessage(t("trackSaved"));
    } catch {
      setMessage(t("trackError"));
    } finally {
      setBusy(null);
    }
  }

  if (!items) return <p className="mt-2 text-sm text-soft">{t("loading")}</p>;

  return (
    <section className="rounded-lg border border-line bg-card p-4">
      <h2 className="font-semibold text-ink">{t("trackAdminTitle")}</h2>
      <p className="mt-1 text-sm text-soft">{t("trackAdminHint")}</p>
      {message && <p role="status" className="mt-2 text-sm text-primary">{message}</p>}
      <div className="mt-3 max-h-80 overflow-auto rounded-lg border border-line bg-white">
        <table className="w-full text-start text-xs">
          <thead className="sticky top-0 bg-paper text-soft">
            <tr>
              <th className="p-2 text-start">{t("trackCode")}</th>
              <th className="p-2 text-start">{t("specialties")}</th>
              <th className="p-2 text-start">{t("trackCurrent")}</th>
              <th className="p-2 text-start">{t("trackFilter")}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const code = item.code.trim().split(/\s+/)[0] || item.code;
              const effective =
                normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "default";
              const meta = TRACK_META[effective];
              const selected = Object.prototype.hasOwnProperty.call(overrides, code)
                ? (overrides[code] ?? "")
                : "";
              return (
                <tr key={item.code} className="border-t border-line">
                  <td className="p-2 font-mono" dir="ltr">{code}</td>
                  <td className="p-2">{item.name}</td>
                  <td className="p-2">
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: meta.hex }}
                    >
                      {t(meta.labelKey)}
                    </span>
                  </td>
                  <td className="p-2">
                    <select
                      value={selected}
                      disabled={busy === code}
                      onChange={(event) => void change(item, event.target.value)}
                      className="w-full rounded-md border border-line bg-white px-2 py-1 text-xs text-ink"
                    >
                      <option value="">{t("trackAuto")}</option>
                      {TRACK_KEYS.map((key) => (
                        <option key={key} value={key}>{t(TRACK_META[key].labelKey)}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

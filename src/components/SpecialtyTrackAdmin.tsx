"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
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
      <DataTable
        rows={items}
        rowKey={(item) => item.code}
        pageSize={50}
        maxHeight={400}
        minWidth={520}
        emptyLabel={t("tableEmpty")}
        columns={[
          {
            key: "code",
            header: t("trackCode"),
            className: "text-start font-mono",
            title: (item) => item.code.trim().split(/\s+/)[0] || item.code,
            cell: (item) => (
              <span className="block truncate" dir="ltr">
                {item.code.trim().split(/\s+/)[0] || item.code}
              </span>
            ),
          },
          {
            key: "name",
            header: t("specialties"),
            className: "text-start",
            title: (item) => item.name,
            cell: (item) => <span className="block truncate">{item.name}</span>,
          },
          {
            key: "current",
            header: t("trackCurrent"),
            className: "text-start",
            cell: (item) => {
              const code = item.code.trim().split(/\s+/)[0] || item.code;
              const effective = normalizeTrack(item.track) ?? trackFromCode(item.code) ?? "pe";
              const meta = TRACK_META[effective];
              return (
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: meta.hex }}
                  title={code}
                >
                  {t(meta.labelKey)}
                </span>
              );
            },
          },
          {
            key: "filter",
            header: t("trackFilter"),
            className: "text-start",
            cell: (item) => {
              const code = item.code.trim().split(/\s+/)[0] || item.code;
              const selected = Object.prototype.hasOwnProperty.call(overrides, code)
                ? (overrides[code] ?? "")
                : "";
              return (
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
              );
            },
          },
        ]}
      />
    </section>
  );
}

"use client";

import { useI18n } from "@/lib/i18n";

type ContactItem = {
  key: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
};

export default function ContactTab() {
  const { t } = useI18n();
  const items: ContactItem[] = [
    {
      key: "phone",
      label: t("contactPhone"),
      value: "0775698917",
      href: "tel:0775698917",
      external: false,
    },
    {
      key: "facebook-page",
      label: t("contactFacebookPage"),
      value: "https://www.facebook.com/profile.php?id=61594751818530",
      href: "https://www.facebook.com/profile.php?id=61594751818530",
      external: true,
    },
    {
      key: "facebook-personal",
      label: t("contactFacebookPersonal"),
      value: "https://www.facebook.com/hamozo.mizou/",
      href: "https://www.facebook.com/hamozo.mizou/",
      external: true,
    },
    {
      key: "telegram",
      label: t("contactTelegram"),
      value: "https://t.me/dorosirnfc",
      href: "https://t.me/dorosirnfc",
      external: true,
    },
  ];

  return (
    <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-ink">{t("contactTab")}</h2>
      <p className="mt-1 text-sm text-soft">{t("contactIntro")}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <a
            key={item.key}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="group flex flex-col gap-1 rounded-xl border border-line bg-paper p-4 transition-colors hover:border-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="text-xs font-semibold text-soft">{item.label}</span>
            <span dir="ltr" className="break-all text-start text-sm font-bold text-primary-deep group-hover:underline">
              {item.value}
            </span>
            <span className="text-[11px] font-semibold text-primary">
              {t("contactOpen")} {item.external ? "↗" : "✆"}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

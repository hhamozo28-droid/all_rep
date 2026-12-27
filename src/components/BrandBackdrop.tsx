"use client";

import { useI18n } from "@/lib/i18n";

/** Full-bleed brand backdrop used by the login and home screens. */
export function BrandBackdrop({ src }: { src?: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {src ? (
        <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(52% 56% at 50% 40%, rgba(255,255,255,0.95), rgba(255,255,255,0) 74%), linear-gradient(125deg, #cfe9f4 0%, #9bd4e2 24%, #63b4cc 50%, #7cc9b1 72%, #f4c79a 100%)",
          }}
        />
      )}
      {/* Light veil so text on top keeps WCAG contrast over the image. */}
      {src && (
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.62))" }}
        />
      )}
      <span className="absolute -left-20 -top-28 h-80 w-80 rounded-full bg-[#8fd3c8] opacity-40" />
      <span className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-[#f7c89a] opacity-40" />
      <span className="absolute right-[6%] top-1/4 h-52 w-52 rounded-full bg-[#9fc9ef] opacity-25" />
      <span className="absolute -bottom-10 left-[8%] h-44 w-44 rounded-full bg-[#bfe3d3] opacity-30" />
      <span
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(rgba(15,63,92,0.12) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
    </div>
  );
}

/** Recreated "دروسي" brand mark (book + graduation cap + wordmark). */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const w = compact ? 96 : 128;
  const h = compact ? 64 : 84;
  return (
    <div className="text-center text-[#123c5b]">
      <svg className="mx-auto block" width={w} height={h} viewBox="0 0 120 80" aria-hidden="true">
        <path
          d="M60 66 C 45 58, 28 58, 14 62 L 14 26 C 28 22, 45 22, 60 30 C 75 22, 92 22, 106 26 L 106 62 C 92 58, 75 58, 60 66 Z"
          fill="#fff"
          stroke="#123c5b"
          strokeWidth="3"
        />
        <path d="M60 30 L 60 66" stroke="#123c5b" strokeWidth="3" />
        <path d="M60 6 L 94 20 L 60 34 L 26 20 Z" fill="#123c5b" />
        <path d="M60 34 L 60 44" stroke="#123c5b" strokeWidth="3" />
        <circle cx="60" cy="47" r="3" fill="#e98b2a" />
      </svg>
      <p
        className={`font-arabic-display font-black leading-none tracking-tight ${compact ? "text-3xl" : "text-5xl"}`}
      >
        دروسي<span className="text-[#e98b2a]">.</span>
      </p>
      <p className={`font-bold text-[#1d4d6b] ${compact ? "mt-1 text-xs" : "mt-[38px] text-sm"}`}>{t("brandTagline")}</p>
    </div>
  );
}

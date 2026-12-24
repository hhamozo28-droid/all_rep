import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { eq } from "drizzle-orm";
import localFont from "next/font/local";
import { db } from "@/db";
import { meta } from "@/db/schema";
import { I18nProvider } from "@/lib/i18n";

const amiriArabic = localFont({
  src: "../fonts/Amiri-Regular.ttf",
  weight: "400",
  display: "swap",
  variable: "--font-arabic",
});

const amiriArabicBold = localFont({
  src: "../fonts/Amiri-Bold.ttf",
  weight: "700",
  display: "swap",
  variable: "--font-arabic-bold",
});

const constani = localFont({
  src: "../fonts/Constani.ttf",
  display: "swap",
  variable: "--font-constani",
});

import { THEMES, FONT_STYLES } from "@/lib/appSettings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "منصة دروسي",
  description:
    "التخصصات والدليل البيداغوجي للمتربص — منصة دروسي، تطبيق يمكن تثبيته على هاتفك",
  applicationName: "منصة دروسي",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "منصة دروسي",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e6f5c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Admin display settings live in the meta table. The DB may be
  // unreachable (e.g. Neon over quota), so fall back to defaults
  // instead of failing the render for every page.
  let dataTheme = "default";
  let dataFontStyle = "default";
  try {
    const themeRow = await db.select().from(meta).where(eq(meta.key, "theme")).limit(1);
    if (themeRow[0] && (THEMES as readonly string[]).includes(themeRow[0]?.value)) dataTheme = themeRow[0].value;
    const fontRow = await db.select().from(meta).where(eq(meta.key, "fontStyle")).limit(1);
    if (fontRow[0] && (FONT_STYLES as readonly string[]).includes(fontRow[0]?.value)) dataFontStyle = fontRow[0].value;
  } catch {
    // DB unavailable; use defaults.
  }
  return (
    <html lang="ar" dir="rtl" data-theme={dataTheme} data-font-style={dataFontStyle} data-app-only={process.env.APP_ONLY_DOWNLOADS === "1" ? "1" : "0"} className={`${amiriArabic.variable} ${amiriArabicBold.variable} ${constani.variable}`}>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}

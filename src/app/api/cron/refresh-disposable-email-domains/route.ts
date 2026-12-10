import { NextResponse } from "next/server";
import { refreshDisposableEmailDomains } from "@/lib/emailVerification";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 30;

/** Weekly Vercel Cron (Authorization: Bearer <CRON_SECRET>). */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const domains = await refreshDisposableEmailDomains();
    return NextResponse.json({ ok: true, domains });
  } catch {
    return NextResponse.json({ error: "refresh-failed" }, { status: 502 });
  }
}

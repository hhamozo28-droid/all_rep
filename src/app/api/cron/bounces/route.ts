import { NextResponse } from "next/server";
import { scanBounces } from "@/lib/emailBounces";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Called by Vercel Cron (Authorization: Bearer <CRON_SECRET>). */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await scanBounces();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { error: "internal", message: error instanceof Error ? error.message.slice(0, 200) : "unknown" },
      { status: 500 },
    );
  }
}

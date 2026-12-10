import { NextResponse } from "next/server";
import { getSessionState } from "@/lib/auth";
import { markNotificationsRead } from "@/lib/notifications";
import { storageHeaders } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const s = await getSessionState();
  if (s.status !== "ok") {
    return NextResponse.json({ ok: false }, { status: 401, headers: storageHeaders });
  }
  // Optional { id } deletes only that notification from this account;
  // no body (or empty body) deletes all visible notifications.
  const body = (await request.json().catch(() => null)) as { id?: unknown } | null;
  const id = typeof body?.id === "string" && body.id.trim() ? body.id.trim() : undefined;
  await markNotificationsRead(s.user.id, id);
  return NextResponse.json({ ok: true }, { headers: storageHeaders });
}

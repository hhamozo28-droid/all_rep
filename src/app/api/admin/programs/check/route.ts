import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAuthorizedAdmin } from "@/lib/admin-auth";
import { adminResponseHeaders, rejectCrossOriginWrite } from "@/lib/admin-http";
import {
  listProgramsByCodes,
  normalizeProgramKind,
  toProgramConflict,
  type ProgramConflict,
} from "@/lib/trainingPrograms";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type CheckItem = { code?: string; kind?: string };

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: adminResponseHeaders });

/**
 * Returns the already-stored programs that would collide with an upload:
 * `sameKind` are real duplicates, `otherKinds` share the code but are a
 * different document (pe vs peapp) and are only informational.
 */
export async function POST(request: Request) {
  const forbidden = rejectCrossOriginWrite(request);
  if (forbidden) return forbidden;
  if (!isAuthorizedAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return fail("unauthorized", 401);
  }

  const body = (await request.json().catch(() => null)) as { items?: CheckItem[] } | null;
  const items = Array.isArray(body?.items) ? body.items.slice(0, 200) : [];
  const requests = items
    .map((item) => ({
      code: String(item?.code ?? "").trim().toUpperCase(),
      kind: normalizeProgramKind(String(item?.kind ?? "")),
    }))
    .filter((item) => item.code.length > 0);
  if (requests.length === 0) {
    return NextResponse.json({ ok: true, items: [] }, { headers: adminResponseHeaders });
  }

  try {
    const rows = await listProgramsByCodes(requests.map((item) => item.code));
    const groups = requests.map((item) => {
      const matching = rows.filter(
        (row) => row.code.trim().toUpperCase() === item.code,
      );
      const sameKind: ProgramConflict[] = matching
        .filter((row) => normalizeProgramKind(row.kind) === item.kind)
        .map(toProgramConflict);
      const otherKinds: ProgramConflict[] = matching
        .filter((row) => normalizeProgramKind(row.kind) !== item.kind)
        .map(toProgramConflict);
      return { code: item.code, kind: item.kind, sameKind, otherKinds };
    });
    return NextResponse.json({ ok: true, items: groups }, { headers: adminResponseHeaders });
  } catch (error) {
    console.error("program duplicate check failed", error);
    return fail("internal", 500);
  }
}

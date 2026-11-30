import { sql } from "drizzle-orm";
import { db } from "@/db";

let pending: Promise<void> | null = null;

/**
 * Self-healing DDL for specialty categories. The overrides table lives
 * outside `specialties` because `replaceCatalog` deletes that table's rows
 * on every generation; manual edits must survive regeneration.
 */
export function ensureSpecialtyTrack(): Promise<void> {
  if (!pending) {
    pending = (async () => {
      await db.execute(sql`ALTER TABLE specialties ADD COLUMN IF NOT EXISTS track text`);
      await db.execute(
        sql`CREATE TABLE IF NOT EXISTS specialty_track_overrides (
          code text PRIMARY KEY,
          track text,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`,
      );
    })().catch((error) => {
      pending = null;
      throw error;
    });
  }
  return pending;
}

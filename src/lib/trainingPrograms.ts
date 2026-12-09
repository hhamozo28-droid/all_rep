import { sql } from "drizzle-orm";
import { db } from "@/db";

/** Archive.org item that hosts training programs (created on first upload). */
export const PROGRAMS_ARCHIVE_ITEM =
  process.env.ARCHIVE_COMPETENCIES_ITEM || "dordoc-competencies";

export async function ensureTrainingProgramsTable(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS training_programs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      code text NOT NULL,
      title text NOT NULL,
      kind text NOT NULL DEFAULT 'pe',
      file_name text NOT NULL,
      archive_path text NOT NULL,
      archive_url text NOT NULL,
      size integer NOT NULL DEFAULT 0,
      uploaded_at timestamptz NOT NULL DEFAULT now()
    )
  `);
}

export type TrainingProgramRow = {
  id: string;
  code: string;
  title: string;
  kind: string;
  file_name: string;
  archive_url: string;
  size: number;
  uploaded_at: string;
};

export function programKindFromText(value: string): "pe" | "peapp" {
  return /peapp/i.test(value) ? "peapp" : "pe";
}

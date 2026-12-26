/**
 * Schema used by the local fallback database (embedded PGlite/PostgreSQL).
 *
 * The production database is managed by drizzle-kit (`src/db/schema.ts`), but
 * several tables are also self-healed at runtime with `CREATE TABLE IF NOT
 * EXISTS`. The local database must have the full schema before the first
 * request so any remote query can be replayed against it without failing on a
 * missing relation. Keep this file in sync with schema.ts and the runtime
 * `ensure*` helpers.
 */

/** Tables whose row changes are replicated to the remote DB after reconnect. */
export const SYNC_TABLES: Record<string, { pk: string[] }> = {
  profiles: { pk: ["id"] },
  specialties: { pk: ["id"] },
  specialty_track_overrides: { pk: ["code"] },
  guides: { pk: ["id"] },
  lesson_files: { pk: ["id"] },
  notifications: { pk: ["id"] },
  notification_reads: { pk: ["user_id", "notification_id"] },
  deleted_accounts: { pk: ["email"] },
  hosted_files: { pk: ["id"] },
  user_sessions: { pk: ["user_id"] },
  specialty_downloads: { pk: ["user_id", "specialty_id"] },
  meta: { pk: ["key"] },
  training_programs: { pk: ["id"] },
};

/** Tables that stay local-only (upload staging, short-lived grants, sync bookkeeping). */
export const LOCAL_ONLY_TABLES = [
  "guide_upload_chunks",
  "lesson_upload_chunks",
  "program_upload_chunks",
  "download_grants",
  "_local_sync_outbox",
  "_local_uploads",
] as const;

/**
 * Idempotent DDL for every application table. Applied both to the local
 * database on initialization and to the remote database right before a sync
 * (so a fresh local copy never references a column the remote lacks).
 */
export const APP_TABLE_DDL: string[] = [
  `CREATE TABLE IF NOT EXISTS profiles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email text NOT NULL UNIQUE,
    password_hash text NOT NULL,
    plain_password text,
    language text NOT NULL DEFAULT 'ar',
    blocked boolean NOT NULL DEFAULT false,
    downloads integer NOT NULL DEFAULT 0,
    download_limit integer,
    welcome_shown boolean NOT NULL DEFAULT false,
    email_check jsonb,
    approved boolean NOT NULL DEFAULT true,
    deleted_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS welcome_shown boolean NOT NULL DEFAULT false`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email_check jsonb`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS approved boolean NOT NULL DEFAULT true`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS deleted_at timestamptz`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS plain_password text`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS download_limit integer`,

  `CREATE TABLE IF NOT EXISTS specialties (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    idx integer NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    content_type text,
    modules integer NOT NULL DEFAULT 0,
    lessons integer NOT NULL DEFAULT 0,
    files_count integer NOT NULL DEFAULT 0,
    size_mb numeric(12, 2) NOT NULL DEFAULT '0',
    links jsonb NOT NULL DEFAULT '[]'::jsonb,
    other_links jsonb NOT NULL DEFAULT '[]'::jsonb,
    track text,
    version integer NOT NULL DEFAULT 1,
    published_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS specialties_code_idx ON specialties (code)`,
  `ALTER TABLE specialties ADD COLUMN IF NOT EXISTS track text`,
  `ALTER TABLE specialties ADD COLUMN IF NOT EXISTS other_links jsonb NOT NULL DEFAULT '[]'::jsonb`,

  `CREATE TABLE IF NOT EXISTS specialty_track_overrides (
    code text PRIMARY KEY,
    track text,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,

  `CREATE TABLE IF NOT EXISTS guides (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    path text NOT NULL UNIQUE,
    sha text NOT NULL,
    size integer NOT NULL,
    title text NOT NULL,
    file_name text NOT NULL,
    downloads integer NOT NULL DEFAULT 0,
    uploaded_at timestamptz NOT NULL DEFAULT now()
  )`,

  `CREATE TABLE IF NOT EXISTS guide_upload_chunks (
    session_id text NOT NULL,
    part_index integer NOT NULL,
    data text NOT NULL,
    uploaded_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (session_id, part_index)
  )`,

  `CREATE TABLE IF NOT EXISTS lesson_files (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    specialty_code text NOT NULL,
    title text NOT NULL,
    file_name text NOT NULL,
    mime_type text NOT NULL,
    size integer NOT NULL,
    path text NOT NULL UNIQUE,
    sha text NOT NULL,
    downloads integer NOT NULL DEFAULT 0,
    uploaded_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS lesson_files_code_idx ON lesson_files (specialty_code)`,

  `CREATE TABLE IF NOT EXISTS lesson_upload_chunks (
    session_id text NOT NULL,
    part_index integer NOT NULL,
    data text NOT NULL,
    uploaded_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (session_id, part_index)
  )`,

  `CREATE TABLE IF NOT EXISTS notifications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    message text NOT NULL,
    user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `ALTER TABLE notifications ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES profiles(id) ON DELETE CASCADE`,

  `CREATE TABLE IF NOT EXISTS notification_reads (
    user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    notification_id uuid NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
    read_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, notification_id)
  )`,

  `CREATE TABLE IF NOT EXISTS deleted_accounts (
    email text PRIMARY KEY,
    deleted_at timestamptz NOT NULL DEFAULT now()
  )`,

  `CREATE TABLE IF NOT EXISTS hosted_files (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    kind text NOT NULL,
    item_id uuid NOT NULL,
    link_index integer,
    object_key text NOT NULL UNIQUE,
    size_bytes bigint,
    mime_type text,
    sha256 text,
    file_name text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS hosted_files_item_idx
    ON hosted_files (kind, item_id, coalesce(link_index, -1))`,

  `CREATE TABLE IF NOT EXISTS download_grants (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    token_hash text NOT NULL UNIQUE,
    user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    session_hash text,
    kind text NOT NULL,
    item_id uuid NOT NULL,
    link_index integer,
    mode text NOT NULL DEFAULT 'open',
    expires_at timestamptz NOT NULL,
    used_at timestamptz,
    refunded_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS download_grants_user_idx ON download_grants (user_id)`,
  `CREATE INDEX IF NOT EXISTS download_grants_expires_idx ON download_grants (expires_at)`,

  `CREATE TABLE IF NOT EXISTS user_sessions (
    user_id uuid PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    token text NOT NULL,
    device_id text,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS user_sessions_token_idx ON user_sessions (token)`,

  `CREATE TABLE IF NOT EXISTS specialty_downloads (
    user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    specialty_id uuid NOT NULL REFERENCES specialties(id) ON DELETE CASCADE,
    downloads integer NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, specialty_id)
  )`,

  `CREATE TABLE IF NOT EXISTS meta (
    key text PRIMARY KEY,
    value text NOT NULL
  )`,

  `CREATE TABLE IF NOT EXISTS training_programs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text NOT NULL,
    title text NOT NULL,
    kind text NOT NULL DEFAULT 'pe',
    file_name text NOT NULL,
    archive_path text NOT NULL,
    archive_url text NOT NULL,
    size integer NOT NULL DEFAULT 0,
    uploaded_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS training_programs_code_idx ON training_programs (code)`,

  `CREATE TABLE IF NOT EXISTS program_upload_chunks (
    session_id text NOT NULL,
    part_index integer NOT NULL,
    data text NOT NULL,
    uploaded_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (session_id, part_index)
  )`,
];

/** Extra local-only tables (change capture + deferred upload queue). */
export const LOCAL_ONLY_DDL: string[] = [
  `CREATE TABLE IF NOT EXISTS _local_sync_outbox (
    seq bigserial PRIMARY KEY,
    table_name text NOT NULL,
    op text NOT NULL,
    row_data jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS _local_uploads (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    kind text NOT NULL,
    item_id text NOT NULL,
    rel_path text NOT NULL,
    file_name text NOT NULL,
    mime_type text NOT NULL,
    size integer NOT NULL DEFAULT 0,
    sha text,
    status text NOT NULL DEFAULT 'pending',
    attempts integer NOT NULL DEFAULT 0,
    last_error text,
    created_at timestamptz NOT NULL DEFAULT now(),
    uploaded_at timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS _local_uploads_item_idx ON _local_uploads (kind, item_id)`,
  `CREATE INDEX IF NOT EXISTS _local_uploads_status_idx ON _local_uploads (status)`,
  `CREATE OR REPLACE FUNCTION _local_sync_capture() RETURNS trigger
   LANGUAGE plpgsql AS $$
   BEGIN
     IF (TG_OP = 'DELETE') THEN
       INSERT INTO _local_sync_outbox (table_name, op, row_data)
       VALUES (TG_TABLE_NAME, 'DELETE', to_jsonb(OLD));
       RETURN OLD;
     END IF;
     INSERT INTO _local_sync_outbox (table_name, op, row_data)
     VALUES (TG_TABLE_NAME, TG_OP, to_jsonb(NEW));
     RETURN NEW;
   END;
   $$`,
];

export const LOCAL_TRIGGER_DDL: string[] = Object.keys(SYNC_TABLES).flatMap((table) => [
  `DROP TRIGGER IF EXISTS _local_sync_capture_trg ON "${table}"`,
  `CREATE TRIGGER _local_sync_capture_trg AFTER INSERT OR UPDATE OR DELETE ON "${table}" FOR EACH ROW EXECUTE FUNCTION _local_sync_capture()`,
]);

export const LOCAL_SCHEMA_DDL: string[] = [
  ...APP_TABLE_DDL,
  ...LOCAL_ONLY_DDL,
  ...LOCAL_TRIGGER_DDL,
];

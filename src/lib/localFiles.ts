import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * Filesystem helpers for the offline/local fallback mode.
 *
 * While the original (remote) database is unreachable, uploaded files are
 * stored under a local directory and queued in the local database. Once the
 * remote database is reachable again they are uploaded to the configured
 * remote storage (S3 / GitHub / Archive.org) by the sync worker.
 */

// Turbopack treats dynamic filesystem access as tracing the whole project.
// The local fallback directory is resolved at runtime (and is unused on Vercel),
// so opt these calls out of static whole-project tracing.
function resolveFromCwd(value: string): string {
  return path.isAbsolute(value) ? value : path.resolve(/*turbopackIgnore: true*/ process.cwd(), value);
}

export function localDataDir(): string {
  const configured = process.env.LOCAL_DATA_DIR?.trim();
  return resolveFromCwd(configured || ".local-data");
}

export function localDbDir(): string {
  const configured = process.env.LOCAL_DB_DIR?.trim();
  return configured ? resolveFromCwd(configured) : path.join(localDataDir(), "pglite");
}

export function localFilesDir(): string {
  const configured = process.env.LOCAL_FILES_DIR?.trim();
  return configured ? resolveFromCwd(configured) : path.join(localDataDir(), "files");
}

/** Resolve a relative object key safely below the local files directory. */
export function localFilePath(relPath: string): string | null {
  const clean = String(relPath ?? "").replace(/\\/g, "/").replace(/^\/+/, "");
  if (!clean || clean.split("/").some((part) => part === ".." || part === ".")) return null;
  const root = localFilesDir();
  const full = path.resolve(root, clean);
  const relative = path.relative(root, full);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return full;
}

export function countLocalFileSize(relPath: string): number | null {
  const full = localFilePath(relPath);
  if (!full || !existsSync(/*turbopackIgnore: true*/ full)) return null;
  try {
    return statSync(/*turbopackIgnore: true*/ full).size;
  } catch {
    return null;
  }
}

export function saveLocalFile(relPath: string, buffer: Buffer): string {
  const full = localFilePath(relPath);
  if (!full) throw new Error("bad-local-path");
  mkdirSync(/*turbopackIgnore: true*/ path.dirname(full), { recursive: true });
  writeFileSync(/*turbopackIgnore: true*/ full, buffer);
  return full;
}

export function readLocalFile(relPath: string): Buffer | null {
  const full = localFilePath(relPath);
  if (!full || !existsSync(/*turbopackIgnore: true*/ full)) return null;
  try {
    return readFileSync(/*turbopackIgnore: true*/ full);
  } catch {
    return null;
  }
}

export function deleteLocalFile(relPath: string): void {
  const full = localFilePath(relPath);
  if (!full) return;
  try {
    rmSync(/*turbopackIgnore: true*/ full, { force: true });
  } catch {
    // Best effort only.
  }
}

export function localFileSha256(buffer: Buffer): string {
  return createHash("sha256").update(buffer).digest("hex");
}

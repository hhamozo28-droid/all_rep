/**
 * Uploads every locally generated lesson file to Google Drive.
 * - Creates the folder tree under GOOGLE_DRIVE_ROOT_FOLDER_ID.
 * - Skips files already present with the same MD5.
 * - Verifies the MD5 returned by Drive after each upload.
 * - Updates deliverables/drive-upload-manifest.json as it goes.
 *
 * Usage: node scripts/drive-upload.cjs [--dry-run] [--limit N] [--only <folderPrefix>]
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env.local");
const MANIFEST = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const API = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";

function readEnv() {
  const map = {};
  for (const line of fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) map[m[1]] = m[2];
  }
  return map;
}

const env = readEnv();
const CLIENT_ID = env.GOOGLE_DRIVE_CLIENT_ID;
const CLIENT_SECRET = env.GOOGLE_DRIVE_CLIENT_SECRET;
const REFRESH_TOKEN = env.GOOGLE_DRIVE_REFRESH_TOKEN;
const ROOT_FOLDER = env.GOOGLE_DRIVE_ROOT_FOLDER_ID;
if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN || !ROOT_FOLDER) {
  console.error("Missing GOOGLE_DRIVE_* variables in .env.local");
  process.exit(1);
}

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const LIMIT = args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity;
const ONLY = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;

let accessToken = null;
let tokenExpiry = 0;

async function getToken() {
  if (accessToken && Date.now() < tokenExpiry - 60_000) return accessToken;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`token refresh failed ${res.status}: ${JSON.stringify(json).slice(0, 300)}`);
  accessToken = json.access_token;
  tokenExpiry = Date.now() + (json.expires_in || 3600) * 1000;
  return accessToken;
}

async function api(url, options = {}, attempt = 0) {
  const token = await getToken();
  const res = await fetch(url, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...(options.headers || {}) },
  });
  if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 6) {
    const text = await res.clone().text();
    const retryable = res.status === 429 || res.status >= 500 || /rateLimitExceeded|userRateLimitExceeded|quotaExceeded|backendError/.test(text);
    if (retryable) {
      const wait = Math.min(60000, 1500 * 2 ** attempt);
      console.log(`  retry ${res.status} in ${wait}ms`);
      await new Promise((r) => setTimeout(r, wait));
      return api(url, options, attempt + 1);
    }
    throw new Error(`API ${res.status}: ${text.slice(0, 300)}`);
  }
  return res;
}

const folderCache = new Map();

async function ensureFolder(name, parentId) {
  const key = `${parentId}/${name}`;
  if (folderCache.has(key)) return folderCache.get(key);
  const q = `name = '${name.replace(/'/g, "\\'")}' and '${parentId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  const listRes = await api(`${API}/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=10`);
  const list = await listRes.json();
  if (list.files && list.files.length) {
    folderCache.set(key, list.files[0].id);
    return list.files[0].id;
  }
  if (DRY) {
    console.log(`  [dry] would create folder ${name}`);
    folderCache.set(key, "DRY");
    return "DRY";
  }
  const createRes = await api(`${API}/files?fields=id,name`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, mimeType: "application/vnd.google-apps.folder", parents: [parentId] }),
  });
  const created = await createRes.json();
  folderCache.set(key, created.id);
  console.log(`  created folder ${name}`);
  return created.id;
}

async function findFile(name, parentId) {
  const q = `name = '${name.replace(/'/g, "\\'")}' and '${parentId}' in parents and trashed = false`;
  const res = await api(`${API}/files?q=${encodeURIComponent(q)}&fields=files(id,name,md5Checksum,size)&pageSize=10`);
  const json = await res.json();
  return (json.files || [])[0] || null;
}

async function uploadFile(entry, parentId) {
  const abs = path.join(ROOT, entry.sourcePath);
  const stat = fs.statSync(abs);
  const meta = { name: entry.fileName, parents: [parentId] };
  const startRes = await api(`${UPLOAD}/files?uploadType=resumable&fields=id,name,md5Checksum,webViewLink`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
      "X-Upload-Content-Type": "application/pdf",
      "X-Upload-Content-Length": String(stat.size),
    },
    body: JSON.stringify(meta),
  });
  const location = startRes.headers.get("location");
  if (!location) throw new Error("no resumable upload location");
  const token = await getToken();
  const putRes = await fetch(location, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/pdf", "Content-Length": String(stat.size) },
    body: fs.readFileSync(abs),
  });
  if (!putRes.ok) {
    const text = await putRes.text();
    throw new Error(`upload ${putRes.status}: ${text.slice(0, 300)}`);
  }
  return putRes.json();
}

(async () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  let entries = manifest.entries;
  if (ONLY) entries = entries.filter((e) => (e.driveFolder || "").startsWith(ONLY));
  entries = entries.slice(0, LIMIT === Infinity ? entries.length : LIMIT);

  let done = 0, skipped = 0, failed = 0, createdFolders = 0;
  const total = entries.length;
  const folderRootId = ROOT_FOLDER;

  for (const entry of entries) {
    const parts = (entry.driveFolder || "").split("/").filter(Boolean);
    let parentId = folderRootId;
    for (const part of parts) {
      const before = folderCache.size;
      parentId = await ensureFolder(part, parentId);
      if (folderCache.size > before) createdFolders++;
    }
    try {
      const existing = DRY ? null : await findFile(entry.fileName, parentId);
      if (existing && existing.md5Checksum === entry.localMd5) {
        entry.status = "skipped-match";
        entry.driveFileId = existing.id;
        entry.driveMd5 = existing.md5Checksum;
        skipped++;
      } else if (DRY) {
        entry.status = "would-upload";
        done++;
      } else {
        const uploaded = await uploadFile(entry, parentId);
        entry.driveFileId = uploaded.id;
        entry.driveMd5 = uploaded.md5Checksum || null;
        entry.webViewLink = uploaded.webViewLink || null;
        if (uploaded.md5Checksum && uploaded.md5Checksum !== entry.localMd5) {
          entry.status = "failed-md5";
          failed++;
          console.error(`  MD5 MISMATCH ${entry.sourcePath}`);
        } else {
          entry.status = "uploaded";
          done++;
        }
      }
    } catch (e) {
      entry.status = "failed";
      entry.error = e.message.slice(0, 300);
      failed++;
      console.error(`  FAILED ${entry.sourcePath}: ${e.message.slice(0, 200)}`);
    }
    if ((done + skipped + failed) % 10 === 0) {
      fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1), "utf8");
      console.log(`[${done + skipped + failed}/${total}] uploaded=${done} skipped=${skipped} failed=${failed}`);
    }
  }
  manifest.lastUploadAt = new Date().toISOString();
  manifest.uploadSummary = { total, uploaded: done, skipped, failed, createdFolders };
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1), "utf8");
  console.log(`DONE total=${total} uploaded=${done} skipped=${skipped} failed=${failed}`);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});

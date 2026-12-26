/**
 * Reparents already-uploaded files from the flat public-lessons folder
 * to their per-specialty folders, using deliverables/.uploaded-map.json.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env.local");
const MANIFEST = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const MAP = path.join(ROOT, "deliverables", ".uploaded-map.json");
const API = "https://www.googleapis.com/drive/v3";

function readEnv() {
  const map = {};
  for (const line of fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) map[m[1]] = m[2];
  }
  return map;
}
const env = readEnv();
let accessToken = null;
let tokenExpiry = 0;
async function getToken() {
  if (accessToken && Date.now() < tokenExpiry - 60000) return accessToken;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.GOOGLE_DRIVE_CLIENT_ID,
      client_secret: env.GOOGLE_DRIVE_CLIENT_SECRET,
      refresh_token: env.GOOGLE_DRIVE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error("token refresh failed " + res.status);
  accessToken = json.access_token;
  tokenExpiry = Date.now() + (json.expires_in || 3600) * 1000;
  return accessToken;
}
async function api(url, options = {}, attempt = 0) {
  const token = await getToken();
  const res = await fetch(url, { ...options, headers: { Authorization: `Bearer ${token}`, ...(options.headers || {}) } });
  if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 6) {
    const text = await res.clone().text();
    const retryable = res.status === 429 || res.status >= 500 || /rateLimitExceeded|userRateLimitExceeded|backendError/.test(text);
    if (retryable) {
      await new Promise((r) => setTimeout(r, Math.min(60000, 1500 * 2 ** attempt)));
      return api(url, options, attempt + 1);
    }
    throw new Error(`API ${res.status}: ${text.slice(0, 200)}`);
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
  const createRes = await api(`${API}/files?fields=id,name`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, mimeType: "application/vnd.google-apps.folder", parents: [parentId] }),
  });
  const created = await createRes.json();
  folderCache.set(key, created.id);
  return created.id;
}

(async () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const map = JSON.parse(fs.readFileSync(MAP, "utf8"));
  const rootId = env.GOOGLE_DRIVE_ROOT_FOLDER_ID;
  const q = `name = 'public-lessons' and '${rootId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  const oldRes = await api(`${API}/files?q=${encodeURIComponent(q)}&fields=files(id,name)`);
  const oldList = await oldRes.json();
  const oldParent = oldList.files && oldList.files.length ? oldList.files[0].id : null;
  console.log("old flat folder:", oldParent || "none");
  if (!oldParent) {
    console.log("Nothing to move.");
    return;
  }
  let moved = 0, skipped = 0, failed = 0;
  for (const entry of manifest.entries) {
    const prev = map[entry.sourcePath];
    if (!prev || !prev.id) continue;
    if (entry.driveFolder === "public-lessons") { skipped++; continue; } // stays at root-level folder
    try {
      let parentId = rootId;
      for (const part of entry.driveFolder.split("/").filter(Boolean)) parentId = await ensureFolder(part, parentId);
      const res = await api(
        `${API}/files/${prev.id}?addParents=${parentId}&removeParents=${oldParent}&fields=id,parents`,
        { method: "PATCH", headers: { "Content-Type": "application/json" }, body: "{}" },
      );
      if (!res.ok) throw new Error(`${res.status}: ${(await res.text()).slice(0, 150)}`);
      entry.driveFileId = prev.id;
      entry.driveMd5 = prev.md5;
      entry.status = "moved";
      moved++;
      if (moved % 25 === 0) {
        fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1), "utf8");
        console.log(`moved ${moved}`);
      }
    } catch (e) {
      failed++;
      console.error(`move failed ${entry.sourcePath}: ${e.message}`);
    }
  }
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1), "utf8");
  console.log(`DONE moved=${moved} skipped=${skipped} failed=${failed}`);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});

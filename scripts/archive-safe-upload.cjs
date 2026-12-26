#!/usr/bin/env node
/**
 * Adaptive, serial Archive.org uploader ("safe" pattern).
 *
 * Replaces the bursty 4-parallel upload loop, which drove Archive.org into
 * account/global throttling (HTTP 503 SlowDown:
 * `total_tasks_queued exceeds global_limit`) and triggered repair rounds that
 * re-PUT files Archive had already accepted but not indexed yet.
 *
 * Pattern:
 *  1. ONE PUT at a time, globally paced (no concurrency, no burst probes).
 *  2. Additive-increase / multiplicative-decrease pacing:
 *       success x6  -> interval shrinks by 15% (down to --min-interval-ms)
 *       HTTP 503/429 -> interval grows 80%, global pause with exponential
 *                        backoff (--base-pause-sec, doubling, capped at
 *                        --max-pause-sec), honoring Retry-After if present.
 *                        Throttled attempts do NOT consume the file's retry
 *                        budget.
 *       network/connect timeout -> short exponential pause, interval grows 25%.
 *  3. Periodic rest window (--rest-every PUTs -> --rest-sec pause) so the
 *     Archive ingest queue can drain.
 *  4. Upload each missing file ONCE per pass. Presence is then checked as the
 *     UNION of the S3 list endpoint and the metadata API. Files accepted with
 *     HTTP 200 but not yet indexed are marked "pending-confirm" and are NOT
 *     re-PUT immediately; a later reconcile round re-checks first and only
 *     re-uploads files still missing after a long cooldown.
 *  5. Conflicts are never overwritten: foreign objects, size mismatch, or
 *     metadata MD5 mismatch abort that item only (no PUT is sent).
 *  6. Verification uses metadata MD5 (cheap, read-only). When metadata has no
 *     MD5 for a file, a download MD5 check is used unless --no-download-verify.
 *  7. "appears to be spam" still aborts the whole run immediately with exit
 *     code 3; no retry during the cooldown.
 *
 * Usage:
 *   node scripts/archive-safe-upload.cjs [--codes A,B,C]
 *        [--min-interval-ms 3500] [--start-interval-ms 4500] [--max-interval-ms 60000]
 *        [--base-pause-sec 30] [--max-pause-sec 300]
 *        [--rest-every 25] [--rest-sec 20] [--item-gap-sec 15]
 *        [--confirm-delay-sec 45] [--repair-cooldown-sec 120]
 *        [--max-repair-rounds 3] [--verify-concurrency 2]
 *        [--no-download-verify] [--dry-run]
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync, execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const WORKROOT = path.join(ROOT, "skills", "lesson-memo-generator", "work");
const SLUG_MAP_PATH = path.join(ROOT, "deliverables", "archive-slug-map.json");
const STATE_PATH = path.join(ROOT, "deliverables", "archive-batch-state.json");
const SAFE_STATE_PATH = path.join(ROOT, "deliverables", "archive-safe-upload-state.json");
const CURL = process.platform === "win32" ? "curl.exe" : "curl";

// ---------------- env / secrets ----------------
function readEnv() {
  const map = {};
  const text = fs.readFileSync(path.join(ROOT, ".env.local"), "utf8");
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) map[m[1]] = m[2];
  }
  return map;
}
const env = readEnv();
if (!env.ARCHIVE_ACCESS_KEY_ID || !env.ARCHIVE_SECRET_ACCESS_KEY) {
  console.error("Missing ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY in .env.local");
  process.exit(1);
}
const CREDS = { key: env.ARCHIVE_ACCESS_KEY_ID, secret: env.ARCHIVE_SECRET_ACCESS_KEY };
const SECRET_VALUES = [...new Set([
  CREDS.key,
  CREDS.secret,
  `${CREDS.key}:${CREDS.secret}`,
  ...Object.entries(env)
    .filter(([k, v]) => v && v.length >= 6 && /(SECRET|TOKEN|KEY|PASSWORD|CREDENTIAL)/i.test(k))
    .map(([, v]) => v),
].filter(Boolean))].sort((a, b) => b.length - a.length);

function sanitizeText(value) {
  let s = String(value ?? "");
  for (const secret of SECRET_VALUES) {
    if (secret.length >= 4) s = s.split(secret).join("[REDACTED]");
  }
  s = s.replace(/authorization\s*:\s*(?:LOW\s+)?[^\s'"\r\n]+/gi, "authorization: [REDACTED]");
  s = s.replace(/\bLOW\s+[A-Za-z0-9+/=_-]{2,}:[A-Za-z0-9+/=_-]{2,}/g, "LOW [REDACTED]");
  return s;
}
function sanitizeError(e) {
  if (!e) return "unknown error";
  const raw = e && e.stderr ? String(e.stderr) : String(e.message || e);
  return sanitizeText(raw.replace(/\s+/g, " ").trim()).slice(0, 500);
}

// ---------------- args ----------------
function arg(flag, def = null) {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : def;
}
const flag = (name) => process.argv.includes(name);
const CODES_ARG = arg("--codes");
const DRY_RUN = flag("--dry-run");
const MIN_INTERVAL_MS = Math.max(1000, Number(arg("--min-interval-ms", "3500")) || 3500);
const START_INTERVAL_MS = Math.max(MIN_INTERVAL_MS, Number(arg("--start-interval-ms", "4500")) || 4500);
const MAX_INTERVAL_MS = Math.max(START_INTERVAL_MS, Number(arg("--max-interval-ms", "60000")) || 60000);
const BASE_PAUSE_SEC = Math.max(5, Number(arg("--base-pause-sec", "30")) || 30);
const MAX_PAUSE_SEC = Math.max(BASE_PAUSE_SEC, Number(arg("--max-pause-sec", "300")) || 300);
const REST_EVERY = Math.max(0, Number(arg("--rest-every", "25")) || 0);
const REST_SEC = Math.max(0, Number(arg("--rest-sec", "20")) || 0);
const ITEM_GAP_MS = Math.max(0, Number(arg("--item-gap-sec", "15")) || 0) * 1000;
const CONFIRM_DELAY_MS = Math.max(0, Number(arg("--confirm-delay-sec", "45")) || 0) * 1000;
const REPAIR_COOLDOWN_SEC = Math.max(10, Number(arg("--repair-cooldown-sec", "120")) || 120);
const MAX_REPAIR_ROUNDS = Math.max(0, Number(arg("--max-repair-rounds", "3")) || 0);
const VERIFY_CONCURRENCY = Math.max(1, Number(arg("--verify-concurrency", "2")) || 2);
const DOWNLOAD_VERIFY = !flag("--no-download-verify");
const MAX_TRANSIENT_ATTEMPTS = Math.max(1, Number(arg("--max-attempts", "6")) || 6);
const CONNECT_TIMEOUT_SEC = Math.max(5, Number(arg("--connect-timeout", "20")) || 20);
const MAX_TIME_SEC = Math.max(60, Number(arg("--max-time", "300")) || 300);

// ---------------- utils ----------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const md5 = (buf) => crypto.createHash("md5").update(buf).digest("hex");
const encodeKey = (key) => key.split("/").map(encodeURIComponent).join("/");
const nowIso = () => new Date().toISOString();
const stamp = () => nowIso();
const jitterMs = (max) => Math.floor(Math.random() * max);

function writeJsonAtomic(file, obj) {
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, file);
}

function execFileAsync(file, args, opts) {
  return new Promise((resolve) => {
    execFile(file, args, opts, (err, stdout, stderr) => {
      resolve({ err, stdout: String(stdout || ""), stderr: String(stderr || "") });
    });
  });
}

function runPool(items, limit, worker) {
  let next = 0;
  async function lane() {
    while (next < items.length) {
      const idx = next++;
      await worker(items[idx], idx);
    }
  }
  return Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
}

// ---------------- adaptive pacer ----------------
const pacer = {
  interval: START_INTERVAL_MS,
  nextAt: 0,
  pauseUntil: 0,
  consecutiveThrottle: 0,
  consecutiveNetwork: 0,
  successStreak: 0,
  putsSinceRest: 0,
  stats: {
    putsOk: 0,
    http503: 0,
    http429: 0,
    other5xx: 0,
    netErr: 0,
    pauses: 0,
    totalPauseMs: 0,
  },
};
let spamBlocked = null;

function logPacer(msg) {
  console.log(`  ${msg}`);
}
async function waitPacer(label) {
  let lastLog = 0;
  while (true) {
    const until = Math.max(pacer.pauseUntil, pacer.nextAt);
    const left = until - Date.now();
    if (left <= 0) return;
    if (left >= 5000 && Date.now() - lastLog >= Math.max(10000, Math.min(left, 30000))) {
      console.log(`  [wait ${stamp()}] ${Math.ceil(left / 1000)}s (${label || ""}) next put >= ${new Date(until).toISOString()}`);
      lastLog = Date.now();
    }
    await sleep(Math.min(left, 2000));
  }
}
async function acquirePutSlot(label) {
  while (true) {
    await waitPacer(label);
    if (spamBlocked) throw new Error(`SPAM_ABORT: ${spamBlocked.message}`);
    // Serial: reserve this slot and the next spacing window.
    pacer.nextAt = Date.now() + pacer.interval;
    return;
  }
}
function noteSuccess() {
  pacer.successStreak += 1;
  pacer.consecutiveThrottle = 0;
  pacer.consecutiveNetwork = 0;
  pacer.putsSinceRest += 1;
  pacer.stats.putsOk += 1;
  if (pacer.successStreak >= 6) {
    pacer.successStreak = 0;
    const next = Math.max(MIN_INTERVAL_MS, Math.round(pacer.interval * 0.85));
    if (next !== pacer.interval) {
      pacer.interval = next;
      logPacer(`[pace ${stamp()}] success streak -> interval ${pacer.interval}ms`);
    }
  }
  if (REST_EVERY > 0 && pacer.putsSinceRest >= REST_EVERY && REST_SEC > 0) {
    pacer.putsSinceRest = 0;
    pacer.pauseUntil = Math.max(pacer.pauseUntil, Date.now() + REST_SEC * 1000);
    pacer.stats.pauses += 1;
    pacer.stats.totalPauseMs += REST_SEC * 1000;
    logPacer(`[rest ${stamp()}] ${REST_EVERY} files uploaded -> rest ${REST_SEC}s (interval ${pacer.interval}ms)`);
  }
}
function noteThrottle(status, retryAfterSec, bodyHint) {
  if (status === "429") pacer.stats.http429 += 1;
  else pacer.stats.http503 += 1;
  pacer.consecutiveThrottle += 1;
  pacer.successStreak = 0;
  pacer.interval = Math.min(MAX_INTERVAL_MS, Math.round(pacer.interval * 1.8));
  const exp = Math.min(pacer.consecutiveThrottle - 1, 6);
  let pauseSec = Math.min(MAX_PAUSE_SEC, BASE_PAUSE_SEC * Math.pow(2, exp));
  if (retryAfterSec > 0) pauseSec = Math.max(pauseSec, Math.min(MAX_PAUSE_SEC * 2, retryAfterSec));
  const jitter = jitterMs(5000);
  const now = Date.now();
  pacer.pauseUntil = Math.max(pacer.pauseUntil, now + pauseSec * 1000 + jitter);
  pacer.stats.pauses += 1;
  pacer.stats.totalPauseMs += pauseSec * 1000;
  const reason = bodyHint ? ` (${bodyHint})` : "";
  logPacer(`[throttle ${stamp()}] http ${status}${reason}; pause ${pauseSec}s consecutive=${pacer.consecutiveThrottle} interval=${pacer.interval}ms retryAfter=${retryAfterSec || 0}s`);
}
function noteNetwork(bodyHint) {
  pacer.stats.netErr += 1;
  pacer.consecutiveNetwork += 1;
  pacer.successStreak = 0;
  pacer.interval = Math.min(MAX_INTERVAL_MS, Math.round(pacer.interval * 1.25));
  const pauseSec = Math.min(60, 5 * Math.pow(2, Math.min(pacer.consecutiveNetwork - 1, 4)));
  pacer.pauseUntil = Math.max(pacer.pauseUntil, Date.now() + pauseSec * 1000 + jitterMs(2000));
  pacer.stats.pauses += 1;
  pacer.stats.totalPauseMs += pauseSec * 1000;
  logPacer(`[network-wait ${stamp()}] pause ${pauseSec}s consecutive=${pacer.consecutiveNetwork} interval=${pacer.interval}ms ${bodyHint || ""}`.trim());
}
function noteTransient(status) {
  pacer.successStreak = 0;
  pacer.interval = Math.min(MAX_INTERVAL_MS, Math.round(pacer.interval * 1.15));
  pacer.pauseUntil = Math.max(pacer.pauseUntil, Date.now() + 10000 + jitterMs(2000));
  logPacer(`[transient ${stamp()}] http ${status}; pause 10s interval=${pacer.interval}ms`);
}

// ---------------- state ----------------
function loadJson(file, fallback) {
  try {
    const s = JSON.parse(fs.readFileSync(file, "utf8"));
    if (s && typeof s === "object") return s;
  } catch {}
  return fallback;
}
const batchState = loadJson(STATE_PATH, { updatedAt: null, items: {} });
if (!batchState.items) batchState.items = {};
const safeState = loadJson(SAFE_STATE_PATH, {
  updatedAt: null,
  items: {},
  pacer: null,
  spam: null,
});
if (!safeState.items) safeState.items = {};

function saveBatchState() {
  batchState.updatedAt = nowIso();
  writeJsonAtomic(STATE_PATH, batchState);
}
function saveSafeState() {
  safeState.updatedAt = nowIso();
  safeState.pacer = {
    intervalMs: pacer.interval,
    consecutiveThrottle: pacer.consecutiveThrottle,
    consecutiveNetwork: pacer.consecutiveNetwork,
    stats: pacer.stats,
  };
  safeState.spam = spamBlocked
    ? { at: spamBlocked.at, item: spamBlocked.item, name: spamBlocked.name, status: spamBlocked.status, message: spamBlocked.message }
    : safeState.spam;
  writeJsonAtomic(SAFE_STATE_PATH, safeState);
}

// ---------------- remote listing (S3 list + metadata union) ----------------
async function s3List(item) {
  const url = `https://s3.us.archive.org/${encodeURIComponent(item)}?list`;
  const args = [
    "-sS", "-L", "--location-trusted",
    "--connect-timeout", String(CONNECT_TIMEOUT_SEC),
    "--max-time", "120",
    "-H", `authorization: LOW ${CREDS.key}:${CREDS.secret}`,
    url,
  ];
  let lastErr = "";
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const { err, stdout, stderr } = await execFileAsync(CURL, args, { encoding: "utf8", timeout: 130000, maxBuffer: 64 * 1024 * 1024 });
    if (err) {
      lastErr = sanitizeError(stderr || err);
      if (attempt < 5) await sleep(3000 * attempt);
      continue;
    }
    if (/<Code>NoSuchBucket<\/Code>/.test(stdout)) return null;
    if (/<ListBucketResult/.test(stdout)) {
      const out = new Map();
      for (const m of stdout.matchAll(/<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g)) {
        out.set(m[1], Number(m[2]));
      }
      return out;
    }
    const codeMatch = stdout.match(/<Code>([^<]+)<\/Code>/);
    lastErr = sanitizeText(codeMatch ? codeMatch[1] : stdout.slice(0, 160).replace(/\s+/g, " "));
    if (attempt < 5) await sleep(3000 * attempt);
  }
  throw new Error(`S3 list failed after 5 attempts: ${lastErr}`);
}

async function fetchMetadata(item) {
  try {
    const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(item)}`, {
      headers: { "Cache-Control": "no-cache" },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return { ok: false, status: res.status, files: new Map() };
    const j = await res.json();
    const files = new Map();
    for (const f of j.files || []) {
      if (!f || !f.name) continue;
      files.set(f.name, {
        size: f.size != null && f.size !== "" ? Number(f.size) : null,
        md5: f.md5 || null,
      });
    }
    return { ok: true, status: res.status, files, itemLastUpdated: j.item_last_updated || null };
  } catch (e) {
    return { ok: false, status: 0, files: new Map(), error: sanitizeError(e) };
  }
}

/**
 * Presence as the union of S3 list (fresh for new items) and metadata API
 * (fresh for older items). Neither source is trusted alone while Archive lags.
 */
async function getRemote(item) {
  let s3 = null;
  let s3Err = null;
  let s3Ok = false;
  try {
    s3 = await s3List(item);
    s3Ok = true;
  } catch (e) {
    s3Err = sanitizeError(e);
  }
  const meta = await fetchMetadata(item);
  const files = new Map();
  if (s3) {
    for (const [k, size] of s3) files.set(k, { size, md5: null });
  }
  if (meta.ok) {
    for (const [k, info] of meta.files) {
      const prev = files.get(k);
      files.set(k, {
        size: info.size != null ? info.size : prev ? prev.size : null,
        md5: info.md5 || null,
      });
    }
  }
  return { files, exists: files.size > 0, s3Ok, s3Err, metaOk: meta.ok, metaStatus: meta.status };
}

// ---------------- local entries ----------------
function fileNameMapper(kind, base) {
  if (kind === "memo") {
    if (!/\.pdf$/i.test(base)) throw new Error("bad memo name " + base);
    return base.replace(/\.pdf$/i, "_مذكرة.pdf");
  }
  if (kind === "module") {
    if (!/_plan_module\.pdf$/i.test(base)) throw new Error("bad module name " + base);
    return base.replace(/_plan_module\.pdf$/i, "_مخطط_المقياس.pdf");
  }
  if (!/_plan_lesson\.pdf$/i.test(base)) throw new Error("bad lesson name " + base);
  return base.replace(/_plan_lesson\.pdf$/i, "_مخطط_الدرس.pdf");
}

function buildEntries(code) {
  const workdir = path.join(WORKROOT, code);
  const outdir = path.join(workdir, "out");
  const plan = JSON.parse(fs.readFileSync(path.join(workdir, "plan.json"), "utf8"));
  const unitOrder = new Map();
  plan.units.forEach((u, ui) => unitOrder.set(u.code, ui));
  const kinds = [
    { kind: "memo", dir: outdir, folder: "المذكرات", re: new RegExp(`^${code}_([A-Z0-9-]+)_L(\\d+)\\.pdf$`, "i") },
    { kind: "module", dir: path.join(outdir, "modules"), folder: "مخططات المقاييس", re: new RegExp(`^${code}_([A-Z0-9-]+)_plan_module\\.pdf$`, "i") },
    { kind: "lesson", dir: path.join(outdir, "lessons"), folder: "مخططات الدروس", re: new RegExp(`^${code}_([A-Z0-9-]+)_L(\\d+)_plan_lesson\\.pdf$`, "i") },
  ];
  const entries = [];
  for (const k of kinds) {
    if (!fs.existsSync(k.dir)) throw new Error(`missing output dir: ${k.dir}`);
    const files = fs.readdirSync(k.dir).filter((f) => f.toLowerCase().endsWith(".pdf"));
    for (const file of files) {
      const m = file.match(k.re);
      if (!m) throw new Error(`unexpected file name in ${k.kind}: ${file}`);
      const unit = m[1].toUpperCase();
      const lesson = m[2] ? String(Number(m[2])).padStart(2, "0") : null;
      const localPath = path.join(k.dir, file);
      const buf = fs.readFileSync(localPath);
      entries.push({
        kind: k.kind,
        unit,
        lesson,
        localFile: file,
        localPath,
        folder: k.folder,
        name: fileNameMapper(k.kind, file),
        size: buf.length,
        localMd5: md5(buf),
        sortKey: [unitOrder.has(unit) ? unitOrder.get(unit) : 9999, ["memo", "module", "lesson"].indexOf(k.kind), lesson ? Number(lesson) : 0],
      });
    }
  }
  entries.sort((a, b) => {
    if (a.sortKey[0] !== b.sortKey[0]) return a.sortKey[0] - b.sortKey[0];
    if (a.sortKey[1] !== b.sortKey[1]) return a.sortKey[1] - b.sortKey[1];
    if (a.sortKey[2] !== b.sortKey[2]) return a.sortKey[2] - b.sortKey[2];
    return a.name.localeCompare(b.name);
  });
  return entries;
}

function isArchiveOwnKey(item, key, expectedKeys, expectedStems) {
  if (expectedKeys.has(key)) return true;
  if (key.startsWith(`${item}_`) || key === "__ia_thumb.jpg") return true;
  if (key.startsWith(`${item}.`) || key.startsWith(`${item}/`)) return true;
  return expectedStems.some((stem) => key.startsWith(`${stem}_`));
}

function downloadUrl(item, entry) {
  return `https://archive.org/download/${encodeURIComponent(item)}/${encodeKey(`${entry.folder}/${entry.name}`)}`;
}

function writeReport(code, item, title, entries, countsExtra) {
  const workdir = path.join(WORKROOT, code);
  const links = entries.map((e) => ({ name: e.name, folder: e.folder, url: downloadUrl(item, e), size: e.size }));
  writeJsonAtomic(path.join(workdir, "links.json"), links);
  const kindCounts = { memo: 0, module: 0, lesson: 0 };
  for (const e of entries) kindCounts[e.kind] += 1;
  const report = {
    generatedAt: nowIso(),
    code,
    item,
    title,
    pattern: "safe-adaptive-serial",
    counts: {
      total: entries.length,
      memos: kindCounts.memo,
      modules: kindCounts.module,
      lessons: kindCounts.lesson,
      uploaded: countsExtra.uploaded ?? 0,
      skipped: entries.filter((e) => e.status === "existing").length,
      verified: entries.filter((e) => e.verified).length,
      failedUpload: countsExtra.failedUpload ?? 0,
      pendingConfirm: entries.filter((e) => !e.verified && e.status !== "upload-failed").length,
    },
    files: entries.map((e) => ({
      kind: e.kind,
      unit: e.unit,
      lesson: e.lesson,
      localPath: path.relative(ROOT, e.localPath).replace(/\\/g, "/"),
      localMd5: e.localMd5,
      folder: e.folder,
      name: e.name,
      url: downloadUrl(item, e),
      size: e.size,
      remoteMd5: e.remoteMd5 || null,
      verified: Boolean(e.verified),
      status: e.status || (e.verified ? "verified" : "pending-confirm"),
      verifyError: e.verifyError ? sanitizeText(e.verifyError) : e.error ? sanitizeText(e.error) : null,
    })),
  };
  writeJsonAtomic(path.join(workdir, "archive-report.json"), report);
  return report;
}

// ---------------- PUT ----------------
function parseRetryAfter(headerText) {
  for (const line of headerText.split(/\r?\n/)) {
    const m = line.match(/^retry-after:\s*(.+)$/i);
    if (!m) continue;
    const v = m[1].trim();
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) return Math.min(1800, Math.ceil(n));
    const t = Date.parse(v);
    if (Number.isFinite(t)) return Math.min(1800, Math.max(1, Math.ceil((t - Date.now()) / 1000)));
  }
  return 0;
}

async function putOnce(item, title, entry, itemSizeHint) {
  const key = `${item}/${entry.folder}/${entry.name}`;
  const url = `https://s3.us.archive.org/${encodeKey(key)}`;
  const token = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
  const bodyFile = path.join(os.tmpdir(), `ia-safe-put-${token}.txt`);
  const headerFile = path.join(os.tmpdir(), `ia-safe-put-${token}.hdr`);
  const cleanup = () => {
    for (const f of [bodyFile, headerFile]) {
      try { if (fs.existsSync(f)) fs.unlinkSync(f); } catch {}
    }
  };
  try {
    await acquirePutSlot(`upload ${item}/${entry.name}`);
    const args = [
      "-sS", "-L", "--location-trusted", "-X", "PUT",
      "--connect-timeout", String(CONNECT_TIMEOUT_SEC),
      "--max-time", String(MAX_TIME_SEC),
      "-H", `authorization: LOW ${CREDS.key}:${CREDS.secret}`,
      "-H", "x-archive-auto-make-bucket: 1",
      "-H", "x-archive-queue-derive: 0",
      "-H", `x-archive-meta-title: ${title}`,
      "-H", "x-archive-meta-language: ara",
      "-H", "x-archive-meta-mediatype: texts",
      "-H", "x-archive-meta-collection: opensource",
      "-H", "Content-Type: application/pdf",
    ];
    if (itemSizeHint > 0) args.push("-H", `x-archive-size-hint: ${itemSizeHint}`);
    args.push(
      "--upload-file", entry.localPath,
      "-D", headerFile,
      "-w", "%{http_code}",
      "-o", bodyFile,
      url,
    );
    const { err: curlErr, stdout, stderr } = await execFileAsync(CURL, args, {
      encoding: "utf8",
      timeout: (MAX_TIME_SEC + 30) * 1000,
      maxBuffer: 1024 * 1024,
    });
    const rawStatus = String(stdout || "").trim();
    const statusMatch = rawStatus.match(/(\d{3})\s*$/);
    const status = statusMatch ? statusMatch[1] : rawStatus || "ERR";
    let fullBody = "";
    let headerText = "";
    try { if (fs.existsSync(bodyFile)) fullBody = fs.readFileSync(bodyFile, "utf8"); } catch {}
    try { if (fs.existsSync(headerFile)) headerText = fs.readFileSync(headerFile, "utf8"); } catch {}
    const stderrText = sanitizeText(String(stderr || (curlErr && curlErr.message) || "").replace(/\s+/g, " ").trim());
    return {
      status,
      body: sanitizeText(fullBody.replace(/\s+/g, " ").trim()),
      headers: headerText,
      retryAfterSec: parseRetryAfter(headerText),
      stderr: stderrText,
      errCode: curlErr && curlErr.code ? String(curlErr.code) : null,
      killed: Boolean(curlErr && curlErr.killed),
    };
  } finally {
    cleanup();
  }
}

/**
 * Uploads one entry using the adaptive pacer.
 * Returns { ok, spam, error, status }.
 */
async function uploadFile(item, title, entry, itemSizeHint) {
  let attempts = 0;
  while (true) {
    if (spamBlocked) {
      entry._uploadError = "skipped after Archive spam abort";
      return { spam: true, skipped: true };
    }
    const res = await putOnce(item, title, entry, itemSizeHint);

    if (res.status === "200" || res.status === "201") {
      noteSuccess();
      delete entry.error;
      return { ok: true, status: res.status };
    }

    if (/appears to be spam/i.test(res.body) || /appears to be spam/i.test(res.headers)) {
      const message = `Archive spam block (HTTP ${res.status}): ${res.body.slice(0, 240)}`;
      spamBlocked = {
        at: nowIso(),
        item,
        name: `${entry.folder}/${entry.name}`,
        status: res.status,
        message,
        body: res.body.slice(0, 500),
        headers: sanitizeText(res.headers.replace(/\r/g, "").trim().slice(0, 2000)),
      };
      entry._uploadError = message;
      entry._spamTrigger = true;
      console.log(`  [SPAM ABORT ${spamBlocked.at}] ${item} ${spamBlocked.name}: ${message}`);
      console.log("  [SPAM ABORT] stopping all uploads immediately; exit code 3 (no retry during cooldown)");
      return { spam: true, status: res.status };
    }

    // Network failure / timeout: curl status 000 or no HTTP code at all.
    const isNetwork = res.status === "ERR" || res.status === "000" || res.status === "100" || (res.errCode && !/^(4|5)\d\d$/.test(res.status));
    if (isNetwork) {
      attempts += 1;
      noteNetwork(`${item}/${entry.name} status=${res.status}${res.stderr ? ` ${res.stderr.slice(0, 160)}` : ""}`);
      console.log(`  [net-retry ${stamp()}] ${item}/${entry.folder}/${entry.name} attempt=${attempts}/${MAX_TRANSIENT_ATTEMPTS} status=${res.status}${res.stderr ? ` stderr=${res.stderr.slice(0, 180)}` : ""}`);
      if (attempts >= MAX_TRANSIENT_ATTEMPTS) {
        const error = `network error after ${attempts} attempts (last status=${res.status})`;
        entry._uploadError = error;
        return { error, status: res.status };
      }
      continue;
    }

    // Rate / queue saturation: global throttling, never burns the retry budget.
    if (res.status === "503" || res.status === "429") {
      const hintMatch = res.body.match(/<Resource>([^<]+)<\/Resource>/) || res.body.match(/<Code>([^<]+)<\/Code>/);
      noteThrottle(res.status, res.retryAfterSec, hintMatch ? hintMatch[1] : "");
      console.log(`  [throttled ${stamp()}] ${item}/${entry.folder}/${entry.name} status=${res.status} body=${res.body.slice(0, 240)}`);
      continue;
    }

    // Other retryable responses.
    const retryable = res.status === "400" || res.status === "408" || res.status === "409" || /^5/.test(res.status);
    if (retryable) {
      attempts += 1;
      if (/^5/.test(res.status)) pacer.stats.other5xx += 1;
      noteTransient(res.status);
      console.log(`  [retry ${stamp()}] ${item}/${entry.folder}/${entry.name} attempt=${attempts}/${MAX_TRANSIENT_ATTEMPTS} status=${res.status} body=${res.body.slice(0, 240)}`);
      if (attempts >= MAX_TRANSIENT_ATTEMPTS) {
        const error = `http ${res.status}${res.body ? " " + res.body.slice(0, 200) : ""}`;
        entry._uploadError = error;
        return { error, status: res.status };
      }
      continue;
    }

    // Non-retryable client error: abort this file.
    const error = `http ${res.status}${res.body ? " " + res.body.slice(0, 200) : ""}`;
    entry._uploadError = error;
    return { error, status: res.status };
  }
}

// ---------------- conflict checks / remote comparison ----------------
function applyRemoteChecks(item, entries, remote) {
  const expectedKeys = new Set(entries.map((e) => `${e.folder}/${e.name}`));
  const expectedStems = [...expectedKeys].map((k) => k.replace(/\.pdf$/i, ""));
  const unknown = [...remote.files.keys()].filter((k) => !isArchiveOwnKey(item, k, expectedKeys, expectedStems));
  if (unknown.length > 0) {
    throw new Error(`CONFLICT_FOREIGN: ${item} has ${unknown.length} unrelated object(s), e.g. ${unknown.slice(0, 3).join(" | ")}`);
  }
  const missing = [];
  let present = 0;
  for (const e of entries) {
    const key = `${e.folder}/${e.name}`;
    const rf = remote.files.get(key);
    if (!rf) {
      missing.push(e);
      continue;
    }
    present += 1;
    if (rf.size != null && rf.size !== e.size) {
      throw new Error(`CONFLICT_SIZE: ${item}/${key} remote=${rf.size} local=${e.size}`);
    }
    if (rf.md5) {
      if (rf.md5 !== e.localMd5) {
        throw new Error(`CONFLICT_MD5: ${item}/${key} remote=${rf.md5} local=${e.localMd5}`);
      }
      e.remoteMd5 = rf.md5;
    }
  }
  return { missing, present };
}

// ---------------- verification ----------------
async function downloadMd5(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { "Cache-Control": "no-cache" },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return md5(buf);
}

async function verifyByDownload(item, entry, maxAttempts = 3) {
  const url = downloadUrl(item, entry);
  let lastError = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const remoteMd5 = await downloadMd5(`${url}?cb=${Date.now()}&a=${attempt}&r=${Math.random().toString(36).slice(2)}`);
      if (remoteMd5 === entry.localMd5) return { verified: true, remoteMd5, error: null };
      return { verified: false, remoteMd5, error: `md5 mismatch local=${entry.localMd5} remote=${remoteMd5}` };
    } catch (e) {
      lastError = e.message;
    }
    if (attempt < maxAttempts) await sleep(800 * attempt);
  }
  return { verified: false, remoteMd5: null, error: lastError || "download failed" };
}

/**
 * Verifies all entries of an item against a remote listing (union of S3 list
 * and metadata API). Files with a metadata MD5 are compared directly; files
 * visible remotely but without an MD5 yet fall back to a rate-limited download
 * MD5 check. Returns { allVerified, missing, mismatched }.
 */
async function verifyItem(item, entries, remoteFiles) {
  const missing = [];
  const mismatched = [];
  const needDownload = [];
  for (const e of entries) {
    const key = `${e.folder}/${e.name}`;
    const info = remoteFiles ? remoteFiles.get(key) : null;
    if (!info) {
      missing.push(e);
      continue;
    }
    if (info.size != null && info.size !== e.size) {
      mismatched.push({ e, error: `CONFLICT_SIZE: ${item}/${key} remote=${info.size} local=${e.size}` });
      continue;
    }
    if (info.md5) {
      if (info.md5 === e.localMd5) {
        e.verified = true;
        e.remoteMd5 = info.md5;
        delete e.verifyError;
      } else {
        mismatched.push({ e, error: `md5 mismatch local=${e.localMd5} remote=${info.md5}` });
      }
    } else {
      needDownload.push(e);
    }
  }
  if (needDownload.length > 0 && DOWNLOAD_VERIFY) {
    await runPool(needDownload, VERIFY_CONCURRENCY, async (e) => {
      const v = await verifyByDownload(item, e, 2);
      if (v.verified) {
        e.verified = true;
        e.remoteMd5 = v.remoteMd5;
        delete e.verifyError;
      } else {
        e.verifyError = v.error;
      }
      await sleep(150);
    });
  } else {
    for (const e of needDownload) {
      if (!e.verifyError) e.verifyError = "not in metadata yet";
    }
  }
  const allVerified = entries.length > 0 && entries.every((e) => e.verified);
  return { allVerified, missing, mismatched, needDownload };
}

// ---------------- item runtime ----------------
function newRuntime(task) {
  return {
    task,
    entries: null,
    startedAt: nowIso(),
    uploaded: 0,
    failedUpload: 0,
    repairRounds: 0,
    repairRoundsTotal: 0,
    existing: 0,
    verified: 0,
    status: "pending",
    error: null,
    lastMissing: null,
    lastCheckedAt: null,
    finalized: false,
  };
}

function updateSafeItem(rt, extra = {}) {
  const { code, item } = rt.task;
  safeState.items[code] = {
    code,
    item,
    status: rt.status,
    total: rt.entries ? rt.entries.length : 0,
    existing: rt.existing,
    uploaded: rt.uploaded,
    failedUpload: rt.failedUpload,
    verified: rt.verified,
    pendingConfirm: rt.entries ? rt.entries.filter((e) => !e.verified).length : 0,
    repairRounds: rt.repairRoundsTotal,
    startedAt: rt.startedAt,
    lastCheckedAt: rt.lastCheckedAt,
    error: rt.error || null,
    ...extra,
  };
}

function updateBatchItem(rt, extra = {}) {
  const { code, item, title } = rt.task;
  const entries = rt.entries || [];
  batchState.items[code] = {
    ...(batchState.items[code] || {}),
    code,
    item,
    title,
    status: rt.status,
    total: entries.length,
    uploaded: rt.uploaded,
    skipped: entries.filter((e) => e.status === "existing").length,
    skippedSpam: entries.filter((e) => e.status === "skipped-spam").length,
    verified: entries.filter((e) => e.verified).length,
    failedUpload: rt.failedUpload,
    startedAt: rt.startedAt,
    uploadedAt: rt.uploadedAt || nowIso(),
    ...(rt.status === "verified" ? { verifiedAt: rt.verifiedAt || nowIso() } : {}),
    ...(rt.status === "conflict" || rt.status === "error" ? { lastError: rt.error } : {}),
    ...extra,
  };
  saveBatchState();
}

function reportAndSave(rt) {
  const { code, item, title } = rt.task;
  if (!rt.entries) return null;
  const report = writeReport(code, item, title, rt.entries, {
    uploaded: rt.uploaded,
    failedUpload: rt.failedUpload,
  });
  rt.verified = report.counts.verified;
  updateSafeItem(rt);
  updateBatchItem(rt);
  saveSafeState();
  return report;
}

// ---------------- phase 1: initial upload pass per item ----------------
async function uploadItemPass(task) {
  const { code, item, title } = task;
  const rt = newRuntime(task);
  console.log(`\n[item start] ${code} -> ${item} (${nowIso()})`);
  const entries = buildEntries(code);
  rt.entries = entries;
  console.log(`  local files=${entries.length}`);

  const remote = await getRemote(item);
  rt.lastCheckedAt = nowIso();
  if (!remote.s3Ok && !remote.metaOk) {
    throw new Error(`remote lookup failed: s3=${remote.s3Err || "ok"} metaStatus=${remote.metaStatus}`);
  }
  if (remote.s3Err) console.log(`  [warn] ${code}: S3 list failed (${remote.s3Err}); using metadata only`);
  console.log(`  remote objects=${remote.files.size} (s3=${remote.s3Ok ? "ok" : "fail"}, metadata=${remote.metaOk ? "ok" : "fail"})`);

  const { missing, present } = applyRemoteChecks(item, entries, remote);
  rt.existing = present;
  for (const e of entries) {
    if (!missing.includes(e)) e.status = "existing";
  }
  console.log(`  existing expected files=${present} missing=${missing.length}`);

  const itemSizeHint = entries.reduce((a, e) => a + e.size, 0);
  if (missing.length > 0) {
    console.log(`  uploading ${missing.length} missing file(s), serial adaptive pacing (interval=${pacer.interval}ms)`);
    let done = 0;
    for (const e of missing) {
      if (spamBlocked) {
        e.status = "skipped-spam";
        e.error = "skipped after Archive spam abort";
        continue;
      }
      const res = await uploadFile(item, title, e, itemSizeHint);
      done += 1;
      if (res.ok) {
        e.status = "uploaded";
        rt.uploaded += 1;
      } else if (res.spam) {
        if (e._spamTrigger) {
          e.status = "upload-failed";
          e.error = e._uploadError || "Archive spam block";
          rt.failedUpload += 1;
        } else {
          e.status = "skipped-spam";
          e.error = e._uploadError || "skipped after Archive spam abort";
        }
      } else {
        e.status = "upload-failed";
        e.error = res.error || "upload failed";
        rt.failedUpload += 1;
        console.log(`  FAIL ${e.folder}/${e.name}: ${e.error}`);
      }
      if (done % 10 === 0 || done === missing.length) {
        console.log(`  upload ${code} ${done}/${missing.length} uploaded=${rt.uploaded} failed=${rt.failedUpload} interval=${pacer.interval}ms (${nowIso()})`);
        updateSafeItem(rt);
        saveSafeState();
      }
    }
  }
  rt.uploadedAt = nowIso();

  if (spamBlocked) {
    for (const e of entries) {
      if (!e.status) {
        e.status = "skipped-spam";
        e.error = "skipped after Archive spam abort";
      }
    }
    rt.status = "spam-blocked";
    reportAndSave(rt);
    return rt;
  }

  // Presence confirm: wait, then check union of S3 list + metadata.
  // Never re-PUT here: files accepted with HTTP 200 may lag for a long time.
  if (rt.uploaded > 0) {
    if (CONFIRM_DELAY_MS > 0) await sleep(CONFIRM_DELAY_MS);
    const remote2 = await getRemote(item);
    rt.lastCheckedAt = nowIso();
    const chk = applyRemoteChecks(item, entries, remote2);
    for (const e of entries) {
      if (e.status !== "uploaded") continue;
      const key = `${e.folder}/${e.name}`;
      if (remote2.files.has(key)) {
        const rf = remote2.files.get(key);
        if (rf.md5) e.remoteMd5 = rf.md5;
      } else {
        e.status = "pending-confirm";
      }
    }
    console.log(
      `  [confirm ${nowIso()}] ${code} -> ${item}: remote present=${chk.present}/${entries.length} pending=${chk.missing.length} (no immediate re-PUT; reconcile later)`,
    );
  }

  rt.status = rt.entries.length > 0 && rt.entries.every((e) => e.verified) ? "verified" : "pending-confirm";
  reportAndSave(rt);
  console.log(
    `  [upload done] ${code} -> ${item} total=${entries.length} existing=${rt.existing} uploaded=${rt.uploaded} failed=${rt.failedUpload} (${nowIso()})`,
  );
  return rt;
}

// ---------------- phase 2: reconcile + verify ----------------
async function reconcileAndVerify(rt) {
  if (!rt.entries || spamBlocked) return;
  const { code, item, title } = rt.task;
  for (let round = 0; round <= MAX_REPAIR_ROUNDS; round += 1) {
    if (spamBlocked) return;
    rt.lastCheckedAt = nowIso();
    // Refresh remote (S3 list + metadata union), run conflict checks, then verify.
    const remote = await getRemote(item);
    if (!remote.s3Ok && !remote.metaOk) throw new Error(`remote lookup failed: s3=${remote.s3Err || "ok"} metaStatus=${remote.metaStatus}`);
    applyRemoteChecks(item, rt.entries, remote);
    const v = await verifyItem(item, rt.entries, remote.files);
    if (v.mismatched.length > 0) {
      rt.status = "conflict";
      rt.error = v.mismatched[0].error;
      for (const m of v.mismatched) m.e.verifyError = m.error;
      console.log(`  [conflict ${nowIso()}] ${code} -> ${item}: ${rt.error}`);
      reportAndSave(rt);
      return;
    }
    if (v.allVerified) {
      rt.status = "verified";
      rt.verifiedAt = nowIso();
      const report = reportAndSave(rt);
      console.log(`  [verified ${nowIso()}] ${code} -> ${item}: ${report.counts.verified}/${rt.entries.length}`);
      return;
    }
    rt.lastMissing = v.missing.length;
    if (round === MAX_REPAIR_ROUNDS) break;

    // Wait before re-checking / repairing; Archive indexing can take minutes.
    const cooldownSec = REPAIR_COOLDOWN_SEC * Math.pow(2, round);
    console.log(
      `  [reconcile ${nowIso()}] ${code} -> ${item}: missing=${v.missing.length} unverified=${rt.entries.filter((e) => !e.verified).length}; wait ${cooldownSec}s before re-check`,
    );
    await sleep(cooldownSec * 1000);
    if (spamBlocked) return;

    // Re-check remote before any repair PUT.
    const remote2 = await getRemote(item);
    rt.lastCheckedAt = nowIso();
    const chk = applyRemoteChecks(item, rt.entries, remote2);
    const missingNow = chk.missing;
    if (missingNow.length === 0) {
      console.log(`  [reconcile ${nowIso()}] ${code} -> ${item}: all files visible remotely; no repair PUT needed`);
      continue;
    }

    console.log(`  [repair ${nowIso()}] ${code} -> ${item}: round ${round + 1}/${MAX_REPAIR_ROUNDS} missing=${missingNow.length}; uploading missing files once`);
    const itemSizeHint = rt.entries.reduce((a, e) => a + e.size, 0);
    for (const e of missingNow) {
      if (spamBlocked) break;
      if (e.status === "upload-failed" && e._nonRetryable) continue;
      const res = await uploadFile(item, title, e, itemSizeHint);
      if (res.ok) {
        e.status = "uploaded";
        delete e.error;
        delete e.verifyError;
        rt.uploaded += 1;
      } else if (res.spam) {
        if (e._spamTrigger) {
          e.status = "upload-failed";
          e.error = e._uploadError || "Archive spam block";
          rt.failedUpload += 1;
        } else {
          e.status = "skipped-spam";
          e.error = e._uploadError || "skipped after Archive spam abort";
        }
      } else {
        e.status = "upload-failed";
        e.error = res.error || "upload failed";
        rt.failedUpload += 1;
        console.log(`  FAIL ${e.folder}/${e.name}: ${e.error}`);
      }
    }
    rt.repairRoundsTotal += 1;
    rt.repairRounds = rt.repairRoundsTotal;
    reportAndSave(rt);
    if (CONFIRM_DELAY_MS > 0) await sleep(CONFIRM_DELAY_MS);
  }

  // Not fully verified after all rounds: keep as pending-confirm so the next
  // run picks it up without re-uploading files that are already there.
  rt.status = "pending-confirm";
  const report = reportAndSave(rt);
  console.log(
    `  [pending ${nowIso()}] ${code} -> ${item}: verified=${report.counts.verified}/${rt.entries.length} (will resume on next run)`,
  );
}

// ---------------- main ----------------
async function main() {
  const slugMap = JSON.parse(fs.readFileSync(SLUG_MAP_PATH, "utf8"));
  const items = Object.values(slugMap.items || {}).filter((v) => v && v.code && v.archiveItem);

  const isFullyVerified = (v) => {
    try {
      const r = JSON.parse(fs.readFileSync(path.join(WORKROOT, v.code, "archive-report.json"), "utf8"));
      return r.item === v.archiveItem && r.counts && r.counts.verified === r.counts.total && r.counts.failedUpload === 0 && r.counts.total > 0;
    } catch {
      return false;
    }
  };

  let tasks;
  if (CODES_ARG) {
    const wanted = new Set(CODES_ARG.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean));
    tasks = items.filter((v) => wanted.has(v.code)).map((v) => ({ code: v.code, item: v.archiveItem, title: v.title || `${v.archiveItem} lessons` }));
  } else {
    tasks = items.filter((v) => !isFullyVerified(v)).map((v) => ({ code: v.code, item: v.archiveItem, title: v.title || `${v.archiveItem} lessons` }));
    tasks.sort((a, b) => a.code.localeCompare(b.code));
  }

  console.log(`safe upload start ${nowIso()} tasks=${tasks.length}`);
  safeState.spam = null;
  safeState.runStartedAt = nowIso();
  safeState.config = {
    minIntervalMs: MIN_INTERVAL_MS,
    startIntervalMs: START_INTERVAL_MS,
    maxIntervalMs: MAX_INTERVAL_MS,
    basePauseSec: BASE_PAUSE_SEC,
    maxPauseSec: MAX_PAUSE_SEC,
    restEvery: REST_EVERY,
    restSec: REST_SEC,
    itemGapSec: ITEM_GAP_MS / 1000,
    confirmDelaySec: CONFIRM_DELAY_MS / 1000,
    repairCooldownSec: REPAIR_COOLDOWN_SEC,
    maxRepairRounds: MAX_REPAIR_ROUNDS,
    verifyConcurrency: VERIFY_CONCURRENCY,
    downloadVerify: DOWNLOAD_VERIFY,
  };
  console.log(
    `config serial=true minIntervalMs=${MIN_INTERVAL_MS} startIntervalMs=${START_INTERVAL_MS} maxIntervalMs=${MAX_INTERVAL_MS} basePauseSec=${BASE_PAUSE_SEC} maxPauseSec=${MAX_PAUSE_SEC} restEvery=${REST_EVERY} restSec=${REST_SEC} itemGapSec=${ITEM_GAP_MS / 1000} confirmDelaySec=${CONFIRM_DELAY_MS / 1000} repairCooldownSec=${REPAIR_COOLDOWN_SEC} maxRepairRounds=${MAX_REPAIR_ROUNDS} verifyConcurrency=${VERIFY_CONCURRENCY} downloadVerify=${DOWNLOAD_VERIFY} abortOnSpam=true exitCode=3`,
  );
  if (DRY_RUN) {
    for (const t of tasks) {
      let n = 0;
      try { n = buildEntries(t.code).length; } catch (e) { n = -1; }
      console.log(`  ${t.code} -> ${t.item} local=${n}`);
    }
    return;
  }

  saveSafeState();
  const runtime = [];
  for (const task of tasks) {
    if (spamBlocked) {
      console.log(`[item skip] ${task.code} -> ${task.item}: skipped because Archive spam block is active (${nowIso()})`);
      continue;
    }
    let rt;
    try {
      rt = await uploadItemPass(task);
    } catch (e) {
      const message = sanitizeText(e && e.message ? e.message : e);
      rt = newRuntime(task);
      rt.status = /^CONFLICT_/.test(message) ? "conflict" : "error";
      rt.error = message;
      try {
        rt.entries = buildEntries(task.code);
      } catch {}
      updateSafeItem(rt);
      updateBatchItem(rt);
      saveSafeState();
      console.log(`  [item ERROR] ${task.code} -> ${task.item}: ${message}`);
    }
    runtime.push(rt);
    if (spamBlocked) {
      console.log("  [SPAM ABORT] upload phase stopped; skipping remaining items");
      break;
    }
    if (ITEM_GAP_MS > 0) {
      console.log(`  [item-gap ${nowIso()}] waiting ${Math.round(ITEM_GAP_MS / 1000)}s before next item`);
      await sleep(ITEM_GAP_MS);
    }
  }

  console.log(`\n########## UPLOAD PHASE COMPLETE items=${runtime.length} (${nowIso()}) ##########`);
  if (!spamBlocked) {
    console.log(`\n########## RECONCILE + VERIFY PHASE START ${nowIso()} items=${runtime.length} ##########`);
    for (const rt of runtime) {
      if (spamBlocked) break;
      if (rt.status === "error" || rt.status === "conflict" || !rt.entries) continue;
      try {
        await reconcileAndVerify(rt);
      } catch (e) {
        rt.status = "error";
        rt.error = sanitizeText(e && e.message ? e.message : e);
        updateSafeItem(rt);
        updateBatchItem(rt);
        saveSafeState();
        console.log(`  [verify ERROR] ${rt.task.code} -> ${rt.task.item}: ${rt.error}`);
      }
    }
  }

  const verifiedNow = runtime.filter((r) => r.status === "verified").length;
  const pendingNow = runtime.filter((r) => r.status === "pending-confirm").length;
  const errorsNow = runtime.filter((r) => r.status === "error" || r.status === "conflict").length;
  console.log(`\n########## ALL DONE ${nowIso()} ##########`);
  console.log(`tasks=${tasks.length} processed=${runtime.length} verifiedNow=${verifiedNow} pendingConfirm=${pendingNow} errors=${errorsNow} pacerStats=${JSON.stringify(pacer.stats)} finalIntervalMs=${pacer.interval}`);
  if (spamBlocked) {
    console.log(`\n########## SPAM ABORT ${spamBlocked.at} ##########`);
    console.log(`SPAM ABORT item=${spamBlocked.item} file=${spamBlocked.name} status=${spamBlocked.status}`);
    console.log(`SPAM ABORT message=${spamBlocked.message}`);
    console.log(`SPAM ABORT body=${spamBlocked.body}`);
    console.log(`SPAM ABORT headers=${spamBlocked.headers.replace(/\s+/g, " ").slice(0, 1200)}`);
    saveSafeState();
    process.exit(3);
  }
  saveSafeState();
  if (pendingNow > 0 || errorsNow > 0) process.exit(2);
}

main().catch((e) => {
  console.error("SAFE UPLOAD FATAL:", sanitizeText(e && e.stack ? e.stack : e));
  try { saveSafeState(); } catch {}
  process.exit(1);
});

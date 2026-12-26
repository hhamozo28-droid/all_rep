#!/usr/bin/env node
/**
 * Batch-publishes generated specialty out/ trees to Archive.org using
 * non-specialty-code descriptive identifiers from deliverables/archive-slug-map.json.
 *
 * Two-phase design for speed and safety:
 *  Phase 1: upload all missing files using non-code item slugs (resumable; never overwrites).
 *  Phase 2: verify every file by downloading it and comparing local MD5; retries until
 *           Archive.org finishes opening newly created items. Then writes archive-report.json
 *           and refreshes the links trio periodically.
 *
 * Usage:
 *   node scripts/archive-batch-publish.cjs [--codes A,B,C] [--limit N]
 *        [--item-concurrency 1] [--upload-concurrency 2]
 *        [--upload-interval-ms 4000] [--item-gap-sec 60]
 *        [--verify-concurrency 6] [--refresh-every 8] [--no-refresh]
 *        [--initial-pause-min N] [--defer-verify]
 *
 * Safety: Archive.org flags burst uploads with an account-level 503 "appears
 * to be spam" error that lasts roughly an hour and is extended by further
 * PUTs. The uploader therefore spaces PUT starts globally, caps concurrency,
 * spaces new items, and aborts the whole run on the first spam response with
 * exit code 3 instead of retrying during the cooldown.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync, execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const WORKROOT = path.join(ROOT, "skills", "lesson-memo-generator", "work");
const SLUG_MAP_PATH = path.join(ROOT, "deliverables", "archive-slug-map.json");
const INDEX_PATH = path.join(ROOT, "deliverables", "archive-drive-index.json");
const STATE_PATH = path.join(ROOT, "deliverables", "archive-batch-state.json");
const CURL = process.platform === "win32" ? "curl.exe" : "curl";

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

function arg(flag, def = null) {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : def;
}
const CODES_ARG = arg("--codes");
const LIMIT = Number(arg("--limit", "0")) || 0;
const UPLOAD_CONCURRENCY = Math.max(1, Number(arg("--upload-concurrency", "2")) || 2);
const ITEM_CONCURRENCY = Math.max(1, Number(arg("--item-concurrency", "1")) || 1);
const VERIFY_CONCURRENCY = Math.max(1, Number(arg("--verify-concurrency", "6")) || 6);
const UPLOAD_INTERVAL_MS = Math.max(0, Number(arg("--upload-interval-ms", "4000")) || 0);
const ITEM_GAP_MS = Math.max(0, Number(arg("--item-gap-sec", "60")) || 0) * 1000;
const REFRESH_EVERY = Number(arg("--refresh-every", "8"));
const NO_REFRESH = process.argv.includes("--no-refresh");
const INITIAL_SPAM_PAUSE_MIN = Math.max(0, Number(arg("--initial-pause-min", "0")) || 0);
const DEFER_VERIFY = process.argv.includes("--defer-verify") || arg("--verify-mode") === "after";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sleepSync = (ms) => {
  const sab = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(sab), 0, 0, ms);
};
const md5 = (buf) => crypto.createHash("md5").update(buf).digest("hex");
const encodeKey = (key) => key.split("/").map(encodeURIComponent).join("/");
const nowIso = () => new Date().toISOString();

// Archive.org's S3 endpoint advertises x-concurrency-limit: 11, and its
// anti-spam filter can flag an account after a burst of new-item uploads with
// HTTP 503 "appears to be spam". That flag outlives a single request, so we
// pace PUT starts globally and stop the run immediately on the first flag.
let spamPauseUntil = Date.now() + INITIAL_SPAM_PAUSE_MIN * 60 * 1000;
let ratePauseUntil = 0;
let spamBlocked = null; // { at, item, name, status, body, headers }
let nextUploadAt = 0;
let nextItemAt = 0;
let ratePauseCount = 0;
function noteRatePause(status) {
  ratePauseCount = Math.min(ratePauseCount + 1, 5);
  const pauseSec = Math.min(300, 60 * Math.pow(2, ratePauseCount - 1));
  ratePauseUntil = Math.max(ratePauseUntil, Date.now() + pauseSec * 1000);
  console.log(`  [rate-pause ${nowIso()}] http ${status || "5xx"}; global upload pause ${pauseSec}s consecutive=${ratePauseCount}`);
}
function noteRateSuccess() {
  if (ratePauseCount > 0) ratePauseCount = 0;
}
// While Archive is throttling globally, serialize PUT probes so concurrent
// workers do not fire a burst of requests the moment a pause expires.
let rateProbeBusy = false;
const rateProbeWaiters = [];
async function acquireRateProbe() {
  if (!rateProbeBusy) {
    rateProbeBusy = true;
    return;
  }
  await new Promise((resolve) => rateProbeWaiters.push(resolve));
}
function releaseRateProbe() {
  const next = rateProbeWaiters.shift();
  if (next) next();
  else rateProbeBusy = false;
}
async function waitUploadWindow(label) {
  let lastLog = 0;
  while (true) {
    const until = Math.max(spamPauseUntil, ratePauseUntil);
    const left = until - Date.now();
    if (left <= 0) return;
    if (Date.now() - lastLog >= 300000) {
      console.log(`  [wait ${nowIso()}] uploads paused ${Math.ceil(left / 1000)}s (${label || ""}) until ${new Date(until).toISOString()}`);
      lastLog = Date.now();
    }
    await sleep(Math.min(left, 15000));
  }
}
async function acquireUploadSlot(label) {
  while (true) {
    await waitUploadWindow(label);
    if (spamBlocked) throw new Error(`SPAM_ABORT: ${spamBlocked.message}`);
    const now = Date.now();
    const startAt = Math.max(now, nextUploadAt);
    nextUploadAt = startAt + UPLOAD_INTERVAL_MS;
    if (startAt > now) await sleep(startAt - now);
    if (Date.now() < Math.max(spamPauseUntil, ratePauseUntil)) continue;
    if (spamBlocked) throw new Error(`SPAM_ABORT: ${spamBlocked.message}`);
    return;
  }
}
async function acquireItemSlot() {
  if (spamBlocked) return false;
  const now = Date.now();
  const startAt = Math.max(now, nextItemAt);
  nextItemAt = startAt + ITEM_GAP_MS;
  if (startAt > now) {
    console.log(`  [item-gap ${nowIso()}] waiting ${Math.ceil((startAt - now) / 1000)}s before next item`);
    await sleep(startAt - now);
  }
  return !spamBlocked;
}

function writeJsonAtomic(file, obj) {
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, file);
}

function loadState() {
  try {
    const s = JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
    if (s && typeof s === "object" && s.items) return s;
  } catch {}
  return { updatedAt: null, items: {} };
}
let state = loadState();
function saveState() {
  state.updatedAt = nowIso();
  writeJsonAtomic(STATE_PATH, state);
}

function runPool(items, limit, worker) {
  let next = 0;
  const results = new Array(items.length);
  async function lane() {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  return Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane)).then(() => results);
}

function execFileAsync(file, args, opts) {
  return new Promise((resolve) => {
    execFile(file, args, opts, (err, stdout, stderr) => {
      resolve({ err, stdout: String(stdout || ""), stderr: String(stderr || "") });
    });
  });
}

function listItem(item) {
  let xml = "";
  let lastErr = "";
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    try {
      xml = execFileSync(CURL, [
        "-sS", "-L", "--location-trusted", "--max-time", "180",
        "-H", `authorization: LOW ${CREDS.key}:${CREDS.secret}`,
        `https://s3.us.archive.org/${encodeURIComponent(item)}?list`,
      ], { encoding: "utf8", timeout: 200000 });
    } catch (e) {
      lastErr = sanitizeError(e);
      if (attempt < 8) sleepSync(3000 * attempt);
      continue;
    }
    if (/<Code>NoSuchBucket<\/Code>/.test(xml)) return null;
    if (/<ListBucketResult/.test(xml)) {
      const out = new Map();
      for (const m of xml.matchAll(/<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g)) {
        out.set(m[1], Number(m[2]));
      }
      // Archive's S3 list endpoint occasionally returns an empty bucket
      // transiently while reindexing an existing item. Before treating an
      // empty listing as a brand-new item, confirm via the metadata API.
      if (out.size === 0) {
        for (let check = 1; check <= 4; check += 1) {
          try {
            const meta = execFileSync(CURL, [
              "-sS", "-L", "--max-time", "30",
              `https://archive.org/metadata/${encodeURIComponent(item)}`,
            ], { encoding: "utf8", timeout: 40000 });
            const j = JSON.parse(meta);
            if (Array.isArray(j.files) && j.files.length > 0) {
              if (check < 4) {
                sleepSync(6000);
                continue;
              }
              // Metadata confirms the item exists but S3 listing stayed empty:
              // synthesize the listing from metadata so we never re-PUT files.
              const synth = new Map();
              for (const f of j.files) {
                if (f.name && f.size != null) synth.set(f.name, Number(f.size));
              }
              console.log(`  [s3-empty-meta-fallback] ${item}: metadata has ${synth.size} file(s); using metadata listing`);
              return synth;
            }
          } catch {}
          if (check < 4) sleepSync(6000);
        }
      }
      return out;
    }
    const codeMatch = xml.match(/<Code>([^<]+)<\/Code>/);
    lastErr = sanitizeText(codeMatch ? codeMatch[1] : xml.slice(0, 160).replace(/\s+/g, " "));
    // SlowDown / 5xx-style transient S3 responses are retried
    if (attempt < 8) sleepSync(Math.min(15000, 3000 * attempt));
  }
  throw new Error("S3 list failed after retries: " + lastErr);
}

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
  const lessonOrder = new Map();
  plan.units.forEach((u, ui) => {
    unitOrder.set(u.code, ui);
    for (const l of u.lessons || []) lessonOrder.set(`${u.code}:${l.number}`, l.number);
  });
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

async function curlUpload(item, title, entry, itemSizeHint) {
  const key = `${item}/${entry.folder}/${entry.name}`;
  const url = `https://s3.us.archive.org/${encodeKey(key)}`;
  const token = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
  const bodyFile = path.join(os.tmpdir(), `ia-put-${token}.txt`);
  const headerFile = path.join(os.tmpdir(), `ia-put-${token}.hdr`);
  const cleanup = () => {
    for (const f of [bodyFile, headerFile]) {
      try { if (fs.existsSync(f)) fs.unlinkSync(f); } catch {}
    }
  };
  const maxAttempts = 8;
  let lastStatus = "ERR";
  let attempt = 1;
  while (attempt <= maxAttempts) {
    if (spamBlocked) {
      entry._uploadError = "skipped after Archive spam abort";
      cleanup();
      return "SPAM";
    }
    const probeGated = ratePauseCount > 0;
    if (probeGated) await acquireRateProbe();
    try {
      try {
        await acquireUploadSlot(`upload ${item}`);
      } catch (e) {
        if (e && /SPAM_ABORT/.test(e.message)) {
          entry._uploadError = "skipped after Archive spam abort";
          cleanup();
          return "SPAM";
        }
        throw e;
      }
      const args = [
        "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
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
      const { err: curlErr, stdout, stderr } = await execFileAsync(CURL, args, { encoding: "utf8", timeout: 340000, maxBuffer: 1024 * 1024 });
      const rawStatus = String(stdout || "").trim();
      const statusMatch = rawStatus.match(/(\d{3})\s*$/);
      const status = statusMatch ? statusMatch[1] : rawStatus || "ERR";
      lastStatus = status;
      let fullBody = "";
      let headerText = "";
      try { if (fs.existsSync(bodyFile)) fullBody = fs.readFileSync(bodyFile, "utf8"); } catch {}
      try { if (fs.existsSync(headerFile)) headerText = fs.readFileSync(headerFile, "utf8"); } catch {}
      cleanup();
      const bodySnippet = sanitizeText(fullBody.replace(/\s+/g, " ").trim().slice(0, 500));
      if (status === "200" || status === "201") {
        noteRateSuccess();
        return status;
      }

      if (/appears to be spam/i.test(fullBody) || /appears to be spam/i.test(headerText)) {
        const message = `Archive spam block (HTTP ${status}): ${bodySnippet.slice(0, 240)}`;
        spamBlocked = {
          at: nowIso(),
          item,
          name: `${entry.folder}/${entry.name}`,
          status,
          message,
          body: bodySnippet,
          headers: sanitizeText(headerText.replace(/\r/g, "").trim().slice(0, 2000)),
        };
        entry._uploadError = message;
        entry._spamTrigger = true;
        console.log(`  [SPAM ABORT ${spamBlocked.at}] ${item} ${spamBlocked.name}: ${message}`);
        console.log("  [SPAM ABORT] stopping all uploads immediately; exit code 3 (no retry during cooldown)");
        return "SPAM";
      }

      // Retry transient/race responses: network errors (empty/ERR/000/100),
      // 400 (initialization race), 408, 409 (bucket creation race), 429 and 5xx.
      // Other client errors abort.
      const retryable = status === "ERR" || status === "000" || status === "100" || status === "400" || status === "408" || status === "409" || status === "429" || /^5/.test(status);
      if (!retryable) {
        entry._uploadError = `http ${status}${bodySnippet ? " " + bodySnippet : ""}`;
        return status;
      }
      const stderrSnippet = sanitizeText(String(stderr || (curlErr && curlErr.message) || "").replace(/\s+/g, " ").trim()).slice(0, 180);
      console.log(`  [retry ${nowIso()}] ${item}/${entry.folder}/${entry.name} attempt=${attempt}/${maxAttempts} status=${status}${bodySnippet ? ` body=${bodySnippet.slice(0, 320)}` : ""}${stderrSnippet ? ` stderr=${stderrSnippet}` : ""}`);
      if (status === "429" || /^5/.test(status)) noteRatePause(status);
      // Archive-wide task queue saturation / SlowDown rate limiting is a
      // temporary global condition, not a per-file error: keep waiting with
      // capped exponential pauses without burning this file's retry budget or
      // hammering PUTs.
      const slowDown = status === "503" || status === "429";
      if (slowDown) continue;
      if (attempt >= maxAttempts) {
        entry._uploadError = `http ${status}${bodySnippet ? " " + bodySnippet : ""}`;
        return status;
      }
      const base = status === "409" || status === "400" ? 3500 : 2500;
      await sleep(Math.min(15000, base * attempt) + Math.floor(Math.random() * 800));
      attempt += 1;
    } finally {
      if (probeGated) releaseRateProbe();
    }
  }
  cleanup();
  return lastStatus;
}

async function downloadMd5(url) {
  const res = await fetch(url, { redirect: "follow", headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return md5(buf);
}

function downloadUrl(item, entry) {
  return `https://archive.org/download/${encodeURIComponent(item)}/${encodeKey(`${entry.folder}/${entry.name}`)}`;
}

async function verifyEntry(item, entry, maxAttempts = 4) {
  const url = downloadUrl(item, entry);
  const report = { url, remoteMd5: null, verified: false, error: null };
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const remoteMd5 = await downloadMd5(`${url}?cb=${Date.now()}&a=${attempt}&r=${Math.random().toString(36).slice(2)}`);
      report.remoteMd5 = remoteMd5;
      if (remoteMd5 === entry.localMd5) {
        report.verified = true;
        report.error = null;
        return report;
      }
      report.error = `md5 mismatch local=${entry.localMd5} remote=${remoteMd5}`;
    } catch (e) {
      report.error = e.message;
    }
    if (attempt < maxAttempts) await sleep(500 * attempt);
  }
  return report;
}

function writeReport(code, item, title, entries, countsExtra) {
  const workdir = path.join(WORKROOT, code);
  const links = entries.map((e) => ({ name: e.name, folder: e.folder, url: downloadUrl(item, e), size: e.size }));
  writeJsonAtomic(path.join(workdir, "links.json"), links);
  const kindCounts = { memo: 0, module: 0, lesson: 0 };
  for (const e of entries) kindCounts[e.kind] += 1;
  const st = state.items[code] || {};
  const report = {
    generatedAt: nowIso(),
    code,
    item,
    title,
    counts: {
      total: entries.length,
      memos: kindCounts.memo,
      modules: kindCounts.module,
      lessons: kindCounts.lesson,
      uploaded: countsExtra.uploaded ?? st.uploaded ?? 0,
      skipped: entries.filter((e) => e.status === "existing" || e.status === "skipped-match").length,
      verified: entries.filter((e) => e.verified).length,
      failedUpload: countsExtra.failedUpload ?? st.failedUpload ?? 0,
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
      status: e.status || (e.verified ? "verified" : "uploaded-pending-verify"),
      verifyError: e.verifyError ? sanitizeText(e.verifyError) : e.error ? sanitizeText(e.error) : null,
    })),
  };
  writeJsonAtomic(path.join(workdir, "archive-report.json"), report);
  return report;
}

function refreshTrio() {
  if (NO_REFRESH) return;
  for (const script of ["build-archive-drive-index.cjs", "make-links-docx.cjs", "drive-index.cjs"]) {
    try {
      const out = execFileSync(process.execPath, [path.join(ROOT, "scripts", script)], { cwd: ROOT, encoding: "utf8", timeout: 240000 });
      const summary = out.split(/\r?\n/).filter(Boolean).slice(0, 1).join(" ");
      console.log(`  [refresh ${nowIso()}] ${script}: ${summary.slice(0, 200)}`);
    } catch (e) {
      console.log(`  [refresh ${nowIso()}] ${script} FAILED: ${String(e.message).slice(0, 200)}`);
    }
  }
}

function taskFromSlug(v, countsByCode) {
  return {
    code: v.code,
    item: v.archiveItem,
    title: v.title || `${v.archiveItem} lessons`,
    _count: countsByCode.get(v.code) || 0,
  };
}

async function uploadTask(task, entriesByCode) {
  const { code, item, title } = task;
  const workdir = path.join(WORKROOT, code);
  const startedAt = nowIso();
  console.log(`\n[upload] ${code} -> ${item} (${startedAt})`);
  const entries = buildEntries(code);
  entriesByCode.set(code, entries);
  console.log(`  local files=${entries.length}`);

  const existing = listItem(item);
  let freshItem = false;
  if (!existing) {
    freshItem = true;
    console.log("  new item");
  } else {
    console.log(`  existing item objects=${existing.size} -> compatibility check`);
    const expectedKeys = new Set(entries.map((e) => `${e.folder}/${e.name}`));
    const expectedStems = [...expectedKeys].map((k) => k.replace(/\.pdf$/i, ""));
    const isArchiveOwn = (key) => {
      if (expectedKeys.has(key)) return true;
      if (key.startsWith(`${item}_`) || key === "__ia_thumb.jpg") return true;
      return expectedStems.some((stem) => key.startsWith(`${stem}_`));
    };
    const unknown = [...existing.keys()].filter((k) => !isArchiveOwn(k));
    if (unknown.length > 0) {
      throw new Error(`CONFLICT_FOREIGN: ${item} has ${unknown.length} unrelated object(s), e.g. ${unknown.slice(0, 3).join(" | ")}`);
    }
    for (const e of entries) {
      const key = `${e.folder}/${e.name}`;
      if (!existing.has(key)) continue;
      if (existing.get(key) !== e.size) {
        throw new Error(`CONFLICT_SIZE: ${item}/${key} remote=${existing.get(key)} local=${e.size}`);
      }
      e.status = "existing";
    }
    console.log(`  existing expected files=${entries.filter((e) => e.status === "existing").length}`);
  }

  const pending = entries.filter((e) => !e.status);
  let uploaded = 0;
  let failedUpload = 0;
  const itemSizeHint = entries.reduce((a, e) => a + e.size, 0);
  console.log(`  uploading ${pending.length} pending file(s), concurrency=${UPLOAD_CONCURRENCY}`);
  if (pending.length > 0 && spamBlocked) {
    for (const e of pending) {
      e.status = "skipped-spam";
      e.error = "skipped: Archive spam block already active";
    }
  } else if (pending.length > 0) {
    const first = pending.shift();
    const firstStatus = await curlUpload(item, title, first, itemSizeHint);
    if (firstStatus === "200" || firstStatus === "201") {
      first.status = "uploaded";
      uploaded += 1;
      console.log(`  first file uploaded: ${first.name} (${nowIso()})`);
    } else if (firstStatus === "SPAM") {
      if (first._spamTrigger) {
        first.status = "upload-failed";
        first.error = first._uploadError || "Archive spam block";
        failedUpload += 1;
        console.log(`  FAIL first ${first.name}: ${first.error}`);
      } else {
        first.status = "skipped-spam";
        first.error = first._uploadError || "skipped after Archive spam abort";
      }
    } else {
      first.status = "upload-failed";
      first.error = first._uploadError || `http ${firstStatus}`;
      failedUpload += 1;
      console.log(`  FAIL first ${first.name}: ${first.error}`);
    }
    const skipRest = Boolean(spamBlocked) || firstStatus === "SPAM";
    if (!skipRest && pending.length > 0) {
      let done = 1;
      const totalNew = entries.length - entries.filter((x) => x.status === "existing").length;
      await runPool(pending, UPLOAD_CONCURRENCY, async (e) => {
        if (spamBlocked) {
          e.status = "skipped-spam";
          e.error = "skipped after Archive spam abort";
          return;
        }
        const st = await curlUpload(item, title, e, itemSizeHint);
        done++;
        if (st === "200" || st === "201") {
          e.status = "uploaded";
          uploaded += 1;
        } else if (st === "SPAM") {
          if (e._spamTrigger) {
            e.status = "upload-failed";
            e.error = e._uploadError || "Archive spam block";
            failedUpload += 1;
            console.log(`  FAIL ${e.name}: ${e.error}`);
          } else {
            e.status = "skipped-spam";
            e.error = e._uploadError || "skipped after Archive spam abort";
          }
        } else {
          e.status = "upload-failed";
          e.error = e._uploadError || `http ${st}`;
          failedUpload += 1;
          console.log(`  FAIL ${e.name}: ${e.error}`);
        }
        if (done % 15 === 0 || done === totalNew) {
          console.log(`  upload ${code} ${done}/${totalNew} newlyUploaded=${uploaded} failed=${failedUpload} (${nowIso()})`);
        }
      });
    }
  }
  if (spamBlocked) {
    for (const e of entries) {
      if (!e.status) {
        e.status = "skipped-spam";
        e.error = "skipped after Archive spam abort";
      }
    }
  }

  // Archive.org occasionally answers a PUT with HTTP 200 while the queued
  // ingest task is later dropped under global queue pressure. Treat 200/201 as
  // tentative: re-list the item and repair anything that did not land before
  // moving on to the next item.
  if (!spamBlocked && uploaded > 0) {
    let remote = null;
    let confirmed = false;
    let repairRounds = 0;
    let noProgressRounds = 0;
    const checkRemote = () => {
      const listed = listItem(item);
      remote = listed || new Map();
      for (const e of entries) {
        const key = `${e.folder}/${e.name}`;
        if (!remote.has(key)) continue;
        const remoteSize = remote.get(key);
        if (remoteSize !== e.size) {
          throw new Error(
            `CONFLICT_SIZE_AFTER_UPLOAD: ${item}/${key} remote=${remoteSize} local=${e.size}`,
          );
        }
      }
      return entries.filter((e) => {
        if (e.status === "upload-failed" || e.status === "skipped-spam") return false;
        return !remote.has(`${e.folder}/${e.name}`);
      });
    };

    await sleep(8000);
    let missing = checkRemote();
    if (missing.length > 0) {
      await sleep(5000);
      missing = checkRemote();
    }
    if (missing.length === 0) {
      confirmed = true;
    } else {
      console.log(
        `  [confirm ${nowIso()}] ${code} -> ${item}: ${missing.length}/${entries.length} uploaded file(s) missing on remote; rechecking before repairing`,
      );
      // Archive often lags the item listing while its queued derive tasks
      // run; PUT-ing again that early just queues duplicate tasks.
      await sleep(25000);
      missing = checkRemote();
      if (missing.length === 0) {
        confirmed = true;
        console.log(
          `  [confirm ${nowIso()}] ${code} -> ${item}: all ${entries.length} files confirmed on remote (late listing)`,
        );
      } else {
        console.log(
          `  [confirm ${nowIso()}] ${code} -> ${item}: still missing=${missing.length}; repairing`,
        );
      }
    }

    while (!spamBlocked && !confirmed && repairRounds < 10 && noProgressRounds < 3) {
      const before = missing.length;
      let repaired = 0;
      await runPool(missing, UPLOAD_CONCURRENCY, async (e) => {
        if (spamBlocked) return;
        const st = await curlUpload(item, title, e, itemSizeHint);
        if (st === "200" || st === "201") {
          delete e.error;
          repaired += 1;
        } else if (st === "SPAM") {
          if (e._spamTrigger) {
            e.status = "upload-failed";
            e.error = e._uploadError || "Archive spam block";
            failedUpload += 1;
          } else {
            e.status = "skipped-spam";
            e.error = e._uploadError || "skipped after Archive spam abort";
          }
        } else {
          e.status = "upload-failed";
          e.error = e._uploadError || `http ${st}`;
          failedUpload += 1;
        }
      });
      repairRounds += 1;
      if (spamBlocked) break;
      await sleep(5000);
      missing = checkRemote();
      if (missing.length === 0) {
        confirmed = true;
        if (failedUpload === 0) {
          console.log(
            `  [confirm ${nowIso()}] ${code} -> ${item}: all ${entries.length} files confirmed on remote after repair`,
          );
        } else {
          console.log(
            `  [confirm ${nowIso()}] ${code} -> ${item}: no uploaded files missing after repair, but failedUpload=${failedUpload}`,
          );
        }
        break;
      }
      console.log(
        `  [confirm ${nowIso()}] ${code} -> ${item}: repair round ${repairRounds} repaired=${repaired} stillMissing=${missing.length}`,
      );
      // "repaired" counts re-PUTs, not progress. Only a shrinking missing
      // set means progress; a flat missing set across rounds means Archive
      // is only lagging, and more PUTs just queue duplicate derive tasks.
      if (missing.length >= before) noProgressRounds += 1;
      else noProgressRounds = 0;
      if (missing.length >= before && noProgressRounds < 3) {
        // listing lag: wait and re-check before spending another repair round
        await sleep(45000);
        missing = checkRemote();
        if (missing.length === 0) {
          confirmed = true;
          console.log(
            `  [confirm ${nowIso()}] ${code} -> ${item}: all ${entries.length} files confirmed on remote (late listing after wait)`,
          );
          break;
        }
        console.log(
          `  [confirm ${nowIso()}] ${code} -> ${item}: recheck after wait missing=${missing.length}`,
        );
      }
    }

    if (!spamBlocked && !confirmed && remote) {
      for (const e of entries) {
        if (e.status === "uploaded" && !remote.has(`${e.folder}/${e.name}`)) {
          e.status = "upload-failed";
          e.error = "uploaded but not present on remote after confirmation";
          failedUpload += 1;
        }
      }
      console.log(
        `  [confirm ${nowIso()}] ${code} -> ${item}: gave up confirming after ${repairRounds} repair round(s); marked incomplete`,
      );
    }
  }

  const blocked = Boolean(spamBlocked);
  const skippedSpam = entries.filter((e) => e.status === "skipped-spam").length;
  const partial = writeReport(code, item, title, entries, { uploaded, failedUpload });
  // If every entry actually exists on the remote listing, the upload did not
  // fail even when the confirmation loop gave up (e.g. transient listing lag).
  if (!blocked) {
    const finalRemote = typeof remote !== "undefined" && remote instanceof Map ? remote : listItem(item);
    if (finalRemote) {
      const stillMissing = entries.filter(
        (e) =>
          e.status !== "upload-failed" &&
          e.status !== "skipped-spam" &&
          !finalRemote.has(`${e.folder}/${e.name}`),
      );
      if (stillMissing.length === 0 && failedUpload > 0) {
        for (const e of entries) {
          if (e.status === "upload-failed" && finalRemote.has(`${e.folder}/${e.name}`)) {
            if (finalRemote.get(`${e.folder}/${e.name}`) === e.size) {
              delete e.error;
              e.status = "uploaded";
              failedUpload -= 1;
            }
          }
        }
        console.log(
          `  [confirm ${nowIso()}] ${code} -> ${item}: uploaded file(s) reconciled after confirm gave up; failedUpload=${failedUpload}`,
        );
      }
    }
  }
  state.items[code] = {
    code,
    item,
    title,
    status: blocked ? "spam-blocked" : failedUpload > 0 ? "upload-incomplete" : "uploaded",
    total: entries.length,
    uploaded,
    skipped: partial.counts.skipped,
    skippedSpam,
    verified: entries.filter((e) => e.verified).length,
    failedUpload,
    startedAt,
    uploadedAt: nowIso(),
    ...(blocked ? { lastSpamAt: spamBlocked.at, error: spamBlocked.message } : {}),
  };
  if (blocked) {
    state.lastSpamAt = spamBlocked.at;
    state.lastSpam = {
      at: spamBlocked.at,
      item: spamBlocked.item,
      name: spamBlocked.name,
      status: spamBlocked.status,
      message: spamBlocked.message,
    };
  }
  saveState();
  if (blocked) {
    console.log(`  [upload blocked] ${code} -> ${item} total=${entries.length} newlyUploaded=${uploaded} existing=${partial.counts.skipped} failed=${failedUpload} skippedSpam=${skippedSpam} (${nowIso()})`);
  } else {
    console.log(`  [upload done] ${code} -> ${item} total=${entries.length} newlyUploaded=${uploaded} existing=${partial.counts.skipped} failed=${failedUpload} (${nowIso()})`);
  }
  return { task, entries, uploadedAt: state.items[code].uploadedAt, spamBlocked: blocked };
}

async function main() {
  const slugMap = JSON.parse(fs.readFileSync(SLUG_MAP_PATH, "utf8"));
  const items = Object.values(slugMap.items || {}).filter((v) => v && v.code && v.archiveItem);
  const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
  const countsByCode = new Map((idx.specialties || []).map((s) => [s.code, (s.counts || {}).total || 0]));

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
    tasks = items.filter((v) => wanted.has(v.code)).map((v) => taskFromSlug(v, countsByCode));
  } else {
    tasks = items.filter((v) => !isFullyVerified(v)).map((v) => taskFromSlug(v, countsByCode));
    tasks.sort((a, b) => a._count - b._count || a.code.localeCompare(b.code));
    if (LIMIT > 0) tasks = tasks.slice(0, LIMIT);
  }

  console.log(`batch publish start ${nowIso()} tasks=${tasks.length} totalFiles=${tasks.reduce((a, t) => a + t._count, 0)}`);
  console.log(`config itemConcurrency=${ITEM_CONCURRENCY} uploadConcurrency=${UPLOAD_CONCURRENCY} uploadIntervalMs=${UPLOAD_INTERVAL_MS} itemGapSec=${ITEM_GAP_MS / 1000} verifyConcurrency=${VERIFY_CONCURRENCY} refreshEvery=${REFRESH_EVERY} noRefresh=${NO_REFRESH} deferVerify=${DEFER_VERIFY} abortOnSpam=true exitCode=3`);
  if (INITIAL_SPAM_PAUSE_MIN > 0) {
    console.log(`initial upload pause=${INITIAL_SPAM_PAUSE_MIN}m until ${new Date(spamPauseUntil).toISOString()}`);
  }
  const totalUploadConcurrency = ITEM_CONCURRENCY * UPLOAD_CONCURRENCY;
  if (totalUploadConcurrency > 11) {
    console.log(`WARNING: total upload concurrency=${totalUploadConcurrency} (itemConcurrency=${ITEM_CONCURRENCY} x uploadConcurrency=${UPLOAD_CONCURRENCY}) exceeds Archive x-concurrency-limit 11.`);
  } else if (totalUploadConcurrency > 9) {
    console.log(`WARNING: total upload concurrency=${totalUploadConcurrency} leaves little headroom under Archive x-concurrency-limit 11; throttle risk.`);
  }

  const entriesByCode = new Map();
  const uploadQueue = [];
  const retryQueue = [];
  const uploadErrors = [];
  let uploadsDone = false;
  let verifiedCount = 0;
  let sinceRefresh = 0;
  let lastRefreshAt = Date.now();

  const finalize = (entry) => {
    if (entry.finalized) return;
    entry.finalized = true;
    const { task, entries } = entry;
    const report = writeReport(task.code, task.item, task.title, entries, {});
    state.items[task.code] = {
      ...(state.items[task.code] || {}),
      code: task.code,
      item: task.item,
      title: task.title,
      status: "verified",
      total: entries.length,
      uploaded: report.counts.uploaded,
      skipped: report.counts.skipped,
      verified: report.counts.verified,
      failedUpload: report.counts.failedUpload,
      verifiedAt: nowIso(),
    };
    saveState();
    verifiedCount++;
    sinceRefresh++;
    console.log(`  [verified] ${task.code} -> ${task.item}: ${report.counts.verified}/${entries.length} (totalVerifiedTasks=${verifiedCount})`);
    if (REFRESH_EVERY > 0 && (sinceRefresh >= REFRESH_EVERY || Date.now() - lastRefreshAt > 120000)) {
      sinceRefresh = 0;
      lastRefreshAt = Date.now();
      refreshTrio();
    }
  };

  const markIncomplete = (entry, reason) => {
    if (entry.finalized) return;
    entry.finalized = true;
    const { task, entries } = entry;
    const report = writeReport(task.code, task.item, task.title, entries, {});
    const unv = entries.filter((e) => !e.verified);
    state.items[task.code] = {
      ...(state.items[task.code] || {}),
      code: task.code,
      item: task.item,
      title: task.title,
      status: "incomplete",
      total: entries.length,
      uploaded: report.counts.uploaded,
      skipped: report.counts.skipped,
      verified: report.counts.verified,
      failedUpload: report.counts.failedUpload,
      lastError: unv[0]?.verifyError || unv[0]?.error || reason || null,
      reason,
      checkedAt: nowIso(),
    };
    saveState();
    console.log(`  [incomplete] ${task.code} -> ${task.item}: verified=${report.counts.verified}/${entries.length} reason=${reason}`);
  };

  // ---------------- Upload workers (items paced serially by default) ----------------
  const skippedTasks = [];
  const uploadPromise = runPool(tasks, ITEM_CONCURRENCY, async (task) => {
    if (spamBlocked) {
      skippedTasks.push(task.code);
      console.log(`[item skip] ${task.code} -> ${task.item}: skipped because Archive spam block is active (${nowIso()})`);
      return { task, skipped: true, spamBlocked: true };
    }
    const slot = await acquireItemSlot();
    if (!slot || spamBlocked) {
      skippedTasks.push(task.code);
      console.log(`[item skip] ${task.code} -> ${task.item}: skipped because Archive spam block is active (${nowIso()})`);
      return { task, skipped: true, spamBlocked: true };
    }
    console.log(`\n[item start] ${task.code} files=${task._count} slug=${task.item} (${nowIso()})`);
    try {
      const res = await uploadTask(task, entriesByCode);
      if (res.spamBlocked || spamBlocked) {
        console.log(`  [spam-queue] ${task.code} -> ${task.item}: not queued for verification after spam abort`);
        return res;
      }
      uploadQueue.push({ task, entries: res.entries, uploadedAt: Date.now(), attempts: 0, firstAttemptAt: null, finalized: false });
      return res;
    } catch (e) {
      const message = sanitizeText(e && e.message ? e.message : e);
      uploadErrors.push({ ...task, error: message });
      state.items[task.code] = {
        code: task.code,
        item: task.item,
        title: task.title,
        status: "error",
        total: task._count,
        verified: 0,
        uploaded: 0,
        skipped: 0,
        failedUpload: 0,
        errorAt: nowIso(),
        error: message,
      };
      saveState();
      console.log(`  [upload ERROR] ${task.code} -> ${task.item}: ${message}`);
      return { error: message };
    } finally {
      if (ITEM_GAP_MS > 0 && !spamBlocked) {
        nextItemAt = Math.max(nextItemAt, Date.now() + ITEM_GAP_MS);
        console.log(`  [item-gap ${nowIso()}] next item waits >=${Math.round(ITEM_GAP_MS / 1000)}s after ${task.code}`);
      }
    }
  }).then(() => {
    uploadsDone = true;
    console.log(`\n########## UPLOAD PHASE COMPLETE errors=${uploadErrors.length}${spamBlocked ? ` spamBlocked=true skippedTasks=${skippedTasks.length}` : ""} (${nowIso()}) ##########`);
  });

  // ---------------- Verifier loop running alongside uploads (or after with --defer-verify) ----------------
  let verifyPhaseLogged = false;
  while (true) {
    if (DEFER_VERIFY && !uploadsDone) {
      await sleep(2000);
      continue;
    }
    if (DEFER_VERIFY && !verifyPhaseLogged) {
      verifyPhaseLogged = true;
      console.log(`\n########## VERIFY PHASE START ${nowIso()} queued=${uploadQueue.length} retry=${retryQueue.length} ##########`);
    }
    const now = Date.now();
    let candidate = null;
    for (let i = 0; i < uploadQueue.length; i += 1) {
      if (now - uploadQueue[i].uploadedAt >= 15000) {
        candidate = uploadQueue.splice(i, 1)[0];
        break;
      }
    }
    if (!candidate) {
      for (let i = 0; i < retryQueue.length; i += 1) {
        if (retryQueue[i].nextAt <= now) {
          candidate = retryQueue.splice(i, 1)[0];
          break;
        }
      }
    }
    if (candidate) {
      const { task, entries } = candidate;
      candidate.attempts = (candidate.attempts || 0) + 1;
      if (!candidate.firstAttemptAt) candidate.firstAttemptAt = Date.now();
      const activeUnverified = entries.filter((e) => !e.verified && e.status !== "upload-failed");
      console.log(`\n[verify] ${task.code} -> ${task.item} attempt=${candidate.attempts} unverified=${activeUnverified.length}/${entries.length} (${nowIso()})`);
      let done = 0;
      if (activeUnverified.length > 0) {
        await runPool(activeUnverified, VERIFY_CONCURRENCY, async (e) => {
          const v = await verifyEntry(task.item, e, candidate.attempts === 1 ? 2 : 3);
          e.url = v.url;
          e.remoteMd5 = v.remoteMd5;
          e.verified = v.verified;
          if (v.error) e.verifyError = v.error;
          else delete e.verifyError;
          done++;
          if (done % 30 === 0 || done === activeUnverified.length) {
            console.log(`  verify ${task.code} ${done}/${activeUnverified.length} verified=${entries.filter((x) => x.verified).length}/${entries.length} (${nowIso()})`);
          }
        });
      }
      const allVerified = entries.length > 0 && entries.every((e) => e.verified);
      if (allVerified) {
        finalize(candidate);
      } else {
        const uploadFailed = entries.filter((e) => e.status === "upload-failed");
        const remaining = entries.filter((e) => !e.verified && e.status !== "upload-failed");
        const mismatch = remaining.find((e) => e.verifyError && /md5 mismatch/i.test(e.verifyError));
        const timedOut = candidate.attempts >= 30 || Date.now() - candidate.firstAttemptAt > 15 * 60 * 1000;
        if (uploadFailed.length > 0) {
          markIncomplete(candidate, `upload-failed files=${uploadFailed.length} sample=${uploadFailed[0].error || "unknown"}`);
        } else if (mismatch) {
          markIncomplete(candidate, `md5 mismatch at ${mismatch.folder}/${mismatch.name}: ${mismatch.verifyError}`);
        } else if (timedOut) {
          markIncomplete(candidate, `timeout waiting for Archive availability remaining=${remaining.length} sample=${remaining[0]?.verifyError || "unknown"}`);
        } else {
          const delay = Math.min(45000, 12000 + candidate.attempts * 3500);
          candidate.nextAt = Date.now() + delay;
          retryQueue.push(candidate);
          console.log(`  retry ${task.code} in ${Math.round(delay / 1000)}s remaining=${remaining.length} sample=${remaining[0]?.verifyError || "unknown"} (${nowIso()})`);
        }
      }
      continue;
    }
    if (uploadsDone && uploadQueue.length === 0 && retryQueue.length === 0) break;
    await sleep(2000);
  }
  await uploadPromise;
  saveState();
  refreshTrio();
  saveState();

  const spamAborted = Boolean(spamBlocked);
  const incomplete = Object.values(state.items).filter((s) => tasks.some((t) => t.code === s.code) && s.status !== "verified" && s.status !== "uploaded-pending-verify");
  console.log(`\n########## ALL DONE ${nowIso()} ##########`);
  console.log(`tasks=${tasks.length} verifiedNow=${verifiedCount} uploadErrors=${uploadErrors.length} totalVerifiedItemsInRun=${Object.values(state.items).filter((s) => tasks.some((t) => t.code === s.code) && s.status === "verified").length}`);
  if (spamAborted) {
    console.log(`\n########## SPAM ABORT ${spamBlocked.at} ##########`);
    console.log(`SPAM ABORT item=${spamBlocked.item} file=${spamBlocked.name} status=${spamBlocked.status}`);
    console.log(`SPAM ABORT message=${spamBlocked.message}`);
    console.log(`SPAM ABORT body=${spamBlocked.body}`);
    console.log(`SPAM ABORT headers=${spamBlocked.headers.replace(/\s+/g, " ").slice(0, 1200)}`);
    console.log(`SPAM ABORT priorVerifiedInRun=${verifiedCount} skippedTasks=${skippedTasks.length} totalVerifiedItemsInState=${Object.values(state.items).filter((s) => s.status === "verified").length}`);
    process.exit(3);
  }
  if (uploadErrors.length > 0) {
    console.log("upload errors:");
    for (const u of uploadErrors) console.log(`  ${u.code} -> ${u.item}: ${u.error}`);
  }
  const badStates = Object.values(state.items).filter((s) => tasks.some((t) => t.code === s.code) && s.status !== "verified");
  if (badStates.length > 0) {
    console.log("non-verified items:");
    for (const s of badStates) console.log(`  ${s.code} -> ${s.item}: status=${s.status} verified=${s.verified}/${s.total} ${s.reason || s.error || ""}`);
  }
  if (uploadErrors.length > 0 || badStates.length > 0) process.exit(2);
}

main().catch((e) => {
  console.error("BATCH FATAL:", sanitizeText(e && e.stack ? e.stack : e));
  process.exit(1);
});

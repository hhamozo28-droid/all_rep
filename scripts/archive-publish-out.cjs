#!/usr/bin/env node
/**
 * Publishes a specialty's generated out/ tree to an Internet Archive item.
 * - Conflict check before creating/overwriting anything.
 * - Never re-PUTs an existing file: matches are skipped, mismatches abort.
 * - Verifies every file by downloading it and comparing MD5 with the local file.
 *
 * Usage: node scripts/archive-publish-out.cjs --code INT2401 --item int2401
 *        node scripts/archive-publish-out.cjs --code MME1202 --item forklift-operation --title "Forklift Operation - Lessons and Plans"
 * The --item value is the public Archive.org identifier/slug; use a descriptive
 * non-specialty-code name and never reuse an unrelated existing item.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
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

function arg(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : null;
}

const CODE = (arg("--code") || "").toUpperCase();
const ITEM = arg("--item");
const TITLE = arg("--title") || null;
if (!CODE || !ITEM) {
  console.error("usage: node archive-publish-out.cjs --code CODE --item ITEM [--title ASCII_TITLE]");
  process.exit(2);
}
if (!/^[a-z0-9][a-z0-9._-]{4,99}$/.test(ITEM)) {
  console.error(`invalid Archive identifier/slug: ${ITEM} (use 5-100 lowercase ASCII letters, digits, dot, dash, underscore)`);
  process.exit(2);
}
if (TITLE && !/^[\x20-\x7e]+$/.test(TITLE)) {
  console.error("--title must be printable ASCII for the S3 metadata header");
  process.exit(2);
}

const env = readEnv();
if (!env.ARCHIVE_ACCESS_KEY_ID || !env.ARCHIVE_SECRET_ACCESS_KEY) {
  console.error("Missing ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY in .env.local");
  process.exit(1);
}
const CREDS = { key: env.ARCHIVE_ACCESS_KEY_ID, secret: env.ARCHIVE_SECRET_ACCESS_KEY };

const WORKDIR = path.join(ROOT, "skills", "lesson-memo-generator", "work", CODE);
const OUTDIR = path.join(WORKDIR, "out");

const sleep = (ms) => {
  const sab = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(sab), 0, 0, ms);
};
const md5 = (buf) => crypto.createHash("md5").update(buf).digest("hex");
const encodeKey = (key) => key.split("/").map(encodeURIComponent).join("/");

function listItem() {
  const args = [
    "-sS", "-L", "--location-trusted", "--max-time", "180",
    "-H", `authorization: LOW ${CREDS.key}:${CREDS.secret}`,
    `https://s3.us.archive.org/${encodeURIComponent(ITEM)}?list`,
  ];
  let xml;
  try {
    xml = execFileSync(CURL, args, { encoding: "utf8", timeout: 200000 });
  } catch (e) {
    throw new Error("S3 list failed: " + String(e.message).slice(0, 200));
  }
  if (/<Code>NoSuchBucket<\/Code>/.test(xml)) return null;
  const out = new Map();
  for (const m of xml.matchAll(/<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g)) {
    out.set(m[1], Number(m[2]));
  }
  return out;
}

function curlUpload(entry) {
  const key = `${ITEM}/${entry.folder}/${entry.name}`;
  const url = `https://s3.us.archive.org/${encodeKey(key)}`;
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    let status = "ERR";
    try {
      status = execFileSync(CURL, [
        "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
        "-H", `authorization: LOW ${CREDS.key}:${CREDS.secret}`,
        "-H", "x-archive-auto-make-bucket: 1",
        "-H", "x-archive-queue-derive: 0",
        "-H", `x-archive-meta-title: ${TITLE || `${ITEM} lessons`}`,
        "-H", "x-archive-meta-language: ara",
        "-H", "x-archive-meta-mediatype: texts",
        "-H", "x-archive-meta-collection: opensource",
        "-H", "Content-Type: application/pdf",
        "--upload-file", entry.localPath,
        "-w", "%{http_code}",
        "-o", os.platform() === "win32" ? "NUL" : "/dev/null",
        url,
      ], { encoding: "utf8", timeout: 360000 }).trim();
    } catch (e) {
      console.log(`  upload error (${entry.name}): ${String(e.message).slice(0, 120)}`);
    }
    if (status === "200" || status === "201") return status;
    if (attempt < 12) {
      const wait = ["429", "503"].includes(status) ? 20000 + attempt * 5000 : 8000;
      console.log(`  ${status} on ${entry.name} (attempt ${attempt}/12), waiting ${Math.round(wait / 1000)}s`);
      sleep(wait);
    } else {
      return status;
    }
  }
  return "ERR";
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

function buildOrder() {
  const plan = JSON.parse(fs.readFileSync(path.join(WORKDIR, "plan.json"), "utf8"));
  const unitOrder = new Map();
  const lessonOrder = new Map();
  plan.units.forEach((u, ui) => {
    unitOrder.set(u.code, ui);
    u.lessons.forEach((l, li) => lessonOrder.set(`${u.code}:${l.number}`, li));
  });
  return { unitOrder, lessonOrder };
}

function parseMeta(unit, lesson) {
  const u = unit || "";
  const n = lesson || "";
  const uKey = u;
  const lKey = `${u}:${n}`;
  return { uKey, lKey };
}

function buildEntries() {
  const { unitOrder, lessonOrder } = buildOrder();
  const kinds = [
    { kind: "memo", dir: OUTDIR, folder: "المذكرات", re: new RegExp(`^${CODE}_([A-Z0-9-]+)_L(\\d+)\\.pdf$`, "i") },
    { kind: "module", dir: path.join(OUTDIR, "modules"), folder: "مخططات المقاييس", re: new RegExp(`^${CODE}_([A-Z0-9-]+)_plan_module\\.pdf$`, "i") },
    { kind: "lesson", dir: path.join(OUTDIR, "lessons"), folder: "مخططات الدروس", re: new RegExp(`^${CODE}_([A-Z0-9-]+)_L(\\d+)_plan_lesson\\.pdf$`, "i") },
  ];
  const entries = [];
  for (const k of kinds) {
    if (!fs.existsSync(k.dir)) throw new Error("missing output dir: " + k.dir);
    const files = fs.readdirSync(k.dir).filter((f) => f.toLowerCase().endsWith(".pdf"));
    for (const file of files) {
      const m = file.match(k.re);
      if (!m) throw new Error(`unexpected file name in ${k.kind}: ${file}`);
      const unit = m[1].toUpperCase();
      const lesson = m[2] ? m[2].padStart(2, "0") : null;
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
        sortKey: [unitOrder.has(unit) ? unitOrder.get(unit) : 9999, lessonOrder.has(`${unit}:${lesson}`) ? lessonOrder.get(`${unit}:${lesson}`) : -1, k.kind],
      });
    }
  }
  entries.sort((a, b) => {
    if (a.sortKey[0] !== b.sortKey[0]) return a.sortKey[0] - b.sortKey[0];
    if (a.kind !== b.kind) return ["memo", "module", "lesson"].indexOf(a.kind) - ["memo", "module", "lesson"].indexOf(b.kind);
    if (a.sortKey[1] !== b.sortKey[1]) return a.sortKey[1] - b.sortKey[1];
    return a.name.localeCompare(b.name);
  });
  return entries;
}

async function downloadMd5(url) {
  const res = await fetch(url, { redirect: "follow", headers: { "Cache-Control": "no-cache" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return md5(buf);
}

async function verifyEntry(entry) {
  const url = `https://archive.org/download/${encodeURIComponent(ITEM)}/${encodeKey(`${entry.folder}/${entry.name}`)}`;
  const report = { url, remoteMd5: null, verified: false, error: null };
  for (let attempt = 1; attempt <= 10; attempt += 1) {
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
    const wait = Math.min(15000, 1500 * attempt);
    await new Promise((r) => setTimeout(r, wait));
  }
  return report;
}

async function runPool(items, limit, worker) {
  let next = 0;
  const results = new Array(items.length);
  async function lane() {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
  return results;
}

(async () => {
  const entries = buildEntries();
  const counts = entries.reduce((a, e) => { a[e.kind] = (a[e.kind] || 0) + 1; return a; }, {});
  console.log(`item=${ITEM} code=${CODE} files=${entries.length} memos=${counts.memo || 0} modules=${counts.module || 0} lessons=${counts.lesson || 0}`);

  // 1) Conflict check
  console.log("checking existing item...");
  const existing = listItem();
  if (!existing) {
    console.log("  item does not exist yet -> creating new item");
  } else {
    console.log(`  item exists with ${existing.size} listed object(s)`);
    const expectedKeys = new Set(entries.map((e) => `${e.folder}/${e.name}`));
    const expectedStems = [...expectedKeys].map((k) => k.replace(/\.pdf$/i, ""));
    const isArchiveOwn = (key) => {
      if (expectedKeys.has(key)) return true;
      if (key.startsWith(`${ITEM}_`) || key === "__ia_thumb.jpg") return true;
      return expectedStems.some((stem) => key.startsWith(`${stem}_`));
    };
    const unknown = [...existing.keys()].filter((k) => !isArchiveOwn(k));
    if (unknown.length > 0) {
      console.log(`  foreign object(s) in ${ITEM}: ${unknown.slice(0, 5).join(" | ")}${unknown.length > 5 ? " ..." : ""}`);
      throw new Error(`CONFLICT item ${ITEM} already exists with ${unknown.length} unrelated object(s); choose another identifier/aborting without overwrite`);
    }
    for (const e of entries) {
      const key = `${e.folder}/${e.name}`;
      if (!existing.has(key)) continue;
      if (existing.get(key) !== e.size) {
        throw new Error(`CONFLICT size mismatch for existing ${ITEM}/${key}: remote=${existing.get(key)} local=${e.size}; aborting without overwrite`);
      }
      const remoteMd5 = await downloadMd5(`https://archive.org/download/${encodeURIComponent(ITEM)}/${encodeKey(key)}?cb=${Date.now()}`);
      if (remoteMd5 !== e.localMd5) {
        throw new Error(`CONFLICT md5 mismatch for existing ${ITEM}/${key}; aborting without overwrite`);
      }
      e.status = "skipped-match";
    }
  }

  // 2) Upload pending files
  const pending = entries.filter((e) => !e.status);
  console.log(`uploading ${pending.length} pending file(s)...`);
  let uploaded = 0;
  let failedUpload = 0;
  for (const e of pending) {
    const status = curlUpload(e);
    if (status === "200" || status === "201") {
      e.status = "uploaded";
      uploaded++;
    } else {
      e.status = "upload-failed";
      e.error = `http ${status}`;
      failedUpload++;
      console.log(`  FAIL ${e.name}: http ${status}`);
    }
    if ((uploaded + failedUpload) % 10 === 0 || uploaded + failedUpload === pending.length) {
      console.log(`  progress ${uploaded + failedUpload}/${pending.length} uploaded=${uploaded} failed=${failedUpload}`);
    }
  }
  if (failedUpload > 0) {
    console.log(`WARNING: ${failedUpload} upload(s) failed; continuing to verification`);
  }

  // 3) Verify S3 listing sizes until all present
  console.log("verifying S3 listing sizes...");
  let listing = null;
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    listing = listItem();
    const missing = entries.filter((e) => !listing || listing.get(`${e.folder}/${e.name}`) !== e.size);
    if (missing.length === 0) break;
    console.log(`  waiting for archive listing (${attempt}/12), missing/mismatch=${missing.length}`);
    if (attempt === 12) {
      console.log("  LISTING MISMATCH:", missing.slice(0, 10).map((e) => e.name).join(", "));
    }
    await new Promise((r) => setTimeout(r, 10000));
  }
  const listingOk = entries.filter((e) => listing && listing.get(`${e.folder}/${e.name}`) === e.size).length;
  console.log(`  listing ok ${listingOk}/${entries.length}`);

  // 4) Verify every file by remote MD5
  console.log("verifying remote MD5 for every file...");
  const verifications = await runPool(entries, 6, async (e, idx) => {
    const v = await verifyEntry(e);
    if ((idx + 1) % 10 === 0 || idx + 1 === entries.length) {
      console.log(`  verified ${idx + 1}/${entries.length}`);
    }
    return v;
  });
  let verifiedCount = 0;
  entries.forEach((e, i) => {
    const v = verifications[i];
    e.url = v.url;
    e.remoteMd5 = v.remoteMd5;
    e.verified = v.verified;
    if (v.error) e.verifyError = v.error;
    if (v.verified) verifiedCount++;
    else console.log(`  UNVERIFIED ${e.name}: ${v.error}`);
  });

  // 5) Writes
  const links = entries.map((e) => ({ name: e.name, folder: e.folder, url: e.url, size: e.size }));
  fs.writeFileSync(path.join(WORKDIR, "links.json"), JSON.stringify(links, null, 2) + "\n", "utf8");
  const report = {
    generatedAt: new Date().toISOString(),
    code: CODE,
    item: ITEM,
    title: TITLE || `${ITEM} lessons`,
    counts: { total: entries.length, memos: counts.memo || 0, modules: counts.module || 0, lessons: counts.lesson || 0, uploaded, skipped: entries.filter((e) => e.status === "skipped-match").length, verified: verifiedCount, failedUpload },
    files: entries.map((e) => ({
      kind: e.kind, unit: e.unit, lesson: e.lesson, localPath: path.relative(ROOT, e.localPath).replace(/\\/g, "/"), localMd5: e.localMd5,
      folder: e.folder, name: e.name, url: e.url, size: e.size, remoteMd5: e.remoteMd5, verified: e.verified, status: e.status, verifyError: e.verifyError || null,
    })),
  };
  fs.writeFileSync(path.join(WORKDIR, "archive-report.json"), JSON.stringify(report, null, 2) + "\n", "utf8");
  console.log(`DONE item=${ITEM} total=${entries.length} uploaded=${uploaded} skipped=${report.counts.skipped} verified=${verifiedCount} listingOk=${listingOk} failedUpload=${failedUpload}`);
  if (verifiedCount !== entries.length || failedUpload > 0) process.exit(1);
})().catch((e) => {
  console.error("ARCHIVE PUBLISH FAILED:", e.message);
  process.exit(1);
});

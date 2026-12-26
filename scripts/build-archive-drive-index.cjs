#!/usr/bin/env node
/**
 * Builds the unified Archive.org + Google Drive links index for specialties that have
 * skills/lesson-memo-generator/work/<CODE>/archive-report.json (produced by
 * archive-publish-out.cjs) and a Drive upload manifest entry.
 *
 * Outputs:
 *   deliverables/archive-drive-index.json
 *   deliverables/archive-drive-index.csv
 *
 * Existing specialties in the JSON that have no archive-report.json yet are preserved.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const WORKROOT = path.join(ROOT, "skills", "lesson-memo-generator", "work");
const OUT_JSON = path.join(ROOT, "deliverables", "archive-drive-index.json");
const OUT_CSV = path.join(ROOT, "deliverables", "archive-drive-index.csv");
const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
// Windows occasionally reports UNKNOWN/sharing errors when another process is
// scanning a freshly written multi-MB file; retry briefly before giving up.
function writeFileRetry(file, data) {
  let lastErr;
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    try {
      fs.writeFileSync(file, data, "utf8");
      return;
    } catch (e) {
      lastErr = e;
      if (attempt < 8) sleepSync(400 * attempt);
    }
  }
  throw lastErr;
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "deliverables", "drive-upload-manifest.json"), "utf8"));
const driveBySource = new Map(manifest.entries.map((e) => [e.sourcePath, e]));

let index = { generatedAt: null, specialties: [], totals: {} };
if (fs.existsSync(OUT_JSON)) {
  try {
    const prev = JSON.parse(fs.readFileSync(OUT_JSON, "utf8"));
    if (prev && Array.isArray(prev.specialties)) index = prev;
  } catch (e) {
    // start fresh if unreadable
  }
}
const byCode = new Map((index.specialties || []).map((s) => [s.code, s]));

// Group current Drive manifest entries by specialty code (only files still on disk).
const driveByCode = new Map();
for (const e of manifest.entries) {
  const m = String(e.sourcePath || "").match(/work[\\/]([^\\/]+)[\\/]/);
  if (!m) continue;
  if (!fs.existsSync(path.join(ROOT, e.sourcePath))) continue;
  const code = m[1];
  if (!driveByCode.has(code)) driveByCode.set(code, []);
  driveByCode.get(code).push(e);
}


const workDirs = fs.readdirSync(WORKROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const code of workDirs) {
  const reportPath = path.join(WORKROOT, code, "archive-report.json");
  if (!fs.existsSync(reportPath)) continue;
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const planPath = path.join(WORKROOT, code, "plan.json");
  const plan = fs.existsSync(planPath) ? JSON.parse(fs.readFileSync(planPath, "utf8")) : null;
  const unitTitle = new Map();
  const lessonTitle = new Map();
  if (plan && Array.isArray(plan.units)) {
    for (const u of plan.units) {
      unitTitle.set(u.code, u.title);
      for (const l of u.lessons || []) lessonTitle.set(`${u.code}:${l.number}`, l.title);
    }
  }
  const files = report.files.map((f) => {
    const drive = driveBySource.get(f.localPath) || null;
    const entry = {
      kind: f.kind,
      unit: f.unit,
      lesson: f.lesson,
      unitTitle: unitTitle.get(f.unit) || null,
      lessonTitle: f.kind === "module" ? null : lessonTitle.get(`${f.unit}:${f.lesson}`) || null,
      localFile: path.basename(f.localPath),
      localPath: f.localPath,
      sizeBytes: f.size,
      localMd5: f.localMd5,
      archive: {
        folder: f.folder,
        name: f.name,
        url: f.url,
        md5: f.remoteMd5,
        verified: Boolean(f.verified),
      },
      drive: drive
        ? {
            folder: drive.driveFolder,
            fileId: drive.driveFileId,
            fileName: drive.fileName,
            md5: drive.driveMd5,
            webViewLink: drive.webViewLink,
            status: drive.status,
          }
        : null,
    };
    return entry;
  });
  const counts = {
    total: files.length,
    memos: files.filter((f) => f.kind === "memo").length,
    modulePlans: files.filter((f) => f.kind === "module").length,
    lessonPlans: files.filter((f) => f.kind === "lesson").length,
    archiveVerified: files.filter((f) => f.archive.verified).length,
    driveVerified: files.filter((f) => f.drive && f.drive.fileId && f.drive.md5 === f.localMd5).length,
  };
  const specialty = {
    code: report.code || code,
    name: (plan && plan.title) || null,
    hours: (plan && plan.hours) || null,
    archiveItem: report.item,
    archiveDetailsUrl: `https://archive.org/details/${report.item}`,
    archiveBaseDownloadUrl: `https://archive.org/download/${report.item}/`,
    driveRootFolder: report.code || code,
    counts,
    files,
  };
  byCode.set(specialty.code, specialty);
}

// Specialties uploaded to Drive but not yet published on Archive: keep them in the
// index with Drive links only, so the Word table and drive-index.html stay complete.
for (const [code, entries] of driveByCode) {
  const existing = byCode.get(code);
  if (existing && existing.archiveItem) continue;
  const planPath = path.join(WORKROOT, code, "plan.json");
  const plan = fs.existsSync(planPath) ? JSON.parse(fs.readFileSync(planPath, "utf8")) : null;
  const unitTitle = new Map();
  const lessonTitle = new Map();
  if (plan && Array.isArray(plan.units)) {
    for (const u of plan.units) {
      unitTitle.set(u.code, u.title);
      for (const l of u.lessons || []) lessonTitle.set(`${u.code}:${l.number}`, l.title);
    }
  }
  const files = entries.map((e) => {
    const name = e.fileName || path.basename(e.sourcePath);
    const mm = name.match(/^(?:[A-Z]+\d+)_(M\d+)(?:_L(\d+))?/);
    const unit = mm ? mm[1] : null;
    const lesson = mm && mm[2] ? mm[2] : null;
    const kind = /_plan_module/.test(name) ? "module" : /_plan_lesson/.test(name) ? "lesson" : "memo";
    return {
      kind,
      unit,
      lesson,
      unitTitle: unit ? unitTitle.get(unit) || null : null,
      lessonTitle: kind === "module" || !unit || !lesson ? null : lessonTitle.get(`${unit}:${lesson}`) || null,
      localFile: name,
      localPath: e.sourcePath,
      sizeBytes: e.sizeBytes,
      localMd5: e.localMd5,
      archive: { folder: null, name: null, url: null, md5: null, verified: false },
      drive: {
        folder: e.driveFolder,
        fileId: e.driveFileId,
        fileName: e.fileName,
        md5: e.driveMd5,
        webViewLink: e.webViewLink,
        status: e.status,
      },
    };
  });
  const counts = {
    total: files.length,
    memos: files.filter((f) => f.kind === "memo").length,
    modulePlans: files.filter((f) => f.kind === "module").length,
    lessonPlans: files.filter((f) => f.kind === "lesson").length,
    archiveVerified: 0,
    driveVerified: files.filter((f) => f.drive && f.drive.fileId && f.drive.md5 === f.localMd5).length,
  };
  byCode.set(code, {
    code,
    name: (plan && plan.title) || null,
    hours: (plan && plan.hours) || null,
    archiveItem: null,
    archiveDetailsUrl: null,
    archiveBaseDownloadUrl: null,
    driveRootFolder: entries[0].driveFolder || code,
    counts,
    files,
  });
}

index.generatedAt = new Date().toISOString();
index.specialties = [...byCode.values()].sort((a, b) => String(a.code).localeCompare(String(b.code)));
index.totals = index.specialties.reduce(
  (a, s) => {
    const c = s.counts || {};
    a.specialties++;
    a.files += c.total || 0;
    a.archiveVerified += c.archiveVerified || 0;
    a.driveVerified += c.driveVerified || 0;
    return a;
  },
  { specialties: 0, files: 0, archiveVerified: 0, driveVerified: 0 },
);
writeFileRetry(OUT_JSON, JSON.stringify(index, null, 2) + "\n");

const header = "code,specialty,archiveItem,kind,unit,lesson,unitTitle,lessonTitle,archiveFolder,archiveName,archiveUrl,archiveMd5,archiveVerified,driveFolder,driveFileId,driveMd5,webViewLink,driveStatus,sizeBytes,localFile\n";
const rows = [];
for (const s of index.specialties) {
  if (!Array.isArray(s.files)) continue;
  for (const f of s.files) {
    const d = f.drive || {};
    const a = f.archive || {};
    rows.push(
      [s.code, s.name || "", s.archiveItem || "", f.kind, f.unit || "", f.lesson || "", f.unitTitle || "", f.lessonTitle || "", a.folder || "", a.name || "", a.url || "", a.md5 || "", a.verified ? "true" : "false", d.folder || "", d.fileId || "", d.md5 || "", d.webViewLink || "", d.status || "", f.sizeBytes || "", f.localFile || ""]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(","),
    );
  }
}
writeFileRetry(OUT_CSV, header + rows.join("\n") + "\n");
console.log(`Wrote ${path.relative(ROOT, OUT_JSON)} (${index.specialties.length} specialty, ${index.totals.files} files, archiveVerified=${index.totals.archiveVerified}, driveVerified=${index.totals.driveVerified})`);
for (const s of index.specialties) console.log(`  ${s.code}: ${JSON.stringify(s.counts)}`);

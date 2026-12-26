#!/usr/bin/env node
/**
 * Adds a specialty's generated out/ files to deliverables/drive-upload-manifest.json.
 * Existing manifest entries (for other specialties or previous files) are preserved.
 *
 * Folder mapping (same as drive-inventory.cjs):
 *   out/*.pdf          -> <CODE>
 *   out/modules/*.pdf  -> <CODE>/modules
 *   out/lessons/*.pdf  -> <CODE>/lessons
 *
 * Usage: node scripts/drive-add-out.cjs --code INT2401
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const MANIFEST_JSON = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const MANIFEST_CSV = path.join(ROOT, "deliverables", "drive-upload-manifest.csv");

const codeIdx = process.argv.indexOf("--code");
const CODE = codeIdx >= 0 ? String(process.argv[codeIdx + 1] || "").toUpperCase() : "";
if (!CODE) {
  console.error("usage: node drive-add-out.cjs --code CODE");
  process.exit(2);
}
const OUT_DIR = path.join(ROOT, "skills", "lesson-memo-generator", "work", CODE, "out");
if (!fs.existsSync(OUT_DIR)) {
  console.error("missing out dir:", OUT_DIR);
  process.exit(1);
}

const md5 = (file) => crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex");

function driveFolderFor(abs) {
  const rel = path.relative(OUT_DIR, abs).split(path.sep);
  const sub = rel.slice(0, -1).join("/");
  return sub ? `${CODE}/${sub}` : CODE;
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && /\.pdf$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_JSON, "utf8"));
const existingBySource = new Map(manifest.entries.map((e) => [e.sourcePath, e]));
let added = 0;
let kept = 0;
for (const abs of walk(OUT_DIR).sort()) {
  const sourcePath = path.relative(ROOT, abs).replace(/\\/g, "/");
  if (existingBySource.has(sourcePath)) {
    kept++;
    continue;
  }
  const entry = {
    sourcePath,
    driveFolder: driveFolderFor(abs),
    fileName: path.basename(abs),
    sizeBytes: fs.statSync(abs).size,
    localMd5: md5(abs),
    driveFileId: null,
    driveMd5: null,
    webViewLink: null,
    status: "pending",
  };
  manifest.entries.push(entry);
  existingBySource.set(sourcePath, entry);
  added++;
}

manifest.totalFiles = manifest.entries.length;
manifest.totalBytes = manifest.entries.reduce((a, e) => a + (e.sizeBytes || 0), 0);
manifest.updatedAt = new Date().toISOString();
fs.writeFileSync(MANIFEST_JSON, JSON.stringify(manifest, null, 1), "utf8");

const header = "sourcePath,driveFolder,fileName,sizeBytes,localMd5,driveFileId,driveMd5,webViewLink,status\n";
const rows = manifest.entries
  .map((e) => [e.sourcePath, e.driveFolder, e.fileName, e.sizeBytes, e.localMd5, e.driveFileId || "", e.driveMd5 || "", e.webViewLink || "", e.status || ""].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
  .join("\n");
fs.writeFileSync(MANIFEST_CSV, header + rows + "\n", "utf8");
console.log(`code=${CODE} added=${added} alreadyPresent=${kept} totalEntries=${manifest.entries.length} totalMB=${(manifest.totalBytes / 1024 / 1024).toFixed(2)}`);

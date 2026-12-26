#!/usr/bin/env node
/**
 * Adds legacy public/lessons files (memos/plans) to the Drive upload manifest.
 * Existing entries are preserved; already-present sourcePaths are skipped.
 * Usage: node scripts/drive-add-legacy.cjs [CODE...]
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const MANIFEST = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const LESSONS = path.join(ROOT, "public", "lessons");

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const known = new Set(manifest.entries.map((e) => e.sourcePath));
const codes = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const targetCodes = codes.length ? codes : fs.readdirSync(LESSONS).filter((c) => fs.statSync(path.join(LESSONS, c)).isDirectory());

let added = 0;
for (const code of targetCodes) {
  const codeDir = path.join(LESSONS, code);
  if (!fs.existsSync(codeDir)) continue;
  for (const sub of fs.readdirSync(codeDir)) {
    const subDir = path.join(codeDir, sub);
    if (!fs.statSync(subDir).isDirectory()) continue;
    for (const file of fs.readdirSync(subDir)) {
      const abs = path.join(subDir, file);
      if (!fs.statSync(abs).isFile()) continue;
      const rel = path.relative(ROOT, abs).split(path.sep).join("/");
      if (known.has(rel)) continue;
      const buf = fs.readFileSync(abs);
      manifest.entries.push({
        sourcePath: rel,
        driveFolder: `${code}/${sub}`,
        fileName: file,
        sizeBytes: buf.length,
        localMd5: crypto.createHash("md5").update(buf).digest("hex"),
        driveFileId: null,
        driveMd5: null,
        webViewLink: null,
        status: "pending",
      });
      known.add(rel);
      added++;
    }
  }
}
manifest.lastManifestAddAt = new Date().toISOString();
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1), "utf8");
console.log("added", added, "entries; total", manifest.entries.length);

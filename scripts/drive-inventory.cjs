/**
 * Inventories every locally generated lesson file and computes MD5.
 * Output: deliverables/drive-upload-manifest.json (phase A: inventory).
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SOURCES = [
  { kind: "public-lessons", dir: path.join(ROOT, "public", "lessons"), driveFolder: "public-lessons" },
  { kind: "work-out", dir: path.join(ROOT, "skills", "lesson-memo-generator", "work"), driveFolder: null },
];
const OUT_JSON = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const OUT_CSV = path.join(ROOT, "deliverables", "drive-upload-manifest.csv");
const FILE_EXT = /\.(pdf|docx|pptx|xlsx|zip)$/i;

function md5(file) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash("md5");
    const s = fs.createReadStream(file);
    s.on("data", (d) => h.update(d));
    s.on("end", () => resolve(h.digest("hex")));
    s.on("error", reject);
  });
}

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && FILE_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

function driveFolderFor(file, source) {
  if (source.kind === "public-lessons") {
    // one folder per specialty: public/lessons/<CODE>/... -> <CODE>/...
    const rel = path.relative(source.dir, path.dirname(file)).split(path.sep).filter(Boolean);
    return rel.length ? rel.join("/") : "public-lessons";
  }
  // .../work/<CODE>/out/<المذكرات|مخططات المقاييس|مخططات الدروس>/file.pdf
  const rel = path.relative(source.dir, file).split(path.sep);
  const code = rel[0];
  const outIdx = rel.indexOf("out");
  const sub = outIdx >= 0 ? rel.slice(outIdx + 1, -1).join("/") : rel.slice(1, -1).join("/");
  return sub ? `${code}/${sub}` : code;
}

(async () => {
  const entries = [];
  for (const source of SOURCES) {
    for (const file of walk(source.dir)) {
      const stat = fs.statSync(file);
      const hash = await md5(file);
      entries.push({
        sourcePath: path.relative(ROOT, file).replace(/\\/g, "/"),
        driveFolder: driveFolderFor(file, source),
        fileName: path.basename(file),
        sizeBytes: stat.size,
        localMd5: hash,
        driveFileId: null,
        driveMd5: null,
        webViewLink: null,
        status: "pending",
      });
    }
  }
  const manifest = {
    generatedAt: new Date().toISOString(),
    rootFolderId: process.env.GOOGLE_DRIVE_ROOT_FOLDER_ID || null,
    totalFiles: entries.length,
    totalBytes: entries.reduce((a, e) => a + e.sizeBytes, 0),
    entries,
  };
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(manifest, null, 1), "utf8");
  const header = "sourcePath,driveFolder,fileName,sizeBytes,localMd5,driveFileId,driveMd5,webViewLink,status\n";
  const rows = entries
    .map((e) => [e.sourcePath, e.driveFolder, e.fileName, e.sizeBytes, e.localMd5, "", "", "", e.status].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  fs.writeFileSync(OUT_CSV, header + rows + "\n", "utf8");
  console.log(`Inventoried ${entries.length} files (${(manifest.totalBytes / 1024 / 1024).toFixed(2)} MB)`);
  const byFolder = {};
  for (const e of entries) byFolder[e.driveFolder] = (byFolder[e.driveFolder] || 0) + 1;
  console.log("Folders:", Object.keys(byFolder).length);
  for (const [k, v] of Object.entries(byFolder).slice(0, 40)) console.log(`  ${k}: ${v}`);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});

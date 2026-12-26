const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const p = path.join(ROOT, "deliverables", "drive-upload-manifest.json");
const m = JSON.parse(fs.readFileSync(p, "utf8"));
const mine = m.entries.filter((e) => e.sourcePath.includes("/work/INT2401/out/"));
const bad = mine.filter((e) => !["uploaded", "skipped-match"].includes(e.status) || !e.driveFileId || e.driveMd5 !== e.localMd5);
console.log("INT2401 out entries", mine.length, "bad", bad.length, "statuses", JSON.stringify(mine.reduce((a, e) => { a[e.status] = (a[e.status] || 0) + 1; return a; }, {})));
const cnt = m.entries.reduce((a, e) => { a[e.status] = (a[e.status] || 0) + 1; return a; }, {});
console.log("all entries statuses", JSON.stringify(cnt));
m.totalFiles = m.entries.length;
m.totalBytes = m.entries.reduce((a, e) => a + (e.sizeBytes || 0), 0);
m.uploadSummary = {
  total: m.entries.length,
  uploaded: cnt.uploaded || 0,
  skipped: cnt["skipped-match"] || 0,
  failed: m.entries.length - (cnt.uploaded || 0) - (cnt["skipped-match"] || 0),
  createdFolders: 73,
};
fs.writeFileSync(p, JSON.stringify(m, null, 1), "utf8");
const header = "sourcePath,driveFolder,fileName,sizeBytes,localMd5,driveFileId,driveMd5,webViewLink,status\n";
const rows = m.entries
  .map((e) => [e.sourcePath, e.driveFolder, e.fileName, e.sizeBytes, e.localMd5, e.driveFileId || "", e.driveMd5 || "", e.webViewLink || "", e.status || ""].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
  .join("\n");
fs.writeFileSync(path.join(ROOT, "deliverables", "drive-upload-manifest.csv"), header + rows + "\n", "utf8");
console.log("manifest rewritten", m.totalFiles, (m.totalBytes / 1024 / 1024).toFixed(2) + " MB", JSON.stringify(m.uploadSummary));

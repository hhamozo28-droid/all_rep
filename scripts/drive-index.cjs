const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "deliverables", "drive-upload-manifest.json"), "utf8"));

const groups = new Map();
for (const e of manifest.entries) {
  const top = (e.driveFolder || "root").split("/")[0];
  if (!groups.has(top)) groups.set(top, []);
  groups.get(top).push(e);
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rows = [...groups.keys()]
  .sort((a, b) => a.localeCompare(b))
  .map((top) => {
    const files = groups.get(top).sort((a, b) => a.sourcePath.localeCompare(b.sourcePath));
    const items = files
      .map((f) => {
        const url = f.driveFileId ? `https://drive.google.com/file/d/${f.driveFileId}/view` : "";
        const size = (f.sizeBytes / 1024).toFixed(0);
        return `<li><a href="${url}" target="_blank" rel="noopener">${esc(f.fileName)}</a> <span class="m">${esc(f.driveFolder)} · ${size} KB</span></li>`;
      })
      .join("\n");
    return `<details><summary><b>${esc(top)}</b> <span class="m">(${files.length} ملف)</span></summary><ul>${items}</ul></details>`;
  })
  .join("\n");

const html = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فهرس ملفات دروسي على Drive</title>
<style>
 body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f4f2ec;color:#1d2321;margin:0;padding:24px}
 h1{color:#0e6f5c;margin:0 0 4px}
 p.sub{color:#5b6663;margin:0 0 20px}
 details{background:#fff;border:1px solid #dcd8ce;border-radius:10px;padding:10px 14px;margin:0 0 10px}
 summary{cursor:pointer;font-size:16px}
 ul{margin:8px 0 4px;padding-inline-start:18px}
 li{margin:3px 0;font-size:14px}
 a{color:#0e6f5c;text-decoration:none}
 a:hover{text-decoration:underline}
 .m{color:#7a8481;font-size:12px}
 .note{background:#fff8e1;border:1px solid #eadfa8;border-radius:8px;padding:8px 12px;margin:0 0 18px;font-size:13px}
</style></head><body>
<h1>فهرس ملفات دروسي على Google Drive</h1>
<p class="sub">${manifest.entries.length} ملفاً · ${(manifest.entries.reduce((a, e) => a + e.sizeBytes, 0) / 1024 / 1024).toFixed(1)} MB · محدث ${new Date(manifest.lastUploadAt || Date.now()).toLocaleString("ar")}</p>
<div class="note">ملاحظة: تعمل الروابط فقط إذا كان مجلد Drive مشتركاً («أي شخص لديه الرابط»).</div>
${rows}
</body></html>`;
fs.writeFileSync(path.join(ROOT, "deliverables", "drive-index.html"), html, "utf8");
console.log("Wrote deliverables/drive-index.html with", groups.size, "groups");

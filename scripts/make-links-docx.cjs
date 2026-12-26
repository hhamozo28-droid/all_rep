#!/usr/bin/env node
/**
 * Generates the Arabic specialties links table (Word) from:
 *  - deliverables/archive-drive-index.json (Archive item + title + counts)
 *  - deliverables/drive-folder-ids.json (Drive folder id per specialty)
 *  - skills/lesson-memo-generator/work/<CODE>/plan.json (title fallback)
 * Writes deliverables/specialties-links-new.docx and, when possible, replaces
 * deliverables/specialties-links.docx.
 */
const fs = require("fs");
const path = require("path");
const JSZip = require(path.join(__dirname, "..", "node_modules", "jszip"));

const ROOT = path.resolve(__dirname, "..");
const OUT_NEW = path.join(ROOT, "deliverables", "specialties-links-new.docx");
const OUT_ORIG = path.join(ROOT, "deliverables", "specialties-links.docx");
const ROOT_FOLDER = "1GHs3XHl-3xGG7_6sEfjMl9LfbAOtU3yy";

const indexPath = path.join(ROOT, "deliverables", "archive-drive-index.json");
const folderIdsPath = path.join(ROOT, "deliverables", "drive-folder-ids.json");
const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, "utf8")) : { specialties: [] };
const folderIds = fs.existsSync(folderIdsPath) ? JSON.parse(fs.readFileSync(folderIdsPath, "utf8")) : {};

const byCode = new Map();
for (const s of index.specialties || []) {
  byCode.set(s.code, {
    code: s.code,
    name: s.name || "",
    item: s.archiveItem || "",
    drive: folderIds[s.code] || "",
    counts: s.counts || null,
  });
}
for (const [code, fid] of Object.entries(folderIds)) {
  if (!byCode.has(code)) {
    let name = "";
    const planPath = path.join(ROOT, "skills", "lesson-memo-generator", "work", code, "plan.json");
    if (fs.existsSync(planPath)) {
      try {
        name = JSON.parse(fs.readFileSync(planPath, "utf8")).title || "";
      } catch {}
    }
    byCode.set(code, { code, name, item: "", drive: fid, counts: null });
  }
}
const rows = [...byCode.values()].sort((a, b) => a.code.localeCompare(b.code));

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const cell = (text, width, opts = {}) => {
  const bold = opts.bold ? "<w:b/>" : "";
  const size = opts.size ? `<w:sz w:val="${opts.size}"/>` : "";
  return (
    `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/></w:tcPr>` +
    `<w:p><w:pPr><w:bidi/><w:jc w:val="center"/></w:pPr>` +
    `<w:r><w:rPr><w:rtl/>${bold}${size}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p></w:tc>`
  );
};

const WIDTHS = [700, 1900, 3200, 3610, 3400];
const header = ["الرقم", "الرمز", "التخصص", "رابط درايف", "رابط Archive"];
const headerRow = `<w:tr><w:trPr><w:tblHeader/></w:trPr>${header
  .map((h, i) => cell(h, WIDTHS[i], { bold: true }))
  .join("")}</w:tr>`;

const bodyRows = rows
  .map((r, i) => {
    const drive = r.drive ? `https://drive.google.com/drive/folders/${r.drive}` : "";
    const archive = r.item ? `https://archive.org/details/${r.item}` : "قيد الرفع";
    return `<w:tr>${[
      cell(String(i + 1), WIDTHS[0]),
      cell(r.code, WIDTHS[1]),
      cell(r.name, WIDTHS[2]),
      cell(drive, WIDTHS[3]),
      cell(archive, WIDTHS[4]),
    ].join("")}</w:tr>`;
  })
  .join("");

const para = (text, opts = {}) => {
  const bold = opts.bold ? "<w:b/>" : "";
  const size = opts.size ? `<w:sz w:val="${opts.size}"/>` : `<w:sz w:val="22"/>`;
  const jc = opts.center ? `<w:jc w:val="center"/>` : "";
  return `<w:p><w:pPr><w:bidi/>${jc}</w:pPr><w:r><w:rPr><w:rtl/>${bold}${size}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
};

const archiveDone = rows.filter((r) => r.item).length;
const driveDone = rows.filter((r) => r.drive).length;

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
${para("روابط التخصصات المنشورة", { bold: true, center: true, size: 36 })}
${para("روابط مجلدات Google Drive وروابط عناصر Archive.org الخاصة بالتخصصات.")}
${para(`عدد التخصصات: ${rows.length} - على Drive: ${driveDone} - على Archive: ${archiveDone}`)}
<w:tbl>
<w:tblPr>
<w:bidiVisual/>
<w:tblW w:w="0" w:type="auto"/>
<w:tblLayout w:type="fixed"/>
<w:tblBorders>
<w:top w:val="single" w:sz="6" w:space="0" w:color="808080"/>
<w:left w:val="single" w:sz="6" w:space="0" w:color="808080"/>
<w:bottom w:val="single" w:sz="6" w:space="0" w:color="808080"/>
<w:right w:val="single" w:sz="6" w:space="0" w:color="808080"/>
<w:insideH w:val="single" w:sz="6" w:space="0" w:color="808080"/>
<w:insideV w:val="single" w:sz="6" w:space="0" w:color="808080"/>
</w:tblBorders>
</w:tblPr>
<w:tblGrid>${WIDTHS.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>
${headerRow}
${bodyRows}
</w:tbl>
${para("ملاحظات:")}
${para("- مجلد Drive الرئيسي: https://drive.google.com/drive/folders/" + ROOT_FOLDER)}
${para("- المشاركة العامة في Drive غير مفعلة؛ الروابط تعمل للمالك حتى تفعيل المشاركة.")}
${para("- كلمة قيد الرفع تعني أن الملفات لم تنشر بعد على Archive.org.")}
${para("- التخصص BTP0719PE متوقف: ملف PDF الأصلي تالف ولا يمكن قراءته.")}
<w:sectPr>
<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
<w:pgMar w:top="1000" w:right="1000" w:bottom="1000" w:left="1000" w:header="720" w:footer="720" w:gutter="0"/>
<w:bidi/>
</w:sectPr>
</w:body>
</w:document>`;

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;

const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;

const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults>
<w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault>
<w:pPrDefault><w:pPr><w:bidi/></w:pPr></w:pPrDefault>
</w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
</w:styles>`;

const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<dc:title>روابط التخصصات المنشورة</dc:title>
<dc:creator>دورسي</dc:creator>
<cp:lastModifiedBy>دورسي</cp:lastModifiedBy>
<dcterms:created xsi:type="dcterms:W3CDTF">2026-12-20T00:00:00Z</dcterms:created>
<dcterms:modified xsi:type="dcterms:W3CDTF">2026-12-20T00:00:00Z</dcterms:modified>
</cp:coreProperties>`;

const app = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Dourssi Generator</Application></Properties>`;

(async () => {
  const zip = new JSZip();
  zip.file("[Content_Types].xml", contentTypes);
  zip.folder("_rels").file(".rels", rels);
  const word = zip.folder("word");
  word.file("document.xml", documentXml);
  word.file("styles.xml", styles);
  word.folder("_rels").file("document.xml.rels", docRels);
  const props = zip.folder("docProps");
  props.file("core.xml", core);
  props.file("app.xml", app);
  const buffer = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  fs.writeFileSync(OUT_NEW, buffer);
  console.log("wrote", OUT_NEW, buffer.length, "bytes", `rows=${rows.length}`);
  try {
    fs.writeFileSync(OUT_ORIG, buffer);
    console.log("updated", OUT_ORIG);
  } catch (e) {
    console.log("could not update", OUT_ORIG, e.code || e.message);
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

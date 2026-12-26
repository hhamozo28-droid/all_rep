#!/usr/bin/env node
/**
 * Generates legacy-style lesson plans (DOCX, landscape) for specialty codes from
 * generator/pipeline/subjects_<CODE>.json into public/lessons/<CODE>/المخططات/.
 * Usage: node scripts/legacy-plan-gen.cjs CODE [CODE...]
 */
const fs = require("fs");
const path = require("path");
const JSZip = require(path.join(__dirname, "..", "node_modules", "jszip"));

const ROOT = path.resolve(__dirname, "..");
const CODES = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!CODES.length) {
  console.error("usage: node scripts/legacy-plan-gen.cjs CODE [CODE...]");
  process.exit(2);
}

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rPr = (opts = {}) => {
  const bold = opts.bold ? "<w:b/>" : "";
  const size = `<w:sz w:val="${opts.size || 20}"/>`;
  const color = opts.color ? `<w:color w:val="${opts.color}"/>` : "";
  return `<w:rPr><w:rtl/><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>${bold}${size}${color}</w:rPr>`;
};
const para = (text, opts = {}) => {
  const jc = opts.center ? '<w:jc w:val="center"/>' : "";
  return `<w:p><w:pPr><w:bidi/>${jc}</w:pPr><w:r>${rPr(opts)}<w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
};
const cell = (text, width, opts = {}) =>
  `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:bidi/><w:jc w:val="center"/></w:pPr><w:r>${rPr(opts)}<w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p></w:tc>`;

function summarize(lesson) {
  const parts = [];
  for (const item of [...(lesson.theory || []), ...(lesson.tp || [])]) {
    const [type, text] = Array.isArray(item) ? item : ["p", String(item)];
    if (type === "h2" || type === "p" || type === "t") parts.push(text);
  }
  const s = parts.join(" ");
  return s.length > 400 ? s.slice(0, 397) + "..." : s;
}

function docxParts(CODE, specialtyTitle, subject) {
  const W = [600, 2200, 900, 2600, 5200, 1800];
  const header = ["الحصة", "العنوان", "الساعات", "الهدف", "محتوى موجز", "التقييم"];
  const rows = (subject.lessons || [])
    .map((lesson) => {
      const th = lesson.th || 0;
      const tph = lesson.tph || 0;
      const evalText = Array.isArray(lesson.evaluation) && lesson.evaluation.length
        ? lesson.evaluation.map((e) => (Array.isArray(e) ? e[1] : String(e))).join(" ").slice(0, 160)
        : "تمرين تطبيقي وملاحظة";
      return `<w:tr>${[
        cell(String(lesson.num), W[0]),
        cell(lesson.title_ar || lesson.title_fr || "", W[1]),
        cell(`${th} ن + ${tph} ت`, W[2]),
        cell((lesson.objective || "").slice(0, 200), W[3]),
        cell(summarize(lesson), W[4]),
        cell(evalText, W[5]),
      ].join("")}</w:tr>`;
    })
    .join("\n");

  const body = [];
  body.push(para(`${CODE} - ${specialtyTitle}`, { bold: true, center: true, size: 36, color: "1F3864" }));
  body.push(para(`مخططات الدروس - ${subject.code} ${subject.name_ar}`, { bold: true, center: true, size: 28 }));
  body.push(para(`الحجم الساعي: ${subject.total_h || ""} ساعة   |   التصنيف: ${subject.cat || ""}`, { center: true }));
  body.push(
    `<w:tbl><w:tblPr><w:bidiVisual/><w:tblW w:w="0" w:type="auto"/><w:tblLayout w:type="fixed"/><w:tblBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="808080"/><w:left w:val="single" w:sz="6" w:space="0" w:color="808080"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="808080"/><w:right w:val="single" w:sz="6" w:space="0" w:color="808080"/><w:insideH w:val="single" w:sz="6" w:space="0" w:color="808080"/><w:insideV w:val="single" w:sz="6" w:space="0" w:color="808080"/></w:tblBorders></w:tblPr><w:tblGrid>${W.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>${header
      .map((h, i) => cell(h, W[i], { bold: true }))
      .join("")}</w:tr>${rows}</w:tbl>`
  );
  body.push(para(""));
  body.push(para("وثيقة مكونة انطلاقاً من مرجع التكوين الرسمي للتخصص.", { size: 16, color: "777777", center: true }));

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
${body.join("\n")}
<w:sectPr>
<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
<w:pgMar w:top="800" w:right="700" w:bottom="800" w:left="700" w:header="500" w:footer="500" w:gutter="0"/>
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
</Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults>
<w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:rPrDefault>
<w:pPrDefault><w:pPr><w:bidi/></w:pPr></w:pPrDefault>
</w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
</w:styles>`;
  return {
    "[Content_Types].xml": contentTypes,
    "_rels/.rels": rels,
    "word/document.xml": documentXml,
    "word/styles.xml": styles,
    "word/_rels/document.xml.rels": docRels,
  };
}

(async () => {
  for (const CODE of CODES) {
    const subjPath = path.join(ROOT, "generator", "pipeline", `subjects_${CODE}.json`);
    if (!fs.existsSync(subjPath)) {
      console.error("missing", subjPath);
      continue;
    }
    const subjects = JSON.parse(fs.readFileSync(subjPath, "utf8"));
    const specPath = path.join(ROOT, "generator", "specs", `${CODE}.json`);
    const spec = fs.existsSync(specPath) ? JSON.parse(fs.readFileSync(specPath, "utf8")) : null;
    const specialtyTitle = (spec && spec.name_ar) || CODE;
    const outDir = path.join(ROOT, "public", "lessons", CODE, "المخططات");
    fs.mkdirSync(outDir, { recursive: true });
    for (const subject of subjects) {
      const zip = new JSZip();
      for (const [name, content] of Object.entries(docxParts(CODE, specialtyTitle, subject))) zip.file(name, content);
      const buffer = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
      const base = `${subject.code} ${subject.name_ar} - مخططات الدروس`.replace(/[\\/:*?"<>|]/g, "-");
      const docxPath = path.join(outDir, `${base}.docx`);
      if (fs.existsSync(docxPath)) {
        console.log("exists, skip", path.basename(docxPath));
        continue;
      }
      fs.writeFileSync(docxPath, buffer);
      console.log("wrote", path.basename(docxPath), buffer.length, "bytes");
    }
  }
})();

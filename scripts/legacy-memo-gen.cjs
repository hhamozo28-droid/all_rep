#!/usr/bin/env node
/**
 * Generates legacy-style lesson memos (DOCX + PDF) for specialty codes from
 * generator/pipeline/subjects_<CODE>.json into public/lessons/<CODE>/المذكرات/.
 * Usage: node scripts/legacy-memo-gen.cjs CODE [CODE...] [--no-pdf]
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const JSZip = require(path.join(__dirname, "..", "node_modules", "jszip"));

const ROOT = path.resolve(__dirname, "..");
const CODES = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const NO_PDF = process.argv.includes("--no-pdf");
if (!CODES.length) {
  console.error("usage: node scripts/legacy-memo-gen.cjs CODE [CODE...] [--no-pdf]");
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
  const size = `<w:sz w:val="${opts.size || 22}"/>`;
  const color = opts.color ? `<w:color w:val="${opts.color}"/>` : "";
  return `<w:rPr><w:rtl/><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>${bold}${size}${color}</w:rPr>`;
};
const para = (text, opts = {}) => {
  const jc = opts.center ? '<w:jc w:val="center"/>' : "";
  const spacing = opts.space ? `<w:spacing w:before="${opts.space}" w:after="${opts.space}"/>` : "";
  return `<w:p><w:pPr><w:bidi/>${jc}${spacing}</w:pPr><w:r>${rPr(opts)}<w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
};
const h2 = (text) => para(text, { bold: true, size: 28, color: "1F3864", space: 120 });
const bullet = (text) =>
  `<w:p><w:pPr><w:bidi/></w:pPr><w:r>${rPr()}<w:t xml:space="preserve">• ${esc(text)}</w:t></w:r></w:p>`;

function pushItems(body, items) {
  for (const item of items || []) {
    const [type, text] = Array.isArray(item) ? item : ["p", String(item)];
    if (type === "h2") body.push(h2(text));
    else if (type === "b" || type === "n") body.push(bullet(text));
    else if (type === "note") body.push(para(`ملاحظة: ${text}`, { bold: true, color: "7F6000" }));
    else if (type === "img") continue;
    else body.push(para(text));
  }
}

function docxParts(CODE, specialtyTitle, subject) {
  const body = [];
  body.push(para(`${CODE} - ${specialtyTitle}`, { bold: true, center: true, size: 40, color: "1F3864" }));
  body.push(para(`مذكرة الدرس - ${subject.code}`, { center: true, size: 26, color: "666666" }));
  body.push(para(subject.name_ar, { bold: true, center: true, size: 32 }));
  body.push(h2("بطاقة المقياس"));
  body.push(para(`الرمز: ${subject.code}   |   التصنيف: ${subject.cat || ""}   |   الحجم الساعي: ${subject.total_h || ""} ساعة`));
  if (subject.competency) body.push(para(`الكفاءة المستهدفة: ${subject.competency}`));
  for (const lesson of subject.lessons || []) {
    body.push(h2(`الحصة ${lesson.num}: ${lesson.title_ar || lesson.title_fr || ""}`));
    if (lesson.th || lesson.tph) body.push(para(`الحجم الساعي: ${lesson.th || 0} ساعة نظرية و${lesson.tph || 0} ساعة تطبيقية (${lesson.type || ""})`));
    if (lesson.objective) body.push(para(`الهدف: ${lesson.objective}`));
    if (lesson.situation) body.push(para(`الوضعية: ${lesson.situation}`));
    if (lesson.tools && lesson.tools !== "حسب طبيعة الدرس") body.push(para(`الوسائل: ${lesson.tools}`));
    pushItems(body, lesson.theory);
    if (Array.isArray(lesson.tp) && lesson.tp.length) {
      body.push(h2("العمل التطبيقي"));
      pushItems(body, lesson.tp);
    }
    if (Array.isArray(lesson.evaluation) && lesson.evaluation.length) {
      body.push(h2("التقييم"));
      pushItems(body, lesson.evaluation);
    }
  }
  body.push(para(""));
  body.push(para("وثيقة مكونة انطلاقاً من مرجع التكوين الرسمي للتخصص، للمراجعة والاستعمال البيداغوجي.", { size: 18, color: "777777", center: true }));

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
${body.join("\n")}
<w:sectPr>
<w:pgSz w:w="11906" w:h="16838"/>
<w:pgMar w:top="1100" w:right="1000" w:bottom="1100" w:left="1000" w:header="720" w:footer="720" w:gutter="0"/>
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
<w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault>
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
    const outDir = path.join(ROOT, "public", "lessons", CODE, "المذكرات");
    fs.mkdirSync(outDir, { recursive: true });

    for (const subject of subjects) {
      const zip = new JSZip();
      for (const [name, content] of Object.entries(docxParts(CODE, specialtyTitle, subject))) zip.file(name, content);
      const buffer = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
      const base = `${CODE} ${specialtyTitle} - مذكرات - ${subject.code} ${subject.name_ar}`.replace(/[\\/:*?"<>|]/g, "-");
      const docxPath = path.join(outDir, `${base}.docx`);
      fs.writeFileSync(docxPath, buffer);
      console.log("wrote", path.basename(docxPath), buffer.length, "bytes");
      if (!NO_PDF) {
        try {
          execFileSync(
            "C:/Program Files/LibreOffice/program/soffice.exe",
            ["--headless", "--convert-to", "pdf", "--outdir", outDir, docxPath],
            { stdio: "ignore", timeout: 120000 }
          );
          console.log("  pdf ok");
        } catch (e) {
          console.log("  pdf FAILED", String(e.message).slice(0, 120));
        }
      }
    }
  }
})();

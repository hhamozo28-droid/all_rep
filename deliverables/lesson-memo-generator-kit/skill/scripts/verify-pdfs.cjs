#!/usr/bin/env node
/**
 * فحص PDFs النهائية: صفحة واحدة، الأقسام الستة، لا placeholders، لا لاتينية.
 * الاستعمال: node verify-pdfs.cjs <outdir>
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const REQUIRED = [
  "التهيئة والسياق",
  "المفاهيم الأساسية",
  "الأمثلة المحللة",
  "الأخطاء الشائعة وتصحيحاتها",
  "التطبيقات العملية",
  "التقنيات والتفاصيل",
];

(async () => {
  const outdir = process.argv[2];
  if (!outdir) {
    console.error("usage: node verify-pdfs.cjs <outdir>");
    process.exit(2);
  }
  const dir = path.resolve(outdir);
  const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".pdf")).sort();
  if (files.length === 0) {
    console.error("no PDF files in", dir);
    process.exit(1);
  }

  let failed = 0;
  for (const file of files) {
    const parser = new PDFParse({ data: fs.readFileSync(path.join(dir, file)) });
    const result = await parser.getText();
    await parser.destroy();

    const text = result.text;
    const missing = REQUIRED.filter((section) => !text.includes(section));
    const placeholders = /\{\{|\}\}/.test(text);
    const latin = (text.match(/[A-Za-z\u00C0-\u00FF]{3,}/g) || []).filter(
      (word) => !/^(?:[A-Z]{2,6}|[A-Z]{2,5}\d{1,6})$/i.test(word),
    );
    const pages = result.pages ? result.pages.length : 0;
    const ok = pages === 1 && missing.length === 0 && !placeholders && latin.length === 0;
    if (!ok) failed += 1;

    console.log(
      `${file}: pages=${pages} missing=${missing.length} placeholders=${placeholders} ` +
        `latin=${latin.slice(0, 6).join(",")} => ${ok ? "OK" : "CHECK"}`,
    );
  }

  if (failed) {
    console.log(`FAILED: ${failed} file(s)`);
    process.exit(1);
  }
  console.log(`ALL_PDFS_OK (${files.length})`);
})().catch((error) => {
  console.error("verify failed:", error.message);
  process.exit(1);
});

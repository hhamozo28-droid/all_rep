#!/usr/bin/env node
/**
 * التحقق من الملفات النهائية: الأقسام، العربية الخالصة، عدم وجود placeholders.
 * الاستعمال: node validate.cjs <workdir>
 */
const fs = require("fs");
const path = require("path");

const REQUIRED = [
  "التهيئة والسياق",
  "المفاهيم الأساسية",
  "الأمثلة المحللة",
  "الأخطاء الشائعة وتصحيحاتها",
  "التطبيقات العملية",
  "التقنيات والتفاصيل",
];

const LATIN = /[A-Za-z\u00C0-\u00FF]/;
const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/;
const PLACEHOLDER = /\{\{|\}\}/;

function main() {
  const workdir = process.argv[2];
  if (!workdir) {
    console.error("usage: node validate.cjs <workdir>");
    process.exit(2);
  }
  const jsonDir = path.join(path.resolve(workdir), "json");
  if (!fs.existsSync(jsonDir)) {
    console.error("missing json/ in", workdir);
    process.exit(1);
  }

  const files = fs.readdirSync(jsonDir).filter((f) => f.endsWith(".json")).sort();
  if (files.length === 0) {
    console.error("no json files");
    process.exit(1);
  }

  let problems = 0;
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(jsonDir, file), "utf8"));
    const issues = [];
    const sections = data.sections || [];

    if (sections.length !== 6) issues.push(`sections=${sections.length}`);
    sections.forEach((section, index) => {
      if (section.title !== REQUIRED[index]) issues.push(`title[${index}]=${section.title}`);
      if (!Array.isArray(section.content) || section.content.length < 3) {
        issues.push(`content[${index}] must have 3+ items`);
        return;
      }
      section.content.forEach((line, j) => {
        const text = String(line);
        if (LATIN.test(text)) issues.push(`latin ${index}.${j}: ${text.slice(0, 50)}`);
        if (CJK.test(text)) issues.push(`cjk ${index}.${j}`);
        if (PLACEHOLDER.test(text)) issues.push(`placeholder ${index}.${j}`);
      });
    });

    for (const key of [
      "DOC_TITLE",
      "MODULE_CODE_TITLE",
      "LESSON_TITLE",
      "TARGET_COMPETENCE",
      "INTERMEDIATE_OBJECTIVE",
      "signature_line",
    ]) {
      const value = data[key];
      if (!value) issues.push(`missing ${key}`);
      if (typeof value === "string" && (CJK.test(value) || PLACEHOLDER.test(value))) {
        issues.push(`bad ${key}`);
      }
    }

    if (issues.length) {
      problems += issues.length;
      console.log(`${file}: PROBLEMS`);
      for (const issue of issues) console.log("  -", issue);
    } else {
      console.log(`${file}: OK`);
    }
  }

  if (problems) {
    console.log(`FAILED: ${problems} problem(s)`);
    process.exit(1);
  }
  console.log(`ALL_CLEAN (${files.length} lessons)`);
}

main();

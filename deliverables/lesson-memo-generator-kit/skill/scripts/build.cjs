#!/usr/bin/env node
/**
 * تحويل lessons.json إلى ملفات JSON جاهزة للقالب.
 * الاستعمال: node build.cjs <workdir> [--code HRT04Q]
 */
const fs = require("fs");
const path = require("path");

const SIGNATURE = "منصة دروسي / الأستاذ : حمزة شعيب";
const SECTIONS = [
  "التهيئة والسياق",
  "المفاهيم الأساسية",
  "الأمثلة المحللة",
  "الأخطاء الشائعة وتصحيحاتها",
  "التطبيقات العملية",
  "التقنيات والتفاصيل",
];

function args() {
  const list = process.argv.slice(2);
  const workdir = list[0];
  const codeIndex = list.indexOf("--code");
  const code = codeIndex >= 0 ? list[codeIndex + 1] : null;
  if (!workdir) {
    console.error("usage: node build.cjs <workdir> [--code CODE]");
    process.exit(2);
  }
  return { workdir: path.resolve(workdir), code };
}

function main() {
  const { workdir, code } = args();
  const lessonsPath = path.join(workdir, "lessons.json");
  if (!fs.existsSync(lessonsPath)) {
    console.error("missing lessons.json in", workdir);
    process.exit(1);
  }

  const lessons = JSON.parse(fs.readFileSync(lessonsPath, "utf8"));
  if (!Array.isArray(lessons) || lessons.length === 0) {
    console.error("lessons.json must be a non-empty array");
    process.exit(1);
  }

  const specialty = code || lessons[0].unitCode || lessons[0].code;
  if (!specialty) {
    console.error("missing --code (e.g. --code HRT04Q)");
    process.exit(1);
  }

  const outDir = path.join(workdir, "json");
  fs.mkdirSync(outDir, { recursive: true });

  for (const lesson of lessons) {
    if (!lesson.file || !lesson.unit || !lesson.number) {
      console.error("lesson missing file/unit/number:", JSON.stringify(lesson).slice(0, 120));
      process.exit(1);
    }
    if (!Array.isArray(lesson.sections) || lesson.sections.length !== SECTIONS.length) {
      console.error(`${lesson.file}: expected ${SECTIONS.length} sections`);
      process.exit(1);
    }
    lesson.sections.forEach((section, index) => {
      if (section.title !== SECTIONS[index]) {
        console.error(`${lesson.file}: section ${index} must be "${SECTIONS[index]}"`);
        process.exit(1);
      }
    });

    const data = {
      // عنوان المذكرة هو عنوان الحصة نفسه (كما في النموذج المعتمد).
      DOC_TITLE: lesson.lessonTitle,
      MODULE_CODE_TITLE:
        lesson.unitTitle || `${specialty} - ${lesson.unit}: ${lesson.unitName || ""}`.trim(),
      LESSON_NUMBER: lesson.number,
      LESSON_TITLE: lesson.lessonTitle,
      TARGET_COMPETENCE: lesson.target,
      INTERMEDIATE_OBJECTIVE: lesson.intermediate || "",
      sections: lesson.sections,
      SECTIONS: lesson.sections,
      signature_line: SIGNATURE,
      notes: `مذكرة ${lesson.unit} L${lesson.number} - محتوى معاد صياغته بالعربية الخالصة وفق برنامج ${specialty}.`,
      OUT_NAME: `${specialty}_${lesson.unit}_L${lesson.number}`,
    };

    fs.writeFileSync(
      path.join(outDir, `${lesson.file}.json`),
      JSON.stringify(data, null, 2) + "\n",
      "utf8",
    );
    console.log("built", lesson.file, "->", data.OUT_NAME);
  }
  console.log(`done: ${lessons.length} lessons -> ${outDir}`);
}

main();

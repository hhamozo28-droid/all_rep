#!/usr/bin/env node
/**
 * Validate the plan templates and the golden samples.
 * Usage: node validate.mjs [templatesDir]
 * Warnings are reported but do not fail; structural errors exit 1.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.argv[2] || path.dirname(fileURLToPath(import.meta.url));
const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));

const errors = [];
const warnings = [];
const notes = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };
const warn = (cond, msg) => { if (!cond) warnings.push(msg); };

const expectedSign = ["منصة دروسي", "الأستاذ حمزة شعيب"];

for (const kind of ["lesson_behavior", "module_behavior"]) {
  const dir = path.join(root, kind);
  const meta = readJson(path.join(dir, "template.json"));
  check(fs.existsSync(path.join(dir, meta.html)), `${kind}: template.html missing`);
  check(meta.id === kind, `${kind}: id mismatch in template.json`);
  check(
    JSON.stringify(meta.signature) === JSON.stringify(expectedSign),
    `${kind}: signature is not the Dorosi signature`,
  );
  check(meta.output?.format === "pdf", `${kind}: output must be pdf`);
  check(meta.output?.rtl === true, `${kind}: rtl must be true`);
}

const lessonMeta = readJson(path.join(root, "lesson_behavior", "template.json"));
const lesson = readJson(path.join(root, "samples", "MQ2_lesson03.json"));
check(lesson.template_id === "lesson_behavior", "lesson sample: wrong template_id");
for (const f of lessonMeta.fields.filter((x) => x.required)) {
  check(String(lesson[f.key] ?? "").trim() !== "", `lesson sample: empty required field ${f.key}`);
}
check(
  JSON.stringify([lesson.SIGN_LINE_1, lesson.SIGN_LINE_2]) === JSON.stringify(expectedSign),
  "lesson sample: wrong signature",
);
const lessonSum = (lesson.rows || []).reduce((a, r) => a + Number(r.duration_min || 0), 0);
const lessonDeclared = Number(lesson.LESSON_HOURS || 0) * 60;
warn(
  lessonSum === lessonDeclared,
  `lesson sample: rows sum ${lessonSum} min != declared ${lessonDeclared} min (warn_only)`,
);
(lesson.rows || []).forEach((r, i) => check(String(r.topic || "").trim() !== "", `lesson sample row ${i + 1}: empty topic`));
(lesson.rows || []).forEach((r, i) =>
  warn(
    lessonMeta.stages.includes(r.stage) || String(r.stage || "") === "",
    `lesson sample row ${i + 1}: stage outside registry (${r.stage})`,
  ),
);
(lesson.measurements || []).forEach((m, i) => {
  check(String(m.source || "").trim() !== "", `lesson sample measurement ${i + 1}: missing source`);
  check(String(m.clarity || "").trim() !== "", `lesson sample measurement ${i + 1}: missing clarity`);
});
notes.push(`lesson: ${lesson.rows.length} rows, ${lessonSum} min, ${(lesson.measurements || []).length} measurements`);

const moduleMeta = readJson(path.join(root, "module_behavior", "template.json"));
const module = readJson(path.join(root, "samples", "MQ2_module.json"));
check(module.template_id === "module_behavior", "module sample: wrong template_id");
for (const f of moduleMeta.fields.filter((x) => x.required)) {
  check(String(module[f.key] ?? "").trim() !== "", `module sample: empty required field ${f.key}`);
}
check(
  JSON.stringify([module.SIGN_LINE_1, module.SIGN_LINE_2]) === JSON.stringify(expectedSign),
  "module sample: wrong signature",
);
const moduleSum = (module.rows || []).reduce((a, r) => a + Number(r.duration_h || 0), 0);
const moduleDeclared = Number(module.MODULE_HOURS || 0);
const examHours = Number(module.exam_hours ?? moduleMeta.validation.exam_hours ?? 0);
warn(
  moduleSum - examHours === moduleDeclared,
  `module sample: ${moduleSum}h - ${examHours}h exam != declared ${moduleDeclared}h (warn_only)`,
);
(module.rows || []).forEach((r, i) => {
  if (String(r.objective || "").trim() === "") {
    warn(r.clarity === "missing_objective", `module sample row ${i + 1}: empty objective without clarity flag`);
  }
});
notes.push(`module: ${module.rows.length} objectives, ${moduleSum}h (exam ${examHours}h), declared ${moduleDeclared}h`);

console.log("== notes");
notes.forEach((n) => console.log(`  - ${n}`));
console.log("== warnings (expected for MQ2 source document)");
warnings.forEach((w) => console.log(`  ! ${w}`));
if (!warnings.length) console.log("  none");
console.log("== errors");
errors.forEach((e) => console.log(`  x ${e}`));
if (errors.length) process.exit(1);
console.log(`OK — ${errors.length} errors, ${warnings.length} warnings`);

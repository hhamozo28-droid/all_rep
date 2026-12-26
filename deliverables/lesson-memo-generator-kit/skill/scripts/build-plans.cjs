#!/usr/bin/env node
/**
 * بناء بيانات مخططات المقاييس ومخططات الدروس من lessons.json + plan.json.
 * الاستعمال: node build-plans.cjs <workdir>
 */
const fs = require("fs");
const path = require("path");

const STAGES = ["السياق", "البناء", "الزعزعة", "البناء", "الإدماج", "النقل"];

// وحدات MQ مهنية و MC مكملة؛ أما الترميز الرقمي القديم (M01..M19) فيُحسم بالرقم.
function isProfessional(code) {
  if (/^MQ/i.test(code)) return true;
  if (/^MC/i.test(code)) return false;
  return Number(String(code).replace(/\D/g, "")) < 12;
}

function main() {
  const workdir = process.argv[2];
  if (!workdir) {
    console.error("usage: node build-plans.cjs <workdir>");
    process.exit(2);
  }
  const root = path.resolve(workdir);
  const lessons = JSON.parse(fs.readFileSync(path.join(root, "lessons.json"), "utf8"));
  const plan = JSON.parse(fs.readFileSync(path.join(root, "plan.json"), "utf8"));
  const code = plan.code;

  const moduleDir = path.join(root, "module_plans_json");
  const lessonDir = path.join(root, "lesson_plans_json");
  fs.mkdirSync(moduleDir, { recursive: true });
  fs.mkdirSync(lessonDir, { recursive: true });

  // مخططات المقاييس
  plan.units.forEach((unit, index) => {
    const items = lessons.filter((l) => l.unit === unit.code);
    if (items.length === 0) throw new Error("no lessons for " + unit.code);
    const teachable = unit.hours - 3;
    const per = Math.floor(teachable / items.length);
    const rest = teachable - per * items.length;

    const rows = items.map((lesson, i) => ({
      objective: lesson.target,
      duration_h: per + (i === 0 ? rest : 0),
      content: lesson.sections[1].content.slice(0, 2),
      activity: lesson.sections[4].content[0],
      assessment: "ملاحظة مباشرة وتطبيق عملي",
      bold: false,
    }));
    rows.push({
      objective: "التقييم الختامي للمقياس",
      duration_h: 3,
      content: ["مراجعة الكفاءات المكتسبة", "تطبيق عملي ميداني", "مناقشة النتائج"],
      activity: "تقييم فردي داخل الورشة أو الحقل",
      assessment: "اختبار عملي وتقييم شفهي",
      bold: true,
    });

    const data = {
      DOC_TITLE: `المقياس: ${unit.title}`,
      MODULE_CODE_TITLE: `${code} - ${unit.code}: ${unit.title}`,
      MODULE_HOURS: unit.hours,
      TARGET_COMPETENCE: items[0].target,
      CHK_PRO: isProfessional(unit.code) ? "×" : "",
      CHK_COMP: isProfessional(unit.code) ? "" : "×",
      NEXT_COMPETENCIES: plan.units[index + 1]?.title || "لا يوجد",
      PREVIOUS_COMPETENCIES: plan.units[index - 1]?.title || "لا يوجد",
      START_DATE: "",
      END_DATE: "",
      ASSESSMENT_TYPE: "تقييم تكويني وختامي",
      rows,
      OUT_NAME: `${code}_${unit.code}_plan_module`,
    };
    fs.writeFileSync(
      path.join(moduleDir, `${unit.code}.json`),
      JSON.stringify(data, null, 2) + "\n",
      "utf8",
    );
  });

  // مخططات الدروس
  const durations = [10, 15, 10, 10, 10, 5];
  const sectionMap = [0, 1, 3, 2, 4, 5];
  for (const lesson of lessons) {
    const unit = plan.units.find((u) => u.code === lesson.unit);
    const excerptCount =
      lesson.sections.reduce((n, s) => n + s.content.slice(0, 2).join(" ").length, 0) > 900 ? 1 : 2;
    const rows = STAGES.map((stage, i) => {
      const section = lesson.sections[sectionMap[i]];
      return {
        stage,
        links: `${code} / ${lesson.unit} / L${lesson.number}`,
        topic: section.title,
        content: section.content.slice(0, excerptCount),
        duration_min: durations[i],
        teacher_activity: i === 0 ? "يعرض الإشكالية ويطرح الأسئلة" : i === 5 ? "يُلخص ويقوّم ويُقوّم المكتسب" : "يشرح ويُقدّم عرضاً عملياً ويراقب الأداء",
        trainee_activity: i === 0 ? "يشارك بالملاحظة والسؤال" : i === 5 ? "يلخص ما تعلمه ويقترح تطبيقات جديدة" : "ينفذ المهمة ويدوّن ملاحظاته",
        assessment: i === 5 ? "تقييم ختامي قصير" : "ملاحظة مباشرة وأسئلة توجيهية",
      };
    });

    const data = {
      DOC_TITLE: lesson.lessonTitle,
      MODULE_CODE_TITLE: lesson.unitTitle,
      MODULE_HOURS: unit ? unit.hours : "",
      TARGET_COMPETENCE: lesson.target,
      CHK_PRO: isProfessional(lesson.unit) ? "×" : "",
      CHK_COMP: isProfessional(lesson.unit) ? "" : "×",
      NEXT_COMPETENCIES: lessons.find((l) => l.unit === lesson.unit && Number(l.number) === Number(lesson.number) + 1)?.lessonTitle || "وحدة تالية",
      PREVIOUS_COMPETENCIES: lessons.find((l) => l.unit === lesson.unit && Number(l.number) === Number(lesson.number) - 1)?.lessonTitle || "بداية الوحدة",
      DATE: "",
      START_TIME: "",
      END_TIME: "",
      ASSESSMENT_TYPE: "تقييم تكويني",
      INTERMEDIATE_OBJECTIVE: lesson.intermediate,
      MODULE_STAGE: unit ? unit.title : "",
      LESSON_NUMBER: lesson.number,
      LESSON_TITLE: lesson.lessonTitle,
      LESSON_AUDIENCE: "المتربصون",
      LESSON_HOURS: 1,
      CLOSING: lesson.sections[5].content[0],
      MATERIALS: "البرنامج الرسمي، عدة المهنة، وسائل إيضاح",
      HOMEWORK: "مراجعة عناصر الدرس وتحضير تطبيق عملي قصير",
      MATERIAL_QTY: "حسب عدد المتربصين",
      SUPPLIES: "أدوات الحقل والورشة",
      SPACE: "الورشة أو الحقل التطبيقي",
      NOTES: lesson.sections[3].content[0],
      PROCEDURE: lesson.sections[4].content[0],
      rows,
      OUT_NAME: `${code}_${lesson.unit}_L${lesson.number}_plan_lesson`,
    };
    fs.writeFileSync(
      path.join(lessonDir, `${lesson.file}.json`),
      JSON.stringify(data, null, 2) + "\n",
      "utf8",
    );
  }

  console.log(`module plans: ${plan.units.length}`);
  console.log(`lesson plans: ${lessons.length}`);
}

main();

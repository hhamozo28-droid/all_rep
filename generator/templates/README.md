# قوالب المخططات السلوكية — Dorosi

قالبان فارغان لتوليد مخططات التخصصات الجديدة على منصة دروسي. لا يحتويان أي محتوى من التخصصات الحالية، ولا يعدّلان `generator/specs/` أو `subjects_*`.

## الملفات

```
templates/
├─ lesson_behavior/
│  ├─ template.html      قالب مخطط الدرس (سلوك) — 7 أعمدة، 6 مراحل، بطاقة تقنية
│  ├─ template.json      عقد البيانات وقواعد التحقق
│  └─ blank.pdf          نسخة فارغة للمعاينة
├─ module_behavior/
│  ├─ template.html      قالب مخطط المقياس (سلوك) — 5 أعمدة، أغراض وسيطة
│  ├─ template.json
│  └─ blank.pdf
├─ fonts/Amiri-{Regular,Bold}.ttf
├─ blanks/{lesson,module}.json   بيانات فارغة لتوليد النسخة الفارغة
├─ samples/MQ2_{lesson03,module}.json  عينتان ذهبيتان للاختبار فقط
├─ reference/{lesson,module}/*.png    صفحات الوثيقتين الأصليتين للمقارنة البصرية
├─ render.mjs            HTML + JSON → PDF عبر Chrome headless
└─ validate.mjs          فحص العقود والعينات
```

## الاستخدام

```bash
cd C:\Users\mizou\projects\all_rep\generator\templates

# توليد نسخة فارغة للمعاينة
node render.mjs lesson_behavior/template.html blanks/lesson.json lesson_behavior/blank.pdf
node render.mjs module_behavior/template.html blanks/module.json module_behavior/blank.pdf

# توليد عينة اختبار
node render.mjs lesson_behavior/template.html samples/MQ2_lesson03.json samples/MQ2_lesson03.pdf
node render.mjs module_behavior/template.html samples/MQ2_module.json samples/MQ2_module.pdf

# التحقق
node validate.mjs
```

`render.mjs` يقرأ `template.json` المجاور تلقائياً ليأخذ التوقيع الافتراضي وقواعد دمج الخلايا. يمكن تجاوز مسار Chrome عبر `CHROME_PATH`.

## عقد البيانات

- الحقول الثابتة: `{{UPPER_SNAKE}}` (مثال `MODULE_CODE_TITLE`، `LESSON_HOURS`).
- صفوف الجدول: مصفوفة `rows` تُحقن في `{{#ROWS}} … {{/ROWS}}`.
- حقول الصف:
  - درس: `stage`, `links`, `topic`, `content[]`, `duration_min`, `teacher_activity`, `trainee_activity`, `assessment`.
  - مقياس: `objective`, `duration_h`, `content[]`, `activity`, `assessment`, `bold`, `clarity`.
- `{{{stage_cell}}}` تحسبها أداة العرض: دمج رأسي لخلايا المرحلة المتطابقة (`rowspan`).
- `{{{tr_attrs}}}` تضيف `class="bold"` للصفوف المميزة (مثل امتحان المجازاة).
- القيم المصفوفة تُعرض كقائمة `<ul class="content">`.

## قواعد ثابتة

- التوقيع: `منصة دروسي` / `الأستاذ حمزة شعيب` (من `template.json`، لا يُكتب في بيانات التوليد).
- الخط: Amiri Regular/Bold مضمّن في `fonts/`، RTL، A4 عرضي، رأس الجدول يتكرر في كل صفحة، الصفوف لا تنقسم.
- الوحدة: الدرس بالدقائق، المقياس بالساعات. امتحان المجازاة (3 ساعات) خارج الساعات الرسمية للمقياس.
- تحذيرات لا تصحيح صامت: مجموع مدد الدرس مقابل مدته المعلنة، مجموع ساعات المقياس مقابل ساعاته الرسمية، وجود هدف فارغ، قياس بلا `source`/`clarity`.

## التوليد اللاحق للتخصصات الجديدة

1. استخراج MQ/MC والكفاءات والدروس من برنامج التخصص.
2. إنشاء ملف بيانات مقياس وملف بيانات لكل درس من النماذج الفارغة.
3. التحقق بـ `validate.mjs`، ثم الرندر إلى PDF.
4. الرفع إلى `archive.org/download/<code>/المخططات/`، تحديث `manifests/all.json`، ثم `sync-lessons-db.mjs --mode=replace`.

القياسات المستخرجة يجب أن تحمل دائماً `source` و`clarity` (`clear|ambiguous|missing`) لمنع تكرار خطأ ELE0704 MC5.

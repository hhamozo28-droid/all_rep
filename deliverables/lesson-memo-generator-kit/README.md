# عدة مولّد المذكرات والمخططات — منصة دروسي

حزمة جامعة لملفات المولّد والقوالب المستعملة في إنتاج **مذكرات الدروس** و**مخططات المقاييس** و**مخططات الدروس** لتخصصات التكوين المهني.

## المحتويات

```
lesson-memo-generator-kit/
├─ skill/                     مهارة lesson-memo-generator (Node.js)
│  ├─ SKILL.md                دليل الاستعمال الكامل
│  ├─ scripts/                البناء والتحقق والتوليد والنشر
│  │  ├─ extract-program.cjs  استخراج نص برنامج التكوين من PDF
│  │  ├─ build.cjs            تحويل lessons.json إلى ملفات JSON نهائية
│  │  ├─ validate.cjs         التحقق من الأقسام الستة والفقرات واللغة
│  │  ├─ render-all.cjs       توليد مذكرات PDF
│  │  ├─ verify-pdfs.cjs      التحقق من صفحات المذكرات ومحتواها
│  │  ├─ build-plans.cjs      بناء مخططات المقاييس والدروس
│  │  ├─ render-plans.cjs     توليد مخططات PDF
│  │  ├─ publish.cjs          رفع المذكرات وتحديث الروابط
│  │  ├─ publish-files.cjs    رفع عام لأي مجلد/لاحقة
│  │  └─ create-specialty.cjs إنشاء تخصص جديد
│  ├─ reference/              مخطط الدرس وخطة نموذجية
│  └─ examples/HRT04Q/        مثال كامل (14 درساً)
├─ templates/                 قوالب العرض (HTML/JSON) ومحرك التوليد
│  ├─ lesson_memo/            قالب مذكرة الدرس A4 أفقية
│  ├─ module_behavior/        قالب مخطط المقياس
│  ├─ lesson_behavior/        قالب مخطط الدرس
│  ├─ render.mjs              محرك تحويل JSON إلى PDF
│  ├─ validate.mjs            محقق بنية القوالب
│  ├─ blanks/                 مخططات JSON فارغة
│  ├─ samples/                نماذج جاهزة (JSON + PDF)
│  ├─ reference/              صور مرجعية للمخرجات المتوقعة
│  └─ fonts/                  خط Amiri
├─ pipeline/                  نواة المولّد القديمة (Python)
│  ├─ memo_lib.py             مكتبة توليد المذكرات
│  ├─ plan_lib.py             مكتبة توليد المخططات
│  ├─ make_plan_diagrams.py   مخططات المقاييس والدروس
│  ├─ make_diagrams.py        الرسوم التوضيحية
│  ├─ generate_memos.py       توليد المذكرات
│  ├─ run_plans.py            تشغيل مخططات تخصص
│  ├─ fonts2/                 خطوط عربية للرسوم
│  └─ plan_fonts/             خطوط عربية للمخططات
└─ examples/MES0702/
   ├─ spec.json               مواصفة التخصص من البرنامج الرسمي
   ├─ subjects.json           المواد المستخرجة
   ├─ plan.json               الخطة المعتمدة (12 وحدة / 41 حصة)
   ├─ lessons.json            محتوى 41 درساً جاهزاً للبناء
   └─ GENERATION-PLAN.md      خطة التنفيذ الكاملة خطوة بخطوة
```

## المتطلبات

- Node.js 20 أو أحدث.
- Python 3 مع المكتبات المستعملة في `pipeline/` (تختلف حسب السكربت: `arabic-reshaper`، `python-bidi`، `reportlab`، `Pillow`...).
- ملف `.env.local` في جذر المشروع عند النشر:
  ```
  DATABASE_URL=...
  ARCHIVE_ACCESS_KEY_ID=...
  ARCHIVE_SECRET_ACCESS_KEY=...
  ```

## الاستعمال السريع (Node.js)

من جذر المشروع:

```powershell
npm install --prefix skills/lesson-memo-generator
node skills/lesson-memo-generator/scripts/build.cjs   skills/lesson-memo-generator/work/<CODE> --code <CODE>
node skills/lesson-memo-generator/scripts/validate.cjs skills/lesson-memo-generator/work/<CODE>
node skills/lesson-memo-generator/scripts/render-all.cjs skills/lesson-memo-generator/work/<CODE>
node skills/lesson-memo-generator/scripts/verify-pdfs.cjs skills/lesson-memo-generator/work/<CODE>/out
node skills/lesson-memo-generator/scripts/build-plans.cjs skills/lesson-memo-generator/work/<CODE>
node skills/lesson-memo-generator/scripts/render-plans.cjs skills/lesson-memo-generator/work/<CODE>
```

المدخل المطلوب: مجلد `work/<CODE>/` يحتوي `plan.json` و`lessons.json`.

## استعمال القوالب مباشرة

```powershell
node templates/render.mjs --template lesson_memo --input data.json --output out.pdf
node templates/validate.mjs
```

راجع `templates/README.md` للتفاصيل، و`templates/samples/` لنماذج جاهزة.

## مثال MES0702

1. راجع `examples/MES0702/GENERATION-PLAN.md`.
2. أنشئ `work/MES0702/` وضع فيه `plan.json` و`lessons.json`.
3. نفّذ أوامر الاستعمال السريع أعلاه.

## ملاحظات

- أسماء ملفات المخرجات ASCII: `<CODE>_<UNIT>_<LESSON>.pdf`.
- المذكرات عربية خالصة داخل الأقسام، وستة أقسام ثابتة، و3–4 فقرات لكل قسم.
- `MQ` وحدات مهنية و`MC` وحدات مكملة.
- لا ترفع إلى الأرشيف إلا بعد التحقق الفعلي بـ MD5.

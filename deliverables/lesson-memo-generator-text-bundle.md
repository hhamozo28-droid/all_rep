# حزمة نصية كاملة لمشروع مولّد المذكرات والمخططات

هذه حزمة مصدرية نصية واحدة تحتوي كل ملفات المشروع النصية. أعد بناء المشروع بإعادة كتابة كل ملف في مساره المذكور حرفياً.

## تعليمات للعميل المستقبل

1. اقرأ كل كتلة تبدأ بـ `FILE:` وتنتهي بـ `END FILE`، واكتب محتواها في المسار النسبي نفسه داخل المشروع.
2. لا تعِد صياغة الكود ولا تدمج ملفين. حافظ على الأسماء والبنية.
3. الملفات الثنائية غير مدرجة في هذه الحزمة: الخطوط (`.ttf`)، ملفات PDF النموذجية، والصور المرجعية (`.png`). اطلبها من المستخدم إن احتجت إليها.
4. بعد إعادة البناء، اتبع `examples/MES0702/GENERATION-PLAN.md` لإعادة توليد المذكرات والمخططات.
5. التحقق: `node skill/scripts/validate.cjs <workdir>` ثم `node skill/scripts/render-all.cjs <workdir>`.

## فهرس الملفات المدرجة

- `README.md`
- `examples/MES0702/GENERATION-PLAN.md`
- `examples/MES0702/lessons.json`
- `examples/MES0702/plan.json`
- `examples/MES0702/spec.json`
- `pipeline/README-generator.md`
- `pipeline/README.md`
- `pipeline/auto_memos.py`
- `pipeline/auto_specialty.py`
- `pipeline/content_template.py`
- `pipeline/generate_all.py`
- `pipeline/generate_combined.py`
- `pipeline/generate_memos.py`
- `pipeline/make_diagrams.py`
- `pipeline/make_flows.py`
- `pipeline/make_flows_gen.py`
- `pipeline/make_links_docx.py`
- `pipeline/make_plan_diagrams.py`
- `pipeline/memo_lib.py`
- `pipeline/parse_subjects.py`
- `pipeline/plan_lib.py`
- `pipeline/run_all.py`
- `pipeline/run_plans.py`
- `skill/.gitignore`
- `skill/SKILL.md`
- `skill/examples/HRT04Q/README.md`
- `skill/examples/HRT04Q/json/mc1_l01.json`
- `skill/examples/HRT04Q/json/mc1_l02.json`
- `skill/examples/HRT04Q/json/mc2_l01.json`
- `skill/examples/HRT04Q/json/mc2_l02.json`
- `skill/examples/HRT04Q/json/mc2_l03.json`
- `skill/examples/HRT04Q/json/mc2_l04.json`
- `skill/examples/HRT04Q/json/mq1_l01.json`
- `skill/examples/HRT04Q/json/mq1_l02.json`
- `skill/examples/HRT04Q/json/mq1_l03.json`
- `skill/examples/HRT04Q/json/mq1_l04.json`
- `skill/examples/HRT04Q/json/mq2_l01.json`
- `skill/examples/HRT04Q/json/mq2_l02.json`
- `skill/examples/HRT04Q/json/mq2_l03.json`
- `skill/examples/HRT04Q/json/mq2_l04.json`
- `skill/examples/HRT04Q/lessons.json`
- `skill/examples/HRT04Q/program-summary.ar.txt`
- `skill/package-lock.json`
- `skill/package.json`
- `skill/reference/hrt04q.plan.json`
- `skill/reference/lesson-schema.md`
- `skill/scripts/build-plans.cjs`
- `skill/scripts/build.cjs`
- `skill/scripts/create-specialty.cjs`
- `skill/scripts/extract-program.cjs`
- `skill/scripts/lib/env.cjs`
- `skill/scripts/publish-files.cjs`
- `skill/scripts/publish.cjs`
- `skill/scripts/render-all.cjs`
- `skill/scripts/render-plans.cjs`
- `skill/scripts/validate.cjs`
- `skill/scripts/verify-pdfs.cjs`
- `skill/specialties-index.json`
- `templates/README.md`
- `templates/blanks/lesson.json`
- `templates/blanks/module.json`
- `templates/gen-int1202.mjs`
- `templates/lesson_behavior/template.html`
- `templates/lesson_behavior/template.json`
- `templates/lesson_memo/template.html`
- `templates/lesson_memo/template.json`
- `templates/make-int1202-docx.mjs`
- `templates/module_behavior/template.html`
- `templates/module_behavior/template.json`
- `templates/render-int1202.mjs`
- `templates/render.mjs`
- `templates/samples/MQ2_lesson03.json`
- `templates/samples/MQ2_module.json`
- `templates/validate.mjs`

## ملفات غير مدرجة (ثنائية أو بيانات ضخمة)

- `examples/MES0702/subjects.json`
- `pipeline/fonts2/Almarai-Bold.ttf`
- `pipeline/fonts2/Almarai-Regular.ttf`
- `pipeline/fonts2/Cairo-var.ttf`
- `pipeline/fonts2/IBMPlexSansArabic-Bold.ttf`
- `pipeline/fonts2/IBMPlexSansArabic-Regular.ttf`
- `pipeline/fonts2/IBMPlexSansArabic-SemiBold.ttf`
- `pipeline/fonts2/NotoKufiArabic-Bold.ttf`
- `pipeline/fonts2/NotoKufiArabic-Regular.ttf`
- `pipeline/fonts2/NotoNaskhArabic-Bold.ttf`
- `pipeline/fonts2/NotoNaskhArabic-Regular.ttf`
- `pipeline/plan_fonts/Amiri-Bold.ttf`
- `pipeline/plan_fonts/Amiri-Regular.ttf`
- `pipeline/plan_fonts/Tajawal-Bold.ttf`
- `pipeline/plan_fonts/Tajawal-Regular.ttf`
- `templates/fonts/Amiri-Bold.ttf`
- `templates/fonts/Amiri-Regular.ttf`
- `templates/lesson_behavior/blank.pdf`
- `templates/module_behavior/blank.pdf`
- `templates/reference/lesson/01.png`
- `templates/reference/lesson/02.png`
- `templates/reference/lesson/03.png`
- `templates/reference/lesson/04.png`
- `templates/reference/lesson/05.png`
- `templates/reference/lesson/06.png`
- `templates/reference/lesson/07.png`
- `templates/reference/lesson/08.png`
- `templates/reference/module/01.png`
- `templates/reference/module/02.png`
- `templates/reference/module/03.png`
- `templates/samples/MQ2_lesson03.pdf`
- `templates/samples/MQ2_module.pdf`

---

=================================================================
FILE: README.md
=================================================================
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

END FILE

=================================================================
FILE: examples/MES0702/GENERATION-PLAN.md
=================================================================
# خطة توليد ونشر مذكرات ومخططات التخصص `MES0702`

> **الغرض:** وثيقة تنفيذ كاملة تسمح لعميل ذكاء اصطناعي آخر بإعادة إنتاج المهمة من الصفر لنفس التخصص (`MES0702` — حلاقة الرجال)، أو تكييفها لتخصص آخر بنفس المنهجية.
>
> **الحجم:** نص Markdown فقط، أقل من 25 ميغابايت بكثير (عشرات الكيلوبايتات).
>
> **المشروع:** `D:\dordoc` (منصة دروسي / all_rep)، مهارة `skills/lesson-memo-generator`.

---

## 0) الملخص التنفيذي

| العنصر | القيمة |
|---|---|
| ملف البرنامج | `D:\برامج التكوين\MES0702PE.pdf` |
| الرمز الرسمي داخل البرنامج | `MES0702` |
| اسم الملف | `MES0702PE.pdf` (لا يُعتمد كرمز) |
| العنوان | حلاقة الرجال (Coiffure hommes) |
| المستوى | CAP II، 2023، تأشيرة `MES15/07/23` |
| المدة | 12 شهراً، **952 سا** (منها 84 سا تدريب تطبيقي) |
| عدد الوحدات | **12** (7 مهنية MQ1–MQ7 + 5 مكملة MC1–MC5) |
| عدد الحصص | **41** |
| المخرجات المرفوعة | 41 مذكرة + 12 مخطط مقياس + 41 مخطط درس = **94 ملفاً** |
| الحجم الكلي | **14.49 ميغابايت** (14,492,207 بايت) |
| عنصر الأرشيف | `mes0702` (موجود مسبقاً) |
| صف قاعدة البيانات | `91c4aa2a-29d9-4855-bff8-33a2da930a43` — `code = "MES0702 حلاقة الرجال"` |
| المجلدات في المنصة | `المذكرات`، `مخططات المقاييس`، `مخططات الدروس` |
| المسار | `track = 'pe'` |

**قرار المستخدم في هذه المهمة:** استبدال كامل للبيانات القديمة (33 رابطاً قديماً و`modules=2222` غير صحيحة) بالعمل الجديد، مع إعادة استعمال عنصر الأرشيف الموجود `mes0702` بدل إنشاء عنصر جديد.

---

## 1) القواعد الذهبية (لا تُخالف)

1. **العربية الخالصة** داخل أقسام المذكرات: لا حروف لاتينية إطلاقاً (ولا سيريلية ولا صينية...). الأكواد الإدارية مثل `MQ1` مسموحة في الرأس فقط.
2. **ستة أقسام** بهذا الترتيب والنص الحرفي:
   `التهيئة والسياق` → `المفاهيم الأساسية` → `الأمثلة المحللة` → `الأخطاء الشائعة وتصحيحاتها` → `التطبيقات العملية` → `التقنيات والتفاصيل`.
3. كل قسم: **3 إلى 4 فقرات فعلية**، لا عناوين فارغة ولا جمل عامة مكررة.
4. عنوان الشريط في المذكرة = **عنوان الحصة نفسه حرفياً** (مثال: `الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون`).
5. التوقيع أعلى الصفحة: `منصة دروسي / الأستاذ : حمزة شعيب`.
6. أسماء الملفات **ASCII فقط**: `MES0702_MQ1_L01.pdf` (لا عربية ولا مسافات في الاسم المحلي).
7. **لا ترفع فوق تخصص موجود بالقوة**: افحص أولاً واعرض الفرق واطلب قراراً (استبدال/دمج/رمز جديد).
8. **لا تعتبر HTTP 200 دليل حفظ على الأرشيف**: تحقق بـ MD5 الفعلي. ولا تُعد رفع ملف غير متحقق.
9. احفظ كل عمل قابل لإعادة الاستخدام في `work/MES0702/` (مستثنى من git).
10. لا تعدّل قوالب المذكرات أو المخططات إلا لإصلاح خلل عرض.

---

## 2) البيئة والمدخلات

### 2.1 المتطلبات
- Node.js (جلسة الإنجاز: v26).
- `pdf-parse` داخل المهارة: `skills/lesson-memo-generator/node_modules`.
- `pg` في جذر المشروع `D:\dordoc\node_modules`.
- `.env.local` في جذر المشروع يحتوي:
  - `DATABASE_URL`
  - `ARCHIVE_ACCESS_KEY_ID`
  - `ARCHIVE_SECRET_ACCESS_KEY`
- الوصول إلى `archive.org` و`s3.us.archive.org` و`allrep-theta.vercel.app`.

### 2.2 تثبيت اعتماديات المهارة عند الحاجة
```powershell
npm install --prefix skills/lesson-memo-generator
```

### 2.3 ملف DNS مساعد (عند مشاكل التوجيه)
أنشئ `dns-fix.cjs`:
```js
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");
```
استعمل `-r` عند تشغيل سكربتات الشبكة/القاعدة:
```powershell
$env:NODE_OPTIONS='--dns-result-order=ipv4first'
node -r "C:\path\to\dns-fix.cjs" script.cjs
```

### 2.4 مهم حول PowerShell
علامات التنصيص في أوامر `node -e` الطويلة تُفسد الاستعلامات. **اكتب كل سكربت في ملف `.cjs`** ثم شغّله. هذه قاعدة إلزامية.

---

## 3) المرحلة 1: استخراج البرنامج وتحليله

```powershell
New-Item -ItemType Directory -Force "D:\dordoc\skills\lesson-memo-generator\work\MES0702" | Out-Null
Copy-Item "D:\برامج التكوين\MES0702PE.pdf" "D:\dordoc\skills\lesson-memo-generator\work\MES0702\program.pdf" -Force
cd D:\dordoc\skills\lesson-memo-generator
node scripts/extract-program.cjs work/MES0702/program.pdf work/MES0702/program.txt
```

ثم اقرأ `program.txt` كاملاً (52 صفحة، ~40,811 حرفاً) واستخرج:
- الرمز والعنوان والمدة.
- جدول الوحدات والساعات.
- لكل وحدة: الكفاءات، معايير الأداء، عناصر المحتوى، الأدوات، شروط التقييم.
- المحاور التي ستؤسس عليها الحصص (2–4 لكل وحدة عادةً، دون اختراع).

### 3.1 بنية برنامج MES0702 المرصودة

| الوحدة | العنوان | الساعات |
|---|---|---|
| MQ1 | استقبال الزبون | 51 |
| MQ2 | الشامبو والعناية بالشعر | 104 |
| MQ3 | قص الشعر | 127 |
| MQ4 | الصبغ وإزالة اللون | 107 |
| MQ5 | تعديل بنية الشعر | 107 |
| MQ6 | تصفيف الشعر | 79 |
| MQ7 | حلاقة اللحية والشارب | 85 |
| MC1 | الرسم | 70 |
| MC2 | الإعلام الآلي | 34 |
| MC3 | النظافة والأمن والبيئة | 42 |
| MC4 | تقنيات التعبير | 28 |
| MC5 | حماية المستهلك | 34 |

مجموع الوحدات: 868 سا + تدريب تطبيقي 84 سا = **952 سا**.

---

## 4) المرحلة 2: فحص التعارض قبل أي كتابة/رفع

### 4.1 قاعدة البيانات
سكربت `check-specialty.cjs`:
```js
const pg = require("pg");
const fs = require("fs");
const env = fs.readFileSync("D:/dordoc/.env.local", "utf8");
const m = env.match(/DATABASE_URL=(.+)/);
const c = new pg.Client({ connectionString: m[1].trim(), ssl: { rejectUnauthorized: false } });
c.connect()
  .then(async () => {
    const r = await c.query(
      "select id,code,name,modules,lessons,files_count,size_mb,track,jsonb_array_length(coalesce(other_links,'[]'::jsonb)) as links from specialties where split_part(upper(code),' ',1) = $1",
      [process.argv[2]]
    );
    console.log(JSON.stringify(r.rows, null, 2));
    await c.end();
  })
  .catch((e) => { console.error(e.message); process.exit(1); });
```
تشغيل:
```powershell
cd D:\dordoc
$env:NODE_PATH='D:\dordoc\node_modules'
node -r "C:\path\to\dns-fix.cjs" check-specialty.cjs MES0702
```
القاعدة: البحث دائماً بالبادئة `split_part(upper(code),' ',1)` لأن الكود يُخزَّن مع الاسم العربي.

### 4.2 الأرشيف
```powershell
# في PowerShell
Invoke-WebRequest "https://archive.org/metadata/mes0702" | Select-Object -ExpandProperty Content | Out-File -Encoding utf8 mes0702-metadata.json
```
أو:
```js
const r = await fetch("https://archive.org/metadata/mes0702");
console.log(await r.text());
```
افحص `metadata.identifier` و`files_count` وقائمة الملفات.

### 4.3 الوضع المرصود لهذه المهمة والقرار
- الصف القديم: `MES0702 حلاقة الرجال`، الاسم `مخططات + مذكرات`، `modules=2222` (قيمة خاطئة)، `lessons=42`، `files_count=33`، `size_mb=4.20`، 33 رابطاً (22 `المذكرات` + 11 `المخططات`).
- عنصر الأرشيف `mes0702` موجود: 258 ملفاً قديماً (~604 ميغابايت) بينها `docx` و`pdf` بأسماء عربية قديمة.
- **قرار المستخدم:** استبدال كامل للبيانات والروابط، وإعادة استعمال العنصر.

---

## 5) المرحلة 3: الخطة `plan.json`

### 5.1 الشكل
```json
{
  "code": "MES0702",
  "title": "حلاقة الرجال",
  "hours": 952,
  "units": [
    {
      "code": "MQ1",
      "title": "استقبال الزبون",
      "hours": 51,
      "lessons": [
        { "number": "01", "title": "الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون" }
      ]
    }
  ]
}
```

### 5.2 الخطة الكاملة المعتمدة (12 وحدة / 41 حصة)

| الوحدة | الحصة | العنوان الكامل |
|---|---|---|
| MQ1 — استقبال الزبون (51 سا) | 01 | الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون |
| | 02 | الحصة الثانية: تشخيص حاجيات الزبون وعرض الخدمات |
| | 03 | الحصة الثالثة: تثبيت الزبون وتجهيز البياضات والأدوات |
| MQ2 — الشامبو والعناية بالشعر (104 سا) | 01 | الحصة الأولى: فحص فروة الرأس والشعر |
| | 02 | الحصة الثانية: اختيار المنتجات وتقنيات الغسل |
| | 03 | الحصة الثالثة: تنفيذ الشامبو والغسل والتجفيف |
| | 04 | الحصة الرابعة: العناية بالشعر والتدليك |
| MQ3 — قص الشعر (127 سا) | 01 | الحصة الأولى: مورفولوجيا الوجه وأنماط القص |
| | 02 | الحصة الثانية: أدوات القص والتحكم فيها |
| | 03 | الحصة الثالثة: تقنيات التدريج |
| | 04 | الحصة الرابعة: التخفيف والغرة |
| | 05 | الحصة الخامسة: تصحيح القصة ولمساتها النهائية |
| MQ4 — الصبغ وإزالة اللون (107 سا) | 01 | الحصة الأولى: أساسيات لون الشعر والدائرة اللونية |
| | 02 | الحصة الثانية: مقياس الدرجات والانعكاسات |
| | 03 | الحصة الثالثة: إزالة اللون |
| | 04 | الحصة الرابعة: تقنيات الصبغ |
| MQ5 — تعديل بنية الشعر (107 سا) | 01 | الحصة الأولى: التمويج الدائم: المبدأ والتحضير |
| | 02 | الحصة الثانية: تنفيذ التمويج الدائم |
| | 03 | الحصة الثالثة: تمليس الشعر |
| | 04 | الحصة الرابعة: علاجات الشعر والكيراتين |
| MQ6 — تصفيف الشعر (79 سا) | 01 | الحصة الأولى: التسريح بالفرشاة |
| | 02 | الحصة الثانية: التصفيف البسيط |
| | 03 | الحصة الثالثة: التصفيف العصري والمنمق |
| MQ7 — حلاقة اللحية والشارب (85 سا) | 01 | الحصة الأولى: أنواع الجلد والاحتياطات الصحية |
| | 02 | الحصة الثانية: مواد وأدوات الحلاقة |
| | 03 | الحصة الثالثة: تقنيات الحلاقة والتخطيط |
| | 04 | الحصة الرابعة: تشكيل اللحية والشارب والسوالف |
| MC1 — الرسم (70 سا) | 01 | الحصة الأولى: أساسيات الرسم: الخطوط والأشكال والتظليل |
| | 02 | الحصة الثانية: الدائرة اللونية وتناسق الألوان |
| | 03 | الحصة الثالثة: الرسم التقني وقراءة المخططات |
| MC2 — الإعلام الآلي (34 سا) | 01 | الحصة الأولى: مكونات الحاسوب وتشغيله |
| | 02 | الحصة الثانية: إدارة الملفات والمجلدات |
| | 03 | الحصة الثالثة: معالجة النصوص والجداول |
| | 04 | الحصة الرابعة: البحث في الإنترنت والبريد الإلكتروني |
| MC3 — النظافة والأمن والبيئة (42 سا) | 01 | الحصة الأولى: النظافة والترتيب في صالون الحلاقة |
| | 02 | الحصة الثانية: مخاطر المهنة والأمراض المهنية |
| | 03 | الحصة الثالثة: حماية البيئة في المهنة |
| MC4 — تقنيات التعبير (28 سا) | 01 | الحصة الأولى: التعبير الكتابي وتحرير الرسائل |
| | 02 | الحصة الثانية: التعبير الشفهي والتواصل المهني |
| MC5 — حماية المستهلك (34 سا) | 01 | الحصة الأولى: حقوق المستهلك ومسؤولياته |
| | 02 | الحصة الثانية: الاستهلاك الواعي وحل النزاعات |

**ملاحظة:** `MQ` وحدات مهنية و`MC` وحدات مكملة؛ `build-plans.cjs` يصنف `MQ*` مهنية و`MC*` مكملة (مع ترميز رقمي قديم `M01...` يُحسم بالرقم).

---

## 6) المرحلة 4: تأليف المحتوى

### 6.1 مخطط الدرس (عنصر من `lessons.json`)
```json
{
  "file": "mes0702_mq1_01",
  "unit": "MQ1",
  "unitTitle": "MES0702 - MQ1: استقبال الزبون",
  "number": "01",
  "lessonTitle": "الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون",
  "target": "يستقبل المتعلم الزبون بلباقة ويتواصل معه وفق قواعد المهنة.",
  "intermediate": "إرساء مهارات الترحيب والإنصات وفهم طلب الزبون قبل بدء أي خدمة.",
  "sections": [
    { "title": "التهيئة والسياق", "content": ["...", "...", "..."] },
    { "title": "المفاهيم الأساسية", "content": ["...", "...", "..."] },
    { "title": "الأمثلة المحللة", "content": ["...", "...", "..."] },
    { "title": "الأخطاء الشائعة وتصحيحاتها", "content": ["...", "...", "..."] },
    { "title": "التطبيقات العملية", "content": ["...", "...", "..."] },
    { "title": "التقنيات والتفاصيل", "content": ["...", "...", "..."] }
  ]
}
```

### 6.2 منهجية كل قسم
- **التهيئة والسياق:** سؤال افتتاحي يربط خبرة المتعلم بالدرس + موقع الحصة في الوحدة + مشكلة ميدانية حقيقية.
- **المفاهيم الأساسية:** تعريفات المهنة بدقة (3–4 مفاهيم)، بلا حشو ولا عموميات.
- **الأمثلة المحللة:** حالات ملموسة بأرقام (كميات، حرارات، أزمنة، درجات) مسندة إلى البرنامج أو إلى الممارسة المهنية الآمنة.
- **الأخطاء الشائعة وتصحيحاتها:** 3–4 صيغ «خطأ: ... التصحيح: ...».
- **التطبيقات العملية:** تمارين ورشة قابلة للتنفيذ والتقييم (تمثيل أدوار، قوائم تحقق، قياس زمني).
- **التقنيات والتفاصيل:** حيل مهنية دقيقة تحسن الجودة أو السلامة أو تجربة الزبون.

### 6.3 قواعد اللغة والأسلوب
- فقرات كاملة، جمل متوسطة، عربية فصحى مبسطة.
- لا كلمات أجنبية؛ عند الضرورة القصوى اسم بين قوسين فقط، والأفضل تجنبه.
- لا تخاطب بلهجة عامية، واستعمل صيغة مهنية محايدة.
- لا تكرر العبارات نفسها بين الدروس.
- الأرقام بالأرقام العربية (0–9) أو بالألفاظ، المهم التجانس.

### 6.4 طريقة العمل على دفعات
1. أنشئ `batch1.json` … `batch6.json` (مثال التقسيم: 7 + 9 + 7 + 7 + 7 + 4 = 41).
2. كل دفعة مصفوفة دروس كاملة بنفس المخطط.
3. بعد كل دفعة شغّل سكربت الفحص (6.5).
4. صحح قبل الانتقال للدفعة التالية.
5. ادمج الدفعات في `lessons.json` مع مطابقة الخطة (6.6).

### 6.5 سكربت الفحص `check-batch.cjs`
```js
const fs = require("fs");
const allowed = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF0-9\u0660-\u0669\s،؛؟!.,:()«»\-–—…\/%+*="'\[\]{}]/;
for (const f of process.argv.slice(2)) {
  const a = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const l of a) {
    if (l.sections.length !== 6) console.log(`${f} ${l.file}: sections=${l.sections.length}`);
    for (const s of l.sections) {
      if (s.content.length < 3 || s.content.length > 4) console.log(`${f} ${l.file} [${s.title}]: paragraphs=${s.content.length}`);
      for (const p of s.content) {
        const bad = [...p].filter((ch) => !allowed.test(ch));
        if (bad.length) console.log(`${f} ${l.file} [${s.title}]: BAD ${JSON.stringify([...new Set(bad)])} :: ${p.slice(0, 90)}`);
      }
    }
  }
  console.log(`${f}: ${a.length} lessons checked`);
}
```
تشغيل:
```powershell
node check-batch.cjs batch1.json batch2.json batch3.json batch4.json batch5.json batch6.json
```
يجب ألا يطبع أي سطر `BAD` أو `paragraphs=` خارج 3–4 أو `sections=` غير 6.

### 6.6 الدمج `merge-batches.cjs`
```js
const fs = require("fs");
const path = require("path");
const dir = process.argv[2];
const files = fs.readdirSync(dir)
  .filter((f) => /^batch\d+\.json$/.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
const all = [];
for (const f of files) {
  const arr = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  all.push(...arr);
  console.log(`${f}: ${arr.length}`);
}
const plan = JSON.parse(fs.readFileSync(path.join(dir, "plan.json"), "utf8"));
const planLessons = plan.units.flatMap((u) => u.lessons.map((l) => ({ unit: u.code, number: l.number, title: l.title })));
console.log(`total: ${all.length}, plan: ${planLessons.length}`);
if (all.length !== planLessons.length) throw new Error("count mismatch");
all.forEach((l, i) => {
  const p = planLessons[i];
  if (l.unit !== p.unit || l.number !== p.number || l.lessonTitle !== p.title) {
    console.log(`MISMATCH ${i}: ${l.unit}/${l.number} "${l.lessonTitle}" != ${p.unit}/${p.number} "${p.title}"`);
  }
});
fs.writeFileSync(path.join(dir, "lessons.json"), JSON.stringify(all, null, 2));
console.log("lessons.json written");
```
```powershell
cd D:\dordoc\skills\lesson-memo-generator
node merge-batches.cjs work/MES0702
```

### 6.7 مشاكل JSON المعروفة عند التأليف اليدوي
- **سطر جديد داخل سلسلة**: غير مسموح في JSON. إن ظهر خطأ `Bad control character in string literal`، ابحث عن السطر الذي لم يُغلق بقوس.
- **قوس إغلاق ناقص قبل الفاصلة**: `...نص.,` بدل `...نص.",`.
- **حروف دخيلة**: تسرب حرف سيريلي أو صيني داخل نص عربي (حدث فعلاً: `должен`، `陪`). سكربت 6.5 يكشفها.
- **إصلاح آلي آمن**: لا تُصلح بالقوة العمياء؛ اقرأ السطر، صححه، ثم `JSON.parse` للتحقق.

---

## 7) المرحلة 5: البناء والتحقق والتوليد

```powershell
cd D:\dordoc
node skills/lesson-memo-generator/scripts/build.cjs skills/lesson-memo-generator/work/MES0702 --code MES0702
node skills/lesson-memo-generator/scripts/validate.cjs skills/lesson-memo-generator/work/MES0702
node skills/lesson-memo-generator/scripts/render-all.cjs skills/lesson-memo-generator/work/MES0702
node skills/lesson-memo-generator/scripts/verify-pdfs.cjs skills/lesson-memo-generator/work/MES0702/out
```

**النتائج المتوقعة:**
- `build.cjs`: 41 سطر `built ... -> MES0702_...`
- `validate.cjs`: 41 × `OK` ثم `ALL_CLEAN (41 lessons)`
- `render-all.cjs`: 41 ملف PDF في `work/MES0702/out/`
- `verify-pdfs.cjs`: `ALL_PDFS_OK (41)` (صفحة واحدة لكل مذكرة، 6 أقسام، لا `{{...}}`، لا كلمات لاتينية)

إن ظهر خطأ:
- `missing section` ⇒ راجع المخطط في `lessons.json`.
- `latin` ⇒ استبدل الكلمة الأجنبية.
- `multi page` ⇒ اختصر فقرات القسم الطويل.

---

## 8) المرحلة 6: مخططات المقاييس والدروس

```powershell
cd D:\dordoc
node skills/lesson-memo-generator/scripts/build-plans.cjs skills/lesson-memo-generator/work/MES0702
node skills/lesson-memo-generator/scripts/render-plans.cjs skills/lesson-memo-generator/work/MES0702
```

**النتائج المتوقعة:**
- `module plans: 12`
- `lesson plans: 41`
- 12 PDF في `work/MES0702/out/modules/` باسم `MES0702_<UNIT>_plan_module.pdf`
- 41 PDF في `work/MES0702/out/lessons/` باسم `MES0702_<UNIT>_L<NN>_plan_lesson.pdf`

**التحقق من المخططات** (53 ملفاً): صفحة واحدة على الأقل، نص غير فارغ، لا `{{`. سكربت `verify-plans.cjs`:
```js
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("D:/dordoc/skills/lesson-memo-generator/node_modules/pdf-parse");
const BASE = "D:/dordoc/skills/lesson-memo-generator/work/MES0702/out";
(async () => {
  let count = 0, bad = 0;
  for (const d of ["modules", "lessons"]) {
    const dir = path.join(BASE, d);
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".pdf")).sort()) {
      const parser = new PDFParse({ data: fs.readFileSync(path.join(dir, f)) });
      const r = await parser.getText();
      await parser.destroy();
      const pages = r.pages ? r.pages.length : 0;
      const text = r.text || "";
      const placeholder = text.includes("{{");
      const ok = pages >= 1 && text.trim().length > 400 && !placeholder;
      if (!ok) bad++;
      count++;
    }
  }
  console.log(`PLANS_CHECKED ${count} BAD ${bad}`);
})();
```
النتيجة المتوقعة: `PLANS_CHECKED 53 BAD 0`.

> ملاحظة: قد يبدو عنوان مخطط المقياس «مفقوداً» عند استخراج النص (ligatures عربية). هذا خلل استخراج لا خلل بصري؛ تحقق بفتح PDF لا بالاعتماد على نص مستخرج.

---

## 9) المرحلة 7: بناء `links.json`

**اصطلاح التسمية البعيدة:**
| النوع | مجلد المنصة | الاسم البعيد |
|---|---|---|
| المذكرات | `المذكرات` | `MES0702_<UNIT>_L<NN>_مذكرة.pdf` |
| مخططات المقاييس | `مخططات المقاييس` | `MES0702_<UNIT>_مخطط_المقياس.pdf` |
| مخططات الدروس | `مخططات الدروس` | `MES0702_<UNIT>_L<NN>_مخطط_الدرس.pdf` |

**رابط الأرشيف:** `https://archive.org/download/mes0702/<folder-encoded>/<name-encoded>`.

سكربت `build-links.cjs` (عامّ: غيّر `CODE` و`ITEM` و`BASE`):
```js
const fs = require("fs");
const path = require("path");
const BASE = "D:/dordoc/skills/lesson-memo-generator/work/MES0702";
const CODE = "MES0702";
const ITEM = "mes0702";
const plan = JSON.parse(fs.readFileSync(path.join(BASE, "plan.json"), "utf8"));
const lessons = JSON.parse(fs.readFileSync(path.join(BASE, "lessons.json"), "utf8"));
const F_MEMO = "المذكرات";
const F_MOD = "مخططات المقاييس";
const F_LES = "مخططات الدروس";
const urlFor = (folder, name) =>
  "https://archive.org/download/" + ITEM + "/" + encodeURIComponent(folder) + "/" + encodeURIComponent(name);

const order = [];
for (const u of plan.units) {
  const ls = lessons.filter((l) => l.unit === u.code).sort((a, b) => a.number.localeCompare(b.number));
  for (const l of ls) order.push({ folder: F_MEMO, src: path.join(BASE, "out", `${CODE}_${u.code}_L${l.number}.pdf`), name: `${CODE}_${u.code}_L${l.number}_مذكرة.pdf` });
}
for (const u of plan.units) order.push({ folder: F_MOD, src: path.join(BASE, "out/modules", `${CODE}_${u.code}_plan_module.pdf`), name: `${CODE}_${u.code}_مخطط_المقياس.pdf` });
for (const u of plan.units) {
  const ls = lessons.filter((l) => l.unit === u.code).sort((a, b) => a.number.localeCompare(b.number));
  for (const l of ls) order.push({ folder: F_LES, src: path.join(BASE, "out/lessons", `${CODE}_${u.code}_L${l.number}_plan_lesson.pdf`), name: `${CODE}_${u.code}_L${l.number}_مخطط_الدرس.pdf` });
}
const links = order.map((o) => {
  if (!fs.existsSync(o.src)) throw new Error("missing " + o.src);
  return { name: o.name, folder: o.folder, url: urlFor(o.folder, o.name), size: fs.statSync(o.src).size };
});
fs.writeFileSync(path.join(BASE, "links.json"), JSON.stringify(links, null, 2) + "\n", "utf8");
const total = links.reduce((a, x) => a + x.size, 0);
const byFolder = links.reduce((m, x) => ((m[x.folder] = (m[x.folder] || 0) + 1), m), {});
console.log("links:", links.length, JSON.stringify(byFolder), "bytes:", total, "size_mb:", (total / 1000000).toFixed(2));
```
```powershell
node build-links.cjs
```
**النتيجة المتوقعة:** `links: 94 {"المذكرات":41,"مخططات المقاييس":12,"مخططات الدروس":41} bytes: 14492207 size_mb: 14.49`.

---

## 10) المرحلة 8: الرفع إلى Archive.org والتحقق بـ MD5

### 10.1 المبادئ
- المصادقة: `Authorization: LOW <access>:<secret>`.
- الكتابة: `PUT https://s3.us.archive.org/<item>/<folder>/<name>` مع ترميز كل مقطع `encodeURIComponent`.
- للعنصر **الجديد**: أضف `x-archive-auto-make-bucket: 1` و`x-archive-meta-title` **ASCII فقط** (العنوان العربي يسبب `Cannot convert argument to a ByteString`)، و`x-archive-meta-mediatype: texts`، و`x-archive-meta-collection: opensource`.
- للعنصر **الموجود**: لا ترسل `x-archive-meta-*` (حتى لا تستبدل بياناته الوصفية)؛ أرسل المصادقة و`x-archive-queue-derive: 0` فقط.
- الكتابة غير متزامنة: قد يمر من دقائق إلى ربع ساعة قبل أن يصبح الملف قابلاً للقراءة. لا تفترض النجاح من `200`.
- **لا تُعد رفع ملف لم يتحقق**؛ انتظر وأعد التحقق.

### 10.2 سكربت الرفع `put-files.cjs`
```js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { env } = require("D:/dordoc/skills/lesson-memo-generator/scripts/lib/env.cjs");
const BASE = "D:/dordoc/skills/lesson-memo-generator/work/MES0702";
const ITEM = "mes0702";
const WORKERS = Number(process.env.WORKERS || 3);
const MAX_ATTEMPTS = Number(process.env.MAX_ATTEMPTS || 40);
const SKIP = Number(process.env.SKIP || 0);
const LIMIT = Number(process.env.LIMIT || 0);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const encKey = (k) => k.split("/").map(encodeURIComponent).join("/");
const AUTH = { Authorization: `LOW ${env().ARCHIVE_ACCESS_KEY_ID}:${env().ARCHIVE_SECRET_ACCESS_KEY}` };

async function putUntil200(job) {
  const url = "https://s3.us.archive.org/" + encKey(job.key);
  for (let a = 1; a <= MAX_ATTEMPTS; a++) {
    try {
      const r = await fetch(url, {
        method: "PUT",
        headers: { ...AUTH, "x-archive-queue-derive": "0", "Content-Type": "application/pdf" },
        body: job.buf,
      });
      await r.text().catch(() => "");
      if (r.status === 200) return true;
      console.log(`HTTP${r.status} ${job.remoteName} attempt=${a}`);
    } catch (e) {
      console.log(`ERR ${job.remoteName} attempt=${a} ${e.message.slice(0, 80)}`);
    }
    await sleep(2500 + Math.random() * 1500);
  }
  return false;
}

function collectJobs() {
  const links = JSON.parse(fs.readFileSync(path.join(BASE, "links.json"), "utf8"));
  const jobs = links.map((x) => {
    let local;
    if (x.folder === "المذكرات") local = path.join(BASE, "out", x.name.replace(/_مذكرة\.pdf$/, ".pdf"));
    else if (x.folder === "مخططات المقاييس") local = path.join(BASE, "out/modules", x.name.replace(/_مخطط_المقياس\.pdf$/, "_plan_module.pdf"));
    else local = path.join(BASE, "out/lessons", x.name.replace(/_مخطط_الدرس\.pdf$/, "_plan_lesson.pdf"));
    const buf = fs.readFileSync(local);
    return { folder: x.folder, remoteName: x.name, key: `${ITEM}/${x.folder}/${x.name}`, buf, md5: crypto.createHash("md5").update(buf).digest("hex") };
  });
  return jobs.slice(SKIP, LIMIT ? SKIP + LIMIT : jobs.length);
}

(async () => {
  const jobs = collectJobs();
  console.log(`PUT start total=${jobs.length} skip=${SKIP}`);
  let idx = 0, ok = 0, fail = 0;
  async function worker() {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      if (await putUntil200(job)) { ok++; console.log(`PUT200 [${ok + fail}/${jobs.length}] ${job.folder}/${job.remoteName}`); }
      else { fail++; console.log(`FAIL ${job.folder}/${job.remoteName}`); }
    }
  }
  await Promise.all(Array.from({ length: WORKERS }, () => worker()));
  console.log(`PUT_PHASE_DONE putOk=${ok} putFail=${fail}`);
  process.exit(fail ? 2 : 0);
})();
```

**اختبار أولي بملف واحد قبل الدفعة:**
```powershell
cd D:\dordoc
$env:SKIP='0'; $env:LIMIT='1'; $env:WORKERS='1'
node -r "C:\path\to\dns-fix.cjs" put-files.cjs
```
ثم تحقق من الملف الأول (السكربت التالي) قبل رفع الباقي.

### 10.3 سكربت التحقق `verify-files.cjs`
```js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { env } = require("D:/dordoc/skills/lesson-memo-generator/scripts/lib/env.cjs");
const BASE = "D:/dordoc/skills/lesson-memo-generator/work/MES0702";
const ITEM = "mes0702";
const ROUNDS = Number(process.env.ROUNDS || 12);
const WAIT_MS = Number(process.env.WAIT_MS || 180000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const encKey = (k) => k.split("/").map(encodeURIComponent).join("/");
const AUTH = { Authorization: `LOW ${env().ARCHIVE_ACCESS_KEY_ID}:${env().ARCHIVE_SECRET_ACCESS_KEY}` };

async function remoteMd5(job) {
  try {
    const r = await fetch("https://s3.us.archive.org/" + encKey(job.key), { headers: AUTH });
    if (r.status !== 200) { await r.text().catch(() => {}); return null; }
    return crypto.createHash("md5").update(Buffer.from(await r.arrayBuffer())).digest("hex");
  } catch (e) { return null; }
}

function collectJobs() {
  const links = JSON.parse(fs.readFileSync(path.join(BASE, "links.json"), "utf8"));
  return links.map((x) => {
    let local;
    if (x.folder === "المذكرات") local = path.join(BASE, "out", x.name.replace(/_مذكرة\.pdf$/, ".pdf"));
    else if (x.folder === "مخططات المقاييس") local = path.join(BASE, "out/modules", x.name.replace(/_مخطط_المقياس\.pdf$/, "_plan_module.pdf"));
    else local = path.join(BASE, "out/lessons", x.name.replace(/_مخطط_الدرس\.pdf$/, "_plan_lesson.pdf"));
    const buf = fs.readFileSync(local);
    return { key: `${ITEM}/${x.folder}/${x.name}`, md5: crypto.createHash("md5").update(buf).digest("hex") };
  });
}

(async () => {
  const jobs = collectJobs();
  const pending = new Set(jobs.map((j, i) => i));
  console.log(`VERIFY start total=${jobs.length}`);
  for (let round = 1; round <= ROUNDS; round++) {
    const list = [...pending];
    let qi = 0, newly = 0;
    async function worker() {
      while (qi < list.length) {
        const ji = list[qi++];
        if ((await remoteMd5(jobs[ji])) === jobs[ji].md5) { pending.delete(ji); newly++; }
      }
    }
    await Promise.all(Array.from({ length: 5 }, () => worker()));
    console.log(`VERIFY round=${round} newly_verified=${newly} still_pending=${pending.size}`);
    if (!pending.size) { console.log(`ALL_${jobs.length}_VERIFIED`); process.exit(0); }
    if (round < ROUNDS) await sleep(WAIT_MS);
  }
  console.log("VERIFY_ROUNDS_EXHAUSTED pending=" + pending.size);
  process.exit(3);
})();
```
```powershell
cd D:\dordoc
$env:ROUNDS='12'; $env:WAIT_MS='180000'
node -r "C:\path\to\dns-fix.cjs" verify-files.cjs
```
**النتيجة المرصودة:** بعد 4 جولات (نحو 10 دقائق): `ALL_94_VERIFIED`.

> إذا بدأت من جديد: ارفع الدفعة كاملة أولاً (بدون انتظار)، ثم شغّل التحقق. لا تدمج الرفع والتحقق في حلقة واحدة تعيد الرفع عند الفشل.

---

## 11) المرحلة 9: تحديث قاعدة البيانات

### 11.1 الحقول
| الحقل | القيمة |
|---|---|
| `code` | `MES0702 حلاقة الرجال` (يبقى كما هو) |
| `name` | `مخططات + مذكرات` (تسمية عامة، تبقى) |
| `content_type` | `12 وحدة / 41 درسًا` |
| `modules` | `12` |
| `lessons` | `41` |
| `files_count` | `94` |
| `size_mb` | `14.49` |
| `track` | `pe` |
| `other_links` | مصفوفة من 94 عنصراً `{ name, folder, url, key, size }` |
| `links` | تبقى فارغة (`[]`) كما هي |

### 11.2 سكربت `finalize-db.cjs`
```js
const fs = require("fs");
const path = require("path");
const { env, PROJECT_ROOT } = require("D:/dordoc/skills/lesson-memo-generator/scripts/lib/env.cjs");
const { Client } = require(require.resolve("pg", { paths: [PROJECT_ROOT] }));
const BASE = "D:/dordoc/skills/lesson-memo-generator/work";
const SPECS = [{ code: "MES0702", name: "حلاقة الرجال", units: 12, memoCount: 41 }];

async function main() {
  const c = new Client({ connectionString: env().DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    for (const s of SPECS) {
      const linksRaw = JSON.parse(fs.readFileSync(path.join(BASE, s.code, "links.json"), "utf8"));
      const links = linksRaw.map((x) => ({ name: x.name, folder: x.folder, url: x.url, key: x.folder + "/" + x.name, size: x.size }));
      const total = linksRaw.reduce((a, x) => a + x.size, 0);
      const sizeMb = (total / 1000000).toFixed(2);
      const contentType = `${s.units} وحدة / ${s.memoCount} درسًا`;
      const exists = await c.query("select id from specialties where split_part(upper(code),' ',1)=upper($1)", [s.code]);
      if (exists.rows.length) {
        await c.query(
          `update specialties set modules=$1, lessons=$2, files_count=$3, size_mb=$4, content_type=$5, other_links=$6::jsonb, track='pe' where id=$7`,
          [s.units, s.memoCount, links.length, sizeMb, contentType, JSON.stringify(links), exists.rows[0].id]
        );
        console.log(s.code, "UPDATED", exists.rows[0].id, "links", links.length, "size_mb", sizeMb);
      } else {
        const max = await c.query("select max(idx)::int as m from specialties");
        const r = await c.query(
          `insert into specialties (idx, code, name, content_type, modules, lessons, files_count, size_mb, links, other_links, track, version)
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) returning id, code`,
          [max.rows[0].m + 1, `${s.code} ${s.name}`, "مخططات + مذكرات", contentType, s.units, s.memoCount, links.length, sizeMb, JSON.stringify([]), JSON.stringify(links), "pe", 1]
        );
        console.log(s.code, "CREATED", JSON.stringify(r.rows[0]));
      }
    }
    const check = await c.query("select code, modules, lessons, files_count, size_mb, track, jsonb_array_length(other_links) ol from specialties where split_part(upper(code),' ',1) = 'MES0702'");
    console.log("FINAL", JSON.stringify(check.rows));
  } finally { await c.end(); }
}
main().catch((e) => { console.error("finalize failed:", e.message); process.exit(1); });
```
```powershell
cd D:\dordoc
$env:NODE_PATH='D:\dordoc\node_modules'
node -r "C:\path\to\dns-fix.cjs" finalize-db.cjs
```
**النتيجة المرصودة:**
`MES0702 UPDATED 91c4aa2a-29d9-4855-bff8-33a2da930a43 links 94 size_mb 14.49`
`FINAL [{"code":"MES0702 حلاقة الرجال","modules":12,"lessons":41,"files_count":94,"size_mb":"14.49","track":"pe","ol":94}]`

---

## 12) المرحلة 10: الخلفية والاسم في الواجهة

### 12.1 الحالة
- `public/backgrounds/MES0702.webp` موجود مسبقاً (115,768 بايت) ومخدوم على `https://allrep-theta.vercel.app/backgrounds/MES0702.webp` بحالة 200 ونوع `image/webp`.
- `backgrounds-prompts.json` يحتوي سجلاً للرمز `MES0702`.
- `src/lib/specialtyNames.ts` يحتوي «حلاقة الرجال» بالعربية والفرنسية والإنجليزية.

إذا أعدت من الصفر:
1. أنشئ الصورة باللوحة `#faf9f6` / `#7c3aed` / `#f59e0b` بموضوع صالون الحلاقة، بلا نص.
2. حوّلها:
```powershell
node process-google-image.mjs <generated-image> public/backgrounds/MES0702.webp
```
3. أضف سجلاً في `backgrounds-prompts.json`:
```json
{
  "code": "MES0702",
  "prompt": "Background image for a vocational training specialty card: Men's barbering (حلاقة الرجال). Classic barber shop with barber chair, clippers, straight razor and mirror. Warm paper background #faf9f6 tones, primary purple #7c3aed and amber accent #f59e0b subtle highlights, clean minimalist card background, no text, no letters, no logos, high quality UI background, 2026"
}
```
4. أضف في `specialtyNames.ts`:
```ts
"حلاقة الرجال": { ar: "حلاقة الرجال", en: "Men's Haircut", fr: "Coupe pour hommes" },
```
> البديل المعتمد عند تعذر توليد الصورة: SVG محلي بنفس اللوحة بلا نص ثم تحويله إلى WebP.

---

## 13) المرحلة 11: التحقق النهائي والنشر

### 13.1 تحقق محلي
```powershell
cd D:\dordoc
npm run typecheck
git status --short
```
- `tsc --noEmit` بلا أخطاء.
- لا تُدرج الملفات غير المتعلقة بالمهمة (ملفات `public/lessons/*` القديمة وأدوات محلية أخرى).

### 13.2 واجهة API الحية
```js
const r = await fetch("https://allrep-theta.vercel.app/api/specialties");
const data = await r.json();
const arr = Array.isArray(data) ? data : (data.items || data.specialties || data.data || []);
console.log(arr.filter((s) => String(s.code || "").startsWith("MES0702")));
```
**النتيجة المرصودة:**
```json
{
  "code": "MES0702 حلاقة الرجال",
  "contentType": "12 وحدة / 41 درسًا",
  "modules": 12,
  "lessons": 41,
  "filesCount": 94,
  "sizeMb": 14.49,
  "otherLinksCount": 94,
  "otherLinksFolders": ["المذكرات", "مخططات المقاييس", "مخططات الدروس"],
  "track": "pe"
}
```

### 13.3 تحميل عينة من كل مجلد
سكربت `sample-download.cjs`:
```js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const BASE = "D:/dordoc/skills/lesson-memo-generator/work/MES0702";
const links = JSON.parse(fs.readFileSync(path.join(BASE, "links.json"), "utf8"));
const pick = {};
for (const l of links) if (!pick[l.folder]) pick[l.folder] = l;
const localFor = (x) => {
  if (x.folder === "المذكرات") return path.join(BASE, "out", x.name.replace(/_مذكرة\.pdf$/, ".pdf"));
  if (x.folder === "مخططات المقاييس") return path.join(BASE, "out/modules", x.name.replace(/_مخطط_المقياس\.pdf$/, "_plan_module.pdf"));
  return path.join(BASE, "out/lessons", x.name.replace(/_مخطط_الدرس\.pdf$/, "_plan_lesson.pdf"));
};
(async () => {
  for (const folder of Object.keys(pick)) {
    const x = pick[folder];
    const buf = fs.readFileSync(localFor(x));
    const localMd5 = crypto.createHash("md5").update(buf).digest("hex");
    const r = await fetch(x.url);
    if (r.status !== 200) { console.log(folder, "HTTP", r.status, "FAIL"); process.exitCode = 1; continue; }
    const remote = Buffer.from(await r.arrayBuffer());
    const remoteMd5 = crypto.createHash("md5").update(remote).digest("hex");
    const ok = remoteMd5 === localMd5 && remote.length === buf.length;
    console.log(JSON.stringify({ folder, name: x.name, http: r.status, local: buf.length, remote: remote.length, md5: ok ? "MATCH" : "MISMATCH" }));
    if (!ok) process.exitCode = 1;
  }
})();
```
**النتيجة المرصودة:** ثلاثة أسطر `MATCH` (المذكرات، مخططات المقاييس، مخططات الدروس).

### 13.4 النشر
إذا كانت هناك تغييرات مصدرية جديدة (خلفية/اسم/كود):
```powershell
cd D:\dordoc
git add src/lib/specialtyNames.ts backgrounds-prompts.json public/backgrounds/MES0702.webp
git commit -m "feat(specialties): add MES0702 men's barbering card background and name"
git push origin main
npx vercel deploy --prod --non-interactive
```
ثم أعد التحقق من:
- `https://allrep-theta.vercel.app/api/specialties`
- `https://allrep-theta.vercel.app/backgrounds/MES0702.webp`

> في هذه المهمة لم تكن هناك حاجة إلى commit أو نشر جديد: الأصول كانت منشورة مسبقاً، والتغيير الوحيد كان في قاعدة البيانات.

---

## 14) قائمة التحقق النهائية (Definition of Done)

- [ ] `program.txt` مستخرج ومراجع.
- [ ] لا تعارض غير محسوم في DB/الأرشيف (أو قرار مكتوب من المستخدم).
- [ ] `plan.json` يطابق بنية البرنامج (12 وحدة / 41 حصة).
- [ ] 41 درساً بستة أقسام × 3–4 فقرات، عربية خالصة.
- [ ] `ALL_CLEAN (41 lessons)`.
- [ ] 41 مذكرة + 12 مخطط مقياس + 41 مخطط درس مولّدة.
- [ ] `ALL_PDFS_OK (41)` و`PLANS_CHECKED 53 BAD 0`.
- [ ] `links.json` = 94 رابطاً والحجم 14.49 ميغابايت.
- [ ] كل ملف مرفوع ومتحقق منه بـ MD5: `ALL_94_VERIFIED`.
- [ ] صف قاعدة البيانات: 12/41/94/14.49/pe و94 رابطاً في 3 مجلدات.
- [ ] API الحي يعرض القيم نفسها.
- [ ] عينة تحميل من كل مجلد: HTTP 200 + MD5 مطابق.
- [ ] `npm run typecheck` ناجح.
- [ ] الخلفية مخدومة (200, image/webp) والاسم مسجل.

---

## 15) المشاكل المعروفة وحلولها

| المشكلة | السبب | الحل |
|---|---|---|
| `Cannot convert argument to a ByteString` | عنوان عربي في `x-archive-meta-title` | استعمل عنواناً ASCII |
| `PUT` يعيد 200 لكن الملف غير موجود | كتابة أرشيفية غير متزامنة | انتظر وكرر التحقق بـ MD5، ولا تُعد الرفع |
| `Cannot find module 'pg'` | السكربت في مجلد مؤقت | `$env:NODE_PATH='D:\dordoc\node_modules'` |
| `getaddrinfo` أو فشل اتصال | توجيه DNS | `-r dns-fix.cjs` |
| `Bad control character in string literal` | سطر جديد داخل JSON string | أصلح السطر (لا سطر جديد داخل السلسلة) |
| `Expected ',' or ']'` | قوس إغلاق ناقص قبل الفاصلة | أضف `"` قبل `,` |
| حرف غير عربي داخل النص | تسرب `должен`/`陪` | استبدله بكلمة عربية |
| `modules=2222` | بيانات قديمة خاطئة | اكتب القيمة الصحيحة من الخطة |
| مجلد `المخططات` بدل الثلاثة القياسية | روابط قديمة | استبدل `other_links` كاملاً |
| PowerShell يفسر الاستعلام | تنصيص مزدوج | اكتب السكربت في ملف |
| مخطط المقياس «بلا عنوان» | ligatures في استخراج النص | تحقق بصرياً من PDF |

---

## 16) إعادة الاستعمال لتخصص آخر

1. استبدل `MES0702`/`mes0702`/`حلاقة الرجال`/`952` بالرمز والعنوان والمدة الجديدة.
2. أعد استخراج البرنامج وتحليله (لا تنسخ بنية MES0702 حرفياً).
3. افحص التعارض أولاً: قد يوجد التخصص أو عنصر الأرشيف.
4. احتفظ بمنهجية الأقسام الستة وقواعد اللغة وأسماء الملفات.
5. عدد الدروس حسب محاور البرنامج (2–4 لكل وحدة عادةً)، لا حسب عدد دروس MES0702.
6. الملفات الناتجة تُحسب من الخطة والـ links، لا تُكتب يدوياً.

---

## 17) حجم الوثيقة

هذه الوثيقة نص Markdown لا يحتوي على صور ولا ملفات مضمنة، وحجمها عشرات الكيلوبايتات فقط، أي أقل بكثير من الحد المطلوب (25 ميغابايت).

END FILE

=================================================================
FILE: examples/MES0702/lessons.json
=================================================================
[
  {
    "file": "mes0702_mq1_01",
    "unit": "MQ1",
    "unitTitle": "MES0702 - MQ1: استقبال الزبون",
    "number": "01",
    "lessonTitle": "الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون",
    "target": "يستقبل المتعلم الزبون بلباقة ويتواصل معه وفق قواعد المهنة.",
    "intermediate": "إرساء مهارات الترحيب والإنصات وفهم طلب الزبون قبل بدء أي خدمة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تفتح الحصة بسؤال: ماذا يفكر فيه الزبون في اللحظة الأولى التي يدخل فيها صالون الحلاقة؟ يجيب المتعلمون برصد ما يلاحظونه فعلاً: الرائحة، نظافة الأرضية، نبرة الترحيب، مظهر الحلاق.",
          "تقع هذه الحصة في مقدمة وحدة استقبال الزبون، لأنها تؤسس لكل الخدمات اللاحقة: لا يبدأ الشامبو ولا القص ولا الصبغ قبل أن يشعر الزبون أنه في مكان أمين ومنظم يخصه بالاحترام.",
          "المشكل الميداني أن كثيراً من المبتدئين ينظرون إلى الاستقبال ككلام عابر، فيهملون نظافة الفضاء أو يتحدثون مع زملائهم بدل الزبون، فيغادر الزبون قبل أن يرى مهارة اليد ولو كانت ممتازة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الاستقبال المهني هو مجموع السلوكيات المنظمة التي يتلقى بها الزبون منذ دخوله إلى الصالون حتى خروجه: الترحيب، الإنصات، التوجيه، التثبيت، ثم المرافقة إلى الباب.",
          "التواصل في المهنة يجمع الكلمة والنظرة والوضعية والحركة: نبرة هادئة، ابتسامة طبيعية، وقفة معتدلة، نظافة يدين، واحترام مسافة الزبون الخاصة.",
          "من قواعد اللباقة خمس قواعد: الابتداء بالتحية، الإصغاء دون مقاطعة، استعمال صيغة الاحترام، طلب الإذن قبل اللمس، وشكر الزبون عند المغادرة.",
          "يحفظ الحلاق سر الزبون: مظهره، حالته الصحية، مشاكله، وكل ما يسمعه في الصالون، ولا يتداول ذلك مع زملائه أو زبائن آخرين."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "دخل زبون مسنّ يستند على عصاه، فبقي واقفاً أمام الكرسي ينتظر، والصواب أن يتوقف المتدرب، يقدم له كرسياً، يسأل بلطف كيف يمكن مساعدته، ثم يرافقه إلى المقعد المناسب.",
          "في صالون مزدحم تحدث الحلاق في هاتفه أثناء خدمة زبون، فشعر الزبون بأنه غير مهم، واللمسة الصحيحة أن يعتذر ويخصص دقيقته الكاملة للإنصات ثم يعاود الخدمة.",
          "طلب زبون خدمة سريعة قبل موعد عمله، فوعده المتدرب بنصف ساعة وهي غير كافية، والأفضل إعلامه بالوقت الحقيقي ثم اقتراح خدمة أقصر تناسب وقته."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الترحيب دون النظر إلى الزبون. التصحيح: مقابلة الزبون بالوجه والابتسامة والاسم إن أمكن، لأن النظرة أول رسالة.",
          "خطأ: الحديث مع الزميل فوق رأس الزبون. التصحيح: جعل الزبون محور كل كلمة أثناء تواجده في الصالون.",
          "خطأ: وعد بوقت غير ممكن لإرضاء الزبون. التصحيح: تقدير صادق للمدة ثم ترك الزبون يقرر.",
          "خطأ: لمس شعر الزبون أو رأسه دون موافقته. التصحيح: طلب الإذن بعبارة واضحة قبل أي لمس."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين تمثيل أدوار: يستقبل المتعلم زبوناً وهمياً بثلاث جمل ترحيب مناسبة، ثم يقيسه الزملاء في النظرة والنبرة والوقفة.",
          "يكتب كل متعلم بطاقة ترحيب قصيرة من أربع جمل تصلح لتعليقها عند مدخل الصالون، دون كلمات أجنبية.",
          "يشاهد الفوج مشهداً قصيراً لاستقبال سيئ، ويحدد ثلاث سلوكيات يجب تصحيحها مع اقتراح بديل لكل واحدة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اغسل يديك أمام الزبون أو في مكان ظاهر نظيف قبل الخدمة وبعدها، فهذا السلوك الصغير يبني ثقة أكبر من كثير من الكلام.",
          "احتفظ بدفتر مواعيد صغير تسجل فيه الطلبات والملاحظات الضرورية، مع تجنب كتابة معلومات صحية حساسة بشكل مكشوف.",
          "راجع مظهرك وأدواتك قبل فتح الصالون بخمس دقائق، فالتجهيز المسبق يمنع الارتباك ويمنح الزبون إحساساً بالاحترافية من أول لحظة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq1_02",
    "unit": "MQ1",
    "unitTitle": "MES0702 - MQ1: استقبال الزبون",
    "number": "02",
    "lessonTitle": "الحصة الثانية: تشخيص حاجيات الزبون وعرض الخدمات",
    "target": "يحدد المتعلم حاجيات الزبون ويعرض عليه الخدمات المناسبة بصدق ووضوح.",
    "intermediate": "اكتساب مهارة السؤال الموجّه والملاحظة البصرية ثم تقديم الخدمة المناسبة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "يبدأ الدرس بحالة: زبون يدخل ويقول فقط «قصير وقاعل»، فكيف نعرف ما يريده حقاً؟ الحوار الموجّه هو المفتاح، لا التخمين.",
          "تأتي هذه الحصة بعد حصة الترحيب، لأن الاستقبال الجيد يقود إلى تشخيص صحيح، والتشخيص الصحيح يقي من إعادة الخدمة ومن غضب الزبون.",
          "يكثر في الميدان تقديم ما نريد بيعه بدل ما يحتاجه الزبون، فتصبح الخدمة ثقيلة عليه وربما ضارة بشعره."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "تشخيص الحاجة هو جمع معلومات موجزة عن طلب الزبون: المناسبة، طول الشعر، طبيعة الشعر، عاداته، الوقت المتاح، والأدوية أو المشاكل الصحية التي قد تمنع خدمة ما.",
          "الملاحظة البصرية تكمل الأسئلة: كثافة الشعر، اتجاه النمو، ندوب في فروة الرأس، قشرة، جفاف، أو آثار صبغ قديم.",
          "عرض الخدمات يكون واضحاً: وصف ما سيتم عمله، المدة المتوقعة، المنتجات المستعملة، والنتيجة الممكنة، دون مبالغة أو وعود غير قابلة للتحقق.",
          "التشخيص الجيد ينتهي بموافقة الزبون على خطة الخدمة، ويحق للزبون أن يرفض اقتراحاً أو يطلب بديلاً."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون يطلب صبغاً فاتحاً وشعره مصبوغ بالأسود منذ أشهر، فبين له الحلاق أن النتيجة الأولى قد تحتاج إزالة لون ثم صبغاً، وأن وقتها وسعرها يختلفان، فقبل الزبون وقرر بوعي.",
          "زبون يشتكي من حكة شديدة في فروة رأسه، فامتنع المتعلم عن الشامبو القوي ونصحه بمراجعة الطبيب، ثم قدم له تنظيفاً لطيفاً بمنتج ملائم.",
          "طفل يزور الصالون أول مرة يخاف من المقص، فالمهارة هنا عرض قص تدريجي قصير ومكافأة كلامية بدل القص السريع الذي يرهبه."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الاكتفاء بسؤال واحد ثم الشروع مباشرة. التصحيح: ثلاثة أسئلة على الأقل: هل، ماذا، وكيف.",
          "خطأ: التحدث مع الزبون بمصطلحات تقنية غامضة. التصحيح: وصف النتيجة بلغة بسيطة مع مثال شفهي أو صورة توضيحية.",
          "خطأ: بيع خدمة إضافية بلا مبرر. التصحيح: الاقتراح يجب أن يسند إلى حالة الشعر أو حاجة الزبون.",
          "خطأ: تجاهل حالة الجلد أو الدواء الذي يتناوله الزبون. التصحيح: سؤال قصير عن الحساسية والحمل والأمراض الجلدية قبل أي خدمة قد تكون مؤذية."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين ثنائي: زبون يصف حاجته بجملة واحدة، ومحترف يسأل ثلاثة أسئلة ثم يلخص الخطة في جملتين.",
          "يطبق الفوج استمارة تشخيص قصيرة من ستة بنود: الطلب، الحالة، المناسبة، الوقت، الحساسية، الموافقة.",
          "يحلل المتعلمون ثلاث صور لأنماط شعر مختلفة ويقترحون لكل صورة خدمة مناسبة وبديلاً أقل تكلفة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اطرح الأسئلة بصيغة مفتوحة: «كيف تحب أن يكون الشكل؟» أفضل من «هل نريد قصيراً؟» لأنها تفتح المجال للمعلومة.",
          "أعد صياغة طلب الزبون بكلماتك: «إذن تريد إزالة الطول دون تغيير الشكل من الأعلى» ثم انتظر تأكيده.",
          "ضع يدك على شعر الزبون بأدب لفحص الملمس والكثافة، فهذا الفحص السريع يكشف حالات لا تُقال بالكلام."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq1_03",
    "unit": "MQ1",
    "unitTitle": "MES0702 - MQ1: استقبال الزبون",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: تثبيت الزبون وتجهيز البياضات والأدوات",
    "target": "يرتب المتعلم مقعد العمل ويثبت الزبون ويجهز البياضات والأدوات وفق قواعد النظافة.",
    "intermediate": "إتقان تهيئة فضاء الخدمة قبل اللمس الأول وضمان راحة الزبون وسلامته.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "سؤال الافتتاح: لماذا قد يغضب الزبون قبل أن يبدأ القص أصلاً؟ لأن الكرسي مبلل أو الرداء متسخ أو المشط فيه شعر زبون سابق.",
          "تقع هذه الحصة بعد التشخيص وقبل الخدمات التقنية، لأن التثبيت والتجهيز هما الجسر بين الكلام والعمل.",
          "المشكل العملي الشائع أن المتدرب يبدأ الخدمة ثم يبحث عن منشفة أو يقفل الرداء بسرعة، فيزعج الزبون ويضيع الوقت."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "تثبيت الزبون يعني ضبط ارتفاع الكرسي، وضع مسند الرقبة، توجيه الرأس دون إجهاد، وتغطية الجسم بالرداء أو المنشفة الموضوعة بشكل صحيح.",
          "البياضات هي المناشف والأردية والملابس التي تلامس الزبون، وكل قطعة يجب أن تكون نظيفة وجافة ومخصصة لزبون واحد.",
          "تنظيم صينية العمل يضع الأدوات المستعملة قريبة والملحقات بعيدة عن طريق اليد، مع الفصل بين الأدوات النظيفة والأدوات المستعملة.",
          "النظافة المهنية تشمل تعقيم الأدوات المعدنية وتغيير الشفرات والاستعانة بمحلول مطهر معتمد بعد كل زبون."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون يجلس على كرسي منخفض فيضطر الحلاق إلى الانحناء طوال القص، فيتعب ظهره وتصبح الزوايا غير دقيقة، أمّا ضبط الارتفاع فيحسن دقة القص وراحة الطرفين.",
          "في صالون استعمل المتدرب مشطاً وقع على الأرض ثم أعاده إلى الشعر مباشرة، والصواب وضعه في سلة الغسل فوراً والاستعانة بآخر نظيف.",
          "زبون برداء مشدود على رقبته اشتكى من الاختناق، فالصواب فكّه قليلاً ووضع منشفة رقيقة بين الرداء والجلد."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تثبيت الرداء فوق القميص دون حماية كافية. التصحيح: وضع منشفة ورقية أو قطنية على الرقبة ثم إحكام الرداء دون ضغط.",
          "خطأ: ترك الأدوات المستعملة مختلطة بالنظيفة. التصحيح: صينية مقسومة إلى منطقتين واضحتين.",
          "خطأ: استعمال شفرة قديمة لأنها «ما زالت تقطع». التصحيح: تغييرها عند أول إحساس بالشد أو بعد كل زبون حسب نوعها.",
          "خطأ: تنظيف المشط بقطعة قماش جافة فقط. التصحيح: إزالة الشعر ثم غسل وتطهير بالمحلول المخصص."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين عملي: يجهز كل متعلم مقعده في دقيقتين ويقيس الزمن ويراجع قائمة تحقق من ست نقاط.",
          "قائمة تحقق جماعية: كرسي، رداء، منشفة، مشط، مقص، شفرة، مطهر، سلة النفايات.",
          "يلاحظ الفوج صالوناً حقيقياً أو صورة له ويحدد ثلاث نقاط تنظيم إيجابية ونقطتين تحتاجان تحسيناً."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضع فوطة صغيرة تحت ياقة الرداء، فهي تمتص البلل وتحول دون ملامسة الجلد للخامة الخشنة.",
          "احتفظ بسلة صغيرة على الجانب لرمي الشعر والشفرات المستعملة، فذلك يقلل الفوضى ويحمي الزبون.",
          "رتب الأدوات بترتيب الاستعمال: من اليسار إلى اليمين أو حسب مراحل الخدمة، فالتنظيم يقلل الحركة الزائدة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq2_01",
    "unit": "MQ2",
    "unitTitle": "MES0702 - MQ2: الشامبو والعناية بالشعر",
    "number": "01",
    "lessonTitle": "الحصة الأولى: فحص فروة الرأس والشعر",
    "target": "يفحص المتعلم فروة الرأس والشعر ويميز أنواعهما وحالاتهما قبل الغسل.",
    "intermediate": "بناء قدرة ملاحظة دقيقة توجّه اختيار المنتج والطريقة المناسبة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "سؤال البداية: كيف نعرف أن هذا الشعر دهني وأن ذاك جاف دون لمسه؟ الفحص البصري واللمسي يسبق كل شامبو.",
          "تقع الحصة في مقدمة وحدة الشامبو، لأن اختيار المنتج الخاطئ يفسد العمل ولو كانت تقنية اليد سليمة.",
          "المشكل الميداني أن المتدرب يغسل كل الرؤوس بالمنتج نفسه ثم يتساءل لماذا يبقى الشعر دهنياً أو جافاً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "فروة الرأس السليمة لونها وردي فاتح أو مائل للبني، دون احمرار شديد أو تقرح أو قشور سميكة.",
          "أنواع الشعر من حيث الدهنية ثلاثة: دهني يميل إلى اللمعان السريع والالتصاق، جاف يتقصف ويفقد المرونة، ومختلط دهني عند الجذور جاف عند الأطراف.",
          "من حيث البنية يميز المهني بين الناعم والوسط والخشن، وبين المستقيم والمتموج والمجعّد، ولكل نوع منتج وتقنية.",
          "الفحص يسجل أيضاً الحساسية، القشرة، الندوب، الصلع الجزئي، أو آفات جلدية مشبوهة، وهذه الأخيرة تُحال إلى الطبيب ولا تعالج في الصالون."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون يشتكي من القشرة الجافة، فبدل منتج قوي ملطف للقشرة الدهنية، الصواب استعمال شامبو لطيف مرطب وعدم حك الفروة بالأظافر.",
          "زبون شعره مبيضّ جزئياً وباهت، فالخطأ إعادة الصبغ دون فحص، والصواب تحليل اللون الموجود قبل أي قرار.",
          "زبون لديه بقعة حمراء متورمة مؤلمة، فإحالة الطبيب وتأجيل الخدمة موقف مهني لا خسارة، لأنه يحمي الصحة وسمعة الصالون."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الحكم على نوع الشعر من أول نظرة. التصحيح: الجمع بين السؤال واللمس والملاحظة تحت ضوء جيد.",
          "خطأ: حك فروة الرأس بأظافر طويلة. التصحيح: تدليك بأطراف الأصابع بحركة دائرية لطيفة.",
          "خطأ: تجاهل علامات الالتهاب. التصحيح: التوقف والإحالة إلى الطبيب مع تدوين الملاحظة.",
          "خطأ: استعمال المنتج نفسه لكل الزبائن. التصحيح: مطابقة المنتج لنوع الشعر وحالة الفروة والهدف المطلوب."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين ملاحظة: يعرض المدرب ثلاث حالات شعر موصوفة، ويصنفها المتعلمون ويقترحون منتجاً لكل حالة.",
          "يبني كل متعلم جدولاً من ثلاث أعمدة: نوع الشعر، العلامات، المنتج المقترح.",
          "تطبيق ثنائي: يفحص المتعلم رأس زميله بلطف ويكتب بطاقة تشخيص من خمسة أسطر."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "افحص تحت ضوء طبيعي أو أبيض قوي، فالضوء الملون يخفي الاحمرار والقشور.",
          "اسأل عن الأدوية والعنايات الأخيرة، فبعض العلاجات الكيميائية تغير سلوك الشعر خلال أسابيع.",
          "لا تقل للزبون تشخيصاً طبياً، بل قل ما لاحظته وعليك مراجعة المختص عند الشك."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq2_02",
    "unit": "MQ2",
    "unitTitle": "MES0702 - MQ2: الشامبو والعناية بالشعر",
    "number": "02",
    "lessonTitle": "الحصة الثانية: اختيار المنتجات وتقنيات الغسل",
    "target": "يختار المتعلم المنتج المناسب ويطبق مراحل الغسل والتدليك الصحيحة.",
    "intermediate": "ربط خصائص المنتجات بحالة الشعر ثم التحكم في الماء والحرارة والحركة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "نبدأ بمقارنة بسيطة: شامبو لطيف لطفل مقابل شامبو منشط لشعر دهني، لماذا لا نستبدل أحدهما بالآخر؟ من هنا نفهم أن للمنتج وظيفة محددة.",
          "تأتي الحصة بعد الفحص، لأن التشخيص الصحيح بلا منتج مناسب يبقى ناقصاً، والمنتج المناسب بلا تقنية صحيحة لا يعطي نتيجة.",
          "من المشاكل الشائعة في الصالونات استعمال كمية كبيرة من الشامبو ظناً أن الرغوة الكثيرة تعني نظافة أكبر، وهذا غير صحيح."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "تركيبة الشامبو تجمع عناصر منظفة تسمى المواد الفعالة السطحية، وماءً، ومواد ملطفة، وأحياناً مواد مضادة للقشرة أو للدهون.",
          "للمواد الفعالة السطحية طرف يحب الماء وطرف يحب الدهون، فتعلق بالشوائب الدهنية وتزيلها عند الشطف، ومن هنا أهمية الشطف الجيد.",
          "الغسل المهني يمر بثلاث مراحل: تبليل الشعر بماء دافئ، توزيع الشامبو مع تدليك لطيف للفروة، ثم شطف كامل والعناية عند الحاجة.",
          "حرارة الماء معتدلة، فالماء الساخن يزيد إفراز الدهون ويجهد الفروة، والماء البارد جداً لا يزيل المنتج جيداً."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر دهني: كمية معتدلة من شامبو مخصص، تدليك دقيقتين، شطف متوسط، ثم تكرار واحد إن لزم.",
          "شعر جاف ومتقصف: شامبو لطيف خالٍ من المنظفات القاسية، تدليك خفيف، شطف فاتر، ثم بلسم على الأطراف فقط.",
          "زبون بعد صبغ حديث: شامبو للشعر المصبوغ، تحرك بأطراف الأصابع دون شد، وشطف حتى صفاء الماء."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: صب الشامبو مباشرة على الفروة. التصحيح: وضعه في راحة اليد أو كوب وتخفيفه قليلاً ثم توزيعه.",
          "خطأ: التدليك بالأظافر. التصحيح: أطراف الأصابع بحركة دائرية لطيفة.",
          "خطأ: ترك البقايا دون شطف كافٍ. التصحيح: الشطف حتى يصبح الماء صافياً والتأكد من الجبهة والأذنين والرقبة.",
          "خطأ: وضع البلسم على الفروة. التصحيح: توزيعه على الأطراف إلا إذا كان منتجاً مخصصاً للفروة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين: يحضر الفوج ثلاث عينات (شامبو عادي، لطيف، مضاد للقشرة) ويقرأ الملصق ويطابق كل واحد بحالة شعر معينة.",
          "تطبيق عملي: يغسل المتعلم شعر زميل بمراقبة الزمن وكمية المنتج وحرارة الماء، ثم يقيم النتيجة في ثلاث جمل.",
          "يمر الفوج على ثلاثة مقاعد غير مجهزة ويصحح كل واحد من فيها الترتيب والمنتجات في ثلاث دقائق."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضع كمية بحجم حبة العنقود للشعر القصير وملعقتين صغيرتين للشعر الكثيف، فالكمية المفرطة تصعب الشطف.",
          "اختم الغسل بماء فاتر أو بارد قليلاً لإغلاق القشرة الخارجية للشعر وإعطاء لمعان أكثر.",
          "افحص الفروة بعد الشطف، فبقاء الرغوة أو الاحمرار مؤشر على حاجة إلى شطف إضافي أو منتج ألطف."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq2_03",
    "unit": "MQ2",
    "unitTitle": "MES0702 - MQ2: الشامبو والعناية بالشعر",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: تنفيذ الشامبو والغسل والتجفيف",
    "target": "ينفذ المتعلم غسل الشعر وتجفيفه بخطوات منظمة تحافظ على سلامة الزبون وراحته.",
    "intermediate": "التحكم في وضعية المغسلة وحرارة الماء والضغط وتجفيف الشعر دون إتلافه.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "سؤال: لماذا يخرج بعض الزبائن من المغسلة بماء في أذنهم أو بقايا رغوة على الرقبة؟ لأن التفاصيل الصغيرة تُهمل في نهاية العمل.",
          "هذه الحصة تجمع كل ما سبق: الفحص والمنتج، وتضيف التنفيذ الكامل أمام الزبون الحقيقي.",
          "في الميدان يشتكي الزبائن من شد الرقبة أو حرارة الماء أو بقاء المنتج، وهي أخطاء سهلة التصحيح عند معرفتها."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "وضعية المغسلة الصحيحة تحفظ رقبة الزبون مستندة ومريحة، مع ميل الرأس قليلاً نحو الحوض لتجنب تدفق الماء إلى الوجه.",
          "الغسل الكامل يبدأ بترطيب الشعر، ثم تطبيق الشامبو، ثم التدليك، ثم الشطف، وتكرار عند الحاجة، ثم البلسم عند الاقتضاء.",
          "التجفيف نوعان: تجفيف بالمنشفة بضغط لطيف دون فرك، وتجفيف بالمنشف الكهربائي على مسافة آمنة وبحرارة متدرجة.",
          "حماية الزبون تشمل منشفة على الجبهة أو واقياً للأذنين، واختبار حرارة الماء قبل بدء الغسل."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر طويل كثيف: يقسم إلى أجزاء ويغسل كل جزء بكمية مناسبة ثم يشطف بشكل موضعي لضمان إزالة المنتج.",
          "زبون لديه قشرة دهنية: تدليك لطيف مع شامبو مخصص وترك المنتج مدة ما يوصي به المصنع ثم شطف جيد.",
          "شعر رقيق بعد تساقط: تجنب الشد والتدليك القوي، واستعمال منشفة ناعمة وتجفيف بارد أو فاتر."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: ضغط الرأس بقوة في الحوض. التصحيح: وضع منشفة رقيقة وتحريك الرأس بلطف.",
          "خطأ: اختيار حرارة الماء باليد فقط. التصحيح: اختبارها على المعصم أو سؤال الزبون قبل الغسل.",
          "خطأ: فرك الشعر بالمنشفة بقوة. التصحيح: الضغط برفق نحو الأسفل أو من الجذور إلى الأطراف.",
          "خطأ: ترك الماء في الأذنين. التصحيح: تجفيف الأذنين بقطن طرفي أو منشفة نظيفة بعد الغسل."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تطبيق كامل: يغسل المتعلم شعر زميل ويجففه وفق قائمة مراحل من خمس نقاط، ويقيّم الأداء من طرف ثالث.",
          "تمرين إصلاح: يعرض المدرب مشهداً مختصراً لأخطاء متعددة ويطلب من الفوج اكتشافها وتصحيحها.",
          "قياس الزمن: يستهدف المتعلم عشر دقائق لغسل قصير وتجفيف أولي دون التضحية بالجودة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ابدأ بماء فاتر وانته ببرودة خفيفة، فذلك يراعي الراحة ويحسن مظهر الشعر.",
          "اشطف الرقبة والجبهة والأذنين بعد الشطف الرئيسي، فهذه المناطق تحتفظ بالرغوة دونما انتباه.",
          "استعمل المنشفة بأطرافها للضغط لا للفرك، فالشعر المبلل أكثر حساسية للتقصف."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq2_04",
    "unit": "MQ2",
    "unitTitle": "MES0702 - MQ2: الشامبو والعناية بالشعر",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: العناية بالشعر والتدليك",
    "target": "يطبق المتعلم بلسم وعناية مناسبة ويؤدي تدليكاً مهنياً يحترم راحة الزبون.",
    "intermediate": "ربط حاجة الشعر بمنتج العناية وتقنية وضعه ووقت تركه.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "سؤال: ما الفرق بين البلسم والقناع والزيت؟ ماذا يحتاج شعر جاف مقابل شعر مصبوغ؟ نبدأ من الحاجة لا من اسم المنتج.",
          "تأتي هذه الحصة في ختام وحدة الشامبو، لأن الغسل يفتح مسام الشعر والفرصة مواتية لإدخال العناية المناسبة.",
          "المشكل الشائع أن الزبون يطلب ما سمع به في الإعلانات، والمهني الواعي يوجهه نحو ما يناسب شعره فعلاً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "البلسم يعمل على إغلاق القشرة الخارجية للشعر وتسهيل تسريحه، ويوضع على الأطراف عادة.",
          "القناع أو العناية العميقة تدخل إلى الطبقات الداخلية لتغذية الشعر وإعادة مرونته، ويترك وقتاً أطول حسب التعليمات.",
          "التدليك الفروة يحسن الدورة الدموية ويسترخي الزبون، ويُؤدى بأطراف الأصابع بحركات دائرية من مقدمة الرأس إلى المؤخرة والصدغين.",
          "كل منتج له وقت ترك محدد، وزيادة الوقت لا تزيد الفائدة غالباً، بل قد تؤدي إلى جفاف أو تهيّج."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر مصبوغ وجاف: عناية لطيفة خالية من الكبريتات، ترك خمس دقائق، ثم شطف فاتر وبلسم خفيف.",
          "شعر دهني: قناع خفيف على الأطراف فقط مع تجنب الفروة، كي لا يزيد الالتصاق.",
          "زبون يعاني من صداع وإجهاد: تدليك لطيف لمدة خمس دقائق مع تجنب منطقة الرقبة المؤلمة وإبلاغه بما ستفعله."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: وضع القناع على الفروة لكل أنواع الشعر. التصحيح: توزيعه حسب نوع المنتج وحالة الفروة.",
          "خطأ: ترك القناع ساعة كاملة لأن الوقت أكثر أفضل. التصحيح: احترام المدة الموصى بها.",
          "خطأ: تدليك قوي على رقبة الزبون. التصحيح: ضغط متوسط وسؤال الزبون عن درجة الراحة.",
          "خطأ: شطف العناية بالماء الساخن. التصحيح: ماء فاتر أو بارد قليلاً لختم فعالية المنتج."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "مقارنة بصرية: يعرض الفوج صورتين لشعر قبل العناية وبعدها ويشرح الفرق في اللمعان والنعومة.",
          "تمرين تخطيط: يختار المتعلم منتجاً ووقتاً وتقنية لثلاث حالات مختلفة مع تبرير قصير.",
          "تطبيق تدليك: دقيقة واحدة على رأس زميل مع تقييم الضغط والحركة والنظافة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "دفئ قليلاً من الزيت أو المنتج بين راحتي يديك قبل وضعه، فتوزيعه يصبح أسهل وأكثر تجانساً.",
          "امشط الشعر بأصابعك أو بمشط واسع الأسنان أثناء توزيع البلسم لتفادي التشابك والشد.",
          "سجل نوع المنتج ووقته في بطاقة الزبون، فذلك يساعد على تكرار النتيجة الجيدة في الزيارة القادمة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq3_01",
    "unit": "MQ3",
    "unitTitle": "MES0702 - MQ3: قص الشعر",
    "number": "01",
    "lessonTitle": "الحصة الأولى: مورفولوجيا الوجه وأنماط القص",
    "target": "يحلل المتعلم شكل الوجه ويختار نمط القص المناسب له.",
    "intermediate": "تطبيق مبدأ التوازن بين أبعاد الوجه وأحجام القص.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يبدو القص نفسه مناسباً لوجه وغير مناسب لآخر؟ السؤال يفتح الدرس، ويجيب المتعلمون بملاحظاتهم عن أصدقائهم وأقاربهم.",
          "تأتي الحصة أولاً في وحدة القص، لأن المهارة اليدوية بلا فهم لشكل الوجه تبقى تقليداً أعمى لنماذج جاهزة.",
          "المشكل الميداني أن الزبون يطلب نموذج شخصية مشهورة لا يناسب وجهه، والمهني الواثق يشرح السبب ويقترح بديلاً قريباً من ذوقه."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "مورفولوجيا الوجه تعني دراسة شكله وأبعاده: البيضوي، المستدير، المربع، المستطيل، المثلث، وشكل القلب.",
          "مبدأ التوازن يقوم على إمالة النظر إلى الجهة التي تفتقد الحجم: الوجه المستدير يحتاج رفعاً للأعلى بدل توسيع الجانبين، والمربع يحتاج تلطيف الزوايا.",
          "خطوط القص ثلاثة أساسية: الخط المستقيم الذي يحافظ على الكتلة، الطبقات التي توزع الحجم، والتدرج الذي يوصل بين المناطق.",
          "طول الشعر من الجبهة إلى الذقن، واتجاه نمو الشعر، ووجود فروة رأس حساسة أو ندبة، كلها معطيات تسبق أي قص."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "وجه مستدير مع شعر كثيف: قص جانبي قصير وقمة أطول قليلاً يمنح ارتفاعاً ويخفف الاستدارة، عكس قص كل الجوانب بنفس الطول.",
          "وجه مربع مع ذقن واضح: طبقات ناعمة عند الصدغين وطول متوسط يلطف الزوايا، في حين يزيد القص القصير جداً حدّة الملامح.",
          "وجه طويل: الحفاظ على كتلة جانبية وعدم رفع القمة أكثر من اللازم، فالغرة الطويلة الجانبية قد تكون أفضل من قص قصير جداً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تطبيق نموذج جاهز دون فحص الوجه. التصحيح: ثلاث دقائق ملاحظة مع الزبون أمام المرآة قبل البدء.",
          "خطأ: قص أعلى الرأس فقط لأن الزبون قال «قصير من الأعلى». التصحيح: سؤال عن الروتين والمناسبة ثم تقديم خطة كاملة.",
          "خطأ: تجاهل اتجاه نمو الشعر. التصحيح: تمشيط الشعر طبيعياً وملاحظة أين يثقل وأين يرتفع.",
          "خطأ: عدم مناقشة الطول القصير جداً. التصحيح: توضيح الفرق بالسنتيمتر تقريباً ثم ترك الزبون يقرر."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "يرسم المتعلمون ستة أشكال وجه بسيطة ويكتبون بجانب كل واحد قصاً مناسباً وآخر غير مناسب مع السبب.",
          "يلاحظ الفوج ثلاث صور زبائن حقيقيين ويقترح لكل واحد قصاً مع تبرير قصير.",
          "تمرين مرآة: يقف المتعلم أمام زميل يحتج بحجة ويشرح اختياره في دقيقة واحدة بلغة بسيطة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "قف خلف الزبون أمام المرآة وحلل معه الشكل بصوت هادئ، فالمشاركة في القرار تقلل المفاجآت بعد القص.",
          "اعتبر أن شعر الرأس المبلل يبدو أطول مما هو جاف، فلا تقرر الطول النهائي على البلل وحده.",
          "احتفظ بصور مرجعية بسيطة في دفتر أو هاتف، ولكن استعملها كمقترح لا كنموذج صارم."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq3_02",
    "unit": "MQ3",
    "unitTitle": "MES0702 - MQ3: قص الشعر",
    "number": "02",
    "lessonTitle": "الحصة الثانية: أدوات القص والتحكم فيها",
    "target": "يتقن المتعلم إمساك واستعمال أدوات القص ويحافظ عليها نظيفة وحادة.",
    "intermediate": "التحكم في المقص والماكينة والشفرة لتحقيق قص دقيق وآمن.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "يطرح المدرب سؤالاً: لماذا يشتكي الزبون من شد في شعره أثناء قص بمقص آخر؟ إجابة السؤال تقود إلى فهم الحدّ والتوتر والزاوية.",
          "هذه الحصة تسبق تقنيات التدريج، لأن اليد التي لا تحكم الأداة لا تستطيع تنفيذ خط أساس مستقيم.",
          "من المشاكل المتكررة استعمال مقص القص في التخفيف أو تشغيل الماكينة دون زيوت، فتصبح النتيجة موجعة أو غير متساوية."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "مقص القص له شفرتان ومسمار ضبط، ويستعمل لتحديد الطول والخطوط، ومقص التخفيف له أسنان على شفرة واحدة لتقليص الكثافة.",
          "الماكينة الكهربائية تقص بدرجات محددة، وتحتاج إلى رأس مشطح مناسب وشفرة نظيفة وزيت خفيف قبل كل استعمال.",
          "المشط له أنواع: واسع الأسنان للشعر الكثيف، ضيق للتفاصيل، ومشط ذو حافة مخصصة للقياس.",
          "الصيانة تشمل إزالة الشعر بين الشفرات، تعقيم المعدن، ودهن المسمار، واستبدال الشفرة عند الشد أو الصدأ."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "مقص تخفيف استعمله المتدرب في منتصف الرأس فحذف كتلة كبيرة، والنتيجة ثقب ظاهر. الصواب استعماله في الأطراف وبكميات صغيرة متدرجة.",
          "ماكينة بلا زيت سخنت وشدت شعر الزبون، فعلمت الحصة أن الزيت والصيانة جزء من سلامة الخدمة.",
          "شفرة صدئة تسببت في تهيج الجلد بعد الحلاقة، فاستبدالها الفوري أرخص بكثير من علاج التهاب.",
          "زبون برأس حساس وقص قريب: استعمل المتعلم ماكينة بدرجة مناسبة وقصر تدريجياً بدل الوصول مباشرة إلى الجلد."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: استعمال مقص القص للتخفيف. التصحيح: المقص المخصص لكل وظيفة.",
          "خطأ: إهمال التعقيم بين الزبائن. التصحيح: مسح المعدن بمطهر مخصص وترك الأدوات هناك.",
          "خطأ: شد الشعر بقوة عند القص. التصحيح: رفع الخصلة بخفة والقص على مستوى الإصبعين.",
          "خطأ: القص بمقص مفتوح بشكل دائم. التصحيح: غلق المقص بعد كل قصبة وفتحه حركة منتظمة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على ورق أو على باروكة: قص خط مستقيم عشر مرات متتالية وتقييم الاستواء.",
          "جلسة صيانة: يفكك المتعلم ماكينته وينظفها ويزيتها ويركبها من جديد بإشراف المدرب.",
          "يصنع الفوج جدولاً لأدوات العمل: الاسم، الوظيفة، طريقة التنظيف، مدة الاستبدال التقريبية."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "أمسك المقص بالإصبع الصغير أو البنصر للحصول على ثبات أكبر، وحرك الإبهام وحده.",
          "اعمل بضوء موجه نحو منطقة القص، فالظلال تكشف الخطوط غير المتساوية قبل أن يراها الزبون.",
          "ضع الأدوات الحادة بعيداً عن حافة الطاولة، فالحادث البسيط قد يكلف الزبون والمتدرب معاً."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq3_03",
    "unit": "MQ3",
    "unitTitle": "MES0702 - MQ3: قص الشعر",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: تقنيات التدريج",
    "target": "ينفذ المتعلم التدريج المسند وغير المسند بخط أساس وزوايا سحب صحيحة.",
    "intermediate": "التحكم في الأقسام وخط الأساس والتوتر للحصول على تدرج متجانس.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "نعرض نموذجين للشعر: واحد بتدرج ناعم وآخر بكتلة ودرجات واضحة، ونسأل: ما الفرق بينهما؟ الجواب يقود إلى زاوية السحب والتوتر.",
          "تأتي هذه الحصة بعد أدوات القص، لأن التدريج يحتاج يداً ثابتة وأداة حادة قبل أن يحتاج نموذجاً.",
          "المشكل الشائع أن المتدرب يقص الأقسام العلوية أولاً ثم يجد نفسه مضطراً لتقصير كل شيء لتصحيح الاستواء."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التدريج هو إنقاص الطول أو الكثافة تدريجياً بين خط الأساس والأطراف، ويقوم على قسم مرجعي ثابت.",
          "زاوية السحب تحدد مقدار التدرج: كلما رفعنا الخصلة أكثر زاد رفع الطبقات، وكلما خفضناها اقتربنا من الكتلة.",
          "التقسيم إلى مناطق أربع (الأعلى، الجانبان، المؤخرة) يسمح بالعمل المنظم والتحقق من التوازن.",
          "التوتر الصحيح يعني أن تُمسك الخصلة بإحكام دون شد الجلد، وأن تُقص عند مستوى الإصبعين لا عند الحافة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر متوسط الطول: قسم مرجعي في المؤخرة بطول أربعة سنتيمترات، ثم سحب الأقسام المجاورة بنفس الزاوية للحصول على خط متصل.",
          "شعر كثيف جداً: تدريج بأقسام رقيقة مع التخفيف الخفيف في الأطراف، فالكمية الكبيرة تجعل الخط غير مرئي.",
          "شعر ضعيف: تجنب الزوايا المرتفعة جداً لأنها تقلل الكثافة الظاهرة، والاكتفاء بتدرج منخفض يحافظ على الكتلة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: البدء من الأعلى. التصحيح: البدء من خط أساس في الأسفل ثم الصعود تدريجياً.",
          "خطأ: أخذ خصلة سميكة. التصحيح: خصلة رقيقة يمكن رؤية طرفها بوضوح.",
          "خطأ: تغيير الزاوية دون وعي. التصحيح: تحديد الزاوية قبل القص والثبات عليها في كل قسم.",
          "خطأ: الشد القوي للشعر. التصحيح: رفع خفيف مع محاذاة الجسم والذراع."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على باروكة: تنفيذ تدريج ثلاثي المناطق مع مقارنة النتيجة بنموذج مرجعي.",
          "تمرين خط الأساس: قص خط مستقيم في المؤخرة، ثم يقيسه الزميل بالمشط للتأكد من الاستواء.",
          "تحليل أخطاء: يعرض كل متعلم عمله ويحدد ثلاث نقاط قوة ونقطتين للتحسين."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اتخذ وضعية قدمين متباعدتين قليلاً وذراعين مرتاحتين، فالجسم الثابت يعطي قصاً أكثر استواء.",
          "قص على شعر رطب قليلاً في مراحل التدريج الأساسي، ثم راجع على الجفاف للتأكد من النتيجة النهائية.",
          "اعمل في ضوء كافٍ وراء الزبون، فذلك يسمح بمشاهدة الخط من الجهتين قبل المتابعة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq3_04",
    "unit": "MQ3",
    "unitTitle": "MES0702 - MQ3: قص الشعر",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: التخفيف والغرة",
    "target": "ينفذ المتعلم التخفيف المناسب ويقص الغرة بأشكالها وفق رغبة الزبون.",
    "intermediate": "ضبط الكثافة دون تغيير الطول والخط، وتحكم دقيق في طول الغرة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "سؤال: لماذا يبدو الشعر منتفخاً بعد التخفيف عند بعض الحلاقين؟ لأنهم يخففون من الأعلى بدل المناطق الداخلية.",
          "هذه الحصة تكمل التدريج، لأن الكثافة والطول بعدان مختلفان: كثير من القصص الجميلة تعتمد على تخفيف محسوب لا على حذف الطول.",
          "الغرة منطقة حساسة أمام العينين، وخطأ سنتيمتر واحد فيها مرئي فوراً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التخفيف عملية إنقاص الكثافة بأدوات مخصصة، ويؤدى عادة في المناطق الداخلية أو الأطراف بحسب الهدف.",
          "أنواع التخفيف: بالنقاط على الأطراف، بالشفرة العمودية داخل الخصلة، وبمقص التخفيف المحدد الأسنان.",
          "الغرة أنواع: مستقيمة، جانبية، متدرجة، طويلة، وقصيرة، ولكل نوع علاقة مختلفة بمساحة الجبهة وشكل الوجه.",
          "القاعدة الذهبية في الغرة: القص تدريجياً من الطول الأكبر إلى الأصغر، لا العكس."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر كثيف جداً: تخفيف داخلي خفيف أعاد للقصة شكلها دون تقصير ظاهر، بينما التخفيف السطحي يترك الشعرة قصيرة والانتفاخ قائماً.",
          "زبون يريد غرة جانبية: تحدد نقطة البداية عند حاجب العين وتُنزل الأطراف بالتدريج.",
          "غرة قصيرة جداً لوجه طويل: قد تكون مناسبة، لكن يجب التحقق من اتساع الجبهة وعدم قصها على الشعر الجاف المنكمش."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تخفيف الأطراف بشدة. التصحيح: التخفيف من الداخل أولاً.",
          "خطأ: قص الغرة على الشعر المبلل فقط. التصحيح: التحقق بعد الجفاف لأن الطول يتقلص.",
          "خطأ: بدء الغرة بالطول النهائي. التصحيح: الحفاظ على سنتيمتر إضافي ثم تقصيره.",
          "خطأ: تخفيف الشعر المصبوغ بلا تدرج. التصحيح: مراعاة حالة الشعر وتجنب إضعاف الأطراف المتقصفة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على باروكة: تخفيف منطقة واحدة بمستويات مختلفة ومقارنة النتيجة بالصور.",
          "تمرين غرة: قص غرة مستقيمة على زميل ثم قياس الطول من الوسط والجانبين.",
          "مراقبة عكسية: يعرض المدرب غرة خاطئة ويطلب من الفوج تشخيص الخطأ وطريقة الإصلاح."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اقص قصبة واحدة وانظر وتحرك ثم اقص مرة أخرى، فالغرة لا تعود إن قصت أكثر.",
          "استعمل المشط كمسطرة حافة عند تثبيت الغرة، فذلك يمنح خطاً مستوياً من البداية.",
          "اجعل الزبون يغلق عينيه أثناء قص الغرة، لتجنيب رموشه الشعر المتطاير."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq3_05",
    "unit": "MQ3",
    "unitTitle": "MES0702 - MQ3: قص الشعر",
    "number": "05",
    "lessonTitle": "الحصة الخامسة: تصحيح القصة ولمساتها النهائية",
    "target": "يكتشف المتعلم عيوب القصة ويصححها ويزيلها بلمسات نهائية مدروسة.",
    "intermediate": "اكتساب عين ناقدة ومنهج تصحيح لا يزيد الضرر.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "زبون يقول: «القصة غير متساوية من الخلف»، كيف نتحقق ونصلح دون تقصير زائد؟ هذه الحصة تجيب.",
          "تأتي في ختام وحدة القص، لأنها تجمع كل المهارات: الخط، الكثافة، الغرة، والتحكم في الأداة.",
          "المشكل الشائع أن المتدرب يحاول إصلاح كل عيب بالمقص نفسه حتى يفقد الطول المطلوب."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التصحيح يبدأ بالتشخيص: أين الفرق؟ هل هو في الطول أم في الكثافة أم في خط الأساس؟",
          "طرق التحقق: تمشيط الشعر في اتجاه نموه، مقارنة الجانبين، تقاطع الخصلات، وفحص أمام المرآة من زوايا مختلفة.",
          "الإصلاح يكون بأقل تدخل ممكن: تخفيف نقطي، تعديل خط، أو إعادة تشكيل منطقة صغيرة.",
          "اللمسات النهائية تشمل إزالة الشعر المتطاير في الرقبة والأذنين، والتأكد من النظافة، وعرض النتيجة على الزبون قبل إنهاء الخدمة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "قصة قديمة غير متساوية: يختار المتعلم أقصر جزء ويقيس عليه الجانبين، مع إخبار الزبون أنه قد يقصر قليلاً.",
          "غرة جانبية غير متماثلة: يعيد رسم خطها من نقطة ثابتة عند الحاجب ثم يعدل طرفها الآخر.",
          "زبون بقى شعر في رقبته بعد القص: إزالة الشعر المتبقي بمرآة خلفية أو بمساعدة زميل."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تصحيح الجانبين بالتساوي دون مرجع. التصحيح: اختيار مرجع ثابت والقياس منه.",
          "خطأ: قص المزيد عند كل محاولة. التصحيح: التوقف، التحقق، ثم تعديل صغير واحد.",
          "خطأ: إنهاء الخدمة دون سؤال الزبون. التصحيح: عرض النتيجة عليه قبل إزالة الرداء.",
          "خطأ: إهمال المنطقة الخلفية. التصحيح: استعمال مرآتين أو مساعدة زميل."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين عين: يعرض المدرب خمس صور قصص فيها عيوب ويطلب تحديدها.",
          "تطبيق زوجي: يقص المتعلم زميله قصاً بسيطاً، ثم يتبادلان الدور في التصحيح.",
          "تقييم نهائي: قائمة من خمس نقاط: الاستواء، الكثافة، الغرة، النظافة، رضا الزبون."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اعمل على شعر جاف في مرحلة التصحيح، فالطول الحقيقي يظهر أكثر وضوحاً.",
          "استعمل الضوء من الجانب لكشف الظلال والفرق الصغير بين الجانبين.",
          "أنه بمسح الرقبة والأذنين بفرشاة ناعمة أو منظف لطيف، فالزبون يلاحظ هذه التفاصيل أكثر من القصة نفسها."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq4_01",
    "unit": "MQ4",
    "unitTitle": "MES0702 - MQ4: الصبغ وإزالة اللون",
    "number": "01",
    "lessonTitle": "الحصة الأولى: أساسيات لون الشعر والدائرة اللونية",
    "target": "يفهم المتعلم تكوين اللون ويتوقع نتيجة خلط الصبغات.",
    "intermediate": "استعمال الدائرة اللونية لتحييد الانعكاسات غير المرغوبة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يظهر الصبغ البني على شعر أشقر كريمي بلون أخضر أحياناً؟ السؤال يفتح باب الدائرة اللونية.",
          "تأتي هذه الحصة أولاً في وحدة الصبغ، لأن الفهم اللوني يسبق أي تطبيق، والصبغ بلا فهم يعتمد على الحظ.",
          "في الميدان يشتكي الزبون من لون «غامق» أو «باهت» أو «أحمر» رغم أنه طلب درجة معينة، والسبب غالباً اللون الأساسي في الشعر."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "اللون صفة من صفات الضوء، والشعر لا ينتج ضوءاً بل يعكس بعضه ويمتص بعضه، ولهذا يتغير لونه حسب الإضاءة.",
          "الدائرة اللونية تنظم الألوان: أساسية ثلاثة (أحمر، أصفر، أزرق)، وثانوية من مزج اثنين (برتقالي، أخضر، بنفسجي).",
          "الألوان المتقابلة على الدائرة تسمى متكاملة، ومزجها يقلل شدة اللون: الأزرق يعادل البرتقالي، الأخضر يعادل الأحمر، البنفسجي يعادل الأصفر.",
          "لون الشعر الطبيعي يجمع صبغة بنية إلى سوداء (الميلانين) ومرونة داخلية، والصبغة الكيميائية تغير الصبغة الطبيعية أو تضيف عليها لوناً اصطناعياً."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر بلون أصفر ذهبي قوي والزبون يريد أشقر رمادي: يُضاف لون بنفسجي خفيف للتحييد، بدرجة محسوبة دون مبالغة.",
          "شعر بني ممزوج باحمرار طبيعي والزبون يريد بنياً بارداً: اختيار انعكاس رمادي أو ذهبي حسب الدرجة مع مراقبة الشعر الأصلي.",
          "شعر مصبوغ بأحمر سابق والزبون يريد بنياً طبيعياً: إزالة بعض اللون قبل الصبغ أفضل من تكديس الصبغات."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: صبغ شعر أصفر بدرجة بنية مباشرة. التصحيح: تقدير اللون الأساسي واختيار درجة تحيده قبل التلوين.",
          "خطأ: إضافة اللون المتكامل بكمية كبيرة. التصحيح: كمية صغيرة محسوبة لأن التحييد الزائد يعطي لوناً موحلاً.",
          "خطأ: الاعتماد على اسم اللون على العلبة فقط. التصحيح: قراءة الدرجة والانعكاس والمكونات.",
          "خطأ: تجاهل الإضاءة في الصالون. التصحيح: الفحص تحت ضوء أبيض ومقارنة في ضوء نهاري."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين دائرة: يرسم المتعلمون الدائرة اللونية ويسمون كل لون ويحددون المتكاملات.",
          "تمرين توقع: تعرض ثلاث حالات شعر (أصفر، برتقالي، أحمر) ويطلب اختيار اللون المناسب لكل هدف مع التبرير.",
          "اختبار خصلة: يصبغ المتعلم خصلة صغيرة بلون محدد ويراقب النتيجة بعد الشطف والجفاف."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "افحص لون الشعر تحت ضوء طبيعي قبل أي قرار، فاللمبات الصفراء تخدع العين.",
          "اكتب معادلة الخلط على ورقة بجانب موضع العمل، فالتكرار الجيد يحتاج توثيقاً.",
          "لا تعتمد على تجربة الزبون السابقة وحدها، فالصبغات القديمة قد تكون من علامات مختلفة ومن تركيبات مختلفة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq4_02",
    "unit": "MQ4",
    "unitTitle": "MES0702 - MQ4: الصبغ وإزالة اللون",
    "number": "02",
    "lessonTitle": "الحصة الثانية: مقياس الدرجات والانعكاسات",
    "target": "يقرأ المتعلم مقياس الدرجات والانعكاسات ويحدد النتيجة المتوقعة.",
    "intermediate": "التمييز بين درجة اللون وانعكاسه قبل المزج.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "نعرض علبتين تحملان رقماً متشابهاً لكن بلونين مختلفين، ونسأل: لماذا؟ لأن الرقم الأول يحدد الدرجة والثاني يحدد الانعكاس.",
          "هذه الحصة ضرورية قبل إزالة اللون والصبغ، لأن قراءة الرقم قراءة خاطئة تعني نتيجة خاطئة من البداية.",
          "خطأ شائع في الصالونات: الخلط بين رقم الدرجة ورقم الانعكاس عند استشارة الزبون."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "مقياس الدرجات يبدأ من الأسود (الدرجة الأولى) وينتهي بالأشقر الأفتح (الدرجة العاشرة أو الحادية عشرة)، والدرجة تعني مقدار الفاتح أو الغامق.",
          "الانعكاس هو اللون الثانوي الموجود في الصبغة: طبيعي، رمادي، ذهبي، نحاسي، أحمر، بنفسجي، أو مزيج بينها.",
          "الرقم الكامل مثل أربعة وثلاثين يعني درجة أربعة (بني) مع انعكاس نحاسي، ويفهم بهذا الشكل دائماً من اليسار إلى اليمين.",
          "اللون الطبيعي (الانعكاس صفر) لا يحتوي على لون ثانوي مضاف، لكنه قد يظهر دافئاً أو بارداً حسب اللون الأساسي للشعر."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون يريد أشقر فاتح بارداً: اختيار درجة سبعة مع انعكاس رمادي مقابل درجة سبعة ذهبية يعطي مظهراً مختلفاً تماماً.",
          "شعر بني دافئ يريد بنياً طبيعياً: الانعكاس الطبيعي يعطي هدوءاً، أما الانعكاس النحاسي فيزيد الدفء.",
          "زبون يطلب «الرقم الموضح في الصورة»: نحدد الدرجة والانعكاس من الصورة ثم نقارنها بلون شعره الحالي."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: اعتبار الرقم الأول هو اللون كله. التصحيح: قراءة الرقمين معاً.",
          "خطأ: اختيار درجة أفتح بمرتين لأن الشعر سيطول، التصحيح: احترام مقياس الدرجات والنتيجة الممكنة.",
          "خطأ: تجاهل الفرق بين لون العلبة ولون الشعر الحقيقي. التصحيح: التحقق بالخصلة دائماً.",
          "خطأ: افتراض أن لون العلبة هو لون النتيجة. التصحيح: اللون على العلبة مثال، والنتيجة تتأثر بالشعر الأساسي."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين مطابقة: بطاقات درجات وعلب صبغ مبعثرة، ويطابق المتعلم كل بطاقة بعلبتها.",
          "تمرين قراءة صورة: يعرض صور لشعر بعد صبغ ويطلب تحديد الدرجة والانعكاس المحتملين.",
          "سجل الخصلة: يوثق كل متعلم نتيجة خصلة الاختبار بالرقم والوقت والنتيجة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "احفظ ترتيب المقياس شفهياً: أسود، بني غامق، بني، بني فاتح، كستنائي، كستنائي فاتح، أشقر غامق، أشقر، أشقر فاتح، أشقر أفتح.",
          "قارن دائماً لون العلبة بلون شعر الزبون في ضوء واحد، فالمقارنة في ضوءين تعطي وهم نتيجة.",
          "دوّن معادلة كل صبغة ناجحة في بطاقة الزبون، فذلك يجعل التكرار ممكناً ويجنب الاختلافات بين الزيارات."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq4_03",
    "unit": "MQ4",
    "unitTitle": "MES0702 - MQ4: الصبغ وإزالة اللون",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: إزالة اللون",
    "target": "ينفذ المتعلم إزالة اللون بمراحل مراقبة ويحافظ على سلامة الشعر والفروة.",
    "intermediate": "التحكم في قوة المزج ومدة الترك والمراقبة البصرية.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "شعر أسود والزبون يريد أشقر فاتح: هل نضع الصبغ الأشقر مباشرة؟ النتيجة ستكون برتقالية أو بقعاً، والسؤال يفتح درس إزالة اللون.",
          "هذه الحصة تعالج المرحلة الأخطر في الوحدة، لأن إزالة اللون مادة قوية تحتاج مراقبة دقيقة وحماية للجلد والشعر.",
          "المشكل الميداني أن بعض المبتدئين يتركون الخليط مدة طويلة ظناً أن اللون سيفتح أكثر، فيتضرر الشعر ويتحول إلى أصفر باهت هش."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "إزالة اللون عملية كيميائية تفتح صبغة الشعر الطبيعية أو الاصطناعية، وتستعمل مسحوقاً مؤكسداً مع ماء أو مؤكسد بتركيز محدد.",
          "قوة المؤكسد تحدد سرعة التفتيح، فالتركيز الأعلى يفتح أسرع لكنه أكثر خشونة، وخلفيات التفتيح تسير عادة من الأحمر إلى البرتقالي ثم الأصفر ثم الأصفر الفاتح وتحدد ما يمكن تحقيقه بعدها.",
          "الحماية تشمل قفازات، تجنب ملامسة العينين، دهن حدود الفروة بكريم واقٍ، وعدم استعمال المنتج على فروة متهيجة أو مجروحة.",
          "المراقبة البصرية كل خمس دقائق إلزامية، مع إمكانية إزالة الخليط عن جزء قبل آخر عند اختلاف سرعة التفتيح."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر أسود مصبوغ: تفتيح أولي حتى البرتقالي ثم تفتيح ثانٍ منفصل بعد الشطف والراحة، مع اختبار ملمس الشعر بين المرحلتين.",
          "شعر بني طبيعي يريد رمادياً: تفتيح إلى الأصفر الداكن ثم صبغ بدرجة رمادية خفيفة تحيد البرتقالي المتبقي.",
          "شعر متقصف: الامتناع عن التفتيح والإقناع بقص الأطراف أولاً، لأن التفتيح على شعر متضرر يسبب تكسره."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: وضعه على الفروة مباشرة بغزارة. التصحيح: تطبيق منظم مع حماية الحدود والرقبة.",
          "خطأ: زيادة كمية المؤكسد لمضاعفة النتيجة. التصحيح: احترام النسب الموصى بها.",
          "خطأ: تركه أكثر من اللازم. التصحيح: مراقبة مستمرة وإزالة عند اللون المرجو.",
          "خطأ: تكرار التفتيح فوراً على شعر ساخن. التصحيح: الشطف الكامل، وتقييم الملمس، والانتظار أسبوعاً إن أمكن."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين خصلة: يفتح المتعلم خصلة صغيرة ويلاحظ الدرجة كل خمس دقائق ويسجلها.",
          "تمرين مقارنة: عينتان بمؤكسدين مختلفين، ويقارن الفوج السرعة والملمس النهائي.",
          "تمرين حماية: يجهز المتعلم المستلزمات كاملة (قفازات، منشفة، كريم، مجسم) قبل البدء."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ابتدأ من الأطراف الأقل تضرراً ثم انتقل إلى الجذور في آخر دقائق، فالجذور تفتح أسرع بسبب الحرارة القريبة من الفروة.",
          "امزج في وعاء بلاستيكي فقط، فبعض المعادن قد تتفاعل مع المؤكسد.",
          "بعد الشطف استعمل شامبو لطيفاً وبلسماً مرطباً وانتظر قبل التلوين إن أمكن، فالشعر المفتوح حديثاً هش."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq4_04",
    "unit": "MQ4",
    "unitTitle": "MES0702 - MQ4: الصبغ وإزالة اللون",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: تقنيات الصبغ",
    "target": "يطبق المتعلم أنواع الصبغ والتقنيات الأساسية بدقة وتوزيع منتظم.",
    "intermediate": "اختيار نوع الصبغة والمؤكسد المناسبين وتنفيذ التوزيع بالفصل الدقيق.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا تصبغ زبونة شعرها في الصالون فيدوم لونها شهراً، وتصبغ في مكان آخر فيختفي في أسبوع؟ الجواب في نوع الصبغة والتطبيق.",
          "هذه الحصة ختام وحدة الصبغ، وتجمع اللون والمقياس والتفتيح في تنفيذ واحد.",
          "المشكل الشائع هو البقع غير المتساوية بسبب أقسام سميكة أو كمية غير متكافئة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الصبغة الدائمة تخترق قشرة الشعر وتتحد مع الصبغة الطبيعية، وتدوم أكثر، والصبغة نصف الدائمة تغلف السطح، والمؤقتة تزول بالغسل الأول.",
          "المؤكسد يفتح قشرة الشعر ويحفز تكوين اللون، ونسب الخلط المحددة من المصنع هي التي تضمن النتيجة السليمة.",
          "التطبيق يبدأ عادة من المنطقة التي تحتاج وقتاً أطول: الأطراف المقاومة للفتح أو الجذور النامية حسب الخدمة.",
          "الفصل إلى أربع مناطق وأقسام رقيقة هو أساس التوزيع المتساوي."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "صبغ الجذور النامية: تطبيق على الجذور أولاً ثم الأطوال في آخر عشر دقائق لتفادي تراكم اللون.",
          "صبغ شعر مبيض جزئياً: اختيار لون يدمج الشيب مع اللون الطبيعي دون فرق واضح، ويحتاج وقتاً كافياً على المنطقة البيضاء.",
          "صبغة على شعر متفتح: وقت أقصر لأن قشرة الشعر مفتوحة وتأخذ اللون أسرع."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: مزج الصبغة بالمؤكسد بكمية تقديرية. التصحيح: وزن أو قياس دقيق بالنسب المحددة.",
          "خطأ: تطبيق خصلة سميكة. التصحيح: أقسام رقيقة بعرض سنتيمتر تقريباً.",
          "خطأ: إهمال المنطقة الخلفية والصدغين. التصحيح: تقسيم ثابت ومعاينة بالمرآة.",
          "خطأ: إعادة الصبغ على شعر متقصف بشدة. التصحيح: عناية أولاً واختبار خصلة قبل القرار."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على باروكة: توزيع صبغة على قسمين بأكمل وجه ومقارنة التغطية.",
          "تمرين خلط: حساب الكمية المناسبة لحالة قصيرة وحالة كثيفة.",
          "وقت المراقبة: متابعة تغير اللون كل خمس دقائق على خصلة تجريبية."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اقف بجانب مناسب للوصول إلى جميع المناطق، ومرر الفرشاة بحركة واحدة نحو الأطراف لضمان التجانس.",
          "افحص التغطية بالمرآة الخلفية قبل الشطف، فالمناطق المنسية تكتشف بعد دقائق فقط عند الزبون.",
          "نظف الجبهة والأذنين والرقبة بقطعة قطن والمنظف المناسب بعد الصبغ، فالزبون يقيم الخدمة من هذه التفاصيل."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq5_01",
    "unit": "MQ5",
    "unitTitle": "MES0702 - MQ5: تعديل بنية الشعر",
    "number": "01",
    "lessonTitle": "الحصة الأولى: التمويج الدائم: المبدأ والتحضير",
    "target": "يفهم المتعلم مبدأ التمويج الدائم ويحضر الشعر والعدة قبل التنفيذ.",
    "intermediate": "ربط بنية الشعرة الكيميائية بمراحل التمويج وفحص توافقها.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يبقى الشعر مموجاً بعد غسل المنتج؟ لو كان التأثير مؤقتاً لزالت الموجة بالماء، والسؤال يفتح درس الروابط الكيميائية.",
          "تأتي هذه الحصة أولاً في وحدة تعديل البنية، لأن الخطر الكيميائي على الشعر يستوجب فهماً قبل أن يستوجب مهارة.",
          "المشكل الميداني أن الزبون يأتي بشعر مبيض حديثاً ويطلب تمويجاً فورياً، والمهني المتسرع ينفذ فيتسبب في تكسر الشعر."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "تتكون الشعرة من قشرة خارجية حامية، وقشرة داخلية تحمل الصبغة والرطوبة، ولب مركزي. المرونة تأتي من روابط كيميائية داخل القشرة الداخلية.",
          "التمويج الدائم يعتمد على كسر روابط الكبريت بمادة مختزلة، ثم لف الشعر بشكل جديد، ثم إعادة بناء الروابط بمادة مؤكسدة تثبت الشكل الجديد.",
          "أنواع التمويج تشمل التمويج البارد، والتمويج الساخن، وتمويج الجذور، ولكل نوع منتج وطريقة ووقت مختلفان.",
          "اختبار التوافق ضروري: الشعر المبيض بشدة أو المصبوغ حديثاً أو المتقصف قد لا يتحمل المادة، ويجري اختبار خصلة صغيرة قبل أي قرار."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر طبيعي متوسط الكثافة: يتحمل التمويج بشروط متوسطة ويحتاج وقتاً عادياً للمادة المختزلة.",
          "شعر مصبوغ منذ أسبوع: التأجيل أسبوعين إلى أربعة أسابيع أكثر أماناً، لأن الشعر يحتاج وقتاً لاستعادة مقاومته.",
          "شعر مبيض جزئياً: اختبار خصلة قد يظهر تكسراً فورياً، وعندها نرفض التمويج ونقترح بديلاً تصفيفياً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: بدء العمل دون اختبار خصلة. التصحيح: خصلة صغيرة في منطقة خلفية ومراقبة النتيجة.",
          "خطأ: اختيار منتج قوي لشعر رقيق. التصحيح: مطابقة القوة لنوع الشعر وحالته.",
          "خطأ: لف غير منظم. التصحيح: أقسام متساوية ولفات منتظمة للحصول على موجة متجانسة.",
          "خطأ: تجاهل حساسية الزبون. التصحيح: سؤال قبل البدء واختبار الحساسية على الجلد إن لزم."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "قراءة بطاقة شعر: يعرض المدرب أربع حالات ويطلب من الفوج تحديد من يصلح للتمويج ومن يجب رفضه.",
          "اختبار خصلة: تطبيقه عملياً على خصلة مع تدوين الوقت والنتيجة والملمس.",
          "تمرين لف: لف قسم من الشعر على بكرات بأحجام مختلفة ومقارنة النتيجة المتوقعة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "لا تغسل الشعر بشامبو قوي أو بلسم ثقيل قبل التمويج بيوم إن أمكن، فالشعر النظيف جداً يكون عدوانياً تجاه المواد.",
          "ارتد القفازات واعمل في فضاء جيد التهوية، فالمادة المختزلة لها رائحة قوية وقد تسبب حساسية.",
          "احترم وقت المنتج بدقة بساعة إيقاف، فالوقت الزائد يضر أكثر مما يفيد."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq5_02",
    "unit": "MQ5",
    "unitTitle": "MES0702 - MQ5: تعديل بنية الشعر",
    "number": "02",
    "lessonTitle": "الحصة الثانية: تنفيذ التمويج الدائم",
    "target": "ينفذ المتعلم مراحل التمويج الدائم كاملة من اللف إلى التثبيت.",
    "intermediate": "التحكم في اللف والوقت والشطف والتثبيت للحصول على موجة متجانسة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض ثلاث صور: موجة متجانسة، موجة غير متساوية، وشعر محروق. السؤال: أين الفرق في التنفيذ؟",
          "تأتي هذه الحصة بعد المبدأ والتحضير، لأن التنفيذ هو اختبار الفهم، وأي خطأ في الوقت أو الشطف يظهر على الفور.",
          "من الشكاوى الشائعة في الصالون موجة شديدة عند الجذور وخفيفة عند الأطراف، وسببها عدم تجانس اللف."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "المراحل: غسل خفيف وتنشيف جزئي، تقسيم إلى مناطق، لف على بكرات، تطبيق المادة المختزلة، مراقبة الوقت، شطف دقيق، تثبيت بالمادة المؤكسدة، شطف، إزالة البكرات، عناية.",
          "حجم البكرة يحدد شكل الموجة: الصغير يعطي تموجاً مشدوداً، والكبير موجة ناعمة واسعة.",
          "الوقت يحدد مقدار كسر الروابط، ويجب مراقبته بالساعة واختبار لفكة واحدة بين الحين والآخر.",
          "التثبيت يبني الروابط في وضعها الجديد، ولا يكفي شطف المنتج المختزل دون تثبيت وإلا ارتخى الشعر."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر متوسط كثيف: بكرات متوسطة ووقت مراقبة كل خمس دقائق، ثم تثبيت كامل قبل فك البكرات.",
          "شعر رقيق: وقت أقصر ولف لطيف دون شد، لأن الوزن نفسه قد يكسر الشعر الضعيف.",
          "زبون يريد موجات واسعة: بكرات كبيرة مع لف أفقية أكثر انتظاماً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: شطف ناقص قبل التثبيت. التصحيح: شطف حتى بصفاء الماء قبل تطبيق المثبت.",
          "خطأ: شد الشعر بقوة عند اللف. التصحيح: لفات مريحة لا تشد الجلد.",
          "خطأ: فك البكرات قبل التثبيت. التصحيح: التثبيت كاملاً ثم الشطف ثم الفك.",
          "خطأ: ترك المادة مدة طويلة «لتكون الموجة أقوى». التصحيح: احترام الوقت الموصى به ومراقبة الملمس."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تنفيذ على باروكة: لف قسم كامل وتطبيق المادة والتثبيت مع توقيت مدقق.",
          "جدول زمني: يكتب المتعلم خطة دقيقة لكل مرحلة قبل البدء ثم يقارنها بالتطبيق.",
          "تقييم مزدوج: يقيس الزميل تجانس الموجة وكثافتها ويراجع مع المتعلم أسباب الاختلاف."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "استعمل ساعة إيقاف مرئية، فالتقدير الذهني للوقت في العمل المزدحم غير موثوق.",
          "ضع منشفة قطنية على الرقبة والأذنين واحترس من تدفق المادة إلى العينين.",
          "بعد الفك اغسل بشامبو لطيف وبلسم عادي، وانتظر أسبوعين قبل الصبغ أو التمويج مرة أخرى."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq5_03",
    "unit": "MQ5",
    "unitTitle": "MES0702 - MQ5: تعديل بنية الشعر",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: تمليس الشعر",
    "target": "يطبق المتعلم تقنية تمليس الشعر باحترام المدة والحماية المطلوبة.",
    "intermediate": "اختيار المنتج المناسب وتنفيذ التطبيق المراقب ثم التثبيت.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "شعر مجعد خشن ويريد الزبون مظهراً مستقيماً ناعماً: هل نستعمل المكواة فقط؟ المكواة تعطي نتيجة مؤقتة، والتمليس الكيميائي يعطي نتيجة أطول لكنه يحتاج احتياطاً أكبر.",
          "تأتي هذه الحصة في منتصف الوحدة، لأنها تقنية تعديل بنية مشابهة للتمويج في المبدأ ومختلفة في المنتج والاتجاه.",
          "المشكل الشائع هو تطبيق منتج قوي على فروة متهيجة أو على شعر مبيض، فتظهر الحروق والتكسر."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التمليس الكيميائي يكسر الروابط ويمنح الشعر وضعية مستقيمة بضغط خفيف ثم يثبتها بمنتج مؤكسد.",
          "توجد منتجات مخصصة للشعر الطبيعي وأخرى للشعر المعالج، واختيار القوة يعتمد على الكثافة والملمس والتاريخ الكيميائي.",
          "الحماية تشمل كريم العزل على خط الشعر والأذنين والرقبة، والقفازات، وتجنب العينين، واختبار الحساسية.",
          "المدة تحددها تعليمات المنتج، وتُراقب بملمس الشعر: إذا فقد تجعده بسرعة يُشطف قبل الوقت الكامل."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر مجعد خشن طبيعي: منتج للشعر الطبيعي، تطبيق من الأطراف إلى الجذور مع مراقبة دقيقة.",
          "شعر مصبوغ حديثاً: تأجيل أسبوعين على الأقل والتقييم بخصلة، فالتمليس فوراً قد ينهك البنية.",
          "شعر رقيق: وقت أقصر ومنتج ألطف، مع عدم تمرير المكواة بعده على حرارة عالية."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: وضع المنتج على الفروة بكثرة. التصحيح: تطبيق على الأطوال مع حماية الحدود.",
          "خطأ: ترك المنتج أكثر من الوقت لأنه «لا يظهر مفعوله». التصحيح: احترام المدة والمراقبة المستمرة.",
          "خطأ: إهمال التثبيت والشطف. التصحيح: تثبيت كامل ثم شطف وتنعيم.",
          "خطأ: استعمال حرارة عالية بعد التمليس مباشرة. التصحيح: انتظار أيام واختيار حرارة متوسطة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "اختبار خصلة: تطبيق على خصلة صغيرة ومراقبة الاستقامة والملمس كل ثلاث دقائق.",
          "تمرين تقسيم: تقسيم الشعر إلى أربع مناطق وتطبيق متساوٍ دون فوضى.",
          "مقارنة منتجين: عينتان بمنتجين مختلفين وملاحظة الفرق في النعومة والاستقامة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ارتد القفازات لتجنب حروق اليدين، ومد مدة الشطف لتجنب بقايا قد تسبب تقصفاً لاحقاً.",
          "استعمل مشطاً عريضاً لتوزيع المنتج بانتظام، فالتوزيع المتساوي يقلل الحاجة إلى وقت أطول.",
          "بعد الخدمة قدم نصائح العناية: شامبو لطيف، تجنب الحرارة العالية أسبوعاً، وبلسم مرطب."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq5_04",
    "unit": "MQ5",
    "unitTitle": "MES0702 - MQ5: تعديل بنية الشعر",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: علاجات الشعر والكيراتين",
    "target": "يميز المتعلم بين علاجات الشعر ويطبق الكيراتين والعناية المناسبة بأمان.",
    "intermediate": "فهم أثر الكيراتين والبوتوكس والزيوت على الشعرة وحدود كل علاج.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "يشتكي الزبون من شعر باهت ومتقصف بعد الصيف، ويسأل عن «الكيراتين» الذي سمع عنه. ماذا نعد به وماذا لا نعد؟",
          "تأتي هذه الحصة ختاماً للوحدة، لأنها تضع التعديل الكيميائي في إطار العناية الشاملة لا في إطار الحل السحري.",
          "المشكل الميداني أن بعض المعلنين يعدون بعلاج دائم، والحقيقة أن أغلب العلاجات تحسّن المظهر مؤقتاً وتحتاج صيانة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الكيراتين منتج بروتيني يستعمل مع الحرارة لتغليف الشعرة وتنعيم سطحها، ونتيجته تدوم بحسب نوع الشعر والعناية المنزلية.",
          "علاج البوتوكس في مجال الشعر يعيد المرونة ويقلل الانتفاخ مؤقتاً، وليس عملية طبية ولا يغير البنية تغييراً دائماً.",
          "الزيوت النباتية تعمل على تزييت السطح وتقليل التقصف، أما الأقنعة المرطبة فتنفذ إلى القشرة وتعيد الرطوبة.",
          "الحدود مهمة: العلاج لا يعيد الشعر التالف إلى حالته الأصلية، ولا يصلح للشعر المكسور بفعل التفتيح الشديد."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر مصبوغ متقصف خفيفاً: كيراتين مع حرارة متوسطة يعيد اللمعان، ثم قص الأطراف التالفة عناية لا تقل فائدة.",
          "شعر مجعد بعد تمويج حديث: الانتظار قبل العلاج، لأن الجمع بين عمليتين كيميائيتين متقاربتين قد يضر.",
          "زبون يريد «علاجاً دائماً»: التوضيح الصادق أن النتيجة مؤقتة وأن العناية المنزلية هي نصف العمل."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: وصف الكيراتين كعلاج دائم. التصحيح: شرح حقيقته والنتيجة المتوقعة.",
          "خطأ: تطبيق المنتج على الفروة. التصحيح: الالتزام بالأطوال إلا إذا كان المنتج مخصصاً للفروة.",
          "خطأ: حرارة عالية على شعر رقيق. التصحيح: حرارة متوسطة وتمرير سريع.",
          "خطأ: غسل الشعر بشامبو قوي بعد العلاج فوراً. التصحيح: انتظار المدة الموصى بها واستعمال منتج لطيف."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "مقارنة: ثلاث عينات من الشعر تعالج بثلاثة منتجات وتُقارن في اللمعان والملمس.",
          "تمرين نصائح: يصوغ المتعلم ثلاث نصائح منزلية قصيرة لكل حالة.",
          "جدول: يبني الفوج جدولاً يربط حالة الشعر بالعلاج والعدد المتوقع للجلسات."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "لا تبالغ في كمية المنتج، فالطبقة الكثيفة تجعل الشعر ثقيلاً ودهنياً بسرعة.",
          "احترم اتجاه الشعرة من الجذور إلى الأطراف أثناء التوزيع.",
          "سجل المنتج والمدة والحرارة في بطاقة الزبون، فالعناية الجيدة تحتاج تتبعاً بين الزيارات."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq6_01",
    "unit": "MQ6",
    "unitTitle": "MES0702 - MQ6: تصفيف الشعر",
    "number": "01",
    "lessonTitle": "الحصة الأولى: التسريح بالفرشاة",
    "target": "ينفذ المتعلم التسريح بالفرشاة والسيشوار بزوايا وحرارة مناسبة.",
    "intermediate": "التحكم في شد الفرشاة واتجاه الهواء ودرجة الحرارة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يبدو شعر زبون ناعماً لامعاً بعد التسريح، وآخر جافاً مكهرباً؟ الإجابة في التحكم بالحرارة والشد والاتجاه.",
          "تأتي هذه الحصة أولاً في وحدة التصفيف، لأنها المهارة الأساسية التي يبنى عليها كل جفاف وتصفيف لاحق.",
          "في الميدان يشتكي الزبائن من الحرقة أو التطاير أو الالتواء عند الجذور، وكلها أخطاء قابلة للتصحيح."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التسريح بالفرشاة يجمع التجفيف والتوجيه: نرفع الجذور للتكثيف ونوجه الأطراف للداخل أو الخارج حسب الشكل المطلوب.",
          "الفرشاة المستديرة تختلف بأقطارها: الصغيرة للرفع والتفاصيل، الكبيرة للنعومة واللمعان.",
          "المسافة الآمنة بين السيشوار والشعر تتراوح بين خمسة عشر وعشرين سنتيمتراً تقريباً، مع تمرير مستمر حتى لا تحترق منطقة واحدة.",
          "البدء من الشعر الرطب ثمانين بالمئة أفضل من البدء من شعر مبلل تماماً، فالتجفيف الكامل يمنح التحكم."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر قصير كثيف: فرشاة صغيرة، رفع الجذور، ثم توجيه الأطراف نحو الأمام.",
          "شعر طويل ناعم: فرشاة كبيرة، أقسام رقيقة، وتمرير من الجذور إلى الأطراف.",
          "شعر مجعد: تجفيف جزئي بمنشفة ثم فرشاة مع شد لطيف، فالشد الكبير يسبب التقصف."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: حرارة عالية على شعر مبلل. التصحيح: تجفيف أولي ثم حرارة متوسطة.",
          "خطأ: شد الفرشاة بقوة. التصحيح: شد لطيف مع دوران تدريجي.",
          "خطأ: ثبات الفرشاة في مكان واحد. التصحيح: حركة مستمرة والهواء يتبع الفرشاة.",
          "خطأ: تجاهل اتجاه نمو الشعر. التصحيح: العمل مع الاتجاه الطبيعي إلا عند الرغبة في رفع عكسي مدروس."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على باروكة: تسريح نصف الرأس بالفرشاة ومقارنة النعومة بالنصف الآخر.",
          "تمرين زوايا: ثلاث زوايا مختلفة على نفس الشعر وملاحظة الفرق في الشكل.",
          "تقييم زمني: تسريح كامل في وقت محدد دون تجاوز الحرارة الآمنة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "نظف مصفاة السيشوار من الغبار، فالانسداد يقلل قوة الهواء ويزيد الحرارة.",
          "استعمل فوهة مركزة لتوجيه الهواء، فهي تمنع تناثر الشعر وتحسن النتيجة.",
          "رش حماية حرارية خفيفة قبل التجفيف، فذلك يقلل التلف ويسهل التسريح."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq6_02",
    "unit": "MQ6",
    "unitTitle": "MES0702 - MQ6: تصفيف الشعر",
    "number": "02",
    "lessonTitle": "الحصة الثانية: التصفيف البسيط",
    "target": "ينفذ المتعلم تصفيفاً بسيطاً بمنتجات مناسبة للاستعمال اليومي.",
    "intermediate": "اختيار المنتج الصحيح وتوزيعه دون ثقل أو التصاق.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "الزبون يريد شكل «طبيعي غير متكلف» قبل ذهابه إلى العمل، فما معنى التصفيف البسيط؟ إنه التصفيف الذي يحترم شكل الشعر الطبيعي ويحسنه دون مبالغة.",
          "تأتي الحصة بعد التسريح، لأن التصفيف يضاف إلى شكل أساسي ناجح.",
          "المشكل الشائع استخدام كمية كبيرة من الجل فتظهر قشرة بيضاء أو شعر متصلب."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "منتجات التصفيف: الجل للثبات القوي، الموس للكثافة، الكريم للنعومة، الشمع للملمس، واللوسيون للثبات الخفيف.",
          "التوزيع الصحيح يبدأ بوضع المنتج على اليدين وفركه ثم تطبيقه على الشعر، لا صبه مباشرة على الرأس.",
          "خط الفصل يوجه الشكل: الفرق الجانبي يعطي نظاماً، والوسط يعطي توازناً، والطبيعي يتبع شكل الوجه.",
          "الهدف في التصفيف البسيط هو إبراز الشكل الأساسي وليس تغييره كلياً."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شعر قصير مستقيم: كمية صغيرة من الجل على الأطراف ورفع خفيف في القمة.",
          "شعر مموج متوسط: كريم خفيف على الشعر الرطب ثم تجفيف طبيعي أو بسيشوار بارد.",
          "مناسبة رسمية نهارية: لوسيون خفيف وشكل مرتب دون لمعان قوي."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: كمية كبيرة من المنتج. التصحيح: البدء بقليل ثم الإضافة.",
          "خطأ: توزيع غير متساوٍ يترك كتلاً لامعة. التصحيح: فرك المنتج بين اليدين وتوزيع من الجذور إلى الأطراف.",
          "خطأ: تجاهل المناسبة. التصحيح: سؤال الزبون عن المكان والزمان قبل الاختيار.",
          "خطأ: تجفيف الشعر بمنتج دون تثبيت. التصحيح: التسريح أولاً ثم المنتج."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تنفيذ ثلاث تصفيفات بسيطة مختلفة على نفس الزبون أو الزميل ومقارنتها.",
          "تمرين اختيار: عرض صور مناسبات ويطلب المنتج المناسب لكل صورة.",
          "تقييم ذاتي: يصف كل متعلم نتيجته في ثلاث صفات مهنية."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "أضف المنتج تدريجياً، فإزالة الكمية الزائدة صعبة بعد أن تجف.",
          "استعمل مشطاً رفيع الأسنان لتوزيع دقيق عند الفصل، وفرشاة ناعمة للأطراف.",
          "أنه بمسحة خفيفة على الجبهة والرقبة، فالنظافة تحسن انطباع الزبون كثيراً."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq6_03",
    "unit": "MQ6",
    "unitTitle": "MES0702 - MQ6: تصفيف الشعر",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: التصفيف العصري والمنمق",
    "target": "يبدع المتعلم تصفيفاً عصرياً يناسب شكل الوجه والمناسبة.",
    "intermediate": "دمج الحرارة والمنتجات لبناء شكل متكامل ومتين.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض صورتان: تسريحة عرس وتسريحة يومية، ونسأل عن الفرق في المنتجات والأدوات والوقت.",
          "تأتي الحصة ختاماً للوحدة، لأنها تجمع التسريح والتصفيف البسيط في عمل إبداعي منظم.",
          "المشكل الميداني أن المتدرب يقلد الصورة دون مراعاة شكل الوجه أو طبيعة الشعر فيفشل حتى مع جهد كبير."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التصفيف المنمق يعني تصميماً واعياً: نحدد الشكل، ثم نبني الحجم، ثم نثبت التفاصيل.",
          "أدواته تشمل الفرشاة، المكواة، السيشوار، المشط، المشابك، والمنتجات الحرارية والثابتة.",
          "التوازن مع شكل الوجه هو ما يجعل التسريحة «على صاحبها»: رفع عند الوجه المستدير، وامتداد عند الوجه الطويل.",
          "الثبات الجيد يبنى طبقة خفيفة تلو الأخرى، لا برش كمية كبيرة في النهاية."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "تسريحة عرس للرجل: فرق جانبي، رفع خفيف في القمة، وتثبيت بدون لمعان مبالغ فيه.",
          "شعر كثيف قصير: تجفيف عكسي لرفع الجذور ثم توجيه للخلف بأصابع اليد للحصول على مظهر طبيعي.",
          "مناسبة مسائية: تموجات خفيفة بالمكواة ثم ضفيرة صغيرة جانبية.",
          "شعر خفيف: تجنب المنتجات الثقيلة واستعمال رش خفيف وبكرات رفع صغيرة للحجم."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تقليد الصورة حرفياً. التصحيح: تعديل الشكل حسب الوجه والشعر.",
          "خطأ: حرارة مفرطة على منطقة واحدة. التصحيح: تمرير سريع متتابع.",
          "خطأ: رش التثبيت من مسافة قريبة. التصحيح: مسافة عشرين إلى ثلاثين سنتيمتراً برش خفيف.",
          "خطأ: فك الشعر بقوة. التصحيح: إزالة المشابك ببطء وتمشيط لطيف."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تصميم نموذج: يختار كل متعلم مناسبة ويخطط التسريحة في ورقة ثم ينفذها.",
          "مقارنة قبل وبعد: صور توثيقية بتقييم ثلاث نقاط.",
          "ورشة تبادل: ينفذ الزميل تصفيفاً ثم يقيمه الفوج في الشكل والنظافة والثبات."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ابدأ بالشكل النهائي في ذهنك قبل أول حركة، فالتصفيف قرار قبل أن يكون حركة.",
          "ثبت التفاصيل بمشابك رقيقة وخفيفة، فالمشبك الثقيل يترك أثراً واضحاً.",
          "التقط صورة للنتيجة بموافقة الزبون، فهي مرجع للتحسين ومادة تعليمية للاحقين."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq7_01",
    "unit": "MQ7",
    "unitTitle": "MES0702 - MQ7: حلاقة اللحية والشارب",
    "number": "01",
    "lessonTitle": "الحصة الأولى: أنواع الجلد والاحتياطات الصحية",
    "target": "يفحص المتعلم جلد الزبون ويحدد ما يسمح بالحلاقة وما يمنعها.",
    "intermediate": "التمييز بين أنواع الجلد والعلامات المرضية التي تستوجب الإحالة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يظهر احمرار شديد بعد الحلاقة عند بعض الزبائن وينعم آخرون بجلد هادئ؟ الفرق في نوع الجلد والاحتياطات المتخذة.",
          "تأتي هذه الحصة أولاً في وحدة الحلاقة، لأن الجلد بوابة كل خدمة: إصابة جلطية واحدة قد تكفي لإيقاف العمل.",
          "المشكل الميداني أن المتدرب يبدأ الحلاقة مباشرة دون فحص، فيرض الزبون بحروق أو التهابات لا تظهر إلا بعد ساعات."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "أنواع الجلد الرئيسية: عادي متوازن، دهني لامع، جاف خشونته ظاهرة، وحساس يحمر بسرعة. لكل نوع منتجات وأدوات مناسبة.",
          "سماكة الشعر واتجاه نموه يؤثران في الاختيار: الشعر الكثيف الخشن يحتاج موساً أو ماكينة قوية، والشعر الرقيق المنتظم يحتاج لمسة خفيفة.",
          "علامات تمنع الحلاقة: احمرار شديد، تقرح، قشور صفراء، بثور، نزف، بقعة نتوية أو انتفاخ مشبوه. هذه تُحال إلى الطبيب ولا تعالج في الصالون.",
          "الاحتياطات تشمل سؤال الزبون عن الأدوية المميعة للدم والحساسية والأمراض الجلدية، وفحصاً بصرياً سريعاً قبل كل خدمة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون ببشرة حساسة ظهر له احمرار بعد الحلاقة السابقة: نختار ماكينة بدل الموس، ونستعمل كريماً بلا عطر، ونقلل المرور على نفس المنطقة.",
          "زبون يتناول دواءً مميعاً للدم: احتمال النزف أعلى، فنطلب إذنه الصريح ونستعمل أدوات حادة جداً وحذراً أكبر.",
          "زبون لديه بثور صغيرة مؤلمة في الرقبة: قد يكون التهاب جريبات، فالإحالة إلى الطبيب أفضل من الحلاقة فوقها."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الحلاقة على جلد ملتهب. التصحيح: تأجيل الخدمة والإحالة عند الشك.",
          "خطأ: استعمال منتج معطر لجميع الزبائن. التصحيح: اختيار منتج خالٍ من العطر للبشرة الحساسة.",
          "خطأ: تجاهل دواء الزبون. التصحيح: سؤال قصير قبل البدء.",
          "خطأ: مشاركة المنشفة بين زبونين. التصحيح: بياضة نظيفة لكل زبون."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين فحص: يعرض المدرب صور ثلاث حالات جلدية ويصنف الفوج: نسمح، نؤجل، نحيل إلى الطبيب.",
          "استمارة قصيرة: أربعة أسئلة عن الحساسية والأدوية والالتهاب السابق ونوع البشرة.",
          "تطبيق ثنائي: فحص جلد زميل مع تدوين نوع البشرة والتوصية."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "افحص في ضوء طبيعي جيد مع رفع الذقن برفق وطلب تحريك الرقبة.",
          "استعمل منشفة دافئة رطبة قبل الحلاقة لتنعيم الشعر وفتح المسام، ومنشفة باردة بعدها لتهدئة الجلد.",
          "اسأل عن الحلاقة السابقة: متى كانت، وما المنتج المستعمل، وهل ظهر احمرار أو نمو شعر تحت الجلد."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq7_02",
    "unit": "MQ7",
    "unitTitle": "MES0702 - MQ7: حلاقة اللحية والشارب",
    "number": "02",
    "lessonTitle": "الحصة الثانية: مواد وأدوات الحلاقة",
    "target": "يتعرف المتعلم إلى أدوات الحلاقة ويختارها ويحافظ عليها.",
    "intermediate": "استعمال صحيح للأدوات النظيفة الحادة وتعقيمها بين الزبائن.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "نضع أمام الفوج موساً جديداً، وآخر مستعملاً، وفرشاة، وماكينة. السؤال: أي أداة لأي حالة؟ ولماذا؟",
          "تأتي الحصة بعد فحص الجلد، لأن اختيار الأداة يجب أن يتبع حالة الجلد والشعر لا العادة وحدها.",
          "من الأخطاء المكلفة استعمال شفرة قديمة أو منشفة غير نظيفة، فتكلفة الأداة الجديدة أرخص من علاج التهاب."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الموس التقليدي يستعمل شفرة قابلة للتغيير، ويعطي حلاقة قريبة لكنه يحتاج يداً ثابتة وحذراً أكبر.",
          "الماكينة الكهربائية تناسب البشرة الحساسة واللحية الكثيفة والأطوال المحددة، وتحتاج رأساً نظيفاً وزيتاً.",
          "الفرشاة ترفع الشعر قبل الحلاقة وتوزع الصابون، والصابون أو الكريم يسهل انزلاق الشفرة ويحمي الجلد.",
          "التعقيم يشمل الأدوات المعدنية والفرشاة والمنشفة، ويستعمل مطهراً مخصصاً أو حرارة مناسبة حسب نوع الأداة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "شفرة استعملت ثلاث مرات أصبحت تشد الشعر وتترك احمراراً، فاستبدالها حسّن النتيجة فوراً.",
          "كريم عادي للبشرة الدهنية سبب التصاقاً وانسداداً عند زبون ذي بشرة حساسة، والمنتج الخفيف الخالي من العطر أفضل له.",
          "ماكينة برأس مسدود لم تقص بكفاءة، وتنظيفها بالفرشاة والزيت أعادها إلى عملها."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: شفرة صدئة أو مكسورة. التصحيح: التخلص منها فوراً.",
          "خطأ: مشاركة الموس أو الفرشاة. التصحيح: لكل زبون أدواته أو تطهير كافٍ.",
          "خطأ: ماء ساخن جداً. التصحيح: ماء دافئ يحترمه الجلد.",
          "خطأ: إغفال حجر الشب أو المطهر بعد الحلاقة. التصحيح: مطهر لطيف ثم مرطب."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تجهيز صينية حلاقة كاملة: موس، شفرات، ماكينة، فرشاة، صابون، منشفتان، مطهر، مرطب، سلة نفايات.",
          "تمرين تعقيم: تنظيف الأدوات المعدنية وترتيبها في خزانة نظيفة.",
          "فحص أدوات: يحدد كل متعلم أدوات صالحة وأخرى يجب استبدالها مع السبب."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "رش الشفرة بالماء الساخن قبل الاستعمال ثم تحريكها في الماء بين القصبات يقلل الاحتكاك.",
          "احفظ الشفرات في مكان جاف بعيداً عن الحرارة، فالرطوبة تصدئ المعدن بسرعة.",
          "استعمل فرشاة ناعمة لتنظيف رأس الماكينة بعد كل زبون، ثم أضف قطرة زيت."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq7_03",
    "unit": "MQ7",
    "unitTitle": "MES0702 - MQ7: حلاقة اللحية والشارب",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: تقنيات الحلاقة والتخطيط",
    "target": "ينفذ المتعلم حلاقة كاملة وتخطيطاً للسوالف والرقبة وفق اتجاه النمو.",
    "intermediate": "ضبط زاوية الشفرة وشد الجلد والتتابع الصحيح للمناطق.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "أي زبون اشتكى من شعر تحت الجلد بعد الحلاقة؟ هذه الحصة تفسر السبب وتقترح الحل: الحلاقة في اتجاه النمو والتهيئة الجيدة.",
          "تأتي بعد الأدوات، لأن التقنية الجيدة مع أداة سيئة لا تنجح، والأداة الجيدة مع يد عنيفة تؤذي.",
          "في الميدان تشيع الحلاقة العكسية السريعة التي تعطي ملمساً ناعماً لحظة ثم تسبب التهابات."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "اتجاه النمو هو اتجاه خروج الشعر من الجلد، ويحدد بتمرير الإصبع أو بملاحظة الظل. الحلاقة تكون مع الاتجاه أولاً.",
          "زاوية الشفرة تقارب ثلاثين درجة، والضغط خفيف، والجلد مشدود بين إبهام وإصبعين للحصول على سطح مستوٍ.",
          "تتابع المناطق: الخدود، الرقبة، الحنك، الشفة العليا، الأنف والأذنان بأطراف دقيقة، ثم التشطيب.",
          "التخطيط هو رسم حدود الشعر المطلوب: السوالف، خط العنق، خط الشارب، وتنظيف ما حولها."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "حلاقة الذقن بعكس النمو مباشرة سبب بثوراً في الأسبوع التالي، والصواب حلاقة أولى مع الاتجاه ثم مرور ثانٍ لطيف إن لزم.",
          "خط السوالف غير المتناظر يظهر فوراً في المرآة، والبدء بتحديد نقطة مرجعية عند الأذن يحل المشكلة.",
          "خط العنق الأعلى من اللازم يعطي شكلاً غريباً، والحد الطبيعي يبدأ أسفل تفاحة الحلق بمسافة قصيرة.",
          "زبون لديه شعر تحت الجلد: التقشير اللطيف والمرطب والحلاقة الصحيحة أفضل من الضغط بالشفرة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الحلاقة الجافة. التصحيح: تبليل وتصبيغ دائماً.",
          "خطأ: الضغط القوي. التصحيح: قبضة مرنة وتحريك الشفرة بخفة.",
          "خطأ: المرور المتكرر على منطقة واحدة. التصحيح: مرور واحد جيد ثم تغيير الاتجاه عند الحاجة.",
          "خطأ: تخطيط بلا مرجع. التصحيح: رسم خفيف أولاً ثم إزالة الشعر تدريجياً."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين على بالون مغطى بالصابون: إتقان الزاوية والضغط قبل الجلد الحقيقي.",
          "تطبيق على زميل: حلاقة رقبة أو منطقة محددة مع تقييم النظافة والاحمرار.",
          "تمرين تخطيط: تحديد خط السوالف وخط العنق بقلم على صورة وجه ثم مناقشة النتائج."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اشطف الشفرة في ماء دافئ بعد كل قصبة، فالشعر المتراكم يعطل الشفرة ويجرح.",
          "اعمل بمشط ودودة ضوء جانبية لكشف الشعر المتبقي في مناطق الظل.",
          "ضع المطهر ثم كريماً مهدئاً بعد الحلاقة، وتجنب الكحول القوي على البشرة الحساسة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mq7_04",
    "unit": "MQ7",
    "unitTitle": "MES0702 - MQ7: حلاقة اللحية والشارب",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: تشكيل اللحية والشارب والسوالف",
    "target": "يرسم المتعلم شكل اللحية والشارب ويقصهما بما يناسب الوجه.",
    "intermediate": "إتقان الخطوط المتناظرة والتدريج بين الطول والحدود.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "وجهان متقاربان وشكل لحية واحد: أحدهما يبدو متناسقاً والآخر ثقيلاً. السبب ليس الشكل نفسه بل ملاءمته للوجه.",
          "تأتي هذه الحصة ختام وحدة الحلاقة، لأنها تجمع الفحص والأدوات والتقنية في عمل تصميمي.",
          "المشكل الشائع هو خطوط غير متناظرة أو لحية تزيد الوجه استدارة وهو يبحث عن طول."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "أشكال اللحية: كاملة، دقن صغيرة، سوالف طويلة، عثنون، ولحية قصيرة مع خطوط واضحة.",
          "التناسب مع الوجه: اللحية المربعة تقوي الوجه المستدير، واللحية الطويلة تناسب الوجه المربع عند تخفيف الجانبين، والوجه الطويل يحتاج جانبين أكثر قليلاً.",
          "خطوط المرجع: خط تحت الفك، خط الوجنة، خط الرقبة، وخط الشارب فوق الشفة. رسمها خفيفاً قبل القص يمنع الأخطاء.",
          "الشارب بحاجة إلى دقة أكبر لأنه قريب من الأنف والفم، ويقص بمشط ورفع خفيف أو بمقص أطراف."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "وجه مستدير يريد لحية كاملة: تقصير الجانبين قليلاً وترك الذقن أطول يحقق توازناً بسيطاً.",
          "شارب يمتد إلى ما فوق الشفة العليا: تنظيف الخط بمرآة مكبرة يعطي مظهراً مرتباً.",
          "خط سوالف عالٍ جداً عند أحد الجانبين: قياس المسافة من الأذن يعيد التناظر.",
          "زبون لديه خدش صغير: تأجيل المنطقة القريبة والاكتفاء بالتشكيل البعيد."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: البدء بخطوط عميقة. التصحيح: رسم خفيف ثم إزالة تدريجية.",
          "خطأ: قص الجهة اليسرى دون مقارنتها باليمنى. التصحيح: التحقق بمرآتين أو مساعدة زميل.",
          "خطأ: ترك طول غير متجانس بين الذقن والوجنة. التصحيح: تدريج بالمشط والماكينة.",
          "خطأ: تجاهل رغبة الزبون. التصحيح: مناقشة صورة أو وصف قبل أول قصبة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "رسم أشكال على صور وجوه مختلفة، ثم اختيار الشكل الأنسب لكل وجه.",
          "تطبيق على زميل: تشكيل سوالف وخط عنق مع تقييم التناظر.",
          "مقارنة قبل وبعد: صورة توثيقية وتحليل ثلاث نقاط."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ابدأ من الخط الأطول ثم قصر تدريجياً، فلا يمكن إعادة الشعر بعد قطعه.",
          "استعمل مشطاً رفيعاً لرفع الشعر وقص ما يظهر فوقه، فالتحكم أفضل من القص في الهواء.",
          "أنه بتحسين الحدود بمرآة مكبرة وضوء جانبي، فالتساوي الدقيق هو ما يميز المحترف."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc1_01",
    "unit": "MC1",
    "unitTitle": "MES0702 - MC1: الرسم",
    "number": "01",
    "lessonTitle": "الحصة الأولى: أساسيات الرسم: الخطوط والأشكال والتظليل",
    "target": "يستعمل المتعلم أدوات الرسم وينجز خطوطاً وأشكالاً وتظليلاً متدرجاً.",
    "intermediate": "بناء تحكم يدوي دقيق يساعد على تصميم أشكال القص واللحية.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يحتاج الحلاق إلى الرسم وهو لا يبيع لوحات؟ لأن الرسم يدرب العين على النسب والخطوط قبل أن تقطع المقص.",
          "تقع هذه الحصة أولاً في وحدة الرسم، لأنها تضع الأساس اليدوي لكل الأشكال المركبة اللاحقة.",
          "المشكل الشائع أن المتعلم يمسك القلم بقوة فيتعب بسرعة وتصبح خطوطه سميكة وغير متحكم فيها."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "أدوات الرسم: ورق، قلم رصاص بأدرجات مختلفة، ممحاة، مسطرة، مثلث، بركار، وأقلام ملونة عند الحاجة.",
          "الخطوط أنواع: مستقيم، منحن، عمودي، أفقي، مائل، وسميك أو رقيق. نوع الخط يعبر عن شيء: الحدود سميكة والتفاصيل رقيقة.",
          "الأشكال الأساسية: الدائرة، المربع، المثلث، البيضوي، ومنها تبنى أشكال الوجه والشعر.",
          "التظليل ثلاثة أنواع: التهشير بخطوط متقاربة، التنقيط، والتدرج بالضغط. الغرض إظهار الحجم والظل والضوء."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "رسم وجه بيضوي: نبدأ بدائرة خفيفة ثم نضيف خط الطول وخط العينين والفم، فالنسب تصبح واضحة قبل التفاصيل.",
          "تظليل الذقن: خطوط متقاربة عند الأسفل تظهر الظل، وخطوط بعيدة عند الأعلى تظهر الانتقال إلى الضوء.",
          "رسم شكل لحية: نحدد الحدود بخط خفيف ثم نملأ بالملمس المناسب: خطوط قصيرة للشعر القصير، أطول للحية الطويلة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الضغط الشديد على القلم. التصحيح: خط خفيف أولاً ثم تقوية موضعية.",
          "خطأ: التظليل العشوائي. التصحيح: تظليل في اتجاه واحد وبمحاذاة الشكل.",
          "خطأ: البدء بالتفاصيل قبل النسب. التصحيح: الشكل العام أولاً.",
          "خطأ: استعمال ممحاة متسخة. التصحيح: ممحاة نظيفة وورق غير ممزق."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "ورقة خطوط: عشرة خطوط مستقيمة متوازية وأخرى منحنية دون رفع القلم.",
          "أشكال هندسية: رسم دائرة ومربع ومثلث وتظليل كل واحد بتقنية مختلفة.",
          "كرة مظللة: رسم دائرة وتظليلها لإعطاء إحساس بالحجم.",
          "رسم بروفيل وجه بسيط بخطوط خفيفة فقط."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "أرخِ الكتف والرسغ واعتمد على حركة اليد الكاملة، فالخط الطويل بالرسغ وحده متعرج.",
          "أدر الورقة بدل تغيير وضعية اليد في الزوايا الصعبة.",
          "احتفظ بأدوات نظيفة ومرتبة، فالرسم بدقة يحتاج مكاناً هادئاً غير مزدحم."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc1_02",
    "unit": "MC1",
    "unitTitle": "MES0702 - MC1: الرسم",
    "number": "02",
    "lessonTitle": "الحصة الثانية: الدائرة اللونية وتناسق الألوان",
    "target": "يبني المتعلم الدائرة اللونية ويختار تناسق ألوان مناسباً لفضاء الصالون.",
    "intermediate": "فهم العلاقات بين الألوان وتطبيقها في تصميم بسيط.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا يبدو صالون مريحاً وآخر مزعجاً رغم استعمال الألوان نفسها؟ التوزيع والتناسق هما الجواب.",
          "تأتي هذه الحصة بعد أساسيات الرسم لأن اللون امتداد طبيعي للشكل، وقبل الرسم التقني لأنه يخدم قراءة المخططات.",
          "المشكل العملي أن بعض الألوان في الصالونات تُطبق بلا فكرة، فيصبح الفضاء حاراً أو مظلماً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الألوان الأساسية ثلاثة: أحمر وأصفر وأزرق، ومنها تكون الألوان الثانوية برتقالي وأخضر وبنفسجي.",
          "الألوان الحارة مثل الأحمر والبرتقالي تعطي إحساساً بالدفء والطاقة، والباردة مثل الأزرق والأخضر تعطي هدوءاً واتساعاً.",
          "الألوان المتكاملة تتقابل على الدائرة وتنشئ تبايناً قوياً، والألوان المتجاورة تعطي تناسقاً هادئاً.",
          "أنواع التناسق: أحادي اللون، متجاور، متكامل، ومثلثي. اختيار نوع التناسق يحدد شخصية الفضاء."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "صالون صغير بجدار بنفسجي غامق بدا ضيقاً، وبعد تغييره إلى بيج فاتح مع لمسات بنفسجية اتسع الإحساس بالفضاء.",
          "لوحة إعلانية لبطاقة تخصص: خلفية بيضاء دافئة، عنوان بنفسجي، وتفصيل برتقالي خفيف، يقرأ الزبون العنوان في لمحة.",
          "مقعد بحوافّ حمراء قوية في غرفة رمادية باهتة جذب العين أكثر من الخدمة نفسها، فكانت إعادة توزيع اللون ضرورة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: استعمال كل الألوان في مكان واحد. التصحيح: لون أساسي + لون محايد + لمسة واحدة.",
          "خطأ: تلوين الجدار بلون غامق في غرفة بلا ضوء طبيعي. التصحيح: خيارات فاتحة أو إضاءة مدروسة.",
          "خطأ: تجاهل وظيفة المكان. التصحيح: هدوء للاستقبال، ألوان دافئة لزاوية الانتظار.",
          "خطأ: مزج أكثر من ثلاثة ألوان في الرسم. التصحيح: تحديد لوحة محدودة قبل البدء."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "بناء الدائرة اللونية الاثني عشرية بالورق الملون أو الأقلام.",
          "تصميم ثلاث لوحات ألوان مختلفة لبطاقة تخصص واحد مع تبرير الاختيار.",
          "تحليل صورة صالون: استخراج الألوان الموجودة واقتراح تناسق بديل."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اختبر كل لون على ورق أبيض قبل إدخاله في اللوحة، فالألوان تختلف حسب المحيط.",
          "رتّب الألوان من الفاتح إلى الغامق في المرحلة الأولى، فالتباين يظهر بوضوح أكبر.",
          "احتفظ بمجموعة محدودة من الألوان في كل عمل، فالتناسق يولد من القيود أكثر من الكثرة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc1_03",
    "unit": "MC1",
    "unitTitle": "MES0702 - MC1: الرسم",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: الرسم التقني وقراءة المخططات",
    "target": "يقرأ المتعلم مخططاً تقنياً بسيطاً ويرسم مخططاً لفضاء الصالون بالمقياس.",
    "intermediate": "استعمال المسطرة والمقياس والرموز لتمثيل فضاء حقيقي.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "مخطط صالون على ورقة: كيف نعرف أين يوضع الكرسي الثاني؟ قراءة المقياس والرموز تجيب قبل أن نحرك أي قطعة.",
          "تأتي هذه الحصة ختام وحدة الرسم، لأنها تحول المهارات اليدوية واللونية إلى لغة تواصل مهنية دقيقة.",
          "المشكل الميداني أن كثيراً من المشاريع الصغيرة تُنفذ بالتقدير العشوائي ثم تُكتشف الأخطاء بعد شراء الأثاث."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الرسم التقني هو تمثيل منظم يستعمل خطوطاً ورموزاً ومقياساً ثابتاً لوصف شيء حقيقي قبل تنفيذه.",
          "عناصره: الإطار، خانات المعلومات، العنوان، المقياس، المحاور، الرموز، والأبعاد بالسنتيمتر.",
          "أنواع الخطوط: سميكة للحدود والجدران، رقيقة للأبعاد والأثاث، متقطعة للعناصر المعلقة أو المقترحة.",
          "المقياس يعني أن كل سنتيمتر على الورقة يمثل عدداً ثابتاً من السنتيمترات الحقيقية، ويحسب بقسمة البعد الحقيقي على البعد الورقي."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "مخطط صالون بعرض أربعة أمتار: على مقياس واحد إلى خمسين يصبح العرض ثمانية سنتيمترات على الورقة.",
          "قراءة مخطط كرسي حلاقة: نجد رمز المقعد والدائرة المحيطة التي تمثل مساحة الحركة، فلا توضع فوقها طاولة.",
          "إضافة مغسلة: نحدد مسافة الماء والكهرباء في المخطط قبل الشراء، فتجنب تكلفة إعادة التركيب."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: رسم بلا مقياس. التصحيح: تحديد المقياس أولاً وكتابه على الورقة.",
          "خطأ: خطوط الحدود والتفاصيل بنفس السمك. التصحيح: التمييز بين الخطوط.",
          "خطأ: إهمال مساحات الحركة. التصحيح: حساب متر أمامي لكل زبون ومسار كافٍ بين المقاعد.",
          "خطأ: نسيان خانات المعلومات. التصحيح: عنوان وتاريخ ومقياس وأسماء في الأسفل."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "قراءة مخطط جاهز لصالون صغير وتحديد عدد المقاعد الممكنة.",
          "رسم مخطط لقاعة التدريب أو الصالون بمقياس محدد على ورق مربع.",
          "تمرين قياس: تحويل ثلاثة أبعاد حقيقية إلى أبعاد ورقية بمقياسين مختلفين."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ابدأ بقلم خفيف ثم حدد الخطوط النهائية، فالتعديل في المخطط أسهل بكثير من التعديل في الواقع.",
          "اكتب الأبعاد دائماً فوق الخط من الجهة المقروءة، فذلك يحفظ وضوح المخطط.",
          "اعتمد رمزاً واحداً لكل عنصر واحفظ مفتاحاً للرموز على جانب الورقة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc2_01",
    "unit": "MC2",
    "unitTitle": "MES0702 - MC2: الإعلام الآلي",
    "number": "01",
    "lessonTitle": "الحصة الأولى: مكونات الحاسوب وتشغيله",
    "target": "يميز المتعلم مكونات الحاسوب ويشغله ويطفئه بطريقة سليمة.",
    "intermediate": "التعرف إلى العتاد والبرمجيات والأطراف الملحقة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "ماذا يحدث لو نزعنا سلك الكهرباء من الحاسوب دون إطفاء؟ السؤال يفتح درس المكونات والتشغيل السليم.",
          "تقع هذه الحصة في مقدمة وحدة الإعلام الآلي، لأن الباقي يبني على معرفة الجهاز والملفات والاستعمال اليومي.",
          "المشكل الميداني أن المتدرب يعمل على الحاسوب دون معرفة المنافذ والوحدات، فيتعطل الجهاز لأسباب بسيطة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "العتاد هو كل ما نلمسه: الوحدة المركزية، الشاشة، لوحة المفاتيح، الفأرة، الطابعة، ومكبر الصوت.",
          "البرمجيات هي التشغيلية مثل نظام التشغيل، والتطبيقية مثل برنامج معالجة النصوص والجداول والمتصفح.",
          "ذاكرة التخزين نوعان: قرص داخلي يحفظ الملفات، ووسائط خارجية مثل الذاكرة المحمولة والقرص الخارجي للنسخ الاحتياطي.",
          "التشغيل السليم يعني توصيل الأجهزة ثم الضغط على زر الطاقة، والإطفاء عبر الأمر ثم فصل التيار بعد اكتمال الإغلاق."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "جهاز أطفئ بنزع الكهرباء تلفت بعض ملفاته، فاسترجاع العملاء من نسخة احتياطية كان ممكناً لكنه أبطأ من الإطفاء السليم.",
          "طابعة لم تطبع لأن سلكها في منفذ خاطئ، وتوصيلها بالمنفذ الصحيح وتثبيت برنامجها حل المشكلة في دقيقتين.",
          "حاسوب بطيء بسبب تراكم ملفات كبيرة على سطح المكتب: نقلها إلى مجلدات طبق لهذه الحصة تطبيقاً مباشراً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الضغط على أزرار عشوائية عند التعطل. التصحيح: قراءة الرسالة على الشاشة ثم التصرف.",
          "خطأ: ترك الملفات على سطح المكتب. التصحيح: تنظيمها في مجلدات واضحة.",
          "خطأ: فصل الذاكرة المحمولة دون إخراج آمن. التصحيح: استعمال أمر الإخراج الآمن.",
          "خطأ: العمل دون نسخة احتياطية. التصحيح: نسخة أسبوعية على وسيط خارجي."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين توصيل: يركب المتعلم شاشة ولوحة مفاتيح وفأرة وطابعة وهمية في المنافذ المناسبة.",
          "تمرين تشغيل: تسلسل الإقلاع والإطفاء السليم مع مراقبة الزمن.",
          "جرد جهاز: يكتب كل متعلم قائمة بمكونات الجهاز الذي أمامه ويصنفها: عتاد أو برمجية."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "مد يدك إلى المنفذ بحذر ولا تضغط بقوة، فالمنافذ تتلف بالعنف أكثر من الاستعمال.",
          "حافظ على مساحة تخزين كافية، فامتلاء القرص يبطئ الجهاز ويسبب أخطاء حفظ.",
          "نظف الشاشة ولوحة المفاتيح بقطعة جافة ناعمة، وتجنب السوائل قرب الجهاز."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc2_02",
    "unit": "MC2",
    "unitTitle": "MES0702 - MC2: الإعلام الآلي",
    "number": "02",
    "lessonTitle": "الحصة الثانية: إدارة الملفات والمجلدات",
    "target": "ينشئ المتعلم الملفات والمجلدات ويسميها وينقلها ويحذفها بأمان.",
    "intermediate": "اكتساب عادات تنظيم رقمية تمنع فقدان المعلومات.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تخيل أنك تبحث عن فاتورة زبون من عامين بين مئات الملفات على سطح المكتب. كم تستغرق؟ السؤال يفتح درس التنظيم.",
          "تأتي هذه الحصة بعد معرفة الجهاز، لأن حفظ المعلومات ونقلها هو الاستعمال اليومي الأهم في الصالون.",
          "المشكل الشائع أن المتدرب يحفظ بلا مجلد ثم ينسى اسم الملف الأصلي."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الملف وحدة تخزين لمحتوى واحد (نص، صورة، جدول)، والمجلد حاوية لهو ملفات مجلدات أخرى.",
          "الامتداد هو نهاية اسم الملف التي تحدد نوعه، وظهوره أو إخفاؤه لا يغير نوع الملف الحقيقي.",
          "العمليات الأساسية: إنشاء، تسمية، نسخ، نقل، حذف، بحث. الحذف العادي يذهب إلى سلة المحذوفات، والحذف النهائي لا يعود.",
          "التسمية الجيدة قصيرة وواضحة وخالية من الرموز الغريبة، ومن الأمثلة الجيدة اسم الزبون والسنة والشهر."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "أرشيف فواتير: مجلد رئيسي للزبائن، داخله مجلد لكل زبون، وداخل كل واحد ملفات باسم السنة والشهر، فيصبح البحث ثانياً.",
          "نسخة احتياطية على قرص خارجي أنقذت ملفات صالون من عطل مفاجئ، وهي عادة أسبوعية لا عمل استثنائي.",
          "ملف باسم غير مفهوم احتاج وقتاً طويلاً للعثور عليه، وتسميته الواضحة حلّت ذلك نهائياً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تسمية عشوائية. التصحيح: قاعدة موحدة مثل اسم الزبون ثم النوع ثم التاريخ.",
          "خطأ: الحذف النهائي بدل النقل إلى سلة المحذوفات. التصحيح: مراجعة الملف قبل الحذف النهائي.",
          "خطأ: نسخ الملف بدل نقله فيتكرر. التصحيح: التمييز بين النسخ والنقل.",
          "خطأ: حفظ العمل في مكان واحد. التصحيح: نسخة احتياطية دورية."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "إنشاء شجرة مجلدات لصالون وهمي: زبائن، فواتير، مخزون، منشورات.",
          "تمرين بحث: يعطي المدرب اسم ملف مجزء ويطلب العثور عليه في بنية معدة.",
          "تمرين نسخ احتياطي: نسخ مجلد إلى وسيط خارجي والتأكد من فتح الملف بعد النسخ."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "استعمل اختصارات لوحة المفاتيح للنسخ واللصق والتراجع، فهي أسرع وأقل خطأ من تحريك الفأرة.",
          "أضف التاريخ بصيغة موحدة في نهاية الاسم، فيترتب الأرشيف تلقائياً من الأقدم إلى الأحدث.",
          "احتفظ بنسخة من الملف قبل تعديله الكبير، فالعودة إلى النسخة الأصلية أسهل من إعادة الكتابة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc2_03",
    "unit": "MC2",
    "unitTitle": "MES0702 - MC2: الإعلام الآلي",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: معالجة النصوص والجداول",
    "target": "يحرر المتعلم بطاقة زبون وجدول أسعار وصفقة فاتورة بسيطة.",
    "intermediate": "التحكم في الكتابة والتنسيق والجداول والحسابات الآلية.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "ما الفرق بين ورقة مكتوبة بخط موحد وبين فاتورة مرتبة بعنوان وجدول ومجموع؟ الفرق في التنسيق والوظيفة.",
          "تأتي هذه الحصة بعد إدارة الملفات، لأن المحتوى يحتاج مكاناً منظمياً قبل أن يحتاج كتابة جيدة.",
          "المشكل الشائع أن المتدرب يكتب نصاً طويلاً ثم يضيف مسافات كثيرة بدل استعمال أدوات التنسيق."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "معالج النصوص برنامج لكتابة نصوص وتنسيقها: نوع الخط وحجمه، العناوين، القوائم، الجداول، والطباعة.",
          "الجدول الإلكتروني يعمل بخلايا مرتبة في أعمدة وصفوف، ويمكنه جمع أسعار أو حساب مبالغ تلقائياً.",
          "الصيغة تعبير يبدأ بعلامة يساوي ويستعمل عناوين الخلايا، مثل جمع خليتين أو ضرب كمية في سعر.",
          "الطباعة تحتاج معاينة قبل التنفيذ: التأكد من الصفحة والهوامش وعدم انقطاع الجدول."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "بطاقة زبون: عنوان، اسم، هاتف، تاريخ آخر زيارة، ملاحظة قصيرة، وكلها منسقة في جدول صغير.",
          "قائمة أسعار: خدمة ومدتها وسعرها، والمجموع يحسب تلقائياً عند تغيير السعر.",
          "فاتورة بسيطة: كمية في سعر لكل سطر ثم مجموع كلي، والخطأ الشائع كتابة الرقم كنص فيتوقف الحساب."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: مسافات متعددة لمحاذاة النص. التصحيح: أدوات المحاذاة والجداول.",
          "خطأ: كتابة الأرقام کنص في الخلية. التصحيح: التأكد من محاذاة الأرقام لليمين.",
          "خطأ: حفظ دون تسمية واضحة. التصحيح: اسم الملف والدليل من البداية.",
          "خطأ: طباعة بلا معاينة. التصحيح: معاينة وتصحيح الهوامش قبل الطباعة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحرير بطاقة زبون كاملة على معالج النصوص.",
          "إنشاء جدول أسعار بخمس خدمات وخلايا مجموع.",
          "كتابة فاتورة بسيطة وحساب مجموعها آلياً؛ ثم تعديل سعر والتأكد من تغير المجموع."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "استعمل نمط العناوين لتوحيد الشكل، فتنسيق عشر وثائق يصبح أسرع وأدق.",
          "احفظ بانتظام وتجنب الاعتماد على الحفظ التلقائي وحده.",
          "أضف ترويسة باسم الصالون ورقم الهاتف في كل وثيقة موجهة للزبون، فهي تعطي مصداقية."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc2_04",
    "unit": "MC2",
    "unitTitle": "MES0702 - MC2: الإعلام الآلي",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: البحث في الإنترنت والبريد الإلكتروني",
    "target": "يبحث المتعلم في الإنترنت ويرسل رسالة بريد إلكتروني بمرفقات.",
    "intermediate": "مهارة البحث بكلمات مناسبة وتقييم المصادر والتعامل الآمن مع المرفقات.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "بحث عن «قص شعر» يعطي ملايين النتائج، وبحث عن «تقنية قص شعر رجالي قصير تدرج» يعطي نتائج مفيدة. الكلمات المفتاحية هي الفرق.",
          "تأتي هذه الحصة ختاماً لوحدة الإعلام الآلي، لأنها تجمع الجهاز والملفات والنصوص في خدمة اتصال حقيقي.",
          "المشكل الميداني أن المتدرب يفتح كل رابط مهما كان ويحمّل ملفات مشبوهة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "محرك البحث أداة تجيب عن استفسار بكلمات، ونتائجه تختلف حسب صياغة السؤال ومكان البحث.",
          "تقييم المصدر يعني التحقق من الموقع والكاتب والتاريخ وهل المعلومة مذكورة في أكثر من مصدر موثوق.",
          "البريد الإلكتروني يتكون من عنوان مرسل ومستقبل وموضوع ونص ومرفقات، والموضوع الواضح يسهل الرد.",
          "الأمن الرقمي يشمل كلمة مرور قوية، عدم فتح المرفقات المشبوهة، وعدم مشاركة معلومات شخصية أو مالية."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "البحث عن مورد منتج: مقارنة موقع رسمي وموقع متجر آخر مع التحقق من وسائل الاتصال والعنوان.",
          "إرسال فاتورة إلى زبون: موضوع واضح، نص قصير، ومرفق بصيغة مقروءة مع تسمية مفهومة.",
          "رسالة مشبوهة تطلب كلمة المرور: علامة خطر واضحة، والحل هو التجاهل والإبلاغ دون نقر على أي رابط."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: بحث بكلمة واحدة عامة. التصحيح: إضافة المكان والنوع والهدف.",
          "خطأ: نقر كل رابط. التصحيح: قراءة عنوان الموقع أولاً والتحقق من مصداقيته.",
          "خطأ: إرسال مرفق بلا موضوع أو نص. التصحيح: سياق واضح للمستقبل.",
          "خطأ: كلمة سر بسيطة أو مكررة. التصحيح: كلمة طويلة مختلفة لكل حساب."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين بحث: العثور على معلومة موثوقة عن أداة حلاقة من مصدرين ومقارنتهما.",
          "كتابة رسالة بريد: رسالة شكر لزبون مع مرفق بطاقة نصيحة العناية.",
          "تمرين تنزيل: تنزيل ملف آمن إلى مجلد مخصص والتحقق من امتداده قبل الفتح."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضع الكلمات الأكثر أهمية أولاً في البحث، واستعمل علامات التنصيص للعبارة الدقيقة عند الحاجة.",
          "احتفظ بالمصادر المفيدة في مفضلة منظمة بدل إعادة البحث كل مرة.",
          "قبل إرسال رسالة اقرأها مرة أخرى: الاسم، المرفق، والأخطاء الإملائية، فالمظهر المهني يبدأ من هذه التفاصيل."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc3_01",
    "unit": "MC3",
    "unitTitle": "MES0702 - MC3: النظافة والأمن والبيئة",
    "number": "01",
    "lessonTitle": "الحصة الأولى: النظافة والترتيب في صالون الحلاقة",
    "target": "يطبق المتعلم إجراءات النظافة والتعقيم والترتيب في فضاء العمل.",
    "intermediate": "اكتساب روتين يومي يمنع انتقال العدوى ويحسن صورة الصالون.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "ما أول شيء تلاحظه عند دخول صالون؟ الرائحة والأرضية والطاولة. النظافة أول رسالة قبل أي كلمة.",
          "تأتي هذه الحصة أولاً في وحدة النظافة والأمن، لأنها الأساس اليومي الذي يقي من المخاطر قبل أي إجراء استثنائي.",
          "المشكل الميداني أن التنظيف يظل سطحياً: الأرضية تلمع والمشط ملوث بالشعر وبياضة الزبون السابق."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "النظافة عملية إزالة الأوساخ المرئية، والتعقيم عملية قتل الجراثيم، ولا يكفي الأول وحده في الأدوات الملامسة للجلد.",
          "نقاط النظافة: اليدان، الأدوات، البياضات، الأرضية، المغسلة، الحاويات، والهواء عبر التهوية.",
          "التنظيف يبدأ من الأعلى إلى الأسفل ومن الأبعد إلى الأقرب، وينتهي باليدين لمستخدم العمل.",
          "فصل النفايات ضروري: الشعر والورق في سلة عادية، والشفرات والزجاج المكسور في حاوية صلبة مخصصة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "مشط استعمل لزبونين دون تعقيم بينهما، ثم ظهرت حكة عند الثاني، والصواب غسله وتطهيره أو تغييره بعد كل زبون.",
          "بياضة مبللة تركت على الكرسي انتقلت منها رائحة وربما جراثيم إلى الزبون التالي، والصواب سلة مخصصة للمبلل وغسلها قبل إعادة استعمالها.",
          "متدرب أعد الماء الساخن من الحنفية دون قياس، فكانت الحرارة مؤلمة لزبون مسن؛ اختبار الحرارة بالمعصم يحل المشكلة قبل حدوثها.",
          "خلط منظف مع كلور بكمية عشوائية أنتج أبخرة خانقة في صالون صغير، والتهوية والالتزام بتعليمات المنتج هما الوقاية."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الاكتفاء بمسح المشط. التصحيح: إزالة الشعر ثم غسل ثم مطهر.",
          "خطأ: ترك منشفات رطبة متراكمة. التصحيح: غسلها وتركها تجف.",
          "خطأ: خلط منظف وكلور بكميات عشوائية. التصحيح: احترام تعليمات المنتج وعدم الخلط.",
          "خطأ: إهمال التهوية. التصحيح: فتح النوافذ يومياً أو تشغيل نظام مناسب."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "إعداد جدول تنظيف يومي من ست مهام مع الزمن المخصص لكل مهمة.",
          "تمرين غسل اليدين الصحيح بأعضاء الفوج وتقييم مدته.",
          "ملاحظة ميدانية: زيارة صالون أو مشهد وتحديد ثلاث نقاط نظافة جيدة وثلاث ثغرات."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضع المطهر قريباً من مكان الاستعمال، فالإجراء البعيد لا يُنفذ في العمل المزدحم.",
          "علّق منشوراً بسيطاً لتذكير الزملاء بخطوات التنظيف بدل الكلام المتكرر.",
          "افحص الرطوبة في خزانة الأدوات النظيفة، فالجفاف شرط بقاء التعقيم فعالاً."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc3_02",
    "unit": "MC3",
    "unitTitle": "MES0702 - MC3: النظافة والأمن والبيئة",
    "number": "02",
    "lessonTitle": "الحصة الثانية: مخاطر المهنة والأمراض المهنية",
    "target": "يحدد المتعلم مخاطر مهنة الحلاقة ويطبق إجراءات الوقاية منها.",
    "intermediate": "ربط كل خطر بالإجراء الوقائي المناسب له.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "حلاق يشتكي من ألم في الظهر ويد متعبة، وآخر من حساسية في الجلد. هل الأمر حظ أم نتيجة عمل طويل بلا احتياط؟",
          "تأتي هذه الحصة بعد النظافة لأنها تنتقل من حماية الزبون إلى حماية المهني نفسه.",
          "من المشاكل الشائعة العمل ساعات طويلة بوضعية منحنية ودون قفازات مع مواد الصبغ."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "المخاطر الكهربائية: أسلاك تالفة، ماء قريب من الأجهزة، منافذ مزدحمة.",
          "المخاطر الكيميائية: منتجات الصبغ والتفتيح والتمويج، وتأثيرها على الجلد والجهاز التنفسي.",
          "المخاطر البيولوجية: جروح، دم، فطريات، وأدوات غير معقمة، وخطر انتقال العدوى.",
          "المخاطر العضلية الهيكلية: الوقفة الطويلة، الانحناء، حركة الرسغ المتكررة، وألم الرقبة والظهر، وتزداد مع ضعف التهوية وضجيج المنشفات."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "منشف كهربائي بأسلاك مشققة سبب صعقة خفيفة، واستبدال السلك حل الفكرة أساساً.",
          "حساسية في اليدين بعد سنوات من صبغ دون قفازات، والوقاية المبكرة كانت ممكنة.",
          "وقفة طويلة بلا راحة تسبب ألم أسفل الظهر، وتعديل ارتفاع الكرسي والفواصل يقلل الشكوى."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تجاهل القفازات لضيق وقت. التصحيح: القفازات جزء من الزمن المهني لا إضافته.",
          "خطأ: العمل بوضعية منحنية ساعات. التصحيح: ضبط الارتفاع وتغيير الوضعية كل ربع ساعة.",
          "خطأ: استعمال جهاز تالف. التصحيح: إصلاحه أو التخلص منه.",
          "خطأ: عدم التطعيم أو الفحص الطبي الدوري. التصحيح: احترام البروتوكول الصحي."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "جولة ملاحظة: يحدد الفوج خمسة مخاطر في مكان العمل أو صوره ويقترح إجراءً لكل واحد.",
          "تمرين وقفة: تصحيح وضعية الجلوس والوقوف أمام المرآة مع ارتفاع مناسب.",
          "تمارين رقبة وظهر قصيرة يمكن ممارستها بين الزبائن."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضع سجادة مضادة للانزلاق أمام المقعد، فالسقوط المفاجئ على البلاط الرطب خطر حقيقي.",
          "افتح النافذة أو شغل الشفط أثناء الصبغ، فالرائحة القوية مؤشر على تراكم مركبات مضرة.",
          "اجعل فترات الراحة القصيرة عادة، فخمس دقائق كل ساعة أفضل من استراحة طويلة متأخرة."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc3_03",
    "unit": "MC3",
    "unitTitle": "MES0702 - MC3: النظافة والأمن والبيئة",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: حماية البيئة في المهنة",
    "target": "يفرز المتعلم نفايات الصالون ويقترح إجراءات لتقليل أثره البيئي.",
    "intermediate": "ربط عادات العمل اليومية بالأثر على الماء والهواء والتربة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "أين تذهب بقايا الصبغ التي تُصب في المغسلة؟ وإلى أين تذهب الشفرات مع النفايات العادية؟ السؤال يفتح درساً بيئياً بسيطاً وعملياً.",
          "تأتي هذه الحصة ختاماً للوحدة، لأن حماية البيئة امتداد طبيعي للنظافة والسلامة.",
          "المشكل الشائع هو التخلص من المواد الكيميائية في الحوض أو في سلة عادية دون وعي بالنتيجة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "نفايات الصالون أنواع: عضوية ظاهرة مثل الشعر، ومواد كيميائية كبقايا الصبغ، وبلاستيك ومعدن، ومعدن حاد كالشفرات.",
          "كل نوع له طريق: الشعر في القمامة العادية، بقايا الصبغ في حاوية مخصصة أو تسليم مركزي، والشفرات في حاوية صلبة.",
          "الاقتصاد في الماء والكهرباء: إغلاق الحنفية بين الغسلات، المنشفات عند الحاجة فقط، والإضاءة عند الخروج.",
          "إعادة الاستخدام تشمل البياضات القابلة للغسل والعبوات الكبيرة بدل الصغيرة، وتقليل الاستعمال الواحد، وتوعية الزبون جزء من المهنة: ملاحظة بسيطة عن العناية البيئية تزرع عادة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "بقايا صبغ سكبها المتدرب في المغسلة فلونت الماء؛ الحاوية المخصصة هي الحل الصحيح.",
          "شفرات تجمعت في سلة ورقية جرحت عامل النظافة؛ الحاوية الصلبة تمنع الحادثة.",
          "منشف يعمل ساعة على شعر جاف تقريباً استهلك كهرباء بلا فائدة؛ إيقافه وفر طاقة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: صبغ في الحوض. التصحيح: حاوية للمواد الكيميائية أو مكان مخصص.",
          "خطأ: شفرات في القمامة العادية. التصحيح: حاوية صلبة مغلقة.",
          "خطأ: تكرار استعمال أوعية بلاستيكية دون تنظيف. التصحيح: تنظيف مناسب أو تغييرها.",
          "خطأ: ترك الماء والضوء يعملان بلا حاجة. التصحيح: عادة الإغلاق الفوري."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تصنيف نفايات: يضع الفوج صوراً أو عينات رمزية في الحاويات المناسبة.",
          "خطة صغيرة: يكتب كل متعلم خمس إجراءات لتقليل الأثر البيئي في صالون.",
          "قياس بسيط: تتبع استهلاك الكهرباء أو الماء ليوم واحد قبل الخطة وبعدها."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "نظف العبوات الفارغة قبل جمعها، فالمواد المتبقية قد تتفاعل في الحاوية.",
          "اكتب على كل حاوية ما يخصها بكلمة واضحة، فالفرز ينجح عندما يكون بسيطاً.",
          "شارك الفريق في القرارات البيئية الصغيرة، فالإجراء المشترك يدوم أكثر من الإجراء الفردي."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc4_01",
    "unit": "MC4",
    "unitTitle": "MES0702 - MC4: تقنيات التعبير",
    "number": "01",
    "lessonTitle": "الحصة الأولى: التعبير الكتابي وتحرير الرسائل",
    "target": "يحرر المتعلم رسالة مهنية قصيرة واضحة وبنية سليمة.",
    "intermediate": "التحكم في بنية الرسالة وأسلوبها ومراجعتها قبل الإرسال.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تصل رسالة من زبون مكتوبة بجمل طويلة بلا موضوع ولا اسم: ما الذي تفهمه منها؟ نادراً شيء. الوضوح الكتابي مهارة مهنية.",
          "تأتي هذه الحصة أولاً في وحدة التعبير، لأن الكتابة أداة يومية في الفواتير والحجوزات والشكاوى.",
          "المشكل الشائع أن المتدرب يكتب كما يتكلم، فيتراكم الكلام دون بنية ولا ترقيم."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "بنية الرسالة: مكان وتاريخ، اسم المرسل، اسم المستقبل، الموضوع، التحية، المتن، الخاتمة، التوقيع.",
          "الأسلوب يختلف حسب العلاقة: رسمي مع مؤسسة، ودي ومحترم مع زبون، داخلي سريع مع زميل، لكن الاحترام ثابت.",
          "الجملة الجيدة قصيرة، واضحة، وموجهة: فاعل ثم فعل ثم مطلوب. الترقيم يساعد على التنفس بين الأفكار.",
          "المراجعة قبل الإرسال خطوة إلزامية: قراءة بصوت منخفض، فحص الأسماء والأرقام والتواريخ، والتحقق من المرفقات."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "رسالة اعتذار عن تأخر موعد: نبدأ بالاعتذار المباشر، نوضح السبب باختصار، نقترح موعداً بديلاً، ونشكر الزبون.",
          "رسالة تأكيد حجز: التاريخ، الوقت، الخدمة، اسم الزبون، وهاتف للتواصل. رسالة قصيرة تمنع سوء الفهم.",
          "تحويل شكوى شفهية إلى مكتوبة: نكتب الوقائع بالترتيب دون مبالغة، ثم المطلوب، ثم نرفق الفاتورة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: رسالة بلا موضوع. التصحيح: سطر موضوع قصير يلخص الغرض.",
          "خطأ: جمل طويلة متداخلة. التصحيح: تقسيمها إلى جمل قصيرة مترابطة.",
          "خطأ: أخطاء إملائية وأسماء خاطئة. التصحيح: مراجعة دقيقة قبل الإرسال.",
          "خطأ: أسلوب حاد أو ساخر في الشكوى. التصحيح: لغة وصفية هادئة توجب الحل."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحرير رسالة شكر لزبون بعد خدمة جيدة في خمس جمل.",
          "كتابة رسالة اعتذار عن خطأ بسيط مع اقتراح حل.",
          "تحويل نص شفهي إلى رسالة مكتوبة قصيرة ثم مراجعتها في ثنائيات."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "اكتب المسودة أولاً ثم راجعها بعد دقيقة: العين الجديدة تكشف ما لا تراه وأنت مندمج في الكتابة.",
          "احتفظ بنماذج رسائل ناجحة في مجلد خاص، فتوفير الوقت لا يعني إسقاط الخصوصية.",
          "اختم برسالة واضحة: ماذا تنتظر من المستقبل؟ رد، موعد، أو معلومة محددة؟"
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc4_02",
    "unit": "MC4",
    "unitTitle": "MES0702 - MC4: تقنيات التعبير",
    "number": "02",
    "lessonTitle": "الحصة الثانية: التعبير الشفهي والتواصل المهني",
    "target": "يجري المتعلم حواراً مهنياً ويواجه زبوناً غاضباً بأسلوب هادئ.",
    "intermediate": "إتقان الإنصات والتلخيص وطرح الحل في موقف حقيقي.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "زبون يدخل غاضباً: «هذه ليست القصة التي طلبتها». ماذا تقول أولاً؟ الدفاع أم الإنصات؟ الحصة تجيب بالتمثيل والتجريب.",
          "تأتي بعد التعبير الكتابي، لأن التواصل الشفهي أسرع وأصعب: لا وقت للمراجعة، والانطباع يتشكل في الثواني الأولى.",
          "المشكل الميداني أن المتدرب يقطع كلام الزبون أو يجادله، فتتحول الشكوى إلى خصومة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "مستويات اللغة: فصحى مبسطة في الشرح والوثائق، ولغة محترمة قريبة في الترحيب، وتجنب العامية الفظة أو المصطلحات الغامضة.",
          "الإنصات الفعال: النظر، عدم المقاطعة، إيماءة الفهم، ثم إعادة صياغة ما فهمته ليتأكد الزبون أنك سمعته.",
          "نبرة الصوت ولغة الجسد تنتقل أكثر مما تنتقل الكلمات: صوت هادئ، وقفة غير مواجهة، يد مرتاحة، ونظرة محترمة.",
          "معالجة الشكوى تمر بأربع خطوات: إنصات، تلخيص، اعتذار عن الإزعاج دون لوم أحد، واقتراح حل واضح."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبون غاضب من القصة: الإنصات أولاً ثم «إذن ما لم يعجبك هو الطول من الجانبين»، ثم عرض تعديل بسيط أو خيار بديل.",
          "دخول زبون في وقت مزدحم: «سأكون معك بعد دقيقتين، هل تفضل أن يعتني بك زميلي الآن؟» أفضل من تجاهله.",
          "اعتذار بلا حل يزيد الغضب: «أعتذر عن الإزعاج، ويمكننا إعادة الجزء العلوي الآن دون تكلفة إضافية» جملة تهدئ.",
          "شكوى غير محقة: الحفاظ على الهدوء، عرض الوقائع بلا اتهام، واقتراح حكمة أو مسؤول أعلى عند الحاجة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: مقاطعة الزبون. التصحيح: إنصات كامل حتى نهاية الفكرة.",
          "خطأ: الجدال وإثبات أن الزبون مخطئ. التصحيح: البحث عن المطلوب المشترك.",
          "خطأ: عامية غير مناسبة أو صوت مرتفع. التصحيح: لغة محترمة ونبرة معتدلة.",
          "خطأ: وعد بحل غير ممكن. التصحيح: حل واقعي أو بديل واضح."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "لعب أدوار ثلاثي: زبون، حلاق، ملاحظ يقي الاستقبال والإنصات والحل.",
          "تمرين تلخيص: إعادة شكوى في جملة واحدة دون إضافة أو نقصان.",
          "رسالة صوتية قصيرة: تسجيل ترحيب من ثلاثين ثانية وتقييم النبرة والوضوح."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "قل اسمك في البداية: «مرحباً، أنا صابر وسأعتني بك اليوم» فهذا يخلق علاقة إنسانية مباشرة.",
          "استعمل الأسئلة بدل الافتراضات: «ماذا كنت تتوقع بالضبط؟» تكشف المطلوب الحقيقي.",
          "بعد تقديم الحل اسأل: «هل يناسبك هذا؟» فالسؤال يمنع عودة الشكوى من باب آخر."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc5_01",
    "unit": "MC5",
    "unitTitle": "MES0702 - MC5: حماية المستهلك",
    "number": "01",
    "lessonTitle": "الحصة الأولى: حقوق المستهلك ومسؤولياته",
    "target": "يميز المتعلم بين حقوق المستهلك ومسؤولياته ويستعملها في مواقف يومية.",
    "intermediate": "فهم أن الحق يقابله واجب وأن المعرفة أساس المطالبة.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "اشتريت منتجاً تالفاً وتريد استبداله، فما أول ما تبحث عنه؟ الفاتورة والتغليف. الحق يحتاج دليلاً.",
          "تأتي هذه الحصة أولاً في وحدة حماية المستهلك، لأنها تحدد المفاهيم قبل التطبيق.",
          "المشكل الشائع أن المستهلك يطالب دون وثيقة أو يتخلى عن حقه لأنه لا يعرف الإجراء."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "حقوق المستهلك: الحصول على معلومات صحيحة، جودة وسلامة المنتج، حماية صحته، تعويض عند الضرر، والشكوى إلى جهة مختصة.",
          "مسؤولياته: قراءة الملصق والتعليمات، استعمال المنتج استعمالاً صحيحاً، الاحتفاظ بالفاتورة، احترام البيئة، وعدم الاستعمال في غير ما خصص له.",
          "المستهلك الواعي يعرف أن السعر المنخفض جداً قد يعني جودة أقل أو استعمال مواد غير آمنة، وأن المقارنة جزء من الشراء الذكي.",
          "الفواتير والتذاكر أدلة أساسية في أي مطالبة، والصور والمكالمات الموثقة تساعد عند النزاع."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "منتج منتهي الصلاحية: إرجاعه مع الفاتورة وطلب الاستبدال أو التعويض، والإبلاغ عن تخطره في السوق.",
          "خدمة غير مطابقة: زبون طلب مدة قصيرة وحصل على شكل مختلف، يعرض ما فهمه من الطلب ويطلب تعديلاً أو توضيحاً قبل الدفع.",
          "فاتورة بلا تفصيل السعر: طلب فاتورة مفصلة هو حق بديهي، ويحمي الزبون والمهني معاً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: رمي الفاتورة فوراً. التصحيح: حفظها حتى نهاية الصلاحية أو استعمال المنتج.",
          "خطأ: عدم قراءة تعليمات الاستعمال. التصحيح: قراءة سريعة قبل أول استعمال.",
          "خطأ: الصمت عند وجود عيب. التصحيح: العودة المبكرة والتوضيح الهادئ.",
          "خطأ: استعمال منتج في غير ما خصص له. التصحيح: احترام الغرض المعلن."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "قراءة ملصق منتج حقيقي: استخراج الاسم، المكونات، تاريخ الصلاحية، طريقة الاستعمال، التحذيرات.",
          "تمثيل شكوى: زبون يأتي بفاتورة ومنتج معيب ويحاول الحصول على استبدال بأدب وحجة.",
          "جمع أدلة: تمرين تخيل صورة وتاريخ وفاتورة لبناء ملف شكوى بسيط."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "احتفظ بالفاتورة رقمياً أيضاً بتصويرها، فالورق يتلف والسجل الرقمي يبقى.",
          "اقرأ تاريخ الصلاحية وطريقة الحفظ قبل الشراء، فالمنتج السليم قد يتلف بسبب التخزين الخاطئ.",
          "وثق كل تواصل: اسم المتحدث، التاريخ، وما تم الاتفاق عليه، فهذا يحسم كثيراً من النزاعات."
        ]
      }
    ]
  },
  {
    "file": "mes0702_mc5_02",
    "unit": "MC5",
    "unitTitle": "MES0702 - MC5: حماية المستهلك",
    "number": "02",
    "lessonTitle": "الحصة الثانية: الاستهلاك الواعي وحل النزاعات",
    "target": "يحلل المتعلم عادات استهلاكه ويتبع خطوات حل نزاع بطريقة منظمة.",
    "intermediate": "التمييز بين الحاجة والرغبة واختيار الإجراء المناسب عند الخلاف.",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "لماذا نشتري منتجاً لا نحتاجه فقط لأنه في عرض أو لأن إعلاناً أقنعنا؟ هذا السؤال يربط الاستهلاك بالوعي لا بالامتناع.",
          "تأتي هذه الحصة ختام وحدة حماية المستهلك، لأنها تجمع الحقوق والمسؤوليات في قرار وسلوك.",
          "المشكل الميداني أن كثيراً من الناس يشتكون كثيراً ويحلون قليلاً: يغضبون عند العيب ولا يراجعون البائع بخطوات واضحة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الحاجة شيء ضروري للعمل أو الصحة أو الحياة، والرغبة شيء يزيد المتعة. التمييز بينهما يوجه الميزانية.",
          "الإعلان أداة إقناع لا مصدر حقيقة، ووظيفته إبراز الفوائد؛ والمستهلك الواعي يبحث عن المعلومة خارج الإعلان.",
          "الاستهلاك المفرط يؤثر على الميزانية والصحة والبيئة، والاعتدال يعني استعمال ما يكفي لا حرمان النفس.",
          "خطوات حل النزاع: مراجعة البائع بلطف، ثم الشكوى المكتوبة، ثم الجهة المختصة. الدليل والهدوء يزيدان فرص الحل."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "إعلان يدفع لشراء جهاز يجفف الشعر بسرعة مزدوجة، والسؤال قبل الشراء: هل أحتاجها فعلاً؟ كم استعمل الجهاز الحالي؟",
          "منتج رخيص أتلف الشعر فكانت تكلفة الإصلاح أكبر من الفرق في السعر، والعبرة: مقارنة الجودة لا السعر وحده.",
          "نزاع على خدمة: زبون يقدم الفاتورة ويشرح المشكلة بهدوء ويطلب حلاً محدداً، فيحصل على تعديل أو تعويض جزئي.",
          "امتناع عن الشراء ليس حرماناً دائماً: تأجيله أسبوعاً قد يكشف أنه كان اندفاعاً."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: الشراء الاندفاعي عند التخفيضات. التصحيح: قائمة قبل الدخول وحد أدنى للانتظار قبل القرار.",
          "خطأ: مقارنة السعر دون الكمية والجودة. التصحيح: مقارنة السعر لكل وحدة.",
          "خطأ: الغضب عند البائع قبل عرض المشكلة. التصحيح: شرح واقعة ومطلوب واضحين.",
          "خطأ: عدم متابعة الشكوى. التصحيح: تسجيل تاريخها والجهة والرد."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحليل إعلان: ما الذي وعد به وما الذي لم يقله؟",
          "مقارنة منتجين: سعر، كمية، جودة، ملصق، واختيار معلل.",
          "خطة شكوى: كتابة ثلاث جمل: ماذا اشتريت، ماذا حدث، ماذا تطلب؟"
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "قبل أي شراء اسأل ثلاثة أسئلة: هل أحتاجه؟ هل السعر عادل؟ هل أعرف كيف أستعمله وأحافظ عليه؟",
          "اطلب دائماً إثباتاً للشراء، حتى لو كان ورقة بسيطة، فهو أساس أي متابعة.",
          "عند النزاع ابدأ بالبائع لأن أغلب الحالات تحل في المستوى الأول، ولا تصل إلى الجهة المختصة إلا بعد توثيق المحاولات."
        ]
      }
    ]
  }
]

END FILE

=================================================================
FILE: examples/MES0702/plan.json
=================================================================
{
  "code": "MES0702",
  "title": "حلاقة الرجال",
  "hours": 952,
  "units": [
    { "code": "MQ1", "title": "استقبال الزبون", "hours": 51, "lessons": [
      { "number": "01", "title": "الحصة الأولى: قواعد الاستقبال والتواصل مع الزبون" },
      { "number": "02", "title": "الحصة الثانية: تشخيص حاجيات الزبون وعرض الخدمات" },
      { "number": "03", "title": "الحصة الثالثة: تثبيت الزبون وتجهيز البياضات والأدوات" }
    ] },
    { "code": "MQ2", "title": "الشامبو والعناية بالشعر", "hours": 104, "lessons": [
      { "number": "01", "title": "الحصة الأولى: فحص فروة الرأس والشعر" },
      { "number": "02", "title": "الحصة الثانية: اختيار المنتجات وتقنيات الغسل" },
      { "number": "03", "title": "الحصة الثالثة: تنفيذ الشامبو والغسل والتجفيف" },
      { "number": "04", "title": "الحصة الرابعة: العناية بالشعر والتدليك" }
    ] },
    { "code": "MQ3", "title": "قص الشعر", "hours": 127, "lessons": [
      { "number": "01", "title": "الحصة الأولى: مورفولوجيا الوجه وأنماط القص" },
      { "number": "02", "title": "الحصة الثانية: أدوات القص والتحكم فيها" },
      { "number": "03", "title": "الحصة الثالثة: تقنيات التدريج" },
      { "number": "04", "title": "الحصة الرابعة: التخفيف والغرة" },
      { "number": "05", "title": "الحصة الخامسة: تصحيح القصة ولمساتها النهائية" }
    ] },
    { "code": "MQ4", "title": "الصبغ وإزالة اللون", "hours": 107, "lessons": [
      { "number": "01", "title": "الحصة الأولى: أساسيات لون الشعر والدائرة اللونية" },
      { "number": "02", "title": "الحصة الثانية: مقياس الدرجات والانعكاسات" },
      { "number": "03", "title": "الحصة الثالثة: إزالة اللون" },
      { "number": "04", "title": "الحصة الرابعة: تقنيات الصبغ" }
    ] },
    { "code": "MQ5", "title": "تعديل بنية الشعر", "hours": 107, "lessons": [
      { "number": "01", "title": "الحصة الأولى: التمويج الدائم: المبدأ والتحضير" },
      { "number": "02", "title": "الحصة الثانية: تنفيذ التمويج الدائم" },
      { "number": "03", "title": "الحصة الثالثة: تمليس الشعر" },
      { "number": "04", "title": "الحصة الرابعة: علاجات الشعر والكيراتين" }
    ] },
    { "code": "MQ6", "title": "تصفيف الشعر", "hours": 79, "lessons": [
      { "number": "01", "title": "الحصة الأولى: التسريح بالفرشاة" },
      { "number": "02", "title": "الحصة الثانية: التصفيف البسيط" },
      { "number": "03", "title": "الحصة الثالثة: التصفيف العصري والمنمق" }
    ] },
    { "code": "MQ7", "title": "حلاقة اللحية والشارب", "hours": 85, "lessons": [
      { "number": "01", "title": "الحصة الأولى: أنواع الجلد والاحتياطات الصحية" },
      { "number": "02", "title": "الحصة الثانية: مواد وأدوات الحلاقة" },
      { "number": "03", "title": "الحصة الثالثة: تقنيات الحلاقة والتخطيط" },
      { "number": "04", "title": "الحصة الرابعة: تشكيل اللحية والشارب والسوالف" }
    ] },
    { "code": "MC1", "title": "الرسم", "hours": 70, "lessons": [
      { "number": "01", "title": "الحصة الأولى: أساسيات الرسم: الخطوط والأشكال والتظليل" },
      { "number": "02", "title": "الحصة الثانية: الدائرة اللونية وتناسق الألوان" },
      { "number": "03", "title": "الحصة الثالثة: الرسم التقني وقراءة المخططات" }
    ] },
    { "code": "MC2", "title": "الإعلام الآلي", "hours": 34, "lessons": [
      { "number": "01", "title": "الحصة الأولى: مكونات الحاسوب وتشغيله" },
      { "number": "02", "title": "الحصة الثانية: إدارة الملفات والمجلدات" },
      { "number": "03", "title": "الحصة الثالثة: معالجة النصوص والجداول" },
      { "number": "04", "title": "الحصة الرابعة: البحث في الإنترنت والبريد الإلكتروني" }
    ] },
    { "code": "MC3", "title": "النظافة والأمن والبيئة", "hours": 42, "lessons": [
      { "number": "01", "title": "الحصة الأولى: النظافة والترتيب في صالون الحلاقة" },
      { "number": "02", "title": "الحصة الثانية: مخاطر المهنة والأمراض المهنية" },
      { "number": "03", "title": "الحصة الثالثة: حماية البيئة في المهنة" }
    ] },
    { "code": "MC4", "title": "تقنيات التعبير", "hours": 28, "lessons": [
      { "number": "01", "title": "الحصة الأولى: التعبير الكتابي وتحرير الرسائل" },
      { "number": "02", "title": "الحصة الثانية: التعبير الشفهي والتواصل المهني" }
    ] },
    { "code": "MC5", "title": "حماية المستهلك", "hours": 34, "lessons": [
      { "number": "01", "title": "الحصة الأولى: حقوق المستهلك ومسؤولياته" },
      { "number": "02", "title": "الحصة الثانية: الاستهلاك الواعي وحل النزاعات" }
    ] }
  ]
}

END FILE

=================================================================
FILE: examples/MES0702/spec.json
=================================================================
{
 "name_ar": "حلاقـة الرجـال",
 "dom": {
  "place": "صالون حلاقة الرجال",
  "field": "حلاقة وتصفيف الشعر واللحية",
  "equip": "مكائن حلاقة، مقصات، سكاكين مستقيمة (coupe-chou)، فرش حلاقة، مناشف، مواد تصفيف، أصباغ، مواد تعقيم"
 },
 "imgs": {},
 "real_imgs": {},
 "modules": {
  "MC1": {
   "intro": "الرسم: تصميم القصات الرجالية — هندسة الفيد (21 درسًا).",
   "terms": [
    [
     "الرسم",
     "Dessin"
    ],
    [
     "الخط",
     "Ligne"
    ],
    [
     "التدرج",
     "Dégradé"
    ],
    [
     "التناظر",
     "Symétrie"
    ],
    [
     "الحجم",
     "Volume"
    ]
   ],
   "facts": [
    "الرسم يسبق التنفيذ: مناطق الرأس (فوق، جانب، مؤخرة) — والفيد يُرسم بالمناطق.",
    "خطوط الحدود: الجبهة، الصدغان، الأذنان، القفا — والدقة معيار الجودة.",
    "التناظر: المرايا المتقابلة — والقياس من نقطة ثابتة."
   ],
   "safety": "الأدوات الحادة: المقص بعيد عن الورق — والتخزين في علبة.",
   "steps": [
    "الرسم",
    "المراجعة",
    "التنفيذ",
    "المقارنة",
    "التوثيق"
   ],
   "img": "pipeline/memo_imgs/c2.jpg",
   "real_img": "pipeline/memo_imgs/c2.jpg"
  },
  "MC2": {
   "intro": "الإعلام الآلي: إدارة المحل — محل مُنظَّم (21 درسًا).",
   "terms": [
    [
     "الحاسوب",
     "Ordinateur"
    ],
    [
     "الموعد",
     "Rendez-vous"
    ],
    [
     "الفاتورة",
     "Facture"
    ],
    [
     "الجرد",
     "Stock"
    ],
    [
     "الحساب",
     "Compte"
    ]
   ],
   "facts": [
    "برامج المواعيد: تنظيم الزبائن — والوقت يُدار.",
    "الجرد: مواد + استهلاك — والنقص يُكتشف.",
    "الفواتير: أسعار واضحة — والشفافية ثقة."
   ],
   "safety": "بيانات الزبائن: سرية — والصلاحيات محدودة.",
   "steps": [
    "الإدخال",
    "التنظيم",
    "المتابعة",
    "التقرير",
    "الأرشفة"
   ],
   "img": "pipeline/memo_imgs/c1.jpg",
   "real_img": "pipeline/memo_imgs/c1.jpg"
  },
  "MC3": {
   "intro": "النظافة: محل نظيف — سلامة وثقة (9 دروس).",
   "terms": [
    [
     "التعقيم",
     "Désinfection"
    ],
    [
     "النظافة",
     "Hygiène"
    ],
    [
     "الوقاية",
     "Protection"
    ],
    [
     "التهوية",
     "Ventilation"
    ],
    [
     "النظافة",
     "Propreté"
    ]
   ],
   "facts": [
    "التعقيم: أدوات الحلاقة تُعقَّم بعد كل زبون — والفرن أو محلول.",
    "القانون (فرنسا، 4 أوت 1955): الأدوات لا تكون سبباً لنقل العدوى.",
    "المناشف: نظيفة لكل زبون — والغسل بحرارة عالية."
   ],
   "safety": "الجرح: يُعقَّم فوراً — والضماد يمنع العدوى.",
   "steps": [
    "الفحص",
    "التنظيف",
    "التعقيم",
    "التوثيق",
    "المراجعة"
   ],
   "img": "pipeline/memo_imgs/c10.jpg",
   "real_img": "pipeline/memo_imgs/c10.jpg"
  },
  "MC4": {
   "intro": "التعبير: التواصل مع الزبون — لغة الثقة (9 دروس).",
   "terms": [
    [
     "الاستقبال",
     "Accueil"
    ],
    [
     "الاستشارة",
     "Consultation"
    ],
    [
     "الاقتراح",
     "Conseil"
    ],
    [
     "الرضا",
     "Satisfaction"
    ],
    [
     "الشكوى",
     "Réclamation"
    ]
   ],
   "facts": [
    "الاستشارة: فهم الطلب + شكل الوجه — والصورة تُناقش.",
    "لغة الجسد: هدوء وثقة — والوعد واقعي.",
    "الشكوى: حل فوري هادئ — والزبون الدائم يُكسب."
   ],
   "safety": "الصدق: نتائج واقعية — والإفراط خسارة.",
   "steps": [
    "الاستقبال",
    "الاستشارة",
    "الاقتراح",
    "التنفيذ",
    "المتابعة"
   ],
   "img": "pipeline/memo_imgs/c9.jpg",
   "real_img": "pipeline/memo_imgs/c9.jpg"
  },
  "MQ1": {
   "intro": "استقبال الزبائن: أول انطباع — باب الثقة (9 دروس).",
   "terms": [
    [
     "الاستقبال",
     "Accueil"
    ],
    [
     "الانتظار",
     "Attente"
    ],
    [
     "الطلب",
     "Demande"
    ],
    [
     "الجدولة",
     "Planning"
    ],
    [
     "الوداع",
     "Au revoir"
    ]
   ],
   "facts": [
    "الاستقبال: ابتسامة + اسم الزبون — والانتظار مريح.",
    "الطلب: الاستماع أولاً — والاقتراح بعد الفهم.",
    "الجدولة: مواعيد دقيقة — والتأخير يُعتذر."
   ],
   "safety": "الكراسي والمسارات: آمنة ونظيفة.",
   "steps": [
    "الترحيب",
    "الاستماع",
    "الجدولة",
    "التنفيذ",
    "الوداع"
   ],
   "img": "pipeline/memo_imgs/c1.jpg",
   "real_img": "pipeline/memo_imgs/c1.jpg"
  },
  "MQ2": {
   "intro": "الغسول: العناية بالشعر والرأس — بداية مريحة (9 دروس).",
   "terms": [
    [
     "الغسل",
     "Shampooing"
    ],
    [
     "التدليك",
     "Massage"
    ],
    [
     "البلسم",
     "Après-shampooing"
    ],
    [
     "الحموضة",
     "pH"
    ],
    [
     "الشطف",
     "Rinçage"
    ]
   ],
   "facts": [
    "الغسل: ماء دافئ + تدليك فروة الرأس — والرغوة تُزال بالشطف.",
    "البلسم: للأطراف — والحموضة تُغلق القشرة.",
    "الشعر الأبيض: شامبو خاص بمرشحات أرجوانية مرتين أسبوعياً — ويجنّب الاصفرار."
   ],
   "safety": "حرارة الماء: دافئة لا ساخنة — والعينان تُحميان.",
   "steps": [
    "الترطيب",
    "الغسل",
    "التدليك",
    "البلسم",
    "الشطف"
   ],
   "img": "pipeline/memo_imgs/c5.jpg",
   "real_img": "pipeline/memo_imgs/c5.jpg"
  },
  "MQ3": {
   "intro": "قص الشعر: تقنيات الفيد والقص — المقص ينحت (30 درسًا).",
   "terms": [
    [
     "الفيد",
     "Dégradé"
    ],
    [
     "الملعقة",
     "Mèche guide"
    ],
    [
     "المنشار",
     "Sabot"
    ],
    [
     "التدرج",
     "Fondue"
    ],
    [
     "الخط",
     "Contour"
    ]
   ],
   "facts": [
    "الفيد الأمريكي: مناطق متدرجة — والمنشار (sabot) 0/1/2/3 ثم 6مم مع مسح المعصم.",
    "الخطوات: القص بالأعلى أولاً ثم الجانبات — والمسح (balayage) يذوب التدرج.",
    "المدة: 20-30 دقيقة — والرتوش كل 2-3 أسابيع.",
    "التخفييف: المقص الانزلاقي (scissor fade) للبشرة الحساسة — والحجم بالأعلى."
   ],
   "safety": "المكائن: تعقيم بعد كل زبون — والسلك يُفحص.",
   "steps": [
    "التشخيص",
    "المناطق",
    "الفيد",
    "الخط",
    "التحقق"
   ],
   "img": "pipeline/memo_imgs/c2.jpg",
   "real_img": "pipeline/memo_imgs/c2.jpg"
  },
  "MQ4": {
   "intro": "التلوين: أصباغ الرجال — لمسة طبيعية (30 درسًا).",
   "terms": [
    [
     "الصبغة",
     "Coloration"
    ],
    [
     "الشيب",
     "Blancs"
    ],
    [
     "الاختبار",
     "Test"
    ],
    [
     "التغطية",
     "Couverture"
    ],
    [
     "الباتينة",
     "Patine"
    ]
   ],
   "facts": [
    "تغطية الشيب: لمسة طبيعية — والصبغة الداكنة تُبرز الاصفرار.",
    "الاختبار التحسسي قبل — والبشرة الحساسة بلا أمونيا.",
    "ما بعد الصبغة: شامبو لطيف بلا سلفات — والرطوبة تُعاد.",
    "اللحية: تُصبغ بحذر — والاختبار إلزامي."
   ],
   "safety": "القفازات + مسح الآثار — والتهوية.",
   "steps": [
    "التشخيص",
    "الاختبار",
    "الخلط",
    "التطبيق",
    "المتابعة"
   ],
   "img": "pipeline/memo_imgs/c7.jpg",
   "real_img": "pipeline/memo_imgs/c7.jpg"
  },
  "MQ5": {
   "intro": "التمويج: تغيير شكل الشعر — فيزياء وكيمياء (30 درسًا).",
   "terms": [
    [
     "التمويج",
     "Permanente"
    ],
    [
     "الروابط",
     "Liaisons"
    ],
    [
     "الثبيت",
     "Fixation"
    ],
    [
     "اللفّة",
     "Boucle"
    ],
    [
     "الحماية",
     "Protection"
    ]
   ],
   "facts": [
    "التمويج: ثيوجلايكولات يُعيد الروابط — والمؤكسد يثبّت.",
    "الرجال: تمويج قصير طبيعي — والوقت أقصر.",
    "ما بعد: ترطيب — والتجفيف بالهواء."
   ],
   "safety": "المواد القوية: تهوية + قناع + قفازات — والاختبار.",
   "steps": [
    "التشخيص",
    "التحضير",
    "التطبيق",
    "التثبيت",
    "المتابعة"
   ],
   "img": "pipeline/memo_imgs/c6.jpg",
   "real_img": "pipeline/memo_imgs/c6.jpg"
  },
  "MQ6": {
   "intro": "المجفف: التجفيف والتصفيف — لمسة أخيرة (13 درسًا).",
   "terms": [
    [
     "المجفف",
     "Sèche-cheveux"
    ],
    [
     "الفرشاة",
     "Brosse"
    ],
    [
     "التصفيف",
     "Coiffage"
    ],
    [
     "التثبيت",
     "Fixation"
    ],
    [
     "الحماية",
     "Protection"
    ]
   ],
   "facts": [
    "التجفيف: هواء متوسط — والحرارة الزائدة تجفف.",
    "التصفيف: بوماد/شمع مطفي أو لامع — والكمية قليلة.",
    "الحماية الحرارية: رذاذ قبل — والنتيجة أطول."
   ],
   "safety": "المجفف: لا يُوجَّه للبشرة — والسلك بعيد عن الماء.",
   "steps": [
    "التجفيف",
    "الحماية",
    "التصفيف",
    "التثبيت",
    "المتابعة"
   ],
   "img": "pipeline/memo_imgs/c8.jpg",
   "real_img": "pipeline/memo_imgs/c8.jpg"
  },
  "MQ7": {
   "intro": "الحلاقة: الرزق التقليدي واللحية — طقس الحلاقة (26 درسًا).",
   "terms": [
    [
     "الحلاقة",
     "Rasage"
    ],
    [
     "المنشفة",
     "Serviette chaude"
    ],
    [
     "الفرشاة",
     "Baireau"
    ],
    [
     "السكين",
     "Rasoir"
    ],
    [
     "المرهم",
     "Baume"
    ]
   ],
   "facts": [
    "الحلاقة التقليدية: منشفة ساخنة دقيقتان (تفتح المسام) + زيت قبل الحلاقة.",
    "الفرشاة والصابون: رغوة غنية — والسكين المستقيم بزاوية 30 درجة.",
    "المرّتان: الأولى مع اتجاه الشعر — والثانية عكسه (لمن يتحمل).",
    "ما بعد: شبه الألمن (pierre d'alun) + مرهم مهدئ.",
    "اللحية: منشار 0.5-12مم + مقص — وزيت اللحية يومياً + غسل مرتين أسبوعياً."
   ],
   "safety": "السكين: يُعقَّم — والجرح يُعالج فوراً؛ بشرة ملتهبة = تأجيل الحلاقة.",
   "steps": [
    "التحضير",
    "الرغوة",
    "الحلاقة",
    "النهايات",
    "المتابعة"
   ],
   "img": "pipeline/memo_imgs/c3.jpg",
   "real_img": "pipeline/memo_imgs/c3.jpg"
  }
 }
}

END FILE

=================================================================
FILE: pipeline/README-generator.md
=================================================================
# Generator source export

This archive contains the source project for the course-generation pipeline.

- `pipeline/`: working source tree, scripts, JSON subject data, knowledge bases, Mermaid source flows, fonts, and source diagram assets.
- `scripts/`: convenience copies of the top-level Python and shell scripts from `pipeline/`.
- `specs/`: convenience copy of `pipeline/spec_kb/` JSON specs.
- `data_json/`: source inventories and metadata JSONs from `uploads/new_specialty/`.
- `skills/`: generator skill notes and the shared Arabic font library.

Final PDF/DOCX deliverables and runtime caches are intentionally omitted. The runtime API token file `.gemini_token` is also excluded for security.

Main overview: `pipeline/README.md`.

END FILE

=================================================================
FILE: pipeline/README.md
=================================================================
# خط أنابيب توليد المذكرات ومخططات الدروس — دليل التخصص الجديد

هذا المجلد يحتوي كل أدوات التوليد جاهزة لاستقبال **تخصص جديد**.
المخرجات (Word + PDF) تُكتب تلقائياً في مجلدات المواد بجذر مساحة العمل `/home/user/`.

## الحزم المطلوبة (تُثبَّت في كل جلسة جديدة)
```bash
pip3 install pymupdf reportlab arabic-reshaper python-bidi matplotlib pillow python-docx
```

## خطوات العمل عند وصول التخصص الجديد

### 1) استقبال المخططات/البرامج (PDF)
ضع ملفات التخصص في `/home/user/uploads/` ثم استخرج نصوصها:
```bash
python3 -c "
import pymupdf, glob, os
for f in glob.glob('/home/user/uploads/*.pdf'):
    doc = pymupdf.open(f)
    open('/home/user/pipeline/extract_' + os.path.basename(f)[:-4] + '.txt', 'w').write(
        '\n'.join(p.get_text() for p in doc))
    print(os.path.basename(f), len(doc), 'pages')"
```

### 2) بناء ملفات المحتوى
انسخ `content_template.py` إلى ملف جديد لكل مادة (مثال: `content_m9.py`)
املأ لكل درس: العنوان (عربي/فرنسي)، الساعات (th نظري / tph تطبيقي)، الهدف، الوضعية،
المحتوى النظري theory (كتل: h2 عنوان قسم، p فقرة، b نقطة، n خطوة مرقمة، t جدول، note ملاحظة، img صورة)،
أنشطة tp، التقييم evaluation، الخلاصة، الواجب، المصطلحات glossary.

### 3) توليد المخططات (Plans de leçon — النموذج الرسمي M9-1)
- الصيغة: بطاقة درس ثنائية اللغة + جدول سيرورة التكوين (10 أعمدة) + تمارين + رسومات — Landscape ألوان زاهية
- أضف مادة التخصص إلى قائمة SUBJECTS في `run_plans.py`
- المخططات: `python3 run_plans.py CODE` (أو بدون معاملات للكل)
- **قبل ذلك**: ولّد الرسوم البيانية بـ `make_plan_diagrams.py` (أضف رسوم المواد الجديدة بنفس الطريقة)
  وسجّل خريطة الصور LESSON_IMGS في `run_plans.py`

### 4) توليد المذكرات (اختياري — مذكرة بيداغوجية لكل درس)
- أضف المادة إلى `run_all.py` ثم: `python3 run_all.py CODE`
- تُنتج: غلاف + فهرس + مذكرة لكل درس (10 أقسام) — Word + PDF

## الملفات الأساسية
| الملف | الدور |
|---|---|
| `plan_lib.py` | مكتبة عرض مخططات الدرس (DOCX + PDF، خطوط Amiri/Tajawal، ألوان زاهية) |
| `run_plans.py` | مولّد المخططات: يحوّل المحتوى إلى بطاقات + جداول + تمارين + رسومات |
| `make_plan_diagrams.py` | مولّد الرسوم البيانية (matplotlib بألوان زاهية) |
| `memo_lib.py` + `generate_all.py` + `run_all.py` | خط توليد المذكرات البيداغوجية |
| `content_template.py` | قالب بنية محتوى الدرس (انسخه واملأه) |
| `plan_fonts/` | خطوط Amiri + Tajawal للـ PDF |
| `plan_images/` | الرسوم البيانية المولّدة (تُضمَّن في المخرجات) |

## الهوية الثابتة في كل المخرجات
- رأس الصفحة: **الأستاذ : حمزة شعيب** (أعلى يمين) — **صفحة دروسي** (أعلى يسار)
- المؤسسة: INFEP — الشعبة: حسب التخصص — السنة الدراسية: 2026
- اللغة: العربية مع المصطلحات الفرنسية عند الضرورة

END FILE

=================================================================
FILE: pipeline/auto_memos.py
=================================================================
# -*- coding: utf-8 -*-
"""auto_memos.py — per-specialty memo batch:
load inventory -> download sources -> parse -> SUBJECTS -> flows -> memos v3
-> zip (files + fonts + mermaid sources) -> gofile -> link in روابط التحميل -> clean.
Usage: python3 auto_memos.py CODE [--prepare|--build|--all]
  --prepare : download + parse + subjects.json only (for research/KB writing)
  --build   : flows + memos + zip + upload + link + clean (needs subjects.json + spec_kb)
  --all     : both
"""
import os, re, sys, json, time, shutil, subprocess, urllib.request

sys.path.insert(0, "/home/user/pipeline")
from auto_specialty import load_specialty, download, parse_all, build_subjects, WORK

CODE = sys.argv[1]
MODE = sys.argv[2] if len(sys.argv) > 2 else "--all"
PIPE = "/home/user/pipeline"
LINKS = "/home/user/روابط التحميل.md"
SUBJ_F = f"{PIPE}/subjects_{CODE}.json"
SPEC_F = f"{PIPE}/spec_kb/{CODE}.json"
FLOWDIR = f"{PIPE}/memo_imgs/flow_{CODE}"
OUT = f"/home/user/memo_out_{CODE}"
LOG = f"{PIPE}/memo_batch_log.txt"

def log(msg):
    line = f"[{time.strftime('%H:%M:%S')}] [{CODE}] {msg}"
    print(line, flush=True)
    open(LOG, "a", encoding="utf-8").write(line + "\n")

def run(cmd, timeout=1800):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=timeout)
    if r.returncode != 0:
        log(f"CMD FAIL: {cmd}\n{r.stdout[-800:]}\n{r.stderr[-800:]}")
        raise SystemExit(1)
    return r.stdout

def prepare():
    best, name_ar = load_specialty(CODE)
    log(f"specialty: {CODE} {name_ar}")
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK, exist_ok=True)
    ok, total = download(best["tree"], WORK)
    log(f"downloaded {ok}/{total}")
    parsed = parse_all(WORK)
    log(f"parsed {len(parsed['modules'])} modules / {sum(len(m['lessons']) for m in parsed['modules'].values())} lessons / {len(parsed['kafaa'])} kafaat / {len(parsed['failures'])} failures")
    subs = build_subjects(parsed, CODE, name_ar)
    json.dump(subs, open(SUBJ_F, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # spec skeleton if missing
    os.makedirs(f"{PIPE}/spec_kb", exist_ok=True)
    if not os.path.exists(SPEC_F):
        json.dump({"name_ar": name_ar, "dom": {}, "modules": {}, "imgs": {}, "real_imgs": {}},
                  open(SPEC_F, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    log(f"subjects saved: {len(subs)} modules -> {SUBJ_F}")
    shutil.rmtree(WORK, ignore_errors=True)
    return subs

def build():
    subs = json.load(open(SUBJ_F, encoding="utf-8"))
    n_lessons = sum(len(s["lessons"]) for s in subs)
    log(f"build start: {len(subs)} modules / {n_lessons} lessons")
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    # 1) flows
    run(f"python3 {PIPE}/make_flows_gen.py {CODE} {SUBJ_F} {SPEC_F} {FLOWDIR}", timeout=3600)
    log("flows done")
    # 2) memos
    run(f"python3 {PIPE}/make_memos_gen.py {CODE} {SUBJ_F} {SPEC_F} {FLOWDIR}", timeout=1800)
    log("memos built")
    # 3) upload individual files to object storage (B2 or R2)
    import urllib.parse
    archive_key = os.environ.get("ARCHIVE_ACCESS_KEY_ID")
    archive_secret = os.environ.get("ARCHIVE_SECRET_ACCESS_KEY")
    archive_base = (os.environ.get("ARCHIVE_PUBLIC_BASE") or "https://archive.org/download").rstrip("/")
    b2_key_id = os.environ.get("B2_KEY_ID")
    b2_app_key = os.environ.get("B2_APPLICATION_KEY")
    b2_bucket = os.environ.get("B2_BUCKET")
    b2_region = os.environ.get("B2_REGION")
    r2_account = os.environ.get("R2_ACCOUNT_ID")
    r2_key = os.environ.get("R2_ACCESS_KEY_ID")
    r2_secret = os.environ.get("R2_SECRET_ACCESS_KEY")
    r2_bucket = os.environ.get("R2_BUCKET")
    r2_base = (os.environ.get("R2_PUBLIC_BASE") or "").rstrip("/")
    use_archive = all([archive_key, archive_secret])
    use_b2 = all([b2_key_id, b2_app_key, b2_bucket, b2_region])
    use_r2 = all([r2_account, r2_key, r2_secret, r2_bucket])
    if use_archive:
        provider = "archive"
    elif use_b2:
        provider = "b2"
    elif use_r2:
        provider = "r2"
    else:
        raise SystemExit("Missing storage env: set ARCHIVE_ACCESS_KEY_ID/ARCHIVE_SECRET_ACCESS_KEY or B2_* or R2_*")
    files = sorted(f for f in os.listdir(OUT) if f.lower().endswith((".pdf", ".docx")))
    if not files:
        raise SystemExit(f"No PDF/DOCX files found in {OUT}")
    manifest = {"code": CODE, "provider": provider,
                "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "files": []}
    for f in files:
        local = os.path.join(OUT, f)
        key = f"{(CODE.lower() if provider == 'archive' else CODE)}/{f}"
        quoted = urllib.parse.quote(key, safe='/')
        if provider == "archive":
            item = CODE.lower()
            endpoint = f"https://s3.us.archive.org/{item}/{quoted}"
            public_base = archive_base
            sigv4 = "aws:amz:us-east-1:s3"
            user = f"{archive_key}:{archive_secret}"
            auth_args = ["-H", f"authorization: LOW {archive_key}:{archive_secret}",
                         "-H", "x-amz-auto-make-bucket:1",
                         "-H", "x-archive-meta01-collection:opensource",
                         "-H", "x-archive-meta-mediatype:texts",
                         "-H", f"x-archive-meta-title:{CODE} lessons",
                         "-H", "x-archive-interactive-priority:1"]
        elif provider == "b2":
            endpoint = f"https://s3.{b2_region}.backblazeb2.com/{b2_bucket}/{quoted}"
            public_base = (os.environ.get("B2_PUBLIC_BASE") or f"https://{b2_bucket}.s3.{b2_region}.backblazeb2.com").rstrip("/")
            sigv4 = f"aws:amz:{b2_region}:s3"
            user = f"{b2_key_id}:{b2_app_key}"
        else:
            endpoint = f"https://{r2_account}.r2.cloudflarestorage.com/{r2_bucket}/{quoted}"
            public_base = r2_base
            sigv4 = "aws:amz:auto:s3"
            user = f"{r2_key}:{r2_secret}"
        if provider == "archive":
            cmd = ["curl", "-sS", "-L", "--location-trusted", "-X", "PUT",
                   *auth_args, "-T", local, "-H", "Content-Type: application/octet-stream",
                   "-w", "\\n%{http_code}", endpoint]
        else:
            cmd = ["curl", "-sS", "-X", "PUT", "--aws-sigv4", sigv4,
                   "--user", user,
                   "-T", local, "-H", "Content-Type: application/octet-stream",
                   "-w", "\\n%{http_code}", endpoint]
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
        status = r.stdout.strip().splitlines()[-1] if r.stdout.strip() else ""
        if r.returncode != 0 or status not in ("200", "201"):
            log(f"{provider} upload failed for {f}: rc={r.returncode} status={status} stderr={r.stderr[-500:]}")
            raise SystemExit(1)
        public_url = f"{public_base}/{quoted}"
        manifest["files"].append({"name": f, "url": public_url})
        log(f"uploaded {f} -> {public_url}")
    manifest_path = os.environ.get("MANIFEST_PATH", f"/home/user/manifest_{CODE}.json")
    json.dump(manifest, open(manifest_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    log(f"manifest: {manifest_path} ({len(files)} files)")
    # 4) keep zip for archival (optional)
    zst = f"/home/user/zipstage_{CODE}"
    shutil.rmtree(zst, ignore_errors=True)
    os.makedirs(f"{zst}/خطوط", exist_ok=True)
    os.makedirs(f"{zst}/موارد التوليد/flowcharts", exist_ok=True)
    for f in os.listdir(OUT):
        shutil.copy(os.path.join(OUT, f), zst)
    for f in ["IBMPlexSansArabic-Regular.ttf", "IBMPlexSansArabic-Bold.ttf", "IBMPlexSansArabic-SemiBold.ttf"]:
        if os.path.exists(f"{PIPE}/fonts2/{f}"):
            shutil.copy(f"{PIPE}/fonts2/{f}", f"{zst}/خطوط/")
    open(f"{zst}/خطوط/اقرأني.txt", "w", encoding="utf-8").write(
        "ثبّت هذه الخطوط على حاسوبك (زر يمين > Install) لعرض الملفات بنفس الخط الاحترافي IBM Plex Sans Arabic.\n")
    mmd_src = os.path.join(FLOWDIR, "mmd")
    if os.path.isdir(mmd_src):
        for f in os.listdir(mmd_src):
            if f.endswith(".mmd") and "_RL" not in f and "warmup" not in f:
                shutil.copy(os.path.join(mmd_src, f), f"{zst}/موارد التوليد/flowcharts/")
    zip_path = f"/home/user/{CODE}_memos.zip"
    if os.path.exists(zip_path):
        os.remove(zip_path)
    subprocess.run(f'cd "{zst}" && zip -q -r "{zip_path}" .', shell=True, check=True)
    log(f"zip: {os.path.getsize(zip_path)/1e6:.1f} MB (archival)")
    # 5) clean
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.rmtree(zst, ignore_errors=True)
    os.remove(zip_path)
    log("DONE — workspace cleaned")

if MODE in ("--prepare", "--all"):
    prepare()
if MODE in ("--build", "--all"):
    build()

END FILE

=================================================================
FILE: pipeline/auto_specialty.py
=================================================================
# -*- coding: utf-8 -*-
"""End-to-end batch pipeline per specialty:
download sources -> parse -> build SUBJECTS -> generate M9-1 plans (Word+PDF)
-> zip -> gofile upload -> record link in روابط التحميل.md -> clean workspace.
Usage: python3 auto_specialty.py CODE [CODE...] | --all | --next N
"""
import os, re, sys, json, time, shutil, unicodedata, subprocess, urllib.request
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, "/home/user/pipeline")
import signal

class TimeoutErr(Exception):
    pass

def _alarm(sig, frm):
    raise TimeoutErr()

def with_timeout(fn, sec):
    signal.signal(signal.SIGALRM, _alarm)
    signal.alarm(sec)
    try:
        return fn()
    finally:
        signal.alarm(0)

import pymupdf

INVENTORY = "/home/user/uploads/new_specialty/inventory_full.json"
LINKS = "/home/user/روابط التحميل.md"
WORK = "/home/user/uploads/new_specialty/work"
QUEUE = "/home/user/pipeline/queue.txt"

# ================================================================= inventory
def load_specialty(code):
    data = json.load(open(INVENTORY, encoding="utf-8"))
    cands = [s for s in data if s["name"].split()[0] == code]
    if not cands:
        raise RuntimeError(f"{code}: not in inventory")
    def score(s):
        n = 1 if " " in s["name"] else 0   # prefer named entries
        for sub in s["tree"]:
            if sub["name"].startswith("دروس-PDF") and sub.get("children"):
                n += 10
            if sub["name"].startswith("الكفاءات"):
                n += len(sub.get("children", []))
        return n
    best = max(cands, key=score)
    name_ar = best["name"].split(None, 1)[1] if " " in best["name"] else ""
    if not name_ar or name_ar == code:
        try:
            nm = json.load(open("/home/user/pipeline/name_map.json", encoding="utf-8"))
            name_ar = nm.get(code) or name_ar or code
        except Exception:
            name_ar = name_ar or code
    return best, name_ar

def walk_files(node, path=""):
    for c in node.get("children", []):
        p = f"{path}/{c['name']}"
        if c["type"] == "file":
            yield p, c["id"]
        else:
            yield from walk_files(c, p)

# ================================================================= download
def download(tree, dest):
    files = [(p, i) for p, i in walk_files({"children": tree})
             if p.startswith("/الكفاءات") or p.startswith("/دروس-PDF")]
    def dl(f):
        rel, fid = f
        d = os.path.join(dest, rel.lstrip("/"))
        os.makedirs(os.path.dirname(d), exist_ok=True)
        if os.path.exists(d) and os.path.getsize(d) > 800:
            return 1
        url = f"https://drive.usercontent.google.com/download?id={fid}&export=download"
        for a in range(3):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=90) as r, open(d, "wb") as o:
                    o.write(r.read())
                if os.path.getsize(d) > 400:
                    return 1
            except Exception:
                time.sleep(1 + a)
        return 0
    ok = 0
    with ThreadPoolExecutor(max_workers=10) as ex:
        for r in ex.map(dl, files):
            ok += r
    return ok, len(files)

# ================================================================= parse
def nfkc(s): return unicodedata.normalize("NFKC", s or "")

def plausible(v): return 0.2 <= v <= 2.6

def parse_dur(txt):
    txt = txt.replace(" ", "")
    m = re.search(r'(\d+)سا(\d+)', txt)
    if m:
        a, b = int(m.group(1)), int(m.group(2))
        v = a + b / 60
        if plausible(v): return v
        v2 = b + a / 60
        if plausible(v2): return v2
        return 0
    m = re.search(r'(\d+(?:\.\d+)?)سا', txt)
    if m: return float(m.group(1))
    m = re.search(r'سا(\d+(?:\.\d+)?)', txt)
    if m: return float(m.group(1))
    m = re.search(r'(\d+)د', txt)
    if m: return int(m.group(1)) / 60
    m = re.search(r'د(\d+)', txt)
    if m: return int(m.group(1)) / 60
    return 0

def row_duration(row_raw):
    for m in re.finditer(r'(\d+)سا(\d+)|(\d+)سا|سا(\d+)|(\d+)د|د(\d+)', row_raw):
        tok = m.group(0)
        v = parse_dur(tok)
        if plausible(v):
            return v
        m2 = re.match(r'(\d+)سا(\d+)$', tok)
        if m2:
            v2 = int(m2.group(2)) + int(m2.group(1)) / 60
            if plausible(v2):
                return v2
    return 0

def extract_grid(page):
    tf = page.find_tables()
    if not tf.tables:
        return None
    t = tf.tables[0]
    tb = t.bbox
    rects = list(t.cells)
    words = [w for w in page.get_text("words")
             if tb[0]-4 <= (w[0]+w[2])/2 <= tb[2]+4 and tb[1]-4 <= (w[1]+w[3])/2 <= tb[3]+4]
    ys = sorted({round((r[1]+r[3])/2) for r in rects})
    assign = {i: [] for i in range(len(rects))}
    for w in words:
        cx, cy = (w[0]+w[2])/2, (w[1]+w[3])/2
        b = min(range(len(ys)), key=lambda i: abs(ys[i]-cy))
        cands = [i for i, r in enumerate(rects) if abs(round((r[1]+r[3])/2) - ys[b]) <= 8]
        best, bd = None, 1e9
        for i in cands:
            x0, y0, x1, y1 = rects[i]
            if x0-3 <= cx <= x1+3:
                best = i; break
            d = min(abs(cx-x0), abs(cx-x1))
            if d < bd: bd, best = d, i
        if best is not None:
            assign[best].append(w)
    def cell_words(i):
        ws = sorted(assign[i], key=lambda w: (round((w[1]+w[3])/2), -w[2]))
        lines, last_y = [[]], None
        for w in ws:
            y = round((w[1]+w[3])/2)
            if last_y is not None and y != last_y:
                lines.append([])
            lines[-1].append(nfkc(w[4]))
            last_y = y
        lines = [" ".join(l) for l in lines if l]
        if len(lines) > 1 and all(re.search(r'[\u0600-\u06FF]', l) for l in lines):
            lines = lines[::-1]
        return "\n".join(lines).strip()
    items = sorted(range(len(rects)), key=lambda i: (round((rects[i][1]+rects[i][3])/2), -rects[i][2]))
    rows, cur, y0 = [], [], None
    for i in items:
        y = round((rects[i][1]+rects[i][3])/2)
        if y0 is None or abs(y-y0) <= 8:
            cur.append(i)
        else:
            rows.append(cur); cur = [i]
        y0 = y
    if cur:
        rows.append(cur)
    grid = []
    for band in rows:
        band.sort(key=lambda i: -rects[i][2])
        grid.append([cell_words(i) for i in band])
    return grid

PHASE_NAMES = ["الانطلاق — وضعية مشكلة", "البناء — نظري/عملي", "التطبيق الموجّه",
               "الإنتاج المستقل والتقييم", "الإنهاء"]

def field(text, label_re, value_first=False):
    m = re.search(label_re + r'[^:\n]{0,80}:\s*([^\n]+)', text)
    if m: return m.group(1).strip()
    if value_first:
        m = re.search(r'([^\n]{2,70}?)\s*[:：]?\s*' + label_re, text)
        if m: return m.group(1).strip()
    return ""

def parse_lesson(pdf_path):
    doc = pymupdf.open(pdf_path)
    page = doc[0]
    text = nfkc(page.get_text())
    d = {}
    d["title"] = field(text, r'الغرض\s*\S{0,10}')
    d["tools"] = field(text, r'المواد\s*والأجهزة')
    d["space"] = field(text, r'فضاء\s*التدريس')
    d["kafaa_type"] = field(text, r'نوع\s*الكفاءة')
    d["kafaa"] = field(text, r'الكفاءة\s*المستهدفة')
    d["proc"] = field(text, r'الإجراء')
    m = re.search(r'(\d+)\s*ساعة\s*[:：]?\s*(?:—\s*)?مدة\s*الدرس', text) or \
        re.search(r'مدة\s*الدرس[^:\n]{0,30}:\s*(\d+)\s*ساعة', text)
    d["lesson_h"] = int(m.group(1)) if m else 4
    try:
        grid = with_timeout(lambda: extract_grid(page), 60)
    except Exception:
        grid = None
    phases = []
    if grid:
        data_rows = [r for r in grid[1:] if len(r) >= 8]
        for i, r in enumerate(data_rows[:5]):
            merged = r[3] + " " + (r[4] if len(r) > 4 else "")
            dur = row_duration(merged) or row_duration(" ".join(r))
            if not dur:
                prof = [0.5, 1.5, 1.0, 0.75, 0.25]
                lh = d.get("lesson_h") or 4
                dur = round(prof[i] * lh / 4, 2) if i < 5 else 0.5
            phases.append({
                "name": PHASE_NAMES[i] if i < 5 else f"مرحلة {i+1}",
                "dur": dur,
                "content_raw": r[3] if len(r) > 3 else "",
                "links": r[2] if len(r) > 2 else "",
                "ev_do": r[5] if len(r) > 5 else "",
                "ev_stu": r[6] if len(r) > 6 else "",
                "eval": r[7] if len(r) > 7 else "",
            })
    d["phases"] = phases
    return d

def parse_kafaa(pdf_path):
    doc = pymupdf.open(pdf_path)
    text = nfkc("".join(p.get_text() for p in doc))
    out = {"file": os.path.basename(pdf_path)}
    m = re.search(r'ÉNONCÉ DE LA COMPÉTENCE[^:]*:\s*(.+?)(?:\n\s*El[ée]ments|Conditions|Code\s*:|·|\uf0b7|Rem)',
                  text.replace('\uf0b7', '·'), re.I | re.S)
    out["competency_fr"] = re.sub(r'\s+', ' ', m.group(1)).strip() if m else ""
    m = re.search(r'Code\s*:\s*((?:MQ|MC)\s*\d+)', text, re.I)
    out["code"] = re.sub(r'\s+', '', m.group(1)) if m else ""
    m = re.search(r'Code\s*:\s*(?:MQ|MC)\s*\d+\s*Dur[ée]e\s*:\s*(\d+)', text, re.I) or \
        re.search(r'Dur[ée]e\s*:\s*(\d+)', text, re.I)
    out["hours"] = int(m.group(1)) if m else 0
    m = re.search(r'Module\s*:\s*(.+)', text)
    name = m.group(1).strip() if m else ""
    name = re.split(r'\s*Code\s*:', name)[0].strip()
    out["name_fr"] = name[:80]
    m = re.search(r'El[ée]ments de la comp[ée]tence\s*:?\s*(.+?)(?:Conditions|Crit|$)', text, re.I | re.S)
    els = []
    if m:
        els = [x.strip(" .;-•") for x in re.split(r'\n|•|- ', m.group(1)) if len(x.strip()) > 8]
    out["elements"] = els[:10]
    return out

def parse_all(base):
    result = {"modules": {}, "kafaa": {}, "failures": []}
    for sub in os.listdir(base):
        if sub.startswith("الكفاءات"):
            d0 = os.path.join(base, sub)
            for fn in sorted(os.listdir(d0)):
                if not fn.endswith(".pdf"):
                    continue
                try:
                    k = with_timeout(lambda: parse_kafaa(os.path.join(d0, fn)), 90)
                    k["kind"] = "MQ" if "مهنية" in sub else "MC"
                    result["kafaa"][fn] = k
                except Exception as e:
                    result["failures"].append(f"kafaa {fn}: {e}")
    less = None
    for sub in os.listdir(base):
        if sub.startswith("دروس-PDF"):
            less = os.path.join(base, sub)
    if not less:
        raise RuntimeError("no دروس-PDF folder")
    mods = [m for m in sorted(os.listdir(less))
            if m[:2] in ("MC", "MQ") and os.path.isdir(os.path.join(less, m))]
    for mdir in mods:
        code = mdir.split("-")[0]
        name_ar = mdir.split("-", 1)[1].replace("-", " ")
        mdir_path = os.path.join(less, mdir)
        lessons = []
        pdfs = sorted(f for f in os.listdir(mdir_path) if f.endswith(".pdf"))
        for fn in pdfs:
            try:
                d = with_timeout(lambda: parse_lesson(os.path.join(mdir_path, fn)), 120)
                mnum = re.match(r'(\d+)', fn)
                d["num"] = int(mnum.group(1)) if mnum else len(lessons) + 1
                d["src_file"] = fn
                lessons.append(d)
            except Exception as e:
                result["failures"].append(f"lesson {mdir}/{fn}: {e}")
        lessons.sort(key=lambda x: x["num"])
        if not lessons:
            continue
        result["modules"].setdefault(code, {"name_ar": name_ar, "lessons": []})
        result["modules"][code]["lessons"].extend(lessons)
    return result

# ================================================================= content
def purify(s):
    s = unicodedata.normalize("NFKC", str(s or ""))
    s = "".join(ch for ch in s if unicodedata.category(ch) not in ("Cf", "Co", "Cs", "Cc") or ch == "\n")
    s = re.sub(r'^[\s\u2022\u00b7\u2023\u2043\uf0b7\*\-–—]+', '', s)
    return s.strip()

def short(t, n=52):
    t = re.sub(r'\s+', ' ', t or '').strip()
    return t[:n] + ('…' if len(t) > n else '')

def build_subjects(parsed, code, name_ar):
    KAF = {v["code"]: v for v in parsed["kafaa"].values() if v.get("code")}
    # link kafaat without code by filename
    for fn, v in parsed["kafaa"].items():
        if not v.get("code"):
            for mc, mod in parsed["modules"].items():
                nf = re.sub(r'[\sـ]+', '', fn.replace(".pdf", ""))
                nm = re.sub(r'[\sـ]+', '', mod["name_ar"])
                if nf and (nf in nm or nm in nf):
                    v["code"] = mc
    KAF = {v["code"]: v for v in parsed["kafaa"].values() if v.get("code")}
    SUBJECTS = []
    for mc in sorted(parsed["modules"], key=lambda c: (c[:2], int(re.sub(r'\D', '', c) or 0))):
        m = parsed["modules"][mc]
        k = KAF.get(mc, {})
        els = [purify(e) for e in (k.get("elements") or [])]
        name_fr = purify(k.get("name_fr")) or m["name_ar"]
        competency_fr = purify(k.get("competency_fr")) or name_fr
        kind = "Qualifiant (MQ)" if mc.startswith("MQ") else "Complémentaire (MC)"
        lessons = []
        n_les = len(m["lessons"])
        for l in m["lessons"]:
            n = l["num"]
            lh = l.get("lesson_h") or 4
            tph = 2 if lh >= 4 else 0
            th = lh - tph
            title = purify(l.get("title") or f"الدرس {n}").rstrip('.,،')
            title_fr = purify(els[(n - 1) % len(els)]) if els else f"Leçon {n} — {name_fr}"
            obj = f"في نهاية الحصة يكون المتربص قادرا على {title} وفق المنهجية المهنية ومعايير الجودة."
            space = purify(l.get("space")) or "الورشة"
            tools = purify(l.get("tools")) or "الوسائل التقنية حسب طبيعة الدرس"
            situation = (f"في {space}: وضعية مهنية مرتبطة بـ«{short(title, 40)}» — "
                         f"يعرضها المكوّن أمام المتربصين ويستثير مكتسباتهم القبلية.")
            theory = [
                ("h2", f"1. المفاهيم الأساسية — {short(title, 40)}"), ("p", obj),
                ("h2", "2. منهجية الإنجاز والمراحل"),
                ("b", "تحديد العناصر والوسائل التقنية اللازمة للإنجاز."),
                ("b", "اتباع تسلسل العمل المهني واحترام إجراءات السلامة."),
                ("h2", "3. معايير الجودة والسلامة"),
                ("b", "مطابقة الإنتاج لمواصفات الجودة المطلوبة مهنيًا."),
                ("note", "السلامة المهنية شرط أساسي في كل مراحل الإنجاز."),
            ]
            tp = [
                ("h2", f"النشاط التطبيقي (TP) — {short(title, 40)}"),
                ("n", "التحضير للمواد والأجهزة وتنظيم مكان العمل."),
                ("n", "تنفيذ النشاط عمليا تحت إشراف المكوّن مع احترام خطوات الإنجاز."),
                ("n", "مراقبة النتائج وتصحيح الأخطاء وتوثيق الإنتاج."),
            ]
            evaluation = [
                ("h2", f"التقييم التكويني — {short(title, 40)}"),
                ("p", "يُقيَّم المتربص وفق المعايير الآتية:"),
                ("t", ["المعيار", "ممتاز", "مقبول", "يحتاج دعمًا"],
                 [["الإنجاز", "دقيق وكامل", "أخطاء جزئية", "غير مطابق"],
                  ["السلامة", "يحترم كل القواعد", "احترام جزئي", "لا يحترم"],
                  ["التنظيم", "منظم ومرتب", "تنظيم مقبول", "فوضوي"]]),
            ]
            gl = [["الوثائق التقنية", "Documentation technique"],
                  ["معايير الأداء", "Critères de performance"],
                  ["بطاقة الملاحظة", "Fiche d'observation"],
                  ["السلامة المهنية", "Sécurité au travail"]]
            if els:
                gl.append([short(title, 26), short(els[(n - 1) % len(els)], 38)])
            lessons.append({
                "num": n, "th": th, "tph": tph, "type": "Cours+TP",
                "title_fr": short(title_fr, 70), "title_ar": title,
                "objective": obj, "situation": situation, "tools": tools,
                "theory": theory, "tp": tp, "evaluation": evaluation,
                "summary": f"تناول الدرس «{short(title, 40)}» المفاهيم والمنهجية ومعايير الجودة والسلامة.",
                "homework": "إتمام الواجب النظري وتحضير الدرس الموالي.",
                "glossary": gl,
                "_phases": l.get("phases") or [],
                "_space": space,
            })
        competency_ar = purify(m["lessons"][0].get("kafaa") or
                     f"يُتقن المتربص مهارات {m['name_ar']} وفق المقاربة بالكفاءة.")
        total_h = k.get("hours") or sum((ll.get("lesson_h") or 4) for ll in m["lessons"])
        SUBJECTS.append({
            "code": mc,
            "file": f"{code} {name_ar}/{mc} {m['name_ar']}",
            "name_fr": short(name_fr, 70),
            "name_ar": m["name_ar"],
            "cat": kind,
            "competency": competency_ar,
            "competency_fr": short(competency_fr, 90),
            "total_h": total_h,
            "lessons": lessons,
        })
    return SUBJECTS

# ================================================================= diagrams
def make_diagrams(outdir, subjects):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Rectangle
    from matplotlib import font_manager
    import arabic_reshaper
    FP = font_manager.FontProperties(fname="/home/user/pipeline/plan_fonts/Amiri-Bold.ttf")
    BLUE, ORANGE, GREEN, PURPLE, RED, YELLOW = "#2E86DE", "#F97C2B", "#27AE60", "#7B5EA7", "#E8475F", "#FFE066"
    def ar(t):
        return "\n".join(arabic_reshaper.reshape(line) for line in str(t).split("\n"))
    def fig_new(title_ar, title_fr):
        fig, ax = plt.subplots(figsize=(7.2, 4.2), dpi=140)
        ax.set_xlim(0, 10); ax.set_ylim(0, 6.2); ax.axis("off")
        ax.add_patch(Rectangle((0, 5.45), 10, 0.75, color=BLUE, zorder=0))
        ax.text(9.7, 5.82, ar(title_ar), ha="right", va="center", fontsize=12, color="white", fontproperties=FP)
        ax.text(0.3, 5.82, title_fr, ha="left", va="center", fontsize=9, color=YELLOW, style="italic")
        return fig, ax
    def box(ax, x, y, w, h, label, color, fs=9):
        ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.12", fc=color, ec="#333", lw=1.2, alpha=0.92))
        ax.text(x + w/2, y + h/2, ar(label), ha="center", va="center", fontsize=fs, color="white", fontproperties=FP)
    imgs = {}
    for subj in subjects:
        mc = subj["code"]
        # fig 1: workflow with module name
        fig, ax = fig_new(f"مراحل الإنجاز — {subj['name_ar'][:26]}", f"Processus — {mc}")
        steps = ["التحضير", "الإنجاز", "المراقبة", "التصحيح", "التقييم"]
        cols = [GREEN, BLUE, ORANGE, RED, PURPLE]
        x = 0.35
        for s, c in zip(steps, cols):
            box(ax, x, 2.6, 1.65, 1.25, s, c, fs=9)
            if x < 8:
                ax.add_patch(FancyArrowPatch((x + 1.72, 3.2), (x + 2.05, 3.2), arrowstyle="-|>", mutation_scale=13, lw=1.6, color="#333"))
            x += 2.0
        p1 = os.path.join(outdir, f"gen_{mc}_wf.png")
        fig.savefig(p1, bbox_inches="tight", facecolor="white"); plt.close(fig)
        # fig 2: quality & safety with module name
        fig, ax = fig_new(f"معايير الجودة والسلامة — {subj['name_ar'][:22]}", f"Qualité / Sécurité — {mc}")
        box(ax, 0.6, 3.4, 2.7, 1.3, "معايير الجودة", GREEN)
        box(ax, 3.8, 3.4, 2.7, 1.3, "السلامة المهنية", RED)
        box(ax, 7.0, 3.4, 2.5, 1.3, "احترام المنهجية", BLUE)
        box(ax, 2.2, 0.9, 2.7, 1.3, "التنظيم والترتيب", ORANGE)
        box(ax, 5.4, 0.9, 2.7, 1.3, "تقييم الأداء", PURPLE)
        p2 = os.path.join(outdir, f"gen_{mc}_ql.png")
        fig.savefig(p2, bbox_inches="tight", facecolor="white"); plt.close(fig)
        imgs[mc] = {"wf": p1, "ql": p2}
    return imgs

# ================================================================= render
def fmt_dur(v):
    if not v: return "—"
    h = int(v); mf = round((v - h) * 60)
    if h and mf: return f"{h} سا {mf} د"
    if h: return f"{h} سا"
    return f"{mf} د"

def generate(subjects, outdir, imgs):
    import run_plans
    from plan_lib import LIGHT_YELLOW, LIGHT_BLUE, LIGHT_GREEN, LIGHT_ORANGE
    BGS5 = [LIGHT_YELLOW, LIGHT_BLUE, LIGHT_GREEN, LIGHT_ORANGE, "#EFE7F6"]
    def make_rows_src(l, liens):
        rows, bgs = [], []
        phs = l.get("_phases") or []
        title = l["title_ar"]
        space = l.get("_space") or "الورشة"
        tools = str(l.get("tools") or "الوسائل التقنية")[:34]
        goals = [
            "أن يستقبل الوضعية المشكلة ويربطها بمكتسباته القبلية.",
            f"أن يشرح مضمون «{title[:40]}» ويوظّفه في وضعيات مهنية.",
            "أن ينجز التطبيق الموجّه بدقة واحترام منهجية العمل.",
            "أن ينتج إنتاجًا مستقلًا وفق معايير الأداء ويقيّم ذاته.",
            "أن يلخّص المكتسبات ويؤدي الواجب المنزلي.",
        ]
        contents = [
            f"• الوضعية المشكلة: {title[:45]}\n• استحضار المكتسبات القبلية",
            f"• {title[:48]}\n• المفاهيم والخطوات الأساسية\n• معايير الجودة والسلامة",
            f"• التطبيق الموجّه: {title[:42]}\n• إنجاز النشاط خطوة بخطوة",
            f"• الإنتاج المستقل وفق بطاقة الأداء\n• {title[:42]}",
            "• الخلاصة ومناقشة الأخطاء الشائعة\n• الواجب المنزلي",
        ]
        evals = ["أسئلة شفهية وملاحظة", "ملاحظة ومطابقة للمعيار", "شبكة ملاحظة مرحلية",
                 "مطابقة المنتج للمواصفات", "تقييم ختامي"]
        for i in range(5):
            ph = phs[i] if i < len(phs) else {}
            do = " ".join((ph.get("ev_do") or "").split("\n")) or "يعرض المحتوى ويوجّه النقاش."
            stu = " ".join((ph.get("ev_stu") or "").split("\n")) or "ينجز المطلوب تحت الإشراف."
            rows.append([
                str(i + 1), goals[i], liens, contents[i],
                fmt_dur(ph.get("dur")),
                f"المكوّن: {do}\nالمتّكوّن: {stu}",
                tools, "01", space, ph.get("eval") or evals[i],
            ])
            bgs.append(BGS5[i])
        return rows, bgs
    LESSON_IMGS = {}
    for subj in subjects:
        mc = subj["code"]
        im = imgs.get(mc, {})
        LESSON_IMGS[mc] = {l["num"]: [x for x in [im.get("wf"), im.get("ql")] if x] for l in subj["lessons"]}
    run_plans.make_rows = make_rows_src
    run_plans.LESSON_IMGS = LESSON_IMGS
    made = []
    for subj in subjects:
        name = f"{subj['code']} {subj['name_ar']} - مخططات الدروس"
        docx_path = os.path.join(outdir, name + ".docx")
        pdf_path = os.path.join(outdir, name + ".pdf")
        run_plans.build_docx(subj, docx_path)
        run_plans.build_pdf(subj, pdf_path)
        made += [docx_path, pdf_path]
    return made

# ================================================================= upload/record/clean
def gofile_upload(zip_path):
    last = ""
    for attempt in range(3):
        try:
            r = subprocess.run(["curl", "-s", "https://api.gofile.io/servers"], capture_output=True, text=True, timeout=60)
            srv = json.loads(r.stdout)["data"]["servers"][0]["name"]
            r = subprocess.run(["curl", "-s", "-m", "600", "-F", f"file=@{zip_path}",
                                f"https://{srv}.gofile.io/contents/uploadfile"], capture_output=True, text=True, timeout=660)
            j = json.loads(r.stdout)
            if j.get("status") == "ok":
                return j["data"]["downloadPage"], j["data"]["size"]
            last = r.stdout[:200]
        except Exception as e:
            last = str(e)[:200]
        time.sleep(10 * (attempt + 1))
    raise RuntimeError(f"gofile upload failed after 3 attempts: {last}")

def record_link(code, name_ar, n_modules, n_lessons, n_files, size, link):
    row = f"| 0 | **{code} {name_ar}** | مخططات الدروس | {n_modules} وحدة / {n_lessons} درسًا | {n_files} ملفًا | {size/1e6:.1f} MB | [⬇️ تحميل]({link}) |"
    txt = open(LINKS, encoding="utf-8").read()
    lines = txt.split("\n")
    last = max((i for i, ln in enumerate(lines) if "⬇️" in ln), default=None)
    if last is not None:
        lines.insert(last + 1, row)
    else:
        for i, ln in enumerate(lines):
            if ln.startswith("---") and i > 5:
                lines.insert(i, row); break
        else:
            lines.append(row)
    open(LINKS, "w", encoding="utf-8").write("\n".join(lines))
    return row

def renumber_links():
    txt = open(LINKS, encoding="utf-8").read()
    n = 0
    out = []
    for ln in txt.split("\n"):
        if "⬇️" in ln and ln.startswith("|"):
            n += 1
            ln = re.sub(r'^\|\s*\d+\s*\|', f'| {n} |', ln)
        out.append(ln)
    open(LINKS, "w", encoding="utf-8").write("\n".join(out))

# ================================================================= main
def process(code):
    t0 = time.time()
    print(f"===== START {code}", flush=True)
    sp, name_ar = load_specialty(code)
    base = os.path.join(WORK, code)
    os.makedirs(base, exist_ok=True)
    ok, total = download(sp["tree"], base)
    print(f"[{code}] downloaded {ok}/{total}", flush=True)
    parsed = parse_all(base)
    n_mod = len(parsed["modules"])
    n_les = sum(len(m["lessons"]) for m in parsed["modules"].values())
    print(f"[{code}] parsed {n_mod} modules / {n_les} lessons / {len(parsed['kafaa'])} kafaat / {len(parsed['failures'])} failures", flush=True)
    subjects = build_subjects(parsed, code, name_ar)
    outdir = os.path.join(base, "out")
    os.makedirs(outdir, exist_ok=True)
    imgs = make_diagrams(outdir, subjects)
    made = generate(subjects, outdir, imgs)
    print(f"[{code}] generated {len(made)} files", flush=True)
    zip_path = os.path.join(WORK, f"{code} {name_ar} - مخططات الدروس.zip")
    with __import__("zipfile").ZipFile(zip_path, "w", __import__("zipfile").ZIP_DEFLATED) as z:
        for f in made:
            z.write(f, os.path.basename(f))
    link, size = gofile_upload(zip_path)
    print(f"[{code}] LINK: {link}", flush=True)
    record_link(code, name_ar, n_mod, n_les, len(made), size, link)
    renumber_links()
    shutil.rmtree(base, ignore_errors=True)
    os.remove(zip_path)
    print(f"[{code}] DONE in {time.time()-t0:.0f}s — link recorded, workspace cleaned", flush=True)
    return link

def done_codes():
    if not os.path.exists(LINKS):
        return set()
    txt = open(LINKS, encoding="utf-8").read()
    return set(re.findall(r'\*\*([A-Z]+\d+[A-Z]?) ', txt))

if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--all":
        queue = [c.strip() for c in open(QUEUE) if c.strip()]
        queue = [c for c in queue if c not in done_codes()]
    elif args and args[0] == "--next":
        n = int(args[1]) if len(args) > 1 else 1
        queue = [c.strip() for c in open(QUEUE) if c.strip()]
        queue = [c for c in queue if c not in done_codes()][:n]
    else:
        queue = args
    for code in queue:
        try:
            process(code)
        except Exception as e:
            print(f"[{code}] ERROR: {e}", flush=True)
            import traceback; traceback.print_exc()
    print("BATCH END", flush=True)

END FILE

=================================================================
FILE: pipeline/content_template.py
=================================================================
# -*- coding: utf-8 -*-
"""قالب بنية محتوى الدروس — للتخصص الجديد.
انسخ هذا الملف إلى content_<code>.py واملأ البيانات.
كل مادة = قاموس SUBJECT؛ كل درس = قاموس lesson.
أنواع الكتل في theory/tp/evaluation:
    ("h2", "عنوان قسم")            — عنوان قسم (يبدأ قسماً في جدول المراحل)
    ("p",  "فقرة")                  — فقرة شرح
    ("b",  "نقطة")                  — نقطة / قائمة
    ("n",  "خطوة مرقمة")           — خطوة تسلسلية
    ("t",  ["عمود", ...], [[..]])   — جدول: صفوف
    ("note", "ملاحظة")              — ملاحظة (صندوق أصفر)
    ("img", "اسم_الصورة.png", "التعليق") — صورة من pipeline/plan_images
"""

SUBJECT_EXAMPLE = {
 "code": "M9",                          # رمز المقياس
 "file": "M9 Technologie des materiaux", # اسم المجلد والملفات الناتجة
 "name_fr": "Technologie des matériaux",
 "name_ar": "تكنولوجيا المواد",
 "cat": "Qualifiant (MQ)",              # أو Complémentaire (MC)
 "competency": "يُطبّق المتربص مفاهيم تكنولوجيا المواد.",
 "competency_fr": "Appliquer les notions de technologie des matériaux",
 "total_h": 50,                         # المدة الكلية للمقياس
 "lessons": [
  {
   "num": 1,
   "th": 4,                             # ساعات نظري
   "tph": 4,                            # ساعات تطبيقي (0 للحصص النظرية)
   "type": "Cours+TP",                  # Cours / Cours+TP / Cours+TD / Cours+TP+Eval / Evaluation
   "title_fr": "Généralités sur les matériaux",
   "title_ar": "عموميات حول المواد",
   "objective": "في نهاية الحصة يكون المتربص قادراً على تحديد تصنيفات المواد وفق المعايير المهنية.",
   "situation": "وضعية مهنية من بيئة العمل في سطرين أو ثلاثة — تُطرح في مرحلة الانطلاق.",
   "tools": "السبورة، نماذج، ملحقات",   # الوسائل البيداغوجية
   "theory": [
     ("h2", "1. تعريف المواد (Matériaux)"),
     ("p", "فقرة الشرح الأولى..."),
     ("t", ["النوع", "المثال"], [["معدني", "حديد"], ["غير معدني", "بلاستيك"]]),
     ("h2", "2. التصنيفات"),
     ("b", "نقطة أولى..."),
     ("note", "ملاحظة مهمة للحفظ..."),
   ],
   "tp": [
     ("h2", "النشاط التطبيقي (TP) — 4 ساعات"),
     ("n", "نشاط عملي أول على النماذج/العتاد..."),
     ("n", "نشاط عملي ثانٍ..."),
   ],
   "evaluation": [
     ("h2", "التقييم: تصنيف المواد (Évaluation formative)"),
     ("p", "يُقيَّم المتربص وفق المعايير التالية:"),
     ("t", ["المعيار", "ممتاز", "مقبول", "يحتاج دعم"],
          [["التصنيف", "دقيق وكامل", "أخطاء جزئية", "خاطئ"]]),
   ],
   "summary": "جملة أو جملتان تلخّصان مكتسبات الدرس.",
   "homework": "الواجب المنزلي في سطر.",
   "glossary": [["مادة", "Matériau"], ["سبيكة", "Alliage"]],
  },
  # ... بقية الدروس
 ],
}

# ملاحظات:
# 1) خريطة صور الدروس LESSON_IMGS في run_plans.py: أضف {code: {num: ['img1.png']}}
# 2) رسوم جديدة: أضف دوال رسم في make_plan_diagrams.py ثم شغّله
# 3) التوليد: python3 run_plans.py M9   (المخططات)   /   python3 run_all.py M9   (المذكرات)

END FILE

=================================================================
FILE: pipeline/generate_all.py
=================================================================
# -*- coding: utf-8 -*-
"""Universal builder: one combined memo file per subject (DOCX + PDF), named after the subject.
Same settings as MC1 + page header (teacher top-right, brand top-left) + Arabic alignment fixes.
Lesson dict keys (compact format): num, title_fr, title_ar, th, tph (hours), type,
objective, situation, tools, theory, tp (blocks), evaluation (blocks), summary, homework, glossary.
Legacy format (MC1): prebuilt duration/phases, tp blocks under 'tp'."""
import os
import sys
sys.path.insert(0, "/home/user/pipeline")

from io import BytesIO
from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_BREAK

from memo_lib import (para, heading, make_table, render_blocks_docx, setup_docx,
                      BLUE, BLUE2, CENTER, RIGHT, JUSTIFY, TEACHER, BRAND)
from memo_lib import (S, pdf_table, render_blocks_pdf, ar, A4, cm, colors, make_onpage2)
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, PageBreak,
                                Table, TableStyle, Flowable)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER

BASE = "/home/user/MC1 Reseau informatique"  # fallback; each subject has own folder
TYPE_LABEL = {'Cours+TP': 'Cours + TP', 'Cours+TD': 'Cours + TD', 'Cours+TP+Eval': 'Cours + TP + Évaluation',
              'Cours+Eval': 'Cours + Évaluation', 'Cours': 'Cours', 'Evaluation': 'Évaluation'}

def short_dur(lesson):
    d = lesson.get('duration') or f"{lesson['th'] + lesson['tph']} ساعات"
    return d.split("(")[0].strip()

def normalize(lesson):
    l = dict(lesson)
    if 'phases' not in l:
        th, tph = l['th'], l['tph']
        if tph > 0:
            l['duration'] = f"{th + tph} ساعات ({th} ساعات نظري + {tph} ساعات تطبيقي)"
            p3 = ["المرحلة 3: المحاكاة والتطبيق (تطبيقي)", f"{tph * 60} دقيقة ({tph} سا)",
                  "توزيع الوسائل + التوجيه + التنقل للمراقبة والتصحيح",
                  "الإنجاز الفردي/الجماعي + احترام قواعد السلامة", "دقة الإنجاز (احترام معايير الأمان)"]
        else:
            l['duration'] = f"{th} ساعات (نظري بالكامل)"
            p3 = ["المرحلة 3: أمثلة وتمارين تطبيقية", "مدمجة في النظري",
                  "أمثلة وتمارين مدمجة في العرض + التوجيه", "حل التمارين والمشاركة", "دقة الحلول"]
        l['phases'] = [
            ["المرحلة 1: الانطلاق والربط", "10 دقائق", "عرض وضعية من بيئة العمل + طرح أسئلة المكتسبات القبلية",
             "إدراك المشكلة المهنية + الإجابة عن الأسئلة", "مدى الاستعداد (نسبة الاستيعاب)"],
            ["المرحلة 2: العرض والتحليل (نظري)", f"{th * 60} دقيقة ({th} سا)",
             "شرح الخطوات بالمحاكاة/العتاد + طرح الوضعية في صعوبة + إبراز الجوانب الأمنية",
             "الملاحظة + تدوين المفاهيم + التحليل", "القدرة على التحليل الفني (فهم التتابع)"],
            p3,
            ["المرحلة 4: التقييم والختام", "15 – 20 دقيقة", "طلب عرض المنجزات + الملخص النهائي + التقييم وفق بطاقة الأداء",
             "عرض العمل + مناقشة الأخطاء وتصحيحها", "مطابقة المنتج للمواصفات في الغرض البيداغوجي"],
        ]
    if 'resources' not in l:
        l['resources'] = l.get('tools', 'وثائق، مناصب معلوماتية، سبورة.')
    return l

def tech_rows(subj, lesson):
    return [
        ["المؤسسة", "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"],
        ["الشعبة المهنية", "Informatique"],
        ["التخصص", "Informatique option Bases de Données"],
        ["المادة / المقياس", f"{subj['code']} — {subj['name_fr']} ({subj['cat']})"],
        ["عنوان الدرس", lesson['title_ar'] + " — " + lesson['title_fr']],
        ["رقم الحصة", str(lesson['num'])],
        ["المدة الزمنية", lesson['duration']],
        ["نوع الحصة", TYPE_LABEL.get(lesson.get('type', ''), lesson.get('type', ''))],
        ["السنة الدراسية", "2026"],
    ]

# ================================================================ DOCX
def docx_lesson_body(doc, subj, lesson):
    para(doc, f"الحصة رقم {lesson['num']}", size=18, bold=True, align=CENTER, color=BLUE)
    para(doc, lesson['title_ar'], size=15, bold=True, align=CENTER, color=BLUE2)
    para(doc, f"({lesson['title_fr']})", size=11, align=CENTER, italic=True)
    para(doc, f"المدة: {lesson['duration']}  —  النوع: {TYPE_LABEL.get(lesson.get('type', ''), lesson.get('type', ''))}",
         size=10.5, align=CENTER, color="595959", space_after=10)

    heading(doc, "1. البطاقة التقنية", 1)
    make_table(doc, ["البيان", "المعلومة"], tech_rows(subj, lesson), col_widths=[5, 11])
    heading(doc, "2. الكفاءة المستهدفة والغرض البيداغوجي", 1)
    para(doc, "الكفاءة العامة للمادة: " + subj['competency'], bold=True)
    para(doc, "الغرض البيداغوجي: " + lesson['objective'])
    heading(doc, "3. الوضعية الانطلاقية (المشكلة المهنية)", 1)
    para(doc, lesson['situation'], align=JUSTIFY)
    heading(doc, "4. الموارد والوسائل", 1)
    para(doc, lesson['resources'])
    heading(doc, "5. سير الحصة التكوينية", 1)
    make_table(doc, ["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"],
               lesson['phases'], col_widths=[3.2, 2.2, 4.2, 4.2, 3.2], font_size=10)
    heading(doc, "6. المحتوى النظري (الدرس)", 1)
    render_blocks_docx(doc, lesson['theory'], subj.get('img_dir', ''))
    heading(doc, "7. الأنشطة التطبيقية (TP)", 1)
    render_blocks_docx(doc, lesson['tp'], subj.get('img_dir', ''))
    heading(doc, "8. التقييم", 1)
    render_blocks_docx(doc, lesson['evaluation'], subj.get('img_dir', ''))
    heading(doc, "9. الخلاصة والواجب المنزلي", 1)
    para(doc, "الخلاصة: " + lesson['summary'], align=JUSTIFY)
    para(doc, "الواجب المنزلي: " + lesson['homework'], align=JUSTIFY)
    heading(doc, "10. قائمة المصطلحات", 1)
    make_table(doc, ["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary'], col_widths=[6, 10])

def build_docx(subj, lessons, out_path):
    doc = Document()
    style = doc.styles['Normal']
    style.font.name = "Arial"
    style.font.size = Pt(12)
    label = f"{subj['code']} — {subj['name_fr']}"
    setup_docx(doc, label)

    n = len(lessons)
    total = sum(l.get('th', 0) + l.get('tph', 0) for l in lessons) or subj.get('total_h', '')
    para(doc, "الجمهورية الجزائرية الديمقراطية الشعبية", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "وزارة التكوين والتعليم المهنيين", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)", size=12, align=CENTER)
    para(doc, "مذكرة بيداغوجية", size=26, bold=True, align=CENTER, color=BLUE, space_after=10)
    para(doc, f"المادة: {label}", size=16, bold=True, align=CENTER)
    para(doc, f"({subj['name_ar']} — {subj['cat']})", size=13, align=CENTER, color=BLUE2)
    para(doc, f"عدد الحصص: {n}  —  المدة الإجمالية: {total} ساعة", size=12, align=CENTER)
    para(doc, "الشعبة: Informatique — التخصص: Bases de Données", size=12, align=CENTER)
    para(doc, "السنة الدراسية: 2026", size=12, align=CENTER)
    para(doc, "الأستاذ : " + TEACHER, size=13, bold=True, align=CENTER)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    heading(doc, "فهرس المذكرات", 1)
    rows = [[str(l['num']), l['title_ar'] + " — " + l['title_fr'], short_dur(l),
             TYPE_LABEL.get(l.get('type', ''), l.get('type', ''))] for l in lessons]
    make_table(doc, ["رقم الحصة", "عنوان الدرس", "المدة", "النوع"], rows,
               col_widths=[2.2, 8.3, 3, 3.5], font_size=10.5)
    para(doc, "ملاحظة: كل مذكرة تبدأ في صفحة جديدة وتحتوي على: البطاقة التقنية، الكفاءة المستهدفة، "
              "الوضعية الانطلاقية، سير الحصة، المحتوى النظري، أنشطة التطبيق، التقييم، الخلاصة والواجب، وقائمة المصطلحات.",
         size=10, italic=True, color="595959", align=JUSTIFY)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    for i, lesson in enumerate(lessons):
        docx_lesson_body(doc, subj, lesson)
        if i < len(lessons) - 1:
            doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    doc.core_properties.title = f"{label} — المذكرات"
    doc.core_properties.author = TEACHER
    doc.save(out_path)

# ================================================================ PDF
S['lesson_title'] = ParagraphStyle('lesson_title', fontName='DVS-B', fontSize=17, leading=23,
                                   alignment=TA_CENTER, textColor=colors.HexColor('#1F4E79'),
                                   spaceAfter=4, spaceBefore=2)

class Recorder(Flowable):
    def __init__(self, store, key):
        Flowable.__init__(self)
        self.store = store
        self.key = key
    def wrap(self, *args):
        return (0, 0)
    def draw(self):
        self.store[self.key] = self.canv.getPageNumber()

def pdf_toc_table(lessons, page_map):
    header = ["رقم الحصة", "عنوان الدرس", "المدة", "النوع", "الصفحة"]
    data = [[Paragraph(ar(h), S['cellc']) for h in reversed(header)]]
    for l in lessons:
        vals = [str(l['num']), l['title_ar'], short_dur(l),
                TYPE_LABEL.get(l.get('type', ''), l.get('type', '')), str(page_map.get(l['num'], ""))]
        data.append([Paragraph(ar(v), S['celln'] if str(v).strip().isdigit() else S['cell'])
                     for v in reversed(vals)])
    widths = [2 * cm, 7 * cm, 3 * cm, 2.8 * cm, 2.2 * cm]
    t = Table(data, colWidths=list(reversed(widths)), repeatRows=1)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#BFBFBF')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F2F6FB')]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
    ]))
    return t

def pdf_lesson_body(subj, lesson, story):
    story.append(Paragraph(ar(f"الحصة رقم {lesson['num']}"), S['lesson_title']))
    story.append(Paragraph(ar(lesson['title_ar']), S['subtitle']))
    story.append(Paragraph(ar(f"({lesson['title_fr']})"), S['cover']))
    story.append(Paragraph(ar(f"المدة: {lesson['duration']}  —  النوع: {TYPE_LABEL.get(lesson.get('type', ''), lesson.get('type', ''))}"), S['cover']))
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar("1. البطاقة التقنية"), S['h1']))
    story.append(pdf_table(["البيان", "المعلومة"], tech_rows(subj, lesson)))
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar("2. الكفاءة المستهدفة والغرض البيداغوجي"), S['h1']))
    story.append(Paragraph(ar("الكفاءة العامة للمادة: " + subj['competency']), S['body']))
    story.append(Paragraph(ar("الغرض البيداغوجي: " + lesson['objective']), S['body']))
    story.append(Paragraph(ar("3. الوضعية الانطلاقية (المشكلة المهنية)"), S['h1']))
    story.append(Paragraph(ar(lesson['situation']), S['body']))
    story.append(Paragraph(ar("4. الموارد والوسائل"), S['h1']))
    story.append(Paragraph(ar(lesson['resources']), S['body']))
    story.append(Paragraph(ar("5. سير الحصة التكوينية"), S['h1']))
    story.append(pdf_table(["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"], lesson['phases']))
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar("6. المحتوى النظري (الدرس)"), S['h1']))
    render_blocks_pdf(lesson['theory'], subj.get('img_dir', ''), story)
    story.append(Paragraph(ar("7. الأنشطة التطبيقية (TP)"), S['h1']))
    render_blocks_pdf(lesson['tp'], subj.get('img_dir', ''), story)
    story.append(Paragraph(ar("8. التقييم"), S['h1']))
    render_blocks_pdf(lesson['evaluation'], subj.get('img_dir', ''), story)
    story.append(Paragraph(ar("9. الخلاصة والواجب المنزلي"), S['h1']))
    story.append(Paragraph(ar("الخلاصة: " + lesson['summary']), S['body']))
    story.append(Paragraph(ar("الواجب المنزلي: " + lesson['homework']), S['body']))
    story.append(Paragraph(ar("10. قائمة المصطلحات"), S['h1']))
    story.append(pdf_table(["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary']))

def make_story(subj, lessons, page_map):
    label = f"{subj['code']} — {subj['name_fr']}"
    n = len(lessons)
    total = sum(l.get('th', 0) + l.get('tph', 0) for l in lessons) or subj.get('total_h', '')
    story = []
    story.append(Paragraph(ar("الجمهورية الجزائرية الديمقراطية الشعبية"), S['subtitle']))
    story.append(Paragraph(ar("وزارة التكوين والتعليم المهنيين"), S['subtitle']))
    story.append(Paragraph(ar("المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"), S['cover']))
    story.append(Spacer(1, 12))
    story.append(Paragraph(ar("مذكرة بيداغوجية"), S['title']))
    story.append(Paragraph(ar(f"المادة: {label}"), S['subtitle']))
    story.append(Paragraph(ar(f"({subj['name_ar']} — {subj['cat']})"), S['cover']))
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar(f"عدد الحصص: {n}  —  المدة الإجمالية: {total} ساعة"), S['cover']))
    story.append(Paragraph(ar("الشعبة: Informatique — التخصص: Bases de Données"), S['cover']))
    story.append(Paragraph(ar("السنة الدراسية: 2026"), S['cover']))
    story.append(Paragraph(ar("الأستاذ : " + TEACHER), S['subtitle']))
    story.append(PageBreak())
    story.append(Paragraph(ar("فهرس المذكرات"), S['h1']))
    story.append(pdf_toc_table(lessons, page_map))
    story.append(Spacer(1, 8))
    story.append(Paragraph(ar("ملاحظة: كل مذكرة تبدأ في صفحة جديدة وتحتوي على: البطاقة التقنية، الكفاءة المستهدفة، "
                              "الوضعية الانطلاقية، سير الحصة، المحتوى النظري، أنشطة التطبيق، التقييم، الخلاصة والواجب، "
                              "وقائمة المصطلحات."), S['body']))
    for lesson in lessons:
        story.append(PageBreak())
        story.append(Recorder(page_map, lesson['num']))
        pdf_lesson_body(subj, lesson, story)
    return story

def build_pdf(subj, lessons, out_path):
    label = f"{subj['code']} — {subj['name_fr']}"
    kw = dict(pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm,
              topMargin=2.5 * cm, bottomMargin=2 * cm,
              title=f"{label} — المذكرات", author=TEACHER)
    page_map = {}
    buf = BytesIO()
    d1 = SimpleDocTemplate(buf, **kw)
    d1.build(make_story(subj, lessons, page_map), onFirstPage=make_onpage2(label),
             onLaterPages=make_onpage2(label))
    d2 = SimpleDocTemplate(out_path, **kw)
    d2.build(make_story(subj, lessons, page_map), onFirstPage=make_onpage2(label),
             onLaterPages=make_onpage2(label))
    return page_map

# ================================================================ runner
def build_subject(subj):
    lessons = [normalize(l) for l in subj['lessons']]
    folder = os.path.join("/home/user", subj['file'])
    os.makedirs(folder, exist_ok=True)
    name = subj['file']
    docx_path = os.path.join(folder, name + ".docx")
    pdf_path = os.path.join(folder, name + ".pdf")
    build_docx(subj, lessons, docx_path)
    print("DOCX OK:", docx_path)
    pmap = build_pdf(subj, lessons, pdf_path)
    print("PDF  OK:", pdf_path, "| pages start:", {k: v for k, v in sorted(pmap.items())})

END FILE

=================================================================
FILE: pipeline/generate_combined.py
=================================================================
# -*- coding: utf-8 -*-
"""Build ONE combined memo file per subject (named after the subject):
MC1 Reseau informatique — all 6 lesson memos in a single DOCX + a single PDF."""
import os
import sys
sys.path.insert(0, "/home/user/pipeline")

from io import BytesIO

from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_BREAK
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

from memo_lib import (para, heading, make_table, render_blocks_docx, _set_run, rtl,
                      BLUE, BLUE2, CENTER, RIGHT, JUSTIFY)
from memo_lib import (S, pdf_table, render_blocks_pdf, ar, A4, cm, colors)
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, PageBreak,
                                Table, TableStyle, Flowable)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER

from content_a import LESSONS_A
from content_b import LESSONS_B

BASE = "/home/user/MC1 Reseau informatique"
IMG_DIR = os.path.join(BASE, "images")
LESSONS = LESSONS_A + LESSONS_B
SUBJECT_FILE = "MC1 Reseau informatique"
GEN_COMPETENCY = "يُدرك المتربص مبادئ الشبكات الحاسوبية ويركّبها ويهيّئها."

def short_dur(d):
    return d.split("(")[0].strip()

# ================================================================ DOCX (one file)
def add_footer_combined(doc):
    section = doc.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2)
    section.right_margin = Cm(2)
    p = section.footer.paragraphs[0]
    rtl(p, CENTER)
    r = p.add_run("MC1 — Réseau informatique  |  مذكرة بيداغوجية — INFEP  |  السنة الدراسية 2026  |  صفحة ")
    _set_run(r, size=9, color="808080")
    fldChar1 = OxmlElement('w:fldChar'); fldChar1.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = 'PAGE'
    fldChar2 = OxmlElement('w:fldChar'); fldChar2.set(qn('w:fldCharType'), 'end')
    for el in (fldChar1, instr, fldChar2):
        rr = p.add_run(); rr._r.append(el); _set_run(rr, size=9, color="808080")

def docx_lesson_body(doc, lesson):
    para(doc, f"الحصة رقم {lesson['num']}", size=18, bold=True, align=CENTER, color=BLUE)
    para(doc, lesson['title_ar'], size=15, bold=True, align=CENTER, color=BLUE2)
    para(doc, f"({lesson['title_fr']})", size=11, align=CENTER, italic=True)
    para(doc, f"المدة: {lesson['duration']}  —  النوع: {lesson['type']}",
         size=10.5, align=CENTER, color="595959", space_after=10)

    heading(doc, "1. البطاقة التقنية", 1)
    make_table(doc, ["البيان", "المعلومة"], [
        ["المؤسسة", "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"],
        ["الشعبة المهنية", "Informatique"],
        ["التخصص", "Informatique option Bases de Données"],
        ["المادة / المقياس", "MC1 — Réseau informatique (Complémentaire MC)"],
        ["عنوان الدرس", lesson['title_ar'] + " — " + lesson['title_fr']],
        ["رقم الحصة", str(lesson['num'])],
        ["المدة الزمنية", lesson['duration']],
        ["نوع الحصة", lesson['type']],
        ["السنة الدراسية", "2026"],
    ], col_widths=[5, 11])

    heading(doc, "2. الكفاءة المستهدفة والغرض البيداغوجي", 1)
    para(doc, "الكفاءة العامة للمادة: " + GEN_COMPETENCY, bold=True)
    para(doc, "الغرض البيداغوجي: " + lesson['objective'])

    heading(doc, "3. الوضعية الانطلاقية (المشكلة المهنية)", 1)
    para(doc, lesson['situation'], align=JUSTIFY)

    heading(doc, "4. الموارد والوسائل", 1)
    para(doc, lesson['resources'])

    heading(doc, "5. سير الحصة التكوينية", 1)
    make_table(doc, ["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"],
               lesson['phases'], col_widths=[3.2, 2.2, 4.2, 4.2, 3.2], font_size=10)

    heading(doc, "6. المحتوى النظري (الدرس)", 1)
    render_blocks_docx(doc, lesson['theory'], IMG_DIR)
    heading(doc, "7. الأنشطة التطبيقية (TP)", 1)
    render_blocks_docx(doc, lesson['tp'], IMG_DIR)
    heading(doc, "8. التقييم", 1)
    render_blocks_docx(doc, lesson['evaluation'], IMG_DIR)

    heading(doc, "9. الخلاصة والواجب المنزلي", 1)
    para(doc, "الخلاصة: " + lesson['summary'], align=JUSTIFY)
    para(doc, "الواجب المنزلي: " + lesson['homework'], align=JUSTIFY)

    heading(doc, "10. قائمة المصطلحات", 1)
    make_table(doc, ["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary'], col_widths=[6, 10])

def build_combined_docx(out_path):
    doc = Document()
    style = doc.styles['Normal']
    style.font.name = "Arial"
    style.font.size = Pt(12)
    add_footer_combined(doc)

    # ---- Cover (subject level)
    para(doc, "الجمهورية الجزائرية الديمقراطية الشعبية", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "وزارة التكوين والتعليم المهنيين", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)", size=12, align=CENTER)
    para(doc, "مذكرة بيداغوجية", size=26, bold=True, align=CENTER, color=BLUE, space_after=10)
    para(doc, "المادة: MC1 — Réseau informatique", size=16, bold=True, align=CENTER)
    para(doc, "(شبكات معلوماتية — مقياس مكمل)", size=13, align=CENTER, color=BLUE2)
    para(doc, "المذكرة تضم حصص المادة الست (51 ساعة)", size=12, align=CENTER)
    para(doc, "الشعبة: Informatique — التخصص: Bases de Données", size=12, align=CENTER)
    para(doc, "السنة الدراسية: 2026", size=12, align=CENTER)
    para(doc, "الأستاذ / المكون: ......................................", size=12, align=CENTER)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # ---- Table of contents
    heading(doc, "فهرس المذكرات", 1)
    rows = [[str(l['num']), l['title_ar'] + " — " + l['title_fr'], short_dur(l['duration']), l['type']]
            for l in LESSONS]
    make_table(doc, ["رقم الحصة", "عنوان الدرس", "المدة", "النوع"], rows,
               col_widths=[2.2, 8.3, 3, 3.5], font_size=10.5)
    para(doc, "ملاحظة: كل مذكرة تبدأ في صفحة جديدة وتحتوي على: البطاقة التقنية، الكفاءة المستهدفة، "
              "الوضعية الانطلاقية، سير الحصة، المحتوى النظري، أنشطة TP، التقييم، الخلاصة والواجب، وقائمة المصطلحات.",
         size=10, italic=True, color="595959", align=JUSTIFY)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # ---- Lessons
    for i, lesson in enumerate(LESSONS):
        docx_lesson_body(doc, lesson)
        if i < len(LESSONS) - 1:
            doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    doc.core_properties.title = "MC1 Réseau informatique — المذكرات الست"
    doc.core_properties.author = "INFEP"
    doc.save(out_path)

# ================================================================ PDF (one file)
S['lesson_title'] = ParagraphStyle('lesson_title', fontName='DVS-B', fontSize=17, leading=23,
                                   alignment=TA_CENTER, textColor=colors.HexColor('#1F4E79'),
                                   spaceAfter=4, spaceBefore=2)

class Recorder(Flowable):
    """Zero-size flowable that records the page number where it is drawn."""
    def __init__(self, store, key):
        Flowable.__init__(self)
        self.store = store
        self.key = key
    def wrap(self, *args):
        return (0, 0)
    def draw(self):
        self.store[self.key] = self.canv.getPageNumber()

def make_onpage_combined():
    def onpage(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor('#2E75B6'))
        canvas.setLineWidth(0.7)
        canvas.line(2 * cm, A4[1] - 1.4 * cm, A4[0] - 2 * cm, A4[1] - 1.4 * cm)
        canvas.setFont('DVS', 8)
        canvas.setFillColor(colors.HexColor('#808080'))
        txt = ar("MC1 — Réseau informatique | مذكرة بيداغوجية — INFEP | السنة الدراسية 2026")
        canvas.drawCentredString(A4[0] / 2, 1.15 * cm, txt)
        canvas.drawRightString(A4[0] - 2 * cm, 1.15 * cm, str(doc.page))
        canvas.restoreState()
    return onpage

def pdf_toc_table(page_map):
    header = ["رقم الحصة", "عنوان الدرس", "المدة", "النوع", "الصفحة"]
    data = [[Paragraph(ar(h), S['cellc']) for h in reversed(header)]]
    for l in LESSONS:
        vals = [str(l['num']), l['title_ar'], short_dur(l['duration']), l['type'],
                str(page_map.get(l['num'], ""))]
        data.append([Paragraph(ar(v), S['cell']) for v in reversed(vals)])
    widths = [2 * cm, 7 * cm, 3 * cm, 2.8 * cm, 2.2 * cm]  # logical order (right -> left)
    t = Table(data, colWidths=list(reversed(widths)), repeatRows=1)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#BFBFBF')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F2F6FB')]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
    ]))
    return t

def pdf_lesson_body(lesson, story):
    story.append(Paragraph(ar(f"الحصة رقم {lesson['num']}"), S['lesson_title']))
    story.append(Paragraph(ar(lesson['title_ar']), S['subtitle']))
    story.append(Paragraph(ar(f"({lesson['title_fr']})"), S['cover']))
    story.append(Paragraph(ar(f"المدة: {lesson['duration']}  —  النوع: {lesson['type']}"), S['cover']))
    story.append(Spacer(1, 6))

    story.append(Paragraph(ar("1. البطاقة التقنية"), S['h1']))
    story.append(pdf_table(["البيان", "المعلومة"], [
        ["المؤسسة", "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"],
        ["الشعبة المهنية", "Informatique"],
        ["التخصص", "Informatique option Bases de Données"],
        ["المادة / المقياس", "MC1 — Réseau informatique (Complémentaire MC)"],
        ["عنوان الدرس", lesson['title_ar'] + " — " + lesson['title_fr']],
        ["رقم الحصة", str(lesson['num'])],
        ["المدة الزمنية", lesson['duration']],
        ["نوع الحصة", lesson['type']],
        ["السنة الدراسية", "2026"],
    ]))
    story.append(Spacer(1, 6))

    story.append(Paragraph(ar("2. الكفاءة المستهدفة والغرض البيداغوجي"), S['h1']))
    story.append(Paragraph(ar("الكفاءة العامة للمادة: " + GEN_COMPETENCY), S['body']))
    story.append(Paragraph(ar("الغرض البيداغوجي: " + lesson['objective']), S['body']))

    story.append(Paragraph(ar("3. الوضعية الانطلاقية (المشكلة المهنية)"), S['h1']))
    story.append(Paragraph(ar(lesson['situation']), S['body']))

    story.append(Paragraph(ar("4. الموارد والوسائل"), S['h1']))
    story.append(Paragraph(ar(lesson['resources']), S['body']))

    story.append(Paragraph(ar("5. سير الحصة التكوينية"), S['h1']))
    story.append(pdf_table(["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"], lesson['phases']))
    story.append(Spacer(1, 6))

    story.append(Paragraph(ar("6. المحتوى النظري (الدرس)"), S['h1']))
    render_blocks_pdf(lesson['theory'], IMG_DIR, story)
    story.append(Paragraph(ar("7. الأنشطة التطبيقية (TP)"), S['h1']))
    render_blocks_pdf(lesson['tp'], IMG_DIR, story)
    story.append(Paragraph(ar("8. التقييم"), S['h1']))
    render_blocks_pdf(lesson['evaluation'], IMG_DIR, story)

    story.append(Paragraph(ar("9. الخلاصة والواجب المنزلي"), S['h1']))
    story.append(Paragraph(ar("الخلاصة: " + lesson['summary']), S['body']))
    story.append(Paragraph(ar("الواجب المنزلي: " + lesson['homework']), S['body']))

    story.append(Paragraph(ar("10. قائمة المصطلحات"), S['h1']))
    story.append(pdf_table(["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary']))

def make_story(page_map):
    story = []
    # ---- Cover
    story.append(Paragraph(ar("الجمهورية الجزائرية الديمقراطية الشعبية"), S['subtitle']))
    story.append(Paragraph(ar("وزارة التكوين والتعليم المهنيين"), S['subtitle']))
    story.append(Paragraph(ar("المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"), S['cover']))
    story.append(Spacer(1, 12))
    story.append(Paragraph(ar("مذكرة بيداغوجية"), S['title']))
    story.append(Paragraph(ar("المادة: MC1 — Réseau informatique"), S['subtitle']))
    story.append(Paragraph(ar("(شبكات معلوماتية — مقياس مكمل)"), S['cover']))
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar("المذكرة تضم حصص المادة الست (51 ساعة)"), S['cover']))
    story.append(Paragraph(ar("الشعبة: Informatique — التخصص: Bases de Données"), S['cover']))
    story.append(Paragraph(ar("السنة الدراسية: 2026"), S['cover']))
    story.append(Paragraph(ar("الأستاذ / المكون: ......................................"), S['cover']))
    story.append(PageBreak())

    # ---- Table of contents
    story.append(Paragraph(ar("فهرس المذكرات"), S['h1']))
    story.append(pdf_toc_table(page_map))
    story.append(Spacer(1, 8))
    story.append(Paragraph(ar("ملاحظة: كل مذكرة تبدأ في صفحة جديدة وتحتوي على: البطاقة التقنية، الكفاءة المستهدفة، "
                              "الوضعية الانطلاقية، سير الحصة، المحتوى النظري، أنشطة TP، التقييم، الخلاصة والواجب، "
                              "وقائمة المصطلحات."), S['body']))

    # ---- Lessons
    for lesson in LESSONS:
        story.append(PageBreak())
        story.append(Recorder(page_map, lesson['num']))
        pdf_lesson_body(lesson, story)
    return story

def build_combined_pdf(out_path):
    kw = dict(pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm,
              topMargin=2 * cm, bottomMargin=2 * cm,
              title="MC1 Réseau informatique — المذكرات الست", author="INFEP")
    page_map = {}
    buf = BytesIO()
    d1 = SimpleDocTemplate(buf, **kw)
    d1.build(make_story(page_map), onFirstPage=make_onpage_combined(),
             onLaterPages=make_onpage_combined())
    d2 = SimpleDocTemplate(out_path, **kw)
    d2.build(make_story(page_map), onFirstPage=make_onpage_combined(),
             onLaterPages=make_onpage_combined())
    return page_map

# ================================================================ main
if __name__ == "__main__":
    docx_path = os.path.join(BASE, SUBJECT_FILE + ".docx")
    pdf_path = os.path.join(BASE, SUBJECT_FILE + ".pdf")
    build_combined_docx(docx_path)
    print("DOCX OK:", docx_path)
    pmap = build_combined_pdf(pdf_path)
    print("PDF  OK:", pdf_path)
    print("Lesson start pages (PDF):", {k: v for k, v in sorted(pmap.items())})
    print("DONE")

END FILE

=================================================================
FILE: pipeline/generate_memos.py
=================================================================
# -*- coding: utf-8 -*-
"""Generate 6 lesson memos (DOCX + PDF) for MC1 Reseau informatique."""
import os
import sys
sys.path.insert(0, "/home/user/pipeline")

from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_BREAK

from memo_lib import (para, heading, make_table, render_blocks_docx, add_footer,
                      BLUE, BLUE2, CENTER, RIGHT, JUSTIFY)
from memo_lib import (S, pdf_table, pdf_note, render_blocks_pdf, make_onpage, ar)
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, HRFlowable
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors

from content_a import LESSONS_A
from content_b import LESSONS_B

BASE = "/home/user/MC1 Reseau informatique"
IMG_DIR = os.path.join(BASE, "images")
os.makedirs(BASE, exist_ok=True)

LESSONS = LESSONS_A + LESSONS_B

FILENAMES = {
    1: "الحصة 01 - عموميات حول الشبكات",
    2: "الحصة 02 - الشبكة المحلية LAN",
    3: "الحصة 03 - الربط بين الشبكات",
    4: "الحصة 04 - البروتوكولات",
    5: "الحصة 05 - العناوين IP",
    6: "الحصة 06 - التقييم وتركيب شبكة",
}

GEN_COMPETENCY = "يُدرك المتربص مبادئ الشبكات الحاسوبية ويركّبها ويهيّئها."

# ---------------------------------------------------------------- DOCX
def build_docx(lesson, out_path):
    doc = Document()
    style = doc.styles['Normal']
    style.font.name = "Arial"
    style.font.size = Pt(12)
    add_footer(doc, lesson['num'], lesson['title_fr'])

    # Cover
    para(doc, "الجمهورية الجزائرية الديمقراطية الشعبية", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "وزارة التكوين والتعليم المهنيين", size=13, bold=True, align=CENTER, color=BLUE)
    para(doc, "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)", size=12, align=CENTER)
    para(doc, "مذكرة بيداغوجية", size=24, bold=True, align=CENTER, color=BLUE, space_after=10)
    para(doc, "المادة: MC1 — Réseau informatique", size=15, bold=True, align=CENTER)
    para(doc, f"الحصة رقم {lesson['num']}: {lesson['title_ar']}", size=14, bold=True, align=CENTER, color=BLUE2)
    para(doc, f"({lesson['title_fr']})", size=12, align=CENTER, italic=True)
    para(doc, "السنة الدراسية: 2026", size=12, align=CENTER)
    para(doc, "الأستاذ / المكون: ......................................", size=12, align=CENTER)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # 1. Technical card
    heading(doc, "1. البطاقة التقنية", 1)
    make_table(doc, ["البيان", "المعلومة"], [
        ["المؤسسة", "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"],
        ["الشعبة المهنية", "Informatique"],
        ["التخصص", "Informatique option Bases de Données"],
        ["المادة / المقياس", "MC1 — Réseau informatique (Complémentaire MC)"],
        ["عنوان الدرس", lesson['title_ar'] + " — " + lesson['title_fr']],
        ["رقم الحصة", str(lesson['num'])],
        ["المدة الزمنية", lesson['duration']],
        ["نوع الحصة", lesson['type']],
        ["السنة الدراسية", "2026"],
    ], col_widths=[5, 11])

    # 2. Competency & objective
    heading(doc, "2. الكفاءة المستهدفة والغرض البيداغوجي", 1)
    para(doc, "الكفاءة العامة للمادة: " + GEN_COMPETENCY, bold=True)
    para(doc, "الغرض البيداغوجي: " + lesson['objective'])

    # 3. Starting situation
    heading(doc, "3. الوضعية الانطلاقية (المشكلة المهنية)", 1)
    para(doc, lesson['situation'], align=JUSTIFY)

    # 4. Resources
    heading(doc, "4. الموارد والوسائل", 1)
    para(doc, lesson['resources'])

    # 5. Session flow
    heading(doc, "5. سير الحصة التكوينية", 1)
    make_table(doc, ["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"],
               lesson['phases'], col_widths=[3.2, 2.2, 4.2, 4.2, 3.2], font_size=10)

    # 6-8. Theory / TP / Evaluation
    heading(doc, "6. المحتوى النظري (الدرس)", 1)
    render_blocks_docx(doc, lesson['theory'], IMG_DIR)
    heading(doc, "7. الأنشطة التطبيقية (TP)", 1)
    render_blocks_docx(doc, lesson['tp'], IMG_DIR)
    heading(doc, "8. التقييم", 1)
    render_blocks_docx(doc, lesson['evaluation'], IMG_DIR)

    # 9. Summary & homework
    heading(doc, "9. الخلاصة والواجب المنزلي", 1)
    para(doc, "الخلاصة: " + lesson['summary'], align=JUSTIFY)
    para(doc, "الواجب المنزلي: " + lesson['homework'], align=JUSTIFY)

    # 10. Glossary
    heading(doc, "10. قائمة المصطلحات", 1)
    make_table(doc, ["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary'], col_widths=[6, 10])

    doc.core_properties.title = f"MC1 Réseau informatique — الحصة {lesson['num']}"
    doc.core_properties.author = "INFEP"
    doc.save(out_path)

# ---------------------------------------------------------------- PDF
def build_pdf(lesson, out_path):
    doc = SimpleDocTemplate(out_path, pagesize=A4,
                            leftMargin=2 * cm, rightMargin=2 * cm,
                            topMargin=2 * cm, bottomMargin=2 * cm,
                            title=f"MC1 Réseau informatique — الحصة {lesson['num']}",
                            author="INFEP")
    story = []
    # Cover
    story.append(Paragraph(ar("الجمهورية الجزائرية الديمقراطية الشعبية"), S['subtitle']))
    story.append(Paragraph(ar("وزارة التكوين والتعليم المهنيين"), S['subtitle']))
    story.append(Paragraph(ar("المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"), S['cover']))
    story.append(Spacer(1, 10))
    story.append(Paragraph(ar("مذكرة بيداغوجية"), S['title']))
    story.append(Paragraph(ar("المادة: MC1 — Réseau informatique"), S['subtitle']))
    story.append(Paragraph(ar(f"الحصة رقم {lesson['num']}: {lesson['title_ar']}"), S['subtitle']))
    story.append(Paragraph(ar(f"({lesson['title_fr']})"), S['cover']))
    story.append(Spacer(1, 8))
    story.append(Paragraph(ar("السنة الدراسية: 2026"), S['cover']))
    story.append(Paragraph(ar("الأستاذ / المكون: ......................................"), S['cover']))
    story.append(PageBreak())

    # 1. Technical card
    story.append(Paragraph(ar("1. البطاقة التقنية"), S['h1']))
    story.append(pdf_table(["البيان", "المعلومة"], [
        ["المؤسسة", "المعهد الوطني للتكوين والتعليم المهنيين (INFEP)"],
        ["الشعبة المهنية", "Informatique"],
        ["التخصص", "Informatique option Bases de Données"],
        ["المادة / المقياس", "MC1 — Réseau informatique (Complémentaire MC)"],
        ["عنوان الدرس", lesson['title_ar'] + " — " + lesson['title_fr']],
        ["رقم الحصة", str(lesson['num'])],
        ["المدة الزمنية", lesson['duration']],
        ["نوع الحصة", lesson['type']],
        ["السنة الدراسية", "2026"],
    ]))
    story.append(Spacer(1, 6))

    # 2. Competency & objective
    story.append(Paragraph(ar("2. الكفاءة المستهدفة والغرض البيداغوجي"), S['h1']))
    story.append(Paragraph(ar("الكفاءة العامة للمادة: " + GEN_COMPETENCY), S['body']))
    story.append(Paragraph(ar("الغرض البيداغوجي: " + lesson['objective']), S['body']))

    # 3. Starting situation
    story.append(Paragraph(ar("3. الوضعية الانطلاقية (المشكلة المهنية)"), S['h1']))
    story.append(Paragraph(ar(lesson['situation']), S['body']))

    # 4. Resources
    story.append(Paragraph(ar("4. الموارد والوسائل"), S['h1']))
    story.append(Paragraph(ar(lesson['resources']), S['body']))

    # 5. Session flow
    story.append(Paragraph(ar("5. سير الحصة التكوينية"), S['h1']))
    story.append(pdf_table(["المرحلة", "المدة", "نشاط المكون", "نشاط المتربص", "المعيار"], lesson['phases']))
    story.append(Spacer(1, 6))

    # 6-8
    story.append(Paragraph(ar("6. المحتوى النظري (الدرس)"), S['h1']))
    render_blocks_pdf(lesson['theory'], IMG_DIR, story)
    story.append(Paragraph(ar("7. الأنشطة التطبيقية (TP)"), S['h1']))
    render_blocks_pdf(lesson['tp'], IMG_DIR, story)
    story.append(Paragraph(ar("8. التقييم"), S['h1']))
    render_blocks_pdf(lesson['evaluation'], IMG_DIR, story)

    # 9. Summary & homework
    story.append(Paragraph(ar("9. الخلاصة والواجب المنزلي"), S['h1']))
    story.append(Paragraph(ar("الخلاصة: " + lesson['summary']), S['body']))
    story.append(Paragraph(ar("الواجب المنزلي: " + lesson['homework']), S['body']))

    # 10. Glossary
    story.append(Paragraph(ar("10. قائمة المصطلحات"), S['h1']))
    story.append(pdf_table(["المصطلح بالعربية", "المصطلح بالفرنسية"], lesson['glossary']))
    story.append(Spacer(1, 6))

    doc.build(story, onFirstPage=make_onpage(lesson['num'], lesson['title_fr']),
              onLaterPages=make_onpage(lesson['num'], lesson['title_fr']))

# ---------------------------------------------------------------- main
if __name__ == "__main__":
    for lesson in LESSONS:
        name = FILENAMES[lesson['num']]
        docx_path = os.path.join(BASE, name + ".docx")
        pdf_path = os.path.join(BASE, name + ".pdf")
        build_docx(lesson, docx_path)
        print("DOCX OK:", docx_path)
        build_pdf(lesson, pdf_path)
        print("PDF  OK:", pdf_path)
    print("DONE")

END FILE

=================================================================
FILE: pipeline/make_diagrams.py
=================================================================
# -*- coding: utf-8 -*-
"""Generate technical diagrams (French labels) for MC1 Reseau informatique memos."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle, FancyBboxPatch
import os

OUT = "/home/user/MC1 Reseau informatique/images"
os.makedirs(OUT, exist_ok=True)

C_PC = "#4A90D9"
C_SW = "#E67E22"
C_RT = "#C0392B"
C_GW = "#8E44AD"
C_LINE = "#2C3E50"
C_BG = "#F7F9FC"

plt.rcParams["font.family"] = "DejaVu Sans"

def pc(ax, x, y, s=0.55, label="PC"):
    ax.add_patch(Rectangle((x - s/2, y - s/2), s, s, facecolor=C_PC, edgecolor="white", lw=1.5, zorder=3))
    ax.text(x, y, label, ha="center", va="center", fontsize=7, color="white", weight="bold", zorder=4)

def box(ax, x, y, w, h, label, color, fs=8):
    ax.add_patch(FancyBboxPatch((x - w/2, y - h/2), w, h, boxstyle="round,pad=0.03",
                                facecolor=color, edgecolor="white", lw=1.5, zorder=3))
    ax.text(x, y, label, ha="center", va="center", fontsize=fs, color="white", weight="bold", zorder=4)

def link(ax, p1, p2, color=C_LINE, lw=1.4, zorder=1):
    ax.plot([p1[0], p2[0]], [p1[1], p2[1]], color=color, lw=lw, zorder=1)

# ---------------------------------------------------------------- LAN / MAN / WAN
fig, axes = plt.subplots(1, 3, figsize=(12, 4.2))
fig.patch.set_facecolor("white")

# LAN
ax = axes[0]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.add_patch(Rectangle((0.5, 1), 9, 8, facecolor=C_BG, edgecolor=C_LINE, lw=1.5))
ax.text(5, 8.3, "LAN", ha="center", fontsize=13, weight="bold", color=C_LINE)
ax.text(5, 7.4, "Local Area Network", ha="center", fontsize=8, color="#555")
box(ax, 5, 5.6, 2.2, 1.1, "Switch", C_SW)
for i, x in enumerate([2, 4, 6, 8]):
    pc(ax, x, 3.2)
    link(ax, (x, 3.8), (5, 5.0))
ax.text(5, 1.6, "Un batiment / une entreprise", ha="center", fontsize=8, style="italic", color="#555")

# MAN
ax = axes[1]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.add_patch(Rectangle((0.5, 1), 9, 8, facecolor=C_BG, edgecolor=C_LINE, lw=1.5))
ax.text(5, 8.3, "MAN", ha="center", fontsize=13, weight="bold", color=C_LINE)
ax.text(5, 7.4, "Metropolitan Area Network", ha="center", fontsize=8, color="#555")
pts = [(2.2, 3.2), (4.2, 4.2), (6.2, 3.4), (7.8, 4.6), (3.2, 5.6), (5.8, 5.8)]
for p in pts:
    pc(ax, p[0], p[1], s=0.8, label="LAN")
for i in range(len(pts)):
    for j in range(i+1, len(pts)):
        if abs(pts[i][0]-pts[j][0]) + abs(pts[i][1]-pts[j][1]) < 4.2:
            link(ax, pts[i], pts[j], lw=1.0)
ax.text(5, 1.6, "Une ville / une universite", ha="center", fontsize=8, style="italic", color="#555")

# WAN
ax = axes[2]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.add_patch(Circle((5, 5), 3.6, facecolor="#D6EAF8", edgecolor=C_LINE, lw=1.5))
ax.text(5, 8.9, "WAN", ha="center", fontsize=13, weight="bold", color=C_LINE)
ax.text(5, 8.1, "Wide Area Network", ha="center", fontsize=8, color="#555")
pts = [(3.2, 6.2), (6.8, 6.4), (2.8, 4.2), (7.2, 4.0), (5, 3.0), (4.2, 5.2)]
for p in pts:
    pc(ax, p[0], p[1], s=0.8, label="LAN")
for i in range(len(pts)):
    for j in range(i+1, len(pts)):
        link(ax, pts[i], pts[j], lw=0.8)
ax.text(5, 1.0, "Des pays / des continents (Internet)", ha="center", fontsize=8, style="italic", color="#555")

plt.tight_layout()
plt.savefig(f"{OUT}/diagram_lan_man_wan.png", dpi=200, bbox_inches="tight")
plt.close()

# ---------------------------------------------------------------- Topologies
fig, axes = plt.subplots(1, 4, figsize=(13, 3.6))
fig.patch.set_facecolor("white")
titles = ["Bus (Nacelle)", "Anneau (Ring)", "Etoile (Star)", "Maillee (Mesh)"]

# Bus
ax = axes[0]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.plot([1, 9], [5, 5], color=C_LINE, lw=3, zorder=1)
for x in [2, 4, 6, 8]:
    ax.plot([x, x], [5, 6.8], color=C_LINE, lw=1.4)
    pc(ax, x, 7.6)
ax.text(5, 3.2, "Un seul cable partage", ha="center", fontsize=8, style="italic", color="#555")

# Ring
ax = axes[1]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
import math
pts = [(5 + 3.2*math.cos(a), 5 + 3.2*math.sin(a)) for a in [math.pi/4, 3*math.pi/4, 5*math.pi/4, 7*math.pi/4]]
for i in range(4):
    link(ax, pts[i], pts[(i+1) % 4], lw=2)
for p in pts:
    pc(ax, p[0], p[1])
ax.text(5, 1.2, "Chaque poste relie a ses voisins", ha="center", fontsize=8, style="italic", color="#555")

# Star
ax = axes[2]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
box(ax, 5, 5, 2.4, 1.3, "Switch", C_SW)
for p in [(2, 8), (8, 8), (2, 2), (8, 2)]:
    pc(ax, p[0], p[1])
    link(ax, p, (5, 5))
ax.text(5, 0.6, "Un equipement central", ha="center", fontsize=8, style="italic", color="#555")

# Mesh
ax = axes[3]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
pts = [(2.5, 7.5), (7.5, 7.5), (2.5, 2.5), (7.5, 2.5)]
for i in range(4):
    for j in range(i+1, 4):
        link(ax, pts[i], pts[j], lw=1.2)
for p in pts:
    pc(ax, p[0], p[1])
ax.text(5, 0.6, "Tous les postes interconnectes", ha="center", fontsize=8, style="italic", color="#555")

for ax, t in zip(axes, titles):
    ax.set_title(t, fontsize=11, weight="bold", color=C_LINE, pad=8)

plt.tight_layout()
plt.savefig(f"{OUT}/diagram_topologies.png", dpi=200, bbox_inches="tight")
plt.close()

# ---------------------------------------------------------------- Interconnexion
fig, ax = plt.subplots(figsize=(12, 5))
fig.patch.set_facecolor("white")
ax.set_xlim(0, 20); ax.set_ylim(0, 10); ax.axis("off")

# LAN 1
ax.add_patch(Rectangle((0.5, 2.5), 5.5, 5, facecolor=C_BG, edgecolor=C_LINE, lw=1.5))
ax.text(3.25, 7.0, "LAN 1", ha="center", fontsize=11, weight="bold", color=C_LINE)
box(ax, 3.25, 5.2, 2.0, 1.0, "Switch", C_SW)
for x in [1.6, 3.25, 4.9]:
    pc(ax, x, 3.4); link(ax, (x, 4.0), (3.25, 4.7))

# LAN 2
ax.add_patch(Rectangle((14, 2.5), 5.5, 5, facecolor=C_BG, edgecolor=C_LINE, lw=1.5))
ax.text(16.75, 7.0, "LAN 2", ha="center", fontsize=11, weight="bold", color=C_LINE)
box(ax, 16.75, 5.2, 2.0, 1.0, "Switch", C_SW)
for x in [15.1, 16.75, 18.4]:
    pc(ax, x, 3.4); link(ax, (x, 4.0), (16.75, 4.7))

# Routeur between
box(ax, 10, 5.2, 2.6, 1.2, "Routeur", C_RT, fs=10)
link(ax, (6, 5.2), (8.7, 5.2), lw=2.5)
link(ax, (11.3, 5.2), (14, 5.2), lw=2.5)
ax.text(10, 4.2, "Choix du meilleur chemin (routage)", ha="center", fontsize=8, style="italic", color="#555")

# Passerelle to Internet
box(ax, 10, 8.6, 3.0, 1.1, "Passerelle", C_GW, fs=10)
link(ax, (10, 5.8), (10, 8.0), lw=2.5)
ax.text(10, 9.6, "Traduction entre protocoles differents", ha="center", fontsize=8, style="italic", color="#555")

ax.text(10, 1.4, "Interconnexion de reseaux : Hub / Switch (couche 2) - Routeur (couche 3) - Passerelle (couche 7)",
        ha="center", fontsize=9, color=C_LINE)

plt.tight_layout()
plt.savefig(f"{OUT}/diagram_interconnexion.png", dpi=200, bbox_inches="tight")
plt.close()

# ---------------------------------------------------------------- OSI / TCP-IP
fig, axes = plt.subplots(1, 2, figsize=(12, 6.2), gridspec_kw={"width_ratios": [1.35, 1]})
fig.patch.set_facecolor("white")

osi = [
    ("7 - Application", "HTTP, FTP, DNS, SMTP", "#2E86C1"),
    ("6 - Presentation", "Codage, chiffrement, compression", "#2E86C1"),
    ("5 - Session", "Ouverture et gestion des sessions", "#2E86C1"),
    ("4 - Transport", "TCP, UDP", "#27AE60"),
    ("3 - Reseau", "IP, routage", "#27AE60"),
    ("2 - Liaison", "Trames, adresses MAC, Ethernet", "#E67E22"),
    ("1 - Physique", "Bits, cables, ondes", "#E67E22"),
]
ax = axes[0]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.set_title("Modele OSI (7 couches)", fontsize=12, weight="bold", color=C_LINE)
for i, (name, ex, col) in enumerate(osi):
    y = 8.6 - i * 1.18
    ax.add_patch(Rectangle((0.5, y - 0.5), 4.6, 1.0, facecolor=col, edgecolor="white", lw=1.5))
    ax.text(2.8, y, name, ha="center", va="center", fontsize=9, color="white", weight="bold")
    ax.text(5.4, y, ex, ha="left", va="center", fontsize=8.5, color="#333")

tcpip = [
    ("Application", "HTTP, FTP, DNS, SMTP", "#2E86C1", 3),
    ("Transport", "TCP, UDP", "#27AE60", 1),
    ("Internet", "IP, routage", "#27AE60", 1),
    ("Acces reseau", "Ethernet, Wi-Fi, MAC", "#E67E22", 2),
]
ax = axes[1]; ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
ax.set_title("Modele TCP/IP (4 couches)", fontsize=12, weight="bold", color=C_LINE)
for i, (name, ex, col, h) in enumerate(tcpip):
    y = 8.6 - i * 1.95
    ax.add_patch(Rectangle((0.5, y - 0.85), 4.6, 1.7, facecolor=col, edgecolor="white", lw=1.5))
    ax.text(2.8, y + 0.15, name, ha="center", va="center", fontsize=9, color="white", weight="bold")
    ax.text(2.8, y - 0.45, ex, ha="center", va="center", fontsize=7.5, color="white")
ax.text(5, 0.6, "TCP/IP = OSI simplifie (couches 5-7 fusionnees)", ha="center", fontsize=8, style="italic", color="#555")

plt.tight_layout()
plt.savefig(f"{OUT}/diagram_osi.png", dpi=200, bbox_inches="tight")
plt.close()

# ---------------------------------------------------------------- IP classes
fig, ax = plt.subplots(figsize=(12, 3.4))
fig.patch.set_facecolor("white")
ax.set_xlim(0, 256); ax.set_ylim(0, 10); ax.axis("off")
classes = [
    (1, 126, "A", "#C0392B", "255.0.0.0"),
    (128, 191, "B", "#E67E22", "255.255.0.0"),
    (192, 223, "C", "#27AE60", "255.255.255.0"),
    (224, 239, "D", "#2E86C1", "Multicast"),
    (240, 255, "E", "#8E44AD", "Reserve"),
]
for lo, hi, name, col, mask in classes:
    ax.add_patch(Rectangle((lo, 3.5), hi - lo + 1, 3.5, facecolor=col, edgecolor="white", lw=2))
    ax.text((lo + hi) / 2, 5.9, f"Classe {name}", ha="center", va="center", fontsize=10, color="white", weight="bold")
    ax.text((lo + hi) / 2, 4.7, f"{lo} - {hi}", ha="center", va="center", fontsize=8, color="white")
    ax.text((lo + hi) / 2, 2.6, mask, ha="center", va="center", fontsize=8, color="#333")
ax.text(128, 8.6, "Classes d'adresses IPv4 (1er octet) et masques par defaut", ha="center", fontsize=12, weight="bold", color=C_LINE)
ax.text(128, 1.2, "Adresses privees (LAN) : 10.x.x.x  -  172.16.x.x a 172.31.x.x  -  192.168.x.x",
        ha="center", fontsize=9, color="#555", style="italic")

plt.tight_layout()
plt.savefig(f"{OUT}/diagram_ip_classes.png", dpi=200, bbox_inches="tight")
plt.close()

print("Diagrams done:", sorted(os.listdir(OUT)))

END FILE

=================================================================
FILE: pipeline/make_flows.py
=================================================================
# -*- coding: utf-8 -*-
"""Flowchart generator per skill 'مهارة - بناء دياغرام التمارين والمحتوى'.
2 diagrams per lesson: theory steps flow + case decision flow.
Renders with mermaid-cli (Chromium handles Arabic). QC: ratio h/w <= 2.1 (RL fallback).
"""
import os, json, subprocess, concurrent.futures as cf
from PIL import Image

SUBJ = json.load(open("/home/user/pipeline/ele0701_subjects.json", encoding="utf-8"))
FDIR = "/home/user/pipeline/flows"
PDIR = "/home/user/pipeline/memo_imgs/flow"
os.makedirs(FDIR, exist_ok=True)
os.makedirs(PDIR, exist_ok=True)

INIT = ('%%{init: {"theme":"base","themeVariables":{"fontFamily":"IBM Plex Sans Arabic, DejaVu Sans",'
        '"fontSize":"22px","primaryColor":"#F2EFE7","primaryTextColor":"#222B33","primaryBorderColor":"#22414A",'
        '"lineColor":"#B5733A","tertiaryColor":"#FCF0E4"},'
        '"flowchart":{"curve":"basis","nodeSpacing":34,"rankSpacing":42}}}%%')

CLS = ("classDef start fill:#1F4E79,color:#ffffff,stroke:#14375A;\n"
       "classDef proc fill:#F2F6FB,color:#222B33,stroke:#22414A;\n"
       "classDef dec fill:#FDE7CE,color:#7A4A00,stroke:#B5733A;\n"
       "classDef io fill:#FCF0E4,color:#222B33,stroke:#B5733A;\n")

# per-module short steps + case nodes (<= 6 words per node)
FL = {
 "MC1": {"steps": ["تحديد مهارات كهربائي السيارات", "التعريف بمراحل التكوين", "تنظيم الورشة والأدوات", "إعداد خطة التعلم", "الاندماج والتواصل المهني"],
   "q": "الخطة مطابقة للبرنامج؟", "fix": "تعديل الخطة والمراجعة"},
 "MC2": {"steps": ["جمع معلومات المنتج والخدمة", "قراءة الفاتورة والضمان", "التحقق من المواصفات", "متابعة الخدمة بعد البيع", "معالجة الشكوى إداريًا"],
   "q": "الفاتورة كاملة البيانات؟", "fix": "استكمال الوثائق والاعتماد"},
 "MC3": {"steps": ["تحديد المعطيات والوحدات", "اختيار العلاقة المناسبة", "إجراء الحساب بدقة", "المقارنة بالقيمة المرجعية", "توثيق القيم المقاسة"],
   "q": "النتيجة مطابقة للمرجع؟", "fix": "إعادة الحساب وتصحيح القياس"},
 "MC4": {"steps": ["رسم الدائرة وعناصرها", "حساب المقاومة المكافئة", "حساب التيارات والجهود", "التحقق بالملتيميتر", "توثيق النتائج"],
   "q": "القياس مطابق للنظري؟", "fix": "تتبع العطل في الدائرة"},
 "MC5": {"steps": ["قراءة رمز المكوّن", "الفحص بالملتيميتر", "استبدال المكوّن المعطوب", "إعادة اختبار الدائرة", "توثيق القيم قبل وبعد"],
   "q": "المكوّن ضمن المواصفة؟", "fix": "استبدال المكوّن بمعتمد"},
 "MC6": {"steps": ["التعريف بالضفيرة وأقسامها", "تتبع الدائرة بالمخطط", "فحص الوصلات والتلامسات", "استبدال العناصر التالفة", "اختبار الوظائف"],
   "q": "التوصيل سليم وثابت؟", "fix": "إصلاح الوصلة أو المصهر"},
 "MC7": {"steps": ["تحديد نوع المخطط ورموزه", "تتبّع دائرة التغذية", "تتبّع دائرة الإرجاع", "مطابقة المخطط بالواقع", "تدوين الملاحظات"],
   "q": "المسار مطابق للمخطط؟", "fix": "تصحيح التوصيل حسب المخطط"},
 "MC8": {"steps": ["تهيئة جهاز التشخيص", "قراءة الأكواد وتفكيكها", "البحث في قاعدة البيانات", "توثيق التقرير وحفظه", "مسح الأكواد بعد الإصلاح"],
   "q": "الأكواد تشير لعطل؟", "fix": "تنفيذ الإصلاح الموصى به"},
 "MC9": {"steps": ["تحديد المخاطر المهنية", "استخدام المعدات الواقية", "تنظيم الطوارئ والإخلاء", "تصريف النفايات وفق القواعد", "مراجعة خطة الوقاية"],
   "q": "الإجراءات مطابقة للقانون؟", "fix": "تصحيح المخالفة فورًا"},
 "MC10": {"steps": ["تحليل عرض العمل", "إعداد سيرة ذاتية مخصصة", "التحضير لأسئلة المقابلة", "المتابعة بعد المقابلة", "تحديث قاعدة المهارات"],
   "q": "الطلب مطابق للشروط؟", "fix": "تحسين الملف وإعادة الإرسال"},
 "MQ1": {"steps": ["فحص البطارية والجهد", "فحص سحب البادئ", "فحص الملف المغناطيسي", "فحص البندكس والحذافة", "اختبار التشغيل النهائي"],
   "q": "الجهد 12.4–12.7V؟", "fix": "شحن البطارية أو تغييرها"},
 "MQ2": {"steps": ["قياس الجهد الساكن", "القياس عند التشغيل", "فحص الحزام والبكرات", "فحص الديودات والمنظم", "اختبار التحمل بالأحمال"],
   "q": "الشحن 13.8–14.5V؟", "fix": "استبدال المنظّم أو الديودات"},
 "MQ3": {"steps": ["تحديد نوع العطل أولًا", "فحص التغذية والإرجاع", "استبدال العنصر التالف", "ضبط الأضواء بالجهاز", "اختبار الإنارة كلها"],
   "q": "الدائرة تغذي المصباح؟", "fix": "إصلاح المصهر أو المرحل"},
 "MQ4": {"steps": ["قراءة أكواد الأعطال", "فحص البواجي والفجوة", "فحص ملفات الإشعال", "فحص التوقيت والكاشف", "جولة اختبار نهائية"],
   "q": "الشرارة ضمن المعيار؟", "fix": "ضبط الفجوة أو تغيير البواجي"},
 "MQ5": {"steps": ["قراءة البيانات الحية", "فحص ضغط الوقود", "فحص الحاقنات والمقاومة", "فحص الحساسات والمقارنات", "اختبار القيادة والتوثيق"],
   "q": "المقاومة 11–17Ω؟", "fix": "تنظيف الحاقن أو تغييره"},
 "MQ6": {"steps": ["تشخيص نطاق العطل", "فحص التغذية والإشارات", "استبدال المحرّك أو الوحدة", "اختبار القفل المركزي", "برمجة المفتاح الجديد"],
   "q": "المحرّك يستجيب للمفتاح؟", "fix": "تغيير المحرّك أو الوحدة"},
 "MQ7": {"steps": ["قراءة مخطط التوصيل", "توصيل التغذية والمفاتيح", "توصيل السماعات بالقطبية", "عزل الوصلات وتنظيمها", "الضبط والاختبار الصوتي"],
   "q": "الصوت واضح بكل السماعات؟", "fix": "تصحيح التوصيل أو السماعة"},
 "MQ8": {"steps": ["قياس ضغطي الدائرة", "كشف التسريبات", "التفريغ بالجهاز", "التعبئة بالكمية المحددة", "اختبار التبريد والتوثيق"],
   "q": "الضغط المنخفض سليم؟", "fix": "كشف التسريب وإصلاحه"},
 "MQ9": {"steps": ["تحديد العطل بالاختبار", "تتبّع الضفيرة والوصلات", "استبدال المحرّك أو المفتاح", "اختبار الوظيفة كاملة", "تنظيف وتنظيم الضفيرة"],
   "q": "الوظيفة عادت كاملة؟", "fix": "إعادة الفحص والتوصيل"},
}

def words6(t):
    w = str(t).split()
    return " ".join(w[:6])

def theory_mmd(mc, title, steps):
    s = steps
    return f"""{INIT}
flowchart TD
  S(["بداية"]) --> A["درس: {words6(title)}"]
  A --> B1["{s[0]}"]
  B1 --> B2["{s[1]}"]
  B2 --> B3["{s[2]}"]
  B3 --> B4["{s[3]}"]
  B4 --> B5["{s[4]}"]
  B5 --> Z(["نهاية"])
{CLS}class S,Z start;
class A,B1,B2,B3,B4,B5 proc;
"""

def case_mmd(mc, title, q, fix):
    return f"""{INIT}
flowchart TD
  S(["بداية"]) --> A["وضعية: {words6(title)}"]
  A --> B["فحص بصري وتتبع الدائرة"]
  B --> C{{"{q}"}}
  C -- نعم --> D["إنهاء الفحص والتوثيق"]
  C -- لا --> E["{fix}"]
  E --> F{{"العطل اختفى؟"}}
  F -- نعم --> G["اختبار التحمل والتسليم"]
  F -- لا --> H["إعادة التشخيص"]
  H --> B
  D --> Z(["نهاية"])
  G --> Z
{CLS}class S,Z start;
class A,B,E,G,H proc;
class C,F dec;
class D io;
"""

def render(mmd_path, png_path, rl=False):
    src = mmd_path
    if rl:
        src = mmd_path.replace(".mmd", "_RL.mmd")
        t = open(mmd_path, encoding="utf-8").read().replace("flowchart TD", "flowchart RL")
        open(src, "w", encoding="utf-8").write(t)
    cmd = ["npx", "--yes", "@mermaid-js/mermaid-cli@11", "-i", src, "-o", png_path, "-b", "white", "-w", "1200"]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    return r.returncode == 0 and os.path.exists(png_path)

def ratio(png):
    w, h = Image.open(png).size
    return h / w, w

def main():
    jobs = []
    for subj in SUBJ:
        mc = subj["code"]
        fl = FL.get(mc) or FL["MC4"]
        for l in subj["lessons"]:
            n = int(l["num"])
            for kind, mmd in (("t", theory_mmd(mc, l["title_ar"], fl["steps"])),
                              ("c", case_mmd(mc, l["title_ar"], fl["q"], fl["fix"]))):
                mmd_path = os.path.join(FDIR, f"{mc}_{n:02d}_{kind}.mmd")
                png_path = os.path.join(PDIR, f"{mc}_{n:02d}_{kind}.png")
                open(mmd_path, "w", encoding="utf-8").write(mmd)
                jobs.append((mmd_path, png_path))
    print("mmd files:", len(jobs))
    # warmup (sequential, downloads chromium on first run)
    warm = os.path.join(FDIR, "_warmup.mmd")
    open(warm, "w", encoding="utf-8").write(INIT + '\nflowchart TD\n  A["اختبار"] --> B(["نهاية"])\n')
    okw = render(warm, os.path.join(PDIR, "_warmup.png"))
    print("warmup:", okw)
    fails = []
    with cf.ThreadPoolExecutor(max_workers=3) as ex:
        futs = {ex.submit(render, m, p): (m, p) for m, p in jobs}
        for i, f in enumerate(cf.as_completed(futs)):
            m, p = futs[f]
            try:
                if not f.result():
                    fails.append(p)
            except Exception:
                fails.append(p)
            if (i + 1) % 50 == 0:
                print("rendered", i + 1)
    print("first-pass fails:", len(fails))
    # QC: ratio > 2.1 -> retry RL, keep better
    fixed, still = 0, 0
    for mmd_path, png_path in jobs:
        if not os.path.exists(png_path):
            continue
        r, w = ratio(png_path)
        if r > 2.4:  # degenerate TD only; RL acceptable ONLY if balanced
            rl_png = png_path.replace(".png", "_RL.png")
            if render(mmd_path, rl_png, rl=True):
                r2, w2 = ratio(rl_png)
                if 0.35 <= r2 <= 2.1 and abs(r2 - 1) < abs(r - 1):
                    os.replace(rl_png, png_path)
                    fixed += 1
                else:
                    os.remove(rl_png)   # keep tall-but-readable TD
                    still += 1
            else:
                still += 1
    print("RL-fixed:", fixed, "still-tall:", still)
    ok = sum(1 for _, p in jobs if os.path.exists(p))
    print("PNG total:", ok, "/", len(jobs))

if __name__ == "__main__":
    main()

END FILE

=================================================================
FILE: pipeline/make_flows_gen.py
=================================================================
# -*- coding: utf-8 -*-
"""Generalized flowchart generator — labels from lesson phases/KB, same Mermaid spec.
Usage: python3 make_flows_gen.py CODE SUBJECTS_JSON SPEC_JSON FLOWDIR
"""
import os, sys, json, subprocess, concurrent.futures as cf
from PIL import Image

CODE = sys.argv[1]
SUBJ = json.load(open(sys.argv[2], encoding="utf-8"))
SPEC = json.load(open(sys.argv[3], encoding="utf-8"))
PDIR = sys.argv[4]
FDIR = os.path.join(PDIR, "mmd")
os.makedirs(FDIR, exist_ok=True)
os.makedirs(PDIR, exist_ok=True)
KB = SPEC.get("modules", {})

INIT = ('%%{init: {"theme":"base","themeVariables":{"fontFamily":"IBM Plex Sans Arabic, DejaVu Sans",'
        '"fontSize":"22px","primaryColor":"#F2EFE7","primaryTextColor":"#222B33","primaryBorderColor":"#22414A",'
        '"lineColor":"#B5733A","tertiaryColor":"#FCF0E4"},'
        '"flowchart":{"curve":"basis","nodeSpacing":34,"rankSpacing":42}}}%%')
CLS = ("classDef start fill:#1F4E79,color:#ffffff,stroke:#14375A;\n"
       "classDef proc fill:#F2F6FB,color:#222B33,stroke:#22414A;\n"
       "classDef dec fill:#FDE7CE,color:#7A4A00,stroke:#B5733A;\n"
       "classDef io fill:#FCF0E4,color:#222B33,stroke:#B5733A;\n")

def w6(t):
    t = " ".join(str(t or "").replace('"', "'").split())
    return t[:52] if len(t) > 52 else t

def theory_steps(mc, l):
    k = KB.get(mc, {})
    if k.get("steps"):
        return [w6(s) for s in k["steps"][:5]]
    phs = l.get("_phases") or []
    out = []
    for ph in phs[:5]:
        txt = (ph.get("content_raw") or ph.get("ev_do") or "").strip()
        out.append(w6(txt.split("\n")[0]) if txt else "تنفيذ النشاط المطلوب")
    while len(out) < 5:
        out.append("مراقبة النتائج وتوثيقها")
    return out

def case_nodes(mc, l):
    k = KB.get(mc, {})
    q = w6(k.get("case_q") or "الإنجاز مطابق للمطلوب؟")
    fix = w6(k.get("case_fix") or "تصحيح الأخطاء وإعادة التنفيذ")
    return q, fix

def theory_mmd(mc, l, s):
    return f"""{INIT}
flowchart TD
  S(["بداية"]) --> A["درس: {w6(l['title_ar'])}"]
  A --> B1["{s[0]}"]
  B1 --> B2["{s[1]}"]
  B2 --> B3["{s[2]}"]
  B3 --> B4["{s[3]}"]
  B4 --> B5["{s[4]}"]
  B5 --> Z(["نهاية"])
{CLS}class S,Z start;
class A,B1,B2,B3,B4,B5 proc;
"""

def case_mmd(mc, l, q, fix):
    return f"""{INIT}
flowchart TD
  S(["بداية"]) --> A["وضعية: {w6(l['title_ar'])}"]
  A --> B["فحص الوضعية والمعطيات"]
  B --> C{{"{q}"}}
  C -- نعم --> D["التوثيق والتسليم"]
  C -- لا --> E["{fix}"]
  E --> F{{"تم التحقق من النتيجة؟"}}
  F -- نعم --> G["اختبار نهائي وتسليم"]
  F -- لا --> H["إعادة الفحص"]
  H --> B
  D --> Z(["نهاية"])
  G --> Z
{CLS}class S,Z start;
class A,B,E,G,H proc;
class C,F dec;
class D io;
"""

def render(mmd_path, png_path, rl=False):
    if not rl and os.path.exists(png_path) and os.path.getsize(png_path) > 5000:
        return True  # idempotent: skip valid existing render
    src = mmd_path
    if rl:
        src = mmd_path.replace(".mmd", "_RL.mmd")
        open(src, "w", encoding="utf-8").write(
            open(mmd_path, encoding="utf-8").read().replace("flowchart TD", "flowchart RL"))
    cmd = ["npx", "--yes", "@mermaid-js/mermaid-cli@11", "-i", src, "-o", png_path, "-b", "white", "-w", "1200"]
    if "_t." in os.path.basename(mmd_path):
        cmd += ["-s", "2"]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    except Exception:
        return False
    return r.returncode == 0 and os.path.exists(png_path)

def ratio(png):
    w, h = Image.open(png).size
    return h / w

def main():
    jobs = []
    for subj in SUBJ:
        mc = subj["code"]
        for l in subj["lessons"]:
            n = int(l["num"])
            s = theory_steps(mc, l)
            q, fix = case_nodes(mc, l)
            for kind, mmd in (("t", theory_mmd(mc, l, s)), ("c", case_mmd(mc, l, q, fix))):
                mp = os.path.join(FDIR, f"{mc}_{n:02d}_{kind}.mmd")
                pp = os.path.join(PDIR, f"{mc}_{n:02d}_{kind}.png")
                open(mp, "w", encoding="utf-8").write(mmd)
                jobs.append((mp, pp))
    print("mmd:", len(jobs), flush=True)
    warm = os.path.join(FDIR, "_warmup.mmd")
    open(warm, "w", encoding="utf-8").write(INIT + '\nflowchart TD\n  A["اختبار"] --> B(["نهاية"])\n')
    print("warmup:", render(warm, os.path.join(PDIR, "_warmup.png")), flush=True)
    fails = []
    with cf.ThreadPoolExecutor(max_workers=3) as ex:
        futs = {ex.submit(render, m, p): (m, p) for m, p in jobs}
        for i, f in enumerate(cf.as_completed(futs)):
            m, p = futs[f]
            try:
                if not f.result():
                    fails.append(p)
            except Exception:
                fails.append(p)
            if (i + 1) % 100 == 0:
                print("rendered", i + 1, flush=True)
    print("first-pass fails:", len(fails), flush=True)
    fixed = still = 0
    for mp, pp in jobs:
        if not os.path.exists(pp):
            continue
        r = ratio(pp)
        if r > 2.4:
            rl = pp.replace(".png", "_RL.png")
            if render(mp, rl, rl=True):
                r2 = ratio(rl)
                if 0.35 <= r2 <= 2.1 and abs(r2 - 1) < abs(r - 1):
                    os.replace(rl, pp); fixed += 1
                else:
                    os.remove(rl); still += 1
            else:
                still += 1
    ok = sum(1 for _, p in jobs if os.path.exists(p))
    print("PNG:", ok, "/", len(jobs), "RL-fixed:", fixed, flush=True)

if __name__ == "__main__":
    main()

END FILE

=================================================================
FILE: pipeline/make_links_docx.py
=================================================================
# -*- coding: utf-8 -*-
"""Generate a Word (.docx) version of روابط التحميل.md with clickable hyperlinks, RTL."""
import re
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

MD = "/home/user/روابط التحميل.md"
OUT = "/home/user/روابط التحميل.docx"

def set_rtl(p):
    pPr = p._p.get_or_add_pPr()
    bidi = OxmlElement('w:bidi')
    bidi.set(qn('w:val'), '1')
    pPr.append(bidi)
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT

def add_hyperlink(paragraph, url, text):
    part = paragraph.part
    r_id = part.relate_to(url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True)
    hl = OxmlElement('w:hyperlink')
    hl.set(qn('r:id'), r_id)
    new_run = OxmlElement('w:r')
    rPr = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), '0563C1'); rPr.append(color)
    u = OxmlElement('w:u'); u.set(qn('w:val'), 'single'); rPr.append(u)
    rFonts = OxmlElement('w:rFonts')
    rFonts.set(qn('w:ascii'), 'Calibri'); rFonts.set(qn('w:hAnsi'), 'Calibri')
    rFonts.set(qn('w:cs'), 'Arial'); rPr.append(rFonts)
    sz = OxmlElement('w:sz'); sz.set(qn('w:val'), '20'); rPr.append(sz)
    new_run.append(rPr)
    t = OxmlElement('w:t'); t.text = text
    new_run.append(t)
    hl.append(new_run)
    paragraph._p.append(hl)

def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear'); shd.set(qn('w:fill'), hexcolor)
    tcPr.append(shd)

# ---- parse md table ----
rows = []
for ln in open(MD, encoding="utf-8"):
    ln = ln.strip()
    if ln.startswith("|") and "⬇️" in ln and not ln.startswith("|---") and not ln.startswith("| #"):
        cells = [c.strip() for c in ln.strip("|").split("|")]
        if len(cells) >= 7:
            links = re.findall(r"\[(.*?)\]\((.*?)\)", cells[6])
            rows.append(cells[:6] + [links])

doc = Document()
# base font
style = doc.styles["Normal"]
style.font.name = "Calibri"; style.font.size = Pt(11)
style.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial')

sec = doc.sections[0]
sec.left_margin = Cm(1.5); sec.right_margin = Cm(1.5)

# header identity
p = doc.add_paragraph(); set_rtl(p)
r = p.add_run("الأستاذ : حمزة شعيب / صفحة دروسي")
r.font.size = Pt(11); r.font.color.rgb = RGBColor(0x2E, 0x86, 0xDE); r.bold = True

p = doc.add_paragraph(); set_rtl(p)
r = p.add_run("🔗 روابط التحميل — مخططات الدروس حسب التخصص")
r.font.size = Pt(18); r.bold = True; r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

p = doc.add_paragraph(); set_rtl(p)
r = p.add_run("السنة الدراسية: 2026 · المحتوى: مخططات الدروس (نموذج M9-1 — Word + PDF) لكل تخصص، مضغوطة في ملف ZIP واحد")
r.font.size = Pt(10.5)

p = doc.add_paragraph(); set_rtl(p)
r = p.add_run("اضغط على «⬇️ تحميل» في كل سطر لتنزيل ملفات التخصص مباشرة")
r.font.size = Pt(10.5); r.italic = True; r.font.color.rgb = RGBColor(0x88, 0x88, 0x88)

# table
table = doc.add_table(rows=1, cols=7)
table.style = "Table Grid"
table.alignment = WD_TABLE_ALIGNMENT.CENTER
hdr = table.rows[0].cells
headers = ["#", "التخصص", "المحتوى", "الوحدات / الدروس", "الملفات", "الحجم", "رابط التحميل"]
for i, h in enumerate(headers):
    hdr[i].text = ""
    p = hdr[i].paragraphs[0]; set_rtl(p)
    r = p.add_run(h); r.bold = True; r.font.size = Pt(10.5)
    r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    shade(hdr[i], "2E86DE")

for row in rows:
    cells = table.add_row().cells
    for i in range(6):
        cells[i].text = ""
        p = cells[i].paragraphs[0]; set_rtl(p)
        r = p.add_run(row[i].replace("**", ""))
        r.font.size = Pt(10)
    cells[6].text = ""
    first = True
    for lbl, url in (row[6] if isinstance(row[6], list) else [("⬇️ تحميل", row[6])]):
        p = cells[6].paragraphs[0] if first else cells[6].add_paragraph()
        set_rtl(p)
        add_hyperlink(p, url, lbl)
        first = False

# widths
widths = [Cm(1.0), Cm(5.2), Cm(2.6), Cm(3.0), Cm(1.9), Cm(1.7), Cm(2.4)]
for r_ in table.rows:
    for i, w in enumerate(widths):
        r_.cells[i].width = w

p = doc.add_paragraph(); set_rtl(p)
r = p.add_run(f"\nيُحدَّث هذا الجدول تلقائيًا بعد انتهاء كل دفعة توليد — إجمالي التخصصات المسجلة: {len(rows)}")
r.font.size = Pt(9.5); r.font.color.rgb = RGBColor(0x88, 0x88, 0x88)

doc.save(OUT)
print("saved", OUT, "rows:", len(rows))

END FILE

=================================================================
FILE: pipeline/make_plan_diagrams.py
=================================================================
# -*- coding: utf-8 -*-
"""Bright-color diagrams for the lesson plans (Plans de leçon) — subjects MC2..MQ5."""
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
import numpy as np
import os

OUT = "/home/user/pipeline/plan_images"
os.makedirs(OUT, exist_ok=True)

C_BLUE, C_ORANGE, C_GREEN, C_PURPLE, C_RED, C_YELLOW, C_TEAL = (
    '#2E86DE', '#F97C2B', '#3DDC97', '#7B5EA7', '#E8475F', '#F5C242', '#00B4D8')
BG = '#FDFEFF'

def box(ax, x, y, w, h, text, fc, tc='white', fs=10, bold=True, style='round,pad=0.25'):
    b = FancyBboxPatch((x, y), w, h, boxstyle=style, fc=fc, ec='white', lw=1.5, zorder=3)
    ax.add_patch(b)
    ax.text(x + w / 2, y + h / 2, text, ha='center', va='center', fontsize=fs,
            color=tc, fontweight='bold' if bold else 'normal', zorder=4, wrap=True)

def arrow(ax, x1, y1, x2, y2, color='#555555', lw=2.2, style='-|>'):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle=style, color=color,
                                 lw=lw, mutation_scale=16, zorder=2))

def base_fig(w=10, h=5.2, title=''):
    fig, ax = plt.subplots(figsize=(w, h))
    fig.patch.set_facecolor(BG)
    ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.axis('off')
    if title:
        ax.text(50, 95, title, ha='center', va='center', fontsize=15,
                fontweight='bold', color='#1B3B6F')
        ax.plot([8, 92], [90, 90], color=C_ORANGE, lw=3)
    return fig, ax

def save(fig, name):
    fig.savefig(os.path.join(OUT, name), dpi=140, bbox_inches='tight',
                facecolor=fig.get_facecolor())
    plt.close(fig)
    print('OK', name)

# ============ MC2 Access ============
fig, ax = base_fig(title='Structure d\'une table — بنية الجدول')
box(ax, 20, 62, 60, 14, 'TABLE : Produits', C_BLUE, fs=13)
cols = ['Ref_produit\n(Primaire)', 'Désignation', 'Prix', 'Qte', 'Code_four\n(Étranger)']
for i, c in enumerate(cols):
    box(ax, 20 + i * 12, 42, 11, 14, c, [C_ORANGE, C_TEAL, C_TEAL, C_TEAL, C_PURPLE][i], fs=8)
rows = [['P001', 'Clavier', '2500', '12', 'F01'], ['P002', 'Souris', '900', '30', 'F02']]
for r, row in enumerate(rows):
    for i, v in enumerate(row):
        box(ax, 20 + i * 12, 32 - r * 10, 11, 8, v, '#FFFFFF', tc='#333', fs=8, bold=False, style='square')
ax.text(50, 8, 'Champs (حقول)  •  Enregistrements (سجلات)  •  Clé primaire/étranger',
        ha='center', fontsize=10, color='#555')
save(fig, 'pl_mc2_tables.png')

fig, ax = base_fig(title='Formulaires et États — النماذج والتقارير')
box(ax, 6, 55, 40, 20, 'Formulaire (نموذج)\nإدخال وعرض سجل', C_GREEN, fs=11)
box(ax, 54, 55, 40, 20, 'État / Rapport (تقرير)\nتنسيق وطباعة', C_PURPLE, fs=11)
box(ax, 6, 25, 40, 14, 'Zone de texte • Étiquette\nBouton • Sous-formulaire', C_TEAL, fs=9)
box(ax, 54, 25, 40, 14, 'En-tête • Détail • Pied\nGroupement • Somme', '#5C7AEA', fs=9)
arrow(ax, 46, 62, 54, 62, C_ORANGE)
ax.text(50, 10, 'Table (الجدول) = مصدر البيانات لكليهما', ha='center', fontsize=11, color='#555')
save(fig, 'pl_mc2_formulaires.png')

fig, ax = base_fig(title='Requête de sélection (QBE) — استعلام الاختيار')
box(ax, 30, 72, 40, 12, 'Tables sources (الجداول)', C_BLUE, fs=11)
box(ax, 30, 52, 40, 12, 'Choix des champs (الحقول)', C_TEAL, fs=11)
box(ax, 30, 32, 40, 12, 'Critères (المعايير): <10  •  Between  •  Like', C_ORANGE, fs=10)
box(ax, 30, 12, 40, 12, 'Tri (الترتيب)  →  Exécuter (التشغيل)', C_GREEN, fs=11)
for y1, y2 in [(72, 64), (52, 44), (32, 24)]:
    arrow(ax, 50, y1, 50, y2, '#555')
save(fig, 'pl_mc2_requetes.png')

# ============ MC3 Statistiques ============
np.random.seed(7)
notes = np.clip(np.random.normal(12, 2.5, 200), 0, 20)
fig, ax0 = plt.subplots(1, 2, figsize=(10, 4.4))
fig.patch.set_facecolor(BG)
ax0[0].hist(notes, bins=9, color=C_BLUE, edgecolor='white')
ax0[0].set_title('Histogramme (المدرج التكراري)', color='#1B3B6F', fontweight='bold', fontsize=12)
ax0[0].set_xlabel('Notes', color='#555'); ax0[0].set_ylabel('Effectif', color='#555')
ax0[0].grid(axis='y', alpha=0.3)
sizes = [30, 40, 20, 10]; labels = ['A', 'B', 'C', 'D']
ax0[1].pie(sizes, labels=labels, colors=[C_ORANGE, C_GREEN, C_TEAL, C_PURPLE],
           autopct='%1.0f%%', startangle=90, textprops={'fontweight': 'bold', 'color': 'white'})
ax0[1].set_title('Secteurs (الرسم الدائري)', color='#1B3B6F', fontweight='bold', fontsize=12)
fig.tight_layout()
save(fig, 'pl_mc3_barres.png')

fig, ax2 = plt.subplots(figsize=(10, 4.4))
fig.patch.set_facecolor(BG)
vals, bins, _ = ax2.hist(notes, bins=9, color=C_YELLOW, edgecolor='white', alpha=0.9)
mu, med = notes.mean(), np.median(notes)
mode = bins[np.argmax(vals)]
ax2.axvline(mu, color=C_RED, lw=2.5, label=f'Moyenne = {mu:.1f}')
ax2.axvline(med, color=C_BLUE, lw=2.5, label=f'Médiane = {med:.1f}')
ax2.axvline(mode, color=C_GREEN, lw=2.5, label=f'Mode ≈ {mode:.1f}')
ax2.legend(fontsize=11, facecolor='white'); ax2.grid(axis='y', alpha=0.3)
ax2.set_title('Tendances centrales — النزعة المركزية', color='#1B3B6F', fontweight='bold', fontsize=13)
save(fig, 'pl_mc3_tendance.png')

x = np.random.uniform(1, 10, 30)
y = 2 * x + np.random.normal(0, 2.2, 30)
b1, b0 = np.polyfit(x, y, 1)
r = np.corrcoef(x, y)[0, 1]
fig, ax3 = plt.subplots(figsize=(8.5, 4.6))
fig.patch.set_facecolor(BG)
ax3.scatter(x, y, color=C_PURPLE, s=55, edgecolor='white', zorder=3)
xs = np.linspace(0.5, 10.5, 10)
ax3.plot(xs, b1 * xs + b0, color=C_RED, lw=2.5, label=f'y = {b1:.1f}x + {b0:.1f}   (r = {r:.2f})')
ax3.legend(fontsize=11, facecolor='white')
ax3.set_title('Nuage de points et droite d\'ajustement — مخطط الانتشار وخط الملاءمة',
              color='#1B3B6F', fontweight='bold', fontsize=12)
ax3.grid(alpha=0.3)
save(fig, 'pl_mc3_dispersion.png')

# ============ MC4 Recherche opérationnelle ============
fig, ax = base_fig(title='Graphe — الرسم البياني')
pos = {'A': (15, 55), 'B': (38, 78), 'C': (38, 32), 'D': (65, 55), 'E': (88, 78), 'F': (88, 32)}
edges = [('A', 'B', '4', C_BLUE), ('A', 'C', '2', C_BLUE), ('B', 'D', '5', C_GREEN),
         ('C', 'D', '1', C_GREEN), ('D', 'E', '3', C_ORANGE), ('D', 'F', '6', C_ORANGE),
         ('B', 'C', '3', C_PURPLE)]
for a, b, w, col in edges:
    x1, y1 = pos[a]; x2, y2 = pos[b]
    ax.plot([x1, x2], [y1, y2], color=col, lw=2.6, zorder=1)
    ax.text((x1 + x2) / 2, (y1 + y2) / 2 + 3, w, fontsize=11, color=col, fontweight='bold')
for n, (x, y) in pos.items():
    ax.add_patch(plt.Circle((x, y), 6.5, color=C_RED, zorder=3))
    ax.text(x, y, n, ha='center', va='center', fontsize=13, color='white', fontweight='bold', zorder=4)
ax.text(50, 8, 'Sommets (رؤوس) • Arcs/Arêtes (أقواس/حواف) • Poids (أوزان)',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mc4_graphe.png')

fig, ax = base_fig(title='Chemin optimal (Ford) — المسار الأمثل')
steps = ['Initialisation\n(البداية): 0, ∞, ∞...', 'Itération 1\n(تثبيت الرؤوس)', 'Itération 2\n(تحديث القيم)',
         'Stabilisation\n(الاستقرار)', 'Chemin optimal\n(المسار الأمثل)']
for i, s in enumerate(steps):
    box(ax, 4 + i * 19.2, 45, 17, 22, s, [C_BLUE, C_TEAL, C_GREEN, C_ORANGE, C_RED][i], fs=8.5)
    if i < 4:
        arrow(ax, 4 + i * 19.2 + 17, 56, 4 + (i + 1) * 19.2, 56, '#555')
ax.text(50, 22, 'Valeur optimale: min des distances successives — القيمة المثلى: أقل مسافة',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mc4_chemins.png')

fig, ax = base_fig(title='PERT / Chemin critique — المسار الحرج')
nodes = {'1': (10, 55), '2': (30, 55), '3': (52, 75), '4': (52, 35), '5': (75, 55), '6': (93, 55)}
crit = [('1', '2', '3'), ('2', '3', '4'), ('3', '5', '5'), ('5', '6', '2')]
other = [('2', '4', '2'), ('4', '5', '4')]
for a, b, w in crit:
    x1, y1 = nodes[a]; x2, y2 = nodes[b]
    ax.plot([x1, x2], [y1, y2], color=C_RED, lw=4, zorder=1)
    ax.text((x1 + x2) / 2, (y1 + y2) / 2 + 4, w, fontsize=12, color=C_RED, fontweight='bold')
for a, b, w in other:
    x1, y1 = nodes[a]; x2, y2 = nodes[b]
    ax.plot([x1, x2], [y1, y2], color=C_BLUE, lw=2.2, ls='--', zorder=1)
    ax.text((x1 + x2) / 2, (y1 + y2) / 2 - 8, w, fontsize=12, color=C_BLUE, fontweight='bold')
for n, (x, y) in nodes.items():
    ax.add_patch(plt.Circle((x, y), 5.5, color='#1B3B6F', zorder=3))
    ax.text(x, y, n, ha='center', va='center', fontsize=12, color='white', fontweight='bold', zorder=4)
ax.text(50, 12, 'Le chemin critique (المسار الحرج) détermine la durée du projet',
        ha='center', fontsize=11, color=C_RED, fontweight='bold')
save(fig, 'pl_mc4_pert.png')

# ============ MC5 Méthodologie ============
fig, ax = base_fig(title='Structure du mémoire — هيكل المذكرة')
items = [('Page de garde\nالغلاف', C_BLUE), ('Résumé + Intro\nملخص + مقدمة', C_TEAL),
         ('Chapitres 1-2\nالإطار النظري', C_GREEN), ('Étude de cas\nالدراسة الميدانية', C_ORANGE),
         ('Conclusion\nالخاتمة', C_PURPLE), ('Bibliographie\nالمراجع', C_RED)]
for i, (t, c) in enumerate(items):
    box(ax, 8 + i * 14.8, 55, 13, 22, t, c, fs=8)
    if i < 5:
        arrow(ax, 8 + i * 14.8 + 13, 66, 8 + (i + 1) * 14.8, 66, '#555')
box(ax, 25, 22, 50, 16, 'Annexes (الملاحق): questionnaires, tableaux, captures',
    '#5C7AEA', fs=10)
ax.text(50, 8, 'Chaque partie répond à la problématique — كل فصل يجيب عن الإشكالية',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mc5_memoire.png')

fig, ax = base_fig(title='Démarche de recherche — منهجية البحث')
steps = [('Thème\nالموضوع', C_BLUE), ('Problématique\nالإشكالية', C_RED),
         ('Hypothèses\nالفرضيات', C_ORANGE), ('Collecte\nجمع المعلومات', C_TEAL),
         ('Analyse\nالتحليل', C_GREEN), ('Conclusion\nالاستنتاج', C_PURPLE)]
for i, (t, c) in enumerate(steps):
    box(ax, 5 + i * 15.5, 52, 13, 22, t, c, fs=9)
    if i < 5:
        arrow(ax, 5 + i * 15.5 + 13, 63, 5 + (i + 1) * 15.5, 63, '#555')
arrow(ax, 92, 52, 8, 52, '#999', style='-|>', lw=1.8)
ax.text(50, 30, 'Validation / Réfutation des hypothèses — التحقق من الفرضيات',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mc5_demarche.png')

# ============ MQ1 SGBDR ============
fig, ax = base_fig(title='MCD Entité-Association — نموذج المفاهيم')
box(ax, 8, 60, 24, 16, 'CLIENT\n(Identifiant: NumCli)', C_BLUE, fs=10)
box(ax, 62, 60, 28, 16, 'COMMANDE\n(NumCmd, Date)', C_GREEN, fs=10)
box(ax, 34, 22, 28, 16, 'PRODUIT\n(Ref, Désignation)', C_PURPLE, fs=10)
ax.add_patch(mpatches.Ellipse((52, 58), 18, 10, fc=C_ORANGE, ec='white', lw=1.5, zorder=3))
ax.text(52, 58, 'passer', ha='center', va='center', fontsize=10, color='white', fontweight='bold', zorder=4)
ax.add_patch(mpatches.Ellipse((58, 38), 18, 10, fc=C_RED, ec='white', lw=1.5, zorder=3))
ax.text(58, 38, 'contenir', ha='center', va='center', fontsize=10, color='white', fontweight='bold', zorder=4)
ax.plot([32, 44], [66, 60], color='#555', lw=2)
ax.plot([60, 64], [58, 52], color='#555', lw=2)
ax.plot([48, 50], [38, 34], color='#555', lw=2)
ax.text(36, 72, '(1,N)', fontsize=11, color='#333', fontweight='bold')
ax.text(62, 47, '(0,N)', fontsize=11, color='#333', fontweight='bold')
ax.text(50, 8, 'Entité (كيان) • Association (علاقة) • Cardinalités (العددية)',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq1_mcd.png')

fig, ax = base_fig(title='Passage MCD → MLD — الانتقال إلى النموذج المنطقي')
box(ax, 4, 62, 22, 18, 'CLIENT\nNumCli (PK)\nNom, Ville', C_BLUE, fs=8.5)
box(ax, 38, 62, 24, 18, 'COMMANDE\nNumCmd (PK)\nNumCli (FK), Date', C_GREEN, fs=8.5)
box(ax, 72, 62, 24, 18, 'PRODUIT\nRef (PK)\nDésignation, Prix', C_PURPLE, fs=8.5)
box(ax, 38, 26, 24, 18, 'LIGNE\n(NumCmd, Ref) PK\nQuantité', C_ORANGE, fs=8.5)
arrow(ax, 26, 71, 38, 71, C_RED); arrow(ax, 62, 71, 72, 71, C_RED)
arrow(ax, 50, 62, 50, 44, C_RED)
ax.text(50, 10, 'Règles de passage: 1,N → clé étrangère  •  N,P → table de jonction',
        ha='center', fontsize=10.5, color='#555')
save(fig, 'pl_mq1_mld.png')

fig, ax = base_fig(title='Formes normales — الصيغ المعيارية')
lv = [('1FN', 'Valeurs atomiques\nقيم ذرّية', C_BLUE), ('2FN', 'Pas de dépendance partielle\nلا اتصال جزئي', C_TEAL),
      ('3FN', 'Pas de dépendance transitive\nلا اتصال تعددي', C_GREEN), ('BCNF', 'Tout déterminant = clé\nكل محدِّد مفتاح', C_PURPLE)]
for i, (t, s, c) in enumerate(lv):
    box(ax, 6 + i * 23.5, 48, 20, 26, t + '\n' + s, c, fs=8.5)
    if i < 3:
        arrow(ax, 6 + i * 23.5 + 20, 61, 6 + (i + 1) * 23.5, 61, '#555')
ax.text(50, 22, 'Décomposition sans perte — التفكيك دون فقدان معلومات', ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq1_fn.png')

fig, ax = base_fig(title='SGBD : rôle et fonctions — دور النظام ووظائفه')
fns = [('DDL\nتعريف', C_BLUE), ('DQL\nاستعلام', C_TEAL), ('DML\nتعامل', C_GREEN),
       ('DCL\nصلاحيات', C_ORANGE), ('Backup\nاسترجاع', C_PURPLE)]
for i, (t, c) in enumerate(fns):
    box(ax, 6 + i * 18.8, 55, 16, 20, t, c, fs=10)
box(ax, 25, 22, 50, 16, 'SGBDR ← Tables (Relations) + SQL', C_RED, fs=12)
ax.text(50, 8, 'Base de données = données organisées  •  SGBD = gestionnaire',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq1_sgbdr.png')

# ============ MQ2 Delphi ============
fig, ax = base_fig(title='EDI Delphi — بيئة التطوير')
box(ax, 4, 62, 30, 22, 'Concepteur de fiche\nمصمم النموذج', C_BLUE, fs=10)
box(ax, 37, 62, 26, 22, 'Object Inspector\nفاحص الخصائص', C_ORANGE, fs=10)
box(ax, 66, 62, 30, 22, 'Palette de composants\nلوحة المكونات', C_GREEN, fs=10)
box(ax, 4, 30, 44, 22, 'Éditeur de code (Pascal)\nمحرر الشيفرة', C_PURPLE, fs=10)
box(ax, 52, 30, 44, 22, 'Explorateur de projet\nمستكشف المشروع (.dpr, .pas, .dfm)', '#5C7AEA', fs=10)
ax.text(50, 12, 'F9 = Exécuter  •  F12 = Fiche ↔ Code  •  Ctrl+S = Sauvegarder',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq2_edi.png')

fig, ax = base_fig(title='Chaîne d\'accès aux données — سلسلة الوصول للبيانات')
chain = [('TTable / TQuery\nالجدول/الاستعلام', C_BLUE), ('TDataSource\nمصدر البيانات', C_ORANGE),
         ('TDBGrid\nالعرض', C_GREEN), ('TDBEdit\nالتحرير', C_TEAL),
         ('TDBNavigator\nالتنقل', C_PURPLE)]
for i, (t, c) in enumerate(chain):
    box(ax, 3 + i * 19.2, 52, 17, 22, t, c, fs=8)
    if i < 4:
        arrow(ax, 3 + i * 19.2 + 17, 63, 3 + (i + 1) * 19.2, 63, '#555')
box(ax, 20, 20, 60, 14, 'Append → Edit → Post → Delete (معاملات السجلات)', C_RED, fs=11)
save(fig, 'pl_mq2_chaine.png')

fig, ax = base_fig(title='QuickReport — نطاقات التقرير')
bands = [('PageHeader / Title', 'رأس التقرير', C_BLUE), ('GroupHeader', 'ترويسة المجموعة', C_TEAL),
         ('Detail', 'سطر البيانات (يتكرر)', C_GREEN), ('GroupFooter', 'مجاميع المجموعة', C_ORANGE),
         ('PageFooter', 'تذييل الصفحة', C_PURPLE)]
for i, (fr, ar, c) in enumerate(bands):
    box(ax, 15, 78 - i * 15, 70, 11, f'{fr}  —  {ar}', c, fs=10)
ax.text(50, 5, 'QRLabel • QRDBText • QRExpr (SUM) • QRSysData', ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq2_quickreport.png')

# ============ MQ3 SQL Server ============
fig, ax = base_fig(title='Architecture SQL Server — معمارية الخادم')
box(ax, 32, 74, 36, 12, 'Applications (Delphi, VB, web...)', C_PURPLE, fs=10)
box(ax, 32, 56, 36, 12, 'Services du moteur (MSSQLServer, Agent)', C_BLUE, fs=10)
box(ax, 8, 32, 38, 14, 'Bases utilisateur\n(الجداول، العروض، الإجراءات)', C_GREEN, fs=10)
box(ax, 54, 32, 38, 14, 'Bases système\n(master, model, msdb, tempdb)', C_ORANGE, fs=10)
box(ax, 32, 12, 36, 12, 'Fichiers: MDF (données) + LDF (journal)', C_RED, fs=10)
arrow(ax, 50, 74, 50, 68); arrow(ax, 40, 56, 32, 46); arrow(ax, 60, 56, 68, 46)
arrow(ax, 50, 32, 50, 24)
save(fig, 'pl_mq3_arch.png')

fig, ax = base_fig(title='DDL • DML • DCL — عائلات أوامر T-SQL')
box(ax, 6, 55, 27, 24, 'DDL (Definition)\nCREATE\nALTER\nDROP', C_BLUE, fs=10)
box(ax, 36.5, 55, 27, 24, 'DML (Manipulation)\nSELECT • INSERT\nUPDATE • DELETE', C_GREEN, fs=10)
box(ax, 67, 55, 27, 24, 'DCL (Control)\nGRANT\nDENY\nREVOKE', C_ORANGE, fs=10)
box(ax, 25, 22, 50, 14, 'Outils: Query Analyzer • OSQL • scripts .sql', C_PURPLE, fs=11)
save(fig, 'pl_mq3_tsql.png')

fig, ax = base_fig(title='Objets de base de données — كائنات القاعدة')
objs = [('Tables', 'الجداول', C_BLUE), ('Vues', 'العروض', C_TEAL),
        ('Index', 'الفهارس', C_GREEN), ('Procédures', 'الإجراءات', C_ORANGE),
        ('Triggers', 'المشغّلات', C_PURPLE), ('Fonctions', 'الدوال', C_RED)]
for i, (fr, ar, c) in enumerate(objs):
    box(ax, 4 + i * 15.8, 52, 13.5, 24, f'{fr}\n{ar}', c, fs=9)
box(ax, 22, 20, 56, 14, 'Contraintes: PK • FK • CHECK • UNIQUE • NOT NULL', '#5C7AEA', fs=11)
save(fig, 'pl_mq3_objets.png')

# ============ MQ4 Administration ============
fig, ax = base_fig(title='Stratégie de sauvegarde — استراتيجية النسخ الاحتياطي')
days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
for i, d in enumerate(days):
    typ = 'Complète' if i == 0 else ('Diff.' if i < 5 else 'Journal')
    c = C_BLUE if i == 0 else (C_GREEN if i < 5 else C_ORANGE)
    box(ax, 6 + i * 13.3, 58, 11.5, 20, f'{d}\n{typ}\n01', c, fs=8.5)
box(ax, 15, 26, 32, 14, 'SQL Agent Jobs\n(الجدولة)', C_PURPLE, fs=10)
box(ax, 53, 26, 32, 14, 'Vérification RESTORE\n(اختبار الاستعادة)', C_RED, fs=10)
ax.text(50, 10, 'Copie hors site + rotation des supports — نسخ خارج الموقع',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq4_sauvegarde.png')

fig, ax = base_fig(title='Restauration — ترتيب الاستعادة')
steps = [('Sauvegarde\ncomplète', C_BLUE), ('Sauvegarde\ndifférentielle', C_GREEN),
         ('Journaux\n(LDF)', C_ORANGE), ('RECOVERY\n(الاستقرار)', C_RED)]
for i, (t, c) in enumerate(steps):
    box(ax, 8 + i * 22, 50, 18, 22, t, c, fs=9.5)
    if i < 3:
        arrow(ax, 8 + i * 22 + 18, 61, 8 + (i + 1) * 22, 61, '#555')
ax.text(50, 28, 'WITH NORECOVERY (بين الخطوات)  •  WITH RECOVERY (الأخيرة)',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq4_restau.png')

fig, ax = base_fig(title='Autorisations — الصلاحيات')
box(ax, 10, 58, 24, 20, 'GRANT\nمنح ✅', C_GREEN, fs=12)
box(ax, 38, 58, 24, 20, 'DENY\nرفض ⛔', C_RED, fs=12)
box(ax, 66, 58, 24, 20, 'REVOKE\nسلب 🔄', C_ORANGE, fs=12)
box(ax, 20, 26, 60, 14, 'DENY يغلب GRANT — الرفض الصريح مطلق', C_PURPLE, fs=11)
save(fig, 'pl_mq4_securite.png')

# ============ MQ5 Delphi réseau ============
fig, ax = base_fig(title='Architectures 2 et 3 niveaux — المعماريتان')
box(ax, 6, 62, 38, 16, 'Client (Fat)\nواجهة + منطق الأعمال', C_BLUE, fs=10)
box(ax, 6, 36, 38, 14, 'Serveur de données\n(قاعدة البيانات)', C_GREEN, fs=10)
arrow(ax, 25, 62, 25, 50, C_RED)
ax.text(25, 84, '2 niveaux', ha='center', fontsize=13, color='#1B3B6F', fontweight='bold')
box(ax, 56, 68, 38, 12, 'Présentation (Delphi)', C_TEAL, fs=9.5)
box(ax, 56, 50, 38, 12, 'Traitement (DCOM / COM+)', C_ORANGE, fs=9.5)
box(ax, 56, 32, 38, 12, 'Données (InterBase / SQL Server)', C_PURPLE, fs=9.5)
arrow(ax, 75, 68, 75, 62); arrow(ax, 75, 50, 75, 44)
ax.text(75, 84, '3 niveaux', ha='center', fontsize=13, color='#1B3B6F', fontweight='bold')
save(fig, 'pl_mq5_arch.png')

fig, ax = base_fig(title='InterBase Client/Serveur + ADO — الاتصال بالخادم')
box(ax, 30, 72, 40, 12, 'Application Delphi (العميل)', C_BLUE, fs=11)
box(ax, 30, 52, 40, 12, 'ADO / IBDatabase (الموصّلات)', C_ORANGE, fs=11)
box(ax, 30, 32, 40, 12, 'InterBase Server / SQL Server (الخادم)', C_GREEN, fs=11)
box(ax, 30, 12, 40, 12, 'Base .gdb / .mdf + journal (الملفات)', C_PURPLE, fs=11)
for y1, y2 in [(72, 64), (52, 44), (32, 24)]:
    arrow(ax, 50, y1, 50, y2, '#555')
ax.text(50, 4, 'Commit / Rollback (معاملات آمنة)', ha='center', fontsize=11, color=C_RED)
save(fig, 'pl_mq5_interbase.png')

fig, ax = base_fig(title='DCOM + Verrouillage — المشاركة والقفل')
box(ax, 8, 60, 24, 18, 'Client A\n(طلب تعديل)', C_BLUE, fs=10)
box(ax, 68, 60, 24, 18, 'Client B\n(طلب تعديل)', C_TEAL, fs=10)
box(ax, 38, 60, 24, 18, 'Composant DCOM\n(الخادم المشترك)', C_ORANGE, fs=10)
arrow(ax, 32, 69, 38, 69, C_RED); arrow(ax, 62, 69, 68, 69, C_RED)
box(ax, 14, 28, 32, 16, 'Optimiste\n(تفاؤلي)', C_GREEN, fs=11)
box(ax, 54, 28, 32, 16, 'Pessimiste\n(تشاؤمي)', C_PURPLE, fs=11)
ax.text(50, 12, 'Gestion des conflits: message + retry — معالجة التعارض',
        ha='center', fontsize=11, color='#555')
save(fig, 'pl_mq5_dcom.png')

print('ALL DIAGRAMS DONE')

END FILE

=================================================================
FILE: pipeline/memo_lib.py
=================================================================
# -*- coding: utf-8 -*-
"""Rendering library: builds RTL Arabic DOCX and PDF lesson memos."""
import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

BLUE = "1F4E79"
BLUE2 = "2E75B6"
FONT = "Arial"
TEACHER = "حمزة شعيب"
BRAND = "صفحة دروسي"
CENTER = WD_ALIGN_PARAGRAPH.CENTER
RIGHT = WD_ALIGN_PARAGRAPH.RIGHT
# Arabic: natural right alignment — avoid stretched justification gaps
JUSTIFY = RIGHT

# ------------------------------------------------------------------ DOCX helpers
def _set_run(r, size=12, bold=False, color=None, italic=False):
    r.font.name = FONT
    r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    if color:
        r.font.color.rgb = RGBColor.from_string(color)
    rPr = r._r.get_or_add_rPr()
    rFonts = rPr.find(qn('w:rFonts'))
    if rFonts is None:
        rFonts = OxmlElement('w:rFonts')
        rPr.append(rFonts)
    rFonts.set(qn('w:ascii'), FONT)
    rFonts.set(qn('w:hAnsi'), FONT)
    rFonts.set(qn('w:cs'), FONT)
    rFonts.set(qn('w:eastAsia'), FONT)
    szCs = OxmlElement('w:szCs')
    szCs.set(qn('w:val'), str(int(size * 2)))
    rPr.append(szCs)

def rtl(p, align=RIGHT):
    pPr = p._p.get_or_add_pPr()
    pPr.append(OxmlElement('w:bidi'))
    p.alignment = align
    return p

def para(doc, text, size=12, bold=False, color=None, align=RIGHT, space_after=6, italic=False):
    p = doc.add_paragraph()
    rtl(p, align)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.space_before = Pt(2)
    r = p.add_run(text)
    _set_run(r, size=size, bold=bold, color=color, italic=italic)
    return p

def heading(doc, text, level=1):
    p = doc.add_paragraph()
    rtl(p)
    p.paragraph_format.space_before = Pt(14 if level == 1 else 10)
    p.paragraph_format.space_after = Pt(6)
    if level == 1:
        pPr = p._p.get_or_add_pPr()
        pBdr = OxmlElement('w:pBdr')
        bottom = OxmlElement('w:bottom')
        bottom.set(qn('w:val'), 'single')
        bottom.set(qn('w:sz'), '12')
        bottom.set(qn('w:space'), '4')
        bottom.set(qn('w:color'), BLUE2)
        pBdr.append(bottom)
        pPr.append(pBdr)
    r = p.add_run(text)
    _set_run(r, size=16 if level == 1 else 13, bold=True, color=BLUE if level == 1 else BLUE2)
    return p

def bullet(doc, text, size=12):
    p = doc.add_paragraph()
    rtl(p)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.right_indent = Cm(0.7)
    r = p.add_run("•  " + text)
    _set_run(r, size=size)
    return p

def numbered(doc, n, text, size=12):
    p = doc.add_paragraph()
    rtl(p)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.right_indent = Cm(0.7)
    r = p.add_run(f"{n}.  " + text)
    _set_run(r, size=size)
    return p

def shade_cell(cell, color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:fill'), color)
    tcPr.append(shd)

def make_table(doc, header, rows, col_widths=None, font_size=11):
    table = doc.add_table(rows=1, cols=len(header))
    table.style = 'Table Grid'
    tblPr = table._tbl.tblPr
    tblPr.append(OxmlElement('w:bidiVisual'))
    for i, h in enumerate(header):
        cell = table.rows[0].cells[i]
        cell.text = ""
        p = cell.paragraphs[0]
        rtl(p, CENTER)
        r = p.add_run(h)
        _set_run(r, size=font_size, bold=True, color="FFFFFF")
        shade_cell(cell, BLUE)
    for row in rows:
        cells = table.add_row().cells
        for i, val in enumerate(row):
            cells[i].text = ""
            p = cells[i].paragraphs[0]
            v = str(val).strip()
            rtl(p, CENTER if v.isdigit() else RIGHT)
            r = p.add_run(str(val))
            _set_run(r, size=font_size)
    if col_widths:
        for row in table.rows:
            for i, w in enumerate(col_widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(4)
    return table

def add_image(doc, path, caption=None, width_cm=15):
    p = doc.add_paragraph()
    p.alignment = CENTER
    run = p.add_run()
    run.add_picture(path, width=Cm(width_cm))
    if caption:
        para(doc, caption, size=10, italic=True, align=CENTER, color="595959")

def note_box(doc, text, title="ملاحظة"):
    table = doc.add_table(rows=1, cols=1)
    table.style = 'Table Grid'
    table._tbl.tblPr.append(OxmlElement('w:bidiVisual'))
    cell = table.rows[0].cells[0]
    shade_cell(cell, "FFF2CC")
    cell.text = ""
    p = cell.paragraphs[0]
    rtl(p)
    r = p.add_run(title + ": ")
    _set_run(r, size=11, bold=True, color="7F6000")
    r2 = p.add_run(text)
    _set_run(r2, size=11)
    doc.add_paragraph().paragraph_format.space_after = Pt(4)

def add_footer(doc, lesson_num, title_fr):
    section = doc.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2)
    section.right_margin = Cm(2)
    footer = section.footer
    p = footer.paragraphs[0]
    rtl(p, CENTER)
    r = p.add_run(f"MC1 — Réseau informatique  |  الحصة رقم {lesson_num}  |  {title_fr}  |  صفحة ")
    _set_run(r, size=9, color="808080")
    fldChar1 = OxmlElement('w:fldChar'); fldChar1.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = 'PAGE'
    fldChar2 = OxmlElement('w:fldChar'); fldChar2.set(qn('w:fldCharType'), 'end')
    for el in (fldChar1, instr, fldChar2):
        rr = p.add_run(); rr._r.append(el); _set_run(rr, size=9, color="808080")

def add_page_header(section):
    """Header: teacher name top-right, brand top-left, thin rule below (RTL)."""
    hdr = section.header
    hdr.paragraphs[0].text = ""
    t = hdr.add_table(rows=1, cols=2, width=Cm(17))
    t.autofit = False
    tblPr = t._tbl.tblPr
    tblPr.append(OxmlElement('w:bidiVisual'))
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'right', 'insideH', 'insideV'):
        el = OxmlElement(f'w:{edge}')
        el.set(qn('w:val'), 'none')
        borders.append(el)
    b = OxmlElement('w:bottom')
    b.set(qn('w:val'), 'single')
    b.set(qn('w:sz'), '6')
    b.set(qn('w:space'), '2')
    b.set(qn('w:color'), BLUE2)
    borders.append(b)
    tblPr.append(borders)
    c_right, c_left = t.rows[0].cells  # bidiVisual: first cell renders at RIGHT
    c_right.width = Cm(10)
    c_left.width = Cm(7)
    p = c_right.paragraphs[0]
    rtl(p, RIGHT)
    r = p.add_run("الأستاذ : " + TEACHER)
    _set_run(r, size=10, bold=True, color=BLUE)
    p2 = c_left.paragraphs[0]
    pPr = p2._p.get_or_add_pPr()
    pPr.append(OxmlElement('w:bidi'))
    p2.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r2 = p2.add_run(BRAND)
    _set_run(r2, size=10, bold=True, color=BLUE2)

def setup_docx(doc, subject_label):
    """Page setup + running header (teacher/brand) + footer with subject label."""
    section = doc.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2)
    section.right_margin = Cm(2)
    add_page_header(section)
    p = section.footer.paragraphs[0]
    rtl(p, CENTER)
    r = p.add_run(f"{subject_label}  |  مذكرة بيداغوجية — INFEP  |  السنة الدراسية 2026  |  صفحة ")
    _set_run(r, size=9, color="808080")
    fldChar1 = OxmlElement('w:fldChar'); fldChar1.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = 'PAGE'
    fldChar2 = OxmlElement('w:fldChar'); fldChar2.set(qn('w:fldCharType'), 'end')
    for el in (fldChar1, instr, fldChar2):
        rr = p.add_run(); rr._r.append(el); _set_run(rr, size=9, color="808080")

def render_blocks_docx(doc, blocks, img_dir):
    counter = 0
    for block in blocks:
        kind = block[0]
        if kind == "n":
            counter += 1
            numbered(doc, counter, block[1])
            continue
        counter = 0
        if kind == "h2":
            heading(doc, block[1], 2)
        elif kind == "p":
            para(doc, block[1], align=JUSTIFY)
        elif kind == "b":
            bullet(doc, block[1])
        elif kind == "t":
            make_table(doc, block[1], block[2])
        elif kind == "img":
            add_image(doc, os.path.join(img_dir, block[1]), block[2])
        elif kind == "note":
            note_box(doc, block[1])

# ------------------------------------------------------------------ PDF helpers
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                Image, PageBreak, HRFlowable)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import arabic_reshaper
from bidi.algorithm import get_display
from xml.sax.saxutils import escape
from PIL import Image as PILImage

pdfmetrics.registerFont(TTFont('DVS', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVS-B', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('DVS-I', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVS-BI', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))

def ar(t):
    return escape(get_display(arabic_reshaper.reshape(str(t))))

S = {
    'title': ParagraphStyle('title', fontName='DVS-B', fontSize=20, leading=27, alignment=TA_CENTER,
                            textColor=colors.HexColor('#1F4E79'), spaceAfter=8),
    'subtitle': ParagraphStyle('subtitle', fontName='DVS', fontSize=13, leading=19, alignment=TA_CENTER,
                               textColor=colors.HexColor('#2E75B6'), spaceAfter=5),
    'cover': ParagraphStyle('cover', fontName='DVS', fontSize=12, leading=18, alignment=TA_CENTER, spaceAfter=4),
    'h1': ParagraphStyle('h1', fontName='DVS-B', fontSize=15, leading=21, alignment=TA_RIGHT,
                         textColor=colors.HexColor('#1F4E79'), spaceBefore=14, spaceAfter=6),
    'h2': ParagraphStyle('h2', fontName='DVS-B', fontSize=12.5, leading=18, alignment=TA_RIGHT,
                         textColor=colors.HexColor('#2E75B6'), spaceBefore=10, spaceAfter=4),
    'body': ParagraphStyle('body', fontName='DVS', fontSize=11, leading=18, alignment=TA_RIGHT, spaceAfter=5),
    'bullet': ParagraphStyle('bullet', fontName='DVS', fontSize=11, leading=17, alignment=TA_RIGHT,
                             spaceAfter=3, rightIndent=14),
    'cell': ParagraphStyle('cell', fontName='DVS', fontSize=9.5, leading=14, alignment=TA_RIGHT),
    'celln': ParagraphStyle('celln', fontName='DVS', fontSize=9.5, leading=14, alignment=TA_CENTER),
    'cellc': ParagraphStyle('cellc', fontName='DVS-B', fontSize=9.5, leading=14, alignment=TA_CENTER,
                            textColor=colors.white),
    'caption': ParagraphStyle('caption', fontName='DVS-I', fontSize=9, leading=13, alignment=TA_CENTER,
                               textColor=colors.HexColor('#595959'), spaceAfter=8, spaceBefore=3),
    'note': ParagraphStyle('note', fontName='DVS', fontSize=10.5, leading=16, alignment=TA_RIGHT),
}

def pdf_table(header, rows, avail_width=17 * cm):
    n = len(header)
    data = [[Paragraph(ar(h), S['cellc']) for h in reversed(header)]]
    for row in rows:
        cells = []
        for v in reversed(row):
            sv = str(v).strip()
            cells.append(Paragraph(ar(v), S['celln'] if sv.isdigit() else S['cell']))
        data.append(cells)
    t = Table(data, colWidths=[avail_width / n] * n, repeatRows=1)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#BFBFBF')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F2F6FB')]),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    return t

def pdf_note(text):
    inner = [[Paragraph(ar("ملاحظة: ") + ar(text), S['note'])]]
    t = Table(inner, colWidths=[17 * cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#FFF2CC')),
        ('BOX', (0, 0), (-1, -1), 0.7, colors.HexColor('#BF9000')),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    return t

def pdf_image(path, caption=None, max_width=16 * cm):
    with PILImage.open(path) as im:
        w, h = im.size
    aspect = h / w
    width = max_width
    height = width * aspect
    flow = [Image(path, width=width, height=height)]
    if caption:
        flow.append(Paragraph(ar(caption), S['caption']))
    return flow

def render_blocks_pdf(blocks, img_dir, story):
    counter = 0
    for block in blocks:
        kind = block[0]
        if kind == "n":
            counter += 1
            story.append(Paragraph(ar(f"{counter}.  {block[1]}"), S['bullet']))
            continue
        counter = 0
        if kind == "h2":
            story.append(Paragraph(ar(block[1]), S['h2']))
        elif kind == "p":
            story.append(Paragraph(ar(block[1]), S['body']))
        elif kind == "b":
            story.append(Paragraph(ar("•  " + block[1]), S['bullet']))
        elif kind == "t":
            story.append(pdf_table(block[1], block[2]))
            story.append(Spacer(1, 6))
        elif kind == "img":
            story.extend(pdf_image(os.path.join(img_dir, block[1]), block[2]))
        elif kind == "note":
            story.append(pdf_note(block[1]))
            story.append(Spacer(1, 6))

def make_onpage(lesson_num, title_fr):
    def onpage(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor('#2E75B6'))
        canvas.setLineWidth(0.7)
        canvas.line(2 * cm, A4[1] - 1.4 * cm, A4[0] - 2 * cm, A4[1] - 1.4 * cm)
        canvas.setFont('DVS', 8)
        canvas.setFillColor(colors.HexColor('#808080'))
        txt = ar(f"MC1 — Réseau informatique | الحصة رقم {lesson_num} | {title_fr}")
        canvas.drawCentredString(A4[0] / 2, 1.15 * cm, txt)
        canvas.drawRightString(A4[0] - 2 * cm, 1.15 * cm, str(doc.page))
        canvas.restoreState()
    return onpage

def make_onpage2(subject_label):
    """Running header: teacher top-right, brand top-left, rule below; footer: subject + page."""
    def onpage(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor('#2E75B6'))
        canvas.setLineWidth(0.7)
        # header rule + header text
        canvas.line(2 * cm, A4[1] - 2.05 * cm, A4[0] - 2 * cm, A4[1] - 2.05 * cm)
        canvas.setFont('DVS-B', 9)
        canvas.setFillColor(colors.HexColor('#1F4E79'))
        canvas.drawRightString(A4[0] - 2 * cm, A4[1] - 1.7 * cm, ar("الأستاذ : " + TEACHER))
        canvas.setFillColor(colors.HexColor('#2E75B6'))
        canvas.drawString(2 * cm, A4[1] - 1.7 * cm, ar(BRAND))
        # footer
        canvas.setFont('DVS', 8)
        canvas.setFillColor(colors.HexColor('#808080'))
        txt = ar(f"{subject_label} | مذكرة بيداغوجية — INFEP | السنة الدراسية 2026")
        canvas.drawCentredString(A4[0] / 2, 1.15 * cm, txt)
        canvas.drawRightString(A4[0] - 2 * cm, 1.15 * cm, str(doc.page))
        canvas.restoreState()
    return onpage

END FILE

=================================================================
FILE: pipeline/parse_subjects.py
=================================================================
# -*- coding: utf-8 -*-
"""Parse the 9 uploaded memo PDFs into structured subject/session data."""
import re, json, glob, os

def norm(t):
    return re.sub(r'\s+', ' ', t).strip()

subjects = []
for f in sorted(glob.glob('/home/user/extract_*.txt')):
    name = os.path.basename(f)[8:-4]
    if name == 'MC1_Reseauinformatique':
        continue
    raw = open(f).read()
    txt = norm(raw)

    subj = {'file': name}

    m = re.search(r'المادة\s+([A-Z]{2}\d+)\s+(.+?)\s+الفئة', txt)
    if m:
        subj['code'] = m.group(1)
        subj['short'] = m.group(2).strip()
    m = re.search(r'الفئة:\s*([A-Za-z() ]+)\|', txt)
    if m:
        subj['cat'] = m.group(1).strip()
    m = re.search(r'الحجم\s*:\s*(\d+)\s*سا', txt)
    if m:
        subj['total_h'] = int(m.group(1))
    m = re.search(r'الكفاءة المستهدفة:\s*(.+?)\s*الوضعية الإدماجية', txt.replace('اإل','ال').replace('اإل','ال'))
    # Arabic text is jumbled; capture raw and clean later
    m = re.search(r'الكفاءة المستهدفة:\s*(.{20,260}?)\s*الوضعية', txt)
    if m:
        subj['competency_raw'] = m.group(1)
    m = re.search(r'الوضعية الإدماجية:\s*(.{5,200}?)\s*📝', txt)
    if m:
        subj['integration_raw'] = m.group(1)

    # sessions
    cards = re.split(r'بطاقة الحصة التقنية\s*—\s*الحصة رقم\s*(\d+)', txt)
    sessions = []
    for i in range(1, len(cards) - 1, 2):
        num = int(cards[i])
        body = cards[i + 1]
        s = {'num': num}
        m = re.search(r'عنوان درس الحصة(.+?)رقم الحصة', body)
        if m:
            s['title'] = norm(m.group(1))
        m = re.search(r'المدة الزمنية\s*(\d+)\s*\+\s*سا نظري\s*(\d+)\s*=\s*سا تطبيقي\s*(\d+)\s*سا', body)
        if not m:
            m = re.search(r'المدة الزمنية\s*(\d+).*?نظري\s*(\d+).*?تطبيقي\s*(\d+)\s*سا', body)
        if m:
            s['th'] = int(m.group(1)); s['tp'] = int(m.group(2)); s['total'] = int(m.group(3))
        m = re.search(r'نوع الحصة\s*([A-Za-zÉé+ ]+?)\s*الغرض', body)
        if m:
            s['type'] = norm(m.group(1))
        m = re.search(r'أدوات التقييم\s*(.+?)\s*الوسائل', body)
        if m:
            s['eval_tool'] = norm(m.group(1))
        m = re.search(r'الوسائل\s*(.+?)\s*🔄', body)
        if m:
            s['tools'] = norm(m.group(1))
        sessions.append(s)
    subj['sessions'] = sessions
    subjects.append(subj)

json.dump(subjects, open('/home/user/subjects.json', 'w'), ensure_ascii=False, indent=1)

for s in subjects:
    print(f"\n===== {s.get('code','?')} {s.get('short','?')} | {s.get('total_h','?')}h | cat={s.get('cat','?')}")
    print("  competency_raw:", s.get('competency_raw', '')[:90])
    print("  integration_raw:", s.get('integration_raw', '')[:90])
    for ses in s['sessions']:
        print(f"   [{ses.get('num')}] th={ses.get('th')} tp={ses.get('tp')} type={ses.get('type','?')!r} | {ses.get('title','?')}")
        print(f"        eval={ses.get('eval_tool','?')} | tools={ses.get('tools','?')}")

END FILE

=================================================================
FILE: pipeline/plan_lib.py
=================================================================
# -*- coding: utf-8 -*-
"""Plan de leçon renderer (landscape, bright colors, distinctive fonts): DOCX + PDF."""
import os
from xml.sax.saxutils import escape

from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT, TA_CENTER, TA_LEFT
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                Image, PageBreak, Flowable, KeepTogether)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image as PILImage

# ---------------------------------------------------------------- palette
BLUE = '#2E86DE'      # bright blue
ORANGE = '#F97C2B'    # bright orange
GREEN = '#27AE60'
PURPLE = '#7B5EA7'
RED = '#E8475F'
YELLOW = '#FFE066'
TEAL = '#00B4D8'
LIGHT_BLUE = '#EAF3FC'
LIGHT_GREEN = '#E8F8F0'
LIGHT_ORANGE = '#FFF3E0'
LIGHT_YELLOW = '#FFF9E0'
GREY = '#555555'

TEACHER = 'حمزة شعيب'
BRAND = 'صفحة دروسي'
CS_FONT = 'Traditional Arabic'   # Arabic in Word
LAT_FONT = 'Segoe UI'            # Latin in Word

CENTER = WD_ALIGN_PARAGRAPH.CENTER
RIGHT = WD_ALIGN_PARAGRAPH.RIGHT
LEFT = WD_ALIGN_PARAGRAPH.LEFT

# ---------------------------------------------------------------- fonts (PDF)
FD = '/home/user/pipeline/plan_fonts'
try:
    pdfmetrics.registerFont(TTFont('Amiri', f'{FD}/Amiri-Regular.ttf'))
    pdfmetrics.registerFont(TTFont('Amiri-B', f'{FD}/Amiri-Bold.ttf'))
    
    pdfmetrics.registerFont(TTFont('Tajawal', f'{FD}/Tajawal-Regular.ttf'))
    pdfmetrics.registerFont(TTFont('Tajawal-B', f'{FD}/Tajawal-Bold.ttf'))
except Exception:
    pdfmetrics.registerFont(TTFont('Amiri', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
    pdfmetrics.registerFont(TTFont('Amiri-B', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
    pdfmetrics.registerFont(TTFont('Tajawal', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
    pdfmetrics.registerFont(TTFont('Tajawal-B', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))

# Tajawal lacks these presentation forms -> substitute visually-identical twins
_SHAPE_SUB = {
    '\ufe80': '\u0621',   # hamza isolated -> base hamza
    '\ufe81': '\ufe82',   # alef+madda iso -> final (same shape)
    '\ufe83': '\ufe84',   # alef+hamza iso -> final
    '\ufe85': '\ufe86',   # waw+hamza iso -> final
    '\ufe87': '\ufe88',   # yeh+hamza iso -> final
    '\ufeab': '\ufeac',   # thal final -> isolated (non-connector: identical)
    '\ufeae': '\ufead' if False else '\ufeae',  # placeholder
    '\ufead': '\ufeae',   # reh iso -> final (identical)
    '\ufeaf': '\ufeb0',   # zain final -> isolated (identical)
}

def ar(t):
    import re as _re
    t = _re.sub(r'[\u064B-\u0652\u0653-\u065F\u0670\u0640\u200B-\u200F\uFEFF]', '', str(t))
    t = t.replace('«', '"').replace('»', '"').replace('◆', '•')
    t = t.replace('\u2190', '<-').replace('\u2192', '->')
    t = t.replace('\u2612', '[x]').replace('\u2611', '[x]').replace('\u2610', '[  ]')
    t = t.replace('\u25A0', '[x]').replace('\u25A1', '[  ]').replace('\u25CF', '[x]').replace('\u25CB', '[  ]')
    t = t.replace('\u2713', '[x]').replace('\u2714', '[x]').replace('\u2705', '[x]')
    t = t.replace('\u25B2', '^').replace('\u25B8', '>')
    resh = arabic_reshaper.reshape(t)
    for k, v in _SHAPE_SUB.items():
        resh = resh.replace(k, v)
    return escape(get_display(resh))

# ================================================================ DOCX helpers
def _run(r, size=11, bold=False, color=None, italic=False, font=None):
    r.font.name = font or LAT_FONT
    r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    if color:
        r.font.color.rgb = RGBColor.from_string(color.lstrip('#'))
    rPr = r._r.get_or_add_rPr()
    rFonts = rPr.find(qn('w:rFonts'))
    if rFonts is None:
        rFonts = OxmlElement('w:rFonts')
        rPr.append(rFonts)
    rFonts.set(qn('w:ascii'), font or LAT_FONT)
    rFonts.set(qn('w:hAnsi'), font or LAT_FONT)
    rFonts.set(qn('w:cs'), font or CS_FONT)
    rFonts.set(qn('w:eastAsia'), font or CS_FONT)
    szCs = OxmlElement('w:szCs')
    szCs.set(qn('w:val'), str(int(size * 2)))
    rPr.append(szCs)

def rtl(p, align=RIGHT):
    pPr = p._p.get_or_add_pPr()
    pPr.append(OxmlElement('w:bidi'))
    p.alignment = align
    return p

def shade(cell, color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:fill'), color.lstrip('#'))
    tcPr.append(shd)

def _clean_txt(t):
    import re as _re
    t = _re.sub(r'[\u064B-\u0652\u0653-\u065F\u0670\u0640\u200B-\u200F\uFEFF]', '', str(t))
    t = t.replace('\u2612', '[x]').replace('\u2611', '[x]').replace('\u2610', '[  ]')
    t = t.replace('\u25A0', '[x]').replace('\u25A1', '[  ]').replace('\u25CF', '[x]').replace('\u25CB', '[  ]')
    t = t.replace('\u2713', '[x]').replace('\u2714', '[x]').replace('\u2705', '[x]')
    t = t.replace('\u25B2', '^').replace('\u25B8', '>')
    return t.replace('«', '"').replace('»', '"').replace('◆', '•').replace('\u2190', '<-').replace('\u2192', '->')

def dpara(doc, text, size=11, bold=False, color=None, align=RIGHT, italic=False,
          space_after=4, bg=None, font=None):
    text = _clean_txt(text)
    p = doc.add_paragraph()
    rtl(p, align)
    p.paragraph_format.space_after = Pt(space_after)
    if bg:
        pPr = p._p.get_or_add_pPr()
        shd = OxmlElement('w:shd')
        shd.set(qn('w:val'), 'clear')
        shd.set(qn('w:fill'), bg.lstrip('#'))
        pPr.append(shd)
    r = p.add_run(text)
    _run(r, size=size, bold=bold, color=color, italic=italic, font=font)
    return p

def cell_para(cell, text, size=8, bold=False, color=None, align=RIGHT, first=False, italic=False):
    text = _clean_txt(text)
    p = cell.paragraphs[0] if first else cell.add_paragraph()
    if first:
        p.text = ''
    rtl(p, align)
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.space_before = Pt(1)
    r = p.add_run(text)
    _run(r, size=size, bold=bold, color=color, italic=italic)
    return p

def setup_docx(doc, subject_label):
    sec = doc.sections[0]
    sec.orientation = WD_ORIENT.LANDSCAPE
    sec.page_width = Cm(29.7)
    sec.page_height = Cm(21)
    sec.top_margin = Cm(1.7)
    sec.bottom_margin = Cm(1.3)
    sec.left_margin = Cm(1.5)
    sec.right_margin = Cm(1.5)
    # header: teacher right / brand left
    hdr = sec.header
    hdr.paragraphs[0].text = ''
    t = hdr.add_table(rows=1, cols=2, width=Cm(26.7))
    t.autofit = False
    tblPr = t._tbl.tblPr
    tblPr.append(OxmlElement('w:bidiVisual'))
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'right', 'insideH', 'insideV'):
        el = OxmlElement(f'w:{edge}')
        el.set(qn('w:val'), 'none')
        borders.append(el)
    b = OxmlElement('w:bottom')
    b.set(qn('w:val'), 'single')
    b.set(qn('w:sz'), '8')
    b.set(qn('w:color'), 'F97C2B')
    borders.append(b)
    tblPr.append(borders)
    cr, cl = t.rows[0].cells
    cr.width = Cm(16)
    cl.width = Cm(10.7)
    p = cr.paragraphs[0]
    rtl(p, RIGHT)
    r = p.add_run('الأستاذ : ' + TEACHER)
    _run(r, size=10, bold=True, color=BLUE)
    p2 = cl.paragraphs[0]
    pPr = p2._p.get_or_add_pPr()
    pPr.append(OxmlElement('w:bidi'))
    p2.alignment = LEFT
    r2 = p2.add_run(BRAND)
    _run(r2, size=10, bold=True, color=ORANGE)
    # footer
    fp = sec.footer.paragraphs[0]
    rtl(fp, CENTER)
    r = fp.add_run(f'{subject_label}  |  مخططات الدروس — Plans de leçon  |  INFEP  |  السنة الدراسية 2026  |  صفحة ')
    _run(r, size=8, color='808080')
    f1 = OxmlElement('w:fldChar'); f1.set(qn('w:fldCharType'), 'begin')
    ins = OxmlElement('w:instrText'); ins.set(qn('xml:space'), 'preserve'); ins.text = 'PAGE'
    f2 = OxmlElement('w:fldChar'); f2.set(qn('w:fldCharType'), 'end')
    for el in (f1, ins, f2):
        rr = fp.add_run(); rr._r.append(el); _run(rr, size=8, color='808080')

def dtable(doc, header, rows, widths, hdr_bg=BLUE, fsize=8, row_bgs=None, col_bold=None):
    table = doc.add_table(rows=1, cols=len(header))
    table.style = 'Table Grid'
    table._tbl.tblPr.append(OxmlElement('w:bidiVisual'))
    for i, h in enumerate(header):
        c = table.rows[0].cells[i]
        shade(c, hdr_bg)
        cell_para(c, h, size=fsize, bold=True, color='FFFFFF', align=CENTER, first=True)
    for ri, row in enumerate(rows):
        cells = table.add_row().cells
        bg = (row_bgs[ri] if row_bgs and ri < len(row_bgs) else None)
        for i, val in enumerate(row):
            if bg:
                shade(cells[i], bg)
            v = str(val)
            is_bold = bool(col_bold and i in col_bold)
            cell_para(cells[i], v, size=fsize, bold=is_bold,
                      align=CENTER if v.strip().isdigit() or len(v) < 4 else RIGHT, first=True)
    for row in table.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Cm(w)
    return table

def add_img_docx(doc, path, caption, width_cm=16):
    p = doc.add_paragraph()
    p.alignment = CENTER
    p.add_run().add_picture(path, width=Cm(width_cm))
    if caption:
        dpara(doc, caption, size=9, italic=True, color=GREY, align=CENTER, space_after=6)

# ================================================================ PDF styles
PS = {
    'title': ParagraphStyle('t', fontName='Amiri-B', fontSize=22, leading=28, alignment=TA_CENTER,
                            textColor=colors.HexColor('#1B3B6F'), spaceAfter=6),
    'subtitle': ParagraphStyle('st', fontName='Amiri-B', fontSize=13, leading=18, alignment=TA_CENTER,
                               textColor=colors.HexColor('#2E86DE'), spaceAfter=4),
    'cover': ParagraphStyle('cv', fontName='Amiri', fontSize=11, leading=16, alignment=TA_CENTER,
                            textColor=colors.HexColor('#333333'), spaceAfter=3),
    'h1': ParagraphStyle('h1', fontName='Amiri-B', fontSize=14, leading=19, alignment=TA_RIGHT,
                         textColor=colors.white, spaceBefore=8, spaceAfter=5),
    'cell': ParagraphStyle('c', fontName='Amiri', fontSize=7.6, leading=11, alignment=TA_RIGHT),
    'cellc': ParagraphStyle('cc', fontName='Amiri-B', fontSize=7.8, leading=11, alignment=TA_CENTER,
                            textColor=colors.white),
    'cellb': ParagraphStyle('cb', fontName='Amiri-B', fontSize=7.8, leading=11, alignment=TA_RIGHT,
                            textColor=colors.HexColor('#1B3B6F')),
    'cardlbl': ParagraphStyle('cl', fontName='Amiri-B', fontSize=8.6, leading=12, alignment=TA_RIGHT,
                              textColor=colors.HexColor('#7A4F00')),
    'cardval': ParagraphStyle('cvv', fontName='Amiri', fontSize=8.6, leading=12, alignment=TA_RIGHT,
                              textColor=colors.HexColor('#222222')),
    'cardfr': ParagraphStyle('cf', fontName='Amiri', fontSize=8.2, leading=11, alignment=TA_LEFT,
                             textColor=colors.HexColor('#444444')),
    'exq': ParagraphStyle('exq', fontName='Amiri-B', fontSize=10, leading=15, alignment=TA_RIGHT,
                          textColor=colors.HexColor('#7A1F2B'), spaceAfter=3),
    'exa': ParagraphStyle('exa', fontName='Amiri', fontSize=9.5, leading=14, alignment=TA_RIGHT,
                          textColor=colors.HexColor('#1E6B3C')),
    'note': ParagraphStyle('nt', fontName='Amiri', fontSize=9, leading=13, alignment=TA_RIGHT,
                           textColor=colors.HexColor('#555555')),
    'cap': ParagraphStyle('cap', fontName='Amiri', fontSize=9, leading=13, alignment=TA_CENTER,
                          textColor=colors.HexColor('#666666'), spaceAfter=6),
}

def pdf_band(text, bg):
    """Colored full-width band used as section header."""
    t = Table([[Paragraph(ar(text), PS['h1'])]], colWidths=[26.5 * cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor(bg)),
        ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 10), ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('ROUNDEDCORNERS', [4, 4, 4, 4]),
    ]))
    return t

def pdf_table(header, rows, widths, hdr_bg='#2E86DE', fsize=7.6, row_bgs=None):
    n = len(header)
    data = [[Paragraph(ar(h), PS['cellc']) for h in reversed(header)]]
    for row in rows:
        cells = []
        for v in reversed(row):
            sv = str(v)
            st = PS['cell']
            cells.append(Paragraph(ar(sv), st))
        data.append(cells)
    t = Table(data, colWidths=list(reversed([w * cm for w in widths])), repeatRows=1)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor(hdr_bg)),
        ('GRID', (0, 0), (-1, -1), 0.6, colors.HexColor('#B9C6D6')),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4),
    ]
    if row_bgs:
        for ri, bg in enumerate(row_bgs):
            if bg:
                style.append(('BACKGROUND', (0, ri + 1), (-1, ri + 1), colors.HexColor(bg)))
    else:
        style.append(('ROWBACKGROUNDS', (0, 1), (-1, -1),
                      [colors.white, colors.HexColor('#F4F8FC')]))
    t.setStyle(TableStyle(style))
    return t

def pdf_image(path, caption, max_w=22 * cm):
    with PILImage.open(path) as im:
        w, h = im.size
    width = min(max_w, 24 * cm)
    height = width * h / w
    if height > 11 * cm:
        height = 11 * cm
        width = height * w / h
    flow = [Image(path, width=width, height=height)]
    if caption:
        flow.append(Paragraph(ar(caption), PS['cap']))
    return flow

# ================================================================ page furniture
def make_onpage(subject_label):
    def onpage(canvas, doc):
        canvas.saveState()
        W, H = landscape(A4)
        canvas.setStrokeColor(colors.HexColor('#F97C2B'))
        canvas.setLineWidth(1.1)
        canvas.line(1.5 * cm, H - 1.25 * cm, W - 1.5 * cm, H - 1.25 * cm)
        canvas.setFont('Amiri-B', 9)
        canvas.setFillColor(colors.HexColor('#2E86DE'))
        canvas.drawRightString(W - 1.5 * cm, H - 1.0 * cm, ar('الأستاذ : ' + TEACHER))
        canvas.setFillColor(colors.HexColor('#F97C2B'))
        canvas.drawString(1.5 * cm, H - 1.0 * cm, ar(BRAND))
        canvas.setFont('Amiri', 7.5)
        canvas.setFillColor(colors.HexColor('#808080'))
        canvas.drawCentredString(W / 2, 0.75 * cm,
                                 ar(f'{subject_label} | مخططات الدروس — Plans de leçon | INFEP | 2026'))
        canvas.drawRightString(W - 1.5 * cm, 0.75 * cm, str(doc.page))
        canvas.restoreState()
    return onpage

# ================================================================ card builders
def docx_card(doc, fields):
    """fields: list of (ar_label, value, fr_label)."""
    table = doc.add_table(rows=0, cols=3)
    table.style = 'Table Grid'
    table._tbl.tblPr.append(OxmlElement('w:bidiVisual'))
    for ar_lbl, val, fr_lbl in fields:
        cells = table.add_row().cells
        shade(cells[0], YELLOW)
        shade(cells[2], LIGHT_BLUE)
        cell_para(cells[0], ar_lbl, size=9, bold=True, color='#7A4F00', first=True)
        cell_para(cells[1], val, size=9, first=True)
        cell_para(cells[2], fr_lbl, size=8, color='#33507A', align=LEFT, first=True)
        cells[0].width = Cm(5.2)
        cells[1].width = Cm(16.3)
        cells[2].width = Cm(5.2)
    return table

def pdf_card(fields):
    data = []
    for ar_lbl, val, fr_lbl in fields:
        data.append([Paragraph(ar(ar_lbl), PS['cardlbl']),
                     Paragraph(ar(val), PS['cardval']),
                     Paragraph(_clean_txt(fr_lbl), PS['cardfr'])])
    t = Table(data, colWidths=[5.2 * cm, 16.1 * cm, 5.2 * cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#FFE066')),
        ('BACKGROUND', (2, 0), (2, -1), colors.HexColor('#EAF3FC')),
        ('GRID', (0, 0), (-1, -1), 0.7, colors.HexColor('#C9A227')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 3.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 6), ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    return t

# ================================================================ exercises
def exercises_boxes_docx(doc, ex_list):
    for tag, q, a in ex_list:
        dpara(doc, tag, size=11, bold=True, color='FFFFFF', align=RIGHT, bg=RED, space_after=2)
        dpara(doc, q, size=10, bold=True, color='#7A1F2B', align=RIGHT, bg=LIGHT_YELLOW, space_after=2)
        dpara(doc, 'عناصر الإجابة: ' + a, size=9.5, color='#1E6B3C', align=RIGHT, bg=LIGHT_GREEN, space_after=8)

def exercises_boxes_pdf(ex_list):
    flow = []
    for tag, q, a in ex_list:
        tt = Table([[Paragraph(ar(tag), ParagraphStyle('tg', fontName='Amiri-B', fontSize=11,
                     leading=15, alignment=TA_RIGHT, textColor=colors.white))]], colWidths=[26.5 * cm])
        tt.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#E8475F')),
                                ('TOPPADDING', (0, 0), (-1, -1), 4), ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                                ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8)]))
        qq = Table([[Paragraph(ar(q), PS['exq'])]], colWidths=[26.5 * cm])
        qq.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#FFF9E0')),
                                ('BOX', (0, 0), (-1, -1), 0.7, colors.HexColor('#F5C242')),
                                ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
                                ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8)]))
        aa = Table([[Paragraph(ar('عناصر الإجابة: ' + a), PS['exa'])]], colWidths=[26.5 * cm])
        aa.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#E8F8F0')),
                                ('BOX', (0, 0), (-1, -1), 0.7, colors.HexColor('#27AE60')),
                                ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
                                ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8)]))
        flow += [tt, qq, aa, Spacer(1, 7)]
    return flow

# ================================================================ phase-table geometry
PHASE_HDR = ['المراحل\n(Phases)', 'الأغراض التعلّمية\n(Objectifs de formation)', 'الروابط\n(Liens)',
             'عناصر المحتوى\n(Éléments de contenu)', 'المدة\n(Durée)',
             'الأحداث البيداغوجية\n(Événements pédagogiques)', 'الوسائل البيداغوجية\n(Moyens pédagogiques)',
             'القيمة\n(Quantité)', 'المكان\n(Lieu)', 'التقييم التكويني\n(Évaluation formative)']
PHASE_W = [1.35, 3.9, 1.25, 4.4, 1.35, 5.7, 2.8, 1.05, 1.35, 2.4]  # ≈ 25.5 cm

END FILE

=================================================================
FILE: pipeline/run_all.py
=================================================================
# -*- coding: utf-8 -*-
"""Build all 10 subjects: MC1..MC5, MQ1..MQ5 — one combined memo file per subject."""
import sys
sys.path.insert(0, "/home/user/pipeline")

from generate_all import build_subject
from content_a import LESSONS_A
from content_b import LESSONS_B
from content_mc import MC2, MC3, MC4, MC5
from content_mq1 import MQ1
from content_mq2 import MQ2
from content_mq3 import MQ3
from content_mq45 import MQ4, MQ5

MC1 = {
 "code": "MC1", "file": "MC1 Reseau informatique", "name_fr": "Réseau informatique",
 "name_ar": "شبكات معلوماتية", "cat": "Complémentaire (MC)",
 "competency": "يُدرك المتربص مبادئ الشبكات الحاسوبية ويركّبها ويهيّئها.",
 "img_dir": "/home/user/MC1 Reseau informatique/images",
 "total_h": 51,
 "lessons": LESSONS_A + LESSONS_B,
}

SUBJECTS = [MC1, MC2, MC3, MC4, MC5, MQ1, MQ2, MQ3, MQ4, MQ5]

if __name__ == "__main__":
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    for subj in SUBJECTS:
        if only and subj['code'] not in only:
            continue
        print(f"===== {subj['code']} {subj['name_fr']}")
        build_subject(subj)
    print("ALL DONE")

END FILE

=================================================================
FILE: pipeline/run_plans.py
=================================================================
# -*- coding: utf-8 -*-
"""Generate 'Plans de leçon' (مخططات الدروس) for all 10 subjects — Word + PDF.
Rows/exercises derived from the lesson content modules; images from plan_images."""
import os
import re
import sys
sys.path.insert(0, "/home/user/pipeline")

from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_BREAK

from plan_lib import (dpara, dtable, docx_card, pdf_card, pdf_table, pdf_band,
                      exercises_boxes_docx, exercises_boxes_pdf, add_img_docx, pdf_image,
                      setup_docx, make_onpage, PHASE_HDR, PHASE_W,
                      BLUE, ORANGE, GREEN, PURPLE, RED, YELLOW, TEAL,
                      LIGHT_BLUE, LIGHT_GREEN, LIGHT_ORANGE, LIGHT_YELLOW,
                      CENTER, RIGHT, TEACHER, ar, PS)
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import cm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER

from content_a import LESSONS_A
from content_b import LESSONS_B
from content_mc import MC2, MC3, MC4, MC5
from content_mq1 import MQ1
from content_mq2 import MQ2
from content_mq3 import MQ3
from content_mq45 import MQ4, MQ5

IMG = "/home/user/pipeline/plan_images"
OUT_ROOT = "/home/user"

# ------------------------------------------------------------------ helpers
def parse_hours(l):
    if 'th' in l and 'tph' in l:
        return l['th'], l['tph']
    d = l.get('duration', '')
    m = re.search(r'\((\d+)\s*ساعات?\s*نظري\s*\+\s*(\d+)\s*ساعات?\s*تطبيقي', d)
    if m:
        return int(m.group(1)), int(m.group(2))
    m = re.search(r'\((\d+)\s*ساعات?\s*نظري', d)
    if m:
        return int(m.group(1)), 0
    return 4, 0

def hms(sec):
    """format hours float: 2 -> '2 سا', 1.5 -> 'سا 1.5'"""
    if sec == int(sec):
        return f'{int(sec)} سا'
    return f'{sec:.1f} سا'

def sectionize(theory):
    """split theory blocks into sections: (title, [items])"""
    sections = []
    cur = None
    for b in theory:
        k = b[0]
        if k == 'h2':
            cur = (b[1].strip(), [])
            sections.append(cur)
        elif cur is not None:
            if k == 'p':
                txt = b[1].strip()
                cur[1].append(txt[:70] + ('…' if len(txt) > 70 else ''))
            elif k == 'b':
                cur[1].append(b[1].strip()[:60])
            elif k == 'n':
                cur[1].append(b[1].strip()[:60])
            elif k == 't':
                cur[1].append('جدول: ' + ' / '.join(str(x) for x in b[1][:4]))
            elif k == 'note':
                cur[1].append('ملاحظة: ' + b[1].strip()[:55] + '…')
            elif k == 'img':
                cur[1].append('انظر الشكل: ' + b[2][:40])
    return [(t, items[:4]) for t, items in sections if t]

def short_title(t):
    t = re.sub(r'^\d+\.\s*', '', t)
    return t[:52] + ('…' if len(t) > 52 else '')

import re as _re2
def _clean(t):
    return _re2.sub(r'[\u064B-\u0652\u0670]', '', str(t))

def make_rows(l, liens):
    th, tph = parse_hours(l)
    rows, bgs = [], []
    # phase 1: launch
    sit = l.get('situation', '').split('.')[0][:60]
    rows.append(['1', 'أن يربط الدرس بمكتسباته القبلية ويستشعر المشكلة المهنية.', liens,
                 f'الوضعية الانطلاقية: {sit}…', '10 د',
                 'المكوّن: يعرض الوضعية ويسأل عن المكتسبات القبلية.\nالمتّكوّن: يستمع، يفكر، ويجيب.',
                 'السبورة، وثائق', '01', 'القسم', 'مدى الاستعداد'])
    bgs.append(LIGHT_YELLOW)
    # phase 2: theory sections
    secs = sectionize(l.get('theory', []))
    nsec = max(len(secs), 1)
    per = th / nsec
    for title, items in secs:
        contenu = '• ' + short_title(title)
        if items:
            contenu += '\n' + '\n'.join('• ' + it for it in items)
        rows.append(['2', f'أن يشرح مضمون «{short_title(title)}» ويوظّفه في وضعيات مهنية.', liens,
                     contenu, hms(per),
                     f'المكوّن: يعرض «{short_title(title)}» بالأمثلة والتحليل.\nالمتّكوّن: يلاحظ، يدوّن المفاهيم، ويناقش.',
                     'السبورة، حاسوب، بطاقات', '01', 'القسم',
                     f'أسئلة شفهية حول «{short_title(title)[:24]}»'])
        bgs.append(LIGHT_BLUE)
    # phase 3: TP
    tp_titles = [b[1].strip() for b in l.get('tp', []) if b[0] == 'h2']
    tp_steps = [b[1].strip()[:55] for b in l.get('tp', []) if b[0] == 'n']
    if tph > 0 or tp_steps:
        contenu = '• الأنشطة التطبيقية (TP)'
        if tp_titles:
            contenu += '\n' + '\n'.join('• ' + t[:48] for t in tp_titles[:3])
        if tp_steps:
            contenu += '\n' + '\n'.join('• ' + s for s in tp_steps[:3])
        tools = l.get('tools') or l.get('resources') or 'حاسوب، وسائل الدرس'
        rows.append(['3', 'أن ينجز الأنشطة التطبيقية بدقة واحترام منهجية العمل.', liens,
                     contenu, hms(tph) if tph else 'داخل النظري',
                     'المكوّن: يوزع الأنشطة، يوجّه، ويراقب الإنجاز.\nالمتّكوّن: ينجز الأنشطة خطوة بخطوة ويصحح أخطاءه.',
                     str(tools)[:34], '01', 'المخبر', 'تصحيح الأنشطة وإنجازها'])
        bgs.append(LIGHT_GREEN)
    # phase 4: evaluation
    ev = ''
    for b in l.get('evaluation', []):
        if b[0] == 'h2':
            ev = b[1].strip()
            break
    rows.append(['4', 'أن يظهر تحكّمه في المكتسبات وفق معايير التقييم.', liens,
                 f'• {short_title(ev) if ev else "التقييم والختام"}\n• مناقشة الأخطاء والخلاصة', '15-20 د',
                 'المكوّن: يطلب عرض المنجزات، يقيّم وفق بطاقة الأداء.\nالمتّكوّن: يعرض عمله ويناقش أخطاءه.',
                 'بطاقة الأداء، السبورة', '01', 'القسم', 'مطابقة المنتج للمواصفات'])
    bgs.append(LIGHT_ORANGE)
    return rows, bgs

def make_exercises(l):
    ex = []
    gl = l.get('glossary') or []
    if gl:
        terms = gl[:4]
        q = 'أعطِ المصطلح الفرنسي المقابل للمصطلحات الآتية: ' + '، '.join(t[0] for t in terms) + '.'
        a = '؛ '.join(f'{t[0]} = {t[1]}' for t in terms) + '.'
        ex.append(('التمرين 1: المطلحات والمفاهيم', q, a))
    h2s = [short_title(b[1]) for b in l.get('theory', []) if b[0] == 'h2'][:3]
    if h2s:
        q = 'أجب بإيجاز عن الأسئلة الآتية: ' + ' '.join(f'({i+1}) ما المقصود بـ«{h}»؟' for i, h in enumerate(h2s))
        a = 'الجواب مستخلص من المحتوى النظري للدرس، الأقسام: ' + '؛ '.join(h2s) + '.'
        ex.append(('التمرين 2: الفهم والتحليل', q, a))
    steps = [b[1].strip() for b in l.get('tp', []) if b[0] == 'n'][:2]
    if steps:
        q = 'التمرين التطبيقي: ' + ' ثم '.join(steps) + '.'
        a = 'يُنجز على الحاسوب/الوسائل المخصصة، ويُصحَّح وفق خطوات الدرس ومعاييره.'
        ex.append(('التمرين 3: التطبيق العملي', q, a))
    sit = l.get('situation', '').split('.')[0][:80]
    if sit:
        ex.append(('التمرين 4: وضعية مهنية',
                   f'بالنظر إلى الوضعية الآتية: «{sit}.» — اقترح حلا مهنيا منظما على مراحل، وبرّر خطواتك.',
                   'يُقيَّم الحل وفق معايير التقييم الواردة في الدرس (الدقة، الاتساق، احترام المنهجية).'))
    return ex

LESSON_IMGS = {
 'MC1': {1: ['diagram_lan_man_wan.png', 'illustration_reseau.png'],
         2: ['diagram_topologies.png', 'materiel_reseau.png'],
         3: ['diagram_interconnexion.png', 'materiel_reseau.png'],
         4: ['diagram_osi.png'], 5: ['diagram_ip_classes.png'],
         6: ['diagram_interconnexion.png']},
 'MC2': {1: ['pl_mc2_tables.png'], 2: ['pl_mc2_formulaires.png'],
         3: ['pl_mc2_requetes.png'], 4: ['pl_mc2_requetes.png']},
 'MC3': {1: ['pl_mc3_barres.png'], 2: ['pl_mc3_barres.png'],
         3: ['pl_mc3_tendance.png'], 4: ['pl_mc3_dispersion.png'], 5: ['pl_mc3_tendance.png']},
 'MC4': {1: ['pl_mc4_graphe.png'], 2: ['pl_mc4_chemins.png'], 3: ['pl_mc4_pert.png']},
 'MC5': {1: ['pl_mc5_demarche.png'], 2: ['pl_mc5_demarche.png'],
         3: ['pl_mc5_memoire.png'], 4: ['pl_mc5_memoire.png']},
 'MQ1': {1: ['pl_mq1_sgbdr.png'], 2: ['pl_mq1_sgbdr.png'], 3: ['pl_mq1_mcd.png'],
         4: ['pl_mq1_fn.png'], 5: ['pl_mq1_mcd.png'], 6: ['pl_mq1_mld.png'],
         7: ['pl_mq1_fn.png'], 8: ['pl_mq1_mld.png'], 9: ['pl_mq1_sgbdr.png'],
         10: ['pl_mq1_mcd.png', 'pl_mq1_mld.png']},
 'MQ2': {1: ['pl_mq2_edi.png'], 2: ['pl_mq2_edi.png'], 3: ['pl_mq2_edi.png'],
         4: ['pl_mq2_quickreport.png'], 5: ['pl_mq2_chaine.png'], 6: ['pl_mq2_chaine.png'],
         7: ['pl_mq2_quickreport.png'], 8: [], 9: ['pl_mq2_chaine.png']},
 'MQ3': {1: ['pl_mq3_arch.png'], 2: ['pl_mq3_arch.png'], 3: ['pl_mq3_arch.png'],
         4: ['pl_mq3_objets.png'], 5: ['pl_mq3_tsql.png'], 6: ['pl_mq3_tsql.png'],
         7: ['pl_mq3_arch.png'], 8: ['pl_mq3_objets.png'], 9: ['pl_mq3_objets.png'],
         10: ['pl_mq3_objets.png'], 11: ['pl_mq3_tsql.png']},
 'MQ4': {1: ['pl_mq3_tsql.png'], 2: ['pl_mq4_securite.png'], 3: ['pl_mq4_securite.png'],
         4: ['pl_mq4_sauvegarde.png'], 5: ['pl_mq4_restau.png'], 6: ['pl_mq4_restau.png'],
         7: ['pl_mq4_sauvegarde.png']},
 'MQ5': {1: ['pl_mq5_arch.png'], 2: ['pl_mq5_interbase.png'], 3: ['pl_mq5_interbase.png'],
         4: ['pl_mq5_interbase.png'], 5: ['pl_mq5_dcom.png'], 6: ['pl_mq5_arch.png']},
}

def total_hours(subj):
    if subj.get('total_h'):
        return subj.get('total_h') or 0
    s = 0
    for l in subj['lessons']:
        th, tph = parse_hours(l)
        s += th + tph
    return s

TYPE_LABEL = {'Cours+TP': 'Cours + TP', 'Cours+TD': 'Cours + TD', 'Cours+TP+Eval': 'Cours + TP + Évaluation',
              'Cours+Eval': 'Cours + Évaluation', 'Cours': 'Cours', 'Evaluation': 'Évaluation'}

# ------------------------------------------------------------------ subjects
MC1 = {
 "code": "MC1", "file": "MC1 Reseau informatique", "name_fr": "Réseau informatique",
 "name_ar": "شبكات معلوماتية", "cat": "Complémentaire (MC)",
 "competency": "يُدرك المتربص مبادئ الشبكات الحاسوبية ويركّبها ويهيّئها.",
 "competency_fr": "Comprendre, monter et configurer les réseaux informatiques",
 "total_h": 51, "lessons": LESSONS_A + LESSONS_B,
}
SUBJECTS = [MC1, MC2, MC3, MC4, MC5, MQ1, MQ2, MQ3, MQ4, MQ5]

def card_fields(subj, l, n_total, th, tph):
    num = l['num']
    dur = f"{th + tph} ساعة" if tph else f"{th} ساعة"
    dur_fr = f"{th + tph} h" if tph else f"{th} h"
    pre = (f'الدروس 1 إلى {num - 1} من المقياس + المكتسبات القبلية العامة'
           if num > 1 else 'المكتسبات القبلية العامة + مدخلات المقياس')
    nxt = (f'الدروس {num + 1} إلى {n_total} من المقياس + مقاييس التخصص'
           if num < n_total else 'مقاييس التخصص + وضعيات التكوين المهنية')
    obj = l.get('objective', '').replace('في نهاية الحصة يكون المتربص قادراً على ', '').replace('وفق المعايير المهنية.', '').strip(' .')
    return [
        ('رقم و عنوان المقياس :', f"{subj['code']} — {subj['name_ar']}", f"N de titre module : {subj['name_fr']} — {subj['code']}"),
        ('المدة الكلية للمقياس :', f"{total_hours(subj)} ساعة", f"Durée totale de module : {total_hours(subj)} h"),
        ('الكفاءة المستهدفة :', subj['competency'], f"Compétence à développer : {subj.get('competency_fr', subj['name_fr'])}"),
        ('نوع الكفاءة :', '☒ خاصة   ☐ عامة', 'Type de compétence :   ☒ Particulière   ☐ Générale'),
        ('', '☐ سلوك   ☒ وضعية', '☐ Comportement   ☒ Situation'),
        ('الكفاءات القبلية (المكتسبات) :', pre, 'Compétences préalables (ou Prérequis) :'),
        ('الكفاءات اللاحقة :', nxt, 'Compétences ultérieures :'),
        ('المدة :', 'البداية : 01 - 09 - 2026   |   النهاية : 30 - 06 - 2027   |   التقييم : 2027',
         'Durée :  De début : 2026   De fin : 2027   De l’évaluation : 2027'),
        ('الغرض الوسيط :', f'({obj[:75]}…)' if len(obj) > 75 else f'({obj})',
         f"Objectif intermédiaire : ({l.get('title_fr','')})"),
        ('رقم الدرس :', str(num), f"N de leçon : {num}"),
        ('الحجم الكلي للدرس :', f'{dur}  ({th} نظري + {tph} تطبيقي)' if tph else f'{dur} (نظري)',
         f'Durée de leçon : {dur_fr}'),
    ]

# ------------------------------------------------------------------ DOCX build
def build_docx(subj, out_path):
    lessons = subj['lessons']
    n_total = len(lessons)
    doc = Document()
    st = doc.styles['Normal']
    st.font.name = 'Segoe UI'
    st.font.size = Pt(10)
    label = f"{subj['code']} — {subj['name_fr']}"
    setup_docx(doc, label)

    # ---- cover
    dpara(doc, 'مخططات الدروس', size=30, bold=True, color='#FFFFFF', align=CENTER, bg='#2E86DE', space_after=2)
    dpara(doc, 'Plans de leçon', size=18, bold=True, color='#FFFFFF', align=CENTER, bg='#F97C2B', space_after=14)
    dpara(doc, f"المقياس: {subj['code']} — {subj['name_ar']}", size=17, bold=True, color='#1B3B6F', align=CENTER)
    dpara(doc, f"({subj['name_fr']})   —   {subj['cat']}", size=13, color='#2E86DE', align=CENTER)
    dpara(doc, f"الكفاءة المستهدفة: {subj['competency']}", size=12, bold=True, align=CENTER, bg=LIGHT_YELLOW)
    dpara(doc, f"عدد الدروس: {n_total}   |   المدة الإجمالية: {total_hours(subj)} ساعة   |   السنة الدراسية: 2026",
          size=11, align=CENTER)
    dpara(doc, 'الأستاذ : ' + TEACHER, size=14, bold=True, color='#F97C2B', align=CENTER)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # ---- index
    dpara(doc, 'فهرس الدروس — Sommaire', size=16, bold=True, color='#FFFFFF', align=CENTER, bg=PURPLE)
    rows = []
    for l in lessons:
        th, tph = parse_hours(l)
        rows.append([str(l['num']), l['title_ar'] + ' — ' + l.get('title_fr', ''),
                     f'{th + tph} ساعة', TYPE_LABEL.get(l.get('type', ''), '')])
    dtable(doc, ['رقم الدرس', 'عنوان الدرس', 'المدة', 'النوع'], rows,
           [2.2, 15.5, 3, 5.5], hdr_bg=PURPLE, fsize=10)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # ---- lesson plans
    for li, l in enumerate(lessons):
        th, tph = parse_hours(l)
        # banner
        dpara(doc, f"مخطط الدرس  ({l['num']:02d})   PLAN DE LEÇON", size=19, bold=True,
              color='#FFFFFF', align=CENTER, bg='#2E86DE', space_after=2)
        dpara(doc, f"{l['title_ar']}   —   ({l.get('title_fr','')})", size=12, bold=True,
              color='#7A4F00', align=CENTER, bg=YELLOW, space_after=8)
        docx_card(doc, card_fields(subj, l, n_total, th, tph))
        doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

        # phases table
        dpara(doc, 'سيرورة التكوين — Déroulement pédagogique', size=13, bold=True,
              color='#FFFFFF', align=CENTER, bg=GREEN, space_after=4)
        liens = f'الدرس {l["num"] - 1}' if l['num'] > 1 else '—'
        rows, bgs = make_rows(l, liens)
        dtable(doc, PHASE_HDR, rows, PHASE_W, hdr_bg='#1B3B6F', fsize=7.5,
               row_bgs=bgs)

        # exercises
        doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        dpara(doc, 'تمارين تطبيقية — Exercices d\'application', size=14, bold=True,
              color='#FFFFFF', align=CENTER, bg=ORANGE, space_after=6)
        exercises_boxes_docx(doc, make_exercises(l))

        # images
        imgs = LESSON_IMGS.get(subj['code'], {}).get(l['num'], [])
        if imgs:
            dpara(doc, 'الأشكال والرسومات — Illustrations et schémas', size=13, bold=True,
                  color='#FFFFFF', align=CENTER, bg=PURPLE, space_after=6)
            for im in imgs:
                p = os.path.join(IMG, im)
                if os.path.exists(p):
                    add_img_docx(doc, p, im.replace('.png', '').replace('pl_', '').replace('_', ' ').upper(),
                                 width_cm=15)
        if li < n_total - 1:
            doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    doc.core_properties.title = f"{label} — مخططات الدروس"
    doc.core_properties.author = TEACHER
    doc.save(out_path)

# ------------------------------------------------------------------ PDF build
def build_pdf(subj, out_path):
    lessons = subj['lessons']
    n_total = len(lessons)
    label = f"{subj['code']} — {subj['name_fr']}"
    kw = dict(pagesize=landscape(A4), leftMargin=1.5 * cm, rightMargin=1.5 * cm,
              topMargin=1.7 * cm, bottomMargin=1.3 * cm,
              title=f"{label} — مخططات الدروس", author=TEACHER)
    doc = SimpleDocTemplate(out_path, **kw)
    story = []
    W = 26.5 * cm

    # cover
    story.append(Spacer(1, 2))
    story.append(pdf_band('مخططات الدروس   —   Plans de leçon', '#2E86DE'))
    story.append(Spacer(1, 8))
    story.append(Paragraph(ar(f"المقياس: {subj['code']} — {subj['name_ar']}"), PS['title']))
    story.append(Paragraph(ar(f"({subj['name_fr']})   —   {subj['cat']}"), PS['subtitle']))
    story.append(Spacer(1, 4))
    cap = Table([[Paragraph(ar(f"الكفاءة المستهدفة: {subj['competency']}"), PS['subtitle'])]], colWidths=[W])
    cap.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#FFF9E0')),
                             ('BOX', (0, 0), (-1, -1), 1, HexColor('#F5C242')),
                             ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
    story.append(cap)
    story.append(Spacer(1, 6))
    story.append(Paragraph(ar(f"عدد الدروس: {n_total}   |   المدة الإجمالية: {total_hours(subj)} ساعة   |   السنة الدراسية: 2026"), PS['cover']))
    story.append(Paragraph(ar('الأستاذ : ' + TEACHER), ParagraphStyle('tc', fontName='Amiri-B', fontSize=15,
                  leading=20, alignment=TA_CENTER, textColor=HexColor('#F97C2B'))))
    story.append(PageBreak())

    # index
    story.append(pdf_band('فهرس الدروس — Sommaire', '#7B5EA7'))
    story.append(Spacer(1, 5))
    rows = []
    for l in lessons:
        th, tph = parse_hours(l)
        rows.append([str(l['num']), l['title_ar'] + ' — ' + l.get('title_fr', ''),
                     f'{th + tph} ساعة', TYPE_LABEL.get(l.get('type', ''), '')])
    story.append(pdf_table(['رقم الدرس', 'عنوان الدرس', 'المدة', 'النوع'], rows,
                           [2.2, 15.5, 3.2, 5.6], hdr_bg='#7B5EA7', fsize=9))
    story.append(PageBreak())

    # lesson plans
    for li, l in enumerate(lessons):
        th, tph = parse_hours(l)
        story.append(pdf_band(f"مخطط الدرس  ({l['num']:02d})   —   PLAN DE LEÇON", '#2E86DE'))
        t = Table([[Paragraph(ar(f"{l['title_ar']}   —   ({l.get('title_fr','')})"),
                   ParagraphStyle('lt', fontName='Amiri-B', fontSize=11.5, leading=16,
                                  alignment=TA_CENTER, textColor=HexColor('#7A4F00')))]],
                  colWidths=[W])
        t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#FFE066')),
                               ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5)]))
        story.append(t)
        story.append(Spacer(1, 5))
        story.append(pdf_card(card_fields(subj, l, n_total, th, tph)))
        story.append(PageBreak())

        story.append(pdf_band('سيرورة التكوين — Déroulement pédagogique', '#27AE60'))
        story.append(Spacer(1, 5))
        liens = f'الدرس {l["num"] - 1}' if l['num'] > 1 else '—'
        rows, bgs = make_rows(l, liens)
        story.append(pdf_table(PHASE_HDR, rows, PHASE_W, hdr_bg='#1B3B6F', fsize=7.4, row_bgs=bgs))
        story.append(PageBreak())

        story.append(pdf_band('تمارين تطبيقية — Exercices d\'application', '#F97C2B'))
        story.append(Spacer(1, 5))
        story.extend(exercises_boxes_pdf(make_exercises(l)))

        imgs = LESSON_IMGS.get(subj['code'], {}).get(l['num'], [])
        if imgs:
            story.append(Spacer(1, 6))
            story.append(pdf_band('الأشكال والرسومات — Illustrations et schémas', '#7B5EA7'))
            story.append(Spacer(1, 5))
            for im in imgs:
                p = os.path.join(IMG, im)
                if os.path.exists(p):
                    story.extend(pdf_image(p, im.replace('.png', '').replace('pl_', '').replace('_', ' ').upper()))
        if li < n_total - 1:
            story.append(PageBreak())

    doc.build(story, onFirstPage=make_onpage(label), onLaterPages=make_onpage(label))

# ------------------------------------------------------------------ main
if __name__ == '__main__':
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    for subj in SUBJECTS:
        if only and subj['code'] not in only:
            continue
        folder = os.path.join(OUT_ROOT, subj['file'])
        os.makedirs(folder, exist_ok=True)
        name = subj['file'] + ' - مخططات الدروس'
        docx_path = os.path.join(folder, name + '.docx')
        pdf_path = os.path.join(folder, name + '.pdf')
        print(f"===== {subj['code']}")
        build_docx(subj, docx_path)
        print('DOCX OK:', docx_path)
        build_pdf(subj, pdf_path)
        print('PDF  OK:', pdf_path)
    print('ALL PLANS DONE')

END FILE

=================================================================
FILE: skill/.gitignore
=================================================================
node_modules/
work/

END FILE

=================================================================
FILE: skill/SKILL.md
=================================================================
---
name: lesson-memo-generator
description: توليد مذكرات الدروس ومخططات المقاييس ومخططات الدروس بالعربية من برنامج تكوين مهني رسمي، ونشرها في منصة all_rep داخل مجلدات «المذكرات» و«مخططات المقاييس» و«مخططات الدروس». استعملها عندما يرفع المستخدم برنامج تخصص جديد.
---

# مولّد مذكرات الدروس — منصة دروسي (all_rep)

هذه المهارة تحوّل **برنامج تكوين مهني رسمي (PDF)** إلى **مذكرات دروس عربية** جاهزة، ثم تنشرها في
المكان المخصص لها في المنصة: مجلد **«المذكرات»** داخل صفحة التخصص.

## القواعد الثابتة (لا تُخالف)

1. **العربية الخالصة** في عمود «المحتوى والتدعيم البصري». لا حروف لاتينية إطلاقاً داخل الأقسام.
   الفرنسية مسموحة فقط بين قوسين عند استحالة الترجمة، ويُفضَّل تجنّبها كلياً.
2. **ستة أقسام** بهذا الترتيب والنص الحرفي:
   - التهيئة والسياق
   - المفاهيم الأساسية
   - الأمثلة المحللة
   - الأخطاء الشائعة وتصحيحاتها
   - التطبيقات العملية
   - التقنيات والتفاصيل
3. كل قسم: **3 إلى 4 فقرات** فعلية، لا عناوين فارغة ولا عبارات عامة مكررة.
4. **التوقيع** في أعلى الصفحة: `منصة دروسي / الأستاذ : حمزة شعيب`.
   **وعنوان الشريط في المذكرة هو عنوان الحصة نفسه حرفياً**
   (مثال: `الحصة الأولى: تحضير المشتل والبذور والتطعيم`)، وليس `مذكرة الدرس - ...`.
5. **القالب**: `generator/templates/lesson_memo/template.html` — A4 أفقية، خط Amiri، اتجاه RTL.
   لا تُعدّل بنيته؛ التعديل الوحيد المسموح هو إصلاح أخطاء العرض.
6. **أسماء الملفات**: ASCII فقط، بلا عربية ولا مسافات: `<CODE>_<UNIT>_<LESSON>.pdf`
   مثال: `HRT04Q_MQ1_L01.pdf`.
7. **الأكواد الإدارية** (`HRT04Q`, `MQ1`, `MC1`…) مسموحة في رأس الصفحة فقط، وليست محتوى.
8. لا تغيّر manifests ولا قاعدة البيانات إلا لإضافة/تحديث روابط «المذكرات» الخاصة بالتخصص المستهدف.

## المسار الكامل

### 1) استخراج نص البرنامج

ضع ملف البرنامج في `work/<CODE>/program.pdf` ثم:

```sh
node skills/lesson-memo-generator/scripts/extract-program.cjs work/<CODE>/program.pdf work/<CODE>/program.txt
```

> يعتمد على `pdf-parse`. إن لم يكن مثبتاً:
> `npm install --prefix skills/lesson-memo-generator`

### 2) قراءة البرنامج وبناء الخطة

استخرج من النص:

- رمز التخصص وعنوانه ومدة التكوين الإجمالية.
- الوحدات: الرمز (`MQ1`, `MC1`…)، العنوان، عدد الساعات.
- الكفاءات المهنية والكفاءات المكملة.
- معايير الأداء ومحتوى كل وحدة.
- عدد الدروس المطلوب لكل وحدة: درس واحد لكل كفاءة/محور رئيسي، عادةً **2 إلى 4 دروس** لكل وحدة.
  لا تخترع محاور لا يسندها البرنامج.

اكتب الخطة في `work/<CODE>/plan.json`:

```json
{
  "code": "HRT04Q",
  "title": "الحلويات التقليدية",
  "hours": 240,
  "units": [
    { "code": "MQ1", "title": "تحضير حلويات اللوز", "hours": 108,
      "lessons": [{ "number": "01", "title": "تقشير اللوز وطحنه" }] }
  ]
}
```

### 3) تأليف المحتوى

اكتب `work/<CODE>/lessons.json` (مصفوفة). لكل درس:

```json
{
  "file": "mq1_l01",
  "unit": "MQ1",
  "unitTitle": "HRT04Q - MQ1: تحضير حلويات اللوز",
  "number": "01",
  "lessonTitle": "الحصة الأولى: تقشير اللوز وطحنه",
  "target": "يقشر المتعلم اللوز ويطحنه وفق درجة الطحن المطلوبة",
  "intermediate": "اكتساب مهارة التقشير والطحن مع الحفاظ على خصائص اللوز",
  "sections": [
    { "title": "التهيئة والسياق", "content": ["...", "...", "..."] },
    { "title": "المفاهيم الأساسية", "content": ["...", "...", "..."] },
    { "title": "الأمثلة المحللة", "content": ["...", "...", "..."] },
    { "title": "الأخطاء الشائعة وتصحيحاتها", "content": ["...", "...", "..."] },
    { "title": "التطبيقات العملية", "content": ["...", "...", "..."] },
    { "title": "التقنيات والتفاصيل", "content": ["...", "...", "..."] }
  ]
}
```

**منهجية التأليف:**

- «التهيئة والسياق»: سؤال افتتاحي + ربط بالبرنامج/الوحدة + مشكلة عملية.
- «المفاهيم الأساسية»: تعريفات ومصطلحات المهنة، بلا حشو.
- «الأمثلة المحللة»: حالات رقمية ملموسة (كميات، حرارات، أزمنة) مسندة إلى البرنامج.
- «الأخطاء الشائعة وتصحيحاتها»: خطأ ثم تصحيح فوري، 3–4 عناصر.
- «التطبيقات العملية»: تمارين ورشة قابلة للتنفيذ والتقييم.
- «التقنيات والتفاصيل»: حِيَل مهنية دقيقة ترفع الجودة أو السلامة.

راجع `examples/HRT04Q/` كنموذج كامل (14 درساً).

### 4) البناء والتحقق والتوليد

```sh
node skills/lesson-memo-generator/scripts/build.cjs work/<CODE> --code <CODE>
node skills/lesson-memo-generator/scripts/validate.cjs work/<CODE>
node skills/lesson-memo-generator/scripts/render-all.cjs work/<CODE>
node skills/lesson-memo-generator/scripts/verify-pdfs.cjs work/<CODE>/out
```

`build.cjs` ينتج `work/<CODE>/json/*.json`.
`render-all.cjs` يستدعي `generator/templates/render.mjs` وينتج `work/<CODE>/out/<CODE>_<UNIT>_<LESSON>.pdf`.
`verify-pdfs.cjs` يتحقق من: صفحة واحدة، الأقسام الستة، غياب `{{...}}`، وغياب الكلمات اللاتينية.

### 5) النشر في المنصة (مجلد «المذكرات»)

المنصة تقرأ محتوى مجلد «المذكرات» من `specialties.other_links`، والملفات مستضافة على
Internet Archive S3. الأمر التالي يرفع الملفات ويُحدّث الروابط في قاعدة البيانات:

```sh
node skills/lesson-memo-generator/scripts/publish.cjs \
  --code HRT04Q \
  --item hrt04q \
  --dir work/HRT04Q/out \
  --folder "المذكرات"
```

ما يفعله:

1. يرفع كل PDF إلى `https://s3.us.archive.org/<item>/<folder>/<CODE>_<UNIT>_<LESSON>_مذكرة.pdf`.
2. يتحقق من الحجم بعد الرفع (S3 list) ويطابق MD5.
3. يضيف/يحدّث روابط `{name, folder, url}` في `specialties.other_links` دون المساس بالروابط الأخرى.
4. يطبع تقريراً بالنتائج.

خيارات: `--dry-run` للمعاينة، `--prune` لحذف روابط المذكرات القديمة غير الموجودة محلياً.
لرفع مجموعة باسم ملف مختلف استعمل `publish-files.cjs` (انظر القسم التالي).

### 5ب) مخططات المقاييس ومخططات الدروس

المخرجات الثلاثة مطلوبة لكل تخصص:

| النوع | القالب | مجلد المنصة | لاحقة الاسم البعيد |
|---|---|---|---|
| المذكرات | `lesson_memo` | `المذكرات` | `_مذكرة.pdf` |
| مخططات المقاييس | `module_behavior` | `مخططات المقاييس` | `_مخطط_المقياس.pdf` |
| مخططات الدروس | `lesson_behavior` | `مخططات الدروس` | `_مخطط_الدرس.pdf` |

البناء:

```sh
node skills/lesson-memo-generator/scripts/build-plans.cjs work/<CODE>
node skills/lesson-memo-generator/scripts/render-plans.cjs work/<CODE>
```

ينتج `work/<CODE>/module_plans_json/` و`work/<CODE>/lesson_plans_json/` ثم
`work/<CODE>/out/modules/` و`work/<CODE>/out/lessons/`.

- مخطط المقياس: صفحة واحدة، وعدد ساعات الصفوف يساوي ساعات الوحدة + 3 لاختبار ختامي.
- مخطط الدرس: صفحتان بشكل اعتيادي (كما في مخططات المنصة الحالية)، بست مراحل:
  السياق، البناء، الزعزعة، البناء، الإدماج، النقل.
- عنوان مخطط الدرس = عنوان الحصة نفسه.

النشر العام (يعمل لأي لاحقة):

```sh
node skills/lesson-memo-generator/scripts/publish-files.cjs \
  --code <CODE> --item <item> --dir work/<CODE>/out \
  --folder "المذكرات" --from ".pdf" --to "_مذكرة.pdf"

node skills/lesson-memo-generator/scripts/publish-files.cjs \
  --code <CODE> --item <item> --dir work/<CODE>/out/modules \
  --folder "مخططات المقاييس" --from "_plan_module.pdf" --to "_مخطط_المقياس.pdf"

node skills/lesson-memo-generator/scripts/publish-files.cjs \
  --code <CODE> --item <item> --dir work/<CODE>/out/lessons \
  --folder "مخططات الدروس" --from "_plan_lesson.pdf" --to "_مخطط_الدرس.pdf"
```

> تنبيه: عند تمرير اسم مجلد فيه مسافة من `cmd.exe` يجب وضعه بين علامات تنصيص،
> وإلا يُقرأ الجزء الأول فقط (`مخططات`) ويُنشأ مجلد خاطئ.

### 6) تحقق الوجود قبل الرفع (إلزامي عند رفع برنامج جديد)

- قبل أي إنشاء/رفع، تحقّق هل رمز التخصص موجود مسبقاً في DB/المنصة (`split_part(upper(code),' ',1)`).
- إذا كان موجوداً: **لا تكتب فوقه**. اعرض للمستخدم فرقاً واضحاً (الاسم/المسار/عدد الوحدات-الدروس/الملفات/الروابط) واطلب قراراً صريحاً (استبدال/دمج/إنشاء رمز جديد).
- قاعدة التسمية: اسم/رمز التخصص يُستمد من اسم ملف البرنامج المرفوع (مثال: `AGR0703PEAPP.pdf` ⇒ رمز `AGR0703PEAPP`)، ولا يُدمج مع تخصص مختلف له نفس البادئة.
- عند التعارض: أنشئ التخصص الجديد كرمز مستقل (مثل `AGR0703PEAPP`) واحتفظ بالقديم كما هو.

### 7) إذا كان التخصص غير موجود في المنصة

`publish.cjs` يحدّث الروابط للتخصصات الموجودة فقط. لتخصص جديد:

1. انشر بالخيار `--no-db` (كما في الخطوة 5).
2. احفظ مصفوفة الروابط في `work/<CODE>/links.json` بالشكل:
   `[{ "name": "CODE_M01_L01_مذكرة.pdf", "folder": "المذكرات", "url": "https://archive.org/download/<item>/..." }]`
3. أنشئ التخصص:

```sh
node skills/lesson-memo-generator/scripts/create-specialty.cjs \
  --code AGR0701 --name "زراعة الخضر" \
  --links work/AGR0701/links.json --units 12 --track app \
  --dir D:/AGR0701_Memos
```

> ملاحظة عن كود التخصص في قاعدة البيانات: يُخزَّن الكود مع الاسم العربي
> (مثال `AGR0701 زراعة الخضر`)، لذلك البحث يتم دائماً بالبادئة:
> `split_part(upper(code), ' ', 1) = 'AGR0701'`.

### 7) التحقق النهائي

- افتح صفحة التخصص في المنصة ← التبويبات الثلاثة: «المذكرات»، «مخططات المقاييس»، «مخططات الدروس».
- نزّل ملفاً من كل مجلد وتأكد من الحجم والمحتوى.
- راجع واجهة الكتالوج:
  `https://allrep-theta.vercel.app/api/specialties` — يجب أن يظهر التخصص
  بـ `otherLinksCount` مساوٍ للمجموع (مذكرات + مقاييس + دروس) و`otherLinksFolders`
  يتضمن المجلدات الثلاثة.
- حدّث `files_count` و`size_mb` في صف التخصص بعد إضافة المخططات.

### 8) صورة خلفية بطاقة التخصص (مطلوبة لكل برنامج جديد)

بطاقة التخصص تعرض الخلفية من:

```text
public/backgrounds/<CODE>.webp
```

الطريقة: أنشئ صورة بالمواصفات نفسها المستعملة في `backgrounds-prompts.json`:

```text
Background image for a vocational training specialty card, <subject> Arabic RTL
design, warm paper background #faf9f6, primary purple #7c3aed, amber accent #f59e0b,
clean minimalist card background, no text, high quality UI background, 2026
```

ثم حوّلها إلى WebP بالمعالجة المعتمدة:

```sh
node process-google-image.mjs <generated-image> public/backgrounds/<CODE>.webp
```

وأضف سجلاً جديداً للرمز والموجه في `backgrounds-prompts.json`.
تحقق أن الملف بهذا الاسم موجود وأن البطاقة تعرضه (`/backgrounds/<CODE>.webp`).

إذا تعذّر توليد الصورة (مثلاً نفاد رصيد نموذج الصور)، أنشئ ملف SVG محلياً بنفس
اللوحة `#faf9f6` / `#7c3aed` / `#f59e0b` وبخطوط نباتية خفيفة بلا نص، ثم مرّره إلى
`process-google-image.mjs` لإنتاج الـ WebP. هذا هو البديل المعتمد.

بعد إضافة الصورة، انشر التغيير إلى المنصة:

```sh
npx vercel deploy --prod --non-interactive
```

وتحقق من الرابط: `https://allrep-theta.vercel.app/backgrounds/<CODE>.webp`.

### ملاحظة مهمة عن Internet Archive

عند إنشاء **عنصر أرشيف جديد**، تبقى أول دفعة من الملفات قيد المراجعة
(`pending_tasks`) وقد لا تظهر في `?list` فوراً؛ استمر في المحاولة بعد دقائق
وقارن الأحجام قبل إغلاق العمل. لا تعتبر HTTP 200 وحده دليلاً على الحفظ.

## بنية الملفات

```
skills/lesson-memo-generator/
├─ SKILL.md
├─ package.json                 # pdf-parse
├─ scripts/
│  ├─ extract-program.cjs
│  ├─ build.cjs
│  ├─ validate.cjs
│  ├─ render-all.cjs
│  ├─ verify-pdfs.cjs
│  ├─ build-plans.cjs
│  ├─ render-plans.cjs
│  ├─ publish.cjs
│  ├─ publish-files.cjs
│  └─ create-specialty.cjs
├─ reference/
│  ├─ lesson-schema.md
│  └─ hrt04q.plan.json
├─ examples/HRT04Q/
│  ├─ lessons.json
│  ├─ program-summary.ar.txt
│  └─ json/                    # 14 ملفاً نهائياً
└─ work/AGR0701/                # مثال حي (مستثنى من git)
   ├─ lessons.json
   ├─ plan.json
   ├─ links.json
   └─ out/{modules,lessons}/
```

## ملاحظات تقنية عن المنصة

- جدول التخصصات: `specialties`، العمود `other_links` (JSONB) بنوع `{ name, folder, url }`.
- **كود التخصص قد يحتوي الاسم**: القيمة الفعلية في القاعدة `HRT04Q الحلويات التقليدية`،
  لذلك ابحث دائماً بالبادئة: `split_part(code, ' ', 1) = 'HRT04Q'`.
- روابط التحميل يجب أن تبدأ بـ `https://archive.org/download/` وإلا تُصفّى من العرض.
- Internet Archive S3: المصادقة `Authorization: LOW <access>:<secret>`، والكتابة عبر
  `PUT https://s3.us.archive.org/<item>/<encoded-key>`. الرفع بنفس الاسم يستبدل الملف
  ويُبقي النسخة القديمة في `history/files/`.
- قد يتأخر تحديث `https://archive.org/metadata/<item>` دقائق؛ للتحقق الفوري استعمل
  `https://s3.us.archive.org/<item>?list` وقارن الحجم بـ MD5.
- مفاتيح الأرشيف و`DATABASE_URL` تُقرأ من `.env.local` في جذر المشروع.

## ما لا تفعله

- لا تُنشئ دروساً بغير ما يسنده البرنامج الرسمي.
- لا تستعمل نصاً فرنسياً داخل الأقسام.
- لا تُغيّر قالب `lesson_memo` أو توقيعه.
- لا ترفع إلى مجلد `lesson_files` بدل «المذكرات» إلا إذا طلب المستخدم صراحةً قسم
  «ملفات الدروس والمذكرات».

END FILE

=================================================================
FILE: skill/examples/HRT04Q/README.md
=================================================================
# مثال كامل — HRT04Q الحلويات التقليدية

هذا مثال مرجعي كامل لمذكرات تخصص «الحلويات التقليدية» (HRT04Q): 14 درساً موزعة على
4 وحدات، مولّدة من البرنامج الرسمي (240 ساعة).

## المحتوى

| الملف | الوصف |
|---|---|
| `lessons.json` | مصدر المحتوى (14 درساً × 6 أقسام) |
| `json/` | ملفات جاهزة لقالب `lesson_memo` |
| `program-summary.ar.txt` | ملخص البرنامج الرسمي بالعربية |
| `../../reference/hrt04q.plan.json` | خطة الوحدات والدروس |

## إعادة التوليد

```sh
node skills/lesson-memo-generator/scripts/build.cjs skills/lesson-memo-generator/examples/HRT04Q --code HRT04Q
node skills/lesson-memo-generator/scripts/validate.cjs skills/lesson-memo-generator/examples/HRT04Q
node skills/lesson-memo-generator/scripts/render-all.cjs skills/lesson-memo-generator/examples/HRT04Q
node skills/lesson-memo-generator/scripts/verify-pdfs.cjs skills/lesson-memo-generator/examples/HRT04Q/out
```

## النشر

```sh
node skills/lesson-memo-generator/scripts/publish.cjs \
  --code HRT04Q --item hrt04q \
  --dir skills/lesson-memo-generator/examples/HRT04Q/out
```

الملفات المنشورة موجودة في المنصة داخل مجلد **«المذكرات»** للتخصص، ومستضافة على
`https://archive.org/download/hrt04q/المذكرات/`.

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc1_l01.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC1",
  "MODULE_CODE_TITLE": "HRT04Q - MC1: تطبيق مفاهيم التكنولوجيا العامة",
  "LESSON_NUMBER": "01",
  "LESSON_TITLE": "الحصة الأولى: تصنيف المواد الأولية واختيارها",
  "TARGET_COMPETENCE": "يميز المتعلم المواد الأولية المستعملة في الحلويات التقليدية ويقدر جودتها",
  "INTERMEDIATE_OBJECTIVE": "تكوين قاعدة معرفية تسمح باختيار المواد الأولية وحفظها بصورة سليمة",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُفتتح الحصة بعرض عينات من الدقيق والسميد والسكر والزبدة والحليب، ويُطرح السؤال: كيف نعرف أن المادة الأولية صالحة قبل استعمالها؟",
        "يُربط الدرس ببرنامج تكوين حلويات تقليدية، ومدته 240 ساعة موزعة على ثلاثة أشهر، ويُذكر أن وحدة التكنولوجيا العامة تمتد على 36 ساعة.",
        "تُبيّن أهمية مرحلة الاختيار في جودة المنتج النهائي، فالمادة الرديئة لا يمكن تصحيحها لاحقاً بالطهي أو التزيين.",
        "يُطلب من المتعلمين استحضار حالات من المطبخ أفسدت فيها مادة أولية دفعة كاملة، ثم تُناقش الأسباب."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "الحبوب ومشتقاتها: السميد والدقيق والنشا، وتُفحص باللون والرائحة والرطوبة وخلوّها من التكتل.",
        "منتجات الألبان: الحليب والقشدة والزبدة، وتُقدر جودتها بالطزاجة والرائحة والقوام ودرجة حرارة الحفظ.",
        "السكريات: السكر البلوري والسكر الناعم والجلوكوز والعسل، ويختلف دور كل نوع في التحلية والقوام واللون.",
        "معايير القبول: سلامة العبوة، تاريخ الصلاحية، ظروف النقل والتخزين، ومطابقة المادة للوصفة المطلوبة."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "فحص عينة دقيق: تُؤخذ حفنة في اليد، تُشمّ الرائحة، تُضغط برفق، فإذا تكتلت أو ظهرت رائحة عفنة تُرفض.",
        "تمييز السميد الخشن من الناعم: الخشن يصلح لبعض الحلويات التي تحتاج قواماً محبباً، والناعم يصلح لعجائن أكثر تماسكاً.",
        "مقارنة زبدة طازجة بزبدة ذات رائحة حامضة: الأولى تُقبل، والثانية تُرفض مهما كان سعرها أو شكل عبوتها."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: تخزين الدقيق في مكان رطب، فيتكتل ويتعفن. التصحيح: حفظه في وعاء محكم الإغلاق بمكان جاف وبارد.",
        "خطأ: استعمال حليب انتهت صلاحيته لأنه لا يبدو متغيراً. التصحيح: احترام التاريخ وفحص الرائحة والقوام قبل الاستعمال.",
        "خطأ: الخلط بين السكر الناعم والسكر البلوري في وصفة واحدة. التصحيح: قراءة الوصفة بتمعن ووزن كل مادة باسمها.",
        "خطأ: شراء كميات كبيرة دون قدرة على تخزينها. التصحيح: تقدير الاستهلاك الأسبوعي وشراء ما يكفي فقط."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "جلسة تعرف حسية على ست مواد أولية، يسجل فيها المتعلم اللون والرائحة والقوام وملاحظاته.",
        "ملء بطاقة تعريف لكل مادة: الاسم، المصدر، تاريخ الاستلام، مدة الحفظ، وطريقة التخزين.",
        "ترتيب المخزن إلى مناطق جافة ومبردة، مع فصل المواد ذات الروائح القوية عن المواد الحساسة."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "أخذ عينة صغيرة من كل دفعة وفحصها بصرياً وشمياً قبل إدخالها إلى الإنتاج.",
        "الوزن بميزان رقمي دقيق، لأن الفرق الصغير في المادة يؤثر في القوام والطعم.",
        "تدوين رقم الدفعة وتاريخ فتح العبوة على الغلاف، لتسهيل التتبع وسحب المادة عند الحاجة."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC1 L01 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC1_L01"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc1_l02.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC1",
  "MODULE_CODE_TITLE": "HRT04Q - MC1: تطبيق مفاهيم التكنولوجيا العامة",
  "LESSON_NUMBER": "02",
  "LESSON_TITLE": "الحصة الثانية: الدهون والعوامل الرافعة والمنكهات والمعدات",
  "TARGET_COMPETENCE": "يستعمل المتعلم الدهون والعوامل الرافعة والمنكهات والمعدات استعمالاً صحيحاً",
  "INTERMEDIATE_OBJECTIVE": "ربط خصائص المواد المساعدة والمعدات بجودة المنتج النهائي",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض عينات من الزبدة والسمن والزيوت والخميرة الكيميائية والبيولوجية والفانيليا، ويُسأل المتعلمون عن دور كل مادة في العجين.",
        "يُربط المحتوى بوحدات تحضير حلويات اللوز والسميد، حيث تحدد الدهون قوام العجين وتحدد العوامل الرافعة انتفاخه.",
        "تُطرح مشكلة عملية: عجينة لم تنتفخ رغم مطابقة المقادير، فما الأسباب المحتملة؟",
        "تُعرض المعدات الأساسية المستعملة في الورشة وعلاقتها بسلامة العمل ودقة الإنتاج."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "الدهون: الزبدة والسمن والزيوت والمارغرين، وتختلف في درجة الانصهار والطعم والقدرة على تكوين طبقات.",
        "العوامل الرافعة: الخميرة الكيميائية والخميرة البيولوجية، وتحتاج كل واحدة إلى شروط حرارة ورطوبة مناسبة.",
        "المنكهات والملونات: طبيعية أو صناعية، وتُستعمل بجرعات محددة تحترم الذوق والسلامة.",
        "البيض والملح والشوكولاتة والفواكه: مواد تؤثر في البنية والطعم واللون، وتحتاج شروط حفظ خاصة."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "زبدة باردة في عجين مورق تعطي طبقات واضحة، بينما الزبدة الطرية جداً تدمج الطبقات وتفقد العجين قوامه.",
        "اختبار خميرة كيميائية قديمة: تُوضع ملعقة صغيرة في ماء دافئ، فإذا لم تظهر فقاعات تُستبدل.",
        "إذابة الشوكولاتة في حمام مائي دون ملامسة الماء، مع تحريك هادئ للحفاظ على اللمعان وتجنب الاحتراق."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: تسخين الخميرة البيولوجية فوق خمسين درجة مئوية، فتموت الخلايا وتتوقف عن الرفع. التصحيح: استعمال ماء دافئ فقط.",
        "خطأ: الإفراط في الملح أو المنكهات لإخفاء عيب في مادة أخرى. التصحيح: الالتزام بالمقادير وعلاج سبب العيب.",
        "خطأ: تخزين الشوكولاتة في حرارة عالية فتبيضّ سطحها. التصحيح: حفظها في مكان بارد وجاف بعيداً عن الروائح.",
        "خطأ: خلط الدهون الساخنة بالسوائل الباردة دفعة واحدة. التصحيح: إضافة تدريجية مع تحريك منتظم."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "اختبار رفع ثلاث عينات عجين بثلاث نسب مختلفة من الخميرة، ومقارنة الحجم والقوام بعد الطهي.",
        "مقارنة لون وطعم منكه طبيعي بمنكه صناعي بالتركيز نفسه، وتسجيل الفرق في بطاقة تحكيم.",
        "جرد المعدات المستعملة، والتحقق من سلامة الأسلاك والقطع قبل بدء العمل."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "وزن المواد الصلبة والسائلة بمقاييس منفصلة لتفادي الأخطاء الناتجة عن اختلاف الكثافة.",
        "ضبط حرارة الحمام المائي ومراقبتها بميزان حرارة، وعدم ترك الشوكولاتة دون تحريك.",
        "تنظيف المعدات بعد كل استعمال وتجفيفها، وفحص العجانة والمرقاق قبل التشغيل."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC1 L02 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC1_L02"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc2_l01.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC2",
  "MODULE_CODE_TITLE": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
  "LESSON_NUMBER": "01",
  "LESSON_TITLE": "الحصة الأولى: النظافة الشخصية ونظافة المحل والأدوات",
  "TARGET_COMPETENCE": "يطبق المتعلم قواعد النظافة الشخصية ونظافة المحل والأدوات في المطبخ",
  "INTERMEDIATE_OBJECTIVE": "تثبيت ممارسات النظافة الوقائية قبل التعامل مع المواد الغذائية",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُفتتح الحصة بملاحظة صور لمطبخين، أحدهما نظيف والآخر مهمل، ويُطلب تحديد المخاطر في كل صورة.",
        "يُذكر أن وحدة النظافة والسلامة تمتد على 12 ساعة، وأنها شرط أساسي في كل وحدات التحضير العملية.",
        "يُطرح السؤال: كيف تنتقل الجراثيم من اليد أو الأداة إلى الحلوى دون أن نراها؟",
        "تُربط الحصة ببرنامج حلويات تقليدية، حيث تُلمس العجائن والحشوات مباشرة باليد، فتصبح النظافة جزءاً من الصنعة."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "النظافة الشخصية: غسل اليدين لمدة أربعين إلى ستين ثانية، تقصير الأظافر، لباس عمل نظيف، تغطية الشعر.",
        "نظافة المحل: تنظيف الأرضيات والأسطح والتهوية، وفصل مناطق التحضير عن مناطق الغسل والتخزين.",
        "نظافة الأدوات: إزالة البقايا ثم الغسل ثم الشطف ثم التعقيم، مع تخصيص أدوات لكل نوع من المواد.",
        "الامتناع عن العمل عند الإصابة بمرض معدي أو جرح مكشوف، وإبلاغ المسؤول فوراً."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "غسل اليدين قبل وبعد التعامل مع البيض، لأن قشرة البيض قد تحمل تلوثاً ميكروبياً.",
        "جدول تنظيف يومي يحدد الأسطح والأدوات وعدد المرات والمسؤول عن التنفيذ.",
        "تعقيم أوعية العجين الدهني بماء ساخن ومنظف مخصص، لأن الدهون تعيق فعل المنظف العادي."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: استعمال قطعة تنظيف واحدة لكل الأسطح. التصحيح: تخصيص قطع بألوان مختلفة لكل منطقة.",
        "خطأ: خلط منظفات مختلفة اعتقاداً أن الخليط أقوى. التصحيح: استعمال كل منتج وفق تعليمات الشركة دون خلط.",
        "خطأ: ترك الأدوات رطبة بعد الغسل. التصحيح: تجفيفها وتخزينها في مكان تهوية جيد.",
        "خطأ: مسح اليدين بمريلة العمل. التصحيح: استعمال مناديل ورقية وغسل اليدين."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تطبيق عملي لغسل اليدين بالتقنية الصحيحة، مع ملاحظة كل خطوة من قبل المتعلمين.",
        "إعداد خطة تنظيف بسيطة للمطبخ تحدد المهام اليومية والأسبوعية والمسؤول عن كل مهمة.",
        "فحص مخزن مواد التنظيف والتأكد من الملصقات وتواريخ الصلاحية وعدم وجود عبوات مفتوحة قديمة."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "الترتيب الصحيح للتنظيف: من الأعلى إلى الأسفل، ومن المنطقة النظيفة إلى المنطقة الوسخة.",
        "تحضير محلول مطهر بالتركيز الموصى به، وعدم زيادة الجرعة لأنها لا تزيد الفعالية وقد تضر الأسطح.",
        "ترك الأسطح وقت التلامس المحدد قبل الشطف، واحترام تعليمات كل منتج."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC2 L01 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC2_L01"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc2_l02.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC2",
  "MODULE_CODE_TITLE": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
  "LESSON_NUMBER": "02",
  "LESSON_TITLE": "الحصة الثانية: نظافة المواد الأولية والمنتجات وحفظها",
  "TARGET_COMPETENCE": "يطبق المتعلم قواعد نظافة المواد الأولية والمنتجات وطرق حفظها",
  "INTERMEDIATE_OBJECTIVE": "الوقاية من التلوث الميكروبي وضمان سلامة المنتج حتى استهلاكه",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض عينات من حليب وعصير وفواكه في حالات مختلفة، ويُطلب تحديد العينة الصالحة والعينة الفاسدة.",
        "يُربط الدرس بأساسيات الأحياء الدقيقة: كائنات لا تُرى بالعين، لكنها تسبب تغير الطعم والرائحة وقد تسبب مرضاً.",
        "يُطرح سؤال: لماذا تفسد حشوة في الثلاجة بينما تبقى أخرى سليمة المدة نفسها؟",
        "يُذكر أن سلامة المنتج تبدأ من استلام المادة الأولية ولا تنتهي عند الطهي."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "التلوث الميكروبي: بكتيريا وفطريات وخمائر، تنمو في شروط حرارة ورطوبة وغذاء ووقت ملائمة.",
        "النظافة الوقائية: فصل المواد الخام عن المطهوة، تغطية الأواني، تبريد سريع، ومنع التلامس بين الأسطح.",
        "طرق الحفظ: التخزين الجاف للمواد الحبوبية والسكرية، والتبريد للمنتجات الرطبة، والتجميد لما يُحفظ طويلاً.",
        "التتبع: تاريخ الاستلام وتاريخ الفتح وتاريخ الإنتاج، مع قاعدة أول ما يدخل أول ما يخرج."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "علبة حليب منتفخة أو ذات رائحة غريبة تُرفض فوراً، حتى لو كان تاريخ صلاحيتها سليماً.",
        "تبريد حشوة اللوز بعد التحضير خلال ساعتين، وتغطيتها بغلاف ملامس للسطح لمنع الجفاف والتلوث.",
        "حفظ اللوز في وعاء محكم بعيداً عن الرطوبة والروائح، لأن الدهون تمتص الروائح بسرعة."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: إعادة تجميد مادة بعد إذابتها. التصحيح: استخدامها مرة واحدة بعد الإذابة وعدم إرجاعها إلى المجمد.",
        "خطأ: ترك الطعام المطهو في حرارة الغرفة ساعات. التصحيح: تبريده سريعاً ثم حفظه في الثلاجة.",
        "خطأ: استعمال لوح تقطيع واحد للحم والخضر. التصحيح: تخصيص ألواح بألوان مختلفة وفصل الاستعمال.",
        "خطأ: تعبئة الحاويات دون بطاقة تعريف. التصحيح: كتابة الاسم والتاريخ على كل حاوية."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "مراقبة درجة حرارة الثلاجة والمجمد وتسجيلها في جدول يومي.",
        "وضع بطاقات تاريخ على الحاويات، وترتيب المخزن وفق قاعدة الأقدم أولاً.",
        "تجربة مراقبة عينة فاكهة لمدة أسبوع، وتوثيق علامات التلف يوماً بيوم."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "التبريد السريع بوضع الوعاء في حمام مائي مثلج مع تحريك لطيف، بدل تركه يبرد ببطء.",
        "تعقيم البرطمانات قبل التعبئة، وتجفيفها جيداً لمنع نمو الفطريات.",
        "فحص الثلاجة من الداخل أسبوعياً، وإزالة المواد منتهية الصلاحية أو مجهولة المصدر."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC2 L02 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC2_L02"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc2_l03.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC2",
  "MODULE_CODE_TITLE": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
  "LESSON_NUMBER": "03",
  "LESSON_TITLE": "الحصة الثالثة: السلامة المهنية والوقاية من المخاطر",
  "TARGET_COMPETENCE": "يتعرف المتعلم مخاطر مهنة الحلويات ويطبق إجراءات الوقاية منها",
  "INTERMEDIATE_OBJECTIVE": "تقليل حوادث العمل في المطبخ وحماية المتعلم والمعدات",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض صور لحوادث محتملة في المطبخ: جرح بسكين، حرق بفرن، صعقة كهربائية، وانزلاق على أرضية مبللة.",
        "يُطرح السؤال: أي خطر منها يمكن منعه بسهولة، وأيها يحتاج تدريباً خاصاً؟",
        "يُربط المحتوى ببرنامج التكوين الذي ينص على معرفة أخطار وسط العمل ووسائل الوقاية والحماية.",
        "تُذكر المخاطر الصحية للمهنة: مشاكل تنفسية بسبب الغبار والفروق الحرارية، وحساسية جلدية، وإجهاد الوقوف الطويل."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "المخاطر الميكانيكية: العجانة والمرقاق والفرامة، وتُمنع فيها اليدان قرب الأجزاء المتحركة.",
        "المخاطر الكهربائية: أسلاك تالفة، ماء قرب المقابس، أجهزة دون تأريض، وتُمنع الإصلاحات العشوائية.",
        "الحروق: الأفران والصواني والسوائل الساخنة والبخار، وتحتاج قفازات وأدوات مناسبة.",
        "الجروح: السكاكين والقطع الحادة، وتُحمل السكين باتجاه الأسفل وبعيداً عن الجسم."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "فصل الآلة عن الكهرباء قبل فتحها للتنظيف، والانتظار حتى تتوقف الأجزاء المتحركة تماماً.",
        "استعمال قفاز حراري عند إخراج صينية من الفرن، ووضع الصينية على سطح مقاوم للحرارة.",
        "حمل السكين بحدها نحو الأسفل، وعدم تركها في حوض الغسل مغمورة في الماء."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: تنظيف آلة وهي موصولة بالكهرباء. التصحيح: فصل التيار أولاً ووضع لافتة تحذير.",
        "خطأ: وضع سائل ساخن قرب حافة الطاولة. التصحيح: وضعه في الوسط واستعمال أوعية مستقرة.",
        "خطأ: إطفاء حريق زيت بالماء. التصحيح: تغطية الوعاء بغطاء أو استعمال طفاية مناسبة.",
        "خطأ: المشي فوق أرضية مبللة دون علامة تحذير. التصحيح: تجفيف فوري ووضع لافتة حتى الجفاف."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "جولة تفتيش للمطبخ يسجل فيها المتعلمون المخاطر ويقترحون إجراء وقاية لكل خطر.",
        "تمرين على إخلاء المكان عبر المخرج المخصص، وتحديد نقطة التجمع.",
        "فحص طفاية الحريق والتحقق من تاريخ الصلاحية والضغط وطريقة الاستعمال."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "القطع بسكين حادة مع تثبيت المادة على لوح ثابت، لأن السكين غير الحادة تنزلق وتسبب جرحاً.",
        "رفع الأشياء الثقيلة بالثني من الركبتين وإبقاء الظهر مستقيماً.",
        "توجيه مقابض الأواني إلى الداخل بعيداً عن الممرات، لمنع اصطدامها أو سكبها."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC2 L03 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC2_L03"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mc2_l04.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MC2",
  "MODULE_CODE_TITLE": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
  "LESSON_NUMBER": "04",
  "LESSON_TITLE": "الحصة الرابعة: الإسعاف الأولي وخطة الطوارئ والامتثال",
  "TARGET_COMPETENCE": "يطبق المتعلم الإسعاف الأولي وإجراءات الطوارئ ووثائق الامتثال",
  "INTERMEDIATE_OBJECTIVE": "ضمان استجابة سليمة للحوادث وتوثيق إجراءات السلامة",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض حالة افتراضية: سقط إناء ماء ساخن على يد عامل، فما أول إجراء يجب القيام به؟",
        "يُطرح السؤال: هل نبدأ بالإسعاف أم بالاتصال أم بتوثيق الحادث؟ ولماذا؟",
        "يُربط الدرس بختام وحدة السلامة، حيث تُجمع المعارف السابقة في خطة طوارئ واضحة.",
        "يُذكر أن الامتثال لا يعني حفظ القواعد فقط، بل تطبيقها وتسجيلها والتحقق منها دورياً."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "الإسعاف الأولي: إجراءات فورية بسيطة للحروق والجروح والاختناق والصدمة قبل وصول المساعدة.",
        "خطة الطوارئ: أرقام الاتصال، مخارج النجاة، نقطة التجمع، مواقع الطفايات وصناديق الإسعاف.",
        "الامتثال: مطابقة العمل للمعايير الصحية والسلامة، والاحتفاظ بسجلات التفتيش والتصحيح.",
        "التوثيق: تسجيل الحادث أو المخالفة والإجراء المتخذ لمنع تكرارها."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "حرق بسيط: تبريد المنطقة بماء جار فاتر مدة عشر إلى خمس عشرة دقيقة، ثم تغطية نظيفة دون فقء الفقاعات.",
        "جرح سطحي: تنظيف الجرح وضغطه بشاش نظيف ورفع العضو، ثم طلب المساعدة إذا استمر النزف.",
        "فحص شهري لطفاية الحريق وسجل الإسعافات الأولية، مع استبدال المواد المنتهية."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: وضع الثلج مباشرة على الحرق. التصحيح: استعمال ماء جار فاتر وعدم تعريض الجلد لصدمة حرارية.",
        "خطأ: تجاهل جرح صغير لأنه لا يؤلم كثيراً. التصحيح: تنظيفه وتغطيته ومنع تلوثه.",
        "خطأ: عدم تسجيل الحادث اعتقاداً أنه لن يتكرر. التصحيح: توثيق كل حادث وتحليل أسبابه.",
        "خطأ: الاتصال بالطوارئ دون تحديد المكان بدقة. التصحيح: ذكر العنوان والطابق ووصف الحالة."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تمرين محاكاة لإسعاف حرق بسيط، مع توزيع الأدوار: مسعف، مساعد، متصل بالطوارئ.",
        "ملء سجل سلامة يومي يشمل الملاحظات والإجراءات المصححة وتوقيع المسؤول.",
        "مراجعة قائمة تحقق شاملة للمطبخ قبل بدء الإنتاج."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "تقييم المكان قبل الإسعاف للتأكد من عدم وجود خطر على المسعف نفسه.",
        "الاتصال بالطوارئ بمعلومات واضحة: الموقع، عدد المصابين، نوع الإصابة، والخدمات المطلوبة.",
        "توثيق الحادث بعد الاستجابة، مع ذكر الوقت والإجراءات والشهود لتحسين الوقاية مستقبلاً."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MC2 L04 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MC2_L04"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq1_l01.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ1",
  "MODULE_CODE_TITLE": "HRT04Q - MQ1: تحضير حلويات اللوز",
  "LESSON_NUMBER": "01",
  "LESSON_TITLE": "الحصة الأولى: تقشير اللوز وطحنه",
  "TARGET_COMPETENCE": "يقشر المتعلم اللوز ويطحنه وفق درجة الطحن المطلوبة",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة التقشير والطحن مع الحفاظ على خصائص اللوز",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض كمية من اللوز الخام، ويُطرح السؤال: لماذا يختلف طعم الحلوى عندما يُستعمل لوز غير مقشر أو قديم؟",
        "يُذكر أن وحدة حلويات اللوز تمتد على 108 ساعات، وأن أول كفاءة فيها هي تقشير اللوز وطحنه.",
        "تُبيّن أهمية هذه المرحلة في تحديد قوام الحشوة ولونها وطعمها النهائي.",
        "يُطلب من المتعلمين ملاحظة الفرق بين لوز مقشر حديثاً ولوز مقشر محفوظ مدة طويلة."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "اختيار اللوز: حبات صلبة، لون منتظم، رائحة زكية، وخلوّ من العفن أو الثقوب أو المرارة.",
        "التقشير: نقع قصير في ماء ساخن ثم صدمة بماء بارد، فتنفصل القشرة دون فقدان اللب.",
        "الطحن: درجة ناعمة أو خشنة حسب الوصفة، مع تجنب الطحن الطويل الذي يحرر الزيت.",
        "الحفظ: وعاء محكم بعيداً عن الرطوبة والضوء والروائح القوية."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "نقع اللوز خمس إلى عشر دقائق في ماء ساخن غير مغلي، ثم تقشيره بسهولة بين الإبهام والسبابة.",
        "طحن اللوز على دفعات قصيرة، مع توقف متقطع لتبريد الفرامة ومنع تحول اللوز إلى عجينة زيتية.",
        "فحص درجة الطحن بالمنخل: ما يبقى فوقه خشن، وما يعبره ناعم، ويُختار حسب الحلوى."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: نقع اللوز مدة طويلة في الماء. التصحيح: الاكتفاء بالوقت اللازم وعدم ترك اللوز يتشرب ماءً زائداً.",
        "خطأ: الطحن المستمر دون توقف. التصحيح: الطحن على دفعات وتنظيف الفرامة بينها.",
        "خطأ: استعمال لوز قديم أو مرّ الطعم. التصحيح: فحص عينة وتذوقها قبل بدء الإنتاج.",
        "خطأ: تقشير اللوز ثم تركه مكشوفاً. التصحيح: تجفيفه وحفظه فوراً في وعاء محكم."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تقشير كيلوغرام واحد من اللوز وتصنيف الحبات المقشرة عن غير المقشرة.",
        "طحن كمية ناعمة وأخرى خشنة، ثم مقارنة القوام والاستعمال المناسب لكل درجة.",
        "تعبئة اللوز المطحون في حاويات بتاريخ واضح وحفظه في مكان جاف."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "ضبط حرارة ماء النقع دون الغليان العنيف، لأن الغليان يسلق الطبقة الخارجية ويغير الطعم.",
        "تجفيف اللوز جيداً قبل الطحن لمنع تشكل كتل رطبة داخل الفرامة.",
        "تنظيف شفرات الفرامة بعد كل دفعة، لأن بقايا اللوز الزيتية تزنخ بسرعة."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ1 L01 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ1_L01"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq1_l02.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ1",
  "MODULE_CODE_TITLE": "HRT04Q - MQ1: تحضير حلويات اللوز",
  "LESSON_NUMBER": "02",
  "LESSON_TITLE": "الحصة الثانية: تحلية مسحوق اللوز وترطيبه وتحضير الحشوات",
  "TARGET_COMPETENCE": "يحضر المتعلم حشوات اللوز بالتحلية والترطيب المناسبين",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة ضبط نسبة السكر والسائل للحصول على حشوة متماسكة",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض حشوتان، واحدة متماسكة وأخرى سائلة، ويُسأل المتعلمون عن سبب الاختلاف رغم استعمال المكونات نفسها.",
        "يُربط الدرس بالكفاءة الثانية في وحدة اللوز: تحلية مسحوق اللوز وترطيبه وتحضير الحشوات.",
        "يُطرح السؤال: كيف نضيف السائل دون أن تفقد الحشوة تماسكها؟",
        "تُذكر أهمية الذوق والفحص الحسي في تقييم الحشوة قبل استعمالها."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "التحلية: سكر ناعم أو عسل، وتُضبط الكمية حسب نوع الحلوى ودرجة حلاوة اللوز.",
        "الترطيب: ماء زهر أو ماء ورد أو بياض بيض، ويُضاف تدريجياً حتى الوصول إلى القوام المطلوب.",
        "الحشوة: خليط لوز مطحون وسكر وسائل، يجب أن يكون متجانساً ومتماسكاً وسهل التشكيل.",
        "التوازن: زيادة السكر تجعل الحشوة سائلة، وزيادة السائل تجعلها لزجة أو سريعة التلف."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "إضافة ملعقة صغيرة من ماء الزهر تدريجياً مع العجن، حتى تتكون كرة متماسكة لا تلتصق باليد.",
        "اختبار الضغط: ضغط كمية صغيرة في راحة اليد، فإذا حافظت على شكلها كانت جاهزة.",
        "مقارنة ثلاث نسب من السكر في ثلاث عينات، وتسجيل الفرق في القوام والطعم."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: إضافة كل السائل دفعة واحدة. التصحيح: الإضافة التدريجية مع العجن بعد كل إضافة.",
        "خطأ: الإفراط في السكر لإطالة مدة الحفظ. التصحيح: احترام النسبة وتخزين الحشوة مبردة.",
        "خطأ: العجن الطويل بعد تماسك الحشوة. التصحيح: التوقف فور الحصول على القوام المطلوب.",
        "خطأ: ترك الحشوة مكشوفة. التصحيح: تغطيتها وتبريدها مباشرة بعد التحضير."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تحضير حشوة لوز بكمية نصف كيلوغرام وضبط قوامها بالفحص اليدوي.",
        "إنتاج ثلاث عينات بنسب سكر مختلفة وعرضها للمقارنة الجماعية.",
        "تعبئة الحشوة في وعاء نظيف وتخزينها مبردة مع بطاقة تاريخ."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "وزن السكر واللوز بدقة قبل الخلط لضمان تكرار النتيجة في الدفعات التالية.",
        "إضافة السائل بالقطرات قرب نهاية العجن لتفادي تجاوز الكمية.",
        "ترك الحشوة ترتاح ثلاثين دقيقة قبل التشكيل لتتماسك وتتوزع النكهة."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ1 L02 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ1_L02"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq1_l03.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ1",
  "MODULE_CODE_TITLE": "HRT04Q - MQ1: تحضير حلويات اللوز",
  "LESSON_NUMBER": "03",
  "LESSON_TITLE": "الحصة الثالثة: عجائن اللوز وتشكيلها وطهيها",
  "TARGET_COMPETENCE": "يحضر المتعلم عجائن اللوز ويشكلها ويطهوها وفق معايير الجودة",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة التشكيل المنتظم والطهي المتوازن",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض صينية حلويات مشققة وأخرى متماسكة، ويُطلب تفسير الفرق رغم تطابق المقادير.",
        "يُربط الدرس بالكفاءة الثالثة: إنجاز العجائن وطهيها قبل التشكيل أو بعده.",
        "يُطرح السؤال: ما العلاقة بين درجة حرارة الفرن وشكل الحلوى النهائي؟",
        "يُذكر أن التشكيل المنتظم يسهل الطهي المتساوي ويعطي مظهراً مهنياً."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "عجينة اللوز: لوز مطحون وسكر وبياض بيض أو سائل عطري، وتختلف نسبها حسب نوع الحلوى.",
        "التشكيل: كرات أو أسطوانات أو أشكال مسطحة، ويُستعمل الميزان لضمان تساوي القطع.",
        "الطهي: فرن متوسط الحرارة، ومراقبة اللون لأن اللوز يحترق بسرعة.",
        "التبريد: ترك القطع على شبكة حتى تبرد تماماً قبل التزيين أو التخزين."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "تشكيل كرات بقطر سنتيمترين، ووزن كل كرة للتأكد من تساوي الحجم.",
        "خبز على حرارة مئة وستين إلى مئة وثمانين درجة مئوية مدة اثنتي عشرة إلى خمس عشرة دقيقة حتى اللون الذهبي الفاتح.",
        "تبريد القطع على شبكة معدنية لمنع تكوّن البخار أسفلها وتجنب الالتصاق."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: فرن شديد الحرارة. التصحيح: ضبط الحرارة والتحقق منها بميزان فرن.",
        "خطأ: عجينة لزجة تلتصق باليد. التصحيح: إضافة لوز مطحون قليل حتى تماسكها.",
        "خطأ: صينية غير مدهونة أو غير مفروشة. التصحيح: تجهيز الصينية قبل التشكيل.",
        "خطأ: تفاوت أحجام القطع. التصحيح: الوزن أو القياس بالقالب."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تشكيل عشرين قطعة متساوية الحجم وترتيبها على الصينية بمسافات منتظمة.",
        "خبز دفعتين بحرارتين مختلفتين ومقارنة اللون والقوام والطعم.",
        "تقييم المنتج النهائي وفق بطاقة تشمل الشكل واللون والرائحة والطعم."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "تسخين الفرن مسبقاً والانتظار حتى تستقر الحرارة قبل إدخال الصينية.",
        "تدوير الصينية في منتصف الطهي لضمان توزيع الحرارة بشكل متساوٍ.",
        "عدم فتح الفرن كثيراً أثناء الطهي، لأن تغير الحرارة يفاجئ العجين ويهبط به."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ1 L03 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ1_L03"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq1_l04.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ1",
  "MODULE_CODE_TITLE": "HRT04Q - MQ1: تحضير حلويات اللوز",
  "LESSON_NUMBER": "04",
  "LESSON_TITLE": "الحصة الرابعة: تزيين حلويات اللوز وتلميعها وتقييمها",
  "TARGET_COMPETENCE": "يزين المتعلم حلويات اللوز ويلمعها ويقيم المنتج النهائي",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة التزيين المتوازن وتقييم الجودة",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض صينيتان، إحداهما مزدحمة بالتزيين والأخرى متوازنة، ويُطلب اختيار الأجمل وتبرير الاختيار.",
        "يُربط الدرس بالكفاءة الرابعة: تزيين الحلويات وتلميعها وتقديمها.",
        "يُطرح السؤال: هل التزيين الكثير يزيد قيمة الحلوى أم يفسد مظهرها؟",
        "يُذكر أن التقييم الحسي جزء من مهنة الحلويات، ولا يقل أهمية عن التحضير."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "التلميع: شراب سكر أو عسل أو بياض مخفوق، يمنح السطح لمعاناً ويحميه من الجفاف.",
        "التزيين: لوز مقشر أو فستق مفروم أو سمسم أو قوالب صغيرة، يوضع بكمية متوازنة.",
        "التقييم: فحص اللون والشكل والرائحة والطعم والقوام، ومقارنة النتيجة بالمعايير المحددة.",
        "التقديم: ترتيب القطع في صينية عرض نظيفة وبمسافات مناسبة."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "دهن سطح القطعة بطبقة خفيفة من شراب السكر بعد الطهي والتبريد، ثم تركها تجف.",
        "رش الفستق المفروم في وسط القطعة فقط لإبراز الشكل دون تغطيته.",
        "بطاقة تقييم من خمس نقاط: اللون، الشكل، الرائحة، الطعم، القوام."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: تلميع القطع وهي ساخنة. التصحيح: الانتظار حتى التبريد الكامل.",
        "خطأ: تزيين زائد يغطي شكل الحلوى. التصحيح: الاكتفاء بعنصر أو عنصرين متوازنين.",
        "خطأ: تخزين الحلويات المزينة في مكان رطب. التصحيح: علبة محكمة في مكان جاف.",
        "خطأ: عدم تسجيل ملاحظات التقييم. التصحيح: تدوين النتائج للاستفادة في الدفعة التالية."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تجهيز صينية عرض نهائية من إنتاج الحصة السابقة وتزيينها.",
        "تحكيم جماعي للعينات وفق بطاقة التقييم واختيار أفضل دفعة.",
        "تغليف عينة في علبة هدية مع الحفاظ على شكل التزيين."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "استعمال فرشاة ناعمة لتوزيع الشراب بطبقة رقيقة متساوية.",
        "وضع التزيين بملقط صغير لتجنب آثار الأصابع.",
        "ترك التزيين يجف قبل التعبئة لمنع الالتصاق بين القطع."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ1 L04 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ1_L04"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq2_l01.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ2",
  "MODULE_CODE_TITLE": "HRT04Q - MQ2: تحضير حلويات السميد",
  "LESSON_NUMBER": "01",
  "LESSON_TITLE": "الحصة الأولى: تحضير السميد وترطيبه",
  "TARGET_COMPETENCE": "يحضر المتعلم السميد ويرطبه بالدرجة المطلوبة",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة الترطيب التدريجي والتحكم في قوام السميد",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض عينتان من السميد، واحدة جافة وأخرى مرطبة، ويُسأل المتعلمون عن الفرق في الملمس والاستعمال.",
        "يُذكر أن وحدة حلويات السميد تمتد على 84 ساعة، وتشمل الحلويات اليومية والمناسباتية.",
        "يُطرح السؤال: لماذا يحتاج السميد إلى راحة بعد الترطيب قبل التشكيل؟",
        "تُربط الحصة بسلامة المنتج، لأن الترطيب الزائد يسرع التلف ويضعف القوام."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "أنواع السميد: خشن وناعم، ويؤثر كل نوع في قوام الحلوى وقدرتها على التماسك.",
        "الترطيب: رش الماء تدريجياً مع التحريك، حتى تتوزع الرطوبة بشكل متساوٍ.",
        "الراحة: ترك السميد المرطب مغطى مدة عشرين إلى ثلاثين دقيقة لامتصاص الماء.",
        "الفحص: ضغط حفنة في اليد، فإن تماسكت دون أن تسيل كانت نسبة الماء مناسبة."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "رش مئة ملليلتر من الماء على خمسمئة غرام من السميد على دفعات مع التحريك.",
        "تغطية الوعاء وتركه عشرين دقيقة، ثم فحص القوام قبل إضافة أي مكون آخر.",
        "مقارنة سميد خشن وناعم بعد الترطيب، وملاحظة الفرق في التماسك."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: صب الماء دفعة واحدة. التصحيح: الرش التدريجي مع التحريك المستمر.",
        "خطأ: عدم ترك السميد يرتاح. التصحيح: احترام مدة الراحة وتغطية الوعاء.",
        "خطأ: استعمال سميد قديم ذي رائحة. التصحيح: فحص الرائحة وتاريخ الصلاحية قبل البدء.",
        "خطأ: ترطيب كمية كبيرة لا تُستهلك في الوقت المناسب. التصحيح: تحضير ما يكفي للدفعة."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تحضير دفعة أساسية من السميد المرطب وفحصها يدوياً.",
        "مقارنة ثلاث نسب ماء مختلفة وتسجيل أثرها في القوام.",
        "تخزين السميد المرطب مبرداً مع بطاقة وقت التحضير."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "الوزن الدقيق للسميد والماء لضمان تكرار النتيجة.",
        "استعمال بخاخ ماء لتوزيع الرطوبة بانتظام بدل الصب المباشر.",
        "تغطية الوعاء بقطعة قماش نظيفة أو غلاف غذائي أثناء الراحة."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ2 L01 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ2_L01"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq2_l02.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ2",
  "MODULE_CODE_TITLE": "HRT04Q - MQ2: تحضير حلويات السميد",
  "LESSON_NUMBER": "02",
  "LESSON_TITLE": "الحصة الثانية: سحق السميد وعجنه وتشكيله",
  "TARGET_COMPETENCE": "يسحق المتعلم السميد ويعجنه ويشكله وفق القوام المطلوب",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة السحق والعجن الخفيف والتشكيل المنتظم",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض عجينتان، واحدة حبيبية وأخرى متماسكة جداً، ويُطلب تحديد الاستعمال المناسب لكل منهما.",
        "يُربط الدرس بالكفاءة الخاصة بإنجاز حلويات السميد اليومية والمناسباتية.",
        "يُطرح السؤال: ما الفرق بين السحق والعجن، ولماذا الخلط بينهما يفسد القوام؟",
        "يُذكر أن الزبدة الباردة تلعب دوراً مركزياً في تكوين القوام الرملي المطلوب."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "السحق: دمج الزبدة الباردة مع السميد حتى الحصول على حبيبات رملية متساوية.",
        "العجن: إضافة السكر والسائل برفق حتى تماسك الخليط دون المبالغة.",
        "التشكيل: أقراص أو أصابع أو قوالب، مع تساوي الحجم والسماكة.",
        "الراحة: ترك العجين مدة قصيرة قبل التشكيل يسهل العمل ويمنع التشقق."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "فرك مئتي غرام من الزبدة الباردة مع خمسمئة غرام من السميد بأطراف الأصابع حتى التفتت.",
        "إضافة مئة غرام من السكر وماء الزهر تدريجياً حتى تماسك الخليط.",
        "تشكيل أقراص بقطر أربعة سنتيمترات وسماكة متساوية باستعمال القالب."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: استعمال زبدة مذابة. التصحيح: استعمال زبدة باردة مقطعة مكعبات.",
        "خطأ: العجن المفرط بعد التماسك. التصحيح: التوقف فور اختفاء الحبيبات الجافة.",
        "خطأ: تفاوت سماكة القطع. التصحيح: استعمال قالب أو مسطرة قياس.",
        "خطأ: تشكيل العجين وهو دافئ. التصحيح: ترك العجين يرتاح ويبرد قليلاً."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "إنتاج ثلاثين قرصاً متساوياً وترتيبها على صينية جاهزة.",
        "مقارنة قوام عينتين، واحدة عُجنت قليلاً وأخرى عُجنت كثيراً.",
        "تغطية العجين الزائد وحفظه مبرداً للاستعمال في اليوم التالي."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "تقطيع الزبدة إلى مكعبات صغيرة قبل السحق لتوزيعها بسرعة.",
        "العجن بأطراف الأصابع أو بملعقة مسطحة، وتجنب حرارة اليد الزائدة.",
        "قياس القطر والسماكة لضمان طهي متساوٍ."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ2 L02 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ2_L02"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq2_l03.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ2",
  "MODULE_CODE_TITLE": "HRT04Q - MQ2: تحضير حلويات السميد",
  "LESSON_NUMBER": "03",
  "LESSON_TITLE": "الحصة الثالثة: طهي حلويات السميد والتزيين قبل الطهي",
  "TARGET_COMPETENCE": "يطهو المتعلم حلويات السميد ويزينها قبل الطهي",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة ضبط حرارة الطهي والتزيين المسبق",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض حلويات سميد بعضها باهت والبعض الآخر ذهبي، ويُسأل المتعلمون عن سبب الاختلاف.",
        "يُربط الدرس بمرحلة الطهي التي تشمل الخبز أو القلي حسب نوع الحلوى.",
        "يُطرح السؤال: كيف نعرف أن الزيت أو الفرن في الحرارة المناسبة؟",
        "يُذكر أن التزيين قبل الطهي يجب أن يتحمل الحرارة ولا يحترق."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "الخبز: حرارة مئة وثمانين درجة مئوية، ومراقبة اللون حتى الذهبي.",
        "القلي: زيت بحرارة مئة وسبعين درجة مئوية، وعدم ازدحام المقلاة.",
        "التزيين قبل الطهي: سمسم أو لوز أو سكر، يثبت على السطح قبل الإدخال.",
        "التصفية: وضع القطع المقلية على ورق ماص لإزالة الزيت الزائد."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "خبز أقراص السميد خمس عشرة إلى عشرين دقيقة مع تدوير الصينية في المنتصف.",
        "قلي القطع مدة دقيقتين إلى ثلاث دقائق لكل وجه حتى اللون الذهبي.",
        "رش السمسم على السطح قبل الخبز مباشرة مع ضغط خفيف ليثبت."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: زيت بارد يسبب تشرب العجين للزيت. التصحيح: انتظار الحرارة المناسبة وقياسها.",
        "خطأ: زيت شديد الحرارة يحترق خارجه ويبقى نيئاً داخله. التصحيح: ضبط الحرارة وطهي دفعات صغيرة.",
        "خطأ: تزيين القطع بعد الطهي دون مادة مثبتة. التصحيح: التزيين قبل الطهي أو استعمال شراب خفيف بعده.",
        "خطأ: تكديس القطع بعد القلي. التصحيح: تصفية كل دفعة على حدة."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "خبز دفعة وقلي دفعة أخرى من العجين نفسه ومقارنة الطعم والقوام.",
        "مراقبة حرارة الزيت بميزان حرارة وتسجيل القراءات.",
        "تزيين دفعة بالسمسم وأخرى باللوز ومقارنة الثبات بعد الطهي."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "استعمال ميزان حرارة الزيت بدل التخمين بالعين.",
        "عدم تغطية المقلاة أثناء القلي حتى لا يتكاثف البخار ويعود إلى الزيت.",
        "ترك القطع تجف قليلاً قبل التزيين أو التحلية لضمان التصاق متساوٍ."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ2 L03 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ2_L03"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/json/mq2_l04.json
=================================================================
{
  "DOC_TITLE": "مذكرة الدرس - HRT04Q MQ2",
  "MODULE_CODE_TITLE": "HRT04Q - MQ2: تحضير حلويات السميد",
  "LESSON_NUMBER": "04",
  "LESSON_TITLE": "الحصة الرابعة: تحلية حلويات السميد بالعسل وتزيينها النهائي",
  "TARGET_COMPETENCE": "يحلي المتعلم حلويات السميد بالعسل ويزينها ويقيمها",
  "INTERMEDIATE_OBJECTIVE": "اكتساب مهارة التحلية بالعسل والتقييم الحسي للمنتج",
  "sections": [
    {
      "title": "التهيئة والسياق",
      "content": [
        "تُعرض قطع سميد مغمورة بالعسل وأخرى ذات طبقة خفيفة، ويُطلب تحديد الأفضل من حيث المظهر والطعم.",
        "يُربط الدرس بمرحلة التحلية والتزيين النهائي التي تحدد طابع الحلوى التقليدية.",
        "يُطرح السؤال: لماذا يتشرب بعض السميد العسل بسرعة بينما يبقى غيره جافاً؟",
        "يُذكر أن تقييم المنتج النهائي يشمل اللون والقوام والتماسك والطعم."
      ]
    },
    {
      "title": "المفاهيم الأساسية",
      "content": [
        "شراب العسل: عسل مخفف بقليل من الماء أو ماء الزهر، يُسخن بلطف دون غليان.",
        "الغمس: غمر القطع في الشراب مدة قصيرة، ثم رفعها وتصفيتها.",
        "التزيين النهائي: فستق أو سمسم أو لوز، يضاف بعد التحلية مباشرة.",
        "التقييم: فحص التماسك والتشبع والطعم، ومقارنة النتيجة بالمعايير."
      ]
    },
    {
      "title": "الأمثلة المحللة",
      "content": [
        "تخفيف العسل بعشرة بالمئة من الماء وتسخينه إلى حرارة دافئة فقط.",
        "غمس القطعة ثلاثين ثانية ثم رفعها بملقط ووضعها على شبكة.",
        "رش الفستق المفروم على السطح قبل أن يجف الشراب ليثبت."
      ]
    },
    {
      "title": "الأخطاء الشائعة وتصحيحاتها",
      "content": [
        "خطأ: استعمال عسل بارد فتتكون طبقة سميكة غير متساوية. التصحيح: تسخين العسل بلطف.",
        "خطأ: غمس طويل يتسبب في تشبع مفرط وتفكك القطعة. التصحيح: تحديد مدة الغمس.",
        "خطأ: تكديس القطع بعد التحلية. التصحيح: تركها على شبكة حتى تجف.",
        "خطأ: تعبئة الحلويات قبل الجفاف. التصحيح: الانتظار ثم التعبئة في علبة محكمة."
      ]
    },
    {
      "title": "التطبيقات العملية",
      "content": [
        "تحلية دفعة كاملة بالعسل وتصفيتها على شبكة.",
        "تزيين نصف الدفعة بالفستق ونصفها بالسمسم ومقارنة المظهر.",
        "تغليف الدفعة في علب مناسبة وتقييم ثبات الشكل بعد يوم."
      ]
    },
    {
      "title": "التقنيات والتفاصيل",
      "content": [
        "تسخين العسل على نار هادئة مع تحريك مستمر لمنع الاحتراق.",
        "رفع القطع بملقط نظيف لتجنب آثار الأصابع.",
        "ترك القطع تجف تماماً قبل التعبئة لمنع الالتصاق والتلف."
      ]
    }
  ],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "notes": "مذكرة MQ2 L04 - محتوى معاد صياغته بالعربية الخالصة وفق برنامج HRT04Q.",
  "OUT_NAME": "HRT04Q_MQ2_L04"
}

END FILE

=================================================================
FILE: skill/examples/HRT04Q/lessons.json
=================================================================
[
  {
    "file": "mc1_l01",
    "unit": "MC1",
    "unitTitle": "HRT04Q - MC1: تطبيق مفاهيم التكنولوجيا العامة",
    "number": "01",
    "lessonTitle": "الحصة الأولى: تصنيف المواد الأولية واختيارها",
    "target": "يميز المتعلم المواد الأولية المستعملة في الحلويات التقليدية ويقدر جودتها",
    "intermediate": "تكوين قاعدة معرفية تسمح باختيار المواد الأولية وحفظها بصورة سليمة",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُفتتح الحصة بعرض عينات من الدقيق والسميد والسكر والزبدة والحليب، ويُطرح السؤال: كيف نعرف أن المادة الأولية صالحة قبل استعمالها؟",
          "يُربط الدرس ببرنامج تكوين حلويات تقليدية، ومدته 240 ساعة موزعة على ثلاثة أشهر، ويُذكر أن وحدة التكنولوجيا العامة تمتد على 36 ساعة.",
          "تُبيّن أهمية مرحلة الاختيار في جودة المنتج النهائي، فالمادة الرديئة لا يمكن تصحيحها لاحقاً بالطهي أو التزيين.",
          "يُطلب من المتعلمين استحضار حالات من المطبخ أفسدت فيها مادة أولية دفعة كاملة، ثم تُناقش الأسباب."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الحبوب ومشتقاتها: السميد والدقيق والنشا، وتُفحص باللون والرائحة والرطوبة وخلوّها من التكتل.",
          "منتجات الألبان: الحليب والقشدة والزبدة، وتُقدر جودتها بالطزاجة والرائحة والقوام ودرجة حرارة الحفظ.",
          "السكريات: السكر البلوري والسكر الناعم والجلوكوز والعسل، ويختلف دور كل نوع في التحلية والقوام واللون.",
          "معايير القبول: سلامة العبوة، تاريخ الصلاحية، ظروف النقل والتخزين، ومطابقة المادة للوصفة المطلوبة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "فحص عينة دقيق: تُؤخذ حفنة في اليد، تُشمّ الرائحة، تُضغط برفق، فإذا تكتلت أو ظهرت رائحة عفنة تُرفض.",
          "تمييز السميد الخشن من الناعم: الخشن يصلح لبعض الحلويات التي تحتاج قواماً محبباً، والناعم يصلح لعجائن أكثر تماسكاً.",
          "مقارنة زبدة طازجة بزبدة ذات رائحة حامضة: الأولى تُقبل، والثانية تُرفض مهما كان سعرها أو شكل عبوتها."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تخزين الدقيق في مكان رطب، فيتكتل ويتعفن. التصحيح: حفظه في وعاء محكم الإغلاق بمكان جاف وبارد.",
          "خطأ: استعمال حليب انتهت صلاحيته لأنه لا يبدو متغيراً. التصحيح: احترام التاريخ وفحص الرائحة والقوام قبل الاستعمال.",
          "خطأ: الخلط بين السكر الناعم والسكر البلوري في وصفة واحدة. التصحيح: قراءة الوصفة بتمعن ووزن كل مادة باسمها.",
          "خطأ: شراء كميات كبيرة دون قدرة على تخزينها. التصحيح: تقدير الاستهلاك الأسبوعي وشراء ما يكفي فقط."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "جلسة تعرف حسية على ست مواد أولية، يسجل فيها المتعلم اللون والرائحة والقوام وملاحظاته.",
          "ملء بطاقة تعريف لكل مادة: الاسم، المصدر، تاريخ الاستلام، مدة الحفظ، وطريقة التخزين.",
          "ترتيب المخزن إلى مناطق جافة ومبردة، مع فصل المواد ذات الروائح القوية عن المواد الحساسة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "أخذ عينة صغيرة من كل دفعة وفحصها بصرياً وشمياً قبل إدخالها إلى الإنتاج.",
          "الوزن بميزان رقمي دقيق، لأن الفرق الصغير في المادة يؤثر في القوام والطعم.",
          "تدوين رقم الدفعة وتاريخ فتح العبوة على الغلاف، لتسهيل التتبع وسحب المادة عند الحاجة."
        ]
      }
    ]
  },
  {
    "file": "mc1_l02",
    "unit": "MC1",
    "unitTitle": "HRT04Q - MC1: تطبيق مفاهيم التكنولوجيا العامة",
    "number": "02",
    "lessonTitle": "الحصة الثانية: الدهون والعوامل الرافعة والمنكهات والمعدات",
    "target": "يستعمل المتعلم الدهون والعوامل الرافعة والمنكهات والمعدات استعمالاً صحيحاً",
    "intermediate": "ربط خصائص المواد المساعدة والمعدات بجودة المنتج النهائي",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض عينات من الزبدة والسمن والزيوت والخميرة الكيميائية والبيولوجية والفانيليا، ويُسأل المتعلمون عن دور كل مادة في العجين.",
          "يُربط المحتوى بوحدات تحضير حلويات اللوز والسميد، حيث تحدد الدهون قوام العجين وتحدد العوامل الرافعة انتفاخه.",
          "تُطرح مشكلة عملية: عجينة لم تنتفخ رغم مطابقة المقادير، فما الأسباب المحتملة؟",
          "تُعرض المعدات الأساسية المستعملة في الورشة وعلاقتها بسلامة العمل ودقة الإنتاج."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الدهون: الزبدة والسمن والزيوت والمارغرين، وتختلف في درجة الانصهار والطعم والقدرة على تكوين طبقات.",
          "العوامل الرافعة: الخميرة الكيميائية والخميرة البيولوجية، وتحتاج كل واحدة إلى شروط حرارة ورطوبة مناسبة.",
          "المنكهات والملونات: طبيعية أو صناعية، وتُستعمل بجرعات محددة تحترم الذوق والسلامة.",
          "البيض والملح والشوكولاتة والفواكه: مواد تؤثر في البنية والطعم واللون، وتحتاج شروط حفظ خاصة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "زبدة باردة في عجين مورق تعطي طبقات واضحة، بينما الزبدة الطرية جداً تدمج الطبقات وتفقد العجين قوامه.",
          "اختبار خميرة كيميائية قديمة: تُوضع ملعقة صغيرة في ماء دافئ، فإذا لم تظهر فقاعات تُستبدل.",
          "إذابة الشوكولاتة في حمام مائي دون ملامسة الماء، مع تحريك هادئ للحفاظ على اللمعان وتجنب الاحتراق."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تسخين الخميرة البيولوجية فوق خمسين درجة مئوية، فتموت الخلايا وتتوقف عن الرفع. التصحيح: استعمال ماء دافئ فقط.",
          "خطأ: الإفراط في الملح أو المنكهات لإخفاء عيب في مادة أخرى. التصحيح: الالتزام بالمقادير وعلاج سبب العيب.",
          "خطأ: تخزين الشوكولاتة في حرارة عالية فتبيضّ سطحها. التصحيح: حفظها في مكان بارد وجاف بعيداً عن الروائح.",
          "خطأ: خلط الدهون الساخنة بالسوائل الباردة دفعة واحدة. التصحيح: إضافة تدريجية مع تحريك منتظم."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "اختبار رفع ثلاث عينات عجين بثلاث نسب مختلفة من الخميرة، ومقارنة الحجم والقوام بعد الطهي.",
          "مقارنة لون وطعم منكه طبيعي بمنكه صناعي بالتركيز نفسه، وتسجيل الفرق في بطاقة تحكيم.",
          "جرد المعدات المستعملة، والتحقق من سلامة الأسلاك والقطع قبل بدء العمل."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "وزن المواد الصلبة والسائلة بمقاييس منفصلة لتفادي الأخطاء الناتجة عن اختلاف الكثافة.",
          "ضبط حرارة الحمام المائي ومراقبتها بميزان حرارة، وعدم ترك الشوكولاتة دون تحريك.",
          "تنظيف المعدات بعد كل استعمال وتجفيفها، وفحص العجانة والمرقاق قبل التشغيل."
        ]
      }
    ]
  },
  {
    "file": "mc2_l01",
    "unit": "MC2",
    "unitTitle": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
    "number": "01",
    "lessonTitle": "الحصة الأولى: النظافة الشخصية ونظافة المحل والأدوات",
    "target": "يطبق المتعلم قواعد النظافة الشخصية ونظافة المحل والأدوات في المطبخ",
    "intermediate": "تثبيت ممارسات النظافة الوقائية قبل التعامل مع المواد الغذائية",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُفتتح الحصة بملاحظة صور لمطبخين، أحدهما نظيف والآخر مهمل، ويُطلب تحديد المخاطر في كل صورة.",
          "يُذكر أن وحدة النظافة والسلامة تمتد على 12 ساعة، وأنها شرط أساسي في كل وحدات التحضير العملية.",
          "يُطرح السؤال: كيف تنتقل الجراثيم من اليد أو الأداة إلى الحلوى دون أن نراها؟",
          "تُربط الحصة ببرنامج حلويات تقليدية، حيث تُلمس العجائن والحشوات مباشرة باليد، فتصبح النظافة جزءاً من الصنعة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "النظافة الشخصية: غسل اليدين لمدة أربعين إلى ستين ثانية، تقصير الأظافر، لباس عمل نظيف، تغطية الشعر.",
          "نظافة المحل: تنظيف الأرضيات والأسطح والتهوية، وفصل مناطق التحضير عن مناطق الغسل والتخزين.",
          "نظافة الأدوات: إزالة البقايا ثم الغسل ثم الشطف ثم التعقيم، مع تخصيص أدوات لكل نوع من المواد.",
          "الامتناع عن العمل عند الإصابة بمرض معدي أو جرح مكشوف، وإبلاغ المسؤول فوراً."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "غسل اليدين قبل وبعد التعامل مع البيض، لأن قشرة البيض قد تحمل تلوثاً ميكروبياً.",
          "جدول تنظيف يومي يحدد الأسطح والأدوات وعدد المرات والمسؤول عن التنفيذ.",
          "تعقيم أوعية العجين الدهني بماء ساخن ومنظف مخصص، لأن الدهون تعيق فعل المنظف العادي."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: استعمال قطعة تنظيف واحدة لكل الأسطح. التصحيح: تخصيص قطع بألوان مختلفة لكل منطقة.",
          "خطأ: خلط منظفات مختلفة اعتقاداً أن الخليط أقوى. التصحيح: استعمال كل منتج وفق تعليمات الشركة دون خلط.",
          "خطأ: ترك الأدوات رطبة بعد الغسل. التصحيح: تجفيفها وتخزينها في مكان تهوية جيد.",
          "خطأ: مسح اليدين بمريلة العمل. التصحيح: استعمال مناديل ورقية وغسل اليدين."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تطبيق عملي لغسل اليدين بالتقنية الصحيحة، مع ملاحظة كل خطوة من قبل المتعلمين.",
          "إعداد خطة تنظيف بسيطة للمطبخ تحدد المهام اليومية والأسبوعية والمسؤول عن كل مهمة.",
          "فحص مخزن مواد التنظيف والتأكد من الملصقات وتواريخ الصلاحية وعدم وجود عبوات مفتوحة قديمة."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "الترتيب الصحيح للتنظيف: من الأعلى إلى الأسفل، ومن المنطقة النظيفة إلى المنطقة الوسخة.",
          "تحضير محلول مطهر بالتركيز الموصى به، وعدم زيادة الجرعة لأنها لا تزيد الفعالية وقد تضر الأسطح.",
          "ترك الأسطح وقت التلامس المحدد قبل الشطف، واحترام تعليمات كل منتج."
        ]
      }
    ]
  },
  {
    "file": "mc2_l02",
    "unit": "MC2",
    "unitTitle": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
    "number": "02",
    "lessonTitle": "الحصة الثانية: نظافة المواد الأولية والمنتجات وحفظها",
    "target": "يطبق المتعلم قواعد نظافة المواد الأولية والمنتجات وطرق حفظها",
    "intermediate": "الوقاية من التلوث الميكروبي وضمان سلامة المنتج حتى استهلاكه",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض عينات من حليب وعصير وفواكه في حالات مختلفة، ويُطلب تحديد العينة الصالحة والعينة الفاسدة.",
          "يُربط الدرس بأساسيات الأحياء الدقيقة: كائنات لا تُرى بالعين، لكنها تسبب تغير الطعم والرائحة وقد تسبب مرضاً.",
          "يُطرح سؤال: لماذا تفسد حشوة في الثلاجة بينما تبقى أخرى سليمة المدة نفسها؟",
          "يُذكر أن سلامة المنتج تبدأ من استلام المادة الأولية ولا تنتهي عند الطهي."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التلوث الميكروبي: بكتيريا وفطريات وخمائر، تنمو في شروط حرارة ورطوبة وغذاء ووقت ملائمة.",
          "النظافة الوقائية: فصل المواد الخام عن المطهوة، تغطية الأواني، تبريد سريع، ومنع التلامس بين الأسطح.",
          "طرق الحفظ: التخزين الجاف للمواد الحبوبية والسكرية، والتبريد للمنتجات الرطبة، والتجميد لما يُحفظ طويلاً.",
          "التتبع: تاريخ الاستلام وتاريخ الفتح وتاريخ الإنتاج، مع قاعدة أول ما يدخل أول ما يخرج."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "علبة حليب منتفخة أو ذات رائحة غريبة تُرفض فوراً، حتى لو كان تاريخ صلاحيتها سليماً.",
          "تبريد حشوة اللوز بعد التحضير خلال ساعتين، وتغطيتها بغلاف ملامس للسطح لمنع الجفاف والتلوث.",
          "حفظ اللوز في وعاء محكم بعيداً عن الرطوبة والروائح، لأن الدهون تمتص الروائح بسرعة."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: إعادة تجميد مادة بعد إذابتها. التصحيح: استخدامها مرة واحدة بعد الإذابة وعدم إرجاعها إلى المجمد.",
          "خطأ: ترك الطعام المطهو في حرارة الغرفة ساعات. التصحيح: تبريده سريعاً ثم حفظه في الثلاجة.",
          "خطأ: استعمال لوح تقطيع واحد للحم والخضر. التصحيح: تخصيص ألواح بألوان مختلفة وفصل الاستعمال.",
          "خطأ: تعبئة الحاويات دون بطاقة تعريف. التصحيح: كتابة الاسم والتاريخ على كل حاوية."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "مراقبة درجة حرارة الثلاجة والمجمد وتسجيلها في جدول يومي.",
          "وضع بطاقات تاريخ على الحاويات، وترتيب المخزن وفق قاعدة الأقدم أولاً.",
          "تجربة مراقبة عينة فاكهة لمدة أسبوع، وتوثيق علامات التلف يوماً بيوم."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "التبريد السريع بوضع الوعاء في حمام مائي مثلج مع تحريك لطيف، بدل تركه يبرد ببطء.",
          "تعقيم البرطمانات قبل التعبئة، وتجفيفها جيداً لمنع نمو الفطريات.",
          "فحص الثلاجة من الداخل أسبوعياً، وإزالة المواد منتهية الصلاحية أو مجهولة المصدر."
        ]
      }
    ]
  },
  {
    "file": "mc2_l03",
    "unit": "MC2",
    "unitTitle": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: السلامة المهنية والوقاية من المخاطر",
    "target": "يتعرف المتعلم مخاطر مهنة الحلويات ويطبق إجراءات الوقاية منها",
    "intermediate": "تقليل حوادث العمل في المطبخ وحماية المتعلم والمعدات",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض صور لحوادث محتملة في المطبخ: جرح بسكين، حرق بفرن، صعقة كهربائية، وانزلاق على أرضية مبللة.",
          "يُطرح السؤال: أي خطر منها يمكن منعه بسهولة، وأيها يحتاج تدريباً خاصاً؟",
          "يُربط المحتوى ببرنامج التكوين الذي ينص على معرفة أخطار وسط العمل ووسائل الوقاية والحماية.",
          "تُذكر المخاطر الصحية للمهنة: مشاكل تنفسية بسبب الغبار والفروق الحرارية، وحساسية جلدية، وإجهاد الوقوف الطويل."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "المخاطر الميكانيكية: العجانة والمرقاق والفرامة، وتُمنع فيها اليدان قرب الأجزاء المتحركة.",
          "المخاطر الكهربائية: أسلاك تالفة، ماء قرب المقابس، أجهزة دون تأريض، وتُمنع الإصلاحات العشوائية.",
          "الحروق: الأفران والصواني والسوائل الساخنة والبخار، وتحتاج قفازات وأدوات مناسبة.",
          "الجروح: السكاكين والقطع الحادة، وتُحمل السكين باتجاه الأسفل وبعيداً عن الجسم."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "فصل الآلة عن الكهرباء قبل فتحها للتنظيف، والانتظار حتى تتوقف الأجزاء المتحركة تماماً.",
          "استعمال قفاز حراري عند إخراج صينية من الفرن، ووضع الصينية على سطح مقاوم للحرارة.",
          "حمل السكين بحدها نحو الأسفل، وعدم تركها في حوض الغسل مغمورة في الماء."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تنظيف آلة وهي موصولة بالكهرباء. التصحيح: فصل التيار أولاً ووضع لافتة تحذير.",
          "خطأ: وضع سائل ساخن قرب حافة الطاولة. التصحيح: وضعه في الوسط واستعمال أوعية مستقرة.",
          "خطأ: إطفاء حريق زيت بالماء. التصحيح: تغطية الوعاء بغطاء أو استعمال طفاية مناسبة.",
          "خطأ: المشي فوق أرضية مبللة دون علامة تحذير. التصحيح: تجفيف فوري ووضع لافتة حتى الجفاف."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "جولة تفتيش للمطبخ يسجل فيها المتعلمون المخاطر ويقترحون إجراء وقاية لكل خطر.",
          "تمرين على إخلاء المكان عبر المخرج المخصص، وتحديد نقطة التجمع.",
          "فحص طفاية الحريق والتحقق من تاريخ الصلاحية والضغط وطريقة الاستعمال."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "القطع بسكين حادة مع تثبيت المادة على لوح ثابت، لأن السكين غير الحادة تنزلق وتسبب جرحاً.",
          "رفع الأشياء الثقيلة بالثني من الركبتين وإبقاء الظهر مستقيماً.",
          "توجيه مقابض الأواني إلى الداخل بعيداً عن الممرات، لمنع اصطدامها أو سكبها."
        ]
      }
    ]
  },
  {
    "file": "mc2_l04",
    "unit": "MC2",
    "unitTitle": "HRT04Q - MC2: تطبيق قواعد النظافة والسلامة الأساسية",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: الإسعاف الأولي وخطة الطوارئ والامتثال",
    "target": "يطبق المتعلم الإسعاف الأولي وإجراءات الطوارئ ووثائق الامتثال",
    "intermediate": "ضمان استجابة سليمة للحوادث وتوثيق إجراءات السلامة",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض حالة افتراضية: سقط إناء ماء ساخن على يد عامل، فما أول إجراء يجب القيام به؟",
          "يُطرح السؤال: هل نبدأ بالإسعاف أم بالاتصال أم بتوثيق الحادث؟ ولماذا؟",
          "يُربط الدرس بختام وحدة السلامة، حيث تُجمع المعارف السابقة في خطة طوارئ واضحة.",
          "يُذكر أن الامتثال لا يعني حفظ القواعد فقط، بل تطبيقها وتسجيلها والتحقق منها دورياً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الإسعاف الأولي: إجراءات فورية بسيطة للحروق والجروح والاختناق والصدمة قبل وصول المساعدة.",
          "خطة الطوارئ: أرقام الاتصال، مخارج النجاة، نقطة التجمع، مواقع الطفايات وصناديق الإسعاف.",
          "الامتثال: مطابقة العمل للمعايير الصحية والسلامة، والاحتفاظ بسجلات التفتيش والتصحيح.",
          "التوثيق: تسجيل الحادث أو المخالفة والإجراء المتخذ لمنع تكرارها."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "حرق بسيط: تبريد المنطقة بماء جار فاتر مدة عشر إلى خمس عشرة دقيقة، ثم تغطية نظيفة دون فقء الفقاعات.",
          "جرح سطحي: تنظيف الجرح وضغطه بشاش نظيف ورفع العضو، ثم طلب المساعدة إذا استمر النزف.",
          "فحص شهري لطفاية الحريق وسجل الإسعافات الأولية، مع استبدال المواد المنتهية."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: وضع الثلج مباشرة على الحرق. التصحيح: استعمال ماء جار فاتر وعدم تعريض الجلد لصدمة حرارية.",
          "خطأ: تجاهل جرح صغير لأنه لا يؤلم كثيراً. التصحيح: تنظيفه وتغطيته ومنع تلوثه.",
          "خطأ: عدم تسجيل الحادث اعتقاداً أنه لن يتكرر. التصحيح: توثيق كل حادث وتحليل أسبابه.",
          "خطأ: الاتصال بالطوارئ دون تحديد المكان بدقة. التصحيح: ذكر العنوان والطابق ووصف الحالة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تمرين محاكاة لإسعاف حرق بسيط، مع توزيع الأدوار: مسعف، مساعد، متصل بالطوارئ.",
          "ملء سجل سلامة يومي يشمل الملاحظات والإجراءات المصححة وتوقيع المسؤول.",
          "مراجعة قائمة تحقق شاملة للمطبخ قبل بدء الإنتاج."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "تقييم المكان قبل الإسعاف للتأكد من عدم وجود خطر على المسعف نفسه.",
          "الاتصال بالطوارئ بمعلومات واضحة: الموقع، عدد المصابين، نوع الإصابة، والخدمات المطلوبة.",
          "توثيق الحادث بعد الاستجابة، مع ذكر الوقت والإجراءات والشهود لتحسين الوقاية مستقبلاً."
        ]
      }
    ]
  },
  {
    "file": "mq1_l01",
    "unit": "MQ1",
    "unitTitle": "HRT04Q - MQ1: تحضير حلويات اللوز",
    "number": "01",
    "lessonTitle": "الحصة الأولى: تقشير اللوز وطحنه",
    "target": "يقشر المتعلم اللوز ويطحنه وفق درجة الطحن المطلوبة",
    "intermediate": "اكتساب مهارة التقشير والطحن مع الحفاظ على خصائص اللوز",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض كمية من اللوز الخام، ويُطرح السؤال: لماذا يختلف طعم الحلوى عندما يُستعمل لوز غير مقشر أو قديم؟",
          "يُذكر أن وحدة حلويات اللوز تمتد على 108 ساعات، وأن أول كفاءة فيها هي تقشير اللوز وطحنه.",
          "تُبيّن أهمية هذه المرحلة في تحديد قوام الحشوة ولونها وطعمها النهائي.",
          "يُطلب من المتعلمين ملاحظة الفرق بين لوز مقشر حديثاً ولوز مقشر محفوظ مدة طويلة."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "اختيار اللوز: حبات صلبة، لون منتظم، رائحة زكية، وخلوّ من العفن أو الثقوب أو المرارة.",
          "التقشير: نقع قصير في ماء ساخن ثم صدمة بماء بارد، فتنفصل القشرة دون فقدان اللب.",
          "الطحن: درجة ناعمة أو خشنة حسب الوصفة، مع تجنب الطحن الطويل الذي يحرر الزيت.",
          "الحفظ: وعاء محكم بعيداً عن الرطوبة والضوء والروائح القوية."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "نقع اللوز خمس إلى عشر دقائق في ماء ساخن غير مغلي، ثم تقشيره بسهولة بين الإبهام والسبابة.",
          "طحن اللوز على دفعات قصيرة، مع توقف متقطع لتبريد الفرامة ومنع تحول اللوز إلى عجينة زيتية.",
          "فحص درجة الطحن بالمنخل: ما يبقى فوقه خشن، وما يعبره ناعم، ويُختار حسب الحلوى."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: نقع اللوز مدة طويلة في الماء. التصحيح: الاكتفاء بالوقت اللازم وعدم ترك اللوز يتشرب ماءً زائداً.",
          "خطأ: الطحن المستمر دون توقف. التصحيح: الطحن على دفعات وتنظيف الفرامة بينها.",
          "خطأ: استعمال لوز قديم أو مرّ الطعم. التصحيح: فحص عينة وتذوقها قبل بدء الإنتاج.",
          "خطأ: تقشير اللوز ثم تركه مكشوفاً. التصحيح: تجفيفه وحفظه فوراً في وعاء محكم."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تقشير كيلوغرام واحد من اللوز وتصنيف الحبات المقشرة عن غير المقشرة.",
          "طحن كمية ناعمة وأخرى خشنة، ثم مقارنة القوام والاستعمال المناسب لكل درجة.",
          "تعبئة اللوز المطحون في حاويات بتاريخ واضح وحفظه في مكان جاف."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "ضبط حرارة ماء النقع دون الغليان العنيف، لأن الغليان يسلق الطبقة الخارجية ويغير الطعم.",
          "تجفيف اللوز جيداً قبل الطحن لمنع تشكل كتل رطبة داخل الفرامة.",
          "تنظيف شفرات الفرامة بعد كل دفعة، لأن بقايا اللوز الزيتية تزنخ بسرعة."
        ]
      }
    ]
  },
  {
    "file": "mq1_l02",
    "unit": "MQ1",
    "unitTitle": "HRT04Q - MQ1: تحضير حلويات اللوز",
    "number": "02",
    "lessonTitle": "الحصة الثانية: تحلية مسحوق اللوز وترطيبه وتحضير الحشوات",
    "target": "يحضر المتعلم حشوات اللوز بالتحلية والترطيب المناسبين",
    "intermediate": "اكتساب مهارة ضبط نسبة السكر والسائل للحصول على حشوة متماسكة",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض حشوتان، واحدة متماسكة وأخرى سائلة، ويُسأل المتعلمون عن سبب الاختلاف رغم استعمال المكونات نفسها.",
          "يُربط الدرس بالكفاءة الثانية في وحدة اللوز: تحلية مسحوق اللوز وترطيبه وتحضير الحشوات.",
          "يُطرح السؤال: كيف نضيف السائل دون أن تفقد الحشوة تماسكها؟",
          "تُذكر أهمية الذوق والفحص الحسي في تقييم الحشوة قبل استعمالها."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التحلية: سكر ناعم أو عسل، وتُضبط الكمية حسب نوع الحلوى ودرجة حلاوة اللوز.",
          "الترطيب: ماء زهر أو ماء ورد أو بياض بيض، ويُضاف تدريجياً حتى الوصول إلى القوام المطلوب.",
          "الحشوة: خليط لوز مطحون وسكر وسائل، يجب أن يكون متجانساً ومتماسكاً وسهل التشكيل.",
          "التوازن: زيادة السكر تجعل الحشوة سائلة، وزيادة السائل تجعلها لزجة أو سريعة التلف."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "إضافة ملعقة صغيرة من ماء الزهر تدريجياً مع العجن، حتى تتكون كرة متماسكة لا تلتصق باليد.",
          "اختبار الضغط: ضغط كمية صغيرة في راحة اليد، فإذا حافظت على شكلها كانت جاهزة.",
          "مقارنة ثلاث نسب من السكر في ثلاث عينات، وتسجيل الفرق في القوام والطعم."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: إضافة كل السائل دفعة واحدة. التصحيح: الإضافة التدريجية مع العجن بعد كل إضافة.",
          "خطأ: الإفراط في السكر لإطالة مدة الحفظ. التصحيح: احترام النسبة وتخزين الحشوة مبردة.",
          "خطأ: العجن الطويل بعد تماسك الحشوة. التصحيح: التوقف فور الحصول على القوام المطلوب.",
          "خطأ: ترك الحشوة مكشوفة. التصحيح: تغطيتها وتبريدها مباشرة بعد التحضير."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحضير حشوة لوز بكمية نصف كيلوغرام وضبط قوامها بالفحص اليدوي.",
          "إنتاج ثلاث عينات بنسب سكر مختلفة وعرضها للمقارنة الجماعية.",
          "تعبئة الحشوة في وعاء نظيف وتخزينها مبردة مع بطاقة تاريخ."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "وزن السكر واللوز بدقة قبل الخلط لضمان تكرار النتيجة في الدفعات التالية.",
          "إضافة السائل بالقطرات قرب نهاية العجن لتفادي تجاوز الكمية.",
          "ترك الحشوة ترتاح ثلاثين دقيقة قبل التشكيل لتتماسك وتتوزع النكهة."
        ]
      }
    ]
  },
  {
    "file": "mq1_l03",
    "unit": "MQ1",
    "unitTitle": "HRT04Q - MQ1: تحضير حلويات اللوز",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: عجائن اللوز وتشكيلها وطهيها",
    "target": "يحضر المتعلم عجائن اللوز ويشكلها ويطهوها وفق معايير الجودة",
    "intermediate": "اكتساب مهارة التشكيل المنتظم والطهي المتوازن",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض صينية حلويات مشققة وأخرى متماسكة، ويُطلب تفسير الفرق رغم تطابق المقادير.",
          "يُربط الدرس بالكفاءة الثالثة: إنجاز العجائن وطهيها قبل التشكيل أو بعده.",
          "يُطرح السؤال: ما العلاقة بين درجة حرارة الفرن وشكل الحلوى النهائي؟",
          "يُذكر أن التشكيل المنتظم يسهل الطهي المتساوي ويعطي مظهراً مهنياً."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "عجينة اللوز: لوز مطحون وسكر وبياض بيض أو سائل عطري، وتختلف نسبها حسب نوع الحلوى.",
          "التشكيل: كرات أو أسطوانات أو أشكال مسطحة، ويُستعمل الميزان لضمان تساوي القطع.",
          "الطهي: فرن متوسط الحرارة، ومراقبة اللون لأن اللوز يحترق بسرعة.",
          "التبريد: ترك القطع على شبكة حتى تبرد تماماً قبل التزيين أو التخزين."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "تشكيل كرات بقطر سنتيمترين، ووزن كل كرة للتأكد من تساوي الحجم.",
          "خبز على حرارة مئة وستين إلى مئة وثمانين درجة مئوية مدة اثنتي عشرة إلى خمس عشرة دقيقة حتى اللون الذهبي الفاتح.",
          "تبريد القطع على شبكة معدنية لمنع تكوّن البخار أسفلها وتجنب الالتصاق."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: فرن شديد الحرارة. التصحيح: ضبط الحرارة والتحقق منها بميزان فرن.",
          "خطأ: عجينة لزجة تلتصق باليد. التصحيح: إضافة لوز مطحون قليل حتى تماسكها.",
          "خطأ: صينية غير مدهونة أو غير مفروشة. التصحيح: تجهيز الصينية قبل التشكيل.",
          "خطأ: تفاوت أحجام القطع. التصحيح: الوزن أو القياس بالقالب."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تشكيل عشرين قطعة متساوية الحجم وترتيبها على الصينية بمسافات منتظمة.",
          "خبز دفعتين بحرارتين مختلفتين ومقارنة اللون والقوام والطعم.",
          "تقييم المنتج النهائي وفق بطاقة تشمل الشكل واللون والرائحة والطعم."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "تسخين الفرن مسبقاً والانتظار حتى تستقر الحرارة قبل إدخال الصينية.",
          "تدوير الصينية في منتصف الطهي لضمان توزيع الحرارة بشكل متساوٍ.",
          "عدم فتح الفرن كثيراً أثناء الطهي، لأن تغير الحرارة يفاجئ العجين ويهبط به."
        ]
      }
    ]
  },
  {
    "file": "mq1_l04",
    "unit": "MQ1",
    "unitTitle": "HRT04Q - MQ1: تحضير حلويات اللوز",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: تزيين حلويات اللوز وتلميعها وتقييمها",
    "target": "يزين المتعلم حلويات اللوز ويلمعها ويقيم المنتج النهائي",
    "intermediate": "اكتساب مهارة التزيين المتوازن وتقييم الجودة",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض صينيتان، إحداهما مزدحمة بالتزيين والأخرى متوازنة، ويُطلب اختيار الأجمل وتبرير الاختيار.",
          "يُربط الدرس بالكفاءة الرابعة: تزيين الحلويات وتلميعها وتقديمها.",
          "يُطرح السؤال: هل التزيين الكثير يزيد قيمة الحلوى أم يفسد مظهرها؟",
          "يُذكر أن التقييم الحسي جزء من مهنة الحلويات، ولا يقل أهمية عن التحضير."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "التلميع: شراب سكر أو عسل أو بياض مخفوق، يمنح السطح لمعاناً ويحميه من الجفاف.",
          "التزيين: لوز مقشر أو فستق مفروم أو سمسم أو قوالب صغيرة، يوضع بكمية متوازنة.",
          "التقييم: فحص اللون والشكل والرائحة والطعم والقوام، ومقارنة النتيجة بالمعايير المحددة.",
          "التقديم: ترتيب القطع في صينية عرض نظيفة وبمسافات مناسبة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "دهن سطح القطعة بطبقة خفيفة من شراب السكر بعد الطهي والتبريد، ثم تركها تجف.",
          "رش الفستق المفروم في وسط القطعة فقط لإبراز الشكل دون تغطيته.",
          "بطاقة تقييم من خمس نقاط: اللون، الشكل، الرائحة، الطعم، القوام."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: تلميع القطع وهي ساخنة. التصحيح: الانتظار حتى التبريد الكامل.",
          "خطأ: تزيين زائد يغطي شكل الحلوى. التصحيح: الاكتفاء بعنصر أو عنصرين متوازنين.",
          "خطأ: تخزين الحلويات المزينة في مكان رطب. التصحيح: علبة محكمة في مكان جاف.",
          "خطأ: عدم تسجيل ملاحظات التقييم. التصحيح: تدوين النتائج للاستفادة في الدفعة التالية."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تجهيز صينية عرض نهائية من إنتاج الحصة السابقة وتزيينها.",
          "تحكيم جماعي للعينات وفق بطاقة التقييم واختيار أفضل دفعة.",
          "تغليف عينة في علبة هدية مع الحفاظ على شكل التزيين."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "استعمال فرشاة ناعمة لتوزيع الشراب بطبقة رقيقة متساوية.",
          "وضع التزيين بملقط صغير لتجنب آثار الأصابع.",
          "ترك التزيين يجف قبل التعبئة لمنع الالتصاق بين القطع."
        ]
      }
    ]
  },
  {
    "file": "mq2_l01",
    "unit": "MQ2",
    "unitTitle": "HRT04Q - MQ2: تحضير حلويات السميد",
    "number": "01",
    "lessonTitle": "الحصة الأولى: تحضير السميد وترطيبه",
    "target": "يحضر المتعلم السميد ويرطبه بالدرجة المطلوبة",
    "intermediate": "اكتساب مهارة الترطيب التدريجي والتحكم في قوام السميد",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض عينتان من السميد، واحدة جافة وأخرى مرطبة، ويُسأل المتعلمون عن الفرق في الملمس والاستعمال.",
          "يُذكر أن وحدة حلويات السميد تمتد على 84 ساعة، وتشمل الحلويات اليومية والمناسباتية.",
          "يُطرح السؤال: لماذا يحتاج السميد إلى راحة بعد الترطيب قبل التشكيل؟",
          "تُربط الحصة بسلامة المنتج، لأن الترطيب الزائد يسرع التلف ويضعف القوام."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "أنواع السميد: خشن وناعم، ويؤثر كل نوع في قوام الحلوى وقدرتها على التماسك.",
          "الترطيب: رش الماء تدريجياً مع التحريك، حتى تتوزع الرطوبة بشكل متساوٍ.",
          "الراحة: ترك السميد المرطب مغطى مدة عشرين إلى ثلاثين دقيقة لامتصاص الماء.",
          "الفحص: ضغط حفنة في اليد، فإن تماسكت دون أن تسيل كانت نسبة الماء مناسبة."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "رش مئة ملليلتر من الماء على خمسمئة غرام من السميد على دفعات مع التحريك.",
          "تغطية الوعاء وتركه عشرين دقيقة، ثم فحص القوام قبل إضافة أي مكون آخر.",
          "مقارنة سميد خشن وناعم بعد الترطيب، وملاحظة الفرق في التماسك."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: صب الماء دفعة واحدة. التصحيح: الرش التدريجي مع التحريك المستمر.",
          "خطأ: عدم ترك السميد يرتاح. التصحيح: احترام مدة الراحة وتغطية الوعاء.",
          "خطأ: استعمال سميد قديم ذي رائحة. التصحيح: فحص الرائحة وتاريخ الصلاحية قبل البدء.",
          "خطأ: ترطيب كمية كبيرة لا تُستهلك في الوقت المناسب. التصحيح: تحضير ما يكفي للدفعة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحضير دفعة أساسية من السميد المرطب وفحصها يدوياً.",
          "مقارنة ثلاث نسب ماء مختلفة وتسجيل أثرها في القوام.",
          "تخزين السميد المرطب مبرداً مع بطاقة وقت التحضير."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "الوزن الدقيق للسميد والماء لضمان تكرار النتيجة.",
          "استعمال بخاخ ماء لتوزيع الرطوبة بانتظام بدل الصب المباشر.",
          "تغطية الوعاء بقطعة قماش نظيفة أو غلاف غذائي أثناء الراحة."
        ]
      }
    ]
  },
  {
    "file": "mq2_l02",
    "unit": "MQ2",
    "unitTitle": "HRT04Q - MQ2: تحضير حلويات السميد",
    "number": "02",
    "lessonTitle": "الحصة الثانية: سحق السميد وعجنه وتشكيله",
    "target": "يسحق المتعلم السميد ويعجنه ويشكله وفق القوام المطلوب",
    "intermediate": "اكتساب مهارة السحق والعجن الخفيف والتشكيل المنتظم",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض عجينتان، واحدة حبيبية وأخرى متماسكة جداً، ويُطلب تحديد الاستعمال المناسب لكل منهما.",
          "يُربط الدرس بالكفاءة الخاصة بإنجاز حلويات السميد اليومية والمناسباتية.",
          "يُطرح السؤال: ما الفرق بين السحق والعجن، ولماذا الخلط بينهما يفسد القوام؟",
          "يُذكر أن الزبدة الباردة تلعب دوراً مركزياً في تكوين القوام الرملي المطلوب."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "السحق: دمج الزبدة الباردة مع السميد حتى الحصول على حبيبات رملية متساوية.",
          "العجن: إضافة السكر والسائل برفق حتى تماسك الخليط دون المبالغة.",
          "التشكيل: أقراص أو أصابع أو قوالب، مع تساوي الحجم والسماكة.",
          "الراحة: ترك العجين مدة قصيرة قبل التشكيل يسهل العمل ويمنع التشقق."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "فرك مئتي غرام من الزبدة الباردة مع خمسمئة غرام من السميد بأطراف الأصابع حتى التفتت.",
          "إضافة مئة غرام من السكر وماء الزهر تدريجياً حتى تماسك الخليط.",
          "تشكيل أقراص بقطر أربعة سنتيمترات وسماكة متساوية باستعمال القالب."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: استعمال زبدة مذابة. التصحيح: استعمال زبدة باردة مقطعة مكعبات.",
          "خطأ: العجن المفرط بعد التماسك. التصحيح: التوقف فور اختفاء الحبيبات الجافة.",
          "خطأ: تفاوت سماكة القطع. التصحيح: استعمال قالب أو مسطرة قياس.",
          "خطأ: تشكيل العجين وهو دافئ. التصحيح: ترك العجين يرتاح ويبرد قليلاً."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "إنتاج ثلاثين قرصاً متساوياً وترتيبها على صينية جاهزة.",
          "مقارنة قوام عينتين، واحدة عُجنت قليلاً وأخرى عُجنت كثيراً.",
          "تغطية العجين الزائد وحفظه مبرداً للاستعمال في اليوم التالي."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "تقطيع الزبدة إلى مكعبات صغيرة قبل السحق لتوزيعها بسرعة.",
          "العجن بأطراف الأصابع أو بملعقة مسطحة، وتجنب حرارة اليد الزائدة.",
          "قياس القطر والسماكة لضمان طهي متساوٍ."
        ]
      }
    ]
  },
  {
    "file": "mq2_l03",
    "unit": "MQ2",
    "unitTitle": "HRT04Q - MQ2: تحضير حلويات السميد",
    "number": "03",
    "lessonTitle": "الحصة الثالثة: طهي حلويات السميد والتزيين قبل الطهي",
    "target": "يطهو المتعلم حلويات السميد ويزينها قبل الطهي",
    "intermediate": "اكتساب مهارة ضبط حرارة الطهي والتزيين المسبق",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض حلويات سميد بعضها باهت والبعض الآخر ذهبي، ويُسأل المتعلمون عن سبب الاختلاف.",
          "يُربط الدرس بمرحلة الطهي التي تشمل الخبز أو القلي حسب نوع الحلوى.",
          "يُطرح السؤال: كيف نعرف أن الزيت أو الفرن في الحرارة المناسبة؟",
          "يُذكر أن التزيين قبل الطهي يجب أن يتحمل الحرارة ولا يحترق."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "الخبز: حرارة مئة وثمانين درجة مئوية، ومراقبة اللون حتى الذهبي.",
          "القلي: زيت بحرارة مئة وسبعين درجة مئوية، وعدم ازدحام المقلاة.",
          "التزيين قبل الطهي: سمسم أو لوز أو سكر، يثبت على السطح قبل الإدخال.",
          "التصفية: وضع القطع المقلية على ورق ماص لإزالة الزيت الزائد."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "خبز أقراص السميد خمس عشرة إلى عشرين دقيقة مع تدوير الصينية في المنتصف.",
          "قلي القطع مدة دقيقتين إلى ثلاث دقائق لكل وجه حتى اللون الذهبي.",
          "رش السمسم على السطح قبل الخبز مباشرة مع ضغط خفيف ليثبت."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: زيت بارد يسبب تشرب العجين للزيت. التصحيح: انتظار الحرارة المناسبة وقياسها.",
          "خطأ: زيت شديد الحرارة يحترق خارجه ويبقى نيئاً داخله. التصحيح: ضبط الحرارة وطهي دفعات صغيرة.",
          "خطأ: تزيين القطع بعد الطهي دون مادة مثبتة. التصحيح: التزيين قبل الطهي أو استعمال شراب خفيف بعده.",
          "خطأ: تكديس القطع بعد القلي. التصحيح: تصفية كل دفعة على حدة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "خبز دفعة وقلي دفعة أخرى من العجين نفسه ومقارنة الطعم والقوام.",
          "مراقبة حرارة الزيت بميزان حرارة وتسجيل القراءات.",
          "تزيين دفعة بالسمسم وأخرى باللوز ومقارنة الثبات بعد الطهي."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "استعمال ميزان حرارة الزيت بدل التخمين بالعين.",
          "عدم تغطية المقلاة أثناء القلي حتى لا يتكاثف البخار ويعود إلى الزيت.",
          "ترك القطع تجف قليلاً قبل التزيين أو التحلية لضمان التصاق متساوٍ."
        ]
      }
    ]
  },
  {
    "file": "mq2_l04",
    "unit": "MQ2",
    "unitTitle": "HRT04Q - MQ2: تحضير حلويات السميد",
    "number": "04",
    "lessonTitle": "الحصة الرابعة: تحلية حلويات السميد بالعسل وتزيينها النهائي",
    "target": "يحلي المتعلم حلويات السميد بالعسل ويزينها ويقيمها",
    "intermediate": "اكتساب مهارة التحلية بالعسل والتقييم الحسي للمنتج",
    "sections": [
      {
        "title": "التهيئة والسياق",
        "content": [
          "تُعرض قطع سميد مغمورة بالعسل وأخرى ذات طبقة خفيفة، ويُطلب تحديد الأفضل من حيث المظهر والطعم.",
          "يُربط الدرس بمرحلة التحلية والتزيين النهائي التي تحدد طابع الحلوى التقليدية.",
          "يُطرح السؤال: لماذا يتشرب بعض السميد العسل بسرعة بينما يبقى غيره جافاً؟",
          "يُذكر أن تقييم المنتج النهائي يشمل اللون والقوام والتماسك والطعم."
        ]
      },
      {
        "title": "المفاهيم الأساسية",
        "content": [
          "شراب العسل: عسل مخفف بقليل من الماء أو ماء الزهر، يُسخن بلطف دون غليان.",
          "الغمس: غمر القطع في الشراب مدة قصيرة، ثم رفعها وتصفيتها.",
          "التزيين النهائي: فستق أو سمسم أو لوز، يضاف بعد التحلية مباشرة.",
          "التقييم: فحص التماسك والتشبع والطعم، ومقارنة النتيجة بالمعايير."
        ]
      },
      {
        "title": "الأمثلة المحللة",
        "content": [
          "تخفيف العسل بعشرة بالمئة من الماء وتسخينه إلى حرارة دافئة فقط.",
          "غمس القطعة ثلاثين ثانية ثم رفعها بملقط ووضعها على شبكة.",
          "رش الفستق المفروم على السطح قبل أن يجف الشراب ليثبت."
        ]
      },
      {
        "title": "الأخطاء الشائعة وتصحيحاتها",
        "content": [
          "خطأ: استعمال عسل بارد فتتكون طبقة سميكة غير متساوية. التصحيح: تسخين العسل بلطف.",
          "خطأ: غمس طويل يتسبب في تشبع مفرط وتفكك القطعة. التصحيح: تحديد مدة الغمس.",
          "خطأ: تكديس القطع بعد التحلية. التصحيح: تركها على شبكة حتى تجف.",
          "خطأ: تعبئة الحلويات قبل الجفاف. التصحيح: الانتظار ثم التعبئة في علبة محكمة."
        ]
      },
      {
        "title": "التطبيقات العملية",
        "content": [
          "تحلية دفعة كاملة بالعسل وتصفيتها على شبكة.",
          "تزيين نصف الدفعة بالفستق ونصفها بالسمسم ومقارنة المظهر.",
          "تغليف الدفعة في علب مناسبة وتقييم ثبات الشكل بعد يوم."
        ]
      },
      {
        "title": "التقنيات والتفاصيل",
        "content": [
          "تسخين العسل على نار هادئة مع تحريك مستمر لمنع الاحتراق.",
          "رفع القطع بملقط نظيف لتجنب آثار الأصابع.",
          "ترك القطع تجف تماماً قبل التعبئة لمنع الالتصاق والتلف."
        ]
      }
    ]
  }
]

END FILE

=================================================================
FILE: skill/examples/HRT04Q/program-summary.ar.txt
=================================================================
ملخص برنامج تكوين: حلويات تقليدية (HRT04Q)

الشعبة المهنية: الفندقة والمرافق السياحية.
مدة التكوين: 240 ساعة موزعة على ثلاثة أشهر.
شهادة التكوين: شهادة كفاءة مهنية.
الرمز: HRT04Q.

الكفاءات المهنية:
1. إنجاز حلويات اللوز.
2. إنجاز حلويات السميد.
الكفاءات المكملة:
1. استعمال مفاهيم التكنولوجيا العامة.
2. تطبيق قواعد النظافة والسلامة الأساسية.

توزيع الوحدات:
- وحدة إنجاز حلويات اللوز: 108 ساعات.
- وحدة إنجاز حلويات السميد: 84 ساعة.
- وحدة التكنولوجيا العامة: 36 ساعة.
- وحدة النظافة والسلامة: 12 ساعة.

وحدة حلويات اللوز:
تشمل تقشير اللوز وطحنه، تحلية مسحوق اللوز وترطيبه، إنجاز الحشوات، إنجاز العجائن وتشكيلها وطهيها، ثم تزيين الحلويات وتلميعها.
معايير الأداء: درجة طحن مناسبة، عجائن متماسكة ومتجانسة، تحلية معتدلة، حشو وتشكيل منتظم ودقيق، طهي سليم، حس جمالي في التزيين والعرض، واحترام قواعد النظافة.

وحدة حلويات السميد:
تشمل إنجاز الحلويات السميدية اليومية والمناسباتية، ترطيب السميد، السحق والعجن مع الزبدة أو السكر، التشكيل، الطهي بالخبز أو القلي، ثم التحلية بالعسل والتزيين قبل الطهي أو بعده.
معايير الأداء: ترطيب متجانس ودقيق، سحق صحيح، عجينة طرية متماسكة ومتجانسة، تشكيل منتظم، طهي سليم، إنهاء وتزيين مناسب، واحترام قواعد النظافة.

وحدة التكنولوجيا العامة:
تشمل تعريف ودراسة المواد الأولية: منتجات المطاحن مثل السميد والدقيق والنشا، منتجات الألبان مثل الحليب والقشدة والزبدة، المواد السكرية مثل السكر البلوري والسكر الناعم والجلوكوز والعسل والمحليات، الدهون مثل الزيوت والمارغرين والسمن، العوامل الرافعة الكيميائية والبيولوجية، المنكهات والتوابل الطبيعية والصناعية، البيض والملح والملونات، الشوكولاتة والكاكاو، ودرجة عسر الماء، وعرض الفواكه طازجة أو مجففة أو مصبرة.
كما تشمل دراسة المعدات: الفرن، العجانة، الخلاط، المرقاق، فرامة اللوز، الميزان، الثلاجة، الطباخ، غرفة التبريد، وغرفة التخمير، مع تعريف خصائصها واستعمالها وصيانتها.

وحدة النظافة والسلامة:
تشمل تنظيف وصيانة المحل والمعدات والأدوات، احترام خطة التنظيف، استعمال منتجات التنظيف المناسبة، النظافة الجسدية والملابس، الأمراض الجلدية والتنفسية والأمراض المعدية، نظافة المواد الأولية والمنتجات، تقييم جودة المواد، أساسيات علم الأحياء الدقيقة وتصنيف البكتيريا المرضية، الأحياء الدقيقة الغذائية المسببة لفساد الأغذية، تقنيات حفظ الأغذية، استعمال معدات السلامة، الوقاية من الصعقات الكهربائية والحروق والاختناق، والإسعاف الأولي.

مخاطر المهنة:
مشاكل تنفسية بسبب الغبار والفروق الحرارية، حساسية جلدية، إجهاد الوقوف الطويل، حوادث الآلات مثل العجانة والمرقاق والفرامة، مخاطر كهربائية، جروح بالسكاكين، وحروق بسبب الأفران والسوائل الساخنة.

مكان العمل:
المطاعم الفاخرة، الفنادق، سلاسل المطاعم، شركات النقل البحري، والمخابز والحلويات الصغيرة متعددة النشاطات.

END FILE

=================================================================
FILE: skill/package-lock.json
=================================================================
{
  "name": "lesson-memo-generator-scripts",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "lesson-memo-generator-scripts",
      "version": "1.0.0",
      "dependencies": {
        "pdf-parse": "^2.4.5"
      }
    },
    "node_modules/@napi-rs/canvas": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas/-/canvas-0.1.80.tgz",
      "integrity": "sha512-DxuT1ClnIPts1kQx8FBmkk4BQDTfI5kIzywAaMjQSXfNnra5UFU9PwurXrl+Je3bJ6BGsp/zmshVVFbCmyI+ww==",
      "license": "MIT",
      "workspaces": [
        "e2e/*"
      ],
      "engines": {
        "node": ">= 10"
      },
      "optionalDependencies": {
        "@napi-rs/canvas-android-arm64": "0.1.80",
        "@napi-rs/canvas-darwin-arm64": "0.1.80",
        "@napi-rs/canvas-darwin-x64": "0.1.80",
        "@napi-rs/canvas-linux-arm-gnueabihf": "0.1.80",
        "@napi-rs/canvas-linux-arm64-gnu": "0.1.80",
        "@napi-rs/canvas-linux-arm64-musl": "0.1.80",
        "@napi-rs/canvas-linux-riscv64-gnu": "0.1.80",
        "@napi-rs/canvas-linux-x64-gnu": "0.1.80",
        "@napi-rs/canvas-linux-x64-musl": "0.1.80",
        "@napi-rs/canvas-win32-x64-msvc": "0.1.80"
      }
    },
    "node_modules/@napi-rs/canvas-android-arm64": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-android-arm64/-/canvas-android-arm64-0.1.80.tgz",
      "integrity": "sha512-sk7xhN/MoXeuExlggf91pNziBxLPVUqF2CAVnB57KLG/pz7+U5TKG8eXdc3pm0d7Od0WreB6ZKLj37sX9muGOQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-darwin-arm64": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-darwin-arm64/-/canvas-darwin-arm64-0.1.80.tgz",
      "integrity": "sha512-O64APRTXRUiAz0P8gErkfEr3lipLJgM6pjATwavZ22ebhjYl/SUbpgM0xcWPQBNMP1n29afAC/Us5PX1vg+JNQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-darwin-x64": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-darwin-x64/-/canvas-darwin-x64-0.1.80.tgz",
      "integrity": "sha512-FqqSU7qFce0Cp3pwnTjVkKjjOtxMqRe6lmINxpIZYaZNnVI0H5FtsaraZJ36SiTHNjZlUB69/HhxNDT1Aaa9vA==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm-gnueabihf": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm-gnueabihf/-/canvas-linux-arm-gnueabihf-0.1.80.tgz",
      "integrity": "sha512-eyWz0ddBDQc7/JbAtY4OtZ5SpK8tR4JsCYEZjCE3dI8pqoWUC8oMwYSBGCYfsx2w47cQgQCgMVRVTFiiO38hHQ==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm64-gnu": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm64-gnu/-/canvas-linux-arm64-gnu-0.1.80.tgz",
      "integrity": "sha512-qwA63t8A86bnxhuA/GwOkK3jvb+XTQaTiVML0vAWoHyoZYTjNs7BzoOONDgTnNtr8/yHrq64XXzUoLqDzU+Uuw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm64-musl": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm64-musl/-/canvas-linux-arm64-musl-0.1.80.tgz",
      "integrity": "sha512-1XbCOz/ymhj24lFaIXtWnwv/6eFHXDrjP0jYkc6iHQ9q8oXKzUX1Lc6bu+wuGiLhGh2GS/2JlfORC5ZcXimRcg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-riscv64-gnu": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-riscv64-gnu/-/canvas-linux-riscv64-gnu-0.1.80.tgz",
      "integrity": "sha512-XTzR125w5ZMs0lJcxRlS1K3P5RaZ9RmUsPtd1uGt+EfDyYMu4c6SEROYsxyatbbu/2+lPe7MPHOO/0a0x7L/gw==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-x64-gnu": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-x64-gnu/-/canvas-linux-x64-gnu-0.1.80.tgz",
      "integrity": "sha512-BeXAmhKg1kX3UCrJsYbdQd3hIMDH/K6HnP/pG2LuITaXhXBiNdh//TVVVVCBbJzVQaV5gK/4ZOCMrQW9mvuTqA==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-linux-x64-musl": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-x64-musl/-/canvas-linux-x64-musl-0.1.80.tgz",
      "integrity": "sha512-x0XvZWdHbkgdgucJsRxprX/4o4sEed7qo9rCQA9ugiS9qE2QvP0RIiEugtZhfLH3cyI+jIRFJHV4Fuz+1BHHMg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@napi-rs/canvas-win32-x64-msvc": {
      "version": "0.1.80",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-win32-x64-msvc/-/canvas-win32-x64-msvc-0.1.80.tgz",
      "integrity": "sha512-Z8jPsM6df5V8B1HrCHB05+bDiCxjE9QA//3YrkKIdVDEwn5RKaqOxCJDRJkl48cJbylcrJbW4HxZbTte8juuPg==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/pdf-parse": {
      "version": "2.4.5",
      "resolved": "https://registry.npmjs.org/pdf-parse/-/pdf-parse-2.4.5.tgz",
      "integrity": "sha512-mHU89HGh7v+4u2ubfnevJ03lmPgQ5WU4CxAVmTSh/sxVTEDYd1er/dKS/A6vg77NX47KTEoihq8jZBLr8Cxuwg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@napi-rs/canvas": "0.1.80",
        "pdfjs-dist": "5.4.296"
      },
      "bin": {
        "pdf-parse": "bin/cli.mjs"
      },
      "engines": {
        "node": ">=20.16.0 <21 || >=22.3.0"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/mehmet-kozan"
      }
    },
    "node_modules/pdfjs-dist": {
      "version": "5.4.296",
      "resolved": "https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-5.4.296.tgz",
      "integrity": "sha512-DlOzet0HO7OEnmUmB6wWGJrrdvbyJKftI1bhMitK7O2N8W2gc757yyYBbINy9IDafXAV9wmKr9t7xsTaNKRG5Q==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=20.16.0 || >=22.3.0"
      },
      "optionalDependencies": {
        "@napi-rs/canvas": "^0.1.80"
      }
    }
  }
}

END FILE

=================================================================
FILE: skill/package.json
=================================================================
{
  "name": "lesson-memo-generator-scripts",
  "private": true,
  "version": "1.0.0",
  "description": "Arabic lesson memo generation + publishing for the all_rep platform",
  "dependencies": {
    "pdf-parse": "^2.4.5"
  }
}

END FILE

=================================================================
FILE: skill/reference/hrt04q.plan.json
=================================================================
{
  "code": "HRT04Q",
  "title": "الحلويات التقليدية",
  "item": "hrt04q",
  "folder": "المذكرات",
  "hours": 240,
  "durationMonths": 3,
  "units": [
    {
      "code": "MQ1",
      "title": "تحضير حلويات اللوز",
      "hours": 108,
      "lessons": [
        {
          "number": "01",
          "title": "تقشير اللوز وطحنه"
        },
        {
          "number": "02",
          "title": "تحلية مسحوق اللوز وترطيبه وتحضير الحشوات"
        },
        {
          "number": "03",
          "title": "عجائن اللوز وتشكيلها وطهيها"
        },
        {
          "number": "04",
          "title": "تزيين حلويات اللوز وتلميعها وتقييمها"
        }
      ]
    },
    {
      "code": "MQ2",
      "title": "تحضير حلويات السميد",
      "hours": 84,
      "lessons": [
        {
          "number": "01",
          "title": "تحضير السميد وترطيبه"
        },
        {
          "number": "02",
          "title": "سحق السميد وعجنه وتشكيله"
        },
        {
          "number": "03",
          "title": "طهي حلويات السميد والتزيين قبل الطهي"
        },
        {
          "number": "04",
          "title": "تحلية حلويات السميد بالعسل وتزيينها النهائي"
        }
      ]
    },
    {
      "code": "MC1",
      "title": "تطبيق مفاهيم التكنولوجيا العامة",
      "hours": 36,
      "lessons": [
        {
          "number": "01",
          "title": "تصنيف المواد الأولية واختيارها"
        },
        {
          "number": "02",
          "title": "الدهون والعوامل الرافعة والمنكهات والمعدات"
        }
      ]
    },
    {
      "code": "MC2",
      "title": "تطبيق قواعد النظافة والسلامة الأساسية",
      "hours": 12,
      "lessons": [
        {
          "number": "01",
          "title": "النظافة الشخصية ونظافة المحل والأدوات"
        },
        {
          "number": "02",
          "title": "نظافة المواد الأولية والمنتجات وحفظها"
        },
        {
          "number": "03",
          "title": "السلامة المهنية والوقاية من المخاطر"
        },
        {
          "number": "04",
          "title": "الإسعاف الأولي وخطة الطوارئ والامتثال"
        }
      ]
    }
  ]
}

END FILE

=================================================================
FILE: skill/reference/lesson-schema.md
=================================================================
# مخطط بيانات الدرس

كل درس في `lessons.json` كائن واحد بالحقول التالية:

| الحقل | النوع | إلزامي | الوصف |
|---|---|---|---|
| `file` | string | نعم | معرّف ASCII قصير، مثال: `mq1_l01` |
| `unit` | string | نعم | رمز الوحدة، مثال: `MQ1` |
| `unitTitle` | string | نعم | عنوان الوحدة كما يظهر في رأس المذكرة |
| `number` | string | نعم | رقم الدرس داخل الوحدة، مثال: `01` |
| `lessonTitle` | string | نعم | عنوان الدرس |
| `target` | string | نعم | الكفاءة المستهدفة (فعل + مضمون قابل للقياس) |
| `intermediate` | string | نعم | الغرض الوسيط |
| `sections` | array | نعم | ستة أقسام بالترتيب الثابت |

## الأقسام الستة

```json
[
  { "title": "التهيئة والسياق", "content": ["...", "...", "..."] },
  { "title": "المفاهيم الأساسية", "content": ["...", "...", "..."] },
  { "title": "الأمثلة المحللة", "content": ["...", "...", "..."] },
  { "title": "الأخطاء الشائعة وتصحيحاتها", "content": ["...", "...", "..."] },
  { "title": "التطبيقات العملية", "content": ["...", "...", "..."] },
  { "title": "التقنيات والتفاصيل", "content": ["...", "...", "..."] }
]
```

- `content` مصفوفة نصوص: **3 إلى 4 عناصر**.
- لا HTML داخل النصوص؛ يُعرض كل عنصر كبند في قائمة.
- لا لاتينية؛ الأكواد الإدارية في الرأس فقط.

## المخرجات

- `json/<file>.json`: بيانات جاهزة للقالب، تحتوي `DOC_TITLE`, `MODULE_CODE_TITLE`,
  `LESSON_NUMBER`, `LESSON_TITLE`, `TARGET_COMPETENCE`, `INTERMEDIATE_OBJECTIVE`,
  `sections`, `signature_line`, و`OUT_NAME`.
- `out/<CODE>_<UNIT>_<LESSON>.pdf`: المذكرة النهائية.

## التوقيع

```text
منصة دروسي / الأستاذ : حمزة شعيب
```

يُدرج تلقائياً من `build.cjs`؛ لا تكتبه يدوياً داخل الأقسام.

END FILE

=================================================================
FILE: skill/scripts/build-plans.cjs
=================================================================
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

END FILE

=================================================================
FILE: skill/scripts/build.cjs
=================================================================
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

END FILE

=================================================================
FILE: skill/scripts/create-specialty.cjs
=================================================================
#!/usr/bin/env node
/**
 * إنشاء specialty جديد في منصة all_rep وربط ملفات «المذكرات» به.
 * الاستعمال:
 *   node create-specialty.cjs --code AGR0701 --name "زراعة الخضر" \
 *     --links work/AGR0701/links.json --units 12 --track app [--dir D:/AGR0701_Memos]
 *
 * ملف links.json: مصفوفة من { name, folder, url }.
 */
const fs = require("fs");
const path = require("path");
const { env, PROJECT_ROOT } = require("./lib/env.cjs");

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const i = list.indexOf(flag);
    return i >= 0 ? list[i + 1] : fallback;
  };
  return {
    code: value("--code"),
    name: value("--name"),
    linksFile: value("--links"),
    dir: value("--dir"),
    units: Number(value("--units", "0")),
    track: value("--track", "app"),
  };
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.name || !args.linksFile) {
    console.error("usage: node create-specialty.cjs --code CODE --name NAME --links LINKS.json [--units N] [--track app] [--dir DIR]");
    process.exit(2);
  }

  const links = JSON.parse(fs.readFileSync(path.resolve(args.linksFile), "utf8"));
  if (!Array.isArray(links) || links.length === 0) throw new Error("links.json must be a non-empty array");

  let total = 0;
  if (args.dir) {
    const dir = path.resolve(args.dir);
    for (const link of links) {
      const local = path.join(dir, link.name.replace(/_مذكرة\.(pdf|docx)$/i, ".$1"));
      if (fs.existsSync(local)) total += fs.statSync(local).size;
    }
  }

  const pgPath = require.resolve("pg", { paths: [PROJECT_ROOT] });
  const { Client } = require(pgPath);
  const c = new Client({ connectionString: env().DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    const exists = await c.query(
      "select id from specialties where split_part(upper(code),' ',1) = upper($1)",
      [args.code],
    );
    if (exists.rows.length) {
      console.log("specialty already exists:", exists.rows[0].id);
      return;
    }
    const max = await c.query("select max(idx)::int as m from specialties");
    const lessons = links.length;
    const contentType = `${args.units} وحدة / ${lessons} درسًا`;
    const r = await c.query(
      `insert into specialties
        (idx, code, name, content_type, modules, lessons, files_count, size_mb, links, other_links, track, version)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       returning id, code`,
      [
        max.rows[0].m + 1,
        `${args.code} ${args.name}`,
        "مخططات + مذكرات",
        contentType,
        args.units,
        lessons,
        lessons,
        (total / 1000000).toFixed(2),
        JSON.stringify([]),
        JSON.stringify(links),
        args.track,
        1,
      ],
    );
    console.log("created:", r.rows[0], "| links:", links.length, "| size_mb:", (total / 1000000).toFixed(2));
  } finally {
    await c.end();
  }
}

main().catch((e) => { console.error("create failed:", e.message); process.exit(1); });

END FILE

=================================================================
FILE: skill/scripts/extract-program.cjs
=================================================================
#!/usr/bin/env node
/**
 * استخراج نص برنامج تكوين من PDF.
 * الاستعمال: node extract-program.cjs <program.pdf> <out.txt>
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

(async () => {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error("usage: node extract-program.cjs <program.pdf> <out.txt>");
    process.exit(2);
  }
  if (!fs.existsSync(input)) {
    console.error("missing input:", input);
    process.exit(1);
  }

  const parser = new PDFParse({ data: fs.readFileSync(input) });
  const result = await parser.getText();
  await parser.destroy();

  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  fs.writeFileSync(output, result.text, "utf8");

  console.log(`pages: ${result.pages ? result.pages.length : "?"}`);
  console.log(`chars: ${result.text.length}`);
  console.log(`written: ${path.resolve(output)}`);
  console.log("--- first 1200 chars ---");
  console.log(result.text.slice(0, 1200));
})().catch((error) => {
  console.error("extract failed:", error.message);
  process.exit(1);
});

END FILE

=================================================================
FILE: skill/scripts/lib/env.cjs
=================================================================
const fs = require("fs");
const path = require("path");

/** Project root: <project>/skills/lesson-memo-generator/scripts/lib -> ../../../.. */
const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..");

function readEnv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (/^\s*#/.test(line) || !line.trim()) continue;
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

function env() {
  const file = path.join(PROJECT_ROOT, ".env.local");
  return { ...readEnv(file), ...process.env };
}

module.exports = { PROJECT_ROOT, env, readEnv };

END FILE

=================================================================
FILE: skill/scripts/publish-files.cjs
=================================================================
#!/usr/bin/env node
/**
 * رفع مجموعة ملفات إلى مجلد محدد في عنصر الأرشيف وتحديث روابط التخصص.
 * الاستعمال:
 *   node publish-files.cjs --code AGR0701 --item agr0701 \
 *     --dir D:/AGR0701_Memos --folder "المذكرات" \
 *     --from ".pdf" --to "_مذكرة.pdf"
 *
 *   node publish-files.cjs --code AGR0701 --item agr0701 \
 *     --dir work/AGR0701/out/modules --folder "مخططات المقاييس" \
 *     --from "_plan_module.pdf" --to "_مخطط_المقياس.pdf"
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { env, PROJECT_ROOT } = require("./lib/env.cjs");

const CURL = process.platform === "win32" ? "curl.exe" : "curl";

function sleep(ms) {
  const buffer = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(buffer), 0, 0, ms);
}

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const i = list.indexOf(flag);
    return i >= 0 ? list[i + 1] : fallback;
  };
  return {
    code: value("--code"),
    item: value("--item"),
    dir: value("--dir"),
    folder: value("--folder", "المذكرات"),
    from: value("--from", ".pdf"),
    to: value("--to", "_مذكرة.pdf"),
    noDb: list.includes("--no-db"),
  };
}

function encodeKey(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

function curl(args, timeout = 360000) {
  return execFileSync(CURL, args, { encoding: "utf8", timeout }).trim();
}

function upload(key, local, credentials) {
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    const status = curl([
      "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
      "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
      "-H", "x-archive-auto-make-bucket: 1",
      "-H", "x-archive-queue-derive: 0",
      "-H", `x-archive-meta-title: ${key.split("/")[0]} lessons`,
      "-H", "x-archive-meta-mediatype: texts",
      "-H", "x-archive-meta-collection: opensource",
      "-H", "Content-Type: application/pdf",
      "--upload-file", local,
      "-w", "%{http_code}",
      "-o", os.platform() === "win32" ? "NUL" : "/dev/null",
      `https://s3.us.archive.org/${encodeKey(key)}`,
    ]);
    if (!["429", "503"].includes(status)) return status;
    if (attempt < 12) {
      const delay = 30000 + attempt * 5000;
      console.log(`  throttled (${attempt}/12), retrying in ${delay / 1000}s`);
      sleep(delay);
    }
  }
  return "503";
}

function listItem(item, credentials) {
  const xml = curl([
    "-sS", "-L", "--location-trusted", "--max-time", "180",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    `https://s3.us.archive.org/${encodeURIComponent(item)}?list`,
  ]);
  const out = new Map();
  for (const m of xml.matchAll(/<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g)) {
    out.set(m[1], Number(m[2]));
  }
  return out;
}

async function updateLinks(code, folder, entries) {
  const { Client } = require(require.resolve("pg", { paths: [PROJECT_ROOT] }));
  const c = new Client({ connectionString: env().DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    const r = await c.query(
      "select id, other_links from specialties where split_part(upper(code),' ',1) = upper($1)",
      [code],
    );
    if (!r.rows.length) {
      console.log("DB: specialty not found, skipped");
      return;
    }
    const row = r.rows[0];
    const links = Array.isArray(row.other_links) ? [...row.other_links] : [];
    let changed = false;
    for (const entry of entries) {
      const i = links.findIndex((l) => l.folder === folder && l.name === entry.name);
      if (i >= 0) {
        if (links[i].url !== entry.url) { links[i] = entry; changed = true; }
      } else {
        let at = -1;
        for (let j = links.length - 1; j >= 0; j -= 1) {
          if (links[j].folder === folder) { at = j + 1; break; }
        }
        links.splice(at >= 0 ? at : links.length, 0, entry);
        changed = true;
      }
    }
    if (changed) {
      await c.query("update specialties set other_links=$1::jsonb where id=$2", [JSON.stringify(links), row.id]);
    }
    console.log(`DB: ${folder} -> ${entries.length} link(s), changed=${changed}`);
  } finally {
    await c.end();
  }
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.item || !args.dir) {
    console.error("usage: node publish-files.cjs --code CODE --item ITEM --dir DIR --folder FOLDER [--from .pdf --to _مذكرة.pdf]");
    process.exit(2);
  }
  const dir = path.resolve(args.dir);
  const files = fs.readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(args.from.toLowerCase()))
    .sort();
  if (!files.length) throw new Error("no files to publish in " + dir);

  const credentials = { key: env().ARCHIVE_ACCESS_KEY_ID, secret: env().ARCHIVE_SECRET_ACCESS_KEY };
  if (!credentials.key || !credentials.secret) throw new Error("archive credentials missing");

  const entries = [];
  console.log(`publishing ${files.length} file(s) -> ${args.item}/${args.folder}`);
  for (const file of files) {
    const remoteName = file.slice(0, -args.from.length) + args.to;
    const key = `${args.item}/${args.folder}/${remoteName}`;
    const local = path.join(dir, file);
    const status = upload(key, local, credentials);
    console.log(`  ${status === "200" ? "OK  " : "FAIL"} ${file} -> ${remoteName}`);
    entries.push({
      name: remoteName,
      folder: args.folder,
      url: `https://archive.org/download/${args.item}/${encodeKey(`${args.folder}/${remoteName}`)}`,
      key: `${args.folder}/${remoteName}`,
      size: fs.statSync(local).size,
      local,
    });
  }

  let listing = listItem(args.item, credentials);
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    const missing = entries.filter((e) => listing.get(e.key) !== e.size);
    if (!missing.length) break;
    if (attempt === 8) {
      console.log("MISSING after retries:", missing.map((e) => e.name).join(", "));
      throw new Error("archive verification failed");
    }
    console.log(`  waiting for archive (${attempt}/8), missing=${missing.length}`);
    sleep(30000);
    listing = listItem(args.item, credentials);
  }
  console.log("  S3 verification: OK");

  const sample = entries[0];
  const localMd5 = crypto.createHash("md5").update(fs.readFileSync(sample.local)).digest("hex");
  const tmp = path.join(os.tmpdir(), `publish-check-${process.pid}.pdf`);
  curl(["-sS", "-L", "--max-time", "180", "-H", "Cache-Control: no-cache", "-o", tmp, `${sample.url}?cb=${Date.now()}`]);
  const remoteMd5 = crypto.createHash("md5").update(fs.readFileSync(tmp)).digest("hex");
  fs.rmSync(tmp, { force: true });
  console.log(`  sample md5: ${localMd5 === remoteMd5 ? "OK" : "STALE-CDN"}`);

  if (!args.noDb) {
    await updateLinks(args.code, args.folder, entries.map(({ name, folder, url }) => ({ name, folder, url })));
  }
  console.log(`DONE: ${entries.length} file(s)`);
}

main().catch((e) => { console.error("publish-files failed:", e.message); process.exit(1); });

END FILE

=================================================================
FILE: skill/scripts/publish.cjs
=================================================================
#!/usr/bin/env node
/**
 * نشر مذكرات درس في مجلد «المذكرات» على منصة all_rep.
 *
 * 1) يرفع الملفات إلى Internet Archive S3.
 * 2) يتحقق من الحجم في قائمة S3.
 * 3) يضيف/يحدّث روابط other_links في قاعدة البيانات.
 *
 * الاستعمال:
 *   node publish.cjs --code HRT04Q --item hrt04q --dir work/HRT04Q/out
 * خيارات: --folder "المذكرات" | --dry-run | --prune | --no-db
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { env } = require("./lib/env.cjs");

const CURL = process.platform === "win32" ? "curl.exe" : "curl";

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const index = list.indexOf(flag);
    return index >= 0 ? list[index + 1] : fallback;
  };
  return {
    code: value("--code"),
    item: value("--item"),
    dir: value("--dir"),
    folder: value("--folder", "المذكرات"),
    dryRun: list.includes("--dry-run"),
    prune: list.includes("--prune"),
    noDb: list.includes("--no-db"),
  };
}

function encodeKey(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

function curl(args, timeout = 360000) {
  return execFileSync(CURL, args, { encoding: "utf8", timeout }).trim();
}

function upload(remoteKey, localPath, credentials) {
  const url = `https://s3.us.archive.org/${encodeURIComponent(remoteKey.split("/")[0])}/${encodeKey(
    remoteKey.split("/").slice(1).join("/"),
  )}`;
  return curl([
    "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    "-H", "x-archive-auto-make-bucket: 1",
    "-H", "x-archive-queue-derive: 0",
    "-H", `x-archive-meta-title: ${remoteKey.split("/")[0]} lessons`,
    "-H", "x-archive-meta-mediatype: texts",
    "-H", "x-archive-meta-collection: opensource",
    "-H", "Content-Type: application/pdf",
    "--upload-file", localPath,
    "-w", "%{http_code}", "-o", os.platform() === "win32" ? "NUL" : "/dev/null",
    url,
  ]);
}

function listItem(item, credentials) {
  const xml = curl([
    "-sS", "-L", "--location-trusted", "--max-time", "180",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    `https://s3.us.archive.org/${encodeURIComponent(item)}?list`,
  ]);
  const out = new Map();
  const regex = /<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g;
  let match;
  while ((match = regex.exec(xml))) out.set(match[1], Number(match[2]));
  return out;
}

function downloadMd5(url) {
  const tmp = path.join(os.tmpdir(), `lesson-check-${process.pid}.pdf`);
  try {
    curl(["-sS", "-L", "--max-time", "180", "-H", "Cache-Control: no-cache", "-o", tmp, url]);
    return crypto.createHash("md5").update(fs.readFileSync(tmp)).digest("hex");
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

async function updateDatabase(code, folder, entries, prune) {
  const pgPath = require.resolve("pg", { paths: [path.resolve(__dirname, "..", "..", "..", "..")] });
  const { Client } = require(pgPath);
  const connectionString = env().DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured");

  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const result = await client.query(
      "select id, other_links from specialties where split_part(upper(code), ' ', 1) = upper($1)",
      [code],
    );
    if (result.rows.length === 0) {
      console.log(`DB: no specialty with prefix ${code}; links not updated`);
      return;
    }

    const row = result.rows[0];
    const links = Array.isArray(row.other_links) ? [...row.other_links] : [];
    const names = new Set(entries.map((entry) => entry.name));

    if (prune) {
      const pattern = new RegExp(`^${code}_.*_مذكرة\\.pdf$`, "i");
      for (let i = links.length - 1; i >= 0; i -= 1) {
        const link = links[i];
        if (link.folder === folder && pattern.test(link.name) && !names.has(link.name)) {
          links.splice(i, 1);
        }
      }
    }

    for (const entry of entries) {
      const index = links.findIndex(
        (link) => link.folder === folder && link.name === entry.name,
      );
      if (index >= 0) {
        links[index] = { ...links[index], url: entry.url };
        continue;
      }
      let insertAt = -1;
      for (let i = links.length - 1; i >= 0; i -= 1) {
        if (links[i].folder === folder) {
          insertAt = i + 1;
          break;
        }
      }
      links.splice(insertAt >= 0 ? insertAt : links.length, 0, entry);
    }

    if (JSON.stringify(links) === JSON.stringify(row.other_links)) {
      console.log("DB: links already up to date");
      return;
    }

    await client.query("update specialties set other_links = $1::jsonb where id = $2", [
      JSON.stringify(links),
      row.id,
    ]);
    console.log(`DB: updated ${entries.length} memo link(s) for ${code}`);
  } finally {
    await client.end();
  }
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.item || !args.dir) {
    console.error("usage: node publish.cjs --code HRT04Q --item hrt04q --dir <outdir> [--folder المذكرات]");
    process.exit(2);
  }

  const dir = path.resolve(args.dir);
  if (!fs.existsSync(dir)) throw new Error("missing dir: " + dir);

  const pattern = new RegExp(`^${args.code}_(.+)_(L\\d+)\\.pdf$`, "i");
  const files = fs
    .readdirSync(dir)
    .filter((file) => pattern.test(file))
    .map((file) => {
      const match = file.match(pattern);
      return { file, unit: match[1], lesson: match[2] };
    })
    .sort((a, b) => `${a.unit}${a.lesson}`.localeCompare(`${b.unit}${b.lesson}`));

  if (files.length === 0) throw new Error(`no PDFs matching ${args.code}_<UNIT>_<LESSON>.pdf in ${dir}`);

  const credentials = {
    key: env().ARCHIVE_ACCESS_KEY_ID,
    secret: env().ARCHIVE_SECRET_ACCESS_KEY,
  };
  if (!credentials.key || !credentials.secret) {
    throw new Error("ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY are not configured");
  }

  console.log(`publishing ${files.length} memo(s) to ${args.item}/${args.folder}`);
  if (args.dryRun) {
    for (const entry of files) {
      console.log(`  DRY ${entry.file} -> ${args.code}_${entry.unit}_${entry.lesson}_مذكرة.pdf`);
    }
    return;
  }

  const uploaded = [];
  for (const entry of files) {
    const remoteName = `${args.code}_${entry.unit}_${entry.lesson}_مذكرة.pdf`;
    const remoteKey = `${args.item}/${args.folder}/${remoteName}`;
    const localPath = path.join(dir, entry.file);
    const status = upload(remoteKey, localPath, credentials);
    const size = fs.statSync(localPath).size;
    console.log(`  ${status === "200" ? "OK  " : "FAIL"} ${entry.file} -> ${remoteName} (${size} bytes)`);
    if (status === "200") {
      uploaded.push({
        name: remoteName,
        folder: args.folder,
        url: `https://archive.org/download/${args.item}/${encodeKey(`${args.folder}/${remoteName}`)}`,
        localPath,
        remoteKey: `${args.folder}/${remoteName}`,
        size,
      });
    }
  }

  if (uploaded.length !== files.length) {
    throw new Error(`${files.length - uploaded.length} upload(s) failed`);
  }

  console.log("verifying S3 sizes...");
  const listing = listItem(args.item, credentials);
  let mismatched = 0;
  for (const entry of uploaded) {
    const stored = listing.get(entry.remoteKey);
    const ok = stored === entry.size;
    if (!ok) mismatched += 1;
    console.log(`  ${ok ? "OK  " : "FAIL"} ${entry.remoteKey} stored=${stored ?? "-"} local=${entry.size}`);
  }
  if (mismatched) throw new Error(`${mismatched} size mismatch(es)`);

  const sample = uploaded[0];
  const localMd5 = crypto.createHash("md5").update(fs.readFileSync(sample.localPath)).digest("hex");
  const remoteMd5 = downloadMd5(`${sample.url}?cb=${Date.now()}`);
  console.log(`  sample download md5: local=${localMd5} remote=${remoteMd5} ${localMd5 === remoteMd5 ? "OK" : "STALE-CDN"}`);

  if (!args.noDb) {
    await updateDatabase(
      args.code,
      args.folder,
      uploaded.map(({ name, folder, url }) => ({ name, folder, url })),
      args.prune,
    );
  }

  console.log(`DONE: ${uploaded.length} memo(s) published to ${args.item}/${args.folder}`);
}

main().catch((error) => {
  console.error("publish failed:", error.message);
  process.exit(1);
});

END FILE

=================================================================
FILE: skill/scripts/render-all.cjs
=================================================================
#!/usr/bin/env node
/**
 * توليد PDF لكل ملف JSON باستعمال قالب lesson_memo.
 * الاستعمال: node render-all.cjs <workdir> [--template <template.html>] [--renderer <render.mjs>]
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { PROJECT_ROOT } = require("./lib/env.cjs");

function parseArgs() {
  const list = process.argv.slice(2);
  const workdir = list[0];
  const value = (flag, fallback) => {
    const index = list.indexOf(flag);
    return index >= 0 ? list[index + 1] : fallback;
  };
  if (!workdir) {
    console.error("usage: node render-all.cjs <workdir> [--template ...] [--renderer ...]");
    process.exit(2);
  }
  return {
    workdir: path.resolve(workdir),
    template: path.resolve(
      value("--template", path.join(PROJECT_ROOT, "generator", "templates", "lesson_memo", "template.html")),
    ),
    renderer: path.resolve(
      value("--renderer", path.join(PROJECT_ROOT, "generator", "templates", "render.mjs")),
    ),
  };
}

function main() {
  const { workdir, template, renderer } = parseArgs();
  const jsonDir = path.join(workdir, "json");
  const outDir = path.join(workdir, "out");
  if (!fs.existsSync(template)) throw new Error("template not found: " + template);
  if (!fs.existsSync(renderer)) throw new Error("renderer not found: " + renderer);
  fs.mkdirSync(outDir, { recursive: true });

  const files = fs.readdirSync(jsonDir).filter((f) => f.endsWith(".json")).sort();
  if (files.length === 0) throw new Error("no json files in " + jsonDir);

  let done = 0;
  for (const file of files) {
    const dataPath = path.join(jsonDir, file);
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const outName = data.OUT_NAME || path.basename(file, ".json");
    const pdf = path.join(outDir, `${outName}.pdf`);
    const output = execFileSync(process.execPath, [renderer, template, dataPath, pdf], {
      encoding: "utf8",
      timeout: 180000,
    });
    process.stdout.write(output);
    done += 1;
  }
  console.log(`rendered ${done} PDF(s) -> ${outDir}`);
}

main();

END FILE

=================================================================
FILE: skill/scripts/render-plans.cjs
=================================================================
#!/usr/bin/env node
/** توليد PDF لمخططات المقاييس والدروس باستعمال قوالبها الأصلية. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { PROJECT_ROOT } = require("./lib/env.cjs");

const SETS = [
  {
    dir: "module_plans_json",
    out: "out/modules",
    template: "module_behavior/template.html",
  },
  {
    dir: "lesson_plans_json",
    out: "out/lessons",
    template: "lesson_behavior/template.html",
  },
];

function main() {
  const workdir = process.argv[2];
  if (!workdir) {
    console.error("usage: node render-plans.cjs <workdir>");
    process.exit(2);
  }
  const root = path.resolve(workdir);
  const renderer = path.join(PROJECT_ROOT, "generator", "templates", "render.mjs");

  for (const set of SETS) {
    const jsonDir = path.join(root, set.dir);
    const outDir = path.join(root, set.out);
    const template = path.join(PROJECT_ROOT, "generator", "templates", set.template);
    if (!fs.existsSync(jsonDir)) {
      console.log("skip (missing)", jsonDir);
      continue;
    }
    fs.mkdirSync(outDir, { recursive: true });
    const files = fs.readdirSync(jsonDir).filter((f) => f.endsWith(".json")).sort();
    for (const file of files) {
      const dataPath = path.join(jsonDir, file);
      const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
      const out = path.join(outDir, `${data.OUT_NAME}.pdf`);
      process.stdout.write(execFileSync(process.execPath, [renderer, template, dataPath, out], { encoding: "utf8", timeout: 180000 }));
    }
    console.log(`rendered ${files.length} -> ${outDir}`);
  }
}

main();

END FILE

=================================================================
FILE: skill/scripts/validate.cjs
=================================================================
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

END FILE

=================================================================
FILE: skill/scripts/verify-pdfs.cjs
=================================================================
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

END FILE

=================================================================
FILE: skill/specialties-index.json
=================================================================
{
  "generatedAt": "2026-12-10 (batch THC*)",
  "description": "فهرس التخصصات التي سبق توليدها/نشرها في منصة دروسي. يُستعمل لتجاوز البرامج المكررة قبل أي توليد جديد.",
  "sources": {
    "db": "specialties.other_links + files_count",
    "work": "skills/lesson-memo-generator/work/<CODE>/out",
    "localLessons": "public/lessons/<CODE>",
    "archive": "s3.us.archive.org item=<lowercase code>",
    "background": "public/backgrounds/<CODE>.webp"
  },
  "codes": {
    "ELE0701": {
      "idx": 1,
      "links": 38,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "AGR0703": {
      "idx": 2,
      "links": 60,
      "folders": [
        "المخططات"
      ],
      "localLessons": true,
      "work": true,
      "outPdfs": 60,
      "background": true,
      "fullThreeOutputs": true
    },
    "AGR0713": {
      "idx": 3,
      "links": 52,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "AGR0716": {
      "idx": 4,
      "links": 60,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "AGR09Q": {
      "idx": 5,
      "links": 12,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "AGR33Q": {
      "idx": 6,
      "links": 12,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ART0702": {
      "idx": 7,
      "links": 30,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ART0711": {
      "idx": 8,
      "links": 76,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP0701": {
      "idx": 9,
      "links": 54,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP0703": {
      "idx": 10,
      "links": 39,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP0705": {
      "idx": 11,
      "links": 48,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP0715": {
      "idx": 12,
      "links": 57,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP0722": {
      "idx": 13,
      "links": 81,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "BTP1214": {
      "idx": 14,
      "links": 30,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "CIP1201": {
      "idx": 15,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "CML0701": {
      "idx": 16,
      "links": 45,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "CML0704": {
      "idx": 17,
      "links": 54,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE01Q": {
      "idx": 18,
      "links": 30,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE0702": {
      "idx": 19,
      "links": 33,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE0703": {
      "idx": 20,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE0704": {
      "idx": 21,
      "links": 53,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE0705": {
      "idx": 22,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "ELE0713": {
      "idx": 23,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "HRT0701": {
      "idx": 24,
      "links": 42,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "HRT0702": {
      "idx": 25,
      "links": 36,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "HRT0704": {
      "idx": 26,
      "links": 51,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "HRT0708": {
      "idx": 27,
      "links": 33,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "IAA0713": {
      "idx": 28,
      "links": 57,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "INT0701": {
      "idx": 29,
      "links": 60,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "INT0701P": {
      "idx": 30,
      "links": 28,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "INT0703": {
      "idx": 31,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "INT1202": {
      "idx": 32,
      "links": 54,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MEE0708": {
      "idx": 33,
      "links": 81,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MES01Q": {
      "idx": 34,
      "links": 21,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MES0701": {
      "idx": 35,
      "links": 42,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MES0702": {
      "idx": 36,
      "links": 33,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MME0703": {
      "idx": 37,
      "links": 81,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "MME0709": {
      "idx": 38,
      "links": 69,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0701": {
      "idx": 39,
      "links": 48,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0702": {
      "idx": 40,
      "links": 33,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0704": {
      "idx": 41,
      "links": 48,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0705": {
      "idx": 42,
      "links": 39,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0709": {
      "idx": 43,
      "links": 75,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0710": {
      "idx": 44,
      "links": 48,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0711": {
      "idx": 45,
      "links": 66,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0713": {
      "idx": 46,
      "links": 78,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0714": {
      "idx": 47,
      "links": 75,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG0717": {
      "idx": 48,
      "links": 69,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG1205": {
      "idx": 49,
      "links": 54,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG1206": {
      "idx": 50,
      "links": 9,
      "folders": [
        "المذكرات",
        "المخططات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAG1801": {
      "idx": 51,
      "links": 58,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAV06Q": {
      "idx": 52,
      "links": 28,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "TAV0701": {
      "idx": 53,
      "links": 64,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "THC0701": {
      "idx": 54,
      "links": 52,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "THC0702": {
      "idx": 55,
      "links": 28,
      "folders": [
        "المخططات",
        "المذكرات"
      ],
      "localLessons": true,
      "background": true,
      "fullThreeOutputs": false
    },
    "HRT04Q": {
      "idx": 56,
      "links": 32,
      "folders": [
        "المذكرات",
        "مخططات الدروس",
        "مخططات المقاييس"
      ],
      "localLessons": false,
      "background": true,
      "fullThreeOutputs": true
    },
    "AGR0701": {
      "idx": 57,
      "links": 60,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 60,
      "background": true,
      "fullThreeOutputs": true
    },
    "AGR0702": {
      "idx": 58,
      "links": 60,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 60,
      "background": true,
      "fullThreeOutputs": true
    },
    "AGR0703PEAPP": {
      "idx": 59,
      "links": 60,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 60,
      "background": true,
      "fullThreeOutputs": true
    },
    "INT0703P": {
      "idx": 60,
      "links": 56,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 56,
      "background": true,
      "fullThreeOutputs": true
    },
    "THC1204PEAPP": {
      "idx": null,
      "links": 45,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 45,
      "background": false,
      "fullThreeOutputs": true
    },
    "THC1202PEAPP": {
      "idx": null,
      "links": 45,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 45,
      "background": false,
      "fullThreeOutputs": true
    },
    "THC0707PE": {
      "idx": null,
      "links": 120,
      "folders": [
        "المذكرات",
        "مخططات المقاييس",
        "مخططات الدروس"
      ],
      "localLessons": false,
      "work": true,
      "outPdfs": 120,
      "background": false,
      "fullThreeOutputs": true
    }
  },
  "notes": [
    "AGR0703 (idx 2) هو التخصص الأصلي؛ AGR0703PEAPP (idx 59) رمز مستقل لا يُكتب فوق الأصل.",
    "الحقول fullThreeOutputs=true تعني أن التخصص يملك المخرجات الثلاثة: مذكرات + مخططات مقاييس + مخططات دروس.",
    "التخصصات ذات fullThreeOutputs=false تمتلك مخرجات قديمة بمجلدات 'المخططات'/'المذكرات' فقط؛ لا تُعاد كتابتها دون قرار المستخدم.",
    "قواعد التسمية: رمز التخصص يُستمد من اسم ملف البرنامج المرفوع (مثال: XXX.pdf ⇒ XXX).",
    "البحث بالبادئة فقط: split_part(upper(code),' ',1) = <CODE>"
  ]
}

END FILE

=================================================================
FILE: templates/README.md
=================================================================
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

END FILE

=================================================================
FILE: templates/blanks/lesson.json
=================================================================
{
  "template_id": "lesson_behavior",
  "DOC_TITLE": "مخطط الدرس (سلوك)",
  "MODULE_CODE_TITLE": "",
  "MODULE_HOURS": "",
  "TARGET_COMPETENCE": "",
  "CHK_PRO": "",
  "CHK_COMP": "",
  "NEXT_COMPETENCIES": "",
  "PREVIOUS_COMPETENCIES": "",
  "DATE": "",
  "START_TIME": "",
  "END_TIME": "",
  "ASSESSMENT_TYPE": "",
  "INTERMEDIATE_OBJECTIVE": "",
  "MODULE_STAGE": "",
  "LESSON_NUMBER": "",
  "LESSON_TITLE": "",
  "LESSON_AUDIENCE": "",
  "LESSON_HOURS": "",
  "MATERIALS": "",
  "MATERIAL_QTY": "",
  "SPACE": "",
  "PROCEDURE": "",
  "CLOSING": "",
  "HOMEWORK": "",
  "SUPPLIES": "",
  "NOTES": "",
  "SIGN_LINE_1": "منصة دروسي",
  "SIGN_LINE_2": "الأستاذ حمزة شعيب",
  "rows": [
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""},
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""},
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""},
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""},
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""},
    {"stage": "", "links": "", "topic": "", "content": [], "duration_min": "", "teacher_activity": "", "trainee_activity": "", "assessment": ""}
  ]
}

END FILE

=================================================================
FILE: templates/blanks/module.json
=================================================================
{
  "template_id": "module_behavior",
  "DOC_TITLE": "مخطط المقياس (سلوك)",
  "MODULE_CODE_TITLE": "",
  "MODULE_HOURS": "",
  "TARGET_COMPETENCE": "",
  "CHK_PRO": "",
  "CHK_COMP": "",
  "NEXT_COMPETENCIES": "",
  "PREVIOUS_COMPETENCIES": "",
  "START_DATE": "",
  "END_DATE": "",
  "ASSESSMENT_TYPE": "",
  "SIGN_LINE_1": "منصة دروسي",
  "SIGN_LINE_2": "الأستاذ حمزة شعيب",
  "rows": [
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""},
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""},
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""},
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""},
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""},
    {"objective": "", "duration_h": "", "content": [], "activity": "", "assessment": ""}
  ]
}

END FILE

=================================================================
FILE: templates/gen-int1202.mjs
=================================================================
import fs from 'fs';
import path from 'path';

const ROOT = 'C:\\Users\\mizou\\projects\\all_rep';
const SUBJECTS = path.join(ROOT, 'generator/pipeline/subjects_INT1202.json');
const DATA = path.join(ROOT, 'generator/templates/data/INT1202');

const subjects = JSON.parse(fs.readFileSync(SUBJECTS, 'utf8'));

['modules', 'lessons', 'memos'].forEach(d => {
  fs.mkdirSync(path.join(DATA, d), { recursive: true });
});

// Clear existing
['modules', 'lessons', 'memos'].forEach(d => {
  const dir = path.join(DATA, d);
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true });
    fs.mkdirSync(dir, { recursive: true });
  }
});

function flatten(blocks) {
  const out = [];
  for (const b of blocks || []) {
    const k = b?.[0];
    const v = b?.[1];
    if (k === 'h2' && typeof v === 'string') out.push(v.trim());
    else if ((k === 'p' || k === 'note') && typeof v === 'string') out.push(v.trim());
    else if (k === 'b' || k === 'n') {
      if (typeof v === 'string') out.push(v.trim());
      else if (Array.isArray(v)) out.push(v.map(x => String(x).trim()).join(' — '));
    } else if (k === 't' && Array.isArray(v)) {
      const header = Array.isArray(v[0]) ? v[0].join(' | ') : '';
      const rows = (Array.isArray(v[1]) ? v[1] : []).map(r => Array.isArray(r) ? r.join(' | ') : String(r));
      out.push([header, ...rows].filter(Boolean).join('؛ '));
    }
  }
  return out.filter(Boolean);
}

function moduleData(m) {
  const rows = m.lessons.map(l => ({
    objective: l.objective || l.title_ar || '',
    duration_h: Number(l.th || 0) + Number(l.tph || 0),
    content: flatten(l.theory).slice(0, 6),
    activity: flatten(l.tp).slice(0, 4).join('؛ '),
    assessment: flatten(l.evaluation).slice(0, 3).join('؛ '),
  }));
  return {
    template_id: 'module_behavior',
    DOC_TITLE: 'مخطط المقياس (سلوك)',
    MODULE_CODE_TITLE: `${m.code} - ${m.name_ar}`,
    MODULE_HOURS: String(m.total_h),
    TARGET_COMPETENCE: m.competency || '',
    CHK_PRO: m.cat?.includes('Complémentaire') ? '' : 'x',
    CHK_COMP: m.cat?.includes('Complémentaire') ? 'x' : '',
    NEXT_COMPETENCIES: '',
    PREVIOUS_COMPETENCIES: '',
    START_DATE: '..../..../....',
    END_DATE: '',
    ASSESSMENT_TYPE: '',
    SIGN_LINE_1: 'منصة دروسي',
    SIGN_LINE_2: 'الأستاذ حمزة شعيب',
    exam_hours: 3,
    rows,
  };
}

const STAGES = ['السياق', 'البناء', 'الزعزعة', 'البناء', 'الإدماج', 'النقل'];
function lessonData(m, l) {
  const total = (Number(l.th || 0) + Number(l.tph || 0)) * 60;
  const weights = [0.08, 0.30, 0.12, 0.25, 0.15, 0.10];
  const content = [...flatten(l.theory), ...flatten(l.tp)];
  const assessment = flatten(l.evaluation);
  const rows = STAGES.map((stage, i) => ({
    stage,
    links: i === 0 ? `اكتساب سابق: ${m.code}` : i === 5 ? `وحدة: ${m.code}` : '',
    topic: content[i] || l.title_ar || 'موضوع الدرس',
    content: content.slice(i, i + 2),
    duration_min: Math.max(1, Math.round(total * weights[i])),
    teacher_activity: i === 0 ? (l.situation || 'يعرض المكوّن الوضعية المهنية ويستثير المكتسبات القبلية.') : `يوجّه المكوّن إلى ${content[i] || l.title_ar}.`,
    trainee_activity: i === 0 ? 'يستحضر المتربص مكتسباته ويناقش الوضعية.' : `ينفّذ المتربص نشاط: ${content[i] || l.title_ar}.`,
    assessment: assessment[i] || (i === 5 ? 'تقويم ختامي' : 'ملاحظة'),
  }));
  return {
    template_id: 'lesson_behavior',
    DOC_TITLE: 'مخطط الدرس (سلوك)',
    MODULE_CODE_TITLE: `${m.code} - ${m.name_ar}`,
    MODULE_HOURS: String(m.total_h),
    TARGET_COMPETENCE: l.objective || m.competency || '',
    CHK_PRO: m.cat?.includes('Complémentaire') ? '' : 'x',
    CHK_COMP: m.cat?.includes('Complémentaire') ? 'x' : '',
    NEXT_COMPETENCIES: '',
    PREVIOUS_COMPETENCIES: '',
    DATE: '..../..../....',
    START_TIME: '08:00',
    END_TIME: '',
    ASSESSMENT_TYPE: 'تكويني',
    INTERMEDIATE_OBJECTIVE: l.objective || '',
    MODULE_STAGE: String(l.num).padStart(2, '0'),
    LESSON_NUMBER: String(l.num).padStart(2, '0'),
    LESSON_TITLE: l.title_ar || '',
    LESSON_AUDIENCE: 'متربصون',
    LESSON_HOURS: String((Number(l.th || 0) + Number(l.tph || 0))),
    MATERIALS: l.tools || '',
    MATERIAL_QTY: '',
    SPACE: 'قاعة الإعلام الآلي',
    PROCEDURE: 'سياق - بناء - زعزعة - بناء - إدماج - نقل',
    CLOSING: l.summary || '',
    HOMEWORK: '',
    SUPPLIES: '',
    NOTES: '',
    SIGN_LINE_1: 'منصة دروسي',
    SIGN_LINE_2: 'الأستاذ حمزة شعيب',
    measurements: [],
    rows,
  };
}

function memoData(m) {
  const sections = m.lessons.map(l => ({
    title: `الد ${String(l.num).padStart(2, '0')}: ${l.title_ar || ''}`,
    content: [
      `الهدف: ${l.objective || ''}`,
      `المدة: ${Number(l.th || 0)} ساعة نظري + ${Number(l.tph || 0)} ساعة تطبيقي`,
      ...flatten(l.theory).slice(0, 8),
      ...flatten(l.tp).slice(0, 4),
      ...flatten(l.evaluation).slice(0, 3),
    ].filter(Boolean),
  }));
  return {
    template_id: 'lesson_memo',
    DOC_TITLE: 'مذكرة الدرس (مقاربة بالكفاءات)',
    MODULE_CODE_TITLE: `${m.code} - ${m.name_ar}`,
    LESSON_NUMBER: '',
    LESSON_TITLE: `${m.code} - ${m.name_ar}`,
    TARGET_COMPETENCE: m.competency || '',
    INTERMEDIATE_OBJECTIVE: m.lessons.map(l => l.objective).filter(Boolean).join('؛ '),
    SIGN_LINE_1: 'منصة دروسي',
    SIGN_LINE_2: 'الأستاذ : حمزة شعيب',
    sections,
  };
}

let n = 0;
for (const m of subjects) {
  fs.writeFileSync(path.join(DATA, 'modules', `${m.code}.json`), JSON.stringify(moduleData(m), null, 2));
  fs.writeFileSync(path.join(DATA, 'memos', `${m.code}.json`), JSON.stringify(memoData(m), null, 2));
  for (const l of m.lessons) {
    fs.writeFileSync(path.join(DATA, 'lessons', `${m.code}_L${String(l.num).padStart(2, '0')}.json`), JSON.stringify(lessonData(m, l), null, 2));
    n += 1;
  }
}
console.log(`Generated ${subjects.length} modules, ${subjects.length} memos, ${n} lessons in ${DATA}`);

END FILE

=================================================================
FILE: templates/lesson_behavior/template.html
=================================================================
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مخطط الدرس (سلوك)</title>
<style>
@font-face { font-family:'Amiri'; src:url('../fonts/Amiri-Regular.ttf') format('truetype'); }
@font-face { font-family:'Amiri'; font-weight:bold; src:url('../fonts/Amiri-Bold.ttf') format('truetype'); }
@page { size: A4 landscape; margin: 11mm 12mm 12mm 12mm; }
* { box-sizing:border-box; }
html, body { direction:rtl; font-family:'Amiri', serif; font-size:11pt; color:#000; margin:0; }
.top-sign { direction:rtl; text-align:right; font-size:10pt; font-weight:bold; margin-bottom:4px; }
.band { background:#dce6f1; text-align:center; font-weight:bold; text-decoration:underline; font-size:15pt; padding:3px 0; margin-bottom:4px; }
.hdr { line-height:1.5; font-size:9.2pt; margin:0 0 1px; }
.hdr .lbl { font-weight:bold; }
table.plan { width:100%; border-collapse:collapse; table-layout:fixed; margin-top:4px; }
th { background-color:#fff; background-image:radial-gradient(circle, #c9c9c9 1px, transparent 1.2px); background-size:7px 7px; color:#000; font-weight:bold; text-align:center; border:1px solid #000; padding:3px 2px; font-size:9pt; vertical-align:middle; }
td { border:1px solid #000; padding:2px 3px; font-size:8.4pt; vertical-align:middle; line-height:1.35; text-align:right; }
td.center { text-align:center; }
ul.content { margin:0; padding-inline-start:13px; }
ul.content li { margin:0; }
.act p { margin:0 0 4px; }
.act p:last-child { margin-bottom:0; }
thead { display:table-header-group; }
tr { page-break-inside:avoid; }
table.card { margin-top:9px; border-collapse:collapse; width:100%; }
table.card td { border:1px solid #000; padding:2px 4px; font-size:8.4pt; line-height:1.4; }
.sign { direction:rtl; text-align:left; margin-top:12px; font-size:9.5pt; line-height:1.8; }
</style>
</head>
<body>
<div class="top-sign">{{SIGNATURE}}</div>
<div class="band">{{DOC_TITLE}}</div>
<p class="hdr"><span class="lbl">رقم وعنوان المقياس:</span> {{MODULE_CODE_TITLE}} &nbsp;&nbsp; <span class="lbl">مدة الكاملة للمقياس:</span> {{MODULE_HOURS}} ساعة</p>
<p class="hdr"><span class="lbl">الكفاءة المستهدفة:</span> {{TARGET_COMPETENCE}}</p>
<p class="hdr"><span class="lbl">نوع الكفاءة:</span> المهنية ({{CHK_PRO}}) أو المكملة ({{CHK_COMP}})</p>
<p class="hdr"><span class="lbl">هذه الكفاءة ضرورية للكفاءات التالية رقم:</span> {{NEXT_COMPETENCIES}}</p>
<p class="hdr"><span class="lbl">هذه الكفاءة مرتبطة بالكفاءات السابقة رقم:</span> {{PREVIOUS_COMPETENCIES}}</p>
<p class="hdr"><span class="lbl">التاريخ:</span> {{DATE}} &nbsp; <span class="lbl">بداية:</span> {{START_TIME}} سا &nbsp; <span class="lbl">النهاية:</span> {{END_TIME}} سا &nbsp; <span class="lbl">التقييم:</span> {{ASSESSMENT_TYPE}}</p>
<p class="hdr"><span class="lbl">الغرض الوسيط:</span> {{INTERMEDIATE_OBJECTIVE}} &nbsp; <span class="lbl">المرحلة:</span> {{MODULE_STAGE}}</p>
<p class="hdr"><span class="lbl">رقم الدرس:</span> {{LESSON_NUMBER}} - {{LESSON_TITLE}} ({{LESSON_AUDIENCE}}) &nbsp; <span class="lbl">مدة الدرس:</span> {{LESSON_HOURS}} ساعات</p>
<table class="plan">
<colgroup><col style="width:5%"><col style="width:11%"><col style="width:13%"><col style="width:19%"><col style="width:5%"><col style="width:35%"><col style="width:12%"></colgroup>
<thead><tr><th>مرحلة</th><th>الروابط</th><th>مواضيع التكوين</th><th>عناصر المحتوى</th><th>المدة</th><th>الأنشطة البيداغوجية (ما أفعله) (ما يفعله المتربص)</th><th>التقييم التكويني</th></tr></thead>
<tbody>
{{#ROWS}}
<tr>
{{{stage_cell}}}
<td>{{links}}</td>
<td>{{topic}}</td>
<td>{{content}}</td>
<td class="center">{{duration_min}}</td>
<td class="act"><p>{{teacher_activity}}</p><p>{{trainee_activity}}</p></td>
<td>{{assessment}}</td>
</tr>
{{/ROWS}}
</tbody>
</table>
<div style="page-break-before:always;"></div>
<table class="card">
<tr><td><b>الإنهاء:</b><br>{{CLOSING}}</td><td><b>المواد والأجهزة:</b><br>{{MATERIALS}}</td></tr>
<tr><td><b>وظائف خارج القسم:</b><br>{{HOMEWORK}}</td><td><b>كمية المواد التعليمية:</b><br>{{MATERIAL_QTY}}</td></tr>
<tr><td><b>مواد المستعملة:</b><br>{{SUPPLIES}}</td><td><b>فضاء التدريس:</b><br>{{SPACE}}</td></tr>
<tr><td><b>ملاحظات عن الدرس:</b><br>{{NOTES}}</td><td><b>الإجراء:</b><br>{{PROCEDURE}}</td></tr>
</table>
</body>
</html>

END FILE

=================================================================
FILE: templates/lesson_behavior/template.json
=================================================================
{
  "id": "lesson_behavior",
  "title_ar": "مخطط الدرس (سلوك)",
  "plan_type": "lesson",
  "html": "template.html",
  "output": { "format": "pdf", "page": "A4", "orientation": "landscape", "rtl": true },
  "fonts": { "body": "Amiri", "bold": "Amiri-Bold", "dir": "../fonts/" },
  "signature": ["منصة دروسي", "الأستاذ حمزة شعيب"],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "stages": ["السياق", "البناء", "الزعزعة", "البناء", "الإدماج", "النقل"],
  "fields": [
    { "key": "DOC_TITLE", "label_ar": "العنوان", "default": "مخطط الدرس (سلوك)" },
    { "key": "MODULE_CODE_TITLE", "label_ar": "رقم وعنوان المقياس", "required": true },
    { "key": "MODULE_HOURS", "label_ar": "مدة الكاملة للمقياس", "unit": "ساعة" },
    { "key": "TARGET_COMPETENCE", "label_ar": "الكفاءة المستهدفة", "required": true },
    { "key": "CHK_PRO", "label_ar": "المهنية", "type": "checkbox" },
    { "key": "CHK_COMP", "label_ar": "المكملة", "type": "checkbox" },
    { "key": "NEXT_COMPETENCIES", "label_ar": "ضرورية للكفاءات التالية" },
    { "key": "PREVIOUS_COMPETENCIES", "label_ar": "مرتبطة بالكفاءات السابقة" },
    { "key": "DATE", "label_ar": "التاريخ" },
    { "key": "START_TIME", "label_ar": "بداية" },
    { "key": "END_TIME", "label_ar": "النهاية" },
    { "key": "ASSESSMENT_TYPE", "label_ar": "التقييم" },
    { "key": "INTERMEDIATE_OBJECTIVE", "label_ar": "الغرض الوسيط" },
    { "key": "MODULE_STAGE", "label_ar": "مرحلة المقياس" },
    { "key": "LESSON_NUMBER", "label_ar": "رقم الدرس" },
    { "key": "LESSON_TITLE", "label_ar": "عنوان الدرس", "required": true },
    { "key": "LESSON_AUDIENCE", "label_ar": "الفئة / النمط" },
    { "key": "LESSON_HOURS", "label_ar": "مدة الدرس", "unit": "ساعة" }
  ],
  "row_fields": [
    { "key": "stage", "label_ar": "مرحلة", "type": "enum_stage", "merge": "vertical" },
    { "key": "links", "label_ar": "الروابط", "hint": "اكتساب سابق / الوحدة / مصفوفة / وثيقة" },
    { "key": "topic", "label_ar": "مواضيع التكوين", "required": true },
    { "key": "content", "label_ar": "عناصر المحتوى", "type": "string[]" },
    { "key": "duration_min", "label_ar": "المدة", "unit": "دقيقة" },
    { "key": "teacher_activity", "label_ar": "ما أفعله" },
    { "key": "trainee_activity", "label_ar": "ما يفعله المتربص" },
    { "key": "assessment", "label_ar": "التقييم التكويني" }
  ],
  "footer_fields": [
    "الإنهاء", "وظائف خارج القسم", "مواد المستعملة", "ملاحظات عن الدرس",
    "المواد والأجهزة", "كمية المواد التعليمية", "فضاء التدريس", "الإجراء"
  ],
  "validation": {
    "declared_lesson_minutes": "LESSON_HOURS * 60",
    "rows_sum_minutes": "sum(rows.duration_min)",
    "mismatch": "warn_only",
    "no_empty_topic": true,
    "assessment_vocabulary": "controlled_but_extendable",
    "measurements_require_source_and_clarity": true,
    "links_must_cite_program_code": true
  }
}

END FILE

=================================================================
FILE: templates/lesson_memo/template.html
=================================================================
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مذكرة الدرس</title>
<style>
@font-face { font-family:'Amiri'; src:url('../fonts/Amiri-Regular.ttf') format('truetype'); }
@font-face { font-family:'Amiri'; font-weight:bold; src:url('../fonts/Amiri-Bold.ttf') format('truetype'); }
@page { size: A4 landscape; margin: 11mm 12mm 12mm 12mm; }
* { box-sizing:border-box; }
html, body { direction:rtl; font-family:'Amiri', serif; font-size:11pt; color:#000; margin:0; }
.top-sign { direction:rtl; text-align:right; font-size:10pt; font-weight:bold; margin-bottom:4px; }
.band { background:#dce6f1; text-align:center; font-weight:bold; text-decoration:underline; font-size:16pt; padding:4px 0; margin-bottom:6px; }
.hdr { line-height:1.7; font-size:10pt; margin:0 0 2px; }
.hdr .lbl { font-weight:bold; }
table.plan { width:100%; border-collapse:collapse; table-layout:fixed; margin-top:6px; }
th { background-color:#fff; background-image:radial-gradient(circle, #c9c9c9 1px, transparent 1.2px); background-size:7px 7px; color:#000; font-weight:bold; text-align:center; border:1px solid #000; padding:4px 3px; font-size:9.5pt; vertical-align:middle; }
td { border:1px solid #000; padding:3px 4px; font-size:9pt; vertical-align:top; line-height:1.45; text-align:right; }
td.sec { font-weight:bold; background:#fafafa; width:17%; text-align:right; }
ul.content { margin:0; padding-inline-start:15px; }
ul.content li { margin:0 0 2px; }
.diagram { margin-top:4px; text-align:center; }
.diagram svg { max-width:100%; height:auto; font-family:'Amiri', serif; }
.diagram .cap { font-size:8pt; color:#555; }
thead { display:table-header-group; }
tr { page-break-inside:avoid; }
</style>
</head>
<body>
<div class="top-sign">{{SIGNATURE}}</div>
<div class="band">{{DOC_TITLE}}</div>
<p class="hdr"><span class="lbl">رقم وعنوان المقياس:</span> {{MODULE_CODE_TITLE}} &nbsp;&nbsp; <span class="lbl">رقم الدرس:</span> {{LESSON_NUMBER}} &nbsp; <span class="lbl">العنوان:</span> {{LESSON_TITLE}}</p>
<p class="hdr"><span class="lbl">الكفاءة المستهدفة:</span> {{TARGET_COMPETENCE}}</p>
<p class="hdr"><span class="lbl">الغرض الوسيط:</span> {{INTERMEDIATE_OBJECTIVE}}</p>
<table class="plan">
<colgroup><col style="width:17%"><col style="width:83%"></colgroup>
<thead><tr><th>القسم</th><th>المحتوى والتدعيم البصري</th></tr></thead>
<tbody>
{{#SECTIONS}}
<tr>
<td class="sec">{{title}}</td>
<td>{{content}}
{{{diagram}}}
</td>
</tr>
{{/SECTIONS}}
</tbody>
</table>
</body>
</html>

END FILE

=================================================================
FILE: templates/lesson_memo/template.json
=================================================================
{
  "id": "lesson_memo",
  "title_ar": "مذكرة الدرس (مقاربة بالكفاءات)",
  "plan_type": "memo",
  "html": "template.html",
  "output": { "format": "pdf", "page": "A4", "orientation": "landscape", "rtl": true },
  "fonts": { "body": "Amiri", "bold": "Amiri-Bold", "dir": "../fonts/" },
  "signature": ["منصة دروسي", "الأستاذ : حمزة شعيب"],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "fields": [
    { "key": "DOC_TITLE", "label_ar": "العنوان", "default": "مذكرة الدرس (مقاربة بالكفاءات)" },
    { "key": "MODULE_CODE_TITLE", "label_ar": "رقم وعنوان المقياس", "required": true },
    { "key": "LESSON_NUMBER", "label_ar": "رقم الدرس" },
    { "key": "LESSON_TITLE", "label_ar": "عنوان الدرس", "required": true },
    { "key": "TARGET_COMPETENCE", "label_ar": "الكفاءة المستهدفة", "required": true },
    { "key": "INTERMEDIATE_OBJECTIVE", "label_ar": "الغرض الوسيط" }
  ],
  "section_fields": [
    { "key": "title", "label_ar": "القسم" },
    { "key": "content", "label_ar": "المحتوى", "type": "string[]" },
    { "key": "diagram", "label_ar": "رسم توضيحي", "type": "svg" }
  ],
  "sections_required": ["التهيئة والسياق", "الشرح المفصّل", "التطبيق العملي", "التقويم", "الاختبار والامتداد"],
  "validation": {
    "content_from_lesson_activities": true,
    "diagram_per_lesson": true,
    "diagrams_marked_illustrative": true,
    "measurements_require_source_and_clarity": true
  }
}

END FILE

=================================================================
FILE: templates/make-int1202-docx.mjs
=================================================================
import fs from 'fs';
import path from 'path';
import { Document, Packer, Paragraph, TextRun, AlignmentType } from 'docx';

const ROOT = path.resolve(process.cwd(), '..', '..');
const TPL = process.cwd();
const DATA = path.join(TPL, 'data/INT1202/memos');
const OUT = path.join(ROOT, 'public/lessons/INT1202/المذكرات');
fs.mkdirSync(OUT, { recursive: true });

const subjects = JSON.parse(fs.readFileSync(path.join(ROOT, 'generator/pipeline/subjects_INT1202.json'), 'utf8'));

for (const m of subjects) {
  const data = JSON.parse(fs.readFileSync(path.join(DATA, `${m.code}.json`), 'utf8'));
  const name = m.name_ar || '';
  const out = path.join(OUT, `INT1202 عامل في الميكرو معلـوماتيـة - مذكرات - ${m.code} ${name}.docx`);
  if (fs.existsSync(out)) { console.log('SKIP', path.basename(out)); continue; }

  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      bidirectional: true,
      children: [new TextRun({ text: data.DOC_TITLE, bold: true, size: 32 })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      bidirectional: true,
      children: [new TextRun({ text: data.MODULE_CODE_TITLE, bold: true, size: 28 })],
    }),
    new Paragraph({
      bidirectional: true,
      children: [new TextRun({ text: `الكفاءة المستهدفة: ${data.TARGET_COMPETENCE || ''}`, size: 22 })],
    }),
    new Paragraph({ text: '' }),
  ];

  for (const sec of data.sections || []) {
    children.push(new Paragraph({
      bidirectional: true,
      children: [new TextRun({ text: sec.title || '', bold: true, size: 26 })],
    }));
    for (const line of sec.content || []) {
      children.push(new Paragraph({
        bidirectional: true,
        children: [new TextRun({ text: String(line), size: 22 })],
      }));
    }
    children.push(new Paragraph({ text: '' }));
  }

  children.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    bidirectional: true,
    children: [new TextRun({ text: 'منصة دروسي / الأستاذ : حمزة شعيب', size: 20 })],
  }));

  const doc = new Document({ sections: [{ properties: {}, children }] });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(out, buf);
  console.log('DOCX', path.basename(out), buf.length);
}
console.log('Done DOCX');

END FILE

=================================================================
FILE: templates/module_behavior/template.html
=================================================================
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مخطط المقياس (سلوك)</title>
<style>
@font-face { font-family:'Amiri'; src:url('../fonts/Amiri-Regular.ttf') format('truetype'); }
@font-face { font-family:'Amiri'; font-weight:bold; src:url('../fonts/Amiri-Bold.ttf') format('truetype'); }
@page { size: A4 landscape; margin: 11mm 12mm 12mm 12mm; }
* { box-sizing:border-box; }
html, body { direction:rtl; font-family:'Amiri', serif; font-size:11pt; color:#000; margin:0; }
.top-sign { direction:rtl; text-align:right; font-size:10pt; font-weight:bold; margin-bottom:4px; }
.band { background:#dce6f1; text-align:center; font-weight:bold; text-decoration:underline; font-size:15pt; padding:3px 0; margin-bottom:4px; }
.hdr { line-height:1.5; font-size:9.2pt; margin:0 0 1px; }
.hdr .lbl { font-weight:bold; }
table.plan { width:100%; border-collapse:collapse; table-layout:fixed; margin-top:4px; }
th { background-color:#fff; background-image:radial-gradient(circle, #c9c9c9 1px, transparent 1.2px); background-size:7px 7px; color:#000; font-weight:bold; text-align:center; border:1px solid #000; padding:3px 2px; font-size:9pt; vertical-align:middle; }
td { border:1px solid #000; padding:2px 3px; font-size:8.4pt; vertical-align:middle; line-height:1.35; text-align:right; }
td.center { text-align:center; }
ul.content { margin:0; padding-inline-start:13px; }
ul.content li { margin:0; }
thead { display:table-header-group; }
tr { page-break-inside:avoid; }
tr.bold td { font-weight:bold; }
.sign { direction:rtl; text-align:right; margin-top:12px; font-size:9.5pt; line-height:1.8; }
</style>
</head>
<body>
<div class="top-sign">{{SIGNATURE}}</div>
<div class="band">{{DOC_TITLE}}</div>
<p class="hdr"><span class="lbl">رقم وعنوان المقياس:</span> {{MODULE_CODE_TITLE}} &nbsp;&nbsp; <span class="lbl">مدة الكاملة للمقياس:</span> {{MODULE_HOURS}} ساعة</p>
<p class="hdr"><span class="lbl">الكفاءة المستهدفة:</span> {{TARGET_COMPETENCE}}</p>
<p class="hdr"><span class="lbl">نوع الكفاءة:</span> المهنية {{CHK_PRO}} أو المكملة {{CHK_COMP}}</p>
<p class="hdr"><span class="lbl">هذه الكفاءة مرتبطة بالكفاءات أو الكفاءات التالية رقم:</span> {{NEXT_COMPETENCIES}}</p>
<p class="hdr"><span class="lbl">هذه الكفاءة مرتبطة بالكفاءات أو الكفاءات السابقة رقم:</span> {{PREVIOUS_COMPETENCIES}}</p>
<p class="hdr"><span class="lbl">التاريخ:</span> بداية: {{START_DATE}} &nbsp; <span class="lbl">النهاية:</span> {{END_DATE}} &nbsp; <span class="lbl">التقييم:</span> {{ASSESSMENT_TYPE}}</p>
<table class="plan">
<colgroup><col style="width:22%"><col style="width:6%"><col style="width:28%"><col style="width:24%"><col style="width:20%"></colgroup>
<thead><tr><th>الأغراض الوسيطة (الموضحات عن السلوك المرتقب)</th><th>المدة</th><th>العناصر الأساسية</th><th>الأنشطة البيداغوجية</th><th>التقييم التكويني</th></tr></thead>
<tbody>
{{#ROWS}}
<tr{{{tr_attrs}}}>
<td>{{objective}}</td>
<td class="center">{{duration_h}}</td>
<td>{{content}}</td>
<td>{{activity}}</td>
<td>{{assessment}}</td>
</tr>
{{/ROWS}}
</tbody>
</table>
</body>
</html>

END FILE

=================================================================
FILE: templates/module_behavior/template.json
=================================================================
{
  "id": "module_behavior",
  "title_ar": "مخطط المقياس (سلوك)",
  "plan_type": "module",
  "html": "template.html",
  "output": { "format": "pdf", "page": "A4", "orientation": "landscape", "rtl": true },
  "fonts": { "body": "Amiri", "bold": "Amiri-Bold", "dir": "../fonts/" },
  "signature": ["منصة دروسي", "الأستاذ حمزة شعيب"],
  "signature_line": "منصة دروسي / الأستاذ : حمزة شعيب",
  "fields": [
    { "key": "DOC_TITLE", "label_ar": "العنوان", "default": "مخطط المقياس (سلوك)" },
    { "key": "MODULE_CODE_TITLE", "label_ar": "رقم وعنوان المقياس", "required": true },
    { "key": "MODULE_HOURS", "label_ar": "مدة الكاملة للمقياس", "unit": "ساعة" },
    { "key": "TARGET_COMPETENCE", "label_ar": "الكفاءة المستهدفة", "required": true },
    { "key": "CHK_PRO", "label_ar": "المهنية", "type": "checkbox" },
    { "key": "CHK_COMP", "label_ar": "المكملة", "type": "checkbox" },
    { "key": "NEXT_COMPETENCIES", "label_ar": "الكفاءات التالية" },
    { "key": "PREVIOUS_COMPETENCIES", "label_ar": "الكفاءات السابقة" },
    { "key": "START_DATE", "label_ar": "بداية" },
    { "key": "END_DATE", "label_ar": "النهاية" },
    { "key": "ASSESSMENT_TYPE", "label_ar": "التقييم" }
  ],
  "row_fields": [
    { "key": "objective", "label_ar": "الأغراض الوسيطة (الموضحات عن السلوك المرتقب)", "required": true },
    { "key": "duration_h", "label_ar": "المدة", "unit": "ساعة" },
    { "key": "content", "label_ar": "العناصر الأساسية", "type": "string[]" },
    { "key": "activity", "label_ar": "الأنشطة البيداغوجية" },
    { "key": "assessment", "label_ar": "التقييم التكويني" },
    { "key": "bold", "label_ar": "إبراز الصف", "type": "boolean" }
  ],
  "validation": {
    "declared_module_hours": "MODULE_HOURS",
    "rows_sum_hours": "sum(rows.duration_h)",
    "exam_hours": 3,
    "rule": "rows_sum_hours - exam_hours == declared_module_hours",
    "mismatch": "warn_only",
    "no_empty_objective": true,
    "measurements_require_source_and_clarity": true
  }
}

END FILE

=================================================================
FILE: templates/render-int1202.mjs
=================================================================
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'node:child_process';

const ROOT = 'C:\\Users\\mizou\\projects\\all_rep';
const TPL = 'C:\\Users\\mizou\\projects\\all_rep\\generator\\templates';
const subjects = JSON.parse(fs.readFileSync(path.join(ROOT, 'generator/pipeline/subjects_INT1202.json'), 'utf8'));
const OUT_PLAN = path.join(ROOT, 'public/lessons/INT1202/المخططات');
const OUT_MEMO = path.join(ROOT, 'public/lessons/INT1202/المذكرات');
fs.mkdirSync(OUT_PLAN, { recursive: true });
fs.mkdirSync(OUT_MEMO, { recursive: true });

function render(kind, data, out) {
  if (fs.existsSync(out)) { console.log('SKIP', path.basename(out)); return; }
  execFileSync(process.execPath, [
    path.join(TPL, 'render.mjs'),
    path.join(TPL, kind, 'template.html'),
    data,
    out,
  ], { stdio: 'inherit', timeout: 120000 });
}

let ok = 0;
for (const m of subjects) {
  const code = m.code;
  const name = m.name_ar || '';
  render(
    'module_behavior',
    path.join(TPL, 'data/INT1202/modules', `${code}.json`),
    path.join(OUT_PLAN, `${code} ${name} - مخططات الدروس.pdf`),
  );
  render(
    'lesson_memo',
    path.join(TPL, 'data/INT1202/memos', `${code}.json`),
    path.join(OUT_MEMO, `INT1202 عامل في الميكرو معلـوماتيـة - مذكرات - ${code} ${name}.pdf`),
  );
  ok += 2;
}
console.log(`Rendered ${ok} PDFs for INT1202`);

END FILE

=================================================================
FILE: templates/render.mjs
=================================================================
#!/usr/bin/env node
/**
 * Renderer for the empty behavioral plan templates.
 * Usage: node render.mjs <template.html> <data.json> <out.pdf>
 *
 * Header/footer keys use {{UPPER_SNAKE}} placeholders.
 * The repeatable table body uses {{#ROWS}} … {{/ROWS}}.
 * Row keys use {{snake_case}}; {{{stage_cell}}} and {{{tr_attrs}}} are
 * computed by this renderer (vertical stage merge / bold rows).
 * Array values are emitted as <ul class="content">…</ul>.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const CHROME =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const [tplPath, dataPath, outPath] = process.argv.slice(2);
if (!tplPath || !dataPath || !outPath) {
  console.error("usage: node render.mjs <template.html> <data.json> <out.pdf>");
  process.exit(2);
}

let html = fs.readFileSync(tplPath, "utf8");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const metaPath = path.join(path.dirname(tplPath), "template.json");
const meta = fs.existsSync(metaPath)
  ? JSON.parse(fs.readFileSync(metaPath, "utf8"))
  : {};

// Fonts are bundled next to the templates; the temp HTML lives in os.tmpdir(),
// so relative ../fonts/ URLs must become absolute file URLs.
const fontsDir = path.resolve(path.dirname(tplPath), "..", "fonts");
html = html.replace(/\.\.\/fonts\//g, pathToFileURL(fontsDir + path.sep).href);

function value(v) {
  if (Array.isArray(v)) {
    return `<ul class="content">${v.map((x) => `<li>${x ?? ""}</li>`).join("")}</ul>`;
  }
  if (v === undefined || v === null) return "";
  return String(v);
}

function fill(text, map) {
  return text.replace(/\{\{\{?(\w+)\}?\}\}/g, (_, key) =>
    Object.prototype.hasOwnProperty.call(map, key) ? value(map[key]) : "",
  );
}

// Build row helper cells.
const rows = (data.rows || []).map((row) => ({ ...row }));
const mergesStage = (meta.row_fields || []).some(
  (f) => f.key === "stage" && f.merge === "vertical",
);

if (mergesStage) {
  for (let i = 0; i < rows.length; i += 1) {
    const stage = rows[i].stage ?? "";
    let end = i + 1;
    if (stage !== "") {
      while (end < rows.length && (rows[end].stage ?? "") === stage) end += 1;
    }
    const count = end - i;
    rows[i].stage_cell =
      stage === ""
        ? '<td class="center"></td>'
        : `<td class="center" rowspan="${count}">${stage}</td>`;
    for (let k = i + 1; k < end; k += 1) rows[k].stage_cell = "";
    i = end - 1;
  }
} else {
  rows.forEach((row) => {
    row.stage_cell = '<td class="center"></td>';
  });
}
rows.forEach((row) => {
  row.tr_attrs = row.bold ? ' class="bold"' : "";
});

html = html.replace(
  /\{\{#ROWS\}\}([\s\S]*?)\{\{\/ROWS\}\}/g,
  (_, body) => rows.map((row) => fill(body, row)).join("\n"),
);

// Defaults from the template contract (signature / title).
const merged = { ...data };
if (!merged.SIGN_LINE_1 && Array.isArray(meta.signature)) {
  merged.SIGN_LINE_1 = meta.signature[0] ?? "";
  merged.SIGN_LINE_2 = meta.signature[1] ?? "";
}
if (!merged.DOC_TITLE && meta.title_ar) merged.DOC_TITLE = meta.title_ar;
if (!merged.SIGNATURE && meta.signature_line) merged.SIGNATURE = meta.signature_line;

// Generic repeatable blocks (e.g. {{#SECTIONS}} … {{/SECTIONS}}).
for (const [key, arr] of Object.entries(merged)) {
  if (key === "rows" || !Array.isArray(arr)) continue;
  const re = new RegExp(`\\{\\{#${key}\\}\\}([\\s\\S]*?)\\{\\{\\/${key}\\}\\}`, "g");
  html = html.replace(re, (_, body) => arr.map((item) => fill(body, item)).join("\n"));
}

html = fill(html, merged);

const pdf = path.resolve(outPath);
fs.mkdirSync(path.dirname(pdf), { recursive: true });

const tmp = path.join(os.tmpdir(), `plan-render-${process.pid}.html`);
fs.writeFileSync(tmp, html, "utf8");
if (process.env.PLAN_KEEP_HTML === "1") {
  fs.copyFileSync(tmp, pdf.replace(/\.pdf$/i, ".html"));
}
try {
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--allow-file-access-from-files",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${pdf}`,
      pathToFileURL(tmp).href,
    ],
    { stdio: ["ignore", "ignore", "pipe"], timeout: 120000 },
  );
} finally {
  fs.rmSync(tmp, { force: true });
}

console.log(`PDF: ${pdf} (${fs.statSync(pdf).size} bytes)`);

END FILE

=================================================================
FILE: templates/samples/MQ2_lesson03.json
=================================================================
{
  "template_id": "lesson_behavior",
  "DOC_TITLE": "مخطط الدرس (سلوك)",
  "MODULE_CODE_TITLE": "MQ2 - تخطيط وتحويل السراويل",
  "MODULE_HOURS": "93",
  "TARGET_COMPETENCE": "في نهاية الدرس تكون المتربصة قادرة على تتبع وتحويل نمط السروال النسائي قياس 40 بدقة وإتقان",
  "CHK_PRO": "X",
  "CHK_COMP": " ",
  "NEXT_COMPETENCIES": "MQ5 (قطع الدراسة) و MQ6 (تجميع الملابس)",
  "PREVIOUS_COMPETENCIES": "MQ1 (تتبع وتحويل التنانير)",
  "DATE": "2026/..../....",
  "START_TIME": "08:00",
  "END_TIME": "09:30",
  "ASSESSMENT_TYPE": "تكويني - تشخيصي - مرحلي - ختامي",
  "INTERMEDIATE_OBJECTIVE": "التحكم في تتبع وتحويل أنماط السراويل المختلفة (بنطال البيجاما، السراويل القصيرة، السراويل الكلاسيكية)",
  "MODULE_STAGE": "02",
  "LESSON_NUMBER": "03",
  "LESSON_TITLE": "تخطيط وتحويل السروال الكلاسيكي",
  "LESSON_AUDIENCE": "نمط أساسي قياس 40 - نساء",
  "LESSON_HOURS": "03",
  "MATERIALS": "أمتار، مساطر تخطيط، أكواس، ورق تخطيط، أقلام رصاص، محاة، مقص ورق، سوبرة، نماذج توضيحية للسروال (واجهة وخلفية) وتحويله",
  "MATERIAL_QTY": "ورقة تخطيط واحدة (84 × 60 سم) لكل متربصة",
  "SPACE": "ورشة التطبيق - قاعة التخطيط والتفصيل",
  "PROCEDURE": "سياق - زعزعة - بناء - إدماج - نقل (وفق سيناريو الدرس المفصل في الجدول أعلاه)",
  "CLOSING": "تلخيص أهم النقاط ومراجعة سريعة لخطوات تتبع وتحويل نمط السروال، وتوزيع الواجب المنزلي",
  "HOMEWORK": "إنجاز الواجب المنزلي: تتبع نمط بنطال البيجاما اعتماداً على النمط الأساسي المنجز في الحصة",
  "SUPPLIES": "ورق تخطيط، أقلام رصاص ملونة، محاة",
  "NOTES": "يُستحسن تخصيص حصة تطبيقية إضافية لتثبيت مهارة التحويل قبل الانتقال إلى درس قطع وتفصيل السروال",
  "SIGN_LINE_1": "منصة دروسي",
  "SIGN_LINE_2": "الأستاذ حمزة شعيب",
  "measurements": [
    {"label": "محيط الخصر", "value": 70, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"},
    {"label": "محيط الورك", "value": 96, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"},
    {"label": "الطول الكلي", "value": 100, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"},
    {"label": "ارتفاع الفخذ", "value": 27, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"},
    {"label": "طول الركبة", "value": 58, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"},
    {"label": "محيط أسفل الساق", "value": 22, "unit": "سم", "source": "جدول قياسات السروال قياس 40 - الدرس 03", "clarity": "clear"}
  ],
  "rows": [
    {
      "stage": "السياق",
      "links": "اكتساب سابق: تخطيط محطة العمل (MQ5)",
      "topic": "تنظيم محطة العمل",
      "content": ["التهيئة المادية والتنظيمية لمحطة العمل"],
      "duration_min": 5,
      "teacher_activity": "تستقبل الأستاذة المتربصات وتتأكد من حضورهن وجاهزية أدوات العمل (المتر، مسطرة التخطيط، ورق التخطيط، أقلام، مقص ورق).",
      "trainee_activity": "تهيئ المتربصات طاولات العمل وأدواتهن استعداداً لبدء الحصة.",
      "assessment": "ملاحظة"
    },
    {
      "stage": "السياق",
      "links": "الوحدة: MQ1 تتبع",
      "topic": "السياق العام للدرس",
      "content": ["وضع الدرس ضمن الوحدة التكوينية", "التذكير بالمكتسبات القبلية (جداول القياس، أدوات التتبع)"],
      "duration_min": 5,
      "teacher_activity": "تذكر الأستاذة بالوحدة التكوينية (MQ2: تتبع وتحويل السراويل) وموقع هذا الدرس ضمنها، وتربط هدفه في كراساتهن.",
      "trainee_activity": "يستمعن ويستحضرن المكتسبات السابقة ويدونّ العنوان والهدف في كراساتهن.",
      "assessment": ""
    },
    {
      "stage": "البناء",
      "links": "ربط جدول القياسات",
      "topic": "تتبع واجهة السروال - تحديد الخطوط الأفقية",
      "content": ["تحديد خط الخصر", "تحديد خط الورك", "تحديد خط الفخذ (الفرج الأمامي)"],
      "duration_min": 15,
      "teacher_activity": "توضح الأستاذة طريقة تحديد خط الخصر، خط الورك، وخط الفخذ (الفرج) على نمط الواجهة انطلاقاً من القياسات المدونة.",
      "trainee_activity": "ترسم المتربصات هذه الخطوط الأفقية على نمطها مع التحقق من تطابق القياسات في كل مرة.",
      "assessment": "تصحيح جماعي"
    },
    {
      "stage": "البناء",
      "links": "",
      "topic": "تفاصيل واجهة السروال",
      "content": ["رسم بنس الواجهة", "تحديد موضع الجيب الجانبي"],
      "duration_min": 10,
      "teacher_activity": "تشرح الأستاذة طريقة رسم بنس الواجهة وتحديد موضع الجيب الجانبي وفق القياسات المعتمدة.",
      "trainee_activity": "ترسم المتربصات البنس وموضع الجيب على نمط الواجهة تحت إشراف الأستاذة وتصحيحها الفوري.",
      "assessment": "ملاحظة الأداء وتصحيح فردي"
    },
    {
      "stage": "البناء",
      "links": "مقارنة نمط الواجهة المنفذ",
      "topic": "تتبع خلفية السروال - المبادئ",
      "content": ["الفروق بين نمط الواجهة ونمط الخلفية", "زيادة عرض الورك الخلفي"],
      "duration_min": 10,
      "teacher_activity": "تعرض الأستاذة خطوات تتبع نمط خلفية السروال، مبرزة الفروق الأساسية عن الواجهة (زيادة عرض الورك الخلفي، خط الفخذ الخلفي، البنس الخلفي الأكبر).",
      "trainee_activity": "تتبع المتربصات الشرح وتقارن بين خصائص الواجهة والخلفية وتدون أهم الملاحظات.",
      "assessment": "أسئلة شفوية ومقارنة"
    },
    {
      "stage": "البناء",
      "links": "",
      "topic": "تتبع خلفية السروال - التنفيذ الكامل",
      "content": ["رسم المستطيل الأساسي للخلفية", "رسم خط الخصر والورك والفخذ الخلفي", "رسم البنس الخلفي"],
      "duration_min": 20,
      "teacher_activity": "تتابع الأستاذة المتربصات أثناء رسم نمط الخلفية خطوة بخطوة، وتصحح الأخطاء فردياً عند كل متربصة.",
      "trainee_activity": "ترسم المتربصات نمط خلفية السروال كاملاً (المستطيل الأساسي، خط الخصر، الورك، الفخذ الخلفي، البنس الخلفي).",
      "assessment": "متابعة فردية وتصحيح"
    },
    {
      "stage": "البناء",
      "links": "اكتساب سابق: استخدام أدوات الرسم (MC4)",
      "topic": "أدوات التتبع",
      "content": ["الأدوات واللوازم: المتر، مسطرة التتبع، الكوس، ورق التخطيط، القلم، المحاة، المقص"],
      "duration_min": 10,
      "teacher_activity": "تعرض الأستاذة الأدوات واللوازم اللازمة لتتبع نمط السروال (المتر، مسطرة التخطيط الطويلة، الكوس، ورق التخطيط، قلم رصاص، محاة، مقص ورق).",
      "trainee_activity": "تعدد المتربصات الأدوات وتتأكد كل واحدة من توفرها على طاولتها.",
      "assessment": "أسئلة تقويمية وعرض"
    },
    {
      "stage": "البناء",
      "links": "اكتساب سابق: أخذ القياسات",
      "topic": "جدول قياسات السروال - قياس 40",
      "content": ["محيط الخصر = 70 سم", "محيط الورك = 96 سم", "الطول الكلي = 100 سم", "ارتفاع الفخذ = 27 سم", "طول الركبة = 58 سم", "محيط أسفل الساق = 22 سم"],
      "duration_min": 15,
      "teacher_activity": "تقدم الأستاذة جدول القياسات المعتمد للسروال النسائي قياس 40 وتشرح كل قياس ودوره في بناء النمط (محيط الخصر، محيط الورك، الطول الكلي، ارتفاع الفخذ، طول الركبة، محيط أسفل الساق).",
      "trainee_activity": "تدون المتربصات الجدول في كراساتهن وتطرح أسئلة حول أي قياس غامض.",
      "assessment": "ملاحظة وتصحيح جماعي"
    },
    {
      "stage": "البناء",
      "links": "اعتماد على جدول القياسات",
      "topic": "تتبع واجهة السروال - الخطوط الأساسية",
      "content": ["رسم المستطيل الأساسي للواجهة (الطول × نصف محيط الورك)", "تحديد خط الوسط الأمامي"],
      "duration_min": 15,
      "teacher_activity": "تشرح الأستاذة على السبورة الخطوة الأولى من تتبع واجهة السروال: رسم المستطيل الأساسي بالطول والعرض المحددين وتحديد خط الوسط الأمامي.",
      "trainee_activity": "تنفذ المتربصات هذه الخطوة على ورق التخطيط الخاص بهن، خطوة بخطوة بمتابعة الأستاذة.",
      "assessment": "متابعة فردية وتوجيه"
    },
    {
      "stage": "البناء",
      "links": "ربط بمصفوفة الوحدة (MQ2)",
      "topic": "مبادئ تحويل نمط السروال",
      "content": ["تعريف التحويل وأهدافه", "أمثلة عن تحويلات السروال: بنطال البيجاما، السروال القصير، السروال الكلاسيكي"],
      "duration_min": 10,
      "teacher_activity": "تشرح الأستاذة مفهوم تحويل النمط القاعدي وأهدافه (الحصول على نموذج جديد من السروال حسب الموضة أو طلب الزبونة، مع المحافظة على القياسات الأساسية).",
      "trainee_activity": "تستمع المتربصات للشرح وتقترح أمثلة عن تحويلات ممكنة على نمط السروال (بنطال البيجاما، السروال القصير، السروال الكلاسيكي).",
      "assessment": "أسئلة تقويمية"
    },
    {
      "stage": "البناء",
      "links": "نموذج تطبيقي معروض على السبورة",
      "topic": "تطبيق التحويل على نمط السروال",
      "content": ["تحويل بنس الواجهة إلى خط زخرفي", "تعديل اتساع أسفل الساق للحصول على سروال كلاسيكي مستقيم"],
      "duration_min": 15,
      "teacher_activity": "تعرض الأستاذة نموذج تحويل بسيط على النمط الأساسي (تحويل البنس الأمامي إلى خط زخرفي، أو تعديل اتساع أسفل الساق) وتشرح خطوات التحويل على السبورة.",
      "trainee_activity": "تطبق كل متربصة هذا التحويل على نمط الواجهة الذي رسمته، تحت توجيه الأستاذة.",
      "assessment": "عرض توضيحي وتطبيق فردي"
    },
    {
      "stage": "البناء",
      "links": "ربط بجدول القياسات",
      "topic": "مراقبة جودة النمط",
      "content": ["مراجعة القياسات والخطوط على النمط الكامل", "تصحيح الأخطاء قبل الإدماج"],
      "duration_min": 10,
      "teacher_activity": "تطلب الأستاذة من المتربصات مراجعة جميع خطوط وقياسات النمط المنجز (الواجهة والخلفية مع التحويل) والتأكد من تطابقها مع جدول القياسات قبل الانتقال إلى وضعية الإدماج.",
      "trainee_activity": "تراجع المتربصات أنماطهن، وتصحح الأخطاء بمساعدة زميلاتهن.",
      "assessment": "تصحيح ذاتي وجماعي"
    },
    {
      "stage": "الزعزعة",
      "links": "ربط بمكتسبات أخذ القياسات",
      "topic": "أهمية مطابقة القياسات",
      "content": ["ملاحظة ومقارنة نموذجين للسروال (مطابق / غير مطابق)"],
      "duration_min": 5,
      "teacher_activity": "تعرض الأستاذة على المتربصات نموذجين لسروالين: الأول مطابق تماماً لقياسات الزبونة، والثاني غير مطابق (ضيق أو واسع بشكل ملحوظ).",
      "trainee_activity": "تلاحظ المتربصات النموذجين، وتقارن بينهما وتحاول تحديد سبب عدم المطابقة في النموذج الثاني.",
      "assessment": "أسئلة شفهية"
    },
    {
      "stage": "الزعزعة",
      "links": "",
      "topic": "طرح الإشكالية",
      "content": ["صياغة الإشكالية: تتبع وتحويل نمط السروال قياس 40"],
      "duration_min": 5,
      "teacher_activity": "تطرح الأستاذة الإشكالية: كيف يمكن تتبع (تخطيط) نمط سروال نسائي قياس 40 وتحويله إلى نموذج جاهز للقص بالاعتماد على جدول القياسات الصحيح وأدوات الرسم؟",
      "trainee_activity": "تناقش المتربصات الإشكالية فيما بينهن وتبدين اقتراحات أولية حول طريقة الانطلاق في العمل.",
      "assessment": "وضعية مشكلة"
    },
    {
      "stage": "الزعزعة",
      "links": "",
      "topic": "عنوان الدرس وهدفه",
      "content": ["الإعلان عن عنوان الدرس وهدفه"],
      "duration_min": 5,
      "teacher_activity": "تعلن الأستاذة عن عنوان الدرس والهدف منه: التحكم في تتبع وتحويل النمط الأساسي للسروال النسائي قياس 40 وفق جدول القياسات وأسلوب التتبع الصحيح.",
      "trainee_activity": "تدون المتربصات عنوان الدرس وهدفه في كراساتهن.",
      "assessment": ""
    },
    {
      "stage": "الإدماج",
      "links": "وضعية إدماجية شاملة",
      "topic": "تجميع كل عناصر الدرس",
      "content": ["تتبع نمط كامل للسروال (واجهة + خلفية) وفق جدول القياسات", "تطبيق تحويل السروال الكلاسيكي المستقيم"],
      "duration_min": 30,
      "teacher_activity": "تقترح الأستاذة وضعية إدماجية: انطلاقاً من جدول قياسات معطى لقياس 40، تقوم كل متربصة بتتبع نمط كامل للسروال (واجهة وخلفية) وتطبيق التحويل المدروس (السروال الكلاسيكي المستقيم) بصفة مستقلة.",
      "trainee_activity": "تنجز المتربصات الوضعية الإدماجية معتمدات على جميع المكتسبات السابقة في الحصة.",
      "assessment": "وضعية إدماجية"
    },
    {
      "stage": "الإدماج",
      "links": "",
      "topic": "العمل المستقل",
      "content": ["إنجاز مستقل لنمط السروال الكامل مع التحويل"],
      "duration_min": 10,
      "teacher_activity": "تتجول الأستاذة بين طاولات العمل لمتابعة سير الإنجاز وتقديم التوجيهات الفردية دون التدخل المباشر في العمل.",
      "trainee_activity": "تنجز المتربصات العمل بشكل مستقل وتطلب التوضيح من الأستاذة عند الضرورة فقط.",
      "assessment": "ملاحظة وتوجيه فردي"
    },
    {
      "stage": "الإدماج",
      "links": "",
      "topic": "عرض الإنتاجات ومناقشتها",
      "content": ["عرض الأنماط المنجزة", "شرح خطوات التحويل المنفذ"],
      "duration_min": 10,
      "teacher_activity": "تطلب الأستاذة من بعض المتربصات عرض إنجازاتهن أمام الزميلات وشرح خطوات التحويل المطبق على النمط.",
      "trainee_activity": "تعرض المتربصات أعمالهن وتجبن عن أسئلة الزميلات والأستاذة المتعلقة بمنهجية العمل.",
      "assessment": "عرض ومناقشة"
    },
    {
      "stage": "الإدماج",
      "links": "وثيقة شبكة التقييم",
      "topic": "شبكة معايير التقييم التكويني",
      "content": ["دقة استغلال جدول القياسات", "احترام منهجية التتبع", "صحة التحويل", "نظافة ودقة الإنجاز"],
      "duration_min": 10,
      "teacher_activity": "تقدم الأستاذة شبكة تقييم تشمل: دقة استغلال جدول القياسات، احترام منهجية التتبع، صحة التحويل، نظافة ودقة الإنجاز.",
      "trainee_activity": "تقيم المتربصات أعمالهن ذاتياً وفق الشبكة، ثم تقوم الأستاذة بالتقييم النهائي وتسجيل الملاحظات.",
      "assessment": "تقييم بشبكة معايير"
    },
    {
      "stage": "النقل",
      "links": "",
      "topic": "المعالجة البيداغوجية للأخطاء",
      "content": ["معالجة الأخطاء الشائعة في التتبع والتحويل", "توضيحات تكميلية"],
      "duration_min": 5,
      "teacher_activity": "تصحح الأستاذة بشكل جماعي الأخطاء الشائعة الملاحظة لدى المتربصات (أخطاء في القراءة على جدول القياسات، عدم دقة الخطوط، أخطاء في التحويل) وتقدم التوضيحات التكميلية اللازمة.",
      "trainee_activity": "تدون المتربصات الملاحظات والتصحيحات في كراساتهن استعداداً للتطبيقات اللاحقة.",
      "assessment": "تصحيح جماعي ومعالجة"
    },
    {
      "stage": "النقل",
      "links": "تمديد الدرس القادم: تتبع وتحويل بنطال البيجاما والسروال القصير",
      "topic": "النقل والامتداد نحو التحويلات الأخرى",
      "content": ["تعميم منهجية التتبع على نماذج وقياسات أخرى", "واجب منزلي: تتبع نمط بنطال البيجاما من النمط الأساسي"],
      "duration_min": 5,
      "teacher_activity": "تطرح الأستاذة سؤالاً حول كيفية تكييف نفس المنهجية لتتبع نموذج آخر من السراويل (بنطال البيجاما أو السروال القصير) أو قياسات أخرى (42 - 44)، وتكلف المتربصات بإنجاز عمل منزلي يتمثل في تتبع نمط بنطال البيجاما اعتماداً على نفس النمط الأساسي.",
      "trainee_activity": "تجيب المتربصات عن السؤال موضحات أن نفس خطوات التتبع تطبق مع تغيير القياسات أو طريقة التحويل، وتدون الواجب المنزلي وتحضر أدواتها للحصة القادمة.",
      "assessment": "أسئلة استثمارية وواجب منزلي"
    }
  ]
}

END FILE

=================================================================
FILE: templates/samples/MQ2_module.json
=================================================================
{
  "template_id": "module_behavior",
  "DOC_TITLE": "مخطط المقياس (سلوك)",
  "MODULE_CODE_TITLE": "MQ2 - تخطيط وتحويل السراويل",
  "MODULE_HOURS": "93",
  "TARGET_COMPETENCE": "في نهاية هذا المقياس، يجب أن يكون المتدرب قادراً على تتبع نماذج البنطلونات المختلفة وتحويلها",
  "CHK_PRO": "x",
  "CHK_COMP": "",
  "NEXT_COMPETENCIES": "MQ6 - MQ5",
  "PREVIOUS_COMPETENCIES": "MC7-MC4-MC3-MC1",
  "START_DATE": "..../..../....",
  "END_DATE": "",
  "ASSESSMENT_TYPE": "",
  "SIGN_LINE_1": "منصة دروسي",
  "SIGN_LINE_2": "الأستاذ حمزة شعيب",
  "exam_hours": 3,
  "rows": [
    {
      "objective": "المقدمة",
      "duration_h": 2,
      "content": ["تقديم المقياس وأهدافه وشروط التقييم ومعايير الأداء العامة"],
      "activity": "عرض تقديمي وحوار مع المتدربين",
      "assessment": "ملاحظة الأستاذ ومناقشة جماعية"
    },
    {
      "objective": "القياس الصحيح",
      "duration_h": 3,
      "content": ["أخذ القياسات الجسدية الخاصة بالبنطلون: الخصر، الورك، طول الساق، طول الفخذ"],
      "activity": "عرض توضيحي ثم تطبيق عملي على زميل",
      "assessment": "ملاحظة وتصحيح فردي"
    },
    {
      "objective": "الاستخدام الدقيق للجداول",
      "duration_h": 3,
      "content": ["قراءة وتفسير جداول القياس ومطابقة القياسات الفردية مع الجدول النموذجي"],
      "activity": "تمارين تطبيقية فردية على جداول القياس",
      "assessment": "تصحيح جماعي للتمارين"
    },
    {
      "objective": "الوصف الصحيح للنموذج",
      "duration_h": 5,
      "content": ["قراءة أنماط البنطلون: الرموز والخطوط، تحديد الأجزاء (مقدمة، خلفية، حزام)"],
      "activity": "شرح نظري مع عرض نماذج ورقية",
      "assessment": "أسئلة شفوية"
    },
    {
      "objective": "التطبيق الدقيق لنظرية التتبع - بنطال البيجاما",
      "duration_h": 6,
      "content": ["تتبع المقدمة والخلفية لبنطال البيجاما، رسم الحزام البسيط"],
      "activity": "تطبيق عملي فردي بمساعدة الأستاذ",
      "assessment": "تصحيح فردي للرسم"
    },
    {
      "objective": "إنجاز نموذج بنطال البيجاما",
      "duration_h": 6,
      "content": ["تطوير نمط بنطال البيجاما، تحديد الأجزاء وخط الاستقامة والاتجاه"],
      "activity": "عمل فردي على طاولة الرسم",
      "assessment": "شبكة تقييم للنموذج المنجز"
    },
    {
      "objective": "تتبع وتحويل السراويل القصيرة (الشورت)",
      "duration_h": 6,
      "content": ["تتبع المقدمة والخلفية للسراويل القصيرة وتحويل الطول والفتحات"],
      "activity": "تطبيق عملي موجه",
      "assessment": "ملاحظة الأداء أثناء العمل"
    },
    {
      "objective": "إنجاز نموذج السراويل القصيرة",
      "duration_h": 6,
      "content": ["تطوير نمط السراويل القصيرة، تحديد الرافعات ومعالم التحنج"],
      "activity": "عمل فردي ثم تصحيح جماعي",
      "assessment": "شبكة تقييم"
    },
    {
      "objective": "تتبع السروال الكلاسيكي - الجزء الأمامي",
      "duration_h": 6,
      "content": ["تتبع المقدمة (الجزء الأمامي) للسروال الكلاسيكي وبناء الجيوب"],
      "activity": "شرح نظري ثم تطبيق عملي",
      "assessment": "تصحيح فردي"
    },
    {
      "objective": "تتبع السروال الكلاسيكي - الجزء الخلفي",
      "duration_h": 6,
      "content": ["تتبع الخلفية للسروال الكلاسيكي وبناء السهام (البنسات) الخلفية"],
      "activity": "تطبيق عملي فردي",
      "assessment": "ملاحظة وتصحيح"
    },
    {
      "objective": "تتبع وتركيب الحزام للسروال الكلاسيكي",
      "duration_h": 5,
      "content": ["تتبع الحزام البسيط مع مراعاة القياسات الفردية"],
      "activity": "عمل فردي بمساعدة الأستاذ",
      "assessment": "شبكة تقييم"
    },
    {
      "objective": "إنجاز نموذج السروال الكلاسيكي الكامل",
      "duration_h": 6,
      "content": ["تطوير النموذج الكامل للسروال الكلاسيكي، تحديد الأجزاء وخطوط الاستقامة"],
      "activity": "عمل فردي على طاولة الرسم",
      "assessment": "شبكة تقييم للنموذج"
    },
    {
      "objective": "اختيار نموذج بنطلون شخصي",
      "duration_h": 3,
      "content": ["دراسة نموذج بنطلون من اختيار المتدرب وتحليل خصائصه"],
      "activity": "بحث وعرض فردي قصير",
      "assessment": "عرض ومناقشة"
    },
    {
      "objective": "تتبع نموذج البنطلون المختار - الجزء الأول",
      "duration_h": 6,
      "content": ["تتبع المقدمة والخلفية للنموذج المختار"],
      "activity": "تطبيق عملي فردي موجه",
      "assessment": "ملاحظة الأداء"
    },
    {
      "objective": "تتبع نموذج البنطلون المختار - الجزء الثاني",
      "duration_h": 5,
      "content": ["تتبع التفاصيل الإضافية للنموذج المختار: الجيوب، السهام، الفتحات"],
      "activity": "عمل فردي",
      "assessment": "تصحيح فردي"
    },
    {
      "objective": "تحويل وتعديل النموذج المختار",
      "duration_h": 3,
      "content": ["تحويل النموذج المختار حسب القياسات الفردية والتطبيق الدقيق لنظرية التتبع"],
      "activity": "عمل فردي بمساعدة الأستاذ",
      "assessment": "شبكة تقييم"
    },
    {
      "objective": "تطوير أنماط النموذج - أسلوب التطوير",
      "duration_h": 3,
      "content": ["التطبيق الصحيح لأسلوب تطوير النمط وتحديد الأجزاء"],
      "activity": "شرح نظري وتطبيق عملي",
      "assessment": "أسئلة شفوية وتصحيح"
    },
    {
      "objective": "الخط المستقيم والاتجاه",
      "duration_h": 2,
      "content": ["تحديد خط الاستقامة والاتجاه على الأنماط المختلفة"],
      "activity": "تطبيق عملي على النماذج المنجزة",
      "assessment": "ملاحظة"
    },
    {
      "objective": "الرافعات ومعالم التحنج",
      "duration_h": 2,
      "content": ["وضع الرافعات ومعالم التحنج على الأنماط"],
      "activity": "تطبيق عملي فردي",
      "assessment": "تصحيح جماعي"
    },
    {
      "objective": "مراجعة شاملة للأنماط المنجزة",
      "duration_h": 2,
      "content": ["مراجعة جميع الأنماط المنجزة (بيجاما، شورت، كلاسيكي، شخصي) وتصحيح الأخطاء"],
      "activity": "ورشة عمل جماعية",
      "assessment": "شبكة تقييم شاملة"
    },
    {
      "objective": "تحسين الدقة والنظافة في التتبع",
      "duration_h": 2,
      "content": ["الدقة في التتبع والتنظيم في العمل"],
      "activity": "تمارين تطبيقية إضافية",
      "assessment": "ملاحظة فردية"
    },
    {
      "objective": "",
      "duration_h": 2,
      "content": ["تجميع جميع المهارات المكتسبة في إنجاز نموذج بنطلون كامل من القياس إلى النمط النهائي"],
      "activity": "إنجاز عمل متكامل (تتبع وتحويل نموذج بنطلون كامل)",
      "assessment": "تقييم التكويني أثناء النشاط",
      "clarity": "missing_objective"
    },
    {
      "objective": "النشاط الشامل",
      "duration_h": 3,
      "content": ["إنجاز نمط بنطلون كامل (تتبع وتحويل) حسب المعايير المحددة"],
      "activity": "امتحان فردي عملي",
      "assessment": "تقييم نهائي حسب معايير الأداء المحددة",
      "bold": true
    },
    {
      "objective": "امتحان المجازاة",
      "duration_h": 3,
      "content": ["إنجاز نمط بنطلون كامل (تتبع وتحويل) حسب المعايير المحددة"],
      "activity": "امتحان فردي عملي",
      "assessment": "تقييم نهائي حسب معايير الأداء المحددة",
      "bold": true
    }
  ]
}

END FILE

=================================================================
FILE: templates/validate.mjs
=================================================================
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

END FILE

=================================================================
END OF BUNDLE
=================================================================
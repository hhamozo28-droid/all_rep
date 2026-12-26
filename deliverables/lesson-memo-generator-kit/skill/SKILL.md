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

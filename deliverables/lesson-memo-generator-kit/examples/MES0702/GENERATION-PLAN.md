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

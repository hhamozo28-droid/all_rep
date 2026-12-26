# خطة ترحيل قاعدة البيانات — «قاعدتان معاً ثم تبديل الرابط»

> الهدف: نقل قاعدة بيانات منصة دروسي من مشروع Neon الحالي إلى مشروع/مزود جديد، مع الاحتفاظ بالقاعدة القديمة كنسخة احتياطية حتى التحقق الكامل.
>
> تُنفَّذ بعد **1 جانفي 2027** (تجدد الحصة المجانية) أو بعد **ترقية Neon** إن قررت ذلك.

---

## 0) المبادئ

1. **لا حذف قبل التحقق**: القاعدة القديمة تبقى سليمة أسبوعين على الأقل بعد التبديل.
2. **لا تبديل بلا اختبار**: نختبر القاعدة الجديدة على نشر معاينة (Preview) قبل الإنتاج.
3. **نسخة احتياطية محلية** من الدامب تُحفظ في مكانين.
4. **الرجوع سريع**: إعادة المتغير القديم وإعادة النشر في أقل من 5 دقائق.
5. التطبيق يستعمل `DATABASE_URL` واحدة؛ «قاعدتان معاً» تعني وجودهما على الخادم مع توجيه بيئات مختلفة (Production/Preview) إليهما، لا أن التطبيق يقرأ من الاثنتين في آن واحد.

## 1) الوضع الحالي (مرجع)

| العنصر | القيمة |
|---|---|
| القاعدة المصدر | Neon — مشروع `billowing-smoke-29720201` (`neon-sky-flame`) |
| الفرع | `main` — `br-damp-dream-bbzkukea` |
| نقطة النهاية | `ep-morning-fire-bb8d8hp5` (مجمع) |
| الإصدار | Postgres 18 |
| الحجم المنطقي | ~38 ميغابايت |
| الحجم مستعمل/الحد | نقل الشبكة 5.5 غيغا / 5 — متجاوز (يعود 1 جانفي 2027) |
| التكامل | Vercel Marketplace — `icfg_kpLz8HyDfq4290NiY7uD8c3x` |
| التطبيق | Vercel — فريق `hamozo28` — مشروع `all_rep` |
| رابط الاتصال | في `D:\dordoc\.env.local` ومتغيرات Vercel |

> تنبيه: لا تحذف تكامل Neon من Vercel؛ حذفه يحذف قواعد البيانات المتصلة (اثنتان).

## 2) قرارات قبل التنفيذ

- [ ] الوجهة: **مشروع Neon جديد** (نفس المحرك، أسهل ترحيل) أم مزود آخر (Supabase/Gcore/...)؟
- [ ] المنطقة: نفس منطقة المصدر (`AWS US East 1`) لتقليل زمن الاستجابة.
- [ ] الإصدار: Postgres 18 لتفادي فروق الاستعادة.
- [ ] هل نبقي الخطة المجانية بعد الترحيل أم نرقّي؟
- [ ] من يملك حساب الوجهة ومفتاح API الخاص به؟

## 3) التحضير (يمكن تنفيذه الآن)

### 3.1 أدوات Postgres المحمولة
```powershell
# نزّل حزمة Windows x64 binaries من:
# https://www.enterprisedb.com/download-postgresql-binaries
# فك الضغط إلى:
# C:\Users\mizou\AppData\Local\Temp\opencode\pgsql
# ثم:
& "C:\Users\mizou\AppData\Local\Temp\opencode\pgsql\bin\pg_dump.exe" --version
& "C:\Users\mizou\AppData\Local\Temp\opencode\pgsql\bin\pg_restore.exe" --version
```
يجب أن يكون إصدار الأدوات مساوياً أو أعلى من إصدار الخادم (18).

### 3.2 حفظ رابط الاتصال الحالي بأمان
```powershell
# من .env.local (لا يُطبع في السجلات)
$line = Get-Content D:\dordoc\.env.local | Where-Object { $_ -match '^DATABASE_URL=' }
$line | Out-File -Encoding utf8 "$env:TEMP\db-source-url.txt"
```

### 3.3 جرد القاعدة الحالي (بعد عودة الاتصال)
```sql
select count(*) from specialties;
select count(*) from people;
select count(*) from meta;
select extname from pg_extension order by 1;
select tablename from pg_tables where schemaname='public' order by 1;
```
سجّل النتائج كخط أساس للمقارنة.

### 3.4 جهوزية الوجهة
- إنشاء مشروع Neon الجديد (أو حساب المزود).
- ضبط سقف الحوسبة على **0.25 CU**.
- استخراج رابط الاتصال (Connection string) وحفظه باسم `NEW_DATABASE_URL`.
- تفعيل أي امتدادات يحتاجها المخطط (`pgcrypto`, `uuid-ossp`…) إن لزم.

## 4) التنفيذ (يوم التبديل)

### المرحلة أ — التحقق من المصدر
```powershell
$env:DATABASE_URL = (Get-Content "$env:TEMP\db-source-url.txt") -replace '^DATABASE_URL=', ''
& "$TOOLS\bin\psql.exe" $env:DATABASE_URL -c "select version(), current_database();"
```

### المرحلة ب — النسخة الاحتياطية الكاملة
```powershell
$stamp = Get-Date -Format 'yyyy-MM-dd-HHmm'
& "$TOOLS\bin\pg_dump.exe" $env:DATABASE_URL `
  --format=custom --no-owner --no-privileges `
  --file "D:\dordoc\backups\dourssi-$stamp.dump" --verbose
```
- احفظ الملف في مكانين (نسخة ثانية على قرص خارجي أو Archive).
- تحقق من الحجم والسلامة:
```powershell
& "$TOOLS\bin\pg_restore.exe" --list "D:\dordoc\backups\dourssi-$stamp.dump" | Select-Object -First 20
```

### المرحلة ج — الوجهة
- أنشئ قاعدة/فرعاً فارغاً.
- احفظ `NEW_DATABASE_URL` في `$env:TEMP\db-target-url.txt`.

### المرحلة د — الاستعادة
```powershell
$env:NEW_DATABASE_URL = (Get-Content "$env:TEMP\db-target-url.txt")
& "$TOOLS\bin\pg_restore.exe" --dbname $env:NEW_DATABASE_URL `
  --no-owner --no-privileges --verbose "D:\dordoc\backups\dourssi-$stamp.dump"
```

### المرحلة هـ — التحقق من التطابق
```sql
select count(*) from specialties;
select count(*) from people;
select count(*) from meta;
select extname from pg_extension order by 1;
```
- قارن كل عدد بخط الأساس.
- تحقق من التسلسلات (sequences) لتفادي تضارب المعرفات.
```sql
select sequencename, last_value from pg_sequences;
```

### المرحلة و — اختبار التطبيق على الهدف (بدون مساس بالإنتاج)
1. ضع `NEW_DATABASE_URL` في `.env.local` المحلي.
2. شغّل التطبيق محلياً واختبر: صفحة الدخول، تسجيل الدخول، الكتالوج، صفحة تخصص، تنزيل ملف، لوحة الإدارة.
3. أو على Vercel: حدّث متغير بيئة **Preview** فقط وانشر معاينة واختبر.
- أي خطأ هنا يعني التوقف والرجوع، والإنتاج لم يتأثر.

### المرحلة ز — التبديل
```powershell
# عرض المتغيرات
npx vercel env ls production

# استبدال قيمة الإنتاج (احفظ القديمة أولاً!)
npx vercel env rm DATABASE_URL production
Get-Content "$env:TEMP\db-target-url.txt" | npx vercel env add DATABASE_URL production
```
كرّر لبيئة `preview` و`development` عند الحاجة، ثم أعد النشر:
```powershell
npx vercel deploy --prod --non-interactive
```

### المرحلة ح — التحقق النهائي
- [ ] `https://allrep-theta.vercel.app/login` تظهر (الصفحة تقرأ `meta` من القاعدة).
- [ ] تسجيل الدخول بحساب حقيقي.
- [ ] الكتالوج يعرض التخصصات بأعدادها.
- [ ] صفحة تخصص + تحميل ملف واحد على الأقل.
- [ ] لوحة الإدارة.
- [ ] إنشاء مستخدم تجريبي أو تعديل بسيط ثم التأكد من ثباته.

### المرحلة ط — الرجوع عند الفشل
1. أعد `DATABASE_URL` القديمة إلى Vercel:
```powershell
npx vercel env rm DATABASE_URL production
Get-Content "$env:TEMP\db-source-url.txt" | ForEach-Object { $_ -replace '^DATABASE_URL=', '' } | npx vercel env add DATABASE_URL production
```
2. أعد النشر.
3. لا تحذف شيئاً من القاعدة الجديدة قبل تحليل سبب الفشل.

## 5) التنظيف والإغلاق

- [ ] بعد 7–14 يوماً من العمل المستقر: احذف القاعدة القديمة (أو أرشفها).
- [ ] أعد خطة Neon إلى Free إن كانت ترقية مؤقتة (الرجوع يعيد ضبط الحصة).
- [ ] احذف ملفات الروابط المؤقتة `db-source-url.txt` و`db-target-url.txt`.
- [ ] وثّق الرابط الجديد في مكان الفريق الآمن.

## 6) منع التكرار

- سقف الحوسبة **0.25 CU** (بدل 2).
- تقليل نقل البيانات من Neon (السبب الفعلي للتوقف الأخير — 5.5 غيغا):
  - تقليص استجابات API (عدم إرسال `other_links` الكاملة في قائمة الكتالوج).
  - تقليل استطلاعات الواجهة (30 ثانية → 5 دقائق مثلاً) أو تفعيلها عند التركيز فقط.
  - مراجعة الصفحات التي تعيد تحميل الكتالوج كل مرة.
- مراقبة شهرية: `neon-usage.cjs` أو لوحة Neon.
- نسخة احتياطية أسبوعية: `pg_dump` آلية إلى قرص خارجي.

## 7) جدول المخاطر والاحتياطات

| الخطر | الاحتمال | الوقاية/العلاج |
|---|---|---|
| امتداد غير متوفر في الهدف | متوسط | فحص `pg_extension` قبل الاستعادة وتثبيته |
| فروق إصدار Postgres | منخفض | اختيار 18 في الوجهة |
| نسيان متغير بيئة | متوسط | قائمة تحقق لكل البيئات (production/preview/development) |
| تسلسلات غير متزامنة | متوسط | مقارنة `pg_sequences` وتعديلها |
| جلسات المستخدمين | منخفض | يفقد المستخدمون الجلسة عند التبديل، يعيدون الدخول |
| حد الحصة يتكرر | مرتفع | تقليل النقل وسقف CU والمراقبة |
| فقدان نسخة الدامب | منخفض | نسختان على وسيطين |

## 8) الملحق: قائمة تحقق مختصرة

```
[ ] أدوات Postgres 18 محمولة جاهزة
[ ] رابط المصدر محفوظ بأمان
[ ] خط أساس الأعداد والامتدادات مسجل
[ ] مشروع الوجهة جاهز (0.25 CU)
[ ] دامب كامل + نسخة ثانية
[ ] استعادة ناجحة
[ ] الأعداد والامتدادات والتسلسلات مطابقة
[ ] اختبار محلي/Preview كامل
[ ] تبديل متغيرات Vercel
[ ] نشر إنتاجي
[ ] اختبار حي (دخول/كتالوج/تنزيل/إدارة)
[ ] مراقبة 7–14 يوماً
[ ] حذف القديم + إغلاق الترقية المؤقتة
```

# النشر على Render

المنصة جاهزة للنشر على Render عبر Blueprint (`render.yaml`) الموجود في جذر المستودع.

## الخطوات
1. افتح https://dashboard.render.com/ وسجّل الدخول.
2. **New + → Blueprint** واختر مستودع GitHub: `hhamozo28-droid/all_rep`، الفرع `main`.
3. سيكتشف Render ملف `render.yaml` ويطلب تعبئة المتغيرات ذات `sync: false`.
4. بعد اكتمال النشر، ستحصل على رابط مثل `https://dordoc.onrender.com`.
5. تحقق من `/api/health` → يجب أن يعيد `{"ok":true}`.

## المتغيرات المطلوبة يدوياً
| المتغير | ملاحظة |
|---|---|
| `DATABASE_URL` | نفس رابط Neon المستخدم في Vercel (قاعدة البيانات مشتركة) |
| `ADMIN_PASSWORD` | كلمة مرور لوحة الإدارة |

## متغيرات مولّدة تلقائياً
`SESSION_SECRET` و`ADMIN_SECRET` يولّدهما Render تلقائياً عبر `generateValue`.

## متغيرات اختيارية
`GITHUB_TOKEN` (لرفع الأدلة/الملفات)، `LESSONS_PUBLIC_BASE` (لربط مسارات الدروس)، وإعدادات `SMTP_*` للبريد.

> لا تضع أي قيمة سرية داخل `render.yaml` أو أي ملف في المستودع.

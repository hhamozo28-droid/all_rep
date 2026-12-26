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

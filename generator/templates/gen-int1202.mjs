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
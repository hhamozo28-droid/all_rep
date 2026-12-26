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

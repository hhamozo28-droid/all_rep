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

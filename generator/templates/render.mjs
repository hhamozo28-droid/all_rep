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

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

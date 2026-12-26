#!/usr/bin/env node
/** توليد PDF لمخططات المقاييس والدروس باستعمال قوالبها الأصلية. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { PROJECT_ROOT } = require("./lib/env.cjs");

const SETS = [
  {
    dir: "module_plans_json",
    out: "out/modules",
    template: "module_behavior/template.html",
  },
  {
    dir: "lesson_plans_json",
    out: "out/lessons",
    template: "lesson_behavior/template.html",
  },
];

function main() {
  const workdir = process.argv[2];
  if (!workdir) {
    console.error("usage: node render-plans.cjs <workdir>");
    process.exit(2);
  }
  const root = path.resolve(workdir);
  const renderer = path.join(PROJECT_ROOT, "generator", "templates", "render.mjs");

  for (const set of SETS) {
    const jsonDir = path.join(root, set.dir);
    const outDir = path.join(root, set.out);
    const template = path.join(PROJECT_ROOT, "generator", "templates", set.template);
    if (!fs.existsSync(jsonDir)) {
      console.log("skip (missing)", jsonDir);
      continue;
    }
    fs.mkdirSync(outDir, { recursive: true });
    const files = fs.readdirSync(jsonDir).filter((f) => f.endsWith(".json")).sort();
    for (const file of files) {
      const dataPath = path.join(jsonDir, file);
      const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
      const out = path.join(outDir, `${data.OUT_NAME}.pdf`);
      process.stdout.write(execFileSync(process.execPath, [renderer, template, dataPath, out], { encoding: "utf8", timeout: 180000 }));
    }
    console.log(`rendered ${files.length} -> ${outDir}`);
  }
}

main();

#!/usr/bin/env node
/**
 * إنشاء specialty جديد في منصة all_rep وربط ملفات «المذكرات» به.
 * الاستعمال:
 *   node create-specialty.cjs --code AGR0701 --name "زراعة الخضر" \
 *     --links work/AGR0701/links.json --units 12 --track app [--dir D:/AGR0701_Memos]
 *
 * ملف links.json: مصفوفة من { name, folder, url }.
 */
const fs = require("fs");
const path = require("path");
const { env, PROJECT_ROOT } = require("./lib/env.cjs");

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const i = list.indexOf(flag);
    return i >= 0 ? list[i + 1] : fallback;
  };
  return {
    code: value("--code"),
    name: value("--name"),
    linksFile: value("--links"),
    dir: value("--dir"),
    units: Number(value("--units", "0")),
    track: value("--track", "app"),
  };
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.name || !args.linksFile) {
    console.error("usage: node create-specialty.cjs --code CODE --name NAME --links LINKS.json [--units N] [--track app] [--dir DIR]");
    process.exit(2);
  }

  const links = JSON.parse(fs.readFileSync(path.resolve(args.linksFile), "utf8"));
  if (!Array.isArray(links) || links.length === 0) throw new Error("links.json must be a non-empty array");

  let total = 0;
  if (args.dir) {
    const dir = path.resolve(args.dir);
    for (const link of links) {
      const local = path.join(dir, link.name.replace(/_مذكرة\.(pdf|docx)$/i, ".$1"));
      if (fs.existsSync(local)) total += fs.statSync(local).size;
    }
  }

  const pgPath = require.resolve("pg", { paths: [PROJECT_ROOT] });
  const { Client } = require(pgPath);
  const c = new Client({ connectionString: env().DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    const exists = await c.query(
      "select id from specialties where split_part(upper(code),' ',1) = upper($1)",
      [args.code],
    );
    if (exists.rows.length) {
      console.log("specialty already exists:", exists.rows[0].id);
      return;
    }
    const max = await c.query("select max(idx)::int as m from specialties");
    const lessons = links.length;
    const contentType = `${args.units} وحدة / ${lessons} درسًا`;
    const r = await c.query(
      `insert into specialties
        (idx, code, name, content_type, modules, lessons, files_count, size_mb, links, other_links, track, version)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       returning id, code`,
      [
        max.rows[0].m + 1,
        `${args.code} ${args.name}`,
        "مخططات + مذكرات",
        contentType,
        args.units,
        lessons,
        lessons,
        (total / 1000000).toFixed(2),
        JSON.stringify([]),
        JSON.stringify(links),
        args.track,
        1,
      ],
    );
    console.log("created:", r.rows[0], "| links:", links.length, "| size_mb:", (total / 1000000).toFixed(2));
  } finally {
    await c.end();
  }
}

main().catch((e) => { console.error("create failed:", e.message); process.exit(1); });

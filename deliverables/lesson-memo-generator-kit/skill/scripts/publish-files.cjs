#!/usr/bin/env node
/**
 * رفع مجموعة ملفات إلى مجلد محدد في عنصر الأرشيف وتحديث روابط التخصص.
 * الاستعمال:
 *   node publish-files.cjs --code AGR0701 --item agr0701 \
 *     --dir D:/AGR0701_Memos --folder "المذكرات" \
 *     --from ".pdf" --to "_مذكرة.pdf"
 *
 *   node publish-files.cjs --code AGR0701 --item agr0701 \
 *     --dir work/AGR0701/out/modules --folder "مخططات المقاييس" \
 *     --from "_plan_module.pdf" --to "_مخطط_المقياس.pdf"
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { env, PROJECT_ROOT } = require("./lib/env.cjs");

const CURL = process.platform === "win32" ? "curl.exe" : "curl";

function sleep(ms) {
  const buffer = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(buffer), 0, 0, ms);
}

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const i = list.indexOf(flag);
    return i >= 0 ? list[i + 1] : fallback;
  };
  return {
    code: value("--code"),
    item: value("--item"),
    dir: value("--dir"),
    folder: value("--folder", "المذكرات"),
    from: value("--from", ".pdf"),
    to: value("--to", "_مذكرة.pdf"),
    noDb: list.includes("--no-db"),
  };
}

function encodeKey(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

function curl(args, timeout = 360000) {
  return execFileSync(CURL, args, { encoding: "utf8", timeout }).trim();
}

function upload(key, local, credentials) {
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    const status = curl([
      "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
      "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
      "-H", "x-archive-auto-make-bucket: 1",
      "-H", "x-archive-queue-derive: 0",
      "-H", `x-archive-meta-title: ${key.split("/")[0]} lessons`,
      "-H", "x-archive-meta-mediatype: texts",
      "-H", "x-archive-meta-collection: opensource",
      "-H", "Content-Type: application/pdf",
      "--upload-file", local,
      "-w", "%{http_code}",
      "-o", os.platform() === "win32" ? "NUL" : "/dev/null",
      `https://s3.us.archive.org/${encodeKey(key)}`,
    ]);
    if (!["429", "503"].includes(status)) return status;
    if (attempt < 12) {
      const delay = 30000 + attempt * 5000;
      console.log(`  throttled (${attempt}/12), retrying in ${delay / 1000}s`);
      sleep(delay);
    }
  }
  return "503";
}

function listItem(item, credentials) {
  const xml = curl([
    "-sS", "-L", "--location-trusted", "--max-time", "180",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    `https://s3.us.archive.org/${encodeURIComponent(item)}?list`,
  ]);
  const out = new Map();
  for (const m of xml.matchAll(/<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g)) {
    out.set(m[1], Number(m[2]));
  }
  return out;
}

async function updateLinks(code, folder, entries) {
  const { Client } = require(require.resolve("pg", { paths: [PROJECT_ROOT] }));
  const c = new Client({ connectionString: env().DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    const r = await c.query(
      "select id, other_links from specialties where split_part(upper(code),' ',1) = upper($1)",
      [code],
    );
    if (!r.rows.length) {
      console.log("DB: specialty not found, skipped");
      return;
    }
    const row = r.rows[0];
    const links = Array.isArray(row.other_links) ? [...row.other_links] : [];
    let changed = false;
    for (const entry of entries) {
      const i = links.findIndex((l) => l.folder === folder && l.name === entry.name);
      if (i >= 0) {
        if (links[i].url !== entry.url) { links[i] = entry; changed = true; }
      } else {
        let at = -1;
        for (let j = links.length - 1; j >= 0; j -= 1) {
          if (links[j].folder === folder) { at = j + 1; break; }
        }
        links.splice(at >= 0 ? at : links.length, 0, entry);
        changed = true;
      }
    }
    if (changed) {
      await c.query("update specialties set other_links=$1::jsonb where id=$2", [JSON.stringify(links), row.id]);
    }
    console.log(`DB: ${folder} -> ${entries.length} link(s), changed=${changed}`);
  } finally {
    await c.end();
  }
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.item || !args.dir) {
    console.error("usage: node publish-files.cjs --code CODE --item ITEM --dir DIR --folder FOLDER [--from .pdf --to _مذكرة.pdf]");
    process.exit(2);
  }
  const dir = path.resolve(args.dir);
  const files = fs.readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(args.from.toLowerCase()))
    .sort();
  if (!files.length) throw new Error("no files to publish in " + dir);

  const credentials = { key: env().ARCHIVE_ACCESS_KEY_ID, secret: env().ARCHIVE_SECRET_ACCESS_KEY };
  if (!credentials.key || !credentials.secret) throw new Error("archive credentials missing");

  const entries = [];
  console.log(`publishing ${files.length} file(s) -> ${args.item}/${args.folder}`);
  for (const file of files) {
    const remoteName = file.slice(0, -args.from.length) + args.to;
    const key = `${args.item}/${args.folder}/${remoteName}`;
    const local = path.join(dir, file);
    const status = upload(key, local, credentials);
    console.log(`  ${status === "200" ? "OK  " : "FAIL"} ${file} -> ${remoteName}`);
    entries.push({
      name: remoteName,
      folder: args.folder,
      url: `https://archive.org/download/${args.item}/${encodeKey(`${args.folder}/${remoteName}`)}`,
      key: `${args.folder}/${remoteName}`,
      size: fs.statSync(local).size,
      local,
    });
  }

  let listing = listItem(args.item, credentials);
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    const missing = entries.filter((e) => listing.get(e.key) !== e.size);
    if (!missing.length) break;
    if (attempt === 8) {
      console.log("MISSING after retries:", missing.map((e) => e.name).join(", "));
      throw new Error("archive verification failed");
    }
    console.log(`  waiting for archive (${attempt}/8), missing=${missing.length}`);
    sleep(30000);
    listing = listItem(args.item, credentials);
  }
  console.log("  S3 verification: OK");

  const sample = entries[0];
  const localMd5 = crypto.createHash("md5").update(fs.readFileSync(sample.local)).digest("hex");
  const tmp = path.join(os.tmpdir(), `publish-check-${process.pid}.pdf`);
  curl(["-sS", "-L", "--max-time", "180", "-H", "Cache-Control: no-cache", "-o", tmp, `${sample.url}?cb=${Date.now()}`]);
  const remoteMd5 = crypto.createHash("md5").update(fs.readFileSync(tmp)).digest("hex");
  fs.rmSync(tmp, { force: true });
  console.log(`  sample md5: ${localMd5 === remoteMd5 ? "OK" : "STALE-CDN"}`);

  if (!args.noDb) {
    await updateLinks(args.code, args.folder, entries.map(({ name, folder, url }) => ({ name, folder, url })));
  }
  console.log(`DONE: ${entries.length} file(s)`);
}

main().catch((e) => { console.error("publish-files failed:", e.message); process.exit(1); });

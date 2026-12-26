#!/usr/bin/env node
/**
 * نشر مذكرات درس في مجلد «المذكرات» على منصة all_rep.
 *
 * 1) يرفع الملفات إلى Internet Archive S3.
 * 2) يتحقق من الحجم في قائمة S3.
 * 3) يضيف/يحدّث روابط other_links في قاعدة البيانات.
 *
 * الاستعمال:
 *   node publish.cjs --code HRT04Q --item hrt04q --dir work/HRT04Q/out
 * خيارات: --folder "المذكرات" | --dry-run | --prune | --no-db
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { env } = require("./lib/env.cjs");

const CURL = process.platform === "win32" ? "curl.exe" : "curl";

function parseArgs() {
  const list = process.argv.slice(2);
  const value = (flag, fallback = null) => {
    const index = list.indexOf(flag);
    return index >= 0 ? list[index + 1] : fallback;
  };
  return {
    code: value("--code"),
    item: value("--item"),
    dir: value("--dir"),
    folder: value("--folder", "المذكرات"),
    dryRun: list.includes("--dry-run"),
    prune: list.includes("--prune"),
    noDb: list.includes("--no-db"),
  };
}

function encodeKey(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

function curl(args, timeout = 360000) {
  return execFileSync(CURL, args, { encoding: "utf8", timeout }).trim();
}

function upload(remoteKey, localPath, credentials) {
  const url = `https://s3.us.archive.org/${encodeURIComponent(remoteKey.split("/")[0])}/${encodeKey(
    remoteKey.split("/").slice(1).join("/"),
  )}`;
  return curl([
    "-sS", "-L", "--location-trusted", "-X", "PUT", "--max-time", "300",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    "-H", "x-archive-auto-make-bucket: 1",
    "-H", "x-archive-queue-derive: 0",
    "-H", `x-archive-meta-title: ${remoteKey.split("/")[0]} lessons`,
    "-H", "x-archive-meta-mediatype: texts",
    "-H", "x-archive-meta-collection: opensource",
    "-H", "Content-Type: application/pdf",
    "--upload-file", localPath,
    "-w", "%{http_code}", "-o", os.platform() === "win32" ? "NUL" : "/dev/null",
    url,
  ]);
}

function listItem(item, credentials) {
  const xml = curl([
    "-sS", "-L", "--location-trusted", "--max-time", "180",
    "-H", `authorization: LOW ${credentials.key}:${credentials.secret}`,
    `https://s3.us.archive.org/${encodeURIComponent(item)}?list`,
  ]);
  const out = new Map();
  const regex = /<Key>([^<]*)<\/Key>[\s\S]*?<Size>(\d+)<\/Size>/g;
  let match;
  while ((match = regex.exec(xml))) out.set(match[1], Number(match[2]));
  return out;
}

function downloadMd5(url) {
  const tmp = path.join(os.tmpdir(), `lesson-check-${process.pid}.pdf`);
  try {
    curl(["-sS", "-L", "--max-time", "180", "-H", "Cache-Control: no-cache", "-o", tmp, url]);
    return crypto.createHash("md5").update(fs.readFileSync(tmp)).digest("hex");
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

async function updateDatabase(code, folder, entries, prune) {
  const pgPath = require.resolve("pg", { paths: [path.resolve(__dirname, "..", "..", "..", "..")] });
  const { Client } = require(pgPath);
  const connectionString = env().DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured");

  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const result = await client.query(
      "select id, other_links from specialties where split_part(upper(code), ' ', 1) = upper($1)",
      [code],
    );
    if (result.rows.length === 0) {
      console.log(`DB: no specialty with prefix ${code}; links not updated`);
      return;
    }

    const row = result.rows[0];
    const links = Array.isArray(row.other_links) ? [...row.other_links] : [];
    const names = new Set(entries.map((entry) => entry.name));

    if (prune) {
      const pattern = new RegExp(`^${code}_.*_مذكرة\\.pdf$`, "i");
      for (let i = links.length - 1; i >= 0; i -= 1) {
        const link = links[i];
        if (link.folder === folder && pattern.test(link.name) && !names.has(link.name)) {
          links.splice(i, 1);
        }
      }
    }

    for (const entry of entries) {
      const index = links.findIndex(
        (link) => link.folder === folder && link.name === entry.name,
      );
      if (index >= 0) {
        links[index] = { ...links[index], url: entry.url };
        continue;
      }
      let insertAt = -1;
      for (let i = links.length - 1; i >= 0; i -= 1) {
        if (links[i].folder === folder) {
          insertAt = i + 1;
          break;
        }
      }
      links.splice(insertAt >= 0 ? insertAt : links.length, 0, entry);
    }

    if (JSON.stringify(links) === JSON.stringify(row.other_links)) {
      console.log("DB: links already up to date");
      return;
    }

    await client.query("update specialties set other_links = $1::jsonb where id = $2", [
      JSON.stringify(links),
      row.id,
    ]);
    console.log(`DB: updated ${entries.length} memo link(s) for ${code}`);
  } finally {
    await client.end();
  }
}

async function main() {
  const args = parseArgs();
  if (!args.code || !args.item || !args.dir) {
    console.error("usage: node publish.cjs --code HRT04Q --item hrt04q --dir <outdir> [--folder المذكرات]");
    process.exit(2);
  }

  const dir = path.resolve(args.dir);
  if (!fs.existsSync(dir)) throw new Error("missing dir: " + dir);

  const pattern = new RegExp(`^${args.code}_(.+)_(L\\d+)\\.pdf$`, "i");
  const files = fs
    .readdirSync(dir)
    .filter((file) => pattern.test(file))
    .map((file) => {
      const match = file.match(pattern);
      return { file, unit: match[1], lesson: match[2] };
    })
    .sort((a, b) => `${a.unit}${a.lesson}`.localeCompare(`${b.unit}${b.lesson}`));

  if (files.length === 0) throw new Error(`no PDFs matching ${args.code}_<UNIT>_<LESSON>.pdf in ${dir}`);

  const credentials = {
    key: env().ARCHIVE_ACCESS_KEY_ID,
    secret: env().ARCHIVE_SECRET_ACCESS_KEY,
  };
  if (!credentials.key || !credentials.secret) {
    throw new Error("ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY are not configured");
  }

  console.log(`publishing ${files.length} memo(s) to ${args.item}/${args.folder}`);
  if (args.dryRun) {
    for (const entry of files) {
      console.log(`  DRY ${entry.file} -> ${args.code}_${entry.unit}_${entry.lesson}_مذكرة.pdf`);
    }
    return;
  }

  const uploaded = [];
  for (const entry of files) {
    const remoteName = `${args.code}_${entry.unit}_${entry.lesson}_مذكرة.pdf`;
    const remoteKey = `${args.item}/${args.folder}/${remoteName}`;
    const localPath = path.join(dir, entry.file);
    const status = upload(remoteKey, localPath, credentials);
    const size = fs.statSync(localPath).size;
    console.log(`  ${status === "200" ? "OK  " : "FAIL"} ${entry.file} -> ${remoteName} (${size} bytes)`);
    if (status === "200") {
      uploaded.push({
        name: remoteName,
        folder: args.folder,
        url: `https://archive.org/download/${args.item}/${encodeKey(`${args.folder}/${remoteName}`)}`,
        localPath,
        remoteKey: `${args.folder}/${remoteName}`,
        size,
      });
    }
  }

  if (uploaded.length !== files.length) {
    throw new Error(`${files.length - uploaded.length} upload(s) failed`);
  }

  console.log("verifying S3 sizes...");
  const listing = listItem(args.item, credentials);
  let mismatched = 0;
  for (const entry of uploaded) {
    const stored = listing.get(entry.remoteKey);
    const ok = stored === entry.size;
    if (!ok) mismatched += 1;
    console.log(`  ${ok ? "OK  " : "FAIL"} ${entry.remoteKey} stored=${stored ?? "-"} local=${entry.size}`);
  }
  if (mismatched) throw new Error(`${mismatched} size mismatch(es)`);

  const sample = uploaded[0];
  const localMd5 = crypto.createHash("md5").update(fs.readFileSync(sample.localPath)).digest("hex");
  const remoteMd5 = downloadMd5(`${sample.url}?cb=${Date.now()}`);
  console.log(`  sample download md5: local=${localMd5} remote=${remoteMd5} ${localMd5 === remoteMd5 ? "OK" : "STALE-CDN"}`);

  if (!args.noDb) {
    await updateDatabase(
      args.code,
      args.folder,
      uploaded.map(({ name, folder, url }) => ({ name, folder, url })),
      args.prune,
    );
  }

  console.log(`DONE: ${uploaded.length} memo(s) published to ${args.item}/${args.folder}`);
}

main().catch((error) => {
  console.error("publish failed:", error.message);
  process.exit(1);
});

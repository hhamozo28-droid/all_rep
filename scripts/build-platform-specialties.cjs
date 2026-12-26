#!/usr/bin/env node
/**
 * Build a platform-readiness manifest for the Archive.org slug specialties.
 *
 * Reads:
 *  - deliverables/archive-slug-map.json
 *  - deliverables/archive-drive-index.json
 *  - lessons-links-backup-2026-12-04T15-19-22-656Z.json (existing platform snapshot)
 *  - skills/lesson-memo-generator/work/<CODE>/links.json and out/ (fallback)
 *  - backgrounds-prompts.json + public/backgrounds/ (+ wide/)
 *
 * Writes:
 *  - deliverables/platform-specialties-manifest.json
 *  - deliverables/platform-preview-ART0714.json (when the preview specialty is ready)
 *
 * Expected (not yet uploaded) Archive URLs are generated with the same naming
 * convention used by archive-batch-publish.cjs / links.json. They become live
 * only after the batch upload is verified.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

const slugMap = readJson("deliverables/archive-slug-map.json");
const driveFolderIds = readJson("deliverables/drive-folder-ids.json");
const index = readJson("deliverables/archive-drive-index.json");
const legacyBackup = readJson("lessons-links-backup-2026-12-04T15-19-22-656Z.json");
const prompts = readJson("backgrounds-prompts.json");
const promptByCode = new Map(
  (Array.isArray(prompts) ? prompts : []).map((entry) => [entry.code, entry.prompt]),
);
const legacyCodes = new Set(legacyBackup.specialties.map((s) => s.code));
const indexByCode = new Map(index.specialties.map((s) => [s.code, s]));
const slugCodes = new Set(Object.keys(slugMap.items || slugMap));

const FOLDERS = {
  memo: "المذكرات",
  module: "مخططات المقاييس",
  lesson: "مخططات الدروس",
};
const SUFFIX = {
  memo: "_مذكرة.pdf",
  module: "_مخطط_المقياس.pdf",
  lesson: "_مخطط_الدرس.pdf",
};

const PREVIEW_CODE = "ART0714";

function listPdf(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.toLowerCase().endsWith(".pdf"))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

function unitOf(fileName, code) {
  const prefix = `${code}_`;
  if (!fileName.startsWith(prefix)) return "";
  const rest = fileName.slice(prefix.length);
  const unit = rest.split("_")[0];
  return unit || "";
}

function archiveName(kind, localName, code) {
  if (kind === "memo") return localName.replace(/\.pdf$/i, SUFFIX.memo);
  if (kind === "module") {
    if (!/_plan_module\.pdf$/i.test(localName)) return null;
    return localName.replace(/_plan_module\.pdf$/i, SUFFIX.module);
  }
  if (kind === "lesson") {
    if (!/_plan_lesson\.pdf$/i.test(localName)) return null;
    return localName.replace(/_plan_lesson\.pdf$/i, SUFFIX.lesson);
  }
  return null;
}

function urlFor(slug, folder, name) {
  const base = "https://archive.org/download/";
  return `${base}${slug}/${encodeURIComponent(folder)}/${encodeURIComponent(name)}`;
}

function buildLinksFromOut(code, slug) {
  const outDir = path.join(ROOT, "skills", "lesson-memo-generator", "work", code, "out");
  const groups = {
    memo: listPdf(outDir),
    module: listPdf(path.join(outDir, "modules")),
    lesson: listPdf(path.join(outDir, "lessons")),
  };
  const out = [];
  const seenUnits = [];
  for (const kind of ["memo", "module", "lesson"]) {
    for (const file of groups[kind]) {
      const unit = unitOf(file, code);
      if (unit && !seenUnits.includes(unit)) seenUnits.push(unit);
    }
  }
  const planPath = path.join(ROOT, "skills", "lesson-memo-generator", "work", code, "plan.json");
  let planUnits = [];
  if (fs.existsSync(planPath)) {
    try {
      const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
      planUnits = (plan.units || []).map((u) => String(u.code || u.unit || "")).filter(Boolean);
    } catch {
      planUnits = [];
    }
  }
  const units = [...planUnits, ...seenUnits.filter((u) => !planUnits.includes(u))];
  for (const unit of units) {
    for (const kind of ["memo", "module", "lesson"]) {
      for (const file of groups[kind]) {
        if (unitOf(file, code) !== unit) continue;
        const name = archiveName(kind, file, code);
        if (!name) continue;
        out.push({ name, folder: FOLDERS[kind], url: urlFor(slug, FOLDERS[kind], name) });
      }
    }
  }
  return out;
}

function loadLinks(code, slug) {
  const linkPath = path.join(
    ROOT,
    "skills",
    "lesson-memo-generator",
    "work",
    code,
    "links.json",
  );
  if (fs.existsSync(linkPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(linkPath, "utf8"));
      if (
        Array.isArray(raw) &&
        raw.length > 0 &&
        raw.every(
          (l) =>
            l &&
            typeof l.name === "string" &&
            typeof l.folder === "string" &&
            typeof l.url === "string" &&
            l.url.startsWith(`https://archive.org/download/${slug}/`),
        )
      ) {
        return {
          source: "links.json",
          links: raw.map((l) => ({ name: l.name, folder: l.folder, url: l.url })),
        };
      }
      return { source: "generated-out", links: buildLinksFromOut(code, slug) };
    } catch {
      return { source: "generated-out", links: buildLinksFromOut(code, slug) };
    }
  }
  return { source: "generated-out", links: buildLinksFromOut(code, slug) };
}

function hasBackground(rel) {
  return exists(rel);
}

const slugOrder = index.specialties.map((s) => s.code).filter((c) => slugCodes.has(c));
const items = [];
let totalLinks = 0;
let totalSizeBytes = 0;

for (const code of slugOrder) {
  const info = slugMap.items[code];
  const slug = info.archiveItem;
  const idx = indexByCode.get(code);
  const counts = idx?.counts || {};
  const files = Array.isArray(idx?.files) ? idx.files : [];
  // Five work folders also contain program.pdf, which the index counted as a
  // memo; it is not a lesson file and must not be published to the platform.
  const contentFiles = files.filter(
    (f) => !(f.localFile === "program.pdf" || /(^|\/)program\.pdf$/i.test(f.localPath || "")),
  );
  const sizeBytes = contentFiles.reduce((sum, f) => sum + (Number(f.sizeBytes) || 0), 0);
  totalSizeBytes += sizeBytes;
  const { source: linksSource, links } = loadLinks(code, slug);
  totalLinks += links.length;
  const memosCount = links.filter((l) => l.folder === FOLDERS.memo).length;
  const modulePlansCount = links.filter((l) => l.folder === FOLDERS.module).length;
  const lessonPlansCount = links.filter((l) => l.folder === FOLDERS.lesson).length;

  const squareRel = `public/backgrounds/${code}.webp`;
  const wideRel = `public/backgrounds/wide/${code}.webp`;
  const square = hasBackground(squareRel);
  const wide = hasBackground(wideRel);
  const archiveComplete =
    contentFiles.length > 0 &&
    contentFiles.every((f) => f.archive && f.archive.verified && f.archive.url);
  const filesCount = links.length;
  const linksComplete = links.length > 0 && links.length === filesCount;
  const backgroundComplete = square && wide;
  const ready = archiveComplete && linksComplete && backgroundComplete;

  items.push({
    code,
    name: info.specialty,
    archiveItem: slug,
    driveFolderUrl: driveFolderIds[code]
      ? `https://drive.google.com/drive/folders/${driveFolderIds[code]}`
      : null,
    archiveTitle: info.title,
    alreadyInPlatform: legacyCodes.has(code),
    codeText: `${code} ${info.specialty}`,
    contentType: "مذكرات ومخططات",
    modules: modulePlansCount,
    lessons: memosCount,
    lessonPlans: lessonPlansCount,
    filesCount,
    sizeMb: Number((sizeBytes / 1048576).toFixed(2)),
    track: "pe",
    links: [],
    otherLinks: links,
    linksSource,
    linksComplete,
    archiveStatus: archiveComplete ? "verified" : "pending-upload",
    archiveVerifiedFiles: Number(counts.archiveVerified) || 0,
    driveVerifiedFiles: Number(counts.driveVerified) || 0,
    indexCountDifference: Number(counts.total || 0) - filesCount,
    background: {
      square,
      wide,
      prompt: promptByCode.get(code) || null,
    },
    ready,
  });
}

const generatedAt = new Date().toISOString();
const summary = {
  slugSpecialties: items.length,
  alreadyInPlatform: items.filter((x) => x.alreadyInPlatform).length,
  brandNew: items.filter((x) => !x.alreadyInPlatform).length,
  archiveVerifiedComplete: items.filter((x) => x.archiveStatus === "verified").length,
  withPlatformLinks: items.filter((x) => x.linksComplete).length,
  withBackgroundComplete: items.filter((x) => x.background.square && x.background.wide).length,
  readyForPlatform: items.filter((x) => x.ready).length,
  linksTotal: totalLinks,
  sizeMbTotal: Number((totalSizeBytes / 1048576).toFixed(2)),
  backgroundsMissing: items.filter((x) => !x.background.square || !x.background.wide).length,
};

const manifest = {
  generatedAt,
  note:
    "Platform-readiness manifest for Archive.org slug specialties. Expected URLs for pending items follow the same Archive naming convention and resolve after upload+verification. Only the preview specialty may be added before user approval.",
  baselinePlatformSnapshot: "lessons-links-backup-2026-12-04T15-19-22-656Z.json (56 legacy rows)",
  previewCode: PREVIEW_CODE,
  summary,
  items,
};
fs.writeFileSync(
  path.join(ROOT, "deliverables", "platform-specialties-manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
  "utf8",
);

const preview = items.find((x) => x.code === PREVIEW_CODE);
if (preview && preview.ready) {
  const previewRecord = {
    generatedAt,
    note:
      "Single new specialty prepared for user review before adding the remaining slug specialties to the platform.",
    platform: {
      code: preview.codeText,
      name: preview.name,
      contentType: preview.contentType,
      modules: preview.modules,
      lessons: preview.lessons,
      filesCount: preview.filesCount,
      sizeMb: preview.sizeMb,
      links: preview.links,
      otherLinks: preview.otherLinks,
      track: preview.track,
    },
    archiveItem: preview.archiveItem,
    archiveDetailsUrl: `https://archive.org/details/${preview.archiveItem}`,
    background: {
      square: `/backgrounds/${preview.code}.webp`,
      wide: `/backgrounds/wide/${preview.code}.webp`,
    },
  };
  fs.writeFileSync(
    path.join(ROOT, "deliverables", "platform-preview-ART0714.json"),
    JSON.stringify(previewRecord, null, 2) + "\n",
    "utf8",
  );
}

console.log(
  JSON.stringify(
    {
      generatedAt,
      summary,
      preview: preview
        ? {
            code: preview.code,
            ready: preview.ready,
            links: preview.otherLinks.length,
            linksSource: preview.linksSource,
            background: preview.background.square && preview.background.wide,
            archiveStatus: preview.archiveStatus,
          }
        : null,
    },
    null,
    2,
  ),
);

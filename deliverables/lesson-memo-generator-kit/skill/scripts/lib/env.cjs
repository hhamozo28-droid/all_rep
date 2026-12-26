const fs = require("fs");
const path = require("path");

/** Project root: <project>/skills/lesson-memo-generator/scripts/lib -> ../../../.. */
const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..");

function readEnv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (/^\s*#/.test(line) || !line.trim()) continue;
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

function env() {
  const file = path.join(PROJECT_ROOT, ".env.local");
  return { ...readEnv(file), ...process.env };
}

module.exports = { PROJECT_ROOT, env, readEnv };

const fs = require("fs");
const path = require("path");
const env = {};
for (const l of fs.readFileSync(path.join(__dirname, "..", ".env.local"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const OLD = process.argv[2];
(async () => {
  const tokRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.GOOGLE_DRIVE_CLIENT_ID,
      client_secret: env.GOOGLE_DRIVE_CLIENT_SECRET,
      refresh_token: env.GOOGLE_DRIVE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const tok = (await tokRes.json()).access_token;
  const q = `'${OLD}' in parents and trashed = false`;
  const r = await fetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=100`, {
    headers: { Authorization: `Bearer ${tok}` },
  });
  const j = await r.json();
  const files = j.files || [];
  console.log("remaining items:", files.length, JSON.stringify(files.map((f) => f.name)));
  if (files.length === 0) {
    const d = await fetch(`https://www.googleapis.com/drive/v3/files/${OLD}`, { method: "DELETE", headers: { Authorization: `Bearer ${tok}` } });
    console.log("delete empty folder:", d.status);
  }
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});

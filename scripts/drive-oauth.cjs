/**
 * One-time OAuth loopback flow for Google Drive (desktop client).
 * Starts a local server, prints the consent URL, exchanges the code,
 * and saves GOOGLE_DRIVE_REFRESH_TOKEN into .env.local.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env.local");
const PORT = 8788;
const REDIRECT = `http://127.0.0.1:${PORT}`;
const SCOPE = "https://www.googleapis.com/auth/drive";

function readEnv() {
  const map = {};
  if (fs.existsSync(ENV_PATH)) {
    for (const line of fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m) map[m[1]] = m[2];
    }
  }
  return map;
}

const env = readEnv();
const CLIENT_ID = env.GOOGLE_DRIVE_CLIENT_ID;
const CLIENT_SECRET = env.GOOGLE_DRIVE_CLIENT_SECRET;
if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("Missing GOOGLE_DRIVE_CLIENT_ID / GOOGLE_DRIVE_CLIENT_SECRET in .env.local");
  process.exit(1);
}

const authUrl =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT,
    response_type: "code",
    scope: SCOPE,
    access_type: "offline",
    prompt: "consent",
  }).toString();

fs.writeFileSync(path.join(__dirname, "..", "deliverables", ".oauth-url.txt"), authUrl, "utf8");
console.log("AUTH_URL_READY");

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const code = url.searchParams.get("code");
  const err = url.searchParams.get("error");
  if (err) {
    res.end("OAuth error: " + err);
    console.error("OAUTH_ERROR", err);
    server.close();
    process.exit(1);
  }
  if (!code) {
    res.end("Waiting for Google redirect...");
    return;
  }
  res.end("Authorization received. You can close this tab.");
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT,
        grant_type: "authorization_code",
      }),
    });
    const json = await tokenRes.json();
    if (!tokenRes.ok) {
      console.error("TOKEN_EXCHANGE_FAILED", tokenRes.status, JSON.stringify(json).slice(0, 300));
      server.close();
      process.exit(1);
    }
    if (!json.refresh_token) {
      console.error("NO_REFRESH_TOKEN (re-run with prompt=consent)");
      server.close();
      process.exit(1);
    }
    let content = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, "utf8") : "";
    if (/^GOOGLE_DRIVE_REFRESH_TOKEN=/m.test(content)) {
      content = content.replace(/^GOOGLE_DRIVE_REFRESH_TOKEN=.*$/m, `GOOGLE_DRIVE_REFRESH_TOKEN=${json.refresh_token}`);
    } else {
      content = content.replace(/\s*$/, "") + `\nGOOGLE_DRIVE_REFRESH_TOKEN=${json.refresh_token}\n`;
    }
    fs.writeFileSync(ENV_PATH, content, "utf8");
    console.log("REFRESH_TOKEN_SAVED");
    server.close();
    setTimeout(() => process.exit(0), 300);
  } catch (e) {
    console.error("FAILED", e.message);
    server.close();
    process.exit(1);
  }
});

server.listen(PORT, "127.0.0.1", () => console.log(`Listening on ${REDIRECT}`));
setTimeout(() => {
  console.error("TIMEOUT waiting for authorization");
  process.exit(1);
}, 10 * 60 * 1000);

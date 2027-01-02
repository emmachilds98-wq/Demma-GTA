// One quick look at the app, for checking a change without writing a new Playwright script (29 Dec 2026).
// Usage (repo root): node tools/look.js "#collect" [--ch 3] [--width 420] [--height 860] [--click "<css>"]... [--eval "<js>"]... [--wait 1500] [--shot out.png]
//   Serves the repo, seeds a save at the chapter given (welcome closed), opens the address, runs each --click (a JS click, so overlays never block it)
//   and --eval in order, prints each --eval result on one line, page errors last, and saves a phone-width picture when --shot is given.
//   --q "?vi=1" adds a query, e.g. to open the new design.
// Prints only what you asked for. Changes nothing in the repo.
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const root = process.env.SITE_ROOT || path.resolve(__dirname, ".."), A = process.argv.slice(2); /* SITE_ROOT: a built or private copy */
const one = (k, d) => { const i = A.indexOf(k); return i >= 0 ? A[i + 1] : d; };
const steps = []; A.forEach((a, i) => { if (a === "--click" || a === "--eval") steps.push([a, A[i + 1]]); });
const hash = A.find(a => a.startsWith("#")) || "#now", ch = +one("--ch", 3), W = +one("--width", 420), WAIT = +one("--wait", 1200), SHOT = one("--shot", "");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") u = "/index.html"; const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: +one("--height", 860) }, serviceWorkers: "block" }), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(c => { if (!sessionStorage.getItem("look")) { sessionStorage.setItem("look", 1); localStorage.setItem("leonida-guide", JSON.stringify({ done: {}, ch: c, fch: c, v2: 1 })); } }, ch);
  await p.goto(`http://localhost:${srv.address().port}/${one("--q", "")}${hash}`); await p.waitForTimeout(WAIT);
  await p.evaluate(() => { const w = document.querySelector("#welcome"); if (w && !w.hidden) { const x = w.querySelector("[data-wclose]"); if (x) x.click(); } }); await p.waitForTimeout(300);
  for (const [k, v] of steps) {
    if (k === "--click") { const ok = await p.evaluate(s => { const e = document.querySelector(s); if (e) e.click(); return !!e; }, v); if (!ok) console.log(`click: nothing matches ${v}`); await p.waitForTimeout(WAIT); }
    else { let r; try { r = await p.evaluate(v); } catch (e) { r = "eval error: " + e.message.split("\n")[0]; } console.log(typeof r === "string" ? r : JSON.stringify(r)); }
  }
  if (SHOT) await p.screenshot({ path: SHOT });
  console.log(errs.length ? "page errors: " + errs.join(" | ") : "no page errors"); await b.close(); srv.close();
});

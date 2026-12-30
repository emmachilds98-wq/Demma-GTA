// The saved copy (sw.js) against a server that behaves like Cloudflare Pages: /index.html redirects to /. Added 30 Dec 2026 after the private site stopped opening on Emma's phone.
// Checks: a first visit saves the app; reopening from the saved copy works; it opens offline; no saved page is a redirected one; and a phone holding a bad (redirected) page
// opens again by itself with its progress kept. Usage (repo root): node tools/check_sw.js   (about 30 s; exit 1 on any failure). Run it whenever sw.js, build.js or pages.yml changes.
const fs = require("fs"), path = require("path"), http = require("http"), { chromium } = require("playwright");
const root = path.resolve(__dirname, ".."), T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2" };
let ver = "v1", sw = null; const oldSw = process.argv[2]; // optional: an older sw.js to start the phone with (its bad copy is then made for real)
const srv = http.createServer((q, r) => { const u = new URL(q.url, "http://x"); let p = decodeURIComponent(u.pathname);
  if (p === "/index.html") { r.writeHead(308, { location: "/" + u.search }); return r.end(); }
  if (p === "/") p = "/index.html"; const h = { "content-type": T[path.extname(p)] || "application/octet-stream", "cache-control": "no-cache" };
  if (p === "/build.js") { r.writeHead(200, h); return r.end(`window.BUILD="${ver}";`); }
  if (p === "/version.json") { r.writeHead(200, h); return r.end(JSON.stringify({ v: ver })); }
  if (p === "/sw.js" && sw) { r.writeHead(200, h); return r.end(sw); }
  const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, h); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), c = await b.newContext({ viewport: { width: 393, height: 852 } }), fails = [], wait = ms => new Promise(r => setTimeout(r, ms));
  const t = (ok, n) => { console.log((ok ? "ok   " : "FAIL ") + n); if (!ok) fails.push(n); };
  const open = async (hash = "") => { const p = await c.newPage(); let ok = true; try { await p.goto(base + hash, { timeout: 15000 }); await p.waitForFunction(() => document.documentElement.classList.contains("up"), null, { timeout: 12000 }); } catch (e) { ok = false; } return [p, ok]; };
  const saved = async p => { for (let i = 0; i < 60; i++) { const v = await p.evaluate(async () => { const r = await (await caches.open("leonida-v2")).match("app-now"); return r ? await r.text() : ""; }).catch(() => ""); if (v.endsWith(ver)) return v; await wait(500); } return ""; };
  const flag = p => p.evaluate(async () => { const k = await (await (await caches.open("leonida-v2")).match("app-now")).text(); return (await (await caches.open(k)).match("index.html")).redirected; });
  if (oldSw) sw = fs.readFileSync(oldSw);
  let [p, ok] = await open(); t(ok, "first visit opens"); await p.evaluate(() => { st.done["m1-0"] = 1; st.swTest = "kept"; save(); });
  t(!!await saved(p), "the app is saved whole");
  if (!oldSw) { t(!await flag(p), "the saved page is not a redirected one"); await p.close(); [p, ok] = await open(); t(ok && await p.evaluate(() => !!navigator.serviceWorker.controller), "reopens from the saved copy"); }
  /* the 29 Dec worker saved both "./" and "index.html" into one slot, and whichever arrived last stayed: put the redirected one there, as on the phone */
  await p.evaluate(async () => { const k = await (await (await caches.open("leonida-v2")).match("app-now")).text(); await (await caches.open(k)).put("index.html", await fetch("index.html?fresh=1", { cache: "reload" })); });
  t(await flag(p), "(set up) a bad saved page is in place");
  await p.close();
  if (oldSw) { [p, ok] = await open(); t(!ok, "(old worker) reproduced: the app doesn't open"); await p.close(); sw = null; ver = "v2"; let n = 0; const p0 = await c.newPage(); t(await p0.goto(base + "?fresh=1").then(() => p0.waitForFunction(() => document.documentElement.classList.contains("up"), null, { timeout: 12000 })).then(() => p0.evaluate(() => !!st.done["m1-0"]), () => false), "(old worker) the ?fresh=1 address opens straight away, progress there"); await p0.close(); if (process.argv[3]) await wait(100); do { n++; [p, ok] = await open(); if (!ok) { await p.close(); await wait(3000); } } while (!ok && n < 6); t(ok, `recovers by itself once the fix is live (opened on try ${n})`); }
  else { [p, ok] = await open(); t(ok, "a phone holding a bad page still opens"); }
  t(await p.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")).swTest === "kept" && !!st.done["m1-0"]).catch(() => false), "progress kept");
  await saved(p); await wait(1500); await p.close(); await c.setOffline(true); [p, ok] = await open(); t(ok, "opens with no signal"); await c.setOffline(false);
  await b.close(); srv.close(); console.log(fails.length ? fails.length + " failed" : "saved copy: all fine"); process.exit(fails.length ? 1 : 0); });

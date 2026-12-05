// Accuracy checks: run before every /go-live (see docs/ACCURACY.md).
// Usage (repo root):  node tools/check_accuracy.js [--ch 2]
//   1. Data: duplicate ids, map pins (GMAN/GRAND) and pictures (addTo, stills.json)
//      pointing at items that don't exist, exact pins with no row in docs/pins-sources.json.
//   2. Chapter gating: opens the app at chapter N (default 2) on a fresh phone-sized page,
//      visits every main view and More page with the default filters, and flags any
//      later-chapter item name found in the visible text.
// Loads index.html (and the data/*.js files it loads) in headless Chromium with a small hook, like tools/coverage.js.
// Also checks data/*.js: each file loaded by index.html, cached by sw.js, and plain data that runs on its own.
// Changes nothing. Exit code 1 if anything is flagged, so a human looks before going live.
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const CH = (() => { const i = process.argv.indexOf("--ch"); return i > 0 ? +process.argv[i + 1] : 2; })();

let html = fs.readFileSync(path.join(root, "index.html"), "utf8").replace(/\r\n/g, "\n"); // Windows checkouts use CRLF
const hook = `window.__acc = () => ({
  items: [
    ...COL.map(c => ["COL", c[0], c[1], c[4]]),
    ...SECRETS.map(s => ["SECRETS", s[0], s[1], s[2]]),
    ...ENC.map(e => ["ENC", e[0], e[1], e[2]]),
    ...ALL.map(m => ["M", m.id, m.n, m.ch]),
    ...Object.keys(SIDE).flatMap(k => SIDE[k].map((s, i) => ["SIDE", "sq" + k + "-" + i, s[0], +k])),
    ...ACT.map(a => ["ACT", a[0], a[2], a[4]]), ...FENCE.map((f, i) => ["FENCE", "f" + (i + 1), "Fence: " + f[0], f[2]]),
    ...WDB.map(w => ["WDB", w[0], w[1], 0]), ...VDB.map(v => ["VDB", v[0], v[1], 0]),
    ...WUNQ.map(v => ["WUNQ", v[0], v[1], v[5]]),
    ...GOPS.map(g => ["GOPS", "go" + g[0], g[1], g[4]]),
    ...STY.map(s => ["STY", s[0], s[1], SHOP_CH[s[5]] || 0]), ...SHOPS.map(s => ["SHOPS", s[0], s[1], SHOP_CH[s[4]] || 0]),
    ...MODS.map(s => ["MODS", s[0], s[1], s[7] ? 1 : SHOP_CH[s[5]] || 0]), ...PNS.map(s => ["PNS", s[0], s[1], SHOP_CH[s[4]] || 0]),
    ...LOOKS.map(l => ["LOOKS", l.id, l.n, 0]), ...WIKI.map(w => ["WIKI", w[0], w[1], 0]),
  ],
  mapPins: mapItems().map(m => [m.id, m.n, m.ch]), gman: Object.keys(GMAN), gexact: Object.keys(GMAN).filter(k => GMAN[k].length === 2), grand: [...GRAND], pics: Object.keys(OFF), layers: typeof LAYERS === "undefined" ? {} : LAYERS,
});`;
const end = html.lastIndexOf("\n}\n", html.lastIndexOf("</script>"));
html = html.slice(0, end) + "\n" + hook + html.slice(end);

const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (u === "/" || u === "/index.html") { r.writeHead(200, { "content-type": "text/html" }); return r.end(html); }
  const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 420, height: 900 }, serviceWorkers: "block" });
  const errors = [];
  p.on("pageerror", e => errors.push(String(e)));
  p.on("console", m => { if (m.type() === "error" && !/404|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await p.addInitScript(ch => { if (!sessionStorage.getItem("acc")) { sessionStorage.setItem("acc", 1);
    localStorage.setItem("leonida-guide", JSON.stringify({ done: {}, ch, fch: ch, v2: 1 })); } }, CH);
  await p.goto(url);
  await p.waitForFunction(() => window.__acc, null, { timeout: 15000 });
  const d = await p.evaluate(() => window.__acc());
  const out = [];

  // 1. Data
  // data/*.js: every file is loaded by index.html, every loaded file exists, and sw.js caches each one
  const tags = [...fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="data\/([\w-]+)\.js"><\/script>/g)].map(m => m[1]);
  const files = fs.readdirSync(path.join(root, "data")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  const swm = /const DATA = \[([^\]]*)\]/.exec(fs.readFileSync(path.join(root, "sw.js"), "utf8"));
  const swList = swm ? [...swm[1].matchAll(/"([\w-]+)"/g)].map(m => m[1]) : [];
  files.filter(f => !tags.includes(f)).forEach(f => out.push(`data/${f}.js is not loaded by index.html (add a <script src> before the app script)`));
  tags.filter(f => !files.includes(f)).forEach(f => out.push(`index.html loads data/${f}.js, which doesn't exist`));
  tags.filter(f => !swList.includes(f)).forEach(f => out.push(`sw.js: data/${f}.js is missing from the DATA list (offline copy would lack it)`));
  // data files must stay plain data: run them in load order on their own, with no app code, as the browser does before the app
  const vm = require("vm"), ctx = vm.createContext({ atob: s => Buffer.from(s, "base64").toString("binary") });
  for (const f of tags.filter(t => files.includes(t))) { try { new vm.Script(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8"), { filename: f + ".js" }).runInContext(ctx); }
    catch (e) { out.push(`data/${f}.js doesn't run on its own (it must be plain data, loaded before the app): ${e.message}`); } }
  const seen = new Map();
  for (const [arr, id] of d.items) { if (!id) continue; const k = String(id);
    if (seen.has(k) && seen.get(k) !== arr + ":" + id) out.push(`duplicate id ${k} (${seen.get(k)} and ${arr})`);
    else if (seen.has(k)) out.push(`duplicate id ${k} in ${arr}`); else seen.set(k, arr + ":" + id); }
  const ids = new Set(d.items.map(x => String(x[1])));
  d.gman.filter(k => !ids.has(k)).forEach(k => out.push(`GMAN pin ${k}: no item with that id`));
  // map layers (LAYERS in data/map.js): each point keeps a position, an exact/dashed radius, a label and its provenance; linked items exist
  Object.entries(d.layers).forEach(([k, l]) => {
    if (!l.name || !(l.ch >= 0) || !l.src || !Array.isArray(l.pts) || !l.pts.length) out.push(`LAYERS ${k}: needs name, ch, src and points`);
    (l.items || []).filter(i => !ids.has(i)).forEach(i => out.push(`LAYERS ${k}: linked item ${i} doesn't exist`));
    l.pts.forEach((q, n) => { if (q.length !== 6 || !Number.isFinite(q[0]) || !Number.isFinite(q[1]) || !(q[2] >= 0) || !q[3] || !["landmark", "twosrc", "still", "overlay", "fanmap"].includes(q[5])) out.push(`LAYERS ${k} point ${n + 1}: needs [x, y, r, label, note, how]`);
      else if (q[2] === 0 && q[5] === "fanmap") out.push(`LAYERS ${k} point ${n + 1}: one fan map alone can't be exact (ACCURACY §4)`); });
  });
  d.grand.filter(k => !ids.has(k)).forEach(k => out.push(`GRAND area ${k}: no item with that id`));
  d.pics.filter(k => !/^(gal|wk):/.test(k) && !ids.has(k)).forEach(k => out.push(`pictures attached to ${k}: no item with that id (check it's a gallery or a row id)`));
  try {
    const sj = JSON.parse(fs.readFileSync(path.join(root, "tools/video-stills/stills.json"), "utf8"));
    const st = Array.isArray(sj) ? sj : sj.stills || [];
    [...new Set(st.map(s => s.item).filter(Boolean))].filter(k => !k.startsWith("gal:") && !ids.has(k))
      .forEach(k => out.push(`stills.json item ${k}: no item with that id`));
  } catch (e) { out.push("stills.json: could not read (" + e.message + ")"); }
  const pf = path.join(root, "docs/pins-sources.json");
  if (fs.existsSync(pf)) { const ps = JSON.parse(fs.readFileSync(pf, "utf8"));
    const miss = d.gexact.filter(k => !ps[k]); // dashed [x, y, r] pins are estimates and need no row
    if (miss.length) out.push(`${miss.length} exact pins have no row in docs/pins-sources.json (info): ${miss.join(" ")}`);
    Object.keys(ps).filter(k => !d.gman.includes(k)).forEach(k => out.push(`pins-sources.json row ${k}: no pin with that id (info)`)); }

  // 1b. Inventory: no item, pin or area may disappear without a migration (Emma, 5 Dec 17:49: "do not remove or merge items, pins, notes or user progress without documenting the reason and preserving old IDs").
  // tools/inventory.json holds the baseline ids; "moved" maps an old id to its new id (with the reason in "why"). Refresh with --save-inventory after a documented change.
  { const invf = path.join(root, "tools/inventory.json");
    const now = { items: [...new Set(d.items.map(x => x[0] + ":" + x[1]))].sort(), pins: [...d.gman].sort(), areas: [...d.grand].sort(), layerpts: Object.entries(d.layers).flatMap(([k, l]) => l.pts.map(q => k + ":" + q[3])).sort() };
    if (process.argv.includes("--save-inventory")) { const old = fs.existsSync(invf) ? JSON.parse(fs.readFileSync(invf, "utf8")) : {};
      fs.writeFileSync(invf, JSON.stringify({ note: "Baseline for check_accuracy.js. Don't delete ids from here by hand: add old->new to moved with a reason.", moved: old.moved || {}, why: old.why || {}, ...now }, null, 0).replace(/\],"/g, '],\n"') + "\n"); out.push("inventory saved (info)"); }
    else if (fs.existsSync(invf)) { const base = JSON.parse(fs.readFileSync(invf, "utf8")); const mv = base.moved || {};
      for (const k of ["items", "pins", "areas", "layerpts"]) { const have = new Set(now[k]);
        (base[k] || []).filter(id => !have.has(id) && !(mv[id] && have.has(mv[id]))).forEach(id => out.push(`inventory: ${k.slice(0, -1)} ${id} is gone (add it to "moved" in tools/inventory.json with a reason, or restore it)`)); } } }

  // 2. Chapter gating: map pins at the default filter, then visible text on every page
  d.mapPins.filter(m => m[2] > CH).forEach(m => out.push(`map: Ch ${m[2]} pin ${m[0]} "${m[1]}" shows at Ch ${CH}`));
  const later = d.items.filter(x => x[3] > CH && String(x[2]).length >= 8);
  const earlierNames = new Set(d.items.filter(x => !(x[3] > CH)).map(x => String(x[2]).toLowerCase()));
  const pages = ["landing", "now", "missions", "collect", "map", "home", "radio", "wiki", "secrets", "photos", "looks", "money", "play", "crime", "chal", "cheats", "avoid", "codes", "trophies", "tips", "look"];
  for (const pg of pages) {
    if (pg === "landing") await p.evaluate(() => { location.hash = "now"; document.querySelector("#brandBtn").click(); }); // the home screen (top bar)
    else await p.evaluate(h => { const w = document.querySelector("#welcome"); if (w && !w.hidden) w.querySelector("[data-wclose]").click(); location.hash = h; }, pg);
    await p.waitForTimeout(250);
    const txt = (await p.evaluate(() => document.body.innerText)).toLowerCase();
    for (const [arr, id, name, ch] of later) { const n = String(name).toLowerCase();
      if (earlierNames.has(n)) continue;
      const i = txt.indexOf(n); if (i < 0) continue;
      out.push(`#${pg}: Ch ${ch} ${arr} ${id} "${name}" is visible at Ch ${CH}: …${txt.slice(Math.max(0, i - 50), i + n.length + 30).replace(/\s+/g, " ")}…`); }
  }
  errors.forEach(e => out.push("console error: " + e));
  await b.close(); srv.close();
  const flagged = out.filter(x => !x.includes("(info)"));
  console.log(out.length ? out.join("\n") : "OK");
  console.log(`\n${d.items.length} items, ${d.gexact.length} exact pins, ${d.gman.length - d.gexact.length} dashed, ${d.grand.length} areas; ${flagged.length} problems at Ch ${CH}.`);
  process.exit(flagged.length ? 1 : 0);
});

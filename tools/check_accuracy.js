// Accuracy checks: run before every /go-live (see docs/ACCURACY.md).
// Usage (repo root):  node tools/check_accuracy.js [--ch 2]
//   1. Data: duplicate ids, map pins (GMAN/GRAND) and pictures (addTo, stills.json)
//      pointing at items that don't exist, exact pins with no row in docs/pins-sources.json.
//   2. Chapters: opens the app at chapter N (default 2) on a fresh phone-sized page. Default view: the map shows every
//      chapter with a "Ch N" badge on later pins, and any later-chapter name in the visible text must carry its "Ch N" label. Browsing: All on the
//      chapter bar shows Chapters 1-5 with labels, on the map too, and saved progress (ch, ticks, notes, pins) never changes.
// Loads index.html (and the data/*.js files it loads) in headless Chromium with a small hook, like tools/coverage.js.
// Also checks data/*.js: each file loaded by index.html, cached by sw.js, and plain data that runs on its own.
// Changes nothing. Exit code 1 if anything is flagged, so a human looks before going live.
const fs = require("fs"), path = require("path"), http = require("http"), vm = require("vm");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const CH = (() => { const i = process.argv.indexOf("--ch"); return i > 0 ? +process.argv[i + 1] : 2; })();

let html = fs.readFileSync(path.join(root, "index.html"), "utf8").replace(/\r\n/g, "\n"); // Windows checkouts use CRLF
// the app's own code (index.html plus the js/*.js it loads, in order), for checks that read the source
const APPSRC = [html, ...[...html.matchAll(/<script src="(js\/[\w-]+\.js)"><\/script>/g)].map(m => fs.readFileSync(path.join(root, m[1]), "utf8"))].join("\n");
const hook = `window.__acc = () => ({
  items: [
    ...COL.map(c => ["COL", c[0], c[1], c[4]]),
    ...SECRETS.map(s => ["SECRETS", s[0], s[1], s[2]]),
    ...ENC.map(e => ["ENC", e[0], e[1], e[2]]),
    ...ALL.map(m => ["M", m.id, m.n, m.ch]),
    ...Object.keys(SIDE).flatMap(k => SIDE[k].map((s, i) => ["SIDE", "sq" + k + "-" + i, s[0], (typeof WALK !== "undefined" && WALK["sq" + k + "-" + i] && WALK["sq" + k + "-" + i].ch) || +k])), /* a walkthrough's chapter wins (6 Dec 2026) */
    ...ACT.map(a => ["ACT", a[0], a[2], a[4]]), ...FENCE.map((f, i) => ["FENCE", "f" + (i + 1), "Fence: " + f[0], f[2]]),
    ...WDB.map(w => ["WDB", w[0], w[1], 0]), ...VDB.map(v => ["VDB", v[0], v[1], 0]),
    ...WUNQ.map(v => ["WUNQ", v[0], v[1], v[5]]),
    ...GOPS.map(g => ["GOPS", "go" + g[0], g[1], g[4]]),
    ...STY.map(s => ["STY", s[0], s[1], SHOP_CH[s[5]] || 0]), ...SHOPS.map(s => ["SHOPS", s[0], s[1], SHOP_CH[s[4]] || 0]),
    ...MODS.map(s => ["MODS", s[0], s[1], s[7] ? 1 : SHOP_CH[s[5]] || 0]), ...PNS.map(s => ["PNS", s[0], s[1], SHOP_CH[s[4]] || 0]),
    ...LOOKS.map(l => ["LOOKS", l.id, l.n, 0]), ...RADIO.map(r => ["RADIO", r[0], r[1], 0]), ...JEWEL.map(x => ["JEWEL", exId("jw", [x[2], x[3]]), x[2], 0]), ...["J", "L"].flatMap(w => [...GRILLZ.map(g => ["GRILLZ", exId("gz", [w, g[0], g[1]]), g[1], 0]), ...PIERCE.filter(x => x[0] === w).map(x => ["PIERCE", exId("pc", [w, x[2], x[3]]), x[2], 0])]), ...new Map([...(typeof CLOTHES !== "undefined" ? CLOTHES.flatMap(([b, rows]) => rows.map(r => ["CLOTHES", exId("ci", [b, r[0]]), r[0], 0])) : []), ...(typeof TATTOOS !== "undefined" ? TATTOOS.flatMap(([b, rows]) => rows.map(r => ["TATTOOS", exId("tt", [b, r[0]]), r[0], 0])) : [])].map(x => [x[1], x])).values(), ...WIKI.map(w => ["WIKI", w[0], w[1], 0]),
  ],
  vids: typeof VIDS2 === "undefined" ? [] : VIDS2.flatMap((v, i) => [...(/^[\\w-]{11}$/.test(v[0]) ? [] : ["bad YouTube id " + v[0]]), ...v[4].filter(id => !nameOf(id) || nameOf(id) === id).map(id => v[1] + " links to no such item: " + id), ...(VIDS2.findIndex(w => w[0] === v[0] && w[5] === v[5] && w[4][0] === v[4][0]) < i ? ["listed twice: " + v[1]] : [])]),
  /* REVIEW-3 #1: how many place, shop and mission names in card text become links, and shop-like names that match nothing (lane 2: fix the spelling or add the shop) */
  names: (() => { const ix = nameIx(), tx = [...COL.map(c => c[3]), ...ENC.flatMap(e => [e[4], e[5]]), ...SECRETS.flatMap(x => [x[3], ...(x[4] || [])]), ...ALL.flatMap(m => [m.o, m.tip, m.hs, m.get]), ...Object.values(SIDE).flatMap(l => l.map(x => x[1])),
      ...(typeof WALK === "undefined" ? [] : Object.values(WALK).flatMap(w => [w.start, w.need, w.fail, w.done, ...(w.parts || []).flatMap(p => (p[3] || []).map(x => x && x.t ? x.t : x))]))].filter(Boolean).map(String);
    let n = 0; const miss = new Set(), shopRe = /\\b((?:[A-Z][\\w'&.-]*\\s){1,4}(?:Salon|Barbers?|Hair|Clothing|Outfitters|Boutique|Apparel|Tattoos?|Ink|Customs|Auto\\s\\w+|Garage|Gun\\s\\w+|Supply|Firearms|Pawn|Diner|Mart|Market|Liquor|Motel))\\b/g;
    tx.forEach(t => { const m = t.match(ix.re); n += m ? m.length : 0; (t.match(shopRe) || []).forEach(x => { const y = x.trim(); if (![...ix.m.keys()].some(k => y.endsWith(k) || k.endsWith(y))) miss.add(y); }); });
    return {n, names:ix.m.size, miss:[...miss].sort()}; })(),
  /* map place and layer names are open-world labels (shown from Ch 1): text matching them isn't a later item's name (7 Dec 2026) */
  openNames: [...GPL.map(g => g[0]), ...TOWNS.map(t => t[0]), ...Object.values(typeof LAYERS === "undefined" ? {} : LAYERS).flatMap(l => [l.name, ...(l.ch > 1 ? [] : (l.pts || []).map(q => q[3]))])],
  /* walkthrough map links (8 Dec 2026): every startAt and step spot must resolve to coordinates, a GPL place name or an item with a map pin */
  /* linked records (2 Jan 2027, docs/RELATIONS.md): every RELS row names two records that exist and a known kind */
  rels: (() => { const P = new Set(ppl().map(p => p.id)), S = new Set([...COL, ...SECRETS, ...ENC, ...WDB, ...VDB, ...WUNQ, ...SHOPS, ...MODS, ...PNS, ...STY, ...ACT].map(x => x[0]).concat(Object.keys(SIDE).flatMap(k => SIDE[k].map((_, i) => "sq" + k + "-" + i)), ALL.map(m => m.id), GOPS.map(g => "go" + g[0]), mapAll("all").map(i => i.id), typeof WIKI !== "undefined" ? WIKI.map(w => w[0]) : [], [...P])), R = typeof RELS === "undefined" ? [] : RELS, seen = new Set(), out = [];
    /* wrong type for the kind, and doubled links (2 Jan 2027, plan Q1) */
    const spot = id => /^(n|o|ps|hs|ks|xs|p|e|r|a|go|f)\\d+$/.test(id) || WIKI.some(w => w[0] === id && w[2] === "l") || mapAll("all").some(i => i.id === id), item = id => /^(w|d|uv|g|v|c|s|m|p|o|n|a|e|r|go)\\w*\\d/.test(id), TO = {at:spot, gives:item, needs:item, with:id => P.has(id)};
    R.forEach(r => { const why = !Array.isArray(r) ? "not a row" : !S.has(r[0]) ? "unknown id " + r[0] : !S.has(r[2]) ? "unknown id " + r[2] : !["at", "in", "gives", "needs", "with", "near", "like"].includes(r[1]) ? "unknown kind" : r[0] === r[2] ? "links to itself" : TO[r[1]] && !TO[r[1]](r[2]) ? "wrong type of record for " + r[1] : r[1] === "with" && P.has(r[0]) ? "put the character second" : ""; if (why) { out.push(r + ": " + why); return; }
      const k = /near|like/.test(r[1]) ? [r[0], r[2]].sort().join() + r[1] : r.slice(0, 3).join(); if (seen.has(k)) out.push(r + ": listed twice"); seen.add(k); }); return out; })(),
  /* worked-out links lead back (plan A1): every one-way pair is a fault in js/rel.js */
  oneway: (() => { rlRun(0); const o = []; RLI.forEach((m, a) => m.forEach((_, b) => { if (!RLI.has(b) || !RLI.get(b).has(a)) o.push(a + " > " + b); })); return o; })(),
  wrefs: (() => { const ids = new Set(mapAll("all").map(i => i.id)), gp = new Set(GPL.map(g => g[0])), bad = [];
    const ok = a => Array.isArray(a) ? (typeof a[0] === "number" && typeof a[1] === "number") || (typeof a[0] === "string" && (gp.has(a[0]) || ids.has(a[0]))) : typeof a === "string" && (gp.has(a) || ids.has(a));
    [typeof WALK === "undefined" ? {} : WALK, typeof WALKM === "undefined" ? {} : WALKM].forEach(W => Object.keys(W).forEach(k => { const w = W[k];
      if (w.startAt && !ok(w.startAt)) bad.push(k + " startAt " + JSON.stringify(w.startAt));
      (w.parts || []).forEach(p => (p[3] || []).forEach(x => { if (x && typeof x === "object" && !Array.isArray(x)) { if (!x.t) bad.push(k + " guide step without text"); if (x.at && !ok(x.at)) bad.push(k + " step " + JSON.stringify(x.at)); if (x.pic && typeof OPI !== "undefined" && OPI[x.pic] === undefined && !require("fs").existsSync("img/o/" + x.pic + ".jpg")) bad.push(k + " step picture " + x.pic); } else if (Array.isArray(x)) { const l = Array.isArray(x[1]) ? x[1] : x.length > 2 ? x.slice(1) : x[1]; if (typeof l === "string" && /^q:[0-9]+$/.test(l)) { if (!(typeof QPINS !== "undefined" && QPINS[k] && QPINS[k].pts[+l.slice(2)])) bad.push(k + " step " + l); } else if (!ok(l)) bad.push(k + " step " + JSON.stringify(l)); } })); }));
    return bad; })(),
  mapPins: mapItems().map(m => [m.id, m.n, m.ch]), gman: Object.keys(GMAN), gexact: Object.keys(GMAN).filter(k => GMAN[k].length === 2), grand: [...GRAND], pics: Object.keys(OFF), lypt: Object.keys(LYPT), lyptPics: Object.values(LYPT).flatMap(o => o.p || []).map(x => x[0]).filter(k => k.startsWith("pp-") ? PPI[k.slice(3)] === undefined : OPI[k] === undefined), layers: typeof LAYERS === "undefined" ? {} : LAYERS, lateUnlabelled: mapItems().filter(i => i.ch > st.ch && !/data-ch=/.test(pinHtml(i))).map(i => [i.id, i.ch]),
});`;
// 29 Dec 2026: the app script is js/*.js now (top-level code sharing one global scope), so the hook runs as its own script after the last of them
const end = html.lastIndexOf("</body>");
html = html.slice(0, end) + "<script>\n" + hook + "\n</script>\n" + html.slice(end);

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
  // a consistent save at chapter CH: every main mission before it ticked (the app sets the chapter from the next unticked main mission)
  const mctx = require("vm").createContext({}); require("vm").runInContext(fs.readFileSync(path.join(root, "data/missions.js"), "utf8").replace(/\r\n/g, "\n") + ";this.M = M;", mctx);
  const done0 = {}; for (let k = 1; k < CH; k++) (mctx.M[k] || []).forEach((m, i) => { done0["m" + k + "-" + i] = 1; });
  await p.addInitScript(([ch, done]) => { if (!sessionStorage.getItem("acc")) { sessionStorage.setItem("acc", 1);
    localStorage.setItem("leonida-guide", JSON.stringify({ done, ch, fch: ch, v2: 1 })); } }, [CH, done0]);
  await p.goto(url);
  await p.waitForFunction(() => window.__acc, null, { timeout: 15000 });
  const d = await p.evaluate(() => window.__acc());
  const out = [];

  // 1. Data
  // data/*.js: every file is loaded by index.html, every loaded file exists, and sw.js caches each one
  // outfits (22 Dec 2026): every piece, colour, hairstyle and makeup look must exist, for that character
  { const c = {}; vm.createContext(c); vm.runInContext(["shops", "looks", "outfits"].map(f => fs.readFileSync(path.join(root, "data", f + ".js"), "utf8")).join("\n") + ";this.o = {CLOTHES, LOOKS_RAW, OUTFITS, OFONLINE, OFSETS, OFLOOK, STY};", c);
    const { CLOTHES, LOOKS_RAW, OUTFITS, OFONLINE, OFSETS, OFLOOK, STY } = c.o, seen = new Set(), PINNED = APPSRC.match(/var OFPIN = (\{.*?\});/), hasShop = b => STY.some(s => s[1] === b) || !!(PINNED && PINNED[1].includes(JSON.stringify(b) + ":"));
    OFSETS.forEach(([id, look, who, name, parts, b, price]) => { const bad = m => out.push(`whole outfits: ${id} (${name}): ${m}`); if (seen.has(id)) bad("duplicate id"); seen.add(id); if (!OFLOOK.some(x => x[0] === look)) bad("unknown look type " + look); if (!/^[JLB]$/.test(who)) bad("who " + who); if (!parts.length) bad("no parts"); if (!hasShop(b)) bad(`no shop for ${b}`); if (!/^\$[\d,]+$/.test(price)) bad("price " + price); });
    OFONLINE.forEach(o => { if (!o[8]) out.push(`outfits: ${o[0]}: no source named`); (o[9] || []).forEach(e => { if (e.length !== 5) out.push(`outfits: ${o[0]}: extra part ${e[0]} needs 5 fields`); else if (e[4] && !hasShop(e[4])) out.push(`outfits: ${o[0]}: no shop for ${e[4]}`); }); });
    [...OUTFITS, ...OFONLINE].forEach(([id, look, who, name, , ps, hair, mk]) => { const bad = m => out.push(`outfits: ${id} (${name}): ${m}`); if (seen.has(id)) bad("duplicate id"); seen.add(id); if (!OFLOOK.some(x => x[0] === look)) bad("unknown look type " + look);
      ps.forEach(([b, n, col]) => { const r = ((CLOTHES.find(g => g[0] === b) || [0, []])[1]).find(x => x[0] === n); if (!r) return bad(`no such piece: ${b}, ${n}`); if (r[4] && r[4] !== who) bad(`${n} isn't for ${who}`); if (!hasShop(b)) bad(`no shop for ${b}`);
        if (col && !r[3].split(/,\s*/).some(x => x.replace(/ \((Jason|Lucia)\)$/, "") === col)) bad(`${n} has no colour ${col}`); });
      [["h", hair], ["m", mk]].forEach(([k, n]) => { if (n && !LOOKS_RAW.some(x => x[0] === who + k && x[1] === n)) bad("no such look: " + n); }); }); }
  const tags = [...fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="data\/([\w-]+)\.js"><\/script>/g)].map(m => m[1]);
  const files = fs.readdirSync(path.join(root, "data")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  const swm = /const DATA = \[([^\]]*)\]/.exec(fs.readFileSync(path.join(root, "sw.js"), "utf8"));
  const swList = swm ? [...swm[1].matchAll(/"([\w-]+)"/g)].map(m => m[1]) : [];
  files.filter(f => !tags.includes(f)).forEach(f => out.push(`data/${f}.js is not loaded by index.html (add a <script src> before the app script)`));
  tags.filter(f => !files.includes(f)).forEach(f => out.push(`index.html loads data/${f}.js, which doesn't exist`));
  tags.filter(f => !swList.includes(f)).forEach(f => out.push(`sw.js: data/${f}.js is missing from the DATA list (offline copy would lack it)`));
  // data files must stay plain data: run them in load order on their own, with no app code, as the browser does before the app
  const ctx = vm.createContext({ atob: s => Buffer.from(s, "base64").toString("binary") });
  for (const f of tags.filter(t => files.includes(t))) { try { new vm.Script(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8"), { filename: f + ".js" }).runInContext(ctx); }
    catch (e) { out.push(`data/${f}.js doesn't run on its own (it must be plain data, loaded before the app): ${e.message}`); } }
  // missables (12 Dec 2026, data/missables.js): every MISS row names a real item (or has a name), a chapter 1-5, text and a known "when"
  { const r = vm.runInContext(`(() => { if (typeof MISS === "undefined") return ["MISS missing"]; const ids = new Set(); for (const k in M) M[k].forEach((m, i) => ids.add("m" + k + "-" + i)); for (const k in SIDE) SIDE[k].forEach((m, i) => ids.add("sq" + k + "-" + i));
      [SECRETS, ENC, ACT, WUNQ, COL, TROPHIES].forEach(a => a.forEach(x => ids.add(x[0])));
      return MISS.filter(x => !(x[0] ? ids.has(x[0]) : x[5]) || !(x[1] >= 1 && x[1] <= 5) || !x[2] || !["", "m", "t", "w"].includes(x[4] || "")).map(x => JSON.stringify(x).slice(0, 80)); })()`, ctx);
    r.forEach(x => out.push("data/missables.js: bad MISS row (unknown id, chapter, text or when): " + x)); }
  // private-site pictures (11 Dec 2026): the public repo's data/extra.js must stay the empty stub; the real one lives only in the private repo
  { const x = vm.runInContext("typeof EXTRA === 'undefined' ? null : EXTRA", ctx); if (!x || Object.keys(x.cap || {}).length || (x.add || []).length) out.push("data/extra.js must stay the EMPTY stub in this public repo (private pictures belong in Demma-GTA-pics only)"); }
  if (fs.existsSync(path.join(root, "op", "f")) || fs.readdirSync(path.join(root, "op", "t")).some(f => f.startsWith("px-"))) out.push("private px- pictures found in this public repo: remove them (they belong in Demma-GTA-pics only)");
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
    l.pts.forEach((q, n) => { if (q.length < 6 || q.length > 8 || (q.length >= 7 && q[6] !== "" && !ids.has(q[6])) || (q.length === 7 && q[6] === "") || (q.length === 8 && ![1, 2, 3, 4, 5].includes(q[7])) || !Number.isFinite(q[0]) || !Number.isFinite(q[1]) || !(q[2] >= 0) || !q[3] || !["landmark", "twosrc", "still", "overlay", "fanmap", "region"].includes(q[5])) out.push(`LAYERS ${k} point ${n + 1}: needs [x, y, r, label, note, how, item?, chapter?]`);
      else if (q[2] === 0 && q[5] === "fanmap") out.push(`LAYERS ${k} point ${n + 1}: one fan map alone can't be exact (ACCURACY §4)`); });
  });
  d.grand.filter(k => !ids.has(k)).forEach(k => out.push(`GRAND area ${k}: no item with that id`));
  /* pictures on a map spot: "ly:<layer>:<x>,<y>" (LYPT in data/map.js, or pics.json) must match a spot, and so must every LYPT key */
  const lyAt = k => { const m = /^(?:ly:)?(\w+):(-?\d+),(-?\d+)$/.exec(k); return !!m && !!d.layers[m[1]] && d.layers[m[1]].pts.some(q => q[0] === +m[2] && q[1] === +m[3]); };
  d.lypt.filter(k => !lyAt(k)).forEach(k => out.push(`LYPT ${k}: no map spot at that position`));
  d.lyptPics.forEach(k => out.push(`LYPT picture ${k}: no such picture`));
  d.pics.filter(k => !/^(gal|wk):/.test(k) && !(k.startsWith("ly:") && lyAt(k)) && !ids.has(k)).forEach(k => out.push(`pictures attached to ${k}: no item with that id (check it's a gallery or a row id)`));
  try {
    const sj = JSON.parse(fs.readFileSync(path.join(root, "tools/video-stills/stills.json"), "utf8"));
    const st = Array.isArray(sj) ? sj : sj.stills || [];
    [...new Set(st.map(s => s.item).filter(Boolean))].filter(k => !k.startsWith("gal:") && !ids.has(k))
      .forEach(k => out.push(`stills.json item ${k}: no item with that id`));
  } catch (e) { out.push("stills.json: could not read (" + e.message + ")"); }
  const pf = path.join(root, "docs/pins-sources.json");
  if (fs.existsSync(pf)) { const ps = JSON.parse(fs.readFileSync(pf, "utf8"));
    const miss = d.gexact.filter(k => !ps[k]); // dashed [x, y, r] pins are estimates and need no row
    if (miss.length) out.push(`${miss.length} exact pins have no row in docs/pins-sources.json: ${miss.join(" ")}`);
    // 12 Dec 2026 (Emma: 100% accuracy): every exact pin's row must name a real source point and a valid method
    d.gexact.filter(k => ps[k] && (!/^(landmark|twosrc|still|overlay|fanmap)$/.test(ps[k].how) || !ps[k].src)).forEach(k => out.push(`exact pin ${k}: its pins-sources.json row needs a source and how = landmark/twosrc/still/overlay/fanmap`));
    Object.keys(ps).filter(k => !d.gman.includes(k)).forEach(k => out.push(`pins-sources.json row ${k}: no pin with that id (info)`)); }

  // 1b. Inventory: no item, pin or area may disappear without a migration (Emma, 5 Dec 17:49: "do not remove or merge items, pins, notes or user progress without documenting the reason and preserving old IDs").
  // tools/inventory.json holds the baseline ids; "moved" maps an old id to its new id (with the reason in "why"). Refresh with --save-inventory after a documented change.
  { const invf = path.join(root, "tools/inventory.json");
    const now = { items: [...new Set(d.items.map(x => x[0] + ":" + x[1]))].sort(), pins: [...d.gman].sort(), areas: [...d.grand].sort(), layerpts: Object.entries(d.layers).flatMap(([k, l]) => l.pts.map(q => k + ":" + q[3])).sort() };
    if (process.argv.includes("--save-inventory")) { const old = fs.existsSync(invf) ? JSON.parse(fs.readFileSync(invf, "utf8")) : {};
      fs.writeFileSync(invf, JSON.stringify({ note: "Baseline for check_accuracy.js. Don't delete ids from here by hand: add old->new to moved with a reason.", moved: old.moved || {}, why: old.why || {}, ...now }, null, 0).replace(/\],"/g, '],\n"') + "\n"); out.push("inventory saved (info)"); }
    else if (fs.existsSync(invf)) { const base = JSON.parse(fs.readFileSync(invf, "utf8")); const mv = base.moved || {};
      for (const k of ["items", "pins", "areas", "layerpts"]) { const have = new Set(now[k]);
        const any = new Set(Object.values(now).flat()); (base[k] || []).filter(id => !have.has(id) && !(mv[id] && any.has(mv[id]))).forEach(id => out.push(`inventory: ${k.slice(0, -1)} ${id} is gone (add it to "moved" in tools/inventory.json with a reason, or restore it)`)); } } }

  // 2. Chapters (rule since 5 Dec 2026, 18:35 UTC): every chapter's content is reachable, but the DEFAULT view focuses on the
  //    player's chapter and stays spoiler-aware. (a) Default view (chapter bar on the current chapter): no later-chapter pin on the
  //    map, and a later-chapter name in the visible text needs a matching "Ch N" / "Chapter N" label next to it. (b) Browsing:
  //    the chapter bar's All and later chapters show later content with chapter labels, and never change saved progress.
  // the map shows every chapter by default (Emma, 5 Dec 19:00); a later-chapter pin must carry its "Ch N" badge
  d.lateUnlabelled.forEach(m => out.push(`map: Ch ${m[1]} pin ${m[0]} shows at Ch ${CH} without a chapter badge`));
  if (CH < 5 && d.mapPins.some(m => m[2] > CH)) out.push(`map: the opening view shows a pin from after Ch ${CH} (A19: main things up to her chapter; Show all has the rest)`);
  const later = d.items.filter(x => x[3] > CH && String(x[2]).length >= 8);
  const earlier = [...new Set([...d.items.filter(x => !(x[3] > CH)).map(x => String(x[2])), ...(d.openNames || []).filter(n => !d.items.some(x => x[3] > CH && String(x[2]).toLowerCase() === String(n).toLowerCase()))].map(n => String(n).toLowerCase()).filter(n => n.length >= 8))].sort((a, b) => b.length - a.length);
  const earlierNames = new Set(earlier);
  const label = (txt, i, n, ch) => { const win = txt.slice(Math.max(0, i - 90), i + n.length + 90); const m = [...win.matchAll(/\b(?:ch|chapter)\s?([1-5])\b/g)].map(x => +x[1]);
    return m.includes(ch) ? "ok" : m.some(k => k > CH) ? "ok" : m.length ? "wrong:" + m.join("/") : "none"; };
  const pages = ["landing", "now", "missions", "collect", "map", "home", "radio", "wiki", "secrets", "photos", "looks", "money", "play", "crime", "chal", "cheats", "avoid", "codes", "trophies", "tips", "how", "look"];
  for (const pg of pages) {
    if (pg === "landing") await p.evaluate(() => { location.hash = "now"; document.querySelector("#nowHB").click(); }); // the "Where you are" sheet (tap the chapter title on Now; the brand button now goes to Now)
    else await p.evaluate(h => { const w = document.querySelector("#welcome"); if (w && !w.hidden) w.querySelector("[data-wclose]").click(); location.hash = h; }, pg);
    await p.waitForTimeout(250);
    let txt = (await p.evaluate(() => document.body.innerText)).toLowerCase();
    for (const n of earlier) if (txt.includes(n)) txt = txt.split(n).join(" ".repeat(n.length)); // "Industrial Weed Grow" (Ch 1) isn't "Weed Grow" (Ch 2)
    for (const [arr, id, name, ch] of later) { const n = String(name).toLowerCase();
      if (earlierNames.has(n)) continue;
      const i = txt.indexOf(n); if (i < 0) continue;
      const l = label(txt, i, n, ch); if (l === "ok") continue;
      out.push(`#${pg}: Ch ${ch} ${arr} ${id} "${name}" shows in the default view at Ch ${CH} ${l === "none" ? "with no chapter label" : "labelled Ch " + l.slice(6)}: …${txt.slice(Math.max(0, i - 50), i + n.length + 30).replace(/\s+/g, " ")}…`); }
  }
  // 2b. Browsing other chapters: All on the chapter bar shows every chapter, labelled, and saved progress is untouched
  { const before = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); return JSON.stringify({ ch: s.ch, done: s.done, notes: s.notes || {}, myPins: (s.myPins || []).length ? s.myPins : [] }); });
    const prog = () => p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); return JSON.stringify({ ch: s.ch, done: s.done, notes: s.notes || {}, myPins: (s.myPins || []).length ? s.myPins : [] }); });
    const pick = f => p.evaluate(f => { location.hash = "missions"; const b = document.querySelector(`#chbar button[data-f="${f}"]`); if (b) b.click(); return !!b; }, f);
    if (!(await pick("all"))) out.push("chapter bar: no All button");
    await p.waitForTimeout(300);
    const mt = (await p.evaluate(() => document.querySelector("#v-missions") ? document.querySelector("#v-missions").innerText : document.body.innerText)).toLowerCase();
    for (let k = 1; k <= 5; k++) if (!new RegExp("chapter " + k + "\\b").test(mt)) out.push(`browse All: Missions has no "Chapter ${k}" heading`);
    for (const h of ["collect", "secrets"]) { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(250);
      const t = (await p.evaluate(() => document.body.innerText)).toLowerCase();
      if (CH < 5 && !new RegExp("\\b(?:ch|chapter)\\s?[" + (CH + 1) + "-5]\\b").test(t)) out.push(`browse All: #${h} shows no later-chapter label`); }
    await p.evaluate(() => { location.hash = "map"; }); await p.waitForTimeout(400);
    const all = await p.evaluate(() => { const b = document.querySelector('#mapT [data-mf="allon"]'); if (b) b.click(); return window.__acc().mapPins; });
    if (CH < 5 && !all.some(m => m[2] > CH)) out.push(`map: Show all shows no pin from after Ch ${CH}`);
    for (const f of [5, "all"]) { await pick(f); await p.waitForTimeout(200); }
    await p.reload(); await p.waitForFunction(() => window.__acc, null, { timeout: 15000 }); await p.waitForTimeout(300);
    if ((await prog()) !== before) out.push(`browse: picking other chapters changed saved progress: ${before} -> ${await prog()}`);
    if (!(await pick(String(CH)))) out.push(`chapter bar: no ${CH} button`); await p.waitForTimeout(200);
    if ((await prog()) !== before) out.push("browse: going back to the current chapter changed saved progress"); }
  if (d.rels && d.rels.length) out.push(`linked-record rows (data/rel.js) that name a missing record or unknown kind (${d.rels.length}): ${d.rels.slice(0, 12).join("; ")}`);
  if (d.oneway && d.oneway.length) out.push(`worked-out links that do not lead back (${d.oneway.length}): ${d.oneway.slice(0, 8).join("; ")}`);
  if (d.wrefs && d.wrefs.length) out.push(`walkthrough map links that point at nothing (${d.wrefs.length}): ${d.wrefs.slice(0, 12).join("; ")}`);
  (d.vids || []).forEach(m => out.push("videos: " + m));
  if (d.names) out.push(`names (info): ${d.names.n} mentions of ${d.names.names} place, shop and mission names link in card text` + (d.names.miss.length ? `; shop-like names with no match (${d.names.miss.length}): ${d.names.miss.join("; ")}` : ""));
  errors.forEach(e => out.push("console error: " + e));
  // site size (REVIEW-2 #14): GitHub Pages sites are limited to 1 GB; warn past 800 MB so pictures can move out before it bites
  const du = dir => fs.readdirSync(dir, { withFileTypes: true }).reduce((t, e) => { if ([".git", "node_modules"].includes(e.name)) return t; const f = path.join(dir, e.name); return t + (e.isDirectory() ? du(f) : e.isFile() ? fs.statSync(f).size : 0); }, 0);
  /* the deploy turns the op/*.json packs into plain files (tools/split_full.py), about three quarters of their size */
  const packB = fs.readdirSync(path.join(root, "op")).filter(f => f.endsWith(".json")).reduce((t, f) => t + fs.statSync(path.join(root, "op", f)).size, 0);
  const siteMB = Math.round((du(root) - packB * 0.25) / 1048576);
  if (siteMB > 800) out.push(`site is ${siteMB} MB: GitHub Pages stops at 1 GB, move pictures to a second site (docs/archive/REVIEW-2.md #14)`);
  await b.close(); srv.close();
  const flagged = out.filter(x => !x.includes("(info)"));
  console.log(out.length ? out.join("\n") : "OK");
  console.log(`\n${d.items.length} items, ${d.gexact.length} exact pins, ${d.gman.length - d.gexact.length} dashed, ${d.grand.length} areas, site ${siteMB} MB; ${flagged.length} problems at Ch ${CH}.`);
  process.exit(flagged.length ? 1 : 0);
});

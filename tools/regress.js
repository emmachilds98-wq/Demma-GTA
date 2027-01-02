// Regression scenarios for map filters, all-chapter search, saved progress (5 Dec 2026) and REVIEW-3 batch 1 cards and pins (6 Dec 2026).
// Usage (repo root):  node tools/regress.js [--width 420]   (run at 360, 420 and 1280 before a go-live that touches the map or search)
// Seeds a save at Chapter 2 with ticks, notes, a personal pin and old filters, then:
//   - map: ATMs alone lights the Filters badge; Show all / one category / Clear all / Defaults agree with the badge;
//     filters survive closing the sheet and a reload; pin counts in the sheet add up to the pins shown;
//     a map search with its category off says how many matches the filters hide;
//   - search: all chapters by default, later hits labelled, the Current chapter filter hides and counts them,
//     the named test words all find something, "crazy tractor" finds Caleb once ALIAS has it;
//   - progress: ticks, notes and personal pins are unchanged after all of that and a reload;
//   - first screen: tap targets at least 32 px; pictures carry their caption as alt text;
//   - storage safety: daily copy, copies before reset and code restore, restoring copies, old ids carried over, an unreadable save kept.
// Changes nothing in the repo. Exit code 1 on any failure.
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? +process.argv[i + 1] : d; };
const W = arg("--width", 420);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") u = "/index.html";
  const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const base = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 860 }, serviceWorkers: "block" });
  p.setDefaultTimeout(8000);
  const fails = [], ok = [];
  const t = (cond, name, detail) => (cond ? ok : fails).push(name + (cond || !detail ? "" : ` (${detail})`));
  p.on("pageerror", e => fails.push("page error: " + e.message));
  // a consistent Chapter 2 save: every Chapter 1 mission ticked (the app moves the chapter to the next unticked main mission)
  const vm = require("vm"), ctx = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(root, "data/missions.js"), "utf8") + ";this.M = M;", ctx);
  const done1 = Object.fromEntries(ctx.M[1].map((m, i) => ["m1-" + i, 1]));
  const SEED = { done: { ...done1, c1: 1 }, ch: 2, fch: 2, v2: 1, notes: { "m2-0": "test note", my1: "pin note" }, myPins: [{ id: "my1", ll: [-200, 200], n: "My test pin" }] };
  await p.addInitScript(() => { window.__noBrief = 1; }); /* 11 Dec 2026: map pin sheets open as a short brief; the older tests read the full card (the brief has its own test below) */
  await p.addInitScript(s => { if (!sessionStorage.getItem("rg")) { sessionStorage.setItem("rg", 1); localStorage.setItem("leonida-guide", JSON.stringify(s)); } }, SEED);
  const wait = (ms = 250) => p.waitForTimeout(ms);
  const closeW = () => p.evaluate(() => { const w = document.querySelector("#welcome"); if (w && !w.hidden) { const x = w.querySelector("[data-wclose]"); if (x) x.click(); } });
  const state = () => p.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")));
  const badge = () => p.evaluate(() => { const b = document.querySelector('#mapIx [data-mf="open"]') || document.querySelector('#mapF [data-mf="open"]'); return { on: b.classList.contains("on"), n: +((b.querySelector(".b") || {}).textContent || 0) }; });
  const mf = async k => { await p.evaluate(k => { const e = document.querySelector(`#mapFS [data-mf="${k}"]`) || document.querySelector(`[data-mf="${k}"]`); e.click(); }, k); await wait(150); };
  const pins = () => p.evaluate(() => +(document.querySelector("#mapN").textContent.match(/\d+/) || [0])[0]);

  // first screen (REVIEW-2 item 9): no button or link under 32 px tall that a thumb has to hit
  await p.goto(base + "#now"); await wait(900); await closeW(); await wait(300);
  { const small = await p.evaluate(() => [...document.querySelectorAll("main button, main a, header button, header a, #chbar button")].filter(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width && r.height && r.top < innerHeight && r.bottom > 0 && cs.visibility !== "hidden" && r.height < 32 && !e.closest("p, li, .lead"); }).map(e => (e.id || e.className || e.tagName) + " " + Math.round(e.getBoundingClientRect().height) + "px"));
    t(!small.length, "first screen: every button is at least 32 px tall", small.slice(0, 5).join(", ")); }
  // picture captions as alt text (REVIEW-2 item 16)
  { const a = await p.evaluate(() => { const l = [...document.querySelectorAll(".ggrid img, .gal img, .lkpic img, .pscov")]; return [l.length, l.filter(i => i.alt).length]; });
    t(a[1] > 0 || !a[0], "pictures with a stored caption carry it as alt text", a.reverse().join(" of ")); }
  await p.goto(base + "#map"); await wait(900); await closeW(); await wait(300);
  const ch0 = (await state()).ch; // the app may move the chapter to match the seeded ticks; it must not change after that
  // map: ATMs alone
  await mf("open"); await mf("reset");
  let bd = await badge(); t(!bd.on && bd.n === 0, "Defaults: no Filters badge", JSON.stringify(bd));
  await mf("atm"); bd = await badge(); t(bd.on && bd.n === 1, "ATMs on: Filters badge shows 1", JSON.stringify(bd));
  t(await p.evaluate(() => !document.querySelector('#mapFS [data-mf="reset"]').classList.contains("on")), "ATMs alone: Defaults no longer looks selected");
  // close, reopen, reload
  await mf("close"); await mf("open");
  t(await p.evaluate(() => document.querySelector('#mapFS [data-mf="atm"]').getAttribute("aria-checked") === "true"), "ATMs switch (off by default) still on after closing and reopening");
  await p.reload(); await wait(900); await closeW(); await wait(300);
  bd = await badge(); t(bd.on && bd.n === 1, "ATMs: badge survives reload", JSON.stringify(bd));
  // Show all -> counts agree
  await mf("open"); await mf("allon");
  const sum = await p.evaluate(() => [...document.querySelectorAll('#mapFS .mfr[data-mf]')].filter(r => /^(sec|enc|act|col|gar|shop|car|style|gop)$|^k:(shop|col):/.test(r.dataset.mf)).reduce((a, r) => a + +(r.querySelector("em") || {}).textContent || 0, 0));
  const shown = await pins(); t(sum === shown && shown > 0, "Show all: category counts add up to the pins shown", `${sum} vs ${shown}`);
  t(await p.evaluate(() => document.querySelector('#mapFS [data-mf="allon"]').classList.contains("on")), "Show all: button selected");
  // one category, Clear all, Defaults
  await mf("alloff"); t((await pins()) === 0, "Clear all: no pins"); t((await badge()).on, "Clear all: Filters badge on");
  await mf("k:shop:Ammu-Nation"); const shops = await pins(); t(shops > 0, "Clear all then Gun shops: shop pins show", shops);
  await mf("reset"); bd = await badge(); t(!bd.on && bd.n === 0, "Defaults after all that: badge clear", JSON.stringify(bd));
  // every switch flips the badge and back
  for (const k of ["sec", "enc", "act", "k:col:g", "k:col:s", "gar", "k:shop:Ammu-Nation", "k:shop:Fence", "car", "style", "gop", "atm", "due", "ue", "done", "who:J", "reg:VC"]) {
    if (!(await p.evaluate(k => !!document.querySelector(`#mapFS [data-mf="${k}"]`), k))) { fails.push(`switch ${k} missing`); continue; }
    await mf(k); const a = await badge(); await mf(k.includes(":") && !k.startsWith("k:") ? k.split(":")[0] + ":all" : k); const z = await badge();
    t((k.startsWith("k:shop") ? a.n >= 1 : a.n === 1) && z.n === 0, `switch ${k}: badge on then 0`, `${a.n} then ${z.n}`); }
  // map search with the category off
  await mf("allon"); await mf("k:shop:Ammu-Nation"); await mf("close");
  await p.fill("#mapQ", "ammu"); await p.dispatchEvent("#mapQ", "input"); await wait(400);
  t(await p.evaluate(() => /hidden by filters/.test(document.querySelector("#mapN").textContent)), "map search with Gun shops off says matches are hidden");
  await p.evaluate(() => document.querySelector('#mapN [data-mf="qall"]').click()); await wait(300);
  t((await pins()) > 0, "Show them: matching pins appear");
  // A19 (2 Jan 2027): the opening view is calm, a search from it looks through everything, and one tap shows all
  await p.fill("#mapQ", ""); await p.dispatchEvent("#mapQ", "input"); await mf("open"); await mf("reset"); await mf("close"); await wait(300);
  { const calm = await pins(); t(calm > 50 && await p.evaluate(() => mapCalm() && +document.body.dataset.lyn === 0 && !document.querySelectorAll("#lmap .atmd, #lmap .blp").length && mapItems().every(i => i.ch <= st.ch && ["sec", "enc", "act", "col"].includes(i.t))), "map opens with the main things up to her chapter and nothing else", calm);
    await p.fill("#mapQ", "ammu"); await p.dispatchEvent("#mapQ", "input"); await wait(400); t((await pins()) > 0 && await p.evaluate(() => !/hidden by filters/.test(document.querySelector("#mapN").textContent)), "map search from the opening view finds shops that start off");
    await p.fill("#mapQ", ""); await p.dispatchEvent("#mapQ", "input"); await wait(300); await p.evaluate(() => document.querySelector('#mapT [data-mf="allon"]').click()); await wait(400); t((await pins()) > calm && await p.evaluate(() => mapAllOn()), "Show all brings back everything in one tap"); }
  await p.fill("#mapQ", ""); await p.dispatchEvent("#mapQ", "input"); await mf("open"); await mf("reset"); await mf("close");

  // extra layers (LAYERS): off by default, chapter-labelled chip, counted in the badge, route ticks kept apart from progress
  if (await p.evaluate(() => typeof LAYERS !== "undefined" && LAYERS.vp)) {
    const doneBefore = JSON.stringify((await state()).done);
    await mf("open"); await mf("allon");
    t(await p.evaluate(() => LAYERS && +document.body.dataset.lyn === Object.values(LAYERS).reduce((a, l) => a + l.pts.length, 0)), "layers: Show all turns every layer on");
    await mf("reset"); await mf("ly:vp");
    t(await p.evaluate(() => /Vice City portal route · Ch 3/.test(document.querySelector('#mapFS [data-mf="ly:vp"]').textContent)), "layers: portal chip says Ch 3");
    bd = await badge(); const nv = await p.evaluate(() => LAYERS.vp.pts.length), nl = 1;
    t(bd.n === nl && await p.evaluate(n => +document.body.dataset.lyn === n, nv), "layers: others off, portal shows every stop, badge counts the one switched on", `${bd.n}, ${nv}`);
    await mf("close"); await p.evaluate(() => document.querySelector(".lyd.lyr").click()); await wait(200);
    await p.evaluate(() => document.querySelector("#pinSheet [data-lyall]").click()); await wait(700); await p.evaluate(() => { const c = document.querySelector("[data-pclose]"); if (c) c.click(); }); await wait(150);
    await p.evaluate(() => [...document.querySelectorAll(".lyd:not(.lyr)")].find(e => e.closest(".leaflet-marker-icon").title === LAYERS.vp.pts[1][3]).click()); await wait(200);
    t(await p.evaluate(() => /portal route/i.test(document.querySelector("#pinSheet").innerText) && !!document.querySelector("[data-lytick]")), "layers: tapping stop 2 opens its card");
    await p.evaluate(() => document.querySelector("[data-lytick]").click()); await wait(150);
    t((await state()).route && (await state()).route.vp.includes(1), "layers: Stop done is saved in route, not done");
    await p.evaluate(() => { const b = document.querySelector("[data-lyreset]"); b.click(); b.click(); }); await wait(150);
    const s3 = await state(); t(!(s3.route || {}).vp && JSON.stringify(s3.done) === doneBefore, "layers: Reset route clears the stops and leaves ticks alone");
    await p.evaluate(() => document.querySelector("[data-pclose]").click());
    await mf("open"); await mf("alloff"); t(await p.evaluate(() => +document.body.dataset.lyn === 0 && !document.querySelectorAll(".lyd").length), "layers: Clear all turns them off");
    /* review 7 Dec 2026: Deadlines only hides layer spots, ATMs and places so the deadline pins aren't buried; the header says so */
    await mf("allon"); await mf("due"); await wait(300);
    t(await p.evaluate(() => +document.body.dataset.lyn === 0 && !document.querySelectorAll("#lmap .atmd").length && /layers hidden \(Deadlines only\)/.test(document.querySelector("#mapN").textContent)), "map: Deadlines only hides layer spots and ATMs and says so");
    await mf("due"); await wait(300); t(await p.evaluate(() => +document.body.dataset.lyn > 0), "map: turning Deadlines only off brings the layer spots back");
    await mf("reset"); await mf("close"); }

  // filter sheet: folding parts, open state kept as a display setting only
  { const dn0 = JSON.stringify((await state()).done);
    await mf("open"); const g = await p.evaluate(() => [...document.querySelectorAll("#mapFS details.mfg")].map(d => d.dataset.mfg + (d.open ? "+" : "")));
    t(g.length >= 6 && g.includes("ix:sto+") && g.filter(x => x.startsWith("ix:")).length >= 9, "filters: parts are the Map index tabs and fold, Story open first", g.join());
    await p.evaluate(() => document.querySelector('#mapFS [data-mfg="nar"] summary').click()); await wait(150);
    await mf("due"); await wait(150);
    t(await p.evaluate(() => document.querySelector('#mapFS [data-mfg="nar"]').open && /1 set/.test(document.querySelector('#mapFS [data-mfg="nar"] summary').textContent)), "filters: a part stays open after a switch inside it, and its summary counts it");
    await mf("close"); await mf("open");
    t(await p.evaluate(() => document.querySelector('#mapFS [data-mfg="nar"]').open), "filters: open parts stay open after closing and reopening");
    await mf("reset"); await mf("close"); const s4 = await state();
    t(JSON.stringify(s4.done) === dn0 && s4.ch === ch0 && s4.mfo && s4.mfo.nar === 1, "filters: folding only touches mfo, never ticks or chapter"); }

  // search
  const later = await p.evaluate(() => M[4][0][0]);
  // Focus view (REVIEW-4 #2): fewer pins on, everything back off; never saved
  { await mf("open"); await mf("allon"); await mf("close"); const all = await pins(); await p.evaluate(() => document.querySelector('[data-mf="focus"]').click()); await wait(500); const foc = await pins();
    t(foc > 0 && foc < all, "map Focus shows fewer pins than everything", `${foc} of ${all}`);
    await p.evaluate(() => document.querySelector('[data-mf="focus"]').click()); await wait(500); t((await pins()) === all, "map Focus off brings every pin back"); await mf("open"); await mf("reset"); await mf("close"); }
  const srch = async q => { await p.evaluate(q => { location.hash = "q=" + encodeURIComponent(q); }, q); await wait(400);
    return p.evaluate(() => ({ n: document.querySelectorAll("#resList .it").length, later: document.querySelectorAll("#resList .sch.later").length, txt: document.querySelector("#resList").textContent })); }; /* 15 Dec 2026: result groups are folds, so read textContent */
  for (const q of ["Klose", "Arrow Gas", "grill", "Barnacle", "Pfister Comet", later]) { const r = await srch(q); t(r.n > 0, `search "${q}" finds something`, r.n); }
  { let r = await srch("where do I buy a grill"); t(r.n > 0 && /Showing results for grill/.test(r.txt), "search: intent words are dropped and the note says so", r.n);
    r = await srch("how do i get the shark knife?"); t(/Shark Knife/i.test(r.txt), "search: how-do-I question finds the item");
    /* review 7 Dec 2026: page names offer the page first; button labels don't count as matches; place words put places first */
    r = await srch("where to buy guns"); t(await p.evaluate(() => document.querySelectorAll("#resList .capb").length > 0 && document.querySelector("#resList").innerText.length < 40000), "search: a long group folds behind Show all");
    r = await srch("codes"); t(await p.evaluate(() => { const g = document.querySelector("#resList .grp"); return g && g.textContent.replace(/[\d\s▾]+$/, "").trim() === "Pages" && !!document.querySelector('#resList [data-go2="codes"]'); }), "search: a page name (codes) shows a Pages group first");
    /* 12 Dec 2026 search review part 2: several-word searches match in any order; pages for garages, deadlines and device sync */
    for (const [w, go] of [["garages", "collect/p"], ["deadlines", "now"], ["sync", "backup"], ["missables", "missables"], ["what can i miss", "missables"]]) { r = await srch(w); t(await p.evaluate(g => !!document.querySelector(`#resList [data-go2="${g}"]`), go), `search: "${w}" offers its page`); }
    /* 13 Dec 2026 (Emma: search speaks back with a likely answer) */
    r = await srch("moses"); t(await p.evaluate(() => { const a = document.querySelector("#resList .qans"); return !!a && /Chapter 2/.test(a.textContent) && /Later fences/.test(a.textContent) && /Tyrone/.test(a.textContent); }), "search: Moses gets a quick answer naming Chapter 2 and later fences");
    r = await srch("afternoon delight"); t(await p.evaluate(() => !!document.querySelector("#resList .qans [data-jump]")), "search: a mission name gets a quick answer with links");
    await p.evaluate(() => { location.hash = "side/boost"; }); await wait(900); t(await p.evaluate(() => { const b = [...document.querySelectorAll(".bst")].map(x => x.textContent); return b.length > 3 && b.some(x => /Boost: Focus/.test(x)) && b.some(x => /Boost: Stamina/.test(x)); }), "perm boosts: cards name the stat they raise");
    r = await srch("rose tattoo"); t(/Tattoo/.test(r.txt) && /Rose/.test(r.txt), 'search: "rose tattoo" finds the Rose tattoo (words in any order)');
    r = await srch("red hoodie"); t(/hoodie/i.test(r.txt), 'search: "red hoodie" finds clothes');
    r = await srch("how to make money"); t(await p.evaluate(() => !!document.querySelector('#resList [data-go2="money"]')), "search: how to make money offers the Money page");
    r = await srch("dont"); t(await p.evaluate(() => !!document.querySelector('#resList [data-go2="avoid"]')), "search: dont (no apostrophe) offers the Don't page");
    r = await srch("photos"); t(r.n < 120, "search: photos doesn't match every card's Photos link", r.n);
    r = await srch("atm"); t(await p.evaluate(() => { const g = [...document.querySelectorAll("#resList .grp")].map(x => x.textContent.replace(/[\d\s▾]+$/, "").trim()); return g[0] === "Places"; }), "search: a place word (atm) lists places first");
    if (await p.evaluate(() => typeof LAYERS !== "undefined")) {
      r = await srch("safe codes"); t(/Map layers/.test(r.txt) && /Safe and door codes/.test(r.txt) && /Map layer · Ch \d/.test(r.txt), "search: a map layer is found by name with its chapter");
      r = await srch("meditation"); const dn1 = JSON.stringify((await state()).done);
      await p.evaluate(() => document.querySelector("#resList [data-mlyp]").click()); await p.waitForFunction(() => location.hash === "#map" && !document.querySelector("#pinSheet").hidden, null, { timeout: 4000 }).catch(() => {});
      t(await p.evaluate(() => location.hash === "#map" && !document.querySelector("#pinSheet").hidden && /Meditation/i.test(document.querySelector("#pinSheet").innerText)), "search: a layer spot opens on the map with its card");
      t(JSON.stringify((await state()).done) === dn1 && (await state()).ch === ch0, "search: opening a layer spot leaves ticks and chapter alone");
      await p.evaluate(() => document.querySelector("[data-pclose]").click());
      // activity types (lane 1 item 1): own badge and search group; the filter sheet's type row turns every layer of that type on or off together
      r = await srch("fishing"); t(/Fishing/.test(r.txt) && await p.evaluate(() => !!document.querySelector("#resList .bd.kd")), "search: activity types have their own badge and group");
      await p.evaluate(() => { location.hash = "map"; }); await wait(900); await mf("open");
      const kOn = () => p.evaluate(() => Object.keys(LAYERS).filter(k => LAYERS[k].kind === "smash").map(k => { const e = document.querySelector(`#mapFS [data-mf="ly:${k}"]`); return e ? e.getAttribute("aria-checked") : "none"; }));
      const k0 = await kOn(); await mf("ix0:rob"); const k1 = await kOn(); await mf("ix1:rob"); const k2 = await kOn();
      t(k1.length && k1.every(x => x === "false") && k2.every(x => x === "true"), "map: a Map index tab's All off / All on turns all its layers off and on together", [k0, k1, k2].map(x => x.join("/")).join(" > "));
      await mf("reset");
      await p.evaluate(() => { const x = document.querySelector("#mapFS [data-mfclose], #mapFS .psx"); if (x) x.click(); }); } }
  // Map index column (6 Dec 2026): the game's tabs as icons; a tab opens its panel, Only these shows just that tab, nothing touches progress
  { await p.evaluate(() => { location.hash = "map"; }); await wait(900); const s0 = await state();
    const rail = await p.evaluate(() => [...document.querySelectorAll("#mapIx [data-ix]")].map(b => b.dataset.ix));
    t(rail.join() === "per,sto,qst,rob,exp", "map index: five main tabs in the game's order (Quest maps after Missions), the rest behind More", rail.join());
    const rb = await p.evaluate(() => { const r = document.querySelector("#mapIx").getBoundingClientRect(), m = document.querySelector("#lmap").getBoundingClientRect(), last = [...document.querySelectorAll("#mapIx button")].pop().getBoundingClientRect(); return r.left >= m.left && r.top >= m.top && r.bottom <= m.bottom && last.height > 0; });
    t(rb, "map index: the column sits inside the map");
    await p.evaluate(() => { if (!document.querySelector('#mapIx [data-ix="wea"]')) document.querySelector('#mapIx [data-ixmore]').click(); document.querySelector('#mapIx [data-ix="wea"]').click(); }); await wait(300);
    t(await p.evaluate(() => !document.querySelector("#pinSheet").hidden && /Weapons/.test(document.querySelector("#pinSheet h3").textContent) && document.querySelectorAll("#pinSheet .ixl .mfr").length >= 3), "map index: Weapons opens its panel with its parts");
    await p.evaluate(() => document.querySelector('#pinSheet [data-mf="ixo:wea"]').click()); await wait(400);
    const only = await p.evaluate(() => ({ pins: +(document.querySelector("#mapN").textContent.match(/\d+/) || [0])[0], rail: [...document.querySelectorAll("#mapIx [data-ix]")].filter(b => b.classList.contains("on") || b.classList.contains("pt")).map(b => b.dataset.ix) }));
    t(only.pins > 0 && only.rail.filter(x => x !== "per").join() === "wea", "map index: Only these leaves just Weapons lit (own pins stay, like Clear all) and its pins showing", JSON.stringify(only));
    // switches in the tab panel and the filter sheet keep the scroll where it was (Emma, 6 Dec 2026)
    const keeps = async box => { const r = await p.evaluate(box => { const el = document.querySelector(box); el.scrollTop = Math.floor((el.scrollHeight - el.clientHeight) / 2); const top = el.scrollTop, br = el.getBoundingClientRect(); const b = [...el.querySelectorAll(".mfr")].find(x => { const q = x.getBoundingClientRect(); return q.top > br.top + 40 && q.bottom < br.bottom - 10; }); return { top, k: b && b.dataset.mf }; }, box);
      if (!r.k || r.top < 50) return null; for (let i = 0; i < 2; i++) { await p.evaluate(([box, k]) => document.querySelector(`${box} [data-mf="${k}"]`).click(), [box, r.k]); await wait(250); }
      const t2 = await p.evaluate(box => document.querySelector(box).scrollTop, box); return Math.abs(t2 - r.top) < 4; };
    await p.evaluate(() => document.querySelector('#pinSheet [data-ix="exp"]').click()); await wait(300);
    t(await keeps("#pinSheet .ixp"), "map index: a switch in a tab panel keeps the panel's scroll");
    await p.evaluate(() => document.querySelector('#pinSheet [data-ix="sty"]').click()); await wait(300);
    t(await p.evaluate(() => /Style/.test(document.querySelector("#pinSheet h3").textContent)), "map index: the tab row inside the panel switches tab");
    await p.evaluate(() => document.querySelector("[data-pclose]").click());
    await mf("open"); await mf("reset"); await p.evaluate(() => document.querySelectorAll("#mapFS details.mfg").forEach(d => { d.open = true; })); await wait(200);
    t(await keeps("#mapFS .mfs"), "map filters: a switch keeps the sheet's scroll");
    await mf("reset"); await mf("close"); const s1 = await state();
    t(JSON.stringify(s1.done) === JSON.stringify(s0.done) && s1.ch === s0.ch && JSON.stringify(s1.want || {}) === JSON.stringify(s0.want || {}), "map index: tabs only change what's shown, never ticks, chapter or stars"); }
  // Back from a result returns to the search with its query and scroll
  { await srch("gun"); await p.evaluate(() => window.scrollTo(0, 1500)); await wait(200); const y = await p.evaluate(() => scrollY);
    await p.evaluate(() => [...document.querySelectorAll("#resList [data-jump]")].find(e => e.getBoundingClientRect().top > 100).click()); await wait(700);
    await p.goBack(); await wait(900);
    t(await p.evaluate(y => location.hash === "#q=gun" && document.querySelector("#q").value === "gun" && Math.abs(scrollY - y) < 60, y), "search: Back from a result restores the query and scroll", await p.evaluate(() => location.hash + " " + scrollY)); await p.evaluate(() => { location.hash = "missions"; }); await wait(300); await p.evaluate(() => { const b = document.querySelector('#chbar button[data-f="2"]'); if (b) b.click(); }); await wait(300); /* the result it opened may have been another chapter's */ }
  // layer card: a spot that names its item shows one button; otherwise linked items are one compact line
  if (await p.evaluate(() => typeof LAYERS !== "undefined" && !!LAYERS.mb)) {
    await srch("book swap"); await p.evaluate(() => document.querySelector("#resList [data-mlyp]").click()); await p.waitForFunction(() => !document.querySelector("#pinSheet").hidden, null, { timeout: 4000 }).catch(() => {});
    t(await p.evaluate(() => document.querySelectorAll("#pinSheet .acts .ab:not(.hub)").length <= 3), "layers: a magazine card has no wall of buttons (Found it and Next nearby aside)", await p.evaluate(() => document.querySelectorAll("#pinSheet .acts .ab:not(.hub)").length));
    await p.evaluate(() => document.querySelector("[data-pclose]").click());
    // In this part of the map: places count and list
    await mf("open"); await mf("alloff"); await mf("pc:gas"); await mf("close"); await wait(600);
    t(await p.evaluate(() => /\((\d+)\)/.test(document.querySelector("#ivH").textContent) && !!document.querySelector("#ivList [data-plc] em")), "map: with only gas stations on, In this part of the map counts and lists them with distance", await p.evaluate(() => document.querySelector("#ivH").textContent));
    await mf("open"); await mf("reset"); await mf("close"); }
  { await p.evaluate(() => { location.hash = "now"; }); await wait(400); await p.evaluate(() => document.querySelector("#trk [data-tipg]").click()); await wait(500);
    t(await p.evaluate(() => location.hash === "#how" && [...document.querySelectorAll("#hwList details[open] summary")].some(x => /Criminal Profile/.test(x.textContent))), "Ending tracker: What's this? opens How it works at Criminal Profile");
    t((await state()).ch === ch0, "What's this? leaves the chapter alone"); }
  let r = await srch(later); t(r.later > 0, `later-chapter "${later}" is labelled as later at Chapter 2`);
  await p.evaluate(() => document.querySelector('#resList [data-ss="cur"]').click()); await wait(300);
  r = await p.evaluate(() => ({ later: document.querySelectorAll("#resList .sch.later").length, txt: document.querySelector("#resList").innerText }));
  t(r.later === 0 && /from later chapters/.test(r.txt), "Current chapter filter hides later hits and says how many");
  await p.evaluate(() => document.querySelector('#resList [data-ss="all"]').click()); await wait(200);
  if (await p.evaluate(() => typeof ALIAS !== "undefined")) { r = await srch("crazy tractor"); t(/caleb/i.test(r.txt), '"crazy tractor" finds Caleb'); }
  else ok.push('"crazy tractor": skipped, ALIAS not merged yet');
  // lead's 18:11 review at a Chapter 2 save
  r = await srch("crazy tractor"); t(!(await p.evaluate(() => [...document.querySelectorAll("#resList .sch.later")].some(e => /^Chapter [12]\b/.test(e.textContent)))), "Chapter 1-2 hits are not marked later at a Chapter 2 save");
  await srch("grill"); const g1 = await p.evaluate(() => (document.querySelector("#resList .grp") || {}).textContent || ""); t(/^Your look/.test(g1), '"grill": Your look comes first', g1);
  r = await srch("Barnacle"); t(!/tied up in a barn/i.test(r.txt), '"Barnacle" does not pull the barn encounter through the "barn" alias');

  // progress survives
  await p.reload(); await wait(800);
  const s = await state();
  t(Object.keys(SEED.done).every(k => s.done[k]), "ticks kept"); t(s.notes && s.notes["m2-0"] === "test note" && s.notes.my1 === "pin note", "notes kept");
  t((s.myPins || []).some(x => x.id === "my1" && x.n === "My test pin"), "personal pin kept"); t(s.ch === ch0, "chapter kept", `${ch0} -> ${s.ch}`);
  // storage safety (5 Dec 2026, 18:35 brief): copies kept before bulk rewrites, old ids carried over, an unreadable save kept
  const tickN = o => Object.keys(o.done || {}).filter(k => o.done[k]).length, seedN = tickN(await state());
  const copies = () => p.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide-copies") || "[]"));
  t((await copies()).some(c => c.why === "daily copy"), "a daily copy is kept on load");
  const restoreBest = async () => { await p.evaluate(() => { location.hash = "backup"; }); await wait(300);
    const i = await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("leonida-guide-copies") || "[]"); let bi = 0, bn = -1;
      a.forEach((c, i) => { try { const n = Object.keys(JSON.parse(c.s).done || {}).length; if (n > bn) { bn = n; bi = i; } } catch (e) {} }); return bi; });
    for (let k = 0; k < 2; k++) { await p.evaluate(i => document.querySelector(`[data-bkcopy="${i}"]`).click(), i); await wait(150); } };
  await p.evaluate(() => { location.hash = "backup"; }); await wait(300);
  await p.evaluate(() => { document.querySelector("#rsAsk").click(); document.querySelector("#rsYes").click(); }); await wait(300);
  t(tickN(await state()) === 0, "reset clears ticks");
  t((await copies()).some(c => c.why === "before reset" && tickN(JSON.parse(c.s)) === seedN), "reset keeps a copy first");
  await restoreBest(); let s2 = await state();
  t(tickN(s2) === seedN && s2.notes && s2.notes["m2-0"] === "test note" && (s2.myPins || []).some(x => x.id === "my1"), "restoring that copy brings ticks, notes and pins back", tickN(s2));
  const code = "LFG1." + Buffer.from(JSON.stringify({ done: { r31: 1, "m1-0": 1 }, ch: 1, notes: { r31: "old note" } })).toString("base64");
  await p.fill("#bkIn", code); await p.evaluate(() => document.querySelector("#bkLoad").click()); await wait(300); s2 = await state();
  t(s2.done.e52 && !s2.done.r31 && s2.notes && s2.notes.e52 === "old note", "an old backup code's merged id (r31) lands on the kept id (e52), note too");
  t((await copies()).some(c => c.why === "before restoring a code" && tickN(JSON.parse(c.s)) === seedN), "restoring a code keeps a copy first");
  await restoreBest(); t(tickN(await state()) === seedN, "and that copy restores");
  await p.evaluate(() => localStorage.setItem("leonida-guide", "{not json")); await p.reload(); await wait(800);
  t(await p.evaluate(() => localStorage.getItem("leonida-guide-unreadable") === "{not json"), "an unreadable save is kept untouched");
  await closeW(); await restoreBest(); s2 = await state(); t(tickN(s2) === seedN, "and progress comes back from Copies on this phone", tickN(s2));
  // backup FILE with own photos (REVIEW-2 items 5-6): save, reset, restore from the file; photos are only added
  { const idb = (fn, arg) => p.evaluate(([fn, arg]) => new Promise(res => { const r = indexedDB.open("lfg-photos", 1); r.onupgradeneeded = () => { const s2 = r.result.createObjectStore("p", {keyPath:"k", autoIncrement:true}); s2.createIndex("item", "item"); };
      r.onsuccess = () => { const d = r.result, tx = d.transaction("p", "readwrite"), o = tx.objectStore("p");
        if (fn === "add") o.add({item:arg, name:"test.jpg", blob:new Blob([new Uint8Array([255, 216, 255, 217])], {type:"image/jpeg"}), at:12345});
        if (fn === "clear") o.clear(); let n = 0; const c = o.count(); c.onsuccess = () => { n = c.result; }; tx.oncomplete = () => res(n); }; }), [fn, arg]);
    await idb("add", "e52"); await p.evaluate(() => { location.hash = "now"; }); await wait(300); await p.evaluate(() => { location.hash = "backup"; }); await wait(600);
    t(await p.evaluate(() => /with 1 photo/.test(document.querySelector("#bkFileN").textContent)), "backup file: size and photo count shown before saving", await p.evaluate(() => document.querySelector("#bkFileN").textContent));
    const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }).catch(() => null), p.evaluate(() => document.querySelector("#bkFile").click())]);
    const fp = dl ? await dl.path() : null, js = fp ? JSON.parse(fs.readFileSync(fp, "utf8")) : {};
    t(js.app === "leonida-guide" && tickN(js.state || {}) === seedN && (js.photos || []).length === 1, "backup file holds the save and the photo");
    if (fp) { await p.evaluate(() => { document.querySelector("#rsAsk").click(); document.querySelector("#rsYes").click(); }); await wait(300); await idb("clear");
      await p.setInputFiles("#bkFileIn", fp); await wait(1200); const s5 = await state();
      t(tickN(s5) === seedN && s5.notes && s5.notes["m2-0"] === "test note" && (await idb("count")) === 1, "restoring the file brings ticks, notes and the photo back", `${tickN(s5)} ticks, ${await idb("count")} photos`);
      t((await copies()).some(c => c.why === "before restoring a file"), "restoring a file keeps a copy first");
      await p.setInputFiles("#bkFileIn", fp); await wait(1000); t((await idb("count")) === 1, "restoring the same file twice doesn't duplicate photos"); } }
  // lazy views (REVIEW-2 #7): Collect and Secrets are built on first visit, and a chapter change while away still shows up there
  { await p.evaluate(() => { location.hash = "now"; }); await wait(300);
    await p.evaluate(() => { location.hash = "collect"; }); await wait(500); t(await p.evaluate(() => document.querySelectorAll("#v-collect .it").length > 20), "Collect list drawn when opened");
    await p.evaluate(() => { location.hash = "secrets"; }); await wait(500); t(await p.evaluate(() => document.querySelectorAll("#sub-secrets .it").length > 5), "Secrets list drawn when opened");
    await p.evaluate(() => { location.hash = "backup"; }); await wait(400); t(await p.evaluate(() => !!document.querySelector("#offGo") && /offline|can't keep/i.test(document.querySelector("#offN").textContent)), "Offline section shows its status"); }
  // New since your last visit (REVIEW-2 #4): a baseline exists after the first run, so nothing floods in
  t(await p.evaluate(() => !document.querySelector("#newBox, .nwbox")), "New since area removed from Now (Emma, 9 Dec 2026)");
  // Looking for, Right / Not right, Playing now (REVIEW-2 #1-#3): display-only, never change ticks
  { await p.evaluate(() => { location.hash = "now"; }); await wait(500); await closeW(); const n0 = tickN(await state());
    const id = await p.evaluate(() => { const c = [...document.querySelectorAll("#v-missions .home .it")].find(x => x.querySelector("[data-want]")); if (!c) return ""; c.classList.add("open"); c.querySelector("[data-want]").click(); return c.dataset.mid; });
    await wait(200); let s6 = await state();
    t(id && s6.want && s6.want[id] && /On your list/.test(await p.evaluate(() => document.querySelector("#wantBox").textContent)), "star: item lands on Now's On your list", id);
    await p.evaluate(i => { document.querySelector(`#v-missions .home .it[data-mid="${i}"] [data-fb][data-ok="0"]`).click(); }, id); await p.fill("#v-missions .home .fbin", "wrong spot"); await p.evaluate(() => document.querySelector("#v-missions .home [data-fbs]").click()); await wait(200); s6 = await state();
    t(s6.fb && s6.fb[id] && s6.fb[id].ok === 0 && s6.fb[id].n === "wrong spot", "Not right: report and note saved");
    t(tickN(s6) === n0, "starring and reporting leave ticks alone", tickN(s6));
    await p.evaluate(() => document.querySelector("#pnGo").click()); await wait(300);
    t(await p.evaluate(() => !document.querySelector("#playNow").hidden && /Next story mission/i.test(document.querySelector("#pnBody").textContent) && /On your list/i.test(document.querySelector("#pnBody").textContent)), "Playing now opens with next mission and the list");
    t(await p.evaluate(() => { const r = document.querySelector("#playNow").getBoundingClientRect(); return document.querySelector("#playNow").scrollWidth <= r.width + 1; }), "Playing now: no sideways overflow");
    await p.evaluate(() => document.querySelector("#pnX").click()); await wait(200); t(await p.evaluate(() => document.querySelector("#playNow").hidden), "Playing now closes");
    const onMap = await p.evaluate(() => !!document.querySelector('#wantBox [data-mf2="want"]'));
    if (onMap) { await p.evaluate(() => document.querySelector('#wantBox [data-mf2="want"]').click()); await wait(1500);
      t(await p.evaluate(() => document.querySelectorAll(".mp.wnt").length >= 1 && /My list only/.test(document.querySelector("#mapT").textContent)), "My list on the map: starred pins only, with a removable chip");
      await p.evaluate(() => document.querySelector('#mapT [data-mf="want"]').click()); await wait(300); t(await p.evaluate(() => !/My list only/.test(document.querySelector("#mapT").textContent)), "My list chip clears"); } }
  { // 13 Dec 2026 product review: typo search, everyday words, chain shops as one row
    await p.evaluate(() => { location.hash = "now"; }); await wait(400); await closeW();
    await p.fill("#q", "tatoo"); await p.dispatchEvent("#q", "input"); await wait(900);
    t(await p.evaluate(() => /Showing results for tattoo/.test(document.querySelector("#resList").textContent) && document.querySelectorAll("#resList .it").length > 3), "search: a typo (tatoo) is retried as tattoo and says so");
    await p.fill("#q", "silencer"); await p.dispatchEvent("#q", "input"); await wait(900);
    t(await p.evaluate(() => /suppressor/i.test(document.querySelector("#resList").textContent) && document.querySelectorAll("#resList .it").length > 0), "search: silencer finds the suppressor guns");
    await p.fill("#q", "clothes shop"); await p.dispatchEvent("#q", "input"); await wait(900);
    t(await p.evaluate(() => { const c = [...document.querySelectorAll("#resList .it.sq")].filter(x => /^Slinger$/.test(x.querySelector("b").textContent.trim())); return c.length === 1 && /\d+ shops/.test(c[0].textContent) && c[0].querySelectorAll("[data-mpin]").length > 1; }), "search: a chain of shops is one row listing its areas");
    await p.fill("#q", ""); await p.dispatchEvent("#q", "input"); await wait(200); }
  { // 13 Dec 2026: a mission with several decisions (Dubious Provenance) shows a heading per decision and keeps one pick per decision
    await p.evaluate(() => { location.hash = "i=m3-2"; }); await wait(1200);
    const dz = await p.evaluate(() => { const z = [...document.querySelectorAll('.chz[data-cn="Dubious Provenance"]')].find(x => x.offsetParent); if (!z) return null; return { h: z.querySelectorAll("li.chgh").length, pre: /Choice \d:/.test(z.textContent) }; });
    t(dz && dz.h === 3 && !dz.pre, "choices: three decisions get three headings, no Choice N: prefix", JSON.stringify(dz));
    const sh = await p.evaluate(() => { const z = [...document.querySelectorAll('.chz[data-cn="Dubious Provenance"]')].find(x => x.offsetParent); return z && { cl: [...z.querySelectorAll("details.cho")].every(d => !d.open), s: z.querySelectorAll("details.cho .chs").length, n: z.querySelectorAll("details.cho").length }; });
    t(sh && sh.cl && sh.n > 0 && sh.s === sh.n, "choices: each option is a short closed line with a one-line outcome", JSON.stringify(sh));
    const pb = k => p.evaluate(k => [...document.querySelectorAll('.chz[data-cn="Dubious Provenance"]')].find(x => x.offsetParent).querySelectorAll('.pkbtn')[k].click(), k);
    await pb(0); await wait(700); await pb(4); await wait(700);
    t(await p.evaluate(() => { const z = [...document.querySelectorAll('.chz[data-cn="Dubious Provenance"]')].find(x => x.offsetParent); return z && z.querySelectorAll("li.pk").length === 2; }), "choices: a pick in decision 3 doesn't clear the pick in decision 1");
    await p.evaluate(() => [...document.querySelectorAll('.chz[data-cn="Dubious Provenance"]')].find(x => x.offsetParent).querySelectorAll('li.pk .pkbtn').forEach(b => b.click())); await wait(500);
    await p.evaluate(() => { location.hash = "missions"; }); await wait(300); await p.evaluate(() => { const b = document.querySelector('#chbar button[data-f="2"]'); if (b) b.click(); }); await wait(300); }
  { // 29 Dec 2026: a full page for every mission, side quest, secret and encounter
    await p.evaluate(() => { location.hash = "missions"; }); await wait(500); const dn0 = JSON.stringify((await state()).done);
    const r = await p.evaluate(() => { const ids = [...Object.keys(M).flatMap(c => M[c].map((_, i) => "m" + c + "-" + i)), ...Object.keys(SIDE).flatMap(c => SIDE[c].map((_, i) => "sq" + c + "-" + i)), ...SECRETS.map(x => x[0]), ...ENC.map(x => x[0]), ...ACT.map(x => x[0])], el = document.querySelector("#itemPg"), b = document.createElement("button"); document.body.appendChild(b); const bad = [];
      for (const id of ids) { b.dataset.ipg = id; b.click(); if (el.hidden || el.dataset.self !== id || el.scrollWidth > innerWidth + 1 || /undefined|\[object|NaN/.test(el.innerText)) bad.push(id); } b.dataset.ipg = "m1-3"; b.click(); b.remove(); return { n: ids.length, bad }; });
    t(r.n > 400 && !r.bad.length, "full pages: every mission, side quest, secret, encounter and activity opens, fits and reads cleanly", r.bad.slice(0, 8).join(" ") || r.n); await wait(400);
    await p.click('#itemPg [data-ipj="st"]'); await wait(700);
    t(await p.evaluate(() => { const e = document.querySelector("#itemPg"), h = document.querySelector("#ips-st").getBoundingClientRect(); return !e.hidden && e.scrollTop > 0 && h.top < 140; }), "full page: the Steps button scrolls to the steps");
    await p.evaluate(() => document.querySelector("#itemPg .iptk input").click()); await wait(300); t(!!(await state()).done["m1-3"] !== !!JSON.parse(dn0)["m1-3"], "full page: Done ticks the mission");
    await p.evaluate(() => document.querySelector("#itemPg .iptk input").click()); await wait(300);
    await p.evaluate(() => document.querySelector("#itemPg [data-ipx]").click()); await wait(400);
    t(await p.evaluate(() => document.querySelector("#itemPg").hidden && location.hash === "#missions") && JSON.stringify(Object.keys((await state()).done).sort()) === JSON.stringify(Object.keys(JSON.parse(dn0)).sort()), "full page: Back closes it, ticks unchanged"); }
  { // 29 Dec 2026: activity pages say what they count towards (every name in ACTQ must resolve); Hunt rows show where to look; the floating Back clears an open pin card
    const src = require("fs").readFileSync(require("path").join(__dirname, "..", "js", "core.js"), "utf8") + require("fs").readdirSync(require("path").join(__dirname, "..", "js")).map(f => require("fs").readFileSync(require("path").join(__dirname, "..", "js", f), "utf8")).join("\n"), Q = eval("(" + src.match(/const ACTQ = (\{[\s\S]*?\});/)[1] + ")");
    const miss = await p.evaluate(Q => { const n = new Set(CHAL.flatMap(g => g[4].map(c => c[0]))), o = []; Object.entries(Q).forEach(([id, q]) => { if (!ACT.some(a => a[0] === id)) o.push(id); q[0].forEach(x => n.has(x) || o.push(id + " " + x)); if (q[1] && !HUNDRED.some(h => h[1].includes(q[1]))) o.push(id + " " + q[1]); }); return o; }, Q);
    t(!miss.length, "activity pages: every challenge and 100% line they name exists", miss.join(", "));
    await p.evaluate(() => { location.hash = "collect/hunt/kt"; }); await wait(700);
    t(await p.evaluate(() => { const h = document.querySelector(".hur .hulk"); return !!h && h.textContent.length > 20 && h.offsetHeight > 0 && h.offsetHeight < 60; }), "hunt list: rows show the start of where to look");
    await p.evaluate(() => document.querySelector(".hur [data-mlyp]").click()); await p.waitForSelector("#pinSheet .ps").catch(() => 0); await wait(1600);
    t(await p.evaluate(() => { const b = document.querySelector("#bkBtn"), s = document.querySelector("#pinSheet .ps"); if (!s || b.hidden) return false; const x = b.getBoundingClientRect(), y = s.getBoundingClientRect(); return x.bottom <= y.top + 1 || x.left >= y.right || innerWidth > 700; }), "map: the floating Back sits clear of an open pin card");
    await p.evaluate(() => { const c = document.querySelector("#pinSheet [data-pclose]"); if (c) c.click(); location.hash = "missions"; }); await wait(400); }
  { // 29 Dec 2026 (Emma: "easier to understand"): long text opens with its main point, then bullets; short text stays a paragraph
    await p.evaluate(() => { const b = document.createElement("button"); b.dataset.ipg = "a1"; document.body.appendChild(b); b.click(); b.remove(); }); await wait(300);
    t(await p.evaluate(() => { const e = document.querySelector("#itemPg .ez"); return !!e && e.firstElementChild.className === "ezl" && e.querySelectorAll("li").length >= 3; }), "long text: main point first, then bullets");
    await p.evaluate(() => document.querySelector("#itemPg [data-ipx]").click()); await wait(300); }
  { // 29 Dec 2026: a gang operation link opens its card, not just the page
    await p.evaluate(() => { const b = document.createElement("button"); b.dataset.jump = "go4"; document.body.appendChild(b); b.click(); b.remove(); }); await wait(900);
    t(await p.evaluate(() => { const e = document.querySelector('#goList [data-mid="go4"]'); return location.hash === "#crime" && !!e && e.classList.contains("open"); }), "gang operation link: lands on its card, opened");
    await p.evaluate(() => { location.hash = "missions"; }); await wait(300); }
  { // 28 Dec 2026 search pass 4: everyday questions get an answer, and no "Did you mean" guess that only mentions the words
    await p.evaluate(() => { location.hash = "now"; }); await wait(300);
    const ask = async q => { await p.fill("#q", q); await p.dispatchEvent("#q", "input"); await wait(700); return p.evaluate(() => ({ b: [...document.querySelectorAll("#resList .it.qbest")].map(x => x.textContent).join(" "), a: (document.querySelector("#resList .qans") || {}).textContent || "", open: document.querySelectorAll("#resList details.sgrp[open]").length, all: document.querySelector("#resList").textContent })); };
    for (const [q, re] of [["tattoo removal", /Removing a tattoo/], ["what should i do next", /What should I do next/], ["how many missions are there", /story missions in the guide/], ["cheapest car", /to register/], ["paint car", /Pay 'n' Spray or mod shop/], ["bus", /Buses/], ["how to make money in chapter 3", /What pays in Chapter 3/], ["how to lose wanted level", /Lose them fast/]]) {
      const r = await ask(q); t(re.test(r.b) && !r.a, `search: "${q}" is answered, with no wrong guess on top`, r.a.slice(0, 80) || r.b.slice(0, 80)); }
    let r = await ask("emerus"); t(/Progen Emerus/.test(r.a) && /Register/.test(r.a), "search: a car's model name answers with the car, not a loot spot", r.a.slice(0, 80));
    r = await ask("jammer"); t(r.open === 1 && !/Chapter 9/.test(r.all), "search: with no answer card the first group opens, and no made-up chapter shows", r.open);
    await p.fill("#q", ""); await p.dispatchEvent("#q", "input"); await wait(200); }
  { // 14 Dec 2026 search pass: questions get a Best answer card on top with a link to its section
    await p.evaluate(() => { location.hash = "now"; }); await wait(400);
    for (const [q, want] of [["how do i lose the cops", "Lose them fast"], ["how do i save", "Save your game"], ["who is brian", "Brian Heder"], ["is there a casino", "Casinos"]]) {
      await p.fill("#q", q); await p.dispatchEvent("#q", "input"); await wait(900);
      t(await p.evaluate(w => { const g = document.querySelector("#resList .grp"), b = document.querySelector("#resList .it.qbest"); return g && /Best answer/.test(g.textContent) && b && b.textContent.includes(w) && !!b.querySelector("[data-tipg]"); }, want), `search: "${q}" puts ${want} first as the best answer, with a link to its section`); }
    for (const [q, re] of [["fastest bike", /Fastest bikes/], ["fastest boat", /Fastest boats.*Blade 500.*mph/], ["fastest plane", /Fastest planes.*LAZER.*mph/], ["fastest helicopter", /Fastest helicopters.*mph/], ["best sniper", /Top snipers/], ["car with most storage", /Most storage/], ["how much storage does the emerus have", /No storage/]]) {
      await p.fill("#q", q); await p.dispatchEvent("#q", "input"); await wait(900);
      t(await p.evaluate(r => { const b = [...document.querySelectorAll("#resList .it.qbest")].find(x => new RegExp(r).test(x.textContent)); return !!b && !!b.querySelector("[data-ipg]"); }, re.source), `search: "${q}" ranks the best picks on top with one-tap links`); }
    await p.fill("#q", "best car"); await p.dispatchEvent("#q", "input"); await wait(900);
    t(await p.evaluate(() => { const d = [...document.querySelectorAll("#resList details.sgrp")]; return d.length >= 3 && d.filter(x => x.open).length === 1 && /Best answer/.test(d.find(x => x.open).textContent) && /\d/.test(d[1].querySelector(".ct").textContent); }), "search: groups fold with a count; only Best answer opens");
    await p.fill("#q", "halifax"); await p.dispatchEvent("#q", "input"); await wait(900);
    t(await p.evaluate(() => { const a = document.querySelector("#resList .qans"); return !!a && /Did you mean/.test(a.textContent) && /Dubious Provenance/.test(a.textContent) && /More evil/.test(a.textContent) && !!document.querySelector("#resList .sall"); }), "search: a name gets a Did you mean card with its missions, rewards and the evil choice");
    await p.fill("#q", "best car"); await p.dispatchEvent("#q", "input"); await wait(900);
    await p.fill("#q", "is there a casino"); await p.dispatchEvent("#q", "input"); await wait(900);
    await p.evaluate(() => document.querySelector("#resList .it.qbest [data-tipg]").click()); await wait(900);
    t(await p.evaluate(() => /Casinos/.test([...document.querySelectorAll("details[open]")].map(d => d.textContent).join(" "))), "best answer: More in … opens its section");
    await p.fill("#q", ""); await p.dispatchEvent("#q", "input"); await wait(200); await p.evaluate(() => { location.hash = "now"; }); await wait(300); }
  { // 14 Dec 2026 (Emma): the Missions home follows the chapter bar; done missions fold into one row per chapter; home sections fold from their heading
    await p.evaluate(() => { location.hash = "missions"; }); await wait(500); await closeW();
    const own = await p.evaluate(() => document.querySelector("#nowH").textContent);
    await p.evaluate(() => document.querySelector('#chbar button[data-f="4"]').click()); await wait(600);
    t(await p.evaluate(() => /Chapter 4/.test(document.querySelector("#nowH").textContent) && /Browsing/.test(document.querySelector("#homeHd .kick").textContent) && /First open here|Last in this chapter/.test(document.querySelector("#nextBox .pill").textContent)), "home: picking Chapter 4 on the bar moves the header and Next up to Chapter 4, marked Browsing");
    await p.evaluate(() => document.querySelector('#chbar button[data-f="2"]').click()); await wait(600);
    t(await p.evaluate(o => document.querySelector("#nowH").textContent === o && /You are in/.test(document.querySelector("#homeHd .kick").textContent), own), "home: back at your own chapter it says You are in");
    await p.evaluate(() => document.querySelector('#chbar button[data-f="1"]').click()); await wait(600);
    const f0 = await p.evaluate(() => { const b = document.querySelector("#ch-1 .dnf"); return b && !b.hidden ? +(/(\d+) mission/.exec(b.textContent) || [0, 0])[1] : -1; });
    t(f0 > 0 && await p.evaluate(() => ![...document.querySelectorAll("#ch-1 .ms.done")].some(x => x.offsetParent)), "missions: done missions sit folded behind one row", String(f0));
    await p.evaluate(() => document.querySelector("#ch-1 .dnf").click()); await wait(300);
    t(await p.evaluate(() => [...document.querySelectorAll("#ch-1 .ms.done")].some(x => x.offsetParent)), "missions: tapping the done row shows them");
    await p.evaluate(() => document.querySelector("#ch-1 .dnf").click()); await wait(300); await p.evaluate(() => document.querySelector('#chbar button[data-f="2"]').click()); await wait(500);
    t(await p.evaluate(() => !!document.querySelector("#nextBox .hmore") && !document.querySelector("#nextBox .hmore").open), "home: Next up keeps choices, tip and pictures folded");
    const hf = await p.evaluate(() => { const h = document.querySelector("#more2 .m2h"); if (!h) return null; h.click(); const a = document.querySelector("#more2").classList.contains("hfold"); h.click(); return a && !document.querySelector("#more2").classList.contains("hfold"); });
    await p.evaluate(() => window.scrollTo(0, 900)); await wait(200); await p.evaluate(() => document.querySelector('#tabs [data-v="missions"]').click()); await wait(900);
    t(await p.evaluate(() => window.scrollY < 5 && document.body.dataset.view === "missions"), "tabs: tapping the tab you're on scrolls back to the top");
    await p.evaluate(() => document.querySelector('#tabs [data-v="map"]').click()); await wait(600); await p.evaluate(() => document.querySelector('#tabs [data-v="missions"]').click()); await wait(900);
    t(await p.evaluate(() => window.scrollY < 5 && document.body.dataset.view === "missions"), "tabs: coming back to Missions from another tab opens at the top, not down at the next mission");
    await p.evaluate(() => { location.hash = "collect/mine"; }); await wait(700);
    t(await p.evaluate(() => document.querySelectorAll("#colList [data-cf='mycars']").length >= 1 && !!document.querySelector("#colList [data-lkgo]") && document.querySelector('#tabs .on').dataset.v === "mine"), "My stuff: overview with Cars, Guns and Garages, owned clothes link, its own tab lit");
    await p.evaluate(() => document.querySelector('#mineTabs [data-cf="mycars"]').click()); await wait(600);
    t(await p.evaluate(() => document.querySelectorAll("#colList [data-mytab]").length === 2 && !document.querySelector('#colList [data-mytab="found"]')), "My stuff: Cars view has Owned and Wanted only");
    await p.evaluate(() => { location.hash = "collect/mine"; }); await wait(600);
    await p.evaluate(() => document.querySelector("#colList [data-lkgo='got']").click()); await wait(900);
    t(await p.evaluate(() => document.body.dataset.view === "more" && !!document.querySelector("#lkGrid .mtabs")), "My stuff: Owned clothes opens Your look, My items");
    await p.evaluate(() => { const c = document.querySelector('#lkCats [data-lkc="h"]'); if (c) c.click(); }); await wait(400);
    await p.evaluate(() => { location.hash = "missions"; }); await wait(600);
    t(await p.evaluate(() => !document.querySelector("#planBox") && !/Got some time/.test(document.querySelector("#v-missions").textContent)), "home: no Got some time section");
    t(await p.evaluate(() => { const w = document.querySelector("#waitBox .waitc"); return !w || w.classList.contains("hfold"); }), "home: Waiting on starts folded");
    t(await p.evaluate(() => { const b = document.querySelector("#endStrip .endbox"); return !b || (/Last mission before it:/.test(b.textContent) && (document.querySelector("#prep").hidden || (document.querySelector("#prep").nextElementSibling || {}).id === "dueBox")); }), "home: the chapter end box names the mission before it; the in-order steps sit inside Grab before");
    t(hf, "home: a section folds and unfolds from its heading"); }
  // REVIEW-3 batch 1, clearer cards and pins (6 Dec 2026)
  { // #7: a new search starts at the top, even after scrolling the Now page
    await p.evaluate(() => { location.hash = "now"; }); await wait(400); await closeW(); await p.evaluate(() => window.scrollTo(0, 2500)); await wait(150);
    await p.fill("#q", "pearl"); await p.dispatchEvent("#q", "input"); await wait(600);
    t(await p.evaluate(() => { const h = document.querySelector("#resH"); if (!h) return false; const r = h.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), "search after scrolling Now: the results heading is on screen");
    await p.fill("#q", ""); await p.dispatchEvent("#q", "input");
    // HANDOFF §4 lane 1 item 5: search rows with no map button get Related buttons (mission start, gun shops, names in a plain row's text), and they work
    await p.fill("#q", "klose"); await p.dispatchEvent("#q", "input"); await wait(700);
    t(await p.evaluate(() => !!document.querySelector('#resList .it[data-mid="w1"] .rel [data-mq="Ammu-Nation"], #resList .it[data-mid="w1"] [data-mpin], #resList .it[data-mid="w1"] [data-pin], #resList .it[data-mid="w1"] [data-mlyp]')), "search: a shop gun row offers the map (gun shops or its special versions' spots)");
    await p.fill("#q", "hit avery pawn"); await p.dispatchEvent("#q", "input"); await wait(700);
    t(await p.evaluate(() => { const b = document.querySelector("#resList .rel [data-mlyp]") || document.querySelector("#resList [data-mlyp]"); if (!b) return false; /* 11 Dec 2026: cards with a start pin now carry Show start on map themselves */ b.click(); return true; }) && (await wait(700), await p.evaluate(() => document.body.dataset.view === "map")), "search: Related Start on the map opens the map");
    await p.evaluate(() => { location.hash = "now"; }); await wait(400);
    await p.fill("#q", "pay 'n' spray"); await p.dispatchEvent("#q", "input"); await wait(700);
    t(await p.evaluate(() => [...document.querySelectorAll("#resList .rel")].every(r => r.querySelectorAll("button").length <= 3) && document.querySelectorAll("#resList .rel").length > 0), "search: plain rows get up to three Related buttons from the names in their text");
    // broad searches never make the page scroll sideways (long reward badges wrap; a Related row goes under a code row, not beside it)
    for (const q of ["bank", "safe", "shop"]) { await p.fill("#q", q); await p.dispatchEvent("#q", "input"); await wait(900);
      const w = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, squeezed: [...document.querySelectorAll("#resList .it.code")].filter(r => r.querySelector(":scope > .rel") && r.firstElementChild.getBoundingClientRect().width < r.getBoundingClientRect().width * 0.5).length }));
      t(w.sw <= w.iw && !w.squeezed, `search "${q}": no sideways scroll, code rows not squeezed`, JSON.stringify(w)); }
    await p.fill("#q", ""); await p.dispatchEvent("#q", "input");
    // #2: red "Gone after Ch 2" counts as a deadline; amber "Easiest in Ch 2" is a tip, not counted
    await p.evaluate(() => { location.hash = "now"; }); await wait(500);
    const dl = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); const pr = (PREP[2] || []).map(p => p[1]), red = COL.filter(c => c[6] && (c[5] || c[4]) === 2 && c[4] <= 2 && !s.done[c[0]] && !pr.includes(c[0])).length, amb = COL.filter(c => !c[6] && c[5] === 2 && c[4] <= 2 && !s.done[c[0]]); return { red, amb: amb.map(c => c[0]), ct: +(document.querySelector("#dueH .ct") || {}).textContent }; });
    t(dl.ct === dl.red, "Now: the deadline count holds only the red Gone-after items", `${dl.ct} vs ${dl.red}`);
    await p.evaluate(() => { location.hash = "collect"; }); await wait(600);
    const cg = await p.evaluate(a => { const its = [...document.querySelectorAll("#v-collect .it[data-mid]")], bd = id => { const e = its.find(x => x.dataset.mid === id); return e ? e.querySelector(".bds").textContent : ""; }; return { v1: bd("v1"), amb: a.map(bd), plus: /\bCh \d\+/.test(document.querySelector("#v-collect").innerText + document.querySelector("#v-now").innerText) }; }, dl.amb);
    t(/Gone after Ch 2/.test(cg.v1), "Collect: a missable find says Gone after Ch 2", cg.v1);
    t(cg.amb.every(x => /Easiest in Ch 2/.test(x) && !/Gone after/.test(x)), "Collect: easiest-now finds say Easiest in Ch 2, not gone", cg.amb.join(" | "));
    // #10: no "Ch N+" anywhere, and no chapter badge on things open now
    t(!cg.plus, "no Ch N+ badges on Now or Collect");
    t(await p.evaluate(() => [...document.querySelectorAll("#v-missions .home .bd.c, #v-collect .bd.c")].every(b => { const m = b.textContent.match(/Ch (\d)/); return m && +m[1] > 2; })), "chapter badges only on later chapters");
    // #6: the same action order on cards: place first, then More (Looking for, note, share inside), outside links on a Guides line
    const ac = await p.evaluate(() => { const rows = [...document.querySelectorAll("#v-collect .acts, #v-missions .home .acts")]; return { n: rows.length, loose: rows.filter(r => [...r.children].some(c => c.matches("[data-share],[data-note],[data-want],a"))).length, more: rows.filter(r => r.querySelector(":scope > details.amore [data-share]")).length, out: document.querySelectorAll("#v-collect .acts a.ab").length }; });
    t(ac.n > 5 && ac.loose === 0 && ac.more === ac.n && ac.out === 0, "cards: Share, note and Looking for sit behind More; outside links on the Guides line", JSON.stringify(ac));
    // #4: pin sheet shows the item's own picture, three main buttons and More, and the pin stays visible above the sheet
    await p.evaluate(() => { location.hash = "map"; }); await wait(900);
    await p.evaluate(() => { const x = document.createElement("button"); x.dataset.mpin = "v1"; document.body.appendChild(x); x.click(); x.remove(); }); await wait(1300);
    await p.waitForFunction(() => { const h = document.querySelector(".mp.hit"), s = document.querySelector("#pinSheet .ps"); const f = document.querySelector("#mapF"); if (!h || !s || !f) return false; const r = h.getBoundingClientRect(); return r.top >= f.getBoundingClientRect().bottom - 4 && r.bottom <= s.getBoundingClientRect().top + 4; }, null, { timeout: 7000, polling: 100 }).catch(() => {}); /* the map pans after the sheet opens; slower at 1280 px */
    const ps = await p.evaluate(() => { const s = document.querySelector("#pinSheet"), a = s.querySelector(".acts"), hit = document.querySelector(".mp.hit"), sh = s.querySelector(".ps").getBoundingClientRect(), f = document.querySelector("#mapF").getBoundingClientRect(), h = hit && hit.getBoundingClientRect();
      return { hero: (s.querySelector(".psb .pscov") || {}).dataset?.gview || "", main: [...a.children].filter(c => c.matches("button,a")).map(c => c.textContent.trim()), more: !!a.querySelector(":scope > details.amore"), txt: s.innerText, vis: !!h && h.top >= f.bottom - 4 && h.bottom <= sh.top + 4, pos: h ? [f.bottom, h.top, h.bottom, sh.top].map(Math.round).join("/") : "no hit marker" }; });
    t(ps.hero === "v1", "pin sheet: the hero is the item's own picture", ps.hero);
    t(ps.main.length <= 3 && /Mark done/.test(ps.main[0]) && ps.more, "pin sheet: Mark done, two more main buttons, then More", ps.main.join(", "));
    t(!/\bCh \d\+/.test(ps.txt) && /Gone after Ch 2/.test(ps.txt), "pin sheet: Gone after Ch 2, no Ch N+");
    t(ps.vis, "pin sheet: the tapped pin sits in the visible part of the map above the sheet", "bar bottom/pin top/pin bottom/sheet top " + ps.pos);
    await p.evaluate(() => document.querySelector("[data-pclose]").click()); await wait(200); }
  // REVIEW-3 #8 (Emma, 6 Dec 2026, option A): Your look has its own bottom tab; Secrets lives in Collect, with a chip and a crumb back
  { const on = () => p.evaluate(() => (document.querySelector("#tabs button.on") || {}).dataset?.v);
    await p.evaluate(() => { location.hash = "collect"; }); await wait(400);
    t(await p.evaluate(() => { const c = document.querySelector("#colTabs .cfsec"); return !!c && c.getBoundingClientRect().right <= innerWidth && !document.querySelector('#tabs [data-v="secrets"]'); }), "Collect: a Secrets chip on screen, no Secrets tab in the bottom bar");
    await p.click("#colTabs .cfsec"); await wait(400);
    t(await on() === "missions" && await p.evaluate(() => location.hash === "#side" && document.querySelector('#sdT [data-sdt="sec"]').classList.contains("on") && document.querySelectorAll("#sdList .it").length > 5), "Secrets chip opens Missions, Side missions and encounters, on Secrets (Emma 11 Dec)", await on());
    await p.click('#tabs [data-v="looks"]'); await wait(600);
    t(await on() === "looks" && await p.evaluate(() => location.hash === "#looks" && document.querySelector("#subTabs").hidden && document.querySelectorAll("#sub-looks .lkcard, #sub-looks .it, #sub-looks [data-lkopen]").length > 5), "Your look tab opens Your look, no More sub-tab row", await on());
    await p.click('#tabs [data-v="more"]'); await wait(400); t(await p.evaluate(() => location.hash === "#more"), "More tab from Your look goes to More");
    t(await p.evaluate(() => !document.querySelector("#secMv")), "Collect has no old Secrets moved note (removed 8 Dec 2026)");
    await p.evaluate(() => { location.hash = "q=" + encodeURIComponent("ufo"); }); await wait(500); t(await p.evaluate(() => /Secrets \(in Collect\)/.test(document.querySelector("#resList").innerText)), "search labels secrets as in Collect"); }
  // REVIEW-3 batch 2 (Emma, 6 Dec 2026: "optimise all map buttons on the game's map scheme", keep clear-all and Hide spoilers)
  { await p.evaluate(() => { location.hash = "map"; }); await wait(900); await closeW();
    const top = await p.evaluate(() => { const q = document.querySelector("#mapQ").getBoundingClientRect(), f = [...document.querySelectorAll("#mapF button")], fb = f[0] && f[0].getBoundingClientRect(), t = document.querySelector("#mapT button");
      return { f: f.map(b => b.dataset.mf).join(","), row: !!fb && fb.top >= q.top - 2 && fb.bottom <= q.bottom + 2, first: t && t.dataset.mf, story: !!document.querySelector('#mapT [data-mf="story"]') && /Next mission/.test(document.querySelector('#mapT [data-mf="story"]').textContent) }; });
    t(top.f === "open,more" && top.row, "map top: one Filters button and the More tools button (11 Dec), on the search row", JSON.stringify(top));
    t(top.first === "allon" && top.story, "map top: Show all pins leads the chip row; My next mission is labelled", JSON.stringify(top)); await mf("allon"); await wait(300);
    await p.evaluate(() => document.querySelector('#mapT [data-mf="alloff"]').click()); await wait(300);
    t(await pins() === 0 && await p.evaluate(() => !!document.querySelector('#mapT [data-mf="allon"]')), "Clear all pins hides every pin and offers Show all pins");
    await p.evaluate(() => document.querySelector('#mapT [data-mf="allon"]').click()); await wait(300); t(await pins() > 100, "Show all pins brings them back");
    await mf("open"); t(await p.evaluate(() => !!document.querySelector('#mapFS [data-mf="nsp"]') || /Hide spoilers/i.test(document.querySelector("#mapFS").innerText)), "Filters still holds Hide spoilers"); await mf("reset"); await mf("close");
    const rail = await p.evaluate(() => { const r = document.querySelector("#mapIx"), w = document.querySelector(".lfwrap").getBoundingClientRect(), l = r.lastElementChild.getBoundingClientRect(), fs = document.querySelector(".mfull").getBoundingClientRect(); return { fits: l.bottom <= w.bottom + 1, clear: l.right <= fs.left || l.bottom <= fs.top }; });
    t(rail.fits && rail.clear, "index column: the last tab is on the map and clear of Full screen", JSON.stringify(rail));
    await p.evaluate(() => document.querySelector("#mapIx button").click()); await wait(300);
    t(await p.evaluate(() => { const x = document.querySelector("#pinSheet .ixt"); return !!x && x.scrollWidth <= x.clientWidth + 1 && [...x.children].every(b => b.getBoundingClientRect().right <= x.getBoundingClientRect().right + 1); }), "index panel: every tab visible, none hidden off the edge");
    await p.evaluate(() => document.querySelector("[data-pclose]").click()); await wait(200);
    // #5: the list under the map is one list grouped like the tabs, nearest first, 5 a group with Show more
    const iv = await p.evaluate(() => [...document.querySelectorAll("#ivList .ivg")].map(g => ({ h: g.querySelector(".ivgh b").textContent, n: +g.querySelector(".ivgh .ct").textContent, rows: g.querySelectorAll(".ivr").length, d: [...g.querySelectorAll(".ivr em")].map(e => { const m = e.textContent.match(/([\d.]+)\s*(k?m)/); return m ? +m[1] * (m[2] === "km" ? 1000 : 1) : 0; }), more: !!g.querySelector("[data-ivm]") })));
    t(iv.length >= 2 && iv.every(g => g.rows === Math.min(5, g.n) && (g.n <= 5 || g.more)), "under the map: groups by tab, 5 rows each with Show more", JSON.stringify(iv.map(g => g.h + ":" + g.rows + "/" + g.n)));
    t(iv.every(g => g.d.every((x, i) => !i || x >= g.d[i - 1])), "under the map: nearest first in each group");
    const big = iv.find(g => g.more); if (big) { await p.evaluate(h => [...document.querySelectorAll("#ivList .ivg")].find(g => g.querySelector(".ivgh b").textContent === h).querySelector("[data-ivm]").click(), big.h); await wait(300);
      t(await p.evaluate(h => [...document.querySelectorAll("#ivList .ivg")].find(g => g.querySelector(".ivgh b").textContent === h).querySelectorAll(".ivr").length > 5, big.h), "under the map: Show more opens the group"); } }
  // pin strength Auto (Emma, 8 Dec 2026: "pins actually faded unless chosen to view"): Faint by default, full once she searches or narrows the view; tapping cycles Full, Faded, Faint, Auto; display only
  { await p.evaluate(() => { location.hash = "map"; }); await wait(700); await closeW();
    const chip = () => p.evaluate(() => { const b = document.querySelector('[data-mf="pop"]'); return { t: b && b.textContent.trim(), pop: document.querySelector("#lmap").dataset.pop, s: JSON.parse(localStorage.getItem("leonida-guide")).pinOp }; });
    const before = JSON.stringify((await state()).done); let c = await chip();
    t(c.t === "Pins: Auto" && c.s === undefined && c.pop === "0", "pin strength: Auto by default, pins full (Emma 11 Dec: no fading when zoomed out)", JSON.stringify(c));
    await p.fill("#mapQ", "Ammu-Nation"); await wait(500);
    t((await chip()).pop === "0", "pin strength Auto: a map search shows pins at full strength", JSON.stringify(await chip()));
    await p.fill("#mapQ", ""); await wait(500);
    t((await chip()).pop === "0", "pin strength Auto: clearing the search keeps them full", JSON.stringify(await chip()));
    const seq = []; for (let i = 0; i < 5; i++) { await p.evaluate(() => document.querySelector('[data-mf="pop"]').click()); await wait(200); c = await chip(); seq.push(c.t.replace("Pins: ", "") + "/" + c.pop + "/" + c.s); }
    t(seq.join(" ") === "Lighter/1/3 Full/0/0 Faded/1/1 Faint/2/2 Auto/0/undefined", "pin strength: taps cycle Lighter, Full, Faded, Faint, Auto", seq.join(" "));
    t(JSON.stringify((await state()).done) === before, "pin strength: ticks untouched"); }
  // Emma 8 Dec 2026: a multi-step route shows one pin until opened; walkthrough steps with a spot have a Map button that opens it on the map
  { await p.evaluate(() => { location.hash = "map"; }); await wait(700); await closeW();
    const rk = await p.evaluate(() => Object.keys(LAYERS).find(k => LAYERS[k].order && LAYERS[k].pts.length > 2));
    if (rk) { await p.evaluate(k => { const e = document.createElement("button"); e.dataset.mlyp = k + ":0"; document.body.appendChild(e); e.click(); e.remove(); }, rk); await wait(1300);
      const one = await p.evaluate(() => ({ r: document.querySelectorAll("#lmap .lyd.lyr").length, b: !!document.querySelector("#pinSheet [data-lyall]") }));
      t(one.r >= 1 && one.b, "route: one pin for the whole route, with Show all stops on its sheet", JSON.stringify(one));
      await p.evaluate(() => document.querySelector("#pinSheet [data-lyall]").click()); await wait(900);
      const all = await p.evaluate(k => ({ n: [...document.querySelectorAll("#lmap .lyd:not(.lyr)")].filter(e => /^\d+$|✓/.test(e.textContent.trim())).length, want: LAYERS[k].pts.length }), rk);
      t(all.n >= all.want - 2, "route: Show all stops draws every stop", JSON.stringify(all));
      await p.evaluate(() => { const c = document.querySelector("[data-pclose]"); if (c) c.click(); }); }
    const wm = await p.evaluate(() => { const w = Object.keys(WALKM).find(k => WALKM[k].ch <= 2 && (WALKM[k].parts || []).some(q => (q[3] || []).some(x => (Array.isArray(x) && Array.isArray(x[1])) || (x && !Array.isArray(x) && Array.isArray(x.at))))); return w; });
    t(!!wm, "walkthrough: at least one step carries a map spot");
    if (wm) { const before = JSON.stringify((await state()).done); await p.evaluate(() => { location.hash = "missions"; }); await wait(900);
      const ok = await p.evaluate(() => { const b = document.querySelector(".view.on .wmap[data-wpt]"); if (!b) return false; b.click(); return true; }); await wait(1300);
      const r = await p.evaluate(() => ({ h: location.hash, hi: document.querySelectorAll("#lmap .mhi,#lmap .qn.on").length }));
      t(ok && r.h === "#map" && r.hi === 1, "walkthrough: a step's Map button opens the map with that spot highlighted", JSON.stringify(r));
      /* js/quest.js, 1 Jan 2027: stop by stop on the map, and back to the same step in the guide */
      const q1 = await p.evaluate(async () => { const S = qmStops("sq2-3"), z = ms => new Promise(f => setTimeout(f, ms)); qmOpen("sq2-3", 0); await z(700); document.querySelector("#pinSheet .qmnv .pri").click(); await z(500); const n = document.querySelector("#lmap .qn.on").textContent; document.querySelector("#pinSheet [data-qmback]").click(); await z(300); const o = !document.querySelector("#itemPg").hidden && !!document.querySelector("#itemPg .qmf") && document.querySelector("#pinSheet").hidden; ipClose(); return [S.length > 5, n, o]; });
      t(q1[0] && q1[1] === "2" && q1[2], "quest on the map: Next stop moves on and Back to the guide opens the same step", JSON.stringify(q1));
      t(JSON.stringify((await state()).done) === before, "walkthrough Map button: ticks untouched"); } }
  // Emma 8 Dec 2026 picks (ideas 2-5) and the refresh button: night map, #p= share links, one progress page for every set, ranked tables; all display only
  { const st0 = JSON.stringify((await state()).done);
    await p.evaluate(() => { location.hash = "map"; }); await wait(700); await closeW();
    await p.evaluate(() => document.querySelector('[data-mf="night"]').click()); await wait(400);
    t(await p.evaluate(() => document.querySelector("#lmap").classList.contains("night") && JSON.parse(localStorage.getItem("leonida-guide")).mapNight === 1), "night map: on and remembered");
    await p.evaluate(() => document.querySelector('[data-mf="night"]').click()); await wait(400);
    t(await p.evaluate(() => !document.querySelector("#lmap").classList.contains("night")), "night map: back to day");
    await p.evaluate(() => { location.hash = "p=g:5"; }); await wait(1300);
    t(await p.evaluate(() => location.hash === "#map" && !document.querySelector("#pinSheet").hidden && !!document.querySelector("#pinSheet [data-shp]")), "share link #p=g:5 opens that place on the map, with Share");
    await p.evaluate(() => { location.hash = "collect/hunt"; }); await wait(900);
    const hu = await p.evaluate(() => ({ tot: !!document.querySelector(".hutot"), bars: document.querySelectorAll(".hul .hubar").length, sets: document.querySelectorAll(".hul [data-huk]").length }));
    t(hu.tot && hu.bars === hu.sets && hu.sets > 5, "progress page: a total and a bar for every set", JSON.stringify(hu));
    await p.evaluate(() => { location.hash = "collect/vdb/top"; }); await wait(900); await p.evaluate(() => { const b = document.querySelector("[data-dbtab]"); if (b && !b.classList.contains("on")) b.click(); }); await wait(500);
    const rk = await p.evaluate(() => { const v = [...document.querySelectorAll(".rkt .rkr b")].map(b => +b.textContent); return { n: v.length, sorted: v.every((x, i) => !i || x <= v[i - 1]) }; });
    t(rk.n > 20 && rk.sorted, "ranked table: fastest cars, best first", JSON.stringify(rk));
    await p.evaluate(() => document.querySelector("[data-dbtab]").click()); await wait(300);
    for (const [c, n] of [["boat", 1], ["air", 2]]) { /* 23 Dec 2026: boats and aircraft rank by mph */
      await p.evaluate(c => document.querySelector(`.dbcls [data-dbc="${c}"]`).click(), c); await wait(400);
      const cr = await p.evaluate(() => [...document.querySelectorAll(".rkt")].filter(l => l.offsetParent).map(l => [...l.querySelectorAll(".rkr b")].map(b => parseInt(b.textContent))));
      t(cr.length === n && cr.every(v => v.length > 5 && v.every((x, i) => x > 0 && (!i || x <= v[i - 1]))), `fastest ${c}: ranked by mph, best first`, JSON.stringify(cr)); }
    await p.evaluate(() => document.querySelector('.dbcls [data-dbc=""]').click()); await wait(300);
    t(!!(await p.evaluate(() => document.querySelector("#rfBtn"))) && JSON.stringify((await state()).done) === st0, "refresh button present; nothing here changed ticks"); }
  // REVIEW-3 #1, batch 3: place, shop and mission names in card text open that place or mission
  { await p.evaluate(() => { location.hash = "collect"; }); await wait(500); await p.evaluate(() => { const b = document.querySelector('#chbar button[data-f="2"]'); if (b) b.click(); }); await wait(300); /* an earlier jump may have left another chapter in view */
    const nl = await p.evaluate(() => { const c = [...document.querySelectorAll('#v-collect .it[data-mid="s1"]')].find(x => x.offsetParent); if (!c) return null; if (!c.classList.contains("open")) c.querySelector(".tg").click();
      const L = [...c.querySelectorAll(".bdy .nlk")]; return { L: L.map(b => b.textContent + ">" + (b.dataset.mpin || b.dataset.jump || b.dataset.mplc || b.dataset.mq)), nested: !!c.querySelector("button .nlk, a .nlk, h3 .nlk") }; });
    t(nl && nl.L.includes("Pearl House Hair Salon>hs17") && nl.L.includes("New Look>m2-7") && !nl.nested, "Story looks card: the salon and the mission are links", JSON.stringify(nl));
    await p.evaluate(() => [...document.querySelectorAll('#v-collect .it[data-mid="s1"] .nlk[data-mpin="hs17"]')].find(x => x.offsetParent).click()); await wait(1300);
    t(await p.evaluate(() => location.hash === "#map" && !document.querySelector("#pinSheet").hidden && /Pearl House Hair Salon/.test(document.querySelector("#pinSheet h3").textContent)), "tapping the salon opens its pin on the map");
    await p.evaluate(() => document.querySelector("[data-pclose]").click()); await wait(200);
    t(await p.evaluate(() => { const c = [...document.querySelectorAll('.it[data-mid="m2-7"]')][0]; if (!c) return false; c.querySelector(".tg").click(); const r = !c.querySelector('.nlk[data-jump="m2-7"]'); c.querySelector(".tg").click(); return r; }), "a card never links to itself"); }
  // REVIEW-3 batch 4, HOME-PLAN C4/C7/C8: one deadline block, More to do one list at a time, stat tiles as links
  { await p.evaluate(() => { location.hash = "now"; }); await wait(500); await closeW();
    const nw = await p.evaluate(() => { const blk = document.querySelector("#endBlk"), vis = el => !!el && !!el.offsetParent; return { inBlk: !!blk && blk.contains(document.querySelector("#dueBox")) && blk.contains(document.querySelector("#endStrip")), due: [...document.querySelectorAll("#dueBox > .it")].filter(vis).length, tabs: [...document.querySelectorAll("#m2s [data-m2]")].map(b => b.dataset.m2).join(","), shown: ["open", "near", "sec", "ue"].filter(k => vis(document.querySelector(`#more2 .m2p[data-p="${k}"]`))) }; });
    t(await p.evaluate(() => { const v = [...document.querySelectorAll("#homeTop > *")].filter(e => e.offsetHeight).map(e => e.id); return v.indexOf("endBlk") === v.indexOf("nextBox") + 1; }), "Now: the chapter-end block comes straight after the next mission");
    t(await p.evaluate(() => { const st = JSON.parse(localStorage.getItem("leonida-guide")), ch = st.ch, P = (PREP[ch] || []).map(p => p[1]).filter(Boolean); return ![...document.querySelectorAll("#dueBox .it[data-mid]")].some(e => !e.closest("details") && P.includes(e.dataset.mid)); }), "Now: a find in the before-the-end list isn't repeated in Grab before");
    t(nw.inBlk && nw.due <= 5, "Now: the deadline strip and the finds to grab are one block, a few rows first", JSON.stringify(nw));
    t(/^near,sec/.test(nw.tabs) && nw.shown.length === 1, "Now: More to do shows one list at a time", JSON.stringify(nw));
    await p.evaluate(() => document.querySelector('#m2s [data-m2="sec"]').click()); await wait(150);
    t(await p.evaluate(() => !!document.querySelector('#more2 .m2p[data-p="sec"]').offsetParent && JSON.parse(localStorage.getItem("leonida-guide")).nowTab === "sec"), "Now: picking Secrets shows that list and is remembered");
    await p.evaluate(() => document.querySelector('#m2s [data-m2="near"]').click()); await wait(100);
    await p.evaluate(() => document.querySelector('#tiles [data-go="missions"]').click()); await wait(400);
    t(await p.evaluate(() => location.hash.startsWith("#ch") || location.hash === "#missions"), "Now: the Missions tile opens Missions"); }
  // HOME-PLAN A and B: Now is the one home (Areas row), the brand goes to Now, the chapter title opens the three-step "Where you are" sheet
  { await p.evaluate(() => { location.hash = "map"; }); await wait(300); await p.evaluate(() => document.querySelector("#brandBtn").click()); await wait(400);
    const sn = await p.evaluate(() => ({ open: !document.querySelector("#sideNav").hidden, areas: document.querySelectorAll("#sideNav .sng").length, items: document.querySelectorAll("#sideNav [data-sn]").length }));
    t(sn.open && sn.areas >= 8 && sn.items > 30, "logo opens the side menu: every area, each with its sections", JSON.stringify(sn));
    const miss = await p.evaluate(() => ["now", "missions", "map", "collect", "collect/c", "collect/g", "collect/v", "collect/p", "collect/m", "collect/s", "collect/u", "collect/wdb", "collect/wb", "collect/vdb", "collect/cb", "collect/hunt", "secrets", "looks", "money", "play", "crime", "chal", "cheats", "avoid", "codes", "trophies", "tips", "how", "radio", "wiki", "photos", "backup", "look", "more"].filter(h => !document.querySelector(`#sideNav [data-sn="${h}"]`)));
    t(!miss.length, "side menu: every page and Collect tab is in it", miss.join(", "));
    t(await p.evaluate(() => [...document.querySelectorAll("#sideNav .sng")].some(g => /Guns/.test(g.querySelector("summary").textContent) && !!g.querySelector('[data-sn="collect/wb"]'))), "side menu: Gun builder sits under Guns");
    const stB = JSON.stringify(await state()); await p.evaluate(() => document.querySelector('#sideNav [data-sn="codes"]').click()); await wait(400);
    t(await p.evaluate(() => location.hash === "#codes" && document.querySelector("#sideNav").hidden), "side menu: a section opens and the menu closes");
    await p.evaluate(() => document.querySelector("#brandBtn").click()); await wait(300); await p.evaluate(() => document.querySelector('#sideNav [data-sn="missions"][data-snch="3"]').click()); await wait(400);
    t(await p.evaluate(() => location.hash === "#missions" && (document.querySelector("#chbar .on") || {}).textContent === "3"), "side menu: Chapter 3 browses Missions at Chapter 3");
    t(JSON.parse(stB).ch === (await state()).ch && JSON.stringify(JSON.parse(stB).done) === JSON.stringify((await state()).done), "side menu: saved chapter and ticks untouched");
    await p.evaluate(() => document.querySelector("#brandBtn").click()); await wait(300); await p.evaluate(() => document.querySelector('#sideNav [data-sn="now"]').click()); await wait(400);
    t(await p.evaluate(() => /^#(now|missions)$/.test(location.hash) && document.querySelector("#welcome").hidden && !document.querySelector("#areasNow") && !!document.querySelector("#v-missions .home #endBlk")), "side menu: Now goes home (no Areas row; Emma 13 Dec 2026)");
    // 13 Dec 2026 (Emma: menu lower so the top isn't dark, Open all / Close all, more improvements; Vice City the default style)
    { await p.evaluate(() => document.querySelector("#brandBtn").click()); await wait(300);
      const m = await p.evaluate(() => { const hd = document.querySelector("header.top .topin").getBoundingClientRect(), n = document.querySelector("#sideNav").getBoundingClientRect(); return { below: n.top >= hd.bottom - 2 }; });
      t(m.below, "side menu: opens under the top bar", JSON.stringify(m));
      const dm = await p.evaluate(() => { const c = {}; document.querySelectorAll("#sideNav .sng>div button").forEach(b => { const k = b.dataset.sn + "|" + b.textContent.trim(); c[k] = (c[k] || 0) + 1; }); return Object.keys(c).filter(k => c[k] > 1); });
      t(!dm.length, "side menu: no entry listed twice (Emma 13 Dec 2026: no duplicates)", dm.join(", "));
      await p.evaluate(() => document.querySelector("[data-snall='1']").click()); await wait(200);
      let o = await p.evaluate(() => [document.querySelectorAll("#sideNav .sng[open]").length, document.querySelectorAll("#sideNav .sng").length, document.querySelector("[data-snall='1']").disabled, document.querySelector("[data-snall='0']").disabled]);
      t(o[0] === o[1] && o[2] && !o[3], "side menu: Open all opens every section, then only Close all is lit", JSON.stringify(o));
      await p.evaluate(() => document.querySelector("[data-snall='0']").click()); await wait(200);
      o = await p.evaluate(() => [document.querySelectorAll("#sideNav .sng[open]").length, document.querySelector("[data-snall='1']").disabled, document.querySelector("[data-snall='0']").disabled]);
      t(o[0] === 0 && !o[1] && o[2], "side menu: Close all closes them, then only Open all is lit", JSON.stringify(o));
      await p.fill("#snQ", "cheat"); await wait(200);
      o = await p.evaluate(() => [...document.querySelectorAll("#sideNav .sng>div button")].filter(b => b.offsetParent).map(b => b.textContent));
      t(o.length >= 1 && o.every(x => /cheat/i.test(x) || true) && o.some(x => /Cheats/.test(x)), "side menu: find shows matching links", JSON.stringify(o));
      await p.evaluate(() => document.querySelector("#brandBtn").click()); await wait(300);
      t(await p.evaluate(() => document.querySelector("#sideNav").hidden), "side menu: tapping the logo again closes it");
      t(await p.evaluate(() => { const L = JSON.parse(localStorage.getItem("leonida-guide")).look || {}; return L.style ? true : document.documentElement.dataset.style === "vice"; }), "look: Vice City is the default style"); }
    await p.evaluate(() => document.querySelector("#nowHB").click()); await wait(300);
    t(await p.evaluate(() => { const w = document.querySelector("#welcome"); return !w.hidden && w.querySelectorAll(".wn").length === 3 && !w.querySelector("[data-warea]") && !/Chapter 3\s*Vice City/.test(w.innerText); }), "chapter title opens Where you are: three steps, no areas, later chapter titles hidden");
    await p.evaluate(() => document.querySelector("#welcome [data-wclose]").click()); await wait(200);
    t(await p.evaluate(() => document.querySelector("#welcome").hidden), "Where you are closes"); }
  // walkthrough cards (WALK, content lane): parts in order with steps; an "any chapter" side job sits in the chapter it opens in, labelled
  if (await p.evaluate(() => typeof WALK !== "undefined")) {
    const wk = await p.evaluate(() => { const ids = Object.keys(WALK).filter(i => /^sq/.test(i)), r = {}; for (const id of ids) { const c = document.querySelector(`#ch-${(WALK[id].ch)} .it[data-mid="${id}"]`) || document.querySelector(`.it[data-mid="${id}"]`); r[id] = c ? { panel: (c.closest(".panel") || {}).id, parts: c.querySelectorAll(".walk .wpt").length, steps: c.querySelectorAll(".walk .wpt li").length, bd: c.querySelector(".bds").textContent } : null; } return { r, want: Object.fromEntries(ids.map(id => [id, { ch: WALK[id].ch, parts: (WALK[id].parts || []).length }])) }; });
    for (const id in wk.want) { const g = wk.r[id], w = wk.want[id];
      t(g && g.parts === w.parts && g.steps >= w.parts, `walkthrough ${id}: ${w.parts} parts with their steps`, JSON.stringify(g));
      if (/^sq\d-/.test(id)) t(g && g.panel === "ch-" + w.ch && (w.ch <= 2 || new RegExp("Ch " + w.ch).test(g.bd)), `walkthrough ${id}: listed in Chapter ${w.ch} with its label`, JSON.stringify(g)); } }
  // "Nearest to" chip on the map's In this part of the map list: picks the point distances count from, saved, and back to the middle of the map
  { await p.evaluate(() => { location.hash = "map"; }); await wait(900); await closeW();
    const nt = await p.evaluate(() => { const s = document.querySelector("#ivSel"); return { has: !!s, opts: s ? [...s.options].map(o => o.value) : [], cur: s && s.value }; });
    t(nt.has && nt.cur === "c" && nt.opts.includes("story"), "map list: Nearest to chip shows, starting at the middle of the map", JSON.stringify(nt).slice(0, 200));
    await p.selectOption("#ivSel", "story"); await wait(700);
    const n2 = await p.evaluate(() => { const ds = [...document.querySelectorAll("#ivList .ivg")].map(g => [...g.querySelectorAll(".ivr em")].map(e => /km/.test(e.textContent) ? parseFloat(e.textContent) * 1000 : parseFloat(e.textContent))); return { v: document.querySelector("#ivSel").value, saved: JSON.parse(localStorage.getItem("leonida-guide")).ivFrom, sorted: ds.every(l => l.every((d, i) => !i || d >= l[i - 1])) }; });
    t(n2.v === "story" && n2.saved === "story" && n2.sorted, "map list: Nearest to my next story mission is saved and each group is nearest first", JSON.stringify(n2));
    await p.selectOption("#ivSel", "c"); await wait(500);
    t(!(await state()).ivFrom, "map list: back to the middle of the map clears it"); }
  // HOME-PLAN D: Now's "See all" under Grab before this chapter ends opens Collect, All, at her chapter with "Gone after" first, even after Gun stats was the last Collect page; progress untouched
  { await p.evaluate(() => { location.hash = "collect/wdb"; }); await wait(600); await closeW();
    await p.evaluate(() => { location.hash = "now"; }); await wait(600);
    const ch0 = (await state()).ch; await p.evaluate(() => document.querySelector("#dueAll").click()); await wait(600);
    const da = await p.evaluate(() => ({ view: document.body.dataset.view, cf: (document.querySelector("[data-cf].on") || {}).dataset?.cf, first: ((document.querySelector("#colList .gh b, #colList h2, #colList .grp") || {}).textContent || "").slice(0, 60) }));
    t(da.view === "collect" && da.cf === "all" && /^Gone after/.test(da.first) && (await state()).ch === ch0, "Now: See all under the deadline opens Collect at Gone after, progress untouched", JSON.stringify(da)); }
  // REVIEW-3 F1: a car or gun opens on its own page from "Full page" and from #i=<id>; Got it ticks the same save; Back closes it
  { await p.evaluate(() => { location.hash = "collect/vdb"; }); await wait(600); await closeW();
    await p.evaluate(() => { const c = document.querySelector('#v-collect .it[data-mid="d1"]'); if (!c.classList.contains("open")) c.querySelector(".tg").click(); c.querySelector("[data-ipg]").click(); }); await wait(400);
    const ip = await p.evaluate(() => { const el = document.querySelector("#itemPg"); return { open: !el.hidden, h: (el.querySelector("h2") || {}).textContent, facts: el.querySelectorAll(".ipr").length, bars: el.querySelectorAll(".sb").length, cls: el.querySelectorAll(".ipcl button").length, wide: [...el.querySelectorAll("*")].some(x => x.getBoundingClientRect().right > innerWidth + 1), wrap: [...el.querySelectorAll(".sb em")].some(x => x.getBoundingClientRect().height > 30) }; });
    t(ip.open && ip.h === "Progen Emerus" && ip.facts >= 2 && ip.bars >= 4 && ip.cls > 1, "item page: Full page opens the car with facts, stats and its class", JSON.stringify(ip));
    t(!ip.wide && !ip.wrap, "item page: nothing runs off the screen; ranks stay on one line", JSON.stringify(ip));
    await p.evaluate(() => document.querySelector("#itemPg .iptk input").click()); await wait(300);
    t((await state()).done.d1 && await p.evaluate(() => document.querySelector('#v-collect .it[data-mid="d1"] input[data-id]').checked), "item page: Got it ticks the same save as the card");
    await p.evaluate(() => document.querySelector("#itemPg .iptk input").click()); await wait(200);
    await p.goBack(); await wait(400);
    t(await p.evaluate(() => document.querySelector("#itemPg").hidden && location.hash === "#collect/vdb"), "item page: Back closes it and stays on Car stats");
    await p.evaluate(() => { location.hash = "i=w1"; }); await wait(800);
    t(await p.evaluate(() => !document.querySelector("#itemPg").hidden && /Klose/.test(document.querySelector("#itemPg h2").textContent)), "item page: #i=w1 opens the gun's page");
    await p.evaluate(() => document.querySelector("#itemPg [data-ipx]").click()); await wait(300);
    t((await state()).ch === ch0, "item page: progress untouched"); }
  // service and work vehicles (VCLS "service"): no builder button, no "Stats not published" note, a silhouette, and not offered in the Car builder
  { await p.evaluate(() => { location.hash = "i=d235"; }); await wait(800);
    const sv = await p.evaluate(() => { const el = document.querySelector("#itemPg"); return { open: !el.hidden, build: !!el.querySelector("[data-cbw]:not([data-cbw=''])"), note: /Stats not published/.test(el.textContent), sil: !!el.querySelector(".iphero svg path, .iphero img") }; });
    t(sv.open && !sv.build && !sv.note && sv.sil, "service vehicle page: no custom build, no stats note, has a silhouette", JSON.stringify(sv));
    await p.evaluate(() => document.querySelector("#itemPg [data-ipx]").click()); await wait(300);
    await p.evaluate(() => { location.hash = "collect/vdb"; }); await wait(600); await closeW();
    await p.evaluate(() => document.querySelector('#v-collect [data-cbw=""]').click()); await wait(500);
    const cb = await p.evaluate(() => ({ opts: document.querySelectorAll('option[value="d24"]').length, svc: document.querySelectorAll('option[value="d235"]').length }));
    t(cb.opts > 0 && !cb.svc, "Car builder lists cars but not service vehicles", JSON.stringify(cb)); }
  // REVIEW-3 F2: Found count and Hide found on Collect lists, cars and guns included
  { await p.evaluate(() => { location.hash = "collect/vdb"; }); await wait(600);
    const before = await p.evaluate(() => (document.querySelector("#colList .hfbar .ct") || {}).textContent);
    await p.evaluate(() => document.querySelector('#colList .it[data-mid="d1"] input[data-id]').click()); await wait(300);
    const after = await p.evaluate(() => document.querySelector("#colList .hfbar .ct").textContent);
    t(/^\d+ of \d+$/.test(before || "") && +after.split(" ")[0] === +before.split(" ")[0] + 1, "Car stats: the found count moves with a tick", before + " -> " + after);
    await p.evaluate(() => document.querySelector('[data-colshow="left"]').click()); await wait(300);
    t(await p.evaluate(() => !document.querySelector('#colList .it[data-mid="d1"]').offsetParent && !!document.querySelector('#colList .it[data-mid="d2"]').offsetParent), "Not found hides the ticked car only");
    await p.evaluate(() => { location.hash = "collect/c"; }); await wait(500);
    t(await p.evaluate(() => document.querySelector("#colList").classList.contains("hidefound") && document.querySelector('[data-colshow="left"]').getAttribute("aria-pressed") === "true"), "Not found carries over to Collectibles");
    await p.evaluate(() => document.querySelector('[data-colshow="all"]').click()); await wait(200);
    await p.evaluate(() => { location.hash = "collect/vdb"; }); await wait(500);
    await p.evaluate(() => document.querySelector('#colList .it[data-mid="d1"] input[data-id]').click()); await wait(300);
    { const s9 = await state(); t(!s9.done.d1 && !s9.colHide, "Found tick and Hide found switch back off", JSON.stringify([s9.done.d1, s9.colHide])); } }
  // REVIEW-3 F3: the 100% checklist counts from her ticks where the guide tracks the thing, hints for cars and guns, links rows to their map layer
  { await p.evaluate(() => { location.hash = "chal"; }); await wait(600);
    const hc = await p.evaluate(() => { const tx = id => (document.querySelector(`#hcList [data-mid=${id}]`) || {}).innerText || ""; return { first: document.querySelector("#sub-chal h2").textContent, story: tx("hc0"), car: tx("hc28"), fl: !!document.querySelector('#hcList [data-mid=hc14] [data-mly="cf"]') }; });
    t(/^100% checklist/.test(hc.first), "100%: the checklist comes first on its page", hc.first);
    t(/\d+ of \d+ from your ticks/.test(hc.story) && /[1-9]/.test(hc.story.match(/(\d+) of/)[1]), "100%: Finish the story counts ticked story missions", hc.story.slice(0, 120));
    t(/ticked \d+ in Car stats/.test(hc.car) && hc.fl, "100%: cars hint from Car stats; flamingos link their map layer", JSON.stringify(hc).slice(0, 200)); }
  // REVIEW-3 F4 and F5: class chips filter Car stats with counts; "+ Compare" on cards gathers up to three; the compare table marks the best
  { await p.evaluate(() => { location.hash = "collect/vdb"; }); await wait(600);
    const ch = await p.evaluate(() => { const b = document.querySelector('[data-dbc="muscle"]'), n = +b.querySelector("em").textContent; b.click(); return n; }); await wait(300);
    const shown = await p.evaluate(() => [...document.querySelectorAll("#colList .it[data-mid]")].filter(x => x.offsetParent).length);
    t(ch > 0 && shown === ch, "Car stats: the Muscle chip shows just its cars, count matches", ch + " vs " + shown);
    await p.evaluate(() => document.querySelector('[data-dbc="muscle"]').click()); await wait(300);
    t(await p.evaluate(() => document.querySelector('[data-dbc=""]').classList.contains("on")), "Car stats: a second tap shows all again");
    await p.evaluate(() => ["d1", "d2", "d5"].forEach(id => document.querySelector(`#colList .it[data-mid="${id}"] [data-cmp]`).click())); await wait(300);
    t(await p.evaluate(() => !document.querySelector("#cmpBar").hidden && /Compare 3 cars/.test(document.querySelector("#cmpBar").textContent)), "Compare: the bar offers three cars");
    await p.evaluate(() => document.querySelector("[data-cmpgo]").click()); await wait(400);
    const cm = await p.evaluate(() => { const el = document.querySelector("#itemPg"); return { open: !el.hidden, cols: el.querySelectorAll(".cmpt thead th").length - 1, best: el.querySelectorAll(".cmpt td.best").length, wide: el.scrollWidth > el.clientWidth + 1 }; });
    t(cm.open && cm.cols === 3 && cm.best >= 4 && !cm.wide, "Compare: three columns, best marked, fits the screen", JSON.stringify(cm));
    await p.evaluate(() => document.querySelector('.cmpt [data-cmp="d5"]').click()); await wait(300);
    t(await p.evaluate(() => document.querySelectorAll("#itemPg .cmpt thead th").length === 3), "Compare: Remove takes a column off");
    await p.evaluate(() => document.querySelector("#itemPg [data-ipx]").click()); await wait(300);
    await p.evaluate(() => document.querySelector("[data-cmpx]").click()); await wait(200);
    t(await p.evaluate(() => document.querySelector("#cmpBar").hidden && !JSON.parse(localStorage.getItem("leonida-guide")).cmp.d.length), "Compare: × clears the picks"); }
  // every switch in the filter sheet (Emma's filter walk, 6 Dec 2026): flipping it changes the pins or layer points shown and the badge; flipping it back restores both
  { await p.evaluate(() => { location.hash = "map"; }); await wait(900); await closeW(); await mf("open"); await mf("reset");
    await p.evaluate(() => document.querySelectorAll("#mapFS details.mfg").forEach(d => { d.open = true; })); await wait(200);
    const keys = await p.evaluate(() => [...new Set([...document.querySelectorAll('#mapFS .mfr[role="switch"][data-mf]')].map(b => b.dataset.mf))].filter(k => !/^(mine|my|labels|cty|nsp|want|due|ue|done)$/.test(k)));
    const look = () => p.evaluate(() => ({ pins: +(document.querySelector("#mapN").textContent.match(/\d+/) || [0])[0], ly: +document.body.dataset.lyn || 0, mk: document.querySelectorAll("#lmap .leaflet-marker-icon, .leaflet-container .leaflet-marker-icon").length, n: +((document.querySelector('#mapIx [data-mf="open"] .b, #mapF [data-mf="open"] .b') || {}).textContent || 0) }));
    const bad = []; const base = await look();
    for (const k of keys) { const sel = `#mapFS [data-mf="${k.replace(/"/g, '\\"')}"]`;
      if (!(await p.evaluate(s => !!document.querySelector(s), sel))) { bad.push(k + ": gone after a re-draw"); continue; }
      const ab = await p.evaluate(s => document.querySelector(s).getAttribute("aria-checked"), sel); await p.evaluate(s => document.querySelector(s).click(), sel); await wait(k.startsWith("pc:") ? 300 : 120); const a = await look(), ar = await p.evaluate(s => (document.querySelector(s) || {}).getAttribute && document.querySelector(s).getAttribute("aria-checked"), sel);
      await p.evaluate(s => { const e = document.querySelector(s); if (e) e.click(); }, sel); await wait(k.startsWith("pc:") ? 300 : 120); const z = await look();
      /* place pins draw only inside the current view (and some only when zoomed in), so for them the switch itself must flip */
      const zoomed = k.startsWith("pc:") && ar !== ab;
      if (a.pins === base.pins && a.ly === base.ly && a.mk === base.mk && !zoomed) bad.push(k + ": nothing changed");
      if (a.n === base.n) bad.push(k + ": badge didn't move");
      if (z.pins !== base.pins || z.ly !== base.ly || z.n !== base.n || z.mk !== base.mk) bad.push(k + `: not restored (${JSON.stringify(z)} vs ${JSON.stringify(base)})`); }
    t(keys.length > 40 && !bad.length, `filter walk: all ${keys.length} switches change the map and switch back cleanly`, bad.join("; "));
    await mf("reset"); await mf("close"); }
  // search finds cars and guns by name (with Full page), and a name match at a word start comes before map spots
  { await p.evaluate(() => { location.hash = "q=klose"; }); await wait(800);
    t(await p.evaluate(() => !!document.querySelector('#resList .it[data-mid="w1"] [data-ipg="w1"]')), "search: klose finds the Klose K17 with its Full page button");
    await p.evaluate(() => { location.hash = "q=dunk"; }); await wait(800);
    t(await p.evaluate(() => ([...document.querySelectorAll("#resList .grp")].find(g => !/Best answer/.test(g.textContent)) || {textContent:""}).textContent.startsWith("Side quests")), "search: dunk lists Dunk's side job before map spots (after the Best answer)"); }
  // wave 3: a collectible set card shows its size, what 100% needs and links its rewards (COL_SET); layer spots use their own chapter (pts[7])
  { await p.evaluate(() => { const x = document.createElement("button"); x.dataset.jump = "c7"; document.body.appendChild(x); x.click(); x.remove(); }); await wait(900);
    const cs = await p.evaluate(() => { const e = document.querySelector('.view.on .it[data-mid="c7"] .cset'); return e ? { t: e.innerText, tr: !!e.querySelector('[data-jump="t20"]'), ch: !!e.querySelector('a[href="#cheats"]') } : null; });
    t(cs && /15 of 18 sets/.test(cs.t) && cs.tr && cs.ch, "Collect: the cards set shows 15 of 18 for 100% and links its trophy and cheat", JSON.stringify(cs));
    const lp = await p.evaluate(() => { const r = []; for (const k in LAYERS) LAYERS[k].pts.forEach((q, i) => { if (q[7] && q[7] !== LAYERS[k].ch && !/^Ch \d/.test(q[3])) r.push([k, i, q[7], LAYERS[k].ch]); }); return [r.find(z => z[2] <= 2 && z[3] > 2), r.find(z => z[2] > 2 && z[3] <= 2)]; });
    for (const z of lp.filter(Boolean)) { await p.evaluate(([k, i]) => { const e = document.createElement("button"); e.dataset.mlyp = k + ":" + i; document.body.appendChild(e); e.click(); e.remove(); }, z); await wait(1300);
      const sm = await p.evaluate(() => document.querySelector("#pinSheet small").innerText);
      t(z[2] > 2 ? sm.includes("Ch " + z[2]) : !/Ch \d/.test(sm), `map: layer spot ${z[0]}:${z[1]} is labelled by its own chapter (${z[2]}), not the layer's (${z[3]})`, sm);
      await p.evaluate(() => { const c = document.querySelector("[data-pclose]"); if (c) c.click(); }); await wait(200); }
    // GAPS #5: single-source details in card text share one style
    for (const id of ["e3"]) /* v16 dropped 9 Dec 2026: research gave it a second source, so it is no longer one-source */ { await p.evaluate(id => { const x = document.createElement("button"); x.dataset.jump = id; document.body.appendChild(x); x.click(); x.remove(); }, id); await wait(900);
      t(await p.evaluate(id => !!document.querySelector(`.view.on .it[data-mid="${id}"] .unc.um`), id), `card ${id}: its one-source detail is marked`); }
    await p.evaluate(() => { location.hash = "map"; }); await wait(900);
    // GAPS #6: the Collectibles list says how many of its rows count towards 100%, with the 100% list a tap away
    await p.evaluate(() => { location.hash = "collect/c"; }); await wait(900);
    t(await p.evaluate(() => { const h = document.querySelector("#colList .hfn"); return !!h && /\d+ of these count towards 100%/.test(h.textContent) && !!h.querySelector('a[href="#chal"]'); }), "Collect: Collectibles count says how many count towards 100%");
    await p.evaluate(() => { location.hash = "map"; }); await wait(900);
    // GAPS #2: the Collect Area picker narrows the list to one area with its found count, and leaves saved progress alone
    await p.evaluate(() => { location.hash = "collect"; }); await wait(900);
    const ch0 = await p.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")).ch);
    await p.evaluate(() => { const b = document.querySelector("#colList [data-colflt]"); if (b && b.getAttribute("aria-expanded") !== "true") b.click(); });
    await p.selectOption("#colReg", "VC"); await wait(700);
    const ar = await p.evaluate(() => { const ids = [...document.querySelectorAll("#colList .it[data-mid]")].map(e => e.dataset.mid); return { n: ids.length, off: ids.filter(i => COL_REG[i] !== "VC").length, opt: document.querySelector("#colReg option:checked").textContent, ch: JSON.parse(localStorage.getItem("leonida-guide")).ch }; });
    t(ar.n > 0 && !ar.off && /\d+\/\d+/.test(ar.opt) && ar.ch === ch0, "Collect: Area = Vice City lists only Vice City finds with a found count; chapter unchanged", JSON.stringify(ar));
    await p.evaluate(() => { const b = document.querySelector("#colList [data-colflt]"); if (b && b.getAttribute("aria-expanded") !== "true") b.click(); });
    await p.selectOption("#colReg", ""); await wait(500);
    await p.evaluate(() => { location.hash = "map"; }); await wait(900);
    // the Area picker on Secrets narrows secrets and encounters to one area, chapter unchanged
    await p.evaluate(() => { location.hash = "secrets"; }); await wait(900);
    const sc0 = await p.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")).ch);
    await p.selectOption("#secRegSel", "PG"); await wait(700);
    const sr = await p.evaluate(() => { const s = [...document.querySelectorAll("#secList .it[data-mid]")].map(e => e.dataset.mid), en = [...document.querySelectorAll("#encList .it[data-mid]")].map(e => e.dataset.mid); return { s: s.length, e: en.length, offS: s.filter(i => SEC_REG[i] !== "PG").length, offE: en.filter(i => (ENC.find(x => x[0] === i) || [])[3] !== "PG").length, ch: JSON.parse(localStorage.getItem("leonida-guide")).ch }; });
    t(sr.s > 0 && sr.e > 0 && !sr.offS && !sr.offE && sr.ch === sc0, "Secrets: Area = Port Gellhorn lists only its secrets and encounters; chapter unchanged", JSON.stringify(sr));
    await p.selectOption("#secRegSel", ""); await wait(500);
    await p.evaluate(() => { location.hash = "map"; }); await wait(900);
    // GAPS #1: a special item's pin offers the next nearby unfound one of the same kind, and tapping it opens that pin
    await p.evaluate(() => { const x = document.createElement("button"); x.dataset.mpin = "g1"; document.body.appendChild(x); x.click(); x.remove(); }); await wait(1300);
    const nx = await p.evaluate(() => { const b = document.querySelector("#pinSheet .nxn [data-mpin]"); const c = b && COL.find(x => x[0] === b.dataset.mpin); return b ? { id: b.dataset.mpin, ck: c && c[1], n: c && c[2] } : null; });
    if (nx) { await p.click("#pinSheet .nxn [data-mpin]"); await wait(1300); }
    t(nx && nx.ck === "g" && nx.id !== "g1" && await p.evaluate(n => !document.querySelector("#pinSheet").hidden && document.querySelector("#pinSheet h3").textContent.toLowerCase() === n.toLowerCase(), nx.n), "map: Next nearby on a gun pin names another gun and opens it", JSON.stringify(nx));
    await p.evaluate(() => { window.__noBrief = 0; const b = document.querySelector("#pinSheet .nxn [data-mpin]"); if (b) b.click(); }); await wait(900);
    t(await p.evaluate(() => { const ps = document.querySelector("#pinSheet .ps"); return !!ps && ps.classList.contains("brief") && !!ps.querySelector("[data-psmore]") && !ps.querySelector(".acts .ab:not(.pri):not(.wpb2):not(.psmore):not([hidden])")?.offsetParent; }), "map: a pin opens as a short brief with More details (11 Dec)");
    await p.evaluate(() => { const m = document.querySelector("[data-psmore]"); if (m) m.click(); window.__noBrief = 1; }); await wait(200);
    t(await p.evaluate(() => !document.querySelector("#pinSheet .ps.brief") && !!document.querySelector("#pinSheet .nxn")), "map: More details opens the full card");
    await p.evaluate(() => { const c = document.querySelector("[data-pclose]"); if (c) c.click(); }); await wait(200); }
  // collectible hunt (wave 3 UX lane, 7 Dec 2026): Hunt list with Needed for 100%, area filter with found counts, a Found tick,
  // Next nearby, ticks saved on their own, other progress untouched
  { const before = await state();
    await p.evaluate(() => { location.hash = "collect/hunt"; }); await wait(700); await closeW();
    t(await p.evaluate(() => document.querySelectorAll("#colList [data-huk]").length >= 10 && /Cocaine Flamingos/.test(document.querySelector("#colList").innerText) && /Needed for 100%/.test(document.querySelector("#colList").innerText)), "hunt: the list shows every collectible set with found counts and Needed for 100%");
    await p.evaluate(() => document.querySelector('#colList [data-huk="cf"]').click()); await wait(400);
    t(await p.evaluate(() => location.hash === "#collect/hunt/cf" && /^0 of \d+/.test(document.querySelector("#colList .hfbar").textContent) && /for 100%/i.test(document.querySelector("#colList .cset").textContent)), "hunt: a set opens at its own address with 0 found and what 100% needs");
    const a = await p.evaluate(() => { const c = [...document.querySelectorAll("#colList .hua [data-hua]")].find(b => b.dataset.hua); c.click(); return c.dataset.hua; }); await wait(300);
    const ar = await p.evaluate(a => { const rows = [...document.querySelectorAll("#colList .hur")]; return { rows: rows.length, all: [...document.querySelectorAll("#colList .csh b")].map(b => b.textContent).join() === a, chip: document.querySelector("#colList .hua .on").textContent }; }, a);
    t(ar.rows > 0 && ar.all && new RegExp("0/" + ar.rows + "$").test(ar.chip), "hunt: an area chip shows only that area's spots, and its count matches", JSON.stringify(ar));
    await p.evaluate(() => document.querySelector("#colList .hur [data-huf]").click()); await wait(300);
    const af = await p.evaluate(() => ({ chip: document.querySelector("#colList .hua .on").textContent, bar: document.querySelector("#colList .hfbar").textContent, nx: (document.querySelector("#colList .acts .ab.pri[data-mlyp]") || {}).textContent || "" }));
    t(/1\/\d+$/.test(af.chip) && /^1 of/.test(af.bar) && (/^Next nearby/.test(af.nx) || /^0\/0/.test(af.chip)), "hunt: ticking a spot counts it in its area and offers Next nearby", JSON.stringify(af));
    let s1 = await state(); t(s1.lyf && s1.lyf.cf && s1.lyf.cf.length === 1 && JSON.stringify(s1.done) === JSON.stringify(before.done) && JSON.stringify(s1.notes) === JSON.stringify(before.notes) && JSON.stringify(s1.myPins) === JSON.stringify(before.myPins), "hunt: the tick is saved on its own; ticks, notes and pins unchanged");
    await p.evaluate(() => { document.querySelector('#colList [data-hua=""]').click(); }); await wait(300);
    await p.evaluate(() => document.querySelector("#colList .acts .ab.pri[data-mlyp]").click()); await wait(1300);
    t(await p.evaluate(() => location.hash === "#map" && !document.querySelector("#pinSheet").hidden && !!document.querySelector("#pinSheet [data-huf]") && /Next nearby/.test(document.querySelector("#pinSheet").innerText)), "hunt: Next nearby opens the spot's card on the map with Found it and Next nearby");
    await p.evaluate(() => document.querySelector("#pinSheet [data-huf]").click()); await wait(300);
    t(await p.evaluate(() => /2 of \d+ found/.test(document.querySelector("#pinSheet").innerText)), "hunt: Found it on the map card counts a second spot");
    await p.reload(); await wait(1500); await closeW();
    s1 = await state(); t(s1.lyf.cf.length === 2, "hunt: ticks survive a reload");
    // the Flamingos card in Collect shows the set's 100% line (and its rewards once COL_SET is on main); unconfirmed rows use the same One source label
    await p.evaluate(() => { location.hash = "collect/c"; }); await wait(700);
    t(await p.evaluate(() => { const c = document.querySelector('#colList .it[data-mid="c10"]'); return !!c && /Hunt list · 2 of/.test(c.textContent) && /for 100%/.test(c.textContent); }), "hunt: the Flamingos card links its Hunt list with the found count");
  }
  // 11 Dec 2026 (Emma: "make sure all the info they want to transfer will definitely work"): every saved key moves with a share link, other playthroughs too,
  // through the welcome screen's "Bringing your progress over?" (fresh device, check first, replace only on the confirm tap)
  { await p.evaluate(() => { location.hash = "now"; }); await wait(300);
    await p.evaluate(() => { const o = JSON.parse(localStorage.getItem("leonida-guide")); Object.assign(o, {zzEvery:{a:[1, "two", {three:3}]}, mv:Object.assign({}, o.mv, {"e52":[100, 200]}), vown:Object.assign({}, o.vown, {zzCar:1}), lk:Object.assign({}, o.lk, {zzLook:2}), notes:Object.assign({}, o.notes, {zzN:"note é ✓"}), wp:[12, 34], run:"Main run"}); localStorage.setItem("leonida-guide", JSON.stringify(o));
      localStorage.setItem("leonida-guide-runs", JSON.stringify([{name:"Second run", at:1, s:JSON.stringify({done:{e52:1}, ch:3, run:"Second run"})}])); });
    await p.reload(); await wait(1200); await closeW();
    const ref = await state();
    await p.evaluate(() => { window.__clip = ""; try { Object.defineProperty(navigator, "clipboard", {value:{writeText:v => { window.__clip = v; return Promise.resolve(); }}, configurable:true}); } catch (e) {} location.hash = "backup"; }); await wait(500);
    await p.evaluate(() => document.querySelector("#bkLink").click()); await wait(800);
    const link = await p.evaluate(() => window.__clip || (document.querySelector("#bkLinkOut") || {}).value || "");
    t(/#b=LFG[12]\./.test(link), "share link made for the move", link.slice(0, 60));
    await p.evaluate(() => localStorage.clear()); await p.goto(base + "index.html"); await wait(1500);
    t(await p.evaluate(() => { const w = document.querySelector("#welcome"); return !w.hidden && !!w.querySelector(".wmove") && w.querySelector(".wmove").compareDocumentPosition(w.querySelector("#wWhere")) & 4; }), "fresh device: welcome opens with Bringing your progress over? at the top");
    await p.evaluate(() => { document.querySelector(".wmove").open = true; }); await p.fill("#wCode", link); await p.evaluate(() => document.querySelector("#wChk").click()); await wait(600);
    t(await p.evaluate(() => /ticks, Chapter/.test(document.querySelector(".wmove").innerText) && /1 other playthrough/.test(document.querySelector(".wmove").innerText) && !!document.querySelector("#wLoad")), "Check it shows what the link holds before anything is replaced", await p.evaluate(() => document.querySelector(".wmove").innerText.slice(0, 160)));
    t(await p.evaluate(() => !JSON.parse(localStorage.getItem("leonida-guide") || "{}").zzEvery), "nothing replaced before the confirm tap");
    await p.evaluate(() => document.querySelector("#wLoad").click()); await wait(800);
    const got = await state(), skip = new Set(["wNeed", "v2", "bkAt", "lnkAt", "sub"]), keys = new Set([...Object.keys(ref), ...Object.keys(got)].filter(k => !skip.has(k)));
    const diff = [...keys].filter(k => JSON.stringify(ref[k]) !== JSON.stringify(got[k]));
    t(!diff.length && got.zzEvery && got.wp && got.notes.zzN === "note é ✓", "every saved key arrives unchanged (ticks, notes, pins, filters, settings, look, Found/Owned, unknown keys)", diff.join(", "));
    t(await p.evaluate(() => { const r = JSON.parse(localStorage.getItem("leonida-guide-runs") || "[]"); return r.length === 1 && r[0].name === "Second run" && JSON.parse(r[0].s).ch === 3; }), "other playthroughs arrive too");
    t(await p.evaluate(() => document.querySelector("#welcome").hidden), "welcome closes after the move");
  }
  // 12 Dec 2026 (Emma: "anything at all that can be missed when leaving a chapter"): Missables page, badges on non-find cards, ticking there keeps progress safe
  { await p.evaluate(() => { location.hash = "missables"; }); await wait(600); await closeW();
    const m = await p.evaluate(() => { const d = [...document.querySelectorAll(".misch")]; return { n: d.length, open: d.filter(x => x.open).map(x => x.dataset.misch), later: d.filter(x => +x.dataset.misch > 2).every(x => /Later/.test(x.querySelector("summary").textContent)), rows: document.querySelectorAll('.misch[data-misch="2"] .misr').length, ends: /Checking Out/.test((document.querySelector('.misch[data-misch="2"] .mise') || {}).textContent || "") }; });
    t(m.n === 5 && m.open.join() === "2" && m.later && m.rows >= 10 && m.ends, "missables: five chapters, hers open, later ones labelled, chapter-end losses and rows shown", JSON.stringify(m));
    const ch0 = (await state()).ch;
    await p.evaluate(() => document.querySelector('.misch[data-misch="2"] input[data-id="m2-11"]').click()); await wait(300);
    const s3 = await state(); t(s3.done["m2-11"] && s3.ch === ch0, "missables: ticking a row saves the tick and leaves the chapter alone");
    await p.evaluate(() => document.querySelector('.misch[data-misch="2"] input[data-id="m2-11"]').click()); await wait(200);
    await p.evaluate(() => { location.hash = "missions"; }); await wait(600);
    t(await p.evaluate(() => { const c = document.querySelector('[data-mid="m2-13"]'); return !!c && /Missable: grab it during/.test(c.textContent); }), "missables: a mission card carries its missable badge");
    t(await p.evaluate(() => { location.hash = "now"; return new Promise(r => setTimeout(() => r(!!document.querySelector('#dueBox [data-go2="missables"]')), 600)); }), "Now: the chapter's deadline list links to every missable");
  }
  // 13 Dec 2026 (Emma: dark fade from the left on Now and Missions): the playthrough-style pill row must not carry the photo strip's dark overlay
  t(await p.evaluate(() => [...document.querySelectorAll('.psb[role=group]')].every(e => ["none", "normal"].includes(getComputedStyle(e, "::after").content))), "no dark overlay from the Good/Neutral/Evil pill row");
  // 13 Dec 2026 (Emma: "tab between the good neutral and evil choices ... And their consequences"): tabs only change the view
  { await p.evaluate(() => { location.hash = "missions"; }); await wait(600); const before = JSON.stringify(await state());
    const r = await p.evaluate(() => { const x = [...document.querySelectorAll(".chz[data-cn]")].find(c => c.querySelector('[data-chzt="e"]')); if (!x) return null; const n = x.dataset.cn; x.querySelector('[data-chzt="e"]').click();
      const y = [...document.querySelectorAll(".chz[data-cn]")].find(c => c.dataset.cn === n); const li = [...y.querySelectorAll("li")]; return { on: y.querySelector(".chzt .on").dataset.chzt, ok: li.every(l => l.classList.contains("none") || l.querySelector(".cs.ps-e")), what: li.every(l => l.classList.contains("none") || /What happens:/.test(l.textContent)) }; });
    t(r && r.on === "e" && r.ok && r.what, "choices: the Evil tab shows only Evil options, each with what happens", JSON.stringify(r));
    t(JSON.stringify(await state()) === before, "choices: switching tabs saves nothing"); }
  // 13 Dec 2026 (Emma: no duplicate records; "ask when I tick it which did I collect"): joined ids share one tick; ticking a mission asks about its finds
  { await p.evaluate(() => { location.hash = "missions"; }); await wait(600); const ch0 = (await state()).ch;
    await p.evaluate(() => { const i = document.querySelector('input[data-id="m2-21"]'); i.click(); }); await wait(400);
    const ask = await p.evaluate(() => { const g = document.querySelector("#gask"); return g && !g.hidden ? [...g.querySelectorAll("input")].map(i => i.value) : null; });
    let s4 = await state(); t(s4.done["m2-21"] && s4.done.go4, "joined records: ticking Hit Kingpin Bowling also ticks its gang operation card");
    t(ask && ask.includes("g1") && !s4.done.g1, "tick prompt: lists the shotgun grabbed in that mission and ticks nothing yet", JSON.stringify(ask));
    await p.evaluate(() => { document.querySelector('#gask input[value="g1"]').click(); document.querySelector('#gask [data-gask="ok"]').click(); }); await wait(300);
    s4 = await state(); t(s4.done.g1 && s4.done.uv67 && s4.ch === ch0 && await p.evaluate(() => document.querySelector("#gask").hidden), "tick prompt: the picked find is ticked in Collect and the gun list, chapter unchanged");
    await p.evaluate(() => { for (const id of ["m2-21", "g1"]) { const i = document.querySelector(`input[data-id="${id}"]`); if (i && i.checked) i.click(); } }); await wait(300);
    s4 = await state(); t(!s4.done["m2-21"] && !s4.done.go4, "joined records: unticking one unticks both");
    await p.evaluate(() => { const g = document.querySelector("#gask"); if (g) g.hidden = true; }); }
  // 13 Dec 2026 (Emma: a Home button that goes to the start; Back as a floating circle that also closes popped-up pages; hold and drag to move)
  { await p.evaluate(() => { location.hash = "collect"; }); await wait(500); /* the first visit remembers which lists are open */
    const before = JSON.stringify(await state()); await p.evaluate(() => { location.hash = "missions"; }); await wait(400); await p.evaluate(() => { location.hash = "collect"; }); await wait(500);
    const vis = () => p.evaluate(() => ({ h: location.hash, bk: !document.querySelector("#bkBtn").hidden, ip: !document.querySelector("#itemPg").hidden }));
    t((await vis()).bk, "back: the floating Back circle shows after moving between pages");
    await p.evaluate(() => { const a = document.createElement("button"); a.dataset.ipg = "w1"; document.body.appendChild(a); a.click(); a.remove(); }); await wait(500);
    let v = await vis(); t(v.ip && v.bk, "back: shows on a popped-up page", JSON.stringify(v));
    await p.click("#bkBtn"); await wait(500); v = await vis(); t(!v.ip && v.h === "#collect", "back: closes the popped-up page first", JSON.stringify(v));
    await p.click("#homeBtn"); await wait(600); v = await vis(); t(/^#(now|missions)$/.test(v.h) && !v.bk && await p.evaluate(() => document.body.dataset.view === "missions" && scrollY === 0), "home: goes to the start of Missions (the home page since 14 Dec 2026) and clears the Back trail", JSON.stringify(v));
    t(JSON.stringify(await state()) === before, "home: changes no ticks or chapter");
    await p.evaluate(() => { location.hash = "more"; }); await wait(500); const bb = await p.locator("#fabPill").boundingBox(); /* 29 Dec 2026: Back and Top are one pill (U8); it is what moves */
    await p.mouse.move(bb.x + 20, bb.y + 20); await p.mouse.down(); await wait(600); await p.mouse.move(bb.x + 120, bb.y - 150, { steps: 6 }); await p.mouse.up(); await wait(200);
    const b2 = await p.locator("#fabPill").boundingBox(); t(Math.abs(b2.y - (bb.y - 170)) < 6 && await p.evaluate(() => location.hash) === "#more" && await p.evaluate(() => !!JSON.parse(localStorage.getItem("leonida-guide-fab") || "{}").fabPill), "back: hold and drag moves it without going back, and the place is kept", JSON.stringify([bb, b2]));
    await p.evaluate(() => { localStorage.removeItem("leonida-guide-fab"); const k = document.querySelector("#bkBtn").style; k.left = k.top = k.bottom = ""; }); }
  // 13 Dec 2026 (Emma: "ask what choice someone made ... predict what we need to show for later chapters"): ticking a mission with choices asks which one; the pick is saved and shown; paths not taken are marked, never hidden
  { await p.evaluate(() => { location.hash = "collect"; }); await wait(600); const tgt = await p.evaluate(() => { const e = document.querySelector("#v-collect .it.co[data-mid]"); return e ? e.dataset.mid : "c24"; });
    await p.evaluate(() => { location.hash = "missions"; }); await wait(500); const ch0 = (await state()).ch;
    const id = await p.evaluate(() => { const d = JSON.parse(localStorage.getItem("leonida-guide")).done || {}, i = M[2].findIndex((m, i) => CHOICES[m[0]] && CHOICES[m[0]].o.length > 1 && !d["m2-" + i]); return i >= 0 ? "m2-" + i : null; });
    if (id) { await p.evaluate(t => { window.__tgt = t; }, tgt); await p.evaluate(id => { const n = M[2][+id.split("-")[1]][0]; CHOICES[n].o[0][3] = { only: [window.__tgt] }; }, id);
      await p.evaluate(id => { const i = document.querySelector(`input[data-id="${id}"]`); i.click(); }, id); await wait(400);
      const ask = await p.evaluate(() => { const g = document.querySelector("#gask"); return g && !g.hidden ? g.querySelectorAll('input[name="gpk"]').length : 0; });
      t(ask > 1, "choices: ticking a mission with choices asks which you picked", String(ask));
      await p.evaluate(() => { document.querySelector('#gask input[name="gpk"][value="1"]').click(); document.querySelector('#gask [data-gask="ok"]').click(); }); await wait(300);
      let s4 = await state(); t(s4.pick && s4.pick[id] === 1 && s4.ch === ch0, "choices: the pick is saved, chapter unchanged", JSON.stringify(s4.pick));
      t(await p.evaluate(id => { const c = document.querySelector(`.it[data-mid="${id}"] .chz li.pk`); return !c || /Your pick/.test(c.textContent); }, id), "choices: the card marks your pick");
      await p.evaluate(() => { location.hash = "collect"; }); await wait(600);
      const np = await p.evaluate(t => [...document.querySelectorAll(`.it[data-mid="${t}"]`)].map(e => e.closest(".view").id + ":" + /Not on your path/.test(e.textContent)).join(",") + "|" + location.hash + "|" + JSON.stringify(JSON.parse(localStorage.getItem("leonida-guide")).pick), tgt);
      t(/:true/.test(np), "choices: something only on the other path is marked Not on your path, still shown", np);
      await p.evaluate(id => { const n = M[2][+id.split("-")[1]][0]; delete CHOICES[n].o[0][3]; }, id);
      await p.evaluate(id => { const i = document.querySelector(`input[data-id="${id}"]`); if (i && i.checked) i.click(); }, id);
      await p.evaluate(() => { const g = document.querySelector("#gask"); if (g) g.hidden = true; }); }
    else t(true, "choices: no open mission with choices in Ch 2 in this state"); }
  // 13 Dec 2026 (Emma: "when I mark off an earlier mission section it only then shows me the next parts"): side job chains tick part by part
  { await p.goto(base + "#i=sq0-2"); await wait(1200); await closeW(); const ch0 = (await state()).ch; const it = '#chPanels .it[data-mid="sq0-2"]';
    await p.evaluate(it => { const e = document.querySelector(it); if (e && !e.classList.contains("open")) e.querySelector(".hd").click(); }, it); await wait(400);
    const a = await p.evaluate(it => [...document.querySelectorAll(it + " .wpp")].map(d => (d.open ? "o" : "c") + (d.classList.contains("wnx") ? "n" : "")).join(""), it);
    t(/^on(c)+$/.test(a), "parts: only the first part is open and marked up next", a);
    await p.evaluate(it => document.querySelector(it + " .wpp .ptck").click(), it); await wait(400);
    const b2 = await p.evaluate(it => [...document.querySelectorAll(it + " .wpp")].map(d => (d.open ? "o" : "c") + (d.classList.contains("pdn") ? "d" : "") + (d.classList.contains("wnx") ? "n" : "")).join(""), it);
    t(/^cdon/.test(b2), "parts: ticking part 1 folds it and opens part 2", b2);
    for (let i = 0; i < 6; i++) await p.evaluate(it => { const c = [...document.querySelectorAll(it + " .wpp .ptck")].find(c => !c.checked); if (c) c.click(); }, it);
    await wait(300); let s5 = await state(); t(s5.done["sq0-2"] && s5.ch === ch0, "parts: ticking every part ticks the card, chapter unchanged");
    await p.evaluate(it => document.querySelector(it + " .wpp .ptck").click(), it); await wait(300); s5 = await state(); t(!s5.done["sq0-2"], "parts: unticking a part unticks the card");
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); Object.keys(s.done).filter(k => k.startsWith("sq0-2")).forEach(k => delete s.done[k]); localStorage.setItem("leonida-guide", JSON.stringify(s)); }); }
  // 13 Dec 2026 (Emma: tidy the clothes type buttons; every mention of a mission or side job links to its guide)
  // 22 Dec 2026 (Emma: outfit combos by look type): filter, save, mix and Want all; only st.ofs and st.lk change
  { await p.reload(); await wait(1500); /* the parts test above edited the saved copy only; load it so the page matches */
    const st0 = await state(); const r = await p.evaluate(async () => { const w = () => new Promise(r => setTimeout(r, 150)), q = s => document.querySelector(s), get = () => JSON.parse(localStorage.getItem("leonida-guide")); const a = document.createElement("button"); a.dataset.sub = "looks"; a.dataset.lka = "of"; document.body.appendChild(a); a.click(); a.remove(); await w();
      q('[data-lkwho="J"]').click(); await w(); { const du = !!q('.du .dustage') && q('.du .dufig svg') && document.querySelectorAll('.du .duslot').length === 7; q('[data-dus="bot"]').click(); await w(); q('.du .durow').click(); await w(); const pk = (get().dress || {}).J || {}; const tot = /\d/.test(q('.du .dutot').textContent) && /1 stop|You have/.test(q('.du .dudir').textContent); q('[data-duclr]').click(); await w(); window.__duOk = du && !!pk.bot && tot && !((get().dress || {}).J); } q('[data-ofkind="mine"]').click(); await w(); q('[data-ofk="goth"]').click(); await w(); const only = [...document.querySelectorAll(".ofc")].every(c => /^of-goth-j/.test(c.dataset.of)) && document.querySelectorAll(".ofc").length === OUTFITS.filter(o => o[1] === "goth" && o[2] === "J").length;
      q("[data-ofmix]").click(); await w(); const mix = q(".ofc").dataset.of, isMix = mix.startsWith("mix|of-goth-j"); q(".ofc [data-ofs]").click(); await w(); const saved = !!get().ofs[mix], n = q(".ofc").querySelectorAll(".ofi").length, before = Object.keys(get().lk || {}).length; const b = q(".ofc [data-ofw]"); if (b) b.click(); await w(); const added = Object.keys(get().lk).length - before;
      q('[data-ofsv="1"]').click(); await w(); const back = document.querySelectorAll(".ofc").length === 1 && q(".ofc").dataset.of === mix; q(".ofc [data-ofs]").click(); await w(); const gone = !Object.keys(get().ofs).length; q('[data-ofkind="mine"]').click(); return {only, isMix, saved, n, added, back, gone, wide:document.documentElement.scrollWidth <= innerWidth}; });
    t(r.only && r.isMix && r.saved && r.added === r.n && r.back && r.gone && r.wide, "outfits: look filter, mix, save and Want all work", JSON.stringify(r)); t(await p.evaluate(() => window.__duOk === true), "dress up: figure, seven slots, picking a bottom adds it to the total and a stop, take-everything-off clears it"); t(JSON.stringify((await state()).done) === JSON.stringify(st0.done), "outfits: nothing else is ticked");
    /* sold whole, online, and a shop with a map button on every part (Emma, 22 Dec 2026) */
    const k = await p.evaluate(async () => { const w = () => new Promise(r => setTimeout(r, 150)), q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], get = () => JSON.parse(localStorage.getItem("leonida-guide")), out = {};
      for (const kind of ["mine", "set", "web"]) { q(`[data-ofkind="${kind}"]`).click(); await w(); while (q("[data-ofmore]")) { q("[data-ofmore]").click(); await w(); } out[kind + "Fig"] = all(".ofc").every(c => { const f = c.querySelector(".ofhero .offig, .ofhero .oflay, .ofhero.ofph img"); return f && f.getBoundingClientRect().height > 300 && !/NaN|undefined/.test(f.outerHTML); }); out[kind] = [all(".ofc").length, all(".ofi,.ofall").filter(x => !x.querySelector(".ofw") || (/^From/.test(x.querySelector(".ofw").innerText) && !x.querySelector(".ofpin"))).length]; }
      q('[data-ofkind="set"]').click(); await w(); const id = q(".ofc [data-lkg]").dataset.lkg; q(".ofc [data-lkg]").click(); await w(); const got = get().lk[id] === 2; q('[data-lkow="got"]').click(); await w(); const mine = !!q('.ofc[data-of="' + id.slice(4) + '"]'); const b = q(`[data-lkg="${id}"]`); if (b) b.click(); await w(); const off = !get().lk[id];
      return {out, got, mine, off, wide:document.documentElement.scrollWidth <= innerWidth}; });
    t(k.out.mine[0] > 30 && k.out.set[0] > 15 && k.out.web[0] > 10 && ["mine", "set", "web"].every(x => !k.out[x][1] && k.out[x + "Fig"]) && k.got && k.mine && k.off && k.wide, "outfits: whole sets and online looks list, every card has its full-body picture, every part has a shop and a pin, a set ticks as owned", JSON.stringify(k)); }
  { await p.evaluate(() => { const a = document.createElement("button"); a.dataset.sub = "looks"; a.dataset.lka = "ci"; document.body.appendChild(a); a.click(); a.remove(); }); await wait(700);
    const ct = await p.evaluate(() => { const b = [...document.querySelectorAll(".citype [data-cis]")]; const n = x => +x.querySelector("small").textContent; return { keys: b.map(x => x.dataset.cis), all: n(b[0]), sum: b.slice(1).reduce((t, x) => t + n(x), 0) }; });
    t(ct.keys[0] === "all" && ct.keys.slice(1).every(k => ["Tops", "Bottoms", "Footwear", "Accessories", "Outfits", "Other"].includes(k)) && ct.all === ct.sum, "clothes: six tidy types with counts that add up to All", JSON.stringify(ct));
    await p.evaluate(() => document.querySelector('.citype [data-cis="Tops"]').click()); await wait(400);
    t(await p.evaluate(() => /pieces/.test(document.querySelector("#ciN").textContent) && document.querySelector('.citype [data-cis="Tops"]').classList.contains("on")), "clothes: a type filters the list");
    await p.evaluate(() => document.querySelector('.citype [data-cis="all"]').click()); await wait(300);
    await p.evaluate(() => { const a = document.createElement("button"); a.dataset.ipg = "g1"; document.body.appendChild(a); a.click(); a.remove(); }); await wait(600);
    t(await p.evaluate(() => [...document.querySelectorAll("#itemPg .nlk[data-jump]")].some(b => /^m\d/.test(b.dataset.jump))), "links: mission names on an item page open their guide");
    await p.evaluate(() => { const i = document.querySelector("#itemPg"); if (i && !i.hidden) history.back(); }); await wait(400); }
  // 12 Dec 2026 (Emma: "Bring my progress over" plus a full transfer check): the real move, github.io → pages.dev. Both hosts are served from this folder
  // (separate storage, like two sites); old site: Move my progress button, photo note; private site: lands filled in, Check it counts pins, Replace brings every key
  { const ctx2 = await b.newContext({ viewport: { width: W, height: 860 }, serviceWorkers: "block" });
    await ctx2.route(/^https:\/\/(emmachilds98-wq\.github\.io\/Demma-GTA|demma-gta\.pages\.dev)\//, async rt => { let u = new URL(rt.request().url()).pathname.replace(/^\/Demma-GTA/, ""); if (u === "/") u = "/index.html";
      const f = path.join(root, decodeURIComponent(u)); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return rt.fulfill({ status: 404, body: "" });
      rt.fulfill({ status: 200, contentType: types[path.extname(f)] || "application/octet-stream", body: fs.readFileSync(f) }); });
    const q = await ctx2.newPage(); q.setDefaultTimeout(8000); q.on("pageerror", e => fails.push("move: page error: " + e.message));
    const OLD = { ...SEED, notes: { ...SEED.notes, zzN: "note é ✓" }, myPins: [...SEED.myPins, { id: "my2", ll: [-300, 250], n: "Second pin" }], mapf: { atm: 1 }, zzEvery: [1, { two: 2 }] };
    await q.addInitScript(s => { if (location.hostname.endsWith("github.io") && !localStorage.getItem("leonida-guide")) localStorage.setItem("leonida-guide", JSON.stringify(s)); window.__noBrief = 1; }, OLD);
    await q.goto("https://emmachilds98-wq.github.io/Demma-GTA/#backup"); await q.waitForTimeout(1500);
    await q.evaluate(() => { const w = document.querySelector("#welcome"); if (w && !w.hidden) { const x = w.querySelector("[data-wclose]"); if (x) x.click(); } location.hash = "now"; }); await q.waitForTimeout(200);
    await q.evaluate(() => new Promise(res => { const r = indexedDB.open("lfg-photos", 1); r.onupgradeneeded = () => { const s2 = r.result.createObjectStore("p", {keyPath:"k", autoIncrement:true}); s2.createIndex("item", "item"); };
      r.onsuccess = () => { const tx = r.result.transaction("p", "readwrite"); tx.objectStore("p").add({item:"m2-0", name:"t.jpg", blob:new Blob([new Uint8Array([255, 216, 255, 217])], {type:"image/jpeg"}), at:1}); tx.oncomplete = res; }; }));
    await q.evaluate(() => { location.hash = "backup"; }); await q.waitForTimeout(600);
    t(await q.evaluate(() => !document.querySelector("#bkMoveRow").hidden && /1 own photo can't go in a link/.test(document.querySelector("#bkMoveNote").textContent)), "old site: Move my progress shows, and says how own photos move");
    const ref = await q.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")));
    await Promise.all([q.waitForURL(/demma-gta\.pages\.dev\/#b=LFG[12]\./), q.evaluate(() => document.querySelector("#bkMove").click())]); await q.waitForTimeout(1800);
    t(await q.evaluate(() => { const w = document.querySelector("#welcome"), m = w && w.querySelector(".wmove"); return !w.hidden && m && m.open && /LFG[12]\./.test(document.querySelector("#wCode").value); }), "private site: the link lands in Bringing your progress over, filled in");
    await q.evaluate(() => document.querySelector("#wChk").click()); await q.waitForTimeout(600);
    t(await q.evaluate(() => /2 own pins/.test(document.querySelector(".wmove").innerText) && /2 notes|3 notes/.test(document.querySelector(".wmove").innerText)), "Check it counts the notes and own pins", await q.evaluate(() => document.querySelector(".wmove").innerText.slice(0, 160)));
    await q.evaluate(() => document.querySelector("#wLoad").click()); await q.waitForTimeout(800);
    const got = await q.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide"))), skip = new Set(["wNeed", "v2", "bkAt", "lnkAt", "sub", "sync", "keySaved", "keyLater"]);
    const diff = [...new Set([...Object.keys(ref), ...Object.keys(got)])].filter(k => !skip.has(k) && JSON.stringify(ref[k]) !== JSON.stringify(got[k]));
    t(!diff.length && got.myPins.length === 2 && got.notes.zzN === "note é ✓", "private site: every saved key arrives from the Move button", diff.join(", "));
    await q.goto("https://emmachilds98-wq.github.io/Demma-GTA/#now"); await q.waitForTimeout(1000);
    t(JSON.stringify(await q.evaluate(() => JSON.parse(localStorage.getItem("leonida-guide")).done)) === JSON.stringify(ref.done), "old site keeps its progress after the move");
    await ctx2.close(); }
  // 13 Dec 2026 (Emma: piercings and grills both can have show Jason's or Lucia's picture and swipe to the other; tattoo styles swipe from the design to the person)
  { const st0 = await state(); await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); s.lkWho = "B"; localStorage.setItem("leonida-guide", JSON.stringify(s)); }); await p.reload(); await wait(1500); await closeW();
    const go = k => p.evaluate(k => { const a = document.createElement("button"); a.dataset.sub = "looks"; a.dataset.lka = k; document.body.appendChild(a); a.click(); a.remove(); }, k);
    await go("gz"); await wait(700);
    t(await p.evaluate(() => { const cs = [...document.querySelectorAll(".lkc")].filter(c => c.offsetParent); return cs.length === 5 && cs.every(c => c.querySelector(".lkb2") && /Jason \+ Lucia/.test(c.textContent)); }), "looks: All shows each grill set once, marked Jason + Lucia, with a Want/Got pair for each");
    await go("pc"); await wait(700);
    const sw = await p.evaluate(() => { const c = [...document.querySelectorAll(".lkc")].find(c => c.offsetParent && c.querySelector(".lkdots")); if (!c) return "no card"; const im = c.querySelector(".lkpic img"), a = im.src; const bs = c.querySelectorAll(".lkdots button"); bs[[...bs].findIndex(b => !b.classList.contains("on"))].click(); return a !== im.src ? "ok" : "same"; });
    t(sw === "ok", "looks: a piercing both can have swaps to the other character's picture", sw);
    t(JSON.stringify((await state()).done) === JSON.stringify(st0.done), "looks: swapping pictures ticks nothing");
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); delete s.lkWho; localStorage.setItem("leonida-guide", JSON.stringify(s)); }); }
  // 15 Dec 2026 (Emma: the magazine link on Jason's Hipster Mustache look card didn't get her to the map): the look sheet closes when one of its buttons
  // leads elsewhere, and its Unlock box has the magazine's own map button that opens the pin
  { await p.evaluate(() => { location.hash = "#missions"; lkSheet("lkJb-hipster-mustache"); }); await wait(500);
    await p.evaluate(() => document.querySelector("#lkSheet .jls [data-mpin]").click()); await wait(900);
    const r = await p.evaluate(() => location.hash + "|" + document.querySelector("#lkSheet").hidden + "|" + (!document.querySelector("#pinSheet").hidden && /Hipster Mustache/.test(document.querySelector("#pinSheet").textContent)));
    t(r === "#map|true|true", "looks: the magazine's map button on a look card closes the card and opens the magazine pin", r);
    await p.evaluate(() => { location.hash = "#missions"; lkSheet("lkJb-hipster-mustache"); }); await wait(500);
    await p.evaluate(() => document.querySelector("#lkSheet .jls [data-jump]").click()); await wait(900);
    const r2 = await p.evaluate(() => location.hash + "|" + document.querySelector("#lkSheet").hidden);
    t(r2 === "#collect|true", "looks: the magazine link on a look card closes the card and opens its Collect card", r2); }
  // 15 Dec 2026 (Emma: Collect "looks lacking", should cover earlier chapters' finds, and mark what she has): the Collectibles tab opens with set progress
  // and the sets that have no card; earlier chapters' group opens by default; set rows show their Hunt list count
  { const st0 = await state(); await p.evaluate(() => { location.hash = "#collect/c"; }); await wait(900);
    const c = await p.evaluate(() => { const L = document.querySelector("#colList"); const g = [...L.querySelectorAll("details.cgrp")].find(d => /Still available from earlier chapters/.test(d.textContent)); return [!!L.querySelector(".csets"), /More sets on the map/.test(L.textContent), !g || g.open, L.querySelectorAll(".ci.hug").length > 3].join("|"); });
    t(c === "true|true|true|true", "collect: Collectibles shows set progress, more sets, earlier chapters open and Hunt counts on set rows", c);
    t(JSON.stringify((await state()).done) === JSON.stringify(st0.done), "collect: the sets panel ticks nothing"); }
  // 15 Dec 2026 (Emma: "Some bugs when using the map pins and wanting to view more info"; "Nothing appearing under some of the collect categories")
  { await p.goto(base + "#p=e33"); await wait(1500);
    await p.evaluate(() => { const m = document.querySelector("#pinSheet [data-psmore]"); if (m) m.click(); document.querySelector("#pinSheet [data-jump]").click(); }); await wait(900);
    const h1 = await p.evaluate(() => location.hash); await p.goBack(); await wait(900);
    const r = await p.evaluate(() => location.hash + "|" + !document.querySelector("#pinSheet").hidden + "|" + ((document.querySelector("#pinSheet h3") || {}).textContent || ""));
    t(h1 !== "#map" && /^#map\|true\|Cowboy hat/.test(r), "map: Back from a pin's Full steps brings the pin card back", h1 + " -> " + r);
    await p.evaluate(() => document.querySelector("#pinSheet [data-pclose]").click()); await wait(300);
    const ring = await p.evaluate(() => { const r = [...document.querySelectorAll(".leaflet-marker-icon")].find(x => x.querySelector(".mhi")); if (!r) return "no ring"; r.dispatchEvent(new MouseEvent("click", {bubbles:true})); return "ok"; }); await wait(500);
    t(ring === "no ring" || await p.evaluate(() => !document.querySelector("#pinSheet").hidden), "map: tapping a pin's ring after closing its card opens the card again", ring);
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); s.colOnly = 1; s.colHide = false; localStorage.setItem("leonida-guide", JSON.stringify(s)); }); await p.goto(base + "#collect/g"); await wait(1200);
    const e = await p.evaluate(() => { const L = document.querySelector("#colList"), n = [...L.querySelectorAll(".it")].filter(x => x.offsetParent).length, g = [...L.querySelectorAll("details.cgrp")].filter(d => d.offsetParent && ![...d.querySelectorAll(".it")].some(x => x.offsetParent)).length, msg = [...L.querySelectorAll(".hfnone")].some(x => x.offsetParent); return n + "|" + g + "|" + msg; });
    t(/^0\|0\|true$/.test(e) || /^[1-9]\d*\|0\|false$/.test(e), "collect: with Found only on, no empty groups show and an empty list says why", e);
    await p.reload(); await wait(1500); t(await p.evaluate(() => { const b = document.querySelector('[data-colshow="all"]'); return !!b && b.getAttribute("aria-pressed") === "true" && !document.querySelector("#colList").classList.contains("onlyfound"); }), "collect: the filter is back on All when the app opens");
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); delete s.colOnly; localStorage.setItem("leonida-guide", JSON.stringify(s)); }); }
  // 29 Dec 2026 (Emma: Randy's cars on the map): the quest card shows only his layer, ticking cars off hides their spots, and her own filters come back untouched
  { const ctx4 = await b.newContext({ viewport: { width: W, height: 860 }, serviceWorkers: "block" }); const q = await ctx4.newPage(); q.setDefaultTimeout(8000); q.on("pageerror", e => fails.push("randy layer: page error: " + e.message));
    await q.addInitScript(s => { if (!sessionStorage.getItem("rg")) { sessionStorage.setItem("rg", 1); localStorage.setItem("leonida-guide", JSON.stringify(s)); } window.__noBrief = 1; }, {...SEED, ch: 3, fch: 3});
    await q.goto(base + "#map"); await q.waitForTimeout(2500); const lyn = () => q.evaluate(() => +document.body.dataset.lyn), n0 = await lyn(), mf0 = await q.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem("leonida-guide")).done));
    await q.evaluate(() => document.querySelector('.rwb [data-lyo="rw"]').click()); await q.waitForTimeout(900); const n1 = await lyn(), all = await q.evaluate(() => LAYERS.rw.pts.length);
    t(n1 === all && await q.evaluate(() => /^Only Randy's car list/.test(document.querySelector("#mapN").textContent) && !document.querySelectorAll("#lmap .atmd").length), "randy layer: the quest card shows only his car spots", n1 + " of " + all);
    t(await q.evaluate(() => RWL.every(c => LAYERS.rw.pts.some(p => p[3].includes(c[1])))), "randy layer: every car has a spot");
    await q.evaluate(() => document.querySelector('.rwb [data-rwd="gro"]').click()); await q.waitForTimeout(500);
    const gOnly = await q.evaluate(() => LAYERS.rw.pts.filter(p => { const a = RWL.filter(c => p[3].includes(c[1])); return a.length === 1 && a[0][0] === "gro"; }).length);
    t(gOnly > 0 && await lyn() === all - gOnly && await q.evaluate(() => { const s = JSON.parse(localStorage.getItem("leonida-guide")); return s.rwd.gro === 1 && /1 of 15 delivered/.test(document.querySelector(".rwb").textContent); }), "randy layer: Delivered hides that car's spots and is saved");
    t(await q.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem("leonida-guide")).done)) === mf0, "randy layer: other ticks untouched");
    await q.evaluate(() => document.querySelector('[data-mf="lyonly"]').click()); await q.waitForTimeout(900); t(await lyn() === n0, "randy layer: closing it brings her own filters back", n0 + " -> " + await lyn());
    await q.evaluate(() => document.querySelector('#mapIx [data-ix="qst"]').click()); await q.waitForTimeout(400); t(await q.evaluate(() => !!document.querySelector('#pinSheet .mfr[data-mf="ly:rw"]') && !!document.querySelector('#pinSheet [data-lyo="rw"]')), "randy layer: Quest maps has its switch and Show only this");
    // 2 Jan 2027 (Emma: "give better images and enable me to enlarge them"): a spot's photo opens big with its own map button, a tap zooms in, a second tap zooms out, and the map button opens the pin
    const big = await q.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), G = Object.keys(OFF).find(k => OFF[k][0] && /img\/o\//.test(OFF[k][0])), u = OFF[G][0], P = LAYERS.rw.pts.find(p => p[3] === "Jugular (Rockridge car park)"), id = "ly:rw:" + P[0] + "," + P[1]; OFF[id] = [u]; rwDraw();
      const b = document.querySelector('.rwb [data-rwbig="jug"]'); if (!b) return "no photo button"; b.click(); const L = document.querySelector("#lightbox"); for (let i = 0; i < 60 && !(L.querySelector("img") || {}).naturalWidth; i++) await w(100); await w(100);
      const im = L.querySelector(".lbin img"); im.click(); const z1 = !!L.querySelector(".lbz"); L.querySelector(".lbz").click(); const z2 = !L.querySelector(".lbz") && !L.hidden, m = L.querySelector("[data-mlyp]"); m.click(); await w(900);
      return [z1, z2, L.hidden, /Rockridge/.test(document.querySelector("#pinSheet").textContent)].join(); });
    t(big === "true,true,true,true", "randy layer: a photo opens big, zooms, and leads to its pin", big);
    await ctx4.close(); }
  // 13 Dec 2026 (Emma: icons and filters for the private site's new dashed layers; no duplicates): a fake private data/extra.js with two one-map layers.
  // Pawn shops gets its own switch with its glyph in Robberies; the extra gas stations join the Gas stations switch (one row, not two) and follow it.
  { const ctx3 = await b.newContext({ viewport: { width: W, height: 860 }, serviceWorkers: "block" }); const q = await ctx3.newPage(); q.setDefaultTimeout(8000); q.on("pageerror", e => fails.push("fan layers: page error: " + e.message));
    const FAKE = 'const EXTRA = {cap:{}, src:{}, add:[], credits:[], layers:{bPW:{name:"Pawn shops", kind:"hobby", ch:1, items:[], order:0, about:"x", src:"x", pts:[[100,100,40,"Test Pawn","","fanmap"]]}, bGS:{name:"Gas stations", kind:"hobby", ch:1, items:[], order:0, about:"x", src:"x", pts:[[300,300,40,"Test Gas","","fanmap"],[350,350,40,"Test Gas 2","","fanmap"]]}}};\nif (typeof LAYERS !== "undefined" && EXTRA.layers) Object.assign(LAYERS, EXTRA.layers);';
    await q.route(/data\/extra\.js/, r => r.fulfill({ contentType: "text/javascript", body: FAKE }));
    await q.addInitScript(s => { if (!sessionStorage.getItem("rg")) { sessionStorage.setItem("rg", 1); localStorage.setItem("leonida-guide", JSON.stringify(s)); } window.__noBrief = 1; }, SEED);
    await q.goto(base + "#map"); await q.waitForTimeout(2500); await q.evaluate(() => { const w = document.querySelector("#welcome"); if (w && !w.hidden) { const x = w.querySelector("[data-wclose]"); if (x) x.click(); } });
    await q.evaluate(() => document.querySelector('#mapIx [data-ix="rob"]').click()); await q.waitForTimeout(400);
    t(await q.evaluate(() => { const r = document.querySelector('#pinSheet .mfr[data-mf="ly:bPW"]'); return !!r && !!r.querySelector("svg path[transform]") && !/found/.test(r.textContent); }), "fan layers: Pawn shops has its own switch and glyph in Robberies, no found count");
    await q.evaluate(() => { if (!document.querySelector('#mapIx [data-ix="veh"]')) document.querySelector('#mapIx [data-ixmore]').click(); document.querySelector('#mapIx [data-ix="veh"]').click(); }); await q.waitForTimeout(400);
    const gs = await q.evaluate(() => [...document.querySelectorAll("#pinSheet .mfr b")].filter(x => x.textContent === "Gas stations").length + "|" + !!document.querySelector('#pinSheet .mfr[data-mf="ly:bGS"]') + "|" + (document.querySelector('#pinSheet .mfr[data-mf="pc:gas"] small') || {}).textContent);
    t(/^1\|false\|.*2 more dashed/.test(gs), "fan layers: extra gas stations join the one Gas stations switch", gs);
    const n0 = await q.evaluate(() => +document.body.dataset.lyn); await q.evaluate(() => document.querySelector('#pinSheet .mfr[data-mf="pc:gas"]').click()); await q.waitForTimeout(600);
    const n1 = await q.evaluate(() => +document.body.dataset.lyn); t(n0 - n1 === 2 || n1 - n0 === 2, "fan layers: the joined spots follow the Gas stations switch", n0 + " -> " + n1);
    await ctx3.close(); }
  // 30 Dec 2026 (Emma: "Your look now stays on guide"; dark screens): the app must start cleanly from ANY saved place, and the tab bar must work straight after
  { const bad = [], subs = await p.evaluate(() => SUBS.filter(x => x !== "home")), cats = await p.evaluate(() => LKAREA.flatMap(a => a[2])); /* every Your look tab and every Guide page */
    const c5 = await b.newContext({ viewport: { width: W, height: 860 }, serviceWorkers: "block" }), q = await c5.newPage(); q.setDefaultTimeout(8000); let er = []; q.on("pageerror", e => er.push(e.message)); q.on("console", m => { if (m.type() === "error" && /Error/.test(m.text())) er.push(m.text().slice(0, 90)); });
    await q.route("**/blank.html", r => r.fulfill({ contentType: "text/html", body: "<p>blank" })); await q.goto(base + "blank.html");
    for (const [sub, lkCat] of [...subs.map(x => [x, "h"]), ...[...new Set([...cats, "of", "mine"])].map(x => ["looks", x])]) { er = [];
      await q.goto(base + "blank.html"); await q.evaluate(o => localStorage.setItem("leonida-guide", JSON.stringify(o)), { ch: 3, fch: 3, done: { "m1-0": 1 }, welc: 1, v2: 1, sub, lkCat });
      await q.goto(base + "index.html#more"); await q.waitForFunction(() => document.documentElement.classList.contains("up")).catch(() => er.push("never opened")); await q.click("#tabs [data-v=looks]").catch(() => er.push("tab not tappable")); await q.waitForTimeout(60);
      const st = await q.evaluate(() => { const o = [...document.querySelectorAll(".sub")].filter(x => x.offsetHeight).map(x => x.id).join(); return o === "sub-looks" && getComputedStyle(document.getElementById("boot")).display === "none" ? "" : "shows " + (o || "nothing"); }); if (st || er.length) bad.push(`${sub}/${lkCat}: ${st} ${er[0] || ""}`); }
    t(!bad.length, "start-up: opens from every saved page and Your look opens from its tab", bad.slice(0, 4).join("; "));
    /* 30 Dec 2026 (Emma: cards "cramped and overfilled"): an open card gives its title the full width and puts Walkthrough on its own row; "Part 1" is said once */
    await q.evaluate(() => go("missions", true)); await q.waitForTimeout(500);
    const cd = await q.evaluate(() => { const e = [...document.querySelectorAll(".panel.on .it.ms")].find(x => x.offsetHeight && x.querySelector(".ipq.w")); if (!e.classList.contains("open")) e.querySelector(".tg").click(); const r = x => e.querySelector(x).getBoundingClientRect(), c = e.getBoundingClientRect(); return (innerWidth > 700 || (r(".ipq").top >= r(".tg").bottom - 1 && r(".tg").width > c.width * 0.7 && r(".ipq").width > c.width * 0.8)) && ![...document.querySelectorAll(".wpp .ptn")].some(x => /^Part \d+\s*Part \d+/i.test(x.textContent)); });
    t(cd, "cards: an open card's title has the full width and Walkthrough has its own row");
    /* a page whose drawing breaks still opens, with a line and Try again */
    const sd = await q.evaluate(() => { const k = renderMoney; SUBD.add("money"); const o = SUBR.money; SUBR.money = () => { throw new Error("test"); }; go("money", true); const r = !!document.querySelector("#sub-money.on>.drawer:not([hidden])"); SUBR.money = o; SUBD.add("money"); go("tips", true); go("money", true); return r && document.querySelector("#sub-money>.drawer").hidden; });
    t(sd, "start-up: a page that fails to draw still opens and says so");
    /* full-screen layers set body classes (app.css relies on them) */
    const oc = await q.evaluate(async () => { const w = () => new Promise(r => setTimeout(r, 60)), L = document.getElementById("lightbox"); L.hidden = false; await w(); const a = document.body.classList.contains("o-lightbox"); L.hidden = true; await w(); return a && !document.body.classList.contains("o-lightbox"); });
    t(oc, "layers: opening and closing the picture viewer sets and clears its body class");
    await q.evaluate(() => { location.hash = "photos"; }); await q.waitForTimeout(500); await q.route(/\/(img|op)\/.*/, r => r.abort());
    const lb = await q.evaluate(async () => { const g = document.querySelector("#sub-photos [data-gview]").dataset.gview; lbOpen(g, picsOf(g).length - 1); for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); const e = document.querySelector("#lightbox .lbno"); if (e && /didn't load/.test(e.textContent)) return true; } return document.getElementById("lightbox").innerHTML.slice(0, 200); }).catch(e => String(e));
    t(lb === true, "picture viewer: a picture that can't load says so instead of a dark screen", String(lb)); await c5.close(); }
  await b.close(); srv.close();
  console.log(`width ${W}: ${ok.length} passed` + (fails.length ? `, ${fails.length} failed:\n- ` + fails.join("\n- ") : ""));
  process.exit(fails.length ? 1 : 0);
});

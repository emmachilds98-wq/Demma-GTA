// Smoke test: run beside check_accuracy.js before every /go-live.
// Usage (repo root):  node tools/smoke.js [--ch 2] [--width 420]
// Opens the app on a fresh phone-sized page (420 x 900, chapter 2 by default) and:
//   - opens the home screen, every bottom tab and every More page;
//   - clicks through the Collect group chips, the Missions chapter bar and the Controls filter;
//   - runs a search, opens a picture in the lightbox and checks it loads, and checks the map draws tiles;
//   - fails on page errors, console errors, local files that 404, and pages wider than the screen.
// Changes nothing. Exit code 1 if anything fails. Needs Playwright (preinstalled in cloud sessions;
// `npm i playwright` once on Emma's PC).
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(__dirname, ".."); /* SITE_ROOT: test a built site, e.g. the deploy's _site after tools/split_full.py */
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? +process.argv[i + 1] : d; };
const CH = arg("--ch", 2), W = arg("--width", 420);

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") u = "/index.html";
  const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const base = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 900 }, serviceWorkers: "block" });
  p.setDefaultTimeout(8000);
  const fails = [], notes = [], opened = [];
  let where = "start";
  p.on("pageerror", e => fails.push(`[${where}] page error: ${e.message}`));
  p.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) fails.push(`[${where}] console error: ${m.text()}`); });
  p.on("response", r => { if (r.url().startsWith(base) && r.status() >= 400) fails.push(`[${where}] ${r.status()} ${r.url().slice(base.length)}`); });
  p.on("requestfailed", r => { if (!r.url().startsWith(base)) notes.push(`[${where}] outside request failed: ${r.url().slice(0, 90)}`); });
  await p.addInitScript(ch => { if (!sessionStorage.getItem("smoke")) { sessionStorage.setItem("smoke", 1);
    localStorage.setItem("leonida-guide", JSON.stringify({ done: {}, ch, fch: ch, v2: 1 })); } }, CH);

  const settle = (ms = 250) => p.waitForTimeout(ms);
  const closeWelcome = () => p.evaluate(() => { const w = document.querySelector("#welcome"); if (w && !w.hidden) { const x = w.querySelector("[data-wclose]"); if (x) x.click(); } });
  /* 29 Dec 2026: SMOKE_SHOTS=<dir> also saves a phone-width picture of every view checked (one run gives the checks and the look; no separate script) */
  const SHOTS = process.env.SMOKE_SHOTS; let shotN = 0; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const shot = async name => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, String(++shotN).padStart(2, "0") + "-" + name.replace(/[^a-z0-9]+/gi, "_").slice(0, 40) + ".png") }); };
  const check = async name => {
    where = name; await shot(name);
    const r = await p.evaluate(() => {
      const on = document.querySelector(".view.on") || document.body;
      return { sw: document.documentElement.scrollWidth, iw: innerWidth, text: (on.innerText || "").trim().length };
    });
    if (r.sw > r.iw + 2) fails.push(`[${name}] page is ${r.sw - r.iw} px wider than the screen (${r.iw} px)`);
    if (r.text < 20) fails.push(`[${name}] view is empty`);
  };
  const clickAll = async (sel, name) => {
    const n = await p.locator(sel).count();
    for (let i = 0; i < n; i++) {
      const el = p.locator(sel).nth(i);
      if (!(await el.isVisible())) continue;
      const label = ((await el.innerText()) || "").trim().slice(0, 20);
      await el.click(); await settle(150); await check(`${name}: ${label}`);
    }
    return n;
  };

  await p.goto(base + "/#now"); where = "load";
  await p.waitForFunction(() => document.querySelector(".view.on"), null, { timeout: 15000 });
  await settle(600);

  // home screen (top bar brand button)
  where = "home screen";
  await p.click("#brandBtn"); await settle(); await shot("side menu"); if (!(await p.evaluate(() => !document.querySelector("#sideNav").hidden && document.querySelectorAll("#sideNav [data-sn]").length > 20))) fails.push("[home] the logo didn't open the menu");
  await p.evaluate(() => document.querySelector('#sideNav [data-sn="now"]').click()); await settle(); if (!(await p.evaluate(() => /^#(now|missions)$/.test(location.hash) && document.body.dataset.view === "missions" && document.querySelector("#sideNav").hidden && document.querySelector("#welcome").hidden))) fails.push("[home] the menu's next-mission link didn't go to Missions");
  await p.evaluate(() => document.querySelector("#nowHB").click()); await settle(); /* HOME-PLAN A: setup is the "Where you are" sheet, from the chapter title */
  const wOpen = await p.evaluate(() => { const w = document.querySelector("#welcome"); return w && !w.hidden && w.innerText.trim().length > 20; });
  if (!wOpen) fails.push("[home screen] didn't open");
  await closeWelcome(); await settle();

  // bottom tabs
  const views = await p.$$eval("#tabs [data-v]", bs => bs.map(b => b.dataset.v));
  for (const v of views) { where = "#" + v; await closeWelcome(); await p.click(`#tabs [data-v="${v}"]`); await settle(v === "map" ? 1500 : 300); await check("#" + v); }

  // More pages
  const subs = await p.evaluate(() => [...new Set([...document.querySelectorAll("#subTabs [data-sub]")].map(b => b.dataset.sub))]);
  for (const s of subs) { where = "#" + s; await p.evaluate(h => { location.hash = h; }, s); await settle(); await check("#" + s); }

  // Missions chapter bar, Collect chips, Controls filter
  await p.evaluate(() => { location.hash = "missions"; }); await settle();
  const nCh = await clickAll("#chbar [data-f]", "Missions");
  await p.evaluate(() => { location.hash = "collect"; }); await settle();
  const nCol = await clickAll("#colTabs button", "Collect");
  await p.evaluate(() => { location.hash = "tips"; }); await settle();
  await clickAll("#tipF [data-tf]", "Controls");

  // search
  where = "search";
  await p.evaluate(() => { location.hash = "now"; }); await settle();
  await p.fill("#q", "shotgun"); await settle(500);
  const hits = await p.evaluate(() => document.querySelectorAll("#resList .it").length);
  if (!hits) fails.push("[search] 'shotgun' found nothing");
  await p.fill("#q", ""); await settle();

  // lightbox: first picture on the Photos page, then the first item picture in Collect
  for (const [h, sel] of [["photos", "[data-gview]"], ["collect", "#v-collect .it.open .gal [data-gview]"]]) {
    where = `lightbox (${h})`;
    await p.evaluate(x => { location.hash = x; }, h); await settle(400);
    if (h === "collect") { const row = p.locator("#v-collect .it:has(.cart.pic) .tg").first(); if (await row.count()) { await row.click(); await settle(400); } }
    const t = p.locator(sel).filter({ visible: true }).first();
    if (!(await t.count())) { notes.push(`[${where}] no picture to open`); continue; }
    await t.scrollIntoViewIfNeeded().catch(() => {});
    try { await t.click(); } catch (e) { fails.push(`[${where}] couldn't open a picture: ${e.message.split("\n")[0]}`); continue; }
    await settle(300);
    const ok = await p.waitForFunction(() => { const i = document.querySelector("#lightbox:not([hidden]) img"); return i && i.complete && i.naturalWidth > 0; }, null, { timeout: 8000 }).then(() => true, () => false);
    if (!ok) fails.push(`[${where}] picture didn't load in the lightbox`);
    else { opened.push(await p.evaluate(() => document.querySelector("#lightbox img").getAttribute("src").slice(0, 60))); const credit = await p.evaluate(() => (document.querySelector("#lightbox").innerText || "").trim().length); if (!credit) fails.push(`[${where}] lightbox has no caption or credit`); }
    await p.keyboard.press("Escape"); await settle(200);
    await p.evaluate(() => { const l = document.querySelector("#lightbox"); if (l) l.hidden = true; });
  }

  // map tiles
  where = "map";
  await p.evaluate(() => { location.hash = "map"; }); await settle(1500);
  const tiles = await p.evaluate(() => [...document.querySelectorAll(".leaflet-tile")].filter(t => t.complete && t.naturalWidth > 0).length);
  if (!tiles) fails.push("[map] no map tiles drew");
  const pins = await p.evaluate(() => document.querySelectorAll(".leaflet-marker-icon, .leaflet-interactive").length + Math.max(0, (+document.body.dataset.lyn || 0) - document.querySelectorAll(".lyd").length)); // layer spots draw on a canvas (5 Dec 2026)
  if (!pins) fails.push("[map] no pins drew");

  // UX-TEST P1 checks (5 Dec 2026): Back stays in the app, search finds catalogues, tabs and the map return you to where you were
  where = "ux";
  const hv = () => p.evaluate(() => location.hash + "|" + document.body.dataset.view);
  await p.evaluate(() => { location.hash = "more"; }); await settle(300);
  await p.click('#sub-home [data-sub="codes"]'); await settle(150);
  await p.goBack(); await settle(250);
  if (!(await hv()).startsWith("#more|more")) fails.push(`[ux] Back from Codes didn't return to More (got ${await hv()})`);
  for (const q of ["Klose", "Arrow Gas", "grill", "Barnacle", "Pfister Comet"]) {
    await p.fill("#q", q); await settle(150);
    const n = await p.locator("#resList .it").count();
    if (!n) fails.push(`[ux] searching "${q}" found nothing`);
  }
  await p.fill("#q", "grill"); await settle(150);
  await p.evaluate(() => document.querySelector('#resList [data-lka="gz"]').click()); /* result groups are folds since 15 Dec 2026 */ await settle(300);
  await p.click('#tabs button[data-v="missions"]'); await settle(150);
  await p.click('#tabs button[data-v="looks"]'); await settle(300); /* REVIEW-3 #8: Your look has its own tab now */
  if (!(await hv()).startsWith("#looks|more")) fails.push(`[ux] Your look tab didn't reopen Your look (got ${await hv()})`);
  const mb = p.locator('#v-more .on [data-lkmap]').first();
  if (await mb.count()) { await mb.click(); await settle(600);
    const chip = await p.evaluate(() => { const c = document.querySelector("#mapBack"); return c && !c.hidden ? c.textContent : ""; });
    if (!chip) fails.push("[ux] no Back chip on the map after Map from Your look");
    else { await p.click("#mapBack"); await settle(300); if (!(await hv()).startsWith("#looks|more")) fails.push(`[ux] the map's Back chip didn't return to Your look (got ${await hv()})`); } }
  await p.evaluate(() => { location.hash = "collect/wdb/sp"; }); await settle(300);
  if (!(await p.evaluate(() => { const b = document.querySelector('[data-dbs="sp"]'); return b && b.classList.contains("on"); }))) fails.push("[ux] #collect/wdb/sp didn't open Shop vs special");

  /* 30 Dec 2026: on the new design an item must open where she can see it, keep the address, and close back to the same page */
  where = "new look"; await p.goto(base + "/?vi=1#vi/missions"); await settle(1500);
  await p.locator('#vi [data-vi="item"]').first().click(); await settle(500);
  const it = await p.evaluate(() => { const w = document.querySelector("#itemPg .win"); return [!!w && w.offsetHeight > 100, location.hash]; });
  if (!it[0]) fails.push("[new look] an item opened but can't be seen");
  if (it[1] !== "#vi/missions") fails.push(`[new look] opening an item changed the address to ${it[1]}`);
  await p.click("#itemPg [data-ipx]"); await settle(400);
  if (!(await p.evaluate(() => document.body.classList.contains("vi-on")))) fails.push("[new look] closing an item left the new page");
  for (const h of ["world", "world/r-VC", "world/people", "world/secrets", "world/encounters", "world/activities", "world/shops", "world/codes", "guides", "money", "police", "guns", "garages", "radio", "cars", "collections", "studio", "home", "mine", "ideas"]) { where = "new look " + h; await p.evaluate(h => { location.hash = "vi/" + h; }, h); await settle(300);
    const r = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.querySelector("#vi").innerText.length]); if (r[0] > 2) fails.push(`[${where}] ${r[0]} px too wide`); if (r[1] < 200) fails.push(`[${where}] page is empty`); }
  /* the older pages inside the new design (js/vi-pages.js): each one gets its own header and stays inside the screen */
  for (const h of await p.evaluate(() => Object.keys(VP.P).filter(k => !["res", "looks", "now"].includes(k)))) { where = "new look #" + h; await p.evaluate(h => { location.hash = h === "collect/all" ? "collect" : h === "home" ? "more" : h; }, h); await settle(300);
    const r = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.body.classList.contains("vf") && document.body.dataset.vf, (document.querySelector("#vfH h1") || {}).textContent]); if (r[0] > 2) fails.push(`[${where}] ${r[0]} px too wide`); if (r[1] !== h || !r[2]) fails.push(`[${where}] shows ${r[1]} instead`); }

  await b.close(); srv.close();
  if (notes.length) console.log([...new Set(notes)].map(n => "note: " + n).join("\n"));
  const uniq = [...new Set(fails)];
  console.log(uniq.length ? uniq.join("\n") : "OK");
  console.log(`\n${views.length} tabs, ${subs.length} More pages, ${nCh} chapter buttons, ${nCol} Collect groups, ${tiles} map tiles, ${pins} pins, ${opened.length} pictures opened at ${W} px, Ch ${CH}; ${uniq.length} problems.`);
  process.exit(uniq.length ? 1 : 0);
});

// Which item pages are complete, and what each of the others lacks (2 Jan 2027, upgrade plan Q2). Team use only: nothing shows in the app.
// Usage (repo root): node tools/page_audit.js                     a table of counts per kind, about 30 s
//   --list secrets [--lack picture]   the pages of one kind that lack something (or one named part), your worst first
//   --json out.json                   everything, one row per page
//   SITE_ROOT=<dir>                   check a private copy instead (pictures there count; the public build shows far fewer)
// Each page is opened as the app draws it and checked for five parts: link (to another record), answer (a real short answer; the one-line summary alone does not count),
// picture, map (a button to its spot) and area (not asked of missions). Marks: Complete = all five; Needs detail = one or two lacking; Missing = three or more;
// Unconfirmed = all five there, but the page itself says one source. It reports only, so the exit code is 0 unless a page fails to open.
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const root = process.env.SITE_ROOT || path.resolve(__dirname, ".."), arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ""; };
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") u = "/index.html"; const f = path.join(root, u);
  if (!f.startsWith(root) || !types[path.extname(f)] || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } /* pictures aren't needed: the page's own list says whether it has one */
  r.writeHead(200, { "content-type": types[path.extname(f)] }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  await p.addInitScript(() => localStorage.setItem("leonida-guide", JSON.stringify({ done: {}, ch: 5, fch: 5, v2: 1, welc: 1 })));
  await p.goto(`http://localhost:${srv.address().port}/?vi=1#now`); await p.waitForFunction(() => document.documentElement.classList.contains("up"));
  if (process.argv.includes("--pics")) { /* pictures (plan Q4): no caption, only a map, or the same picture on records that aren't linked. A person still has to look: the list says where */
    const r = await p.evaluate(() => { const o = { nocap: [], map: [], same: [] }, by = new Map(), ids = [...new Set([...ALL.map(m => m.id), ...SECRETS.map(x => x[0]), ...ENC.map(x => x[0]), ...ACT.map(x => x[0]), ...COL.map(x => x[0]), ...WDB.map(x => x[0]), ...VDB.map(x => x[0]), ...sqShops().map(x => x.id)])]; let n = 0; rlRun();
      ids.forEach(id => { const L = picsOf(id) || []; n += L.length; const nm = id + " " + rlName(id), no = L.filter(x => !String(x.cap || "").trim()).length; if (no) o.nocap.push(nm + ": " + no + " of " + L.length); if (L.length && L.every(x => /\bmap\b/i.test(x.cap || ""))) o.map.push(nm); L.forEach(x => { if (!by.has(x.url)) by.set(x.url, []); by.get(x.url).push([id, x.cap || ""]); }); });
      by.forEach((L, u) => { const I = [...new Set(L.map(x => x[0]))]; if (I.length < 2) return; const apart = I.filter(i => !I.some(j => j !== i && ((RLI.get(i) || new Map()).has(j) || rlName(i) === rlName(j) || vPair(i) === j || relGroups(i).some(g => g[1].join("").includes('"' + j + '"'))))); if (apart.length > 1) o.same.push(u.replace(/^.*[/:]/, "").slice(0, 40) + ": " + apart.map(i => i + " " + rlName(i)).join(" | ") + (L[0][1] ? "  [" + String(L[0][1]).slice(0, 90) + "]" : "")); });
      return { n, o }; }); await b.close(); srv.close();
    const T = { nocap: "No caption", map: "Only map pictures", same: "Same picture on records with no link between them" }, k = arg("--pics"); for (const x in T) { console.log(`${T[x]}: ${r.o[x].length}`); if (k === x) console.log(r.o[x].join("\n")); } console.log(`${r.n} picture uses checked. --pics nocap|map|same lists one kind.`); return; }
  const rows = await p.evaluate(() => {
    const K = { missions: ALL.filter(x => /^m/.test(x.id)).map(x => x.id), "side quests": ALL.filter(x => /^sq/.test(x.id)).map(x => x.id), secrets: SECRETS.map(x => x[0]), encounters: ENC.map(x => x[0]), activities: ACT.map(x => x[0]), finds: COL.map(x => x[0]), guns: WDB.map(x => x[0]), cars: VDB.map(x => x[0]), shops: sqShops().map(x => x.id) };
    const spots = new Map(mapAll("all").map(i => [i.id, i])), out = [];
    for (const k in K) for (const id of K[k]) { let h = ""; try { h = ipHtml(id) + relBox(id); } catch (e) { out.push([k, id, id, ["won't open: " + e.message], 0]); continue; } if (!h) { out.push([k, id, String(nameOf(id) || id), ["no page"], 0]); continue; }
      const d = document.createElement("div"); d.dataset.self = id; d.innerHTML = h; ipNoPin(id, d); d.querySelectorAll(".ipcl,.ipnv").forEach(x => x.remove()); nlinkify(d);
      const to = [...d.querySelectorAll("[data-ipg],[data-jump],.nlk,.relx [data-mpin]")].some(e => { const t = e.dataset.ipg || e.dataset.jump || e.dataset.mpin || e.textContent; return t && t !== id; });
      const i = spots.get(id), pl = i && placeOf(i), lack = [];
      if (!to) lack.push("link"); if (!d.querySelector(".iplead.sa")) lack.push("answer"); if (!picsOf(id).length && !/^[wd]\d/.test(id) || /^[wd]\d/.test(id) && !d.querySelector(".iphero img")) lack.push("picture");
      if (!d.querySelector("[data-mpin],[data-msmap],[data-wpt],[data-pin],[data-mplc],[data-mly],[data-mlyp],[data-mpk],[data-lyo],.acts [data-mq],.ipnp")) lack.push("map");
      const v = /^d\d/.test(id) ? (VINFO[id] || [])[4] || VSPOT[id] : /^w\d/.test(id) ? 1 : i ? i.r || (pl && pl.g) : (SECRETS.concat(ENC).find(x => x[0] === id) || [])[3]; if (!v && !/^(missions|side quests)$/.test(k)) lack.push("area");
      out.push([k, id, String(nameOf(id) || (d.querySelector("h2") || {}).textContent || id).replace(/<[^>]*>/g, ""), lack, /\((one|1) (source|guide|map|video)\)|\bone-source\b/i.test(d.textContent) ? 1 : 0]); }
    return out; });
  await b.close(); srv.close();
  const mark = r => r[3].length >= 3 ? "Missing" : r[3].length ? "Needs detail" : r[4] ? "Unconfirmed" : "Complete", bad = rows.filter(r => /won't open|no page/.test(r[3][0] || ""));
  if (arg("--json")) fs.writeFileSync(arg("--json"), JSON.stringify(rows.map(r => ({ kind: r[0], id: r[1], name: r[2], mark: mark(r), lacks: r[3], oneSource: !!r[4] })), null, 1));
  const L = arg("--list"), lk = arg("--lack");
  if (L) rows.filter(r => r[0] === L && (lk ? r[3].includes(lk) : r[3].length)).sort((a, b) => b[3].length - a[3].length).forEach(r => console.log(`${r[1]}  ${r[2]}  | ${r[3].join(", ")}`));
  else { const P = ["link", "answer", "picture", "map", "area"], M = ["Complete", "Unconfirmed", "Needs detail", "Missing"], pad = (s, n) => String(s).padStart(n);
    console.log("kind".padEnd(12) + pad("pages", 6) + M.map(m => pad(m, 13)).join("") + "  | no " + P.map(x => pad(x, 8)).join(""));
    [...new Set(rows.map(r => r[0]))].forEach(k => { const R = rows.filter(r => r[0] === k); console.log(k.padEnd(12) + pad(R.length, 6) + M.map(m => pad(R.filter(r => mark(r) === m).length, 13)).join("") + "  |    " + P.map(x => pad(R.filter(r => r[3].includes(x)).length, 8)).join("")); }); }
  if (bad.length) console.log(`${bad.length} pages didn't open: ` + bad.slice(0, 10).map(r => `${r[1]} ${r[3][0]}`).join("; "));
  process.exit(bad.length ? 1 : 0); });

// Reads Emma's "Send my reports" code (More → Backup → Your reports; REVIEW-2 #1) and prints each report next to the item.
// Usage (repo root):  node tools/read_reports.js LFR1.xxxxx      (or pipe the code in:  node tools/read_reports.js < code.txt)
// A report is Emma confirming (✓ Right) or disputing (✗ Not right, with an optional note) an item or pin in her own game.
// Per docs/ACCURACY.md §3 that settles it: fix the data, mark the item confirmed, and log "Emma, in game, <date>" in docs/CONFLICTS.md.
// Reads only; changes nothing.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
let code = (process.argv[2] || "").trim();
if (!code) { try { code = fs.readFileSync(0, "utf8").trim(); } catch (e) {} }
const m = /LFR1\.([A-Za-z0-9+/=]+)/.exec(code);
if (!m) { console.error("No LFR1 code found. Usage: node tools/read_reports.js LFR1.xxxxx"); process.exit(1); }
const o = JSON.parse(decodeURIComponent(escape(Buffer.from(m[1], "base64").toString("binary"))));

// load the data files the way the app does (plain data, in index.html order)
const tags = [...fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="data\/([\w-]+)\.js"><\/script>/g)].map(x => x[1]);
const ctx = vm.createContext({ atob: s => Buffer.from(s, "base64").toString("binary") });
for (const f of tags) { try { new vm.Script(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8")).runInContext(ctx); } catch (e) { console.error(`data/${f}.js: ${e.message}`); } }
const D = new vm.Script(`({M:typeof M!=="undefined"?M:{}, SIDE:typeof SIDE!=="undefined"?SIDE:{}, COL:typeof COL!=="undefined"?COL:[], SECRETS:typeof SECRETS!=="undefined"?SECRETS:[], ENC:typeof ENC!=="undefined"?ENC:[], ACT:typeof ACT!=="undefined"?ACT:[], WDB:typeof WDB!=="undefined"?WDB:[], VDB:typeof VDB!=="undefined"?VDB:[], WUNQ:typeof WUNQ!=="undefined"?WUNQ:[], SHOPS:typeof SHOPS!=="undefined"?SHOPS:[], STY:typeof STY!=="undefined"?STY:[], MODS:typeof MODS!=="undefined"?MODS:[], PNS:typeof PNS!=="undefined"?PNS:[], LAYERS:typeof LAYERS!=="undefined"?LAYERS:{}, GMAN:typeof GMAN!=="undefined"?GMAN:{}, GRAND:typeof GRAND!=="undefined"?[...GRAND]:[]})`).runInContext(ctx);

const info = {};
Object.keys(D.M).forEach(k => (D.M[k] || []).forEach((x, i) => { info["m" + k + "-" + i] = { arr: "M", n: x.n || x[0], ch: +k, file: "missions.js" }; }));
Object.keys(D.SIDE).forEach(k => (D.SIDE[k] || []).forEach((x, i) => { info["sq" + k + "-" + i] = { arr: "SIDE", n: String(x[0]).split(":")[0], ch: +k, file: "missions.js" }; }));
D.COL.forEach(x => { info[x[0]] = { arr: "COL", n: x[2], ch: x[4], where: x[3], file: "finds.js" }; });
D.SECRETS.forEach(x => { info[x[0]] = { arr: "SECRETS", n: x[1], ch: x[2], where: x[3], file: "secrets.js" }; });
D.ENC.forEach(x => { info[x[0]] = { arr: "ENC", n: x[1], ch: x[2], where: x[4], file: "secrets.js" }; });
D.ACT.forEach(x => { info[x[0]] = { arr: "ACT", n: x[2], ch: x[4], where: x[3], file: "secrets.js" }; });
D.WDB.forEach(x => { info[x[0]] = { arr: "WDB", n: x[1], file: "weapons.js" }; });
D.VDB.forEach(x => { info[x[0]] = { arr: "VDB", n: x[1], file: "weapons.js" }; });
D.WUNQ.forEach(x => { info[x[0]] = { arr: "WUNQ", n: x[1], ch: x[5], file: "weapons.js" }; });
[["SHOPS", 3], ["STY", 3], ["MODS", 4], ["PNS", 2]].forEach(([a, w]) => D[a].forEach(x => { info[x[0]] = { arr: a, n: x[1], where: x[w], file: "shops.js" }; }));

const pin = id => D.GMAN[id] ? (D.GMAN[id].length === 2 ? "exact pin (GMAN)" : "dashed pin (GMAN)") : D.GRAND.includes(id) ? "shaded area (GRAND)" : "no own pin";
const R = Object.entries(o.r || {}).sort((a, b) => (a[1].ok - b[1].ok) || (a[1].at - b[1].at));
const day = t => new Date(t).toISOString().slice(0, 10);
console.log(`${R.length} report${R.length === 1 ? "" : "s"} from Chapter ${o.ch}, sent ${day(o.at)}: ${R.filter(r => !r[1].ok).length} not right, ${R.filter(r => r[1].ok).length} right.\n`);
for (const [id, r] of R) {
  const lm = /^ly:([^:]+):(-?[\d.]+),(-?[\d.]+)$/.exec(id), lp = lm && D.LAYERS && D.LAYERS[lm[1]] && D.LAYERS[lm[1]].pts.find(p => p[0] === +lm[2] && p[1] === +lm[3]);
  const i = lp ? { n: `${D.LAYERS[lm[1]].name}: ${lp[3]}`, where: lp[4], arr: "LAYERS." + lm[1], file: "map.js" } : info[id] || { n: "(id not in the data: own pin, place or layer spot?)" };
  console.log(`${r.ok ? "RIGHT    " : "NOT RIGHT"} ${id}  ${i.n}${i.ch ? "  (Ch " + i.ch + ")" : ""}  [${i.arr || "?"} in data/${i.file || "?"}, ${pin(id)}]  ${day(r.at)}, she was in Ch ${r.ch}`);
  if (r.n) console.log(`          her note: ${r.n}`);
  if (i.where) console.log(`          our text: ${String(i.where).replace(/<[^>]+>/g, "").slice(0, 220)}`);
  if (o.mv && o.mv[id]) console.log(`          she moved its pin to game x,y ${o.mv[id].join(", ")}`);
}
// pins she moved with Move pin (st.mv, game coordinates like GMAN): where she found it in her game
const MV = Object.entries(o.mv || {}).filter(([id]) => !(o.r || {})[id]);
if (MV.length) { console.log(`\n${MV.length} pin${MV.length === 1 ? "" : "s"} she moved to where she found ${MV.length === 1 ? "it" : "them"} (game x,y; compare with GMAN):`);
  for (const [id, g] of MV) { const i = info[id] || { n: id.startsWith("atm") ? "ATM #" + id.slice(3) : "(not in the data)" }; console.log(`  ${id}  ${i.n}  →  ${g.join(", ")}  (ours: ${D.GMAN[id] ? D.GMAN[id].slice(0, 2).join(", ") : pin(id)})`); } }

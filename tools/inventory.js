// Data inventory: every item id, map pin and area, so no change silently drops one.
// Usage (repo root):
//   node tools/inventory.js            compare data/*.js with docs/inventory-baseline.json; exit 1 if any id vanished
//   node tools/inventory.js --write    record the current ids as the new baseline (only after a reviewed migration)
// A removed or renamed id must be listed in docs/inventory-baseline.json "moved": {"oldId": "newId or reason"}.
// Plain Node, no browser. Handles Windows line endings.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, ".."), bf = path.join(root, "docs/inventory-baseline.json");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8").replace(/\r\n/g, "\n");
const tags = [...html.matchAll(/<script src="data\/([\w-]+)\.js"><\/script>/g)].map(m => m[1]);
const ctx = vm.createContext({ atob: s => Buffer.from(s, "base64").toString("binary") });
for (const f of tags) new vm.Script(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8").replace(/\r\n/g, "\n") + "\n;globalThis.__g = {M, SIDE, COL, SECRETS, ENC, ACT, WDB, VDB, WUNQ, GOPS, SHOPS, MODS, PNS, STY, WIKI, GPL, GMAN, GRAND, ATMS, ...(typeof ALIAS === 'object' ? {ALIAS} : {})};".repeat(f === tags[tags.length - 1] ? 1 : 0), { filename: f }).runInContext(ctx);
const g = ctx.__g, ids = a => a.map(x => String(x[0]));
const inv = {
  M: Object.entries(g.M).flatMap(([ch, l]) => l.map((m, i) => String(m.id || m[0] || ch + "-" + i))),
  SIDE: Object.entries(g.SIDE).flatMap(([k, l]) => l.map((s, i) => "sq" + k + "-" + i + ":" + s[0])),
  COL: ids(g.COL), SECRETS: ids(g.SECRETS), ENC: ids(g.ENC), ACT: ids(g.ACT), WDB: ids(g.WDB), VDB: ids(g.VDB),
  WUNQ: ids(g.WUNQ), GOPS: g.GOPS.map(x => "go" + x[0]), SHOPS: ids(g.SHOPS), MODS: ids(g.MODS), PNS: ids(g.PNS),
  STY: ids(g.STY), WIKI: ids(g.WIKI), GPL: g.GPL.map(x => x[0]), GMAN: Object.keys(g.GMAN), GRAND: [...g.GRAND],
  ATMS: [String(g.ATMS.length)],
};
if (process.argv.includes("--write")) {
  const old = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, "utf8")) : {};
  fs.writeFileSync(bf, JSON.stringify({ date: new Date().toISOString().slice(0, 10), moved: old.moved || {}, inv }, null, 1) + "\n");
  console.log("Baseline written:", Object.entries(inv).map(([k, v]) => k + " " + v.length).join(", ")); process.exit(0);
}
const base = JSON.parse(fs.readFileSync(bf, "utf8")), moved = base.moved || {}, out = [];
for (const [k, list] of Object.entries(base.inv)) {
  const now = new Set(inv[k] || []);
  if (k === "ATMS") { if (+(inv.ATMS || [0])[0] < +list[0]) out.push(`ATMS: ${list[0]} at baseline, ${inv.ATMS[0]} now`); continue; }
  for (const id of list) if (!now.has(id) && !moved[id]) out.push(`${k}: ${id} is gone (add it back, or list it in "moved" with its new id and why)`);
}
const added = Object.entries(inv).map(([k, v]) => [k, v.filter(x => !new Set(base.inv[k] || []).has(x)).length]).filter(x => x[1] && x[0] !== "ATMS");
console.log(out.length ? out.join("\n") : "OK: nothing from the baseline is missing.");
if (added.length) console.log("New since baseline: " + added.map(x => x[0] + " +" + x[1]).join(", "));
process.exit(out.length ? 1 : 0);

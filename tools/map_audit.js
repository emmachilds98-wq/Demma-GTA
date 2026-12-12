#!/usr/bin/env node
/* Show on map audit (HANDOFF §4 item 10, 11 Dec 2026): which entries in each list can open the in-app map (own pin or start pin) and which can't.
   Usage: node tools/map_audit.js [--md docs/MAP-LINKS.md]   (serves the repo itself on a free port; needs Playwright) */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(__dirname, "..");
const T = {".html":"text/html", ".js":"text/javascript", ".json":"application/json", ".css":"text/css", ".jpg":"image/jpeg", ".webp":"image/webp", ".png":"image/png", ".svg":"image/svg+xml"};
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, {"content-type": T[path.extname(f)] || "application/octet-stream"}); r.end(d); }); });
srv.listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", e => console.error("page error:", e.message));
  await p.addInitScript(() => localStorage.setItem("leonida-guide", JSON.stringify({done:{}, ch:2, fch:2, v2:1})));
  await p.goto(`http://localhost:${srv.address().port}/#now`); await p.waitForTimeout(2500);
  const a = await p.evaluate(() => window.mapAudit());
  await b.close(); srv.close();
  let tot = 0, got = 0; const md = ["# Show on map coverage", "", `Made by \`node tools/map_audit.js --md docs/MAP-LINKS.md\` on ${new Date().toISOString().slice(0, 10)}. "Can open the map" = the entry has its own pin, area or start pin (main missions: a start spot in MSPOT, index.html; their button shows only up to her chapter). The fill-in list for the content lane is under each heading.`, "", "| List | Entries | Can open the map | Missing |", "|---|---|---|---|"];
  for (const [k, o] of Object.entries(a)) { tot += o.n; got += o.map; console.log(`${k.padEnd(18)} ${String(o.map).padStart(4)} of ${String(o.n).padEnd(4)} missing ${o.n - o.map}`); md.push(`| ${k} | ${o.n} | ${o.map} | ${o.n - o.map} |`); }
  console.log(`All lists        ${got} of ${tot} (${Math.round(got * 100 / tot)}%)`); md.push(`| **All** | ${tot} | ${got} | ${tot - got} |`, "");
  for (const [k, o] of Object.entries(a)) if (o.miss.length) md.push(`## ${k}: ${o.miss.length} without a map link`, "", o.miss.map(x => "- " + x).join("\n"), "");
  const i = process.argv.indexOf("--md"); if (i > 0) { fs.writeFileSync(path.resolve(root, process.argv[i + 1]), md.join("\n")); console.log("wrote " + process.argv[i + 1]); }
});

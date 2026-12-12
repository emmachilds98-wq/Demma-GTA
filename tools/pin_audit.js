/* Pin audit (12 Dec 2026): how is every item placed on the map? spot = its own exact pin (GMAN [x, y]), rand = a shaded area or a ring (GMAN [x, y, r] / GRAND),
   town with a name / near / region = FALLBACK guesses from the words in its text (a town centre, a place name found in the text, a county): never a real position.
   Usage: node tools/pin_audit.js [--md out.md]. Exits 1 when an item NOT in docs/pin-guess-baseline.json is placed by a guess (goal: empty baseline). */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const md = process.argv.includes("--md") ? process.argv[process.argv.indexOf("--md") + 1] : null;
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") u = "/index.html"; const f = path.join(root, u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 420, height: 900 }, serviceWorkers: "block" });
  await p.addInitScript(() => localStorage.setItem("leonida-guide", JSON.stringify({ done: {}, ch: 5, fch: "all", v2: 1 })));
  await p.goto(`http://localhost:${srv.address().port}/`);
  await p.waitForFunction(() => window.placeAudit, null, { timeout: 20000 });
  const rows = await p.evaluate(() => window.placeAudit());
  const by = {}; rows.forEach(r => (by[r.how] = by[r.how] || []).push(r));
  /* "town" with no place name is a GMAN ring [x, y, r] (a dashed ring: allowed); with a name it is a town-centre guess */
  const bad = rows.filter(r => r.how === "near" || r.how === "region" || (r.how === "town" && r.near));
  console.log(Object.entries(by).map(([k, v]) => k + " " + v.length).join(", "));
  if (md) fs.writeFileSync(md, "# Items placed by a guess (town centre, a name found in the text, or a county)\n\nRun `node tools/pin_audit.js --md docs/PIN-GUESSES.md`. Each needs a real pin (GMAN) from a source point, or a ring.\n\n" + bad.map(r => `- ${r.id} ${r.n}: ${r.how}${r.near ? " (" + r.near + ")" : ""}`).join("\n") + "\n");
  /* Ratchet: docs/pin-guess-baseline.json lists the ids still placed by a guess. A NEW guess fails; --save-baseline rewrites the list (it may only shrink). */
  const bf = path.join(root, "docs/pin-guess-baseline.json"), ids = bad.map(r => r.id);
  if (process.argv.includes("--save-baseline")) fs.writeFileSync(bf, JSON.stringify(ids));
  const base = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, "utf8")) : [], fresh = ids.filter(i => !base.includes(i));
  console.log(bad.length + " items still placed by a guess (baseline " + base.length + "); " + (fresh.length ? "NEW guesses: " + fresh.join(" ") : "none new"));
  await b.close(); srv.close(); process.exit(fresh.length ? 1 : 0);
});

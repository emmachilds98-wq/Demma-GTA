// One-off split of index.html (Emma OK'd 29 Dec 2026, UPGRADE-PLAN E1): styles to app.css, the app script to js/*.js by area.
// Usage (repo root): node tools/split_app.js [--dry]
// The app script was one { } block; it becomes plain top-level code in several classic scripts, which share one global scope in load order.
// Each cut is checked to fall between whole statements (the code before it must parse on its own). Re-runnable only on an unsplit index.html.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, ".."), dry = process.argv.includes("--dry");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (/<link rel="stylesheet" href="app\.css/.test(html)) { console.log("already split"); process.exit(0); }
// 1. styles
const s0 = html.indexOf("<style>"), s1 = html.indexOf("</style>", s0);
if (s0 < 0 || s0 > html.indexOf("<body")) throw new Error("expected the <style> block in <head>");
const css = html.slice(s0 + 7, s1).replace(/^\n/, "");
// 2. the main script: the <script> block whose body starts with "{"
const m = /<script>\n\{\n/.exec(html); if (!m) throw new Error("main script block not found");
const b0 = m.index + m[0].length, e0 = html.indexOf("</script>", b0), tail = html.slice(b0, e0), close = tail.lastIndexOf("\n}\n");
if (close < 0 || tail.slice(close + 3).trim()) throw new Error("main block does not end with a closing brace");
const body = tail.slice(0, close + 1);
const CUTS = [["core", ""], ["pics", "const BLANK = "], ["cards", "/* REVIEW-3 #4 and #6 (6 Dec 2026): the same actions"], ["pages", "/* ===== Item page"],
  ["map", "/* ===== Map: an original drawing"], ["story", "/* 24 Dec 2026 (Emma: less bulky text)"], ["menu", "/* Side menu from the logo"], ["events", "/* REVIEW-3 #1 (6 Dec 2026): shop, salon"], ["home", "/* ===== Home screen"], ["looks", "/* ===== Look drawings"]];
const at = CUTS.map(([n, mk]) => { if (!mk) return 0; const i = body.indexOf("\n" + mk); if (i < 0 || body.indexOf("\n" + mk, i + 1) >= 0) throw new Error("marker not unique: " + mk); return i + 1; });
at.forEach((i, k) => { if (k && i <= at[k - 1]) throw new Error("markers out of order at " + CUTS[k][0]); if (i) new vm.Script(body.slice(0, i), { filename: "prefix-" + CUTS[k][0] }); });
const WHAT = {core: "start-up, saved progress and its safety copies, settings, chapter rules, search helpers",
  pics: "picture wiring: OPI/OPT packs, addTo (pictures on items), addG (galleries), credits by key prefix",
  cards: "card building blocks and the lists: Missions, side jobs, Collect, Secrets, My stuff, navigation and Back",
  pages: "item pages, Compare, gun builder, car builder",
  map: "the map: pins, layers, filters, pin sheets, Near here and the planner",
  story: "the Missions page: chapter panels, folding, More to do, page guides",
  menu: "side menu and search (answers, Did you mean, related links)",
  events: "name links in card text, share links and playthroughs, ticking with Undo, the main click and change handlers",
  home: "home screen, welcome and first visit, floating Back/Top pill",
  looks: "look drawings and Your look (hair, clothes, outfits, jewellery, tattoos)"};
const files = CUTS.map(([n], k) => [n, body.slice(at[k], k + 1 < at.length ? at[k + 1] : body.length)]);
const head = n => `/* js/${n}.js: ${WHAT[n]}.\n   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:\n   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */\n`;
const tags = files.map(([n]) => `<script src="js/${n}.js"></script>`).join("\n");
const out = html.slice(0, s0) + '<link rel="stylesheet" href="app.css">' + html.slice(s1 + 8, m.index) + tags + "\n" + html.slice(e0 + 9);
console.log(files.map(([n, t]) => `js/${n}.js ${(t.length / 1024).toFixed(0)} KB`).join(", ") + `; app.css ${(css.length / 1024).toFixed(0)} KB; index.html ${(html.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB`);
if (dry) process.exit(0);
fs.mkdirSync(path.join(root, "js"), { recursive: true });
fs.writeFileSync(path.join(root, "app.css"), "/* app.css: every style of the app (split from index.html on 29 Dec 2026). */\n" + css);
files.forEach(([n, t]) => fs.writeFileSync(path.join(root, "js", n + ".js"), head(n) + t));
fs.writeFileSync(path.join(root, "index.html"), out);

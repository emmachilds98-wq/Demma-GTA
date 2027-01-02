// The one list of photos still needed that have to be fetched on Emma's PC (the cloud can't reach the picture sites).
// Usage (repo root):  node tools/pc_photos.js [<pics repo>]        -> writes docs/PC-PHOTO-LIST.md
//                     node tools/pc_photos.js [<pics repo>] <layer> -> prints every spot of one map layer with no photo (e.g. cd, hp, mt)
// Counts public pictures and the private repo's pics.json, so a photo added on either side drops off the list next run.
const fs = require("fs"), path = require("path"), vm = require("vm"), { execFileSync } = require("child_process"), root = path.resolve(__dirname, "..");
const args = process.argv.slice(2), only = args.find(a => /^[a-z]{2}$/.test(a)), repo = args.find(a => a !== only) || path.join(root, "..", "demma-gta-pics"), pj = path.join(repo, "pics.json");
if (!fs.existsSync(pj)) { console.error("Need the private pictures repo: node tools/pc_photos.js <path to Demma-GTA-pics>"); process.exit(1); }
const priv = new Set(JSON.parse(fs.readFileSync(pj, "utf8")).flatMap(e => e.items));
const files = [...fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="(data\/[^"?]+)/g)].map(m => m[1]);
const D = vm.createContext({ console, window: {} }); vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n") + ";this.o={LAYERS,LYPT,COL,SECRETS,ENC,CLOTHES,STILLS};", D);
const { LAYERS, LYPT, COL, SECRETS, ENC, CLOTHES, STILLS } = D.o;
const esc = s => String(s == null ? "" : Array.isArray(s) ? s[0] : s).replace(/<[^>]*>/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim(), cut = (s, n) => s.length > n ? s.slice(0, n - 1).replace(/\s\S*$/, "") + "…" : s;
const stl0 = new Set(STILLS.add.map(a => a[0]));
const bare = k => LAYERS[k].pts.filter(p => { const id = `${k}:${p[0]},${p[1]}`; return !/^Doubtful/.test(p[3]) && !(LYPT[id] || {}).p && !priv.has("ly:" + id) && !(p[6] && (priv.has(p[6]) || stl0.has(p[6]))); });
if (only) { bare(only).forEach(p => console.log(`ly:${only}:${p[0]},${p[1]} | ${p[3]} | ${cut(esc(p[4]), 160)}`)); process.exit(0); }
// public side: ask the app itself (tools/coverage.js)
const cov = JSON.parse(execFileSync("node", [path.join(root, "tools/coverage.js"), "--json"], { maxBuffer: 1 << 26 }).toString());
const need = (rows, i) => rows.filter(r => !r[i] && !priv.has(r[0]));
const LKC = {h: "Hairstyle", c: "Creative hair", k: "Hair colour", b: "Beard", m: "Makeup", n: "Nails", pc: "Piercing", gz: "Grill"};
const lks = need(cov.looks, 3);
// nothing to photograph: how-to cards, sounds, and things that differ every time
const SKIP = new Set("m1 m2 m9 m10 m11 s2 s6 s15 s16 s17 c35 e123 e125 e126 r135".split(" "));
const chN = c => c && c < 9 ? "Ch " + c : "Any", srt = (a, b) => (a.ch || 9) - (b.ch || 9);
const col = need(cov.col, 3).filter(r => !SKIP.has(r[0])).map(r => { const x = COL.find(c => c[0] === r[0]); return { id: r[0], n: r[1], ch: r[2], w: x[3] }; });
const sec = need(cov.sec, 3).filter(r => !SKIP.has(r[0])).map(r => { const x = SECRETS.find(c => c[0] === r[0]); return { id: r[0], n: r[1], ch: r[2], w: x[3], u: x[6] === "r" || x[7] === "r" || x.includes("r") }; });
const enc = need(cov.enc, 3).filter(r => !SKIP.has(r[0])).map(r => { const x = ENC.find(c => c[0] === r[0]); return { id: r[0], n: r[1], ch: r[2], w: x[4], u: x.includes("r") }; });
const out = [], tb = (h, rows) => { out.push(`| ${h.join(" | ")} |`, `|${h.map(() => "-").join("|")}|`, ...rows.map(r => `| ${r.join(" | ")} |`), ""); };
const item = l => tb(["", "Id", "What to get", "Where it is in the game", "Chapter"], l.sort(srt).map(x => ["☐", `\`${x.id}\``, esc(x.n) + (x.u ? " (one source: may not exist)" : ""), cut(esc(x.w), 150), chN(x.ch)]));
const wn = [...bare("wn").map(p => ["wn", p]), ...bare("ws").map(p => ["ws", p])], first = /Large Lure/;
wn.sort((a, b) => first.test(b[1][3]) - first.test(a[1][3]));
const exId = (k, a) => "x" + k + "-" + a.join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-");
const clo = CLOTHES.flatMap(([b, rows]) => rows.filter(r => { const id = exId("ci", [b, r[0]]); return !priv.has(id) && !stl0.has(id); }).map(r => [b, r]));
const ofDoc = fs.readFileSync(path.join(root, "docs/lanes/outfit-photo-needs.md"), "utf8").split("\n").filter(l => /^\| of-/.test(l)).map(l => l.split("|").slice(1, -1).map(s => s.trim())).filter(r => !priv.has("xof-" + r[0]));
const shops = need(cov.shops, 5), guns = need(cov.guns, 3), cars = need(cov.cars, 3);
const LAY = [["mu", "The mural lined up from the mark, and the mark or door you go up by", "KeenGamer, IGN, GTA BOOM or a 1010 murals video (private site)"], ["cd", "The card where it sits, or its drawing", "Long Road to 100 drawing per card"], ["cf", "The flamingo and what's around it", "Long Road to 100 drawing per flamingo"], ["uw", "The weapon where it lies", "GTA BOOM or GTABase weapon page"], ["kt", "The treasure and the wreck or landmark by it", "Long Road to 100, then a treasure guide video"], ["ud", "The wreck or sight on the seabed", "Dive-site guide video"], ["md", "The mat and the view", "Meditation guide video"], ["lw", "The watch on its table or shelf", "Watch-location video"], ["hp", "The package and the room or landmark", "Hidden-package video"], ["fs", "The safe and the door you go in by", "Safe-code guide pages and videos"], ["sc", "The keypad and where the code is written", "Safe-code guide pages and videos"], ["mt", "The glowing rock and the landmark beside it", "Meteorite video"], ["db", "The seabed spot", "Doubloon video (low value: the metal detector finds them)"], ["mb", "The magazine or book on its table", "Magazine-location video"], ["cp", "The clothing where it lies", "Free-clothes video"], ["sa", "The poster or mural", "Street-art video"], ["wp", "The weapon where it lies", "Weapon-location video"], ["so", "The car where it's parked", "gta6bible or GTABase car page"], ["sj", "The ramp from the run-up", "Stunt-jump video"]].filter(l => bare(l[0]).length);
const total = wn.length + sec.length + enc.length + col.length + ofDoc.length + lks.length + clo.length + shops.length + guns.length + cars.length;
out.push("# Photos to get on Emma's PC", "", `*Made by \`node tools/pc_photos.js <pics repo>\` on ${new Date().toISOString().slice(0, 10)}. Run it again after adding pictures: anything done drops off. Don't edit by hand.*`, "",
  `**${total} photos in the named lists below**, then the big map sets at the end. Emma asked for this list on 29 Dec 2026 ("Make a list for all photos needed via pc for when I'm next there"). Emma never takes screenshots: Claude fetches these when the PC is on and the Claude desktop app is open.`, "",
  "| List | Photos |", "|-|-|", `| 1. WAiNK scans | ${wn.length} |`, `| 2. Secrets | ${sec.length} |`, `| 3. Encounters | ${enc.length} |`, `| 4. Finds | ${col.length} |`, `| 5. Outfits, worn | ${ofDoc.length} |`, `| 6. Clothes | ${clo.length} |`, `| 7. Shops | ${shops.length} |`, `| 8. Cars and guns | ${cars.length + guns.length} |`, `| 9. Map sets (one photo per spot) | ${LAY.reduce((t, l) => t + bare(l[0]).length, 0)} |`, "",
  "## How to work through it", "",
  "1. Pull both repos on the PC. Do the lists in order: 1 is what Emma asked for, and inside each list Chapters 1 to 3 come first.",
  "2. Save each picture into the private repo and add a `pics.json` row with `items: [\"<id>\"]`, a caption that says what to look for, and the page it came from. The picture then shows first on that card or pin.",
  "3. Pictures from guide sites and ordinary YouTube videos go on the **private site only**. The public guide takes Rockstar's own pictures and CC BY video stills only (`docs/VIDEO-STILLS.md`).",
  "4. Never use leaked footage: skip any frame with a cartoon mascot, \"cyberleek\", QR codes or developer text on it.",
  "5. Check a site's robots.txt and terms before the first fetch. Sites that block tools stay blocked (`docs/SOURCES.md`).",
  "6. Every 50 or so: `python3 tools/private_pics.py build <pics repo>`, check, push, deploy, then run this script again.", "",
  `## 1. WAiNK scans (${wn.length})`, "", "Source: GTA BOOM shows a screenshot for each of the 108 stops, on four pages that start `gtaboom.com/gta-6-waink-locations-`: `mariana-county-fde6` (1 to 26), `vice-dale-county-dfd4` (27 to 64), `kelly-leonard-counties-fd76` (65 to 87), `lummox-county-f434` (88 to 108). Match by name. A few extra ones (QR codes, posters, the painted cat) aren't in those 108, so take a video frame. **Large Lure is stop 41.** Afterwards replace the weak pictures: Pelican Valley tower, sand vehicles, Wonder Whale, Fleeca Field.", "");
tb(["", "Id", "Scan", "What it looks like and where"], wn.map(([k, p]) => ["☐", `\`ly:${k}:${p[0]},${p[1]}\``, esc(p[3]), cut(esc(p[4]).replace(/^(Curiosity|Landmark|Sculpture)\. /, ""), 170)]));
const S3 = "Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list.";
out.push(`## 2. Secrets (${sec.length})`, "", S3 + " Eggflag links the video behind most of them. The pictures thread already looked at the guide sites on 29 Dec and found nothing, so go straight to video for the older ones.", ""); item(sec);
out.push(`## 3. Encounters (${enc.length})`, "", S3 + " Two long videos cover many at once: `2xg0XW2vEl0` (every random encounter) and `nry5ziEJA-Y` (Vice City).", ""); item(enc);
out.push(`## 4. Finds (${col.length})`, "", S3, ""); item(col);
out.push(`## 5. Outfits, worn (${ofDoc.length})`, "", "These outfit cards still show a drawing. Each needs one clear front-on photo of the piece being worn. Source: a try-on video for that shop (the Dan Allen Gaming swimsuit videos worked), or Viced's shop menu shots. Id for the photo: the clothing item's own id. Rebuild the outfit picture afterwards (`tools/outfit-photos` in the pics repo).", "");
tb(["", "Outfit", "Who", "Name", "Piece to photograph"], ofDoc.map(r => ["☐", `\`${r[0]}\``, r[1], r[2], r[3].replace(/^whole outfit came out wrong: /, "All of it: ")]));
/* 29 Dec 2026: salon looks that still show a drawing (no public picture, nothing in the private repo) */
out.push(`## 5b. Salon looks, drawn (${lks.length})`, "", "These Your look cards still show our drawing. Each needs one clear photo of the look on Jason or Lucia: the salon menu preview or a try-on video frame.", "");
tb(["", "Id", "Look", "Type"], lks.map(r => ["☐", `\`${r[0]}\``, esc(r[1]), LKC[r[2]] || r[2]]));
out.push(`## 6. Clothes (${clo.length})`, "", "Nearly all are rewards, so look for the mission or encounter video, not the shop. Souvenir ones are at Island Dreams, Key Lento.", "");
tb(["", "Id", "Piece", "How you get it"], clo.map(([b, r]) => ["☐", `\`${exId("ci", [b, r[0]])}\``, esc(r[0]), cut(esc(r[2]), 110)]));
out.push(`## 7. Shops (${shops.length})`, "", "A photo of the shop front. Source: a shop tour video, or the shop's page on GTABase or GTA BOOM.", "");
tb(["", "Id", "Shop", "Kind", "Where"], shops.map(s => ["☐", `\`${s[0]}\``, esc(s[1]), s[2], cut(esc(s[3]), 110)]));
out.push(`## 8. Cars and guns (${cars.length + guns.length})`, "", "Source: GTABase, PowerPyx or gta6vehiclelist.com car pages, then a video frame. Police, taxi and scenery versions come last.", "");
tb(["", "Id", "Name", "Kind"], [...guns, ...cars.slice().sort((a, b) => /no stats published/.test(a[2]) - /no stats published/.test(b[2]))].map(c => ["☐", `\`${c[0]}\``, esc(c[1]), esc(c[2])]));
out.push("## 10. Dress up (Emma OK'd PC use for this, 29 Dec 2026)", "", "Done: 18 example looks in the private repo's `figures/` (items `du-fig-J`, `du-fig-L`). Next, so the figure shows her own picks: one body per character at max fitness, front-on, plus a see-through layer per piece that lines up with it.", "", "- Canvas 600×1200 transparent WebP, character centred, top of head about y=60, soles about y=1160, same camera for every file of a pose.", "- Body: item `du-body-<J|L>-max-<pose>`. Piece: item `du-<xci clothes id>-<J|L>-<pose>`, colour name in the caption. Whole-outfit cut-out: item `du-fit-<J|L>-<pose>`.", "- Trial: pose 1, one body each and 2 or 3 pieces per slot (top, bottom, shoes, jacket, head, glasses), about 30 files.", "");
out.push("## 9. Map sets", "", "One photo per spot is the aim, most useful sets first. Print any set's spots, with ids and where to look, with `node tools/pc_photos.js <pics repo> <set>`. Long Road to 100's drawings are at `longroadto100.com/doodles/<name>.svg` (each guide page lists the names); check its terms first.", "");
tb(["Set", "What", "Spots with no photo", "Photo should show", "Source"], LAY.map(l => [`\`${l[0]}\``, LAYERS[l[0]].name, `${bare(l[0]).length} of ${LAYERS[l[0]].pts.length}`, l[1], l[2]]));
out.push("Left off on purpose: how-to cards, radio and sound secrets, and map pins you don't hunt for (shops, buses, chargers, food, loot boxes).", "");
fs.writeFileSync(path.join(root, "docs/PC-PHOTO-LIST.md"), out.join("\n"));
console.log(`docs/PC-PHOTO-LIST.md: ${total} named (scans ${wn.length}, secrets ${sec.length}, encounters ${enc.length}, finds ${col.length}, outfits ${ofDoc.length}, salon looks ${lks.length}, clothes ${clo.length}, shops ${shops.length}, cars and guns ${cars.length + guns.length})`);

// The whole of tools/regress.js, in parts run side by side, so a full run takes a fraction of the time (2 Jan 2027).
// Usage (repo root): node tools/regress-fast.js [--width 420] [--only 2]    Same scenarios, same counts, same exit code.
// It cuts regress.js at the comments listed in CUTS (each part starts from the same fresh seeded save) and gives every part the shared helpers.
// A new scenario goes in regress.js as before. If a cut's comment is reworded, this stops and says so rather than skipping anything.
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const CUTS = ["  // Map index column (6 Dec 2026)", "  // storage safety (5 Dec 2026", "  // REVIEW-3 batch 1, clearer cards and pins", "  // HOME-PLAN A and B: Now is the one home", "  // collectible hunt (wave 3 UX lane", "  // 12 Dec 2026 (Emma: \"Bring my progress over\" plus a full transfer check)"];
const src = fs.readFileSync(path.join(__dirname, "regress.js"), "utf8").split("\n"), arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ""; };
const start = src.findIndex(l => l.startsWith("  // first screen (REVIEW-2 item 9)")), end = src.findIndex(l => l.startsWith("  await b.close(); srv.close();"));
const at = CUTS.map(c => { const H = src.map((l, i) => l.startsWith(c) ? i : -1).filter(i => i >= 0); if (H.length !== 1) { console.log(`regress-fast: cut "${c.trim()}" found ${H.length} times; fix CUTS`); process.exit(1); } return H[0]; });
if (start < 0 || end < 0 || [start, ...at, end].some((x, i, a) => i && x <= a[i - 1])) { console.log("regress-fast: regress.js changed shape; fix the cuts"); process.exit(1); }
const marks = [start, ...at, end], parts = marks.slice(0, -1).map((a, i) => [a, marks[i + 1]]);
/* one-line helpers defined between scenarios (const name = async x => ...) are given to the later parts too */
const whole = t => { try { new (require("vm").Script)(`(async () => {${t}\n})`); return true; } catch (e) { return false; } }, helpers = [];
for (let i = start; i < end; i++) if (/^  const \w+ = (async )?(\w+|\([^)]*\)) => /.test(src[i])) { let j = i; while (j < i + 20 && !whole(src.slice(i, j + 1).join("\n"))) j++; helpers.push({ l: src.slice(i, j + 1).join("\n"), i }); i = j; }
const open = '  await p.goto(base + "#now"); await wait(900); await closeW(); await wait(300);';
src.forEach((l, i) => { if (/^  const (ch0|later) = /.test(l)) helpers.push({ l, i }); }); /* shared values the later parts read */
const t0 = Date.now(), W = arg("--width") || "420", only = +arg("--only");
Promise.all(parts.map(([a, z], n) => { if (only && only !== n + 1) return null;
  const body = [...src.slice(0, start), ...(n ? [open, ...helpers.filter(h => h.i < a).map(h => h.l)] : []), ...src.slice(a, z), ...src.slice(end)], f = path.join(__dirname, `.regress-part${n + 1}.tmp.js`); fs.writeFileSync(f, body.join("\n"));
  if (process.argv.includes("--write")) return null; /* leave the part files to look at */
  return new Promise(res => { let o = ""; const c = spawn(process.execPath, [f, "--width", W]); c.stdout.on("data", d => o += d); c.stderr.on("data", d => o += d); c.on("close", code => { fs.unlinkSync(f); res({ n: n + 1, code, o, s: Math.round((Date.now() - t0) / 1000) }); }); }); }).filter(Boolean)).then(R => {
  let ok = 0, bad = 0; R.forEach(r => { const m = r.o.match(/: (\d+) passed(?:, (\d+) failed)?/); if (m) { ok += +m[1]; bad += +(m[2] || 0); } else bad++; if (r.code || !m) console.log(`part ${r.n}: ` + r.o.split("\n").filter(l => /^- |rror/.test(l)).slice(0, 12).join("\n").slice(0, 2500)); });
  console.log(`width ${W}: ${ok} passed${bad ? `, ${bad} failed` : ""} (parts took ${R.map(r => r.s + " s").join(", ")})`); process.exit(R.some(r => r.code) ? 1 : 0); });

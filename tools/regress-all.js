// Runs tools/regress.js at 360, 420 and 1280 px at the same time (about a third of the time of three runs in a row).
// Usage (repo root): node tools/regress-all.js [widths...]   Exit code 1 if any width fails. Changes nothing in the repo.
const { spawn } = require("child_process"), path = require("path");
const widths = process.argv.slice(2).filter(x => /^\d+$/.test(x)); if (!widths.length) widths.push("360", "420", "1280");
let bad = 0;
Promise.all(widths.map(w => new Promise(res => {
  const c = spawn(process.execPath, [path.join(__dirname, "regress.js"), "--width", w]); let out = "";
  c.stdout.on("data", d => out += d); c.stderr.on("data", d => out += d);
  c.on("close", code => { if (code) bad = 1; res(out.trim().split("\n").filter(l => /^width|^- /.test(l)).join("\n") || `width ${w}: no result\n${out.slice(-300)}`); });
}))).then(r => { console.log(r.join("\n")); process.exit(bad); });

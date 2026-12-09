# Match unpacked frames of shop and salon menus to app items by the name on screen (Windows built-in OCR).
#   python -I -X utf8 ocr_match.py <framesdir> <out.json> --kinds salon,clothes,jewel,pierce [--who VIDEOID=L,VIDEOID=J] [--all]
# out.json: auto = register without review (score >= 0.92, at most 2 frames per item), low = check by eye,
# unmatched = frames whose menu text matched nothing. Items that already have a still are skipped unless --all.
import sys, os, json, re, glob, subprocess, tempfile, difflib, argparse
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
ap = argparse.ArgumentParser()
ap.add_argument("frames"); ap.add_argument("out")
ap.add_argument("--kinds", default="salon")
ap.add_argument("--who", default="")
ap.add_argument("--all", action="store_true")
a = ap.parse_args()
who = dict(x.split("=") for x in a.who.split(",") if x)

JS = r"""const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';this.o={L:LOOKS_RAW,C:CLOTHES,J:JEWEL,P:PIERCE}',c);console.log(JSON.stringify(c.o))"""
D = json.loads(subprocess.run(["node", "-e", JS, os.path.join(ROOT, "data", "looks.js")], capture_output=True, text=True, encoding="utf8", check=True).stdout)
exId = lambda k, parts: "x" + k + "-" + re.sub(r"[^a-z0-9]+", "-", "-".join(parts).lower())
norm = lambda s: re.sub(r"[^A-Z0-9]", "", s.upper().replace("&", "AND"))

targets = []  # (kind, item id, name, who, salon category letter)
kinds = a.kinds.split(",")
if "salon" in kinds:
    targets += [("salon", "lk%s-%s" % (r[0], r[3]), r[1], r[0][0], r[0][1]) for r in D["L"]]
if "clothes" in kinds:
    targets += [("clothes", exId("ci", [b, p[0]]), p[0], p[4], "") for b, rows in D["C"] for p in rows]
if "jewel" in kinds:
    targets += [("jewel", exId("jw", [r[2], r[3]]), r[2], r[0], "") for r in D["J"]]
if "pierce" in kinds:
    targets += [("pierce", exId("pc", [r[0], r[2], r[3]]), r[2], r[0], "") for r in D["P"]]

have = set()
if not a.all:
    have = {s["item"] for s in json.load(open(os.path.join(HERE, "stills.json"), encoding="utf8"))["stills"]}

# crop the menu header and the name/price panel, upscale, stack: much better OCR than the full frame
tmp = tempfile.mkdtemp(prefix="ocr")
paths = {}
for f in sorted(glob.glob(os.path.join(a.frames, "*.jpg"))):
    m = re.match(r"(.+)-(\d{4})\.jpg$", os.path.basename(f))
    if not m:
        continue
    im = Image.open(f).convert("L"); W, H = im.size
    head = im.crop((0, 0, int(W * .42), int(H * .12)))
    body = im.crop((0, int(H * .50), int(W * .52), int(H * .84)))
    canvas = Image.new("L", (body.width, head.height + body.height + 20), 0)
    canvas.paste(head, (0, 0)); canvas.paste(body, (0, head.height + 20))
    canvas = canvas.resize((canvas.width * 2, canvas.height * 2), Image.LANCZOS)
    p = os.path.join(tmp, os.path.basename(f)[:-4] + ".png"); canvas.save(p)
    paths[p] = (f, m.group(1), int(m.group(2)))
lst = os.path.join(tmp, "list.txt"); res = os.path.join(tmp, "ocr.json")
open(lst, "w", encoding="utf8").write("\n".join(paths))
subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", os.path.join(HERE, "ocr.ps1"), "-List", lst, "-Out", res], check=True)
ocr = json.load(open(res, encoding="utf-8-sig"))

# the category is the menu's own second header line; never guess it from a shop name like "Hair by Clair"
CATS = {"HAIRCOLOR": "k", "FACIALHAIRCOLOR": "k", "MAKEUP": "m", "NAILS": "n", "BEARD": "b", "FACIALHAIR": "b", "HAIRSTYLE": "hc"}
auto, low, unmatched = [], [], []
for p, (f, vid, t) in paths.items():
    lines = ocr.get(p) or []
    if isinstance(lines, str):
        lines = [lines]
    cat = next((CATS[norm(x)] for x in lines if norm(x) in CATS), "")
    cands = [norm(x) for x in lines] + [norm(lines[i] + lines[i + 1]) for i in range(len(lines) - 1)]
    scored = {}
    for kind, item, name, w, c in targets:
        if vid in who and w in ("J", "L") and w != who[vid]:
            continue
        if kind == "salon" and cat and c not in cat:
            continue
        n = norm(name)
        s = max((difflib.SequenceMatcher(None, n, x).ratio() for x in cands if x), default=0)
        if s > scored.get(item, (0,))[0]:
            scored[item] = (s, name, n)
    best = sorted(scored.items(), key=lambda kv: (-kv[1][0], -len(kv[1][2])))[:2]
    rec = {"video": vid, "t": t, "size": os.path.getsize(f)}
    if not best or best[0][1][0] < .75:
        unmatched.append({**rec, "text": lines}); continue
    item, (s, name, n) = best[0]
    rec.update(item=item, name=name, score=round(s, 3), text=lines)
    tie = len(best) > 1 and s - best[1][1][0] < .02
    if tie:
        rec["or"] = best[1][0]
    (auto if s >= .92 and not tie else low).append(rec)

kept, n = [], {}
for r in sorted(auto, key=lambda r: -r["size"]):
    if r["item"] in have or n.get(r["item"], 0) >= 2:
        continue
    if any(k["item"] == r["item"] and k["video"] == r["video"] and abs(k["t"] - r["t"]) < 6 for k in kept):
        continue
    n[r["item"]] = n.get(r["item"], 0) + 1; kept.append(r)
done = {r["item"] for r in kept}
low = [r for r in low if r["item"] not in have and r["item"] not in done]
json.dump({"auto": sorted(kept, key=lambda r: (r["video"], r["t"])), "low": low, "unmatched": unmatched}, open(a.out, "w", encoding="utf8"), indent=1, ensure_ascii=False)
print("frames %d: auto %d stills on %d items, %d low to check, %d unmatched" % (len(paths), len(kept), len(done), len(low), len(unmatched)))

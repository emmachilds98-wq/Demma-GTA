# Match unpacked frames of shop and salon menus to app items by the name on screen (Windows built-in OCR).
#   python -I -X utf8 ocr_match.py <framesdir> <out.json> --kinds salon,clothes,jewel,pierce [--who VIDEOID=L,VIDEOID=J] [--all]
# out.json: auto = register without review (score >= 0.92, at most 2 frames per item), low = check by eye,
# unmatched = frames whose menu text matched nothing. Items that already have a still are skipped unless --all.
import sys, os, json, re, glob, subprocess, tempfile, difflib, argparse, unicodedata
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
ap = argparse.ArgumentParser()
ap.add_argument("frames"); ap.add_argument("out")
ap.add_argument("--kinds", default="salon")
ap.add_argument("--who", default="")
ap.add_argument("--all", action="store_true")
ap.add_argument("--pair", action="store_true", help="with --who: skip an item only if it already has a still for THAT character (builds Jason + Lucia pairs)")
ap.add_argument("--shop", action="append", default=[], help="VIDEOID:start-end=Brand, from the video's chapters, for frames whose shop header will not read")
a = ap.parse_args()
who = dict(x.split("=") for x in a.who.split(",") if x)
shopmap = []
for x in a.shop:
    k, b = x.split("=", 1); v, r = k.rsplit(":", 1); lo, hi = r.split("-"); shopmap.append((v, int(lo), int(hi), b))

JS = r"""const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';this.o={L:LOOKS_RAW,C:CLOTHES,J:JEWEL,P:PIERCE,T:typeof TATTOOS==="undefined"?[]:TATTOOS}',c);console.log(JSON.stringify(c.o))"""
D = json.loads(subprocess.run(["node", "-e", JS, os.path.join(ROOT, "data", "looks.js")], capture_output=True, text=True, encoding="utf8", check=True).stdout)
exId = lambda k, parts: "x" + k + "-" + re.sub(r"[^a-z0-9]+", "-", "-".join(parts).lower())
norm = lambda s: re.sub(r"[^A-Z0-9]", "", unicodedata.normalize("NFKD", s).upper().replace("&", "AND"))

targets = []  # (kind, item id, name, who, salon category letter or clothes brand)
kinds = a.kinds.split(",")
if "salon" in kinds:
    targets += [("salon", "lk%s-%s" % (r[0], r[3]), r[1], r[0][0], r[0][1]) for r in D["L"]]
if "clothes" in kinds:
    targets += [("clothes", exId("ci", [b, p[0]]), p[0], p[4], b) for b, rows in D["C"] for p in rows]
if "jewel" in kinds:
    targets += [("jewel", exId("jw", [r[2], r[3]]), r[2], r[0], "") for r in D["J"]]
if "tattoo" in kinds:
    targets += [("tattoo", exId("tt", [b, r[0]]), r[0], r[4], b) for b, rows in D["T"] for r in rows]
if "pierce" in kinds:
    targets += [("pierce", exId("pc", [r[0], r[2], r[3]]), r[2], r[0], r[3]) for r in D["P"]]

have, havewho = set(), set()
if not a.all:
    _st = json.load(open(os.path.join(HERE, "stills.json"), encoding="utf8"))["stills"]
    have = {s["item"] for s in _st}
    havewho = {(s["item"], s["who"]) for s in _st if s.get("who")}
skip = lambda r: (r["item"], r.get("who")) in havewho if a.pair and r.get("who") in ("J", "L") else r["item"] in have

# crop the menu header and the name/price panel, upscale, stack: much better OCR than the full frame
# re-match from saved OCR (no OCR run): <framesdir> = a .json listing earlier out.json files; each keeps the text it read
if a.frames.endswith(".json"):
    paths, ocr = {}, {}
    for oj in json.load(open(a.frames, encoding="utf8")):
        fd = os.path.join(os.path.dirname(oj), "frames")
        d = json.load(open(oj, encoding="utf8"))
        for r in d["unmatched"] + d["low"] + d["auto"]:
            f = os.path.join(fd, "%s-%04d.jpg" % (r["video"], r["t"]))
            if os.path.exists(f) and r.get("text"):
                paths[f] = (f, r["video"], r["t"]); ocr[f] = r["text"]
else:
    tmp = tempfile.mkdtemp(prefix="ocr")
    paths = {}
    for f in sorted(glob.glob(os.path.join(a.frames, "*.jpg"))):
        m = re.match(r"(.+)-(\d{4})\.jpg$", os.path.basename(f))
        if not m:
            continue
        im = Image.open(f).convert("L"); W, H = im.size
        head = im.crop((0, 0, int(W * .80), int(H * .12)))
        body = im.crop((0, int(H * .50), int(W * .52), int(H * .84)))
        canvas = Image.new("L", (max(head.width, body.width), head.height + body.height + 20), 0)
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
BRANDS = {norm(b): b for b, _ in D["C"]}
if "tattoo" in kinds:
    BRANDS.update({norm(b): b for b, _ in D["T"] if b != "Any parlour"})
PRICE = re.compile(r"[$S]\s?\d{1,3}(,\d{3})?|\$")
auto, low, unmatched, seen = [], [], [], {}
lastbrand = {}  # the shop header is often hidden by a banner: carry it forward for a minute
for p, (f, vid, t) in sorted(paths.items(), key=lambda kv: (kv[1][1], kv[1][2])):
    lines = ocr.get(p) or []
    if isinstance(lines, str):
        lines = [lines]
    cat = next((CATS[norm(x)] for x in lines if norm(x) in CATS), "")
    cands = [norm(x) for x in lines] + [norm(lines[i] + lines[i + 1]) for i in range(len(lines) - 1)]
    banner = any(w in norm(" ".join(lines)) for w in ("SUBSCRIBE", "SUPPORT", "LIKEBELOW"))
    # in shop menus the item name is the line under the price, then the colour
    i = next((i for i, x in enumerate(lines) if "$" in x and re.search(r"\d", x)), None)
    shopmenu = i is not None and i + 1 < len(lines)
    brand = ""
    if lines:
        h = norm(re.sub(r"\s+[I|/]+$", "", lines[0]))
        brand = next((b for n_, b in BRANDS.items() if difflib.SequenceMatcher(None, n_, h).ratio() >= .85), "")
    if brand:
        lastbrand[vid] = (brand, t)
    elif vid in lastbrand and t - lastbrand[vid][1] <= 60:
        brand = lastbrand[vid][0]
    brand = brand or next((b for v, lo, hi, b in shopmap if v == vid and lo <= t <= hi), "")
    scored = {}
    for kind, item, name, w, c in targets:
        if vid in who and w in ("J", "L") and w != who[vid]:
            continue
        if kind == "salon" and cat and c not in cat:
            continue
        if kind == "clothes" and (not shopmenu or (brand and c != brand)):
            continue
        if kind == "tattoo" and (not shopmenu or (brand and c not in (brand, "Any parlour"))):
            continue
        variant = norm(lines[i + 2]) if shopmenu and len(lines) > i + 2 else ""
        if kind == "pierce" and (not shopmenu or (variant and difflib.SequenceMatcher(None, norm(c), variant).ratio() < .8)):
            continue
        n = norm(name)
        if n.startswith("AAA"):
            n = n[3:]  # OCR drops the AAA brand mark
        use = [norm(lines[i + 1])] if kind in ("clothes", "jewel", "tattoo", "pierce") and shopmenu else cands
        if kind == "tattoo" and shopmenu:
            use = use + [norm(lines[i + 1]) + variant]  # "EASTERN DRAGON" / "OUTLINE" = "Eastern Dragon (Outline)"
        s = max((difflib.SequenceMatcher(None, n, x).ratio() for x in use if x), default=0)
        if s > scored.get(item, (0,))[0]:
            scored[item] = (s, name, n)
    best = sorted(scored.items(), key=lambda kv: (-kv[1][0], -len(kv[1][2])))[:2]
    rec = {"video": vid, "t": t, "who": who.get(vid, ""), "size": os.path.getsize(f) - (10 ** 7 if banner else 0)}
    if shopmenu and ("clothes" in kinds or "jewel" in kinds or "tattoo" in kinds):
        nm = lines[i + 1].strip()
        k = (brand or (lines[0] if lines else ""), norm(nm))
        if k not in seen and len(norm(nm)) > 5:
            seen[k] = {"brand": k[0], "piece": nm.title(), "price": re.sub(r"^[^$]*", "", lines[i]).strip(),
                       "slot": lines[1].title() if len(lines) > 1 and i > 1 else "", "still": "yt-%s-%04d" % (vid, t), "video": vid, "t": t}
    if not best or best[0][1][0] < .75:
        unmatched.append({**rec, "text": lines}); continue
    item, (s, name, n) = best[0]
    if shopmenu:
        rec.update(brand=brand, colour=lines[i + 2].strip().title() if len(lines) > i + 2 else "")
    rec.update(item=item, name=name, score=round(s, 3), text=lines)
    tie = len(best) > 1 and s - best[1][1][0] < .02
    if tie:
        rec["or"] = best[1][0]
    if tie and s >= .92 and rec["or"][:3] != item[:3]:  # a clothes row and its glasses/jewellery row: same thing
        auto.append({**rec, "item": rec["or"]}); tie = False
    (auto if s >= .92 and not tie else low).append(rec)

kept, n = [], {}
for r in sorted(auto, key=lambda r: -r["size"]):
    if skip(r) or n.get(r["item"], 0) >= int(os.environ.get("MAXPER", 2)):
        continue
    if int(os.environ.get("MAXPER", 2)) <= 2 and any(k["item"] == r["item"] and k["video"] == r["video"] and abs(k["t"] - r["t"]) < 6 for k in kept):
        continue
    n[r["item"]] = n.get(r["item"], 0) + 1; kept.append(r)
done = {r["item"] for r in kept}
low = [r for r in low if not skip(r) and r["item"] not in done]
json.dump({"auto": sorted(kept, key=lambda r: (r["video"], r["t"])), "low": low, "unmatched": unmatched, "seen": list(seen.values())}, open(a.out, "w", encoding="utf8"), indent=1, ensure_ascii=False)
print("frames %d: auto %d stills on %d items, %d low to check, %d unmatched" % (len(paths), len(kept), len(done), len(low), len(unmatched)))

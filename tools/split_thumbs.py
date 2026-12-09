#!/usr/bin/env python3
"""Write every thumbnail in the op/ thumb packs (t, wt*, xt*, yt*) as its own small file, op/t/<key>.jpg.

The app loads a thumbnail from op/t/<key>.jpg first and only falls back to the whole pack if that file
is missing, so the home screen no longer downloads several MB of packs for a few small pictures.
Run after anything that rewrites a thumb pack (build_stills.py calls it at the end). Safe to rerun.
"""
import base64, glob, json, os, re, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "op", "t")
os.makedirs(out, exist_ok=True)
keep, n = set(), 0
for f in sorted(glob.glob(os.path.join(root, "op", "*.json"))):
    if not re.fullmatch(r"[wxy]?t\d*", os.path.basename(f)[:-5]):
        continue
    for k, v in json.load(open(f, encoding="utf-8")).items():
        ext = "webp" if v.startswith("data:image/webp;base64,") else "jpg"  # video stills are WebP since 9 Dec 2026
        if not re.fullmatch(r"[\w-]+", k) or not v.startswith("data:image/%s;base64," % ("webp" if ext == "webp" else "jpeg")):
            continue
        b = base64.b64decode(v.split(",", 1)[1])
        p = os.path.join(out, k + "." + ext)
        keep.add(k + "." + ext)
        if not os.path.exists(p) or open(p, "rb").read() != b:
            open(p, "wb").write(b); n += 1
gone = [x for x in os.listdir(out) if x not in keep]
for x in gone:
    os.remove(os.path.join(out, x))
print("op/t: %d thumbnails (%d written, %d removed)" % (len(keep), n, len(gone)))

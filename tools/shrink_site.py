#!/usr/bin/env python3
"""Deploy step after split_full.py: re-save the built site's JPEG pictures as WebP, inside the built site only.

Usage (repo root): python3 tools/shrink_site.py _site      (needs Pillow: pip install pillow)

Emma, 10 Dec 2026: the site must stay under GitHub Pages' 1 GB, for free. What this does, all in _site:
- op/f/*.jpg (official, wiki and gtadb pictures) -> op/f/*.webp at quality 85; the video stills are WebP already and are left alone.
- pt/ and mt/ map tiles *.jpg -> *.webp at quality 82.
- pp/*.json place-photo packs: each JPEG data URL becomes a WebP data URL at quality 82 (same keys, same file names).
Every file gets the .webp name; if WebP isn't smaller the original JPEG bytes go under that name (browsers sniff
the format, so it still shows). The app reads .webp for op/f and the tiles when build.js sets window.OPF (the deploy does).
The repo keeps its JPEGs, so local previews, tools and the checks run as before.
"""
import base64, glob, io, json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

site = sys.argv[1] if len(sys.argv) > 1 else "_site"
saved = {"op/f": 0, "tiles": 0, "pp": 0}

def webp(data, q):
    im = Image.open(io.BytesIO(data))
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    o = io.BytesIO()
    im.save(o, "WEBP", quality=q, method=4)
    return o.getvalue()

def one(job):
    f, q = job
    b = open(f, "rb").read()
    w = webp(b, q)
    # always write the .webp name (the app asks for it); keep the smaller bytes (a JPEG inside a .webp name still shows)
    open(f[:-4] + ".webp", "wb").write(w if len(w) < len(b) else b)
    os.remove(f)
    return len(b) - min(len(w), len(b))

def pack(p):
    d = json.load(open(p, encoding="utf-8"))
    before, n = os.path.getsize(p), 0
    for k, v in d.items():
        if isinstance(v, str) and v.startswith("data:image/jpeg;base64,"):
            b = base64.b64decode(v.split(",", 1)[1])
            w = webp(b, 82)
            if len(w) < len(b):
                d[k] = "data:image/webp;base64," + base64.b64encode(w).decode()
                n += 1
    json.dump(d, open(p, "w", encoding="utf-8"), separators=(",", ":"))
    return n, before - os.path.getsize(p)

def files(pool, pattern, q, key):
    fs = glob.glob(os.path.join(site, pattern), recursive=True)
    saved[key] += sum(pool.map(one, [(f, q) for f in fs], chunksize=16))
    return len(fs)

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        n1 = files(pool, "op/f/*.jpg", 85, "op/f")
        n2 = files(pool, "pt/**/*.jpg", 82, "tiles") + files(pool, "mt/**/*.jpg", 82, "tiles")
        r = list(pool.map(pack, glob.glob(os.path.join(site, "pp", "*.json"))))
    n3 = sum(a for a, _ in r); saved["pp"] = sum(b for _, b in r)
    print("shrink: %d op/f pictures, %d map tiles, %d place photos re-saved as WebP; saved %s" % (n1, n2, n3, ", ".join("%s %d MB" % (k, v >> 20) for k, v in saved.items())))

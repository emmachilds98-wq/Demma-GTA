#!/usr/bin/env python3
"""Deploy step: turn the op/ picture packs into one plain file per picture, inside the built site only.

Usage (from the repo root, after the site is gathered): python3 tools/split_full.py _site

The packs in op/*.json hold pictures as base64 data URLs, about a third bigger than the pictures themselves.
GitHub Pages stops at 1 GB, and by 10 Dec 2026 the site was at 792 MB, mostly packs. This writes every full-size
picture as _site/op/f/<key>.webp|jpg (the bytes as they are, no recompression), checks every key got its file,
then removes the packs from _site (thumbnails are already files in op/t/, see split_thumbs.py). The repo keeps
its packs, so build_stills.py and local previews work as before; the app only reads op/f/ when the deploy's
build.js says so (window.OPF). Nothing in the repo is changed.
"""
import base64, glob, json, os, re, sys

site = sys.argv[1] if len(sys.argv) > 1 else "_site"
op = os.path.join(site, "op")
out = os.path.join(op, "f")
os.makedirs(out, exist_ok=True)
packs = sorted(glob.glob(os.path.join(op, "*.json")))
thumbs = {os.path.basename(p)[:-5] for p in packs if re.fullmatch(r"[wxy]?t\d*", os.path.basename(p)[:-5])}
want, before, written = set(), 0, 0
for p in packs:
    before += os.path.getsize(p)
    name = os.path.basename(p)[:-5]
    if name in thumbs:
        continue
    for k, v in json.load(open(p, encoding="utf-8")).items():
        m = re.match(r"data:image/(webp|jpeg);base64,", v)
        if not m or not re.fullmatch(r"[\w-]+", k):
            sys.exit("split_full: unexpected entry %s in %s" % (k, name))
        ext = "webp" if m.group(1) == "webp" else "jpg"
        if ext != ("webp" if k.startswith("yt-") else "jpg"):
            sys.exit("split_full: %s is %s, but the app expects yt- keys as webp and the rest as jpg" % (k, ext))
        b = base64.b64decode(v[m.end():])
        open(os.path.join(out, k + "." + ext), "wb").write(b)
        want.add(k + "." + ext); written += len(b)
# every thumbnail in a thumb pack must already exist as a file before the packs go
tdir = os.path.join(op, "t")
for p in packs:
    if os.path.basename(p)[:-5] in thumbs:
        for k, v in json.load(open(p, encoding="utf-8")).items():
            ext = "webp" if v.startswith("data:image/webp") else "jpg"
            if not os.path.exists(os.path.join(tdir, k + "." + ext)):
                sys.exit("split_full: thumbnail file op/t/%s.%s is missing; run tools/split_thumbs.py" % (k, ext))
missing = [x for x in want if not os.path.exists(os.path.join(out, x))]
if missing:
    sys.exit("split_full: %d files not written, e.g. %s" % (len(missing), missing[:3]))
for p in packs:
    os.remove(p)
print("op/f: %d pictures, %d MB as files instead of %d MB of packs" % (len(want), written >> 20, before >> 20))

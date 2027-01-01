#!/usr/bin/env python3
"""Private-site deploy step (14 Dec 2026): pack the thumbnails into a few bundle files to stay under Cloudflare's file limit.

Usage: python3 tools/bundle_thumbs.py _cf

Cloudflare Pages takes at most 20,000 files per deployment, and by 14 Dec 2026 the private copy was at 18,882, about
7,000 of them thumbnails (op/t/<key>.jpg|webp, a few KB each). This moves every op/t file into one of 512 bundles,
op/tb/<n>.bin, where n = FNV-1a 32-bit hash of the file name, mod 512. Each bundle is: 4 bytes (little-endian length of
the index), the index as JSON {"<name>": [offset, length]}, then the pictures' bytes one after another, as they are.
functions/_middleware.js answers /op/t/<name> from the bundle, so the app and its URLs are unchanged.
30 Dec 2026: full-size private pictures at most 600 px wide (op/f/px-*.webp: clothes, jewellery) go the same way into op/fb/<n>.bin,
which made room for the pin photos. Bigger pictures stay plain files; the function falls back to them.
1 Jan 2027: the satellite-style map's zoom 7 and 8 tiles (ms/7, ms/8) go into ms/b/<x>_<y>.bin, one per zoom-6 tile, named "<zoom>-<x>_<y>.webp" inside.
Only the private copy is bundled: GitHub Pages has no functions and keeps the plain files.
"""
import json, os, re, struct, sys
from PIL import Image

N = 512
site = sys.argv[1] if len(sys.argv) > 1 else "_cf"
FULL_W = 600


def fnv(s):
    h = 0x811C9DC5
    for c in s.encode("utf-8"):
        h = ((h ^ c) * 16777619) & 0xFFFFFFFF
    return h


def bundle(kind, src, dst, names, key=lambda f: fnv(f) % N):
    groups = {}
    for f in names:
        groups.setdefault(key(f), []).append(f)
    os.makedirs(dst, exist_ok=True)
    for b, fs in groups.items():
        idx, data, off = {}, [], 0
        for f in fs:
            raw = open(os.path.join(src, f), "rb").read()
            idx[f] = [off, len(raw)]
            data.append(raw)
            off += len(raw)
        head = json.dumps(idx, separators=(",", ":")).encode("utf-8")
        with open(os.path.join(dst, "%s.bin" % b), "wb") as o:
            o.write(struct.pack("<I", len(head)) + head + b"".join(data))
    # check every picture can be read back from its bundle before removing the plain files
    for b, fs in groups.items():
        buf = open(os.path.join(dst, "%s.bin" % b), "rb").read()
        n = struct.unpack("<I", buf[:4])[0]
        idx = json.loads(buf[4:4 + n])
        for f in fs:
            o, l = idx[f]
            if buf[4 + n + o:4 + n + o + l] != open(os.path.join(src, f), "rb").read():
                sys.exit("bundle_thumbs: %s did not round-trip" % f)
    for f in names:
        os.remove(os.path.join(src, f))
    print("%s bundled: %d files into %d bundles" % (kind, len(names), len(groups)))


def narrow(path):
    try:
        with Image.open(path) as im:
            return im.width <= FULL_W
    except Exception:
        return False  # leave anything unreadable as a plain file


op = os.path.join(site, "op")
t, f = os.path.join(op, "t"), os.path.join(op, "f")
bundle("thumbnails", t, os.path.join(op, "tb"), sorted(x for x in os.listdir(t) if re.fullmatch(r"[\w-]+\.(jpg|webp)", x)))
if os.path.isdir(f):
    bundle("small full pictures", f, os.path.join(op, "fb"), sorted(x for x in os.listdir(f) if re.fullmatch(r"px-[\w-]+\.webp", x) and narrow(os.path.join(f, x))))
ms = os.path.join(site, "ms")
if os.path.isdir(os.path.join(ms, "8")):
    def parent(f):
        z, x, y = map(int, re.match(r"(\d)-(\d+)_(\d+)", f).groups())
        return "%d_%d" % (x >> (z - 7), y >> (z - 7))
    flat = os.path.join(ms, "flat")
    os.makedirs(flat)
    for z in ("7", "8"):
        for x in os.listdir(os.path.join(ms, z)):
            if x.endswith(".webp"):
                os.rename(os.path.join(ms, z, x), os.path.join(flat, z + "-" + x))
    bundle("satellite tiles", flat, os.path.join(ms, "b"), sorted(os.listdir(flat)), parent)
    os.rmdir(flat)

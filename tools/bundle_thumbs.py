#!/usr/bin/env python3
"""Private-site deploy step (14 Dec 2026): pack the thumbnails into a few bundle files to stay under Cloudflare's file limit.

Usage: python3 tools/bundle_thumbs.py _cf

Cloudflare Pages takes at most 20,000 files per deployment, and by 14 Dec 2026 the private copy was at 18,882, about
7,000 of them thumbnails (op/t/<key>.jpg|webp, a few KB each). This moves every op/t file into one of 256 bundles,
op/tb/<n>.bin, where n = FNV-1a 32-bit hash of the file name, mod 256. Each bundle is: 4 bytes (little-endian length of
the index), the index as JSON {"<name>": [offset, length]}, then the pictures' bytes one after another, as they are.
functions/_middleware.js answers /op/t/<name> from the bundle, so the app and its URLs are unchanged.
Only the private copy is bundled: GitHub Pages has no functions and keeps the plain files.
"""
import json, os, re, struct, sys

N = 256
site = sys.argv[1] if len(sys.argv) > 1 else "_cf"
src, dst = os.path.join(site, "op", "t"), os.path.join(site, "op", "tb")


def fnv(s):
    h = 0x811C9DC5
    for c in s.encode("utf-8"):
        h = ((h ^ c) * 16777619) & 0xFFFFFFFF
    return h


names = sorted(f for f in os.listdir(src) if re.fullmatch(r"[\w-]+\.(jpg|webp)", f))
groups = {}
for f in names:
    groups.setdefault(fnv(f) % N, []).append(f)
os.makedirs(dst, exist_ok=True)
total = 0
for b, fs in groups.items():
    idx, data, off = {}, [], 0
    for f in fs:
        raw = open(os.path.join(src, f), "rb").read()
        idx[f] = [off, len(raw)]
        data.append(raw)
        off += len(raw)
    head = json.dumps(idx, separators=(",", ":")).encode("utf-8")
    with open(os.path.join(dst, "%d.bin" % b), "wb") as o:
        o.write(struct.pack("<I", len(head)) + head + b"".join(data))
    total += len(fs)
# check every thumbnail can be read back from its bundle before removing the plain files
for f in names:
    p = os.path.join(dst, "%d.bin" % (fnv(f) % N))
    buf = open(p, "rb").read()
    n = struct.unpack("<I", buf[:4])[0]
    o, l = json.loads(buf[4:4 + n])[f]
    if buf[4 + n + o:4 + n + o + l] != open(os.path.join(src, f), "rb").read():
        sys.exit("bundle_thumbs: %s did not round-trip" % f)
for f in names:
    os.remove(os.path.join(src, f))
print("thumbnails bundled: %d files into %d bundles" % (total, len(groups)))

#!/usr/bin/env python3
"""Map upgrade (12 Dec 2026, Emma: "focus down to one map ... best scalability, definition ... removing the city names").

Builds the one base map `mt/<z>/<x>_<y>.jpg` (zoom 0-6, 1024 px tiles) from gtadb's label-free "day" tile set
(github.com/rolux/gtadb.org, maps/tiles/6/day/<z>/<z>,<y>,<x>.jpg, 256 px, real detail to zoom 6; CC BY 4.0, credited as gtadb).
Same grid as the old Yanis tiles, so pins don't move: gtadb pixel = our pixel + (3200, 3008) * 2^z / 16.

Get the tiles first (fast, about 150 MB):
  git clone --depth 1 --filter=blob:none --sparse https://github.com/rolux/gtadb.org.git /tmp/gtadb
  cd /tmp/gtadb && git sparse-checkout set --no-cone 'maps/tiles/6/day/'
Then: python3 tools/day_tiles.py /tmp/gtadb/maps/tiles/6/day
Zoom 7 (private site) is made from mt/6 by tools/tiles_z7.py in the hand-run "Map zoom 7 tiles" workflow; re-run it after this.
"""
import os, sys, math
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else "/tmp/gtadb/maps/tiles/6/day"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "mt")
W, H = 6600 / 16, 9180 / 16          # map size in our zoom-0 pixels
SEA = (47, 144, 176)                 # the day set's open sea

def tile(z, gx, gy, cache={}):
    p = os.path.join(SRC, str(z), f"{z},{gy},{gx}.jpg")
    if p not in cache:
        cache.clear() if len(cache) > 600 else None
        cache[p] = Image.open(p).convert("RGB") if os.path.exists(p) else None
    return cache[p]

def build(z):
    s = 2 ** z; ox, oy = 200 * s, 188 * s; nx, ny = math.ceil(W * s / 1024), math.ceil(H * s / 1024)
    d = os.path.join(OUT, str(z)); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    n = 0
    for x in range(nx):
        for y in range(ny):
            px, py = ox + x * 1024, oy + y * 1024; im = Image.new("RGB", (1024, 1024), SEA); got = 0
            for gx in range(px // 256, (px + 1023) // 256 + 1):
                for gy in range(py // 256, (py + 1023) // 256 + 1):
                    t = tile(z, gx, gy)
                    if t is None: continue
                    im.paste(t, (gx * 256 - px, gy * 256 - py)); got += 1
            if not got: continue
            im.save(os.path.join(d, f"{x}_{y}.jpg"), quality=84, optimize=True, progressive=True); n += 1
    print(f"z{z}: {n} tiles")

if __name__ == "__main__":
    for z in range(0, 7): build(z)

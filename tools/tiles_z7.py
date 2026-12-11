"""Make zoom-7 map tiles for the PRIVATE site (Emma, 11 Dec 2026: "increase zoom definition now in cloudflare").

Each zoom-6 tile (1024 px, mt/6 and pt/6) is run through Real-ESRGAN realesr-general-x4v3 (BSD-3) with a 32 px border
taken from its neighbours (no seams), then Lanczos down to 2048 px: one 2048 px zoom-7 tile per zoom-6 tile, same
x_y name (the app's zoom-7 layer uses tileSize 2048, so the grid is the same). Output: <out>/<style>/7/<x>_<y>.webp.
Runs in GitHub Actions (.github/workflows/tiles-z7.yml, 16 shards); the files go to the release "map-z7", which the
Cloudflare deploy step unpacks. They never go into this repo or GitHub Pages (Pages' 1 GB limit).
Usage: python3 tools/tiles_z7.py <weights.pth> <out dir> <shard> <shards> [mt pt]
"""
import sys, os, glob, time
import numpy as np, torch, torch.nn as nn, torch.nn.functional as F
from PIL import Image

class SRVGG(nn.Module):  # realesr-general-x4v3 = SRVGGNetCompact(64 feats, 32 convs, x4, PReLU)
    def __init__(s, nf=64, nc=32, up=4):
        super().__init__(); s.up = up; L = [nn.Conv2d(3, nf, 3, 1, 1), nn.PReLU(nf)]
        for _ in range(nc): L += [nn.Conv2d(nf, nf, 3, 1, 1), nn.PReLU(nf)]
        L += [nn.Conv2d(nf, 3 * up * up, 3, 1, 1)]; s.body = nn.ModuleList(L); s.ps = nn.PixelShuffle(up)
    def forward(s, x):
        o = x
        for l in s.body: o = l(o)
        return s.ps(o) + F.interpolate(x, scale_factor=s.up, mode="nearest")

B, T = 32, 1024
def tile(d, x, y, cache):
    k = (x, y)
    if k not in cache:
        f = glob.glob(f"{d}/{x}_{y}.*"); cache[k] = Image.open(f[0]).convert("RGB") if f else None
    return cache[k]

def padded(d, x, y, cache):
    c = tile(d, x, y, cache); a = np.zeros((T + 2 * B, T + 2 * B, 3), np.uint8)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            n = tile(d, x + dx, y + dy, cache)
            if n is None: continue
            sx0, sy0 = (T - B if dx < 0 else 0), (T - B if dy < 0 else 0)
            w = B if dx else T; h = B if dy else T
            px, py = (0 if dx < 0 else B if dx == 0 else B + T), (0 if dy < 0 else B if dy == 0 else B + T)
            a[py:py + h, px:px + w] = np.asarray(n)[sy0:sy0 + h, sx0:sx0 + w]
    # missing neighbours: repeat the tile's own edge so the model sees no black frame
    m = np.zeros(a.shape[:2], bool)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if tile(d, x + dx, y + dy, cache) is None:
                px, py = (0 if dx < 0 else B if dx == 0 else B + T), (0 if dy < 0 else B if dy == 0 else B + T)
                m[py:py + (B if dy else T), px:px + (B if dx else T)] = True
    if m.any():
        e = np.pad(np.asarray(c), ((B, B), (B, B), (0, 0)), mode="edge"); a[m] = e[m]
    return a

def main():
    w, out, sh, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); styles = sys.argv[5:] or ["mt", "pt"]
    torch.set_num_threads(os.cpu_count() or 4)
    m = SRVGG(); sd = torch.load(w, weights_only=True, map_location="cpu"); m.load_state_dict(sd.get("params", sd)); m.eval()
    jobs = sorted((s, f) for s in styles for f in glob.glob(f"{s}/6/*_*.*"))[sh::n]; t0 = time.time()
    for i, (s, f) in enumerate(jobs):
        x, y = map(int, os.path.basename(f).split(".")[0].split("_")); o = f"{out}/{s}/7/{x}_{y}.webp"
        if os.path.exists(o): continue
        os.makedirs(os.path.dirname(o), exist_ok=True); cache = {}
        a = padded(f"{s}/6", x, y, cache)
        if a.std() < 1.5: im = Image.fromarray(a[B:B + T, B:B + T]).resize((2 * T, 2 * T), Image.BICUBIC)  # flat sea/blank: no model needed
        else:
            with torch.inference_mode(): r = m(torch.from_numpy(a.astype(np.float32) / 255).permute(2, 0, 1)[None])
            r = (r[0].clamp(0, 1).permute(1, 2, 0).numpy() * 255 + .5).astype(np.uint8)[4 * B:4 * (B + T), 4 * B:4 * (B + T)]
            im = Image.fromarray(r).resize((2 * T, 2 * T), Image.LANCZOS)
        im.save(o, "WEBP", quality=80, method=4)
        if i % 10 == 0: print(f"{i + 1}/{len(jobs)} {s} {x}_{y} {time.time() - t0:.0f}s", flush=True)
    print("done", len(jobs), f"{time.time() - t0:.0f}s")

if __name__ == "__main__": main()

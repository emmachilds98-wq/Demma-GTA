#!/usr/bin/env python3
"""The optional satellite-style map (30 Dec 2026, Emma: "a optional change to realistic satellite type view ... default should be as is").

Paints `ms/<z>/<x>_<y>.webp` (zoom 0-6) from our own game-style tiles in `mt/` (gtadb.org day set, CC BY 4.0): every pixel is sorted
by colour into water, green land, sand, road, roof or town ground, then painted with textures made here (trees, grass, ripples, roof
shadows). It is a drawing in a satellite style, not a photograph and not game imagery: the satellite maps other sites use are rendered
from extracted game files, which this project never uses. Same grid as mt/, so pins don't move.
Run after any change to mt/:  python3 tools/sat_tiles.py [x0 y0 x1 y1  (zoom-6 tiles, for a test into /tmp/ms)]
Needs numpy, scipy, Pillow. About 5 minutes on 4 cores."""
import os, sys, numpy as np
from multiprocessing import Pool
from PIL import Image
from scipy import ndimage as nd
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
T, PAD, N = 1024, 40, 4096
OUT = os.path.join(R, "ms")
SEA = (47, 144, 176)

def periodic(seed, sig):
    a = np.random.default_rng(seed).standard_normal((N // 4, N // 4)).astype("f4")
    a = nd.gaussian_filter(a, sig / 4, mode="wrap"); a = (a - a.mean()) / a.std()
    return nd.zoom(np.pad(a, 1, mode="wrap"), 4, order=1)[2:2 + N, 2:2 + N] if sig > 6 else a

def fine(seed, sig):
    a = nd.gaussian_filter(np.random.default_rng(seed).standard_normal((N, N)).astype("f4"), sig, mode="wrap"); return a / a.std()

def trees(seed, step, rmin, rmax):
    """height (0-1), light from the north-west (-1..1) and a random rank per tree, wrapping at N"""
    g = np.random.default_rng(seed); H = np.zeros((N, N), "f4"); L = H.copy(); V = np.ones((N, N), "f4")
    for cy in range(0, N, step):
        for cx in range(0, N, step):
            r = g.uniform(rmin, rmax); x, y, v = cx + g.uniform(0, step), cy + g.uniform(0, step), g.random(); k = int(r) + 1
            yy, xx = np.mgrid[-k:k + 1, -k:k + 1]; d = np.hypot(xx, yy) / r; h = np.sqrt(np.clip(1 - d * d, 0, 1)) * (r / rmax)
            iy, ix = (yy + int(y)) % N, (xx + int(x)) % N; m = h > H[iy, ix]
            H[iy, ix] = np.where(m, h, H[iy, ix]); L[iy, ix] = np.where(m, -(xx + yy) / (1.42 * r), L[iy, ix]); V[iy, ix] = np.where(m, v, V[iy, ix])
    return H, L, V

TX = {}
def textures():
    TX.update(big=periodic(1, 420), mid=periodic(2, 90), sm=periodic(3, 22), grain=fine(4, .8), soft=fine(5, 2.2), rip=nd.gaussian_filter(fine(6, 1), (1.5, 6), mode="wrap"))
    TX["rip"] /= TX["rip"].std(); TX["tr"] = trees(7, 17, 7, 15); TX["yd"] = trees(8, 30, 6, 13)

def src(x, y):
    p = os.path.join(R, "mt", "6", f"{x}_{y}.jpg")
    return Image.open(p).convert("RGB") if os.path.exists(p) else None

def paint(a):
    x, y = a; c = src(x, y)
    if c is None: return 0
    S = T + 2 * PAD; im = Image.new("RGB", (S, S), SEA)
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            t = c if not (i or j) else src(x + i, y + j)
            if t: im.paste(t, (PAD + i * T, PAD + j * T))
    A = np.asarray(im, "f4"); r, g, b = A[..., 0], A[..., 1], A[..., 2]; lum = r * .3 + g * .59 + b * .11
    ix = (np.arange(S) + x * T - PAD) % N; iy = (np.arange(S) + y * T - PAD) % N; tx = lambda t: t[np.ix_(iy, ix)]
    ix3 = ((np.arange(S) + x * T - PAD) // 3 + 777) % N; iy3 = ((np.arange(S) + y * T - PAD) // 3 + 333) % N; wide = TX["big"][np.ix_(iy3, ix3)]
    big, mid, sm, grain, soft = (tx(TX[k]) for k in ("big", "mid", "sm", "grain", "soft"))
    s = lambda v, lo, hi: np.clip((v - lo) / (hi - lo), 0, 1)
    water = s(b - r, 48, 66); sand = s(r - b, 34, 48) * s(214 - g, 0, 10) * s(r - g, -4, 6)
    green = s(g - np.maximum(r, b), 5, 13) * (1 - s(lum, 176, 196)); roof = s(b - r, 15, 24) * s(g - r, 5, 11); road = s(lum, 181, 192)
    W = np.zeros((6, S, S), "f4"); left = np.ones((S, S), "f4")
    for i, w in ((0, water), (1, sand), (2, green), (4, roof), (3, road)): W[i] = left * w; left = left * (1 - w)
    W[5] = left; W = nd.gaussian_filter(W, (0, .7, .7))
    col = lambda *c: np.array(c, "f4")
    mix = lambda a, c, t: a * (1 - t[..., None]) + c * t[..., None]
    f = lambda c, k: (np.asarray(c, "f4") if np.ndim(c) == 3 else np.broadcast_to(col(*c), (S, S, 3))) * k[..., None]
    # water: the source's own depth steps, smoothed
    dep = nd.gaussian_filter(s(lum, 122, 158), 9); shore = nd.gaussian_filter(1 - W[0], 13)
    wc = mix(mix(np.broadcast_to(col(12, 47, 62), (S, S, 3)), col(24, 84, 92), dep), col(72, 122, 112), np.clip(shore * 1.5 - .12, 0, .75)); wc = f(wc, 1 + .035 * tx(TX["rip"]) + .03 * mid + .03 * wide)
    relief = np.clip(lum / np.maximum(nd.gaussian_filter(lum * W[2], 60) / np.maximum(nd.gaussian_filter(W[2], 60), .02), 60), .6, 1.35) ** 1.7
    dry = s(r - b, -20, 25)
    grass = mix(mix(np.broadcast_to(col(70, 84, 44), (S, S, 3)), col(98, 98, 56), s(mid + .6 * wide, -.4, 2)), col(112, 104, 62), dry * .6)
    grass = f(grass, (1 + .05 * grain + .06 * soft + .05 * sm) * relief)
    H, Lt, V = (tx(t) for t in TX["tr"]); near = nd.gaussian_filter(W[3] + W[4], 9)
    dens = np.clip(.52 + .34 * wide + .26 * big + .22 * mid - 1.3 * near + .25 * (1 - s(lum, 118, 150)), 0, .97); tree = s(dens - V, 0, .05) * s(H, .05, .3) * s(W[2], .5, .9)
    tcol = f(mix(np.broadcast_to(col(38, 54, 27), (S, S, 3)), col(60, 72, 34), s(V * 1.7 + .2 * soft, .3, 1.5)), (.78 + .36 * Lt + .14 * H + .09 * grain) * relief ** .7)
    sc = f((190, 174, 138), 1 + .035 * grain + .05 * sm + .03 * mid)
    hw = s(r - b, 6, 26); rc = f(mix(np.broadcast_to(col(126, 123, 118), (S, S, 3)), col(150, 145, 132), hw), 1 + .015 * soft + .025 * mid + .02 * grain)
    tone = s(mid + .35 * big, -1.7, 1.7); fc = mix(mix(np.broadcast_to(col(112, 108, 106), (S, S, 3)), col(196, 192, 184), tone), col(164, 124, 94), s(-.35 * mid + big, .7, 1.1) * .5); fc = f(fc, np.clip(lum / 165, .72, 1.25) * (1 + .03 * grain + .03 * soft))
    uc = mix(mix(np.broadcast_to(col(108, 104, 94), (S, S, 3)), col(134, 126, 110), s(sm, -.6, 1.6)), col(76, 86, 50), s(mid + .8 * sm + .4 * big, .2, 1.1) * .85); uc = f(uc, 1 + .06 * grain + .07 * soft)
    out = wc * W[0][..., None] + sc * W[1][..., None] + grass * W[2][..., None] + rc * W[3][..., None] + fc * W[4][..., None] + uc * W[5][..., None]
    # shade: roofs throw a shadow to the south-east, trees a small one
    sh = np.zeros((S, S), "f4")
    for k in range(3, 14, 2): sh = np.maximum(sh, nd.shift(W[4], (k, k), order=0))
    out *= (1 - .5 * nd.gaussian_filter(np.clip(sh - W[4], 0, 1), 1.2) * (1 - .6 * W[0] - .55 * W[3]))[..., None]
    out = mix(out, tcol, tree) * (1 - .42 * np.clip(nd.shift(tree, (5, 5), order=0) - tree, 0, 1) * (1 - W[0] - .75 * W[3]))[..., None]
    # a few trees in yards, parks and along streets
    H, Lt, V = (tx(t) for t in TX["yd"]); yard = s(np.clip(.3 + .2 * mid + .12 * big, 0, .6) - V, 0, .04) * s(H, .05, .3) * s(nd.gaussian_filter(W[5], 4), .55, .85)
    out = mix(out, f((50, 66, 34), .8 + .38 * Lt + .1 * grain), yard); out *= (1 - .4 * np.clip(nd.shift(yard, (6, 6), order=0) - yard, 0, 1) * W[5])[..., None]
    out = Image.fromarray(np.clip(out[PAD:-PAD, PAD:-PAD] * 1.1 + 2, 0, 255).astype("u1")); out.save(f"{OUT}/6/{x}_{y}.webp", quality=58, method=5); return 1

def halve(a):
    z, x, y = a; im = Image.new("RGB", (2 * T, 2 * T), (12, 47, 62)); n = 0
    for i in (0, 1):
        for j in (0, 1):
            p = f"{OUT}/{z + 1}/{2 * x + i}_{2 * y + j}.webp"
            if os.path.exists(p): im.paste(Image.open(p), (i * T, j * T)); n += 1
    if n: im.resize((T, T), Image.BOX).save(f"{OUT}/{z}/{x}_{y}.webp", quality=66, method=5)
    return n

if __name__ == "__main__":
    Image.MAX_IMAGE_PIXELS = None; box = [int(v) for v in sys.argv[1:5]]
    if box: OUT = "/tmp/ms"
    for z in range(7): os.makedirs(f"{OUT}/{z}", exist_ok=True)
    textures(); L = [tuple(map(int, f[:-4].split("_"))) for f in os.listdir(os.path.join(R, "mt", "6"))]
    if box: L = [t for t in L if box[0] <= t[0] <= box[2] and box[1] <= t[1] <= box[3]]
    with Pool(4) as p:
        print("z6", sum(p.imap_unordered(paint, L, 4)), flush=True)
        for z in range(5, -1, -1): L = sorted({(x // 2, y // 2) for x, y in L}); print(f"z{z}", sum(1 for n in p.imap_unordered(halve, [(z, *t) for t in L]) if n), flush=True)

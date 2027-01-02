#!/usr/bin/env python3
"""The optional satellite-style map (30 Dec 2026, Emma: "a optional change to realistic satellite type view ... default should be as is";
redrawn 1 Jan 2027, Emma: "improve the detail of the satellite map as you zoom").

Paints satellite-style tiles from our own game-style map (gtadb.org day set, CC BY 4.0), so pins never move. Shapes are real: coast, roads,
car parks, buildings, roof lines, pools, hills. Surfaces are our own painting: roof colours, roof units, trees, lawns, road markings, waves.
It is a drawing, not a photograph and not game imagery: the satellite maps other sites use are rendered from extracted game files, which
this project never uses.

Zoom 8 (12.5 cm a pixel) is painted from the zoom-7 tiles (release map-z7), then halved down to zoom 0, so every zoom shows the same place.
  <out>/ms/0..6  1024 px tiles, committed to this repo as ms/ (both sites)
  <out>/ms/7, 8  2048 px tiles (zoom 7: one per zoom-6 tile, same name; zoom 8: four per zoom-6 tile), private site only, release ms-z8.
                 Open-sea tiles are left out: zoom 6 already says all there is.
Runs in Actions (.github/workflows/sat-tiles.yml):
  python3 tools/sat_tiles.py paint <dir with mt/7> <out> <shard> <shards>     zoom 8, 7 and 6
  python3 tools/sat_tiles.py paint <dir with mt/7> <out> box x0 y0 x1 y1      a test, in zoom-6 tile numbers
  python3 tools/sat_tiles.py down <out>                                       zoom 5 to 0, once every shard is in one folder
Needs numpy, scipy, Pillow, opencv-python-headless."""
import os, sys, time, numpy as np, cv2
import multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor  # says so when a worker dies, where Pool would wait for ever
from PIL import Image
from scipy import ndimage as nd
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SEA = (47, 144, 176); PM = 8           # pixels per metre at zoom 8
S, PAD = 2048, 192; F = S + 2 * PAD    # painted tile, its margin (24 m), and both together
W5, H5 = 13 * 1024, 18 * 1024          # the whole map at zoom 5 (1 m a pixel)
cv2.setNumThreads(1)
s = lambda v, lo, hi: np.clip((v - lo) / (hi - lo), 0, 1)
lumof = lambda A: A[..., 0] * .3 + A[..., 1] * .59 + A[..., 2] * .11
blur = lambda a, sg: cv2.GaussianBlur(a, (0, 0), sg, borderType=cv2.BORDER_REPLICATE)

# ---- what each pixel is: the nearest of these map colours ----
WATER, SAND, GREEN, GROUND, MAIN, SIDE, DIRT, HWY, ROOF = range(9)
PROTO = [(WATER, 47, 144, 176), (WATER, 90, 175, 200), (WATER, 70, 160, 190), (WATER, 118, 180, 198), (SAND, 196, 185, 150), (SAND, 212, 192, 140), (GREEN, 108, 155, 135), (GREEN, 75, 125, 98),
         (GREEN, 55, 100, 72), (GREEN, 130, 170, 140), (GROUND, 155, 163, 168), (GROUND, 138, 146, 152), (MAIN, 211, 211, 222), (MAIN, 224, 224, 234), (MAIN, 202, 207, 214), (SIDE, 192, 192, 202),
         (DIRT, 184, 195, 190), (DIRT, 172, 185, 178), (HWY, 212, 208, 190), (HWY, 224, 216, 180), (HWY, 236, 236, 214), (ROOF, 176, 190, 209), (ROOF, 150, 166, 194), (ROOF, 134, 150, 182), (ROOF, 184, 197, 216)]
def classes(A):
    best = np.full(A.shape[:2], 1e9, "f4"); k = np.zeros(A.shape[:2], "u1")
    for c, *p in PROTO:
        d = ((A - np.array(p, "f4")) ** 2).sum(-1); m = d < best; best[m] = d[m]; k[m] = c
    return k

# ---- once per run: the whole map at 1 m a pixel, so a building has one colour and a pool is a pool whichever tile it is in ----
# roof colours: 0 none, then these; small houses get tiles and shingles, big roofs white, grey and gravel
ROOFS = np.array([(0, 0, 0), (194, 192, 186), (178, 177, 173), (162, 161, 158), (144, 143, 141), (196, 186, 168), (178, 166, 146), (128, 127, 127),
                  (166, 104, 76), (150, 90, 66), (178, 124, 94), (122, 112, 104), (104, 98, 94), (140, 128, 116), (214, 210, 200)], "f4")
POOL, ONROOF, LANE = 255, 254, 253
def prep(tmp):
    M = np.empty((H5, W5, 3), "u1"); M[:] = SEA
    d = os.path.join(R, "mt", "5")
    for f in os.listdir(d):
        x, y = map(int, f.split(".")[0].split("_")); im = np.asarray(Image.open(os.path.join(d, f)).convert("RGB")); M[y * 1024:y * 1024 + 1024, x * 1024:x * 1024 + 1024] = im[:H5 - y * 1024, :W5 - x * 1024]
    K = np.zeros((H5, W5), "u1")
    for y in range(0, H5, 1024):
        A = M[y:y + 1024].astype("f4"); K[y:y + 1024] = classes(A)
    rng = np.random.default_rng(11); T = np.zeros((H5, W5), "u1")
    # helipads and white signs drawn on a roof are part of the roof
    L, n = nd.label((K == MAIN) | (K == SIDE) | (K == HWY)); area = np.bincount(L.ravel()); ring = cv2.dilate((K == ROOF).astype("u1"), np.ones((5, 5), "u1")); on = np.bincount(L.ravel(), ring.ravel()); sl = nd.find_objects(L)
    for i in np.flatnonzero((area < 900) & (on > 0)):
        if i == 0: continue
        a, b = sl[i - 1]; a, b = slice(max(a.start - 3, 0), a.stop + 3), slice(max(b.start - 3, 0), b.stop + 3); m = L[a, b] == i; e = cv2.dilate(m.astype("u1"), np.ones((5, 5), "u1")).astype(bool) & ~m
        if (K[a, b][e] == ROOF).mean() > .8: K[a, b][m] = ROOF; T[a, b][m] = ONROOF
    onroof = T == ONROOF
    # thin yellow strips are motorway lanes, not beach
    L, n = nd.label(K == SAND); core = np.bincount(L.ravel(), cv2.erode((K == SAND).astype("u1"), np.ones((13, 13), "u1")).ravel(), n + 1); lane = (core == 0); lane[0] = False; lane = lane[L] & (cv2.blur(((K == MAIN) | (K == HWY)).astype("f4"), (41, 41)) > .25); del L
    L, n = nd.label(K == ROOF); area = np.bincount(L.ravel()); thick = np.zeros(n + 1, 'f4'); np.maximum.at(thick, L[K == ROOF], cv2.distanceTransform((K == ROOF).astype('u1'), cv2.DIST_L2, 5)[K == ROOF]); r = rng.random(n + 1); pick = np.zeros(n + 1, "u1")
    box = np.array([0] + [max(a.stop - a.start, b.stop - b.start) for a, b in nd.find_objects(L)]); tank = (abs(thick * 2 - box) < 4) & (abs(area / np.maximum(box, 1) ** 2 - .785) < .13) & (box > 7)
    small, mid = area < 330, (area >= 330) & (area < 1200)
    of = lambda ids, q: np.array(ids, "u1")[(q * len(ids)).astype(int).clip(0, len(ids) - 1)]
    pick[:] = of([1, 1, 2, 2, 3, 3, 4, 5, 6, 14], r); pick[mid] = of([1, 2, 3, 3, 4, 5, 6, 7, 10, 13], r[mid]); pick[small] = of([8, 8, 9, 10, 10, 11, 11, 12, 13, 13, 5, 3], r[small]); pick[tank] = 1; pick[((thick < 4.2) & (area > 90)) | ((thick < 9) & (area > 22 * thick ** 2)) | ((thick < 5) & (box > 12 * thick)) | ((box > 45) & (area < .25 * box ** 2) & (area < 1500))] = 2  # tanks white; rails, pipes and walkways concrete
    J, m = nd.label(cv2.dilate((K == ROOF).astype("u1"), np.ones((5, 5), "u1"))); size = np.array([0] + [max(a.stop - a.start, b.stop - b.start) for a, b in nd.find_objects(J)]); home = np.zeros(n + 1, "i4"); home[L[K == ROOF]] = J[K == ROOF]; del J
    pick[(size[home] > 200) & (pick >= 8) & (pick <= 13) & (thick < 9)] = 2  # no roof tiles on a stretch of viaduct
    thin = (size[home] > 90) & (thick < 4.6); pick[0] = 0; pick[area < 30] = 0; pick[thin] = 2; pick[0] = 0  # slivers take the colour next to them
    T[:] = pick[L]; T[onroof] = ONROOF; T[lane] = LANE; del L
    L, n = nd.label(K == WATER); area = np.bincount(L.ravel()); home = cv2.blur((K == ROOF).astype('f4'), (45, 45)); home = np.bincount(L.ravel(), home.ravel()) / np.maximum(area, 1); p = (area < 700) & (home > .05); p[0] = False; T[p[L]] = POOL  # a small pond in the wild is not a swimming pool
    # blocks: buildings that touch, with room round them, for walls()
    L, n = nd.label(cv2.dilate(((K == ROOF) | onroof).astype("u1"), np.ones((5, 5), "u1"))); np.save(tmp + "/blocks.npy", np.array([(a.start, b.start, a.stop, b.stop) for a, b in nd.find_objects(L)], "i4")); np.save(tmp + "/block.npy", np.where(L > 0, (L - 1) % 65000 + 1, 0).astype("u2")); del L
    np.save(tmp + "/tone.npy", T); np.save(tmp + "/map5.npy", M)

# ---- textures made here, all wrapping, in map pixels so neighbouring tiles agree ----
N = 8192; TX = {}
def textures():
    for k in range(6):
        a = np.random.default_rng(k).standard_normal((1024, 1024)).astype("f4"); a = nd.gaussian_filter(a, 1.6, mode="wrap"); TX[k] = a / a.std()
    w = nd.gaussian_filter(np.random.default_rng(9).standard_normal((1024, 1024)).astype("f4"), (1.4, 4.5), mode="wrap"); TX["w"] = w / w.std()
    for name, seed, step, lo, hi, palm in (("tree", 21, 54, 17, 42, 0), ("yard", 22, 88, 14, 34, 0), ("palm", 23, 84, 15, 23, 1)): TX[name] = stamps(seed, step, lo, hi, palm)
    TX["unit"] = units()

def noise(k, size, x0, y0, n=F):
    """size = metres per blob"""
    f = 3.2 / (size * PM); g = np.arange(n, dtype="f8") + .5
    u = ((g + x0) * f) % 1024; v = ((g + y0) * f) % 1024
    return cv2.remap(TX[k], np.broadcast_to(u.astype("f4"), (n, n)).copy(), np.broadcast_to(v.astype("f4")[:, None], (n, n)).copy(), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)

def stamps(seed, step, lo, hi, palm):
    """crowns seen from above: height, a random rank per tree, and where its trunk is (so a whole tree is kept or left out)"""
    g = np.random.default_rng(seed); H = np.zeros((N, N), "f4"); V = np.zeros((N, N), "u1"); DX = np.zeros((N, N), "i1"); DY = DX.copy()
    n = N // step; st = N / n
    for cy in range(n):
        for cx in range(n):
            r = lo + (hi - lo) * g.random() ** 1.5; x, y = int((cx + g.random()) * st), int((cy + g.random()) * st); k = int(r * 1.3) + 1
            yy, xx = np.mgrid[-k:k + 1, -k:k + 1].astype("f4"); d = np.hypot(xx, yy); th = np.arctan2(yy, xx); p = g.random(4) * 6.28
            if palm: q = g.integers(7, 10); edge = r * (.34 + .66 * np.abs(np.cos(th * q / 2 + p[0])) ** .7); h = np.clip(1 - (d / edge) ** 1.6, 0, 1) * .9 + .1 * (d < edge)
            else: edge = r * (1 + .1 * np.sin(3 * th + p[0]) + .08 * np.sin(5 * th + p[1]) + .07 * np.sin(8 * th + p[2]) + .05 * np.sin(13 * th + p[3])); h = np.sqrt(np.clip(1 - (d / edge) ** 2, 0, 1))
            h *= .45 + .55 * r / hi; iy, ix = np.ix_((np.arange(-k, k + 1) + y) % N, (np.arange(-k, k + 1) + x) % N); m = h > H[iy, ix]
            for a, v in ((H, h), (V, int(g.random() * 255)), (DX, -xx), (DY, -yy)): a[iy, ix] = np.where(m, v, a[iy, ix])
    leaf = nd.gaussian_filter(np.random.default_rng(seed + 50).standard_normal((N, N)).astype("f4"), 2.6, mode="wrap"); leaf /= leaf.std()
    fine = nd.gaussian_filter(np.random.default_rng(seed + 60).standard_normal((N, N)).astype("f4"), 1.2, mode="wrap"); fine /= fine.std()
    big = H * 16 + (0 if palm else leaf * 1.1 + fine * .55) * (H > 0); L = np.zeros((N, N), "f4"); L[1:, 1:] = big[1:, 1:] - big[:-1, :-1]
    return [(H * 255).astype("u1"), V, DX, DY, np.clip(L * 42 + 128, 0, 255).astype("u1")]

def units():
    """roof air units: a few boxes, each with its trunk offset as above"""
    g = np.random.default_rng(31); H = np.zeros((N, N), "u1"); V = H.copy(); DX = np.zeros((N, N), "i1"); DY = DX.copy(); step = 72; n = N // step
    for cy in range(n):
        for cx in range(n):
            a, b = int(g.integers(5, 13)), int(g.integers(5, 10)); x, y = cx * step + int(g.integers(14, 58)), cy * step + int(g.integers(14, 58)); v = int(g.random() * 255)
            yy, xx = np.mgrid[-b - 2:b + 3, -a - 2:a + 3]; h = np.where((abs(xx) <= a) & (abs(yy) <= b), 225, 0); h[(abs(xx) == a) | (abs(yy) == b)] = np.minimum(h, 190)[(abs(xx) == a) | (abs(yy) == b)]
            for c in ((-a // 2, a // 2) if a > 8 else (0,)): h[(np.hypot(xx - c, yy) < min(a, b) * .55)] = 105
            iy, ix = np.ix_((yy[:, 0] + y) % N, (xx[0] + x) % N); H[iy, ix] = h; V[iy, ix] = v; DX[iy, ix] = -xx; DY[iy, ix] = -yy
    return [H, V, DX, DY]

G = {}
def t7(x, y):
    p = f"{G['src']}/mt/7/{x}_{y}.webp"
    return np.asarray(Image.open(p).convert("RGB")) if os.path.exists(p) else None
def crop7(x, y):
    """the zoom-7 source under zoom-8 tile x,y, with its margin"""
    p = PAD // 2; n = F // 2; return rect7(x * 1024 - p, y * 1024 - p, n, n)
def rect7(X, Y, n, m):
    o = np.empty((m, n, 3), "u1"); o[:] = SEA
    for ty in range(Y // 2048, (Y + m - 1) // 2048 + 1):
        for tx in range(X // 2048, (X + n - 1) // 2048 + 1):
            t = G["c"].get((tx, ty)); 
            if t is None:
                t = t7(tx, ty)
                if t is None: continue
                if len(G["c"]) > 9: G["c"].pop(next(iter(G["c"])))
                G["c"][(tx, ty)] = t
            a0, b0 = max(X, tx * 2048), max(Y, ty * 2048); a1, b1 = min(X + n, tx * 2048 + 2048), min(Y + m, ty * 2048 + 2048)
            o[b0 - Y:b1 - Y, a0 - X:a1 - X] = t[b0 - ty * 2048:b1 - ty * 2048, a0 - tx * 2048:a1 - tx * 2048]
    return o
def corners(p):
    """a short slanted cut between two long walls is a rounded-off corner: bring the corner back (sixteenths of a metre)"""
    out, n = [], len(p)
    if n < 5: return p
    e = np.roll(p, -1, 0) - p; L = np.hypot(*e.T); skip = set()
    for i in range(n):
        a, b = (i - 1) % n, (i + 1) % n; j = (i + 1) % n
        if i in skip: continue
        if L[i] < 42 and L[a] > 34 and L[b] > 34:
            cr = e[a][0] * e[b][1] - e[a][1] * e[b][0]
            if abs(cr) > .8 * L[a] * L[b]:
                u = ((p[j] - p[i])[0] * e[b][1] - (p[j] - p[i])[1] * e[b][0]) / cr; q = p[i] + u * e[a]
                if u >= 0 and np.hypot(*(q - p[i])) < 44: out.append(q); skip.add(j); continue
        out.append(p[i])
    if 0 in skip and len(out) > 4: out = out[1:]  # the cut ran over the start of the outline
    return np.array(out)
def walls(i):
    """block i (buildings that touch): its outline as straight walls, in zoom-7 pixels of the whole map. Worked out from the whole block, so every tile gets the same walls"""
    if i not in G["w"]:
        y0, x0, y1, x1 = (int(v) * 4 for v in G["blocks"][i]); A = rect7(x0, y0, x1 - x0, y1 - y0); k = classes(A.astype("f4"))
        t = np.asarray(G["tone"][y0 // 4:y1 // 4, x0 // 4:x1 // 4]); t = cv2.resize(cv2.dilate((t == ONROOF).astype("u1"), np.ones((5, 5), "u1")), (k.shape[1], k.shape[0]), interpolation=cv2.INTER_NEAREST); k[(t > 0) & np.isin(k, (MAIN, SIDE, HWY, GROUND))] = ROOF
        own = np.asarray(G["block"][y0 // 4:y1 // 4, x0 // 4:x1 // 4]) == i % 65000 + 1; k[cv2.resize(own.astype("u1"), (k.shape[1], k.shape[0]), interpolation=cv2.INTER_NEAREST) == 0] = GROUND  # not the neighbours
        big = cv2.resize(blur((k == ROOF).astype("f4"), 1.5), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC); C, _ = cv2.findContours((big > .5).astype("u1"), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        G["w"][i] = [(corners(cv2.approxPolyDP(c, 8, True).reshape(-1, 2).astype("f8")) + .5) / 4 + (x0, y0) for c in C if cv2.contourArea(c) > 500]
        if len(G["w"]) > 900: G["w"].pop(next(iter(G["w"])))
    return G["w"][i]
def straight(x, y, mask):
    """the soft roof mask of zoom-8 tile x,y with every block of normal size redrawn from walls(); long viaducts keep their curves"""
    X, Y = x * 256 - PAD // PM, y * 256 - PAD // PM; n = F // PM; B = G["blocks"]; hit = np.flatnonzero((B[:, 0] < Y + n) & (B[:, 2] > Y) & (B[:, 1] < X + n) & (B[:, 3] > X)); keep = np.ones((F, F), "u1"); P = []
    for i in hit:
        y0, x0, y1, x1 = B[i]
        if max(y1 - y0, x1 - x0) > 420: continue
        P += walls(int(i)); sub = crop5(G["block"], x, y, PAD // PM, 0) if i == hit[0] or "sub" not in locals() else sub; keep[cv2.resize((sub == (i % 65000) + 1).astype("u1"), (F, F), interpolation=cv2.INTER_NEAREST) > 0] = 0
    o = np.zeros((F, F), "u1")
    if P: cv2.fillPoly(o, [np.round((p * 2 - (x * S - PAD, y * S - PAD)) * 16).astype("i4") for p in P], 255, cv2.LINE_AA, 4)
    return np.maximum(mask * keep, o / np.float32(255))
def crop5(a, x, y, m, fill):
    """the 1 m map under zoom-8 tile x,y with m metres of margin"""
    X, Y, n = x * 256 - m, y * 256 - m, 256 + 2 * m; o = np.empty((n, n) + a.shape[2:], a.dtype); o[:] = fill
    x0, y0, x1, y1 = max(X, 0), max(Y, 0), min(X + n, W5), min(Y + n, H5)
    if x1 > x0 and y1 > y0: o[y0 - Y:y1 - Y, x0 - X:x1 - X] = a[y0:y1, x0:x1]
    return o
def up5(a, m):
    """a crop5 picture with margin m, enlarged to this tile's pixels"""
    g = (np.arange(F, dtype="f4") + .5 - PAD) / PM + m - .5; return cv2.remap(a, np.broadcast_to(g, (F, F)).copy(), np.broadcast_to(g[:, None], (F, F)).copy(), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
up2 = lambda a: cv2.resize(a, (F, F), interpolation=cv2.INTER_CUBIC)
def move(a, k): o = np.zeros_like(a); o[k:, k:] = a[:-k, :-k]; return o

def paint(x, y):
    """zoom-8 tile x,y as RGB, or None for open sea"""
    A7 = crop7(x, y); k7 = classes(A7.astype("f4"))
    if (k7 != WATER).sum() < 60: return None
    X0, Y0 = x * S - PAD, y * S - PAD
    tone = crop5(G["tone"], x, y, 40, 0); onr = cv2.dilate((tone == ONROOF).astype("u1"), np.ones((5, 5), "u1")); tone = np.where(tone == ONROOF, 0, tone).astype("u1")
    k7[(k7 == SAND) & (cv2.resize((tone[16:-16, 16:-16] == LANE).astype("u1"), None, fx=4, fy=4, interpolation=cv2.INTER_NEAREST) > 0)] = HWY
    if onr.any(): z = cv2.resize(onr[40 - PAD // PM:-(40 - PAD // PM), 40 - PAD // PM:-(40 - PAD // PM)], (F // 2, F // 2), interpolation=cv2.INTER_NEAREST); k7[(z > 0) & np.isin(k7, (MAIN, SIDE, HWY, GROUND))] = ROOF
    # each kind of ground as a soft mask with a clean edge
    W = []
    for c in range(9): W.append(blur((k7 == c).astype("f4"), 1.5))
    k7 = np.argmax(np.stack(W), 0); W = np.stack([np.clip(up2(blur((k7 == c).astype("f4"), 1.7)), 0, 1) ** 5 for c in range(9)]); W /= W.sum(0) + 1e-9
    if W[ROOF].max() > .01: new = straight(x, y, W[ROOF]); W[:ROOF] *= ((1 - new) / np.maximum(1 - W[ROOF], .02)).clip(0, 50); W[ROOF] = new; gap = (1 - W.sum(0)).clip(0, 1); near = np.stack([blur(W[c], 7) for c in range(ROOF)]) + 1e-5; W[:ROOF] += gap * near / near.sum(0); W /= W.sum(0) + 1e-9  # what lies beside the wall fills any gap
    wat, sand, green, ground, main, side, dirt, hwy, roof = W
    lum = lumof(up2(A7).astype("f4")); n = lambda k, size: noise(k, size, X0, Y0)
    n03, n1, n4, n14, n45, n220 = n(0, .35), n(1, 1.1), n(2, 4), n(3, 14), n(4, 45), n(5, 220); grain = n(5, .18)
    dist = lambda m: cv2.resize(cv2.distanceTransform((m[::2, ::2] > .5).astype("u1"), cv2.DIST_L2, 5) / (PM / 2), (F, F), interpolation=cv2.INTER_LINEAR)  # metres
    C = lambda *c: np.broadcast_to(np.array(c, "f4"), (F, F, 3))
    mix = lambda a, c, t: a + (c - a) * t[..., None]
    O = np.zeros((F, F, 3), "f4")
    def put(w, c, k=None): O[:] += (c if k is None else c * k[..., None]) * w[..., None]
    # hills and water depth come from the 1 m map, which sees further than this tile
    M = crop5(G["map5"], x, y, 110, SEA).astype("f4"); l5 = lumof(M); k5 = classes(M); g5 = (k5 == GREEN).astype("f4"); w5 = (k5 == WATER).astype("f4")
    rel = up5(np.clip(l5 * g5 + blur(l5 * g5, 2) / np.maximum(blur(g5, 2), .05) * (1 - g5), 60, 200), 110) / up5(np.maximum(blur(l5 * g5, 28) / np.maximum(blur(g5, 28), .03), 60), 110)
    rel = np.clip(blur(rel, 6), .6, 1.3) ** 1.6
    dep = up5(blur(l5 * w5, 5) / np.maximum(blur(w5, 5), .05), 110); shore = up5(blur(1 - w5, 7), 110)
    pool = up5(blur((cv2.dilate((tone == POOL).astype("u1"), np.ones((5, 5), "u1"))).astype("f4"), .6), 40)
    # water
    if wat.max() > .01:
        swell = noise("w", 1.6, X0, Y0); c = mix(mix(C(13, 50, 66), C(24, 86, 96), s(dep, 122, 158)), C(74, 128, 120), np.clip(shore * 1.5 - .1, 0, .75))
        c = c * (1 + .045 * swell + .03 * n14 + .03 * n220 + .02 * n1)[..., None]
        pc = C(78, 176, 190) * (1 + .05 * n1 + .05 * np.abs(n03))[..., None]; c = mix(c, pc, s(pool, .3, .6)); edge = dist(wat)
        foam = s(blur(sand, 14), .05, .3) * s(1.5 + .5 * n4 - edge, 0, .5) * s(n03 + n1, -1.2, .6); c = mix(c, C(214, 220, 212), foam * .65); put(wat, c)
    # sand: ripples, darker where it is wet
    if sand.max() > .01:
        wet = s(blur(wat, 22), .04, .45); put(sand, mix(C(206, 188, 150), C(150, 130, 98), wet * .75), 1 + .03 * grain + .035 * n03 + .03 * n1 + .03 * n14 + .03 * n45)
    road = main + side + hwy + dirt; dR = dist(1 - road); dB = dist(1 - roof)
    lawn = mix(mix(C(84, 98, 50), C(108, 108, 62), s(n14 + .8 * n45, -.3, 1.9)), C(62, 78, 38), s(n4 + .5 * n220, .2, 1.8)); lawn = lawn * (1 + .11 * grain + .09 * n03 + .05 * n1)[..., None]
    wood = up5(blur(g5, 9), 110)
    if green.max() > .01: put(green, lawn * rel[..., None])
    # town ground: paving by the road, then yards, lawns and concrete
    if ground.max() > .01:
        plot = mix(C(150, 145, 134), C(132, 127, 117), s(n14, -.8, 1.4)); plot = plot * (1 + .03 * grain + .035 * n03 + .04 * n1 + .03 * n4)[..., None]
        yard = s(n14 * .9 + n45 * .8 + .25 * n4, .0, .45) * s(dR, 2.4, 2.7); plot = mix(plot, lawn, yard * .92)
        pave = (dR < 2.3).astype("f4") * s(blur(main, 20), .05, .15); slab = ((((np.arange(F) + X0) % 12) == 0)[None] | (((np.arange(F) + Y0) % 12) == 0)[:, None]) * .06
        plot = mix(plot, C(172, 168, 160) * (1 + .03 * n03 + .03 * n4 - slab)[..., None], pave); put(ground, plot)
    else: yard = np.zeros((F, F), "f4")
    # roads
    if road.max() > .01:
        wear = 1 + .025 * grain + .03 * n03 + .035 * n4 + .04 * n14
        bd = blur(dirt, 40); track = s(bd / (bd + blur(side, 40) + 1e-4), .1, .45)  # a track is dirt all along, not in patches
        put(dirt + side, mix(C(126, 125, 123), mix(C(164, 144, 110), C(140, 122, 92), s(n4, -1, 1.5)), track), wear + .03 * n1 * track); beachy = s(up5(blur((k5 == SAND).astype('f4'), 16), 110), .35, .6); put(main, mix(C(92, 92, 95), C(178, 168, 150), beachy), wear); put(hwy, C(106, 105, 104), wear)
        m = main + hwy  # markings: a yellow middle line, white lanes and edges, from how far each point is from the kerb
        if m.max() > .5:
            d = dist(m); e = blur(d, 3); gx, gy = cv2.Sobel(e, cv2.CV_32F, 1, 0, scale=PM / 8), cv2.Sobel(e, cv2.CV_32F, 0, 1, scale=PM / 8); gr = np.hypot(gx, gy)
            r0 = ((gr < .3) & (d > 2.4) & (d < 14)).astype("f4"); w = np.maximum(blur(r0, 34), 1e-4); mean = blur(r0 * d, 34) / w; sd = np.sqrt(np.maximum(blur(r0 * d * d, 34) / w - mean ** 2, 0))
            calm = 1 - s(blur(s(sd, .3, .5) * (w > 2e-3), 14), .15, .5)  # no markings where roads meet or widen
            mid = s(.5 - gr, 0, .2) * s(d, 2.4, 2.8) * s(15 - d, 0, 1) * calm
            near = blur(cv2.dilate((mid > .5).astype("f4"), np.ones((9, 9), "u1")), 4)
            th = np.round(np.arctan2(gx, -gy) / (np.pi / 18)) * (np.pi / 18); along = ((np.arange(F) + X0)[None] % 65536) * np.cos(th) + ((np.arange(F) + Y0)[:, None] % 65536) * np.sin(th)
            dash = ((along % 72) < 26).astype("f4"); fl = s(gr, .8, .92); ln = lambda at: s(.16 - np.abs(d - at), 0, .1) * fl * (1 - s(near, .05, .3))
            paintw = blur(np.maximum(ln(3.5), ln(7)) * dash * calm * .75 + ln(.55) * .4, .7) * (1 - beachy); O[:] = mix(O, C(206, 204, 196), paintw * s(m, .5, .9) * s(n4, -2.2, -.6))
            O[:] = mix(O, C(190, 158, 76), blur(s(mid, .35, .8), .7) * .6 * (1 - beachy) * s(m, .5, .9))
    # shadows of buildings, longer for the darker (bigger) blocks; the sun is in the north-west
    R7 = cv2.morphologyEx((roof > .5).astype('f4'), cv2.MORPH_OPEN, np.ones((13, 13), 'u1')); sh = np.zeros((F, F), "f4"); tall = blur(s(182 - lum, 0, 12) * roof, 24) / np.maximum(blur(roof, 24), .03)
    for k in range(4, 76, 4): sh = np.maximum(sh, move(R7 * (k < 26 + 46 * tall), k))
    O *= (1 - .56 * blur(sh, 1.6) * (1 - roof) * (1 - .55 * wat))[..., None]
    # trees: kept or left out whole, by what is under the trunk
    ix, iy = (np.arange(F) + X0) % N, (np.arange(F) + Y0) % N; gx, gy = np.meshgrid(np.arange(F, dtype="f4"), np.arange(F, dtype="f4"))
    def crowns(name, dens, c1, c2):
        H, V, DX, DY, L = (t[np.ix_(iy, ix)] for t in TX[name]); at = cv2.remap(dens, gx + DX, gy + DY, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE)
        t = ((at > V / 255 + .004) & (H > 0)).astype("f4"); t = blur(t, .8); v = V / 255.
        shade = np.clip(blur(move(t, 10), 2) - t, 0, 1); O[:] *= (1 - .48 * shade * (1 - .7 * roof) * (1 - .5 * wat))[..., None]
        c = mix(C(*c1), C(*c2), s((v * 7.3) % 1 + .25 * n1, 0, 1.2)) * ((.5 + .62 * H / 255.) * (1 + (L.astype("f4") - 128) / 190.) * (1 + .05 * grain))[..., None]
        O[:] = mix(O, c, t * (1 - roof))
    room = s(dR, 1, 1.6) * s(dB, 1.2, 1.8)
    if green.max() > .3: crowns("tree", (np.clip(.46 + .3 * n220 + .26 * n45 + .12 * n14 + .3 * (1 - rel), .02, .96) * s(wood, .3, .8) * room * (green > .5)).astype("f4"), (40, 56, 27), (66, 80, 36))
    if ground.max() > .3 or green.max() > .3:
        crowns("yard", (np.clip(.2 + .5 * yard + .1 * n45, 0, .8) * room * (ground > .5)).astype("f4"), (46, 62, 30), (74, 88, 42))
        beach = s(blur(sand, 40), .03, .2); crowns("palm", (np.clip(.16 + .5 * beach, 0, .7) * room * ((ground > .5) | ((green > .5) & (beach > .2)))).astype("f4"), (62, 80, 40), (92, 104, 54))
    # roofs: one colour a building, its own lines and slopes from the map, a low wall round the edge, units on the big ones
    if roof.max() > .01:
        tn = np.where(tone >= LANE, 0, tone); ii = cv2.distanceTransformWithLabels((tn == 0).astype("u1"), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)[1] if (tn > 0).any() else None
        if ii is None: cmap = np.full((336, 336, 3), 176, "f4"); flat = np.ones((336, 336), "f4")
        else: lut = np.zeros(ii.max() + 1, "u1"); lut[ii[tn > 0]] = tn[tn > 0]; near = lut[ii]; cmap = ROOFS[near]; flat = (~np.isin(near, (8, 9, 10, 11, 12, 13))).astype("f4")
        c = up5(cmap, 40); flat = up5(flat, 40); base = blur(lum * roof, 60) / np.maximum(blur(roof, 60), .02); det = np.clip((lum - base) / 62, -.55, .3); dr = dist(roof)
        rows = 1 + (1 - flat) * .05 * np.sin((np.arange(F) + Y0)[:, None] * 1.1)  # tile courses
        k = (1 + det) * rows * (1 + .02 * grain + .025 * n03 + .03 * n4 + .035 * n14 + flat * .03 * n1)
        seam = flat * (s(np.abs(((np.arange(F) + X0)[None] % 26) - 13) - 12, 0, 1) * .05 + s(np.abs(((np.arange(F) + Y0)[:, None] % 88) - 44) - 43, 0, 1) * .04) * s(dr, 1, 1.3); k *= 1 - seam  # sheets of roofing felt
        rim = flat * s(.45 - dr, 0, .12); inner = flat * s(.3 - np.abs(dr - .85), 0, .2); k *= 1 + .06 * rim - .2 * inner; c = c * k[..., None]
        H, V, DX, DY = (t[np.ix_(iy, ix)] for t in TX["unit"]); okm = (s(dr, 2.4, 2.6) * (flat > .9) * s(det, -.12, -.06) * .34).astype("f4")
        at = cv2.remap(okm, gx + DX, gy + DY, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE); u = ((at > V / 255 + .004) & (H > 0)).astype("f4")
        c *= (1 - .45 * np.clip(blur(move(u, 5), .8) - u, 0, 1))[..., None]; c = mix(c, H[..., None].astype("f4") * np.array((.97, .97, .95), "f4"), blur(u, .6) * .9); O[:] = O * (1 - roof[..., None]) + c * roof[..., None]
    # thin map lines (walls, piers, fences) everywhere else
    O *= (1 - .3 * s(blur(lum, 5) - lum, 5, 22) * (1 - roof) * (ground + wat * .6 + side * .5))[..., None]
    O += .45 * (O - blur(O, 1.1))  # a last touch of sharpness
    return np.clip(O[PAD:-PAD, PAD:-PAD] * 1.05 + 2, 0, 255).astype("u1")

def one(a):
    """everything under one zoom-6 tile"""
    x, y = a; out = G["out"]; src = t7(x, y)
    if src is None: return 0
    Z = np.zeros((2 * S, 2 * S, 3), "u1"); land = 0
    for j in (0, 1):
        for i in (0, 1):
            t = paint(2 * x + i, 2 * y + j)
            if t is None:  # open sea: the same water, painted from the 1 m map only
                M = crop5(G["map5"], 2 * x + i, 2 * y + j, 110, SEA).astype("f4"); X0, Y0 = (2 * x + i) * S - PAD, (2 * y + j) * S - PAD; w5 = (classes(M) == WATER).astype("f4")
                dep = s(up5(blur(lumof(M) * w5, 5) / np.maximum(blur(w5, 5), .05), 110), 122, 158)[..., None]; c = np.array((13, 50, 66), "f4") * (1 - dep) + np.array((24, 86, 96), "f4") * dep
                sho = np.clip(up5(blur(1 - w5, 7), 110) * 1.5 - .1, 0, .75)[..., None]; c = c * (1 - sho) + np.array((74, 128, 120), "f4") * sho
                c = c * (1 + .045 * noise("w", 1.6, X0, Y0) + .03 * noise(3, 14, X0, Y0) + .03 * noise(5, 220, X0, Y0) + .02 * noise(1, 1.1, X0, Y0))[..., None]; t = np.clip(c[PAD:-PAD, PAD:-PAD] * 1.05 + 2, 0, 255).astype("u1")
            else: land += 1; Image.fromarray(t).save(f"{out}/ms/8/{2 * x + i}_{2 * y + j}.webp", quality=62, method=4)
            Z[j * S:j * S + S, i * S:i * S + S] = t
    im = Image.fromarray(Z)
    if land: im.resize((S, S), Image.BOX).save(f"{out}/ms/7/{x}_{y}.webp", quality=60, method=4)
    im.resize((1024, 1024), Image.BOX).save(f"{out}/ms/6/{x}_{y}.webp", quality=62, method=5); return land

def halve(a):
    z, x, y = a; out = G["out"]; im = Image.new("RGB", (2048, 2048), (15, 54, 71)); n = 0
    for i in (0, 1):
        for j in (0, 1):
            p = f"{out}/ms/{z + 1}/{2 * x + i}_{2 * y + j}.webp"
            if os.path.exists(p): im.paste(Image.open(p), (i * 1024, j * 1024)); n += 1
    if n: im.resize((1024, 1024), Image.BOX).save(f"{out}/ms/{z}/{x}_{y}.webp", quality=68, method=5)
    return n

if __name__ == "__main__":
    what = sys.argv[1]; t0 = time.time()
    if what == "down":
        G["out"] = sys.argv[2]; L = [tuple(map(int, f[:-5].split("_"))) for f in os.listdir(G["out"] + "/ms/6")]
        with ProcessPoolExecutor(4, mp.get_context('fork')) as p:
            for z in range(5, -1, -1): os.makedirs(f"{G['out']}/ms/{z}", exist_ok=True); L = sorted({(x // 2, y // 2) for x, y in L}); print(f"z{z}", sum(1 for n in p.map(halve, [(z, *t) for t in L]) if n), flush=True)
    else:
        G.update(src=sys.argv[2], out=sys.argv[3], c={}, w={}); tmp = G["out"] + "/tmp"; [os.makedirs(d, exist_ok=True) for d in (tmp, *(f"{G['out']}/ms/{z}" for z in (6, 7, 8)))]
        if not os.path.exists(tmp + "/map5.npy"): prep(tmp); print(f"whole map read {time.time() - t0:.0f}s", flush=True)
        G["tone"], G["map5"] = np.load(tmp + "/tone.npy", mmap_mode="r"), np.load(tmp + "/map5.npy", mmap_mode="r"); G["blocks"], G["block"] = np.load(tmp + "/blocks.npy"), np.load(tmp + "/block.npy", mmap_mode="r"); textures(); print(f"textures {time.time() - t0:.0f}s", flush=True)
        L = sorted(tuple(map(int, f[:-5].split("_"))) for f in os.listdir(G["src"] + "/mt/7") if f.endswith(".webp"))
        if sys.argv[4] == "box": b = list(map(int, sys.argv[5:9])); L = [t for t in L if b[0] <= t[0] <= b[2] and b[1] <= t[1] <= b[3]]
        else: L = L[int(sys.argv[4])::int(sys.argv[5])]
        with ProcessPoolExecutor(4, mp.get_context('fork')) as p:
            for i, n in enumerate(p.map(one, L)):
                if i % 10 == 0: print(f"{i + 1}/{len(L)} {time.time() - t0:.0f}s", flush=True)
        print("done", len(L), f"{time.time() - t0:.0f}s")

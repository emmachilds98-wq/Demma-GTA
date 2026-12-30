"""Builds one figure: python build.py lucia  ->  ../web/data/lucia.{json,bin.gz} + textures. See ../README.md"""
import os, sys, io; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mh import *
from scipy.spatial import cKDTree
from scipy import sparse
from scipy.sparse import csgraph
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFilter
import figures, hair, shell, flop
who = sys.argv[1]; F = figures.FIG[who]; G = F['sex']
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../web/data'); os.makedirs(OUT, exist_ok=True)
NB = 13380; CACHE = A + '/../simcache'; os.makedirs(CACHE, exist_ok=True)
CORN = [(w, m) for w in (0, 1, 2) for m in (0, 1, 2)]
WN = ['minweight', 'averageweight', 'maxweight']; MN = ['minmuscle', 'averagemuscle', 'maxmuscle']

_calm = []
def calm(V):        # she always wears a bra: smooth the tips, so they never print through clothes
    if not _calm:
        F_ = BF[BG == 'body']; e = np.unique(np.sort(np.r_[F_[:, [0, 1]], F_[:, [1, 2]], F_[:, [2, 0]]], 1), axis=0); n = len(V)
        a = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); u = np.unique(F_); P = V[u]; L = []
        for q in (1, -1):
            k = u[(P[:, 0] * q > .3) & (P[:, 0] * q < 1.3) & (P[:, 1] > 2.6) & (P[:, 1] < 4.9)]; t = V[k[V[k, 2].argmax()]]; L.append(k[np.linalg.norm(V[k] - t, axis=1) < .34])
        r = np.concatenate(L); a = a[r]; _calm.append((r, sparse.diags(1 / np.asarray(a.sum(1)).ravel()) @ a))
    r, a = _calm[0]; V = V.copy()
    for _ in range(40): V[r] = a @ V
    return V

def shape(w, m, extra=()):
    V = BV.copy(); c = f'{MN[m]}-{WN[w]}'
    for e, k in F['ethnic'].items(): V += k * target(f'macrodetails/{e}-{G}-young')
    top = F.get('musclemax', 1) if m == 2 else 1   # how far 'Fitness 100%' goes towards the bodybuilder shape
    V += top * target(f'macrodetails/universal-{G}-young-{c}') + ((1 - top) * target(f'macrodetails/universal-{G}-young-averagemuscle-{WN[w]}') if top < 1 else 0)
    for d, k in F['macro'].items(): V += k * target(f'macrodetails/{d.split(":")[0]}/{G}-young-{c}-{d.split(":")[1]}')
    if G == 'female':
        for n, k in F['breast'].items(): V += k * target(f'breast/female-young-{c}-{n}')
    for n, k in list(F['detail'].items()) + list(extra): V += k * target(n)
    if 'warp' in F: q = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), F['warp'])); V[q['i']] += q['d']      # small smooth nudges that put the features where they were measured
    return calm(V) if G == 'female' else V

def vnorm(X, T):
    n = np.zeros_like(X); a = np.cross(X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]])
    for k in range(3): np.add.at(n, T[:, k], a)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)

BODYF = BG == 'body'; TB = BF[BODYF]; TBT = BFT[BODYF]
ref = shape(1, 1); R = make_pose(ref, F['pose'])

def empty_box(n=128):       # biggest square of the picture that no body part uses
    c = np.zeros((n, n), int); q = BVT[TBT]
    for a in np.linspace(0, 1, 7):
        for b in np.linspace(0, 1 - a, 7): p = (q[:, 0] * a + q[:, 1] * b + q[:, 2] * (1 - a - b)) * n; p = np.clip(p.astype(int), 0, n - 1); c[p[:, 0], p[:, 1]] = 1
    b = np.zeros((n + 1, n + 1), int); best = (0, 0, 0)
    for i in range(n):
        for j in range(n):
            if not c[i, j]: b[i + 1, j + 1] = 1 + min(b[i, j], b[i, j + 1], b[i + 1, j]); best = max(best, (b[i + 1, j + 1], i, j))
    k, i, j = best; print('free square', k, '/', n) if __name__ == '__main__' else 0; return ((i - k + 3) / n, (j - k + 3) / n, (i - 2) / n, (j - 2) / n)

class Mesh:
    """clothing mesh with a sparse map S from the original fitted vertices, so it can be split and cut"""
    def __init__(s, g):
        s.g = g; s.c = hair.Hair(ref, W, TB, g) if 'gen' in g else flop.Flop(ref, W, TB, g, (bones('foot_l', 'ball_l'), bones('foot_r', 'ball_r'))) if 'flop' in g else shell.Shell(ref, W, TB, TBT, BVT, g) if 'shell' in g else Clo(g['src']); n = len(s.c.i)
        s.S = sparse.identity(n, format='csr'); s.F = s.c.F; s.FT = s.c.FT; s.VT = s.c.VT
        for _ in range(g.get('split', 0)): s.subdiv()
        if g.get('cut'): s.cut(g['cut'])
        if g.get('solo'): s.biggest(g['solo'])
        u = np.unique(s.F); re_ = -np.ones(s.S.shape[0], int); re_[u] = np.arange(len(u)); s.S = s.S[u]; s.F = re_[s.F]
        s.W = s.S @ s.c.W; s.W /= s.W.sum(1, keepdims=True); s.F0, s.hem, s.hood = s.F, None, None      # F0: the cloth that is simulated; hems and hood are added after
        if g.get('hood'):
            X = s.posed(ref); r = np.unique(shell.rim_loops(s.F)); s.neck = r[(X[r, 1] > 5.0) & (np.abs(X[r, 0]) < 1.3)]
            s.neck = s.neck[(np.hypot(X[s.neck, 0], X[s.neck, 2]) < 1.1) & (X[s.neck, 1] > 5.25)]
        if g.get('hem'): s.hem = shell.Hem(s, g['hem']); s.F = np.r_[s.F, s.hem.F]; s.FT = np.r_[s.FT, s.hem.FT]
        if g.get('hood'): s.hood = shell.Hood(empty_box()); f, t, v = s.hood.topo(s.F.max() + 1, len(s.VT)); s.F = np.r_[s.F, f]; s.FT = np.r_[s.FT, t]; s.VT = np.r_[s.VT, v]
    def finish(s, X):
        if s.g.get('legs') and not hasattr(s, 'side'): s.side = (s.S @ s.c.fit(ref))[:, 0] > 0
        if 'shell' in s.g:      # irons out pinches left by the simulation
            if not hasattr(s, 'av'): e = np.unique(np.sort(np.r_[s.F0[:, [0, 1]], s.F0[:, [1, 2]], s.F0[:, [2, 0]]], 1), axis=0); n = len(X); a = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); s.av = sparse.diags(1 / np.asarray(a.sum(1)).ravel()) @ a
            Y = X
            for _ in range(6): Y = .5 * Y + .5 * (s.av @ Y); Y = Y + .25 * (Y - s.av @ Y)
            n = vnorm(X, s.F0); d = ((Y - X) * n).sum(1, keepdims=True); X = Y + n * np.clip(-d - .015, 0, None)
        if s.g.get('legs'): k = X[:, 1] < -.35; X = X.copy(); X[k, 0] = np.where(s.side[k], np.maximum(X[k, 0], .012), np.minimum(X[k, 0], -.012))      # the two legs never cross
        if s.hem:       # even out the cut edges
            e = s.hem.e; X = X.copy(); c = np.bincount(e.ravel(), minlength=len(X)); r = s.hem.r
            for _ in range(10):
                m = np.stack([np.bincount(e[:, 0], X[e[:, 1], k], len(X)) + np.bincount(e[:, 1], X[e[:, 0], k], len(X)) for k in range(3)], 1); X[r] = .4 * X[r] + .6 * m[r] / c[r][:, None]
        n = vnorm(X, s.F0) if s.hem or s.hood else None; Y = s.hem.add(X, n) if s.hem else X
        return np.r_[Y, s.hood.make(X, s.neck)] if s.hood else Y
    def biggest(s, share):      # drop loose scraps (zip teeth, linings) left by a cut
        n = s.S.shape[0]; e = np.r_[s.F[:, :2], s.F[:, 1:]]; _, lab = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), False)
        k = np.bincount(lab[s.F[:, 0]]); ok = k[lab[s.F[:, 0]]] > share * len(s.F); s.F = s.F[ok]; s.FT = s.FT[ok]
    def _mid(s, F, n):
        e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, inv = np.unique(e, axis=0, return_inverse=True); inv = inv.ravel()
        k = len(F); return u, n + inv[:k], n + inv[k:2 * k], n + inv[2 * k:]
    def subdiv(s):
        n = s.S.shape[0]; u, a, b, c = s._mid(s.F, n); f = s.F
        P = sparse.csr_matrix((np.full(len(u) * 2, .5), (np.repeat(np.arange(len(u)), 2), u.ravel())), (len(u), n)); s.S = sparse.vstack([s.S, P @ s.S]).tocsr()
        s.F = np.concatenate([np.c_[f[:, 0], a, c], np.c_[a, f[:, 1], b], np.c_[c, b, f[:, 2]], np.c_[a, b, c]])
        n = len(s.VT); u, a, b, c = s._mid(s.FT, n); f = s.FT; s.VT = np.r_[s.VT, s.VT[u].mean(1)]
        s.FT = np.concatenate([np.c_[f[:, 0], a, c], np.c_[a, f[:, 1], b], np.c_[c, b, f[:, 2]], np.c_[a, b, c]])
    def cut(s, fn):
        X = pose_g(s.S @ s.c.fit(ref), s.S @ s.c.W, ref)
        d = fn(X, REFB); keep = d >= 0; nF, nT = [], []; cache = {}; rows = []; vt = [t for t in s.VT]; n = s.S.shape[0]
        def cutpt(i, j, ti, tj):
            t = d[i] / (d[i] - d[j])
            if (i, j) not in cache and (j, i) not in cache: cache[(i, j)] = n + len(rows); rows.append((i, j, t))
            vt.append(s.VT[ti] * (1 - t) + s.VT[tj] * t); return cache.get((i, j), cache.get((j, i))), len(vt) - 1
        for f, t in zip(s.F, s.FT):
            k = keep[f]
            if k.all(): nF.append(f); nT.append(t); continue
            if not k.any(): continue
            P, Q = [], []
            for a in range(3):
                b = (a + 1) % 3
                if k[a]: P.append(f[a]); Q.append(t[a])
                if k[a] != k[b]: p, q = cutpt(f[a], f[b], t[a], t[b]); P.append(p); Q.append(q)
            for a in range(1, len(P) - 1): nF.append((P[0], P[a], P[a + 1])); nT.append((Q[0], Q[a], Q[a + 1]))
        r = sparse.lil_matrix((len(rows), n))
        for q, (i, j, t) in enumerate(rows): r[q, i] = 1 - t; r[q, j] = t
        s.S = sparse.vstack([s.S, r.tocsr() @ s.S]).tocsr(); s.F = np.array(nF); s.FT = np.array(nT); s.VT = np.array(vt)
    def posed(s, V): return pose_g(s.S @ s.c.fit(V), s.W, V)

REFB = skin(ref, W, pose_apply(ref, R))[:NB]
def pose_g(X, WX, V): return skin(X, WX, pose_apply(V, R))

def drape(X, T, col, o):
    """small cloth simulation: stretch + bend springs, gravity, soft hold to the fitted shape, collision with what is underneath"""
    cx, cn = col; low = cx[:, 1] < 6.6; cx, cn = cx[low], cn[low]     # the head never touches clothes
    hd = o.get('hold', .01); hd = hd(X)[:, None] if callable(hd) else hd
    import hashlib, inspect; key = hashlib.sha1(b''.join(np.round(q, 6).tobytes() for q in (X, cx, cn, np.asarray(hd, float))) + T.tobytes() + repr(sorted((k, v) for k, v in o.items() if not callable(v))).encode() + SIMSRC).hexdigest(); kf = f'{CACHE}/{key}.npy'
    if os.path.exists(kf): return np.load(kf)       # same shape and cloth as an earlier build
    P = X.copy(); e = np.unique(np.sort(np.r_[T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]], 1), axis=0)
    nb = {}
    for a, b, c in T:
        for i, j, k in ((a, b, c), (b, c, a), (c, a, b)): nb.setdefault((min(i, j), max(i, j)), []).append(k)
    bd = np.array([v for v in nb.values() if len(v) == 2 and v[0] != v[1]]); L = np.r_[e, bd]
    st = np.r_[np.full(len(e), .9), np.full(len(bd), o.get('bend', .12))]
    r0 = np.linalg.norm(X[L[:, 0]] - X[L[:, 1]], axis=1) * o.get('size', 1.0)
    cnt = np.bincount(L.ravel(), minlength=len(X)) * .5 + 1e-9
    tree = cKDTree(cx); vel = np.zeros_like(P); th = o.get('gap', .06); hold = hd; g = o.get('grav', .02)
    for it in range(o.get('steps', 120)):
        Q = P + vel * .92; Q[:, 1] -= g; Q += (X - Q) * hold
        for _ in range(o.get('iter', 14)):
            d = Q[L[:, 1]] - Q[L[:, 0]]; l = np.linalg.norm(d, axis=1) + 1e-9; c = (d * ((l - r0) / l * .5 * st)[:, None])
            q = np.zeros_like(Q)
            for k in range(3): q[:, k] = np.bincount(L[:, 0], c[:, k], len(Q)) - np.bincount(L[:, 1], c[:, k], len(Q))
            Q += q / cnt[:, None] * 1.4
        if it % 2 == 0: _, ii = tree.query(Q, k=4)
        p = cx[ii]; n = cn[ii]; dd = ((Q[:, None] - p) * n).sum(2); w = 1 / (np.linalg.norm(Q[:, None] - p, axis=2) + .02); w /= w.sum(1, keepdims=True)
        dep = (dd * w).sum(1); nn = (n * w[..., None]).sum(1); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9
        hit = (dep < th) & (dep > -1.2); Q[hit] += nn[hit] * (th - dep[hit])[:, None]
        v = Q - P; v[hit] *= .3; vel = np.clip(v, -.15, .15); P = Q
    np.save(kf, P); return P
import inspect; SIMSRC = inspect.getsource(drape).encode()

ARM = W[np.unique(TB)][:, bones('lowerarm', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky')].sum(1) > .3
GAR = {g['id']: Mesh(g) for g in F['garments'] + F['parts']}
def corner(a):
    """positions of everything for one body shape"""
    V = shape(*a); RT = pose_apply(V, R); full = skin(V, W, RT); B = full[:NB]; n = vnorm(full, TB)[:NB]
    use = np.unique(TB); out = {'body': B}; cx, cn = B[use], n[use]; own = ['body'] * len(cx)
    for g in F['garments'] + F['parts']:
        M = GAR[g['id']]; X = M.posed(V)
        if g.get('grow'): X = X + vnorm(X, M.F0) * g['grow']
        if g.get('sim'):
            use = np.array([not (k in g.get('under', {}) and g['under'][k](x[None])[0]) for k, x in zip(own, cx)]) if g.get('under') else slice(None)     # parts squashed flat below do not push it out
            if g.get('nohit'): use = np.arange(len(cx))[use]; use = use[~((use < len(ARM)) & ARM[np.minimum(use, len(ARM) - 1)])]     # forearms and hands do not push it
            X = drape(X, M.F0, (cx[use], cn[use]), g['sim'])
            if g['sim'].get('solid', 1): cx = np.r_[cx, X]; cn = np.r_[cn, vnorm(X, M.F0)]; own += [g['id']] * len(X)
        out[g['id']] = M.finish(X)
    return out
def extra(e):
    V0 = shape(1, 1); V = shape(1, 1, e); o = {'body': (skin(V, W, pose_apply(V, R)) - skin(V0, W, pose_apply(V0, R)))[:NB]}
    B = skin(V0, W, pose_apply(V0, R))[:NB]; use = np.unique(TB); tr = cKDTree(B[use])
    for k, M in GAR.items():
        if M.g['kind'] != 'cloth': o[k] = M.posed(V) - M.posed(V0); continue
        X = M.finish(M.posed(V0)); d, i = tr.query(X, k=8); w = 1 / (d + .05) ** 2; w /= w.sum(1, keepdims=True); o[k] = (o['body'][use][i] * w[..., None]).sum(1)     # every layer moves with the skin below it, so none overtakes another
    return o
def sharpen(X, T, k=6):
    e = np.unique(np.sort(np.r_[T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]], 1), axis=0); n = len(X)
    A_ = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); dg = np.asarray(A_.sum(1)).ravel() + 1e-9
    S = X.copy()
    for _ in range(k): S = .5 * S + .5 * (A_ @ S) / dg[:, None]
    return X - S

from concurrent.futures import ThreadPoolExecutor
POOL = ThreadPoolExecutor(6); JOBS = []     # pictures are packed side by side
def img(a, name, q=86, size=None):
    im = a if isinstance(a, Image.Image) else Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    if size and im.width > size: im = im.resize((size, size), Image.LANCZOS)
    JOBS.append(POOL.submit(im.save, f'{OUT}/{who}-{name}.webp', quality=q, method=4 if os.environ.get('QUICK') else 6, exact=True))

def place(Bp):
    # posed position of every texel, for painting by place (underwear, stubble)
    arm = W[:NB, [BI[b] for b in BONES if any(x in b for x in ('arm', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky'))]].sum(1); Bp = np.c_[Bp, arm]; P = np.zeros((1024, 1024, 4), 'f4'); hit = np.zeros((1024, 1024), bool)
    for f, t in zip(TB, TBT):
        q = BVT[t] * 1024; q[:, 1] = 1024 - q[:, 1]; lo = np.floor(q.min(0)).astype(int) - 1; hi = np.ceil(q.max(0)).astype(int) + 1; lo = np.clip(lo, 0, 1023); hi = np.clip(hi, 1, 1024)
        if (hi <= lo).any(): continue
        yy, xx = np.mgrid[lo[1]:hi[1], lo[0]:hi[0]]; d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        px, py = xx + .5 - q[0, 0], yy + .5 - q[0, 1]; u = (px * (q[2, 1] - q[0, 1]) - py * (q[2, 0] - q[0, 0])) / d; v = (py * (q[1, 0] - q[0, 0]) - px * (q[1, 1] - q[0, 1])) / d
        k = (u > -.15) & (v > -.15) & (u + v < 1.15); X = Bp[f[0]] + u[..., None] * (Bp[f[1]] - Bp[f[0]]) + v[..., None] * (Bp[f[2]] - Bp[f[0]])
        P[yy[k], xx[k]] = X[k]; hit[yy[k], xx[k]] = True
    P = np.stack([np.asarray(Image.fromarray(P[..., k]).resize((2048, 2048), Image.BILINEAR)) for k in range(4)], 2)
    return P
def skin_tex(Bp):
    p = glob.glob(f'{A}/**/skins/{F["skin"]}/**/*.png', recursive=True); p = max(p, key=os.path.getsize); im = Image.open(p).convert('RGB').resize((2048, 2048))
    a = np.asarray(im).astype(float) / 255; m = a[500:1000, 500:900].reshape(-1, 3).mean(0); tn = np.array(F['tone']) / 255; lum = a.mean(2, keepdims=True); a = np.clip(.72 * a * tn / m + .28 * tn * lum / m.mean(), 0, 1)
    P = place(Bp)
    if 'face' in F: a = figures.face_on(a, place(shape(1, 2)[:NB]), F['face'], tn)
    return F['paint'](a, P, np.random.default_rng(1)) * 255

def skin_job(): V = shape(1, 1); img(skin_tex(skin(V, W, pose_apply(V, R))[:NB]), 'skin', 90); [j.result() for j in JOBS]

if __name__ == '__main__':
    import time; t0 = time.time()
    with ProcessPoolExecutor(10) as ex:
        sk = ex.submit(skin_job); xt = {n: ex.submit(extra, e) for n, e in F['extras'].items()}
        C = dict(zip(CORN, ex.map(corner, CORN))); sk.result(); xt = {n: f.result() for n, f in xt.items()}
    print('corners', round(time.time() - t0, 1)); base = C[(1, 1)]; morph = []
    for c in CORN:
        if c != (1, 1): morph.append((f'w{c[0]}m{c[1]}', {k: C[c][k] - base[k] for k in base}))
    for n, e in F['extras'].items(): morph.append((n, xt[n]))
    d = [m for m in morph if m[0] == 'definition']
    if d:
        fit = C[(1, 2)]['body']; s_ = sharpen(fit, TB); mask = np.clip((5.3 - base['body'][:, 1]) / .6, 0, 1) * (W[:NB, [BI[b] for b in BONES if any(x in b for x in ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky', 'foot', 'ball'))]].sum(1) < .3)
        mask *= np.clip(np.maximum(base['body'][:, 1] - 2.2, -.9 - base['body'][:, 1]) / .3, 0, 1)   # none under the waistband, where cloth sits tight
        if G == 'female': b_ = base['body']; mask *= 1 - np.clip((4.9 - b_[:, 1]) / .3, 0, 1) * np.clip((b_[:, 1] - 2.7) / .3, 0, 1) * np.clip((b_[:, 2] - .2) / .3, 0, 1)      # not on the chest
        d[0][1]['body'] += s_ * mask[:, None] * F.get('defsharp', 1.0)
    meta = {'who': who, 'morphs': [m[0] for m in morph], 'meshes': [], 'defaults': F['defaults']}; blob = io.BytesIO()
    def put(a, diff=False):   # byte planes (and differences for indices) squeeze far better in gzip
        o = blob.tell(); n = a.size; a = a.ravel()
        if diff: a = np.diff(a.astype('i8'), prepend=0).astype('i4')
        blob.write(np.frombuffer(a.tobytes(), 'u1').reshape(n, -1).T.tobytes()); return [o, int(n)]
    def add(id, X, T, TT, VT, info):
        key = T.astype(np.int64) * 10 ** 6 + TT; u, inv = np.unique(key.ravel(), return_inverse=True); vi = (u // 10 ** 6).astype('u4'); ti = u % 10 ** 6
        m = dict(info, id=id, nv=len(X), pos=put(np.round(X * 2000).astype('i2').T), map=put(vi, True), uv=put(np.round(VT[ti] * 8192).astype('i2').T), idx=put(inv, True), d=[])
        for n, mm in morph:
            q = np.round(mm[id] * 1000).astype('i2'); m['d'].append(put(q.T) if q.any() else 0)
        meta['meshes'].append(m)
    # which body triangles each garment covers in every shape: they are hidden so skin can never poke through
    def covered(X, T, Xg, Tg, deep, rimgap):
        n = vnorm(X, T); cg = Xg[Tg].mean(1); size = np.median(np.linalg.norm(Xg[Tg[:, 0]] - Xg[Tg[:, 1]], axis=1)); tr = cKDTree(cg); c = np.zeros(len(X), bool)
        for h in np.arange(-.08, deep, .08):   # walk out along the normal until cloth is met
            c |= tr.query(X + n * h)[0] < max(size * .75, .06)
        ed = np.sort(np.r_[Tg[:, [0, 1]], Tg[:, [1, 2]], Tg[:, [2, 0]]], 1); u, k = np.unique(ed, axis=0, return_counts=True); rim = Xg[np.unique(u[k == 1])]
        if len(rim): c &= cKDTree(rim).query(X)[0] > rimgap
        return c
    order = [g for g in F['garments'] if g.get('cover')]; hide = {}; HID = {}
    for tid, T in [('body', TB)] + [(g['id'], GAR[g['id']].F) for g in F['garments']]:
        for g in order:
            if g['id'] == tid or (tid != 'body' and F['garments'].index(next(x for x in F['garments'] if x['id'] == tid)) > F['garments'].index(g)): continue
            c = np.ones(len(base[tid]), bool)
            for k in ((1, 1), (0, 0), (2, 2), (2, 0), (1, 2)): c &= covered(C[k][tid], T, C[k][g['id']], GAR[g['id']].F, g['cover'], g.get('rim', .32))
            if tid in g.get('under', {}): c |= g['under'][tid](base[tid])
            f = c[T].all(1); HID.update({g['id']: (f, 0)} if tid == 'body' else {}); hide.setdefault(tid, {})[g['id']] = put(np.packbits(f)); print(tid, 'under', g['id'], int(f.sum()), '/', len(f))
    print('cover', round(time.time() - t0, 1)); add('body', base['body'], TB, TBT, BVT, {'kind': 'skin', 'tex': f'{who}-skin.webp', 'hide': hide.get('body', {})})
    for g in F['parts'] + F['garments']:
        M = GAR[g['id']]; info = {k: v for k, v in g.items() if k in ('kind', 'name', 'colours', 'slot', 'rough', 'fabric', 'opt')}
        info['hide'] = hide.get(g['id'], {}); info['credit'] = g['credit']
        src = M.c.mat.get('diffuseTexture') if 'tex' not in g else g['tex']
        if g.get('texfn'): t = g['texfn'](Image.open(src).convert('RGBA') if src and os.path.exists(src) else None, M, place(base['body']) if 'shell' in g else base[g['id']])
        else: t = Image.open(src)
        info['trim'] = int('shell' in g); img(t, g['id'], size=g.get('size', 1024)); info['tex'] = f"{who}-{g['id']}.webp"
        nm = M.c.mat.get('normalmapTexture')
        if nm and os.path.exists(nm) and g.get('nrm', 1): img(Image.open(nm).convert('RGB'), g['id'] + '-n', 88, 1024); info['nrm'] = f"{who}-{g['id']}-n.webp"
        add(g['id'], base[g['id']], M.F, M.FT, M.VT, info)
    # poke-through check on slider mixes that were not simulated: visible skin that sits outside the cloth covering it
    print('export', round(time.time() - t0, 1)); mm = dict(morph); hat = lambda v, i: max(0, 1 - abs(v * 2 - i)); worst = {}
    QUICK = os.environ.get('QUICK')     # looks only: skips the poke-through check
    for t in () if QUICK else ((.25, 1, 0, 0), (.75, 1, 0, 0), (.25, .25, 0, 0), (.75, .75, 0, 0), (.5, .75, 0, 0), (1, 1, 1, 1), (.5, 1, 1, 1), (0, .5, 0, 1), (0, 1, 0, 0, 1), (.5, 1, 0, 0, 1)):
        P = {k: base[k] + sum(hat(t[0], c[0]) * hat(t[1], c[1]) * mm[f'w{c[0]}m{c[1]}'][k] for c in CORN if c != (1, 1)) + t[2] * mm['waist'][k] + t[3] * mm['hips'][k] + (t[4] if len(t) > 4 else 0) * mm['definition'][k] for k in base}
        nb_ = vnorm(P['body'], TB)
        for g in order:
            M = GAR[g['id']]; o, n_ = HID[g['id']]; vis = np.zeros(NB, bool); vis[np.unique(TB[~o])] = True
            cg = P[g['id']][M.F].mean(1); d, i = cKDTree(P['body']).query(cg); inside = (((cg - P['body'][i]) * nb_[i]).sum(1) < -.03) & vis[i] & (d < .3)
            worst[g['id']] = max(worst.get(g['id'], (0,)), (round(100 * inside.mean(), 2), t))
    print('worst poke-through, % of cloth triangles:', worst)
    [j.result() for j in JOBS]; b = blob.getvalue(); z = gzip.compress(b, 6 if QUICK else 9); open(f'{OUT}/{who}.bin.gz', 'wb').write(z); json.dump(meta, open(f'{OUT}/{who}.json', 'w'))
    print('bin', len(b) // 1024, 'KB ->', len(z) // 1024, 'KB; tris', sum(len(GAR[g['id']].F) for g in F['parts'] + F['garments']) + len(TB), round(time.time() - t0, 1), 's')

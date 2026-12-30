"""Our own hair: strips combed over the head from a parting, then hanging down. No downloaded hair is used here."""
import numpy as np
from PIL import Image, ImageFilter
from scipy.spatial import cKDTree
C = np.array([0, 7.85, .5])                                   # middle of the skull (decimetres)
AZ = [0, 18, 34, 48, 60, 72, 84, 100, 125, 155, 180]          # angle round the head, 0 = straight ahead
HL = [8.24, 8.20, 8.12, 7.99, 7.84, 7.72, 7.58, 7.50, 7.20, 6.98, 6.92]     # height of the hairline there
def az(P): return np.degrees(np.arctan2(np.abs(P[..., 0]), P[..., 2] - C[2]))
def above(P):
    """how far a point is above the hairline"""
    return P[..., 1] - np.interp(az(P), AZ, HL)

class Hair:
    def __init__(s, V, W, faces, g):
        o = dict(n=430, seg=13, end=6.42, width=(.16, .27), lift=.045, wave=0, taper=.10, back=1.0, seed=5); o.update(g['gen']); r = np.random.default_rng(o['seed'])
        u = np.unique(faces); u = u[V[u, 1] > 6.6]; H = V[u]; ear = (np.abs(H[:, 0]) > .70) & (H[:, 1] < 7.85); H = H[~ear]; hu = u[~ear]
        rad = H - C; hn = rad / np.linalg.norm(rad, axis=1, keepdims=True); tree = cKDTree(H)
        def ground(p):      # smooth height above the skull and outward direction
            d, i = tree.query(p, k=6); w = 1 / (d + .03); w /= w.sum(); n = (hn[i] * w[:, None]).sum(0); n /= np.linalg.norm(n); return ((p - (H[i] * w[:, None]).sum(0)) @ n), n
        f = faces[(V[faces][:, :, 1] > 6.8).all(1)]; c = V[f].mean(1); ok = (above(c) > .0) & (np.abs(c[:, 0]) < .74); f = f[ok]; c = c[ok]
        a = np.linalg.norm(np.cross(V[f[:, 1]] - V[f[:, 0]], V[f[:, 2]] - V[f[:, 0]]), axis=1)
        a *= 1 + 2.2 * np.exp(-(above(c) / .12) ** 2) * (az(c) < 100) + 1.6 * np.exp(-(c[:, 0] / .14) ** 2) * (c[:, 1] > 8)
        t = f[r.choice(len(f), o['n'], p=a / a.sum())]; b = r.dirichlet((1, 1, 1), o['n']); root = (V[t] * b[..., None]).sum(1)
        X, F, FT, VT, I = [], [], [], [], []; seg = o['seg']
        for k in range(o['n']):
            p = root[k].copy(); side = 1. if p[0] > 0 else -1.; p[0] -= side * .03 * (p[1] > 8); A = az(p[None])[0]; h, n = ground(p); e = above(p[None])[0]
            layer = r.uniform(0, 1); lift = o['lift'] * (.5 + 1.8 * layer); end = o['end'] + r.normal(0, .035) + .10 * layer * 0
            front = np.clip((95 - A) / 60, 0, 1); d = np.array([side * 1.0, .1, -.35 - .6 * front * o['back']]); d -= n * (d @ n); d /= np.linalg.norm(d)
            path = [p]; nn = [n]; step = .03; L = 0; ph = r.uniform(0, 6.28)
            while p[1] > end and L < 6:
                h, n = ground(p); inhead = p[1] > 7.0 or h < .3
                want = np.array([0, -1., 0])
                if p[2] > .28 and p[1] > 7.35: want = np.array([side * .25, -.42 - .5 * np.clip((8.3 - p[1]) / .9, 0, 1) * (1 - front), -1.15 * front * o['back']])   # front hair is combed back over the ear
                d = d * .82 + want / np.linalg.norm(want) * .18; d /= np.linalg.norm(d); q = p + d * step
                h, n = ground(q); tgt = lift * min(1, L / .25 + .15) + .02
                if h < tgt: q = q + n * (tgt - h)
                elif q[1] > 7.7 and L > .2: q = q - n * (h - tgt) * .35       # lies close to the head
                if q[1] < 7.85:        # below the widest part it hangs on a gently narrowing oval
                    m = np.array([q[0], q[2] - .33]); l = np.linalg.norm(m); t_ = np.clip((7.6 - q[1]) / 1.1, 0, 1); u_ = m / l
                    rr = 1 / np.hypot(u_[0] / (.80 - o['taper'] * t_), u_[1] / (.84 - o['taper'] * 1.3 * t_)) + lift; m = u_ * (l + (rr - l) * .10); q = np.array([m[0], q[1], .33 + m[1]])
                    if o['back'] and q[2] > .22: q[2] -= .02
                d = q - p; L += np.linalg.norm(d); d /= np.linalg.norm(d); p = q; path.append(p); nn.append(n)
            path = np.array(path); nn = np.array(nn); s_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]
            low = path[path[:, 1] < 7.1]
            if s_[-1] < .25 or (len(low) and (np.hypot(low[:, 0], low[:, 2] - .33)[low[:, 2] > .1] < .62).any()): continue      # none may stray under the chin
            tt = np.linspace(0, s_[-1], seg + 1); Q = np.stack([np.interp(tt, s_, path[:, j]) for j in range(3)], 1); N = np.stack([np.interp(tt, s_, nn[:, j]) for j in range(3)], 1)
            out = Q - np.array([0, 0, .45]); out[:, 1] = 0; out /= np.linalg.norm(out, axis=1, keepdims=True) + 1e-6; m = np.clip((7.5 - Q[:, 1]) / .5, 0, 1)[:, None]; N = N * (1 - m) + out * m
            D = np.gradient(Q, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True) + 1e-9
            if o['wave']: Q = Q + np.cross(D, N) * (np.sin(tt * 5.5 + ph) * o['wave'] * np.clip((tt - .5) / 1.2, 0, 1))[:, None] + N * (np.cos(tt * 5.5 + ph) * o['wave'] * .6 * np.clip((tt - .5) / 1.2, 0, 1))[:, None]
            S = np.cross(D, N); S /= np.linalg.norm(S, axis=1, keepdims=True) + 1e-9; w = r.uniform(*o['width']) * .5 * np.interp(tt / tt[-1], [0, .15, .8, 1], [.55, 1, 1, .8]); w = w[:, None]
            v0 = len(X) * 1; base = sum(len(x) for x in X); col = r.integers(0, 4); u0, u1 = col / 4 + .005, (col + 1) / 4 - .005
            if r.random() < .5: u0, u1 = u1, u0
            arch = .018      # slightly rounded strips
            X.append(np.stack([Q - S * w, Q + N * arch, Q + S * w], 1).reshape(-1, 3)); I += [t[k][b[k].argmax()]] * (3 * (seg + 1))
            v = np.repeat(np.linspace(.995, .005, seg + 1), 3); VT.append(np.c_[np.tile([u0, (u0 + u1) / 2, u1], seg + 1), v])
            for j in range(seg):
                for c_ in (0, 1): a0 = base + j * 3 + c_; F += [(a0, a0 + 3, a0 + 1), (a0 + 1, a0 + 3, a0 + 4)]
        X = np.concatenate(X); s.VT = np.concatenate(VT); s.F = np.array(F); s.FT = s.F.copy()
        # outward winding
        fn = np.cross(X[s.F[:, 1]] - X[s.F[:, 0]], X[s.F[:, 2]] - X[s.F[:, 0]]); m = X[s.F].mean(1) - np.array([0, 7.6, .45])
        if (fn * m).sum() < 0: s.F = s.F[:, ::-1].copy(); s.FT = s.F.copy()
        s.i = np.array(I); s.o = X - V[s.i]; s.W = np.zeros((len(X), W.shape[1])); s.W[:] = W[hu[H[:, 1].argmax()]]; s.mat = {}
    def fit(s, V): return V[s.i] + s.o

def strands(rgb, n=1024, seed=2):
    """texture: four strips of strands, dark at the root, thinning towards the tips"""
    r = np.random.default_rng(seed); K = 4; w = n // K * 2; h = n; A = np.zeros((h, w * K)); Cc = np.full((h, w * K), .55); y = np.arange(h) / h
    for k in range(K):
        for q in range(150):
            x0 = w * np.clip(r.normal(.5, .21), .04, .96); amp = r.uniform(0, 9); f = r.uniform(.5, 1.6); ph = r.uniform(0, 6.28); x = x0 + amp * np.sin(y * f * 6.28 + ph) + r.normal(0, 5) * y ** 2
            end = 1 - abs(r.normal(0, .07)) - .10 * abs(x0 / w - .5); st_ = abs(r.normal(0, .035)); sh = np.clip(r.normal(.95, .26), .35, 1.7); wd = r.uniform(2.0, 5.5)
            for dx in range(-4, 5):
                X = np.clip(np.round(x + dx).astype(int), 2, w - 3) + k * w; c = np.clip(1 - np.abs(dx) / wd, 0, 1) * np.clip((end - y) / .10, 0, 1) * np.clip((y - st_) / .03, 0, 1); yy = np.arange(h)
                b = c > .25; Cc[yy[b], X[b]] = Cc[yy[b], X[b]] * .35 + sh * .65; A[yy, X] = np.maximum(A[yy, X], np.clip(c * 1.5, 0, 1))
    g = (.72 + .4 * y)[:, None]; a = np.zeros((h, w * K, 4)); a[..., :3] = np.clip(np.array(rgb) * (Cc * g)[..., None], 0, 255); a[..., 3] = A * 255
    return Image.fromarray(a.astype('uint8')).resize((n, n), Image.LANCZOS)

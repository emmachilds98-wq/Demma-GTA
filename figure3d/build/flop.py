"""Our own flip-flops: a sole traced round the foot, and a thong strap laid over it."""
import numpy as np
from scipy.spatial import ConvexHull, cKDTree
class Flop:
    def __init__(s, V, W, faces, g, bones):
        u = np.unique(faces); X, F, VT, I = [], [], [], []; n0 = 0; Wf = np.zeros((0, W.shape[1])); s.mat = {}
        def put(P, f, t, w):
            nonlocal n0, Wf
            X.append(P); F.append(np.asarray(f) + n0); VT.append(t); n0 += len(P); Wf = np.r_[Wf, np.repeat(w[None], len(P), 0)]
        for side, b in ((1, bones[0]), (-1, bones[1])):
            foot = u[(V[u, 0] * side > 0) & (W[u][:, b].sum(1) > .5)]; P = V[foot]; y0 = P[:, 1].min(); low = P[P[:, 1] < y0 + .45]; q = low[:, [0, 2]]; c = q.mean(0)
            h = q[ConvexHull(q).vertices]; a = np.arctan2(*(h - c).T[::-1]); T = np.linspace(-np.pi, np.pi, 57)[:-1]; o = np.argsort(a); a = a[o]; h = h[o]
            R = np.interp(T, np.r_[a - 2 * np.pi, a, a + 2 * np.pi], np.tile(np.linalg.norm(h - c, axis=1), 3))
            for _ in range(3): R = (np.roll(R, 1) + 2 * R + np.roll(R, -1)) / 4
            ring = c + np.c_[np.cos(T), np.sin(T)] * (R + .055)[:, None]; w = W[foot][W[foot][:, b[0]].argmax()]; m = len(T); L = [(y0 + .015, 1.0, .75), (y0 - .03, 1.012, .5), (y0 - .13, .985, .3), (y0 - .13, 0, .1)]
            pts = [np.array([[c[0], y0 + .01, c[1]]])]; uv = [np.array([[.5, .9]])]
            for y, k, v in L: rr = c + (ring - c) * k; pts.append(np.c_[rr[:, 0], np.full(m, y), rr[:, 1]]); uv.append(np.c_[np.linspace(0, 1, m), np.full(m, v)])
            f = []
            for i in range(m):
                j = (i + 1) % m; f.append((0, 1 + j, 1 + i))
                for r in range(3): A = 1 + r * m; f += [(A + i, A + j, A + m + i), (A + j, A + m + j, A + m + i)]
            put(np.concatenate(pts), f, np.concatenate(uv), w)
            zt, zb = low[:, 2].max(), low[:, 2].min(); ln = zt - zb; fr = low[low[:, 2] > zt - .30 * ln]; xi, xo = np.sort([fr[:, 0].min(), fr[:, 0].max()], 0)[::side]; toe = np.array([xi + (xo - xi) * .36, zt - .19 * ln])
            tr = cKDTree(P[:, [0, 2]]); mid = low[np.abs(low[:, 2] - (zt - .60 * ln)) < .12]
            def top(x, z):      # rounded cross-section of the foot at z
                q = P[np.abs(P[:, 2] - z) < .13]; q = q[q[:, 1] < y0 + 1.0]; l = q[q[:, 1] < y0 + .4, 0]; u_ = np.clip(abs(x - (l.min() + l.max()) / 2) / ((l.max() - l.min()) / 2 + .03), 0, 1); return y0 + (q[:, 1].max() - y0) * (1 - u_ ** 2.3) ** (1 / 2.3)
            for e in (0, 1):       # two straps from the toe post to the sides of the sole
                K = 17; sg = (-1, 1)[e]; T_ = np.linspace(0, 1, K); zz = toe[1] - (.62 - .19) * ln * T_; hh, lo_, hi_ = [], [], []
                for z in zz: q = P[(np.abs(P[:, 2] - z) < .13) & (P[:, 1] < y0 + 1.0)]; l = q[q[:, 1] < y0 + .4, 0]; hh.append(q[:, 1].max() - y0); lo_.append(l.min()); hi_.append(l.max())
                sm2 = lambda v: np.polyval(np.polyfit(T_, v, 2), T_); hh, lo_, hi_ = sm2(hh) + .035, sm2(lo_) - .02, sm2(hi_) + .02      # smooth foot section along the strap
                cx_, hw = (lo_ + hi_) / 2, (hi_ - lo_) / 2; u0 = np.clip((toe[0] - cx_[0]) / hw[0] * sg, -.95, .95); f0 = np.sign(u0) * np.arcsin(abs(u0) ** 1.15); ph = f0 + (np.pi / 2 - f0) * T_ ** .8
                C = np.c_[cx_ + sg * hw * np.sign(ph) * np.abs(np.sin(ph)) ** (1 / 1.15), y0 + hh * np.clip(np.cos(ph), 0, 1) ** (1 / 1.15), zz]; D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); out = np.c_[C[:, 0] - c[0], np.full(K, .55), 0 * C[:, 0]]
                S = np.cross(D, out); S /= np.linalg.norm(S, axis=1, keepdims=True); N = np.cross(S, D); wd = np.interp(np.linspace(0, 1, K), [0, .25, 1], [.035, .085, .095])[:, None]
                prof = [(-1, 0), (-.8, .035), (0, .045), (.8, .035), (1, 0), (0, -.012)]; Q = np.concatenate([C + S * wd * a_ + N * b_ for a_, b_ in prof]); f = []; z = len(prof)
                for r in range(z):
                    for k in range(K - 1): A, B = r * K + k, ((r + 1) % z) * K + k; f += [(A, B, A + 1), (A + 1, B, B + 1)]
                put(Q, f, np.tile(np.c_[np.linspace(0, 1, K), np.full(K, .03)], (z, 1)), w)
            tp = max(top(*toe), y0) + .05; r_ = .032; an = np.linspace(0, 2 * np.pi, 9)[:-1]; Q = np.concatenate([np.c_[toe[0] + r_ * np.cos(an), np.full(8, y), toe[1] + r_ * np.sin(an)] for y in (y0, tp)]); put(Q, [t for i in range(8) for t in ((i, i + 8, (i + 1) % 8), ((i + 1) % 8, i + 8, (i + 1) % 8 + 8))], np.tile([[.5, .03]], (16, 1)), w)
        X = np.concatenate(X); s.F = np.concatenate(F); s.FT = s.F.copy(); s.VT = np.concatenate(VT); s.i = cKDTree(V[u]).query(X)[1]; s.i = u[s.i]; s.o = X - V[s.i]; s.W = Wf
    def fit(s, V): return V[s.i] + s.o

"""Our own clothes: a garment grown from the body's own surface, cut to a pattern, then draped by build.py."""
import numpy as np
from scipy import sparse
class Shell:
    def __init__(s, V, W, faces, faces_t, uv, g):
        o = g['shell']; w = W[:, o['bones']].sum(1); f = faces; k = (w[f] > .02).all(1); u = np.unique(f[k]); m = -np.ones(len(V), int); m[u] = np.arange(len(u))
        s.u = u; s.F = m[f[k]]; s.FT = faces_t[k]; s.VT = uv; s.W = W[u]; s.i = u; s.mat = {}; s.off = o['off']; s.sm = o.get('smooth', 6)
        e = np.unique(np.sort(np.r_[s.F[:, [0, 1]], s.F[:, [1, 2]], s.F[:, [2, 0]]], 1), axis=0); n = len(u)
        A = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); s.A = sparse.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
        ee = np.sort(np.r_[s.F[:, [0, 1]], s.F[:, [1, 2]], s.F[:, [2, 0]]], 1); uu, c = np.unique(ee, axis=0, return_counts=True); s.rim = np.unique(uu[c == 1])
    def fit(s, V):
        X = V[s.u]; Y = X.copy()
        def nrm(X):
            n = np.zeros_like(X); a = np.cross(X[s.F[:, 1]] - X[s.F[:, 0]], X[s.F[:, 2]] - X[s.F[:, 0]])
            for k in range(3): np.add.at(n, s.F[:, k], a)
            return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)
        for _ in range(s.sm):
            Z = .4 * Y + .6 * (s.A @ Y); Z[s.rim] = Y[s.rim]; d = ((Z - X) * nrm(X)).sum(1, keepdims=True); Y = Z + nrm(X) * np.clip(-d, 0, None)     # bridges hollows, never goes inside
        return Y + nrm(Y) * s.off(X)[:, None]

def rim_loops(F):
    e = np.r_[F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]; k = np.sort(e, 1); _, inv, c = np.unique(k, axis=0, return_inverse=True, return_counts=True); return e[c[inv.ravel()] == 1]
class Hem:
    """folds the cut edges inwards, so cloth has a thickness"""
    def __init__(s, M, t=.05):
        s.e = rim_loops(M.F); s.r = np.unique(s.e); s.t = t; n = M.S.shape[0]; s.n = n; k = len(s.r); m = -np.ones(n, int); m[s.r] = np.arange(k); a, b = s.e.T
        ut = np.zeros(n, int); ut[M.F.ravel()] = M.FT.ravel(); s.F = []; s.FT = []; T = lambda i: ut[i]
        r1 = n + m; r2 = n + k + m
        for x, y in ((lambda i: i, lambda i: r1[i]), (lambda i: r1[i], lambda i: r2[i])):
            s.F += [np.c_[b, a, x(a) * 0 + y(a)] if x(a)[0] == a[0] else np.c_[x(b), x(a), y(a)], np.c_[x(b), y(a), y(b)]]; s.FT += [np.c_[T(b), T(a), T(a)], np.c_[T(b), T(a), T(b)]]
        s.F = np.concatenate(s.F); s.FT = np.concatenate(s.FT); e = np.r_[M.F[:, [0, 1]], M.F[:, [1, 2]], M.F[:, [2, 0]]]; s.nb = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr()[s.r]; s.nb = sparse.diags(1 / np.asarray(s.nb.sum(1)).ravel()) @ s.nb
    def add(s, X, N):
        a = X[s.r] - N[s.r] * s.t; b = a + (s.nb @ X - X[s.r]) * 1.2 - N[s.r] * s.t * .2; return np.r_[X, a, b]

class Hood:
    """a hood lying on the back, lofted from the neckline"""
    def __init__(s, uvbox, na=49, nu=17): s.na, s.nu, s.box = na, nu, uvbox
    def topo(s, n0, t0):
        F = []; idx = lambda a, u: a * s.nu + u
        for a in range(s.na - 1):
            for u in range(s.nu - 1): F += [(idx(a, u), idx(a, u + 1), idx(a + 1, u)), (idx(a + 1, u), idx(a, u + 1), idx(a + 1, u + 1))]
        F = np.array(F); a, u = np.meshgrid(np.linspace(0, 1, s.na), np.linspace(0, 1, s.nu), indexing='ij'); x0, y0, x1, y1 = s.box
        return F + n0, F + t0, np.c_[(x0 + a * (x1 - x0)).ravel(), (y0 + u * (y1 - y0)).ravel()]
    def make(s, X, rim):
        """rim: vertices along the neckline"""
        P = X[rim]; c = np.array([0, 0, P[:, 2].mean() * .5 + P[:, 2].min() * .5 + .25]); th = np.arctan2(P[:, 0] - c[0], -(P[:, 2] - c[2])); o = np.argsort(th); th = th[o]; P = P[o]
        T = np.linspace(th[0], th[-1], s.na); B = np.stack([np.interp(T, th, P[:, k]) for k in range(3)], 1)
        for _ in range(3): B[1:-1] = (B[:-2] + 2 * B[1:-1] + B[2:]) / 4
        out = np.c_[np.sin(T), 0 * T, -np.cos(T)]; b = np.clip(np.cos(T * .5), 0, 1) ** 1.5; back = np.clip(np.cos(T), 0, 1) ** 1.2; u = np.linspace(0, 1, s.nu); R = []
        for i in range(s.na):
            h = .16 + .20 * b[i]; dep = .12 + .28 * b[i] + 1.05 * back[i]; th_ = .10 + .20 * b[i] + .16 * back[i]
            pts = np.array([[.0, -.04], [-.03, h * .5], [.03, h * .92], [.13, h], [.13 + th_ * .7, h * .75], [.14 + th_, h * .1 - dep * .25], [.12 + th_ * 1.05, -dep * .7], [.06 + th_ * .7, -dep], [.05, -dep * .93]])
            t = np.linspace(0, 1, len(pts)); q = np.array([np.interp(u, t, pts[:, k]) for k in range(2)]).T
            for _ in range(2): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
            w = np.sin(np.pi * u) * .035 * back[i] * np.sin(T[i] * 9 + u * 5); R.append(B[i] + out[i] * (q[:, :1] + w[:, None]) + np.array([0, 1., 0]) * q[:, 1:])
        return np.array(R).reshape(-1, 3)

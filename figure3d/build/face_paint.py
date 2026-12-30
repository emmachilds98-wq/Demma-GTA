"""Makes lucia_face.webp: brows, lips, lashes line, pores and freckles as ratios to plain skin, seen from the front, put together from
three of Rockstar's official 4K screenshots (credited), each looked at through the camera found by face_fit.py, with their light taken out. Run from .fig3d after face_fit.py."""
import sys, os
import numpy as np
SRC = open('wt/figure3d/build/face_fit.py', encoding='utf8').read(); exec(SRC[:SRC.index('# ---- find the features')]); a = SRC.index('def rot('); exec(SRC[a:SRC.index('ks = list(O)')]); a = SRC.index('def lid(up)')
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
from scipy.interpolate import RBFInterpolator
Z = np.load('fitcam.npz'); V = Z['V']; X = V0[bod]
head = np.where(X[:, 1] > 6.45)[0]; mid = head[(np.abs(X[head, 0]) < .012) & (X[head, 2] > .9)]; mid = mid[np.argsort(-X[mid, 1])]; tip = mid[X[mid, 2].argmax()]; eye = {n: np.concatenate([np.arange(a, b + 1) for a, b in mh.VG[f'helper-{n}-eye']]) for n in 'lr'}; ec = V0[eye['l']].mean(0)
b0 = SRC.index('S = {'); exec(SRC[SRC.index('def lid(up)'):SRC.index('LOY = ')])
BOX, S_ = (-.75, .75, 6.5, 8.15), 700      # the front view: x from, to, y from, to, and pixels per unit
nx, ny = int((BOX[1] - BOX[0]) * S_), int((BOX[3] - BOX[2]) * S_); zb = np.full((ny, nx), -9.); nz = np.zeros((ny, nx))
f = TB[V[TB][:, :, 1].min(1) > 6.4]; n = np.cross(V[f[:, 1]] - V[f[:, 0]], V[f[:, 2]] - V[f[:, 0]]); n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9
for t, m in zip(f[n[:, 2] > 0], n[n[:, 2] > 0]):
    q = np.c_[(V[t][:, 0] - BOX[0]) * S_, (BOX[3] - V[t][:, 1]) * S_]; lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi_ = np.minimum(np.ceil(q.max(0)).astype(int) + 1, (nx, ny))
    if (hi_ <= lo_).any(): continue
    yy, xx = np.mgrid[lo_[1]:hi_[1], lo_[0]:hi_[0]]; M = np.linalg.pinv(np.r_[q.T, np.ones((1, 3))]); l = M @ np.stack([xx.ravel(), yy.ravel(), np.ones(xx.size)]); k = (l > -.02).all(0); zz = V[t][:, 2] @ l; yy, xx = yy.ravel()[k], xx.ravel()[k]; zz = zz[k]; u = zz > zb[yy, xx]; zb[yy[u], xx[u]] = zz[u]; nz[yy[u], xx[u]] = m[2]
gy, gx = np.mgrid[0:ny, 0:nx]; px = gx / S_ + BOX[0]; py = BOX[3] - gy / S_; have = zb > .3
def take(key, name):
    c = Z[key]; im = np.asarray(Image.open(f'refs/{name}.jpg').convert('RGB')).astype(float) / 255; P = np.stack([px, py, np.where(have, zb, 1)], 2).reshape(-1, 3); q = proj(P, c)
    L = [(LM[n], p) for n, p in O[key].items()]; T = np.array([p for _, p in L], float); H = proj(X_fit[[i for i, _ in L]], c); fix = RBFInterpolator(H, T - H, smoothing=2, kernel='linear')      # what the fit left over is closed in the picture, so features meet exactly
    q = q + np.concatenate([fix(k) for k in np.array_split(q, 40)]); return np.stack([mc(im[..., k], [q[:, 1], q[:, 0]], order=1, mode='nearest') for k in range(3)], 1).reshape(ny, nx, 3)
X_fit = V[bod]
sm = figures.sm; ax = np.abs(px)
def ell(cx, cy, rx, ry): return ((ax - cx) / rx) ** 2 + ((py - cy) / ry) ** 2 < 1
feat = ell(.30, 7.80, .27, .085) | ell(.29, 7.655, .24, .12) | ell(0, 7.01, .29, .13) | ell(.09, 7.27, .10, .05)
def even(g, bad, keep, w=.09):      # the picture over its own soft light, so only what belongs to the skin is left
    k = (have & ~feat & ~bad & (nz > .25) & (ax < .60)).astype(float); f = gf(k, w * S_) + 1e-4; b = np.stack([gf(g[..., i] * k, w * S_) / f for i in range(3)], 2); far = np.stack([gf(g[..., i] * k, .3 * S_) for i in range(3)], 2) / (gf(k, .3 * S_)[..., None] + 1e-4); t = np.clip(f / .12, 0, 1)[..., None]; b = b * t + far * (1 - t)
    mean = (b * k[..., None]).sum((0, 1)) / k.sum(); r = g / np.maximum(b, .02) * (b.mean(2, keepdims=True) / mean.mean()) ** keep; R_ = r[..., :1]; r = np.minimum(r, R_ * np.array([1, 1.03, 1.05])); return np.where(r > 1, 1 + (r - 1) * .5, r)
no = np.zeros_like(have); edge = np.interp(ax, [0, .10, .16, .6], [7.24, 7.24, 7.24, 7.22])
near_ = take('side', 'Jason_and_Lucia_01'); near_ = np.where((px < 0)[..., None], near_, near_[:, ::-1]); near_ = even(near_, ax < .06, .12)      # brows, eyes, upper cheeks: her right side, mirrored
pool = even(take('pool', 'Lucia_Caminos_02'), (py > edge) & (py < 7.86), .10)                    # mouth, nose, chin, lower cheeks, forehead
gun = even(take('gun', 'Lucia_Caminos_13'), ax > .3, .0)                                         # only the bridge of the nose, which sunglasses hide in the other
wp = np.maximum(sm(.03, -.05, py - edge), sm(7.865, 7.92, py)); wg = sm(.12, .07, ax) * sm(7.80, 7.74, py) * (1 - wp); wm = sm(.13, .06, ax) * sm(7.74, 7.80, py) * (1 - wp); wp = wp + wm; ws = np.clip(1 - wp - wg, 0, 1)
r = near_ * ws[..., None] + pool * wp[..., None] + gun * wg[..., None]
soft = np.maximum(.55 * np.exp(-((ax - .30) / .24) ** 4 - ((py - 7.68) / .15) ** 4) * (1 - np.exp(-((ax - .28) / .20) ** 4 - ((py - 7.665) / .062) ** 4)) * ~ell(.30, 7.815, .27, .055), np.maximum(.8 * sm(7.86, 7.95, py), .6 * sm(.15, .10, ax) * sm(7.42, 7.5, py) * sm(7.86, 7.8, py))); soft = gf(soft, 5)[..., None]      # less eye shadow, a calmer forehead
q = r.mean(2, keepdims=True); r = r * (1 - soft) + (.45 * (.6 * q + .4 * r) + .55) * soft
side = np.interp(py, [6.6, 6.75, 7.0, 7.25, 7.5, 7.7, 7.9, 8.1], [.18, .28, .40, .48, .54, .56, .52, .42])      # how far out the pictures are clean, by height
al = have * sm(0, .13, side + .05 - ax) * sm(.12, .4, nz) * sm(6.62, 6.74, py) * sm(8.13, 8.0, py)
al = gf(al, 6) * have; out = np.dstack([np.clip(r / 2, 0, 1), al]); Image.fromarray((out * 255).astype('uint8')).save('wt/figure3d/build/lucia_face.webp', quality=92)
np.savez_compressed('wt/figure3d/build/lucia_face_z.npz', z=zb[::4, ::4].astype('f2')); Image.fromarray((np.clip(r * np.array([136, 101, 79]) * al[..., None] + 60 * (1 - al[..., None]), 0, 255)).astype('uint8')).save('fp_out.png')

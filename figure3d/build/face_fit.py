"""Makes lucia_face.npz: nudges each part of the natural base face so its features land where they were marked by hand in official
4K screenshots (true side view, neutral close-ups, straight-on ones), each with its own camera angle, distance and lens. Run from .fig3d."""
import sys, os
import numpy as np
sys.path.insert(0, 'wt/figure3d/build'); sys.argv = sys.argv[:1] + ['lucia'] + sys.argv[1:]
from scipy.optimize import least_squares
import mh, figures
F = figures.FIG['lucia']; F.pop('warp', None)
src = open('wt/figure3d/build/build.py', encoding='utf8').read(); ns = {'__file__': os.path.abspath('wt/figure3d/build/build.py'), '__name__': 'x'}; exec(compile(src[:src.index("def empty_box")], 'b', 'exec'), ns)
V0 = ns['shape'](1, 2); TB = ns['TB']; bod = np.unique(TB); X = V0[bod]; head = np.where(X[:, 1] > 6.45)[0]
def near(x, y, d=.13):
    q = X[head]; j = head[np.hypot(q[:, 0] - x, q[:, 1] - y) < .06]; j = j[X[j, 2] > X[j, 2].max() - d]; return int(j[np.argmin(np.hypot(X[j, 0] - x, X[j, 1] - y) + (0 if x else 5 * np.abs(X[j, 0])))])
# ---- find the features on the base face
mid = head[(np.abs(X[head, 0]) < .012) & (X[head, 2] > .9)]; mid = mid[np.argsort(-X[mid, 1])]
tip = mid[X[mid, 2].argmax()]; print('midline', [(round(float(X[i, 1]), 2), round(float(X[i, 2]), 2)) for i in mid if 6.5 < X[i, 1] < 7.9][::2])
eye = {n: np.concatenate([np.arange(a, b + 1) for a, b in mh.VG[f'helper-{n}-eye']]) for n in 'lr'}; ec = V0[eye['l']].mean(0); print('eyeball', ec.round(3), 'radius', np.ptp(V0[eye['l']][:, 0]) / 2)
def lid(up):     # the lid edge in front of the eyeball: on the skin, just outside the ball, furthest in towards the eye opening
    e = np.linalg.norm(X[head] - ec, axis=1); j = head[(np.abs(X[head, 0] - ec[0]) < .035) & (e > .146) & (e < .19) & (X[head, 2] > ec[2] + .1) & ((X[head, 1] > ec[1]) == up)]
    return int(j[np.argmin(np.abs(X[j, 1] - ec[1]))])
one = dict(tip=int(tip), nas=near(0, 7.62), sub=near(0, 7.22, .3), ult=near(0, 7.10), sto=near(0, 7.03), llb=near(0, 6.92), lm=near(0, 6.86), pog=near(0, 6.72), chin=int(mid[(X[mid, 1] > 6.55) & (X[mid, 2] > 1.2)][-1]), fore=near(0, 7.9))
two = dict(exo=near(.42, 7.66), endo=near(.152, 7.64), up=lid(True), low=lid(False), ala=near(.17, 7.31, .3), cup=near(.055, 7.095), llc=near(.12, 6.94), mc=near(.235, 7.02))
def other(i): q = X[head]; return int(head[np.argmin(((q - X[i] * [-1, 1, 1]) ** 2).sum(1))])
LM = dict(one)
for k, v in two.items(): LM[k + 'L'] = v; LM[k + 'R'] = other(v)
print({k: X[v].round(2).tolist() for k, v in LM.items() if k[-1] != 'R'})
# ---- the same features in the pictures (pixels of the 4K originals); R and L are her right and left
O = {
'side': dict(cupR=(1240,1212), exoR=(1063,974), endoR=(1152,991), upR=(1111,957), lowR=(1111,991), alaR=(1162,1135), tip=(1304,1120), sub=(1242,1169), ult=(1250,1217), sto=(1236,1264), llb=(1221,1316), mcR=(1119,1264), chin=(1152,1439), nas=(1244,985), pog=(1206,1375), lm=(1211,1337), fore=(1296,880), upL=(1268,960), lowL=(1262,1003)),
'car': dict(cupR=(1998,928), cupL=(2072,908), llcR=(1955,1046), llcL=(2105,1020), exoR=(1757,613), endoR=(1901,618), upR=(1814,575), lowR=(1814,627), endoL=(2105,577), exoL=(2243,541), upL=(2171,506), lowL=(2178,562), tip=(1972,750), alaR=(1914,822), alaL=(2130,776), sub=(2008,832), mcR=(1906,1005), mcL=(2197,956), sto=(2033,965), ult=(2034,919), llb=(2008,1051), chin=(2039,1231)),
'club': dict(cupR=(2188,741), cupL=(2225,755), llcR=(2160,810), llcL=(2255,835), exoR=(2132,504), endoR=(2233,548), upR=(2166,502), lowR=(2172,535), endoL=(2339,593), exoL=(2417,615), upL=(2370,572), lowL=(2375,610), tip=(2257,668), alaR=(2183,677), alaL=(2339,699), sub=(2257,713), mcR=(2117,750), mcL=(2295,806), ult=(2204,748), sto=(2208,780), llb=(2208,836), chin=(2204,946)),
'gun': dict(cupR=(935,1203), cupL=(1068,1181), llcR=(912,1358), llcL=(1115,1325), exoR=(530,725), endoR=(766,725), endoL=(1124,661), exoL=(1310,625), upR=(680,649), lowR=(680,744), upL=(1231,578), lowL=(1238,668), tip=(1002,990), alaR=(831,1032), alaL=(1141,968), sub=(981,1078), mcR=(795,1283), mcL=(1224,1215), ult=(988,1197), sto=(995,1275), llb=(1009,1368)),
'gym': dict(cupR=(1826,532), cupL=(1849,532), exoR=(1721,381), endoR=(1784,388), upR=(1748,366), lowR=(1748,389), endoL=(1883,377), exoL=(1941,374), upL=(1910,364), lowL=(1910,385), tip=(1848,469), alaR=(1789,482), alaL=(1892,477), sub=(1838,499), mcR=(1774,550), mcL=(1898,547), ult=(1835,534), sto=(1835,550), llb=(1835,571), chin=(1832,644)),
'pool': dict(cupR=(1794,1016), cupL=(1848,1015), llcR=(1757,1108), llcL=(1885,1112), tip=(1815,865), alaR=(1732,930), alaL=(1905,925), sub=(1815,952), mcR=(1690,1057), mcL=(1953,1065), ult=(1820,1020), sto=(1823,1060), llb=(1820,1122), chin=(1825,1275))}
# face outline: (x, y, which side)
LOY = dict(side=np.radians(56))      # the far eye is almost hidden behind the nose, so she is turned at least this far
S = {'car': [(1712,800,-1),(1760,930,-1),(1840,1060,-1),(1905,1140,-1)], 'club': [(1993,650,-1),(1996,780,-1),(2050,870,-1)], 'gym': [(1690,480,-1),(1712,530,-1),(1745,580,-1),(1990,480,1),(1965,540,1),(1925,590,1)], 'pool': [(1572,1000,-1),(1590,1140,-1),(2130,1000,1),(2090,1130,1),(2030,1190,1)], 'gun': [(405,1100,-1),(470,1250,-1)]}
SZ_ = dict(side=430, car=560, club=420, gun=1000, gym=240, pool=560)      # rough face width in pixels, only a starting point
WT = dict(up=.8, low=.8, chin=.7, fore=.0, nas=.7, tip=.8); WP = dict(gun=.6, club=.9)
def rot(a, b, c):
    ca, sa, cb, sb, cc, sc = np.cos(a), np.sin(a), np.cos(b), np.sin(b), np.cos(c), np.sin(c)
    return np.array([[cc, -sc, 0], [sc, cc, 0], [0, 0, 1]]) @ np.array([[1, 0, 0], [0, cb, -sb], [0, sb, cb]]) @ np.array([[ca, 0, sa], [0, 1, 0], [-sa, 0, ca]])
C0 = np.array([0, 7.3, .9])
def proj(P, c):       # turn, nod, tilt, size, x, y, closeness of the camera
    Q = (P - C0) @ rot(*c[:3]).T; s = 100 * c[3] / (1 - Q[:, 2] * c[6]); return np.c_[100 * c[4] + s * Q[:, 0], 100 * c[5] - s * Q[:, 1]]
ks = list(O); hs = head[(X[head, 2] > .2) & (X[head, 1] > 6.55) & (np.abs(X[head, 0]) < .76)]
al = np.unique(np.r_[hs, list(LM.values())]); inv = {v: i for i, v in enumerate(al)}; hi = np.array([inv[h] for h in hs])
# ---- a smooth, symmetric nudge, tight around the features and loose elsewhere
def sil(y, z=.2): j = head[(np.abs(X[head, 1] - y) < .05) & (X[head, 2] > z) & (X[head, 0] > 0) & (X[head, 0] < .76)]; return int(j[X[j, 0].argmax()])
cp = list(one.values()) + list(two.values()) + [sil(7.55, .7), sil(7.3, .7), sil(7.05, .6), sil(6.9, .6), near(.32, 6.74), near(.5, 7.4), near(.35, 7.2), near(.3, 6.95), near(0, 7.45), near(0, 8.05), near(.35, 8.05), near(.12, 7.07), near(.12, 6.95), near(.09, 7.4), near(.3, 7.85), near(.45, 7.8)]
cp = list(dict.fromkeys(cp)); Q = X[cp].copy(); md = np.abs(Q[:, 0]) < .02; Q[md, 0] = 0; nq = len(Q); A = np.r_[Q, Q[~md] * [-1, 1, 1]]; own = np.r_[np.arange(nq), np.arange(nq)[~md]]; sg = np.r_[np.ones(nq), -np.ones((~md).sum())]
def ker(a, b): d2 = ((a[:, None] - b[None]) ** 2).sum(2); return .3 * np.exp(-d2 / 2 / .09 ** 2) + .4 * np.exp(-d2 / 2 / .2 ** 2) + .3 * np.exp(-d2 / 2 / .5 ** 2)
Ki = np.linalg.inv(ker(A, A) + 2e-3 * np.eye(len(A))); Lc = np.linalg.cholesky(Ki); B = ker(X[al], A) @ Ki
def full(u): u = u.reshape(nq, 3).copy(); u[md, 0] = 0; f = u[own]; f[:, 0] *= sg; return f
AMP, NOISE = .1, .012
def res(p, out=None):
    f = full(p[:3 * nq]); Y3 = X[al] + B @ f; r = [(Lc.T @ (f / AMP / [1, 1, .9])).ravel() * .7071]
    for i, k in enumerate(ks):
        c = p[3 * nq + 7 * i:3 * nq + 7 * i + 7]; Y = proj(Y3, c); s = WP.get(k, 1) / (c[3] * 100 * NOISE)
        e = np.array([(Y[inv[LM[n]]] - q) * s * WT.get(n.rstrip('LR'), 1) for n, q in O[k].items()]); r.append(e.ravel()); H = Y[hi]; g_ = []; w = 14 * c[3] * 100 / 240
        for x, y, g in S.get(k, []): g_.append(((g * H[:, 0] - ((H[:, 1] - y) / w) ** 2 * 6).max() - g * x) * s * .5)
        r.append(np.array(g_) if g_ else np.zeros(0))
        if out is not None: out[k] = (e, c, np.array(g_) * 2 * NOISE)
    r.append(p[3 * nq:].reshape(-1, 7)[:, 1] * .5); return np.concatenate(r)
yaw = dict(side=1.1, car=-.1, club=-.2, gun=.1, gym=.0, pool=.0)
c0 = np.concatenate([[yaw[k], 0, dict(club=-.4, car=.2, gun=.1).get(k, 0), SZ_[k] / 140, np.mean([q[0] for q in O[k].values()]) / 100, np.mean([q[1] for q in O[k].values()]) / 100, .08] for k in ks])
lo = np.concatenate([[-1.5, -.7, -.8, .3, 0, 0, .02]] * len(ks)); up = np.concatenate([[1.5, .7, .8, 15, 40, 25, .22]] * len(ks)); z0 = np.zeros(3 * nq)
for k, v in LOY.items(): lo[7 * ks.index(k)] = v; c0[7 * ks.index(k)] = v + .1
c1 = []
for i, k in enumerate(ks):      # each camera on its own first, from several turns, so none settles on a wrong side
    P = X[[LM[n] for n in O[k]]]; q = np.array(list(O[k].values()), float); best = None
    for y in np.radians([-60, -40, -20, 0, 20, 40, 60, 75]):
        c = c0[7 * i:7 * i + 7].copy(); c[0] = max(y, lo[7 * i]); u = proj(P, c); c[3] *= np.ptp(q[:, 1]) / np.ptp(u[:, 1]); u = proj(P, c); c[4:6] += (q - u).mean(0) / 100
        g = least_squares(lambda c: np.r_[((proj(P, c) - q) / (c[3] * 100 * .03)).ravel(), c[1] * .3], np.clip(c, lo[7 * i:7 * i + 7] + 1e-6, up[:7] - 1e-6), bounds=(lo[7 * i:7 * i + 7], up[:7]), x_scale=[.2, .2, .2, 1, 1, 1, .1])
        if best is None or g.cost < best.cost: best = g
    c1.append(best.x)
c1 = np.concatenate(c1)
def rep(p):
    o = {}; res(p, o); t = []
    for k in ks: e = np.hypot(*o[k][0].T) * NOISE; t.append((e ** 2).mean() ** .5); print(k, 'error', round(t[-1], 4), 'turn/nod/tilt', np.degrees(o[k][1][:3]).round(), 'close', o[k][1][6].round(2), 'outline', o[k][2].round(2), 'worst', sorted(zip(e.round(3).tolist(), O[k]))[-3:])
    return np.mean(t)
a = rep(np.r_[z0, c1]); s = least_squares(res, np.r_[z0, c1], bounds=(np.r_[z0 - .4, lo], np.r_[z0 + .4, up]), loss='soft_l1', x_scale='jac', max_nfev=60); b = rep(s.x); print('error', a, '->', b)
f = full(s.x[:3 * nq]); print({n: f[cp.index(v)].round(3).tolist() for n, v in {**one, **two}.items()})
d = np.zeros_like(V0); h = V0[:, 1] > 6.25; d[h] = ker(V0[h], A) @ Ki @ f; d *= np.clip((V0[:, 1] - 6.25) / .35, 0, 1)[:, None]
w = np.exp(-((V0[:, 1] - 7.05) / .38) ** 4) * np.clip((V0[:, 2] - .15) / .5, 0, 1) * np.clip((np.abs(V0[:, 0]) - .22) / .25, 0, 1) * (np.abs(V0[:, 0]) < .9); d[:, 0] += .022 * w * np.sign(V0[:, 0])      # by eye, beside the pictures: a little fuller through the cheeks and jaw
for n in 'lr': d[eye[n]] = d[eye[n]].mean(0) - [0, -.014, .02]      # eyeballs move as a whole, a touch deeper than the lids
kk = np.abs(d).max(1) > 5e-4; np.savez_compressed('wt/figure3d/build/lucia_face.npz', i=np.where(kk)[0].astype('i4'), d=d[kk].astype('f4'))
np.savez('fitcam.npz', V=V0 + d, V0=V0, **{k: s.x[3 * nq + 7 * i:3 * nq + 7 * i + 7] for i, k in enumerate(ks)})

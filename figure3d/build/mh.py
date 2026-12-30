"""MakeHuman (CC0) readers: base mesh, shape targets, fitted clothes (.mhclo), rig weights and a relaxed pose."""
import gzip, json, glob, os, re
import numpy as np
ROOT = os.environ.get('FIG3D_ROOT', os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')))
D = ROOT + '/mpfb/src/mpfb/data'
A = ROOT + '/assets'

def obj(path):
    v, vt, f, ft, grp, g = [], [], [], [], [], ''
    for l in open(path, errors='ignore'):
        p = l.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': vt.append([float(x) for x in p[1:3]])
        elif p[0] == 'g': g = p[1] if len(p) > 1 else ''
        elif p[0] == 'f':
            a = [x.split('/') for x in p[1:]]
            i = [int(x[0]) - 1 for x in a]; t = [int(x[1]) - 1 if len(x) > 1 and x[1] else 0 for x in a]
            for k in range(1, len(i) - 1):
                f.append((i[0], i[k], i[k + 1])); ft.append((t[0], t[k], t[k + 1])); grp.append(g)
    return np.array(v, float), np.array(vt or [[0, 0]], float), np.array(f), np.array(ft), np.array(grp)

BV, BVT, BF, BFT, BG = obj(D + '/3dobjs/base.obj')
VG = json.load(open(D + '/mesh_metadata/basemesh_vertex_groups.json'))
_tc = {}
def target(name):
    """name relative to targets/, without .target.gz; missing file = zero (some corners are the base shape)"""
    if name not in _tc:
        d = np.zeros_like(BV); p = f'{D}/targets/{name}.target.gz'
        for l in gzip.open(p, 'rt'):
            q = l.split()
            if len(q) == 4 and q[0] != '#': d[int(q[0])] += [float(x) for x in q[1:]]
        _tc[name] = d
    return _tc[name]

def joint(V, n):
    r = VG['joint-' + n][0]; return V[r[0]:r[1] + 1].mean(0)

# ---- rig
_w = json.load(open(D + '/rigs/standard/weights.game_engine.json')); _w = _w.get('weights', _w)
_r = json.load(open(D + '/rigs/standard/rig.game_engine.json')); _r = _r.get('bones', _r)
BONES = [b for b in _r]
def _order():
    out = []
    def add(b):
        p = _r[b].get('parent')
        if p and p not in out: add(p)
        if b not in out: out.append(b)
    for b in BONES: add(b)
    return out
BONES = _order(); BI = {b: i for i, b in enumerate(BONES)}
W = np.zeros((len(BV), len(BONES)))
for b, l in _w.items():
    if b in BI:
        for i, w in l: W[int(i), BI[b]] = w
s = W.sum(1); W[s == 0, BI.get('Root', 0)] = 1; W /= W.sum(1, keepdims=True)

def bones(*n): return [BI[b] for b in BONES if any(b.startswith(x) for x in n)]
def head(V, b):
    h = _r[b]['head']
    if h.get('strategy') == 'CUBE': return joint(V, h['cube_name'].replace('joint-', ''))
    if 'vertex_indices' in h: return V[h['vertex_indices']].mean(0)
    if 'vertex_index' in h: return V[h['vertex_index']]
    x, y, z = h['default_position']; return np.array([x, z, -y]) * 10

def rot_to(a, b):
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def axis(ax, deg):
    ax = np.array(ax, float); ax /= np.linalg.norm(ax); t = np.radians(deg)
    K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K

def make_pose(V, spec):
    """spec: bone -> target world direction (towards child joint) or 3x3 world rotation. Returns world rotations."""
    R = {}
    for b in BONES:
        p = _r[b].get('parent'); Rp = R.get(p, np.eye(3)); R[b] = Rp
        if b in spec:
            s_ = spec[b]
            if isinstance(s_, tuple) and s_[0] == 'dir':
                d = head(V, s_[1]) - head(V, b); R[b] = rot_to(Rp @ d, np.array(s_[2], float)) @ Rp
            else: R[b] = s_ @ Rp
    return R

def pose_apply(V, R):
    """returns per-bone (R,t) for body V with fixed world rotations"""
    T = {}
    for b in BONES:
        p = _r[b].get('parent'); h = head(V, b)
        if p: Rp, tp = T[p]; hw = Rp @ h + tp
        else: hw = h
        T[b] = (R[b], hw - R[b] @ h)
    return np.array([T[b][0] for b in BONES]), np.array([T[b][1] for b in BONES])

def skin(X, WX, RT):
    R, t = RT
    return np.einsum('ij,jkl,il->ik', WX, R, X) + WX @ t

# ---- clothes
def folder(n):
    L = [d for d in glob.glob(f'{A}/**/{n}', recursive=True) if os.path.isdir(d)]
    return L[0]
class Clo:
    def __init__(s, name):
        s.name = name; s.dir = folder(name); f = glob.glob(s.dir + '/*.mhclo')[0]
        s.sc = [None] * 3; s.i = []; s.w = []; s.o = []; s.dele = set(); mode = ''; mat = ''
        for l in open(f, errors='ignore'):
            q = l.split()
            if not q or q[0][0] == '#': continue
            if q[0] in ('x_scale', 'y_scale', 'z_scale'): s.sc['xyz'.index(q[0][0])] = (int(q[1]), int(q[2]), float(q[3]))
            elif q[0] == 'obj_file': o = q[1]
            elif q[0] == 'material': mat = q[1]
            elif q[0] == 'verts': mode = 'v'
            elif q[0] == 'delete_verts': mode = 'd'
            elif q[0] == 'weights': mode = ''
            elif mode == 'v':
                try:
                    if len(q) == 1: s.i.append([int(q[0])] * 3); s.w.append([1, 0, 0]); s.o.append([0, 0, 0])
                    elif len(q) >= 9: s.i.append([int(x) for x in q[:3]]); s.w.append([float(x) for x in q[3:6]]); s.o.append([float(x) for x in q[6:9]])
                except ValueError: mode = ''
            elif mode == 'd':
                k = 0
                while k < len(q):
                    if k + 2 < len(q) and q[k + 1] == '-': s.dele |= set(range(int(q[k]), int(q[k + 2]) + 1)); k += 3
                    else:
                        if q[k].isdigit(): s.dele.add(int(q[k]))
                        k += 1
        s.i = np.array(s.i); s.w = np.array(s.w); s.o = np.array(s.o)
        s.V0, s.VT, s.F, s.FT, _ = obj(os.path.join(s.dir, o)); n = len(s.i)
        assert len(s.V0) == n, (name, len(s.V0), n)
        s.W = np.einsum('ij,ijk->ik', s.w, W[s.i]); s.W = np.clip(s.W, 0, None); s.W /= s.W.sum(1, keepdims=True)
        s.mat = {}
        mp = os.path.join(s.dir, mat)
        if mat and os.path.exists(mp):
            for l in open(mp, errors='ignore'):
                m = re.match(r'(\w+Texture)\s+(.+)', l.strip())
                if m: s.mat[m[1]] = os.path.join(os.path.dirname(mp), m[2].strip())
    def fit(s, V):
        k = np.ones(3)
        for a in range(3):
            if s.sc[a]: k[a] = abs(V[s.sc[a][0], a] - V[s.sc[a][1], a]) / s.sc[a][2]
        return np.einsum('ij,ijk->ik', s.w, V[s.i]) + s.o * k

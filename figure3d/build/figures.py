"""What each figure is made of. Only free sources: MakeHuman core (CC0) and its community clothes (CC0 or CC BY, credited)."""
import numpy as np
import hair
from PIL import Image
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def grey(keep=1.0, mid=205):
    """turn a clothes texture into a pale detail map, so any colour can be laid on it"""
    def f(im, M, X):
        a = np.asarray(im.convert('L')).astype(float); m = np.median(a[a > 8]) if (a > 8).any() else 128
        a = np.clip(mid + (a - m) * keep * mid / max(m, 40), 30, 255); return Image.fromarray(np.repeat(a[..., None], 3, 2).astype('uint8'))
    return f
def heather(im, M, X):
    r = np.random.default_rng(3); n = r.normal(0, 1, (1024, 1024)); n = (n + np.roll(n, 1, 0) + np.roll(n, 2, 0) + np.roll(n, 3, 0)) * 5
    return Image.fromarray(np.repeat(np.clip(212 + n, 0, 255)[..., None], 3, 2).astype('uint8'))
def dark_eye(im, M, X):     # deep brown iris, slightly warm white
    a = np.asarray(im.convert('RGBA')).astype(float) / 255; c = a[..., :3]; sat = (c.max(2) - c.min(2)) / (c.max(2) + 1e-6); k = sm(.22, .4, sat)[..., None]; l = c.mean(2, keepdims=True)
    a[..., :3] = c * np.array([.70, .665, .63]) * (1 - k) + np.clip(l * np.array([1.0, .58, .36]) * 1.05, 0, 1) * k
    im = Image.fromarray((a * 255).astype('uint8')); n = im.width; R = int(n * .165); g = np.hypot(*np.mgrid[-R:R, -R:R]) / R; mask = Image.fromarray((sm(1, .86, g) * 255).astype('uint8'))      # a slightly bigger iris, on both eyes
    for u, v in ((.7075, .295), (.29, .71)): c_ = (int(u * n), int(v * n)); q = int(R / 1.16); im.paste(im.crop((c_[0] - q, c_[1] - q, c_[0] + q, c_[1] + q)).resize((2 * R, 2 * R), Image.BICUBIC), (c_[0] - R, c_[1] - R), mask)
    return im
def tint(rgb, gain=1.0):
    def f(im, M, X):
        a = np.asarray(im.convert('RGBA')).astype(float); l = a[..., :3].mean(2, keepdims=True) / 255; a[..., :3] = np.clip(l * np.array(rgb) * 2.2 * gain, 0, 255); return Image.fromarray(a.astype('uint8'))
    return f

MOLES = [(.23, 7.24, .010), (-.34, 7.10, .010), (-.16, 6.72, .011)]
def paint_lucia(a, P, r):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); dark = np.array([.075, .07, .08])
    body = sm(.62, .5, P[..., 3]) * (ax < 1.9)
    brief = sm(0, .03, 1.02 - y) * sm(0, .03, y - (-.55 + 0.62 * np.clip(ax - .25, 0, 2))) * body * (y > -.9)
    bra = body * sm(0, .03, y - 2.95) * sm(0, .03, (4.35 + .0 * ax) - y - .55 * np.clip(.75 - ax, 0, 1)) * (z > -.2) + body * sm(0, .03, y - 3.05) * sm(0, .03, 3.5 - y) * (z <= -.2)
    strap = sm(0, .02, .045 - np.abs(ax - .98)) * (y > 3.3) * (y < 5.9) * (ax < 1.3)
    m = np.clip(brief + bra + strap, 0, 1)[..., None]; a = a * (1 - m) + dark * m
    # scalp: dark under the hair, with a soft uneven edge like fine baby hairs
    n = r.normal(0, 1, (256, 1024)); n = np.asarray(Image.fromarray(n.astype('f4')).resize(x.shape[::-1], Image.BILINEAR)); e = hair.above(P[..., :3]); hd = (y > 6.8) & (ax < .74)
    h = (sm(-.09, .10, e + .016 * n) * .93 * hd)[..., None]; a = a * (1 - h) + np.array([.055, .043, .038]) * h
    d = np.sqrt(((ax - .26) / .25) ** 2 + ((y - 7.60) / .115) ** 2); k = (sm(1.25, .55, d) * .34 * (z > .8))[..., None]; a = a * (1 - k) + a * np.array([.42, .34, .34]) * k     # darker lids and lashes line
    # lips: a muted mauve brown; cheeks: a little warmth; fine freckles and uneven skin over nose and cheeks
    lp = np.sqrt((ax / .285) ** 2 + (np.abs(y - 6.995) / (.105 - .05 * (ax / .285) ** 2)) ** 2); k = (sm(1.02, .80, lp) * (z > 1.1) * .42)[..., None]; g = a.mean(2, keepdims=True); a = a * (1 - k) + g * np.array([1.20, .86, .80]) * k
    k = (np.exp(-((ax - .46) / .17) ** 2 - ((y - 7.33) / .15) ** 2) * (z > .7) * .07)[..., None]; a = a * (1 - k * np.array([.35, 1, 1]))
    face = np.exp(-(ax / .5) ** 4 - ((y - 7.38) / .26) ** 4) * (z > .8); f = np.asarray(Image.fromarray(r.normal(0, 1, (900, 900)).astype('f4')).resize(x.shape[::-1], Image.BICUBIC)); b = np.asarray(Image.fromarray(r.normal(0, 1, (170, 170)).astype('f4')).resize(x.shape[::-1], Image.BICUBIC))
    a = a * (1 - (np.clip(f - 1.75, 0, 1) * .42 * face)[..., None] * np.array([.7, 1, 1.1])) * (1 + (b * .016 * (y > 6.4) * (z > .4))[..., None])
    # small moles: beside the nose, on the cheek, above the lip and on the chin
    for q in MOLES: d = np.sqrt((x - q[0]) ** 2 + (y - q[1]) ** 2); k = (sm(q[2] * 1.5, q[2] * .5, d) * .75 * (z > .9))[..., None]; a = a * (1 - k) + np.array([.17, .09, .06]) * k
    return a

THEM, TCUFF = 1.12, 3.55
def tee_line(x): return 5.66 - .30 * np.clip(x + .95, 0, 9)      # one shoulder bare: slants from her right neck to below her left shoulder
def tee_cut(X, B):
    x, y, z = X.T; ax = np.abs(x); lim = np.where(sleeve(ax, y) | ((ax > 1.5) & (y > 2.0) & (y < TCUFF)), y - TCUFF, y - THEM); neck = np.where(x > -1.05, tee_line(x) - y, 1.0); return np.minimum(lim, neck)
def tee_hold(X):    # sits on her right shoulder and the top of the left arm, hangs free elsewhere
    x, y = X[:, 0], X[:, 1]; return .015 + .22 * sm(4.8, 5.3, y) * (x < -.5) + .16 * sm(1.35, 1.7, x) * sm(3.9, 4.4, y)
def tee_tex(im, M, P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); r = np.random.default_rng(3); n = r.normal(0, 1, x.shape); n = (n + np.roll(n, 1, 0) + np.roll(n, 2, 0) + np.roll(n, 3, 0)) * 4; g = 210 + n
    return Image.fromarray(np.clip(np.stack([g] * 3, 2), 0, 255).astype('uint8'))
HEM, CUFF = 1.55, 1.0      # a cropped hoodie: heights of its hem and cuffs in the standing pose
ZIP = 3.75      # zipped up to here, open in a V above
def sleeve(ax, y): return ax > 1.62 - .10 * np.clip(y - 3, 0, 2) + .13 * np.clip(3 - y, 0, 2)
def vee(y): return .02 + .40 * np.clip(y - ZIP, 0, 9) ** .9
def hoodie_cut(X, B):
    x, y, z = X.T; ax = np.abs(x); arm = sleeve(ax, y); lim = np.where(arm, y - CUFF, y - HEM)
    neck = np.where((ax < 1.1) & (y > 5.2), np.hypot(x, (z - .05) * .95) - .60 + .25 * np.clip(y - 5.9, -1, 0) * (z > .2), 1.)
    front = np.where((z > .15) & (ax < 1.2) & (y > ZIP - .15), np.maximum(ax - vee(y), (ZIP - y) * .7), 1.)
    return np.minimum(np.minimum(lim, neck), np.minimum(front, 6.2 - y))
def hoodie_off(X):      # rest pose: a little room everywhere, more above the ribbed bands
    return np.full(len(X), .13)
def hoodie_hold(X):
    x, y = np.abs(X[:, 0]), X[:, 1]; f = ((X[:, 2] > .15) & (x < 1.2)) * sm(.35, .05, x - vee(y)) * (y > ZIP - .3); return .03 + .10 * f + .20 * sm(HEM + .35, HEM + .1, y) * (x < 1.6) + .22 * sm(CUFF + .35, CUFF + .1, y) * (x > 1.6) + .12 * sm(5.2, 5.6, y)
def hoodie_tex(im, M, P):
    """painted by place: ribbed bands, zip, pocket and sleeve seams. See-through = keeps its own colour whatever the cloth colour"""
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); r = np.random.default_rng(3); n = r.normal(0, 1, x.shape); n = (n + np.roll(n, 1, 0) + np.roll(n, 2, 0) + np.roll(n, 3, 0)) * 3.2; g = 208 + n; arm = sleeve(ax, y)
    ang = np.arctan2(x, z); aa = np.arctan2(z - .35, ax - 2.2); band = np.where(arm, sm(CUFF + .36, CUFF + .33, y), sm(HEM + .42, HEM + .39, y)); rib = np.where(arm, np.sin(aa * 34), np.sin(ang * 95)); g = g - band * (14 - 16 * rib)
    g = np.where((y == 0) & (z == 0), 208 + n, g)      # empty parts of the sheet are plain cloth, used by the hood
    line = lambda d, w=.018: np.exp(-(d / w) ** 2)
    seam = line(np.where(arm, y - CUFF - .36, y - HEM - .42)); pk = (z > .2) * (ax < 1.25) * (y < 3.0) * (y > HEM + .4); edge = 1.02 - .30 * np.clip(y - 1.95, 0, .8); seam = np.maximum(seam, pk * line(ax - edge) * (y < 2.85)); seam = np.maximum(seam, pk * line(y - 2.85) * (ax < edge)); g = g * (1 - .32 * np.clip(seam, 0, 1))
    d = ax - vee(y); zone = (z > .15) * (y < 5.9) * (ax < 1.2); tape = zone * sm(.11, .09, d); teeth = zone * np.where(y > ZIP, sm(.035, .02, d), sm(.022, .012, ax)); c = np.stack([g] * 3, 2); c = c * (1 - .25 * (tape - teeth))[..., None]
    cord = (z > .15) * (y < 5.45) * (y > 4.35) * sm(.05, .03, np.abs(ax - (.86 - .10 * np.clip(y - 4.35, 0, 2)))); teeth = teeth * .75; k = np.maximum(teeth, cord)[..., None]; c = c * (1 - k) + np.array([222, 222, 218]) * k; return Image.fromarray(np.clip(np.dstack([c, 255 - k[..., 0] * 190]), 0, 255).astype('uint8'))

WAIST, SHEM = 1.86, -1.05
def shorts_cut(X, B): return np.minimum(WAIST - X[:, 1], X[:, 1] - SHEM)
def shorts_off(X): return np.interp(X[:, 1], [-7, SHEM - .2, 0, 1.2, 1.5, 9], [.24, .24, .15, .08, .075, .075])      # rest and standing heights are close enough here
def shorts_hold(X): return .10 + .3 * sm(1.1, 1.45, X[:, 1])
def shorts_tex(im, M, P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); r = np.random.default_rng(4); n = r.normal(0, 1, x.shape); n = (n + np.roll(n, 1, 0) + np.roll(n, 1, 1)) * 5
    big = np.asarray(Image.fromarray(r.normal(0, 1, (40, 40)).astype('f4')).resize(x.shape[::-1], Image.BICUBIC)); ang = np.arctan2(ax, z); front = z > .1
    g = 200 + n + big * 5 + 22 * np.exp(-((ax - .72) / .38) ** 2 - ((y + .15) / .75) ** 2) + 12 * np.exp(-((y - SHEM) / .12) ** 2); line = lambda d, w=.012: np.exp(-(d / w) ** 2)
    B0, B1 = 1.46, 1.74
    pocket = 1.27 - .42 * np.clip((ax - .55) / .65, 0, 1) ** 1.8; pk = front * (ax > .55) * (ax < 1.35)
    fly = front * (y < 1.39) * (y > .05); jj = .20 * np.sqrt(np.clip((y - .05) / .28, 0, 1))
    seam = np.maximum.reduce([line(y - 1.39), pk * line(y - pocket), fly * line(x), line(ang - 1.62, .010) * (y < 1.39), (z < -.1) * line(y - .84 - .12 * ax) * 1., (z < 0) * line(x) * (y < 1.39), (z < -.1) * (ax > .32) * (ax < .98) * (y < .52) * (y > -.25) * np.maximum(line(ax - .34), line(ax - .96)), (z < -.1) * (ax > .32) * (ax < .98) * np.maximum(line(y - .52), line(y + .22 - .12 * np.abs(ax - .65)))]); g = g * (1 - .30 * seam)
    sew = np.maximum.reduce([line(y - 1.35, .008), pk * line(y - pocket + .04, .008), pk * line(y - pocket + .08, .008), fly * line(x - jj, .009), fly * line(x - jj + .035, .009), line(ang - 1.655, .008) * (y < 1.39), line(y - SHEM - .11, .009)]) * (.55 + .45 * np.sign(np.sin((x + y + z) * 170)))
    c = np.stack([g] * 3, 2); k = np.clip(sew, 0, 1)[..., None] * .75; c = c * (1 - k) + np.array([214, 212, 200]) * k
    belt = sm(B0 - .012, B0 + .012, y) * sm(B1 + .012, B1 - .012, y); loops = belt * np.maximum.reduce([sm(.05, .035, np.abs(ax - q)) * (front if f else ~front) for q, f in ((.52, 1), (1.02, 0), (.0, 0))]); belt = belt * (1 - loops)
    c = c * (1 - belt[..., None]) + (38 + n[..., None] * .8 + 14 * line(y - B0 - .03, .01)[..., None] + 14 * line(y - B1 + .03, .01)[..., None]) * belt[..., None]
    by = np.abs(y - (B0 + B1) / 2); bx = np.abs(x + .02); buck = front * ((np.maximum(bx / .23, by / .18) < 1) & ~(np.maximum(bx / .165, by / .115) < 1)) + front * (bx < .16) * (np.abs(y - (B0 + B1) / 2) < .014) * (x < .02); buck = np.clip(buck, 0, 1.)[..., None]; c = c * (1 - buck) + np.array([168, 166, 160]) * buck
    a = 255 - 190 * np.maximum(np.maximum(belt, buck[..., 0]), k[..., 0] * .8); return Image.fromarray(np.clip(np.dstack([c, a]), 0, 255).astype('uint8'))
def flop_tex(im, M, X):
    a = np.full((128, 128), 205.); a[:32] = 215; a[60:75] = 165; r = np.random.default_rng(1); a += r.normal(0, 5, a.shape); return Image.fromarray(np.clip(np.stack([a] * 3, 2), 0, 255).astype('uint8'))

def curl():     # relaxed hands: each finger bends a little more than the one before
    from mh import axis; o = {}
    for side, d in (('l', -1), ('r', 1)):
        for f, k in (('index', 9), ('middle', 13), ('ring', 16), ('pinky', 18)):
            for j, m in (('01', 1.0), ('02', 1.7), ('03', 1.2)): o[f'{f}_{j}_{side}'] = axis((0, 0, 1), d * k * m)
        o[f'thumb_02_{side}'] = axis((1, 0, 0), 10); o[f'thumb_03_{side}'] = axis((1, 0, 0), 14)
    return o

CC0 = 'MakeHuman (CC0)'
FIG = {'lucia': dict(sex='female',
    ethnic={'macrodetails/caucasian': 0}, macro={}, breast={}, detail={}, pose={}, extras={}, garments=[], parts=[])}
FIG['lucia'].update(
    ethnic={'caucasian': .54, 'african': .26, 'asian': .20},
    macro={'proportions:idealproportions': .75, 'height:maxheight': .12},
    breast={'averagecup-maxfirmness': .5},
    musclemax=.6, detail={'stomach/stomach-tone-decr': .35, 'torso/measure-waist-circ-decr': .55, 'arms/measure-upperarm-circ-decr': .35, 'torso/measure-shoulder-dist-decr': .45, 'torso/measure-hips-circ-incr': .3, 'neck/neck-scale-horiz-decr': .5,
        # face: broad jaw and rounded chin, wide nose with a round tip, full wide lips, low straight brows, high cheekbones
        'head/head-oval': .3, 'chin/chin-width-incr': .55, 'chin/chin-height-decr': .2, 'chin/chin-jaw-drop-decr': .15,
        'mouth/mouth-lowerlip-volume-incr': .3, 'mouth/mouth-upperlip-volume-incr': .4, 'mouth/mouth-upperlip-height-incr': .25, 'mouth/mouth-scale-horiz-incr': .05, 'mouth/mouth-cupidsbow-incr': .2,
        'nose/nose-width2-incr': .15, 'nose/nose-point-width-decr': .15, 'nose/nose-point-up': .25, 'nose/nose-scale-vert-decr': .2, 'nose/nose-scale-depth-decr': .2,
        'forehead/forehead-temple-decr': .1, 'eyebrows/eyebrows-trans-up': .08, 'eyebrows/eyebrows-angle-up': .5, 'forehead/forehead-scale-vert-decr': .2,
        **{f'cheek/{s}-cheek-bones-incr': .7 for s in 'lr'}, **{f'cheek/{s}-cheek-volume-incr': .05 for s in 'lr'}, **{f'eyes/{s}-eye-corner2-up': .15 for s in 'lr'}, **{f'eyes/{s}-eye-height2-decr': .6 for s in 'lr'}, **{f'eyes/{s}-eye-scale-incr': .1 for s in 'lr'}, **{f'eyes/{s}-eye-eyefold-down': .4 for s in 'lr'}, **{f'eyes/{s}-eye-height1-decr': .35 for s in 'lr'}, **{f'eyes/{s}-eye-height3-decr': .35 for s in 'lr'}},
    warp='lucia_face.npz',
    pose={'upperarm_l': ('dir', 'lowerarm_l', (.21, -1, -.05)), 'lowerarm_l': ('dir', 'hand_l', (.10, -1, .26)), 'upperarm_r': ('dir', 'lowerarm_r', (-.21, -1, -.05)), 'lowerarm_r': ('dir', 'hand_r', (-.07, -1, .36)),
          'thigh_l': ('dir', 'calf_l', (.03, -1, .035)), 'calf_l': ('dir', 'foot_l', (.05, -1, -.07)), 'thigh_r': ('dir', 'calf_r', (-.07, -1, .11)), 'calf_r': ('dir', 'foot_r', (-.06, -1, -.10)), 'foot_l': __import__('mh').axis((0, 1, 0), 8), 'foot_r': __import__('mh').axis((0, 1, 0), -16), **curl()},
    skin='young_caucasian_female2', tone=(136, 101, 79), paint=paint_lucia,
    extras={'definition': [('stomach/stomach-tone-incr', 1.0)], 'bust': [('torso/measure-bust-circ-incr', .6), ('breast/breast-volume-vert-up', .2)],
            'waist': [('torso/measure-waist-circ-incr', .8), ('stomach/stomach-pregnant-incr', .12)], 'hips': [('torso/measure-hips-circ-incr', .55), ('buttocks/buttocks-volume-incr', .3)]},
    defsharp=1.3, defaults={'weight': .5, 'fitness': 1.0, 'definition': 0, 'bust': 0, 'waist': 0, 'hips': 0},
    parts=[dict(id='eyes', src='high-poly', kind='eye', tex=__import__('mh').A + '/makehuman_system_assets_cc0/eyes/materials/brown_eye.png', credit=CC0, texfn=dark_eye), dict(id='brows', src='eyebrow001', kind='hair', credit=CC0, size=512), dict(id='lashes', src='eyelashes01', kind='hair', credit=CC0, size=512),
           dict(id='hair', gen=dict(back=.55, lift=.05), kind='hair', credit='our own', texfn=lambda im, M, X: hair.strands((31, 25, 22)))],
    garments=[
      dict(id='shorts', name='Pre-loved denim shorts', slot='Bottoms', kind='cloth', fabric='denim', split=1, cut=shorts_cut, cover=.45, rim=.14, credit='our own', texfn=shorts_tex, size=1536, hem=.05, legs=True, nohit=True,
           shell=dict(bones=__import__('mh').bones('spine', 'pelvis', 'thigh'), off=shorts_off, smooth=16), sim=dict(size=1.0, hold=shorts_hold, gap=.06, steps=45, grav=.004, bend=.5),
           colours=[['Light bleach wash', '#83a3b1'], ['Raw indigo', '#4a5163'], ['Flat grey', '#676361'], ['Black', '#333336']]),
      dict(id='flops', name='Skinny flip-flops', slot='Shoes', flop=1, kind='cloth', fabric='rubber', credit='our own', texfn=flop_tex, size=128, colours=[['Black', '#585757'], ['Light yellow', '#e7e7b6'], ['Hot pink', '#f46f92'], ['Red', '#a02a2c']]),
      dict(id='tee', name='Off-shoulder tee', slot='Tops', kind='cloth', fabric='jersey', split=1, cut=tee_cut, cover=.45, credit='our own', texfn=tee_tex, hem=.04, nohit=True,
           shell=dict(bones=__import__('mh').bones('spine', 'clavicle', 'upperarm', 'neck', 'pelvis', 'thigh'), off=lambda X: np.full(len(X), .10), smooth=45),
           sim=dict(size=1.05, hold=tee_hold, gap=.06, steps=80, grav=.010, bend=.3), colours=[['Purple grey', '#5a5668'], ['White', '#e8e5e0'], ['Black', '#2a2a2d'], ['Sun-bleached orange', '#de603f']]),
      dict(id='jacket', name='Zipped hoodie', slot='Jackets', kind='cloth', fabric='jersey', split=1, cut=hoodie_cut, cover=.6, credit='our own', texfn=hoodie_tex, hem=.06, hood='auto',
           under={'tee': lambda X: (np.abs(X[:, 0]) > 1.42) & (X[:, 1] > 2.6)}, shell=dict(bones=__import__('mh').bones('spine', 'clavicle', 'upperarm', 'lowerarm', 'neck', 'pelvis', 'hand'), off=hoodie_off, smooth=14),
           sim=dict(size=1.03, hold=hoodie_hold, gap=.09, steps=60, grav=.008, bend=.3), colours=[['Blue', '#3d4759'], ['Muted brown', '#8d7e63'], ['Lilac', '#e6e0ee'], ['Black', '#3d3d3d']])])

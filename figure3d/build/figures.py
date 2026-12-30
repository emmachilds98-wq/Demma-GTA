"""What each figure is made of. Only free sources: MakeHuman core (CC0) and its community clothes (CC0 or CC BY, credited)."""
import numpy as np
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
def tint(rgb, gain=1.0):
    def f(im, M, X):
        a = np.asarray(im.convert('RGBA')).astype(float); l = a[..., :3].mean(2, keepdims=True) / 255; a[..., :3] = np.clip(l * np.array(rgb) * 2.2 * gain, 0, 255); return Image.fromarray(a.astype('uint8'))
    return f

def paint_lucia(a, P, r):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); dark = np.array([.075, .07, .08])
    body = sm(.62, .5, P[..., 3]) * (ax < 1.9)
    brief = sm(0, .03, 1.02 - y) * sm(0, .03, y - (-.55 + 0.62 * np.clip(ax - .25, 0, 2))) * body * (y > -.9)
    bra = body * sm(0, .03, y - 2.95) * sm(0, .03, (4.35 + .0 * ax) - y - .55 * np.clip(.75 - ax, 0, 1)) * (z > -.2) + body * sm(0, .03, y - 3.05) * sm(0, .03, 3.5 - y) * (z <= -.2)
    strap = sm(0, .02, .07 - np.abs(ax - .98)) * (y > 3.3) * (y < 5.9) * (ax < 1.3)
    m = np.clip(brief + bra + strap, 0, 1)[..., None]; return a * (1 - m) + dark * m

def lucia_tee(X, B):   # one shoulder bare: a slanted neckline from her right neck to below her left shoulder
    x, y = X[:, 0], X[:, 1]; line = 5.62 - .31 * np.clip(x + 1.0, 0, 9)
    return np.where(x > -1.0, line - y, 1.0)
def tee_hold(X):    # sits on her right shoulder and the top of the left arm, hangs free elsewhere
    x, y = X[:, 0], X[:, 1]; return .02 + .25 * sm(4.7, 5.2, y) * (x < -.5) + .16 * sm(1.35, 1.7, x) * sm(3.9, 4.4, y)
def jacket_open(X, B):  # opens the front of the zip jacket
    x, y, z = X.T; return np.minimum(np.where(z > .3, np.abs(x) - (.22 + .07 * np.clip(5.6 - y, 0, 9)), 1.0), np.minimum(6.0 - y, np.where(y > 5.2, .33 - __import__('scipy.spatial').spatial.cKDTree(B).query(X)[0], 1.0)))

CC0 = 'MakeHuman (CC0)'
FIG = {'lucia': dict(sex='female',
    ethnic={'macrodetails/caucasian': 0}, macro={}, breast={}, detail={}, pose={}, extras={}, garments=[], parts=[])}
FIG['lucia'].update(
    ethnic={'caucasian': .62, 'african': .16, 'asian': .22},
    macro={'proportions:idealproportions': .75, 'height:maxheight': .12},
    breast={'averagecup-maxfirmness': .5},
    musclemax=.6, detail={'stomach/stomach-tone-decr': .35, 'torso/measure-waist-circ-decr': .55, 'arms/measure-upperarm-circ-decr': .35, 'torso/measure-shoulder-dist-decr': .45, 'torso/measure-hips-circ-incr': .3, 'neck/neck-scale-horiz-decr': .6, 'head/head-square': .25, 'mouth/mouth-lowerlip-volume-incr': .35, 'mouth/mouth-upperlip-volume-incr': .45, 'mouth/mouth-scale-horiz-incr': .25, 'nose/nose-width2-incr': .25, 'nose/nose-flaring-incr': .2, 'cheek/l-cheek-bones-incr': .4, 'cheek/r-cheek-bones-incr': .4, 'eyes/l-eye-corner2-up': .3, 'eyes/r-eye-corner2-up': .3, 'chin/chin-width-incr': .15},
    pose={'upperarm_l': ('dir', 'lowerarm_l', (.21, -1, -.05)), 'lowerarm_l': ('dir', 'hand_l', (.10, -1, .26)), 'upperarm_r': ('dir', 'lowerarm_r', (-.21, -1, -.05)), 'lowerarm_r': ('dir', 'hand_r', (-.10, -1, .26)),
          'thigh_l': ('dir', 'calf_l', (.03, -1, .035)), 'calf_l': ('dir', 'foot_l', (.05, -1, -.07)), 'thigh_r': ('dir', 'calf_r', (-.03, -1, .035)), 'calf_r': ('dir', 'foot_r', (-.05, -1, -.07))},
    skin='young_caucasian_female2', tone=(184, 141, 116), paint=paint_lucia,
    extras={'definition': [('stomach/stomach-tone-incr', 1.0)], 'bust': [('torso/measure-bust-circ-incr', .6), ('breast/breast-volume-vert-up', .2)],
            'waist': [('torso/measure-waist-circ-incr', .8), ('stomach/stomach-pregnant-incr', .12)], 'hips': [('torso/measure-hips-circ-incr', .8), ('buttocks/buttocks-volume-incr', .5)]},
    defsharp=1.3, defaults={'weight': .5, 'fitness': 1.0, 'definition': 0, 'bust': 0, 'waist': 0, 'hips': 0},
    parts=[dict(id='eyes', src='high-poly', kind='eye', tex=__import__('mh').A + '/makehuman_system_assets_cc0/eyes/materials/brown_eye.png', credit=CC0), dict(id='brows', src='eyebrow008', kind='hair', credit=CC0, size=512), dict(id='lashes', src='eyelashes01', kind='hair', credit=CC0, size=512),
           dict(id='hair', src='ponytail01', kind='hair', credit=CC0, texfn=tint((52, 38, 31)))],
    garments=[
      dict(id='shorts', name='Denim shorts', slot='Bottoms', src='punkduck_female_short_jeans', kind='cloth', fabric='denim', split=1, cover=.4, rim=.12, credit='punkduck (CC BY)', grow=.03, texfn=grey(1.0, 200),
           sim=dict(hold=.2, gap=.1, steps=40, grav=0), colours=[['Light blue', '#8fb0cc'], ['Mid blue', '#4f7299'], ['Black', '#2b2b30'], ['White', '#e9e6df']]),
      dict(id='flops', name='Flip-flops', slot='Shoes', src='elvs_male_flip_flop_sandals1', kind='cloth', fabric='rubber', credit='Elvaerwyn (CC BY)', texfn=grey(.7, 190), colours=[['Black', '#3a3735'], ['Pink', '#e77fa8'], ['Tan', '#b08a63']]),
      dict(id='tee', name='Off-shoulder tee', slot='Tops', src='joepal_crude_t-shirt_female', kind='cloth', fabric='jersey', split=1, cut=lucia_tee, solo=.1, cover=.45, grow=.12, credit='Joel Palmius (CC0)', texfn=heather, nrm=0,
           sim=dict(size=1.04, hold=tee_hold, gap=.06, steps=90, grav=.008, bend=.10), colours=[['Purple grey', '#5a5668'], ['White', '#e8e5e0'], ['Black', '#2a2a2d'], ['Coral', '#d9705f']]),
      dict(id='jacket', name='Track jacket', slot='Jackets', src='elvs_hooded_sweat_jacket1', kind='cloth', fabric='jersey', cut=jacket_open, solo=.12, cover=.75, credit='Elvaerwyn (CC BY)', texfn=heather, nrm=0,
           sim=dict(size=1.02, hold=.12, gap=.09, steps=60, grav=.01, bend=.3), colours=[['Navy', '#2b3655'], ['Grey', '#8b8b8e'], ['Pink', '#d98aa6'], ['Black', '#26262a']])])

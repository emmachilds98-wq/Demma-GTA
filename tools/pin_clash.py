#!/usr/bin/env python3
"""Map clash audit (13 Dec 2026): pins on water, stacked pins across layers, same name far apart.
Usage: node tools/dump_pins.js /tmp/ours.json && python3 tools/pin_clash.py /tmp/ours.json
Needs numpy, scipy, Pillow. Land mask = blue pixels of mt/4 tiles (z4: px = (x+16384)/2-3200, py = (16384-y)/2-3008)."""
import json, math, re, sys, collections
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
im = Image.new('RGB', (7*1024, 9*1024))
for x in range(7):
    for y in range(9): im.paste(Image.open(f'mt/4/{x}_{y}.jpg'), (x*1024, y*1024))
a = np.array(im).astype(int); water = (a[:, :, 2]-a[:, :, 0] > 70) & (a[:, :, 1] < 190); D = edt(water)*2
px = lambda x, y: (int((x+16384)/2-3200), int((16384-y)/2-3008))
o = json.load(open(sys.argv[1])); pts = []
for k, v in o.items():
    if k == 'GPL': pts += [(k, n, x, y) for n, x, y, t in v]
    else: pts += [(k, n, x, y) for x, y, n in v['pts']]
ok = re.compile(r'underwater|boat|ship|ocean|sea|dive|wreck|scuba|whale|shark|dock|pier|marina|island|floating|sunken|doubloon|fish|jet|dodo|bridge|lake|river|swamp|submerg|sandbar|yacht|crocodile|alligator|manatee|gull|bay|inlet|canal|cargo|beach|raft|container|ferry|jetty|barge|airboat|hydro|sparrow|crate|flamingo|meteor', re.I)
print('PINS IN WATER (>40 m from land, name does not say water):')
for k, n, x, y in pts:
    if k in ('db', 'kt', 'fi', 'ud', 'ub', 'uw'): continue
    p, q = px(x, y)
    if 0 <= p < a.shape[1] and 0 <= q < a.shape[0] and water[q, p] and D[q, p] > 40 and not ok.search(n or ''): print(f'  {k} {n} ({x},{y}) {int(D[q,p])} m from land')
print('STACKED across layers (<=1.5 m, different names):')
g = collections.defaultdict(list)
for i, p in enumerate(pts): g[(int(p[2]//4), int(p[3]//4))].append(i)
for (u, v), l in g.items():
    for i in l:
        for j in g.get((u, v), []):
            if j > i and pts[i][0] != pts[j][0] and math.hypot(pts[i][2]-pts[j][2], pts[i][3]-pts[j][3]) <= 1.5 and (pts[i][1] or '')[:6].lower() != (pts[j][1] or '')[:6].lower(): print('  ', pts[i], pts[j])
print('SAME NAME, DIFFERENT LAYER, > 60 m, names used at most 3 times:')
norm = lambda n: re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 ]+', ' ', re.sub(r'\((?:ch|chapter)\s*\d\)|\bch \d\b|·', '', (n or '').lower()))).strip()
nm = collections.defaultdict(list)
for p in pts:
    if len(norm(p[1])) > 4 and 'spot' not in norm(p[1]): nm[norm(p[1])].append(p)
for n, l in nm.items():
    if len(l) > 3: continue
    for i in range(len(l)):
        for j in range(i+1, len(l)):
            if l[i][0] != l[j][0] and math.hypot(l[i][2]-l[j][2], l[i][3]-l[j][3]) > 60: print('  ', l[i], l[j])

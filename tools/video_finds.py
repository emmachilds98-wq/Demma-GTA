#!/usr/bin/env python3
"""Which finds from videos does the guide not have yet? (docs/SOURCES.md "Finds shown in videos")

  python3 -I tools/video_finds.py index <llms-full.txt> [--since 2026-12-29] [--below 0.45]
      gta6map.city's published list (one written record per player video find).
      Prints the finds that match our data worst, weakest first. Read them by eye: a low
      score means "look", not "missing".
  python3 -I tools/video_finds.py videos <export.jsonl>
      Title, views and description of each YouTube / TikTok / Instagram result in a Firecrawl export.
  python3 -I tools/video_finds.py has "words|other words" [...]
      Show where our data mentions something.
"""
import glob, json, math, os, re, sys
from collections import Counter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = ('stills.js',)
STOP = set('the a an and or of to in on at by for from with is are it its you your this that then into up out off one two as be has have if not no near inside go get can them they he she his her their there where when after before under over next while more than find found gta 6 leonida player players map area'.split())

def ours():
    return {os.path.basename(f): open(f, errors='ignore').read() for f in sorted(glob.glob(ROOT + '/data/*.js')) if os.path.basename(f) not in SKIP}

def words(s):
    return [w for w in re.findall(r"[a-z0-9]{2,}", s.lower().replace("'", '').replace('\u2019', '')) if w not in STOP]

def records(txt):
    for b in re.split(r'\n### ', txt)[1:]:
        if '- ID: s-' not in b: continue
        g = lambda k: (re.search(r'^- ' + k + r': (.*)$', b, re.M) or [None, ''])[1]
        yield dict(t=b.split('\n')[0], id=g('ID'), mod=g('Lastmod'), type=g('Type'), status=g('Status'), where=g('Where'), what=g('What'), how=g('How'), n=len(re.findall(r'^- Source:', b, re.M)))

def index(path, since='', below=0.45):
    chunks = []
    for f, t in ours().items():
        chunks += [(f, set(words(t[i:i + 900]))) for i in range(0, len(t), 450)]
    df = Counter(w for _, c in chunks for w in c)
    idf = lambda w: math.log(len(chunks) / (df[w] + 0.5))
    post = {}
    for i, (_, c) in enumerate(chunks):
        for w in c: post.setdefault(w, []).append(i)
    out = []; n = 0
    for r in records(open(path, errors='ignore').read()):
        if r['mod'] < since: continue
        n += 1
        w = Counter(words(r['t'] * 1 + ' ' + r['t'] + ' ' + r['where'] + ' ' + r['what']))
        top = sorted(w, key=lambda x: -min(idf(x), 7) * (1 + .4 * (w[x] > 1)))[:14]
        tot = sum(min(idf(x), 7) for x in top) or 1
        sc = Counter()
        for x in top:
            if df[x] < 1500:
                for i in post.get(x, []): sc[i] += min(idf(x), 7)
        out.append(((sc.most_common(1)[0][1] / tot) if sc else 0, r))
    out.sort(key=lambda x: x[0])
    low = [o for o in out if o[0] < below]
    print(f'{n} finds read, {len(low)} below {below}')
    for s, r in low:
        print(f"{s:.2f} {r['id'][2:]} [{r['status']}, {r['n']} src] {r['t']} | {r['where'][:170]} | {r['what'][:330]}")

def videos(path, lim=700):
    seen = set()
    def walk(o):
        if isinstance(o, str) and o[:1] in '{[':
            try: walk(json.loads(o))
            except ValueError: pass
        elif isinstance(o, list):
            for x in o: walk(x)
        elif isinstance(o, dict):
            i = o.get('id') or o.get('aweme_id'); t = o.get('title') or ''
            c = o.get('caption') or o.get('description') or o.get('desc') or ''
            if i and isinstance(t, str) and isinstance(c, str) and len(t + c) > 12 and ('url' in o or 'desc' in o or 'shortcode' in o):
                if i not in seen:
                    seen.add(i); print('##', i, o.get('viewCountInt') or o.get('video_view_count') or '', t[:120], '|', re.sub(r'https?://\S+|#\w+', '', ' '.join(c.split()))[:lim])
                return
            for v in o.values(): walk(v)
    for l in open(path): walk(json.loads(l))

def has(pats, n=4):
    T = ours()
    for p in pats:
        print('##', p); c = 0
        for f, t in T.items():
            last = -999
            for m in re.finditer(p, t, re.I):
                if m.start() - last < 250: continue
                last = m.start(); c += 1
                print('  ', f, ':', t[max(0, m.start() - 70):m.end() + 130].replace('\n', ' '))
                if c >= n: break
            if c >= n: break

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 2: sys.exit(__doc__)
    o = {a[i][2:]: a[i + 1] for i in range(len(a) - 1) if a[i].startswith('--')}
    if a[0] == 'index': index(a[1], o.get('since', ''), float(o.get('below', 0.45)))
    elif a[0] == 'videos': videos(a[1])
    elif a[0] == 'has': has(a[1:])
    else: sys.exit(__doc__)

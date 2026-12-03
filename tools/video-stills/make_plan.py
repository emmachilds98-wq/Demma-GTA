#!/usr/bin/env python3
"""Turn a list of videos into frame times and a ready-to-run capture script.

Input: a JSON file like plan-input.example.json:
  {"videos": {
     "<videoId>": {"length": 573, "chapters": "0:10 0:40 1:46 4:38 5:09"},   # chapter starts from the description
     "<videoId>": {"length": 489, "every": 20},                              # no chapters: one frame every N seconds
     "<videoId>": {"length": 853, "ranges": "1:09-2:26 3:33-4:43", "every": 8} # only these stretches, every N seconds
  }}
Output: capture.js (paste into the browser) and plan.json (the times).

  python3 make_plan.py plan-input.json --db ccgta3 --out gta-cc-frames-3.json
Use a NEW --db and --out name for each batch, so old frames don't mix in.
"""
import argparse, json, os
ap = argparse.ArgumentParser(); ap.add_argument("input"); ap.add_argument("--db", required=True); ap.add_argument("--out", required=True)
a = ap.parse_args()
def secs(s):
    v = 0
    for x in s.split(":"): v = v * 60 + int(x)
    return v
plan = {}
for vid, c in json.load(open(a.input))["videos"].items():
    L = int(c["length"])
    if c.get("ranges"):
        pts = []
        for r in c["ranges"].split():
            s, e = (secs(x) for x in r.split("-"))
            pts += list(range(s + 3, min(e, L - 3), int(c.get("every", 8))))
        plan[vid] = sorted(set(pts))
    elif c.get("chapters"):
        st = [secs(x) for x in c["chapters"].split()] + [L - 8]
        pts = []
        for i in range(len(st) - 1):
            d = st[i + 1] - st[i]
            pts += [int(st[i] + d * f) for f in ((0.2, 0.5, 0.8) if d >= 60 else (0.25, 0.65))]
        plan[vid] = sorted({p for p in pts if p > 3})
    else:
        plan[vid] = list(range(15, L - 10, int(c.get("every", 20))))
here = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(here, "capture.template.js")).read()
open("capture.js", "w").write(tpl.replace("__PLAN__", json.dumps(plan)).replace("__DB__", a.db).replace("__OUT__", a.out))
json.dump(plan, open("plan.json", "w"))
print("%d frames from %d videos -> capture.js" % (sum(map(len, plan.values())), len(plan)))

#!/usr/bin/env python3
"""Private site only: turn data/map-bible-points.json (GTA 6 Bible map points, lat/lng) in the private pics repo
into layers.json for tools/private_pics.py. Fit (13 Dec 2026): x = lng - 17000.8, y = lat + 11498.8 (median 1.3 m on 126 of 127
Towable ATMs against our grid). One source, so every point is a dashed ring (quality "fanmap"). Usage: bible_layers.py <pics repo>"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
root = sys.argv[1]
src = json.load(open(os.path.join(root, "data", "map-bible-points.json"), encoding="utf-8"))["points"]
AX, AY = -17000.8, 11498.8
# category -> (layer key, name, kind, ch)
G = {"ATM": ("bATM", "All ATMs", "robbery"), "Vehicle Spawns": ("bVS", "Vehicle spawns", "vehicle"), "Vehicle Requests": ("bVR", "Randy's vehicle request areas", "vehicle"),
     "Convenience Store": ("bCS", "Convenience stores", "food"), "Gas Stations": ("bGS", "Gas stations", "hobby"), "Pawn Shop": ("bPW", "Pawn shops", "hobby"),
     "Jewelry Stores": ("bJW", "Jewellery stores", "hobby"), "Electronics": ("bEL", "Electronics stores", "hobby"), "Liquor Store": ("bLQ", "Liquor stores", "food"),
     "Ink Parlor": ("bIP", "Ink parlours", "hobby"), "Restricted Area": ("bRA", "Restricted areas", "encounter"), "Gyms": ("bGY", "Gyms", "hobby"),
     "Vehicle Rentals": ("bVH", "Vehicle rentals", "vehicle"), "Car Wash": ("bCW", "Car washes", "hobby"), "Golf Course": ("bGF", "Golf and mini golf", "hobby"),
     "Mini Golf": ("bGF", "Golf and mini golf", "hobby"), "safehouses": ("bSH", "Safehouses", "secret"), "Wyman's Cars": ("bWC", "Wyman's cars", "vehicle"),
     "Unique Outfits": ("bUO", "Unique outfits", "collectible"), "Style Magazines": ("bSM", "Style magazines", "collectible"), "Book Swaps": ("bBS", "Book swaps", "collectible"),
     "Unique Playlists": ("bPL", "Unique playlists", "collectible"), "Messages in a Bottle": ("bMB", "Messages in a bottle", "collectible")}
CH = {"Kenton": 1, "Shirley": 1, "Donnie": 1, "Cal": 1, "Jason & Lucia": 1, "Brian": 1}
L = {}
for p in src:
    c = p["category"]
    if c in CH:
        key, name, kind = "bCH", "Characters", "secret"
    elif c in G:
        key, name, kind = G[c]
    else:
        continue  # Towable ATMs and WAiNK are already ours
    l = L.setdefault(key, {"name": name, "kind": kind, "ch": 1, "items": [], "order": 0, "about": "From one map only (private site): every spot is a dashed area, not an exact pin.", "src": "GTA 6 Bible map (one source, private site only)", "pts": []})
    l["pts"].append([round(p["lng"] + AX), round(p["lat"] + AY), 40, p["name"], p.get("area", ""), "fanmap"])
# No duplicates (Emma, 13 Dec 2026): drop a Bible point that is already one of our pins. Place types: one of ours within 12 m whose name
# has a type word; named items: one of ours within 40 m with the same name. Run from the public repo so tools/dump_pins.js can read data/.
tmp = os.path.join(tempfile.mkdtemp(), "ours.json")
subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "dump_pins.js"), tmp], check=True, stdout=subprocess.DEVNULL, cwd=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
o = json.load(open(tmp)); ex = []; nn = []
for k, v in o.items():
    for p in (v if k == "GPL" else v["pts"]):
        ex.append((p[1], p[2]) if k == "GPL" else (p[0], p[1])); nn.append(re.sub(r"[^a-z0-9]", "", (p[0] if k == "GPL" else p[2]).lower()))
ex = np.array(ex, float)
KW = {"bATM": ["atm"], "bGS": ["gas", "xero", "fuel", "petrol", "ron"], "bCS": ["mart", "store", "247", "supermarket", "stopnshop", "snack", "market"], "bPW": ["pawn"], "bJW": ["jewel"], "bEL": ["electr"], "bLQ": ["liquor"], "bIP": ["tattoo", "ink"], "bGY": ["gym", "fitness"], "bCW": ["wash"], "bVH": ["rent"], "bSH": ["house", "safehouse"], "bGF": ["golf"], "bRA": ["restricted"]}
gone = {}
for k, l in list(L.items()):
    kept = []
    for p in l["pts"]:
        d = np.hypot(ex[:, 0] - p[0], ex[:, 1] - p[1]); n = re.sub(r"[^a-z0-9]", "", p[3].lower())
        if k in KW:
            dup = any(any(w in nn[i] for w in KW[k]) for i in np.where(d <= 12)[0])
        else:
            dup = any(nn[i] == n or (len(n) > 5 and (n in nn[i] or nn[i] in n)) for i in np.where(d <= 40)[0] if len(nn[i]) > 3)
        if not dup: kept.append(p)
    gone[k] = len(l["pts"]) - len(kept)
    if kept: l["pts"] = kept
    else: del L[k]
print("already ours, dropped:", gone)
json.dump(L, open(os.path.join(root, "layers.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print({k: len(v["pts"]) for k, v in L.items()})

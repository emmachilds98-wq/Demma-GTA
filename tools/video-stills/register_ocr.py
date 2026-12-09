# Add ocr_match.py proposals to stills.json.
#   python -I -X utf8 register_ocr.py <proposals.json> <videos.json> [--also KEY:ITEMID ...]
# videos.json = {videoId: {"title","author","url"}} (YouTube oEmbed). --also adds checked "low" frames, KEY = videoId@t.
import sys, os, json, re, datetime
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, "stills.json")
prop = json.load(open(sys.argv[1], encoding="utf8"))
meta = json.load(open(sys.argv[2], encoding="utf8"))
also = dict(x.split(":", 1) for x in sys.argv[3:] if x != "--also")
rows = list(prop["auto"])
for key, item in also.items():
    v, t = key.rsplit("@", 1)
    r = next(r for r in prop["low"] + prop["unmatched"] if r["video"] == v and r["t"] == int(t))
    rows.append({**r, "item": item})
d = json.load(open(P, encoding="utf8"))
have = {(s["item"], s["video"], s["t"]) for s in d["stills"]}


def caption(r):
    if r.get("brand"):
        col = r.get("colour", "")
        col = col if re.fullmatch(r"[A-Za-z &'/-]{3,40}", col) and "Subsc" not in col and "Support" not in col else ""
        return "%s%s, %s shop menu" % (r["name"], " in " + col if col else "", r["brand"])
    text = r.get("text") or []
    shop = re.sub(r"\s+[I|/]+$", "", text[0]).strip() if text else ""
    name = r.get("name") or next((x for x in text if x.isupper() and len(x) > 6), "")
    name = name if not name.isupper() else name.title()
    shop = shop.title().replace("'S", "'s")
    return "%s in the menu%s" % (name, " at " + shop if shop and shop.upper() != name.upper() else "")


n = 0
for r in rows:
    if (r["item"], r["video"], r["t"]) in have:
        continue
    if r["video"] not in d["videos"]:
        m = meta[r["video"]]
        d["videos"][r["video"]] = {"creator": m["author"], "channel": m["url"], "title": m["title"],
                                   "licence_checked": datetime.date.today().isoformat(), "licence": m.get("licence", "youtube")}
    row = {"item": r["item"], "video": r["video"], "t": r["t"], "caption": caption(r)}
    if r.get("who") in ("J", "L"):
        row["who"] = r["who"]  # whose menu/character the video shows (single-character videos only)
    d["stills"].append(row); n += 1
json.dump(d, open(P, "w", encoding="utf8"), indent=1, ensure_ascii=False)
print("added", n)

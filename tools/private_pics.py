#!/usr/bin/env python3
"""Private-site pictures (Emma, 11 Dec 2026): build the overlay that only the private Cloudflare copy gets.

The pictures (in-game images from other sites, wikis and videos, not licensed for public reuse) live in the PRIVATE
repo emmachilds98-wq/Demma-GTA-pics, never in this public repo or on GitHub Pages. That repo holds:
  pics.json   [{"key": "px-...", "items": ["<app item id>", ...], "cap": "caption", "src": "credit name", "file": "raw/...",
                "page": "where it was found (our record only, never shown)"}, ...]
  credits.json {"<credit name>": "one sentence for More -> Look -> Credits"}
  text.json   optional private text: {"more": {"<item id>": "extra card text"}, "tips": [["<Tips topic>", [[q, a], ...]]]}
  raw/        the pictures as found
  site/       made by this script: data/extra.js, op/f/<key>.webp (full, up to 1280 px wide), op/t/<key>.webp (400 px, only for pictures wider than 600 px that are an item's first picture; others use the full picture)
The deploy (pages.yml, private step) copies site/ over a hard-linked copy of the built site, so data/extra.js replaces
the empty public stub. Usage:  python3 tools/private_pics.py build <path to Demma-GTA-pics>
"""
import json, os, re, sys
from PIL import Image

FULL_W, THUMB_W = 1280, 400


def build(root):
    pics = json.load(open(os.path.join(root, "pics.json"), encoding="utf-8"))
    credits = json.load(open(os.path.join(root, "credits.json"), encoding="utf-8"))
    site = os.path.join(root, "site")
    f_dir, t_dir, d_dir = (os.path.join(site, *p) for p in (("op", "f"), ("op", "t"), ("data",)))
    for d in (f_dir, t_dir, d_dir):
        os.makedirs(d, exist_ok=True)
    seen, cap, src, add, made, thumbs = set(), {}, {}, {}, 0, []
    for p in pics:
        k = p["key"]
        if not re.fullmatch(r"px-[\w-]+", k) or k in seen:
            sys.exit("private_pics: bad or repeated key %r" % k)
        if p["src"] not in credits:
            sys.exit("private_pics: %s credits %r, which has no line in credits.json" % (k, p["src"]))
        seen.add(k)
        full, th = os.path.join(f_dir, k + ".webp"), os.path.join(t_dir, k + ".webp")
        raw = os.path.join(root, p["file"])
        if not (os.path.exists(full) and os.path.getmtime(full) >= os.path.getmtime(raw)):
            im = Image.open(raw)
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            if im.mode == "RGBA" and not k.startswith("px-du-"):  # item renders on transparent backgrounds: flatten onto the app's dark card colour (Dress up figures keep their see-through background)
                bg = Image.new("RGB", im.size, (26, 22, 38)); bg.paste(im, mask=im.split()[3]); im = bg
            w = min(FULL_W, im.width)
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(full, "WEBP", quality=80, method=6)
            if im.width > 600:  # small pictures (item renders) are their own thumbnail: Cloudflare Pages allows 20,000 files
                w = THUMB_W
                im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(th, "WEBP", quality=72, method=6)
            elif os.path.exists(th):
                os.remove(th)
            made += 1
        if os.path.exists(th):
            thumbs.append(k)
        cap[k], src[k] = p["cap"], p["src"]
        for i in p.get("items", []):
            add.setdefault(i, []).append(k)
    # Cloudflare Pages allows 20,000 files: keep a 400 px thumb only where a card shows it (the first picture of an item);
    # galleries and the lightbox fall back to the full picture (11 Dec 2026, site was at 19,465 files)
    first = {ks[0] for ks in add.values()}
    for k in [k for k in thumbs if k not in first]:
        os.remove(os.path.join(t_dir, k + ".webp"))
    thumbs = [k for k in thumbs if k in first]
    for k in sorted(first - set(thumbs)):  # a picture that has just become first: make its thumb from the full file
        im = Image.open(os.path.join(f_dir, k + ".webp"))
        if im.width > 600:
            im.resize((THUMB_W, round(im.height * THUMB_W / im.width)), Image.LANCZOS).save(os.path.join(t_dir, k + ".webp"), "WEBP", quality=72, method=6)
            thumbs.append(k)
    for d in (f_dir, t_dir):  # drop files whose entry was removed
        for f in os.listdir(d):
            if f[:-5] not in seen:
                os.remove(os.path.join(d, f))
    used = sorted({src[k] for k in src})
    walk = {}  # walkthrough step pictures (13 Dec 2026): key px-walk-<card>-<step> -> {card: {step: key}}
    for k in sorted(seen):
        m = re.match(r"px-walk-(.+)-(\d+)$", k)
        if m:
            walk.setdefault(m.group(1), {})[m.group(2)] = k
    data = {"cap": cap, "src": src, "add": [[i, ks] for i, ks in add.items()], "credits": [credits[c] for c in used], "th": thumbs, "walk": walk}
    # private text (Emma 11 Dec 2026): text.json {"more": {"<item id>": "extra card text"}, "tips": [["<Tips topic>", [[q, a], ...]], ...]}
    # holds info from sources we can't republish; priv=1 also hides source credits on the private site (video credits stay)
    tp = os.path.join(root, "text.json")
    if os.path.exists(tp):
        data.update(json.load(open(tp, encoding="utf-8")))
    lp = os.path.join(root, "layers.json")  # private map layers (tools/bible_layers.py), added to LAYERS after data/map.js
    if os.path.exists(lp):
        data["layers"] = json.load(open(lp, encoding="utf-8"))
    data["priv"] = 1
    fit = sorted(f for f in (os.listdir(os.path.join(root, "site", "fit")) if os.path.isdir(os.path.join(root, "site", "fit")) else []) if f.endswith(".json"))
    if fit:
        data["fit"] = fit[-1][:-5]  # version of the Studio figure layers in site/fit (tools/figure/)
    with open(os.path.join(d_dir, "extra.js"), "w", encoding="utf-8") as fh:
        fh.write("/* PRIVATE SITE ONLY: generated by tools/private_pics.py from the private pictures repo. Never commit to the public repo. */\n")
        fh.write("const EXTRA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
        fh.write('if (typeof LAYERS !== "undefined" && EXTRA.layers) Object.assign(LAYERS, EXTRA.layers);\n')
    size = sum(os.path.getsize(os.path.join(d, f)) for d in (f_dir, t_dir) for f in os.listdir(d))
    print("private pictures: %d (%d re-made), %d items, %d MB" % (len(seen), made, len(add), size >> 20))


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] != "build":
        sys.exit(__doc__)
    build(sys.argv[2])

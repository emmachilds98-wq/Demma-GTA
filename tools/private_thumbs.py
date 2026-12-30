#!/usr/bin/env python3
"""Private-site deploy step (30 Dec 2026), before bundle_thumbs.py: a small copy of every private picture that has none.

Usage: python3 tools/private_thumbs.py _cf      (needs Pillow)

About 5,350 private pictures (op/f/px-*.webp, mostly 1280 x 720) had no thumbnail, so small tiles loaded the full picture:
about 3.7 MB of phone memory each, 270 MB on a page of cards, which iPhones answer with a dark or reloading page.
This writes op/t/<key>.webp at most 400 px wide for each, then marks data/extra.js with EXTRA.tall = 1 (every private picture
has a small copy; js/pics.js PXT). They go into the thumbnail bundles, so they don't count towards Cloudflare's file limit.
"""
import io, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

site = sys.argv[1] if len(sys.argv) > 1 else "_cf"
full, small, extra = os.path.join(site, "op", "f"), os.path.join(site, "op", "t"), os.path.join(site, "data", "extra.js")
W = 400


def one(name):
    raw = open(os.path.join(full, name), "rb").read()
    try:
        im = Image.open(io.BytesIO(raw))
        if im.width > W:
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P", "PA") else "RGB")
            im = im.resize((W, max(1, round(im.height * W / im.width))), Image.LANCZOS)
            o = io.BytesIO()
            im.save(o, "WEBP", quality=74, method=3)
            raw = o.getvalue()
    except Exception as e:  # keep the full picture as its own small copy rather than leave a gap
        print("private_thumbs: %s kept as it is (%s)" % (name, e))
    p = os.path.join(small, name)
    if os.path.exists(p):
        os.remove(p)  # may be a hard link shared with _site
    open(p, "wb").write(raw)


if __name__ == "__main__":
    names = sorted(f for f in os.listdir(full) if f.startswith("px-") and f.endswith(".webp"))
    if not names:
        sys.exit(0)
    os.makedirs(small, exist_ok=True)
    todo = [f for f in names if not os.path.exists(os.path.join(small, f))]
    with ProcessPoolExecutor() as ex:
        list(ex.map(one, todo, chunksize=16))
    left = [f for f in names if not os.path.exists(os.path.join(small, f))]
    if left:
        sys.exit("private_thumbs: %d pictures still have no small copy" % len(left))
    s = open(extra, encoding="utf-8").read()
    os.remove(extra)
    open(extra, "w", encoding="utf-8").write(s + "\nEXTRA.tall = 1;\n")
    print("private thumbnails made: %d (of %d private pictures)" % (len(todo), len(names)))

# One command after a browser capture: merge receiver chunks -> frames -> OCR match -> register (score >= 0.92) -> build -> contact sheet of doubtful frames.
#   python -I -X utf8 tools/video-stills/pipeline.py --chunks <dir> --work <dir> --kinds clothes --meta meta.json [--who VID=L,...] [--shop VID:a-b=Brand ...]
# meta.json = {videoId: {"title","author","url"}} (author becomes the credit). No model steps. Afterwards: git add data/stills.js op tools/video-stills/stills.json index.html, commit, push, tools/check_live.py --dispatch --wait.
# check_accuracy / smoke need Playwright (not on Emma's PC): the Pages checks job runs them before deploying.
import argparse, base64, glob, json, os, subprocess, sys
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
ap = argparse.ArgumentParser()
ap.add_argument("--chunks", required=True); ap.add_argument("--work", required=True); ap.add_argument("--kinds", default="clothes")
ap.add_argument("--meta", required=True); ap.add_argument("--who", default=""); ap.add_argument("--pair", action="store_true"); ap.add_argument("--shop", action="append", default=[])
ap.add_argument("--drop-kinds", default="", help="item id prefixes to drop from auto, e.g. lkJk,lkLk")
a = ap.parse_args()
fr = os.path.join(a.work, "frames"); os.makedirs(fr, exist_ok=True)
n = 0
for f in sorted(glob.glob(os.path.join(a.chunks, "chunk-*.json"))):
    for k, v in json.load(open(f)).items():
        open(os.path.join(fr, k + ".jpg"), "wb").write(base64.b64decode(v.split(",", 1)[1])); n += 1
print("frames", n)
out = os.path.join(a.work, "out.json")
cmd = [sys.executable, "-I", "-X", "utf8", os.path.join(HERE, "ocr_match.py"), fr, out, "--kinds", a.kinds]
if a.who: cmd += ["--who", a.who]
if a.pair: cmd += ["--pair"]
for s in a.shop: cmd += ["--shop=" + s]
subprocess.run(cmd, check=True)
o = json.load(open(out, encoding="utf8"))
drops = [x for x in a.drop_kinds.split(",") if x]
o["auto"] = [x for x in o["auto"] if not any(x["item"][2:].startswith(d[2:]) and x["item"].startswith(d) for d in drops)]
json.dump(o, open(out, "w", encoding="utf8"))
if o["auto"]:
    subprocess.run([sys.executable, "-I", "-X", "utf8", os.path.join(HERE, "register_ocr.py"), out, a.meta], check=True)
    subprocess.run([sys.executable, "-I", "-X", "utf8", os.path.join(HERE, "build_stills.py"), "--frames", fr], check=True, cwd=ROOT)
# one contact sheet of up to 24 doubtful ("low") frames, to look at once or drop
low = o["low"][:24]
if low:
    sh = Image.new("RGB", (4 * 400, ((len(low) + 3) // 4) * 240), "black"); d = ImageDraw.Draw(sh)
    for i, x in enumerate(low):
        p = os.path.join(fr, "%s-%04d.jpg" % (x["video"], x["t"]))
        if os.path.exists(p): sh.paste(Image.open(p).resize((400, 225)), ((i % 4) * 400, (i // 4) * 240))
        d.text(((i % 4) * 400 + 4, (i // 4) * 240 + 226), "%s %s %.2f" % (x["t"], x["name"][:30], x["score"]), fill="yellow")
    sh.save(os.path.join(a.work, "doubtful.jpg"), quality=70); print("doubtful sheet", len(low))
print("auto", len(o["auto"]), "low", len(o["low"]), "unmatched", len(o["unmatched"]))

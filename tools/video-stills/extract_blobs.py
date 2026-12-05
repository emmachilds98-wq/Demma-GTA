# Pull the JPEG frames that capture.js stored as Blobs out of the built-in browser's IndexedDB blob folder.
# Run on Emma's PC:  python -I -X utf8 extract_blobs.py <plan.json> <out.json>
#   plan.json = {videoId: [t, ...]} in capture order (the same plan make_plan.py gave capture.js)
# Chromium names blob files by a rising hex number, so sorting them gives capture order.
# Do it before the desktop app restarts: a restart wipes this folder (batch 24 was lost that way).
import sys, os, json, base64, glob
root = os.path.expandvars(r"%LOCALAPPDATA%\Claude-Data")
dirs = glob.glob(root + r"\*\Partitions\launch-preview-cowork-shared\IndexedDB\https_www.youtube.com_0.indexeddb.blob")
plan = json.load(open(sys.argv[1]))
order = [v + "-%04d" % t for v, ts in plan.items() for t in ts]
match = None
for d in dirs:
    for db in os.listdir(d):
        files = []
        for sub, _, fs in os.walk(os.path.join(d, db)):
            for f in fs:
                p = os.path.join(sub, f)
                with open(p, "rb") as h:
                    if h.read(2) == b"\xff\xd8":
                        files.append((int(f, 16), p))
        files.sort()
        print(d, db, len(files))
        if len(files) == len(order):
            match = files
print("keys", len(order))
assert match, "no blob folder with that many frames (compare with localStorage ccorder_<DB> in the browser)"
out = {k: "data:image/jpeg;base64," + base64.b64encode(open(p, "rb").read()).decode() for k, (_, p) in zip(order, match)}
json.dump(out, open(sys.argv[2], "w"))
print("wrote", len(out))

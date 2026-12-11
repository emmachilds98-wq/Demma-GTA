# Pull files the built-in browser saved with pxPut() (IndexedDB 'pxdump') out of its blob folder.
# Usage: python -I -X utf8 px_extract.py <origin like https_gtafits.com_0> <out dir>
# Each saved blob starts "PXDUMP:<name>\n" (text, written as <name>.txt) or "PXFILE:<file name>\n" followed by the picture bytes.
import sys, os, glob
root = os.path.expandvars(r"%LOCALAPPDATA%\Claude-Data")
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
files = []
for d in glob.glob(root + r"\*\Partitions\*\IndexedDB\%s.indexeddb.blob" % sys.argv[1]):
    for sub, _, fs in os.walk(d):
        for f in fs:
            try: files.append((os.path.getmtime(os.path.join(sub, f)), int(f, 16), os.path.join(sub, f)))
            except ValueError: pass
files.sort()
n = 0
for _, _, p in files:
    b = open(p, "rb").read()
    if b.startswith(b"PXDUMP:"):
        name, _, body = b.partition(b"\n"); open(os.path.join(out, name[7:].decode() + ".txt"), "wb").write(body); n += 1
    elif b.startswith(b"PXFILE:"):
        name, _, body = b.partition(b"\n"); open(os.path.join(out, os.path.basename(name[7:].decode())), "wb").write(body); n += 1
print("blob files", len(files), "written", n)

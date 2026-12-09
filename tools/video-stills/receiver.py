# Local receiver so a batch saves itself with no Save prompt (works while Emma is away from the PC).
# Run:  python -I receiver.py <scratch>\gta-cc-frames-N.json   (listens on 127.0.0.1:8777)
# In capture.js, swap the final download (the `const blob=...a.click();` part) for a form POST:
#   const f=document.createElement('form'); f.method='POST'; f.action='http://127.0.0.1:8777/save';
#   f.enctype='text/plain'; const ta=document.createElement('textarea'); ta.name='d';
#   ta.value=JSON.stringify(all); f.appendChild(ta); document.body.appendChild(f); f.submit();
# The tab then lands on a "saved N bytes" page. fetch() and iframes to localhost are blocked from
# youtube.com in the built-in browser, and window.open replaces the tab, so a plain form POST is used.
# BIG BATCHES (more than ~300 frames / ~50 MB): one giant POST crashed the tab's renderer in batch 10
# (845 frames). The frames stay safe in IndexedDB, so send them in pieces instead: start the receiver
# with a FOLDER (`--chunks <scratch>\chunks`), then for each slice of ~100 keys open a light YouTube
# page (https://www.youtube.com/robots.txt keeps the same IndexedDB), read keys i..i+100 from the
# store and form-POST them. Each POST is saved as chunk-001.json, chunk-002.json ... ; merge them with
#   python -I -c "import json,glob;a={};[a.update(json.load(open(f))) for f in sorted(glob.glob('chunks/chunk-*.json'))];json.dump(a,open('gta-cc-frames-N.json','w'))"
import http.server, sys, os, itertools
CHUNKS = sys.argv[1] == "--chunks"
OUT = sys.argv[2] if CHUNKS else sys.argv[1]
if CHUNKS: os.makedirs(OUT, exist_ok=True)
CNT = itertools.count(1)
PAGE = rb"""<!doctype html><title>frames receiver</title><p id=s>ready</p>"""
class H(http.server.BaseHTTPRequestHandler):
    def cors(self):
        self.send_header("Access-Control-Allow-Origin", "https://www.youtube.com")
        self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
    def do_OPTIONS(self):
        self.send_response(204); self.cors(); self.end_headers()
    def do_GET(self):
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.end_headers(); self.wfile.write(PAGE)
    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0)); data = self.rfile.read(n)
        if data.startswith(b"d="):  # form POST with enctype text/plain
            data = data[2:].rstrip(b"\r\n")
        dest = os.path.join(OUT, "chunk-%03d.json" % next(CNT)) if CHUNKS else OUT
        tmp = dest + ".part"; open(tmp, "wb").write(data); os.replace(tmp, dest)
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.cors(); self.end_headers()
        self.wfile.write(b"<!doctype html><title>saved</title><p>saved %d bytes</p>" % n)
        print("saved", dest, n, flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1", int(os.environ.get("PORT", 8777))), H).serve_forever()

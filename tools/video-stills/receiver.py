# Local receiver so a batch saves itself with no Save prompt (works while Emma is away from the PC).
# Run:  python -I receiver.py <scratch>\gta-cc-frames-N.json   (listens on 127.0.0.1:8777)
# In capture.js, swap the final download (the `const blob=...a.click();` part) for a form POST:
#   const f=document.createElement('form'); f.method='POST'; f.action='http://127.0.0.1:8777/save';
#   f.enctype='text/plain'; const ta=document.createElement('textarea'); ta.name='d';
#   ta.value=JSON.stringify(all); f.appendChild(ta); document.body.appendChild(f); f.submit();
# The tab then lands on a "saved N bytes" page. fetch() and iframes to localhost are blocked from
# youtube.com in the built-in browser, and window.open replaces the tab, so a plain form POST is used.
import http.server, sys, os
OUT = sys.argv[1]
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
        tmp = OUT + ".part"; open(tmp, "wb").write(data); os.replace(tmp, OUT)
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.cors(); self.end_headers()
        self.wfile.write(b"<!doctype html><title>saved</title><p>saved %d bytes</p>" % n)
        print("saved", n, flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1", 8777), H).serve_forever()

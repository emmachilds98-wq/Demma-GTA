#!/usr/bin/env python3
"""The private copy of the guide on Cloudflare Pages (Emma, 11 Dec 2026: "yes" to making the app private, then
"I want to be able to share with a friend without knowing their email").

The gate is a share link, not a sign-in: functions/_middleware.js lets a browser in once it has opened
https://<site>/?key=<SITE_KEY> (a long-lived cookie), and shows a locked page otherwise.

Run by the deploy workflow (.github/workflows/pages.yml); standard library only. Needs the repo secrets
CLOUDFLARE_API_TOKEN (custom token, Account: Cloudflare Pages Edit) and SITE_KEY (any long phrase; the share
link's key). Changing SITE_KEY and going live cuts off every old link. Neither secret is ever printed: the
workflow logs are public.

  python3 tools/cloudflare.py account     prints the account id (for wrangler)
  python3 tools/cloudflare.py setup       makes sure the Pages project exists and holds SITE_KEY
  python3 tools/cloudflare.py verify SHA  after the deploy: the newest production deployment is SHA, a visitor
                                          without the key gets the locked page, and the key opens SHA's version

Exit 0 = fine, 1 = something needs a look (the message says what).
"""
import json, os, sys, urllib.error, urllib.request

API = "https://api.cloudflare.com/client/v4"
PROJECT = "demma-gta"


def call(method, path, body=None):
    token = os.environ.get("CLOUDFLARE_API_TOKEN", "")
    if not token:
        sys.exit("CLOUDFLARE_API_TOKEN is not set")
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        try:
            out = json.load(e)
        except Exception:
            out = {"success": False, "errors": [{"message": "HTTP %s" % e.code}]}
        out["status"] = e.code
        return out


def errs(r):
    return "; ".join("%s %s" % (x.get("code", ""), x.get("message", "")) for x in r.get("errors") or []) or "HTTP %s" % r.get("status")


def account():
    a = os.environ.get("CLOUDFLARE_ACCOUNT_ID")
    if a:
        return a
    r = call("GET", "/accounts?per_page=5")
    if not r.get("success") or not r.get("result"):
        v = call("GET", "/user/tokens/verify")
        sys.exit("this token can't list its Cloudflare account (success=%s, %d accounts; token check: %s). Add the repo secret "
                 "CLOUDFLARE_ACCOUNT_ID (the long id in the dashboard address after dash.cloudflare.com/)."
                 % (r.get("success"), len(r.get("result") or []), (v.get("result") or {}).get("status") or errs(v)))
    return r["result"][0]["id"]


def project(acct, create):
    r = call("GET", "/accounts/%s/pages/projects/%s" % (acct, PROJECT))
    if r.get("success"):
        return r["result"]
    if not create:
        sys.exit("Pages project %s not found: %s" % (PROJECT, errs(r)))
    r = call("POST", "/accounts/%s/pages/projects" % acct, {"name": PROJECT, "production_branch": "main"})
    if not r.get("success"):
        sys.exit("couldn't create the Pages project: " + errs(r))
    print("created the Pages project", PROJECT)
    return r["result"]


def site_key():
    k = os.environ.get("SITE_KEY", "").strip()
    if len(k) < 8:
        sys.exit("SITE_KEY is missing or shorter than 8 characters")
    return k


def setup():
    key = site_key()
    acct = account()
    project(acct, True)
    r = call("PATCH", "/accounts/%s/pages/projects/%s" % (acct, PROJECT), {"deployment_configs": {
        "production": {"env_vars": {"SITE_KEY": {"type": "secret_text", "value": key}}},
        "preview": {"env_vars": {"SITE_KEY": {"type": "secret_text", "value": key}}}}})
    if not r.get("success"):
        sys.exit("couldn't store SITE_KEY on the Pages project: " + errs(r))
    print("share key stored on the Pages project")
    sync_kv(acct)


KV_NAME = "demma-gta-sync"


def sync_kv(acct):
    """Cross-device sync (Emma 11 Dec 2026): a Workers KV namespace bound to the Pages project as SYNC (functions/api/sync.js).
    Never fatal: if the token lacks "Workers KV Storage: Edit", say so and the app shows sync as not switched on yet."""
    r = call("GET", "/accounts/%s/storage/kv/namespaces?per_page=100" % acct)
    if not r.get("success"):
        print("::warning::sync off: this Cloudflare token can't use Workers KV (%s). Add the permission Account > Workers KV Storage > Edit to the token." % errs(r))
        return
    ns = next((x["id"] for x in r["result"] if x.get("title") == KV_NAME), None)
    if not ns:
        c = call("POST", "/accounts/%s/storage/kv/namespaces" % acct, {"title": KV_NAME})
        if not c.get("success"):
            print("::warning::sync off: couldn't create the KV namespace (%s)" % errs(c))
            return
        ns = c["result"]["id"]
        print("created KV namespace", KV_NAME)
    b = {"kv_namespaces": {"SYNC": {"namespace_id": ns}}}
    r = call("PATCH", "/accounts/%s/pages/projects/%s" % (acct, PROJECT), {"deployment_configs": {"production": b, "preview": b}})
    print("sync store bound to the Pages project" if r.get("success") else "::warning::sync off: couldn't bind the KV namespace (%s)" % errs(r))


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def get(url, cookie=None):
    h = {"User-Agent": "demma-deploy-check"}
    if cookie:
        h["Cookie"] = cookie
    try:
        r = urllib.request.build_opener(NoRedirect).open(urllib.request.Request(url, headers=h), timeout=30)
        return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()


def verify(sha):
    import time, urllib.parse
    key = site_key()
    acct = account()
    host = project(acct, False)["subdomain"]
    r = call("GET", "/accounts/%s/pages/projects/%s/deployments?env=production&per_page=1" % (acct, PROJECT))
    if not r.get("success") or not r.get("result"):
        sys.exit("can't read deployments: " + errs(r))
    d = r["result"][0]
    got = ((d.get("deployment_trigger") or {}).get("metadata") or {}).get("commit_hash", "")
    stage = d.get("latest_stage") or {}
    print("newest production deployment:", got[:12], stage.get("name"), stage.get("status"))
    bad = []
    if got != sha:
        bad.append("newest deployment is %s, not %s" % (got[:12], sha[:12]))
    if stage.get("status") != "success":
        bad.append("deployment stage %s is %s" % (stage.get("name"), stage.get("status")))
    base = "https://%s/" % host
    for path in ("", "index.html", "data/missions.js", "version.json"):
        for i in range(5):  # a brand-new deployment can answer 52x for a few seconds
            c, _, body = get(base + path)
            if c < 500:
                break
            time.sleep(6)
        if c != 403 or b"This guide is private" not in body:
            bad.append("/%s without the key: HTTP %s, not the locked page" % (path, c))
    c, _, _ = get(base + "?key=wrong-" + "x" * 12)
    if c != 403:
        bad.append("a wrong key gave HTTP %s" % c)
    for i in range(6):  # the edge can take a moment to serve the new deployment
        c, h, _ = get(base + "?key=" + urllib.parse.quote(key))
        ck = (h.get("Set-Cookie") or "").split(";")[0]
        c2, _, body = get(base + "version.json?t=%d" % time.time(), ck) if ck else (0, None, b"")
        live = ""
        try:
            live = json.loads(body).get("v", "")
        except Exception:
            pass
        if c == 302 and live == sha:
            break
        time.sleep(10)
    print("with the key: HTTP %s, cookie %s, version.json %s" % (c, "set" if ck else "missing", live[:12] or c2))
    if c != 302 or not ck:
        bad.append("the share link didn't set the cookie (HTTP %s)" % c)
    elif live != sha:
        bad.append("with the key, version.json is %s, not %s" % (live[:12] or c2, sha[:12]))
    if ck:  # 14 Dec 2026: thumbnails come from bundles (tools/bundle_thumbs.py + functions/_middleware.js); prove one is served
        tn = sorted(os.listdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "op", "t")))[0]
        c3, h3, b3 = get(base + "op/t/" + tn, ck)
        print("thumbnail %s: HTTP %s, %s bytes" % (tn, c3, len(b3 or b"")))
        if c3 != 200 or not (h3.get("Content-Type") or "").startswith("image/"):
            bad.append("thumbnail op/t/%s gave HTTP %s" % (tn, c3))
        fb = os.path.join("_cf", "op", "fb")  # 30 Dec 2026: small full-size private pictures are bundled too
        if os.path.isdir(fb) and os.listdir(fb):
            buf = open(os.path.join(fb, sorted(os.listdir(fb))[0]), "rb").read()
            fn, (_, size) = sorted(json.loads(buf[4:4 + int.from_bytes(buf[:4], "little")]).items())[0]
            c4, _, b4 = get(base + "op/f/" + fn, ck)
            print("bundled full picture: HTTP %s, %s of %d bytes" % (c4, len(b4 or b""), size))
            if c4 != 200 or len(b4 or b"") != size:
                bad.append("a bundled full picture gave HTTP %s" % c4)
    if bad:
        sys.exit("; ".join(bad))
    print("private site is live at %s (share link = that address + ?key=<SITE_KEY>)" % base)


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "account":
        print(account())
    elif cmd == "setup":
        setup()
    elif cmd == "verify" and len(sys.argv) > 2:
        verify(sys.argv[2])
    else:
        sys.exit(__doc__)

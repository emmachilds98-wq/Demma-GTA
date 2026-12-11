#!/usr/bin/env python3
"""The private copy of the guide on Cloudflare Pages, behind Cloudflare Access (Emma, 11 Dec 2026: "yes" to
making the app private to her so more third-party pictures can be used with lower risk).

Run by the deploy workflow (.github/workflows/pages.yml); standard library only. Needs the repo secrets
CLOUDFLARE_API_TOKEN (a custom token with Account: Cloudflare Pages Edit and Account: Access: Apps and Policies
Edit) and ACCESS_EMAIL: the emails allowed in, separated by commas (Emma 11 Dec: friends and family may use it
too; Zero Trust Free allows 50 people). Every deploy makes the sign-in list match ACCESS_EMAIL exactly, so adding
or removing someone = edit that secret and go live. Neither secret is ever printed: the workflow logs are public.

  python3 tools/cloudflare.py account   prints the account id (for wrangler)
  python3 tools/cloudflare.py setup     makes sure the Pages project and the Access sign-in exist; exits 1 if
                                        the sign-in can't be confirmed, so the deploy step never runs without it
  python3 tools/cloudflare.py verify SHA  after the deploy: the newest production deployment is SHA, it
                                        succeeded, and the site sends a visitor without sign-in to Access

Exit 0 = fine, 1 = something needs a look (the message says what).
"""
import json, os, sys, urllib.error, urllib.request

API = "https://api.cloudflare.com/client/v4"
PROJECT = "demma-gta"
APP_NAME = "GTA VI guide (private)"
POLICY_NAME = "Friends and family"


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
        sys.exit("can't list Cloudflare accounts with this token: " + errs(r))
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


def domains_of(app):
    d = set(app.get("self_hosted_domains") or [])
    d.update(x.get("uri", "") for x in app.get("destinations") or [])
    if app.get("domain"):
        d.add(app["domain"])
    return d


def find_app(acct, host):
    r = call("GET", "/accounts/%s/access/apps?per_page=100" % acct)
    if not r.get("success"):
        sys.exit("can't read Access apps (is Zero Trust set up, and does the token have Access: Apps and Policies Edit?): " + errs(r))
    for a in r["result"] or []:
        if host in domains_of(a):
            return a
    return None


def setup():
    emails = sorted({e.strip().lower() for e in os.environ.get("ACCESS_EMAIL", "").replace(";", ",").replace("\n", ",").split(",") if "@" in e})
    if not emails:
        sys.exit("ACCESS_EMAIL is not set")
    include = [{"email": {"email": e}} for e in emails]
    acct = account()
    host = project(acct, True)["subdomain"]
    app = find_app(acct, host)
    if not app:
        r = call("POST", "/accounts/%s/access/policies" % acct, {"name": POLICY_NAME, "decision": "allow",
                 "include": include, "session_duration": "720h"})
        if not r.get("success"):
            sys.exit("couldn't create the Access policy: " + errs(r))
        pid = r["result"]["id"]
        r = call("POST", "/accounts/%s/access/apps" % acct, {
            "name": APP_NAME, "type": "self_hosted", "domain": host,
            "destinations": [{"type": "public", "uri": host}, {"type": "public", "uri": "*." + host}],
            "session_duration": "720h", "app_launcher_visible": False, "auto_redirect_to_identity": False,
            "policies": [{"id": pid, "precedence": 1}]})
        if not r.get("success"):
            sys.exit("couldn't create the Access app: " + errs(r))
        app = r["result"]
        print("created the Access sign-in for", host)
    # keep the allow-list in step with ACCESS_EMAIL
    pols = app.get("policies") or []
    for p in pols:
        if p.get("name") == POLICY_NAME and p.get("id"):
            have = sorted((i.get("email") or {}).get("email", "").lower() for i in p.get("include") or [])
            if have != emails:
                r = call("PUT", "/accounts/%s/access/policies/%s" % (acct, p["id"]), {"name": POLICY_NAME, "decision": "allow",
                         "include": include, "session_duration": "720h"})
                if not r.get("success"):
                    sys.exit("couldn't update the sign-in list: " + errs(r))
                p["include"] = include
            print("sign-in list: %d email(s)" % len(emails))
    # the app must have at least one allow policy, and none that lets everyone in
    if not pols:
        sys.exit("the Access app for %s has no policy: nobody could sign in" % host)
    for p in pols:
        for inc in p.get("include") or []:
            if "everyone" in inc and p.get("decision") in ("allow", "bypass"):
                sys.exit("an Access policy lets everyone in: fix it in Zero Trust → Access → Applications")
    if "*." + host not in domains_of(app):
        print("::warning::the Access app doesn't cover *.%s (one-off deployment links)" % host)
    print("Access sign-in in place for", host)


def gate(host):
    """True if a visitor without a sign-in is sent to Cloudflare Access."""
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    op = urllib.request.build_opener(NoRedirect)
    try:
        r = op.open(urllib.request.Request("https://%s/" % host, headers={"User-Agent": "demma-deploy-check"}), timeout=30)
        return False, "HTTP %s with no sign-in" % r.status
    except urllib.error.HTTPError as e:
        loc = e.headers.get("Location", "")
        return ("cloudflareaccess.com" in loc), "HTTP %s -> %s" % (e.code, loc.split("?")[0])


def verify(sha):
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
    for h in (host, d.get("url", "").replace("https://", "").strip("/")):
        if not h:
            continue
        ok, why = gate(h)
        print("sign-in gate on %s: %s" % (h, why))
        if not ok:
            bad.append("%s doesn't ask for a sign-in (%s)" % (h, why))
    if bad:
        sys.exit("; ".join(bad))
    print("private site is live at https://%s/" % host)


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

#!/usr/bin/env python3
"""Check that what is on GitHub `main` is what GitHub Pages is serving.

Written 4 Dec 2026, after batch 13 was pushed but its deploy never started
and nobody noticed. Run it after every push to `main` (the /go-live and
/stills-batch commands do).

What it does:
  1. Fetches origin and checks your HEAD is pushed (HEAD == origin/main).
  2. Finds the "Deploy to GitHub Pages" run for that commit. A push can take
     a little while to start one, so it waits up to about a minute.
     No run at all? With --dispatch it starts one (workflow_dispatch on main),
     otherwise it stops and says so.
  3. With --wait, waits for the run to finish and stops if it failed.
  4. Compares the live site with the commit: index.html plus every served
     file changed in the last N commits (--files-from, default 1). It retries
     for a few minutes, because Pages can lag a little after the run ends.

Needs git and the GitHub CLI (`gh`, signed in). Standard library only.

Windows (Emma's PC):
  %LOCALAPPDATA%\\Programs\\Python\\Python312\\python.exe -I -X utf8 tools\\check_live.py --dispatch --wait
Elsewhere:
  python3 tools/check_live.py --dispatch --wait

Exit codes: 0 live and matching; 2 not pushed; 3 no deploy run;
            4 deploy failed; 5 live site doesn't match.
"""
import re, argparse
import json
import subprocess
import sys
import time
import urllib.request

SITE = "https://emmachilds98-wq.github.io/Demma-GTA/"
WORKFLOW = "pages.yml"
# Repo paths that are not part of the app itself; changes there aren't checked live.
STAMPED = ("build.js",)  # rewritten by the deploy with the commit id; version.json is checked instead
NOT_SERVED = (".github/", ".claude/", "docs/", "tools/", "functions/", ".gitignore", "CLAUDE.md", "README.md")


def run(*cmd, check=True, raw=False):
    p = subprocess.run(cmd, capture_output=True)
    if check and p.returncode != 0:
        sys.exit(f"Command failed: {' '.join(cmd)}\n{p.stderr.decode(errors='replace').strip()}")
    return p.stdout if raw else p.stdout.decode("utf-8", errors="replace").strip()


def gh_json(*args, tries=6):
    """gh ... --json, retrying GitHub's passing server errors (502s on 4 Dec 2026)."""
    for i in range(tries):
        p = subprocess.run(["gh", *args], capture_output=True)
        if p.returncode == 0:
            return json.loads(p.stdout.decode("utf-8", errors="replace") or "null")
        err = p.stderr.decode(errors="replace").strip()
        if i == tries - 1:
            sys.exit(f"gh {' '.join(args)} kept failing:\n{err}")
        print(f"  (GitHub hiccup, retrying: {err.splitlines()[-1] if err else 'no message'})")
        time.sleep(10)


def runs_for(sha):
    return gh_json("run", "list", "--workflow", WORKFLOW, "--commit", sha, "--limit", "5",
                   "--json", "databaseId,status,conclusion,event,createdAt,url") or []


def fetch(path):
    url = f"{SITE}{path}?nc={int(time.time() * 1000)}"
    req = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "check-live"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--dispatch", action="store_true", help="start a deploy if the commit has none")
    ap.add_argument("--wait", action="store_true", help="wait for the deploy run to finish")
    ap.add_argument("--files-from", type=int, default=1, metavar="N",
                    help="also compare files changed in the last N commits (default 1)")
    ap.add_argument("--live-timeout", type=int, default=300, help="seconds to keep retrying the live check")
    a = ap.parse_args()

    # 1. Pushed?
    run("git", "fetch", "origin", "main", "--quiet")
    head = run("git", "rev-parse", "HEAD")
    remote = run("git", "rev-parse", "origin/main")
    subject = run("git", "log", "-1", "--format=%s", head)
    print(f"HEAD        {head[:7]}  {subject}")
    if head != remote:
        ahead = run("git", "rev-list", "--count", "origin/main..HEAD")
        behind = run("git", "rev-list", "--count", "HEAD..origin/main")
        print(f"origin/main {remote[:7]}  (you are {ahead} ahead, {behind} behind)")
        print("NOT PUSHED: push to main first (or pull if you're behind).")
        return 2
    print("Pushed: HEAD is origin/main.")

    # 2. Deploy run for this commit?
    found = []
    for _ in range(7):  # about a minute
        found = runs_for(head)
        if found:
            break
        time.sleep(10)
    if not found:
        if not a.dispatch:
            print("NO DEPLOY RUN for this commit. Re-run with --dispatch to start one.")
            return 3
        print("No deploy run for this commit: starting one (workflow_dispatch on main).")
        run("gh", "workflow", "run", WORKFLOW, "--ref", "main")
        for _ in range(12):
            time.sleep(5)
            found = runs_for(head)
            if found:
                break
        if not found:
            print("Started a deploy but can't see its run yet; check `gh run list`.")
            return 3
    # 3. Follow the deploy to the end. Only one Pages deploy runs at a time
    #    (cancel-in-progress), and on 4 Dec 2026 GitHub delivered push events up
    #    to ~16 minutes late, so a late run can cancel ours. When that happens,
    #    follow whichever run for this commit is still going or succeeded.
    def pick(runs):
        for want in (lambda x: x["status"] != "completed", lambda x: x["conclusion"] == "success"):
            hit = [x for x in runs if want(x)]
            if hit:
                return hit[0]
        return runs[0]

    r = pick(found)
    print(f"Deploy run  {r['databaseId']}  {r['event']}  {r['status']} {r['conclusion'] or ''}".rstrip())
    print(f"            {r['url']}")
    if r["status"] != "completed" and not a.wait:
        print("Deploy still running; re-run with --wait to wait for it.")
        return 0
    deadline = time.time() + 25 * 60
    while time.time() < deadline:
        if r["status"] != "completed":
            # Poll ourselves: `gh run watch` gives up on a single 502.
            time.sleep(15)
            r = {**r, **gh_json("run", "view", str(r["databaseId"]), "--json", "status,conclusion")}
            continue
        if r["conclusion"] == "success":
            break
        nxt = pick(runs_for(head))
        if nxt["databaseId"] != r["databaseId"] and (nxt["status"] != "completed" or nxt["conclusion"] == "success"):
            print(f"Deploy run  {r['databaseId']} was {r['conclusion']}; following {nxt['databaseId']} ({nxt['event']})")
            r = nxt
            continue
        print(f"DEPLOY {str(r['conclusion']).upper()}: open https://github.com/emmachilds98-wq/Demma-GTA/actions/runs/{r['databaseId']}")
        return 4
    else:
        print("Deploy still not finished after 25 minutes: check the run link above.")
        return 4
    print(f"Deploy run  {r['databaseId']} finished: success")

    # 4. Live site == commit?
    base = f"HEAD~{a.files_from}"
    if run("git", "rev-parse", "--verify", "--quiet", base, check=False) == "":
        base = run("git", "rev-list", "--max-parents=0", "HEAD").splitlines()[0]
    changed = run("git", "diff", "--name-only", "--diff-filter=AM", base, "HEAD").splitlines()
    paths = ["index.html"] + [f for f in changed if f != "index.html" and f not in STAMPED and not f.startswith(NOT_SERVED) and not re.fullmatch(r"op/[^/]+\.json", f)]  # packs become op/f/ files at deploy (split_full.py)
    want = {f: run("git", "show", f"HEAD:{f}", raw=True) for f in paths}
    deadline = time.time() + a.live_timeout
    while True:
        bad = []
        for f, blob in want.items():
            try:
                if fetch(f) != blob:
                    bad.append(f)
            except Exception as e:  # noqa: BLE001
                bad.append(f"{f} ({e})")
        try:
            if json.loads(fetch("version.json")).get("v") != head:
                bad.append("version.json (not this commit)")
        except Exception as e:  # noqa: BLE001
            bad.append(f"version.json ({e})")
        if not bad or time.time() > deadline:
            break
        time.sleep(20)
    print(f"Live check  {len(paths) - len(bad)} of {len(paths)} files match the commit "
          f"(index.html + served files changed since {base[:12]}).")
    if bad:
        print("NOT LIVE YET / MISMATCH: " + ", ".join(bad))
        return 5
    print(f"LIVE: {SITE} is serving {head[:7]}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

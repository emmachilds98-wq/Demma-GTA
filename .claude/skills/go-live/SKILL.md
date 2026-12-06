---
name: go-live
description: Publish the GTA guide app and prove it's live. Commit, push to main, make sure the GitHub Pages deploy actually ran, and check the live site serves the new files. Use after any change to the app (map, data, pictures, code), when Emma asks "is it live?", or at the end of a stills batch. Works in local and cloud sessions.
---

# Go live

The app is only "done" when https://emmachilds98-wq.github.io/Demma-GTA/ serves it. On 4 Dec 2026 batch 13 was pushed but its deploy never started, and nobody noticed until the next session. This routine exists so that can't happen again.

## 1. Check before committing
- Run `node tools/check_accuracy.js` and `node tools/smoke.js` (Emma's PC needs `npm i playwright` once). The smoke test opens every tab, More page, Collect group and chapter, a search, two pictures and the map at 420 px, and fails on console errors, local files that 404 and pages wider than the screen. Exit 0 = clean; fix anything it lists before pushing. For `check_accuracy.js`: exit 0 = clean. Exit 1: fix what it lists (broken ids, later-chapter items showing at Emma's chapter), or say in the HANDOFF entry why a flag is fine. Rules: `docs/ACCURACY.md`.
- If `index.html` or anything under `op/`, `img/`, `pp/`, `mt/` or `pt/` changed, check the app at phone width first (see "Checking a change" in `CLAUDE.md`). Local sessions: `preview_start` with name `guide` (http://localhost:8765/), `resize_window` to 420 × 900, no console errors, the changed item renders, then reset to `desktop`. Cloud sessions: serve the folder and use Playwright.
- `node tools/check_accuracy.js` says 0 problems at Ch 2: the default view shows later chapters only with a chapter label, and browsing other chapters never changes saved progress (see section 1 of `docs/HANDOFF.md`).
- `git status`: don't commit `capture.js`, `plan.json`, frame folders or anything from Emma's Downloads.

## 2. Commit and push
- Add a short entry to the Log in `docs/HANDOFF.md` (what Emma asked, in her words; what changed; what was skipped) and update its sections 2 and 3 if counts or next steps changed.
- Commit on `main`, ending the message with the Co-Authored-By line from the session's attribution reminder. Emma's standing rule is that work goes to `main` and deploys; pushing there is expected, no need to ask each time.
- `git push origin main`. If the push is refused because main moved, `git pull --rebase` and push again; never force-push. Other threads push to `main` too: on a conflict keep both sides' rows and re-run `check_accuracy.js` (`docs/ACCURACY.md` §6).

## 3. Prove it's live
Run the checker from the repo root:

- Windows (Emma's PC): `& "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe" -I -X utf8 tools\check_live.py --dispatch --wait`
- Cloud / Linux: `python3 tools/check_live.py --dispatch --wait`

It checks HEAD is pushed, finds the deploy run for the commit (starting one with `workflow_dispatch` if the push didn't), waits for it, then compares the live `index.html` and the changed served files byte for byte with the commit. Add `--files-from N` when the push carried N commits.

Run it in the background if it may take over two minutes (a deploy took 3½ minutes on 4 Dec 2026).

| Exit | Meaning | What to do |
|---|---|---|
| 0 | Live and matching | Tell Emma it's live. |
| 2 | Not pushed | Push (step 2). |
| 3 | No deploy run | Re-run with `--dispatch`; if a dispatched run still doesn't show, tell Emma. |
| 4 | Deploy failed | Open the run. If the **checks** job failed (since 6 Dec 2026 the workflow runs `check_accuracy.js` and `smoke.js` before deploying), read its log (`gh api repos/emmachilds98-wq/Demma-GTA/actions/runs/<id>/jobs`), fix what it lists and push again; re-dispatching won't help. If only the **deploy** step failed, dispatch a fresh run (HANDOFF §5). Emergency only: dispatch with `-f inputs[skip_checks]=true` to deploy without checks. |
| 5 | Live doesn't match | Usually Pages lag: re-run once. If it still differs, say which files. |

## 4. Tell Emma
One or two lines: what's now live, the run link if something went wrong, and "close and reopen the app on your phone if it still shows the old version".

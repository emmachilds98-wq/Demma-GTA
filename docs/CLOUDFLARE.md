# The private site (Cloudflare Pages): takeover guide

Written 11 Dec 2026 so any team can run, check and fix the private copy of the guide. HANDOFF §4 item 11 has the
decision history; this file is the how-to. Never print or commit a secret value: the workflow logs and this repo are public.

## What it is
- **Address:** https://demma-gta.pages.dev/ (Cloudflare Pages project `demma-gta`, production branch `main`, on Emma's Cloudflare account).
- **Gate:** a share link, not a sign-in (Emma: "share with a friend without knowing their email"). `https://demma-gta.pages.dev/?key=<SITE_KEY>`
  sets a 400-day cookie (`demma_k`, a hash of the key) and drops the key from the address. No cookie = a "This guide is private" page (HTTP 403)
  with a box to paste the link or key. Code: `functions/_middleware.js` (runs on Cloudflare only; GitHub Pages ignores it).
- **Same app as GitHub Pages, plus private pictures.** The deploy copies the built site and lays the private repo
  `emmachilds98-wq/Demma-GTA-pics` (folder `site/`) over it: the real `data/extra.js` plus `op/f|t/px-*.webp`. Those pictures (other sites'
  in-game images) must never enter this public repo or GitHub Pages; `tools/check_accuracy.js` fails if `data/extra.js` isn't the empty stub
  or any `px-` picture appears here.
- The repo stays public (Emma's choice: private repos get too few free Action minutes).

## How a deploy reaches it
Every push to `main` (and every `/go-live` dispatch) runs `.github/workflows/pages.yml`. After the GitHub Pages upload, the step
**"Private site (Cloudflare Pages, share-link gate)"** runs (even if the GitHub Pages upload failed, as long as the site was gathered):
1. `python3 tools/cloudflare.py setup`: makes sure the project exists and stores `SITE_KEY` on it (production and preview).
2. Clones `Demma-GTA-pics` with `PICS_KEY` (read-only deploy key, preferred) or `PICS_TOKEN` (fallback) and overlays `site/` onto `_cf`.
   Without either secret the private site is simply the public app.
3. Refuses to go on near Cloudflare's 20,000-files-per-deployment limit (stops at 19,500).
4. `wrangler@4 pages deploy _cf --project-name=demma-gta --branch=main`.
5. `python3 tools/cloudflare.py verify <sha>`: newest production deployment is this commit and succeeded; `/`, `index.html`,
   `data/missions.js` and `version.json` give the locked page without the key; a wrong key is refused; the real key gives a 302 with the
   cookie and `version.json` shows this commit. **This step going green is the proof the private site is live.**

## Secrets (GitHub repo → Settings → Secrets and variables → Actions)
| Secret | What | Needed? |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare custom token, permission Account → Cloudflare Pages → Edit | yes (step is skipped without it) |
| `SITE_KEY` | the share link's key, any long phrase (8+ characters) | yes (step is skipped without it) |
| `CLOUDFLARE_ACCOUNT_ID` | the id in the dashboard address after `dash.cloudflare.com/` | only if the token can't list accounts |
| `PICS_KEY` | private half of a read-only deploy key on `Demma-GTA-pics` | for private pictures |
| `PICS_TOKEN` | read-only fine-grained token on `Demma-GTA-pics` | fallback only; not set |

Cloud sessions can't list secrets (the proxy refuses `actions/secrets`). See which are set in a deploy job's log: the step's `env:` block shows
`***` for a set secret and nothing for an empty one. The values stay with Emma (and in GitHub); no team needs them.

## How to check it (cloud or local)
```
R=repos/emmachilds98-wq/Demma-GTA
gh api "$R/actions/runs?per_page=5" --jq '.workflow_runs[]|[.id,.head_sha[0:8],.event,.conclusion]|@tsv'
gh api "$R/actions/runs/<run id>/jobs" --jq '.jobs[]|.name,.id,(.steps[]|"  \(.name): \(.conclusion)")'
gh api "$R/actions/jobs/<deploy job id>/logs" > /tmp/log.txt
grep -E "share key stored|private pictures:|private site files:|Deployment complete|newest production|with the key|private site is live" /tmp/log.txt
```
A good run prints `share key stored`, `private pictures: <n>`, `private site files: <n>`, `newest production deployment: <sha> deploy success`,
`with the key: HTTP 302, cookie set, version.json <sha>` and `private site is live at https://demma-gta.pages.dev/`.
- **Cloud sessions can't open pages.dev** (agent proxy: `connect_rejected`, 11 Dec 2026), so the verify step in the log is the check.
  A session on Emma's PC can `curl https://demma-gta.pages.dev/` and should get 403 and "This guide is private".
- `/go-live` (`tools/check_live.py`) checks GitHub Pages only; read the private step in the same run.

## When it breaks
- **Step skipped:** `CLOUDFLARE_API_TOKEN` or `SITE_KEY` is empty (renamed, deleted or expired). Emma re-adds it.
- **"this token can't list its Cloudflare account":** add `CLOUDFLARE_ACCOUNT_ID`, or the token lost its permission (make a new one: Account → Cloudflare Pages → Edit).
- **Clone of Demma-GTA-pics fails:** the deploy key was removed from that repo, or `PICS_KEY` doesn't match it. Emma makes a new key pair, puts the public half on Demma-GTA-pics → Settings → Deploy keys (read-only) and the private half in `PICS_KEY`.
- **`test -f _pics/site/data/extra.js` fails:** the pics repo's `site/` wasn't rebuilt; run `python3 tools/private_pics.py build <path to Demma-GTA-pics>` and push that repo.
- **Near the 20,000-file limit:** fewer private pictures, or drop the thumbnails of small pictures (already done: under 600 px wide = own thumbnail).
- **verify says the newest deployment is another commit:** two runs overlapped; dispatch the workflow again (`gh api -X POST $R/actions/workflows/pages.yml/dispatches -f ref=main`).
- **A share link has leaked:** change `SITE_KEY` in GitHub and go live; every old link and cookie stops working. Send the new link to whoever should keep access.

## Private pictures (Demma-GTA-pics)
- Private repo, working copy on Emma's PC. Layout and build: docstring of `tools/private_pics.py` (`pics.json`, `credits.json`, `raw/`, `site/`).
- Keys start `px-`; `data/extra.js` (`EXTRA = {cap, src, add, credits}`) attaches them with `addTo` and adds credit lines on the private site only.
- `tools/px_extract.py` (PC) pulls files that the desktop app's built-in browser saved with `pxPut()` out of its IndexedDB blob folder.
- Cloud threads can't read Demma-GTA-pics unless Emma adds it to the project's repositories; until then picture work on it happens on her PC.
- Status 11 Dec 2026: 1,939 picture files deployed (HANDOFF log: batches 1-3, 539 pictures for 668 items). Left: ~200 finds/secrets/encounters, 20 shops, 4 guns, 24 vehicles, 19 clothes, 9 tattoos.

## Moving Emma over (open steps)
1. Emma opens her share link on her phone and checks it works (not yet confirmed).
2. On the old site (github.io only) More → Backup → **Move my progress to the private site** opens the private site with her backup code in the address; she pastes her link there if asked, then taps Restore from code.
3. **Only with Emma's go-ahead:** cut the GitHub Pages copy down to a page that points to the private site.

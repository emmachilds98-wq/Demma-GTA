# The private site (Cloudflare Pages): takeover guide

Written 11 Dec 2026 so any team can run, check and fix the private copy of the guide. HANDOFF §4 item 11 has the
decision history; this file is the how-to. Never print or commit a secret value: the workflow logs and this repo are public.

## What it is
- **Address:** https://demma-gta.pages.dev/ (Cloudflare Pages project `demma-gta`, production branch `main`, on Emma's Cloudflare account).
- **In-app browsers count as a new browser:** a link tapped inside the Claude app has no cookie and shows the locked page, so send Emma to a button inside her app rather than a bare address. The locked page keeps the rest of the address (such as `?vi=1`) after the key is pasted.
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
- **Near the 20,000-file limit:** since 14 Dec 2026 the deploy packs every thumbnail (`op/t/`, about 7,000 files) into 512 bundles `op/tb/<n>.bin` (`tools/bundle_thumbs.py`), and `functions/_middleware.js` answers `/op/t/<name>` from them, so the app is unchanged; that took the private copy from about 18,900 files to about 12,000. Since 30 Dec 2026 private full pictures up to 600 px wide (clothes, jewellery) are bundled the same way into `op/fb/`, so they no longer count; bigger ones stay plain files. If it fills up again, raise `FULL_W` in `tools/bundle_thumbs.py`. Other levers: fewer private pictures, or drop the thumbnails of small pictures (already done: under 600 px wide = own thumbnail).
- **verify says the newest deployment is another commit:** two runs overlapped; dispatch the workflow again (`gh api -X POST $R/actions/workflows/pages.yml/dispatches -f ref=main`).
- **A share link has leaked:** change `SITE_KEY` in GitHub and go live; every old link and cookie stops working. Send the new link to whoever should keep access.

## Private pictures (Demma-GTA-pics)
Private repo `emmachilds98-wq/Demma-GTA-pics` (about 90 MB; working copy on Emma's PC; added to the project's repositories
11 Dec 2026, so cloud threads can attach it with `add_repo` and clone it with `--depth 1`). Keep it private.

**What's in it**
- `pics.json`: one entry per picture: `{"key": "px-...", "items": ["<app item id>", ...], "cap": "In the game: ...", "src": "<credit name>",
  "file": "raw/<file>", "page": "<where it was found; our record only, never shown>"}`. Keys are `px-` plus a source tag
  (`px-gtb-` GTABase, `gb-` files GTA 6 Bible, and so on); `items` are ids from the app's data files (`w77` = a gun in WDB, etc.).
- `credits.json`: one credit sentence per `src` name. A picture whose `src` has no line here stops the build.
- `raw/`: the pictures as found. `site/`: generated (`data/extra.js`, `op/f/<key>.webp` up to 1280 px, `op/t/<key>.webp` 400 px thumbs only
  for pictures wider than 600 px). `tools/`: copies of `private_pics.py` and `px_extract.py` (same as this repo's on 11 Dec; this repo's are the ones to edit).
- 11 Dec 2026: 1,939 pictures (GTA 6 Fits 1,570 renders; Viced.gg 215 tattoos; GTA 6 Bible 92 vehicles; GTABase 62 encounter spots,
  vehicles and guns), batches 1-5 in its commit log. Gaps left: see HANDOFF log (finds, secrets, encounters, shops, a few guns, vehicles, clothes, tattoos).

**Adding pictures (one batch)**
1. Save the picture into `raw/` (on the PC, files the built-in browser saved with `pxPut()` come out with
   `python -I -X utf8 tools/px_extract.py <origin, e.g. https_gtafits.com_0> <out dir>`).
2. Add its entry to `pics.json` (new key, the app item ids, caption, `src`, `file`, `page`); add a `credits.json` line for a new source.
3. `python3 tools/private_pics.py build <path to Demma-GTA-pics>` (needs Pillow): rebuilds `site/`, re-making only changed pictures and
   deleting files whose entry was removed. Check the printed count.
4. Commit and push Demma-GTA-pics (`raw/`, `site/`, both json files).
5. **A push to Demma-GTA-pics does not deploy anything.** Go live from this repo: push here, or dispatch
   `gh api -X POST repos/emmachilds98-wq/Demma-GTA/actions/workflows/pages.yml/dispatches -f ref=main`, then read the private step's
   `private pictures: <n>` line in the log (it should match the new count).
- In the app, `data/extra.js` sets `EXTRA = {cap, src, add, credits, th}`; the app attaches `add` with `addTo`, shows `src` as the lightbox credit,
  adds `credits` to More → Look → Credits, and uses `op/t/` only for keys in `th`. On the public site `EXTRA` is empty, so nothing shows.
- Rules: these pictures never go into this public repo (check_accuracy fails on any `px-` file or a non-empty `data/extra.js`); sources are
  the ones Emma approved for the private copy (credits.json). Sites that block tools stay off-limits here too (CLAUDE.md).

## Moving Emma over (open steps)
1. Emma opens her share link on her phone and checks it works (not yet confirmed).
2. On the old site (github.io only) More → Backup → **Move my progress to the private site** opens the private site with her backup code in the address; she taps Check it, then Replace with this (Restore from code if it opens on Backup). Checked end to end by `tools/regress.js` (12 Dec 2026); own photos need the backup file, and the old site says so.
3. **Only with Emma's go-ahead:** cut the GitHub Pages copy down to a page that points to the private site.

## Zoom-7 map tiles (private only, 11 Dec 2026)
Emma: "increase zoom definition now in cloudflare". `tools/tiles_z7.py` makes one 2048 px tile per zoom-6 tile (`mt/6`, `pt/6`) with
Real-ESRGAN realesr-general-x4v3 (32 px neighbour border, so no seams). It runs in Actions: **Map zoom 7 tiles** (`tiles-z7.yml`, run by
hand, 20 shards, ~30 min) and publishes release `map-z7` (`mt7.tar`, `pt7.tar`). The Cloudflare step unpacks them into `_cf` (about
1,800 files; mind the 19,500 guard). The app adds the layers only when `PRIV` and a HEAD check finds `mt/7/18_17.webp`, then allows zoom 7.
Re-run the workflow whenever `mt/6` or `pt/6` change. GitHub Pages never gets these files.

## Satellite map zoom 7 and 8 (private only, 1 Jan 2027)
Run **Satellite map tiles** (`sat-tiles.yml`, by hand, 20 shards) after `tools/sat_tiles.py`, `mt/` or `map-z7` changes. It fills release `ms-z8`: `ms78.tar` (zoom 7 and 8, 2048 px tiles) is unpacked by the
Cloudflare step and packed by `tools/bundle_thumbs.py` into `ms/b/<x>_<y>.bin`, one file per zoom-6 tile, so it costs about 750 files, not 3,500; `functions/_middleware.js` answers `/ms/7/…` and `/ms/8/…` from them
(a missing one is open sea). `ms06.tar` (zoom 0 to 6) must be unpacked over `ms/` and committed by hand, then bump `ms/…?v=` in `js/map.js` and `js/cards.js`. The app looks for `ms/7/day.txt`; without it, satellite stops at zoom 6.
To test a few tiles: `python3 tools/sat_tiles.py paint <dir with mt/7> <out> box x0 y0 x1 y1`.

## Cross-device sync (private only, 11 Dec 2026)
Emma: "how can we make keeping between devices easier". More → Backup → "Keep your devices in step": each person makes a 16-character
sync code (or opens `#sync=<code>` from their other device and taps Join). `functions/api/sync.js` stores one copy per hashed code in Workers
KV (binding `SYNC`, namespace `demma-gta-sync`, made and bound by `tools/cloudflare.py setup`; every overwritten copy kept 60 days as
`b:<id>:<v>`). The app does a three-way, item-by-item merge (`syMerge`: base = last synced copy) so ticks are never lost; device-only settings
(`SY_DEV`) never travel. **Needs** the Cloudflare token to have Account → Workers KV Storage → Edit; without it the deploy log warns
"sync off" and the app says sync isn't switched on yet. `sw.js` never caches `/api/`.

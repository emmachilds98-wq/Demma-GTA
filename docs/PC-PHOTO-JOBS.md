# How the PC photo jobs work

*Written 29 Dec 2026 for a team starting from GitHub and Emma's PC only. What to fetch: `docs/PC-PHOTO-LIST.md` (named gaps) and `docs/UPGRADE-PLAN.md` "a photo for every map pin" (the big one).*

Pictures from other sites go **only** in the private repo (`emmachilds98-wq/Demma-GTA-pics`, keep it private) and show only on the private Cloudflare site. Never in this public repo. Why Emma's PC: the picture sites refuse cloud servers.

## Next PC session, in this order (reviewed 30 Dec 2026)

Everything is ready to run; nothing below needs Emma beyond the PC being on. Private site only.

| # | Job | Pictures | Command (private repo, on the PC) | Time |
|-|-|-|-|-|
| 1 | Looks with no picture at all: the new tattoos, then bare clothes | about 129 tattoos and 138 pieces, as many as GTA 6 Fits has | `python jobs/gtafits_gaps.py <out> tattoo bare` | 15 to 25 min |
| 2 | A photo of the exact spot, for secrets, encounters and map pins | 1,875 | `python jobs/gtabase_named.py <out2> every_pin1.json` | about 2 h |
| 3 | Chains, watches and bracelets in their missing colours, then every clothes colour the Studio tints | up to 104, then 2,108 | `python jobs/gtafits_gaps.py <out> extras colours` | up to 2 h |
| 4 | Named gaps no site has a photo of: video frames | about 60 secrets, encounters and finds | `docs/PC-PHOTO-LIST.md` parts 2 to 4, method `docs/VIDEO-STILLS.md` | several sessions |
| 5 | Outfits shown worn, from try-on videos | 34 | `docs/PC-PHOTO-LIST.md` part 5 | one session |

- Jobs 1 and 3 read GTA 6 Fits, job 2 reads GTABase, so 1 or 3 can run beside 2. Each keeps its own pace of one request every 3 seconds.
- `gtafits_gaps.py <out> --plan` says how many of the wanted pictures the site has, before any picture is fetched. Names it can't find are written to `not-found.json`.
- **File limit:** the private site had 15,457 files on 30 Dec and stops at 19,500. Jobs 1 and 2 fit (about 17,600). Job 3 fits only in part unless the deploy bundles small full-size pictures (asked of the app thread); without that, stop at about 1,700 colours.
- After jobs 1 and 3 the Studio figures need their new pieces cut and fitted: `tools/figure/README.md` in the private repo, with a new version name.
- "Not shown on the figure" (chains, watches, masks) is mostly a fitting job, not a missing picture: most already have a shop picture.

**You need:** GitHub signed in with access to both repos, Python with Pillow, Node, curl. Emma's PC has them. No other login: the Cloudflare upload runs from this repo's Pages workflow with secrets already stored on GitHub.

## Steps

1. **Fetch** (on the PC, in a clone of the private repo). Each script in `jobs/` takes an output folder, makes one request every 3 seconds, resumes where it stopped, and ends itself if the site refuses twice. Never speed it up or work around a refusal.
   - `python jobs/gtabase_named.py <out> [list.json]`: exact pictures from a list. Default list is `jobs/gtabase_named.json`; copy its shape for other lists. The big job's list is ready: `every_pin1.json`.
   - `python jobs/gtabase_lists.py <gtabase_pages folder> spots.json`: turns the saved GTABase list pages into rows. No fetching.
   - `jobs/gtabase.py`, `gtaboom3.py`, `gtaboom4.py`: finished; kept as patterns.
2. **Keep the raw pictures**: push them to private branch `claude/pc-photos`, `inbox/<job>/`, with the job's `list.json`. Push every 300 or so in case the PC goes off.
3. **Look**: `python tools/pics_match.py sheet <folder> <from> <to> out.jpg` and `... list <folder>`. Skip adverts for other guides, plain maps that add nothing, repeats, and anything that looks leaked (developer text, QR codes over the picture).
4. **Match**: write a `batch.json` (shape at the top of `tools/pics_match.py`) and run `... add <folder> batch.json`, then `... dedupe`. Captions are ours: short, spoiler-light, saying what to look for.
   - Ids: a mission is `m<chapter>-<n>` (0 is the first in the chapter), a side job `sq<chapter>-<n>`, secrets `e…`, encounters `r…`, cars `d…` and `v…`, guns `g…` and `uv…`, shops `ks/hs/xs/o…`, a map pin `ly:<layer>:x,y`. Search `data/*.js` for the name.
   - Clothes ids (`xci-…`) use single dashes only. Double dashes silently show nothing.
   - Car and gun pins already show their card's picture; use `ly:` rows only for a photo of the real spot.
5. **Build and check**: `python3 ../Demma-GTA/tools/private_pics.py build .`, then `python tools/pics_match.py ids ../Demma-GTA` (must print an empty list). Commit and push the private repo's `main`.
6. **Go live**: a push to this repo's `main` deploys both sites. If only the private repo changed, start the "Deploy to GitHub Pages" workflow by hand on `main`. The run must end in success; if it fails at `deploy-pages`, start a fresh one, don't re-run the failed job.
7. **Tidy the list**: `node tools/pc_photos.js <private repo folder>` rewrites `docs/PC-PHOTO-LIST.md`; commit it with a Log line in `docs/HANDOFF.md`.

**Room left:** the private deploy stops itself at 19,500 files (Cloudflare's cap is 20,000). It was 14,119 files with 5,986 pictures; each picture adds about one.

**Sources:** GTA BOOM (guides; everything useful for missions, side jobs, finds and secrets is in, 29 Dec) and GTABase (one photo per map spot). gta6bible.com shows a human check: leave it alone. Sites that block tools stay blocked.

**On the PC:** `.scratch60` and `.scratch61` in `Downloads\Demma-GTA` hold copies of pictures already on `claude/pc-photos`. Safe to delete (about 2.5 GB).

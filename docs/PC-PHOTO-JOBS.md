# How the PC photo jobs work

*Written 29 Dec 2026 for a team starting from GitHub and Emma's PC only. What to fetch: `docs/PC-PHOTO-LIST.md` (named gaps) and `docs/UPGRADE-PLAN.md` "a photo for every map pin" (the big one).*

Pictures from other sites go **only** in the private repo (`emmachilds98-wq/Demma-GTA-pics`, keep it private) and show only on the private Cloudflare site. Never in this public repo. Why Emma's PC: the picture sites refuse cloud servers.

## Where the numbers stand (measured 2 Jan 2027, content lane). Start here

**Coverage** (`tools/coverage.js`, run once on the repo and once with the private repo's `site/` laid over a copy):

| What has at least one picture | Public site | Private site |
|-|-|-|
| Finds, secrets, encounters (of 631) | 277 | 547 |
| Salon looks (of 414) | 373 | 414 |
| Guns and melee (of 76) | 74 | 76 |
| Cars (of 613) | 185 | 604 |
| Shops (of 170) | 150 | 170 |
| Story and optional missions with a step picture (of 146) | 103 | 129 |

`docs/COVERAGE.md` is the **public** column only. Who's who faces (51 of 80 missing) is the audit's figure, not re-measured. Missions with no step picture on the private site: 17, 12 of them in Chapter 4.

**Three "map photo" figures measure different things:**
- **2,177** = spots in the 18 hunting map sets with no photo yet (`docs/PC-PHOTO-LIST.md` part 9). It was 2,273 before the morning's batches. This is the gap.
- **1,886** = the ready-matched list `jobs/every_pin1.json` (called 1,875 on 29 Dec). **805 are done**, 1,081 are left.
- Of those 1,081, **734 fill one of the 2,177 gaps**; 347 are mostly extra map pins outside the hunting sets. So after the list is used up, about 1,450 gaps still have no matched source.

**Room left (Cloudflare):** the last deploy had **17,265 files**; it stops at 19,500, so **2,235 are free**. The private repo has 8,000 pictures. Thumbnails and full pictures 600 px wide or less are bundled and cost nothing; **each wider picture costs one file**. The 734 fit. All the gaps plus the named lists (262) would not fit with room to spare: before going past about 1,500 new wide pictures, ask the app lane to bundle all full pictures (`tools/bundle_thumbs.py`), or save at 600 px. Read "private site files:" in the deploy log after each batch.

## Next PC session, in this order (reviewed 30 Dec 2026)

Everything is ready to run; nothing below needs Emma beyond the PC being on. Private site only.

| # | Job | Pictures | Command (private repo, on the PC) | Time |
|-|-|-|-|-|
| 1 | Looks with no picture at all: the new tattoos, then bare clothes | about 129 tattoos and 138 pieces, as many as GTA 6 Fits has | `python jobs/gtafits_gaps.py <out> tattoo bare` | 15 to 25 min |
| 2 | A photo of the exact spot, for secrets, encounters and map pins (805 already done) | 1081 left | `python jobs/gtabase_named.py <out2> every_pin1.json` | about 2 h |
| 3 | Chains, watches and bracelets in their missing colours, then every clothes colour the Studio tints | up to 104, then 2,108 | `python jobs/gtafits_gaps.py <out> extras colours` | up to 2 h |
| 4 | Named gaps no site has a photo of: video frames | about 60 secrets, encounters and finds | `docs/PC-PHOTO-LIST.md` parts 2 to 4, method `docs/VIDEO-STILLS.md` | several sessions |
| 5 | Outfits shown worn, from try-on videos | 34 | `docs/PC-PHOTO-LIST.md` part 5 | one session |

- Jobs 1 and 3 read GTA 6 Fits, job 2 reads GTABase, so 1 or 3 can run beside 2. Each keeps its own pace of one request every 3 seconds.
- `gtafits_gaps.py <out> --plan` says how many of the wanted pictures the site has, before any picture is fetched. Names it can't find are written to `not-found.json`.
- **File limit:** see "Room left" above. Check the count in the deploy log after each batch.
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

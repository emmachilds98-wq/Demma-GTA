# How the PC photo jobs work

*Written 29 Dec 2026, handover refreshed 2 Jan 2027, for a team starting from GitHub and Emma's PC only. What to fetch: `docs/PC-PHOTO-LIST.md` (named gaps) and `docs/UPGRADE-PLAN.md` "a photo for every map pin" (the big one).*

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

## Handover for the next picture team (written 2 Jan 2027). Start here

emma said the PC picture work is for the next team. Nothing is half-done: every job below starts from a clean state.

**Cold start:** clone both repos side by side (this one and the private `Demma-GTA-pics`, keep it private). Read `CLAUDE.md`, `docs/HANDOFF.md` §1–3, this file, then `docs/lanes/images.md` (pitfalls). PC setup (Python path, Pillow, preview server, git): `docs/TAKEOVER-PLAN.md` §3. Wait for emma to say the PC is on with the Claude app open. emma never takes screenshots.

**Public or private:** pictures from guide sites, fan databases and ordinary YouTube videos go **only** in the private repo (private Cloudflare site). The public repo takes Rockstar's official pictures and Creative Commons (CC BY) video stills only (`docs/VIDEO-STILLS.md`, `/stills-batch`). Never leaked footage. Sites that block tools stay blocked.

**Already done:** cars 604 of 613, guns 76 of 76 and shops 170 of 170 have a picture on the private site; 805 of 1,886 ready-matched map photos; WAiNK, mural and GTA BOOM mission pictures that GTA BOOM had; Rockstar and CC BY stills on the public side.

### Order of work

To check any list against today's private site, lay the private pictures over a copy first:
`rm -rf /tmp/priv && cp -r . /tmp/priv && rm -rf /tmp/priv/.git && cp -r ../Demma-GTA-pics/site/. /tmp/priv/`

**1. Missions with no step picture (P1), Chapter 4 first.** 17 on the private site:
- Chapter 4: `m4-2` Pool Day; `m4-8` Pay Abe's Fee; `m4-9` Photo/Shoot; `m4-10` Bad Driver!; `m4-15` Too Much Baggage; `m4-16` Watch It; `m4-18` Call Nate; `m4-21` Nate Will Be in Touch; `m4-23` Rafa's Kidnapping; `m4-29` Delivery Method; `m4-33` Headliners; `m4-35` Tie Up Loose Ends
- Chapter 2: `m2-22` Impounded Vehicle
- Chapter 3: `m3-15` Send More Money to Lorena
- Chapter 5: `m5-1` Taking Liberties; `m5-6` Unfinished Business; `m5-7` Pay Abe's Fee (again)

Save as `px/walk/<key>-<n>.jpg` in the private repo. The picture must show what the step says; skip a step rather than add a loose picture.

**2. Who's who faces (P4).** 51 of 80 have none: `pe-lori-heder` Lori Heder (Ch 1); `pe-shirley` Shirley (Ch 1); `pe-donnie` Donnie (Ch 1); `pe-kat` Kat (Ch 1); `pe-burim` Burim (Ch 1); `pe-linda` Linda (Ch 2); `pe-vicki` Vicki (Ch 2); `pe-zach` Zach (Ch 2); `pe-mario` Mario (Ch 2); `pe-lucky` Lucky (Ch 2); `pe-brittney` Brittney (Ch 2); `pe-bae-luxe` Bae-Luxe (Ch 3); `pe-roxy` Roxy (Ch 3); `pe-big-mike` Big Mike (Ch 3); `pe-pooch` Pooch (Ch 3); `pe-tyrone` Tyrone (Ch 3); `pe-roscoe` Roscoe (Ch 3); `pe-yago` Yago (Ch 3); `pe-manuel` Manuel (Ch 3); `pe-felipe` Felipe (Ch 3); `pe-karim` Karim (Ch 3); `pe-nicole-park` Nicole Park (Ch 3); `pe-gil` Gil (Ch 3); `pe-mia-caminos` Mia Caminos (Ch 3); `pe-terro` Terro (Ch 3); `pe-bones` Bones (Ch 3); `pe-pedro` Pedro (Ch 3); `pe-cecilia` Cecilia (Ch 3); `pe-felix` Felix (Ch 3); `pe-evelyn` Evelyn (Ch 3); `pe-royce-jones` Royce Jones (Ch 4); `pe-briana` Briana (Ch 4); `pe-dante-fresh` Dante Fresh (Ch 4); `pe-valentina` Valentina (Ch 4); `pe-santino` Santino (Ch 4); `pe-nate-bozer` Nate Bozer (Ch 4); `pe-cisco` Cisco (Ch 4); `pe-j-wang` J-Wang (Ch 4); `pe-sandy` Sandy (Ch 4); `pe-petra` Petra (Ch 4); `pe-rafa` Rafa (Ch 4); `pe-cesar` César (Ch 4); `pe-emelda` Emelda (Ch 4); `pe-rocco` Rocco (Ch 4); `pe-hector` Hector (Ch 4); `pe-marti` Marti (Ch 4); `pe-elonzo` Elonzo (Ch 4); `pe-vinny` Vinny (Ch 5); `pe-liz` Liz (Ch 5); `pe-kevin-crumbles` Kevin Crumbles (Ch 5); `pe-bledar` Bledar (Ch 5). Check the caption or page names that person; a wrong face is worse than a letter. The picture attaches to the id shown (`wk:<id>` for wiki people); for `pe-…` ids with no wiki record, ask the app thread to wire it.

**3. Quality check of existing pictures (Q4).** `SITE_ROOT=/tmp/priv node tools/page_audit.js --pics map` (54 records with only a map picture), `--pics same` (17 sharing one picture with no link between them), `--pics nocap` (0 with no caption). Then look at samples by eye (`python tools/pics_match.py sheet …`) for wrong subjects, poor crops, blur and repeats.

**4. Records with no picture.** `SITE_ROOT=/tmp/priv node tools/page_audit.js --list <kind> --lack picture` for `secrets` (42), `encounters` (19), `activities` (29, most can reuse a shop or place photo already held, so check those first) and `finds` (23). Chapter 3 first. Names and where to look: `docs/PC-PHOTO-LIST.md` parts 2 to 4.

**5. Map photos.** Gap: 2,177 spots. Ready to fetch now: 1,081 matches, of which **734** fill a gap (command below). **Ask emma about storage before going past the 734** (see "Room left"). Choices for the other ~1,450 (no matched source yet, so also a research job):
| Choice | Cost | Effect |
|-|-|-|
| Save new photos at 600 px wide or less | free | cost no Cloudflare files; softer when opened full screen |
| App lane bundles all full pictures (`tools/bundle_thumbs.py`) | free, a few hours' app work | keeps full size; no file cost |
| Paid Cloudflare plan | Cloudflare says paid plans allow 100,000 files (set `PAGES_WRANGLER_MAJOR_VERSION=4`); the price depends on the plan, so check it before offering | no code change |

Recommended: the second, and do not spend money without emma's yes.

**6. Smaller visual work (P2, then P3).** P2: looks and tattoo gaps in the table below, cars d263 and d292, and on the Studio figure hair, masks, watches and jewellery. P3 (car front, side, rear and inside; gun attachments; a studio picture per car): emma wants extra car and gun views; it is a large job, so agree the scope with them first.

**Separate PC job: the 3D figure trial.** Open draft pull request #100 (branch `claude/project-thread-dhtftx`, `figure3d/`, plan `docs/FIGURE-3D-PLAN.md` on that branch). Trial only, not for merging without emma's yes; it currently conflicts with `main` and has not been tried on a real iPhone.

### Fetch commands (private repo, on the PC)

| # | Job | Pictures | Command | Time |
|-|-|-|-|-|
| a | A photo of the exact spot, for secrets, encounters and map pins | 1081 left | `python jobs/gtabase_named.py <out2> every_pin1.json` | about 2 h |
| b | Looks with no picture: new tattoos, then bare clothes | about 129 tattoos and 138 pieces | `python jobs/gtafits_gaps.py <out> tattoo bare` | 15 to 25 min |
| c | Chains, watches and bracelets in missing colours, then every colour the Studio tints | up to 104, then 2,108 | `python jobs/gtafits_gaps.py <out> extras colours` | up to 2 h |
| d | Named gaps no site has a photo of: video frames | about 60 | `docs/PC-PHOTO-LIST.md` parts 2 to 4, method `docs/VIDEO-STILLS.md` | several sessions |
| e | Outfits shown worn, from try-on videos | 34 | `docs/PC-PHOTO-LIST.md` part 5 | one session |

- b and c read GTA 6 Fits, a reads GTABase, so b or c can run beside a. One request every 3 seconds each.
- `gtafits_gaps.py <out> --plan` says how many the site has before fetching; misses go to `not-found.json`.
- After b and c the Studio figures need their new pieces cut and fitted: `tools/figure/README.md` in the private repo, with a new version name.
- Publish each batch with "Steps" below: build, check (`pics_match.py ids` must print an empty list), push both repos, confirm the deploy succeeded and read "private site files:".
- One push per finished batch: pushes minutes apart cancel each other's site update.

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

**Sources:** GTA BOOM (guides; everything useful for missions, side jobs, finds and secrets is in, 29 Dec) and GTABase (one photo per map spot). gta6bible.com shows a human check: leave it alone. Sites that block tools stay blocked.

**On the PC:** `.scratch60` and `.scratch61` in `Downloads\Demma-GTA` hold copies of pictures already on `claude/pc-photos`. Safe to delete (about 2.5 GB).

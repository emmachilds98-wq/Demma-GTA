# GTA VI guide — notes for Claude

**Taking over?** Read only: `docs/HANDOFF.md` §1–3 (Emma's rules, state, how we work), `docs/UPGRADE-PLAN.md` (the one ranked queue) and the top of your lane's file in `docs/lanes/`. Touching facts or pins: `docs/ACCURACY.md` and `docs/SOURCES.md` (what each source is good for, how to reach it, which are copies). Private Cloudflare site (https://demma-gta.pages.dev/, share-link gate, private pictures): `docs/CLOUDFLARE.md`. Pictures lane also: `docs/VIDEO-STILLS.md` and `docs/TAKEOVER-PLAN.md` (Windows setup). Finished and old docs are in `docs/archive/` (index `docs/archive/README.md`); grep them only when you need a past detail. Emma never takes screenshots: don't ask. The starter prompt is `docs/NEXT-SESSION-PROMPT.md`. **How to check each batch** (house rules, the 7 steps, where marks live): `docs/CHECKS.md`. Whoever changes how the app works or adds a new data type, mark or source updates `docs/CHECKS.md` (and `docs/SOURCES.md` for a source) in the same push.

**Use less** (Emma, 8 Dec 2026: "find more for less usage"; three accounts keep hitting limits; full rules in `docs/HANDOFF.md` §3): at most two lane threads plus pictures on her PC; bigger batches with one push, one go-live and one short Log entry each; Sonnet for routine work (data entry, pins, picture capture, merges), Opus for reviews, planning, tricky fixes and UI; standard effort, no subagents; bulk sources first (whole datasets, list pages) and grep `docs/SWEEP-SEEN.md` before reading a source; checks once per batch (accuracy and smoke always, regress only when the UI, map or search changed); grep and line ranges, never whole big files; one chat reply per finished batch; push each complete piece live as soon as it's done, without asking (Emma 10 Dec: so nothing is lost at usage limits); no outbound "see more" links where our own version covers it (own words, credited). Ask Emma before using more power.

**Checks by what changed** (Emma, 29 Dec 2026: "make the usage and time spent on checks less"): docs-only pushes need no app checks; data text needs `check_accuracy.js`; app code adds `smoke.js` and `regress.js` at 420 px only. Short output (`| tail -3`), rerun only what failed, look with `SMOKE_SHOTS` or `tools/look.js` instead of new scripts. Table and working rules: `docs/CHECKS.md` "Check by what changed".

**Project commands** (in `.claude/skills/`):
- **/stills-batch**: one batch of CC BY YouTube stills, from search to live. Local desktop-app sessions only; YouTube blocks cloud sessions.
- **/go-live**: commit, push to `main`, and prove the Pages deploy ran and the site serves the new files (`tools/check_live.py`). Use once per finished batch. A push alone isn't enough: batch 13's push never started a deploy.

Sessions should be opened on this folder (`C:\Users\Emma\Downloads\Demma-GTA`), so this file, the commands and the `guide` preview server (`.claude/launch.json`, git-ignored) load.

Emma's personal, spoiler-light companion for her GTA VI story-mode playthrough (Ultimate Edition). It's a single-file web app served by GitHub Pages from this repo. Private use; not affiliated with Rockstar Games.

## What the app is for
- Track her **chapter** (saved progress). Every chapter's information stays available and searchable: the default view focuses on her chapter, the chapter bar (All, 1–5) browses any other chapter without changing her progress, and anything from a later chapter carries a clear chapter label (rule since 5 Dec 2026; `docs/HANDOFF.md` §1).
- Quests, side jobs, encounters, finds (collectibles, unique weapons and cars), secrets, codes, trophies, tips, radio.
- Reminders for **chapter deadlines and missables**, **Ultimate Edition** items, **who to play** as, and waits.
- Pictures that help her **find things she hasn't found yet**.
- Style: spoiler-light, clear chapter labels, compact on a phone, no blur/tap-to-reveal tricks. UK English.

## Layout
- `index.html`: the whole app (vanilla JS inside one `{ }` block, so its consts aren't globals). State lives in localStorage (`leonida-guide`); routing is by URL hash.
- **Data lives in `data/*.js`** (since 5 Dec 2026), loaded by `<script src>` before the app script, so they are plain globals: `missions.js` (M, SIDE, START, CHOICES, WAITS, ENDS), `finds.js` (COL, magazines, COL_LINK), `secrets.js` (SECRETS, ACT, CHAL, GOPS, ENC, SEC_REG), `info.js` (TIPS, money, CHEATS, RADIO, CODES, TROPHIES), `shops.js` (SHOPS, MODS, PNS, STY), `weapons.js` (WDB, WUNQ specials, VDB), `map.js` (GPL, GMAN, GRAND, COL_REG, PPI), `looks.js` (LOOKS_RAW, SALM), `outfits.js` (OFLOOK, OUTFITS: outfit ideas by look type, OFSETS: outfits sold whole, OFONLINE: looks from guides and players), `wiki.js` (WIKI, WKM), `stills.js` (generated). Rules: data files must stay plain data (no app functions or `st`; `check_accuracy.js` runs them alone and fails otherwise); a new data file needs a `<script src>` in `index.html` and an entry in `DATA` in `sw.js` (the check flags both). Picture wiring (OPI/OPT, addTo, addG) and UI code stay in `index.html`; a one-line `/* moved to data/… */` comment marks where each block used to be.
- Data arrays: `M` (missions by chapter), `SIDE`, `COL` (finds: `[id, type, name, where, chapter, missableChapter, missable?, ultimate?]`), `SECRETS`, `ENC`, `TIPS`, `GPL` (map places), `WIKI`, `RADIO`, …
- Pictures:
  - `img/o/<key>.jpg` (+ `img/o/t/` thumbs), or packed as data URLs in `op/<pack>.json` with `OPI[key] = pack` and `OPT[key] = thumbPack`. `oimg(key)` returns the right URL; packs load on demand. On the live site the deploy turns the packs into one file per picture (`op/f/<key>.webp|jpg`, `tools/split_full.py`, since 10 Dec 2026, to stay under GitHub Pages' 1 GB) and `build.js` sets `window.OPF`; the repo keeps the packs, so tools and local previews are unchanged. Test a built site with `SITE_ROOT=<dir> node tools/smoke.js`.
  - Key prefixes decide the credit shown in the lightbox: `gw-` GTA 6 Wiki, `gd-` gtadb.org community map, `yt-` Creative Commons video still, anything else = official Rockstar image.
  - `addTo(itemId, [keys])` attaches pictures to an item; `addG(galleryId, [[key, caption]])` makes a gallery.
  - `pp/N.json`: place photos for the map.
- Maps: Leaflet with `L.CRS.Simple`; `pt/` official poster tiles, `mt/` detailed community tiles.
- Credits live in Guide → Look → Credits (`#credits` in `index.html`). Keep them there, out of sight.
- `robots.txt` disallows everything and the page has `noindex`: it isn't meant to be found.

## Where content may come from
This section is the permission list. How to use and reach each source: `docs/SOURCES.md`.
- **Rockstar's official media** (rockstargames.com/VI): fine, credited.
- **gtadb.org** (CC BY 4.0), **Mysteries of Leonida** (CC BY 4.0) and **Open GTA 6 Map** (github.com/fbritoferreira/gta6, CC BY 4.0, added 5 Dec 2026 for ATMs and shop spots): fine with credit. Emma (5 Dec 2026): "use more sources wherever needed as long as they are using the right info": other open-licence sources are fine once checked against what we already trust; log each new one here and in Credits.
- **GTA VI Field Guide** (gtafieldguide.com, added 5 Dec 2026): a fan guide whose map spots come from GTABase. Facts and positions only, in our own words, no images; its map is the second source that lets an Open GTA 6 Map spot go exact (`docs/ACCURACY.md` §4). Credited in Guide → Look → Credits.
- **GTA 6 Fits** (gtafits.com, added 5 Dec 2026): fan item database (prices, shops, which character). Facts only, no images; second source for Your look jewellery, glasses, hats and piercings next to Game8. Credited in the Sources list. Cloud `curl` is blocked; read it through Firecrawl.
- **GTAVIMap** (jeanropke, "you may reuse the data") via **GTA6Help**'s CC BY 4.0 dataset (github.com/clientswebynite-blip/gta6-leonida-data, added 6 Dec 2026): positions only, credited in Guide → Look → Credits. It shares most points with Open GTA 6 Map (many within 1 m), so it never counts as the second map for an exact pin. GTA6Help now says many of these positions come from the game files; Emma chose to keep them (28 Dec 2026). That exception covers these positions only.
- **GTA6SafeCode** (gta6safecode.com; github.com/mossepoch/gta6-safe-codes `data/safes.json`, CC BY 4.0, added 8 Dec 2026): 114 safe, door and password entries with codes, where and clue; its game coordinates are rounded to tens or hundreds, so they never count as a second map for an exact pin. Needs a line in Credits (app lane).
- **MapGenie** (mapgenie.io, added 8 Dec 2026 by Emma's go-ahead): commercial map, used only as a second source for positions (facts, own words, no images, no bulk copy). Credits line needed.
- **GamerGuides** (gamerguides.com database) and **Wikily** (wikily.gg/gta-6, added 18 Dec 2026): commercial fan databases, facts only, in our own words, no images; second sources for gun attachment names/prices and mod-shop price ranges. Credited in Guide → Look → Credits.
- **GTA Bites** (gtabites.com, added 22 Dec 2026): commercial fan guide, facts only (outfit sets, shops, prices), no images; checked against Wikily. Credited in Guide → Look → Credits.
- **Travel guides** (added 28 Dec 2026): GTA 6 Activities (gta6activities.com), GTA6 Maps (gta6-maps.net), G2A News, GTA Top, paradrew and a Steam community guide, plus YouTube guides (SixGuides, Leonida Secrets, Beyond Brief, JustBOZ, BOZ, Tutorials by Joe & Lisa) read as transcripts: facts only, in our own words, no images. Credited in Guide → Look → Credits.
- **Eggflag** (eggflag.com, added 28 Dec 2026): secrets and easter eggs with the videos and posts behind each; facts only, own words, no images. **Leonida Bay** (leonidabay.com/en/open-data, CC BY 4.0, added 28 Dec 2026): vehicle register prices; built on GTABase, so never a second source next to it. Both credited in Guide → Look → Credits. Checked and not used: see `docs/SWEEP-SEEN.md` "New-source hunt".
- **Leonida360** (added 28 Dec 2026): commercial vehicle database whose "Played" rows were read off in-game car cards; facts only, own words, no images; used for sale prices. Credited in Guide → Look → Credits.
- **GTA Playbook** (gtaplaybook.com) and **GTA Rocks** (gtarocks.com, added 29 Dec 2026, Emma: "make sure next team know to use this as well and expand our sources to ones like this"): fan guides with the deepest encounter and side-quest pages; facts only, own words, no images (their pictures are Rockstar footage and video frames). Use them first for any encounter, secret or small quest, and keep looking for sites like them (search a small quest by name, not "GTA 6 guide"). How to read them in bulk: `docs/SOURCES.md`. Credited in Guide → Look → Credits.
- **Long Road to 100** (longroadto100.com), **GTA BOOM** (gtaboom.com) and **Open Leonida** (openleonida.com, added 29 Dec 2026, Emma: "Use those other sites to help and add detail"): what each collectible looks like and where to stand; facts only, own words, no images on the public site. Credited in Guide → Look → Credits.
- **Randy's Wish List guides** (raiddex, gamesteed, gtaculture, gtaside, Heist Lounge, added 29 Dec 2026): facts only (cars, trackers, prices, tracker tips), own words, no images. Credited in Guide → Look → Credits.
- **Leonida Vice** (leonidavice.app), **GTA 6 Japan** (gta6-japan.com/en/discoveries), **Leonidatake** (leonidatake.com), **MetaForge** encounter guide and **Vice Missions** (vicemissions.com, added 29 Dec 2026): secrets and encounters; facts only, own words, no images. Skip their exploits and duplication glitches. Credited in Guide → Look → Credits.
- **Blocked guide sites as text** (Emma, 29 Dec 2026, "Yes, text only"): guide sites the cloud network refuses may be read through the Keenable web reader, text only, facts in our own words. Used so far: leonida-tracker.com, games.gg, gta.guide, gta6gps.com, gta6map.io, openleonida.com. Sites that block tools themselves stay blocked.
- **GTA 6 Wiki** (gta6wiki.wiki): allowed; credited as "GTA 6 Wiki".
- **GTA Wiki (gta.wiki)**: reuse with a link back is allowed, but its robots.txt blocks tools. Emma saves pages by hand and attaches them. Don't fetch it, don't drive her browser to scrape it, and don't write her a downloader.
- **gta6database**: no copying or scraping. Emma has asked them for permission.
- **igrandtheftauto, State of Leonida**: reference and link only.
- **MeowDB, Fandom, ViMap**: they block tools. Don't work around that. (MeowDB/NiaDB gave Emma permission for the salon looks data already in the app; still no tool access to the site.)
- **Commercial guide sites** (PowerPyx, Dexerto, GTABase…): facts only, in our own words, no images.
- **Reddit, X and other social media** (Emma, 5 Dec 2026: "try social medias like reddit, x and more if you need to"): facts and locations only, in our own words, marked "(one source)" until a second source agrees; never their images. Reddit pages can be read through Firecrawl's Alexandria `scrapecreators` reddit provider.
- **YouTube**: only videos under the **Creative Commons Attribution** licence, as single frames grabbed while watching, never by downloading the video. See `docs/VIDEO-STILLS.md`.
- **Private site: bulk copying of pictures is allowed** (Emma, 29 Dec 2026: "you can bulk copy but usage is low right now", "we can always take them for the priv site"; said about GTABase's map photos). Pictures only, private repo and private site only, at the slow pace in the private repo's `jobs/`. The public guide keeps the no-scraping rule below, and sites that block tools stay blocked. The new team may start the big run (Emma, 29 Dec: "they can start the work"); plan: `docs/UPGRADE-PLAN.md`, how: `docs/PC-PHOTO-JOBS.md`.
- **Learn, then build it our way** (Emma, 6 Dec 2026: "learn from what others have and then build that info in in a transformed way that is better than theirs"): any GTA 6 site, MeowDB and gta6database included, may be studied for ideas, page structure, data fields and facts, which we then build into the app in our own form, better than theirs. No scraping or bulk extraction, no copied text, images or layouts; facts still need cross-checking under `docs/ACCURACY.md`. Sites that block tools (MeowDB, Fandom, ViMap, GTA Wiki) stay blocked: study them only through pages Emma opens or saves herself, never by working around the block.
- **Never** leaked or extracted game files (the one exception: the GTAVIMap positions above).

## Getting it right
Follow `docs/ACCURACY.md`: which source wins when they disagree (on-screen evidence first), log clashes in `docs/CONFLICTS.md`, mark single-source facts unconfirmed, only call a pin exact with a landmark, a two-landmark overlay within ~50 m or a still (and log it in `docs/pins-sources.json`), and run `node tools/check_accuracy.js` and `node tools/smoke.js` before every go-live. Several threads work at once: pull before each batch and stay in your lane (§6).

## Where the app lives
**This repo → GitHub Pages** (https://emmachilds98-wq.github.io/Demma-GTA/) is the only copy that's kept up to date. Push to `main`; `.github/workflows/pages.yml` deploys.

There's also an older Claude artifact copy ("GTA VI"). Since 3 Dec 2026 Emma has decided **not to update it**: its 512-file limit can't take more pictures. Don't sync to it or offer to, unless Emma brings it up or you find a workaround she agrees to (for example, the artifact loading its picture packs from the Pages site instead of bundling them).

## Adding video stills
Follow `docs/VIDEO-STILLS.md`. The registry is `tools/video-stills/stills.json`. `tools/video-stills/build_stills.py` regenerates the `op/y*.json` packs, `data/stills.js` and the credits paragraph. Don't hand-edit the generated parts.

## Checking a change
Once per batch, not per edit (HANDOFF §3 item 4). Run `node tools/check_accuracy.js` (data links, inventory, and chapters: default view clean at Chapter 2, browsing other chapters labelled and never touching saved progress) and `node tools/smoke.js` (every view at 420 px: console errors, missing files, overflow, pictures, map); both exit 1 if anything needs a look. Then serve the folder (`python3 -m http.server`) and open it with Playwright at a phone width (about 420 px):
- no console errors;
- the item you changed renders and its pictures open in the lightbox with the right credit;
- in the default view at Emma's chapter, anything from a later chapter carries its chapter label; picking another chapter on the chapter bar shows it and leaves her progress alone.

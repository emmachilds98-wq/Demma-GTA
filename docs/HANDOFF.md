# Handoff

*Written 4 Dec 2026, 17:30 UTC, at the end of the parallel-threads session (pins, content sweep, accuracy, photos, home screen). This is the one file to read first. Older entries, word for word, are in `docs/HISTORY.md`: look things up there by id when you need a method or a source.*

## 1. Emma and how she wants it done
- **Where she is**: Chapter 2, Ultimate Edition, next story mission **New Look** (Pearl House Hair Salon, Port Gellhorn). She plays passively and spares people.
- **Strict chapter gating**: nothing from Chapter 3 or later may show at Chapter 2: no names, pins, pictures or hints. `node tools/check_accuracy.js` checks it (map pins, every view, More pages, the home screen). It must say `0 problems at Ch 2` before any go-live.
- **Quality over saving tokens**: avoid waste, but don't make batches tiny or skip checks to save usage.
- **Commit per batch**: pull before each batch, commit and push each batch, add a short entry to the Log below (what she asked in her words, what changed, what was skipped), update section 2 if the state changed.
- **End every change to the app with /go-live** (commit, push to `main`, prove the Pages deploy ran and the live files match). A push alone isn't proof: deploys have gone missing or been cancelled by late duplicate pushes.
- **Style**: spoiler-light, UK English, compact on a phone (check at ~420 px), no blur or tap-to-reveal. Facts from guide sites in our own words. Single-source facts are marked unconfirmed.
- **Sources** (full rules in `CLAUDE.md` and `docs/ACCURACY.md`):
  - Allowed: GTA 6 Wiki (gta6wiki.wiki, credit "GTA 6 Wiki"), gtadb.org (CC BY 4.0), Mysteries of Leonida (CC BY 4.0), Rockstar's official media, YouTube for facts, places and pictures with each video credited; pictures only from videos under the **Creative Commons Attribution** licence, as single frames grabbed while watching (never download the video).
  - Facts only, no images: commercial guide sites (PowerPyx, Dexerto, GTABase…).
  - Never: MeowDB/NiaDB (beyond the salon looks data already in the app, used with permission), Fandom, ViMap, gta6database (waiting on their permission reply), How to Everything videos, leaked or extracted game files. GTA Wiki (gta.wiki) only from pages Emma saves by hand; don't fetch it.
- **Lanes when several threads run at once** (`docs/ACCURACY.md` §6): Pins own `GMAN`/`GRAND`/`pins-sources.json`; Pictures own `stills.json`, `op/` packs and the STILLS block; Content owns the data rows. On a merge conflict keep both sides' rows and re-run the check.

## 2. State on 4 Dec 2026
- **Live**: https://emmachilds98-wq.github.io/Demma-GTA/ serves `main` at `329c594` (the deploy for that merge succeeded; later commits on `main` are docs only). The cloud container can't reach github.io, so the last step of `tools/check_live.py` needs Emma's PC or her browser.
- **Size**: 1,473 items; 172 exact map pins, 41 shaded "no fixed spot" areas; 467 YouTube stills on 192 items from 95 CC BY videos; pictures coverage in `docs/COVERAGE.md` (141 finds/secrets/encounters, ~379 salon looks and ~121 shops still have no real picture).
- **Done this session** (details in `docs/HISTORY.md`):
  - **Home screen** redesign: next-mission card with chapter photo, who to play, Carry on / Mission details; Area buttons with counts of open things at your chapter; Go to shortcuts; the "Where are you in the story?" picker moved lower. Opens on first visit and from the top-bar brand (`#welcome`, `wDraw`).
  - **Accuracy rules**: `docs/ACCURACY.md`, `docs/CONFLICTS.md`, `docs/pins-sources.json`, `tools/check_accuracy.js`.
  - **Pins**: every existing pin checked against gtadb (o13 and g2 fixed, 12 made exact); all 24 gun shops placed; shops, salons, mod shops and garages p1 p2 p4 p5 placed from GTA 6 Wiki maps and gtadb tags; 28 finds and secrets that had no pin now have one. `placeOf()` no longer scatters exact pins.
  - **Content sweep** batches 1 to 3, all chapters so far up to 3: book swaps, Peewees billboards, knife flights, 10 secrets, encounters, YouTube guns/cars/loot, Chapter 1 missable clothes, Andy's jacket (`s12`), Alan's wife (`r55`), the burned man (`r56`), Shark Knife (`g46`). Later-chapter salons are never named at Chapter 2.
  - **Photos**: gtadb photos for 28 map places and 12 items (`pp/31.json`, `op/x4`/`x5`).
- **Merged on 4 Dec**: PRs #1 to #10 (Tomás' photo `c24`, 14 more pins, content sweep batch 4 with the 17 tattoo magazines `mt1`–`mt17`, the gun builder, this handover). Now 1,525 items, 199 exact pins, 41 areas; the three PRs' HANDOFF entries were moved to `docs/HISTORY.md`.
- **Not in git**: batch 20's 338 captured frames live only in the built-in browser's IndexedDB `ccgta21` on youtube.com on Emma's PC (see 3.2). Emma's local folder wasn't reachable when this was written: run `git status` there first and commit anything left.

## 3. What's left, by priority
1. ~~**Land the open PRs** #6 to #9~~ Done 4 Dec evening (see Log). Left from this step:: merge one at a time, resolve `docs/CONFLICTS.md` by keeping every row, run `node tools/check_accuracy.js`, check at 420 px (gun builder on Collect, tattoo magazines, Tomás' photo), then /go-live. Also delete the stale branch `claude/ecstatic-einstein-4crk6r` only if Emma agrees (fully superseded by `main`).
2. **Pictures, batch 20** (local desktop-app session on Emma's PC only: YouTube blocks cloud sessions). Open any youtube.com page in the built-in browser, read IndexedDB `ccgta21` and POST it to `tools/video-stills/receiver.py` in ~85-key slices (or fall back to the one-file download), pick frames, register them in `stills.json` with `licence_checked: "2026-12-04"`, run `build_stills.py`, /go-live. Plan: `tools/video-stills/batches/batch20-plan.json`. Targets and the extra CC BY videos not captured yet are in the "photos thread" entry of `docs/HISTORY.md`. **Next free names**: `ccgta22` / `gta-cc-frames-22.json`, plan `batch21-plan.json`.
3. **Content sweep, Chapters 4 and 5** (cloud is fine; Firecrawl reads YouTube transcripts and GTA 6 Wiki pages). Check `ENC`/`SECRETS`/`GOPS` for duplicates first. Also still thin: Brother To Brother (Yago 4) tips, Scarlet Sun's start, the unnamed Hamlet tattoo shop. Don't insert missions into `M` (ids are positional; it would shift Emma's ticks).
4. **Pins still estimated**: Pay 'n' Sprays ps4 ps6–ps14 ps17–ps19; most Vice City clothes shops, salons and tattoo shops; fences f1 f2 f5–f7; garages p3 p6–p8; mod shops o2 o3 o10 o11 o13 o14; gang operations; hs3 (candidate gtadb L2380 [-6946,170]); finds listed as "no place found yet" in HISTORY. Best next source: YouTube in-game map footage with the shop filter on. Every new exact pin gets a row in `docs/pins-sources.json` (118 older pins have none yet; the check lists them as info).
5. **Pictures still missing**: gun rows `w9 w11 w12 w29 w31 w32 w35 w37–w40`; finds `g5 g6 g7 g15 g17 g24`; car `d12`; most salon looks (no CC BY source shows past the starter menus; `d-a5lSo_VsQ`, captured in batch 20, is the last hope so far); the rest in `docs/COVERAGE.md`. Lucia's prologue pistol and Donnie's revolver have CC BY videos but no app item yet.
6. **Waiting on Emma** (don't chase): her hand-saved GTA Wiki pages; gta6database's permission reply; the weekly update sweep she was offered (unanswered); confirming Pearl House on New Look (settles `hs17`).

## 4. Open conflicts (`docs/CONFLICTS.md` has the detail)
Open, shown as unconfirmed in the app: Shark Knife spot (`g46`), Dirt Merchants (`o11`), Pearl House salon spot (`hs17`, Emma can settle it on New Look), Richardson Hunting Supplies (`n4`), Jackson Firearms (`n12`), Slinger Peacock Bay and Downtown (`ks2`, `ks4`), unnamed Hamlet tattoo shop, Southwind Pay 'n' Spray (`ps1`), egg-nest radio tower (`e64`), Vice City portal chapter (`e8`, moved to Ch 3), '74 Vamos spot (`v33`), SCOOP containers needing the Cut-off Tool (`v25`), Papa Audacity's start. On-screen evidence (a still or Emma's game) settles them.

## 5. Practical notes
- **Sessions**: local work runs in the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA` (loads `CLAUDE.md`, /stills-batch, /go-live and the `guide` preview server). Cloud sessions can do map, data, content and code work.
- **Cloud reach**: raw.githubusercontent.com (gtadb landmarks and photos) works with curl; gta6wiki.wiki, rockstargames.com, api.gtadb.org and github.io don't, but Firecrawl reads gta6wiki and YouTube pages.
- **Deploys**: GitHub delivered push events up to ~16 minutes late on 4 Dec, and late runs cancelled newer ones. `python3 tools/check_live.py --dispatch --wait` handles that.
- **YouTube ads** during capture: the script's own click on Skip is ignored; press it with a real click. Prefer short videos.
- **Emma's Downloads** has old capture files she can delete herself (`gta-cc-frames.json`, `-2` to `-6`, `cc-test-0XJyw.jpg`, `ccgta.jpg`, `ccgta-CdYIk_8AEC8-*.jpg`). Claude doesn't delete there.
- The old Claude artifact copy of the app is frozen on purpose; only this repo is updated.
- Rules, Windows setup and the stills pipeline: `docs/TAKEOVER-PLAN.md`, `docs/VIDEO-STILLS.md`. Design plan: `docs/PLAN.md`.

## Log (newest first)
Add one short entry per batch here. Entries before 4 Dec 2026 17:30 UTC are in `docs/HISTORY.md`.

- **4 Dec 2026, evening, PRs landed**: Emma: "continue on from last team". Merged #6, #7, #8, #9 and #10 into `main` in that order, keeping every row in `docs/CONFLICTS.md` and `docs/pins-sources.json`; `CATS` takes #9's Gun builder tab on top of #8's tattoo magazines. `check_accuracy.js`: 1,525 items, 199 exact pins, 41 areas, 0 problems at Ch 2. Checked at 420 px: gun builder, 15 tattoo magazines at Ch 2 (the two Ch 3 ones hidden), Tomás' photo card; no page errors. Stale branch `claude/ecstatic-einstein-4crk6r` left alone.
- **4 Dec 2026, handover**: Emma asked to put everything left into GitHub and write a handover for the next team. Moved the old HANDOFF to `docs/HISTORY.md`, wrote this file, rewrote `docs/NEXT-SESSION-PROMPT.md` as one prompt. Docs only, so no go-live.

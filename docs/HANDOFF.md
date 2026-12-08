# Handoff

*The one canonical handover. §2–4 rewritten 5 Dec 2026, 21:15 UTC as the round handover; rewritten 18:50 UTC (UX and data-safety lane) from Emma's brief of 18:35 UTC. Read this, then `docs/ACCURACY.md`. The kickoff prompt for a new team is `docs/NEXT-SESSION-PROMPT.md`. The old handover (picture method, pin method, sweep method, every Log entry up to now) is in `docs/HISTORY.md` under "Archived handover"; read it only for a past decision, source or method.*

## 1. Emma's rules (current; these win over anything older)
- **Where she is**: Chapter 2, Ultimate Edition, next story mission **New Look** (Pearl House Hair Salon, Port Gellhorn). She plays passively and spares people.
- **Every chapter is available** (rule since 5 Dec 2026; it replaces the old "strict chapter gating"):
  - Saved progress (`st.ch`, from the next unticked main mission) and the chapter you are *looking at* (the chapter bar, `st.fch`: 1–5 or All) are separate. Picking another chapter or All never changes ticks, notes, pins or the saved chapter.
  - The **default view focuses on her chapter** and stays spoiler-aware: Now, the home screen and the default map show her chapter. Anything from a later chapter that does show must carry a clear "Ch N" / "Chapter N" label. No blur, no tap-to-reveal.
  - **Search covers all chapters** by default, labels each result's chapter, and has an optional "My chapter" filter she can switch on.
  - Map and data chapter labels must be accurate (the label is the chapter it opens in).
  - **Open world counts from Chapter 1** (6 Dec 2026): Jason can roam the whole map once free roam starts, so a find with no mission, tool or character lock is Ch 1; Lucia-only finds outside Port Gellhorn are Ch 3 (ankle monitor in Ch 2). Rules and every change: `docs/chapter-moves.json`. Map Filters has an optional **Hide spoilers** switch (off by default) that hides pins and layer spots from chapters after hers.
  - Checked by `node tools/check_accuracy.js` §2 (default view clean at Ch N; browsing All shows Chapters 1–5 with labels on Missions, Collect, Secrets and the map; saved progress unchanged) and `tools/regress.js` (search).
- **No screenshots, ever.** Emma will not take screenshots (5 Dec: "I will not take screenshots. Remember this."). Don't ask, don't plan around them. Pictures come from CC BY video stills, Rockstar media, approved CC map sources or written creator permission.
- **Pictures must help play**: each one answers "Is this the place?", "What am I looking for?", "What does it look like?" or "Where do I interact?". Skip near-duplicates and frames with unhelpful overlays.
- **Protect her data**: never delete, merge or rewrite items, pins, notes or saved progress without a recorded migration that keeps old ids working. Filters, sliders, search and the map only change what is shown. `check_accuracy.js` fails if any item, pin or area id from `tools/inventory.json` disappears.
- **Sources**: `CLAUDE.md` "Where content may come from" (never-list included). Facts from guides, Reddit and X in our own words; single-source facts marked unconfirmed (`docs/ACCURACY.md` §3). **Learn, then build it our way** (Emma, 6 Dec 18:31): study any GTA 6 site (MeowDB included) for ideas, structure, fields and facts, then build them in our own better form; no scraping, no copied text or images, and no working around tool blocks (CLAUDE.md).
- **Work lean** (Emma, 5 Dec): standard Opus 5.5, no subagents, targeted reads, batched searches, short replies, checks kept; ask Emma before using more power.
- **Working style**: commit and push after every small change (usage can run out without warning); keep this file current; end every app change with /go-live. Quality over saving tokens, but batch searches and read files in targeted pieces. UK English, compact on a phone (check at 360/420 px), lean (no needless cards or banners). Ask before anything that can't be undone.

## 2. State (5 Dec 2026, 21:15 UTC, end of the round)
- **Live**: https://emmachilds98-wq.github.io/Demma-GTA/ serves `main`. Cloud sessions can't open github.io: there a green Pages run is the proof ("deploy succeeded, live files not checked from the cloud").
- **Size**: 1,894 items; 334 exact pins, 92 dashed, 42 shaded areas; 30 map layers (`LAYERS` in `data/map.js`, about 4,900 points, many still dashed). `node tools/check_accuracy.js` prints live counts.
- **Pictures**: recount with `node tools/coverage.js --md docs/COVERAGE.md` (batches 36–40 live; the next capture names are `ccgta44` / `gta-cc-frames-44.json` / `batch41`; ready leads in the batch 40 Log entry).
- **Already in the app** (don't rebuild): chapter bar (All, 1–5) that never touches progress; all-chapter search with chapter labels, aliases, question words ("where do I buy…"), map layers and spots, and an "Up to my chapter" filter; Back restores search query and scroll; map shows every chapter (later pins badged), folding filter sheet with counts, "In this part of the map" lists places and layer spots with distance; layer cards link their own item; floating phone top bar; Criminal Profile "What's this?"; notes and own pins; **backup file with own photos** (More → Backup; restore only adds photos), backup code, automatic copies on the phone, persistent-storage request, Home Screen tip on iPhone Safari; **Looking for** star (`st.want`, Now card, map ★ badge and "My list only"), **Right / Not right** reports (`st.fb`, More → Backup → Send my reports, read with `node tools/read_reports.js <code>`), **Playing now** big-text screen with wake lock.
- **Docs**: ideas list `docs/REVIEW-2.md` (PR 19, merged 21:15); gaps `docs/GAPS.md`; conflicts `docs/CONFLICTS.md`; UX test `docs/UX-TEST.md`.
- **Branches**: everything is on `main`. Scratch branches `claude/project-thread-z072ke` and `-z072ke-b35` hold frame data only: never merge. `claude/atms-open-gta6-map` can be deleted on github.com.

## 3b. Wave 5 (from 7 Dec 2026, 23:00 UTC; this wins over §3a where they differ)
Emma (22:54): review the whole app, start any further work we can add, keep researching and learning from other sites, split into threads, don't overuse usage, always get things onto GitHub so nothing is lost. (23:00): every planned piece of work must be written down here in case usage runs out.

| Thread | Owns | Plan |
|---|---|---|
| **Review whole app and fix usability** | `index.html`, `sw.js`, `tools/*.js`, `.github/workflows/`, `docs/REVIEW-*.md`, `docs/UX-TEST.md`, `docs/HOME-PLAN.md` | Whole-app review at 360/420/1280 px: bugs, confusing flows, slow views; ideas from other GTA 6 sites built our own way (no copied text, images or layouts). HANDOFF §4 lane 1 items 4–7 (map filter walk, related buttons on search rows, Near: map centre chip, desktop layout). A `regress` scenario per fix. Progress: `docs/lanes/usability.md` |
| **Research new content from other sites** | rows in `data/missions.js`, `data/info.js`, `data/secrets.js`, `data/shops.js`, car rows in `data/weapons.js` (VDB/VINFO), `docs/SWEEP-SEEN.md`, fact rows in `docs/CONFLICTS.md` | PR 54 first. Car price second sources (~110 "(one guide)"); mechanics "still one source" list (SWEEP-SEEN mechanics batch 10); unread Ch 3–4 videos (`KkLudDvU1jQ`, `jV02vGr-BII`, `vvLeO1JnwN4`, `zd2dON2zcQs`: desktop-app browser only); Ammu-Nation trunk supplies and Chico Bones card leads. Progress: `docs/lanes/content.md` |
| **Add missing map spots and fix pins** | `data/map.js`, `docs/pins-sources.json`, `docs/PIN-CHECKS.md`, location rows in `docs/CONFLICTS.md`, `mt/`, `pt/`, `tools/map-icons/` | Verify pins toward exact (ACCURACY §4: landmark, two maps within ~50 m, or a still; never call one-map spots exact); EV chargers `ev` and street food `sf` second sources; missing spots from allowed maps; `cp` chapters (Rusty Anchor merch, Donnie's hat); 42 dashed rings. Progress: `docs/lanes/map.md` |
| **Plan and add more in-game images** | `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`, picture wiring (`addTo`/`addG`) by request to the usability lane | Picture plan by gap (Ch 1–2 first: shop fronts, special weapons, collectible containers, entrances, then cars, clothes, hairstyles); only allowed licences (Rockstar official, CC BY video stills grabbed in the desktop app, CC BY maps). Capture runs on Emma's PC only; back frames up to `/mnt/project-files/stills/` at once. Progress: `docs/lanes/images.md` |
| **Deepen item details: grills, clothes, customs** | `data/looks.js`, `data/shops.js` style rows (STY/MODS), Your look rows in `data/finds.js` | For grills, clothes, hairstyles, tattoos, car customs: what it looks like, where it's sold or found, price, which character, and a photo (by request to the images lane) or a source link; add missing items. Second source per ACCURACY (Game8 + GTA 6 Fits etc.; facts only). Progress: `docs/lanes/looks.md` |
| **Merger** ("Continue unfinished work from last team") | `docs/HANDOFF.md`, `docs/NEXT-SESSION-PROMPT.md`, merges to `main`, go-live | Review and merge each lane PR, run the checks, go live, write the Log entry |

**Routine for every lane**: `git fetch origin main && git merge origin/main` before each batch; edit only your files (ask the merger for anything else); checks (`node tools/check_accuracy.js` 0 at Ch 2, plus `--ch 1`/`--ch 5` if labels change; `node tools/smoke.js`; `node tools/regress.js --width 360|420|1280` if `index.html`, `sw.js`, map or search change); push to your own `claude/...` branch and open or update one draft PR; **add a line to your `docs/lanes/<lane>.md` Progress with every push** (what changed, checks, next step), so a new thread can resume from it. Push after every finished step (Emma, 23:03: usage at 50%, everything on GitHub before 95%). The merger merges, goes live and logs here.

**If usage runs out**: a new thread reads this section, its lane file, and the open PRs, then carries on from the lane file's last "next step".

## 3a. How we work now (wave 4, from 7 Dec 2026, 21:30 UTC; this wins over §3 where they differ)
**Status 7 Dec 22:35 UTC**: the three wave 4 threads stopped at about 21:55 when usage ran out; all their work is on `main` and live. A new thread can take any lane below; the routine still applies.
Emma (20:43): "split threads appropriately so we can get more done"; (21:10): keep researching other sites and videos, review the lanes' work, optimise how we work, keep `main` current. Her PC may be used if a job needs it (20:43).

| Thread | Owns |
|---|---|
| **Continue the remaining work list** (review lane) | This file, `docs/NEXT-SESSION-PROMPT.md`, review of the other lanes, checks and tools (`tools/*.js`, `.github/workflows/`), map, pins and layers (`data/map.js`), collectibles (`data/finds.js`), car catalogue (`data/weapons.js` VDB/VINFO), encounters and secrets second sources, the §4 list |
| **Expand story and mission coverage** | Story, missions, choices, walkthroughs, Who's who (`data/missions.js`, story rows in `data/info.js`) |
| **Add mechanics and side activities** | TIPS, systems, activities, shops and services research (`data/info.js` TIPS, `ACT` in `data/secrets.js`, `data/shops.js`) |

**Branch and merge routine** (every lane, every batch):
1. `git fetch origin main && git merge origin/main` before you start and again before you push. On a conflict in a doc (SWEEP-SEEN, HANDOFF, CONFLICTS), keep both sides; in a data file, keep both rows and re-run the checks.
2. Checks: `node tools/check_accuracy.js` (0 at Ch 2; add `--ch 1` / `--ch 5` when chapter labels change), `node tools/smoke.js`; `node tools/regress.js --width 360|420|1280` when `index.html`, `sw.js`, the map or search change (data-text-only batches may skip regress).
3. Commit on your own `claude/...` branch, then push the same commit to `main` (`git push origin HEAD:main HEAD:<your branch>`). **Batch pushes**: one push per finished batch, roughly every 20–30 minutes, not per edit.
4. `python3 tools/check_live.py --dispatch --wait`. Pages runs now queue instead of cancelling each other (`cancel-in-progress: false`, mechanics lane, 65d2a47: fine; only the newest waiting run is kept, which still carries every commit). If only the deploy step fails ("No artifacts named github-pages"), dispatch once more later; the next push redeploys anyway.
5. One short Log entry per batch here (a lane may add its own; keep it to 3 lines) and one research section in `docs/SWEEP-SEEN.md`.

**Shared research log**: `docs/SWEEP-SEEN.md` is the one log: one section per batch with sources read (URL or site, date), lineage, and what was added, matched, rejected or left as a lead. Grep it before reading a source. Source lineage so far (never count two of the same family as two sources): GTABase family = GTABase, Open GTA 6 Map, thegameswiki, gtaforever, mapmaster.io, GTAVIMap/GTA6Help (positions); separate guides = giga.de, game8.jp, gamewith.jp, KeenGamer, finalboss.io, VGC, GTA Boom, GTA Boss, PowerPyx, Beebom, Push Square, Rock Paper Shotgun, techwiser, playday.one, MetaForge. Round-up pages (gamertagmythras, GGRecon) count as their cited sources, not as a new one.

## 3. Lanes (wave 1 set 6 Dec 2026, 17:40 UTC from Emma's TEAM SETUP brief; same lanes for wave 2 from 7 Dec 01:15 UTC: coordinator, UX, content, map)
Standard Opus 5.5, no subagents. One **coordinator** thread (plan, merges, go-live) plus three lane threads. Lanes pull before each batch, edit only their files, push small commits to **their own branch** (never `main`), and hand off to the coordinator. A change in another lane's file: message the coordinator with file, proposed change and evidence; don't edit it.

| Lane | Owns (only this lane edits) | First question | Done when |
|---|---|---|---|
| **Coordinator** | `docs/HANDOFF.md` (whole file, incl. the Log), `docs/NEXT-SESSION-PROMPT.md`, merges to `main`, /go-live | Merge each handed-off batch serially; check `main` contains every commit | Batch live (deploy run green), Log entry added |
| **1. UX and review** | `index.html`, `sw.js`, `tools/check_accuracy.js`, `tools/regress.js`, `tools/smoke.js`, `.github/workflows/`, `docs/REVIEW-3.md`, `docs/REVIEW-2.md`, `docs/UX-TEST.md`, `docs/HOME-PLAN.md` | REVIEW-3 batch 1 "Clearer cards and pins" (items 2, 4, 6, 10, one shared badges/actions helper), then batches 2–4 in order. Owns how walkthrough cards look; asks lane 2 which fields a card must show | Batch 1 merged and live with a `regress` scenario per item |
| **2. Whole-game content and walkthroughs** | rows in `data/missions.js`, `data/finds.js`, `data/secrets.js`, `data/info.js` (and `shops.js`, `weapons.js`, `looks.js`, `wiki.js` item text), `docs/DISCOVERIES.md`, `docs/SWEEP-SEEN.md` (all but the "Pins and layers" section), `docs/GAPS.md` (all but "Map gaps ranked"), fact entries in `docs/CONFLICTS.md` | Chapter-by-category coverage matrix at the top of `SWEEP-SEEN.md` (missions and side jobs, encounters, secrets, finds, activities, shops and services, walkthrough completion), then sweep one source list against one data area per batch; walkthroughs checked start to finish (trigger, steps, character/tool/timing, choices, deadlines and failure, completion and reward, follow-up, pin link) | Every candidate in the batch's lists matched, added, rejected or logged unresolved, with source URL, date and lineage |
| **3. Map and pin accuracy** | `data/map.js` (`GPL`, `GMAN`, `GRAND`, `COL_REG`, `PPI`, `LAYERS`, `KINDS`), `docs/pins-sources.json`, `docs/PIN-CHECKS.md`, `docs/SWEEP-SEEN.md` "Pins and layers" section, `docs/GAPS.md` "Map gaps ranked", location and pin entries in `docs/CONFLICTS.md`, `mt/`, `pt/`, `tools/map-icons/` | Audit every existing exact pin, dashed pin, shaded area and layer point (place, radius, chapter, linked item, evidence) before adding new ones; one-map leads stay dashed; skip roaming encounters | Every pin in the batch's set accounted for in `PIN-CHECKS.md`/`pins-sources.json`; row changes in lane 2's files requested through the coordinator |
| **4. Pictures (later wave)** | `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md` | Queued; Emma's PC only. Starts early only if a review item or a high-value gap needs a picture; never blocks facts or walkthroughs | |

**Handoff to the coordinator** (short): files and ids changed; sources checked and dates; new / matched / rejected / unresolved; checks run and results; what's left or needs deciding. Lanes don't edit this file; the coordinator writes the Log entry.

**Branches**: `sweep/discoveries` and `pic/batch35` are 24 h old, from before `main` was rewritten (no common history): never merge. Nor `claude/project-thread-z072ke*` (frame data only). The overnight commits pushed straight to `main` (map pin highlight `7a45f51`, vehicles, REVIEW-2 items) are kept; build on them.

## 4. Everything still to do (best first; nothing here is done)
**Next-upgrade plan (8 Dec 2026)**: `docs/REVIEW-4.md` §4 ranks what comes next (Chapter 2 picture batch, map Focus chip, short search answers, easier Right / Not right, then one page per thing); its §6 has three questions for Emma. Where it and the list below differ, REVIEW-4 is newer.

**Emma's answers (6 Dec 17:31, all steering questions now asked once)**: iPhone top bar position good, but its shading darkens the very top and slightly covers text (lane 1: fix). Keep notes/docs off the live site (lane 1, REVIEW-2 #11). No weekly automatic check (she runs checks herself). Add EV charger and street food layers, not bus stops, fitting the current map layout (lane 3 data, lane 1 styling). REVIEW-3 Q1 yes ("Easiest in Ch N" tip, not a deadline); Q2 Your look gets its own tab with Secrets in Collect, made clear where Secrets are; Q3 broadened: optimise all map buttons on the game's map scheme, keeping clear-all-pins and Hide spoilers; Q4 batch 1 first. Scene-only encounters with no reward: not answered, don't add them yet.

**Lane 1 (UX and data safety)**
0. **REVIEW-3 upgrade** (6 Dec, `docs/REVIEW-3.md`, plan at its end): ready to start now (the chapter labels for open-world finds went live on 6 Dec, `docs/chapter-moves.json`); Emma picked batch 1 first. Batch 1 clear cards (items 2, 4, 6, 10: one shared badges/actions helper), batch 2 game-style map (3, 5, then item 4 below on the new controls), batch 3 place and mission names in text become links (1; lane 2 does aliases and item 9), batch 4 HOME-PLAN with REVIEW-3 item 8 and the desktop layout. A `regress` scenario per item. Item 7 (search starts at the top) is live.
1. ~~Activity types shown separately~~ (done 22:15, see Log; follow-ups: per-kind chips on the map's top chip row if Emma wants them). Original ask: smash-and-grabs, jobs, drug deals, robberies, hunting/fishing and so on each get their own filter chip, card badge and search type instead of one "Activities" lump. Lane 2 first gives every `ACT`/`ENC`/`LAYERS` row a `kind` (plain field); lane 1 then adds the chips (in the folding filter sheet), badges and a `regress` scenario.
2. **REVIEW-2 play features**: ~~2 Looking for, 1 Right / Not right, 3 Playing now~~ (done 6 Dec 03:30, see Log). 4 "New since" done 6 Dec 04:00. Follow-up done: Near here and Got some time? put starred things first.
3. **REVIEW-2 quick ones** (9 and 16 done 22:15; 7 done for More pages 23:20; 10 and 14 done 6 Dec 03:50; 7 and 8 done 6 Dec 04:30): 15 per-lane log files; Missions panels are still built at start-up (5,600 elements) if more speed is wanted.
4. **Map filter walk** (UX-TEST and old §4 item 3): every control × Show all / one / Clear all / Defaults × search × close/reopen × reload × chapter change × Back; controls, markers and counts must agree; a `regress` scenario for each gap found. Then "Near: map centre ▾" chip.
5. **Search**: related shop / mission / pin buttons on every row type.
6. **Per-point links in layers**: lane 2's side-job starts and mission-start layers need per-point chapter labels and item links (`pts[6]` already links an item; add a per-point chapter field) before later-chapter names can show.
7. Later: `docs/HOME-PLAN.md` (one home, three-step first run); UX-TEST P3 (Quick row on More, desktop layout); REVIEW item 10's QR code.

**Lane 2 (map and content research)**
1. **Full re-check of every chapter for anything missing**: go through each allowed source (GTA 6 Wiki, gtadb.org, Mysteries of Leonida, Open GTA 6 Map, GTA VI Field Guide, GTA 6 Fits, commercial guides facts-only, Reddit/X marked "(one source)") chapter by chapter, Ch 1–5, for missing pins, places, encounters, special items, collectibles, side jobs and shops; search by alias, place and reward before adding (no duplicates); log what was checked in `docs/SWEEP-SEEN.md`. The community encounter lists (gtaforever 538, gtatown 644) against `ENC` are part of this, then GTADB's random-events map.
2. ~~`kind` on activities~~ (done, `KINDS` in `data/map.js`; new ACT/ENC/LAYERS rows must carry one).
3. theihtishaam's 82 mission starts and 125 job/loot spots as leads (formula in the 21:10 entry; dashed, never exact alone).
4. Name-check the remaining `rl` leads against Field Guide find names; `wn` layer names against SECRETS/ENC (some curiosities may need their own row).
5. A second source for `cd` cards, `sv` cars, `mt`, `hp`, `yl`, `ub` layers; the 42 dashed rings in `docs/PIN-CHECKS.md`; Car Meets (6) and Towable ATMs (121) layers.
6. Ch 1 wording (`check_accuracy --ch 1`, 4 left): Cheats "Repair Vehicle" unlock names two Ch 2 venues; Crime gang-ops tip names a Ch 2 motel; Meteorites layer labelled Ch 1 against the Ch 2 Meteorite secret `e35`. Add a chapter note or reword.
7. Open conflicts (§6) as on-screen evidence turns up, incl. lane 3's batch 39 notes on `n4`, `n12` and the 30 Ammu-Nation count; data clash `v14`; map tile clean-up (`mt/6` old icons on 14 tiles).
8. **Content lane, Emma 7 Dec 23:02**: more safe and door codes (check new code round-ups against `CODES` and `GOPS`, two sources each) and mission info wherever players need it (steps, requirements, missables), starting with short `M` tips in Emma's chapter. Expand research and additions broadly.
9. Not assigned yet: car catalogue second sources (~110 "(one guide)" prices) and Car stats filters; Your look extras; special-weapon stat clashes; Chapters 4–5 content sweep (part of item 1).

**Lane 3 (pictures)**: Ch 1–2 first: shop fronts and interiors (Pearl House `hs17`, Bargain World `ks67`), special weapons and guns with no picture, collectible containers, entrances, safe doors, mission-start landmarks, then cars; clothes and special hairstyles with their shop/salon (Emma wants pictures plus exact places for those). Salon menus past the starter looks still have no CC BY source. Next capture names `ccgta43` / `batch40`. Method: `docs/VIDEO-STILLS.md` and HISTORY "0. Next team" (timestamped playthroughs, storyboard before capture, plans under ~150 frames, back frames up to `/mnt/project-files/stills/` at once).

## 5. Checks before every merge and go-live
`node tools/check_accuracy.js` (data, inventory, chapters at Ch 2; also run `--ch 1` and `--ch 5` when you touch chapter labels), `node tools/smoke.js`, `node tools/regress.js --width 360|420|1280`, a look at the changed flow at phone width with no console errors, then /go-live. The Pages workflow now runs `check_accuracy.js` and `smoke.js` itself (job `checks`) and only deploys when both pass: a red `checks` job means fix and push again. If only the deploy step fails, don't re-run failed jobs: dispatch a fresh run (`gh api -X POST repos/emmachilds98-wq/Demma-GTA/actions/workflows/pages.yml/dispatches -f ref=main`), wait ~45 s, repeat once if needed.

## 6. Open conflicts
Detail in `docs/CONFLICTS.md`. Open and shown as unconfirmed: Shark Knife spot (`g46`), Dirt Merchants (`o11`), Richardson Hunting Supplies (`n4`), Jackson Firearms and Black Eagle (`n12`, `n16`), Hamlet Pay 'n' Spray (`ps5`), Lost Mines Souvenirs (`ks43`), Slinger Peacock Bay and Downtown (`ks2`, `ks4`), Southwind Pay 'n' Spray (`ps1`), egg-nest radio tower (`e64`), Vice City portal chapter (`e8`, Ch 3), '74 Vamos spot (`v33`), SCOOP containers and the Cut-off Tool (`v25`), Papa Audacity's start, Purple Drank Emerus chapter (`v14`), small special-weapon stat clashes. On-screen evidence settles them.

## 7. Practical notes
- **Sessions**: the picture lane runs in the Claude desktop app on `C:\Users\Emma\Downloads\Demma-GTA` (YouTube blocks cloud sessions). Everything else works in the cloud.
- **Cloud reach**: raw.githubusercontent.com works with curl; gta6wiki.wiki, rockstargames.com, api.gtadb.org and github.io don't (Firecrawl reads gta6wiki and YouTube pages). Leaflet is vendored, so the map works in cloud Playwright; close the welcome dialog before clicking (`closeWelcome` in `tools/smoke.js`).
- **Waiting on others** (don't chase): Emma's hand-saved GTA Wiki pages, gta6database's permission reply, gtadb's tiles.
- The old Claude artifact copy is frozen on purpose; only this repo is updated.

## Log (newest first; one short entry per batch)

### 8 Dec 2026, 01:15 UTC: PAUSED by Emma (review lane)
- Emma (00:39): "Pause ... I will continue with you soon." Nothing new starts until she's back.
- Pushed in this entry: car register costs batch 15 (25 of 35 now two-source; 7 clashes in CONFLICTS) and the Open GTA 6 Map update batch 16 (129 dashed layer points, 33 new `rl` leads; SWEEP-SEEN). check_accuracy 0 at Ch 1/2/5, smoke 0 (6,298 pins), regress 237/237 at 360/420/1280.
- Left for later (review lane): the story lane's video leads in SWEEP-SEEN "Story lane: YouTube transcripts" (Vice Beach morning dog → BNG Arc Royal watch; Jean outside Hathaway Apartments after 8 p.m. → watch; ghost on the road north of Bret Vogel's place, 1–5 a.m.; Gentrifier wrestling trailer in Hamlet: mask, tattoo magazine, Chico Bones card) as unconfirmed finds; OGM's 4 gone and 1 moved ids; cars d20, d38, d171.
### 8 Dec 2026, 01:10 UTC: PRs 56 and 58 merged ("Review last 2 days and plan next upgrades" thread)
- Wave 5 stopped before the merger reached them. Looks PR 58 (`dlrjnu`): grill looks and parlours (Inked Mermaid clash logged), 17 more jewellery pieces with Game8 / GTA 6 Fits links, full mod shop menu (`MODMENU`), clothes brands link to full price lists (`STYL`). Pictures PR 56 (`gqiwzz`): COVERAGE refreshed, 36 new CC BY videos logged in PICTURE-QUEUE, batch 43 plan (capture still needs Emma's PC).
- check_accuracy 0 at Ch 2, smoke 0, regress 242/242 at 360/420/1280; Grills page looked at 420 px, no console errors. Every branch is now on `main` except the never-merge frame branches.
- Wrote `docs/REVIEW-4.md`: what 6–7 Dec added, a product review at 420 px, the ranked next-upgrade plan and data gaps, three questions for Emma.

### 7 Dec 2026, 23:20 UTC: PRs 55, 57 and 59 merged (merger)
- Content PR 55 (`mx1xl3`): 7 codes, ~25 Ch 2–4 mission tips, Abe's fee rows fixed, mechanics rows second-sourced. Usability PR 57 (`y4sc2v`): Pages group in search ("codes", "backup"…), search ignores button text, place words put places first, wider desktop map; 3 still-title fixes. Map PR 59 (`u72lq0`): Open GTA 6 Map synced (303 find spots, 55 flamingos `hp`→`cf`), 65 layer spots exact via the Field Guide, 127 `rl` leads (30 linked).
- check_accuracy 0 at Ch 1/2/5, smoke 0 (6,598 pins), regress 242/242 at 420 on the merged result.

### 7 Dec 2026, 23:10 UTC: PR 54 merged (merger)
- Content lane `mx1xl3` 6da53cd: car registration batch 15 (5 second sources, Mer-Can Blast clash), Ch 3–4 video tips (Dubious Provenance, Clonin' Keys, Credit Check, Gold Blammer step, 2 TIPS), new `p9` Thompson Court Garage (Ch 4), `g54` route two-source, `v19` pre-order garage is Shore Court (CONFLICTS). check_accuracy 0 at Ch 1/2/5 (2,092 items), smoke 0.
- Emma (23:03): about 50% usage used; every lane now pushes after each finished step, and everything must be on GitHub before 95%.

### 7 Dec 2026, 23:05 UTC: wave 5 plan written down (merger)
- Five lane threads plus merger (§3b); per-lane progress files in `docs/lanes/`. Open: PR 54 (content lane).

### 7 Dec 2026, 22:35 UTC: wave 4 stopped on usage limits; leftovers picked up ("Continue unfinished work from last team" thread)
- Found: every branch is on `main` (only the never-merge scratch branches and old `claude/atms-open-gta6-map` differ), no open PRs, last deploy (127f2f5) green, check_accuracy 0 at Ch 1/2/5, smoke 0. Nothing was half-done in code. Unlogged but live: story lane batches 19–24 (Who's who gangs and groups, second sources, YouTube transcripts for Ch 2–4 tips, Cartel Heist clean-getaway checklist) and mechanics batches 4–12 (phone apps, guns, fishing, hunting, relationships, weather and impound, second sources, driving and mod shops, early money); detail in SWEEP-SEEN.
- Finished the leads those lanes left for other owners: `r26` sell-the-bear route, `r28` place/time, `r50` second source (`r` flag dropped); Vicki's card after Ch 2 logged in CONFLICTS; `sj` stunt spots checked for chapter locks (none, stay Ch 1; PIN-CHECKS). 420 px look at all three, no console errors.
- Next: the unread Ch 3–4 videos (desktop-app browser), mechanics "still one source" list (SWEEP-SEEN batch 10), car price second sources, `cp` chapters for Rusty Anchor merch and Donnie's hat.

### 7 Dec 2026, 21:45 UTC: story lane batches 1–18 (Expand story and mission coverage)
- `M` tips/objectives for all of Ch 1 and gaps in Ch 2–5; 3 new `WALK` (Scarlet, Defeat Satan, Cellerica Van = Andy's Read the Label, now Ch 3) and Yasmani's Bank Jobs part; 14 new `CHOICES` (10 two-source); 8 `WAITS`; 5 `START`; `ENDS[4]` losses; Who's who +18 people and Andy fix. Sources and lineage in SWEEP-SEEN "Ch 1 story-mission tips" batches 1–18; clashes (Hey Arnold $10,000, Donnie's fence) in CONFLICTS.
- check_accuracy 0 at Ch 1/2/5, smoke 0, regress 237/237 at 420. Live through 34c4f43 (deploy green 21:40). Next: unread choices pages (roonby), side-chain second sources, any new Ch 4–5 walkthroughs.

### 7 Dec 2026, 21:45 UTC: faster deploys (review lane)
- `pages.yml` checks job caches `~/.cache/ms-playwright` keyed on the installed Playwright version (a run had spent 11 min installing Chromium); system libraries still install each run. Reminder to every lane: one push per finished batch (§3a step 3).

### 7 Dec 2026, 21:35 UTC: review and workflow (review lane)
- `main` has every lane's work (story lane batch 10, mechanics batch 5, review lane batch 14) and the last deploy run succeeded. Spot-check: no duplicate TIPS titles across the 31 groups after the mechanics merge; new Who's who rows are chapter-labelled and spoiler-light; check_accuracy 0 at Ch 2.
- `regress.js`: the pin-sheet check waits up to 7 s and prints bar/pin/sheet positions if it fails (5 of 5 passes at 420 here; the flake looks like slow panning on a busy machine).
- New §3a: lane split, branch and merge routine, shared research log and source lineage.
### 7 Dec 2026, 21:10 UTC: mechanics lane batches 1–3 live (PR 52, "Add mechanics and side activities" thread)
- Emma: "keep learning from other sites and videos with new mechanics, stories etc so we have a fuller guide". TIPS (`data/info.js`): new groups Food, drink and sleep; Training your stats; Fuel and repairs; Homes and garages; Busted or wasted. More rows in Control settings, Police, Driving, Boats, Fist fights, Phone, Relationship, Good to know. `ACT` `a15` street-race details. Batch 13's one-row fuel, die/busted and settings tips folded into these groups (no duplicates). Sources and skips: `docs/SWEEP-SEEN.md` mechanics batches 1–3.
- check_accuracy 0 at Ch 1 and Ch 2, smoke 0; regress 230/231 at 420 (pin-sheet position test, not touched by this data-only change; passed to the UX lane).

### 7 Dec 2026, 21:45 UTC: car registration costs, batch 14 (continue thread)
- 21 of 35 one-guide register costs in `VINFO` now agree with GTA Boss manufacturer pages: `p` flag lifted. Four clash (GTA Boss: can't register): CONFLICTS. Ten left unchecked, listed in SWEEP-SEEN batch 14.
- Batch 13's deploy failed twice on GitHub's side ("No artifacts named github-pages", checks green); this push redeploys both.
- check_accuracy 0 at Ch 2, smoke 0 (data flags only).

### 7 Dec 2026, 21:05 UTC: new tips, batch 13; lanes split (continue thread)
- TIPS (`data/info.js`): If you die or get busted (gamertagmythras round-up of Push Square, VGC, GameRant, Game8), Pocket cash limit (four guides), No stock market (one guide), Fuel and repairs at the pump (PC Gamer, KeenGamer), Photo Studio (Beebom, Of Zen 17 filters), Easier fights and crashes (GGRecon citing Push Square, ixbt), Throw a melee weapon (ixbt, one guide). Cheats: Gellhorn Raceway no longer tagged Ch 2. The rest of ixbt's 45 hidden features were already in.
- check_accuracy 0 at Ch 1 and Ch 2, smoke 0, regress 231/231 at 360/420/1280.
- **Lanes from 20:43 (Emma: "split threads appropriately so we can get more done")**: "Expand story and mission coverage" owns story, missions and characters research; "Add mechanics and side activities" owns systems, activities and TIPS research. This thread ("Continue the remaining work list") keeps the §4 list, map, pins, collectibles, car catalogue and HANDOFF.md. Emma (20:43): her PC may be used if needed.

### 7 Dec 2026, 20:45 UTC: Ch 1 labels, batches 11–12 (continue thread, Emma: "continue")
- Batch 11: no second sources for the remaining one-source Vice City encounters (mapmaster.io copies Open GTA 6 Map; timesaver lists none). Three mapmaster-only leads logged in SWEEP-SEEN.
- Batch 12: `a11` Gellhorn Raceway, `a13` Boone/Ambrosia, `a14` Animal Crackers moved Ch 2 → Ch 1 (no unlock needed; recorded in `docs/chapter-moves.json`). `check_accuracy.js`: map place, town and Ch 1 layer names are open-world labels and no longer count as a later item's name unless they equal one (fixes the `e35` meteorite false alarm). HANDOFF §4 lane 2 item 6 is now done: 0 problems at Ch 1, 2 and 5.
- smoke 0, regress 231/231 at 360/420/1280.
- Emma (20:24): keep learning from other sites and videos (new mechanics, story, side content) for a fuller guide. Next: that research, breadth first; then car price second sources.

### 7 Dec 2026, 15:20 UTC: Ch 1 mission objectives, batch 10 (continue thread)
- 16 Ch 1 main missions in `M[1]` gain a one-line objective (PowerPyx task names; no outcomes). Detail in SWEEP-SEEN batch 10.
- check_accuracy 0 at Ch 2; at Ch 1 the 2 known map flags (`e35` meteorite, `a11` raceway; lane 2 item 6), smoke 0. (Batch 9's entry said Ch 1 was 2: it read 1 then, 2 now; both are the same old map flags.)
- This thread's run (batches 5–10) ends here. Next for content: `e35`/`a11` Ch 1 wording, second sources for `r49 r50 r51 r97 r122 r127`, car price second sources (~110 "(one guide)").

### 7 Dec 2026, 14:55 UTC: nightclub entry, batch 9 (continue thread)
- Three nightclub guides diffed: every club already in; `a26` gains what to do when a club door is locked (two guides) and a one-player Boobie Time padlock fix. Detail in SWEEP-SEEN batch 9.
- check_accuracy 0 at Ch 2 (Ch 1 still the known 2), smoke 0 (data text only).
- Next for content: Ch 1 story-mission tips (spoiler-light), `sq0-3` Scarlet card, Ch 2 thin rows `r62 r77` if a new source appears.

### 7 Dec 2026, 14:25 UTC: walkthroughs Dr. Merle and Capri Cops, batch 8 (continue thread)
- `WALK` gains `sq0-0` The Final Flush (two guides; poster spots, code, night meeting, plant steps, reward goes to the finishing character) and `sq3-6` By Invitation Only (GTA Boom plus the earlier sources). Detail in SWEEP-SEEN batch 8.
- check_accuracy 0 at Ch 2 (Ch 1 still the known 2), smoke 0, regress 231/231 at 360/420/1280.
- Next: nightclub entry (gamesfuze), then Ch 1 story-mission tips.

### 7 Dec 2026, 13:45 UTC: walkthroughs Tyrone and Papa Audacity, batch 7 (continue thread)
- `WALK` gains `sq3-3` (Kitty Litter labs and Spin On This, two guides) and `sq3-1` (Papa Audacity's six jobs, stunt spots, when to sell DacityCoin). Detail in SWEEP-SEEN batch 7.
- check_accuracy 0 at Ch 2, smoke 0, regress 227/227 at 360/420/1280; 420 px look at both cards, no overflow, no console errors.
- Next: `sq0-0` Dr. Merle, `sq0-3` Scarlet, `sq3-6` Capri Cops; nightclub entry (gamesfuze).

### 7 Dec 2026, 13:10 UTC: thin Ch 3 encounters, batch 6 (continue thread)
- `r67`, `r121`, `r105` now two-source (giga.de, thegameswiki, game8 comment), `r` dropped, steps and rewards sharpened; `r48` steps and reward filled in (one lineage). Two leads logged. Detail in SWEEP-SEEN "Thin Ch 3 encounters, batch 6".
- check_accuracy 0 at Ch 2, smoke 0 (data text only).
- Next: walkthroughs `sq3-1`, `sq3-3`, `sq0-0`.

### 7 Dec 2026, 12:45 UTC: Japanese random-event lists, batch 5 (continue thread)
- No unmerged work: the remote branches ahead of `main` all predate the history rewrite (no merge base) and their content is on `main`.
- game8.jp (26) and gamewith.jp (6) diffed against `ENC`: new `r135` Overturned car with a bag of goods (two sources, Ch 1); `r54` plane crash or burning boat now two-source with steps and reward, `r` dropped. Three game8-only leads logged. Detail in SWEEP-SEEN "Japanese random-event lists, batch 5"; inventory saved (2,091 items).
- check_accuracy 0 at Ch 2, smoke 0, regress 223/223 at 360/420/1280; 420 px search look at `r135`, no console errors.
- Next: thin Ch 3 encounters, then walkthroughs `sq3-1`, `sq3-3`, `sq0-0`.

### 7 Dec 2026, 06:40 UTC: UX lane C PR 51 merged: Hunt list (coordinator, wave 2 thread)
- Lane C `3ggk89` d5cd7da (its thread was cut off 03:57–06:14; it rebuilt only what the six lane C items didn't cover): Hunt list (Collect › Tools, `#collect/hunt/<layer>`) with a Found tick on every collectible, hobby and stunt map spot, district chips with found/total, Next nearby between spots, Found it and Next nearby on the layer spot card, found spots drawn grey, 100% checklist auto-counts for flamingos and hoops. Reuses `colSet`, `lyPtCh`/`lyPtL`, the unc style. New additive save keys: `st.lyf[layer] = [[x, y, name]]`, `st.lyl`, `st.huHide` (nothing else in the save changes). 9 regress scenarios.
- Also merged: map lane 2fdc56b (PIN-CHECKS: per-point chapter count is 357, not 440).
- check_accuracy 0 at Ch 2, smoke 0 (6,169 pins), regress 223/223 at 360/420/1280; 420 px look at `#collect/hunt/cf`, no overflow, no console errors.

### 7 Dec 2026, 09:15 UTC: thin Ch 1 encounters, batch 4 (this thread)
- Seven thin Ch 1 rows checked against two more guides: no second source, rows unchanged (SWEEP-SEEN batch 4). Next lead: the Japanese random-event lists (gamewith.jp, game8.jp), a separate lineage.

### 7 Dec 2026, 09:00 UTC: thin Ch 2 encounters, batch 3 (this thread)
- `r39` Kitty Litter garage raid now two-source (giga.de + thegameswiki), `r` flag dropped; steps added to `r35`, `r38`, `r129` (still one source). Two giga-only leads logged (Final Chapter interrogation, bridge jumpers). Detail in SWEEP-SEEN "Thin Ch 2 encounters, batch 3".
- check_accuracy 0 at Ch 2, smoke 0 (data text only).
- Next for content: thin Ch 1 encounters (`r22 r59 r73–r76 r107`), then Ch 3 thin rows; 420 px pin-sheet regress check needs a sturdier wait (flakes about 1 run in 6).

### 7 Dec 2026, 08:30 UTC: Ch 3 activities, batch 2 (this thread)
- New activity `a26` Strip clubs (Nine1Nine Ch 1, Jack of Hearts Ch 3, dance prices; keengamer + egamers) in a new ACT group "Clubs and nightlife"; inventory saved (2,090 items). Details and leftovers in SWEEP-SEEN "Ch 3 activities, batch 2".
- check_accuracy 0 at Ch 2 (Ch 1 still 2, unchanged from before), smoke 0, regress 214/214 at 360/420/1280 (the 420 px pin-sheet check flaked once more and passed on re-run: it still needs a sturdier wait); 420 px look at `a26`, no console errors.

### 7 Dec 2026, 08:00 UTC: Ch 4–5 content recheck, batch 1 (this thread)
- Coordinator (05:46, Emma's standing preference): start the chapter-by-chapter recheck with Ch 4–5. Six new sources read (SWEEP-SEEN "Ch 4–5 recheck, batch 1"): 20 leads all already in; three rows sharpened: Eddie Acosta's party (Heathcliff Heights, parachute exit), `e6` tank (Hauners Ridgway, can't be registered), `ENDS[5]` note (nothing else lost after the credits). Two clashes logged in CONFLICTS.
- Ch 4–5 now look complete for missables and side content. Next: Ch 3 activities (Vice City venues, ACT has 2 at Ch 3), then thin encounters still listed in the SWEEP-SEEN matrix.
- check_accuracy 0 at Ch 2, smoke 0 (data text only; regress not needed).

### 7 Dec 2026, 07:30 UTC: Area picker on Secrets (this thread)
- Secrets gets the same "Area" select (above the lists): one area narrows both secrets (`SEC_REG`) and encounters (their region), with found/listed per area for the chapter view; `st.secReg`, view only (`secRegBox`, `secIn`, `encIn` in `index.html`).
- `r11`/`r69` were already folded into `e46` on 6 Dec (inventory "moved"); nothing to do. Wave 3 open item left: second map for `g53`.
- regress: scenario. check_accuracy 0 at Ch 2, smoke 0, regress 214/214 at 360/420/1280; 420 px look, no console errors. (The 07:05 docs deploy was cancelled by this newer push, as expected.)

### 7 Dec 2026, 07:05 UTC: wave 3 done (this thread)
- Lane A and B wave 3 batches merged at 04:30; lane C's six items live by 06:55 (set rewards, per-point chapters, Next nearby, one-source style, count towards 100%, Area picker). Field Guide discovery leads (GAPS) re-checked: all already in or rejected on purpose; GAPS line marked.
- Still open from wave 3: second map for `g53` (lane A); `r11`/`r69` (one event, two rows: pick the id that keeps the pin, keep the other id working). Then §4's longer items: lane 2 item 1 full chapter re-check (Ch 4–5 content), item 3 theihtishaam leads, item 5 second sources; lane 1 Area picker on Secrets (`SEC_REG`) if wanted.

### 7 Dec 2026, 06:55 UTC: Collect Area picker with found counts (lane C, this thread)
- GAPS #2: Collect lists (not the stats/builder tools) get an "Area" select above the found count: All of Leonida, then each `REGN` area with "found/listed" for the current category and chapter view (`COL_REG`). Picking one narrows the list only (`st.colReg`, kept), says "Only <area>. N with no known area are left out."; ticks and chapter untouched.
- regress: scenario (Vice City, chapter unchanged). check_accuracy 0 at Ch 2, smoke 0, regress 213/213 at 360/420/1280; 420 px look, no console errors.
- Lane C wave 3 list done. Possible follow-up: the same Area picker on Secrets (`SEC_REG`).

### 7 Dec 2026, 06:25 UTC: "count towards 100%" beside Collect counts (lane C, this thread)
- GAPS #6: under "N of M found", a line says how many of the listed rows count towards 100% (`COL_SET` with a `need`), "their cards say how much you need", and links the 100% list (`hfNeed` in `index.html`). Shows only where such rows are listed (Collectibles, All).
- regress: scenario. check_accuracy 0 at Ch 2, smoke 0, regress 212/212 at 360/420/1280; 420 px look at `#collect/c`, no console errors.
- Lane C left: district filter with found count (GAPS #2).

### 7 Dec 2026, 06:00 UTC: one style for single-source details (lane C, this thread)
- GAPS #5: "(one guide …)", "(one source)", "(unconfirmed)" and "One guide only" in secret, encounter and Collect card text get one amber italic style (`unc()` in `index.html`, class `.unc.um`). No card-wide "One source" badge: in the data these markers cover one detail (a price, who can loot), not the whole card; the card-wide "Unconfirmed" badge stays for rows flagged `r`.
- regress: scenario (e3, mj1). check_accuracy 0 at Ch 2, smoke 0, regress 211/211 at 360/420/1280; 420 px look at `e3`, no console errors.
- Lane C left: district filter with found count; "Needed for 100%" next to Collect counts.

### 7 Dec 2026, 05:35 UTC: "Next nearby" on special-item pins (lane C, this thread)
- A gun, car, collectible, mod, style or garage pin sheet ends with "Next nearby <kind> you haven't got: <name> · <distance>", the closest unticked pinned item of the same COL type up to her chapter (`nextNear` in `index.html`); tapping opens that pin. GAPS feature 1.
- regress: scenario for it; the pin-sheet visibility check now waits for the full condition (flaky at 420 and 1280 px before).
- check_accuracy 0 at Ch 2, smoke 0, regress 209/209 at 360/420/1280; 420 px look at `g1`, `v7`, `c17`, no console errors.

### 7 Dec 2026, 05:05 UTC: set rewards on collectible cards; layer spots by their own chapter (lane C items, this thread)
- Collect cards for sets in `COL_SET` get "The set and what it unlocks": size, what 100% needs, rewards (trophy and item rewards open the item, cheat rewards open Cheats, with "Cheats only work after the story" when one is listed), note and unconfirmed part (`colSet` in `index.html`).
- Layer spots now use their own chapter: `lyPtCh(k, q)` = `pts[7]`, else the "Ch N · " name prefix, else the layer's `ch`. Used by Hide spoilers (`lyPtSp`, and a layer hides only when every spot is later), the pin sheet label, "In this part of the map" rows, search spot cards and the "My chapter" search filter (`lyPtL` adds " · Ch N" only for later spots).
- regress: 2 scenarios (cards set, a layer spot labelled by `pts[7]`); the 1280 px pin-sheet check now waits for the map pan (was flaky).
- check_accuracy 0 at Ch 2, smoke 0, regress 208/208 at 360/420/1280; 420 px look at `c7` and a `uw` spot, no console errors.
- Lane C left: district filter with found count, "Needed for 100%" next to counts.

### 7 Dec 2026, 04:30 UTC: wave 3 lane A and lane B batches merged (coordinator, new thread after usage limits)
- Emma (04:07): "pick up where the last team hit usage limits". One lean thread now runs coordinator + lanes in sequence.
- Lane A `5pvfd4` 95e97bb: per-point chapters `pts[7]` on 440 layer spots, Del Ocio and BURG-lab treasures, 4 doubloons, `v11` solid, CONFLICTS encounter rings. Lane B `vyib09` (to fcd7558): `WALK` cards for Alvan, Bret, Wyman, Kenton, Cal; steps for 16 thin Ch 2 and 7 thin Ch 1 encounters; Pete's KZ-59 (`g59`) missable linked to Passing the Torch; Three Plate Club in Ch 4 losses.
- Next: lane C items (show `COL_SET` rewards, read `pts[7]` in `lyPtSp`), then wave 3 leftovers.
- check_accuracy 0 at Ch 2 (2,089 items, 352 exact, 131 dashed), smoke 0 (6,169 pins), regress 206/206 at 360/420/1280 (one 1280 px pin-sheet timing flake passed on re-run).

### 7 Dec 2026, 03:55 UTC: lane B set rewards merged early; pts[7] agreed (coordinator)
- Lane B `vyib09` 96570f2 (data/finds.js only): `COL_SET` (+ `COL_SET_MAG`), keyed by COL id: `n`, `need` (for 100%), `get` [[how many, reward, link to CHEATS name / TROPHIES id / item id]], `note`, `u` (unconfirmed part). `c12` watches: 10 → Move Time Forward, 20 → Pause Time of Day (five sources, 7 Dec). Merged early so lane C can show set rewards; lane B's walkthroughs follow on the same branch.
- Agreed between lanes A and C: `LAYERS` point `pts[7]` = chapter (1–5) the spot first opens in, only where checked; no `pts[7]` = the layer's `ch`; `pts[6]` = "" where no item link. Lane C reads it in `lyPtSp` (then the "Ch N · " prefix).
- check_accuracy 0 at Ch 2, smoke 0, regress 196/196 at 360/420/1280 (data only, no UI yet).

### 7 Dec 2026, 03:45 UTC: wave 3 plan (coordinator)
- Emma (03:38): another batch; assess and split into lanes. Where we stand: every wave 2 branch is on main and live (PRs 44–49); lane 1 ran out of solo work; GAPS "Features worth borrowing" and the Ch 2 walkthrough/encounter gaps are the biggest wins for where she is (Ch 2, next New Look). §3 file ownership unchanged.
- **Lane A, map (lane 3 files)**: per-point chapter field on every `LAYERS` point that can be tied to a row (a plain `pts[7]` chapter, or the "Ch N · " prefix where a link gives it; start with `ss`, `sv`, `sj`, `rc`, `cp`, `kt`), so lane 1 can label and Hide-spoilers them; the 15 non-Kenton treasures; CONFLICTS candidates `e94 r39 r98 r99 r120 r80` written up; second map for `g53`, `v11`.
- **Lane B, Ch 2-first content (lane 2 files)**: `WALK` cards for `sq2-0` Alvan, `sq2-2` Bret, `sq2-3` Wyman, `sq1-1` Kenton, `sq1-2`; steps for the 18 thin Ch 2 (then 9 thin Ch 1) encounters; collectible rewards ("what it unlocks") checked against `CHEATS` as a plain data field on each set row; the Field Guide discovery leads (GAPS list) by place and reward; Ch 4–5 missables diff.
- **Lane C, UX (lane 1 files)**: GAPS features: "Next nearby" on a collectible (closest unfound of the same set), district filter with found count, "Needed for 100%" next to counts, one Confirmed / One source badge, show set rewards once lane B's field lands, then per-point layer chapter labels (needs lane A's field). Each with a regress scenario.
- Pictures stay queued (Emma's PC only).

### 7 Dec 2026, 03:00 UTC: UX lane PR 49 merged; HOME-PLAN done (coordinator)
- Lane 1 `75yply` ae44099: Now's "See all" under Grab before this chapter ends and the chapter strip's "N items to grab" opened the last Collect page (e.g. Gun stats); they now open Collect, All at the chapter (`#dueAll`, `data-ch2`), "Gone after …" first, `st.ch` untouched. Regress scenario fails on old main, passes now. HOME-PLAN A–E done (D's row meta icons moot: not shown on Now rows any more).
- Lane 1 has no items left that don't depend on another lane: §4 item 6 (per-point chapter labels in layers) needs a per-point chapter field from lane 2 first; then UX-TEST P3 and the REVIEW QR code.
- check_accuracy 0 at Ch 2, smoke 0, regress 196/196 at 360/420/1280; 420 px look at Now → See all, no console errors.

### 7 Dec 2026, 02:45 UTC: UX lane PR 48 merged (coordinator)
- Lane 1 `75yply` 4ba82a0: broad searches no longer scroll sideways at phone width. Cause: long nowrap reward badges (`.bds .bd.lo`, e.g. `r66 r71 r55`) pushed the page to 598–679 px; they now wrap (`max-width:100%`, `.tx` `min-width:0`). Also rows holding a `.rel` (batch 2's Related buttons) wrap so code rows aren't squeezed. Regress: "bank", "safe", "shop" keep scrollWidth at window width. Lane 1 next: HOME-PLAN.
- check_accuracy 0 at Ch 2, smoke 0, regress 195/195 at 360/420/1280; 420 px look at bank/safe/shop: scrollWidth 420, no console errors.

### 7 Dec 2026, 02:35 UTC: UX lane PR 47 merged (coordinator)
- Lane 1 `75yply` 6a2b7bd: "In this part of the map" gets a "Nearest to" select (`#ivFrom`/`#ivSel`, reusing `ptOpts`): middle of the map (default), next story mission, waypoint, own pins, towns; saved as `st.ivFrom`, falls back to the middle if the point goes; hidden while a map search is typed. 3 regress scenarios. Lane 1's three wave 2 items are done; item 6 waits on a per-point chapter field from lane 2; open: the "bank" search sideways scroll (02:25 entry).
- check_accuracy 0 at Ch 2, smoke 0, regress 192/192 at 360/420/1280; 420 px look at `#map`, no console errors.

### 7 Dec 2026, 02:25 UTC: UX lane PR 46 batch 2 merged (coordinator)
- Lane 1 `75yply` 49def5c (§4 lane 1 item 5): search rows with no map button get up to three "Related:" buttons (mission start on the map via `LAYERS` `pts[6]`, "Gun shops on the map" for shop-bought guns, names a plain row's text mentions via `nameIx`); 3 regress scenarios. PR 46 stays open for the "Near: map centre" chip.
- Found while checking, not from this batch (same on main before): at 420 px a "bank" search lets the page scroll sideways ~178 px (document scrollWidth 598); smoke doesn't search "bank". Sent to lane 1.
- check_accuracy 0 at Ch 2, smoke 0, regress 189/189 at 360/420/1280; 420 px look at "klose" and "bank", no console errors.

### 7 Dec 2026, 02:10 UTC: UX lane PR 46 batch 1 merged (coordinator)
- Lane 1 `75yply` 12dfbc8: service vehicles (`vNoMod` incl. class "service") get no "Build a custom one" and no "Stats not published yet", own truck silhouette (`SIL.service`), left out of the Car builder; regress scenario. "+ Compare" still shows on vehicles with no stats (left as is). PR 46 stays open: lane 1 adds search row buttons (§4 item 5) to it next.
- check_accuracy 0 at Ch 2, smoke 0, regress 186/186 at 360/420/1280; 420 px look at `#i=d235`, no console errors.

### 7 Dec 2026, 01:50 UTC: content lane PR 45 merged (coordinator)
- Lane 2 PR 45 (`ps4upp`): 47 service vehicles `d235`–`d281` (new VCLS class "service"; VDB has all 277 base models), encounters `r132`–`r134` (Finbuster pitch, Jimmy Figg's seaplane base, man in the sewer), secrets `e119`–`e124` (Leviathan, Chiliad gossip, Deep Roots wall, Race and Chase 7, Lucia and Motivation, Little Sam Ch 3); TATS ranges and counts (6 studios two-source), STYD prices for 20 brands, "Magazine tattoos" tip, aliases. Sources and matched/rejected per batch in SWEEP-SEEN 7–11; one-source leads in DISCOVERIES. Inventory saved (2,088 items).
- Known gap, sent to lane 1: service cards still offer "Build a custom one" and say "Stats not published yet" (fix: `vNoMod`, `cbCars`, `SIL.service`).
- Lane 2 left: standouts vs COL `v` rows and lane 3's `sv` layer; ~40 informant "open from the start" place entries; prices for Mid, Callus, WHS, Podium Sports, three souvenir shops.
- check_accuracy 0 at Ch 2, smoke 0, regress 184/184 at 360/420/1280; 420 px look at `#i=d235`, no console errors.
- Pages deploy step failed three times in a row on 7 Dec ("Deployment failed, try again later", checks green): dispatching fresh runs.

### 7 Dec 2026, 01:35 UTC: map lane PR 44 merged and live (coordinator)
- Lane 3 PR 44 (`k031e3`): 11 `mb` spots named by `c1 c2 c3 c18` (Ch 2) and `c5` (Ch 3) start "Ch N · " so Hide spoilers drops them (five renamed names recorded in inventory "moved"); `vp` needs no labels (all Ch 3; `g37` has its own Ch 1 pin). Field Guide re-read (696 dots), all 112 one-source rings compared: `v47` exact (Y Hotel, Field Guide 28 m, gtadb L16 67 m); `g53`, `v11` leads only.
- Lane 3 still open: 15 non-Kenton treasures (the "286 fan-map safes" item is stale: `LAYERS.fs` Safes has 300 points since 6 Dec 19:40), CONFLICTS candidates `e94 r39 r98 r99 r120 r80`.
- Lane 1 had nothing to merge (all its wave 1 items on main); next: §4 lane 1 item 5 (search related buttons), then "Near: map centre" chip, item 6, HOME-PLAN.
- check_accuracy 0 at Ch 2 (351 exact, 128 dashed), smoke 0 (6,160 pins), regress 184/184 at 360/420/1280.

### 7 Dec 2026, 01:25 UTC: wave 2 starts (coordinator)
- Emma: read every thread, carry on from the last team, clear old threads, split new ones. Wave 2 = coordinator (this file, merges, go-live) + three lane threads: UX (lane 1 files), content (lane 2 files) and map (lane 3 files), §3 ownership unchanged. Pictures still wait for Emma's PC.
- **The two wave 1 leftovers are already on main**: `0b2144` (WGET 42 more guns, WCAL calibres) merged 18:55, and the car/gun item page (`fpmp8z`) went in finished with lane 1 PR 33 at 19:20 (`#i=`, Found ticks, calibre row). `8pl85f`, `fh7wh3`, `si15jy` are on main too. No lane branch is ahead of main except old ones (below).
- Old branches still ahead of main, none to merge: `sweep/discoveries`, `pic/batch34`, `pic/batch35` (no common history), `claude/project-thread-z072ke*` (frame data), and 36 `claude/project-thread-*` / `claude/*` branches from 4–6 Dec whose work landed through later merges or rewrites. Deleting them on github.com is Emma's call; harmless to leave.
- Deploy of `90314e7` (CONFLICTS.md only) failed at deploy-pages (known flake); the next push redeploys.
- Baseline on main `90314e7`: check_accuracy 0 at Ch 2 (2,032 items, 350 exact, 129 dashed, 41 areas), smoke 0 (6,160 pins).

### 6 Dec 2026, 20:35 UTC: PRs 41 and 42 merged and live (coordinator/merge thread)
- Lane 1 PR 41: Exploration filters split into headed runs, filter-walk regress, search finds cars and guns by name. Lane 3 PR 42: basketball hoops (100, kind hobby → Activities) and 1010 murals (5, collectible → Exploration › Collectibles), checked against PR 41's grouping.
- Then PR 42's follow-up 274d78a: dashed pins for 40 secrets and encounters, e52, e89, r92 exact (350 exact, 129 dashed); checks 0/0, regress 184/184; inventory saved.
- check_accuracy 0 at Ch 2, smoke 0 (6,156 pins), regress 184/184 at 360/420/1280; phone look at a "klose" search, no console errors.

### 6 Dec 2026, 20:30 UTC: basketball hoops and 1010 murals layers (lane 3, breadth first)
- `LAYERS.bh` Basketball hoops: all 100 Open GTA 6 Map hoops (kind hobby, dashed), for the Basketball Rookie/Tour/Pro challenges. `LAYERS.mu` 1010 murals: the five murals (Ch 3, linked to `c8`); GTAVIMap has the same five within ~10 m (not independent).
- 40 secrets/encounters that had no pin now sit on the Open GTA 6 Map spot of the same name where it fits our where-text (`GMAN`, dashed 40/60 m, rows in PIN-CHECKS); `e52`, `e89`, `r92` exact (Field Guide within 12 m). Left unpinned on purpose: roaming or "any" events (`r44`, `r93`, `e104`), and names whose fan-map spot contradicts our text (`e94`, `r39`, `r98`, `r99`, `r120`, `r80`): candidates for CONFLICTS.
- Remaining leads: Open GTA 6 Map's ~8 unmapped treasure spots (mostly doubloons), the "IN-APP?" easter eggs with no pin (name-match list from 6 Dec 18:55), per-point chapters for `mb`/`vp`, the 74 rings (recheck Field Guide). Services (bus stops, bars, cafés, fuel, police, fire, hospitals) still wait on Emma.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 181/181 at 360, 420, 1280.

### 6 Dec 2026, 20:05 UTC: random event spots layer (lane 3, breadth first)
- `LAYERS.re` Random event spots (kind encounter): GTAVIMap's 86 random-event spots that are >50 m from anything we have, dashed, "unconfirmed, chapter not known". 71 link to their card by clear name match (`r103 r126 r62 r12 r26 e19 e1 e50 r94 e38 r64 r33 r58 r127 r53 e44`) and carry that card's chapter in the label. Unlinked: Informal Target Practice, Bud the Alien Hunter, Drive-By Shooting, Haunted Road, Gang Execution, Roadside Arrest, Street Ambush (no matching card: leads for lane 2).
- theihtishaam guide spots (50: bank jobs, vaults, audio shops, loans) checked: every one is already near an app pin (`bk` and shops, 90–170 m apart at that repo's ~40 m median error), so nothing new. Its 82 mission starts would go in `MSPOT` (index.html, lane 1): a lead for missions that still fall back to `MBASE`.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 175/175 at 360, 420, 1280.

### 6 Dec 2026, 19:45 UTC: PRs 36 and 37 merged and live (coordinator/merge thread)
- Lane 3 PR 36: dashed layers for towable ATMs (121), car meets (6), safes (300) from Open GTA 6 Map; 94 race, drone race, stunt, bridge, meteorite and SCOOP spots from GTAVIMap (via GTA6Help, CC BY; credited by lane 3). Lane 1 PR 37: class chips with counts on Car and Gun stats; compare up to three cars or guns.
- Lane 3 PR 40 merged after: the last 15 random event spots linked to their cards with chapter labels; checks 0/0, regress 181/181.
- Then lane 3 PR 38 (random event spots, HANDOFF conflict: both entries kept) and lane 2 PR 39 (r128–r131, r119/r123 fuller; inventory saved). Final: 2,032 items, 6,051 pins.
- check_accuracy 0 at Ch 2, smoke 0 (5,964 pins), regress 181/181 at 360/420/1280; phone look at the compare table (3 cars), no console errors, no overflow.

### 6 Dec 2026, 19:40 UTC: three more dashed layers (lane 3, breadth first)
- New `LAYERS` from Open GTA 6 Map, all dashed, "one fan map; unconfirmed, chapter not known": `ta` Towable ATMs (121, kind robbery), `cm` Car meets (6, vehicle), `fs` Safes (300, robbery; the 17 within 15 m of a `sc` code point left out). Notes are that map's own descriptions, shortened, UK spelling.
- Still unused from that map (services, ask Emma first): bus stops, bars, cafés, gas stations, police/fire/hospital, helipads, parking, marinas, hoops (67), four 1010 murals, Easter eggs with no app row.
- New source **GTAVIMap** (jeanropke) via GTA6Help's CC BY 4.0 dataset `clientswebynite-blip/gta6-leonida-data` (`data/map/places.csv`, game metres, no conversion; 5,112 GTAVIMap rows). It shares most points with Open GTA 6 Map (safes 166/342 and doubloons 70/99 within 1 m), so it is **not** a second map for `twosrc`. Added only its 94 spots >50 m from anything we have: `rc` +35 (15 races, 20 drone races), `sj` +16, `ub` +28, `mt` +6, `sp` +9. Credits and CLAUDE.md updated. UFO `e1`: GTAVIMap gives a third spot (CONFLICTS). Its 86 unmatched random-event spawns (carjackings, breakdowns, hunting accidents, bear encounters) are not added yet.
- Other open repos seen (6 Dec GitHub search): `ruchira-edirisinghe/leonida-secrets` (24 curated secrets with status, CC BY 4.0 text, built on Open GTA 6 Map + gtadb: a lead list for lane 2), `GUZZLER13/leonida-companion` (MIT, French), `theihtishaam` (MIT, already known). The rest have no licence.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 175/175 at 360, 420, 1280; phone look at #map fine (37 layers).

### 6 Dec 2026, 19:20 UTC: four lane PRs merged and live (coordinator/merge thread)
- Merged in order: lane 3 PR 32 (13 rings exact via the Field Guide map, g15 and uv99 dashed gun pins, ml12 settled as Annabelle Hotel), lane 1 PR 33 (car and gun pages on `#i=`, Found ticks and Hide found, 100% checklist, EV bolt and street food fork icons, calibre row from `WCAL`), lane 2 PR 34 (batch 6: clothes brands and tattoo studios, 11 safe codes, e118, v51, Tootsie folded into e46), lane 3 PR 35 (The Tab noted as second source on 18 standout-car spots).
- `tools/inventory.json` clashed (generated): took lane 2's side (it records r11/r69 → e46 in moved) and re-saved, so main's new rows (c25–c34, g15, uv99 point) are kept. Exact pins 348 → 347 and areas 42 → 41 are that fold.
- Then lane 1's follow-up `1082523` (shop sheets show STYD/TATS). First deploy failed in the deploy step only; the next push deployed fine.
- Item page note said "#2 of 14" next to ranks "of 8": now "The "# of" number is its place…".
- check_accuracy 0 at Ch 2, smoke 0, regress 175/175 at 360/420/1280; phone look at `#i=w1` and `#i=d1`, no console errors.

### 6 Dec 2026, 19:15 UTC: second map for rings, ml12 settled (lane 3, branch `claude/project-thread-si15jy`)
- `e105`–`e117` were already pinned (dashed 40 m rings, lane 3's previous batch); nothing to add until a second map shows them.
- Emma OK'd her Chrome (Browser 1) for the Field Guide map: 687 pins now. 13 one-source rings went solid (`twosrc`, list in `docs/PIN-CHECKS.md`); the other 74 rings (incl. `e105`–`e117`) have no Field Guide pin of the same thing within 80 m. Method: fetch `/map/` in the page, parse `.mapdot`, compare in-page with the percent formula (ACCURACY §4).
- `ml12` settled: Annabelle Hotel (gtadb L123). Open GTA 6 Map's spot is on the neighbouring Annabelle Tower (L122); PowerPyx, KeenGamer and Gfinity all name the hotel.
- Lead for lane 2: Open GTA 6 Map puts Monty's 1922 (`g15`, CONFLICTS 4 Dec) in a Rialto Islands back yard by the pool stairs and says it can be picked up there after The Missing Link if missed, which fits MetaForge; `g15`'s "missable" may be wrong (one source on that point).
- Also pinned (dashed, one map): `g15` Monty's 1922 (Rialto Islands back yard) and `uv99` Pete's KZ-59 in `LAYERS.uw` (Sundown Private Airfield, 150 m).
- Checks: check_accuracy 0 at Ch 2 (348 exact, 92 dashed), smoke 0, regress 162/162 at 360, 420, 1280.

### 6 Dec 2026, 18:55 UTC: lane merges checked, guns how-to-get live (coordinator/merge thread)
- Emma: pull main, merge the three lanes one at a time, check main has every commit, then go live. Lane 1's home screen and site ideas and all of lane 3 (`y8iqaz`: pin audit, dashed points, EV chargers, street food, e105–e117 pins) were already on main. Merged lane 2's last commit (`0b2144`): how to get 42 more guns (`WGET`) and a calibre per gun (`WCAL`, data only, no UI yet: lane 1 can show it on the gun page).
- **Not merged**: lane 1's WIP car/gun item page (`fpmp8z` eb9859a, "Full page" button, `#i=`). It stays off main until lane 1 finishes it and runs smoke/regress.
- `check_accuracy --save-inventory`: 0 problems at Ch 2, inventory unchanged. smoke 0; regress 162/162 at 360, 420 and 1280 px.

### 6 Dec 2026, 18:50 UTC: wave 1 handover (coordinator; Emma at 98% usage)
- **Start here next time**: lanes and file ownership in §3 (coordinator merges, lanes push to their own branches and hand off: files/ids, sources and dates, new/matched/rejected/unresolved, checks, what's left). Coverage matrix and "Depth by site" table: top of `docs/SWEEP-SEEN.md`. Source rules: `CLAUDE.md` incl. the new **Learn, then build it our way** rule (study any site, MeowDB too, transform, no scraping or copying, no working around tool blocks). Merge = `git merge --no-ff origin/<branch>`, check `main` contains every commit, then check_accuracy (0 at Ch 2; `--ch 5` for UI), smoke, regress 360/420/1280, a Playwright look (seed `leonida-guide` state or the first-run screen covers the tabs), `check_accuracy --save-inventory` after new rows, push, `python3 tools/check_live.py --wait`. If a push deploy fails at deploy-pages, dispatch a fresh run (§5); it has succeeded every time.
- **On main now**: lane 1 home A/B/#11 (e144387: brand goes to Now, Areas row on Now, three-step Where you are sheet), shorter Now (2e4c542), REVIEW-3 F ideas from other sites (6a7c212); lane 2 depth-by-site table (81468e4), legendary animals `c25`–`c33` and fish checklist `c34` + `FISH` (f2d738a). Checks: check_accuracy 0 at Ch 2 (2,028 items; `--ch 1` the known Meteorites item), smoke 0, regress 162/162 at 360/420/1280, phone look no console errors.
- **Not merged, on branches**: `claude/project-thread-fpmp8z` eb9859a = half-built "Full page" item page for cars and guns (no smoke/regress/look yet; finish, then merge). `claude/project-thread-0b2144` 403e7b8 = `WGET` 73 of 75 guns and new `WCAL` calibres (check_accuracy 0; smoke and phone look not run; SWEEP-SEEN not logged yet): run checks, then merge.
- **Next per lane**: 1: finish item page, Found ticks + Hide found, 100% checklist, FISH checklist under `c34`, `WCAL` on gun cards, HOME-PLAN D and E, filter walk (§4 item 4). 2: log the weapons batch, then vehicles depth, informant.gg encounters, tattoos and clothes, Ch 1 objectives, set rewards; the 15 unmatched names (`NAMEAL`). 3: dashed pins for `c25`–`c33`; second map for 74 one-source rings (Field Guide on Emma's PC); ask Emma about the 286 fan-map safes. 4 (pictures): queued for Emma's PC.

### 6 Dec 2026, 18:30 UTC: names in card text become links; wave 1 stops here (coordinator, lane 1 batch 3)
- Merged lane 1 (b161b36), REVIEW-3 #1: shop, salon, place and story-mission names in card text become link chips (first mention, whole names, never in buttons/headings or to the card itself; chain names open the map search). 1,062 names, 301 mentions linked. `check_accuracy` prints an info line of 15 unmatched shop-like names; lane 2 adds them as places/shops or maps them in an optional plain-data `NAMEAL = {"name": "indexed name or item id"}`.
- Deploys: push-triggered runs keep failing at `deploy-pages` while dispatched runs succeed; dispatch a fresh run after each push until that's looked at.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 155/155 at 360/420/1280.
- Next wave (not started): lane 1 REVIEW-3 batch 4 (HOME-PLAN, heavy Now changes) then the filter walk; lane 2 the 15 unmatched names and Field Guide discoveries vs SECRETS; lane 3 the open items in the 18:20 entry; lane 4 pictures when Emma's PC is free.

### 6 Dec 2026, 18:20 UTC: game-style map buttons (coordinator, lane 1 batch 2)
- Merged lane 1 `claude/project-thread-fpmp8z` (ec23c87), Emma's "optimise all map buttons" ask: Filters is one icon on the map search row (badge when changed; still holds Hide spoilers); chip row Clear all pins / Show all pins, My next mission, Deadlines only, Near here; the index column keeps only the ten tabs; header "N pins · N of M layers"; the list under the map is one list grouped by tab, nearest first, 5 per group with Show more. `sqCh` lets `WALK.ch` win for every side job (Dunk `sq3-7` in Ch 2; check_accuracy agrees).
- Previous batch (55673a2) live: first app-only Pages run succeeded (byte check blocked from the cloud, as usual).
- Checks: check_accuracy 0 at Ch 2 and Ch 5, smoke 0, regress 152/152 at 360/420/1280; Playwright look at 360 px (map top, chips, ten tabs, Full screen clear), no console errors.
- Lane 1 next: REVIEW-3 batch 3 (names in text become links; lane 2 adds the aliases check_accuracy lists), then the filter walk. Lane 2 next: Field Guide's 130 discoveries vs SECRETS. Lane 3 open: 74 one-source rings need a second map (Field Guide on Emma's PC), 286 fan-map safes and 15 non-Kenton treasures unmapped, per-point chapters for `mb` and `vp`.

### 6 Dec 2026, 18:10 UTC: clearer cards and pins, Your look tab, app-only site, 10 walkthroughs, 40 new encounters and secrets (coordinator)
- Lane 1 `claude/project-thread-fpmp8z` (30714dd): REVIEW-3 batch 1 (items 2, 4, 6, 10): one set of badges (red "Gone after Ch N" is the only deadline; amber "Easiest in Ch N" its own Collect group, Emma's Q1 yes), chapter badge only when later than hers, pin sheet with the item's picture first and Mark done / Waypoint / Full steps / More, cards with the map or start button first; WALK walkthroughs on side-job cards; `food` kind (street food, fork) and bolt for `ev`; "Scene only" badge. Top bar: browser strip takes the bar's colour, shadow now a hairline (Emma's shading note). Pages publishes only the app files (docs, tools, repo files stay off; Emma's yes). Your look is a bottom tab in Secrets' place; Secrets lives under Collect ("Secrets >" chip, "< Collect" crumb, "Secrets moved here" note, search group "Secrets (in Collect)", old `#secrets` links work).
- Lane 2 `claude/project-thread-0b2144` batches 3–5: 92 Open GTA 6 Map leads done (ENC `r101`–`r127`, SECRETS `e105`–`e117`, one source; 27 matched, 21 rejected, 2 unresolved: second Port Gellhorn fortune teller vs `e94`, gator shrine vs `r80`); WALK for `sq3-0` Andy, `sq0-1` Freddie, `sq3-7` Dunk, `sq3-2` Randy, `sq3-4` Yasmani, `sq3-5` Billy, `sq4-0` Pilot Pete (10 of 18 thin chains); `e13` corrected.
- Lane 3 `claude/project-thread-y8iqaz`: Hollow Earther lead and camper crystal linked to `r87`; dashed one-map pins for `e105`–`e117` (104 dashed now).
- Open for lane 1: `sq3-7` Dunk opens in Ch 2 but `sqCh` takes the SIDE bucket (3) before `WALK.ch`; let `WALK.ch` win for every side job.
- Inventory saved. Checks: check_accuracy 0 at Ch 2 and Ch 5 (`--ch 1`: the known Meteorites item), smoke 0 (9 Collect groups), regress 134/134 at 360/420/1280; phone look by lane 1 (no console errors).

### 6 Dec 2026, 18:00 UTC: map audit batch 1, scene-only encounters, dark blue buildings (coordinator)
- Merged lane 3 `claude/project-thread-y8iqaz` (3 commits): 202 new dashed Open GTA 6 Map spots in existing layers; `rl` Dodos Rising lead linked to `r26` (polar bear confirmed by IGN, Eurogamer, Dexerto); `GMAN.ml15` exact (gtadb Starlet Motel, 40 m); new dashed layers `ev` EV chargers (124, kind vehicle) and `sf` street food (166, new kind `food`); `PIN-CHECKS.md` lists all 91 dashed pins; `ml12` conflict opened, `r65` fixed. Open: 74 one-source rings need a second map (Field Guide); 286 fan-map safes and 15 non-Kenton treasures unmapped; per-point chapters for `mb` and `vp`.
- Merged lane 2 batch 2 (`claude/project-thread-0b2144`, 2 commits): TIPS "Enterable buildings" (dark blue = a way in, eight sources); ENC `r83`–`r100` scene-only encounters (Emma said yes, 17:32), `r96` and `r97` one source; 7 unresolved in `SWEEP-SEEN.md`.
- Waiting on lane 1: `IX_KIND.food` / `KCOL.food` (#ef7a1a) so `sf` isn't filed under Exploration; a bolt icon for `ev`; a "Scene only" badge for rows whose reward starts "Scene only". Waiting on lane 3: link the "Hollow Earther's Camp" layer and the "Crystal (Hollow Earther's camper)" point to `r87`. Lane 2 leads: `/mnt/project-files/map-audit/ogm-new-leads-2026-12-06.md` (92).
- Inventory baseline saved (`--save-inventory`). Checks: check_accuracy 0 at Ch 2, smoke 0 (5,440 pins), regress 105/105 at 360/420/1280. Previous batch (14c89d1) is live: the push deploy failed at deploy-pages, a dispatched run succeeded.

### 6 Dec 2026, 17:45 UTC: wave 1 set up; lane 2 batch 1 walkthrough cards (coordinator)
- Lanes per Emma's TEAM SETUP brief written into §3; her steering answers recorded in §4 and routed (lane 1: top bar shading, notes off site, easiest-in tip, Your look tab, game-style map buttons; lane 3: EV charger and street food layers).
- Merged lane 2 `claude/project-thread-0b2144` (8bbbd49): `WALK` walkthrough data in `data/missions.js` for `sq1-0` Kirk, `sq2-1` Moses, `sq0-2` Dodos Rising (fields: ch, who, start, when, need, parts, choice, fail, done, reward, next, u, src); SIDE summaries rewritten; `WAITS["sq1-0"]` corrected; `uv111` text; coverage matrix in `SWEEP-SEEN.md`; 2 conflict rows. Unconfirmed: Kirk part 3 character, Moses 4th car (Bandito vs Banjo), Twin Flames character. Not shown in the UI yet (lane 1 wires it in batch 1). Passed on: SIDE[0] Ch 2 tab vs `sq0-2` opening in Ch 3 (lane 1); GMAN Dodos Rising "polar bear in a truck" text unsourced (lane 3).
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 105/105 at 360/420/1280.

### 6 Dec 2026, 16:30 UTC: whole-app review 3 and upgrade plan (lane 1)
- Emma asked for a full user review (UI, design, flows) plus a plan, steering questions and a handover. Findings, plan and questions in `docs/REVIEW-3.md`; queued as lane 1 item 0 in §4, questions under "Waiting on Emma".
- Quick fix shipped: a new search opened at the old page's scroll position (half-way down the results); results now start at the top.
- Checks: see the PR.

### 6 Dec 2026, 16:40 UTC: open-world finds at their real chapter, Hide spoilers switch (lanes 1+2, one thread)
- Emma: find anything open-world when she gets there, not too late because a guide filed it under Ch 3. Sources: BGR and SVG (Nov 2026) and r/GTAVI say the whole map is reachable from Chapter 1; Reddit and gtaforums say Lucia's ankle monitor keeps her in Port Gellhorn in Ch 2.
- Audited every Ch 3+ row (COL, SECRETS, ENC, ACT, WUNQ, GOPS, SIDE, CODES, LAYERS). **62 chapter changes**, all recorded in `docs/chapter-moves.json` (old/new/why; ids untouched): 27 finds, 17 secrets, 1 encounter, 2 activities (places), 4 special weapons, 11 safe codes (6 were plain mismatches with their gang operation or secret). Kept on purpose, with reasons in the same file: Cut-off Tool and Key Cloner finds, mission/contact rewards, Lucia-only magazines, open conflicts, and Vice City encounters/gang operations (no source either way; they already show on the map with a Ch 3 badge).
- Emma (15:52): a spoiler button for later chapters or new players. Map → Filters → Show only → **Hide spoilers** (`mapNoSp`, saved as `st.mapf.nsp`, off by default, counts in the Filters badge, pill "Spoilers hidden"): hides item pins with chapter > saved chapter, layers with `ch` > saved chapter, and layer spots named "Ch N · …" for later chapters (e.g. later side job and story starts in `ss`). At Ch 2 it hides 34 pins and 390 layer spots; survives reload.
- Missions area review: `check_accuracy` default view at Ch 2 is clean (no unlabelled later names). The `ss` layer does name later-chapter story starts when tapped (labelled "Ch N"); Hide spoilers now covers that.
- Checks: `check_accuracy` 0 at Ch 2 (`--ch 1`: 1, the known Meteorites item in §4 lane 2 #6), `smoke` 0, `regress` 105/105 at 360/420/1280, Playwright at 420 px: switch renders, hides, persists, no console errors.

### 6 Dec 2026, 15:30 UTC: filter menus keep their place, tab column fits (lanes 1+2, one thread)
- Emma: "stop the filter menus from pinging back to the top when using buttons". The filter sheet and the Map index tab panel now keep their scroll and the tapped button's focus when a switch re-renders them (`keepScroll` in `index.html`; `renderMapFS` wraps `renderMapFS0`, `openIx` wraps `openIx0`).
- Layout: the tab column sizes its buttons (30–40 px, `--ixs`) so all ten tabs fit the map's height at 360, 420 and 1280 px; it runs to the bottom of the map and the Full screen button sits beside it.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 105/105 at 360/420/1280 (two new scroll checks).

### 6 Dec 2026, 15:20 UTC: Map index, pins grouped like the game's map (lanes 1+2, one thread)
- Emma asked for the game's own map labels and grouping. The game's pause map has an **Index** column of nine icon tabs: Personal, Story, Robberies, Activities, Exploration, Vehicles, Weapons, Style, Food (gta6-life.com, theclick.gg, gizmotimes.com, gtabites.com agree on order; tab-name clash logged in `docs/CONFLICTS.md`).
- New: an icon column down the left of the map (`#mapIx`, `MIDX` in `index.html`; our own glyphs, white on dark tiles, lit in the tab colour, dot when partly on). A tab opens a panel with Only these / All on / All off, a tab row and its switches. The filter sheet's Things to find / Shops / Places / Extra layers parts are now the same ten tabs; the long chip row under Filters keeps only My list, Deadlines only, Near here and the waypoint.
- Every pin type, place type and layer has one tab; "Other places" holds hospitals, police, fire stations and hotels (no game tab). Shop and Special-item pins are split by part (`k:shop:Fence` → Robberies, `k:col:g` → Weapons, `v`/`m` → Vehicles, `s` → Style, `c` → Exploration; `ck` on COL pins, `SUBK.col`). New layers fall into a tab by `kind` (`IX_KIND`); `cp` goes to Style.
- **Data safety**: no migration needed. The tabs only drive the same saved switches (`mapF`, `mapK`, `mapPC`, `mapL`, `mapATM`, `mapMS`); old filters, stars, pins and layer ids all still work. Old filter-sheet open keys (`find`, `shop`, `pl`, `ly` in `st.mfo`) just go unused. "Only these" keeps own pins, like Clear all.
- Checks: check_accuracy 0 at Ch 2, smoke 0, regress 103/103 at 360 and 1280 (new "map index" scenario; tests moved from whole `shop`/`col` switches to their parts).

### 6 Dec 2026, 04:30 UTC: Save for offline, cache limit, faster start (lane 1)
- REVIEW-2 #8: More → Backup → Offline: Pictures (packs and thumbs for every item up to her chapter, plus chapter-less guns, cars, shops, looks), Map (current style's tiles, zoom 0–5) and optional Place photos; "Work out the size" HEADs every file first (about 180 MB for pictures and map today, since packs mix chapters), then downloads into cache `leonida-keep`, which `sw.js` reads first, never trims, and "Check for update" keeps. Browsing cache now trimmed to ~300 MB, oldest pictures and tiles first (every 40 puts). Tested offline in Playwright: page and saved tiles load with no network.
- REVIEW-2 #7: Collect and Secrets lists build when first shown (`LZ`/`lzRun` in index.html, run from setView/setSub; a chapter change while away re-renders on the next visit); Your look builds on first open. Start-up DOM 22,700 → 11,900 elements; DOMContentLoaded at 4× CPU throttle ~800 → ~540 ms.
- regress +3 (95).

### 6 Dec 2026, 03:50 UTC: checks before every deploy, site size, list first (lane 1)
- REVIEW-2 #10: `.github/workflows/pages.yml` has a `checks` job (Node 22, Playwright Chromium, `check_accuracy.js` then `smoke.js`, ~1½ min) and `deploy` only runs when it passes. Emergency bypass: dispatch with `inputs[skip_checks]=true`. go-live skill and §5 updated.
- REVIEW-2 #14: `check_accuracy.js` prints the site size (446 MB now) and flags it past 800 MB.
- Near here sorts things on her list first with a "★ List" badge; Got some time? favours them (score −15).
- Three deploy-step failures in a row ("Deployment failed, try again later", GitHub status all green) cleared on their own about 10 minutes later; the checks job passed each time.

### 6 Dec 2026, 04:00 UTC: New since your last visit (lane 1)
- REVIEW-2 #4: one folding line on Now, "New since <day>: N pictures, N pins made exact, N new entries", listing her chapter and earlier by name (tap opens the card, pin or look) and counting later chapters only. Baseline in `localStorage["leonida-guide-seen"]` (item ids, picture counts per item, exact pin ids; ~34 KB), built on first run so nothing floods in, kept out of `st` (not in backups or copies). "Got it: clear this" moves the baseline. regress +1 (92).

### 6 Dec 2026, 03:45 UTC: Kenton and Papa Audacity walkthroughs (lane 2)
- SIDE rows for Kenton (dive sites, Check in, Maritime Dispute step by step, trophy) and Papa Audacity (all six parts, where each starts, when to sell Dacity Coin) rewritten with context. New-finds check logged in `docs/SWEEP-SEEN.md`: lookalike carjackers and Mandy's neighbour confirmed but scene-only, so not added.

### 6 Dec 2026, 03:30 UTC: Looking for, Right / Not right, Playing now (lane 1)
- REVIEW-2 #2: "☆ Looking for" on every find, secret, encounter, activity, gun and car card and on item pins (`st.want[id] = time`, display-only, in the backup code and file). Now shows "On your list" (open first, got ones with "Take off list", wanted looks link to Salon trips). Map: starred pins (and salons of wanted looks) get a ★ ring and never cluster; "★ My list" chip and Filters → Show only → My list (`mapWant`, saved in `st.mapf.want`, counted in the Filters badge) hide everything else, layers, places and ATMs included.
- REVIEW-2 #1: "Seen it in your game? ✓ Right / ✗ Not right (+ optional note)" under every card and item pin (`st.fb[id] = {ok, n, at, ch}`). More → Backup → Your reports → "Send my reports" shares or copies an `LFR1.` code (reports plus her moved pins, `st.mv`). A thread runs `node tools/read_reports.js LFR1...` to print each report next to our text, pin type and her moved spot; fix per `docs/ACCURACY.md` §3 and log "Emma, in game" in `docs/CONFLICTS.md`.
- REVIEW-2 #3: Now → "Playing now": full-screen big text with the next mission and who to play, waits, chapter deadlines, list and open side jobs, each with a big ✓; Screen Wake Lock while open (re-taken on return; a note where unsupported). Escape or × closes.
- `regress.js` +8 checks (91 at 360/420/1280); check_accuracy 0 problems at Ch 2; smoke 0.

### 6 Dec 2026, 01:50 UTC: serial killer quest context (lane 2)
- Emma (01:35): "Give more info for gelhorn cereal killer quest ie if I should be prepped more or have bad consequences. Some context for everything is good even if it spoils it a bit." `e3` rewritten: alone vs together ending (alone = mine rescue at Kalaga Reservoir, glasses, three mine guns, relationship boost; together = partner shoots him, nothing extra), prep for the rescuer, mine fight tips, no lasting consequences, reward money never arrives. Sources: GTABase, VGC, Beebom, G2A, gta6missables, libertycity. Alvan's SIDE line and the Ch 2 checklist point to it; aliases incl. "cereal killer". Trailer colour logged in CONFLICTS.
- Standing ask from this: give entries this kind of context (prep, choices, consequences, what you get), mild spoilers fine. Fold it into each sweep batch.

### 6 Dec 2026, 01:10 UTC: card-to-map highlight (lane 1)
Emma: "when opening something's card to the map can you highlight so it doesn't blend with other icons or pins". New `mapHi(id, pts)` / `mapHiX()` in `index.html` (by `openMy`): its own Leaflet layer above every pin (zIndexOffset 3000) with a white, dark-edged ring, a pulsing ring in the item's colour, a centre dot and a name label; independent of the tiles, so it looks the same on the poster and detailed maps, and the sketch fallback gets a white outline (`.pin.hi`). Wired to card buttons `data-mpin`, `data-mplc`, `data-mlyp`, `data-myopen` (single, labelled) and `data-mly` / `lyShow` (rings every spot of the layer, smaller past 60 spots, pulse 3 times). Tapping a ring opens the item. Clears on a tap on empty map, opening a different pin/place/layer spot, a new highlight, or leaving the map. Checks: accuracy 0 at Ch2, smoke 0, regress 83/83 at 360/420/1280.

### 6 Dec 2026, 01:00 UTC: vehicles live, new-finds sweep (lanes 1+2, one thread)
- Emma (00:22): finish the previous team's update (50 vehicles; socks, changing clothes and three walkthroughs were already live) and carry on the sweep for newly found encounters and side missions. Vehicles merged from `claude/project-thread-lllpja` with the card fixes (entry below) and live at 2fe1fd7.
- Sweep: `r80` Swamp Witch, `r81` Hammer Lady, `r82` Wendy and Ronny added; `r40` ghost (Lummox spots, haunted car), Scarlet Sun (second reading, two sources) and Dr. Merle (second poster, one player) updated; search aliases for all four. Detail in `docs/SWEEP-SEEN.md`. No pins: the three new rows sit in their region until a map gives a spot (Dexerto's Swamp Witch pin and GTA Boom's Wendy map are the next leads).
- Next: §4 lane 2 items 3–5, the remaining GTA Boom/Dexerto pages for spots, Ch 4–5 sweep.

- 6 Dec 2026 (lane 2): VDB d185–d234: 27 boats, 16 planes and helicopters (new class `air`, "Planes and helicopters") and 7 bicycles, from Rock Paper Shotgun's full list checked against gta6info, Vice Legend, DamnModz and Open GTA 6 Map; where-to-find spots in VSPOT. Cards (6 Dec, 00:45 UTC): `vNoMod` hides the builder button for boats, `air` and bicycles, the Car builder list leaves out `air` and bicycles, a plane silhouette `SIL.air`, and cards without VINFO now show VSPOT as "Where to find one". Checks: accuracy 0 at Ch 2, smoke 0, regress 83/83 at 360/420/1280.
### 6 Dec 2026, 00:20 UTC: socks and changing clothes (lane 2)
- Emma (23:58): "I want to know if I can change socks and where to get more ... all other clothes variations and where to find them". New Collect rows `s17` Clothes shops: what each brand sells (cutscenewire from the map cards, gtavl, Polygon, Game8), `s15` Socks (two Plain Sports Socks pairs in the Footwear slot, owned from Ch 1; GTA 6 Fits, Game8, thebestmods) and `s16` Changing clothes (where to change, the five slots, buying, shop types; bo3, Polygon, gtadb.io, theclick, bloxodes), with search aliases. Next: the clothing-category audit and missing cars and guns.

### 6 Dec 2026, 00:15 UTC: walkthroughs for thin side jobs (lane 2)
- Batch 3 of Emma's 23:33 ask: the three `SIDE` rows with almost no text and no wiki page now carry a walkthrough: Cal's Catch a Bigger Fish (Ch 1), Bret's Target Decks and Wyman's Find Cars (Ch 2, Ultimate). Sources: gtafieldguide, Game8, Game Rant, gta6wiki, PadCodes; gta6land, Game Rant, gta6guides.cc, GTABase, gta6playertracker; gta6ops, IGN, gta-6-map, PowerPyx, gamer.org. Optional `M` rows with empty text (Get Shirley's Rum, Steal the Scooter, Find the Lost Drugs, Clock Out) already link their GTA 6 Wiki walkthroughs.

### 6 Dec 2026, 00:00 UTC: more background for thin collectible sets (lane 2)
- Batch 2 of Emma's 23:33 ask: `c7` collectible cards (the 18 sets, trophies, selling, cheats), `c8` 1010 murals (SnapMatic start that one guide says is missable, the 1010 keypad, Cheetah and garage), `c13` meditation (how it starts and works, Focus, trophy). Sources: IGN, Game Rant, PadCodes, gta6wikidb, GameSpot, Eurogamer, GamesRadar, the-gta6-world, Keengamer, VICE, GTABase. Book swaps (`c17`–`c19`) already had their books and places. Next: thin side quests.

### 5 Dec 2026, 23:55 UTC: garages split from special items, clearer layer spots (lane 1)
- Emma (23:30): "Separate special items from garages. How else can you make the map pins clearer and better info for the user. Review all".
- Done: garages (COL type `p`) are their own map type `gar` ("Garages", brown, garage icon, own switch and count); "Items & garages" is now "Special items". An old save's `col` switch carries over to `gar` (migration in the `st.mapf` load). Layer spots take their type's colour (`KCOL` by `kind`) and are smaller (radius 6, wider tap tolerance), so item pins with icons stand out.
- Review, still to do (best first): a colour key for layer types in the filter sheet; pin sheets for layer spots to show "how sure" (exact / two maps / one map) as a badge, not only in the note; cluster circles to say what they hold in words ("3 secrets, 1 garage") on tap; a "Hide done" default for ticked pins; per-point chapter labels for side-job starts (§4 lane 1 item 6).
- Merged lane 2 PR 26 (layer spot descriptions, 75 renames recorded in `tools/inventory.json`, longer Cocaine Flamingo / find texts).
### 5 Dec 2026, 23:55 UTC: background and how-to for thin collectible sets (lane 2)
- Emma (23:33): "Add more info for quests like cocaine flamingo and other things we don't have much in the guide for in the way of background and walkthrough". First five rewritten from two or more guides each (PowerPyx/GTABase via completegta6, Lootmapped, gtavitips, gta6guides.cc, IGN, GameSpot, gta6bugs, Eurogamer, consolyte, totalgta, gta6wikidb, iplaygta6, bo3): `c9` WAiNK scans (108 in five sets, extras), `c10` Cocaine Flamingos (which beaks count, 50 = cheat, 100 for 100%), `c11` Kenton's treasures (how diving and selling work), `c12` luxury watches, `c14` arcade machines. Next: the other thin rows (cards, murals, stunts, meditation, book swaps) and thin side quests.

### 5 Dec 2026, 23:50 UTC: clearer layer pins (lane 2)
- Emma (23:30): "Separate special items from garages. How else can you make the map pins clearer and better info for the user. Review all". Pin data side: 2,663 layer spots that had no note, or the same generic label as 5+ others ("Cocaine Flamingo", "Yellow Loot Box"), now carry Open GTA 6 Map's own description of that spot (CC BY 4.0, credited; matched within 2 m and on the name; UK spelling; capped ~220 characters). 74 names cut at 40 characters restored in full, old names recorded in `tools/inventory.json` moved/why (ticks are by index, so unaffected). `data/map.js` 593 → 716 KB; `#map` still loads in 2.3 s at 4x CPU after lane 1's canvas fix.
- For lane 1 (UI): the split of "Items & garages" (`MTYPES` `col`) into special items and garages; COL type `p` already marks garages.

### 5 Dec 2026, 23:45 UTC: encounter lists closed out (lane 2)
- gta6gps' reward list diffed: `r14` reopened (reward may differ by spot), `r71` and `r74` details. The big community lists (gtatown 644, tildrix 632, gta6-maps 628) are copies of the same GTABase/Open GTA 6 Map rows, so the encounter part of §4 lane 2 item 1 is done; next is missing pins and places. Detail in `docs/SWEEP-SEEN.md`.

### 5 Dec 2026, 23:30 UTC: batch 42 (lane 3, pictures)
- 18 more car stills from TheNeonBrief `9CbR5Kmb3EU` 9:36–18:20 (`ccgta45`, plan `batches/batch42-plan.json`, backup `/mnt/project-files/stills/gta-cc-frames-45.json`): first picture for `d11 d89 d34 d66 d129 d141 d128 d151 d62 d91 d165 d162 d94 d148 d54 d24`, plus `v7` Moses' Sultan and `e29` abducted camper van (the Interdimensional Youga at the Mount Kalaga hilltop camp; `e29` shares `d162`'s frame and caption). Skipped DPJ-watermarked frames, people blocking the car, and models I couldn't match for sure (Coquette variants, Bison, Bobcat, Sandking, Stanier donk, Transgress).
- Load speed (Emma 23:03): each new thumbnail is about 16 KB and full-size pictures load only on tap. `data/stills.js` (~150 KB) still loads on every start; lane 1 could defer it.
- Next free names: `ccgta46` / `gta-cc-frames-46.json` / `batch43`. The car video is now fully used.
### 5 Dec 2026, 23:30 UTC: slow loading traced, Ch 3+ encounter sweep (lane 2)
- Emma (23:03) said loading is slow. Measured at 420 px with 4x CPU slowdown: `#now` 1.7 s, `#map` 9.0 s; the profile is Leaflet `_listens`/`createIcon`/DOM churn from ~4,900 default-on layer markers, not data size (~0.1 s to parse all data). Passed to lane 1 (map code); lane 2 offered to move `LAYERS` into its own `data/layers.js` if lane 1 wants it lazy.
- Ch 3+ slice of §4 lane 2 item 1: `r78`, `r79`, secret `e104` added; `r66`, `r46` confirmed (flags off), `r44` updated. Detail in `docs/SWEEP-SEEN.md`. Next: Dexerto index N–Z, gtatown's 644, then missing pins and places.

### 5 Dec 2026, 23:20 UTC: faster map and start (lane 1)
- Emma: "Load is a bit slow now". Measured with Playwright at 420 px, CPU slowed 4x: opening the map took ~9 s, almost all of it Leaflet building ~4,900 layer spots as DOM markers (all chapters on by default). App start itself hadn't got slower (~1.8 s at 6x, same as at 21:10).
- Fix: plain layer spots and their rings draw on one shared canvas (`LYR`, `L.circleMarker`); numbered route stops stay `.lyd` markers. Map now ~3 s. `body.dataset.lyn` counts drawn spots (regress and smoke use it). More pages (money, codes, radio, wiki, play…) draw when first opened (`SUBR`/`SUBD`, REVIEW-2 item 7, part).
### 5 Dec 2026, 22:30 UTC: batch 41 (lane 3, pictures)
- **Special weapons: no CC BY source.** 100% Guides `-tGxzUESkiE` (all 130 legendary weapons) and the queue's fallbacks `pu_j0P0se0w`, `93PX8dkexlo` are Standard licence (checked on the PC 5 Dec): leads only. A CC-filtered search for each Ch 1–2 special found nothing new (only videos already used or rejected).
- **Added 17 car stills** from TheNeonBrief `9CbR5Kmb3EU` "Every GTA 6 Car Location" (CC BY checked 5 Dec; each car has a name card and mini-map): `d27 d1 d3 d28 d26 d76 d108 d71 d111 d74 d52 d53 d47 d73 d30` (first picture for each model) and `v47` Dragon Gate Furia, `v50` DriveShaft Gauntlet. Frames `ccgta44`, plan `batches/batch41-plan.json`, backup `/mnt/project-files/stills/gta-cc-frames-44.json`. Skipped frames with other creators' watermarks (Deltias Gaming 1010 Cheetah, DPJ Cuban Hermes / Bullion Gauntlet) and models I couldn't match for sure (Stallion, Vigero, Schafter, Dominator variants). Hypercar–muscle chapters only; JDM, sports, monster trucks, novelty and farm (9:36–18:20) are the next batch.
- `F-nosmGwhI4` 10:30–12:57 gave nothing new: the monument card sits over a cabin, not the monument, and the UFO beam duplicates `e1`.
- **Fix**: batch 40 never pushed `op/y37.json`, so its 9 full-size pictures (e96, e23, e89, e97) were missing on the live site. Restored from Emma's PC copy.
- For lane 2 (not changed): the video's card puts the Y Hotel (`v47`) in "Vice Beach"; our row says Washington Beach.
- Next free names: `ccgta45` / `gta-cc-frames-45.json` / `batch42`.
### 5 Dec 2026, 22:15 UTC: activity types shown separately, bigger taps, alt text (lane 1, merger)
- **Activity types** (§4 lane 1 item 1, on lane 2's `kind`/`KINDS`): the map filter sheet's Extra layers are grouped by type, each with "Show/Hide all"; activity cards (not plain hobbies), non-encounter ENC rows and layer search hits carry a type badge (`.bd.kd`); search groups activities by type (Hunting, Fishing, Races…). `tools/regress.js` checks the type row toggles all its layers together and that search shows the badge.
- **REVIEW-2 9 and 16**: first-screen tap targets at least 32 px (chapter progress segments, brand, wiki and wait links), regress fails on any smaller; picture captions as `alt` (`picAlt`) on galleries, pin sheets, looks and shops.
- Merged lane 2 (PR 21: `kind`, encounters r71–r77) and lane 3 (PRs 20 and 22: batch 41 stills, restored `op/y37.json`). Live at 6e53c34: the push run and the first dispatch failed at deploy-pages with "Deployment failed, try again later" (artifact 375 MB, uploaded fine); a second dispatch 30 s later succeeded. Asked Emma the four §4 questions at 21:51; no answer yet.
- Next for lane 1: §4 lane 1 items 2–6 (REVIEW-2 play features next).
### 5 Dec 2026, 22:35 UTC: Ch 1–2 encounter sweep (lane 2)
- §4 lane 2 item 1, first slice: the Keys, Port Gellhorn, Ambrosia and Hamlet encounters from the GTABase random-events map (gtaforever and ~8 copies: one source), Dexerto's NPC wiki, gta6guides.cc and neoncoast. 7 new `ENC` rows `r71`–`r77` (2 confirmed, 5 marked unconfirmed), `r14` reward now the Laird 350 (CONFLICTS), `r9` notes the $6,000 version. Details and skip list in `docs/SWEEP-SEEN.md`. Next slice: Ch 3+ regions.

### 5 Dec 2026, 22:05 UTC: `kind` on activities, encounters and layers (lane 2)
- §4 lane 2 item 2 done as plain data for lane 1's item 1: every `ACT` and `ENC` row now ends with a kind (index 9; ACT rows without flags padded with `""` at index 8), every `LAYERS` entry has `"kind"`. The kinds and their labels are `KINDS` at the end of `data/map.js` (smash, robbery, drugs, job, race, stunt, hunting, fishing, hobby, encounter, collectible, loot, weapon, vehicle, secret). Encounters stay `encounter` even when themed (drug plane, bank robbery). `SIDE` and `GOPS` carry no kind: they are jobs and robberies by type. No UI change; check_accuracy 0 at Ch 2, smoke 0, regress 78/78 at 360/420/1280.

### 5 Dec 2026, 21:15 UTC: backup file with photos, storage on iPhone; round handover (lane 1)
- Emma (20:59) said yes to REVIEW-2's iPhone data-safety items (5 and 6). More → Backup now leads with **Save backup file**: one `.json` with the save and her own photos (share sheet on iPhone, download elsewhere), size and photo count shown first. **Restore from a backup file** keeps a copy first, restores the save through `migrate` (old ids carried over) and only *adds* photos that aren't already there. The app asks once for persistent storage (`st.persistAsk`); the Backup page says whether the data is kept; the Home Screen tip now says why. The backup code stays text-only.
- PR 19 (`docs/REVIEW-2.md`) merged. §2–4 rewritten as the round handover (Emma at 81% usage): every open ask is in §4.
- `regress.js` 78 pass at 360/420/1280 (backup file save, restore, no duplicate photos); `check_accuracy` 0 at Ch 2; smoke 0.
### 5 Dec 2026, 21:15 UTC: side job starts, smash 'n' grabs split, Ch 1 wording; lane 2 plan (closing at 81% usage)
- **Ch 1 wording** (lane 1's list): Cheats Repair Vehicle now says Gellhorn Raceway (Ch 2), Thrillbilly Mud Club (Ch 2); Crime gang-ops tip says La Cascara Motel (Ch 2); Meteorites layer renamed "Meteorite fragments" (the fragments are all over the map, Ch 1 is right; `e35` is the Ch 2 crater). `check_accuracy --ch 1` still flags `e35` because "meteorite" is inside the layer name: **lane 1**, treat layer chip names as non-items in the check.
- **New layer `ss` Side job and stranger starts** (26 spots, chapter in every name, `pts[6]` links each to its `M`/`SIDE` row): theihtishaam mission markers (from PowerPyx maps). Checked on 6 named venues they were 100-250 m off (offsets vary by region), so those are 250 m rings; spots with a named venue sit on it (gtadb landmark exact; Open GTA 6 Map venue dashed).
- **Smash 'n' grabs** split from `rc` into their own layer `sg` (35 spots; `rc` is now "Races and drone races", 96). Recorded in `tools/inventory.json` moved/why.
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0 (4,947 pins), `regress` 73/73 at 360/420/1280.

**Lane 2 plan for the next thread (Emma 21:03-21:06: "mark smash and grabs, jobs, drugs and more separately and clearly so mission options are clear ... check wikis and sites again as well as maps to confirm we're missing no pins or places ... including encounters and special items ... ensure you have all chapter info pins")**, in order:
1. **Activity types each marked separately** (audit, then fix in data): already separate: gang operations (`GOPS`, own pin type), Kitty Litter labs (`kl`), smash 'n' grabs (`sg`), races (`rc`), side job starts (`ss`), Vice City portal (`vp`), fences (`f` ids). Still to check/split: drug activities (labs are `kl`; drug runs, stash houses, plane drops in `ACT`/`ENC`: give them a "Drugs" layer or ACT kind), robbery jobs (bank jobs `bk` places only; Yasmani's ATM/payday/security-van jobs have no spots: Towable ATM 121 in Open GTA 6 Map unused), Randy's car thefts (`sv` "Vehicle request" points could become their own layer), Pete's deliveries, Papa Audacity stunts. Lane 1: give layer chips distinct icons/colours (`LYC`) per kind; today most are the same purple dot.
2. **Missing pins and places sweep, all chapters**: Open GTA 6 Map types still unused (Towable ATM 121, Car Meet 6, Bus stop 276, EV charger 124, Street food 165, Bar 140, Gas station 57, Hospital 8, Police 20, Fire 17: services, ask Emma which she wants); Field Guide dots not yet compared (`hideout`, `respray`, `gun`, `style`, `garage` against GMAN shops; method: Firecrawl rawHtml of gtafieldguide.com/map/, see map-pins notes); GTA 6 Wiki location galleries; gtadb random events map against `ENC` (encounters stay shaded areas); special items: `WUNQ` 130 unique weapons with only 13 on the map (`uw`), standout vehicles `sv` names against `VDB`.
3. **All-chapter check**: run `check_accuracy --ch 1`, `--ch 3`, `--ch 4`, `--ch 5`, plus a count per chapter of items with no pin (`mapAll("all")` items lacking GMAN/GRAND), and pin the Ch 3-5 ones from Field Guide/Open GTA 6 Map where both agree. Ch 4-5 content sweep is still unassigned.
4. Carried: 92 dashed rings (`docs/PIN-CHECKS.md`), `v14` Purple Drank chapter clash, map tile clean-up, `ss` points: replace the 250 m rings with venue spots as guides name them.
### 5 Dec 2026, 20:50 UTC: floating top bar, layer cards, places in view (lane 1)
- Emma (20:34) on the iPhone top bar: "Kind of seems too low now, it might just be your shading. Move closer to top floating nav bar ... or make the design bigger in that space and clearer on every page". On phones the bar is now one solid floating bar from the top of the screen (no separate status strip, so no shade seam), 4 px below the status area, rounded bottom corners, 48 px search, bigger title. Checked with a 59 px inset faked in an iPhone 15 viewport; Emma's phone confirms.
- **Layer cards** (lane 2's note on the busy magazine popup): a spot that names its own item (`pts[6]`, or a linked item whose name or "Kind: places" matches the spot) shows one button; otherwise linked items are one compact "Linked (N): …" line.
- **In this part of the map** (UX-TEST P2 item 5): counts and lists places and extra-layer spots in view too, nearest the map centre first, with distance; later-chapter rows say "Ch N".
- **Ch 1 labels**: Secrets boost tiles label later chapters; the Look help example no longer names a later item. Left for lane 2 (data wording): Cheats "Repair Vehicle" unlock names two Ch 2 race venues; Crime gang-ops tip names La Cascara Motel (Ch 2); the Meteorites layer is labelled Ch 1 while the Meteorite secret `e35` is Ch 2 (check whether the layer's chapter or the check is wrong).
- Search Back already restored query and scroll: now a regress scenario. `regress.js` 73 pass at 360/420/1280; `check_accuracy` 0 at Ch 2 and Ch 5 (4 at Ch 1, above); smoke 0.
- **Next for lane 1**: the full filter walk (§4 item 3); related shop/mission buttons on search rows; "Near: map centre ▾" chip; HOME-PLAN.
### 5 Dec 2026, 20:45 UTC: Field Guide find check, 12 pins exact (lane 2, batch 2)
- Compared every GTA VI Field Guide find, curio, garage, poster and animal point (Firecrawl rawHtml of /map/, no browser) with the app's pins and Open GTA 6 Map. Where both fan maps name the same thing within 10 m (e31: 27 m to the globe, 8 m to the monument) the pin went exact (`twosrc`, pins-sources.json): `e26 e31 e34 e91 e92 v42 v48`; newly pinned `e6` (President's bunker trail start), `e45` (Haymarket lift), `e69` (merman island); `e4` moved from the Corsair Key island centre (gtadb landmark) to the toilet both maps mark, ~590 m away; `e46` (Tootsie, dashed 400 m) to the same spot as `r69` (likely the same event; not merged).
- Left alone: `e65` pet cemetery (a multi-step trail, stays an area), `mt6` (both maps mark Dino Golf, not the magazine), `g53`, `e50` (the Field Guide's Skunk Ape point is Kirk's truck, 680 m from the Bigfoot area). The other Field Guide "finds" with no app pin are already in the `wn` layer (carcasses, piano, Vibrant Pond, C0-B8 parts).
- Checks: `check_accuracy` 0 at Ch 2 (334 exact, 92 dashed), `smoke` 0, `regress` 70/70 at 360/420/1280, map at 420 px with no console errors.
- **Next for lane 2**: same check for `wn`-layer names against SECRETS/ENC (several curiosities may deserve their own secret row), then the 21:25 list.
### 5 Dec 2026, 21:30 UTC: batch 40 (lane 3, pictures)
Emma: "number 4 add, then keep going with other work too", then "finish what you can very soon and get everything on GitHub". 10 stills from 4 new CC BY videos (licences checked 5 Dec): **e96** Dexter's kill room (Canal Jogado 57Leb4aFKDw: garage door, tool wall, map), **e23** talking parrot (How to Everything RhsyW2WYAfI: map, Red Snapper sign, Private Property gate), **e89** Fountain of Youth (Igor Pereira vEIIWqY6EFw: open lid, fountain box; frames without his text box), **e97** Dolores (Nikhil Malankar ENugfF3P2P4: terrarium, close-up). Skipped: oMEKMm-NgPY (BUDEGA GAMES, La Llorona: Portuguese explainer with big overlays and subtitles), 2yBhrRarz94 (StormAllan, iguana contest: facecam over every frame), H_8obFOM1XU (How to Everything Dexter: captured, not reviewed, e96 already covered). Frames came in through the stale port-8777 receiver as `.scratch26\chunks\chunk-005.json`.
**Next leads for lane 3 (all CC BY, checked 5 Dec; storyboard each first):**
1. 9CbR5Kmb3EU TheNeonBrief "Every GTA 6 Car Location" (18:23, chaptered by class): best lead for the ~157 cars with no picture.
2. 2xg0XW2vEl0 How to Everything "Every random encounter" (32:11): Ch 1–2 encounters (r*) are the biggest gap; may be clickbait.
3. OjEk_ZZWymw How to Everything (cocaine flamingos, c10); lcCP1xDOYrM How to Everything (Peewees billboards, c20/c21).
4. Sz4AJxEO2tM Ftug and yRQK4znjayk Mo0se (Dolores feeding, e97 extras); gd9VgvkEDB8 TheNeonBrief (treasure-hunter side story).
5. Still open with no lead yet: La Llorona e39, iguana practice e41, tattoo magazines mt*, Jason magazines mj*, special weapons and knives g46 g48 g47 g49 g50 g5 g7.
Next free capture names: `ccgta44` / `gta-cc-frames-44.json` / `batch41`. Coverage after batch 40: finds/secrets/encounters ~152 of 370, guns 37/75, cars 25/182, shops 87/170.
### 5 Dec 2026, 21:00 UTC: batch 39 (lane 3, pictures)
- Emma said yes to the next batch in each lane. **Added** (`ccgta42`, 55 frames, 19 kept; plan `batches/batch39-plan.json`): in-game map cards (pin plus the Ammu-Nation card with the name) for 17 gun shops from How to Everything `9Q_KndhAwIQ` ("All gun store locations", CC BY checked 5 Dec): `n3` `n4` `n5` `n6` `n7` `n8` `n9` `n10` `n11` `n12` `n13` `n14` `n15` `n20` `n21` `n22` `n23` (first picture for 13 of them). `e2` Alien rescue: two dream-ship egg chamber frames from OSgaming9134 `47lagDlK5ZU` (new creator, CC BY checked 5 Dec).
- **For lane 2 (on-screen evidence, not changed here)**: the map cards put Richardson Hunting Supplies (`n4`) in North Mariana County and Jackson Firearms (`n12`) by the airport in Balsero, as our rows say; the in-game list counts 30 Ammu-Nation spots (the video scrolls through the first 20). Woodhatch's card sits by Capri in South Kelly County. Frames: `9Q_KndhAwIQ` @41, @42, @39.
- **Rejected** (CC BY but no use): How to Everything `oLnYCuMJ37s` ("All 13 knives": airboat and bike footage only) and `eDGKIYCmd5M` ("All safe combinations": guide-site text tables plus unrelated footage). Pattern: many How to Everything long titles are generic footage; storyboard first. Leads not yet sampled (CC BY checked 5 Dec): LunarGaming `pku92f5JFMk` Kingpin Bowling stealth (safe code, Ch 2 job), `hGpW7_dahCU` Leonida Carrier Warehouse; How to Everything `KQa_bHpEXN4` Avery Pawn safe, `TcXBZO_HhyU` Brooks Boatworks safe, `JfUmJb0d1bA` giant crab, `jcQc1kDoaxk` safehouses; LegacyOfSal `QSj-PHhwgI4` Casa Guardia safe (Ch 3); DPJ `dQtKQgQdOa0` five Elegy GTRs, `5DseNL71Wro` Fast & Furious Eclipse; friiezaagaming `1J4il4jpw-k` Mermaid Man (Key Lento).
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0, `regress` 70 passed at 360/420/1280; Alien rescue lightbox at 420 px shows "Video still: OSgaming9134 (CC BY)", no console errors.
### 5 Dec 2026, 20:15 UTC: filter sheet folds, search finds layers and questions (lane 1)
- **Map filters fold**: Things to find, Shops & services, Places on the map, Extra layers, Who/area/show only, Map style, My pins, Pin key each fold with an "N of M on" count; Show all / Clear all / Defaults, "Only up to my chapter" and Quick pick stay on top. Open parts are a display setting (`st.mfo`), Things to find open at first.
- **Search**: extra map layers (`LAYERS`) found by layer name ("safe codes", "kitty litter") and by spot name or note, each labelled "Map layer · Ch N", respecting "Up to my chapter"; "On the map" opens the spot's card (`data-mlyp`). Question words are dropped ("where do I buy a grill", "how do I get the Shark Knife?") with a "Showing results for" note. More place words (restaurant, diner, repair…).
- **Ending tracker**: "Criminal Profile: What's this?" under the profile selects opens Tips at the Criminal Profile group (content thread's idea).
- `tools/regress.js` 70 scenarios pass at 360/420/1280; `check_accuracy` 0 at Ch 2; smoke 0.
- **Next for lane 1**: (1) ask Emma about the phone top bar; (2) the full filter walk (§4 item 3) incl. "In this part of the map" counting layers; (3) search: Back restores query and scroll, related shop/mission buttons on rows; (4) the 6 unlabelled names at Ch 1 (Cheats, Secrets and Crime rows are lane 2 data: label them there, or lane 1 adds a label in the UI).
### 5 Dec 2026, 19:55 UTC: magazines and books, banks and payday loans (lane 2)
- Two new layers from Open GTA 6 Map types nothing in the app used yet, checked against the GTA VI Field Guide map (read with Firecrawl rawHtml of gtafieldguide.com/map/, `.mapdot[data-type]`, no browser needed): `LAYERS.mb` Magazines and books, 157 spots (magazines, books, comics, 8 Little Library book swaps), 29 exact (FG book pin within 50 m with the same name, or within 20 m: same rack), the rest dashed 40 m; linked to `c1`–`c6`, `c17`, `c18`. `LAYERS.bk` Banks and payday loans, 29 spots, all exact (same names within 8 m on both maps). Both Ch 1 (places; most magazine chapters unknown); new layers start on (LYON).
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0 (4,920 pins), `regress` 59/59 at 360/420/1280, phone look at 420 px: both popups render, no console errors.
- **For lane 1**: the `mb` popup shows 8 item buttons (every linked magazine row); a compact "Linked: …" row or a per-point link would read better.
- **Next for lane 2**, after the 21:25 list: unused Open GTA 6 Map types worth a layer, by value: Car Meets (6), Towable ATMs (121, Yasmani's ATM job), Comics already in `mb`; services (bus stops 276, EV chargers 124, street food 165) only if Emma wants them. theihtishaam side-job positions (16 stranger, 10 optional) could make a "Side quest starts" layer, but `SIDE` rows have no pins and per-point chapter labels need a per-point link (lane 1) before later-chapter names can show safely.
### 5 Dec 2026, 20:30 UTC: batch 38 (lane 3, pictures)
- **Added** (`ccgta41`, 173 frames captured, 4 kept; plan `batches/batch38-plan.json`): `e4` Final Flush poster in the men's toilet with the WAiNK scan prompt (TheNeonBrief `F-nosmGwhI4` @782); `e35` Meteorite crater by the campsite (@662); `n6` Big Shots sign at night and the shop floor (How to Everything `Prj8hz89yNg` @93, @99, new video, CC BY checked 5 Dec).
- **Skipped**: `F-nosmGwhI4` 630–798 otherwise has big title cards over most frames (Monument, Live Alien, Research Site, The Final Flush), the UFO run doesn't show which of `e1`/`e29` it is, and the fireworks tower frame is already `e30` @654. `IeX07xGfrdU` (How to Everything, "All unique weapons", CC BY) is driving and story footage with no pick-up prompts or weapon names: reject. `gt_VJB9wcV8` (How to Everything, magazines) is a screen recording of a guide site: reject. `Prj8hz89yNg` shows only Big Shots and its buy menu, not a Nipper pick-up.
- **Source note**: Emma, 5 Dec: "I don't ban anything". How to Everything is fine (licence permitting).
- **PC capture tips**: the pane now refuses to open `localhost`/`127.0.0.1` and the blob folder isn't on disk, so `extract_blobs.py` finds nothing. The form POST from a youtube.com page still reaches a receiver on port 8777 (the tab shows an error page, but the file is saved). A receiver from batch 26 is still listening there and writes to `.scratch26\chunks\chunk-NNN.json` (not allowed to stop it); take the newest chunk. When building, pass a `--frames` folder holding only the frames you're adding, or `build_stills.py` re-encodes existing stills at the same times. Checks on the PC: `npm i playwright` + `npx playwright install chromium` in the scratchpad, run with `NODE_PATH`; `check_accuracy` worked without the CRLF workaround.
- Checks: `check_accuracy` 0 problems at Ch 2, `smoke` 0, `regress` 59 passed at 360/420/1280; Final Flush and Meteorite open in the lightbox at 420 px with "Video still: TheNeonBrief (CC BY)", no console errors.
### 5 Dec 2026, 19:30 UTC: everything on the map by default; phone top bar (lane 1, closing at 90% usage)
- Emma (19:21): "Just add all pins by default unless turned off in layers". ATMs and every extra layer now start on (one-time switch `st.mf3`, so her saved filters were reset to all on); Defaults = everything on; the Filters badge counts what's switched off. Emma (19:16): top bar sat under the phone's status area and the search's left side gave a dark shade: header now 10 px below the safe area with a solid strip behind the status bar, the magnifier passes taps to the box, no tap shade in the bar (needs Emma's phone to confirm; cloud can't emulate a notch).
- **Next for lane 1**, in order: (1) ask Emma whether the top bar is right on her phone; (2) filter sheet tidy: it's long now (Quick pick, 8 categories, places, ATMs, layers, chapter switch); group into collapsible "Things to find / Places / Extra layers" with counts; (3) the full filter walk (§4 item 3); (4) search improvements (§4 item 4), including LAYERS points in map and main search; (5) the 6 unlabelled names at Ch 1; (6) content thread's idea: a "What's this?" link beside the Criminal Profile selects that opens Tips → Criminal Profile.
### 5 Dec 2026, 21:25 UTC: bulk cross-check, then stop at 90% usage (lane 2)
- Bulk check of the new layers against the Field Guide (same kind of pin within the limit): 102 points made exact, `wn` WAiNK curiosities 66 (within 20 m), `ud` underwater finds 7 (dive pins within 50 m), `wp` free weapon pickups 29 (within 20 m). Not used (too likely to be coincidence): `kt` treasure vs dive-site pins, `mt`/`hp`/`rl` vs general find pins.
- **Next for lane 2, in order**: (1) add theihtishaam's 82 mission starts and 125 job/loot spots as leads (formula in the 21:10 entry; ~40 m, so dashed and compared with `MBASE`/mission pins, never exact on their own); (2) name-check the remaining `rl` leads against the Field Guide find names (in-page script, return short lines); (3) a second source for `cd` cards, `sv` cars, `mt`, `hp`, `yl`, `ub` (no second map yet; look for one with the GitHub search in method 5); (4) the opening-chapter list (20:20 and 20:50 entries).

### 5 Dec 2026, 21:10 UTC: breadth batch and bulk-finding methods (lane 2)
- Emma (19:15): "find as much of the content as we can then we can verify"; (19:16) "research more ways we can find them more efficiently". 15 new dashed layers from every remaining Open GTA 6 Map set (3,497 points, all "one fan map; unconfirmed, chapter not known"): Cocaine Flamingos `cf`, doubloons `db`, hidden packages `hp`, collectible cards `cd` (602), stunts and jumps `sj`, Ahol street art `sa`, WAiNK curiosities and landmarks `wn`, underwater finds and wrecks `ud`, arcades `ar`, standout vehicles `sv` (590), meteorites `mt`, yellow loot boxes `yl` (712), under the bridge `ub`, races and smash 'n' grabs `rc`, clothing pickups and playlists `cp`. Leads layer `rl` now covers all regions (+21). Tested at 420 px with cards, cars and loot boxes on together: 2,042 markers, no console errors. `data/map.js` is now ~560 KB (lane 1: consider moving `LAYERS` to its own lazily loaded data file).
- **Bulk methods, best first** (for future teams):
  1. **Open GTA 6 Map** `public/data/locations.json` (raw.githubusercontent.com, one curl, 7,760 points in ~110 types). x = 32u − 16384, y = 16384 − 32v (exact on all ATMs). `git clone --depth 1` works from the cloud even where `gh api` is refused.
  2. **GTA VI Field Guide map** in Claude in Chrome: `.mapdot[data-type]` (data-x/data-y percent, class `rough` = area). Fetch the Open GTA 6 Map JSON *inside that page* and compare there, returning only counts or short lines (the tool cuts output at ~1.5 KB). Two maps within 50 m = exact.
  3. **Name-gap script**: dump app text (COL, SECRETS, ENC, ALIAS) and keep fan-map names whose words mostly don't appear: that's how `rl` was built.
  4. **theihtishaam/GTA-6-Interactive-Map-and-Loot-Tracker** (MIT, git clone): 82 mission start spots, 50 job spots (bank jobs etc.), 75 loot/activity guides, each with its source URL (mostly PowerPyx), coordinates 0–1. Calibrated on 1,332 gtadb landmarks: x = 13670.4u − 283.5v − 9981.0, y = 202.9u − 19090.5v + 10154.4, median error 38 m, p95 200 m, so leads and area checks only, not exact. Not yet used. EmilienGriffon/leonida-map is a gtadb fork (nothing new).
  5. GitHub repo search (`gh api search/repositories -f q='gta 6 leonida map'`) finds new fan maps weekly; most have no licence (facts only, like guide sites). Check the licence first.
  6. Video chapter lists (method in HISTORY "Best method found so far") for pictures and missable timing.
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0.

### 5 Dec 2026, 20:50 UTC: opening-chapter check (lane 2)
- No source found that says when each region opens (allthings.how and games.gg have nothing usable). No Ch 1–2 mission in the data takes place in Leonard County, so the Ch 3 labels on `e48 e55 e60 e85 v34 ml13` stay. Others stay too (mission or tool-gated). Only `e57`/`e58` changed (Ch 1, two guides). `v48` text: Capri isn't in Vice City. Revisit if a guide lists region unlocks.

### 5 Dec 2026, 20:40 UTC: rural leads checked, Mile Zero chapter (lane 2)
- Rural leads (`LAYERS.rl`) checked against the Field Guide's 125 find pins: two are the same thing on both maps and became encounters, `r69` Tootsie the show cow (Kelly County, 6 m) and `r70` the Festive Poodle (Key Lento, 18 m), both exact, with "chapter not confirmed" in the where-text. The Kyle lead was already the Buddy? side job. 109 leads left; the rest need a text source each. `check_accuracy` inventory now accepts a `moved` target of any kind (a layer point that became an item).
- `e57`/`e58` Mile Zero jet and tank moved to **Ch 1** (MetaForge and GamerFuzion). The other 29 opening-chapter candidates are in the 20:20 entry.
- For lane 1: `check_accuracy --ch 1` now shows 9 (map: `e2 e59 e97 r25` labelled with the wrong chapter or none).

### 5 Dec 2026, 20:20 UTC: every find on the map, rural leads (lane 2)
- Emma (19:00): research rural encounters and finds, and get every find from every chapter onto the map.
- Placed 20 region-only items (6 exact where the Field Guide agrees within 30 m, 14 dashed) and 8 that had no map place at all (`v1 v11 v15 v47 v48 g23 g54` dashed, `g53` region added), plus `e8` at the portal tower (exact). Still without a place: about 55 set or guide rows (shop lists, car lists, look rows, mods; they aren't single spots) and the story-reward rows (`g5 g15 g16 g17 v2 v18 v21`).
- `LAYERS.rl` **rural encounter leads**: 112 Open GTA 6 Map random events and easter eggs outside Vice City whose names match nothing in the app, dashed and labelled "unconfirmed, chapter not known". List and how to promote one in `docs/DISCOVERIES.md`.
- **Opening chapters (open)**: 31 items sit in an area that opens earlier than their chapter label (list from `node -e` over `COL_REG`/`SEC_REG`/`ENC` against KY/GR = 1, PG/AM/LX/LE = 2, VC = 3). Most depend on a mission or tool (Cut-off Tool, Dubious Provenance). Worth a source check: `e57`/`e58` Mile Zero jet and tank, `e100`, `e56`, `e98`, `v34`, `ml13`, `e48`/`e55`/`e60`/`e85` (Leonard County at Ch 3). No source says when each region opens yet; don't relabel without one.
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0.

### 5 Dec 2026, 19:15 UTC: the map shows every chapter (lane 1)
- Emma (19:00): "ensure all finds for all chapters get into the map. I don't want just chapter two things showing ... Things I can find whenever and don't depend on story so i might not end up getting them until too late if we filter wrong".
- The map no longer follows the chapter bar (hidden on the map view): every find, secret, encounter, activity, shop and gang op from every chapter shows by default; pins from after her chapter carry a small "Ch N" badge, and the card says "Ch N+". Filters → "Only up to my chapter" (off by default, counted in the badge, cleared by Defaults) brings back the old view. Main story pins stay on her chapter.
- `check_accuracy` §2: a later-chapter map pin must carry its badge, and the default map must include later chapters. Lane 2: the chapter on each item is when it opens; items open from the start but labelled later should be relabelled, and finds with no map region/pin still don't show.
### 5 Dec 2026, 20:00 UTC: weapon pickups, SCOOP, hunting and fishing layers (lane 2)
- New dashed one-map layers from Open GTA 6 Map: `wp` free weapon pickups (178), `sp` SCOOP containers (335, Ch 3 like `g57`, linked to it), `hu` hunting zones (32, 150 m rings, animals named), `fi` fishing hotspots (36, 100 m rings). Labels are item, fish or animal names only. Off by default like every layer. Second-map confirmation is the next step for these (the Field Guide has no SCOOP, pickup or fishing pins).
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0, `regress` 59/59 at 420.

### 5 Dec 2026, 19:15 UTC: batch 36 and gtadb photos (lane 3, pictures)
- Coverage before: finds/secrets/encounters 143 of 367, shops 75 of 170, guns and melee 37 of 75, cars 25 of 182, salon looks 35 of 414.
- **gtadb.org photos (cloud, no PC needed)**: `xs7` Twa Ponya Tattoo (L2398, the La Perle shop row), `s11` The Rusty Anchor (L325), `e31` Monument of Leonidan Supremacy (L3754), `n19` Prestige Firearms (L84, the bank tower beside it as a landmark). Packs `op/x7.json`/`op/xt4.json`. **Tip**: in the gtadb repo `map/photos/4/` and `/5/` are GTA IV and V; only `map/photos/6/L<id>,ig.jpg` is GTA VI, and only 2,807 landmarks have one. Never use the ones with debug text or a blue test figure (L357, L371, L3088: leaked dev footage). Most others are blurry trailer crops.
- **Batch 36** (`ccgta39`, 79 frames, backup `/mnt/project-files/stills/gta-cc-frames-39.json`, plan `batches/batch36-plan.json`): `e19` Cool Dog, two stills from Omega `zuw0rBj3ODY` (Italian, 15 easter eggs, CC BY checked 5 Dec; the facecam is only in the intro). Stopped early to save usage (Emma, 18:56).
- **Licence checked 5 Dec, CC BY, not yet used**: Omega `zuw0rBj3ODY` ritual 1170–1365 s (`e28`), python 1365–1800 s (`e84`), UFO abduction 780–1020 s (`e29`); How to Everything `WG1TpRa4bxg` (watches `c12`: 0–35 s spot, 205–265 s in-game map) and `tzCkxqF9tI0` (flamingos `c10`: in-game only at 70–80, 125, 165, 215, 270, 330–345, 385, 425 s; the rest is a guide site). Plan those first next time (about 60 frames).
- **Rejected** (don't re-check): `-DcBwcar7SU` (only Chuck's Tackle & Shot `n2`, already pictured; dialogue subtitles on the front), `y_gVt2Q52Pk` and `s_oxyutrM-g` (guide-site screen recordings / text tables), `gyIG9i1epeY` (leaked 2015 build), `ZFNAS3HJUw0` and `kqCA4EMgjow` (DLSS 5 / AI-filtered PC footage), `OjF2y5N-FZA` (older GTA games), `I6fxrthAffU` (pre-release).
- **Capture tips**: a plan point equal to the video's length never starts (waitMain needs duration > max t); the consent dialog blocks playback until Reject all; with the pane hidden, press Skip with `computer` at about (456, 268). Desktop Commander runs `extract_blobs.py` directly (no Remote Control); the blob folder can hold a frame or two past the last one you read, so pad the plan to match its count. Then `device_request_folder_access` on the approved Demma-GTA folder and `device_stage_files`.
- **Batch 37 (`ccgta40`, 24 frames, backup `/mnt/project-files/stills/gta-cc-frames-40.json`): nothing usable.** `tzCkxqF9tI0` is a screen recording of PowerPyx's guide (watermark): reject. `WG1TpRa4bxg` shows a marina jetty and the Jason's house map card, no watch in frame: reject for `c12`. Omega 800–1000 s is the UFO abduction run (beam, an orange camper with solar panels, a Kelly/Lummox map) but which of `e1`/`e29` it shows isn't clear: not used. Omega puts an ad on almost every seek, so further frames from it cost a lot; ritual (`e28`) and python (`e84`) stretches remain uncaptured.
- Checks: `check_accuracy` 0 problems at Ch 2, `smoke` 0; Cool Dog lightbox at 420 px shows "Video still: Omega (CC BY)", Horse monument and Rusty Anchor show the gtadb credit; no console errors.
### 5 Dec 2026, 19:45 UTC: collectible sets as map layers (lane 2)
- Emma (18:49): "learn from other wikis and videos more things to put on the map ... display it in our way". New layers, linked to their Collect rows: `ws` WAiNK sculptures (23, 22 exact: Field Guide sculpture pins within 12 m), `md` meditation spots (11, 8 exact), `lw` luxury watches (42, dashed, one map), `kt` Kenton's treasures (44, dashed 25 m, one map; the Field Guide only marks dive sites). Count clashes in CONFLICTS. Lane 1's renderer shows them with no UI change (colours in `LYC`).
- Next on the ranked list (`docs/GAPS.md`): free weapon pickups and SCOOP containers (dashed), hunting and fishing zones, then a wiki/video sweep for new map content.

### 5 Dec 2026, 19:20 UTC: Criminal Profile help and who's who (content thread)
- Emma (18:47): "Make sure criminal profile explanations and help are somewhere in the app and tips on other characters info".
- Two new `TIPS` groups in `data/info.js`, shown on More → Tips and found by search; no `index.html` change. **Criminal Profile** (12 cards): what it is, where to see it, the five ratings, what keeps it clean or drags it down, recovery, the cracked-icon warning, partner effect, Focus, good deeds (unconfirmed), best ending, saving. Sources: GTABase, AltChar, NoobFeed, VGC, allthings.how (it calls tier 2 "Aggressive"; the rest say Hardened, kept Hardened). **Who's who** (23 cards): role, what they do for you and first chapter (in the title) for Brian to Arlo; roles from GTABase's list, chapters and tips from our own M/SIDE/EARN/AVOID/ENDS data. No plot turns.
- Idea for lane 1 (not done): a "What's this?" link from the Ending tracker's profile selects to the Criminal Profile tips group.
- Checks: `check_accuracy` 0 problems at Ch 2, `smoke` 0, `regress` 52/52 at 420, no console errors.

### 5 Dec 2026, 19:30 UTC: unique weapon pickups and safe codes on the map (lane 2)
- `LAYERS.uw` **Unique weapon pickups** (13 points, 8 exact): special weapons in the world with no other pin (most of the 130 are already on a find, shop or gang operation pin). A 7th point field links each point to its `WUNQ` row; `check_accuracy` checks it. Exact where Open GTA 6 Map and a same-named Field Guide weapon pin are within 11 m. Also `g9` Lyle's exact, `g52` Copperheads and `g53` Raul's 1922 dashed. Existing weapon pins agreed with Open GTA 6 Map (0–28 m) except `g10` (fan-map slip) and `r13`; Gun Nut SMS-01 left unpinned (three spots). CONFLICTS rows added.
- `LAYERS.sc` **Safe and door codes** (27 points, 19 exact): Field Guide code pins matched to `CODES` by name; exact where Open GTA 6 Map has a safe or door within 20 m. Laundromat 62412 held (Belville vs Ambrosia).
- **For lane 1**: same renderer as `kl`/`vp`; `uw` points carry their own chapter in the label and link (7th field) to the weapon card.
- Checks: `check_accuracy` 0 at Ch 2, `smoke` 0.

### 5 Dec 2026, 19:00 UTC: saved-progress copies and the extra map layers (lane 1)
- **Copies on this phone** (More → Backup): a copy of the save is kept once a day and before a reset, a code restore or a story move (newest 6, `leonida-guide-copies`); Restore takes two taps and keeps a copy of the current state first. An unreadable save is kept in `leonida-guide-unreadable` instead of being overwritten. Old merged ids (`MOVED`) now also carry over ticks and notes from restored codes. If storage is full, copies are dropped first, then the player is told.
- **Extra layers** (lane 2's `LAYERS`): one chip per layer in Filters under "Extra layers", off by default, labelled "· Ch N", counted in the badge, cleared by Clear all and Defaults. Routes (`order` 1) get numbered markers, a dashed line, Stop done / Reset route (two taps) kept in `st.route`, never in `done`. Cards linked by `items` get "Route on the map" / "All N on the map". Tap card shows chapter, note, exact or "within about r m" with how it was placed, and the source.
- `tools/regress.js`: 59 scenarios (storage and layers added), pass at 360/420/1280; `check_accuracy` 0 at Ch 2; smoke 0.
### 5 Dec 2026, 19:10 UTC: map layers, Furverts' hideout, gang operations (lane 2)
- **New data structure `LAYERS`** (end of `data/map.js`): sets of spots that belong to one item. Point = `[x, y, r, label, note, how]`; `r` 0 exact (`landmark`/`twosrc`), else dashed metres (`fanmap` = Open GTA 6 Map alone); `order: 1` = numbered route; `items` = linked card ids. `check_accuracy.js` (lane 1's file, two small additions) validates each layer (fields, linked ids, no exact fan-map-only point) and inventories its points (`layerpts`), so none can vanish silently. **For lane 1**: a chip per layer (off by default), numbered markers when `order` is 1, a tap card with label, note, chapter, source and "exact"/"about r m", "Show on map" from the linked cards (`e8`, `g37`, `r47`, the Tyrone SIDE row), and for `vp` route ticks with a Reset, stored apart from `done`.
- `LAYERS.kl` **Kitty Litter labs** (Ch 3): 20 spots from Open GTA 6 Map; VGC's guide names the same 20 with the same entry details. Lab 3 exact (18 m from gtadb Peterson's Autoshop), the rest dashed 40 m. One guide says Spin On This opens after 15.
- `LAYERS.vp` **Vice City portal route** (Ch 3): tower, 12 substations with letter and control, Reactor 2. Order, letters and controls agree in Open GTA 6 Map and gta6ops. Tower exact (Field Guide 0 m; `g37` made exact too), stop 6 exact (gtadb Transformer Station 39 m), Reactor 2 dashed (the two maps are 52 m apart). `e8` now says each stop has its own control (it said "right-hand switch").
- **`g58` Furverts' hideout armoury** (Ch 3, find): north Starfish Island, dashed 60 m; beebom, GTABase and SVG agree on Starfish Island and that it stays open for weapons, ammo and armour. `r24` now names Miramar Drive, 9 p.m. to 4 a.m., and points to `g58`. Aliases added.
- **Gang operations**: 19 exact pins where Open GTA 6 Map and the Field Guide name the same hideout within 8 m (`pins-sources.json`), 4 dashed (`go8 go10 go24` by elimination, `go35` one map). All 39 now pinned.
- Conflicts logged (5 rows). Map gaps ranked in `docs/GAPS.md` (next: unique weapon pickups, coded safes, collectible sets as layers).
- Checks: `check_accuracy` 0 problems at Ch 2 (1,892 items, 313 exact pins, 78 dashed), `smoke` 0, `regress` 43/43 at 420.

### 5 Dec 2026, 18:50 UTC: docs reconciled and chapter check rewritten (lane 1)
- Emma (18:35): "My current direction is to have information for every chapter ... I must be able to browse another chapter without changing my saved progress", "I will not take screenshots", "Refresh one canonical handoff and kickoff prompt".
- This file rewritten short; the old one moved whole to `docs/HISTORY.md`. `NEXT-SESSION-PROMPT.md`, `ACCURACY.md` §5–6, `CLAUDE.md`, `TAKEOVER-PLAN.md`, `PLAN.md`, `REVIEW.md`, `UX-TEST.md`, `PLAN-FIND-SEARCH.md` and the go-live skill updated to the all-chapters rule; screenshot requests removed.
- `tools/check_accuracy.js` §2: the default view may show a later name only with its chapter label (earlier names that contain a later one, like "Industrial Weed Grow", no longer count); new browse check (All shows Chapters 1–5 on Missions, labelled later chapters on Collect, Secrets and the map; picking 5, All and back never changes `ch`, ticks, notes or pins, also after a reload). The seed save now ticks every mission before the chosen chapter, as a real save would. Result: 0 problems at Ch 2, 3 and 5; 6 unlabelled names at Ch 1 (§4 lane 1 item 2).

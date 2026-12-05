# Handoff

*The one canonical handover. Rewritten 5 Dec 2026, 18:50 UTC (UX and data-safety lane) from Emma's brief of 18:35 UTC. Read this, then `docs/ACCURACY.md`. The kickoff prompt for a new team is `docs/NEXT-SESSION-PROMPT.md`. The old handover (picture method, pin method, sweep method, every Log entry up to now) is in `docs/HISTORY.md` under "Archived handover"; read it only for a past decision, source or method.*

## 1. Emma's rules (current; these win over anything older)
- **Where she is**: Chapter 2, Ultimate Edition, next story mission **New Look** (Pearl House Hair Salon, Port Gellhorn). She plays passively and spares people.
- **Every chapter is available** (rule since 5 Dec 2026; it replaces the old "strict chapter gating"):
  - Saved progress (`st.ch`, from the next unticked main mission) and the chapter you are *looking at* (the chapter bar, `st.fch`: 1–5 or All) are separate. Picking another chapter or All never changes ticks, notes, pins or the saved chapter.
  - The **default view focuses on her chapter** and stays spoiler-aware: Now, the home screen and the default map show her chapter. Anything from a later chapter that does show must carry a clear "Ch N" / "Chapter N" label. No blur, no tap-to-reveal.
  - **Search covers all chapters** by default, labels each result's chapter, and has an optional "My chapter" filter she can switch on.
  - Map and data chapter labels must be accurate (the label is the chapter it opens in).
  - Checked by `node tools/check_accuracy.js` §2 (default view clean at Ch N; browsing All shows Chapters 1–5 with labels on Missions, Collect, Secrets and the map; saved progress unchanged) and `tools/regress.js` (search).
- **No screenshots, ever.** Emma will not take screenshots (5 Dec: "I will not take screenshots. Remember this."). Don't ask, don't plan around them. Pictures come from CC BY video stills, Rockstar media, approved CC map sources or written creator permission.
- **Pictures must help play**: each one answers "Is this the place?", "What am I looking for?", "What does it look like?" or "Where do I interact?". Skip near-duplicates and frames with unhelpful overlays.
- **Protect her data**: never delete, merge or rewrite items, pins, notes or saved progress without a recorded migration that keeps old ids working. Filters, sliders, search and the map only change what is shown. `check_accuracy.js` fails if any item, pin or area id from `tools/inventory.json` disappears.
- **Sources**: `CLAUDE.md` "Where content may come from" (never-list included). Facts from guides, Reddit and X in our own words; single-source facts marked unconfirmed (`docs/ACCURACY.md` §3).
- **Working style**: commit and push after every small change (usage can run out without warning); keep this file current; end every app change with /go-live. Quality over saving tokens, but batch searches and read files in targeted pieces. UK English, compact on a phone (check at 360/420 px), lean (no needless cards or banners). Ask before anything that can't be undone.

## 2. State (5 Dec 2026, 18:50 UTC)
- **Live**: https://emmachilds98-wq.github.io/Demma-GTA/ serves `main`. Cloud sessions can't open github.io: there a green Pages run is the proof ("deploy succeeded, live files not checked from the cloud").
- **Size**: 1,891 items; 293 exact pins, 74 dashed, 42 shaded areas (`node tools/check_accuracy.js` prints live counts).
- **Pictures**: finds, secrets and encounters 143 of 367 have one; salon looks 35 of 414. Guns, cars and shops: recount with `node tools/coverage.js --md docs/COVERAGE.md` (the checked-in file is older: guns 37/75, cars 25/182, shops 75/170).
- **Already in the app** (don't rebuild): chapter bar with All and 1–5 that never touches progress; all-chapter search with chapter labels, aliases (`ALIAS`) and a My chapter filter; Back button stays in the app (`pushState`); search in the address (`#q=`); More reopens the last More page; Collect tools have their own addresses; map Filters badge counts every non-default setting; "Near here"; notes and own pins on every item; backup code; Move pin (`st.mv`).
- **Branches**: everything is on `main`. Scratch branches `claude/project-thread-z072ke` and `-z072ke-b35` hold frame data only: never merge. `claude/atms-open-gta6-map` can be deleted from github.com (Emma said yes; cloud can't delete branches).

## 3. Lanes this round (Emma, 5 Dec 18:35 UTC)
One coordinator in the project chat; three lanes, each one thread. Pull before each batch, push small commits, merge to `main` one at a time, run the checks in §5, then /go-live.

| Lane | Owns (only this lane edits) | Now | Done when | Status |
|---|---|---|---|---|
| **1. UX and data safety** (cloud) | `index.html` (navigation, search, filters, persistence, all UI code), `tools/check_accuracy.js`, `tools/regress.js`, `tools/smoke.js`, `docs/HANDOFF.md` §1–3, `docs/NEXT-SESSION-PROMPT.md`, `docs/UX-TEST.md` | (a) docs reconciled, chapter check rewritten: **done**; (b) storage audit and a safe backup/migration path; (c) map filter and slider walk (every control × reset × chapter × Back) at 360/420/1280; (d) search: synonyms and intents, result types and chapters, links to item, pin and related info, restore search, scroll and map view on Back | each item has a regress scenario; `check_accuracy` 0 at Ch 2–5, `smoke`, `regress` pass at 360/420/1280 | (a) done, (b)–(d) next |
| **2. Map and content research** (cloud) | data rows in `data/*.js` except `stills.js` (incl. `GMAN`, `GRAND`, `GPL` in `data/map.js`), `docs/pins-sources.json`, `docs/CONFLICTS.md`, `docs/DISCOVERIES.md`, `docs/SWEEP-SEEN.md`, `docs/GAPS.md`, `docs/PIN-CHECKS.md`, `mt/`, `pt/`, `tools/map-icons/` | (1) No Paws Clause: assess a separate pin for the Furverts' Starfish Island hideout linked to `r24`; (2) Kitty Litter labs: the 20 lab spots as a Ch 3 layer linked to Tyrone's missions (check `GAPS.md` and the data first); (3) Vice City portal `e8`: 12 LPL substations and Reactor 2 as numbered pins with route progress and reset conditions; (4) rank the other map gaps (individual collectibles, services, safes/weapons/SCOOP, fishing and hunting) by player value and confidence | each new pin has source, confidence, chapter and exact/dashed status recorded; no duplicates (searched by alias, place and reward); leads stay leads | not started |
| **3. Pictures** (Emma's PC, the only thread that may use the built-in browser pane) | `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md` | recount coverage; pick high-value gaps from `COVERAGE.md` and `PICTURE-QUEUE.md`; storyboard first, then small capture batches; integrate each batch before starting another | each batch live with captions that say what to notice; licence checked on the video page and dated | between batches (next names `ccgta39` / `batch36`) |

**Shared files.** `index.html` is lane 1's. If lane 2 needs a new kind of map display (a numbered route, a new layer chip), it adds the data with a plain structure in `data/*.js`, writes what it needs in its Log entry, and messages lane 1, which wires the UI. Every lane may add its own Log entry below and edit only its own row of the table; on a merge conflict here keep both sides' entries.

## 4. What's left, by lane (best first)
**Lane 1 (UX and data safety)**
1. **Storage audit**: list every `localStorage["leonida-guide"]` key and who writes it; confirm filters, sliders, search and map moves only touch display keys (`mapf`, `fch`, `q`…) and never `done`, `notes`, `myPins`, `myHide`, `mv`, look choices. Add an automatic local backup before any schema change (e.g. keep the previous state under a second key with a date) and a version number with a migration step.
2. **Chapter labels in the default view at Ch 1**: `check_accuracy --ch 1` lists 6 later names without a label (Cheats: Fighter jet, Gellhorn Raceway, Thrillbilly Mud Club; Look help text: "UFO abduction"; Secrets: Alien rescue; Crime: La Cascara Motel). Emma is at Ch 2 so they don't show for her, but a fresh player sees them. Label or reword them.
3. **Map filter walk** (from `docs/PLAN-FIND-SEARCH.md`): pin categories, place layers, ATMs, story, deadlines, edition extras, completed, labels, character, region, map style; Show all → one → Clear all → Defaults; search while a category is off; close/reopen, reload, chapter change, Back. Controls, markers and counts must agree. Then `docs/UX-TEST.md` P2: place layers in the pin count and "In this part of the map", nearest 5 of a layer with distance, "Near: map centre ▾".
4. **Search**: synonyms and intent words (gas/fuel/petrol, hospital, respray, "where do I buy…"), result type and chapter on every row, direct buttons (open item, show pin, related shop/mission), and Back restores the query, scroll and map view.
5. Later: `docs/HOME-PLAN.md` (one home, three-step first run), UX-TEST P3 (Quick row on More, desktop layout).

**Lane 2 (map and content)**
1. The three map findings in the table above. Sources Emma gave: Dexerto and IndiaTimes (No Paws Clause), VGC (Kitty Litter labs), GTA6Ops and GTA EXP (portal substations): facts only, in our own words, a second source before a pin goes solid.
2. Rank the other gaps in `docs/GAPS.md` by player value and confidence before adding anything.
3. Carried over: 42 dashed rings (`docs/PIN-CHECKS.md`); community encounter-list diff (gtaforever 538, gtatown 644) against `ENC`, then GTADB's random-events map; map tile clean-up (`mt/6` old icons on 14 tiles, collectible labels; HISTORY "map clean-up" entry); data clash `v14` Purple Drank Emerus (Ch 1 or Ch 3).

**Lane 3 (pictures)**: Ch 1–2 first. Shop fronts and interiors (Pearl House `hs17`, Bargain World `ks67`), special weapons and guns with no picture, collectible containers, entrances, safe doors, mission-start landmarks, then cars. Salon menus past the starter looks still have no CC BY source. Method: `docs/VIDEO-STILLS.md` and HISTORY "0. Next team" (playthroughs with timestamped chapters, storyboard sheets before capture, plans under ~150 frames, back frames up to `/mnt/project-files/stills/` at once).

**Not assigned this round** (pick up when a lane is free): car catalogue second sources (~110 "(one guide)" prices) and Car stats filters; Your look extras; special weapon stat clashes (`docs/CONFLICTS.md`); Chapters 4–5 content sweep; REVIEW item 10's QR code.

## 5. Checks before every merge and go-live
`node tools/check_accuracy.js` (data, inventory, chapters at Ch 2; also run `--ch 1` and `--ch 5` when you touch chapter labels), `node tools/smoke.js`, `node tools/regress.js --width 360|420|1280`, a look at the changed flow at phone width with no console errors, then /go-live. If a Pages deploy fails, don't re-run failed jobs: dispatch a fresh run (`gh api -X POST repos/emmachilds98-wq/Demma-GTA/actions/workflows/pages.yml/dispatches -f ref=main`), wait ~45 s, repeat once if needed.

## 6. Open conflicts
Detail in `docs/CONFLICTS.md`. Open and shown as unconfirmed: Shark Knife spot (`g46`), Dirt Merchants (`o11`), Richardson Hunting Supplies (`n4`), Jackson Firearms and Black Eagle (`n12`, `n16`), Hamlet Pay 'n' Spray (`ps5`), Lost Mines Souvenirs (`ks43`), Slinger Peacock Bay and Downtown (`ks2`, `ks4`), Southwind Pay 'n' Spray (`ps1`), egg-nest radio tower (`e64`), Vice City portal chapter (`e8`, Ch 3), '74 Vamos spot (`v33`), SCOOP containers and the Cut-off Tool (`v25`), Papa Audacity's start, Purple Drank Emerus chapter (`v14`), small special-weapon stat clashes. On-screen evidence settles them.

## 7. Practical notes
- **Sessions**: the picture lane runs in the Claude desktop app on `C:\Users\Emma\Downloads\Demma-GTA` (YouTube blocks cloud sessions). Everything else works in the cloud.
- **Cloud reach**: raw.githubusercontent.com works with curl; gta6wiki.wiki, rockstargames.com, api.gtadb.org and github.io don't (Firecrawl reads gta6wiki and YouTube pages). Leaflet is vendored, so the map works in cloud Playwright; close the welcome dialog before clicking (`closeWelcome` in `tools/smoke.js`).
- **Waiting on others** (don't chase): Emma's hand-saved GTA Wiki pages, gta6database's permission reply, gtadb's tiles.
- The old Claude artifact copy is frozen on purpose; only this repo is updated.

## Log (newest first; one short entry per batch)
### 5 Dec 2026, 18:50 UTC: docs reconciled and chapter check rewritten (lane 1)
- Emma (18:35): "My current direction is to have information for every chapter ... I must be able to browse another chapter without changing my saved progress", "I will not take screenshots", "Refresh one canonical handoff and kickoff prompt".
- This file rewritten short; the old one moved whole to `docs/HISTORY.md`. `NEXT-SESSION-PROMPT.md`, `ACCURACY.md` §5–6, `CLAUDE.md`, `TAKEOVER-PLAN.md`, `PLAN.md`, `REVIEW.md`, `UX-TEST.md`, `PLAN-FIND-SEARCH.md` and the go-live skill updated to the all-chapters rule; screenshot requests removed.
- `tools/check_accuracy.js` §2: the default view may show a later name only with its chapter label (earlier names that contain a later one, like "Industrial Weed Grow", no longer count); new browse check (All shows Chapters 1–5 on Missions, labelled later chapters on Collect, Secrets and the map; picking 5, All and back never changes `ch`, ticks, notes or pins, also after a reload). The seed save now ticks every mission before the chosen chapter, as a real save would. Result: 0 problems at Ch 2, 3 and 5; 6 unlabelled names at Ch 1 (§4 lane 1 item 2).

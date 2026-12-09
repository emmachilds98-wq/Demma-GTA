# Handoff

*The one handover, rewritten 8 Dec 2026 for the "use less" rules. Read §1–3, then your lane file in `docs/lanes/`. `docs/ACCURACY.md` for source and pin rules. Everything older (lane set-ups, Log entries, past methods) is in `docs/archive/` (index: `docs/archive/README.md`); read it only for a past decision, source or method.*

## 1. Emma's rules (current; these win over anything older)
- **Where she is**: Chapter 2, Ultimate Edition, next story mission **New Look** (Pearl House Hair Salon, Port Gellhorn). She plays passively and spares people.
- **Standing orders from Emma, 9 Dec 2026** (they win over older notes): (1) push finished, checked work to `main` and prove the deploy, with no asking between batches; (2) keep every stream moving, no pausing, research and learning continuously; (3) she is in **Chapter 2**: never name later-chapter missions, plot, endings or trophies in chat replies or thread reports (counts and "later chapter" only); in the app later content stays, labelled; (4) she wants full guides inside the app, so no outbound "see more" links where our version covers it (the Sources list, photo search and clothing-shop links still remain); (5) data from GTABase and other commercial guide sites: facts only, in our own words, no images, single-source facts marked "one guide"; (6) Opus for UI, planning and reviews, Sonnet for routine data work; (7) "settle clashes from sources": she won't check in-game, so log in `docs/CONFLICTS.md` and say what the app follows; (8) editions and pricing are out of scope.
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
- **Use less** (Emma, 8 Dec: "find more for less usage"; three accounts keep hitting limits): fewer threads, bigger batches, Sonnet for routine work, bulk sources first, checks once per batch, few chat updates. The rules are §3; they win over anything older.
- **Working style**: commit and push once per finished batch (sooner only if usage is close to its limit); keep this file current; end every app change with /go-live. Quality over saving tokens, but batch searches and read files in targeted pieces. UK English, compact on a phone (check at 360/420 px), lean (no needless cards or banners). Ask before anything that can't be undone.

## 2. State (9 Dec 2026, 03:00 UTC; full plan and gaps in `docs/ROADMAP.md`)
- **Live**: https://emmachilds98-wq.github.io/Demma-GTA/ serves `main`. Cloud sessions can't open github.io: there a green Pages run is the proof ("deploy succeeded, live files not checked from the cloud").
- **Size** (9 Dec): 3,838 items by the checker's count; 372 exact pins, 111 dashed, 41 shaded areas; about 6,800 map points; site about 620 MB. `node tools/check_accuracy.js` prints live counts.
- **Pictures**: `node tools/coverage.js --md docs/COVERAGE.md`. Finds/secrets/encounters 156 of 469, salon looks 35 of 414, shops 87 of 170, cars 56 of 279, guns 37 of 75. A Chapter 2 batch (Pearl House menu, salon menus, clothes shops, then the batch 43 cars plan) started on Emma's PC on 8 Dec; its Log entry gives the next free capture names.
- **Already in the app** (don't rebuild): chapter bar that never touches progress; all-chapter search (aliases, question words, Pages group, cars and guns by name, related buttons, "Up to my chapter"); map grouped like the game's pause-map index with Hide spoilers, Clear/Show all, Deadlines only, Near here, "Nearest to"; card-to-map highlight; names in text link; Hunt list with Found ticks and Next nearby; Area pickers and "counts towards 100%"; set rewards; full-page car/gun view with Compare; Your look tab (Secrets under Collect); walkthrough cards; notes, own pins, backup file with photos, Looking for, Right / Not right reports, Playing now, New since; Save for offline; app-only site; checks run before every deploy.
- **Plan**: `docs/REVIEW-4.md` §4 (ranked next upgrades) and §5 (data gaps). REVIEW, REVIEW-2 and REVIEW-3 are done.
- **Branches**: everything is on `main`. Frame-transfer branches (`claude/frames-*`, `claude/project-thread-z072ke*`) hold capture data only: never merge. The 66 merged old branches were being deleted from Emma's PC on 8 Dec (the cloud proxy can't delete branches).

## 3. How we work (from 8 Dec 2026; Emma: "find more for less usage", "write these improvements into the rules")
1. **Fewer threads, bigger batches.** At most two lane threads at a time, plus the pictures lane only while Emma's PC is on. Each lane merges its own batch to `main` after the checks pass; there is no separate merger thread. A batch is one coherent piece of work (roughly 45–90 minutes), finished with one commit, one push, one go-live and one Log entry of at most three lines.
   - **App lane**: `index.html`, `sw.js`, `tools/*.js`, `.github/workflows/`, `docs/REVIEW-*.md`, `docs/archive/UX-TEST.md`, `docs/archive/HOME-PLAN.md`. Progress: `docs/lanes/usability.md`.
   - **Data lane**: rows in every `data/*.js` (missions, info, secrets, shops, looks, finds, weapons, map), `docs/SWEEP-SEEN.md`, `docs/CONFLICTS.md`, `docs/PIN-CHECKS.md`, `docs/pins-sources.json`, `docs/GAPS.md`, `mt/`, `pt/`. Progress: `docs/lanes/content.md`, `map.md`, `looks.md` (pick one theme per batch).
   - **Pictures lane** (Emma's PC, Claude desktop app on `C:\Users\Emma\Downloads\Demma-GTA`): `tools/video-stills/`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`. Progress: `docs/lanes/images.md`.
   - A change in the other lane's files: put it in your Log entry as a request, don't edit it.
2. **Right model for the job.** Sonnet for routine work: data entry from a known source, pin checks, picture capture and registering, doc trims, merges. Opus for reviews, planning, tricky bugs and UI changes. Standard effort, no subagents. Ask Emma before using more (more threads, subagents, a bigger model or effort).
3. **Bulk sources first.** Prefer one whole dataset or list page to many single pages: the Open GTA 6 Map and GTA6Help datasets (raw.githubusercontent.com), the Field Guide map, wiki mission JSON, one round-up page, then targeted checks. Grep `docs/SWEEP-SEEN.md` before reading any source; batch searches into one call; don't re-read a source already logged there.
4. **Checks once per batch.** `node tools/check_accuracy.js` (0 at Ch 2; `--ch 1`/`--ch 5` only when chapter labels change) and `node tools/smoke.js` at the end of the batch. `node tools/regress.js` only when `index.html`, `sw.js`, the map or search changed: while fixing, re-run only what failed; one full 360/420/1280 run before go-live. Data-text-only batches skip regress. A phone-width look only at what changed.
5. **Read little.** grep and line ranges; never read this file or `docs/archive/HISTORY.md` whole. Keep this file under about 40 KB: when the Log passes about 12 entries, move the oldest to the top of `docs/archive/HISTORY.md`.
6. **Few chat updates.** One reply per finished batch, blocker or question; progress goes on the checklist; no status-only messages; short replies.

**Routine per batch**: `git fetch origin main && git merge origin/main` → work → checks (item 4) → commit on your `claude/...` branch → `git push origin HEAD:main HEAD:<branch>` → `python3 tools/check_live.py --dispatch --wait` → one Log entry here and one Progress line (what changed, checks, next step) in your lane file. On a doc conflict keep both sides; in a data file keep both rows and re-run the checks.

**If usage runs out**: a new thread reads §1–3, its lane file's last "next step" and any open PR, then carries on. Older lane set-ups (waves 1–5) are in `docs/archive/HISTORY.md`.

## 4. What's next (best first)
The long-term plan with every lane's next steps and the list of gaps with no source is `docs/ROADMAP.md` (updated 9 Dec 2026): keep it current when a batch lands.
The ranked plan is `docs/REVIEW-4.md` §4, the data gaps its §5. Each lane's exact next step is the last Progress line in its `docs/lanes/*.md`. In short:
- **Pictures lane**: the Chapter 2 batch on Emma's PC (Pearl House menu, salon menus past the starters, Ch 2 clothes shops), then `tools/video-stills/batches/batch43-plan.json` (cars). Gaps: `docs/COVERAGE.md`; leads: `docs/PICTURE-QUEUE.md`.
- **App lane** (Opus for UI changes; threads rotate, read `docs/lanes/usability.md` last Progress line): *Done 8 Dec*: map Focus chip, short search answers, Right / Not right on layer spots (+ nudge at 5), Collect folds, Good to know on finds/shops/salons/looks (data lane fills `GOOD`), pin strength and Peek chips, `tools/regress-all.js`. *Next, in order*: merge the two "Guns" search groups; map filter walk; one full page for finds/shops/looks (cars and guns have one); 100% page from her ticks; desktop two-pane. The "Near here" chip already exists (map middle); nothing more to do there. Checks: `node tools/regress-all.js` once before go-live (if the pin-sheet check fails at 420/1280, rerun that width alone).
- **Data lane** (one theme per batch): looks batch 2 (hair, tattoos, clothes: price, shop, character, picture link; exact salon and shop pins); car facts (sell value, tracker, seats, drive; 19 one-guide prices); pins toward exact (131 dashed, 97 unlinked `rl` leads, `ev`/`sf` second sources); Ch 1 short mission rows and side-job requirement checks; thin encounters against the community lists, two sources each; Ch 1 wording (`check_accuracy --ch 1`).
- **Waiting on Emma**: scene-only encounters with no reward (don't add yet); the REVIEW-4 Focus chip question.
- The full lane-by-lane list as it stood on 7 Dec is in `docs/archive/HISTORY.md` ("Archived from HANDOFF on 8 Dec 2026").

## 4a. Possible future plans (not started; Emma 8 Dec 2026)
- **Realistic in-game-style gun and car customisation menu** (Emma: a model that looks like it does in game as we build it, built from the custom menu adding parts, cheap on usage). Agreed approach: use menu walkthrough videos where the camera is fixed while parts swap. A script grabs a frame on each scene change (e.g. ffmpeg scene detection), OCR reads the part name and price off the menu, and Claude only matches labels to the app's data and spot-checks. App shows the frame as parts are picked; layer cut-out parts for combos. Pilot on one gun and one car first and measure usage before scaling. Video leads and capture belong to the PC thread; credit videos (CC BY only, `docs/VIDEO-STILLS.md`).
- **Not recommended**: true 3D (models can't be extracted, AI-made 3D looks off) and AI image or video generation (inaccurate, costly).
- **New-sites sweep** is the next data task: see the 12:50 entry in the Log (gta6bible.com, gta6wiki.io, gta6-wiki.org, other new sites, old sources).

## 5. Checks before every go-live
§3 item 4. The Pages workflow runs `check_accuracy.js` and `smoke.js` itself (job `checks`) and only deploys when both pass: a red `checks` job means fix and push again. If only the deploy step fails, don't re-run failed jobs: dispatch a fresh run (`gh api -X POST repos/emmachilds98-wq/Demma-GTA/actions/workflows/pages.yml/dispatches -f ref=main`), wait ~45 s, repeat once if needed.

## 6. Open conflicts
Detail in `docs/CONFLICTS.md`. Open and shown as unconfirmed: Shark Knife spot (`g46`), Dirt Merchants (`o11`), Richardson Hunting Supplies (`n4`), Jackson Firearms and Black Eagle (`n12`, `n16`), Hamlet Pay 'n' Spray (`ps5`), Lost Mines Souvenirs (`ks43`), Slinger Peacock Bay and Downtown (`ks2`, `ks4`), Southwind Pay 'n' Spray (`ps1`), egg-nest radio tower (`e64`), Vice City portal chapter (`e8`, Ch 3), '74 Vamos spot (`v33`), SCOOP containers and the Cut-off Tool (`v25`), Papa Audacity's start, Purple Drank Emerus chapter (`v14`), small special-weapon stat clashes. On-screen evidence settles them.

## 7. Practical notes
- **Sessions**: the picture lane runs in the Claude desktop app on `C:\Users\Emma\Downloads\Demma-GTA` (YouTube blocks cloud sessions). Everything else works in the cloud.
- **Cloud reach**: raw.githubusercontent.com works with curl; gta6wiki.wiki, rockstargames.com, api.gtadb.org and github.io don't (Firecrawl reads gta6wiki and YouTube pages). Leaflet is vendored, so the map works in cloud Playwright; close the welcome dialog before clicking (`closeWelcome` in `tools/smoke.js`).
- **Waiting on others** (don't chase): Emma's hand-saved GTA Wiki pages, gta6database's permission reply, gtadb's tiles.
- The old Claude artifact copy is frozen on purpose; only this repo is updated.

## Log (newest first; one short entry per batch)
### 9 Dec 2026: pictures wrap-up (Emma at 94% usage)
16 salon stills, 42 tattoo who values read from the menu label, handover written in lanes/images.md and ROADMAP.
### 9 Dec 2026: picture batch 66 (pictures lane)
Emma: "now continue all work", "optimise the usage". 1,291 frames from 6 videos (clothes: TJRH zKjyPqk8v4w, Mr Lawrence UuxCvTn_tpc, Dragonsubmann 0F46xHbG3lM; tattoos: DjNaky 305 2DB0jgtLvJc, Grand Theft Guides 6VmsusD1_CY, EPICTREASURE anvSEaXmxGY), matched by OCR: 274 stills (tattoos about 190, clothes about 80). Landmark notes: only 4 stay `placeable: true` (street, sign or building named on screen); area-only ones are now false. receiver.py takes PORT. Local checks not run (no Playwright on this PC); the Pages `checks` job runs them. Next: watches, salon looks, then the rest (see lanes/images.md).
### 9 Dec 2026: pictures lane paused (usage)
- Batches 61-64 and 63a/b live. Queue, counts and how-to: docs/lanes/images.md "Handover, 9 Dec". Nothing finished is left unpushed.
### 9 Dec 2026: picture batch 63b (pictures lane)
- 23 thrift-shop clothing stills (Bargain World, Nifty Threads); handover written in lanes/images.md; COVERAGE.md refreshed
### 9 Dec 2026: picture batch 63a (pictures lane)
- 31 tattoo, piercing and jewellery rows pictured (first tattoo pictures), matched by menu text
### 9 Dec 2026: Clothes, one who control (app lane)
- Emma: the switch at the top plus the new group buttons was confusing. Removed the Who chips; the Jason/Lucia switch alone decides: groups "<character> only", "Both can wear", "Not checked yet". Paused again.
### 9 Dec 2026: Clothes split by who can wear it (app lane)
- Clothes now lists every piece in groups Both can wear (44), Jason only (77), Lucia only (93) and Not checked yet (797, wearer unknown in the data), current character first, with a Who chip row (`ciWho`, `ciV.who`). Lane paused after this until a specific UI ask (usage).
### 9 Dec 2026: card size per Your look tab (app lane)
- Small/Big cards now remembered per tab (`st.lkSz[area]`, falls back to the old single `st.lkSm`); ROADMAP UI section updated.
### 9 Dec 2026: app updates itself (app lane)
- Emma: "for anyone using an old version that they wont manually refresh is there a way to force the update on next use". The deploy now writes `build.js` (window.BUILD = commit) and `version.json`; the app checks on open, on coming back to the front and on back/forward restore, fetches the new page and data fresh and reloads once (not while typing, at most every 5 min), then toasts "Updated to the latest version". sw.js: build.js network-first, version.json never cached, and a replacing worker reloads open pages, so copies already installed pick it up when the browser next checks sw.js. Committed build.js says "dev" (no checks locally). check_live.py skips build.js and checks version.json equals HEAD instead.
### 9 Dec 2026: picture batch 64c (pictures lane)
- clothes: Nola, Ferruccio Tucci, Endzone, Eris, The Wonder Whale, De'luge and souvenir shops (about 87 rows pictured)
### 9 Dec 2026: picture batch 64b (pictures lane)
- 54 clothing rows pictured: Suburban, Alpha Sports and more Mid
### 9 Dec 2026: Tattoo catalogue as cards (app lane)
The Tattoos tab shows the TATTOOS catalogue (data/looks.js) as cards like clothes (ttCard): search, parlour picker, body part chips (Arms, Legs, Torso, Back, Head and neck), kind chips, Want and Got, "Get it at" links (parlour pin, or the map's tattoo search for "Any parlour"). Pictures attach by exId("tt", [parlour, name]); check_accuracy now accepts xtt- ids (one per name at a parlour). Memento designs (names can give away story moments) show only with spoilers on (st.spo). Tattoos also appear in My items. Stale branches checked: the old lane branches predate main's history reset and their work is on main; frames branches are "not for merge". Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: picture batch 64a, clothes (pictures lane)
- 98 stills on 80 clothing, glasses and jewellery rows (Urban Legendz, Drip Drops, Slinger, This / That, Mid) from LaazrGaming's shop tour (lI-NvT5ZvQo, standard licence, credited), all OCR-matched. A few This / That frames carry the video's "subscribe" banner above the piece.
- New tools/video-stills/clothes-seen.json: 104 pieces read off menus (brand, piece, price, slot, still key, t), including ones not in CLOTHES. check_accuracy now knows CLOTHES and TATTOOS ids.
### 9 Dec 2026: My items replaces Salon trips (app lane)
Emma: "take salon trips off your look too" and "have an owned items area ... a wanted items tab within that". Your look tab "mine" (My items) with Owned and Wanted (st.lkMine) across hair, clothes, jewellery, grills and piercings for the picked character; clothes and jewellery cards gained Want next to Got (lkBtns); Now's list links to My items. lkPlanHtml stays unused. Search splits Controls and How it works results. Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: Controls / How it works split; Your look tidy; side menu pass (app lane)
Emma: "close buttons at a glance by default ... split controls with button explanations to mechanics and info"; "optimise the your look area ... ensure side bar across all areas is as we would want it". Controls (sub tips) now holds only button groups in 5 sections (TSEC entries with page "tips"; groups named Fighting combos / Melee combos land under Fighting); mechanics and info moved to a new More page "How it works" (sub "how", #hwList/#hwQ; note #howList is the Robbery page's). Topic links (data-tipg, side menu 4th entry) open whichever page holds the group (tPageOf). Buttons at a glance starts closed. Your look tabs: Hair, Clothes, Jewellery, Tattoos, Makeup, Nails, Beards, Piercings, Grills, Salon trips; jewellery shows as picture cards with Buy at links and a Jump to row. Side menu: each area splits Controls and How it works topics; Your look lists its tabs; Now has Your progress. Checks: accuracy and smoke 0 (17 More pages), regress 420 267/267 (Criminal Profile check now expects How it works).

### 9 Dec 2026: picture batch 62, salon leftovers, and OCR auto-matching (pictures lane)
- 40 salon stills from 4 standard-licence videos (credited). New tools/video-stills/ocr.ps1, ocr_match.py, register_ocr.py: menu frames are matched by on-screen name, no contact sheets (VIDEO-STILLS.md "Efficiency").
- landmarks.json cut to 20 placeable entries (readable sign, street or map name by the marker, "placeable": true); r8, r77, r55, r72, r65 rechecked: r77 and r65 show nothing placeable.
- Seen in menus but not in LOOKS_RAW: Top Tie, Silver Lines, Blonde Ash, Mid Fade Mohawk, Zig Zag Faux Hawk, Dark Chestnut Brown (facial hair).
- Still no still: Jc 2, Jh 7, Jb 9, Jk 24, Lh 10, Lk 16, Lm 22, Ln 13 (103). Next free ccgta64 (clothes), then 63 and 65 (batches/batch65-plan.json saved).
### 9 Dec 2026: clothes "Buy at" links; Who's who by chapter (app lane)
Emma: "take clothes shops out of your look and just link to their map pin and card from each item of clothings card saying where you can buy it". The Clothes shops tab is gone from Your look (shop data stays: map, Collect Clothes & style); each clothing card shows "Buy at: brand" with up to two branch links (open the shop's map pin and card) and "+N more" (map search). Who's who lists sit under "From Chapter N" headings with a Jump to row when there are three or more; tall pictures no longer stretch a row. Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: Clothes as cards in Your look; Jump to rows (app lane)
Emma: "Where are all the clothes make sure they come up like hair does in the your look and make the design well and fit our style". Clothes is now the second Your look tab (LKAREA "ci", label "Clothes"): big cards like hair (ciCard), a drawing of the kind of piece in its first colour until a picture exists (CISH shapes, CICOL colour words), colour dots, type chips, brand picker, search, Got filter, small or big cards; tapping the drawing opens the brand's shops on the map. Slot names with a stray " |" are tidied at load. Side menu Your look: "Clothes: every piece" (SNAV item 5th entry sets the Your look tab). Also sticky Jump to rows on Money, Robbery, Activities and Radio (JRP), and sticky rows now sit under the real header height (--hdrH). Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: picture batch 61, encounters, finds, unique weapons (pictures lane)
- 124 stills from 24 standard-licence videos (credited, Emma approved): encounters r55 Alan's wife (4), r71 VR gamer (3), r72 shark and cocaine boat (4), r116 Bert (4), r8 crooked cops (3), r65 prepper bunker (4), r77 ATV rally (4); finds c10 Cocaine Flamingos (6, Mariana County only), c14 arcade (4), c19 book swaps (12, all seven), c20/c21/c22 Peewees billboards (2/3/6), c34 fish (3); guns g37, g41, g43, g46, g47, g48, g49, g50 (map, entrance and weapon card or prompt each); secrets e27 carved tree (4), e99 signpost (3); cars v49 Spiderweb Coquette (8), v33 '74 Vamos (3, captioned as shown: tow yard and the impound-search map, spot still unconfirmed).
- New: tools/video-stills/landmarks.json (88 location frames: item, landmark text seen, minimap names where readable) for the pins thread.
- Skipped: skD4GeYV94g (HarryNinetyFour creepy photos, no matching item: c24 Tomas' photo needs another video), hBZ5kXiIkzs (e11: this is the Vice City East Cell Tower mission, not Manifest Canyon), c34 fish (most of the video is real-world fish footage; only 3 in-game frames), r8 first frame (big overlay text), most story frames. Some videos carry a small header banner or channel logo (c10, c14, c19, V1iR, XZTs): kept where the banner is off the subject.
- check_accuracy: only the site-size warning. Smoke 0 problems. Frames backed up as Downloads\gta-cc-frames-61.json (safe to delete). Next free ccgta62 / gta-cc-frames-62.json. Receiver port 8801 (kill stale receivers first: two listeners on one port).
### 9 Dec 2026: side menu and More review (app lane)
Emma: "review side menu and more area and improve where needed for current version". SNAV_CFG items take a 4th entry (a Controls topic) that opens that topic: each area got a "How to" or "Good to know" group (gun colours, shooting, driving, stealing cars, fishing, hunting, Kill or spare?, Criminal Profile, police, loot bags, finding missions, people you work with); Cheats moved under Secrets and codes. More gained a Quick guides chip row. Topic links scroll clear of the sticky Jump to row. Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: Controls lead with buttons; pin-sheet fix (app lane)
Emma: "give clear controller instructions then with written description in short". Each control card opens with a tinted button box (TIPS flag k in data/info.js, 55 written by hand; otherwise the first button phrase in the text for the four control sections; k:"" hides it), then the name and a muted short description. Pin sheet on a small phone: after scrolling the map up, pinInView checks again 350 ms later (and once 600 ms after any sheet opens), which fixes the long-flaky regress check. Checks: accuracy and smoke 0, regress 420 267/267.

### 9 Dec 2026: Controls page tidy (app lane)
Emma: "Clean up the controls area too and improve its design and readability". The 44 Controls groups now sit under 8 coloured sections (TSEC in index.html, matched by group name; Moving and camera, Fighting and guns, Driving and travel, Stealth and Focus, Police and trouble, Life hobbies and people, Story and getting about, Good to know) with a sticky Jump to row and a clearer intro. Checks: accuracy and smoke 0, regress 420 266/267 (old flaky pin-sheet check).

### 9 Dec 2026: UX batch and clearer map pins (app lane)
Emma: "learn from their design to make our pin design and how it shows better"; "clearly see what pin it selected as it's very crowded". After studying GTABase's map (ideas only, nothing copied): layer dots get our own white symbol per kind from zoom 2.8 (canvas, LYSH/LYK/gDot), pairs and threes stop clustering from zoom 2.5, rough-area dashed circles only from zoom 4.8 or on the chosen pin. A Map link now dims every other pin and the tiles (#lmap.hion) and shows a "Showing: name · Show all pins" bar (#hiBar). Same push: Secrets in app colours, folded long pages with Jump to, one-row Collect top, More as Settings and Help, Back to top. Checks: accuracy and smoke 0, regress 420 266/267 (old flaky pin-sheet check).

### 8 Dec 2026: picture batch 60, Your look salon menus (pictures lane)
- 153 stills on the look rows (Emma: "the hair and your look areas need most images"): from MrRedRivers' three all-looks videos (xfYu3PIdrNk Lucia hair/creative/colours, B6WzK9cGonc Lucia hair/makeup/nails, 8LXpV-dFCuU Jason hair/creative/colours/beards) and EPICTREASURE's Fabiola nails and makeup (60ZJe4VzoYI, pXI9ymJrqtw; both in-game, not database-site recordings). Each frame shows the salon menu with the look's name, so a still is only on a row whose name is on screen. Added: Lucia hair 28, creative 6, colours 7, makeup 20, nails 28; Jason hair 13, creative 26, colours 6, beards 10. Also mj7 (Hipster Mustache) four location frames from s4S09CTuWE8 (Eternity Apartments, confirmed by data lane) and the batch 59 salon previews onto lkJb Hipster Mustache, Lumberjack, Cowboy Horseshoe Mustache and lkJh Rose Buzz Cut, Green & Red Shards.
- Still bare (name never on screen in these videos): Jason's Mutton Chops, Square Goatee, Van Dyke, Garibaldi, Royale, most Jason colours, many Lucia makeup/nails with only the ones above done, Star Dazzle / Scalp Web / Cobra-style buzz cuts. Need another video that scrolls those menus.
- check_accuracy: only the site-size warning (1699 MB, over the 1 GB Pages limit: needs the second-site plan). Smoke 0 problems. Frames backed up as Downloads\gta-cc-frames-60.json (safe to delete). Next free ccgta61 / gta-cc-frames-61.json.
### 8 Dec 2026: picture batch 59, Ch 1-2 Snapmatic animals, magazines, secrets, gun finds (pictures lane)
- 108 stills from 31 standard-licence videos (credited, Emma approved): Snapmatic animals c25 to c33 (GuidingLight, 2 to 4 each: Activities-map card, map, scope view), Jason's magazines mj3, mj4, mj5, mj8, mj9, mj10 (Postmode, Easy Gaming Guides, Dan The Delight, Dragonsubmann: map, building, prompt, salon preview), mj7 (salon preview only), tattoo magazines mt1 and mt14, secrets e20 BURG labs, e25 Karen, e28 Capri ritual, e48 In the Tall Grass, e55 San Andreas house, e62 bottles (10: map and shore for bottles 2 to 6), e72 Kraken (wreck and map only; no frame shows the Kraken), e77 Scarface motel, e79 Domestobot, e80 Donnie's stash, e102 Fatal Incursion, guns g5 and g7.
- Skipped: e85 Mount Hailes (Ta9mVMXX8j8, word-by-word captions over every frame), e103 mermaid (DXUtMPOjNu4 is a beach mermaid man, not the camper paint job), e70 robot dolls (QlqvLep9N9c, big captions), g39 Hamlet warehouse (7V7zR22ZCW8, subtitles on every frame), bodies and mission scenes in e25, e28, g5, g7. Data lane: s4S09CTuWE8 places mj7 (Hipster Mustache) at Eternity Apartments, our entry says the hotel by the police station in Southern Tequesta; no location frames were registered for mj7 until that is checked.
- check_accuracy: only the site-size warning (1680 MB). Smoke 0 problems. Playwright wasn't in the repo: ran with a scratch install (NODE_PATH). Frames backed up as Downloads\gta-cc-frames-59.json (safe to delete). Next free ccgta60 / gta-cc-frames-60.json. Receiver port 8801. A form POST only lands once the page is left alone (the tab sits loading for ~30 s per 30-frame slice with the pane hidden): send one slice per call, then wait for the chunk file before the next. Skip clicks: the JS click on YouTube's Skip button doesn't work, press it with `computer` at the screenshot-frame coordinates (viewport 1024 wide, screenshot frame 800).
### 8 Dec 2026: side menu, refresh, new logo, night map, share links, progress page, ranked tables (app lane)
Emma asked for a top-bar refresh, a logo picture with no text under it, a side menu from the logo, and ideas 2-5 (not 1 or 6). Logo = inline SVG palm and sunset (also icon-180/192/512.png); `#rfBtn` refetches page and data past every cache and reloads; logo opens `#sideNav` (SNAV: six areas with dropdowns); map Night chip (`st.mapNight`); `#p=<id|l:k:n|g:n>` links open the map on a pin, Share on pin, spot and place sheets; Hunt list overview has a total, bars and a sort (`st.huSort`); Car/Gun stats get a Ranked table (`st.dbTab`). Checks: accuracy 0, smoke 0, regress 265 at 420 and 1280; 360 keeps the older search "safe"/"shop" scrollWidth flag (body clips it).
### 8 Dec 2026: faint pins, one pin per route, walkthrough Map buttons (app lane)
Emma: "pins actually faded unless chosen to view", "not all missions parts appear in the map if its multiple steps", "locations should have hyperlinks to the map area". Pins Auto = Faint until a search, My list, Focus, Deadlines or a view of 3 groups or fewer; ordered routes show one "n/N" pin with Show all stops; WALK/WALKM steps `["text", ref or [x, y(, r)]]` and `startAt` get a Map button (content lane's 90 refs merged), check_accuracy flags refs that resolve to nothing. Known, older: search "safe"/"shop" at 360 reports scrollWidth over the screen (body clips it; not from this batch).
### 8 Dec 2026: picture batch 58, Ch 1-2 encounters, tools, bat, flash grenade, headscarf (pictures lane)
- 41 stills (standard-licence videos, credited): r2 Caleb's tractor (Kyrvex vkEx0USskF0, 3), r3 Beefslap (WeeGrind 4bldu0K_-64, 3), r7 Sal's vigilante job (Vice Relapse 9Q6SMUqmX2s, 4), r88 bear in a dumpster (Gaming Skeptic Zu7DkRfgR2A, 2), r87 Hollow Earther (Postmode x15vapNhYhs, 3), r89 drive-thru (Postmode mbNPhH2fY0Y, 3), r99 gasoline bathtub (Skill Games Fe2cMndQjmc, 2), r123 bottle shooting (Maxemilio NOnfFRl3nHk, 4), r82 Wendy and Ronny (FallenCurly YaLnDZdRnLE, 3), r133 Jimmy Figg (Postmode kiAQEVPwp7Q, 4), hammer w65, wrench w68, crowbar w66 (TheHauntedBroomstick RcS8xjL8Sgg, 4 frames), bat w63 (FAISAL ALANAZI R4n5nEzF3Lk, 2), flash grenade w73 (Horizon Gaming wShQdOyKf60, 2), Silk Headscarf look row (GriMzvX qSd9CJG17-Q, 2).
- Skipped: r106 Bigfoot (LZSdJtoBnb8 shows a different Watson Bay mangrove Bigfoot, no telescope), r40 ghost (KcNySFI1c60 too dark, jump scare). Data lane request: r89's video places the drive-thru at a Taco Bomb in Waning Sands, our entry says Pollo Diablo (Port Gellhorn/Millport): please check and log in CONFLICTS. Horizon Gaming frames carry a small channel logo and a blue chapter caption in the corner, clear of the menu.
- check_accuracy: only the site-size warning (1666 MB). Smoke 0 problems. Frames backed up as Downloads\gta-cc-frames-58.json (safe to delete). Next free ccgta59 / gta-cc-frames-59.json. Receiver port 8797 was free (8791/8792 had stray listeners); slices of 20 frames POST fine, one 40-frame POST hung the tab.
### 8 Dec 2026: map pin strength Auto (app lane)
Map "Pins" chip now starts on **Auto**: pins fade only where they crowd the visible map (measured coverage, with a gap so it doesn't flicker), full strength where sparse; taps cycle Full, Faded, Faint, Auto. Faded, Faint and Peek now also cover ATMs, shop places and the canvas layer dots they used to miss. Regress +1 scenario; the one-source card check moved from mj1 (now two sources) to v16. Checks green at 360/420/1280.
### 8 Dec 2026: picture batch 57, glasses, a fur hat, Molotov and flare gun (pictures lane)
- 25 stills (standard-licence videos, credited): 16 glasses and hat rows in Your look → jewellery (Square Navigators, Browline, Shield Aviators, Curved Wrap, Rectangle Aviators, Round Shades, Double Bar Aviators, Cat Eye, Rimless Metal, Edgy Cat Eye, Octagonal, Fur Bucket Hat; Grand Theft Guides eRM5rkptS8Y, LaazrGaming TE-krTd3hLo and lI-NvT5ZvQo shop menus), Molotov w72 (MarvinGTA Xpav2gVK2Wo: map, shed, crate prompt) and flare gun w75 (Pxl_ninja 0YDMOvjtufs map and container; AGXG qwyCTX1q3Ng crate prompt "Flasher Flare Gun", no separate special weapon exists in WUNQ so it stays w75).
- Skipped: skidman_studio Uo9sqeGGJ_8 (burnt-in captions); LaazrGaming sportswear video oHsArxVytHY (no target items; Eris/Endzone hats only as shop-floor prompts). Fishing Shades, Bucket Hat, Beach Visor, Raffia Panama, Eris Elite Cap, Silk Headscarf, Wide Brim Sun Hat not shown. Bushcraft knife w60, bat w63, crowbar w66, wrench w68, flash grenade w73 did not appear.
- The browser kept the frames in memory (no blob folder), so I sent them out in 40-frame form POSTs to receiver.py on port 8792 (8777 and 8791 had stray listeners). Ads needed hand-clicking on Skip every 5-8 frames. Frames backed up as Downloads\gta-cc-frames-57.json (safe to delete). check_accuracy: only the site-size warning (1659 MB). Smoke 0 problems. Next free ccgta58 / gta-cc-frames-58.json.
### 8 Dec 2026: picture batch 56, melee and two encounters (pictures lane)
- 18 stills (standard-licence videos, credited): Ammu-Nation menu frames for w38 combat knife, w40 baton, w61 EDC knife, w62 diving knife (AcezProduction V81P61mE4CQ); weapon-wheel frames for w64 golf club, w65 hammer, w67 machete, w69 pool cue (Matt fDXKW7Y8h44); golf cart club bag for w64 (sadeqe info F3fwIsHXteA); stun gun map and wheel for w74 (Taser Guy jshCTdE_VUo); r21 mother and daughter thieves (Lynnx Gaming 2N4qopIIxYc); r54 plane crash (CJGTutorials Z3B5Gj5VyPo).
- Rejected: nWGmnkhez8k (text slideshow, no gameplay), xyJ2IL5NsJY (facecam). Still no picture: w60, w63, w66, w68 (only a "Torque Wrench" wheel frame, name unclear), w72, w73, w75, and most Ch 1-2 encounters: YouTube cut off the name searches after about 8 queries. Port 8778 was in use by another session's receiver (its chunks 010-011 hold my frames); I used 8791.
- check_accuracy: only the site-size warning (1657 MB). Smoke 0 problems. Next free ccgta57 / gta-cc-frames-57.json; frames backed up as Downloads\gta-cc-frames-56.json.
### 8 Dec 2026: picture batch 55, guns and four encounters (pictures lane)
- 50 stills. 42 on guns: w9, w11, w12, w32, w37, w39, w41-w45, w47, w50-w54, w57-w59, w70, w71 (22 from Fire Mountain x6R28Fx0fP0, standard licence, credited; 20 Ammu-Nation menu frames from AcezProduction V81P61mE4CQ). 8 on encounters r58, r70, r80, r81 (videos qyUhkZzfTq8, -TP3cEIaPD4, GsjMcuCy3w0, 4wDOtwE2L_w).
- Still no picture: w38, w40, w60-w69, w72-w75 (not taken in this batch; frames for them weren't kept). Most other Ch 1-2 encounters untouched: the YouTube encounter search was stopped early.
- check_accuracy: only the site-size warning (1655 MB). Smoke 0 problems. Playwright wasn't installed in the repo: ran with a scratch copy (playwright 1.65 matches Emma's installed browsers).
- Next free names ccgta56 / gta-cc-frames-56.json; frames backed up in Emma's Downloads as gta-cc-frames-55.json. Untracked `yt-ENugfF3P2P4-0043/` in the repo root is an old scratch file (5 Dec), left out of the commit.
### 8 Dec 2026: picture batch 54, watches, hats, glasses and Dan The Delight (pictures lane)
- 69 stills. 34 on c12 Luxury watches (one location frame each: map card or the room, watches 1 to 34, Grand Theft Guides CkmRZ2tIa4I). 11 Grand Theft Guides watch-store menu frames on the Triple Chronograph, Takio, Classic Analog and Eraso rows, 1 TJRH Nola frame, 8 Grand Theft Guides hat frames (Vice Beach Cap x4, Three Sheets, MID Modern, Always Late, Slouch Beanie), 1 TJRH Classic Aviators. 14 Dan The Delight frames (standard licence, credited) on mj1, mj2, mj6, mt10, mt11, mt12, v9, v12, v15, v22. Videos all standard licence.
- Rejected: Journey Gz 2sQC0e0VF3I (streamer facecam and OTR watermark, no jewellery), Dan videos for mj11, mj12 (Lucia on screen, ours are Jason's magazines), mt3, mt4, mt9 and v11 (too dark or wrong spot). No Lion Signet Ring or glasses frame in TJRH. Hats video covers 213 hats but only 5 of our 12 hat rows are in it. Note: Aline's Thrift Takio watch ($107, golden yellow) and Hamlet Takio black and gold ($44) aren't in the JEWEL data.
- Next free names ccgta55 / gta-cc-frames-55.json; frames backed up in Emma's Downloads as gta-cc-frames-54.json.

### 8 Dec 2026: planner extras (app lane, not yet pushed)
- More, Cheats: "Closest to unlocking" (top 3 cheats whose unlock the app counts from challenge ticks). More, Challenges: "Sessions left to 100%" (rough minutes per 100% row in `HC_MIN`, our own guess, scaled by her ticks; 30/60/90/120 min session chips, `st.sesm`). Tips: new "Myths checked" group (8 myths from gta6.house, se7en.ws and GameRant; most marked two or one write-up). Data-lane request: add more myths to that TIPS group as they're found; tune `HC_MIN`. check_accuracy 0, smoke 0.

### 8 Dec 2026: pictures on jewellery, piercing, grill and radio rows (app lane)
- Emma (via pictures lane): batch 53 pictures weren't showing. `exRow` and the radio list now show a thumbnail (count if several) that opens the lightbox; `check_accuracy.js` now knows the xjw-/xpc-/xgz- and rd ids. Went live together with batch 53.


### 8 Dec 2026: picture batch 53, jewellery, piercings, grills and secret radio (pictures lane, not yet live)
- 81 stills registered on 48 ids. 49 from Grand Theft Guides' shop-menu video (Rj2alOXiKqA; standard licence, credited; the footage carries a LaazaGaming watermark in places): 26 on jewellery rows, 15 on Lucia's piercings, 5 on Jason's, 3 on grills. 16 from Arekkz Gaming's secret radio video (spgE1XHEyg4), each on both rd23/rd24 and e16 Secret radio stations (map cards, entrances and poster scans; 32 attachments).
- Rejected: EPICTREASURE jewellery, eyewear and hat videos (wFmJgl9I5og, Vi60Sxb8ie0, 9I--m8oBxdY): all three are screen recordings of a database site, so glasses and hats still have no picture. Skipped from the kept video: Bejeweled Body Chains (swimwear shot) and frames where the on-screen name lagged the item.
- App-lane request: jewellery (xjw-), piercing (xpc-) and grill (xgz-) ids and radio rd23/rd24 are not in check_accuracy's inventory, so it flags 96 lines ("no item with that id") until exRow and the radio list show attached pictures. Smoke 0 problems. Next free names ccgta54 / gta-cc-frames-54.json; frames backed up in Emma's Downloads as gta-cc-frames-53.json.

### 8 Dec 2026: pictures lane paused (usage limit)
- Live at batch 52: 1,064 video stills on 728 items. Coverage table, gaps and next steps are at the top of the Progress list in `docs/lanes/images.md`.

### 8 Dec 2026: picture batch 52, more cars and service vehicles (pictures lane)
- 33 vehicles from Dan The Delight's one-per-vehicle location videos (standard licence, credited).

### 8 Dec 2026: picture batch 51, vans, trucks, bikes and pickups (pictures lane)
- 47 vehicles that had none, from Kramer Gaming's named showcase videos (standard licence, credited), cropped to drop the on-screen name labels.

### 8 Dec 2026: picture batch 50, random encounters (pictures lane)
- 6 stills from mlane_otta's encounter compilation (onopItQuoJI, standard licence, credited), cropped where needed to drop subtitles and menus. About 110 random encounters still have no picture; most have no clear footage with chapter markers.

### 8 Dec 2026: picture batch 49, encounters and easter eggs (pictures lane)
- 16 stills on 14 items, one short video per item (standard licence, credited). Skipped: La Llorona, caged puma, pineapple, fortune teller, Scarface room, sewer man, Joel's guitar, Jurassic car, prepper bunker (overlays, facecam, subtitles or not clearly the item); mannequin town had no video.

### 8 Dec 2026: picture batch 48, encounters and easter eggs (pictures lane)
- 17 stills: 14 encounters and easter eggs that had none, plus 2 more and the Volatus (ZelexFPS, Dan Allen Gaming, Zancudo, Arekkz Gaming, Gamer Guru; standard licence, credited). Not usable: Trophy Tom bling set frames (car not visible at sampled times).

### 8 Dec 2026, 11:30 UTC: app lane batch 11, Full page on pin sheets, desktop Collect columns, credit
- Shop and find pin sheets have "Full page ›" inside More. At 1100 px+ Collect lists run in two columns on a 1280 px page (Missions keep their single timeline, which reads better). More → Look → Credits now credits GTA6SafeCode (gta6safecode.com, CC BY 4.0) for the data thread.
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280 (420 pin-sheet flake passed alone).

### 8 Dec 2026, 08:15 UTC: app lane batch 10, full page for finds and shops
- Find cards (Collect and search) have "Full page ›" (`ipFind` in `index.html`, same `#itemPg` page as cars and guns): facts, where, Good to know, mission links, set, photos, Right / Not right, and the rest of its chapter group to hop through. Shop rows in search have "Full page" (`ipShop`). Looks and salons already open their own full sheet. Not done: a pin-sheet button for the full page; Collect/Missions two-pane on desktop.
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280.

### 8 Dec 2026, 07:45 UTC: app lane batch 9, desktop two-pane map
- At 1100 px wide and 640 px tall or more, the Map page is two panes: map on the left, deadline line, area jumps and "In this part of the map" list on the right (CSS only, `#v-map.on` grid). Phones and narrow windows unchanged. Looked at 1400 px: no overflow. Next: one full page for finds/shops/looks (cars and guns have one); Collect/Missions two-pane is not done.
- check_accuracy 0, smoke 0, regress 245/245 at 1280 (CSS only, so 360/420 skipped).
### 8 Dec 2026: picture batch 47, boats, planes and military vehicles (pictures lane)
- 37 vehicle pictures (Kramer Gaming, TheGentlemen HDR; standard licence, credited). Cheap capture: run the in-page grab loop, then a background `sleep 600` and check; ads play out on their own, no clicking needed.

### 8 Dec 2026, 07:20 UTC: app lane batch 8, 100% page counts more from her ticks
- The 100% checklist (More → Challenges, `HUNDRED`) already counted missions, gang operations, challenges, cars, guns, flamingos and hoops; it now also shows "You've ticked N in Hunt list" for dive sets, card sets, WAiNK, underwater, magazines, meditation and stunts (`hcAuto`, via each row's `HC_LY` layer; bank jobs and payday loans share a layer so stay manual). Next: desktop two-pane, then one full page for finds/shops/looks.
- check_accuracy 0, smoke 0; no regress needed (checklist text only).

### 8 Dec 2026, 06:55 UTC: app lane, map filter walk (no code change)
- Walked the chips at 420 px (Deadlines, Focus on/off, Pins strength x3, Filters sheet): counts agree, no console errors, Focus and Deadlines clear each other cleanly. Left for the next app thread: one full page for finds/shops/looks (cars and guns have one), a 100% page from her ticks, desktop two-pane.

### 8 Dec 2026, 06:40 UTC: app lane batch 7, Back from a search result to a car or Collect item
- Fixed: opening a Collect item from search used to swap the search address (`colSync` replaced instead of pushing), so Back left the search. It now only replaces one Collect address with another. The regress Back test is back to clicking any result and passes at 360/420/1280. The quirk noted in the 06:10 entry is fixed. Next: map filter walk, one full page for finds/shops/looks.
- check_accuracy 0, smoke 0, regress 245/245 (pin-sheet flake once at 420 under parallel load).

### 8 Dec 2026, 06:10 UTC: app lane batch 6, one Guns group in search
- Search now has one "Guns" group (the catalogue cards) and a "Special guns" group (map-extra specials); the duplicate catalogue rows are gone. Regress's Back-from-a-result test now clicks a mission link. Known quirk found: jumping from a search result to a car (e.g. `data-jump="v1"`) and pressing Back leaves the search (hash empty); missions return fine. Next app item: fix that Back quirk, map filter walk, one full page for finds/shops/looks.
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280.

### 8 Dec 2026: picture batch 46, clothes shops and a few cars (pictures lane)
- Every clothes shop that had no picture now has one except the Shoreline Market stalls and a few small ones (chains share one branch's picture, captioned so); plus v18, v44, d169, d217. Standard-licence videos: Grand Theft Guides, vanijelli, Gamer Guru, BreeZe GTA.
- Banden's encounter video (`lL-xIb7MLdk`) is age-restricted: skipped. Frames kept in `.scratch50/` (more standout cars with stats cards: Lagoon and Nightlight Schafter, Bareback Cypher, Tsunami Zorrusso).

### 8 Dec 2026, 05:40 UTC: app lane batch 5, crowded pins (Emma 04:27)
- Map chips **Pins: Full / Faded / Faint** (fades and shrinks pins, layer dots and clusters; `st.pinOp`, display only) and **Peek** (hold to hide every pin, quick tap to latch off/on; `peekOn`). Place labels and the base map stay. §4 App lane bullet updated for the next team.
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280.

### 8 Dec 2026, 05:00 UTC: app lane batch 4, Good to know for shops, salons and looks
- Wired the box on the shop pin sheet, salon/shop sheet and look sheet. **Data lane: fill `GOOD` in `data/shops.js`** (schema comment above it): `GOOD[key] = {who, when, buy, keep, miss, tip}`, every field optional, one short UK-English sentence, no HTML; key = branch id (`n1`, `s12`), the shop/salon name exactly as listed, or a look id (`lkJc-...`). Single-source facts end "(one source)".
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280.

### 8 Dec 2026, 04:30 UTC: app lane batch 3, Good to know on finds
- Every Collect/search find card has a "Good to know" box (`gtk` in `index.html`): opens in Ch N, missable (gone after X) or not, counts towards 100% or not, Ultimate. Built from the row's own fields. Shops and looks have no such fields yet (data lane could add them).
- check_accuracy 0, smoke 0, regress 245/245 at 360/420/1280; the pin-sheet check fails under `regress-all.js` load at 420/1280 but passes run alone (run those two alone if it trips).
- Next: "Near: map centre" chip, merge the two Guns search groups.

### 8 Dec 2026: picture batch 45, hair and salons (pictures lane)
- 106 stills: 95 hair, colour, beard, nail and makeup looks with salon and price, plus front or inside pictures of 11 salons. All from LaazrGaming, a standard-licence video (Emma allowed any source with credit; `"licence": "youtube"`). Still no picture: salons hs7, hs12, hs14, and looks not shown in the sampled frames.
- Rejected: EPICTREASURE hair video (screen recording of a database site).

### 8 Dec 2026, 03:00 UTC: app lane batch 2, Collect folds, parallel regress
- Collect groups are `<details>`: her chapter's group, "Gone after" and "Easiest in" start open, the rest one tap away (state in `st.cgo`, display only; search/jump opens the group). `node tools/regress-all.js` runs 360/420/1280 together (use it instead of three runs).
- check_accuracy 0, smoke 0, regress 245/245 at 360, 420 and 1280. Next: one page per thing with Good to know (finds, shops, looks), "Near: map centre" chip, merge the two Guns search groups.

### 8 Dec 2026, 01:55 UTC: picture batches 43–44 (pictures lane, Emma's PC)
- 19 CC BY stills: 12 cars and bikes (DPJ, LunarGaming); Bargain World front and two priced items, map cards for ks64, ks6, ks9, the meteorite sell tip (How to Everything). Pearl House and the starter salons already had pictures; the full salon-menu videos found are Standard licence.
- Next names `ccgta49` / `batch45`. Smoke 0; check_accuracy's only local flag is size from untracked `.scratch*` folders (tracked files ~460 MB). Request for the app lane: `tools/coverage.js` times out at line 38 on `main`, so COVERAGE.md was not refreshed.

### 8 Dec 2026, 02:10 UTC: app lane batch 1, map Focus, short search answers, reports on layer spots
- Map **Focus** chip (row above the map; `mapFocus`, not saved): shows only deadlines, My list and unfinished things within 2.5 km of the map's middle (shops included), hides layers and place labels, keeps the next-story pin; follows the map as it moves; Show all / Defaults / tapping Focus again return everything. Search groups with more than 7 hits show the best 5 and a Show all button. Right / Not right now also on layer-spot sheets (id `ly:<layer>:<x>,<y>`; `tools/read_reports.js` reads it) and a toast at every 5th report says to send them.
- check_accuracy 0, smoke 0, regress 245/245 at 420 (+2 scenarios; the pin-sheet flake failed once, passed on rerun). 360/1280 not run this batch.
- Next (app lane): Collect folded by group, one page per thing with Good to know, "Near: map centre" chip, merge the two Guns search groups, faster regress.
### 8 Dec 2026, 02:00 UTC: data lane bulk-source pass (new data thread)
- 12:50 **NEXT DATA TASK (Emma 12:46, not started; usage 96%)**: sweep the new sites gta6bible.com, gta6wiki.io, gta6-wiki.org, other new GTA 6 sites and revisit old ones. Cloud notes: curl to all three is blocked and WebFetch fails on gta6bible.com; gta6wiki.io pages are readable via WebFetch (`/guides/gta-6-all-missions-list/`, `/wiki/collectibles/`, `/wiki/weapons/`, `/wiki/vehicles/`, `/guides/gta-6-cheat-codes-list/`; its secrets page has no entries); gta6-wiki.org has characters, locations, map, achievements, music pages and no data licence. gta6bible.com needs the PC browser (pictures thread). Its 93-mission list was diffed against `M`: all present (5 name variants only: Thrillbillies/Twist Wrist are our "(Billy 1/2)" rows, Here, Kitty Kitty, Clonin' Keys, Tyrone). Treat these as facts-only, unconfirmed until a second source; log each in SWEEP-SEEN, CLAUDE.md sources and a Credits line request for the app lane.
- 12:10: new source GTA6SafeCode (CC BY 4.0, listed in CLAUDE.md): 3 code rows added, 86 codes now have a second source. **Request for the app lane: add "GTA6SafeCode (gta6safecode.com, CC BY 4.0)" to More → Look → Credits.**
- 11:30: dashed pins vs `docs/fieldguide-dots.json`: `e43`, `e12` and 9 layer spots exact (352→354 exact, 131→129 dashed). check_accuracy 0, smoke 0.
- 05:30: `GOOD` also has 414 look entries (who/price band/Ultimate/magazine, from `LOOKS_RAW` flags; salon names left out on purpose so later-chapter salons stay hidden).
- **Data lane queue and methods (for a new team)**: (1) Pins: dashed rings need a second independent map; `docs/fieldguide-dots.json` (696 Field Guide dots, percent coords, formula in ACCURACY §4) is already compared and gives nothing more, so find another independent map before promoting. New finds go in dashed. (2) Written content: second sources for "(one guide)" tips in `data/missions.js` (list: `grep -o '(one guide)' data/missions.js`; finalboss and Beebom were the first sources of most, so use other lineages: magicgameworld, thedroidguy, keengamer, metaforge, powerpyx via WebFetch on URLs from WebSearch). (3) `GOOD` in `data/shops.js`: add `miss`/`keep`/`tip` per brand when a guide says so. (4) Car facts (sell value, seats, tracker) need gtabase/metaforge, blocked from the cloud (PC thread). (5) Cloud reach: raw.githubusercontent.com (OGM `locations.json`, GTA6Help `data/map/places.csv`, `stores.json`, `weapons.json`) works; short commit SHAs work in raw URLs, so diff a new OGM against an old one by id.
- 05:00: `GOOD` in data/shops.js filled for 131 shops, salons, studios, mod shops and Pay 'n' Sprays (from existing facts). Looks (lk ids) not yet.
- 04:45: Field Guide dots (docs/fieldguide-dots.json) compared with the 66 new layer spots: 5 went exact (`landmark`, PIN-CHECKS 8 Dec). Story second sources (10 tips) and "Display, sound and HUD settings" TIPS group added. Waiting on the app thread for field names to add "Good to know" data to shops and looks.
- 02:30: car price clash logged (CONFLICTS); new layers `sr` shooting ranges (15) and `pl` pool tables (36), 6,794 pins, checks 0.
- Diffed Open GTA 6 Map (8,555 pts), GTA6Help stores, weapons and places.csv against the app: nearly all already in (details in SWEEP-SEEN "Bulk-source pass"). Added the 15 missing spots (`sv` 6, `hp` 2, `rl` 5, `mb`, `ss`, `cp`; dashed). check_accuracy 0, smoke 0 (6,743 pins); regress skipped (data only). Next: gaps one by one: 19 one-guide car prices and car facts, looks batch 2 pins, small shooting-range and pool-table layers.

### 8 Dec 2026, 01:40 UTC: "use less" rules and lean repo ("Review last 2 days" thread, Emma 01:06–01:08)
- §3 rewritten: two lanes plus pictures, bigger batches, Sonnet for routine work, bulk sources first, checks once per batch, few replies. HANDOFF cut from 131 KB to ~15 KB; old lanes, to-do and Log entries moved to `docs/archive/HISTORY.md`; finished docs moved to `docs/archive/` (index there). CLAUDE.md points to the few files a new session needs; starter prompts rewritten.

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


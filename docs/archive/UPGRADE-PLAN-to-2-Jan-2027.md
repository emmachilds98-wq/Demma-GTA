> Archived 2 Jan 2027: nearly all of it is done. What was still open moved to `docs/UPGRADE-PLAN.md` "Carried over".

# Upgrade plan (review of 28 Dec 2026)

> **Design, menus and order of work: `docs/DIRECTION.md`** (30 Dec 2026). This file stays the queue for content and fixes. Items that change how a page looks or is laid out (V2, V9, V15, V18, V19, V20, and anything touching the header, tabs, home, Your look or My stuff) wait for the redesign stage that names them; data, accuracy and bug items carry on.

*The one ranked queue for new work. Sources: `docs/SOURCES.md`. Emma is in Chapter 3: chat replies give counts, never later names. Check an item is still open first (`git log`, HANDOFF Log); strike it here when done, and add new ideas here, not in new files.*

## Where the guide stands (measured, not guessed)
- 4,833 items; 410 exact pins, 234 dashed, 39 areas; 7 placed by a guess, 3 of which can happen anywhere. 815 of 911 list entries open the map.
- Every mission but one entry has a walkthrough. "If it goes wrong" now covers all but calls, payments, waits and a few easy missions (29 Dec, late).
- Two site hunts on 28 Dec found almost nothing we lack. The gains now are in **accuracy, depth per mission, pictures and ease of use**, not more lists.

## Whole-field review, 29 Dec 2026: EMMA PICKED ALL BUT V4 (29 Dec, 21:49)
*Her steer: "make the design much closer to these much better versions on the sites we looked at", keeping our core content and structure. Least usage, best quality: each batch opens one area once, checks once, goes live once. "Stop photos and pc use until all other done" (21:50): no photos, no PC; put picture needs in `docs/PC-PHOTO-LIST.md`. The YouTube outfit video is still on hold.*

| Batch | App thread (js/, app.css, index.html) | Data thread (data/*.js, docs) |
|---|---|---|
| 1 | Map left side (live), V1, shared card and header styles, V18 mark | V2 short answers (`SHORT` in `data/tldr.js`), V5 spot groups (`ONEOF` in `data/map.js`): **done** |
| 2 | Your look dress-up, V11 | V12: compare clothes, add real gaps: **done** |
| 3 | V2, V3, V10 | V21, V22, V23, V24: **done** (V21 steps are in `WALK` under v25, e16, e148; app thread shows them on the cards) |
| 4 | V5, V6, V7 (moving ticks needs a recorded migration) | V13, V25 map data: **done** (`ENTERB`/`LAYERS.eb`, `ADDR`, `COUNTYL` in `data/map.js`) |
| 5 | V13, V16, V25 on the map | V9, V19 facts, V17 list: **done** (`AREAS` in map.js, `TIES` and `NEWS` in info.js); V14 and V20 need no new data |
| 6 | V9, V14, V17, V19, V20 pages | V26: **done** (`CARAREA`, `LAYERS.oc`) |
| Last | V15, then how V8 photos show on a pin | V8 photos and V19 faces, on the PC, once everything else is done |

*Agree a data format with the other thread in one message before filling it. Strike a row when it is live.*
*About 280 sites, maps and apps found, about 70 read, 50 seen at phone width. Emma gets a private review page with side-by-side pictures; the numbers below match it. Lane: A = app thread, D = data, P = pictures on her PC. S = one short batch, M = most of a day, B = several sessions.*

| # | Upgrade | Best example | Lane, size |
|---|---|---|---|
| V1 | **Done (by 30 Dec).** Clear the top of every page: one heading, one filter button, first card near the top (Collect's first item starts about two thirds down) | GTA 6 Missables, GTA Playbook | A, M |
| V2 | **Done 30 Dec.** "Short answer" box first on every quest, find and pin; then photo, then steps (words are in `TLDR` and `ENCX.start`) | GTA Playbook | A + D, M |
| V3 | **Done 30 Dec.** Side missions list: text at full width, Walkthrough button under it | MetaForge checklist | A, S |
| ~~V4~~ | **NOT PICKED, don't build.** Map zoomed out shows area names with "N left"; real pins when zoomed in; hold a type to see only it. Every pin stays on by default (her rule) | Long Road to 100 | A, M |
| V5 | **Done 30 Dec.** Tick one spot, clear the item's other possible spots (we have nothing like it) | GTABase, the thing players praise most | A + D, M |
| V6 | **Done 30 Dec.** One set of ticks: Collect ticks and map-set ticks (`st.lyf`) joined, with a recorded migration | MetaForge | A, M |
| V7 | **Done 30 Dec.** 100% page in the game's own three groups, each line opening only its remaining pins | MetaForge | A, S |
| V8 | **LAST, after everything else.** Photo on every pin (the GTABase job above). The PC thread found only about 850 of 3,000 pins match safely by name; tell Emma before it restarts | GTABase | P, B |
| V9 | **Done 30 Dec.** Area pages (U5) | | A + D, M |
| V10 | **Done 30 Dec.** Search opens the top three results; keep recent searches ("safe code" gives 11 closed groups) | Viced | A, S |
| V11 | **Done (by 30 Dec).** Outfit card: total price, number of shops, trip that skips Got pieces (reuse `lktrip`) | GamerFits, GTA BOOM wardrobe | A, S |
| V12 | **Done 29 Dec.** Other sites' 4,232 to 7,700 count every colour; compared by name there are 2,607 (hair and tattoos included). 118 real gaps added; hats and glasses off people are one tip | Vice and Seek | D, M |
| V13 | **Done 30 Dec.** Layer of buildings you can enter (dark blue roofs on the game map; try reading them off our own tiles) | gta6map.city (1,133) | D, M |
| V14 | **Done 30 Dec.** Own idea: "On your way", up to three unfound things near a mission's start or end | | A, S |
| V15 | **Done 30 Dec.** Own idea: photo grid of nearby spots, to work out where you are | | A, M after V8 |
| V16 | **Done 30 Dec.** "Clue first" switch: area and one hint, "I'm stuck" shows the pin | Leonida Leads | A, S |
| V17 | **Done 30 Dec.** What's new page (U11) | Field Guide, vice-city.app | A, S |
| V18 | **Done 30 Dec.** One trust mark (Confirmed / One report) in one place, replacing the text phrases | Field Guide | A, S |
| V19 | **Done 30 Dec.** People pages (facts first; faces wait with V8) and a who-knows-who (U9) | GTA 6 Bible | D + P, M |
| V20 | **Covered 30 Dec by the redesign's Vehicles and Guns pages.** Car and gun pages in the game's style (U10) | | A, M |
| V21 | **Done (by 30 Dec).** Loose tick lists: v25's 17 SCOOP container cars need spots; g57 card should count its own 4, not 412; ~~Moses' Futo and Hellion pins~~ (already on the vehicles layer); e16 posters and e148 signs need ticks; confirm Riata 3 (-2585,-4520) and Kit Car 1 (840,1383). Use `{tick,name,at,t}` steps (`docs/CHECKS.md`) | | D, S |
| V22 | **Done (by 30 Dec).** Last ~25 shop and petrol safes (GTA Playbook safe-locations) | | D, S |
| V23 | **Done (by 30 Dec).** Criminal Profile: kind choices that raise it, what a bad one costs | | D, S |
| V24 | **Done (by 30 Dec).** Photo mode spots (24) and settings | HeistAtlas | D, S |
| V25 | **Done 30 Dec.** Street line on pins, county borders | gtadb | D + A, M |
| V26 | **Done (by 30 Dec).** Where ordinary cars park (420 to 621 spawns) | MapGenie | D, B |

**Older plans, never built** (all read 29 Dec): V13, V18, V23, V25, V26 above, plus second sources for one-report entries (item 5), tattoos worn per style, a picture per walkthrough step, Collect folded by type. **Paused or turned down by her:** goal or time-based start screen, saved routes, mission info line, scene-only encounters, automatic weekly leads job, updating the old artifact copy.
**Skip:** 3D maps, chatbots, contests, streams, screen reading.

## Stand-ins that should look in-game (29 Dec 2026, Emma: "as close to in game as we can ... not stand in drawings", "look for other places we're lacking quality like that")
Ranked by how often she sees it. "Done" items are live; "PC" needs pictures from her PC (list: `docs/PC-PHOTO-LIST.md` section 10).
| # | Where | Now | Fix |
|---|---|---|---|
| Q1 | Dress up figure | Done: 18 real in-game example looks (private, `du-fig-J/L`, pose button), labelled "Example look, not your picks"; our drawing of her picks is the last pose | PC: worn layers per piece on one body at max fitness (`du-<xci id>-<J/L>-<pose>`) so the figure shows her own picks |
| Q2 | Guide's main tiles | Done: official Rockstar scenes behind each tile (`MTPIC`, js/map.js) | More tiles as they get a fitting scene |
| Q3 | Who's who (V19) | Done: faces on Who's who from official art; V19 "Who knows who" live | Official art already in the app for Jason, Lucia, Boobie, Cal, Dre'Quan, Brian, Raul and Dimez (`ra-*`, `boobie*`, `cal*`, `dre*`): use them as faces when V19 is built; others PC |
| Q4 | Outfit cards' hero | 30 Dec: outfits with no worn photo show each piece worn in the game's shop (`ofLay`, js/looks.js); drawn now 38 of 233 on the private site (46 public) | PC: one worn photo each, or a whole-outfit cut-out like the dress-up figures |
| Q5 | Clothes rows and slots | 429 of 1,695 have no public picture; most have a private render | PC: the rest (section 6 of the photo list) |
| Q6 | Secrets, encounters, finds | After the pin photos (30 Dec, private site): 55, 54 and 5 have no picture (place photos cover none of them) | PC list sections 2 to 4 |
| Q7 | Map pin sheet | 851 pins have a photo (V8 batch, 30 Dec); the rest need GTABase positions | V8, last (Emma: photos after everything else) |

## Review of 29 Dec 2026 (Emma: "do a review ... for further work to add now and where detail can be added")
What newer sites have that we still lack is mostly **how-to answers and per-thing detail**, not whole lists. Checked against GTA Playbook (about 500 answer pages), Long Road to 100, Lootmapped (550 guides) and new side-activity guides. Order:

| # | Add or deepen | Detail | Lane |
|---|---|---|---|
| R1 | ~~How-to answers missing from the guide~~ | Done 29 Dec: the last slugs checked (lockers, eating out, fences, cash machines, trolley, nails, gloves, wrestling, quick fixes). Nothing left on the list | Data |
| R2 | **Chapter 3 then 4 mission pages** | Done 29 Dec for Chapters 3 and 4 (Playbook only). Compare each with its GTA Playbook and Lootmapped page: choices and what they change, what's missable, pay, fail points, tips | Data |
| R3 | ~~Where to find particular cars~~ | Done: 20 of the list have no place, and 29 Dec rechecks found no source with one (blimp, taxi vans, police and rescue models). 29 Dec: 66 everyday models got a parking spot too. Recheck only after a patch | Data |
| R4 | ~~One-line "what to look for" on the barest map layers~~ | Done 29 Dec: 130 stunt jumps, 40 knife flights, 202 bridges; races, watches and fishing already had text. **Next barest** (pins with under 45 characters): safes ~110 (33 done 29 Dec; the rest have no written directions in any source read), ~~free weapon pickups 134~~ (75 done 29 Dec, the rest already name the spot), ~~EV chargers, towable ATMs~~ done, ~~meteorites, doubloons, SCOOP boxes~~ done, 24 standout vehicles done (138 left: no written spot, the pin is the spot), hidden packages 126 | Pins |
| R5 | **Secrets Playbook covers in depth** | tootsie, la-llorona, killer-karen, talking-parrot, bigfoot, haunted-lighthouse, psychic, hyde-island, ufo, no-flusher: check steps and rewards | Data |
| R6 | One-source confirmations (item 5 below; about 45 done 29 Dec, 14 more the same evening; left, searched twice with no second source: e126, e130, e150, r35, r123, r144 reward, v38, and register prices for v7, v14, v29, v51) and new patch notes (next expected about 4 Jan, rumour) | | Data |

### Thin sections, thinnest first (29 Dec 2026; Emma: "Increase detail across more of the app like the new websites… easier to understand")
Measured by how much each entry says. Plain wording, quick to follow mid-game. Data lane works down the list.

| # | Section | What it has now | What to add |
|---|---|---|---|
| T1 | **Animals to photograph and hunt** (`ANIMALS`, 220) | Done 29 Dec | Where, when, how to approach, what it's worth |
| T2 | **Fish** (`FISH`, 35) | Fine: spot and lure for all 35 | Nothing better found 29 Dec |
| T3 | **Trophies** (`TROPHIES`, 42) | Done 29 Dec (`TRH`) | How to get it fastest, what's missable |
| T4 | **Cars with no place** (57; 29 Dec: 150 one-off cars got a spot in `VSPOT`, then 13 ordinary models; then 34 trucks, trains, police and rebuilt cars; taxis and police boats done; no known spot: Police Buzzard, news and ambulance Mavericks, Rhode Police, lifeguard quad and pickup, police Crake, Bison and Landstalker) | "Seen around" or nothing | R3 above |
| T5 | **Unique guns and cars** (`WUNQ`, `VSPOT`) | 21 guns clearer 29 Dec, best and missable list in Tips; rest are a short place line | What it does better, exact spot, missable or not |
| T6 | **Magazines** (`MAGS`, 28) | Exact spot for all 28 (mj4 and mj10 done 29 Dec) | Where to stand, what it teaches |
| T7 | **Gang operations** (`GOPS`, 39) and **robberies** (`ROBS`, 45) | Done 29 Dec: `GOPH` (all 39), `sg` stores (35) in `LYPT`. Banks (22) and payday loans (7) done 29 Dec | Way in, guards, loot, when it refills |
| T8 | **Challenges** (`CHAL`) | Done 29 Dec, all 80 (`CHALH`) | Easiest place and method |
| T9 | **Secrets** (R5) | 11 rewritten 29 Dec (UFO, alien lab, Thrax, parrot, Karen, lighthouse, couch hunt, La Llorona, Tootsie, Bigfoot, Rita), then 14 more the same day (e6 e7 e8 e10 e18 e30 e31 e45 e48 e54 e65 e68 e70 e133). Rest read and fine unless a patch changes them | Steps, times, rewards |
| T10 | **Activities** (`ACT`, 33), gun shops, food and health items | Activities tidied 29 Dec; shops and food already good | Prices, best pick, rewards |

## Ready to start: a photo for every map pin (private site)

Emma, 29 Dec 2026: "you can bulk copy but usage is low right now", "just adjust plans for future teams", "we can always take them for the priv site", then for the new team: "they can start the work". **Start it when you take over.** How the PC jobs work: `docs/PC-PHOTO-JOBS.md`. Private site only; nothing from it goes in the public repo.

GTABase's map has about 4,900 player photos, one per spot: safes 267, meteorites 311, flamingos 125, packages 401, cards 504, doubloons 99, Ahol art 112, stunt jumps 130, encounters 456, easter eggs 273, standout cars 281, clothing pickups 54, parachutes 67 and more. We lack a photo for about 3,000 pins (`docs/PC-PHOTO-LIST.md` §9).

**State, 29 Dec 23:50: matching is done, only the fetch is left.** The list is `jobs/every_pin1.json` in the private repo: 1,875 pictures, one per spot (28 named secrets, encounters and finds first, then safes, cards, flamingos, packages, treasures, watches and so on; car pins later because they already show the car's own picture).

1. The matching used words only (`tools/match_pins.py`, private repo): name, area and where-text, best match both ways, and the area has to agree. GTABase scrambles its position file (`markers.js`) on purpose, so **don't decode or use it**. About 1,300 pins have wording too plain to match ("Meteorite Fragment", "Hidden package") and are left without a photo rather than guessed.
2. On Emma's PC, in the private repo: `python jobs/gtabase_named.py <out> every_pin1.json`. One request every 3 seconds, about 2 hours; it resumes, and stops itself if the site refuses. Never speed it up. Push to `claude/pc-photos` `inbox/every_pin1/` every 300.
3. For each part: `python tools/pics_match.py spots <folder> 0 60 sheet.jpg`, look, then `... batch <folder> 0 60 batch.json <numbers to leave out>` and `... add <folder> batch.json`. Leave out map-only, wrong, nude or leaked-looking ones.
4. Build with `tools/private_pics.py`, run `pics_match.py ids`, push, deploy, run `tools/pc_photos.js`. Pictures at most 1280 px wide and about 120 KB. The load time fixes are live (30 Dec), so nothing holds this batch up; the deploy makes the small copies.
5. Space: the private deploy stops at 19,500 files and had 15,168 on 30 Dec; this list adds 1,876, or up to twice that if small copies count, so publish half first and check the count. SCOOP boxes, bridges and loot boxes are left out.

## Ranked
| # | Upgrade | Why | How | Lane, size |
|---|---|---|---|---|
| 1 | ~~Car sale prices~~ Done 28 Dec (107 rows; see CONFLICTS) | About 70 rows still look 10% high with no plain source | Recheck against Leonida360 scans after a patch | Data, small |
| 2 | ~~Professional rating lines~~ Done 28 Dec for Ch 3 to 5 (11 missions; field `pro`) | Chapters 1 and 2 not checked | Only if asked | Data, small |
| 3 | **Real pictures where there are none** | Private site: about 63 secrets, 29 encounters, 31 cars, 20 shops. Public: 229 of 505 finds, secrets and encounters (`docs/COVERAGE.md`) | Chapter 3 first. GTA BOOM guide pages are the best current source | Pictures, PC |
| 3b | **What it looks like and where to stand, on every collectible pin** (Emma 29 Dec: "photos for all things like this", "better pin info"). Text done for WAiNK, cards, flamingos, underwater, treasure, meditation, meteorites and doubloons | Photos are what's left | `docs/PICTURE-QUEUE.md` top | Data, then PC |
| 4 | ~~One full page per mission and secret~~ **Done 29 Dec**, activities too | Cars, guns, finds and shops have one; missions spread steps, choice, map, pictures and warnings over folds | From the app lane's own next steps; also Activities ahead of guns for shared words, a "how to hack" answer, and the floating Back circle covering row arrows on Collect | App |
| 5 | **Confirm the one-source items** | 36 finds, 32 secrets and 17 encounters still say one guide or unconfirmed | Eggflag, Dexerto, gtascoop, Field Guide pages. Never count a copy (`docs/SOURCES.md`) | Data |
| 6 | Firm up the map | 29 Dec: 20 more pins exact and 29 guessed ones moved to a mapped spot or area. Left: about 250 dashed (most are roaming encounters or have only one map), 18 with no place in any source (`docs/PIN-GUESSES.md`). **New entries need a pin: run `node tools/pin_audit.js` with each batch that adds items** | Field Guide dots and MapGenie on the PC as the second map; `docs/MAP-LINKS.md`, `docs/PIN-GUESSES.md` | Data + PC |
| 7 | ~~Rest of the "If it goes wrong" lines~~ | DONE 29 Dec: 9 more written. The 30 without one are calls, payments, waits or gym scenes that can't fail | IGN, Wikily | Data |

**When Emma asks** (no automatic weekly check): patch notes, Known bugs and money-glitch check. **After a patch**: Open GTA 6 Map diff, prices, bugs.

**Also ready (29 Dec)**: outfits shown worn, from YouTube try-on videos on Emma's PC, private site only (`docs/PC-PHOTO-LIST.md` parts 5 and 6); the leftover finds in `docs/SWEEP-SEEN.md` "Full finds sweep" (Data).

## Don't spend usage on
Another broad site hunt without a patch or a named gap; "thin" encounters (they are tiny events with nothing more to say); anything already in `docs/SWEEP-SEEN.md`.

## Paused by Emma (ask first)
Goal start screen, saved hunt routes, mission info line. Idea not started: the in-game-style gun and car menu (`docs/archive/HANDOFF-to-28-Dec-2026.md` §4a).
## Large upgrade: design, menus, pictures and features (app-lane review, 29 Dec 2026)
*Emma: "now we know we can add more to the priv site make a review of the designs and info we can get now, anymore pictures and other gaps like that and plan a large upgrade". This builds on the tables above (data work R1 to R6 and T1 to T10 stays with the data lane) and adds the design, menu, picture and feature side. Waiting for Emma's go-ahead before the big parts start. The GTABase pin-photo job and the YouTube outfit video stay on hold until she says.*

### What the review found (live app at phone width, Chapter 3)
- **Pictures are the biggest gap now that the private site can take any site's pictures.** Public counts: 229 of 505 finds, secrets and encounters have no picture; cars 181 of 618; 20 shops; 41 salon looks and 46 outfits still drawn. The private site has 6,715 pictures and room for about 4,600 more files before Cloudflare's 20,000-file limit.
- **Pictures are shown small.** Collect rows have a small thumbnail; Secrets and encounters are text-first. Your look is the one place that is photo-led, and it is the best-looking page.
- **Menus are text tiles.** My stuff and Guide are grids of words with a few mismatched emoji; nothing shows what is inside.
- **The two floating circles (Back and Top) sit over row arrows** on Collect and Your look.
- **The map's left icon rail** (11 icons, plus the top chips) is crowded on a phone.
- **Data still good:** chapter labels, search, walkthroughs, Undo and offline all checked fine in rounds 1 to 4.

### Ranked plan
| # | Upgrade | What changes for Emma | Lane, model, size |
|---|---|---|---|
| U1 | **Photo-led cards everywhere** | Collect, Secrets, encounters and Hunt lists get a big photo at the top of each card when there is one (like Your look), with a Grid or List switch. Items without a photo still show, lower down (already sorted that way since 28 Dec) | App, Opus, medium |
| U2 | **Pin tap opens a photo sheet** | Tapping a map pin slides up a sheet with a big photo first, then "what to look for", "where to stand" and Done. Swipe for the next nearest unfound spot of the same kind | App, Opus, medium |
| U3 | **Fill the picture gaps on the private site** | In order: Chapter 3 secrets and encounters (about 63 and 29), shops (20), outfits worn (46), drawn salon looks (41), then cars (437). Sources: GTA BOOM pages, GTA Playbook, the new sites below, Rockstar media. Bulk copying is fine for the private site | Pictures (PC), Sonnet, large |
| U4 | **Picture menus** | My stuff, Guide and Collect tabs get picture tiles (a real game photo per section on the private site, a drawn icon on the public one) and one consistent icon set instead of emoji | App, Opus, small |
| U5 | **Area pages** | One page per area (Vice City, Keys, Port Gellhorn, Grassrivers, Ambrosia, Mount Kalaga): hero photo, what's open in your chapter, unfound finds, secrets, shops and garages there, each one tap to the map | App + Data, Opus then Sonnet, medium |
| U6 (done 29 Dec) | **Missables cross-check** | All 3,787 items compared by name and by text: almost everything was already in. The losable guns are now one list in Tips, Special guns. All 130 weapon variants are held | Done |
| U7 | **Map tidy** | Fold the left rail into 5 tabs plus "More", and make the pin key and Hide spoilers one tap from the map | App, Opus, small |
| U8 | **Floating buttons fix** | Back and Top move into one small pill that never covers a row; hidden while a sheet is open | App, Opus, small |
| U9 | **Who's who with faces** | Character and contact pages with portraits (private site), where you meet them and what they unlock, spoiler-labelled by chapter | Data + Pictures, Sonnet, small |
| U10 | **Car and gun pages in the game's own style** (the idea not started in the archive) | A full-width photo, the stat bars and price the way the in-game menu shows them, Can I keep it? chips under it | App, Opus, medium (ask first: listed as an idea) |
| U11 | **What's new since the last patch** | One short page listing what the last refresh added or changed, so Emma can see new finds without hunting | App, Sonnet, small |
| U12 | **Source refresh on every content refresh** | The standing task in `docs/SOURCES.md` "Source refresh": scan known sites for new pages, check finds shown in YouTube, TikTok and Instagram videos (step 3, `tools/video_finds.py`), look for new sites, keep a last-scanned date per site | Data, Sonnet, each refresh |

**Suggested order:** U8 and U4 first (small, visible at once), then U1 and U2 (the biggest design gain), U3 running on the PC alongside, then U6 and U5, then the rest. U1, U2 and U5 are worth doing before U3 finishes: they make every new picture count.

**Size check:** U1, U2, U5 and U10 are about a day each for one Opus thread; U3 is several PC sessions. Ask Emma before starting U3's car pictures (437) and U10.

### Progress and next (29 Dec 2026, evening)
- **Done and live:** U8 (Back/Top pill), U4 first pass (map-style blips on menu tiles and side menu), U1 (Big photos in Collect, List switch), U2 (next nearest spot on pin sheets, swipe left on the photo), plus Emma's extra ask: a Walkthrough or Guide button in the same place on every card's title row.
- **Next for the app lane:** U4 second pass (a real game photo on each menu tile on the private site; Your look tabs and My stuff chips get blips), Big photos for Secrets and encounters lists, then U7 and U5. Design ideas from the new sites go in as they are used (credited in `docs/SOURCES.md`).

### Ask Emma first: cheaper to change, same app (from the 29 Dec review of how we work)
| # | Change | Why | Size |
|---|---|---|---|
| E1 (done 29 Dec) | **Split `index.html`** into `app.css` and a few script files by area (map, collect, looks, search, core), loaded in order like `data/*.js` | Every edit today reads and rewrites a 1.3 MB file whose lines run past 2,000 characters; smaller files mean cheaper reads, smaller diffs and fewer merge clashes. Needs `sw.js` and the build updated, and one full regress run | One Opus day |
| E2 (done 29 Dec, 10 of 11 card types; Missions cards keep their own because the body is optional) | **One card builder** for the 12 card types (missions, side jobs, finds, secrets, encounters, activities, challenges, gang ops, trophies, guns, cars, shops) | The same title row, badges, body and buttons are written 12 times; one builder makes a design change one edit, not twelve | Half a day after E1 |
| E3 (done 29 Dec) | **Shorter `docs/HANDOFF.md`** (41 KB, read by every new thread): move §4b picture needs to `docs/lanes/images.md` and keep only the last 6 Log lines | Every takeover reads it | Sonnet, small |

### Depth compared with other sites (content thread, 29 Dec 2026)
Compared: GTA Playbook (all 495 answers), GTA 6 Missables (3,787 items), GTA6 Briefing (all page summaries), GTA Bay (variants and new finds), plus titles from Leonida Interactive and Lootmapped.
- **We match them on**: missions, choices, encounters, secrets, collectibles, stunts, trophies, gun variants, safes and codes, tyres, robberies, races, mod prices, food, film outfits, real-life car and gun names.
- **Still thinner**: (1) about 25 petrol station and shop safes where the guide gives a desk or cabinet but no pin of ours is a sure match (needs judgement: match by shop, never guess); (2) most other `fs` safes have no cash amount, and no site has one; (3) place pages such as the airport, Oceanarium and police stations: goes into the area pages (U5); (4) the full 832-song radio list: left out on purpose, low use.
- No brief for a Sonnet thread: what was left was a handful of rows, so they were filled in the same batch.

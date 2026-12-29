# Upgrade plan (review of 28 Dec 2026)

*The one ranked queue for new work. Sources: `docs/SOURCES.md`. Emma is in Chapter 3: chat replies give counts, never later names. Check an item is still open first (`git log`, HANDOFF Log); strike it here when done, and add new ideas here, not in new files.*

## Where the guide stands (measured, not guessed)
- 4,833 items; 410 exact pins, 234 dashed, 39 areas; 7 placed by a guess, 3 of which can happen anywhere. 815 of 911 list entries open the map.
- Every mission but one entry has a walkthrough. "If it goes wrong" now covers 25 of 38 in Chapter 3 and 24 of 50 in Chapters 4 and 5.
- Two site hunts on 28 Dec found almost nothing we lack. The gains now are in **accuracy, depth per mission, pictures and ease of use**, not more lists.

## Review of 29 Dec 2026 (Emma: "do a review ... for further work to add now and where detail can be added")
What newer sites have that we still lack is mostly **how-to answers and per-thing detail**, not whole lists. Checked against GTA Playbook (about 500 answer pages), Long Road to 100, Lootmapped (550 guides) and new side-activity guides. Order:

| # | Add or deepen | Detail | Lane |
|---|---|---|---|
| R1 | **How-to answers missing from the guide** | Done 29 Dec: all 23 special animals, car rental, long trailer, speed, Zephyr Islands, police cat, Dolos. Next to check, one GTA Playbook slug each: store-weapons, stash-bags, house-robbery, flea-market, yard-sales, metal-detector, barn-finds, car-dealerships, waiting-times, aggressive-npcs, its-a-date, dates, christmas, ring-the-bell, backyard-wrestling, nails, restaurants, drugs, fences, permanent-stat-boosts, challenges | Data |
| R2 | **Chapter 3 then 4 mission pages** | Done 29 Dec for Chapters 3 and 4 (Playbook only). Compare each with its GTA Playbook and Lootmapped page: choices and what they change, what's missable, pay, fail points, tips | Data |
| R3 | **Where to find particular cars** | 57 road vehicles have no place or "seen around". Playbook has about 80 one-car pages | Data |
| R4 | **One-line "what to look for" on the barest map layers** | Stunts, races, under-bridge, luxury watches, fishing hotspots, arcade machines (names only). Belongs with the pins work | Pins |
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
| T6 | **Magazines** (`MAGS`, 28) | Exact spot for all but mj4 and mj10 to polish (13 rewritten 29 Dec) | Where to stand, what it teaches |
| T7 | **Gang operations** (`GOPS`, 39) and **robberies** (`ROBS`, 45) | Done 29 Dec: `GOPH` (all 39), `sg` stores (35) in `LYPT`. Left: 22 banks, 7 payday loans | Way in, guards, loot, when it refills |
| T8 | **Challenges** (`CHAL`) | Done 29 Dec, all 80 (`CHALH`) | Easiest place and method |
| T9 | **Secrets** (R5) | 11 rewritten 29 Dec (UFO, alien lab, Thrax, parrot, Karen, lighthouse, couch hunt, La Llorona, Tootsie, Bigfoot, Rita), then 14 more the same day (e6 e7 e8 e10 e18 e30 e31 e45 e48 e54 e65 e68 e70 e133). Rest read and fine unless a patch changes them | Steps, times, rewards |
| T10 | **Activities** (`ACT`, 33), gun shops, food and health items | Activities tidied 29 Dec; shops and food already good | Prices, best pick, rewards |

## Ready to start: a photo for every map pin (private site)

Emma, 29 Dec 2026: "you can bulk copy but usage is low right now", "just adjust plans for future teams", "we can always take them for the priv site", then for the new team: "they can start the work". **Start it when you take over.** How the PC jobs work: `docs/PC-PHOTO-JOBS.md`. Private site only; nothing from it goes in the public repo.

GTABase's map has about 4,900 player photos, one per spot: safes 267, meteorites 311, flamingos 125, packages 401, cards 504, doubloons 99, Ahol art 112, stunt jumps 130, encounters 456, easter eggs 273, standout cars 281, clothing pickups 54, parachutes 67 and more. We lack a photo for about 3,000 pins (`docs/PC-PHOTO-LIST.md` §9).

1. The 75 list pages are saved: private repo, branch `claude/pc-photos`, `inbox/gtabase_pages/`. `python -I jobs/gtabase_lists.py <that folder> spots.json` gives one row per spot (id, picture, title, area, description). They were read on 29 Dec; no need to fetch them again.
2. Titles repeat ("Cocaine Flamingo"), so matching needs positions. On Emma's PC, fetch `gtabase.com/images/gta-6/maps/gtab-map/markers.js` (id to position). Use it only to match pins we already have; don't import positions from it.
3. Match each of our pins with no photo to the nearest spot of the same kind (within about 30 m, and the area must agree). Write the matches in the shape of `jobs/gtabase_named.json`. Order: safes, cards, flamingos, packages, Kenton's treasures, watches, clothing pickups, encounters, easter eggs, then meteorites, art, jumps, doubloons.
4. On her PC: `python jobs/gtabase_named.py <out> <your list>.json`. One request every 3 seconds (3,000 pictures is about 2.5 hours); it stops itself if the site refuses. Never speed it up. Push every 300.
5. Look at a contact sheet of each part, skip map-only or wrong ones, add rows to `pics.json` (`ly:<layer>:x,y` ids), build with `tools/private_pics.py`, push, deploy, run `tools/pc_photos.js`.
6. Space: the private deploy stops at 19,500 files. It was 14,119 with 5,986 pictures, so about 4,600 more fit after today. Leave out SCOOP boxes, bridges and loot boxes.

## Ranked
| # | Upgrade | Why | How | Lane, size |
|---|---|---|---|---|
| 1 | ~~Car sale prices~~ Done 28 Dec (107 rows; see CONFLICTS) | About 70 rows still look 10% high with no plain source | Recheck against Leonida360 scans after a patch | Data, small |
| 2 | ~~Professional rating lines~~ Done 28 Dec for Ch 3 to 5 (11 missions; field `pro`) | Chapters 1 and 2 not checked | Only if asked | Data, small |
| 3 | **Real pictures where there are none** | Private site: about 63 secrets, 29 encounters, 31 cars, 20 shops. Public: 229 of 505 finds, secrets and encounters (`docs/COVERAGE.md`) | Chapter 3 first. GTA BOOM guide pages are the best current source | Pictures, PC |
| 3b | **What it looks like and where to stand, on every collectible pin** (Emma 29 Dec: "photos for all things like this", "better pin info"). WAiNK, cards, flamingos, underwater, treasure and meditation done | Meteorites, doubloons and other layers still say only a name | `LYPT` (`docs/CHECKS.md`) from Long Road to 100, set by set: meteorites, doubloons next; photos: `docs/PICTURE-QUEUE.md` top | Data, then PC |
| 4 | ~~One full page per mission and secret~~ **Done 29 Dec**, activities too | Cars, guns, finds and shops have one; missions spread steps, choice, map, pictures and warnings over folds | From the app lane's own next steps; also Activities ahead of guns for shared words, a "how to hack" answer, and the floating Back circle covering row arrows on Collect | App |
| 5 | **Confirm the one-source items** | 36 finds, 32 secrets and 17 encounters still say one guide or unconfirmed | Eggflag, Dexerto, gtascoop, Field Guide pages. Never count a copy (`docs/SOURCES.md`) | Data |
| 6 | Firm up the map | 215 dashed spots, 4 real guesses (r59, r60, r61, v36), multi-spot finds with a layer but no button | Field Guide dots and MapGenie on the PC as the second map; `docs/MAP-LINKS.md`, `docs/PIN-GUESSES.md` | Data + PC |
| 7 | Rest of the "If it goes wrong" lines | 13 in Chapter 3 and 26 in Chapters 4 and 5, many of them calls or payments with nothing to say | Output Lag "fixes" sections, gtasixguide | Data, with 2 |

**When Emma asks** (no automatic weekly check): patch notes, Known bugs and money-glitch check. **After a patch**: Open GTA 6 Map diff, prices, bugs.

**Also ready (29 Dec)**: outfits shown worn, from YouTube try-on videos on Emma's PC, private site only (`docs/PC-PHOTO-LIST.md` parts 5 and 6); the leftover finds in `docs/SWEEP-SEEN.md` "Full finds sweep" (Data).

## Don't spend usage on
Another broad site hunt without a patch or a named gap; "thin" encounters (they are tiny events with nothing more to say); anything already in `docs/SWEEP-SEEN.md`.

## Paused by Emma (ask first)
Goal start screen, saved hunt routes, mission info line. Idea not started: the in-game-style gun and car menu (`docs/archive/HANDOFF-to-28-Dec-2026.md` §4a).

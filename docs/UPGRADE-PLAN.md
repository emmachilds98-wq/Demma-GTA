# Upgrade plan (from the audit of 2 Jan 2027)

*The one ranked queue for new work. It turns the user's full product brief (`docs/PRODUCT-BRIEF.md`, 2 Jan 2027) into stages. The audit behind it: `docs/AUDIT-2-JAN-2027.md`. Design and menus: `docs/DIRECTION.md`. Strike a row when it is live, and add new ideas here, not in new files. Older tables, nearly all done: `docs/archive/UPGRADE-PLAN-to-2-Jan-2027.md`.*

**Status (2 Jan 2027, later): the roadmap below sets the order. Stages 0 to 6 further down are nearly all live and keep the detail.**

## Roadmap: the order from 2 Jan 2027
From the user's two briefs of 2 Jan. What exists and what is missing, feature by feature: `docs/AUDIT-ROADMAP.md`. Extend what is there, never build a second one. Each phase goes live before the next starts, with a short report.

| # | Work | Lane | State |
|---|---|---|---|
| **1a** | Search: exact answers first, with typed tests (`tools/journeys.js`) | App | Live 2 Jan |
| **1b** | C4: "How to get it" near the top of vehicle pages (`VGET`, `vGetBox`); 209 of 613 still without an exact spot | Content + App | App part on main 2 Jan, facts ongoing |
| **1c** | C7: second sources for the 276 dashed pins | Content | Ongoing |
| **1d** | Pictures: P1, P4, Q4, then P2 and P3 | Pictures, PC | When the PC is on |
| **2a** | A16: one "What should I do next?" card on Home, reading ticks, chapter, started walkthroughs, the next mission and wanted items | App, M | Live 2 Jan |
| **2b** | "In progress" mark from walkthrough steps (`st.wkAt`) | App, S | On main 2 Jan |
| **2c** | One percentage per area | App, S | On main 2 Jan |
| **2d** | Clear one collection, with a second tap and an undo | App, S | On main 2 Jan |
| **3a** | A19: calmer opening view of the map | App, M | Live 2 Jan |
| **4a** | Search reads the links in `js/rel.js` ("related to X") | App, S | On main 2 Jan |
| **4b** | About 90 records with no linked item (finds 30, cars 30, encounters 13, guns 8, secrets 7) | Content | Go (audit seen 2 Jan) |
| **5a** | Search: compare X and Y, what have I found, what can I miss, missions not finished | App, M | On main 2 Jan |
| **5b** | A session planner (15, 30, 60 minutes). The old one was removed on 14 Dec 2026 at the user's request (`renderPlan` in `js/map.js` is unused) | App, S | **Ask first** |
| **6** | Polish pass: 31 pages checked at 360, 390, 820 and 1366 px for sideways scroll, small buttons, tiny or clipped text; fixed 2 Jan. Left: remove the old look's code, mid-January at the earliest | App | Polish on main 2 Jan |

**The aim**: find it, understand it, see it, do it, see what's next. No new redesign, no id changes, no new tabs. Saved progress stays as it is.

## Who does what
At most two work threads plus pictures on the PC. One stage at a time; the app and content rows of a stage can run side by side because they touch different files.

| Lane | Files it owns | Notes |
|---|---|---|
| **App** (Opus) | `js/*.js`, `css/vi.css`, `app.css`, `index.html`, `sw.js`, `tools/` | Builds the part, tests it, goes live |
| **Content** (Sonnet) | `data/*.js`, docs lists | Fills what the app part shows |
| **Pictures** (Sonnet, PC) | private pictures repo, `docs/PC-PHOTO-LIST.md` | Starts any time the PC is free; blocks nobody |

**Shared points, one owner at a time**: linked records (`docs/RELATIONS.md`: app owns `js/rel.js`, content fills `RELS` in `data/rel.js`); `tools/check_accuracy.js` (app only; content asks); `js/pages.js` carries A1, A2, A5 and A6, and `js/menu.js` carries A8 and A9, so those go one after another, never in two threads.

Size: S = one short batch, M = most of a day, L = several sessions.

## Stage 0: running now
| # | Work | Lane |
|---|---|---|
| ~~G1~~ | Gun area as the worked example: ranking with reasons, "Is it good?", the shared Linked box (`relBox`) on every item page, shops list the guns they sell. On main 2 Jan | App |
| ~~G2~~ | ~~Gun facts refreshed from the sources~~ Done 2 Jan: shop guns' prices and ratings checked against a full list; Kozlov Hind and W-22 fixed, differences in CONFLICTS. No patch since 8 Dec changed a weapon. Special versions and gun parts not rechecked | Content, S |
| ~~G3~~ live 2 Jan | Map: pick several pins from map search; each collection quest as its own pin group, easy to clear | App |

## Stage 1: connect everything (brief parts 3, 8, 9)
| # | Work | Why (measured) | Lane, size |
|---|---|---|---|
| ~~A1~~ live 2 Jan | Grow the shared Linked box (`relGroups`) from guns to every type, worked out from data we hold: mission with its secrets, encounters, finds and next missions; car with its shops; place with what's there. Both ways, with a small picture and the reason | Before the gun work, 2,322 links between pages and only 150 led back. Guns and their shops are now done | App, M |
| ~~A2~~ live 2 Jan | Back from the map returns to the page she came from, at the same scroll | Open a find, tap Show on map, tap Back: you land on the map, then the page before. The find is gone. Same from missions and cars | App, S. **Do first** |
| ~~A3~~ live 2 Jan | Car, gun and people names in text become links | Mission, secret, find, shop and place names link already; these three never do. 193 car pages name another car | App, S |
| ~~A4~~ live 2 Jan | A page per character: who they are, missions, quests, where to meet them, what they unlock, who they know | Tapping a person opens a picture and nothing else. Later people are only counted ("8 more appear"), which breaks the rule that nothing is hidden: show them with a chapter label | App, M |
| ~~C1~~ | ~~Fill `RELS` rows for what no data file says~~ Done 2 Jan: missions, side quest people, and obvious pairs. Pages still without a link are mostly ones with nothing true to link | | |
| ~~C2~~ | ~~Give the 77 finds with no area one~~ Done 2 Jan: 25 given an area; the other 52 are spread over several areas or their spot isn't known, so none was guessed | Area pages can't list them | Content, S |
| ~~Q1~~ live 2 Jan | Extend the link check: wrong type for the kind, and doubled links. Missing records already fail the check | Brief part 14 | App, S, with A1 |

Done when: no story mission, gun, find or person page is a dead end, and every link leads back.

## Stage 2: complete pages (brief parts 4 and 10)
| # | Work | Why (measured) | Lane, size |
|---|---|---|---|
| ~~A5~~ live 2 Jan | Same order on every page: picture, short answer, main button, key facts, how to get or do it, map, linked. Cars and shops need it most | On a car page "Where to get one" sits under two screens of numbers; 122 of 613 cars have no map button at all | App, M |
| ~~C3~~ | ~~A short answer on every page that lacks one~~ Done 2 Jan: missions, activities, secrets, encounters and finds (finds wait on `ipFind` showing them). Shop pages have none and weren't in the row | | |
| ~~A6~~ live 2 Jan | Cars and guns make their short answer from the facts (best use, price, where) | No writing needed for 689 pages | App, S |
| ~~A7~~ live 2 Jan | Area pages also list missions, finds, cars and guns, and a neighbourhood opens its own list | Areas show only secrets, encounters, activities and shops; 37 neighbourhoods show a few lines | App, M |
| **C4** | Written place for the cars that only have a map button or a mod shop | 310 of 613 say where one was seen. Use the car-area map layer; say "not known" for the rest. **First batch done 2 Jan:** `VGET` has 593 of 613 cars (384 with a written spot, 209 with only the areas it is often seen in). Next: second sources for the "one source" rows | Content, M |

## Stage 3: search that answers (brief part 5)
| # | Work | Why (measured) | Lane, size |
|---|---|---|---|
| ~~A8~~ live 2 Jan | Understand question shapes: "missions with X", "things to do in X", "where are the X", "how do I complete X", "rewards", "businesses" | Of the brief's 9 example questions, 1 gets a good answer, 5 a poor one and 3 nothing. "How do I complete Credit Check" shows a different mission | App, M, after A1 (the answers come from the links) |
| ~~A9~~ live 2 Jan | Results with a picture, type and one line, and tabs by type (All, Missions, Map, Collect, Places); the top card shows the picture too | Searching a car by name gives a card with no picture, then closed groups | App, M |
| ~~C5~~ done 2 Jan | Add the everyday words and questions that still miss | Names, typos and single words already work well | Content, S, after A8 |

## Stage 4: walkthroughs (brief part 6)
Every story mission already has steps, tips, rewards and "if it goes wrong".

| # | Work | Why (measured) | Lane, size |
|---|---|---|---|
| ~~A10~~ live 2 Jan | Quick and Full switch on mission and side quest pages, remembered; next and previous step while playing | One long page today (Credit Check is 8 phone screens) | App, M |
| ~~C6~~ | ~~A place on more steps~~ Checked 2 Jan: the steps without a place are mostly actions with no place named, so none added without guessing | | |
| **P1** | A picture beside the steps of the missions without one | No step pictures: 17 of 146 story and optional missions on the private site, 12 in Chapter 4 (re-measured 2 Jan) | Pictures, M |

## Stage 5: phone and computer (brief part 12)
No page is wider than the screen at 360 px, and both sizes show the same content.

| # | Work | Why (measured) | Lane, size |
|---|---|---|---|
| ~~A11~~ live 2 Jan | Bigger touch targets on Missables, Controls, Side missions and the Hunt list | 64 to 131 buttons under 32 px high on each | App, S |
| ~~A12~~ live 2 Jan | Computer: search results and long pages use the width; links stay in view beside a walkthrough | Search is one narrow list at 1366 px | App, M |
| ~~A13~~ live 2 Jan | Studio: pin the figure as soon as the Save bar appears | Save bar covers the Full, Upper, Face and Feet buttons until you scroll (walk of 2 Jan, item 5) | App, S |

## Stage 6: quality (brief parts 13 to 15)
| # | Work | Why | Lane, size |
|---|---|---|---|
| ~~Q2~~ live 2 Jan | One report, `tools/page_audit.js`: pages with no link, short answer, picture, map or area, each marked Complete, Needs detail, Missing or Unconfirmed (team use only) | The audit's own scripts become a check anyone can run. Today's are in the project files, `audit/` | App, S |
| ~~Q3~~ live 2 Jan | The brief's five journeys as tests: car, mission, gun, area, walkthrough on a phone | A2 would have been caught | App, S |
| **C7** | Work down the Q2 list; second sources for one-report entries (25 secrets and 32 encounters still flagged) | | Content, ongoing |

## Pictures, any time the PC is free (brief part 7)
Private site, in this order. Lists: `docs/PC-PHOTO-LIST.md`.
1. Secrets (42), encounters (19), finds (23) with none, Chapter 3 first.
2. Activities: 29 of 33 have none. Most can reuse a shop or place photo already held, so check those first.
3. P1 above, then any of the 28 missions and 3 side quests still with no picture.
4. Pin photos (section below), then a picture per clothing colour, then a clean picture for the 9 cars with none.

Cars, guns and shops are covered: 604 of 613, all 76 and all 170.

## Suggested order and why
A2 first: small, and it fixes a journey that breaks today. Then A1 with C1, because search answers, character pages and area pages all read from the links. Then Stage 2, then Stage 3. Stages 4 to 6 after that. Q1 goes with A1, and Q3 grows with each stage.

After each stage: one short report (what changed, journeys that improved, checks run, what's left), then the next stage.

## Added by the gap review (2 Jan 2027)
Things asked for or left unfinished that had no row. Same rule as the rest: smallest first, PC pictures last.

| # | Work | Why | Lane, size |
|---|---|---|---|
| ~~A14~~ live 2 Jan | Map buttons where they are missing outside cars; say "spot not known" where no source has one | Audit: 20 finds, 12 secrets, 12 guns, 5 side quests, 4 activities have none (later missions hide theirs on purpose) | App + Content, S |
| ~~A15~~ live 2 Jan | A link to every record: each full page gets its own address | Brief parts 3 and 9 ("deep links to every record"); full pages open without changing the address | App, S |
| with **A7** | The 52 finds spread over several areas (or with no known spot) need a way to show on area pages | C2 could only give one area to 25 | Content + App, S |
| ~~C8~~ | ~~Pin the last standout cars~~ Checked 2 Jan: all placed that can be; Cellerica Caddy has only an area (`docs/STANDOUT-MISSING.md`) | | |
| with **C7** | 2 Jan: 558 card, flamingo and Ahol spots confirmed by a second map; 58 card spots Doubtful and 29 Uncertain; about 10 dashed magazine and item pins (`docs/lanes/map.md`) | Left from the last team | Content, ongoing |
| **Q4** | Picture check: wrong or misleading pictures, and ones with no caption | Brief part 7 asks for the audit; the plan only covered missing ones | App + Content, M |
| **P2** | Smaller picture leftovers: 41 salon looks and outfits still drawn or with no worn photo, per-style tattoo renders, cars d263 and d292; on the Studio figure, hair, masks, watches and jewellery aren't drawn (`DIRECTION.md` §6) | Left from the last team | Pictures, M |
| **P3** (needs Emma) | Extra views: car front, side, rear and inside; gun attachments; a clean studio picture per car | Brief part 7 and `DIRECTION.md` §9; large PC job | Pictures, L |
| **A16** (needs Emma) | "Nearby things you haven't done" and "next thing to do" suggestions | Brief part 11, optional; Grab next and On your way cover part | App, M |

**Waiting on the user** (not build work): P3, A16 and A19 yes or no. Settled 2 Jan: videos play on the user's phone; the outfit remixer stays (now in Outfit ideas).

## Found by the walk of 2 Jan 2027 (after the app rows went live)
25 pages and 75 everyday searches at phone size. Small bugs were fixed the same day; these are left, in order.

| # | Work | Why | Lane, size |
|---|---|---|---|
| ~~C9~~ | ~~Short answers for 13 side quests~~ Done 2 Jan | | |
| ~~C10~~ | ~~Answers for parking, piercings and make-up, body armour price, contacts, 100%~~ Done 2 Jan (`TIPS`, Good to know). Search for "body armour price" still shows other cards first | | |
| ~~A17~~ live 2 Jan | More page: one list, not eight tiles and then the same sections again below | Missions, Vehicles, Collections, looks and Settings show twice | App, S |
| ~~A18~~ live 2 Jan | Guns page: the list first, with "Best of each type" as short picks that open | About two screens of reading come before the first gun | App, S |
| **P4** | Faces for the 51 of 80 people on Who's who with no picture | They show as a letter | Pictures, M |
| **A19** (ask first) | Map opens with fewer pins: your chapter's main things, everything else one tap away | It opens with thousands of pins and number bubbles covering the city | App, M |


## Carried over from older plans (still open)
| Item | Where it goes |
|---|---|
| Search results in tabs (walk of 2 Jan, item 4) | A9 |
| Studio figure and Save bar (walk, item 5) | A13 |
| Map pins: about 250 dashed, mostly roaming encounters or spots with one map | C7, after a new map source appears |
| Register prices with one source (v7, v14, v29, v51) and seven other one-report items | C7, after a patch |
| Patch check: notes, Known bugs, glitches, prices | When the user asks, or after a patch |
| Source refresh, and finds shown in videos | With each content batch (`docs/SOURCES.md`) |
| See each other's progress on two phones, and a shared list (`DIRECTION.md` stage 7) | After Stage 3, ask first |
| Saved map filters, place card and darker tiles (`DIRECTION.md` stage 5) | Checked 2 Jan: all three are live in the new design (`st.mapSets`, the brief `#pinSheet` card with View details, the tile filter in `css/vi.css`). Nothing missing |
| Remove the old look's code (`DIRECTION.md` stage 10) | Last, mid-January at the earliest |
| 3D figures | Own thread on the PC |
| Outfit video on the PC | On hold until the user says |

**Paused or turned down by the user, don't build**: goal or time-based start screen (the roadmap of 2 Jan asks for suggestions again: row 2a, as a proposal), saved routes, mission info line, scene-only encounters, automatic weekly check, updating the old artifact copy, "N left" map view (V4).
**Skip**: 3D maps, chatbots, accounts, contests, another broad site hunt without a patch or a named gap.

## Ready to start: a photo for every map pin (private site)

Emma, 29 Dec 2026: "you can bulk copy but usage is low right now", "just adjust plans for future teams", "we can always take them for the priv site", then for the new team: "they can start the work". **Start it when you take over.** How the PC jobs work: `docs/PC-PHOTO-JOBS.md`. Private site only; nothing from it goes in the public repo.

GTABase's map has about 4,900 player photos, one per spot: safes 267, meteorites 311, flamingos 125, packages 401, cards 504, doubloons 99, Ahol art 112, stunt jumps 130, encounters 456, easter eggs 273, standout cars 281, clothing pickups 54, parachutes 67 and more. We lack a photo for about 3,000 pins (`docs/PC-PHOTO-LIST.md` §9).

**State 2 Jan 2027: 805 of the list are done, 1,081 left; figures and free space in `docs/PC-PHOTO-JOBS.md` "Where the numbers stand".** The list as built on 29 Dec: The list is `jobs/every_pin1.json` in the private repo: 1,875 pictures, one per spot (28 named secrets, encounters and finds first, then safes, cards, flamingos, packages, treasures, watches and so on; car pins later because they already show the car's own picture).

1. The matching used words only (`tools/match_pins.py`, private repo): name, area and where-text, best match both ways, and the area has to agree. GTABase scrambles its position file (`markers.js`) on purpose, so **don't decode or use it**. About 1,300 pins have wording too plain to match ("Meteorite Fragment", "Hidden package") and are left without a photo rather than guessed.
2. On Emma's PC, in the private repo: `python jobs/gtabase_named.py <out> every_pin1.json`. One request every 3 seconds, about 2 hours; it resumes, and stops itself if the site refuses. Never speed it up. Push to `claude/pc-photos` `inbox/every_pin1/` every 300.
3. For each part: `python tools/pics_match.py spots <folder> 0 60 sheet.jpg`, look, then `... batch <folder> 0 60 batch.json <numbers to leave out>` and `... add <folder> batch.json`. Leave out map-only, wrong, nude or leaked-looking ones.
4. Build with `tools/private_pics.py`, run `pics_match.py ids`, push, deploy, run `tools/pc_photos.js`. Pictures at most 1280 px wide and about 120 KB. The load time fixes are live (30 Dec), so nothing holds this batch up; the deploy makes the small copies.
5. Space: the private deploy stops at 19,500 files and had 15,168 on 30 Dec; this list adds 1,876, or up to twice that if small copies count, so publish half first and check the count. SCOOP boxes, bridges and loot boxes are left out.

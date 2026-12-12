---
title: What other GTA 6 sites and apps offer that we don't (10 Dec 2026)
---
# Gaps against other sites and apps (lane 1, 10 Dec 2026)

Emma: "Review and learn from other gta sites ... tell me any topics or info that isn't covered by our own app or things they offer we don't" and "Look for more sites to make sure".
Not built yet. Known bugs page skipped (lane 2 has it). Older pass: `docs/GAPS.md` (5 Dec); most of its feature list is now built (Next nearby, area pickers, 100% counts, Near here, planner).

## Read this pass (cheap reads: indexes and store pages)
- Game8 GTA 6 hub (whole guide index, ~790 topics) via Firecrawl. IGN wiki: Firecrawl can't read it.
- Companion apps: Grand Leonida Companion (App Store page), GTA 6 Bible app (gta6bible.com/app). Same store lists 10 more look-alike tracker apps (Leonida Hunt, Point VI, SixHub, GTAtlas, Heistbook, OGM offline map...).
- Map sites: vice6map, gtarocks, gta6route, gta6map.city, gta6one, gta6streets, leonidacheckpoint, Open GTA 6 Map (search excerpts only).
- Fandom, MeowDB, ViMap, GTA Wiki: blocked for tools, not touched. PowerPyx collectibles page 404.
- Each Game8 topic was grepped against `data/*.js` and `index.html`; almost every topic already has rows (shops, salons, clothes, tattoos, banks, codes, gang ops, WAiNK, flamingos, book swaps, underwater, meditation, cheats, trophies, easter eggs, animals, arcade games, criminal profile, wanted level, fences).

## Topics they cover that we don't (best for Emma's own play first)
1. **Relationship / romance levels** (Game8 guide): what raises and lowers it and what it unlocks. App: 3 passing mentions.
2. **Empathy, "thoughtful actions" and Professional profile perks**, and what an Irredeemable profile costs. App has the criminal profile, not the empathy side or the perks list.
3. **Permanent stat upgrades** (strength, stamina, focus, health; weight and fitness): one page of what raises each and the caps. App: scattered tips.
4. **"Before you leave this chapter" prep list** per chapter (Game8 has one per chapter): missables, cheap buys, set-ups. We have deadlines and missables; a one-card summary per chapter would be faster.
5. **Per-bank job card**: layout notes, vault/door codes, best approach, Snap gun. We have the banks and codes spread over several places.
6. **Ranked "best" lists**: best cars by use (Moses, street races, off-road), fastest and strongest cars and bikes, best loadout. We have sortable tables but no ready answers.
7. **Game facts card**: game length, post-story content, replaying missions, death and arrest costs in one place (we have most of it spread out).

## Things their tools do that ours don't
1. **Share-progress link** (Open GTA 6 Map, gtarocks): progress in a link, no file. We only have the backup file.
2. **Separate playthroughs** (Grand Leonida): ticks kept per run.
3. **Garage with Found / Owned ticks for every vehicle** (Grand Leonida, 379 vehicles): we tick finds, not every car.
4. **Published / copied map routes** (Grand Leonida, gta6map.city): we have the "Got some time?" planner but no saved routes.
5. **Pick-your-goal welcome** (rare cars, secrets, story, 100%) landing on the right screen.
Not worth it for Emma: AI "Ask" chat, trophy/screenshot progress import (she won't take screenshots), daily guessing games, crews and player-reported finds, news feed.

## Suggested order
Topics 1-3 and 5 (one data batch each, facts from Game8 + a second guide), then share-progress link and Garage ticks (app lane), then the chapter prep card.

## Second pass: depth per entry (11 Dec 2026)
Emma: "Read the database sites again and see what info they might have we don't including depth of info and other topics". Not built yet.
Read (one index page plus one sample entry per category, via Firecrawl): GTABase hub, vehicles list + one Standout car page, properties, missions list + one Ch 1 mission page, weapons list; tracker.gg database guide (its per-vehicle fields); gta6bible hub, consumables, gangs; search excerpts for RPS, eklipse, op.gg, timesaver, MeowDB vehicle list (list excerpt only; site still not fetched). gta6database not touched (no copying).
Our counts for comparison: VDB 287 vehicles, WDB 78 guns + 130 special versions, COL 51 vehicle finds, Standout cars only as map spots in data/map.js.

### Ranked gaps (best for Emma's own play first)
1. **Standout vehicles as a tick list by set.** GTABase: 281 one-off Standout cars in 25 sets (Ultra-Luxe, Girlypop, Fine Art, Blinged Up, Clout Chaser, Hot Rods, Donks, Chopper, Demolition Derby, DriveShaft Famous...), and the game has its own Progress tab for them. We have some as map spots and 51 vehicle finds, but no set list, no "x of N in this set" and no full count. Fields per car: set, base model, where, can register, specialist shop. Data lane (Sonnet), second source GTA 6 Wiki or MapGenie for spots.
2. **Steal-and-keep facts on every car card.** GTABase and tracker.gg show per vehicle: tracker (none / standard / advanced / military), access (key or keyless = Key Cloner), can it be registered, cost to register, specialist mod shop (Euroform, Capri Classic, Lowballers, Stockyard, Ledford, Dirt Merchants, Wasteland...), storage slots, seats. We hold tracker and Key Cloner notes only in tips and a few rows. These answer "can I keep this one?" at a glance. Add as VDB extra columns or a VINFO-style side table.
3. **Full vehicle list.** They list 599-608 vehicles (incl. emergency, service, boats 53, planes 23, helicopters 19, cycles 13); we have 287. Fill the missing base models with class, stats and how to get. Bulk source: GTABase list filters + RPS/op.gg tables (facts only).
4. **Compare two side by side** (GTABase and tracker.gg have it for cars and guns). Our tables sort, but can't put two picked rows next to each other. App lane (Opus), no new data.
5. **Consumables page.** gta6bible: every food, drink and medical item, what it restores (health, stamina, focus), price and where sold (e.g. apple $1, Zombix $15, adrenaline buffs, cigars for focus). We have ~17 scattered mentions. One small data file and a page in Help.
6. **Gangs and factions page.** gta6bible and GTABase: each gang's turf, rivals, who rides with them and where they turn hostile (Kingfishers, Dodos Rising, Final Chapter MC, La Polilla Negra, M7, PTT Youngin$, San4San, Guardia Brothers, Kolt & Associates). We mention gangs in 30+ places but have no page. Label later-chapter gangs with their chapter.
7. **Weapons beyond guns.** GTABase lists 229 weapons including equipment, throwables and explosives, plus the carry limit (RDR2-style holster rules) and non-lethal options. We have 78 shop guns + 130 specials; equipment and throwables are thin, and the carry-limit rule isn't one clear card.
8. **Info box on each story mission.** GTABase shows: mission number, mission giver, characters featured, trophies earned in it, rewards, and numbered objectives with a heading per step. Our walkthroughs are already deeper; adding mission number, giver and "trophies in this mission" lines is cheap (fields from data we hold: TROPHIES, WIKI).
9. **Vehicle background fields** (lowest): real-life counterpart, era, style, drivetrain, gears, weight, fuel tank. Nice for browsing, not for play.

### Already ours or not worth it
- Garages: GTABase's 12 base + 3 edition garages, parking spots, $200,000 total, BuckMe Gold 20% off: already in the app.
- Mission walkthrough depth: ours matches or beats GTABase's sample page; Steps guides (handover item 9) remain the bigger win.
- Relationship map (gta6bible "who knows who"): heavy on spoilers; our Who's who covers it with chapter labels.
- Daily games, predictions, news, community ratings, comments: not for Emma.

### Suggested order
1 and 2 together (one Sonnet data batch, GTABase list + second source), then 5 and 6 (small pages, Sonnet), then 4 (Opus UI), then 3 and 7 as bulk fills.

> **Superseded 28 Dec 2026 by `docs/UPGRADE-PLAN.md`.** Background only.

# Gaps against database and info sites (5 Dec 2026)

Research only, no app changes. Emma (5 Dec): "Look at the database sites and info on other websites to see if we're missing info or items etc across all app areas and if we could add more. Read and learn from them so we can include in plans". Work items from this file are added to `docs/archive/PLAN.md` (Phase 5) and should be picked up as rows in `docs/HANDOFF.md` §3.

## Sources read
| Source | On the approved list? | What it has |
|---|---|---|
| **Open GTA 6 Map** (github.com/fbritoferreira/gta6, CC BY 4.0) | Yes | `public/data/locations.json`: **7,382 points in ~110 types** (raw file readable from the cloud at raw.githubusercontent.com; github.io is blocked from cloud sessions). Also `places.json`, `categories.json`, roads, rails, district outlines. **Screenshots are NOT CC BY** (README: in-game screenshots belong to their owners): don't reuse them. 3,097 points are flagged `confidence: "community"`. |
| **GTA VI Field Guide** (gtafieldguide.com) | Yes (facts and positions only) | 605 map pins, **130 discoveries** (each marked Confirmed or Single report), 22 guides, 100% checklist with every collectible type and counts, progress tracker, handbook (map icons, phone apps, controls). |
| **GTA 6 Wiki** (gta6wiki.wiki) | Yes | 325 entries: 166 missions/side tasks, 42 mechanics, 20 collectible pages, 39 characters, 41 location pages (incl. "all X locations" lists), map with 1,223 markers on gtadb data. Has a site search API (`/.well-known/search?q=`) and `llms.txt`. |
| **gtadb.org** | Yes | Landmarks map, **api.gtadb.org** (no key needed today: landmarks list with real-life address + photos, geocoding "what's at x,y", elevation, static maps; routes "coming soon"), markers.gtadb.org (own-marker tool), leonida.gtadb.org (3D map with directions in real-life or in-game time). |
| PowerPyx, GTABase (cited by the Field Guide) | Facts only (commercial) | Collectible progress database, 100% checklist. Not opened directly. |

No never-list site was opened.

## What the app already covers well
- **Story and side missions**: every one of the GTA 6 Wiki's ~150 mission and side-task names is already somewhere in the app (checked by name match against `data/*.js` and `index.html`).
- **Mechanics**: armour, parachute, sleep, relationship, criminal profile, BuckMe, fast travel, key cloner, registration, impound, fences, equipment, wanted level, trophies, cheats (61), codes (53), radio, gyms, pool, golf, drones, hoops, races, hunting, fishing: all present in some form.
- **Shops**: 113 style shops, 24 gun shops, 14 mod shops, 19 Pay 'n' Sprays, 192 ATMs.

## The big gap: individual collectible locations
The app has one row per collectible **type** (e.g. `c10` "Cocaine Flamingos: 125 to find"), not one per item, so it can't tick off or pin each one. Open GTA 6 Map has per-item points for most of them:

| Collectible (game total, Field Guide) | Needed for 100% | Open GTA 6 Map points | In the app now |
|---|---|---|---|
| Cocaine flamingos (125) | 100 | 64 | 1 group row |
| Collectible cards (480 in 18 sets) | 15 sets | ~604 card points across the 18 named sets, plus 712 "Yellow Loot Box" (random contents) | 2 rows (c7, c16) |
| WAiNK locations (31 landmarks, 35 curiosities, 23 sculptures, 4 Peewees, 15 No Flusher) | 100 | 72 curiosities, 32 landmarks, 23 sculptures, 4 No Flusher | 1 row + Peewees rows |
| Magazines, books, comics (27 + 7 book swaps) | 30 | 141 magazine + 18 style magazine + 8 comics + 8 book swaps | 6 area rows + 45 style/tattoo magazines |
| Meditation spots (10 places, 18 meditations) | 15 | 11 | 1 row |
| Underwater discoveries (33) / Kenton sets (7) | 33 / 5 | 25 + 59 treasure + 7 shipwreck | 1 row (c11) |
| Stunts (397: 130 jumps, 202 under-the-bridge, 40 knife flights, 25 BASE) | 300 | 130 + 202 + 40 + 25 (+23 parachuting) | 1 row (c15) + Vice City knife flights |
| Basketball hoops (100) | 90 | 100 | activity row a4 |
| Drone time trials (42 at 14 spots) | 42 | 42 | activity row a16 |
| Unique races (40) / race challenges (13) | 30 / 10 | 54 race | activity rows |
| Luxury watches (34, count as styles) | — | 42 | 1 row (c12) |
| Ahol street art (112 in 11 object types) | — | 114 | **none** |
| Meteorites | — | 157 | a few secrets |
| Unique playlists (2) | 2 | 7 points | mentioned |
| Arcade machines | — | 31 | 1 row (c14) |
| Fishing spots / hunting spots | — | 36 / 32 | activity rows |

**Plan**: a "Collectibles" map layer and a per-type checklist (see PLAN Phase 5.1). These are open-world items, not story content, so they follow the "places aren't spoilers" rule except where a source ties one to a mission or a locked area (check `region` against the chapter each region opens).

## Other items the sites have and we don't (or only as a count)
- **Random events: 666 points** on Open GTA 6 Map (602 non-community). The app has 55 encounters as shaded areas (Emma's rule: random encounters stay shaded areas). Use the points only to tighten the shaded areas, not as pins.
- **Safes: 314 points** (shop back-room safes with cash amounts, e.g. "$1000 in the liquor store office"). App has codes for named safes only. Could become a "Safes near here" layer (Ch-gated where tied to missions).
- **Standout vehicles: 544 points** (436 non-community) and **Wyman's cars (15 points, 5 cars, Ultimate)**. App: 50 car finds; HANDOFF item 8(d) already plans standouts as finds. Open GTA 6 Map gives positions for that work.
- **Weapon pickups: 178**, **Unique weapons: 111**, **SCOOP containers: 215**, **Kitty Litter labs: 20**, **Gang operations: 40**. App has 130 specials, 39 gang ops, SCOOP as one row (g57). Pickup and SCOOP layers would help Emma find free guns at Ch 2.
- **Field Guide discoveries: 130** (136 on 7 Dec) vs app secrets and encounters. **Diffed name by name 7 Dec** (SWEEP-SEEN batch 11: 6 added, the rest matched or logged as leads). Old note: (next step for the secrets thread; add rejects to `docs/SWEEP-SEEN.md`). **All leads below re-checked 7 Dec 06:00 UTC: every one is in the app or rejected on purpose (SWEEP-SEEN lines on Red Hulk = Kyle's chain, Collateral = `r52`, Silent Hill = Marbelle, and the batch 11 matched list); nothing left to add.** Old list: Arthur Morgan's hat, Fast & Furious Eclipse garage, Kingpin Bowling safe code, Belville simulation theorist garage, Super Mario block at the paper mill, trailer 1 bikini woman, Fountain of Youth (Capri gazebo), desert-island piano, Dexter kill kit and kill room, Mount Chiliad bunker gossip, Michael's boat GPS, Seinfeld plate, Christine Devanity, Ghostbusters car, Cuban Hermes in a SCOOP container, giant crab outpost, Red Hulk farm, Silent Hill fog hotel, Hyde Island hunt, missing-persons killer, ghost ship and cursed knife, Collateral hitman, orca rescue, Capri corrupt-cops cage, three-sheets parrot stash, The Vault poster, RV park bunker Type 9 SMG, spy-boat silenced Nipper, La Perle sniper flyers, Vanessa's laptop password, Russo bunkers tank codes, Pelican Valley cabin weapons, hanging couch Mustang .357, Martha & Lyle guns, half-sunken tank knife, Sunrise Motel grenade launcher, Annis Pixel Elegy container, Turbo Ruiner, ice-cream truck T-shirt, sunken freighter safe 0521, Christmas house, mutated crocodile duck, Monument of Leonidan Supremacy, unkillable NPC, "send beer" island phone, fire-tower logbooks, leviathan skeleton, Mandy's yard grave, and four wreck sets (Mamba GT, Transgressor, Riata, Reynolds kit car). Several are probably already in under another name.
- **Map services (places)**: Open GTA 6 Map has bus stops 276, EV chargers 124, towable ATMs 121, street food 165, cafés 102+12, bars 140, convenience stores 73, liquor 14, electronics 18, shoe shops 17, helipads 51, parking garages 29, fire 17, police 20, hospitals 8, marinas 19, car washes 6, vehicle rental 7, car meets 6, nightclubs 5, cinema 1. Compare with our `GPL`/`PCAT` (1,778 places) and add missing ones as place pins. **Towable ATMs (121)** matter: they're a money job (winch, `m6`).
- **Robbery targets**: Field Guide counts convenience 72, liquor 14, fast food 23, jewellery 20, pawn 15, payday 7, bank jobs 22, vaults 8; Open GTA 6 Map has 35 smash 'n' grab, 22 banks, 7 payday points. App has the counts (`ROB`) but no per-target pins or ticks.
- **Animals (255 by group) and legendary animals**: app mentions rare animals and hunting; Field Guide has a legendary-animals guide and the group counts. Could be a small "Animals" page with groups and where to look.
- **Fish (35 species)**: catch 100 for the Fisheye cheat; app has fishing as one activity row.
- **Collectible rewards**: Field Guide's "what it unlocks" column (e.g. 50 flamingos → Inflatable Flamingo cheat; 24-card Vice City Flamingos set → Bubblegum filter; 50 stunt jumps → Unlimited Nitrous; 10/20 watches → time cheats). Check each against `CHEATS` and show the reward on the collectible's row.

## Features and structure worth borrowing
1. **"Next nearby"** on a collectible (Open GTA 6 Map): jump to the closest unfound one of the same type. Fits our "Near here" (REVIEW 11).
2. **District filter with progress** ("Only Hamlet, 12 of 71 found"): tap a district, see only its items and a found count.
3. **"In view" list**: the pins on screen as a tappable list, nearest the centre first (good on a phone where pins overlap).
4. **Share progress link** (`?progress=…`, one bit per item with a checksum): a backup/transfer that needs no account. Could replace the skipped REVIEW 10 QR idea.
5. **Confirmed / Single report** badge on secrets (Field Guide): we already say "(one source)"; a consistent badge would read faster.
6. **"Needed for 100%" vs total** next to every count (Field Guide/Wiki): shows Emma what she can skip.
7. **Map & HUD icon meanings** and **phone apps** quick lookups (Field Guide handbook): two short tip cards.
8. **Search by intent** (Wiki: "Find a location", "How to unlock", "Price or reward"): our search could offer these as chips.
9. **gtadb geocoding API**: turn any pin's x,y into "street, district" text automatically, so every pin shows a real address line. Landmark photos (real-life vs in-game) are available per landmark; check licence (gtadb is CC BY 4.0) before showing them.
10. **Travel time** (leonida.gtadb.org shows real-life vs in-game durations): later, when gtadb's routes API ships.

## Sources to ask Emma about
None needed for this pass: everything read was already approved. If a later thread wants PowerPyx's or GTABase's per-item collectible maps, they stay facts-only (no images, our own words).

## Map gaps ranked (lane 2, 5 Dec 2026, 19:10 UTC)
Counts: Open GTA 6 Map (OGM) points of each type, and how many have a GTA VI Field Guide (FG) point within 50 m (a second map, so they could go exact). Conversion OGM → game metres: x = 32u − 16384, y = 16384 − 32v (all 192 ATMs within 0.6 m). FG: `docs/ACCURACY.md` §4. Player value first, then confidence.

| Rank | Gap | OGM / FG within 50 m | Linked app rows | Plan | Status |
|---|---|---|---|---|---|
| 1 | Gang operation pins | 40 / 36 (same names) | `GOPS` (16 of 39 pinned before) | 19 exact (twosrc), 4 dashed by elimination | **done 5 Dec** |
| 2 | Kitty Litter labs | 20 / 0 as labs (names and entry details agree with VGC) | SIDE "Tyrone: Kitty Litter labs", `r47` | `LAYERS.kl`: 1 exact (Peterson's), 19 dashed 40 m | **data done**; needs lane 1 renderer |
| 3 | Vice City portal route | 14 / 2 (tower 0 m, Reactor 2 52 m) | `e8`, `g37` | `LAYERS.vp`: tower and stop 6 exact, rest dashed; numbered, ordered | **data done**; needs lane 1 renderer with route ticks and a Reset |
| 4 | Unique weapon pickups | 111 / 88 (FG "weapon") | `WUNQ` (130, none on the map), `COL` g rows | Match by name to `WUNQ`/`COL`; a weapons layer or map pins for WUNQ (WUNQ isn't in `mapAll`, so lane 1 wiring) | **done 5 Dec**: `LAYERS.uw` 13 points (8 exact) |
| 5 | Safes with codes | 314 / 13 matched FG safe codes | `CODES` (53) | Pin the coded safes first (two maps), the rest as a dashed layer | **done 5 Dec**: `LAYERS.sc` 27 points (19 exact) |
| 6 | Individual collectibles for set rows | Luxury watches 42/18, WAiNK sculptures 23/21, meditation 11/8, Kenton's treasure 59/27, Cocaine Flamingos 64/1, doubloons 80/1, hidden packages 270/58, meteorites 319/21 | `COL` c rows (one row per set today) | One `LAYERS` entry per set, linked to its c row; exact where FG agrees | **done 5 Dec** for watches, sculptures, meditation, Kenton's treasure (`lw ws md kt`); flamingos, doubloons, hidden packages, meteorites left |
| 7 | Free weapon pickups and SCOOP containers | 178 / ~9 as weapons; SCOOP 335 / 22 | `g57` (SCOOP as one row) | Dashed layers (one map); useful at Ch 1–2 for free guns; SCOOP needs the Cut-off Tool (`v25` conflict) | **done 5 Dec** (`wp`, `sp`), dashed |
| 8 | Hunting and fishing spots | Hunting 32 / 3, fishing 36 / 0 | hunting magazines, trophies | Dashed area rings (spots are zones, not points) | **done 5 Dec** (`hu`, `fi`), dashed |
| 9 | Magazines and books; banks and payday loans | Magazine 141 + book swap 8 + comics 8 / 29 FG books; banks 29 / 29 | `c1`–`c6`, `c17`, `c18` | Layers `mb`, `bk` | **done 5 Dec** (mb 29 exact, bk all exact) |
| — | Yellow loot boxes (712), Ahol street art (114), stunt jumps (130) | mostly one map | `COL` "Stunts" | Too many for a phone map without clustering; only as off-by-default layers | parked |

Rejected or held: OGM "Furry Mansion Hideout" (Rialto) and "Fox House" (Peacock Estates) for the Furverts (CONFLICTS); FG's No Paws Clause pin in Balsero (the encounter moves; `r24` stays an area).

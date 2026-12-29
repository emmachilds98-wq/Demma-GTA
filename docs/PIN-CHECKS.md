# Pin checks (5–6 Dec 2026)

**29 Dec 2026, WAiNK:** four No Flusher tags exact as `landmark` (The Banana Hole, Bean Machine, Jollies, The Wash Haus: guides place the tag outside that shop, gtadb landmark within 40 m). Thicc Herbie: -4915,-7171 is the viewpoint lay-by to scan from, -4437,-6865 the blimp's own pad. Tags "Downtown Pawn" and "Peewees, Rockridge" are one map only; three guides put all 15 in Vice Beach.

Emma: "make sure every pin remaining has location checked". Every dashed (ring) pin on the map, what was checked, and why it isn't solid yet. Solid pins have their source in `docs/pins-sources.json`; shaded areas (`GRAND`) are random encounters by design.

Sources checked for each pin: gtadb.org landmarks, Open GTA 6 Map (CC BY 4.0), GTA 6 Wiki text, our own guide text. Rule (docs/ACCURACY.md §4): solid needs a landmark, two sources within ~50 m, or a still. Fan-map shop spots are solid by Emma's choice (`GFAN`).

**5 Dec, second-map batch**: 39 rings went solid because the GTA VI Field Guide map (spots from GTABase) agrees with Open GTA 6 Map or a gtadb landmark within 50 m (rows removed below; sources in `pins-sources.json`, how `twosrc`). Now 284 solid, 42 rings, 42 shaded areas. Every ring left below was also checked against the Field Guide map that day: none has a matching point spot within 50 m (closest misses: `v10` murals lock-up 58 m, `v13` only a gang hideout nearby, `e1`/`e82`/`v8`/`v49` only an area-level `rough` pin there). Earlier summary: 238 solid, 81 rings, 42 shaded areas. Of the rings: 61 one-source spots, 10 sources-disagree (logged in CONFLICTS), 10 that can't be a point.

## 10 Dec 2026, audit of the MapMaster promotions (lane 2): kept, MapMaster is an independent survey
Checked because the 7 Dec sweep (SWEEP-SEEN batch 11) called MapMaster a copy of Open GTA 6 Map. What was promoted with MapMaster as the second map (waves 6d to 6m): 1,325 layer spots (`yl` 324, `mt` 206, `cd` 129, `sp` 121, `ub` 124, `sv` 116, `sj` 71, `fs` 71, `rl` 48, `bh` 43, `sf` 37, `ud` 13, `ar` 11, `wn` 8, `pl` 3) and 26 item pins (the MapMaster rows in `pins-sources.json`). Tests, on MapMaster's Yellow Loot Boxes (451 pins) and Random Event (442) guides against Open GTA 6 Map:
- **Positions are not a numeric copy.** After refitting each county frame on the matched pairs themselves, the leave-one-out error stays 4 to 9 m (median); a local fit on the 8 nearest pairs still leaves 4 to 5 m of random scatter. Copied coordinates pushed through any map transform would collapse to about 0 m under a local fit; these don't. Only 1 to 5% of pairs sit within 1 m.
- **Own survey material:** every MapMaster spot has its own screenshot and its own description (no shared wording with Open GTA 6 Map's text), and 36 of 449 loot boxes have no Open GTA 6 Map box within 60 m.
- **What is shared is naming:** 230 of MapMaster's 408 event names match Open GTA 6 Map's exactly (community names); 178 don't. That is the basis of the 7 Dec "copy" note, and names alone don't make positions a copy.
Verdict: MapMaster counts as an independent second map for positions (Vice-Dale excepted: no frame fitted on independent pairs). No spot reverted. The "0 to 3 m skipped as copies" rule was over-cautious (frame error alone is 4 m or more) but harmless. Ambiguity check: 25 promoted unnamed spots (`yl` 16, `sf` 3, `sp` 2, `ar` 2, `mt` 1, `ud` 1) have another spot of the same layer within 15 m; the pair is close enough that the find is there either way. Scripts and figures were kept in `/tmp` only.

## 10 Dec 2026, wave 6m (map lane): MapMaster curiosities and underwater finds; card clashes explained
Curiosity guide (44 pins) against `wn`, Underwater Discovery (30) against `ud`: mutual nearest pairs 4 to 40 m apart made the matching spots exact (counts in the commit). Looked at the 179 card name clashes from 6k: 161 are over 1 km apart, so they are the same card name printed at different places (not disagreements); only 8 sit 40 to 100 m apart (Angel 42 m, Great Uncle Sam 44 m, Captain Kreuks 45 m, Reggie Pierce 51 m and similar) and are left dashed under the 40 m rule. ATM guide against the towable ATM layer: only 14 near pairs, and MapMaster lists every ATM, so no promotion. Mission Item guide has too few matches for the weapon and clothing pickup layers.

## 10 Dec 2026, wave 6l (map lane): MapMaster safes and more vehicles
Safe guide (129 pins) against `fs`: 71 safes exact (mutual nearest, 4 to 40 m, not Vice-Dale). Car, Bike, Watercraft, Aircraft and Service Vehicle guides (75 new pins) against `sv` by name: only 4 more vehicle spots (the standout list was already covered). Counts of exact layer spots are now 1,844 of 6,453 (was 303 on 8 Dec).

## 10 Dec 2026, wave 6k (map lane): MapMaster collectible cards
17 MapMaster card-set guides (261 pins) against our `cd` layer (601). Matched by card name first (a MapMaster name contained in our label), nearest spot of that name, 4 to 40 m apart, 0 to 3 m skipped as copies, not Vice-Dale: 129 `cd` spots now exact (`twosrc`). 179 name matches sit more than 40 m apart (a name shared by several cards, or the two maps disagree); they stay dashed and need a look. Cards not matched by name stay dashed too: MapMaster has about 260 of our 601.

## 10 Dec 2026, wave 6j (map lane): MapMaster hoops and arcades
Same rule as 6h and 6i: `bh` basketball hoops and `ar` arcade machines made exact by mutual nearest MapMaster pins 4 to 40 m apart (see the apply counts in the commit). Skipped on purpose: fishing hotspots (our spots are zones by design), sculptures and meditation spots (mostly exact already). Still to test: Bar, Safehouse, Souvenir & Swimwear, Mission Item, Pawn Shop, Gas Station, Cafes, Clothing Store, Mod Shop, Pay 'n' Spray.

## 10 Dec 2026, wave 6i (map lane): MapMaster batch (SCOOP, meteorites, under the bridge, stunt jumps, street food, tattoo magazines)
Guides listed on MapMaster's home page. Same rule as 6h (mutual nearest pair 4 to 40 m, 0 to 3 m skipped as copies, not Vice-Dale): 121 `sp` SCOOP containers, 206 `mt` meteorites, 124 `ub` under-the-bridge flights, 71 `sj` stunt jumps and 37 `sf` street food spots now exact (`twosrc`). MapMaster's Magazine Tattoo guide (18 pins) made `mt12` (13 m) and `mt13` (8 m) exact. **Clashes, left dashed:** `mt4` Home Street Home (71 m), `mt16` Graffiti Point (909 m, probably a different place). The meteorite distances are spread evenly out to 40 m, so those spots are exact to the nearest rock, not to the metre. Other guides not yet tested: Arcade Machine, Basketball Hoop, Bar, Safehouse, Souvenir & Swimwear, Sculpture, Fishing Hotspot, Mission Item, Pawn Shop, Gas Station.

## 10 Dec 2026, wave 6h (map lane): MapMaster yellow loot boxes
MapMaster's Yellow Loot Boxes guide (451 pins) against our `yl` layer (885). Independence test: of our boxes with a MapMaster pin within 40 m, only 45 sit 0 to 3 m away (copies) and the rest peak at 5 to 10 m, which is the calibration error, so it is a separate survey. Rule: mutual nearest pair, 4 to 40 m apart, not Vice-Dale (that frame is fitted on vehicles). 324 `yl` spots now exact (`twosrc`). Loose Cash guide (233 pins) is too sparse against our layers (median nearest 560 m), so no promotion. Next: other MapMaster guides with many pins (Bar, Safehouse, Arcade, Souvenir) only after the same distance test.

## 9 Dec 2026, wave 6g (map lane): MapMaster style magazines and pool tables
MapMaster has per-style guides for Jason's and Lucia's magazines (13 and 15 pins). Vice-Dale frame checked on them (the already-exact Vice magazine pins agree 4 to 19 m, so the fit is sound). Now exact (`twosrc`): `mj10` (5 m), `mj13` (17 m), `ml7` (4 m); three `pl` pool spots (Sands Of Time 6 m, Dalton Island 20 m, Watson Bay 19 m, same venue name). Still dashed: `mj3` (204 m clash), `ml11` (57 m), `ml13` (149 m), `ml12` (108 m, already exact, worth a look), `mj5`, `mj7`, `ml5`, `ml14`, `mt4` (no same-name MapMaster pin). Not used: Legendary Weapon (the calibration set, so circular), ATM (MapMaster lists every ATM, not just towable ones, and the layer is a mirror of Open GTA 6 Map), Tattoo Studio not yet pulled.

## 9 Dec 2026, wave 6f (map lane): MapMaster events by description, vehicles
Matched the still-dashed `e`/`r` item pins against MapMaster events by meaning (names differ): 17 now exact (`twosrc`, MapMaster spot 4 to 40 m from our ring centre; `e9`, `e29`, `e41`, `e55`, `e105`, `e109`, `e111`, `e113`, `e114`, `r34`, `r37`, `r65`, `r88`, `r90`, `r100`, `r109`, `r115`). Left alone: copies at 0 to 3 m (`r8`, `r62`, `r77`, `e101`) and looser matches (`e88` Gary the Gator vs Sharleen and the Gator, `e60`, `e100` 66 m). MapMaster's Standout Vehicle guide (189 pins): 112 `sv` layer spots exact in the same way (20 within 3 m skipped as copies; Vice-Dale vehicles not used, that frame is fitted on them so it can't be a check), and item pins `v39`, `v40` exact. **Conflict:** `v8` Cuban Hermes: MapMaster's pin is 841 m from ours, so one of the two is a different car; left dashed. MapMaster's "Magazine" guide is books and comics, not the Jason/Lucia style magazines, so `mj`/`ml`/`mt` have no second map there. Vice-Dale frame: fitted on 21 same-name vehicles (`/tmp` only; max 17 m) but only 2 random events live there and neither matches ours.

## 9 Dec 2026, wave 6e (map lane): MapMaster other county maps
Calibrated the Lummox, Kelly and Leonard frames (14, 14 and 5 legendary-weapon name pairs, median error 3 to 7 m; the small scales of Kelly and Leonard are real, their frames are zoomed in). Then matched random-event names: 46 `rl`/`re` layer spots whose MapMaster pin lies 4 to 40 m away are now exact (`twosrc`); 8 within 0 to 3 m were treated as copies and left. Not promoted: duplicate-name spots (Old Lady Phone Sex, Scam Call Center) and Vice-Dale (no calibration).

## 9 Dec 2026, wave 6d (map lane): MapMaster random-event pins
Found MapMaster, an independent survey of random events (see docs/lanes/map.md). Mariana County frame calibrated; four same-named events 9 to 32 m from ours promoted `twosrc` (`r99`, `r80`, two `rl` mini-golf spots). Now 374 exact item pins, 109 dashed.

## 9 Dec 2026, wave 6c (map lane): pins checked against card text and still captions
Emma (9 Dec): "hand check pins other ways and make them definite spots where possible". Method: for every dashed item pin, searched the card text and the captions of its video stills for a gtadb place name (`GPL`) within 300 m. 16 pins had a name; only 2 say the event is AT the place (not "near" it): `r122` (store burglary, Vetiver Minimarket) and `e110` (Peewees reward, Belville). Both now sit on the landmark and are exact (`landmark`). Left: `r79`, `r55` (card says near a shop), `r109` (two same-name gas stations), generic names (restaurant, train station) and areas. GTABase's map was not used (its data is scrambled and the page hides its map object; reading it by eye can't hold 50 m). Now 372 exact pins, 111 dashed at Ch 2.

## 8 Dec 2026, wave 6b (map lane): MapGenie as the second map, with a copy guard
Emma (8 Dec 21:08): "go ahead". MapGenie's GTA 6 map (mapgenie.io, 4,162 points) was read in the built-in browser; positions only, nothing copied into the app, no bulk export (matching ran in the page against our own points). Calibrated on 23 WAiNK landmarks by name against Open GTA 6 Map (max error 2 m). **Independence test:** for EV chargers, towable ATMs, hoops, arcades, murals, labs, fishing spots, under the bridge, stunt jumps and magazines, MapGenie's spots sit 0 to 3 m from ours (median 1 m): it mirrors Open GTA 6 Map there, so those layers were NOT promoted. Flamingos, doubloons, Kenton's treasures, watches and the style/tattoo magazines, unique weapons and cars differ by a median 4 to 12 m (up to 40 m), so they are separate placements. Rule used: a same-item MapGenie spot 4 to 40 m away (item pins up to 50 m) makes it `twosrc`; 0 to 3 m is treated as a possible copy and left dashed. Result: **14 item pins** and **209 layer spots** (flamingos, doubloons, Kenton's treasures, watches). Left dashed: `mj3`, `ml11`, `ml13`, `mt4` (MapGenie 57 to 140 m away), `mj7` (MapGenie says Walrus Mustache, we say Hipster Mustache). Now 370 exact pins, 113 dashed at Ch 2. Random events and encounters have no MapGenie category.

## 8 Dec 2026, wave 6 (map lane): layer spots made exact by gtadb landmark name
Question from Emma: "are pins all verified now and getting exact locations whenever possible". Honest state before: 6,150 of 6,453 layer spots and 129 item pins were single-map rings. No other independent open map is reachable: the fan maps on GitHub (vicecompass, leonida-companion, VI-map and others) all load Open GTA 6 Map's catalogue or gtadb tiles, so they are not a second source. Method: every dashed layer spot whose own label names a gtadb landmark (`GPL`, 1,778 names) within 50 m (26 spots went exact, `landmark`; the same-name match was reviewed by hand and generic names such as Bridge, Bus Stop, Water Tower, cards beside a building and spots 43 m or more from a big tower were left out), plus two item pins whose card names the house itself (`e118` Mandy's House, `r116` Bert's House, rows in pins-sources.json). Layers: sp 2, rl 1, sj 12, sv 1, yl 5, ub 1, rc 1, sg 2, mb 1, ss 1, fs 1. Now 356 exact pins, 127 dashed at Ch 2 and 331 exact / 6,122 dashed layer spots. The rest need a second independent map: random events and encounters are areas by nature.

## 7 Dec 2026, wave 5 batch 3 (map lane): new encounter and easter-egg leads
127 spots Open GTA 6 Map added up to 0ff2177 (95 random events, 27 easter eggs, 5 side missions/strangers) appended to `rl` as dashed 60 m leads. Linked to their card (pts[6], card's chapter in pts[7] and the label): Dumpster Lawyer ×13 → `r44` (Ch 3; it had no pin, now has its spots), `r45` choke-out, `r20` old sailor, `r88` bear in a dumpster, `r128` drive-by, `r62` Kolts ambush, `r2` Caleb, `r123` Zeke and Pimple, `r94` sobriety test, `r96` nudist camp, `r12` bear attack, `r50` thieving dog, `r113` influencer photo, `e6` Jose Bermudez (Russo bunkers), `e1` UFO abduction ×2 (Ch 2). Sisters of the Sea labelled Ch 3 (story side job). Left unlinked for the content lane (no card, or the match is unsure): Taser mishap, autonomous Schafter, tyre-throwing teens, bus fire, goat and chicken walkers, hungover man ×2, bag thief, banana robbery, Gloriana's dog, mariachi vagrant, bears fighting, whales, "Hitman" Herbert, Terrible Tim, Friday the 13th machete, Platypus sister ship, mine entrance, scam call centre, Skunk Apeology flyer and the rest. Ride 'Em Chihuahua skipped (already `e92`, 39 m).

## 7 Dec 2026, wave 5 batch 2 (map lane): layer spots made exact with the Field Guide map
Emma (22:57): "all pins should be verified with exact spots wherever we can". The GTA VI Field Guide map (read in the built-in browser, 7 Dec 23:15 UTC) still has the same 696 dots as on 7 Dec 01:35, and every one-source ring was compared against them then, so this batch checked the **dashed layer spots** (about 5,900) instead. A spot went exact (radius 0) only when a non-rough Field Guide dot within 50 m is the same thing (`twosrc`) or the very place its label names (`landmark`, ACCURACY §4). Rejected: matches on a building that merely holds something else (cards next to a safe, items near a dive site), generic labels ("Safe: Downtown #4", "Pawn Stash", "Pawn City"), big areas (Mount Kalaga, Aqua Stadium, Sahara Arena), the open egg-nest conflict (`e64`), and weapons whose names differ (556 Shortcut / Clunker 556).

| Layer | Spot | How | Field Guide dot | Apart |
|---|---|---|---|---|
| `lw` | Luxury watch | twosrc | Luxury watch: Crowex Octane ‘Orca’ | 5 m |
| `wp` | Scraper VF5C | twosrc | Scrapper VF5C | 40 m |
| `sp` | SCOOP container · Pawn & Gun | landmark | Pawn & Gun - Port Gellhorn | 6 m |
| `hp` | Easter Egg: Beeping Bed (observatory) | landmark | Hoffman Observatory | 4 m |
| `hp` | Jason's Rainy Day Funds | landmark | Jason's House | 10 m |
| `hp` | Donnie's Stash | twosrc | Follow the hangar photo to Donnie’s secret stash | 7 m |
| `hp` | Secret Bunker (tank) | twosrc | President’s bunkers: second bunker hatch | 4 m |
| `hp` | Stash Bag (June Warehouse) | landmark | June Warehouse | 8 m |
| `hp` | Cocaine (Vespucci Mansion table) | landmark | Vespucci Mansion | 13 m |
| `hp` | Ecstasy (pawn shop garage) | landmark | Salton Pawn Shop | 19 m |
| `hp` | Easter Egg: Giant Grab | twosrc | Karkinos, the giant crab | 14 m |
| `sj` | Parachute (Badger R&D Tower) | landmark | Badger R&D tower | 19 m |
| `wn` | QR Code (The Thirsty Wolf) | landmark | Thirsty Wolf biker clubhouse | 13 m |
| `wn` | The Vault Poster | twosrc | Scan a nightclub poster to unlock a hidden station | 11 m |
| `sv` | Pegassi Tempesta (Gold) | twosrc | Gold Rush Tempesta | 6 m |
| `sv` | Pegassi Lustrous Toros | twosrc | Lustrous Toros | 6 m |
| `sv` | Emperor Moses' Sultan | landmark | Moses (fence) | 15 m |
| `mt` | Meteorite Fragments (Selkie Hole) | landmark | Selkie Hole | 28 m |
| `yl` | Yellow Loot Box (Jack of Hearts roof) | landmark | Jack of Hearts | 7 m |
| `yl` | Yellow Loot Box (gun store roof) | landmark | Pawn & Gun - Crosstown | 5 m |
| `yl` | Yellow Loot Box (behind Brian's lockup) | landmark | Brian’s Lockup | 9 m |
| `yl` | Yellow Loot Box (Payday Loans roof) | landmark | Payline Loans 247 | 24 m |
| `yl` | Yellow Loot Box (roof, by Dexter's apartment) | landmark | Trinity Apartments (Dexter’s kill kit) | 6 m |
| `yl` | Yellow Loot Box (Lombank roof) | landmark | Lombank - Bayside | 8 m |
| `sg` | Hamlet Pawn | landmark | Hamlet Pawn | 7 m |
| `sg` | Vice City Pawn | landmark | Vice City Pawn | 6 m |
| `cp` | The Sniper of La Perle 4 | twosrc | The Sniper of La Perle 4 | 6 m |
| `cp` | The Sniper of La Perle 3 | twosrc | The Sniper of La Perle flyer: Twa Ponya Tattoo | 4 m |
| `cp` | The Sniper of La Perle 2 | twosrc | The Sniper of La Perle 2 | 5 m |
| `cp` | The Sniper of La Perle 1 | twosrc | The Sniper of La Perle 1 | 5 m |
| `cp` | The Vault Radio 1 | twosrc | The Vault Radio | 11 m |
| `cp` | Arthur Morgan's Hat (yard sale) | twosrc | Find Arthur Morgan’s hat | 31 m |
| `mb` | Mermaid Tattoo Book | landmark | Mermaid Display | 6 m |
| `mb` | Magazine (behind Neptune Rises) | landmark | Neptune Rises | 14 m |
| `ss` | Ch 2 · Hit Kingpin Bowling | landmark | Kingpin Bowling | 7 m |
| `fs` | Locked Safe - Carter Mining Boathouse | landmark | Carter Mining Boathouse | 13 m |
| `fs` | Warehouse Safe - Brooks Boatworks | twosrc | Brooks Boatworks warehouse office safe | 39 m |
| `fs` | Locked Safe - Walker Farm | landmark | Walker Farm | 16 m |
| `fs` | Office Safe - Hog Stars Garage | landmark | Hog Stars Garage | 3 m |
| `fs` | Safe - Irons Building Supply | landmark | Irons Building Supply | 5 m |
| `fs` | Safe - Biker Hideout | twosrc | Thirsty Wolf biker clubhouse safe | 19 m |
| `fs` | Safe - June Warehouse | landmark | June Warehouse | 3 m |
| `fs` | Locked Safe - Backroom Weed Front | landmark | Backroom Weed Front | 1 m |
| `fs` | Safe - Sound4Sound Studio | landmark | Sound4Sound Studio | 12 m |
| `fs` | Armory Safe - Vespucci Mansion | landmark | Vespucci Mansion | 5 m |
| `fs` | Armory Safe 2 - Vespucci Mansion | landmark | Vespucci Mansion | 10 m |
| `fs` | Safe - Leonida Carrier Warehouse | twosrc | Leonida Carrier Warehouse back-office safe | 6 m |
| `fs` | Safe - Ocean Beach Lab | landmark | Ocean Beach Lab | 3 m |
| `fs` | Safe - Saber Shipping Facility | twosrc | Saber Shipping Facility warehouse safe | 5 m |
| `fs` | Office Safe - Chatfield Storage & Logistics | twosrc | Chatfield Storage & Logistics upstairs safe | 7 m |
| `fs` | Safe - Slator Towing Inc | landmark | Slator Towing Inc | 7 m |
| `fs` | Safe - Illegal Goods Store | landmark | Illegal Goods Store | 22 m |
| `fs` | Locked Safe - Mill Station Radar Base | landmark | Mill Station Radar Base | 10 m |
| `fs` | Safe - Manatee Motel | landmark | Manatee Motel | 7 m |
| `fs` | Office Safe - Sunrise RV Park | landmark | Sunrise RV Park | 25 m |
| `fs` | Safe - Exotic Animal Front | landmark | Exotic Animals Front | 7 m |
| `fs` | Exotic Animals Front: Hidden Stash | landmark | Exotic Animals Front | 2 m |
| `fs` | Safe - Fleeca Bank (Key Lento) | landmark | Fleeca - Key Lento | 18 m |
| `fs` | Safe - Stormy | twosrc | Stormy back-room safe | 6 m |
| `fs` | Safe (slum house) | twosrc | Slum House safe | 7 m |
| `fs` | Safe - Abandoned Research Lab | twosrc | Crab research outpost safe | 18 m |
| `fs` | Safe (Pawn & Gun - Port Gellhorn) | landmark | Pawn & Gun - Port Gellhorn | 2 m |
| `fs` | Safe (Payline Loans) | landmark | Payline Loans 247 | 14 m |
| `fs` | Safe (pawn shop back room) | landmark | La Perle Pawn Shop | 7 m |
| `fs` | Safe (Quick Buck Loan) | landmark | Quick Buck - Hamlet | 10 m |

## 7 Dec 2026, wave 5 (map lane): Open GTA 6 Map sync to 0ff2177
Diffed `locations.json` b281536 (6 Dec 17:13 UTC, 8,073 points) → 0ff2177 (7 Dec 21:59 UTC, 8,555): 486 added, 4 removed, 1 moved, 2 renamed, 56 retyped. Unlike before, the map now **corrects** points from player reports (its e52838b, 1acac79), so each sync must check removals and moves too.
- **Appended** (dashed, one map): 303 new spots in sets we already show: `yl` 85, `sv` 85, `hp` 37, `wp` 23, `cp` 20 (scuba gear, Arthur Morgan's hats, Big Bucks Cap, Final Chapter Helmet), `hu` 14, `sp` 13, `sj` 8 (parachuting), `mb` 6, `mt` 6, `lw` 2, `fs` 2, `cf` 1, `fi` 1. The cocaine-flamingo bonfire (easter egg) is not a flamingo and was left out.
- **Moved hp → cf**: 55 cocaine flamingos the map had filed as hidden packages (same spots; inventory "moved").
- **Fixed**: the Kelly County petrol-station-roof "Collectible Card" (`cd`) is a yellow loot box (`yl`); "Ed Comics Universe card: Great Uncle Sam" moved 1.5 km to the Albany Driveshaft Devanity workbench and renamed "Right Wing: America's Hero card: Great Uncle Sam (Blue)"; "Shrooms" at [-2703,7403] removed (gone from GTABase); `uv99` Pete's KZ-59 ring 150 → 40 m (the second spot was removed; the one left is our point). The removed "IAA's Friends of Freedom" landmark copy had no pin of ours.
- **Not added here**: 95 new random events, 28 easter eggs and 5 side missions (encounter leads, next batch); services (bars, cafés, bus stops) still not wanted.

## 7 Dec 2026, wave 3 (map lane): per-point chapters and treasures
**Per-point chapters** (`pts[7]`, agreed with the merge thread for the UX lane's Hide spoilers and labels): 357 layer spots in 11 layers now carry the chapter they first open in, set at the end of `data/map.js` (`LPCH`, keyed by layer and "x,y"). A spot without `pts[7]` uses its layer's `ch` (open world: Ch 1). Rules used:
- Spots linked to an item (`pts[6]`: `uw` 14, `re` 86, `mu` 5, `ss` 26, `hp` 1, `rl` 2): the item's chapter. `uw` matters most: the layer is Ch 1 but holds Ch 2–5 weapons (Pete's KZ-59 Ch 4, Brian's 1922 Ch 5).
- Names already starting "Ch N · " (`mb` 11, `ss`): that N. No prefix disagreed with its linked item.
- `rc` 128 of 131: venue races and Top Fun drones Ch 2 (`a11`–`a14`, `a16`), Hit 'n' Run street races Ch 3 (`a15`, Dre'Quan). Left at layer Ch 1: Mount Kalaga cycling trial, Waning Sands motocross and Hamlet BMX stunt runs (no source on when they open).
- `kt` 49: Del Ocio, La Noche, Ética Laxa (after Island Dreams) and Cinco Torres, Lujuriosa, Santa Sierra (after Check in with Kenton) Ch 1; Belpoint Strait and Bobcat Dive Site Ch 3, after Maritime Dispute (PowerPyx via completegta6, GTA BOOM 30 Nov–1 Dec, gta6guides.cc, neonhustles).
- `sv` 24 of 636: SCOOP container cars (Cut-off Tool) and Key Cloner / advanced-tracker cars Ch 3; story cars from their `COL` row: Vanessa's Growler `v9`, 1010 Cheetah `v10`, Halifax's Hustler `v11`, Pixel Elegy `v51`, Ghosts Exposed Parkland `v48` (Ch 3), Moses' Sultan `v7` (Ch 2), Dragon Gate Furia `v47` (Ch 4), Zombie Bobber after the power-plant portal `e8` (Ch 3), Raul's Coquette (Ch 3, the spot's own note). The rest stay Ch 1 (open world); the drivable cargo ship isn't locked.
- `cp` 11 of 23: scuba gear and the yard sale Ch 1; Raul's Sunglasses Ch 5 (on the table with `g53`, Game8 and GTABase). Rusty Anchor merch (after Cal's "Ring the Bell!"), Donnie's hat and the radio playlists: no chapter found yet.
- Not done: `sj` (no spot has a lock in its note; Leonida Man reward cars in `sv` likewise), and the dashed layers with no notes.
- `sj` checked 7 Dec (22:30 UTC, unfinished-work thread): none of its 220 spot notes names a mission, tool or lock, and `c15`/`c23` are Ch 1, so under the open-world rule (HANDOFF §1) every stunt spot stays at the layer's Ch 1; no `pts[7]` needed. Revisit only if a guide ties a jump to a mission.

**Treasures** (the 15 Open GTA 6 Map "Treasure" rows not in `kt`): 4 Del Ocio doubloon spots added to `kt` (Kenton's Island Dreams wreck: 10 gold doubloons, GTA BOOM, IGN, Lootmapped, Game Rant agree on the wreck; positions one map). The Ancient Bracelet under the BURG lab east of Little Hardin Island added (Push Square via completegta6, gtascoop, Middle East Gamer; IGN puts it at Belpoint Strait instead: noted on the spot). 4 doubloons more than 50 m from any `db` spot added to `db` (the game counts 99; we had 80). Rejected: 2 doubloons 13 and 26 m from existing `db` spots and 2 more 53 and 61 m away (probably the same coins pinned differently); the La Noche and Ética Laxa site markers (95 and 259 m off the pieces, which are already on the map).

**Second map**: `v11` went solid (`landmark`): the fan map's Hustler sits 10 m from the Field Guide's "Store n' Bolt" garage, and gta6.house says finishing Dubious Provenance unlocks that garage in northern Ambrosia. `g53` stays a ring: the Field Guide's "NE 15th Street Garage" (34 m) is the Ch 5 story garage in Stockyard, and no source says it is Raul's planning garage.

**Encounter rings from CONFLICTS** (dashed, one map): `r80` Swamp Witch, `r98` mutant crocodile, `r99` gasoline bathtub; `r39` stays a shaded area, now centred on the fan map's "Kitty Drug Bust". `r120` and `e94` stay unpinned. Details in `docs/CONFLICTS.md`.

## 6 Dec 2026 audit (map accuracy lane)
Every pin and layer point accounted for: **335 exact pins, 104 dashed pins, 42 shaded areas, 34 layers with 5,106 points.** Method: scripts over `data/map.js` and Open GTA 6 Map `locations.json` (commit b281536, 6 Dec 17:13 UTC, 8,073 points), inspecting only mismatches.

- **Exact pins (335)**: every one has a row in `pins-sources.json` (landmark 129, overlay 32, twosrc 104, still 9, fanmap 61); none has an overlay error over 80 m (`hs14` 80, `hs12` 64, `hs15` 51 are fan-map shops, solid by Emma's choice). Each was also compared with Open GTA 6 Map by name: no exact pin has a same-named spot more than 50 m away except big sites (`a19` Leaf Links 230 m, `a12` Thrillbilly Mud Club 59 m, `ks1` Slinger 58 m, all inside the venue) and `ml12` (Annabelle Hotel rooftop magazine: Open GTA 6 Map's spot is 98 m from our gtadb hotel landmark; logged in CONFLICTS). gtadb itself can't be reached from the cloud, so landmark rows were checked against the 1,540 landmarks in `GPL` where present; the rest keep their 4–5 Dec record.
- **Open GTA 6 Map changes**: no point moved or was renamed since 5 Dec; 313 points were added. 202 of them belong to sets already on the map and were appended to their layers as dashed one-map points (yl 74, sv 46, hp 24, wp 22, hu 11, mb 8, sp 6, cp 5, cf 3, sj 2, fi 1). The 76 new random events and easter eggs went to the content lane as leads, not onto the map.
- **New layers (Emma said yes, 6 Dec)**: `ev` EV chargers (124, kind vehicle) and `sf` Street food (166, new kind `food`), all dashed one-map points from Open GTA 6 Map; no gtadb place of the same name within 50 m, so none is exact yet. Bus stops left out, as Emma asked.
- **Promoted**: `ml15` (Starlet Motel magazine) is exact: 40 m from the gtadb Starlet Motel landmark that its text names.
- **Dashed pins**: the 129 below (13 checked, can't be exact, 111 one source including `e105`–`e117`, 4 conflict).
- **6 Dec, second-map batch 2 (lane 3)**: Emma's Chrome read the GTA VI Field Guide map again (687 pins, more than on 5 Dec). 13 one-source rings now have a Field Guide pin naming the same thing within 18 m and went solid (`twosrc` in `pins-sources.json`, rows removed): `g14` Kingfishers W-22, `v41` Bonanza Giant, `e102` Fatal Incursion plaque, `e65` pet cemetery, `go8` Kolts & Associates, `go10` M7, `go24` Guardia Brothers, `go35` and `v13` Vespucci Mansion, `mt6` Dino Golf, `mt8` Spaceship House, `e27` Old Goliath, `v12` La Polilla Negra safehouse. Every other ring below was checked the same day: no Field Guide pin of the same thing within 80 m (`e43` stays a 200 m ring: both maps agree on the gang spot, not the lab). `ml12` conflict settled (CONFLICTS).
- **Shaded areas (42)**: random roadside encounters and spread-out activities, kept as areas on purpose (no exact point chased): `r1` `r2` `r5` `r6` `r8` `r10` `r11` `r12` `r14` `r20` `r21` `r22` `r23` `r33` `r34` `r35` `r36` `r37` `r38` `r39` `r40` `e19` `e37` `e44` `e62` `a14` `a16` `a20` `a22` `r24` `r26` `r28` `r32` `r43` `r44` `r45` `r49` `r51` `a15` `e15` `e16` `e30`. `e19`, `e62`, `a16` also have a ring pin.
- **7 Dec, second-map batch 3 (map lane)**: the Field Guide map read again in Emma's built-in browser (696 dots, 580 point pins after dropping `rough`). All 112 one-source rings compared: `v47` Dragon Gate Furia went solid (`landmark`: the valet stand is at the Y Hotel, which the Field Guide places 28 m away and gtadb L16 67 m away). No other ring has a Field Guide pin of the same thing within 50 m. Leads, not enough to promote: `g53` Raul's 1922 is 34 m from the Field Guide's "NE 15th Street Garage" (free after Ch 5; may be Raul's heist garage, not confirmed); `v11` '32 Hustler is 10 m from its "Store n' Bolt" garage (the car is a mission reward, so the garage may only be where it's kept).
- **Layers**: exact points all carry `landmark` or `twosrc`; no dashed point claims two sources; no point is out of bounds. Same-spot pairs in `yl` come from Open GTA 6 Map's own stacked boxes (kept). `mb` (Ch 1) has per-point chapters since 7 Dec: the spots its set items name carry "Ch 2 · " (`c18` Ambrosia book swap; `c1` 11:59 and Foiled at Eager Beaver Express, The Johnsons at the Alpha store; `c2` Wizard Wang at the Starlet Motel; `c3` Cowboy's Prayer at Jacob's Tavern, Trigger Happy north of Millport, Manly Gaze at the orchard) or "Ch 3 · " (`c5` Endowed at Leaf Links, Passion B.C. and Two Pricks in the Bayside flat), so Hide spoilers drops them before their chapter. `c5`'s Lethal By Design has three candidate spots in Ocean Beach, so none is labelled. Other copies of the same titles stay Ch 1 (open world). `vp` (Ch 3) needs no per-point labels: every stop is part of the Ch 3 route, and the tower's Ch 1 finds (`g37`) have their own pin in `GMAN`. `sc` point 11 (park shed code) is an area ring from the Field Guide, not a fan-map spot.

| Layer | Name | Ch | Points | Exact | Dashed |
|---|---|---|---|---|---|
| `kl` | Kitty Litter labs | Ch 3 | 20 | 1 | 19 |
| `vp` | Vice City portal route | Ch 3 | 14 | 2 | 12 |
| `uw` | Unique weapon pickups | Ch 1 | 13 | 8 | 5 |
| `sc` | Safe and door codes | Ch 1 | 27 | 20 | 7 |
| `ws` | WAiNK sculptures | Ch 1 | 23 | 22 | 1 |
| `md` | Meditation spots | Ch 1 | 11 | 8 | 3 |
| `lw` | Luxury watches | Ch 1 | 42 | 0 | 42 |
| `kt` | Kenton's treasures | Ch 1 | 44 | 0 | 44 |
| `wp` | Free weapon pickups | Ch 1 | 200 | 29 | 171 |
| `sp` | SCOOP containers | Ch 3 | 341 | 0 | 341 |
| `hu` | Hunting spots | Ch 1 | 43 | 0 | 43 |
| `fi` | Fishing hotspots | Ch 1 | 37 | 0 | 37 |
| `rl` | Encounter and easter-egg leads (unconfirmed) | Ch 1 | 130 | 0 | 130 |
| `cf` | Cocaine Flamingos | Ch 1 | 67 | 0 | 67 |
| `db` | Gold doubloons | Ch 1 | 80 | 0 | 80 |
| `hp` | Hidden packages | Ch 1 | 294 | 0 | 294 |
| `cd` | Collectible cards | Ch 1 | 602 | 0 | 602 |
| `sj` | Stunts and jumps | Ch 1 | 220 | 0 | 220 |
| `sa` | Ahol street art | Ch 1 | 114 | 0 | 114 |
| `wn` | WAiNK curiosities and landmarks | Ch 1 | 108 | 66 | 42 |
| `ud` | Underwater finds and shipwrecks | Ch 1 | 38 | 7 | 31 |
| `ar` | Arcade machines | Ch 1 | 31 | 0 | 31 |
| `sv` | Standout vehicles | Ch 1 | 636 | 0 | 636 |
| `mt` | Meteorite fragments | Ch 1 | 319 | 0 | 319 |
| `yl` | Yellow loot boxes | Ch 1 | 786 | 0 | 786 |
| `ub` | Under the bridge | Ch 1 | 202 | 0 | 202 |
| `rc` | Races and drone races | Ch 1 | 96 | 0 | 96 |
| `sg` | Smash 'n' grabs | Ch 1 | 35 | 0 | 35 |
| `cp` | Clothing pickups and playlists | Ch 1 | 23 | 0 | 23 |
| `mb` | Magazines and books | Ch 1 | 165 | 29 | 136 |
| `bk` | Banks and payday loans | Ch 1 | 29 | 29 | 0 |
| `ss` | Side job and stranger starts | Ch 1 | 26 | 3 | 23 |
| `ev` | EV chargers | Ch 1 | 124 | 0 | 124 |
| `sf` | Street food | Ch 1 | 166 | 0 | 166 |

## Dashed pins

| Pin | Item | Chapter | Ring | Status | What was checked |
|---|---|---|---|---|---|
| `e10` | Monument code room (Evergreen Cabin) | Ch 3 | 80 m | Checked, can't be exact | No second source names the room's building (Evergreen Cabin is not on gtadb). |
| `e9` | Mushroom trip (the backrooms) | Ch 2 | 80 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `e1` | UFO abduction | Ch 2 | 300 m | Conflict | Sources disagree: Open GTA 6 Map's matching event is ~1 km south-east (CONFLICTS). |
| `e19` | Cool Dog (jet ski dog) | Ch 1 | 250 m | Checked, can't be exact | Roams: no fixed spot. Also drawn as a shaded area (GRAND). |
| `e62` | Messages in bottles | Ch 1 | 350 m | Checked, can't be exact | Bottles are spread along the coast: no single spot. Also drawn as a shaded area (GRAND). |
| `e39` | La Llorona | Ch 2 | 120 m | Checked, can't be exact | Checked: on the road just north of gtadb L4780 Killtelligence Provisions, as the guides say; it's a stretch of road, so it stays a ring. |
| `e20` | BURG underwater labs | Ch 1 | 150 m | Conflict | Sources disagree: Open GTA 6 Map's only underwater lab is far south-west (CONFLICTS). |
| `r13` | Night drug plane | Ch 2 | 150 m | Conflict | Sources disagree: Open GTA 6 Map's night plane is west of Port Gellhorn (CONFLICTS). |
| `a16` | Top Fun drone time trials | Ch 2 | 250 m | Checked, can't be exact | Many drone courses (Open GTA 6 Map lists 42): pin marks the Top Fun base. Also drawn as a shaded area (GRAND). |
| `r17` | M7 recruit beating | Ch 1 | 60 m | Checked, can't be exact | Random roadside event (Open GTA 6 Map shows it at three places around Hamlet). |
| `r16` | Screams at the storage building | Ch 1 | 80 m | Checked, can't be exact | Encounter by the M7 storage building; no second source gives the exact building. |
| `e75` | Flag aviators in a sea hut | Ch 1 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `g2` | Island Poacher FF-50 rifle | Ch 2 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `e82` | Abandoned laundromat wall safe | Ch 2 | 60 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `v49` | Spiderweb Coquette (Key Lento party house) | Ch 1 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `e25` | Karen of Lake Bonner | Ch 1 | 300 m | Checked, can't be exact | Roaming encounter around Lake Bonner; no fixed spot in any source. |
| `v6` | Drift Elegy | Ch 2 | 30 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `v8` | Cuban Hermes | Ch 3 | 250 m | Conflict | Sources disagree: Open GTA 6 Map's container is 830 m west (CONFLICTS). |
| `v16` | Class Act Comet | Ch 1 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `v10` | 1010 Cheetah | Ch 3 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `g47` | Convict Kalinga .50 (prison escape tunnel) | Ch 2 | 40 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `mt16` | Tattoo magazine: Graffiti Point | Ch 2 | 900 m | Checked, can't be exact | No source gives a spot inside the Graffiti Point area yet. |
| `mt17` | Tattoo magazine: Even Death Can't Part Us & One Life, One Love | Ch 2 | 30 m | One source | Moved 5 Dec to the Open GTA 6 Map spot that matches our guide text; one source, so a ring until a landmark or still confirms it. |
| `ml11` | Lucia's magazine: Orange-Purple Neon Cat Eye | Ch 3 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj9` | Jason's magazine: Lumberjack | Ch 1 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj6` | Jason's magazine: Rainbow Leopard Buzz Cut | Ch 1 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `ml7` | Lucia's magazine: Rose High Twin Buns | Ch 3 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj13` | Jason's magazine: Platinum Undercut Mullet | Ch 2 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj7` | Jason's magazine: Hipster Mustache | Ch 1 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj5` | Jason's magazine: Green & Red Shards Buzz Cut | Ch 1 | 30 m | One source | Spot from Open GTA 6 Map's magazine layer (other thread, 5 Dec); that layer matched our sourced magazine pins within 10-24 m. |
| `mj1` | Jason's magazine: Square Goatee | Ch 1 | 100 m | One source | Placed 5 Dec by another thread from a Reddit list of magazine spots (r/GTA6) and a named place in Open GTA 6 Map; one source for the exact spot. |
| `mj2` | Jason's magazine: Red Braided Cornrows Top Knot | Ch 1 | 100 m | One source | Placed 5 Dec by another thread from a Reddit list of magazine spots (r/GTA6) and a named place in Open GTA 6 Map; one source for the exact spot. |
| `mj3` | Jason's magazine: Cowboy Horseshoe Mustache | Ch 1 | 80 m | One source | From a Reddit spot list; 61 m from the exact Mutton Chops magazine (mj4, Plaza Island Motel) and no Open GTA 6 Map spot of this name. Rechecked 6 Dec. |
| `mj10` | Jason's magazine: Rose Buzz Cut | Ch 1 | 30 m | One source | Placed 5 Dec by another thread from a Reddit list of magazine spots (r/GTA6) and a named place in Open GTA 6 Map; one source for the exact spot. |
| `ml2` | Lucia's magazine: Sunset Blush | Ch 1 | 100 m | One source | Placed 5 Dec by another thread from a Reddit list of magazine spots (r/GTA6) and a named place in Open GTA 6 Map; one source for the exact spot. |
| `ml13` | Lucia's magazine: Diamond Adorned Pink Cat Eye | Ch 3 | 100 m | One source | Placed 5 Dec by another thread from a Reddit list of magazine spots (r/GTA6) and a named place in Open GTA 6 Map; one source for the exact spot. |
| `e68` | The man who stares back | Ch 1 | 200 m | Checked, can't be exact | "The man who stares back" has no named spot in any source; the ring covers the Key Lento street our text describes. Rechecked 6 Dec. |
| `v35` | Bravado Copperheads Gauntlet (snake wrap) | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Bravado Copperheads Gauntlet" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `v39` | Emancipator Stallion (code from the tunnel card) | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Classique Emancipator Stallion" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `v40` | Karin Busted Cheater Rebel | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Karin Busted Cheater Rebel" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `mt4` | Tattoo magazine: Home Street Home | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: Home Street Home" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `mt5` | Tattoo magazine: The Bridge to Enlightenment | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: The Bridge to Enlightenment" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e41` | Iguana target practice | Ch 2 | 200 m | One source | Sits on the Open GTA 6 Map spot "Iguana Target Practice" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e95` | We Came Together | Ch 2 | 60 m | One source | Placed from our guide text; Open GTA 6 Map has no spot of that name nearby (nearest point "Game Horde", 0 m). Rechecked 6 Dec. |
| `mt9` | Tattoo magazine: Backyard Wrestler Belt & Luchadora | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: Backyard Wrestling Belt & Luchadora" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e22` | Backyard wrestling | Ch 1 | 150 m | One source | Sits on the Open GTA 6 Map spot "Backyard Wrestling card: Chico Bonez" (7 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `ml5` | Lucia's magazine: Black Ear Web Buzz Cut | Ch 1 | 300 m | Checked, can't be exact | Area pin (300 m): our text names a place, not a spot. Nearest Open GTA 6 Map point is "Palmetto Ave - B" 7 m away. Rechecked 6 Dec. |
| `e88` | Gary the Gator | Ch 1 | 100 m | One source | Sits on the Open GTA 6 Map spot "Yard Sale (Gary the alligator)" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r55` | Alan's missing wife | Ch 1 | 120 m | One source | Sits on the Open GTA 6 Map spot "Missing Wife" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e100` | Birds Aren't Real shack | Ch 2 | 150 m | Checked, can't be exact | Area pin (150 m): our text names a place, not a spot. Nearest Open GTA 6 Map point is "Riquezas Keys Radome" 1 m away. Rechecked 6 Dec. |
| `e35` | Meteorite | Ch 2 | 150 m | One source | Sits on the Open GTA 6 Map spot "Meteorite Fragment" (1 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `g15` | Monty's 1922 | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Monty's 1922" (0 m), a Rialto Islands back yard; no Field Guide pin of it (6 Dec). Added 6 Dec. |
| `e57` | Fighter jet | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Fighter Jets" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `e85` | Mount Hailes Country Club safe | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Mount Hailes Country Club" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `e101` | Jurassic Park tour car | Ch 2 | 40 m | One source | Sits on the Open GTA 6 Map spot "Jurassic Park Explorer" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `e118` | Mandy's suspicious house | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Übermacht Apoc (Mandy's house)" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r116` | Bert spies on his neighbours | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Bert Spies on His Neighbors" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r8` | Crooked cops | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Crooked Cops" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r34` | Wounded dealer | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Wounded Drug Dealer" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r37` | Man tied up in a barn | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Man Tied Up in a Barn" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r38` | Dealers in a hotel room | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "High Dealers in a Hotel Room" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r49` | Cop tied to a chair | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Cop Tied to a Chair" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r50` | The thieving dog | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Thieving Dog" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r72` | Shark and the cocaine boat | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Cocaine Yacht Shark Attack" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r74` | Gang trade at night | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Gang Trade" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r77` | ATV rally bet | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "ATV Rally" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r79` | The sausage photoshoot | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Sausage Photoshoot" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r81` | The Hammer Lady | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Hammer Lady (Crazy Old Lady)" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r86` | The former AI CEO | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Former CEO" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r88` | Bear in a dumpster | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Bear in a Dumpster" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r90` | Kolts pee on your car | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Kolts Pissing on Your Car" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r91` | Naked man fleeing the police | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Naked Man Fleeing the Police" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r95` | Naked yoga on the sandbar | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Naked Yoga" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r100` | Overpass vandals | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Overpass Vandals (computers)" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r104` | Lotion girl and the seagulls | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Lotion Girl" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r107` | Plane drug deal | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Plane Drug Deal" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r108` | Naked photoshoot by the pier | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Naked Photoshoot" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r109` | Road-rage cyclist | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Road Raging Cyclist" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r110` | Woman asking for a cigarette | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Woman Asking for a Cigarette" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r111` | Lost MC meet the M7 | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Lost MC and M7 Exchange" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r112` | Two women want your car | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Carjacking by Two Women" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r114` | Mud pit brawl | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Mud Pit Brawl" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r115` | Getaway passenger and her dog | Ch 2 | 60 m | One source | Sits on the Open GTA 6 Map spot "Getaway Passenger" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r118` | Naked man fights a cop | Ch 1 | 60 m | One source | Sits on the Open GTA 6 Map spot "Naked Man Fights a Cop" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r121` | '90s Elegy street racer | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "'90s Elegy Street Racer" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r122` | Store burglary at night | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Store Burglary" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r124` | The man who likes being slapped | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Man Who Likes Being Slapped" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r125` | Car theft lesson | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Car Theft Lesson" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `r24` | No Paws Clause (fox costume) | Ch 3 | 60 m | One source | Sits on the Open GTA 6 Map spot "Man in a Fox Costume" (0 m), which fits our where-text; no Field Guide pin of it within 60 m (6 Dec). Added 6 Dec. |
| `mt12` | Tattoo magazine: Fairyland Forest Gnome | Ch 2 | 150 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: Fairyland Forest Gnome" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `mt13` | Tattoo magazine: Zombie Deer | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: Zombie Deer" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `mt15` | Tattoo magazine: Wandering Cowboy & Wandering Cowgirl | Ch 2 | 80 m | One source | Sits on the Open GTA 6 Map spot "Tattoo Magazine: Wandering Cowboy & Cowgirl" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `g58` | Furverts' hideout armoury (after No Paws Clause) | Ch 3 | 60 m | One source | Placed from our guide text; Open GTA 6 Map has no spot of that name nearby (nearest point "Furry DW-9", 0 m). Rechecked 6 Dec. |
| `g52` | Copperheads W-14 | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Copperheads W-14" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `g53` | Raul's 1922 | Ch 5 | 40 m | One source | Sits on the Open GTA 6 Map spot "Raul's 1922" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. Field Guide "NE 15th Street Garage" 34 m is the Ch 5 story garage, not shown to be Raul's (7 Dec). |
| `r80` | The Swamp Witch | Ch 1 | 100 m | One map | Fan map "Witch of the Swamp", 450 m east of Cottonmouth Lake; four guides put her on the road north along the lake's east side (7 Dec). |
| `r98` | Mutant crocodile | Ch 1 | 120 m | One map | Fan map spots 350 m south-east of Cottonmouth Lake ("extra appendage"); Dexerto says south-east of the swamp (7 Dec). |
| `r99` | Gasoline bathtub | Ch 1 | 60 m | One map | Fan map "Gas Redneck", Key Lento; Dexerto and a YouTube guide say 247 Gas, Key Lento. Also happens at other gas stations (7 Dec). |
| `v24` | Maibatsu '97 Penumbra FF | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Maibatsu Penumbra FF (Paul Walker tribute)" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `ml9` | Lucia's magazine: Tiger Eyes | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Pout: Tiger Eyes Makeup" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e29` | Abducted camper van | Ch 2 | 40 m | One source | Placed from our guide text; Open GTA 6 Map has no spot of that name nearby (nearest point "UFO Van Abduction", 0 m). Rechecked 6 Dec. |
| `e50` | Bigfoot sighting | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Skunk Ape Sighting" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e55` | San Andreas photo house | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Easter Egg: GTA San Andreas Definitive Edition House" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e60` | The HOA killer of Waning Sands | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Serial Killer Victim 1 (Waning Sands)" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e84` | The python and the phone | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Easter Egg: Fisherwoman Swallowed by a Python" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e96` | Dexter's kill room | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Dexter's Garage" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r42` | Crashed Sahara truck | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Sahara Truck Crash" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r58` | Grandma on a mobility scooter | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Mobility Scooter Robber" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r62` | Kolts highway ambush | Ch 2 | 40 m | One source | Sits on the Open GTA 6 Map spot "Kolt & Associates Highway Ambush" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r65` | Paranoid prepper's bunker | Ch 2 | 40 m | One source | Sits on the Open GTA 6 Map spot "Paranoid Prepper's Bunker" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `r67` | Influencer on the overpass | Ch 3 | 40 m | One source | Sits on the Open GTA 6 Map spot "Influencer Falls from Overpass" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `g54` | DWNPLY's K17 | Ch 4 | 40 m | One source | Sits on the Open GTA 6 Map spot "DWNPLY's K17" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `g23` | Francisco's LMG | Ch 4 | 40 m | One source | Sits on the Open GTA 6 Map spot "Francisco's LMG 6" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `v15` | Anarchist Dominator | Ch 1 | 40 m | One source | Sits on the Open GTA 6 Map spot "Vapid Anarchist Dominator" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `v1` | '82 Canis Crawler | Ch 2 | 40 m | One source | Sits on the Open GTA 6 Map spot "Canis '82 Crawler (Moses' request)" (0 m). No gtadb landmark of that name within 50 m; the GTA VI Field Guide map (the usual second map) can't be read from the cloud. Rechecked 6 Dec. |
| `e105` | Arugula, Shirley's dog | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-156, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e106` | "The monster is real" banner | Ch 1 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-157, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e107` | Body tied to a plank | Ch 1 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-158, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e108` | Rottweiler house | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-159, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e109` | Mannequin Town | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-160, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e110` | Peewees letters puzzle | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-171, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e111` | Kalaga dam controls | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-164, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e112` | The flat earther's hat | Ch 3 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-166, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e113` | Trailer-roof mini golf | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-167, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e114` | Photo of Ulfsstaðr | Ch 2 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-173, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e115` | "I knew you would do this" note | Ch 1 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-175, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |
| `e116` | Influencer garage gyms | Ch 3 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-177, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. Second gym (Millport) is easter-egg-154, not pinned. |
| `e117` | Caged puma | Ch 3 | 40 m | One source | New 6 Dec: Open GTA 6 Map easter-egg-180, same name and description; no gtadb landmark of that name, no second map reachable from the cloud. |

## 8 Dec 2026 (data lane): today's new layer spots against the Field Guide dots (docs/fieldguide-dots.json, 580 non-rough)
Checked the 66 spots added today (`sv`, `hp`, `rl`, `mb`, `ss`, `cp`, new `sr` and `pl`). Made exact in place (radius 0), by `landmark` (the Field Guide dot is the place the label or card text names): `rl` Wishing Well (Lovers Lookout, 21 m), `pl` Pool Jacob's Tavern (22 m), `pl` Pool Delights (8 m), `pl` Pool Pegassi Residences (28 m), `ss` Missing Persons poster (Starlet Motel landmark, 17 m). Not promoted (a dot of a different thing nearby): Grotti Itali RSX and Bison 900 (31/37 m, safe and mission dots), Camp with Dead Bodies (5 m from Belpoint Lighthouse), Ride 'Em Chihuahua (39 m, Arthur Morgan chihuahua egg: possibly the same, left dashed because the spot is "approximate"), Cashier Asks to Hold Your Gun (16 m from a Pay 'n' Spray dot), Scuba Gear (46 m, Kenton), the other pool tables. No spot moved. The 131 dashed rings and the earlier layers were compared against the same 696 dots on 7 Dec, so they are unchanged.

## 8 Dec 2026 (data lane): dashed pins against the saved Field Guide dots
Compared every dashed pin and layer spot with `docs/fieldguide-dots.json` (580 non-rough dots, 50 m, name overlap). Now exact: rings `e43` (Mill Station Radar Base drug: Open GTA 6 Map 3 m and Field Guide 2 m agree) and `e12` (Orchard barn garage: the Field Guide's "garage keypad" dot is the barn garage, 8 m from the old ring centre; moved to the keypad spot, rows removed above, `pins-sources.json`). Layer spots exact in place: `sc` Red Apple orchard garage, Biker Hideout safe, IAA black site hatch and Sundown hangar safe (same safe on both maps, 0 m, `twosrc`); `kt` Urca de Santa Sierra, Urca de Cinco Torres and Nuestra Señora Lujuriosa treasures (wreck dots 5–9 m, `landmark`); `cf` lighthouse flamingo (10 m from the Belpoint Lighthouse dot); `wp` Girardi ES9 in the Key Lento Pay 'n' Spray office (3 m from that dot). Looked at and left dashed: stadium, garage and area dots whose name only shares a place with a bigger spot (Aqua Stadium stashes, Atlantic Court garage, Decor District flamingo, Mount Kalaga), `e100` radome (area text), `g53`, `v49`, `r17`, `e68`.

## 12 Dec 2026, map review (lane 2): name checks of `GPL` against Open GTA 6 Map
177 of our places share a name with an Open GTA 6 Map point. 44 are over 50 m apart; chain stores (Xero, Arrow, Shorefront, Cluckin' Bell, Liquor Store) match the wrong branch by name, so they prove nothing. Leads to look at with a still or a second map (nothing changed; `GPL` comes from gtadb landmarks): Vice Beach Marina (ours 1,357,-112; OGM 960,1734: probably different marinas), Spaceship House (3.7 km), Thicc Herbie (600 m), Courtland Park Tennis Complex (360 m), Paradise Garage (310 m; OGM -4042,-2730), Thrillbilly Mud Club (300 m), Mile Zero Air Station (260 m).

## 12 Dec 2026: guess-placed items
Sources tried so far for the 90 items in `docs/PIN-GUESSES.md`: Open GTA 6 Map (full 8,797 points, by name), gtadb landmarks (GPL), GTA6Help (shares OGM points), Field Guide dots (8 Dec file), GTA 6 Wiki text. Names that match several OGM points (random events repeated around the map, e.g. Beefslap, Bud, Zeke Pimple, Drunk man) were NOT pinned: which instance is meant is unknown. Next: PC reads of MapGenie, gtaboss and gta6bible map pages. The 61 `fanmap` exact pins are single-source (one OGM point, conversion verified on landmarks); keep an eye out for a second map.

## 12 Dec 2026 (lane 2, pc-batch10): 57 of the 90 guessed items pinned
MapGenie points (`docs/sweep/pc10/mapgenie.json`) fitted to our game coordinates with an affine fit on 31 named matches (median 2 m, max 17 m). **Exact (11, twosrc or landmark, rows in `docs/pins-sources.json`):** e99, mj8, mt10, c5, c17, c19, c21, g42, a26, c23, s3. **Dashed rings (46), one Open GTA 6 Map point named for that event or place, chosen where the card's area agrees:** e7 e13 e38 e40 e66 e73 e74 e90 e94, r3 r4 r7 r9 r41 r46 r53 r56 r63 r68 r73 r75 r76 r78 r84 r85 r89 r93 r94 r96 r97 r101 r102 r105 r119 r123 r126 r127 r132 r134, v22 v33 v34 v37, m7, c20 (OGM and MapGenie 52 m apart), c22 (79 m apart). Where an event has several OGM points, the one inside the card's named area was used (r3, r9, r89, r93, r119, r123 have other spots too).
**Still guessed (33, `docs/PIN-GUESSES.md`):** no point found in OGM (8,797), MapGenie (490) or our layers: e11 e49 e53 e56 e58 e63 e71 e83 e93 e98, r29 r30 r47 r48 r52 r54 r57 r59 r60 r61 r66 r82 r83 r103 r128 r130 r131 r135, v36 v38 s12 g57. r54 and r135 are truly random (anywhere). GTABase's random-event list gives names only.

## 12 Dec 2026 (lane 2, map-readings-pc2): 5 of the 26 guesses became rings
MapGenie points from `docs/sweep/map-readings-pc2.md`, run through an affine fit on 14 name matches against gtadb landmarks (median 6 m, max 13 m; weaker than the 31-match fit, so rings only). e93 Max Manhours banner house, Belpoint (70 m), r52 Yasmani's shop (40 m), r48 same shop area (250 m), e71 NE 17th St bus stop (120 m), e56 Cicada Ave stops B/C/D centre (90 m). All one source, dashed. Guesses left: 21 (`docs/PIN-GUESSES.md`).

## 27 Dec 2026, second-map batch (data lane)
Emma (27 Dec): "Improve map pin accuracy and include more where necessary". The Field Guide map now has 704 dots (696 on 7 Dec). Every dashed layer spot was compared again: a spot went exact only when a non-rough dot within 50 m names the same thing (`twosrc`). Rejected as before: buildings holding something else, towns and parks, the CPD Moreland 850 (two of our rows), Catalan Blvd Garden (our two rows 180 m apart), Vault radio posters, dive-wreck treasures, random encounters.

| Layer | Spot | Field Guide dot | Apart (m) |
|-|-|-|-|
| uw | Double Cross Vatra (Heavy SMG) | weapon-double-cross-vatra | 4 |
| rl | Easter Egg: SOS Phone Video | find-sos-send-beer-island-found-footage-phone | 5 |
| hu | Festive Poodle | animal-festive-poodle | 18 |
| rl | Vice City Portal: Final Step | find-vice-city-2002-portal-tommy-vercetti-shirt | 19 |
| uw | Mahi Nipper .38 | weapon-mahi-nipper-38 | 4 |
| uw | San4San Gorse 425 | weapon-san4san-gorse-425 | 6 |
| uw | Ride Free H&L .38 | weapon-ride-free-handl-38 | 8 |
| uw | Star Spangled 556 | weapon-star-spangled-556 | 8 |
| uw | Sand Storm ES9 | weapon-sand-storm-es9 | 9 |
| uw | Marabunta Grande Type 9 | weapon-marabunta-grande-type-9 | 10 |
| uw | Nite Raptor K17 | weapon-nite-raptor-k17 | 17 |
| uw | Honky Tonk Mustang .357 | weapon-honky-tonk-mustang-357 | 18 |
| uw | The Silver 1922 | weapon-the-silver-1922 | 18 |
| uw | Basher Gorse 425 | weapon-basher-gorse-425 | 34 |
| uw | La Polilla Negra VF-G1 | weapon-la-polilla-negra-vf-g1 | 37 |
| uw | Hostile Super400 | weapon-hostile-super400 | 38 |
| uw | Chronic Vatra | weapon-chronic-vatra | 39 |
| uw | GRX 556 | weapon-grx-556 | 40 |
| uw | Guardia Brothers FRA | weapon-guardia-brothers-fra | 40 |
| uw | Final Chapter KVGA-12 | weapon-final-chapter-kvga-12 | 42 |
| uw | Clunker 556 | weapon-clunker-556 | 42 |

New rings from one Open GTA 6 Map point each (were town guesses): e49 Undead Nightmare paintings (garage art studio), e98 Wilson grave (card on the grave with the ball), e149 The Vault, r30 purple drink storage units, r83 lookalike couple (Hamlet), r136 Cool Dog (Gambit Bay waters), r137 iguana contest (east of Port Gellhorn), r139 Three Sheets parrot. Added 5 missing fire stations and Podium Sports Waning Sands as dashed spots (27 Dec batch 5: the Podium Sports spot was dropped again, it duplicated the exact shop pin ks79).

## 27 Dec 2026, batch 4: rings for guessed spots
| id | ring | why |
|---|---|---|
| e11 Manifest Canyon cell tower | -5316,5466 r400 | Field Guide "rough" dot for the cell tower; one map, approximate |
| e142 Saw trap on Hyde Island | -2550,8459 r350 | Open GTA 6 Map "Hyde Island Kidnap Challenge" (same event: sleep dart, hunted) and the Field Guide's rough Hyde Island dot |
| e152 Niko Bellic's car | -1424,2993 r200 | Next to Andy's Belville house (Open GTA 6 Map cash box in Andy's bedroom); the car itself is still one source |
| r47 Patrol car to a Kitty Litter lab | -860,1050 r350 | Covers Crosstown, where the patrol car waits, and the Rockridge lockup lab north of Rockridge Hospital (Open GTA 6 Map) |
| s12 Andy's jacket | -2355,-5533 r350 | Home Sweet Home escape round Jason's Key Lento house (Open GTA 6 Map), where you reach Andy's car |
Still guesses with no source for a spot: r59, r60, r61, r82, r103, r131, r138, v36. r54, r66 and r135 happen anywhere at random, so they stay areas.

## 28 Dec 2026: four more guesses get a ring (Open GTA 6 Map, one map each)
| id | ring | why |
|---|---|---|
| r82 Wendy and Ronny | -5050,4298 r200 | "Farm Wife Asking for Help": woman in a robe asks you to help her husband |
| r103 Carjacker with a stash bag | -2865,-3599 r150 | "Carjacking (woman with a bag)", masked, marked bills, by Hamlet; the same event is also pinned at -6150,4408 and -6433,4352 in Port Gellhorn |
| r131 Street ambush | -1081,736 r100 | "San4San Ambush (Store)": three members and a dog, as our card says (Rockridge, not Tequesta) |
| r138 Beach grappler | 1541,886 r100 | "Choke-Out Challenge": male wrestler, $1,000 |
Still guesses: r54, r66, r135 (random anywhere), r59, r60, r61, v36 (no source point).

## 28 Dec 2026: activity cards get map buttons
a27 exact (gtadb landmark and Open GTA 6 Map, 28 m). Rings, one map each (Open GTA 6 Map): a28 Dino Golf r60, a33 Kingpin Bowling r40. a4, a7, a10, a23-a25, a29-a32 now open their existing map layer. a1-a3 and a21 are done anywhere or at many places.

## Leaked place photos to remove (found 29 Dec 2026)
Done 29 Dec 2026: all 1,539 `pp/` place photos looked at, 94 removed from `pp/` and `PPI` because they show leaked footage (a leaker's mascot or text, developer text, or the same shot as one of those). Don't add them back: L37, L127, L193, L218, L257, L258, L305, L306, L355, L361, L363, L364, L365, L368, L370, L392, L416, L528, L682, L684, L709, L1043, L1095, L1114, L1159, L1258, L1303, L1319, L1320, L1382, L1418, L1458, L1535, L1566, L1597, L1600, L1612, L1647, L1655, L1659, L1662, L1663, L1665, L1666, L1668, L1726, L1731, L1733, L1734, L1739, L1750, L1752, L1753, L1754, L1755, L1756, L1758, L1759, L1773, L2007, L2008, L2026, L2100, L2264, L2300, L2351, L2353, L2363, L2428, L2429, L2430, L2431, L2433, L2434, L2436, L2439, L2445, L2495, L2525, L2562, L2573, L2604, L2607, L2824, L2921, L3088, L3093, L3095, L3118, L3134, L3217, L3314, L3349, L3400. Still to judge: unmarked dark or blurred photos with nearby numbers (about L1570 to L1760, L2417 to L2450, L3078 to L3410) may come from the same videos; nothing on them proves it.

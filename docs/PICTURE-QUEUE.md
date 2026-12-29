# Picture queue (ranked)

**Start with [`PC-PHOTO-LIST.md`](PC-PHOTO-LIST.md)** (29 Dec 2026): the one list of every photo still needed, in order, with ids and sources. It is made by `node tools/pc_photos.js <pics repo>`. What follows is older notes and video leads.

## First: one photo per WAiNK scan (29 Dec 2026)
Emma: "I need photos for all things like this so I know where to find". Every scan pin now takes pictures: use the item id **`ly:<layer>:<x>,<y>`** in `Demma-GTA-pics/pics.json` (private pictures show first) or in `LYPT` in `data/map.js` (public, CC BY stills only).
Source: GTA BOOM has a map and a screenshot for all 108, in route order, on four pages (private site only): `gtaboom.com/gta-6-waink-locations-` + `mariana-county-fde6` (stops 1-26), `vice-dale-county-dfd4` (27-64), `kelly-leonard-counties-fd76` (65-87), `lummox-county-f434` (88-108). PC with plain curl; the cloud is blocked. Match by scan name. **Large Lure (stop 41) first.** Then replace the weak ones (Pelican Valley tower, sand vehicles, Wonder Whale, Fleeca Field).
**Cards and flamingos too (private site only):** Long Road to 100 has a drawing per spot at `longroadto100.com/doodles/<name>.svg` (e.g. `flamingo_002.svg`, `card_wrestling_katie_k_standard.svg`; the page lists each name). Cloud blocked. Check the site's robots and terms first. Ids `ly:cd:x,y`, `ly:cf:x,y`.
No picture of its own yet: `ly:ws:-2653,7542` Junkyard T-Rex; `ly:ws:-4845,7062` Chariot to Valhalla; `ly:ws:-944,6851` Mother Rushwood; `ly:ws:-4838,4352` Thrillbilly Mascot; `ly:ws:-5926,3590` Monument of Leonida; `ly:ws:1293,2749` Neptune Rises; `ly:ws:-106,2022` Gimme All Your Oil; `ly:ws:1990,1562` Princess Robot Bubblegum Statue; `ly:ws:-253,1462` Catalan Blvd Garden; `ly:ws:1840,1446` Vice Museum of Art Sculpture; `ly:ws:-4141,1162` Buckskin Swamp Totem; `ly:ws:803,931` Blanco Memorial; `ly:ws:-90,688` Flam Gummies; `ly:ws:-6634,394` The Grand Turkey of Capri; `ly:ws:1574,-320` Large Lure; `ly:ws:-374,-387` Leonida Snow; `ly:ws:-749,-870` Pixel Fountain; `ly:ws:-1158,-1920` Colossus; `ly:ws:-1459,-4691` Triangler Sculpture; `ly:ws:-2701,-4723` Grassrivers Visitor Center Statue; `ly:wn:-5274,8138` Wreck of the Meerwunder; `ly:wn:-5411,7888` C0-B8 Fairing; `ly:wn:-4224,7814` C0-B8 Engine; `ly:wn:-5930,7658` C0-B8 Debris; `ly:wn:-1296,6928` Intriguing Substance; `ly:wn:-5613,6624` Pet Cemetery; `ly:wn:-5443,6589` Fairy Lane; `ly:wn:-4995,5965` Lovers Lookout; `ly:wn:-4512,3830` Dino Golf; `ly:wn:-4528,2691` Selkie Hole; `ly:wn:-1104,2634` Belville Topiary; `ly:wn:-4112,1878` Camp Moonflower; `ly:wn:-9120,1795` Hovercraft Crash; `ly:wn:-6646,45` Halloween House; `ly:wn:1869,-1354` Big Entrance; `ly:wn:192,-1642` Mermaid Display; `ly:wn:-4902,-2883` Unidentified Animal Pen (UAP); `ly:wn:-4816,-4246` NoFlusher Homestead; `ly:wn:-4544,-4608` Wetman Bay Carcass; `ly:wn:-4128,-4848` Dead Sharks; `ly:wn:-3392,-5187` Vibrant Pond; `ly:wn:-3866,-5526` Desert Island Piano; `ly:wn:-6618,-5805` Goose Key Carcass; `ly:wn:-2774,-6147` Christmas House; `ly:wn:-5894,-6173` Beach Party Site; `ly:wn:-5965,-6246` Fingerpost; `ly:wn:-2918,-6304` Plunge Masters Deep Sea Chalet; `ly:wn:-4470,-7440` Abismo Key Carcass; `ly:wn:-4074,7392` Lawton Co. Paper Mill; `ly:wn:-2480,7053` Tallaloko Amphitheater; `ly:wn:-4102,6426` Kalaga Lookout; `ly:wn:-4256,6346` Grayson Cairns; `ly:wn:-5046,3386` Howe Dairy Farm's Big Udder; `ly:wn:-7517,3242` Wild Hog Point Radar Base; `ly:wn:-6531,3235` Gellhorn Fun Fair; `ly:wn:-3910,2966` Tucker's Citrus Farms Water Tower; `ly:wn:-4182,2630` Sky Ride; `ly:wn:-355,-77` IAA's Friends of Freedom; `ly:wn:-7981,-499` Belpoint Lighthouse; `ly:wn:-256,-1917` Courtland Park Stadium; `ly:wn:-6547,-2400` Bobcat Key Experimental Home; `ly:wn:-8086,-6806` Riquezas Keys Radome; `ly:wn:1670,2279` No Flusher tag: The Wash Haus; `ly:wn:2020,1850` No Flusher tag: High Tide Hotel; `ly:wn:1300,2615` No Flusher tag: Mariposa Avenue; `ly:wn:1600,1220` No Flusher tag: Tootsie Katz.

Written 5 Dec 2026, 16:30–17:00 UTC, by the cloud research thread. Read this before planning a stills batch. **Emma will not take screenshots** (5 Dec: "I will not take screenshots. Remember this"), so every picture comes from us: official media, CC BY video stills, or the approved CC map/wiki sources.

How to use it:
- **Section A needs no new licence check**: the videos are already in `tools/video-stills/stills.json` (CC BY checked). Capture the stretch, pick the frame, register it. Cheapest first.
- **Section B is new videos**. The cloud can't open YouTube's licence line, so the **PC thread must confirm "Creative Commons Attribution" on the watch page** before capturing (one batched check, HANDOFF §0 "Saving usage" step 2). If a video is Standard YouTube Licence, it's a **lead only**: use its facts in our own words, never its frames.
- Timestamps come from each video's own description chapters (read 5 Dec through Keenable). DPJ's are sometimes ~2 min off; storyboard-check first.
- One frame can serve two items: give the second its own `stills.json` entry with the same `video` and `t` (e.g. `uv113` and `g5`).
- Every caption should say what to notice ("Map: the trailer north of …", "Buy menu: Spangled Vatra, $…").
- Chapter gating: everything here is Ch 0–2 unless marked; Emma is in Ch 2.

## Wave 5 (7 Dec 2026, pictures lane): what's missing and where pictures can come from

**Gaps** (`node tools/coverage.js`, 7 Dec): finds/secrets/encounters 313 of 469 with no picture; cars 223 of 279; guns and melee 38 of 75; shops 83 of 170 (67 of them clothes shops); salon looks 379 of 414 show the drawing.

**Sources checked 7 Dec:**
- Rockstar official media: all 138 screenshots, all 51 Ultimate Edition screenshots and all 12 Vintage Vice City pack shots are already in the app. Only new official images: 5 GTA+ benefit pictures (rockstargames.com/VI/gta-plus); low value for finding things, skip unless Emma has GTA+. Press review screenshots (38, Nov 18) come via outlets, not Rockstar's site: leave out.
- Wikimedia Commons: only real-world adverts (Toronto, NYC); no in-game pictures with a free licence. GTA 6 Wiki and gtadb stay as before (cloud blocked; PC only).
- **CC BY YouTube is the growing source.** 36 new videos, licence line "Creative Commons Attribution licence (reuse allowed)" confirmed on each watch page on 7 Dec in Emma's built-in browser:
  - Cars and bikes (DPJ's own uploads, so no watermark issue): `Db3-YooZiaw` gold cars, `IunBm6IVAwM` barn finds, `6QqUv4JbdCI` and `-cajMhNDs3c` bulletproof cars, `dQtKQgQdOa0` five Elegys, `5DseNL71Wro` Eclipse, `pHMbyvzsJQs` Kamacho, `iac8rS1vMco` ten bikes. LunarGaming `m2YfB5YNpDI` Mammatus, `EiSOpX3On5U` Devil's Rope Gauntlet. EverythingGaming `tgzUIkcU6Ws` Youga, `smoHRscMrzM` Tailgater S. How to Everything `vB-2pLYvlWg` 16 Girlypop vehicles. Nippton `BvyZ9By2-zo` Shifter.
  - Clothes: How to Everything `bOqnezOBgFM` every clothing item, `w0qTrXQVBW0` 79 outfits and watches, `Kc2deUFtke8` skirts, `Le3UrPSBv74` best outfits; LunarGaming `nYXQ4dPeyH4` gloves.
  - Guns: AXAGEM `gsY2nRA_rBo` three practice-range guns.
  - Encounters: How to Everything `2xg0XW2vEl0` every random encounter (32 min), `6-pjR7bJUGc` Port Gellhorn, `nry5ziEJA-Y` Vice City; Nathan Richardson `MyHYW3jn9cE` kidnapped-and-hunted. Storyboard-check first: the earlier How to Everything encounter video `s_oxyutrM-g` was a guide-site screen recording.
  - Secrets and finds: How to Everything `qRmenbse_Jc`, `rgivswMt63A`, `8PIxty8sMy4`, `pswoO1qeYM0` (cards); TheNeonBrief `vp6CmH_eH6s` Bonnie and Clyde (Martha's 1922, Lyle's .38, Martha's Vamos); EveryThingGames `pCSyU6Zj7EE` drain the lake.
  - Safes and robberies: How to Everything `eDGKIYCmd5M`; LegacyOfSal `QSj-PHhwgI4` Casa Guardia; LunarGaming `hGpW7_dahCU`, `4GrNCd2Iba0`, `5IAL9lWCN-A`.
  - Tattoo: How to Everything `ON58vWCCYqs` Electric Fang.
- New-video signal: re-uploaders now cite CC BY originals in their descriptions (e.g. Casas Plays `W1vfkaDFhuI`, Mateo Roblox `EiOLJsi0_iU`, Ftug `iv3weU3gUA8`). Use the originals, never the re-uploads.

**Requests from other lanes**: Looks lane (7 Dec 23:09): the five grill sets (Gold Canine Panels, Gold Window Frame, Gold Panels, Gold & Pink Bejewelled, Gold & Diamond Bejewelled), ideally at a parlour's Grillz menu, and worn jewellery (Classic Cuban Chain, Rope Chain, Fishbone Choker, Bejewelled Body Chains). Attach with `addTo` on the item ids (grill rows use `exId("gz", [who, set, finish])`) and tell the looks lane so it drops its "no picture of our own yet" line.

**Order of batches**: 43 cars and bikes (DPJ, Lunar), 44 encounters and secrets (Ch 1–2 first), 45 clothes items and shops, 46 safes and robbery spots, then re-scout weekly (`find_cc_videos.js`, CC filter) as uploads grow.

## Batch 41 (done 5 Dec 2026) and next
- Done: 17 car stills from TheNeonBrief `9CbR5Kmb3EU` 0:35–9:36 (see HANDOFF Log). **Batch 42**: the same video's 9:36–18:20 (JDM, sports, monster trucks, novelty, farm), every 5 s, skipping frames with DPJ or Deltias Gaming watermarks.
- `-tGxzUESkiE` (100% Guides, all 130 legendary weapons), `pu_j0P0se0w` and `93PX8dkexlo` are **Standard licence** (checked on the PC 5 Dec): leads only, never frames. The specials table below stays useful for times and order.
- **Special weapons: other sources checked 5 Dec 22:45** (Emma: "find a video or photos from somewhere else"): GTA 6 Wiki has pages only for 7 shop weapons (no specials); Mysteries of Leonida has no images; gtadb landmark photos only show wide areas (prison, Big Pine, Kalaga Reservoir), not the weapon spots. CC-filtered YouTube searches by place (Selkie Hole, Evergreen cabin, gang operations, Veteran Hunted, Mr Mangrove, hunting stand…) found only: TheNeonBrief `CUrSkwAotNU` (CC BY, legendary hunt: burnt-in captions on every frame, gun not shown clearly), LISANDRO `UeG3idiUuiM` (CC BY, Mr Mangrove: facecam, night), Nippton Games `emNE9RrUQ7A` (CC BY, already used for `c7`; storyboard shows only the tower). None good enough. Still open: re-search every few days as new CC BY uploads appear.

## Official media: nothing new
Rockstar's **Launch Gallery** (rockstargames.com/VI/launch-gallery, 32 unique shots: Vice City 13–27, Jason 11–19, Lucia 11–14, Jason & Lucia 14–20, Port Gellhorn 07, Grassrivers 07–08, Leonida Keys 07) is already in the app under the same numbers (`vc`, `jason`, `lucia`, `jl`, `pg`, `gr`, `keys`). No newer official screenshots found.

## A. Cheap wins: videos already licence-checked (PC capture only)

| # | Item(s) | Player question | Video @ time | Why / notes |
|---|---|---|---|---|
| A1 | `uv74` Unpacked Comshot 12 | What does it look like, where is it? | `O5HxL0WpN0w` LunarGaming @2:01–2:25 | Ch 1; this video's 22 stills skipped this stretch. |
| A2 | `uv71` Hostile Super400 | Same | `O5HxL0WpN0w` @2:26–2:48 | Ch 1; same gap. (Nitepower @3:10 was tried before: no shop name in frame, skip.) |
| A3 | `p4` Store 'N' Bolt, `p7` Bonita Court, `p8` Atlantic Court garages | Is this the garage I'm buying? | `pQn8WUiHc8E` TheNeonBrief @2:18–3:30 ("every garage price") | `p2 p3 p5 p6` came from 160–178 s; the other listings follow. Real-estate app card or the building. |
| A4 | `e65` Pet cemetery | Is this the place? | `F-nosmGwhI4` TheNeonBrief @7:52–8:12 | Ch 2. Only 3 stills taken from this 14-min easter-egg video. |
| A5 | `e31` Horse monument, `e90` Fireworks on Mount Kalaga | Is this the place? | `F-nosmGwhI4` @10:30–11:07 | Ch 2. |
| A6 | `e29` Abducted camper van / `e2` `e59` UFO trail | What am I looking for? | `F-nosmGwhI4` @11:46–12:57 | Ch 2. Pick a location frame, not the abduction scene. |
| A7 | `e4` Final Flush poster, `e5` Frampton Island bunker door | Where do I interact? | `F-nosmGwhI4` @12:58–13:51 | Ch 1. Poster or keypad frame; skip bodies. |
| A8 | `e74` Breaking Bad tented house (Ambrosia) | Is this the house? | `F-nosmGwhI4` @6:48–7:51 | Ch 2. |
| A9 | `g45` Donnie's H&L .38 | Where is it? | `CdYIk_8AEC8` LunarGaming @0:21–0:44 | Ch 1. Use a pick-up or map frame only; Donnie's own scene is mission content. |
| A10 | `c18` Book swap: Ambrosia; `c17` Book swaps: Keys and Capri | Where is the box? | **No capture.** GTA 6 Wiki pictures already in the app: `gw-all-book-swap-locations-ambrosia` → `c18`; `-capri`, `-key-lento`, `-watson-bay` → `c17` | In-game map frames with the marker (checked by eye 5 Dec). Content lane: one `addTo` line in `index.html`. |

## B. New video leads (PC: confirm CC BY on the page first)

**Licence check, 5 Dec (PC thread): every section B video is Standard YouTube Licence, so leads only (facts and timestamps in our own words, no frames)**: `-tGxzUESkiE` `nuR2QdvJtFU` `pvjbP5wPoDs` `4h_15-wnzyo` `VzIIbgwlbYg` `bxjQJlDmPqQ` `QTiPfJKc2hI` `VcU_JR79yl4` `nM5t373mtNw` `6SamRZ4uyYA` `dblxxhHes6A` `i7BjBA22zdQ`. **Only `hmWLirRHM48` (LunarGaming, Emerus) is CC BY** and can be captured. The timestamps below still help: they say which item to look for, and a CC BY video of the same spot can be planned from them.

### B1. Special weapons, Ch 0–2: one video covers all 33 missing
`-tGxzUESkiE` **100% Guides**, "GTA 6 All 130 Legendary Weapons" (2:37:03), in the game's own list order. If it's CC BY, one batch clears every Ch 0–2 special. Best frame: the buy menu or pick-up prompt with the name, else the map marker. Ch 3–5 times are in the description too (keep for later; they stay hidden until Emma gets there).

| Item | Special | Ch | Time | Seconds |
|---|---|---|---|---|
| uv18 | Nite Raptor K17 | 0 | 8:54 | 534 |
| uv25 | Rogue Alpha DRX | 0 | 36:14 | 2174 |
| uv42 | Spangled Vatra | 0 | 53:26 | 3206 |
| uv46 | Pocketblast DSG | 0 | 1:12:42 | 4362 |
| uv48 | Dazzler DW-9 | 0 | 44:34 | 2674 |
| uv54 | Moneymaker W-10 | 0 | 59:26 | 3566 |
| uv60 | Neon Sunset Type 9 | 0 | 57:06 | 3426 |
| uv69 | Nitepower AZ1200 | 0 | 1:32:51 | 5571 |
| uv91 | Vice City Heathen | 0 | 1:41:08 | 6068 |
| uv93 | Little Cuba Hind | 0 | 1:35:07 | 5707 |
| uv94 | Nightmare KZ-59 | 0 | 1:34:46 | 5686 |
| uv103 | Shack Attack W-14 | 0 | 2:19:46 | 8386 |
| uv112 | Firebreak SM-69 | 0 | 2:01:55 | 7315 |
| uv71 | Hostile Super400 | 1 | 1:30:00 | 5400 |
| uv74 | Unpacked Comshot 12 | 1 | 1:14:16 | 4456 |
| uv111 | Mister Mangrove Laird 350 | 1 | 1:56:50 | 7010 |
| uv119 | Redneck W-22 | 1 | 2:18:45 | 8325 |
| uv2 | Deadringer 1922 | 2 | 18:30 | 1110 |
| uv3 | Money Bag 1922 | 2 | 18:30 | 1110 |
| uv11 | Convict Kalinga .50 | 2 | 4:24 | 264 |
| uv21 | EJ's K17 | 2 | 10:46 | 646 |
| uv26 | The Patriarch DRX | 2 | 36:32 | 2192 |
| uv45 | Kolts & Associates Vatra | 2 | 56:02 | 3362 |
| uv51 | Midlife Crisis VF5 | 2 | 49:05 | 2945 |
| uv62 | Marabunta Grande Type 9 | 2 | 57:29 | 3449 |
| uv75 | Final Chapter KVGA-12 | 2 | 1:13:11 | 4391 |
| uv85 | Kolts & Associates 556 | 2 | 1:50:53 | 6653 |
| uv110 | Twin's Laird 350 | 2 | 2:00:09 | 7209 |
| uv113 | Killtelligence SM-69 | 2 | 2:08:06 | 7686 |
| uv125 | Explorer's Knife | 2 | 2:23:00 | 8580 |
| uv126 | Shark Knife | 2 | 2:24:21 | 8661 |
| uv128 | Tallaloko Knife | 2 | 2:31:53 | 9113 |
| uv130 | Donnie's Knife | 2 | 2:25:40 | 8740 |
Also attach to the matching finds: `g5`=uv113, `g7`=uv2+uv3, `g41`=uv119, `g46`=uv126, `g47`=uv11, `g48`=uv125, `g49`=uv26, `g50`=uv110, `g51`=uv112.
Fallbacks if `-tGxzUESkiE` isn't CC BY: `pu_j0P0se0w` (Deadringer and Money Bag), `93PX8dkexlo` Ape Knight (Shark Knife, 1:46 ravine), `g84NAydN9Qs` (Tallaloko Knife room), `yWYddLr-K3M` (Explorer's Knife 10:56), `OM5HuttRkVU` (Dazzler at Iron & Oak). Check each.

### B2. Tattoo magazines: 15 Ch 1–2 finds in one video
`nuR2QdvJtFU` **UnyPhi**, "Unlock All Tattoo Magazines" (14:55). Frame: the magazine on its table/shelf, or the map.

| Item | Time | | Item | Time |
|---|---|---|---|---|
| `mt9` Backyard Wrestler & Luchadora (Ch 1) | 0:14 | | `mt6` Tee'd Off Dino | 3:37 |
| `mt1` The Freedom Raft (Ch 1) | 2:29 | | `mt5` Bridge to Enlightenment | 4:16 |
| `mt14` Beached Cargo (Ch 1) | 11:25 | | `mt4` Home Street Home | 4:43 |
| `mt8` Mars & Venus | 3:09 | | `mt3` Circles of Hell Skull | 5:25 |
| `mt2` Glide or Die Hovercraft | 5:55 | | `mt7` Tower / High Priestess Tarot | 6:27 |
| `mt16` Graffiti Point | 7:39 | | `mt12` Fairyland Forest Gnome | 8:18 |
| `mt13` Zombie Deer | 8:49 | | `mt15` Wandering Cowboy & Cowgirl | 12:20 |
| `mt17` Even Death Can't Part Us | 13:09 | | | |

### B3. Jason's hairstyle magazines (none pictured)
`pvjbP5wPoDs` **HarryNinetyFour** (11:07): `mj2` Red Braided Cornrows Top Knot 0:00, `mj1` Square Goatee 0:51, `mj4` Mutton Chops 1:39, `mj3` Cowboy Horseshoe Mustache 2:13 (all Ch 1), `mj13` Platinum Undercut Mullet 10:12 (Ch 2). Same video has the other 8 Jason magazines (2:58–8:52) for later rows.
Backups with the same set: `caVVrR89i8g` GamingWithOva (14:14–22:05), `ChF6VvQDeSw` Lootward (0:53–15:21).

### B4. Tattoo studios: all 8 Ch 1 studios without a picture
`4h_15-wnzyo` **GamingWithOva**, "All Signature Tattoos, Piercings & Grillz" (26:19), one chapter per studio. Frame: the shopfront, then one menu frame with the studio name.
`xs4` Hyper Ink 0:00 · `xs6` Inkomplete 5:03 · `xs5` Cross My Heart 6:59 · `xs7` Twa Ponya 9:01 · `xs3` Dominion Ink 13:26 · `xs9` Black Spot 15:41 · `xs10` Blood Sugar 17:16 · `xs2` Layin' Ink 20:55.

### B5. Clothes shops: 19 Ch 1 shops in one video
`VzIIbgwlbYg` **GamingWithOva**, "Every Store Showcase" (1:15:31). Frame: the front with the sign, then one interior. Where a chain has several branches, attach only to the branch the video names.
`ks30` Ferruccio Tucci (Capri) 2:39 · `ks18` Alpha Sports (Downtown) 11:35 · `ks19` Endzone (Downtown) 15:09 · `ks66` Dr Froogal 18:03 · `ks64` Hamlet Thrift 26:33 · `ks63` Nifty Threads 30:30 · `ks4` Slinger (Downtown) 44:49 · `ks6` Urban Legendz 47:18 · `ks7` Drip Drops 48:30 · `ks13` This / That (Ocean Beach) 54:29 · `ks12` MID (Ocean Beach) 59:00 · `ks59` Larry's Lagoon 1:03:31 · `ks60` Waves 1:05:03 · `ks61` Gifts A GoGo 1:05:22 · `ks62` Beach Please 1:05:26 · `ks58` De'luge Swimwear 1:05:28 · `ks43` Lost Mines Souvenirs 1:08:35 · `ks39` Leroy's 1:09:02.
**Bonus for CONFLICTS**: the video labels Ferruccio Tucci "(Capri)" and Lost Mines Souvenirs "(Tola Bay)"; a frame with the map would settle the `ks30`/`ks43` clash (one source until then).

### B6. Chapter 2 cars and secrets
| Item | Question | Lead | Notes |
|---|---|---|---|
| `v42` Holdout Sungrazer + Candy Cane Lure | Is this the house/garage? | `bxjQJlDmPqQ` Ape Knight Gaming (1:31); `QTiPfJKc2hI` Trophy Tom (0:49) | Short videos: cheapest capture. |
| `v35` Copperheads Gauntlet | Is this the garage? | `VcU_JR79yl4` EKW the gamer @4:51 | Description says "Not verified" sections: check it's gameplay, not a slideshow. |
| `e41` Iguana target practice, `e94` Rita the fortune teller, `e97` Dolores the snake | Is this the place? | `nM5t373mtNw` Gaming Stories Explained @2:09, 1:35, 3:28 | Also Cool Dog `e19` (Ch 1) @0:25. |
| `v36` Emerus on a car transporter | What am I looking for? | LunarGaming `hmWLirRHM48` (Purple Drank Emerus, Ch 1–2) | LunarGaming is usually CC BY; confirm it's the transporter one. |

### B7. Round 2 candidates (5 Dec): all 10 are Standard YouTube Licence, leads only
Checked on the watch pages by the PC thread, 5 Dec 16:50: `u4iB7IvBJKE G7j-BmK8idU MFmVu2Vlzl0 5XxYHQnaufM 2dNyyBilo8M RCpMjCbTGo0 BT_cH_TyZv8 x5MyJPeynmQ PONwxNK7Hss pUxlD-8gp94` are all Standard YouTube Licence. Use them for facts and timestamps only; no stills.

The cloud can't read YouTube's licence line (Keenable returned no licence text even for a known CC BY video), so these need the PC's one-call check before anything else. Picked for footage type: short single-topic clips and no-commentary runs.

| Video | Channel, length | Target | Why |
|---|---|---|---|
| `u4iB7IvBJKE` | JustBOZ, 1:14 | Ch 0 shop specials (`uv18 uv25 uv42 uv46 uv48 uv54 uv60 uv69 uv91 uv93 uv94 uv103 uv112`) | Ammu-Nation weapon locker → Variants list: names on screen. |
| `G7j-BmK8idU` | LaazrGaming, 9:00 | Pearl House `hs17` menu, New Look | Emma's next mission; one-mission video, cheap to storyboard. |
| `MFmVu2Vlzl0` | Linard Style, 1:55 | Fabiola's salon menu | A salon past the three starters. |
| `5XxYHQnaufM` | GuidingLight, 2:15 | Salon and barber menus | Short; chapters at 0:36 and 1:12. |
| `2dNyyBilo8M` | MonkeyGaming, 3:00:00 | Collectible cards `c7`, magazines | "No story gameplay", map shown a minute before each pickup. |
| `RCpMjCbTGo0` | Maka91Productions, 19:44 | Magazines `c1 c3 c6`, book swaps | All 34 in one route. |
| `BT_cH_TyZv8` | All you need to know about tech, 1:00 | Cocaine Flamingos `c10` | Shows the black-and-white beak to look for. |
| `x5MyJPeynmQ` / `PONwxNK7Hss` / `pUxlD-8gp94` | Sirloin 4:05:57 / Perfect Score 2:53:56 / BeardBear 4:04:55 | Ch 2 mission starts, Port Gellhorn shop fronts | No-commentary Chapter 2 runs; `x5MyJPeynmQ` has mission chapters (Moses 39:17, Daily Driver 45:50 …). |

## C. Still no source (record, don't chase)
- **Salon menus past the starter looks** (379 of 414 looks): every CC BY salon video so far shows only Pearl House, Barnacle and Bellissima starters. New leads to check on the PC: `6SamRZ4uyYA` (every Lucia hairstyle, names all 18 salons), `dblxxhHes6A` (Sara's Unisex, Jason), `i7BjBA22zdQ` (every salon, Lucia). Emma won't take screenshots, so CC BY footage is the only route.
- **Independent gun shops** (12 Ch 1 shops, `n4 n7 n9–n12 n14–n16 n19 n20 n23`): no shop-by-shop video found; `HllBT-j15Xs` is a talking guide.
- **Hair salons** `hs6 hs7 hs9 hs11–hs14 hs16 hs18`: `6s4CrPbOlN4` (Grand Theft Guides, 4:55) is likely B-roll; low value.
- **Mod shops** `o3 o11 o14`, the **Ch 2 encounters** `r1–r40`: not searched yet.

## Sources checked and what they allow (5 Dec)
- Rockstar launch gallery: allowed (official), already used.
- GTA 6 Wiki (`gw-`): allowed; 434 pictures already packed, some not yet attached to finds (A10). Worth a sweep for more attach-only wins.
- YouTube: CC BY only, verified on the page; leads above are unverified until the PC thread checks.
- Reddit, X, TikTok, Instagram: facts and spots only, never their images (CLAUDE.md). An image from them needs the creator's written permission recorded in `stills.json`.
- Commercial guides (PowerPyx, GTABase, Game8…), MeowDB, Fandom, ViMap, gta6database: no images.

# Handoff

## Now (keep this section short and current; history is below)
*Updated 4 Dec 2026.* Work is split into project threads: starter prompts in `docs/NEXT-SESSION-PROMPT.md`.
- **Emma**: Chapter 2, Ultimate Edition, next mission "New Look". Plays passively and spares people.
- **Live**: https://emmachilds98-wq.github.io/Demma-GTA/ serves `main` up to batch 18 (checked with `tools/check_live.py`). More has a **Get the latest version** button (reloads with `?v=`; Pages caches pages for 10 minutes; there is no service worker).
- **How to work**: open Code sessions in the Claude desktop app on `C:\Users\Emma\Downloads\Demma-GTA`. **/stills-batch** runs a picture batch (local sessions only: YouTube blocks cloud ones). **/go-live** commits, pushes and proves the deploy ran. Cloud sessions can do map, data and code work, then /go-live.
- **Stills**: 467 unique stills on 192 items from 95 CC BY videos (508 registry entries). Packs `op/y0–y23.json`, `op/yt0–yt3.json`. Gang operation cards (`go1`–`go39`) now show pictures too (`galBox` in `goCard`).
- **Next capture names**: `ccgta21` / `gta-cc-frames-21.json`; next plan file `batch20-plan.json`.
- **Ads**: the capture script's own `click()` on Skip is ignored by YouTube (untrusted event). Poll for the button's position and press it with a real click (browser `computer` left_click). Prefer short videos: long ones get a mid-roll ad on nearly every seek.
- **Still without a picture**: gun rows `w9 w11 w12 w29 w31 w32 w35 w37–w40` (Ammu-Nation videos so far only show the starter stock); finds `g5 g6 g7 g15 g17 g24`; car `d12` (the '80 Impaler: only a How to Everything video found); most Looks (~380 of ~414 salon looks: Jason creative cuts, Lucia colours, makeup, nails; the CC BY salon videos found so far only show the starter menus); Ch 1–2 finds listed in `docs/TAKEOVER-PLAN.md` §6.
- **Content sweep** (content thread): batches 1–3 of the all-chapter sweep are in (book swaps, Peewees billboards, knife flights, 10 secrets, 12 guns and cars from YouTube, Chapter 1 missable clothes, Alan's wife, the burned man, Shark Knife); see the entries below. Next: Chapters 4–5.
- **Open**: Emma OK'd binning the old files in her Downloads (`gta-cc-frames.json`, `-2` to `-6`, `cc-test-0XJyw.jpg`, `ccgta.jpg`, `ccgta-CdYIk_8AEC8-*.jpg`; all used or tests) but Claude's delete was blocked by the permission check; she can delete them herself. Emma's hand-saved GTA Wiki pages, gta6database's reply, the weekly sweep offer (unanswered). Deploy actions use Node 20 (GitHub forces Node 24; still works). **On 4 Dec 2026 GitHub delivered push events up to ~16 minutes late** (and its API returned 502s), so deploys looked missing and late ones cancelled newer runs. `check_live.py --dispatch --wait` starts a deploy if none shows within a minute, follows whichever run for the commit survives, and checks the live files, so a stale late deploy is caught too.
- **Accuracy** (accuracy thread): rules in `docs/ACCURACY.md`, clashes in `docs/CONFLICTS.md`, pin sources in `docs/pins-sources.json`. Run `node tools/check_accuracy.js` before /go-live. Open flag: four Chapter 3 salons (`hs5 hs9 hs15 hs16`) are named in Looks at Chapter 2.

- **Pins** (pins thread): all 24 gun shops placed (19 exact, `n4`/`n12` dashed pending names); method and calibrations in the 4 Dec pins entry below; sources per pin in `docs/pins-sources.json`, clashes in `docs/CONFLICTS.md`. Shops/garages: 131 exact pins now (from 111), 41 shaded areas; what's left is listed in the pins entry below.
- **Home screen** (landing on first visit and when the top-bar brand is tapped, `#welcome`, `wDraw` in index.html): next-mission card, area buttons, shortcuts, then "Where are you in the story?" lower down. See the 4 Dec entry below.
Rules, setup and the full pipeline: `docs/TAKEOVER-PLAN.md`. Design plans: `docs/PLAN.md`. Everything below is history, newest first (batch 13 is at the very end).

## Done: missing map pins (4 Dec 2026, missing-pins thread, cloud session)
- Emma: "verify and make sure pins are all accurate and add any missing". This thread added items with a fixed spot that had no pin at all; the accuracy thread handles existing pins.
- Finds and secrets only reach the map if they have a region in `SEC_REG`/`COL_REG`. 134 items had none. Most are general (activities, tips, card sets, rewards from missions), but 28 have a findable spot and now have a region, in one `Object.assign` line right after `GMAN` (kept separate to avoid merge clashes).
- Exact (gtadb landmark, rows in `pins-sources.json`): g3 La Cascara Motel, g21 Big Day Motel, c16 Starlet Motel, v19 Ocean View Hotel, ml10 Albany Hotel roof.
- Dashed: e25 Lake Bonner (300 m), g31 Rosita's (60), g32 Nova junkyard (60, same spot as go9), g33 Thirsty Wolf (80), g34 by ps16 (150), g4 Tanglewood Ln (120), g19 near n16 Black Eagle (150), v6 Gellhorn Raceway (400), v8 Draper Island (250), v13 Vespucci Island (150), v16 Starfish Island (200), g7 Moreau River (500), g8 Moreau (300), g18/g35 Port Vice City (300). Town level from their text: e21 e22 (Hamlet), e27 (Ambrosia), g36 (Stockyard), v12 (Watson Bay), mj7 (Tequesta), mj8 (Catalan Key), ml9 (Stockyard).
- Still no pin, no place found yet: e18/g11 research outpost (gtadb L985 has no coordinates), e23 Three Sheets, e29 Kalaga campsite, e46 Howe Dairy, g9 Bonanza barn, g12 Mariana trailer lot, g13 Bobcat Bay, g26 Satan, g30 Bushwack Rd, v9 Del Rio garage, v10 Southside Storage, v14 Chatfield Storage, v15 Dynamics Fitness, mj11/ml8 NOLA bank, mj12 Emerald Hotel, ml5 Palmetto Ave, ml12 Annabelle Hotel, and the magazines that only say a county.
- For the accuracy thread: go14 Biker Hideout is pinned at Lake Leonida [-1481,4496], about 800 m from The Thirsty Wolf (gtadb L2938 [-2025,3904]) that its text says it's behind.

## Done: pin accuracy pass against gtadb (4 Dec 2026, cloud session, pins-accuracy thread)
- Emma: "verify and make sure pins are all accurate". Scope (set when work was split into threads): fix the **existing** pins only; adding missing pins is another thread's job.
- Method: dumped every map item with its real placement (`placeOf`, all filters on, Ch 5) and matched names against all 5,723 gtadb landmarks (`raw.githubusercontent.com/rolux/gtadb.org/main/map/data/6/landmarks.json`, reachable from the cloud), with chain shops matched by area. Every exact `GMAN` pin with a same-named gtadb landmark sits within 1 m of it, except `o13`.
- **Fixed**: `o13` One-Eyed Willie's moved 272 m onto gtadb L3912. `g2` Island Poacher was in region VC, so it fell back to the middle of Vice City; now LX with a dashed 250 m area on Hyde Island.
- **Made exact** (they were scattered up to 500 m around a matching place): ks8 ks9 ks40 ks41 ks46 ks59 ks62 ks65 hs10 o8 go6 e70 (rows in `docs/pins-sources.json`). **Dashed**: a8 Delights (gtadb marks it unconfirmed), go2 Sunrise RV Park, go14 Biker Hideout (behind The Thirsty Wolf), go15 Hog Stars Garage (by the Ambrosia Pay 'n' Spray).
- **Areas filled** in `STY` from gtadb: ks5 ks59 ks60 ks62 ks65 hs1 hs2 hs4 hs6 hs16 xs11 (were "area not published yet").
- Left alone, ambiguous: Alpha Sports ks21/23/25/26 and Endzone ks22/24 (four and two Ocean Beach branches, two gtadb spots each, no way to tell which is which); ks35 second Ferruccio Tucci; ks52 Dock Ring Souvenirs. Note: `GMAN` has `o3` twice; the later `[-2064,-2110,80]` wins.

## Done: recovery check and content sweep batch 3 (4 Dec 2026, cloud session, recovery thread)
- Emma: "are you able to find lost work and complete it from the last team". Compared her uploaded folder (a snapshot from about 12:30 UTC today), every branch and every PR with `main`: **nothing was lost**. Every uploaded file matches a commit on `main` (her copies have Windows line endings); only the git-ignored `capture.js`/`plan.json` live outside git. The old branch `claude/ecstatic-einstein-4crk6r` (3 Dec) is fully superseded by `main`. No PRs were ever opened.
- **Batch 3 leads**, all checked (YouTube pages and transcripts read with Keenable's page fetch, which works from the cloud; facts cross-checked with guide sites, in our own words):
  - New: `r55` Alan's missing wife (Ch 1, Jason, $300; Key Lento, Dolphin Dr party), `r56` the burned man (Ch 3, Vice City, $10,000 bribe or $18,750 blackmail, a possible second $18,750), `g46` Shark Knife (Ch 2, seabed north of the Saint Attaway Islands; clash with "west of Hyde Island" logged), `e75` flag aviators in a sea hut (Ch 1, Leonida Bay, ~450 m NE of Permit Keys).
  - Chapter 1 missables from the "10 hidden clothing items" video and four missables guides: `s9` Lucia's yacht sunglasses (Day Release), `s10` Donnie's aviators and `g45` Donnie's H&L .38 (Don Gone), `s11` Rusty Anchor T-shirt and cap via Ring the Bell! (before Swamped). All linked in `COL_LINK`. Ring the Bell! was **not** added to `M`: mission ids are positional (`m1-N`), so inserting one would shift Emma's ticks.
  - Updated: `a22` now names the Camo Hunting Outfit from Bret's early target deck (Bret hunting camo lead); `s8` adds ski masks at Quickscope (one video) and neck gaiters at Chuck's.
  - Already in the app: Mario/Luigi caps (`e34`), cowboy hat (`e33`), luchador mask (`e22`), Mr Enigma outfit (`c22`), luxury watches (`c12`). "Easy Money" in video `IjH6DRmYb5s` is the iguana bet, already `e41`.
- **Photos**: `gd-L2406` (gtadb Randy's Big Gas Mart) on `n3` Guns Aplenty!, now that the pins thread settled Watson Bay. Added to `op/x4.json`/`op/xt1.json`.
- **Pins**: `o11` Dirt Merchants dashed 80 m on gtadb's unnamed `#modshop` L282 south of Port Gellhorn (logged open in `docs/CONFLICTS.md`). Note: `GMAN` has `o3` twice; the later `[-2064,-2110,80]` wins.
- Map: `g45`, `s10` (Key Lento, town level), `s11` (exact on The Rusty Anchor), `g46` (dashed 200 m; Saint Attaway and Hyde Island are only ~500 m apart, so both descriptions fit) and `e75` (dashed 150 m) have map regions. `s9` stays off the map: it's on the yacht during Day Release.
- Andy's jacket was done later as `s12` (PR 3: Home Sweet Home, call Andy and reach her car unseen; seven guides agree; "may vanish, save it as an outfit" is one video). Lead left: Tomás' photo by the front door in Home Sweet Home, also missable, not in the app. Not done here: the rest of the pins list, YouTube stills (local only).

## Done: home screen redesign (4 Dec 2026, cloud session)
- Emma: "make the landing page on first entrance better. give area buttons as well. the which story mission youre on can come lower down as this page will be the home screen when clicking the top bar too".
- `#welcome` is now a home page: title "Home" ("Welcome to Leonida" on first visit, with a "Set where I am" card that scrolls to the picker); a card with the chapter photo (`CHPH`), next story mission, who to play, **Carry on** (→ Now) and **Mission details**; **Areas**: the 7 `JUMPS` regions plus Whole map, each with its photo (`RPH`) or postcard, a sub-area from `REGN` (`WSUB`), "You're based here" for the chapter base (`MBASE`), and how many open, not-done things are there (`wRegs`: secrets, encounters, activities, finds, gang ops at `st.ch` only, ignoring the map's own filters) plus how many are due this chapter. Tapping an area sets the map's Area filter (`mapReg`) and zooms there. **Go to**: 8 shortcut tiles. Then "Where are you in the story?" (chapter, mission list only after tapping a chapter or "Pick a different one", Save button), controller, backup restore. × and Escape close it (not on first visit).
- `tools/check_accuracy.js` now also checks the home screen's text ("landing").
- Areas whose count is 0 at your chapter say "Nothing to do here yet"; region names were already public on the map.

## In progress: exact map pins, all chapters (4 Dec 2026, pins thread, cloud session)
- Emma: make the dashed shop and garage pins exact from the GTA 6 Wiki's in-game location maps, Chapter 2 first, then all chapters and areas; check the Watson Bay gun shops; YouTube allowed for locations.
- **Method that works**: the GTA 6 Wiki screenshots (`/images/walkthrough/all-*-locations-*.webp`, read in the built-in browser on Emma's PC; the cloud container can't reach gta6wiki.wiki or api.gtadb.org) are stretched about 15% wide, so calibrate **x and y separately**. Icons are found by pixel analysis in the page (dark glyph 17x14 px inside a light box). Calibrations: Mariana gun map `X = 5.588·px − 11462.4`, `Y = −4.849·py − 1340.7`; Vice-Dale gun map `X = 5.698·px − 7573.1`, `Y = −4.825·py + 2411.4`. All wiki maps are at the same zoom, so the single-area screenshots (Pay 'n' Spray, clothes, salon, tattoo, mod shops) are lined up with a gun map by matching land/water masks (offset only), then checked against a known pin. The selected item's marker is at the glyph centre (Inked Mermaid within 40 m of gtadb).
- **Watson Bay**: settled, only Guns Aplenty! is there (gtadb Randy's Big Gas Mart). Barrage Gun Supply → Southwind, Richardson → north Mariana (text updated in `SHOPS`; also fixed areas for n8 Phil's (Southside), n9 (Tequesta, not Gloriana Key), n10 Salton, n11 Little Cuba, n15–n19). Content lane note: these are `SHOPS` text edits made for the pins.
- **Placed**: gun shops n1 n3 n8–n11 n13–n17 n19–n23 exact; n4 n12 dashed 80 m (name unconfirmed); o12 Wasteland Off-Road (gtadb); xs1 Inked Mermaid (gtadb); ks1 Slinger Southside exact; ks2 ks4 dashed 80 m; ps1 ps2 ps3 dashed 80 m; hs1 Barnacle Beauties, o1 Coastal Auto Care dashed 120 m (no landmark in those screenshots).
- **Code**: `placeOf()` no longer scatters exact `GMAN` pins by up to 70 m (it used to, so "exact" pins sat off their spot).
- **Batch 2**: gtadb tagged landmarks (`#hair`, `#tattoos`, `#clothes`, `#modshop`) settle hs1 and o1 (the wiki markers were 60 m off, so those two screenshots are not used for exact pins), and give hs4 hs5 hs16 xs8 ks11 ks12 o4 o6 o7 o9; o3 dashed on gtadb's "Motorcycle Customs Shop?". Garages p1 p2 p4 p5 from the wiki's Kelly County garage screenshot (lined up with the Kelly gun map, land/water match 0.98). p2 used to sit in Downtown Vice City: `placeOf` read "Vice City" from its text.
- **Batch 3**: ps15 Port Gellhorn Pay 'n' Spray exact (gtadb tag); ps16 Ambrosia dashed 100 m next to Wyatt Motors (guides: "next door"); hs17 Pearl House dashed 60 m on gtadb's Port Gellhorn salon (New Look is there, per the GTA 6 Wiki).
- **Live** (4 Dec 2026, 13:20 UTC): `68a9804` (pins, content sweep, photo batch 1) deployed by run 47336524675; live `index.html` matched the commit byte for byte (checked from Emma's browser: the cloud container can't reach github.io, so `check_live.py` can't do the last step from the cloud).
- **Left for next time** (pins): Pay 'n' Sprays ps4 ps6–ps14 ps17–ps19; most Vice City clothes shops, salons and tattoo shops (no area published); fences f1 f2 f5–f7; garages p3 p6 p7 p8; mod shops o2 o3 o10 o11 o13 o14; gang operations (the wiki's 4 gang-op screenshots are a different zoom and UI and didn't line up with the land/water match); Big Shots/Hamlet Traders sit ~60 m from the wiki map icons. Best next source: YouTube in-game map footage with the shop filter on. Frames can be drawn to a canvas in the built-in browser (as `capture.js` does), so the same icon finder and land/water matcher can run on them; GitHub Pages tiles (`mt/`) can serve as the reference for scale. libertycity.net/gtabase have pin maps but are guide sites (rank 4, not exact).
- Unused gtadb tags worth a look: two `#pay'n'spray` spots in Port Gellhorn ([-6442,3272] Watkins Auto Parts, [-6576,3912]) for one shop `ps15`; `#modshop` [-6436,2596] south of Port Gellhorn (o10 or o11?); `#hair` at Port Gellhorn I-404 [-6333,3292] (hs17 or hs18?), Capri [-6946,170], Little Cuba, Decor District; `#clothes` Route 1 Key Lento [-3166,-6665] and two in Capri.
- The wiki only has one screenshot for Pay 'n' Spray, clothes, salons, tattoos and mod shops (all around the Keys/south Vice City), and none with icons for garages. The rest needs gtadb names/tags, YouTube in-game map footage, or guide-site area text plus gtadb.

## In progress: photos thread (4 Dec 2026, cloud session)
- Emma's priority 2: pictures for items, places, clothes, tattoos and hairstyles still missing one. Source of each picture is in its key: `gd-L<id>` = gtadb.org landmark photo `map/photos/6/L<id>,ig.jpg` (fetched from raw.githubusercontent.com/rolux/gtadb.org, which the cloud can reach; gta6wiki.wiki and rockstargames.com are blocked for curl here but Firecrawl reads gta6wiki pages).
- **Batch 1**: 28 map places (GPL rows that had no landmark id) matched to gtadb landmarks by name within 45 m and given their photos (`pp/31.json`, `Object.assign(PPI, …)` before `const PPC`). Skipped 39 more matches whose gtadb photo is under 330 px wide (tiny crops). New `op/x4.json`/`op/xt1.json`: ks41 Billie's, ks40 Wonder Whale, ks5 Suburban, n21 Pawn & Gun Port Gellhorn, e47 Cherry Popper, e24/e51 Jason's house, e54 Marbelle Hotel, r25 Apollo Aggregates.
- **Held-back photos checked** (4 Dec, own thread): added L2406 Randy's Big Gas Mart → `n3` (the pins thread settled it as Guns Aplenty!), L1676 Redshaw's Gas & General Store → `n24` (gtadb's own "Rusty Willis Jr. Hunting Supplies" L3818 is 19 m away and the photo shows the Ammu-Nation sign next door), L2380 Capri salon → `hs3` Hair By Clair (guides agree it's the only salon in Capri; gta6gps puts it at [-6941,179], 10 m off). Packs `op/x5.json`/`op/xt2.json`, captions set. Left out: L348 Watkins Auto Parts (photo is a car interior at night; it's Moses' garage `f4`, tagged @moses), L334 Key Lento salon (a blurry 570 px rooftop crop; `hs1` already has two stills), L726 "The Good Place", Watson Bay (gtadb marks it unconfirmed; the photo shows a "Fresh Fish Everyday" banner; no app salon matches). For the pins thread: `hs3` has no pin yet; gtadb L2380 [-6946,170] is a candidate landmark.
- Coverage after batch 1: see `docs/COVERAGE.md`.

## In progress: content sweep, all chapters (4 Dec 2026, cloud session, content thread)
- Emma: sweep for missed content, all chapters in order (Ch 2 then 3 first), sources GTA 6 Wiki, gtadb, Rockstar, guide sites (facts only) and YouTube (video + date). Single-source facts carry the Unconfirmed badge (`r` flag on secrets/encounters, "unconfirmed" in find text).
- Method: listed every GTA 6 Wiki page (`gta6wiki.wiki/wiki`, readable through Firecrawl; the cloud proxy blocks it for curl) and matched mission pages against `M`/`SIDE`: every mission is in. Gaps were whole collectible types and newer easter eggs.
- **Batch 1** added: finds `c17`–`c19` book swaps (7 Little Libraries, by chapter), `c20`–`c22` Peewees billboards + Mr Enigma outfit, `c23` the 40 knife flights (Ch 3), `v33` '74 Vamos (Capri), `v34` Christine Driveshaft (Leonard); secrets `e65` pet cemetery, `e66` Ninja Turtles drain, `e67` woman in the fog, `e68` man who stares back, `e69` merman streamer, `e70` Vice Noveltease dolls, `e71` painted tunnel, `e72` Kraken, `e73`/`e74` film and TV nods; encounters `r53` stuck van (Abismo Key), `r54` plane crash / burning boat. `e51` now covers Jason's house (memoir, Body Copy) and is marked missable; `e8` lists the substation order. Sources: GTA 6 Wiki, gtadb landmarks, conquestcapped, mobalytics, metaforge.
- Conflicts found by this thread are in `docs/CONFLICTS.md`.
- **Batch 2** (YouTube transcripts read through Firecrawl; no frames taken): finds `g37` Badger R&D tower loot, `g39` Hamlet loot warehouse (Ch 1); `g41` Redneck W-22 + Lavinia card (Moreau), `g42` Ambrosia motel safe 4242, `v35` snake-wrap muscle car, `v36` Emerus on a transporter (Ch 2); `v37` Capri classic Pfister (Ch 1); `g43` Cockroach Extreme 556 (Tequesta), `g44` Black Eagle sniper, `v38` Vice City gold cars (Ch 3). `v33` now gives both reported spots; Papa Audacity notes the Bayside lobby poster. All single-source, marked unconfirmed in their text.
- Dedup: `g38`, `g40` and `e67` were already in the app as encounters `r18` (shipwreck pistol), `r15` (motel tiger) and `r40` (night-road ghost). Removed them and folded the new details into those rows.
- Salon gating (Looks): later-chapter salons are never named, placed or mapped at Ch 2. The salon dropdown lists only open salons; look sheets and salon trips say "A Chapter 3 salon" with no Map button (`lkSN`/`lkSW` in index.html). `s3` Ultimate shops no longer names Sara's Unisex Salon.
- **Still to do (content sweep):** ~~batch 3 leads~~ done, see the recovery entry above: Burned Man $18,000 encounter (Vice City, video OyDX4MmNQGY), Alan's missing wife Janet (uzmdMLyvjhE), "Easy Money" encounter (IjH6DRmYb5s), 10 hidden clothing items (7yL8eVLfTBw), Bret hunting camo outfit (IJuP7yDcAlM), Shark Knife, a missables pass. Check ENC/SECRETS/GOPS for duplicates first (batch 2 duplicated r15/r18/r40). Then Chapters 4–5.
  - Videos: Zyro `Zlh4qbD5X_w` (20 Nov 2026), `tj6NX3Q7AOM` (29 Nov), `gGuMesrCTck` (3 Dec); Mature Minded Gamers `jtstNVc_VJ4` (1 Dec); HazardousHDTV `idWkj21Uos0`; `vUq2JTqXxoE` (Papa Audacity poster). Firecrawl returns YouTube transcripts and upload dates, which is how to read a video's facts from a cloud session.
  - Already in the app, checked: Kyle's farm, Cool Dog, dumpster lawyer, Eclipse, both bunkers, serial killer, Capri ritual, Skunk Ape, UFO, Growler laptop puzzle, most gang-op guns (`GOPS`).
- Gating fix: Looks cards named a later-chapter salon when it was the only one offering a look, and the magazine note named Gabriel Wexler (Ch 3); both now say "a later salon" / "the ones you can reach" until Ch 3. `check_accuracy.js` now reports 0 problems at Ch 2.
- Next: more YouTube/news (Ch 1 → 3: outfits, missables, encounters), then Chapters 4–5.

## Done: accuracy rules and checks (4 Dec 2026, cloud session, accuracy thread)
- Emma: "you should review the strategy and processes we use to ensure accuracy". She approved all of the recommendations on the decision card.
- **`docs/ACCURACY.md`**: which source wins (on-screen evidence first), conflicts logged not guessed, single-source facts marked unconfirmed, when a pin counts as exact (gtadb landmark, two-landmark overlay within ~50 m, or a still), checks before go-live, and lanes for parallel threads.
- **`docs/CONFLICTS.md`**: started with Watson Bay gun shops and the Kelly County overlay (open), garage prices and v24/e53 (settled).
- **`docs/pins-sources.json`**: source per exact pin; empty for now (86 older `GMAN` pins listed as info by the check).
- **`tools/check_accuracy.js`**: data links (duplicate ids, pins/pictures/stills pointing at missing items: none found) and chapter gating at Ch 2 (map pins at the default filter, plus visible text on every view and More page). First run: no broken links. Flagged four Ch 3 salons (`hs5` Sara's Unisex Salon, `hs9` Salon Belle, `hs15` Gabriel Wexler, `hs16` A Better You) named on look cards in Looks at Ch 2. Left for the content thread; data and app code weren't touched.
- CLAUDE.md, the go-live skill and NEXT-SESSION-PROMPT.md now point to these.

## In progress: exact map pins (4 Dec 2026, local session, pictures thread)
- Pins are placed by `GMAN` in index.html (`id:[x,y]` = exact, `id:[x,y,r]` = dashed estimate of radius r). Coordinates are gtadb game coordinates.
- `GRAND` (next to GMAN) lists items with no fixed spot: drawn as a shaded circle, card says "No fixed spot".
- Sources used: gtadb landmarks (`raw.githubusercontent.com/rolux/gtadb.org/main/map/data/6/landmarks.json`, search by name), gtadb static maps (`api.gtadb.org/staticmap?gta=6&x=&y=&w=&h=&scale=` px per metre) to match in-game map stills, and GTA 6 Wiki location pages (`gta6wiki.wiki/wiki/all-*-locations`, gallery images under `/images/walkthrough/`, in-game maps with icons).
- Status: all chapters 342 pins: 109 exact, 41 shaded (no fixed spot), 192 approximate. Ch 2: 63 exact of 170.
- Done since: n2 Chuck's and ps1 Southwind from the wiki gun/Pay 'n' Spray maps. The wiki Mariana gun map shows only ONE gun icon in Watson Bay (about [-4839,-3311]) though n1, n3 and n4 all say Watson Bay: check which. The Kelly County gun map didn't calibrate (Ambrosia icon came out ~1.4 km west), so redo it with two sure landmarks.
- Left: shops (gun, Pay 'n' Spray, clothes, salons, tattoo, mod shops), garages p1-p8, most gang operations. Next: match the GTA 6 Wiki county maps to gtadb static maps, Ch 2 areas first (Key Lento, Watson Bay, Capri, Port Gellhorn, Ambrosia).

## Done: content sweep, Ch 2–3 missables (4 Dec 2026, cloud session)
- Emma: "continue sweeping for more content we may have missed". Checked four Ch 2 and four Ch 3 missables guides (gtabase, metaforge, keengamer, ofzenandcomputing, gameriv, beebom) against the app: nearly everything was already in.
- Added: rent-timing note on Overnight Charges (one source), save-first warning on Kyle 1, the Two Pricks in the Bush magazine (`c5`), the club bass dial and VIP booth on Welcome to Vice City, the alligator-pool Professional bonus on The Missing Link, and a "finish it in Chapter 2" warning on Alvan's missing tourists (one source).

## Done: Controls screen (4 Dec 2026, cloud session)
- Emma: "make the control screen better too". More → Controls (`#sub-tips`) is now titled "Controls"; PlayStation/Xbox switch and a search box share one row (`#tipQ`); each group is a collapsible card with a count (first open, open state kept in `tipOpen`); the group tabs (`#tipTabs`) are gone. Button names render as chips (`padChips`): coloured PS symbols, coloured round Xbox A/B/X/Y, grey chips for triggers, sticks and D-pad. The guide's main search builds its tips from `TIPS` directly, not from `#tipList`.

## Done: Looks polish and undo bar (4 Dec 2026, cloud session)
- **NiaDB wording**: Looks footer no longer links meowdb; it says the drawings are the guide's own and real pictures replace them. Credits keep one plain line, "NiaDB (MeowDB), used with their permission" (CLAUDE.md records the permission), no link. There were never per-look deep links: the 4th `LOOKS_RAW` field is only the look's key (used in `st.lk` ids), so it stays.
- **Looks header**: page title is just "Looks"; one-sentence intro; Jason/Lucia and the categories share one scroll row (`.lkbar`); sort, salon and the two toggles sit behind a **Filter** button (`#lkFp`), with active filters as removable chips (`#lkAct`, `data-lkun`). First look card starts about 190 px into the page at 420 px.
- **Grid**: 3 columns by default (`.lkgrid.cmp`, Want/Got icon-only); "Big cards" toggles back (`st.lkBig`). Shops and the search results keep the old grid.
- **Undo bar**: ticking any checkbox (`input[data-id]`) shows "Ticked: <name> · Undo" for 5 s (`#undo`, `undoBar`). All ticking now goes through `doneSet(id, v)`.

## Done: map thread: story pin, gang operations, start view, sea seams (4 Dec 2026, cloud session)
- **Start view bug**: opening the app straight on `#map` on a fresh device built the map while the welcome screen still said Chapter 1, so it stayed on the Keys. `mapHome()` now centres on the story pin plus the chapter's area, and `showMap()` re-homes whenever the next story mission or chapter changes (`mapHomeFor`).
- **"You are here in the story" pin**: yellow letter marker (J / L / J L, pulsing) from `storyAt()`: `MSPOT` (mission → named community-map place) or else `MBASE` (where you stay each chapter: Key Lento stilt house, Starlet Motel, Bayside apartment, Ocean Beach hotel). Sheet: who to play, goal, Open in Missions, Zoom, Set waypoint. Yellow **Story** chip in the map bar; **On the map** button on Now's Next up card.
- **Gang operations** as map pin type `gop` (off by default, chapter-gated by `GOPS[4]`, region in `GOP_REG`). Sheet shows gang, valuables, safe, tip; ticking syncs the 100% counter (`goSync`).
- **Pin sheet** sat under the Full screen button: `#pinSheet` z-index raised (pointer-events pass through its padding).
- **Sea**: gtadb tiles only had depth shading in a middle band (hard lines at the top and bottom). Emma still saw the edge after a fade, so every sea and river pixel in `mt/` is now one flat blue (#2c68a6); land hill shading still fades out near the old north line. Tile URL has `?v=3` to beat phone caches.
- **Pin styles**: pins whose spot is only estimated (town or area, `placeOf().how !== "spot"`) are drawn dashed and slightly faded (`.mp.ap`); about 135 of 170 pins up to Chapter 2 are estimates. Exact spots need real coordinates (gtadb or a guide map) per item.
- **Pin positions** (Emma: "make sure pins are on the map correctly"): audited all 342 pins against the tiles. `placeOf()` now (1) takes the town or county mentioned *first* in the text, not the longest name (Jacob's Tavern "Millport, north of Port Gellhorn" sat in Port Gellhorn); (2) matches community-map place names case-sensitively (g10's "boardwalk" had matched the Boardwalk hotel in Ocean Beach); (3) ignores a same-named place far from the named town (all Alpha Sports shops were stacked on the Ocean Beach one; Pawn & Gun Crosstown); (4) widens the scatter until the pin is on land. `GMASK` (land grid) rebuilt from the detailed tiles. 28 pins moved; 6 still sit just off a shore (e28 r11 r20 r52 g10 hs3), where the land grid is coarse. Pins without an exact spot still say "Pin shows the area" in their card.
- "Which one?" list: still not hit in testing (no pins closer than 12 px at zoom ≥ 4.5 in Ch 2, even with every layer on). Code path unchanged.
## Done: content thread, Ch 2–3 gaps (4 Dec 2026, cloud session)
- Emma (project thread "Content"): the open questions, her hand-saved GTA Wiki pages, then gaps in Chapter 2 and Chapter 3.
- **Garage prices settled**: both sets were right. Full prices (TheNeonBrief's app video, AlcastHQ, t-minus) are 25% above the discounted ones most guides quote; 20% off comes from BuckMe Gold ($100,000 deposited in Family Savings). `p1`–`p8` now show both ("$15,000, or $12,000 with the discount"); the garage note says $200,000 / $160,000 and one car each.
- **`v24` / `e53`**: Emma chose to keep both and link them; each row now says it's the same car.
- **`r31`**: both pictures show; the lightbox credits TheNeonBrief (CC BY).
- **GTA Wiki pages**: none attached in the project files yet.
- **Ch 2**: walkthroughs for Hit Avery Pawn and Impounded Vehicle; Slam Dunk warns about Kolt ambushes; a "Car impounded?" tip under Tips → Cars; encounters `r33`–`r40` (burning car, wounded dealer, stash bust, Paleo bro, barn, hotel dealers, garage lab, ghost roads).
- **Ch 3**: Sinfrontera National Bank, Security Expert (bedroom watch), Caught Slipping and Cooties filled in; encounters `r41`–`r52` (Tempesta tow truck, Sahara truck, dumpster lawyer, choke bet, Jackson at Griffin range, Kitty Litter patrol car, overpass deal, passenger-seat gunman and others). Single-source ones carry the Unconfirmed badge. Sources: gtabase, metaforge, powerpyx, gta6guides.cc, gtascoop, gtavioffair, gta6pocket, togame; facts only, own words.
- Not done: Brother To Brother (Yago 4) still has no tips (pages failed to load); Scarlet Sun's start is still unknown.

## Done: phone-first pass on Now, Missions, Collect, More (4 Dec 2026, App and design thread, cloud)
- Emma's thread prompt: a phone-first pass on Now, Missions, Collect and More; do the clear wins, ask about bigger ones. On the decision card she picked **More: a start page of tiles** over the Looks compact header and an undo bar.
- **Picture packs load on demand**: `opFix` now hands `#op` images to an IntersectionObserver (`opIO`, 900 px margin) and only `opGet` fetches the pack when the picture nears the screen. Opening the app went from ~17 MB of packs (every thumb pack, because all panels render at start) to ~6 MB on Now and one pack on Collect. A few templated `<img>` got `loading="lazy"`; `#nowImg` no longer loads `vcnight.jpg` before the chapter picture is set.
- **Tick boxes**: `.hd input` keeps its 28 px look but has a transparent 8 px border (44 px tap area, `margin:-8px`, ring drawn with an inset box-shadow).
- **Now**: long lists (Also open, Things to do near you, New secrets) show 6 then a "Show all N" button (`capList`, `NOWX`; deadline and Ultimate lists stay in full). Page 5,400 → 4,000 px at 420 px. The next-mission buttons stay on one line ("Mark done" sized to its text, "Then: …" ellipsised).
- **More start page**: `sub-home` with grouped tiles (Playing / Checklists and lookups / This app). The More tab always opens it; an "All" chip leads back from a section. Sub pages now get their own hash (`#radio`, `#money`…), so a reload stays put; `radio` and `wiki` were added to `SUBS`/`SUBN` (reloading `#radio` used to fall back to Now).
- Not done (offered, not picked): Looks compact header + 3-column grid (PLAN.md Phase 3); an undo bar after ticking. The thumb packs themselves are 0.8–2.4 MB each; smaller packs would need `build_stills.py` changes.

## Done: batch 19 (4 Dec 2026, local session, pictures thread)
- Emma: "keep going with pictures". `ccgta20` (`batches/batch19-plan.json`, 103 frames). Added `c7` collectible cards (Nippton Games: a card on a lookout tower, 3) and `v25` SCOOP cars (+6 from DPJ: Caliente Picador and Muckspreader Bandito, map, container, car).
- Skipped: `_CXh99Kt7F4` (actionzoneplay, 24 Vice City Manatees cards: big "n/24" text over every frame), `OcQoa4hfcdU` (RiosGTAstate: bodies on the floor), `ugQIeaJ-m78` Charger frames (no app item), the Buntosaurus Bat (spot still not pinned).
- Note: the GT-R from batch 2 is the Drift Elegy (`v6`), now pictured; the Marabunta Grande KZ-59 is `g32`.

## Done: batch 18, refresh button (4 Dec 2026, local session, pictures thread)
- Emma: pictures thread list, plus "do hairstyles and other things", "make a refresh button for me to use to pull new versions". Captured 637 frames into `ccgta19` (plans `batches/batch18-plan.json`, `18b`, `18c`), sent to `receiver.py` in 7 chunks.
- New finds `g35` Mercenary LMG 6 (yellow SCOOP container, Port Vice City, Ch 3; JoeyRahmz) and `g36` San4San K17 (Sound4Sound Studio storeroom, Ch 3; JayWayyPlays; linked from gang op 17). The batch 17 "Samasan M7" was the San4San K17 misread; its picture is also on gun row `w1`.
- Cars: `d10` ('90 Elegy: AlphaWandar stock car, EverythingGaming Drift Elegy, DPJ Pixel Elegy), `d16` (Lucia's Kamacho, LunarGaming getaway-cars video), `v6` Drift Elegy (+4, map of Wheeler Motorsport), `v17` (+4 Randy cars), `v25` (+3 Pixel Elegy).
- Gang operations: map and safe pictures for 14 operations from LunarGaming's safe-codes video (`_bM4rxLlmp8`), not the keypad screens.
- Hairstyles: new CC BY finds only repeat the starter menus (How to Everything `Ojbi8P2Ir20` shows the 9 Jason cuts, all already pictured). `w0qTrXQVBW0` (How to Everything outfits) is a screen recording of a guide site: skip. gtadb has no looks; GTA 6 Wiki has salon locations only. Still no allowed source for creative cuts, colours, makeup or nails.
- More → **Get the latest version** button with the copy's date (`document.lastModified`).

## Done: map pin groups, foldable icon row (4 Dec 2026, local session)
- Emma: "continue on the demma gta repo upgrades from last time" (cluster pins at the starting zoom, collapsible filter bar on phones, Elegy/Impaler/Kamacho pictures).
- **Pin groups at every zoom**: `renderMap()` now groups pins closer than 44 px (zoom < 1.75), 24 px (up to 4.5) or 12 px (above), measured as a real distance. Before, there was no grouping from zoom 1.75 up, so the Chapter 2 start view (zoom 2) had overlapping pins. Groups past the first level are smaller (`.mcl.sm`). Tapping a group flies in just far enough to split it (`need` from the members' spread); if they'd never split, or zoom is already ≥ 4.5, `openGroup()` lists them in the pin sheet ("Which one?"). The list sheet wasn't hit in testing (every Ch 2 group split by zoom 4).
- **Foldable icon row on phones** (≤ 600 px): an "Icons n/7 ▾" / "Hide icons ▴" button (`data-mf="fold"`, `.mfold`) at the end of the `#mapF` row hides `#mapT`. Folded by default; `st.mapFold` keeps the choice. Desktop always shows the row.
- Not done: car pictures for `d10 d12 d16` (moved to the pictures thread). Seen while testing: a fresh device set to Chapter 2 on the home screen opened the map on the Keys, not Port Gellhorn (map thread to check).
- Threads: `docs/NEXT-SESSION-PROMPT.md` now holds starter prompts for four project threads (pictures, map, content, app/design) and how they share `index.html`.

## Done: design polish, Alvino picture (4 Dec 2026, local session)
- Emma: "get everything on live and do design improvements throughout the app including any improvements to the map" (near the usage limit, so a small, safe pass).
- `d22` Alvino V1 shows the GTA 6 Wiki picture already in the packs (`addTo("d22", ["gw-alvino-v1"])`).
- CSS block "Design polish" at the end of the main `<style>`: fade on the right edge of scrolling chip rows (`.chips`, `.jumps`) so they read as swipeable, with snap; keyboard focus rings; no grey tap flash on phones; press feedback on chips; map overlay (`.lfwrap .mtop`) sits on a soft dark gradient and is more compact on phones; pins a little smaller at zoom level 1 (`.zl1 .mp`); sea-blue map background while tiles load; reduced-motion respected.
- Ideas not done yet (bigger jobs): cluster overlapping map pins at the default zoom; a collapsible map filter bar on phones; a "you are here in the story" pin; car pictures for `d10 d12 d16` (no CC BY video found yet; the search was cut short).
## Done: batch 17, nothing usable (4 Dec 2026, local session)
- Emma: "do the salon looks next and more weapons". Two CC BY searches (gun names, unique weapons, salon/hair/makeup) found few new GTA 6 videos; most hits are How to Everything (skipped by rule). Captured 438 frames (`ccgta18`, `batches/batch17-plan.json`).
- No usable look frames: `I6fxrthAffU` is a facecam talk; `jr9j9vTWStQ` (savedrop) is a subtitled podcast with story clips and a body; `d-a5lSo_VsQ` (cutekillerTV) is a Korean-UI shop tour with a big channel logo over every frame. **CC BY salon footage with menus on screen still hasn't been found**; the remaining looks may need another source.
- Guns: `s2o1mxQ7EAk` (JoeyRahmz) shows the **Mercenary LMG 6** ("assault machine gun") in a SCOOP container on the Port Vice City docks (@39 pickup, @45 stats card). It isn't in the app: add a `g` find once its chapter is known, then use those frames. `TMTyeMas66Y` (JayWayyPlays) has the Hellspawn shotgun (`g26`, pictured) and a Samasan M7 pistol in a studio storeroom (@41–43), not in the app either.
- Also CC BY, not captured: `xmHAl92fHWo` (OSgaming, Marabunta Grande Hobo, `r16` already pictured), `MMjCpdWLY-M` (Mahi Nipper .38), `PiywNTMtbKE` (DPJ, Donnie's H&L .38), `QSj-PHhwgI4` (LegacyOfSal, Casa Guardia safe, Ch 3), `_DmmiVfi0JE` (Doffy Vice, early sniper), `e1M1b9f6zcY` (DPJ, loot location).
## Done: batch 16 (4 Dec 2026, local session)
- Registered 10 stills from 5 of the 7 batch 16 videos (`ccgta17`, 418 frames): `w10` (Conspiracist Type 9 stats card, `y_HlexmUeDs` @6; its case in the bunker, `XXCSNMLzO9U` @300, also on `g12`), `w5` (Swamp Bait Akulus, `ofcW3xbv_OI` @83), `w6` + `g4` (Couch Potato Mustang pickup on the sofa, French UI, `XXCSNMLzO9U` @543), `w13` (Vatra variant stats card, French UI, @621), `w25` (Gun Nut SMS-01, `o8tYMSip_mc` @102), `w23` + `g2` (Island Poacher FF-50 at the boathouse, `rSIqsSFPrQA` @372).
- Skipped: K17 (`XXCSNMLzO9U` @571 has a subscribe overlay, @573–575 a body on the bed); Vatra underwater and combat knife (too dark); `rSIqsSFPrQA` stats card (big burnt-in captions); `_rjyx_IyWAY` at first (the gun is never named on screen), but its title names it the Chronic Vatra, so @187 went on `w13` afterwards (Nippton Games); `w34` reuses Francisco's LMG (`Jza3XbSmJIw` @131). Same push: the title button lost its default white button box (`button.brand` reset); `eJvdEt_jJIo` (Pop Star magazine, too dark, as before); `o8tYMSip_mc` house frames (bodies).
## Done: home screen, Controls page (4 Dec 2026, local session)
- Emma: "make the page boot on a homepage to choose where they are on new devices", "give controls somewhere with mechanics i might miss ... add a switch to go between playstation and xbox", "make clicking the title bring back to home also".
- **Home screen** (`#welcome`, `welcome()`): shown when a device has no saved state (`st.wNeed`), and by tapping the title or More → Backup → "Change where I am". Pick controller, chapter, then the next story mission: story missions before it are ticked, later ones unticked, other ticks kept. Also restores a backup code. Emma's old hard-coded Chapter 2 default only applies to pre-v2 saves.
- **Controls** (More → Controls, was Tips): four new groups (getting about, fighting, driving, settings) from GTABase, TheGamer, Output Lag, gtaculture, readdork, in our own words. `st.pad` = ps/xb; `padTxt()` turns "Square / X" pairs and lone PS names into the chosen pad's buttons on that page.
- Batch 16 found 7 new CC BY videos (Soiscool Mec `XXCSNMLzO9U`, Street Level Intel `rSIqsSFPrQA`, GRAVE GAMING `ofcW3xbv_OI` + `eJvdEt_jJIo`, OSgaming `o8tYMSip_mc`, Nippton `_rjyx_IyWAY`, DPJ `y_HlexmUeDs`, licences checked 4 Dec) and captured them; registration was left for the next session (usage limit). Also CC BY, for looks: `jr9j9vTWStQ` (savedrop, hair explainer), `d-a5lSo_VsQ` (salon visit), `I6fxrthAffU`.
## Done: batch 15 (4 Dec 2026, local session)
- Densely re-captured 6 known CC BY videos (`batch15-plan.json`, IndexedDB `ccgta16`, 424 frames, 4 chunks): Ammu-Nation menus (`iWlKQsFdoxY`), the LunarGaming weapon-variant showcase (`Jza3XbSmJIw`), Lucia's magazine route (`krhKsi7VkmQ`) and three salon videos. Ads were no problem with the real-click Skip.
- New pictures: `g16` and `w4` (Gil's Kalinga .50, @59), `g23` (Francisco's LMG, @131), `w33` (Throttler Verro, @152), `w8` (Guardia Brothers VF5, @101), `ml12` and look `lkLh-spiky-bun-and-framing` (`krhKsi7VkmQ` @172 the look, @300 the magazine on the rooftop counter). Variant pictures on gun rows say which variant is shown.
- Nothing new for the other shop guns or salon looks: the Ammu-Nation video only has the starter stock (all pictured already) and the salon videos show the starter menus, already used.
## Done: Chapter 3–5 walkthroughs, 100% counters, gang operations, batch 14 (4 Dec 2026, local session)
- Emma: "fill all gaps for every chapter and complete photos for all our missing items, hair, places and more ... bring more walkthrough depth ... as well as any other function we're missing that other sites offer". Mid-batch: "can you optimise work to stop being slowed down by ads, youre not skippingg".
- **Walkthroughs**: every blank story row in Chapters 3–5 now has an objective and practical tips (36 rows: Raul's Next Job, Heist Planning, all of Chapter 4's blanks, all of Chapter 5). Facts from Output Lag, finalboss, etalongame, gtafieldguide, PowerPyx, gtabay and similar, in our own words, spoiler-light (no twists or deaths).
- **100% counters**: numeric rows in More → Challenges → 100% checklist have − / number / + controls (`hcGoal`, `hcSet`, kept in `st.hcn`); a row ticks itself when the count reaches the target. 27 of 31 rows have one.
- **Gang operations list** (More → Robbery): all 39 Illegal Operations by gang (`GOPS`: number, name, gang, area, from-chapter, key valuables, safe code, way in, linked finds), tick ids `go1`–`go39`, "N of 39" header, chapter-gated (Keys/Grassrivers/Hamlet Ch 1, Kelly/Lummox/Leonard Ch 2, Vice City Ch 3: an estimate from the regions). Ticking one sets the 100% gang-operations counter (`goSync`). Facts from game-checklists, metaforge, egw.news, gta6pocket and others, in our own words; codes marked "reported" come from one source. The Ultimate Edition 40th site (PTT Youngin$ Illegal Goods Store) is left out: it doesn't count for 100%.
- **Batch 14**: 301 frames from 5 videos (`batch14-plan.json`, IndexedDB `ccgta15`, 3 chunks). The LunarGaming ones turned out to be gang-operation stealth runs (Brook Boatworks, Leonida Carrier Warehouse, a military base): no shop guns. Used: `g34` Hog Stars Garage front (TheNeonBrief `q_QLjn74o4Q` @344, new video) and the Shortstraw stand (`O5HxL0WpN0w` @338); `g33` reuses the Thirsty Wolf map (`eohh-4vQCOs` @61). Gang-op frames such as `ibfjrQE1_F4` @100 (Brooks Boatworks yard) could illustrate `go7` later.

## Done: sweep, found counts, Chapter 3 detail (4 Dec 2026, local session)
- Emma: "i want you to do all that now not a weekly sweep" (no scheduled task; she'll ask if she wants one).
- **Sweep** (news, guides and GTA 6 Wiki, 19 Nov–4 Dec): the app already had nearly every reported find. Added `g33` Ride Free H&L .38 (Biker Hideout, Thirsty Wolf) and `g34` Final Chapter Shortstraw (Hog Stars Garage, Ambrosia), both Ch 2; `c16` Starlet Motel and Delights cards (gone after Checking Out); secret `e64` (the Easter egg on the tower by Hamlet's graveyard); the second half of the Scarface egg on `g20`; Eddie Acosta's escape-without-paying route; a tip about the 30 Nov update (1.003.000); the cowboy-hat price spread ($5 vs $35) and its yard-sale spot.
- Not added: TMNT storm drain (no location), the "Terminator" NPC (sniping pedestrians; not Emma's style), datamined "player_three" (leaked files).
- **Found counts**: Collect group headers show "N of M" once anything is ticked (`grp` + `data-gids`, updated in `sync`), green when complete. Backup and the chapter-end checklist already existed.
- **Walkthroughs**: Ch 3 `Get Your Wheels`, `Send Money to Lorena`, `Encrypted Hard Drive`, `Send More Money to Lorena` filled in; `Hidden Charges` gained the three tower routes. Ch 4 left for when Emma nears it (spoiler-light; the wiki's Ch 4 coverage is thin). Still empty in Ch 3: Raul's Next Job, Heist Planning.
- Preview: another session's server holds port 8765, so `Downloads\.claude\launch.json` gained `guide-2` on 8767 and the repo's own `.claude/launch.json` now uses 8767.

## Done: project setup (4 Dec 2026, local session)
- Emma: "check demma gta repo for live". Batch 13 (`c0b8e00`) had been pushed but **no deploy run ever started**; the site still served batch 12. Started it by hand (`workflow_dispatch`), checked the live files match.
- Emma then asked whether to continue in a project and agreed to: sessions opened on the repo folder (her GTA memory note copied to that folder's memory), `.claude/launch.json` in the repo (git-ignored: Windows paths), project commands `.claude/skills/go-live` and `.claude/skills/stills-batch`, `tools/check_live.py` (pushed? deploy ran? live files match?), and this Now section.

## Done: map extras and batch 12, gun rows (4 Dec 2026, local session)
- Emma: "Can you do both, if there are improvements to be made to the map you should do them" (more map work plus more gun pictures).
- **Map**: a game-style **waypoint** (long-press the map, right-click on a computer, or Set waypoint on any pin or place card; kept in `st.wp`, with a Waypoint button to fly back and a clear button). **Search by category**: `qCat()` / `plSearch()` map words like hospital, gun shop, airport, police, petrol, hotel, marina, metro to a `PCAT` category; matching places are listed and highlighted (`.blp.hit`) whatever the filters or zoom. **Cluster bubbles** are filled with the most common pin type and ringed with the mix (conic gradient; the title lists the counts). The chip row fades at its right edge to show it scrolls.
- **Batch 12**: captured 234 frames from 5 CC BY videos (plan: `tools/video-stills/batches/batch12-plan.json`; IndexedDB `ccgta13`), sent in 3 chunks to `receiver.py --chunks`. Ads skipped with YouTube's own Skip button (real clicks at about (712, 413)).
- **6 new still entries (1 new video: Mitsos Talks Games, `8gnvXQISZs0`, Greek voice-over, no subtitles on the frames used).** Now 398 unique stills on 152 items, 78 videos.
  - Gun rows: `w18` Hillinger Heathen (Kingpin Heathen variant) and `w19` ADB FRA (Guardia Brothers variant), both from Jason's weapon locker (`QAbPzX7A84Q` @140/@142); `w22` Hillinger M306 (Black Eagle Import TMR variant in its case, `8gnvXQISZs0` @332). 20 of 40 gun rows now have a picture.
  - Find `g19` Black Eagle Import Kalinga (Ch 3): the warehouse at night, the office safe, the safe open (@368, @340, @452).
- Skipped: `dMf1RqghNR4` (GTA 6 Vanilla: big text overlays on the Ammu-Nation part); `GVQLjIa9Daw` (facecam); the rest of `ClG_cDlbjwo` 11:40–13:20 (only guns we have, plus attachments and armour); `8gnvXQISZs0` frames with dialogue subtitles or bodies (the Shrewsbury Drifter pickup at 484 s has a body beside it), and the Soldier's Combat Knife on the beach (too small). New CC BY How to Everything weapon videos (`KScZyAEfCjc`, `-DcBwcar7SU`, `9JoYNjRJRJ0`, `ZmzvorCxi58`, `IeX07xGfrdU`, `9Q_KndhAwIQ`) were not used, following the earlier rule on that channel.

## Done: game-style map (4 Dec 2026, local session)
- Emma: "Can you make the map zoom in properly like the game and icons for everything like airport, gun range etc and other markers that are useful. Make it so I can filter and unfiltered things properly and clearly".
- **Zoom**: smooth fractional zoom (`zoomSnap:0`, `zoomDelta:0.5`, gentler wheel/pinch). The detailed community map (`mt/`) is now the default style. A **Full screen** button (`data-mf="fs"`, `body.mapfs`) fills the phone; Escape, Close or leaving `#map` exits.
- **Place icons** (`PCAT`): gtadb places are sorted by `placeCat()` into airports, gun shops, hospitals, police, marinas, fire stations, gas stations, stations, hotels, shops & food, nature and landmarks. Each has a colour, a glyph from `MGL` and a `minZoom`, so the busy ones only appear when you zoom in (like the game's radar). `renderPlaces()` draws only what's in view, max 450. The five useful ones are on by default (`PC_DEF`); state is `st.mapf.pc`.
- **Pin glyphs**: shop pins use `KGL` (Ammu-Nation, mods, Pay 'n' Spray, clothes, hair, tattoos…) and activity pins use `AGL` (gym, shooting range, racing, drones, golf…). Shooting ranges are activity pins: gtadb has none as places.
- **Filtering**: a chip row under the search (Show all / Hide all, then one `.mtg` chip per pin type and place category, `aria-pressed`). The Filters sheet has a "Places on the map" section with All on / All off and an icon pin key.
- **Bug fix**: the generic click handler matched `body[data-sub]`, so any tap with no handler (for example a map icon) jumped to Looks. It now ignores `document.body` and `<html>`.

## Done: batch 11, gun rows (3 Dec 2026, very late, local session)
- Emma: "Yes, keep going" (a batch aimed at the guns still without pictures).
- Captured 787 frames from 9 CC BY videos (plan: `tools/video-stills/batches/batch11-plan.json`; IndexedDB `ccgta12`), sent in 8 chunks of 100 from `robots.txt` to `receiver.py --chunks`. The long Portuguese walkthrough threw a mid-roll ad every ten or so seeks; each was skipped with YouTube's own Skip button (a real click: the capture script's JS click on it doesn't register; the button sat at about (714, 415) in the seed tab).
- **6 new still entries from 3 videos (2 new: GameResource, Jay 1224 Jay).** Now 392 unique stills on 148 items, 77 videos; packs `op/y0–y20.json` + `op/yt0–yt2.json`.
  - Gun stats rows that had no picture: `w21` Hawk & Little Mediator (Ammu-Nation menu, GameResource), `w17` Kozlov Hind (Jason's weapon locker, Jay 1224 Jay), `w24` FF-SR (a variant in Progress → Weapons → Variants, LunarGaming). Extra shots for `w28` Moreland 850 (suppressed), `w7` Nipper .38 (Assassin variant) and `w14` Duke 556 (Cockroach Xtreme variant), all from the same weapon locker. 17 of 40 gun rows now have a picture.
- Skipped: the GameResource Moreland 850 menu frame and the Portuguese Ammu-Nation menu (`I9hx_krFBW0`) because of burnt-in dialogue subtitles; the rest of `I9hx_krFBW0` (story and car customising); `LlJl71XS2Mg` (a montage with trailer clips, other creators' footage and a facecam); `rSIqsSFPrQA` (heavy caption overlays); `NUYMeHSRurQ` and most of `XXCSNMLzO9U` (dark, bodies, or the gun only as a tiny wheel icon; the French Black Eagle M306 pickup at 417 s is readable but too dark); `gsY2nRA_rBo` (practice range, no gun names).

## Done: batch 10, accurate icons (3 Dec 2026, late night, local session)
- Emma: "Make sure everything now has an accurate in game image of what it's describing".
- **Icon accuracy.** `iconPic` now skips pictures that only show the way to an item (`ICONSKIP`: `g8 g9 g11 g17 g18 g20 g21 g26 g32 v6 c2`, which show a route, a map, a portrait or a generic motel) and uses `ICONKEY` to pick the frame that shows the thing itself (`g3 g10 g27 g28 s4 s8 v32`). Those items fall back to the drawing until a real shot of the item exists; their pictures still open from the card.
- Captured 845 frames from 26 CC BY videos (plan: `tools/video-stills/batches/batch10-plan.json`; IndexedDB `ccgta11`). **The single 140 MB POST crashed the tab's renderer**; the frames were safe in IndexedDB and went across in 9 POSTs of 100 from `https://www.youtube.com/robots.txt`. `receiver.py` now has a `--chunks <folder>` mode for this (see its header).
- **22 new still entries from 15 videos (11 new videos).** Now 386 unique stills on 143 items, 75 videos; packs `op/y0–y19.json` + `op/yt0–yt2.json`. New creators: OSgaming9134, RiosGTAstate, Turbo Bobby.
  - Car stats rows that had only an outline: `d2` Comet S2, `d4` Itali RSX, `d5` Zorrusso, `d6` '64 Mamba GT, `d8` '88 Comet, `d9` Dominator, `d13` '95 Impaler SZ (police version), `d15` '32 Hustler, `d18` Growler, `d19` Sultan. 19 of 23 rows now show the car; still outlines: `d10` '90 Elegy (its find only has route shots), `d12` '80 Impaler, `d16` Kamacho, `d22` Alvino V1.
  - Gun stats: `w14` Duke 556 and `w20` Wortham W-14 (Ammu-Nation menu, Nippton Games), `w26` SM-69 (OSgaming9134); finds `g3` Scrapper VF5C and `g10` Cruel Huntsman's SM-69 now show the gun itself. 14 of 40 gun rows have a picture.
  - Looks: Jason hair Straight Side Part and Crew Cut, beards Medium Growth and Smart Stubble (Barnacle Beauties); Lucia Straight High Ponytail, Long Straight Ponytail and Subtle Natural makeup (Pearl House). All from H4Community's menu walkthroughs, with the style name on screen.
- Skipped: the four How to Everything tier lists (`s7n3VmCSQ_k`, `tRHH302QXnI`, `6QHMtaZ5mik`, `2PhJ-Es-UGE`: general driving b-roll, no guns); `oLnYCuMJ37s` (no knives in the sampled frames); `hYiv3y_fNVw` (facecam); `IlBzhisvTaY`, `S4SitYF1GUQ`, `SGckiglGvS8`, `1NG6f_C6u2Q`, `_rjyx_IyWAY` (unique-gun runs: dark, bodies, or the gun too small to read); the Ammu-Nation intro talk in `iWlKQsFdoxY` (dialogue scene); Lucia frames with dialogue subtitles; the Mamba and Sultan frames with a knocked-out guard or body on the ground; `ZQmh9T2eG8E`'s real-world car photos.

## Done: batch 9 and real-picture icons (3 Dec 2026, night, local session)
- Emma: "Get everything into the main branch ... I want icons showing hair, weapon and other things in the app to show the screenshot and not our own drawings. Real images."
- **Icons now use real pictures.** `iconPic(...ids)` in `index.html` picks an item's last picture that isn't a map shot (captions starting "Map"), so Emma's own screenshots win. Used by `colArt` (Collect card icons: finds, guns, cars, magazine looks) and `silo` (Gun stats / Car stats rows). Drawings and silhouettes remain only where an item has no picture yet. Looks and shop cards already preferred pictures (`lkPic`, `shPic`). At Ch 2: 50 of 82 Collect cards show a picture; 10 of 40 gun stat rows.
- Captured 275 frames from 9 CC BY videos (plan: `tools/video-stills/batches/batch9-plan.json`; IndexedDB `ccgta10`). No ads needed skipping.
- **7 new still entries from 4 videos.** Now 365 unique stills on 123 items, 64 videos. New creators: DPJ, DEATHSHOT GAMING.
  - `g25`: an Ammu-Nation from outside and its weapon locker (DPJ).
  - `c13` Jason meditating; `c9` the WAiNK app on the phone (TheNeonBrief).
  - `v1` '82 Canis Crawler (DEATHSHOT GAMING, Daily Driver).
  - `v2` Highwayman Sanchez, two frames (DEATHSHOT GAMING, Twist Wrist, Smash, Grab).
- Dropped after capture: DPJ's in-game store cards for the Ultimate weapons, Sara's salon, One-Eyed Willie's and Rideout (they repeat Rockstar's official pictures already on `g25`, `s3`, `m7`), and the store cards for later-chapter items.
- Skipped: `LoxdTjTyf-4` (Veteran Hunted) and `ISRGFCdFXk0` (Hyde Island): only driving in the frames, no weapon; `1Pv3EUjG9tk` (Korean subtitles burnt into every frame); `TEagTUFCcSY` and `0_PEAFvmunk` (guide text over the footage; a body in the stunt video's shop robbery).

## Done: batch 8 (3 Dec 2026, late evening, local session)
- Emma: "keep going". Targeted Ch 1–2 finds with no pictures (found with a script that lists `COL` items not passed to `addTo`; it misses official pictures set elsewhere, e.g. `v4` already had `bug1–4`).
- Captured 213 frames from 8 CC BY videos (plan: `tools/video-stills/batches/batch8-plan.json`; IndexedDB `ccgta9`), POSTed to `receiver.py`. No ads needed skipping.
- **8 new still entries from 4 videos.** Now 358 unique stills on 118 items, 60 videos; a new full pack `op/y18.json`. New creators: Hermano Gamer BR, MoneyGlitchGod, Dead Man Downunder.
  - `v6` Drift Elegy: map marker on the paddock workshop at Gellhorn International Raceway, and the workshop (TheNeonBrief; caption text sits at the bottom of these frames).
  - `g14` Kingfishers W-22: map of the island, the fishing shack, the weapon case on the counter (Hermano Gamer BR, Portuguese UI).
  - `g21` Stoner K17 MCD: map north of Ambrosia and the Room 115 door (MoneyGlitchGod: a small facecam sits in the bottom-left corner).
  - `v4` '67 Dominator buggy at the motel (Dead Man Downunder).
- Skipped: `4YjM053SFR0` (bodies in most frames); `LFXcsGNwPck` (its garage names don't match the app's `p*` garages, apart from 7th Avenue which already has a picture); `0NHfzal89k4` and the Delights card in `V6aR_Tpdp5o` (adult card art); `1lymltCSUHE` (large facecam); the rest of `V6aR_Tpdp5o` (story scenes, end-of-chapter map text).

## Done: batch 7 (3 Dec 2026, late evening, local session)
- Emma asked to keep adding photos. Captured 359 frames from 11 CC BY videos (plan: `tools/video-stills/batches/batch7-plan.json`; IndexedDB `ccgta8`), POSTed to `receiver.py` (no Save click). Skip was pressed by hand when YouTube's own skipper didn't.
- **8 new still entries from 5 videos.** The app now has 350 unique stills on 114 items (56 videos, still in `op/y0–y17.json` + `op/yt0–yt2.json`). New creator: Lionka Meow.
  - Looks: Jason beard Light Growth and hair colour Blonde Balayage (Barnacle Beauties menu, DEATHSHOT GAMING).
  - `c11` Kenton's treasures: a wreck dive with the site counter, and the pick-up prompt (Nippton Games).
  - `g13` Turnt Nipper .38: taking it from the crashed ultralight.
  - `v28` Free helicopters and planes: the Buzzard helipad west of Port Gellhorn (map + pad).
  - `o5` Vice Auto Customs: the workshop under the overpass (Ch 3, hidden at Ch 2).
- Skipped: `jr9j9vTWStQ` (a compilation with podcast footage and story spoilers); `UISQUeH9KxY` (Just Moved In mission walkthrough); `d-a5lSo_VsQ` (same tasks as `QFy-rzdnF50`, with a channel watermark and Korean UI); Mammatus, Duster and Volatus videos (`ugZetANGMmE`, `CLcCz93fYJ0`, `ErttmYJfID0`: no frame shows where the aircraft is; the Volatus is on a Vice City rooftop); the rest of `QFy-rzdnF50` (Jason's Chapter 1 errands; the jeweller has no app entry); the other `yawJ_axP9QQ` frames (caption text over the picture).
- Checked at 420 px: Light Growth shows its picture, the lightbox says "Video still: DEATHSHOT GAMING (CC BY)", Kenton's treasures shows the two new thumbs, no console errors.

## Done: batch 6 (3 Dec 2026, evening, local session)
- Emma asked (from her phone) for dark mode by default and more in-game pictures. Dark mode ("Night") is now the default theme (commit ff655a4).
- Captured 437 frames from 16 CC BY videos (plan: `tools/video-stills/batches/batch6-plan.json`; IndexedDB `ccgta7`). **No Save click needed:** the frames were POSTed to `tools/video-stills/receiver.py` on 127.0.0.1:8777, so nothing went to Emma's Downloads. Skip was pressed by hand on 6 ads.
- **57 new still entries from 11 videos.** The app now has 342 unique stills on 110 items (`op/y0–y17.json` + `op/yt0–yt2.json`, 51 videos). New creators: DEATHSHOT GAMING, H4Community, Nippton Games, Ftug - No Copyright Gameplay.
  - **First real hair pictures in Looks**: Lucia `Lh` Wavy Topknot, Braided Cornrows, Straight Classic, Short Straight Ponytail, Wavy Ponytail, Sleek Bun, Straight Bob; makeup Soft Dewy Neutral, Subtle Sunkissed. Jason `Jh` Caesar Cut, Straight Quiff, Messy Fringe Side Swept, Shaggy Side Fringe, Long Slick Back, Wavy Slick Back, Buzz Cut; beards Heavy Growth, Untrimmed Growth, Chevron Mustache, 5 O'Clock Shadow, Heavy Stubble, Short Stubble, Shaped Stubble; colours Vivid Copper Brown, Intense Light Blonde.
  - **Salons**: `hs17` Pearl House (Emma's next mission, New Look), `hs1` Barnacle Beauties; `s1` Story looks.
  - **Shops**: `ks67` Bargain World, `ks42` Key Lento Kahuna, `ks38` Ferruccio Tucci and `ks28` Alpha Sports in Waning Sands (Ch 3, hidden at Ch 2), `xs11` Freedom Tattoo, `n2` Chuck's Tackle & Shot, `o2` Capri Classic.
  - **Guns** at Chuck's: `w2` Girardi ES9, `w30` Shrewsbury Hobo, `w27` Laird 350.
  - **Garages**: `p2`, `p3`, `p5`, `p6` Real Estate app listings. TheNeonBrief's video shows 7th Avenue at $15,000 and Wyatt Motors at $27,000; the app says $12,000 and $21,600 (Mitchel $5,000 vs $4,000, Bonita Court $42,500 vs $34,000). Not changed: check which is right before editing Emma's data.
- Skipped: every How to Everything video (the Port Gellhorn encounters one is guide text over unrelated footage); `d4toGT7dV_s` (a compilation of other creators' footage); `msob5VusYMo` (facecam over every frame); `LMfR_bdjBXo` (a money-glitch advert over every frame; it shows `e42`); `eJvdEt_jJIo` (too dark, nothing new); `SuKeFq9dYUk` (wardrobe only); the Dodge Charger maps (zoomed out).
- Checked at 420 px: looks and shop sheets show the pictures, the lightbox says "Video still: H4Community (CC BY)", no console errors, Ch 3 branches stay hidden at Ch 2.

## Cloud session, 3 Dec 2026 (latest): clothes, tattoos and wiki pictures
Emma asked for clothes and tattoos as well as hair, and pictures for the other places that have none. The session was a cloud one (no built-in browser), so no video stills were captured; everything below is ready for the local batch 5 session.
- **More → Looks → Clothes / Tattoos** (new tabs): one card per clothes brand or tattoo studio from `STY`, showing only branches open in Emma's chapter (at Ch 2: 9 clothes shops, 3 studios; later ones are counted, not named). The card shows a real picture when a reachable branch has one, else a hanger / tattoo-machine drawing. The sheet lists each branch with Map and **Add photo**, plus every picture. Page title is now "Looks: hair, clothes, tattoos".
- **Look sheet:** a real picture now shows large (drawing only as fallback), the note says "In-game pictures…" instead of "Drawing based on the name…", card thumbnails use the small pack, and `nameOf` knows look ids, so the lightbox shows the look's name.
- **GTA 6 Wiki:** 65 of the 75 pictures in `tools/gta6wiki-missing.json` added to their own wiki pages (bars, cafés, car washes, gyms, gas stations, convenience stores, street food, golf, book swaps, 1010 murals, Ammu-Nation, Peewee's billboards, mission step pictures). New packs `op/w21–w23.json` + `op/wt5.json`; they inherit the page's chapter gating. The 10 character portraits with no page in the app are left out (no known chapter).
- **Batch 5 candidates:** 27 more CC BY videos (licence line seen 3 Dec 2026): 12 clothes, 4 tattoos, 6 shops (gun stores, mod shops, Pay 'n' Spray), 5 gaps (1010 murals, Pounders cards, safehouses, Port Gellhorn missing persons, Everygreen Mall). 56 in all.
- **`tools/coverage.js`** now also lists shops with no picture (clothes 63 of 67, tattoos 9 of 11, salons 15 of 18, gun shops 19 of 24, mod shops 8 of 14, Pay 'n' Spray 19 of 19).
- `docs/NEXT-SESSION-PROMPT.md` updated with the clothes/tattoos/shops step.

## Cloud session, 3 Dec 2026 (late)
- **Next local session: paste `docs/NEXT-SESSION-PROMPT.md`.** It sets up stills batch 5 (hairstyles and the items with no pictures).
- YouTube shows a cloud container "Sign in to confirm you're not a bot", so captures **must** run locally. Search pages still work from the cloud: 29 licence-checked candidates are in `tools/video-stills/batches/batch5-candidates.json`.
- New `tools/coverage.js` writes `docs/COVERAGE.md`: 160 of 221 finds, secrets and encounters have no pictures, and 0 of 414 salon looks have a real picture.
- The 18 secret-hairstyle stills (s7) are now also attached to their magazine items: ml3, ml5, ml7, ml8, ml10 and ml15. Each magazine look's sheet in More → Looks shows them under "Unlock it first", gated by the magazine's chapter.
- The Now card shows the next mission's GTA 6 Wiki route picture.
- Emma confirmed that MeowDB/NiaDB gave permission for the looks data (noted in CLAUDE.md). She will take console screenshots in the salon during New Look; the packing tool for them (`pack_own.py`, PLAN.md Phase 1.1) isn't written yet.
- `tools/gta6wiki-missing.json`: 75 GTA 6 Wiki pictures not in the app yet.

## How the last session worked
A **local** Claude Code session in Emma's Claude desktop app, with the repo cloned to `C:\Users\Emma\Downloads\Demma-GTA` and the built-in browser (`Claude_Browser` tools). This works; use the same setup for any further stills work. A cloud session can't reach the built-in browser or Emma's Downloads.

Windows notes for this machine:
- Python 3.12 is installed per-user at `%LOCALAPPDATA%\Programs\Python\Python312\python.exe` (not on PATH; `python`/`python3` hit the Microsoft Store stub). Pillow is installed into it.
- Run the stills scripts with `-I -X utf8`, e.g. `python.exe -I -X utf8 tools\video-stills\build_stills.py --frames <dir>`. Without `-X utf8` Python reads `stills.json` as cp1252 and mangles the en dashes in titles.
- To preview the app, `C:\Users\Emma\Downloads\.claude\launch.json` has a `guide` server (http.server on port 8765 serving the repo). It sits outside the repo on purpose.

## Done: batch 5 (3 Dec 2026, late night)
- Emma asked for more pictures of guns, hair, clothes and more. Captured 384 frames from 15 new CC BY videos (plan: `tools/video-stills/batches/batch5-plan.json`; IndexedDB `ccgta6`; file `gta-cc-frames-6.json` in Emma's Downloads). Skip was pressed by hand when YouTube ignored the script's click.
- **99 new still entries from 11 videos.** The app now has 286 unique stills on 68 items (`op/y0–y15.json` + `op/yt0–yt1.json`). New creators in the credits: GRAVE GAMING, JayWayyPlays, friiezaagaming.
  - **Hair and makeup**: 14 of Lucia's magazine looks now have their own pictures. Eight makeup sets come from DPJ's guide (`ml1`, `ml2`, `ml4`, `ml6`, `ml9`, `ml11`, `ml13`, `ml14`). The batch 1 and 4 hairstyle stills are now also on `ml3`, `ml5`, `ml7`, `ml8`, `ml10` and `ml15`.
  - **Fixed `ml5`** (Black Ear Web Buzz Cut): the map and pickup frames show it's in Mariana County (Palmetto Ave), not Vice-Dale, so its chapter is now 1.
  - **Guns**:
    - `g3` Scrapper VF5C (4) and `g8` Martha's 1992 (2);
    - more for `g9`, `g1`, `g28` (Throttler Vero map) and `e63` (car park and towers);
    - new `g30` Kingfishers Akulus (Ch 1), `g31` Low Point Nipper .38 (Lucia's lost pistol, Ch 3) and `g32` Marabunta Grande KZ-59 (Nova Auto Junkyard, Ch 1; also on `r17`).
  - **Clothes**: `e33` cowboy hat yard sale (4; the price in the video is $5, so the text now says about $5); new `s8` tactical gear (Phil's Ammu-Nation, Quickscope; Ch 3).
  - **Cars**: new `v32` Jason's own rides after Chapter 1 (Ganado, Enduro, boat, kayak; Ch 2).
  - Shop `n24` Rusty Willis Jr. lists its exclusive, the Firebreak SM-69.
- Checked at 420 px: all 80 new pictures decode, no console errors, Chapter 3 items stay hidden at Chapter 2, and the lightbox shows "Video still: DPJ (CC BY)".

## Done: wrap-up (3 Dec 2026, night)
- Reviewed every frame left over from batches 3 and 4 and every picture in Emma's Downloads. **Nothing usable is left to go in.**
- Added the last 8 stills from `O5HxL0WpN0w` (LunarGaming):
  - `g28` is renamed "Shotguns outside Vice City" and gains the Watcher Pro Moreland 850 (Tactical Outlet Guns, Belville: map and listing) and the Woodhatch Longshot (Woodhatch, Capri: map and listing). It now has 11 stills.
  - New `g29` "Shotguns: Vice City" (Ch 3, 4 stills): the Bruiser Super400 at Vice City Gun & Pawn, Rockridge, and the Backdoor Hobo at Zenon's Pawn Shop, La Perle.
  - Shop `n5` Woodhatch now lists its exclusive, the Woodhatch Longshot.
- The app now has 206 unique stills on 45 items (`op/y0–y11.json` + `op/yt0–yt1.json`). The audit is clean. Checked at 420 px: the new pictures decode, and the lightbox shows "11 of 11" and "Video still: LunarGaming (CC BY)".
- Wrote `docs/TAKEOVER-PLAN.md` for the next instance.

## Done: batch 4 (3 Dec 2026, night)
- Captured 152 frames from 5 CC BY videos (plan: `tools/video-stills/batches/batch4-plan.json`; IndexedDB `ccgta5`; file `gta-cc-frames-5.json` in Emma's Downloads). Three of the videos had been used lightly in batch 1, so `make_plan.py` gained a `ranges` option to sample only the unused chapters.
- **Ads:** YouTube sometimes ignored the script's own click on Skip this time, so Skip was pressed with the browser's click tool instead. How is in `docs/VIDEO-STILLS.md`.
- **31 new still entries.** The app now has 198 unique stills on 44 items (`op/y0–y10.json` + `op/yt0–yt1.json`).
  - s7 Secret Lucia hairstyles: map, door and magazine for Ear Web Buzz Cut, Rose High Twin Buns (Room 05), Floral Bun & Wavy Framing and Pixie Cut (14).
  - **Fixed a batch 1 caption:** the 0:50 map in `krhKsi7VkmQ` was labelled Spiky Bun & Framing because the creator's on-screen title says so. The magazine picked up there is the Ear Web Buzz Cut, so the caption now says that.
  - r15 Kingfisher's motel tiger (3), r18 Assassin Nipper wreck (2), e18 Giant crab + g11 Crabshack (boardwalk, door keypad; plus safe and jet ski for e18), e6 President's bunker trail (memorial, Sharktooth Island, black site hatch; 6).
- Checked at 420 px: no console errors; all 396 images decode; Giant crab lightbox shows "1 of 4" and "Video still: LunarGaming (CC BY)".
- Not added, for later: Buntosaurus Bat (Dino Golf adventure golf and batting cages, `8BBr9KQB-7Q` ~6:31) and the Badger R&D Tower sniper, parachute and Delights Dancers card (`6NuvCYycfJ8` ~5:15): no app item, and the maps don't pin the spot. The Marabunta Grande KZ-59 (`8BBr9KQB-7Q` ~1:09) has the same problem. The cash-stash segment of `6NuvCYycfJ8` shows bodies, so skip it.
- More CC BY videos found but not used yet: `FeZgt7pZ7NI` (rest of Randy's wish list), `ugQIeaJ-m78` (F&F Charger), `d4toGT7dV_s` (Grand Theft Auto Clips, 18 cars: check it's their own footage), `Jza3XbSmJIw` (best weapons), `_bM4rxLlmp8` (safe codes), `-yc3MdLMPRU` (6 more SCOOP cars).

## Done: batch 3 (3 Dec 2026, late evening)
- Captured 254 frames from 14 CC BY videos (plan: `tools/video-stills/batches/batch3-plan.json`; IndexedDB `ccgta4`; file `gta-cc-frames-4.json` in Emma's Downloads). 83 "Skip ad" presses, no timeouts.
- **Ads:** Emma asked that capture press YouTube's own **Skip ad** button whenever it's offered. `capture.template.js` now does this itself; nothing is muted, sped up or blocked. If YouTube's cookie dialog blocks playback, choose **Reject all**. Both are in `docs/VIDEO-STILLS.md`. (The skip counter over-counts a little: it ticks once a second while the button is still showing.)
- **81 new still entries** from 11 of those videos (licence line checked on each page, 3 Dec 2026). The app now has 169 unique stills on 40 items in `op/y0–y9.json` + `op/yt0–yt1.json`. Credits now also list EverythingGaming and Dead Man Downunder.
  - Existing items: e15 Thrax (map of each of the 10 No Flusher tags, a tag, the HQ keypad), e12 Applesauce Bobcat barn (5), e32 + g26 Satan's garage (3 each), e3 missing persons start (3), e36 Cursed Knife route (4), g1 Gutterball (2), r16 Marabunta Grande Hobo storage building (2), r19 Smuggler's boat (2), e14 Capri Cops cage (1), v13 Royal Ruby Emerus (3), v24 + e53 Penumbra/Eclipse garage (2 each), v25 boxed-in SCOOP container (2).
  - New items in `COL`:
    - `g28` Shotguns around Port Gellhorn and the north, Ch 2, 7 stills.
    - `v29` More supercars: Vice City, Ch 3, 6 stills.
    - `v30` Toppers, Ch 2, 12 stills.
    - `v31` Donks: Vice City, Ch 3, 10 stills.
- Checked at 420 px: no console errors; at Chapter 2 the Collect list hides v29/v31 and shows g28/v30; lightbox shows caption and "Video still: LunarGaming (CC BY)"; all 338 images (full + thumbs) decode. Search lists later-chapter finds with a "From Ch 3" label; that was already how search worked.
- Skipped: `PiywNTMtbKE` (Donnie's revolver is mission content), `MMjCpdWLY-M` (Mahi Nipper is already in the shop list, n2), `5DseNL71Wro` (mostly Moses' garage; no usable map), the Satan boss fight, the "Final Chapter Shortstraw" shotgun, and the Fast & Furious maps that only show a zoomed-out cursor. The Vice City shop shotguns (Woodhatch Longshot, Watcher Pro, Bruiser, Backdoor Hobo, Nitepower, San4San, Unpacked Comshot, Hostile Super400) have frames in the batch but weren't added. Their exact spots weren't clear enough.
- Possible data clash to look at: `v24` (Maibatsu '97 Penumbra FF) and `e53` (Fast and Furious Eclipse) look like the same car.

## Done: batch 2
- **Batch 2 is used up.** The 299 frames had already been saved to Emma's Downloads as `gta-cc-frames-2.json` (and an identical copy, `gta-cc-frames-3.json`), so nothing was re-captured. The IndexedDB `ccgta2` is gone and isn't needed.
- **56 new stills** from 9 CC BY videos (licence line checked on each video's own page on 3 Dec 2026). The app now has 93 stills on 23 items in `op/y0–y5.json` + `op/yt0.json`. Credits paragraph regenerated (DPJ, LunarGaming, TheNeonBrief, WILIscredia).
  - Existing items: e63 sniper nests (4), e52 Dexter's apartment (3, two shared with r31), g20 Little Friend (2), e26 Ambrosia UFO house (1), e30 Gliding Man fire tower (1).
  - New items in `COL`:
    - `v25` SCOOP container cars (17), Ch 3, 16 stills (where each container stands).
    - `v26` Hot rods and choppers (outside Vice City), Ch 2, 11 map stills.
    - `v27` Hot rods and choppers: Vice City, Ch 3, 5 map stills.
    - `v28` Free helicopters and planes, Ch 2, 6 stills.
    - `g27` Keys and Grassrivers: hidden guns and cars, Ch 1, 7 stills.
- Checked at 420 px: no console errors; Chapter 3 items stay hidden on Emma's Chapter 2 view; lightbox shows caption and "Video still: <creator> (CC BY)"; all 93 stills decode from the packs.

## Skipped on purpose
- `pswoO1qeYM0`, `tzCkxqF9tI0`, `qRmenbse_Jc` (How to Everything): they're screen recordings of PowerPyx, Push Square and Sportskeeda pages (PowerPyx watermark visible). The uploader's CC licence can't cover those sites' images, and CLAUDE.md rules out commercial-guide images. Don't use them.
- `XkcuU4m4GdY` (DPJ, Ultimate Edition bonuses): mostly menu art, no useful "where" frames. `e1M1b9f6zcY`, `gZ_RtKLzs3Y` (DPJ): no matching item; the GT-R could become a new item later (frames 79, 136, 192).
- Frames showing bodies, story scenes, other people's dialogue or later-chapter prompts were left out.

## Open
1. **Emma's Downloads** has leftover files she can delete: `gta-cc-frames.json`, `gta-cc-frames-2.json`, `gta-cc-frames-3.json`, `gta-cc-frames-4.json`, `gta-cc-frames-5.json`, `gta-cc-frames-6.json` (all used), plus the test pictures `cc-test-0XJyw.jpg`, `ccgta.jpg` and `ccgta-CdYIk_8AEC8-*.jpg` (0025, 0031, 0039, 0049, 0054, 0070). Claude doesn't delete there.
2. **GitHub only from now on.** Emma decided on 3 Dec 2026 not to update the Claude artifact copy any more (its 512-file limit can't take more pictures). It stays at its last version, without batch 2. Work only on this repo; see "Where the app lives" in CLAUDE.md.
3. **Not yet checked in the app:** whether the encounter `r31` displays its two pictures (they're wired with `addTo`, as for e52).
4. **Waiting on Emma:** her hand-saved GTA Wiki pages (Official Screenshots page and the Trailer screenshots category). Add those images with a link back to each picture's page.
5. **Waiting on a reply:** gta6database's answer to Emma's permission request. Nothing from that site until then.
6. **Offered, not answered:** a weekly scheduled update sweep.
7. Ideas for batch 5 are in `docs/TAKEOVER-PLAN.md` §6. The Vice City shop shotguns from batch 3 are now in (`g28`, `g29`); Nitepower stays out because its frames show neither a shop name nor a map.

Emma is in Chapter 2; her next mission is "New Look".

## Done: batch 13, gun rows (4 Dec 2026, local session)
- Added stills: w3 Duke 1922 (UPFvLA2StJ4@682), w15 VF-G1 (eIYVCeCUjRA@205), w16 KZ-59 (eIYVCeCUjRA@105, VTifCMTOgg0@958), w36 H-AT (UPFvLA2StJ4@122). Now 403 stills on 156 items.
- New CC BY videos: GAMERLLIL Games (corner logo kept, it's their attribution), HadesPlays, Dampfdödel.
- Skipped: t6PpuYSDTEQ (overlays), gMimQFx-ETM (trailer art, real guns), s2o1mxQ7EAk (subscribe overlay), QsZW1Dj6lGw and Nfe6L_5sNfo (facecams).
- Pushed in a hurry (Emma near her usage limit): the 420 px app check and TAKEOVER-PLAN counts were not updated. Next batch names: ccgta15 / gta-cc-frames-15.json. Gun rows still missing: w1 w4 w8 w9 w11 w12 w13 w23 w29 w31–w35 w37–w40.

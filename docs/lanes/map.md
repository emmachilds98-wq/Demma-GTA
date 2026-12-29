# Lane: Add missing map spots and fix pins

**Start here (28 Dec 2026)**: the queue is `docs/UPGRADE-PLAN.md` (item 6 is the map); sources are in `docs/SOURCES.md`.

**Owns**: `data/map.js`, `docs/pins-sources.json`, `docs/PIN-CHECKS.md`, location rows in `docs/CONFLICTS.md`, `mt/`, `pt/`, `tools/map-icons/`

**Branch and PR**: `claude/project-thread-u72lq0` (PR link in the first Progress line)

**Plan (wave 5, 7 Dec 2026)**: Verify pins toward exact (ACCURACY §4: landmark, two maps within ~50 m, or a still; never call one-map spots exact); EV chargers `ev` and street food `sf` second sources; missing spots from allowed maps; `cp` chapters (Rusty Anchor merch, Donnie's hat); 42 dashed rings.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 29 Dec 2026: `rw` layer (Randy's cars, 32 spots near his showroom) and Quest maps tab. Exact: Status Auto, NINE1NINE, Marlin Motors, Gallivanter (gtadb) and the showroom (two maps); the rest are one map. Next: second sources for the rest.
- PR: https://github.com/emmachilds98-wq/Demma-GTA/pull/59
- 7 Dec 23:10 UTC, batch 1: Open GTA 6 Map sync b281536 → 0ff2177: 303 new find spots appended (dashed), 55 flamingos moved hp → cf, 3 corrected spots (card → loot box, Great Uncle Sam card moved, Shrooms removed), uv99 ring 40 m; inventory moved rows; PIN-CHECKS wave 5 section. check_accuracy 0, smoke 0. Next: batch 2, verify dashed pins against the GTA VI Field Guide map (built-in browser on Emma's PC) and make two-map matches exact.
- 7 Dec 23:30 UTC, batch 2: 65 dashed layer spots exact (Field Guide dot is the same thing or the named place within 50 m; list in PIN-CHECKS). check_accuracy 0, smoke 0, regress 420: 236/237, the one fail (pin sheet "tapped pin above the sheet", 298 vs 293) also fails on main, so not from this lane. Next: batch 3, 95 new random events + 28 easter eggs from the sync as leads, name-matched to ENC/SECRETS.
- 7 Dec 23:45 UTC, batch 3: 127 new encounter/easter-egg/side-mission spots in `rl` as dashed leads, 30 linked to their cards with chapters (PIN-CHECKS). check_accuracy 0 at Ch 1 and Ch 2, smoke 0. Next: second sources for `ev`/`sf` (only 13/20 near any Field Guide dot, none the same thing) and the unlinked leads; then re-sync Open GTA 6 Map after its next update.

## Handover, 9 Dec 2026 (pins thread)
**Counts (Ch 2):** 372 exact item pins, 111 dashed; layer spots about 590 exact of 6,450 (most still one-map rings). Random events, encounters and similar are areas by nature.

**Exact-pin rules in use** (ACCURACY §4 plus):
- `landmark`: the item's own name or card says it is AT a same-name gtadb place (GPL) within about 40 m. "Near" is not enough; generic names (bridge, bus stop, gas station) don't count.
- `twosrc`: a second independent map agrees. A MapGenie spot of the same item counts only if it is 4 to 40 m from ours (50 m for item pins). **Copy test:** if the second map is within 0 to 3 m, treat it as a copy of Open GTA 6 Map and don't promote. MapGenie mirrors Open GTA 6 Map for EV chargers, ATMs, hoops, arcades, murals, labs, fishing, under-the-bridge, jumps and magazines; it is independent for flamingos, doubloons, Kenton's treasures, watches, style/tattoo magazines, unique weapons and cars.
- Record each exact pin in `docs/pins-sources.json` (item pins) and set `"twosrc"`/`"landmark"` as the how tag on layer points (r = 0).

**Sources tried:** Open GTA 6 Map (base, one source), gtadb landmarks (GPL), Field Guide dots (all 696 compared, nothing more), MapGenie (calibrated on 23 WAiNK landmarks, max 2 m: x = 23330.46*lng + 1.946*lat + 12605.24; y = 0.636*lng + 23310.34*lat - 15590.68; read in the built-in browser with `window.mapData.locations`, positions only), LootMapped (copy of Open GTA 6 Map, no use), GTABase map (data scrambled, map object hidden: not used), MapLibre/other GitHub fan maps (all load Open GTA 6 Map or gtadb: no use), `vicecompass` (installer pipes a script into PowerShell: don't use).

**Walkthrough places:** `docs/WALK-PLACES.md` has coordinates for 12 places and the list no source has.

**Next steps:** (1) Turn `tools/video-stills/landmarks.json` entries marked placeable into exact pins when a note names the spot itself (none did on 9 Dec). (2) Remaining dashed item pins: check `r79`, `r55`, `r109`, `mj3`, `ml11`, `ml13`, `mt4`, `mj7` (MapGenie disagrees by 57 to 140 m or names it differently; settle in CONFLICTS). (3) Tried 9 Dec and ruled out: collectible cards (`cd`): MapGenie's card spots match ours by name within 0 to 3 m (copy of Open GTA 6 Map), and the free weapon pickups (`wp`) have no MapGenie category (it only lists unique weapon variants). Nothing left to promote from MapGenie. (4) A still or Emma's game settles any pin on its own.

**New source found 9 Dec 2026: MapMaster** (mapmaster.io/games/grand-theft-auto-6, guide pages by category, e.g. `/guides/Random%20Event`). The guide page's HTML carries `locations` with name, description, `lat`, `lng` and a map slug (428 random events across the county maps, own survey: "every scene we have stood in gets a pin"). Each map slug has its own lat/lng frame: fit an affine map per slug on 5+ named pairs (the Mariana County frame: x = 13037.58*lng + 25.33*lat + 8114.52, y = -76.30*lng + 12942.05*lat - 16608.22, max error 6 m on 5 legendary-weapon spots). Independence test passed on Mariana (same-event spots 4 to 32 m from ours, not 0 to 3 m). Used for `r99`, `r80` and the two mini-golf spots. **Next:** calibrate the other slugs (Kelly, Lummox, Keys, Grassrivers, Vice City), then match same-named events within 4 to 40 m; most of our `rl` leads and `re` spots have a same-named MapMaster event. Read pages with Firecrawl (rawHtml, then unescape); keep facts and positions only, no screenshots or text copied.

**MapMaster update 9 Dec (later):** Lummox, Kelly and Leonard frames fitted (see PIN-CHECKS wave 6e/6f; their scales are 6,400 to 13,000 and real). Used for 46 `rl`/`re` spots, 17 `e`/`r` item pins, 112 `sv` spots and `v39`/`v40`. Vice-Dale has only a 21-vehicle fit (circular for vehicles). Still open: `v8` clash, `mj`/`ml`/`mt` magazine pins (no second map), other guide categories (ATM, Pool Table, Tattoo, Legendary Weapon) not yet pulled.

**Handover 9 Dec (end of session, user at 94% usage):** live at afa0469 (396 exact item pins, 87 dashed at Ch 2). Done: MapMaster counties, events, vehicles, style magazines, pools (PIN-CHECKS waves 6e to 6g). Next: (1) **Quest "Show on map"** (user ask 9 Dec): numbered quest-step pins and a button on the quest card (start with Missing Persons of Port Gellhorn: three bodies plus the warehouse to return to), opening the map filtered to that quest's pins in order with a tick-off each; exact where known, dashed areas otherwise; spoiler-safe, chapter-labelled; then roll out to other multi-location quests and side jobs. UI work, Opus lane. (2) Pull MapMaster Tattoo Studio guide (slug `Tattoo%20Studio`) for `mt4`, `mt12`, `mt13`, `mt16`. (3) Clashes still dashed: `v8`, `mj3`, `ml11`, `ml13`. (4) Landmark notes from the pictures thread.

**MapMaster guides, final tally (9 Dec):** no tattoo-magazine guide exists (`Tattoo Studio` is the parlours; `Tattoo`, `Tattoo Magazine Style` are 404), so `mt4`, `mt12`, `mt13`, `mt16` stay dashed. Legendary Weapon guide has 65 pins but is the calibration set (circular). ATM guide lists every ATM (223) and our layer is towable ATMs only, so no promotion. Quest map lists live for Missing Persons, Kenton wrecks, Kirk, Dodos Rising (`QPINS`). Remaining dashed pins have no second map; they need landmark notes from the pictures lane or new sources.

- 10 Dec (lane 2): MapMaster promotions audited and kept (PIN-CHECKS top entry). Next: same test before trusting any new second map; optional: the 0 to 3 m pairs skipped as "copies" could be promoted after a re-pull.

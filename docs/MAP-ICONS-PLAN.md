---
title: Map icons to match the new Missions layout (plan, 11 Dec 2026)
---
# Map icons to match the Missions layout (plan only)

Emma (11 Dec 04:05): "from here we can then adjust the map icons based on changes but plan that for after". The Missions rework is live: Missions = Story missions + Side missions and encounters, with buttons All / Perm boosts / Secrets / Rewards. HANDOFF §4 item 15.

## Where things sit on the map today (Map Index, `MIDX` in index.html, the game's pause-map tabs since 6 Dec)
- **Story**: main story starts (`mstory`) and side-job and stranger starts (layer `ss`, kind job).
- **Exploration**: secrets (`sec`), encounters (`enc`), random event spots (`re`), unconfirmed encounter leads (`rl`), collectibles, stunts, landmarks.
- **Robberies**: banks, safes, smash 'n' grabs, gang operations (`gop`), fences.
- **Vehicles**: Standout cars (layer `so`, new), special cars, shops.
So the things now grouped together in Missions are spread over three map tabs.

## Recommended
1. Rename the Index tab **Story** to **Missions** and give it the same two parts as the app tab: *Story missions* (`mstory`) and *Side missions and encounters* (`ss`, `enc`, `re`, `rl`, `gop`, `sec`).
2. Inside that part, the same four buttons as the list: **All / Perm boosts / Secrets / Rewards**. A pin follows the same rules as its card (`sdItems` boost / sec / rew), so the map and the list always agree.
3. Pin look, one rule per type (all keep the Missions tear-drop shape so they read as "something to do"): Perm boost = green with an up-arrow, Secret = purple star, Reward = gold coin, Easter egg / No reward = the same pin with a grey ring. Gang ops keep their own glyph inside the tear-drop.
4. Exploration keeps collectibles, stunts and landmarks; Robberies keeps banks, safes, smash 'n' grabs and fences, with a one-line "Gang operations are under Missions" note. Standout cars stay in Vehicles.
5. Pin sheet: show the same labels as the card (Easter egg / No reward / Permanent boost) and a "See in Missions" button that opens the card.
Saved map filters: the old `sec`, `enc`, `gop` keys move with a recorded mapping in `mfSave` (on stays on, off stays off), so nobody's filter choices change.

## Alternative (smaller)
Keep the game's tab names. Leave secrets and encounters in Exploration and gang ops in Robberies, and only add the All / Perm boosts / Secrets / Rewards buttons inside Exploration plus the coloured pin rule (point 3). Less change, but the map still splits what Missions now groups.

## Size
One Opus UI batch: `MIDX`, `IX_KIND`/`IX_LY`, a pin colour rule in the draw code, filter-key mapping, pin sheet labels; then regress at 360/420/1280.

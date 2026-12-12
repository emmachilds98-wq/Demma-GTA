# Whole-app review 3: easier to understand, easier to find (6 Dec 2026)

*Asked for by Emma (6 Dec, 15:44 UTC): "do a full review of the app now as a user and find ui, design and user flow improvements to help things be better to understand, easier to find and more", then (15:47) "write a suggested plan and ask me questions to steer if needed and write a handover plan to take this upgrade on for the next team".*

**How it was checked**: `main` at `0a6fb88` (Map index tabs live), served locally, Playwright at 360 × 760, 420 × 900 and 1280 × 850, start state `{done:{}}` (Chapter 2, next mission New Look, like Emma). Walked Now, Missions, Collect, Map (index tabs, filter chips, pin sheets, layer-spot sheets, the list under the map), Secrets, More, Your look, and search ("pearl house", "hair", "ammu-nation", "flamingo", "where do i get money"). No console errors.

**Not repeated here** (already written down, still open): `docs/HOME-PLAN.md` (one home page, the deadline said three times, different mission counts, "Ch 2+" on every Now row, stat tiles that look tappable), `docs/UX-TEST.md` P3 (Quick row on More, desktop layout), HANDOFF §4 lane 1 items 4–6 (map filter walk, related buttons on search rows, per-point layer links). They're folded into the plan below where they belong.

**Chapter labels for open-world finds**: done and live on 6 Dec (62 entries moved, a Hide spoilers switch, `docs/chapter-moves.json`). Findings 2, 9 and 10 build on those labels: re-check them against the new labels first.

**Fixed in this PR**: a new search started at the old page's scroll position, so typing "pearl" after scrolling the Now page opened the results half-way down (or past the end). Results now start at the top (`#q` input handler in `index.html`); Back still restores the scroll you had.

Effort: S (an hour or two), M (one batch), L (more than one batch). All are lane 1 (`index.html`) unless marked.

## A. Finding things and getting there (highest value)

### 1. Every place name in the text opens that place (M; lane 2 adds aliases)
Mission, find, tip and secret text names shops and salons all the time, but only the search knows they're places. The New Look card says "Buy any hairstyle at Pearl House Hair Salon" with no way to tap it; the Story looks find says "Pearl House Hair Salon and … Bargain World" the same way. Searching "pearl house" proves the data is there (Places → Pearl House Hair Salon → *On the map*).
- Build one name index at start-up from `GPL`, `SHOPS`, `MODS`, `PNS`, `SALM` and the Your look shops (longest names first, plus `ALIAS`), and turn the first mention of each in a card's text into a small link chip ("Pearl House Hair Salon ›") that opens the place sheet on the map. Only whole-name matches; never inside a word.
- Same for mission names inside text ("during Hit Kingpin Bowling" → opens the mission), which covers Emma's "items → shop/pin/mission" ask everywhere at once.
- `check_accuracy.js`: print how many names were linked and list shop names in text that matched nothing (lane 2 fixes the spelling or adds an alias).

### 2. Say plainly what a deadline means (S code, M wording; ask Emma first)
Two badges that look like the same warning mean different things:
- **"Missable, Ch 2"** (red, `c[6]`): gone for good after the chapter.
- **"Before Ch 2 ends"** (amber, only `c[5]`): easiest now, but it comes back later (e.g. motel magazine copies: "Copies turn up elsewhere later").

Both sit in the "Gone after Checking Out" group on Collect and "Grab before Checking Out" on Now, so things that aren't gone are listed as gone. On a pin sheet the badge row says **"Ch 2+"** right above "**Deadline:** do this before Chapter 2 ends", which reads as "from Chapter 2 onwards".
- Three plain badges everywhere (cards, pins, search): **"Gone after Ch 2"** (red), **"Easiest in Ch 2"** (amber, a tip, not a deadline), and the chapter label only when it's later than hers ("Ch 3").
- Only red items count in deadline numbers, the "Deadlines only" map chip and the "before the chapter ends" lists (Emma's call: see question 1).
- One explanation line the first time each badge shows: "Gone after Ch 2 = you can't get it later".

### 3. One way to filter the map, the game's way (M)
The Map index column (the game's nine tabs) arrived on 6 Dec, but the older controls are still on top of the map, so there are two systems doing the same job. At 420 px the search box, *Show all / Clear all / Filters*, the star and *Deadlines only / Near here* cover the top 150 px of a 575 px map, and the column covers the left edge.
- Keep the map search and the index column. Move *Show all / Clear all* into the index panel (it already has *All on / All off* per tab; add "Everything" at the top) and the rest of *Filters* (who you play, area) to a last "More filters" button at the bottom of the column.
- *Deadlines only* and *Near here* become one small row under the search box, or index items.
- The yellow star is labelled "Story" on desktop and is icon-only on the phone, while the column has a **Story** tab that does something else. Call the button "My next mission" (icon plus a short label on every width).
- One count in the header: "554 pins" today, while the panel says "21 of 23 shown" (layers). Use "554 pins · 48 of 62 layers on" or drop the header count.
- At 360 px the last column icon sits half under *Full screen*, and the tab row inside the panel hides Style, Food and Other places with no hint it scrolls: wrap to two rows or add the right-edge fade used elsewhere.

### 4. Pin sheet: the thing first, then three buttons (S–M)
Tapping '82 Canis Crawler opens a sheet whose biggest element is a photo and title for **Port Gellhorn** (the region postcard); the item's own photo is a small thumbnail at the very bottom. Under it are nine equal buttons (Mark done, Looking for, Waypoint, Full steps, See photos, Add photo, Add note, Share, Move pin) plus Right / Not right.
- Hero = the item's own picture when it has one; region becomes a small line ("Port Gellhorn & Kelly County").
- Three main buttons: **Mark done**, **Waypoint**, **Full steps** (or **See photos** when there are no steps). The rest go behind one "More ▾" (Looking for, Add photo, Add note, Share, Move pin). Right / Not right stay as the small line they are.
- Layer-spot sheets say "spot 419 of 602": drop the number (it means nothing in game).
- When the sheet opens, pan the map so the tapped pin sits in the visible part above the sheet.

### 5. The list under the map: one list, nearest first, grouped like the tabs (S–M)
"In this part of the map (492)" is two lists with different rules: up to 40 items in alphabetical order (deadline ones first), then "Places and layer spots, nearest the middle of the map". Make it one list sorted by distance from the map centre, grouped under the nine tab icons with a count each ("Weapons 5", "Style 12"), 5 rows per group and "Show more". The group headers double as a legend for the column icons.

## B. Understanding at a glance

### 6. Same card actions in the same order everywhere (S)
An open mission card shows Story looks, two outside links (wiki, video), Add note, Share and Right / Not right; a find adds Looking for, See photos, Watch, Add photo; the order changes between cards, search results and pin sheets. Use the pattern from item 4 on every card: main action (Mark done or the tick), the place or map link, then "More ▾"; outside links grouped as one "Guides" line.

### 7. Search results start at the top (done in this PR)
See "Fixed in this PR" above. Add a `regress` check: scroll Now down, type a search, results' heading is on screen.

### 8. Your look deserves a shorter way in (M; ask Emma)
Clothes and special hairstyles are what Emma hunts most, but Your look is More → (sub-tab row) → Jason/Lucia → ten category tiles → Hairstyles/Creative/Colours → search + Filter: five stacked rows before the first look at 360 px. The sub-tab row also mixes unrelated pages (on Your look it reads All, Photos, Your look, Money…).
- Option A: give **Your look** its own bottom tab and move **Secrets** into Collect as a group (secrets are things to find, like collectibles; the Secrets page keeps its address).
- Option B: keep the tabs, but open Your look straight onto the last category used and fold Jason/Lucia and the three style chips into one row.
- Either way, More's sub-tab row shows only that section's pages.

### 9. Labels that disagree with the text (lane 2, S)
Some layer rows say **"Map layer · Ch 1"** while their own text says "chapter not known" (Cocaine Flamingos, Vice City Narcos cards). A pin sheet's "Where:" line sometimes holds how-to text ("Where: Daily Driver: deliver it to Moses undamaged"). Lane 2: set the chapter or show "Chapter not known" as the badge; move how-to text into steps. (The chapter-labels work, live 6 Dec, may have fixed some: re-check.)

### 10. Chapter labels only where they help (S, with HOME-PLAN)
"Ch 2+", "From Ch 2" and "Ch 2" appear on rows that are simply open now (Now, Collect, pin sheets). Show nothing for open-now items and a clear "Ch 3" only for later ones; keep "Gone after Ch 2" (item 2). Builds on the chapter labels that went live on 6 Dec; same rule as HOME-PLAN problem 10.

## C. Already planned, still among the biggest wins
- **HOME-PLAN** (one home, deadline once, one mission count, Got some time? higher). Now is still 4,200 px at Chapter 2. Do it after items 2 and 10, which change the same badges.
- **UX-TEST P3 9, desktop**: at 1280 px the map is still 540 px tall with the phone tab bar; a side nav and full-height map would make the PC a real second screen.

## Done: batch 1, clearer cards and pins (6 Dec 2026, branch `claude/project-thread-fpmp8z`)
- **#2** shared badges (`chB`, `goneB`, `easyB`, `dlOf`, `easyOf` in `index.html`): red "Gone after Ch N" is the only deadline (Now count, Collect "Gone after" group, map red rings, "Deadlines only"); amber "Easiest in Ch N" has its own Collect group and a line under Now's deadline list (Emma, Q1 yes, 17:31).
- **#10** no "Ch N+" anywhere; a chapter badge only when it's later than hers (cards, pin sheets, layer sheets, Map index layer rows).
- **#4** pin sheet: the item's own picture (or place photo) is the hero, region is the small line; Mark done, Waypoint, Full steps (or the shop's own button), then More (Looking for, Add photo, Add note, Share, Move pin); Guides line for Photos and Video; the map scrolls and pans so the pin sits above the sheet; layer spots lose "spot N of M".
- **#6** cards: map/start button, then More; outside links on one Guides line (wiki, video walkthrough, photos); mission rows show one Choice badge.
- Walkthrough cards from `WALK` (content lane) on side jobs: start, when, bring, parts with steps and their own chapter/who labels, choices, failure, finish, reward, follow-ups, "Not confirmed", folded sources; "any chapter" side jobs sit in the chapter `WALK[id].ch` gives.
- `regress.js` scenarios for #2, #4, #6, #7, #10 and the walkthroughs.
- **#8 option A** (Emma, 17:31): Your look is a bottom tab in Secrets' place; Secrets opens under Collect (a "Secrets ›" chip second in Collect's row, a "‹ Collect" crumb on the page, a "Secrets moved" note on Collect until she first opens it, search group "Secrets (in Collect)"). Old `#secrets` links still work. Your look and Secrets hide More's sub-tab row.
- **Batch 2, game-style map** (#3, #5; Emma, 17:31: optimise all map buttons, keep clear-all and Hide spoilers): Filters is one icon at the end of the map search; the chip row is Clear all pins / Show all pins, My next mission (labelled at every width), Deadlines only, Near here; the index panel's tab row wraps so all ten show; the header says "N pins · N of M layers"; the list under the map is one list grouped by index tab, nearest first, 5 a group with Show more. Side jobs sit in the chapter `WALK[id].ch` gives (Dunk in Ch 2), in the app and in `check_accuracy.js`.
- **Batch 3, names in text** (#1): shop, salon, place (GPL) and story-mission names in card text become link chips the first time a card opens (`nameIx`/`nlinkify` in `index.html`): whole names, first mention, never inside links or headings, never to the card itself; chain names (several shops) open the map search. Lane 2 can add other spellings in an optional `NAMEAL` data object (`{"Starlet Motel": "<indexed name or item id>"}`). `check_accuracy.js` prints the count and shop-like names that match nothing (info, not a problem).
- **Batch 4, step 1** (HOME-PLAN C4, C7, C8): Now has one "Before the chapter ends" block (end strip, the in-order list, the 3 most urgent finds and Show all; amber "Easiest in Ch N" finds fold under it); "More to do" shows one list at a time (Side jobs, Near you, Secrets, Ultimate; 5 rows each; the last pick is kept in `st.nowTab`); the stat tiles are links at the bottom (Missions → Missions, Saved → Money, Together and Profile → the ending tracker). Now at 360 px: about 2,500 px, down from 4,100. Still to do from HOME-PLAN: A (one home, Areas row on Now), B (three-step first run), D (filtered See all), E and the spoiler fix.
- Also from Emma's answers: the top bar's shadow is a hairline and the browser strip takes the bar's colour; Pages publishes only the app files (REVIEW-2 #11).

## Suggested plan (for the next lane 1 thread)
1. Re-check items 2, 9 and 10 against the new chapter labels (live 6 Dec). Emma picked batch 1 first; questions 1–3 are still open, so ask them once if she hasn't answered.
2. **Batch 1, "clear cards"**: items 2, 4, 6, 10 together (one shared actions/badges helper), plus the regress check from item 7.
3. **Batch 2, "game-style map"**: items 3 and 5, then HANDOFF §4 lane 1 item 4 (filter walk) on the new controls.
4. **Batch 3, "tap a name, go there"**: item 1 (lane 2 adds aliases from the check's list; item 9 at the same time).
5. **Batch 4, "home and navigation"**: HOME-PLAN with item 8 as Emma picked it; desktop layout if there's room.

Each batch: `check_accuracy.js` (0 at Ch 2; `--ch 1` and `--ch 5` for batches 1 and 4), `smoke.js`, `regress.js` at 360/420/1280 with a new scenario per item, a phone-width look, then /go-live.

## F. Ideas from other GTA 6 guide sites (6 Dec 2026, for Emma's "learn from them and make it ours")
*Studied for structure only: no text, numbers or pictures copied. Sites read (6 Dec, through search and page summaries): gtamaster.com (vehicle list and 100% checklist), gta6.bz/vehicles, gtabites.com (vehicle list and a vehicle page), gta6mapwiki.com/vehicles, gtadb.io (vehicle page), rockpapershotgun.com (cars list), gamemapa.com (vehicle database guide), gta6wikis.com/vehicles. **MeowDB was not read**: it blocks tools and CLAUDE.md says not to work around that (a hand-saved copy from Emma, or MeowDB's permission, would let us study it). Facts from these sites still need our usual second source before they go in.*

Best first:
1. **One page per thing** (M; lane 1, with lane 2 fields). Every site gives each car, gun or find its own page: a facts box at the top (class, maker, real-life model, price to register, sell value, tracker, seats and drive), the game's stat bars, "How to get it" with a map link, then "compared with the rest of its class" (its rank for speed, price, handling) and a link back to the whole class. We have `#i=<id>`, which opens a card in a list; make it a full-screen item sheet built from the same data, with Back. Lane 2 fields that are missing for cars: register price, sell value, tracker, seats, drive, real-life model (VDB has class and four stats only).
2. **Found ticks and "Hide found" on catalogues** (S; lane 1). Car stats and Gun stats are reference tables today; the better sites let you tick what you own and hide it, with a count ("41 of 277"). Same safe-data rules as other ticks.
3. **A 100% checklist** (M; lane 2 targets, lane 1 page). One page of the game's completion requirements, each with "needed" and how many she has from her ticks (missions, side jobs, collectibles, vehicles, money targets), split into Story, Exploration, Discovery. We have Challenges and 100% as text; make it count.
4. **Category chips with counts, and sort by any stat** (S; lane 1). Car and gun lists: class chips that show how many are in each and toggle off on a second tap; sort by speed, acceleration, handling, price or name; filters for tracker and "can register". Standout sets (24) as their own chip group (lane 2 data).
5. **Compare two or three** (S–M; lane 1). Pick cars or guns and see their stats side by side as bars. The sites show a fixed "similar in its class" table; ours can use her picks.
6. **Source per row** (S; lane 2 adds, lane 1 shows). The tidiest sites name the source on every row and when it was checked. We do this for walkthroughs (`WALK.src`); extend it to cars, guns and finds as a small "Source" fold.
7. **Answer the common questions on the item page** (S; lane 2 text). A short "Good to know" list per item (is it missable, does it count for 100%, can you keep it), in our own words; it replaces hunting through notes.
8. **Map deep links from every list row** (S; lane 1). Several sites put "View on map" straight on the list row, not only inside the item. Our Collect rows show a Map icon that only works once opened (HOME-PLAN problem 9): make the icon itself the link.

## Questions for Emma
1. Items that are **easiest now but come back later**: stop counting them as deadlines (amber "Easiest in Ch 2" tip only)? Recommended: yes.
2. **Your look**: its own bottom tab with Secrets moving into Collect (A), or keep the tabs and shorten the way in (B)? Recommended: A.
3. **Map top**: move Show all / Clear all / Filters into the side column so the map is bigger? Recommended: yes.
4. Which batch first? Recommended: Batch 1 (clear cards), because every other batch reuses its badges and buttons.

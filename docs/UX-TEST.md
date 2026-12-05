# Player test: can you find it, get there and get back? (5 Dec 2026)

Emma (5 Dec): "test the site as a user looking for various things so use cases to get to different results and test if its clear how to find in the app and get to and return to. any problems or bottlenecks that can be resolved or made easier should be in the plan for improvements next".

**How it was tested**: the app served locally from `main` at `7bb89fe`, Playwright at 420 × 900 (phone) and 1280 × 900 (desktop), start state `{done:{}}` (the app's migration then puts you at Chapter 2, next mission New Look, like Emma). No page errors. Nothing was changed in the app. Scripts were scratch; the method is at the end so the next thread can re-run it after the fixes.

## What works well
- **Now → Next up** is the best screen: chapter, mission 8 of 27, who to play, the tip, *On the map* (opens the pin sheet "You are here in the story") and *Then: How Do I Look?*. Nobody needs search to find what's next.
- **Codes**: searching `0420`, `Moonstone` or `safe` finds the code card straight away (27 codes for "safe").
- **Hairstyles**: search finds them by name ("faux hawk" lists five, with price and salon).
- **Your look → Grills** answers "which grill, how much, where" on one page, with *Map* buttons for each parlour.
- **Map search** finds places ("Arrow Gas" lists all five Arrow stations) and the gas-station layer shows the pumps.
- (Old rule, replaced 5 Dec 18:35) Chapter gating held everywhere tried: later-chapter matches only showed as a count.

## Status (5 Dec 2026, 18:50 UTC)
P1 items 1–4 are live (Back stays in the app, search covers guns, cars, shops, salons, Your look and places, More reopens the last page, Collect tools have addresses) and P3 item 7 (`#q=` in the address). The chapter wording below dates from the old gating rule: search now covers all chapters with labels and an optional My chapter filter. Open: P2 items 5–6, P3 items 8–10, and the full filter walk in `docs/HANDOFF.md` §4 (lane 1).

## Problems, in priority order

### P1: fix first (every visit hits them; cloud, code only, ~1 thread)
1. **The Back button leaves the app.** `go()` uses `history.replaceState`, so moving around never adds history. Tested: Now → More → Codes → Back = out of the guide. On Android the back gesture closes it. *Fix*: `pushState` when the view, the More page, the Collect tool, the search or the pin sheet/lightbox opens; a `popstate` handler that closes an open sheet/lightbox first, else calls `fromHash()`. Keep `replaceState` for typing in search.
2. **The main search misses whole catalogues.** It only searches missions, finds, money, don'ts, tips, codes, trophies, secrets, activities, robbery, challenges, cheats and hairstyles. Nothing for:
   | Typed | Got | It's in the app as |
   |---|---|---|
   | `Klose`, `Pfister Comet` | nothing ("1 more match from a later chapter" for Klose, which is misleading: the K17 is open now) | Gun stats / Car stats (`WDB`, `VDB`) |
   | `Silver 1922` | nothing | special weapon `uv1` (`WUNQ`) |
   | `Coastal Auto`, `Barrage` | nothing | mod shop `o1`, gun shop `n1` |
   | `Arrow Gas`, `gas station` | nothing / only a mission and secrets | map places (`GPL`), the map's own search finds them |
   | `Barnacle`, `barber` | nothing / one challenge | salons (`SALM`) |
   | `grill` | nothing | Your look → Grills (also piercings, jewellery) |
   The empty-result text even says "Try a mission, a place, a gun or a car". *Fix*: add result groups **Places** (GPL + SHOPS + MODS + PNS + salons + tattoo/clothes shops, each with an *On the map* button that opens the pin sheet), **Guns** (WDB + WUNQ, gated by chapter, button to its Gun stats row), **Cars** (VDB, button to Car stats), **Your look** (grills, piercings, jewellery, clothes rows). Reuse the map search's index (it already has places) rather than a second one. Put the later-chapter count only on things that are really gated. Synonyms worth a small table: gas/fuel/petrol → gas stations, guns → gun shops, hospital, ATM, barber → salons, respray → Pay 'n' Spray.
3. **You lose your place when you come back.** Grills → *Map* → tap **More** = the More home, not Grills (`go("more")` always calls `setSub("home")`). From search, opening a result's map then tapping back to search means typing again. The pin sheet has no way back to where you came from. *Fix*: (a) the More tab reopens the last More page (a second tap goes home); (b) when the map is opened from somewhere else, show a "‹ Back to Grills" (or "‹ Back to results") chip on the map/pin sheet; (c) restore the scroll position of the page you left (store `scrollY` per view/page).
4. **Collect tools have no address.** Gun stats, Gun builder, Car stats, Car builder and the sort chips all stay on `#collect` (and `body[data-sub]` keeps a stale value such as `money`). Refresh, Back or Share drops you on the Collect list. *Fix*: hashes like `#collect/guns`, `#gunstats/shopvs`, `#carbuilder`, handled in `go()`.

### P2: clearer map (map lane; do after item 11's tile work or alongside, it's UI only)
5. **"Nearest gas station" isn't answerable without panning.** After *Clear all* → *Gas stations*: the pumps show, but the header says **0 pins**, the Filters badge still says **14**, and "In this part of the map" says *No pins here with your filters*: the count and the list ignore place layers. *Near here* gives no visible "near what?" (it uses the map middle, a place, the mission, the waypoint or my pins). *Fix*: count and list place layers like pins; after a single layer is chosen, list the nearest 5 of it from the chosen point, with distance; show the point as a chip ("Near: map centre ▾").
6. **24 filter chips in one sideways strip**; *Gas stations* is three swipes along at 420 px. *Fix*: two rows or a sheet split into "Story and finds" and "Places" (ATMs, gas, hospitals, gun shops, mod shops, salons, clothes, hotels…), and quick suggestions under the map search box when it's empty.

### P3: polish
7. **Search isn't in the address**: results keep the previous hash (`#more`), so refresh or Back loses them. Put the query in the hash (`#q=grill`).
8. **More home is a long list of 25 cards**; Codes and Controls (frequent lookups) are near the bottom. A short "Quick" row at the top (Codes, Controls, Don't) would save scrolling.
9. **Desktop wastes space**: at 1280 px everything is one 828 px column with the phone tab bar at the bottom, and the map is ~400 px tall. At ≥1000 px: side nav, map at full height (`calc(100vh - header)`), or list beside map.
10. **Specials vs my build** works but is four taps deep (Collect → Guns → Gun stats → Shop vs special) and not reachable from search. Item 2's Guns group with a "Compare" button fixes most of it.

## Suggested order for the next thread
1. P1 items 1–4 together (one `index.html` change set, one go-live). Add to `tools/smoke.js`: Back from a More page stays inside the app; searching `Klose`, `Arrow Gas`, `grill`, `Barnacle` returns at least one result; More tab returns to the last More page.
2. P2 items 5–6 (map lane, after or alongside HANDOFF §3 item 11).
3. P3 when there's time.
Label every search group's chapter (all chapters show; the My chapter filter hides later ones only when switched on), and re-run `check_accuracy.js` and `regress.js`.

## Re-running this test
Serve the repo (`python3 -m http.server`), Playwright 420 × 900 with `serviceWorkers: "block"` and an init script that sets `localStorage["leonida-guide"] = '{"done":{}}'` once (a state with `v2` but no ticks sits at Ch 1). App consts aren't globals, so drive it through the DOM: fill `#q` and read `#resList .grp`; tabs are `#tabs button[data-v]`; More pages are cards in `#v-more`; check `location.hash` and `document.body.dataset.view/sub` after each tap, and `page.goBack()` for Back.

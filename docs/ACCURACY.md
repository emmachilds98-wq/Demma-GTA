# Accuracy rules

Written 4 Dec 2026 after a review of how the guide checks its facts (Emma approved all of it). `CLAUDE.md` says *which* sources are allowed; this file says how to make sure what we take from them is *right*. Every thread follows it.

## 1. Which source wins
When sources disagree, trust them in this order:
1. **What's on screen in the game**: Emma's own game, a CC BY video still, or an in-game map with icons (e.g. the GTA 6 Wiki's location galleries).
2. **GTA 6 Wiki** text and lists.
3. **gtadb.org** landmarks and community map.
4. **Guide sites** (facts only, own words).
5. **YouTube narration or titles** with nothing on screen to back them up.

A count on an in-game map (one gun icon in Watson Bay) beats a list that says three, unless the list names the extra shops and we can see them somewhere.

## 2. Conflicts are written down, not guessed
- Every clash goes in `docs/CONFLICTS.md`: the item, what each source says, and the status (open / settled, with how).
- While it's open, mark the item unconfirmed instead of guessing: the **Unconfirmed** badge (`r` flag) on side jobs and encounters, or the words "(unconfirmed)" in the text of other items. Its pin stays approximate.
- Don't delete an item because one source lacks it; log it and look for on-screen proof.

## 3. Single sources and fast-moving YouTube info
- A fact from one source is marked unconfirmed (as above). It loses the flag when a second *independent* source agrees (two guide sites copying each other count as one) or Emma confirms it in her game.
- Known copies (27 Dec 2026): GTABase's random-event list and Open GTA 6 Map share their event text word for word (376 of 432 matching names), so GTABase never confirms an Open GTA 6 Map encounter or secret. The GTA VI Field Guide map, MapGenie, a video or a written guide with its own wording can.
- For anything from a video, note the video id, timestamp and the date watched in the HANDOFF entry (stills already record this in `stills.json`). If a later video or patch contradicts it, the newer on-screen evidence wins and the clash goes in `CONFLICTS.md`.
- Emma is the best tester: when she says something is wrong, fix it, and log it in `CONFLICTS.md` as settled by "Emma, in game".

## 4. When a map pin counts as exact
A pin goes in `GMAN` as `[x, y]` (exact) only if one of these holds:
- **gtadb landmark** with the same name (or the same building, checked on the tiles);
- **Overlay of an in-game or wiki map**, calibrated on **two landmarks we're sure of**, with each landmark landing within about **50 m** of its gtadb position. If a calibration is worse (the Kelly County map came out about 1.4 km off), don't use it;
- **A still or Emma's game** showing the spot clearly enough to place it on the tiles;
- **Two independent maps agree within about 50 m** (added 5 Dec 2026): Open GTA 6 Map and the GTA VI Field Guide map (gtafieldguide.com, whose spots come from GTABase; facts only, nothing copied). The Field Guide's point spots matched 44 named gtadb landmarks with a median of 8 m and 90% within 26 m (its `rough` pins, drawn with a dashed ring there, only name an area: don't use them). Its map is in percent: game x = 129.58·x% − 10161.5, game y = 10016.5 − 180.22·y% (fitted on those 44). **MapMaster** (mapmaster.io, added 9 Dec 2026) is also independent for positions (audit 10 Dec, `docs/PIN-CHECKS.md`: own screenshots and text, 4 to 9 m random scatter that no map transform removes), though it shares Open GTA 6 Map's community event names; one frame per county map, Vice-Dale not usable. Before trusting any new map as a second source, run the same test: refit the frame on its matched pairs; a copy collapses to about 0 m, a separate survey keeps several metres of random scatter.

- **GTA Playbook pins that carry a video** (cards, flamingos, Ahol art; added 2 Jan 2027) count as a second map next to the fan map, within 50 m, with the refit in `docs/SOURCES.md`.

Otherwise it stays `[x, y, r]` (dashed). Areas with no fixed spot stay in `GRAND`.

Record each new exact pin in `docs/pins-sources.json`:
```json
"n2": {"src": "GTA 6 Wiki gun shop map, Mariana", "how": "overlay", "err_m": 30, "date": "2026-12-04"}
```
`how` is `landmark`, `overlay`, `still`, `twosrc` (two maps agree) or `fanmap` (Open GTA 6 Map shop spot alone, solid by Emma's choice); `err_m` is the worst landmark error for overlays. Dashed pins need no row. On 4 Dec 2026 the tidy thread filled every exact pin that sits on a same-named gtadb landmark; the 19 left have no recorded source, and `check_accuracy.js` lists them as info. Recheck them before trusting them as exact, then add a row or make them dashed.

## 5. Checks before every go-live
Run `node tools/check_accuracy.js` (needs Playwright: preinstalled in cloud sessions, `npm i playwright` on Emma's PC). It changes nothing and exits 1 if something needs a look:
- **Data**: duplicate ids; pins (`GMAN`, `GRAND`), pictures (`addTo`) and `stills.json` entries that point at an item that doesn't exist; exact pins with no source row (info only).
- **Chapters** (rule since 5 Dec 2026: every chapter is available, the default view focuses on the player's chapter): opens the app on a fresh 420 px page with a save at Chapter 2 (`--ch N` for another). Default view: flags any map pin from a later chapter, and any later-chapter item name in the visible text of every view and More page that has no matching "Ch N" / "Chapter N" label next to it. Browsing: picks All on the chapter bar and checks that Missions shows Chapters 1–5, Collect, Secrets and the map show later chapters with labels, and that picking other chapters (and a reload) never changes the saved chapter, ticks, notes or own pins. It can't read pictures or the meaning of tips; still look at what you changed.
- **Inventory**: fails if an item, pin or area id in `tools/inventory.json` disappears without a `moved` entry and a reason.
- Console errors.

Then run `node tools/smoke.js`: it opens every tab, More page, Collect group and chapter, a search, two pictures and the map at 420 px, and fails on console errors, local files that 404 and pages wider than the screen.

Fix what it flags, or say in the HANDOFF entry why it's fine.

## 6. Parallel threads
Several threads work at once; `docs/HANDOFF.md` is shared by all of them, `index.html` belongs to the UX lane.
- `git pull --rebase` before starting each batch, not just at the start of the session. Commit small and push often, so others pull your work quickly.
- Stay in your own lane (`docs/HANDOFF.md` §3 has the current table): **UX and data safety** owns `index.html` and the check tools; **Map and content research** owns the data rows (`M`, `SIDE`, `COL`, `SECRETS`, `ENC`, `TIPS`…), `GMAN`, `GRAND`, `pins-sources.json` and the conflict and sweep docs; **Pictures** owns `stills.json`, the `op/` packs and `data/stills.js`. Need a change in another lane? Message that thread and note it in your Log entry.
- Never change `M` order (mission ids are positional and hold Emma's ticks) or remove an id: old ids must keep working (`tools/inventory.json`).
- In `docs/HANDOFF.md`, add your own entry to the Log and only change your own row of the §3 table; never rewrite another thread's entry.
- On a rebase conflict in `index.html`, keep both sides' rows; never take a whole side blindly. Re-run `check_accuracy.js` after resolving.

# Whole-app review (4 Dec 2026)

*Requested by Emma: "checking the whole app for further structure, design and feature review". Review only: nothing here is built yet. Emma picks; the next team builds. Checked at 420 px with Playwright at Chapter 2 (1,530 items, `check_accuracy.js` 0 problems). Three other threads were working at the same time (controls, good/evil/neutral playthrough, side missions and secrets sweep), so those areas are left out.*

## Priority 1: speed and reliability on the phone
1. **Home screen downloads about 8.4 MB.** Opening `#now` at Chapter 2 pulls `op/yt1.json` (2.5 MB), `op/yt2.json` (2.5 MB), `op/yt3.json` (0.6 MB) and `op/wt3.json` (1.2 MB) just to show a few small pictures, because a pack is all-or-nothing. Fix: give every `yt-`/`gw-` thumb a small per-picture file (or tiny thumb-only packs of ~20 pictures), and load the full-size pack only when the lightbox opens. `build_stills.py` writes the packs, so the change goes there. Biggest single win for mobile data and start-up time.
2. **Offline use.** There's no service worker (the "check for update" button only unregisters old ones), so the guide needs signal every time. A small service worker that caches `index.html`, Leaflet, fonts and pictures already viewed would make it work on the sofa with bad Wi-Fi. Keep the existing update button as the way to refresh.
3. **Leaflet and fonts come from CDNs.** If cdnjs or Google Fonts is slow or blocked, the map doesn't load at all. Vendor `leaflet.js`/`leaflet.css` (about 150 KB) and the two fonts into the repo.
4. **Done 5 Dec 2026** (data now in `data/*.js`, see CLAUDE.md). **`index.html` is 1 MB in one file** (data, CSS and code together; one line is 168 KB). It works, but every edit by parallel threads collides in the same file. Suggest moving the big data arrays (`M`, `COL`, `SECRETS`, `ENC`, `GPL`, looks, stills block) into `data/*.js` files loaded by `<script src>`. Same app, same behaviour, far fewer merge conflicts, and the browser can cache the code separately from the data. Do it in one quiet session when no other thread is running.

## Priority 2: design and ease of use
5. **Now card button "Then: Ho…" is cut off** at 420 px (also in `docs/PLAN.md` Phase 3). Shorten to "Next: …" with the mission name on its own line, or make the three buttons wrap to two rows.
6. **Looks page header** is still tall before the first look (PLAN Phase 3). Put search/sort/salon behind one Filter button with removable chips.
7. **Horizontal tab rows** (More sub-pages, Collect categories) give no hint they scroll. Add a right-edge fade.
8. **Collect group headers**: show found/total ("3 of 8") per group, and a real thumbnail in the row when the item has one (PLAN Phase 2).
9. **Map pin popups**: show the item's picture thumb when it has one.
10. **Done 5 Dec 2026** (home-screen reminder once a month after 5 ticks until a code is made; "Not now" snoozes it). **"Done" undo and backup**: the Backup page exists, but losing localStorage (phone clear, new phone) loses all ticks. Add a one-tap "Copy my progress" code / QR and a monthly reminder on the home screen to back up.

## Priority 3: new features worth considering
11. **Done 5 Dec 2026** (map bar "Near here" chip and "What's near here" on sheets: open things within 2.5 km, nearest first, with a From picker). **"Near me" / area view on the map**: pick a town and get everything open there at your chapter (shops, finds, encounters), sorted by distance from a chosen point. The Area buttons on the home screen are halfway there.
12. **Done 5 Dec 2026** ("Got some time?" card on Now: 15/30/60 min route, deadlines first). **Session planner**: "I have 30 minutes" picks a few open, nearby, non-story jobs plus anything about to become missable.
13. **Notes done 5 Dec 2026** ("Add note" on every item card and map pin sheet, `st.notes`, in the backup code; own map pins done 5 Dec too: "Save as my pin" on the waypoint sheet, Filters → My pins). **Personal notes and pins**: let Emma add her own note to any item, and drop her own pin on the map ("stash here"), stored in localStorage and included in Backup.
14. **Already in place** (checked 5 Dec: the "Chapter N ends at …" banner on the last mission lists what you lose with a one-tap "items to grab" button, plus the home-screen end strip). **Missable alerts before the chapter ends**: the home screen already counts "before the chapter ends"; add a clear warning on the last mission of a chapter ("Finish these first") with a one-tap list.
15. **Already in place** (checked 5 Dec: "Add photo" on every item, bulk import by file name in More → Look → Your photos). *The screenshot-pack part is dropped: Emma will not take screenshots (5 Dec).* **Own screenshots** (`em-` prefix, PLAN Phase 1): a simple upload-and-pack tool so Emma's console shots fill picture gaps (salon looks especially).
16. **Already in place** (checked 5 Dec: More → Look has Text size Large and the theme). **Dark/light and text size**: a larger-text toggle for reading on the sofa from a distance.

## Priority 4: housekeeping
17. 142 map pins have no row in `docs/pins-sources.json` (the check lists them as info). Fill them as pins get rechecked.
18. Add a quick automated smoke test (Playwright at 420 px: every view opens, no console errors) to `tools/`, run beside `check_accuracy.js` before go-live.
19. `docs/HANDOFF.md` is 56 KB; keep moving old Log entries to `docs/HISTORY.md` so the handover stays quick to read.

## Suggested order
1 → 3 → 5 → 2 → 4, then whichever of 6–16 Emma likes. 1, 3 and 5 are small and safe; 4 needs a session with no other threads running.

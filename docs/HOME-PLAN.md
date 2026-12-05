# Plan: a cleaner home page and first-arrival flow (5 Dec 2026)

Emma (5 Dec): "Review how we can clean up and make the landing home page easier to use and improve user flow as they arrive and how that links to the rest of the app and then write into plans".

**Review only: nothing here is built yet.** Checked at 420 × 900 with Playwright from `main` at `4fc539d`, two start states: a fresh phone (no saved state) and Emma's (`{done:{}}` → Chapter 2, next mission New Look). No page errors. It builds on `docs/UX-TEST.md` (Back, search, return-to-place: P1 is live) and the cross-links work in that lane (item → salon/shop on the map); items here that touch those say so instead of repeating them.

## What's there now
There are **two home screens** that overlap:
1. **Home overlay** (`#welcome`, `wDraw()` in `index.html`): shown on first visit and when the brand button is tapped. About 2,200 px: story card (chapter, next mission, *Carry on*, *Mission details*), **Areas** (7 area cards + Whole map, with "N to do / N before the chapter ends"), **Go to** (8 shortcut buttons), then setup: chapter, next mission, play style, controller, "Moving from another device?".
2. **Now tab** (`#v-now`): about 4,100 px with 13 blocks: banner and chapter title, chapter progress bar, Next up card, Waiting on, end strip ("Chapter 2 ends at …"), "Before …, in order 0/12", four stat tiles, Got some time?, Grab before the chapter ends (9), Ultimate Edition extras (4), Also open (13, shows 6), Things to do near you (8), Secrets (39, shows 6), Ending tracker.

## Problems found
1. **The same thing twice.** The overlay's story card repeats Now's Next up card; *Carry on* just closes it onto Now. The Areas cards only exist on the overlay, so Emma must know to tap the brand to reach them.
2. **Different counts for the same progress.** Overlay: "32 of 119 story missions done". Now: "Mission 8 of 27". Top bar: "N/N missions done" (hidden on a phone). Pick one wording.
3. **First arrival buries the one step that matters.** A new phone opens the overlay at "Welcome to Leonida", then Areas and Go to (with counts for a chapter not yet chosen), and the chapter picker only after ~900 px. The Ultimate Edition question sits above Areas, away from the rest of setup.
4. **The deadline is said three times.** End strip, "Before …, in order 0/12" and "Grab before … 9" are three separate blocks about the same chapter end, split by the stat tiles.
5. **Now is long.** Five lists one after another (deadline, Ultimate, Also open, Near you, Secrets) with different "show N" rules (all 9, all 4, 6, all 8, 6). The ending tracker is at the very bottom.
6. **"Things to do near you": near what?** It uses the base area silently. No way to change it, and no link to the map's *Near here*.
7. **"See all" goes to the wrong level.** *Grab before … See all* and *Ultimate See all* open plain Collect, not the matching filter. *All activities* opens a list, not the map.
8. **Stat tiles look tappable but aren't** (Missions, Saved, Together, Profile).
9. **Row meta icons** (📷 3, Map, Mission) are shown but only work after expanding the row.
10. **Every row on Now says "Ch 2+"** although everything there is open now: noise.
11. **Spoiler-light** (still fits the all-chapters rule of 5 Dec: later content is available, but the first-run picker needn't name later chapters): the overlay's chapter picker shows every later chapter's title. Show "Chapter N" only until it's reached (or a chapter is picked there).

## The plan

### A. One home: Now (merge the overlay into it)
- **Now is the home.** The brand button scrolls Now to the top (and goes there from any tab). The overlay stops being a second home.
- **Move Areas onto Now** as a compact sideways row under the Next up card: "Areas · open and not done", same cards (photo, name, "N to do", "N before the chapter ends", *You're based here* first). Tap = map filtered to that area (what `data-warea` does today). Last card: *Whole map*.
- **Drop the Go to grid** (the tab bar already does it). The two it adds that the tab bar lacks, Looks and Controls, go into More's "Quick" row (UX-TEST P3 item 8) and the Next up card's links (see C).
- **Setup moves to a sheet**, "Where you are": chapter, next mission, Ultimate Edition, play style, controller, restore code. Opened by the first visit, by tapping the chapter title on Now ("Chapter 2 · Paradise Lost ▾"), and from More. Same code as `wDraw()`'s lower half.

### B. First arrival: three short steps, then Now
1. **Where are you?** Chapter cards (later chapters say "Chapter 3", "Chapter 4", "Chapter 5" with no title), then that chapter's mission list. A small link under it: "Moving from another phone? Paste a backup code".
2. **Your game:** Ultimate Edition yes/no and PlayStation/Xbox side by side (one screen, two taps).
3. **How do you want to play?** (optional; *Skip* is fine). Then **Save and show what's next** → Now, with the Next up card on screen.
No Areas or counts before step 1 is done. A step dot row ("1 of 3") shows how short it is. Keep `st.wNeed` as the trigger.

### C. Now, top to bottom (target: first screen answers "what next", whole page under ~2,000 px)
1. **Chapter title** (tap = Where you are sheet) and progress bar. One count: "Mission 8 of 27 in this chapter · 32 story missions done".
2. **Next up card** (keep: it's the best screen, UX-TEST). Add links where the mission has them, using the cross-links lane's helpers: the place on the map ("Pearl House on the map"), the shop or salon page ("Hairstyles at Pearl House"), and what it unlocks (already *Unlocks: Story looks*).
3. **Waiting on** (keep, only when there is something).
4. **Before the chapter ends**: one block replacing the end strip, the 0/12 list and Grab before. Header "Chapter 2 ends at Checking Out · 11 missions away", the 3 most urgent rows, *Show all 9* (opens Collect on the "Gone after …" filter), *Make a manual save* stays.
5. **Got some time?** (moved up: it's the free-roam answer). Each suggestion keeps its Map button.
6. **Areas row** (from A).
7. **More to do**: one block with a segmented switch, **Side jobs · Near you · Secrets · Ultimate**, one list at a time, 5 rows and *Show all N*. Remembers the last tab (`st.nowTab`). *Near you* says what it's near ("Near Port Gellhorn ▾", picker = the areas) and has *Open on the map* (map with *Near here* from that area).
8. **Stat tiles become links**, at the bottom as a summary: Missions → Missions tab; Saved → More → Money; Together and Profile → the ending tracker (which opens as a sheet; the bottom "Ending tracker" block goes).

### D. Links out of Now (Emma: links wherever possible)
- Row meta icons work without expanding: 📷 opens the lightbox, *Map* opens the pin sheet, *Mission* jumps to it. Bigger tap areas (44 px).
- Every *See all* lands on the matching filter with an address (`#collect/due`, `#collect/ue`, `#secrets`, `#map?near=PG`), using UX-TEST P1 item 4's addresses, so Back returns to Now at the same scroll.
- Hide the "Ch N+" chip on Now rows (keep it everywhere else).

### E. Small fixes found on the way
- "Then: How Do I Look?" on Next up: fits at 420 px now; check it still does at 360 px (PLAN Phase 3 asked for "Next:").
- The end strip partly sits under the bottom tab bar when you scroll to it; give the page enough bottom padding (`--tabs` height + safe area).
- Overlay Escape/Back rules (`ovAny`) need updating once the overlay is only first-run + setup sheet.

## Order to build (one cloud thread, `index.html` only, no data changes)
1. **C4 + C7 + C8** (merge deadline blocks, More to do switch, tiles as links): biggest length cut, Now only.
2. **A** (Areas row on Now, brand → Now, setup sheet) then **B** (first-run steps). Same thread; touches `wDraw()`.
3. **D** (tap-through icons and filtered *See all*): after the cross-links work in the usability lane is live, so it reuses those helpers and addresses.
4. **E** and the spoiler fix (#11).
Add to `tools/smoke.js`: fresh start shows step 1 with no Areas; after setup Now has the Next up card in the first 900 px; the brand button goes to Now; *See all* under Before the chapter ends lands on the Collect deadline filter; Now's page height at Ch 2 is under 2,500 px. Run `check_accuracy.js` (Ch 2 gating) and smoke before go-live.

## Re-running this review
Serve the repo, Playwright 420 × 900, `serviceWorkers: "block"`, init script setting `localStorage["leonida-guide"]` once (remove it for a fresh phone; `'{"done":{}}'` for Emma's state). The overlay scrolls inside `#welcome`, so screenshot it by setting `#welcome.scrollTop` in steps.

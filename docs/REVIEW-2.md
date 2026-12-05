# Whole-app review 2: new ways to improve (5 Dec 2026)

*Asked for by Emma (5 Dec, 20:46 UTC): "see how we can improve further other than continuing the current work". Review only: nothing here is built. It skips everything already in `docs/HANDOFF.md` §4, `docs/REVIEW.md`, `docs/GAPS.md`, `docs/PLAN.md`, `docs/HOME-PLAN.md` and `docs/UX-TEST.md`. Checked on `main` at `02711c6` (after lane 1's floating top bar), served locally and opened with Playwright at 420 px, Chapter 2. `check_accuracy.js`: 1,894 items, 334 exact pins, 92 dashed, 0 problems.*

Ranked by how much each helps Emma while she's actually playing. Effort: S (an hour or two), M (one batch), L (more than one batch). Owner: which lane's files it touches.

## A. While she plays (highest value)

### 1. "Right" / "Not right" on every item and pin (M, lane 1 + a small tool)
`docs/ACCURACY.md` §3 already says Emma confirming something in her game settles it, and 37 "unconfirmed", 32 "one guide" and 9 "one source" marks plus 92 dashed pins are waiting on exactly that. But the only way to tell a thread today is to type it in chat. Add two small buttons to the item card and the pin sheet: **"Seen it: right"** and **"Not right"** (with an optional one-line note, and for pins, "it's here" using the existing Move pin, `st.mv`).
- Store them in a new `st.fb` (`{id: {ok, note, at, ch}}`); include them in the backup code.
- More → Backup gets "Send my reports": copies a short code (or opens the share sheet). A thread pastes it into a new `node tools/read_reports.js <code>`, which prints each report next to the item's sources, so the fix goes in with "Emma, in game" in `docs/CONFLICTS.md`.
- A "Seen it" tick on a dashed pin is the strongest evidence the app can get without screenshots.

### 2. "Looking for" list (M, lane 1)
Clothes, special hairstyles, cars and guns are things she hunts for over many sessions, and there's no way to keep a shortlist. Add a star on items, looks, cars and weapons:
- a **My list** chip on the map (one layer with all starred things that have a pin, shop or salon), on by default once it has anything;
- a Now card "On your list" with the nearest three and a link to each pin;
- "Near here" and "Got some time?" mention starred things first;
- ticking an item or wearing a look offers to take it off the list.
Store in `st.want` (display-only; never touches `done`). Include in the backup code.

### 3. "Playing now" mode (S–M, lane 1)
The phone sits beside the console. One tap on Now opens a plain big-text screen: next mission and who to play, chapter deadlines, the three nearest open things, starred things nearby, and large tick buttons. It keeps the screen awake with the Screen Wake Lock API (works in Safari and home-screen apps on current iPhones; hide the option where it isn't supported) and lets go when she leaves the screen. No new data.

### 4. "New since your last visit" (S, lane 1)
Three threads add pictures, pins and items every hour, and Emma can't see what changed. Keep a compact set of item ids and picture keys she has already been shown (`st.seen`, built on first run so nothing floods in), then show one quiet line on Now: "New since Tuesday: 19 pictures, 12 pins made exact, 6 items". Tapping it lists them, her chapter and earlier first, later chapters counted with their "Ch N" label only. Especially useful for pictures of things on her list (item 2).

## B. Keep her progress safe

### 5. Make storage survive on the iPhone (S, lane 1)
Progress, notes, own pins and the daily copies (`leonida-guide-copies`) all live in `localStorage`. Safari can clear a website's storage after a week without a visit when it isn't added to the Home Screen, which would take the copies with it. Three small fixes:
- call `navigator.storage.persist()` once (asks the browser to keep the data);
- when the page runs in a Safari tab rather than from the Home Screen (`display-mode: standalone` false), show a one-time tip "Add to Home Screen so your ticks are kept";
- **Save backup file**: alongside the backup code, save a `.json` to Files through the share sheet, and make the monthly reminder offer the file.

### 6. Put her own photos in the backup (S, lane 1)
Photos added with "Add photo" live in IndexedDB (`lfg-photos`), and nothing in the backup code or copies includes them, so a new phone loses them. Add them to the backup file from item 5 (the code stays text-only), with a size shown before saving.

## C. Speed and offline

### 7. Draw each view the first time it opens (M, lane 1)
At start-up the page builds about 17,700 elements, and about 15,000 of them are in views she isn't looking at (Missions 4,900, More 8,500, Collect 1,700). Building Missions, Collect and More on first visit instead (and the long lists in pages of ~100 with "Show more") would make opening the app and scrolling noticeably quicker on a phone, with less memory used. Keep search working by searching the data, not the drawn page (check the search code first).

### 8. "Save for offline" and a cache limit (M, lane 1, `sw.js`)
The offline cache (`sw.js`) keeps what she has already opened, forever, with no limit. Add one button in More: "Save my chapter for offline", which fetches the picture packs and place photos for Chapters 1 to her chapter plus the poster tiles at the zooms the map uses, showing the size first. At the same time cap pictures and tiles in the cache (drop the least recently used past ~300 MB) so the phone doesn't fill up.

### 9. Bigger tap targets on the chapter bar (S, lane 1)
On the home screen the chapter buttons are 74 × 20 px and the header link is 64 × 26 px; easy to miss with a thumb. Aim for at least 40 px tall (padding, not bigger text). Add a regress check that fails on any button under 32 px on the first screen.

## D. Getting facts right with less effort

### 10. Checks run automatically before every deploy (S, workflow; touches `.github/workflows/pages.yml`)
The Pages workflow deploys whatever lands on `main`. Add a job before `deploy` that runs `node tools/check_accuracy.js` and `node tools/smoke.js` (Playwright is available on GitHub's runners) and stops the deploy if either fails. Then a slip by any thread can't reach Emma's phone, and /go-live's proof becomes "checks green, deploy green".

### 11. Publish only the app, not the notes (S, workflow)
The repository is public and Pages serves the whole folder, so `docs/` (handover notes about Emma's play and rules), `tools/` and `.claude/` are readable on the live site even though `robots.txt` hides them from search. Upload only the app (`index.html`, `sw.js`, `manifest.json`, icons, `data/`, `vendor/`, `img/`, `op/`, `pp/`, `pt/`, `mt/`) by copying them into a `_site` folder in the workflow. That also shrinks each upload. (Making the repository private would need a paid plan for Pages; worth asking Emma.)

### 12. A weekly "new leads" job (S to set up, ask Emma first)
Open GTA 6 Map's `locations.json` (reachable from the cloud) and the GTA 6 Wiki change all the time. A scheduled cloud job once a week could diff them against our data and write `docs/LEADS.md`: new spots near nothing we have, renamed places, new collectible types. It writes leads only, never data. It uses usage each week, so it's Emma's call.

### 13. One confidence flag instead of three phrases (M, lane 2 + lane 1)
"(unconfirmed)", "(one guide)" and "(one source)" are typed into text in 78 places, so they can't be counted, filtered or shown as one badge. Move them to a data field (like the `r` flag on side jobs), show one consistent badge, and have `check_accuracy.js` print "unconfirmed: N" so the number visibly goes down as item 1's reports come in. (GAPS "borrow" 5 asks for the badge; this is the mechanism under it.)

## E. Structure and workflow

### 14. Keep the repository a manageable size (S now, L later)
The site is 449 MB (picture packs 175 MB, poster tiles 103 MB, place photos 85 MB, detailed tiles 66 MB) and the git history is about 700 MB. GitHub Pages sites are limited to 1 GB, and every new cloud thread clones the whole history before it starts.
- Now: keep picture packs append-only (they are today: `op/yt1.json` has one commit; say so in `docs/VIDEO-STILLS.md` so nobody starts rewriting packs); have `check_accuracy.js` print the site size and warn past 800 MB.
- Later, if it gets close: move pictures to a second Pages repository and load them from there (the same idea as the frozen artifact's workaround).

### 15. Per-lane log files (S, docs)
`docs/HANDOFF.md` is 56 KB and its Log entries are out of time order because three lanes append to the same spot (and conflict there on merges). Give each lane `docs/log/lane-1.md`, `lane-2.md`, `lane-3.md`, keep only the newest entry per lane in HANDOFF, and move the rest to `docs/HISTORY.md` at the end of each round.

### 16. Picture captions as alt text (S, lane 1)
All 374 pictures on the home screen have no `alt`. Using the caption that's already stored would show something useful when a picture fails to load (bad signal) and makes the app readable with VoiceOver.

## Suggested order
1. Quick and safe, one lane 1 batch: **5, 6, 9, 16**, plus **10 and 11** in the workflow.
2. Then the play features: **2 (Looking for)**, **1 (Right / Not right)**, **3 (Playing now)**, **4 (New since)**.
3. Then speed: **7**, **8**.
4. Process when a lane is free: **13**, **15**, **14**; **12** only if Emma says yes.

Decisions for Emma: whether to make the repository private (item 11), and whether to run the weekly leads job (item 12). Everything else can go ahead in the normal lanes.

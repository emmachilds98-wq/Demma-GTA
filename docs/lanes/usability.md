# Lane: Review whole app and fix usability

**Owns**: `index.html`, `sw.js`, `tools/*.js`, `.github/workflows/`, `docs/REVIEW-*.md`, `docs/archive/UX-TEST.md`, `docs/archive/HOME-PLAN.md`

**Branch and PR**: `claude/project-thread-y4sc2v`, draft PR (link in the Progress line below)

**Plan (wave 5, 7 Dec 2026)**: Whole-app review at 360/420/1280 px: bugs, confusing flows, slow views; ideas from other GTA 6 sites built our own way (no copied text, images or layouts). HANDOFF §4 lane 1 items 4–7 (map filter walk, related buttons on search rows, Near: map centre chip, desktop layout). A `regress` scenario per fix.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 8 Dec 05:40 UTC, batches 3-5: Good to know (finds; GOOD for shops/salons/looks), Pins strength + Peek chips. Checks green. Next: merge Guns search groups, map filter walk, one page per thing.
- 8 Dec 02:10 UTC, batch 2: map Focus chip, search groups fold past 7 hits, Right / Not right on layer spots + send nudge at 5. check_accuracy 0, smoke 0, regress 245/245 at 420. Next: Collect folded by group, one page per thing, merge Guns groups.
- 7 Dec 23:20 UTC, batch 1 (review findings, search and layout). Walked all six tabs at 420 and 1280 with Emma's save: no console errors, no overflow. Fixed: (1) search offers a **Pages** group first when you type a page's name or a plain question ("codes", "controls", "backup", "dont", "100%", "how to make money"; `PAGEIX` in `index.html`); (2) search scores on card text without the button rows, so "photos" went from ~950 hits to ~15 and "map" stops matching every card; (3) place words (atm, hospital, gun shop, petrol) list Places first; (4) desktop map: page widens to 1280 px and the map fills the window height (≥1000 px wide); (5) More: Codes, Controls and Don't moved up, Your look section (also a tab) moved to the end; (6) three credit titles had broken dashes ("â€“"), fixed in `stills.json` and rebuilt. Regress +5 search scenarios. Checks: check_accuracy 0 at Ch 2, smoke 0, regress 242/242 at 360, 420 and 1280. PR 57 (draft).
  Next step: §4 lane 1 item 4 (map filter walk) and the "Near: map centre ▾" chip; then "Guns" appears twice in search for some words (catalogue group and the special-guns group), merge them.

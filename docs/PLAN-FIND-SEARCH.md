# Plan: find things, trust the map filters, search every chapter (Emma, 5 Dec 2026 17:49 UTC)

Emma's brief, kept for its detail. **Folded into `docs/HANDOFF.md` §1 and §3–4 on 5 Dec 18:50 UTC** (Emma's 18:35 brief): the rule change is done (`check_accuracy.js` §2 rewritten), search fixes are live; the filter walk and search work are lane 1's items 3–4 there.

## Rule change
All chapters' information is accessible, not hidden because her save is earlier (she's in Chapter 2). Keep chapter labels clear and offer an optional **Current chapter** filter that the player chooses. Never silently hide later-chapter results. This replaces the old "nothing from a later chapter shows" rule; `check_accuracy.js`'s Ch 2 gating check must change to "later-chapter items are labelled and the current-chapter filter hides them only when on".

## Protect the data
- Before edits, record the starting item ids, pins, areas and saved-progress behaviour (`localStorage` `leonida-guide`: done ticks, notes, personal pins).
- Don't remove or merge items, pins, notes or progress without writing down why, and keep old ids working through a migration.
- Regression checks: filter changes, search, reload and merges must not drop items, pins, completed ticks, notes or personal pins.

## Lane 2 (`index.html`): map filters and map display
- Diagnose through player tasks, not bug names. Likely bug: from defaults, turn on ATMs alone → chip lights but the Filters button shows no active state or count. The active indicator must reflect every non-default setting.
- Exercise every control: pin categories, place categories, ATMs, story, deadlines, edition extras, completed, labels, character, region, map style. Show all → one category → Clear all → Defaults; search a place while its category is off; change filters, close/reopen the sheet, reload, return to the map. Controls, markers and counts must agree. Test at 360, 420 and 1280 px.
- Record each failure as steps, expected, actual; fix confirmed ones.

## Lane 2 (`index.html`): search
- Default scope: all chapters; explicit Current chapter filter; never hide later results silently.
- Cover missions, secrets, encounters, people, side quests, finds, rewards, items, weapons, cars, clothing, shops, services, map places. Aliases and clue terms ("crazy tractor" → Caleb and his encounter).
- Group by type, label the chapter, rank exact matches first, keep the search text and return location when opening a result or pin.
- Test: Klose, Arrow Gas, grill, Barnacle, Pfister Comet, and a verified later-chapter name while set to Chapter 2.

## Lane 1 (data and docs, not `index.html`): discovery sweep
- Player posts are leads, community maps are indexes, gameplay or independent sources confirm. Start: r/GTA6 discoveries, the tractor encounter report, VI Extra, GTADB's random-events map, the Caleb tractor guide. Look past mission lists: odd people, roadside incidents, multi-step quests, hidden follow-ups, places, clues, items, rewards.
- Per candidate: source URL and date, name and aliases, category, region, chapter and character, trigger, steps, follow-up, people and items, reward, video timestamp, source lineage, confidence. Dedupe by name, place, character and reward (`docs/SWEEP-SEEN.md`). Label lead / corroborated / verified in game / disputed; guide sites copying one source count once.
- Existing source and image rules apply; images only with licence or creator permission. Never ask Emma for screenshots.

## Validation and finish
- `tools/check_accuracy.js` must handle Windows line endings (CRLF) without a workaround.
- Accuracy checks for Chapters 1–5; smoke at 360, 420 and 1280 px; regression scenarios for all-chapter search, filter counts, map markers and persistence.
- Update PLAN and HANDOFF (changed, verified, open conflicts, next work); finish with /go-live. The coordinator merges the lanes one at a time.

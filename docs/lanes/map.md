# Lane: Add missing map spots and fix pins

**Owns**: `data/map.js`, `docs/pins-sources.json`, `docs/PIN-CHECKS.md`, location rows in `docs/CONFLICTS.md`, `mt/`, `pt/`, `tools/map-icons/`

**Branch and PR**: `claude/project-thread-u72lq0` (PR link in the first Progress line)

**Plan (wave 5, 7 Dec 2026)**: Verify pins toward exact (ACCURACY §4: landmark, two maps within ~50 m, or a still; never call one-map spots exact); EV chargers `ev` and street food `sf` second sources; missing spots from allowed maps; `cp` chapters (Rusty Anchor merch, Donnie's hat); 42 dashed rings.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- PR: https://github.com/emmachilds98-wq/Demma-GTA/pull/59
- 7 Dec 23:10 UTC, batch 1: Open GTA 6 Map sync b281536 → 0ff2177: 303 new find spots appended (dashed), 55 flamingos moved hp → cf, 3 corrected spots (card → loot box, Great Uncle Sam card moved, Shrooms removed), uv99 ring 40 m; inventory moved rows; PIN-CHECKS wave 5 section. check_accuracy 0, smoke 0. Next: batch 2, verify dashed pins against the GTA VI Field Guide map (built-in browser on Emma's PC) and make two-map matches exact.
- 7 Dec 23:30 UTC, batch 2: 65 dashed layer spots exact (Field Guide dot is the same thing or the named place within 50 m; list in PIN-CHECKS). check_accuracy 0, smoke 0, regress 420: 236/237, the one fail (pin sheet "tapped pin above the sheet", 298 vs 293) also fails on main, so not from this lane. Next: batch 3, 95 new random events + 28 easter eggs from the sync as leads, name-matched to ENC/SECRETS.
- 7 Dec 23:45 UTC, batch 3: 127 new encounter/easter-egg/side-mission spots in `rl` as dashed leads, 30 linked to their cards with chapters (PIN-CHECKS). check_accuracy 0 at Ch 1 and Ch 2, smoke 0. Next: second sources for `ev`/`sf` (only 13/20 near any Field Guide dot, none the same thing) and the unlinked leads; then re-sync Open GTA 6 Map after its next update.

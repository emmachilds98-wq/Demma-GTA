# Lane: Content (data)

**Owns**: rows in `data/*.js` except pictures; `docs/SWEEP-SEEN.md`, `docs/CONFLICTS.md`, `docs/SOURCES.md`. Map pins: `docs/lanes/map.md`. Looks: `docs/lanes/looks.md`. Older progress: `docs/archive/content-lane-to-28-Dec-2026.md`.

**Next step** (2 Jan 2027, later): C4 (`VGET`) and C7 are done for this pass: card, flamingo and Ahol spots checked against a second map, three one-source entries settled. Left: about 276 dashed pins and some one-source details (r65, r74, r119, r123, e8, e158 and others), which need a source not yet seen; second sources for `VGET` rows marked one source. No new PC needed.

**Useful to know**
- Walkthroughs: `WALKM` (missions) and `WALK` (side jobs) in `data/missions.js`; later additions sit at the end of the file as `Object.assign` lines. The card shows `need`, `fail` ("If it goes wrong"), `done`, `reward`, `u` (unsure) and `src`.
- Encounters: `ENC` is `[id, name, chapter, region, where, what happens, reward, who, flag, kind]`; outcomes and payouts are in `ENCX`.
- Vehicles: `VINFO[id]` is `[register cost, sale price, tracker, mod specialist, seen around, flags, seats, storage]`.
- An activity or find opens a map layer when its id is in that layer's `items` (`data/map.js`).

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 28 Dec: review, SOURCES and UPGRADE-PLAN written; "If it goes wrong" on 36 missions (24 re-checked against quoted text and corrected); 13 activity map buttons; 4 encounter rings.

28 Dec 2026: UPGRADE-PLAN items 1 and 2 done. Next: the queue's next data item (one-guide confirmations, then map).

# Lane: Content (data)

**Owns**: rows in `data/*.js` except pictures; `docs/SWEEP-SEEN.md`, `docs/CONFLICTS.md`, `docs/SOURCES.md`. Map pins: `docs/lanes/map.md`. Looks: `docs/lanes/looks.md`. Older progress: `docs/archive/content-lane-to-28-Dec-2026.md`.

**Next step** (2 Jan 2027): C1, C2, C3, C5, C6, C8, C9 and C10 are done. Now, from the user's 2 Jan brief: C4 again in depth (how to get each vehicle), then C7 (doubtful card spots, dashed pins, one-source entries).

**Useful to know**
- Walkthroughs: `WALKM` (missions) and `WALK` (side jobs) in `data/missions.js`; later additions sit at the end of the file as `Object.assign` lines. The card shows `need`, `fail` ("If it goes wrong"), `done`, `reward`, `u` (unsure) and `src`.
- Encounters: `ENC` is `[id, name, chapter, region, where, what happens, reward, who, flag, kind]`; outcomes and payouts are in `ENCX`.
- Vehicles: `VINFO[id]` is `[register cost, sale price, tracker, mod specialist, seen around, flags, seats, storage]`.
- An activity or find opens a map layer when its id is in that layer's `items` (`data/map.js`).

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 28 Dec: review, SOURCES and UPGRADE-PLAN written; "If it goes wrong" on 36 missions (24 re-checked against quoted text and corrected); 13 activity map buttons; 4 encounter rings.

28 Dec 2026: UPGRADE-PLAN items 1 and 2 done. Next: the queue's next data item (one-guide confirmations, then map).

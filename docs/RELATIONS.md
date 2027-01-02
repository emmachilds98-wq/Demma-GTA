# Linked records: the shape (2 Jan 2027)

From Emma's product brief (`docs/PRODUCT-BRIEF.md` §3): one relationship system on stable ids, links made from data, both ways, checked.

## How it works
- **One builder:** `relGroups(id)` / `relBox(id)` in `js/rel.js` return the "Linked" groups for any record. Item pages (`ipOpen`) add the box at the end. Never hand-write related links into page code again; add data instead.
- **Links worked out from data we already keep** (no copying needed):
  - Special guns (`WUNQ`): base gun ⇄ special version ⇄ where it's got (`WUNQ[6]`: a find `g…`, shop `n…`, gang operation `go…`, encounter, mission).
  - Which shops stock a gun: `WSTOCK` kind → `SHOPS` type; a shop page lists the guns sold there.
  - Guns of the same type, best first (the all-round ranking).
  - Names found in a record's own text, `COL_LINK` and story order, in both directions (`RLI`); a `RELS` row is only needed where no text or list says it.
- **Hand-kept links** only where no data file says it: `data/rel.js`, `RELS` rows `[from id, kind, to id, note]`.

| kind | from side shows | to side shows | example |
|---|---|---|---|
| at | Where | Found here | a car → the place it spawns |
| in | Part of | Includes | a collectible → the set or mission it belongs to |
| gives | Gives you | Comes from | a mission → the car or gun it rewards |
| needs | You need | Needed for | a mission → the equipment it needs |
| with | People | Appears in | a mission → a character (wiki id) |
| near | Nearby | Nearby | a secret → a shop next to it |
| like | Similar | Similar | two look-alike cars |

Rules: use existing ids only (never renumber); `note` is a few words in our own words; one row per link (the reverse is automatic); chapter labels come from the records themselves. `check_accuracy.js` fails on an id that doesn't exist.
Content lane fills `RELS`; app lane owns `js/rel.js` and where the box shows.

# Long-term update plan (kept current; last updated 9 Dec 2026, 01:50 UTC)

Emma (9 Dec): "make sure our long term update plan with gaps and things like this are up to date." Each lane edits its own section when a batch lands; the newest dated line wins. Rules and state stay in `docs/HANDOFF.md`; this file is the plan and the gap list.

**Where the app stands** (`node tools/check_accuracy.js`): 2,254 items; 372 exact pins, 111 dashed, 41 shaded areas. Pictures: `docs/COVERAGE.md`.

## Standing aims (Emma)
- Full info for every chapter, chapter-labelled, no spoilers in chat. Everything other sites show should be in our own design so she never has to link out. Keep research, learning and content going continuously; push finished, checked work to `main` without asking.
- Use less: two lane threads plus pictures on her PC, big batches (HANDOFF §3).

## Lanes: now, next, gaps

### UI (app lane)
- **Now/done (9 Dec)**: app updates itself on open and on return (build stamp + version.json, "Updated" note); Small/Big cards remembered per Your look tab; My items (Owned and Wanted) replaced Salon trips; tattoo catalogue as cards; Controls holds buttons only (each control leads with a button box); new How it works page for mechanics; Clothes and Jewellery as picture cards in Your look with "Buy at" shop links (Clothes shops tab removed); tabs reordered; side menu splits Controls and How it works topics per area; sticky Jump to rows on long pages; Who's who by chapter; map pins with own symbols, fewer small clusters, chosen pin dims the rest with a Show all pins bar.
- **Next**: map filter walk (Near here on the map centre already exists); one page per thing; tattoo pictures as the pictures lane adds them.
- **Gap**: remaining outbound links are the credits list, the Google image search on photo actions and the style-shop links in `looks.js`; remove each as our own version covers it.

### Depth and guides (content lane, this thread)
- **Done**: walkthroughs for every chapter (137 entries, 56 with map spots, 43 steps with place links); optional chains; loot-bag sharing, Guns at a glance (gun colours), fishing (35 fish), map icons, police stars, collectible rewards, replays and saves, phone extras, Port Gellhorn and Key Lento district guides, finds and magazine confirmations.
- **Next** (fences guide done 9 Dec): district guides for Grassrivers, Hamlet, Ambrosia, Leonida Keys and the rest (Port Gellhorn, Key Lento and Vice City arrival done), each chapter-labelled; fences and selling stolen goods guide; deeper mission tips (approach, hidden objectives, missables) wherever a second guide adds something; disguises and robbery outfits; safehouses and Social media detail.
- **Method**: check each topic against the app first (many are already covered), then write only what's missing, marked "one guide" until a second agrees.

### Research
- **Now/next**: fighting moves, vehicle spawns, shops, and partial clothing brands (Callus, Podium and souvenir shops still have no list); new-sites sweep (`docs/SWEEP-SEEN.md`); encounters still on one source (about 75).
- **Gap**: some sites block tools (IGN, MeowDB, Fandom, GTA Wiki): study only through pages Emma saves.

### Pictures (Emma's PC only)
- **Order**: salon looks, then jewellery, then about 1,000 clothes, then cars (`tools/video-stills/batches/batch43-plan.json`). Leads in `docs/PICTURE-QUEUE.md`.
- **Gap**: 313 finds/secrets/encounters, most salon looks, about 80 shops and many cars have no picture yet.

### Pins and map
- **Now**: 372 exact, 111 dashed, 41 areas; second sources for `ev` and `sf`; 97 unlinked `rl` leads.
- **Next**: turn dashed pins exact where two sources agree (`docs/PIN-CHECKS.md`); add map refs to walkthrough steps as coordinates appear (`docs/WALK-PLACES.md`); re-sync Open GTA 6 Map.

## Gaps with no source yet (not guessed; shown as unconfirmed)
- **Special-car prices**: some one-guide register costs and sell values (`docs/CONFLICTS.md`).
- **Moses sell bonus**: what the +10% is measured against (open clash; needs a third source or an in-game check).
- **Garage totals**: 20 vs 22 garages and the owned-car cap (PowerPyx vs Red Bull vs another).
- **Places with no position**: about 13, among them Big House Storage, Evelyn Andrews Antiques, Los Bollos, Wyman's salvage and Donnie's Auto.
- **Meteorite total**: counts disagree between sources.
- **Chapter 1 end and Family Savings**: MetaForge says it stays, RetroBroker says it is drained (CONFLICTS).
- **Weapon colours**: guides say grey/white, blue, gold; Emma saw green. The app says to go by the wheel; confirm in game when she can.
- **Editions and pricing**: skipped on purpose.

## Review checklist for each lane's next batch
1. Grep `docs/SWEEP-SEEN.md` before reading a source. 2. One push, one go-live, one short Log entry. 3. `check_accuracy` and `smoke` always; `regress` only if UI, map or search changed. 4. New facts: own words, chapter label, "one guide" if single-sourced, credit in Sources if a new site.

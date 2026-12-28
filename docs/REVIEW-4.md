> **Superseded 28 Dec 2026 by `docs/UPGRADE-PLAN.md`.** Background only.

# Review 4: product review and next-upgrade plan (8 Dec 2026)

*Asked for by Emma (8 Dec, 00:40 UTC): "Keep working on from the previous branches that got stopped. Confirm everything we've added and done in the last 2 days and what the plan is for the next upgrades. Review as the product manager in co-operation with me as final reviewer and then give recommended improvements and further gaps to fill."*

**How it was checked**: `main` at `594ab9c` (PRs 56 and 58 merged today), served locally, Playwright at 420 × 860 (and the regress suite at 360 / 420 / 1280), Chapter 2 start state. Walked Now, Missions, Collect, Your look (Grills, Jewellery), Map, More and five searches. No console errors, no sideways scroll. Numbers from `check_accuracy.js`, `smoke.js`, `coverage.js` and the data files.

Earlier reviews: `docs/archive/REVIEW.md` (done), `docs/archive/REVIEW-2.md` (done but item 15), `docs/archive/REVIEW-3.md` (batches 1–4 done; section F partly done, see §3). This file doesn't repeat what they cover.

## 1. Stopped work, picked up today
- **Open PRs at the start**: 56 (pictures lane: picture plan, 36 new CC BY videos logged, batch 43 plan) and 58 (looks lane: grills, 17 more jewellery pieces, full mod shop menu, clothes price-list links). Both were finished and checked by their lanes but never merged because wave 5 stopped. Merged into `main` today; check_accuracy 0 at Ch 2, smoke 0, regress 242/242 at 360, 420 and 1280; Grills page looked at 420 px.
- **Every other branch** is already on `main`. Only the frame-transfer branches (`claude/frames-46`, `claude/project-thread-z072ke*`) and the old `claude/atms-open-gta6-map` (its work landed another way) differ; none should be merged.
- **Old threads still marked as waiting**: "Review the app as a user", "Make the app easier and safer", "Find new ways to improve the app" and "Fix special weapon stats and catalogue". All their questions were answered on 6 Dec (HANDOFF §4: app-only site yes and done, no weekly job, top bar fixed, REVIEW-3 Q1–Q4) and their work is live. Nothing left to finish; they can be closed.
- **Lanes not finished when wave 5 stopped** (from `docs/lanes/*.md`, next steps kept there): usability (map filter walk, "Near: map centre" chip, duplicate "Guns" group in search), content (Ch 1 short mission rows, side-job requirement checks), map (`ev`/`sf` second sources, 97 unlinked new leads), looks (batch 2), pictures (batch 43 capture, needs Emma's PC).

## 2. What was added on 6–7 December (plain language)
About 230 commits; items went from 1,894 to 2,092; exact pins from 334 to 352; map layers to 40 with about 6,250 points.

**Easier to use**
- Cards and pin sheets cleaned up: one red "Gone after Ch N" badge is the only deadline, an amber "Easiest in Ch N" tip for things that come back, chapter badges only on later things, the item's picture first on a pin sheet, the same buttons in the same order everywhere.
- Your look became its own bottom tab; Secrets moved under Collect (old links still work).
- The map now follows the game's own pause-map index (Personal, Story, Robberies, Activities, Exploration, Vehicles, Weapons, Style, Food, plus Other places), with a Hide spoilers switch, Clear all / Show all, Deadlines only, Near here and "Nearest to" for the list under the map.
- Place, shop and mission names in card text became links that open them.
- Home (Now) is shorter: one "Before the chapter ends" block, one "More to do" list at a time, stat tiles as links.
- Hunt list: a Found tick on every collectible, hobby and stunt spot, district counts, and "Next nearby" to hop to the closest one you haven't got.
- Area pickers with found counts on Collect and Secrets, "counts towards 100%" lines, set rewards on collectible cards.
- Search: a Pages group ("codes", "backup", "how to make money"), cars and guns by name, related buttons on rows, place words list places first, results start at the top, no sideways scroll.
- Full-page item view for cars and guns, with Found ticks and Compare.
- Save for offline, a capped cache, faster start; the live site publishes only the app files; deploys run the checks first and cache the test browser.
- Wider desktop layout: the map fills the window on a PC.

**More to read and do**
- Story: tips and objectives for every Chapter 1 mission and most of Chapters 2–5, 14 more choices, 8 more "what happens while you wait", 22 side-job walkthroughs (start, steps, choices, failure, reward), the serial-killer quest's endings and consequences, more than 25 people and groups added to Who's who.
- Mechanics: new tip groups (food and sleep, training, fuel and repairs, homes and garages, busted or wasted, fishing, hunting, phone apps, relationships, weather, impound, driving, early money).
- Content: more safe and door codes (71 in all), 47 service vehicles (all 277 base models now in the car list), encounters to `r134`, secrets to `e124`, strip clubs and nightlife, car register costs second-sourced, guns' how-to-get and calibres.
- Your look: grill sets and parlours, 32 jewellery pieces with guide links, clothes brands linked to full price lists, the full mod shop menu with prices.
- Map: 62 open-world finds moved to the chapter they really open in (recorded), Open GTA 6 Map synced (303 new find spots, flamingo spots fixed), 65 layer spots exact through the Field Guide, 127 new encounter and easter-egg leads, basketball hoops and murals layers.

## 3. Product review (what works, what doesn't)
**Working well**
- Spoiler rules and data safety hold everywhere I looked; every check is green and the deploy now refuses to publish if they fail.
- Coverage of story, side jobs, tips and codes is now deep: 22 side jobs have full walkthroughs and Ch 2 missions have tips.
- Finding things is much better: game-style map index, name links, Hunt list, Next nearby.

**Problems found (evidence in brackets)**
1. **Pictures are the weakest part, and it's the part Emma asked for most.** 313 of 469 finds, secrets and encounters have no picture; 379 of 414 salon looks show a drawing; 67 clothes shops and 223 of 279 cars have none (`docs/COVERAGE.md`). Her next mission is at Pearl House, and a CC BY video of its menu is already queued (`G7j-BmK8idU`).
2. **The map opens very busy.** At Ch 2 it starts with 621 pins and all 40 layers on; at phone width the clusters cover most of the island. That's Emma's chosen default (show everything), but there's no one-tap way to see only what matters right now.
3. **Broad questions give huge result pages.** "where to buy guns" returns about 64,000 characters of results at 420 px; the answer is in there but you have to dig.
4. **Collect is very long.** About 11,600 px at 420 px with everything listed; the Area picker helps once you know it's there.
5. **Too much still says "one source".** 594 one-source or unconfirmed markers in the data; 131 dashed pins and most of the 6,250 layer points are one-map. Right / Not right reports exist (More → Backup), but nothing in the repo shows any have been read yet; they're the cheapest way to settle these without screenshots.
6. **Only cars and guns get a full item page.** Finds, shops and looks still open as cards in a list; the "Good to know" answers (missable? counts for 100%? can you keep it?) from REVIEW-3 F7 aren't built.
7. **Car facts are thin past the stats.** 181 of 279 cars have register/price info; no sell value, tracker, seats or drive yet; 19 prices still "(one guide)".
8. **Working cost.** Wave 4 and wave 5 both stopped on usage limits. The full regress suite takes over 10 minutes at 1280 px, the 420 px pin-sheet check still flakes now and then, and five lanes plus a merger meant two finished PRs sat unmerged.
9. **Repo clutter.** About 65 old branches from 3–7 Dec are fully merged or obsolete; harmless, but they make "what's unfinished?" slow to answer.

## 4. Plan for the next upgrades (best first)
Effort: S (an hour or two), M (one batch), L (several batches). Owner in brackets.

**Now: helps while she plays Chapter 2**
1. **Picture batch for Chapter 2 and her next mission** (M; pictures lane, Emma's PC): Pearl House menu (`G7j-BmK8idU`), the three salon-menu leads (PICTURE-QUEUE "Salon menus"), Ch 2 clothes shop fronts, then batch 43 cars. Needs a desktop-app session on her PC; she doesn't have to do anything else.
2. **A "Focus" chip on the map** (S; usability): one tap shows only her next mission, deadlines, Looking for and the places near the map centre; one more tap goes back to everything. Show-all stays the default. *Needs Emma's yes (question 1).*
3. **Short answers first in search** (S; usability): for question-type searches, show the Pages/answer row and the top 5 of each group with "Show more", so no result page runs past a few screens. A regress scenario on "where to buy guns".
4. **Make Right / Not right easier to reach** (S; usability): put the two buttons on every dashed pin sheet and one-source card where she's standing, and a "Send my reports" nudge once there are five. Each report she sends clears a "one source" mark.

**Next: deeper and tidier**
5. **One page per thing** (M; usability with content fields): extend the cars/guns full page to finds, shops, salons and looks, with a "Good to know" box (missable, counts for 100%, can you keep it, which character).
6. **Collect folds by group** (S; usability): groups collapsed with counts, last open group remembered; the Area picker moved into the header.
7. **Looks lane batch 2** (M; looks): hair, tattoos and clothes rows with price, shop or salon, character and a link to a picture until our own still exists; exact pins for every salon and clothes shop she can reach.
8. **Car facts** (M; content): sell value, tracker, seats, drive for the 98 cars with no VINFO, and second sources for the 19 one-guide prices.
9. **Pins toward exact** (M per batch; map): Field Guide two-map pass over the 131 dashed pins and the 97 unlinked leads; `ev`/`sf` second sources.

**Later**
10. Faster checks (S; usability): run the three regress widths in parallel and fix the pin-sheet flake, so a full check takes minutes, not a quarter of an hour.
11. A 100% page that counts from her ticks (M; REVIEW-3 F3: Story, Exploration, Discovery with "needed" vs "have").
12. Thin encounters against the big community lists (L; content): 132 in `ENC` against 538/644 community entries (many duplicates), two sources each.
13. Desktop as a second screen (M; usability): side navigation and map plus list side by side at 1280 px.

**How to run it without hitting limits again**: two lanes at a time (one app/usability lane, one content/map/looks lane rotating) plus the pictures lane only when Emma's PC is on; each lane merges its own PR after the checks pass instead of waiting for a separate merger; regress only at the widths a change touches until the final go-live run.

## 5. Content and data gaps to fill
| Area | Now | Gap |
|---|---|---|
| Pictures: finds, secrets, encounters | 156 of 469 | 313 with none (Ch 1–2 first) |
| Pictures: salon looks | 35 of 414 | 379 drawings; salon menus past the starters have no CC BY source yet |
| Pictures: shops | 87 of 170 | 83, 67 of them clothes shops |
| Pictures: cars / guns | 56 of 279 / 37 of 75 | 223 / 38 |
| Pins | 352 exact, 131 dashed, 41 areas | dashed pins need a second map or a still |
| Map layers | 40 layers, ~6,250 points | most one-map; 97 new leads not yet linked to a card |
| One-source facts | 594 markers | Right / Not right reports, second sources |
| Cars | 181 of 279 with VINFO | sell value, tracker, seats, drive; 19 one-guide prices |
| Encounters | 132 | community lists are far longer; scene-only events with no reward wait for Emma's answer (HANDOFF §4) |
| Open conflicts | about 20 (HANDOFF §6) | settled only by on-screen evidence |

## 6. Questions for Emma
1. **Map Focus chip**: add a one-tap "Focus" view (next mission, deadlines, Looking for, nearby places) while show-everything stays the default? Recommended: yes.
2. **Old branches**: delete the ~65 merged or obsolete branches on GitHub (all their work is on `main`; the frame-transfer branches stay)? Recommended: yes.
3. **Pictures**: next time your PC is on, may a picture thread run there for the Chapter 2 batch (Pearl House first)? Recommended: yes.

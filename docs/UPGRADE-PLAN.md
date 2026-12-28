# Upgrade plan (review of 28 Dec 2026)

*The one ranked queue for new work. Sources: `docs/SOURCES.md`. Emma is in Chapter 3: chat replies give counts, never later names. Check an item is still open first (`git log`, HANDOFF Log); strike it here when done, and add new ideas here, not in new files.*

## Where the guide stands (measured, not guessed)
- 4,775 items; 410 exact pins, 215 dashed, 39 areas; 7 placed by a guess, 3 of which can happen anywhere. 815 of 911 list entries open the map.
- Every mission but one entry has a walkthrough. "If it goes wrong" now covers 25 of 38 in Chapter 3 and 24 of 50 in Chapters 4 and 5.
- Two site hunts on 28 Dec found almost nothing we lack. The gains now are in **accuracy, depth per mission, pictures and ease of use**, not more lists.

## Ranked
| # | Upgrade | Why | How | Lane, size |
|---|---|---|---|---|
| 1 | **Make the car sale prices consistent** | We hold 271 prices from mixed sources: about 145 are the figure with a 10% bonus, about 90 the plain one. GTABase's figures run exactly 10% above Dexerto's (gtamapped counts 54), and GTA+ adds 10% at Pay 'n' Spray (Push Square, Rockstar via GamesRadar+) | `VINFO[id][1]` in `data/weapons.js`. A price is boosted if it divides by 11 and price x 10/11 is a multiple of 50 (21 prices fit both: check those by source). Confirm on a sample against Dexerto, store the plain price, say "+10% with GTA+" once | Data, small |
| 2 | **"Keep your Professional rating" line on each mission** | The Criminal Profile affects the ending, yet only 11 of 145 walkthroughs say what earns or costs the bonus. Lootmapped's pages state it per mission | One pass over Chapters 3 to 5, then 1 and 2. Same pages: check our choices, rewards and missables as you go (Chapter 4 before she gets there) | Data, one big batch |
| 3 | **Real pictures where there are none** | Private site: about 63 secrets, 29 encounters, 31 cars, 20 shops. Public: 229 of 505 finds, secrets and encounters (`docs/COVERAGE.md`) | Chapter 3 first. GTA BOOM guide pages are the best current source | Pictures, PC |
| 4 | **One full page per mission and secret** | Cars, guns, finds and shops have one; missions spread steps, choice, map, pictures and warnings over folds | From the app lane's own next steps; also Activities ahead of guns for shared words, a "how to hack" answer, and the floating Back circle covering row arrows on Collect | App |
| 5 | **Confirm the one-source items** | 36 finds, 32 secrets and 17 encounters still say one guide or unconfirmed | Eggflag, Dexerto, gtascoop, Field Guide pages. Never count a copy (`docs/SOURCES.md`) | Data |
| 6 | Firm up the map | 215 dashed spots, 4 real guesses (r59, r60, r61, v36), multi-spot finds with a layer but no button | Field Guide dots and MapGenie on the PC as the second map; `docs/MAP-LINKS.md`, `docs/PIN-GUESSES.md` | Data + PC |
| 7 | Rest of the "If it goes wrong" lines | 13 in Chapter 3 and 26 in Chapters 4 and 5, many of them calls or payments with nothing to say | Output Lag "fixes" sections, gtasixguide | Data, with 2 |

**Every week**: patch notes, Known bugs and money-glitch check. **After a patch**: Open GTA 6 Map diff, prices, bugs.

## Don't spend usage on
Another broad site hunt without a patch or a named gap; "thin" encounters (they are tiny events with nothing more to say); anything already in `docs/SWEEP-SEEN.md`.

## Paused by Emma (ask first)
Goal start screen, saved hunt routes, mission info line. Idea not started: the in-game-style gun and car menu (`docs/archive/HANDOFF-to-28-Dec-2026.md` §4a).

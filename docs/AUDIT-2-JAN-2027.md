# Audit against the product brief, 2 Jan 2027

How: the private build at 390 px, 360 px and 1366 px, with a Chapter 3 save. Every item page was opened by script (1,691: missions, side quests, secrets, encounters, activities, guns, cars, finds, shops), 50 searches were typed, and the five journeys were walked. Scripts: project files, `audit/`. Taken just before the gun upgrade: its shared Linked box now gives every gun page links and lists the guns on gun shop pages. The plan that follows from it: `docs/UPGRADE-PLAN.md`.

## 1. What works well (leave it alone)
- All 119 story missions have steps, and 102 have pictures beside them. All 22 side quests have steps.
- Every secret, encounter, activity, find, shop, car and gun has its own page with a tick, and nothing failed to open.
- 12,635 map pins; no page errors; no page wider than the screen at 360 px.
- Search copes with names, typos ("banshe", "metorite") and single words, and Back from a page returns to the same search.
- Pictures on the private site: all guns and shops, 604 of 613 cars.
- Already there, so not in the plan: recent searches, chapter filter in search, favourites, recently viewed, saved outfits, notes, own pins, sync and automatic backup, Near here, What's new, one trust mark, chapter labels, clue-first mode, offline use.

## 2. Missing or incomplete information
| | Pages | No short answer | No picture | No map button |
|---|---|---|---|---|
| Missions | 146 | 146 (one line instead) | 28 | 39 (later chapters keep theirs hidden on purpose) |
| Side quests | 22 | 13 | 3 | 5 |
| Secrets | 191 | 141 | 42 | 12 |
| Encounters | 196 | 157 | 19 | 0 |
| Activities | 33 | 18 | 29 | 4 |
| Finds | 244 | 244 | 23 | 20 |
| Guns | 76 | 76 | 0 | 12 |
| Cars | 613 | 613 | 9 | 122 |
| Shops | 170 | 170 | 0 | 0 |

Also: 77 of 244 finds have no area, and 303 cars have no written place.

## 3. Pages that are hard to use
- Cars: where to get one comes after the stats, tests and mod lists.
- People: a grid of pictures with no page behind it.
- Long mission pages with no short version.

## 4. Too many taps
- Back from the map never returns to the page you left, so you search again.
- An area shows four of each kind, then a separate list per kind.

## 5. Disconnected information
2,322 links between pages; 150 (6%) lead back.

| From | Pages with no link to another page |
|---|---|
| Secrets | 153 of 191 |
| Encounters | 143 of 196 |
| Shops | 135 of 170 |
| Cars | 135 of 613 |
| Finds | 133 of 244 |
| Activities | 21 of 33 |
| Missions | 16 of 146 |
| Guns | 15 of 76 |

Shops never list the guns or cars they serve (1,125 links point at them, none back). Text that names a car, a gun or a person never links.

## 6. Where pictures would help most
Activities, then secrets and finds, then steps in the 17 story missions with no step picture.

## 7. Walkthroughs
Good depth. Missing: a quick version, and places on steps (229 of 1,090 have one).

## 8. Search, the brief's nine questions
| Question | Result |
|---|---|
| Where do I buy a fast car? | Poor: a tip on keeping stolen cars |
| How do I get this weapon? | Good |
| What missions involve Lucia? | Nothing |
| Where can I find rare vehicles? | Poor: one car |
| What is there to do in this area? | Poor: a find, not the area page |
| How do I complete this mission? | Poor: a different mission |
| Where are the hidden collectibles? | Nothing |
| What businesses can I visit? | Nothing |
| What rewards can I unlock? | Poor: one unrelated mission |

One good, five poor, three nothing.

## 9. Phone and computer
Small buttons on four pages (Missables 131, Controls 65, Hunt list 64, Side missions 64). On a computer, search is a single list.

## 10. What could hold back growth
- Links are worked out from text, or written by hand on one side, so each new type needs new code. The shared builder in `js/rel.js` (`docs/RELATIONS.md`) is the fix, and covers guns so far.
- Each page type has its own builder in `js/pages.js`; the order of sections differs.
- No check knows whether a page is complete, only whether it opens.
- The journeys aren't tests yet, which is how the Back problem went unseen.

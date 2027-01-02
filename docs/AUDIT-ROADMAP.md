# GTA VI guide: roadmap audit and two proposals

*2 Jan 2027, app lane. The audit the user asked for before the roadmap work. The work list itself is `docs/UPGRADE-PLAN.md`; both proposals wait for a yes.*

Most of the roadmap already exists. The work left is mainly joining features up, finishing pictures and sources, and making suggestions and questions smarter.

## Decisions for you

Two things wait for your yes. Everything else can carry on in the order below.

1. **Calmer first map.** Recommended: yes. The map opens with your chapter’s main things, and one tap brings back everything.
2. **“What should I do next?”** Recommended: yes. One card on Home with a reason beside each suggestion, worked out from your ticks.

A later decision, not needed now: a photo for every map pin needs more picture storage than the private site has left. A costed choice will come with the pictures work.

## Audit, feature by feature

Checked on 2 January in the code and the running app. “Extend” means add to what is there. Nothing in the table needs rebuilding.

| Feature | Status | What works today, and where | What is missing | What to do | How it is tested |
| --- | --- | --- | --- | --- | --- |
| Search | COMPLETE for everyday questions | Exact names first, typing slips, everyday words, and answers for where, how, who, which and how much. Search page (`js/menu.js`, `js/ask.js`) | The questions listed under “Questions in plain English” | Leave the ranking alone, add a test with every fix | 24 typed questions run before each update |
| Home dashboard | PARTIAL | Next mission, story progress, what’s left in the chapter, recently viewed, favourites and quick tiles. Home (`js/vi.js`) | Suggestions with reasons | Extend, after your yes | Open Home with a fresh save and a Chapter 3 save |
| Ticks and checklists | PARTIAL | Found and done ticks, “found of total” on each collection, the 100% list, hide found. Collections (`js/map.js`, `js/cards.js`) | No “in progress” mark. Walkthroughs only remember your step | Extend: mark a mission or quest as started once you open a step | Start, leave, come back, finish |
| Progress by area | NEEDS IMPROVEMENT | Area pages count what’s done per type, and the World page shows what’s still to do. (`js/vi-world.js`) | One percentage for each area | Extend | Tick one item, and its area moves |
| Starting again | PARTIAL | A new playthrough keeps the old one, and a safety copy is taken first. Settings (`js/events.js`) | No way to clear one collection only | Extend, with a second tap to confirm and an undo | Clear, undo, and check nothing else moved |
| Saving and moving device | COMPLETE | Saves on the device, daily safety copies, a backup file, sync codes and profiles. Settings (`js/core.js`, `js/events.js`) | Nothing found | Leave alone | Existing backup and sync tests |
| What should I do next? | PARTIAL | “Grab next” in Collections, “On your way” on missions, “Next nearby” on pins, and “Left in Chapter” on Home | They sit in four places, and only some say why | Connect them into one card, after your yes | Saves at three stages with known right answers |
| Map filters, search and groups | COMPLETE | 47 of 49 layers switchable, number bubbles, saved filter sets, several pins from one search. Map (`js/map.js`) | Nothing found | Leave alone | Existing map tests |
| Map opening view | NEEDS IMPROVEMENT | Everything is on at once | Too busy: about 800 markers on a phone | Change the opening view only, after your yes | Count markers, and check each group is one tap away |
| Pins and pages linked both ways | COMPLETE | Pin cards open the full page, and pages open the pin | About 90 records have no linked item, mostly finds and cars | Fill in the links as facts allow | Every link opens something real |
| How exact each pin is | PARTIAL | 451 pins are exact, 276 have a dashed ring because the spot is rough | A second source for the dashed ones | Extend as new sources appear | Accuracy check before each update |
| Linked information | COMPLETE | 1,416 links between missions, people, guns, cars, places and secrets, shown on both ends. (`js/rel.js`) | “Related to” questions in search | Connect search to these links | Ask about a shop, a person and a mission |
| Questions in plain English | PARTIAL | Answers come only from the guide’s own facts | “Compare X and Y”, “what have I found”, “what can I miss this chapter”, “missions I haven’t finished”, “I have 30 minutes”, “related to X” | Extend. No paid AI service is needed for these | Each one joins the typed tests |
| Vehicle pages | PARTIAL | Facts, prices, upgrades, ratings and compare. “How to get it” is new today near the top | 209 of 613 have no exact spot, and some pages lack pictures | Extend with sourced facts only | Vehicle tests, and no invented spots |
| Gun pages | COMPLETE | Stats, rankings with reasons, parts, shops and compare | Two small picture gaps | Leave alone | Existing gun tests |
| Mission pages | PARTIAL | Steps, video, rewards, choices and what’s on the way | Step pictures, and 28 with no picture on the private site | Pictures work on your PC | Each picture checked against its step |
| People pages | PARTIAL | 80 people with their links | 51 have no picture | Pictures work on your PC | Faces checked by eye |
| Place pages | COMPLETE | What it looks like, what’s there, what’s left, shops and missions | Area percentage, as above | Extend with that one line | As above |
| Planning a session | PARTIAL | "Sessions left to 100%" is on the 100% page. The old "Got some time?" planner was taken off the map on 14 Dec 2026 at the user's request; only unused code is left (`renderPlan`, `js/map.js`) | Nothing plans a 15, 30 or 60 minute session | Ask the user first whether they want a planner back | Plan fits the time and skips ticked items |
| Your own collection | COMPLETE | Owned cars, saved outfits, favourites, a wanted list and your own notes, kept apart from game facts | Nothing found | Leave alone | Existing save tests |
| Phone and computer | COMPLETE | Every page fits a phone, and the computer layout has side panels | A last polish pass | Leave until Phase 6 | Every page opened at phone width before each update |
| Picture coverage | NEEDS IMPROVEMENT | Pictures on all 76 guns, all shops and 604 of 613 vehicles on the private site | 42 secrets, 29 activities, 28 missions, 23 finds and 19 encounters have none | Pictures work on your PC | Automatic missing-picture count |

## Biggest gaps

1. **Suggestions are scattered.** Four useful features each answer part of “what next?”.
2. **The first map is too busy** to read on a phone.
3. **Pictures are missing** for people, secrets, activities and mission steps.
4. **Some facts have only one source**, including 276 rough pins and 209 vehicles with no exact spot.
5. **Comparing and “what have I done” questions** don’t work in search yet, though the app already holds the answers.

## Recommended order

Your six phases stay in your order. Most are smaller than they look, because the features are already there.

| Phase | What is really left | Depends on |
| --- | --- | --- |
| 1. Finish current work | Vehicle facts, second sources for pins, pictures | Pictures need your PC on |
| 2. Player companion | The “next” card, in-progress marks, area percentages, clearing one collection | Your yes for the card |
| 3. Map | The calmer opening view | Your yes |
| 4. Connected information | Search reads the links that exist, and the last missing links | Nothing |
| 5. Richer features | Compare and progress questions in search, and a session planner only if the user wants one back | Phase 4 for "related to" |
| 6. Polish | One pass on phone and computer, then remove the old look’s code | All of the above |

If the PC stays off, Phases 2 to 5 can run without the pictures.

## Proposal: a calmer first map

The map would open with about 150 markers on a phone instead of about 800. On a computer it drops from about 840 to about 175. These are counts from a test view, and nothing has changed in the app.

- **On when it opens:** story missions, side jobs, secrets, encounters, finds and your deadlines, up to your chapter.
- **One tap away:** food, petrol, cash machines, shops, garages, robberies, cars and the big collection sets.
- **Nothing hidden silently:** the filter button shows how many groups are off, and a bright “Show all” button sits on the map.
- **Your choices win:** a saved filter set, or any filter you change, opens as you left it.
- **Search and links ignore filters:** searching for a shop, or tapping “Show on map”, still shows that pin.

The buttons above the map would also show which groups are on more clearly. In the test view some stay lit when only part of a group is showing.

**How it would be checked:** marker counts on phone and computer, every group back in one tap, saved filters untouched, and every “Show on map” link still working.

**Undoing it:** one setting puts the old opening view back.

## Proposal: “What should I do next?”

Home would get one card with up to five suggestions, each with a plain reason. It uses your saved ticks and chapter on your device, with no outside service.

| Order | Suggestion | Reason shown |
| --- | --- | --- |
| 1 | Something you lose when the chapter ends | “Gone after this chapter” |
| 2 | Your next story mission | “Next in the story” |
| 3 | Something you started | “You stopped at step 3” |
| 4 | Something open close to that mission | “2 minutes from your next mission” |
| 5 | A wanted item, or a collection nearly finished | “On your wanted list” or “3 left” |

- **Each row** has Show on map, Done and Not now. “Not now” hides it for the day.
- **Spoilers:** nothing from a later chapter is suggested.
- **Have some time?** Left out: the planner was removed on 14 Dec 2026 at the user's request.
- **Search:** typing “what should I do next” gives the same card.
- **No duplicates:** it replaces “Left in Chapter” on Home and reuses “Grab next” and “On your way”.

**How it would be checked:** three test saves (new game, mid Chapter 3, story finished), each with the right answers written down first. Ticking an item must remove it at once.

**Limits:** it can’t see your game, so it only knows what you have ticked. Driving times are rough, based on straight lines.

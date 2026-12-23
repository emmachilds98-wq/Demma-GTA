# Checks: how every team checks the guide

Brief approved by Emma on 15 Dec 2026 ("Write plans for how teams can check these things in future well without breaching the way we want things built"). She asked for it to stay current: **if you change how the app works, add a new data type, a new mark or a new source, update this file in the same push.**

## House rules (never breach)
- All chapters stay visible and chapter-labelled, and nothing is ever hidden silently. The chapter filter is hers to pick.
- Learn facts from other sites, then write them our own, better way. No scraping, no bulk extraction, and no copied text or images on the public guide. Sites that block tools stay blocked (CLAUDE.md, "Where content may come from").
- The private Cloudflare site may use any pictures, with credits hidden (`docs/CLOUDFLARE.md`).
- Unknown beats guessed. A class guess is labelled "likely" (storage: `"~N"` shows as "Likely N slots (class guess)"), and single-source facts are marked "(one source)".
- Team: two working threads (app on Opus, data on Sonnet) plus the pictures thread on Emma's PC. No subagents. Push after each finished step, and keep `docs/HANDOFF.md` (Log) and `docs/NEXT-SESSION-PROMPT.md` current.
- Never ask Emma for screenshots. Message her only with results or with things she needs to do.

## Each batch, in order
1. **New info sweep.** Check the trusted sources for anything new: an Open GTA 6 Map diff, GTA VI Field Guide, gtascoop, Dexerto and the others listed in CLAUDE.md. Grep `docs/SWEEP-SEEN.md` before reading a source and log what you read. Add each find with its chapter, place and pin.
2. **Duplicate check.** Match names loosely: ignore maker and year order ("Annis '95 Hellion" = "'95 Annis Hellion"), punctuation, words in brackets and nicknames. Treat positions within 50 m as the same spot. Merge true doubles into one entry and keep every user mark (move `st.done`, `st.vown`, `st.want` and hunt ticks to the surviving id; `SAMEG` can tie ids together). There must be no duplicates anywhere, search results included.
3. **Pin accuracy.** A pin is exact only with two sources within 50 m, a landmark or a still (`docs/ACCURACY.md` §4, logged in `docs/pins-sources.json`). Flag everything else as a rough spot and list it in `docs/PIN-CHECKS.md` for a check in the PC browser.
4. **Depth check.** List the thinnest entries in each area (missions, side jobs, encounters, secrets, weapons, cars, looks) and fill the worst first: what happens, what you get, choices and outcomes, chapter, where, picture.
5. **Marks and UX check.** One mark must show everywhere:
   - Cars: the Car stats Owned / Found / Wanted buttons, the car's find card in Collect (`VDB[9]` pairs them, `vPair`), and Standout vehicles hunt ticks (`vByName`). All of them must appear in My stuff.
   - Guns: the same buttons on Gun stats.
   - Finds: the Collect tick, plus the All / Found / Not found choice (All each time the app opens). Set rows also show "✓ n of N" from the Hunt list ticks, and Collectibles opens with the same totals (`colSetsHtml`).
   - Looks: Got / Want in Your look, which show in My items and through the Yours row.
   - Wanted items also show under "On your list" on Missions and on the map.
   - Map pin cards: a pin can always be tapped again after closing its card, and Back from a page opened from a pin card brings the card back (`pinRet`). With Found only / Hide found on, Collect never shows an empty group without saying why (`.hfnone`).
   - Pop-up cards (look and shop sheets `#lkSheet`, item pages `#itemPg`) close when one of their buttons leads elsewhere (map, Collect, a mission). Anything with a map spot gets its own map button there, not only a link to its card (15 Dec 2026, magazine links on look cards).
   - Search must answer the top player questions with a Best answer and one-tap links (`QBEST`, `QALIAS`, `qRank`, the Did-you-mean cards `qPerson`, `qTied`, `qMission` with `chSum`, and folded groups `sFold` in `index.html`; the regress tests list the questions). Add the new questions Emma or players ask.
6. **Run the checks, then go live.** Run `node tools/check_accuracy.js`, `node tools/smoke.js` and `node tools/regress.js`, all at 0 problems, then `/go-live`. Prove the deploy ran, and for the private site confirm the Cloudflare step.
7. **Report.** Send Emma one short reply with the results, or with what she needs to do. Add the details to the HANDOFF Log.

## Where things live (update when they move)
- Bottom tabs: Missions (landing), Map, Collect, My stuff (`#collect/mine` overview; `mycars`, `myguns` with Owned / Wanted only; plus Garages, Car builder and Gun builder), Your look, Guide.
- Marks in `localStorage` `leonida-guide`: `done` (found / ticked), `vown` (owned cars and guns), `want` (wanted), `lk` (looks: 1 wanted, 2 owned), `ofs` (saved outfits by id; mixes are `mix|top|bottoms|shoes|extras`), `lyf` (hunt-list ticks by position).
- Performance and ballistics (18 Dec 2026): `VSPX` (stock top speed, times, braking, drive, weight), `WSPX` (damage per shot, headshots, armour, range, drop-off), `WMENU`/`WCOSM` (parts and finishes in a gun's Modify menu; the gun builder adds them to that gun's kit at load, `GMF` in `index.html`), all MetaForge, one source, in `data/weapons.js`. `WGG` (GamerGuides attachment list) is the second source for part names: a MetaForge-only part shows "(one guide)" in the gun builder, one both list shows "two guides list it". Car mod menus (`MODMENU`) carry Wikily's price ranges as the second source. `VMODN` (per-vehicle menu size and price range), `MODFIN`/`MODRIM`/`MODTYRE` (finish, rim and tyre styles) are Wikily, one source; `VSOB` (standout -> everyday model, in `data/weapons.js`) is matched by make, model and class: add a row by hand when a new standout is ambiguous. MetaForge's compare page embeds its whole car and gun dataset: parse it as text (never run it). Shown on Car/Gun stats item pages, Compare and both builders.
- Outfit ideas (22 Dec 2026): `OFLOOK` (look types) and `OUTFITS` in `data/outfits.js`, shown in Your look → Outfits (`ofHtml`). Our own combinations of `CLOTHES` rows plus a hairstyle and makeup, so prices, pictures, shops and ticks come from `data/looks.js`; `check_accuracy.js` fails if a piece, colour or look isn't there. Renaming a clothes row means changing it here too. Never reuse or rename an outfit id. Same file: `OFSETS` (outfits sold whole, one purchase; Want and Got are `xos-<id>` in `st.lk`) and `OFONLINE` (looks from guides and players: `[8]` names the source, `[9]` lists parts that aren't in `CLOTHES`). Every part shows its shop and pins; a shop that isn't in `STY` needs a line in `OFPIN` (`index.html`), and the check fails without one. Every card opens with a full-body picture (`ofFig`, 23 Dec 2026), drawn from the piece names (cut: `ofCut`) and colour names (`ofPaint`), so a new outfit gets one by itself; look at it once, and if a piece comes out as the wrong garment add its word to `ofCut`. It is a drawing, and says so on the card.
- Vehicle facts: `VDB`, `VINFO` (`[register, Moses, tracker, specialist, where, flags, seats, storage]`) and `VSPOT`, all in `data/weapons.js`. Mod shops are in `MODS` in `data/shops.js`. A specialist must use the same word as `MODS[2]`.
- Walkthrough links (21 Dec 2026): `wkOf(id)` in `index.html` finds the card holding full steps (WALKM story missions, WALK side quests, a secret's side quest via `SQ_SEC`). Links to it show a "Steps" tag (or "Steps in Side quests"), and opening one unfolds the steps. A new walkthrough needs nothing extra; a secret whose steps live in a side quest needs its `SQ_SEC` row.
- Private pictures come from `data/extra.js` (the private repo) and attach with `addTo`. Check picture counts on the private build, not on the public one.

## Keeping this file current
Update it whenever a push adds a tab, a mark, a data type, a source or a check. If a rule here and CLAUDE.md disagree, fix one of them in the same push.

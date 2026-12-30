> **Superseded 28 Dec 2026 by `docs/UPGRADE-PLAN.md`.** Background only.

# Roadmap and handover (rewritten 9 Dec 2026, 03:00 UTC)

**Start here if you are a new thread or team.** Read this file, then `CLAUDE.md`, `docs/HANDOFF.md` §1–3, and your lane's last Progress line in `docs/lanes/`. Emma (9 Dec): "make sure our long term update plan with gaps … are up to date", "merge everything to live soon and write a handover". Every lane edits its own section here when a batch lands; the newest dated line wins.

## 0. Resume here (10 Dec 2026, 17:10 UTC, weekly usage at 97%; the other account picks up from 7pm)
Everything below is pushed and live on main. Each lane's own pick-up note:
- **Pictures** (Emma's PC only): `docs/lanes/images.md`, top of Progress ("Pictures handover, 10 Dec 17:10"); counts in §4 Pictures below.
- **Research**: `docs/lanes/content.md` / `looks.md` latest Progress line ("Research handover for 7pm account").
- **Walkthrough depth** (content): §4b handover below, next = Chapter 3 thin entries, then Ch2 leftovers, Ch4, Ch5.
- **Pins and map**: §4 Pins below and `docs/PIN-CHECKS.md`; county lines are being hand-traced from the official map by the pins thread (no open data).
- **UI**: §4 UI below and the Handover section in `docs/lanes/usability.md`.
Rules unchanged: push to main once checks pass, spoiler-free reports (Emma is in Chapter 2), use less (Sonnet for routine, one reply per batch).

## 1. What the app is
A private, phone-first GTA VI story companion for Emma (Ultimate Edition, UK English, **she is in Chapter 2**). One page, `index.html` (vanilla JS), data in `data/*.js` (plain globals, no functions), served by GitHub Pages from `main`: https://emmachilds98-wq.github.io/Demma-GTA/ . State is in her browser (`localStorage` key `leonida-guide`); routing is by URL hash. Not affiliated with Rockstar; `noindex`.
- **Data files** (`CLAUDE.md` Layout has the full map): `missions.js` (M, SIDE, WALK, WALKM walkthroughs), `finds.js`, `secrets.js` (encounters, ENC, GOPS, ROB), `info.js` (TIPS groups, CODES, CHEATS, TROPHIES), `shops.js`, `weapons.js`, `map.js` (GPL places, layers), `looks.js`, `wiki.js`, `stills.js` (generated).
- **Pictures**: `img/o/`, packs `op/*.json`, key prefixes decide the credit (`CLAUDE.md`). Never hand-edit generated parts.
- **Guides**: Tips page groups in `data/info.js` (`[title, [[head, body | steps[], flags]]]`; flags `n` numbered, `h` hint, `ch` chapter label, `u` unconfirmed note). Walkthroughs: `WALKM["Mission name"]` (steps may be `["text", x, y, r]` or `["text", "place ref"]`, which become map links).
- **Side menu**: `SNAV_CFG` in `index.html`: one row per page.

## 2. Standing rules from Emma (they win over anything older; full text in HANDOFF §1)
1. Push finished, checked work to `main` and prove the deploy; no asking between batches. Keep every stream moving; research and learning never pause.
2. **Chat and reports stay spoiler-free**: she is in Chapter 2. Counts and "later chapter" only; never name later missions, plot, endings or trophies. In the app, later content stays but carries a Ch label; the default view focuses on her chapter and the chapter bar browses others without touching her progress.
3. Full guides **inside** the app: no outbound "see more" links where we cover it. Still outbound: the footer Sources list (credits), the Google image search on photo actions, clothing-shop links in `looks.js`.
4. Sources: official Rockstar media, CC BY sources (gtadb, Mysteries of Leonida, Open GTA 6 Map, GTA6SafeCode), approved fan maps; **GTABase and other commercial guide sites: facts only, own words, no images**; Reddit and X for facts marked one-source; CC YouTube stills only; never leaked files; never work around tool blocks (GTA Wiki, MeowDB, Fandom, ViMap, IGN). Single-source facts say "one guide".
5. Clashes: she will not check in-game, so settle from sources, log in `docs/CONFLICTS.md`, say what the app follows.
6. No screenshots from Emma, ever. No editions or pricing content. Protect her data (ids never disappear; `tools/inventory.json`).
7. Use less: at most two lane threads plus pictures on her PC; big batches, one push and one short Log line each; Opus for UI, planning, reviews and tricky fixes, Sonnet for routine data, standard effort, no subagents unless she asks.

## 3. How to work and prove it
- Start: `git pull` (or `git fetch origin main && git merge origin/main`). Work on your `claude/...` branch.
- Checks once per batch: `node tools/check_accuracy.js` (also `--ch 1` / `--ch 5` if chapter labels changed) and `node tools/smoke.js`; `node tools/regress.js` only if the UI, map or search changed (its pin-sheet check is flaky: confirm on clean `main`).
- Ship: commit (with the attribution lines your session gives), `git push origin HEAD:main HEAD:<your branch>`; if rejected, fetch and merge `origin/main` (docs conflicts: keep both sides) and push again.
- Prove it live: `python3 tools/check_live.py --dispatch --wait` (or `/go-live`). Cloud sessions cannot open github.io; a green Pages run (`gh api repos/emmachilds98-wq/Demma-GTA/actions/runs`) is the proof there. Deploys queue behind other threads' pushes. If only the deploy step fails, dispatch a fresh run rather than re-running failed jobs.
- Log: one Progress line in your lane file; one Log entry in HANDOFF only if the state changed.
- Cloud reach: Firecrawl reads gta6wiki.wiki, gta6bible and many guide sites (RetroBroker, MetaForge, Red Bull, u7buy); `curl` is blocked for several sites; IGN and game8 are blocked. Grep `docs/SWEEP-SEEN.md` before reading a source and add what you read.

## 4. Lanes: state, next steps, gaps

### UI (app lane, Opus; file `docs/lanes/usability.md`)
- **10 Dec, all live**: ‹ Back chip in the top bar (history.state keeps depth `d` and previous address `p`; new pushState calls must keep them via `navSt`); phone top bar tucks away on scroll down and starts 10 px lower to clear the phone's top fade; pages 1080 px wide on PC; Your look switch Jason · Lucia · All · Shared (Shared = both can wear; pill "Jason + Lucia", two-tone); Clothes All is one shuffled mix; Sort menus replace order buttons (Clothes, Tattoos, Hair); Your look loads more cards on scroll (no Show more); search covers clothes, tattoos, salons, radio, crime how-tos, car parts and fish.
- **UI next**: a page for the 35 fish (`FISH` is only in search); jewellery sort if it grows; check the phone top fade on a real phone (Emma's word); wire county lines when the pins thread hands over the traced data (switch next to "Extra town names").
- **State**: side menu from the logo (`SNAV_CFG`), Guns menu group, per-step map links and one pin per mission, pin symbols per layer kind, Good to know on finds and shops, Hunt list, compare, search groups, progress pages.
- **Next**: split Controls and mechanics into separate pages; tidy Your look; clothing "Buy at" links; merge the two "Guns" search groups; map filter walk and "Near: map centre" chip; one page per thing; keep the side menu in step with new Tips groups (add a row per page).
- **Gaps**: outbound links listed in §2 item 3; Tips is now long, so consider an in-page index or search jump for groups.

### Guides and depth (content lane, Sonnet; `docs/lanes/content.md`)
- **Done**: walkthroughs for all five chapters (137 entries, 56 with start spots, 43 steps with place links), optional chains, loot-bag sharing, gun colours and Guns at a glance, fishing (35 fish), map icons, police stars, collectible rewards, replays and saves, phone extras, selling stolen goods, district hubs (Key Lento, Port Gellhorn, Vice City arrival), finds and magazine confirmations, extra safe codes.
- **Next**: district guides for Hamlet, Ambrosia, Grassrivers only where a source adds beyond what the app has; deeper mission tips (best approach, hidden objectives, missables) wherever a second guide adds something; disguises and robbery outfits; safehouses and social media detail; more per-activity guides (racing, golf, pool, strip clubs).
- **Method**: check the topic against the app first (many are covered), write only what's missing, mark single-source facts, label chapters, keep the Sources list and the "no link out" rule.

### Research (data lane; `content.md`, `looks.md`)
- **Now/next**: fighting moves, vehicle spawns, shops, partial clothing brands (Callus, Podium and souvenir shops have no list); new-sites sweep; about 75 encounters and finds on one source.
- **Gap**: sites that block tools (IGN, game8, MeowDB, Fandom, GTA Wiki): study only through pages Emma saves.

### Pictures (Emma's PC only; `docs/lanes/images.md`)
- **State (9 Dec, 2)**: batch 66 live (274 stills) plus 16 salon stills and 42 tattoo who values pushed after. Queue: salon looks 103, watch close-ups, who fill (tattoos 179, clothes, 4 named pieces), clothes, tattoos, jewellery 23, piercings 17, grills 7, cars 106 (batch65-plan.json), finds and secrets 200. Backup frames in Downloads (66, 67); 1,017 of batch 66's 1,291 frames were unmatched, so plan tighter menu stretches. Full detail: top of `docs/lanes/images.md`.
- **Where it stands (10 Dec 17:10 UTC)**: clothes 268 of 1,531 bare, 108 of 419 shared pieces show both Jason and Lucia; tattoos 286 of 573 bare; jewellery 3 of 75; piercings 4 of 39. Next: remaining clothes and pairs (unfilmed list docs/CLOTHES-NO-PICTURE.md), Lucia tattoos, grills, cars (batch65-plan.json), finds. Handover at the top of the Progress list in `docs/lanes/images.md`.
- Needs the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`; YouTube blocks cloud sessions. `/stills-batch` runs a batch.

### Pins and map (`docs/lanes/map.md`)
- **State**: 372 exact, 111 dashed, 41 areas, about 6,800 points. Rules in `docs/ACCURACY.md` §4 (exact needs a landmark, two maps within about 50 m, or a still; log in `docs/pins-sources.json`).
- **Next**: dashed to exact where two sources agree (`docs/PIN-CHECKS.md`); more map refs in walkthroughs (`docs/WALK-PLACES.md`); re-sync Open GTA 6 Map; second sources for the `ev` and `sf` layers; 97 unlinked `rl` leads.

## 4a. Content lane pick-up (9 Dec 2026, written at 94% usage)
Done and live: deeper mission notes (`need:` strings, labelled "one guide") for Chapter 1 (9 missions), most of Chapter 2, Chapter 3 (about 25, from gtaboss.gg per-mission pages), and choice consequences for 12 missions in Chapters 1 to 4 (Game8 choices page).
Next, in order:
1. Chapter 3: heist parts (Sinfrontera, Cartel Heist, Cooties, Hidden Charges, Bricked Up etc.), and add a WALKM entry for Destroy Synthetics Lab (Jason only, La Perle, $2,000, one guide).
2. Chapter 4 (Heavy Lifting, Party Hard, Photo/Shoot, Watch It, Too Much Baggage, Cash Injections, Child's Play, Headliners, VCIA Takedown, plus choice notes done; the rest still open): 25 missions, per-mission pages at outputlag.com/guides/gta-6-<slug>-mission/ (index outputlag.com/guides/gta-6-chapter-4-walkthrough/); only Ocean Beach to Party Hard were read. Chapter 5: all 8 given a short note from outputlag.com/guides/gta-6-chapter-5-walkthrough/; per-mission pages (outputlag.com/guides/gta-6-<slug>-mission/) can deepen them.
3. District guides only where a source adds something (Chapter 1 home area, then Vice City).
Method: scrape 4 to 6 pages per batch, add `need` text with a small script (insert before `parts:`; names must match WALKM keys, e.g. "Brother To Brother (Yago 4)"), run check_accuracy and smoke, merge origin/main, push. Pictures stay on Emma's PC.
- **Quest "Show on map" (Emma, 9 Dec, FIRST VERSION LIVE for Missing Persons):** data is `QPINS` at the end of `data/missions.js` (key = WALK id or WALKM name; pts `[label,x,y,r,note]`); the walkthrough card shows a numbered tick list plus "Show N places on the map" (`qBlock`, `qDraw`, `qSheet` in `index.html`; ticks in `st.qtick`). To roll out: add entries to `QPINS` for other multi-location quests (exact where known, rough areas otherwise); WALKM-name keys need `qBlock` wired in `walkHtml` (already is, via the same id). Original ask: quest cards with things to find (first: Missing Persons of Port Gellhorn, three bodies plus the warehouse to return to) get numbered step pins and a button that opens the map filtered to that quest, numbered in order, with a tick-off each. Exact where known, dashed areas otherwise, spoiler-safe, chapter-labelled; then other multi-location quests and side jobs. Opus UI lane. Map lane notes: `docs/lanes/map.md` (handover 9 Dec).

## 4b. One source of truth and the in-depth walkthrough plan (10 Dec 2026, Emma's ask)
**Rule: one fact, one home.** A mission's step-by-step facts live only in its `WALKM` entry (`data/missions.js`). The `M` row keeps the short objective, who, pick and "You get"; its tip holds only what the walkthrough lacks. Side and Strangers jobs live in `SIDE`, encounters in `ENC`, secrets in `SECRETS`; where two lists touch the same thing, one links to the other instead of repeating it ("Full steps in Secrets"). District hubs in `TIPS` give the overview and link, never re-tell a mission.
- **Tool**: `node tools/dedupe_tips.js` reports tips that repeat their walkthrough; `--fix` keeps only the sentences the walkthrough lacks. Run it before each content batch. Done 10 Dec: 106 tips trimmed, 1 reward figure aligned; no cross-list duplicates beyond Moses (a side job and a mission, linked).
- When two sources disagree, keep one figure, add the other as "(one guide says…)" in the walkthrough `u`/`need`, and log it in `docs/CONFLICTS.md`.

**In-depth standard** for every `WALKM` entry: `start`+`startAt` pin; `need` (what to bring, best approach, hidden objectives); `parts` with 4+ concrete steps, place names that link to pins; `fail` (what ends or locks it) where one exists; missables and chapter cutoffs; reward; `src` and "(one guide)" marks.
- **Gaps at 10 Dec (of 137)**: no `need` ch1 19/30, ch2 16/27, ch3 11/33, ch4 14/38; fewer than 4 steps ch1 24, ch2 11, ch3 17, ch4 32, ch5 4; no `fail` almost everywhere; no start pin ch1 24, ch2 19, ch3 12, ch4 19, ch5 7.
- **Order**: Chapter 1, then 2 (Emma is there), then 3, 4, 5. Per batch: 8 to 12 missions from one per-mission source (gtaboss.gg ch1-3, outputlag ch4-5), run `dedupe_tips.js`, check, push, one Log line.

### 4b handover (10 Dec 2026, at 97% usage)
**Depth state** (entries with fewer than 4 steps / without a `need` note): Ch1 8 / 6, Ch2 7 / 4, Ch3 18 / 16, Ch4 33 / 15, Ch5 4 / 1. Done in depth: all Ch1 main story, Ch2 motel/Moses/Kyle/Billy/Bret/Coffee Break, Ch3 Kitty/Boobie/Car Service/First Impressions. District hubs added: Ambrosia, Hamlet warehouse.
**Next, in order**: (1) Ch3 thin ones (Caught Slipping, Security Expert, Missing Link, Hidden Charges, Bumper to Bumper, Yago 1/3, Mall Rats, Kyle 3, Yasmani's Jewelry Jobs, Lorena sends, heist parts); (2) Ch2 leftovers with no per-mission page (Impounded Vehicle, Pick Up A Gun, Painkiller Supplier, How Do I Look?, New Look, Avery Pawn, Kingpin Bowling): use outputlag or gtabase; (3) Ch4/Ch5 steps from outputlag (most have a `need` already but 1 to 3 steps); (4) district hubs Grassrivers, Leonida Keys.
**Method that works**: gtaboss.gg `/gta-6/guides/gta-6-mission-<slug>` (Ch1-3; slugs in `/gta-6/story-missions` links; app names differ: Take Care of Jason = Got Pills?, Clean Up After Donnie = Find Donnie's Package), outputlag.com `/guides/gta-6-<slug>-mission/` (Ch2 side strands, Ch4-5). Write with a small script that replaces a mission's `parts` and `need`, then `node tools/dedupe_tips.js --fix`, `check_accuracy.js`, `smoke.js`, push. Pictures stay with the PC lane.

## 5. Known gaps and open conflicts (no source settles them yet)
- Some special-car register costs and sell values (one-guide); the **Moses +10%** basis (open, needs a third source).
- **Garage totals**: 20 vs 22 garages and the owned-car cap.
- **About 13 places with no position**: Big House Storage, Evelyn Andrews Antiques, Los Bollos, Wyman's salvage, Donnie's Auto and others.
- **Meteorite total** differs between sources.
- **Chapter 1 end and Family Savings**: MetaForge says it stays, RetroBroker says drained (app follows MetaForge).
- **Weapon colours**: guides say grey/white, blue, gold; Emma said green (the app notes the green locker and says to go by her wheel).
- **Dalton Island safe code**: `0260` in the app, `02605` on MetaForge (note added).
- Also open in `docs/CONFLICTS.md` (Shark Knife spot, Dirt Merchants, some shop positions, Vice City portal chapter and more; HANDOFF §6 lists them).
- Regress's "pin sheet" check fails on clean `main` sometimes (flaky; not a blocker); `tools/regress.js` ids ["e3","mj1"] test text that was deliberately changed (swap for g37 or v16 if it fails).

## 6. Who owns what (to avoid collisions)
App lane: `index.html`, `sw.js`, `tools/*.js`, workflows. Data lane: all `data/*.js` rows and the docs logs (`SWEEP-SEEN`, `CONFLICTS`, `PIN-CHECKS`, `GAPS`). Pictures lane: `tools/video-stills/`, `op/y*.json`, `data/stills.js`, `COVERAGE`, `PICTURE-QUEUE`. Frame-transfer branches (`claude/frames-*`) hold capture data only: never merge. A change in another lane's files goes in your Log line as a request.

## Research lane next steps (9 Dec)
- Tattoo who: 7 rows left on purpose (both characters); 1 clothes piece (Eris Unitard & Runners); car spawn spots: 13 left (specials and police-only), Fan-E and Boomazoom fixed spots.
- IGN pages: all compared (9 Dec).
- Partial clothes brands, shops depth, new finds; see docs/lanes/content.md handover.

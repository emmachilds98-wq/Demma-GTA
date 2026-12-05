# Next-team prompt (refreshed 5 Dec 2026, 18:10 UTC)

Paste this into a new Claude Code session. Picture work (steps 1 to 3) needs the **Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`** on Emma's PC, because YouTube blocks cloud sessions and the stills come through the built-in browser. Steps 4 to 10 work in a cloud session. Section 0 of `docs/HANDOFF.md` has the recommended thread breakdown (one picture-capture thread on the PC, the rest in the cloud), the picture method that works best (Creative Commons playthroughs with timestamped chapters, frames pulled off the PC with a one-command Remote Control session) and lessons. If you split the work into parallel threads, give each thread one row of the to-do table at the top of section 3 of `docs/HANDOFF.md` and keep the lanes in `docs/ACCURACY.md` §6.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Read CLAUDE.md, then the top table of docs/HANDOFF.md ("Current work (find things, map filters, all-chapter search)") and docs/PLAN-FIND-SEARCH.md, then docs/ACCURACY.md. Older sections of HANDOFF are detail and method only.

About me: I'm in Chapter 2 (Ultimate Edition), next mission New Look. Rule since 5 Dec: information from ALL chapters must be reachable, clearly chapter-labelled, with an optional Current chapter filter I choose; never silently hide later chapters. I will never take screenshots: find pictures yourselves (CC BY video stills, Rockstar media, approved CC sources; other images are leads only).

Start with git pull and git status. Everything was merged and live at 28e5fb1. Then work the table's rows in order, one thread per row: search fixes, all-chapter viewing beyond search, the full map-filter walk, the community encounter-list diff, pictures (PC only, one capture thread), map clean-up item 11. Workers push small commits to their own branch; one coordinator merges serially, runs the checks and /go-live.

Every merge: node tools/check_accuracy.js (also checks no item, pin or area id disappears; see tools/inventory.json), node tools/smoke.js, node tools/regress.js, a look at 360/420/1280 px with no console errors, then /go-live. Never delete or merge items, pins, notes or my saved progress without a recorded migration. I watch usage closely: batch searches, keep commits small, stop and hand over when a batch is live.
```

## Car builder: stages left (Emma agreed "build it in stages", 5 Dec 2026)
Stage 1 is live (Collect → Tools → Car builder; see the HANDOFF log entry "Car builder (stage 1 of 3)"). Emma allows videos and social media as sources for this (banned sites in CLAUDE.md still apply; MeowDB and gta.wiki stay off-limits). Mark anything with a single source as unconfirmed.
- **Stage 2** is done (guns-and-cars catalogue thread, `VDB` 184 with `VINFO`). Car builder uses it.
- **Stage 3, guns**: gun builder shows which shops sell each gun with map pins, and the SM-69 kit is in. Still 8 of 62 guns with guide-confirmed kits (`GKIT`); PD-90/FRA suppressor prices ($1,417, gtavibes) are next. Moses' garage needs a map pin.
- Missing numbers: turbo/supercharger, stage 1 engine, transmission level 1, and anything for bikes.

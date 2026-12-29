# Starter prompts

*Refreshed 28 Dec 2026. Emma: Chapter 3, Ultimate Edition. State and rules: `docs/HANDOFF.md`. What to do: `docs/UPGRADE-PLAN.md`. Where facts come from: `docs/SOURCES.md`. How to check: `docs/CHECKS.md`.*

Paste one block into a new Claude Code session. Cloud is fine for the app and data lanes; the pictures lane needs the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`.

| Lane | Progress file | Model |
|---|---|---|
| App (UI, search, map controls, tools) | `docs/lanes/usability.md` | Opus |
| Data (content, map pins, looks; one theme per batch) | `docs/lanes/content.md`, `map.md`, `looks.md` | Sonnet (Opus for reviews) |
| Pictures (Emma's PC only) | `docs/lanes/images.md` | Sonnet |

**App or data thread** (replace LANE with the lane file name, e.g. `content`):
```text
Take over the LANE lane of my GTA VI guide (repo emmachilds98-wq/Demma-GTA). git pull, then read only CLAUDE.md, docs/HANDOFF.md §1-3, docs/UPGRADE-PLAN.md and the top of docs/lanes/LANE.md (plus docs/ACCURACY.md and docs/SOURCES.md if you touch facts or pins). Take the top open item for this lane in UPGRADE-PLAN as one big batch: bulk sources first, grep docs/SWEEP-SEEN.md before reading any source. At the end: node tools/check_accuracy.js and node tools/smoke.js; node tools/regress.js only if index.html, sw.js, the map or search changed. Push live straight away without asking: pull main, commit, git push origin HEAD:main HEAD:<your branch>, confirm the Pages run passed. Then one Log entry in HANDOFF (max 3 lines), strike the item in UPGRADE-PLAN, one Progress line in the lane file. Standard effort, no subagents, grep and line ranges only, one short spoiler-free reply when it's live (I'm in Chapter 3: counts, never later names). I never take screenshots: don't ask.
```

**Pictures thread** (desktop app on my PC):
```text
Carry on the pictures lane of my GTA VI guide. git pull, read CLAUDE.md, docs/HANDOFF.md §1-3 and §4b, and docs/lanes/images.md, then take the top picture gaps in docs/UPGRADE-PLAN.md (Chapter 3 first). Pictures from any site go on the private site only; the public guide takes Rockstar media and CC BY stills (/stills-batch). Then checks, a HANDOFF Log line, a lane Progress line, /go-live. Standard effort, no subagents, one short reply when it's live.
```

**Emma's PC on?** The big photo job is ready to start (Emma, 29 Dec: "they can start the work"): `docs/UPGRADE-PLAN.md` "a photo for every map pin" (about 3,000 pins, private site only). How to run it: `docs/PC-PHOTO-JOBS.md`.

**On Emma's PC?** Work through `docs/PC-PHOTO-LIST.md` in order (every photo the cloud can't fetch).

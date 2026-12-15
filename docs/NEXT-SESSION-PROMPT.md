> **Every batch follows `docs/CHECKS.md`** (house rules and the 7-step check; update it in the same push when the app, marks, data types or sources change).

> **Latest (13 Dec 2026, Emma in Chapter 3, Ultimate Edition)**: two cloud lanes (app on Opus, data on Sonnet) plus pictures on her PC. Pull main, read CLAUDE.md, the newest `docs/HANDOFF.md` Log entry and `git log -20`, and continue from there. Done 13 Dec: private map layer icons and filters, PR 60, looks swipes, encounter payouts, choice cash, and a full product review (findings and plan in the HANDOFF Log, 20:30 entry: typo search and search words done; data gaps (a)–(e) with the data lane). Open: that plan, Chapter 3 guides with pictures, parts and waits, thin menu pages, no duplicates anywhere. Checks once per batch: check_accuracy.js, smoke.js, regress.js, then /go-live.

# Starter prompts

Paste one block into a new Claude Code session. Cloud is fine for the app and data lanes; the pictures lane needs the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`. Pick the model as HANDOFF §3 item 2 says: Sonnet for routine data, pins and pictures; Opus for reviews, planning, tricky fixes and UI work.

| Lane | Progress file | Model |
|---|---|---|
| App (UI, search, map controls, tools) | `docs/lanes/usability.md` | Opus |
| Data (content, map pins, looks; one theme per batch) | `docs/lanes/content.md`, `map.md`, `looks.md` | Sonnet |
| Pictures (Emma's PC only) | `docs/lanes/images.md` | Sonnet |

**Lane thread** (replace LANE with the lane file name, e.g. `map`):
```text
Take over the LANE lane of my GTA VI guide (repo emmachilds98-wq/Demma-GTA). git pull, then read only CLAUDE.md, docs/HANDOFF.md §1–3 and docs/lanes/LANE.md (plus docs/ACCURACY.md if you touch facts or pins). Take the top open item for this lane in docs/HANDOFF.md §4 (or the last "next step" in the lane file), in one big batch: bulk sources first, grep docs/SWEEP-SEEN.md before reading any source. At the end of the batch: node tools/check_accuracy.js (0 at Ch 2) and node tools/smoke.js; regress only if index.html, sw.js, the map or search changed. Push each finished piece live straight away, no asking: commit, git push origin HEAD:main HEAD:<your branch>, python3 tools/check_live.py --dispatch --wait, one Log entry in HANDOFF (max 3 lines) and one Progress line in the lane file. Standard effort, no subagents, grep and line ranges only, one short spoiler-free reply when the batch is live (I am in Chapter 2: counts, never later names). I never take screenshots: don't ask.
```

**Pictures thread** (desktop app on my PC):
```text
Run /stills-batch for my GTA VI guide. git pull, read CLAUDE.md, docs/HANDOFF.md §1–3 and docs/lanes/images.md, then take the targets in its last "next step" (Chapter 1–2 gaps first, docs/COVERAGE.md and docs/PICTURE-QUEUE.md). Plans under ~150 frames, extract frames right after capture, then checks, HANDOFF Log line, lane Progress line, /go-live. Standard effort, no subagents, one short reply when it's live.
```

App state (14 Dec 2026): six bottom tabs: Missions (landing), Map, Collect, My stuff (owned, found, wanted, garages, car and gun builders), Your look, Guide.

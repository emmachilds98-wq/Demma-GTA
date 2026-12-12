> **Latest (10 Dec 2026, Emma at 90% usage)**: restart from `docs/HANDOFF.md` §4 (rules and ranked backlog with lane, model and sources for each item). Rules: 2 lanes + pictures, Sonnet routine / Opus UI and reviews, bulk sources first, push each finished piece live without asking, few spoiler-free replies (she is in Chapter 2), no outbound see-more links, never lose ids or ticks. Older prompts: `docs/archive/HISTORY.md`.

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

> **Latest (8 Dec 2026)**: "use less" rules (HANDOFF §3): at most two lane threads (app, data) plus the pictures lane on Emma's PC; each lane merges its own batch. Plan: `docs/REVIEW-4.md`. Older prompts and lane set-ups: `docs/archive/HISTORY.md`.

# Starter prompts

Paste one block into a new Claude Code session. Cloud is fine for the app and data lanes; the pictures lane needs the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`. Pick the model as HANDOFF §3 item 2 says: Sonnet for routine data, pins and pictures; Opus for reviews, planning, tricky fixes and UI work.

| Lane | Progress file | Model |
|---|---|---|
| App (UI, search, map controls, tools) | `docs/lanes/usability.md` | Opus |
| Data (content, map pins, looks; one theme per batch) | `docs/lanes/content.md`, `map.md`, `looks.md` | Sonnet |
| Pictures (Emma's PC only) | `docs/lanes/images.md` | Sonnet |

**Lane thread** (replace LANE with the lane file name, e.g. `map`):
```text
Take over the LANE lane of my GTA VI guide (repo emmachilds98-wq/Demma-GTA). git pull, then read only CLAUDE.md, docs/HANDOFF.md §1–3 and docs/lanes/LANE.md (plus docs/ACCURACY.md if you touch facts or pins). Carry on from the last "next step" in the lane file, in one big batch: bulk sources first, grep docs/SWEEP-SEEN.md before reading any source. At the end of the batch: node tools/check_accuracy.js (0 at Ch 2) and node tools/smoke.js; regress only if index.html, sw.js, the map or search changed. Then commit, git push origin HEAD:main HEAD:<your branch>, python3 tools/check_live.py --dispatch --wait, one Log entry in HANDOFF (max 3 lines) and one Progress line in the lane file. Standard effort, no subagents, grep and line ranges only, one short reply when the batch is live. I never take screenshots: don't ask.
```

**Pictures thread** (desktop app on my PC):
```text
Run /stills-batch for my GTA VI guide. git pull, read CLAUDE.md, docs/HANDOFF.md §1–3 and docs/lanes/images.md, then take the targets in its last "next step" (Chapter 1–2 gaps first, docs/COVERAGE.md and docs/PICTURE-QUEUE.md). Plans under ~150 frames, extract frames right after capture, then checks, HANDOFF Log line, lane Progress line, /go-live. Standard effort, no subagents, one short reply when it's live.
```

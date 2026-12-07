> **Latest (7 Dec 2026, 01:25 UTC)**: wave 2 running (coordinator + UX, content, map lanes). Read `docs/HANDOFF.md` §3 (lanes, ownership, handoff format) and the newest Log entries; wave 1's leftovers are all on main. Source rules incl. "Learn, then build it our way" are in `CLAUDE.md`. Work lean: standard Opus 5.5, no subagents, one coordinator merges and goes live.

# Kickoff prompt for a new team (refreshed 6 Dec 2026, 16:30 UTC)

Paste the block below into a new Claude Code session. The picture lane needs the **Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`** on Emma's PC (YouTube blocks cloud sessions); everything else works in a cloud session. Lanes, file ownership and the full to-do list are in `docs/HANDOFF.md` §3–4.

**For the coordinator**: start one thread per lane in §3 (lane 3 only on Emma's PC). Give each thread its lane name and its first items from §4, and put the "Waiting on Emma" questions from §4 to her once, as decision cards. If lane 2 is split, split it by file as §3 says.

**The REVIEW-3 upgrade** (UI and flow clean-up, `docs/REVIEW-3.md`) is lane 1's next job (§4 lane 1 item 0). Give it to one lane 1 thread now, one batch at a time in the order at the end of REVIEW-3, starting with whatever Emma picked in the REVIEW-3 questions. Lane 2 picks up REVIEW-3 item 9 and the alias list from batch 3.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Start with git pull and git status. Read CLAUDE.md, then docs/HANDOFF.md (the only handover: my rules, state, lanes, what's left), then docs/ACCURACY.md. docs/HISTORY.md is the archive: read it only for a past method or source.

About me: Chapter 2, Ultimate Edition, next mission New Look. Every chapter's information must be available and searchable; the default view may focus on my chapter, but I must be able to browse any chapter without changing my saved progress, with clear chapter labels and spoiler-aware presentation. The map shows every pin and layer from every chapter by default (later ones badged "Ch N"); I switch things off myself. I will never take screenshots: don't ask. Never delete or merge items, pins, notes or my saved progress without a recorded migration.

Work in the lanes in HANDOFF §3 (UX and data safety; map and content research; pictures on my PC, one capture thread only) and take work from HANDOFF §4 in order (lane 1 starts with the REVIEW-3 upgrade in docs/REVIEW-3.md, one batch per go-live); nothing listed there is done yet. Each thread owns its files, pulls before each batch, pushes small commits, and adds a short Log entry to HANDOFF. One coordinator merges serially. Ask me the open questions in §4 ("Waiting on Emma") once.

Before every go-live: node tools/check_accuracy.js (0 problems at Ch 2), node tools/smoke.js, node tools/regress.js at 360/420/1280, a look at the changed flow at phone width, then /go-live. Work lean by default on standard Opus 5.5: no subagents or parallel agents, targeted reads, batched searches, short replies, checks kept; ask me before using more power (more threads, subagents, bigger model or effort). I watch usage: batch searches, read files in targeted pieces, keep each batch reviewable, and stop and hand over when a batch is live.
```

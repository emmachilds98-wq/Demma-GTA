# Kickoff prompt for a new team (refreshed 5 Dec 2026, 21:15 UTC)

Paste the block below into a new Claude Code session. The picture lane needs the **Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`** on Emma's PC (YouTube blocks cloud sessions); everything else works in a cloud session. Lanes, file ownership and the full to-do list are in `docs/HANDOFF.md` §3–4.

**For the coordinator**: start one thread per lane in §3 (lane 3 only on Emma's PC). Give each thread its lane name and its first items from §4, and put the "Waiting on Emma" questions from §4 to her once, as decision cards. If lane 2 is split, split it by file as §3 says.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Start with git pull and git status. Read CLAUDE.md, then docs/HANDOFF.md (the only handover: my rules, state, lanes, what's left), then docs/ACCURACY.md. docs/HISTORY.md is the archive: read it only for a past method or source.

About me: Chapter 2, Ultimate Edition, next mission New Look. Every chapter's information must be available and searchable; the default view may focus on my chapter, but I must be able to browse any chapter without changing my saved progress, with clear chapter labels and spoiler-aware presentation. The map shows every pin and layer from every chapter by default (later ones badged "Ch N"); I switch things off myself. I will never take screenshots: don't ask. Never delete or merge items, pins, notes or my saved progress without a recorded migration.

Work in the lanes in HANDOFF §3 (UX and data safety; map and content research; pictures on my PC, one capture thread only) and take work from HANDOFF §4 in order; nothing listed there is done yet. Each thread owns its files, pulls before each batch, pushes small commits, and adds a short Log entry to HANDOFF. One coordinator merges serially. Ask me the open questions in §4 ("Waiting on Emma") once.

Before every go-live: node tools/check_accuracy.js (0 problems at Ch 2), node tools/smoke.js, node tools/regress.js at 360/420/1280, a look at the changed flow at phone width, then /go-live. Work lean by default on standard Opus 5.5: no subagents or parallel agents, targeted reads, batched searches, short replies, checks kept; ask me before using more power (more threads, subagents, bigger model or effort). I watch usage: batch searches, read files in targeted pieces, keep each batch reviewable, and stop and hand over when a batch is live.
```

# Low-usage methods (Emma, 9 Dec 2026: "write the methods we're using into our github info so we can always keep usage this low with high efficiency")

Short version is in `docs/HANDOFF.md` §3. This is the detail. These rules win over habit; ask Emma before using more power.

## All lanes
- **Model per job.** Sonnet for routine lanes (data entry, pins, merges, picture capture, doc trims). Opus only for the UI lane on specific asks, plus reviews, planning and tricky fixes. Standard effort, no subagents.
- **At most two busy lanes** (plus pictures while her PC is on). A lane with nothing to do goes idle and **waits for an input** (new notes, a source, a message). It never polls, loops or re-checks on a timer.
- **Big batches, one short report.** One batch = one commit, one push, one go-live, one Log line, one chat reply. Pictures lane: one chat report every three batches (progress goes in `docs/lanes/images.md`).
- **Checks once per batch** (`check_accuracy`, `smoke`; `regress` only when UI, map or search changed). Re-run only what failed.
- **Bulk sources first.** Whole datasets and list pages over single pages; grep `docs/SWEEP-SEEN.md` before reading any source; grep and line ranges, never whole big files.
- **Coordinator scrapes for threads.** Threads lack Firecrawl, so the coordinator reads sites (gta6bible, MapMaster guides and so on) into `/mnt/project-files/sweep/`; threads read from there instead of fetching.
- **Verify, don't trust, a calibration.** For map work: calibrate on named pairs, test on a different category, and only promote a second-source match 4 to 40 m apart (0 to 3 m is a copy). One script per source; keep scripts in `/tmp`, put the rules in `docs/lanes/map.md`.

## Pictures lane (Emma's PC)
- Capture in the **visible Brave tab** (Shields blocks the ads).
- **Double-speed playback** through menu and shop-walk parts; slow to normal only where frames must stay sharp.
- **Queue several videos per run**, not one per run.
- **One script** does OCR matching, the checks and the pack building; don't look at each image. Eyeball only a small sample and anything the script flags.
- **Space the YouTube searches** (a few seconds apart, batch the queries) to avoid blocks.
- CC BY videos only, single frames, credits per `docs/VIDEO-STILLS.md`; full routine in `.claude/skills/stills-batch`.

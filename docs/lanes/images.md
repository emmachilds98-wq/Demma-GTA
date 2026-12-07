# Lane: Plan and add more in-game images

**Owns**: `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`, picture wiring (`addTo`/`addG`) by request to the usability lane

**Branch and PR**: `claude/project-thread-gqiwzz`, PR 56

**Plan (wave 5, 7 Dec 2026)**: Picture plan by gap (Ch 1–2 first: shop fronts, special weapons, collectible containers, entrances, then cars, clothes, hairstyles); only allowed licences (Rockstar official, CC BY video stills grabbed in the desktop app, CC BY maps). Capture runs on Emma's PC only; back frames up to `/mnt/project-files/stills/` at once.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 7 Dec 23:45 UTC: **batch 43 done** (`ccgta46`, 92 frames, 15 kept; backup `/mnt/project-files/stills/gta-cc-frames-46.json`): first picture for cars/bikes/plane `d122 d57 d43 d55 d170 d167 d181 d174 d164 d175 d219` and the finds `v39` Emancipator Stallion, `v51` Pixel Elegy (look only; captions don't claim a spot). New creator DPJ (own uploads, CC BY checked 7 Dec). Skipped: `v33` (DPJ's "Matha's Vamos" shed may not be our Dom's-Vamos find), Kamacho (`pHMbyvzsJQs` range only showed maps), map/dark frames. check_accuracy 0 problems, smoke 0 problems, d170 lightbox credit "Video still: DPJ (CC BY)" at 420 px. Transfer tip: folder access wasn't connected, so a Remote Control job pushed the JSON with git plumbing to `claude/frames-46` (run `git mktree` in bash, PowerShell adds a BOM). Next: batch 44 encounters and secrets (storyboard-check How to Everything `2xg0XW2vEl0` first), names `ccgta47` / `gta-cc-frames-47.json` / `batch44`.
- 7 Dec 23:20 UTC: gap count refreshed (`docs/COVERAGE.md`); sources survey and 36 new CC BY videos (licence line confirmed today in Emma's browser) logged in `docs/PICTURE-QUEUE.md` "Wave 5". Batch 43 (`ccgta46`, plan `batches/batch43-plan.json`, 92 frames, cars and bikes) capturing now. Next: pull frames off the PC (Remote Control + `extract_blobs.py`), back up to `/mnt/project-files/stills/gta-cc-frames-46.json`, pick frames, build, PR.

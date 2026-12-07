# Lane: Plan and add more in-game images

**Owns**: `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`, picture wiring (`addTo`/`addG`) by request to the usability lane

**Branch and PR**: `claude/project-thread-gqiwzz`, PR (see below)

**Plan (wave 5, 7 Dec 2026)**: Picture plan by gap (Ch 1–2 first: shop fronts, special weapons, collectible containers, entrances, then cars, clothes, hairstyles); only allowed licences (Rockstar official, CC BY video stills grabbed in the desktop app, CC BY maps). Capture runs on Emma's PC only; back frames up to `/mnt/project-files/stills/` at once.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 7 Dec 23:20 UTC: gap count refreshed (`docs/COVERAGE.md`); sources survey and 36 new CC BY videos (licence line confirmed today in Emma's browser) logged in `docs/PICTURE-QUEUE.md` "Wave 5". Batch 43 (`ccgta46`, plan `batches/batch43-plan.json`, 92 frames, cars and bikes) capturing now. Next: pull frames off the PC (Remote Control + `extract_blobs.py`), back up to `/mnt/project-files/stills/gta-cc-frames-46.json`, pick frames, build, PR.

# Lane: Plan and add more in-game images

**Owns**: `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`, picture wiring (`addTo`/`addG`) by request to the usability lane

**Branch and PR**: `claude/project-thread-gqiwzz`, PR 56

**Plan (wave 5, 7 Dec 2026)**: Picture plan by gap (Ch 1–2 first: shop fronts, special weapons, collectible containers, entrances, then cars, clothes, hairstyles); only allowed licences (Rockstar official, CC BY video stills grabbed in the desktop app, CC BY maps). Capture runs on Emma's PC only; back frames up to `/mnt/project-files/stills/` at once.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 8 Dec 03:15 UTC (merger, for the pictures lane, paused by Emma): batches 43–45 are on `main`. Branch `claude/project-thread-gqiwzz` head a0e052d is a stale batch 43 build: don't merge it. Its only frames not on `main` are d122 Toros, d57 Vamos and d55 Stallion, backed up in `/mnt/project-files/stills/gta-cc-frames-46.json`. Next batch: pick those three up first.
- 8 Dec: batch 45 live (106 hair and salon stills, LaazrGaming, standard licence). Next: unused CC BY videos for finds and vehicles, then data leftovers (SWEEP-SEEN video leads, car facts).
- 8 Dec 01:55 UTC: batches 43–44 live (19 stills). Rejected: How to Everything encounter, magazine and collectible videos (guide-site screen recordings or text panels), AkW1QmWU11c/KiaxIFlRL4U (road walking, no animals), bOqnezOBgFM (one static shirt), -DcBwcar7SU (Chuck's already covered). `extract_blobs.py` no longer finds the browser's blob folder: save frames with `receiver.py` form POST (a leftover receiver holds port 8777; use 8778). Next: `ccgta49`/`batch45`: clothes shop fronts and salon menus when new CC BY uploads appear; Ch 2 secrets by name (YouTube search blocked after a few queries on 8 Dec).
- 7 Dec 23:20 UTC: gap count refreshed (`docs/COVERAGE.md`); sources survey and 36 new CC BY videos (licence line confirmed today in Emma's browser) logged in `docs/PICTURE-QUEUE.md` "Wave 5". Batch 43 (`ccgta46`, plan `batches/batch43-plan.json`, 92 frames, cars and bikes) capturing now. Next: pull frames off the PC (Remote Control + `extract_blobs.py`), back up to `/mnt/project-files/stills/gta-cc-frames-46.json`, pick frames, build, PR.

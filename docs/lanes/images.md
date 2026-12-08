# Lane: Plan and add more in-game images

**Owns**: `tools/video-stills/stills.json`, `op/y*.json`, `data/stills.js`, `docs/PICTURE-QUEUE.md`, `docs/COVERAGE.md`, `docs/VIDEO-STILLS.md`, picture wiring (`addTo`/`addG`) by request to the usability lane

**Branch and PR**: `claude/project-thread-gqiwzz`, PR 56

**Plan (wave 5, 7 Dec 2026)**: Picture plan by gap (Ch 1–2 first: shop fronts, special weapons, collectible containers, entrances, then cars, clothes, hairstyles); only allowed licences (Rockstar official, CC BY video stills grabbed in the desktop app, CC BY maps). Capture runs on Emma's PC only; back frames up to `/mnt/project-files/stills/` at once.

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 8 Dec: batch 52 (33 vehicles). youtube.com/@DanTheDelight/videos has ~540 short location videos (vehicles, standout cars, animals, tattoos, watches, hair and makeup magazines, collectibles). Next: standout vehicles and animals from it; resample d12 d46 d56 d64 d81 d101 d173 d222 at earlier times.
- 8 Dec: batch 51 (47 vehicles). Next: SUVs, sedans, muscle, coupes, bicycles, construction and emergency vehicles (look for chaptered showcases by name; ids without pictures from stills.json vs VDB).
- 8 Dec: batch 50 (6 encounter stills; crop frames in the scratch folder before build_stills to remove subtitles). Next: standout cars, police and service vehicles, other chaptered encounter videos.
- 8 Dec: batch 49 (16 stills, searched by name from youtube.com/robots.txt with ~2 s between searches). Next: remaining secrets without pictures by name, standout cars, police and service vehicles.
- 8 Dec: batch 48 (17 encounter and easter egg stills). Next: more times inside zHCPenbcrAM and yTLrrMEe6kQ chapters, standout cars sampled later in each chapter (xvznOZu2ad0, M6g4j8TIFLE), secrets without pictures by name.
- 8 Dec: batch 47 (37 boats, planes, military). Next: police and service vehicles (C8bg6RN92jw), standout sets (xvznOZu2ad0, rawLBBH_a0k, M6g4j8TIFLE), encounters (zHCPenbcrAM, yTLrrMEe6kQ), easter eggs (G3A6zixNogQ).
- 8 Dec: batch 46 (clothes shop pictures, 4 cars). Next: remaining standout cars (vMGm4hsL5CI from 1306 s, other sets: xvznOZu2ad0, rawLBBH_a0k, M6g4j8TIFLE), encounters (zHCPenbcrAM, yTLrrMEe6kQ), easter eggs (G3A6zixNogQ).
- 8 Dec 03:15 UTC: paused (Emma). Next batch: add d122 Pegassi Toros (Db3-YooZiaw t=39, gold 'Charred Toros' at a RON station), d57 Declasse Vamos (IunBm6IVAwM t=217, being driven) and d55 Classique Stallion (6QqUv4JbdCI t=78, red Emancipator outside Capri Classics) from /mnt/project-files/stills/gta-cc-frames-46.json; both videos are already in stills.json. Ignore branch claude/project-thread-gqiwzz after a0e052d (stale).
- 8 Dec: batch 45 live (106 hair and salon stills, LaazrGaming, standard licence). Next: unused CC BY videos for finds and vehicles, then data leftovers (SWEEP-SEEN video leads, car facts).
- 8 Dec 01:55 UTC: batches 43–44 live (19 stills). Rejected: How to Everything encounter, magazine and collectible videos (guide-site screen recordings or text panels), AkW1QmWU11c/KiaxIFlRL4U (road walking, no animals), bOqnezOBgFM (one static shirt), -DcBwcar7SU (Chuck's already covered). `extract_blobs.py` no longer finds the browser's blob folder: save frames with `receiver.py` form POST (a leftover receiver holds port 8777; use 8778). Next: `ccgta49`/`batch45`: clothes shop fronts and salon menus when new CC BY uploads appear; Ch 2 secrets by name (YouTube search blocked after a few queries on 8 Dec).
- 7 Dec 23:20 UTC: gap count refreshed (`docs/COVERAGE.md`); sources survey and 36 new CC BY videos (licence line confirmed today in Emma's browser) logged in `docs/PICTURE-QUEUE.md` "Wave 5". Batch 43 (`ccgta46`, plan `batches/batch43-plan.json`, 92 frames, cars and bikes) capturing now. Next: pull frames off the PC (Remote Control + `extract_blobs.py`), back up to `/mnt/project-files/stills/gta-cc-frames-46.json`, pick frames, build, PR.

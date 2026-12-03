# Handoff (3 Dec 2026, evening)

Where things stand, for the next Claude session.

## How the last session worked
A **local** Claude Code session in Emma's Claude desktop app, with the repo cloned to `C:\Users\Emma\Downloads\Demma-GTA` and the built-in browser (`Claude_Browser` tools). This works; use the same setup for any further stills work. A cloud session can't reach the built-in browser or Emma's Downloads.

Windows notes for this machine:
- Python 3.12 is installed per-user at `%LOCALAPPDATA%\Programs\Python\Python312\python.exe` (not on PATH; `python`/`python3` hit the Microsoft Store stub). Pillow is installed into it.
- Run the stills scripts with `-I -X utf8`, e.g. `python.exe -I -X utf8 tools\video-stills\build_stills.py --frames <dir>`. Without `-X utf8` Python reads `stills.json` as cp1252 and mangles the en dashes in titles.
- To preview the app, `C:\Users\Emma\Downloads\.claude\launch.json` has a `guide` server (http.server on port 8765 serving the repo). It sits outside the repo on purpose.

## Done
- **Batch 2 is used up.** The 299 frames had already been saved to Emma's Downloads as `gta-cc-frames-2.json` (and an identical copy, `gta-cc-frames-3.json`), so nothing was re-captured. The IndexedDB `ccgta2` is gone and isn't needed.
- **56 new stills** from 9 CC BY videos (licence line checked on each video's own page on 3 Dec 2026). The app now has 93 stills on 23 items in `op/y0–y5.json` + `op/yt0.json`. Credits paragraph regenerated (DPJ, LunarGaming, TheNeonBrief, WILIscredia).
  - Existing items: e63 sniper nests (4), e52 Dexter's apartment (3, two shared with r31), g20 Little Friend (2), e26 Ambrosia UFO house (1), e30 Gliding Man fire tower (1).
  - New items in `COL`:
    - `v25` SCOOP container cars (17), Ch 3, 16 stills (where each container stands).
    - `v26` Hot rods and choppers (outside Vice City), Ch 2, 11 map stills.
    - `v27` Hot rods and choppers: Vice City, Ch 3, 5 map stills.
    - `v28` Free helicopters and planes, Ch 2, 6 stills.
    - `g27` Keys and Grassrivers: hidden guns and cars, Ch 1, 7 stills.
- Checked at 420 px: no console errors; Chapter 3 items stay hidden on Emma's Chapter 2 view; lightbox shows caption and "Video still: <creator> (CC BY)"; all 93 stills decode from the packs.

## Skipped on purpose
- `pswoO1qeYM0`, `tzCkxqF9tI0`, `qRmenbse_Jc` (How to Everything): they're screen recordings of PowerPyx, Push Square and Sportskeeda pages (PowerPyx watermark visible). The uploader's CC licence can't cover those sites' images, and CLAUDE.md rules out commercial-guide images. Don't use them.
- `XkcuU4m4GdY` (DPJ, Ultimate Edition bonuses): mostly menu art, no useful "where" frames. `e1M1b9f6zcY`, `gZ_RtKLzs3Y` (DPJ): no matching item; the GT-R could become a new item later (frames 79, 136, 192).
- Frames showing bodies, story scenes, other people's dialogue or later-chapter prompts were left out.

## Open
1. **Emma's Downloads** has leftover files she can delete: `gta-cc-frames.json`, `gta-cc-frames-2.json`, `gta-cc-frames-3.json` (all used), plus `cc-test-0XJyw.jpg` and `ccgta-CdYIk_8AEC8-0025.jpg` if still there. Claude doesn't delete there.
2. **GitHub only from now on.** Emma decided on 3 Dec 2026 not to update the Claude artifact copy any more (its 512-file limit can't take more pictures). It stays at its last version, without batch 2. Work only on this repo; see "Where the app lives" in CLAUDE.md.
3. **Not yet checked in the app:** whether the encounter `r31` displays its two pictures (they're wired with `addTo`, as for e52).
4. **Waiting on Emma:** her hand-saved GTA Wiki pages (Official Screenshots page and the Trailer screenshots category). Add those images with a link back to each picture's page.
5. **Waiting on a reply:** gta6database's answer to Emma's permission request. Nothing from that site until then.
6. **Offered, not answered:** a weekly scheduled update sweep.
7. Ideas for a batch 3: Rampant Stallion has no map frame yet (the hot rods video around 3:51–4:43); LunarGaming says the Keys video is part 1 of a 400-item series, so later parts may cover other counties.

Emma is in Chapter 2; her next mission is "New Look".

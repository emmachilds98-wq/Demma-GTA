# Prompt for the next LOCAL session (paste into Claude Code in the desktop app)

---

I'm Emma. Carry on with my GTA VI guide app (repo emmachilds98-wq/Demma-GTA, live at https://emmachilds98-wq.github.io/Demma-GTA/). This is a **local** session in my Claude desktop app, so you have the built-in browser (`Claude_Browser` tools) and my Downloads folder. Check the browser tools are listed before you start; if they aren't, tell me rather than using another browser.

Read these first and follow them strictly: `CLAUDE.md`, `docs/TAKEOVER-PLAN.md` (setup on my Windows PC, the stills pipeline, ads rule), `docs/VIDEO-STILLS.md`, `docs/PLAN.md`, then `docs/HANDOFF.md`.

**Job: stills batch 5. Real pictures for hairstyles and for the areas that have none.**

1. Candidates are in `tools/video-stills/batches/batch5-candidates.json` (29 videos). A cloud session found them with YouTube's Creative Commons search and saw the licence row on each page on 3 Dec 2026. **Re-check the licence line on each video's page on the day.**
   - Be careful with **How to Everything** videos. Earlier ones were screen recordings of guide websites (PowerPyx watermark) and were rejected. Look at a few frames first, and drop any that aren't the creator's own gameplay.
2. What's missing is listed in `docs/COVERAGE.md`. Regenerate it with `node tools/coverage.js --md docs/COVERAGE.md`; this needs Playwright, so if it won't run on Windows, use the committed copy. Do Chapter 1–2 items first; I'm in Chapter 2, next mission "New Look".
3. **Hairstyles (top priority).** Sample the salon-menu videos (H4Community Jason / Lucia, Nippton, How to Everything "ALL HAIRSTYLES") every 2–3 s, so each menu preview is its own frame. Then:
   - Match each frame to a look in `LOOKS_RAW` by its on-screen name. Only use frames where the name or the menu position is certain.
   - Register them in `stills.json` with `"item": "<look id>"`. The look id is `lk` + who+category + `-` + anchor, e.g. `lkLh-pixie-cut`. `lkPic()` already shows a look's last picture instead of the drawing, and the look sheet's gallery shows them all.
   - If that would make `build_stills.py` choke on look ids, extend it rather than hand-editing the generated block.
   - Fix the sheet note "Drawing based on the name…" so it doesn't show when a real picture exists.
   - DPJ's "8 secret Lucia makeup sets" video: map, door and magazine for ml1 ml2 ml4 ml6 ml9 ml11 ml13 ml14. The look sheet already shows magazine pictures under "Unlock it first".
4. **Gaps.** Use the random-encounter videos for r1–r23 (Port Gellhorn and the Keys first), meditation c13, watches c12, magazines c1/c3/c6, garages p1–p8, WAiNK c9, aliens e2/e29/e59, and the rest per the candidates file.
   - Pick frames that help me **find** things: a map with a marker, the entrance, the door or container.
   - Skip story scenes, bodies, later-chapter mission text and other people's dialogue.
   - Attach stills only to items with the right chapter, so later-chapter content stays hidden.
5. Use new capture names: `--db ccgta6 --out gta-cc-frames-6.json` (then 7, 8… if you split it into several batches). I'll keep the Browser pane open and click Save once per batch. Press YouTube's own Skip button for ads; never mute, speed up or block them.
6. Build with `build_stills.py`. Credit every creator; the build writes the credits.
7. Check at 420 px: no console errors, the lightbox credit reads "Video still: <creator> (CC BY)", and nothing from Chapter 3+ shows at Chapter 2.
8. Commit and push to `main`, confirm the Pages deploy, update `docs/HANDOFF.md` and `docs/COVERAGE.md`, and tell me which `gta-cc-frames-N.json` files I can delete from Downloads.

**Also open (a cloud session can do these too):**
- `tools/gta6wiki-missing.json` lists 75 GTA 6 Wiki pictures that aren't in the app yet: mission step 2 pictures, character portraits, and location maps for bars, cafés, car washes, gas stations, gyms and so on. GTA 6 Wiki allows tools. Add the useful ones (pack them into new `op/w21.json` / `op/wt5.json`), credited, and chapter-gated by their mission or character.
- Design items in `docs/PLAN.md` Phase 3: a compact Looks header, a 3-column look grid, fades on the tab rows, and found counts on the Collect groups.

Ask me before anything that can't be undone; otherwise just get on with it and tell me what changed at the end.

---

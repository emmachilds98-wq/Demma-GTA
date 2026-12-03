# Prompt for the next LOCAL session (paste into Claude Code in the desktop app)

---

I'm Emma. Carry on with my GTA VI guide app (repo emmachilds98-wq/Demma-GTA, live at https://emmachilds98-wq.github.io/Demma-GTA/). This is a **local** session in my Claude desktop app, so you have the built-in browser (`Claude_Browser` tools) and my Downloads folder. Check the browser tools are listed before you start; if they aren't, tell me rather than using another browser.

Read these first and follow them strictly: `CLAUDE.md`, `docs/TAKEOVER-PLAN.md` (setup on my Windows PC, the stills pipeline, ads rule), `docs/VIDEO-STILLS.md`, `docs/PLAN.md`, then `docs/HANDOFF.md`.

**Job: stills batch 6. Real pictures for hairstyles, clothes shops, tattoo studios and the other places that have none.**

1. Candidates are in `tools/video-stills/batches/batch5-candidates.json` (the file keeps its name; it's batch 6 now) (56 videos; `"for"` is hair / clothes / tattoos / shops / gap). A cloud session found them with YouTube's Creative Commons search and saw the licence row on each page on 3 Dec 2026. **Re-check the licence line on each video's page on the day.**
   - Be careful with **How to Everything** videos. Earlier ones were screen recordings of guide websites (PowerPyx watermark) and were rejected. Look at a few frames first, and drop any that aren't the creator's own gameplay.
2. What's missing is listed in `docs/COVERAGE.md`. Regenerate it with `node tools/coverage.js --md docs/COVERAGE.md`; this needs Playwright, so if it won't run on Windows, use the committed copy. Do Chapter 1–2 items first; I'm in Chapter 2, next mission "New Look".
3. **Hairstyles (top priority).** Sample the salon-menu videos (H4Community Jason / Lucia, Nippton, How to Everything "ALL HAIRSTYLES") every 2–3 s, so each menu preview is its own frame. Then:
   - Match each frame to a look in `LOOKS_RAW` by its on-screen name. Only use frames where the name or the menu position is certain.
   - Register them in `stills.json` with `"item": "<look id>"`. The look id is `lk` + who+category + `-` + anchor, e.g. `lkLh-pixie-cut`. `lkPic()` already shows a look's last picture instead of the drawing, and the look sheet's gallery shows them all.
   - `build_stills.py` takes any item id, so look ids need no changes. The look sheet already shows a real picture large (drawing only as the fallback) and its note says "In-game pictures"; `nameOf` knows look ids, so the lightbox title is the look's name.
   - Done in batch 5: DPJ's "8 secret Lucia makeup sets" (ml1 ml2 ml4 ml6 ml9 ml11 ml13 ml14). Skip any candidate already in `stills.json` `videos`.
4. **Clothes, tattoos and shops** (the `clothes`, `tattoos` and `shops` candidates). More → Looks now has **Clothes** and **Tattoos** tabs: one card per brand or studio, showing only branches open in my chapter.
   - Attach frames to the shop's own id from `STY` (clothes `ks*`, salons `hs*`, tattoo studios `xs*`), `SHOPS` (gun shops `n*`), `MODS` (`o*`) or `PNS` (Pay 'n' Spray `ps*`). The ids still without pictures are at the end of `docs/COVERAGE.md`.
   - Best frames: the storefront or sign, the map with the shop marked, then one or two of the inside (racks, the tattoo chair or menu). For a tattoo catalogue, one frame per style, on the studio where it was filmed.
   - Only attach a frame to a branch you can identify from the sign or map. Branches in later chapters (Vice City is Ch 3) stay hidden on their own until I get there.
5. **Gaps.** Use the random-encounter videos for r1–r23 (Port Gellhorn and the Keys first), meditation c13, watches c12, magazines c1/c3/c6, garages p1–p8, WAiNK c9, aliens e2/e29/e59, and the rest per the candidates file.
   - Pick frames that help me **find** things: a map with a marker, the entrance, the door or container.
   - Skip story scenes, bodies, later-chapter mission text and other people's dialogue.
   - Attach stills only to items with the right chapter, so later-chapter content stays hidden.
6. Use new capture names: `--db ccgta7 --out gta-cc-frames-7.json` (then 8, 9… if you split it into several batches). `ccgta6` was used by batch 5. I'll keep the Browser pane open and click Save once per batch. Press YouTube's own Skip button for ads; never mute, speed up or block them.
7. Build with `build_stills.py`. Credit every creator; the build writes the credits.
8. Check at 420 px: no console errors, the lightbox credit reads "Video still: <creator> (CC BY)", and nothing from Chapter 3+ shows at Chapter 2.
9. Commit and push to `main`, confirm the Pages deploy, update `docs/HANDOFF.md` and `docs/COVERAGE.md`, and tell me which `gta-cc-frames-N.json` files I can delete from Downloads.

**Also open (a cloud session can do these too):**
- The GTA 6 Wiki pictures are done (65 of 75, 3 Dec 2026). The 10 left are portraits of characters with no page in the app (Briana, Bush, César, Camila Fuentes, Cecilia, Celine, Charles, Dardan, DJ Tip Dollaz, DWNPLY); add them only with a character page and a known chapter.
- Design items in `docs/PLAN.md` Phase 3: a compact Looks header, a 3-column look grid, fades on the tab rows, and found counts on the Collect groups.

Ask me before anything that can't be undone; otherwise just get on with it and tell me what changed at the end.

---

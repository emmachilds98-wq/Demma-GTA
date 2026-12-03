# Handoff (3 Dec 2026)

Where things stand, for the next Claude session.

## Start here: run this from a LOCAL session
The stills work needs the **built-in browser in Emma's Claude desktop app** (the `Claude_Browser` tools) and her **Downloads folder**. A cloud session (claude.ai/code, or "cloud" in the app) has neither: its browser and Desktop Commander run inside the cloud container, and the 299 batch-2 frames exist only in the desktop app browser's IndexedDB. A cloud session tried on 3 Dec 2026, couldn't reach them and stopped there, at Emma's choice. Start the next attempt from a **local** Claude Code session in the desktop app with this repo open, then follow "Open" item 1 below.

Before starting, check that the `Claude_Browser` tools are listed. If they aren't, you're in the wrong kind of session: tell Emma instead of re-capturing in some other browser.

**Next work is planned in `docs/PLAN.md`** (design, real in-game hair pictures, picture coverage). Read it after this file.

## Done
- 37 Creative Commons video stills (LunarGaming, DPJ) on 12 items: g4, g9, g10, g11, g12, g13, g18, g22, v5, v8, v17 and a new item s7 "Secret Lucia hairstyles" (Chapter 3). Registry: `tools/video-stills/stills.json`.
- The method and tools are in `docs/VIDEO-STILLS.md` and `tools/video-stills/`.
- Both copies (this repo and Emma's Claude artifact) match as of commit after ab98faa.

## Open
1. **Batch 2 frames (299) are captured but not yet saved.** They sit in the built-in browser's IndexedDB on youtube.com, database `ccgta2`, store `f`. To save them, open any youtube.com page in the built-in browser and run:
   ```js
   const db=await new Promise(r=>{const q=indexedDB.open('ccgta2',1);q.onsuccess=()=>r(q.result)});
   const all=await new Promise(r=>{const o={};const q=db.transaction('f').objectStore('f').openCursor();q.onsuccess=()=>{const c=q.result;if(c){o[c.key]=c.value;c.continue()}else r(o)}});
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(all)]));a.download='gta-cc-frames-2.json';document.body.appendChild(a);a.click();a.remove();Object.keys(all).length
   ```
   Emma clicks Save once. If the database is gone, re-run the capture with `tools/video-stills/batches/batch2-plan.json` (put it through `capture.template.js`).
   Videos in the batch, with ideas for where the stills go:
   - `0XJyw-1TFLw` LunarGaming, 17 SCOOP container cars: a new "SCOOP container cars" item (Ch 3), plus v8.
   - `_XKGlISG-oY` DPJ, Scarface car + Little Friend: g20.
   - `SPdSiP_pTyw` WILIscredia, Dexter's apartment: e52 and r31.
   - `F-nosmGwhI4` TheNeonBrief, easter eggs round-up: matching secrets (e-ids).
   - `sDCywhYV3EA` LunarGaming, silenced sniper rifles: w27 / sniper secret.
   - `XkcuU4m4GdY` DPJ, Ultimate Edition bonuses: v4, v19, v22, v23, s3, s4, g25.
   - `_WeQ-65jid0`, `eohh-4vQCOs` LunarGaming, hot rods and choppers; `A1gW7NilkHg` aircraft spawns: new items, Ch 3.
   - `z7ORZ1xC35s` LunarGaming, Keys and Grassrivers secrets; `e1M1b9f6zcY` DPJ, early loot; `gZ_RtKLzs3Y` DPJ, carbon GT-R.
   - `pswoO1qeYM0`, `tzCkxqF9tI0`, `qRmenbse_Jc` How to Everything, cards / flamingos / secrets (sampled every 20 s): c7, c10.
   Add each new video to `stills.json` with creator, channel and title (`find_cc_videos.js` gives them). Skip any frame that shows later-chapter story.
2. **Emma's Downloads** has leftover working files she can delete: `gta-cc-frames.json`, `cc-test-0XJyw.jpg`, `ccgta-CdYIk_8AEC8-0025.jpg` (and `gta-cc-frames-2.json` once used). Claude can't delete there.
3. **Waiting on Emma:** her hand-saved GTA Wiki pages (Official Screenshots page and the Trailer screenshots category). Add those images with a link back to each picture's page.
4. **Waiting on a reply:** gta6database's answer to Emma's permission request. Nothing from that site until then.
5. **Artifact file count** is 492 of 512. Repack before adding many more files there.
6. **Offered, not answered:** a weekly scheduled update sweep.

Emma is in Chapter 2; her next mission is "New Look".

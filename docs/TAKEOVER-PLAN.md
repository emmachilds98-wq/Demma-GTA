# Takeover plan (for the next Claude instance)

Written 3 Dec 2026, at the end of the stills session. Read this first, then `CLAUDE.md`, then `docs/HANDOFF.md` (the handover; history in `docs/archive/HISTORY.md`) and `docs/VIDEO-STILLS.md` (the method).

## 1. Where things stand
- **The app**: `index.html` in this repo, deployed to https://emmachilds98-wq.github.io/Demma-GTA/ by `.github/workflows/pages.yml` on every push to `main`. That's the only copy kept up to date. The old Claude artifact copy is frozen (Emma's decision, 3 Dec 2026). Don't sync it.
- **Emma**: Chapter 2, Ultimate Edition, next mission "New Look". Her state is in her phone's localStorage (`leonida-guide`), not in the repo.
- **Video stills**: 398 unique stills on 152 items from 78 CC BY videos (429 registry entries; some stills are shared by two items). Packs: `op/y0–y20.json` (full) and `op/yt0–yt2.json` (thumbs). Batch 6 (3 Dec 2026) added the first real hair, beard and makeup pictures in Looks, plus salons and shops; batch 7 added a few more looks, Kenton's dives, the Buzzard pad and Vice Auto Customs; batch 8 added the Drift Elegy, Kingfishers W-22, Stoner K17 (Room 115) and the Dominator buggy; batch 9 added the Crawler, Highwayman Sanchez, an Ammu-Nation, meditation and WAiNK. Batch 10 added ten cars to Car stats, three guns, and seven hair/beard/makeup looks; icons skip route-only pictures (`ICONSKIP`) and use `ICONKEY` for the frame that shows the item. Batch 11 added the Mediator, Kozlov Hind and FF-SR gun rows plus three weapon-locker variants. Batch 12 added the Heathen, FRA and M306 gun rows and the Black Eagle warehouse safe (`g19`). Card icons now show an item's real picture (`iconPic`); drawings are only the fallback. The registry is `tools/video-stills/stills.json`.
- **Map (4 Dec 2026)**: smooth zoom, detailed style by default, full-screen button, game-style place icons by category (`PCAT`, shown by zoom level), glyph pins, an on/off chip row, a waypoint (`st.wp`), search by category and mixed-colour cluster bubbles. See the HANDOFF entry for the names.
- **Audit (3 Dec 2026)**: every registered still is in both a full and a thumb pack. There are no orphans, every key is wired in `data/stills.js`, every item id exists, and every creator and video is credited.
- **Nothing is waiting to go in.** Every frame captured in batches 1–4 was reviewed. Each was either used or deliberately left out (section 5). Every picture in Emma's Downloads is already in the app, apart from one generic banner that shows no location.

## 2. Emma's rules (in her words where possible)
1. "Spoiler-light, compact on my phone, with no blur or tap-to-reveal."
2. Credits stay out of sight, under More → Look → Credits.
3. "Never download YouTube videos." Frames are grabbed in the built-in browser while the video plays.
4. "Use the built-in browser in my Claude desktop app." That means the `Claude_Browser` tools. Don't use Claude in Chrome unless she asks.
5. "Ask me before anything that can't be undone. Otherwise just get on with it and tell me what changed at the end."
6. GitHub only. Don't touch the artifact.
7. Ads: "you have the same control as me to skip ads". Press YouTube's own **Skip** button when it's offered, and make sure future teams do this too. Never mute, speed up, hide or block ads.
8. UK English. Every chapter is available and labelled; the default view focuses on her chapter (rule since 5 Dec 2026, `docs/HANDOFF.md` §1). She never takes screenshots.
9. Sources: follow "Where content may come from" in `CLAUDE.md`. In short: CC BY videos only, never gta.wiki by tool, nothing from gta6database yet, and no images from commercial guides.

## 3. Setting up (Windows, Emma's PC)
- **Session**: a *local* Claude Code session in the Claude desktop app, working directory `C:\Users\Emma\Downloads\Demma-GTA` or its parent. A cloud session can't reach the built-in browser or her Downloads folder.
- **Python**: Python 3.12 lives at `%LOCALAPPDATA%\Programs\Python\Python312\python.exe` and has Pillow. It isn't on PATH, and `python` opens the Store stub. Always run the scripts with `-I -X utf8`.
- **Preview**: `.claude\launch.json` in the repo (git-ignored; a copy also sits in `C:\Users\Emma\Downloads\.claude\`) has the `guide` server on port 8765. The app is at `http://localhost:8765/` (not `/Demma-GTA/`). Test at 420 px wide with `resize_window`, and reset to `desktop` afterwards.
- **Git**: commit with `git -c user.name=Claude -c user.email=noreply@anthropic.com commit -F <msgfile>`, end the message with the Co-Authored-By line, push to `main`, then check the deploy with `gh run list` / `gh run watch`.

## 4. The stills pipeline in one page
The full detail is in `docs/VIDEO-STILLS.md`.
1. **Find videos**: run `tools/video-stills/find_cc_videos.js` in the built-in browser on a youtube.com page. Keep only rows with `cc: true`, and check the licence line on each video's own page.
2. **Plan**: write the plan input with `chapters`, or with `ranges` + `every` for videos you've already used. Then run `make_plan.py input.json --db ccgtaN --out gta-cc-frames-N.json`. The next free names are in section 3 of `docs/HANDOFF.md`. Over ~300 frames, send them back in chunks (`receiver.py --chunks`): one giant POST crashes the tab. Commit the plan under `tools/video-stills/batches/`.
3. **Capture**:
   - Show the Browser pane with `mcp__ccd_view__show_pane` (pane `preview`); ads stall while it's hidden. Run `capture.js` with the javascript tool on a `youtube.com/watch` page.
   - It presses Skip by itself. If YouTube ignores that, poll for the Skip button's position (the snippet is in VIDEO-STILLS.md) and press it with `computer` → `left_click`.
   - Choose **Reject all** on the consent dialog.
   - At the end there's **one** download; Emma clicks Save. If she's away, use `tools/video-stills/receiver.py` instead (no Save click; see its header).
4. **Unpack**: `unpack_frames.py <Downloads>\gta-cc-frames-N.json <scratch>\frames`, then look at the contact sheets.
5. **Pick frames** that show *where*: a map with a marker, the entrance, the door or keypad, the container. Skip story scenes, bodies, later-chapter mission text and other people's dialogue.
6. **Register**: add the video and the stills to `stills.json` (indent 1, `ensure_ascii=False`). If the item doesn't exist yet, add a `COL` entry with the right chapter first.
7. **Build**: `build_stills.py --frames <scratch>\frames`. Never hand-edit the generated blocks.
8. **Check**: re-run an audit like the one in section 1. In the app at 420 px: the pictures open in the lightbox with "Video still: <creator> (CC BY)", there are no console errors, and later-chapter items keep their "From Ch N" label.
9. **Publish**: update `docs/HANDOFF.md` (Log entry + sections 2 and 3), then run **/go-live**: it commits, pushes and runs `tools/check_live.py`, which proves the deploy ran and the site serves the new files.
10. **Tell Emma** which `gta-cc-frames-N.json` she can delete from Downloads. Claude doesn't delete there.

## 5. Left out on purpose (don't redo)
- **How to Everything** videos `pswoO1qeYM0`, `tzCkxqF9tI0` and `qRmenbse_Jc`: they're screen recordings of guide websites, so the CC licence doesn't cover them.
- **Frames that show bodies**, such as the cash-stash segment of `6NuvCYycfJ8`, story scenes, and later-chapter prompts.
- **Items with no app entry and no clear map frame**:
  - Buntosaurus Bat (Dino Golf, `8BBr9KQB-7Q` ~6:31);
  - the Badger R&D Tower sniper, parachute and Delights Dancers card (`6NuvCYycfJ8` ~5:15);
  - the Convict Kalinga .50 in a pit (`5oMIJNjyddc` ~0:11) and the Quarter Mile ES9 on Waxman Island (`Jza3XbSmJIw` ~1:29): no clear spot.
- **From `O5HxL0WpN0w`**: Nitepower (no shop name or map in the frames), and Donnie's revolver (`PiywNTMtbKE`, mission content).
- **From batch 5**: `ePjTmLIKFnA` (Andy's job, mission-like) and `nYXQ4dPeyH4` (gloves come from a story job) gave nothing to add; frames with bodies in `kToqJQzMnzY` and `Jza3XbSmJIw` were skipped.
- **From batch 12**: `dMf1RqghNR4` (text overlays), `GVQLjIa9Daw` (facecam); in `8gnvXQISZs0` the Drifter pickup (body nearby) and the beach knife (too small). Already used: `QAbPzX7A84Q` 2:05–3:15 now sampled every 2 s, `ClG_cDlbjwo` 11:40–13:20 every 2 s (nothing more there).
- **From batch 11**: `LlJl71XS2Mg` (montage with trailer clips and a facecam); `rSIqsSFPrQA` (caption overlays); `I9hx_krFBW0` (Portuguese subtitles on the Ammu-Nation menu, then story); `NUYMeHSRurQ` (dark, bodies); `gsY2nRA_rBo` (practice range only). Already used: `QAbPzX7A84Q` weapon locker (2:10–3:10 has more guns), `ClG_cDlbjwo` Ammu-Nation menu (11:45–13:00).
- **From batch 10**: How to Everything tier lists (`s7n3VmCSQ_k`, `tRHH302QXnI`, `6QHMtaZ5mik`, `2PhJ-Es-UGE`: driving b-roll); `oLnYCuMJ37s` (no knives shown); `hYiv3y_fNVw` (facecam); unique-gun runs `IlBzhisvTaY`, `S4SitYF1GUQ`, `SGckiglGvS8`, `1NG6f_C6u2Q`, `_rjyx_IyWAY` (dark, bodies, gun not readable).
- **From batch 9**: `LoxdTjTyf-4`, `ISRGFCdFXk0` (driving only); `1Pv3EUjG9tk` (burnt-in Korean subtitles); `TEagTUFCcSY`, `0_PEAFvmunk` (guide text overlays; a body); DPJ store cards that repeat official pictures.
- **From batch 8**: `4YjM053SFR0` (bodies); `LFXcsGNwPck` (garage names don't match); `0NHfzal89k4` (adult card art); `1lymltCSUHE` (large facecam).
- **From batch 7**: `jr9j9vTWStQ` (compilation with podcast footage and story spoilers); `UISQUeH9KxY` (mission walkthrough); `d-a5lSo_VsQ` (watermark, duplicate of `QFy-rzdnF50`); aircraft videos with no location in frame (`ugZetANGMmE`, `CLcCz93fYJ0`, `ErttmYJfID0`).
- **From batch 6**: all How to Everything videos (guide text over unrelated footage); `d4toGT7dV_s` (other creators' footage); `msob5VusYMo` (facecam); `LMfR_bdjBXo` (money-glitch advert overlay).
- **Emma's Downloads**: the wiki's `side-activities.webp` is a generic kayak banner with no location.

## 6. What to do next (in order)
**Update 3 Dec 2026 (evening):** batch 6 is done (see HANDOFF.md). Still open from the candidate list: Lucia hair colours (the app has no matching colour entries), more salons' menus, tattoo studios other than Freedom Tattoo, and the garage price clash noted in HANDOFF.md. Batches 7–12 used `ccgta8`–`ccgta13`; use `ccgta14` / `gta-cc-frames-14.json` next. Still without an accurate picture after batch 12: 20 of 40 gun rows (`w1 w3 w4 w8 w9 w11 w12 w13 w15 w16 w23 w29 w31–w40`; best source: an English Ammu-Nation menu walkthrough with no subtitles that steps through every gun, or a weapon-locker video); cars `d10`, `d12`, `d16`, `d22`; most Looks (Jason creative cuts, Lucia colours, nails). Ch 1–2 finds still without pictures (they show a drawing): Jason's magazine looks (`mj1–mj4`, `mj13`), Lucia's `ml3`, `ml15`, magazines `c1`, `c3`, `c6`, cards `c7`, flamingos `c10`, watches `c12`, arcades `c14`, stunts `c15`, garages `p1`, `p4`, `p7`, `p8`, guns `g2`, `g5`, `g6`, `g7`, cars `v3`, `v7`, and tips `m1`, `m8`, `s2`, `s6`.

**Earlier update:** stills batch 5 is done (local session, late night: DPJ's makeup magazines, guns, the cowboy hat, tactical gear, Jason's rides; see HANDOFF.md). The cloud session's list in `tools/video-stills/batches/batch5-candidates.json` (clothes shops, tattoo studios, other shops, salon menus for hairstyles, gaps) is still to do: run it next as **batch 6** with `docs/NEXT-SESSION-PROMPT.md`, using `ccgta7` / `gta-cc-frames-7.json`. It supersedes point 2 below.

1. **Wait for Emma.** Don't start a new batch unless she asks ("add more photos" means start batch 6).
2. **Batch 6 candidates** (CC BY confirmed 3 Dec 2026, not used yet):
   - `FeZgt7pZ7NI` (the rest of Randy's wish list);
   - `-yc3MdLMPRU` (six more SCOOP cars);
   - `ugQIeaJ-m78` (F&F Charger);
   - `_bM4rxLlmp8` (safe codes; pictures of the safes' locations, not the codes screen);
   - `d4toGT7dV_s` (18 cars; first check it's the creator's own footage).
   - `vuONxsysUyM` / `4Gp05YbNXAg` (H4Community barber showcases: looks only, no locations, so low value), `gsY2nRA_rBo` (AXAGEM, practice-range guns), `xI7twuVoVdI` (drift Skyline), `qmvCUzKVq5Q` (Banshee), `GCy-diB-EYs` (another Arthur Morgan outfit video).
   - Jason's magazine looks (`mj1`–`mj13`) have no pictures yet: no CC BY video covering them was found on 3 Dec 2026. Search again.
   - Also: a map frame for Rampant Stallion (hot rods video, ~3:51–4:43), and later parts of LunarGaming's "400 items" Keys series.
   - Re-check the licence line on each page on the day you use it.
3. **Small checks still open**:
   - whether encounter `r31` shows its two pictures;
   - whether `v24` (Maibatsu '97 Penumbra FF) and `e53` (Fast and Furious Eclipse) are the same car. If they are, merge them; that edits Emma's data, so ask her first.
4. **Waiting on Emma**: her hand-saved GTA Wiki pages (Official Screenshots page, Trailer screenshots category). When they arrive, add those images with a link back to each picture's page. Don't fetch gta.wiki yourself.
5. **Waiting on a reply**: gta6database's answer to Emma's permission request. Nothing from that site until then.
6. **Offered, not answered**: a weekly scheduled update sweep. Don't set one up unless she says yes.

## 7. Handy scripts (not in the repo; recreate if needed)
- **Audit**: load `stills.json` and every `op/y*.json`, and compute `yt-<video>-<tttt>` keys. Check: missing from the full packs (`y*`), missing from the thumb packs (`yt*`), orphans, keys not inside the `STILLS:START…END` block, item ids not found as `["id",` in `index.html`, and creators or videos not inside the `STILLS-CREDITS` block.
- **Grid viewer**: Pillow, 2 columns of 640×360 tiles with the frame name drawn on each. It's quicker than contact sheets for comparing a handful of frames.

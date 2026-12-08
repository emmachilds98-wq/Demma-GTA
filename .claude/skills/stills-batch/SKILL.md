---
name: stills-batch
description: Run one batch of Creative Commons YouTube video stills for the GTA guide app (in-game pictures of guns, cars, looks, shops, finds) from search to live site. Use when Emma asks for more pictures, more screenshots, "keep going" on pictures, or names items that need a real in-game image. Local desktop-app sessions only (needs the built-in browser). Don't start a batch unless she asks.
---

# Stills batch

The full method and its reasons are in `docs/VIDEO-STILLS.md`; the setup and pipeline on one page in `docs/TAKEOVER-PLAN.md` §3–4. This is the checklist. Follow Emma's rules in `docs/TAKEOVER-PLAN.md` §2 throughout.

## 0. Can this session do it?
- The built-in browser tools (`mcp__Claude_Browser__*`) must be listed. If they aren't (a cloud session, or another client), **stop** and tell Emma a stills batch needs a local session in the Claude desktop app's Code tab, opened on `C:\Users\Emma\Downloads\Demma-GTA`. YouTube blocks cloud sessions with "confirm you're not a bot". Don't use Claude in Chrome unless she asks.
- Python: `$py = "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe"`; always `& $py -I -X utf8 …`.
- Read "Saving usage" in section 0 of `docs/HANDOFF.md` and follow it (Emma watches her usage: one-call searches, storyboard scouting, small plans, back up frames to the project files).
- Read `docs/HANDOFF.md` (sections 1 to 3): Emma's chapter, the next free capture names (`ccgtaN` / `gta-cc-frames-N.json`), and what still has no picture.
- Work files (frames, chunks, contact sheets) go in the session's scratchpad, never in the repo or Emma's Downloads.

## 1. Pick targets
- What Emma asked for first. Otherwise the gaps in section 3 of `docs/HANDOFF.md` and `docs/COVERAGE.md`, Chapter 1–2 items first.
- Don't redo anything in `docs/TAKEOVER-PLAN.md` §5 or the "Skipped" lines in `docs/archive/HISTORY.md`. Skip videos already in `tools/video-stills/stills.json` `videos` unless sampling new ranges.

## 2. Find videos
- Run `tools/video-stills/find_cc_videos.js` (edit `QUERIES`) with `javascript_tool` on a youtube.com page in the built-in browser. Keep rows with `cc: true`.
- On each video's own page, confirm the line "Creative Commons Attribution licence (reuse allowed)" **today**. The search filter isn't proof.
- Reject: screen recordings of guide sites, compilations of other creators' footage, facecams over the action, burnt-in subtitles or big text overlays, real-world footage.

## 3. Plan and capture
- Write the plan input (see `plan-input.example.json`; `ranges` + `every` for videos already used), then `& $py -I -X utf8 make_plan.py <input> --db ccgtaN --out gta-cc-frames-N.json` in `tools/video-stills`. Copy the input to `tools/video-stills/batches/batchK-plan.json`.
- Start `receiver.py` in the background so nothing goes through Emma's Downloads: `& $py -I receiver.py --chunks <scratch>\chunks` (over ~300 frames, always chunks; one giant POST crashed the tab in batch 10). Swap the end of `capture.js` for the form POST in the receiver's header.
- Show the Browser pane (`mcp__ccd_view__show_pane` pane `preview`): ads stall while it's hidden. Open a `youtube.com/watch` page, run `capture.js`, poll `__job.state`.
- **Ads:** the script presses YouTube's own **Skip** button. If YouTube ignores it, find the button with the poll in `docs/VIDEO-STILLS.md` and press it with `computer` → `left_click` (it has been at about (712, 413)). Never mute, speed up, hide or block ads. Consent dialog → **Reject all**.
- Merge the chunks into `gta-cc-frames-N.json` (one-liner in the receiver's header), then `& $py -I -X utf8 unpack_frames.py <json> <scratch>\frames`.

## 4. Choose frames
Look at the contact sheets. Keep frames that help Emma **find or recognise** the thing: a map with the marker, the entrance or sign, the door, keypad or container, the gun or car itself, a salon menu with the style name on screen.
Leave out: story scenes, bodies, later-chapter mission text, other people's dialogue or subtitles, anything blurry or too small to read. Note every skip with its reason for the HANDOFF entry.

## 5. Register, build, audit
- Add each video to `videos` (creator, channel, title, `licence_checked` = today) and each frame to `stills` (`item`, `video`, `t`, short caption saying what it shows) in `tools/video-stills/stills.json`. Keep its formatting (indent 1, `ensure_ascii=False`).
- An item id must exist. If a find has no entry, add one to `COL` with the right chapter first; later-chapter items stay hidden by their chapter.
- From the repo root: `& $py -I -X utf8 tools\video-stills\build_stills.py --frames <scratch>\frames`. Never hand-edit the `STILLS` or `STILLS-CREDITS` blocks.
- Audit as in `docs/TAKEOVER-PLAN.md` §7: every key in a full and a thumb pack, no orphans, every key in `data/stills.js`, every item id real, every creator credited.

## 6. Check in the app
`preview_start` name `guide`, `resize_window` 420 × 900: open two or three of the changed items; the picture shows, the lightbox opens it with "Video still: <creator> (CC BY)"; no console errors; nothing from a later chapter at Emma's chapter. Reset with preset `desktop`.

## 7. Publish and hand over
- Update `docs/HANDOFF.md`: a "batch K" entry in the Log (Emma's words, what was added per item, new creators, what was skipped and why) and section 2 or 3 of HANDOFF (counts, next free names `ccgta(N+1)` / `gta-cc-frames-(N+1).json`, what's still missing).
- Then run **/go-live** (commit, push, prove the deploy ran and the site serves it). A batch isn't done until that says LIVE.
- Tell Emma in a few lines what now has a picture, and the name of any file she can delete from Downloads (Claude doesn't delete there).

# Video stills from Creative Commons YouTube videos

This is how the "Video still: <creator> (CC BY)" pictures in the app were made, so anyone (or any Claude) working on the repo can add more the same way.

The point of these pictures is to help Emma **find things she hasn't found yet**: the map spot, the building, the door, the container. Pick frames that show *where* something is, not just the reward.

## The rules (read these first)

1. **Creative Commons Attribution only.** Use a video only if its YouTube page says **"Creative Commons Attribution licence (reuse allowed)"** under the description. The search filter is not proof: check every video's own page (`find_cc_videos.js` does this).
2. **Never download a video.** Frames are grabbed from the video while it plays in the browser, one still at a time. No youtube-dl / yt-dlp, no saving the stream.
3. **Credit every creator.** Each still carries its creator in the lightbox ("Video still: DPJ (CC BY)"), and every video is listed with a link in More → Look → Credits. `build_stills.py` writes both from `stills.json`, so record every video there.
4. **Spoiler-light.** Skip frames that show story missions, mission text for later chapters, characters you meet later, or endings. If a frame shows a mission prompt for a later chapter, pick another frame. Attach stills to items that are already chapter-gated (the item's chapter decides when its pictures appear).
5. **The footage must be the creator's own gameplay.** Some CC-licensed videos are screen recordings of guide websites (PowerPyx, Push Square, Sportskeeda…). The uploader can't license those sites' images, so skip such videos entirely.
6. **CC BY first.** (8 Dec 2026, Emma: "Any source is allowed. Credit videos.") A standard-licence video may be used where no CC BY one shows the thing: set `"licence": "youtube"` on its entry in `stills.json`, so the lightbox and Credits say so instead of CC BY. The site rules in `CLAUDE.md` still apply to everything else (GTA Wiki pages are saved by Emma by hand; commercial guide sites are facts-only, paraphrased, no images; no scraping of sites that block tools).

## How it works

```
YouTube (built-in browser pane in the Claude desktop app)
  └─ capture.js: seek → draw the <video> frame on a canvas → store as a JPEG Blob in IndexedDB
       └─ extract_blobs.py on Emma's PC (Desktop Commander) reads the browser's IndexedDB blob files
          → gta-cc-frames-N.json in the repo's git-excluded scratch folder
            └─ Claude copies it to the cloud with device_stage_files
                 └─ unpack_frames.py → frames/*.jpg + contact sheets
                      └─ look at the sheets, pick frames → stills.json
                           └─ build_stills.py → op/y*.json packs + data/stills.js + credits in index.html
```

Why this shape:
- Downloads from the built-in browser stopped landing, and a localhost receiver can't be reached from it. Since batch 24 (5 Dec 2026) frames are stored as Blobs: Chromium writes each Blob as its own JPEG file under `%LOCALAPPDATA%\Claude-Data\<id>\Partitions\launch-preview-cowork-shared\IndexedDB\https_www.youtube.com_0.indexeddb.blob\<db#>\`, which a script can read directly. **Extract straight after the capture**: restarting the desktop app wipes that folder.
- YouTube ads have to finish before the main video's frames are available, and ads stall while the Browser pane is hidden. Ask Emma to keep the pane open (**Ctrl+Shift+B** in the Claude desktop app) during a capture.
- Embedded players (`/embed/`, youtube-nocookie) refuse to play in the pane (error 153), so capture on normal `youtube.com/watch` pages.
- The capture script plays a few seconds, pauses, then seeks. When YouTube shows its own **Skip ad** button, the script presses it, as a viewer would (Emma asked for this; keep it). It never mutes, speeds up, hides or blocks ads: unskippable ones play out and the script waits for them. Seeking past mid-video ad breaks triggers most ads, so long videos (over about 8 minutes) cost the most waiting: sample them more sparsely.
- YouTube sometimes ignores the script's click on Skip (it can tell the click didn't come from a real pointer). If `__job.state` sits at `waiting … ad=true` with the Skip button showing, press the button with the browser's own click tool (`computer` → `left_click` on it). This poll finds it and returns its position in the 800-px screenshot frame:
  `const b=[...document.querySelectorAll('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern')].find(x=>x.offsetParent!==null); const r=b&&b.getBoundingClientRect(); JSON.stringify({state:__job.state, n:__job.log.length, skip:r?[Math.round((r.x+r.width/2)*800/innerWidth),Math.round((r.y+r.height/2)*800/innerWidth)]:null})`
- If YouTube shows its cookie consent dialog ("Before you continue"), the video won't start. Choose **Reject all**.

## Step by step

Everything below assumes a Claude session linked to Emma's computer, with the **built-in browser** (`Claude_Browser` tools) and her **Downloads folder connected** (she adds it via **+ → Add folder** in the Claude desktop app; Claude's own request for it can be refused).

### 1. Find videos
Edit `QUERIES` in `tools/video-stills/find_cc_videos.js`, run it with the browser's javascript tool on any youtube.com page, and keep the rows with `cc: true`. Each row has the creator, channel, length and chapter timestamps from the description.

Good videos have chapter timestamps (one chapter per location). Without chapters, sample every 15–30 s.

### 2. Make the capture script
Write a plan input (see `plan-input.example.json`), then:

```
cd tools/video-stills
python3 make_plan.py my-input.json --db ccgta4 --out gta-cc-frames-4.json
```

To revisit only some chapters of a video already used, give `"ranges": "1:09-2:26 3:33-4:43", "every": 8` instead of `chapters`.

Use a **new** `--db` and `--out` name each batch. It writes `capture.js` (don't commit it).

### 3. Capture
- Open any `https://www.youtube.com/watch?v=...` page in the built-in browser (`preview_start` / `navigate`).
- Ask Emma to keep the Browser pane showing.
- Run `capture.js` with the javascript tool. It returns at once and works in the background.
- Poll progress: `JSON.stringify({state: __job.state, n: __job.log.length})`. Roughly one frame per second while the pane is visible.
- When it finishes `__job.state` is `saved`. There's no download: write the plan as `{videoId: [t, ...]}` in capture order to the scratch folder and run `python -I -X utf8 tools\video-stills\extract_blobs.py plan.json gta-cc-frames-N.json` on Emma's PC (Python 3.12 is at `%LOCALAPPDATA%\Programs\Python\Python312\python.exe`). It finds the blob folder whose JPEG count matches the plan.
- **Ads**: the script's own click on Skip is often ignored; press Skip with a real click (`computer` tool) when it shows.
- (Old routes, kept for reference: one JSON download at the end, or `receiver.py` with a form POST.)
- If the page reloads mid-run, run the same script again: frames already in IndexedDB are skipped.

### 4. Bring the frames over and look at them
```
# Claude: device_stage_files ["C:\\Users\\Emma\\Downloads\\Demma-GTA\\.scratchN\\gta-cc-frames-N.json"]  → /mnt/user-data/uploads/...
python3 -I tools/video-stills/unpack_frames.py /path/gta-cc-frames-N.json /tmp/cc/frames
```
This writes `frames/<videoId>-<ssss>.jpg` and contact sheets (`sheet-<videoId>-<n>.jpg`, 12 labelled thumbnails each) next to the frames folder. Open the sheets and pick frames that show the location. Map screens with a marker, building entrances and the exact container/door are the most useful.

### 5. Register and build
Add the video to `videos` and each chosen frame to `stills` in `tools/video-stills/stills.json`:

```json
"videos": { "CdYIk_8AEC8": { "creator": "LunarGaming", "channel": "https://www.youtube.com/@xLunarGaming",
                              "title": "GTA 6 – All 11 SECRET Revolver Locations", "licence_checked": "2026-12-03" } },
"stills": [ { "item": "g4", "video": "CdYIk_8AEC8", "t": 190, "caption": "Map: off Tanglewood Ln" } ]
```

`item` is the id of a find in the app (`COL` entries like `g4`, `v5`; secrets like `e52`). Captions are short and say what the picture shows. If there's no item yet, add one to `COL` with the right chapter first.

Then from the repo root:
```
python3 tools/video-stills/build_stills.py --frames /tmp/cc/frames
```
It only needs frame files for new stills; existing ones are reused from the packs.

On Windows, run the scripts with `python -I -X utf8 …`: without `-X utf8` Python reads `stills.json` in the local code page and mangles characters such as en dashes in titles. With `-I`, Pillow must be installed into Python itself, not with `pip install --user`. It rewrites:
- `op/y0.json, y1.json …` (full 1280 px) and `op/yt0.json …` (400 px thumbs), each under about 2.5 MB;
- `data/stills.js` (don't hand-edit it; index.html applies it on the "video stills: data/stills.js" line);
- the credits paragraph between `<!-- STILLS-CREDITS:START -->` and `<!-- STILLS-CREDITS:END -->`.

### 6. Check, then publish
- Open the app, find one of the items, tap a picture: it should open full size with "Video still: <creator> (CC BY)".
- Commit and push to `main`; GitHub Actions deploys Pages.
- GitHub Pages is the only copy kept up to date; the Claude artifact copy is no longer synced (see "Where the app lives" in `CLAUDE.md`).

### 7. Tidy up
The batch JSON stays in Emma's Downloads. Claude can't delete files there, so tell her its name so she can bin it.

## Efficiency: match menu frames by their on-screen text (9 Dec 2026)
- For shop and salon menus skip the contact sheets: `python -I -X utf8 tools/video-stills/ocr_match.py <framesdir> <out.json> --kinds salon|clothes|jewel|pierce` reads each frame with Windows' built-in OCR (`ocr.ps1`), matches names to app items, keeps the two sharpest frames per item and skips items that already have a still. Then `register_ocr.py <out.json> <videos.json> [--also video@t:itemId]`.
- `auto` (score 0.92 or more) needs only a sample check (35 of 35 right in batch 62). `low` is mostly the same name for Jason and Lucia: look at those frames. `unmatched` with a price can be an item the app doesn't list.
- Plan only the menu scroll-through stretches of long videos, at 2-3 s steps (scout with the storyboard).

## Files

| File | What it is |
|---|---|
| `tools/video-stills/stills.json` | Registry of every video and every still. The source of truth. |
| `tools/video-stills/find_cc_videos.js` | Search with the CC filter and confirm each video's licence. |
| `tools/video-stills/make_plan.py` | Chapters/length → frame times → `capture.js`. |
| `tools/video-stills/capture.template.js` | The capture script template. |
| `tools/video-stills/unpack_frames.py` | Batch JSON → JPEG frames + contact sheets. |
| `tools/video-stills/build_stills.py` | Registry + frames → packs, app wiring and credits. |

# Map icon cleaning and zoom 6 (5 Dec 2026)

One-off scripts kept for the record; paths point at /tmp/w as they were run in a cloud session.

1. `stitch.py`: stitch `mt/5` into one canvas (z5 px = game x + 9984, 10368 − game y).
2. `detect.py` (frame finder) and `tm.py` (gas, store, food, ATM templates): find the baked-in icons. Every hit was then checked by eye.
3. `inp.py`: paint the chosen icons out (Telea inpaint, then snap to the local flat colours). `write.py`: write `mt/5` and paste downsampled clean patches into `mt/4` and `mt/3`.
4. `up.py`: Real-ESRGAN `realesr-general-x4v3` (BSD-3; weights from the xinntao/Real-ESRGAN v0.2.5.0 release, loaded with `torch.load(weights_only=True)`), 4x then down to 2x, into `mt/6`.

`cleaned-icons.json`: every icon removed, with its game position and the nearest Open GTA 6 Map spot.

## Second pass (5 Dec 2026, evening)

5. `pink.py` (pink blank squares by colour), `feat.py` (frame hits scored by a dark outline ring) and `sheet.py` (contact sheets): candidates, then checked by eye. `inp2.py`: paints them out (box from the icon's own dark outline; colours snapped to the light local colours only, so building edges don't smear). `wr.py` writes the changed `mt/5` tiles, then `write.py` patches `mt/4`/`mt/3`, `up2.py` redoes only the changed `mt/6` tiles. 216 icons removed; list with game positions and nearest pin / Open GTA 6 Map spot in `cleaned-icons-2.json`.
6. **Poster alignment**: `reg3.py` measures the poster's coastline against the detailed map's in 384 px windows (chamfer search), `field.py` fits an affine plus a smoothed residual field (leave-one-out error ~2 px at zoom 4 = ~4 m), `warp.py` resamples the poster `pt/4` canvas onto the detailed map's frame. Before: 10 to 28 m off (mostly east). `pt/0`–`pt/4` were rewritten from the aligned canvas.
7. **Poster upscale**: `upp.py` runs Real-ESRGAN 4x on each aligned `pt/4` tile (with 16 px of neighbours) and writes `pt/6` (4x) and `pt/5` (downsampled). 62 tiles, about 12 minutes on 2 processes.

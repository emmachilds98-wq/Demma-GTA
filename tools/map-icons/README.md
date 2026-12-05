# Map icon cleaning and zoom 6 (5 Dec 2026)

One-off scripts kept for the record; paths point at /tmp/w as they were run in a cloud session.

1. `stitch.py`: stitch `mt/5` into one canvas (z5 px = game x + 9984, 10368 − game y).
2. `detect.py` (frame finder) and `tm.py` (gas, store, food, ATM templates): find the baked-in icons. Every hit was then checked by eye.
3. `inp.py`: paint the chosen icons out (Telea inpaint, then snap to the local flat colours). `write.py`: write `mt/5` and paste downsampled clean patches into `mt/4` and `mt/3`.
4. `up.py`: Real-ESRGAN `realesr-general-x4v3` (BSD-3; weights from the xinntao/Real-ESRGAN v0.2.5.0 release, loaded with `torch.load(weights_only=True)`), 4x then down to 2x, into `mt/6`.

`cleaned-icons.json`: every icon removed, with its game position and the nearest Open GTA 6 Map spot.

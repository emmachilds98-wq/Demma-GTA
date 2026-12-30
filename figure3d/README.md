# 3D figure trial (Lucia first, 30 Dec 2026)

Our own turning Lucia with body sliders and four fitted garments. Trial only: nothing in the app loads it. Nothing here comes from MetaForge, gtafits or the game files.

**Try it**: `cd figure3d/web`, `python -m http.server 8791`, open http://127.0.0.1:8791/ (`?auto` opens the figure straight away).

## How it works
- `build/mh.py` reads MakeHuman's base body, shape targets, rig and fitted clothes. `build/figures.py` says what each figure is made of. `build/build.py lucia` writes `web/data/`.
- The body is built at 3 weights x 3 fitness levels. For each of the 9, shorts, tee and jacket go through a small cloth simulation on that body, and the page blends between them. Definition, bust, waist and hips are simple add-ons, not simulated.
- Skin well under a garment is hidden (`cover`, `rim`), and the build prints a poke-through figure for slider mixes that were not simulated.
- `web/src.js` is the viewer (three.js); `web/figure.js` is the bundle: `esbuild src.js --bundle --minify --format=esm --outfile=figure.js`.
- `createFigure(canvas, {base, who})` returns `set(slider, 0..1)`, `wear(id, on)`, `colour(id, hex)`, `view('full'|'top'|'legs'|'face'|'feet')`, `turn(radians)`, `reset()`, `dispose()`.

## Rebuild
Folder `FIG3D_ROOT` (default: three levels up from `build/`) needs `mpfb/` (sparse clone of makehumancommunity/mpfb2: `src/mpfb/data`) and `assets/<pack>/` (unzipped packs from https://static.makehumancommunity.org/assets/assetpacks.html). Python: numpy, scipy, pillow. About 35 seconds.

## Plugging into the Studio (not done)
The app thread's hook: set `window.VI3D = {ok:true, mount(el, who, picks, cam), body(who)}`. `mount` runs on every paint, so keep one figure and move its canvas into `el`. `cam` "up" is our `top`. `picks` comes from `duPicks(who)` and needs a table from shop piece to garment shape and colour.

## Known gaps
Hood scraps at the jacket's shoulders and collar; stiff hands; painted-on underwear; hair is one solid ponytail; the face is not a likeness. Not tested on a real iPhone.

## Credits
Body, eyes, brows, lashes, hair, skin: MakeHuman (CC0). Tee: Joel Palmius (CC0). Shorts: punkduck (CC BY). Flip-flops and jacket: Elvaerwyn (CC BY). All changed to fit. three.js (MIT). CC BY names must go in the app's Credits if this ships.

# 3D figure trial (Lucia first, 30 Dec 2026)

Our own turning Lucia with body sliders and four fitted garments. Trial only: nothing in the app loads it. Nothing here comes from MetaForge, gtafits or the game files.

**Try it**: `cd figure3d/web`, `python -m http.server 8791`, open http://127.0.0.1:8791/ (`?auto` opens the figure straight away).

## How it works
- `build/mh.py` reads MakeHuman's base body, shape targets, rig and fitted clothes. `build/figures.py` says what each figure is made of. `build/build.py lucia` writes `web/data/`.
- The body is built at 3 weights x 3 fitness levels. For each of the 9, shorts, tee and jacket go through a small cloth simulation on that body, and the page blends between them. Definition, bust, waist and hips are simple add-ons, not simulated.
- The tee and zipped hoodie are our own (`build/shell.py`): grown from the body surface, cut to a pattern, draped, then given folded hems and a lofted hood. Their zip, cords, ribs and pocket are painted by place; see-through parts of the picture keep their own colour. This is the way to make the rest of the wardrobe.
- The denim shorts are made the same way (belt, buckle, stitching and pockets painted by place); the flip-flops are built round the foot in `build/flop.py`.
- The face: MakeHuman shapes give a natural base (`detail` in `figures.py`), then one small smooth warp (`build/lucia_face.npz`) moves the features to where they were measured. `build/face_fit.py` makes that file from feature positions marked by hand in six in-game pictures (front to three-quarter, both sides); run it again after changing any face shape, then `go.sh`. Fitting the MakeHuman sliders directly was tried and distorts the face. For Jason: mark his features the same way.
- The hair is our own (`build/hair.py`): 430 strips combed over the skull from a centre parting. Length, wave and how far it is combed back are settings (`gen`).
- Cloth results are kept in `simcache/`, so a face or hair change does not redo them. `QUICK=1` skips the poke-through check while trying looks.
- The viewer also pushes each layer clear of the one below it on every slider change (`layer` in `src.js`).
- Skin well under a garment is hidden (`cover`, `rim`), and the build prints a poke-through figure for slider mixes that were not simulated.
- `web/src.js` is the viewer (three.js); `web/figure.js` is the bundle: `esbuild src.js --bundle --minify --format=esm --outfile=figure.js`.
- `createFigure(canvas, {base, who})` returns `set(slider, 0..1)`, `wear(id, on)`, `colour(id, hex)`, `view('full'|'top'|'legs'|'face'|'feet')`, `turn(radians)`, `reset()`, `dispose()`.

## Rebuild
Folder `FIG3D_ROOT` (default: three levels up from `build/`) needs `mpfb/` (sparse clone of makehumancommunity/mpfb2: `src/mpfb/data`) and `assets/<pack>/` (unzipped packs from https://static.makehumancommunity.org/assets/assetpacks.html). Python: numpy, scipy, pillow. About 35 seconds.

## Plugging into the Studio (not done)
The app thread's hook: set `window.VI3D = {ok:true, mount(el, who, picks, cam), body(who)}`. `mount` runs on every paint, so keep one figure and move its canvas into `el`. `cam` "up" is our `top`. `picks` comes from `duPicks(who)` and needs a table from shop piece to garment shape and colour.

## Known gaps
Close to in-game Lucia, not an exact likeness: skin is painted, not scanned, so it lacks the game's pores and fine shading, and the hair is flatter at the front. No straight side-on game picture was available, so her profile is a guess. The hoodie closes at the chest; the game's outfit picture wears it fully open. No logos. The belt is painted on, not a separate piece. Painted-on underwear. Not tested on a real iPhone.

## Credits
Body, eyes, brows, lashes, skin: MakeHuman (CC0). Hair, tee, hoodie, shorts and flip-flops: our own. All changed to fit. three.js (MIT). CC BY names must go in the app's Credits if this ships.

## Face versions
The face here is the measured one (commit 9263998c). A second one built from Rockstar's 4K screenshots was judged worse by the user on 30 Dec 2026; it is kept in commit 5af79746 (`git show 5af79746:figure3d/build/face_paint.py`).

MetaForge's wardrobe: its terms forbid bots, scripts and automated tools without permission, so tools must not open or drive it.

## Light and materials
`createFigure(..., {look})`: 2 (default) is the salon-style light with softer skin, lid shadow on the eyes and shinier hair; 1 is the first version, unchanged. On the test page add `?look=1`. Same model and pictures in both.

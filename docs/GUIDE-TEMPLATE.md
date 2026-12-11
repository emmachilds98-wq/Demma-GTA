# Step-by-step guide template (HANDOFF §4 item 9; pilot 11 Dec 2026 on Daily Driver)

Emma (10 Dec): "better in depth guides for everything", numbered clear steps, each with a clear picture of exactly what or where, plus pins.

## How a step is written
Any step in `WALK` or `WALKM` `parts[n][3]` may be an object instead of a string or `[text, place]` pair:

```js
{t:"Drive to Watkins Auto Parts, Moses's garage, and pull inside.", at:[-6445,3277,60], where:"Watkins Auto Parts (Moses)"}
{t:"Go to the search area by the old Traders Union building.", at:"Traders Union"}
{t:"The car is a white Canis '82 Crawler.", pic:"yt-XXXX-0123", cap:"The Crawler in the yard"}
```
- `t` (required): one action, in our own words. Say what to look for (colour, shape, sign) and which button.
- `at`: `[x, y, r]` game coordinates (r = 0 exact, else rough radius in m) or a GPL place name. Gives a Map button and a picture of the spot: our own crop of the poster map with a ring (dashed ring = rough area). A GPL name shows its name on the crop; for coordinates add `where:"label"`.
- `z`: crop zoom 4 (default, ~800 m wide, shows roads and road numbers), 5 or 6 (closer; poster gets soft).
- `pic` + `cap`: a picture key (CC BY still `yt-`, wiki `gw-`, gtadb `gd-`, Rockstar) shown as "what to look for"; every picture on the card goes into one lightbox gallery with its normal credit.
- Only put `at` on steps that move you somewhere new; don't pin "drive away" steps.
- If any step in a part is an object, the part shows big numbered steps.

## Rules
- Positions: same as any pin (`docs/ACCURACY.md` §4). A landmark or GPL place = exact; otherwise give a radius.
- Pictures: CC BY stills only (`docs/VIDEO-STILLS.md`), never IGN's or other guide images; IGN is only the layout idea.
- `node tools/check_accuracy.js` checks every `at` resolves and every object step has `t`.

## Rollout order (Sonnet)
1. Chapter 2 missions and side jobs Emma still has ahead (from New Look on), then Chapter 1, then Chapters 3-5 (they keep their chapter labels).
2. Convert steps that name a place to objects with `at` (look the place up in GPL in `data/map.js`, then gtadb landmarks, then Open GTA 6 Map).
3. Add `pic` where a captioned still already shows the target (`grep` captions in `data/stills.js`); list steps that need a still in `docs/lanes/images.md` for the pictures lane.

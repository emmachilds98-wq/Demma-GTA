# Lane: Deepen item details: grills, clothes, customs

**Start here (28 Dec 2026)**: the queue is `docs/UPGRADE-PLAN.md`; sources are in `docs/SOURCES.md`.

**Owns**: `data/looks.js`, `data/shops.js` style rows (STY/MODS), Your look rows in `data/finds.js`

**Branch and PR**: `claude/project-thread-dlrjnu`, PR 58

**Plan (wave 5, 7 Dec 2026)**: For grills, clothes, hairstyles, tattoos, car customs: what it looks like, where it's sold or found, price, which character, and a photo (by request to the images lane) or a source link; add missing items. Second source per ACCURACY (Game8 + GTA 6 Fits etc.; facts only).

## Progress (newest first; one or two lines per push: what changed, checks, next step)
- 8 Dec 00:10 UTC: Clothes: each brand's sheet links to Game8's full list and GTA Town's store page (with pictures) for 23 brands (`STYL` in shops.js); souvenir shops, Callus and Podium still have none. Checks: accuracy 0, Nola sheet looked at 420 px, no console errors. Next: glasses and hats from a pick to full lists, then hairstyle/tattoo depth.
- 7 Dec 23:45 UTC: Grills: look of each set, 7 parlours with what guides saw (Inked Mermaid clash in CONFLICTS), picture links (HowToVideoGame, gta6.house). Jewellery: 17 missing pieces (75 rows), fuller colours, "See it on Game8 / GTA 6 Fits" link per row (`JEWEL[8]`, note `JEWEL[9]`; Got ids unchanged). Car builder: "Everything in the mod shop menu" (`MODMENU` in shops.js). Credits line. Checks: accuracy 0, smoke 0, 420 px looked. Next: clothes depth (per-brand signature pieces with price, who, link), glasses and hats to full lists, ask images lane for grill/jewellery stills.

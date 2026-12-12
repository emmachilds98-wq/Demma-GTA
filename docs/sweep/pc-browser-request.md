# Request from the data lane (12 Dec 2026): pages only the PC browser can read (gtaboss.gg, gta6bible.com)

Save page text (not images) into ONE file per site here: `docs/sweep/gtaboss-pages.md` and `docs/sweep/gta6bible-pages.md`, one `## <page title> (URL)` section each. If a page is long, paste the whole text; the data lane diffs it against `data/*.js` and adds only what's missing, in our own words, single-source rows marked unconfirmed. Cloud fetches of both sites fail, so this needs Emma's PC browser (visible tab, spaced requests). Facts only; don't save pictures.

Already covered, so skip: every main mission and side-job walkthrough, weapons (WUNQ is complete at 131), the 618-vehicle list and Standout cars (gta6bible vehicle TSV done), Beebom egg gaps, GameLeap and IGN weapon variants.

## Priority 1: Chapter 2 and always-useful (Emma is in Ch 2)
1. **gtaboss: Standout vehicle pages** for the 10 cars with only a region ring (`docs/STANDOUT-MISSING.md`, `data/map.js` rows with "region"). URL pattern: `gtaboss.gg/gta-6/map/standout-vehicles-<maker>-<name>` (e.g. maibatsu-partytime-caddy, maibatsu-celebration-caddy, maibatsu-glamor-caddy). Want: exact spawn spot, nearest landmark, any timing, how to get it into a garage.
2. **gtaboss: gun variant pages** (variants of guns): each unique weapon's page with its modifications, attachments and where to buy parts. Start with the Ch 1-2 ones: Mediator, Moreland 850, Duke 556, then any others with a "Modify" section.
3. **gta6bible: item variants** — clothing, tattoo and jewellery pages that list colour or style variants and "who" (Jason, Lucia or both) and price per variant. Our tattoo cards have Jason and Lucia rows sharing one id for seven designs (Rose, Snake, Spider, Scorpion, Barbed Wire, Eastern Dragon, Skull & Crossbones): pages that split their prices and body parts by character.
4. **gta6bible: collectibles** — the per-type pages that give each collectible's exact spot or area for the types we hold only as one group row (`docs/GAPS.md`: cocaine flamingos 125, collectible cards 480 in 18 sets, Ahol street art 112, meteorites, unique playlists, book swaps, meditation spots).

## Priority 2
5. **gtaboss: secrets and Easter eggs** list pages and each egg's page, especially ones marked "unconfirmed" on our side (`SECRETS` rows with u flag) so we can add a second source.
6. **gta6bible: secrets / "community finds"** pages (rumours, odd props, ghosts, cameos).
7. **gtaboss: Standout vehicle set pages** (one per set: Leonida Man, Street Racer, Blinged Up, Retro, Mudder, Race Bikes, Ultra Luxe, Girlypop, Patriot, All-Terrain, Hot Rods, Pedal Power, Fine Art, Swamp Style, Law and Order, Ripped & Shredded, Throwback): set bonus and how many cars each has, to check our tick list (281 cars).

## Priority 3 (Ch 3-5, label later chapters)
8. **gtaboss: side-job strand pages** for Ch 3-5 strangers (Andy, Papa Audacity, Randy, Yasmani, Tyrone, Pilot Pete) where our cards note "one guide".
9. **gta6bible: money pages** (best rob targets, bank jobs, fence values) to cross-check `ROBS` in `data/info.js`.

When the files land, tell the coordinator; the data lane folds them in as one batch.

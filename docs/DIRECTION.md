# Direction: the GTA VI companion

*Emma's master direction (29 Dec 2026, 23:58) and her two concept pictures (30 Dec, 00:06), turned into one plan. This file says what we are building and in what order. If another file disagrees about design, menus, features or order, this file wins. Standing rules: `docs/HANDOFF.md` §1. Content queue: `docs/UPGRADE-PLAN.md`.*

**Status, 30 Dec 2026: the new design is the normal one on the private site** (Emma, 01:18: "I like it make that the main design now and make the Jason and Lucia models better"). The public guide keeps the old look unless opened with `?vi=1`. On the private site, More → Old look goes back, and the Guide page there returns to the new one.

## 1. Vision
One private place for Emma and Dave to plan how they play GTA VI: dress Jason and Lucia, find anything in Leonida, plan cars and garages, follow the story and see what each of them has done. It should look like the game's own world: dark purple, neon pink, Vice City at dusk, big real pictures. It works properly on a phone first and uses the space on a computer. The app is called **GTA VI**.

It is an independent companion. It never claims to change the game or a save, and nothing in it is invented: every item, price and place comes from a checked source or says it is unconfirmed.

## 2. What the audit found
- **No GTA V work exists in this repo.** The old GTA V app is a separate repo (`Demma-GTA-V`), left alone. The GTA V wording in the first brief is dropped.
- **Pre-release wording is out of date.** The game came out on 19 Nov 2026 and Emma is playing it, in Chapter 3.
- **The brief assumed features that didn't exist**: Dave and Emma profiles, saved outfits, embedded videos, a Home page, accounts. Private access is a share link, not a sign-in.
- **Strong already**: 4,979 checked entries, 8,645 map pins, 1,695 clothes rows, 613 vehicles, 119 story missions with walkthroughs, search across everything, offline use, sync and backups.
- **Weak**: the desktop layout is a stretched phone, too many pages look like lists, and people can't tell which tab holds what.

## 3. Kept, adapted, retired
| Decision | What | Why |
|---|---|---|
| **Kept** | Every entry, tick, note, pin, photo and saved id; chapter rules; search; map layers; walkthroughs; missables; builders; offline; sync; backup; self-update | They work and hold Emma's progress |
| **Adapted** | Missions stops being the landing page and becomes **Continue Your Journey** on Home | Emma agreed, 30 Dec |
| **Adapted** | My stuff and Collect become **Collections**; car parts of both move to **Vehicles** | One place for "what have I got", one for cars |
| **Adapted** | Your look and Dress up become **Character Studio** | Same clothes data, picture first |
| **Adapted** | Guide splits into **World**, **Guides** and **Settings** | The old Guide tab was a drawer of everything |
| **Adapted** | Playthroughs become **profiles with their own name and photo** | They already keep separate progress |
| **Retired once the new pages are live** | The six-tab bar, the old side menu, the extra page styles and the light "classic" looks | One design to look after. Old addresses keep working |
| **Not carried over** | GTA V features, trailer and rumour content, real accounts and passwords | Wrong game, out of date, not needed for two people |

## 4. Menu and pages
- **Phone**: Home, Character, Map, Vehicles, More along the bottom. The menu button holds World, Guides, Collections, your profiles, Settings and Help.
- **Computer**: Home, Character, Map, Vehicles, World, Guides, Collections along the top, with your profiles, search and settings on the right.
- One app and one address for both.

| Screen | Today | Proposed | State |
|---|---|---|---|
| Home | Missions list | Hero picture, Continue Your Journey, six tiles, one line about what can be missed | Preview built |
| Character Studio | Your look, Dress up | Section 6 | Preview built |
| Saved outfits | One unsaved outfit each | Name, edit, copy, favourite, compare two, share by link, delete | Preview built |
| Map | Full map | Same map and pins; new frame, then the concept's filter list, place card and quick tools | Live on the private site |
| Vehicles | Four Collect tabs | Type chips, big picture, stat bars, similar cars, favourites, garage | Preview built |
| World | Spread over Guide | Who's who, secrets, codes, activities, money, police, shops, guns, properties, radio | Areas, who's who, secrets, encounters, activities, shops and codes (`js/vi-world.js`), then money, police, guns, garages and radio (`js/vi-more.js`), all normal since 30 Dec, her yes |
| Guides and videos | Outbound YouTube searches | Player, what the video covers, topics, search, written guides | Preview built |
| Collections | Collect, My stuff | A card per profile, a tile per collection with real counts | Preview built |
| Profile | Hidden in Backup | Portrait, progress, their outfits, cars, pins, wanted | Preview built |
| Missions | Landing page | Same content in the new look, reached from Home | Live on the private site (`#vi/missions`) |
| Item pages | Text first | Picture first, one main button, facts below | Done 30 Dec (`js/vi-world.js`, her yes), with Watch videos |
| Settings, help | More pages | Same options in the new look | Not started |

## Old pages still to move into the new design (30 Dec 2026)
Emma: "We need to make sure all old pages fit in our new design structure and where we need to we redesign them to match the general trend we've gone with in every way." Work down this list; keep every old address, tick and mark working; show pictures before replacing a big page. Tick a line here when it is live.

| Group | Old pages (address) | New home | State |
|---|---|---|---|
| 1. Your look | `#looks` (hair, clothes, outfit ideas, jewellery, tattoos, makeup, nails, beards, piercings, grills, My items) | Character Studio, `#vi/ideas`, `#vi/mine` | Done 30 Dec: `#looks` and its tabs open the matching part (`fromLooks` in `js/vi.js`). The old page is only in the old look. Left out: the outfit remixer |
| 2. Settings and help | `#look`, `#backup`, `#more`, `#tips`, `#how`, `#bugs` | Settings; Guides | Done 30 Dec: Settings and Save and sync are cards with their real controls moved in; Controls, How it works and Game bugs have the new header, tabs and cards |
| 3. Progress | `#chal`, `#trophies`, `#collect`, `#collect/hunt`, `#collect/mine`, `#collect/c`, `#collect/u` | Collections | Done 30 Dec: new header, one row of tabs, picture cards, progress tiles |
| 4. Vehicles | `#collect/v`, `/mycars`, `/vdb`, `/cb` (car builder), `/m` (mods) | Vehicle Garage | Done 30 Dec: To find, Mine, Car builder, Mods and paint, Tables, all from the Vehicles tabs |
| 5. Guns | `#collect/g` (special guns), `/myguns`, `/wb` (gun builder) | Guns | Done 30 Dec: Special guns, Mine, Gun builder, Tables, all from the Guns tabs |
| 6. Around the world | `#gear`, `#play`, `#cheats`, `#collect/s`, `#photos` | World | Done 30 Dec |
| 7. Warnings | `#missables`, `#avoid`, `#side/boost`, `#side/rew` | Missions | Done 30 Dec: Missables and Don'ts sit with the guides; side missions with Missions |
| 8. Pop-ups | look sheet (`#lkSheet`), map pin sheet (`#pinSheet`), search results, side menu, welcome, brief, picture viewer, near-me and route sheets | Same design as the pages | Search, welcome, where-you-are and buttons done 30 Dec; look sheet, picture viewer, pin and near-me sheets match too |

**How the old pages are framed** (30 Dec): `js/vi-pages.js` (`VP`). `P` is the one list of older pages (icon, title, line, group, tab name); a new old-style page needs a row there. The pages keep their code, ids and ticks; the look is `body.vf` in `css/vi.css`. Plain links to a page with a new version open the new one (`NEW`). The old look loads none of this.

**Satellite map** (30 Dec, Emma: optional, "default should be as is like the game"; repainted 1 Jan 2027, "improve the detail of the satellite map as you zoom"): a Satellite button on the map, off by default and kept per device. Our own drawing made from the CC BY gtadb map tiles by `tools/sat_tiles.py`, not a photo and not game files. Painted at 12.5 cm a pixel (zoom 8) by the workflow **Satellite map tiles** and halved down: zoom 0 to 6 in `ms/` (both sites), zoom 7 and 8 on the private site only (`docs/CLOUDFLARE.md`). Shapes (coast, roads, buildings, roof lines, pools) are the map's; trees, roof colours, roof units and road markings are decoration. Re-run it if `mt/` or `map-z7` changes.

**Merged compendium** (30 Dec, Emma: "merge the compendium of hairs, tattoos and clothes to our dress up page and make sure we can still mark stuff we want and have"): picks are ids in `st.dress[who].x`; marks are still `st.lk` (1 Want, 2 Got), shared with the old page.

## 5. How we compare
Read on 29 Dec 2026. Details and dates: `docs/SOURCES.md`.

| Site | Does best | We already match or beat | We take the idea |
|---|---|---|---|
| [GTA 6 Fits](https://gtafits.com) | Dress-up with total cost and shop route | Real shop pictures, map pins, both characters | Community browsing: not needed |
| [HeistAtlas](https://heistatlas.com) | Outfit builder, ordered shopping stops | Colours, saved outfits | Stops in driving order |
| [GTA6Help](https://gta6help.com) | Size: 10,777 places, 6,192 colours | Checked pins, chapter labels | A picture per colour |
| [Map Blips](https://mapblips.com) | Story graph, 17,843 points | Notes, spoiler care, offline | Spawn counts |
| [GTABase map](https://www.gtabase.com/gta-6/map) | Photo on every spot | Where to stand, routes | Photo on every pin |
| [GTA Point](https://gtapoint.com) | Side-by-side car compare | 613 vehicles against 361 | Winner marked in green |
| [Vice Egg](https://vicegg.com) | Weighted 100% tracker | Missables by chapter | One honest total |
| [MetaForge](https://metaforge.app) | Clean linked database | Depth per quest | Links between every item |
| Vice and Seek | Clothes worn by street characters | (blocks tools, so not opened) | Nothing copied |

**Players complain most about** lost progress, one set of ticks for two saves, poor zoom and paywalls. Profiles, sync and offline answer the first two.

**Gaps still open, in order**: photo on every pin; a picture for every colour; Dave's progress on Emma's phone; shopping stops in driving order; saved map filters; proper desktop map; picture-first item pages.

## 6. Character Studio
**What works in the preview**: Jason and Lucia tabs; seven parts (hats, tops, bottoms, glasses, jackets, extras, shoes); colours; search and sort; owned and wanted; running total; shopping list grouped by shop with map pins; save, name, edit, copy, favourite, compare, share. Picks use the same saved data as today's Dress up, so nothing is lost either way.

**The picture on the stage** (since 30 Dec, private site) is the real Jason or Lucia, built from in-game shop pictures, with about 1,600 real pieces cut and fitted to them. They face you and don't turn. Colours with no picture are tinted and say so. Watches, chains, masks, swimwear and pieces with no picture are listed as "Not shown on the figure". **Rebuilt 30 Dec, morning (f2)** after Emma's "Use the other sites to improve it to the level of detail and render quality they have". The first version bent each piece to a body with its arms down, which tore hems and blurred prints. Now the clothes are never bent. Jason and Lucia are built from sharp in-game shop photos and stand the way the shop pictures show clothes (arms out), so each piece is the game's own picture, sharpened to twice its size. `drawFig` hides skin, waistbands and tops the outer layer would cover. What still separates us from the best 3D builders: theirs turn round, and they use models taken from the game files, which our rules forbid. Still open: hair, masks, watches and jewellery aren't drawn (sharp salon photos exist, so hair could be next). How it's made: `tools/figure/README.md` in the private pictures repo. The public guide keeps the plain form. The other looks on the strip are real in-game example pictures and say so. These pictures are for the private site only; the public guide shows fewer.

**3D, tested for real on 29 Dec.** Both of the Wardrobe project's free bodies render, turn and zoom in the browser. But:
- they are plain mannequins, not Jason and Lucia;
- tops and jackets tore when moved to a second body, so each needs fitting per body;
- about 40 to 55 generic garment shapes would stand in for 1,695 real pieces;
- the only true models are files taken from the game, which our rules forbid. Take-Two has had thousands of GitHub repos removed over such files.

**Recommendation**: keep real pictures as the main view. Try 3D later as an extra "Turn it round" mannequin view, clearly labelled. Go or no-go test: one top and one jacket fitted cleanly to both bodies, loading in under 3 seconds on a phone, using Three.js only when that view is opened.

## 7. Clothing data
Today a row is `[name, type, price, colours, who, ...]` under its shop. Its id is the shop and name, and stays that way. Add these only when a source gives them:

| Field | Meaning |
|---|---|
| `who` | Jason, Lucia or both |
| `slot` | head, top, bottom, jacket, glasses, extras, shoes |
| `pics` | picture per colour |
| `shops` | every shop that sells it, with its map pin |
| `status` | Confirmed, One report, Not known |
| `checked` | date and source |

The game's own item numbers are left out: every list of them we found came from game files.

Outfits save as `st.fits = [{i, w, n, p, f, t}]`: id, who, name, pieces, favourite, time. It is an addition to saved progress, so older versions ignore it.

## 8. Map
Keep Leaflet, our tiles, all 49 layers and every pin. Add, in order: the new frame; a filter list on the left and a place panel on the right on a computer; a place card with photo and View Details on a phone; Set Route and Add Marker as quick tools; favourites; named filter sets (`st.mapSets`); a darker tile style near the concept. A pin is exact only under `docs/ACCURACY.md`.

## 9. Vehicles
Keep `VDB` (613), `VINFO`, `VSPEC` and `VSPOT`. The bars show what was tested: speed, acceleration, road handling, off-road, strength. The concept's "Braking" and "Traction" have no checked source, so they aren't shown. Next: compare two with the better figure marked, garages holding named cars, and a clean studio-style picture for each car.

## 10. Profiles

30 Dec 2026, Emma ("So not me and Dave"): names and photos are the player's own. No profile is built in; someone new starts as "Player 1" with a random Jason or Lucia photo. Where this section says Dave and Emma, read "each profile".
- A profile is a named playthrough with its own ticks, garage, clothes, outfits and sync code. Setting one up keeps a copy first.
- The preview switches between them on one device and shows both totals.
- **Next stage**: see each other's progress across two phones. Each adds the other's sync code once; the app reads it and never writes to it. The code stays on the device and out of links and logs.
- **Shared list**: outfits, cars and places either of them adds, on its own sync code, so neither profile can overwrite the other.
- GTA VI has no known official co-op story mode, so nothing here suggests they play in the same game.

## 11. How it is built
- Stay with plain JavaScript, data files, GitHub Pages and the private Cloudflare site with its small sync store. No framework, database server or paid service: none solves a problem we have, and each adds something to break.
- New look: `css/vi.css`, `js/vi.js`, `js/vi-videos.js`. All rules sit under `body.vi`, so the live look can't change by accident.
- Every page keeps its address. Old links always open something.
- Private pictures stay in the private repo. No secret goes in the page or in either repo.
- Speed limit: the first screen ready in about 1.5 seconds on a slow phone after the first visit.

## 12. Video
433 videos from the 500 already checked as Creative Commons for our stills, sorted by topic and linked to the entries they show. They play in YouTube's own player only after a tap, so nothing loads from YouTube before that. Titles that give away the story are left out, and later chapters are labelled. Rebuild the list with `tools/video-stills/build_videos.py`. Playback still needs checking on a real phone: the cloud can't open YouTube.

## 13. How sure we are
One mark everywhere: **Confirmed** (seen on screen or two separate sources), **One report**, **Not known**. No guess is shown as fact. This replaces the many wordings used today (V18 in the queue).

## 14. Who does what
At most two working threads, no subagents, pictures only when Emma's PC is on (her usage rules).

| Role in the brief | Done by | Owns |
|---|---|---|
| Lead, design, front end | Redesign thread (Opus) | `css/vi.css`, `js/vi*.js`, this file |
| Usability, speed, testing | App thread (Opus) | `js/*.js`, `app.css`, `index.html`, `sw.js`, `tools/` |
| Clothing, vehicles, world, map facts | Data thread (Sonnet) | `data/*.js`, `docs/lanes/` |
| Pictures and video | Pictures thread on Emma's PC (Sonnet) | Private pictures repo, `tools/video-stills/` |
| Plan, approvals | Coordinator with Emma | Order of work |

## 15. Order of work
Each stage ends with phone and computer pictures for Emma, then goes live only after her yes.

1. **Preview for approval**: frame, Home, Studio, Vehicles, Collections, profiles, Guides. *Up beside the live app; waiting for what Emma thinks of it.*
2. **Switch on the frame**: new top bar, bottom bar, menu, Home, Studio, Vehicles, Collections and Guides on the private site. *Done, 30 Dec.*
3. **Studio live**, with shopping stops in driving order. *Done, 30 Dec: real Jason and Lucia, tattoos by kind, stops nearest first.*
4. **Vehicles and Collections live**; My stuff and Collect addresses point to them.
5. **Map**: desktop panels, phone place card, saved filters, favourites, darker tiles.
6. **Item pages, missions and World** in the new look, picture first. Takes in V2, V18, V19, V20 and V9 of the queue.
7. **Two phones**: see each other's progress, shared list.
8. **Photos**: every pin, every colour, clean car pictures (Emma's PC).
9. **3D trial**, only if the go or no-go test passes.
10. **Tidy up**: remove the old tab bar and styles, after two weeks with no problems.

## Dropped on purpose (keep this list current)
Before a redesign goes live, every function of the old page is checked in the new one (rule in `docs/CHECKS.md` "No lost functions"). What isn't carried over is listed here, with why, for Emma to confirm.
| Old function | Where it was | Why it isn't in the new design | Emma's call |
|---|---|---|---|
| Outfit remixer ("Mix a new one") | Your look → Outfit ideas | The Studio's "Surprise me" does the same from single pieces | Asked 30 Dec |
| Full clothes card on tap | Your look clothes cards | Not dropped: back since 30 Dec as the i button on every Studio piece | n/a |

## 16. Testing, release and going back
- Before each stage: `check_accuracy.js`, `smoke.js` and `regress.js`, plus the new pages at 320, 360, 390, 430, 768, 1024, 1440 and 1920 px: no errors, no sideways scroll, nothing smaller than a fingertip, saved progress identical before and after.
- Release: branch, draft pull request, Emma's yes, merge, deploy check.
- **Going back**: until stage 10 the old look stays in the code. Turning the new one off is a one-line change, and the previous version can be redeployed from its commit. Progress is safe because saved data is only added to. The app also keeps its own dated copies.

## 17. Where the brief and the standing rules differ
These are Emma's to settle. The preview follows the "for now" column.

| Brief | Standing rule | For now |
|---|---|---|
| Real 3D characters and item numbers | Never use files taken from the game | Real pictures; no item numbers |
| A team of specialist agents | At most two threads, no subagents, low usage | Two threads |
| Rich pictures everywhere | The public guide only takes openly licensed pictures | Full pictures on the private site only |
| Study every listed site | Sites that block tools stay blocked | Vice and Seek not opened |
| Photos on every place now | "Stop photos and PC use until all other done" (29 Dec, 21:50) | Stage 8 |

## Taken from the second review (30 Dec 2026)
Emma chose "All five, in that order" from another team's review: (1) Home with photo tiles, what's left in the chapter, recently viewed and favourites; (2) Compare on the Vehicles page; (3) outfit price and Save always in view on a phone; (4) sunset pages and brighter pictures on Vehicles, picture rows in Collections; (5) an outfit's shops as one numbered trip on the map (`VN.trip`). Recently viewed is kept per profile on the device (`leonida-recent`), not in the save. Not taken: the "Demma GTA" name, built-in Dave and Emma, a turning 3D character. Later: lists shared between profiles.

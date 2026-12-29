# Sources: what each is good for and how to reach it

*One list, kept current. Written 28 Dec 2026. Permission rules live in `CLAUDE.md` "Where content may come from" and win over this file; which source wins a clash is in `docs/ACCURACY.md`. What has already been read is in `docs/SWEEP-SEEN.md`: grep it before reading anything.*

**Reach** from a cloud session: **raw** = `curl` or `git clone` from GitHub works; **K** = the Keenable search and fetch tools (the proxy blocks `curl` for most hosts; 10 URLs a call; never work around a block a site itself puts up); **FC** = Firecrawl; **PC** = only in the browser on Emma's PC.

**Reading with Keenable:** ask it to *quote* the section you need. Asked to summarise, it invented "fail conditions" on 28 Dec that the pages didn't state (24 lines had to be corrected).

## Bulk data (start here)
| Source | Good for | Reach | Independent? |
|---|---|---|---|
| Open GTA 6 Map (github fbritoferreira/gta6, `public/data/locations.json`, CC BY 4.0) | 10,000+ positions, random-event text, shops, standout cars. Game x = x*32-16384, y = 16384-y*32 | raw | Yes, the main map. Copied by many (below) |
| gtadb.org (CC BY 4.0) | Landmarks, base map tiles | PC or FC (cloud blocked) | Yes |
| GTA VI Field Guide (gtafieldguide.com) | Second map for exact pins; discovery pages with cited outlets | K for pages; map dots PC | Yes as a map (its spots come from GTABase) |
| GTA 6 Wiki (gta6wiki.wiki) | Missions, mechanics, characters, collectibles | FC | Yes |
| MapGenie | Second position only | PC | Yes |
| GTA6Help / GTAVIMap dataset (CC BY 4.0) | Positions only (partly from game files; Emma keeps them) | raw | No: never the second map |
| GTA6SafeCode (github mossepoch/gta6-safe-codes, CC BY 4.0) | Safe and door codes | raw | Yes for codes, not for pins |
| Leonida Bay open data (CC BY 4.0) | Vehicle register prices | K | No: built on GTABase |
| GTA6MapDB missions (github gta6-dataset/gta6-missions-data, CC BY 4.0) | Short mission steps as a check | raw | Partly |

## Missions and walkthroughs
| Source | Good for | Reach |
|---|---|---|
| Lootmapped (`/gta-6/walkthrough/<slug>`) | Common mistakes, what earns the Professional bonus, rewards, missables | K |
| Output Lag (`/guides/gta-6-<slug>-mission/`) | Every objective in order, fixes for stalls | K |
| gtasixguide (`/missions/<slug>`), VGC, Stealthy Gaming, Atlas, sixstash | Second reads of a mission | K |
| PowerPyx, Game8, GTABase, finalboss.io, gtaboss.gg, gamertagmythras | Rewards, choices, missables | K or FC |
| YouTube walkthrough transcripts | On-screen detail; credit the channel | FC |

## Secrets, encounters, finds
**Start here for any encounter, side quest or secret (Emma, 29 Dec 2026: "I want this level of detail even for the smaller quests"):**
| Source | Good for | Reach | Independent? |
|---|---|---|---|
| GTA Playbook (gtaplaybook.com, 495 "answers" pages) | The deepest per-encounter pages: how it starts, what to bring, every choice and its payout, what happens after, tips. Also secrets, safe codes, house robberies, fences | Cloud curl is blocked. Bulk: `firecrawl_batch_create` with 5 scrape ops on `https://gtaplaybook.com/wp-json/wp/v2/answers?per_page=100&page=N&_fields=slug,title,content,modified` (N = 1–5), formats rawHtml, export jsonl (inline false), then curl the export's downloadUrl within 15 min. Some rows have broken quotes: split on `{"modified":"` and regex out slug, title, content | Yes. Its pictures are Rockstar footage and YouTube frames: never reuse them |
| GTA Rocks (gtarocks.com/en/random-events, 65 pages) | Short checked encounter pages with a status per entry ("Confirmed", "Verified in game", "Unverified (community find)"), triggers, rewards, look-alikes not to mix up | K: scrape the list with formats links, then batch the pages as markdown; cut each at "All Random Events at a glance" (the rest is a cookie banner) | Yes; best second source next to GTA Playbook |

Eggflag (secrets with dated sources; best second source), gtascoop (encounter index naming an outlet per row), Dexerto NPC wiki, GameSpot, Beebom, gta6guides.cc. All K. **These are one source, not many** (same text as Open GTA 6 Map / GTABase): gtaforever, gtabest, GTA Town map, tildrix, jeffed, gta6crew, districtvi, gta6guideshub, wikigtavi.

### Collectibles, spot by spot (29 Dec 2026)
| Source | Good for | Reach | Independent? |
|---|---|---|---|
| Long Road to 100 (longroadto100.com/guides/) | **One line per spot: where it is and exactly what to look for**, for every 100% set (cards, flamingos, WAiNK, underwater, stunts, hoops, treasure, meditation, robberies, reading, styles) plus doubloons, meteorites, unique weapons and cars. Read in full so far: WAiNK, cards (18 set pages), flamingos, underwater, treasure, meditation, meteorites (27) and doubloons (99; says no more than our own depth and spot text) | K, one page per set (`max_chars` 60000) | Text yes; positions come from GTAVIMap, so never a second map |
| GTA BOOM collectible routes (gtaboom.com) | What to scan and where to stand, plus a map and a screenshot per stop | K for text; pictures PC only, private site only | Yes |
| Open Leonida (openleonida.com/map/) | Short look of each spot, tag places by shop name | K | Yes |

## Vehicles, guns, shops, looks
- Vehicles: Rock Paper Shotgun class guides, GTA Master, HTH Gaming, MetaForge (stats, speeds, gun ballistics), Dexerto wiki (plain sale prices), GTABase (sale prices run 10% higher, the GTA+ figure), leonidapayouts.com and gtamapped.com (tables that mix the two), tracker.gg.
- Guns: MetaForge, GamerGuides and Wikily (attachment names and prices).
- Looks and clothes: GTA 6 Fits (who can wear it, prices; FC), Game8 accessories list, GTA Town (price and store; K), GTA Bites, viced.gg (menu shots).

## Pictures
Rockstar official media; CC BY YouTube stills (`docs/VIDEO-STILLS.md`, PC). Private site only: any site's pictures, as `docs/PRIVATE-SOURCES.md` and `docs/lanes/images.md` say (GTA BOOM guide pages work from the PC with plain curl).

## Copies: never count as a second source
progressbar.gg, vimapper.com, gtasix.fr, discoverleonida, gta6spot.ru, gta6-hidden-map, gta6maps.io and gta6mapper datasets, GTA Atlas, gtamapped against GTABase/Dexerto figures.

## Possible later
- Vice City Reload (vicecityreload.com/en/, read 29 Dec 2026): a digest that rewrites PowerPyx, Game Rant, GTA6Land and GTA6Ops and lists them at the foot of each page. Good for finding those pages; never a second source next to them. Only 10 easter eggs.
Gamersky's player-marked map (about 4,500 own points; no download or licence, so not copied), mappulse.gg (standout cars), Vice Legend.

## Not allowed
Game-file dumps (LeonidaPedia, kerosene.gg, hash/text dumps). MeowDB, Fandom, ViMap, gta.wiki (block tools: don't work around). gta6database (no copying). igrandtheftauto and State of Leonida (link only). wantlas uses State of Leonida's map: reference only.

- **Leonida360** (leonida360.com, added 28 Dec 2026): vehicle sale prices; rows marked "Played - read its card" are first-hand in-game readings, so they beat list copies. Keenable reads it. Facts only.
- **Randy's Wish List and trackers** (29 Dec 2026): raiddex and gamesteed (read the in-game car cards: tracker and price), PowerPyx, IGN, gtaculture, gtaside, Heist Lounge, Polygon, GameSpot. Facts only, own words, no images. Text-only places (Vespucci Island driveways for Furia, Tempesta and Baller Casanova) were left off the map.

**Added 29 Dec 2026 (facts only, own words, no images; credited):** Rare Thief (rarethief.com, plays quests through and compares endings), GTA 6 Bugs (gta6bugs.com, lists its sources per fact), GTA 6 Guides (gta6guides.cc, random events with rewards), Heist Atlas (heistatlas.com, one line per standout; its map spots are GTABase's), IGN wiki standout sets (register and sell prices read off the car card), Rock Paper Shotgun vehicle lists.

## Finds and encounter lists (added 29 Dec 2026)
- **leonidavice.app** (Vice Sync): the best rolling source of new finds. Read the daily round-ups at `/blog/gta-6-new-glitches-and-easter-eggs-<d>-december-2026`; item pages (`/gta-6/<slug>`) only repeat the one-line summary and place, so don't open them one by one. Ignore exploits.
- **gta6-japan.com/en/discoveries/<slug>**: full steps for single secrets (English pages).
- **MetaForge** encounter guide (114) and **Vice Missions** (70): spots, hours and pay for encounters. **HelperGTA6** (449) is built on Open GTA 6 Map: never a second source.
- **Leonidatake**: special cars. All read through Keenable, text only.

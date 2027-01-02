# Sources: what each is good for and how to reach it

*One list, kept current. Written 28 Dec 2026. Permission rules live in `CLAUDE.md` "Where content may come from" and win over this file; which source wins a clash is in `docs/ACCURACY.md`. What has already been read is in `docs/SWEEP-SEEN.md`: grep it before reading anything.*

**Reach** from a cloud session: **raw** = `curl` or `git clone` from GitHub works; **K** = the Keenable search and fetch tools (the proxy blocks `curl` for most hosts; 10 URLs a call; never work around a block a site itself puts up); **FC** = Firecrawl; **PC** = only in the browser on Emma's PC.

**Reading with Keenable:** ask it to *quote* the section you need. Asked to summarise, it invented "fail conditions" on 28 Dec that the pages didn't state (24 lines had to be corrected).

## Bulk data (start here)
| Source | Good for | Reach | Independent? |
|---|---|---|---|
| Open GTA 6 Map (github fbritoferreira/gta6, `public/data/locations.json`, CC BY 4.0) | 10,000+ positions, random-event text, shops, standout cars. Game x = x*32-16384, y = 16384-y*32 | raw | Yes, the main map. Copied by many (below) |
| gtadb.org (CC BY 4.0) | Landmarks (`map.gtadb.org/data/6/landmarks.json`: 7,604 named places with street, area, county), base map tiles | PC or FC (cloud blocked) | Yes |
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
| LootMapped (lootmapped.com/gta-6/collectibles/…) | Collection hunts card by card: where to stand, what to shoot, why a find won't count (used 2 Jan 2027 for the 1010 murals). Its map is Open GTA 6 Map + gtadb, so never a second map | FC markdown | Facts only |
| GTA Playbook interactive map (gtaplaybook.com/wp-content/uploads/gtap-kaart/leonida-*.js, linked from /gta6/map/interactive) | 3,500 pins as `window.gtapKaartData.soorten[type] = [[id, px, py, …, name, …, "yt:<video>@<sec>"]]`: all 480 cards, 125 flamingos, 112 Ahol pieces, watches, magazines. Fit to game coords (2 Jan 2027, 371 shared cards): x = 2.665·px − 10767, y = −2.663·py + 10780 (median 5 m on cards; the old 14-garage fit was poor). Says its pins are placed from the in-game map; cards, flamingos and Ahol pins carry the video, so those count as a second map (within 50 m). Pins with no video (ATMs, chargers, bridges and others) may share our fan maps' origin: names and areas only. Video moments for photos (private site) | FC rawHtml, parse as TEXT, never run | Facts only |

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

## New sites found 29 Dec 2026 (app-lane review; Emma: "expand source list to all the new gta 6 sites popping up")
Facts only, own words, no images on the public guide (any site's pictures may go on the private site). None read in depth yet: check each against a source we trust before using it, and log it in `docs/SWEEP-SEEN.md`.
| Source | Looks good for | Bulk route | First impression |
|---|---|---|---|
| **GTA 6 Missables** (gta6missables.com) | 3,788 missables, trophies and secrets by chapter, each with its point of no return | `/api/canonical.json`, `/llms-full.txt` | **Read in full 29 Dec.** Adds up about 100 other guides and video transcripts, so names are often misheard and it is never a second source. We already held nearly all of it. Use it only to spot topics |
| **ExploreGTA6** (exploregta6.com) | Map of about 8,300 points, region guides, patch notes | `/rss.xml` | Check whether its points are its own or Open GTA 6 Map's before treating it as a second map |
| **GTA Bay** (gtabay.com/en) | All 130 weapon variants and the 11 you can lose; WAiNK scans by county; robbery routes with codes | `/rss/en.xml` | **Variants checked 29 Dec**: we hold all of them (131 rows) and all 11 losable guns. Good short pages on new player finds: read the RSS titles at each refresh. curl is refused, Firecrawl works |
| **GTA6 Briefing** (gta6briefing.com) | Sourced facts, cheats, events, patch notes | `/llms.txt`, `/feed.xml` | **Every page title and summary compared 29 Dec**: no topic we lack. Cites its sources: good for confirming one-source facts |
| **Leonida Interactive** (leonidainteractive.com) | Wiki of about 1,900 pages, "where to find" a tank, plane or helicopter | `/rss.xml` | Check depth before use |
| **GTA 6 Explained** (gta6explained.com) | How-to answers: keeping a car and the 18-car limit, BuckMe account limit, replaying missions | none seen | Answer pages for the how-to list (UPGRADE-PLAN R1) |
| **Leonida Verse** (leonidaverse.com/en) | Cheats, trophies, easter-egg list, map | none seen | Mostly news; easter-egg list worth one read |
| **The Based Otaku** (thebasedotaku.com) | Single guides: Rita's house, pet cemetery and black cat, 17 tattoo and 15 style magazines, silenced weapons, Peewee billboards | `/feed/` | Good second source for magazines and secrets |
| **Boostbase** (boostbasegg.com/gta-6/guides) | Safehouses by chapter | none seen | One read for garages and safehouses |
| everget.net, gta6sec.com, gta6direct.com, tipsandtricksfor.com, boostingmarket.com, wukeer.com, duuro.net | Single encounter and secret pages | search by quest name | Read only when a quest has one source |
| lostgamer.io, shackmaps.com, gtagta.com | Interactive maps | none | Likely copies of Open GTA 6 Map: never a second map until shown otherwise |
| Safehouse (Android app, com.dreadpyke.safehouse) | Companion app: look at it for layout and feature ideas only | none | Design reference |

### Seen in the whole-field review, 29 Dec 2026 (ideas, not facts, unless noted; read only if a job needs it)
- **Maps:** leonidaleads.com (clue hunts), g6map.com, vicecitytracker.com, gtasixmap.com, gta6map.vip, gtavi.top, map.gtadb.org, leonidastate3d.com and gta6-madara.com (3D). MapGenie's real address: mapgenie.io/grand-theft-auto-6/maps/leonida.
- **Clothes (V12, 29 Dec):** gtafits.com is the one to use: the item sitemap gives every name and colour, item pages say how to get it (read through Firecrawl). gtaboom.com/gta-6-wardrobe lists 346 pieces, metaforge.app wardrobe only player outfits, gtaoutfit.com is one app page with nothing to read in bulk. **viceandseek.com blocks our tools in robots.txt: don't fetch it.** Every outfit site counts each colour as an item, so compare by name.
- **Trackers and planners:** hundotracker.com, leonidafieldbook.net, novagamingstudio.net, iloveleonida.com, timesaver.gg/tools/gta-6, gta6.mgn.gg, suber.ca, alcasthq.com, leonidacompanion.net, mygta.gg.
- **Guides:** gta6heists.com, gta-companion.com, vice.guide, vice-city.app, gta6.gg, teamrespawn.net, sixintelhq.com, leonidainsider.com, gta6intel.com, keengamer, overgear, astroboost.gg, space4games.com, gameaccess.info, viceclub.net.
- **Real places and brands:** pinthescene.com, miamigtatours.com, grandtheft.gg, gta6locations.com.
- **iPhone apps (store pages only):** Vice Navigator, OGM, Grand Leonida, GTA 6 Companion, GTACity, Leonida 100%, Life, Neon Compass.
- Blocked: ign.com maps, tracker.gg (human check; leave it).

## Source refresh (a standing task; Emma, 29 Dec 2026: "when we're refreshing the pack we look for more sources like this and use the existing list to scan for updates")
Run it **every time the guide's content is refreshed** (a patch, a "refresh everything" ask, or a new data batch that covers a whole area). It is part of the refresh, not a timed job: don't schedule it.
1. **Scan known sites for what's new.** Work down the table below, oldest "last scanned" first. Use each site's bulk route (RSS, `llms.txt`, an API or a list page) and read only pages dated after its last scan. Log what you read in `docs/SWEEP-SEEN.md`, then update the site's row here (date and anything you learned about it).
2. **Look for new sites like GTA Playbook.** Search the names of two or three small quests, secrets or cars (broad "GTA 6 guide" searches miss the good sites), plus "GTA 6 interactive map", "GTA 6 missables" and "GTA 6 database". Grep this file and `docs/SWEEP-SEEN.md` for each host first. Add any new site to the table above with what it's good for.
3. **Check what players are finding in videos** (Emma, 29 Dec 2026: "have we got a way to ensure we have that info or can we know it is in the sites we pull from"). About 10 minutes and 30 Firecrawl credits:
   - **gta6map.city** logs finds from YouTube, TikTok, X and Twitch as written records (603 reports, 566 with a clip; its robots.txt welcomes Claude). Cloud curl is blocked: scrape `https://gta6map.city/llms-full.txt` with Firecrawl (about 1 MB, so export it), then `python3 -I tools/video_finds.py index <file> --since <last scan date> --below 0.45`. A low score means "look", not "missing": check each one with `python3 -I tools/video_finds.py has "word|word"` before writing anything. Often a find is in the guide under another name.
   - **Search the video sites**: one Firecrawl batch of about 25 searches ("GTA 6 secret", "hidden car", "easter egg", "missable", "free clothes", "code") on YouTube, Shorts, TikTok and Instagram reels, export jsonl, then `tools/video_finds.py videos <export>`. Titles and descriptions name nearly every find, so transcripts are rarely needed. Instagram shows only what search engines have indexed: best effort.
   - A find goes in once a second source agrees, or with its one-source flag. Skip money and duplication exploits.
4. **Copies don't count.** A site that repeats Open GTA 6 Map, GTABase or another site's text goes under "Copies" above, never as a second source.

| Site | Bulk route | Last scanned |
|---|---|---|
| GTA Playbook | firecrawl map of `/gta6/answers/` | 29 Dec 2026 |
| GTA Rocks | `/en/random-events` list | 29 Dec 2026 |
| gta6map.city | `/llms-full.txt` with `--since` (step 3); newest at `/secrets/new/` | 29 Dec 2026 |
| Long Road to 100 | `/guides/` | 29 Dec 2026 |
| leonidavice.app | daily round-up posts | 29 Dec 2026 |
| Open GTA 6 Map | `public/data/locations.json` (diff by id) | 28 Dec 2026 |
| GTA6SafeCode | `data/safes.json` | 28 Dec 2026 |
| Lootmapped | walkthrough pages | 29 Dec 2026 |
| Eggflag, gtascoop, GTA BOOM, Leonida360, MetaForge | list pages | 28 to 29 Dec 2026 |
| Every site in "New sites found 29 Dec 2026" | as listed | not yet (found 29 Dec) |

**Walkthrough videos** (30 Dec 2026): GTA Series Videos (one video per mission, card sets, playlists by chapter), Perfect Score (whole chapters with a time for every mission), NRMgamingHD (about 100 encounters, one each), THE GAMER EYES (strange encounters), PowerPyx and HarryNinetyFour (side quests). YouTube blocks cloud sessions: read a video or playlist page through the Keenable web reader (channel, chapters, transcript). Links go in `VIDS2`. They also work as on-screen evidence that an encounter exists.

- **gta6map.io** `/location/random-event` (30 Dec 2026): 216 encounters with player reports of what varied and what it paid. Read as text through Keenable (`max_chars` 90000). Separate from Open GTA 6 Map, so it counts as a second source for what happens (not for exact pins).
- **leonidapedia.wiki**: do not use. It publishes scripts and trigger names taken from the game files.

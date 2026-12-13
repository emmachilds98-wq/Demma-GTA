# Map category gaps and PC request (13 Dec 2026, Emma: "do we have all the types of things on the map that the other sites have")

Compared our 45 map layers plus 1,778 named places (GPL: hotels, landmarks, shops, transport, services) against the GTA 6 Bible map's category list (read from the cloud, counts as at 12 Dec) and the earlier GTABase, MapGenie and Open GTA 6 Map notes. Private site, so any site is fine.

## Already covered (layer or place type)
Collectible cards, hidden packages, flamingos, doubloons, street art, WAiNK sculptures and curiosities, meteorites, SCOOP containers, Kenton's treasures, meditation spots, luxury watches, underwater finds, magazines and books, murals, unique weapons and free weapon pickups, safes and codes, Towable ATMs, payday loans and banks, races and drone races, stunts (parachute, BASE and knife-flight parts), under the bridge, arcade, basketball, pool, shooting ranges, hunting, fishing, car meets, EV chargers, street food, bars, cafes and stores, transport (bus, rail, helipad, marina), mod shops, Pay 'n' Sprays, gun, clothes, hair and tattoo shops, standout vehicles, random event spots, gang operations (own pins).

## Possible gaps (no filter of their own; names are the Bible map's)
1. Gyms (9), golf courses (3), mini golf (2): a few exist as named places, no activity layer.
2. Car washes (6), electronics stores (19), vehicle rentals (7), restricted areas (9), safehouses (5).
3. Vehicle spawns (191) and vehicle requests (17, Randy's Wish List areas).
4. Wyman's cars (15), unique outfits (70; we have 59 clothing pickups), style magazines (46), messages in a bottle (6), book swaps (7), unique playlists (7).
5. All ATMs (234; we show Towable ATMs, 121) and gas stations (66), pawn shops (22), jewellery stores (20), liquor stores (14), convenience stores (71), ink parlours (11): many are named places already, but there are no filters for them.
6. Characters (6: Kenton, Shirley, Donnie, Cal, Jason & Lucia, Brian).

## Request for the PC (needs the map's point data with coordinates)
1. GTA 6 Bible map (gta6bible.com/map): with the Network tab or pxPut, save the JSON the map loads for the categories in lists 1 to 4 and 6 (name, x, y or lat/lng, category). Save as `docs/sweep/map-bible-points.json`.
2. MeowDB map and GTABase interactive map (PC only): same categories, if their data can be saved by Emma pressing Save. GTABase scrambles coordinates, so use names only and take positions from the Bible or MapGenie.
3. MapGenie: read the Gyms, Golf, Car washes, Vehicle rentals, Unique outfits and Style magazines layers (names and map coordinates).
Then the cloud lane fits them with the MapGenie-to-game fit (median 6 m), adds each as a layer (dashed unless two sources agree) and the app thread adds the filters.

## PC result (13 Dec 2026)
Saved 1,099 points (name, category, area, the map's own lat/lng) for lists 1 to 6 to the **private** pics repo, `data/map-bible-points.json` (not this public repo: it is a copy of another site's data, so it should only feed the private site). Source: the GTA 6 Bible map. Not copied: MapGenie layers (second-source use only, no bulk copy), MeowDB (blocks tools), GTABase (scrambled coordinates). One source only, so draw them dashed.

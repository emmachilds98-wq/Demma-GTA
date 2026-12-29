# Photos to get on Emma's PC

*Made by `node tools/pc_photos.js <pics repo>` on 2026-12-29. Run it again after adding pictures: anything done drops off. Don't edit by hand.*

**312 photos in the named lists below**, then the big map sets at the end. Emma asked for this list on 29 Dec 2026 ("Make a list for all photos needed via pc for when I'm next there"). Emma never takes screenshots: Claude fetches these when the PC is on and the Claude desktop app is open.

| List | Photos |
|-|-|
| 1. WAiNK scans | 76 |
| 2. Secrets | 58 |
| 3. Encounters | 38 |
| 4. Finds | 21 |
| 5. Outfits, worn | 34 |
| 6. Clothes | 33 |
| 7. Shops | 20 |
| 8. Cars and guns | 32 |
| 9. Map sets (one photo per spot) | 3220 |

## How to work through it

1. Pull both repos on the PC. Do the lists in order: 1 is what Emma asked for, and inside each list Chapters 1 to 3 come first.
2. Save each picture into the private repo and add a `pics.json` row with `items: ["<id>"]`, a caption that says what to look for, and the page it came from. The picture then shows first on that card or pin.
3. Pictures from guide sites and ordinary YouTube videos go on the **private site only**. The public guide takes Rockstar's own pictures and CC BY video stills only (`docs/VIDEO-STILLS.md`).
4. Never use leaked footage: skip any frame with a cartoon mascot, "cyberleek", QR codes or developer text on it.
5. Check a site's robots.txt and terms before the first fetch. Sites that block tools stay blocked (`docs/SOURCES.md`).
6. Every 50 or so: `python3 tools/private_pics.py build <pics repo>`, check, push, deploy, then run this script again.

## 1. WAiNK scans (76)

Source: GTA BOOM shows a screenshot for each of the 108 stops, on four pages that start `gtaboom.com/gta-6-waink-locations-`: `mariana-county-fde6` (1 to 26), `vice-dale-county-dfd4` (27 to 64), `kelly-leonard-counties-fd76` (65 to 87), `lummox-county-f434` (88 to 108). Match by name. A few extra ones (QR codes, posters, the painted cat) aren't in those 108, so take a video frame. **Large Lure is stop 41.** Afterwards replace the weak pictures: Pelican Valley tower, sand vehicles, Wonder Whale, Fleeca Field.

|  | Id | Scan | What it looks like and where |
|-|-|-|-|
| ☐ | `ly:ws:1574,-320` | Large Lure | A giant red and yellow fishing float standing at an angle above the lawn, in the small park at the southern tip of Ocean Beach, about 30 m north of the stuntman (Papa… |
| ☐ | `ly:wn:-5274,8138` | Wreck of the Meerwunder | A huge cargo ship broken apart on the north beach of the large eastern Featherstone island, with containers and a fallen crane in the shallows. You need a boat or… |
| ☐ | `ly:wn:-5411,7888` | C0-B8 Fairing | A big curved piece of white metal with a number on it, at the end of a long scorched trench in the grass, near the west shore of the large eastern Featherstone island.… |
| ☐ | `ly:wn:-4224,7814` | C0-B8 Engine | A burnt white metal tube marked C0-B8, half buried in the steep dirt slope just west of MacAlister Gold Mine. Climb up from the grass below it. |
| ☐ | `ly:wn:-5930,7658` | C0-B8 Debris | Burnt metal in a black crater in the middle of a small island off the Featherstone shore, well north-west of Grayson. You need a boat or helicopter. Stand on the edge… |
| ☐ | `ly:wn:-1296,6928` | Intriguing Substance | A streak of green slime by a sewer outlet on the east side of Lake Tallaloko, just north of Millport. Go down the concrete steps to the bottom: it's on the wall, left… |
| ☐ | `ly:wn:-5613,6624` | Pet Cemetery | A small mossy clearing with tiny stone-ringed graves, flower pots and a round concrete slab at the back, in the trees above the hairpin bend, east of the Grayson Pay… |
| ☐ | `ly:wn:-5443,6589` | Fairy Lane | Tiny fairy doors and painted birdhouses fixed to the trees along a woodland path between two arches, close to the Pet Cemetery. Find the tree with the yellow-roofed… |
| ☐ | `ly:wn:-4995,5965` | Lovers Lookout | A wishing well and an arch of branches with a heart at the top, with strings of little flags in the trees, right on the cliff edge west of Manifest Reservoir. Stand on… |
| ☐ | `ly:wn:-4512,3830` | Dino Golf | The tall roadside "Dino Golf" sign with a dinosaur on top and red "Open" letters, next to the green building at the SR-32 junction. Stand on the gravel by the road. |
| ☐ | `ly:wn:-4528,2691` | Selkie Hole | A dark sinkhole in the rocks right below a wooden viewing deck, behind the small car park at Emerald Springs. You don't need to go in: stand at the edge of the deck and… |
| ☐ | `ly:wn:-1104,2634` | Belville Topiary | A long hedge clipped into a snake looping in and out of the ground, in the back garden of a white house on Harmony Drive, with a gravel path and bright flower beds.… |
| ☐ | `ly:wn:-4112,1878` | Camp Moonflower | A weathered wooden camp sign at the edge of the woods, at the gravel turn-off on Emerald Springs Drive. The sign is the scan, not the camp. |
| ☐ | `ly:wn:-9120,1795` | Hovercraft Crash | A burnt-out hovercraft up on the sand behind tall grass, near the north end of the southern Sandbars island (south-west of the Crude Islands). You need a boat or… |
| ☐ | `ly:wn:-6646,45` | Halloween House | A bungalow covered in Halloween decorations: a giant glowing skeleton, pumpkins, gravestones and a green car in the drive. On Fortuna Street, south-east of Brewtiful… |
| ☐ | `ly:wn:1869,-1354` | Big Entrance | A round concrete courtyard with high curved walls in the middle of Dalton Island. "Big Entrance" is written on a dark metal panel set into the wall on the shaded side:… |
| ☐ | `ly:wn:192,-1642` | Mermaid Display | A mermaid in a lit green tank, indoors, at the Oceanarium loading docks (north-east corner of Catalan Key). Go in by the open side door next to the white water tanks,… |
| ☐ | `ly:wn:-4902,-2883` | Unidentified Animal Pen (UAP) | A pen shaped like a red and green flying saucer with lights round the edge, in the messy fenced yard behind the light blue house on Kingston Road, past the green hutch… |
| ☐ | `ly:wn:-4816,-4246` | NoFlusher Homestead | Patchwork wooden cabins on stilts joined by a boardwalk, on the Y-shaped island in Wetman Bay, with a wind turbine mast behind. You need a boat. Stand in the grass by… |
| ☐ | `ly:wn:-4544,-4608` | Wetman Bay Carcass | A pale skeleton lying in a heap of brown seaweed right at the waterline, on the south shore of the wide sandbar in Wetman Bay. You need a boat. Look down at the ribs. |
| ☐ | `ly:wn:-4128,-4848` | Dead Sharks | Several dead sharks on the west shore of the long thin sandbar, with the sand and shallows stained red. You need a boat. Stand a few steps back. |
| ☐ | `ly:wn:-3392,-5187` | Vibrant Pond | An oddly coloured pond off Longneck Trail, just past the bridge. The scan is the brown eight-sided warning sign on a post at the water's edge, not the pond. |
| ☐ | `ly:wn:-3866,-5526` | Desert Island Piano | A grand piano on the sand in a gap in the mangroves, on a tiny island well west of the Shoeless Keys. You need a boat or helicopter. |
| ☐ | `ly:wn:-6618,-5805` | Goose Key Carcass | A large skeleton under the mangroves at the water's edge, on the shore above Mile Zero Air Station. It blends in with the roots, so look low down for the bones. |
| ☐ | `ly:wn:-2774,-6147` | Christmas House | A pink and white striped house on stilts covered in Christmas lights, with Santa, snowmen and candy canes in the yard and a green boat in the drive. West end of Sunset… |
| ☐ | `ly:wn:-5894,-6173` | Beach Party Site | A ramshackle wooden party platform with an orange drinks advert on its side, small boats pulled up on the sand and a beach ball, by the dock in the north-east of the… |
| ☐ | `ly:wn:-5965,-6246` | Fingerpost | A tall bare trunk with wooden direction signs nailed to it, in a gap in the mangroves on the large middle Permit Key, south-west of the dock. You need a boat. Push in… |
| ☐ | `ly:wn:-2918,-6304` | Plunge Masters Deep Sea Chalet | A dive shop on the shore road in Key Lento. The scan is the mural of dolphins and a diver on its turquoise wooden end wall: stand in the yard with the picnic tables. |
| ☐ | `ly:wn:-4470,-7440` | Abismo Key Carcass | A small pale skeleton lying among clumps of brown seaweed on the beach on the south side of Abismo Key. Easy to miss, so look down as you walk. |
| ☐ | `ly:wn:-4074,7392` | Lawton Co. Paper Mill | Broken red-brick walls and pillars between the trees by the river, at the end of the winding track north of the West Kalaga 24/7 garage. Stand on the dirt path facing… |
| ☐ | `ly:wn:-2480,7053` | Tallaloko Amphitheater | An old stone amphitheatre in the woods, with rows of broken wooden benches facing a small bell tower. Stand by the benches and scan the tower with the bell. |
| ☐ | `ly:wn:-4102,6426` | Kalaga Lookout | A metal walkway propped on breeze blocks, high in the rocks south-east of the Stone Hills fire tower. The scan is below you: stand at the end and aim down at the big… |
| ☐ | `ly:wn:-4256,6346` | Grayson Cairns | Little towers of balanced stones on a bare rock hilltop, just south of Kalaga Lookout. Aim at the group in the middle. |
| ☐ | `ly:wn:-5046,3386` | Howe Dairy Farm's Big Udder | The middle of the tall silos at the dairy farm beside CR 62, painted white with black cow spots and with a pink udder on top. Aim up at it. |
| ☐ | `ly:wn:-7517,3242` | Wild Hog Point Radar Base | A big pale dome on top of a rusty steel tower, on the hill north-west of the old airstrip. Stand underneath and aim up. |
| ☐ | `ly:wn:-6531,3235` | Gellhorn Fun Fair | The rusty Ferris wheel at the abandoned fair on the Port Gellhorn waterfront, a short walk north of the Oyster Point garage. Stand in the tall grass and aim at the hub… |
| ☐ | `ly:wn:-3910,2966` | Tucker's Citrus Farms Water Tower | A water tower painted like a giant orange on a green base with "Tuckers" down the side, on the west side of the citrus farm. Aim up at the orange from the ground. |
| ☐ | `ly:wn:-4182,2630` | Sky Ride | A tall purple-pink and white drop tower with a ring of seats round the top, in the abandoned park by the water at Emerald Springs. The scan is near the top, so step… |
| ☐ | `ly:wn:-355,-77` | IAA's Friends of Freedom | A pale stone obelisk on a red brick circle with a low curved memorial wall behind it, at the north end of the Downtown waterfront park. Try the obelisk first; if it… |
| ☐ | `ly:wn:-7981,-499` | Belpoint Lighthouse | A red metal-framed lighthouse at the southern end of Belpoint, near a campfire and some damaged buildings. You need a boat or helicopter. Stand by the fire and aim up… |
| ☐ | `ly:wn:-256,-1917` | Courtland Park Stadium | The green tennis stadium in the middle of Catalan Key. Stand across the road on the south-east side and aim at the "Courtland Park" sign, just above the purple awning. |
| ☐ | `ly:wn:-6547,-2400` | Bobcat Key Experimental Home | A row of round concrete domes standing in the sea just off the sandy southern end of Bobcat Key. You need a boat. Scan them from the sand. |
| ☐ | `ly:wn:-8086,-6806` | Riquezas Keys Radome | A huge white ball on top of a lattice tower next to a small brick hut, at the southern end of the biggest island. You need a boat or helicopter. Stand by the hut and… |
| ☐ | `ly:wn:-5338,3501` | "Help me, help you, help me" | On the table next to the entrance |
| ☐ | `ly:wn:-2519,-4601` | QR Code | Scan the QR code to start a mission. |
| ☐ | `ly:wn:-2357,-5520` | Dolores the Snake | After Chapter 1, under the stairs: Dolores the snake with her eggs. |
| ☐ | `ly:wn:-2021,3911` | QR Code (The Thirsty Wolf) | A QR code in the bathroom to scan with Waink. A message arrives after a moment, which may lead to more. |
| ☐ | `ly:wn:1493,74` | Pout Magazine | Scan the magazine at the top of the building in the balcony lounge to unlock a new makeup style of Lucia |
| ☐ | `ly:wn:-4085,-3023` | QR Code: Truth Seeker | Scan the barcode hanging up in the building. |
| ☐ | `ly:wn:-5711,6787` | Zombie Deer Tattoo (WAiNK) | In the abandoned real estate office (with a ledger you can read): a zombie deer tattoo to scan on the ground. |
| ☐ | `ly:wn:-6319,4084` | #NoFlushers Poster (church) | On the church bulletin board outside: a WAiNK code to scan. the No Flushers text you. |
| ☐ | `ly:wn:-4754,5467` | Frank's Waffies | WAiNK curiosity |
| ☐ | `ly:wn:-1194,7163` | Painted Cat | A cat painted in the colours of the United States. |
| ☐ | `ly:wn:-6557,3198` | Ferris Wheel | The rusty wheel at the abandoned fair near Moses' workshop. It's the same scan as Gellhorn Fun Fair, so it only counts once. |
| ☐ | `ly:wn:-1869,-5342` | Cartoon Labrador | A Labrador doodled on with a marker pen, roaming around the house. Scan it with WAiNK. |
| ☐ | `ly:wn:-3814,-2660` | #NoFlushers | Scan it to get a small odd quest line. |
| ☐ | `ly:wn:-777,481` | The Vault Poster | Scan “THE VAULT” poster with WAiNK at the entrance of the club. |
| ☐ | `ly:ws:-2653,7542` | Junkyard T-Rex | A full-size T-Rex welded from scrap, standing over a crushed yellow car in a junkyard. Off Sassafrass Road, north-east of the Boiled Peanuts Stand. Scan it from across… |
| ☐ | `ly:ws:-4845,7062` | Chariot to Valhalla | A line of rusty motorbikes welded together as if they're pulling a cart, a bikers' memorial. At the back of the roadside clearing on Rockledge Road, north-east of… |
| ☐ | `ly:ws:-944,6851` | Mother Rushwood | A tall dark carved woman on a plinth in a bed of red flowers, at the Tallaloko Lake Road junction by the freight yard. Scan her from the road. |
| ☐ | `ly:ws:-4838,4352` | Thrillbilly Mascot | A giant figure made of tyres, sitting on hay bales behind a row of half-buried white tyres, by the west entrance to the Thrillbilly track. Scan it from the roadside. |
| ☐ | `ly:ws:-5926,3590` | Monument of Leonida | A stone pillar on a stepped round base with a flag on top, in a clearing on the wooded cliff edge. Scan it from the path. |
| ☐ | `ly:ws:1293,2749` | Neptune Rises | A huge stone Neptune heaving himself out of the ground. He's underneath the Flamingo Parkway bridge, not on top of it: stand on the brick road on Dominoe Street, at the… |
| ☐ | `ly:ws:-106,2022` | Gimme All Your Oil | A giant pink-red pistol balanced on its barrel in a plaza painted with bright stripes, next to the highway on the south side of the Decor District. Scan it from the… |
| ☐ | `ly:ws:1990,1562` | Princess Robot Bubblegum Statue | Three gold-bronze sculptures outside the Y Hotel, by the car park on the south side: one is an anime girl's head with huge eyes. Guides differ on which one takes the… |
| ☐ | `ly:ws:-253,1462` | Catalan Blvd Garden | A tall blue hand with a bird perched on one fingertip, in a brick waterfront plaza lined with palms, east of Lombank in Bayside. Scan it from the plaza. |
| ☐ | `ly:ws:1840,1446` | Vice Museum of Art Sculpture | A stack of four giant smiley faces on the lawn outside the Vice Museum of Art, just south of the canal. Scan it from the pavement. |
| ☐ | `ly:ws:-4141,1162` | Buckskin Swamp Totem | A tall carved wooden totem pole in a small clearing among the reeds and trees, north of the Kowaachobee Cafe & Bar. Follow the dirt path up to it. |
| ☐ | `ly:ws:803,931` | Blanco Memorial | A tall white stone column with statues of soldiers round the base, in the middle of Salton Memorial Island (north of Starfish Island). You need a boat or helicopter.… |
| ☐ | `ly:ws:-90,688` | Flam Gummies | Giant gummy bears standing in the bay, just off the covered boardwalk behind the Future Leonida Art Museum at Panos Plaza. Scan them from the railing. |
| ☐ | `ly:ws:-6634,394` | The Grand Turkey of Capri | A big bronze turkey in a top hat with its tail fanned out, on a low stone plinth in Capri's waterfront park, south-west of the train station. Walk up the path and scan… |
| ☐ | `ly:ws:-374,-387` | Leonida Snow | Two long metal beams crossed in an X on top of a grassy slope, at the south end of the waterfront park where Catalan Boulevard meets Mariner's Highway. Scan them from… |
| ☐ | `ly:ws:-749,-870` | Pixel Fountain | A frozen splash built from blue and turquoise cubes on a round base, on the island between the roads where Catalan Boulevard meets South Vice Avenue. Scan it from the… |
| ☐ | `ly:ws:-1158,-1920` | Colossus | A huge bronze figure made of angular boulders (from some sides it just looks like a pile of copper rocks), in the middle of the Marina Vista Circle roundabout, beside… |
| ☐ | `ly:ws:-1459,-4691` | Triangler Sculpture | A leaping marlin with a long pointed bill, standing in the water on the west shore of Corsair Key. Park at the picnic area with the blue-roofed shelter and scan it from… |
| ☐ | `ly:ws:-2701,-4723` | Grassrivers Visitor Center Statue | A bronze manatee with a bird on its back, on a stepped base in a round planted bed outside the visitor centre on Old Fort Road, just west of Grassrivers Cafe & Deli.… |

## 2. Secrets (58)

Try in this order: GTA BOOM (search the name), GTABase, gta6bible.com, then a video frame. For video, search YouTube for `GTA 6` plus the name in the list. Eggflag links the video behind most of them. The pictures thread already looked at the guide sites on 29 Dec and found nothing, so go straight to video for the older ones.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `e37` | The pilot, the yacht and the paraglider | Grassrivers wetlands, then open sea west of Bobcat Key | Ch 1 |
| ☐ | `e40` | The NPC who knows | Yellow house garage in northern Bellville, near Andy's vape delivery | Ch 1 |
| ☐ | `e43` | Mill Station Radar Base drug | Mill Station Radar Base, Grassrivers, across the bridge north of Watson Bay | Ch 1 |
| ☐ | `e61` | The flamingo spill | Featherstone Island, Lummox County: a wrecked freighter on the beach | Ch 1 |
| ☐ | `e64` | An actual Easter egg | The very tall red-and-white radio mast in Bluegrass, south Vice-Dale County, north of Hamlet. | Ch 1 |
| ☐ | `e68` | The man who stares back | A house deck near Donnie's caravan, south Key Lento | Ch 1 |
| ☐ | `e70` | Robot dolls at Vice Noveltease | The pink-lit Vice Noveltease warehouse, Decor District, Vice City | Ch 1 |
| ☐ | `e73` | Film and TV nods: the Keys and Capri (one source: may not exist) | Around Capri and Hamlet | Ch 1 |
| ☐ | `e75` | Flag aviators in a sea hut | Leonida Bay, about 450 m north-east of Permit Keys: a small hut standing in the water by the sandbars | Ch 1 |
| ☐ | `e84` | The python and the phone | The swamp just south of the Pelican River near Gullet Marsh, Mariana County: a small muddy bank away from any road (an airboat is easiest) | Ch 1 |
| ☐ | `e85` | Mount Hailes Country Club safe | Mount Hailes Country Club, Waning Sands, Leonard County | Ch 1 |
| ☐ | `e103` | Lollipop Girl mermaid | The side of Donnie's camper, Key Lento | Ch 1 |
| ☐ | `e106` | "The monster is real" banner (one source: may not exist) | A pier in Watson Bay | Ch 1 |
| ☐ | `e107` | Body tied to a plank (one source: may not exist) | Open water off Key Lento | Ch 1 |
| ☐ | `e115` | "I knew you would do this" note (one source: may not exist) | Back room of the hippie shop, Key Lento | Ch 1 |
| ☐ | `e118` | Mandy's suspicious house | Mandy's light-blue bungalow on Peach Palm Drive, north Key Lento (the house from Pipework) | Ch 1 |
| ☐ | `e120` | Mount Chiliad gossip outside the bar | Outside the bar where Jason goes to find Brian, early in Chapter 1 | Ch 1 |
| ☐ | `e121` | Deep Roots memorial wall | Deep Roots Memorial Sanctuary, just north of Hamlet (the cemetery with Wilson's grave) | Ch 1 |
| ☐ | `e122` | The Race and Chase 7 post | Snapmatic on your phone, from very early on | Ch 1 |
| ☐ | `e127` | badlife999 (Juice WRLD lookalike) (one source: may not exist) | An NPC social account tagged badlife999 | Ch 1 |
| ☐ | `e130` | Toy cars from older GTAs (one source: may not exist) | Scattered in the world | Ch 1 |
| ☐ | `e131` | Vespucci Island garage keyboard (one source: may not exist) | A garage on Vespucci Island | Ch 1 |
| ☐ | `e132` | Terminator 2 gunman (one source: may not exist) | Hospital escape in Discharge Time, the last Chapter 1 mission | Ch 1 |
| ☐ | `e133` | Cornfield voice (one source: may not exist) | A cornfield north of Belville, at night | Ch 1 |
| ☐ | `e134` | Fossilised footprints (one source: may not exist) | A rock near the water far from the city (no exact spot given) | Ch 1 |
| ☐ | `e135` | VICE CITY sign (one source: may not exist) | West Vice-Dale, between Three Toe Lake and Vice City airport | Ch 1 |
| ☐ | `e136` | Electric Fang arcade cabinet | Electric Fang Tattoo, Coral Avenue, Stockyard, Vice City (same building as the Hub Gallery). Ultimate Edition only | Ch 1 |
| ☐ | `e137` | Bluegrass weapons warehouse | Hangar with a big blue sliding door by the construction site under the railway bridge, Bluegrass (south of Vice City airport, north of Hamlet and… | Ch 1 |
| ☐ | `e139` | Stranger Things cave | A cave below the rocks by Manifest Canyon, Kelly County | Ch 1 |
| ☐ | `e140` | Back to the Future car (FLX PWRD Blista) | Outside the garage of the northernmost beachfront mansion on Flamingo Parkway, Waning Sands, Leonard County (just north of Vinewood Beach) | Ch 1 |
| ☐ | `e142` | Saw trap on Hyde Island | Hyde Island, north Lummox County (sail over from the docks due south on the Moreau River). It can also start in Vice City if you help a woman load a… | Ch 1 |
| ☐ | `e143` | CJ's house (Grove Street tribute) | Bush Court, a rounded dead end in western Hamlet, east of Boone Speedway with the prison to the north | Ch 1 |
| ☐ | `e144` | Gold boat in the Forbes Marine shed | Inside the Forbes Marine private boat warehouse, Waning Sands, Leonard County | Ch 1 |
| ☐ | `e145` | Rainbow watch (Crowex Octane Kaleidoscope) | The last island of Casanova Island, north-east Vice City: the fifth house along from the main road | Ch 1 |
| ☐ | `e148` | CONSUME neon signs | Panos Plaza, Vice City (neon signs around the plaza), at night | Ch 1 |
| ☐ | `e149` | The Vault stair messages (one source: may not exist) | The Vault nightclub, Downtown Vice City | Ch 1 |
| ☐ | `e150` | Batman figurines hatch (one source: may not exist) | An underwater hatch off the western-most island off the coast of Borrachero Sound, north of the Gulf of Leonida | Ch 1 |
| ☐ | `e151` | Three mystery payphones (one source: may not exist) | Three payphones spread around Leonida (spots not yet listed by the guides) | Ch 1 |
| ☐ | `e39` | La Llorona | The road just north of Bret's Killtelligence Provisions, Lummox County | Ch 2 |
| ☐ | `e56` | Pineapple bus stop | Cicada Avenue near Bluegrass, north of Hamlet | Ch 2 |
| ☐ | `e81` | Belpoint wreck safe and meteorite | Belpoint, the small island west of Capri in Capri Sound | Ch 2 |
| ☐ | `e82` | Abandoned laundromat wall safe | An abandoned laundry in north-west Belville, a little south of the Biker Hideout (The Thirsty Wolf) | Ch 2 |
| ☐ | `e83` | Joel's guitar in the mushroom house (one source: may not exist) | The mushroom-shaped buildings near the East Lummox County bridge where the ghost girl appears at midnight | Ch 2 |
| ☐ | `e86` | Gang Panther (secret animal for Bret) | South-east side of the Frampton Islands, far north-east of Lummox County | Ch 2 |
| ☐ | `e93` | Belpoint massacre and Max Manhours | Belpoint, the narrow island west of Capri (best at night, follow the party lights) | Ch 2 |
| ☐ | `e95` | We Came Together | Game Horde video game shop, Port Gellhorn | Ch 2 |
| ☐ | `e101` | Jurassic Park tour car | On the grass outside a single-storey house in Millport, North Leonard County | Ch 2 |
| ☐ | `e105` | Arugula, Shirley's dog (one source: may not exist) | Shirley's house, Key Lento | Ch 2 |
| ☐ | `e108` | Rottweiler house (one source: may not exist) | A house near the Ambrosia Rodeo | Ch 2 |
| ☐ | `e109` | Mannequin Town (one source: may not exist) | Crashed railway cars near Redhill train station, Lummox County | Ch 2 |
| ☐ | `e110` | Peewees letters puzzle (one source: may not exist) | Peewees, Belville | Ch 2 |
| ☐ | `e111` | Kalaga dam controls (one source: may not exist) | The dam north of Redshaw's Gas Station, Lummox County | Ch 2 |
| ☐ | `e113` | Trailer-roof mini golf (one source: may not exist) | A trailer in Port Gellhorn | Ch 2 |
| ☐ | `e114` | Photo of Ulfsstaðr (one source: may not exist) | An empty abandoned house in Kelly County, about a mile south-east of the Ulfsstaðr watchtower | Ch 2 |
| ☐ | `e147` | Love tree (Old Goliath) | The giant banyan tree called Old Goliath, Ambrosia, Kelly County | Ch 2 |
| ☐ | `e146` | President Russo pool flashback | The memorial plaque by the Lampedusa Hotel pool, Washington Beach, Vice Beach | Ch 3 |
| ☐ | `e152` | Niko Bellic's car (one source: may not exist) | A garage at a house in Belville, close to Andy's new place from Chapter 3 | Ch 3 |
| ☐ | `e138` | Niko Bellic cameo | Two cutscenes near the end of the story, in the Giorgio shipping job | Ch 5 |

## 3. Encounters (38)

Try in this order: GTA BOOM (search the name), GTABase, gta6bible.com, then a video frame. For video, search YouTube for `GTA 6` plus the name in the list. Two long videos cover many at once: `2xg0XW2vEl0` (every random encounter) and `nry5ziEJA-Y` (Vice City).

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `r22` | Contraband in the boot | Almost any Key Lento road around noon, later in the story | Ch 1 |
| ☐ | `r59` | Home film studio (one source: may not exist) | A suburban house east of Jason's house, Key Lento | Ch 1 |
| ☐ | `r60` | Stilt house after a shootout (one source: may not exist) | Stilt houses out at sea, north-east of Corsair Key | Ch 1 |
| ☐ | `r61` | Dropped brick and an airboat chase | A house on stilts out in the swamp | Ch 1 |
| ☐ | `r73` | Night drug deal on Abismo Key (one source: may not exist) | West side of Abismo Key, after dark: cars and an airboat round a stash lit by flares | Ch 1 |
| ☐ | `r83` | Jason and Lucia lookalikes | Roadside near Hamlet; Dexerto also pins one in Port Gellhorn | Ch 1 |
| ☐ | `r108` | Naked photoshoot by the pier (one source: may not exist) | By a pier in Key Lento | Ch 1 |
| ☐ | `r139` | Strange noises (the parrot) (one source: may not exist) | Three Sheets Liquor, Key Lento | Ch 1 |
| ☐ | `r150` | Your older self (one source: may not exist) | Eager Beaver Express petrol station, Port Gellhorn | Ch 1 |
| ☐ | `r5` | Car stunt bet | Two people outside a store in Port Gellhorn | Ch 2 |
| ☐ | `r6` | Egg toss | A stranded driver near Port Gellhorn | Ch 2 |
| ☐ | `r23` | Three junkies | Room 115 of the Big Day Motel off US-35 at the north end of Ambrosia, next to Jackson's Tire Co. and south of the raceway | Ch 2 |
| ☐ | `r102` | Car wash shakedown (one source: may not exist) | The car wash in Port Gellhorn | Ch 2 |
| ☐ | `r137` | Iguana shooting contest | Woods by road works east of Port Gellhorn, and near Emerald Springs | Ch 2 |
| ☐ | `r146` | The self-driving Coil Raiden (one source: may not exist) | Belville, Leonard County | Ch 2 |
| ☐ | `r147` | Python in a car boot (one source: may not exist) | Belville, Leonard County | Ch 2 |
| ☐ | `r151` | Cashier with an asthma attack (one source: may not exist) | A shop in Port Gellhorn, while you rob it | Ch 2 |
| ☐ | `r24` | No Paws Clause (fox costume) | Miramar Drive, Crosstown, Vice City, about 9 p.m. to 4 a.m. (look for a police helicopter spotlight; also seen in Bayside) | Ch 3 |
| ☐ | `r27` | Bayside Lombank robbery | Bayside, Vice City | Ch 3 |
| ☐ | `r30` | Scared Shit storage unit | Big House Storage, Crosstown, Vice City, after Caught Slipping | Ch 3 |
| ☐ | `r48` | Deal under the overpass | A dark lot under an elevated road, a minute from Yasmani's shop, at night | Ch 3 |
| ☐ | `r49` | Cop tied to a chair (one source: may not exist) | Vice City: crooked officers beating a bound colleague | Ch 3 |
| ☐ | `r52` | Gunman in the passenger seat | Vice City, from Chapter 3: sit alone in a parked car. Most reliable in the car park behind Yasmani's shop, Little Cuba | Ch 3 |
| ☐ | `r66` | Rival robbers get there first | Convenience, liquor and jewellery stores, banks, and armoured cash trucks in Vice City | Ch 3 |
| ☐ | `r78` | WizzyJ!z needs a ride | The sea off Peacock Bay Marina: a streamer by his capsized jet ski, shouting for help | Ch 3 |
| ☐ | `r125` | Car theft lesson (one source: may not exist) | A parking garage in Ocean Beach, Vice Beach | Ch 3 |
| ☐ | `r131` | Street ambush | Tequesta, Vice City (one map puts it outside a store in Rockridge) | Ch 3 |
| ☐ | `r134` | The man in the sewer | Storm drains in Ocean Beach, La Perle and Vice Beach (one is near the Üder Milken ice-cream shop off Koko Blvd) | Ch 3 |
| ☐ | `r138` | Beach grappler | Vice City promenade | Ch 3 |
| ☐ | `r140` | Car thieves at Status Auto Imports (one source: may not exist) | Status Auto Imports showroom, Bayside, Vice City | Ch 3 |
| ☐ | `r141` | Woman at the ATM who wants $500 (one source: may not exist) | The ATM by the visitors centre in Little Cuba, Vice City; another guide also sees her at ATMs in Ocean Beach and Port Gellhorn | Ch 3 |
| ☐ | `r142` | The Senators rob Rococo Rich (one source: may not exist) | Rococo Rich jewellers, Ocean Beach, Vice City; their van waits in an alley off Thompson Ct | Ch 3 |
| ☐ | `r143` | Car bomb at the gun shop (one source: may not exist) | Outside the gun shops in Little Cuba and Tequesta, Vice City | Ch 3 |
| ☐ | `r144` | Man asleep in your car | Your own parked car in Vice City, often outside a gym in Ocean Beach, Bayside or Stockyard | Ch 3 |
| ☐ | `r145` | The man who is being tracked (one source: may not exist) | In front of the Suburban store, Downtown Vice City, at night | Ch 3 |
| ☐ | `r148` | The girl at the gym (one source: may not exist) | Vice City gyms, as Jason without Lucia: Venus Fitness (Ocean Beach), Dynamix Fitness (Bayside) or Zenith (Downtown) | Ch 3 |
| ☐ | `r149` | Stressed Sahara courier | Beside her broken-down Sahara truck on a freeway; no fixed spot | Ch 3 |
| ☐ | `r68` | Mistaken for the valet (one source: may not exist) | Front entrance of the Y hotel, Vice City, about halfway through Chapter 4 | Ch 4 |

## 4. Finds (21)

Try in this order: GTA BOOM (search the name), GTABase, gta6bible.com, then a video frame. For video, search YouTube for `GTA 6` plus the name in the list.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `m3` | Glitter paint | Respray, then press D-pad up or down on a colour for glitter versions. Fine glitter and glitter flip at Stockyard Speedshop. | Ch 1 |
| ☐ | `m12` | Make a car tougher | Reinforced bumpers and bull bars aren't just looks: they raise Strength, so the car takes less damage when hit and hits harder when ramming. Watch… | Ch 1 |
| ☐ | `m13` | Tow hitch | Most cars that aren't sports or super cars can be given a tow hitch at a mod shop, for boat trailers and towing. You can't take a trailer into a Pay… | Ch 1 |
| ☐ | `c23` | Knife flights: Vice City (40) | Fly a plane between two towers with the wings vertical, then level out. Each counts as a stunt. After the first, the map lists them under… | Ch 1 |
| ☐ | `c24` | Tomás' photo | Home Sweet Home: after the fight in Jason's burning house, take the framed photo of Lucia's son from the small shelf just left of the front door… | Ch 1 |
| ☐ | `g39` | Hamlet warehouse full of loot | A long red warehouse east of Hamlet, under the map's South Vice label. Everyone inside is already dead: a stash bag, a Type 9 SMG, cocaine in the… | Ch 1 |
| ☐ | `s9` | Lucia's yacht sunglasses | Day Release: while Lucia looks for Mattia on the yacht, walk along the middle deck and talk to the couple by the railing at the stairs down. They… | Ch 1 |
| ☐ | `s10` | Donnie's aviators | Don Gone: on the shelf by the bathroom and bedroom doorway in Donnie's trailer, Key Lento. Pick them up before you leave, then claim them at your… | Ch 1 |
| ☐ | `p15` | Scuttlebutt Drive Garage (reward, size not stated) | Key Lento, behind the kayak business on Sunbelt. Reward for finishing all of Cal's fishing dares as Jason (the last is a cobia over 21 lb 1 oz:… | Ch 1 |
| ☐ | `c36` | Ahol street art (112) | Ahol's Geographies of Trash: 112 pieces of junk with painted eyes, in 11 sets: containers 15, cones 13, pallets 13, buckets 11, mattresses 10,… | Ch 1 |
| ☐ | `v53` | Ganado retro build (Ultimate) | Free retro version of Jason's '70 Ganado at Coastal Auto Care, Key Lento (Map Index, Vehicles, Mod Shops). Ask for it when you service the car with… | Ch 1 |
| ☐ | `g6` | Shotgun on the motel bed | In your room during Checking Out. Take it before leaving the room. | Ch 2 |
| ☐ | `g42` | Ambrosia motel pistol and safe 4242 | An open motel room by the car park at the top of Ambrosia: a pistol on the side, weed and cash. The man in the bathroom keeps repeating the safe… | Ch 2 |
| ☐ | `v36` | Emerus on a car transporter | On the bend by the Gellhorn sign near Gellhorn Raceway, on the back of a parked truck. Unhook it and drive off. It has a tracker, so keep moving if… | Ch 2 |
| ☐ | `s19` | Extra Sara's Salon styles (Ultimate) | A second set of hair and beard styles for both Jason and Lucia joins Sara's Unisex Salon in Hamlet from Chapter 2. The salon itself shows on the map… | Ch 2 |
| ☐ | `g24` | Photo/Shoot weapon variants | Reward from Photo/Shoot. | Ch 4 |
| ☐ | `v20` | Company Cars picks | Choose your favourites at the dealership. | Ch 4 |
| ☐ | `g54` | DWNPLY's K17 | Headliners: once you've dealt with DWNPLY in the break room, choose to stay in the club. Head for the stage, go left through the door to the right… | Ch 4 |
| ☐ | `g59` | Pete's KZ-59 | The Last Mile: Passing the Torch (Pilot Pete, Jason, Chapter 4): in the back room behind the red door of Pete's hangar at Sundown Private Airfield,… | Ch 4 |
| ☐ | `s13` | Nola outfit from Watch It | Watch It: Dre'Quan offers two free looks, Nola Relaxed Attire and Nola Refined Attire. Jason keeps the one you pick and Dre'Quan wears the other.… | Ch 4 |
| ☐ | `g53` | Raul's 1922 | Raul's office upstairs in the heist planning garage, Stockyard (Vice City): on the table next to his sunglasses. Guides disagree on when it's there… | Ch 5 |

## 5. Outfits, worn (34)

These outfit cards still show a drawing. Each needs one clear front-on photo of the piece being worn. Source: a try-on video for that shop (the Dan Allen Gaming swimsuit videos worked), or Viced's shop menu shots. Id for the photo: the clothing item's own id. Rebuild the outfit picture afterwards (`tools/outfit-photos` in the pics repo).

|  | Outfit | Who | Name | Piece to photograph |
|-|-|-|-|-|
| ☐ | `of-beach-j3` | Jason | Cold One | Leonida Cocktail T-Shirt (Light Blue), top |
| ☐ | `of-beach-l1` | Lucia | Golden Hour | Ribbon Tie Bikini Top (Leopard Print), top |
| ☐ | `of-biker-l1` | Lucia | Bad Luck Rider | Leonida Bad Luck Riders Jacket (Black), top |
| ☐ | `of-biker-l2` | Lucia | Redline | Cropped Racer Jacket (Black), top |
| ☐ | `of-cosy-l4` | Lucia | Blanket Fort | Baddie Zipped Hoodie (Midnight Blue), top |
| ☐ | `of-country-j3` | Jason | Feed Store | Worn Twin Pocket Shirt (Brown & Gray Plaid), top |
| ☐ | `of-country-l4` | Lucia | Orchard Road | Worn Casual Shirt (Pale Blue & Gray Plaid), top |
| ☐ | `of-fancy-j2` | Jason | Harbour Money | Single Breasted Blazer (Cream & Brown Pinstripe), top |
| ☐ | `of-fancy-l1` | Lucia | Red Carpet | All of it: Single Breasted Blazer (Red); Balcony Bra (Red Lace); Wide Leg Dress Pants (Red) |
| ☐ | `of-fancy-l6` | Lucia | Lilac Hour | All of it: Paneled Bustier (Lilac); Single Breasted Blazer (Lilac); Pressed Crease Chino Shorts (Lilac) |
| ☐ | `of-goth-j3` | Jason | Velvet Coffin | Cuban Shirt (Black Lace), top |
| ☐ | `of-goth-l2` | Lucia | Black Orchid | All of it: Cross Front Halter Bra Top (Black Satin); High Split Maxi Skirt (Black Satin); Ankle Strap Stilettos (Black Leather Studded) |
| ☐ | `of-goth-l5` | Lucia | Wax Seal | All of it: Boned Corset (Black Pinstripe); High Split Maxi Skirt (Black Satin); Leather Platform Boots (Stained Burgundy) |
| ☐ | `of-indie-l1` | Lucia | Film Camera | No. 13 Raglan Top (Ivory), top |
| ☐ | `of-indie-l2` | Lucia | Attic Show | All of it: Oversized Plaid Shirt (Dusty Pink & Blue); Henley Tank (White); Embroidered Frayed Jeans (Raw Indigo) |
| ☐ | `of-indie-l6` | Lucia | B-Side | Second-Hand Bootcut Jeans (Faded Dark Indigo), bottoms |
| ☐ | `of-night-j4` | Jason | House Lights | Cuban Shirt (White Lace), top |
| ☐ | `of-night-l1` | Lucia | Strobe | Backless Halterneck Mini Dress (Black Oil Slick), top |
| ☐ | `of-night-l2` | Lucia | Fuchsia Rush | Paneled Bustier (Fuchsia Lace), top |
| ☐ | `of-night-l3` | Lucia | Laser Show | Paneled Bustier (Black Sequin), top |
| ☐ | `of-preppy-l1` | Lucia | Honour Roll | Pleated Mini Skirt (Steel Gray Plaid), bottoms |
| ☐ | `of-skater-j3` | Jason | Ledge | MID Energy Short Sleeve Shirt (White & Brown Striped), top |
| ☐ | `of-sporty-l5` | Lucia | Second Wind | All of it: Halterneck Cotton Sports Bra (Baby Blue); Heat Zipped Hoodie (Baby Blue); Terry Sweatpants (Baby Blue) |
| ☐ | `of-sporty-l6` | Lucia | Night Jog | Eris Basics Leggings (Fuchsia), bottoms |
| ☐ | `of-street-l1` | Lucia | Rooftop | All of it: Crash Out Cartel Crop Top (White); Terry Track Pants (Black); Modern Classic High Tops (Port Red) |
| ☐ | `of-street-l2` | Lucia | Camo Queen | Loose Fit Utility Cargos (Navy & Olive Tiger Camo), bottoms |
| ☐ | `of-street-l3` | Lucia | All Eyes | All of it: Cropped Thick Fur Jacket (Snow Leopard); 777 Crop Top (Black); Cutoff Mini Skirt (Black Rhinestone) |
| ☐ | `of-tactical-l3` | Lucia | Ridge Line | Mud Club Girls Tank (Leafy Camo), top |
| ☐ | `of-tactical-l4` | Lucia | Greyscale | Quarter Zip Tactical Shirt (Gray Camo), top |
| ☐ | `of-tactical-l5` | Lucia | Tree Cover | Large Pocket Cargos (Green Duck Camo), bottoms |
| ☐ | `of-vintage-l4` | Lucia | Front Page | Spaghetti Strap Mini Dress (Newspaper Print), top |
| ☐ | `of-y2k-l3` | Lucia | Butterfly Clip | Halterneck Crop Top (Sky Blue), top |
| ☐ | `of-y2k-l4` | Lucia | Lip Gloss | Baddie Zipped Hoodie (Fuchsia), top |
| ☐ | `of-y2k-l5` | Lucia | Zebra Crossing | All of it: Halterneck Crop Top (Black); Flared Leggings (Gray & Lime Zebra Paint); Leather Platform Boots (Black Mono) |

## 6. Clothes (33)

Nearly all are rewards, so look for the mission or encounter video, not the shop. Souvenir ones are at Island Dreams, Key Lento.

|  | Id | Piece | How you get it |
|-|-|-|-|
| ☐ | `xci-found-earned-and-given-not-sold-alvan-s-reward-glasses` | Alvan's Reward Glasses | Free · Ch 2 · Gellhorn's Missing Tourists, final meeting |
| ☐ | `xci-found-earned-and-given-not-sold-mind-maze-leg-tattoo` | Mind Maze Leg Tattoo | Free · Ch 2 · Mushroom Trip, Lake Tallaloko |
| ☐ | `xci-found-earned-and-given-not-sold-circles-of-hell-tattoo-design` | Circles of Hell Tattoo Design | Free · Ch 2 · Circles of Hell house |
| ☐ | `xci-found-earned-and-given-not-sold-fairyland-forest-gnome-tattoo-design` | Fairyland Forest Gnome Tattoo Design | Free · Ch 2 · Fairy Lane gnome village |
| ☐ | `xci-found-earned-and-given-not-sold-matching-hand-tattoos` | Matching Hand Tattoos | Cost of the tattoo · Ch 3 · Jason and Lucia together |
| ☐ | `xci-found-earned-and-given-not-sold-cherry-popper-t-shirt` | Cherry Popper T-Shirt | Free · Ch 1 · ice cream truck, Grassrivers |
| ☐ | `xci-found-earned-and-given-not-sold-luchador-mask` | Luchador Mask | Free · Ch 1 · beat the match at B.A.M., Hamlet |
| ☐ | `xci-found-earned-and-given-not-sold-genuine-cowboy-hat` | Genuine Cowboy Hat | $5 to $35 · Ch 2 · yard sale, Port Gellhorn |
| ☐ | `xci-found-earned-and-given-not-sold-american-flag-aviators` | American Flag Aviators | Free · Ch 1 · sea hut off Permit Keys |
| ☐ | `xci-found-earned-and-given-not-sold-red-tiger-print-shirt` | Red Tiger Print Shirt | Free · Ch 1 · boot of the red convertible, Waxman Island |
| ☐ | `xci-found-earned-and-given-not-sold-tommy-vercetti-hawaiian-shirt` | Tommy Vercetti Hawaiian Shirt | Free · Ch 3 · Vice City portal reward |
| ☐ | `xci-found-earned-and-given-not-sold-flat-earther-s-hat` | Flat Earther's Hat | Free · Ch 3 · hotel bar, Vice Beach |
| ☐ | `xci-found-earned-and-given-not-sold-stanley-engines-cap` | Stanley Engines Cap | Free · Ch 2 · Caleb's tractor revenge |
| ☐ | `xci-found-earned-and-given-not-sold-sahara-mirage-cap` | Sahara Mirage Cap | Free · Ch 3 · Crashed Sahara truck |
| ☐ | `xci-found-earned-and-given-not-sold-hollow-earth-t-shirt` | Hollow Earth T-Shirt | Price not listed · Ch 2 · The Hollow Earther's stall |
| ☐ | `xci-found-earned-and-given-not-sold-taco-bomb-hat` | Taco Bomb Hat | Reported free · Ch 2 · drive-thru encounter |
| ☐ | `xci-found-earned-and-given-not-sold-president-mask` | President Mask | Free · random event · Rococo Rich, Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-old-people-masks-or-caricature-masks` | Old People Masks or Caricature Masks | Free · Ch 3 · Credit Check |
| ☐ | `xci-found-earned-and-given-not-sold-unique-ski-mask` | Unique Ski Mask | Free · Ch 3 · jewellery store, Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-camo-hunting-outfit` | Camo Hunting Outfit | Free · Ch 2 · Bret's target deck |
| ☐ | `xci-found-earned-and-given-not-sold-cellerica-cap` | Cellerica Cap | Free · Ch 3 · Andy's welcome kit |
| ☐ | `xci-found-earned-and-given-not-sold-lucia-s-free-sunglasses` | Lucia's Free Sunglasses | Free · Ch 1 · yacht, Day Release (missable) |
| ☐ | `xci-found-earned-and-given-not-sold-mr-enigma-x-peewees-cap-and-t-shirt` | Mr Enigma x Peewees Cap and T-Shirt | Free · claim at the Belville Peewees |
| ☐ | `xci-found-earned-and-given-not-sold-circles-of-hell-shirt` | Circles of Hell Shirt | Free · Ch 2 · Circles of Hell house |
| ☐ | `xci-found-earned-and-given-not-sold-nola-relaxed-attire-nola-refined-attire` | Nola Relaxed Attire / Nola Refined Attire | Free · Ch 4 · Dre'Quan's Watch It |
| ☐ | `xci-found-earned-and-given-not-sold-b-g-ark-royal-ashore-watch` | B&G Ark Royal Ashore Watch | Free · Ch 3 · Southside Trap House or Saber Shipping |
| ☐ | `xci-found-earned-and-given-not-sold-novak-laurent-argonaut-watch` | Novak Laurent Argonaut Watch | Free · Ch 3 · Kamar Devon Community Center |
| ☐ | `xci-found-earned-and-given-not-sold-crowex-ambassador-watch` | Crowex Ambassador Watch | Free · Ch 3 · Casa Guardia |
| ☐ | `xci-souvenir-shops-boat-charter-cap` | Boat Charter Cap | $30 |
| ☐ | `xci-souvenir-shops-boat-charter-swim-shorts` | Boat Charter Swim Shorts | $20 |
| ☐ | `xci-souvenir-shops-boat-charter-swimsuit` | Boat Charter Swimsuit | $35 |
| ☐ | `xci-souvenir-shops-boat-charter-t-shirt` | Boat Charter T-Shirt | $35 |
| ☐ | `xci-souvenir-shops-boat-charter-tank` | Boat Charter Tank | $32 |

## 7. Shops (20)

A photo of the shop front. Source: a shop tour video, or the shop's page on gta6bible.com or GTABase.

|  | Id | Shop | Kind | Where |
|-|-|-|-|-|
| ☐ | `ks44` | Souvenir Shop | Clothes | Balsero, Vice-Dale |
| ☐ | `ks45` | Dollar Domain | Clothes | Balsero, Vice-Dale |
| ☐ | `ks48` | Sea Swell Gifts | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks49` | Starboard Souvenirs | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks50` | Vice Style | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks51` | Sunshine Sally's | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks52` | Dock Ring Souvenirs | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks53` | Coquina Box | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks55` | Island Gifts | Clothes | Downtown waterfront, Shoreline Market, Vice-Dale |
| ☐ | `ks61` | Gifts A GoGo | Clothes | Ocean Beach, Vice-Dale |
| ☐ | `hs7` | Salon Pérez | Hair | Little Cuba, next to Safia Restaurant, Vice-Dale |
| ☐ | `hs12` | Clip & Fade | Hair | Stockyard, next to Stock 305, Vice-Dale |
| ☐ | `hs14` | Oomph! | Hair | Washington Beach, Vice Beach, at the Y Hotel by its fitness club, Vice-Dale |
| ☐ | `xs2` | Layin' Ink | Tattoos | Hamlet, Vice-Dale |
| ☐ | `xs4` | Hyper Ink | Tattoos | Little Cuba, Vice-Dale |
| ☐ | `xs5` | Cross My Heart | Tattoos | Crosstown, Vice-Dale |
| ☐ | `n16` | Black Eagle | Gun shop | Balsero, west Vice City, next to Griffin Shooting Range |
| ☐ | `o3` | Two Wheel Fury Motorsport | Mod shop | West of Southside |
| ☐ | `o11` | Dirt Merchants | Mod shop | South of Port Gellhorn |
| ☐ | `o14` | Ledford Motorcycle Workshop | Mod shop | Grayson shoreline |

## 8. Cars and guns (32)

Source: gta6bible.com, GTABase, PowerPyx or gta6vehiclelist.com car pages, then a video frame. Police, taxi and scenery versions come last.

|  | Id | Name | Kind |
|-|-|-|-|
| ☐ | `w76` | Girardi Vero | Shotgun |
| ☐ | `d1` | Progen Emerus | Hypercar |
| ☐ | `d9` | Vapid Dominator | Muscle |
| ☐ | `d11` | Maibatsu Penumbra | Sports coupe |
| ☐ | `d26` | '96 Pegassi Infernus | Luxury supercar, 1990s |
| ☐ | `d47` | '59 Albany DeVanity | Muscle car, 1950s |
| ☐ | `d52` | '77 Imponte Phoenix | Muscle car, 1970s |
| ☐ | `d53` | '72 Declasse Picador | Muscle pickup, 1970s |
| ☐ | `d54` | '56 Vapid Slamvan | Muscle pickup, 1950s |
| ☐ | `d71` | Ascot Paragon | Luxury coupe, 2010s |
| ☐ | `d73` | '82 Imponte Ruiner | Muscle coupe, 1980s |
| ☐ | `d87` | '20 Declasse Impaler | Saloon, 2020s |
| ☐ | `d91` | '71 Declasse Parkland | Estate, 1970s |
| ☐ | `d128` | '73 BF Injection | Off-roader, 1970s |
| ☐ | `d141` | '86 Declasse Rancher | Pickup, 1980s |
| ☐ | `d148` | '81 Declasse Walton | Pickup, 1980s |
| ☐ | `d151` | '98 Declasse Burrito | Van, 1990s |
| ☐ | `d164` | Western Zombie Bobber | Chopper, 2000s |
| ☐ | `d165` | Maibatsu Boomazoom | Scooter, 2000s |
| ☐ | `d169` | '72 Western Cliffhanger | Dirt bike, 1970s |
| ☐ | `d227` | Buckingham Volatus | Luxury helicopter, 2010s |
| ☐ | `d285` | Amloco | Intercity train on the Amloco rail network between Vice City and the other towns; scenery, no stats published |
| ☐ | `d302` | Interstate ’99 Stockade Police | Vehicle; no stats published |
| ☐ | `d303` | Karin Vivanite Taxi | Van; Fourth generation Toyota Sienna (XL40); 4 seats; no stats published |
| ☐ | `d349` | Bravado ’95 Bison 900 Police | Vehicle; no stats published |
| ☐ | `d360` | Bravado Sojourn Taxi | Van; 4 seats; no stats published |
| ☐ | `d368` | Buckingham Air Ambulance Maverick | Emergency; Eurocopter AS350B; 4 seats; no stats published |
| ☐ | `d378` | Buckingham News Maverick | Helicopter; Eurocopter AS350B; 4 seats; no stats published |
| ☐ | `d391` | Decker Crake Police | Vehicle; no stats published |
| ☐ | `d452` | Karin Allander Taxi | SUV; Toyota RAV4 (5th Gen); 4 seats; no stats published |
| ☐ | `d542` | Rugger Rhode Police | Boat; Contender 39ST; no stats published |
| ☐ | `d597` | VCIA Metromule | Vehicle; no stats published |

## 9. Map sets

One photo per spot is the aim, most useful sets first. Print any set's spots, with ids and where to look, with `node tools/pc_photos.js <pics repo> <set>`. Long Road to 100's drawings are at `longroadto100.com/doodles/<name>.svg` (each guide page lists the names); check its terms first.

| Set | What | Spots with no photo | Photo should show | Source |
|-|-|-|-|-|
| `cd` | Collectible cards | 544 of 602 | The card where it sits, or its drawing | Long Road to 100 drawing per card |
| `cf` | Cocaine Flamingos | 124 of 127 | The flamingo and what's around it | Long Road to 100 drawing per flamingo |
| `uw` | Unique weapon pickups | 30 of 49 | The weapon where it lies | GTA BOOM or GTABase weapon page |
| `kt` | Kenton's treasures | 55 of 55 | The treasure and the wreck or landmark by it | Long Road to 100, then a treasure guide video |
| `ud` | Underwater finds and shipwrecks | 45 of 45 | The wreck or sight on the seabed | Dive-site guide video |
| `md` | Meditation spots | 11 of 11 | The mat and the view | Meditation guide video |
| `lw` | Luxury watches | 46 of 46 | The watch on its table or shelf | Watch-location video |
| `hp` | Hidden packages | 347 of 348 | The package and the room or landmark | Hidden-package video |
| `fs` | Safes | 313 of 313 | The safe and the door you go in by | Safe-code guide pages and videos |
| `sc` | Safe and door codes | 27 of 27 | The keypad and where the code is written | Safe-code guide pages and videos |
| `mt` | Meteorite fragments | 333 of 333 | The glowing rock and the landmark beside it | Meteorite video |
| `db` | Gold doubloons | 84 of 84 | The seabed spot | Doubloon video (low value: the metal detector finds them) |
| `mb` | Magazines and books | 151 of 151 | The magazine or book on its table | Magazine-location video |
| `cp` | Clothing pickups and playlists | 89 of 89 | The clothing where it lies | Free-clothes video |
| `sa` | Ahol street art | 114 of 114 | The poster or mural | Street-art video |
| `wp` | Free weapon pickups | 247 of 250 | The weapon where it lies | Weapon-location video |
| `so` | Standout cars | 403 of 403 | The car where it's parked | gta6bible or GTABase car page |
| `sj` | Stunts and jumps | 257 of 257 | The ramp from the run-up | Stunt-jump video |

Left off on purpose: how-to cards, radio and sound secrets, and map pins you don't hunt for (shops, buses, chargers, food, loot boxes).

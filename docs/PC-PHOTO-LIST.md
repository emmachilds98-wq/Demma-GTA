# Photos to get on Emma's PC

*Made by `node tools/pc_photos.js <pics repo>` on 2027-01-02. Run it again after adding pictures: anything done drops off. Don't edit by hand.*

**262 photos in the named lists below**, then the big map sets at the end. Emma asked for this list on 29 Dec 2026 ("Make a list for all photos needed via pc for when I'm next there"). Emma never takes screenshots: Claude fetches these when the PC is on and the Claude desktop app is open.

| List | Photos |
|-|-|
| 1. WAiNK scans | 9 |
| 2. Secrets | 39 |
| 3. Encounters | 18 |
| 4. Finds | 12 |
| 5. Outfits, worn | 34 |
| 6. Clothes | 141 |
| 7. Shops | 0 |
| 8. Cars and guns | 9 |
| 9. Map sets (one photo per spot) | 2273 |

## How to work through it

1. Pull both repos on the PC. Do the lists in order: 1 is what Emma asked for, and inside each list Chapters 1 to 3 come first.
2. Save each picture into the private repo and add a `pics.json` row with `items: ["<id>"]`, a caption that says what to look for, and the page it came from. The picture then shows first on that card or pin.
3. Pictures from guide sites and ordinary YouTube videos go on the **private site only**. The public guide takes Rockstar's own pictures and CC BY video stills only (`docs/VIDEO-STILLS.md`).
4. Never use leaked footage: skip any frame with a cartoon mascot, "cyberleek", QR codes or developer text on it.
5. Check a site's robots.txt and terms before the first fetch. Sites that block tools stay blocked (`docs/SOURCES.md`).
6. Every 50 or so: `python3 tools/private_pics.py build <pics repo>`, check, push, deploy, then run this script again.

## 1. WAiNK scans (9)

Source: GTA BOOM shows a screenshot for each of the 108 stops, on four pages that start `gtaboom.com/gta-6-waink-locations-`: `mariana-county-fde6` (1 to 26), `vice-dale-county-dfd4` (27 to 64), `kelly-leonard-counties-fd76` (65 to 87), `lummox-county-f434` (88 to 108). Match by name. A few extra ones (QR codes, posters, the painted cat) aren't in those 108, so take a video frame. **Large Lure is stop 41.** Afterwards replace the weak pictures: Pelican Valley tower, sand vehicles, Wonder Whale, Fleeca Field.

|  | Id | Scan | What it looks like and where |
|-|-|-|-|
| ☐ | `ly:wn:-2021,3911` | QR Code (The Thirsty Wolf) | A QR code in the bathroom to scan with Waink. A message arrives after a moment, which may lead to more. |
| ☐ | `ly:wn:1493,74` | Pout Magazine | Scan the magazine at the top of the building in the balcony lounge to unlock a new makeup style of Lucia |
| ☐ | `ly:wn:-4085,-3023` | QR Code: Truth Seeker | Scan the barcode hanging up in the building. |
| ☐ | `ly:wn:-5711,6787` | Zombie Deer Tattoo (WAiNK) | In the abandoned real estate office (with a ledger you can read): a zombie deer tattoo to scan on the ground. |
| ☐ | `ly:wn:-6319,4084` | #NoFlushers Poster (church) | On the church bulletin board outside: a WAiNK code to scan. the No Flushers text you. |
| ☐ | `ly:wn:-4754,5467` | Frank's Waffies | WAiNK curiosity |
| ☐ | `ly:wn:-1869,-5342` | Cartoon Labrador | A Labrador doodled on with a marker pen, roaming around the house. Scan it with WAiNK. |
| ☐ | `ly:wn:-3814,-2660` | #NoFlushers | Scan it to get a small odd quest line. |
| ☐ | `ly:wn:-777,481` | The Vault Poster | Scan “THE VAULT” poster with WAiNK at the entrance of the club. |

## 2. Secrets (39)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list. Eggflag links the video behind most of them. The pictures thread already looked at the guide sites on 29 Dec and found nothing, so go straight to video for the older ones.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `e68` | The man who stares back | A house deck near Donnie's caravan, south Key Lento | Ch 1 |
| ☐ | `e73` | Film and TV nods: the Keys and Capri (one source: may not exist) | Around Capri and Hamlet | Ch 1 |
| ☐ | `e85` | Mount Hailes Country Club safe | The Pro Shop at Mount Hailes Country Club, off the I-97 in Waning Sands: the small building beside the big clubhouse, not the clubhouse itself | Ch 1 |
| ☐ | `e103` | Lollipop Girl mermaid | The side of Donnie's camper, Key Lento | Ch 1 |
| ☐ | `e120` | Mount Chiliad gossip outside the bar | Outside the bar where Jason goes to find Brian, early in Chapter 1 | Ch 1 |
| ☐ | `e121` | Deep Roots memorial wall | Deep Roots Memorial Sanctuary, just north of Hamlet (the cemetery with Wilson's grave) | Ch 1 |
| ☐ | `e122` | The Race and Chase 7 post | Snapmatic on your phone, from very early on | Ch 1 |
| ☐ | `e127` | badlife999 (Juice WRLD lookalike) | An NPC social account tagged badlife999 | Ch 1 |
| ☐ | `e131` | Vespucci Island garage keyboard | Home studio in the white house with an iron gate and red brick drive, Vespucci Island | Ch 1 |
| ☐ | `e132` | Terminator 2 gunman | Hospital escape in Discharge Time, the last Chapter 1 mission | Ch 1 |
| ☐ | `e133` | Cornfield voice (one source: may not exist) | A cornfield north of Belville, at night | Ch 1 |
| ☐ | `e140` | Back to the Future car (FLX PWRD Blista) | Outside the garage of the northernmost beachfront mansion on Flamingo Parkway, Waning Sands, Leonard County (just north of Vinewood Beach) | Ch 1 |
| ☐ | `e143` | CJ's house (Grove Street tribute) | Bush Court, a rounded dead end in western Hamlet, east of Boone Speedway with the prison to the north | Ch 1 |
| ☐ | `e148` | CONSUME neon signs | Panos Plaza, Vice City (neon signs around the plaza), at night | Ch 1 |
| ☐ | `e150` | Batman figurines hatch (one source: may not exist) | An underwater hatch off the western-most island off the coast of Borrachero Sound, north of the Gulf of Leonida | Ch 1 |
| ☐ | `e159` | The swamp sign treasure map | The big pool at the top of Buckskin Swamp, below Emerald Springs, north-west of Vice City | Ch 1 |
| ☐ | `e162` | The Epsilon test centre | Catalan Boulevard at NE 3rd Street, Vice City, beside the raised railway | Ch 1 |
| ☐ | `e163` | Santa's containers | The delivery yard behind Evergreen Mall, Waning Sands (north side, orange SCOOP container by the loading bays), and the back yard at the east end of… | Ch 1 |
| ☐ | `e165` | Driscoll Tower roof | Driscoll Tower, Downtown Vice City, next to the Fleeca bank | Ch 1 |
| ☐ | `e169` | Abandoned smuggler's submarine | Half sunk on the shoals of Wetman Bay, off Watson Bay on the Pelican Valley side, west of Cottonmouth Lake | Ch 1 |
| ☐ | `e170` | Prison yard hidden armoury (one source: may not exist) | Leonida State Prison: a yellow shipping container | Ch 1 |
| ☐ | `e172` | Lee Everett's grave (one source: may not exist) | Bluegrass Cemetery, near Hamlet | Ch 1 |
| ☐ | `e173` | Meteorite woman | A beachside sun lounger; reported at Sands of Time, Vinewood Beach and Waning Sands | Ch 1 |
| ☐ | `e174` | Emerald Springs lookout box (one source: may not exist) | Downstream from the meditation spot at Emerald Springs | Ch 1 |
| ☐ | `e175` | Photo studio in the gym | Venus Fitness, Ocean Beach | Ch 1 |
| ☐ | `e181` | Bungee jumper under Emerald Bridge (one source: may not exist) | Under Emerald Bridge | Ch 1 |
| ☐ | `e187` | Franklin's green motorbike | Key Lento Canoes & Kayaks: the yellow building behind a fence by the Kahuna Souvenir and Swimwear shop, near Jason's house | Ch 1 |
| ☐ | `e190` | On board the cruise ship | The Lazaretto Cruise Ship, moored at the cruise terminal in Port Vice City | Ch 1 |
| ☐ | `e198` | The army truck in the old hangar | Southpoint Airfield, the small airstrip south of Hamlet by Gullet Marsh | Ch 1 |
| ☐ | `e82` | Abandoned laundromat wall safe | An abandoned laundry in north-west Belville, a little south of the Biker Hideout (The Thirsty Wolf) | Ch 2 |
| ☐ | `e83` | Joel's guitar in the mushroom house | Giant metal mushrooms in East Lummox County, just north of Bret's mission marker, along the ghost girl's road | Ch 2 |
| ☐ | `e95` | We Came Together | Game Horde video game shop, Port Gellhorn | Ch 2 |
| ☐ | `e167` | Liberty City postcard | Starlet Motel reception, Port Gellhorn | Ch 2 |
| ☐ | `e182` | Nut Busta, the Kill Bill truck (one source: may not exist) | A guarded camp by Lake Tallaloko, just north of Millport, when a car-stealing job sends you there | Ch 2 |
| ☐ | `e186` | Faces on the Ambrosia police wall | Ambrosia police station, the wall of suspect photos | Ch 2 |
| ☐ | `e188` | Teal snorkel pickup | Under a grey house on stilts at Ignatius Road and Gellhorn Avenue, west Port Gellhorn near the beach: white fence, boat on a trailer | Ch 2 |
| ☐ | `e191` | The bear in the cafe pen | Black Bear Cafe, north edge of Emerald Springs | Ch 2 |
| ☐ | `e152` | Niko Bellic's car (one source: may not exist) | A garage at a house in Belville, close to Andy's new place from Chapter 3 | Ch 3 |
| ☐ | `e138` | Niko Bellic cameo | Giorgio's office in the penthouse, in the story mission Taking Liberties (cutscenes only) | Ch 5 |

## 3. Encounters (18)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list. Two long videos cover many at once: `2xg0XW2vEl0` (every random encounter) and `nry5ziEJA-Y` (Vice City).

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `r22` | Contraband in the boot | Almost any Key Lento road around noon, later in the story | Ch 1 |
| ☐ | `r59` | Home film studio | A suburban house on the street east of Jason's house, Key Lento | Ch 1 |
| ☐ | `r60` | Stilt house after a shootout | The northernmost stilt house at sea, north-east of Corsair Key: go by boat or jet ski | Ch 1 |
| ☐ | `r61` | Dropped brick and an airboat chase | A house on stilts out in the swamp | Ch 1 |
| ☐ | `r108` | Naked photoshoot by the pier (one source: may not exist) | By a pier in Key Lento | Ch 1 |
| ☐ | `r150` | Your older self | Eager Beaver Express petrol station, Port Gellhorn | Ch 1 |
| ☐ | `r173` | A parcel, then a killing | By the LTD Gas station on Penny Bun Street, Hamlet | Ch 1 |
| ☐ | `r5` | Car stunt bet | Two people outside a store in Port Gellhorn | Ch 2 |
| ☐ | `r6` | Egg toss | A stranded driver near Port Gellhorn | Ch 2 |
| ☐ | `r147` | Python in a car boot | Belville, Leonard County | Ch 2 |
| ☐ | `r183` | Locked out of her car | The Pawn & Gun car park, Port Gellhorn | Ch 2 |
| ☐ | `r184` | The clerk who wants to be robbed (one source: may not exist) | Uncle Jack's Liquor, Port Gellhorn; also a shop in north Grayson | Ch 2 |
| ☐ | `r199` | The cashier who isn't one | Small shops in Port Gellhorn; similar hold-ups happen in Vice City at night | Ch 2 |
| ☐ | `r52` | Gunman in the passenger seat | Vice City, from Chapter 3: sit alone in a parked car. Most reliable in the car park behind Yasmani's shop, Little Cuba | Ch 3 |
| ☐ | `r66` | Rival robbers get there first | Convenience, liquor and jewellery stores, banks, and armoured cash trucks in Vice City | Ch 3 |
| ☐ | `r125` | Car theft lesson | A parking garage in Ocean Beach, Vice Beach | Ch 3 |
| ☐ | `r131` | Street ambush | Tequesta, Vice City (one map puts it outside a store in Rockridge) | Ch 3 |
| ☐ | `r161` | Suspect on the run | Vice Beach | Ch 3 |

## 4. Finds (12)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `m3` | Glitter paint | Respray, then press D-pad up or down on a colour for glitter versions. Fine glitter and glitter flip at Stockyard Speedshop. | Ch 1 |
| ☐ | `m12` | Make a car tougher | Reinforced bumpers and bull bars aren't just looks: they raise Strength, so the car takes less damage when hit and hits harder when ramming. Watch… | Ch 1 |
| ☐ | `m13` | Tow hitch | Most cars that aren't sports or super cars can be given a tow hitch at a mod shop, for boat trailers and towing. It's the Ball Tow Hitch, $700,… | Ch 1 |
| ☐ | `c24` | Tomás' photo | Home Sweet Home: after the fight in Jason's burning house, take the framed photo of Lucia's son from the small shelf just left of the front door… | Ch 1 |
| ☐ | `v33` | Dom's Vamos (Fast & Furious) | Red '74 Declasse Vamos with two black stripes and a blower through the bonnet, in the garage of a cream two-storey waterfront villa in west Capri,… | Ch 1 |
| ☐ | `c36` | Ahol street art (112) | Ahol's Geographies of Trash: 112 pieces of junk with painted eyes, in 11 sets: containers 15, cones 13, pallets 13, buckets 11, mattresses 10,… | Ch 1 |
| ☐ | `g6` | Shotgun on the motel bed | Your room at the Starlet Motel, on the bed, as Checking Out begins. Pick it up as Jason before you leave the room: you can't go back for it. | Ch 2 |
| ☐ | `g42` | Ambrosia motel pistol and safe 4242 | An open motel room by the car park at the top of Ambrosia: a pistol on the side, weed and cash. The man in the bathroom keeps repeating the safe… | Ch 2 |
| ☐ | `v36` | Emerus on a car transporter | On the bend by the Gellhorn sign near Gellhorn Raceway, on the back of a parked truck. Unhook it and drive off. It has a tracker, so keep moving if… | Ch 2 |
| ☐ | `s19` | Extra Sara's Salon styles (Ultimate) | A second set of hair and beard styles for both Jason and Lucia joins Sara's Unisex Salon in Hamlet from Chapter 2. The salon itself shows on the map… | Ch 2 |
| ☐ | `g24` | Photo/Shoot weapon variants | Bae-Luxe's W-10 and Roxy's W-10, both SMGs. You get them for finishing Photo/Shoot: look in your weapon locker afterwards. | Ch 4 |
| ☐ | `s13` | Nola outfit from Watch It | Watch It: Dre'Quan offers two free looks, Nola Relaxed Attire and Nola Refined Attire. Jason keeps the one you pick and Dre'Quan wears the other.… | Ch 4 |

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

## 5b. Salon looks, drawn (0)

These Your look cards still show our drawing. Each needs one clear photo of the look on Jason or Lucia: the salon menu preview or a try-on video frame.

|  | Id | Look | Type |
|-|-|-|-|

## 6. Clothes (141)

Nearly all are rewards, so look for the mission or encounter video, not the shop. Souvenir ones are at Island Dreams, Key Lento.

|  | Id | Piece | How you get it |
|-|-|-|-|
| ☐ | `xci-found-earned-and-given-not-sold-alvan-s-reward-glasses` | Alvan's Reward Glasses | Free · Ch 2 · Gellhorn's Missing Tourists, final meeting |
| ☐ | `xci-found-earned-and-given-not-sold-mind-maze-leg-tattoo` | Mind Maze Leg Tattoo | Free · Ch 2 · Mushroom Trip, Lake Tallaloko |
| ☐ | `xci-found-earned-and-given-not-sold-fairyland-forest-gnome-tattoo-design` | Fairyland Forest Gnome Tattoo Design | Free · Ch 2 · Fairy Lane gnome village |
| ☐ | `xci-found-earned-and-given-not-sold-matching-hand-tattoos` | Matching Hand Tattoos | Cost of the tattoo · Ch 3 · Jason and Lucia together |
| ☐ | `xci-found-earned-and-given-not-sold-flat-earther-s-hat` | Flat Earther's Hat | Free · Ch 3 · hotel bar, Vice Beach |
| ☐ | `xci-found-earned-and-given-not-sold-president-mask` | President Mask | Free · random event · Rococo Rich, Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-unique-ski-mask` | Unique Ski Mask | Free · Ch 3 · jewellery store, Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-hazmat-gas-mask-yellow-gloves-and-boots` | Hazmat Gas Mask, Yellow Gloves and Boots | Free · one chance · Kyle's last job (Buddy?) |
| ☐ | `xci-found-earned-and-given-not-sold-cartel-heist-skull-mask` | Cartel Heist Skull Mask | Free · Ch 3 · The Cartel Heist, one chance |
| ☐ | `xci-found-earned-and-given-not-sold-mint-ski-mask-3-holes-` | Mint Ski Mask (3 holes) | Free · Ch 3 · Fast Cash pawn shop, Little Cuba |
| ☐ | `xci-found-earned-and-given-not-sold-verdant-shades` | Verdant Shades | Free · Ch 1 · top of Emerald Bridge, Capri |
| ☐ | `xci-found-earned-and-given-not-sold-cone-castle-cap` | Cone Castle Cap | Free · Ch 1 · Cone Castle, Watson Bay |
| ☐ | `xci-found-earned-and-given-not-sold-dino-golf-cap` | Dino Golf Cap | Free · Ch 1 · Dino Golf, Frogswater |
| ☐ | `xci-found-earned-and-given-not-sold-big-bucks-cap` | Big Bucks Cap | Free · Ch 1 · woods east of Dawson Dam |
| ☐ | `xci-found-earned-and-given-not-sold-snakeskin-bucket-hat` | Snakeskin Bucket Hat | Free · Ch 1 · island hut, west edge of the Grassrivers |
| ☐ | `xci-found-earned-and-given-not-sold-raul-s-sunglasses` | Raul's Sunglasses | Free · after Ch 4 · warehouse office by the river, Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-square-specs` | Square Specs | Free · Ch 2 · Port Gellhorn, end of the missing tourists case |
| ☐ | `xci-found-earned-and-given-not-sold-sports-wrap-shades` | Sports Wrap Shades | Free · Ch 1 · Dog Island, with Cool Dog |
| ☐ | `xci-found-earned-and-given-not-sold-patriot-beer-racing-jacket` | Patriot Beer Racing Jacket | Free · Ch 1 · Buck Me |
| ☐ | `xci-found-earned-and-given-not-sold-caricature-mask` | Caricature Mask | Free · Ch 3 · Credit Check |
| ☐ | `xci-found-earned-and-given-not-sold-square-micro-bikini-top` | Square Micro Bikini Top | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-slides` | Santo Capra Slides | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-clasped-cropped-bustier` | Clasped Cropped Bustier | Free · Ch 3 · The Missing Link |
| ☐ | `xci-found-earned-and-given-not-sold-pullover-hoodie` | Pullover Hoodie | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-skull-bandana` | Skull Bandana | Worn in the mission only · Ch 3 · The Cartel Heist |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-swimsuit` | Santo Capra Swimsuit | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-sessanta-nove-romper` | Sessanta Nove Romper | Free · Ch 4 · Lawyer Up |
| ☐ | `xci-found-earned-and-given-not-sold-sports-gloves` | Sports Gloves | Worn in the mission only · Ch 3 · Mall Rats (Billy 3) |
| ☐ | `xci-found-earned-and-given-not-sold-sn-tied-thong-bikini-bottoms` | SN Tied Thong Bikini Bottoms | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-hunting-cargos` | Hunting Cargos | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-lightweight-windbreaker` | Lightweight Windbreaker | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-ruched-strappy-top` | Ruched Strappy Top | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-halter-bra-top` | Santo Capra Halter Bra Top | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-twist-halter-top` | Twist Halter Top | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-cartel-heist-crew-neck-t-shirt` | Cartel Heist Crew Neck T-Shirt | Worn in the mission only · Ch 3 · The Cartel Heist |
| ☐ | `xci-found-earned-and-given-not-sold-andy-s-biker-jacket` | Andy's Biker Jacket | Free · Ch 1 · Home Sweet Home |
| ☐ | `xci-found-earned-and-given-not-sold-dodos-rising-bandana` | Dodos Rising Bandana | Free · Ch 3 · Dodo, Rise! |
| ☐ | `xci-found-earned-and-given-not-sold-sn-ring-linked-bikini` | SN Ring-Linked Bikini | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-slim-pressed-crease-pants` | Slim Pressed Crease Pants | Free · Ch 4 · Power Play |
| ☐ | `xci-found-earned-and-given-not-sold-slim-fit-tank` | Slim Fit Tank | Free · Ch 2 · Breakfast Run |
| ☐ | `xci-found-earned-and-given-not-sold-scared-shit-coveralls` | Scared Shit Coveralls | Free · Ch 3 · Big House Storage, Crosstown |
| ☐ | `xci-found-earned-and-given-not-sold-baddie-cropped-hoodie` | Baddie Cropped Hoodie | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-o-ring-zip-cropped-bustier` | O-Ring Zip Cropped Bustier | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-pajama-t-shirt` | Pajama T-Shirt | Free · Ch 1 · Freddie's compound |
| ☐ | `xci-found-earned-and-given-not-sold-tied-headband` | Tied Headband | Free · Ch 3 · Stockyard drug lab |
| ☐ | `xci-found-earned-and-given-not-sold-airport-polo-shirt` | Airport Polo Shirt | Worn in the mission only · Ch 4 · Too Much Baggage |
| ☐ | `xci-found-earned-and-given-not-sold-airport-logger-boots` | Airport Logger Boots | Worn in the mission only · Ch 4 · Too Much Baggage |
| ☐ | `xci-found-earned-and-given-not-sold-laced-latex-pants` | Laced Latex Pants | Free · Ch 3 · The Missing Link |
| ☐ | `xci-found-earned-and-given-not-sold-short-cutoffs` | Short Cutoffs | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-pajama-shorts` | Pajama Shorts | Free · Ch 1 · Freddie's compound |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-swim-shorts` | Santo Capra Swim Shorts | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-hiking-boots` | Hiking Boots | Free · Ch 5 · Bird in the Hand |
| ☐ | `xci-found-earned-and-given-not-sold-knee-high-pony-hair-boots` | Knee High Pony Hair Boots | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-fluffy-slides` | Fluffy Slides | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-low-tops` | Santo Capra Low Tops | Free · Ch 1 · Day Release |
| ☐ | `xci-found-earned-and-given-not-sold-sc-thick-cross-strap-sandals` | SC Thick Cross Strap Sandals | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-adorn-long-sleeve-top` | Adorn Long Sleeve Top | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-eris-sports-tank` | Eris Sports Tank | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-zipped-sleeveless-romper` | Zipped Sleeveless Romper | Free · Ch 3 · Cooties |
| ☐ | `xci-found-earned-and-given-not-sold-cellerica-crop-top` | Cellerica Crop Top | Free · Ch 3 · Peach! |
| ☐ | `xci-found-earned-and-given-not-sold-final-chapter-biker-helmet` | Final Chapter Biker Helmet | Free · Ch 2 · The Thirsty Wolf, Ambrosia |
| ☐ | `xci-found-earned-and-given-not-sold-old-person-mask` | Old Person Mask | Free · Ch 3 · Credit Check |
| ☐ | `xci-found-earned-and-given-not-sold-takio-digital-sports-watch` | Takio Digital Sports Watch | Free · Ch 1 · from the start |
| ☐ | `xci-found-earned-and-given-not-sold-lightweight-cargos` | Lightweight Cargos | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-eris-swim-shorts` | Eris Swim Shorts | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-couture-criminali-tank` | Couture Criminali Tank | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-track-shorts` | Santo Capra Track Shorts | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-lounge-shorts` | Santo Capra Lounge Shorts | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-lightweight-hiking-boots` | Lightweight Hiking Boots | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-eris-origins-classic-sneakers` | Eris Origins Classic Sneakers | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-cushioned-runners` | Santo Capra Cushioned Runners | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-net-sleeveless-bodysuit` | Net Sleeveless Bodysuit | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-sleeveless-mini-dress` | Sleeveless Mini Dress | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-leather-oxfords` | Leather Oxfords | Free · Ch 4 · Lawyer Up |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-sports-t-shirt` | Santo Capra Sports T-Shirt | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-woven-leather-slip-ons` | Woven Leather Slip-Ons | Pre-order bonus · Vintage Vice City Pack |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-crop-top` | Santo Capra Crop Top | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-hi-vis-safety-vest` | Hi-Vis Safety Vest | Worn in the mission only · Ch 4 · Too Much Baggage |
| ☐ | `xci-found-earned-and-given-not-sold-eris-basics-racerback-top` | Eris Basics Racerback Top | Free · Ch 4 · Power Play |
| ☐ | `xci-found-earned-and-given-not-sold-eris-basics-thin-strap-bra` | Eris Basics Thin Strap Bra | Free · Ch 4 · Power Play |
| ☐ | `xci-found-earned-and-given-not-sold-heat-halterneck-sports-bra` | Heat Halterneck Sports Bra | Free · Ch 4 · VCIA Takedown |
| ☐ | `xci-found-earned-and-given-not-sold-carcer-city-football-jersey` | Carcer City Football Jersey | Free · Ch 3 · Welcome to Vice City |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-zipped-sweatshirt` | Santo Capra Zipped Sweatshirt | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-he-s-my-swolemate-t-shirt` | He's My Swolemate T-Shirt | Free · Ch 3 · The Cartel Heist |
| ☐ | `xci-found-earned-and-given-not-sold-killtelligence-t-shirt` | Killtelligence T-Shirt | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-killtelligence-tank-top` | Killtelligence Tank Top | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-sports-bra` | Santo Capra Sports Bra | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-didier-sachs-cuban-shirt` | Didier Sachs Cuban Shirt | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-jeans` | Santo Capra Jeans | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-eris-basics-sports-shorts` | Eris Basics Sports Shorts | Free · Ch 4 · Heavy Lifting |
| ☐ | `xci-found-earned-and-given-not-sold-surfing-manatee-t-shirt` | Surfing Manatee T-Shirt | Free · Ch 1 · Discharge Time |
| ☐ | `xci-found-earned-and-given-not-sold-creepy-woman-mask` | Creepy Woman Mask | Free · Ch 3 · Credit Check |
| ☐ | `xci-found-earned-and-given-not-sold-heat-bike-shorts` | Heat Bike Shorts | Free · Ch 4 · VCIA Takedown |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-training-leggings` | Santo Capra Training Leggings | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-dodos-rising-crop-top` | Dodos Rising Crop Top | Free · Ch 3 · Dodo, Rise! |
| ☐ | `xci-found-earned-and-given-not-sold-long-sleeve-top` | Long Sleeve Top | Free · Ch 5 · Bird in the Hand |
| ☐ | `xci-found-earned-and-given-not-sold-dodos-rising-t-shirt` | Dodos Rising T-Shirt | Free · Ch 3 · Dodo, Rise! |
| ☐ | `xci-found-earned-and-given-not-sold-cellerica-training-shorts` | Cellerica Training Shorts | Free · Ch 3 · Peach! |
| ☐ | `xci-found-earned-and-given-not-sold-seersucker-lounge-shorts` | Seersucker Lounge Shorts | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-vice-city-fm-t-shirt` | Vice City FM T-Shirt | Pre-order bonus · Vintage Vice City Pack |
| ☐ | `xci-found-earned-and-given-not-sold-santo-capra-pullover-hoodie` | Santo Capra Pullover Hoodie | Free · Ch 4 · Ocean Beach |
| ☐ | `xci-found-earned-and-given-not-sold-killtelligence-provisions-top` | Killtelligence Provisions Top | Free · Ch 2 · Bret's hunting jobs |
| ☐ | `xci-found-earned-and-given-not-sold-mr-enigma-x-peewees-t-shirt` | Mr Enigma x Peewees T-Shirt | Free · Ch 3 · Peewees, Belville |
| ☐ | `xci-found-earned-and-given-not-sold-mall-rats-coveralls` | Mall Rats Coveralls | Worn in the mission only · Ch 3 · Mall Rats (Billy 3) |
| ☐ | `xci-found-earned-and-given-not-sold-smart-glasses` | Smart Glasses | Worn in the mission only · Ch 4 · Too Much Baggage |
| ☐ | `xci-only-in-a-ready-made-outfit-one-shoulder-ruched-top` | One Shoulder Ruched Top | $377 for the whole outfit · This / That |
| ☐ | `xci-only-in-a-ready-made-outfit-baller-68-jersey` | Baller 68 Jersey | Sold as part of an outfit |
| ☐ | `xci-only-in-a-ready-made-outfit-straight-pressed-crease-pants` | Straight Pressed Crease Pants | $2,899 for the whole outfit · Ferruccio Tucci |
| ☐ | `xci-only-in-a-ready-made-outfit-eris-basics-cuffed-sweatpants` | Eris Basics Cuffed Sweatpants | $265 for the whole outfit · Eris |
| ☐ | `xci-only-in-a-ready-made-outfit-drawstring-track-shorts` | Drawstring Track Shorts | $47 for the whole outfit · Nifty Threads Island Wear |
| ☐ | `xci-only-in-a-ready-made-outfit-eris-elite-track-shorts` | Eris Elite Track Shorts | $340 for the whole outfit · Eris |
| ☐ | `xci-only-in-a-ready-made-outfit-side-stripe-track-shorts` | Side Stripe Track Shorts | $415 for the whole outfit · Endzone |
| ☐ | `xci-only-in-a-ready-made-outfit-basic-ringer-tank` | Basic Ringer Tank | Sold as part of an outfit |
| ☐ | `xci-only-in-a-ready-made-outfit-pocket-utility-cargos` | Pocket Utility Cargos | $49 for the whole outfit · Bargain World |
| ☐ | `xci-only-in-a-ready-made-outfit-baggy-board-shorts` | Baggy Board Shorts | $55 for the whole outfit · Nifty Threads Island Wear |
| ☐ | `xci-only-in-a-ready-made-outfit-eris-elite-unitard` | Eris Elite Unitard | $455 for the whole outfit · Eris |
| ☐ | `xci-only-in-a-ready-made-outfit-vice-city-narcos-high-tops` | Vice City Narcos High Tops | Sold as part of an outfit |
| ☐ | `xci-only-in-a-ready-made-outfit-fitted-suit-jacket` | Fitted Suit Jacket | $2,899 for the whole outfit · Ferruccio Tucci |
| ☐ | `xci-only-in-a-ready-made-outfit-denim-racerback-bra-top` | Denim Racerback Bra Top | $359 for the whole outfit · Slinger |
| ☐ | `xci-only-in-a-ready-made-outfit-vintage-evacuator-t-shirt` | Vintage Evacuator T-Shirt | $254 for the whole outfit · Dr Froogal |
| ☐ | `xci-only-in-a-ready-made-outfit-slinger-embroidered-tank` | Slinger Embroidered Tank | $320 for the whole outfit · Slinger |
| ☐ | `xci-only-in-a-ready-made-outfit-los-santos-corkers-jersey` | Los Santos Corkers Jersey | $415 for the whole outfit · Endzone |
| ☐ | `xci-only-in-a-ready-made-outfit-twin-pocket-denim-shirt` | Twin Pocket Denim Shirt | $320 for the whole outfit · Slinger |
| ☐ | `xci-only-in-a-ready-made-outfit-stain-effect-vintage-t-shirt` | Stain-Effect Vintage T-Shirt | $49 for the whole outfit · Bargain World |
| ☐ | `xci-only-in-a-ready-made-outfit-liberty-city-wrath-track-pants` | Liberty City Wrath Track Pants | $415 for the whole outfit · Endzone |
| ☐ | `xci-only-in-a-ready-made-outfit-retro-island-crop-top` | Retro Island Crop Top | $47 for the whole outfit · Nifty Threads Island Wear |
| ☐ | `xci-only-in-a-ready-made-outfit-eris-elite-windbreaker-jacket` | Eris Elite Windbreaker Jacket | $340 for the whole outfit · Eris |
| ☐ | `xci-only-in-a-ready-made-outfit-hinterland-logo-t-shirt` | Hinterland Logo T-Shirt | $59 for the whole outfit · Big Shots |
| ☐ | `xci-only-in-a-ready-made-outfit-crome-boxy-t-shirt` | Crome Boxy T-Shirt | $1,400 for the whole outfit · Stock 305 |
| ☐ | `xci-the-wonder-whale-beaded-choker` | Beaded Choker | $29 |
| ☐ | `xci-the-wonder-whale-cowrie-shell-bracelet` | Cowrie Shell Bracelet | $23 |
| ☐ | `xci-the-wonder-whale-chunky-beaded-bracelet` | Chunky Beaded Bracelet | $27 |
| ☐ | `xci-island-dreams-island-dreams-swim-shorts` | Island Dreams Swim Shorts | $20 |
| ☐ | `xci-island-dreams-island-dreams-tank` | Island Dreams Tank | $32 |
| ☐ | `xci-island-dreams-island-dreams-t-shirt` | Island Dreams T-Shirt | $35 |
| ☐ | `xci-island-dreams-island-dreams-swimsuit` | Island Dreams Swimsuit | $35 |
| ☐ | `xci-souvenir-shops-boat-charter-cap` | Boat Charter Cap | $30 |
| ☐ | `xci-souvenir-shops-boat-charter-swim-shorts` | Boat Charter Swim Shorts | $20 |
| ☐ | `xci-souvenir-shops-boat-charter-swimsuit` | Boat Charter Swimsuit | $35 |
| ☐ | `xci-souvenir-shops-boat-charter-t-shirt` | Boat Charter T-Shirt | $35 |
| ☐ | `xci-souvenir-shops-boat-charter-tank` | Boat Charter Tank | $32 |

## 7. Shops (0)

A photo of the shop front. Source: a shop tour video, or the shop's page on GTABase or GTA BOOM.

|  | Id | Shop | Kind | Where |
|-|-|-|-|-|

## 8. Cars and guns (9)

Source: GTABase, PowerPyx or gta6vehiclelist.com car pages, then a video frame. Police, taxi and scenery versions come last.

|  | Id | Name | Kind |
|-|-|-|-|
| ☐ | `d302` | Interstate ’99 Stockade Police | Vehicle; no stats published |
| ☐ | `d303` | Karin Vivanite Taxi | Van; Fourth generation Toyota Sienna (XL40); 4 seats; no stats published |
| ☐ | `d349` | Bravado ’95 Bison 900 Police | Vehicle; no stats published |
| ☐ | `d368` | Buckingham Air Ambulance Maverick | Emergency; Eurocopter AS350B; 4 seats; no stats published |
| ☐ | `d378` | Buckingham News Maverick | Helicopter; Eurocopter AS350B; 4 seats; no stats published |
| ☐ | `d391` | Decker Crake Police | Vehicle; no stats published |
| ☐ | `d452` | Karin Allander Taxi | SUV; Toyota RAV4 (5th Gen); 4 seats; no stats published |
| ☐ | `d542` | Rugger Rhode Police | Boat; Contender 39ST; no stats published |
| ☐ | `d597` | VCIA Metromule | Vehicle; no stats published |

## 10. Dress up (Emma OK'd PC use for this, 29 Dec 2026)

Done: 18 example looks in the private repo's `figures/` (items `du-fig-J`, `du-fig-L`). Next, so the figure shows her own picks: one body per character at max fitness, front-on, plus a see-through layer per piece that lines up with it.

- Canvas 600×1200 transparent WebP, character centred, top of head about y=60, soles about y=1160, same camera for every file of a pose.
- Body: item `du-body-<J|L>-max-<pose>`. Piece: item `du-<xci clothes id>-<J|L>-<pose>`, colour name in the caption. Whole-outfit cut-out: item `du-fit-<J|L>-<pose>`.
- Trial: pose 1, one body each and 2 or 3 pieces per slot (top, bottom, shoes, jacket, head, glasses), about 30 files.

## 9. Map sets

One photo per spot is the aim, most useful sets first. Print any set's spots, with ids and where to look, with `node tools/pc_photos.js <pics repo> <set>`. Long Road to 100's drawings are at `longroadto100.com/doodles/<name>.svg` (each guide page lists the names); check its terms first.

| Set | What | Spots with no photo | Photo should show | Source |
|-|-|-|-|-|
| `mu` | 1010 murals | 5 of 5 | The mural lined up from the mark, and the mark or door you go up by | KeenGamer, IGN, GTA BOOM or a 1010 murals video (private site) |
| `cd` | Collectible cards | 549 of 613 | The card where it sits, or its drawing | Long Road to 100 drawing per card |
| `cf` | Cocaine Flamingos | 62 of 128 | The flamingo and what's around it | Long Road to 100 drawing per flamingo |
| `uw` | Unique weapon pickups | 3 of 49 | The weapon where it lies | GTA BOOM or GTABase weapon page |
| `kt` | Kenton's treasures | 48 of 55 | The treasure and the wreck or landmark by it | Long Road to 100, then a treasure guide video |
| `ud` | Underwater finds and shipwrecks | 18 of 45 | The wreck or sight on the seabed | Dive-site guide video |
| `md` | Meditation spots | 1 of 11 | The mat and the view | Meditation guide video |
| `lw` | Luxury watches | 42 of 46 | The watch on its table or shelf | Watch-location video |
| `hp` | Hidden packages | 133 of 348 | The package and the room or landmark | Hidden-package video |
| `fs` | Safes | 121 of 313 | The safe and the door you go in by | Safe-code guide pages and videos |
| `sc` | Safe and door codes | 9 of 27 | The keypad and where the code is written | Safe-code guide pages and videos |
| `mt` | Meteorite fragments | 283 of 333 | The glowing rock and the landmark beside it | Meteorite video |
| `db` | Gold doubloons | 84 of 84 | The seabed spot | Doubloon video (low value: the metal detector finds them) |
| `mb` | Magazines and books | 147 of 151 | The magazine or book on its table | Magazine-location video |
| `cp` | Clothing pickups and playlists | 70 of 89 | The clothing where it lies | Free-clothes video |
| `sa` | Ahol street art | 33 of 114 | The poster or mural | Street-art video |
| `wp` | Free weapon pickups | 212 of 250 | The weapon where it lies | Weapon-location video |
| `so` | Standout cars | 322 of 403 | The car where it's parked | gta6bible or GTABase car page |
| `sj` | Stunts and jumps | 131 of 257 | The ramp from the run-up | Stunt-jump video |

Left off on purpose: how-to cards, radio and sound secrets, and map pins you don't hunt for (shops, buses, chargers, food, loot boxes).

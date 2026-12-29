# Photos to get on Emma's PC

*Made by `node tools/pc_photos.js <pics repo>` on 2026-12-29. Run it again after adding pictures: anything done drops off. Don't edit by hand.*

**233 photos in the named lists below**, then the big map sets at the end. Emma asked for this list on 29 Dec 2026 ("Make a list for all photos needed via pc for when I'm next there"). Emma never takes screenshots: Claude fetches these when the PC is on and the Claude desktop app is open.

| List | Photos |
|-|-|
| 1. WAiNK scans | 11 |
| 2. Secrets | 53 |
| 3. Encounters | 37 |
| 4. Finds | 16 |
| 5. Outfits, worn | 34 |
| 6. Clothes | 31 |
| 7. Shops | 19 |
| 8. Cars and guns | 32 |
| 9. Map sets (one photo per spot) | 3232 |

## How to work through it

1. Pull both repos on the PC. Do the lists in order: 1 is what Emma asked for, and inside each list Chapters 1 to 3 come first.
2. Save each picture into the private repo and add a `pics.json` row with `items: ["<id>"]`, a caption that says what to look for, and the page it came from. The picture then shows first on that card or pin.
3. Pictures from guide sites and ordinary YouTube videos go on the **private site only**. The public guide takes Rockstar's own pictures and CC BY video stills only (`docs/VIDEO-STILLS.md`).
4. Never use leaked footage: skip any frame with a cartoon mascot, "cyberleek", QR codes or developer text on it.
5. Check a site's robots.txt and terms before the first fetch. Sites that block tools stay blocked (`docs/SOURCES.md`).
6. Every 50 or so: `python3 tools/private_pics.py build <pics repo>`, check, push, deploy, then run this script again.

## 1. WAiNK scans (11)

Source: GTA BOOM shows a screenshot for each of the 108 stops, on four pages that start `gtaboom.com/gta-6-waink-locations-`: `mariana-county-fde6` (1 to 26), `vice-dale-county-dfd4` (27 to 64), `kelly-leonard-counties-fd76` (65 to 87), `lummox-county-f434` (88 to 108). Match by name. A few extra ones (QR codes, posters, the painted cat) aren't in those 108, so take a video frame. **Large Lure is stop 41.** Afterwards replace the weak pictures: Pelican Valley tower, sand vehicles, Wonder Whale, Fleeca Field.

|  | Id | Scan | What it looks like and where |
|-|-|-|-|
| ☐ | `ly:wn:-5338,3501` | "Help me, help you, help me" | On the table next to the entrance |
| ☐ | `ly:wn:-2357,-5520` | Dolores the Snake | After Chapter 1, under the stairs: Dolores the snake with her eggs. |
| ☐ | `ly:wn:-2021,3911` | QR Code (The Thirsty Wolf) | A QR code in the bathroom to scan with Waink. A message arrives after a moment, which may lead to more. |
| ☐ | `ly:wn:1493,74` | Pout Magazine | Scan the magazine at the top of the building in the balcony lounge to unlock a new makeup style of Lucia |
| ☐ | `ly:wn:-4085,-3023` | QR Code: Truth Seeker | Scan the barcode hanging up in the building. |
| ☐ | `ly:wn:-5711,6787` | Zombie Deer Tattoo (WAiNK) | In the abandoned real estate office (with a ledger you can read): a zombie deer tattoo to scan on the ground. |
| ☐ | `ly:wn:-6319,4084` | #NoFlushers Poster (church) | On the church bulletin board outside: a WAiNK code to scan. the No Flushers text you. |
| ☐ | `ly:wn:-4754,5467` | Frank's Waffies | WAiNK curiosity |
| ☐ | `ly:wn:-1869,-5342` | Cartoon Labrador | A Labrador doodled on with a marker pen, roaming around the house. Scan it with WAiNK. |
| ☐ | `ly:wn:-3814,-2660` | #NoFlushers | Scan it to get a small odd quest line. |
| ☐ | `ly:wn:-777,481` | The Vault Poster | Scan “THE VAULT” poster with WAiNK at the entrance of the club. |

## 2. Secrets (53)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list. Eggflag links the video behind most of them. The pictures thread already looked at the guide sites on 29 Dec and found nothing, so go straight to video for the older ones.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `e37` | The pilot, the yacht and the paraglider | Grassrivers wetlands, then open sea west of Bobcat Key | Ch 1 |
| ☐ | `e40` | The NPC who knows | Yellow house garage in northern Bellville, near Andy's vape delivery | Ch 1 |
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
| ☐ | `e131` | Vespucci Island garage keyboard | Home studio in the white house with an iron gate and red brick drive, Vespucci Island | Ch 1 |
| ☐ | `e132` | Terminator 2 gunman (one source: may not exist) | Hospital escape in Discharge Time, the last Chapter 1 mission | Ch 1 |
| ☐ | `e133` | Cornfield voice (one source: may not exist) | A cornfield north of Belville, at night | Ch 1 |
| ☐ | `e136` | Electric Fang arcade cabinet | Electric Fang Tattoo, Coral Avenue, Stockyard, Vice City (same building as the Hub Gallery). Ultimate Edition only | Ch 1 |
| ☐ | `e137` | Bluegrass weapons warehouse | Hangar with a big blue sliding door by the construction site under the railway bridge, Bluegrass (south of Vice City airport, north of Hamlet and… | Ch 1 |
| ☐ | `e139` | Stranger Things cave | A cave below the rocks by Manifest Canyon, Kelly County | Ch 1 |
| ☐ | `e140` | Back to the Future car (FLX PWRD Blista) | Outside the garage of the northernmost beachfront mansion on Flamingo Parkway, Waning Sands, Leonard County (just north of Vinewood Beach) | Ch 1 |
| ☐ | `e143` | CJ's house (Grove Street tribute) | Bush Court, a rounded dead end in western Hamlet, east of Boone Speedway with the prison to the north | Ch 1 |
| ☐ | `e144` | Gold boat in the Forbes Marine shed | Inside the Forbes Marine private boat warehouse, Waning Sands, Leonard County | Ch 1 |
| ☐ | `e145` | Rainbow watch (Crowex Octane Kaleidoscope) | The last island of Casanova Island, north-east Vice City: the fifth house along from the main road | Ch 1 |
| ☐ | `e148` | CONSUME neon signs | Panos Plaza, Vice City (neon signs around the plaza), at night | Ch 1 |
| ☐ | `e149` | The Vault stair messages (one source: may not exist) | The Vault nightclub, Downtown Vice City | Ch 1 |
| ☐ | `e150` | Batman figurines hatch (one source: may not exist) | An underwater hatch off the western-most island off the coast of Borrachero Sound, north of the Gulf of Leonida | Ch 1 |
| ☐ | `e151` | Three mystery payphones (one source: may not exist) | The woods of Mount Kalaga National Park: one near each of the three fire towers still standing (Stone Hills, Switchback and Kalaga) | Ch 1 |
| ☐ | `e39` | La Llorona | Six night roads in the north. Best one: Sassafras Road in Tallaloko, where it goes under the railway bridge, just north of Bret's shop | Ch 2 |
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
| ☐ | `e146` | President Russo pool flashback | The memorial plaque by the Lampedusa Hotel pool, Washington Beach, Vice Beach | Ch 3 |
| ☐ | `e152` | Niko Bellic's car (one source: may not exist) | A garage at a house in Belville, close to Andy's new place from Chapter 3 | Ch 3 |
| ☐ | `e138` | Niko Bellic cameo | Two cutscenes near the end of the story, in the Giorgio shipping job | Ch 5 |

## 3. Encounters (37)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list. Two long videos cover many at once: `2xg0XW2vEl0` (every random encounter) and `nry5ziEJA-Y` (Vice City).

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
| ☐ | `r150` | Your older self | Eager Beaver Express petrol station, Port Gellhorn | Ch 1 |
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
| ☐ | `r149` | Stressed Sahara courier | Beside her broken-down Sahara truck on a freeway; no fixed spot. Often seen near Yasmani's shop, or southbound between Little Cuba and Downtown at… | Ch 3 |
| ☐ | `r68` | Mistaken for the valet (one source: may not exist) | Front entrance of the Y hotel, Vice City, about halfway through Chapter 4 | Ch 4 |

## 4. Finds (16)

Try in this order: GTA BOOM (search the name), GTABase, then a video frame (gta6bible.com checks for humans: leave it alone). For video, search YouTube for `GTA 6` plus the name in the list.

|  | Id | What to get | Where it is in the game | Chapter |
|-|-|-|-|-|
| ☐ | `m3` | Glitter paint | Respray, then press D-pad up or down on a colour for glitter versions. Fine glitter and glitter flip at Stockyard Speedshop. | Ch 1 |
| ☐ | `m12` | Make a car tougher | Reinforced bumpers and bull bars aren't just looks: they raise Strength, so the car takes less damage when hit and hits harder when ramming. Watch… | Ch 1 |
| ☐ | `m13` | Tow hitch | Most cars that aren't sports or super cars can be given a tow hitch at a mod shop, for boat trailers and towing. It's the Ball Tow Hitch, $700,… | Ch 1 |
| ☐ | `c23` | Knife flights: Vice City (40) | Fly a plane between two towers with the wings vertical, then level out. Each counts as a stunt. After the first, the map lists them under… | Ch 1 |
| ☐ | `c24` | Tomás' photo | Home Sweet Home: after the fight in Jason's burning house, take the framed photo of Lucia's son from the small shelf just left of the front door… | Ch 1 |
| ☐ | `s10` | Donnie's aviators | Don Gone: on the shelf by the bathroom and bedroom doorway in Donnie's trailer, Key Lento. Pick them up before you leave, then claim them at your… | Ch 1 |
| ☐ | `p15` | Scuttlebutt Drive Garage (reward, one car) | Key Lento, behind the kayak business on Sunbelt. Reward for finishing all of Cal's fishing dares as Jason (the last is a cobia over 21 lb 1 oz:… | Ch 1 |
| ☐ | `c36` | Ahol street art (112) | Ahol's Geographies of Trash: 112 pieces of junk with painted eyes, in 11 sets: containers 15, cones 13, pallets 13, buckets 11, mattresses 10,… | Ch 1 |
| ☐ | `v53` | Ganado retro build (Ultimate) | Free retro version of Jason's '70 Ganado at Coastal Auto Care, Key Lento (Map Index, Vehicles, Mod Shops). Ask for it when you service the car with… | Ch 1 |
| ☐ | `g6` | Shotgun on the motel bed | In your room during Checking Out. Take it before leaving the room. | Ch 2 |
| ☐ | `g42` | Ambrosia motel pistol and safe 4242 | An open motel room by the car park at the top of Ambrosia: a pistol on the side, weed and cash. The man in the bathroom keeps repeating the safe… | Ch 2 |
| ☐ | `v36` | Emerus on a car transporter | On the bend by the Gellhorn sign near Gellhorn Raceway, on the back of a parked truck. Unhook it and drive off. It has a tracker, so keep moving if… | Ch 2 |
| ☐ | `s19` | Extra Sara's Salon styles (Ultimate) | A second set of hair and beard styles for both Jason and Lucia joins Sara's Unisex Salon in Hamlet from Chapter 2. The salon itself shows on the map… | Ch 2 |
| ☐ | `g24` | Photo/Shoot weapon variants | Reward from Photo/Shoot. | Ch 4 |
| ☐ | `g54` | DWNPLY's K17 | Headliners: once you've dealt with DWNPLY in the break room, choose to stay in the club. Head for the stage, go left through the door to the right… | Ch 4 |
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

## 6. Clothes (31)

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

## 7. Shops (19)

A photo of the shop front. Source: a shop tour video, or the shop's page on GTABase or GTA BOOM.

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
| ☐ | `xs5` | Cross My Heart | Tattoos | Crosstown, Vice-Dale |
| ☐ | `n16` | Black Eagle | Gun shop | Balsero, west Vice City, next to Griffin Shooting Range |
| ☐ | `o3` | Two Wheel Fury Motorsport | Mod shop | West of Southside |
| ☐ | `o11` | Dirt Merchants | Mod shop | South of Port Gellhorn |
| ☐ | `o14` | Ledford Motorcycle Workshop | Mod shop | Grayson shoreline |

## 8. Cars and guns (32)

Source: GTABase, PowerPyx or gta6vehiclelist.com car pages, then a video frame. Police, taxi and scenery versions come last.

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
| `cd` | Collectible cards | 555 of 613 | The card where it sits, or its drawing | Long Road to 100 drawing per card |
| `cf` | Cocaine Flamingos | 125 of 128 | The flamingo and what's around it | Long Road to 100 drawing per flamingo |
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

/* Healing, food, drink and equipment (11 Dec 2026, lane 2; HANDOFF §4 items 12-13 d and f).
   Data only, loaded by index.html with <script src> before the app code. Keep it plain data (CLAUDE.md).
   Facts in our own words. Sources: gta6bible consumables, a Steam consumables guide and a Steam equipment guide (11 Dec 2026),
   our own TIPS (Food, drink and sleep), gmtreks and a video title for the carry limit. u = single-source or unconfirmed part. */
/* CONS: {n name, g group, e what it does, p price, w where, u} */
const CONS = [
 {n:"Zombix", g:"heal", e:"The fastest heal: a big chunk of health at once, usable from the item wheel even mid-fight. Each dose in a row heals a little less.", p:"About $15", w:"Convenience and grocery stores, medicine cabinets, hideout shelves, parked ambulances and downed enemies.", u:"Carrying up to five is from one guide."},
 {n:"Adrenaline", g:"heal", e:"Not a heal: for a short time it pushes health, stamina and Focus past their maximum and you take less damage. Doses in a row do less.", p:"Not sold", w:"Loot from enemies and some missions; now and then in a drugstore.", u:"The drugstore part is from one guide."},
 {n:"Wall first aid kit", g:"heal", e:"Heals a good chunk on the spot. Can't be carried.", p:"Free", w:"Back rooms of stores, hideouts and mission buildings.", u:"One guide."},
 {n:"Body armour", g:"heal", e:"A blue bar that soaks bullets and blasts. It never refills by itself and doesn't raise your health. Shares a slot with the parachute.", p:"About $250 a vest (camo costs more)", w:"Any Ammu-Nation; free vests in police car trunks (open with the slim jim so no alarm goes off).", u:"Price and the trunk vests from one guide."},
 {n:"Protein shake", g:"food", e:"Heals a little and tops up stamina; drink one right after a workout so the next one comes round sooner.", p:"Free at home", w:"Jason's fridge and other safehouse fridges."},
 {n:"Protein bar", g:"food", e:"A short stamina lift; also speeds up workout recovery.", p:"Free at home", w:"Safehouse cupboards and gyms."},
 {n:"Coffee", g:"food", e:"A short Focus boost (one guide says stamina too).", p:"Free at home", w:"The safehouse coffee machine; cafes."},
 {n:"Apple, chips and snacks", g:"food", e:"Small health top-ups. A pink heart on the item means it heals; an orange heart adds a little above your normal maximum for a while.", p:"About $1 for an apple", w:"Cupboards, convenience stores and vending machines."},
 {n:"Gumball", g:"food", e:"A small health top-up.", p:"A few dollars", w:"Gumball machines and stores.", u:"One site lists it."},
 {n:"Sprunk and eCola", g:"drink", e:"Stamina.", p:"About $2", w:"Coolers and vending machines.", u:"One guide."},
 {n:"Sprunk Fuel and energy drinks", g:"drink", e:"A bigger stamina boost; energy drinks also help Focus.", p:"About $4", w:"Coolers, vending machines and convenience stores.", u:"One guide."},
 {n:"Raine water", g:"drink", e:"Stamina and Focus; doesn't heal.", p:"Free at home", w:"Jason's fridge.", u:"One guide."},
 {n:"Street food and fast food", g:"food", e:"Heals and gives a short buff, and you can eat while driving or running. Lots of fast food shows as weight gain after you sleep.", p:"A few dollars", w:"Over a hundred street carts (Map: Street food) and fast-food chains such as Burger Shot, Taco Bomb and Cluckin' Bell."},
 {n:"Cigarettes and cigars", g:"smoke", e:"A little Focus for a little health.", p:"A few dollars", w:"Liquor and convenience stores; vending machines in some clubs."},
 {n:"Alcohol", g:"smoke", e:"No healing. About three drinks in you blur, stagger and Focus drains faster; crashing drunk draws the police. Sleep clears it.", p:"Bar prices", w:"Bars, stores, and Patriot beer in Jason's fridge.", u:"The three-drink figure is from one guide."},
 {n:"Hunger", g:"rule", e:"Go too long without eating and a warning pops up: health stops coming back by itself and workouts give less until you eat.", p:"", w:""},
 {n:"Sleep, a shower, a pet", g:"rule", e:"Sleeping at a safehouse restores health and Focus and gives a stamina lift. A shower or sink wash, petting a dog or cat, and binning litter each give a little Focus.", p:"Free", w:"Safehouses and anywhere you meet a pet.", u:"Pets and bins from one guide."}];
const CONS_G = [["heal", "Healing and armour"], ["food", "Food"], ["drink", "Drinks"], ["smoke", "Smokes and alcohol"], ["rule", "How health comes back"]];
/* EQUIP: {n, ch first chapter, how, use, u}; the game lists these under Progress › Equipment */
const EQUIP = [
 {n:"Binoculars", ch:1, how:"Gone Fishing", use:"Scout ahead and study animals (100 studies count for 100%)."},
 {n:"Flashlight", ch:1, how:"Gone Fishing", use:"Light up dark rooms and caves."},
 {n:"Duffel bag", ch:1, how:"Lab Fees", use:"Comes out by itself when you pick up stolen goods."},
 {n:"Metal detector", ch:1, how:"Island Dreams", use:"Find buried treasure on the seabed: the light turns green as you get close."},
 {n:"Slim jim", ch:2, how:"Moses", use:"Open an ordinary locked car without breaking the window or setting off the alarm."},
 {n:"Pry bar", ch:3, how:"a Chapter 3 story mission", use:"Lever open crates that show the prompt."},
 {n:"Cut-off tool", ch:3, how:"a Chapter 3 story mission", use:"Cut padlocks, including SCOOP shipping containers. It's noisy."},
 {n:"Snap gun", ch:3, how:"a Chapter 3 side job", use:"Open some locked doors quietly, such as shop back doors."},
 {n:"Key cloner", ch:3, how:"a Chapter 3 story mission", use:"Unlock and start keyless cars."},
 {n:"Dye pack jammer", ch:3, how:"a Chapter 3 story mission", use:"Lets you keep marked bills from robberies."},
 {n:"Headphones", ch:1, how:"Buy at an electronics store", use:"Radio and podcasts on foot.", u:"One guide."},
 {n:"Masks", ch:1, how:"Story robberies; some Ammu-Nation stores sell them", use:"Hide your face during crimes.", u:"One guide."}];
/* the mission names behind the Chapter 3 rows, shown only once she browses Chapter 3 or later */
const EQUIP_M = {"Pry bar":"Meet the Heders", "Cut-off tool":"Meet the Heders", "Snap gun":"Yasmani's jewellery jobs", "Key cloner":"Clonin' Keys, Makin' GS", "Dye pack jammer":"Credit Check"};
const CARRY = [
 ["How many guns you carry", "Two handguns (hidden) and two long guns (on your back, so the police see them). The rest wait in your car's trunk; swap at the trunk.", "Two guides; the trunk size (one video says 8 long guns and 5 pistols) isn't confirmed."],
 ["Items wheel", "Hold L1 / LB for the loadout (binoculars, flashlight, metal detector); R1 / RB switches to items: Zombix, Adrenaline, masks, headphones, armour.", "One guide gives these buttons."],
 ["When you die", "You lose pocket cash, an unregistered stolen car, guns you didn't buy and any active food buff.", "One guide."]];

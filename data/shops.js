/* Gun shops, mod shops, Pay 'n' Spray and style shops.
   Data only, loaded by index.html with <script src> before the app code, so the app sees these names as globals.
   Keep it plain data: no references to the app's functions or state (st), or the page breaks. See CLAUDE.md. */
/* gun shops: [id, name, county, area, region, selection, unique variant] */
const SHOPS = [
 ["n1","Barrage Gun Supply","Mariana","Southwind, near Mile Zero Air Station","KY","Standard","Mossy Mediator"],
 ["n2","Chuck's Tackle & Shot","Mariana","Key Lento","KY","Limited","Mahi Nipper .38"],
 ["n3","Guns Aplenty!","Mariana","Watson Bay","GR","Hunting","Fincredible Laird 350"],
 ["n4","Richardson Hunting Supplies","Mariana","North Mariana County (exact shop unconfirmed)","GR","Standard","Shack Attack W-14"],
 ["n5","Woodhatch","Mariana","Capri","GR","Expanded","Woodhatch Longshot"],
 ["n6","Big Shots","Vice-Dale","Hamlet","GR","Expanded","The Silver 1922, Sand Storm ES9"],
 ["n7","Hamlet Traders","Vice-Dale","Hamlet","GR","Standard",""],
 ["n8","Phil's Ammu-Nation","Vice-Dale","Southside, south of the airport","GR","Expanded","Honky Tonk Mustang .357, Star Spangled 556"],
 ["n9","Tequesta Guns & Ammo","Vice-Dale","Tequesta, Vice City","VC","Standard","Moneymaker W-10"],
 ["n10","Vice City Firearms","Vice-Dale","Salton, Vice City","VC","Standard","Neon Sunset Type 9"],
 ["n11","Martez Empeños","Vice-Dale","Little Cuba, Vice City","VC","Standard","Little Cuba Hind"],
 ["n12","Jackson Firearms","Vice-Dale","West Vice City, near the Leonard County line (unconfirmed)","VC","Standard","Spangled Vatra"],
 ["n13","Vice City Gun & Pawn","Vice-Dale","Rockridge, Vice City","VC","Standard","Bruiser Super400"],
 ["n14","Pawn & Gun (Crosstown)","Vice-Dale","Crosstown, Vice City","VC","Standard",""],
 ["n15","Quickscope","Vice-Dale","Downtown, Vice City, opposite Kensinger Tower","VC","Standard","Rogue Alpha DRX"],
 ["n16","Black Eagle","Vice-Dale","Balsero, Vice City","VC","Expanded","Nite Raptor K17, Nitepower AZ1200"],
 ["n17","Zenon's Pawn Shop","Vice-Dale","La Perle, Vice City","VC","Standard","Backdoor Hobo"],
 ["n18","Iron & Oak","Vice-Dale","Stockyard, Vice City","VC","Expanded","Iron & Oak WCR-1, Dazzler DW-9"],
 ["n19","Prestige Firearms","Vice-Dale","North Ocean Beach, Vice Beach","VC","Expanded","Vice City Heathen"],
 ["n20","Tactical Outlet Guns","Leonard","Belville","LE","Standard","Watcher Pro Moreland 850"],
 ["n21","Pawn & Gun (Port Gellhorn)","Kelly","Port Gellhorn","PG","Standard","Basher Gorse 425"],
 ["n22","Gellhorn Outfitters","Kelly","Port Gellhorn","PG","Standard","Darknite Drifter"],
 ["n23","Biff's Gun Supply","Kelly","Ambrosia, near Lake Leonida","AM","Standard","Jack Sheepe H&L .38"],
 ["n24","Rusty Willis Jr. Hunting Supplies","Lummox","Lummox County","LX","Hunting","Firebreak SM-69"]
];
/* mod shops: [id, name, specialty, county, area, region, offers, ultimate] */
const MODS = [
 ["o1","Coastal Auto Care","Retro","Mariana","Southwest of Key Lento","KY","Performance parts and vintage-style looks",0],
 ["o2","Capri Classic","Muscle cars","Mariana","Capri, south of Tortoise Lake","GR","Performance parts and American muscle looks",0],
 ["o3","Two Wheel Fury Motorsport","Sports bikes","Vice-Dale","West of Southside","VC","Bike performance parts and track looks",0],
 ["o4","Euroform Automotive","Luxury cars","Vice-Dale","Little Cuba","VC","Performance parts and high-end looks",0],
 ["o5","Vice Auto Customs","Tuners","Vice-Dale","Southeast of Balsero, by Rockridge","VC","Performance parts and street-racing looks",0],
 ["o6","Lowballers Customs","Lowriders","Vice-Dale","South of Balsero, by Salton","VC","Custom rims and interiors for classic sedans",0],
 ["o7","Rideout Customs","Donks","Vice-Dale","Vice City","VC","Custom rims and interiors",1],
 ["o8","Vice Vinyl","Wraps and liveries","Vice-Dale","South of Stockyard, by Bayside","VC","Custom wraps and liveries",0],
 ["o9","Stockyard Speedshop","Hot rods","Vice-Dale","North of Stockyard","VC","Performance parts and old-school looks",0],
 ["o10","Whisler Motorsport","Racing cars","Kelly","Kelly County","PG","Performance parts and track looks",0],
 ["o11","Dirt Merchants","Dirt bikes","Kelly","South of Port Gellhorn","PG","Bike performance parts and all-terrain looks",0],
 ["o12","Wasteland Off-Road","Off-road","Kelly","North of Port Gellhorn","PG","Performance parts, all-terrain looks and snorkels",0],
 ["o13","One-Eyed Willie's Auto Shop","Off-road","Leonard","North of Lake Leonida","LE","Hand-painted liveries",1],
 ["o14","Ledford Motorcycle Workshop","Choppers","Lummox","Grayson shoreline","LX","Repairs, upgrades and looks for classic American bikes",0]
];
/* Pay 'n' Spray: [id, name, area, county, region] */
const PNS = [["ps1", "Pay 'n' Spray, Southwind", "Southwind", "Mariana", "KY"], ["ps2", "Pay 'n' Spray, Key Lento", "Key Lento", "Mariana", "KY"], ["ps3", "Pay 'n' Spray, Watson Bay", "Watson Bay", "Mariana", "GR"], ["ps4", "Pay 'n' Spray, Grassrivers", "Capri", "Mariana", "GR"], ["ps5", "Pay 'n' Spray, Hamlet", "Hamlet", "Vice-Dale", "VC"], ["ps6", "Pay 'n' Spray, Salton", "Peacock Bay", "Vice-Dale", "VC"], ["ps7", "Pay 'n' Spray, Balsero", "Salton", "Vice-Dale", "VC"], ["ps8", "Pay 'n' Spray, Downtown", "Downtown", "Vice-Dale", "VC"], ["ps9", "Pay 'n' Spray, La Perle", "Rockridge", "Vice-Dale", "VC"], ["ps10", "Pay 'n' Spray, Stockyard", "Stockyard", "Vice-Dale", "VC"], ["ps11", "Pay 'n' Spray, Ocean Beach", "Ocean Beach", "Vice-Dale", "VC"], ["ps12", "Pay 'n' Spray, Washington Beach", "Washington Beach", "Vice-Dale", "VC"], ["ps13", "Pay 'n' Spray, Waxman Island", "Waxman Island", "Vice-Dale", "VC"], ["ps14", "Pay 'n' Spray, West Vice-Dale", "West Vice-Dale County", "Vice-Dale", "VC"], ["ps15", "Pay 'n' Spray, Port Gellhorn", "Port Gellhorn", "Kelly", "PG"], ["ps16", "Pay 'n' Spray, Ambrosia", "Ambrosia", "Kelly", "PG"], ["ps17", "Pay 'n' Spray, Waning Sands", "Waning Sands", "Leonard", "LE"], ["ps18", "Pay 'n' Spray, Grayson", "Grayson", "Lummox", "LX"], ["ps19", "Pay 'n' Spray, Millport", "Millport", "Lummox", "LX"]];
/* style shops: [id, name, type, area, county, region, ultimate] */
const STY = [["ks1","Slinger","Clothes · Casual","Southside","Vice-Dale","VC",0],["ks2","Slinger","Clothes · Casual","Peacock Bay","Vice-Dale","VC",0],["ks3","Slinger","Clothes · Casual","Tequesta","Vice-Dale","VC",0],["ks4","Slinger","Clothes · Casual","Downtown","Vice-Dale","VC",0],["ks5","Suburban","Clothes · Casual","Downtown","Vice-Dale","VC",0],["ks6","Urban Legendz","Clothes · Casual","Crosstown","Vice-Dale","VC",0],["ks7","Drip Drops","Clothes · Casual","La Perle","Vice-Dale","VC",0],["ks8","Stock 305","Clothes · Casual","Stockyard","Vice-Dale","VC",1],["ks9","Slinger","Clothes · Casual","Decor District","Vice-Dale","VC",0],["ks10","This / That","Clothes · Casual","Decor District","Vice-Dale","VC",0],["ks11","Slinger","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks12","Mid","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks13","This / That","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks14","Mid","Clothes · Casual","Ocean Beach (second)","Vice-Dale","VC",0],["ks15","This / That","Clothes · Casual","Ocean Beach (second)","Vice-Dale","VC",0],["ks16","This / That","Clothes · Casual","Waning Sands","Leonard","LE",0],["ks17","Mid","Clothes · Casual","Waning Sands","Leonard","LE",0],["ks18","Alpha Sports","Clothes · Sportswear","Downtown","Vice-Dale","VC",0],["ks19","Endzone","Clothes · Sportswear","Downtown (Shoreline side)","Vice-Dale","VC",0],["ks20","Eris","Clothes · Sportswear","Downtown, by Sahara Arena (Shoreline)","Vice-Dale","VC",0],["ks21","Alpha Sports","Clothes · Sportswear","Ocean Beach, Ocean Drive end, by Larry's Lagoon","Vice-Dale","VC",0],["ks22","Endzone","Clothes · Sportswear","Ocean Beach, Thompson Avenue (south)","Vice-Dale","VC",0],["ks23","Alpha Sports","Clothes · Sportswear","Ocean Beach, Thompson Avenue","Vice-Dale","VC",0],["ks24","Endzone","Clothes · Sportswear","Ocean Beach (second)","Vice-Dale","VC",0],["ks25","Alpha Sports","Clothes · Sportswear","Ocean Beach (third)","Vice-Dale","VC",0],["ks26","Alpha Sports","Clothes · Sportswear","Ocean Beach (fourth)","Vice-Dale","VC",0],["ks27","Endzone","Clothes · Sportswear","Washington Beach","Vice-Dale","VC",0],["ks28","Alpha Sports","Clothes · Sportswear","Waning Sands","Leonard","LE",0],["ks29","Nola","Clothes · Formal","Capri","Mariana","GR",0],["ks30","Ferruccio Tucci","Clothes · Formal","Capri, near Nola","Mariana","GR",0],["ks31","Nola","Clothes · Formal","Peacock Bay","Vice-Dale","VC",0],["ks32","Nola","Clothes · Formal","Ocean Beach","Vice-Dale","VC",0],["ks33","Ferruccio Tucci","Clothes · Formal","Ocean Beach","Vice-Dale","VC",0],["ks34","Nola","Clothes · Formal","Ocean Beach (second)","Vice-Dale","VC",0],["ks35","Ferruccio Tucci","Clothes · Formal","Ocean Beach (second)","Vice-Dale","VC",0],["ks36","Nola","Clothes · Formal","Decor District","Vice-Dale","VC",0],["ks37","Ferruccio Tucci","Clothes · Formal","Decor District","Vice-Dale","VC",0],["ks38","Ferruccio Tucci","Clothes · Formal","Waning Sands","Leonard","LE",0],["ks39","Leroy's","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks40","The Wonder Whale","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks41","Billie's Key Lento Gift Shop","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks42","Key Lento Kahuna","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks43","Lost Mines Souvenirs","Clothes · Souvenir","Capri or Grassrivers (unconfirmed)","Mariana","GR",0],["ks44","Souvenir Shop","Clothes · Souvenir","Balsero","Vice-Dale","VC",0],["ks45","Dollar Domain","Clothes · Souvenir","Balsero","Vice-Dale","VC",0],["ks46","Little Cuba Souvenir Store","Clothes · Souvenir","Little Cuba","Vice-Dale","VC",0],["ks47","Telegraphe","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks48","Sea Swell Gifts","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks49","Starboard Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks50","Vice Style","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks51","Sunshine Sally's","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks52","Dock Ring Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks53","Coquina Box","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks54","Knick Knack Paddle Shack","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks55","Island Gifts","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks56","Washed Ashore Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks57","Coastal Souvenirs","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks58","De'luge Swimwear","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks59","Larry's Lagoon","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks60","Waves","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks61","Gifts A GoGo","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks62","Beach Please","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks63","Nifty Threads Island Wear","Clothes · Thrift","Key Lento","Mariana","KY",0],["ks64","Hamlet Thrift","Clothes · Thrift","Hamlet","Vice-Dale","VC",0],["ks65","Aline's Thrift Store","Clothes · Thrift","La Perle","Vice-Dale","VC",0],["ks66","Dr Froogal","Clothes · Thrift","Stockyard","Vice-Dale","VC",0],["ks67","Bargain World","Clothes · Thrift","Port Gellhorn, south side","Kelly","PG",0],["hs1","Barnacle Beauties","Hair · Unisex","Key Lento","Mariana","GR",0],["hs2","Lori Scott Hair & Beauty","Hair · Unisex","Watson Bay","Mariana","GR",0],["hs3","Hair By Clair","Hair · Beauty salon","","Mariana","GR",0],["hs4","Kurt's Barber Shop","Hair · Barber","Hamlet","Vice-Dale","VC",0],["hs5","Sara's Unisex Salon","Hair · Beauty salon","Hamlet","Vice-Dale","VC",1],["hs6","AU Courant","Hair · Unisex","Peacock Bay","Vice-Dale","VC",0],["hs7","Salon Pérez","Hair · Barber","Little Cuba","Vice-Dale","VC",0],["hs8","Bellissima Hair Salon","Hair · Unisex","Balsero","Vice-Dale","VC",0],["hs9","Salon Belle","Hair · Beauty salon","Rockridge","Vice-Dale","VC",0],["hs10","Fabiola's Unisex Salon","Hair · Beauty salon","Rockridge","Vice-Dale","VC",0],["hs11","Crosstown Cutz","Hair · Barber","Crosstown","Vice-Dale","VC",0],["hs12","Clip & Fade","Hair · Barber","Stockyard, next to Stock 305","Vice-Dale","VC",0],["hs13","Onyx Salon","Hair · Beauty salon","Decor District","Vice-Dale","VC",0],["hs14","Oomph!","Hair · Beauty salon","Washington Beach, Vice Beach","Vice-Dale","VC",0],["hs15","Gabriel Wexler","Hair · Beauty salon","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["hs16","A Better You","Hair · Beauty salon","Belville","Leonard","LE",0],["hs17","Pearl House Hair Salon","Hair · Unisex","Port Gellhorn","Kelly","PG",0],["hs18","Captain Starlings Barber Shop","Hair · Unisex","Ambrosia","Kelly","AM",0],["xs1","The Inked Mermaid","Tattoos · American traditional","Key Lento","Mariana","KY",0],["xs2","Layin' Ink","Tattoos · Black & grey","Hamlet","Vice-Dale","VC",0],["xs3","Dominion Ink","Tattoos · Anime","Downtown","Vice-Dale","VC",0],["xs4","Hyper Ink","Tattoos · Illustrative","Little Cuba","Vice-Dale","VC",0],["xs5","Cross My Heart","Tattoos · New school","Crosstown","Vice-Dale","VC",0],["xs6","Inkomplete Tattoo Co.","Tattoos · Old school","Rockridge","Vice-Dale","VC",0],["xs7","Twa Ponya Tattoo","Tattoos · Neo-traditional","La Perle","Vice-Dale","VC",0],["xs8","Electric Fang Tattoo","Tattoos · New school","Stockyard","Vice-Dale","VC",1],["xs9","Black Spot Tattoo","Tattoos · Geometric & blackwork","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["xs10","Blood Sugar Tattoo","Tattoos · Lettering","Ambrosia","Kelly","AM",0],["xs11","Freedom Tattoo","Tattoos · Stick & poke","Port Gellhorn","Kelly","PG",0]];
/* Shops, salons, mod shops and Pay 'n' Sprays are places, not story: Emma wants them findable at any chapter (4 Dec 2026). */
const SHOP_CH = {KY:1, GR:1, PG:1, LX:1, AM:1, VC:1, LE:1};
const FENCE_REG = ["KY","KY","PG","PG","VC","VC","VC"];
/* ===== Car builder data (5 Dec 2026). Numbers were read off Jason's '70 Ganado at Coastal Auto Care by guides
   (gta6motors.com, consolyte.gg, heistatlas.com, noobfeed.com); other cars may move differently, and prices can show 10% off.
   VPART key: [slot, name, full price (0 = not published), speed, acceleration, road handling, off-road, sure, note]
   sure: 2 = two guides agree, 1 = one guide, 0 = effect not published (counted as no change). ===== */
const VSLOT = [["kit","Pro build"],["engine","Engine"],["intake","Intake"],["trans","Transmission"],["boost","Boost"],["susp","Suspension"],["exhaust","Exhaust"],["spoiler","Spoiler"]];
const VPART = {
 pbs:["kit","Pro build: Standard",1535,0.1,0.1,0.3,-0.3,1,"needs a bank account"],
 pba:["kit","Pro build: Advanced",2730,0,0,0,0,0,"needs a bank account"],
 pbe:["kit","Pro build: Elite",0,0.1,0.2,0.3,-0.3,1],
 pbu:["kit","Pro build: Ultimate Edition",0,0.2,0.2,0,0,1,"free with the Ultimate Edition","ue"],
 e1:["engine","Engine upgrade stage 1",900,0,0,0,0,0],
 e2:["engine","Engine upgrade stage 2",1800,0.6,0.6,0,0,1],
 in1:["intake","Exposed pan filter",700,0.1,0.1,0,0,1],
 in2:["intake","Exposed air filter",750,0,0,0,0,0],
 in3:["intake","Classic square air filter",775,0,0,0,0,0],
 in4:["intake","Pill-shaped air filter",720,0,0,0,0,0,"another guide saw $800"],
 t1:["trans","Transmission level 1",600,0,0,0,0,0],
 t2:["trans","Transmission level 2",1500,0,0.2,0,0,1],
 nos:["boost","Nitrous boost",5000,0.3,0.3,0,0,1,"needs a bank account; another guide reads +0.4 acceleration"],
 tur:["boost","Turbocharger",0,0,0,0,0,0,"on modern cars such as the Sultan"],
 sup:["boost","Supercharger",0,0,0,0,0,0,"on modern cars such as the Sultan"],
 lo:["susp","Lowered suspension kit",750,0.1,0.1,0.3,-0.3,2,"best on roads"],
 hi:["susp","Raised suspension kit",600,-0.1,-0.1,-0.4,0.2,2,"best off-road"],
 ex:["exhaust","Side exhaust pipes",280,0.1,0.1,0,0,1],
 sp1:["spoiler","Small spoiler",385,0,0,0,0,0,"some spoilers help handling on some cars"],
 sp2:["spoiler","Custom wing",790,0,0,0,0,0,"some spoilers help handling on some cars"]
};
/* parts a guide has seen in that vehicle's own menu; other vehicles get their type's usual slots, marked as a guess */
const VKIT = {
 d24:{kit:["pbs","pba","pbe","pbu"], engine:["e1","e2"], intake:["in1","in2","in3","in4"], trans:["t1","t2"], boost:["nos"], susp:["lo","hi"], exhaust:["ex"], spoiler:["sp1","sp2"]},
 d19:{engine:["e1","e2"], trans:["t1","t2"], boost:["nos","tur","sup"], susp:["lo","hi"]}
};
const VKIT_CLS = {car:{engine:["e1","e2"], trans:["t1","t2"], boost:["nos"], susp:["lo","hi"], spoiler:["sp1","sp2"]}, bike:{engine:["e1","e2"], trans:["t1","t2"]}};
/* where a vehicle's own numbers differ from the Ganado's: [speed, acceleration, road, off-road] */
const VEFF = {d19:{e2:[0.4,0.8,0,0]}};
/* mod shops that specialise in each type (MODS ids), and per-vehicle picks where the type isn't enough */
const VSHOPC = {super:["o4","o10","o5"], sports:["o5","o4","o10"], muscle:["o2","o9"], classic:["o1","o9","o6"], offroad:["o12","o13"], bike:["o3","o11","o14"], boat:[]};
const VSHOPV = {d24:["o1","o13"], d19:["o5","o8"], d15:["o9","o1"], d14:["o6","o1"], d12:["o6","o2"], d13:["o6","o2"], d20:["o6","o1"], d21:["o11"], d22:["o3"]};

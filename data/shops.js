/* Gun shops, mod shops, Pay 'n' Spray and style shops.
   Data only, loaded by index.html with <script src> before the app code, so the app sees these names as globals.
   Keep it plain data: no references to the app's functions or state (st), or the page breaks. See CLAUDE.md. */
/* Good to know for shops, salons and looks (shown as a box on the pin sheet, salon/shop sheet and look sheet; the same box finds already have).
   GOOD[key] = {who, when, buy, keep, miss, tip}: key is a shop/salon branch id (n1, s12...), the shop or salon NAME exactly as listed, or a look id (lkJc-...).
   Every field is optional, one short plain sentence in UK English, no HTML. who = Jason, Lucia or both; when = chapter or opening condition; buy = what it sells and price band;
   keep = whether purchases stay (clothes and hair stay; say if not); miss = what is gone and after which chapter, or leave out; tip = one useful thing. Single-source facts end "(one source)". */
const GOOD = {
 "Slinger":{"buy": "Denim and everyday casual: jeans, tees, jackets and shoes.", "tip": "Prices seen: Jeans about $148, trucker jacket $150, graphic tees $60 (one guide); whole Slinger Apparel outfits $320 Jason, $359 Lucia (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Suburban":{"buy": "Streetwear.", "tip": "Prices seen: Cargos $80, joggers and hoodies $155–175, Lucia's dresses up to $329 (one guide); a whole Suburban Fit $289 Jason, $310 Lucia (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Urban Legendz":{"buy": "Streetwear.", "tip": "Prices seen: About $43–$75 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Drip Drops":{"buy": "Streetwear.", "tip": "Prices seen: About $32–$165 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Stock 305":{"buy": "Skate shop: current streetwear, trainers and accessories.", "tip": "Prices seen: About $55–$1,600, the dearest streetwear: Lucia's ZKEE cut-out mini dress $1,350, Jason's Crome outfit $1,400 (two guides agree).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both", "when": "Only open with the Ultimate Edition (one source)."},
 "This / That":{"buy": "Casual boutique: everyday clothes, shoes and accessories.", "tip": "Prices seen: Long-sleeve Cuban shirt $210, Lucia's black blazer $360, plain tees and tanks about $70 (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Mid":{"buy": "Plain everyday casual wear, shoes and accessories.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Alpha Sports":{"buy": "Athletic wear: tracksuits, shorts, tops.", "tip": "Prices seen: Track shorts $30, Heat tees $40, low-top trainers about $50–$57, Eris Rook 1 Highs $210 (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Endzone":{"buy": "Athletic wear.", "tip": "Prices seen: About $39–$415; the dearest is a jersey and track pants set at $415 (two guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Eris":{"buy": "Branded sportswear over several floors, by Sahara Arena.", "tip": "Prices seen: About $40–$140 a piece; sets like sports bra and sweatpants $265 or a jersey and shorts $325 (guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Nola":{"buy": "Dressy wear: suits, dress shirts, jackets, trousers and dresses (one guide calls it clubwear).", "tip": "Prices seen: About $70–$4,249; Nola Finery, the whole outfit, is $4,249, the dearest set (two guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Ferruccio Tucci":{"buy": "High-end designer formal wear: suits, dress shirts, jackets, trousers and dresses.", "tip": "Prices seen: About $180–$3,295: logo tees $180, loafers $755, heels $925–$1,695, a fitted suit with shoes (Ferruccio Tucci Finery) $2,899 and needs a bank account (two guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Leroy's":{"buy": "Souvenir and beach wear: summer clothes, caps and sunglasses.", "tip": "Prices seen: About $21–$46 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "The Wonder Whale":{"buy": "Colourful souvenir shop in the Key Lento artists' village: summer clothes and accessories.", "tip": "Prices seen: About $17–$50 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Billie's Key Lento Gift Shop":{"buy": "Roadside souvenir shop: summer and beach wear.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Key Lento Kahuna":{"buy": "Tropical shirts, caps, sunglasses and Leonida merchandise. (one source)", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Lost Mines Souvenirs":{"buy": "Quirky roadside souvenir shop: summer clothes and accessories.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Souvenir Shop":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Dollar Domain":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Little Cuba Souvenir Store":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Telegraphe":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Sea Swell Gifts":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Starboard Souvenirs":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Vice Style":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Sunshine Sally's":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Dock Ring Souvenirs":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Coquina Box":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Knick Knack Paddle Shack":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Island Gifts":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Washed Ashore Souvenirs":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Coastal Souvenirs":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "De'luge Swimwear":{"buy": "Swimwear and smart beachwear, at the pricey end.", "tip": "Prices seen: Up to about $8,400, the dearest clothes logged (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Larry's Lagoon":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Waves":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Gifts A GoGo":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Beach Please":{"buy": "Souvenir and beach wear: tees, caps, sunglasses and Leonida merchandise.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Nifty Threads Island Wear":{"buy": "Cheap casual: flannel shirts, cargo shorts, jeans, jackets and graphic tees.", "tip": "Prices seen: About $8–$55: flannels $22–$27, jungle jackets $29–$34 (two guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Hamlet Thrift":{"buy": "Second-hand and vintage, cheap.", "tip": "Prices seen: About $12–$109 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Aline's Thrift Store":{"buy": "Second-hand and vintage, cheap.", "tip": "Prices seen: About $38–$93 (one players' price list).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Dr Froogal":{"buy": "Vintage clothes, shoes and accessories at bargain prices.", "tip": "Prices seen: Cheapest pieces logged: a dollar-print bucket hat $22 (Lucia), a crew-neck tank $27 (Jason) (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Bargain World":{"buy": "Cheap vintage: tees, track shorts, jackets, dresses.", "tip": "Prices seen: The cheapest in the game, about $5–$33: tees $6–$11, shorts $5–$9, jackets about $28, slip dresses $22–$30 (two guides).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Flip Flop House":{"buy": "Cheap sandals, trainers and beach accessories.", "tip": "Prices seen: Canvas low-tops up to about $100 (one guide).", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Callus":{"buy": "High-end shoes: dress shoes, boots and sandals.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "WHS":{"buy": "Discount trainers, boots and sandals.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "Podium Sports":{"buy": "Trainers and sports accessories.", "keep": "Clothes you buy stay in your wardrobe.", "who": "Both"},
 "n1":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Mossy Mediator (a special version)."},
 "n2":{"buy": "Limited selection of guns, mods and ammo.", "tip": "Sells Mahi Nipper .38 (a special version)."},
 "n3":{"buy": "Hunting selection of guns, mods and ammo.", "tip": "Sells Fincredible Laird 350 (a special version)."},
 "n4":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Shack Attack W-14 (a special version)."},
 "n5":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells Woodhatch Longshot (a special version)."},
 "n6":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells The Silver 1922, Sand Storm ES9 (special versions)."},
 "n7":{"buy": "Standard selection of guns, mods and ammo."},
 "n8":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells Honky Tonk Mustang .357, Star Spangled 556 (special versions)."},
 "n9":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Moneymaker W-10 (a special version)."},
 "n10":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Neon Sunset Type 9 (a special version)."},
 "n11":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Little Cuba Hind (a special version)."},
 "n12":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Spangled Vatra (a special version)."},
 "n13":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Bruiser Super400 (a special version)."},
 "n14":{"buy": "Standard selection of guns, mods and ammo."},
 "n15":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Rogue Alpha DRX (a special version)."},
 "n16":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells Nite Raptor K17, Nitepower AZ1200 (special versions)."},
 "n17":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Backdoor Hobo (a special version)."},
 "n18":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells Iron & Oak WCR-1, Dazzler DW-9 (special versions)."},
 "n19":{"buy": "Expanded selection of guns, mods and ammo.", "tip": "Sells Vice City Heathen (a special version)."},
 "n20":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Watcher Pro Moreland 850 (a special version)."},
 "n21":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Basher Gorse 425 (a special version)."},
 "n22":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Darknite Drifter (a special version)."},
 "n23":{"buy": "Standard selection of guns, mods and ammo.", "tip": "Sells Jack Sheepe H&L .38 (a special version)."},
 "n24":{"buy": "Hunting selection of guns, mods and ammo.", "tip": "Sells Firebreak SM-69 (a special version)."},
 "o1":{"buy": "Performance parts and vintage-style looks.", "tip": "Specialty: retro."},
 "o2":{"buy": "Performance parts and American muscle looks.", "tip": "Specialty: muscle cars."},
 "o3":{"buy": "Bike performance parts and track looks.", "tip": "Specialty: sports bikes."},
 "o4":{"buy": "Performance parts and high-end looks.", "tip": "Specialty: luxury cars."},
 "o5":{"buy": "Performance parts and street-racing looks.", "tip": "Specialty: tuners."},
 "o6":{"buy": "Custom rims and interiors for classic sedans.", "tip": "Specialty: lowriders."},
 "o7":{"buy": "Custom rims and interiors.", "tip": "Specialty: donks.", "when": "Ultimate Edition only (one source)."},
 "o8":{"buy": "Custom wraps and liveries.", "tip": "Specialty: wraps and liveries."},
 "o9":{"buy": "Performance parts and old-school looks.", "tip": "Specialty: hot rods."},
 "o10":{"buy": "Performance parts and track looks.", "tip": "Specialty: racing cars."},
 "o11":{"buy": "Bike performance parts and all-terrain looks.", "tip": "Specialty: dirt bikes."},
 "o12":{"buy": "Performance parts, all-terrain looks and snorkels.", "tip": "Specialty: off-road."},
 "o13":{"buy": "Hand-painted liveries.", "tip": "Specialty: off-road.", "when": "Ultimate Edition only (one source)."},
 "o14":{"buy": "Repairs, upgrades and looks for classic American bikes.", "tip": "Specialty: choppers."},
 "ps1":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps2":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps3":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps4":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps5":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps6":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps7":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps8":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps9":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps10":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps11":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps12":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps13":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps14":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps15":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps16":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps17":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps18":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "ps19":{"buy": "Repairs and resprays; a new colour helps shake police recognition."},
 "xs1":{"buy": "The first studio you can reach (Key Lento, Chapter 1) and the biggest menu logged, 65–73 designs."},
 "xs2":{"buy": "Black and grey work: skulls, reapers, roses and crime imagery."},
 "xs3":{"buy": "Anime designs and the dearest tattoos guides have seen: Sky Battle on the back ($14,700, one guide), Bubblegum Power ($13,500, Jason) and Blossoming Snake ($10,280, Lucia)."},
 "xs4":{"buy": "Illustrative designs, from about $70 to $12,285, for example Grim Monkey ($890) and Candled Skull ($1,470), both Jason."},
 "xs5":{"buy": "New school designs, north of Panos Plaza."},
 "xs6":{"buy": "Old school designs (skulls, roses, daggers, pin-ups), about $95 to $9,700; the top one is Fatalitas, a back piece for Jason."},
 "xs7":{"buy": "Neo-traditional designs such as Medusa and Koi: about 130 designs (65 each) from $50 to $8,600, and the longest piercing menu (22)."},
 "xs8":{"buy": "Ultimate Edition: 50+ designs by the art collective FAILE."},
 "xs9":{"buy": "Geometric and blackwork, from fine-line pieces such as Flower Line ($210, Lucia) up to a $14,500 Floral Mandala (one guide); Lucia's Flowering Blackout ($6,700) and Sunburst Pattern ($6,200) sit in between."},
 "xs10":{"buy": "Lettering in English, Spanish and Latin, about $520 to $4,220, for example Love Will Be There ($1,610, Jason) and Ni Permiso, Ni Perdón ($370, Lucia)."},
 "xs11":{"buy": "Stick and poke, the cheaper end: standard designs from $50 (Sparkles, Lucia)."},
 "hs1":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both"},
 "hs2":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both"},
 "hs3":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs4":{"buy": "Barber shop (hair and facial hair).", "keep": "Hairstyles stay until you change them."},
 "hs5":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs6":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both"},
 "hs7":{"buy": "Barber shop (hair and facial hair).", "keep": "Hairstyles stay until you change them."},
 "hs8":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both"},
 "hs9":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs10":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs11":{"buy": "Barber shop (hair and facial hair).", "keep": "Hairstyles stay until you change them."},
 "hs12":{"buy": "Barber shop (hair and facial hair).", "keep": "Hairstyles stay until you change them."},
 "hs13":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs14":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs15":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs16":{"buy": "Beauty salon (hair and makeup).", "keep": "Hairstyles stay until you change them."},
 "hs17":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both", "when": "Chapter 2: New Look sends Lucia here.", "tip": "Previews are free; the cheapest cut (about $52) completes New Look."},
 "hs18":{"buy": "Unisex hair salon.", "keep": "Hairstyles stay until you change them.", "who": "Both"}
};
/* gun shops: [id, name, county, area, region, selection, unique variant] */
const SHOPS = [
 ["n1","Barrage Gun Supply","Mariana","Southwind, near Mile Zero Air Station","KY","Standard","Mossy Mediator"],
 ["n2","Chuck's Tackle & Shot","Mariana","Key Lento","KY","Limited","Mahi Nipper .38"],
 ["n3","Guns Aplenty!","Mariana","Watson Bay","GR","Hunting","Fincredible Laird 350"],
 ["n4","Richardson Hunting Supplies","Mariana","North Mariana County, next to the Gator Shack","GR","Standard","Shack Attack W-14"],
 ["n5","Woodhatch","Mariana","Capri","GR","Expanded","Woodhatch Longshot"],
 ["n6","Big Shots","Vice-Dale","Hamlet","GR","Expanded","The Silver 1922, Sand Storm ES9"],
 ["n7","Hamlet Traders","Vice-Dale","Hamlet, beside the LTD gas station","GR","Standard",""],
 ["n8","Phil's Ammu-Nation","Vice-Dale","Southside, south of the airport","GR","Expanded","Honky Tonk Mustang .357, Star Spangled 556"],
 ["n9","Tequesta Guns & Ammo","Vice-Dale","Tequesta, Vice City, near Los Bollos","VC","Standard","Moneymaker W-10"],
 ["n10","Vice City Firearms","Vice-Dale","Salton, Vice City","VC","Standard","Neon Sunset Type 9"],
 ["n11","Martez Empeños","Vice-Dale","Little Cuba, Vice City","VC","Standard","Little Cuba Hind"],
 ["n12","Jackson Firearms","Vice-Dale","Balsero, Vice City","VC","Standard","Spangled Vatra"],
 ["n13","Vice City Gun & Pawn","Vice-Dale","Rockridge, Vice City","VC","Standard","Bruiser Super400"],
 ["n14","Pawn & Gun (Crosstown)","Vice-Dale","Crosstown, Vice City, next to the Globe Oil gas station","VC","Standard",""],
 ["n15","Quickscope","Vice-Dale","Downtown, Vice City, opposite Kensinger Tower","VC","Standard","Rogue Alpha DRX"],
 ["n16","Black Eagle","Vice-Dale","Balsero, west Vice City, next to Griffin Shooting Range","VC","Expanded","Nite Raptor K17, Nitepower AZ1200"],
 ["n17","Zenon's Pawn Shop","Vice-Dale","La Perle, Vice City","VC","Standard","Backdoor Hobo"],
 ["n18","Iron & Oak","Vice-Dale","Stockyard, Vice City","VC","Expanded","Iron & Oak WCR-1, Dazzler DW-9"],
 ["n19","Prestige Firearms","Vice-Dale","North Ocean Beach, Vice Beach, beside a bank, near Mamma Cita's Cafe","VC","Expanded","Vice City Heathen"],
 ["n20","Tactical Outlet Guns","Leonard","Belville","LE","Standard","Watcher Pro Moreland 850"],
 ["n21","Pawn & Gun (Port Gellhorn)","Kelly","Port Gellhorn","PG","Standard","Basher Gorse 425"],
 ["n22","Gellhorn Outfitters","Kelly","Port Gellhorn","PG","Standard","Darknite Drifter"],
 ["n23","Biff's Gun Supply","Kelly","Ambrosia, near Lake Leonida, by Vortex & Percy's General Store and the Old Goliath tree","AM","Standard","Jack Sheepe H&L .38"],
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
/* ks68-ks84: the 17 shoe shops, from Open GTA 6 Map (CC BY 4.0), added 5 Dec 2026 */
const STY = [["ks1","Slinger","Clothes · Casual","Southside","Vice-Dale","VC",0],["ks2","Slinger","Clothes · Casual","Peacock Bay","Vice-Dale","VC",0],["ks3","Slinger","Clothes · Casual","Tequesta","Vice-Dale","VC",0],["ks4","Slinger","Clothes · Casual","Downtown","Vice-Dale","VC",0],["ks5","Suburban","Clothes · Casual","Downtown","Vice-Dale","VC",0],["ks6","Urban Legendz","Clothes · Casual","Crosstown","Vice-Dale","VC",0],["ks7","Drip Drops","Clothes · Casual","La Perle","Vice-Dale","VC",0],["ks8","Stock 305","Clothes · Casual","Stockyard","Vice-Dale","VC",1],["ks9","Slinger","Clothes · Casual","Decor District","Vice-Dale","VC",0],["ks10","This / That","Clothes · Casual","Decor District","Vice-Dale","VC",0],["ks11","Slinger","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks12","Mid","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks13","This / That","Clothes · Casual","Ocean Beach","Vice-Dale","VC",0],["ks14","Mid","Clothes · Casual","Ocean Beach (second)","Vice-Dale","VC",0],["ks15","This / That","Clothes · Casual","Ocean Beach (second)","Vice-Dale","VC",0],["ks16","This / That","Clothes · Casual","Waning Sands","Leonard","LE",0],["ks17","Mid","Clothes · Casual","Waning Sands","Leonard","LE",0],["ks18","Alpha Sports","Clothes · Sportswear","Downtown","Vice-Dale","VC",0],["ks19","Endzone","Clothes · Sportswear","Downtown (Shoreline side)","Vice-Dale","VC",0],["ks20","Eris","Clothes · Sportswear","Downtown, by Sahara Arena (Shoreline)","Vice-Dale","VC",0],["ks21","Alpha Sports","Clothes · Sportswear","Ocean Beach, Ocean Drive end, by Larry's Lagoon","Vice-Dale","VC",0],["ks22","Endzone","Clothes · Sportswear","Ocean Beach, Thompson Avenue (south)","Vice-Dale","VC",0],["ks23","Alpha Sports","Clothes · Sportswear","Ocean Beach, Thompson Avenue","Vice-Dale","VC",0],["ks24","Endzone","Clothes · Sportswear","Ocean Beach (second)","Vice-Dale","VC",0],["ks25","Alpha Sports","Clothes · Sportswear","Ocean Beach (third)","Vice-Dale","VC",0],["ks26","Alpha Sports","Clothes · Sportswear","Ocean Beach (fourth)","Vice-Dale","VC",0],["ks27","Endzone","Clothes · Sportswear","Washington Beach","Vice-Dale","VC",0],["ks28","Alpha Sports","Clothes · Sportswear","Waning Sands","Leonard","LE",0],["ks29","Nola","Clothes · Formal","Capri","Mariana","GR",0],["ks30","Ferruccio Tucci","Clothes · Formal","Capri, near Nola","Mariana","GR",0],["ks31","Nola","Clothes · Formal","Peacock Bay","Vice-Dale","VC",0],["ks32","Nola","Clothes · Formal","Ocean Beach","Vice-Dale","VC",0],["ks33","Ferruccio Tucci","Clothes · Formal","Ocean Beach","Vice-Dale","VC",0],["ks34","Nola","Clothes · Formal","Ocean Beach (second)","Vice-Dale","VC",0],["ks35","Ferruccio Tucci","Clothes · Formal","Ocean Beach (second)","Vice-Dale","VC",0],["ks36","Nola","Clothes · Formal","Decor District","Vice-Dale","VC",0],["ks37","Ferruccio Tucci","Clothes · Formal","Decor District","Vice-Dale","VC",0],["ks38","Ferruccio Tucci","Clothes · Formal","Waning Sands","Leonard","LE",0],["ks39","Leroy's","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks40","The Wonder Whale","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks41","Billie's Key Lento Gift Shop","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks42","Key Lento Kahuna","Clothes · Souvenir","Key Lento","Mariana","KY",0],["ks43","Lost Mines Souvenirs","Clothes · Souvenir","Capri or Grassrivers (unconfirmed)","Mariana","GR",0],["ks44","Souvenir Shop","Clothes · Souvenir","Balsero","Vice-Dale","VC",0],["ks45","Dollar Domain","Clothes · Souvenir","Balsero","Vice-Dale","VC",0],["ks46","Little Cuba Souvenir Store","Clothes · Souvenir","Little Cuba","Vice-Dale","VC",0],["ks47","Telegraphe","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks48","Sea Swell Gifts","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks49","Starboard Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks50","Vice Style","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks51","Sunshine Sally's","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks52","Dock Ring Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks53","Coquina Box","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks54","Knick Knack Paddle Shack","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks55","Island Gifts","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks56","Washed Ashore Souvenirs","Clothes · Souvenir","Downtown waterfront, Shoreline Market","Vice-Dale","VC",0],["ks57","Coastal Souvenirs","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks58","De'luge Swimwear","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks59","Larry's Lagoon","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks60","Waves","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks61","Gifts A GoGo","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks62","Beach Please","Clothes · Souvenir","Ocean Beach","Vice-Dale","VC",0],["ks63","Nifty Threads Island Wear","Clothes · Thrift","Key Lento","Mariana","KY",0],["ks64","Hamlet Thrift","Clothes · Thrift","Hamlet","Vice-Dale","VC",0],["ks65","Aline's Thrift Store","Clothes · Thrift","La Perle","Vice-Dale","VC",0],["ks66","Dr Froogal","Clothes · Thrift","Stockyard","Vice-Dale","VC",0],["ks67","Bargain World","Clothes · Thrift","Port Gellhorn, south side","Kelly","PG",0],["hs1","Barnacle Beauties","Hair · Unisex","Key Lento","Mariana","GR",0],["hs2","Lori Scott Hair & Beauty","Hair · Unisex","Watson Bay","Mariana","GR",0],["hs3","Hair By Clair","Hair · Beauty salon","","Mariana","GR",0],["hs4","Kurt's Barber Shop","Hair · Barber","Hamlet","Vice-Dale","VC",0],["hs5","Sara's Unisex Salon","Hair · Beauty salon","Hamlet","Vice-Dale","VC",1],["hs6","AU Courant","Hair · Unisex","Peacock Bay, by Bodega De Mora","Vice-Dale","VC",0],["hs7","Salon Pérez","Hair · Barber","Little Cuba, next to Safia Restaurant","Vice-Dale","VC",0],["hs8","Bellissima Hair Salon","Hair · Unisex","Balsero","Vice-Dale","VC",0],["hs9","Salon Belle","Hair · Beauty salon","Rockridge, by Rico's Convenience Store","Vice-Dale","VC",0],["hs10","Fabiola's Unisex Salon","Hair · Beauty salon","Rockridge","Vice-Dale","VC",0],["hs11","Crosstown Cutz","Hair · Barber","Crosstown, next to Urban Legendz (clothes)","Vice-Dale","VC",0],["hs12","Clip & Fade","Hair · Barber","Stockyard, next to Stock 305","Vice-Dale","VC",0],["hs13","Onyx Salon","Hair · Beauty salon","Decor District","Vice-Dale","VC",0],["hs14","Oomph!","Hair · Beauty salon","Washington Beach, Vice Beach, at the Y Hotel by its fitness club","Vice-Dale","VC",0],["hs15","Gabriel Wexler","Hair · Beauty salon","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["hs16","A Better You","Hair · Beauty salon","Belville, next to Brilliant Cuts jewellers","Leonard","LE",0],["hs17","Pearl House Hair Salon","Hair · Unisex","Port Gellhorn","Kelly","PG",0],["hs18","Captain Starlings Barber Shop","Hair · Unisex","Ambrosia, near Blood Sugar Tattoo and the Shorefront bank","Kelly","AM",0],["xs1","The Inked Mermaid","Tattoos · American traditional","Key Lento","Mariana","KY",0],["xs2","Layin' Ink","Tattoos · Black & grey","Hamlet","Vice-Dale","VC",0],["xs3","Dominion Ink","Tattoos · Anime","Downtown","Vice-Dale","VC",0],["xs4","Hyper Ink","Tattoos · Illustrative","Little Cuba","Vice-Dale","VC",0],["xs5","Cross My Heart","Tattoos · New school","Crosstown","Vice-Dale","VC",0],["xs6","Inkomplete Tattoo Co.","Tattoos · Old school","Rockridge","Vice-Dale","VC",0],["xs7","Twa Ponya Tattoo","Tattoos · Neo-traditional","La Perle","Vice-Dale","VC",0],["xs8","Electric Fang Tattoo","Tattoos · New school","Stockyard","Vice-Dale","VC",1],["xs9","Black Spot Tattoo","Tattoos · Geometric & blackwork","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["xs10","Blood Sugar Tattoo","Tattoos · Lettering","Ambrosia","Kelly","AM",0],["xs11","Freedom Tattoo","Tattoos · Stick & poke","Port Gellhorn","Kelly","PG",0],["ks68","Flip Flop House","Clothes · Beachwear shoes","Key Lento","Mariana","KY",0],["ks69","Callus","Clothes · High-end shoes","Capri","Mariana","GR",0],["ks70","WHS","Clothes · Discount shoes","Downtown","Vice-Dale","VC",0],["ks71","Podium Sports","Clothes · Sportswear shoes","Downtown","Vice-Dale","VC",0],["ks72","WHS","Clothes · Discount shoes","Downtown (second)","Vice-Dale","VC",0],["ks73","Callus","Clothes · High-end shoes","Decor District","Vice-Dale","VC",0],["ks74","Callus","Clothes · High-end shoes","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["ks75","Podium Sports","Clothes · Sportswear shoes","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["ks76","WHS","Clothes · Discount shoes","Ocean Beach, Vice Beach","Vice-Dale","VC",0],["ks77","Callus","Clothes · High-end shoes","Ocean Beach (second), Vice Beach","Vice-Dale","VC",0],["ks78","Podium Sports","Clothes · Sportswear shoes","Ocean Beach (second), Vice Beach","Vice-Dale","VC",0],["ks79","Podium Sports","Clothes · Sportswear shoes","Waning Sands","Leonard","LE",0],["ks80","Callus","Clothes · High-end shoes","Waning Sands","Leonard","LE",0],["ks81","WHS","Clothes · Discount shoes","Port Gellhorn","Kelly","PG",0],["ks82","WHS","Clothes · Discount shoes","Little Cuba","Vice-Dale","VC",0],["ks83","Podium Sports","Clothes · Sportswear shoes","Tequesta","Vice-Dale","VC",0],["ks84","Podium Sports","Clothes · Sportswear shoes","Southside","Vice-Dale","VC",0]];
/* Shops, salons, mod shops and Pay 'n' Sprays are places, not story: Emma wants them findable at any chapter (4 Dec 2026). */
/* ===== What each clothes brand and tattoo studio sells (lane 2, 6 Dec 2026). Facts only, in our own words, cross-checked across
   The Tab (25 Nov), GameLeap, PowerPyx, gamerblurb, GTA Boom (GTA Fits), KeenGamer, Timesaver, RankedBoost and The Droid Guy (5–6 Dec).
   Every branch of one brand carries the same stock (PowerPyx, GTA Boom), so one visit per brand shows its range.
   STYD: brand name (as in STY) → [what it sells, prices seen ("" = none published), oneSource (1 = only one guide so far)].
   STYD prices (7 Dec 2026): gta6gps.com's players' price list (23 Nov), Game8's brand pages, games.gg's outfit guide, a YouTube clothing guide (H4HZp07DYDc,
   description and transcript), gtavl.com, cutscenewire, and MeowDB facts seen in search results (not fetched); "two guides" where two agree.
   TATS: studio id (STY xs) → [what stands out, oneSource]. 7 Dec 2026: counts and price ranges from tech4gamers, leonipedia, howtovideogame, playgta6.co.uk,
   bloxodes, bo3.gg and MeowDB facts seen in search results only (not fetched); a range is the lowest and highest price guides have logged, not a full menu. Shown on the shop sheet once lane 1 wires it. ===== */
const STYD = {
 "Slinger":["Denim and everyday casual: jeans, tees, jackets and shoes. The most branches of any brand, all in Vice City.","Jeans about $148, trucker jacket $150, graphic tees $60 (one guide); whole Slinger Apparel outfits $320 Jason, $359 Lucia (one guide)",0],
 "This / That":["Casual boutique: everyday clothes, shoes and accessories.","Long-sleeve Cuban shirt $210, Lucia's black blazer $360, plain tees and tanks about $70 (one guide)",0],
 "Mid":["Plain everyday casual wear, shoes and accessories.","",0],
 "Suburban":["Streetwear.","Cargos $80, joggers and hoodies $155–175, Lucia's dresses up to $329 (one guide); a whole Suburban Fit $289 Jason, $310 Lucia (one guide)",0],
 "Urban Legendz":["Streetwear.","About $43–$75 (one players' price list)",0],
 "Drip Drops":["Streetwear.","About $32–$165 (one players' price list)",0],
 "Stock 305":["Skate shop: current streetwear, trainers and accessories. Ultimate Edition only.","About $55–$1,600, the dearest streetwear: Lucia's ZKEE cut-out mini dress $1,350, Jason's Crome outfit $1,400 (two guides agree)",0],
 "Alpha Sports":["Athletic wear: tracksuits, shorts, tops.","Track shorts $30, Heat tees $40, low-top trainers about $50–$57, Eris Rook 1 Highs $210 (one guide)",0],
 "Endzone":["Athletic wear.","About $39–$415; the dearest is a jersey and track pants set at $415 (two guides)",0],
 "Eris":["Branded sportswear over several floors, by Sahara Arena.","About $40–$140 a piece; sets like sports bra and sweatpants $265 or a jersey and shorts $325 (guides)",0],
 "Nola":["Dressy wear: suits, dress shirts, jackets, trousers and dresses (one guide calls it clubwear).","About $70–$4,249; Nola Finery, the whole outfit, is $4,249, the dearest set (two guides)",0],
 "Ferruccio Tucci":["High-end designer formal wear: suits, dress shirts, jackets, trousers and dresses.","About $180–$3,295: logo tees $180, loafers $755, heels $925–$1,695, a fitted suit with shoes (Ferruccio Tucci Finery) $2,899 and needs a bank account (two guides)",0],
 "De'luge Swimwear":["Swimwear and smart beachwear, at the pricey end.","Up to about $8,400, the dearest clothes logged (one guide)",0],
 "Leroy's":["Souvenir and beach wear: summer clothes, caps and sunglasses.","About $21–$46 (one players' price list)",0],
 "The Wonder Whale":["Colourful souvenir shop in the Key Lento artists' village: summer clothes and accessories.","About $17–$50 (one players' price list)",0],
 "Billie's Key Lento Gift Shop":["Roadside souvenir shop: summer and beach wear.","",0],
 "Key Lento Kahuna":["Tropical shirts, caps, sunglasses and Leonida merchandise.","",1],
 "Lost Mines Souvenirs":["Quirky roadside souvenir shop: summer clothes and accessories.","",0],
 "Nifty Threads Island Wear":["Cheap casual: flannel shirts, cargo shorts, jeans, jackets and graphic tees.","About $8–$55: flannels $22–$27, jungle jackets $29–$34 (two guides)",0],
 "Hamlet Thrift":["Second-hand and vintage, cheap.","About $12–$109 (one players' price list)",0],
 "Aline's Thrift Store":["Second-hand and vintage, cheap.","About $38–$93 (one players' price list)",0],
 "Dr Froogal":["Vintage clothes, shoes and accessories at bargain prices.","Cheapest pieces logged: a dollar-print bucket hat $22 (Lucia), a crew-neck tank $27 (Jason) (one guide)",0],
 "Bargain World":["Cheap vintage: tees, track shorts, jackets, dresses. The only clothes shop in Port Gellhorn.","The cheapest in the game, about $5–$33: tees $6–$11, shorts $5–$9, jackets about $28, slip dresses $22–$30 (two guides)",0],
 "Callus":["High-end shoes: dress shoes, boots and sandals.","",0],
 "WHS":["Discount trainers, boots and sandals.","",0],
 "Podium Sports":["Trainers and sports accessories.","",0],
 "Flip Flop House":["Cheap sandals, trainers and beach accessories.","Canvas low-tops up to about $100 (one guide)",0]
};
/* STYL: where to see a brand's whole rack with prices, colours and pictures, until the app has its own catalogue (lane looks, 7 Dec 2026):
   [Game8 store page, GTA Town store page]. Both list every piece they've logged by price; links only, nothing copied. */
const STYL = {
 "Slinger":["https://game8.co/games/GTA-6/archives/640491", "https://gtatown.com/style/stores/slinger"],
 "This / That":["https://game8.co/games/GTA-6/archives/640543", "https://gtatown.com/style/stores/this-that"],
 "Mid":["https://game8.co/games/GTA-6/archives/640563", "https://gtatown.com/style/stores/mid"],
 "Suburban":["https://game8.co/games/GTA-6/archives/640746", "https://gtatown.com/style/stores/suburban"],
 "Urban Legendz":["https://game8.co/games/GTA-6/archives/640748", "https://gtatown.com/style/stores/urban-legendz"],
 "Drip Drops":["https://game8.co/games/GTA-6/archives/640743", "https://gtatown.com/style/stores/drip-drops"],
 "Stock 305":["", "https://gtatown.com/style/stores/stock-305"],
 "Alpha Sports":["https://game8.co/games/GTA-6/archives/640583", "https://gtatown.com/style/stores/alpha-sports"],
 "Endzone":["https://game8.co/games/GTA-6/archives/640571", "https://gtatown.com/style/stores/endzone"],
 "Eris":["https://game8.co/games/GTA-6/archives/640739", "https://gtatown.com/style/stores/eris"],
 "Nola":["https://game8.co/games/GTA-6/archives/640585", "https://gtatown.com/style/stores/nola"],
 "Ferruccio Tucci":["https://game8.co/games/GTA-6/archives/640659", "https://gtatown.com/style/stores/ferruccio-tucci"],
 "De'luge Swimwear":["https://game8.co/games/GTA-6/archives/644836", "https://gtatown.com/style/stores/de-luge-swimwear"],
 "Leroy's":["https://game8.co/games/GTA-6/archives/644838", "https://gtatown.com/style/stores/leroy-s"],
 "The Wonder Whale":["https://game8.co/games/GTA-6/archives/644839", "https://gtatown.com/style/stores/wonder-whale"],
 "Key Lento Kahuna":["https://game8.co/games/GTA-6/archives/644837", ""],
 "Nifty Threads Island Wear":["https://game8.co/games/GTA-6/archives/644448", "https://gtatown.com/style/stores/nifty-threads-island-wear"],
 "Hamlet Thrift":["https://game8.co/games/GTA-6/archives/644770", "https://gtatown.com/style/stores/hamlet-thrift"],
 "Aline's Thrift Store":["https://game8.co/games/GTA-6/archives/644771", "https://gtatown.com/style/stores/aline-s-thrift-store"],
 "Dr Froogal":["https://game8.co/games/GTA-6/archives/644772", "https://gtatown.com/style/stores/dr-froogal"],
 "Bargain World":["https://game8.co/games/GTA-6/archives/644773", "https://gtatown.com/style/stores/bargain-world"],
 "WHS":["https://game8.co/games/GTA-6/archives/640667", ""],
 "Flip Flop House":["https://game8.co/games/GTA-6/archives/640752", ""]
};
/* Souvenir rows not named above share this line: summer tees, caps, sunglasses and Leonida merchandise (The Tab, gamerblurb). */
const STYD_SOUV = "Souvenir and beach wear: summer tees, caps, sunglasses and Leonida merchandise. Prices seen about $12–$68, for example a Vice City sweatshirt about $65 and a raffia Panama hat $59.";
const TATS = {
 xs1:["The first studio you can reach (Key Lento, Chapter 1) and the biggest menu logged, 65–73 designs. Prices run from a small Anchor at $53 (the cheapest in the game) to Battle Royale, a back piece at $8,120. The Rose costs $195 outline, $365 shaded, $675 in colour.",0],
 xs2:["Black and grey work: skulls, reapers, roses and crime imagery. About 26 designs (14 Jason, 12 Lucia), roughly $450 to $7,560, for example Skulls & Web on the neck ($820, Jason) and Shackled Rose ($570, Lucia).",0],
 xs3:["Anime designs and the dearest tattoos guides have seen: Sky Battle on the back ($14,700, one guide), Bubblegum Power ($13,500, Jason) and Blossoming Snake ($10,280, Lucia). Guides differ on how it compares with Freedom Tattoo: about 10% cheaper, or the same price for its standard designs. Also sells grills (gold sets from about $1,260) and piercings.",0],
 xs4:["Illustrative designs, from about $70 to $12,285, for example Grim Monkey ($890) and Candled Skull ($1,470), both Jason.",1],
 xs5:["New school designs, north of Panos Plaza. Small pieces from $180 (Double Dollars, Jason).",1],
 xs6:["Old school designs (skulls, roses, daggers, pin-ups), about $95 to $9,700; the top one is Fatalitas, a back piece for Jason. Also sells grills.",0],
 xs7:["Neo-traditional designs such as Medusa and Koi: about 130 designs (65 each) from $50 to $8,600, and the longest piercing menu (22). Its Souvenirs tab holds story-linked designs that open as you play.",0],
 xs8:["Ultimate Edition: 50+ designs by the art collective FAILE. Winged Skeletons is the one true matching pair: the same back piece on both menus, $4,580 each.",0],
 xs9:["Geometric and blackwork, from fine-line pieces such as Flower Line ($210, Lucia) up to a $14,500 Floral Mandala (one guide); Lucia's Flowering Blackout ($6,700) and Sunburst Pattern ($6,200) sit in between. Also sells grills.",0],
 xs10:["Lettering in English, Spanish and Latin, about $520 to $4,220, for example Love Will Be There ($1,610, Jason) and Ni Permiso, Ni Perdón ($370, Lucia). Guides saw the matching hand tattoos scene here (see the Matching hand tattoos secret).",1],
 xs11:["Stick and poke, the cheaper end: standard designs from $50 (Sparkles, Lucia). Guides' top prices differ ($2,000 to $6,315). Rose, Spider, Eastern Dragon and Barbed Wire are on both Jason's and Lucia's menus, so you can match them. Piercings on five spots, $45 to $890; those are the prices in Your look.",1]
};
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
 e1:["engine","Engine upgrade stage 1",900,0,0,0,0,0,"on the Sultan about 4% more top speed (gameta)"],
 e2:["engine","Engine upgrade stage 2",1800,0.6,0.6,0,0,1,"on the Sultan about 8% more top speed (gameta)"],
 e3:["engine","Engine upgrade stage 3",0,0,0,0,0,0,"on the Sultan about 12% more top speed (gameta); rating change not published"],
 e4:["engine","Engine upgrade stage 4",0,0,0,0,0,0,"on the Sultan about 16% more top speed (gameta); rating change not published"],
 in1:["intake","Exposed pan filter",700,0.1,0.1,0,0,1],
 in2:["intake","Exposed air filter",750,0,0,0,0,0],
 in3:["intake","Classic square air filter",775,0,0,0,0,0],
 in4:["intake","Pill-shaped air filter",720,0,0,0,0,0,"another guide saw $800"],
 t1:["trans","Transmission level 1",600,0,0,0,0,0],
 t2:["trans","Transmission level 2",1500,0,0.2,0,0,1,"on the Sultan: quicker gear changes and about 2% more top speed (gameta)"],
 t3:["trans","Transmission level 3",0,0,0,0,0,0,"on the Sultan: fastest gear changes and about 4% more top speed (gameta); rating change not published"],
 ind1:["intake","Induction option 1",0,0,0,0,0,0,"on the Sultan about 10% more torque (gameta)"],
 ind2:["intake","Induction option 2",0,0,0,0,0,0,"on the Sultan about 15% more torque (gameta)"],
 ind3:["intake","Induction option 3",0,0,0,0,0,0,"on the Sultan about 35% more torque (gameta)"],
 nos:["boost","Nitrous boost",5000,0.3,0.3,0,0,1,"needs a bank account; another guide reads +0.4 acceleration"],
 tur:["boost","Turbocharger",0,0,0,0,0,0,"on modern cars such as the Sultan"],
 sup:["boost","Supercharger",0,0,0,0,0,0,"on modern cars such as the Sultan"],
 lo:["susp","Lowered suspension kit",750,0.1,0.1,0.3,-0.3,2,"best on roads"],
 hi:["susp","Raised suspension kit",600,-0.1,-0.1,-0.4,0.2,2,"best off-road"],
 ex:["exhaust","Side exhaust pipes",280,0.1,0.1,0,0,1],
 sp1:["spoiler","Small spoiler",385,0,0,0,0,0,"some spoilers help handling on some cars"],
 sp2:["spoiler","Custom wing",790,0,0,0,0,0,"some spoilers help handling on some cars"]
};
/* MODMENU: everything in a mod shop's menu, tab by tab (lane looks, 7 Dec 2026): [tab, row, what it does or looks like, price text, oneSource].
   Facts in our own words from consolyte.gg (19 Nov, read on Jason's Ganado), gtaboss.gg (20 Nov), gtaviceguides.com (19 Nov), rankedboost.com (24 Nov)
   and allthings.how (23 Nov); prices are what those guides saw on one car, so yours can differ a little. oneSource 1 = only one guide so far. */
const MODMENU = [
 ["Pro Builds","Full kits","A ready-made look plus parts in one purchase, in the shop's own style (Retro, Off-Road, Street Racing, Luxury, Muscle and so on) at Standard, Advanced and Elite levels. Advanced and Elite need a bank account.","About $1,500 (Standard) to $13,300 (an Elite off-road build); one guide saw an Elite build at $25,200",0],
 ["Pro Builds","Wheel kits","Ready-made wheel and suspension sets.","From $250 (Stock Calibration)",1],
 ["Cosmetics","Respray","Paint colour in groups (Recommended, Black, Gray, White, Red, Blue, Green, Pink). The finish sets the price: Gloss, Smooth Gloss, Solid Satin, Solid Metallic, Satin Metallic, Pearlescent, Flip, Brushed Metal and Chrome. Some colours carry an Exclusive tag. While a story mission asks for a respray, the gloss colours are free.","Gloss $400, Solid Metallic $825; one guide: Smooth Gloss $475, Solid Satin $600, Satin Metallic $1,100, Pearlescent $3,800, Flip $4,900, Brushed Metal $6,800, Chrome $10,000",0],
 ["Cosmetics","Customizable liveries","Stripes and designs you colour yourself, such as a retro striped set or the Street Raider.","From about $750 to $1,000",1],
 ["Cosmetics","Curated liveries and wraps","Finished artist designs (Hoxxoh and Denial among them) and full wraps, all marked Exclusive. Vice Vinyl in Stockyard has the most; some standout cars unlock their own livery here when you drive them in.","$4,250 to $6,000",1],
 ["Cosmetics","Plates","Plate style; the Leonida plate is standard.","",0],
 ["Cosmetics","Clean-up","Remove the livery and stickers, or restore a worn finish.","Remove $50, restore $185",0],
 ["Bodywork","Body parts","Bumpers and overriders (rear bumper guards), lettering, spoilers and wings, side exhausts, hood materials (eight, including forged carbon), lights (seven headlight colours, three front tints) and, on pickups, a coated bed. What's offered depends on the car.","Overriders $190, side exhausts $280, spoilers $385 to $790, LED headlights $135, coated bed $170; one guide: hoods $1,150 to $1,780",0],
 ["Performance","Engine","Four stages; each adds top speed and acceleration. The bonnet opens so you can see it.","Stage 1 $900, stage 2 $1,800",0],
 ["Performance","Intakes","Air filters (five on the Ganado) or induction kits on modern cars; small speed gains.","$700 to $800",0],
 ["Performance","Transmission","Quicker gear changes; pairs with engine upgrades.","Level 1 $600, level 2 $1,500",0],
 ["Performance","Boost","Nitrous on older cars (fire it with L3), turbo or supercharger on modern ones. Needs a bank account.","Nitrous $5,000",0],
 ["Wheels","Rims and tyres","Rim styles (over 20, many Exclusive, price rises a little with size), tyres with a choice of sidewall decals, and suspension: lowered for roads, raised for off-road.","Tyres from $360, rims $650 to $1,745 (one guide); lowered $750, raised $600",0],
 ["Interior","Interior","Steering wheel (nine on the Ganado), seats (six types), upholstery colour and layout, and leather or cloth.","Steering wheel about $150, seats about $450, upholstery $125 to $215, full cloth $475",1],
 ["Pay 'n' Spray","Repair and respray","Not a mod shop: it repairs, resprays to lose the police (only when you have heat) and registers cars.","Repair $100 to $725 depending on damage; one guide: respray $100",0]
];
/* parts a guide has seen in that vehicle's own menu; other vehicles get their type's usual slots, marked as a guess */
const VKIT = {
 d24:{kit:["pbs","pba","pbe","pbu"], engine:["e1","e2"], intake:["in1","in2","in3","in4"], trans:["t1","t2"], boost:["nos"], susp:["lo","hi"], exhaust:["ex"], spoiler:["sp1","sp2"]},
 d19:{engine:["e1","e2","e3","e4"], intake:["ind1","ind2","ind3"], trans:["t1","t2","t3"], boost:["nos","tur","sup"], susp:["lo","hi"]}
};
const VKIT_CLS = {car:{engine:["e1","e2"], trans:["t1","t2"], boost:["nos"], susp:["lo","hi"], spoiler:["sp1","sp2"]}, bike:{engine:["e1","e2"], trans:["t1","t2"]}};
/* where a vehicle's own numbers differ from the Ganado's: [speed, acceleration, road, off-road] */
const VEFF = {d19:{e2:[0.4,0.8,0,0]}};
/* mod shops that specialise in each type (MODS ids), and per-vehicle picks where the type isn't enough */
const VSHOPC = {super:["o4","o10","o5"], sports:["o5","o4","o10"], muscle:["o2","o9"], coupe:["o5","o4"], sedan:["o5","o6"], suv:["o12","o4"], offroad:["o12","o13"], pickup:["o12","o13"], van:["o1"], classic:["o1","o9","o6"], bike:["o3","o11","o14"], boat:[]};
/* the game names a specialist mod shop type for each vehicle (VINFO in weapons.js, from Rock Paper Shotgun's class guides); these are the shops of that type */
const VSPEC = {"Tuner":["o5"], "Luxury":["o4"], "Muscle":["o2","o9"], "Off-road":["o12","o13"], "Donk":["o7"], "Lowrider":["o6"], "Hot rod":["o9"], "Sports bike":["o3"], "Dirt bike":["o11"], "Chopper":["o14"]};
const VSHOPV = {d24:["o1","o13"], d19:["o5","o8"], d15:["o9","o1"], d14:["o6","o1"], d12:["o6","o2"], d13:["o6","o2"], d20:["o6","o1"], d21:["o11"], d22:["o3"]};
/* NAMEAL: other spellings in card text → an indexed name or an item id, so they link (REVIEW-3 #1; lane 2, 6 Dec 2026).
   Left out on purpose: Anthony's Auto Repair (a card you pick up, not a place), Snap Gun (a tool), Mega Mart, Leonida Auto World, McClane Garage and Watkins Auto Parts (no pin or linkable item yet), "Supply & Demand" (a trophy). */
const NAMEAL = {"TWA Ponya Tattoo":"Twa Ponya Tattoo", "Zenon's Pawn":"Zenon's Pawn Shop", "Starlet Motel":"Starlet Motel Sign", "Big Day Motel":"g21", "Sunlite Motel":"g20", "Hog Stars Garage":"g34", "Nova Auto Junkyard":"g32", "Bonita Court Garage":"p7"};

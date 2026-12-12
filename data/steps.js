/* Step places for multi-stop quests and side jobs (research lane, 9 Dec 2026).
   STEPS[key] = {ch, who, name, pts: [[label, place, src], ...]} in play order.
   key: a SIDE quest id (sq<chapter>-<index>, as in WALK/QPINS) or a WALKM mission name.
   place: [x, y, r] in game coordinates, copied from a pin already in the app (r as on that pin, 0 = exact, 30-80 = spot, 100+ = rough area; Freddie uses his bunker car pin widened to 80 for the compound),
          or a place-name string where no pin exists yet (match it to GPL by name before drawing).
   src: "pin" (an existing app map pin), "gpl" (GPL place), "start" (the side-quest start layer, rough), "name" (not pinned yet), "ogm" (Open GTA 6 Map place, converted to game coordinates; r 300+ = the area only, the exact stop isn't marked).
        A trailing " 1g" means the stop rests on one guide. Wording is our own, from the quest cards in missions.js. */
var STEPS = {
 "sq2-1": {ch:2, who:"E", name:"Moses: Steal Vehicles for Moses", pts:[
  ["1. Declasse Yosemite 1500 on a tow truck, Bastion St", [-6858,3766,40], "pin"],
  ["2. Karin Futo in a dock garage, Draper Island", [-7670,4678,40], "pin"],
  ["3. Annis Hellion in a driveway, Orchard Ave", [-6502,2851,40], "pin"],
  ["4. BF Bandito with the off-roaders, Buckskin Swamp", [-3510,1786,40], "pin"],
  ["5. Declasse Vamos in a locked garage (code 2727), north-east of Grayson", [-5069,7066,40], "pin"],
  ["6. Western Nightblade in the biker compound, Ambrosia", [-3027,3962,40], "pin"],
  ["Hand each one in at Moses' shop (Watkins Auto Parts)", [-6433,3276,0], "pin"],
  ["Collect Moses' Sultan from the shop", [-6433,3276,0], "pin"]]},
 "sq2-3": {ch:2, who:"E", name:"Wyman: Find Cars for Wyman (Ultimate Edition)", pts:[
  ["Meet Wyman outside your room, Starlet Motel", "Starlet Motel Sign", "gpl"],
  ["Thrillbillies at the Mud Club", [-4007,4756,0], "start"],
  ["Collect the Dominator Buggy, Paradise Garage", "Paradise Garage", "gpl"],
  ["Transgressor wreck 1: trailer park off Tanglewood Lane", [-6510,3761,40], "pin"],
  ["Transgressor wreck 2: shed by the blue house, Gellhorn Ave", [-6426,4354,40], "pin"],
  ["Transgressor wreck 3: hut behind Dirt Merchants, south tip of town", [-6430,2706,40], "pin"],
  ["Riata wreck 1: under a house on stilts, Key Lento", [-2793,-6202,40], "pin"],
  ["Riata wreck 2: carport at the end of the road, Southwind", [-6275,-6412,40], "pin"],
  ["Riata wreck 3: behind the old gas station, Old Fort Rd", [-2585,-4520,40], "pin"],
  ["Mamba GT wreck 1: farm garage north of the state prison", [-4976,2402,40], "pin"],
  ["Mamba GT wreck 2: grey garage door, Ambrosia alley", [-2624,4095,40], "pin"],
  ["Mamba GT wreck 3: under the broken bridge, north Moreau", [-3412,8348,40], "pin"],
  ["Mamba GT wreck 4: in the pond by the Mud Club dirt track", [-3874,4662,40], "pin"],
  ["Ch 3 · Kit Car wreck 1: Willie's Service Center garage, Salton", [-1422,-552,40], "pin"],
  ["Ch 3 · Kit Car wreck 2: gated garage, north Casanova Island", [840,1383,40], "pin"],
  ["Ch 3 · Kit Car wreck 3: SCOOP container, Wild Hog Point (needs the Cut-Off Tool)", [-7753,3167,40], "pin"],
  ["Ch 3 · Kit Car wreck 4: behind Donnie's Auto Repair, Watson Bay", [-4954,-3437,40], "pin"],
  ["Ch 3 · Kit Car wreck 5: mansion garage, north-west Capri", [-7433,598,40], "pin"],
  ["Collect each rebuilt car at Wyman's World Auto Salvage", "Wyman's World Auto Salvage", "name"]]},
 "Get Shirley's Rum": {ch:1, who:"J", name:"Shirley: rum, then the scooter", pts:[
  ["Buy rum at Three Sheets Liquor", [-2477,-5974,40], "ogm"],
  ["Take it back to Shirley", [-2291,-5526,40], "ogm"],
  ["Steal the Scooter: Peggy's scooter by the stairs across the water", "Peggy's House", "gpl"],
  ["Ride it back and park it inside Shirley's gate", [-2290,-5529,40], "pin"]]},
 "Check Out McKittrick Farm (Kyle 1)": {ch:2, who:"E", name:"Kyle: farm, chemicals, Buddy?", pts:[
  ["Kyle's flyer by the Starlet Motel reception", "Starlet Motel Sign", "gpl"],
  ["Airstrip and crop duster, McKittrick Farm", [-4040,4061,100], "start"],
  ["Collect Chemicals: the biker compound, Leonard County", [-1212,3763,250], "start"],
  ["Park the van in the farm barn", [-4040,4061,100], "start"],
  ["Ch 3 · Buddy?: back to the farm", [-4040,4061,100], "start"]]},
 "Thrillbillies (Billy 1)": {ch:2, who:"E", name:"Billy: Mud Club, armoured van, Mall Rats, Impaler, Hometown Heroes", pts:[
  ["Thrillbillies at the Mud Club", [-4007,4756,0], "start"],
  ["Twist Wrist, Smash, Grab: marker just north of Avery Pawn", [-6269,3904,250], "start"],
  ["Ch 3 · Mall Rats, Ocean Beach", [1811,76,250], "start"],
  ["Ch 3 · The Impaler: Ambrosia police impound", "Ambrosia Police Department", "gpl"],
  ["Ch 3 · Hometown Heroes: meet at the Mud Club", [-4007,4756,0], "start"],
  ["Ch 3 · Hometown Heroes: chase into Ambrosia Raceway Park", "Ambrosia Raceway Park", "gpl"]]},
 "sq0-1": {ch:1, who:"E", name:"Freddie: Retest Freddie's Defenses", pts:[
  ["Compound on the north shore of Lake Leonida: in through the tunnel under the orange container (east side)", [-2441,5426,80], "pin"],
  ["Talk on the intercom by the bunker door", [-2441,5426,80], "pin"],
  ["After his text: up the water tower in the north-east corner, then the bunker door", [-2441,5426,80], "pin"]]},
 "sq1-2": {ch:1, who:"J", name:"Cal: Catch a Bigger Fish", pts:[
  ["Fishing circle in Gambit Bay, west of Key Lento by the Shoeless Keys", [-2781,-5238,400], "ogm"]]},
 "Join a Street Race (Yago 1)": {ch:3, who:"J", name:"Yago: four street races", pts:[
  ["Join a Street Race: the Salton meetup", [-1320,-286,250], "start"],
  ["Bumper to Bumper: the restaurant, Little Cuba", [-1166,145,250], "start"],
  ["Race Against Yago, Salton (timed, missable)", [-1314,-276,250], "start"],
  ["Brother To Brother: El Rincón Notorio, back door", "El Rincón Notorio", "gpl"]]},
 "sq3-0": {ch:3, who:"L", name:"Andy (Lucia only)", pts:[
  ["Andy's new house, Belville", [-1132,2786,250], "start"],
  ["Package 1: back-garden table, Lake Bonner estates", [48,3510,400], "ogm"],
  ["Package 2: the Cellerica market stall, north Vice City", "Cellerica stall, north Vice City market", "name"],
  ["Peach!: the bench in Belville, then the compound", [-1132,2786,250], "start"],
  ["Read the Label: the stolen van, north Vice City", [-445,2394,250], "start"],
  ["Drive the van to the warehouse, Belville", "Paper Boys Paper Company", "gpl"],
  ["Puff Puff Pass: the Paper Boys warehouse", "Paper Boys Paper Company", "gpl"],
  ["Then Cecilia's mansion", "Cecilia's mansion", "name"]]},
 "sq3-1": {ch:3, who:"E", name:"Papa Audacity: stunt jobs", pts:[
  ["The Unknown Stuntman: black and pink tent, south end of Ocean Beach", "Papa Audacity's tent, south Ocean Beach", "name"],
  ["Trial by Tire: multi-storey car park, La Perle", "La Perle multi-storey car park", "name"],
  ["Quit Your Job, Sell Your House: helipad, Peacock Bay Condominiums", "Peacock Bay Condominiums", "name"],
  ["AudaCity Stunts: gold statue, Dalton Island", [1872,-1338,300], "ogm"],
  ["AudaCity Stunts: river ramp at Leonida Power and Light", [-2512,1091,30], "pin"],
  ["AudaCity Stunts: Ocean Beach Parking roof", [1430,1312,40], "pin"],
  ["AudaCity Stunts: St. Vitus Medical Center car-park roof", [1366,2246,150], "ogm"],
  ["AudaCity Stunts: sign at Mastadon Sand Mill", "Mastadon Sand Mill", "name"],
  ["Catching a Whale: Sundown Private Airfield", "Sundown Private Airfield", "gpl"],
  ["The Audacity: launch party, Neo Paloma Apartments", "Neo Paloma Apartments", "gpl"]]},
 "sq4-0": {ch:4, who:"J", name:"Pilot Pete (Jason only)", pts:[
  ["Passing the Torch: Pete's hangar, Sundown Private Airfield (KZ-59 and safe 3718 in the back room)", [-821,4354,0], "pin"],
  ["Backseat Pilot: the seaplane at Wild Hog Airfield", "Wild Hog Airfield", "gpl"],
  ["Pete's Deliveries: Southpoint Airfield", "Southpoint Airfield", "gpl"],
  ["Pete's Deliveries: the seaplane from the Kelly County strip", "Wild Hog Airfield", "gpl"],
  ["Over and Out: Sundown Private Airfield", "Sundown Private Airfield", "gpl"]]}
};

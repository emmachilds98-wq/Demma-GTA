# Items placed by a guess (town centre, a name found in the text, or a county)

Run `node tools/pin_audit.js --md docs/PIN-GUESSES.md`. Each needs a real pin (GMAN) from a source point, or a ring.

- e11 Manifest Canyon cell tower: town (Manifest Canyon)
- e49 Undead Nightmare painting: town (Rialto Islands)
- e58 Tank: near (Mile Zero Air Station)
- e63 Sniper nests over Washington Beach: town (Washington Beach)
- e83 Joel's guitar in the mushroom house: region (Lummox County)
- e98 Wilson's grave (Cast Away nod): town (Hamlet)
- r30 Scared Shit storage unit: town (Crosstown)
- r47 Patrol car to a Kitty Litter lab: town (Crosstown)
- r54 Plane crash or burning boat: region
- r59 Home film studio: town (Key Lento)
- r60 Stilt house after a shootout: region
- r61 Dropped brick and an airboat chase: region
- r66 Rival robbers get there first: town (Vice City)
- r82 Wendy and Ronny: town (Port Gellhorn)
- r83 Jason and Lucia lookalikes: town (Hamlet)
- r103 Carjacker with a stash bag: town (Hamlet)
- r131 Street ambush: town (Tequesta)
- r135 Overturned car with a bag of goods: region
- v36 Emerus on a car transporter: region
- v38 Gold cars and more: Vice City: town (Vice City)
- s12 Andy's jacket for Lucia: town (Key Lento)

## Map clash audit, 13 Dec 2026 (`node tools/dump_pins.js /tmp/ours.json && python3 tools/pin_clash.py /tmp/ours.json`)
9,055 pins checked against the day-map water, each other and the place list.

**Fixed from the sources (gtadb place list wins over a fan map, ACCURACY §1):** 7 `mp` rows that repeated a place already in the place list 63 to 356 m away (Ambrosia Raceway Park, Thrillbilly Mud Club, Marshland Animal Park, Lake Tallaloko, Kowaachobee Hotel & Casino, Courtland Park Tennis Complex, Paradise Garage) removed; 9 `rl` leads at exactly the same spot and item as a `re` random-event spot (Dumpster Lawyer x4, Choke-Out Challenge, Bear in a Dumpster and the like) dropped by a rule at the end of data/map.js.

**Checked and fine:** most "same name far apart" pairs are vehicles (a standout car's find spot against where the model spawns) or chains with many branches (Cluckin Bell, Joyeria Empeños); stacked pins are a find lying at a landmark (cards, safes, loot boxes at GPL places); pins in water that are boats, dives, piers, ships, lakes or bridges.

**Needs a PC map reading (sources can't settle):**
- Town-centre check, 14 Dec 2026 (`node tools/pin_centres.js`): four one-map (Open GTA 6 Map) spots sit within 8 m of a town or district centre point, which is how the teddy bear warehouse went wrong. Read each on the PC map: Cash Box (McCarthy's Fresh Fruit & Veg) at Port Gellhorn's centre (-6570, 3784); Getaway Fail at Vice-Dale County's; Declasse Bugstars Burrito (vehicle spawn) at Vice Decor District's; Thompson Ave - I (transport) at Ocean Beach's. Two-source or landmark rows near a centre (Cocaine Flamingo: Decor District, Fake Tunnel Mural, Stockyard spot, the Top Fun drone area) are fine.
- GPL "Liberty State? spot" (1523, -7073): gtadb's own point, 3 km out in open sea on the day map. Probably the real-world name leaking through; check in game or drop it.
- Spaceship House: our WAiNK scan pin (-3194, 4074) against the place list (-5681, 6858), 3.7 km apart. One is wrong.
- Vice Beach Marina: transport pin (960, 1734) against the place list (1357, -112), 1.9 km apart.
- Thicc Herbie: scan pin -4915,-7171 against GPL -4427,-6810 (607 m; another scan pin sits 56 m from GPL).
- Mile Zero Air Station: transport pin 256 m from the GPL one. Mason's Shrimp Shack (82 m) and The Atoll (143 m): food pin against GPL.
- Rugger Henshaw Rhode (standout car, -2169, 4419): 295 m out in Lake Leonida. Drug Mule KZ-59 (-7471, -5339) 202 m offshore; Nudist Gathering and Terrible Tim (leads) 59 and 202 m offshore; Yellow Loot Box (garage shelf) at 837, -2173 is 89 m offshore.
- Walrus Mailbox is in two layers 98 m apart (hp -2906,-6181; yl -2854,-6264): one point is wrong.

**Resolved 14 Dec 2026 from the PC's GTA 6 Bible readings (docs/sweep/map-readings-pc3.md):** e63, e83, e58 and v38 now have dashed rings (one source). Spaceship House place point moved to the WAiNK pin (-3197, 4074); Thicc Herbie place point moved to the scan pin (-4913, -7170); the Walrus Mailbox yellow-loot-box point (the wrong one) removed, the hidden-package point stays. Vice Beach Marina and Mile Zero Air Station are not clashes (two real sites). Still open: Liberty State spot, Terrible Tim, Rugger Henshaw Rhode (about 100 m north on the Bible map), and the guessed pins with no point found (e11, e49, e98, r30, r47, r54, r59, r60, r61, r66, r82, r83, r103, r131, r135, v36, s12).

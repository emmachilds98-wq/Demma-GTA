/* MISS: everything that can be missed, apart from finds (12 Dec 2026, Emma: "Make sure it's clear anything at all that can be missed when leaving a chapter").
   Finds (COL) keep their own flag (c[5] chapter, c[6] missable); ENDS in missions.js keeps the chapter-end list in words. This file adds the rest:
   missions, side jobs, encounters, secrets and activities that close, plus a few things with no card of their own.
   Row: [id, chapter, what to do (own words), source note, when, name]
     id      an item id (mission m<ch>-<i>, side job sq<k>-<i>, encounter r…, secret e…, activity a…, unique gun uv…), or "" for something with no card
     chapter the chapter it belongs to: gone when that chapter ends, or earlier when `when` says so
     source  "" = two or more guides agree; otherwise how many (shown as not confirmed)
     when    "" = when the chapter ends; "m" = gone once this mission or moment is over (grab it during); "t" = timed, goes if you wait; "w" = only gone for a while
     name    only for rows with no id
   Facts come from our own cards (their sources are on those cards) and missables lists already logged in docs/SWEEP-SEEN.md, plus
   gamertweak "points of no return" and fandomwire "all missables checklist" (12 Dec 2026). Plain data: no app code here. */
const MISS = [
 // Chapter 1 (ends at Tourist Trap)
 ["m1-1", 1, "Trailer cash: if Donnie mentions it, go into the white-and-red trailer and take the cash before you fly off. It also gives a Professional boost.", "", "m"],
 ["m1-6", 1, "Pick up the free box of Macizo cigars Mandy throws by her mailbox before you drive off (the Key Lento Mini-Mart sells them too).", "", "m"],
 ["m1-7", 1, "Shirley's rum: a permanent Focus boost and her next favour. Her errands are gone once the chapter ends.", "", ""],
 ["m1-8", 1, "Shirley's scooter favour: her Penumbra with paw-print decals. Gone once the chapter ends.", "", ""],
 ["m1-11", 1, "Lucia's necklace from The Siren's Chest: buy it before she comes home.", "", "m"],
 ["m1-12", 1, "Groceries, flowers, necklace, the chop and Lucia's clothes: all gone once the release call comes.", "", "m"],
 ["m1-13", 1, "Coming Home: get Lucia home before about 2:20 pm in-game or she takes the bus and the relationship drops.", "one guide", "t"],
 ["m1-19", 1, "The four lost drug packages: find and sell them before the chapter ends.", "", ""],
 ["m1-21", 1, "Clock Out: pick Lucia up from the Community Center at the time shown. Miss it and the story carries on without the relationship boost.", "", "t"],
 ["m1-22", 1, "Sell anything you're holding to Donnie first: his drop-off closes around here (guides differ on exactly when; selling now is safe).", "", "m"],
 ["e51", 1, "Michael's boat and the house nods: you can't go back into Jason's house after this chapter.", "", ""],
 ["r84", 1, "This scene is gone once Lucia is out.", "one guide", "m"],
 ["", 1, "Meditation on the balcony of Jason's house: do it before you lose the house.", "one guide", "", "Balcony meditation at Jason's house"],
 ["", 1, "Move spare cash into Family Savings (BuckMe) before the chapter ends: wallet money, checking and the floor stash don't carry over (up to $5,000 in Family Savings does).", "", "", "Your Chapter 1 money"],
 // Chapter 2 (ends at Checking Out)
 ["m2-11", 2, "Kyle's farm jobs: do them before the chapter ends. Save in a spare slot first: if Kyle dies or the plane crashes, his later jobs and the Strangers and Freaks trophy are blocked.", "", ""],
 ["m2-14", 2, "Kyle's second job: part of the farm jobs that close when the chapter ends.", "", ""],
 ["m2-13", 2, "Slam Dunk: search the airstrip for extra cash before you leave.", "one guide", "m"],
 ["sq2-0", 2, "Alvan's missing tourists: best finished this chapter; one guide says it can get stuck if you finish it in Chapter 3. Save first.", "one guide", ""],
 ["sq2-3", 2, "Wyman's cars: the Ultimate Edition buggy task goes when the chapter ends.", "", ""],
 ["e3", 2, "Serial killer finale: you only see one ending. Alone for the mine; together, walking in as Jason, for his glasses.", "", "m"],
 ["m2-12", 2, "Pay Linda the motel bill (about $900) at reception before Slam Dunk: one guide saw it rise to about $1,080 when she came to the room (the GTA 6 Wiki only gives $900), and paying gets Lucia's necklace back if Jason bought it in Chapter 1.", "", ""],
 ["m2-1", 2, "Take Care of Jason: the visits only count while the motel icon is pink (until Breakfast Run starts). They move his recovery and the relationship on.", "one guide", "w"],
 ["m2-5", 2, "Pick Up A Gun (Gellhorn Outfitters or the weapon locker): one of Lucia's motel-stage errands, do it while it's offered.", "one guide", ""],
 ["m2-18", 2, "Billy's jobs (Thrillbillies, then Twist Wrist, Smash, Grab): two guides say finish them before Checking Out, two say Billy's chain carries into Chapter 3 (Mall Rats). Doing them now is the safe choice.", "guides disagree", ""],
 ["m2-20", 2, "Hit Avery Pawn: rob it and check the safes before you leave Port Gellhorn.", "one guide", ""],
 ["m2-25", 2, "Afternoon Delight: finish it before Checking Out.", "one guide", ""],
 ["", 2, "Wyman's Dominator tune-up in the motel car park (hold the throttle steady while he adds racing fuel): once you've moved out you'd need an older save to play it.", "", "", "Wyman's Dominator tune-up"],
 ["", 2, "Read the missing-persons posters at reception (they open the Kelly County tip line) and the Pilot Wanted flyer outside the office (it starts Kyle's farm job) before you leave the motel.", "one guide", "", "Reception posters and Pilot Wanted flyer"],
 ["", 2, "The exercise machines by the motel pool (strength training for both of you) are gone with the motel.", "one guide", "", "Motel pool exercise machines"],
 ["", 2, "Checking Out needs at least $15,000 in hand to start. Make a manual save in a separate slot first: there's no mission replay.", "", "", "Money and a save for Checking Out"],
 ["a8", 2, "The pool player at Delights leaves when the chapter ends (back later).", "one guide", "w"],
 ["", 2, "Vicki's private dance at Delights: go right after Girls' Trip, before she quits.", "one guide", "m", "Vicki's dance at Delights"],
 // Chapter 3 (ends at The Cartel Heist)
 ["m3-2", 3, "Dubious Provenance: parts 2 and 3 (Halifax's follow-ups) need the statue handed over and close when the chapter ends.", "", ""],
 ["m3-23", 3, "Race Against Yago: start it the moment the hourglass shows. Missing it ends Yago's chain (no Brother To Brother, no Yago's car).", "", "t"],
 ["m3-32", 3, "Brother To Brother: only reachable if you didn't miss Race Against Yago. No timer (one reviewer did it in Chapter 4), but do it now to be safe.", "", ""],
 ["m3-15", 3, "Lorena's payments have no map marker: send both before the chapter ends.", "one video", ""],
 ["m3-29", 3, "Safe Word: finish all three safecracking stages to get Gil's Kalinga .50.", "one guide", "m"],
 ["m3-10", 3, "Buddy?: kill Kyle here and he never comes back. Let him go, wait one or two in-game days and he turns up at the Farm Fix lab north of Belville, with the lab and office open to loot.", "", "m"],
 ["", 3, "Hazmat gas mask, gloves and boots: only during Kyle's last job, with a glitch. Bring body armour, a saved outfit and your own car. Steps are in Your look, Clothes, Found.", "", "", "Hazmat gas mask (Buddy?)"],
 ["m3-37", 3, "Skull mask from The Cartel Heist: empty both characters' mask slots before you start, then choose Hang Out after it. Steps are in Your look, Clothes, Found.", "", ""],
 // Chapter 4 (ends at Sunset)
 ["m4-2", 4, "Pool Day: an optional mission that can close for good. Do it before the chapter moves on.", "one guide", ""],
 ["m4-10", 4, "Bad Driver!: after Party Hard and before Power Play starts.", "", ""],
 ["m4-26", 4, "Shayna's call: go the moment it arrives. It expires.", "", "t"],
 ["m4-36", 4, "Bank vaults are easiest to farm now, before the finale.", "", ""],
 ["m4-12", 4, "Dre'Quan's bike: one guide says it goes when the chapter ends.", "one guide", ""],
 ["sq4-0", 4, "Pilot Pete's flights: one guide says they go when the chapter ends.", "one guide", ""],
 ["sq3-2", 4, "Randy's last wish-list cars: one guide says they go when Chapter 4 ends.", "one guide", ""],
 ["uv34", 4, "Jack Sheepe H&L .38 at Biff's Gun Supply: one guide says it leaves the shop when Chapter 4 ends.", "one guide", ""],
 ["", 4, "Kordell's Three Plate Club at Ajax Gym: shut once the airport heist starts.", "", "", "Three Plate Club at Ajax Gym"],
 // Chapter 5
 ["", 5, "Your relationship level is locked once the finale starts, even if you load an older save.", "", "", "Relationship level"]
];

/* SAME: one thing kept under two records (13 Dec 2026, Emma: "Align pages better so we don't have duplicate records of quests and side missions and collects").
   Ticking either id ticks both, everywhere; both ids stay (old ticks keep working). Unique guns (WUNQ uv… with a COL id) and SQ_SEC pairs are joined by the app
   automatically; list only the other pairs here: [id, id]. */
const SAME = [
 ["m2-21", "go4"],   // Hit Kingpin Bowling: optional mission and gang operation card
 ["a25", "c35"],     // Study animals: activity and collectible set
 ["sq3-6", "e14"],    // Capri Cops, By Invitation Only: side job and secret with the full steps
 ["r9", "r115"],      // Harper's dog rescue, two places it can start
 ["r142", "r185"],    // Rococo Rich robbery, the Senators
 ["r46", "r189"],     // Jackson at the shooting range
 ["e48", "e133"]      // In the Tall Grass: the cornfield voice is the same scare
];

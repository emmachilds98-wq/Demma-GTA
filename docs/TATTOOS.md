# Tattoo options in GTA VI (how they work, and every design's choices)

*Written 12 Dec 2026 by the pictures lane after Emma asked what the green tattoo pictures were and how the options work. Facts from in-game menu shots (Viced.gg's filmed parlour menus) and guides (KeenGamer, Timesaver), in our own words. Generated table from `data/looks.js` TATTOOS; re-run the snippet in this file's history after data changes.*

## How the options work
- **Pick a design, then a style.** In the parlour menu, a design can have up to three styles, switched with the Style button (the menu shows "Style 1/3"):
  - **Outline**: black line work only (cheapest).
  - **Shaded**: the same lines, filled in with black and grey.
  - **Coloured**: the same design with colour (dearest).
  Some designs come in only one or two of these, and most parlour-only designs (Signature tab) have just one look. Each style is bought separately and has its own price.
- **No colour picker.** You can't choose your own ink colours. Coloured is a single fixed version per design.
- **Jason and Lucia have separate catalogues.** The same name can be a different design on each of them, in a different place, at a different price. In our list, seven designs share a name between the two: Rose, Snake, Spider, Scorpion, Barbed Wire, Eastern Dragon, and Skull & Crossbones. Their cards show both versions, each labelled with whose it is.
- **Menu tabs (kind, field 4 in the data).** Checked 30 Dec 2026:
  - `S` **Signature**: only at the parlour named, tagged Exclusive in the game.
  - `T` **Standard**: the same menu at every parlour, usually Outline / Shaded / Coloured.
  - `A` **Award**: earned first (secrets, ranges, fish, hoops, pool, races, tattoo magazines), then sold at any parlour.
  - `U` **Special**: Ultimate Edition designs, from Chapter 4.
  - `M` **Mementos**: arrive with the story. Names can spoil, so they show only with spoilers on.
  - `X` not known: use it rather than guess. No rows need it today.
- **Electric Fang** (Ultimate Edition, Stockyard) sells only its own designs, so standard and award designs need another parlour. Its one award is Butterfly Lady (secret e136).
- **How to earn it.** Row field 7 is the unlock line and field 8 the id it links to.
- **Still open:** which race gives which racing design; which of the two designs at each range is for gold; whether Evolution Sculpture and Mandala Portrait need Strength 4/4 or a Chapter 4 mission.
- **Prices** are full price. GTA+ takes 10% off, so filmed prices can look lower.

## What the pictures show (private site)
- **Design pictures** come from GTA 6 Fits' icons. Fits draws every design in its own placeholder colours: green line work with orange and blue fill areas. That is the "green version" Emma saw. It isn't an in-game option. Since 12 Dec:
  - the Outline and Shaded pictures are re-inked in black and grey, as they look in the game;
  - the Coloured pictures have black lines, but their fills are still Fits' placeholder colours, and their captions say so.
- **In-game shots** (Viced.gg menu shots) all show the Outline style, so they sit on the Outline card only.
- **Video stills** are captioned with the style shown on screen.

## Every design's options (519 designs; Mementos left out because their names give away story moments)

| Kind | Parlour | Design | For | Body area | Styles and prices | How to earn it |
|-|-|-|-|-|-|-|
| Signature | Black Spot Tattoo | Abstract Line | Jason | Head & Neck | One style $150 |  |
| Signature | Black Spot Tattoo | Budding Mandala | Lucia | Torso | One style $2,750 |  |
| Signature | Black Spot Tattoo | Ceremonial Mandala | Jason | Back | One style $13,700 |  |
| Signature | Black Spot Tattoo | Circling Mandala | Jason | Left Arm | One style $3,480 |  |
| Signature | Black Spot Tattoo | Cogwheel Mandala | Jason | Right Arm | One style $7,690 |  |
| Signature | Black Spot Tattoo | Combat Knife | Jason | Right Leg | One style $1,280 |  |
| Signature | Black Spot Tattoo | Floral Mandala | Lucia | Right Leg | One style $14,500 |  |
| Signature | Black Spot Tattoo | Flower Line | Lucia | Right Arm | One style $210 |  |
| Signature | Black Spot Tattoo | Flowering Blackout | Lucia | Left Arm | One style $6,700 |  |
| Signature | Black Spot Tattoo | Geometric Line | Jason | Right Arm | One style $210 |  |
| Signature | Black Spot Tattoo | Geometric Mandala | Lucia | Right Leg | One style $2,460 |  |
| Signature | Black Spot Tattoo | Gilded Mandala | Lucia | Right Leg | One style $7,800 |  |
| Signature | Black Spot Tattoo | Kaleidoscope Mandala | Jason | Right Leg | One style $1,620 |  |
| Signature | Black Spot Tattoo | Layered Mandala | Jason | Right Arm | One style $6,470 |  |
| Signature | Black Spot Tattoo | Leafy Rose | Lucia | Head & Neck | One style $290 |  |
| Signature | Black Spot Tattoo | Lotus Pillar | Lucia | Head & Neck | One style $375 |  |
| Signature | Black Spot Tattoo | Maiden Mandala | Lucia | Back | One style $4,990 |  |
| Signature | Black Spot Tattoo | Mandala Blackout | Lucia | Right Leg | One style $13,350 |  |
| Signature | Black Spot Tattoo | Mirrored Divine | Lucia | Back | One style $10,100 |  |
| Signature | Black Spot Tattoo | Night Mandala | Lucia | Torso | One style $3,150 |  |
| Signature | Black Spot Tattoo | Petal Mandala | Jason | Back | One style $630 |  |
| Signature | Black Spot Tattoo | Quartet Mandala | Jason | Left Leg | One style $2,270 |  |
| Signature | Black Spot Tattoo | Skull Mandala | Jason | Back | One style $9,340 |  |
| Signature | Black Spot Tattoo | Star Mandala | Jason | Torso | One style $1,700 |  |
| Signature | Black Spot Tattoo | Sunburst Mandala | Jason | Right Leg | One style $9,350 |  |
| Signature | Black Spot Tattoo | Sunburst Pattern | Lucia | Left Arm | One style $6,200 |  |
| Signature | Black Spot Tattoo | Tiered Mandala | Jason | Right Arm | One style $2,830 |  |
| Signature | Black Spot Tattoo | Two Flowers | Lucia | Torso | One style $1,330 |  |
| Signature | Black Spot Tattoo | Wings | Jason | Head & Neck | One style $375 |  |
| Signature | Black Spot Tattoo | Winter Butterfly | Lucia | Head & Neck | One style $800 |  |
| Signature | Blood Sugar Tattoo | Ad Astra Per Aspera | Jason | Left Leg | One style $2,765 |  |
| Signature | Blood Sugar Tattoo | Aim And Fire | Lucia | Right Leg | One style $1,745 |  |
| Signature | Blood Sugar Tattoo | Beast | Jason | Torso | One style $570 |  |
| Signature | Blood Sugar Tattoo | Beauty | Lucia | Right Leg | One style $490 |  |
| Signature | Blood Sugar Tattoo | Bendecida | Lucia | Right Arm | One style $475 |  |
| Signature | Blood Sugar Tattoo | Blood, Sweat, and Fears | Jason | Left Leg | One style $1,370 |  |
| Signature | Blood Sugar Tattoo | Born to This | Lucia | Back | One style $4,160 |  |
| Signature | Blood Sugar Tattoo | Buena Suerte, Mala Suerte | Lucia | Front Legs | One style $2,320 |  |
| Signature | Blood Sugar Tattoo | Death Before Dishonor | Jason | Back | One style $4,125 |  |
| Signature | Blood Sugar Tattoo | Every Sinner, Every Saint | Lucia | Front Legs | One style $2,970 |  |
| Signature | Blood Sugar Tattoo | I'll Bleed After You | Lucia | Left Leg | One style $4,220 |  |
| Signature | Blood Sugar Tattoo | In Case of Doubt, Attack | Jason | Right Arm | One style $2,125 |  |
| Signature | Blood Sugar Tattoo | J Script | Lucia | Head & Neck | One style $235 |  |
| Signature | Blood Sugar Tattoo | L Script | Jason | Head & Neck | One style $285 |  |
| Signature | Blood Sugar Tattoo | Live Every Day | Lucia | Right Arm | One style $2,255 |  |
| Signature | Blood Sugar Tattoo | Love Is Thicker Than Blood | Lucia | Left Arm | One style $520 |  |
| Signature | Blood Sugar Tattoo | Love Will Be There | Jason | Back | One style $1,610 |  |
| Signature | Blood Sugar Tattoo | Mors Ab Alto | Jason | Right Arm | One style $1,390 |  |
| Signature | Blood Sugar Tattoo | Ni Permiso, Ni Perdon | Lucia | Torso | One style $370 |  |
| Signature | Blood Sugar Tattoo | No Risk, No Reward | Jason | Left Arm | One style $775 |  |
| Signature | Blood Sugar Tattoo | Not Everything That Glitters | Lucia | Back | One style $4,985 |  |
| Signature | Blood Sugar Tattoo | Por Mi Familia Me Sacrificare | Lucia | Torso | One style $915 |  |
| Signature | Blood Sugar Tattoo | Say Sorry, Be Nice | Lucia | Left Arm | One style $108 |  |
| Signature | Blood Sugar Tattoo | Si Vis Pacem, Para Bellum | Jason | Right Leg | One style $4,220 |  |
| Signature | Blood Sugar Tattoo | Strength and Courage | Jason | Back Right Leg | One style $1,190 |  |
| Signature | Blood Sugar Tattoo | This Too Shall Pass | Jason | Right Arm | One style $1,280 |  |
| Signature | Blood Sugar Tattoo | Tomorrow's Troubles | Jason | Torso | One style $740 |  |
| Signature | Blood Sugar Tattoo | True Until Death | Jason | Torso | One style $1,430 |  |
| Signature | Blood Sugar Tattoo | Wanted | Lucia | Right Arm | One style $140 |  |
| Signature | Blood Sugar Tattoo | Wasted | Jason | Head & Neck | One style $130 |  |
| Signature | Cross My Heart Tattoos | Baby Tomas | Lucia | Left Arm | One style $255 |  |
| Signature | Cross My Heart Tattoos | Bejeweled Mace | Lucia | Right Leg | One style $2,940 |  |
| Signature | Cross My Heart Tattoos | Charm Chain | Lucia | Left Leg | One style $1,755 |  |
| Signature | Cross My Heart Tattoos | Chrome Charm Chain | Lucia | Right Arm | One style $2,190 |  |
| Signature | Cross My Heart Tattoos | Chrome Devil Heart | Lucia | Torso | One style $455 |  |
| Signature | Cross My Heart Tattoos | Chrome Reaper | Jason | Back Left Leg | One style $1,040 |  |
| Signature | Cross My Heart Tattoos | Crying Eyes | Lucia | Right Arm | One style $860 |  |
| Signature | Cross My Heart Tattoos | Cyber Glyph Butterfly | Lucia | Back | One style $6,850 |  |
| Signature | Cross My Heart Tattoos | Cyber Glyph Gunner | Lucia | Back Right Leg | One style $7,180 |  |
| Signature | Cross My Heart Tattoos | Death to Innocence Patchwork | Lucia | Left Arm | One style $4,100 |  |
| Signature | Cross My Heart Tattoos | Deathly Delights | Jason | Torso | One style $890 |  |
| Signature | Cross My Heart Tattoos | Double Dollars | Jason | Head & Neck | One style $180 |  |
| Signature | Cross My Heart Tattoos | Female Assassin | Lucia | Back | One style $8,720 |  |
| Signature | Cross My Heart Tattoos | Female Soldier | Lucia | Left Arm | One style $1,910 |  |
| Signature | Cross My Heart Tattoos | Global Reaper | Jason | Back | One style $7,610 |  |
| Signature | Cross My Heart Tattoos | Go To Hell Patchwork | Jason | Right Arm | One style $4,380 |  |
| Signature | Cross My Heart Tattoos | Good Girls ＆ Bad Girls | Jason | Right Arm | One style $2,540 |  |
| Signature | Cross My Heart Tattoos | Gothic Joyride | Jason | Left Arm | One style $2,150 |  |
| Signature | Cross My Heart Tattoos | Gunner Girls Patchwork | Jason | Right Leg | One style $820 |  |
| Signature | Cross My Heart Tattoos | Liberty or Death | Jason | Back | One style $6,970 |  |
| Signature | Cross My Heart Tattoos | Make It Rain | Lucia | Left Arm | One style $1,530 |  |
| Signature | Cross My Heart Tattoos | Pole Dance Macabre | Jason | Back Right Leg | One style $5,110 |  |
| Signature | Cross My Heart Tattoos | Rebellious Biker | Lucia | Left Leg | One style $2,310 |  |
| Signature | Cross My Heart Tattoos | Skull Stars | Jason | Torso | One style $765 |  |
| Signature | Cross My Heart Tattoos | Staked Skulls | Jason | Left Arm | One style $1,740 |  |
| Signature | Cross My Heart Tattoos | The Commander | Jason | Right Arm | One style $1,200 |  |
| Signature | Cross My Heart Tattoos | Vice City Narcos Couple | Lucia | Back | One style $7,395 |  |
| Signature | Cross My Heart Tattoos | Vice City Outline | Jason | Right Arm | One style $610 |  |
| Signature | Cross My Heart Tattoos | Winged Heart | Jason | Head & Neck | One style $495 |  |
| Signature | Dominion Ink | Anime Girl | Jason | Right Arm | One style $7,500 |  |
| Signature | Dominion Ink | Blooming Floral | Lucia | Left Arm | One style $5,250 |  |
| Signature | Dominion Ink | Blossoming Snake | Lucia | Right Leg | One style $10,280 |  |
| Signature | Dominion Ink | Bubblegum Power | Jason | Back | One style $13,500 |  |
| Signature | Dominion Ink | Bubblegum Sidekicks | Jason | Left Leg | One style $8,400 |  |
| Signature | Dominion Ink | Bunny Girl | Jason | Back Right Leg | One style $4,310 |  |
| Signature | Dominion Ink | Butterfly Floral | Lucia | Torso | One style $5,880 |  |
| Signature | Dominion Ink | Cosmic Floral | Lucia | Back | One style $3,620 |  |
| Signature | Dominion Ink | Crystal Pendant | Lucia | Left Arm | One style $2,140 |  |
| Signature | Dominion Ink | Enamored Wolf | Jason | Torso | One style $2,730 |  |
| Signature | Dominion Ink | Flaming Tiger | Jason | Right Arm | One style $4,380 |  |
| Signature | Dominion Ink | Geisha | Jason | Back Left Leg | One style $5,170 |  |
| Signature | Dominion Ink | Goldfish ＆ Koi | Lucia | Left Leg | One style $4,850 |  |
| Signature | Dominion Ink | Heart Switchblade | Lucia | Left Leg | One style $1,760 |  |
| Signature | Dominion Ink | Horned Dragon | Lucia | Left Leg | One style $7,570 |  |
| Signature | Dominion Ink | Hungry Eye | Jason | Right Leg | One style $3,390 |  |
| Signature | Dominion Ink | Leonida Gator | Jason | Left Arm | One style $1,910 |  |
| Signature | Dominion Ink | Lollipop | Lucia | Right Arm | One style $1,365 |  |
| Signature | Dominion Ink | Maneki-Neko | Lucia | Left Arm | One style $4,460 |  |
| Signature | Dominion Ink | Mempo ＆ Katanas | Jason | Torso | One style $4,100 |  |
| Signature | Dominion Ink | Pop Trio | Lucia | Right Arm | One style $8,270 |  |
| Signature | Dominion Ink | Princess Robot Bubblegum | Jason | Right Arm | One style $3,950 |  |
| Signature | Dominion Ink | Ratface Salute | Jason | Torso | One style $6,890 |  |
| Signature | Dominion Ink | Ratface and Wokester | Jason | Back | One style $10,900 |  |
| Signature | Dominion Ink | Romantic Lady | Lucia | Back | One style $12,300 |  |
| Signature | Dominion Ink | Samurai Sword | Lucia | Right Arm | One style $2,990 |  |
| Signature | Dominion Ink | Sky Battle | Lucia | Back | One style $14,700 |  |
| Signature | Dominion Ink | Snow Leopard | Lucia | Right Leg | One style $6,040 |  |
| Signature | Dominion Ink | Webbed Skull | Jason | Right Arm | One style $2,620 |  |
| Signature | Dominion Ink | Winged Eyeball | Jason | Right Arm | One style $1,460 |  |
| Signature | Electric Fang Tattoo | A Call to Adventure | Lucia | Back | One style $5,130 |  |
| Signature | Electric Fang Tattoo | Bitch Goddess | Jason | Back | One style $3,700 |  |
| Signature | Electric Fang Tattoo | Cannonball | Jason | Right Arm | One style $490 |  |
| Signature | Electric Fang Tattoo | Celestial Flowers | Lucia | Back | One style $785 |  |
| Signature | Electric Fang Tattoo | Come Back | Lucia | Left Arm | One style $160 |  |
| Signature | Electric Fang Tattoo | Crazy Young Minds Break | Lucia | Back Left Leg | One style $645 |  |
| Signature | Electric Fang Tattoo | Don't Be Picky 'Pretty' | Lucia | Back | One style $635 |  |
| Signature | Electric Fang Tattoo | Don't Be Picky 'Thorns' | Lucia | Back | One style $635 |  |
| Signature | Electric Fang Tattoo | Endless Anarchy | Jason | Back | One style $295 |  |
| Signature | Electric Fang Tattoo | Fire Clover | Jason | Back | One style $85 |  |
| Signature | Electric Fang Tattoo | Five-Flower Bunch | Jason | Right Arm | One style $430 |  |
| Signature | Electric Fang Tattoo | Five-Flower Chain | Jason | Back | One style $170 |  |
| Signature | Electric Fang Tattoo | Four-Flower Chain | Jason | Left Arm | One style $170 |  |
| Signature | Electric Fang Tattoo | Gator Girl | Lucia | Back | One style $4,945 |  |
| Signature | Electric Fang Tattoo | Giddy Up | Jason | Right Arm | One style $630 |  |
| Signature | Electric Fang Tattoo | Happy Daze | Jason | Back | One style $45 |  |
| Signature | Electric Fang Tattoo | Hello, Old Friend | Lucia | Left Arm | One style $690 |  |
| Signature | Electric Fang Tattoo | Hey, Man | Jason | Back | One style $1,650 |  |
| Signature | Electric Fang Tattoo | Honor Among Thieves | Jason | Torso | One style $365 |  |
| Signature | Electric Fang Tattoo | Husky Girl | Jason | Back | One style $4,190 |  |
| Signature | Electric Fang Tattoo | La Elegancia | Lucia | Back | One style $3,390 |  |
| Signature | Electric Fang Tattoo | Left Fire Swallow | Lucia | Back | One style $210 |  |
| Signature | Electric Fang Tattoo | Let It Ride | Jason | Back | One style $830 |  |
| Signature | Electric Fang Tattoo | Light 'Em Up | Jason | Left Arm | One style $525 |  |
| Signature | Electric Fang Tattoo | Loaded Dice | Jason | Back | One style $160 |  |
| Signature | Electric Fang Tattoo | Love Me Nots | Jason | Back Left Leg | One style $340 |  |
| Signature | Electric Fang Tattoo | Love Me Nots | Lucia | Left Leg | One style $1,410 |  |
| Signature | Electric Fang Tattoo | Love at First Bite | Lucia | Left Arm | One style $190 |  |
| Signature | Electric Fang Tattoo | One Last Kiss | Jason | Right Arm | One style $575 |  |
| Signature | Electric Fang Tattoo | Open Heart | Jason | Torso | One style $1,220 |  |
| Signature | Electric Fang Tattoo | Play It Koi | Jason | Back | One style $145 |  |
| Signature | Electric Fang Tattoo | Play It Koi | Lucia | Left Arm | One style $145 |  |
| Signature | Electric Fang Tattoo | Right Fire Swallow | Lucia | Back | One style $210 |  |
| Signature | Electric Fang Tattoo | Sitting Mermaid | Lucia | Torso | One style $245 |  |
| Signature | Electric Fang Tattoo | Small Spider | Jason | Back | One style $105 |  |
| Signature | Electric Fang Tattoo | Sprunk Head | Lucia | Right Arm | One style $55 |  |
| Signature | Electric Fang Tattoo | Star Dance | Lucia | Back | One style $720 |  |
| Signature | Electric Fang Tattoo | Swan Song | Lucia | Back Right Leg | One style $815 |  |
| Signature | Electric Fang Tattoo | The Final Reveal | Lucia | Right Leg | One style $1,870 |  |
| Signature | Electric Fang Tattoo | The Razor's Edge | Jason | Left Arm | One style $385 |  |
| Signature | Electric Fang Tattoo | Together Forever | Jason | Back | One style $190 |  |
| Signature | Electric Fang Tattoo | Together Forever | Lucia | Right Arm | One style $80 |  |
| Signature | Electric Fang Tattoo | Tomorrow | Lucia | Right Arm | One style $395 |  |
| Signature | Electric Fang Tattoo | Trust Me | Lucia | Left Arm | One style $445 |  |
| Signature | Electric Fang Tattoo | Two-Faced Heart | Lucia | Back | One style $270 |  |
| Signature | Electric Fang Tattoo | Unlock My Heart | Lucia | Torso | One style $305 |  |
| Signature | Electric Fang Tattoo | Vanity | Lucia | Right Arm | One style $510 |  |
| Signature | Electric Fang Tattoo | Vice Butterfly | Lucia | Right Arm | One style $270 |  |
| Signature | Electric Fang Tattoo | Vice Skull | Jason | Back | One style $70 |  |
| Signature | Electric Fang Tattoo | Vice Wreath | Jason | Back | One style $310 |  |
| Signature | Electric Fang Tattoo | Winged Skeletons | Both | Back | One style $4,580 |  |
| Signature | Electric Fang Tattoo | Wings of Freedom | Jason | Left Arm | One style $460 |  |
| Signature | Electric Fang Tattoo | Within Us | Jason | Back | One style $155 |  |
| Signature | Freedom Tattoo | Amphiptere | Lucia | Torso | One style $220 |  |
| Signature | Freedom Tattoo | Barbed Rose | Lucia | Right Arm | One style $235 |  |
| Signature | Freedom Tattoo | Barbed Wire Skull | Jason | Head & Neck | One style $170 |  |
| Signature | Freedom Tattoo | Budding Rose | Lucia | Head & Neck | One style $195 |  |
| Signature | Freedom Tattoo | Collared Dog | Lucia | Torso | One style $270 |  |
| Signature | Freedom Tattoo | Corruption Patchwork | Jason | Left Leg | One style $970 |  |
| Signature | Freedom Tattoo | Danse Macabre | Jason | Back | One style $3,290 |  |
| Signature | Freedom Tattoo | Deathly Weapons | Jason | Left Arm | One style $230 |  |
| Signature | Freedom Tattoo | Demise Of Venus | Lucia | Back | One style $2,610 |  |
| Signature | Freedom Tattoo | Dicing With Death Patchwork | Lucia | Left Arm | One style $1,090 |  |
| Signature | Freedom Tattoo | Fire-Breathing Dragon | Lucia | Back | One style $2,860 |  |
| Signature | Freedom Tattoo | Life Is My Enemy Patchwork | Jason | Torso | One style $2,650 |  |
| Signature | Freedom Tattoo | Live Fast Patchwork | Lucia | Right Arm | One style $1,470 |  |
| Signature | Freedom Tattoo | Lovely Butterfly | Lucia | Right Leg | One style $895 |  |
| Signature | Freedom Tattoo | New Beginnings Patchwork | Jason | Left Leg | One style $1,940 |  |
| Signature | Freedom Tattoo | Occult Patchwork | Jason | Right Arm | One style $1,780 |  |
| Signature | Freedom Tattoo | Poison Patchwork | Lucia | Right Leg | One style $1,920 |  |
| Signature | Freedom Tattoo | Reaper's Best Friend | Jason | Back | One style $2,900 |  |
| Signature | Freedom Tattoo | Relentless | Lucia | Torso | One style $360 |  |
| Signature | Freedom Tattoo | Rustic Patchwork | Jason | Left Arm | One style $640 |  |
| Signature | Freedom Tattoo | Scorpion ＆ Skull | Jason | Left Leg | One style $1,690 |  |
| Signature | Freedom Tattoo | Skull Spider | Jason | Right Leg | One style $890 |  |
| Signature | Freedom Tattoo | Skull With Boned Wings | Lucia | Torso | One style $510 |  |
| Signature | Freedom Tattoo | Switchblade | Jason | Left Arm | One style $285 |  |
| Signature | Freedom Tattoo | Trailing Reaper | Lucia | Right Leg | One style $1,040 |  |
| Signature | Freedom Tattoo | Tribal Metal | Jason | Torso | One style $570 |  |
| Signature | Freedom Tattoo | Tribal Scythe | Jason | Head & Neck | One style $280 |  |
| Signature | Freedom Tattoo | Twin Scorpions | Jason | Torso | One style $530 |  |
| Signature | Freedom Tattoo | Wild Child Patchwork | Lucia | Left Leg | One style $910 |  |
| Signature | Freedom Tattoo | Wounded Snake | Lucia | Right Leg | One style $1,300 |  |
| Signature | Hyper Ink | Ancient Statue | Lucia | Back | One style $9,150 |  |
| Signature | Hyper Ink | Beach Pinup | Jason | Right Arm | One style $1,610 |  |
| Signature | Hyper Ink | Candled Skull | Jason | Left Arm | One style $1,470 |  |
| Signature | Hyper Ink | Chained Three-Eyed Dog | Jason | Back | One style $11,640 |  |
| Signature | Hyper Ink | Cloudy Eye | Jason | Right Leg | One style $2,335 |  |
| Signature | Hyper Ink | Crying Jester | Lucia | Left Arm | One style $1,960 |  |
| Signature | Hyper Ink | Daddy | Lucia | Back | One style $2,520 |  |
| Signature | Hyper Ink | Draconic Three-Eyed Dog | Jason | Back | One style $9,215 |  |
| Signature | Hyper Ink | Eye of the Beholder | Lucia | Right Arm | One style $3,615 |  |
| Signature | Hyper Ink | Flame Dagger Patchwork | Jason | Right Leg | One style $7,850 |  |
| Signature | Hyper Ink | Flaming Patchwork | Jason | Right Arm | One style $6,480 |  |
| Signature | Hyper Ink | Grim Monkey | Jason | Back Right Leg | One style $890 |  |
| Signature | Hyper Ink | Little Devil | Jason | Right Arm | One style $830 |  |
| Signature | Hyper Ink | Love Cuts Patchwork | Lucia | Right Arm | One style $6,320 |  |
| Signature | Hyper Ink | Lucky Bird | Lucia | Left Arm | One style $1,200 |  |
| Signature | Hyper Ink | Macabre Portrait | Jason | Left Arm | One style $2,155 |  |
| Signature | Hyper Ink | Machete Flower | Lucia | Right Arm | One style $970 |  |
| Signature | Hyper Ink | Mermaid | Jason | Torso | One style $1,330 |  |
| Signature | Hyper Ink | Merman | Lucia | Right Arm | One style $2,365 |  |
| Signature | Hyper Ink | Mia | Lucia | Left Arm | One style $1,740 |  |
| Signature | Hyper Ink | Musical Mori | Lucia | Left Leg | One style $5,995 |  |
| Signature | Hyper Ink | Papacito Patchwork | Lucia | Right Leg | One style $9,500 |  |
| Signature | Hyper Ink | Pastoral Skull | Jason | Right Arm | One style $1,050 |  |
| Signature | Hyper Ink | Pierced Torso | Jason | Torso | One style $1,590 |  |
| Signature | Hyper Ink | Reckless Crane | Jason | Right Arm | One style $4,110 |  |
| Signature | Hyper Ink | Seraph | Lucia | Left Leg | One style $4,220 |  |
| Signature | Hyper Ink | Skeletal Cowboy | Lucia | Back | One style $13,990 |  |
| Signature | Hyper Ink | Skull ＆ Dagger | Jason | Right Arm | One style $1,725 |  |
| Signature | Hyper Ink | Three-Eyed Dog Pinup | Lucia | Right Leg | One style $2,470 |  |
| Signature | Hyper Ink | Three-Eyed Dog Witch | Lucia | Torso | One style $12,285 |  |
| Signature | Inkomplete Tattoo Co. | Adventurer Patchwork | Lucia | Right Leg | One style $4,600 |  |
| Signature | Inkomplete Tattoo Co. | Bed of Roses | Lucia | Back Legs | One style $2,635 |  |
| Signature | Inkomplete Tattoo Co. | Birds of a Feather Patchwork | Jason | Torso | One style $3,750 |  |
| Signature | Inkomplete Tattoo Co. | Cheek to Cheek | Lucia | Left Arm | One style $395 |  |
| Signature | Inkomplete Tattoo Co. | Cobra ＆ Skull | Jason | Back Left Leg | One style $2,350 |  |
| Signature | Inkomplete Tattoo Co. | Dancing With Death Patchwork | Lucia | Left Leg | One style $2,360 |  |
| Signature | Inkomplete Tattoo Co. | Dangerous Love Patchwork | Lucia | Left Arm | One style $1,620 |  |
| Signature | Inkomplete Tattoo Co. | Decorative Pistols | Jason | Torso | One style $1,090 |  |
| Signature | Inkomplete Tattoo Co. | Family Web | Lucia | Right Arm | One style $780 |  |
| Signature | Inkomplete Tattoo Co. | Fatalitas | Jason | Back | One style $9,700 |  |
| Signature | Inkomplete Tattoo Co. | Fighting Panthers | Lucia | Torso | One style $1,290 |  |
| Signature | Inkomplete Tattoo Co. | Gambler Patchwork | Jason | Right Arm | One style $2,225 |  |
| Signature | Inkomplete Tattoo Co. | Impaled Snake | Lucia | Torso | One style $455 |  |
| Signature | Inkomplete Tattoo Co. | Kissing Bench | Lucia | Torso | One style $705 |  |
| Signature | Inkomplete Tattoo Co. | Life ＆ Death Patchwork | Jason | Torso | One style $4,225 |  |
| Signature | Inkomplete Tattoo Co. | Matador | Jason | Right Arm | One style $860 |  |
| Signature | Inkomplete Tattoo Co. | Military Knife Pinup | Jason | Left Arm | One style $1,400 |  |
| Signature | Inkomplete Tattoo Co. | Mythic Patchwork | Lucia | Torso | One style $4,450 |  |
| Signature | Inkomplete Tattoo Co. | Pharaoh's Horses | Jason | Torso | One style $1,670 |  |
| Signature | Inkomplete Tattoo Co. | Pool Reaper | Jason | Right Leg | One style $1,175 |  |
| Signature | Inkomplete Tattoo Co. | Rearing Cobra | Jason | Right Leg | One style $770 |  |
| Signature | Inkomplete Tattoo Co. | Seafarer Patchwork | Lucia | Back | One style $6,150 |  |
| Signature | Inkomplete Tattoo Co. | Skull Crescent Moon | Lucia | Head & Neck | One style $95 |  |
| Signature | Inkomplete Tattoo Co. | Touching Hands | Lucia | Back Left Leg | One style $465 |  |
| Signature | Inkomplete Tattoo Co. | Tough to Love | Jason | Torso | One style $480 |  |
| Signature | Inkomplete Tattoo Co. | Unlucky in Love Patchwork | Jason | Left Arm | One style $3,200 |  |
| Signature | Inkomplete Tattoo Co. | Voyager Patchwork | Jason | Right Leg | One style $3,100 |  |
| Signature | Inkomplete Tattoo Co. | Wildride Patchwork | Jason | Left Leg | One style $6,800 |  |
| Signature | Inkomplete Tattoo Co. | Winged Demon | Lucia | Torso | One style $510 |  |
| Signature | Inkomplete Tattoo Co. | Winged Devil | Lucia | Back | One style $780 |  |
| Signature | Layin' Ink | Chained Beauty | Lucia | Right Arm | One style $1,930 |  |
| Signature | Layin' Ink | Cherub ＆ Masks | Lucia | Torso | One style $465 |  |
| Signature | Layin' Ink | City Lady | Jason | Right Leg | One style $3,790 |  |
| Signature | Layin' Ink | Crime of Passion | Jason | Right Arm | One style $4,720 |  |
| Signature | Layin' Ink | Dancing With Death | Lucia | Back Left Leg | One style $6,310 |  |
| Signature | Layin' Ink | Death's Embrace | Lucia | Back | One style $7,290 |  |
| Signature | Layin' Ink | Death's Gamble | Jason | Left Leg | One style $3,100 |  |
| Signature | Layin' Ink | Deathly Duo | Jason | Back | One style $7,560 |  |
| Signature | Layin' Ink | Drama Masks ＆ Dice | Lucia | Left Arm | One style $1,360 |  |
| Signature | Layin' Ink | Duval | Jason | Back | One style $2,430 |  |
| Signature | Layin' Ink | Female Reaper | Jason | Torso | One style $2,580 |  |
| Signature | Layin' Ink | Film Noir Beauty | Jason | Right Arm | One style $1,490 |  |
| Signature | Layin' Ink | Hand Of Fate | Lucia | Right Leg | One style $4,600 |  |
| Signature | Layin' Ink | Hidden Sorrow | Lucia | Left Arm | One style $1,830 |  |
| Signature | Layin' Ink | Life Sentence | Jason | Right Arm | One style $1,540 |  |
| Signature | Layin' Ink | Medusa's Gaze | Jason | Right Arm | One style $2,850 |  |
| Signature | Layin' Ink | Momentos de Suerte | Jason | Torso | One style $3,060 |  |
| Signature | Layin' Ink | Pride ＆ Protection | Lucia | Back | One style $6,950 |  |
| Signature | Layin' Ink | Queen Of Thorns | Lucia | Back | One style $5,080 |  |
| Signature | Layin' Ink | Reaper With Peacock | Lucia | Right Leg | One style $3,510 |  |
| Signature | Layin' Ink | Shackled Rose | Lucia | Right Arm | One style $570 |  |
| Signature | Layin' Ink | Skulls ＆ Roses | Lucia | Left Leg | One style $3,330 |  |
| Signature | Layin' Ink | Skulls ＆ Web | Jason | Head & Neck | One style $820 |  |
| Signature | Layin' Ink | Smoking Revolver ＆ Dice | Jason | Left Arm | One style $1,800 |  |
| Signature | Layin' Ink | Soy Como Soy | Lucia | Torso | One style $1,580 |  |
| Signature | Layin' Ink | Till Death Do Us Part | Jason | Torso | One style $2,100 |  |
| Signature | Layin' Ink | Trapped By Grief | Lucia | Back Right Leg | One style $1,240 |  |
| Signature | Layin' Ink | Vice City Graphic | Jason | Left Arm | One style $450 |  |
| Signature | Layin' Ink | Vida Loca | Lucia | Front Legs | One style $3,800 |  |
| Signature | Layin' Ink | Wishing Web | Jason | Right Arm | One style $4,070 |  |
| Signature | TWA Ponya Tattoo | Blooming Rifle | Lucia | Right Leg | One style $3,440 |  |
| Signature | TWA Ponya Tattoo | Blossoming Portrait | Lucia | Back Right Leg | One style $2,710 |  |
| Signature | TWA Ponya Tattoo | Blowing Smoke | Jason | Right Arm | One style $2,470 |  |
| Signature | TWA Ponya Tattoo | Bunching Floral | Lucia | Right Arm | One style $3,950 |  |
| Signature | TWA Ponya Tattoo | Cardinal Snake | Jason | Left Arm | One style $2,540 |  |
| Signature | TWA Ponya Tattoo | Cherub Soldier | Jason | Right Arm | One style $2,100 |  |
| Signature | TWA Ponya Tattoo | Death's Head | Lucia | Left Arm | One style $2,340 |  |
| Signature | TWA Ponya Tattoo | Death's Maiden | Jason | Right Arm | One style $4,650 |  |
| Signature | TWA Ponya Tattoo | Dollar Rose | Jason | Left Leg | One style $1,720 |  |
| Signature | TWA Ponya Tattoo | Embellished Dollar Sign | Jason | Left Arm | One style $1,215 |  |
| Signature | TWA Ponya Tattoo | Fairy Pinup | Lucia | Back | One style $1,900 |  |
| Signature | TWA Ponya Tattoo | Family | Lucia | Right Leg | One style $370 |  |
| Signature | TWA Ponya Tattoo | Feline Warrios | Jason | Right Arm | One style $4,750 |  |
| Signature | TWA Ponya Tattoo | Flower Dragon | Lucia | Right Leg | One style $4,620 |  |
| Signature | TWA Ponya Tattoo | Flowering Skulls | Jason | Back Right Leg | One style $3,750 |  |
| Signature | TWA Ponya Tattoo | Gorilla King | Jason | Back Left Leg | One style $2,810 |  |
| Signature | TWA Ponya Tattoo | Hibiscus | Lucia | Right Leg | One style $1,510 |  |
| Signature | TWA Ponya Tattoo | Island Vices | Jason | Right Arm | One style $3,900 |  |
| Signature | TWA Ponya Tattoo | Koi | Lucia | Left Arm | One style $635 |  |
| Signature | TWA Ponya Tattoo | Medusa | Jason | Back | One style $8,600 |  |
| Signature | TWA Ponya Tattoo | Metamorphosis | Lucia | Right Arm | One style $5,350 |  |
| Signature | TWA Ponya Tattoo | Nautical Journey | Jason | Right Arm | One style $2,980 |  |
| Signature | TWA Ponya Tattoo | Pirate's Voyage | Lucia | Left Leg | One style $6,390 |  |
| Signature | TWA Ponya Tattoo | Ship's Warning | Jason | Right Leg | One style $7,300 |  |
| Signature | TWA Ponya Tattoo | Skewered Skulls | Jason | Back Left Leg | One style $3,050 |  |
| Signature | TWA Ponya Tattoo | Smoking Floral | Lucia | Left Arm | One style $6,800 |  |
| Signature | TWA Ponya Tattoo | Tiger Butterfly | Lucia | Back Left Leg | One style $1,875 |  |
| Signature | TWA Ponya Tattoo | Trailing Ram Skull | Lucia | Back | One style $8,250 |  |
| Signature | TWA Ponya Tattoo | Vampiric Skull | Jason | Right Arm | One style $1,660 |  |
| Signature | The Inked Mermaid | Batle Royale | Jason | Back | One style $8,120 |  |
| Signature | The Inked Mermaid | Batwoman | Jason | Torso | One style $1,870 |  |
| Signature | The Inked Mermaid | Boxer ＆ Rose | Lucia | Right Leg | One style $1,010 |  |
| Signature | The Inked Mermaid | Butterfly Portrait | Lucia | Torso | One style $1,630 |  |
| Signature | The Inked Mermaid | Cherry Skulls | Jason | Left Arm | One style $390 |  |
| Signature | The Inked Mermaid | Cowboy | Jason | Back Right Leg | One style $1,355 |  |
| Signature | The Inked Mermaid | Cowgirl | Jason | Right Arm | One style $505 |  |
| Signature | The Inked Mermaid | Deathlock Patchwork | Jason | Left Leg | One style $4,540 |  |
| Signature | The Inked Mermaid | Demon Biker | Lucia | Back Left Leg | One style $1,290 |  |
| Signature | The Inked Mermaid | Dragon's Sacrifice | Lucia | Right Arm | One style $1,850 |  |
| Signature | The Inked Mermaid | Dual Hearts | Lucia | Left Arm | One style $415 |  |
| Signature | The Inked Mermaid | Dual Morality | Lucia | Front Legs | One style $9,150 |  |
| Signature | The Inked Mermaid | Duality Patchwork | Jason | Front Legs | One style $5,790 |  |
| Signature | The Inked Mermaid | Female Warriors | Lucia | Front Legs | One style $3,160 |  |
| Signature | The Inked Mermaid | Flaming Panther | Jason | Left Arm | One style $1,560 |  |
| Signature | The Inked Mermaid | Flying Tiger | Lucia | Right Arm | One style $2,100 |  |
| Signature | The Inked Mermaid | Folklore Frog Patchwork | Jason | Right Arm | One style $3,095 |  |
| Signature | The Inked Mermaid | Garden Of Eden | Lucia | Back | One style $5,970 |  |
| Signature | The Inked Mermaid | Gilded Dagger | Jason | Right Arm | One style $425 |  |
| Signature | The Inked Mermaid | Leafy Flower | Lucia | Left Leg | One style $745 |  |
| Signature | The Inked Mermaid | Masked Portrait | Lucia | Head & Neck | One style $505 |  |
| Signature | The Inked Mermaid | Panther Head | Jason | Head & Neck | One style $560 |  |
| Signature | The Inked Mermaid | Reaper's Finger | Jason | Right Arm | One style $1,680 |  |
| Signature | The Inked Mermaid | Rose Garden | Lucia | Back | One style $5,420 |  |
| Signature | The Inked Mermaid | Spiked Heart | Lucia | Right Arm | One style $1,440 |  |
| Signature | The Inked Mermaid | Tiger Eating Snake | Jason | Back Left Leg | One style $1,800 |  |
| Signature | The Inked Mermaid | Two Cranes | Lucia | Torso | One style $2,310 |  |
| Signature | The Inked Mermaid | Unnatural Death Patchwork | Jason | Left Arm | One style $2,400 |  |
| Signature | The Inked Mermaid | Virtue ＆ Vice | Lucia | Front Legs | One style $9,410 |  |
| Signature | The Inked Mermaid | Winged Leopard | Lucia | Left Leg | One style $3,330 |  |
| Signature | The Inked Mermaid | Winged Tiger | Jason | Torso | One style $2,340 |  |
| Standard | Any parlour | Alligator | Jason | Torso | Outline $480, Shaded $1,070, Coloured $1,430 |  |
| Standard | Any parlour | Anchor | Jason | Head & Neck | One style $53 |  |
| Standard | Any parlour | Angel Wings | Lucia | Back | Outline $1,200, Shaded $2,600, Coloured $3,950 |  |
| Standard | Any parlour | Barbed Wire | Jason | Left Arm | Outline $110, Shaded $160, Coloured $290 |  |
| Standard | Any parlour | Barbed Wire | Lucia | Torso | Outline $230, Shaded $410, Coloured $650 |  |
| Standard | Any parlour | Bow | Lucia | Right Arm | Outline $62, Shaded $145, Coloured $190 |  |
| Standard | Any parlour | Boxer | Lucia | Right Leg | Outline $250, Shaded $485, Coloured $875 |  |
| Standard | Any parlour | Bulldog | Jason | Right Arm | Outline $185, Shaded $420, Coloured $550 |  |
| Standard | Any parlour | Butterfly | Lucia | Left Arm | Outline $140, Shaded $200, Coloured $315 |  |
| Standard | Any parlour | Butterfly Dagger | Lucia | Right Arm | Outline $110, Shaded $195, Coloured $320 |  |
| Standard | Any parlour | Celestial | Lucia | Torso | Outline $250, Shaded $480, Coloured $630 |  |
| Standard | Any parlour | Cherries | Lucia | Right Arm | Outline $110, Shaded $265, Coloured $380 |  |
| Standard | Any parlour | Cherry Blossoms ＆ Clouds | Jason | Right Arm | Outline $680, Shaded $1,680, Coloured $2,200 |  |
| Standard | Any parlour | Cherub | Lucia | Right Arm | Outline $86, Shaded $215, Coloured $295 |  |
| Standard | Any parlour | Chrysanthemum | Lucia | Right Arm | Outline $410, Shaded $870, Coloured $1,390 |  |
| Standard | Any parlour | Cobra | Jason | Head & Neck | Outline $200, Shaded $415, Coloured $640 |  |
| Standard | Any parlour | Crane | Lucia | Back | Outline $600, Shaded $1,470, Coloured $1,920 |  |
| Standard | Any parlour | Dagger | Jason | Right Arm | Outline $136, Shaded $210, Coloured $290 |  |
| Standard | Any parlour | Dagger Through Hearts | Lucia | Right Arm | Outline $55, Shaded $120, Coloured $190 |  |
| Standard | Any parlour | Diamond | Jason | Head & Neck | Outline $69, Shaded $165, Coloured $230 |  |
| Standard | Any parlour | Do It Anyway | Lucia | Left Arm | One style $55 |  |
| Standard | Any parlour | Dollar Sign | Jason | Left Arm | Outline $95, Shaded $155, Coloured $270 |  |
| Standard | Any parlour | Dolphin | Lucia | Right Leg | Outline $75, Shaded $130, Coloured $190 |  |
| Standard | Any parlour | Dotted Fan | Lucia | Head & Neck | Outline $68, Shaded $110, Coloured $145 |  |
| Standard | Any parlour | Dragonfly | Lucia | Right Arm | Outline $75, Shaded $165, Coloured $265 |  |
| Standard | Any parlour | Drama Masks | Lucia | Right Arm | Outline $90, Shaded $195, Coloured $325 |  |
| Standard | Any parlour | Eagle | Jason | Torso | Outline $400, Shaded $830, Coloured $1,150 |  |
| Standard | Any parlour | Eagle & Snake | Jason | Back | Outline $1,980, Shaded $4,285, Coloured $6,690 |  |
| Standard | Any parlour | Eastern Dragon | Jason | Back | Outline $1,975, Shaded $4,520, Coloured $6,825 |  |
| Standard | Any parlour | Eastern Dragon | Lucia | Right Leg | Outline $1,175, Shaded $2,450, Coloured $3,900 |  |
| Standard | Any parlour | Embellished Design | Lucia | Left Leg | Outline $260, Shaded $430, Coloured $610 |  |
| Standard | Any parlour | Embellished Line | Lucia | Back | Outline $460, Shaded $790, Coloured $920 |  |
| Standard | Any parlour | Fast Life | Lucia | Head & Neck | One style $70 |  |
| Standard | Any parlour | Feather | Lucia | Left Arm | Outline $140, Shaded $210, Coloured $320 |  |
| Standard | Any parlour | Fire | Jason | Right Arm | Outline $340, Shaded $580, Coloured $1,090 |  |
| Standard | Any parlour | Flail | Jason | Torso | Outline $370, Shaded $990, Coloured $1,075 |  |
| Standard | Any parlour | Flames | Lucia | Left Arm | Outline $64, Shaded $96, Coloured $159 |  |
| Standard | Any parlour | Flaming 8-Ball | Jason | Left Arm | Outline $170, Shaded $310, Coloured $490 |  |
| Standard | Any parlour | Flaming Dice | Lucia | Right Arm | Outline $68, Shaded $185, Coloured $290 |  |
| Standard | Any parlour | Flaming Torch | Jason | Back Left Leg | Outline $370, Shaded $820, Coloured $1,290 |  |
| Standard | Any parlour | Flower | Lucia | Left Arm | Outline $94, Shaded $170, Coloured $265 |  |
| Standard | Any parlour | Four Suits | Jason | Right Arm | Outline $150, Shaded $340, Coloured $445 |  |
| Standard | Any parlour | Gentleman Skull | Jason | Right Arm | Outline $140, Shaded $330, Coloured $420 |  |
| Standard | Any parlour | Gorilla | Jason | Back Right Leg | Outline $510, Shaded $1,320, Coloured $1,580 |  |
| Standard | Any parlour | Hammerhead | Jason | Back Left Leg | Outline $460, Shaded $720, Coloured $1,265 |  |
| Standard | Any parlour | Hannya Mask | Jason | Head & Neck | Outline $425, Shaded $790, Coloured $1,245 |  |
| Standard | Any parlour | Hooked Fish | Jason | Left Leg | Outline $800, Shaded $1,750, Coloured $2,620 |  |
| Standard | Any parlour | Irezumi Waves | Jason | Left Leg | Outline $2,000, Coloured $7,200 |  |
| Standard | Any parlour | Leaves | Lucia | Head & Neck | Outline $72, Shaded $115, Coloured $220 |  |
| Standard | Any parlour | Liberty City | Lucia | Head & Neck | Outline $90, Shaded $135, Coloured $170 |  |
| Standard | Any parlour | Life's A Gamble | Lucia | Right Arm | One style $165 |  |
| Standard | Any parlour | Lips | Jason | Head & Neck | Coloured $70 |  |
| Standard | Any parlour | Lotus | Lucia | Back | Outline $450, Shaded $1,170, Coloured $1,510 |  |
| Standard | Any parlour | Man's Ruin | Jason | Right Arm | Outline $390, Shaded $690, Coloured $1,180 |  |
| Standard | Any parlour | Martini | Lucia | Left Arm | Outline $60, Shaded $135, Coloured $190 |  |
| Standard | Any parlour | Nails | Jason | Head & Neck | Outline $70, Shaded $135 |  |
| Standard | Any parlour | Nautical Star | Jason | Left Leg | Outline $145, Shaded $310 |  |
| Standard | Any parlour | Ornamental | Lucia | Right Arm | Outline $120, Shaded $200, Coloured $275 |  |
| Standard | Any parlour | Ornate Line | Lucia | Left Arm | Outline $112, Shaded $240, Coloured $320 |  |
| Standard | Any parlour | Ornate Symbol | Lucia | Head & Neck | Outline $92, Shaded $170, Coloured $260 |  |
| Standard | Any parlour | Palm Tree | Lucia | Left Leg | Outline $65, Shaded $145, Coloured $195 |  |
| Standard | Any parlour | Panther | Jason | Right Arm | Outline $210, Shaded $590, Coloured $710 |  |
| Standard | Any parlour | Paradise | Jason | Right Arm | Outline $130, Shaded $275, Coloured $410 |  |
| Standard | Any parlour | Parrot | Jason | Right Leg | Outline $540, Shaded $800, Coloured $1,750 |  |
| Standard | Any parlour | Patriot Beer | Jason | Left Leg | Outline $155, Shaded $320, Coloured $420 |  |
| Standard | Any parlour | Peacock | Lucia | Back | Outline $1,100, Shaded $2,450, Coloured $4,100 |  |
| Standard | Any parlour | Reaper Head | Jason | Right Arm | Outline $460, Shaded $1,120, Coloured $1,380 |  |
| Standard | Any parlour | Reaper ＆ Raven | Jason | Back | Outline $2,250, Shaded $4,700, Coloured $7,000 |  |
| Standard | Any parlour | Relentless Script | Lucia | Right Arm | One style $89 |  |
| Standard | Any parlour | Rose | Jason | Head & Neck | Outline $195, Shaded $365, Coloured $675 |  |
| Standard | Any parlour | Rose | Lucia | Head & Neck | Outline $170, Shaded $310, Coloured $430 |  |
| Standard | Any parlour | Rose & Dagger | Jason | Left Arm | Outline $330, Shaded $680, Coloured $1,145 |  |
| Standard | Any parlour | Sad Jester | Lucia | Right Arm | Outline $105, Shaded $260, Coloured $375 |  |
| Standard | Any parlour | Sailor Knot | Jason | Left Arm | Outline $85, Shaded $125, Coloured $245 |  |
| Standard | Any parlour | Sakura Branch | Lucia | Left Leg | Outline $1,600, Shaded $3,450, Coloured $5,700 |  |
| Standard | Any parlour | Scorpion | Jason | Right Arm | Outline $180, Shaded $360, Coloured $585 |  |
| Standard | Any parlour | Scorpion | Lucia | Torso | Outline $205, Shaded $470, Coloured $700 |  |
| Standard | Any parlour | Scythe | Jason | Head & Neck | Outline $95, Shaded $170, Coloured $255 |  |
| Standard | Any parlour | Seahorse | Jason | Left Arm | Outline $245, Shaded $450, Coloured $730 |  |
| Standard | Any parlour | Ship ＆ Anchor | Jason | Left Leg | Outline $370, Shaded $1,180, Coloured $1,490 |  |
| Standard | Any parlour | Sin Miedo | Lucia | Right Arm | Outline $90, Shaded $180, Coloured $240 |  |
| Standard | Any parlour | Siren | Jason | Right Leg | Outline $670, Shaded $1,140, Coloured $2,275 |  |
| Standard | Any parlour | Skeleton Hand | Lucia | Right Leg | Outline $80, Shaded $215 |  |
| Standard | Any parlour | Skull ＆ Crossbones | Jason | Left Arm | Outline $135, Shaded $280, Coloured $335 |  |
| Standard | Any parlour | Skull ＆ Crossbones | Lucia | Left Arm | Outline $75, Shaded $170, Coloured $230 |  |
| Standard | Any parlour | Snake | Jason | Right Arm | Outline $210, Shaded $480, Coloured $650 |  |
| Standard | Any parlour | Snake | Lucia | Torso | Outline $350, Shaded $620, Coloured $970 |  |
| Standard | Any parlour | Sparkles | Lucia | Head & Neck | Outline $50, Shaded $90, Coloured $145 |  |
| Standard | Any parlour | Spider | Jason | Head & Neck | Outline $180, Shaded $290, Coloured $520 |  |
| Standard | Any parlour | Spider | Lucia | Back | Outline $105, Shaded $220, Coloured $265 |  |
| Standard | Any parlour | Spider Web | Jason | Right Arm | Outline $100, Shaded $225 |  |
| Standard | Any parlour | Stars | Lucia | Torso | Outline $190, Shaded $395, Coloured $625 |  |
| Standard | Any parlour | Swallow | Jason | Head & Neck | Outline $110, Shaded $240, Coloured $385 |  |
| Standard | Any parlour | Sword | Lucia | Left Arm | Outline $74, Shaded $125 |  |
| Standard | Any parlour | Tiger | Jason | Torso | Outline $540, Shaded $1,225, Coloured $1,860 |  |
| Standard | Any parlour | Tribal | Jason | Right Arm | Outline $810, Shaded $1,450, Coloured $2,100 |  |
| Standard | Any parlour | Tribal Butterfly | Lucia | Back | Outline $400, Shaded $760, Coloured $1,080 |  |
| Standard | Any parlour | Twin Tigers | Lucia | Back | Outline $830, Shaded $1,490, Coloured $2,475 |  |
| Standard | Any parlour | Vice | Jason | Left Arm | Outline $100, Shaded $180, Coloured $260 |  |
| Standard | Any parlour | Winged Skull | Jason | Back | Outline $160, Shaded $350, Coloured $470 |  |
| Standard | Any parlour | Wolf | Jason | Right Leg | Outline $590, Shaded $1,450, Coloured $1,730 |  |
| Standard | Any parlour | Wreath | Jason | Head & Neck | Outline $390, Shaded $875, Coloured $1,300 |  |
| Award | Any parlour | Backyard Wrestler Belt | Jason | Torso | One style $2,270 | Scan its tattoo magazine. |
| Award | Any parlour | Barracuda | Both | Right Arm | One style $785 | Catch a Great Barracuda. |
| Award | Any parlour | Beached Cargo | Both | Right Leg | One style $1,540 | Scan its tattoo magazine. |
| Award | Any parlour | Boone Speedway | Both | Back | One style $955 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | Brainwashed | Both | Right Arm | One style $2,230 | Finish the brainwashing secret in Chapter 3. |
| Award | Any parlour | Bravado Buffalo | Both | Left Leg | One style $1,210 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | Candy Fish | Both | Right Arm | One style $855 | Catch the Candy Fish in Lake Leonida with the Candy Cane lure, from the garage at the Anti Sugar Residence in Ambrosia. |
| Award | Any parlour | Circles of Hell Demon Boss | Both | Back | One style $8,300 | Win the Circles of Hell night fight. |
| Award | Any parlour | Circles of Hell Skull | Jason | Back | One style $410 | Scan its tattoo magazine. |
| Award | Any parlour | Circles of Hell Skull | Lucia | Head & Neck | One style $410 | Scan its tattoo magazine. |
| Award | Any parlour | Demon Knight | Both | Left Arm | One style $1,030 | Win the Circles of Hell night fight. |
| Award | Any parlour | Demoness | Jason | Right Arm | One style $1,240 | Win the Circles of Hell night fight. |
| Award | Any parlour | Demoness | Lucia | Torso | One style $1,240 | Win the Circles of Hell night fight. |
| Award | Any parlour | Dirty Mud Ride | Both | Back | One style $6,945 | Racing reward, probably for winning every Thrillbilly Mud Club race. |
| Award | Any parlour | Even Death Can't Part Us | Jason | Back Right Leg | One style $1,710 | Scan its tattoo magazine. |
| Award | Any parlour | Evolution Sculpture | Jason | Back | One style $4,830 | Train Jason to Strength 4 out of 4. One site says it's listed after a Chapter 4 gym mission instead. |
| Award | Any parlour | Exploder | Both | Back Left Leg | One style $1,820 | Win the Circles of Hell night fight. |
| Award | Any parlour | Fairyland Forest Gnome | Jason | Back Right Leg | One style $1,480 | Scan its tattoo magazine. |
| Award | Any parlour | Fairyland Forest Gnome | Lucia | Back Left Leg | One style $1,480 | Scan its tattoo magazine. |
| Award | Any parlour | Fishing Hooks | Jason | Torso | One style $625 | Catch 35 of the 40 fish species (one site). |
| Award | Any parlour | Fishing Slogans | Lucia | Right Arm | One style $1,670 | Catch 35 of the 40 fish species (one site). |
| Award | Any parlour | Glide or Die Hovercraft | Both | Torso | One style $780 | Scan its tattoo magazine. |
| Award | Any parlour | Graffiti Point | Both | Right Arm | One style $1,655 | Scan its tattoo magazine. |
| Award | Any parlour | Griffin Range Adept | Both | Back | One style $5,890 | Earn medals at Griffin Shooting Range. |
| Award | Any parlour | Griffin Range Master | Both | Torso | One style $1,895 | Earn medals at Griffin Shooting Range; gold on every course gives one of its two designs. |
| Award | Any parlour | Heavy Hitter | Both | Back | One style $6,120 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | Home Street Home | Both | Right Arm | One style $1,710 | Scan its tattoo magazine. |
| Award | Any parlour | Humanatee | Lucia | Back Right Leg | One style $2,130 | Scan its tattoo magazine. |
| Award | Any parlour | Los Santos Panic | Both | Left Arm | One style $585 | Score at 50 different basketball hoops. |
| Award | Any parlour | Luchadora | Lucia | Left Arm | One style $1,580 | Scan its tattoo magazine. |
| Award | Any parlour | Mahi Mahi | Both | Right Arm | One style $830 | Catch a Mahi-Mahi. |
| Award | Any parlour | Mandala Portrait | Lucia | Torso | One style $1,610 | Listed after a Chapter 4 gym mission (one site). |
| Award | Any parlour | Men Are From Mars | Jason | Right Arm | One style $1,270 | Scan its tattoo magazine. |
| Award | Any parlour | Mind Maze | Both | Left Leg | One style $2,120 | Finish the Mushroom Trip. |
| Award | Any parlour | Nagasaki SFB 1000 | Both | Left Arm | One style $1,988 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | No Limits Biker | Both | Right Leg | One style $1,340 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | No Prep Stunts | Both | Torso | One style $2,330 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | One Life, One Love | Lucia | Back Right Leg | One style $1,710 | Scan its tattoo magazine. |
| Award | Any parlour | Pool Shark | Both | Left Arm | One style $740 | Win at pool. |
| Award | Any parlour | Progen Emerus | Both | Left Arm | One style $1,570 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | Rodgers Ranch | Both | Right Arm | One style $585 | Earn medals at Rodgers Ranch. |
| Award | Any parlour | Rodgers Ranger | Both | Right Arm | One style $1,070 | Earn medals at Rodgers Ranch; gold on every course gives one of its two designs. |
| Award | Any parlour | San Andreas Knights | Both | Back Left Leg | One style $640 | Score at 50 different basketball hoops. |
| Award | Any parlour | Seductive Mermaid | Jason | Back Left Leg | One style $2,130 | Scan its tattoo magazine. |
| Award | Any parlour | Tarpon | Both | Right Arm | One style $690 | Catch an Atlantic Tarpon. |
| Award | Any parlour | Tee'd Off Dino | Both | Torso | One style $1,190 | Scan its tattoo magazine. |
| Award | Any parlour | The Bridge to Enlightenment | Both | Left Arm | One style $1,315 | Scan its tattoo magazine. |
| Award | Any parlour | The Freedom Raft | Both | Right Arm | One style $565 | Scan its tattoo magazine. |
| Award | Any parlour | The High Priestess Tarot | Lucia | Back Left Leg | One style $1,350 | Scan its tattoo magazine. |
| Award | Any parlour | The Race Begins | Both | Right Arm | One style $780 | Racing reward. Nobody has pinned down which race gives which design, so finish as many as you can. |
| Award | Any parlour | The Tower Tarot | Jason | Back Right Leg | One style $1,350 | Scan its tattoo magazine. |
| Award | Any parlour | Vice City Monster Sculpture | Both | Right Arm | One style $2,360 | Scan its tattoo magazine. |
| Award | Any parlour | Vice City Narcos | Both | Right Arm | One style $780 | Score at 50 different basketball hoops. |
| Award | Any parlour | Wandering Cowboy | Jason | Right Arm | One style $1,110 | Scan its tattoo magazine. |
| Award | Any parlour | Wandering Cowgirl | Lucia | Right Arm | One style $1,110 | Scan its tattoo magazine. |
| Award | Any parlour | Women Are From Venus | Lucia | Left Arm | One style $1,270 | Scan its tattoo magazine. |
| Award | Any parlour | Yellowfin Tuna | Both | Right Arm | One style $720 | Catch a Yellowfin Tuna. |
| Award | Any parlour | Zombie Deer | Both | Torso | One style $2,410 | Scan its tattoo magazine. |
| Award | Electric Fang Tattoo | Butterfly Lady | Both | Back | One style $6,620 | Win the arcade cabinet in this parlour. |
| Special | Any parlour | Afortunada | Lucia | Right Arm | One style $1,490 | Ultimate Edition: turns up from Chapter 4. |
| Special | Any parlour | Death Not Today | Jason | Right Arm | One style $1,490 | Ultimate Edition: turns up from Chapter 4. |
| Special | Any parlour | Grassrivers Gator | Jason | Right Arm | One style $1,985 | Ultimate Edition: turns up from Chapter 4. |
| Special | Any parlour | Japanese Blooms | Lucia | Left Arm | One style $7,175 | Ultimate Edition: turns up from Chapter 4. |
| Special | Any parlour | Mother's Nature | Lucia | Back | One style $6,700 | Ultimate Edition: turns up from Chapter 4. |
| Special | Any parlour | Si Dubitas, Impetum Fac | Jason | Back | One style $6,315 | Ultimate Edition: turns up from Chapter 4. |

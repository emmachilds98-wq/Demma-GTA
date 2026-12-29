# Private site: source review (11 Dec 2026, lane 2)

Emma, 11 Dec 19:31: "review all our sources and now add the info we can put in the private cloudflare version. also remove source info ... unless necessary for video links or things we cant recreate". 19:32: "then search for more guides, sites, videos, posts and more gta 6 specialised info we can now use".

## How private-only info gets in
- Pictures: private repo `Demma-GTA-pics` (pics.json), built by `tools/private_pics.py` into `site/data/extra.js` (see memory `private-pictures.md`). Only Emma's PC can push that repo.
- Text (new 11 Dec): `text.json` in the same private repo, `{"more": {"<item id>": "card note"}, "tips": [["<Tips topic>", [[q, a], ...]]]}`. It becomes `EXTRA.more` (a yellow note on any card that uses `acts()`) and `EXTRA.tips` (rows merged into Tips). Lane 2 drafts it in `/mnt/project-files/private/text.json`; the PC pictures thread copies it into the repo and rebuilds.
- Credits: the private site (`PRIV`, built by lane 1) hides source credits, Sources boxes and outbound guide links; video credits and video links stay.

## What each source held back, and what changes now
Facts were always allowed in our own words, so the text gap is small. Privacy mainly unlocks pictures, word-for-word lists and the "see more" content we used to link out to.

| Source | Held back before | Private site can now take |
|---|---|---|
| gtafits.com | item renders | done: 1,210 renders live (pictures thread) |
| gta6bible.com | vehicle pictures | done in part; since 29 Dec 2026 it shows a human check to tools, so no more fetching |
| viced.gg | salon and parlour shots | done: 128 shots |
| Game8 | images (403 on direct open), full piece lists | the lists we linked out to: every piece, colour and price is already in CLOTHES from GTA Town and gtafits, so nothing is lost when the links are hidden |
| GTA Town (gtatown.com) | piece pictures | pictures: next for the pictures thread |
| GTABase | no page-by-page pull of the vehicle database | per-vehicle register cost, sell value, tracker and seats for the cars that lack them (VDB is in data/weapons.js, lane 2; next step for lane 2, private text.json only). Map data stays off limits: it's obfuscated, don't decode |
| MapGenie, MapMaster | second source only, no bulk copy | still only a position check: our layers already match or beat their counts (cards 601, hidden packages 289, flamingos 123, doubloons 84, street art 114) |
| Open GTA 6 Map | its screenshots | screenshots for finds that have no picture (pictures thread) |
| Reddit, X | images | pictures for clothes and hair where no CC BY video exists (pictures thread) |
| YouTube (standard licence) | frames only from CC BY videos | frames from any video, credited (video credit stays) |
| GTA 6 Wiki, gtadb, Rockstar | nothing held back | no change |
| gta6database, MeowDB, Fandom, ViMap, gta.wiki | blocked or no permission | still no tools against them; only pages Emma opens or saves herself |

## New sources found 11 Dec (not used before)
- **Team Respawn tracker** (teamrespawn.net/gta-6/tracker): map and 100% tracker, 596 cards, 194 hidden packages, 117 meteorites. Cross-check counts.
- **Shackmaps** (shacknews.com, GTA 6 interactive map): story missions, activities, cards, animals, stunts.
- **lostgamer.io**: interactive map.
- Also seen, already known: tracker.gg map, progressbar.gg checklist, gta6map.io, game-checklists.com, MapMaster, GTABase map.
- Activity facts this batch: BoostingFactory racing guide, eGamersWorld race list, G2A fitness guide, Mobalytics gym map, Red Bull Ultimate Edition list, Push Square Ultimate guide.

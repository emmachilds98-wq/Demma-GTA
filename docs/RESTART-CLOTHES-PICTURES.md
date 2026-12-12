# Restart plan: clothes, tattoos and Your look pictures (10 Dec 2026, end of clothes thread)

Emma (10 Dec): "finish clothes, tattoos and all Your look item pictures"; at 90% usage she asked for a clear plan for a new team. Rules: `docs/HANDOFF.md` §1–3 and `docs/LOW-USAGE.md` (Sonnet for routine work, one push per batch, few chat replies). Emma never takes screenshots.

## Done today
- Edition-exclusive check: Stock 305 (83 pieces) and the other Ultimate extras were already in. Only gap was Goodtime Gear (Wonder Whale, Macca the Gator pieces, blue tab); shop note added. No guide names the individual pieces (needs footage).
- Jewellery audit (`docs/JEWELLERY-FIXES.md`): 10 rows set to both characters, 24 bad pictures detached.
- 7 car tips (SWEEP-SEEN has the unread leads).

## Not started: new capture
No capture ran. The PC repo is current (pulled to ebb575b6 earlier); the Browser pane asked for YouTube access and was interrupted, so ask again (`request_access` site https://www.youtube.com).
Counts: 268 clothes pieces without a picture (`docs/CLOTHES-NO-PICTURE.md`), salon looks 35 of 414 pictured at last count, tattoos about 360 bare (263 "Any parlour") per `docs/lanes/images.md`; rerun `node tools/coverage.js --md docs/COVERAGE.md` for live numbers.
Footage searches on 10 Dec (batches 97-98) found no new CC BY videos; search again for new uploads first (`find_cc_videos.js`, spaced queries), then follow `.claude/skills/stills-batch`.

## Rules learned (apply before any new batch)
1. Before registering a still, read the menu overlay: it names the shop AND the character ("STORE - JASON"). Set `who` on every still (`pipeline.py --who VID=J|L`). Today's audit found 10 items labelled for the wrong character.
2. Reject frames that are website screenshots or other creators' map/guide pages, blank or dark frames, street scenes, subscribe or caption overlays, in-game map screens with no item, and the wrong colourway or print.
3. A still must show the named item on screen or directly after its menu frame; a spot check by contact sheet of the overlay area catches most errors.
4. If a still shows the other character from the row's label, set the row to both (on-screen evidence wins), log it, never delete the item.

## Other sources for pictures (Emma OK'd Reddit, X and social media)
Facts and names only are safe. Images from Reddit, X, Facebook, Instagram, TikTok or guide sites are NOT licensed for reuse; use them as leads to find the item name and then a CC BY video. Only official Rockstar media, CC BY stills and the approved CC map sources are used as pictures (HANDOFF §1).

## Leads left
Videos: VzIIbgwlbYg (75 min, special clothes, masks, bikinis), UuxCvTn_tpc (Mr Lawrence, all items J+L), SO_JLt1pJNg. Goodtime Gear: find any footage of the Wonder Whale mannequins. Unread car-trick sources: see SWEEP-SEEN.

## New CC BY leads found 11 Dec (licence line confirmed on the watch pages, not yet in stills.json) (CAPTURED 11 Dec: all three rejected, see lanes/images.md batch 99; do not retry)
All by How to Everything (https://www.youtube.com/@HowtoEverything01): bOqnezOBgFM "EVERY CLOTHING ITEM In GTA 6 (Jason & Lucia)" (1:57), w0qTrXQVBW0 "ALL Discovered STYLES (79 Outfits & Watches)" (8:11), cnXXa356kEA "How To Collect Lucia's Clothes From ANDY" (1:17). Watch the first two for menus that show names; the other new-looking hits from the same search (Stock 305, tattoos, hairstyles, barbers, secret Lucia hairstyles, skirts) are already registered. Search used 7 queries on 11 Dec in the Browser pane (YouTube access now allowed on the PC).
Free garages (item 8) done: see Log 11 Dec.

Capture note (11 Dec): this cloud thread's built-in browser pane is small (800x609), shows YouTube's consent dialog and ads, and has no stored `__cap2` / `__exp` scripts, so a run from here would be slow and costly. Run the three leads from a PC session in the Claude desktop app (Brave tab, receiver, `pipeline.py`) with `/stills-batch`.

## Update 11 Dec (end of pictures run, stopped at 86% usage)
Live (f0ec913): 3 mask stills (Luchador, Half Respirator, Surgical Mask). Next targets, in order: (1) bare cars and guns with CC BY footage, e.g. x1SViO6Ec48 (Vapid Aleutian review), then `find_cc_videos.js` searches for single-store tours; (2) unchecked CC BY leads hdZVmO2EMrU, OIyROBcroVE, 9gA9_1zW_qk, KaJSiq7q9l4; (3) tattoos (~360 bare) and salon looks via single-character tours. Capture in the Brave tab with `__cap2`/receiver; use a fresh DB name (next ccgta95); post only your own keys on export. See docs/lanes/images.md batch 99-100.

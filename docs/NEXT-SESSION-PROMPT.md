# Next-team prompt (refreshed 5 Dec 2026, 16:00 UTC)

Paste this into a new Claude Code session. Picture work (steps 1 to 3) needs the **Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`** on Emma's PC, because YouTube blocks cloud sessions and the stills come through the built-in browser. Steps 4 to 10 work in a cloud session. Section 0 of `docs/HANDOFF.md` has the recommended thread breakdown (one picture-capture thread on the PC, the rest in the cloud), the picture method that works best (Creative Commons playthroughs with timestamped chapters, frames pulled off the PC with a one-command Remote Control session) and lessons. If you split the work into parallel threads, give each thread one row of the to-do table at the top of section 3 of `docs/HANDOFF.md` and keep the lanes in `docs/ACCURACY.md` §6.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Read CLAUDE.md, then docs/HANDOFF.md (section 0 first: thread breakdown, best method, "Saving usage" (follow it: I watch my usage), lessons; then rules, current state, what's left), then docs/ACCURACY.md. Use docs/HISTORY.md only to look up details.

About me: I'm in Chapter 2 (Ultimate Edition), next mission New Look. Nothing from Chapter 3 or later may show at Chapter 2: no names, pins, pictures or hints. Shops, salons, ATMs and other non-story places always show. Quality matters, but I watch my usage: follow "Saving usage" in HANDOFF section 0 (scout with storyboards, small plans, one-call searches, stop when a batch is live). Spoiler-light, UK English, built for my phone.

Sources: the list in CLAUDE.md (GTA 6 Wiki, gtadb.org, Mysteries of Leonida, Open GTA 6 Map, Rockstar media, YouTube for facts with pictures only as stills from CC BY videos; guide sites for facts only, in your own words). Use more sources where needed as long as the info checks out against those. Reddit and X are OK for facts and locations only (never their pictures), marked "(one source)" until a second source agrees. Never MeowDB, Fandom, ViMap, gta6database or leaked files; never fetch gta.wiki. How to Everything videos are fine when they show real gameplay.

Start with git pull and git status; there are no open PRs. Then work through the table "The to-do list in order" at the top of section 3 of docs/HANDOFF.md, one row per thread if you run several, and say in your first Log line which row you took:
PC lane (the Claude desktop app on my PC; only one capture thread at a time):
1. Clothes and hairstyle pictures (salon looks, Jason's hairstyle magazines, clothing finds, Bargain World and Pearl House) with /stills-batch. Ask me first whether I'll take salon screenshots during New Look.
2. Special-weapon and gun pictures, Chapters 0 to 2 first (item 5 has the plan).
3. Pins from in-game map footage, only when 1 and 2 run out of good videos.
Cloud lanes:
4. App usability fixes from docs/UX-TEST.md, P1 first: the Back button must stay in the app, the main search must find guns, cars, shops, salons and map places, and the More tab and the map must take me back to where I was. Add those checks to tools/smoke.js.
5. Map clean-up (section 3 item 11: only our pins on the detailed map, upscale the poster), then UX-TEST P2 (map pin count, nearest gas station, filter chips).
6. Special-weapon stats: settle the clashes and find second guides.
7. Guns and cars catalogue facts (item 8), then Car stats filters and a search box in the car builder.
8. Your look extras (more jewellery, hats and glasses; second sources).
9. Secrets leftovers, then the Chapters 4 and 5 content sweep.
10. Usability polish (UX-TEST P3) and housekeeping.
Waiting on me or others, don't chase: my saved GTA Wiki pages, gta6database's reply, gtadb's map tiles (only use them once they say yes; don't get round their 403).

For every batch: pull first, run node tools/check_accuracy.js (must say 0 problems at Ch 2) and node tools/smoke.js, check at about 420 px with no console errors, commit and push to main, add a short entry to the Log in docs/HANDOFF.md, and end with /go-live. Ask me before anything that can't be undone.
```

## Car builder: stages left (Emma agreed "build it in stages", 5 Dec 2026)
Stage 1 is live (Collect → Tools → Car builder; see the HANDOFF log entry "Car builder (stage 1 of 3)"). Emma allows videos and social media as sources for this (banned sites in CLAUDE.md still apply; MeowDB and gta.wiki stay off-limits). Mark anything with a single source as unconfirmed.
- **Stage 2** is done (guns-and-cars catalogue thread, `VDB` 184 with `VINFO`). Car builder uses it.
- **Stage 3, guns**: gun builder shows which shops sell each gun with map pins, and the SM-69 kit is in. Still 8 of 62 guns with guide-confirmed kits (`GKIT`); PD-90/FRA suppressor prices ($1,417, gtavibes) are next. Moses' garage needs a map pin.
- Missing numbers: turbo/supercharger, stage 1 engine, transmission level 1, and anything for bikes.

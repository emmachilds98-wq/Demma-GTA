# Next-team prompt (refreshed 5 Dec 2026)

Paste this into a new Claude Code session. Picture work (steps 1 and 2) needs the **Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`** on Emma's PC, because YouTube blocks cloud sessions and the stills come through the built-in browser. Steps 3 to 7 also work in a cloud session. If you split the work into parallel threads, give each thread one numbered step from section 3 of `docs/HANDOFF.md` and keep the lanes in `docs/ACCURACY.md` §6.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Read CLAUDE.md, then docs/HANDOFF.md (rules, current state, what's left), then docs/ACCURACY.md. Use docs/HISTORY.md only to look up details.

About me: I'm in Chapter 2 (Ultimate Edition), next mission New Look. Nothing from Chapter 3 or later may show at Chapter 2: no names, pins, pictures or hints. Shops, salons, ATMs and other non-story places always show. Quality matters more than saving tokens, but don't waste them. Spoiler-light, UK English, built for my phone.

Sources: the list in CLAUDE.md (GTA 6 Wiki, gtadb.org, Mysteries of Leonida, Open GTA 6 Map, Rockstar media, YouTube for facts with pictures only as stills from CC BY videos; guide sites for facts only, in your own words). Use more sources where needed as long as the info checks out against those. Reddit and X are OK for facts and locations only (never their pictures), marked "(one source)" until a second source agrees. Never MeowDB, Fandom, ViMap, gta6database, How to Everything or leaked files; never fetch gta.wiki.

Start with git pull and git status; there are no open PRs. Then work through section 3 of docs/HANDOFF.md in order (one numbered step per thread if you run several):
0. Finish stills batch 24: 392 frames are already captured on my PC (IndexedDB ccgta26 in the built-in browser; not yet transferred out of it). Follow the Log entry "batch 24 captured, NOT yet registered" in docs/HANDOFF.md: pick frames, register, build, go live.
1. Clothes and hairstyle pictures (salon looks, Jason's hairstyle magazines, clothing finds, shop fronts), using /stills-batch on my PC. Ask me whether I'll take salon screenshots during New Look.
2. Special-weapon and gun pictures (the step-by-step plan is item 5 there), Chapters 0 to 2 first.
3. Car builder stages 2 and 3 (Log entry "Car builder (stage 1 of 3)"): more vehicles in VDB, then a gun builder coverage check with Ammu-Nation map links. Videos and social media are fine for facts.
4. Pins: every ring pin was checked on 5 Dec; docs/PIN-CHECKS.md gives each one a status. Left: 61 one-source rings (confirm with a gtadb landmark, a second source within ~50 m, or an in-game map frame: method in the Log, "footage batch 3/4"), 10 where sources disagree (CONFLICTS.md, 5 Dec rows), and the Chapter 3 mission start spots still on the chapter base. Keep PIN-CHECKS.md up to date as rings change.
5. Sharper base map: mt/5 is AI-upscaled for now. I emailed gtadb on 5 Dec for their real tiles; only use them once they say yes (section 3 item 9 has the steps). Don't get round their 403.
6. (Done 5 Dec: REVIEW.md 11 near me, 12 planner, 13b own map pins.) Nothing left there.
7. Secrets sweep leftovers, then the Chapters 4 and 5 content sweep.

For every batch: pull first, run node tools/check_accuracy.js (must say 0 problems at Ch 2) and node tools/smoke.js, check at about 420 px with no console errors, commit and push to main, add a short entry to the Log in docs/HANDOFF.md, and end with /go-live. Ask me before anything that can't be undone.
```

## Car builder: stages left (Emma agreed "build it in stages", 5 Dec 2026)
Stage 1 is live (Collect → Tools → Car builder; see the HANDOFF log entry "Car builder (stage 1 of 3)"). Emma allows videos and social media as sources for this (banned sites in CLAUDE.md still apply; MeowDB and gta.wiki stay off-limits). Mark anything with a single source as unconfirmed.
- **Stage 2, more vehicles**: grow `VDB` in `data/weapons.js` (currently 24, including bikes and one boat; no aircraft yet). Add stats where guides read them, a `VKIT` entry when a guide lists a car's own menu, `VEFF` where a car's numbers differ from the Ganado's, and `VSHOPV` picks. Boats and aircraft can't be kept or modded.
- **Stage 3, guns**: the gun builder covers all 62 guns, but only 7 have guide-confirmed part kits (`GKIT` in index.html). Fill more from guides and videos, and add Ammu-Nation map-pin buttons (`data-pin` with a SHOPS id) to the builder and the gun cards.
- Missing numbers: turbo/supercharger, stage 1 engine, transmission level 1, and anything for bikes.

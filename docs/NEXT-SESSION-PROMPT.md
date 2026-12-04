# Next-team prompt (written 4 Dec 2026)

Paste this into a new Claude Code session in the **Claude desktop app, opened on `C:\Users\Emma\Downloads\Demma-GTA`** (step 2 needs the built-in browser on Emma's PC; the rest also works in a cloud session). If you split the work into parallel threads again, give each thread one numbered step from section 3 of `docs/HANDOFF.md` and keep the lanes in `docs/ACCURACY.md` §6.

```text
You're taking over my GTA VI companion guide (repo emmachilds98-wq/Demma-GTA, live on GitHub Pages). Read CLAUDE.md, then docs/HANDOFF.md (the whole handover: state, rules, what's left), then docs/ACCURACY.md. Use docs/HISTORY.md only to look up details.

About me: I'm in Chapter 2 (Ultimate Edition), next mission New Look. Nothing from Chapter 3 or later may show at Chapter 2: no names, pins, pictures or hints. Quality matters more than saving tokens, but don't waste them. Spoiler-light, UK English, built for my phone.

Sources: GTA 6 Wiki, gtadb.org, Mysteries of Leonida, Rockstar media, and YouTube (facts and places, credit each video; pictures only as stills from CC BY videos). Guide sites for facts only, in your own words. Never MeowDB, Fandom, ViMap, gta6database, How to Everything or leaked files; never fetch gta.wiki.

Start with git pull and git status in my folder; commit and push anything left over. Then work through section 3 of docs/HANDOFF.md in order:
1. Merge the open PRs #6 to #9 one at a time (keep every row in docs/CONFLICTS.md), check, /go-live.
2. Bring over YouTube stills batch 20 (338 frames waiting in the built-in browser's IndexedDB ccgta21), pick and build them, /go-live.
3. Content sweep for Chapters 4 and 5.
4. Remaining estimated pins, then remaining pictures.

For every batch: pull first, run node tools/check_accuracy.js (must say 0 problems at Ch 2), check at about 420 px with no console errors, commit and push, add a short entry to the Log in docs/HANDOFF.md, and end with /go-live. Ask me before anything that can't be undone.
```

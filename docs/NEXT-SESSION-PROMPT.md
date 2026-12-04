# Project threads: starter prompts (written 4 Dec 2026)

The upgrades are split into four threads. Each one is a Claude Code session in the desktop app, opened on `C:\Users\Emma\Downloads\Demma-GTA`. Name each session after its thread and keep going back to the same session for that kind of work.

**How they share the code.** Every thread edits `index.html`, so:
- Run **one thread at a time** in this folder. If you want two at once, start the second one in its own worktree (the session's "worktree" option); cloud threads each have their own copy.
- Each thread follows `docs/ACCURACY.md`: pull before every batch, stay in its lane (§6), run `node tools/check_accuracy.js` before /go-live.
- Every thread starts with `git pull` and ends with **/go-live**, so the next thread starts from what's live.
- Only the **Pictures** thread captures YouTube stills (capture names and `stills.json` would clash otherwise).
- Each thread adds its entry to `docs/HANDOFF.md` and updates the **Now** section.

---

## 1. Pictures (local sessions only: YouTube blocks cloud ones)

```text
Pictures thread for my GTA VI guide. Read CLAUDE.md, the Now section of docs/HANDOFF.md and docs/VIDEO-STILLS.md first. git pull, then work through this list, one /stills-batch at a time, and /go-live after each batch:
1. Cars still showing outlines: d10 '90 Elegy, d12 '80 Impaler, d16 Kamacho. Try GTA 6 Wiki pictures first (gw- keys, like gw-alvino-v1 on d22), then Rockstar media, then CC BY stills.
2. New finds seen in batch 17: the Mercenary LMG 6 (s2o1mxQ7EAk @39/@45) and Samasan M7 (TMTyeMas66Y @41-43). Add them as g finds once their chapter is known, then attach the frames.
3. Gun rows still without a picture (w1 w9 w11 w12 w29 w31 w32 w35 w37-w40) and finds g5 g6 g7 g15 g17 g24.
4. Salon looks: the CC BY salon videos only show starter menus. Look for another allowed source (GTA 6 Wiki, Rockstar) before more YouTube searches.
Follow the content rules in CLAUDE.md strictly. Check at 420 px, nothing from later chapters at mine (Chapter 2).
```

## 2. Map (local or cloud)

```text
Map thread for my GTA VI guide. Read CLAUDE.md and the Now section plus the two latest map entries in docs/HANDOFF.md. git pull, then:
1. Check the map's start view: on a fresh device set to Chapter 2 from the home screen it opened on the Keys, not Port Gellhorn. Fix it if it's a bug.
2. Test the "Which one?" list for pins in one spot (openGroup) at high zoom; it wasn't hit in the last test.
3. A "you are here in the story" pin: where my next story mission starts, marked differently, with a button to jump to it.
4. Gang operations (GOPS, go1-go39) as an optional pin type, chapter-gated like everything else.
5. Any other map improvements you spot, phone first.
Check each change at 420 px with no console errors, then /go-live.
```

## 3. Content and walkthroughs (local or cloud)

```text
Content thread for my GTA VI guide. Read CLAUDE.md, the Now section of docs/HANDOFF.md and docs/TAKEOVER-PLAN.md. git pull, then:
1. Go through the Open list in the Now section: the garage price clash, r31 pictures, and ask me before merging v24/e53.
2. Use my hand-saved GTA Wiki pages if I've attached any (never fetch gta.wiki yourself).
3. Fill thin spots for my current chapter (Chapter 2, next "New Look") first, then Chapter 3: side jobs, encounters, missables, tips. Facts in our own words, spoiler-light, UK English.
/go-live after each chunk.
```

## 4. App and design (local or cloud)

```text
App and design thread for my GTA VI guide. Read CLAUDE.md, docs/PLAN.md (Phase 3) and the Now section of docs/HANDOFF.md. git pull, then do a phone-first pass on the screens outside the map: Now, Missions, Collect, More. Look for cramped layouts, slow loading of picture packs, things that are hard to tap, and anything a guide site offers that we're missing. Propose a short list, do the clear wins, ask me about bigger changes. Check at 420 px, no console errors, nothing from later chapters showing, then /go-live.
```

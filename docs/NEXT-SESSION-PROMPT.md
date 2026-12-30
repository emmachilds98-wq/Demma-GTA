# Starter prompts

*Refreshed 29 Dec 2026 for a team with only GitHub and Emma's PC. State and rules: `docs/HANDOFF.md`. What to do: `docs/UPGRADE-PLAN.md`. Where facts come from: `docs/SOURCES.md`. How to check: `docs/CHECKS.md`.*

## Start here
- **The plan**: `docs/DIRECTION.md` (redesign, 30 Dec 2026). Read it before any design, menu or page work. The new design is the normal one on the private site and `?vi=1` elsewhere; Emma approves each screen before it replaces a live one.
- **What it is**: Emma and Dave's own GTA VI companion, a one-page web app. She is in Chapter 3 with the Ultimate Edition and wants no spoilers in chat (counts, never later names).
- **Two repos**: `emmachilds98-wq/Demma-GTA` (public: app, data, docs) and `emmachilds98-wq/Demma-GTA-pics` (private: pictures from other sites). Never put the second one's pictures in the first.
- **Two sites, one push**: a push to `main` publishes https://emmachilds98-wq.github.io/Demma-GTA/ and her private copy https://demma-gta.pages.dev/ (`docs/CLOUDFLARE.md`).
- **You must be signed in to**: Claude, and GitHub with write access to both repos. The Cloudflare secrets and the picture key are already stored in the public repo's GitHub settings, and no team needs their values. Emma has the share link to the private site.
- **Check and go live**: run the checks `docs/CHECKS.md` "Check by what changed" lists for your change (docs only: none; data text: `check_accuracy.js`; app code: plus `smoke.js` and `regress.js` at 420 px), all at 0 problems, output cut to the last lines. Pull `main`, commit, push to `main`, wait for the Pages run to pass (about 10 minutes). If only its deploy step fails, start a fresh run: `gh api -X POST repos/emmachilds98-wq/Demma-GTA/actions/workflows/pages.yml/dispatches -f ref=main`.
- **On her PC**: the public repo is at `C:\Users\Emma\Downloads\Demma-GTA`. It is behind GitHub until you `git pull`.

## Work left, best first (all of it is ready to start)
1. **A photo for every map pin** (about 3,000, private site only, needs her PC). Emma, 29 Dec: "they can start the work". Steps: `docs/UPGRADE-PLAN.md`; how the jobs run: `docs/PC-PHOTO-JOBS.md`.
2. **Outfits, worn** (34 outfit cards and 13 clothes, private site only, needs her PC). Capture frames from YouTube try-on videos in the Claude app's browser, never by downloading the video. This was on hold on 29 Dec and is now ready too. Lists: `docs/PC-PHOTO-LIST.md` parts 5 and 6 and `docs/lanes/outfit-photo-needs.md`; method: `docs/VIDEO-STILLS.md`. The Dan Allen Gaming try-on videos worked before.
3. **The rest of the finds sweep** (cloud is fine): cars, loot spots and scenes found on 29 Dec but not in the app yet, plus the thin older cards. `docs/SWEEP-SEEN.md`, "Full finds sweep".
4. **The other named photos**: `docs/PC-PHOTO-LIST.md` in order.
5. **Everything else ranked**: `docs/UPGRADE-PLAN.md` (R and T tables, then "Ranked").

## Prompts
Paste one block into a new Claude Code session. Cloud is fine for the app and data lanes; the pictures lane needs the Claude desktop app opened on `C:\Users\Emma\Downloads\Demma-GTA`.

| Lane | Progress file | Model |
|---|---|---|
| App (UI, search, map controls, tools) | `docs/lanes/usability.md` | Opus |
| Data (content, map pins, looks; one theme per batch) | `docs/lanes/content.md`, `map.md`, `looks.md` | Sonnet (Opus for reviews) |
| Pictures (Emma's PC only) | `docs/lanes/images.md` | Sonnet |

**App or data thread** (replace LANE with the lane file name, e.g. `content`):
```text
Take over the LANE lane of my GTA VI guide (repo emmachilds98-wq/Demma-GTA). git pull, then read only CLAUDE.md, docs/DIRECTION.md, docs/HANDOFF.md §1-3, docs/UPGRADE-PLAN.md and the top of docs/lanes/LANE.md (plus docs/ACCURACY.md and docs/SOURCES.md if you touch facts or pins). Take the top open item for this lane in UPGRADE-PLAN as one big batch: bulk sources first, grep docs/SWEEP-SEEN.md before reading any source. At the end: only the checks docs/CHECKS.md "Check by what changed" lists for this batch, with output cut to the last lines (| tail -3); look at changed screens with tools/look.js or SMOKE_SHOTS, not new scripts. Push live straight away without asking: pull main, commit, git push origin HEAD:main HEAD:<your branch>, confirm the Pages run passed. Then one Log entry in HANDOFF (max 3 lines), strike the item in UPGRADE-PLAN, one Progress line in the lane file. Standard effort, no subagents, grep and line ranges only, one short spoiler-free reply when it's live (I'm in Chapter 3: counts, never later names). I never take screenshots: don't ask.
```

**Pictures thread** (desktop app on my PC):
```text
Carry on the pictures lane of my GTA VI guide. git pull, read CLAUDE.md, docs/HANDOFF.md §1-3 and docs/lanes/images.md (picture needs at the top), then take the top picture gaps in docs/UPGRADE-PLAN.md (Chapter 3 first). Pictures from any site go on the private site only; the public guide takes Rockstar media and CC BY stills (/stills-batch). Then checks, a HANDOFF Log line, a lane Progress line, /go-live. Standard effort, no subagents, one short reply when it's live.
```

**Emma's PC on?** The big photo job is ready to start (Emma, 29 Dec: "they can start the work"): `docs/UPGRADE-PLAN.md` "a photo for every map pin" (about 3,000 pins, private site only). How to run it: `docs/PC-PHOTO-JOBS.md`.

**On Emma's PC?** Work through `docs/PC-PHOTO-LIST.md` in order (every photo the cloud can't fetch).

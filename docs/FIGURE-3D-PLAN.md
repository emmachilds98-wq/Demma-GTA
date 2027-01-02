# 3D Lucia and Jason: the plan

*Written 30 Dec 2026 for the team that will build it. It stands on its own. Prices and licences were read on 30 Dec 2026; check them again before paying or installing. Nothing below has been built yet unless it says so; **§14 has the current status**.*

## 0. Read this first
**What this is**: a dress-up page in a private, non-commercial fan guide to GTA VI, used by the two people playing it. We are making our own turning 3D figures of Lucia and Jason so outfits can be tried on. Both are fictional adult characters. The figures always wear clothes or plain underwear.

**What goes in**
- Our own models, built with MakeHuman (CC0) today and MetaHuman or Blender next, each used under its own licence.
- Hair and clothes we make ourselves.
- Rockstar's published screenshots and salon videos, looked at for shape, colour and style.

**What stays out**: game files, leaked or extracted models, anything from MetaForge or GTA 6 Fits, downloaded videos, and photos of real people.

**Whose design it is**: the characters belong to Rockstar Games and Take-Two. This is unofficial fan work, and nobody has given us permission for it. The figure is for the private site only: not sold, not offered for download, not on the public guide.

**Where picture pixels are used**
| Part | Pixels from pictures? |
|---|---|
| Current face, hair and body | The skin, eyes and lashes start from MakeHuman's CC0 pictures, repainted. Rockstar pictures were used to measure where features sit |
| 4K face (commit `5af79746`) | **Yes.** Its skin was made from Rockstar's 4K screenshots, which are Rockstar's copyright. It is kept for the record and is not the way forward |
| New face in this plan | No. Skin is matched by eye and painted |
| Clothes in this plan | No. Shop pictures are looked at; colours and prints are redrawn |

**Tasks.** Each stands alone. Take the first open one, finish it, push it, stop.
| # | Task | Needs | Done when |
|---|---|---|---|
| 1 | **First version done 30 Dec** (`look: 2` in `src.js`; `?look=1` shows the old one). Better light and skin, eye and hair materials in the viewer. Reuse on the new head | Nothing new | Same figure looks more natural in front, three-quarter and phone-size pictures; old look still selectable |
| 2 | Reference notes for Lucia: head shape, brows, lips, hairline, two hairstyles, in words with video times | Nothing new | One page another person could sculpt from |
| 3 | Unreal Engine 5.9 is being installed by Emma (30 Dec, `C:\Program Files\Epic Games\UE_5.9`). Still to add: **MetaHuman Creator Core Data** (launcher, Library, arrow by Launch, Options) and Blender | Emma finishes the installs | A stock MetaHuman opens |
| 4 | Shape Lucia's head in MetaHuman Creator, starting from its presets | 2, 3 | Clay pictures beside the official screenshots |
| 5 | Skin, eyes and brows on that head | 4 | One front and one three-quarter picture |
| 6 | Two hairstyles as hair cards | 3 | Each one shown on the head |
| 7 | Put head and hair in our web viewer | 1, 5, 6 | Turns smoothly on a phone. **Show Emma (gate 1)** |

Later tasks (body, clothes, Jason, Studio) are stages 3 to 7 in §7 and wait for Emma's answer at gate 1. If something here seems wrong to you, say which step and why, and carry on with the tasks it doesn't touch.

## 1. The short version
- **Goal**: Lucia and Jason as turning 3D figures in the Studio, looking as close to the game as we can get, with clothes that fit and drape, changeable hair, colours, body sliders, camera views, saved looks, undo and pictures.
- **What failed**: a generic free body (MakeHuman) with a face, hair and clothes built by code. Five rounds, last verdict "worse". Don't start another round of tweaks on it.
- **Recommended**: make both people as **MetaHumans** (Epic's realistic digital humans, free for this use), with the head shaped by hand in its own tools to match official pictures. Then export to our own light web viewer and dress them with our own cloth.
- **First step**: a **face and hair test of Lucia only** (stages 0 to 2). Emma judges it before any body, clothes or Jason work.
- **Expect**: a convincing likeness in the same style and quality class, not the game's own model. Skin, eyes and hair should improve most. The exact likeness is the main risk, and nothing guarantees it.

## 2. What Emma asked for
| Ask | Detail |
|---|---|
| Look | "as close to in game"; "game realistic model of lucia like the website"; now both models |
| Lucia's default body | Max fitness, normal body fat, six pack not prominent |
| Jason's default body | Max fitness |
| Sliders | Weight and fitness like MetaForge's, and more, with a reset to the defaults above |
| Clothes | Must fit and drape on the body, at every slider position |
| Hair | Varying styles, from the video in §4 |
| Functions | The same kinds MetaForge's wardrobe has (§9) |
| Links | "dont link to their site" |
| Ownership | "no we will make it": our own models |

**Verdicts so far, in order**
| Round | What was shown | Emma |
|---|---|---|
| 1 | MakeHuman Lucia, sliders, four fitted garments | "no keep improving" |
| 2 | Own strand hair, own tee and hoodie | "improve further" |
| 3 | Own shorts and flip-flops, softer face | "improve the face more" |
| 4 | Face warped to features measured in six small game pictures | "use better reference images the whole face looks wrong" |
| 5 | Face reshaped and textured from Rockstar's 4K screenshots | "worse" |

**Lessons**
1. The team thought round 5 was much closer. It was judged worse. Our own eye and a falling fit error (.0261 to .0198) did not predict the verdict, so **show early and at normal size**.
2. Warping a generic head to match marks gets the features in place but not the person. The underlying bone structure, eyelids and lips stayed generic.
3. Painting photos onto the head brought baked-in light, dark eye make-up and mirrored brows.
4. The helmet-like hair hurt the likeness as much as the face did.
5. Small copies of pictures mislead. Use originals.

## 3. What can be reused
Code is in draft PR 100, branch `claude/project-thread-dhtftx`, folder `figure3d/` (start with its README).

| Piece | Where | Use it for |
|---|---|---|
| Web viewer: sliders, layers, colours, camera views, about 1.3 MB of figure data | `figure3d/web/src.js`, `index.html` | Keep. Replace the skin, eye and hair materials |
| Body grid: 3 weights x 3 fitness levels, blended live | `build/build.py` | Same idea with MetaHuman bodies (§7) |
| Own clothes: grown from the body, cut, draped, hemmed | `build/shell.py`, `build/flop.py` | Close-fitting pieces; needs pointing at the new body |
| Poke-through check, and layers pushed clear of each other | `build/build.py`, `layer` in `src.js` | Keep as the clothes test |
| Camera solving: finds the turn, lens and distance of a game picture | `git show 5af79746:figure3d/build/face_fit.py` | Very useful: compare our head with the game from the same camera |
| Round 5 face | commit `5af79746` | Reference only |
| Round 4 face | current branch | Only as a fallback |

**On Emma's PC only** (git-ignored, `Demma-GTA/.fig3d/`): `refs/` (35 Rockstar originals at 3840x2160), `rg.py` (reference crops), `shade.py` (our head in clay from each picture's camera), `cmp5.py` (side-by-side sheet), the Python setup in `venv/`, `go.sh`. If that folder is gone, download the originals again from rockstargames.com/VI/media/screenshots.

**In the private pictures repo** (`Demma-GTA-pics`): 18 real full looks in `figures/` (12 Lucia, 6 Jason), and about 1,600 shop pieces cut out and sharpened (`tools/figure/README.md`). Look at those for clothes colours and prints; redraw, don't copy pixels.

**The PC**: RTX 5070 (12 GB), 32 GB memory, about 198 GB free. The Epic Games Launcher is there and Unreal Engine 5.9 was installing on 30 Dec. **Blender itself is not installed** (C: and D: checked); only Claude's Blender connector is, and it needs Blender running with its add-on. D: has about 1.8 TB free.

## 4. Reference pictures
**Lucia: https://www.youtube.com/watch?v=xfYu3PIdrNk** (Emma's pick; MrRedRivers, 10:32, 4K). Sampled at four points, not watched in full. It is a much better reference than anything used so far: large, sharp, calm expression, camera close.

| Time | Shows |
|---|---|
| 0:17 | Short slick back, near side-on: nose, lips, jaw, ear |
| 1:38 | Buzz cut, near side-on: **the skull shape with no hair in the way** |
| 5:06 | Loose bun, front three-quarter, brightest light seen: best for skin and lips |
| 8:45 on | Hair colours; 9:47 is long straight hair, front three-quarter |

**Jason: https://www.youtube.com/watch?v=8LXpV-dFCuU** (same maker, 17:29, 4K). Hairstyles from 0:00, creative styles 6:39, colours 13:59, beards 15:35. The one point sampled (0:23) was a sharp three-quarter close-up. Look for a buzz cut and a clean shave first.

**Also**: Rockstar's 4K originals (§3). The best for Lucia were Jason_and_Lucia_01 (near side) and Lucia_Caminos_02, 06, 09, 10 and 13.

**Gaps**: no exact front, exact side or back of the head was seen. The salon light is coloured and comes from one side. Both characters may wear different make-up between shots. If a view is missing, watch other salon and tattoo videos before guessing.

**Rules for using them**
- Neither video is Creative Commons. **Watch them and write notes.** Don't download them, save frames, upload them anywhere or make textures from them.
- For measuring and side-by-side sheets use Rockstar's published 4K screenshots (§3). Keep those sheets out of this public repo.
- YouTube shows adverts after most jumps. Let the video play on, or make few jumps.
- Note the time of 12 to 15 useful moments per person: buzz cut near side, three-quarter both ways if available, nearest to front, tied-back hair, and 4 to 6 hairstyles.

## 5. The options, compared
| Method | Likely realism | Clothes and sliders | Cost | Main risk |
|---|---|---|---|---|
| **A. MetaHuman, head shaped in its own tools (recommended)** | High for skin, eyes, teeth and hair; likeness depends on the shaping | Yes. Every body shares one layout, so shapes blend and clothes carry over | Free under $1M a year | Likeness; the web export needs work |
| B. Character Creator 5 + Headshot 3 | High; makes the head **and its skin** from front and side pictures | Yes, with its own body, clothes and hair library | About $498 list for a starter bundle; Headshot alone $199 | Cost; web use of its content must be checked in its licence first |
| C. Straight image-to-3D (Tripo, Rodin and similar) | Good from afar, soft or melted up close; hair is a lump | No. Each result has a different layout, no sliders | $20 to $30 a month | Not usable as the final figure, and it would mean uploading pictures we don't own. Not used |
| D. Reconstruct from video frames (photogrammetry, Gaussian heads) | Could be very high from the filmed side | Poor: hard to dress, reshape or change hair | Free tools | The salon camera barely moves round and the hair changes. Skullptor, the best new head tool, is licensed for research only |
| E. Hand sculpt in Blender | As good as the sculptor | Yes, if built on the MetaHuman layout | Free | Needs real character-art skill; Claude alone is weak here |
| F. Pay a character artist | Highest | Yes, if asked for (§5 note) | Get quotes; not priced here | Money, time, and they must work from pictures, not game files |
| G. Another round on MakeHuman | Low | Already works | Free | Has failed five times |

**Why A**: it replaces exactly the parts that failed (skin, eyes, lids, hair, bone structure) with professional ones, keeps sliders and clothes possible, costs nothing to test, and its licence covers this. **B is the fallback** if A's face test fails on skin or likeness. **F** is the honest answer if both fail.

*If F: ask for the MetaHuman layout, separate head, hair and body files, FBX or GLB, 4K skin maps, hair as cards, and the right to use it privately.*

**Checked facts behind this**
- MetaHuman is free under $1M a year, may be used in other engines and software, and may be used in workflows that involve AI. It may **not** be used to train or improve AI ([licence](https://www.metahuman.com/license)).
- Since version 5.8, any human mesh, head and body, can be turned into a full MetaHuman, including scans and AI-made meshes ([From Custom Mesh](https://dev.epicgames.com/documentation/en-us/metahuman/metahuman-creator-from-custom-mesh-tool-in-unreal-engine?application_version=5.8)). This is what makes A practical now.
- It has no picture-to-face button and makes no skin from pictures. We supply the shape and do the skin match ourselves.
- An open-source route from MetaHuman to a web page exists and its makers tested it on an iPhone X: [mh-to-glb-anim-pipe](https://github.com/Telegamez/mh-to-glb-anim-pipe) (MIT). Its files are about 40 MB, and its known gaps are eyelashes, the shadow over the eyes, scalp colour under hair and clothing colours.
- Hunyuan3D's licence excludes the UK, output included: **don't use it**. TRELLIS.2 is freely licensed but asks for 24 GB of graphics memory, twice what the PC has.
- Free plans matter: Tripo's free results are **public**, so never use it for this. Tripo Pro ($20 a month billed yearly) and Rodin Creator ($30 a month) are private and take several views.

## 6. Before starting: Emma's yes is needed for
| Item | Size or cost | Needed for |
|---|---|---|
| Unreal Engine 5.9 + MetaHuman Creator Core Data (steps below were written from the 5.8 guide) | Roughly 40 GB (estimate) plus about 16 GB download and 35 GB free space | Stage 1 |
| Epic account sign-in, and accepting its terms | Free; Emma does this personally | Stage 1. MetaHuman's rigging uses Epic's online service |
| Blender | Free | Stage 1 |
| Hair card add-on | Free (AnyHair, Apache licence, cards still in beta) or Hair Tool, $52 | Stage 2, only if MetaHuman's own hair isn't close |

Ask for them together, once. Nothing in this plan uploads pictures to another company.

## 7. The build, stage by stage
Work on the branch, never in the live app. **Stop at each gate until Emma has answered.**

### Stage 0: references and the comparison sheet
1. Write the notes in §4 for Lucia: time, hairstyle and light for each moment, then her features in words.
2. Mark features in Rockstar's 4K screenshots and solve each picture's camera with `face_fit.py` from `5af79746`. Use several starting turns; cameras settled on wrong turns before.
3. Build one comparison sheet: official screenshot and ours, same camera, same crop, similar light. Include one at the size the figure will really have on a phone.

*Done when*: at least five solved cameras cover near-side to near-front, and features drawn back on the frames land where they should.

### Stage 1: Lucia's head
1. **Start from presets.** Blend the nearest MetaHuman presets for overall head shape, then shape skull, jaw, eyes, nose and lips with its sculpt tools, using the notes and the solved cameras.
2. **If the tools can't reach a shape**, export the head, adjust it in Blender, and bring it back with Import > From Custom Mesh. Place the key points by hand round the eyelids, nose wings and lip line.
3. **Correct it from the cameras.** Export the head, compare in clay from every solved camera, and fix the largest error first: skull and jaw width, eye size and spacing, lids, nose, lips. Bring it back with From Template. Repeat two or three times at most.
4. **Skin.** Start from MetaHuman's own skin at the nearest tone, with its pores and fine detail. Match overall colour, then add her particular marks (moles, freckles, brow shape, lip colour) by hand in neutral light. **Do not project photos over the whole face**: that is what went wrong in round 5.
5. **Eyes and brows.** Use MetaHuman's eyes, choose the iris colour by eye, and choose or shape brows separately on each side.

*Check*: view it in Unreal first. If it doesn't look like her there, the web version won't either.

### Stage 2: Lucia's hair, and the web test
1. Make **two** styles: the loose bun with stray curls (5:06) and long straight hair (9:47). Start from the nearest MetaHuman hair and use its card version, which is made for real-time use.
2. If none is close, comb a style in Blender and convert it to cards. Needed: several layers, a soft hairline with baby hairs, darker roots, a scalp tint under the parting.
3. Export to the web with the open-source route above, or its Blender step alone. **Leave out the 51 facial movements** to save size.
4. Put it in our viewer. New materials: skin with soft light bleed, two-layer shine and pores; eyes with a wet surface and a soft shadow under the lids; hair with shine along the strands. Try three.js's standard renderer first; use the newer WebGPU one only if it proves reliable on Emma's iPhone.
5. Light it like the salon frames: one large soft light, a gentle fill, a rim light, and filmic colour.

**GATE 1: show Emma** Lucia head and shoulders, both hairstyles, front, three-quarter and side, beside official screenshots, **plus the turning test page on a phone**. Ask one question: does this read as Lucia?
- Yes: go on.
- Close: one more round on the points Emma names.
- No: stop. Offer B (check its web licence and cost first) or F. No third round.

### Stage 3: bodies and sliders
1. Set Lucia's default body: max fitness, normal body fat, soft six pack. Compare with real full looks in `figures/`.
2. Export the same person at 3 weights x 3 fitness levels. The shared layout means they blend directly, as our viewer already does. Then add bust, waist, hips, shoulders, arms and legs as extra shapes.
3. Check whether the face should change with weight. Keep it slight, so she still reads as Lucia at both ends.
4. Give her a natural standing pose with weight on one leg, posed **before** clothes are draped.

*Done when*: no tearing at any slider corner, and Reset gives exactly the default.

### Stage 4: clothes
About 1,700 shop pieces come down to roughly 40 to 55 garment shapes (older estimate in `docs/DIRECTION.md` §6). Make shapes; get the rest from colours and prints.

1. **Pilot of six**: fitted tee, tank, open zipped hoodie, denim shorts, long trousers, a dress. Add shoes and one hat.
2. **Shape and drape.** Use our `shell.py` for close-fitting pieces. For loose or tailored ones try GarmentCode, which sews flat patterns and drapes them on a chosen body (MIT; its simulator is for non-commercial use only). Drape on all nine bodies so folds change with size.
3. **Detail**: real thickness at hems and cuffs, seams, stitching, buttons and zips, plus a fabric weave map. Flat, paint-only detail is a large part of why ours looked cheap.
4. **Colour and prints** redrawn by us, looking at the shop pictures. Leave real or in-game brand logos plain. The pictures show one angle, so backs must be plain or worked out, and labelled as such where unsure.
5. **Layers**: a fixed order (underwear, top, jacket), hidden skin under cloth, and the existing poke-through check. Aim for under 1% on every pair at every slider corner. The old figures were 0.08% shorts, 1.23% tee and 1.64% hoodie.

New tools can guess a sewing pattern from one picture (SwiftTailor, BSD licence; ChatGarment, Apache licence). Try one on three pieces before relying on it. Avoid OmniFabric unless each part's licence has been checked: some exclude the UK.

**GATE 2: show Emma** full-body Lucia in two complete outfits copied from real looks in `figures/`, beside those pictures, at default, light and heavy. Ask about body, fit and drape separately.

### Stage 5: Jason
Repeat stages 0 to 3 from his video. Do the face clean-shaven first, then stubble and beards as separate hair cards. His default is max fitness. Refit the garments to his body rather than stretching Lucia's.

**GATE 3: show Emma** Jason's face, then his full body in two outfits.

### Stage 6: plug into the Studio
Only after gates 1 to 3 (§8). **GATE 4**: before and after pictures of the Studio page, then Emma's yes, then private site only.

### Stage 7: fill the wardrobe
In batches, most-wanted and owned pieces first, then the remaining hairstyles, hats, glasses and jewellery. Any piece without a 3D version stays a picture tile marked "Not shown on the figure".

## 8. How it connects to the app
The hook is live on `main` in `js/vi.js` (search `VI3D`). A script sets:

`window.VI3D = {ok: true, mount(el, who, picks, cam), body(who)}`

- `mount` runs on **every** repaint. Keep one figure alive and move its canvas into `el`; never rebuild it.
- `picks` is `duPicks(who)`, the picked shop pieces. It needs a lookup from piece id to garment shape, colour and print. Keep it as plain data.
- `cam` is the Studio's camera view. Its "up" is our viewer's `top`; full, face and feet also exist.
- `body(who)` returns the Body tab's controls. Save slider values with the outfit without changing how old outfits load.
- `ok` is only true once the figure has loaded. Otherwise the current real pictures stay, which also covers old phones and offline.
- Load everything only when the Studio opens.
- Follow `docs/CHECKS.md` for app changes, and keep `sw.js` and `index.html` in step.

**Where files go**: this repo is public. MetaHuman files and the finished figures go in the **private** repo and site only. Code and this plan can stay here.

**Budgets to aim for** (our targets, not measured): first view under 8 MB; each hairstyle or garment under 1 MB; under 150,000 triangles on screen; steady 30 frames a second on Emma's iPhone. Use 2K face maps, 1K elsewhere, and compressed textures and meshes. The 40 MB of the open-source route is far too heavy as it is.

## 9. Functions
| Function | Now | Needs the 3D figure |
|---|---|---|
| Catalogue, search, sort, colours | Live | Showing them on the body |
| My looks: save, name, edit, copy, share | Live | A 3D picture for each |
| Shop: total, list, stops on the map | Live | No |
| Undo, redo, reset | Live | Must include sliders |
| Camera: full, upper, face, feet | Live, on pictures | Real camera moves |
| Owned and wanted marks | Live | No |
| Turn and zoom | No | Yes |
| Body sliders and reset | In the trial only | Yes |
| Hair and beard on the figure | No | Yes |
| Take a picture | No | Yes: save the canvas with a plain background |
| Poses and expressions | No | Later extra; needs clothes re-draped for each pose |

## 10. Off limits
- **MetaForge**: its terms forbid bots, scripts and automated tools without permission. Don't open, drive, download, trace or copy from it, and don't use copies someone sends. Emma can still look at it personally. Don't link to it.
- **Game files**: no extracted or leaked models, textures or data, from any site, whatever its label. Many "GTA 6 Lucia" models online are exactly this. The one exception in `CLAUDE.md` covers map positions only.
- **gtafits images**, and any site that blocks tools.
- **Credits**: list every tool and asset that needs it in the app's Credits.

## 11. Risks
| Risk | Plan |
|---|---|
| It looks realistic but not like her | Gate 1 comes before any big work; judged from solved cameras and at normal size |
| MetaHuman pulls the face towards average | Correct on the MetaHuman layout and bring it back with From Template |
| Good in Unreal, worse on the web | The web test is part of gate 1, not left to the end |
| Hair too heavy for a phone | Cards only, one style loaded at a time |
| Too many garments | Shapes first, honest "Not shown" label for the rest |
| Unreal is hard to run by script | Allow for some manual clicks; write each one down |
| Usage limits | Push after every step. Stages 0 to 2 are the only spend before the first verdict |

## 12. Working rules
- Show pictures at **normal size first**, close-ups second, always beside the game.
- Say what is still wrong before saying what improved.
- One question per gate. Record the answer here, word for word.
- After two misses on the same part, change the method, not the settings.
- Ask before installing, paying, uploading or signing up.

## 13. Not checked
The MetaHuman steps come from Epic's documentation and were not tried. Not known: how close MetaHuman's presets and tools can get to these two faces, how scriptable MetaHuman Creator is on this PC, its exact slider names, and speed on Emma's iPhone. Stage 1 and 2 answer all four.

## 14. Status and customisation (added 30 Dec 2026, evening)
**Status (2 Jan 2027, 06:38)**: Lucia's face (v50), body with nine sliders, and her default look are built and work in a phone-size test page on Emma's PC. Files are in the **private** pictures repo, branch `claude/project-thread-nslctd`: `figure3d/lucia/` (notes, sheets, scripts) and the newest `figure3d/webtest-v*/` (slot list from v16 on: `data/slots.json`). Large files are only on the PC, in `D:\DemmaFigures` and its dated backups. The page is not on any site and has not been tried on a real phone. Finish checking the MetaHuman licence for web use before putting it on one.

- **Default look**: what she wears when first played freely, at the start of Chapter 2: long loose waves, no make-up, black biker jacket (our own back design), pale cami, black cargo trousers, dark belt, charcoal high-tops, thin gold hoops and bracelet, short bare nails.
- **Swappable now**: hair, make-up, top, bottoms, belt, jacket, shoes, earrings, bracelet, nails. **Empty slots**: lipstick, necklace, left wrist, rings, glasses, hat, piercings, grills, tattoos.
- **What made her look like a Sim** (Emma, 31 Dec): the page's flat lamps and grey background, no light passing through skin, and over-smoothed painted skin. Fixed in v30 to v32 with sky light, light spreading under the skin, the original MetaHuman skin map tinted to her tone, and hair drawn as single strands. Judge likeness only at a game picture's own angle, lens and expression.
- **Since v32**: golden skin and low warm sun (v33), curlier waves and single-hair brows (v34), leather, fabric and knit detail (v35), hands, trainers, cleaner trousers and a working Shoulders slider (v36), relaxed pose with breathing and blinking, switchable, plain pose kept (v37). Brows, eyes, lips and matte jacket (v38). Face shape fitted to three calm salon views, clearer eyes and lids, finer lashes, fuller brows, more even and lighter skin (v39). Deeper sunset skin, softer brow tails, finer lashes (v40). Gaps now measured and ranked by a script (`gap.py`, private repo); eyes, forehead and hairline improved (v41). Cheeks and nose reshaped from the game's shading (v42). Eyes, mouth and a soft salon light done (v43), hairline, lashes and brows (v44), skin, light and nose tip (v45), mouth and nostrils (v46), eyes and brows (v47). Clearly closer, not yet a full look-alike: lashes, nose bridge and jaw shading followed (v48) but hardly show at phone size, so small shading rounds stopped. The user then named the eyes and eyelashes: both rebuilt (v49), a step that does show. Skin colour, upper lip and temple hair followed (v50). Next: whatever the user names. Slimmer shoulders are the starting body for now. How to rebuild: top of `LUCIA-NOTES.md`.
- **Waiting for Emma**: default shoulders, current or about 1.6 cm narrower each side (preset `v35-slim-shoulders`). The default stays as it is until she picks.
- **Weakest parts**: skin a little too orange in the plain light, closed eyelid slightly puffy in a blink, trainers a little chunky. First download 8 MB. Never tested on a real phone: do that before she goes in the app.

**Emma's answers** (31 Dec): yes to starting the body; body "looks good so far"; asked for the strongest version to be rebalanced (done, waiting for her view); asked for the default look with swappable parts. Not approved: a wider clothes range, Jason, going online. Choices made while she slept are listed in `LUCIA-NOTES.md`.

**What she wants to customise**: "We will want to custom the hair, makeup and clothes and jewellery as well as the grills and nails as well as any other in game customisation there is for her so we should have that in mind". Build every part so it can be swapped:

| Part | How it should be built |
|---|---|
| Skin | Bare, with her moles. No make-up baked in |
| Make-up | Overlay textures on the skin layout: eyes, lips, cheeks, each with colour and strength |
| Brows and lashes | Separate pieces |
| Hair | One swappable piece per style, colour set by a value, loaded one at a time |
| Tattoos | Overlay on the same skin layout, for face, neck, arms, torso and legs |
| Grills | Fitted over a separate teeth mesh, so teeth stay their own piece. Needs a slightly open mouth to show |
| Nails | Separate from the hands: length, shape and colour |
| Jewellery, piercings, glasses, hats, masks, watches, bags | Fixed attachment points on ears, nose, neck, wrists, fingers and head. Hats need a flattened version of each hairstyle |
| Clothes | As in stage 4 |

Save all of it as plain data with each outfit, next to the slider values, so old saved outfits still load. Take the list of what the game offers from the app's own data (`data/looks.js`, `data/shops.js`, `data/outfits.js`) and check it is complete before building each part.

**Sources**: Epic's [MetaHuman licence](https://www.metahuman.com/license), [import](https://dev.epicgames.com/documentation/metahuman/metahuman-creator-import-tools-in-unreal-engine?application_version=5.8) and [export](https://dev.epicgames.com/documentation/metahuman/metahuman-creator-export-tool-in-unreal-engine) guides, [hardware needs](https://dev.epicgames.com/documentation/en-us/metahuman/hardware-requirements?application_version=5.7) and [5.8 notes](https://metahuman.com/news/metahuman-5-8-is-now-available); [core data size](https://note.com/arcnel/n/n971d19572962?hl=en) (one user's report); [Headshot 3](https://www.reallusion.com/character-creator/headshot); [Hunyuan3D licence](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE); [TRELLIS.2 needs](https://eurokommerz.at/blog/image-to-3d-model-generation-gpu-server); [sculpt tool prices](https://hokai.io/guides/best-ai-3d-model-generators-2026); [Skullptor licence](https://raw.githubusercontent.com/ubisoft/ubisoft-laforge-Skullptor/main/LICENSE.txt); [AnyHair](https://github.com/baitouwuya/any-hair); [Hair Tool](https://flippednormals.com/products/hair-tool-for-blender); [GarmentCode](https://pypi.org/project/pygarment) and [its simulator](https://github.com/maria-korosteleva/NvidiaWarp-GarmentCode); [SwiftTailor](https://github.com/Qualcomm-AI-research/garment-gen); [ChatGarment](https://github.com/biansy000/ChatGarment); [OmniFabric](https://github.com/humansensinglab/OmniFabric).

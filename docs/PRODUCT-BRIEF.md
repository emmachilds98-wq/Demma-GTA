# Demma GTA: full product review and upgrade brief (Emma, 2 Jan 2027)

Emma's direction for the next stage of the app, saved here so every lane works from it. Her words, lightly tidied for layout. Where it meets CLAUDE.md or HANDOFF rules (low usage, lanes, no subagents, stable ids, saved progress), those rules still hold; the brief says the same ("use the existing project lanes", "do not use multiple agents simply for the sake of it", "protect existing saved progress, IDs and working functionality").
Plan and audit against this brief: `docs/UPGRADE-PLAN.md` ("Product brief, 2 Jan 2027"). Relationship data shape: `docs/RELATIONS.md`.

## 1. Overall objective
Become one of the best GTA VI information and reference experiences. Not more pages: when someone opens the app they can find the correct information quickly; understand it without searching elsewhere; see relevant pictures, maps and visual examples; follow a clear walkthrough; discover related information naturally; move between connected subjects without losing their place; understand what is confirmed, uncertain or missing; use it comfortably on mobile and desktop.
Think of it as a GTA VI database, a searchable player encyclopedia, an interactive walkthrough platform, a map and location discovery tool, and a personal player companion. The user should not have to understand the app's internal categories.

## 2. First: audit the existing product
Read CLAUDE.md, docs/DIRECTION.md, HANDOFF.md, UPGRADE-PLAN.md, ACCURACY.md, GUIDE-TEMPLATE.md, CHECKS.md, SOURCES.md, lanes/usability.md. Inspect page architecture, data structures and ids, search, main navigation, content pages, mission and walkthrough systems, maps, images and galleries, related links, mobile and desktop layouts, automated checks, saved progress and preferences. Don't assume the docs reflect the live app.
Audit report: 1 what works well; 2 missing or incomplete information; 3 pages hard to navigate; 4 too many clicks; 5 disconnected related information; 6 where images would help; 7 walkthroughs needing detail; 8 search improvements; 9 mobile usability; 10 architectural weaknesses. Don't replace functioning systems unnecessarily.

## 3. Information architecture: connect everything
A central relationship system on stable content ids. Types: missions, characters, locations, areas and districts, vehicles, weapons, shops and businesses, activities, collectibles, secrets, properties, equipment, rewards, walkthroughs, events, map locations. Relationships both ways where appropriate.
- Mission: characters, start, important locations, required equipment, approaches, rewards, unlocks, related missions, walkthrough.
- Vehicle: category, manufacturer, where to get it, purchase availability, confirmed price, mods, related vehicles, missions or activities, images and map.
- Weapon: category, how to get it, where to buy, restrictions, ammunition, upgrades, related weapons, images and guides.
- Location: area and district, businesses, activities, missions, collectibles, secrets, vehicles, map position, guides.
Requirements: stable ids not names; no hand-duplicated relationships; links generated from relationship data; validate that references exist; no broken or irrelevant relationships; expandable; reverse relationships automatic.

## 4. Individual page quality
A consistent structure, adapted per type: A quick answer (what it is, why you'd care); B key information (only fields that make sense); C location and map (area, landmarks, access, related places, map image); D how to find or complete it (where, what, what you need, what to expect, what happens after); E pictures that help identify or understand; F additional information; G related content, saying why it's related.

## 5. Search
Natural searching without database terms ("Where do I buy a fast car?", "How do I get this weapon?", "What missions involve Lucia?", "Where can I find rare vehicles?", "What is there to do in this area?", "How do I complete this mission?", "Where are the hidden collectibles?", "What businesses can I visit?", "What rewards can I unlock?"). Across all types; synonyms; typos; descriptions and keywords; natural language where practical; most useful first; short descriptions, category labels, thumbnails; direct walkthrough and map links; related results. Results should show whether it's the right thing before opening. Consider recent and popular searches, suggestions, category shortcuts, filters, clear no-result suggestions. Don't overcomplicate: speed and relevance first.

## 6. Walkthroughs and guides
Structure where relevant: overview; goal; preparation; characters or equipment; start; numbered steps understandable on their own; images beside the step they explain; map references; alternative approaches; decisions; consequences; rewards and unlocks; missables; common mistakes; what to do if it goes wrong; related guides. Two modes: Quick guide (short steps, warnings, outcome) and Full walkthrough (detail, pictures, alternatives, context, rewards), easy to switch. Never invent mechanics or outcomes.

## 7. Pictures
Part of the information, not decoration. Audit first: pages with none or too few, wrong or misleading ones, no captions, unhelpful ones, walkthroughs missing step images, places needing map references. Vehicles: main image, front/side/rear where useful, interior, confirmed mods. Weapons: identification, attachment examples. Locations: map position, exterior, entrances or landmarks. Missions: locations, objectives, difficult steps. Collectibles: map, what it looks like, nearby landmarks. Consistent sizing, captions, full-screen, no needless duplicates, mobile friendly, tied to stable ids, source and confidence where it matters, no promo art passed off as gameplay. Don't gather hundreds of images before deciding which pages need them.

## 8. Related content and discovery
Useful and contextual, never random. Vehicle: similar, where to get, garages or businesses, mods, guides. Mission: previous and next, characters, locations, rewards, equipment, walkthroughs. Location: nearby activities, businesses, collectibles, secrets, missions, other places. Weapon: similar, how to get, upgrade guides, related equipment. Each item: title, short explanation, category, thumbnail where useful, direct link. Groups such as You may also need, Found nearby, Related missions, Similar items, Unlocks and rewards, More in this area. From the central relationships, not per-page lists.

## 9. Navigation and page linking
Always know where you are and the next step, without more menus. Breadcrumbs, consistent layouts and action placement, related information close by, records linked to guides, return to search with filters kept, scroll position kept where practical, deep links to every record, previous/next for sequences. Preserve context: search, open vehicle, open its guide, check the place, return to the vehicle without starting again. Prefer a preview or direct action over another navigation step.

## 10. Area and location discovery
Area pages as discovery: overview, map, important places, businesses, activities, missions, collectibles, secrets, vehicles, landmarks, guides; move between area page, map and records.

## 11. Personal companion features (after the core)
Favourites, recently viewed, saved guides, progress, completed collectibles and missions, saved places, notes, recommended next activities, progress-aware suggestions ("nearby activities you haven't done", "you saved this vehicle but haven't opened its guide", "other collectibles in this area"). Optional; keep saved data; no account system without a clear reason.

## 12. Mobile and desktop
Mobile: quick search, compact navigation, readable type, comfortable targets, no long blocks, folding secondary sections, reachable actions, usable maps and pictures, no sideways overflow, guides easy to follow while playing. Desktop: use the space, two columns, visible navigation or related info, larger galleries, scannable results, comfortable long guides. Same information and functions on both; test 360, 420 and 1280+; no separate implementations that drift.

## 13. Accuracy and completeness
Internal states: COMPLETE, NEEDS MORE DETAIL, MISSING INFORMATION, UNCONFIRMED; shown to users only where it helps confidence. Assess each record for accuracy, completeness, images, links, related content, descriptions, category, map data, source and verification. No speculation as fact; say clearly when something isn't known.

## 14. Automated quality assurance
Extend the existing checks: broken internal links, invalid relationship ids, missing images, empty descriptions, incomplete guides, missing required fields, duplicates, conflicts, invalid map references, missing related content, wrong categories, inconsistent naming, unverified shown as confirmed. Actionable reports of pages needing attention; regression tests to protect features.

## 15. User journeys to test
A vehicle: search, identify by picture, open page, where to get it, open the place, read instructions, similar vehicles. B mission: search, open, objective, walkthrough, steps, images, rewards, related missions. C weapon: search, identify, info, how to get, open shop or place, related weapons. D area: open area, what's there, nearby activities, open a collectible, follow its guide, return without losing context. E mobile walkthrough: open on a phone, follow, pictures, between steps, open a related page, return. Manual and automated where practical.

## 16. Phases
1 Audit and foundation (gaps, data architecture, stable ids, what must be protected, agreed plan). 2 Information architecture (relationships, validation, conventions, related content). 3 Page quality (sections, maps, visuals, page navigation). 4 Search and discovery. 5 Walkthroughs (structure, steps, images, maps, preparation, rewards, warnings, Quick and Full). 6 Mobile and desktop. 7 Quality and polish (checks, gaps, links, consistency, journeys, documentation).

## 17. Lanes
Use the existing lanes. Lane 1 architecture and UX (navigation, layouts, search, relationship architecture, mobile and desktop, consistency). Lane 2 information and research (completeness, accuracy, walkthroughs, descriptions, missing-information reports, relationships content). Lane 3 visuals (image audits, selection, galleries, map references, captions, identification, consistency). Lane 4 QA (checks, links, validation, regression, responsive and journey tests). Before parallel work: check overlapping files, agree shared data structures and file ownership, agree interfaces first. No agents for their own sake.

## 18. Principles
Information first; easy discovery; connected content; visual clarity; practical guides; consistency; mobile first where appropriate; accuracy (never invent); speed; scalability. Avoid extra tabs, nested menus, walls of text, random links, repeated information, empty sections, decorative images, rebuilding working things, large amounts of unverified information.

## 19. Delivery per phase
What was audited, changed and why, files affected, journeys improved, automated checks run, manual tests, outstanding problems, limitations, risks, next steps. Update docs as the architecture evolves. Incremental, testable changes; test in the running app before calling anything done. Protect saved progress, ids and working functions.

## 20. Final standard
"Find it. Understand it. See it. Do it. Discover what is next."

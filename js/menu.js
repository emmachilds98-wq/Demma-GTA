/* js/menu.js: side menu and search (answers, Did you mean, related links).
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* Side menu from the logo (Emma 8 Dec 2026: "make the top left icon functional to open a side menu that goes through all our areas with drop down menus"):
   one dropdown per main area, built from the same addresses as search's Pages group (PAGEIX) and the Collect tabs (CATS). Opening it changes nothing saved. */
/* SNAV_CFG (Emma 8 Dec 2026: "gun builder etc under guns main category", "break it down and make things easy to find", "easier to add more"):
   the menu is this one list. Each area: [title, colour, view that opens it, [[group title or "", [[address, label, chapter?], ...]], ...]].
   To add a page, add one [address, label] row where it belongs; an address is anything the URL hash takes (a view, collect/<tab>, a More page). */
const SNAV_CFG = [ /* an item is [address, label, chapter?, Controls or How it works topic?, Your look tab?, element id to scroll to?]; a topic opens on whichever page holds it */
  ["Missions", "#f59e0b", "missions", [["", [["now", "What's next in your story"], ["missables", "Missables: before each chapter ends"], ["collect/hunt", "Your progress"], ["missions", "Your chapter", "me"], ["missions", "Every chapter", "all"], ["side", "Side missions and encounters"], ["side/boost", "Permanent boosts"], ["side/sec", "Secrets"], ["side/rew", "Rewards"]]], ["By chapter", [1, 2, 3, 4, 5].map(k => ["missions", "Chapter " + k, k])], ["Help", [["tips", "Finding missions", 0, "Finding missions"], ["tips", "Jason, Lucia or both", 0, "Jason, Lucia or both"], ["tips", "Waiting or stuck", 0, "Waiting or stuck"], ["missables", "Missables, chapter by chapter"], ["avoid", "Don't: mistakes you can't undo"]]]]],
  ["Map", "#3d6fd6", "map", [["", [["map", "Whole map"], ["tips", "Map and time", 0, "Map and time"]]]]],
  ["Guns", "#d64545", "collect", [["", [["collect/g", "Guns and special versions"], ["collect/myguns", "My guns: tick what you own"], ["collect/wdb", "Gun stats and rankings"], ["collect/wb", "Gun builder"]]], ["Controls", [["tips", "Shooting", 0, "Fighting with guns"], ["tips", "Fist fights and takedowns", 0, "Fist fights and takedowns"]]], ["How it works", [["tips", "Gun colours and gun shops", 0, "Guns and gun shops"], ["tips", "Kill or spare?", 0, "Kill or spare? Each method and your profile"]]]]],
  ["Vehicles", "#5d6475", "collect", [["", [["collect/v", "Vehicles to find"], ["collect/mycars", "My cars: tick what you own"], ["collect/hunt/so", "Standout cars by set"], ["collect/vdb", "Every vehicle: stats and rankings"], ["collect/cb", "Car builder"]]], ["Garages and shops", [["collect/p", "Garages and properties"], ["collect/m", "Mods and paint"]]], ["Controls", [["tips", "Driving", 0, "Driving"], ["tips", "Stealing cars", 0, "Stealing cars"], ["tips", "Boats and parachutes", 0, "Boats and parachutes"], ["tips", "Flying", 0, "Flying"]]], ["How it works", [["tips", "Fuel and repairs", 0, "Fuel and repairs"], ["tips", "Cars", 0, "Cars"]]]]],
  ["Collectibles", "#14a6a0", "collect", [["", [["collect/c", "Collectibles list"], ["collect/hunt", "Progress and hunt lists"], ["collect/mine", "My stuff: everything you own"], ["collect", "Everything in Collect"]]], ["Hobbies", [["play", "Activities and hobbies"], ["tips", "Fishing: all 35 fish", 0, "Fishing"], ["tips", "Hunting", 0, "Hunting"]]], ["100%", [["chal", "Challenges and 100%"], ["trophies", "Trophies"]]]]],
  ["Your look", "#c2409f", "looks", [["", [["looks", "Hair", 0, 0, "h"], ["looks", "Clothes: every piece", 0, 0, "ci"], ["looks", "Outfit ideas by look type", 0, 0, "of"], ["looks", "Jewellery, watches and glasses", 0, 0, "jw"], ["looks", "Tattoos", 0, 0, "tt"], ["looks", "My items: owned and wanted", 0, 0, "mine"]]], ["Shops", [["collect/s", "Clothes and style shops"]]]]],
  ["Secrets and codes", "#8d73ff", "secrets", [["", [["side/sec", "Secrets and easter eggs"], ["secrets", "Secrets by area"], ["codes", "Safe, door and computer codes"], ["cheats", "Cheats"], ["collect/u", "Ultimate Edition extras"]]]]],
  ["Money and crime", "#1fa36a", "more", [["", [["money", "Money and savings"], ["money", "Best places to rob", 0, 0, 0, "robList"], ["money", "Loot to just go and grab", 0, 0, 0, "lootList"], ["crime", "Robbery and police"]]], ["How it works", [["tips", "Criminal Profile", 0, "Criminal Profile"], ["tips", "Police and wanted stars", 0, "Police"], ["tips", "Busted or wasted: loot bags", 0, "Busted or wasted"]]]]],
  ["Help", "#0a9bb8", "more", [["", [["tips", "Controls: which button does what"], ["how", "How it works: rules and mechanics"], ["tips", "First hours", 0, "First hours and efficiency"], ["bugs", "Known game bugs and fixes"], ["gear", "Healing, food and gear"]]], ["World", [["wiki", "Who's who"], ["radio", "Radio"], ["photos", "Photos"]]]]],
  ["Settings", "#6b7a8a", "more", [["", [["backup", "Story progress and backup"], ["look", "Look, text size and credits"], ["more", "Everything in Guide"]]]]]];
/* 29 Dec 2026 (U4): side-menu sections use map-style blips too (glyphs from LYSH) */
const SNGLY = {"Missions":"book", "Map":"flag", "Guns":"pistol", "Vehicles":"car", "Collectibles":"chest", "Your look":"shirt", "Secrets and codes":"safe", "Money and crime":"dollar", "Help":"ask", "Settings":"key"};
/* Side menu (Emma 13 Dec 2026): opens under the top bar, Open all / Close all, remembers the sections you opened, and a quick find */
let snMem = []; try { snMem = JSON.parse(localStorage.getItem("leonida-guide-sn") || "[]") || []; } catch (er) {} let snBulk = false;
const snAllSync = () => { const g = document.querySelector("#sideNav .snall"); if (!g) return; const ds = [...document.querySelectorAll("#sideNav .sng")], n = ds.filter(d => d.open).length; g.querySelector("[data-snall='1']").disabled = !!ds.length && n === ds.length; g.querySelector("[data-snall='0']").disabled = n === 0; };   /* 24 Dec 2026 (Emma: "open all functional as both a open and close and redesign"): two halves, Open all and Close all, each greyed out when there is nothing to do */
const snFind = v => { v = v.trim().toLowerCase(); let any = false; document.querySelectorAll("#sideNav .sng").forEach(d => { let n = 0; d.querySelectorAll(":scope>div button").forEach(b => { const m = !v || b.textContent.toLowerCase().includes(v) || d.dataset.sng.toLowerCase().includes(v); b.hidden = !m; if (m) n++; }); d.querySelectorAll(".sngh").forEach(h => { let x = h.nextElementSibling, k = false; while (x && x.tagName === "BUTTON") { if (!x.hidden) k = true; x = x.nextElementSibling; } h.hidden = !k; }); d.hidden = v && !n; if (v && n && !d.open) { snBulk = true; d.open = true; setTimeout(() => { snBulk = false; }, 60); } else if (!v) { const o = snMem.includes(d.dataset.sng) || d.dataset.cur === "1"; if (d.open !== o) { snBulk = true; d.open = o; setTimeout(() => { snBulk = false; }, 60); } } if (n) any = true; }); const e = document.querySelector("#sideNav .snnone"); if (e) e.hidden = any; };
document.addEventListener("input", e => { if (e.target.id === "snQ") snFind(e.target.value); });
document.addEventListener("click", e => { const b = e.target.closest("[data-snall]"); if (!b || b.disabled) return; const ds = [...document.querySelectorAll("#sideNav .sng")], open = b.dataset.snall === "1"; snBulk = true; ds.forEach(d => { d.open = open; }); setTimeout(() => { snBulk = false; }, 60); snMem = open ? ds.map(d => d.dataset.sng) : []; try { localStorage.setItem("leonida-guide-sn", JSON.stringify(snMem)); } catch (er) {} snAllSync(); });
const snOpen = () => { const cur = location.hash.slice(1) || "now", has = a => a[3].some(g => g[1].some(x => x[0] === cur));
  $("#sideNav .snp").innerHTML = `<div class="snh"><b>Go to</b><div class="snall" role="group" aria-label="Every section"><button type="button" data-snall="1" aria-label="Open every section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9l5-5 5 5M7 15l5 5 5-5"/></svg><span>Open all</span></button><button type="button" data-snall="0" aria-label="Close every section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l5 5 5-5M7 20l5-5 5 5"/></svg><span>Close all</span></button></div><button type="button" class="psx" data-snx aria-label="Close the menu">×</button></div><label class="snf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5 21 21"/></svg><input type="search" id="snQ" placeholder="Find in the menu" aria-label="Find in the menu" autocomplete="off"></label><p class="snnone" hidden>Nothing in the menu matches. Try the search at the top.</p>` + SNAV_CFG.map(a => `<details class="sng"${has(a) || snMem.includes(a[0]) ? " open" : ""} data-sng="${a[0]}"${has(a) ? ' data-cur="1"' : ""}><summary style="--c:${a[1]}"><i>${(g => g ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g}"/></svg>` : "")(LYSH[SNGLY[a[0]]])}</i>${a[0]}<small class="snc">${a[3].reduce((n, g) => n + g[1].length, 0)}</small><span class="cgx"></span></summary><div>${a[3].map(g => (g[0] ? `<p class="sngh">${g[0]}</p>` : "") + g[1].map(x => { const c = x[2] === "me" ? st.ch || 1 : x[2]; return `<button type="button" data-sn="${x[3] ? tPageOf(x[3]) : x[0]}"${c ? ` data-snch="${c}"` : ""}${x[3] ? ` data-sntg="${x[3]}"` : ""}${x[4] ? ` data-snlk="${x[4]}"` : ""}${x[5] ? ` data-snel="${x[5]}"` : ""}${x[0] === cur && !c && !x[3] ? ' aria-current="page"' : ""}>${x[1]}${x[2] === "me" ? ` <small>(${st.ch || 1})</small>` : ""}</button>`; }).join("")).join("")}</div></details>`).join("");
  document.body.classList.remove("hdhid"); const hd = document.querySelector("header.top"), nav = $("#sideNav"); nav.style.setProperty("--snt", Math.max(0, Math.round(hd ? hd.getBoundingClientRect().bottom - (document.getElementById("chbar")?.offsetHeight || 0) : 0)) + "px");
  nav.hidden = false; document.body.classList.add("snon"); snAllSync();
  nav.querySelectorAll(".sng").forEach(d => d.addEventListener("toggle", () => { if (snBulk || ($("#snQ") && $("#snQ").value.trim())) return; snMem = [...nav.querySelectorAll(".sng[open]")].map(x => x.dataset.sng); try { localStorage.setItem("leonida-guide-sn", JSON.stringify(snMem)); } catch (er) {} snAllSync(); })); $("#brandBtn").setAttribute("aria-expanded", "true"); const f = $("#sideNav summary"); if (f) f.focus(); };
const snClose = () => { $("#sideNav").hidden = true; document.body.classList.remove("snon"); $("#brandBtn").setAttribute("aria-expanded", "false"); };
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#sideNav").hidden) snClose(); });
const route = (h, push) => {
  if (h.startsWith("b=")) { const c = h.slice(2); wPend = decodeURIComponent(c); wChk = null; if (!$("#welcome").hidden) wDraw(); go("backup", false); setTimeout(() => { const i = $("#bkIn"); if (i) i.value = decodeURIComponent(c); const m = $("#rsMsg"); if (m) { m.className = "msg"; m.textContent = "Progress from a link is in the box below. Tap Restore from code to load it: what you have now is kept under Copies on this phone."; } const r = $("#bkIn"); if (r) r.scrollIntoView({block:"center"}); }, 60); return; }
  if (h.startsWith("sync=")) { syPend = syNorm(decodeURIComponent(h.slice(5))); go("backup", false); setTimeout(() => { syDraw(); const i = $("#syIn"); if (i) i.scrollIntoView({block:"center"}); else if (st.sync && syNorm(st.sync.c) !== syPend) { const m = $("#syM"); if (m) { m.className = "msg"; m.textContent = "This device already syncs with another code. Tap Stop syncing first to join the new one."; } } }, 60); return; }
  if (h.startsWith("p=")) { const v = decodeURIComponent(h.slice(2)), b = document.createElement("button"), m = /^l:(\w+):(\d+)$/.exec(v), g = /^g:(\d+)$/.exec(v);
    if (m) b.dataset.mlyp = m[1] + ":" + m[2]; else if (g) b.dataset.mplc = g[1]; else b.dataset.mpin = v; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); return; }
  if (h.startsWith("i=")) { const id = decodeURIComponent(h.slice(2)); jumpTo(id); if (/^[wd]\d+$/.test(id)) ipOpen(id); return; }
  if (h.startsWith("q=")) { let q = ""; try { q = decodeURIComponent(h.slice(2)); } catch (e) {} if (q.trim().length >= 2) { $("#q").value = q; search(q); if (push) navTo("q=" + encodeURIComponent(q.trim())); return; } h = "now"; }
  go(h, push);
};
const fromHash = () => route(navHash().slice(1), false);
/* UX-TEST P1 item 2: the main search also finds places (shops, salons, map places), guns, cars and Your look.
   Shops and places are never gated (they aren't story); special guns keep to your chapter through wvOk. */
const QALIAS = [
  /* 2 Jan 2027 (C5): everyday words for the police, hair, washing a car and boats */
  [/\b(pay(ing)? off|clear|drop|remove|get rid of)\b.*\b(wanted|stars?|police|cops?|heat)\b/, "lose police"], [/^((change|cut|dye|style|get|new) (my |your |a )?(hair ?(cut|style|do)?|hair colou?r)|hair (salons?|shops?|dressers?)|hairstyles?)$/, "hair"], [/^((clean|wash)(ing)? (my |the |a )?(car|vehicle)|car ?wash(es)?)$/, "car wash"], [/^(steal(ing)?|get|find|nick|where can i get) (a |some )?boats?$/, "boats"],
  [/^(jason|lucia)('?s)? hair(cuts?|styles?)?$/, "hair"], [/^body ?armou?r$|^(where to |where can i )?(buy|get) (body )?armou?r$/, "armour"], [/^(skip|skip the|skipping) (drives?|driving|journeys?|trips?)$/, "fast travel"], [/^(multiplayer|co-?op|gta online)$/, "online"], [/^(chapter|ch) ?\d missables?$|^what can (i|you) miss( in (chapter|ch) ?\d)?$|^missables? (in )?(chapter|ch) ?\d$/, "missables"], [/^(easy|easiest) troph(y|ies)$/, "trophies"], [/^cheats? for \w+$|^how (to|do i) (unlock|use|enter) cheats?$/, "cheats"], [/^(where (can|to|do) ?(i|you)? ?eat|restaurants?)$/, "street food"], [/^(can i |how (do|to) ?i? ?)?(go back to|replay|repeat) (chapter \d|an? (old |finished )?(mission|chapter)|missions?|chapters?)$/, "mission replay"], [/^(use|using) (the )?(autodrive|auto-drive|phone|focus|radio)$/, "$3"], [/^(map|hidden) secrets?$/, "secrets"], [/^(snapchat|instagram)$/, "snapmatic"],
  [/^aliens$/, "alien"], [/^(nearest |closest )?tattoos? ?(shops?|parlou?rs?|studios?|artists?|places?)$/, "tattoo"], [/^grillz$|^(gold|diamond) (teeth|grillz?)$|^grill(z|s)? (shops?|stores?)$/, "grills"], [/^(money|cash|duplication) (glitch|glitches|exploits?|trick)$/, "glitch"], [/^ultimate( edition)? (cars?|vehicles?|guns?|weapons?|clothes|outfits?)$/, "ultimate edition"], [/^(sell(ing)?|sold) (my |a )?(cars?|vehicles?)$|^(where|who) (to |can i |do i )?(sell|buys?) (my )?(cars?|vehicles?)$/, "sell car"], [/^silencers?$/, "suppressor"], [/^(snooker|billiards?)$/, "pool table"], [/^(slots?|slot machines?|poker|blackjack|roulette|gambl(e|ing))$/, "casino"], [/^(dlc|pre-?order bonus(es)?)$/, "ultimate edition"],
  [/^(girl ?friend|boy ?friend|romance|dating)$/, "relationship"], [/^(jail|arrested|getting arrested|wasted)$/, "arrest"], [/^(wildlife|animal)$/, "animals"], [/^(hacking|hacker)$/, "jammer"], [/^(debit card|bank card|bank account|savings)$/, "buckme"],
  [/^(skills?|stats?|lung capacity|driving skill|shooting skill|flying skill|strength stat)$/, "three stats"], [/^throwables?$/, "grenade"], [/^(car (customi[sz]e|customi[sz]ation|mods?|tuning)|customi[sz]e (my )?car)$/, "mod shop"],
  [/^rpg$/, "rocket launcher"], [/^police chase$/, "wanted"], [/^save outfits?$/, "changing clothes"],
  /* 14 Dec 2026 search pass 3 (Emma: "make the search even better") */
  [/^(invincib\w*|god ?mode|cheat ?codes?|weather cheats?|cheats? list)$/, "cheats"], [/^spawn (an? )?(cars?|vehicles?|bikes?|planes?|helicopters?)$/, "cheats"], [/^(hack|hacks)$/, "jammer"],
  [/^(food ?trucks?|hungry|hunger|eat(ing)?|snacks?|food stands?)$/, "street food"], [/^(los santos customs|lsc|benny'?s|tuning shops?)$/, "mod shop"],
  [/^ultimate( edition)?( bonus(es)?| items?| content| extras?| rewards?)$/, "ultimate edition"], [/^(best )?radio( stations?)?$|^music$/, "radio"],
  [/^rob (a |an |the )?(stores?|shops?|gas stations?|liquor stores?|convenience stores?|corner shops?)$|^(store|shop) robber(y|ies)$/, "robbery"], [/^(playing|trading|collectible) cards?$/, "collectible cards"]];
/* 14 Dec 2026 search pass (Emma: "what about the search"): everyday questions get a Best answer on top: the exact guide card that answers them, with a button to its section.
   Each row: [pattern on the whole question, [[tip group, tip title], …]]. Titles must match TIPS exactly (check_accuracy doesn't know these; the regress test does). */
const QBEST = [
  /* 29 Dec 2026 (content thread): savings and bank limits beat the BuckMe and pocket cash answers */
  [/\b(savings?|(bank|checking|account|buck ?me|savings?) (limit|cap)|buck ?me|pending( payments?)?|(account|bank|buck ?me) (is )?full)\b|^\$?100[, ]?000$|^\$?100k$/, [["Good to know", "Savings limit and bank limit: when they go up"], ["Phone apps", "BuckMe"]]],
  /* 29 Dec 2026: how-to answers batch */
  [/\b(lose|gain|put on) weight\b|\bbody shape\b|^(get(ting)?|too) (fat|thin|skinny)$/, [["Food, drink and sleep", "Body shape"]]],
  [/^tattoos?$/, [["Clothes and tattoos", "Tattoo menus"], ["Clothes and tattoos", "Big tattoos need a bank"]]],
  [/\bfree (clothes|clothing|hats?|glasses)\b/, [["Little extras", "Free hats and glasses off people"]]],
  [/^armou?r$/, [["Why can't I…? Quick fixes", "Wear my body armour"]]],
  [/\b(cost|price)s?\b.*\bregister\b|\bregister(ing)?\b.*\b(cost|price)/, [["Cars", "Where to register"]]],
  [/\b(replay|repeat|go back to)\b.*\b(missions?|chapters?)\b|^mission replay$/, [["Replays, medals and saves", "No mission replay"]]],
  [/\bgloves?\b/, [["Clothes and tattoos", "Can I get gloves?"]]],
  [/\bnail(s| salons?| polish)?\b|\bmanicure\b/, [["Clothes and tattoos", "Which salons do nails"]]],
  [/\bshopping (trolley|cart)s?\b|^(trolley|cart)s?$/, [["Pushing and flipping", "Shopping trolley: carry more loot"], ["Pushing and flipping", "Where to find a trolley"]]],
  [/\bdrive ?-?thr(u|ough)\b/, [["Eating out: menus, drive-thru, free meals", "Drive-thru"]]],
  [/\bfree (food|meals?)\b/, [["Eating out: menus, drive-thru, free meals", "Free meals at Peewees"]]],
  [/\brob\w* (a |the )?(restaurants?|diners?|fast food)\b/, [["Eating out: menus, drive-thru, free meals", "Robbing a restaurant"]]],
  [/^(restaurants?|fast food|eat(ing)?( out)?|where to eat)$/, [["Eating out: menus, drive-thru, free meals", "Is a meal worth it?"], ["Eating out: menus, drive-thru, free meals", "Where each chain is"]]],
  [/\bunowned\b|\bdiscard\b.*\b(guns?|weapons?)\b/, [["Guns at a glance", "The locker asks to discard my guns"]]],
  [/\bweapons? lockers?\b/, [["Guns at a glance", "Green: the weapon locker"], ["Guns at a glance", "Garages with a weapon locker"]]],
  [/\bpending\b/, [["Why can't I…? Quick fixes", "Get my money"]]],
  [/\bsold out\b/, [["Why can't I…? Quick fixes", "Buy a gun"]]],
  [/\b(rob|steal|tow)\w* (an? |the )?(atms?|cash machines?)\b/, [["Selling stolen goods (fences)", "Robbing a cash machine"]]],
  /* 28 Dec 2026 search pass 4: 62 everyday searches tried at Chapter 3; these had no answer or a wrong one. An optional third entry is a test on her chapter. */
  [/\b(advanced|car|gps) trackers?\b|\btracker (issue|bar|fills?)\b/, [["Cars", "Tracker cars: let your partner drive"], ["Cars", "Randy's Wish List: where seven cars turned up"]]],
  [/\brandy'?s?( kozlov'?s?)? (car|cars|wish ?list|list|car list)\b/, [["Cars", "Randy's Wish List: where seven cars turned up"], ["Cars", "Tracker cars: let your partner drive"]]],
  [/\bhack(s|ing|ers?)?\b/, [["Bank jobs (22 banks)", "Marked bills need the jammer"], ["Stealing cars", "Keyless cars"]]],
  [/\btattoos? remov|\bremov\w* (a |my )?tattoos?\b/, [["Clothes and tattoos", "Removing a tattoo"]]],
  [/\bfree cars?\b/, [["Vice City: Chapter 3 hub", "Free car in your flat"]], c => c >= 3],
  [/\bfree (guns?|weapons?)\b/, [["Guns and gun shops", "Free modded guns: the Bluegrass warehouse"]]],
  [/^(suppressors?|silencers?)$/, [["What attachments cost", "Which suppressor"], ["First hours and efficiency", "Buy a suppressor early"]]],
  [/\b(paint|respray|recolou?r|colou?r)\b.*\b(cars?|vehicles?)\b/, [["Cars", "Pay 'n' Spray or mod shop?"], ["Cars", "Mod shop basics"]]],
  [/^(gyms?|work ?outs?|training|exercise|lift weights)$/, [["Training your stats", "How a gym session counts"], ["Training your stats", "Gym cost"]]],
  [/^(my )?phone$/, [["Phone, map and saving", "Phone and map"], ["Phone, map and saving", "Quick Navigation"]]],
  [/^(dogs?|cats?|pets?)$/, [["Little extras", "Feed a dog or cat"]]],
  [/^(buses|bus|bus (stops?|routes?|times?|timetable))$/, [["Getting around", "Buses"], ["Getting around", "Timetables and routes"]]],
  [/^(diving|scuba( diving)?|swim(ming)?)$/, [["On foot", "Dive under and come up"], ["On foot", "Swim"]]],
  [/\b(photo mode|selfies?|take (a )?(photo|picture)s?)\b/, [["Looking and camera", "Photo Studio (photo mode)"], ["Looking and camera", "Selfie poses"]]],
  [/^(where('?s| is| are) )?(lucia|jason)$/, [["Jason, Lucia or both", "When can I switch?"], ["Jason, Lucia or both", "Greyed out?"]]],
  [/\b(buy|own)\b.*\b(cars?|vehicles?)\b|\b(cars?|vehicles?) to buy\b/, [["Cars", "Keep a stolen car"], ["Cars", "How to unlock the best cars"]]],
  /* 14 Dec 2026: the data lane's picks (Tips, Cars) answer "best car", "best van" and storage questions */
  [/\b(best|biggest|most)\b.*\b(storage|trunk|boot|slots?)\b|\bcars? with (the )?(most |a big |big |more )?(storage|trunk|boot|space)\b/, [["Cars", "Best car with storage (best car with a big trunk)"], ["Cars", "Best 10-slot van (most storage)"]]],
  [/^(the )?best vans?$|\bvan with (the )?most\b/, [["Cars", "Best 10-slot van (most storage)"]]],
  [/^(the )?(best|fastest) (road )?(cars?|vehicles?)( overall| in the game)?$|^(the )?best car for (the )?road$/, [["Cars", "Best car for road travel (best car, fastest car)"], ["Cars", "How to unlock the best cars"]]],
  [/\b(lose|escape|evade|get away from|shake|hide from)\b.*\b(cops?|police|wanted|stars?)\b|^(lose (the )?(cops|police)|wanted (level|stars?)|police chase)$/, [["Police", "Lose them fast"], ["Police", "Star colours"]]],
  [/\b(heal|healing|get health|health back|restore health|regain health|low health)\b/, [["Fighting with guns", "Heal"], ["Food, drink and sleep", "Health coming back"]]],
  [/^(how (do i|to) )?save( (my |the )?game| progress)?$|\bmanual save\b|\bsave slots?\b/, [["Phone, map and saving", "Save your game"], ["Phone, map and saving", "Autosave: what it does"]]],
  [/\b(switch|swap|change) (between |to )?(characters?|jason|lucia|player)\b|\bplay as (jason|lucia)\b/, [["Partner", "Switch between Jason and Lucia"], ["Jason, Lucia or both", "When can I switch?"]]],
  [/\b(fish|fishing|fishing rod)\b/, [["Fishing", "Get a rod"], ["Fishing", "Cast and catch"]]],
  [/\b(hunt|hunting)\b/, [["Hunting", "When it opens"], ["Hunting", "Study first"]]],
  [/\b(buy|get|own)\b.*\bgarages?\b|^garages?$/, [["Homes and garages", "Buying garages"], ["Homes and garages", "How many cars can I keep?"]]],
  [/\b(buy|own|get)\b.*\b(house|home|property|apartment|business)\b|^(property|real estate)$/, [["Homes and garages", "Can I buy a house or business?"]]],
  [/\b(change|swap|save) (clothes|outfits?)\b|^wardrobe$/, [["Clothes and tattoos", "Where to change"], ["Clothes and tattoos", "Saved outfits"]]],
  [/\bsell\b.*\b(cars?|vehicles?)\b|\b(cars?|vehicles?)\b.*\bsell\b/, [["Port Gellhorn: your Chapter 2 hub", "Moses car boosting rules"], ["Cars", "Keep a stolen car"]]],
  [/\bsell\b.*\b(loot|jewel+e?ry|watch(es)?|stolen goods|goods|valuables)\b|\bfence\b/, [["Selling stolen goods (fences)", "How it works"], ["Selling stolen goods (fences)", "Who to sell to, Chapter 3 on"]]],
  [/\brob\b.*\bbanks?\b|^bank (jobs?|heists?|robbery)$/, [["Bank jobs (22 banks)", "How banks work"], ["Bank jobs (22 banks)", "Small banks (Chapter 3)"]]],
  [/\bregister\b.*\b(cars?|vehicles?)\b/, [["Cars", "Where to register"], ["Cars", "Keep a stolen car"]]],
  [/\b(repair|fix)\b.*\b(cars?|vehicles?)\b|^repairs?$/, [["Fuel and repairs", "Repair at the pump"], ["Cars", "Pay 'n' Spray or mod shop?"]]],
  [/\b(refuel|fuel|petrol|gas)\b.*\b(car|up|tank)\b|^refuel$/, [["Fuel and repairs", "Refuel"], ["Fuel and repairs", "Find a station"]]],
  [/\b(fly|flying)\b|\b(get|steal|find)\b.*\b(plane|helicopter|heli|jet)\b/, [["Flying", "Free planes and helicopters"], ["Flying", "Take off"]]],
  [/\bparachut/, [["Boats and parachutes", "Parachute"], ["Boats and parachutes", "Parachute cost and backup chute"]]],
  [/\b(dive|go underwater|swim under)\b/, [["On foot", "Dive under and come up"]]],
  [/\b(stamina|cardio|strength|get stronger|get fitter|lung|stats?|skills?)\b/, [["Training your stats", "The three stats"], ["Training your stats", "How a gym session counts"]]],
  [/\b(feed|pet|stroke)\b.*\b(dog|cat)\b|\bget a (dog|pet)\b/, [["Little extras", "Feed a dog or cat"]]],
  [/\bhow many chapters\b|\bhow long is (the )?(game|story)\b|\bgame length\b/, [["Map and time", "How long is the game?"]]],
  [/\bfast travel\b/, [["Map and time", "Fast travel"]]],
  [/\b(weather|hurricanes?|storms?|thunder\w*|rain|fog)\b/, [["Map and time", "Weather gets stormier with each chapter"], ["Map and time", "Unlock hurricanes (Freddie's bunker)"], ["Map and time", "Thunderstorms and more of everything"]]],
  [/\b(taxi|cab|uber|ride app)\b/, [["Phone apps", "Paradise Taxi"], ["Phone apps", "RydeMe"]]],
  [/\b(karma|morality|moral|honou?r|good or evil|good evil|good and evil|reputation)\b/, [["Criminal Profile", "What it is"], ["Criminal Profile", "The five ratings, best to worst"]]],
  [/\b(relationship|affection|love) (meter|level|bar)\b|^relationships?$|\b(raise|improve|increase)\b.*\brelationship\b/, [["Relationship", "The four levels"], ["Relationship", "What raises it most"]]],
  [/\b(sleep|skip (the )?(night|time)|time skip|pass time|wait (until|till))\b/, [["Food, drink and sleep", "Sleep"], ["First hours and efficiency", "Sleep to skip the night"]]],
  [/\b(busted|wasted|die|dying|death|respawn|get arrested)\b/, [["Busted or wasted", "What you lose"], ["Busted or wasted", "Where you wake up"]]],
  [/\bmap (icons?|legend|symbols?)\b|\bwhat does (the|this|that) .*icon mean\b/, [["Map icons: what they mean", "Story and side icons"]]],
  [/\b(stuck|nothing to do|no missions?|can'?t find (the |my )?(next )?mission|mission won'?t start|what('?s| is) next)\b/, [["Waiting or stuck", "Explore Leonida with no marker"], ["Finding missions", "Nothing showing?"]]],
  [/\b(stocks?|stock market|invest(ing)?)\b/, [["Good to know", "No stock market"]]],
  [/\b(lock on|lock-on|target lock)\b/, [["Fist fights and takedowns", "Lock on and hit"], ["Control settings", "Aim help"]]],
  [/\bweapon wheel\b|\bhow many guns\b|\bcarry (more )?guns\b/, [["Guns and gun shops", "What you can carry"], ["Good to know", "Weapon limit"]]],
  [/\b(minimap|gps|waypoint|compass)\b/, [["Display, sound and HUD settings", "Minimap, compass and GPS"], ["Phone, map and saving", "Phone and map"]]],
  [/\b(take )?cover\b.*\b(shoot|fight|gun)|^take cover$|^cover system$/, [["Fighting with guns", "Cover"]]],
  [/\b(stealth|sneak|silent takedown|takedowns?)\b/, [["Stealth", "Tag a guard"], ["Fist fights and takedowns", "Silent takedown"]]],
  [/\b(kill or spare|spare or kill|should i kill|non-?lethal)\b/, [["Kill or spare? Each method and your profile", "Short answer"]]],
  [/\b(lose|losing|keep losing|lost) (my )?guns?\b|\bguns? (disappear|gone|vanish)/, [["Guns at a glance", "How to stop losing guns"]]],
  [/\b(impound(ed)?|towed|car gone|lost my car|where('?s| is) my car|car back)\b/, [["Cars", "Car impounded?"], ["Busted or wasted", "Your car"]]],
  [/\b(mod|tune|upgrade|customi[sz]e)\b.*\b(cars?|vehicles?)\b/, [["Cars", "Mod shop basics"], ["Cars", "Pick the right shop"]]],
  [/\b(remove|delete|get rid of)\b.*\btattoos?\b/, [["Clothes and tattoos", "Removing a tattoo"]]],
  [/\b(pocket cash|carry cash|cash limit|bank (my )?(cash|money)|deposit)\b/, [["Good to know", "Pocket cash limit"], ["Phone apps", "BuckMe"]]],
  [/\b(hijack|steal|jack)\b.*\b(cars?|vehicles?|bus)\b|^steal(ing)? cars?$/, [["Stealing cars", "Getting in"], ["Stealing cars", "Tracker car, no police"]]],
  [/\b(store|park|keep|save)\b.*\b(my )?(cars?|vehicles?|bikes?)\b/, [["Homes and garages", "How many cars can I keep?"], ["Homes and garages", "What a garage gives you"]]],
  [/\b(call|phone|ring|text)\b.*\b(someone|people|contacts?|friends?|back)\b|^contacts?$/, [["Phone apps", "Contacts"], ["Waiting or stuck", "Call them yourself"]]],
  [/^((jason|lucia)'?s? )?(safe ?houses?|apartments?|homes?|houses?|where do i live)$/, [["Homes and garages", "Can I buy a house or business?"], ["Map icons: what they mean", "Home and clothes"]]],
  [/^(business(es)?|night ?clubs?|launder(ing)?( money)?|money launder\w*|laundry money|empire)$/, [["Homes and garages", "Can I buy a house or business?"]]],
  [/\bbullet ?proof\b.*\b(tyres?|tires?|glass|windows?|cars?)\b|\barmou?red cars?\b/, [["Cars", "Mod shop prices and unlocks"], ["Myths checked", "Myth: the gang cars are fully bulletproof"]]],
  [/\b(radio|podcasts?)\b/, [["Driving", "Radio and podcasts"], ["Little extras", "Radio on foot"]]],
  [/\b(get rich|make money|earn money|money fast|fast money|more money|need money)\b/, [["Port Gellhorn: your Chapter 2 hub", "Money routing, Chapter 2"], ["First hours and efficiency", "Don't grind early cash"]], c => c <= 2]
];
/* 28 Dec 2026: answers worked out from the lists themselves: what pays in her chapter, how many missions, what's next */
const qCalc = q => { const sh = typeof qShape === "function" ? qShape(q) : ""; if (sh) return sh; const ch = st.ch || 1, row = (h, b, acts) => `<div class="it qbest open"><div class="row1"><b>${h}</b></div>${b}<div class="acts">${acts}</div></div>`;
  if (/\b(get rich|(make|earn|need|more|free|fast|quick|easy) (money|cash)|money (fast|making|in chapter \d)|best way to (make|get) money)\b/.test(q)) { const asked = (/chapter (\d)/.exec(q) || [])[1], c = asked && +asked >= 1 && +asked <= 5 ? +asked : ch, L = EARN.filter(e => e[0] === c), R = (L.length ? L : EARN.filter(e => e[0] <= c).slice(-5)).slice(0, 6);
    return row(`What pays in Chapter ${c}`, `<ul class="qml">${R.map(e => `<li><b>${e[2]}</b>: ${e[3]}</li>`).join("")}</ul>`, `<button class="ab sm" type="button" data-go2="money">Money page: how to do each one</button>`); }
  if (/\bhow many (story )?missions\b|\bhow long is chapter \d\b|\bhow many missions (are )?(there )?in chapter \d\b/.test(q)) { const a = (/chapter (\d)/.exec(q) || [])[1], cs = a && +a >= 1 && +a <= 5 ? [+a] : [1, 2, 3, 4, 5];
    return row(cs.length > 1 ? `${ALL.filter(m => m.t === "m").length} story missions in the guide` : `Chapter ${cs[0]}`, `<ul class="qml">${cs.map(c => { const l = ALL.filter(m => m.ch === c), s = l.filter(m => m.t === "m"), d = s.filter(m => st.done[m.id]).length; return `<li><b>Chapter ${c}</b>: ${s.length} story missions${l.length > s.length ? ` and ${l.length - s.length} optional` : ""}${d ? `, ${d} done` : ""}</li>`; }).join("")}</ul>`, `<button class="ab sm" type="button" data-go2="missions">Open Missions</button>`); }
  if (/^(what (should|do|can|shall|could) i do|where (do|should|can) i go) (next|now)$|^(what'?s|what is) next$|^(any )?(suggestions|ideas)$|^something to do$/.test(q)) { const L = nextPicks(); if (L.length) return `<div class="it qbest open"><div class="row1"><b>What should I do next?</b></div><ul class="qml">${L.map(p => `<li>${p.hunt ? `<a class="lnk" href="#collect/hunt/${p.hunt}">${sqEsc(p.n)}</a>` : `<button type="button" class="lnk" data-ipg="${p.id}">${sqEsc(p.n)}</button>`}: ${sqEsc(p.why.charAt(0).toLowerCase() + p.why.slice(1))}</li>`).join("")}</ul><p class="note">Worked out from what you've ticked.</p></div>`; }
  if (/^(what'?s|what is) now$|^next mission$/.test(q)) { const n = nextMain(), m = n && qMission(n.id); if (m) return `<div class="it qbest open"><div class="row1"><b>Next up: ${sqEsc(m.title)}</b></div>${m.body}<div class="jls">${m.links}</div></div>`; }
  return ""; };
/* 14 Dec 2026 search pass 3: "fastest bike", "best sniper", "most storage", "muscle cars" get a ranked Best answer from Car and Gun stats, with the full ranking one tap away.
   A named car ("how much storage does the Emerus have") gets that car's own numbers. Storage slots come from VINFO[id][7] when the data lane has them. */
const QVC = [[/\b(motor ?bikes?|motorcycles?|dirt ?bikes?|bikes?|scooters?|bmx)\b/, "bike"], [/\b(boats?|jet ?skis?|yachts?)\b/, "boat"], [/\b(planes?|helicopters?|helis?|jets?|aircraft)\b/, "air"], [/\bmuscle\b/, "muscle"], [/\bsports? ?cars?\b/, "sports"], [/\b(super ?cars?|hyper ?cars?)\b/, "super"], [/\bsuvs?\b/, "suv"], [/\b(off-? ?road(ers?)?|4x4s?)\b/, "offroad"], [/\b(pickups?|trucks?)\b/, "pickup"], [/\bvans?\b/, "van"], [/\b(sedans?|saloons?)\b/, "sedan"], [/\bcoupes?\b/, "coupe"], [/\bclassic cars?\b/, "classic"]];
const QWC = [[/\bpistols?\b/, "pistol"], [/\brevolvers?\b/, "revolver"], [/\b(smgs?|sub ?machine ?guns?)\b/, "smg"], [/\b(assault )?rifles?\b/, "rifle"], [/\b(snipers?|marksman)\b/, "sniper"], [/\bshotguns?\b/, "shotgun"], [/\b(lmgs?|machine ?guns?)\b/, "lmg"], [/\b(launchers?|rpgs?)\b/, "launcher"], [/\b(melee|knife|knives)\b/, "knife"]];
const stoTxt = n => n === 0 ? "No storage" : typeof n === "string" && /^~\d+$/.test(n) ? `Likely ${n.slice(1)} slots (class guess)` : typeof n === "number" ? `Storage: ${n} slot${n === 1 ? "" : "s"}` : n && n !== "?" ? `Storage: ${n} slots (sources differ)` : "";
const vSto = v => { const i = typeof VINFO !== "undefined" && VINFO[v[0]]; return i && i[7] !== undefined && i[7] !== "" ? i[7] : null; };
const QVL = {muscle:"muscle cars", sports:"sports cars", super:"supercars", offroad:"off-roaders", pickup:"pickups and trucks", classic:"classic cars", air:"planes and helicopters", coupe:"coupes", sedan:"saloons", suv:"SUVs", van:"vans", bike:"bikes", boat:"boats"};
const qRank = q => { if (/\b(storage|boot|trunk)\b/.test(q) && /\b(have|has|hold|fit|got)\b/.test(q) && !/\b(cars?|vehicles?)\b/.test(q)) q += " car";
  const sup = /\b(fastest|quickest|best|top|strongest|most powerful|hardest|most damage|most accurate|longest range|most storage|biggest (boot|trunk)|most (space|room|slots)|good)\b/.test(q), sto = /\b(storage|boot|trunk|space|slots?|stash|carry)\b/.test(q);
  const nm = s2 => s2.toLowerCase(), named = VDB.filter(v => q.includes(nm(v[1])) || (nm(v[1]).split(" ").slice(1).join(" ").length > 3 && new RegExp("\\b" + nm(v[1]).split(" ").slice(1).join(" ").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(q)));
  if (named.length === 1 && (sto || /\b(how fast|speed|stats?|how good)\b/.test(q))) { const v = named[0], n = vSto(v);
    return `<div class="it qbest open"><div class="row1"><b>${v[1]}</b></div><div class="bds"><span class="bd">${(VCLS.find(c => c[0] === v[2]) || [0, v[3]])[1]}</span>${v[4] ? `<span class="bd g">Speed ${v[4].toFixed(1)}</span>` : ""}${vMph(v[0]) ? `<span class="bd g">${vMph(v[0])} mph</span>` : ""}<span class="bd${stoTxt(n) && n !== 0 ? " g" : ""}">${stoTxt(n) || "Storage: no published figure yet"}</span></div><div class="acts"><button class="ab sm" type="button" data-ipg="${v[0]}">Full page</button></div></div>`; }
  const vc = QVC.find(x => x[0].test(q)), wc = QWC.find(x => x[0].test(q)), isV = vc || /\b(cars?|vehicles?|rides?)\b/.test(q), isW = !isV && (wc || /\b(guns?|weapons?)\b/.test(q));
  /* 28 Dec 2026: "cheapest car" ranks by what it costs to register (cars you steal become yours that way) */
  if (isV && /\b(cheap|cheapest|budget|least expensive)\b/.test(q)) { const cls = vc ? vc[1] : "", rg = v => (typeof VINFO !== "undefined" && VINFO[v[0]] || [])[0], fast = /\b(fast|quick)\b/.test(q), cl = cls ? QVL[cls] || cls : "cars"; let L = VDB.filter(v => (cls ? v[2] === cls : v[4]) && typeof rg(v) === "number" && rg(v) > 0);
    if (fast) { const top = L.filter(v => v[4]).map(v => v[4]).sort((a, b) => b - a); const min = top[Math.floor(top.length / 4)] || 0; L = L.filter(v => v[4] >= min); }
    const R = L.sort((a, b) => rg(a) - rg(b)).slice(0, 5); if (R.length) return `<div class="it qbest open">${qaRow((fast ? "Cheapest fast " : "Cheapest ") + cl + " to register", R, x => "$" + rg(x).toLocaleString("en-GB") + (fast ? ", speed " + x[4].toFixed(1) : ""), "class")}</div>`; }
  const bare = vc && new RegExp("^(the )?(" + vc[0].source.replace(/\\b/g, "") + ")( cars?)?$").test(q);
  if (!(sup || bare || (sto && isV))) return "";
  if (isV) { const cls = vc ? vc[1] : "", L0 = VDB.filter(v => !cls || v[2] === cls), cl = cls ? QVL[cls] || cls : "cars";
    if (sto) { const R = L0.filter(v => typeof vSto(v) === "number").sort((a, b) => vSto(b) - vSto(a)).slice(0, 5); return R.length ? `<div class="it qbest open">${qaRow("Most storage: " + cl, R, x => vSto(x) + " slots", "class")}</div>` : `<div class="it qbest open"><div class="row1"><b>Storage slots</b></div><p>Storage slots per vehicle aren't confirmed yet. They'll show on each car's page as soon as guides agree.</p><div class="acts"><button class="ab sm" type="button" data-qadb="class">Car stats</button></div></div>`; }
    const off = /\b(off-? ?road|4x4)\b/.test(q) && cls !== "offroad", k = off ? 7 : 4, R = L0.filter(v => v[k]).sort((a, b) => b[k] - a[k]).slice(0, 5);
    if (!R.length && (cls === "boat" || cls === "air")) { const jet = /\bjet ?skis?\b/.test(q), ks = cls === "boat" ? ["boat"] : /\b(helicopters?|helis?)\b/.test(q) ? ["heli"] : /\b(planes?|jets?)\b/.test(q) ? ["plane"] : ["plane", "heli"];
      return `<div class="it qbest open">${ks.map(c => qaRow("Fastest " + (jet ? "jet skis" : CRAFTN[c]), craftTop(c).filter(x => !jet || /^Jet ski/.test(x[3])).slice(0, 5), x => vMph(x[0]) + " mph", "top").replace('data-qadb="', `data-qacls="${cls}" data-qadb="`)).join("")}</div>`; }
    if (!R.length && cls) { const A = L0.slice(0, 5); return `<div class="it qbest open"><div class="qab"><b>${cl[0].toUpperCase() + cl.slice(1)}</b><p class="note" style="margin:0">Guides don't rate ${cl} for speed yet. Here are a few; the full list is one tap away.</p><ol>${A.map(x => `<li><button type="button" class="tlnk" data-ipg="${x[0]}">${x[1]}</button> <small>${x[3].split(/[,;:]/)[0]}</small></li>`).join("")}</ol><button type="button" class="tlnk qam" data-qacls="${cls}" data-qadb="class">See all ${L0.length}</button></div></div>`; }
    return R.length ? `<div class="it qbest open">${qaRow((off ? "Best off-road " : "Fastest ") + cl, R, x => (off ? "off-road " : "speed ") + x[k].toFixed(1), off ? "off" : "top").replace('data-qadb="', `data-qacls="${cls}" data-qadb="`)}</div>` : ""; }
  if (isW) { const cls = wc ? wc[1] : "", W = WDB.filter(w => (w[0] !== "w46" || st.ch >= 2) && (!cls || w[2] === cls)), m = /accura/.test(q) ? [5, "accuracy", "a"] : /\brange|long\b/.test(q) ? [7, "range", "r"] : /handling/.test(q) ? [6, "handling", "h"] : /damage|hardest|strongest|powerful/.test(q) ? [4, "damage", "top"] : ["all", "all-round score", "top"]; /* 2 Jan 2027: "best" means all round (js/rel.js) unless a stat is named */
    const vv = w => m[0] === "all" ? wAll(w) : w[m[0]], R = W.filter(w => vv(w)).sort((a, b) => vv(b) - vv(a)).slice(0, 5), cl = cls ? (WCLS.find(c => c[0] === cls) || [0, "guns"])[1].toLowerCase() : "guns";
    return R.length ? `<div class="it qbest open">${qaRow("Top " + cl + " by " + m[1], R, x => m[1] + " " + vv(x).toFixed(1), m[2], 1).replace('data-qadb="', `data-qacls="${cls}" data-qadb="`)}</div>` : ""; }
  return ""; };
const SQSYN = [[/^(gun|guns|gun ?shops?|ammu|ammu-?nation|weapons?|weapon shops?)$/, x => x.kind === "Gun shop"], [/^(mod|mods|mod ?shops?|tuning|upgrades?)$/, x => x.kind === "Mod shop"], [/^(respray|paint|spray|pay ?n'? ?spray|repairs?|fix (my )?car)$/, x => x.kind === "Pay 'n' Spray"], [/^(barbers?|salons?|hair|haircuts?|hairdressers?|beauty)$/, x => /^Hair/.test(x.kind)], [/^(grills?|grillz)$/, x => typeof GRILL_AT !== "undefined" && GRILL_AT.includes(x.id)], [/^piercings?$/, x => typeof PIERCE_AT !== "undefined" && PIERCE_AT.includes(x.id)], [/^tattoos?$/, x => /^Tattoo/.test(x.kind)], [/^(clothes|clothing|outfits?|fashion|clothes shops?)$/, x => /^Clothes/.test(x.kind)]];
let SQSH = null;
const sqShops = () => SQSH || (SQSH = [].concat(
  SHOPS.map(x => ({id:x[0], n:x[1], kind:"Gun shop", where:`${x[3]}, ${x[2]} County`, r:x[4], x:`${x[5]} stock${x[6] ? ". Special gun: " + x[6] : ""}`})),
  MODS.map(x => ({id:x[0], n:x[1], kind:"Mod shop", where:`${x[4]}, ${x[3]} County`, r:x[5], x:`${x[2]}: ${x[6]}`})),
  PNS.map(x => ({id:x[0], n:x[1], kind:"Pay 'n' Spray", where:`${x[2]}, ${x[3]} County`, r:x[4], x:"Repairs, resprays and registering cars"})),
  STY.map(x => ({id:x[0], n:x[1], kind:x[2], where:(x[3] ? x[3] + ", " : "") + x[4] + " County", r:x[5], x:""}))));
const sqEsc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const sqCard = (name, badge, text, btns, pay) => `<div class="it mn sq"><div class="row1"><b>${name}</b>${pay ? `<span class="pay">${pay}</span>` : ""}</div><div class="bds">${badge}</div>${text ? `<p>${text}</p>` : ""}<div class="jls">${btns}</div></div>`;
/* 12 Dec 2026 search review part 2: a row also matches when every word of a several-word search is in it, in any order ("rose tattoo", "red hoodie", "gel nails"); before, only the exact phrase matched */
const SQSTOP = new Set(["a", "an", "the", "of", "for", "in", "on", "with", "and", "to", "my", "i", "is"]);
const sqWords = q => q.split(/\s+/).filter(w => w.length > 1 && !SQSTOP.has(w));
const sqHas = q => { const ws = sqWords(q); return t => { const s = String(t).toLowerCase(); return s.includes(q) || (ws.length > 1 && ws.every(w => s.includes(w))); }; };
const searchExtra = q => { const g = [], has0 = sqHas(q), wre = new RegExp("(^|[^a-z0-9])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), wAt = t => wre.test(String(t).toLowerCase()), has = t => has0(t) && (!/^[a-z]+$/.test(q) || q.length > 5 || wAt(t)); /* 13 Dec 2026 review: a one-word search matches at the start of a word ("hack" no longer finds every "Shack"); the same shop on the map's place list isn't shown twice */
  /* places */
  const syn = SQSYN.find(x => x[0].test(q)), sh = sqShops().filter(x => (syn && syn[1](x)) || has(x.n + " " + x.kind + " " + x.where + " " + (REGN[x.r] || "")));
  const shN = new Set(sh.map(x => x.n.toLowerCase())), pl = plSearch(q).filter(x => !shN.has(String(GPL[x.k][0]).toLowerCase()) && (!/^[a-z]+$/.test(q) || wAt(GPL[x.k][0]) || qCat(q))), atm = /^(atms?|cash ?machines?|cash points?)$/.test(q);
  /* 13 Dec 2026 product review: branches of one chain (7 Slingers, 3 Ammu-Nations) are one row listing their areas, not seven rows with the same name */
  const shG = []; sh.forEach(x => { const k = x.n + "|" + x.kind, o = shG.find(y => y.k === k); if (o) o.l.push(x); else shG.push({k, l:[x]}); });
  let ph = shG.slice(0, 15).map(({l}) => { const x = l[0]; if (l.length === 1) return sqCard(sqEsc(x.n), `<span class="bd c">${x.kind}</span>`, sqEsc(x.where) + (x.x ? `<br><small>${sqEsc(x.x)}</small>` : ""), `<button class="jl t" data-mpin="${x.id}">Show on map</button><button class="jl t" data-ipg="${x.id}">Full page</button>`);
    return sqCard(sqEsc(x.n), `<span class="bd c">${x.kind}</span><span class="bd c">${l.length} shops</span>`, l.map(y => `<button class="lnk" data-mpin="${y.id}">${sqEsc(y.where.replace(/, [^,]+ County$/, ""))}</button>`).join(" · ") + (x.x && l.every(y => y.x === x.x) ? `<br><small>${sqEsc(x.x)}</small>` : ""), `<button class="jl t" data-mq="${sqEsc(x.n)}">All ${l.length} on the map</button><button class="jl t" data-ipg="${x.id}">Full page</button>`); }).join("");
  /* 27 Dec 2026 search check: a kind search ("gun shop", "barber", "nearest mod shop") answers with all of that kind on the map first, so the nearest is one tap away */
  if (syn && shG.length > 2) { const kn = sh[0].kind.replace(/^Hair.*/, "Barber and salon").replace(/^Clothes.*/, "Clothes shop").replace(/^Tattoo.*/, "Tattoo parlour"); ph = sqCard(`All ${kn.toLowerCase()}s`, `<span class="bd c">Map</span>`, `${sh.length} listed below. On the map, tap the pin nearest to you.`, `<button class="jl t" data-mq="${sqEsc(q)}">Show them on the map</button>`) + ph; }
  ph += pl.slice(0, 12).map(x => { const p = GPL[x.k]; return sqCard(sqEsc(p[0]), `<span class="bd c">${(PCM[x.c] || [0, GPLN[p[4]] || "Place"])[1]}</span>`, sqEsc(p[1] || "Leonida"), `<button class="jl t" data-mplc="${x.k}">Show on map</button>`); }).join("");
  if (atm) ph += sqCard("ATMs", `<span class="bd c">Map layer</span>`, "Pay in the cash you're carrying: it's lost if you're busted or killed.", `<button class="jl t" data-matm>Show ATMs on the map</button>`);
  const more = Math.max(0, shG.length - 15) + Math.max(0, pl.length - 12);
  if (more) ph += `<p class="note">${more} more. <button class="lnk" data-mq="${sqEsc(q)}">Search the map for "${sqEsc(q)}"</button></p>`;
  if (ph) g.push(["Places", ph]);
  /* extra map layers (LAYERS, lane 2): a layer named like the search, and single spots whose name or note matches; chapter on every row, "Up to my chapter" respected */
  const lyOk = k => st.sScope !== "cur" || LAYERS[k].ch <= (st.ch || 1), lyBd = k => `${kindBd(LAYERS[k].kind)}<span class="bd c">Map layer · Ch ${LAYERS[k].ch}</span>`;
  const lyN = LYS().filter(k => lyOk(k) && (has(LAYERS[k].name) || (q.length > 3 && q.split(/\s+/).filter(w => w.length > 2).every(qw => LAYERS[k].name.toLowerCase().split(/\W+/).some(w => w.length > 2 && w.startsWith(qw.replace(/s$/, "")))))));
  const colN = new Set(COL.map(c => String(c[2]).toLowerCase())); /* 13 Dec 2026 review: a find already in the Collect group (with its own Show on map) isn't listed again as a map-layer spot */
  const lyP = LYS().flatMap(k => LAYERS[k].pts.map((pt, i) => [k, i, pt]).filter(x => (st.sScope !== "cur" || lyPtCh(k, x[2]) <= (st.ch || 1)) && q.length > 2 && has(x[2][3] + " " + x[2][4]) && !colN.has(String(x[2][3]).toLowerCase())));
  const lh0 = lyN.map(k => sqCard(sqEsc(LAYERS[k].name), lyBd(k), sqEsc(LAYERS[k].about || ""), `<button class="jl t" data-mly="${k}">${LAYERS[k].order ? "Route on the map" : `All ${LAYERS[k].pts.length} on the map`}</button>`)).join("")
    + lyP.slice(0, 12).map(x => sqCard(sqEsc(x[2][3]), `${kindBd(LAYERS[x[0]].kind)}<span class="bd c">Map layer · Ch ${lyPtCh(x[0], x[2])}</span><span class="bd c">${sqEsc(LAYERS[x[0]].name)}</span>`, sqEsc(x[2][4] || ""), `<button class="jl t" data-mlyp="${x[0]}:${x[1]}">Show on map</button>`)).join("") + (lyP.length > 12 ? `<p class="note">${lyP.length - 12} more spots in the map layers.</p>` : "");
  if (lh0) g.push(["Map layers", lh0]);
  /* guns: shop guns (catalogue) and special versions at your chapter */
  const gs = WDB.filter(w => (w[0] !== "w46" || st.ch >= 2 || st.sScope !== "cur") && has(w[1] + " " + w[3])), us = WUNQ.filter(v => (st.sScope !== "cur" || wvOk(v)) && has(v[1]));
  /* 8 Dec 2026: the catalogue guns are already the "Guns" group (wCard, with Full page and Compare), so this group is only the special versions: one "Guns" group, one "Special guns" group */
  const gh = us.map(v => { const b = WDB.find(w => w[0] === v[2]); return sqCard(sqEsc(v[1]), `<span class="bd ${WHOW[v[3]][1]}">Special${b ? " " + sqEsc(b[1]) : ""} · ${WHOW[v[3]][0]}</span>`, sqEsc(v[4]), (v[2] ? `<button class="jl t" data-gosp="${v[2]}">Shop vs special</button>` : `<button class="jl t" data-gosp="">Special melee</button>`) + wvLink(v[6])); }).join("");
  if (gh) g.push(["Special guns", gh]);
  /* cars */
  const cs = VDB.filter(v => has(v[1] + " " + v[3]));
  const chh = cs.slice(0, 20).map(v => { const vi = (typeof VINFO !== "undefined" && VINFO[v[0]]) || []; return sqCard(sqEsc(v[1]), `<span class="bd c">${v[3]}</span>`, "", `<button class="jl t" data-jump="${v[0]}">Car stats</button>`, vi[0] ? "$" + vi[0].toLocaleString("en-GB") : ""); }).join("") + (cs.length > 20 ? `<p class="note">${cs.length - 20} more in Collect, Car stats.</p>` : "");
  /* 13 Dec 2026 review: the "Cars" group from the main list (vCard, with stats, Full page and Compare) already shows these, so this second Cars group is left out */
  /* Your look: areas, grills, piercings, jewellery */
  const lb = (k, t) => `<button class="jl t" data-sub="looks" data-lka="${k}">${t || "Open in Your look"}</button>`;
  let lh = (typeof LKAREA !== "undefined" ? LKAREA.filter(a => a[1].length > 3 && (has(a[1]) || a[1].toLowerCase().startsWith(q.replace(/s$/, "")))) : []).map(a => sqCard("Your look: " + a[1], `<span class="bd c">Your look</span>`, "", lb(a[2][0], "Open " + a[1]))).join("");
  if (typeof GRILLZ !== "undefined") lh += GRILLZ.filter(x => has(x[0] + " " + x[1] + " grill")).map(x => sqCard(sqEsc(x[1]), `<span class="bd c">${sqEsc(x[0])}</span>`, "", lb("gz"), "$" + x[2].toLocaleString("en-GB"))).join("");
  if (typeof PIERCE !== "undefined") lh += PIERCE.filter(x => has(x[1] + " " + x[2] + " " + x[3] + " piercing")).slice(0, 12).map(x => sqCard(sqEsc(x[2]), `<span class="bd c">Piercing · ${sqEsc(x[1])} · ${x[0] === "J" ? "Jason" : "Lucia"}</span>`, sqEsc(x[3]), lb("pc"), "$" + x[4])).join("");
  if (typeof JEWEL !== "undefined") lh += JEWEL.filter(x => has(x[1] + " " + x[2] + " " + x[3] + " " + x[5] + " jewellery")).slice(0, 12).map(x => sqCard(sqEsc(x[2]), `<span class="bd c">${sqEsc(x[1])}${x[0] ? " · " + (x[0] === "J" ? "Jason" : "Lucia") : ""}</span>`, sqEsc([x[3], x[5]].filter(Boolean).join(", ")), lb("jw"), sqEsc(x[4]))).join("");
  /* 10 Dec 2026 (Emma: "make sure it can pull to all info we have now"): clothes, tattoos and salons, each opening Your look on that piece */
  const wN = x => x === "J" ? "Jason" : x === "L" ? "Lucia" : "Shared";
  const lq = (k, t, w, txt) => `<button class="jl t" data-sub="looks" data-lka="${k}" data-lkq="${sqEsc(t).replace(/"/g, "&quot;")}"${w ? ` data-lkw="${w}"` : ""}>${txt || "Open in Your look"}</button>`;
  if (typeof CLOTHES !== "undefined" && q.length > 2) { const cl = phFirst(CLOTHES.flatMap(([b, rows]) => rows.filter(r => has(r[0] + " " + b + " " + r[3])).map(r => [b, r])), x => hasPh(exId("ci", [x[0], x[1][0]])));
    lh += cl.slice(0, 12).map(([b, r]) => sqCard(sqEsc(r[0]), `<span class="bd c">Clothes · ${sqEsc(r[1])} · ${wN(r[4])}</span><span class="bd c">${sqEsc(b)}</span>`, r[3] ? "Colours: " + sqEsc(r[3]) : "", lq("ci", r[0], /^[JL]$/.test(r[4]) ? r[4] : ""), r[2] || "")).join("") + (cl.length > 12 ? `<p class="note">${cl.length - 12} more clothes match. ${lq("ci", q, "", "See all " + cl.length + " in Clothes")}</p>` : ""); }
  if (typeof OUTFITS !== "undefined" && q.length > 2) OFLOOK.forEach(([k, n]) => { const ol = ofAll("B").filter(o => o[1] === k), hit = has(n + " outfit look style clothes"); if (!hit) return; lh += sqCard(sqEsc(n) + " outfits", `<span class="bd c">Outfit ideas</span>`, sqEsc(ol.map(o => o[3]).join(", ")), lq("of", k, "", "See all " + ol.length)); });
  if (typeof TATTOOS !== "undefined" && q.length > 2) { const tl = phFirst(TATTOOS.flatMap(([par, rows]) => rows.filter(r => (r[3] !== "M" || st.spo === 1) && has(r[0] + " " + r[1] + " tattoo")).map(r => [par, r])), x => hasPh(exId("tt", [x[0], x[1][0]])));
    lh += tl.slice(0, 12).map(([par, r]) => sqCard(sqEsc(r[0]), `<span class="bd c">Tattoo · ${sqEsc(r[1])} · ${wN(r[4])}</span>`, par === "Any parlour" ? "At any tattoo parlour" : "At " + sqEsc(par), lq("tt", r[0], r[4]), typeof r[2] === "number" ? "$" + r[2].toLocaleString("en-GB") : "")).join("") + (tl.length > 12 ? `<p class="note">${tl.length - 12} more tattoos match. ${lq("tt", q, "", "See all " + tl.length + " in Tattoos")}</p>` : ""); }
  if (typeof SALM !== "undefined") lh += SALM.map((x, i) => [x, i]).filter(([x]) => has(x[0] + " salon")).slice(0, 8).map(([x, i]) => sqCard(sqEsc(x[0]), `<span class="bd c">Salon · ${sqEsc(x[2])}${x[3] > 1 ? " · Ch " + x[3] : ""}</span>`, "", `<button class="jl t" data-sub="looks" data-lka="h" data-lksal="${i}">Hairstyles at this salon</button>`)).join("");
  if (typeof ANIMALS !== "undefined" && q.length > 2) { const ah = ANIMALS.filter(a => has(a[1] + " " + a[0] + " animal")).slice(0, 10).map(a => sqCard(sqEsc(a[1]), `<span class="bd c">Animal · ${nEsc(a[0])}</span>`, nEsc(anWhere(a)), (a[2] ? anMap(a[1]) : "") + `<button class="jl t" data-jump="c35">Animals list</button>`)).join(""); if (ah) g.push(["Animals", ah]); }
  if (typeof FISH !== "undefined" && q.length > 2) { const fh = FISH.filter(f => has(f[0] + " " + f[2] + " " + f[3] + " fish")).slice(0, 10).map(f => sqCard(sqEsc(f[0]), `<span class="bd c">Fish · ${f[1] === "s" ? "Saltwater" : "Freshwater"}</span>`, sqEsc(f[2] + (f[3] ? " · " + f[3] : "")), `<button class="jl t" data-sub="tips" data-tipg="Fishing">Fishing guide</button>`)).join(""); if (fh) g.push(["Fish", fh]); }
  /* radio stations, crime how-tos and car builder parts */
  if (typeof RADIO !== "undefined") { const rh = RADIO.filter(r => has(r[1] + " " + r[3] + " " + r[4] + " radio")).slice(0, 10).map(r => sqCard(sqEsc(r[1]), `<span class="bd c">Radio · ${sqEsc(r[3])}</span>`, sqEsc(r[4] || ""), `<button class="jl t" data-go2="radio">Open Radio</button>`)).join(""); if (rh) g.push(["Radio", rh]); }
  if (typeof CRIME !== "undefined") { const ch = CRIME.filter(c => has(c[0] + " " + [].concat(c[1]).join(" "))).map(c => sqCard(sqEsc(c[0]), `<span class="bd c">Crime how-to</span>`, sqEsc(String([].concat(c[1])[0] || "")), `<button class="jl t" data-go2="crime">Open Crime</button>`)).join(""); if (ch) g.push(["Crime how-to", ch]); }
  if (typeof VPART !== "undefined" && q.length > 2) { const vp = Object.values(VPART).filter(v => has(v[1] + " " + v[0])); const vh = vp.slice(0, 10).map(v => sqCard(sqEsc(v[1]), `<span class="bd c">Car part · ${sqEsc(v[0])}</span>`, sqEsc(v[8] || ""), `<button class="jl t" data-go2="collect/cb">Car builder</button>`, typeof v[2] === "number" ? "$" + v[2].toLocaleString("en-GB") : "")).join("") + (vp.length > 10 ? `<p class="note">${vp.length - 10} more parts in the Car builder.</p>` : ""); if (vh) g.push(["Car parts", vh]); }
  if (lh) { const lk = ["Your look", lh]; /* a Your look area named like the search ("grill", "piercings") beats shops that sell it */ if (typeof LKAREA !== "undefined" && LKAREA.some(a => a[1].toLowerCase().startsWith(q.replace(/s$/, "")))) g.unshift(lk); else g.push(lk); }
  return g; };
/* HANDOFF §4 lane 1 item 5: every search row gets a way on. A row with no map button gets "Related" buttons (up to three): its mission start on the map,
   and for a gun sold in shops, the gun shops. A plain row (tips, codes, money, trophies, people…) with no buttons at all also gets the shops, places
   and missions its text names (the same name index as card text links; open cards get those as links in their text instead). */
const MAPSEL = "[data-mpin],[data-mplc],[data-mly],[data-mlyp],[data-matm],[data-mq]", RELSEL = MAPSEL + ",[data-jump],[data-sub],[data-gosp]";
const relAdd = (el, id) => { const hasMap = el.querySelector(MAPSEL), bdy = el.querySelector(":scope > .bdy"), bs = [], seen = new Set(), add = (k, v, t) => { if (bs.length >= 3 || seen.has(k + v) || String(v) === String(id)) return; seen.add(k + v); bs.push(`<button class="jl t" type="button" data-${k}="${sqEsc(String(v)).replace(/"/g, "&quot;")}">${t}</button>`); };
  if (!hasMap && id) { const m = (startBtn(id) || "").match(/data-mlyp="([^"]+)"/); if (m) add("mlyp", m[1], "Start on the map"); }
  if (!hasMap && /^w\d/.test(id || "")) { const w = WDB.find(r => r[0] === id); if (w && /^\$/.test(w[9] || "")) add("mq", "Ammu-Nation", "Gun shops on the map"); }
  if (!bdy && !el.querySelector(RELSEL)) { const ix = nameIx(), tx = el.textContent; ix.re.lastIndex = 0; let mm; while ((mm = ix.re.exec(tx)) && bs.length < 3) { const a = ix.m.get(mm[1]); if (!a) continue; const k = Object.keys(a)[0]; add(k, a[k], (k === "jump" ? "Mission: " : "Map: ") + sqEsc(mm[1])); } }
  if (!bs.length) return; const h = `<div class="jls rel"><small>Related:</small> ${bs.join("")}</div>`, box = bdy || el, ac = box.querySelector(":scope > .acts");
  if (ac) ac.insertAdjacentHTML("beforebegin", h); else box.insertAdjacentHTML("beforeend", h); };
/* Review 7 Dec 2026: typing a page's name ("codes", "controls", "backup", "how to make money") offers that page first, as a "Pages" group;
   before, those words only matched cards that mention them. Targets are the same addresses the app already routes (go2). */
const PAGEIX = [
  ["now", "Next mission", "What's next in your story, at the top of Missions", /^(now|home|next( mission)?|what'?s next|what next)$/],
  ["missions", "Missions", "Every story mission by chapter", /^(missions?|story( missions?)?|chapters?|walkthroughs?)$/],
  ["map", "Map", "The whole map with filters", /^(the )?(map|whole map)$/],
  ["collect/c", "Collectibles", "In Collect, with found ticks", /^(collect|collectibles?|collectables?)$/],
  ["collect/wdb", "Gun stats", "Every gun's stats; compare them", /^(gun stats|weapon stats|guns? list|weapons? list|compare guns|best guns?)$/],
  ["collect/wb", "Gun builder", "Attachments and builds", /^(gun builder|attachments?|weapon (mods?|attachments?))$/],
  ["collect/mycars", "My cars", "Every vehicle in the game; tick the ones you own", /^(my (cars?|vehicles?)|(cars|vehicles) i (own|have)|owned (cars|vehicles))$/],
  ["collect/myguns", "My guns", "Every gun in the game; tick the ones you own", /^(my (guns?|weapons?)|all (the )?(guns|weapons)|every (gun|weapon)|(guns|weapons) i (own|have)|owned (guns|weapons)|full (gun|weapon) list)$/],
  ["collect/mine", "My stuff", "Everything you own, found or want", /^(my stuff|my things|my items|what i own|owned|inventory|stuff i have)$/],
  ["collect/vdb", "Every vehicle", "All cars, bikes, boats and aircraft, with stats; compare them", /^(car stats|vehicle stats|cars? list|vehicles? list|compare cars|fastest cars?|best cars?|(all|every) (cars?|vehicles?)|all the (cars|vehicles)|vans?|motorhomes?|boats? list|helicopters?|planes?)$/],
  ["collect/cb", "Car builder", "Mod a car and see the price", /^(car builder|custom cars?|car mods)$/],
  ["collect/hunt", "Hunt list", "Collectible spots with Found ticks", /^(hunt list|found list|collectible (spots|checklist))$/],
  ["collect/u", "Ultimate Edition", "The extras in Collect", /^(ultimate( edition)?|ue|pre-?order( bonus(es)?)?)$/],
  ["side/sec", "Secrets", "Easter eggs and hidden things (in Missions)", /^(secrets?|easter eggs?|hidden things)$/],
  ["side/boost", "Permanent boosts", "Secrets and jobs that raise max health, stamina or Focus", /^(perm(anent)? boosts?|boosts?|stat (boosts?|upgrades?)|max (health|stamina|focus)|(boost|increase|raise|upgrade|more|improve|level up) (my )?(health|stamina|focus|stats?)|(health|stamina|focus) (boosts?|upgrades?))$/],
  ["secrets", "Secrets by area", "The same secrets, picked by area", /^secrets? by area$/],
  ["looks", "Your look", "Hair, makeup, tattoos, clothes and more", /^(your look|looks|appearance|customi[sz](e|ation)( (jason|lucia))?|character customi[sz]ation)$/],
["looks", "Outfit ideas", "Whole outfits by look type, with where each piece is sold", /^((best )?outfits?( ideas?)?( for (jason|lucia))?|outfit ideas by look( type)?|what (to|should i) wear|looks? ideas?|style ideas?|full outfits?|outfit sets?)$/, "of"],
  ["money", "Money", "Savings goals and big payouts", /^(money|cash|earn(ing)?( money| cash)?|savings?|payouts?|get rich|money (making|methods?)|rich|(get|make|earn|quick|easy|fast|more) (money|cash)( fast| quick(ly)?)?|money (fast|quick(ly)?)|best way to (make|get) money|broke)$/],
  ["play", "Activities", "Hobbies, stats and pay-outs", /^(activities|hobbies|skills|pastimes|stats)$/],
  ["crime", "Robbery and police", "What to rob and losing the police", /^(robbery|robberies|rob|police|wanted( level)?|heat|lose (the )?(cops|police))$/],
  ["chal", "Challenges and 100%", "What counts towards 100%", /^(challenges?|100 ?%?|100 percent|completion(ist)?|hundred percent)$/],
  ["cheats", "Cheats", "After the story", /^(cheats?|cheat codes?)$/],
  ["avoid", "Don't", "Mistakes you can't undo", /^(don'?t|dont|do not|mistakes?|avoid|don'?ts)$/],
  ["collect/hunt/so", "Standout cars by set", "281 one-off cars in 25 sets, with Found ticks", /^(standouts?( (cars?|vehicles?|sets?))?|unique cars?|car sets?|one.off cars?)$/],
  ["missables", "Missables", "Everything you can miss, chapter by chapter", /^(missables?|missable (items?|things|finds|stuff|missions?|quests?|jobs?)|what can i miss|can i miss( anything)?|points? of no return|no return|lost (at|after) (the )?chapter( end)?|missed( (something|anything|stuff|things|items?))?|(did|have) i missed?( (anything|something))?|what (did|have) i missed?)$/],
  ["now", "Before the chapter ends", "Deadlines, missables and the in-order list for your chapter (top of Missions)", /^(deadlines?|missables?|missable (items?|things|finds|stuff)|before (the )?chapter ends?|chapter (prep|end|ending)|prep( list)?|point of no return|what (can|could|will) i miss)$/],
  ["collect/p", "Garages", "Free and bought garages, prices and the cars that come with them", /^(garages?|free garages?|propert(y|ies)|safe ?houses?|(jason|lucia)'?s? (safe ?house|house|home|apartment)|car storage|where to (keep|store|save) (my )?cars?)$/],
  ["side", "Side missions and encounters", "Side quests, encounters, gang ops and secrets: walkthroughs, rewards, missable", /^(side ?(quests?|jobs?|missions?|stories|content)|encounters?|random (events?|encounters?)|strangers?( (and|&) freaks)?|missable side( quests?)?)$/],
  ["gear", "Healing, food and gear", "Zombix, food, drinks, equipment and the carry limit", /^(heal(ing)?|health|food|drinks?|eat(ing)?|zombix|adrenaline|armou?r|body armou?r|consumables?|hunger|snacks?|equipment|gear|tools?|carry limit|how many guns|slim jim|snap gun|pry bar|cut-?off tool|key cloner|binoculars|metal detector|flashlight|dye pack jammer|masks?|headphones)$/],
  ["bugs", "Known bugs", "Game bugs, patches and fixes", /^(bugs?|glitch(es)?|known bugs?|patch(es)?|patch notes|updates?|fix(es)?|missing (clothes|outfits?)|outfits? (gone|missing|disappeared))$/],
  ["codes", "Codes", "Safes, doors and computers", /^(codes?|safe codes?|door codes?|keypads?|passwords?|combinations?|safe combinations?)$/],
  ["trophies", "Trophies", "Every trophy and how to get it", /^(trophies|trophy|achievements?|platinum)$/],
  ["tips", "Controls", "Which button does what", /^(controls?|buttons?|button layout|controller|moves|how to play)$/],
  ["how", "How it works", "Rules and mechanics: Focus, police, money, people", /^(how it works|mechanics|rules|how things work|game mechanics)$/],
  ["how", "Quick answers", "Game facts (length, saves, dying and arrest) and best picks (fastest cars, guns)", /^(quick answers?|game facts?|faq|best (guns?|picks?|weapons?|loadout)|how long is (the )?game|game length|replay missions?|after the story|post.?story|death|dying|arrest(ed)?)$/],
  ["radio", "Radio", "Stations, hosts and the hidden two", /^(radio( stations?)?|music|songs?|dj)$/],
  ["wiki", "Wiki", "Who's who and GTA 6 Wiki pictures", /^(wiki|who'?s who|people|characters?|cast)$/],
  ["photos", "Photos", "Official shots and your own", /^(photos?|pictures?|gallery|screenshots?)$/],
  ["backup", "Story and backup", "Change chapter, save or restore a backup, keep devices in step", /^(backup|back ?up|save( my)? (progress|data)|restore|transfer|export|new phone|change chapter|my progress|sync|syncing|sync code|keep (my )?devices in step|other devices?|two devices|another device|bring (my )?progress over|move (my )?progress|playthroughs?|share (my )?progress)$/],
  ["vi/studio", "Character Studio", "Dress Jason and Lucia, try pieces on and save looks", /^(character studio|studio|dress ?up|wardrobe|try on|outfit (maker|builder)|clothes|(jason|lucia)'?s? (outfits?|clothes|clothing|looks?|wardrobe)|(outfits?|clothes|clothing) (for )?(jason|lucia))$/],
  ["vi/cars", "Vehicle Garage", "Browse, compare and build cars, with Owned and Favourites", /^(vehicle garage|car garage|my garage|cars|vehicles|car browser)$/],
  ["vi/world", "World", "Areas, people and what's out there", /^(world|areas?|regions?|neighbou?rhoods?|leonida|places to go)$/],
  ["vi/guides", "Guides and videos", "Walkthrough videos and guides", /^(guides?|videos?|video (centre|center)|walkthrough videos?)$/],
  ["look", "Look", "Theme, text size and credits", /^(theme|dark mode|light mode|text size|font size|settings|credits|sources)$/]];
const pageHits = q => { const t = q.replace(/\s+(page|list|tab)$/, ""); return PAGEIX.filter(x => x[3].test(t)); };
/* text a search scores on: the card without its buttons rows (Map, Photos, Video, Right / Not right), so "photos" or "map" don't match every card */
const SCHROME = ".acts,.gds,.fbw,.ci,.jls";
const SQTX = new Map(), SQLAZY = new Map();
const scText = el => { if (!el.querySelector(SCHROME)) return el.textContent.toLowerCase(); const c = el.cloneNode(true); c.querySelectorAll(SCHROME).forEach(n => n.remove()); return c.textContent.toLowerCase(); };
/* 13 Dec 2026 product review: a search with a typo ("tatoo", "amunation", "hosptal") that finds nothing is tried again with the nearest real word from the guide's own names */
let SQV = null;
const sqVocab = () => { if (SQV) return SQV; const m = new Map(), add = t => String(t || "").toLowerCase().replace(/<[^>]*>/g, " ").split(/[^a-z0-9'&-]+/).forEach(w => { w = w.replace(/^'+|'+$/g, ""); if (w.length >= 4) m.set(w, (m.get(w) || 0) + 1); });
  ALL.forEach(x => add(x.n)); Object.values(SIDE).forEach(l => l.forEach(x => add(x[0]))); ENC.forEach(x => add(x[1])); SECRETS.forEach(x => add(x[1])); COL.forEach(x => add(x[2])); VDB.forEach(x => add(x[1] + " " + x[3])); WDB.forEach(x => add(x[1]));
  WIKI.forEach(x => add(x[1])); sqShops().forEach(x => add(x.n + " " + x.kind + " " + x.where)); Object.values(GPL).forEach(x => add(x[0])); TIPS.forEach(g => { add(g[0]); g[1].forEach(t => add(t[0])); }); if (typeof LKAREA !== "undefined") LKAREA.forEach(a => add(a[1]));
  "tattoo tattoos jewellery jewelry piercing piercings restaurant hospital garage ammu-nation ammunation weapon weapons parachute helicopter motorbike clothes haircut barber trophy trophies missable missables collectible collectibles encounter encounters secret secrets money police wanted health armour casino fishing hunting relationship property safehouse insurance".split(" ").forEach(w => m.set(w, (m.get(w) || 0) + 50));
  return SQV = m; };
const sqDist = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 99) : j; } return d[a.length][b.length]; };
const SQFILL = new Set("what where when which who why how should would could can do does did is are was were will there here have has had get got getting going want need know many much long some any every all the and for with from about into this that these those you your my me it its they them their be been being not just really please tell show gta vi game after before then than".split(" "));
const sqFix = q => { const V = sqVocab(); let ch = 0; const out = q.split(/\s+/).map(w => { if (w.length < 4 || SQFILL.has(w) || V.has(w) || V.has(w.replace(/s$/, ""))) return w; const lim = w.length <= 5 ? 1 : 2; let best = null, bd = 9, bn = 0;
    for (const [v, n] of V) { if (Math.abs(v.length - w.length) > lim) continue; const dd = sqDist(w, v); if (dd < bd || (dd === bd && n > bn)) { best = v; bd = dd; bn = n; } }
    if (best && bd <= lim) { ch = 1; return best; } return w; }).join(" "); return ch ? out : ""; };
/* 13 Dec 2026 (Emma: "build a way the search can interpret what people want ... speak back to them in results with likely answers"): a Quick answer card on top of
   the results. People come from Who's who (TIPS groups named "Who's who…", "Name (Ch N, who)"), FENCE rows (name, where, chapter, met through, what they buy, any later fields)
   and side jobs named "Name: …"; missions from M; anything else from the best hit's own card. Everything is read from the data files, so new rows show up by themselves. */
let QWHO = null;
const qWho = () => QWHO || (QWHO = TIPS.filter(g => /^Who's who/.test(g[0])).flatMap(g => g[1].map(r => { const m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(r[0]), c = m && /Ch (\d)/.exec(m[2]), w = m && /\b(Jason|Lucia)\b/.exec(m[2]);
  return {n: (m ? m[1] : r[0]).trim(), ch: c ? +c[1] : 0, who: w ? w[1] : "", t: r[1], g: /gangs/i.test(g[0]) ? "group" : "person"}; })));
const qChL = ch => ch ? (ch > (st.ch || 1) ? `<span class="bd c">Ch ${ch} · later than your save</span>` : `<span class="bd c">Ch ${ch}</span>`) : "";
const qMis = n => { const id = typeof CHID === "function" ? CHID(n) : ""; return id ? jl(id, "t") : `<b>${sqEsc(n)}</b>`; };
const qPerson = q => { const L = qWho(), nm = x => x.n.toLowerCase(), first = x => nm(x).split(/[\s,]+/)[0];
  const p = L.find(x => nm(x) === q) || L.find(x => first(x) === q) || L.find(x => q.startsWith(nm(x) + " ")) || (q.length > 3 && L.find(x => nm(x).startsWith(q)));
  const F = typeof FENCE !== "undefined" ? FENCE : [], key = p ? first(p) : q, f = F.find(r => String(r[0]).toLowerCase() === key || String(r[0]).toLowerCase() === q);
  if (!p && !f) return null; const name = p ? p.n : f[0], ch = (p && p.ch) || (f && f[2]) || 0, out = [];
  out.push(`<p><b>${sqEsc(name)}</b>${p && p.who ? ` (${p.who} only)` : ""}: ${p ? p.t : (f[4] || "")}</p>`);
  const meet = f && f[3] ? f[3] : ""; const firstM = !meet && ALL.find(m => m.n.toLowerCase().includes(key) || String(m.o || "").toLowerCase().includes(key));
  if (meet || firstM) out.push(`<p>First met in <b>Chapter ${(meet && f[2]) || (firstM && firstM.ch) || ch}</b>, through the mission ${meet ? qMis(meet) : jl(firstM.id, "t")}.</p>`);
  if (f) { const more = f.slice(5).filter(x => typeof x === "string" && x).join(" "); out.push(`<p><b>As a fence</b> (${sqEsc(f[1])}): ${f[4] || ""}${more ? " " + more : ""}</p>`);
    const fl = r => `<b>${sqEsc(r[0])}</b> (Ch ${r[2]}, ${sqEsc(r[1])}): ${r[4] || ""}`;
    const same = F.filter(r => r !== f && (r[2] || 0) === (f[2] || 0)); if (same.length) out.push(`<p><b>Also in Chapter ${f[2]}:</b> ${same.map(fl).join(" ")}</p>`);
    const later = F.filter(r => r !== f && (r[2] || 0) > (f[2] || 0)); if (later.length) out.push(`<p><b>Later fences:</b> ${later.map(fl).join(" ")}</p>`);
    const before = F.filter(r => r !== f && (r[2] || 0) < (f[2] || 0)); if (before.length && !later.length) out.push(`<p><b>Earlier fences:</b> ${before.map(r => `${sqEsc(r[0])} (Ch ${r[2]})`).join(", ")}.</p>`); }
  const sj = Object.keys(SIDE).flatMap(k => SIDE[k].map((r, i) => [r, "sq" + k + "-" + i])).filter(([r]) => String(r[0]).toLowerCase().startsWith(key + ":") || String(r[0]).toLowerCase().startsWith(key + " ("));
  const ms = ALL.filter(m => m.n.toLowerCase().includes(key)).slice(0, 4);
  { const tied = ALL.filter(m => m.n.toLowerCase().includes(key) || String(m.o || "").toLowerCase().includes(key) || (CHOICES[m.n] && JSON.stringify(CHOICES[m.n].o).toLowerCase().includes(key))).slice(0, 5);
    if (tied.length) out.push(`<p><b>Tied to:</b> ${tied.map(m => `${sqEsc(m.n)} (Ch ${m.ch})`).join(", ")}.</p>`); tied.forEach(m => { const cs = chSum(m.n, key); if (cs) out.push(cs); }); tied.forEach(m => { if (!ms.includes(m)) ms.push(m); }); }
  const seenL = new Set(meet ? [CHID(meet)] : firstM ? [firstM.id] : []), links = sj.map(x => x[1]).concat(ms.map(m => m.id)).filter(i => !seenL.has(i) && seenL.add(i)).map(i => jl(i, "t"));
  return {title: name, ch, body: out.join(""), links: links.join("") + `<button class="jl t" data-sub="wiki">Who's who</button>`}; };
const qMission = id => { const m = ALL.find(x => x.id === id); if (!m) return null; const i = ALL.indexOf(m), main = m.t === "m", nx = ALL.slice(i + 1).find(x => x.t === "m"), pv = [...ALL.slice(0, i)].reverse().find(x => x.t === "m");
  const wh = m.w === "J" ? "Jason" : m.w === "L" ? "Lucia" : m.w === "B" ? "both of them" : "";
  const out = [`<p><b>${sqEsc(m.n)}</b> is a Chapter ${m.ch} ${main ? "story mission" : "optional job"}${wh ? ", played as " + wh : ""}.${m.o ? " " + m.o : ""}</p>`];
  if (m.hs) out.push(`<p><b>How to start:</b> ${m.hs}</p>`); if (m.get) out.push(`<p><b>You get:</b> ${m.get}</p>`);
  if (CHOICES[m.n]) out.push(chSum(m.n) || `<p><b>Choices:</b> ${CHOICES[m.n].o.length} options; open the card to compare what happens.</p>`);
  if (main && (pv || nx)) out.push(`<p>${pv ? `Comes after <b>${sqEsc(pv.n)}</b>` : ""}${pv && nx ? "; " : ""}${nx ? `next is <b>${sqEsc(nx.n)}</b>` : ""}.</p>`);
  return {id, title: m.n, ch: m.ch, body: out.join(""), links: jl(m.id, "t") + `<button class="jl t" type="button" data-ipg="${m.id}">Full page</button>`}; };
const qGeneric = (x, el, grp) => { if (!el) return null; const c = el.cloneNode(true); c.querySelectorAll(".acts,.bds,.hd input,.sch,button,svg,img,details").forEach(n => n.remove());
  const nmEl = el.querySelector(".nm,.row1 b,b"), name = (x.n ? String(x.n).replace(/<[^>]*>/g, "") : nmEl ? nmEl.textContent : "").trim();
  const ps = [...c.querySelectorAll("p")].map(p => p.textContent.trim()).filter(t => t.length > 20); let t = ps[0] || c.textContent.replace(/\s+/g, " ").trim().slice(name.length);
  if (!t || t.length < 15) return null; if (t.length > 320) t = t.slice(0, 300).replace(/\s+\S*$/, "") + "…";
  if (/^[wd]\d/.test(x.id || "")) { const r = (x.id[0] === "w" ? WDB : VDB).find(y => y[0] === x.id); t = r ? (x.id[0] === "w" ? saGun(r) : saCar(r)) || t : t; } else if (typeof TLDR !== "undefined" && TLDR[x.id]) t = TLDR[x.id];
  const kind = grp.replace(/\s*\(.*\)$/, "").replace(/ies$/, "y").replace(/s$/, "").toLowerCase();
  /* 27 Dec 2026 journey check: a car answer keeps its "Can I keep it?" chips (tracker, key, register), so the answer is in the first card */
  const kq = el.querySelector(".vkq"), kqH = kq ? `<div class="bds vkq">${kq.innerHTML}</div>` : "";
  return {id: x.id, title: name, ch: x.ch || 0, body: `<p><b>${sqEsc(name)}</b>${kind && !/^(collect|money|don't|controls|how it work|code|cheat)$/.test(kind) ? ` <small>(${sqEsc(kind)})</small>` : ""}: ${sqEsc(t)}</p>${kqH}`, links: x.id && /^(m\d|sq|e\d|r\d|a\d|[a-z]+\d)/.test(x.id) ? `<button class="jl t" data-jump="${x.id}">Open the full card</button>${rlHas(x.id) ? `<button class="jl t" type="button" data-ipg="${x.id}">Full page</button>` : ""}` : ""}; };
/* 15 Dec 2026 (Emma: "do you mean Halifax the person and he is related to x mission from chapter 2 and you can get x reward no matter choice but one is more evil"): one line per decision: the options, what you get whichever you pick (or each one's take), and which is the good or evil one */
const chSum = (n, key) => { const c = CHOICES[n]; if (!c) return ""; if (key && !JSON.stringify(c.o).toLowerCase().includes(key) && !n.toLowerCase().includes(key)) return ""; const D = {}; c.o.forEach(o => { const g = (/^Choice (\d+):/.exec(o[1]) || [0, "1"])[1]; (D[g] = D[g] || []).push(o); });
  const nm = o => o[1].replace(/^Choice \d+:\s*/, ""), sh = t => { t = String(t || "").replace(/<[^>]*>/g, "").replace(/\s*\([^)]*\)/g, "").trim(); return t.length > 70 ? t.slice(0, 68).replace(/\s+\S*$/, "") + "…" : t; }, sty = (O, k) => O.filter(o => o[0] !== "gne" && o[0].includes(k));
  return Object.keys(D).map(g => { const O = D[g]; if (O.length < 2) return ""; const pays = O.map(o => sh((o[3] || {}).pay)), same = pays[0] && pays.every(x => x === pays[0]), ev = sty(O, "e"), gd = sty(O, "g");
    return `<p class="chsum"><b>${Object.keys(D).length > 1 ? "Decision " + g : "Choice"} in ${sqEsc(n)}:</b> ${O.map(o => sqEsc(nm(o))).join(" or ")}. ${same ? (/^none\b/i.test(pays[0]) ? "No cash either way." : `Whichever you pick: ${sqEsc(pays[0])}.`) : O.map(o => `${sqEsc(nm(o))}: ${sqEsc(sh((o[3] || {}).pay) || "no cash")}`).join("; ") + "."}${ev.length && ev.length < O.length ? ` <span class="cs ps-e">More evil</span> ${ev.map(o => sqEsc(nm(o))).join(", ")}.` : ""}${gd.length && gd.length < O.length ? ` <span class="cs ps-g">Good</span> ${gd.map(o => sqEsc(nm(o))).join(", ")}.` : ""}</p>`; }).join(""); };
/* a name that isn't in Who's who but turns up in missions and their choices ("halifax"): what it's tied to and how those choices play out */
const qTied = q => { if (q.length < 4 || q.split(" ").length > 2) return null; const re = new RegExp("\\b" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
  const tied = ALL.filter(m => re.test(m.n) || re.test(String(m.o || "")) || (CHOICES[m.n] && re.test(JSON.stringify(CHOICES[m.n].o)))).slice(0, 5); if (!tied.length) return null;
  const cs = tied.map(m => chSum(m.n, q.toLowerCase())).join(""); if (!cs && !tied.some(m => re.test(m.n))) return null; const nm = q.replace(/\b\w/g, c => c.toUpperCase());
  return {title: nm, ch: tied[0].ch, body: `<p><b>${sqEsc(nm)}</b> comes up in ${tied.map(m => `${sqEsc(m.n)} (Ch ${m.ch})`).join(", ")}.</p>` + cs, links: tied.map(m => jl(m.id, "t")).join("")}; };
const qCard = a => a ? `<div class="qans" role="note">${(u => u ? `<button type="button" class="qpic" data-ipg="${a.id}" aria-label="Open ${sqEsc(a.title)}"><img src="${u}" alt=""></button>` : "")(a.id && rlHas(a.id) ? rlPicU(a.id) : "")}<div class="qak">${a.title ? `Did you mean <b>${sqEsc(a.title)}</b>?` : "Quick answer"} ${qChL(a.ch)}</div>${a.body}${a.links ? `<div class="jls">${a.links}</div>` : ""}</div>` : "";
const search = (q, warm, fixed) => {
  q = q.trim().toLowerCase();
  /* 27 Dec 2026 search check (Emma: fewer taps): curly quotes, "Ammu-Nation" (the fan name for gun shops), "nearest/closest X" and "X near me" search for X; the map shows them all */
  q = q.replace(/[\u2018\u2019`]/g, "'").replace(/\bammu ?-?nations?\b|\bammunations?\b|\bammo ?nations?\b/g, "gun shop").replace(/^(where('?s| is| are)? )?(is )?(the |a )?(nearest|closest)\s+/, "").replace(/\s+(near (me|here)|nearby|close by|closest|nearest)$/, "").replace(/^(gun shop) shops?$/, "$1");
  /* intent words (HANDOFF §4 lane 1 item 4): "where do I buy a grill", "where is Pearl House", "how do I get the Shark Knife" search for the thing itself */
  const q0 = q, qi = q.replace(/^((i'?m |im )?stuck (on|at|in)|help (with|on)|what (to do|do i do|happens) (after|in|on)|how (do i|to) (beat|finish|pass|do|start)|walkthrough (for|of)|where (do|can) (i|you) (buy|get|find|go for)|where (to|can i) (buy|get|find)|where('?s| is| are)|how (do i|to|can i) (get|find|unlock|buy|make|earn)|i need( to find)?|find( me)?|buy)\s+((an?|the|some|my)\s+)?/, "").replace(/\?+$/, "").replace(/^(how (do|can|should|would) (i|you|we)|how to|who('?s| is| are)|what('?s| is| are| does)|is there( an?| any)?|are there( any)?|can (i|you)|best way to)\s+((an?|the|some|my)\s+)?/, "").trim(); if (qi.length >= 2 && qi !== q) q = qi;
  /* 15 Dec 2026 (Emma: "increase the search intelligence ... to interpret more and answer better"): "what chapter is X", "when do I get X", "how much is X", "is X missable", "X location" search for X */
  if (/^(what|how) (does|do)\b/.test(q0)) q = q.replace(/\s+(do|work|mean)\??$/, "");
  { const q3 = q.replace(/^keep (?=(the|my|an?) )/, "").replace(/^(what|which) chapter (is|are|does|do i get|can i get|unlocks?|has|opens?)\s+|^when (do|can|does|will) (i|you)( get| unlock| find| buy| meet| start| do)?\s+|^when (is|does)\s+|^how much (is|are|does|do|for)( an?| the)?\s+|^(is|are)\s+(?=.+\s+missable$)|^(where|how) (can|do|should) i (sell|store|keep|use|spend|start|meet)\s+|^(tell me about|info on|information on|details on|show me)\s+/, "").replace(/\s+(cost|costs|price|prices|location|locations|located|missable|worth it|unlocks?|unlocked|opens?|starts?|in gta ?(6|vi)|gta ?(6|vi)|cost to register)$/, "").replace(/^((an?|the|some|my)\s+)/, "").trim(); if (q3.length >= 2 && q3 !== q) q = q3; }
  /* 14 Dec 2026 search pass: any "how do I / who is / what is / can I" question searches for the rest */
  /* 13 Dec 2026 product review: everyday words the guide words differently ("silencer" is "suppressor" in game); only whole searches that found nothing before */
  const qa = QALIAS.find(x => x[0].test(q)); if (qa) q = qa[1].startsWith("$") ? q.replace(qa[0], qa[1]) : qa[1];
  if (q.length < 2) { const keep = $("#q").value; fromHash(); $("#q").value = keep; return; }
  /* 5 Dec 2026 (Emma): search covers every chapter by default, each hit labelled with its chapter; "Up to my chapter" is an optional filter she picks (st.sScope = "cur"). Nothing is hidden silently: the filter says how many it hid. */
  const cap = st.ch || 1, curOnly = st.sScope === "cur", hid = [0], AL = typeof ALIAS !== "undefined" ? ALIAS : {};
  const okS = (c, id) => { const ok = !curOnly || !(c > cap) || st.done[id]; if (!ok) hid[0]++; return ok; };
  const E = (h, ch, id, n) => ({h, ch, id, n});
  const pool = [
    ["Missions", ALL.map(m => E(mCard(m), m.ch, m.id, m.n))],
    ["Side quests", Object.keys(SIDE).flatMap(k => SIDE[k].map((s, i) => E(sideCard(s, +k, i), sqCh("sq" + k + "-" + i), "sq" + k + "-" + i, s[0])))],
    ["Encounters", ENC.map(e => E(encCard(e), e[2], e[0], e[1]))],
    ["Gang operations", GOPS.map(g => E(goCard(g), g[4], "go" + g[0], g[1]))], /* 29 Dec 2026: hideouts were only found through Rob and loot */
    ["Secrets (in Collect)", SECRETS.map(x => E(secCard(x), x[2], x[0], x[1]))],
    ["Collect", COL.map(c => E(cCard(c), c[4], c[0], c[2]))],
    /* cars and guns (Car and Gun stats) with their Full page and Compare buttons: "emerus" or "klose" finds the car or gun itself, not only map spots */
    ["Cars", VDB.map(v => E(vCard(v), 0, v[0], v[1]))],
    ["Guns", WDB.filter(w => w[0] !== "w46" || st.ch >= 2).map(w => E(wCard(w), 0, w[0], w[1]))],
    ...[...KINDS.map(x => x[0]), ""].map(kk => [kk ? (KLAB[kk] === "Hobbies and pastimes" ? "Activities" : KLAB[kk]) : "Activities", ACT.filter(a => (KLAB[a[9]] ? a[9] : "") === kk).map(a => E(actCard(a), a[4], a[0], a[2]))]).filter(g => g[1].length),
    ["People and wiki", WIKI.map(w => E(sqCard(sqEsc(w[1]), `<span class="bd c">${(WKG.find(g => g[0] === w[2]) || [0, "Wiki"])[1]}</span>`, "", `<button class="jl t" data-gview="wk:${w[0]}" data-gi="0">Pictures</button>`), w[3] <= 5 ? w[3] || 0 : 0, w[0], w[1]))],
    ["Money", EARN.map(e => E(`<div class="it mn"><div class="row1"><b>${e[2]}</b><span class="pay">${e[3]}</span></div><div class="bds"><span class="bd c">${e[1]}</span></div><p>${e[4]}</p></div>`, 0, "", e[2]))],
    ["Don't", AV.map(a => E(`<div class="it av"><div class="bds" style="margin:0 0 4px"><span class="bd c">${a.ch ? "Ch " + a.ch : "Any ch"}</span></div><div class="dn">Don't: ${a.d}</div><div class="cost">${a.c}</div><div class="do">${a.i}</div></div>`, a.ch, "", a.d))],
    ["Controls", TIPS.filter(g => tPageOf(g[0]) === "tips").flatMap(g => g[1].filter(tipOk).map(t => Object.assign(E(tipCard(t, 1), 0, "", ""), {t})))], /* 9 Dec 2026: search follows the Controls / How it works split */
    ["How it works", TIPS.filter(g => tPageOf(g[0]) === "how").flatMap(g => g[1].filter(tipOk).map(t => Object.assign(E(tipCard(t), 0, "", ""), {t})))],
    ["Codes", CODES.map((c, i) => E(codeRow(c, i), 0, "", ""))],
    ["Trophies", TROPHIES.map((t, i) => E(trCard(t, i), 0, "", ""))],
    ["Robbery", ROB.map((r, i) => E(robRow(r, i), 0, "", "")).concat(FENCE.map((f, i) => E(fenceRow(f, i), f[2] || 0, "", "")))],
    ["Challenges", CHAL.flatMap(g => g[4].map((c, i) => E(chalCard(g, c, i), 0, "", "")))],
    ["Cheats", CHEATS.map((c, i) => E(cheatRow(c, i), 0, "", ""))],
    /* 12 Dec 2026 search review: the newer pages' rows are searchable too (rob and loot list, known bugs and updates, healing, food and gear) */
    ["Rob and loot", (typeof ROBS !== "undefined" ? ROBS : []).map(r => E(`<div class="it mn"><div class="row1"><b>${r[2]}</b><span class="pay">${r[3]}</span></div><div class="bds"><span class="bd c">${r[1] === "rob" ? "Place to rob" : "Loot to grab"}</span></div><p>${r[4]}</p>${robHow(r)}<div class="acts">${robMapBtn(r[5])}<button class="ab sm" type="button" data-go2="money">Money page</button></div></div>`, r[0], "", r[2]))],
    ["Known bugs", (typeof BUGS !== "undefined" ? BUGS.map(b => E(bugRow(b), b.ch || 0, "", b.n || b.t || "")) : []).concat((typeof GPATCH !== "undefined" ? GPATCH : []).map(u => E(`<div class="it"><div class="nm">${u[0]} <small>(${u[1]})</small></div><p>${u[2]}</p></div>`, 0, "", u[0])))],
    ["Healing, food and gear", (typeof CONS !== "undefined" ? CONS.map(c => E(`<div class="it"><div class="nm">${c.n}</div><p><small>${[c.p, c.w].filter(Boolean).join(" · ")}</small></p><p>${c.e}</p><div class="acts"><button class="ab sm" type="button" data-go2="gear">Healing, food and gear</button></div></div>`, 0, "", c.n)).concat(EQUIP.map(e => E(`<div class="it"><div class="nm">${e.n}</div><p>${e.use}</p><div class="acts"><button class="ab sm" type="button" data-go2="gear">Healing, food and gear</button></div></div>`, e.ch || 0, "", e.n)), CARRY.map(c => E(`<div class="it"><div class="nm">${c[0]}</div><p>${c[1]}</p></div>`, 0, "", c[0]))) : [])]];
  /* 28 Dec 2026 speed check: the warm-up after opening used to parse every card in one go (about 0.4 s on a laptop, well over a second on a phone, and the map froze if you were using it);
     it now fills the search cache a few milliseconds at a time while the phone is idle */
  if (warm) { const L = pool.flatMap(g => g[1]), bx = document.createElement("div"); let i = 0; const idle = window.requestIdleCallback || (f => setTimeout(() => f({timeRemaining: () => 8}), 30));
    const step = d => { const end = performance.now() + Math.min(12, Math.max(4, d && d.timeRemaining ? d.timeRemaining() : 8)); while (i < L.length && performance.now() < end) { const x = L[i++]; if (!SQTX.has(x.h)) { bx.innerHTML = x.h; SQTX.set(x.h, [...bx.children].map(scText)); } } if (i < L.length) idle(step, {timeout: 3000}); };
    idle(step, {timeout: 3000}); return; }
  /* rank: exact name, name starts with, name contains, alias / clue word, every word somewhere, text contains */
  const words = q.split(/\s+/).filter(Boolean), box = document.createElement("div"), wre = new RegExp("(^|[^a-z0-9])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), wordAt = n => wre.test(n);
  const score = (x, txt) => { const n = (x.n || "").replace(/<[^>]*>/g, "").toLowerCase(), al = (AL[x.id] || []).map(a => String(a).toLowerCase());
    if (n && (n === q || n === "the " + q || (/^d\d/.test(x.id || "") && n.split(" ").slice(1).join(" ") === q))) return 0; if (n && n.startsWith(q)) return 1; if (n && wordAt(n)) return 1.5; if (n && n.includes(q) && q.length > 3) return 3.5; /* 13 Dec 2026 review: "hack" inside "Shack" ranks below real hits */
    if (al.some(a => a.includes(q) || (a.length > 3 && (" " + q + " ").includes(" " + a + " ")))) return 3;
    if (txt.includes(q)) return wordAt(txt) ? 4 : q.length > 3 ? 5.5 : -1; /* inside a word: last, and not at all for 2–3 letters ("bat" in "bathrobe") */ if (words.length > 1 && words.every((w, i) => wRe[i].test(txt) || al.some(a => wRe[i].test(a)))) return 5; return -1; }; /* 2 Jan 2027: each word of a longer search must start a word ("gun van" isn't "Caravan") */
  const wRe = words.map(w => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  const out = [], best = [], extra = searchExtra(q).map(x => `<div class="grp">${x[0]}</div>` + x[1]).join("");
  /* 9 Dec 2026 (Emma: search lagged a second or two): each card's search text is parsed once and kept (SQTX, keyed by its HTML, so a ticked or changed card is parsed again);
     only the hits are turned back into cards, and only the first few of a long group: the rest are built when you tap Show all */
  const mk = ([, , x, ci]) => { box.innerHTML = x.h; const el = box.children[ci]; el.classList.add("open"); el.classList.remove("next"); relAdd(el, x.id);
      if (x.ch) { const tag = document.createElement("div"); tag.className = "sch" + (x.ch > cap ? " later" : ""); tag.textContent = "Chapter " + x.ch + (x.ch > cap ? " · later than your save" : ""); el.prepend(tag); }
      return el.outerHTML; };
  const qb = [], qT = typeof askTip === "function" ? askTip(q0) : null; if (qT) qb.push(qT); /* a tip that asks this very question comes first */ QBEST.forEach(([re, L, okC]) => { if ((!okC || okC(cap)) && (re.test(q0) || re.test(q))) L.forEach(([gn, tn]) => { const g = TIPS.find(x => x[0] === gn), tt = g && g[1].find(x => x[0] === tn); if (tt && !qb.some(y => y[1] === tt)) qb.push([gn, tt]); }); });
  const qCq = q0.replace(/\?+$/, "").trim(), qCa = (() => { try { return qCalc(qCq) || (qa ? qCalc(qa[1]) : ""); } catch (er) { return ""; } })(), qAsk = qb.length > 0 || !!qCa; /* a question the guide answers outright: no "Did you mean" guess on top of it */
  const SR = []; /* what matched, for the result rows with pictures (A9) */ const qTop = new Set(); /* names that match about as well as the best one: more than three means it isn't one clear answer */
  let qBest = null;
  pool.forEach(([name, list], gi) => {
    const hits = [];
    list.forEach((x, k) => { let T = SQTX.get(x.h); if (!T) { box.innerHTML = x.h; T = [...box.children].map(scText); if (SQTX.size > 30000) SQTX.clear(); SQTX.set(x.h, T); }
      T.forEach((txt, ci) => { const s = score(x, txt); if (s < 0 || !okS(x.ch, x.id) || (x.t && qb.some(y => y[1] === x.t))) return; /* a Best answer card isn't repeated below */ hits.push([s, k, x, ci]); if (s > 0 && s <= 1.5) qTop.add(x.n); }); });
    if (hits.length) { hits.forEach(h => { if (h[2].id) SR.push([h[0], gi, name, h[2].id, h[2].ch || 0]); }); const phC = new Map(), phH = x => { if (!phC.has(x.id)) phC.set(x.id, hasPh(x.id) ? 0 : 1); return phC.get(x.id); }; hits.sort((a, b) => a[0] - b[0] || phH(a[2]) - phH(b[2]) || a[1] - b[1]) /* same score: the one with a picture first */; if (!qBest || hits[0][0] < qBest[0]) qBest = [hits[0][0], hits[0][2], hits[0][3], name]; const key = "sq" + gi + ":" + q, all = hits.length <= 7 || NOWX.has(key), top = all ? hits : hits.slice(0, 5);
      if (!all) SQLAZY.set(key, () => hits.slice(5).map(mk).join(""));
      out.push([hits[0][0], hits[0][2].id && /^a\d/.test(hits[0][2].id) ? 4.5 : gi /* things to do come before guns and cars of the same name ("golf") */, `<div class="grp">${name} <span class="ct">${hits.length}</span></div>` + top.map(mk).join("") + (all ? "" : `<div class="capm" hidden></div><button class="capb" type="button" data-capk="${key}">Show all ${hits.length}</button>`)]); } /* short answers first (REVIEW-4 #3): a group with more than 7 hits shows its best 5 and a Show all button */
  });
  if (warm) return;
  out.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const placeQ = SQSYN.some(x => x[0].test(q)) || /^(atms?|cash ?machines?|cash points?)$/.test(q) || PSYN.some(x => x[0] === q.replace(/s$/, "")); /* a place word ("atm", "hospital", "gun shop") puts the places first */ if (extra) out.splice(placeQ ? 0 : out.filter(o => o[0] < 2).length, 0, [9, 99, extra]); /* map spots come after groups whose names match the search at a word start */
  const res = out.map(o => o[2]);
  const pgL = pageHits(q), pg = pgL.map(x => sqCard(x[1], `<span class="bd c">Page</span>`, x[2], x[4] ? `<button class="jl t" data-sn="${x[0]}" data-snlk="${x[4]}">Open ${x[1]}</button>` : `<button class="jl t" data-go2="${x[0]}">Open ${x[1]}</button>`)).join("");
  if (pg) res.unshift(`<div class="grp">Pages</div>` + pg);
  /* no question pattern matched: a guide card whose title starts with the search ("casinos", "cover", "brian", "focus") is the best answer */
  if (!qAsk && q.length >= 3) { const wq = new RegExp("^(the )?" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(s|es)?\\b", "i");
    TIPS.forEach(g => { const gHit = wq.test(g[0]); g[1].forEach((t, i) => { if (qb.length < 2 && (wq.test(String(t[0])) || (gHit && i === 0))) qb.push([g[0], t]); }); }); }
  const qbT = !!qb.length && !qAsk; const qr = (() => { try { return qRank(q0.replace(/\?+$/, "").trim()) || (q !== q0 ? qRank(q) : ""); } catch (er) { return ""; } })();
  if ((qr || qCa) && !qb.length) res.unshift(`<div class="grp">Best answer</div>` + qCa + qr);
  if (qb.length) res.unshift(`<div class="grp">Best answer</div>` + qCa + (qbT ? qr : "") + qb.slice(0, 3).map(([gn, tt]) => { box.innerHTML = tipCard(tt, tPageOf(gn) === "tips" ? 1 : undefined); const el = box.firstElementChild; if (el) { el.classList.add("open", "qbest"); el.insertAdjacentHTML("beforeend", `<div class="acts"><button class="ab sm" type="button" data-sub="${tPageOf(gn)}" data-tipg="${gn.replace(/"/g, "&quot;")}">More in ${gn.replace(/</g, "&lt;")}</button></div>`); } return el ? el.outerHTML : ""; }).join("") + (qbT ? "" : qr));
  $("#resH").textContent = res.length ? "Results" : "No matches";
  { let a = null; try { const wordQ = new RegExp("(^|[^a-z0-9])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(s|es)?($|[^a-z0-9])"), nmQ = t => wordQ.test(String(t || "").replace(/<[^>]*>/g, "").toLowerCase()); /* the guess must carry the search as a whole word ("bus" isn't the Bushcraft knife) */
    a = qPerson(q) || (qAsk || qr || (qBest && qBest[0] <= 1) ? null : pgL.length ? null : qTied(q)); if (!a && !qAsk && !qr && qBest && qBest[0] <= (pgL.length || qb.length ? 0 : 1.5) && (qBest[0] === 0 || (qTop.size <= 3 && (q.length > 4 || nmQ(qBest[1].n)))) && !placeQ) { const x = qBest[1]; a = /^m\d/.test(x.id) ? qMission(x.id) : (() => { box.innerHTML = x.h; return qGeneric(x, box.children[qBest[2]], qBest[3]); })(); } if (!a && extra && !pgL.length && !qb.length && !qCa && !qr) { box.innerHTML = extra; const el = box.querySelector(".it"), en = el && (el.querySelector(".row1 b, .nm, b") || {}).textContent; if (el && ((placeQ && /^All /.test(en)) || nmQ(en))) { a = qGeneric({n: "", ch: 0, id: ""}, el, "place"); const mb = el.querySelector("[data-mpin],[data-mplc],[data-mq],[data-lkmap]"); if (a && mb) { const b2 = mb.cloneNode(true); b2.className = "jl t"; b2.textContent = "Show on the map"; a.links = b2.outerHTML; } } } } catch (er) { a = null; } if (a) res.unshift(qCard(a)); }
  if (!warm && res.length && !qb.length && !qr && !qCa && !pgL.length && (!qBest || qBest[0] >= 4) && !res.some(r => r.includes('class="qans') || r.includes("Did you mean"))) res.unshift(`<p class="note sint nohit">${res.join("").replace(/<[^>]*>/g, "").toLowerCase().includes(q) ? `No page is called <b>${sqEsc(q)}</b>, but these mention it:` : `Nothing in the guide is called <b>${sqEsc(q)}</b>, so it may not be in the game. These mention the words:`}</p>`); /* 2 Jan 2027: say so plainly instead of loose matches alone */
  if (q !== q0.trim()) res.unshift(`<p class="note sint">Showing results for <b>${sqEsc(q)}</b>.</p>`);
  const scope = `<div class="seg sscope" role="group" aria-label="Search chapters"><button data-ss="all" class="${curOnly ? "" : "on"}" aria-pressed="${!curOnly}">All chapters</button><button data-ss="cur" class="${curOnly ? "on" : ""}" aria-pressed="${curOnly}">Up to my chapter (${cap})</button></div>`;
  if (hid[0]) res.push(`<p class="empty">${hid[0]} more ${hid[0] === 1 ? "match is" : "matches are"} from later chapters. <button class="lnk" data-ss="all">Show all chapters</button></p>`);
  if (!fixed && !warm && !res.some(x => !x.startsWith('<p class="note sint"')) && /[a-z]{3}(e?s)$/.test(q)) { const sg = q.replace(/(ies)$/, "y").replace(/([^s])e?s$/, "$1"); if (sg !== q && sg.length >= 3) { search(sg, warm, q0 || q); if ($$("#resList .it").length) return; } }
  /* 28 Dec 2026: a whole question that matched nothing is tried again on the words that matter, before any spelling guess */
  if (!fixed && !warm && !res.some(x => !x.startsWith('<p class="note sint"'))) { const kw = q.split(/\s+/).filter(w => w.length > 1 && !SQFILL.has(w)).join(" "); if (kw.length >= 3 && kw !== q) { search(kw, warm, q0 || q); if ($$("#resList .it").length) return; } }
  if (!fixed && !warm && !res.some(x => !x.startsWith('<p class="note sint"'))) { const fx = sqFix(q); if (fx && fx !== q) { search(fx, warm, q0 || q); return; } }
  if (fixed) res.unshift(`<p class="note sint">No matches for <b>${sqEsc(fixed)}</b>. Showing results for <b>${sqEsc(q)}</b>.</p>`);
  const jmp0 = (() => { const gs = []; res.forEach(r => { const m = /^<div class="grp">([^<]+)/.exec(r); if (m && !gs.includes(m[1].trim())) gs.push(m[1].trim()); }); return gs.filter(g => g !== "Best answer").length > 2 ? `<nav class="sjump" aria-label="Jump to">${gs.map((g, i) => [g, i]).filter(x => x[0] !== "Best answer").slice(0, 10).map(([g, i]) => `<button type="button" data-sjump="${i}">${g}</button>`).join("")}</nav>` : ""; })();
  const jmp = ""; void jmp0;
  $("#resList").innerHTML = scope + jmp + (res.join("") || `<p class="empty">Nothing matches. Try a mission, a person, a place, a gun or a car. <button class="lnk" data-mq="${sqEsc(q)}">Search the map for "${sqEsc(q)}"</button></p>`);
  sFold(); sRows(SR); sRecAdd(q);
  setView("res");
  $$("#tabs button").forEach(b => b.classList.remove("on"));
  sync();
};

/* 14 Dec 2026 (Emma: "link to the best options ... easy links rather than scrolling through it all"): a row of group links above the results */
document.addEventListener("click", e => { const b = e.target.closest("[data-sjump]"); if (!b) return; const g = $$("#resList .grp")[+b.dataset.sjump]; if (g) window.scrollTo(0, Math.max(0, g.getBoundingClientRect().top + scrollY - (typeof jOff === "function" ? jOff() : 120) - 6)); });
/* 15 Dec 2026 (Emma: "make each category of search collapsed and people can open it easier because they can see all options in one screen"): each group becomes a fold with its count;
   the Best answer and a search with a single group stay open; st.sOpen keeps nothing, so every search starts tidy */
const sFold = () => { const L = $("#resList"); if (!L) return; const gs = [...L.children].filter(e => e.classList.contains("grp")); if (!gs.length) return; const one = gs.length === 1;
  { const firstG = gs.find(g => !/^Best answer/.test(g.textContent.trim())); if (firstG && L.querySelector(".qans, .qbest")) firstG.insertAdjacentHTML("beforebegin", `<p class="note sall">Not this? Here's everything that came up, by category.</p>`); }
  gs.forEach(g => { const d = document.createElement("details"), sm = document.createElement("summary"); d.className = "sgrp"; sm.className = "grp"; sm.innerHTML = g.innerHTML; let n = g.nextElementSibling; const items = [];
    while (n && !n.classList.contains("grp") && !n.classList.contains("empty")) { items.push(n); n = n.nextElementSibling; }
    if (!sm.querySelector(".ct")) sm.insertAdjacentHTML("beforeend", ` <span class="ct">${items.filter(x => x.matches(".it, .sq, .mn, .ms, .co")).length || items.length}</span>`);
    sm.insertAdjacentHTML("beforeend", '<span class="chv" aria-hidden="true">▾</span>'); d.appendChild(sm); items.forEach(x => d.appendChild(x)); if (one || /^Best answer/.test(g.textContent.trim()) || (g === gs[0] && !L.querySelector(".qans, .qbest"))) d.open = true; /* 28 Dec 2026: with no answer card the best group opens, so results show without a tap */ g.replaceWith(d); }); };
/* V10: recent searches, on this device only (not in the save), shown under the search box when it is empty and focused */
const SRK = "leonida-recentq", sRec = () => { try { return JSON.parse(localStorage.getItem(SRK)) || []; } catch (e) { return []; } }, sRecSet = l => { try { localStorage.setItem(SRK, JSON.stringify(l)); } catch (e) {} };
let sRecT; const sRecAdd = q => { q = (q || "").trim(); if (q.length < 3 || q === "qqzzxwarm") return; clearTimeout(sRecT); sRecT = setTimeout(() => { const lq = q.toLowerCase(); sRecSet([q, ...sRec().filter(x => x.toLowerCase() !== lq && !lq.startsWith(x.toLowerCase()))].slice(0, 6)); }, 1500); };
{ const box = document.createElement("div"), qi = $("#q"); box.id = "qRec"; box.hidden = true; document.body.appendChild(box);
  const show = () => { const l = sRec(); if (qi.value.trim() || !l.length) { box.hidden = true; return; } const r = qi.getBoundingClientRect(); box.style.top = (r.bottom + 6) + "px"; box.style.left = Math.max(8, Math.min(r.left, innerWidth - 268)) + "px"; box.style.width = Math.min(innerWidth - 16, Math.max(r.width, 260)) + "px";
    box.innerHTML = `<small>Recent searches</small>${l.map(x => `<button type="button" data-qrec="${sqEsc(x)}">${sqEsc(x)}</button>`).join("")}<button type="button" class="qrx" data-qrec="">Clear</button>`; box.hidden = false; };
  qi.addEventListener("focus", () => setTimeout(show, 60)); qi.addEventListener("input", show); qi.addEventListener("blur", () => setTimeout(() => { box.hidden = true; }, 200));
  box.addEventListener("pointerdown", e => e.preventDefault()); box.addEventListener("click", e => { const b = e.target.closest("[data-qrec]"); if (!b) return; const v = b.dataset.qrec; box.hidden = true; if (!v) return sRecSet([]); qi.value = v; qi.dispatchEvent(new Event("input", {bubbles:true})); qi.blur(); }); }
const LOOK = [
 ["theme","Theme",[["dark","Night"],["light","Day"],["auto","Match phone"]]],
 ["acc","Accent colour",[["coral","Coral","#d8333d"],["teal","Lagoon","#08807f"],["gold","Sunset gold","#a35f00"],["violet","Violet","#6d3fd1"]]],
 ["size","Text size",[["std","Standard"],["large","Large"]]],
 ["dense","Spacing",[["comfy","Comfortable"],["compact","Compact"]]],
 ["pics","Chapter pictures",[["on","Show"],["off","Hide"]]],
 ["style","Style",[["vice","Vice City"],["clean","Database"],["classic","Classic"]]] /* Vice City is the default (Emma, 13 Dec 2026); a saved pick is kept */
];
const applyLook = () => {
  const L = st.look || {}, R = document.documentElement;
  if (L.theme === "auto") R.removeAttribute("data-theme"); else R.dataset.theme = L.theme === "light" ? "light" : "dark"; /* Night is the default (Emma, 3 Dec 2026) */
  ["acc","size","dense","pics"].forEach(k => { if (L[k]) R.dataset[k] = L[k]; else R.removeAttribute("data-" + k); }); const sty = L.style || "vice"; if (sty === "clean") R.removeAttribute("data-style"); else R.dataset.style = sty;
  const box = $("#lookBox"); if (box) box.innerHTML = LOOK.map(o => `<div class="lk"><b>${o[1]}</b><div class="seg">${o[2].map(v => `<button data-lk="${o[0]}" data-lv="${v[0]}" class="${(L[o[0]] || o[2][0][0]) === v[0] ? "on" : ""}">${v[2] ? `<i style="background:${v[2]}"></i>` : ""}${v[1]}</button>`).join("")}</div></div>`).join("");
};
const jumpTo = id => {
  if ($("#pinSheet")) $("#pinSheet").hidden = true;
  let view, ch;
  if (/^m\d-\d+$/.test(id) || id.startsWith("sq")) { view = "missions"; const m = ALL.find(x => x.id === id); ch = m ? m.ch : typeof sqCh === "function" && sqCh(id) ? sqCh(id) : Math.max(2, +id.slice(2).split("-")[0]); if (st.done[id]) st.hideDone = false; }
  else if (/^e\d+$/.test(id)) { view = "secrets"; const s = SECRETS.find(x => x[0] === id); ch = s ? Math.max(s[2], st.ch) : st.ch; }
  else if (/^r\d+$/.test(id)) { view = "secrets"; const e = ENC.find(x => x[0] === id); ch = e ? Math.max(e[2], st.ch) : st.ch; }
  else if (/^a\d+$/.test(id)) { view = "play"; const a = ACT.find(x => x[0] === id); ch = a ? Math.max(a[4], st.ch) : st.ch; }
  else if (/^t\d+$/.test(id)) { view = "trophies"; ch = "all"; }
  else if (/^[wd]\d+$/.test(id)) { view = "collect"; ch = st.ch; cat = id[0] === "w" ? "wdb" : "vdb"; dbSort = "class"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === cat)); }
  else if (/^go\d+$/.test(id)) { view = "crime"; const g = GOPS.find(x => "go" + x[0] === id); ch = g ? Math.max(g[4], st.ch) : st.ch; } /* 29 Dec 2026: a gang operation opened Collect */
  else { view = "collect"; const c = COLN[id]; ch = c ? (c[5] || Math.max(c[4], st.ch)) : st.ch; cat = "all"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "all")); }
  st.fch = ch; openSet.add(id); save(); renderFiltered(); go(view, true);
  setTimeout(() => { nlinkOpen($(".view.on")); const els = [...document.querySelectorAll(`.view.on .it[data-mid="${id}"]`)], el = els.find(x => x.offsetParent) || els[0]; if (el) { for (let dg = el.closest("details"); dg; dg = dg.parentElement && dg.parentElement.closest("details")) dg.open = true; /* 27 Dec 2026: type folds inside groups too */ const fg = el.closest(".fdh"); if (fg) { /* 13 Dec 2026: the card sits in a folded group (Secrets, Challenges, Cheats): open that group first */ let g = fg.previousElementSibling; while (g && !(g.classList.contains("gh") && g.dataset.fd)) g = g.previousElementSibling; if (g) { fdOpen[g.dataset.fd] = true; fdApply(g.dataset.fd.split(":")[0]); } } const wkd = el.querySelector("details.wkm"); if (wkd) wkd.open = true; el.scrollIntoView({block:"center"}); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); } }, 60);
};

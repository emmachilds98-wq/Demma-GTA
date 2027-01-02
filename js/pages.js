/* js/pages.js: item pages, Compare, gun builder, car builder.
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* ===== Item page (REVIEW-3 F1, from how other guide sites lay out one thing per page): picture, a facts box, stat bars with the rank in its class,
   the card's own guidance, then the rest of its class. Opens from "Full page" on a car or gun card and from #i=<id> links. Ticks are the same st.done as the card. ===== */
const ipBtn = id => `<button class="ab ipgo" type="button" data-ipg="${id}">Full page ›</button>`;
const ipRow = (k, v) => v || v === 0 ? `<div class="ipr"><span>${k}</span><b>${v}</b></div>` : "";
/* 18 Dec 2026 (Emma: "improve the car builder and comparisons as well as for guns. Increase detail as much as you can"): stock performance (VSPX) and gun ballistics (WSPX) from MetaForge's database, one source; see data/weapons.js */
const KMH = k => k ? `${Math.round(k / 1.609)} mph (${Math.round(k)} km/h)` : "";
const DRV = {R:"Rear-wheel drive", F:"Front-wheel drive", A:"All-wheel drive"};
const vPerf = id => (typeof VSPX !== "undefined" && VSPX[id]) || null;
const wBal = id => (typeof WSPX !== "undefined" && WSPX[id]) || null;
const vPerfRows = id => { const p = vPerf(id); if (!p) return ""; return ipRow("Top speed", KMH(p[0])) + ipRow("0–60 mph", p[1] ? p[1] + " s" : "") + ipRow("Quarter mile", p[2] ? p[2] + " s" : "") + ipRow("Braking 60–0", p[3] ? p[3] + " m" : "") + ipRow("Cornering speed", KMH(p[4])) + ipRow("Drive", [DRV[p[7]], p[8] ? p[8] + " gears" : "", p[9] ? "electric" : ""].filter(Boolean).join(", ")) + ipRow("Weight", p[5] ? p[5].toLocaleString("en-GB") + " kg" : "") + ipRow("Fuel tank", p[6] ? p[6] + " litres" : ""); };
const usd = n => "$" + n.toLocaleString("en-GB");
const vModLine = id => { const m = typeof VMODN !== "undefined" && VMODN[id]; return m ? `${m[0]} options in its mod-shop menu, ${m[1] === m[2] ? usd(m[1]) : usd(m[1]) + " to " + usd(m[2])} each (Wikily, one source)` : ""; };
const vNm = id => { const r = VDB.find(x => x[0] === id); return r ? r[1] : id; };
const vTs = id => { const p = vPerf(id); return p && p[0] ? ` <small>${Math.round(p[0] / 1.609)} mph</small>` : ""; };
const vSoBox = id => { if (typeof VSOB === "undefined") return ""; const b = VSOB[id], kids = Object.keys(VSOB).filter(k => VSOB[k] === id);
  if (b) return `<p class="note">Standout version of the <button class="lnk" data-ipg="${b}">${vNm(b)}</button>${vTs(b)}. Standouts are one-off builds of that model, so their numbers can differ: tap Compare to see how.</p>`;
  return kids.length ? `<h3>Standout versions <small class="ct">${kids.length}</small></h3><div class="ipcl">${kids.map(k => `<button type="button" data-ipg="${k}"><span>${st.done[k] ? '<span class="got" aria-label="Got it">✓</span> ' : ""}${vNm(k)}</span><em>${vPerf(k) && vPerf(k)[0] ? Math.round(vPerf(k)[0] / 1.609) + " mph" : ""}</em></button>`).join("")}</div>` : ""; };
const modStyles = () => typeof MODRIM === "undefined" ? "" : [["Respray finishes", MODFIN], ["Rim styles", MODRIM], ["Tyre styles", MODTYRE]].map(([t, l]) => `<h4 class="mmh">${t} <span class="unc tm" title="Wikily, one source">One report</span></h4>` + l.map(r => `<p class="mmr"><b>${r[0]}</b>: ${r[3]} options <span class="mmp">${r[1] ? (r[1] === r[2] ? usd(r[1]) : usd(r[1]) + " to " + usd(r[2])) : "price not listed"}</span></p>`).join("")).join("");
const vanMod = (open) => typeof VANMOD === "undefined" ? "" : `<details class="find" id="vanmod"${open ? " open" : ""}><summary>Modding vans</summary>${VANMOD.tips.map(t => `<p><b>${t[0]}:</b> ${t[1]}</p>`).join("")}<h4 class="mmh">Builds that work</h4>${VANMOD.builds.map(b => `<p class="mmr"><b>${b[1]}: <button class="lnk" data-ipg="${b[0]}">${vNm(b[0])}</button></b>. ${b[2]} ${b[3]}</p>`).join("")}<p class="note">Builds and handling: ${VANMOD.src}, one source. Menu sizes: Wikily. Storage: our vehicle list.</p></details>`;
const wBalRows = id => { const b = wBal(id); if (!b) return ""; return ipRow("Damage per shot", b[0] || "") + ipRow("Headshots", b[1] ? "× " + b[1] : "") + ipRow("Through light armour", b[2] ? b[2] + "% of the damage" : "") + ipRow("Penetration", b[3] ? "level " + b[3] : "") + ipRow("Bullet speed", b[4] ? b[4] + " m/s" : "") + ipRow("Longest range", b[5] ? b[5] + " m" : "") + ipRow("Damage drop-off", b[6] || "") + ipRow("Blast radius", b[7] ? b[7] + " m" : ""); };
const wBalLine = id => { const b = wBal(id); return b ? `<small class="wvbal">${[b[0] ? b[0] + " damage a shot" : "", b[1] ? "×" + b[1] + " headshots" : "", b[5] ? b[5] + " m range" : "", b[7] ? b[7] + " m blast" : ""].filter(Boolean).join(" · ")}</small>` : ""; };
const WMSLOT = {optic:"Sights and optics", muzzle:"Muzzle", mag:"Magazines", barrel:"Barrels", hguard:"Handguard", fgrip:"Foregrip", light:"Light", grip:"Grip", stock:"Stock", trig:"Trigger", other:"Other parts"};
const wMenuBox = id => { const m = typeof WMENU !== "undefined" && WMENU[id], c = typeof WCOSM !== "undefined" && WCOSM[id]; if (!m && !c) return ""; const g = {}; (m || []).forEach(r => (g[r[0]] = g[r[0]] || []).push(r));
  const pr = r => r[2] > 0 ? " $" + r[2].toLocaleString("en-GB") : r[2] === 0 && /^Standard/.test(r[1]) ? " (fitted)" : "";
  return `<div class="cal t"><b>In its Modify menu</b>${Object.keys(g).map(k => `<p><b>${WMSLOT[k] || k}:</b> ${g[k].map(r => r[1] + pr(r)).join(", ")}</p>`).join("")}${c ? `<p><b>Finishes:</b> ${c.length} (${c.slice(0, 6).map(r => r[1] + (r[2] > 0 ? " $" + r[2] : "")).join(", ")}${c.length > 6 ? "…" : ""})</p>` : ""}<p class="note">Parts MetaForge lists for this gun (one source; most lists are not complete yet). Their effects aren't published.</p></div>`; };
const ipBar = (lab, L, i, x) => { if (!x[i]) return ""; const l = L.filter(y => y[i]); return bar(lab, x[i], l.length > 1 ? rankIn(l, i, x[i]) + " of " + l.length : 0); };
let ipCur = "";
/* Full page for a find (COL row) or a shop (REVIEW-4 #5, 8 Dec 2026): the same facts as the card, one page, with the Good to know box and the rest of its group to hop through. Looks already open a full sheet. */
const ipFind = c => { const id = c[0], rest = COL.filter(r => r[1] === c[1] && r[4] === c[4]).slice(0, 40), got = rest.filter(r => st.done[r[0]]).length, d = dlOf(c), e = easyOf(c);
  return `<div class="win"><div class="iptop"><button class="ipback" type="button" data-ipx>‹ Back</button><label class="iptk"><input type="checkbox" data-id="${id}"${st.done[id] ? " checked" : ""}> Found it</label></div>
  <h2 id="ipH">${c[2]}</h2><p class="ipsub">${CATN[c[1]] || "Find"} · opens in Chapter ${c[4]}${c[7] ? " · Ultimate Edition" : ""}</p>
  ${saBox(id, "")}
  <div class="ipf">${ipRow("Missable", d ? "Gone after " + (ENDS[d] ? ENDS[d].m : "Chapter " + d) : e ? "Easiest in Chapter " + e : "No")}${ipRow("Area", typeof COL_REG !== "undefined" && COL_REG[id] ? REGN[COL_REG[id]] : "")}</div>
  ${easyT(c[3])}${gtk(c)}${colLinks(id)}${colSet(id)}${acts(id, c[2], 1)}
  ${rest.length > 1 ? `<h3>More in Chapter ${c[4]} · ${CATN[c[1]] || ""} <small class="ct">${got} of ${rest.length} ticked</small></h3><div class="ipcl">${rest.map(r => `<button type="button" data-ipg="${r[0]}"${r[0] === id ? ' aria-current="true"' : ""}><span>${st.done[r[0]] ? '<span class="got" aria-label="Got it">✓</span> ' : ""}${r[2]}</span></button>`).join("")}</div>` : ""}</div>`; };
const saShop = x => `${x.kind}${REGN[x.r] ? " in " + REGN[x.r] : ""}. ${x.x ? saCut(x.x, 140).replace(/\.$/, "") + "." : "Nothing special listed for it yet."}`;
const ipShop = x => `<div class="win"><div class="iptop"><button class="ipback" type="button" data-ipx>‹ Back</button></div>
  <h2 id="ipH">${nEsc(x.n)}</h2><p class="ipsub">${nEsc(x.kind)} · never hidden, open from the start of its area</p>
  <div class="iplead sa"><b>Short answer</b><p>${nEsc(saShop(x))}</p></div>
  <div class="ipf">${ipRow("Where", nEsc(x.where))}${ipRow("Area", REGN[x.r] || "")}${ipRow("Sells", nEsc(x.x || ""))}</div>
  ${goodBox(x.id, x.n)}<div class="ipbs"><button class="ab pri" type="button" data-mpin="${x.id}">Show on map</button></div>${galBox(x.id)}${noteBox(x.id)}</div>`;
/* 29 Dec 2026 (upgrade plan 4): a full page for every mission, side quest, secret and encounter, in one order: facts, before you start, where, steps, choices, tips, pictures, then what's next.
   It is built from the same helpers as the cards (walkHtml, choiceBox, missionLinks...), so new data shows here by itself. Chapters past hers keep their label and no start pin (msBtn's rule). */
const ipFig = (g, rough, attr, lab) => `<span class="gfigs"><button type="button" class="gfig" ${attr} aria-label="Open this spot on the map">${mCrop(g[0], g[1], rough, rough ? 4 : 5)}${lab ? `<b class="mclab">${nEsc(lab)}</b>` : ""}<small>${rough ? "Rough area" : "Exact spot"} · tap for the map</small></button></span>`;
const ipSpot = id => { const i = mapAll("all").find(x => x.id === id); if (!i) return ""; const p = placeOf(i); return p && p.g && p.how !== "rand" ? ipFig(p.g, p.how === "spot" ? 0 : 150, `data-mpin="${id}"`, "") : ""; };
/* V2 (29 Dec 2026, Emma picked "Short answer box first"): the whole answer in one paragraph (SHORT, data/tldr.js), else the one-line TLDR, at the top of the item page and the pin sheet */
/* V16 (29 Dec 2026, Emma picked "Clue first switch", Leonida Leads): with Settings → Clue first on, a secret or encounter she hasn't done opens with only its area and how it starts; "I'm stuck" shows the rest */
const clueOn = id => st.clue === 1 && !st.done[id] && /^[er]\d/.test(id);
const clueHint = id => { const X = (id[0] === "e" ? (typeof SECX !== "undefined" && SECX[id]) : (typeof ENCX !== "undefined" && ENCX[id])) || {}; return typeof X.start === "string" ? X.start.replace(/<[^>]+>/g, "") : ""; };
document.addEventListener("click", e => { const b = e.target.closest("[data-unclue]"); if (!b) return; const w = b.closest(".win"); if (w) w.classList.remove("clue"); b.closest(".cluebx").remove(); });
/* V14 (29 Dec 2026, Emma's own idea "On your way"): up to three secrets, encounters, finds or activities open at her chapter and not done, within about 600 m of where a mission starts */
const onWay = g => { if (!g || typeof mapAll !== "function") return ""; const c = st.ch || 1, L = mapAll(c).filter(i => ["sec", "enc", "col", "act"].includes(i.t) && !st.done[i.id] && i.ch <= c).map(i => { const p = placeOf(i); return p && p.g && p.how !== "rand" ? [i, Math.hypot(p.g[0] - g[0], p.g[1] - g[1])] : null; }).filter(x => x && x[1] < 600).sort((a, b) => a[1] - b[1]).slice(0, 3);
  return L.length ? `<div class="onway"><b>On your way</b>${L.map(([i, d]) => `<button type="button" class="lnk" data-mpin="${i.id}">${i.n}</button> <small>${typeLab(i)} · ${fmtD(d)}</small>`).join("<br>")}</div>` : ""; };
/* "What should I do next?" (A16, 2 Jan 2027, Emma: yes). Up to five picks from her ticks and chapter, each with its reason, one of each kind first:
   1 gone when the chapter ends (missIn), 2 the next story mission, 3 a walkthrough she started (st.wkAt), 4 something open near that mission, 5 a wanted item or a collection nearly finished (huCnt).
   Spare rows are filled with more near the mission, then finds open now. Nothing from a later chapter. "Not now" hides a pick until tomorrow (st.nxh = {id: day}). Home (js/vi.js) and search (js/menu.js) both read this. */
/* Started (2 Jan 2027, roadmap 2b): a mission, quest or find not ticked done where she has opened a quick-walkthrough step (st.wkAt) or ticked part of its steps (st.stk). Worked out, never saved; stepping back to the start and unticking removes it */
const startedIds = () => [...new Set([...Object.keys(st.wkAt || {}), ...Object.keys(st.stk || {}).map(k => k.split(":")[0])])].filter(id => !(st.done || {})[id]);
const isStarted = id => !(st.done || {})[id] && (!!(st.wkAt || {})[id] || Object.keys(st.stk || {}).some(k => k.startsWith(id + ":")));
const startedB = id => isStarted(id) ? '<span class="bd y">Started</span>' : "";
/* Clear one collection (2 Jan 2027, roadmap 2d): key "hu:<layer>" = a hunt set's spots, "li:<list>[:<kind>]" = a World list. Two taps, a safety copy first, then Undo for 12 seconds. Only the ticks of that one set change */
const CLR_N = {secrets:1, encounters:1, activities:1, finds:1};
const clrIds = key => { const [t, k, kd] = key.split(":"); return t === "hu" ? [] : (k === "secrets" ? SECRETS : k === "encounters" ? ENC : k === "activities" ? ACT : COL).filter(x => !kd || kd === "all" || x[1] === kd).map(x => x[0]).filter(id => st.done[id]); };
const clrN = key => key.startsWith("hu:") ? huCnt(key.slice(3))[0] : clrIds(key).length;
const clrBox = (key, name) => { const n = clrN(key); return n ? `<details class="clrb"><summary>Clear this list's ticks</summary><p class="note">Takes off ${n} tick${n === 1 ? "" : "s"} in ${name} and nothing else. A safety copy is kept first, and you can undo it straight after.</p><button type="button" class="ab" data-clr="${key}" data-clrn="${nEsc(name)}">Clear ${n} tick${n === 1 ? "" : "s"}</button></details>` : ""; };
let clrLast = null;
const clrShow = () => { huC = {}; save(); renderCollect(); sync(); if (LM) renderMap(); if (/^#vi\//.test(location.hash)) VI.paint(1); };
const clrDo = (key, name) => { snap("before clearing " + name); const ids = clrIds(key), ks = key.startsWith("hu:") ? [key.slice(3)] : ids.flatMap(id => V6R()[id] || []), n = clrN(key), rows = Object.keys(V6R()).filter(c => st.done[c] && V6R()[c].some(k => ks.includes(k)));
  clrLast = {ids:[...new Set([...ids, ...rows])], lyf:Object.fromEntries(ks.map(k => [k, ((st.lyf || {})[k] || []).slice()]))}; st.lyf = st.lyf || {}; ids.forEach(id => { delete st.done[id]; }); ks.forEach(k => { st.lyf[k] = []; }); rows.forEach(c => { delete st.done[c]; }); clrShow();
  const u = $("#undo"); $("#toast").hidden = true; $("#undoT").textContent = `Cleared ${n} tick${n === 1 ? "" : "s"}`; u.dataset.id = "clr"; u.hidden = false; clearTimeout(undoBar.t); undoBar.t = setTimeout(() => { u.hidden = true; }, 12000); };
const clrUndo = () => { const c = clrLast; if (!c) return; clrLast = null; c.ids.forEach(id => { st.done[id] = 1; }); Object.entries(c.lyf).forEach(([k, a]) => { const now = (st.lyf || {})[k] || []; st.lyf[k] = [...a, ...now.filter(g => !a.some(b => b[0] === g[0] && b[1] === g[1]))]; }); clrShow(); toast("Your ticks are back"); };
document.addEventListener("click", e => { const b = e.target.closest("[data-clr]"); if (!b) return; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to clear them"; return; } clrDo(b.dataset.clr, b.dataset.clrn); });
const nxDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const nextPicks = (n = 5) => { const c = st.ch || 1, day = nxDay(), out = [], used = new Set(), D = st.done || {}, tx = t => String(t || "").replace(/<[^>]*>/g, "").trim();
  const nm = id => { try { const x = nameOf(id); return x && x !== id ? tx(x) : ""; } catch (e) { return ""; } }, open = mapAll(c).filter(i => !D[i.id] && !(i.dl && i.dl < c)), on = new Map(open.map(i => [i.id, i]));
  const add = (id, why, o = {}) => { if (!id || used.has(id) || out.length >= n || D[id] || (st.nxh || {})[id] === day) return false; const t = o.n || nm(id); if (!t) return false; const ch = o.ch || chOfId(id) || 1; if (ch > c && !o.story) return false; used.add(id); out.push({id, n:t, why, hot:!!o.hot, hunt:o.hunt || "", map:o.hunt ? "" : on.has(id) ? "pin" : o.story && msSpot(o.story) ? "story" : ""}); return true; };
  const m = nextMain(), story = () => m && add(m.id, "Next in the story", {story:m, n:tx(m.n)}); if (m && !ALL.some(x => x.t === "m" && D[x.id])) story(); /* a new game starts with the story */
  const miss = missIn(c).filter(x => x.id && !D[x.id]).sort((a, b) => (a.w ? 1 : 0) - (b.w ? 1 : 0) || (on.has(b.id) ? 1 : 0) - (on.has(a.id) ? 1 : 0)); for (const x of miss) if (add(x.id, x.w ? MISW[x.w] : `Gone after Chapter ${c}`, {hot:1, n:nm(x.id) || tx(x.n)})) break;
  story();
  startedIds().reverse().some(id => add(id, "You started this and haven't finished"));
  const sp = m && msSpot(m), near = sp && sp.g ? open.filter(i => ["sec", "enc", "col", "act"].includes(i.t)).map(i => { const p = placeOf(i); return p && p.g && p.how !== "rand" && p.how !== "region" ? [i, Math.hypot(p.g[0] - sp.g[0], p.g[1] - sp.g[1])] : null; }).filter(x => x && x[1] < 2500).sort((a, b) => a[1] - b[1]) : [], nearAdd = k => { let j = 0; for (const [i, d] of near) { if (j >= k) break; if (add(i.id, `${fmtD(d)} from your next mission`)) j++; } };
  nearAdd(1);
  const W = Object.keys(st.want || {}).filter(id => st.want[id]).sort((a, b) => st.want[b] - st.want[a]); if (!W.some(id => add(id, "On your wanted list")) && typeof huLys === "function") huLys().filter(k => (LAYERS[k].ch || 1) <= c).map(k => [k, ...huCnt(k)]).filter(x => x[1] && x[2] > x[1] && (x[2] - x[1] <= 5 || x[1] / x[2] >= 0.75)).sort((a, b) => (a[2] - a[1]) - (b[2] - b[1])).some(([k, f, t]) => add("hu:" + k, `${t - f} left of ${t}`, {n:tx(LAYERS[k].name), ch:1, hunt:k}));
  nearAdd(2); open.filter(i => i.t === "col" || i.t === "sec").sort((a, b) => ((b.dl === c) - (a.dl === c)) || b.ch - a.ch).some(i => { add(i.id, i.dl === c ? `Gone after Chapter ${c}` : "Open in your chapter", {hot:i.dl === c}); return out.length >= n; });
  return out; };
const nxLater = id => { const day = nxDay(), o = {}; Object.entries(st.nxh || {}).forEach(([k, v]) => { if (v === day) o[k] = v; }); o[id] = day; st.nxh = o; save(); };
const saTx = id => (typeof SHORT !== "undefined" && SHORT[id]) || "";
const saBox = (id, lead) => { const t = saTx(id); return t ? `<div class="iplead sa"><b>Short answer</b><p>${t}</p></div>` : lead ? `<p class="iplead">${lead}</p>` : ""; };
const ipPage = (id, o) => { const S = o.secs.filter(x => x[2]), ls = o.list || [], got = ls.filter(x => st.done[x[0]]).length, ix = ls.findIndex(x => x[0] === id), nav = (x, l) => x ? `<button type="button" class="ab" data-ipg="${x[0]}">${l === "p" ? "‹ " : ""}${x[1]}${l === "n" ? " ›" : ""}</button>` : "";
  const cl = clueOn(id), qk = /^(m\d|sq)/.test(id) && S.some(x => x[0] === "st" && /data-qi="2"/.test(x[2])), area = (o.sub.split(" · ").slice(-1)[0] || "").replace(/^(opens|from) in Chapter.*/, ""), hint = cl ? clueHint(id) : "";
  return `<div class="win ips${cl ? " clue" : ""}${qk && st.wq === 1 ? " qk" : ""}"><div class="iptop"><button class="ipback" type="button" data-ipx>‹ Back</button><label class="iptk"><input type="checkbox" data-id="${id}"${st.done[id] ? " checked" : ""}> Done</label></div>
  <h2 id="ipH">${o.name}</h2><p class="ipsub">${o.sub}</p><div class="bds">${startedB(id)}${o.bds}</div>${cl ? `<div class="cluebx"><b>Clue first</b>${area && !/Chapter/.test(area) ? `<p><b>Area:</b> ${area}</p>` : ""}${hint ? `<p><b>Hint:</b> ${hint}</p>` : ""}<button type="button" class="ab" data-unclue>I'm stuck: show the answer</button></div>` : ""}${saBox(id, o.lead)}${qk ? `<div class="qfs" role="group" aria-label="How much to show"><button type="button" data-wq="1" aria-pressed="${st.wq === 1}">Quick, step by step</button><button type="button" data-wq="0" aria-pressed="${st.wq !== 1}">Full guide</button></div>` : ""}
  ${S.length > 2 ? `<nav class="ipj" aria-label="On this page">${S.map(x => `<button type="button" data-ipj="${x[0]}">${x[1]}</button>`).join("")}</nav>` : ""}
  ${o.facts ? `<div class="ipf">${o.facts}</div>` : ""}${S.map(x => `${qk && x[0] === "st" ? `<div class="qkb" data-qk="${id}"></div>` : ""}<section id="ips-${x[0]}"><h3>${x[3] || x[1]}</h3>${x[2]}</section>`).join("")}
  ${acts(id, o.name.replace(/<[^>]+>/g, ""), o.photo, o.gl || [], o.map)}${ix >= 0 && ls.length > 1 ? `<div class="ipnv">${nav(ls[ix - 1], "p")}${nav(ls[ix + 1], "n")}</div><details class="ipmore"><summary>${o.more} <small class="ct">${got} of ${ls.length} ticked</small></summary><div class="ipcl">${ls.map(x => `<button type="button" data-ipg="${x[0]}"${x[0] === id ? ' aria-current="true"' : ""}><span>${st.done[x[0]] ? '<span class="got" aria-label="Done">✓</span> ' : ""}${x[1]}</span>${chB(x[2])}</button>`).join("")}</div></details>` : ""}</div>`; };
/* Quick and Full (upgrade plan A10, 2 Jan 2027). Quick shows a walkthrough one step at a time with Previous and Next, and remembers the step (st.wkAt) and the choice (st.wq).
   Its cards are copied from the full walkthrough on the same page, so there is one source for the steps. First card: how to start; last card: how it ends. */
const qkCards = el => { const w = el.querySelector("#ips-st .walk"); if (!w) return []; const kids = [...w.children], wp = kids.filter(k => k.matches(".wpt")), a = kids.indexOf(wp[0]), z = kids.indexOf(wp[wp.length - 1]), html = L => L.map(k => k.outerHTML).join(""), C = [], pre = kids.slice(0, a);
  if (pre.length) C.push({t:"Before the first step", h:html(pre)});
  wp.forEach((p, n) => { const s = p.querySelector(".ptn"), h = p.querySelector("h4"), t = (s ? [...s.childNodes].filter(x => x.nodeType === 3).map(x => x.nodeValue).join(" ").trim() || (s.querySelector(".ptno") || {}).textContent : h ? [...h.childNodes].filter(x => x.nodeType === 3).map(x => x.nodeValue).join(" ").trim() : "") || ""; const L = [...p.querySelectorAll("li[data-qi]")]; L.forEach((li, i) => C.push({t, q:+li.dataset.qi, h:li.innerHTML + (i === L.length - 1 ? [...p.children].slice([...p.children].indexOf(li.parentElement) + 1).map(x => x.outerHTML).join("") : "")})); });
  const end = kids.slice(z + 1).filter(k => !k.matches(".wsrc")); C.push({t:"That's every step", h:html(end), end:1}); return C; };
const qkDraw = mv => { const el = $("#itemPg"), B = el.querySelector(".qkb"); if (!B || !el.querySelector(".win.qk")) return; const id = B.dataset.qk, C = qkCards(el), n = C.filter(c => c.q).length; if (!C.length) return; st.wkAt = st.wkAt || {}; let i = Math.min(Math.max((st.wkAt[id] || 0) + (mv || 0), 0), C.length - 1); if (mv) { if (i) st.wkAt[id] = i; else delete st.wkAt[id]; save(); } const c = C[i];
  B.innerHTML = `<div class="qkh"><b>${c.q ? `Step ${c.q} of ${n}` : c.end ? "Finished" : "Start"}</b><small>${nEsc(c.t)}</small><i style="--p:${Math.round(i / (C.length - 1) * 100)}%"></i></div><div class="qkc walk" aria-live="polite">${c.h || "<p>Nothing else to do here.</p>"}</div><div class="qkn"><button type="button" class="ab" data-qkm="-1"${i ? "" : " disabled"}>‹ Previous</button>${c.end ? `<button type="button" class="ab pri" data-qkdone>${st.done[id] ? "✓ Done" : "Mark as done"}</button>` : `<button type="button" class="ab pri" data-qkm="1">${i || c.q ? "Next step ›" : "First step ›"}</button>`}</div>`; };
document.addEventListener("click", e => { const s = e.target.closest("[data-wq]"), m = e.target.closest("[data-qkm]"), d = e.target.closest("[data-qkdone]"), el = $("#itemPg");
  if (s) { st.wq = +s.dataset.wq; save(); el.querySelector(".win").classList.toggle("qk", st.wq === 1); el.querySelectorAll("[data-wq]").forEach(b => b.setAttribute("aria-pressed", String(b === s))); qkDraw(); return; }
  if (m) { qkDraw(+m.dataset.qkm); const B = el.querySelector(".qkb"), y = B.getBoundingClientRect().top, top = (el.querySelector(".iptop") || {offsetHeight:0}).offsetHeight; if (y < top || y > innerHeight * 0.6) el.scrollTop += y - top - 10; return; }
  if (d) { const c = el.querySelector(".iptk input"); if (c && !c.checked) c.click(); if (st.wkAt) { delete st.wkAt[el.dataset.self]; save(); } d.textContent = "✓ Done"; return; }
  if (e.target.closest(".qkc [data-stk], .qkc input")) setTimeout(() => qkDraw(), 80); });
const ipMiss = id => MISSM[id] && !COLN[id] ? `<div class="cal r"><b>${MISSM[id][4] ? MISW[MISSM[id][4]] : MISW[""] + MISSM[id][1]}</b><p>${MISSM[id][2]}</p></div>` : "";
/* activity pages (29 Dec 2026): what each one counts towards. Challenge names must match CHAL; the last part finds its line in HUNDRED. regress checks every name resolves */
const ACTQ = {a1:[["Gym Member","Balanced Workout","Strength Regime"]], a2:[["Foot Travel","Pro Cyclist","Pro Swimmer","Cardio Regime","Waning Sands Run","Tequesta Swim","Southwind Cycle"]], a4:[["Basketball Rookie","Basketball Streak","Basketball Tour","Basketball Pro"],"hoops"],
  a5:[["Marksman","Pro Marksman"],"shooting range golds"], a6:[["Marksman","Pro Marksman"],"shooting range golds"], a8:[["Pool Streak","Triple Bank","8-Ball Break"],"pool players"], a9:[["Pool Streak","Triple Bank","8-Ball Break"],"pool players"], a10:[["Pool Streak","Triple Bank","8-Ball Break"],"pool players"], a27:[["Pool Streak","Triple Bank","8-Ball Break"],"pool players"],
  a11:[["Rally Winner","Winning Streak"],"40 races"], a12:[["Rally Winner"],"40 races"], a13:[["Rally Winner"],"40 races"], a14:[[],"40 races"], a15:[["Winning Streak"],"40 races"], a16:[[],"drone trials"], a17:[["Golf Rookie","Golf Pro","Double Hole In One"],"mini golf"], a18:[["Golf Rookie","Golf Pro","Double Hole In One"],"mini golf"], a28:[["Double Hole In One"],"mini golf"],
  a21:[[],"video games"], a22:[["Hunting Spree"],"target decks"], a23:[["Alligator Kills","Hunting Spree","Legendary Hunter"]], a24:[["Big Fish","Catch of the Day","Angler","Pro Angler"]], a25:[["Zoologist","Encyclopedia"],"Study 100"], a29:[[],"stunts"], a30:[[],"meditation"], a31:[["Underwater Treasures"],"Kenton"], a32:[[],"target decks"]};
Object.entries({sr:["a5","a6"], pl:["a8","a9","a27"], rc:["a11","a12","a13","a14","a15","a16"]}).forEach(([k, l]) => { if (LAYERS[k]) LAYERS[k].items = [...new Set([...(LAYERS[k].items || []), ...l])]; });
const actCounts = id => { const q = ACTQ[id]; if (!q) return ""; const R = q[0].map(n => { for (const g of CHAL) { const i = g[4].findIndex(c => c[0] === n); if (i >= 0) return `<li>${st.done["cl-" + g[0] + i] ? '<span class="got" aria-label="Done">✓</span> ' : ""}<b>${n}</b> (${g[1]} challenge): ${g[4][i][1]}.</li>`; } return ""; }), h = q[1] && HUNDRED.find(x => x[1].includes(q[1]));
  return `<ul class="stl">${h ? `<li><b>100%:</b> ${h[1]}.</li>` : ""}${R.join("")}</ul>${R.length ? '<button class="ab" data-go2="chal">Tick challenges off ›</button>' : ""}`; };
const ipStory = id => { let x;
  if (id[0] === "a" && (x = ACT.find(q => q[0] === id))) { const rg = ACT_REG[id], sp = ipSpot(id), gn = (AGRP.find(g => g[0] === x[1]) || [0, "Activities"])[1], left = (x[8] || "").includes("x");
    return ipPage(id, {name:x[2], sub:`Activity · ${gn} · from Chapter ${x[4]}`, bds:(x[9] !== "hobby" ? kindBd(x[9]) : "") + chB(x[4]) + wc(ACT_WHO[id] || "E") + (left ? '<span class="bd r">Leaves at chapter end</span>' : ""), lead:(typeof TLDR !== "undefined" && TLDR[id]) || "",
      facts:ipRow("Cost", x[6]) + ipRow("You get", x[7]) + ipRow("Close by in", x[5] ? "Chapter " + x[5] : ""),
      secs:[["pre", "Before", ipMiss(id), "Before you go"], ["map", "Where", (rg ? `<p class="note">${REGN[rg]}</p>` : "") + sp], ["st", "How it works", easyT(x[3])], ["cnt", "Counts towards", actCounts(id)]],
      photo:1, more:gn, list:ACT.filter(a => a[1] === x[1]).map(a => [a[0], a[2], a[4]])}); }
  if (id[0] === "m" && (x = ALL.find(m => m.id === id))) { const W = typeof WALKM !== "undefined" && WALKM[x.n], L = ALL.filter(m => m.ch === x.ch), sp = x.ch <= (st.ch || 1) && x.t === "m" && x.n in MSPOT && msSpot(x);
    return ipPage(id, {name:x.n, sub:`Chapter ${x.ch} · ${x.t === "m" ? "story mission" : x.t === "s" ? "side quest" : "optional mission"} · ${mNo(x)} of ${L.length}`, bds:badges(x) + missB(id) + ptBadge(id), lead:x.o,
      facts:ipRow("Play as", x.w ? WHOT[x.w].replace(/^Play as |^Uses both: t/, a => /^U/.test(a) ? "Both: t" : "") : "Check the map icon") + ipRow("How to start", W && W.start ? "" : x.hs) + ipRow("You get", x.get),
      secs:[["pre", "Before", ipMiss(id) + (x.fl.includes("p") ? '<div class="cal r"><b>No return</b><p>Finish what you want from this chapter and make a manual save first.</p></div>' : "") + missionLinks(id) + waitCal(waitOf(id, x.n)), "Before you start"],
        ["map", "Where", sp ? ipFig(sp.g, sp.exact ? 0 : 150, `data-msmap="${id}"`, sp.near) + onWay(sp.g) : "", "Where it starts"], ["st", "Steps", W ? walkHtml(x.n, 1) : "", "Step by step"],
        ["ch", "Choices", CHOICES[x.n] ? choiceBox(x.n) : x.pk ? `<div class="pk">Pick: ${x.pk}</div>` : ""], ["tip", "Tips", (x.tip ? tipHtml(x.tip) : "") + (W && W.tips && W.tips.length ? `<div class="tipl"><ul>${W.tips.map(t => `<li>${t}</li>`).join("")}</ul></div>` : "")], ["pic", "Pictures", wkStrip(WKM[x.n], x.ch, id, 1)]],
      gl:[["Video walkthrough", vidUrl(x.n, " walkthrough")]], map:msBtn(x), photo:0, more:`Chapter ${x.ch} missions`, list:L.map(m => [m.id, m.n, m.ch])}); }
  if (/^sq/.test(id)) { const k = id.slice(2).split("-"); x = (SIDE[k[0]] || [])[+k[1]]; if (!x) return ""; const W = typeof WALK !== "undefined" && WALK[id], ch = sqCh(id), fl = x[2] || "";
    return ipPage(id, {name:x[0], sub:`Side quest · opens in Chapter ${ch}`, bds:chB(ch) + wc((W && W.who) || SIDE_WHO[id] || "") + (/permanent/i.test((W && W.reward) || x[1] || "") ? bstBd(id, (W && W.reward) || x[1]) : "") + (fl.includes("f") ? '<span class="bd y lo">Trophy</span>' : "") + (fl.includes("x") ? goneB(ch) : missB(id)) + (fl.includes("u") ? '<span class="bd y">Ultimate</span>' : "") + ptBadge(id), lead:(typeof TLDR !== "undefined" && TLDR[id]) || "",
      facts:"", secs:[["pre", "Before", ipMiss(id) + missionLinks(id, 1) + waitCal(waitOf(id)), "Before you start"], ["st", "Steps", W ? (W.start ? "" : `<p>${x[1] || ""}</p>`) + walkHtml(id) : x[1] ? `<p>${x[1]}</p>` : "", W ? "Step by step" : "How to start"], ["pic", "Pictures", wkStrip(WKS[id], ch, id, 1)]],
      map:1, photo:0, more:`Side quests that open in Chapter ${ch}`, list:sidesIn(ch).map(a => ["sq" + a[0] + "-" + a[1], a[2][0], ch])}); }
  if (id[0] === "e" && (x = SECRETS.find(q => q[0] === id))) { const fl = x[6] || "", q = SEC_SQ[id], wq = typeof WALK !== "undefined" ? (q && WALK[q] ? q : WALK[id] ? id : "") : "", W = wq && WALK[wq], rg = SEC_REG[id], SX = (typeof SECX !== "undefined" && SECX[id]) || {};
    return ipPage(id, {name:x[1], sub:`Secret · opens in Chapter ${x[2]}${rg ? " · " + REGN[rg] : ""}`, bds:chB(x[2]) + wc(SEC_WHO[id] || "E") + (fl.includes("b") ? bstBd(id, x[5], x[4], x[3]) : "") + (fl.includes("n") ? '<span class="bd">Night</span>' : "") + (fl.includes("x") ? goneB(x[2]) : missB(id)) + (fl.includes("q") ? '<span class="bd y">Unsolved</span>' : "") + (fl.includes("r") ? '<span class="bd y">Unconfirmed</span>' : ""), lead:(typeof TLDR !== "undefined" && TLDR[id]) || "",
      facts:ipRow("You get", unc(x[5])) + ipRow("How it starts", unc(SX.start || "")) + ipRow("Bring", unc(SX.need || "")), secs:[["pre", "Before", ipMiss(id) + waitCal(waitOf(id)), "Before you go"], ["map", "Where", whereRow(rg, unc(x[3])) + ipSpot(id)], ["st", "Steps", W ? walkHtml(wq) : `<ol class="stl">${x[4].map(t => `<li>${unc(t)}</li>`).join("")}</ol>${qBlock(qOf(id))}`, "Step by step"], ["ch", "Choices", (SX.outcomes || []).length ? `<div class="eoc">${SX.outcomes.map(o => `<div><b>${o[0]}</b>${o[2] ? `<span class="bd g">${o[2]}</span>` : ""}<p>${unc(o[1] || "")}</p></div>`).join("")}</div>` : ""], ["tip", "Tips", (SX.tips || []).length ? `<ul class="stl">${SX.tips.map(t => `<li>${unc(t)}</li>`).join("")}</ul>` : ""], ["aft", "Afterwards", SX.after ? `<p>${unc(SX.after)}</p>` : ""], ["src", "Source", SX.src ? `<p class="note">${unc(SX.src)}</p>` : ""]],
      photo:1, more:rg ? "Secrets in " + REGN[rg] : "More secrets", list:SECRETS.filter(a => SEC_REG[a[0]] === rg).map(a => [a[0], a[1], a[2]])}); }
  if (id[0] === "r" && (x = ENC.find(q => q[0] === id))) { const X = ENCXm[id] || {}, scene = /^Scene only/i.test(x[6]);
    return ipPage(id, {name:x[1], sub:`Encounter · opens in Chapter ${x[2]}${x[3] ? " · " + REGN[x[3]] : ""}`, bds:chB(x[2]) + wc(x[7]) + missB(id) + ((x[8] || "").includes("b") || /permanent/i.test(x[6] || "") ? bstBd(id, x[6], X.pay, x[5], x[4], x[3]) : "") + ((x[8] || "").includes("r") ? '<span class="bd y">Unconfirmed</span>' : ""), lead:(typeof TLDR !== "undefined" && TLDR[id]) || "",
      facts:ipRow("You get", unc(X.pay || x[6])) + ipRow("How it starts", unc(X.start || "")) + ipRow("Bring", unc(X.need || "")) + ipRow("Repeats", X.repeat === "once" ? "Once only" : X.repeat === "repeats" ? "Can happen again" : "") + ipRow("When", unc(X.when || "")) + ipRow("Paid", unc(X.paid || "")),
      secs:[["pre", "Before", ipMiss(id), "Before you go"], ["map", "Where", whereRow(x[3], unc(x[4])) + ipSpot(id)], ["st", "What happens", stepsHtml(x[5])], ["ch", "Choices", (X.outcomes || []).length ? `<div class="eoc">${X.outcomes.map(o => `<div><b>${o[0]}</b>${o[2] ? `<span class="bd g">${o[2]}</span>` : ""}<p>${unc(o[1] || "")}</p></div>`).join("")}</div>` : ""], ["tip", "Tips", (X.tips || []).length ? `<ul class="stl">${X.tips.map(t => `<li>${unc(t)}</li>`).join("")}</ul>` : ""], ["aft", "Afterwards", X.after ? `<p>${unc(X.after)}</p>` : ""], ["src", "Source", X.src ? `<p class="note">${unc(X.src)}</p>` : ""]],
      photo:!scene, more:x[3] ? "Encounters in " + REGN[x[3]] : "More encounters", list:ENC.filter(a => a[3] === x[3]).map(a => [a[0], a[1], a[2]])}); }
  return ""; };
/* 2 Jan 2027 (upgrade plan A6): cars and guns write their own short answer from the facts we hold: what it is best at, the price, and where. Unknown is said, never guessed */
const saCut = (t, n) => { t = String(t).split(/\. (?=[A-Z])/)[0].replace(/\.$/, ""); if (t.length > n && /[:;]/.test(t)) t = t.split(/[:;]/)[0]; if (t.length > n) { const c = t.slice(0, n), i = Math.max(c.lastIndexOf(", "), c.lastIndexOf(" and ")); t = i > 30 ? c.slice(0, i) : c.replace(/\s+\S*$/, "") + "…"; } return (t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length ? t.replace(/\s*\([^(]*$/, "") : t; };
const saCar = x => { const same = VDB.filter(r => r[2] === x[2]), cl = (VCLS.find(c => c[0] === x[2]) || [0, "vehicles"])[1].toLowerCase().replace(/^suvs$/, "SUVs"), i = (typeof VINFO !== "undefined" && VINFO[x[0]]) || [], o = [];
  const R = [[4, "top speed"], [5, "acceleration"], [6, "handling"], [7, "off-road driving"]].filter(([k]) => +x[k] > 0).map(([k, n]) => [same.filter(r => +r[k] > +x[k]).length + 1, n, same.filter(r => +r[k] > 0).length]).sort((a, b) => a[0] - b[0]);
  if (R.length && R[0][2] > 3) o.push(R[0][0] <= R[0][2] / 3 ? `Best at ${R[0][1]}: #${R[0][0]} of ${R[0][2]} in ${cl}.` : `An everyday choice in ${cl}: its best stat is ${R[0][1]}, #${R[0][0]} of ${R[0][2]}.`);
  if (i[0]) o.push(`About $${i[0].toLocaleString("en-GB")} to register.`);
  const sp = typeof VSPOT !== "undefined" && VSPOT[x[0]]; const vg = vGet(x[0]); o.push(vg ? vg.how === "unknown" ? vg.where && !/^no fixed spot$/i.test(vg.where) ? saCut(vg.where, 120) + "." : "No fixed spot known yet." : `${{parked:"Parked", driven:"Driven around", mission:"From a mission", bought:"Bought", reward:"A reward"}[vg.how]}${vg.sure === "seen" ? " (seen there, not promised)" : ""}: ${saCut(vg.where || "see below", 120)}${vg.ch > (st.ch || 1) ? ` (Chapter ${vg.ch})` : ""}.` : sp ? `Guides found one ${saCut(sp, 150)}.` : i[4] ? (/^(gift|reward|bought|the |a |an |on |in |at )/i.test(i[4]) ? `Where: ${saCut(i[4], 120)}.` : `Often seen around ${saCut(i[4], 120)}.`) : x[9] ? "It has its own find card, linked below." : "No guide says where to find one yet.");
  return o.join(" "); };
const saGun = w => { const r = typeof wRankOf === "function" && wRankOf(w), k = typeof WSTOCK !== "undefined" && WSTOCK[w[0]], o = [];
  if (r) { const up = wWhy(w, r.L).up; o.push(`${r.i ? "#" + (r.i + 1) + " of " + r.n : "The best of " + r.n} ${wClsN(w[2]).replace("snipers & marksman", "sniper and marksman rifles")} all round${up.length ? ", with " + wJoin(up.slice(0, 2)) : ""}.`); }
  const p = String(w[9] || "").replace(" (bank)", ""); if (w[0] === "w46") o.push("Ultimate Edition: free from the weapon locker."); else if (p) o.push(/^\$/.test(p) ? `${p} ${k === "h" ? "at hunting shops" : k && !/s/.test(k) ? "at the bigger gun shops" + (/h/.test(k) ? " and hunting shops" : "") : "at gun shops"}${/bank/.test(w[9]) ? ", paid by card (needs a BuckMe account)" : ""}.` : p.replace(/\.$/, "") + ".");
  const n = WUNQ.filter(u => u[2] === w[0]).length; if (n) o.push(`${n} special version${n > 1 ? "s" : ""} to find.`); return o.join(" "); };
document.addEventListener("click", e => { const b = e.target.closest("[data-ipj]"); if (!b) return; const s = document.getElementById("ips-" + b.dataset.ipj), el = $("#itemPg"), bar = el.querySelector(".iptop"); if (s) el.scrollTo({top:el.scrollTop + s.getBoundingClientRect().top - el.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0) - 8}); });
const ipHtml = id => {
  if (IPS.test(id)) return ipStory(id); const pr = pplBy(id); if (pr) return ipPerson(pr);
  if (!/^[wd]\d+$/.test(id)) { const c = COL.find(r => r[0] === id); if (c) return ipFind(c); const sh = sqShops().find(r => r.id === id); return sh ? ipShop(sh) : ""; }
  const isW = id[0] === "w", L = isW ? WDB.filter(w => w[0] !== "w46" || id === "w46" || st.ch >= 2) : VDB, x = L.find(r => r[0] === id); if (!x) return "";
  const cl = ((isW ? WCLS : VCLS).find(c => c[0] === x[2]) || [0, x[3]])[1], same = L.filter(r => r[2] === x[2]), vi = (!isW && typeof VINFO !== "undefined" && VINFO[id]) || [];
  const money = n => "$" + n.toLocaleString("en-GB");
  const facts = isW ? ipRow("Carried as", wArm(id) ? wArm(id) + (wArm(id) === "Sidearm" ? " (hidden; you carry two)" : wArm(id) === "Longarm" ? " (on your back, police see it; you carry two)" : "") : "") + ipRow("Type", x[3]) + ipRow("Price", x[9]) + ipRow("Magazine", x[8] ? x[8] + " rounds" : "") + ipRow("Calibre", typeof WCAL !== "undefined" && WCAL[id] || "") + ipRow("Firing", x[11]) + ipRow("Special versions", (a => { const n = wvOf(id).length; return !a ? "" : n === a ? a : `${n} now, ${a - n} later`; })(WUNQ.filter(u => u[2] === id).length))
    : ipRow("Class", x[3]) + ipRow("Register to keep", vi[0] ? money(vi[0]) : "") + ipRow("Moses pays", vi[1] && vi[2] === "n" ? "about " + money(vi[1]) : "") + ipRow("Tracker", {n:"None", s:"Standard", a:"Advanced"}[vi[2]] || "") + ipRow("Mod specialist", vi[3] || "");
  const bars = isW ? ipBar("Damage", same, 4, x) + ipBar("Accuracy", same, 5, x) + ipBar("Handling", same, 6, x) + ipBar("Range", same, 7, x)
    : ipBar("Speed", same, 4, x) + ipBar("Acceleration", same, 5, x) + ipBar("Road handling", same, 6, x) + ipBar("Off-road", same, 7, x) + ipBar("Strength", same, 8, x);
  const get = isW ? wGet(x) : vKeep(x, 1); /* the same order on every page (plan A5): picture, short answer, main button, key facts, how to get it, then stats and the rest */
  const extra = isW ? `${/bank/.test(x[9]) ? '<p class="note">"(bank)" means you pay by card, so you need a BuckMe account.</p>' : ""}${GNOTE[id] ? `<p class="note">${GNOTE[id]}</p>` : ""}${wvWays(x)}`
    : `${vNoMod(x) ? "" : `<button class="ab gbgo" data-cbw="${id}">Build a custom one</button>`}`;
  const sk = isW ? "Damage" : "Speed", rest = same.slice().sort((a, b) => (b[4] || 0) - (a[4] || 0) || a[1].localeCompare(b[1]));
  const got = same.filter(r => st.done[r[0]]).length;
  return `<div class="win"><div class="iptop"><button class="ipback" type="button" data-ipx>‹ ${isW ? "Gun stats" : "All vehicles"}</button><label class="iptk"><input type="checkbox" data-id="${id}"${st.done[id] ? " checked" : ""}> Got it</label></div>
  <h2 id="ipH">${x[1]}</h2><p class="ipsub">${cl}${x[3] && x[3] !== cl ? " · " + x[3] : ""}</p>
  <div class="iphero">${silo(x[2], ...(isW ? wvPics(x) : [id, x[9]]))}</div>
  ${(t => t ? `<div class="iplead sa"><b>Short answer</b><p>${t}</p></div>` : "")(isW ? saGun(x) : saCar(x))}
  ${isW ? "" : vGetBox(x)}
  ${facts ? `<div class="ipf">${facts}</div>` : ""}
  ${get}
  ${isW && typeof wRankHtml === "function" && wRankOf(x) ? `<div class="cal g wqa"><b>Is it good?</b>${wRankHtml(x)}</div>` : isW && typeof wNow === "function" ? `<div class="cal g wqa"><b>Getting it</b><p class="note">${wNow(x)}</p></div>` : ""}
  ${bars ? `<h3>Stats</h3><div class="sbs">${bars}</div><p class="note">Out of 10. The "# of" number is its place among the ${cl.toLowerCase()} with that stat.</p>` : !isW && vNoMod(x) ? "" : `<p class="note">Stats not published yet.</p>`}
  ${(() => { const pr = isW ? wBalRows(id) : vPerfRows(id); return pr ? `<h3>${isW ? "Ballistics" : "Performance"}</h3><div class="ipf">${pr}</div><p class="note">${isW ? "Stock gun" : "Tested stock, no upgrades"} (MetaForge, one source).</p>` : ""; })()}
  ${isW ? "" : (vModLine(id) ? `<p class="note">${vModLine(id)}.</p>` : "") + vSoBox(id) + (x[2] === "van" ? vanMod(0) : "")}
  <div class="ipbs">${cmpBtn(id)}</div>${extra}${isW ? wMenuBox(id) : ""}${acts(id, x[1], 1)}
  ${rest.length > 1 ? `<h3>All ${cl.toLowerCase()} <small class="ct">${got} of ${rest.length} ticked</small></h3><div class="ipcl">${rest.map(r => `<button type="button" data-ipg="${r[0]}"${r[0] === id ? ' aria-current="true"' : ""}><span>${st.done[r[0]] ? '<span class="got" aria-label="Got it">✓</span> ' : ""}${r[1]}</span><em>${r[4] ? sk + " " + r[4].toFixed(1) : ""}</em></button>`).join("")}</div>` : ""}</div>`;
};
/* 2 Jan 2027 (upgrade plan A2): never lose your place. ipTrail holds the pages opened one from another, so Back goes to the one before;
   pgRet holds the page (and its trail) you left for the map or another screen, so Back opens it again at the same spot. Nothing here is saved. */
let ipTrail = [], pgRet = [];
const IPLEAD = "[data-jump],[data-pin],[data-mpin],[data-cbw],[data-gbw],[data-gosp],[data-mlyp],[data-go],[data-mplc],[data-mly],[data-lyo],[data-mq],[data-matm],[data-wpt],[data-mpk],[data-msmap],[data-qshow],[data-qstep],[data-go2],[data-sub],a[href^='#vi/']";
const pgKeep = () => { const el = $("#itemPg"); if (el.hidden || !ipCur) return; const t = pgRet[pgRet.length - 1]; if (t && t.id === ipCur && t.h === navHash() && t.d === navDepth()) pgRet.pop(); pgRet.push({h:navHash(), d:navDepth(), id:ipCur, y:el.scrollTop, trail:ipTrail.slice()}); if (pgRet.length > 20) pgRet.shift(); };
const ipTo = (id, y) => { if (!ipOpen(id)) return false; const el = $("#itemPg"); el.scrollTop = y; requestAnimationFrame(() => { if (ipCur === id) el.scrollTop = y; }); return true; }; /* twice: folds and pictures can still be settling */
/* Back inside a page opened from another page: true when it went to the one before */
const ipBack = () => { const el = $("#itemPg"); if (el.hidden || !ipTrail.length || !$("#lightbox").hidden) return false; const t = ipTrail.pop(); if (!ipTo(t.id, t.y)) return false; if (!(history.state || {}).ov) { history.pushState(navSt({ov:1}), "", ipHref(ipCur)); navCur = history.state; } bkSync(); return true; };
/* on window, so it runs before the "close first" handler below, which would forget the page */
window.addEventListener("click", e => { const el = $("#itemPg"), r = pgRet[pgRet.length - 1]; if (r && navHash() !== r.h && !e.target.closest("#bkBtn")) r.moved = 1;
  if (!el.hidden && el.contains(e.target) && !e.target.closest("[data-ipx]")) { const l = e.target.closest(IPLEAD); if (l && el.contains(l)) pgKeep(); } }, true);
window.addEventListener("popstate", () => setTimeout(() => { if (!pgRet.length || !$("#itemPg").hidden) return; const h = navHash(), d = navDepth(), r = pgRet[pgRet.length - 1];
  /* the pin card that "Show on map" opened closes with the map: one Back, not two */
  if (h !== r.h && d === r.d + 1 && !r.moved && /^#map/.test(h)) { r.moved = 1; history.back(); return; }
  while (pgRet.length && pgRet[pgRet.length - 1].d > d) pgRet.pop();
  const k = pgRet[pgRet.length - 1]; if (!k || k.h !== h || k.d !== d) return; pgRet.pop(); if (ipTo(k.id, k.y)) { ipTrail = k.trail; ipBkLab(); } }, 60));
/* opened by its own address (?i=, plan A15): on loading, and on Back or Forward to a step whose page was lost in a reload */
document.addEventListener("DOMContentLoaded", () => { const id = ipUrl0; if (!id) return; const s0 = history.state || {}; history.replaceState(s0.ov ? navSt({dead:1}) : s0, "", ipHref()); navCur = history.state; if (!ipOpen(id)) { toast("That page isn't in the guide any more."); } });
window.addEventListener("popstate", () => setTimeout(() => { const id = ipUrlId(); if (id && (history.state || {}).ov && $("#itemPg").hidden) ipOpen(id); }, 90));
const ipBkLab = () => { const b = $("#itemPg .ipback"), t = ipTrail[ipTrail.length - 1]; if (b && t) b.textContent = "‹ " + rlName(t.id); };
/* a page whose record has no pin of its own (plan A14): the places that serve it, or one line saying why there is no spot */
const NOPIN = (() => { const hair = ["Show salons on map", () => STY.filter(x => /salon|hair/i.test(x[2])).map(x => x[0])], rew = "No map spot: you get it during a mission or job, not at a place.", ph = "No map spot: it's on your phone.", ra = "No map spot: it's on the radio.", mi = "No map spot: it happens in a story mission.", no = "No exact spot known: ";
  return {s4:hair, s5:hair, s7:hair, g25:["Show gun shops on map", () => SHOPS.map(x => x[0])], g5:rew, g16:rew, g24:rew, s9:rew, s13:rew, v18:rew, v5:"No single spot: Wyman's list on your map leads you to each car.", v25:{ly:"sp"}, g27:{ly:"uw"}, v28:"No exact spots known yet: the guides name the counties only.", v45:no + "the street names below are the best the guides give.",
    e121:{pin:"e98"}, e133:{pin:"e48"}, e120:mi, e124:mi, e138:mi, e122:ph, e127:ph, e123:ra, e125:ra, e126:ra, e128:no + "the guides only say Peacock Estates, by the bay.", e131:no + "the guides only say Vespucci Island.", a21:"No map spot: it's on the TV at home.", a28:no + "the guides only say Frogswater, Kelly County.", a33:{pin:"go4"}, a3:{ly:"md"}}; })();
/* guns: the shops that stock one; a found one shows the loose pickups of that name */
const GFREE = {w63:/baseball bat|corkers/i, w64:/golf club/i, w65:/hammer/i, w66:/crowbar/i, w67:/machete/i, w68:/wrench/i, w69:/pool cue/i, w72:/molotov/i, w73:/flash ?(grenade|bang)/i, w74:/stun gun/i, w75:/flare gun/i};
const gunSells = (w, s) => { const k = typeof WSTOCK !== "undefined" && WSTOCK[w[0]]; return !k ? s[5] !== "Limited" : k === "h" ? s[5] === "Hunting" : s[5] === "Expanded" || (/h/.test(k) && s[5] === "Hunting") || (/s/.test(k) && s[5] === "Standard"); };
const gunFree = id => GFREE[id] ? LAYERS.wp.pts.map((p, i) => [p, i]).filter(([p]) => GFREE[id].test(p[3])).map(([, i]) => "wp:" + i) : [];
const mpkBtn = (t, n, ids) => `<button class="ab" type="button" data-mpk="${ids.join(",")}">${t}${n ? ` (${n})` : ""}</button>`;
const ipNoPin = (id, el) => { let h = "", r = NOPIN[id]; const w = /^w\d+$/.test(id) && WDB.find(x => x[0] === id), v = /^d\d+$/.test(id) && VDB.find(x => x[0] === id), note = t => `<p class="note ipnp">${t}</p>`;
  if (w) { const f = gunFree(id); h = f.length ? mpkBtn("Show where to pick one up", f.length, f) : GFREE[id] ? note("No exact spot known: guides list it as found, not sold.") : w[0] === "w46" ? mpkBtn("Show gun shops on map", 0, SHOPS.filter(x => x[5] !== "Hunting").map(x => x[0])) : mpkBtn("Show gun shops that sell it", 0, SHOPS.filter(x => gunSells(w, x)).map(x => x[0])); }
  else if (v) { if (el.querySelector(".win>.acts>:is([data-mpin],[data-mlyp],[data-mplc],[data-mly])")) return; const f = v[9] && mapAll("all").some(i => i.id === v[9]) ? v[9] : ""; h = f ? `<button class="ab" type="button" data-mpin="${f}">Show on map</button>` : carMap(v); }
  else if (typeof r === "string") h = note(r); else if (Array.isArray(r)) { const a = r[1](); h = a.length ? mpkBtn(r[0], a.length, a) : ""; } else if (r) h = r.pin ? `<button class="ab" type="button" data-mpin="${r.pin}">Show on map</button>` : `<button class="ab" type="button" data-lyo="${r.ly}">Show ${LAYERS[r.ly].name} on map</button>`;
  else if (/^sq/.test(id)) { const b = el.querySelector("[data-qshow]"); if (b && !el.querySelector(".win>.acts>:is([data-mpin],[data-mlyp],[data-mplc],[data-mly])")) { const c = b.cloneNode(true); c.className = "ab"; h = c.outerHTML; } } /* a side quest with several stops: its places button belongs under the short answer too */
  if (!h) return; const a = el.querySelector(".win>.acts"); if (!a) return; const fb = a.querySelector("[data-mq]"); if (fb) fb.remove(); if (h.startsWith("<p")) a.insertAdjacentHTML("beforebegin", h); else a.insertAdjacentHTML("afterbegin", h); };
/* vehicles with no find card of their own (plan A5): spots on our layers by exactly that name, else the first place we can show that the guides name */
const carN = s => String(s).toLowerCase().replace(/[‘’]/g, "'").replace(/\([^)]*\)/g, "").replace(/'\d\d\b/g, "").replace(/[^a-z0-9']+/g, " ").trim();
let CARLY = null; const carSpots = v => { if (!CARLY) { CARLY = new Map(); ["so", "sv"].forEach(k => LAYERS[k] && LAYERS[k].pts.forEach((p, i) => String(p[3]).split(/ & |, /).forEach(n => { n = carN(n); if (!CARLY.has(n)) CARLY.set(n, []); CARLY.get(n).push(k + ":" + i); }))); } const n = carN(v[1]), s = n.replace(/^\S+ /, ""); return CARLY.get(n) || (s.includes(" ") && CARLY.get(s)) || []; };
const carPlace = v => { const T = [typeof VSPOT !== "undefined" && VSPOT[v[0]], ((typeof VINFO !== "undefined" && VINFO[v[0]]) || [])[4]].filter(Boolean).join(" · "), ix = nameIx().m; let best = null; ix.forEach((a, n) => { if (a.mplc === undefined && !a.mpin || !/\s/.test(n)) return; const i = T.indexOf(n); if (i >= 0 && !/\w/.test(T[i + n.length] || "") && (!best || i < best[0] || (i === best[0] && n.length > best[1].length))) best = [i, n, a]; }); return best; };
const carMap = v => { const s = carSpots(v); if (s.length) return `<button class="ab" type="button" ${s.length > 1 ? `data-mpk="${s.join(",")}"` : `data-mlyp="${s[0]}"`}>Show on map${s.length > 1 ? ` (${s.length} spots)` : ""}</button>`; const p = carPlace(v); return p ? `<button class="ab" type="button" ${p[2].mplc !== undefined ? `data-mplc="${p[2].mplc}"` : `data-mpin="${p[2].mpin}"`}>Show ${nEsc(p[1])} on map</button>` : `<p class="note ipnp">No exact spot known: ${typeof VSPOT !== "undefined" && VSPOT[v[0]] || (VINFO[v[0]] || [])[4] ? "the guides only name the area." : "no guide says where to find one yet."}</p>`; };
/* several pins at once: the same picks as the map search */
document.addEventListener("click", e => { const b = e.target.closest("[data-mpk]"); if (!b) return; mqPk = b.dataset.mpk.split(",").map(x => { const k = (x.includes(":") ? "l:" : "p:") + x, ll = mqPkLL(k); return ll && {k, ll, n:x.includes(":") ? LAYERS[x.split(":")[0]].pts[+x.split(":")[1]][3] : rlName(x), c:x.includes(":") ? LYC[x.split(":")[0]] || "#7a5cff" : "#ff2d9b", go:() => mqPkGo(k)}; }).filter(Boolean); $("#itemPg").hidden = true; mapOff = false; go("map", true); setTimeout(() => mqPkShow(true), 300); });
const ipOpen = id => { const h = ipHtml(id); if (!h) return false; if ($("#itemPg").hidden) ipTrail = []; ipCur = id; ipCmp = ""; const el = $("#itemPg"); el.dataset.self = id; el.innerHTML = h; qkDraw(); ipNoPin(id, el); if (typeof relBox === "function") { const w = el.querySelector(".win"); if (w) w.insertAdjacentHTML("beforeend", relBox(id)); } /* one shared Linked box, both ways (2 Jan 2027, js/rel.js) */ el.hidden = false; el.scrollTop = 0; ipBkLab(); if (typeof nlinkOpen === "function") nlinkOpen(el); if ((history.state || {}).ov && ipUrlId() !== id) { history.replaceState(history.state, "", ipHref(id)); navCur = history.state; } return true; };
const ipClose = () => { const el = $("#itemPg"); if (el.hidden) return; el.hidden = true; ipCur = ""; };
document.addEventListener("click", e => { const b = e.target.closest("[data-ipg]"); if (!b) return; e.preventDefault(); const el = $("#itemPg"), was = !el.hidden; if (was && el.contains(b) && ipCur && ipCur !== b.dataset.ipg) { ipTrail.push({id:ipCur, y:el.scrollTop}); if (ipTrail.length > 20) ipTrail.shift(); } ipOpen(b.dataset.ipg); if (was) $("#itemPg").scrollTop = 0; });
document.addEventListener("click", e => { const el = $("#itemPg"); if (el.hidden || !el.contains(e.target)) return;
  if (e.target.closest("[data-ipx]")) { if (ipBack()) return; if (history.state && history.state.ov) history.back(); else ipClose(); return; }
  /* anything that leads elsewhere in the app closes the page first */
  const lead = e.target.closest(IPLEAD); if (lead && el.contains(lead)) /* body carries data-sub itself */ ipClose(); }, true);
document.addEventListener("click", e => { /* 15 Dec 2026 (Emma: the magazine link on Jason's Hipster Mustache look card did nothing): a look or shop sheet sits over every view, so any button in it that leads elsewhere closes it first */
  if (e.target.closest("#lkSheet") && e.target.closest("[data-jump],[data-pin],[data-mpin],[data-gosp],[data-mlyp],[data-go],[data-mplc],[data-mq],[data-matm],[data-wpt],[data-mly]")) $("#lkSheet").hidden = true; }, true);
document.addEventListener("change", e => { if (ipCur && e.target.matches("#itemPg input[data-id]")) setTimeout(() => { if (ipCur) { const y = $("#itemPg").scrollTop; ipOpen(ipCur); $("#itemPg").scrollTop = y; } }, 0); });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#itemPg").hidden && $("#lightbox").hidden) ipClose(); });

/* ===== Compare (REVIEW-3 F5): pick up to three cars or guns (st.cmp.d / st.cmp.w) and see their stock stats side by side, best in each row marked.
   "+ Compare" sits on every Car and Gun stats card and item page; a small bar above the tabs opens the table. Builds with parts stay in the Car and Gun builders. ===== */
let ipCmp = "";
const cmpT = id => id[0] === "u" ? "w" : id[0];
const cmpSrc = t => t === "w" ? WDB.concat(WUNQ.filter(v => WVST[v[0]]).map(v => gbRow(v[0])).filter(Boolean)) : VDB;
const cmpL = t => ((st.cmp || {})[t] || []).filter(id => cmpSrc(t).some(x => x[0] === id));
const cmpBtn = id => { const on = cmpL(cmpT(id)).includes(id); return `<button class="ab cmpb${on ? " on" : ""}" type="button" data-cmp="${id}" aria-pressed="${on}">${on ? "✓ In compare" : "+ Compare"}</button>`; };
const cmpNow = () => !$("#itemPg").hidden ? (ipCmp || (ipCur ? ipCur[0] : "")) : document.body.dataset.view === "collect" && (cat === "wdb" || cat === "vdb") ? (cat === "wdb" ? "w" : "d") : document.body.classList.contains("vi-on") && /^#vi\/cars/.test(location.hash) ? "d" : "";
const cmpBar = () => { let el = $("#cmpBar"); if (!el) { document.body.insertAdjacentHTML("beforeend", '<div id="cmpBar" class="cmpbar" role="region" aria-label="Compare" hidden></div>'); el = $("#cmpBar"); }
  const t = cmpNow(), l = t ? cmpL(t) : [], nm = t === "w" ? ["gun", "guns"] : ["car", "cars"];
  if (!l.length || ipCmp) { el.hidden = true; return; }
  el.innerHTML = l.length < 2 ? `<span>1 ${nm[0]} picked: add another to compare</span><button type="button" class="cmpx" data-cmpx="${t}" aria-label="Clear compare">×</button>`
    : `<button type="button" class="cmpgo" data-cmpgo="${t}">Compare ${l.length} ${nm[1]} ›</button><button type="button" class="cmpx" data-cmpx="${t}" aria-label="Clear compare">×</button>`;
  el.hidden = false; };
const cmpHtml = t => { const isW = t === "w", L = cmpL(t).map(id => cmpSrc(t).find(x => x[0] === id)), C = isW ? WCLS : VCLS;
  const money = n => n ? "$" + n.toLocaleString("en-GB") : "–";
  const R = isW ? [["Damage", 4], ["Accuracy", 5], ["Handling", 6], ["Range", 7], ["Magazine", 8, " rounds"]] : [["Speed", 4], ["Acceleration", 5], ["Road handling", 6], ["Off-road", 7], ["Strength", 8]];
  const row = (lab, vals, txt, low) => { if (vals.every(v => v === null || v === "–" || v === "")) return ""; const nums = vals.map(v => typeof v === "number" && v ? v : null), have = nums.filter(v => v !== null), top = low ? Math.min(...have) : Math.max(...have), many = have.length > 1 && have.some(v => v !== top);
    return `<tr><th>${lab}</th>${vals.map((v, i) => `<td class="${many && nums[i] === top ? "best" : ""}">${txt ? txt(v, i) : v === null || v === undefined || v === 0 ? "–" : v}</td>`).join("")}</tr>`; };
  const cls = x => ((C.find(c => c[0] === x[2]) || [0, x[3]])[1]);
  let rows = row("Type", L.map(x => x[3]));
  R.forEach(r => { rows += row(r[0], L.map(x => x[r[1]] || null), v => v ? (r[2] ? v + r[2] : v.toFixed(1)) : "–"); });
  const P = i => L.map(x => { const p = isW ? wBal(x[0]) || wBal(x[12] || "") : vPerf(x[0]); return p && p[i] ? p[i] : null; }), u = (sf, d) => v => v ? (d ? v.toFixed(d) : v) + sf : "–";
  if (isW) rows += row("Damage per shot", P(0), u("")) + row("Headshots", P(1), v => v ? "×" + v : "–") + row("Through light armour", P(2), u("%")) + row("Bullet speed", P(4), u(" m/s")) + row("Longest range", P(5), u(" m")) + row("Damage drop-off", L.map(x => { const b = wBal(x[0]) || wBal(x[12] || ""); return b && b[6] || "–"; })) + row("Firing", L.map(x => x[11] || "–")) + row("Price", L.map(x => x[9] || "–")) + (typeof WCAL !== "undefined" ? row("Calibre", L.map(x => WCAL[x[0]] || WCAL[x[12]] || "–")) : "");
  else rows += row("Top speed", P(0), v => v ? Math.round(v / 1.609) + " mph" : "–") + row("0–60 mph", P(1), u(" s"), 1) + row("Quarter mile", P(2), u(" s"), 1) + row("Braking 60–0", P(3), u(" m"), 1) + row("Cornering", P(4), v => v ? Math.round(v / 1.609) + " mph" : "–") + row("Drive", L.map(x => { const p = vPerf(x[0]); return p && DRV[p[7]] ? DRV[p[7]].replace("-wheel drive", "") + (p[8] ? ", " + p[8] + " gears" : "") : "–"; })) + row("Weight", L.map(x => { const p = vPerf(x[0]); return p && p[5] ? p[5].toLocaleString("en-GB") + " kg" : "–"; })) + row("Trunk storage", L.map(x => { const v = (typeof VINFO !== "undefined" && VINFO[x[0]] || [])[7]; return v === 0 ? "None" : v ? String(v).replace("~", "about ") + " bags" : "–"; }));
  if (isW) {}
  else { const vi = x => (typeof VINFO !== "undefined" && VINFO[x[0]]) || []; rows += row("Register to keep", L.map(x => vi(x)[0] ? -vi(x)[0] : null), v => v ? money(-v) : "–") + row("Moses pays", L.map(x => vi(x)[1] && vi(x)[2] === "n" ? vi(x)[1] : null), v => v ? "about " + money(v) : "–") + row("Tracker", L.map(x => ({n:"None", s:"Standard", a:"Advanced"})[vi(x)[2]] || "–")); }
  return `<div class="win"><div class="iptop"><button class="ipback" type="button" data-ipx>‹ ${isW ? "Gun stats" : "All vehicles"}</button></div>
  <h2 id="ipH">Compare ${isW ? "guns" : "cars"}</h2><p class="ipsub">Stock stats out of 10. The best in each row is highlighted.${isW ? " Special versions can be added from their cards." : " Cheapest to register and the quickest times count as best."} Performance and ballistics: MetaForge, one source.</p>
  <div class="gbtw"><table class="gbtab cmpt"><thead><tr><th></th>${L.map(x => `<th>${(p => p ? `<img class="cmpi" src="${thumb(p.url)}" alt="">` : "")(picsOf(x[0])[0])}<button class="lnk" type="button" data-ipg="${x[0]}">${x[1]}</button><small>${cls(x)}</small></th>`).join("")}</tr></thead><tbody>${rows}
  <tr><th></th>${L.map(x => `<td><button class="ab sm" type="button" data-cmp="${x[0]}">Remove</button></td>`).join("")}</tr></tbody></table></div>
  ${L.length < 3 ? `<p class="note">You can add one more from ${isW ? "Gun" : "Car"} stats.</p>` : ""}${isW ? "" : '<p class="note">To compare with upgrades fitted, use <button class="lnk" type="button" data-cbw="">Car builder</button>.</p>'}</div>`; };
const cmpOpen = t => { if (cmpL(t).length < 2) return; ipCur = ""; ipCmp = t; const el = $("#itemPg"); el.innerHTML = cmpHtml(t); el.hidden = false; el.scrollTop = 0; cmpBar(); };
document.addEventListener("click", e => { const b = e.target.closest("[data-cmp],[data-cmpgo],[data-cmpx]"); if (!b) return; e.preventDefault(); const d = b.dataset; st.cmp = st.cmp || {};
  if (d.cmpgo) { cmpOpen(d.cmpgo); return; }
  if (d.cmpx) { st.cmp[d.cmpx] = []; save(); $$("[data-cmp]").forEach(x => { if (cmpT(x.dataset.cmp) === d.cmpx) x.outerHTML = cmpBtn(x.dataset.cmp); }); cmpBar(); return; }
  const id = d.cmp, t = cmpT(id); let l = cmpL(t);
  if (l.includes(id)) l = l.filter(x => x !== id); else { l.push(id); if (l.length > 3) { const gone = cmpSrc(t).find(x => x[0] === l[0]); l.shift(); toast(`Compare holds three: ${gone ? gone[1] : "the first"} taken off`); } }
  st.cmp[t] = l; save();
  if (ipCmp && !$("#itemPg").hidden) { if (l.length < 2) { ipCmp = ""; ipClose(); } else $("#itemPg").innerHTML = cmpHtml(t); }
  $$("[data-cmp]").forEach(x => { if (cmpT(x.dataset.cmp) === t && !x.closest(".cmpt")) x.outerHTML = cmpBtn(x.dataset.cmp); }); cmpBar(); });
{ const mo = new MutationObserver(() => { if ($("#itemPg").hidden) ipCmp = ""; cmpBar(); }); mo.observe($("#itemPg"), {attributes:true, attributeFilter:["hidden"]}); mo.observe(document.body, {attributes:true, attributeFilter:["data-view", "data-vp", "class"]}); }

/* ===== Gun builder: pick a gun and its Ammu-Nation parts, watch the stats move, compare up to three builds.
   Part effects were read off the Hawk & Little Mediator's Modify menu (tech4gamers, 23 Nov 2026); its part names and prices were checked on screen in gun-shop footage on 9 Dec (tools/video-stills/gun-attachments.json: muzzles, optics, lights, magazines and the 14-inch barrel all match; two more foregrips added); the Treadbound foregrips' effects were read again on the Moreland 850 (vAnother Level, launch streams, 10 Dec); the Duke 556's menu at Phil's Ammu-Nation (Solo Supra, 10 Dec) adds its Treadbound Tactical foregrip, aftermarket iron sight and stocks; the suppressors and the light stock match a second guide (RetroBroker, allgtaworld). Other guns may move slightly differently. ===== */
const GSLOT = [["optic","Optic"],["muzzle","Muzzle"],["mag","Magazine"],["barrel","Barrel"],["bolt","Bolt"],["hguard","Handguard"],["fgrip","Foregrip"],["light","Light"],["grip","Grip"],["stock","Stock"],["trig","Trigger"]];
/* parts: key: [slot, name, usual price, accuracy, handling, range, sure (2 = two guides agree, 1 = one guide, 0 = effect not published, counted as no change), note] */
const GPART = {
 ir:["optic","Folding iron sights",110,0,0,0,0],
 ai:["optic","Aftermarket iron sight",80,0,0,0,0,"one guide says it adds some accuracy"],
 stm:["optic","Stiff Tip Micro",130,0,0,0,0],
 flm:["optic","Flexor Micro",140,0,0,0,0],
 bhm:["optic","Brighthour Micro",155,0,0,0,0],
 cvm:["optic","Convert Micro",165,0,0,0,0],
 strd:["optic","Stiff Tip Red Dot",220,0.3,-0.3,0,1],
 flrd:["optic","Flexor Red Dot",235,0.3,-0.3,0,1],
 cvh:["optic","Convert Holo",240,0,0,0,0],
 bhh:["optic","Brighthour Holo",260,0,0,0,0],
 str:["optic","Stiff Tip Ranger",270,0,0,0,0],
 fl2:["optic","Flexor 2x Fixed Zoom",490,0,0,0,0],
 fl3:["optic","Flexor 3x Fixed Zoom",555,0.8,-0.8,0.8,1],
 a39:["optic","Aftermath 3-9x Variable Zoom",725,0,0,0,0],
 fh:["muzzle","Flash hider",160,0,0,0,0],
 dtb:["muzzle","Deever Tech muzzle brake",175,0.2,-0.1,0,1],
 amb:["muzzle","Aftermath muzzle brake",195,0.3,-0.2,0,1],
 lab:["muzzle","Lab compensator",205,0.4,-0.3,0,1],
 dts:["muzzle","Deever Tech suppressor",720,0.2,-0.3,-0.3,2,"quiet"],
 ams:["muzzle","Aftermath suppressor",730,0.4,-0.4,-0.5,2,"quiet"],
 b14:["barrel","14-inch carbine barrel",320,0,0.4,-0.4,2],
 b7:["barrel","7-inch pistol barrel",800,0,0.8,-0.8,1],
 b16:["barrel","16-inch barrel",877,0,0,0,0,"one guide says it adds range"],
 hg:["hguard","Tactical handguard",130,0,0,0,0,"opens the foregrip and light slots"],
 hgm:["hguard","Tactical Midlength handguard",250,0,0,0,0,"opens the foregrip and light slots"],
 hgp:["hguard","Tactical Pistol handguard",800,0,0,0,0,"opens the foregrip and light slots"],
 tbc:["fgrip","Treadbound Compact foregrip",215,0.3,-0.3,0,2],
 aft:["fgrip","Aftermath Tactical foregrip",280,0.5,-0.5,0,1],
 bhc:["light","Brighthour Compact light",110,0,-0.2,0,1],
 cvc:["light","Convert Compact light",130,0,-0.3,0,1],
 bht:["light","Brighthour Tactical light",145,0,-0.4,0,1],
 atl:["light","Aftermath Tactical light",290,0,-0.5,0,1],
 pg:["grip","Tactical pistol grip",220,-0.5,0.5,0,1],
 sm:["stock","Modular stock",220,-0.5,0.5,0,1],
 sl:["stock","Light stock",265,-0.7,0.7,0,2],
 sh:["stock","Heavy stock",310,0,0,0,0,"one guide says it adds accuracy"],
 ct:["trig","Competition trigger",150,0,0.1,0,1],
 b26:["barrel","26-inch barrel",470,0,0,0,0,"seen on the SM-69"],
 b10:["barrel","10.5-inch short barrel",375,0,0.6,-0.6,1],
 b18:["barrel","18-inch long barrel",750,0,-0.4,0.4,1],
 b165:["barrel","16.5-inch short barrel",320,0,0.4,-0.4,1],
 tb:["bolt","Tactical bolt",125,0,0.1,0,1],
 adc:["fgrip","Alpha Defense Compact foregrip",125,0,0,0,0],
 tbt:["fgrip","Treadbound Tactical foregrip",260,0.5,-0.5,0,1],
 c412:["optic","Convert 4-12x Variable Zoom",1020,0,-0.1,0.1,1],
 spl:["stock","Standard polymer stock",170,-0.3,0.3,0,1]
};
/* parts only seen on one gun's menu so far: kept out of the class guesses */
const GOWN = ["b26","b10","b18","b165","tb","adc","c412","spl","tbt"];
const GALL = s => Object.keys(GPART).filter(k => GPART[k][0] === s && k !== "ai" && !GOWN.includes(k));
/* magazines per gun: [rounds, price]; 0 rounds = size not published */
const GMAG = {w21:[[24,110],[33,130]], w14:[[20,110],[30,180],[40,235]], w28:[[8,55]], w9:[[40,175]], w19:[[30,234]]};
/* parts named in that gun's own Modify menu by a guide; other guns get their class's usual slots, marked as a guess */
const GKIT = {
 w21:{optic:GALL("optic").filter(k => k !== "ir"), muzzle:GALL("muzzle"), mag:1, barrel:["b14"], hguard:["hg"], fgrip:["tbc","adc","tbt","aft"], light:GALL("light"), grip:["pg"], stock:["sm","sl"], trig:["ct"]},
 w14:{optic:["ai", ...GALL("optic")], muzzle:["dtb","amb","lab","ams","dts"], mag:1, barrel:["b7","b10","b14","b18"], bolt:["tb"], hguard:["hgm","hgp"], fgrip:["tbc","adc","tbt","aft"], light:["bht"], grip:["pg"], stock:GALL("stock"), trig:["ct"]},
 w9:{optic:GALL("optic"), muzzle:["dts","ams"], mag:1, barrel:["b16"], fgrip:["aft"]},
 w19:{optic:GALL("optic"), muzzle:["dts","ams"], mag:1, stock:["sh"]},
 w28:{optic:GALL("optic"), muzzle:["dts","ams"], mag:1, light:GALL("light"), fgrip:["tbc","tbt","aft"]},
 w2:{optic:["ai", ...GALL("optic")], muzzle:["dts","ams"], mag:1, light:GALL("light"), grip:["pg"]},
 w27:{optic:[...GALL("optic"), "c412"], muzzle:["dts","ams"], barrel:["b165"], stock:["spl"]},
 w26:{optic:GALL("optic"), muzzle:["dtb","dts","ams"], barrel:["b26"]}
};
const GKIT_CLS = {pistol:["optic","muzzle","mag","light"], smg:["optic","muzzle","mag","light","fgrip","stock"], rifle:["optic","muzzle","mag","barrel","hguard","fgrip","light","grip","stock","trig"], sniper:["optic","muzzle"], shotgun:["optic","muzzle","mag","light","fgrip"]};
/* prices seen on a particular gun, where they differ from the usual one */
const GPRICE = {w21:{adc:235}, w28:{tbc:250}, w14:{ams:900, dts:1050, lab:240, tbc:100, bht:130, pg:100, b14:450, aft:175, dtb:205, amb:230, ct:175}, w27:{ams:765, dts:895}, w2:{dts:765}, w26:{dtb:240}};
/* guides that disagree about a gun's own numbers (logged in docs/CONFLICTS.md) */
const GNOTE = {
 w3:"IGN spells it Duke 1992. Its price is disputed.",
 w17:"Two in-game reads (games.gg, The Leonida) give these; IGN and gta6info list 4.5 accuracy and 6.1 handling.",
 w23:"Two in-game reads give these; IGN and gta6info list 7.0 accuracy, 3.5 handling and 7.5 range.",
 w24:"Unconfirmed: one in-game read (games.gg). IGN and gta6info list 7.5 accuracy, 3.8 handling and 7.5 range.",
 w25:"IGN and gta6info list 7.5 range.",
 w26:"Two in-game reads give these; IGN and gta6info list 7.6 accuracy, 4.0 handling and 7.5 range.",
 w27:"Two in-game reads give these; IGN and gta6info list 8.0 accuracy, 4.5 handling and 7.5 range.",
 w36:"Unconfirmed: only IGN and gta6info list its numbers.",
 w41:"Unconfirmed: games.gg reads 4.6 accuracy and 7.7 handling.",
 w42:"Unconfirmed: games.gg reads 7.7 handling.",
 w46:"Comes fitted with a scope and can't be changed. Arrives in your Ammu-Nation weapon locker in Chapter 2.",
 w48:"Unconfirmed: games.gg reads 4.0 accuracy and 7.9 handling.",
 w54:"IGN says it can't be bought until you get gold on every shooting range.",
 w55:"Numbers from IGN and gta6info only.",
 w56:"Its price is disputed.",
};
const gbGuns = () => WDB.filter(w => !/knife|throw/.test(w[2]) && (w[0] !== "w46" || st.ch >= 2));
/* special versions in the builder: a made-up WDB-style row from WVST (data/weapons.js), with the shop gun's id at [12] */
const gbSpecPrice = v => v[3] === "s" ? ((v[4].match(/\$[\d,]+/) || [])[0] || "") : "";
const gbRow = id => { if (!/^uv\d+$/.test(id || "")) return WDB.find(x => x[0] === id); const v = WUNQ.find(x => x[0] === id), s = WVST[id]; if (!v || !s || !wvOk(v)) return null; const b = WDB.find(x => x[0] === v[2]); if (!b) return null; const pr = gbSpecPrice(v); return [id, v[1], b[2], "Special version of the " + b[1], b[4], s[0], s[1], s[2], s[3] || b[8], pr ? "about " + pr : "Free once found", "", b[11], b[0]]; };
const gbBase = w => w[12] ? WDB.find(x => x[0] === w[12]) : w;
const gbSpecs = wid => WUNQ.filter(v => v[2] === wid && WVST[v[0]] && wvOk(v));
/* 18 Dec 2026 (Emma: "improve the ... gun builder"): parts MetaForge lists in a gun's own Modify menu (WMENU, data/weapons.js) join that gun's kit.
   Names we already have reuse their part; new names become parts with no published effect (one source). Magazine sizes fill GMAG where we had none. */
const GMF = {};
if (typeof WMENU !== "undefined") { const nk = t => t.toLowerCase().replace(/(\d)x\b/g, "$1").replace(/inch/g, "").replace(/[^a-z0-9]/g, ""), GS = {barrels:"barrel", foregrips:"fgrip", grips:"grip", handguards:"hguard", "iron-sights":"optic", optics:"optic", lights:"light", magazines:"mag", stocks:"stock", "muzzles-and-suppressors":"muzzle", triggers:"trig"}, bare = t => nk(t.replace(/\(.*\)/, "").replace(/\b(barrel|handguard|foregrip|pistol grip|grip|light|stock|iron sights?)\b/gi, ""));
  Object.keys(WMENU).forEach(wid => { const w = WDB.find(x => x[0] === wid); if (!w) return; const k = {}, mags = [];
    WMENU[wid].forEach((r, j) => { if (r[0] === "other") return;
      if (r[0] === "mag") { const n = parseInt(r[1]); if (n && n !== w[8]) mags.push([n, r[2] > 0 ? r[2] : 0]); return; }
      if (/\bStandard\b/.test(r[1]) || r[2] === 0) return; /* the standard part is the one fitted; 0 means listed as fitted */
      let key = Object.keys(GPART).find(g => GPART[g][0] === r[0] && (nk(GPART[g][1]) === nk(r[1]) || bare(GPART[g][1]) === bare(r[1])));
      if (!key) { const gg = typeof WGG !== "undefined" && WGG.find(g => GS[g[0]] === r[0] && bare(g[1]) === bare(r[1])); key = "mf" + wid + "x" + j; GPART[key] = [r[0], r[1], r[2] > 0 ? r[2] : gg && gg[2] || 0, 0, 0, 0, gg ? 0 : 0, /suppress/i.test(r[1]) ? "quiet" : gg ? "two guides list it; effect not published" : "effect not published (one guide)"]; }
      (k[r[0]] = k[r[0]] || []).push(key); });
    if (mags.length) { k.mag = 1; if (!GMAG[wid]) GMAG[wid] = mags; }
    if (Object.keys(k).length) GMF[wid] = k; }); }
const gbKit0 = w => {
  if (!w || w[12] || w[0] === "w46" || /revolver|lmg|launcher|knife/.test(w[2]) || (w[2] === "shotgun" && w[8] <= 2)) return {kit:{}, sure:1};
  if (GKIT[w[0]]) return {kit:GKIT[w[0]], sure:1};
  const k = {}; (GKIT_CLS[w[2]] || []).forEach(s => { k[s] = s === "mag" ? 1 : GALL(s); }); return {kit:k, sure:0};
};
const gbKit = w => { const r = gbKit0(w), m = !w || w[12] || w[0] === "w46" ? null : GMF[w[0]]; if (!m) return r; const k = Object.assign({}, r.kit);
  Object.keys(m).forEach(sl => { k[sl] = sl === "mag" ? 1 : [...new Set([...(Array.isArray(k[sl]) ? k[sl] : []), ...m[sl]])]; }); return {kit:k, sure:r.sure, mf:1}; };
const gbMags = w => GMAG[w[0]] || [[0, 0]];
const gbPrice = (w, k) => (GPRICE[w[0]] || {})[k] || GPART[k][2];
const gbState = () => { const g = st.gb; if (!g || !Array.isArray(g.b) || !g.b.length) st.gb = {cur:0, b:[{w:"w21", p:{}}]}; st.gb.b.forEach(b => { if (!gbRow(b.w)) { const v = WUNQ.find(x => x[0] === b.w); b.w = v && v[2] ? v[2] : "w21"; } b.p = b.p || {}; }); if (!(st.gb.cur < st.gb.b.length)) st.gb.cur = 0; return st.gb; };
const gbCalc = b => {
  const w = gbRow(b.w), s = [w[4], w[5], w[6], w[7]], kit = gbKit(w).kit; let cost = parseInt(String(w[9]).replace(/[^0-9]/g, "")) || 0, mag = w[8], magQ = false, quiet = w[12] ? /suppress/i.test((WUNQ.find(x => x[0] === w[0]) || [])[4] || "") : false, guess = w[12] ? (WVST[w[0]] || [])[4] !== 2 : false; const parts = w[12] ? ["Parts fitted, can't be changed"] : [];
  Object.keys(b.p).forEach(sl => { const v = b.p[sl]; if (!v || !kit[sl]) return;
    if (sl === "mag") { const m = gbMags(w)[+v.slice(1)]; if (!m) return; if (m[0]) mag = m[0]; else magQ = true; cost += m[1]; parts.push(m[0] ? m[0] + "-round magazine" : "Extended magazine"); return; }
    const p = GPART[v]; if (!p || !kit[sl].includes(v)) return; s[1] += p[3]; s[2] += p[4]; s[3] += p[5]; cost += gbPrice(w, v); parts.push(p[1]); if (p[7] === "quiet") quiet = true; if (p[6] < 2) guess = true; });
  return {w, s:s.map((v, i) => i && v ? Math.max(0, Math.min(10, Math.round(v * 10) / 10)) : v), mag, magQ:magQ || (!!w[12] && !(WVST[w[0]] || [])[3]), cost, parts, quiet, guess};
};
const gbFmt = d => d ? (d > 0 ? "+" : "−") + Math.abs(d).toFixed(1) : "";
const gbEff = p => [[p[3], "acc"], [p[4], "hand"], [p[5], "range"]].filter(x => x[0]).map(x => gbFmt(x[0]) + " " + x[1]).join(", ");
const gbBar = (lab, base, v) => { const d = Math.round((v - base) * 10) / 10; return `<div class="gbs"><span>${lab}</span><i><b style="width:${Math.min(100, v * 10)}%"></b>${d ? `<u style="left:${Math.min(100, base * 10)}%"></u>` : ""}</i><em>${v ? v.toFixed(1) : "–"}${d ? ` <small class="${d > 0 ? "up" : "dn"}">${gbFmt(d)}</small>` : ""}</em></div>`; };
/* presets: pick, per slot, the part that helps the chosen stat most (largest magazine always, as it costs no stats) */
const gbAuto = (b, mode) => {
  const w = gbRow(b.w), kit = gbKit(w).kit; b.p = {};
  if (mode === "clear") return;
  const idx = {acc:3, hand:4, range:5, quiet:3}[mode];
  Object.keys(kit).forEach(sl => {
    if (sl === "mag") { const ms = gbMags(w); let bi = 0; ms.forEach((m, i) => { if (m[0] > ms[bi][0]) bi = i; }); if (ms[bi][0] > w[8] || !ms[bi][0]) b.p.mag = "m" + bi; return; }
    let best = null, bv = 0; kit[sl].forEach(k => { const p = GPART[k]; if (mode === "quiet" && sl === "muzzle" && p[7] !== "quiet") return; const v = p[idx] + 0.01 * (p[3] + p[4] + p[5]) - gbPrice(w, k) / 1e6; if (v > bv || (mode === "quiet" && sl === "muzzle" && !best)) { best = k; bv = v; } }); if (best) b.p[sl] = best; });
};
const gbPick = (b, i) => { const c = gbCalc(b), w = c.w, kg = gbKit(w), kit = kg.kit, slots = GSLOT.filter(s => kit[s[0]]);
  const sel = (sl, opts) => `<label class="gbp"><span>${sl[1]}</span><select data-gbp="${sl[0]}"><option value="">None</option>${opts}</select></label>`;
  const rows = slots.map(sl => sl[0] === "mag" ? sel(sl, gbMags(w).map((m, j) => `<option value="m${j}"${b.p.mag === "m" + j ? " selected" : ""}>${m[0] ? m[0] + " rounds" : "Extended (size not published)"}${m[1] ? " · $" + m[1].toLocaleString("en-GB") : ""}</option>`).join("")) : sel(sl, kit[sl[0]].map(k => { const p = GPART[k], e = gbEff(p); return `<option value="${k}"${b.p[sl[0]] === k ? " selected" : ""}>${p[1]} · ${gbPrice(w, k) ? "$" + gbPrice(w, k).toLocaleString("en-GB") : "price not listed"}${e ? " · " + e : p[7] && p[7] !== "quiet" ? " · " + p[7] : " · no stat change listed"}${p[6] === 1 ? " (one guide)" : ""}</option>`; }).join(""))).join("");
  const bw = gbBase(w), sp = gbSpecs(bw[0]), vs = WVST[w[0]] || [];
  const opts = (sp.length ? `<optgroup label="Special versions of the ${bw[1]} (no parts)">${sp.map(v => `<option value="${v[0]}"${v[0] === w[0] ? " selected" : ""}>${v[1]}</option>`).join("")}</optgroup>` : "") + WCLS.filter(c => !/knife|throw/.test(c[0])).map(c => { const l = gbGuns().filter(x => x[2] === c[0]); return l.length ? `<optgroup label="${c[1]}">${l.map(x => `<option value="${x[0]}"${x[0] === w[0] ? " selected" : ""}>${x[1]}</option>`).join("")}</optgroup>` : ""; }).join("");
  return `<div class="it gbc"><div class="dbtop">${w[12] ? silo(w[2], w[0], ...wvPics(bw)) : silo(w[2], ...wvPics(w))}<div><b>${w[1]}</b><small>${wArm(w[0]) ? wArm(w[0]) + " · " : ""}${w[3]} · ${w[11] || ""}</small>${wBalLine(w[0]) || wBalLine(w[12] || "")}</div></div>
  <label class="gbp gbg"><span>Gun</span><select data-gbg>${opts}</select></label>
  <div class="sbs">${gbBar("Damage", bw[4], c.s[0])}${gbBar("Accuracy", bw[5], c.s[1])}${gbBar("Handling", bw[6], c.s[2])}${gbBar("Range", bw[7], c.s[3])}</div>
  <p class="gbm"><b>${c.mag ? c.mag : "–"}${c.magQ ? (c.w[12] ? "?" : "+") : ""}</b> rounds${c.quiet ? ' · <span class="bd g">Suppressed</span>' : ""} · <b>${w[12] ? (c.cost ? "about $" + c.cost.toLocaleString("en-GB") : "free once found") : "about $" + c.cost.toLocaleString("en-GB") + "</b> with parts<b>"}</b></p>
  ${w[12] ? `<p class="note">The small marks on the bars show the stock ${bw[1]}. ${vs[4] === 2 ? "Two guides agree on these numbers." : vs[4] === 1 ? "Only one guide lists these numbers so far." : "Guides disagree on these numbers."}${vs[5] ? " " + vs[5] : ""}</p>` : ""}
  ${GNOTE[w[0]] ? `<p class="note">${GNOTE[w[0]]}</p>` : ""}
  ${/\$/.test(w[9]) ? `<p class="note">${wStock(w)}</p>` : ""}
  ${slots.length ? `<div class="dbbar gbx"><span>Quick build</span><button data-gbx="acc">Most accurate</button><button data-gbx="hand">Best handling</button><button data-gbx="range">Longest range</button>${kit.muzzle && kit.muzzle.some(k => GPART[k][7] === "quiet") ? '<button data-gbx="quiet">Quiet</button>' : ""}<button data-gbx="clear">No parts</button></div>
  <div class="gbps">${rows}</div>${kg.sure ? "" : `<p class="note">No guide has listed this gun's own parts yet${kg.mf ? " apart from the ones MetaForge names (marked \"effect not published\")" : ""}, so the rest are the usual ones for its class. Check the Modify menu before you go.</p>`}${kg.mf && kg.sure ? `<p class="note">Parts marked "effect not published" are named in this gun's menu by MetaForge (one source).</p>` : ""}` : `<p class="note">${w[12] ? "Special versions come with their parts already fitted and can't be modified, so these numbers are final. Damage is always the same as the shop gun." : w[0] === "w46" ? "This one can't take parts." : /revolver/.test(w[2]) ? "Revolvers take few parts, and no guide has listed them yet." : "No parts for this gun have been listed yet."}</p>`}
  </div>`; };
/* the build on screen against the stock shop gun and every special version of it you can get at your chapter */
const gbVs = (c, cs, cur) => { const bw = gbBase(c.w), sp = gbSpecs(bw[0]); if (!sp.length) return "";
  const me = c.w[12] ? "This special" : c.parts.length ? "Your build" + (c.guess || !gbKit(c.w).sure ? " <small>estimate</small>" : "") : "Your stock gun";
  const rows = [[me, c.s[1], c.s[2], c.s[3], c.mag, c.quiet, "", 1]];
  (cs || []).forEach((o, i) => { if (i !== cur && o.w[0] === bw[0] && o.parts.length) rows.push([`Build ${i + 1}` + (o.guess || !gbKit(o.w).sure ? " <small>estimate</small>" : ""), o.s[1], o.s[2], o.s[3], o.mag, o.quiet, "", 0]); });
  if (c.w[12] || c.parts.length) rows.push(["Stock " + bw[1], bw[5], bw[6], bw[7], bw[8], false, "", 0]);
  sp.filter(v => v[0] !== c.w[0]).forEach(v => { const x = WVST[v[0]], q = /suppress/i.test(v[4]); rows.push([v[1], x[0], x[1], x[2], x[3], q, v[0], 0, x[4]]); });
  const top = i => Math.max(...rows.map(r => r[i] || 0)), T = [1, 2, 3, 4].map(top);
  const cell = (r, i) => `<td class="${r[i] && r[i] === T[i - 1] && rows.some(o => (o[i] || 0) !== r[i]) ? "best" : ""}">${i === 4 ? (r[4] || "–") : r[i].toFixed(1)}</td>`;
  return `<div class="gh"><i class="dot t"></i><b>${c.w[12] ? "Against the shop gun and other specials" : "Your build against the special versions"}</b></div><p class="note">Damage is the same on all of them. Specials can't take parts, so a shop ${bw[1]} with the right parts can beat one on the stat you care about. Tap a special to add it as a build.</p><div class="gbtw"><table class="gbtab gbvs"><thead><tr><th></th><th>Acc</th><th>Hand</th><th>Range</th><th>Rounds</th></tr></thead><tbody>${rows.map(r => `<tr class="${r[7] ? "me" : ""}"><th>${r[6] ? `<button class="lnk" data-gbv="${r[6]}">${r[0]}</button>${r[8] === 1 ? ' <small>one guide</small>' : r[8] === 0 ? ' <small>guides differ</small>' : ""}` : r[0]}${r[5] ? ' <small>suppressed</small>' : ""}</th>${[1, 2, 3, 4].map(i => cell(r, i)).join("")}</tr>`).join("")}</tbody></table></div>`; };
const gbBest = () => { const L = gbGuns(), S = [["Damage", 4], ["Accuracy", 5], ["Handling", 6], ["Range", 7]];
  return WCLS.filter(c => !/knife|throw/.test(c[0])).map(c => { const l = L.filter(x => x[2] === c[0]); if (!l.length) return ""; return `<div class="gbb"><b>${c[1]}</b>${S.map(s => { const top = Math.max(...l.map(x => x[s[1]])), who = l.filter(x => x[s[1]] === top); if (l.length > 2 && who.length === l.length) return `<div><span>${s[0]}</span><em>${top.toFixed(1)}</em> all the same</div>`; if (who.length > 3) return `<div><span>${s[0]}</span><em>${top.toFixed(1)}</em> ${who.length} guns tie</div>`; return `<div><span>${s[0]}</span><em>${top.toFixed(1)}</em> ${who.map(x => `<button class="lnk" data-gbw="${x[0]}">${x[1]}</button>`).join(", ")}</div>`; }).join("")}</div>`; }).join(""); };
const renderGB = () => {
  const g = gbState(), cs = g.b.map(gbCalc);
  let h = `<p class="note">Pick a gun and its parts to see the ratings change. Compare up to three.</p><details class="find"><summary>About these numbers</summary><p>Damage never changes with parts. Parts marked "one guide" and guns marked unconfirmed come from a single source.</p></details>`;
  h += `<div class="dbbar gbt">${g.b.map((b, i) => `<button data-gbt="${i}" class="${i === g.cur ? "on" : ""}">Build ${i + 1}</button>`).join("")}${g.b.length < 3 ? '<button data-gbadd>+ Add</button>' : ""}${g.b.length > 1 ? `<button data-gbdel aria-label="Remove build ${g.cur + 1}">Remove</button>` : ""}</div>`;
  h += gbPick(g.b[g.cur], g.cur) + gbVs(cs[g.cur], cs, g.cur);
  if (g.b.length > 1) { const R = [["Damage", c => c.s[0]], ["Accuracy", c => c.s[1]], ["Handling", c => c.s[2]], ["Range", c => c.s[3]], ["Rounds", c => c.mag], ["Cost", c => -c.cost]];
    h += `<div class="gh"><i class="dot t"></i><b>Compare</b></div><div class="gbtw"><table class="gbtab"><thead><tr><th></th>${cs.map((c, i) => `<th><button class="lnk" data-gbt="${i}">Build ${i + 1}</button><small>${c.w[1]}</small></th>`).join("")}</tr></thead><tbody>${R.map(r => { const vs = cs.map(r[1]), top = Math.max(...vs); return `<tr><th>${r[0]}</th>${cs.map((c, i) => `<td class="${vs[i] === top && vs.some(v => v !== top) ? "best" : ""}">${r[0] === "Cost" ? (c.w[12] && !c.cost ? "Free" : "$" + c.cost.toLocaleString("en-GB")) : r[0] === "Rounds" ? c.mag + (c.magQ ? "+" : "") : vs[i] ? vs[i].toFixed(1) : "–"}</td>`).join("")}</tr>`; }).join("")}<tr><th>Parts</th>${cs.map(c => `<td class="gbpl">${c.parts.length ? c.parts.join(", ") : "None"}${c.quiet ? "<br><b>Suppressed</b>" : ""}</td>`).join("")}</tr></tbody></table></div>`; }
  h += `<details class="find"><summary>Best gun in each class</summary><p class="note">Stock shop ratings. Tap a name to put it in this build.</p>${gbBest()}</details>`;
  h += `<details class="find"><summary>How parts work</summary><p>Fit parts at any Ammu-Nation counter: Modify on a gun you've bought. You see the change before you pay, and swapping back to a part you've already bought is free.</p><p>Unique variants (special versions), Ultimate Edition guns and guns you pick up can't take parts. A special comes with its parts already fitted, which is why its numbers differ from the shop gun; its damage never changes. Pick one from the top of the Gun list to put it side by side with your build.</p><p>Jason and Lucia each keep their own parts and ammo, so buy for the one you play.</p><p>Suppressors and lights come off anywhere; everything else is changed at the counter. Buying more guns unlocks more parts.</p><p>A suppressor makes shots nearly silent, so people nearby don't all turn on you after the first round. Any optic lets you aim down the sight (press R3 while aiming).</p></details>`;
  return h;
};
/* ===== Car builder: pick a vehicle and its mod-shop upgrades, watch the five garage ratings move, compare up to three.
   Data in data/shops.js (VSLOT, VPART, VKIT, VEFF, VSHOPC, VSHOPV). Most numbers were read on Jason's Ganado. ===== */
const cbCars = () => VDB.filter(v => v[2] !== "air" && v[2] !== "service" && !/^Bicycle/.test(v[3]));
const cbKit = v => { if (!v || v[2] === "boat") return {kit:{}, sure:1}; if (VKIT[v[0]]) return {kit:VKIT[v[0]], sure:1}; return {kit:VKIT_CLS[v[2] === "bike" ? "bike" : "car"], sure:0}; };
const cbOK = k => !(VPART[k][9] === "ue" && st.noUE);
const cbEffOf = (v, k) => { const o = (VEFF[v[0]] || {})[k], p = VPART[k]; return o ? {d:o, sure:1, own:1} : {d:[p[3], p[4], p[5], p[6]], sure:p[7], own:v[0] === "d24"}; };
const cbState = () => { const g = st.cb; if (!g || !Array.isArray(g.b) || !g.b.length) st.cb = {cur:0, b:[{v:"d24", p:{}}]}; st.cb.b.forEach(b => { if (!VDB.find(v => v[0] === b.v)) b.v = "d24"; b.p = b.p || {}; if (!cbCars().find(v => v[0] === b.v)) b.v = "d24"; }); if (!(st.cb.cur < st.cb.b.length)) st.cb.cur = 0; return st.cb; };
const cbCalc = b => { const v = VDB.find(x => x[0] === b.v), kit = cbKit(v).kit, s = [v[4], v[5], v[6], v[7], v[8]]; let cost = 0, costQ = false, guess = false; const parts = [];
  Object.keys(b.p).forEach(sl => { const k = b.p[sl]; if (!kit[sl] || !kit[sl].includes(k) || !cbOK(k)) return; const p = VPART[k], e = cbEffOf(v, k); if (s[0]) e.d.forEach((d, i) => s[i] += d); cost += p[2]; if (!p[2] && p[9] !== "ue") costQ = true; if (e.sure < 2 || !e.own) guess = true; parts.push(p[1]); });
  /* top speed: the stock figure (VSPX) plus the percentages gameta measured on the Sultan for each engine stage and transmission level (an estimate for other cars) */
  const pf = typeof VSPX !== "undefined" && VSPX[v[0]], pct = (b.p.engine ? {e1:4, e2:8, e3:12, e4:16}[b.p.engine] || 0 : 0) + (b.p.trans ? {t2:2, t3:4}[b.p.trans] || 0 : 0);
  return {v, s:s.map(x => x ? Math.max(0, Math.min(10, Math.round(x * 10) / 10)) : 0), cost, costQ, parts, guess, ts:pf && pf[0] ? pf[0] : 0, ts2:pf && pf[0] ? pf[0] * (1 + pct / 100) : 0, pf}; };
const cbEff = (v, k) => { const e = cbEffOf(v, k).d; return [[e[0], "speed"], [e[1], "accel"], [e[2], "road"], [e[3], "off-road"]].filter(x => x[0]).map(x => gbFmt(x[0]) + " " + x[1]).join(", "); };
const cbAuto = (b, mode) => { const v = VDB.find(x => x[0] === b.v), kit = cbKit(v).kit; b.p = {}; if (mode === "clear") return;
  const W = {road:[1, 1, 2, 0], off:[0, 0.5, -0.2, 2], speed:[2, 1, 0.2, 0]}[mode];
  Object.keys(kit).forEach(sl => { let best = null, bv = 0; kit[sl].filter(cbOK).forEach(k => { const e = cbEffOf(v, k).d, sc = e.reduce((a, d, i) => a + d * W[i], 0) - VPART[k][2] / 1e6; if (sc > bv) { best = k; bv = sc; } }); if (best) b.p[sl] = best; }); };
const cbShops = v => (VSHOPV[v[0]] || (VINFO[v[0]] && VSPEC[VINFO[v[0]][3]]) || VSHOPC[v[2]] || []).map(id => MODS.find(m => m[0] === id)).filter(Boolean);
const cbPNS = v => { const r = (cbShops(v)[0] || [])[5]; return PNS.filter(p => p[4] === r).slice(0, 2); };
const cbPick = b => { const c = cbCalc(b), v = c.v, kg = cbKit(v), kit = kg.kit, slots = VSLOT.filter(s => kit[s[0]] && kit[s[0]].some(cbOK)), has = v[4];
  const rows = slots.map(sl => `<label class="gbp"><span>${sl[1]}</span><select data-cbp="${sl[0]}"><option value="">Stock</option>${kit[sl[0]].filter(cbOK).map(k => { const p = VPART[k], e = cbEff(v, k), ef = cbEffOf(v, k); return `<option value="${k}"${b.p[sl[0]] === k ? " selected" : ""}>${p[1]}${p[2] ? " · $" + p[2].toLocaleString("en-GB") : p[9] === "ue" ? " · free" : " · price not listed"}${e ? " · " + e : " · no stat change listed"}${e && ef.sure < 2 ? " (one guide)" : ""}</option>`; }).join("")}</select></label>`).join("");
  const opts = VCLS.map(cl => { const l = cbCars().filter(x => x[2] === cl[0]); return l.length ? `<optgroup label="${cl[1]}">${l.map(x => `<option value="${x[0]}"${x[0] === v[0] ? " selected" : ""}>${x[1]}</option>`).join("")}</optgroup>` : ""; }).join("");
  const notes = slots.map(sl => kit[sl[0]].filter(cbOK).map(k => VPART[k]).filter(p => p[8] && b.p[sl[0]] && VPART[b.p[sl[0]]] === p).map(p => `${p[1]}: ${p[8]}.`)).flat();
  const shops = cbShops(v), pns = cbPNS(v);
  return `<div class="it gbc"><div class="dbtop">${silo(v[2], v[0], v[9])}<div><b>${v[1]}</b><small>${v[3]}</small></div></div>
  <label class="gbp gbg"><span>Vehicle</span><select data-cbg>${opts}</select></label>
  ${has ? `<div class="sbs">${gbBar("Speed", v[4], c.s[0])}${gbBar("Acceleration", v[5], c.s[1])}${gbBar("Road", v[6], c.s[2])}${gbBar("Off-road", v[7], c.s[3])}${gbBar("Strength", v[8], c.s[4])}</div>` : v[2] === "boat" ? "" : '<p class="note">No guide has published this one\'s garage ratings yet, so only the parts and prices change below.</p>'}
  ${c.pf ? `<p class="gbm">${c.ts ? `Top speed <b>${Math.round(c.ts2 / 1.609)} mph</b>${c.ts2 > c.ts ? ` <small class="up">+${Math.round((c.ts2 - c.ts) / 1.609)} mph, estimate</small>` : ""}` : ""}${c.pf[1] ? ` · 0–60 in <b>${c.pf[1]} s</b> stock` : ""}${c.pf[3] ? ` · stops from 60 in ${c.pf[3]} m` : ""}${c.pf[7] ? ` · ${DRV[c.pf[7]]}${c.pf[8] ? ", " + c.pf[8] + " gears" : ""}` : ""}</p>` : ""}
  ${vModLine(v[0]) ? `<p class="note">${vModLine(v[0])}.</p>` : ""}${typeof VSOB !== "undefined" && VSOB[v[0]] ? `<p class="note">Standout version of the ${vNm(VSOB[v[0]])}.</p>` : ""}
  ${slots.length ? `<p class="gbm"><b>about $${c.cost.toLocaleString("en-GB")}${c.costQ ? "+" : ""}</b> in upgrades${c.guess && c.parts.length ? ' · <span class="bd">some numbers unconfirmed</span>' : ""}</p>${notes.length ? `<p class="note">${notes.join(" ")}</p>` : ""}
  <div class="dbbar gbx"><span>Quick build</span><button data-cbx="speed">Fastest</button><button data-cbx="road">Best on roads</button><button data-cbx="off">Best off-road</button><button data-cbx="clear">Stock</button></div>
  <div class="gbps">${rows}</div>${kg.sure ? (v[0] === "d24" ? "" : `<p class="note">Parts seen on this car by a guide. Stat changes are the Ganado's unless marked, so they may differ a little.</p>`) : `<p class="note">No guide has listed this ${v[2] === "bike" ? "bike" : "car"}'s own upgrades yet, so these are the usual ones, with the changes measured on Jason's Ganado. Check the shop menu: options vary by car and some only open later in the story.</p>`}` : `<p class="note">Boats can't be kept, registered or modded, so use one while you have it.</p>`}
  ${typeof VINFO !== "undefined" && VINFO[v[0]] ? (v[9] ? `<div class="jls">${jl(v[9], "t")}</div>` : "") + vKeep(v) : `${v[9] || shops.length ? `<div class="cal t"><b>${v[2] === "boat" ? "Where to find one" : "Where to get and mod one"}</b><div class="jls">${v[9] ? jl(v[9], "t") : ""}${shops.map(m => `<button class="jl t" data-pin="${m[0]}">${m[1]} · map</button>`).join("")}</div></div>` : ""}
  ${vRegNote(v)}${v[2] !== "boat" ? `<p class="note">You can't buy cars in story mode: take one, then register it to keep it. No tracker: <button class="lnk" data-pin="f4">Moses' garage</button> or any Pay 'n' Spray. Standard tracker: Pay 'n' Spray from Chapter 3. Advanced tracker: later in the story.${pns.length ? ` Near the shop: ${pns.map(p => `<button class="lnk" data-pin="${p[0]}">${p[1]}</button>`).join(", ")}.` : ""}</p>` : ""}`}
  </div>`; };
const renderCB = () => { const g = cbState(), cs = g.b.map(cbCalc);
  let h = `<p class="note">Pick a vehicle and its upgrades to see the ratings change. Compare up to three.</p><details class="find"><summary>About these numbers</summary><p>Most numbers were read on Jason's '70 Ganado by guides; ones marked "one guide" come from a single source. Stock top speeds and times are MetaForge's tests (one source); the top speed with engine and transmission upgrades is an estimate from the Sultan's measured gains.</p></details>`;
  h += `<div class="dbbar gbt">${g.b.map((b, i) => `<button data-cbt="${i}" class="${i === g.cur ? "on" : ""}">Build ${i + 1}</button>`).join("")}${g.b.length < 3 ? '<button data-cbadd>+ Add</button>' : ""}${g.b.length > 1 ? `<button data-cbdel aria-label="Remove build ${g.cur + 1}">Remove</button>` : ""}</div>`;
  h += cbPick(g.b[g.cur]);
  if (g.b.length > 1) { const R = [["Speed", c => c.s[0]], ["Acceleration", c => c.s[1]], ["Road", c => c.s[2]], ["Off-road", c => c.s[3]], ["Strength", c => c.s[4]], ["Top speed (mph)", c => c.ts2 ? Math.round(c.ts2 / 1.609) : 0], ["0–60 stock (s)", c => c.pf && c.pf[1] ? -c.pf[1] : 0], ["Cost", c => -c.cost]];
    h += `<div class="gh"><i class="dot t"></i><b>Compare</b></div><div class="gbtw"><table class="gbtab"><thead><tr><th></th>${cs.map((c, i) => `<th><button class="lnk" data-cbt="${i}">Build ${i + 1}</button><small>${c.v[1]}</small></th>`).join("")}</tr></thead><tbody>${R.map(r => { const vs = cs.map(r[1]), top = r[0] === "Cost" ? Math.max(...vs) : Math.max(...vs.filter(x => x), -1e9); return `<tr><th>${r[0]}</th>${cs.map((c, i) => `<td class="${vs[i] === top && vs.some(x => x !== top) ? "best" : ""}">${r[0] === "Cost" ? "$" + c.cost.toLocaleString("en-GB") + (c.costQ ? "+" : "") : !vs[i] ? "–" : /mph/.test(r[0]) ? vs[i] : /0–60/.test(r[0]) ? (-vs[i]).toFixed(2) : vs[i].toFixed(1)}</td>`).join("")}</tr>`; }).join("")}<tr><th>Upgrades</th>${cs.map(c => `<td class="gbpl">${c.parts.length ? c.parts.join(", ") : "Stock"}</td>`).join("")}</tr></tbody></table></div>`; }
  h += vanMod(cbState().b[cbState().cur] && (VDB.find(v => v[0] === cbState().b[cbState().cur].v) || [])[2] === "van");
  h += `<details class="find"><summary>Which mod shop for which car</summary>${MODS.map(m => `<p><button class="lnk" data-pin="${m[0]}">${m[1]}</button>: ${m[2]}. ${m[6]}.${m[7] && !st.noUE ? " Ultimate Edition." : ""}</p>`).join("")}</details>`;
  if (typeof MODMENU !== "undefined") h += `<details class="find"><summary>Everything in the mod shop menu, with prices</summary><p class="note">Tabs run Pro Builds, Cosmetics, Bodywork, Performance, Wheels and Interior (L1 and R1 move between them). Every change previews the ratings before you pay. Prices are what guides saw on one car.</p>${[...new Set(MODMENU.map(r => r[0]))].map(t => `<h4 class="mmh">${t}</h4>` + MODMENU.filter(r => r[0] === t).map(r => `<p class="mmr"><b>${r[1]}</b>: ${r[2]}${r[3] ? ` <span class="mmp">${r[3]}</span>` : ""}${r[4] ? ' <span class="unc tm" title="one source">One report</span>' : ""}</p>`).join("")).join("")}${modStyles()}</details>`;
  h += `<details class="find"><summary>How upgrades work</summary><p>Drive into a mod shop's garage to open its menu. The Performance tab has engine, intakes, transmission and boost (nitrous on older cars, turbo or supercharger on modern ones). Wheel kits hold the suspension: lowered is better on roads, raised is better off-road.</p><p>Every shop does performance parts, but each specialises in one type of car for looks and Pro builds. Driving that type shows the matching shop on the map, and more options open as the story goes on.</p><p>A Pro build is a ready-made set of parts, so it may replace some of the ones picked here; the shop menu shows the true total before you pay.</p><p>Exhausts mostly change the sound, and a few spoilers help handling on some cars. Nothing listed so far changes Strength.</p><p>Pay 'n' Spray only resprays and registers; it doesn't sell upgrades. Garages won't let you in during a police chase.</p></details>`;
  return h; };

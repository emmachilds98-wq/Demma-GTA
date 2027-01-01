/* js/quest.js: a quest's walkthrough on the map (1 Jan 2027, Emma: "improve efficiency of linking quests and things we have with detailed pins").
   Tapping any place in a walkthrough opens the map on that stop, with every stop numbered, the step's words and photo on the card, Previous and Next, and a way
   back to the same step in the guide. Pins on the map say which quests use them (qmHere). Stops come from qmStops in js/cards.js. Saves nothing. */
let qmRet = null, qmCur = null;
const qmCid = id => typeof WALK !== "undefined" && WALK[id] ? id : CHID(id) || id;
const qmNm = id => String(nameOf(qmCid(id)) || id).replace(/<[^>]*>/g, "");
const qmOk = id => { const c = qmCid(id); return (newCh(c) || 1) <= (st.ch || 1); };
const qmDraw = (id, k) => { const S = qmStops(id); if (!LM || !S.length) return; mapHiX(); hiId = "qm:" + id; LHi = L.layerGroup().addTo(LM);
  const at = {}; S.forEach((s, i) => { const ll = g2ll(s.g[0], s.g[1]), on = i === k, h = s.g[0] + "," + s.g[1], n = at[h] = (at[h] || 0) + 1; if (n > 1 && !on) return; /* a place she comes back to has one marker, the stop she's on */
    if (on && s.g[2]) L.circle(ll, {radius:s.g[2] / 16, weight:1.5, dashArray:"5 5", color:"#ff2e88", fillOpacity:.1, interactive:false}).addTo(LHi);
    L.marker(ll, {icon:L.divIcon({className:"", html:`<div class="qn${on ? " on" : ""}">${i + 1}</div>`, iconSize:on ? [40, 40] : [30, 30]}), zIndexOffset:on ? 4000 : 3000, keyboard:false, title:`Stop ${i + 1}${s.lab ? ": " + s.lab : ""}`}).on("click", () => qmGo(id, i)).addTo(LHi); });
  $("#lmap").classList.add("hion"); $("#hiBarT").textContent = `${qmNm(id)}: stop ${k + 1} of ${S.length}`; $("#hiBar").hidden = false; };
/* no photo of its own: the nearest spot photos, so there is still something to match to the screen */
const qmNear = g => lookPts().map(x => ({x, d:Math.hypot(x.g[0] - g[0], x.g[1] - g[1])})).filter(y => y.d <= 90).sort((a, b) => a.d - b.d).slice(0, 2);
const qmSheet = (id, k) => { const S = qmStops(id), s = S[k], gid = gGid(id), P = s.L.filter(x => x[2]).slice(0, 4).map(x => ({i:(OFF[gid] || []).indexOf(oimg(x[2])), u:oimg(x[2]), c:x[3]})).filter(p => p.i >= 0), N = P.length ? [] : qmNear(s.g), pn = String(s.part || "").replace(/<[^>]*>/g, "");
  $("#mapFS").hidden = true; const sh = $("#pinSheet");
  sh.innerHTML = `<div class="ps qms" data-bf="1"><button class="psx" data-pclose aria-label="Close">×</button><small style="color:#ff5dbb">${nEsc(qmNm(id))} · stop ${k + 1} of ${S.length}</small><h3>${nEsc(String(s.lab || (pn && pn !== "Start" ? pn : pn === "Start" ? "Where it starts" : "Step " + s.L[0][0])).replace(/<[^>]*>/g, ""))}</h3>${addrP(s.g[0], s.g[1])}
  ${P.length ? `<div class="lypx${P.length > 1 ? " two" : ""}">${P.map(p => `<button type="button" data-gview="${gid}" data-gi="${p.i}" aria-label="See the picture big: ${nEsc(p.c)}"><img src="${p.u}" alt="${nEsc(p.c)}"></button>`).join("")}</div>` : N.length ? `<div class="lookg qmn">${N.map(y => `<button type="button" class="lookt" ${y.x.at}>${y.x.img}<span><b>${nEsc(y.x.n)}</b><small>${y.d < 25 ? "this spot" : "nearby, " + fmtD(y.d) + " " + lookDir(y.x.g[0] - s.g[0], y.x.g[1] - s.g[1])}</small></span></button>`).join("")}</div>` : ""}
  ${s.L.map(x => `<p class="qmt">${x[0] ? `<b>Step ${x[0]}</b> ` : ""}${x[1]}</p>`).join("")}
  <div class="qmnv"><button type="button" class="ab" data-qm="${nEsc(id)}|${k - 1}"${k ? "" : " disabled"}>‹ Previous</button><button type="button" class="ab pri" data-qm="${nEsc(id)}|${k + 1}"${k < S.length - 1 ? "" : " disabled"}>Next stop ›</button></div>
  <div class="acts"><button type="button" class="ab" data-qmback="${nEsc(id)}|${s.L[0][0]}">Back to the guide</button><button type="button" class="ab" data-wpset="${g2ll(s.g[0], s.g[1]).join(",")}">Set waypoint</button><button type="button" class="ab" data-look="g:${s.g[0]},${s.g[1]}">What it looks like here</button></div>
  <p class="note">${s.g[2] ? `Rough area: within about ${s.g[2]} m.` : "Exact spot."}</p></div>`; sh.hidden = false; sh.scrollTop = 0; ppFill(sh); };
const qmGo = (id, k) => { const S = qmStops(id), s = S[k]; if (!s || !LM) return; qmCur = [id, k]; const ll = g2ll(s.g[0], s.g[1]); LM.setView(ll, Math.max(LM.getZoom(), s.g[2] > 300 ? 2.5 : s.g[2] > 60 ? 3.2 : 4), {animate:false}); qmDraw(id, k); qmSheet(id, k); pinInView(ll); };
const qmOpen = (id, k) => { const pg = $("#itemPg"), here = document.body.dataset.view === "map" && pg.hidden; if (!here) { qmRet = pg.hidden ? null : {h:location.hash, id:ipCur, y:pg.scrollTop}; ipClose(); if ($("#lkSheet")) $("#lkSheet").hidden = true; lyOnly = ""; go("map", true); }
  setTimeout(() => qmGo(id, k), here && LM ? 0 : 300); };
/* quests that use this place, on any exact pin's card: one tap to that stop. Only quests from chapters she has reached */
let qmIx = null; const qmAll = () => qmIx || (qmIx = [].concat(Object.keys(typeof WALK === "undefined" ? {} : WALK), Object.keys(typeof WALKM === "undefined" ? {} : WALKM)).flatMap(id => qmStops(id).map((s, k) => ({id, k, g:s.g})).filter(x => x.g[2] <= 60)));
const qmHere = (g, self) => { const B = {}; qmAll().forEach(x => { const d = Math.hypot(x.g[0] - g[0], x.g[1] - g[1]); if (d > 45 || (B[x.id] && B[x.id].d <= d)) return; B[x.id] = {...x, d}; });
  const A = Object.values(B).filter(x => qmOk(x.id)).sort((a, b) => (qmCid(b.id) === self) - (qmCid(a.id) === self) || a.d - b.d).slice(0, 3);
  return A.length ? `<div class="qmh"><small>Used in</small>${A.map(x => `<button type="button" data-qm="${nEsc(x.id)}|${x.k}"><b>${nEsc(qmNm(x.id))}</b><span>stop ${x.k + 1} ›</span></button>`).join("")}</div>` : ""; };
/* on window, so it runs before the guide page's own "close first" handler, which would forget where she was */
window.addEventListener("click", e => { const t = e.target, halt = () => { e.preventDefault(); e.stopPropagation(); };
  const b = t.closest("[data-qm]"); if (b) { halt(); const j = b.dataset.qm.lastIndexOf("|"); if (!b.disabled) qmOpen(b.dataset.qm.slice(0, j), +b.dataset.qm.slice(j + 1)); return; }
  const r = t.closest("[data-qmback]"); if (r) { halt(); const j = r.dataset.qmback.lastIndexOf("|"), id = r.dataset.qmback.slice(0, j), n = +r.dataset.qmback.slice(j + 1); if (!ipOpen(qmCid(id))) return; $("#pinSheet").hidden = true; const pg = $("#itemPg"), li = pg.querySelector(`.walk [data-qi="${n}"]`);
    if (li) { const d = li.closest("details"); if (d) d.open = true; pg.scrollTop += li.getBoundingClientRect().top - pg.getBoundingClientRect().top - 90; li.classList.add("qmf"); setTimeout(() => li.classList.remove("qmf"), 2500); } return; }
  const w = t.closest(".walk[data-qw] [data-wpt], .walk[data-qw] [data-mplc], .walk[data-qw] [data-qstep]"); if (!w) return; const id = w.closest(".walk").dataset.qw, li = w.closest("[data-qi]"), n = li ? +li.dataset.qi : 0, k = qmStops(id).findIndex(s => s.L.some(x => x[0] === n)); if (k < 0) return; halt(); qmOpen(id, k); }, true);
/* the phone's own Back from the map: the guide comes back open where she left it */
window.addEventListener("popstate", () => setTimeout(() => { const r = qmRet; if (!r || !$("#itemPg").hidden) return; if (location.hash === r.h) { qmRet = null; if (ipOpen(r.id)) $("#itemPg").scrollTop = r.y; } else if (!location.hash.startsWith("#map")) qmRet = null; }, 60));

/* js/home.js: home screen, welcome and first visit, floating Back/Top pill.
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* ===== Home screen (first visit, and the brand button in the top bar): your next mission, areas, shortcuts, then "where are you in the story" lower down ===== */
let wCh = 0, wSel = "", wPick = false, wNm = "";
const wEsc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const WSUB = {KY:"", GR:"Hamlet", PG:"Kelly County", AM:"Millport", LX:"Lummox", LE:"Belville, Waning Sands", VC:""};
const WICO = {now:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>', missions:'<circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6M11 6h9M11 12h9M11 18h9"/>', collect:'<path d="M4 8h16l-1.5 11h-13Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>', secrets:'<path d="M12 3l2.4 5.6L20 9.3l-4.3 3.9 1.2 5.8L12 16.1 7.1 19l1.2-5.8L4 9.3l5.6-.7Z"/>', looks:'<path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/><circle cx="12" cy="8" r="4"/>', play:'<circle cx="12" cy="12" r="8.5"/><path d="M10 8.5v7l5.5-3.5z"/>', tips:'<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.5" cy="13" r=".9"/>'};
const WGO = [["now", "This chapter"], ["missions", "Missions"], ["collect", "Collect"], ["map", "Map"], ["secrets", "Secrets"], ["looks", "Looks"], ["play", "Activities"], ["tips", "Controls"]];
/* things still to do in each area at your chapter (never counts later chapters, ignores the map's own filters) */
const wRegs = () => { const sv = [mapF, mapWho, mapReg, mapUE, mapHideDone, mapDue, mapQ, st.fch], c = {all:{n:0, due:0}};
  try { mapF = {sec:1, enc:1, act:1, col:1, shop:0, car:0, style:0, gop:1}; mapWho = "all"; mapReg = "all"; mapUE = false; mapHideDone = true; mapDue = false; mapQ = ""; st.fch = st.ch;
    mapItems().forEach(i => { [i.r, "all"].forEach(r => { const o = c[r] || (c[r] = {n:0, due:0}); o.n++; if (i.dl && i.dl === st.ch) o.due++; }); }); }
  finally { [mapF, mapWho, mapReg, mapUE, mapHideDone, mapDue, mapQ, st.fch] = sv; }
  return c; };
const areaCards = () => { const rc = wRegs(), base = (MBASE[st.ch] || [])[3], regs = JUMPS.slice().sort((x, y) => (y[0] === base) - (x[0] === base));
  const cnt = o => !o || !o.n ? `<em class="z">Nothing to do here yet</em>` : `<em>${o.n} to do${o.due ? `<span class="wdue">${o.due} before the chapter ends</span>` : ""}</em>`;
  return regs.map(j => `<button type="button" class="wa${j[0] === base ? " base" : ""}" data-warea="${j[0]}">${RPH[j[0]] ? `<img class="pcard" src="${thumb(oimg(RPH[j[0]]))}" alt="" loading="lazy">` : postcard(j[0]).replace("<svg", '<svg preserveAspectRatio="xMidYMid slice"')}<span class="wat"><b>${j[1]}</b>${WSUB[j[0]] ? `<small>${WSUB[j[0]]}</small>` : ""}${j[0] === base ? `<span class="wbase">You're based here</span>` : ""}${cnt(rc[j[0]])}</span></button>`).join("") + `<button type="button" class="wa all" data-warea="all"><span class="wat"><b>Whole map</b><small>All of Leonida</small></span></button>`; };
const areasNow = () => { const el = $("#areasNow"); if (el) el.innerHTML = `<div class="gh"><i class="dot t"></i><b>Areas</b><span class="note">open and not done</span><span class="ghn" id="areasHint"></span></div><div class="wareas">${areaCards()}</div>`; /* 9 Dec 2026 (Emma): one swipeable row; the right edge fades and "Swipe for more" shows while more cards are off screen */
  const r = el && el.querySelector(".wareas"), h = $("#areasHint"); if (!r) return; const n = r.children.length, upd = () => { const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 4; r.classList.toggle("end", end); if (h) h.textContent = end ? `${n} areas` : `${n} areas · swipe →`; }; r.onscroll = upd; requestAnimationFrame(upd); };
document.addEventListener("click", e => { const b = e.target.closest("#areasNow [data-warea]"); if (!b) return; const r = b.dataset.warea; mapReg = r; mfSave(); go("map", true);
  setTimeout(() => { if (!LM) return; const j = JUMPS.find(x => x[0] === r); if (j) LM.setView(g2ll(j[2], j[3]), j[4] + 0.5); else LM.fitBounds([[-9180 / 16, 0], [0, 6600 / 16]]); renderMap(); }, 150); });
let wSpoChg = 0;
/* 11 Dec 2026 (Emma: "make that button appear in the first screen ... at the top if they're restoring"): on first run and on the private site the welcome
   opens with "Bringing your progress over?". It takes a share link (#b=LFG2/LFG1) or a backup code; a link opened on this site lands here already filled in.
   "Check it" only reads it and shows what it holds; nothing is replaced until "Replace with this" is tapped (and a copy of the current state is kept first). */
var wPend = "", wChk = null;
/* 12 Dec 2026 (Emma: "make the restore a bit smaller on first log in and then a welcome to new users and telling them to scroll down"): the block is one folded line
   (open by itself when a link filled it in or a check is showing), then a short welcome that points new users down to the three steps */
const wMoveHtml = () => `<details class="wmove"${wChk || wPend ? " open" : ""}><summary>Bringing your progress over? <small>Paste a link or code</small></summary>${wChk ? `<p class="wps"><b>This holds:</b> ${wChk.t} ticks, Chapter ${wChk.ch}${wChk.n ? `, ${wChk.n} notes` : ""}${wChk.p ? `, ${wChk.p} own pins` : ""}${wChk.r ? `, ${wChk.r} other playthrough${wChk.r === 1 ? "" : "s"}` : ""}. It replaces what's on this device (a copy of that is kept under Backup → Copies on this phone).</p><div class="row"><button class="btn" id="wLoad" type="button">Replace with this</button> <button class="btn ghost" id="wUnchk" type="button">Cancel</button></div>` : `<p class="lead">On the old site open <b>Guide → Backup</b> and tap <b>Move my progress to the private site</b> (or Share progress link, or make a backup code), then paste it here.</p><textarea id="wCode" aria-label="Progress link or backup code">${wEsc(wPend)}</textarea><button class="btn${wPend ? "" : " ghost"}" id="wChk" type="button">Check it</button>`} <span class="msg" id="wMsg"></span></details>`;
const wPeek = async v => { try { const c = await anyCode(v); if (!c || !c.startsWith("LFG1.")) return null; const o = JSON.parse(decodeURIComponent(escape(atob(c.slice(5))))); if (!o || typeof o.done !== "object") return null; const cnt = x => x && typeof x === "object" ? Object.values(x).filter(Boolean).length : 0; return {c, t:cnt(o.done), ch:o.ch || 1, n:cnt(o.notes), p:Array.isArray(o.myPins) ? o.myPins.length : Array.isArray(o.mine) ? o.mine.length : cnt(o.mine) /* 12 Dec 2026: own pins live in st.myPins */, r:Array.isArray(o._runs) ? o._runs.length : 0}; } catch (e) { return null; } };
const wDraw = () => {
  const el = $("#welcome"), pad = st.pad || "ps", mains = ALL.filter(m => m.t === "m"), first = !!st.wNeed;
  const chs = [[0, "Just starting", "Nothing played yet"]].concat([1,2,3,4,5].map(k => [k, "Chapter " + k, k <= (first ? 1 : st.ch || 1) ? CHN[k] : ""])); /* HOME-PLAN #11: a later chapter's title stays hidden until she reaches it */
  const list = wCh && (wPick || first) ? mains.filter(m => m.ch === wCh) : [];
  const nx = nextMain(), ch = st.ch, done = mains.filter(m => st.done[m.id]).length, base = (MBASE[ch] || [])[3];
  const who = nx && {J:"Jason", L:"Lucia", B:"Jason and Lucia"}[nx.w];
  el.innerHTML = `<div class="win"><div class="wtop"><span class="kick">GTA VI guide</span>${first ? "" : `<button class="wx" type="button" data-wclose="1" aria-label="Close">×</button>`}</div><h1 id="wH">${first ? "Welcome to Leonida" : "Where you are"}</h1>
  ${first || PRIV ? wMoveHtml() : ""}
  ${first ? `<div class="wnew"><b>New here? Welcome!</b> Scroll down for three quick steps: where you are, your game and how you like to play. Then the guide shows what's next. <span aria-hidden="true">↓</span></div>` : ""}${first ? `<div class="wname"><label for="wName"><b>Your name</b> <small>shows on your profile</small></label><input id="wName" maxlength="24" autocomplete="nickname" placeholder="Your name" value="${wEsc(wNm)}"></div>` : ""}<div class="wwhere" id="wWhere"><h2><span class="wn">1</span>Where are you?</h2><p class="lead">Earlier missions get ticked.</p>
  <h3>Your chapter</h3><div class="wgrid">${chs.map(c => `<button data-wch="${c[0]}" class="${wCh === c[0] && (c[0] || wSel) ? "on" : ""}">${c[1]}<small>${c[2]}</small></button>`).join("")}</div>
  ${list.length ? `<h3 id="wMl">Which story mission is next?</h3><div class="wml">${list.map((m, i) => `<button data-wm="${m.id}" class="${wSel === m.id ? "on" : ""}"><i>${i + 1}</i>${wEsc(m.n)}</button>`).join("")}</div>` : wCh && nx ? `<p class="wnow">Next story mission: <b>${wEsc(nx.n)}</b> <button class="lnk" type="button" data-wpick="1">Pick a different one</button></p>` : ""}
  <h2><span class="wn">2</span>Your game</h2><div class="wue"><b>Ultimate Edition?</b><button type="button" data-wue="1" class="${st.noUE ? "" : "on"}">Yes</button><button type="button" data-wue="0" class="${st.noUE ? "on" : ""}">No</button></div>
  <div class="wue"><b>Show spoilers?</b><button type="button" data-wspo="1" class="${st.spo === 1 ? "on" : ""}">Yes</button><button type="button" data-wspo="0" class="${st.spo === 1 ? "" : "on"}">No</button></div><p class="note">Story trophies like chapter and mission-ending ones, and map pins from later chapters. Everything else stays visible. Change it any time in Guide → Look.</p>
  <div class="wgrid"><button data-wpad="ps" class="${pad === "ps" ? "on" : ""}" aria-pressed="${pad === "ps"}">PlayStation</button><button data-wpad="xb" class="${pad === "xb" ? "on" : ""}" aria-pressed="${pad === "xb"}">Xbox</button></div>
  <h2 id="wStyle"><span class="wn">3</span>How do you want to play? <small>optional</small></h2><p class="lead">Highlights the matching choice. Nothing is hidden.</p><div class="wgrid wps3">${Object.keys(PSTYLE).map(k => `<button type="button" data-pstyle="${k}" class="${st.style === k ? "on" : ""}" aria-pressed="${st.style === k}">${PSTYLE[k][0]}<small>${PSTYLE[k][1]}</small></button>`).join("")}</div>${st.style === "e" ? `<p class="wps">The best ending needs a clean Criminal Profile, so cards still say which options cost it.</p>` : ""}<p class="note">Free roam counts too: Jason and Lucia each have a Criminal Profile. Robberies where nobody gets killed keep it clean; killing civilians and police drags it down.</p>
  ${first || wPick ? `<div class="wgo"><button class="btn" id="wGo" type="button"${wSel ? "" : " disabled"}>${!wSel ? "Pick where you are" : !first && nx && wSel === nx.id ? "Keep this and show what's next" : "Save and show what's next"}</button></div>` : ""}
  ${first || PRIV ? "" : wMoveHtml()}</div></div>`;
};
const welcome = () => { wPick = false; const nx = nextMain(); wCh = nx ? nx.ch : 0; wSel = nx ? nx.id : ""; if (nx && nx === ALL.find(m => m.t === "m")) wCh = 0; wDraw(); $("#welcome").hidden = false; document.body.classList.add("welc-on"); $("#welcome").scrollTop = 0; };
const wClose = () => { $("#welcome").hidden = true; document.body.classList.remove("welc-on"); };
document.addEventListener("input", e => { if (e.target.id === "wName") wNm = e.target.value; });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#welcome").hidden && !st.wNeed) wClose(); });
{ const cb = $("#clueTog"); if (cb) { const t = () => { cb.textContent = st.clue === 1 ? "On: turn off" : "Off: turn on"; cb.setAttribute("aria-pressed", st.clue === 1); }; t(); cb.onclick = () => { st.clue = st.clue === 1 ? 0 : 1; save(); sync(); t(); }; } }
{ const sp = $("#spoTog"); if (sp) { sp.textContent = st.spo === 1 ? "On: turn off" : "Off: turn on"; sp.onclick = () => setSpo(st.spo !== 1); } }
{ const u = $("#ueTog"); if (u) { u.textContent = st.noUE ? "Off: turn on" : "On: turn off"; u.onclick = () => setUE(!!st.noUE); } }
/* one-time tip in iPhone/iPad Safari: add to Home Screen (never shown when already opened from the Home Screen) */
{ const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (ios && !standalone && !st.a2hs) { const t = document.createElement("div"); t.className = "a2hs"; t.setAttribute("role", "status");
    t.innerHTML = '<span>Keep your ticks safe: tap <b>Share</b>, then <b>Add to Home Screen</b>. Safari can clear a website\'s data if you don\'t visit for a while.</span><button type="button" aria-label="Dismiss">×</button>';
    t.querySelector("button").onclick = () => { st.a2hs = 1; save(); t.remove(); }; document.body.appendChild(t); } }
$("#welcome").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.wclose) { wClose(); return; }
  if (b.dataset.wspo) { setSpo(b.dataset.wspo === "1", true); wSpoChg = 1; wDraw(); return; }
  if (b.dataset.wue) { setUE(b.dataset.wue === "1"); return; }
  if (b.dataset.wscroll) { $("#wWhere").scrollIntoView({behavior:"smooth", block:"start"}); return; }
  if (b.dataset.wnav) { wClose(); go(b.dataset.wnav, true); return; }
  if (b.dataset.wjump) { wClose(); jumpTo(b.dataset.wjump); return; }
  if (b.dataset.warea) { const r = b.dataset.warea; wClose(); mapReg = r; mfSave(); go("map", true);
    setTimeout(() => { if (!LM) return; const j = JUMPS.find(x => x[0] === r); if (j) LM.setView(g2ll(j[2], j[3]), j[4] + 0.5); else LM.fitBounds([[-9180 / 16, 0], [0, 6600 / 16]]); renderMap(); }, 150); return; }
  if (b.dataset.wpad) { st.pad = b.dataset.wpad; save(); renderTips(); wDraw(); return; }
  if (b.dataset.wpick) { wPick = true; const y = $("#welcome").scrollTop; wDraw(); $("#welcome").scrollTop = y; return; }
  if (b.dataset.wch !== undefined) { wPick = true; wCh = +b.dataset.wch; const first = ALL.find(m => m.t === "m" && (wCh ? m.ch === wCh : true)); wSel = wCh ? "" : first.id; const y = $("#welcome").scrollTop; wDraw(); $("#welcome").scrollTop = y; if (wCh) { const h = $("#wMl"); if (h) h.scrollIntoView({behavior:"smooth", block:"start"}); } return; }
  if (b.dataset.wm) { wSel = b.dataset.wm; const y = $("#welcome").scrollTop; wDraw(); $("#welcome").scrollTop = y; const g = $("#wGo"); if (g) g.focus({preventScroll:true}); return; }
  if (b.id === "wChk") { const v = $("#wCode").value; wPeek(v).then(r => { if (r) { wPend = v; wChk = r; wDraw(); } else { const m = $("#wMsg"); m.className = "msg err"; m.textContent = "That link or code didn't work. Check it was copied in full."; } }); return; }
  if (b.id === "wUnchk") { wChk = null; wDraw(); return; }
  if (b.id === "wLoad" && wChk) { const ok = readCode(wChk.c); wChk = null; wPend = ""; if (ok) { delete st.wNeed; save(); wClose(); go("now", true); toast("Your progress is here."); } else { wDraw(); const m = $("#wMsg"); m.className = "msg err"; m.textContent = "That code didn't work. Check it was copied in full."; } return; }
  if (b.id === "wGo" && wSel) { if (wNm.trim()) { st.run = wNm.trim().slice(0, 24); st.pf = Object.assign(st.pf || {}, {n:st.run, ok:1}); delete st.pf.ask; }
    const idx = ALL.findIndex(m => m.id === wSel); if (idx < 0) return;
    if (Object.keys(st.done).length) snap("before changing where you are in the story");
    ALL.forEach((m, i) => { if (m.t === "m") { if (i < idx) st.done[m.id] = true; else delete st.done[m.id]; } });
    st.ch = ALL[idx].ch; st.fch = st.ch; delete st.wNeed; save(); if (wSpoChg) { location.reload(); return; } wClose(); renderFiltered(); go("now", true); window.scrollTo(0, 0);
  }
});
if (st.wNeed) { if (PRIV && FIRST && !/^#(b|sync)=/.test(location.hash)) rsOpen(); else welcome(); }
/* search is in the address (#q=grill): the first letters add a history entry, more typing just updates it */
let qFrom = "#now";
$("#q").addEventListener("input", e => { const v = e.target.value.trim(), onQ = navHash().startsWith("#q=");
  if (v.length >= 2) { if (!onQ) qFrom = navHash(); navTo("q=" + encodeURIComponent(v), onQ); } else if (onQ) navTo(qFrom, true);
  clearTimeout(sqT); const val = e.target.value; sqT = setTimeout(() => { search(val); if (v.length >= 2) scrollTo(0, 0); $("#q").dispatchEvent(new Event("sqdone")); }, v.length >= 2 ? 140 : 0); /* REVIEW-3: new results start at the top; 9 Dec 2026: waits 140 ms after the last key so fast typing doesn't run a search per letter */ });
let sqT = 0;
/* fill the search text cache ahead of the first search: when the box gets focus, and once the app has been idle a few seconds after opening */
{ let warmed = 0; const warm = () => { if (warmed) return; warmed = 1; try { search("qqzzxwarm", true); } catch (e) {} }; $("#q").addEventListener("focus", warm, {once:true}); addEventListener("load", () => setTimeout(() => (window.requestIdleCallback || setTimeout)(warm), 4000)); }
/* Emma 8 Dec 2026: "a small x button in the search bar for clearing the search" */
/* UX review 9 Dec 2026: long pages get a small Back to the top button once you're well down them */
{ let tt = 0; const tSync = () => { tt = 0; $("#toTop").hidden = scrollY < Math.min(600, innerHeight * 0.7) /* 13 Dec 2026 (Emma: "come up sooner"): was 1400 px */ || document.body.dataset.view === "map"; }; addEventListener("scroll", () => { if (!tt) tt = requestAnimationFrame(tSync); }, {passive:true}); addEventListener("hashchange", () => setTimeout(tSync, 50)); $("#toTop").addEventListener("click", e => { if (fabMoved(e)) return; window.scrollTo({top:0, behavior:"smooth"}); });  { let y0 = scrollY, st0 = 0; const P = () => document.getElementById("fabPill"); addEventListener("scroll", () => { const p = P(); if (!p) return; const y = scrollY, d = y - y0; if (Math.abs(d) > 24) { p.classList.toggle("fpz", d > 0 && y > 200); y0 = y; } clearTimeout(st0); p.classList.toggle("fpi", !(d < -24 || y < 200) && (d > 0 || p.classList.contains("fpi"))); st0 = setTimeout(() => p.classList.remove("fpz"), 900); }, {passive:true}); addEventListener("hashchange", () => { const p = P(); if (p) p.classList.remove("fpz"); }); } }
const qxSync = () => { $("#qx").hidden = !$("#q").value; }; $("#q").addEventListener("input", qxSync); addEventListener("hashchange", () => setTimeout(qxSync, 0)); qxSync();
$("#qx").addEventListener("click", () => { const q = $("#q"); q.value = ""; q.dispatchEvent(new Event("input", {bubbles:true})); qxSync(); q.focus(); });
/* Back closes an open picture, sheet or full-screen map first, then goes to the previous screen and its scroll position.
   Opening one adds a history entry (watched on the hidden attribute, so every way of opening it is covered). */
const OVS = ["#lightbox", "#itemPg", "#lkSheet", "#pinSheet", "#mapFS"];
const ovAny = () => OVS.some(k => { const el = $(k); return el && !el.hidden; }) || document.body.classList.contains("mapfs") || (!$("#welcome").hidden && !st.wNeed);
const ovClose = () => { for (const k of OVS) { const el = $(k); if (el && !el.hidden) { el.hidden = true; return true; } } if (document.body.classList.contains("mapfs")) { mapFull(false); return true; } if (!$("#welcome").hidden && !st.wNeed) { wClose(); return true; } return false; };
{ const mo = new MutationObserver(() => { const o = ovAny(), s0 = history.state || {}; try { if (o && !s0.ov) { history.pushState(navSt({ov:1}), "", ipHref(ipShown())); navCur = history.state; } else if (!o && s0.ov) { history.replaceState(navSt({dead:1}), "", ipHref()); navCur = history.state; } bkSync(); } catch (er) {} });
  OVS.concat("#welcome").forEach(k => { const el = $(k); if (el) mo.observe(el, {attributes:true, attributeFilter:["hidden"]}); }); mo.observe(document.body, {attributes:true, attributeFilter:["class"]}); }
window.addEventListener("popstate", () => { const left = navCur, h = navHash();
  /* a plain #link makes a new entry with no state: count it as one step on from where she was */
  if (!history.state && h !== navLast) { try { history.replaceState({app:1, d:((left && left.d) || 0) + 1, p:navLast}, "", ipHref()); } catch (e) {} }
  navCur = history.state; bkSync(); if (h === navLast && ipBack()) return;
  if (ovClose()) { if (h === navLast) return; }
  else if (h === navLast && left && (left.dead || left.ov)) { history.back(); return; }
  if (h === navLast) return;
  navLast = h; fromHash(); scrollBack(h); });
if (!history.state) try { history.replaceState({app:1, d:0}, "", location.href); navCur = history.state; } catch (e) {}
{ let ly = scrollY, hr = 0, hold = 0; const hdAuto = () => { hr = 0; const y = scrollY, d = y - ly, b = document.body, ae = document.activeElement;
    const keep = innerWidth > 600 || y < 140 || Date.now() < hold || b.dataset.view === "map" || b.classList.contains("mapfs") || (ae && ae.id === "q") || !document.getElementById("sideNav").hidden;
    if (keep) b.classList.remove("hdhid"); else if (d > 10) b.classList.add("hdhid"); else if (d < -6) b.classList.remove("hdhid");
    if (keep || Math.abs(d) > 6) ly = y; };
  addEventListener("scroll", () => { if (!hr) hr = requestAnimationFrame(hdAuto); }, {passive:true}); const hdShow = () => { hold = Date.now() + 700; document.body.classList.remove("hdhid"); }; addEventListener("hashchange", hdShow); addEventListener("popstate", hdShow); }
if (window.ResizeObserver) new ResizeObserver(() => document.documentElement.style.setProperty("--psH", $("#pinSheet").offsetHeight + "px")).observe($("#pinSheet"));
bkSync(); document.getElementById("bkBtn").addEventListener("click", e => { if (fabMoved(e)) return; history.back(); });
/* Home (Emma 13 Dec 2026): closes anything open and goes to the start of Now with a fresh trail, so Back starts again from there.
   It only changes the screen, never ticks or chapter. */
const goHome = () => { const sn = document.getElementById("sideNav"); if (sn && !sn.hidden) sn.hidden = true; let n = 0; while (ovClose() && n++ < 8); const q = $("#q"); if (q && q.value) { q.value = ""; qxSync(); }
  scrollMem[navHash()] = window.scrollY; try { history.pushState({app:1, d:0}, "", ipHref("", "#now")); } catch (er) {} navCur = history.state; navLast = "#now"; fromHash(); window.scrollTo(0, 0); bkSync(); };
document.getElementById("homeBtn").addEventListener("click", goHome);
/* Floating Back and Top circles: press and hold (about half a second), then drag to move; the place is kept on this device only. */
const FABK = "leonida-guide-fab"; let fabPos = {}; try { fabPos = JSON.parse(localStorage.getItem(FABK) || "{}") || {}; } catch (er) {} try { if (!localStorage.getItem(FABK + "-r")) { fabPos = {}; localStorage.removeItem(FABK); localStorage.setItem(FABK + "-r", "1"); } } catch (er) {} /* 13 Dec 2026 (Emma: "Default back to top and back buttons to right side"): moved places reset once so both start on the right */
const fabPlace = b => { const p = fabPos[b.id]; if (!p) { b.style.left = b.style.right = b.style.top = b.style.bottom = b.style.transform = ""; return; } /* 13 Dec 2026 (Emma): both circles sit on the right by default; a dragged place still wins */ const w = b.offsetWidth || 42;
  b.style.transform = "none"; b.style.left = Math.max(4, Math.min(innerWidth - w - 4, p[0] * innerWidth)) + "px"; b.style.top = Math.max(4, Math.min(innerHeight - w - 4, p[1] * innerHeight)) + "px"; b.style.bottom = "auto"; b.style.right = "auto"; };
const fabMoved = e => { const b = e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest(".fab") : e.currentTarget; if (b && b.dataset.moved) { b.removeAttribute("data-moved"); e.preventDefault(); e.stopImmediatePropagation(); return true; } return false; };
$$(".fab").forEach(b => { fabPlace(b); let tm = 0, drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
  const end = () => { clearTimeout(tm); tm = 0; if (drag) { drag = false; b.classList.remove("fabdrag"); const r = b.getBoundingClientRect(); fabPos[b.id] = [r.left / innerWidth, r.top / innerHeight]; try { localStorage.setItem(FABK, JSON.stringify(fabPos)); } catch (er) {} b.dataset.moved = 1; setTimeout(() => b.removeAttribute("data-moved"), 400); } };
  b.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; const r = b.getBoundingClientRect(); ox = sx - r.left; oy = sy - r.top;
    tm = setTimeout(() => { tm = 0; drag = true; b.classList.add("fabdrag"); b.style.transform = "none"; b.style.left = r.left + "px"; b.style.top = r.top + "px"; b.style.bottom = "auto"; try { b.setPointerCapture(e.pointerId); } catch (er) {} if (navigator.vibrate) navigator.vibrate(15); }, 450); });
  b.addEventListener("pointermove", e => { if (drag) { const w = b.offsetWidth; b.style.left = Math.max(4, Math.min(innerWidth - w - 4, e.clientX - ox)) + "px"; b.style.top = Math.max(4, Math.min(innerHeight - w - 4, e.clientY - oy)) + "px"; b.style.bottom = "auto"; e.preventDefault(); }
    else if (tm && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { clearTimeout(tm); tm = 0; } });
  b.addEventListener("pointerup", end); b.addEventListener("pointercancel", end); b.addEventListener("contextmenu", e => e.preventDefault()); });
addEventListener("resize", () => $$(".fab").forEach(fabPlace));
{ let ar = 0; const autoMore = () => { ar = 0; if (document.body.dataset.view !== "more" && document.body.dataset.view !== "looks") return; for (const id of ["lkMore", "ciMore", "ttMore"]) { const b = document.getElementById(id); if (!b || b.hidden || !b.offsetParent) continue; if (b.getBoundingClientRect().top < innerHeight + 1600) { b.click(); setTimeout(() => { if (!ar) ar = requestAnimationFrame(autoMore); }, 120); return; } } };
  addEventListener("scroll", () => { if (!ar) ar = requestAnimationFrame(autoMore); }, {passive:true}); document.addEventListener("click", () => setTimeout(() => { if (!ar) ar = requestAnimationFrame(autoMore); }, 200)); document.addEventListener("input", () => setTimeout(() => { if (!ar) ar = requestAnimationFrame(autoMore); }, 400)); }
/* REVIEW 7: fade the edge of a scrolling chip row only where there is more to see */
const fadeUp = el => { const m = el.scrollWidth - el.clientWidth; el.classList.toggle("fl", el.scrollLeft > 4); el.classList.toggle("fr", m - el.scrollLeft > 4); };
let fadeRaf = 0; const fadeAll = () => { if (fadeRaf) return; fadeRaf = requestAnimationFrame(() => { fadeRaf = 0; /* 12 Dec 2026: read every row first, then set classes (reading after each write re-measured the page for every row) */ const els = $$(".chips,.jumps").filter(el => el.getClientRects().length), r = els.map(el => [el.scrollLeft, el.scrollWidth - el.clientWidth]); els.forEach((el, i) => { el.classList.toggle("fl", r[i][0] > 4); el.classList.toggle("fr", r[i][1] - r[i][0] > 4); }); }); };
document.addEventListener("scroll", e => { const t = e.target; if (t.classList && (t.classList.contains("chips") || t.classList.contains("jumps"))) fadeUp(t); }, true);
addEventListener("resize", fadeAll); addEventListener("hashchange", fadeAll);
{ const mt = $("#mapT"); if (mt) { mt.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && mt.scrollWidth > mt.clientWidth) { mt.scrollLeft += e.deltaY; e.preventDefault(); } }, {passive:false}); $$(".lfwrap .msc").forEach(b => b.addEventListener("click", () => mt.scrollBy({left:+b.dataset.msc * mt.clientWidth * 0.7, behavior:"smooth"}))); } }
new MutationObserver(rs => { if (rs.some(r => !(r.target.closest && r.target.closest("#lmap, .inview")))) fadeAll(); }).observe(document.body, /* 9 Dec 2026: map pin redraws (thousands of nodes on a zoom) no longer re-measure every chip row */ {childList:true, subtree:true, attributes:true, attributeFilter:["data-view", "data-sub", "hidden"]}); fadeAll();
/* moved to data/looks.js: LOOKS_RAW */

/* 30 Dec 2026 (Emma's iPhone lost every tick): with real progress, no sync and no backup in the last 7 days, a one-line reminder sits above the page until she syncs, backs up or taps Later (back after 3 days) */
{ const n = Object.keys(st.done || {}).filter(k => st.done[k]).length, old = !st.bkAt || Date.now() - st.bkAt > 7 * 864e5, later = +(st.bkNag || 0) > Date.now();
  if (n >= 10 && !st.sync && old && !later && !FIRST) { const d = document.createElement("div"); d.id = "bkNag"; d.setAttribute("role", "status");
    d.innerHTML = `<span>Your ${n} ticks live only on this phone. Turn on sync or save a backup so they can't be lost.</span><a href="#backup" class="btn">Keep them safe</a><button type="button" class="btn ghost" data-bknag>Later</button>`;
    document.body.prepend(d); d.addEventListener("click", e => { if (e.target.closest("[data-bknag]")) { st.bkNag = Date.now() + 3 * 864e5; save(); d.remove(); } else if (e.target.closest("a")) d.remove(); }); } }

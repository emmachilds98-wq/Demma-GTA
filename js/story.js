/* js/story.js: the Missions page: chapter panels, folding, More to do, page guides.
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* 24 Dec 2026 (Emma: less bulky text): one short line with a button instead of "pick a later chapter or All" */
const laterLn = (n, w) => `<p class="note">${n} more ${w} in later chapters. <button type="button" class="lnk" data-showall>Show all chapters</button></p>`;
document.addEventListener("click", e => { if (e.target.closest("[data-showall]")) { const b = $('#chbar [data-f="all"]'); if (b) b.click(); } });
const renderFiltered = () => {
  $$("#chbar button").forEach(b => { b.classList.toggle("on", b.dataset.f == st.fch); b.classList.toggle("cur", +b.dataset.f === st.ch); b.setAttribute("aria-selected", b.dataset.f == st.fch); });
  renderMissions(); if (lzShown("collect")) renderCollect(); else LZ.add("collect"); if (lzShown("secrets")) { renderSecrets(); renderEnc(); } else LZ.add("secrets"); if ($("#mapSvg")) renderMap(); subLazy(); sync();
};

/* dynamic state */
const sync = () => {
  const nx = nextMain();
  if (nx && nx.ch !== st.ch) { if (st.fch == st.ch) st.fch = nx.ch; st.ch = nx.ch; save(); $$("#chbar button").forEach(b => { b.classList.toggle("on", b.dataset.f == st.fch); b.classList.toggle("cur", +b.dataset.f === st.ch); }); }
  if (nx && lastNext !== nx.id) { if (lastNext) openSet.delete(lastNext); openSet.add(nx.id); lastNext = nx.id; }
  $$("input[data-id]").forEach(i => { i.checked = !!st.done[i.dataset.id]; const c = i.closest(".it"); if (c) c.classList.toggle("done", i.checked); }); vfoSync();
  $$("[data-gids]").forEach(s => { const ids = s.dataset.gids.split(" "), d = ids.filter(i => st.done[i]).length; s.textContent = `${d} of ${ids.length}`; s.title = `${d} of ${ids.length} found`; s.classList.toggle("all", d === ids.length); });
  $$(".ms[data-mid]").forEach(c => {
    const id = c.dataset.mid;
    const isNx = nx && id === nx.id && !c.closest("#v-res");
    c.classList.toggle("next", !!isNx);
    const bds = c.querySelector(".bds");
    if (bds) { const had = bds.querySelector(".nx"); if (isNx && !had) bds.insertAdjacentHTML("afterbegin", '<span class="bd nx">Next up</span>'); if (!isNx && had) had.remove(); }
    if (!c.closest("#v-res")) { c.classList.toggle("open", isOpen(id)); const t = c.querySelector(".tg"); if (t) t.setAttribute("aria-expanded", isOpen(id)); }
  });
  const mains = ALL.filter(m => m.t === "m");
  $("#pc").textContent = mains.filter(m => st.done[m.id]).length + "/" + mains.length;
  [1,2,3,4,5].forEach(k => { const l = ALL.filter(m => m.ch === k && m.t === "m"); const d = l.filter(m => st.done[m.id]).length; $("#pb" + k).style.width = (d / l.length * 100) + "%"; $("#pt" + k).textContent = d + " of " + l.length + " story missions done" + (xo => xo ? `, ${xo} optional` : "")(ALL.filter(m => m.ch === k && m.t !== "m").length) + (ENDS[k] && d < l.length ? " · ends at " + ENDS[k].m : ""); });
  $$(".stn").forEach(b => { const n = +b.dataset.go.slice(2); b.classList.toggle("done", n < st.ch); b.classList.toggle("here", n === st.ch); });
  $("#expBtn").textContent = expAll ? "Collapse all" : "Expand all";
  $("#chPanels").classList.toggle("hidedone", true); dnFold(); lrFold();
  $("#hdBtn").textContent = st.hideDone !== false ? "Show done" : "Hide done";
  [1,2,3,4,5].forEach(k => { const d = ALL.filter(m => m.ch === k && st.done[m.id]).length; const el = $("#hdn" + k); if (el) el.innerHTML = ""; }); /* 14 Dec 2026: the "N done" fold row in each chapter list replaces this note and the Show done button */
  $$(".endb[data-endch]").forEach(b => { const k = +b.dataset.endch; const ei = endIdx(k); const passed = ei >= 0 && st.done[ALL[ei].id]; b.classList.toggle("done", !!passed); const l = $("#left" + k); if (l) l.innerHTML = leftBtns(k); if (passed) b.querySelector("h4").textContent = `Chapter ${k} ended at ${ENDS[k].m}`; });
  const hm = homeNx(nx); renderStrip(hm.m);
  const sfn = SF.filter(s => st.done[s[0]]).length; $("#sfN").textContent = sfn; $("#sfBar").style.width = Math.min(100, sfn / 8 * 100) + "%";
  renderNow(hm.m, hm.b);
};
/* 14 Dec 2026 (Emma: "when clicking chapter 3 it still shows 2 at the top, make it fit for when i change chapters"): the Missions home follows the chapter picked on the chapter bar.
   At your own chapter (or All) it is your next mission; at another chapter it is that chapter's first open story mission, and the header says you're browsing. */
const homeNx = nx => { const f = +st.fch, own = nx ? nx.ch : 6; if (!(f >= 1 && f <= 5) || f === own) return {m:nx, b:0};
  const L = ALL.filter(m => m.ch === f && m.t === "m"); return {m:L.find(m => !st.done[m.id]) || L[L.length - 1] || nx, b:f}; };
/* 14 Dec 2026 (Emma: "make areas collapsible including missions up to the current one and when ticking off missions it adds to those collapsed ones"):
   each chapter's done missions fold into one "N done" row at the top of its list (tap to show them); ticking a mission adds it there.
   Home sections (waiting on, your list, got some time, grab before, more to do) fold from their heading; st.hf keeps which are folded. */
document.addEventListener("click", e => { if (!e.target.closest("[data-hometop]")) return; setTimeout(() => { const b = $("#endBlk"); if (b && b.offsetParent) window.scrollTo(0, Math.max(0, b.getBoundingClientRect().top + scrollY - (typeof jOff === "function" ? jOff() : 120))); }, 150); });
const dnFold = () => $$("#chPanels .panel").forEach(pn => { const tl = pn.querySelector(".tl"); if (!tl) return; const n = tl.querySelectorAll(".ms.done").length, k = pn.id.slice(3); let b = tl.querySelector(":scope > .dnf");
  if (!n) { if (b) b.hidden = true; return; } if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "dnf"; b.dataset.dnf = k; tl.prepend(b); } b.hidden = false;
  const open = !!(st.dnOpen && st.dnOpen[k]); pn.classList.toggle("dnopen", open); b.setAttribute("aria-expanded", open); b.innerHTML = `<b>✓</b> ${n} mission${n === 1 ? "" : "s"} done in Chapter ${k} <span class="note" style="margin:0">${open ? "tap to fold" : "tap to show"}</span><span class="chv" aria-hidden="true">▾</span>`; });
/* 2 Jan 2027 (Emma: "search as if you're a user"): a chapter shows its next 6 missions; the rest of the chapter sits behind one button (remembered, like the done fold) */
const LRN = 6, lrFold = () => $$("#chPanels .panel").forEach(pn => { const tl = pn.querySelector(".tl"); if (!tl) return; const k = pn.id.slice(3); let u = 0, cut = null, n = 0; [...tl.children].forEach(c => { c.classList.remove("lrh"); if (c.classList.contains("dnf") || c.classList.contains("lrf")) return; if (c.classList.contains("ms") && !c.classList.contains("done")) { u++; if (u === LRN + 1) cut = c; } if (cut) { c.classList.add("lrh"); if (c.classList.contains("ms")) n++; } });
  let b = tl.querySelector(":scope > .lrf"); if (!n) { if (b) b.remove(); pn.classList.remove("lropen"); return; } if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "dnf lrf"; b.dataset.lrf = k; } tl.append(b);
  const open = !!(st.lrOpen && st.lrOpen[k]); pn.classList.toggle("lropen", open); b.setAttribute("aria-expanded", open); b.innerHTML = `${open ? "Fold the rest of" : `Show ${n} more mission${n === 1 ? "" : "s"} in`} Chapter ${k}<span class="chv" aria-hidden="true">▾</span>`; if (open) tl.append(b); });
document.addEventListener("click", e => { const b = e.target.closest("[data-lrf]"); if (!b) return; const k = b.dataset.lrf; st.lrOpen = st.lrOpen || {}; if (st.lrOpen[k]) delete st.lrOpen[k]; else st.lrOpen[k] = 1; save(); lrFold(); });
document.addEventListener("click", e => { const b = e.target.closest("[data-dnf]"); if (!b) return; const k = b.dataset.dnf; st.dnOpen = st.dnOpen || {}; if (st.dnOpen[k]) delete st.dnOpen[k]; else st.dnOpen[k] = 1; save(); dnFold(); });
const HFS = [["wait", "#waitBox .waitc", ".wh"], ["want", "#wantBox", ".gh"], ["due", "#endBlk", ":scope > .gh"], ["more", "#more2", ".m2h"]];
const hfApply = () => HFS.forEach(([k, cs, hs]) => { const c = document.querySelector(cs), h = c && c.querySelector(hs); if (!h) return; h.classList.add("hfh"); h.dataset.hf = k; h.setAttribute("role", "button"); h.tabIndex = 0; const f = HFD.has(k) ? !(st.hfo && st.hfo[k]) : !!(st.hf && st.hf[k]); c.classList.toggle("hfold", f); h.setAttribute("aria-expanded", !f); });
document.addEventListener("click", e => { const h = e.target.closest("[data-hf]"); if (!h) return; const ctl = e.target.closest("button,a,select,input"); if (ctl && ctl !== h) return; const k = h.dataset.hf, o = HFD.has(k) ? "hfo" : "hf"; st[o] = st[o] || {}; if (st[o][k]) delete st[o][k]; else st[o][k] = 1; save(); hfApply(); });
/* 14 Dec 2026 (Emma: "make the waiting on fold by default unless opened"): sections in HFD start folded; st.hfo keeps the ones she opened */
const HFD = new Set(["wait"]);
{ let hfT = 0; const mo = new MutationObserver(() => { clearTimeout(hfT); hfT = setTimeout(hfApply, 30); }); ["#homeTop", "#homeEnd"].forEach(q => { const el = document.querySelector(q); if (el) mo.observe(el, {childList:true, subtree:true}); }); }
const renderStrip = nx => {
  { const pr = $("#prep"); if (pr && $("#endStrip").contains(pr)) $("#endBlk").insertBefore(pr, $("#endStrip").nextSibling); }
  if (!nx || !ENDS[nx.ch]) { $("#endStrip").innerHTML = ""; return; }
  const k = nx.ch, e = ENDS[k], ei = endIdx(k), ni = ALL.indexOf(nx), wi = ALL.findIndex(m => m.ch === k && m.n === e.w);
  const before = ALL.slice(ALL.findIndex(m => m.ch === k), ei).filter(m => m.t === "m");
  const togo = ALL.slice(ni, ei).filter(m => m.t === "m").length;
  const pct = before.length ? (before.length - togo) / before.length * 100 : 100;
  const hot = ni >= wi;
  /* 14 Dec 2026 (Emma: "merge chapter ends at x mission and do these first, it should also say x mission is before this so they know when to prep before"): the end box names the last mission before the end and holds the in-order prep list */
  const pr = $("#prep"); if (pr) $("#endBlk").insertBefore(pr, $("#endStrip").nextSibling);
  const lb = ALL.slice(0, ei).reverse().find(m => m.ch === k && m.t === "m"), wm = wi >= 0 && ALL[wi] && ALL[wi] !== lb ? ALL[wi] : null;
  const prepL = lb ? `<p class="erp">Last mission before it: <button class="lnk" data-jump="${lb.id}">${lb.n}</button>${st.done[lb.id] ? " (done)" : ""}. ${wm ? `Start getting ready from <button class="lnk" data-jump="${wm.id}">${wm.n}</button>${st.done[wm.id] ? " (done)" : ""}.` : "Get ready before you play it."}</p>` : "";
  $("#endStrip").innerHTML = `<div class="endbox${hot ? " hot" : ""}"><div class="er"><b>${hot ? "Almost there: " : ""}Chapter ${k} ends at ${e.m}</b><span>${togo ? togo + " mission" + (togo === 1 ? "" : "s") + " away" : "Next!"}</span></div><div class="eb"><i style="width:${pct.toFixed(0)}%"></i></div>${prepL}<div class="epx"></div>${hot ? `<ul>${e.lose.map(x => `<li>${x}</li>`).join("")}</ul>${e.note ? `<p style="margin:0;font-size:15px">${e.note}</p>` : ""}` : ""}<div class="left">${leftBtns(k, 1)}</div></div>`;
  if (pr) $("#endBlk").insertBefore(pr, $("#dueBox")); /* 14 Dec 2026 (Emma: "do these first in order could be ... merged with collect"): the in-order steps sit inside Grab before, one section */
};
const renderNow = (nx, brw) => { setTimeout(areasNow, 0); { const k = document.querySelector("#homeHd .kick"); if (k) k.innerHTML = brw ? `Browsing · your save is at Chapter ${(nextMain() || {ch:5}).ch} <button type="button" class="lnk" data-go="ch${(nextMain() || {ch:5}).ch}">Back to it</button>` : "You are in"; }
  if (nx) {
    const after = ALL.slice(ALL.indexOf(nx) + 1).find(m => m.t === "m");
    const tot = ALL.filter(m => m.ch === nx.ch).length;
    $("#nextBox").dataset.self = nx.id; $("#nextBox").innerHTML = `<div class="hero2"><div class="hrow"><span class="pill">${brw ? (st.done[nx.id] ? "Last in this chapter" : "First open here") : "Next up"}</span><span class="meta">Mission ${mNo(nx)} of ${tot}</span></div><div class="hwho">${nx.w ? WHOT[nx.w] : "Check the map icon for who to play"}</div>${(() => { const wk = Object.keys(WAITS).find(k => WAITS[k].nx === nx.n && st.done[waitKeyId(k)]); const own = WAITS[nx.n] && WAITS[nx.n].k === "gate" ? WAITS[nx.n] : null; const w = wk ? WAITS[wk] : own; return w ? `<div class="hwait"><b>${w.k === "gate" ? "First, money:" : "First, wait:"}</b> ${w.t}</div>` : ""; })()}<div class="ht">${nx.n}</div>${nx.o ? `<p>${nx.o}</p>` : ""}${nx.get ? `<p class="htp"><b>You get</b> ${nx.get}</p>` : ""}${(() => { /* 14 Dec 2026 (Emma: "make the landing box with the current mission smaller"): how to start, choices, tip and pictures fold away */ const inner = `${nx.hs ? `<p><b>How to start:</b> ${nx.hs}</p>` : ""}${nx.pk && !CHOICES[nx.n] ? `<p class="hp">Pick: ${nx.pk}</p>` : ""}${choiceBox(nx.n)}${nx.tip ? `<p class="htp"><b>Tip</b> ${nx.tip}</p>` : ""}${missionLinks(nx.id)}${wkStrip(WKM[nx.n], nx.ch, nx.id)}`; const lab = [nx.hs && "how to start", CHOICES[nx.n] && "choices", nx.tip && "tip", WKM[nx.n] && "pictures"].filter(Boolean); return inner.trim() ? `<details class="hmore"><summary>${lab.length ? lab.join(", ").replace(/^./, c => c.toUpperCase()).replace(/, ([^,]*)$/, " and $1") : "More about it"}</summary>${inner}</details>` : ""; })()}<div class="hbtn"><button class="b1" data-done="${nx.id}">Mark done</button>${nx.n !== "Prologue" ? `<button class="b2" data-storymap>Show on map</button>` : ""}<button class="b2" type="button" data-ipg="${nx.id}">Full guide</button>${after ? `<button class="b2 bthen" data-go2="missions" data-ch2="${after.ch}">Then: ${after.n}</button>` : ""}</div></div>`;
  } else $("#nextBox").innerHTML = '<p class="empty">Every story mission is ticked.</p>';
  $("#nowH").textContent = nx ? `Chapter ${nx.ch} · ${CHN[nx.ch]}` : "Story complete";
  $("#segs").innerHTML = [1,2,3,4,5].map(k => `<button data-go="ch${k}" aria-label="Open Chapter ${k}" class="${k < (nx ? nx.ch : 6) ? "d" : k === (nx ? nx.ch : 0) ? "h" : ""}"><i></i></button>`).join("");
  const mainsDone = ALL.filter(m => m.t === "m" && st.done[m.id]).length;
  $("#tiles").innerHTML = [[mainsDone, "Missions done", 'data-go="missions"'], [st.sav >= 1e6 ? "$" + (st.sav / 1e6).toFixed(1) + "M" : "$" + Math.round(st.sav / 1000) + "k", "Saved", 'data-go="money"'], [st.rel + "/4", "Together", 'data-trk="1"'], [st.pj === "Professional" && st.pl === "Professional" ? "Pro" : "Check", "Profile", 'data-trk="1"']].map(t => `<button class="tile" type="button" ${t[2]}><b>${t[0]}</b><span>${t[1]} ›</span></button>`).join("");
  const waiting = Object.keys(WAITS).filter(k => { const w = WAITS[k], id = waitKeyId(k); if (!id || !st.done[id] || st.done[id + "~w"] || w.k === "timed" || w.k === "gate") return false; const n = idOfName(w.nx); return !(n && st.done[n]); });
  $("#waitBox").innerHTML = waiting.length ? `<div class="waitc"><div class="wh"><b>Waiting on</b><span class="ct">${waiting.length}</span></div>${waiting.map(k => { const w = WAITS[k], id = waitKeyId(k); return `<div class="wr"><div><b>${nameOf(id)}</b><span class="bd wt">${WAIT_LAB[w.k]}</span><p>${w.t}</p></div><button class="wok" data-wdone="${id}">It came</button></div>`; }).join("")}<button class="lnk" data-go2="tips">Nothing after a day or two? Fixes</button></div>` : "";
  const ch = nx ? nx.ch : 5;
  const lf = leftIn(ch); { const ni = $("#nowImg"), u = oimg(CHPH[ch] || "vc08"); if (ni && ni.getAttribute("src") !== u) ni.setAttribute("src", u); }
  $("#openH").innerHTML = `Also open in Chapter ${ch} <span class="ct">${lf.opt}</span>`;
  $("#dueH").innerHTML = `Grab before ${ENDS[ch] ? ENDS[ch].m : "the end"} <span class="ct" id="dueN"></span>`;
  const open = ALL.filter(m => m.ch === ch && m.t !== "m" && !st.done[m.id]);
  const sides = sidesIn(ch).filter(x => !st.done["sq" + x[0] + "-" + x[1]]);
  $("#openBox").innerHTML = capList([...open.map(mCard), ...sides.map(x => sideCard(x[2], x[0], x[1]))], "open", 5) || '<p class="empty">Nothing else open. Nice.</p>';
  /* 13 Dec 2026 (Emma: Now felt repetitive): a find that is already a step of the before-the-end list shows there only */
  const inPrep = new Set(((typeof PREP !== "undefined" && PREP[ch]) || []).map(p => p[1]).filter(Boolean));
  const due = COL.filter(c => !st.done[c[0]] && c[4] <= ch && dlOf(c) === ch && !inPrep.has(c[0])); if ($("#dueN")) $("#dueN").textContent = due.length || ""; const easyNow = COL.filter(c => !st.done[c[0]] && c[4] <= ch && easyOf(c) === ch && !inPrep.has(c[0])); /* 14 Dec 2026 (Emma: no duplications before the end of the chapter): a find already in the in-order list isn't listed again here */
  const secNow = SECRETS.filter(s => s[2] === ch && !st.done[s[0]]).sort((a, b) => (missB(a[0]) ? 0 : 1) - (missB(b[0]) ? 0 : 1) || ((b[6] || "").includes("b") ? 1 : 0) - ((a[6] || "").includes("b") ? 1 : 0) || hasPh(b[0]) - hasPh(a[0])); /* 27 Dec 2026: missable first, then permanent boosts; 28 Dec: then the ones with a picture */
  $("#secNow").innerHTML = capList(secNow.map(secCard), "sec", 5) || '<p class="empty">No new secrets this chapter.</p>';
  $("#secNowH").innerHTML = `New secrets in Chapter ${ch} <span class="ct">${secNow.length}</span>`;
  $("#dueAll").dataset.ch2 = ch; /* HOME-PLAN D: See all opens Collect, All, at this chapter, where "Gone after …" is the first group */
  $("#dueBox").innerHTML = (capList(due.map(cCard), "due", 3) || '<p class="empty">No finds to grab before this chapter ends.</p>') + (() => { const n = missLeft(ch), o = n - due.length; return `<button class="btn ghost misnow" type="button" data-go2="missables">${o > 0 ? `${o} more you can miss in Chapter ${ch} (missions, jobs, moments)` : `Everything you can miss in Chapter ${ch}`} ›</button>`; })() + (easyNow.length ? `<details class="find easyn"><summary>Easiest in Ch ${ch} (${easyNow.length}): best grabbed now, but they turn up again later</summary><div class="gc">${easyNow.map(cCard).join("")}</div></details>` : "");
  const ue = COL.filter(c => c[7] && !st.done[c[0]] && c[4] <= ch && c[5] !== ch).sort((a, b) => (a[5] || 9) - (b[5] || 9)), ueL = COL.filter(c => c[7] && !st.done[c[0]] && c[4] > ch).length, ueDue = due.filter(c => c[7]).length;
  $("#ueH").innerHTML = `Ultimate Edition extras <span class="ct">${ue.length}</span>`;
  $("#ueBox").innerHTML = (ueDue ? `<p class="note uenote">${ueDue} more Ultimate item${ueDue > 1 ? "s are" : " is"} in the deadline list above.</p>` : "") + (capList(ue.map(cCard), "ue", 5) || '<p class="empty">All Ultimate extras open to you are claimed.</p>') + (ueL ? `<p class="note">${ueL} more in later chapters.</p>` : "");
  renderPrep(ch); renderPlan(); renderWant(); renderPN(); renderNew();
  const near = ACT.filter(a => a[5] === ch && !st.done[a[0]]).sort((a, b) => (missB(a[0]) ? 0 : 1) - (missB(b[0]) ? 0 : 1) || hasPh(b[0]) - hasPh(a[0])); /* 27 Dec 2026: anything that leaves first */
  $("#nearH").innerHTML = `Things to do near you <span class="ct">${near.length}</span>`;
  $("#nearBox").innerHTML = capList(near.map(actCard), "near", 5) || '<p class="empty">You\'ve done everything nearby.</p>';
  m2Draw({open:open.length + sides.length, near:near.length, sec:secNow.length, ue:ue.length});
  /* hide empty sections on Now (lean layout) */
  $$(".home .gc").forEach(g => { const e = g.children.length === 1 && g.firstElementChild.matches("p.empty"); g.style.display = e ? "none" : ""; const h = g.previousElementSibling; if (h && h.classList.contains("gh")) h.style.display = e ? "none" : ""; });
  $$(".home input[data-id]").forEach(i => { i.checked = !!st.done[i.dataset.id]; const c = i.closest(".it"); if (c) c.classList.toggle("done", i.checked); });
};
/* long lists on Now show the first few; the rest sit behind "Show all" (remembered until reload) */
const NOWX = new Set();
/* HOME-PLAN C7: More to do shows one list at a time; the last one picked is kept (st.nowTab, a display setting) */
const M2T = [["near", "Near you"], ["sec", "Secrets"], ["ue", "Ultimate"]]; /* 14 Dec 2026: "Side jobs" (Also open) left out now that this sits under the full mission list, which shows them */
const m2Draw = n => { const box = $("#more2"); if (!box) return; const cur = M2T.some(x => x[0] === st.nowTab) ? st.nowTab : "near"; box.dataset.t = cur;
  $("#m2s").innerHTML = M2T.filter(x => x[0] !== "ue" || !st.noUE).map(x => `<button type="button" role="tab" data-m2="${x[0]}" aria-selected="${x[0] === cur}" class="${x[0] === cur ? "on" : ""}">${x[1]}${n[x[0]] ? ` <small>${n[x[0]]}</small>` : ""}</button>`).join(""); };
document.addEventListener("click", e => { const b = e.target.closest("[data-m2]"); if (!b) return; st.nowTab = b.dataset.m2; save(); $("#more2").dataset.t = st.nowTab; document.querySelectorAll("#m2s button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); });
const capList = (cards, key, n = 6) => cards.length <= n + 2 || NOWX.has(key) ? cards.join("") : cards.slice(0, n).join("") + `<div class="capm" hidden>${cards.slice(n).join("")}</div><button class="capb" type="button" data-capk="${key}">Show all ${cards.length}</button>`;
document.addEventListener("click", e => { const b = e.target.closest(".capb"); if (!b) return; NOWX.add(b.dataset.capk); const m = b.previousElementSibling; if (m) { if (!m.innerHTML && SQLAZY.has(b.dataset.capk)) { m.innerHTML = SQLAZY.get(b.dataset.capk)(); sync(); } m.hidden = false; } b.remove(); });
const tracker = () => {
  $("#rel").value = st.rel; $("#sav").value = st.sav; $("#pj").value = st.pj; $("#pl").value = st.pl;
  const sav = Math.max(0, +st.sav || 0);
  const pf = p => p === "Professional" ? 100 : Math.max(5, 100 - PROFILES.indexOf(p) * 25);
  const rows = [["Relationship", st.rel / 4 * 100, REL[st.rel]], ["Family Savings", Math.min(100, sav / 2e6 * 100), money(sav) + " of $2M"], ["Jason", pf(st.pj), st.pj], ["Lucia", pf(st.pl), st.pl]];
  if (typeof sync === "function" && $("#tiles").innerHTML) { const h = homeNx(nextMain()); renderNow(h.m, h.b); }
  $("#meters").innerHTML = rows.map(r => `<div class="meter"><b>${r[0]}</b><div class="bar"><i class="${r[1] < 100 && r[0] !== "Family Savings" ? "warn" : ""}" style="width:${r[1].toFixed(1)}%"></i></div><em>${r[2]}</em></div>`).join("");
  let nextSet = false;
  $("#tiers").innerHTML = TIERS.map(t => { const got = sav >= t[0]; let cls = got ? "got" : ""; if (!got && !nextSet) { cls = "next"; nextSet = true; } return `<div class="tier ${cls}"><b>${money(t[0])}</b><small>${got ? "Reached" : cls === "next" ? "Next goal, " + money(t[0] - sav) + " to go" : "Locked"}</small><small>${t[1]}</small></div>`; }).join("");
};

/* navigation */
const VIEWS = ["now","missions","map","collect","more"];
const SUBS = ["home","radio","wiki","secrets","photos","looks","money","play","crime","chal","cheats","avoid","codes","trophies","tips","how","backup","look","bugs","gear","missables"];
const SUBN = {gear:"Healing, food and gear",home:"Guide",radio:"Radio",wiki:"Wiki",secrets:"Secrets",photos:"Photos",looks:"Your look",money:"Money: $2M is the target",play:"Activities",crime:"Robbery and police",chal:"Challenges and 100%",cheats:"Cheats (after the story)",avoid:"Definitely don't",look:"Look",codes:"Codes",trophies:"Trophies",tips:"Controls",how:"How it works",backup:"Backup",bugs:"Known game bugs and fixes"};
let moreLast = "";
const bkCopies = () => { const el = $("#bkCopies"); if (!el) return; const a = snaps();
  el.innerHTML = a.length ? a.map((c, i) => { let n = 0, ch = ""; try { const o = JSON.parse(c.s); n = Object.keys(o.done || {}).filter(k => o.done[k]).length; ch = o.ch ? ` · Ch ${o.ch}` : ""; } catch (e) {}
    return `<div class="row bkc"><span><b>${new Date(c.at).toLocaleString("en-GB", {weekday:"short", day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"})}</b><br><small>${c.why} · ${n} ticks${ch}</small></span><button type="button" class="btn ghost" data-bkcopy="${i}">Restore</button></div>`; }).join("") : `<p class="note">None yet.</p>`; };
/* REVIEW-2 item 7 (Emma, 5 Dec 2026: loading got slow): More pages are drawn when first opened, not all at start; a chapter change marks them to draw again */
const SUBR = {gear:() => renderGear(), money:() => renderMoney(), avoid:() => renderAvoid(), codes:() => renderCodes(), trophies:() => renderTrophies(), play:() => renderPlay(), radio:() => renderRadio(), wiki:() => renderWiki(), crime:() => renderCrime(), chal:() => renderChal(), cheats:() => renderCheats(), bugs:() => renderBugs(), missables:() => renderMiss()}, SUBD = new Set();
const subLazy = () => Object.keys(SUBR).forEach(k => { if (document.body.dataset.view === "more" && st.sub === k) SUBR[k](); else SUBD.add(k); });
/* Long pages fold (Emma 9 Dec 2026, "action all"): on Secrets, Challenges and Cheats each group (.gh + its .gc) folds, the first stays open,
   and a "Jump to" row at the top opens a group and scrolls to it. Open/closed is display only for the session; re-applied when a page re-renders. */
const FOLDP = ["secrets", "chal", "cheats"], fdOpen = {};
const fdKey = (sub, g) => sub + ":" + ((g.querySelector("b") || g).textContent.replace(/\d+(\/\d+)?|\bof\b/g, "").trim());
const fdObs = {};
const fdApply = sub => { const el = document.getElementById("sub-" + sub) || document.getElementById(sub); if (!el) return; const o = fdObs[sub]; if (o) o.disconnect();
  const body = g => { const o = []; let n = g.nextElementSibling; while (n && !n.classList.contains("gh") && n.tagName !== "H2" && !n.classList.contains("fdj")) { o.push(n); n = n.nextElementSibling; } return o; };
  const G = [...el.querySelectorAll(".gh")].filter(g => g.offsetParent !== null && body(g).some(n => n.classList.contains("gc")));
  G.forEach((g, i) => { const k = fdKey(sub, g); if (!g.dataset.fd) { g.dataset.fd = k; g.setAttribute("role", "button"); g.tabIndex = 0; g.insertAdjacentHTML("beforeend", '<span class="cgx" aria-hidden="true"></span>'); }
    const open = k in fdOpen ? fdOpen[k] : i === 0; g.classList.toggle("fdc", !open); g.setAttribute("aria-expanded", open); body(g).forEach(n => n.classList.toggle("fdh", !open)); });
  let j = el.querySelector(":scope > .fdj"); if (G.length > 2) { const h = `<span class="fdjl">Jump to</span>` + G.map(g => `<button type="button" data-fdj="${nEsc(g.dataset.fd)}">${nEsc(g.dataset.fd.split(":")[1])}</button>`).join("");
    if (!j) { j = document.createElement("div"); j.className = "jumps fdj"; const at = el.querySelector(":scope > .crumb"); at ? at.after(j) : el.prepend(j); } if (j.innerHTML !== h) j.innerHTML = h; } else if (j) j.remove();
  if (o) o.observe(el, {childList:true, subtree:true}); };
const fdWatch = sub => { if (fdObs[sub]) return; const el = document.getElementById("sub-" + sub) || document.getElementById(sub); if (!el) return; let t = 0; fdObs[sub] = new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(() => fdApply(sub)); }); fdObs[sub].observe(el, {childList:true, subtree:true}); };
document.addEventListener("click", e => { const g = e.target.closest(".gh[data-fd]"); if (g && !e.target.closest("button,a,input")) { const sub = g.dataset.fd.split(":")[0]; fdOpen[g.dataset.fd] = g.classList.contains("fdc"); fdApply(sub); return; }
  const j = e.target.closest("[data-fdj]"); if (j) { const k = j.dataset.fdj, sub = k.split(":")[0]; fdOpen[k] = true; fdApply(sub); const g = [...document.querySelectorAll(".gh[data-fd]")].find(x => x.dataset.fd === k); if (g) { g.scrollIntoView({block:"start"}); window.scrollBy(0, -jOff()); } } });
document.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".gh[data-fd]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); g.click(); } });
/* 9 Dec 2026 (Emma: "keep all work moving ... in more depth"): long pages without folds (Money, Robbery, Activities, Radio, Codes) get a sticky Jump to row built from their own headings; it rebuilds when the page re-renders */
const JRP = {money:"h2", crime:"h2", play:".gh", radio:".gh", codes:".gh", wiki:"h3.wkh"}, jrObs = {};
const jrApply = sub => { const el = document.getElementById("sub-" + sub); if (!el) return; const o = jrObs[sub]; if (o) o.disconnect();
  const hs = [...el.querySelectorAll(JRP[sub])].filter(h => h.offsetParent !== null && !h.closest(".jrw")); let j = el.querySelector(":scope > .jrw");
  if (hs.length > 2) { hs.forEach((h, i) => { h.id = h.id || `jr-${sub}-${i}`; h.style.scrollMarginTop = "calc(var(--hdrH, 56px) + 58px)"; });
    const lab = h => ((h.querySelector("b") || h).textContent || "").replace(/\s*\d+(\s*of\s*\d+)?\s*$/, "").replace(/ in Chapter.*$| and how to.*$/, "").trim();
    const html = `<span class="fdjl">Jump to</span>` + hs.map(h => `<button type="button" data-jr="${h.id}">${nEsc(lab(h))}</button>`).join("");
    if (!j) { j = document.createElement("div"); j.className = "jumps fdj jrw"; const at = el.querySelector(":scope > .crumb"); at ? at.after(j) : el.prepend(j); } if (j.innerHTML !== html) j.innerHTML = html; } else if (j) j.remove();
  if (o) o.observe(el, {childList:true, subtree:true}); };
const jrWatch = sub => { if (jrObs[sub]) return; const el = document.getElementById("sub-" + sub); if (!el) return; let t = 0; jrObs[sub] = new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(() => jrApply(sub)); }); jrObs[sub].observe(el, {childList:true, subtree:true}); };
document.addEventListener("click", e => { const b = e.target.closest("[data-jr]"); if (!b) return; const h = document.getElementById(b.dataset.jr); if (h) h.scrollIntoView({block:"start"}); });
const jOff = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdrH")) || 56) + 58;
const hdrSync = () => { const h = document.querySelector("header.top"); if (h) document.documentElement.style.setProperty("--hdrH", h.getBoundingClientRect().height + "px"); }; addEventListener("resize", hdrSync);
/* one page's drawing must never stop the tabs: the page switches first, then draws, and a drawing error shows a line in that page instead of leaving the last page up */
const safeDraw = (id, fn) => { const el = document.getElementById(id); let p = el && el.querySelector(":scope>.drawer"); if (p) p.hidden = true; try { fn(); } catch (e) { console.error(e); if (!el) return; if (!p) { p = document.createElement("p"); p.className = "note drawer"; p.innerHTML = `Part of this page didn't load. <button type="button" class="jl t" onclick="location.reload()">Try again</button>`; el.prepend(p); } p.hidden = false; } };
const setSub = s => { setTimeout(hdrSync, 40); setTimeout(() => relDraw(), 0); if (FOLDP.includes(s)) setTimeout(() => { fdWatch(s); fdApply(s); }, 30); if (JRP[s]) setTimeout(() => { jrWatch(s); jrApply(s); }, 30); st.sub = s; document.body.dataset.sub = s; $$(".sub").forEach(x => x.classList.toggle("on", x.id === "sub-" + s)); $$("#subTabs button").forEach(b => b.classList.toggle("on", b.dataset.sub === s)); $("#moreH").textContent = SUBN[s]; if (s === "secrets") { setTimeout(lzRun, 0); if (!st.secSeen) { st.secSeen = 1; save(); } } document.body.dataset.secseen = st.secSeen ? 1 : ""; if (SUBD.has(s)) { SUBD.delete(s); safeDraw("sub-" + s, SUBR[s]); } if (s === "backup") { syDraw(); if (/github\.io$/.test(location.hostname)) { const r = $("#bkMoveRow"), n = $("#bkMoveNote"); if (r) r.hidden = false; if (n) n.hidden = false; /* 12 Dec 2026 transfer check: own photos are too big for a link, so say how they move */ phAll().then(a => { const e = $("#bkMovePh"); if (e) e.textContent = a.length ? ` Your ${a.length} own photo${a.length === 1 ? "" : "s"} can't go in a link: tap Save backup file above, then on the private site use Guide → Backup → Restore from a backup file (photos are only added, nothing is replaced).` : ""; }); } runDraw(); bkCopies(); fbCount(); offInfo(); setTimeout(() => bkFileInfo(), 0); } if (s === "photos") safeDraw("sub-photos", renderGallery); if (s === "looks" && typeof renderLooks === "function") safeDraw("sub-looks", renderLooks); };
const setView = v => { document.body.dataset.view = v; lzRun(); setTimeout(() => nlinkOpen($("#v-" + v)), 0); if (v !== "map") mapHiX(); if (v !== "map" && $("#pinSheet")) { $("#pinSheet").hidden = true; $("#mapFS").hidden = true; } if (v === "map" && typeof showMap === "function") showMap(); if (v === "map" && mqPkOn) setTimeout(() => { if ($("#pinSheet").hidden && !hiId) mqPkShow(); }, 400); /* REVIEW-3 #8 (Emma, 6 Dec 2026: option A): Your look has its own bottom tab; Secrets lives in Collect (its page and address stay) */
  const act = v === "collect" && MINEC.includes(cat) ? "mine" : v === "more" && st.sub === "looks" ? "looks" : v === "more" && st.sub === "secrets" ? "collect" : v; $$(".view").forEach(s => s.classList.toggle("on", s.id === "v-" + v)); $$("#tabs button").forEach(b => { b.classList.toggle("on", b.dataset.v === act); b.setAttribute("aria-current", b.dataset.v === act ? "page" : "false"); }); $("#subTabs").hidden = ["secrets", "home", "looks"].includes(st.sub); };
let mapFrom = null;
const NAVL = {now:"Now", missions:"Missions", res:"results"};
const navLabel = vw => vw === "collect" ? (cat === "all" ? "Collect" : (CATS.find(c => c[0] === cat) || [0, "Collect"])[1]) : vw === "more" ? (st.sub === "looks" ? ((typeof LKAREA !== "undefined" && LKAREA.find(a => a[2].includes(st.lkCat))) || [0, "Your look"])[1] : (SUBN[st.sub] || "Guide").split(":")[0]) : NAVL[vw] || "where you were";
const mapBackDraw = () => { const b = $("#mapBack"); if (!b) return; b.hidden = !mapFrom; if (mapFrom) b.textContent = "\u2039 Back to " + mapFrom.label; };
/* 24 Dec 2026 (Emma: vehicles "I've finally found in my stuff because I couldn't remember ... link to this wherever we might want to go look at all vehicles and people are using wrong tab or page"; "Do a scan for further improvements like that of all varieties across the app"):
   "Also in the guide" strip on pages whose subject lives in more than one place. Key = page address; each link = [address, label, Your look tab?]. Buttons reuse the side menu's data-sn handler. */
const RELP = {
  "collect/v": [["collect/mycars", "My cars: tick what you own"], ["collect/vdb", "All vehicles: stats"], ["collect/hunt/so", "Standout sets"], ["collect/p", "Garages"], ["collect/m", "Mods and paint"]],
  "collect/mycars": [["collect/v", "Vehicles to find"], ["collect/vdb", "All vehicles: stats"], ["collect/cb", "Car builder"], ["collect/p", "Garages"]],
  "collect/vdb": [["collect/mycars", "My cars: what you own"], ["collect/cb", "Car builder"], ["collect/v", "Vehicles to find"]],
  "collect/cb": [["collect/vdb", "All vehicles: stats"], ["collect/m", "Mods and paint"], ["collect/mycars", "My cars"]],
  "collect/m": [["collect/cb", "Car builder"], ["collect/mycars", "My cars"], ["collect/p", "Garages"]],
  "collect/p": [["collect/mycars", "My cars"], ["collect/m", "Mods and paint"], ["money", "Money and savings"]],
  "collect/g": [["collect/myguns", "My guns: tick what you own"], ["collect/wdb", "Gun stats"], ["collect/wb", "Gun builder"]],
  "collect/myguns": [["collect/g", "Guns to find"], ["collect/wdb", "Gun stats"], ["collect/wb", "Gun builder"]],
  "collect/wdb": [["collect/myguns", "My guns: what you own"], ["collect/wb", "Gun builder"], ["collect/g", "Guns to find"]],
  "collect/wb": [["collect/wdb", "Gun stats"], ["collect/myguns", "My guns"]],
  "collect/c": [["collect/hunt", "Progress and hunt lists"], ["secrets", "Secrets by area"], ["chal", "Challenges and 100%"], ["trophies", "Trophies"]],
  "collect/hunt": [["collect/c", "Collectibles list"], ["chal", "Challenges and 100%"], ["trophies", "Trophies"], ["collect/mine", "My stuff"]],
  "collect/s": [["looks", "Clothes: every piece", "ci"], ["looks", "Outfit ideas", "of"], ["looks", "My items: owned and wanted", "mine"]],
  "collect/u": [["looks", "Clothes: every piece", "ci"], ["cheats", "Cheats"], ["collect/mine", "My stuff"]],
  "collect/mine": [["collect/mycars", "My cars"], ["collect/myguns", "My guns"], ["looks", "My clothes and looks", "mine"], ["collect/hunt", "Progress and hunt lists"]],
  "looks": [["collect/s", "Clothes and style shops"], ["collect/mine", "My stuff: cars, guns and more"]],
  "secrets": [["side/sec", "Secrets list with rewards"], ["codes", "Safe, door and computer codes"], ["collect/c", "Collectibles"]],
  "codes": [["secrets", "Secrets by area"], ["money", "Money and loot"]],
  "cheats": [["codes", "Safe, door and computer codes"], ["collect/u", "Ultimate Edition extras"]],
  "money": [["crime", "Robbery and police"], ["codes", "Safe codes"], ["collect/p", "Garages and properties"]],
  "crime": [["money", "Money and savings"], ["codes", "Safe codes"]],
  "play": [["chal", "Challenges and 100%"], ["collect/c", "Collectibles"], ["trophies", "Trophies"]],
  "chal": [["trophies", "Trophies"], ["collect/hunt", "Progress and hunt lists"], ["play", "Activities and hobbies"]],
  "trophies": [["chal", "Challenges and 100%"], ["collect/hunt", "Progress and hunt lists"]],
  "missables": [["avoid", "Don't: mistakes you can't undo"], ["missions", "Your chapter"]],
  "avoid": [["missables", "Missables, chapter by chapter"], ["bugs", "Known game bugs"]],
  "bugs": [["avoid", "Don't: mistakes you can't undo"]],
  "tips": [["how", "How it works: rules and mechanics"]],
  "how": [["tips", "Controls: which button does what"]]
};
const PGHELP = {
  "collect/all": "Start with the cards marked Gone after a chapter: they're the ones you can lose. The chapter bar shows other chapters without changing your save.",
  "collect/c": "Open a set's Hunt list and tick spots as you go; it points you to the next nearest one, the quickest route round the map.",
  "collect/g": "A gun marked Gone after a chapter has to be grabbed in that chapter. Shop guns and their special versions are in Gun stats.",
  "collect/v": "Only tracker-free cars sell to Moses, and each card shows the tracker. Every car in the game is under All vehicles.",
  "collect/hunt": "Totals first, then each set. Open a set, tick spots as you find them, and follow the next nearest one.",
  "collect/mine": "Mark Wanted on anything you're saving for: it shows here and on the map, so you can head straight there.",
  "collect/mycars": "Tick Owned on cars in your garage. Register a gift car straight away: gifts don't come back.",
  "collect/myguns": "Tick Owned on guns you keep. The Sidearm and Longarm badges show which slot each one takes.",
  "collect/vdb": "Open a class to see its cars. Each car's page says if it has a tracker, needs a key and what it costs to register.",
  "collect/wdb": "Best first in each class. Compare two guns from a gun's page before you spend money.",
  "collect/wb": "Pick a gun and try parts: the ratings and total price change before you spend anything.",
  "collect/cb": "Pick a vehicle and try upgrades: the price and ratings change before you spend anything.",
  "collect/p": "Take the free garages first. Each card shows how many cars fit, the price and any car that comes with it.",
  "collect/m": "Specialist mod shops fit parts the others can't; each car's page names its specialist.",
  "collect/s": "Each card says where the item is found or earned. For shop clothes, use Your look.",
  "collect/u": "Each card says where to claim it. Rather not see them? Turn Ultimate items off in Your look.",
  "secrets": "Permanent boosts come first because they make everything else easier. Each card says where, what to do and what you get.",
  "looks": "Pick Jason or Lucia, then what to change. Tap a shop on any card to see it on the map.",
  "money": "Family Savings can't be lost, so pay big payouts in. Cash you carry is lost if you're busted or killed: bank it at an ATM.",
  "crime": "Check who buys an item before you steal it: each buyer pays their own rate. How to lose the police is here too.",
  "play": "Each activity says what it pays or unlocks, so you can start with the ones that raise your skills.",
  "chal": "Tick each challenge as you finish it; a finished set unlocks the reward shown on its card.",
  "cheats": "Each cheat shows its code and how you unlock it. Tick the ones you've earned and your totals count them.",
  "codes": "Search the place you're standing in (a shop or house name) to find its code fastest.",
  "trophies": "Tick trophies as they pop; your totals on the Hunt list keep count.",
  "missables": "Check your chapter before its last mission: anything still open here is gone after it. Make a manual save first.",
  "avoid": "Read this at the start of each chapter: none of these can be undone later.",
  "tips": "Search works too: type a move or button, like dodge or Focus.",
  "how": "Open this when something surprises you: police, Focus, people and money rules in plain words.",
  "bugs": "If something seems broken, check here first: each bug has its known fix or way round it.",
  "gear": "You can only carry so much: check the carry limit before you buy more.",
  "backup": "Save a backup after each session. A sync code keeps your phone and another device in step."
};
const relDraw = () => { document.querySelectorAll("nav.rel").forEach(n => { n.hidden = true; }); const v = document.body.dataset.view; let k = "", box = null;
  if (v === "collect") { k = "collect/" + cat; box = $("#relCol"); }
  else if (v === "more" && st.sub && st.sub !== "home") { k = st.sub; const sb = $("#sub-" + st.sub); if (sb) { box = sb.querySelector(":scope>nav.rel"); if (!box) { box = document.createElement("nav"); box.className = "rel"; box.setAttribute("aria-label", "Also in the guide"); sb.prepend(box); } } }
  const L = RELP[k] || [], hp = PGHELP[k]; if (!box || (!L.length && !hp)) return;
  box.innerHTML = `<div class="relrow">${hp ? `<button type="button" class="pghb" data-pgh aria-expanded="false">? About this page</button>` : ""}${L.length ? `<b>Also:</b>` : ""}${L.map(x => `<button type="button" data-sn="${x[0]}"${x[2] ? ` data-snlk="${x[2]}"` : ""}>${x[1]} ›</button>`).join("")}</div>${hp ? `<p class="pgh" hidden>${hp}</p>` : ""}`; box.hidden = false; };
/* 27 Dec 2026 (Emma: page guides that help without crowding the page): "? About this page" opens two plain lines on what the page is for */
document.addEventListener("click", e => { const b = e.target.closest("[data-pgh]"); if (!b) return; const p = b.closest("nav.rel").querySelector(".pgh"); if (!p) return; p.hidden = !p.hidden; b.setAttribute("aria-expanded", String(!p.hidden)); });
/* 27 Dec 2026 (Emma: folding menus, "too many clicks"): every fold you open or close stays that way next time (per page and heading; cards keep their own open state). Kept apart from progress, never in backups. */
const FOLDK = "leonida-folds"; let FOLD = {}; try { FOLD = JSON.parse(localStorage.getItem(FOLDK) || "{}") || {}; } catch (e) { FOLD = {}; }
const foldKey = d => { if (d.closest(".it,#itemPg,#lightbox,#welcome,.sheet")) return ""; const s = d.querySelector(":scope>summary"); if (!s) return ""; const v = document.body.dataset.view || ""; const up = d.parentElement && d.parentElement.closest("details"), us = up && up.querySelector(":scope>summary"); return v + "/" + (v === "collect" ? cat : v === "more" ? st.sub || "" : "") + "|" + (us ? us.textContent.replace(/[\d,.%]+/g, "").trim().slice(0, 30) + ">" : "") + s.textContent.replace(/[\d,.%]+/g, "").replace(/\s+/g, " ").trim().slice(0, 50); };
let foldU = null; document.addEventListener("click", e => { const sm = e.target.closest("summary"); foldU = sm ? sm.parentElement : null; }, true); /* only a fold the user opened or closed is remembered, not the page's own defaults */
document.addEventListener("toggle", e => { const d = e.target; if (!(d instanceof HTMLDetailsElement) || !d.isConnected || d !== foldU) return; foldU = null; const k = foldKey(d); if (!k) return; FOLD[k] = d.open ? 1 : 0; try { localStorage.setItem(FOLDK, JSON.stringify(FOLD)); } catch (er) {} }, true);
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType !== 1) continue; (n.tagName === "DETAILS" ? [n] : n.querySelectorAll("details")).forEach(d => { const k = foldKey(d); if (k && k in FOLD && d.open !== !!FOLD[k]) d.open = !!FOLD[k]; }); } }).observe(document.body, {childList:true, subtree:true});
const go = (v, push) => {
  let ch = null;
  const prev = document.body.dataset.view, prevH = navHash(), prevL = prev ? navLabel(prev) : "", y0 = window.scrollY;
  if (v === "mine") v = "collect/mine";
  if (/^collect\//.test(v) || (v === "collect" && !push)) { const p = v.split("/"); cat = CATS.some(c => c[0] === p[1]) ? p[1] : "all"; if (cat === "wdb" || cat === "vdb") dbSort = p[2] || "class"; if (cat === "hunt") { huK = p[2] && isHu(p[2]) ? p[2] : ""; huA = ""; } $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === cat)); v = "collect"; renderCollect(); }
  if (/^ch[1-5]$/.test(v)) { ch = +v.slice(2); v = "missions"; st.fch = ch; save(); renderFiltered(); }
  if (v === "story" || v === "now") v = "missions"; /* 14 Dec 2026: Now merged into Missions, the landing page */
  const msSd = /^side(\/(all|boost|sec|rew))?$/.test(v); if (msSd) { const t = v.split("/")[1]; if (t) st.sdT = t; v = "missions"; } if (v === "missions") msTab(msSd);
  if (v === "ultimate") v = "collect";
  if (v === "more") { setSub("home"); moreLast = "home"; }
  const sub = SUBS.includes(v) ? v : null;
  if (sub) { setSub(v); moreLast = v; v = "more"; }
  if (!VIEWS.includes(v) || v === "now") { v = "missions"; msTab(false); }
  $("#q").value = "";
  if (v === "map" && push && prev && prev !== "map") mapFrom = {h:prevH, label:prevL};
  setView(v);
  if (push) { navTo(ch ? "ch" + ch : msSd ? "side" : sub && sub !== "home" ? sub : v === "collect" ? colHash() : v, false, y0); window.scrollTo(0, 0); }
  mapBackDraw(); relDraw();
  /* 15 Dec 2026 (Emma: Missions "always pulls me back down the page" from the bottom tab): only a chapter page centres the next mission; the Missions tab opens at the top */ if (v === "missions" && push && !msSd && ch) { const n = $(".panel.on .ms.next"); if (n) setTimeout(() => n.scrollIntoView({block:"center"}), 30); }
};
/* one place that turns an address into a screen: #q=... (search), #i=... (an item), #collect/..., a view or a More page */

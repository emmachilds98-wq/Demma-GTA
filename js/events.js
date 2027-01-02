/* js/events.js: name links in card text, share links and playthroughs, ticking with Undo, the main click and change handlers.
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* REVIEW-3 #1 (6 Dec 2026): shop, salon, place and story-mission names in a card's text open that place or mission. The name index is built once;
   a card's text is linked the first time it opens (text only, never inside links, buttons or headings; whole names, case as written;
   the first mention of each name; never a link to the card itself). Chain names (several shops of one name) open the map search for them. */
let NIX = null;
const nameIx = () => { if (NIX) return NIX; const m = new Map(), add = (n, a) => { n = String(n || "").trim(); if (n.length < 5 || !/[A-Z]/.test(n) || m.has(n)) return; m.set(n, a); };
  const byName = {}; [SHOPS, MODS, PNS, STY].forEach(L => L.forEach(x => (byName[x[1]] = byName[x[1]] || []).push(x[0])));
  Object.keys(byName).forEach(n => add(n, byName[n].length > 1 ? {mq:n} : {mpin:byName[n][0]})); add("Ammu-Nation", {mq:"Ammu-Nation"}); add("Pay 'n' Spray", {mq:"Pay 'n' Spray"});
  if (typeof SALM !== "undefined") SALM.forEach(x => add(x[0], {mpin:x[1]}));
  ALL.forEach(x => { if (/\s/.test(x.n)) add(x.n, {jump:x.id}); });
  /* 13 Dec 2026 (Emma: every mention of a mission, side job, secret, encounter or activity opens its guide card): names of those cards join the index */
  [[SECRETS, 1, 0], [ENC, 1, 0], [ACT, 2, 0]].forEach(([L, ni, ii]) => L.forEach(x => { const n = String(x[ni]); if (/\s/.test(n)) add(n, {jump:x[ii]}); }));
  if (typeof WALK !== "undefined") Object.keys(WALK).forEach(k => /^sq/.test(k) && WALK[k].parts.forEach(p => { if (p[0] && /\s/.test(p[0])) add(p[0], {jump:k}); }));
  /* 24 Dec 2026 scan: garage names in card text open their Garages card */
  COL.forEach(c => { if (c[1] === "p") { const n = String(c[2]).split(" (")[0]; if (/\s/.test(n)) add(n, {jump:c[0]}); } });
  GPL.forEach((p, k) => { if (/\s/.test(p[0]) || p[0].length >= 8) add(p[0], {mplc:k}); });
  /* other spellings in card text (content lane, optional NAMEAL in data: {"Starlet Motel": "The Starlet Motel" or an item id}) */
  if (typeof NAMEAL !== "undefined") Object.keys(NAMEAL).forEach(n => { const t = NAMEAL[n], a = m.get(t) || (mapAll("all").some(i => i.id === t) ? {mpin:t} : ALL.some(x => x.id === t) ? {jump:t} : null); if (a) add(n, a); });
  /* 2 Jan 2027 (upgrade plan A3): cars and guns by their full name open their page; a car also without its year when only one car has that name. One-word gun names (Wrench, Hammer) stay plain text */
  { const c = {}; VDB.forEach(v => { const n = v[1].replace(/^'\d\d /, ""); (c[n] = c[n] || []).push(v[0]); }); VDB.forEach(v => { if (/\s/.test(v[1])) add(v[1], {ipg:v[0]}); }); Object.keys(c).forEach(n => { if (c[n].length === 1 && /\s/.test(n)) add(n, {ipg:c[n][0]}); }); }
  WDB.forEach(w => { if (/\s/.test(w[1]) && w[0] !== "w46") add(w[1], {ipg:w[0]}); }); WUNQ.forEach(u => { if (u[2] && /\s/.test(u[1])) add(u[1], {ipg:u[2]}); });
  plNames().forEach(([n, id]) => { if (n.length > 3 && !m.has(n)) m.set(n, {ipg:id}); }); /* plan A4: people */
  const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  NIX = {m, re:new RegExp("(?<![\\w'’-])(" + [...m.keys()].sort((a, b) => b.length - a.length).map(esc).join("|") + ")(?![\\w’-])", "g")}; return NIX; };
const nlinkify = el => { if (!el || el.dataset.nl) return 0; el.dataset.nl = 1; const ix = nameIx(), it = el.closest(".it"), sx = el.closest("[data-self]"), self = it ? it.dataset.mid : sx ? sx.dataset.self : "", used = new Set(); let n = 0;
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode:t => t.parentElement.closest("a,button,h1,h2,h3,h4,summary,label,textarea,.nlk,.hd") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT}), nodes = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  nodes.forEach(t => { const tx = t.nodeValue; ix.re.lastIndex = 0; let mm, last = 0; const frag = document.createDocumentFragment();
    while ((mm = ix.re.exec(tx))) { const nm = mm[1], a = ix.m.get(nm); if (used.has(nm) || !a || Object.values(a)[0] === self || (a.mplc !== undefined && String(a.mplc) === self)) continue; used.add(nm);
      frag.append(tx.slice(last, mm.index)); const b = document.createElement("button"); b.type = "button"; b.className = "nlk"; const k = Object.keys(a)[0]; b.dataset[k] = a[k]; b.textContent = nm; const wk = k === "jump" && wkOf(a[k]); if (wk) { b.classList.add("wk"); b.title = "Full walkthrough in " + wkWhere(wk); } b.setAttribute("aria-label", (k === "jump" ? (wk ? "Full walkthrough: " : "Open the guide for ") : k === "ipg" ? "Open the page for " : "On the map: ") + nm); frag.append(b); last = mm.index + nm.length; n++; }
    if (last) { frag.append(tx.slice(last)); t.replaceWith(frag); } });
  return n; };
const nlinkOpen = root => (root || document).querySelectorAll(".it.open > .bdy:not([data-nl])").forEach(nlinkify);
const NLX = ["#itemPg", "#nextBox", "#missList"]; { let nq = 0; const mo = new MutationObserver(() => { if (nq) return; nq = setTimeout(() => { nq = 0; NLX.forEach(k => { const c = $(k); if (c) [...c.children].forEach(x => { if (!x.dataset.nl && !x.matches("button,h1,h2,h3")) nlinkify(x); }); }); }, 30); });
  NLX.forEach(k => { const c = $(k); if (c) mo.observe(c, {childList:true}); }); }
/* 11 Dec 2026 (Emma: "make sure all the info they want to transfer will definitely work"): everything she keeps is in st (ticks, notes, moved and own pins, my list, waypoint, map filters, settings, chapter, Your look, Found/Owned); a code or link now also carries her other playthroughs as _runs. Old codes without _runs still restore. */
/* other playthroughs that came with a code or file: added, or replacing one of the same name; the one being restored is never stored twice */
const runsIn = o => { const rr = o._runs; delete o._runs; if (!Array.isArray(rr) || !rr.length) return; try { let a = []; try { a = JSON.parse(localStorage.getItem("leonida-guide-runs") || "[]"); } catch (e) {} if (!Array.isArray(a)) a = []; const nm = o.run || "Playthrough 1"; a = a.filter(x => x.name !== nm); rr.forEach(r => { if (r && r.name && r.s && r.name !== nm) { const i = a.findIndex(x => x.name === r.name); if (i >= 0) a[i] = r; else a.push(r); } }); localStorage.setItem("leonida-guide-runs", JSON.stringify(a)); } catch (e) {} };
const bkObj = () => { let r = []; try { r = JSON.parse(localStorage.getItem("leonida-guide-runs") || "[]"); } catch (e) {} return Array.isArray(r) && r.length ? Object.assign({}, st, {_runs:r}) : st; };
const makeCode = () => "LFG1." + btoa(unescape(encodeURIComponent(JSON.stringify(bkObj()))));
/* Share-progress link and separate playthroughs (11 Dec 2026, HANDOFF §4 item 7; GAPS-SITES tools 1 and 2).
   Link: #b=LFG2.<deflate, base64url> (LFG1 where the browser can't compress). Opening one only fills the Restore box: nothing is replaced until she taps Restore,
   and Restore keeps a copy first (snap) as before. Playthroughs: other runs sit in localStorage["leonida-guide-runs"] as whole saved states;
   switching or starting one first snaps the current save, stores it under its name, then loads the other and reloads. Nothing here deletes a run. */
const b64u = u8 => { let b = ""; for (let i = 0; i < u8.length; i += 32768) b += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const u8b64 = t => { const b = atob(t.replace(/-/g, "+").replace(/_/g, "/")); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const zip = async (txt, un) => { const cs = un ? new DecompressionStream("deflate-raw") : new CompressionStream("deflate-raw"); const w = new Blob([txt]).stream().pipeThrough(cs); return new Uint8Array(await new Response(w).arrayBuffer()); };
const makeLink = async () => { let c = makeCode(); try { if (typeof CompressionStream !== "undefined") c = "LFG2." + b64u(await zip(JSON.stringify(bkObj()))); } catch (e) {} return location.href.split("#")[0] + "#b=" + c; };
const anyCode = async s => { s = (s || "").trim(); const m = /#b=(LFG[12]\..+)$/.exec(s); if (m) s = decodeURIComponent(m[1]); if (!s.startsWith("LFG2.")) return s;
  try { const t = new TextDecoder().decode(await zip(u8b64(s.slice(5)), 1)); return "LFG1." + btoa(unescape(encodeURIComponent(t))); } catch (e) { return ""; } };
/* Cross-device sync (private site only; Emma 11 Dec 2026: "how can we make keeping between devices easier").
   Each person makes their own sync code here (friends with the same share link keep separate progress). The server
   (functions/api/sync.js, Workers KV) keeps one copy per code; the app sends only a hash of the code. Every sync is a
   three-way merge, item by item: base = what both had at the last sync (localStorage "leonida-guide-sb:<id>"), local, remote.
   A value changed here since the base wins, otherwise the other device's; when both changed and one side removed it, the side
   that kept it wins, so a tick is never lost. Joining an existing code keeps everything on both sides (the other device wins
   only where both have a value). Device-only settings (map style, text size and the like) never travel. st.sync = {c, id, v, at}
   lives in the playthrough, so each playthrough syncs (or not) on its own. A copy goes to "Copies on this phone" before
   anything from the other device is applied. Syncs on open, on coming back to the app, and 4 s after a change. */
const SY_DEV = new Set(["bkNag", "sync", "keySaved", "keyLater", "mapStyle", "mapSat", "mapLab", "mapNight", "mapFold", "pinOp", "a2hs", "persistAsk", "bkFileAt", "bkAt", "offCh", "offAt", "lkSz", "lkSm", "lkBig", "reduce", "style", "look", "sub", "nowTab", "dbTab", "run", "dnOpen", "hf", "hfo", "myTab", "colOnly"]);
const syJ = x => JSON.stringify(x), syIsM = x => !!x && typeof x === "object" && !Array.isArray(x);
const syData = o => { const d = {}; Object.keys(o).forEach(k => { if (!SY_DEV.has(k) && o[k] !== undefined) d[k] = o[k]; }); return JSON.parse(syJ(d)); };
const syPick = (b, l, r, join) => { const jb = syJ(b), jl = syJ(l), jr = syJ(r); if (join) return r !== undefined ? r : l; if (jl === jr) return l; if (jl !== jb && jr !== jb) return l === undefined ? r : l; return jl !== jb ? l : r; };
const syMerge = (B, L, R, join) => { const o = {}; new Set([...Object.keys(B), ...Object.keys(L), ...Object.keys(R)]).forEach(k => { const b = B[k], l = L[k], r = R[k];
  if (syIsM(l) && syIsM(r)) { const bb = syIsM(b) ? b : {}, ll = syIsM(l) ? l : {}, rr = syIsM(r) ? r : {}, m = {};
    new Set([...Object.keys(bb), ...Object.keys(ll), ...Object.keys(rr)]).forEach(j => { const v = syPick(bb[j], ll[j], rr[j], join); if (v !== undefined) m[j] = v; }); o[k] = m; }
  else { const v = syPick(b, l, r, join); if (v !== undefined) o[k] = v; } }); return o; };
const SYA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", syNorm = c => (c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/[01IOL]/g, ""), syFmt = c => c.replace(/(.{4})(?=.)/g, "$1-");
const syNew = () => { const a = crypto.getRandomValues(new Uint8Array(16)); return [...a].map(x => SYA[x % SYA.length]).join(""); };
const syId = async c => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("demma-sync:" + c)))].map(b => b.toString(16).padStart(2, "0")).join("");
const syBK = id => "leonida-guide-sb:" + id.slice(0, 16), syBase = id => { try { return JSON.parse(localStorage.getItem(syBK(id)) || "null"); } catch (e) { return null; } };
let syBusy = false, syMsg = "", syOff = false, syT = 0, syApplying = false, syPend = "";
const syNow = async (join) => { clearTimeout(syT); const S = st.sync; if (!PRIV || !S || !S.id || syBusy) return; syBusy = true; syMsg = "Syncing…"; syDraw();
  try { for (let i = 0; i < 4; i++) {
    const r = await fetch("api/sync?id=" + S.id, {cache:"no-store"}); if (r.status === 503) { syOff = true; syMsg = ""; return; } if (!r.ok) throw new Error("HTTP " + r.status); syOff = false;
    const R = await r.json(), L = syData(st), B = syBase(S.id), J = join || !B || syGuard(B, L);
    const M = R.v ? syMerge(J ? {} : B, L, R.data || {}, J) : L;
    let v = R.v | 0; if (!R.v || syJ(M) !== syJ(R.data)) { const p = await fetch("api/sync?id=" + S.id, {method:"PUT", headers:{"content-type":"application/json"}, body:syJ({base:v, data:M})}); if (p.status === 409) continue; if (!p.ok) throw new Error("HTTP " + p.status); v = (await p.json()).v; }
    try { localStorage.setItem(syBK(S.id), syJ(M)); } catch (e) {}
    const changed = syJ(M) !== syJ(L), rl = changed && (syJ(M.noUE) !== syJ(L.noUE) || syJ(M.spo) !== syJ(L.spo));
    if (changed) { snap("before sync from another device"); const keep = {}; Object.keys(st).forEach(k => { if (SY_DEV.has(k)) keep[k] = st[k]; }); st = migrate(Object.assign(keep, M)); }
    st.sync = Object.assign(S, {v, at:Date.now()}); syApplying = true; save(); syApplying = false;
    if (rl) { location.reload(); return; } if (changed) { try { tracker(); renderFiltered(); } catch (e) {} toast("Updated from your other device"); }
    syMsg = ""; return; }
    throw new Error("busy"); } catch (e) { syMsg = navigator.onLine === false ? "Offline: will sync when you're back online." : "Couldn't sync just now (" + e.message + "). It tries again on its own."; }
  finally { syBusy = false; syDraw(); } };
syQ = () => { if (!st.sync && PRIV) { syAuto(); return; } if (syApplying || !st.sync || !PRIV) return; clearTimeout(syT); syT = setTimeout(() => syNow(), 4000); };
/* 30 Dec 2026 (Emma's iPhone Home Screen app opened empty and every tick was gone; "make sure it doesn't happen again from any device"). On the private site:
   1. Automatic backup: a device with no sync code gets its own at once and syncs every change (each profile and each friend has their own code, so saves never mix).
   2. A wiped device finds its copy again through the backup key = the sync code, kept outside the app: saved in the phone's Passwords (iCloud Keychain / the browser's
      password manager, offered on every device of that account), emailed or copied. A one-line reminder stays until the key is saved once (st.keySaved).
   3. An app that opens empty shows "Welcome back?" first: the Passwords list offers the key, Restore brings the copy back; "I'm new" goes on to the welcome.
   4. A much smaller save never replaces a fuller one: in syNow, a device that lost more than half its ticks since the last sync takes the cloud copy instead (syGuard).
   The cloud keeps every overwritten copy for 60 days (functions/api/sync.js). */
const syDone = o => Object.keys((o && o.done) || {}).filter(k => o.done[k]).length;
const syGuard = (B, L) => { const b = syDone(B), l = syDone(L); return b >= 10 && l < b / 2; };
let syAutoOn = false;
const syAuto = async () => { if (!PRIV || st.sync || st.wNeed || syOff || syAutoOn) return; syAutoOn = true; try { const c = syNew(); st.sync = {c, id:await syId(c), v:0, at:0, auto:1}; save(); syNow(); keyNag(); } catch (e) {} syAutoOn = false; };
const keyUser = () => "GTA VI saves";
const keyForm = (mode) => `<form class="keyf" data-keyf="${mode}" autocomplete="on"><label>Name<input name="username" autocomplete="username" value="${nEsc(keyUser())}" autocapitalize="off"></label><label>Backup key<input name="password" type="${mode === "save" ? "text" : "password"}" autocomplete="${mode === "save" ? "new-password" : "current-password"}" autocapitalize="characters" spellcheck="false" ${mode === "save" ? `value="${syFmt(st.sync.c)}" readonly` : 'placeholder="Tap here: your phone may offer it"'}></label><button class="btn" type="submit">${mode === "save" ? "Save in my Passwords" : "Restore my ticks"}</button></form>`;
const keySheet = () => { if (!st.sync) return; const el = document.createElement("div"); el.id = "keySh"; el.className = "keysh"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  const link = location.href.split("#")[0].split("?")[0] + "#sync=" + syFmt(st.sync.c);
  el.innerHTML = `<div class="keyb"><button type="button" class="lkx" data-keyx aria-label="Close">×</button><h2>Keep your backup key</h2><p>Your ticks are backed up online on their own. If this phone ever clears the app, this key brings them back on any device. Save it once in one of these ways:</p>${keyForm("save")}<div class="row"><a class="btn ghost" href="mailto:?subject=${encodeURIComponent("My GTA VI guide backup key")}&body=${encodeURIComponent("Backup key: " + syFmt(st.sync.c) + "\nOpen this to get my ticks back on any device:\n" + link)}" data-keyok>Email it to myself</a><button type="button" class="btn ghost" data-keycopy>Copy key</button></div><p class="note">Keep it to yourself: anyone with the key and the site link can see and change your ticks.</p><div class="msg" id="keyM"></div></div>`;
  document.body.append(el); };
const keyNag = () => { if (!PRIV || !st.sync || st.keySaved || $("#keyNag") || +(st.keyLater || 0) > Date.now()) return; const d = document.createElement("div"); d.id = "keyNag"; d.setAttribute("role", "status");
  d.innerHTML = `<span>Your ticks back up online on their own. Save your backup key once, so a cleared phone can get them back.</span><button type="button" class="btn" data-keyopen>Save my key</button><button type="button" class="btn ghost" data-keylater>Later</button>`; document.body.prepend(d); };
const keyDone = how => { st.keySaved = how || 1; save(); const n = $("#keyNag"); if (n) n.remove(); };
const rsOpen = () => { const el = document.createElement("div"); el.id = "keySh"; el.className = "keysh rs"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = `<div class="keyb"><h2>Welcome back?</h2><p>This app has no ticks on this device. If you've used the guide before, your ticks are backed up online: pick your backup key (your phone may offer it from Passwords) and tap Restore.</p>${keyForm("restore")}<div class="msg" id="keyM"></div><button type="button" class="btn ghost wide" data-rsnew>I'm new here</button></div>`; document.body.append(el); };
document.addEventListener("submit", async e => { const f = e.target.closest("[data-keyf]"); if (!f) return; e.preventDefault(); const m = $("#keyM");
  if (f.dataset.keyf === "save") { keyDone("pw"); if (m) { m.className = "msg"; m.textContent = "If your phone offered to save it, tap Save. You can also email or copy it below."; } setTimeout(() => { f.remove(); }, 400); return; }
  const c = syNorm(f.password.value); if (c.length < 12) { m.className = "msg err"; m.textContent = "That key looks too short. It has 16 letters and numbers."; return; }
  m.className = "msg"; m.textContent = "Looking for your ticks…"; try { const id = await syId(c), r = await fetch("api/sync?id=" + id, {cache:"no-store"}); const R = r.ok ? await r.json() : null;
    if (!R || !R.v) { m.className = "msg err"; m.textContent = r.ok ? "No saves found for that key. Check it and try again." : "Couldn't reach the backup just now. Try again with signal."; return; }
    snap("before restoring from the backup key"); st.sync = {c, id, v:0, at:0}; delete st.wNeed; st.keySaved = "restored"; save(); await syNow(true); m.textContent = `Restored ${syDone(st)} ticks.`; setTimeout(() => location.reload(), 700); }
  catch (er) { m.className = "msg err"; m.textContent = "Couldn't restore just now (" + er.message + "). Try again."; } });
document.addEventListener("click", e => { const t = e.target;
  if (t.closest("[data-keyopen]")) { keySheet(); return; } if (t.closest("[data-keylater]")) { st.keyLater = Date.now() + 2 * 864e5; save(); $("#keyNag").remove(); return; }
  if (t.closest("[data-keyx]")) { $("#keySh").remove(); return; } if (t.closest("[data-keyok]")) { keyDone("mail"); return; }
  if (t.closest("[data-keycopy]")) { try { navigator.clipboard.writeText(syFmt(st.sync.c)).catch(() => {}); } catch (er) {} keyDone("copy"); const m = $("#keyM"); if (m) { m.className = "msg"; m.textContent = "Copied. Paste it somewhere safe, like Notes."; } return; }
  if (t.closest("[data-rsnew]")) { $("#keySh").remove(); if (typeof welcome === "function") welcome(); } });
if (PRIV && !st.wNeed) setTimeout(() => { if (!st.sync) syAuto(); else keyNag(); }, 1500);
const syAgo = t => { if (!t) return "not yet"; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : new Date(t).toLocaleDateString("en-GB", {day:"numeric", month:"short"}); };
const syDraw = () => { const box = $("#syBox"), ui = $("#syUI"); if (!box || !ui) return; box.hidden = !PRIV; if (!PRIV) return; const S = st.sync;
  ui.innerHTML = syOff ? `<p class="note">Sync isn't switched on for the private site yet. Your progress is safe on this device; use a backup file or progress link meanwhile.</p>`
  : S ? `<p class="note">This device syncs with code <b class="sycode">${syFmt(S.c)}</b>. Last synced: ${syAgo(S.at)}.${syMsg ? " " + nEsc(syMsg) : ""}</p>
<div class="row"><button class="btn" type="button" data-sy="now">Sync now</button><button class="btn ghost" type="button" data-sy="link">Copy link for my other device</button><button class="btn ghost" type="button" data-keyopen>Save my backup key</button></div>
<p class="note">On your other phone, tablet or PC, open that link (or type the code below "Join"), and its ticks, notes, pins and wish list join these. Keep the code to yourself: anyone with it and the site link can see and change your progress. Your own photos stay on each device.</p>
<div class="row"><button class="btn ghost" type="button" data-sy="stop">Stop syncing this device</button></div><div class="msg" id="syM"></div>`
  : `<p class="note">Ticks, notes, your own pins, wish list and story progress can follow you between phone, tablet and PC. Each person makes their own sync code, so friends using the same site link keep their own progress.</p>
<div class="row"><button class="btn" type="button" data-sy="start">Start syncing this device</button></div>
<p class="note">Already syncing on another device? Type its code, or open the link it gives you:</p>
<div class="row"><input id="syIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" aria-label="Sync code" value="${nEsc(syPend ? syFmt(syPend) : "")}"><button class="btn" type="button" data-sy="join">Join</button></div><div class="msg" id="syM"></div>`; };
document.addEventListener("click", async e => { const b = e.target.closest("[data-sy]"); if (!b) return; const a = b.dataset.sy, m = () => $("#syM");
  if (a === "start" || a === "join") { const c = a === "start" ? syNew() : syNorm(($("#syIn") || {}).value); if (c.length < 12) { if (m()) { m().className = "msg err"; m().textContent = "That code looks too short. It has 16 letters and numbers."; } return; }
    snap(a === "start" ? "before starting sync" : "before joining sync"); st.sync = {c, id:await syId(c), v:0, at:0}; syPend = ""; save(); syDraw(); await syNow(a === "join"); if (m() && !syMsg) { m().className = "msg"; m().textContent = a === "start" ? "Syncing. Now tap Copy link for my other device." : "Joined. Ticks from both devices are now on each."; } }
  else if (a === "now") syNow();
  else if (a === "link" && st.sync) { const u = location.href.split("#")[0].split("?")[0] + "#sync=" + syFmt(st.sync.c); try { await navigator.clipboard.writeText(u); if (m()) { m().className = "msg"; m().textContent = "Link copied. Send it to yourself and open it on the other device."; } } catch (er) { if (m()) { m().className = "msg"; m().textContent = u; } } }
  else if (a === "stop" && st.sync) { delete st.sync; save(); syDraw(); } });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && st.sync) syNow(); });
if (PRIV) setTimeout(() => { if (st.sync) syNow(); }, 1500);
const RUNK = "leonida-guide-runs", RUN_KEEP = ["noUE", "spo", "look", "style", "mapStyle", "mapSat", "mapLab", "mapNight", "reduce", "a2hs", "persistAsk", "secSeen", "lookTouched", "lkNoUE", "pinOp"];
const runsGet = () => { try { const a = JSON.parse(localStorage.getItem(RUNK) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const runName = () => st.run || "Playthrough 1";
const runStoreCur = a => { const nm = runName(); a = a.filter(r => r.name !== nm); a.push({name:nm, at:Date.now(), s:JSON.stringify(st)}); return a; };
const runPut = (a, next) => { try { localStorage.setItem(RUNK, JSON.stringify(a)); localStorage.setItem("leonida-guide", next); return true; } catch (e) { toast("This phone's storage is full: nothing was switched. Make a backup file first."); return false; } };
const runSwitch = nm => { const a0 = runsGet(), r = a0.find(x => x.name === nm); if (!r || nm === runName()) return; snap("before switching playthrough"); const a = runStoreCur(a0).filter(x => x.name !== nm); if (runPut(a, r.s)) location.reload(); };
const runNew = (nm, extra) => { nm = String(nm || "").trim().slice(0, 40) || "Playthrough " + (runsGet().length + 2); if (nm === runName() || runsGet().some(r => r.name === nm)) { toast("That name is taken: pick another."); return; }
  snap("before starting a new playthrough"); const fresh = {done:{}, ch:1, rel:3, sav:5000, pj:"Professional", pl:"Professional", reveal:{}, shield:true, v2:1, run:nm}; RUN_KEEP.forEach(k => { if (st[k] !== undefined) fresh[k] = st[k]; }); Object.assign(fresh, extra || {});
  if (runPut(runStoreCur(runsGet()), JSON.stringify(fresh))) location.reload(); };
const runDraw = () => { const el = $("#runBox"); if (!el) return; const a = runsGet().filter(r => r.name !== runName()), ago = t => new Date(t).toLocaleDateString("en-GB", {day:"numeric", month:"short"});
  const cnt = r => { try { return Object.values(JSON.parse(r.s).done || {}).filter(Boolean).length; } catch (e) { return 0; } };
  el.innerHTML = `<p><b>Now playing:</b> ${nEsc(runName())} · ${Object.values(st.done).filter(Boolean).length} ticks</p>`
    + (a.length ? `<div class="gc">${a.map(r => `<div class="it"><div class="nm">${nEsc(r.name)}</div><p class="note">${cnt(r)} ticks · left ${ago(r.at)}</p><div class="row"><button class="btn ghost" type="button" data-runsw="${nEsc(r.name)}">Switch to this one</button></div></div>`).join("")}</div>` : "")
    + `<div class="row"><input type="text" id="runNm" maxlength="40" placeholder="Name, e.g. Second run" aria-label="Name for a new playthrough"><button class="btn ghost" type="button" id="runNewB">Start a new playthrough</button></div>`; };
/* REVIEW-2 items 5 and 6 (Emma, 5 Dec 20:59): a backup FILE with the save and her own photos; restoring keeps a copy first and only ADDS photos (never deletes) */
const b64 = blob => new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.onerror = () => res(""); r.readAsDataURL(blob); });
const fmtMB = n => n < 1e6 ? Math.max(1, Math.round(n / 1e3)) + " KB" : (n / 1e6).toFixed(1) + " MB";
const bkFileInfo = async () => { const el = $("#bkFileN"); if (!el) return; const ph = await phAll(), sz = ph.reduce((t, x) => t + ((x.blob && x.blob.size) || 0), 0) * 1.37 + JSON.stringify(st).length;
  el.textContent = `About ${fmtMB(sz)}${ph.length ? `, with ${ph.length} photo${ph.length === 1 ? "" : "s"}` : ", no photos of your own yet"}.${st.bkFileAt ? ` Last saved ${new Date(st.bkFileAt).toLocaleDateString("en-GB", {day:"numeric", month:"short"})}.` : ""}`;
  const k = $("#bkKeep"); if (k) { let ok = null; try { ok = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null; } catch (e) {} const sa = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
    k.textContent = ok ? "This browser has agreed to keep the guide's data." : sa ? "Opened from your Home Screen, so the data is kept between visits. A backup file is still the safe copy." : "In a browser tab, the data can be cleared if you don't visit for a while. Add the guide to your Home Screen, and save a backup file now and then."; } };
const bkFileSave = async () => { const ph = await phAll(), photos = [];
  for (const x of ph) if (x.blob) photos.push({item:x.item, name:x.name || "", at:x.at || 0, type:x.blob.type || "image/jpeg", data:await b64(x.blob)});
  const txt = JSON.stringify({app:"leonida-guide", v:1, at:Date.now(), state:bkObj(), photos}), d = new Date(), nm = `gta-guide-backup-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
  const f = new File([txt], nm, {type:"application/json"}); let done = false;
  try { if (navigator.canShare && navigator.canShare({files:[f]})) { await navigator.share({files:[f], title:"GTA VI guide backup"}); done = true; } } catch (e) { if (e && e.name === "AbortError") return; }
  if (!done) { const u = URL.createObjectURL(f), a = document.createElement("a"); a.href = u; a.download = nm; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  st.bkAt = st.bkFileAt = Date.now(); save(); bkFileInfo(); toast(`Backup file ready (${fmtMB(txt.length)})`); };
const bkFileLoad = async file => { const m = $("#rsMsg"); let o = null; try { o = JSON.parse(await file.text()); } catch (e) {}
  if (!o || o.app !== "leonida-guide" || !o.state || typeof o.state.done !== "object") { m.className = "msg err"; m.textContent = "That isn't a guide backup file."; return; }
  snap("before restoring a file"); runsIn(o.state); st = migrate(Object.assign({done:{}, ch:2, rel:3, sav:0, pj:"Professional", pl:"Professional"}, o.state)); st.v2 = 1; save(); tracker(); renderFiltered(); bkCopies();
  let n = 0; const have = new Set((await phAll()).map(x => x.item + "|" + (x.name || "") + "|" + (x.at || 0))), d = await phDB();
  if (d) for (const x of o.photos || []) { if (!x || !x.data || have.has(x.item + "|" + (x.name || "") + "|" + (x.at || 0))) continue; try { const bin = atob(x.data), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    await new Promise(res => { const tx = d.transaction("p", "readwrite"); tx.objectStore("p").add({item:x.item, name:x.name, blob:new Blob([u8], {type:x.type || "image/jpeg"}), at:x.at || Date.now()}); tx.oncomplete = () => { n++; res(); }; tx.onerror = () => res(); }); } catch (e) {} }
  await phLoad(); bkFileInfo(); m.className = "msg"; m.textContent = `Restored from the file${n ? `, and ${n} photo${n === 1 ? "" : "s"} added` : ""}. A copy of what you had is kept under Copies on this phone.`; };
document.addEventListener("change", e => { if (e.target.id === "bkFileIn" && e.target.files[0]) { bkFileLoad(e.target.files[0]); e.target.value = ""; } });
/* ask once for storage that the browser won't clear on its own (Safari clears unused site data after about a week outside the Home Screen) */
try { if (navigator.storage && navigator.storage.persist && !st.persistAsk) navigator.storage.persisted().then(p => { if (p) return; return navigator.storage.persist().then(r => { st.persistAsk = r ? 2 : 1; save(); }); }).catch(() => {}); } catch (e) {}
const readCode = s => { try { s = (s || "").trim(); if (!s.startsWith("LFG1.")) return false; const o = JSON.parse(decodeURIComponent(escape(atob(s.slice(5))))); if (!o || typeof o !== "object" || typeof o.done !== "object") return false; snap("before restoring a code"); runsIn(o); st = migrate(Object.assign({done:{}, ch:2, rel:3, sav:0, pj:"Professional", pl:"Professional"}, o)); st.v2 = 1; save(); tracker(); renderFiltered(); return true; } catch (e) { return false; } };
phLoad();
/* events */
document.addEventListener("input", e => { if (e.target.id === "mapQ") { mapQ = e.target.value; renderMap(); mqSug(); clearTimeout(drawLY.qt); drawLY.qt = setTimeout(() => { if (LM) { drawLY(); lyQFit(); } }, 250); } });
/* 11 Dec 2026 (Emma: "keep working on the further improvements"): typing in the map search lists the best matches (things to do, places, map spots); tap one to fly there and open it. The search still filters the map as before. */
const mqSug = () => { const el = $("#mqS"); if (!el) return; const q = mapQ.trim().toLowerCase(); if (q.length < 2) { el.hidden = true; el.innerHTML = ""; return; }
  const sc = n => { n = String(n || "").replace(/<[^>]*>/g, "").toLowerCase(); return n.startsWith(q) ? 0 : n.includes(" " + q) ? 1 : n.includes(q) ? 2 : 9; }, out = [];
  mapAll(mapCalm() ? "all" : undefined).forEach(i => { const v = sc(i.n); if (v < 9 && !(mapNoSp && (i.ch || 0) > (st.ch || 1))) out.push({v, n:String(i.n).replace(/<[^>]*>/g, ""), k:"p:" + i.id, t:(MTYPES.find(t => t[0] === i.t) || [0, ""])[1], c:(MTYPES.find(t => t[0] === i.t) || [0, 0, "#888"])[2], a:`data-mpin="${i.id}"`}); });
  plList().forEach(p => { const v = sc(p.n); if (v < 9) out.push({v: v + 0.2, n:p.n, t:(PCM[p.c] || [0, "Place"])[1], k:"g:" + p.k, c:"#7d8799", a:`data-mplc="${p.k}"`}); });
  if (q.length > 2) LYS().forEach(k => { const L0 = LAYERS[k]; let m = 0; L0.pts.forEach((pt, i) => { if (m > 3 || lyPtSp(k, pt)) return; const v = sc(pt[3]); if (v < 9) { m++; out.push({v: v + 0.4, n:String(pt[3]), t:L0.name, k:"l:" + k + ":" + i, c:LYC[k] || "#7a5cff", a:`data-mlyp="${k}:${i}"`}); } }); });
  out.sort((a, b) => a.v - b.v || a.n.length - b.n.length); const top = out.slice(0, 12), on = k => mqPk.some(p => p.k === k); /* + picks a pin to show with others */
  el.innerHTML = top.length ? top.map(x => `<div class="mqr"><button type="button" role="option" ${x.a}><i style="--c:${x.c}"></i><span>${nEsc(x.n)}</span><small>${nEsc(x.t)}</small></button><button type="button" class="mqp${on(x.k) ? " on" : ""}" data-mqp="${nEsc(x.k)}" data-n="${nEsc(x.n)}" data-c="${x.c}" aria-pressed="${on(x.k)}" aria-label="Pick ${nEsc(x.n)} to show with others">${on(x.k) ? "✓" : "+"}</button></div>`).join("") + (mqPk.length ? `<div class="mqg"><button type="button" data-mqgo>Show ${mqPk.length} picked</button><button type="button" data-mqclr>Clear picks</button></div>` : "") : `<p class="note">Nothing by that name. The map below shows anything whose details match.</p>`;
  el.hidden = false; };
const mqPkLL = k => { if (k[0] === "p") { const i = mapAll("all").find(x => x.id === k.slice(2)); return i && g2ll(...placeOf(i).g); } if (k[0] === "g") { const p = GPL[+k.slice(2)]; return p && g2ll(p[2], p[3]); } const [, l, i] = k.split(":"), p = LAYERS[l].pts[+i]; return p && g2ll(p[0], p[1]); };
const mqPkGo = k => k[0] === "p" ? openPin(k.slice(2)) : k[0] === "g" ? openPlace(+k.slice(2)) : openLY(k.split(":")[1], +k.split(":")[2]);
document.addEventListener("click", e => { const pk = e.target.closest("[data-mqp]"); if (pk) { e.stopPropagation(); const k = pk.dataset.mqp, at = mqPk.findIndex(p => p.k === k); if (at >= 0) mqPk.splice(at, 1); else { const ll = mqPkLL(k); if (ll) mqPk.push({k, ll, n:pk.dataset.n, c:pk.dataset.c, go:() => mqPkGo(k)}); } const y = $("#mqS").scrollTop; mqSug(); $("#mqS").scrollTop = y; return; }
  if (e.target.closest("[data-mqclr]")) { e.stopPropagation(); mqPk = []; mqPkOn = false; if (hiId === "pick") mapHiX(); mqSug(); return; }
  if (e.target.closest("[data-hiall]")) mqPkOn = false; const go = e.target.closest("[data-mqgo]"); if (go) { setTimeout(() => mqPkShow(true), 60); }
  const b = e.target.closest("#mqS button"); if (b) { mapQ = ""; const i = $("#mapQ"); if (i) i.value = ""; $("#mqS").hidden = true; renderMap(); drawLY(); return; } if (!e.target.closest("#mqS, #mapQ")) { const el = $("#mqS"); if (el) el.hidden = true; } }, true);
document.addEventListener("focusin", e => { if (e.target.id === "mapQ" && mapQ.trim().length > 1) mqSug(); });
const lyQFit = () => { const q = lyQ(); if (!q || !LM || lyQFit.q === q) { if (!q) lyQFit.q = ""; return; } lyQFit.q = q; const pts = []; LYS().filter(k => mapL[k] && !lySp(k)).forEach(k => LAYERS[k].pts.forEach(p => { if (String(p[3]).toLowerCase().includes(q) && !lyPtSp(k, p)) pts.push(g2ll(p[0], p[1])); })); const its = mapItems().map(i => g2ll(...placeOf(i).g)); const all = pts.concat(its); if (pts.length && all.length === 1) LM.setView(all[0], Math.max(LM.getZoom(), 3.5)); else if (pts.length && all.length) LM.fitBounds(all, {padding:[40, 40], maxZoom:3.5}); };
/* ticking: one place that saves and refreshes, plus a short undo bar after each tick */
/* 13 Dec 2026 (Emma: "if I should have collected an item in a mission maybe ask when I tick it which did I collect"): ticking a mission or side job with finds
   tied to it (COL_LINK: d = during it, b = before it, u = it unlocks) asks which she got; only the ones she picks are ticked. Nothing else changes. */
const gAskIds = id => { const seen = new Set(); return (LINKS_BY[id] || []).filter(x => { const k = (SAMEG[x[0]] || [x[0]]).join(); if (seen.has(k) || st.done[x[0]]) return false; seen.add(k); return true; }); };
const GREL = {d:"Grab it during this mission", b:"Grab it before this mission", u:"This mission unlocks it"};
const gAsk = id => { pickFix(); const L = gAskIds(id), c0 = chOf(id), G0 = c0 ? chGrp(c0) || {"": c0.o.map((o, i) => i)} : {}, G = Object.keys(G0).filter(g => !(st.pick && (g ? id + ":" + g : id) in st.pick)), C = G.length ? c0 : null; if (!L.length && !C) return; let el = $("#gask"); if (!el) { el = document.createElement("div"); el.id = "gask"; el.className = "gask"; document.body.appendChild(el); }
  el.innerHTML = `<div class="gaskin" role="dialog" aria-modal="true" aria-labelledby="gaskH"><h3 id="gaskH">${nameOf(id)}: ${L.length ? "what did you get?" : "which did you pick?"}</h3>${C ? (G.length > 1 || G[0] ? `<p class="note">${G.length > 1 ? `This one has ${G.length} separate decisions: pick one for each.` : "Pick what you chose here."} You can skip any you don't remember.</p>` : "") + G.map(g => `<fieldset class="gpk"><legend>${g ? "Decision " + g : L.length ? "Which did you pick?" : "So the guide can show what follows from it."}</legend>${G0[g].map(i => { const o = C.o[i]; return `<label class="gar"><input type="radio" name="gpk${g}" data-gk="${g ? id + ":" + g : id}" value="${i}"><span><b>${String(o[1]).replace(/^Choice \d+:\s*/, "")}</b>${o[2] ? `<small>${o[2]}</small>` : ""}</span></label>`; }).join("")}</fieldset>`).join("") : ""}${L.length ? `<p class="note">Tick what you have. Anything you leave stays on your lists${L.some(x => x[1] !== "u") ? " and in Missables" : ""}.</p>` : ""}${L.map(x => `<label class="gar"><input type="checkbox" value="${x[0]}"><span><b>${nameOf(x[0])}</b><small>${GREL[x[1]] || ""}</small></span></label>`).join("")}<div class="row"><button class="btn" type="button" data-gask="ok" data-gid="${id}">${L.length ? (C ? "Save" : "Tick these") : G.length > 1 ? "Save my picks" : "Save my pick"}</button> <button class="btn ghost" type="button" data-gask="no">Not now</button></div></div>`;
  el.hidden = false; };
document.addEventListener("click", e => { const g = $("#gask"); if (!g || g.hidden) return; const b = e.target.closest("[data-gask]"); if (!b && e.target !== g) return; e.stopPropagation();
  if (b && b.dataset.gask === "ok") { g.querySelectorAll('input[data-gk]:checked').forEach(pr => pickSet(pr.dataset.gk, +pr.value)); const ids = [...g.querySelectorAll('input[type="checkbox"]:checked')].map(i => i.value); ids.forEach(x => doneSet(x, true)); if (ids.length) toast(`Ticked ${ids.length} item${ids.length === 1 ? "" : "s"}`); }
  g.hidden = true; }, true);
const doneSet = (id, v) => { (SAMEG[id] || [id]).forEach(x => { st.done[x] = v; }); if (typeof v6Row === "function" && V6R()[id]) { v6Row(id, v); toast(v ? "Every spot marked found on the map too" : "Its map spots are unticked too"); } save(); if (/^rd\d/.test(id)) renderRadio(); if (id.startsWith("go")) { goSync(); save(); renderGops(); renderChal(); } if (id.startsWith("cl-") || id.startsWith("hc")) renderChal(); if (id.startsWith("cl-") || id.startsWith("ct-")) renderCheats(); sync(); if (/^m[jl]/.test(id) && $("#lkGrid")) renderLooks(); };
const undoBar = (id, el) => { const c = el && el.closest(".it, label"), nm = c && (c.querySelector(".nm") || c), name = nm ? nm.textContent.trim().replace(/\s+/g, " ").slice(0, 60) : (() => { try { return String(nameOf(id) || "").replace(/<[^>]*>/g, "").slice(0, 60); } catch (er) { return ""; } })(); $("#toast").hidden = true; $("#undoT").textContent = name ? "Ticked: " + name : "Ticked"; const u = $("#undo"); u.dataset.id = id; u.hidden = false; clearTimeout(undoBar.t); undoBar.t = setTimeout(() => u.hidden = true, 5000); };
$("#undoB").addEventListener("click", () => { const u = $("#undo"), id = u.dataset.id; u.hidden = true; clearTimeout(undoBar.t); if (id === "clr") clrUndo(); else if (id) { doneSet(id, false); toast("Unticked"); } });
document.addEventListener("change", e => {
  const t = e.target;
  if (t.matches("select[data-gbg]")) { const b = gbState().b[gbState().cur]; b.w = t.value; const kit = gbKit(gbRow(b.w)).kit; Object.keys(b.p).forEach(k => { if (!kit[k] || (k === "mag" ? !gbMags(gbRow(b.w))[+b.p[k].slice(1)] : !kit[k].includes(b.p[k]))) delete b.p[k]; }); save(); renderCollect(); return; }
  if (t.matches("select[data-cbg]")) { const b = cbState().b[cbState().cur]; b.v = t.value; const kit = cbKit(VDB.find(x => x[0] === b.v)).kit; Object.keys(b.p).forEach(k => { if (!kit[k] || !kit[k].includes(b.p[k])) delete b.p[k]; }); save(); renderCollect(); return; }
  if (t.matches("select[data-cbp]")) { const b = cbState().b[cbState().cur]; if (t.value) b.p[t.dataset.cbp] = t.value; else delete b.p[t.dataset.cbp]; save(); renderCollect(); return; }
  if (t.matches("select[data-gbp]")) { const b = gbState().b[gbState().cur]; if (t.value) b.p[t.dataset.gbp] = t.value; else delete b.p[t.dataset.gbp]; save(); renderCollect(); return; }
  if (t.matches("input[data-phadd]")) { phAdd(t.dataset.phadd, [...t.files]); t.value = ""; return; }
  if (t.id === "phImp") { $("#phRes").textContent = "Saving…"; phImport([...t.files]); t.value = ""; return; }
  if (t.matches("input[data-hcn]")) { hcSet(+t.dataset.hcn, t.value); return; }
  if (t.matches("input[data-id]")) { const id = t.dataset.id; if (t.checked) undoBar(id, t); doneSet(id, t.checked); if (t.checked) gAsk(id); return; }
  if (t.id === "rel") st.rel = +t.value;
  else if (t.id === "pj" || t.id === "pl") st[t.id] = t.value;
  else return;
  save(); tracker();
});
$("#sav").addEventListener("input", e => { st.sav = Math.max(0, +e.target.value || 0); save(); tracker(); });
document.addEventListener("click", e => {
  const hs = e.target.closest("[data-hcs]"); if (hs) { const i = +hs.dataset.hcs; hcSet(i, ((st.hcn || {})[i] || 0) + +hs.dataset.d); return; }
  const rwg = e.target.closest("[data-rwbig]"); if (rwg) { rwBig(rwg.dataset.rwbig, rwg.dataset.u); return; }
  const gv = e.target.closest("[data-gview]"); if (gv) { lbOpen(gv.dataset.gview, +gv.dataset.gi); return; }
  const gf = e.target.closest("[data-gf]"); if (gf) { galF = gf.dataset.gf; renderGallery(); return; }
  if (e.target.closest("[data-galall]")) { galAll = !galAll; renderGallery(); return; }
  if (e.target.closest("[data-storymap]")) { go("map", true); setTimeout(() => { const s = storyAt(); if (LM && s) { LM.setView(s.ll, Math.max(LM.getZoom(), 3)); openStory(); } }, 120); return; }
  const gm = e.target.closest("[data-gmap]"); if (gm) { const r = gm.dataset.gmap; go("map", true); setTimeout(() => { const j = JUMPS.find(x => x[0] === r); if (LM && j) LM.setView(g2ll(j[2], j[3]), j[4] + .5); }, 150); return; }
  const lb = e.target.closest("[data-lb]"); if (lb) { lbOpen(lb.dataset.lb, +lb.dataset.li); return; }
  const lbd = e.target.closest("[data-lbdel]"); if (lbd) { if (lbd.dataset.sure) { const id = lbd.dataset.lbid; phDel(+lbd.dataset.lbdel).then(() => { if (picsOf(id).length) lbOpen(id, 0); else $("#lightbox").hidden = true; }); } else { lbd.dataset.sure = 1; lbd.textContent = "Tap again to delete"; } return; }
  if (e.target.closest("[data-lbx]") || e.target.id === "lightbox") { $("#lightbox").hidden = true; return; }
  if (e.target.id === "phClr") { const b = e.target; if (b.dataset.sure) { phClear(); b.textContent = "Delete all my photos"; delete b.dataset.sure; toast("Photos deleted"); } else { b.dataset.sure = 1; b.textContent = "Tap again: this deletes every photo"; } return; }
  const tg = e.target.closest(".tg");
  if (tg) { const it = tg.closest(".it"); const id = it.dataset.mid; const op = !it.classList.contains("open"); it.classList.toggle("open", op); tg.setAttribute("aria-expanded", op); if (op) nlinkify(it.querySelector(":scope > .bdy")); if (!it.closest("#v-res")) { if (op) openSet.add(id); else openSet.delete(id); $$(`.it[data-mid="${id}"]`).forEach(x => { if (x !== it && !x.closest("#v-res")) x.classList.toggle("open", op); }); } return; }
  const lk = e.target.closest("[data-lk]");
  if (lk) { st.look = st.look || {}; st.look[lk.dataset.lk] = lk.dataset.lv; st.lookTouched = 1; save(); applyLook(); return; }
  if (e.target.closest("#lookReset")) { st.look = {}; st.lookTouched = 1; save(); applyLook(); return; }
  if (e.target.closest("[data-mapback]")) { const f = mapFrom; mapFrom = null; while (ovClose()); if (f) { route(f.h.slice(1), true); scrollBack(f.h); } mapBackDraw(); return; }
  const ssb = e.target.closest("[data-ss]"); if (ssb) { st.sScope = ssb.dataset.ss; save(); search($("#q").value); return; }
  if (e.target.closest("[data-hiall]")) { mapHiX(); $("#pinSheet").hidden = true; return; }
  const mpi = e.target.closest("[data-mpin],[data-mplc],[data-matm],[data-mq]"); if (mpi) { lyOnly = ""; const d = mpi.dataset; if (d.matm !== undefined) { lyVis.add("atm"); } if (d.mq) { mapQ = d.mq; const mi = $("#mapQ"); if (mi) mi.value = d.mq; } go("map", true);
    setTimeout(() => { if (!LM) return; if (d.mpin) { const i = mapAll("all").find(x => x.id === d.mpin); if (i) LM.setView(g2ll(...placeOf(i).g), Math.max(LM.getZoom(), 3.5)); try { openPin(d.mpin); } catch (er) {} if (i) mapHi("p:" + i.id, [{ll:g2ll(...placeOf(i).g), n:i.n, c:(MTYPES.find(t => t[0] === i.t) || [0, 0, "#ff2e88"])[2], go:() => openPin(i.id)}]); } else if (d.mplc) { const k = +d.mplc, p = GPL[k]; LM.setView(g2ll(p[2], p[3]), 4); openPlace(k); mapHi("g:" + k, [{ll:g2ll(p[2], p[3]), n:p[0], c:(PCM[placeCat(p)] || [0, 0, "#ff2e88"])[2], go:() => openPlace(k)}]); } else renderMap(); }, 250); return; }
  const sdb = e.target.closest("[data-sdf]"); if (sdb) { st.sdF = sdb.dataset.sdf; save(); renderSide(); return; }
  const rsw = e.target.closest("[data-runsw]"); if (rsw) { runSwitch(rsw.dataset.runsw); return; }
  if (e.target.closest("#runNewB")) { runNew(($("#runNm") || {}).value); return; }
  if (e.target.closest("#bkMove")) { makeLink().then(u => { location.href = "https://demma-gta.pages.dev/#" + u.split("#")[1]; }); return; }
  if (e.target.closest("#bkLink")) { makeLink().then(u => { const m = $("#bkLinkMsg"); const done = t => { if (m) { m.className = "msg"; m.textContent = t; } };
    if (navigator.share) navigator.share({title:"GTA VI guide progress", url:u}).then(() => done("Link shared.")).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(() => done(`Link copied (${Math.round(u.length / 1000) || 1} KB).`)).catch(() => done(u)); else done(u); }); return; }
  const sdm = e.target.closest("[data-sdm]"); if (sdm) { SDMORE.add(sdm.dataset.sdm); renderSide(); return; }
  const sdt = e.target.closest("[data-sdt]"); if (sdt) { st.sdT = sdt.dataset.sdt; save(); renderSide(); return; }
  const msm = e.target.closest("[data-msmap]"); if (msm) { const m = ALL.find(x => x.id === msm.dataset.msmap), sp = m && msSpot(m); if (!sp) return; go("map", true); setTimeout(() => { if (!LM) return; const ll = g2ll(sp.g[0], sp.g[1]); LM.setView(ll, Math.max(LM.getZoom(), 3.5)); mapHi("ms:" + m.id, [{ll, n:m.n, c:"#ff2e88", go:() => { if (m === nextMain()) openStory(); }}]); }, 250); return; }
  const gsp = e.target.closest("[data-gosp]"); if (gsp) { const w = gsp.dataset.gosp; cat = "wdb"; dbSort = "sp"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "wdb")); renderCollect(); go("collect", true); setTimeout(() => { const el = w ? $(`.it.wvc[data-wv="${w}"]`) : [...$$(".view.on .gh")].pop(); if (el) { el.scrollIntoView({block:"start"}); window.scrollBy(0, -70); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); } }, 60); return; }
  const lsl = e.target.closest("[data-lksal]"); if (lsl) { lkV.sal = +lsl.dataset.lksal; lkV.show = 48; if (!["h", "c", "k", "mag", "b", "m", "n"].includes(st.lkCat)) st.lkCat = "h"; save(); if ($("#pinSheet")) $("#pinSheet").hidden = true; go("looks", true); return; }
  const qb = e.target.closest("[data-qshow],[data-qtick],[data-qgo],[data-qstep]"); if (qb) { const d = qb.dataset;
    if (d.qstep) { const k = d.qstep.lastIndexOf(":"), qi = d.qstep.slice(0, k), n = +d.qstep.slice(k + 1); go("map", true); setTimeout(() => { qDraw(qi, 0); qGo(qi, n); }, 300); return; }
    if (d.qshow) { go("map", true); setTimeout(() => qDraw(d.qshow, 1), 300); return; }
    if (d.qtick) { const [id, n] = [d.qtick.slice(0, d.qtick.lastIndexOf(":")), +d.qtick.slice(d.qtick.lastIndexOf(":") + 1)]; st.qtick = st.qtick || {}; const a = (st.qtick[id] || []).filter(x => x !== n); if (a.length === qDone(id).length) a.push(n); st.qtick[id] = a; save();
      document.querySelectorAll(`[data-qtick="${id}:${n}"]`).forEach(b => { const on = a.includes(n); b.classList.toggle("d", on); b.textContent = on ? "✓" : n + 1; });
      if (hiId === "q:" + id) { const c = $("#pinSheet").querySelector(".note"); qDraw(id, 0); } return; }
    if (d.qgo) { const k = d.qgo.lastIndexOf(":"); qGo(d.qgo.slice(0, k), +d.qgo.slice(k + 1)); return; } }
  const wpb = e.target.closest("[data-wpt]"); if (wpb) { const [x, y, r] = wpb.dataset.wpt.split(",").map(Number), nm = wpb.dataset.wn || "Walkthrough spot"; go("map", true);
    setTimeout(() => { if (!LM) return; const ll = g2ll(x, y); $("#pinSheet").hidden = true; LM.setView(ll, Math.max(LM.getZoom(), r > 300 ? 2.5 : r ? 3.2 : 4)); mapHi("w:" + x + "," + y, [{ll, n:nm + (r ? ` (rough spot, within about ${r} m)` : ""), c:"#ff2e88"}]); if (r && LHi) L.circle(ll, {radius:r / 16, weight:1.5, dashArray:"5 5", color:"#ff2e88", fillOpacity:.1, interactive:false}).addTo(LHi); }, 250); return; }
  const lyl = e.target.closest("[data-lyleft]"); if (lyl) { lyLeftShow(lyl.dataset.lyleft); return; }
  const rwb = e.target.closest("[data-rwd],[data-rwoff]"); if (rwb) { if (rwb.dataset.rwd) { const sh = rwb.closest("[data-rwpt]"); rwSet(rwb.dataset.rwd); if (LM) drawLY(); if (sh) openLY("rw", +sh.dataset.rwpt); } else { mapL.rw = 0; lyOnly = ""; mfSave(); if (LM) renderMap(); rwDraw(); toast("Car spots hidden on the map"); } return; }
  if (lyOnly && e.target.closest("[data-wpt]")) lyOnly = "";
  const lyb = e.target.closest("[data-lyo],[data-mly],[data-mlyp],[data-lytick],[data-lyreset],[data-lyall]"); if (lyb) { const d = lyb.dataset;
    if (d.lyo) { lyShow(d.lyo, true); return; }
    if (d.mly) { lyShow(d.mly); return; }
    if (d.lyall) { const k = d.lyall; if (lyOpen.has(k)) { lyOpen.delete(k); mapHiX(); drawLY(); const rt = lyRt(k), j = Math.max(0, LAYERS[k].pts.findIndex((_, x) => !rt.includes(x))); openLY(k, j); } else lyShow(k); return; }
    if (d.mlyp) { $("#lightbox").hidden = true; const [k, i] = d.mlyp.split(":"), n = +i, pt = LAYERS[k] && LAYERS[k].pts[n]; if (!pt) return; if (lyOnly || (k === "rw" && !lyb.closest("#pinSheet"))) lyOnly = k === "rw" ? k : ""; if (!lyOnly) lyVis.add(k); mapOff = false; mfSave(); go("map", true); setTimeout(() => { if (!LM) return; drawLY(); LM.setView(g2ll(pt[0], pt[1]), Math.max(LM.getZoom(), 4)); openLY(k, n); mapHi("l:" + k + ":" + n, [{ll:g2ll(pt[0], pt[1]), n:pt[3], c:LYC[k] || "#7a5cff", go:() => openLY(k, n)}]); }, 250); return; }
    if (d.lytick) { const [k, i] = d.lytick.split(":"), n = +i; st.route = st.route || {}; const a = (st.route[k] || []).filter(x => x !== n); if (a.length === lyRt(k).length) a.push(n); st.route[k] = a; save(); drawLY(); openLY(k, n); return; }
    if (d.lyreset) { if (!d.sure) { d.sure = 1; lyb.textContent = "Tap again to reset the route"; return; } const k = d.lyreset; if (st.route) delete st.route[k]; save(); drawLY(); openLY(k, 0); toast("Route reset: start again at the first stop"); return; } }
  const jp = e.target.closest("[data-jump]");
  if (jp) { jumpTo(jp.dataset.jump); return; }
  const dn = e.target.closest("[data-done]");
  if (dn) { undoBar(dn.dataset.done, null); doneSet(dn.dataset.done, true); gAsk(dn.dataset.done); return; } /* 27 Dec 2026 journey check: "Mark done" gets the same Undo bar as a tick box */
  if (e.target.closest("[data-trk]")) { const t = $("#trk"); t.open = true; t.scrollIntoView({block:"start", behavior:"smooth"}); return; }
  const nb = e.target.closest("[data-note]"); if (nb) { const id = nb.dataset.note, w = nb.closest(".acts") && nb.closest(".acts").previousElementSibling; if (!w || !w.classList.contains("mynw")) return; w.innerHTML = `<div class="noted"><textarea aria-label="Your note" maxlength="1000" placeholder="Anything to remember: where you left a car, what you still need">${nEsc(noteOf(id))}</textarea><div class="row"><button class="btn" data-nsave="${id}" type="button">Save note</button>${noteOf(id) ? `<button class="btn ghost" data-ndel="${id}" type="button">Delete</button>` : ""}</div></div>`; w.querySelector("textarea").focus(); return; }
  const ns = e.target.closest("[data-nsave],[data-ndel]"); if (ns) { const id = ns.dataset.nsave || ns.dataset.ndel, w = ns.closest(".mynw"), v = ns.dataset.nsave ? w.querySelector("textarea").value.trim() : ""; st.notes = st.notes || {}; if (v) st.notes[id] = v; else delete st.notes[id]; save(); document.querySelectorAll(`.mynw[data-nid="${id}"]`).forEach(x => { x.innerHTML = noteHtml(id); }); document.querySelectorAll(`[data-note="${id}"]`).forEach(x => { x.textContent = v ? "Edit note" : "Add note"; }); return; }
  const sh = e.target.closest("[data-share]"); if (sh) { shareItem(sh.dataset.share, !!sh.dataset.shmap); return; }
  const shp = e.target.closest("[data-shp]"); if (shp) { const n = shp.dataset.shn || "Map spot"; shareLink(n, "GTA VI map: " + n, "p=" + shp.dataset.shp); return; }
  const myb = e.target.closest("[data-myadd],[data-myopen],[data-mysave],[data-mydel],[data-near],[data-look],[data-pgo],[data-plan],[data-planmap]"); if (myb && myClick(myb)) return;
  const pn = e.target.closest("[data-pin]"); if (pn) { openPin(pn.dataset.pin); return; }
  const pd = e.target.closest("[data-pdone]"); if (pd) { const id = pd.dataset.pdone, v = !st.done[id]; doneSet(id, v); renderMap(); openPin(id); if (v) gAsk(id); return; }
  if (e.target.closest("[data-pclose]")) { $("#pinSheet").hidden = true; renderIxRail(); return; }
  const ixb = e.target.closest("[data-ix]"); if (ixb) { const id = ixb.dataset.ix; if (ixb.closest("#mapIx") && ixCur === id && !$("#pinSheet").hidden && $("#pinSheet .ixp")) { $("#pinSheet").hidden = true; renderIxRail(); } else openIx(id); return; }
  const mf = e.target.closest("[data-mf]"); if (mf) { const k = mf.dataset.mf; if (k === "open") { $("#pinSheet").hidden = true; renderMapFS(); $("#mapFS").hidden = false; return; } if (k === "more") { mapMoreOn = !mapMoreOn; const mm = $("#mapMore"); if (mm) { mm.innerHTML = mapMoreHtml(); mm.hidden = !mapMoreOn; } mf.classList.toggle("on", mapMoreOn); mf.setAttribute("aria-expanded", mapMoreOn); renderIxRail(); return; } if (k === "key") { mfOpen.key = 1; $("#pinSheet").hidden = true; renderMapFS(); $("#mapFS").hidden = false; setTimeout(() => { const g = $('#mapFS [data-mfg="key"]'); if (g) { g.open = true; g.scrollIntoView({block:"start"}); } }, 60); return; } if (k === "close") { $("#mapFS").hidden = true; return; } if (k === "fs") { mapFull(!document.body.classList.contains("mapfs")); return; } if (k === "wp") { $("#pinSheet").hidden = true; if (LM && st.wp) LM.flyTo(st.wp, Math.max(LM.getZoom(), 3.5), {duration:0.6}); return; } if (k === "story") { const s = storyAt(); if (LM && s) { LM.flyTo(s.ll, Math.max(LM.getZoom(), 3), {duration:0.6}); openStory(); } return; } if (k === "wpx") { $("#pinSheet").hidden = true; setWp(null); return; } if (k === "fold") { st.mapFold = !mapFold(); save(); renderMap(); return; }
    if (k !== "off" && k !== "fold") mapOff = false;
    if (lyOnly && !/^(night|pnm|pop|peek|done|off|fold|focus)$/.test(k)) { lyOnly = ""; } if (k === "lyonly") { $("#pinSheet").hidden = true; mapHiX(); renderMap(); return; }
    if (/^(reset|alloff|allon)$|^(ixo|px):/.test(k)) lyVis.clear(); else if (k.startsWith("ly:")) lyVis.delete(k.slice(3)); else if (k === "atm") lyVis.delete("atm");
    if (k === "reset") { mapFocus = false; mapK = {}; mapF = {...MF_DEF}; mapPC = {...PC_DEF}; mapWho = "all"; mapReg = "all"; mapUE = false; mapHideDone = false; mapNoSp = false; mapDue = false; mapATM = false; mapMS = true; mapL = LYON(); mapMine = true; mapWant = false; }
    else if (/^ix[o10]:/.test(k)) { const g = MIDX.find(x => x[0] === k.slice(4)), ms = g ? ixMem(g) : []; if (mapCalm()) mapMine = false; /* leaving the opening view: a chosen group shows all its chapters */ if (k[2] === "o") { MTYPES.forEach(t => { mapF[t[0]] = 0; }); mapK = {}; PCAT.forEach(c => { mapPC[c[0]] = 0; }); mapATM = false; mapMS = false; LYS().forEach(x => { mapL[x] = 0; }); } ms.forEach(m => ixSet(m, k[2] !== "0")); }
    else if (k.startsWith("px:")) { const v = k.slice(3); if (v === "all") { MTYPES.forEach(t => { mapF[t[0]] = 1; }); PCAT.forEach(c => { mapPC[c[0]] = 1; }); mapATM = true; mapK = {}; mapDue = false; mapUE = false; mapWant = false; mapMine = false; LYS().forEach(x => { mapL[x] = 1; }); }
      else { MTYPES.forEach(t => { mapF[t[0]] = 0; }); mapK = {}; PCAT.forEach(c => { mapPC[c[0]] = 0; }); mapATM = false; mapMS = false; LYS().forEach(x => { mapL[x] = 0; }); if (v === "fan") LYS().filter(x => lyFan(x) && !FANJ[x]).forEach(x => { mapL[x] = 1; }); else MIDX.filter(g => MFPRE_IX[v].includes(g[0])).forEach(g => ixMem(g).forEach(m => ixSet(m, 1))); } }
    else if (k.startsWith("pre:")) { const v = k.slice(4); MTYPES.forEach(t => { mapF[t[0]] = v === "all" ? 1 : v === "shop" ? (["shop","car","style"].includes(t[0]) ? 1 : 0) : MF_DEF[t[0]]; }); if (v === "all") { PCAT.forEach(c => { mapPC[c[0]] = 1; }); mapK = {}; mapATM = true; } }
    else if (k.startsWith("pc:")) { const c = k.slice(3); mapPC[c] = mapPC[c] ? 0 : 1; }
    else if (k === "pcall" || k === "pcnone") PCAT.forEach(c => { mapPC[c[0]] = k === "pcall" ? 1 : 0; });
    else if (k === "allon" || k === "alloff") { mapFocus = false; const v = k === "allon" ? 1 : 0; MTYPES.forEach(t => { mapF[t[0]] = v; }); PCAT.forEach(c => { mapPC[c[0]] = v; }); mapATM = !!v; if (v) { mapK = {}; mapDue = false; mapUE = false; mapWant = false; mapOff = false; mapMine = false; mapHideDone = false; mapNoSp = false; mapWho = "all"; mapReg = "all"; st.myHide = false; if (mapQ) { mapQ = ""; const qi = $("#mapQ"); if (qi) qi.value = ""; } } else { mapMS = false; } LYS().forEach(k => { mapL[k] = v; }); }
    else if (k === "qall") { MTYPES.forEach(t => { mapF[t[0]] = 1; }); mapK = {}; mapWho = "all"; mapReg = "all"; mapUE = false; mapHideDone = false; mapDue = false; mapWant = false; }
    else if (k === "off") { mapOff = !mapOff; if (mapOff) $("#pinSheet").hidden = true; }
    else if (k.startsWith("k:")) { const sk = k.slice(2); kSet(sk, !ixOn(k)); }
    else if (k.startsWith("who:")) mapWho = k.slice(4);
    else if (k.startsWith("reg:")) { mapReg = k.slice(4); if (LM) { const j = JUMPS.find(x => x[0] === mapReg); if (j) LM.flyTo(g2ll(j[2], j[3]), j[4] + 0.5, {duration:0.6}); else LM.fitBounds([[-9180 / 16, 0], [0, 6600 / 16]]); } }
    else if (k.startsWith("sty:")) { if (LM && mapStyle() !== k.slice(4)) { LBase[mapStyle()].remove(); if (LZ7) LZ7[mapStyle()].remove(); st.mapStyle = k.slice(4); LBase[mapStyle()].addTo(LM); LBase[mapStyle()].bringToBack(); if (LZ7) LZ7[mapStyle()].addTo(LM); $("#lmap").classList.toggle("poster", mapStyle() === "off"); mapLabels = mapStyle() === "det" ? 0 : 1; } }
    else if (k === "ue") mapUE = !mapUE;
    else if (k === "night") { st.mapNight = st.mapNight ? 0 : 1; save(); } else if (k === "pnm") { st.mapPinNm = st.mapPinNm ? 0 : 1; save(); if (LM) { $("#lmap").classList.toggle("zlab", !!st.mapPinNm && LM.getZoom() >= 4.4); drawLbl(); } } else if (k === "pop") { /* cycle: Auto, Auto lighter, Full, Faded, Faint */ if (popMan()) { if (st.pinOp === 2) delete st.pinOp; else st.pinOp++; } else st.pinOp = st.pinOp === 3 ? 0 : 3; save(); } else if (k === "want") mapWant = !mapWant; else if (k === "focus") { mapFocus = !mapFocus; if (mapFocus) { mapOff = false; mapWant = false; mapDue = false; } else mapFocusC = null; renderMap(); return; }
    else if (k === "mstory") mapMS = !mapMS;
    else if (k.startsWith("sdt:")) { st.mapSdT = k.slice(4); save(); setTimeout(() => { if (!$("#pinSheet").hidden && $("#pinSheet .ixp")) openIx("sto"); }, 0); }
    else if (k === "atm") mapATM = !mapATM;
    else if (k === "mine") mapMine = !mapMine;
    else if (k.startsWith("ly:")) { const n = k.slice(3); mapL[n] = mapL[n] ? 0 : 1; }
    else if (k.startsWith("ls:")) { const [, n, sb] = k.split(":"), kk = "ly." + n + ":" + sb; if (mapK[kk]) delete mapK[kk]; else { mapK[kk] = 1; if (LYSUB[n].every(x => mapK["ly." + n + ":" + x[0]] || !lySubCnt(n)[x[0]])) { mapL[n] = 0; LYSUB[n].forEach(x => delete mapK["ly." + n + ":" + x[0]]); } } }
    else if (k.startsWith("lk:")) { const kk = k.slice(3), ks = LYS().filter(x => (KLAB[LAYERS[x].kind] ? LAYERS[x].kind : "") === kk), all = ks.every(x => mapL[x]); ks.forEach(x => { mapL[x] = all ? 0 : 1; }); }
    else if (k === "my") { st.myHide = !st.myHide; save(); if ($("#mapFS").hidden === false) setTimeout(renderMapFS, 0); }
    else if (k === "done") mapHideDone = !mapHideDone; else if (k === "nsp") mapNoSp = !mapNoSp; /* 6 Dec 2026: Emma asked for a spoiler switch for later chapters or new players; off by default (her rule: the map shows every chapter) */ else if (k === "due") mapDue = !mapDue; else if (k === "places") mapPlaces = mapPlaces ? 0 : 1; /* "style" is the Clothes and hair pins; the map style is sty:det / sty:off (an old toggle here swapped the map instead, 5 Dec 2026) */ else if (k === "labels") { mapLabels = mapLabels ? 0 : 1; st.mapLab = mapLabels; save(); } else if (k === "cty") { st.mapCty = st.mapCty === 1 ? 0 : 1; save(); ctyDraw(); } else mapF[k] = mapF[k] ? 0 : 1; mfSave(); if (!mf.classList.contains("mtg")) { renderMap(); return; } mf.classList.toggle("on"); mf.setAttribute("aria-pressed", mf.classList.contains("on")); cancelAnimationFrame(mfRaf); mfRaf = requestAnimationFrame(() => setTimeout(renderMap, 0)); /* 12 Dec 2026: the button answers first, the pins redraw a frame later */ return; }
  const mj = e.target.closest("[data-mj]"); if (mj && LM) { mapJ = mj.dataset.mj; $$("#mapJump .pj").forEach(b => b.classList.toggle("on", b === mj)); const j = JUMPS.find(x => x[0] === mj.dataset.mj); if (j) LM.flyTo(g2ll(j[2], j[3]), j[4] + 0.5, {duration:0.6}); else LM.fitBounds([[-9180 / 16, 0], [0, 6600 / 16]]); return; }
  const plc = e.target.closest("[data-plc]"); if (plc && LM) { const p = GPL[+plc.dataset.plc]; LM.setView(g2ll(p[2], p[3]), 4); openPlace(+plc.dataset.plc); return; }
  const mvp = e.target.closest("[data-mvpin]"); if (mvp && LM) { moveId = mvp.dataset.mvpin; $("#pinSheet").hidden = true; $("#lmap").classList.add("mving"); toast("Tap the map where it really is"); return; }
  const mvr = e.target.closest("[data-mvreset]"); if (mvr) { if (st.mv) delete st.mv[mvr.dataset.mvreset]; save(); gPlace.delete && gPlace.delete(mvr.dataset.mvreset); $("#pinSheet").hidden = true; drawATM(); renderMap(); toast("Pin put back"); return; }
  const wps = e.target.closest("[data-wpset]"); if (wps && LM) { $("#pinSheet").hidden = true; setWp(wps.dataset.wpset.split(",").map(Number)); return; }
  const mzz = e.target.closest("[data-mzoom]"); if (mzz && LM) { const p = GPL[+mzz.dataset.mzoom]; $("#pinSheet").hidden = true; LM.flyTo(g2ll(p[2], p[3]), 4, {duration:0.6}); return; }
  const mz = e.target.closest("[data-mz]"); if (mz) { const w = $(".mapwrap"), cx = (w.scrollLeft + w.clientWidth / 2) / w.scrollWidth, cy = (w.scrollTop + w.clientHeight / 2) / w.scrollHeight; mapZ = Math.max(1, Math.min(4, mapZ * (mz.dataset.mz > 0 ? 1.6 : 1 / 1.6))); renderMap(); requestAnimationFrame(() => { w.scrollLeft = cx * w.scrollWidth - w.clientWidth / 2; w.scrollTop = cy * w.scrollHeight - w.clientHeight / 2; }); return; }
  if (e.target.closest("[data-dbsp]")) { dbSort = "sp"; cat = "wdb"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "wdb")); renderCollect(); sync(); return; }
  const dg = e.target.closest("[data-dbg]"); if (dg) { dbGar = dg.dataset.dbg; renderCollect(); sync(); return; }   const vf = e.target.closest("[data-vfound],[data-vown]"); if (vf) { const id = vf.dataset.vfound || vf.dataset.vown; if (vf.dataset.vown) { st.vown = st.vown || {}; if (vOwn(id)) { delete st.vown[id]; delete st.vown[vPair(id)]; } else { st.vown[id] = 1; if (!st.done[id]) { doneSet(id, true); vfoSync(); return; } } save(); } else { const on = !vFound(id); doneSet(id, on); if (vPair(id) && !on && st.done[vPair(id)]) doneSet(vPair(id), false); } vfoSync(); return; }   const dc = e.target.closest("[data-dbc]"); if (dc) { const k = cat === "wdb" ? "wdb" : "vdb", v = dc.dataset.dbc; dbCls[k] = dbCls[k] === v ? "" : v; renderCollect(); sync(); const on = $(".dbcls button.on"); if (on && on.scrollIntoView) on.scrollIntoView({block:"nearest", inline:"center"}); return; }
  if (e.target.closest("[data-dbtab]")) { st.dbTab = st.dbTab ? 0 : 1; save(); renderCollect(); return; }
  const ds = e.target.closest("[data-dbs]"); if (ds) { dbSort = ds.dataset.dbs; renderCollect(); sync(); return; }
  const gbv = e.target.closest("[data-gbv]"); if (gbv) { const g = gbState(), id = gbv.dataset.gbv; if (!g.b.some(b => b.w === id)) { if (g.b.length < 3) g.b.push({w:id, p:{}}); else g.b[g.cur === 2 ? 1 : 2] = {w:id, p:{}}; } save(); renderCollect(); const t2 = $(".gbtab:not(.gbvs)"); if (t2) t2.scrollIntoView({block:"center"}); return; }
  const gbvs = e.target.closest("[data-gbvs]"); if (gbvs) { const g = gbState(), id = gbvs.dataset.gbvs, v = WUNQ.find(x => x[0] === id); if (!v || !gbRow(id)) return; let i = g.b.findIndex(b => b.w === v[2]);
    if (i < 0) { if (g.b.length < 3) { g.b.push({w:v[2], p:{}}); i = g.b.length - 1; } else { i = g.cur; g.b[i] = {w:v[2], p:{}}; } }
    if (!g.b.some(b => b.w === id)) { if (g.b.length < 3) g.b.push({w:id, p:{}}); else g.b[[0, 1, 2].find(k => k !== i && /^uv/.test(g.b[k].w)) ?? [0, 1, 2].find(k => k !== i)] = {w:id, p:{}}; }
    g.cur = i; save(); cat = "wb"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "wb")); renderCollect(); sync(); const l = $("#colList"); if (l) l.scrollIntoView({block:"start"}); return; }
  const gbw = e.target.closest("[data-gbw]"); if (gbw) { const g = gbState(), w = gbw.dataset.gbw; if (w && g.b[g.cur].w !== w) { if (cat === "wb" || g.b.length >= 3) g.b[g.cur] = {w, p:{}}; else { g.b.push({w, p:{}}); g.cur = g.b.length - 1; } } save(); const was = cat; cat = "wb"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "wb")); renderCollect(); sync(); if (was !== "wb") { const l = $("#colList"); if (l) l.scrollIntoView({block:"start"}); } else { const c = $(".gbc"); if (c) { c.scrollIntoView({block:"start"}); window.scrollBy(0, -120); } } return; }
  const cbw = e.target.closest("[data-cbw]"); if (cbw) { const g = cbState(), v = cbw.dataset.cbw; if (v && g.b[g.cur].v !== v) { if (cat === "cb" || g.b.length >= 3) g.b[g.cur] = {v, p:{}}; else { g.b.push({v, p:{}}); g.cur = g.b.length - 1; } } save(); cat = "cb"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "cb")); renderCollect(); sync(); const l = $("#colList"); if (l) l.scrollIntoView({block:"start"}); return; }
  const cbt = e.target.closest("[data-cbt]"); if (cbt) { cbState().cur = +cbt.dataset.cbt; save(); renderCollect(); return; }
  if (e.target.closest("[data-cbadd]")) { const g = cbState(); if (g.b.length < 3) { g.b.push({v:g.b[g.cur].v, p:Object.assign({}, g.b[g.cur].p)}); g.cur = g.b.length - 1; } save(); renderCollect(); return; }
  if (e.target.closest("[data-cbdel]")) { const g = cbState(); if (g.b.length > 1) { g.b.splice(g.cur, 1); g.cur = Math.max(0, g.cur - 1); } save(); renderCollect(); return; }
  const cbx = e.target.closest("[data-cbx]"); if (cbx) { const g = cbState(); cbAuto(g.b[g.cur], cbx.dataset.cbx); save(); renderCollect(); return; }
  const gbt = e.target.closest("[data-gbt]"); if (gbt) { gbState().cur = +gbt.dataset.gbt; save(); renderCollect(); return; }
  if (e.target.closest("[data-gbadd]")) { const g = gbState(); if (g.b.length < 3) { g.b.push({w:g.b[g.cur].w, p:Object.assign({}, g.b[g.cur].p)}); g.cur = g.b.length - 1; } save(); renderCollect(); return; }
  if (e.target.closest("[data-gbdel]")) { const g = gbState(); if (g.b.length > 1) { g.b.splice(g.cur, 1); g.cur = Math.max(0, g.cur - 1); } save(); renderCollect(); return; }
  const gbx = e.target.closest("[data-gbx]"); if (gbx) { const g = gbState(); gbAuto(g.b[g.cur], gbx.dataset.gbx); save(); renderCollect(); return; }
  const wd = e.target.closest("[data-wdone]");
  if (wd) { st.done[wd.dataset.wdone + "~w"] = true; save(); sync(); return; }
  const g2 = e.target.closest("[data-go2]");
  const padB = e.target.closest("[data-pad]"); if (padB) { st.pad = padB.dataset.pad; save(); renderTips(); return; }
  if (e.target.closest("#wOpen") || e.target.closest("#nowHB")) { welcome(); return; }
  /* Emma 8 Dec 2026: "a refresh button on the top bar somewhere to pull the latest version". Asks the service worker to update, fetches the page and data
     files past every cache (the service worker stores the fresh copies) and reloads; a note after the reload says it worked */
  if (e.target.closest("#rfBtn")) { const b = $("#rfBtn"); if (b.classList.contains("go")) return; b.classList.add("go");
    (async () => { try { const n = navigator.serviceWorker, r = n && await n.getRegistration(); if (r) await r.update();
        /* the worker fetches the whole new version first, so the reload is quick and never half old, half new (30 Dec 2026) */
        if (n && n.controller) await new Promise(res => { n.addEventListener("message", res, {once:true}); n.controller.postMessage("refresh"); setTimeout(res, 45000); });
        else await Promise.all(["./", ...[...document.querySelectorAll("script[src],link[rel=stylesheet]")].map(x => x.getAttribute("src") || x.getAttribute("href"))].map(u => fetch(u, {cache:"reload"}).catch(() => {}))); } catch (er) {}
      try { sessionStorage.setItem("rfDone", 1); } catch (er) {} location.reload(); })(); return; }
  if (e.target.closest("#brandBtn")) { if (st.wNeed) { welcome(); return; } if (!$("#sideNav").hidden) { snClose(); return; } snOpen(); return; }
  if (e.target.closest("[data-snx]")) { snClose(); return; }
  const sni = e.target.closest("[data-sn]"); if (sni) { const h = sni.dataset.sn, c = sni.dataset.snch; if (sni.dataset.snlk) { st.lkCat = sni.dataset.snlk; save(); } snClose(); route(h, true); window.scrollTo(0, 0); if (sni.dataset.snel) { const el = sni.dataset.snel; setTimeout(() => { const t = document.getElementById(el); if (t) t.scrollIntoView({block:"start"}); }, 120); }
    if (sni.dataset.sntg) { const tg = sni.dataset.sntg; setTimeout(() => { const x = document.createElement("button"); x.dataset.sub = tPageOf(tg); x.dataset.tipg = tg; x.hidden = true; $("#sub-home").appendChild(x); x.click(); x.remove(); }, 60); return; }
    if (c) setTimeout(() => { const b = document.querySelector(`#chbar [data-f="${c}"]`); if (b) b.click(); }, 60); return; }
  if (e.target.closest("#appUpd")) { appUpdate(); return; }
  if (g2) { if ($("#pinSheet")) $("#pinSheet").hidden = true; if (g2.dataset.ch2) { st.fch = +g2.dataset.ch2; save(); renderFiltered(); } if (/^vi\//.test(g2.dataset.go2)) { location.hash = g2.dataset.go2; return; } /* new-design pages route by address (2 Jan 2027) */ go(g2.dataset.go2, true); return; }
  /* collectible hunt: open a set, pick an area, hide found, tick a spot (the map and an open spot card redraw) */
  const huk = e.target.closest("[data-huk]"); if (huk) { huK = huk.dataset.huk; huA = ""; renderCollect(); window.scrollTo(0, 0); return; }
  const hus = e.target.closest("[data-husort]"); if (hus) { st.huSort = hus.dataset.husort; save(); renderCollect(); return; }
  const hua = e.target.closest("[data-hua]"); if (hua) { huA = hua.dataset.hua; const y = window.scrollY; renderCollect(); window.scrollTo(0, y); return; }
  if (e.target.closest("[data-huhide]")) { st.huHide = !st.huHide; save(); const y = window.scrollY; renderCollect(); window.scrollTo(0, y); return; }
  const huf = e.target.closest("[data-huf]"); if (huf) { const [k, i] = huf.dataset.huf.split(":"), n = +i; if (!isHu(k)) return; const now = huTog(k, n);
    if (huf.closest(".huin")) { const bx = huf.closest(".huin"); bx.outerHTML = huIn(bx.dataset.huid, k, true); if (LM) drawLY(); } else if (huf.closest("#pinSheet")) { drawLY(); openLY(k, n); } else { const y = window.scrollY; renderCollect(); window.scrollTo(0, y); if (LM) drawLY(); }
    toast(now ? `Found: ${huCnt(k).join(" of ")}${typeof ONEOF !== "undefined" && ONEOF[k] && huGrp(k).gid.filter(x => x === huGrp(k).gid[n]).length > 1 ? " (its other possible spots are ticked too)" : ""}` : "Tick taken off"); return; }
  { const cs = e.target.closest("[data-colshow]"); if (cs) { const v = cs.dataset.colshow; st.colHide = v === "left"; st.colOnly = v === "found" ? 1 : 0; save(); renderCollect(); sync(); return; } } /* 16 Dec 2026: one All / Found / Not found choice */
  if (e.target.closest("[data-colhide]")) { st.colHide = !st.colHide; if (st.colHide) st.colOnly = 0; save(); renderCollect(); sync(); return; }
  if (e.target.closest("[data-colonly]")) { st.colOnly = st.colOnly ? 0 : 1; if (st.colOnly) st.colHide = false; save(); renderCollect(); sync(); return; }
  if (e.target.closest("[data-hd]") || e.target.closest("#hdBtn")) { st.hideDone = st.hideDone === false; save(); sync(); return; }
  const b = e.target.closest("[data-v],[data-go],[data-f],[data-tp],[data-cf],[data-sub],[data-bkcopy],#expBtn,#bkMake,#bkCopy,#bkLoad,#bkFile,#bkLater,#rsAsk,#rsYes,#rsNo");
  if (!b || b === document.body || b === document.documentElement || (b.dataset.v && (b.dataset.vi || b.dataset.vn || b.dataset.vw || b.dataset.vm))) return; /* the new pages' buttons use data-v for their own value */
  if (b.dataset.v) { const tab = b.closest("#tabs"), vw = document.body.dataset.view;
    /* 14 Dec 2026 (Emma: "when clicking bottom tab buttons again it should bring me to the top of the page"): a second tap on the tab you're on scrolls up; a tap at the top still goes to that tab's start */
    if (tab && b.classList.contains("on") && window.scrollY > 40) { window.scrollTo({top:0, behavior:"smooth"}); return; }
    if (tab && b.dataset.v === "more" && (vw !== "more" || ["looks", "secrets"].includes(st.sub)) && moreLast && !["home", "secrets", "looks"].includes(moreLast)) go(moreLast, true);
    else if (tab && b.dataset.v === "more" && ["looks", "secrets"].includes(st.sub)) go("more", true);
    else if (tab && b.dataset.v === "collect" && vw === "collect" && MINEC.includes(cat)) { cat = "all"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "all")); renderCollect(); go("collect", true); }
    else if (tab && b.dataset.v === "collect" && vw === "collect" && cat !== "all" && !MINEC.includes(cat)) { cat = "all"; $$("[data-cf]").forEach(x => x.classList.toggle("on", x.dataset.cf === "all")); renderCollect(); go("collect", true); }
    else go(b.dataset.v, true);
    if (tab) { mapFrom = null; mapBackDraw(); if (vw !== document.body.dataset.view && ["more", "collect"].includes(document.body.dataset.view)) scrollBack(navHash()); } }
  else if (b.dataset.go) go(b.dataset.go, true);
  else if (b.dataset.f) { st.fch = b.dataset.f === "all" ? "all" : +b.dataset.f; save(); renderFiltered(); window.scrollTo(0, 0); }
  else if (b.dataset.sub) { const tg = b.dataset.tipg ? TIPS.findIndex(g => g[0] === b.dataset.tipg) : -1; if (tg >= 0) b.dataset.sub = tPageOf(b.dataset.tipg); const tpl = TPG[b.dataset.sub] || TPG.tips; if (tg >= 0) { tipF = "all"; if ($(tpl.q)) $(tpl.q).value = ""; tipOpen.add(String(tg)); setTimeout(() => { renderTips(); const d = document.querySelector(`${tpl.list} details[data-tg="${tg}"]`); if (d) { d.open = true; window.scrollTo(0, Math.max(0, d.getBoundingClientRect().top + window.scrollY - jOff())); } }, 60); } if (b.dataset.lka) { st.lkCat = b.dataset.lka; if (typeof lkV !== "undefined") lkV.show = 48; const lq = b.dataset.lkq, lw = b.dataset.lkw; if (lw && st.lkWho !== lw && st.lkWho !== "B") st.lkWho = "B"; if (lq != null && b.dataset.lka === "ci" && typeof ciV !== "undefined") Object.assign(ciV, {q:lq, show:40, brand:"all", slot:"all"}); if (lq != null && b.dataset.lka === "tt" && typeof ttV !== "undefined") Object.assign(ttV, {q:lq, show:40, par:"all", part:"all", cat:"all"}); if (lq != null && b.dataset.lka === "of" && typeof ofV !== "undefined") Object.assign(ofV, {look:lq, saved:0, mix:"", show:12}); if (b.dataset.lksal && typeof lkV !== "undefined") { lkV.sal = +b.dataset.lksal; st.lkHf = "all"; } } const fromHome = st.sub === "home" || b.dataset.sub === "home", y0 = window.scrollY; setSub(b.dataset.sub); moreLast = b.dataset.sub; $("#q").value = ""; setView("more"); save(); navTo(b.dataset.sub === "home" ? "more" : b.dataset.sub, false, y0); if (fromHome) window.scrollTo(0, 0); }
  else if (b.id === "bkFile") { bkFileSave(); }
  else if (b.id === "bkMake") { st.bkAt = Date.now(); save(); $("#bkOut").value = makeCode(); $("#bkMsg").className = "msg"; $("#bkMsg").textContent = "Backup code ready. Copy it and keep it safe."; }
  else if (b.id === "bkCopy") { st.bkAt = Date.now(); save(); if (!$("#bkOut").value) $("#bkOut").value = makeCode(); const v = $("#bkOut").value; try { navigator.clipboard.writeText(v).then(() => { $("#bkMsg").className = "msg"; $("#bkMsg").textContent = "Copied."; }, () => { $("#bkOut").select(); $("#bkMsg").className = "msg err"; $("#bkMsg").textContent = "Couldn't copy automatically: the code is selected, copy it by hand."; }); } catch (er) { $("#bkOut").select(); $("#bkMsg").className = "msg err"; $("#bkMsg").textContent = "Couldn't copy automatically: the code is selected, copy it by hand."; } }
  else if (b.dataset.bkcopy !== undefined) { const i = +b.dataset.bkcopy, c = snaps()[i]; if (!c) return;
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to restore"; return; }
    let o = null; try { o = JSON.parse(c.s); } catch (e) {} if (!o || typeof o.done !== "object") { toast("That copy can't be read."); return; }
    snap("before restoring a copy"); st = migrate(o); st.sub = "backup"; save(); tracker(); renderFiltered(); bkCopies(); toast("Restored the copy from " + new Date(c.at).toLocaleString("en-GB", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"})); }
  else if (b.id === "bkLoad") { anyCode($("#bkIn").value).then(cd => { const r = readCode(cd); bkCopies(); $("#rsMsg").className = r ? "msg" : "msg err"; $("#rsMsg").textContent = r ? "Restored. Your ticks and tracker are back." : "That code didn't work. Check it was copied in full."; }); }
  else if (b.id === "rsAsk") { $("#rsYes").hidden = false; $("#rsNo").hidden = false; $("#rsAsk").hidden = true; }
  else if (b.id === "rsNo") { $("#rsYes").hidden = true; $("#rsNo").hidden = true; $("#rsAsk").hidden = false; }
  else if (b.id === "rsYes") { snap("before reset"); st = {done:{}, ch:2, rel:3, sav:0, pj:"Professional", pl:"Professional", v2:1, fch:2, sub:"backup"}; save(); bkCopies(); tracker(); renderFiltered(); $("#rsYes").hidden = true; $("#rsNo").hidden = true; $("#rsAsk").hidden = false; $("#rsMsg").className = "msg"; $("#rsMsg").textContent = "Everything cleared."; }
  else if (b.id === "expBtn") { expAll = !expAll; $$(".panel.on .ms").forEach(x => { if (expAll) openSet.add(x.dataset.mid); else openSet.delete(x.dataset.mid); }); sync(); }
  else if (b.dataset.cf) { cat = b.dataset.cf; if (cat === "hunt") huK = ""; $$("[data-cf]").forEach(x => x.classList.toggle("on", x === b)); renderCollect(); sync(); }
  else if (b.dataset.tp && $("#tipTabs")) { $$("#tipTabs button").forEach(x => x.classList.toggle("on", x === b)); $$(".tg2").forEach(g => { g.style.display = b.dataset.tp === "all" || g.dataset.tg === b.dataset.tp ? "" : "none"; }); }
});

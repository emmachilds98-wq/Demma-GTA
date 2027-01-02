/* js/core.js: start-up, saved progress and its safety copies, settings, chapter rules, search helpers.
   Part of the app script (split from index.html on 29 Dec 2026). The js/*.js files load in order after data/*.js and share one global scope:
   a const here is visible to the files after it. Keep app code here and plain data in data/*.js. */
/* 11 Dec 2026 (Emma: "remove sources and make this just for me ... unless we're linking to videos we can't host"): on the private copy (Cloudflare, *.pages.dev; ?priv=1 to test) outbound source links are dropped and only video links kept (credit lines are hidden by body.priv CSS). The public copy keeps its credits (CC BY). Data and docs keep every source. */
const PRIV = /(^|\.)pages\.dev$/.test(location.hostname) || /[?&]priv=1\b/.test(location.search), isVid = u => /youtu\.?be|youtube\.com|vimeo\.com|twitch\.tv/i.test(u || ""), srcOK = u => !PRIV || isVid(u);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let st = {done:{}, ch:2, rel:3, sav:5000, pj:"Professional", pl:"Professional", reveal:{}, shield:true};
let FIRST = false;
/* Data safety (5 Dec 2026). Saved progress is localStorage["leonida-guide"]. Before anything rewrites it in bulk (restore from a code,
   reset, changing where you are in the story, a migration) and once a day, a copy goes into localStorage["leonida-guide-copies"]
   (newest 6, Guide → Backup → Copies on this phone). A save that can't be read is kept untouched in "leonida-guide-unreadable". */
const SNAPK = "leonida-guide-copies";
const snaps = () => { try { const a = JSON.parse(localStorage.getItem(SNAPK) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const snap = (why, raw) => { try { raw = raw || localStorage.getItem("leonida-guide"); if (!raw || raw === "null") return; const a = snaps().filter(x => x.s !== raw); a.unshift({at:Date.now(), why, s:raw});
  for (const n of [6, 3, 1]) { try { localStorage.setItem(SNAPK, JSON.stringify(a.slice(0, n))); return; } catch (e) {} } } catch (e) {} };
let RAW = null; try { RAW = localStorage.getItem("leonida-guide"); } catch (e) {}
try { const s = JSON.parse(RAW || "null"); if (s && typeof s === "object") st = Object.assign(st, s); else FIRST = true; }
catch (e) { try { if (!localStorage.getItem("leonida-guide-unreadable")) localStorage.setItem("leonida-guide-unreadable", RAW); } catch (e2) {} }
/* 30 Dec 2026 (Emma's iPhone Home Screen app opened with no saves): ask the browser on every start to keep this site's storage, so the phone doesn't clear it to make room */
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}); } catch (e) {}
/* 16 Dec 2026 (Emma: "Make sure found and non found items in collect show by default"): the Collect filter starts at All each time the app opens */
delete st.colHide; delete st.colOnly;
/* old ids → kept ids, applied on load and to restored codes. Never drop a tick: carry it over. Add new pairs here (and in tools/inventory.json "moved"). */
const MOVED = [["r31","e52"],["g55","g45"],["g56","g31"],["e76","e19"],["e42","e9"],["e17","e64"],["e87","e26"]];
const migrate = o => { o.reveal = o.reveal || {}; o.done = o.done && typeof o.done === "object" ? o.done : {};
  /* V6 migration (30 Dec 2026, recorded): a Collect set row and its hunt-layer spots become one tick. Once per save: a ticked row whose spots aren't all found gets every spot found
     (added spots listed in o.v6m.add); a row not ticked whose spots are all found gets ticked (o.v6m.tick). Nothing is removed. */
  if (!o.v6 && typeof LAYERS !== "undefined" && typeof COL !== "undefined") { o.v6 = 1; o.lyf = o.lyf || {}; const m = {at:new Date().toISOString().slice(0, 16), add:{}, tick:[]}, R = {}, hu = k => LAYERS[k] && !LAYERS[k].order && (["collectible", "hobby", "stunt"].includes(LAYERS[k].kind) || k === "lw" || k === "so");
    const cn = new Set(COL.map(c => c[0])); Object.keys(LAYERS).filter(hu).forEach(k => { const it = (LAYERS[k].items || []).filter(x => cn.has(x)); if (it.length === 1) (R[it[0]] = R[it[0]] || []).push(k); });
    Object.entries(R).forEach(([c, ks]) => { const has = k => { const T = o.lyf[k] || []; return LAYERS[k].pts.map(q => T.some(g => Math.abs(g[0] - q[0]) < 1 && Math.abs(g[1] - q[1]) < 1)); };
      if (o.done[c]) ks.forEach(k => { const h = has(k), add = LAYERS[k].pts.filter((q, i) => !h[i]).map(q => [q[0], q[1], q[3]]); if (add.length) { o.lyf[k] = (o.lyf[k] || []).concat(add); m.add[k] = add.length; } });
      else if (ks.every(k => has(k).every(Boolean))) { o.done[c] = true; m.tick.push(c); } });
    if (Object.keys(m.add).length || m.tick.length) { o.v6m = m; migrate.dirty = 1; } }
  MOVED.forEach(([a, b]) => { if (o.done[a]) { o.done[b] = true; delete o.done[a]; } if (o.notes && o.notes[a] && !o.notes[b]) { o.notes[b] = o.notes[a]; delete o.notes[a]; } });
  /* 12 Dec 2026 (Emma OK'd): the clothes group "Masks seen in footage (shop unknown)" became "Free masks to pick up" (their spots are known now); Want/Got ticks, notes and done move to the new ids */
  [["xci-masks-seen-in-footage-shop-unknown-", "xci-free-masks-to-pick-up-"]].forEach(([a, b]) => ["lk", "notes", "done"].forEach(f => { const m = o[f]; if (!m || typeof m !== "object") return; Object.keys(m).forEach(k => { if (k.startsWith(a)) { const n = b + k.slice(a.length); if (m[n] === undefined) m[n] = m[k]; delete m[k]; migrate.dirty = 1; } }); }));
  /* 19 Dec 2026: duplicate vehicle rows merged (same vehicle listed twice); every tick, note, Want/Own mark, compare pick and build moves to the kept id */
  /* 24 Dec 2026: "Alien lab under South Point Airfield" (e59) was the same secret as Alien rescue (e2); its tick and note move to e2 */
  [["d381","d292"],["d533","d298"],["d559","d253"],["d470","d21"],["d315","d14"],["e59","e2"]].forEach(([a, b]) => { ["done", "notes", "want", "vown", "fb", "pick", "lk"].forEach(f => { const m = o[f]; if (m && typeof m === "object" && m[a] !== undefined) { if (m[b] === undefined) m[b] = m[a]; delete m[a]; migrate.dirty = 1; } });
    if (o.cmp && Array.isArray(o.cmp.d) && o.cmp.d.includes(a)) { o.cmp.d = [...new Set(o.cmp.d.map(x => x === a ? b : x))]; migrate.dirty = 1; }
    if (o.cb && Array.isArray(o.cb.b)) o.cb.b.forEach(x => { if (x && x.v === a) { x.v = b; migrate.dirty = 1; } }); });
  return o; };
if (RAW && MOVED.some(([a]) => st.done && st.done[a] || st.notes && st.notes[a])) snap("before an update");
migrate(st);
if (RAW && Object.keys(st.done).length) { const l = snaps()[0]; if (!l || Date.now() - l.at > 20 * 3600e3) snap("daily copy", RAW); }
/* Ultimate Edition items show by default; "No" on the home screen or in Guide → Look hides them (st.noUE, applied on load) */
if (st.noUE) { for (let i = COL.length - 1; i >= 0; i--) if (COL[i][7]) COL.splice(i, 1); }
/* Spoiler choice (st.spo: 1 show, 0 hide, unset = hide as before). Gates only the 13 secret story trophies and, once answered "No", turns the map's Hide spoilers on. */
if (st.spo === 1 && typeof STROPHIES !== "undefined") TROPHIES.push(...STROPHIES);
const setSpo = (on, noReload) => { if (!!on === (st.spo === 1) && st.spo !== undefined) return; st.spo = on ? 1 : 0; if (st.mapf) st.mapf.nsp = on ? 0 : 1; save(); if (!noReload) location.reload(); };
const setUE = on => { if (!on === !!st.noUE) return; st.noUE = !on; save(); location.reload(); };
let syQ = null; /* cross-device sync: set further down, called after each save */
const save = () => { const v = JSON.stringify(st); try { localStorage.setItem("leonida-guide", v); if (syQ) syQ(); } catch (e) {
  try { localStorage.removeItem(SNAPK); localStorage.setItem("leonida-guide", v); } catch (e2) { try { toast("This phone's storage is full: your last change wasn't saved. Make a backup code."); } catch (e3) {} } } };
const PROFILES = ["Professional","Hardened","Violent","Psycho","Irredeemable"];
const REL = ["","Running on Empty","Partners in Crime","Crazy in Love","Hot Together"];
const money = n => "$" + Math.round(n).toLocaleString("en-GB");
const STOPS = [[1,"The Keys"],[2,"Port Gellhorn"],[3,"Vice City"],[4,"Big scores"],[5,"Finale"]];
const CHN = {1:"Just Like Paradise",2:"Paradise Lost",3:"Vice City, part one",4:"Vice City, Baby",5:"Top of the World, Ma"};

/* moved to data/missions.js: M, SIDE, SIDE_WHO */
/* moved to data/finds.js: COL, MAGS, TMAGS */
const CATS = [["mine","My stuff"],["mycars","My cars"],["myguns","My guns"],["all","All"],["wdb","Gun stats"],["wb","Gun builder"],["vdb","All vehicles"],["cb","Car builder"],["hunt","Hunt list"],["c","Collectibles"],["g","Guns"],["v","Vehicles"],["p","Garages"],["m","Mods & paint"],["s","Clothes & style"],["u","Ultimate"]];

/* moved to data/info.js: AVOID, TIERS, BIG, EARN, RULES, TQREF, TIPS */
/* original illustrated chapter banners */
const scene = k => {
  let s = 7 + k * 13; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const P = {
    1:["#9fd8ec","#ffd9b0","#1aa7a3","#0b6f73","Morning in the Keys"],
    2:["#6a4c93","#ff9966","#3b5249","#22332d","Port Gellhorn at dusk"],
    3:["#1b1f4a","#d6457a","#1b2a4a","#0e1630","Vice City by night"],
    4:["#7fd3f0","#fff1c9","#16a5b0","#0a6e7a","Ocean Beach, high season"],
    5:["#ff6a3d","#ffc36b","#8a2f3a","#4a1820","The road's end"]}[k];
  const g = `<defs><linearGradient id="sk${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient></defs><rect width="400" height="92" fill="url(#sk${k})"/>`;
  let a = "";
  if (k === 1) {
    a += `<circle cx="320" cy="34" r="16" fill="#fff6d6"/><rect y="62" width="400" height="30" fill="${P[2]}"/><g fill="${P[3]}"><rect x="150" y="40" width="70" height="20" rx="2"/><path d="M144 41 L185 26 L226 41Z"/>${[156,172,198,214].map(x => `<rect x="${x}" y="58" width="3" height="16"/>`).join("")}</g><g fill="#fff" opacity=".7"><rect x="166" y="46" width="10" height="8"/><rect x="194" y="46" width="10" height="8"/></g>`;
    a += `<path d="M40 92 C46 70 50 52 60 36 L64 37 C56 54 52 72 48 92Z" fill="${P[3]}"/>` + [0,40,80,130,170,-30].map(r => `<path transform="translate(62,36) rotate(${r})" d="M0 0 C10 -5 22 -4 32 3 C22 1 10 2 0 0Z" fill="${P[3]}"/>`).join("");
  } else if (k === 2) {
    a += `<circle cx="80" cy="40" r="14" fill="#ffd27a" opacity=".9"/>` + Array.from({length:14}, (_, i) => { const x = i * 30 + rnd() * 10, hh = 26 + rnd() * 22; return `<path d="M${x} 78 L${x + 9} ${78 - hh} L${x + 18} 78Z" fill="${P[3]}" opacity=".85"/>`; }).join("");
    a += `<rect y="74" width="400" height="18" fill="${P[2]}"/><rect x="170" y="56" width="150" height="22" fill="#e8d9c4"/><rect x="170" y="52" width="150" height="5" fill="#a0523d"/>` + Array.from({length:7}, (_, i) => `<rect x="${178 + i * 20}" y="62" width="9" height="16" fill="#5a4a6a"/>`).join("") + `<rect x="138" y="22" width="4" height="56" fill="#2a2a2a"/><rect x="112" y="16" width="56" height="20" rx="3" fill="#ff7a59"/><rect x="118" y="22" width="44" height="3" fill="#fff"/><rect x="118" y="28" width="30" height="3" fill="#fff"/>`;
  } else if (k === 3) {
    a += `<circle cx="340" cy="22" r="10" fill="#fff3c4"/>` + Array.from({length:18}, (_, i) => { const w = 16 + rnd() * 14, x = i * 23 - 6, hh = 24 + rnd() * 52; let win = ""; for (let yy = 92 - hh + 6; yy < 86; yy += 7) for (let xx = x + 3; xx < x + w - 3; xx += 6) if (rnd() > .45) win += `<rect x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="2.5" height="3" fill="#ffd27a"/>`; return `<rect x="${x.toFixed(1)}" y="${(92 - hh).toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" fill="${i % 2 ? P[2] : P[3]}"/>${win}`; }).join("");
  } else if (k === 4) {
    a += `<rect y="66" width="400" height="26" fill="${P[2]}"/><rect y="62" width="400" height="6" fill="#f3e3c3"/><path d="M220 66 L220 20 C232 10 254 10 266 20 L266 66Z" fill="#f7f4ee"/>` + Array.from({length:6}, (_, i) => `<rect x="226" y="${24 + i * 7}" width="34" height="2.5" fill="#7fb8c8"/>`).join("") + `<g transform="translate(70,24) rotate(-8)" fill="#fff"><rect x="0" y="0" width="54" height="7" rx="3.5"/><path d="M20 3 L34 -10 L40 -10 L32 3Z"/><path d="M20 4 L34 16 L40 16 L32 4Z"/><path d="M48 3 L56 -6 L58 -6 L54 3Z"/></g>` + [20,60,330,370].map(x => `<path d="M${x} 66 C${x + 2} 54 ${x + 4} 46 ${x + 8} 38 L${x + 11} 39 C${x + 7} 48 ${x + 5} 56 ${x + 4} 66Z" fill="${P[3]}"/>` + [0,50,110,160,-40].map(r => `<path transform="translate(${x + 10},38) rotate(${r})" d="M0 0 C7 -3 15 -3 22 2 C15 1 7 1 0 0Z" fill="${P[3]}"/>`).join("")).join("");
  } else {
    a += `<circle cx="200" cy="58" r="26" fill="#ffe3a0"/><rect y="62" width="400" height="30" fill="${P[2]}"/><rect y="44" width="400" height="5" fill="${P[3]}"/>` + Array.from({length:9}, (_, i) => `<path d="M${i * 50 - 10} 49 Q${i * 50 + 15} 72 ${i * 50 + 40} 49" fill="none" stroke="${P[3]}" stroke-width="4"/><rect x="${i * 50 + 13}" y="49" width="4" height="43" fill="${P[3]}"/>`).join("");
  }
  return `<div class="ph"><svg viewBox="0 0 400 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}${a}</svg><img class="phimg" src="img/o/${({1:"keys01",2:"pg01",3:"vc08",4:"vc26",5:"vc01"})[k]}.jpg" alt="" loading="lazy"><div class="ov"><small>${P[4]}</small><h2>Chapter ${k}: ${CHN[k]}</h2><small id="pt${k}"></small></div></div>`;
};
/* moved to data/missions.js: START */
/* build mission list with ids */
/* moved to data/missions.js: WHO_FIX */
const ALL = [];
Object.keys(M).forEach(c => M[c].forEach((m, i) => ALL.push({id:"m" + c + "-" + i, ch:+c, n:m[0], w:m[1]||WHO_FIX[m[0]]||(+c === 1 ? "J" : ""), t:m[2]||"m", o:m[3]||"", pk:m[4]||"", tip:m[5]||"", get:m[6]||"", fl:m[7]||"", hs:START[m[0]]||""})));
if (FIRST) { st.ch = 1; st.fch = 1; st.v2 = 1; st.wNeed = 1; }
/* moved to data/missions.js: PSTYLE, CHOICES */
const psBtns = (cls) => `<div class="psb${cls ? " " + cls : ""}" role="group" aria-label="Playthrough style">${Object.keys(PSTYLE).map(k => `<button type="button" data-pstyle="${k}" class="ps-${k}${st.style === k ? " on" : ""}" aria-pressed="${st.style === k}">${PSTYLE[k][0]}</button>`).join("")}</div>`;
/* 13 Dec 2026 (Emma: "wherever we show choices can we make it possible to tab between the good neutral and evil choices ... And their consequences"): tabs All / Good / Neutral / Evil
   only change what this box shows (CHZT, not saved; it opens on her playthrough style when one is set). Each option shows what happens; the "either way" note shows on every tab. */
const CHZT = {};
/* 13 Dec 2026 (Emma: "ask what choice someone made ... predict what we need to show for later chapters"): st.pick[id] = the option she took
   (index into CHOICES[name].o). Asked when she ticks the mission (gAsk) or set with "I picked this"; only a record and a view filter, never chapter progress.
   An option may carry o[3] = {only:[ids]}: things that only happen on that path. Picking another option marks those "Not on your path" (still shown, never hidden). */
const CHNAME = id => { const m = ALL.find(x => x.id === id); if (m) return m.n; let r; if (/^sq\d/.test(id)) { const [c, i] = id.slice(2).split("-"); r = SIDE[c] && SIDE[c][+i]; return r ? r[0] : ""; } if (/^r\d/.test(id)) { r = ENC.find(x => x[0] === id); return r ? r[1] : ""; } if (/^e\d/.test(id)) { r = SECRETS.find(x => x[0] === id); return r ? r[1] : ""; } return ""; };
let CHIDM = null; const CHID = n => { if (!CHIDM) { CHIDM = {}; ALL.forEach(x => { if (!CHIDM[x.n]) CHIDM[x.n] = x.id; }); Object.keys(SIDE).forEach(c => SIDE[c].forEach((r, i) => { if (!CHIDM[r[0]]) CHIDM[r[0]] = "sq" + c + "-" + i; })); ENC.forEach(r => { if (!CHIDM[r[1]]) CHIDM[r[1]] = r[0]; }); SECRETS.forEach(r => { if (!CHIDM[r[1]]) CHIDM[r[1]] = r[0]; }); } return CHIDM[n] || ""; };
const chOf = id => { const c = CHOICES[CHNAME(String(id).split(":")[0])]; return c && c.o.length > 1 ? c : null; };
/* 29 Dec 2026 (Emma: "in missions like with halifax i can only pick one option but actually have 3 i have to choose from each part"): options tagged "Choice N:" are
   separate decisions. chGrp gives {N: [option indexes]}; each decision is saved on its own key, st.pick[id + ":" + N]. pickFix is the recorded migration:
   an old single pick saved on the bare id moves to its decision's key (nothing is dropped). */
const chGrp = c => { const g = {}; c.o.forEach((o, i) => { const m = /^Choice (\d+):/.exec(o[1]); if (m) (g[m[1]] = g[m[1]] || []).push(i); }); return Object.keys(g).length ? g : null; };
const pickFix = () => { if (!st.pick) return; Object.keys(st.pick).forEach(k => { if (k.includes(":")) return; const c = chOf(k), g = c && chGrp(c), i = st.pick[k], m = g && c.o[i] && /^Choice (\d+):/.exec(c.o[i][1]); if (!m) return; if (!(k + ":" + m[1] in st.pick)) st.pick[k + ":" + m[1]] = i; delete st.pick[k]; pickFix.dirty = 1; }); if (pickFix.dirty) { pickFix.dirty = 0; save(); } };
pickFix();
const notPath = id => { if (!st.pick) return ""; for (const pid in st.pick) { const c = chOf(pid), k = st.pick[pid]; if (!c || !c.o[k]) continue; if (c.o.some((o, j) => j !== k && o[3] && (o[3].only || []).includes(id)) && !((c.o[k][3] || {}).only || []).includes(id)) return `<span class="bd np" title="You picked: ${String(c.o[k][1]).replace(/"/g, "&quot;")}">Not on your path</span>`; } return ""; };
const pickSet = (id, i) => { st.pick = st.pick || {}; pickFix(); if (i === null || st.pick[id] === i) delete st.pick[id]; else st.pick[id] = i; save(); const y0 = window.scrollY; try { renderFiltered(); window.scrollTo(0, y0); } catch (er) {} const n = CHNAME(String(id).split(":")[0]); document.querySelectorAll(".chz[data-cn]").forEach(y => { if (y.dataset.cn === n) y.outerHTML = choiceBox(n); }); };
document.addEventListener("click", e => { const b = e.target.closest("[data-pick]"); if (!b) return; e.stopPropagation(); const i = +b.dataset.pi; pickSet(b.dataset.pick, i); toast(st.pick && st.pick[b.dataset.pick] === i ? "Saved your pick" : "Pick cleared"); }, true);
/* 13 Dec 2026 (Emma: "Make it clear in choices for missions what I'll get for each choice cash value or of mission changes for other choices I should know"):
   each option's 4th field (CHOICES in data/missions.js) may hold pay (cash you get, "none" for none), cost (cash you hand over) and later (what changes afterwards);
   its only list (cards that only happen on that path) is named under Changes later too. Shown as a green You get / red Costs chip and a Changes later line. */
const chMoney = o => { const x = o[3] || {}, p = x.pay, c = x.cost; if (!p && !c || /^none\b/i.test(p || "") && !c && !/^none\s*\S/i.test(p)) return ""; /* plain "No cash" is already on the summary chip */ return `<span class="chm">${p ? `<span class="bd ${/^none\b/i.test(p) ? "" : "g"}">${/^none\b/i.test(p) ? "No cash" + p.replace(/^none\b/i, "") : "You get " + p}</span>` : ""}${c && !chSame(c, o[2]) ? `<span class="bd r">${/[$\d]/.test(c) ? "Costs" : "Catch:"} ${c}</span>` : ""}</span>`; }; /* a cost that only repeats What happens is left out; one with no amount reads "Catch:" */
const chSame = (a, b) => { const w = t => String(t || "").toLowerCase().replace(/<[^>]*>/g, "").match(/[a-z0-9$]{4,}/g) || [], A = w(a), B = new Set(w(b)); return A.length > 0 && A.filter(x => B.has(x)).length / A.length >= 0.5; }; /* a Changes later line that mostly repeats What happens is left out */
const chLater = o => { const x = { ...(o[3] || {}) }; if (x.later && (chSame(x.later, o[2]) || /^nothing (else )?changes later\.?$/i.test(String(x.later).trim()))) delete x.later; const on = (x.only || []).map(id => { const nm = typeof nameOf === "function" ? nameOf(id) : id, c = newCh(id); return nm ? nm + (c > (st.ch || 1) ? ` <span class="bd c">Ch ${c}</span>` : "") : ""; }).filter(Boolean); /* later-chapter names carry their chapter label (19 Dec 2026) */ if (!x.later && !on.length) return ""; return `<span class="chc chl"><b>Changes later:</b> ${x.later || ""}${on.length ? `${x.later ? " " : ""}Only on this path: ${on.join(", ")}.` : ""}</span>`; };
const choiceBox = n => { const c = CHOICES[n]; if (!c) return ""; pickFix(); const s = st.style, tab = CHZT[n] || s || "all", cnt = k => c.o.filter(o => o[0].includes(k)).length;
  const list = tab === "all" ? c.o : c.o.filter(o => o[0].includes(tab));
  const tabs = `<div class="chzt" role="tablist" aria-label="Show choices by style">${[["all", "All", c.o.length]].concat(Object.keys(PSTYLE).map(k => [k, PSTYLE[k][0], cnt(k)])).map(([k, l, m]) => `<button type="button" role="tab" data-chzt="${k}" class="ps-${k}${tab === k ? " on" : ""}" aria-selected="${tab === k}">${l} <small>${m}</small></button>`).join("")}</div>`;
  return `<div class="chz" data-cn="${n.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"><div class="chzh"><b>Choice${c.o.length > 1 ? "s" : ""} in ${nEsc(n)}${c.u ? ' <span class="bd y">Unconfirmed</span>' : ""}</b></div>${tabs}<ul>${list.map((o, li) => { const oi = c.o.indexOf(o), gm = /^Choice (\d+):\s*/.exec(o[1]), gp = li ? /^Choice (\d+):/.exec(list[li - 1][1]) : null, pid0 = CHID(n), pid = pid0 && gm ? pid0 + ":" + gm[1] : pid0, pk = pid && st.pick && pid in st.pick ? st.pick[pid] : -1, fit = s && o[0].includes(s); /* 13 Dec 2026: one mission with several decisions ("Choice 1: …", "Choice 2: …") shows each decision under its own heading, with its own pick */
    const gh = gm && (!gp || gp[1] !== gm[1]) ? `<li class="chgh">Decision ${gm[1]}</li>` : ""; const tags = o[0] === "gne" ? '<span class="cs any">Any style</span>' : o[0].split("").map(k => `<span class="cs ps-${k}">${PSTYLE[k][0]}</span>`).join("") || '<span class="cs bad">Avoid</span>'; /* 13 Dec 2026 review: "gne" read as GoodNeutralEvil */ return gh + `<li class="${fit ? "fit" : ""}${pk === oi ? " pk" : pk >= 0 ? " np" : ""}"><details class="cho"${CHOO.has(n + "|" + oi) ? " open" : ""} data-cho="${oi}"><summary>${tags}${pk === oi ? '<span class="cs pkb">Your pick</span>' : ""}${fit && pk < 0 ? '<span class="cs fitb">Fits your style</span>' : ""}<b>${gm ? o[1].slice(gm[0].length) : o[1]}</b><span class="chs">${chShort(o[2])}</span>${chChip(o)}<span class="chx" aria-hidden="true">▾</span></summary><div class="chd">${chMoney(o)}<span class="chc"><b>What happens:</b> ${o[2] || "Nothing else changes, as far as guides know."}</span>${chLater(o)}${pid && c.o.length > 1 ? `<button type="button" class="pkbtn" data-pick="${pid}" data-pi="${oi}" aria-pressed="${pk === oi}">${pk === oi ? "Not sure? Clear my pick" : "I picked this"}</button>` : ""}</div></details></li>`; }).join("") || `<li class="none">No ${PSTYLE[tab][0]} option here. Tap All to see the others.</li>`}</ul>${c.n ? `<p class="note"><b>Either way:</b> ${c.n}</p>` : ""}${(() => { const m = ALL.find(x => x.n === n), w = m && typeof WKM !== "undefined" && WKM[n] ? wkStrip(WKM[n], m.ch, m.id, 1) : ""; return w ? `<details class="chpx"><summary>Pictures from this mission</summary>${w}</details>` : ""; })()}</div>`; };
/* 14 Dec 2026 (Emma: "making the decisions and outcomes appear more fluidly and in short with an option to expand and look at in depth with the pictures"):
   each option is one line (style, choice, what happens in a few words, cash chip); tap it for the full detail, what changes later and your pick; the mission's pictures sit at the foot of the box */
const payVal = t => { const s0 = String(t || ""); if (!/\$/.test(s0)) return 0; let mx = 0; s0.replace(/\$\s?([\d][\d,]*(?:\.\d+)?)\s*(million|m\b|k\b)?(?:\s*(?:–|-|to)\s*\$?\s?([\d][\d,]*(?:\.\d+)?)\s*(million|m\b|k\b)?)?/gi, (m, a, ua, b, ub) => { const f = (n, u) => parseFloat(n.replace(/,/g, "")) * (/^m/i.test(u || "") ? 1e6 : /^k/i.test(u || "") ? 1e3 : 1); mx = Math.max(mx, f(a, ua || ub), b ? f(b, ub || ua) : 0); return m; }); return mx; };
const CHOO = new Set();
const chShort = t => { t = String(t || "").replace(/<[^>]*>/g, "").replace(/\s*\([^)]*\)/g, "").trim(); if (!t) return ""; let f = (t.match(/^.*?[.!?](\s|$)/) || [t])[0].trim(); if (f.length > 80) f = f.slice(0, 78).replace(/\s+\S*$/, "") + "…"; return "→ " + f; };
const chChip = o => { const x = o[3] || {}, p = x.pay, c = x.cost, v = payVal(p), cv = payVal(c); if (p && !/^none\b/i.test(p)) return `<span class="bd g chq">${v ? "+$" + v.toLocaleString("en-GB") : "Reward"}</span>`; if (c) return `<span class="bd r chq">${cv ? "−$" + cv.toLocaleString("en-GB") : "Catch"}</span>`; return p ? '<span class="bd chq">No cash</span>' : ""; };
document.addEventListener("toggle", e => { const d = e.target; if (!d.matches || !d.matches("details.cho")) return; const z = d.closest(".chz[data-cn]"); if (!z) return; const k = z.dataset.cn + "|" + d.dataset.cho; if (d.open) CHOO.add(k); else CHOO.delete(k); }, true);
document.addEventListener("click", e => { const b = e.target.closest("[data-chzt]"); if (!b) return; e.stopPropagation(); const x = b.closest(".chz[data-cn]"); if (!x) return; const n = x.dataset.cn; CHZT[n] = b.dataset.chzt;
  document.querySelectorAll(".chz[data-cn]").forEach(y => { if (y.dataset.cn === n) y.outerHTML = choiceBox(n); }); }, true);
document.addEventListener("click", e => { const b = e.target.closest("[data-pstyle]"); if (!b) return; e.stopPropagation(); const k = b.dataset.pstyle; st.style = st.style === k ? "" : k; save();
  if (!$("#welcome").hidden) { const y = $("#welcome").scrollTop; wDraw(); $("#welcome").scrollTop = y; } document.querySelectorAll(".chz[data-cn]").forEach(x => { x.outerHTML = choiceBox(x.dataset.cn); }); }, true);
if (migrate.dirty) { migrate.dirty = 0; save(); } /* keep a migration that ran at start (renamed ids) */
if (!st.v2) { ALL.forEach((m, i) => { if (m.ch === 1 || (m.ch === 2 && i <= ALL.findIndex(x => x.n === "Moses"))) st.done[m.id] = true; }); st.ch = 2; st.v2 = 1; save(); }


/* moved to data/finds.js: COL_LINK */
/* moved to data/secrets.js: SQ_SEC, SEC_WHO */
const SEC_SQ = {}; Object.keys(SQ_SEC).forEach(k => { SEC_SQ[SQ_SEC[k]] = k; });
const midOf = t => t.startsWith("sq") ? t : ((ALL.find(m => m.n === t) || {}).id || "");
const LINKS_BY = {}, PPLID = /^(?!x[a-z]{2}-)[a-z]{2,}(-[a-z]+)*$/; /* a character id: words and dashes, no digits */
Object.keys(COL_LINK).forEach(cid => { const [t, rel] = COL_LINK[cid]; const mid = midOf(t); if (!mid) return; (LINKS_BY[mid] = LINKS_BY[mid] || []).push([cid, rel]); });
const COLN = {}; COL.forEach(c => { COLN[c[0]] = c; });
/* 13 Dec 2026 (Emma: "Align pages better so we don't have duplicate records"): one thing kept under two ids (a unique gun in Collect and in the gun list,
   a side job and its secret card, SAME in data/missables.js) shares one tick: ticking or unticking either sets both. No id is removed. */
const SAMEG = {}; { const join = (a, b) => { if (!a || !b || a === b) return; const g = [...new Set([...(SAMEG[a] || [a]), ...(SAMEG[b] || [b])])]; g.forEach(x => { SAMEG[x] = g; }); };
  if (typeof WUNQ !== "undefined") WUNQ.forEach(u => { if (u[6] && COLN[u[6]]) join(u[0], u[6]); });
  Object.keys(SQ_SEC).forEach(k => join(k, SQ_SEC[k])); if (typeof SAME !== "undefined") SAME.forEach(p => join(p[0], p[1])); }
/* 13 Dec 2026: joined records (SAMEG) carry one tick. A tick on either id at load is copied to the other (ticks are only added; a copy is kept first) */
{ const add = []; new Set(Object.values(SAMEG)).forEach(g => { if (g.some(x => st.done[x])) g.forEach(x => { if (!st.done[x]) add.push(x); }); }); if (add.length) { snap("before joining duplicate ticks"); add.forEach(x => { st.done[x] = true; }); save(); } }
/* 30 Dec 2026: which full-screen layers are open, as body classes (o-lightbox, o-itemPg, o-ips ...; o-lightbox on <html> too). app.css used body:has(#x:not([hidden]))
   for this, which made the browser re-check the whole page (40,000 elements) on every small change: most of the wait when switching tabs. Use these classes, never body:has() */
{ const L = ["gask", "lightbox", "sideNav", "itemPg", "mapFS", "pinSheet"], set = () => { const c = document.body.classList; L.forEach(i => { const e = document.getElementById(i); c.toggle("o-" + i, !!e && !e.hidden); });
    const p = document.getElementById("itemPg"); c.toggle("o-ips", !p.hidden && !!p.querySelector(".ips")); document.documentElement.classList.toggle("o-lightbox", c.contains("o-lightbox")); };
  const mo = new MutationObserver(set), watch = () => L.forEach(i => { const e = document.getElementById(i); if (e && !e.dataset.ow) { e.dataset.ow = 1; mo.observe(e, {attributes:true, attributeFilter:["hidden"], childList:i === "itemPg"}); } });
  watch(); new MutationObserver(() => { watch(); set(); }).observe(document.body, {childList:true}); set(); }
/* offline cache (sw.js); "Check for update" below clears it and reloads */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
/* Auto update (9 Dec 2026, Emma: "force the update on next use"; reworked 30 Dec 2026 because each go-live could leave a dark screen while everything downloaded
   again): on open and whenever the app comes back to the front, compare this copy's BUILD (build.js) with the live version.json. If they differ, the new version
   downloads in the background (sw.js) while this one stays usable. Then: not touched yet, or coming back to the app = reload into it at once, same page and spot;
   in use = a small "New version ready" bar, and it is used next time anyway. */
let updV = "", used = false; ["pointerdown", "keydown"].forEach(t => addEventListener(t, () => { used = true; }, {capture:true, once:true}));
const updNow = () => { const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { updBar(); return; }
  if (Date.now() - (+sessionStorage.getItem("lgAuto") || 0) < 60000) { updBar(); return; } sessionStorage.setItem("lgAuto", Date.now()); posKeep(); location.reload(); };
const verChk = async () => { const b = window.BUILD; if (!b || b === "dev" || !navigator.onLine || document.visibilityState === "hidden") return;
  if (updV && updV !== b) { updNow(); return; } /* already downloaded: she has just come back to the app */
  try { const r = await fetch("version.json?t=" + Date.now(), {cache: "no-store"}); if (!r.ok) return; const v = (await r.json()).v, sw = navigator.serviceWorker && navigator.serviceWorker.controller; if (!v) return;
    if (sw) { sw.postMessage("refresh"); return; } /* also saves the first copy for quick opening */
    if (v !== b) updBar(); } catch (e) {} };
if ("serviceWorker" in navigator) { navigator.serviceWorker.addEventListener("message", e => { const v = e.data && e.data.ready; if (!v || v === window.BUILD) return; updV = v; if (used) updBar(); else updNow(); });
  navigator.serviceWorker.addEventListener("controllerchange", () => setTimeout(verChk, 1500)); }
const posKeep = () => { try { sessionStorage.setItem("lgPos", JSON.stringify({h: location.hash, y: Math.round(scrollY)})); } catch (e) {} };
const updBar = () => { if ($("#updb")) return; const d = document.createElement("div"); d.id = "updb"; d.setAttribute("role", "status"); d.innerHTML = `<span>New version ready</span><button type="button" data-updgo>Refresh</button><button type="button" class="x" data-updx aria-label="Later">✕</button>`; document.body.appendChild(d); };
document.addEventListener("click", e => { if (e.target.closest("[data-updx]")) { $("#updb").remove(); return; } if (e.target.closest("[data-updgo]")) { posKeep(); if (updV) location.reload(); else appUpdate(); } });
/* back to the same page and spot after an update reload */
window.addEventListener("load", () => { let p = null; try { p = JSON.parse(sessionStorage.getItem("lgPos") || "null"); sessionStorage.removeItem("lgPos"); } catch (e) {} if (p && p.y > 0 && (p.h || "") === location.hash) setTimeout(() => scrollTo(0, p.y), 600); });
window.addEventListener("load", () => setTimeout(verChk, 2500));
setInterval(verChk, 900000); /* and every 15 minutes while it's open */
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") verChk(); });
window.addEventListener("pageshow", e => { if (e.persisted) verChk(); });
const SECN = {}; const appUpdate = async () => { const b = $("#appUpd"); b.disabled = true; b.textContent = "Checking…"; try { if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.filter(k => k !== "leonida-keep").map(k => caches.delete(k))); } await fetch(location.pathname + "?v=" + Date.now(), {cache: "reload"}); await Promise.all([...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(x => fetch(x.getAttribute("src") || x.getAttribute("href"), {cache: "reload"}))); } catch (e) {} const u = new URL(location.href); u.searchParams.set("v", Date.now()); location.replace(u.toString()); };
const appVer = () => { const el = $("#appVer"); if (!el) return; const d = new Date(document.lastModified); if (!isNaN(d)) el.textContent = "This copy: " + d.toLocaleString("en-GB", {day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"}); };
setTimeout(appVer, 0);
const nameOf = id => { if (COLN[id]) return COLN[id][2]; if (PPLID.test(id) && typeof pplBy === "function" && pplBy(id)) return pplBy(id).n; if (/^ly:/.test(id)) { const [, k, xy] = id.split(":"), q = LAYERS[k] && LAYERS[k].pts.find(p => p[0] + "," + p[1] === xy); if (q) return q[3]; } if (/^xof-/.test(id)) { const o = [...OUTFITS, ...OFONLINE, ...OFSETS].find(o => "xof-" + o[0] === id); if (o) return o[3]; } if (/^xos-/.test(id)) { const o = OFSETS.find(o => "xos-" + o[0] === id); if (o) return `${o[3]}: ${o[4].join(", ")}`; } if (/^xci-/.test(id) && typeof exId === "function") { /* a piece of clothing: its own name, not the id, over its picture */ for (const [b, rows] of CLOTHES) { const r = rows.find(x => exId("ci", [b, x[0]]) === id); if (r) return r[0]; } } if (/^uv\d+$/.test(id) && typeof WUNQ !== "undefined") { const u = WUNQ.find(x => x[0] === id); if (u) return u[1]; } if (/^go\d+$/.test(id) && typeof GOPS !== "undefined") { const g = GOPS.find(x => x[0] === +id.slice(2)); if (g) return g[1]; } if (typeof LKBY !== "undefined" && LKBY[id]) return LKBY[id].n; const shp = (typeof SHOPS !== "undefined") && (SHOPS.find(x => x[0] === id) || MODS.find(x => x[0] === id) || PNS.find(x => x[0] === id) || STY.find(x => x[0] === id)); if (shp) return shp[1]; if (/^f\d+$/.test(id) && typeof FENCE !== "undefined" && FENCE[+id.slice(1) - 1]) return "Fence: " + FENCE[+id.slice(1) - 1][0]; const m = ALL.find(x => x.id === id); if (m) return m.n; if (id.startsWith("sq")) { const [k, i] = id.slice(2).split("-"); return ((SIDE[k] || [])[i] || [""])[0].split(":")[0]; } const s = (typeof SECRETS !== "undefined") && SECRETS.find(x => x[0] === id); if (s) return s[1]; const a = (typeof ACT !== "undefined") && ACT.find(x => x[0] === id); if (a) return a[2]; const en = (typeof ENC !== "undefined") && ENC.find(x => x[0] === id); if (en) return en[1]; const dbx = (typeof WDB !== "undefined") && (WDB.find(x => x[0] === id) || VDB.find(x => x[0] === id)); if (dbx) return dbx[1]; const t = (typeof TROPHIES !== "undefined") && TROPHIES.find(x => x[0] === id); return t ? t[1] + " trophy" : id; };
/* 21 Dec 2026 (Emma: "improve how we link the full walkthroughs of quests ... make it clear when you have them somewhere else"): wkOf(id) = the card that holds the full step-by-step for id
   (a story mission with WALKM steps, a side quest with WALK steps, or the side quest a secret belongs to); links to it carry a "Steps" tag naming where they are, and opening one unfolds the steps */
const wkOf = id => { if (!id) return ""; if (typeof WALK !== "undefined" && WALK[id]) return id; const m = /^m\d-\d+$/.test(id) && ALL.find(x => x.id === id); if (m && typeof WALKM !== "undefined" && WALKM[m.n]) return id; const q = typeof SEC_SQ !== "undefined" && SEC_SQ[id]; return q && typeof WALK !== "undefined" && WALK[q] ? q : ""; };
const wkWhere = w => /^sq/.test(w) ? "Side quests" : "Missions";
const wkTag = id => { const w = wkOf(id); return w ? `<span class="wkg" title="Full walkthrough in ${wkWhere(w)}">${w === id ? "Steps" : "Steps in " + wkWhere(w)}</span>` : ""; };
const jl = (id, cls) => `<button class="jl ${cls}${st.done[id] ? " got" : ""}" data-jump="${id}">${nameOf(id)}${wkTag(id)}</button>${chB(newCh(id))}`;
const missionLinks = (mid, own) => {
  const L = LINKS_BY[mid] || []; let out = "";
  const d = L.filter(x => x[1] === "d"), u = L.filter(x => x[1] === "u"), b = L.filter(x => x[1] === "b");
  if (d.length) out += `<div class="cal r"><b>Don't miss in this mission</b><div class="jls">${d.map(x => jl(x[0], "r")).join("")}</div></div>`;
  if (b.length) out += `<div class="cal y"><b>Grab before you start this</b><div class="jls">${b.map(x => jl(x[0], "y")).join("")}</div></div>`;
  if (u.length) out += `<div class="cal t"><b>Unlocks</b><div class="jls">${u.map(x => jl(x[0], "t")).join("")}</div></div>`;
  if (SQ_SEC[mid] && !own) out += `<div class="cal t"><b>Full steps</b><div class="jls">${jl(SQ_SEC[mid], "t")}</div></div>`;
  return out;
};
const grabCount = mid => (LINKS_BY[mid] || []).filter(x => (x[1] === "d" || x[1] === "b") && !st.done[x[0]]).length;
/* wave 3: a collectible set's size, what 100% needs and what it unlocks (COL_SET in data/finds.js); rewards that are a trophy, item or cheat open it */
const colSet = cid => { const S = typeof COL_SET !== "undefined" && COL_SET[cid]; if (!S) return ""; let ch = 0;
  const rw = g => { const l = g[2]; if (l && (/^t\d+$/.test(l) || COLN[l])) return `<button class="jl t" data-jump="${l}">${g[1]}</button>`; if (l && typeof CHEATS !== "undefined" && CHEATS.some(c => c[0] === l)) { ch = 1; return `<a class="jl t" href="#cheats">${g[1]}</a>`; } return g[1]; };
  const li = S.get.map(g => `<li>${g[0]}: ${rw(g)}</li>`).join("");
  return `<div class="cal cset"><b>The set and what it unlocks</b><span>${S.n}${S.need ? ` · for 100%: ${S.need}` : " · not needed for 100%"}</span><ul>${li}</ul>${S.note ? `<small>${S.note}</small>` : ""}${ch ? "<small>Cheats only work after the story, but what you collect before then counts.</small>" : ""}${S.u ? `<small>Unconfirmed: ${S.u}</small>` : ""}</div>`; };
const colLinks = cid => { const L = COL_LINK[cid]; if (!L) return ""; const mid = midOf(L[0]); if (!mid) return ""; const lab = L[1] === "d" ? "Get it during" : L[1] === "b" ? "Get it before" : "Unlocked by"; return `<div class="cal ${L[1] === "u" ? "t" : L[1] === "d" ? "r" : "y"}"><b>${lab}</b><div class="jls">${jl(mid, L[1] === "u" ? "t" : L[1] === "d" ? "r" : "y")}</div></div>`; };
const WHON = {J:"Jason",L:"Lucia",B:"Both",E:"Either",A:"Go alone",T:"Take both",X:"Train both"};
const WHOT = {J:"Play as Jason",L:"Play as Lucia",B:"Uses both: the game switches between them",E:"Either character",A:"Go alone: your partner mustn't be with you",T:"Bring your partner, or have both playable",X:"Stats are per character, so do it with each"};
const who = w => WHON[w] || "";
const wc = w => w ? `<span class="wc w${w}" title="${WHOT[w] || ""}">${WHON[w]}</span>` : '<span class="wc wQ" title="Check the map icon">See map icon</span>';
const badges = m => {
  const b = [chB(m.ch)];
  if (m.t === "o") b.push('<span class="bd lo">Optional</span>');
  if (m.t === "s") b.push('<span class="bd g lo">Side quest</span>');
  b.splice(1, 0, wc(m.w));
  if (m.pk) b.push('<span class="bd r">Choice</span>');
  if (m.fl.includes("t")) b.push('<span class="bd r">Timed</span>');
  if (m.fl.includes("x")) b.push(goneB(m.ch));
  if (m.fl.includes("p")) b.push('<span class="bd r">No return</span>');
  if (m.fl.includes("f")) b.push('<span class="bd y lo">Trophy</span>');
  if (m.fl.includes("u")) b.push('<span class="bd y">Ultimate</span>');
  return b.join("");
};
const openSet = new Set();
const isOpen = id => openSet.has(id);
/* GAPS #5 (wave 3): single-source details read the same everywhere: "(one guide …)", "(one source)", "(unconfirmed)" in card text get one amber italic style.
   The card-level "Unconfirmed" badge stays only for rows flagged r (the whole thing unconfirmed). */
const UNC_RE = /\((?:one (?:source|guide|report)|unconfirmed|single source)[^)]*\)|\bOne guide only\b/gi, unc = t => String(t == null ? "" : t).replace(UNC_RE, m => tmark(m)); /* V18 (29 Dec 2026, Emma picked "One clear trust mark"): every "(one source)", "(one guide)", "(unconfirmed)" becomes the same One report mark; the original words stay in its tooltip */
const tmark = m => `<span class="unc um tm" title="${String(m || "Only one source so far").replace(/[()"]/g, "")}">One report</span>`;
const head = (id, name, bds, has) => { bds = bds || ""; if (!/>(Gone after|Timed)/.test(bds)) bds += missB(id); bds += notPath(id) + ptBadge(id); /* 13 Dec 2026: no second badge where the card already flags it */ return `<div class="hd"><input type="checkbox" data-id="${id}" aria-label="Done: ${name.replace(/<[^>]+>|"/g,"")}"><button class="tg" type="button" aria-expanded="${isOpen(id)}"${has ? "" : " disabled"}><span class="tx"><span class="nm">${name}</span>${bds ? `<span class="bds">${bds}</span>` : ""}${typeof TLDR !== "undefined" && TLDR[id] ? `<span class="tldr">${TLDR[id]}</span>` : ""}</span></button>${IPS.test(id) && !/^a\d/.test(id) ? ipQ(id, name) : ""}</div>`; };
/* 29 Dec 2026 (Emma: "make it more prominent we have more in depth walkthroughs when looking at smaller mission cards. i find myself sometimes looking for the right button"):
   every mission, side job, secret and encounter card carries the same button in the same place, at the right of its title row, open or closed: "Walkthrough" when it has steps, otherwise "Guide". It opens the full page. */
const ipQ = (id, name) => { const n = typeof CHNAME === "function" ? CHNAME(id) : "", w = (typeof WALKM !== "undefined" && WALKM[n]) || (typeof WALK !== "undefined" && WALK[id]); return `<button type="button" class="ipq${w ? " w" : ""}" data-ipg="${id}" aria-label="${w ? "Walkthrough" : "Full guide"}: ${String(name).replace(/<[^>]+>|"/g, "")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="currentColor" stroke-width="2"/></svg><span>${w ? "Walkthrough" : "Guide"}</span></button>`; };
const mNo = m => ALL.filter(x => x.ch === m.ch).indexOf(m) + 1;


/* your own photos: saved in this browser only (IndexedDB), never uploaded */
const PH = {db:null, cache:new Map()};
/* official Rockstar images (rockstargames.com/VI), used under Rockstar's non-commercial fan policy */
const OI = k => ({ef:4, s305:4, sara:3, chee:4, rev:2, wv:1, oew:3, ride:3, sq:4, bug:4, wy:6, vcs:5})[k] ? [...Array(({ef:4, s305:4, sara:3, chee:4, rev:2, wv:1, oew:3, ride:3, sq:4, bug:4, wy:6, vcs:5})[k]).keys()].map(n => `img/${k}${n + 1}.jpg`) : [];
const OFF = {g25:[...OI("rev"), ...OI("wv")], v4:OI("bug"), v5:OI("wy"), v22:OI("sq"), v23:OI("chee"), m7:[...OI("oew"), ...OI("ride")], s3:[...OI("s305"), ...OI("ef"), ...OI("sara")], s5:OI("vcs"), o7:OI("ride"), o13:OI("oew"), ks8:OI("s305"), hs5:OI("sara"), xs8:OI("ef")};
/* more official images (rockstargames.com/VI): full size in img/o, thumbnails in img/o/t */
const OPI = {"amb06":0,"boobie03":0,"boobie04":0,"cal03":0,"dre01":0,"dre02":0,"dre04":0,"gr05":0,"gr06":1,"jason02":1,"jason04":1,"jason06":1,"jason07":1,"jason08":1,"jason09":1,"jason10":1,"jason11":2,"jl01":2,"jl02":2,"jl03":2,"jl04":2,"jl05":2,"jl06":2,"jl07":2,"jl08":3,"jl09":3,"jl10":3,"jl11":3,"jl12":3,"jl13":3,"jl15":3,"jl19":3,"jl20":4,"kal05":4,"keys02":4,"keys03":4,"keys06":4,"lucia04":4,"lucia07":4,"lucia08":4,"lucia09":5,"lucia10":5,"lucia12":5,"pg03":5,"pg06":5,"stanier01":5,"stanier04":5,"uekey01":5,"uekey02":6,"ueptt01":6,"vc03":6,"vc05":6,"vc09":6,"vc10":6,"vc11":6,"vc12":6,"vc22":7,"vc25":7,"vc27":7};

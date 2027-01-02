/* js/rel.js: gun rankings and one shared "linked" builder (2 Jan 2027).
   Emma: "give guns an all round ranking for each type ... description why it's best and what it's compared to and what comes close ... suggest different ones if fire pattern is different",
   and her review: "connected information ... one relationship resolver ... works in both directions".
   Ranking: the all-round score is the plain average of the four shop ratings we hold (damage, accuracy, handling, range, out of 10, from the in-game menus as guides publish them).
   Guns missing any of the four aren't ranked. Nothing here is saved; it reads WDB, WUNQ, WSTOCK, WGET and SHOPS. */
const WR_ST = [[4, "damage"], [5, "accuracy"], [6, "handling"], [7, "range"]];
const wUE = w => w[0] !== "w46" || !st.noUE; /* the Ultimate Edition revolver only when Ultimate items are on */
const wAll = w => WR_ST.every(([i]) => +w[i] > 0) ? Math.round(WR_ST.reduce((a, [i]) => a + +w[i], 0) / 4 * 10) / 10 : 0;
const wRanked = cls => WDB.filter(w => w[2] === cls && wUE(w) && wAll(w)).sort((a, b) => wAll(b) - wAll(a) || b[4] - a[4] || a[1].localeCompare(b[1]));
const wClsN = cls => ((WCLS.find(c => c[0] === cls) || [0, "guns"])[1]).replace(/\b(?![A-Z]{2,})\w+/g, x => x.toLowerCase()); /* "SMGs" keeps its capitals */
const wRankOf = w => { const L = wRanked(w[2]), i = L.findIndex(x => x[0] === w[0]); return i < 0 ? null : {i, n:L.length, L, s:wAll(w)}; };
/* what it does well and less well, against the average of its type */
const wWhy = (w, L) => { const avg = i => L.reduce((a, x) => a + +x[i], 0) / L.length, up = [], dn = [];
  WR_ST.forEach(([i, n]) => { const d = +w[i] - avg(i), top = L.every(x => +x[i] <= +w[i]); if (top) up.push("the best " + n + " of its type"); else if (d >= 0.5) up.push("above-average " + n); else if (d <= -0.5) dn.push(n); });
  const mags = L.map(x => +x[8] || 0).filter(Boolean), mg = +w[8] || 0; if (mg && mags.length > 1) { const mx = Math.max(...mags), mn = Math.min(...mags); if (mg === mx && mx > mn) up.push("the biggest magazine (" + mg + ")"); else if (mg === mn && mx > mn) dn.push("magazine size (" + mg + ")"); }
  return {up, dn}; };
const wJoin = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const WFIRE = {"Full auto":"keeps firing while you hold the trigger: best up close and against groups, but it empties the magazine fastest", "Semi-auto":"one shot per pull: easier to keep on target at a distance and kinder on ammo", "Bolt action":"you work the bolt between shots: slow, but each shot is for picking targets off from far away", "Pump action":"you pump between shots: hard-hitting up close, slower to follow up", "Break action":"two shots, then a reload: a quick double hit, then a pause", "Single shot":"one round, then a reload: make it count", "3-round burst":"three shots per pull: a tight burst that sits between semi-auto and full auto, easier to control than spraying"};
/* the best gun of each other fire pattern in the same type, with when to use it */
const wAlts = (w, L) => { const seen = new Set([w[11] || ""]), o = []; L.forEach(x => { const f = x[11] || ""; if (!f || seen.has(f)) return; seen.add(f); o.push(x); }); return o; };
const wNow = w => { const g = typeof WGET !== "undefined" && WGET[w[0]], me = st.ch || 1, sp = WUNQ.filter(u => u[2] === w[0]), spNow = sp.filter(u => (u[5] || 0) <= me).length;
  let a = w[0] === "w46" ? "Ultimate Edition: free from the weapon locker." : "On sale now at gun shops" + (g && /sold out/i.test(g[0]) ? " (early in the story it can show sold out; check back)" : g && /Locked until/i.test(g[0]) ? ": " + g[0].replace(/\.$/, "") : "") + ".";
  if (sp.length) a += ` ${sp.length} special version${sp.length > 1 ? "s" : ""}: ${spNow} you can get now${sp.length > spNow ? `, ${sp.length - spNow} later in the story` : ""}.`; return a; };
const wBtn = (x, at) => `<button type="button" class="tlnk" ${at || `data-ipg="${x[0]}"`}>${x[1]}</button>`;
/* the ranking story for one gun: rank, why, what it's compared with, what comes close, other fire patterns */
const wRankHtml = (w, opts = {}) => { const r = wRankOf(w); if (!r) return ""; const {L, i, n, s} = r, cl = wClsN(w[2]), why = wWhy(w, L), at = opts.at || (x => `data-ipg="${x[0]}"`);
  const head = i === 0 ? `<b>Best ${cl.replace(/s$/, "").replace(/^snipers & marksman$/, "sniper or marksman rifle").replace(/^throwables and other$/, "throwable")} all round</b> (${s} of 10), against the other ${n - 1} ${cl}.` : `<b>#${i + 1} of ${n} ${cl} all round</b> (${s} of 10). Best: ${wBtn(L[0], at(L[0]))} (${wAll(L[0])}).`;
  const near = (i === 0 ? L.slice(1, 3) : [L[i - 1], L[i + 1]].filter(Boolean)).map(x => { const d = wWhy(x, L).up.filter(u => !/magazine/.test(u)).map(u => u.replace(/^(the best|above-average) /, "")).slice(0, 2); return `${wBtn(x, at(x))} (${wAll(x)}${d.length ? ", better " + wJoin(d.map(z => z.replace(/ of its type$/, ""))) : ""})`; });
  const alts = wAlts(w, L).slice(0, 2).map(x => `${wBtn(x, at(x))} is the best ${String(x[11]).toLowerCase()} one (${wAll(x)}): ${WFIRE[x[11]] || "it fires differently"}.`);
  return `<div class="wrk"><p>${head}</p>${why.up.length ? `<p><b>Strong:</b> ${wJoin(why.up)}.</p>` : ""}${why.dn.length ? `<p><b>Weaker:</b> ${wJoin(why.dn)}.</p>` : ""}${w[11] && WFIRE[w[11]] ? `<p><b>${w[11]}:</b> ${WFIRE[w[11]]}.</p>` : ""}${near.length ? `<p><b>${i === 0 ? "Close behind" : "Either side"}:</b> ${near.join("; ")}.</p>` : ""}${alts.length ? `<p><b>Fires differently:</b> ${alts.join(" ")}</p>` : ""}${opts.now === false ? "" : `<p class="note">${wNow(w)}</p>`}</div>`; };
const WR_HOW = "All-round score: the average of the four shop ratings (damage, accuracy, handling and range, out of 10, from the in-game gun menus as guides publish them). Magazine size and fire pattern are shown beside it, not mixed in. Checked 2 Jan 2027: no game update so far has changed gun stats (latest 1.003.001, 8 Dec 2026, two sources).";

/* One shared "Linked" box for an item page: what this record connects to, both ways. Each link opens a page when there is one, else its map pin. */
const rlOpen = id => { try { if (typeof ipHtml === "function" && ipHtml(id)) return `data-ipg="${id}"`; } catch (e) { /* no page */ } return typeof mapAll === "function" && mapAll("all").some(i => i.id === id) ? `data-mpin="${id}"` : ""; };
const rlName = id => String((typeof nameOf === "function" && nameOf(id)) || (WDB.find(w => w[0] === id) || [])[1] || id).replace(/<[^>]*>/g, "");
const rlLink = (id, sub) => { const a = rlOpen(id); return a ? `<li><button type="button" class="tlnk" ${a}>${rlName(id)}</button>${sub ? ` <small>${sub}</small>` : ""}</li>` : ""; };
const WHOWN = {s:"shop", f:"find", g:"gang hideout", m:"mission", e:"encounter", u:"Ultimate Edition"};
const RLK = {at:["Where", "Found here"], in:["Part of", "Includes"], gives:["Gives you", "Comes from"], needs:["You need", "Needed for"], with:["People", "Appears in"], near:["Nearby", "Nearby"], like:["Similar", "Similar"]};
const relGroups = id => { const G = [], me = st.ch || 1, chT = c => c > me ? ` · Ch ${c}` : "";
  const w = /^w\d+$/.test(id) && WDB.find(x => x[0] === id);
  if (w) { const sp = WUNQ.filter(u => u[2] === id);
    if (sp.length) G.push(["Special versions", sp.map(u => { const a = u[6] && rlOpen(u[6]); return `<li>${u[1]} <small>${WHOWN[u[3]] || ""}${chT(u[5] || 0)}${a ? ` · <button type="button" class="tlnk" ${a}>${rlName(u[6])}</button>` : ""}</small></li>`; })]);
    const k = typeof WSTOCK !== "undefined" && WSTOCK[id], sel = k === "h" ? ["Hunting"] : k && /e/.test(k) ? ["Expanded"].concat(/h/.test(k) ? ["Hunting"] : []) : [];
    if (sel.length) { const S = SHOPS.filter(x => sel.includes(x[5])); if (S.length) G.push(["Shops that sell it", S.map(x => `<li><button type="button" class="tlnk" data-mpin="${x[0]}">${x[1]}</button> <small>${x[3]}</small></li>`)]); }
    const r = wRankOf(w); if (r) { const sim = r.L.filter(x => x[0] !== id).slice(0, 4); G.push(["Same type, best first", sim.map(x => rlLink(x[0], `${wAll(x)} all round${x[11] ? " · " + x[11].toLowerCase() : ""}`))]); }
    G.push(["Tools", [`<li><button type="button" class="tlnk" data-go2="collect/wb">Gun builder</button> <small>try parts on it</small></li>`, `<li><button type="button" class="tlnk" data-go2="vi/guns">Every gun, ranked by type</button></li>`]]); }
  const u = /^uv\d+$/.test(id) && WUNQ.find(x => x[0] === id); if (u && u[2]) G.push(["The gun it's based on", [rlLink(u[2], "shop version")]]);
  /* reverse: guns you can get at or from this place, mission, gang operation or find */
  const here = WUNQ.filter(x => x[6] === id); if (here.length) G.push(["Guns you get here", here.map(x => `<li>${x[2] ? `<button type="button" class="tlnk" data-ipg="${x[2]}">${x[1]}</button>` : x[1]} <small>${x[2] ? "special " + rlName(x[2]) : "melee"}${chT(x[5] || 0)}</small></li>`)]);
  const sh = /^n\d+$/.test(id) && SHOPS.find(x => x[0] === id); if (sh) { const L = WDB.filter(x => wUE(x) && (kk => kk && (kk === "h" ? sh[5] === "Hunting" : /e/.test(kk) ? sh[5] === "Expanded" || (/h/.test(kk) && sh[5] === "Hunting") : ["Standard", "Expanded", "Hunting"].includes(sh[5]) && (kk !== "s" || sh[5] !== "Hunting")))(typeof WSTOCK !== "undefined" && WSTOCK[x[0]])); if (L.length) G.push([`Guns on sale here (${L.length})`, L.map(x => rlLink(x[0], x[9]))]); }
  /* hand-kept links (data/rel.js), both ways */
  if (typeof RELS !== "undefined") Object.entries(RLK).forEach(([k, [f, r]]) => { const o = RELS.filter(x => x[1] === k && x[0] === id).map(x => rlLink(x[2], x[3] || "")), b = RELS.filter(x => x[1] === k && x[2] === id).map(x => rlLink(x[0], x[3] || "")); if (o.length) G.push([f, o]); if (b.length) G.push([r, b]); });
  return G.map(([t, L]) => [t, L.filter(Boolean)]).filter(g => g[1].length); };
const relBox = id => { const G = relGroups(id); return G.length ? `<section class="relx"><h3>Linked</h3>${G.map(([t, L]) => `<details class="relg"${L.length <= 4 ? " open" : ""}><summary>${t} <span class="ct">${L.length}</span></summary><ul>${L.join("")}</ul></details>`).join("")}</section>` : ""; };

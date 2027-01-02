/* Offline cache for the guide (docs/archive/REVIEW.md item 2).
   The page, its script and its data files: the saved copy at once, whole versions only (see APPK below).
   Everything else (map, fonts, pictures, tiles): the saved copy at once, refreshed in the background.
   Map tiles (mt/, ms/) match their ?v= too, so bumping the tile version in index.html really fetches new tiles.
   More > "Check for update" still clears all of this and reloads (except the offline copy).
   6 Dec 2026 (REVIEW-2 #8): "Save for offline" (More > Backup) puts pictures and map tiles in a second cache, KEEP, which is never trimmed;
   everything else that gets cached as you browse is capped at about 300 MB (oldest dropped first). */
const CACHE = "leonida-v2"; /* v2 (5 Dec 2026): clears tiles cached before the map icon clean-up */
/* 30 Dec 2026 (Emma's iPhone Home Screen app opened empty): iOS can wipe a whole site's stored data, saved progress included, when it holds a lot; on iPhone and iPad the browsing cache stays under 80 MB */
const IOS = /iPhone|iPad|iPod/.test(self.navigator.userAgent || "") || (/Macintosh/.test(self.navigator.userAgent || "") && (self.navigator.maxTouchPoints || 0) > 1);
const KEEP = "leonida-keep", CAP = (IOS ? 80 : 300) * 1048576;
const DATA = ["missions", "finds", "info", "secrets", "shops", "weapons", "map", "looks", "outfits", "wiki", "stills", "extra", "steps", "bugs", "gear", "missables", "tldr", "videos", "rel"].map(n => "data/" + n + ".js");
/* 29 Dec 2026: the app's styles and script left index.html for app.css and js/*.js (UPGRADE-PLAN E1); they travel with the page like the data files. Keep APP in index.html's load order. */
const APP = ["core", "pics", "cards", "pages", "map", "story", "menu", "events", "home", "quest", "rel", "ask", "looks"].map(n => "js/" + n + ".js").concat("app.css");
/* the redesign preview (?vi=1, docs/DIRECTION.md): saved with each version, so it always matches the app and opens offline */
const VIP = ["css/vi.css", "js/vi-videos.js", "js/vi.js", "js/vi-next.js", "js/vi-world.js", "js/vi-more.js", "js/vi-pages.js"];
const CORE = ["./", "index.html", "build.js", ...DATA, ...APP, ...VIP, "manifest.json", "icon-192.png", "vendor/leaflet/leaflet.js", "vendor/fonts/fonts.css",
  "vendor/fonts/Archivo-normal-400-800.woff2", "vendor/fonts/Archivo-italic-700-900.woff2",
  "vendor/fonts/BarlowCondensed-normal-600.woff2", "vendor/fonts/BarlowCondensed-normal-700.woff2", "vendor/fonts/BarlowCondensed-normal-800.woff2"];
const SHELL = new Set(CORE);
/* 30 Dec 2026 (Emma: dark screens and slow opening): the app itself (page, styles, script, data) now opens from the saved copy at once, on any signal.
   Each version is saved whole in its own cache, "leonida-app-<commit>", and only becomes the one in use when every file of it has arrived, so page, script and
   data always match. NOW (in CACHE) names the version in use. A page asks "refresh" after opening (verChk in js/core.js); the worker then fetches the new version
   in the background and answers "ready". No saved copy yet, or "dev" (local previews): straight from the network, as before. */
const APPK = "leonida-app-", NOW = "app-now";
/* 30 Dec 2026 (Emma, iPhone: "Response served by service worker has redirections", nothing opened): Cloudflare answers /index.html with a redirect to /, and a browser
   refuses to open a page from a saved answer that was redirected. So the page is only ever fetched as "./", and every answer goes through clean(), which also repairs a bad copy already on a phone. */
const clean = async r => r && r.redirected ? new Response(await r.blob(), {status: r.status, statusText: r.statusText, headers: {"content-type": r.headers.get("content-type") || "text/html; charset=utf-8", "date": r.headers.get("date") || new Date().toUTCString()}}) : r;
const GET = CORE.filter(u => u !== "index.html");
const inUse = async () => { const r = await (await caches.open(CACHE)).match(NOW), k = r && await r.text(); return k && await caches.has(k) ? k : ""; };
const liveV = async () => { try { const r = await fetch("version.json?t=" + Date.now(), {cache: "no-store"}); return r.ok ? (await r.json()).v || "" : ""; } catch (e) { return ""; } };
const pinned = new Map(); /* which version each open page started with: its later files come from the same one */
let navAt = 0, busy = null;
const refresh = () => busy || (busy = (async () => { const v = await liveV(); if (!v) return ""; const k = APPK + v; if (await inUse() === k) return v;
  await caches.delete(k); const c = await caches.open(k); /* "no-cache": unchanged files answer 304, so only what changed is downloaded */
  try { let i = 0; await Promise.all(Array.from({length: 6}, async () => { while (i < GET.length) { const u = GET[i++], r = await fetch(u, {cache: "no-cache"}); if (!r.ok) throw u; await c.put(u === "./" ? "index.html" : u, await clean(r)); } }));
    const b = await (await c.match("build.js")).text(); if (!b.includes(v) || await liveV() !== v) throw "version moved on"; }
  catch (e) { await caches.delete(k); return ""; }
  while (Date.now() - navAt < 8000) await new Promise(r => setTimeout(r, 1000)); /* never swap while a page is still loading its files */
  const old = await inUse(); await (await caches.open(CACHE)).put(NOW, new Response(k));
  for (const x of await caches.keys()) if (x.startsWith(APPK) && x !== k && x !== old) await caches.delete(x);
  return v; })().catch(() => "").finally(() => { busy = null; }));
self.addEventListener("install", e => { e.waitUntil(self.skipWaiting()); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== KEEP && !k.startsWith(APPK)).map(k => caches.delete(k))))
  .then(async () => { const c = await caches.open(CACHE); for (const r of await c.keys()) if (SHELL.has(new URL(r.url).pathname.slice(new URL("./", location).pathname.length))) await c.delete(r); /* single files the old worker kept */ })
  .then(async () => { const c = await caches.open(CACHE); if (/^leonida-app-/.test(await (await c.match(NOW) || new Response("")).text())) await c.delete(NOW); /* a new worker starts from the live site once, so an older version saved on the phone can't be what opens (30 Dec 2026, Emma: "My version goes to the old one now") */ })
  .then(() => self.clients.claim())); });
self.addEventListener("message", e => { if (e.data !== "refresh") return; const c = e.source; e.waitUntil(refresh().then(v => { if (c) c.postMessage({ready: v}); })); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return; /* api/sync (cross-device sync) always goes to the network */
  if (u.pathname.startsWith("/cdn-cgi/")) return; /* 11 Dec 2026: Cloudflare Access sign-in pages, never cached as the app */
  if (/\/version\.json$/.test(u.pathname)) return; /* always the network: it says which version is live */
  if (u.searchParams.has("key")) return; /* the private site's share link sets its cookie on the server */
  const page = r.mode === "navigate" ? /\/(index\.html)?$/.test(u.pathname) : /\/index\.html$/.test(u.pathname), rel = u.pathname.slice(new URL("./", location).pathname.length);
  if (page || SHELL.has(rel)) { if (r.cache === "reload" || r.cache === "no-store" || u.searchParams.has("fresh")) return;
    const key = page ? "index.html" : rel;
    e.respondWith((async () => { let k = pinned.get(e.clientId); if (page) { navAt = Date.now(); k = await inUse(); if (e.resultingClientId && k) { pinned.set(e.resultingClientId, k); if (pinned.size > 12) pinned.delete(pinned.keys().next().value); } } else if (!k) k = await inUse();
      const hit = k && await caches.open(k).then(c => c.match(key)); return hit ? clean(hit) : fetch(r).catch(async () => (await clean(await caches.match(key))) || Response.error()); })());
    return;
  }
  const opt = {ignoreSearch: !/\/(mt|pt|ms)\//.test(u.pathname)};
  e.respondWith(caches.open(KEEP).then(kc => kc.match(r, opt)).then(kept => kept || caches.open(CACHE).then(ca => ca.match(r, opt).then(hit => {
    /* a saved picture or tile is used as it is for a week; it used to be downloaded again every time it was shown */
    if (hit && Date.now() - (Date.parse(hit.headers.get("date")) || 0) < 6048e5) return hit;
    const net = fetch(r).then(res => { if (res.ok && res.type === "basic") ca.put(r, res.clone()).then(() => { if (++puts % 40 === 0) trim(); }).catch(() => {}); return res; }).catch(() => hit || Response.error());
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }))));
});
/* keep the browsing cache under CAP: page and data files stay, the oldest pictures and tiles go first */
let puts = 0, trimming = false;
const trim = async () => { if (trimming) return; trimming = true; try { const ca = await caches.open(CACHE), ks = await ca.keys(), media = [];
  for (const k of ks) { const p = new URL(k.url).pathname; if (/\/(index\.html)?$|\/data\/|\/js\/|app\.css|\/vendor\/|manifest\.json|icon-/.test(p)) continue; const r = await ca.match(k); media.push([k, +(r && r.headers.get("content-length")) || 60000]); }
  let tot = media.reduce((t, m) => t + m[1], 0);
  for (const [k, n] of media) { if (tot <= CAP) break; await ca.delete(k); tot -= n; } } catch (e) {} trimming = false; };

/* Offline cache for the guide (docs/archive/REVIEW.md item 2).
   The page and its data files (data/*.js): network first, so a new version shows as soon as there is signal; the saved copy when offline.
   The data files go with the page, so the page never runs with an older copy of its data.
   Everything else (map, fonts, pictures, tiles): the saved copy at once, refreshed in the background.
   Map tiles (mt/, pt/) match their ?v= too, so bumping the tile version in index.html really fetches new tiles.
   More > "Check for update" still clears all of this and reloads (except the offline copy).
   6 Dec 2026 (REVIEW-2 #8): "Save for offline" (More > Backup) puts pictures and map tiles in a second cache, KEEP, which is never trimmed;
   everything else that gets cached as you browse is capped at about 300 MB (oldest dropped first). */
const CACHE = "leonida-v2"; /* v2 (5 Dec 2026): clears tiles cached before the map icon clean-up */
const KEEP = "leonida-keep", CAP = 300 * 1048576;
const DATA = ["missions", "finds", "info", "secrets", "shops", "weapons", "map", "looks", "outfits", "wiki", "stills", "extra", "steps", "bugs", "gear", "missables", "tldr"].map(n => "data/" + n + ".js");
const CORE = ["./", "index.html", "build.js", ...DATA, "manifest.json", "icon-192.png", "vendor/leaflet/leaflet.js", "vendor/fonts/fonts.css",
  "vendor/fonts/Archivo-normal-400-800.woff2", "vendor/fonts/Archivo-italic-700-900.woff2",
  "vendor/fonts/BarlowCondensed-normal-600.woff2", "vendor/fonts/BarlowCondensed-normal-700.woff2", "vendor/fonts/BarlowCondensed-normal-800.woff2"];
let upd = false; /* true when this worker replaces an older one: open pages then reload into the new version (9 Dec 2026) */
self.addEventListener("install", e => { upd = !!self.registration.active; e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())
  .then(() => upd && self.clients.matchAll({type: "window"}).then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {}))))); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return; /* api/sync (cross-device sync) always goes to the network */
  if (u.pathname.startsWith("/cdn-cgi/")) return; /* 11 Dec 2026: Cloudflare Access sign-in pages, never cached as the app */
  if (/\/version\.json$/.test(u.pathname)) return; /* always the network: it says which version is live */
  const page = r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname);
  const data = /\/(data\/[\w-]+|build)\.js$/.exec(u.pathname);
  if (page || data) {
    const key = page ? "index.html" : data[1] + ".js";
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(key, c)); } return res; })
      .catch(() => caches.match(key)));
    return;
  }
  const opt = {ignoreSearch: !/\/(mt|pt)\//.test(u.pathname)};
  e.respondWith(caches.open(KEEP).then(kc => kc.match(r, opt)).then(kept => kept || caches.open(CACHE).then(ca => ca.match(r, opt).then(hit => {
    const net = fetch(r).then(res => { if (res.ok && res.type === "basic") ca.put(r, res.clone()).then(() => { if (++puts % 40 === 0) trim(); }); return res; }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }))));
});
/* keep the browsing cache under CAP: page and data files stay, the oldest pictures and tiles go first */
let puts = 0, trimming = false;
const trim = async () => { if (trimming) return; trimming = true; try { const ca = await caches.open(CACHE), ks = await ca.keys(), media = [];
  for (const k of ks) { const p = new URL(k.url).pathname; if (/\/(index\.html)?$|\/data\/|\/vendor\/|manifest\.json|icon-/.test(p)) continue; const r = await ca.match(k); media.push([k, +(r && r.headers.get("content-length")) || 60000]); }
  let tot = media.reduce((t, m) => t + m[1], 0);
  for (const [k, n] of media) { if (tot <= CAP) break; await ca.delete(k); tot -= n; } } catch (e) {} trimming = false; };

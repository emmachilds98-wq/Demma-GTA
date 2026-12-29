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
/* 29 Dec 2026: the app's styles and script left index.html for app.css and js/*.js (UPGRADE-PLAN E1); they travel with the page like the data files. Keep APP in index.html's load order. */
const APP = ["core", "pics", "cards", "pages", "map", "story", "menu", "events", "home", "looks"].map(n => "js/" + n + ".js").concat("app.css");
const CORE = ["./", "index.html", "build.js", ...DATA, ...APP, "manifest.json", "icon-192.png", "vendor/leaflet/leaflet.js", "vendor/fonts/fonts.css",
  "vendor/fonts/Archivo-normal-400-800.woff2", "vendor/fonts/Archivo-italic-700-900.woff2",
  "vendor/fonts/BarlowCondensed-normal-600.woff2", "vendor/fonts/BarlowCondensed-normal-700.woff2", "vendor/fonts/BarlowCondensed-normal-800.woff2"];
let staleUntil = 0; /* set when the page opened from the saved copy: its data files follow it for a minute */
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
  const data = /\/((?:data|js)\/[\w-]+\.js|build\.js|app\.css)$/.exec(u.pathname);
  if (page || data) {
    const key = page ? "index.html" : data[1];
    /* 28 Dec 2026 (round four): on a weak signal the app used to wait for the network before opening (100 s in a test with a slow connection).
       Now the page waits at most 3 s, then opens from the saved copy; its data files then come from the saved copy too, so page and data always match.
       The fresh copy still downloads in the background, and the app's own version check offers it once it's in. */
    const net = fetch(r).then(res => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then(ca => ca.put(key, c))); } return res; });
    const saved = () => caches.match(key);
    if (!page && Date.now() < staleUntil) { e.respondWith(saved().then(hit => hit || net)); e.waitUntil(net.catch(() => {})); return; }
    e.respondWith(new Promise(done => { let over = false;
      const t = setTimeout(() => saved().then(hit => { if (hit && !over) { over = true; if (page) staleUntil = Date.now() + 60000; done(hit); } }), page ? 3000 : 8000);
      net.then(res => { if (!over) { over = true; clearTimeout(t); if (page) staleUntil = 0; done(res); } })
        .catch(() => saved().then(hit => { if (!over) { over = true; clearTimeout(t); done(hit || Response.error()); } })); }));
    e.waitUntil(net.catch(() => {}));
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
  for (const k of ks) { const p = new URL(k.url).pathname; if (/\/(index\.html)?$|\/data\/|\/js\/|app\.css|\/vendor\/|manifest\.json|icon-/.test(p)) continue; const r = await ca.match(k); media.push([k, +(r && r.headers.get("content-length")) || 60000]); }
  let tot = media.reduce((t, m) => t + m[1], 0);
  for (const [k, n] of media) { if (tot <= CAP) break; await ca.delete(k); tot -= n; } } catch (e) {} trimming = false; };

/* Offline cache for the guide (REVIEW.md item 2).
   The page and its data files (data/*.js): network first, so a new version shows as soon as there is signal; the saved copy when offline.
   The data files go with the page, so the page never runs with an older copy of its data.
   Everything else (map, fonts, pictures, tiles): the saved copy at once, refreshed in the background.
   Map tiles (mt/, pt/) match their ?v= too, so bumping the tile version in index.html really fetches new tiles.
   More > "Check for update" still clears all of this and reloads. */
const CACHE = "leonida-v2"; /* v2 (5 Dec 2026): clears tiles cached before the map icon clean-up */
const DATA = ["missions", "finds", "info", "secrets", "shops", "weapons", "map", "looks", "wiki", "stills"].map(n => "data/" + n + ".js");
const CORE = ["./", "index.html", ...DATA, "manifest.json", "icon-192.png", "vendor/leaflet/leaflet.js", "vendor/fonts/fonts.css",
  "vendor/fonts/Archivo-normal-400-800.woff2", "vendor/fonts/Archivo-italic-700-900.woff2",
  "vendor/fonts/BarlowCondensed-normal-600.woff2", "vendor/fonts/BarlowCondensed-normal-700.woff2", "vendor/fonts/BarlowCondensed-normal-800.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  const page = r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname);
  const data = /\/data\/[\w-]+\.js$/.exec(u.pathname);
  if (page || data) {
    const key = page ? "index.html" : "data/" + data[0].split("/").pop();
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(key, c)); } return res; })
      .catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(ca => ca.match(r, {ignoreSearch: !/\/(mt|pt)\//.test(u.pathname)}).then(hit => {
    const net = fetch(r).then(res => { if (res.ok && res.type === "basic") ca.put(r, res.clone()); return res; }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  })));
});

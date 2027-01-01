/* Private site gate (Cloudflare Pages Function; Emma 11 Dec 2026: share with friends by link, no emails).
   Visiting any page with ?key=<SITE_KEY> sets a long-lived cookie and drops the key from the address; after that
   the browser gets in as normal. No cookie = a small locked page with a box to paste the link or key.
   SITE_KEY is a secret on the Pages project, set from the GitHub secret by tools/cloudflare.py. Changing it
   (GitHub secret, then go live) locks out every old link and cookie. Only runs on Cloudflare, never on GitHub Pages. */
const COOKIE = "demma_k";
const hex = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("demma:" + s)))].map(b => b.toString(16).padStart(2, "0")).join("");
const locked = () => new Response(`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Private</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0912;color:#eee;font:16px system-ui,sans-serif}main{max-width:340px;padding:24px;text-align:center}input{width:100%;box-sizing:border-box;padding:12px;margin:12px 0;border-radius:10px;border:1px solid #555;background:#1a1626;color:#eee;font-size:16px}button{padding:12px 20px;border:0;border-radius:10px;background:#ff3d7f;color:#fff;font-weight:700;font-size:16px}</style></head>
<body><main><h1>This guide is private</h1><p>Open the link you were sent, or paste it (or just the key) here.</p>
<form onsubmit="var v=this.k.value.trim(),m=/[?&]key=([^&#]+)/.exec(v);var o=new URLSearchParams(location.search);o.delete('key');o=o.toString();location.href='/?key='+(m?m[1]:encodeURIComponent(v))+(o?'&'+o:'')+location.hash;return false"><input name="k" autocomplete="off" aria-label="Link or key"><button>Open</button></form></main></body></html>`,
  {status: 403, headers: {"content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow"}});

/* 14 Dec 2026: thumbnails live in 512 bundles (256 until 30 Dec 2026) on the private site (tools/bundle_thumbs.py, Cloudflare's 20,000-file limit).
   /op/t/<name> is answered from op/tb/<fnv1a(name) % 512>.bin: 4-byte index length, JSON index {name: [offset, length]}, bytes.
   30 Dec 2026: private full-size pictures up to 600 px wide sit in op/fb/<n>.bin the same way; one that isn't in its bundle is a plain file. */
const TB = new Map();
const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
const thumb = async (ctx, url, dir, name) => {
  const b = dir + "/" + fnv(name) % 512;
  let e = TB.get(b);
  if (!e) {
    const r = await ctx.env.ASSETS.fetch(new URL("/op/" + b + ".bin", url));
    if (!r.ok) return null; /* not bundled (or the GitHub copy): serve the plain file */
    const buf = await r.arrayBuffer(), n = new DataView(buf).getUint32(0, true);
    e = {idx: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), buf, at: 4 + n};
    if (TB.size > 48) TB.delete(TB.keys().next().value);
    TB.set(b, e);
  }
  const x = e.idx[name];
  if (!x && dir === "fb") return null;
  if (!x) return new Response("Not found", {status: 404, headers: {"cache-control": "no-store"}});
  return new Response(e.buf.slice(e.at + x[0], e.at + x[0] + x[1]), {headers: {"content-type": name.endsWith(".webp") ? "image/webp" : "image/jpeg",
    "cache-control": "public, max-age=86400", "x-robots-tag": "noindex, nofollow"}});
};

/* 1 Jan 2027: the satellite-style map's zoom 7 and 8 tiles, one bundle per zoom-6 tile (ms/b/<x>_<y>.bin, same layout). About 1.5 MB each, so only a few are kept. */
const SB = new Map();
const satTile = async (ctx, url, z, x, y) => {
  const b = z === 7 ? x + "_" + y : (x >> 1) + "_" + (y >> 1), none = () => new Response("Not found", {status: 404, headers: {"cache-control": "public, max-age=3600"}});
  let e = SB.get(b);
  if (!e) {
    const r = await ctx.env.ASSETS.fetch(new URL("/ms/b/" + b + ".bin", url));
    if (!r.ok) return none(); /* open sea: zoom 6 stays in view */
    const buf = await r.arrayBuffer(), n = new DataView(buf).getUint32(0, true);
    e = {idx: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), buf, at: 4 + n};
    if (SB.size > 7) SB.delete(SB.keys().next().value);
    SB.set(b, e);
  }
  const t = e.idx[z + "-" + x + "_" + y + ".webp"];
  return t ? new Response(e.buf.slice(e.at + t[0], e.at + t[0] + t[1]), {headers: {"content-type": "image/webp", "cache-control": "public, max-age=604800", "x-robots-tag": "noindex, nofollow"}}) : none();
};

export async function onRequest(ctx) {
  const key = ctx.env.SITE_KEY;
  if (!key) return locked(); /* never open by accident */
  const want = await hex(key), url = new URL(ctx.request.url);
  const given = url.searchParams.get("key");
  if (given !== null) {
    if (await hex(given) !== want) return locked();
    url.searchParams.delete("key");
    return new Response(null, {status: 302, headers: {location: url.pathname + url.search + url.hash, "cache-control": "no-store",
      "set-cookie": `${COOKIE}=${want}; Path=/; Max-Age=34560000; Secure; HttpOnly; SameSite=Lax`}});
  }
  const ck = (ctx.request.headers.get("cookie") || "").split(/;\s*/).find(c => c.startsWith(COOKIE + "="));
  if (!ck || ck.slice(COOKIE.length + 1) !== want) return locked();
  const tm = /^\/op\/(?:t\/([\w-]+\.(?:jpg|webp))|f\/(px-[\w-]+\.webp))$/.exec(url.pathname);
  if (tm) { const r = await thumb(ctx, url, tm[1] ? "tb" : "fb", tm[1] || tm[2]); if (r) return r; }
  const sm = /^\/ms\/([78])\/(\d+)_(\d+)\.webp$/.exec(url.pathname);
  if (sm) return satTile(ctx, url, +sm[1], +sm[2], +sm[3]);
  const res = await ctx.next();
  const out = new Response(res.body, res);
  out.headers.set("x-robots-tag", "noindex, nofollow");
  return out;
}

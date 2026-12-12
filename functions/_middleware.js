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
<form onsubmit="var v=this.k.value.trim(),m=/[?&]key=([^&#]+)/.exec(v);location.href='/?key='+(m?m[1]:encodeURIComponent(v))+location.hash;return false"><input name="k" autocomplete="off" aria-label="Link or key"><button>Open</button></form></main></body></html>`,
  {status: 403, headers: {"content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow"}});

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
  const res = await ctx.next();
  const out = new Response(res.body, res);
  out.headers.set("x-robots-tag", "noindex, nofollow");
  return out;
}

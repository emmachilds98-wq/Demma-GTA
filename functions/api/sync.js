/* Cross-device sync for the private site (Emma, 11 Dec 2026: "how can we make keeping between devices easier").
   Behind the share-link gate (functions/_middleware.js runs first). Each person picks their own sync code in the app;
   the app sends only sha256("demma-sync:" + code) as ?id=, so friends with the same share link never see each other's
   progress. Storage: Workers KV namespace bound as SYNC (tools/cloudflare.py). Value {v, t, data}; a write must name the
   version it was based on (409 + the current copy otherwise), and every overwritten copy is kept 60 days under b:<id>:<v>. */
const H = {"content-type": "application/json", "cache-control": "no-store"};
const out = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: H});

export async function onRequest({request, env}) {
  if (!env.SYNC) return out({off: true}, 503);
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^[0-9a-f]{64}$/.test(id)) return out({error: "bad id"}, 400);
  const k = "s:" + id, cur = await env.SYNC.get(k);
  if (request.method === "GET") return new Response(cur || '{"v":0}', {headers: H});
  if (request.method !== "PUT") return out({error: "method"}, 405);
  const body = await request.text();
  if (body.length > 5e6) return out({error: "too big"}, 413);
  let b; try { b = JSON.parse(body); } catch (e) { return out({error: "bad json"}, 400); }
  if (!b || typeof b.data !== "object" || b.data === null) return out({error: "no data"}, 400);
  const c = cur ? JSON.parse(cur) : {v: 0};
  if ((b.base | 0) !== (c.v | 0)) return new Response(cur || '{"v":0}', {status: 409, headers: H});
  if (cur) await env.SYNC.put("b:" + id + ":" + c.v, cur, {expirationTtl: 60 * 86400});
  const n = {v: (c.v | 0) + 1, t: Date.now(), data: b.data};
  await env.SYNC.put(k, JSON.stringify(n));
  return out({v: n.v, t: n.t});
}

// Find Creative Commons (CC BY) GTA VI videos and confirm each one's licence.
// Paste into the built-in browser's javascript tool while on any youtube.com page.
// Edit QUERIES, run, and read the returned table. See docs/VIDEO-STILLS.md.
const QUERIES = ['GTA 6 collectibles locations', 'GTA 6 secret locations', 'GTA 6 easter eggs'];
const CC_FILTER = 'EgIwAQ%3D%3D';               // YouTube's "Creative Commons" search filter
const sl = ms => new Promise(r => setTimeout(r, ms));
const seen = new Map();
for (const q of QUERIES) {
  await sl(800);
  try {
    const h = await fetch(location.origin + '/results?search_query=' + encodeURIComponent(q) + '&sp=' + CC_FILTER).then(r => r.text());
    const j = JSON.parse(h.split('var ytInitialData = ')[1].split(';</script>')[0]);
    (function walk(o) { if (!o || typeof o !== 'object') return; if (o.videoRenderer) { const v = o.videoRenderer; if (!seen.has(v.videoId)) seen.set(v.videoId, { title: v.title?.runs?.[0]?.text || '', creator: v.ownerText?.runs?.[0]?.text || '', len: v.lengthText?.simpleText || '' }); return; } for (const k in o) walk(o[k]); })(j);
  } catch (e) { /* YouTube sometimes refuses a burst of requests: wait and re-run */ }
}
// The filter isn't proof: open each watch page and look for the licence line YouTube shows under the description.
const rows = [];
for (const [id, v] of seen) {
  await sl(700);
  try {
    const h = await fetch(location.origin + '/watch?v=' + id).then(r => r.text());
    const cc = /Creative Commons Attribution licen[cs]e/.test(h);
    const dm = h.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/); const d = dm ? JSON.parse('"' + dm[1] + '"') : '';
    const ch = (d.match(/^\s*\(?\d{1,2}:\d{2}(?::\d{2})?\)?\s*[-–:|]?\s*.+$/gm) || []).map(x => x.trim());
    const length = (h.match(/"lengthSeconds":"(\d+)"/) || [])[1];
    const handle = (h.match(/"canonicalBaseUrl":"(\/@[^"]+)"/) || [])[1];
    rows.push({ id, cc, creator: v.creator, channel: handle ? 'https://www.youtube.com' + handle : '', title: v.title, length, chapters: ch });
  } catch (e) { rows.push({ id, error: e.message }); }
}
JSON.stringify(rows.filter(r => r.cc), null, 1)

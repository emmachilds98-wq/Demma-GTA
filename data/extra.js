/* Pictures for the private site only (Emma, 11 Dec 2026: "put all the best images in that version").
   This public copy is always EMPTY. The private deploy (pages.yml, Cloudflare step) swaps in the real file from the
   private pictures repo, built by tools/private_pics.py; the pictures themselves never enter this repo or the public site.
   Data only. cap = {key: caption}, src = {key: who the picture is from, for the lightbox credit},
   add = [[item id, [keys]], ...] (attached with addTo), credits = [one credit sentence per source]. Keys start "px-". */
const EXTRA = {cap:{}, src:{}, add:[], credits:[]};

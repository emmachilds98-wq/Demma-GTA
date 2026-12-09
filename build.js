/* Which version of the app this is. The deploy (.github/workflows/pages.yml) overwrites this file and writes version.json with the
   commit id; the app compares the two on open and when it comes back to the front, and reloads itself when they differ. "dev" = local copy, no checks. */
window.BUILD = "dev";

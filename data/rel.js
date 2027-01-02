/* Hand-kept links between records (2 Jan 2027, Emma's product brief: "connected information"). Data only; see docs/RELATIONS.md for the shape.
   Most links are worked out by js/rel.js from data that already says them (special guns and where they're got, which shops stock a gun);
   list a link here only when no data file says it. Row: [from id, kind, to id, note]. Kinds: at, in, gives, needs, with, near, like. The reverse link is made automatically.
   Every id must already exist (check_accuracy.js checks). Later-chapter rows are labelled by the app, never hidden from search. */
const RELS = [
];

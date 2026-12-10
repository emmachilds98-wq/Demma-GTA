// Audit + fix: a mission's M-row tip must not repeat what its walkthrough (WALKM) already says.
// Usage: node tools/dedupe_tips.js         (report)
//        node tools/dedupe_tips.js --fix   (rewrite data/missions.js, keeping only sentences the walkthrough lacks)
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('data/missions.js','utf8');const c={};vm.createContext(c);
vm.runInContext(src.replace(/\bconst |\blet /g,'var '),c);
const words=t=>new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(x=>x.length>3));
const sents=t=>t.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)||[];
let out=src,changed=0,dropped=0,miss=[];
for(const a of Object.values(c.M))for(const m of a){const w=c.WALKM[m[0]];if(!w||!m[5])continue;
 const wt=[w.need,w.fail,w.done,w.start,...(w.parts||[]).flatMap(p=>[...(p[3]||[]),p[4]||''])].filter(Boolean).join(' ');const B=words(wt);
 const keep=sents(m[5]).filter(s=>{const A=words(s);if(A.size<4)return true;let o=0;A.forEach(x=>B.has(x)&&o++);return o/A.size<0.6});
 const nt=keep.join('').trim();if(nt===m[5].trim())continue;
 dropped++;console.log(m[0],'|',m[5].length,'->',nt.length);
 if(process.argv.includes('--fix')){const a1=JSON.stringify(m[5]);const i=out.indexOf(a1);
  if(i<0||out.indexOf(a1,i+1)>=0){miss.push(m[0]);continue}
  out=out.slice(0,i)+JSON.stringify(nt)+out.slice(i+a1.length);changed++}}
console.log('tips overlapping their walkthrough:',dropped,'| rewritten:',changed,'| unmatched:',miss);
if(changed)fs.writeFileSync('data/missions.js',out);

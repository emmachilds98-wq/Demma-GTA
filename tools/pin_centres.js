// Town-centre check (14 Dec 2026; Emma 12 Dec: the teddy bear warehouse sat on Hamlet's centre, so town-centre pins are suspect).
// Lists layer spots (not region rows), place-list entries and GMAN pins within 8 m of a GLOC or TOWNS centre. Usage: node tools/pin_centres.js
const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
for(const f of ['finds','secrets','missions','shops','weapons','info','map']){try{vm.runInContext(fs.readFileSync('data/'+f+'.js','utf8').replace(/\bconst /g,'var '),c)}catch(e){console.error(f,e.message)}}
const C=[];for(const [n,v] of Object.entries(c.GLOC||{}))C.push([n,v[0],v[1]]);(c.TOWNS||[]).forEach(t=>C.push([t[0],t[1],t[2]]));
const near=(x,y)=>C.find(t=>Math.hypot(t[1]-x,t[2]-y)<=8);
const out=[];
for(const k in c.LAYERS){c.LAYERS[k].pts.forEach(p=>{if(p[5]==="region")return;const t=near(p[0],p[1]);if(t)out.push(['ly:'+k,p[3],t[0],p[5]||'']);});}
c.GPL.forEach(p=>{const t=near(p[2],p[3]);if(t&&p[0]!==t[0])out.push(['GPL',p[0],t[0],p[4]]);});
for(const [k,v] of Object.entries(c.GMAN||{})){const t=near(v[0],v[1]);if(t)out.push(['GMAN',k,t[0]]);}
console.log(out.length);out.forEach(o=>console.log(o.join(' | ')));

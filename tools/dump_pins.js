const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
for(const f of ['finds','secrets','missions','shops','weapons','info','map']){try{vm.runInContext(fs.readFileSync('data/'+f+'.js','utf8').replace(/\bconst /g,'var '),c)}catch(e){}}
const out={};for(const k in c.LAYERS)out[k]={name:c.LAYERS[k].name,pts:c.LAYERS[k].pts.map(p=>[p[0],p[1],p[3]])};
out.GPL=c.GPL.map(p=>[p[0],p[2],p[3],p[4]]);
fs.writeFileSync(''+(process.argv[2]||'ours.json')+'',JSON.stringify(out));console.log(Object.entries(out).filter(([k,v])=>/ATM|WAiNK/i.test(v.name||'')).map(([k,v])=>k+' '+v.name+' '+v.pts.length))

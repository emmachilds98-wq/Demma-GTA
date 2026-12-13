const fs=require("fs"),path=require("path"),http=require("http");const {chromium}=require("playwright");
const root=require("path").join(__dirname, "..");
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u==="/")u="/index.html";const f=path.join(root,u);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{"content-type":{".html":"text/html",".js":"text/javascript",".json":"application/json",".webp":"image/webp",".jpg":"image/jpeg"}[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(r);}).listen(0,async()=>{
 const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:"block"})).newPage();
 const done={};
 await p.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem("leonida-guide",JSON.stringify(s));}},{done,ch:3,v2:1});
 const base=`http://localhost:${srv.address().port}/`;
 await p.goto(base+"#now");await p.waitForTimeout(1500);
 await p.evaluate(()=>{const w=document.querySelector("#welcome");if(w&&!w.hidden){const x=w.querySelector("[data-wclose]");if(x)x.click();}});
 const pages=["now","missions","side","map","collect","collect/c","collect/g","collect/v","collect/s","collect/u","more","radio","wiki","secrets","photos","money","play","crime","chal","cheats","avoid","codes","trophies","tips","how","backup","look","bugs","gear","missables"];
 const ALLH={};
 for(const h of pages){
  await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(900);
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=3000){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}window.scrollTo(0,0)});
  const r=await p.evaluate(()=>{const vis=e=>!!e.offsetParent;const v=document.querySelector(".view.on")||document.body;
   const ids={};v.querySelectorAll(".it[data-mid]").forEach(e=>{if(!vis(e)&&!e.closest("details"))return;const k=e.dataset.mid;ids[k]=(ids[k]||0)+1});
   const dupIds=Object.entries(ids).filter(([k,n])=>n>1).map(([k,n])=>k+"×"+n);
   const hs={};v.querySelectorAll("h2,h3,.gh b,summary").forEach(e=>{if(!vis(e))return;const t=e.textContent.trim().replace(/\s+/g," ");if(t.length<4)return;hs[t]=(hs[t]||0)+1});
   const dupH=Object.entries(hs).filter(([k,n])=>n>1).map(([k,n])=>k+"×"+n);
   const ps={};v.querySelectorAll("p").forEach(e=>{if(!vis(e))return;if(e.closest(".it"))return;const t=e.textContent.trim().replace(/\s+/g," ");if(t.length<40)return;ps[t]=(ps[t]||0)+1});
   const dupP=Object.entries(ps).filter(([k,n])=>n>1).map(([k,n])=>k.slice(0,70)+"×"+n);
   return {view:v.id,dupIds,dupH,dupP};});
  if(r.dupIds.length||r.dupH.length||r.dupP.length) console.log(h,JSON.stringify(r));
  const hh=await p.evaluate(()=>{const v=document.querySelector(".view.on");const sb=document.body.dataset.sub,sub=(v.id==="v-more"&&sb&&document.getElementById("sub-"+sb))||v;return [...sub.querySelectorAll("h2,h3,.gh b,summary,.it[data-mid]")].filter(e=>e.offsetParent||e.closest("details")).map(e=>e.dataset&&e.dataset.mid?"#"+e.dataset.mid:e.textContent.trim().replace(/\s+/g," ").slice(0,60))});
  ALLH[h]=hh;console.log("n",h,hh.length);
 }
 const where={};for(const h in ALLH)for(const t of new Set(ALLH[h])){if(t.length<6)continue;(where[t]=where[t]||[]).push(h)}
 const skip=/^collect/;for(const t in where){const w=where[t].filter(h=>!skip.test(h)&&!/^(missions|side|now)$/.test(h));if(w.length>1)console.log("X",t,"→",w.join(","))}
 await b.close();srv.close();});

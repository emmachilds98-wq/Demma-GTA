// Paste into the built-in browser's javascript tool while on any youtube.com/watch page.
// make_plan.py fills in the plan, the IndexedDB name and the output file name. See docs/VIDEO-STILLS.md.
// While it runs it presses YouTube's own "Skip ad" button whenever YouTube shows it (Emma's wish, 3 Dec 2026).
// It never mutes, speeds up, hides or blocks ads: unskippable ones play out and the script waits.
const PLAN=__PLAN__, DBN='__DB__', OUTF='__OUT__';
clearInterval(window.__skipT); window.__skips=0;
window.__skipT=setInterval(()=>{ const b=document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern'); if(b&&b.offsetParent!==null&&getComputedStyle(b).display!=='none'){ b.click(); window.__skips++; } },1000);
const db=await new Promise((res,rej)=>{const r=indexedDB.open(DBN,1); r.onupgradeneeded=()=>r.result.createObjectStore('f'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error)});
window.__db=db; const put=(k,v)=>new Promise(r=>{const tx=db.transaction('f','readwrite'); tx.objectStore('f').put(v,k); tx.oncomplete=r;});
const have=await new Promise(r=>{const q=db.transaction('f').objectStore('f').getAllKeys(); q.onsuccess=()=>r(new Set(q.result))});
window.__job={log:[],state:'start',done:false,have:have.size};
(async()=>{const J=window.__job; const sl=ms=>new Promise(r=>setTimeout(r,ms)); const P=()=>document.getElementById('movie_player'); const V=()=>document.querySelector('video');
async function waitMain(id,minDur){ for(let i=0;i<600;i++){ const p=P(),v=V(); const vid=p&&p.getVideoData&&p.getVideoData().video_id; if(p&&v&&vid===id&&!p.classList.contains('ad-showing')&&v.duration>minDur) return true; J.state=id+' waiting '+i+' ad='+(p&&p.classList.contains('ad-showing')); if(v&&v.paused){v.muted=true; v.play().catch(()=>{})} await sl(1000);} return false; }
for(const [id,pts0] of Object.entries(PLAN)){ const pts=pts0.filter(t=>!have.has(id+'-'+String(t).padStart(4,'0'))); if(!pts.length) continue; const p0=P(); if(p0.getVideoData().video_id!==id){ p0.loadVideoById(id); await sl(2500);}
 const ok=await waitMain(id, Math.max(...pts)); if(!ok){J.log.push(id+' TIMEOUT'); continue;}
 const p=P(), v=V(); v.muted=true; try{p.setPlaybackQualityRange('hd1080','hd1080')}catch(e){}; p.playVideo(); await sl(3000); p.pauseVideo();
 for(const t of pts){ J.state=id+' @'+t; p.seekTo(t,true); await new Promise(r=>{const f=()=>{v.removeEventListener('seeked',f);r()}; v.addEventListener('seeked',f); setTimeout(r,6000)}); for(let k=0;k<40&&v.readyState<2;k++) await sl(250); await sl(700);
  if(p.classList.contains('ad-showing')){ await waitMain(id,0); p.pauseVideo(); p.seekTo(t,true); await sl(2500);}
  const W=Math.min(1280,v.videoWidth), H=Math.round(v.videoHeight*W/v.videoWidth); const c=document.createElement('canvas'); c.width=W; c.height=H; c.getContext('2d').drawImage(v,0,0,W,H); await put(id+'-'+String(t).padStart(4,'0'), c.toDataURL('image/jpeg',0.82)); J.log.push(id+'@'+t); }
}
J.state='saving'; const all=await new Promise(r=>{const out={}; const q=db.transaction('f').objectStore('f').openCursor(); q.onsuccess=()=>{const c=q.result; if(c){out[c.key]=c.value; c.continue()} else r(out)}});
const blob=new Blob([JSON.stringify(all)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=OUTF; a.click(); J.n=Object.keys(all).length; J.skips=window.__skips; J.done=true; J.state='saved'; clearInterval(window.__skipT);
})().catch(e=>{window.__job.state='ERR '+e.message; clearInterval(window.__skipT);});
'started have='+have.size

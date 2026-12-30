"""Works out lucia_face.npz: how far to nudge each part of the face so its features land where they were measured in six pictures. Run from the .fig3d folder."""
import sys,os,re,json
import numpy as np
sys.path.insert(0,'wt/figure3d/build'); sys.argv=['x','lucia']
from scipy.optimize import least_squares
from scipy.spatial import cKDTree
import mh, figures
F=figures.FIG['lucia']; F.pop('warp',None); pre=('head/','chin/','mouth/','nose/','forehead/','cheek/','eyes/','eyebrows/')
det=F['detail']; F['detail']={k:v for k,v in det.items() if not k.startswith(pre)}
src=open('wt/figure3d/build/build.py',encoding='utf8').read(); ns={'__file__':os.path.abspath('wt/figure3d/build/build.py'),'__name__':'x'}; exec(compile(src[:src.index("def empty_box")],'b','exec'),ns)
V0=ns['shape'](1,2); old=V0+sum(v*mh.target(k) for k,v in det.items() if k.startswith(pre)); TB=ns['TB']; bod=np.unique(TB)
# signed shape controls
PAIR=[('incr','decr'),('up','down'),('forward','backward'),('convex','concave'),('out','in')]
D=mh.D+'/targets/'; ctl=[]
for g in ('head','chin','mouth','nose','forehead','cheek','eyes'):
    fs=sorted(f[:-10] for f in os.listdir(D+g) if f.endswith('.target.gz') and not f.startswith('r-'))
    for f in fs:
        if re.search('age|cleft|angle-(in|out)|head-trans|dimples|laugh|eye-bag|push|back-scale|(mouth|nose)-trans-(in|out)|septum|chin-bones|philtrum|compression',f): continue
        for a,b in PAIR:
            if f.endswith('-'+a): ctl.append((g+'/'+f, g+'/'+f[:-len(a)]+b if f[:-len(a)]+b in fs else None)); break
            if f.endswith('-'+b) and f[:-len(b)]+a in fs: break
        else: ctl.append((g+'/'+f,None))
def tg(n):
    t=mh.target(n); return t+mh.target(n.replace('/l-','/r-')) if '/l-' in n else t
P=np.array([tg(a)[bod] for a,b in ctl]); N=np.array([tg(b)[bod] if b else 0*P[0] for a,b in ctl]); lo=np.array([-1. if b else 0 for a,b in ctl])
X0=V0[bod]; Xo=old[bod]
head=np.where(X0[:,1]>6.45)[0]
def near(x,y,z=None):
    q=Xo[head]; k=(np.hypot(q[:,0]-x,q[:,1]-y)<.05); j=head[k]; j=j[Xo[j,2]>Xo[j,2].max()-.12] ; return j[np.argmin(np.hypot(Xo[j,0]-x,Xo[j,1]-y)+(0 if x else 5*abs(Xo[j,0])))]
z=head[np.abs(Xo[head,0])<.012]; tip=z[Xo[z,2].argmax()]
ch=z[(Xo[z,2]>1.2)&(Xo[z,1]<6.8)]; chin=ch[Xo[ch,1].argmin()]
one={'tip':tip,'sub':near(0,7.26),'ult':near(0,7.085),'sto':near(0,7.03),'llb':near(0,6.90),'chin':chin}
two={'exo':(.445,7.665),'endo':(.166,7.65),'up':(.294,7.706),'low':(.294,7.61),'ala':(.173,7.318),'mc':(.265,7.015)}
LM=dict(one)
for k,(x,y) in two.items(): LM[k+'L']=near(x,y); LM[k+'R']=near(-x,y)
for k,v in LM.items(): print(k,Xo[v].round(3),end='; ')
O={
'tie':dict(exoR=(172,328),endoR=(268,350),upR=(217,317),lowR=(217,358),endoL=(378,352),exoL=(515,332),upL=(434,325),lowL=(436,373),alaR=(234,464),alaL=(372,460),tip=(292,432),sub=(297,487),mcR=(213,558),mcL=(378,576),ult=(272,538),sto=(276,562),llb=(275,608),chin=(300,722)),
'den':dict(exoR=(228,312),endoR=(345,345),upR=(285,305),lowR=(290,352),endoL=(432,338),exoL=(553,325),upL=(498,306),lowL=(497,353),alaR=(337,452),alaL=(452,450),tip=(405,428),sub=(405,490),mcR=(310,550),mcL=(470,550),ult=(405,523),sto=(402,553),llb=(402,595),chin=(390,692)),
'din':dict(exoR=(250,162),endoR=(365,195),upR=(320,155),lowR=(320,198),endoL=(432,200),alaR=(370,288),alaL=(462,300),tip=(440,268),sub=(425,312),mcR=(345,372),ult=(422,340),sto=(412,372),llb=(425,412),chin=(415,516)),
'rod':dict(endoL=(383,387),exoL=(523,352),upL=(440,345),lowL=(440,400),endoR=(312,397),exoR=(195,366),alaR=(295,480),alaL=(407,485),tip=(350,452),sub=(355,514),mcR=(283,575),mcL=(427,580),ult=(342,554),sto=(345,578),llb=(345,613),chin=(375,692)),
'res':dict(exoR=(150,368),endoR=(240,387),upR=(195,350),lowR=(195,396),endoL=(335,387),exoL=(490,368),upL=(395,352),lowL=(395,412),alaR=(197,500),alaL=(337,502),tip=(235,472),sub=(250,527),mcR=(180,600),mcL=(335,617),ult=(240,562),sto=(237,602),llb=(240,643),chin=(290,756)),
'pool':dict(alaR=(212,540),alaL=(320,540),tip=(265,498),sub=(268,556),mcR=(175,598),mcL=(367,605),sto=(268,628),llb=(270,670))}
S={'tie':[(147,400,-1),(151,480,-1),(163,560,-1),(185,640,-1),(222,690,-1),(590,600,1),(540,648,1),(460,692,1)],'den':[(556,400,1),(532,480,1),(502,560,1),(472,640,1),(118,500,-1),(150,580,-1),(230,650,-1)],
'din':[(500,300,1),(482,400,1),(457,460,1),(185,435,-1),(240,472,-1)],'rod':[(567,420,1),(549,500,1),(532,600,1),(482,650,1)],'res':[(118,440,-1),(125,500,-1),(140,600,-1),(165,680,-1),(562,640,1),(490,702,1)],'pool':[(100,560,-1),(108,640,-1),(490,600,1),(480,650,1)]}
W8=dict(tip=.5,up=.7,low=.7,chin=.7,ult=.8)
def rot(a,b,c):
    ca,sa,cb,sb,cc,sc=np.cos(a),np.sin(a),np.cos(b),np.sin(b),np.cos(c),np.sin(c)
    return np.array([[cc,-sc,0],[sc,cc,0],[0,0,1]])@np.array([[1,0,0],[0,cb,-sb],[0,sb,cb]])@np.array([[ca,0,sa],[0,1,0],[-sa,0,ca]])
for k,l in O.items():
    for e in 'RL':
        if 'up'+e in l: l['up'+e]=(l['up'+e][0],l['up'+e][1]+7); l['low'+e]=(l['low'+e][0],l['low'+e][1]-9)
        if 'exo'+e in l: g=np.sign(l['endo'+e][0]-l['exo'+e][0]); l['exo'+e]=(l['exo'+e][0]+g*15,l['exo'+e][1]+12)
REG=np.array([.9 if re.search('depth|forward|progn|promin|angles',a) else .8 if a.startswith('eyes') else .7 if re.search('head-|corner|temple|nubian',a) else .4 for a,b in ctl])
ks=list(O); C0=np.array([0,7.3,.9]); hs=head[(Xo[head,2]>.25)&(Xo[head,1]>6.6)&(np.abs(Xo[head,0])<.74)]
def proj(X,c): Q=(X-C0)@rot(*c[:3]).T; return np.c_[c[4]*100+c[3]*100*Q[:,0], c[5]*100-c[3]*100*Q[:,1]]
yaw={'tie':-.35,'den':.4,'din':.7,'rod':-.1,'res':-.45,'pool':0}
nk=len(ctl); idx=[(k,[(LM[n],p,W8.get(n.rstrip('LR'),1)) for n,p in O[k].items()]) for k in ks]; al=np.unique(np.r_[hs,[v for v in LM.values()]]); inv={v:i for i,v in enumerate(al)}; Pa,Na,Xa=P[:,al],N[:,al],X0[al]; hi_=np.array([inv[h] for h in hs])
def build(w): return Xa+np.tensordot(np.maximum(w,0),Pa,1)+np.tensordot(np.maximum(-w,0),Na,1)
def res(p,out=None,reg=.55):
    w=p[:nk]; X=build(w); r=[w*REG]
    for i,(k,l) in enumerate(idx):
        c=p[nk+6*i:nk+6*i+6]; Y=proj(X,c); s=1/(c[3]*100*.012); e=np.array([(Y[inv[j]]-q)*s*u for j,q,u in l]); r.append(e.ravel())
        H=Y[hi_]; f=[]
        for x,y,g in S[k]:
            d=g*H[:,0]-((H[:,1]-y)/14)**2*6; f.append((g*(d.max())*1-x)*s*.6)
        r.append(np.array(f))
        if out is not None: out[k]=(np.sqrt((e**2).sum(1).mean())*.012, np.abs(f).mean()/.6*.012)
    return np.concatenate(r)
p0=np.r_[np.zeros(nk),*[[yaw[k],0,0,2.4,3,4.2] for k in ks]]; L=np.r_[lo*1.0-1e-9,np.tile([-1.2,-.8,-.5,1,0,0],len(ks))]; U=np.r_[np.ones(nk),np.tile([1.2,.8,.5,6,7,9],len(ks))]
fixed=lambda q:res(np.r_[wfix,q]); 
def cams(w):
    global wfix; wfix=w; s=least_squares(fixed,p0[nk:],bounds=(L[nk:],U[nk:]),loss='soft_l1'); o={}; res(np.r_[w,s.x],o); return s.x,o
S0=0.05; LL=.22
M=np.array([-1,1,1.])
cp=[LM[k] for k in one]+[LM[k+'L'] for k in two]
def sil(y,zmin=.2): # widest point of the face at a height, in front of the ear
    j=head[(np.abs(Xo[head,1]-y)<.05)&(Xo[head,2]>zmin)&(Xo[head,0]>0)&(Xo[head,0]<.74)]; return j[Xo[j,0].argmax()]
cp+=[sil(7.55,.7),sil(7.3,.7),sil(7.05,.6),sil(6.9,.6)]+[near(.32,6.74),near(.5,7.4),near(.35,7.2),near(.3,6.95),near(0,7.6),near(0,7.8),near(.35,8.05),near(0,8.05)]
cp=list(dict.fromkeys(int(c) for c in cp)); Q=Xo[cp]; mid=np.abs(Q[:,0])<.02; Q[mid,0]=0; nq=len(Q)
A_=np.r_[Q,Q[~mid]*M]; own=np.r_[np.arange(nq),np.arange(nq)[~mid]]; sg=np.r_[np.ones(nq),-np.ones((~mid).sum())]
ker=lambda a,b:.6*np.exp(-((a[:,None]-b[None])**2).sum(2)/2/LL**2)+.4*np.exp(-((a[:,None]-b[None])**2).sum(2)/2/(LL*2.2)**2)
K=ker(A_,A_)+1e-3*np.eye(len(A_)); Ki=np.linalg.inv(K); Lc=np.linalg.cholesky(Ki)
B=ker(Xo[al],A_)@Ki
def full(u): u=u.reshape(nq,3).copy(); u[mid,0]=0; f=u[own]; f[:,0]*=sg; return f
SZ=np.array([1,1,.6]); W8.update(exo=.6,up=.0,low=.0,ult=.7)
idx=[(k,[(LM[n],p,W8.get(n.rstrip('LR'),1)) for n,p in O[k].items()]) for k in ks]
def res2(p,out=None):
    f=full(p[:3*nq]); X=Xo[al]+B@f; r=[(Lc.T@(f/S0/SZ)).ravel()*.7071]
    for i,(k,l) in enumerate(idx):
        c=p[3*nq+6*i:3*nq+6*i+6]; Y=proj(X,c); s=1/(c[3]*100*.018); e=np.array([(Y[inv[j]]-q)*s*u for j,q,u in l]); r.append(e.ravel()); H=Y[hi_]; g_=[]
        for x,y,g in S[k]: d=g*H[:,0]-((H[:,1]-y)/14)**2*6; g_.append((d.max()-g*x)*s*.6)
        r.append(np.array(g_))
        if out is not None: out[k]=(l,e,np.array(g_)/.6*.018,c)
    return np.concatenate(r)
cL,cU=L[nk:],U[nk:]; z0=np.zeros(3*nq)
cs=least_squares(lambda q:res2(np.r_[z0,q]),p0[nk:],bounds=(cL,cU),loss='soft_l1').x
def rep(p):
    o={}; res2(p,o); ag={}; 
    for k,(l,e,g,c) in o.items():
        for n,(j,q,u),v in zip(O[k],l,e):
            if u: ag.setdefault(n.rstrip('LR') if n[-1] in 'LR' else n,[]).append([v[0]/u*.018*(1 if not n.endswith('R') else -1),-v[1]/u*.018])
    print({n:tuple(np.mean(v,0).round(3)) for n,v in ag.items()}, 'silhouette',{k:o[k][2].round(2).tolist() for k in o}); return np.sqrt(np.mean([np.sum(np.square(v)) for n in ag for v in ag[n]]))
print('\nours minus game (outward, up):'); a=rep(np.r_[z0,cs])
s=least_squares(res2,np.r_[z0,cs],bounds=(np.r_[z0-.3,cL],np.r_[z0+.3,cU]),loss='soft_l1',max_nfev=40); b=rep(s.x); print('error',a,'->',b); f=full(s.x[:3*nq])
Va=old; d=np.zeros_like(Va); h_=(Va[:,1]>6.3); d[h_]=ker(Va[h_],A_)@Ki@f; d*=np.clip((Va[:,1]-6.3)/.3,0,1)[:,None]
for n in ('l','r'):      # eyeballs move as a whole, set a touch deeper than the lids
    i=[k for r_ in mh.VG[f'helper-{n}-eye'] for k in range(r_[0],r_[1]+1)]; d[i]=d[i].mean(0)-[0,0,.022]
kk=np.abs(d).max(1)>5e-4; np.savez_compressed('wt/figure3d/build/lucia_face.npz',i=np.where(kk)[0].astype('i4'),d=d[kk].astype('f4'))

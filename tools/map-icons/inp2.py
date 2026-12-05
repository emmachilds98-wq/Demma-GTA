import numpy as np, json, cv2, sys
from PIL import Image
src=sys.argv[1]; rmf=sys.argv[2]; dst=sys.argv[3]; sheet=sys.argv[4]
can=np.load(src); rm=json.load(open(rmf))
g=cv2.cvtColor(can,cv2.COLOR_RGB2GRAY)
mask=np.zeros(g.shape,np.uint8)
for p in rm:
    x,y=p['x'],p['y']; R=15
    sub=g[y-R:y+R,x-R:x+R]; d=(sub<135).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(d,8)
    # components touching the central 12x12 window
    c=lab[R-6:R+6,R-6:R+6]; ids=set(np.unique(c))-{0}
    xs=[];ys=[]
    for i in ids:
        bx,by,bw,bh,a=st[i]
        if bw>26 or bh>26: continue   # road/building line, ignore
        xs+=[bx,bx+bw]; ys+=[by,by+bh]
    if not xs: bx0,by0,bx1,by1=R-8,R-8,R+8,R+8
    else: bx0,by0,bx1,by1=min(xs),min(ys),max(xs),max(ys)
    bx0=min(bx0,R-8);by0=min(by0,R-8);bx1=max(bx1,R+8);by1=max(by1,R+8)
    b=[x-R+bx0-1,y-R+by0-1,x-R+bx1+1,y-R+by1+1]; p['box']=[int(v) for v in b]
    mask[b[1]:b[3],b[0]:b[2]]=255
out=can.copy()
for p in rm:
    b=p['box']; X0,Y0=b[0]-30,b[1]-30; X1,Y1=b[2]+30,b[3]+30
    r=cv2.inpaint(np.ascontiguousarray(can[Y0:Y1,X0:X1][:,:,::-1]),mask[Y0:Y1,X0:X1],4,cv2.INPAINT_TELEA)[:,:,::-1]
    patch=r[30:-30,30:-30].astype(np.float32)
    ring=can[b[1]-5:b[3]+5,b[0]-5:b[2]+5].astype(np.float32).copy()
    rm_=np.ones(ring.shape[:2],bool); rm_[5:-5,5:-5]=False
    rm_&=mask[b[1]-5:b[3]+5,b[0]-5:b[2]+5]==0
    Z=ring[rm_]
    if len(Z)<8: out[b[1]:b[3],b[0]:b[2]]=patch.astype(np.uint8); continue
    K=min(4,len(np.unique(Z.astype(int)//16,axis=0)))
    _,lab,cen=cv2.kmeans(Z,K,None,(cv2.TERM_CRITERIA_EPS+cv2.TERM_CRITERIA_MAX_ITER,20,1),3,cv2.KMEANS_PP_CENTERS)
    cnt=np.bincount(lab.ravel(),minlength=K); keep=(cnt>=4)&(cen.mean(1)>150)
    cen=cen[keep] if keep.any() else cen[cnt>=4]
    d=((patch[:,:,None,:]-cen[None,None])**2).sum(-1); q=cen[d.argmin(-1)]
    q=cv2.medianBlur(q.astype(np.uint8),3)
    out[b[1]:b[3],b[0]:b[2]]=q
np.save(dst,out); json.dump(rm,open(rmf,'w'))
N=len(rm); cols=6
sh=Image.new('RGB',(cols*130,((N+cols-1)//cols)*66),'white')
for i,p in enumerate(rm):
    x,y=p['x'],p['y']
    a=Image.fromarray(np.ascontiguousarray(can[y-32:y+32,x-32:x+32])); c=Image.fromarray(np.ascontiguousarray(out[y-32:y+32,x-32:x+32]))
    sh.paste(a,((i%cols)*130,(i//cols)*66)); sh.paste(c,((i%cols)*130+64,(i//cols)*66))
for k in range(0,sh.height,66*12): sh.crop((0,k,sh.width,min(k+66*12,sh.height))).save(f'{sheet}{k//(66*12)}.png')

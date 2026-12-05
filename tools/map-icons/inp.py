import numpy as np, json, cv2
from PIL import Image
can=np.load('/tmp/w/z5.npy'); rm=json.load(open('/tmp/w/rm.json'))
# refine each icon's box: locate dark border ring precisely within +-3 px using frame template 15/16
g=cv2.cvtColor(can,cv2.COLOR_RGB2GRAY)
mask=np.zeros(g.shape,np.uint8); boxes=[]
for p in rm:
    x,y=p['x'],p['y']; x0,y0,x1,y1=x-10,y-10,x+10,y+10
    sub=g[y0:y1,x0:x1]
    # icon pixels: dark border/glyph or icon fill; take bbox of dark pixels (<90) inside 20x20
    ys,xs=np.where(sub<100)
    bx0,by0,bx1,by1=xs.min(),ys.min(),xs.max(),ys.max()
    bx0=max(bx0,1);by0=max(by0,1);bx1=min(bx1,18);by1=min(by1,18)
    b=(x0+bx0-1,y0+by0-1,x0+bx1+2,y0+by1+2); boxes.append(b); p['box']=[int(v) for v in b]
    mask[b[1]:b[3],b[0]:b[2]]=255
out=can.copy()
for p in rm:
    b=p['box']; X0,Y0=b[0]-30,b[1]-30; X1,Y1=b[2]+30,b[3]+30
    r=cv2.inpaint(np.ascontiguousarray(can[Y0:Y1,X0:X1][:,:,::-1]),mask[Y0:Y1,X0:X1],4,cv2.INPAINT_TELEA)[:,:,::-1]
    patch=r[30:-30,30:-30].astype(np.float32)
    ring=can[b[1]-5:b[3]+5,b[0]-5:b[2]+5].astype(np.float32).copy()
    rm_=np.ones(ring.shape[:2],bool); rm_[5:-5,5:-5]=False
    # exclude pixels from other icons
    rm_&=mask[b[1]-5:b[3]+5,b[0]-5:b[2]+5]==0
    Z=ring[rm_]
    K=min(4,len(np.unique(Z.astype(int)//16,axis=0)))
    _,lab,cen=cv2.kmeans(Z,K,None,(cv2.TERM_CRITERIA_EPS+cv2.TERM_CRITERIA_MAX_ITER,20,1),3,cv2.KMEANS_PP_CENTERS)
    cnt=np.bincount(lab.ravel(),minlength=K); cen=cen[cnt>=4]
    d=((patch[:,:,None,:]-cen[None,None])**2).sum(-1); q=cen[d.argmin(-1)]
    q=cv2.medianBlur(q.astype(np.uint8),3)
    out[b[1]:b[3],b[0]:b[2]]=q
np.save('/tmp/w/z5c.npy',out); json.dump(rm,open('/tmp/w/rm.json','w'))
# before/after sheet
sh=Image.new('RGB',(10*128,((len(rm)+4)//5)*64),'white')
for i,p in enumerate(rm):
    x,y=p['x'],p['y']
    a=Image.fromarray(np.ascontiguousarray(can[y-32:y+32,x-32:x+32])); c=Image.fromarray(np.ascontiguousarray(out[y-32:y+32,x-32:x+32]))
    sh.paste(a,((i%5)*256,(i//5)*64)); sh.paste(c,((i%5)*256+64,(i//5)*64))
sh.save('/tmp/w/ba.png')

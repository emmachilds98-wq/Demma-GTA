import numpy as np, json, cv2, os
f=json.load(open('/tmp/w/field.json')); cx=np.array(f['cx']); cy=np.array(f['cy']); pts=np.array(f['pts'])
P=np.load('/tmp/w/p4.npy'); H,W=P.shape[:2]
g=32; gy,gx=np.mgrid[0:H+g:g,0:W+g:g].astype(np.float64)
dx=cx[0]*gx+cx[1]*gy+cx[2]; dy=cy[0]*gx+cy[1]*gy+cy[2]
sg=400; num_x=np.zeros_like(gx); num_y=np.zeros_like(gx); den=np.zeros_like(gx)
for x,y,rx,ry,w in pts:
    if w<=0: continue
    k=w*np.exp(-((gx-x)**2+(gy-y)**2)/(2*sg*sg)); num_x+=k*rx; num_y+=k*ry; den+=k
dx+=num_x/(den+0.5); dy+=num_y/(den+0.5)   # residual fades to 0 far from data
print('shift range px',dx.min(),dx.max(),dy.min(),dy.max())
DX=cv2.resize(dx.astype(np.float32),None,fx=g,fy=g,interpolation=cv2.INTER_LINEAR)[:H,:W]
DY=cv2.resize(dy.astype(np.float32),None,fx=g,fy=g,interpolation=cv2.INTER_LINEAR)[:H,:W]
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# poster feature at q appears in det at q+d  => out(p)=P(p-d(p))
A=cv2.remap(P,xx-DX,yy-DY,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
np.save('/tmp/w/p4a.npy',A); np.save('/tmp/w/dxy.npy',np.stack([dx,dy]))
# check
pl=lambda I:cv2.morphologyEx((np.abs(I.astype(int)-[50,239,211]).max(-1)>40).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
M=np.load('/tmp/w/m4.npy'); ml=cv2.morphologyEx((np.abs(M.astype(int)-[44,104,166]).max(-1)>30).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
dt=cv2.distanceTransform(255-cv2.Canny(ml*255,50,150),cv2.DIST_L2,3)
for I,n in ((P,'before'),(A,'after')):
    e=cv2.Canny(pl(I)*255,50,150); d=dt[e>0]; print(n,'median edge dist',np.median(d),'p<3',np.mean(d<3))

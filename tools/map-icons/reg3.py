import numpy as np, cv2, json
P=np.load('/tmp/w/p4.npy'); M=np.load('/tmp/w/m4.npy')
pl=(np.abs(P.astype(int)-[50,239,211]).max(-1)>40).astype(np.uint8)
ml=(np.abs(M.astype(int)-[44,104,166]).max(-1)>30).astype(np.uint8)
k=np.ones((5,5),np.uint8)
pl=cv2.morphologyEx(pl,cv2.MORPH_OPEN,k); ml=cv2.morphologyEx(ml,cv2.MORPH_OPEN,k)
pe=cv2.Canny(pl*255,50,150); me=cv2.Canny(ml*255,50,150)
dt=cv2.distanceTransform(255-me,cv2.DIST_L2,3)
S=384; st=192; R=30; out=[]
H,W=pl.shape
for y in range(R,H-S-R,st):
  for x in range(R,W-S-R,st):
    ys,xs=np.where(pe[y:y+S,x:x+S]>0)
    if len(xs)<250: continue
    ys=ys+y; xs=xs+x
    best=(1e9,0,0)
    for dy in range(-R,R+1):
      for dx in range(-R,R+1):
        v=np.mean(np.minimum(dt[ys+dy,xs+dx],10))
        if v<best[0]: best=(v,dx,dy)
    v,dx,dy=best
    if v<4 and abs(dx)<R and abs(dy)<R:
        out.append((x+S/2,y+S/2,dx,dy,float(v),len(xs)))
print(len(out)); json.dump(out,open('/tmp/w/shifts.json','w'))
a=np.array(out); print('median',np.median(a[:,2]),np.median(a[:,3]))

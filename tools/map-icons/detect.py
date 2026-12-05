import numpy as np, cv2, json
can=np.load('/tmp/w/z5.npy'); g=cv2.cvtColor(can,cv2.COLOR_RGB2GRAY)
res=[]
for s in (14,15,16):
    t=np.full((s,s),230,np.uint8); m=np.zeros((s,s),np.uint8)
    t[0,:]=t[-1,:]=t[:,0]=t[:,-1]=40
    m[0,:]=m[-1,:]=m[:,0]=m[:,-1]=1; m[1,1:-1]=m[-2,1:-1]=m[1:-1,1]=m[1:-1,-2]=1
    for (a,b) in [(0,0),(0,s-1),(s-1,0),(s-1,s-1)]:
        m[max(a-1,0):a+2,max(b-1,0):b+2]=0
    r=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED,mask=m)
    r=np.nan_to_num(r,nan=0,posinf=0,neginf=0)
    ys,xs=np.where(r>0.6)
    for y,x in zip(ys,xs): res.append((float(r[y,x]),int(x),int(y),s))
res.sort(reverse=True)
keep=[]
for sc,x,y,s in res:
    cx,cy=x+s/2,y+s/2
    if any(abs(cx-k[1])<12 and abs(cy-k[2])<12 for k in keep): continue
    keep.append((sc,cx,cy,s))
print(len(keep))
json.dump(keep,open('/tmp/w/icons.json','w'))

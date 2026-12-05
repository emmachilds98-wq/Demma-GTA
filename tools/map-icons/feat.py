import numpy as np, json, cv2
can=np.load('/tmp/w/z5.npy',mmap_mode='r'); k=json.load(open('/tmp/w/icons.json'))
g=None
res=[]
for sc,cx,cy,s in k:
    x0=int(round(cx-s/2)); y0=int(round(cy-s/2))
    best=None
    for ox in (-1,0,1):
      for oy in (-1,0,1):
        a=np.asarray(can[y0+oy-3:y0+oy+s+3,x0+ox-3:x0+ox+s+3]).astype(np.float32)
        gr=a.mean(-1)
        ring=np.ones((s,s),bool); ring[2:-2,2:-2]=False
        # exclude corners
        for (p,q) in [(0,0),(0,s-1),(s-1,0),(s-1,s-1)]: ring[max(p-1,0):p+2,max(q-1,0):q+2]=False
        inner=gr[3+3:3+s-3,3+3:3+s-3]
        rg=gr[3:3+s,3:3+s][ring]
        # min over 2px ring thickness rows -> take darkest of the two outer rows per position
        r0=gr[3:3+s,3:3+s]
        edges=np.concatenate([np.minimum(r0[0,3:-3],r0[1,3:-3]),np.minimum(r0[-1,3:-3],r0[-2,3:-3]),np.minimum(r0[3:-3,0],r0[3:-3,1]),np.minimum(r0[3:-3,-1],r0[3:-3,-2])])
        dark=(edges<120).mean()
        out=np.concatenate([gr[0,:],gr[-1,:],gr[:,0],gr[:,-1]]); outdark=(out<120).mean()
        f=(dark-outdark, dark, outdark, float(inner.mean()), a[3+4:3+s-4,3+4:3+s-4].reshape(-1,3).mean(0).tolist())
        if best is None or f[0]>best[0]: best=f
    res.append([sc,cx,cy,s,*best[:4],best[4]])
json.dump(res,open('/tmp/w/feat.json','w'))
r=np.array([[x[4],x[5],x[6],x[7]] for x in res])
for t in (0.5,0.6,0.7,0.8,0.9): print(t,((r[:,1]>=t)&(r[:,2]<0.3)&(r[:,3]>140)).sum())

import numpy as np, json, cv2
from PIL import Image, ImageDraw
can=np.load('/tmp/w/z5.npy'); g=cv2.cvtColor(can,cv2.COLOR_RGB2GRAY)
c=json.load(open('/tmp/w/clus.json')); k=c['k'];lab=c['lab'];order=c['order']
names={0:'gas',1:'store',6:'food',7:'atm'}
out=[]
for ci,name in names.items():
    j=order[ci]; mem=[i for i,l in enumerate(lab) if l==j]
    acc=np.zeros((17,17));n=0
    for i in mem:
        sc,cx,cy,s=k[i]; x0,y0=int(round(cx))-8,int(round(cy))-8
        # refine alignment to first
        acc+=g[y0:y0+17,x0:x0+17]; n+=1
    t=(acc/n).astype(np.uint8)
    r=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED)
    ys,xs=np.where(r>0.55); cand=sorted([(float(r[y,x]),int(x)+8,int(y)+8) for y,x in zip(ys,xs)],reverse=True)
    keep=[]
    for sc,x,y in cand:
        if any(abs(x-a[1])<10 and abs(y-a[2])<10 for a in keep): continue
        keep.append((sc,x,y))
    print(name,len(mem),len(keep),[round(a[0],2) for a in keep][-15:])
    for a in keep: out.append([name,*a])
    Image.fromarray(t).resize((68,68),0).save(f'/tmp/w/t_{name}.png')
json.dump(out,open('/tmp/w/tm.json','w'))

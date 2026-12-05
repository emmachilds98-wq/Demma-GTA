import numpy as np, cv2, json
can=np.load('/tmp/w/z5.npy')
a=can.astype(np.int16)
m=((np.abs(a[:,:,0]-251)<=10)&(np.abs(a[:,:,1]-219)<=10)&(np.abs(a[:,:,2]-214)<=10)).astype(np.uint8)
n,lab,stats,cent=cv2.connectedComponentsWithStats(m,8)
out=[]
import collections; sz=collections.Counter()
for i in range(1,n):
    x,y,w,h,ar=stats[i]
    if 6<=w<=14 and 6<=h<=14 and ar>=0.5*w*h:
        out.append([1.0,float(x+w/2),float(y+h/2),15]); sz[(w,h)]+=1
print(len(out),sz.most_common(8))
json.dump(out,open('/tmp/w/pinkb.json','w'))

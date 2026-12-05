import numpy as np, json, cv2, os
from PIL import Image
R='/home/claude/Demma-GTA/mt/'
c=np.load('/tmp/w/z5c.npy',mmap_mode='r'); rm=json.load(open('/tmp/w/rm.json'))
# z5
tiles=set()
for p in rm:
    b=p['box']
    for tx in {b[0]//1024,(b[2]-1)//1024}:
        for ty in {b[1]//1024,(b[3]-1)//1024}: tiles.add((tx,ty))
for tx,ty in []:
    Image.fromarray(np.ascontiguousarray(c[ty*1024:(ty+1)*1024,tx*1024:(tx+1)*1024])).save(f'{R}5/{tx}_{ty}.jpg',quality=90)
print('z5',len(tiles))
for z in (4,3):
    s=2**(5-z); n=0; T={}
    for p in rm:
        b=p['box']; X0=(b[0]-4)//s; Y0=(b[1]-4)//s; X1=-(-(b[2]+4)//s); Y1=-(-(b[3]+4)//s)
        src=np.ascontiguousarray(c[Y0*s:Y1*s,X0*s:X1*s]); sm=cv2.resize(src,(X1-X0,Y1-Y0),interpolation=cv2.INTER_AREA)
        for yy in range(Y0,Y1):
            for xx in range(X0,X1):
                pass
        # paste per tile
        for ty in range(Y0//1024,(Y1-1)//1024+1):
            for tx in range(X0//1024,(X1-1)//1024+1):
                f=f'{R}{z}/{tx}_{ty}.jpg'
                if f not in T: T[f]=np.asarray(Image.open(f).convert('RGB')).copy()
                im=T[f]
                ax0,ay0=max(X0,tx*1024),max(Y0,ty*1024); ax1,ay1=min(X1,(tx+1)*1024),min(Y1,(ty+1)*1024)
                im[ay0-ty*1024:ay1-ty*1024,ax0-tx*1024:ax1-tx*1024]=sm[ay0-Y0:ay1-Y0,ax0-X0:ax1-X0]
    for f,im in T.items(): Image.fromarray(im).save(f,quality=90)
    print('z',z,len(T))

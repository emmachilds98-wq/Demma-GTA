import numpy as np, json, cv2, os
from PIL import Image
R='/home/claude/Demma-GTA/mt/'
c=np.load('/tmp/w/z5c.npy',mmap_mode='r'); rm=json.load(open('/tmp/w/rm.json'))
tiles=set()
for p in rm:
    b=p['box']
    for tx in {b[0]//1024,(b[2]-1)//1024}:
        for ty in {b[1]//1024,(b[3]-1)//1024}: tiles.add((tx,ty))
for tx,ty in tiles:
    Image.fromarray(np.ascontiguousarray(c[ty*1024:(ty+1)*1024,tx*1024:(tx+1)*1024])).save(f'{R}5/{tx}_{ty}.jpg',quality=90)
json.dump(sorted(tiles),open('/tmp/w/tiles5.json','w')); print('z5',len(tiles))

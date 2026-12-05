import numpy as np, json, sys
from PIL import Image, ImageDraw
can=np.load('/tmp/w/z5.npy',mmap_mode='r'); pts=json.load(open(sys.argv[1])); out=sys.argv[2]; r=int(sys.argv[3]) if len(sys.argv)>3 else 24
N=100
for s in range(0,len(pts),N):
    grp=pts[s:s+N]; sh=Image.new('RGB',(10*100,((len(grp)+9)//10)*112),'white'); d=ImageDraw.Draw(sh)
    for i,p in enumerate(grp):
        x,y=int(p[1]),int(p[2]); c=Image.fromarray(np.ascontiguousarray(can[y-r:y+r,x-r:x+r])).resize((96,96),0)
        sh.paste(c,((i%10)*100,(i//10)*112)); d.text(((i%10)*100,(i//10)*112+97),str(s+i),fill='black')
    sh.save(f'{out}{s//N}.png')

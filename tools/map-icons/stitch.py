import numpy as np, os
from PIL import Image
R='/home/claude/Demma-GTA/mt/5/'
W,H=14*1024,18*1024
can=np.full((H,W,3),(44,104,166),np.uint8); have=np.zeros((18,14),bool)
for f in os.listdir(R):
    x,y=map(int,f[:-4].split('_')); can[y*1024:(y+1)*1024,x*1024:(x+1)*1024]=np.asarray(Image.open(R+f).convert('RGB')); have[y,x]=1
np.save('/tmp/w/z5.npy',can); np.save('/tmp/w/have.npy',have)

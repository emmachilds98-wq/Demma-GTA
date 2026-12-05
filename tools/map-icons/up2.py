import torch, torch.nn as nn, torch.nn.functional as F, numpy as np, cv2, sys, os, time
torch.set_num_threads(2)
class SRV(nn.Module):
    def __init__(s,nf=64,nc=32,up=4):
        super().__init__(); s.up=up; b=[nn.Conv2d(3,nf,3,1,1),nn.PReLU(nf)]
        for _ in range(nc): b+=[nn.Conv2d(nf,nf,3,1,1),nn.PReLU(nf)]
        b+=[nn.Conv2d(nf,3*up*up,3,1,1)]; s.body=nn.ModuleList(b); s.ps=nn.PixelShuffle(up)
    def forward(s,x):
        o=x
        for m in s.body: o=m(o)
        return s.ps(o)+F.interpolate(x,scale_factor=s.up,mode='nearest')
m=SRV(); sd=torch.load('/tmp/w/rg.pth',map_location='cpu',weights_only=True); m.load_state_dict(sd.get('params',sd)); m.eval()
can=np.load('/tmp/w/z5c.npy',mmap_mode='r'); have=np.load('/tmp/w/have.npy')
SEA=np.array([44,104,166]); B=16; OUT='/home/claude/Demma-GTA/mt/6/'; os.makedirs(OUT,exist_ok=True)
H,W=can.shape[:2]
import json; todo=[tuple(t) for t in json.load(open('/tmp/w/tiles5.json'))]
part=int(sys.argv[1]); n=int(sys.argv[2]); todo=todo[part::n]
for tx,ty in todo:
    t0=time.time()
    x0,y0=tx*1024-B,ty*1024-B
    src=np.zeros((1024+2*B,1024+2*B,3),np.uint8); src[:]=SEA
    sx0,sy0=max(x0,0),max(y0,0); sx1,sy1=min(x0+1024+2*B,W),min(y0+1024+2*B,H)
    src[sy0-y0:sy1-y0,sx0-x0:sx1-x0]=can[sy0:sy1,sx0:sx1]
    core=src[B:-B,B:-B]; sea=(np.abs(core.astype(int)-SEA).max(-1)<=8)
    if sea.mean()>0.995:
        big=np.zeros((2048,2048,3),np.uint8); big[:]=SEA
    else:
        with torch.no_grad():
            x=torch.from_numpy(src.astype(np.float32)/255).permute(2,0,1)[None]
            y=m(x).clamp(0,1)[0].permute(1,2,0).numpy()
        y=(y*255+0.5).astype(np.uint8)[4*B:-4*B,4*B:-4*B]
        big=cv2.resize(y,(2048,2048),interpolation=cv2.INTER_AREA)
        sm=cv2.erode(sea.astype(np.uint8),np.ones((3,3),np.uint8)); sm=cv2.resize(sm,(2048,2048),interpolation=cv2.INTER_NEAREST).astype(bool)
        big[sm]=SEA
    for dy in (0,1):
        for dx in (0,1):
            cv2.imwrite(f'{OUT}{2*tx+dx}_{2*ty+dy}.jpg',cv2.cvtColor(big[dy*1024:(dy+1)*1024,dx*1024:(dx+1)*1024],cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,82])
    print(tx,ty,round(time.time()-t0,1),flush=True)

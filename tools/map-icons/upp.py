# Poster upscale: pt/4 -> 4x Real-ESRGAN -> pt/6 (4096 px per pt/4 tile = 4x4 tiles) and pt/5 (downsample 2x)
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
R='/home/claude/Demma-GTA/pt/'
tiles=sorted(f[:-4] for f in os.listdir(R+'4'))
have={tuple(map(int,t.split('_'))) for t in tiles}
def load(x,y):
    if (x,y) in have: return cv2.cvtColor(cv2.imread(f'{R}4/{x}_{y}.jpg'),cv2.COLOR_BGR2RGB)
    return None
B=16
todo=sorted(have)[int(sys.argv[1])::int(sys.argv[2])]
os.makedirs(R+'5',exist_ok=True); os.makedirs(R+'6',exist_ok=True)
for tx,ty in todo:
    t0=time.time()
    src=np.zeros((1024+2*B,1024+2*B,3),np.uint8)
    me=load(tx,ty); src[:]=me.mean((0,1)).astype(np.uint8)
    for dx in (-1,0,1):
        for dy in (-1,0,1):
            n=load(tx+dx,ty+dy)
            if n is None: continue
            # region of src covered by neighbour
            X0=B+dx*1024; Y0=B+dy*1024
            a0,a1=max(X0,0),min(X0+1024,1024+2*B); b0,b1=max(Y0,0),min(Y0+1024,1024+2*B)
            src[b0:b1,a0:a1]=n[b0-Y0:b1-Y0,a0-X0:a1-X0]
    out=np.zeros((4096,4096,3),np.uint8)
    with torch.no_grad():
        for qy in (0,1):
            for qx in (0,1):  # 4 quarters to save memory
                s=src[qy*512:qy*512+512+2*B, qx*512:qx*512+512+2*B]
                x=torch.from_numpy(s.astype(np.float32)/255).permute(2,0,1)[None]
                y=m(x).clamp(0,1)[0].permute(1,2,0).numpy()
                out[qy*2048:(qy+1)*2048,qx*2048:(qx+1)*2048]=(y*255+0.5).astype(np.uint8)[4*B:-4*B,4*B:-4*B]
    for dy in range(4):
        for dx in range(4):
            cv2.imwrite(f'{R}6/{4*tx+dx}_{4*ty+dy}.jpg',cv2.cvtColor(out[dy*1024:(dy+1)*1024,dx*1024:(dx+1)*1024],cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,80])
    half=cv2.resize(out,(2048,2048),interpolation=cv2.INTER_AREA)
    for dy in range(2):
        for dx in range(2):
            cv2.imwrite(f'{R}5/{2*tx+dx}_{2*ty+dy}.jpg',cv2.cvtColor(half[dy*1024:(dy+1)*1024,dx*1024:(dx+1)*1024],cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,84])
    print(tx,ty,round(time.time()-t0,1),flush=True)

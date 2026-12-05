import numpy as np, json
a=np.array(json.load(open('/tmp/w/shifts.json'))); x,y,dx,dy,v,n=a.T
A=np.c_[x,y,np.ones_like(x)]
w=np.sqrt(n)/(1+v)
cx=np.linalg.lstsq(A*w[:,None],dx*w,rcond=None)[0]; cy=np.linalg.lstsq(A*w[:,None],dy*w,rcond=None)[0]
rx=dx-A@cx; ry=dy-A@cy
print('affine',cx,cy); print('resid rms',np.sqrt(np.mean(rx**2+ry**2)),'raw rms',np.sqrt(np.mean(dx**2+dy**2)))
# robust: drop outliers >3x MAD
r=np.hypot(rx,ry); ok=r<np.median(r)*3
cx=np.linalg.lstsq((A*w[:,None])[ok],(dx*w)[ok],rcond=None)[0]; cy=np.linalg.lstsq((A*w[:,None])[ok],(dy*w)[ok],rcond=None)[0]
rx=dx-A@cx; ry=dy-A@cy
print('affine2',cx,cy,ok.sum()); print('resid rms ok',np.sqrt(np.mean(rx[ok]**2+ry[ok]**2)))
# leave-one-out of gaussian smoothed residual field
for sg in (400,700,1000,1500):
  e=[]
  for i in np.where(ok)[0]:
    d2=(x-x[i])**2+(y-y[i])**2; ww=w*np.exp(-d2/(2*sg*sg))*ok; ww[i]=0
    px=(ww*rx).sum()/(ww.sum()+1e-3); py=(ww*ry).sum()/(ww.sum()+1e-3)
    e.append(np.hypot(rx[i]-px,ry[i]-py))
  print(sg,np.sqrt(np.mean(np.square(e))))
json.dump({'cx':cx.tolist(),'cy':cy.tolist(),'pts':np.c_[x,y,rx,ry,w*ok].tolist()},open('/tmp/w/field.json','w'))

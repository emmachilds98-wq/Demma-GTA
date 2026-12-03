import json,base64,sys,os
from PIL import Image, ImageDraw
src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
d=json.load(open(src))
for k,v in d.items():
    open(f"{out}/{k}.jpg","wb").write(base64.b64decode(v.split(',',1)[1]))
# contact sheets per video, 4 cols, thumbs 400x225 with label
from collections import defaultdict
g=defaultdict(list)
for k in sorted(d): g[k.rsplit('-',1)[0]].append(k)
for vid,ks in g.items():
    for s in range(0,len(ks),12):
        part=ks[s:s+12]; rows=(len(part)+3)//4
        sheet=Image.new('RGB',(4*400,rows*240),'black'); dr=ImageDraw.Draw(sheet)
        for i,k in enumerate(part):
            im=Image.open(f"{out}/{k}.jpg").resize((400,225)); x,y=(i%4)*400,(i//4)*240
            sheet.paste(im,(x,y)); dr.rectangle([x,y+225,x+400,y+240],fill='black'); dr.text((x+4,y+226),k.rsplit('-',1)[1],fill='yellow')
        sheet.save(f"{out}/../sheet-{vid}-{s//12}.jpg",quality=70)
print(len(d))

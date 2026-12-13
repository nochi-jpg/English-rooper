import cv2,numpy as np,io,base64,json
from PIL import Image
cap=cv2.VideoCapture('/mnt/user-data/uploads/29a95f02-gemini_generated_video.mp4');fr=[];i=0
while True:
    ok,f=cap.read()
    if not ok:break
    if i%2==0:fr.append(f)
    i+=1
x0,y0,x1,y1=np.load('crop.npy');fr=[f[y0:y1,x0:x1] for f in fr]
gray=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in fr]
# 顔（目と鼻）を追いかける
TX0,TY0,TX1,TY1=230,60,440,200
tpl=gray[0][TY0:TY1,TX0:TX1]
off=[];sc=[]
for g in gray:
    r=cv2.matchTemplate(g[TY0-40:TY1+40,TX0-40:TX1+40],tpl,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r);off.append((p[0]-40,p[1]-40));sc.append(v)
off=np.array(off,dtype=float);sc=np.array(sc);good=sc>=0.6;print('score min',sc.min().round(2))
for j in range(2):off[~good,j]=np.interp(np.where(~good)[0],np.where(good)[0],off[good,j])
off=np.round(off).astype(int);print('bad frames',int((~good).sum()));print('offset range',off.min(0),off.max(0))
MB=(288,340,372,404)   # 口の箱
EB=(228,262,434,338)   # 目の箱
def box(g,b,o):return g[b[1]+o[1]:b[3]+o[1],b[0]+o[0]:b[2]+o[0]]
mo=np.array([255-box(g,MB,o).mean() for g,o in zip(gray,off)])
ey=np.array([box(g,EB,o).mean() for g,o in zip(gray,off)])
print('mouth dark min/max',mo.min().round(1),mo.max().round(1),'eye bright',ey.min().round(1),ey.max().round(1))
closed=0;opened=int(mo.argmax())
half=int(np.argsort(np.abs(mo-(mo.min()+mo.max())/2))[0])
blink=63
print('closed',closed,'open',opened,'half',half,'blink',blink)
# 待機ループ（つなぎ目が目立たない区間、口と目は上から重ねるので気にしない）
sm=[cv2.resize(f,(160,170),interpolation=cv2.INTER_AREA).astype(np.int16) for f in fr]
best=None
for a in range(len(sm)-20):
    for b in range(a+16,min(len(sm),a+36)):
        d=np.abs(sm[a]-sm[b]).mean()
        if best is None or d<best[0]:best=(d,a,b)
d,a,b=best;print('idle',a,b,round(float(d),2))
ROWS=120;H,W=gray[0].shape;k=ROWS/H;AW=round(W*k)
def rgba(f):
    m=(f.max(axis=2)>=36).astype(np.uint8)*255
    return Image.fromarray(np.dstack([cv2.cvtColor(f,cv2.COLOR_BGR2RGB),m]),'RGBA')
base0=rgba(fr[a]).resize((AW,ROWS),Image.BOX)
pal=base0.convert('RGB').quantize(160,method=Image.MEDIANCUT,dither=Image.NONE)
def px(im):
    al=im.getchannel('A').point(lambda v:255 if v>=140 else 0)
    q=im.convert('RGB').quantize(palette=pal,dither=Image.NONE).convert('RGB');q.putalpha(al);return q
idle=[px(rgba(fr[t]).resize((AW,ROWS),Image.BOX)) for t in range(a,b)]
# 重ねる部品：フレーム全体をドットにしてから箱を切りぬく（色をそろえる）
def part(t,b):
    full=px(rgba(fr[t]).resize((AW,ROWS),Image.BOX));o=off[t]
    bx=[round((b[0]+o[0])*k),round((b[1]+o[1])*k),round((b[2]+o[0])*k),round((b[3]+o[1])*k)]
    return full.crop(bx)
parts={'eo':part(0,EB),'mc':part(closed,MB),'mh':part(half,MB),'mo':part(opened,MB),'eb':part(blink,EB)}
pos=[[round((MB[0]+o[0])*k),round((MB[1]+o[1])*k),round((EB[0]+o[0])*k),round((EB[1]+o[1])*k)] for o in off[a:b]]
def enc(im):
    buf=io.BytesIO();im.save(buf,'WEBP',lossless=True);return buf.getvalue()
sheet=Image.new('RGBA',(AW*len(idle),ROWS))
for j,im in enumerate(idle):sheet.paste(im,(j*AW,0))
data={'w':AW,'h':ROWS,'n':len(idle),'sheet':'data:image/webp;base64,'+base64.b64encode(enc(sheet)).decode(),'pos':pos,'parts':{}}
tot=len(enc(sheet))
for n,im in parts.items():
    e=enc(im);tot+=len(e);data['parts'][n]='data:image/webp;base64,'+base64.b64encode(e).decode();im.resize((im.width*6,im.height*6),Image.NEAREST).save(f'part_{n}.png')
print('frames',len(idle),'total KB',tot//1024)
json.dump(data,open('keypose.json','w'))

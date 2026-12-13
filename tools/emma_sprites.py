import numpy as np,cv2,io,base64,json
from PIL import Image
from native import period
def grid(g,lo=4,hi=14):
    px,phx=period(g,1,lo,hi);py,phy=period(g,0,lo,hi);return px,phx,py,phy
def sample(a,G,ny=None,nx=None):
    px,phx,py,phy=G
    nx=nx or int((a.shape[1]-phx)/px);ny=ny or int((a.shape[0]-phy)/py)
    xs=np.clip((phx+px*(np.arange(nx)+.5)).astype(int),0,a.shape[1]-1);ys=np.clip((phy+py*(np.arange(ny)+.5)).astype(int),0,a.shape[0]-1)
    return cv2.medianBlur(a,3)[ys][:,xs]
def rgba(o):
    m=o.max(axis=2)>=40;return Image.fromarray(np.dstack([o,(m*255).astype(np.uint8)]),'RGBA')
def enc(im):
    b=io.BytesIO();im.save(b,'WEBP',lossless=True);return b.getvalue()
uri=lambda b:'data:image/webp;base64,'+base64.b64encode(b).decode()
# ---- 静止画 ----
M={'E10':'d5c1910b','E09':'fd958767','E08':'1f43f0e4','E07':'7a0fa727','E12':'5073bae1','E06':'b8f0f7e1','E05':'b54db561','E02':'2ea7b739','E04':'37a29bb1'}
ST={};tot=0
for k,h in M.items():
    a=np.array(Image.open(f'/mnt/user-data/uploads/{h}-image.jpg').convert('RGB'))
    G=grid(a.astype(np.float32).mean(axis=2));im=rgba(sample(a,G));bb=im.getbbox();im=im.crop((bb[0],0,bb[2],im.height))
    e=enc(im);tot+=len(e);ST[k]={'w':im.width,'h':im.height,'src':uri(e)};im.save(f'n_{k}.png')
print('stills KB',tot//1024,{k:(v['w'],v['h']) for k,v in ST.items()})
# ---- 動画（E01：口パク） ----
cap=cv2.VideoCapture('/mnt/user-data/uploads/29a95f02-gemini_generated_video.mp4');fr=[];i=0
while True:
    ok,f=cap.read()
    if not ok:break
    if i%2==0:fr.append(cv2.cvtColor(f,cv2.COLOR_BGR2RGB))
    i+=1
G=grid(fr[0].astype(np.float32).mean(axis=2),4.5,5.6);print('video grid',[round(float(v),2) for v in G])
gray=[cv2.cvtColor(f,cv2.COLOR_RGB2GRAY) for f in fr]
X0=313;TX0,TY0,TX1,TY1=230+X0,60,440+X0,200;tpl=gray[0][TY0:TY1,TX0:TX1];off=[]
for g in gray:
    r=cv2.matchTemplate(g[TY0-40:TY1+40,TX0-40:TX1+40],tpl,cv2.TM_CCOEFF_NORMED);_,_,_,p=cv2.minMaxLoc(r);off.append((p[0]-40,p[1]-40))
off=np.array(off)
MB=(288+X0,340,372+X0,404);EB=(228+X0,262,434+X0,338)
def box(g,b,o):return g[b[1]+o[1]:b[3]+o[1],b[0]+o[0]:b[2]+o[0]]
mo=np.array([255-box(g,MB,o).mean() for g,o in zip(gray,off)]);opened=int(mo.argmax());half=int(np.argsort(np.abs(mo-(mo.min()+mo.max())/2))[0])
a,b=27,46
nat=[sample(f,G) for f in fr];ny,nx=nat[0].shape[:2]
full=[rgba(n) for n in nat]
bb=None
for t in range(a,b):
    q=full[t].getbbox();bb=q if bb is None else (min(bb[0],q[0]),min(bb[1],q[1]),max(bb[2],q[2]),max(bb[3],q[3]))
px,phx,py,phy=G
def gx(X):return int(round((X-phx)/px))
def gy(Y):return int(round((Y-phy)/py))
def part(t,B):o=off[t];return full[t].crop((gx(B[0]+o[0]),gy(B[1]+o[1]),gx(B[2]+o[0]),gy(B[3]+o[1])))
parts={'eo':part(0,EB),'mc':part(0,MB),'mh':part(half,MB),'mo':part(opened,MB),'eb':part(63,EB)}
W=bb[2]-bb[0];H=bb[3]
sheet=Image.new('RGBA',(W*(b-a),H))
for j,t in enumerate(range(a,b)):sheet.paste(full[t].crop((bb[0],0,bb[2],H)),(j*W,0))
pos=[[gx(MB[0]+off[t][0])-bb[0],gy(MB[1]+off[t][1]),gx(EB[0]+off[t][0])-bb[0],gy(EB[1]+off[t][1])] for t in range(a,b)]
K={'w':W,'h':H,'n':b-a,'sheet':uri(enc(sheet)),'pos':pos,'parts':{k:uri(enc(v)) for k,v in parts.items()}}
print('video sheet',W,H,'KB',len(enc(sheet))//1024)
json.dump({'K':K,'ST':ST},open('build2.json','w'))

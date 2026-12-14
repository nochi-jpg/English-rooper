import numpy as np,cv2,io,base64,json
from PIL import Image
S=0.5  # 出力の縮尺（1408→704）
s,etx,ety,ms,mtx,mty=np.load('/tmp/l2/xf.npy')
L={}
def put(name,im,x0=0,y0=0):
    a=np.array(im);al=a[...,3];ys,xs=np.where(al>8)
    if len(xs)==0:return
    bx0,by0,bx1,by1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
    c=im.crop((bx0,by0,bx1,by1));b=io.BytesIO();c.save(b,'WEBP',quality=88,method=6)
    L[name]={'x':round(x0+bx0),'y':round(y0+by0),'w':c.width,'h':c.height,'src':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()}
def big(n):
    im=Image.open(n).convert('RGBA');return im.resize((704,1408),Image.LANCZOS)
for key,n in [('hairB','髪の毛後ろレイヤー.png'),('face','顔素体.png'),('body','body.png'),('shoulder','肩.png'),('hairF','髪の毛前レイヤー.png'),
              ('ex_egao','えがお.png'),('ex_okori','おこり.png'),('ex_kanashimi','かなしみ.png'),('ex_komari','こまり.png'),('ex_nemui','ねむい.png'),('ex_fuan','不安.png'),('ex_best','最高の笑顔.png')]:
    put(key,big(n))
# 腕：左右に分ける
for key,n in [('upper','二の腕.png'),('elbow','肘関節.png'),('fore','肘より先の腕.png'),('h_def','手デフォルト.png'),('h_goo','ぐー.png'),('h_paa','ぱー.png'),('h_yubi','ゆびさし.png')]:
    im=big(n);a=np.array(im)
    l=a.copy();l[:,352:,3]=0;r=a.copy();r[:,:352,3]=0
    put(key+'L',Image.fromarray(l));put(key+'R',Image.fromarray(r))
# 目（白背景のJPEG→透明）
def unwhite(n):
    a=np.array(Image.open(n).convert('RGB'));H,W=a.shape[:2]
    wh=(a.min(axis=2)>=225).astype(np.uint8)
    ff=wh.copy();mask=np.zeros((H+2,W+2),np.uint8)
    for (x,y) in [(0,0),(W-1,0),(0,H-1),(W-1,H-1)]:
        if ff[y,x]==1:cv2.floodFill(ff,mask,(x,y),2)
    bg=(ff==2)
    al=np.where(bg,0,255).astype(np.uint8)
    # ふちをなめらかに
    al=cv2.GaussianBlur(al,(3,3),0)
    return Image.fromarray(np.dstack([a,al]),'RGBA')
def place(im,sc,tx,ty):
    w,h=im.size;k=sc*S
    r=im.resize((max(1,round(w*k)),max(1,round(h*k))),Image.LANCZOS)
    return r,tx*S,ty*S
for key,n in [('eye0','目.jpeg'),('eye1','目ぱち１.jpeg'),('eye2','目ぱち２.jpeg'),('eye3','目ぱち３.jpeg')]:
    r,x,y=place(unwhite(n),s,etx,ety);put(key,r,x,y)
for key,n in [('m0','口閉じる.png'),('m1','口パク２.png'),('m2','口大開.png')]:
    r,x,y=place(Image.open(n).convert('RGBA'),ms,mtx,mty);put(key,r,x,y)
tot=sum(len(v['src']) for v in L.values())*3//4
print('layers',len(L),'KB',tot//1024)
for k,v in L.items():print(k,v['x'],v['y'],v['w'],v['h'])
json.dump(L,open('/tmp/l2/rig.json','w'))

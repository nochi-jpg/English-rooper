import numpy as np,cv2,io,base64,json,sys
from PIL import Image
def period(g,axis,lo=4,hi=14):
    prof=np.abs(np.diff(g,axis=axis)).sum(axis=1-axis);n=len(prof);best=None
    for p in np.arange(lo,hi,0.01):
        for ph in np.arange(0,p,0.25):
            s=prof[np.round(np.arange(ph,n-1,p)).astype(int)].mean()
            if best is None or s>best[0]:best=(s,p,ph)
    return best[1],best[2]
def native(a,p=None):
    g=a.astype(np.float32).mean(axis=2)
    px,phx=period(g,1);py,phy=period(g,0)
    if p:px=py=p
    nx=int((a.shape[1]-phx)/px);ny=int((a.shape[0]-phy)/py)
    xs=(phx+px*(np.arange(nx)+.5)).astype(int);ys=(phy+py*(np.arange(ny)+.5)).astype(int)
    med=cv2.medianBlur(a,3)
    out=med[ys][:,xs]
    return out,(px,py)
if __name__=='__main__':
    a=np.array(Image.open('/mnt/user-data/uploads/c7930452-image.jpg').convert('RGB'))
    o,p=native(a);print('period',p,'size',o.shape)
    m=o.max(axis=2)>=40
    im=Image.fromarray(np.dstack([o,(m*255).astype(np.uint8)]),'RGBA')
    im.save('nat_E01s.png')
    # くらべる：元の顔の部分（拡大） / 新しい方法 / 前回の方法
    a2=Image.fromarray(a[400:900,1000:1600]).resize((480,400))
    ys,xs=int(400/p[1]),int(1000/p[0]);n=im.crop((xs,ys,xs+int(600/p[0]),ys+int(500/p[1]))).resize((480,400),Image.NEAREST)
    old=Image.open('st_E01s.png');sc=120/1449;x0=np.where(a.max(axis=2)>=40)[1].min()
    o2=old.crop((int((1000-x0)*sc),int(400*sc),int((1600-x0)*sc),int(900*sc))).resize((480,400),Image.NEAREST)
    c=Image.new('RGB',(1460,400),(40,60,90));c.paste(a2,(0,0));c.paste(n,(490,0),n);c.paste(o2,(980,0),o2);c.save('cmp.png')

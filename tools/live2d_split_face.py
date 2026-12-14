# 表情・目パチの画像を「眉」「目」「口」に切り分ける（rig.json を上書き）
import json,base64,io,numpy as np
from PIL import Image
L=json.load(open('/tmp/l2/rig.json'))
def dec(v):return np.array(Image.open(io.BytesIO(base64.b64decode(v['src'].split(',')[1]))).convert('RGBA'))
def enc(a,x0,y0):
    al=a[...,3];ys,xs=np.where(al>8)
    if len(xs)==0:return None
    c=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]);b=io.BytesIO();c.save(b,'WEBP',quality=90,method=6)
    return {'x':int(x0+xs.min()),'y':int(y0+ys.min()),'w':c.width,'h':c.height,'src':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()}
MOUTH_Y=245   # これより下は口（world座標）
def split(v):
    a=dec(v);x0,y0=v['x'],v['y'];H,W=a.shape[:2];yy=np.arange(H)[:,None]+y0
    r,g,b=[a[...,i].astype(int) for i in range(3)];al=a[...,3]>8
    dark=(a[...,3]>200)&(r+g+b<260)&(yy<MOUTH_Y)
    lashtop=np.where(dark.any(1))[0].min()+y0 if dark.any() else 999
    tan=al&(g>r*0.8)&(b<r*0.72)&(r>130)
    import cv2
    split_y=lashtop-12
    base=al&(yy<split_y)                       # 二重の線より上はぜんぶ眉
    ext=tan&(yy<lashtop-1)&(yy>=split_y)       # それより下でも、眉の色で眉につながる所は眉
    near=cv2.dilate(base.astype(np.uint8),np.ones((5,5),np.uint8),iterations=4)>0
    brow=base|(ext&near)
    mouth=(yy>=MOUTH_Y)&al
    eye=al&~brow&~mouth   # 目：まつ毛の少し上（二重の線）から下
    out={}
    for n,m in [('b',brow),('e',eye),('m',mouth)]:
        c=a.copy();c[...,3]=np.where(m,c[...,3],0);out[n]=enc(c,x0,y0)
    return out,lashtop
for k in ['eye0','eye1','eye2','eye3']:
    o,lt=split(L[k]);print(k,'lash top',lt,{n:(v['y'],v['h']) if v else None for n,v in o.items()})
    if k=='eye0':L['brow0']=o['b']
    L[k]=o['e']
for k in [k for k in list(L) if k.startswith('ex_')]:
    n=k[3:];o,lt=split(L[k]);print(k,'lash top',lt,{q:(v['y'],v['h']) if v else None for q,v in o.items()})
    L['exb_'+n]=o['b'];L['exe_'+n]=o['e'];L['exm_'+n]=o['m'];del L[k]
json.dump(L,open('/tmp/l2/rig.json','w'))

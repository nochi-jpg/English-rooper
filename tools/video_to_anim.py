import subprocess, numpy as np, cv2, sys, base64, json, io
from PIL import Image
vids={'talk':'/mnt/user-data/uploads/29a95f02-gemini_generated_video.mp4','happy':'/mnt/user-data/uploads/b0e4f26e-gemini_generated_video_1.mp4','surprise':'/mnt/user-data/uploads/72033142-gemini_generated_video_2.mp4'}
FPS=12; ROWS=120
out={}
for name,path in vids.items():
    cap=cv2.VideoCapture(path); frames=[]; i=0
    while True:
        ok,f=cap.read()
        if not ok: break
        if i%2==0: frames.append(f)   # 24fps -> 12fps
        i+=1
    small=[cv2.resize(f,(160,90),interpolation=cv2.INTER_AREA).astype(np.int16) for f in frames]
    # 区間ごとにループ候補（始めと終わりが似ているところ）を探す
    best=None
    for a in range(0,len(small)-30):
        for b in range(a+24,min(len(small),a+60)):
            d=np.abs(small[a]-small[b]).mean()
            if best is None or d<best[0]: best=(d,a,b)
    d,a,b=best
    seg=frames[a:b]
    # 背景の黒をぬく（端からつながった暗い部分を透明に）
    masks=[]
    for f in seg:
        g=f.max(axis=2)
        masks.append(g>=36)
    ys,xs=np.where(np.any(masks,axis=0))
    y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    H=ROWS; W=round((x1-x0)*H/(y1-y0))
    imgs=[]
    for f,m in zip(seg,masks):
        rgb=cv2.cvtColor(f[y0:y1,x0:x1],cv2.COLOR_BGR2RGB)
        rgba=np.dstack([rgb,(m[y0:y1,x0:x1]*255).astype(np.uint8)])
        im=Image.fromarray(rgba,'RGBA').resize((W,H),Image.BOX)
        al=im.getchannel('A').point(lambda v:255 if v>=140 else 0)
        q=im.convert('RGB').quantize(160,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB'); q.putalpha(al)
        imgs.append(q)
    # 横に並べたスプライトシート
    sheet=Image.new('RGBA',(W*len(imgs),H))
    for k,im in enumerate(imgs): sheet.paste(im,(k*W,0))
    buf=io.BytesIO(); sheet.save(buf,'WEBP',lossless=True)
    sheet.save(f'/tmp/anim/{name}.png')
    out[name]={'w':W,'h':H,'n':len(imgs),'src':'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()}
    print(name,'loop',a,b,'diff',round(float(d),2),'frames',len(imgs),'size',W,'x',H,'KB',len(buf.getvalue())//1024)
json.dump(out,open('/tmp/anim/anim.json','w'))

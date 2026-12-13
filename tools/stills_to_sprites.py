import numpy as np,io,base64,json
from PIL import Image
M={'E01s':'c7930452','E10':'d5c1910b','E09':'fd958767','E08':'1f43f0e4','E07':'7a0fa727','E12':'5073bae1','E06':'b8f0f7e1','E05':'b54db561',
   'E02':'2ea7b739','E04':'37a29bb1'}
ROWS=120;out={};tot=0
for k,h in M.items():
    im=Image.open(f'/mnt/user-data/uploads/{h}-image.jpg').convert('RGB');a=np.array(im)
    m=a.max(axis=2)>=40
    ys,xs=np.where(m);x0,x1=xs.min(),xs.max()+1
    sc=ROWS/a.shape[0];W=round((x1-x0)*sc)
    rgba=Image.fromarray(np.dstack([a,(m*255).astype(np.uint8)])[:,x0:x1],'RGBA').resize((W,ROWS),Image.BOX)
    al=rgba.getchannel('A').point(lambda v:255 if v>=140 else 0)
    q=rgba.convert('RGB').quantize(255,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB');q.putalpha(al)
    q.save(f'/tmp/anim/st_{k}.png')
    buf=io.BytesIO();q.save(buf,'WEBP',lossless=True);tot+=len(buf.getvalue())
    out[k]={'w':W,'h':ROWS,'src':'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()}
print('total KB',tot//1024,{k:v['w'] for k,v in out.items()})
json.dump(out,open('stills.json','w'))

# Geminiで作った画像を、ゲーム用のドット絵画像（WebP）に変換する
#   1. assets/raw/ に画像を入れる（ファイル名の先頭を E01 / B03 / C02 などにする。例：E01_ふつう.png）
#   2. python3 tools/convert.py
#   3. python3 build.py
# ・背景(B)とスチル(C)：16:9に切りぬき、640×360のドットにそろえる（ゲームでは2倍で表示）
# ・エマ(E)：緑(#00FF00)の背景を透明にし、余白を切って、高さ320のドットにそろえる
import re, sys, pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
raw, out = root/'assets/raw', root/'assets/game'
out.mkdir(parents=True, exist_ok=True)

def pixelize(im, w, h, colors=96):
    im = im.resize((w, h), Image.BOX)
    if im.mode == 'RGBA':
        a = im.getchannel('A').point(lambda v: 255 if v >= 128 else 0)
        rgb = im.convert('RGB').quantize(colors, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB')
        rgb.putalpha(a)
        return rgb
    return im.convert('RGB').quantize(colors, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB')

def key_green(im):
    im = im.convert('RGBA'); px = im.load(); W, H = im.size
    for y in range(H):
        for x in range(W):
            r, g, b, a = px[x, y]
            if g > 150 and r < 140 and b < 140 and g - max(r, b) > 60:
                px[x, y] = (0, 0, 0, 0)
    bb = im.getbbox()
    return im.crop(bb) if bb else im

for p in sorted(raw.iterdir()):
    m = re.match(r'^([EBC])(\d\d)', p.name, re.I)
    if not m or p.suffix.lower() not in ('.png', '.jpg', '.jpeg', '.webp'):
        continue
    key = m.group(1).upper() + m.group(2)
    im = Image.open(p)
    if key[0] == 'E':
        im = key_green(im)
        h = 320; w = max(1, round(im.width * h / im.height))
        res = pixelize(im, w, h)
    else:
        im = im.convert('RGB'); W, H = im.size; tw = min(W, H * 16 // 9); th = tw * 9 // 16
        im = im.crop(((W - tw) // 2, (H - th) // 2, (W - tw) // 2 + tw, (H - th) // 2 + th))
        res = pixelize(im, 640, 360)
    res.save(out/f'{key}.webp', 'WEBP', lossless=True)
    print(key, '←', p.name, res.size)

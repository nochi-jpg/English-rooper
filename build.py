# EN-Looper のビルド：src/ と assets/game/ から、1ファイルの index.html を作る
#   python3 build.py
import json, base64, pathlib
root = pathlib.Path(__file__).parent
src = (root/'src/app.html').read_text(encoding='utf-8')
libs = ''.join(f'<script>{(root/"src/lib"/n).read_text(encoding="utf-8")}</script>\n' for n in ['qr.min.js', 'jsqr.min.js'])
data = []
for n in ['words.js', 'defs.js']:
    data.append((root/'src/data'/n).read_text(encoding='utf-8'))
scn = {i: (root/f'src/scenario/ep{i}.txt').read_text(encoding='utf-8') for i in range(1, 9)}
data.append('const SCN=' + json.dumps(scn, ensure_ascii=False) + ';')
se = {p.stem: base64.b64encode(p.read_bytes()).decode() for p in sorted((root/'src/se').glob('*.mp3'))}
data.append('const SEDATA=' + json.dumps(se) + ';')
img = {}
for p in sorted((root/'assets/game').glob('*.webp')):
    img[p.stem] = 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode()
data.append('const IMG=' + json.dumps(img) + ';')
out = src.replace('<!--LIBS-->', libs).replace('<!--DATA-->', '<script>\n' + '\n'.join(data) + '\n</script>')
(root/'index.html').write_text(out, encoding='utf-8')
size = (root/'index.html').stat().st_size
print(f'index.html {size/1024/1024:.2f} MB（画像 {len(img)} 枚）' + ('　※10MBをこえています' if size > 10*1024*1024 else ''))

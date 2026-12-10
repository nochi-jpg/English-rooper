# src/app.html にQRライブラリを埋めこんで index.html を作る
import sys,pathlib
root=pathlib.Path(__file__).parent
src=(root/'src/app.html').read_text(encoding='utf-8')
libs=''.join(f'<script>{(root/"src/lib"/n).read_text(encoding="utf-8")}</script>\n' for n in ['qr.min.js','jsqr.min.js'])
(root/'index.html').write_text(src.replace('<!--LIBS-->',libs),encoding='utf-8')
print('index.html',len((root/'index.html').read_bytes()),'bytes')

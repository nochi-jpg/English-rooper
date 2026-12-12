# EN-Looper 作り方メモ（ver 0.9）

## ファイルの場所
| 場所 | 中身 |
|---|---|
| `index.html` | 遊ぶファイル（これ1つで動く。Canvaサイトにのせるのもこれ） |
| `src/app.html` | ゲーム本体（画面・しくみ） |
| `src/scenario/ep1.txt`〜`ep8.txt` | 各話の台本 |
| `src/data/words.js` | 単語（英語・日本語・何話で出るか） |
| `src/data/defs.js` | ひらめき・語順パズル・文法メモ・データカード・選択肢・鍵・ミッションなど |
| `src/se/` | 効果音（ことばポーカーから流用） |
| `assets/raw/` | Geminiで作った元の画像を入れる場所 |
| `assets/game/` | ゲーム用に変換した画像（自動でできる） |

## 絵の差しかえ方
1. 画像を `assets/raw/` に入れる。ファイル名の**先頭**を番号にする（例：`E01_ふつう.png`、`B03_廊下.png`、`C02.png`）
   - E01〜E12：エマ（緑の背景 #00FF00 で作る）
   - B01〜B13：背景（16:9）
   - C01〜C03：スチル（16:9）
2. `python3 tools/convert.py` を実行する（ドットをそろえ、エマの背景を透明にして、`assets/game/` に保存）
3. `python3 build.py` を実行する（`index.html` ができる。10MBをこえると表示で知らせる）

- 画像がない番号は、今の仮の絵のまま表示される。1枚ずつ差しかえてOK
- エマの表情がまだない番号は、E01（ふつう）で代わりに表示される
- 画像はClaudeに渡してもらえれば、2と3はこちらで行う

## デバッグモード
- 「せってい」画面のいちばん上の「せってい」の文字を **20回クリック** するとオンになる
- 「せってい」に「デバッグ」ボタンが出る。全シーンの一覧から、好きな場面に飛べる
- 「全単語を確定」「メモ・カードを全部」「ひらめきを全部確定」もある

## 台本の書き方（src/scenario/epN.txt）

### セリフ
```
n: ナレーション
h: ヒカリのセリフ
e: エマのセリフ（英語。単語はクリックできる）
e(E02): エマのセリフ（同時に表情をE02にかえる）
tk: TKのセリフ。英語は {Emergency mode} のように {} でかこむ（読み上げもされる）
v: 映像の中のエマ（6話）
```

### 命令（@ではじまる行）
| 命令 | 意味 |
|---|---|
| `@title 2` | 話のタイトル画面（第2話） |
| `@scene s1 bg=B01 time=07:00 emma=E05 bgm=lab t=見出し` | 場面のはじまり（ここでオートセーブ。デバッグ一覧に出る） |
| `@bg B03` / `@emma E02` / `@emma -` | 背景・エマをかえる（`-`で消す） |
| `@time 23:59` | 時計 |
| `@bgm warm` / `@bgm -` | BGM（lab・explore・warm・night・mystery・loop・mission・title・ending） |
| `@se bang` | 効果音（tap・ok・ng・get・open・place・slide・bang・glow・loop） |
| `@fx shake` | 演出：shake（ゆれ）・flash・thunder（雷）・white／unwhite（白くなる）・dark／undark（暗転）・rain／norain・video／novideo（監視カメラ風）・alarm／noalarm・glow（ブレスレットの光）・noise |
| `@still C03` / `@still -` | スチル（一枚絵） |
| `@wait 1000` | 待つ（ミリ秒） |
| `@flag 名前` / `@if 名前` 〜 `@else` 〜 `@endif` | フラグと分岐 |
| `@item card01` / `@rmitem card01` | 持ち物 |
| `@card dc02` | データカード（TKの情報開示） |
| `@confirm hello,hi` | 単語を確定させる |
| `@puzzle P3` | 語順パズル（一度成功すると、次からは自動でスキップ） |
| `@teach T2` | 日本語を教える |
| `@tkask red,blue` | TKにきくイベント（指定した単語をきくまで進まない） |
| `@choice C1` / `@lock L1` / `@timing T1` | 選択肢・ダイヤル鍵・タイミング |
| `@inv until=フラグ` 〜 `@spot id x y 名前` 〜 `@endspot` 〜 `@endinv` | 調べるパート（フラグが立つと終わる） |
| `@tut` | 次のエマのセリフで、単語クリックのチュートリアルを出す |
| `@loop` | 0時のループ演出 |
| `@fail` | 作戦失敗で巻きもどる演出（7話） |
| `@next` | 話のおわり（ミッション結果→次の話へ） |
| `@ending` | エンディング（成績表示） |

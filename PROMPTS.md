# EN-Looper Gemini画像生成プロンプト集 v1.0

## 進め方（この順番がおすすめ）

1. **エマの基本の絵を1枚決める**（E01 ふつう）。気に入るまで作り直す。これが全表情の元になる
2. **表情差分**：決まったE01の画像をGeminiに添付して、「同じキャラ・同じポーズ・同じ服で、表情だけ変える」と頼む
3. **背景**：共通のスタイル文をつけて1枚ずつ作る。最初の1枚（B01）が決まったら、以降はB01を添付して「この背景と同じタッチで」と頼む
4. **スチル**：エマのE01と背景を添付して作る

### 絵柄の参考画像について
- 「とりまよわよわクリニック」のスクリーンショットを1枚添付して、「この画像のドット絵のタッチ（線・色数・影のつけ方）だけを参考にして」と頼むと、絵柄が安定する
- キャラや構図はまねせず、タッチだけを参考にするように、プロンプトに必ず書く（下の共通文に入れてある）

### こちら（Claude）で行う後処理
- 生成画像は、ドットがにじんでいたり大きさがばらばらだったりするので、こちらで「ドットの格子にそろえる・色数をへらす・拡大してもぼやけないように」整える
- エマの背景は、こちらで透明にする（Geminiは透明PNGが苦手なので、単色の緑の背景で作ってもらう）
- 容量は、こちらで圧縮して10MB以内におさめる
- できた画像は、ファイル名を気にせずリポジトリの `assets/raw/` に入れてください

---

## 共通スタイル文（すべてのプロンプトの最初につける）

```
Pixel art for a Japanese visual novel game. Cute, modern, high-quality pixel art with clean dark outlines, a limited color palette, soft cel shading, and clearly visible square pixels. No anti-aliasing, no blur, no gradients that break the pixel grid, no text, no watermark.
If a reference image is attached, use it ONLY as a reference for the pixel art technique (line weight, number of colors, shading style). Do not copy its characters, composition, or objects.
```

---

## エマ（立ち絵）

### E01 ふつう（基本の1枚）

```
[共通スタイル文]
Character standing sprite, full upper body of a small child (from the waist up), facing slightly to the left, centered, full head and hair visible with space above the head.
Character: Emma, a 5-year-old Canadian girl (a small young child with child-like proportions: round face, short body). Long straight blonde hair down to her shoulders, side-swept bangs, big blue eyes, light skin. She wears an oversized pale blue hoodie over a white T-shirt. Friendly but a little nervous expression, mouth closed.
Background: solid flat pure green (#00FF00) only, nothing else.
Portrait orientation, aspect ratio 2:3.
```

※ 髪型・服は自由に変えてOK。決まったら、以降の表情はすべてこの画像を添付して作る。

### 表情差分（E01の画像を添付して使う）

```
[共通スタイル文]
Use the attached image of Emma. Keep EXACTLY the same character, pose, framing, size, position, outfit, hair, colors, and pixel style. Change ONLY her facial expression (and small effects listed below).
New expression: [下の表から入れる]
Background: solid flat pure green (#00FF00) only.
```

| No | 表情 | [表情] に入れる文 |
|---|---|---|
| E02 | 笑顔 | a bright happy smile with eyes closed in joy (^ ^ shape) |
| E03 | きょとん | a confused look, head slightly tilted, small "?" mark floating near her head |
| E04 | おどろき | surprised, wide-open eyes and a small open mouth |
| E05 | 不安・こわい | scared and anxious, eyebrows raised, a small sweat drop on her face |
| E06 | かなしい | sad, eyes looking down, mouth turned down |
| E07 | むっとする | pouting, slightly annoyed, cheeks puffed |
| E08 | 照れ | shy and embarrassed, blushing cheeks, small smile, looking away |
| E09 | 泣き笑い | smiling while crying, tears in her eyes |
| E10 | ねむい | sleepy, half-closed eyes, small yawn |
| E11 | 真剣 | serious and determined, firm eyebrows, mouth closed |
| E12 | 泣く | crying, tears running down her cheeks |

---

## 背景（16:9）

### 共通で足す文

```
Background art only, no people, no characters. Wide shot, aspect ratio 16:9. The lower third of the image should be simple (a text box will cover it).
Setting: the inside of a modern Japanese science research facility in the mountains, at night during an emergency power outage.
```

| No | 場所 | 場所の文 |
|---|---|---|
| B01 | 物資搬入エリア（暗い） | A loading dock storage area. Cardboard boxes, a hand cart, metal shelves, a large shutter door. Very dark, lit only by red emergency lights. |
| B02 | 物資搬入エリア（明るい） | The same loading dock storage area as the attached image, but now the white ceiling lights are on. In the back, a metal shelf locked with a colorful number lock. |
| B03 | 廊下 | A long white corridor in a research facility, red emergency lights, a fork in the corridor with English signs on the walls (simple shapes, no readable text). |
| B04 | 休憩室 | A small staff break room. A sofa, a vending machine, a small kitchen counter, a window showing heavy rain at night. Warm and cozy lighting. |
| B05 | ロビー | A facility lobby with a large wall monitor showing a glowing round cyan "eye" (the facility AI). Through the glass entrance, heavy rain outside. |
| B06 | 研究室 | A research office with desks, piles of papers, computers, and a whiteboard covered with formulas and diagrams. |
| B07 | 記録室 | A security room with many small monitors on the wall showing security camera views. |
| B08 | 装置の部屋 | A large room with a huge glowing ring-shaped time machine in the center, cyan and pink light, cables on the floor. Mysterious atmosphere. |
| B09 | 制御室A | A small control room with a control panel that has one keyhole, an intercom on the wall, cyan-colored panel lights. |
| B10 | 制御室B | A small control room with a control panel that has one keyhole, an intercom on the wall, orange-colored panel lights. |
| B11 | 搬入ゲート（夕方・雨） | Outside the loading gate of the facility in the evening, rain falling, wet ground, forest behind. Slightly faded colors like security camera footage. |
| B12 | 研究所の外（朝） | Outside the research facility in the early morning after the rain. Wet forest, puddles, bright sky, sunlight through the clouds. |
| B13 | キャンプ場 | A campsite in the mountains of Shizuoka in the morning. Tents, a picnic table, a car, forest and mountains, clear sky. |

---

## スチル（一枚絵・16:9）

| No | 内容 | プロンプト |
|---|---|---|
| C01 | ブレスレットのアップ | Close-up of a girl's wrist wearing a handmade bracelet of colorful beads with one small clear quartz crystal that glows faintly pink. Dark background. 16:9. |
| C02 | 手をふるエマ | Use the attached image of Emma. Emma waving goodbye with a smile and tears, standing outside in the morning sunlight after the rain, forest behind her. 16:9, full scene. |
| C03 | 家族との再会 | A campsite in the morning (use the attached background). A Japanese family (father and mother) running toward a Japanese girl seen from behind (we only see her back: short black hair, school-style jacket). Nearby, a tall Canadian man with glasses and a lab coat hugging Emma (use the attached image of Emma). Warm, emotional, happy. 16:9. |

※ C03は、ヒカリは後ろ姿だけ（顔は出さない）。ヒカリの髪型・服は、イメージがあれば変えてください。

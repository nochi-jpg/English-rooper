/* 単語：id:[英語, 日本語, 話] */
const WORDS={
 hello:['hello','こんにちは',1],hi:['hi','やあ',1],yes:['yes','はい',1],no:['no','いいえ',1],sorry:['sorry','ごめんなさい',1],
 thank_you:['thank you','ありがとう',1],ok:['OK','だいじょうぶ',1],good_night:['good night','おやすみ',1],
 i:['I','わたし',1],you:['you','あなた',1],my:['my','わたしの',1],your:['your','あなたの',1],name:['name','名前',1],is:['is','〜です',1],
 light:['light','明かり',1],dark:['dark','暗い',1],door:['door','ドア',1],water:['water','水',1],box:['box','箱',1],cold:['cold','寒い',1],
 look:['look','見て',1],help:['help','助けて',1],who:['who','だれ',1],are:['are','〜です（あなたは）',1],where:['where','どこ',1],
 card:['card','カード',1],emergency:['emergency','緊急',1],mode:['mode','モード',1],data:['data','データ',1],
 one:['one','1',2],two:['two','2',2],three:['three','3',2],four:['four','4',2],five:['five','5',2],six:['six','6',2],seven:['seven','7',2],eight:['eight','8',2],nine:['nine','9',2],ten:['ten','10',2],
 red:['red','赤',2],blue:['blue','青',2],yellow:['yellow','黄色',2],green:['green','緑',2],color:['color','色',2],number:['number','番号',2],
 what:['what','なに',2],this:['this','これ',2],a:['a','ひとつの',2],key:['key','かぎ',2],food:['food','食べ物',2],flashlight:['flashlight','懐中電灯',2],
 same:['same','同じ',2],day:['day','日',2],time:['time','時間',2],
 go:['go','行く',3],come:['come','来る',3],open:['open','開ける',3],close:['close','閉める',3],stop:['stop','止まる',3],push:['push','押す',3],pull:['pull','引く',3],
 left:['left','左',3],right:['right','右',3],straight:['straight','まっすぐ',3],in:['in','〜の中に',3],on:['on','〜の上に',3],under:['under','〜の下に',3],
 desk:['desk','机',3],room:['room','部屋',3],exit:['exit','出口',3],danger:['danger','危険',3],lab:['lab','研究所',3],dad:['dad','パパ',3],map:['map','地図',3],
 lets:["let's",'〜しよう',3],the:['the','その',3],miss:['miss','さみしく思う',3],
 happy:['happy','うれしい',4],sad:['sad','悲しい',4],scared:['scared','こわい',4],tired:['tired','つかれた',4],hungry:['hungry','おなかがすいた',4],
 rainy:['rainy','雨の',4],sunny:['sunny','晴れの',4],cloudy:['cloudy','くもりの',4],like:['like','好き',4],cat:['cat','ネコ',4],dog:['dog','イヌ',4],
 game:['game','ゲーム',4],candy:['candy','おかし',4],friend:['friend','友だち',4],tomorrow:['tomorrow','明日',4],today:['today','今日',4],it:['it','それ',4],
 im:["I'm",'わたしは〜です',4],too:['too','〜も',4],
 am:['am','〜です（わたしは）',5],not:['not','〜ない',5],brave:['brave','勇気がある',5],twelve:['twelve','12',5],yesterday:['yesterday','きのう',5],
 again:['again','ふたたび',5],every:['every','毎〜',5],magician:['magician','魔法使い',5],machine:['machine','機械',5],how:['how','どうやって',5],know:['know','知っている',5],
 have:['have','持っている',6],dont:["don't",'〜しない',6],want:['want','〜したい',6],to:['to','〜へ／〜すること',6],be:['be','いる',6],more:['more','もっと',6],
 with:['with','〜といっしょに',6],remember:['remember','覚えている',6],camera:['camera','カメラ',6],bracelet:['bracelet','ブレスレット',6],quartz:['quartz','水晶',6],
 family:['family','家族',6],mom:['mom','ママ',6],forest:['forest','森',6],search:['search','探す',6],do:['do','（ききかえす言葉）',6],
 can:['can','〜できる',7],turn:['turn','回す',7],take:['take','取る',7],ready:['ready','準備ができた',7],meet:['meet','会う',7],home:['home','家',7],we:['we','わたしたち',7],
 turning:['turning','回している',8],coming:['coming','来ている',8],doing:['doing','している',8],see:['see','会う（またね）',8],keeper:['keeper','守る人',8]
};
const PHRASES={'thank you':'thank_you','good night':'good_night'};
/* 名前など、単語ではないカード */
const LABELS={Hikari:'Hikari',Emma:'Emma',RoomB:'Room B'};

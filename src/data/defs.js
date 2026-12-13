/* ===== 話の情報 ===== */
const EPINFO=[null,
 {t:'Hello',ja:'はじめまして'},{t:'Same Day',ja:'同じ日'},{t:'Signs',ja:'英語の表示'},{t:'Rainy Day',ja:'雨の日'},
 {t:'I Am Hikari',ja:'わたしはヒカリ'},{t:'The Bracelet',ja:'ブレスレット'},{t:'Two Keys',ja:'2本の鍵'},{t:'Matane',ja:'またね'}];

/* ===== アイコン（ひらめき・持ち物・教える） ===== */
const _t=(g,c,s)=>`<text x="50" y="${s?62:70}" font-size="${s||64}" text-anchor="middle" font-weight="bold" fill="${c||'#fff'}" font-family="Consolas,Arial,sans-serif">${g}</text>`;
const _face=(eye,mouth,extra)=>`<circle cx="50" cy="52" r="38" fill="#ffe3cf" stroke="#7a5a3a" stroke-width="3"/>${eye}${mouth}${extra||''}`;
const _eo='<circle cx="37" cy="46" r="5" fill="#333"/><circle cx="63" cy="46" r="5" fill="#333"/>';
const ICON={
 light:'<circle cx="50" cy="40" r="24" fill="#ffe36b"/><rect x="40" y="62" width="20" height="18" fill="#9aa"/><g stroke="#ffe36b" stroke-width="4"><path d="M50 4v8M14 40h8M78 40h8M24 14l6 6M76 14l-6 6"/></g>',
 dark:'<rect x="6" y="6" width="88" height="88" rx="10" fill="#0a0d16"/><path d="M60 24a26 26 0 1 0 14 40a22 22 0 1 1 -14 -40z" fill="#c9d4ff"/>',
 door:'<rect x="26" y="8" width="48" height="84" fill="#7a5a3a" stroke="#3a2a1a" stroke-width="4"/><circle cx="64" cy="52" r="5" fill="#ffd36b"/>',
 water:'<path d="M30 20h40l-6 70h-28z" fill="#bfe9ff" stroke="#6ab" stroke-width="3"/><path d="M33 45h34l-4 42h-26z" fill="#4fb8ff"/>',
 yes:'<circle cx="50" cy="50" r="34" fill="none" stroke="#6ef0c8" stroke-width="12"/>',
 no:'<path d="M22 22L78 78M78 22L22 78" stroke="#ff6b6b" stroke-width="13" stroke-linecap="round"/>',
 sorry:'<circle cx="50" cy="30" r="16" fill="#ffe3cf"/><path d="M50 46 Q30 60 34 90 L66 90 Q70 60 50 46Z" fill="#5b7fb8"/><path d="M24 26 q-8 10 0 16" stroke="#9fdcff" stroke-width="4" fill="none"/>',
 thank_you:'<path d="M50 86 L16 50 A18 18 0 0 1 50 26 A18 18 0 0 1 84 50 Z" fill="#ff8fc8"/>',
 help:'<circle cx="50" cy="50" r="40" fill="#ff6b6b"/><rect x="44" y="22" width="12" height="36" rx="4" fill="#fff"/><circle cx="50" cy="72" r="7" fill="#fff"/>',
 look:'<path d="M8 50 Q50 10 92 50 Q50 90 8 50Z" fill="#fff" stroke="#333" stroke-width="3"/><circle cx="50" cy="50" r="16" fill="#2a4a7a"/><circle cx="55" cy="45" r="5" fill="#fff"/>',
 box:'<path d="M14 36 L50 20 L86 36 L86 78 L50 94 L14 78Z" fill="#c8a060" stroke="#7a5a2a" stroke-width="3"/><path d="M14 36 L50 52 L86 36 M50 52 V94" stroke="#7a5a2a" stroke-width="3" fill="none"/>',
 cold:'<g stroke="#9fdcff" stroke-width="6" stroke-linecap="round"><path d="M50 10V90M15 30L85 70M15 70L85 30"/></g>',
 red:'<rect x="15" y="15" width="70" height="70" rx="10" fill="#e84a4a"/>',blue:'<rect x="15" y="15" width="70" height="70" rx="10" fill="#3a7aee"/>',
 yellow:'<rect x="15" y="15" width="70" height="70" rx="10" fill="#f4d23a"/>',green:'<rect x="15" y="15" width="70" height="70" rx="10" fill="#3ec46a"/>',
 three:_t('3','#ffe9a8',72),five:_t('5','#ffe9a8',72),two:_t('2','#ffe9a8',72),seven:_t('7','#ffe9a8',72),
 key:'<circle cx="32" cy="50" r="18" fill="none" stroke="#f4d23a" stroke-width="9"/><path d="M50 50H88M74 50v14M84 50v10" stroke="#f4d23a" stroke-width="9" stroke-linecap="round"/>',
 food:'<path d="M50 14 L86 80 Q50 92 14 80Z" fill="#fff" stroke="#999" stroke-width="3"/><rect x="34" y="56" width="32" height="28" fill="#1f3a2a"/>',
 flashlight:'<rect x="12" y="40" width="50" height="22" rx="4" fill="#7f8fa0"/><path d="M62 36 L74 30 V72 L62 66Z" fill="#9fb0c0"/><path d="M76 34 L96 18 M76 51 H98 M76 68 L96 84" stroke="#ffe36b" stroke-width="5"/>',
 color:'<circle cx="34" cy="38" r="16" fill="#e84a4a"/><circle cx="66" cy="38" r="16" fill="#3a7aee"/><circle cx="50" cy="66" r="16" fill="#f4d23a"/>',
 left:_t('←','#8fdcff',80),right:_t('→','#8fdcff',80),go:_t('↑','#8fdcff',80),
 stop:'<path d="M32 8H68L92 32V68L68 92H32L8 68V32Z" fill="#e84a4a"/><rect x="26" y="44" width="48" height="12" fill="#fff"/>',
 in:'<rect x="18" y="34" width="64" height="54" fill="none" stroke="#c8a060" stroke-width="6"/><circle cx="50" cy="66" r="12" fill="#ff8fc8"/>',
 on:'<rect x="18" y="54" width="64" height="38" fill="#c8a060"/><circle cx="50" cy="38" r="12" fill="#ff8fc8"/>',
 under:'<rect x="12" y="24" width="76" height="10" fill="#c8a060"/><rect x="16" y="34" width="8" height="54" fill="#c8a060"/><rect x="76" y="34" width="8" height="54" fill="#c8a060"/><circle cx="50" cy="76" r="12" fill="#ff8fc8"/>',
 desk:'<rect x="10" y="30" width="80" height="12" fill="#a07a4a"/><rect x="14" y="42" width="10" height="48" fill="#a07a4a"/><rect x="76" y="42" width="10" height="48" fill="#a07a4a"/><rect x="56" y="42" width="30" height="22" fill="#8a6a3a"/>',
 exit:'<rect x="6" y="22" width="88" height="56" rx="6" fill="#2fae5a"/><circle cx="34" cy="36" r="6" fill="#fff"/><path d="M34 44 L28 60 L36 66 M30 50 L44 56 M28 60 L20 70" stroke="#fff" stroke-width="5" fill="none"/><path d="M58 50 H84 M74 40 L84 50 L74 60" stroke="#fff" stroke-width="5" fill="none"/>',
 danger:'<path d="M50 10 L92 86 H8Z" fill="#f4d23a" stroke="#333" stroke-width="4"/><rect x="45" y="36" width="10" height="28" fill="#333"/><circle cx="50" cy="74" r="6" fill="#333"/>',
 push:'<rect x="56" y="10" width="10" height="80" fill="#7f8fa0"/><path d="M10 50 H48 M36 36 L50 50 L36 64" stroke="#8fdcff" stroke-width="8" fill="none"/>',
 pull:'<rect x="34" y="10" width="10" height="80" fill="#7f8fa0"/><path d="M90 50 H52 M64 36 L50 50 L64 64" stroke="#8fdcff" stroke-width="8" fill="none" transform="translate(0 0)"/><path d="M14 50 H30" stroke="#8fdcff" stroke-width="8"/>',
 happy:_face('<path d="M30 46 Q37 38 44 46 M56 46 Q63 38 70 46" stroke="#333" stroke-width="4" fill="none"/>','<path d="M34 62 Q50 80 66 62" stroke="#333" stroke-width="4" fill="#c8506a"/>'),
 sad:_face(_eo,'<path d="M36 72 Q50 60 64 72" stroke="#333" stroke-width="4" fill="none"/>','<path d="M34 54 q-3 10 2 14" stroke="#4fb8ff" stroke-width="4" fill="none"/>'),
 scared:_face('<circle cx="37" cy="46" r="7" fill="#fff" stroke="#333" stroke-width="3"/><circle cx="63" cy="46" r="7" fill="#fff" stroke="#333" stroke-width="3"/>','<path d="M36 68 q5 -6 10 0 q5 6 10 0 q5 -6 10 0" stroke="#333" stroke-width="3" fill="none"/>','<path d="M80 26 q6 12 0 18 q-6 -6 0 -18" fill="#9fdcff"/>'),
 tired:_face('<path d="M30 48 H44 M56 48 H70" stroke="#333" stroke-width="4"/>','<ellipse cx="50" cy="68" rx="7" ry="5" fill="#a8505a"/>','<text x="76" y="24" font-size="22" fill="#bfe9ff" font-weight="bold">z</text>'),
 hungry:'<circle cx="50" cy="50" r="40" fill="#ffe3cf" stroke="#7a5a3a" stroke-width="3"/><path d="M30 60 q20 -20 40 0" stroke="#c8506a" stroke-width="5" fill="none"/><text x="34" y="46" font-size="24" fill="#a8505a" font-weight="bold">~~</text>',
 rainy:'<path d="M20 50 a18 18 0 0 1 22 -22 a22 22 0 0 1 40 10 a14 14 0 0 1 0 22 H24 a12 12 0 0 1 -4 -10z" fill="#9fb0c0"/><path d="M30 70 l-4 14 M50 70 l-4 14 M70 70 l-4 14" stroke="#4fb8ff" stroke-width="5" stroke-linecap="round"/>',
 sunny:'<circle cx="50" cy="50" r="22" fill="#ffc83a"/><g stroke="#ffc83a" stroke-width="6" stroke-linecap="round"><path d="M50 6v12M50 82v12M6 50h12M82 50h12M18 18l9 9M73 73l9 9M82 18l-9 9M27 73l-9 9"/></g>',
 cloudy:'<path d="M16 66 a18 18 0 0 1 22 -24 a22 22 0 0 1 42 8 a16 16 0 0 1 2 30 H22 a12 12 0 0 1 -6 -14z" fill="#c8d2dc"/>',
 candy:'<circle cx="50" cy="50" r="20" fill="#ff8fc8"/><path d="M30 50 L10 36 V64Z M70 50 L90 36 V64Z" fill="#ffb3d8"/>',
 cat:'<path d="M22 30 L30 10 L42 26 H58 L70 10 L78 30 V64 a28 26 0 0 1 -56 0Z" fill="#f4a24a"/><circle cx="38" cy="46" r="4" fill="#333"/><circle cx="62" cy="46" r="4" fill="#333"/><path d="M44 58 Q50 64 56 58" stroke="#333" stroke-width="3" fill="none"/>',
 dog:'<ellipse cx="50" cy="54" rx="30" ry="28" fill="#c8a070"/><ellipse cx="22" cy="42" rx="10" ry="22" fill="#8a6a3a"/><ellipse cx="78" cy="42" rx="10" ry="22" fill="#8a6a3a"/><circle cx="40" cy="48" r="4" fill="#333"/><circle cx="60" cy="48" r="4" fill="#333"/><ellipse cx="50" cy="62" rx="7" ry="5" fill="#333"/>',
 game:'<rect x="10" y="30" width="80" height="44" rx="20" fill="#5b7fb8"/><path d="M28 44v16M20 52h16" stroke="#fff" stroke-width="5"/><circle cx="66" cy="46" r="5" fill="#ff8fc8"/><circle cx="76" cy="56" r="5" fill="#6ef0c8"/>',
 friend:'<circle cx="34" cy="34" r="13" fill="#ffe3cf"/><circle cx="66" cy="34" r="13" fill="#f3d27a"/><path d="M14 88 Q16 54 34 52 Q52 54 52 88Z" fill="#ff8fc8"/><path d="M48 88 Q48 54 66 52 Q84 54 86 88Z" fill="#5b7fb8"/>',
 magician:'<path d="M50 6 L74 64 H26Z" fill="#5b3aa8"/><rect x="18" y="62" width="64" height="10" rx="4" fill="#5b3aa8"/><path d="M50 22 l3 7 7 0 -6 4 3 7 -7 -4 -7 4 3 -7 -6 -4 7 0z" fill="#ffe36b"/>',
 machine:'<circle cx="50" cy="50" r="34" fill="none" stroke="#5ff2d0" stroke-width="10"/><circle cx="50" cy="50" r="14" fill="#ff8fc8"/>',
 brave:'<path d="M50 8 L86 22 V50 Q86 78 50 94 Q14 78 14 50 V22Z" fill="#3a7aee" stroke="#ffe36b" stroke-width="5"/><path d="M50 30 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2z" fill="#ffe36b"/>',
 yesterday:'<rect x="16" y="20" width="68" height="64" rx="6" fill="#e8f0ff"/><rect x="16" y="20" width="68" height="16" fill="#e84a4a"/><path d="M66 62 H34 M44 52 L34 62 L44 72" stroke="#333" stroke-width="6" fill="none"/>',
 want:'<path d="M50 14 l9 18 20 3 -15 14 4 20 -18 -10 -18 10 4 -20 -15 -14 20 -3z" fill="#ffe36b"/><path d="M30 92 Q30 76 44 70" stroke="#ffe3cf" stroke-width="10" fill="none" stroke-linecap="round"/>',
 more:_t('+','#6ef0c8',90),
 with:'<circle cx="38" cy="50" r="22" fill="none" stroke="#ff8fc8" stroke-width="8"/><circle cx="62" cy="50" r="22" fill="none" stroke="#8fdcff" stroke-width="8"/>',
 family:'<circle cx="26" cy="30" r="11" fill="#ffe3cf"/><circle cx="74" cy="30" r="11" fill="#ffe3cf"/><circle cx="50" cy="48" r="9" fill="#ffe3cf"/><path d="M10 90 Q12 46 26 44 Q40 46 42 90Z" fill="#5b7fb8"/><path d="M58 90 Q60 46 74 44 Q88 46 90 90Z" fill="#c8506a"/><path d="M38 90 Q40 60 50 58 Q60 60 62 90Z" fill="#ff8fc8"/>',
 camera:'<rect x="10" y="30" width="80" height="54" rx="8" fill="#5b6a7a"/><rect x="32" y="20" width="30" height="14" fill="#5b6a7a"/><circle cx="50" cy="57" r="17" fill="#1a2a3a" stroke="#9fb0c0" stroke-width="4"/>',
 bracelet:'<circle cx="50" cy="50" r="30" fill="none" stroke="#ff8fc8" stroke-width="8" stroke-dasharray="6 4"/><path d="M50 14 L58 24 L50 34 L42 24Z" fill="#e8f8ff" stroke="#ff8fc8" stroke-width="2"/>',
 quartz:'<path d="M50 8 L72 34 L62 92 H38 L28 34Z" fill="#e8f8ff" stroke="#9fdcff" stroke-width="3"/><path d="M50 8 V92 M28 34 H72" stroke="#9fdcff" stroke-width="2"/>',
 forest:'<path d="M26 14 L44 54 H8Z M26 40 L46 84 H6Z" fill="#2f8a4a"/><path d="M70 8 L92 52 H48Z M70 36 L94 84 H46Z" fill="#3ec46a"/><rect x="22" y="84" width="8" height="10" fill="#7a5a3a"/><rect x="66" y="84" width="8" height="10" fill="#7a5a3a"/>',
 turn:'<circle cx="50" cy="50" r="30" fill="none" stroke="#8fdcff" stroke-width="7" stroke-dasharray="140 60"/><path d="M78 30 L84 50 L66 44Z" fill="#8fdcff"/><rect x="44" y="34" width="12" height="32" rx="4" fill="#f4d23a"/>',
 take:'<rect x="12" y="44" width="40" height="12" rx="4" fill="#f4d23a"/><path d="M60 50 H92 M80 38 L92 50 L80 62" stroke="#ff8fc8" stroke-width="7" fill="none"/>',
 ready:'<rect x="20" y="10" width="6" height="82" fill="#9fb0c0"/><path d="M26 12 H80 L70 28 L80 44 H26Z" fill="#6ef0c8"/>',
 meet:'<circle cx="26" cy="26" r="12" fill="#ffe3cf"/><circle cx="74" cy="26" r="12" fill="#f3d27a"/><path d="M14 90 V52 Q26 40 38 52 L50 60 L62 52 Q74 40 86 52 V90" fill="none" stroke="#ff8fc8" stroke-width="8" stroke-linejoin="round"/>',
 card01:'<rect x="14" y="24" width="72" height="52" rx="6" fill="#5ff2d0"/><rect x="22" y="34" width="28" height="18" fill="#0d3b3b"/>',
 idcard:'<rect x="12" y="20" width="76" height="60" rx="6" fill="#e8f0ff"/><circle cx="34" cy="46" r="11" fill="#9fb0c0"/><rect x="52" y="38" width="28" height="6" fill="#9fb0c0"/><rect x="52" y="52" width="22" height="6" fill="#9fb0c0"/><rect x="12" y="66" width="76" height="14" fill="#3a7aee"/>',
 keyA:'<circle cx="32" cy="50" r="18" fill="none" stroke="#5ff2d0" stroke-width="9"/><path d="M50 50H88M74 50v14M84 50v10" stroke="#5ff2d0" stroke-width="9" stroke-linecap="round"/>',
 keyB:'<circle cx="32" cy="50" r="18" fill="none" stroke="#ffb35f" stroke-width="9"/><path d="M50 50H88M74 50v14M84 50v10" stroke="#ffb35f" stroke-width="9" stroke-linecap="round"/>',
 friendjp:'<circle cx="34" cy="34" r="13" fill="#ffe3cf"/><circle cx="66" cy="34" r="13" fill="#f3d27a"/><path d="M14 88 Q16 54 34 52 Q52 54 52 88Z" fill="#ff8fc8"/><path d="M48 88 Q48 54 66 52 Q84 54 86 88Z" fill="#5b7fb8"/><path d="M50 18 l4 -8 4 8" stroke="#ff8fc8" stroke-width="3" fill="none"/>'
};
const ITEMS={card01:['データカード','card01'],idcard:['パパのIDカード','idcard'],keyA:['鍵A','keyA'],keyB:['鍵B','keyB'],flashlight:['懐中電灯','flashlight']};

/* ===== ひらめき ===== */
const HSETS={
 H1:{name:'身のまわりの物',ep:1,w:['light','dark','door','water']},
 H2:{name:'気持ちと返事',ep:1,w:['yes','no','sorry','thank_you']},
 H3:{name:'エマのしぐさ',ep:1,w:['help','look','box','cold']},
 H4:{name:'色',ep:2,w:['red','blue','yellow','green']},
 H5:{name:'数',ep:2,w:['three','five','two','seven']},
 H6:{name:'倉庫の物',ep:2,w:['key','food','flashlight','color']},
 H7:{name:'道案内',ep:3,w:['left','right','stop','go']},
 H8:{name:'どこにある？',ep:3,w:['in','on','under','desk']},
 H9:{name:'施設の表示',ep:3,w:['exit','danger','push','pull']},
 H10:{name:'気持ち',ep:4,w:['happy','sad','scared','tired']},
 H11:{name:'天気とおなか',ep:4,w:['rainy','sunny','cloudy','hungry']},
 H12:{name:'好きなもの',ep:4,w:['cat','dog','game','candy']},
 H13:{name:'エマの質問',ep:5,w:['magician','machine','brave','yesterday']},
 H14:{name:'映像のことば',ep:6,w:['want','more','with','family']},
 H15:{name:'記録室',ep:6,w:['camera','bracelet','quartz','forest']},
 H16:{name:'作戦のことば',ep:7,w:['turn','take','ready','meet']}
};

/* ===== 語順パズル ===== */
const PUZ={
 P1:{prompt:'エマに名前を伝えよう：「わたしの名前はヒカリです。」',ans:'my name is Hikari',cards:'name Hikari your is my you',memo:'M1',confirm:'my name is',
     kata:{'my name hikari':'Oh! My name is Hikari?','hikari':'Hikari? My name is Hikari?','name hikari':'Name… My name is Hikari?'}},
 P2:{p:'?',prompt:'エマに「水はどこ？」ときこう',ans:'where is water',cards:'water is where you my name',memo:'M2',confirm:'where',
     kata:{'where water':'Hmm… Where is water?','water where':'Hmm… Where is water?','water':'Water? Where is water?'}},
 P3:{p:'?',prompt:'エマが持っている物をきこう：「これはなに？」',ans:'what is this',cards:'this what is a key you',memo:'M3',confirm:'what this',
     kata:{'what this':'Hmm? What is this?','this what':'What is this?','what':'What? What is this?'}},
 P4:{prompt:'エマに教えよう：「これはかぎです。」',ans:'this is a key',cards:'key is this a what red',memo:'M3',confirm:'a key',
     kata:{'this key':'This is a key? Oh, a key!','key':'Key? This is a key?','this is key':'This is a key. Yes!'}},
 P5:{p:'.',prompt:'分かれ道。エマに「左に行って。」と伝えよう',ans:'go left',cards:'left go right stop',memo:'M4',confirm:'go left',
     kata:{'left':'Left? Go left?','left go':'Go left? OK!'}},
 P6:{prompt:'エマに「ドアを開けて。」と伝えよう',ans:'open the door',cards:'door the open close go',memo:'M4',confirm:'open the',
     kata:{'door open':'Open the door?','open door':'Open the door? OK!','door':'Door? Open the door?'}},
 P7:{p:'!',prompt:'エマをさそおう：「行こう！」',ans:"lets go",cards:"go lets stop come",memo:'M5',confirm:'lets',
     kata:{'go':"Go? …Let's go!"}},
 P8:{prompt:'好きなものを伝えよう：「わたしはおかしが好き。」',ans:'i like candy',cards:'candy like i you is cat',memo:'M6',confirm:'like candy',
     kata:{'like candy':'You… I like candy?','candy':'Candy? I like candy?','candy like':'I like candy?'}},
 P9:{prompt:'外のようすを伝えよう：「雨がふっている。」',ans:'it is rainy',cards:'rainy is it sunny you i',memo:'M7',confirm:'it rainy',
     kata:{'rainy':'Rainy? It is rainy.','is rainy':'It is rainy?'}},
 P10:{prompt:'エマに名乗ろう：「わたしはヒカリです。」',ans:'i am Hikari',cards:'am Hikari i are you',memo:'M8',confirm:'am',
     kata:{'i hikari':'I… I am Hikari?','hikari':'Hikari? You are Hikari?'}},
 P11:{prompt:'エマのことを言い当てよう：「あなたはエマです。」',ans:'you are Emma',cards:'Emma are you am i',memo:'M8',confirm:'are you',
     kata:{'you emma':'You are Emma? …Yes, I am Emma!','emma':'Emma? Yes, I am Emma.'}},
 P12:{prompt:'エマに伝えよう：「わたしはあなたの友だちです。」',ans:'i am your friend',cards:'friend your am i my are',memo:'M8',confirm:'your friend',
     kata:{'i your friend':'I am your friend?','friend':'Friend? You are my friend?','your friend':'Your friend? I am your friend?'}},
 P13:{prompt:'エマに答えよう：「わたしは魔法使いではありません。」',ans:'i am not a magician',cards:'magician not am a i are',memo:'M9',confirm:'not magician',
     kata:{'i not magician':'You are not a magician? OK…','not magician':'Not a magician? I am not a magician.'}},
 P14:{prompt:'ループのことを伝えよう：「今日は、きのうです。」',ans:'today is yesterday',cards:'yesterday today is tomorrow again',memo:'M10',confirm:'today yesterday',
     kata:{'today yesterday':'Today is yesterday? …Again?','today again':'Today… again? Today is yesterday?'}},
 P15:{prompt:'ブレスレットを見せよう：「わたしはブレスレットを持っています。」',ans:'i have a bracelet',cards:'bracelet have a i you quartz',memo:'M11',confirm:'have bracelet',
     kata:{'i bracelet':'I have a bracelet? Oh!','bracelet':'Bracelet? You have a bracelet.','have bracelet':'I have a bracelet?'}},
 P16:{p:'?',prompt:'エマにきこう：「水晶を持っている？」',ans:'do you have a quartz',cards:'quartz you have do a i',memo:'M11',confirm:'do quartz',
     kata:{'you have quartz':'Do I have a quartz?','you have a quartz':'Do I have a quartz?','quartz':'Quartz? Do I have a quartz?'}},
 P17:{prompt:'ヒカリの気持ちを英語で伝えよう：「わたしも、もっといっしょにいたい。」',ans:'i want to be with you more',cards:'want you with i more to be my',memo:'M12',confirm:'to be',
     kata:{'i want with you more':'You want to be with me more?','want with you':'You want to be with me?','i want you more':'I want to be with you more?'}},
 P18:{p:'?',prompt:'作戦を伝えよう：「制御室Bに行ける？」',ans:'can you go to RoomB',cards:'go RoomB you can to take',memo:'M13',confirm:'can to',
     kata:{'you go roomb':'Can I go to Room B?','go roomb':'Go to Room B? Can I go?','can go roomb':'Can I go to Room B?'}},
 P19:{prompt:'鍵の使い方を伝えよう：「鍵を回して。」',ans:'turn the key',cards:'key turn take the go',memo:'M4',confirm:'turn',
     kata:{'turn key':'Turn the key?','key turn':'Turn the key? OK.'}},
 P20:{p:'?',prompt:'インターホンできこう：「準備はいい？」',ans:'are you ready',cards:'ready you are am i',memo:'M14',confirm:'ready',
     kata:{'you ready':'Am I ready? Yes!','ready':'Ready? Yes, I am ready!'}},
 P21:{prompt:'合図をそろえよう：「3で鍵を回して。」',ans:'turn the key on three',cards:'three key turn on the take two',memo:'M4',confirm:'on three',
     kata:{'turn key three':'Turn the key… on three?','three turn':'On three, turn the key?','turn the key three':'Turn the key on three?'}},
 P22:{prompt:'エマに答えよう：「うん、わたしたちならできる。」',say:'Yes, we can.',ans:'yes we can',cards:'can we yes no you',memo:'M13',confirm:'we can',
     kata:{'we can':'We can? …Yes, we can!','yes can':'Yes… we can?'}},
 P23:{p:'!',prompt:'インターホンで実況しよう：「わたし、今、鍵を回してる！」',ans:'im turning the key',cards:'turning im the key turn i',memo:'M15',confirm:'im turning',
     kata:{'im turn the key':"I'm turning the key?",'i turning the key':"I'm turning the key!"}},
 P24:{p:'!',prompt:'最後に伝えよう：「またね、エマ！」',say:'See you, Emma!',ans:'see you Emma',cards:'you see Emma meet i',memo:'M16',confirm:'see',
     kata:{'see emma':'See… you? See you, Hikari!','you see emma':'See you…?'}}
};

/* ===== 文法メモ ===== */
const MEMOS={
 M1:{t:'My name is ～.',ja:'わたしの名前は～です。',ex:['My name is Hikari.','My name is Emma.'],note:'自分の名前を伝える形。my＝わたしの、name＝名前、is＝～です。'},
 M2:{t:'Where is ～?',ja:'～はどこ？',ex:['Where is water?','Where is the door?'],note:'場所をきく形。Where water? だけだとカタコト。is を入れると文になる。'},
 M3:{t:'What is this? / This is ～.',ja:'これはなに？／これは～です。',ex:['What is this?','This is a key.'],note:'物をきく・教える形。1つの物には a をつける（a key）。'},
 M4:{t:'～して。（命令文）',ja:'動きのことばを文の最初に置く。',ex:['Go left.','Open the door.','Turn the key.'],note:'「～して」と頼むときは、Go・Open・Turn などから始める。主語（I・you）はいらない。'},
 M5:{t:"Let's ～.",ja:'～しよう。',ex:["Let's go.","Let's open the door."],note:'さそうときの形。Let\'s のあとに動きのことばを置く。'},
 M6:{t:'I like ～.',ja:'わたしは～が好き。',ex:['I like candy.','I like cats.'],note:'好きなものを伝える形。Do you like ～? で「～は好き？」ときける。'},
 M7:{t:'It is ～.（天気）',ja:'（天気が）～です。',ex:['It is rainy.','It is sunny.'],note:'天気を言うときは It is から始める。It\'s と短くも言える。'},
 M8:{t:'I am ～. / You are ～.',ja:'わたしは～です。／あなたは～です。',ex:['I am Hikari.','You are Emma.','I am your friend.'],note:'I のときは am、you のときは are。is は「それ・その人」のとき。'},
 M9:{t:'I am not ～.',ja:'わたしは～ではありません。',ex:['I am not a magician.'],note:'am のあとに not を入れると「～ではない」になる。'},
 M10:{t:'Today is ～.',ja:'今日は～です。',ex:['Today is yesterday.','Today is rainy.'],note:'today＝今日、yesterday＝きのう、tomorrow＝明日。'},
 M11:{t:'I have ～. / Do you have ～?',ja:'～を持っています。／～を持っている？',ex:['I have a bracelet.','Do you have a quartz?'],note:'きくときは Do を文の最初に置く。'},
 M12:{t:'I want to ～.',ja:'～したい。',ex:['I want to be with you more.','I want to go home.'],note:'want to のあとに動きのことばを置く。be with you＝あなたといっしょにいる。'},
 M13:{t:'Can you ～? / We can ～.',ja:'～できる？／～できる。',ex:['Can you go to Room B?','Yes, we can.'],note:'can のあとに動きのことばを置く。きくときは Can を最初に。'},
 M14:{t:'Are you ～?',ja:'あなたは～？',ex:['Are you ready?','Are you OK?'],note:'You are ～. の are を前に出すと質問になる。'},
 M15:{t:"I'm ～ing.",ja:'今、～しているところ。',ex:["I'm turning the key!",'What are you doing?'],note:'今していることを言う形。I\'m（I am）のあとに ～ing。'},
 M16:{t:'See you.',ja:'またね。',ex:['See you, Emma!','See you tomorrow.'],note:'別れるときのあいさつ。「また会おうね」という気持ち。'}
};

/* ===== データカード ===== */
const DCARDS={
 dc01:{t:'01：緊急モード',b:'地震と落雷を検知したため、施設は緊急モードに入りました。<br>外へのドアはすべてロックされています。'},
 dc02:{t:'02：施設の名前',b:'ここは「クロノス・ラボ」。<br>山の中にある、時間（Time）の研究施設です。<br>研究の内容：権限がありません。'},
 dc03:{t:'03：入場記録',b:'研究員の避難：完了。<br>現在、施設の中にいる人数（入場記録）：0人。<br>救助の予定：ありません。'},
 dc04:{t:'04：研究の内容',b:'この施設では、量子力学を使った「タイムスリップ」の研究をしています。<br>中心となる装置の名前は「リワインダー」です。'},
 dc05:{t:'05：装置の暴走',b:'地震と落雷が重なり、リワインダーが暴走しました。<br>施設の中の時間は、毎晩0時に、朝7時へ巻きもどっています。'},
 dc06:{t:'06：クォーツと外のようす',b:'研究用のクォーツ（水晶振動子）は、時間の影響を受けません。<br>クォーツを身につけた人は、ループの記憶を持ち越せます。<br>研究用のクォーツは、施設に1つしかありません。<br>外では、捜索隊が森で子どもを探しています。'},
 dc07:{t:'07：停止の手順',b:'リワインダーを止めるには、制御室Aと制御室Bで、2本の鍵を同時に回します。<br>2つの部屋は遠く、インターホンでしか話せません。'},
 dc08:{t:'08：TK',b:'TK＝Time Keeper（タイムキーパー）。<br>この施設の時間を記録し、守るシステムです。<br>ループの間の時間も、すべて記録しています。'}
};

/* ===== 日本語を教える ===== */
const TEACH={
 T1:{prompt:'エマが指さしている物を、日本語で教えよう',icon:'water',opts:['みず','あかり','ドア','はこ'],ans:'みず'},
 T2:{prompt:'エマが赤い箱を指さしている。日本語で教えよう',icon:'red',opts:['あお','あか','きいろ','みどり'],ans:'あか'},
 T3:{prompt:'エマが「Friend?」ときいている。日本語で教えよう',icon:'friendjp',opts:['ともだち','かぞく','せんせい','ねこ'],ans:'ともだち'},
 T4:{prompt:'エマが笑顔で「Happy!」と言った。日本語で教えよう',icon:'happy',opts:['かなしい','こわい','うれしい','ねむい'],ans:'うれしい'}
};

/* ===== えらぶ（聞き取り・道案内など） ===== */
const CHOICES={
 C1:{q:'エマ「{The card is under the desk.}」<br>カードはどこにある？',opts:[['机の上',0],['机の下',1],['机の中',0]],ng:'エマ「No, no. Under! Under the desk!」'},
 C2:{q:'地図（日本語）：「研究室へは、1つ目の分かれ道を右」<br>エマが表示を読む：「{DANGER is left. LAB is right.}」<br>エマに英語で伝えよう',en:1,opts:[['Go left.',0],['Go right.',1],['Stop.',0]],ng:'エマ「Danger! No, no!」'},
 C3:{q:'地図（日本語）：「2つ目の分かれ道は、まっすぐ」<br>エマが表示を読む：「{EXIT is left. LAB is straight.}」<br>エマに英語で伝えよう',en:1,opts:[['Go straight.',1],['Go left.',0],['Go right.',0]],ng:'エマ「Exit? But… the door is locked.」'},
 C4:{q:'地図（日本語）：「最後の分かれ道は左。右は立入禁止」<br>エマが表示を読む：「{LAB is left. DANGER is right.}」<br>エマに英語で伝えよう',en:1,opts:[['Go right.',0],['Stop.',0],['Go left.',1]],ng:'エマ「Danger! Stop, stop!」'},
 C5:{q:'エマ「{Do you like cats?}」<br>なんて答える？',en:1,opts:[['Yes!',1],['No.',1]],ng:''},
 C6:{q:'ヒカリは知っている。このあとTKが言うことばを、先にエマに伝えよう',en:1,opts:[['Good night.',0],['Emergency mode.',1],['Hello, Emma.',0]],ng:'（ちがう。TKが最初に言うのは……）'},
 C7:{q:'映像のエマ「{I want to be with you more, Hikari.}」<br>この英語の意味は？',opts:[['ヒカリ、もう帰りたい',0],['ヒカリ、もっといっしょにいたい',1],['ヒカリ、雨がきらい',0]],ng:'（単語の意味を思い出そう。want＝したい、more＝もっと、with＝いっしょに）'}
};

/* ===== 鍵（ダイヤル） ===== */
const LOCKS={
 L1:{title:'色と数字の鍵',hint:['日本語の注意書き：「番号は 赤→青→黄 の順に入れる」','エマが読んだメモ：{RED three. BLUE five. YELLOW two.}'],dials:3,ans:[3,5,2]},
 L2:{title:'記録映像のさがし方',hint:['エマが読んだ記録表：{Camera seven. Time: six.}','カメラの番号と、時刻（夕方の何時か）を入れよう'],dials:2,labels:['カメラ','時刻'],ans:[7,6]}
};

/* ===== タイミング ===== */
const TIMINGS={T1:{prompt:'エマといっしょに、「three」で鍵を回そう！'}};

/* ===== ミッション ===== */
const MISSIONS={
 1:[{t:'あいさつのことばを確定しよう（hello・hi・good night）',w:['hello','hi','good_night']},{t:'英語で名前を伝えよう',m:'M1'},{t:'ひらめき「身のまわりの物」を確定しよう',h:'H1'}],
 2:[{t:'色のことばを確定しよう',h:'H4'},{t:'数のことばを確定しよう',h:'H5'},{t:'「What is this?」を使おう',m:'M3'}],
 3:[{t:'道案内のことばを確定しよう',h:'H7'},{t:'「～して」の文を使おう',m:'M4'},{t:'施設の表示を読めるようにしよう',h:'H9'}],
 4:[{t:'気持ちのことばを確定しよう',h:'H10'},{t:'「I like ～.」を使おう',m:'M6'},{t:'天気を英語で言おう',m:'M7'}],
 5:[{t:'「I am ～. / You are ～.」を使おう',m:'M8'},{t:'「I am not ～.」を使おう',m:'M9'},{t:'エマの質問のことばを確定しよう',h:'H13'}],
 6:[{t:'映像のことばを確定しよう',h:'H14'},{t:'「Do you have ～?」を使おう',m:'M11'},{t:'自分の気持ちを英語で伝えよう',m:'M12'}],
 7:[{t:'作戦のことばを確定しよう',h:'H16'},{t:'「Can you ～?」を使おう',m:'M13'},{t:'「Are you ready?」を使おう',m:'M14'}],
 8:[{t:'今していることを英語で言おう',m:'M15'},{t:'最後のあいさつをしよう',m:'M16'}]
};

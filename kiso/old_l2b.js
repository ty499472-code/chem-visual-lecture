/* 蒸留装置 */
function distApp(d0){
  var o="",W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",TH=10,c=Math.cos(TH*Math.PI/180),s=Math.sin(TH*Math.PI/180);
  /* 地面 */
  o+=G(d0,'<line x1="10" y1="326" x2="790" y2="326" style="stroke:var(--line);stroke-width:2"/>');
  /* スタンド1(フラスコ用)と三脚・金網・バーナー */
  o+=G(d0+.3,'<path d="M34 326 L34 100 M14 322 L80 322" style="'+W+'"/><path d="M34 118 L150 118" style="'+W+'"/><rect x="132" y="112" width="30" height="12" rx="3" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>');
  o+=G(d0+.6,'<path d="M104 262 L216 262" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M110 262 L92 326 M210 262 L228 326" style="'+W+'"/>');
  o+=G(d0+.9,'<rect x="152" y="296" width="16" height="30" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/><g class="flame"><path d="M160 268 C150 284 153 294 160 298 C167 294 170 284 160 268Z" class="fl1"/></g>');
  /* フラスコ(液は半分以下) */
  o+='<clipPath id="cpd"><circle cx="160" cy="212" r="45"/></clipPath>';
  o+=G(d0+1.2,'<rect x="112" y="228" width="96" height="40" clip-path="url(#cpd)" class="water" style="opacity:.85"/><path d="M150 168 L150 126 L170 126 L170 168" style="'+W+'"/><circle cx="160" cy="212" r="45" style="'+W+'"/>');
  /* 枝(つけ根は y=148〜160) */
  o+=G(d0+1.5,'<path d="M170 146 L252 172 M170 160 L252 186" style="'+W+'"/>');
  return o;
}
function distApp2(d0){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",TH=10,o="";
  /* 温度計 */
  o+=G(d0,'<rect x="142" y="104" width="36" height="22" rx="4" style="fill:#8A6D52;stroke:var(--ink);stroke-width:2"/><line x1="160" y1="30" x2="160" y2="148" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><circle cx="160" cy="152" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:2"/>');
  return o;
}
function condApp(d0){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",o="";
  /* 冷却器(250,170)を中心に10度傾ける */
  o+=G(d0,'<g transform="translate(250 170) rotate(10)"><rect x="0" y="-15" width="300" height="30" class="water" style="opacity:.45"/><path d="M0 -15 L300 -15 M0 15 L300 15 M0 -15 L0 15 M300 -15 L300 15" style="'+W+'"/><path d="M-6 -5 L312 -5 M-6 5 L312 5" style="stroke:var(--ink);stroke-width:2.5;fill:none"/><path d="M270 15 L270 34 M30 -15 L30 -34" style="'+W+'"/></g>');
  /* スタンド2 */
  o+=G(d0+.3,'<path d="M404 214 L404 322 M364 322 L444 322" style="'+W+'"/><path d="M404 212 L398 212" style="'+W+'"/><rect x="390" y="203" width="16" height="14" rx="3" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>');
  return o;
}
function recvApp(d0){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",o="";
  o+=G(d0,'<path d="M550 224 L590 236 L598 276" style="stroke:var(--ink);stroke-width:7;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M550 224 L590 236 L598 276" style="stroke:var(--surface);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  o+=G(d0+.4,'<path d="M586 262 L586 292 L548 324 L644 324 L606 292 L606 262" style="'+W+'"/><path d="M556 316 L636 316 L624 324 L558 324Z" class="water" style="opacity:.9"/>');
  o+=G(d0+.8,'<circle cx="598" cy="290" r="2.6" class="water"/><circle cx="598" cy="304" r="2.6" class="water"/>');
  return o;
}
L2.push(
/* 4 蒸留装置 */
{d:80,caps:[[0,"蒸留の装置を、部品ごとに見ていきます。まず、加熱する側です。液体を入れる枝付きフラスコを、スタンドで固定し、三脚の上の金網にのせて、ガスバーナーで加熱します。"],[10,"フラスコの口には、温度計をつけます。出ていく蒸気の温度をはかるためです。"],[16,"フラスコの枝から出た蒸気は、リービッヒ冷却器に入ります。冷却器の外側に冷却水を流して、蒸気を冷やし、液体にもどします。"],[26,"液体は、アダプターを通って、三角フラスコに集まります。"],[32,"ここからが出題のポイントです。全部で5つあります。"],[35,"①沸騰石を入れます。沸点をこえても沸騰しない状態から、急に激しく沸騰することを突沸といい、沸騰石は、これを防ぐために加えます。"],[46,"②液体の量は、フラスコの容量の半分以下にします。"],[53,"③温度計の球部は、枝のつけ根の高さに合わせます。はかりたいのは、出ていく蒸気の温度だからです。"],[62,"④冷却水は、冷却器の下の口から入れ、上の口から出します。下から上へ流すと、冷却器の中が水で満たされ、よく冷やせます。"],[72,"⑤三角フラスコは、密栓しません。密閉すると、中の圧力が高くなって危険です。"]],
 svg:function(){
  var o=distApp(.3)+distApp2(10.4)+condApp(16.3)+recvApp(26.2);
  /* 沸騰石・泡 */
  [[140,250],[162,256],[182,250]].forEach(function(p,i){o+=dotc(p[0],p[1],3.5,"#fff",35.2+i*.1,1.2);});
  /* 名称 */
  o+=lab(48,200,"スタンド",1.8)+lab(180,40,"温度計",11)+lab(236,250,"枝付きフラスコ",1.8)+ldr(232,246,204,236,2)+lab(232,296,"三脚・金網",2.2)+lab(172,318,"ガスバーナー",2.4,"start",14);
  o+=lab(330,140,"リービッヒ冷却器",17.4)+lab(600,196,"アダプター",27)+lab(650,300,"三角フラスコ",27.4);
  /* 冷却水の矢印と文字 */
  o+=lab(500,276,"冷却水 入",62.4,"end",15)+lab(284,136,"出",62.4,"end",15);
  o+=G(62.6,'<path d="M510 256 L510 236" style="stroke:var(--accent);stroke-width:3.5;fill:none"/><path d="M510 230 L504 242 L516 242Z" style="fill:var(--accent)"/><path d="M286 146 L286 166" style="stroke:var(--accent);stroke-width:3.5;fill:none"/><path d="M286 172 L280 160 L292 160Z" style="fill:var(--accent)"/>');
  /* 番号 */
  o+=num(1,136,254,35.2)+num(2,226,226,46.2)+num(3,194,152,53.2)+num(4,520,252,62.2)+num(5,614,254,72.2);
  o+=G(46,'<line x1="112" y1="228" x2="216" y2="228" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=G(53,'<line x1="160" y1="152" x2="250" y2="165" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=tg("出題ポイント",32);
  o+=lab(630,236,"すき間",72.4,"start",14);
  return o;}},
/* 5 分留 */
{d:30,caps:[[0,"分留は、沸点の異なる2種類以上の液体の混合物を、加熱して、異なる温度で蒸留して分ける方法です。"],[7,"例は、液体空気です。液体空気は、液体の窒素と酸素などの混合物です。"],[13,"窒素の沸点は −196℃、酸素の沸点は −183℃です。液体空気をゆっくり温めると、沸点の低い窒素が先に気体になって出てきます。"],[23,"石油も、分留でガソリン、灯油、軽油などに分けます。沸点の低い成分から、順に取り出します。"]],
 svg:function(){
  var o="";
  o+='<g class="fadein" style="--d:.3s"><line x1="120" y1="40" x2="120" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><path d="M120 34 L114 48 L126 48Z" style="fill:var(--ink)"/></g>'+tt(120,24,"温度",.4,16,"mut")+tt(36,316,"低",.6,17,"mut")+tt(36,66,"高",.6,17,"mut");
  o+=cardR(190,40,260,110,13.4)+tt(320,78,"液体空気を温める",13.6,18,"mut")+tt(320,112,"−196℃ N₂ が気体に",14,20,"nm")+tt(320,138,"−183℃ O₂ が気体に",17,20,"nm");
  o+=cardR(480,40,290,110,23.4)+tt(625,78,"石油の分留",23.6,18,"mut")+tt(625,112,"低い温度:ガソリン",24,19,"nm")+tt(625,138,"高い温度:灯油・軽油",26,19,"nm");
  o+=cardR(190,176,580,110,7.4)+tt(480,214,"沸点の低い成分から先に出る",7.8,24,"hv")+tt(480,252,"蒸留:溶けた固体を含む液体から液体を取り出す  分留:液体どうしを分ける",9,15,"cl");
  return o;}},
/* 6 昇華法 */
{d:40,caps:[[0,"昇華法は、固体が液体を経ずに直接気体になる変化、昇華を利用した分離法です。"],[7,"昇華しやすい物質には、ヨウ素、ドライアイス(固体の二酸化炭素)、ナフタレンなどがあります。"],[15,"ガラスの破片や砂が混じったヨウ素を加熱すると、ヨウ素だけが気体になり、砂は残ります。"],[24,"上に冷水を入れたフラスコをのせて冷やすと、気体のヨウ素が固体にもどって、フラスコの底に付きます。"],[33,"ポイントは、混合物を下で加熱することと、上を冷やすことです。温水では、冷えないので、固体になりません。"]],
 svg:function(){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",o="";
  o+=G(.3,'<line x1="100" y1="326" x2="700" y2="326" style="stroke:var(--line);stroke-width:2"/><path d="M520 326 L520 70 M490 322 L560 322" style="'+W+'"/><path d="M520 96 L310 96" style="'+W+'"/>');
  /* ビーカー+混合物 */
  o+=G(.6,'<path d="M240 200 L240 272 L360 272 L360 200" style="'+W+'"/>');
  [[256,266],[272,268],[290,264],[306,268],[324,265],[342,268],[352,262]].forEach(function(p,i){o+=dotc(p[0],p[1],5,"#C9A877",1+i*.05,1);});
  [[264,258],[298,258],[330,260]].forEach(function(p,i){o+=dotc(p[0],p[1],4.5,"#4B2A7B",1.2+i*.05,1);});
  o+=G(1.5,'<path d="M200 280 L400 280" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M212 280 L192 326 M388 280 L408 326" style="'+W+'"/>');
  o+=G(1.8,'<rect x="292" y="296" width="16" height="30" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/><g class="flame"><path d="M300 286 C292 298 294 306 300 308 C306 306 308 298 300 286Z" class="fl1"/></g>');
  /* 冷水の入ったフラスコ */
  o+='<clipPath id="cps"><circle cx="300" cy="150" r="52"/></clipPath>';
  o+=G(24,'<rect x="246" y="130" width="108" height="76" clip-path="url(#cps)" style="fill:#7FB6E8;opacity:.8"/>');
  o+=G(.8,'<circle cx="300" cy="150" r="52" style="'+W+'"/><path d="M290 100 L290 60 L310 60 L310 100" style="'+W+'"/>');
  o+=G(24,'<circle cx="300" cy="150" r="52" style="fill:#7FB6E8;opacity:.0"/>');
  /* 気体ヨウ素の上昇 */
  [[272,234],[300,228],[328,234]].forEach(function(p,i){o+=G(16+i*.3,'<path d="M'+p[0]+' '+p[1]+' q-6 -10 0 -20 q6 -10 0 -20" style="stroke:#8E5BC4;stroke-width:3;fill:none;opacity:.85"/>');});
  /* 付着したヨウ素 */
  [[276,201],[288,205],[300,206],[312,205],[324,201]].forEach(function(p,i){o+=dotc(p[0],p[1],3.8,"#4B2A7B",27+i*.2,1);});
  o+=lab(410,230,"砂とヨウ素の混合物",3,"start",15)+ldr(404,226,350,252,3.2)+lab(410,150,"冷水を入れたフラスコ",24,"start",15)+ldr(404,146,354,150,24.2)+lab(410,200,"ヨウ素の結晶",27,"start",15)+ldr(404,196,330,204,27.2)+lab(410,296,"加熱",1.8,"start",15);
  o+=tg("入試ポイント",33)+tt(660,150,"冷水",24.4,22,"hv");
  return o;}},
/* 7 再結晶 */
{d:50,caps:[[0,"再結晶は、温度によって物質が溶ける量が変わることを利用して、固体を結晶として取り出す方法です。"],[8,"100gの水に溶ける物質の最大の質量(g)を、溶解度といいます。溶解度は、温度によって変わります。"],[18,"硝酸カリウムは、温度が高いほど、溶解度が大きく増えます。一方、少量の硫酸銅(Ⅱ)は、ほとんど増減しません。"],[28,"少量の硫酸銅(Ⅱ)五水和物をふくむ硝酸カリウムを、熱水に溶かして、冷やします。"],[36,"冷やすと、溶解度の大きく下がる硝酸カリウムだけが、結晶として出てきます。"],[43,"不純物は少量で、溶解度に達していないので、溶液に溶けたままです。ろ過すると、純粋な硝酸カリウムが得られます。"]],
 svg:function(){
  var o="",X0=80,Y0=290,XW=330,YH=240;
  o+=G(.3,'<path d="M'+X0+' '+(Y0-YH-10)+' L'+X0+' '+Y0+' L'+(X0+XW+10)+' '+Y0+'" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>')+tt(X0+4,28,"溶解度(g/水100g)",8.4,15,"mut","start")+tt(X0+XW,Y0+34,"温度(℃)",8.6,15,"mut","end");
  /* 硝酸カリウム: 0,20,40,60,80 → 13,32,64,110,169 */
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],C=[[0,14],[20,20],[40,29],[60,40],[80,55]];
  function pts(a){return a.map(function(p){return (X0+p[0]*4)+','+(Y0-p[1]*1.3);}).join(' ');}
  o+=G(18.4,'<polyline points="'+pts(K)+'" style="stroke:var(--flame);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+268,Y0-169*1.3-4,"硝酸カリウム",18.6,15,"hv","end");
  o+=G(19.4,'<polyline points="'+pts(C)+'" style="stroke:#3D7DCA;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+250,Y0-22,"硫酸銅(Ⅱ)",19.6,15,"nm","end");
  [0,20,40,60,80].forEach(function(t,i){o+=tt(X0+t*4,Y0+18,t,8.8,13,"mut");});
  /* 右: 操作 */
  o+=cardR(470,30,150,150,28.2)+tt(545,56,"熱水(高温)",28.4,15,"nm")+G(28.6,'<path d="M495 76 L495 150 Q495 160 505 160 L585 160 Q595 160 595 150 L595 76" class="glass" style="stroke-width:2.5"/><path d="M497 100 L497 150 Q497 158 505 158 L585 158 Q593 158 593 150 L593 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  o+=arr1(626,105,672,34)+tt(650,90,"冷やす",34.2,14,"mut");
  o+=cardR(680,30,100,150,36)+tt(730,56,"冷却後",36.2,15,"nm")+G(36.4,'<path d="M696 76 L696 150 Q696 160 706 160 L754 160 Q764 160 764 150 L764 76" class="glass" style="stroke-width:2.5"/><path d="M698 100 L698 150 Q698 158 706 158 L754 158 Q762 158 762 150 L762 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  [[712,150],[730,153],[746,150],[722,144],[738,145]].forEach(function(p,i){o+=dotc(p[0],p[1],4.5,"#fff",36.6+i*.1,1.2);});
  o+=tt(730,196,"KNO₃ 結晶",36.8,14,"hv")+tt(545,196,"全部溶けている",28.8,14,"mut");
  o+=cardR(470,220,310,76,43)+tt(625,250,"少量の不純物(CuSO₄)は",43.2,16,"nm")+tt(625,276,"溶液に残る → ろ過で分離",43.6,16,"nm");
  return o;}},
/* 8 抽出 */
{d:56,caps:[[0,"抽出は、液体への溶けやすさの違いを利用して、混合物から目的の物質だけを溶媒に溶かし出す方法です。"],[8,"装置は、分液ろうとです。ろうとの上には栓、下には活栓があり、スタンドの輪に固定します。"],[18,"ヨウ素ヨウ化カリウム水溶液は、褐色です。水と混ざらないヘキサンを加えて、よく振り混ぜます。ヨウ素は水よりヘキサンに溶けやすいので、ヘキサンの方に移ります。"],[32,"静置すると、ヘキサンの密度は 0.65g/cm³ と水より小さいので、ヘキサン層が上、水溶液が下に分かれます。ヨウ素が溶けたヘキサン層は、赤紫色です。"],[44,"上層・下層を分けるときは、栓を外して、活栓を開き、下の層から先に出します。"],[51,"ここでのポイントは、操作名が抽出であること、器具が分液ろうとであること、ヨウ素がヘキサンに溶けやすいことです。"]],
 svg:function(){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",o="";
  o+=G(.3,'<path d="M250 326 L250 74 M220 322 L310 322" style="'+W+'"/><ellipse cx="330" cy="168" rx="46" ry="6" style="'+W+'"/><path d="M250 168 L284 168" style="'+W+'"/>');
  /* 分液ろうと */
  o+='<clipPath id="cpx"><path d="M330 62 L330 100 C288 120 282 160 296 196 C306 218 322 232 328 240 L332 240 C338 232 354 218 364 196 C378 160 372 120 330 100"/></clipPath>';
  o+=G(8.4,'<path d="M330 62 L330 100 C288 120 282 160 296 196 C306 218 322 232 328 240 L332 240 C338 232 354 218 364 196 C378 160 372 120 330 100" style="'+W+'"/><path d="M330 100 L330 56" style="stroke:var(--ink);stroke-width:12;stroke-linecap:butt;opacity:.0"/><rect x="316" y="46" width="28" height="16" rx="4" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/><path d="M330 240 L330 268" style="'+W+'"/><rect x="318" y="242" width="24" height="10" rx="2" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:2.5"/><line x1="342" y1="247" x2="360" y2="247" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>');
  o+=G(18.4,'<rect x="270" y="150" width="120" height="100" clip-path="url(#cpx)" style="fill:#D9B58E;opacity:.75"/>');
  o+=G(32.4,'<rect x="270" y="100" width="120" height="58" clip-path="url(#cpx)" style="fill:#B04DA8;opacity:.75"/><line x1="278" y1="158" x2="382" y2="158" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3"/>');
  /* 受け皿 */
  o+=G(8.6,'<path d="M300 290 L300 322 L360 322 L360 290" style="'+W+'"/>');
  /* ラベル */
  o+=lab(410,56,"栓",8.8)+ldr(404,52,346,54,9)+lab(410,247,"活栓(コック)",9.2)+ldr(404,243,362,247,9.4)+lab(130,168,"輪",9.6,"start")+ldr(160,164,248,168,9.8);
  o+=lab(410,130,"上層:ヘキサン層",32.8)+ldr(404,126,376,126,33)+lab(410,200,"下層:水溶液",32.8)+ldr(404,196,376,198,33);
  o+=lab(410,330,"ヘキサンの密度 0.65 g/cm³(水より小さい)",33.4,"start",15);
  o+=tt(40,60,"分液ろうと",8.4,22,"nm","start");
  /* 右: 答え */
  o+=cardR(560,40,220,170,51)+tt(670,72,"操作名:抽出",51.2,18,"hv")+tt(670,106,"器具:分液ろうと",51.8,18,"hv")+tt(670,140,"ヘキサン層:上層",52.4,18,"hv")+tt(670,174,"ヨウ素:ヘキサンに溶けやすい",53,15,"hv");
  o+=tg("入試ポイント",51);
  return o;}},
/* 9 クロマトグラフィー */
{d:34,caps:[[0,"クロマトグラフィーは、物質が、ろ紙などの表面に付く強さ(吸着のされやすさ)の違いを利用して、成分を分ける方法です。ろ紙を使うときは、とくにペーパークロマトグラフィーといいます。"],[12,"水性ペンのインクをろ紙につけ、ろ紙の先端を、水にひたします。水が上がるにつれて、インクの色素が移動します。"],[22,"吸着されにくい色素は速く、吸着されやすい色素はゆっくり進むので、色素が分かれます。"],[29,"ポイントは、インクの点が、水面より上にあることです。点が水にひたると、色素が溶け出してしまいます。"]],
 svg:function(){
  var W="stroke:var(--ink);stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round",o="";
  o+=G(.3,'<path d="M160 230 L160 316 L300 316 L300 230" style="'+W+'"/><path d="M162 270 L162 314 L298 314 L298 270Z" class="water" style="opacity:.8"/><line x1="110" y1="40" x2="350" y2="40" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>');
  o+=G(.8,'<rect x="205" y="40" width="50" height="244" style="fill:var(--surface);stroke:var(--muted);stroke-width:2"/><line x1="205" y1="248" x2="255" y2="248" style="stroke:var(--accent);stroke-width:1.5;stroke-dasharray:4 3"/>');
  o+=G(12,'<rect x="206" y="270" width="48" height="14" style="fill:#B6D5EE;opacity:.8"/>');
  o+=dotc(230,248,5,"#555",1.4,0);
  o+=G(16,'<rect x="206" y="228" width="48" height="42" style="fill:#B6D5EE;opacity:.8"/>');
  o+=G(22,'<circle cx="217" cy="100" r="7" style="fill:#D8423B"/><circle cx="231" cy="150" r="7" style="fill:#E2B92E"/><circle cx="245" cy="212" r="7" style="fill:#3D7DCA"/>');
  o+=lab(380,248,"原点(インクの点)",1.6,"start",16)+ldr(374,244,262,248,1.8)+lab(380,282,"水面",.8,"start",16)+ldr(374,278,300,272,1)+lab(380,100,"吸着されにくい → 速く進む(赤)",22.4,"start",16)+lab(380,212,"吸着されやすい → ゆっくり(青)",24,"start",16)+ldr(374,96,256,100,22.6)+ldr(374,208,258,212,24.2);
  o+=tg("入試ポイント",29)+lab(380,320,"原点は水面より上",29.4,"start",18);
  return o;}},
/* 10 まとめ */
{d:56,caps:[[0,"最後に、分離法の選択問題です。(1)少量の硫酸銅(Ⅱ)五水和物を含む硝酸カリウムから、硝酸カリウムの結晶を取り出す。答えは、再結晶です。"],[11,"(2)液体空気を徐々に温めて、窒素だけを気体にして取り出す。答えは、分留です。"],[21,"(3)水性ペンのインクを、ろ紙につけて、ろ紙の先端を水にひたし、色素を分離する。答えは、クロマトグラフィーです。"],[31,"(4)塩化銀の沈殿を含む水溶液から、塩化銀を取り出す。沈殿は水に溶けない固体なので、答えは、ろ過です。"],[41,"(5)茶葉に熱湯を加えて、お茶に含まれる成分を湯に溶かし出す。答えは、抽出です。"],[50,"キーワードは、沈殿ならろ過、温度による溶解度の差なら再結晶、沸点の差なら蒸留・分留です。"]],
 svg:function(){
  var Q=[["(1)","少量の CuSO₄・5H₂O を含む KNO₃ から KNO₃ を取り出す","再結晶",11],["(2)","液体空気を温め、N₂ だけを気体にして取り出す","分留",21],["(3)","水性ペンのインクを、ろ紙で色素に分ける","クロマトグラフィー",31],["(4)","塩化銀の沈殿を含む水溶液から AgCl を取り出す","ろ過",41],["(5)","茶葉に熱湯を加え、成分を湯に溶かし出す","抽出",50]],o="";
  Q.forEach(function(q,i){var y=48+i*54,d=q[3]-10.8;d=[.3,11,21,31,41][i];o+=cardR(30,y,740,46,d)+tt(48,y+31,q[0],d+.1,17,"mut","start")+tt(90,y+31,q[1],d+.2,17,"cl","start")+tt(752,y+31,q[2],[9.5,17.5,29.5,37.5,46][i],20,"hv","end");});
  o+=tg("入試ポイント",50);
  return o;}}
);

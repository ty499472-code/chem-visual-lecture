/* ===== 第2回 補足(図録) ===== */
var SFC="fill:var(--surface);",RB="#CFC7B8";
function ko(d,inner){return '<g class="out" style="--d:'+d+'s">'+inner+'</g>';}
L2.splice(11,0,
/* 11 吸引ろ過 */
{d:66,caps:[[0,"ふつうのろ過では時間がかかるときは、吸引ろ過を行います。装置は、ブフナー漏斗、吸引瓶、アスピレーターなどでできています。"],[13,"アスピレーターに水を流すと、まわりの空気が水といっしょに流れ出ます。そのため、吸引瓶の中の空気が、次々と吸い出されます。吸引瓶とアスピレーターの間に、安全瓶をつけることもあります。"],[28,"まず、ろ紙を溶媒でぬらして吸引し、ろ紙を漏斗に密着させます。そして、吸引しながら、試料をガラス棒に伝わらせて注ぎます。"],[44,"ろ過が終わったら、沈殿を純水で洗います。"],[50,"吸引ろ過を終えるときは、先に吸引瓶からゴム管を外します。そのあとで、水を止めます。水を先に止めると、水が逆流してしまうからです。"]],
 svg:function(){
  var o="";
  /* ブフナー漏斗 */
  o+=G(.3,'<rect x="105" y="70" width="130" height="55" style="'+KS+';'+SFC+'"/><line x1="108" y1="118" x2="232" y2="118" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:3 3"/><rect x="160" y="125" width="20" height="26" style="'+KS+';'+SFC+'"/>');
  o+=G(3,GW.stopper(170,148,40,32,20));
  /* ろ紙 */
  o+=G(4,'<rect id="rp" x="110" y="112" width="120" height="5" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');
  /* 吸引瓶 */
  o+=G(.8,GW.flaskE(170,300,150,32,150,90,{anim:[34,10,.04,1],lv:.28}));
  /* 安全瓶 */
  o+=G(5,GW.flaskE(385,300,110,28,130,70,{})+GW.stopper(385,160,40,32,16));
  /* アスピレーター・蛇口・流し */
  o+=G(7,'<rect x="560" y="28" width="70" height="20" rx="4" style="'+KS+';'+SFC+'"/><rect x="580" y="48" width="20" height="38" style="'+KS+';'+SFC+'"/><path d="M575 86 L605 86 L605 240 L596 262 L584 262 L575 240 Z" style="'+KS+';'+SFC+'"/><rect x="520" y="300" width="140" height="18" rx="4" style="'+KS+';'+SFC+'"/>');
  /* ゴム管(吸引瓶→安全瓶:外せる) */
  o+=G(6,'<g class="trv" style="--d:50.5s;--dur:1.6s;--mx:0px;--my:-46px">'+tube("M186 190 L372 190",9,RB)+'</g>');
  o+=G(6,tube("M398 190 L575 190",9,RB));
  /* 水の流れ・空気の流れ */
  var w="",a="",i;
  for(i=0;i<7;i++)w+=mvd(590,92,0,206,1.4,13+i*.2,3.4,"#4FA0E0");
  w=ko(56,w);
  for(i=0;i<5;i++)a+=mvd(192,190,168,0,2.2,14+i*.44,3,"#8A8F94")+mvd(402,190,168,0,2.2,14+i*.44,3,"#8A8F94");
  a=ko(50.6,a);
  o+=w+a;
  /* ラベル */
  o+=lab(255,92,"ブフナー漏斗",1,"start")+ldr(236,92,252,90,1.2);
  o+=lab(255,128,"ろ紙",2,"start")+ldr(232,116,252,124,2.2);
  o+=lab(255,262,"吸引瓶",3,"start")+ldr(224,262,252,258,3.2);
  o+=lab(452,262,"安全瓶",4,"start")+ldr(440,260,449,258,4.2);
  o+=lab(275,176,"ゴム管",5,"middle");
  o+=lab(620,170,"アスピレーター",6,"start")+ldr(606,170,617,166,6.2);
  o+=lab(640,34,"水道水",7,"start");
  /* ろ紙をぬらす */
  o+=ko(34,G(28,'<rect x="112" y="108" width="116" height="9" style="fill:#7FB6E8;opacity:.8"/>')+lab(255,152,"溶媒でぬらして密着",28.4,"start"));
  /* 試料を注ぐ */
  var p="";
  p+=G(31,'<line x1="104" y1="34" x2="150" y2="102" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>');
  for(i=0;i<8;i++)p+=mvd(108,40,38,58,1.2,32+i*.7,3.5,"#7FB6E8");
  p+=lab(200,48,"試料をガラス棒に伝わらせて注ぐ",31.4,"start");
  o+=ko(44,p);
  o+=ko(51,G(33,'<rect x="112" y="92" width="116" height="20" style="'+LQ+'"/>'));
  /* 純水で洗う */
  var q="";for(i=0;i<5;i++)q+=mvd(140+i*16,58,0,52,1,44.3+i*.4,3,"#4FA0E0");
  q+=lab(200,48,"純水で沈殿を洗う",44.4,"start");
  o+=ko(49.5,q);
  /* 手順番号 */
  o+=num(1,300,222,51)+num(2,545,44,56.5);
  o+=tt(300,334,"①ゴム管を外す → ②水を止める",52,20,"hv");
  o+=ko(66,"");
  return o;}},
/* 12 ろ紙の折り方・選び方 */
{d:48,caps:[[0,"ろ紙は、円形のものを半分に折り、さらに4分の1に折ります。これを円錐状に開いて、漏斗にはめます。"],[14,"ひだ折りろ紙を使うと、ろ紙の表面積が大きくなるので、ろ過にかかる時間を短縮できます。"],[26,"ろ紙は、折ったときに漏斗より一回り小さくなるものを選びます。"],[36,"試料は、ろ紙の上端から1センチメートル程度の所をこえないように注ぎます。ろ過が終わったら、沈殿を純水で洗います。"]],
 svg:function(){
  var o=cardR(20,44,460,150,.2)+cardR(500,44,280,150,13)+cardR(20,206,760,126,25);
  var S="stroke:var(--ink);stroke-width:2;fill:#fff;stroke-linejoin:round";
  o+=G(1,'<circle cx="80" cy="110" r="34" style="'+S+'"/>')+tt(80,172,"円形のろ紙",1.2,15,"cl");
  o+=arr1(122,110,150,3)+G(4,'<path d="M178 110 A34 34 0 0 1 246 110 Z" style="'+S+'"/>')+tt(212,172,"半分に折る",4.2,15,"cl");
  o+=arr1(262,110,290,6.5)+G(7,'<path d="M330 120 L330 86 A34 34 0 0 1 364 120 Z" style="'+S+'"/>')+tt(338,172,"4分の1に折る",7.2,15,"cl");
  o+=arr1(382,110,404,9)+G(10,'<path d="M424 80 L444 130 L464 80" style="'+S+'"/><ellipse cx="444" cy="80" rx="20" ry="6" style="'+S+'"/>')+tt(444,172,"円錐に開く",10.2,15,"cl");
  /* ひだ折り */
  var pts=[],k;for(k=0;k<24;k++){var r=k%2?30:40,an=k*Math.PI/12;pts.push((640+r*Math.cos(an)).toFixed(1)+","+(120+r*Math.sin(an)).toFixed(1));}
  o+=tt(640,74,"ひだ折りろ紙",13.2,18,"nm")+G(14,'<polygon points="'+pts.join(" ")+'" style="'+S+'"/>');
  o+=tt(640,180,"表面積が大きい → 速い",16,15,"hv");
  /* 漏斗とろ紙 */
  o+=G(25.4,'<polygon points="70,222 250,222 170,300 170,324 150,324 150,300" style="'+KS+';'+SFC+'"/>');
  o+=G(26,'<polygon points="82,232 238,232 158,302" style="fill:#fff;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(36,'<line x1="90" y1="252" x2="230" y2="252" style="stroke:var(--flame);stroke-width:2.5;stroke-dasharray:6 4"/><path d="M262 232 L262 252 M256 238 L262 232 L268 238 M256 246 L262 252 L268 246" style="stroke:var(--ink);stroke-width:2;fill:none"/>');
  o+=lab(290,228,"ろ紙は漏斗より一回り小さく",26.5,"start",17)+lab(290,262,"試料は上端から約1cm下まで",36.4,"start",17)+lab(290,296,"ろ過後は沈殿を純水で洗う",41,"start",17);
  o+=tg("補足",40);
  return o;}},
/* 13 保温漏斗・水浴・油浴 */
{d:50,caps:[[0,"熱いうちにろ過したいときは、保温漏斗を使います。保温漏斗は、漏斗のまわりに熱い水を入れ、横から加熱できる構造になっています。"],[14,"熱水に溶かした試料を、保温漏斗でろ過します。冷めないので、漏斗の中で結晶が出てしまうことを防げます。ろ液は、冷却して結晶を析出させます。"],[28,"一定の温度で加熱し続けたいときは、水浴や油浴を使います。100℃以下なら水を、100℃以上なら油を入れます。"],[41,"引火しやすい物質を加熱するときは、直火や水浴ではなく、マントルヒーターを使います。"]],
 svg:function(){
  var o=cardR(20,44,290,286,.2)+cardR(325,44,185,286,27)+cardR(525,44,255,286,34);
  /* 保温漏斗 */
  o+=tt(165,76,"保温漏斗",1,20,"nm");
  o+=G(1.5,'<polygon points="50,96 280,96 185,236 185,288 145,288 145,236" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/>');
  o+=G(2.5,'<polygon points="72,100 258,100 172,232 158,232" style="'+SFC+'stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(3,'<rect x="168" y="232" width="0" height="0"/><path d="M280 96 L300 86" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M62 128 L36 190" style="stroke:var(--ink);stroke-width:7;stroke-linecap:round"/>');
  o+=flameIc(34,230,.9,"var(--flame2)",3.5,1);
  o+=lab(220,90,"注水口",4,"start",14)+lab(56,252,"加熱部",5,"start",14);
  o+=lab(262,172,"熱水",6,"start",14)+ldr(258,166,230,160,6.2)+tt(175,122,"試料",14.2,15,"cl");
  /* ろ過 */
  o+=G(14,'<rect x="100" y="104" width="150" height="26" style="'+LQ+';opacity:.8"/>');
  for(var i=0;i<5;i++)o+=mvd(165,232,0,56,1,15+i*.5,3,"#7FB6E8");
  o+=G(14,'<path d="M110 306 L116 322 L184 322 L190 306" style="'+KS+'"/>');
  o+=lvl('<path d="M117 306 L120 321 L180 321 L183 306 Z" style="'+LQ+'"/>',16,12,.05,1);
  o+=lab(200,298,"ろ液",16,"start",14);
  for(i=0;i<5;i++)o+=dotc(132+i*9,316,3.2,"#E8E1D0",26,1);
  o+=lab(222,326,"結晶(冷却)",26,"start",13);
  /* 水浴 */
  o+=tt(417,76,"水浴・油浴",28,20,"nm");
  o+=G(28.2,GW.beaker(417,290,130,160,{lv:.76,nograd:1}));
  o+=G(29,'<circle cx="417" cy="236" r="36" style="'+KS+';fill:#fff"/><path d="M405 202 L405 120 M429 202 L429 120" style="'+KS+'"/><path d="M388 236 A30 30 0 0 0 446 236 Z" style="fill:#F4D9A0;opacity:.9"/>');
  o+=G(30,'<line x1="448" y1="112" x2="448" y2="236" style="stroke:var(--ink);stroke-width:2.5"/><circle cx="448" cy="238" r="4" style="fill:var(--flame);stroke:var(--ink);stroke-width:1"/>');
  o+=lab(458,106,"温度計",30,"start",13);
  o+=flameIc(417,330,.8,"var(--flame2)",30.5,1);
  /* ルール */
  o+=tt(652,76,"加熱のしかた",34,20,"nm");
  var R=[["100℃以下","水浴(水)",35],["100℃以上","油浴(油)",38],["引火性の物質","マントルヒーター",41]];
  R.forEach(function(r,i){var y=100+i*76;o+=cardR(542,y,222,64,r[2]-.4)+tt(653,y+26,r[0],r[2],16,"mut")+tt(653,y+52,r[1],r[2]+.3,r[1].length>8?19:22,"hv");});
  o+=tg("補足",44);
  return o;}},
/* 14 分液漏斗の栓の溝 */
{d:46,caps:[[0,"分液漏斗の上の口には、栓がしてあります。栓には溝があり、漏斗の首には、小さな空気孔があります。"],[10,"栓の溝を空気孔に合わせると、空気が出入りできるようになります。下層の液を流し出すときは、こうします。"],[24,"溝と空気孔をずらすと、すき間がふさがれ、密閉されます。液を振るときや、静置するときは、こうしておきます。"],[37,"溝を合わせないままコックを開くと、空気が入らないため、液が流れ出ません。流し出す前に、必ず溝を合わせます。"]],
 svg:function(){
  var o=cardR(30,40,360,290,.2)+cardR(410,40,360,290,.2);
  function fun(cx,d,al){
    var s="",liq='<path d="M'+(cx-42)+' 220 L'+(cx+42)+' 220 L'+(cx+57)+' 242 Q'+(cx+62)+' 262 '+(cx+30)+' 292 L'+(cx-30)+' 292 Q'+(cx-62)+' 262 '+(cx-57)+' 242 Z" style="fill:#BFE0F0;opacity:.8"/>';
    s+=G(d,liq+'<path d="M'+(cx-30)+' 100 L'+(cx-30)+' 108 M'+(cx-30)+' 128 L'+(cx-30)+' 176 L'+(cx-62)+' 242 Q'+(cx-70)+' 270 '+(cx-30)+' 296 L'+(cx-8)+' 310" style="'+KS+'"/><path d="M'+(cx+30)+' 100 L'+(cx+30)+' 176 L'+(cx+62)+' 242 Q'+(cx+70)+' 270 '+(cx+30)+' 296 L'+(cx+8)+' 310" style="'+KS+'"/><rect x="'+(cx-9)+'" y="310" width="18" height="14" style="'+KS+';'+SFC+'"/>');
    s+=G(d+1,'<polygon points="'+(cx-40)+',84 '+(cx+40)+',84 '+(cx+36)+',98 '+(cx-36)+',98" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/><polygon points="'+(cx-26)+',98 '+(cx+26)+',98 '+(cx+22)+',140 '+(cx-22)+',140" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/>');
    var gx=al?cx-27:cx+19;
    s+=G(d+2,'<rect x="'+gx+'" y="98" width="8" height="42" style="fill:#fff"/>');
    return s;}
  o+=wrapT(210*.08,10,.92,fun(210,3,true))+wrapT(590*.08,10,.92,fun(590,3,false));
  o+=tt(210,66,"合わせる:空気が出入りできる",10,18,"hv")+tt(590,66,"ずらす:密閉される",24,18,"hv");
  /* ラベル */
  o+=lab(120,112,"栓の溝",3.8,"end",14)+ldr(124,110,186,114,3.9)+lab(120,142,"空気孔",3.5,"end",14)+ldr(124,140,178,128,3.6);
  o+=lab(500,112,"栓の溝",3.8,"end",14)+ldr(504,110,606,114,3.9)+lab(500,142,"空気孔",3.5,"end",14)+ldr(504,140,558,128,3.6);
  /* 空気の出入り(合わせた側のみ) */
  var a="",i;for(i=0;i<4;i++)a+=mvd(162,124,34,0,1.2,11+i*.4,3.2,"#8A8F94")+mvd(186,126,0,34,1.2,11.2+i*.4,3.2,"#8A8F94");
  o+=ko(24,a);
  /* ずらした側:×の印 */
  o+=G(25,'<g transform="translate(560 124)"><line x1="-7" y1="-7" x2="7" y2="7" style="stroke:#C8203F;stroke-width:3.5"/><line x1="-7" y1="7" x2="7" y2="-7" style="stroke:#C8203F;stroke-width:3.5"/></g>');
  o+=ko(46,"")+G(37,'<rect x="60" y="298" width="0" height="0"/>');
  /* 注意 */
  o+=G(37,'<g transform="translate(210 248)"><circle r="16" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/><text y="7" text-anchor="middle" style="font:700 22px var(--sans);fill:#fff">!</text></g>');
  return o;}},
/* 15 沸騰石を入れ忘れたとき */
{d:36,caps:[[0,"蒸留の加熱を始めてから、沸騰石を入れ忘れたことに気づいたら、どうすればよいでしょう。"],[8,"熱くなった液体に、そのまま沸騰石を入れてはいけません。液が急に沸騰して、吹きこぼれる突沸が起こり、危険です。"],[20,"加熱をいったん止めて、液の温度が十分に下がってから、沸騰石を入れます。そのあとで、もう一度加熱します。"]],
 svg:function(){
  var o=cardR(30,44,360,286,.2)+cardR(410,44,360,286,.2);
  function fl(cx,d,col){return G(d,GW.flaskE(cx,276,124,16,126,40,{lv:.44}));}
  o+=fl(210,.5,"#BFE0F0")+fl(590,.5,"#BFE0F0");
  o+=G(.5,'<rect x="190" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/><rect x="570" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/>');
  o+=flameIc(210,288,.9,"var(--flame2)",1,1)+tt(210,76,"×  加熱中に入れる",8,20,"nm")+tt(590,76,"○  冷ましてから入れる",20,20,"nm");
  /* 左:加熱したまま石を入れる → 突沸 */
  o+=G(9,'<g class="trv" style="--d:9s;--dur:1.4s;--mx:0px;--my:120px"><circle cx="210" cy="130" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  var b="",i;for(i=0;i<9;i++)b+=mvd(172+i*9,250,(i%3-1)*8,-70-(i%4)*12,.9,11+i*.12,5+(i%3),"#E6F3FA");
  o+=b+G(11,'<text x="210" y="124" text-anchor="middle" style="font:700 26px var(--sans);fill:#C8203F">突沸!</text>');
  o+=ko(20,"");
  /* 右:加熱を止める → 冷めてから石を入れる */
  o+=ko(20,flameIc(590,288,.9,"var(--flame2)",1,1));
  o+=ko(31,G(22,'<text x="590" y="116" text-anchor="middle" class="cl" style="font-size:16px">加熱を止める</text><text x="590" y="136" text-anchor="middle" class="cl" style="font-size:16px">液温が下がるまで待つ</text>'));
  o+=G(27,'<g class="trv" style="--d:27s;--dur:1.2s;--mx:0px;--my:100px"><circle cx="590" cy="150" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=flameIc(590,288,.9,"var(--flame2)",31,1);
  o+=G(31.5,'<text x="590" y="126" text-anchor="middle" class="hv" style="font-size:17px">沸騰石を入れてから</text><text x="590" y="148" text-anchor="middle" class="hv" style="font-size:17px">もう一度加熱する</text>');
  return o;}},
/* 16 薄層クロマトグラフィー */
{d:52,caps:[[0,"ろ紙のかわりに、ガラス板などにシリカゲルなどの吸着剤を薄く塗ったプレートを使う方法を、薄層クロマトグラフィーといいます。TLCと略します。"],[10,"試料の溶液をプレートの下の方に少しつけて、プレートの下の端を溶媒にひたします。すると、溶媒が上がり、試料の成分が分かれていきます。"],[28,"試料が動いた距離を、溶媒が動いた距離で割った値を、Rf値といいます。"],[38,"条件が同じなら、Rf値は物質ごとに一定です。そのため、Rf値を使って、物質を確認できます。"]],
 svg:function(){
  var o=G(.3,'<path d="M60 70 L60 300 L300 300 L300 70" style="'+KS+'"/>');
  o+=lvl('<rect x="62" y="272" width="236" height="27" style="'+LQ+'"/>',.6,1,0,1);
  o+=G(1,'<rect x="130" y="50" width="110" height="246" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>');
  /* 溶媒の上昇 */
  o+=lvl('<rect x="132" y="108" width="106" height="164" style="fill:#7FB6E8;opacity:.35"/>',14,12,0,1);
  o+=G(3,'<line x1="130" y1="256" x2="240" y2="256" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>');
  o+=ko(14,dotc(165,256,5,"#2E7D32",8,1)+dotc(205,256,5,"#C8203F",8.2,1));
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-92px"><circle cx="165" cy="256" r="5" style="fill:#2E7D32;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-46px"><circle cx="205" cy="256" r="5" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=lab(310,262,"原点",3.2,"start")+ldr(244,256,306,258,3.4);
  o+=lab(310,296,"溶媒",1,"start");
  o+=lab(310,106,"溶媒の先端",26,"start")+ldr(244,108,306,104,26.2);
  /* 距離の矢印 */
  var dx=(function(x,y1,y2,d,t){return G(d,'<path d="M'+x+' '+y1+' L'+x+' '+y2+' M'+(x-5)+' '+(y1-8)+' L'+x+' '+y1+' L'+(x+5)+' '+(y1-8)+' M'+(x-5)+' '+(y2+8)+' L'+x+' '+y2+' L'+(x+5)+' '+(y2+8)+'" style="stroke:var(--flame);stroke-width:2;fill:none"/>');});
  o+=dx(112,164,256,28.5)+tt(100,214,"a",29,20,"hv","end");
  o+=dx(252,108,256,28.8)+tt(268,190,"b",29,20,"hv","start");
  /* 右の説明 */
  o+=cardR(430,60,340,92,28)+tt(600,94,"Rf値 = a ÷ b",30,24,"hv")+tt(600,124,"a:試料の移動距離  b:溶媒の移動距離",30.4,16,"cl");
  o+=cardR(430,170,340,100,32)+tt(600,200,"例  溶媒 6.0cm 進んだとき",32.4,16,"mut")+tt(600,230,"A 3.6cm → Rf = 0.60",33,20,"nm")+tt(600,258,"B 1.8cm → Rf = 0.30",35,20,"nm");
  o+=G(38,'<rect x="430" y="286" width="340" height="40" rx="10" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="600" y="313" text-anchor="middle" class="hv" style="font-size:17px">条件が同じなら、物質ごとに一定</text>');
  o+=tg("補足",44);
  return o;}},
/* 17 身近な抽出 */
{d:34,caps:[[0,"抽出は、身近なところでも使われています。たとえば、紅茶のティーパックです。"],[8,"お湯に、茶葉から味や香りの成分が溶け出します。これが、抽出です。"],[20,"そして、ティーパックの袋が、茶葉をろ過して取り除いています。抽出とろ過が、いっしょに行われているのです。"]],
 svg:function(){
  var o=cardR(30,44,740,286,.2)+tt(400,80,"紅茶のティーパック",.5,22,"ttl");
  o+=G(1,'<path d="M270 130 L270 290 Q270 310 290 310 L430 310 Q450 310 450 290 L450 130" style="'+KS+';'+SFC+'"/><path d="M450 160 Q490 160 490 200 Q490 240 446 240" style="'+KS+'"/>');
  o+=G(2,'<rect x="272" y="170" width="176" height="138" style="fill:#BFE0F0;opacity:.85"/>');
  o+=G(8,'<rect x="272" y="170" width="176" height="138" style="fill:#B5651D;opacity:.38"/>');
  o+=G(3,'<path d="M330 120 L330 100 L390 100 L390 120" style="stroke:var(--ink);stroke-width:2;fill:none"/><rect x="330" y="116" width="60" height="70" rx="4" style="fill:#F3EBD8;stroke:var(--ink);stroke-width:2"/>');
  var i;for(i=0;i<6;i++)o+=dotc(340+(i%3)*18,134+Math.floor(i/3)*20,4,"#5C7A2E",3.4,1);
  for(i=0;i<8;i++)o+=mvd(360+(i%4-1.5)*14,190,(i%2?1:-1)*(30+i*5),30+(i%3)*14,2.4,8.5+i*.4,3.4,"#B5651D");
  o+=lab(520,150,"茶葉",4,"start",17)+ldr(396,140,516,146,4.2);
  o+=lab(520,206,"お湯に成分が溶け出す = 抽出",9,"start",17)+ldr(448,215,516,202,9.2);
  o+=lab(520,262,"袋が茶葉をろ過している",20,"start",17)+ldr(392,175,516,258,20.2);
  o+=tg("補足",24);
  return o;}}
);
/* 見出し(吸引ろ過〜)と、まとめの位置 */
addHd2(L2,11,[[0,13,"吸引ろ過:装置"],[13,28,"吸引ろ過:しくみ"],[28,44,"吸引ろ過:注ぎ方"],[44,50,"吸引ろ過:洗う"],[50,66,"吸引ろ過:終わり方"]]);
addHd2(L2,12,[[0,14,"ろ紙の折り方"],[14,26,"ひだ折りろ紙"],[26,36,"ろ紙の選び方"],[36,48,"ろ紙と液面"]]);
addHd2(L2,13,[[0,14,"保温漏斗"],[14,28,"熱時ろ過"],[28,41,"水浴・油浴"],[41,50,"マントルヒーター"]]);
addHd2(L2,14,[[0,10,"栓の溝と空気孔"],[10,24,"溝を合わせる"],[24,37,"溝をずらす"],[37,46,"注意"]]);
addHd2(L2,15,[[0,8,"沸騰石の入れ忘れ"],[8,20,"×突沸"],[20,36,"○冷ましてから"]]);
addHd2(L2,16,[[0,10,"薄層クロマト(TLC)"],[10,28,"展開"],[28,38,"Rf値"],[38,52,"Rf値の利用"]]);
addHd2(L2,17,[[0,8,"身近な抽出"],[8,20,"ティーパック:抽出"],[20,34,"ティーパック:ろ過"]]);

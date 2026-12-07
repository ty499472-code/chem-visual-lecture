/* ===== 第2回 補足の器具の描き直し(吸引ろ過・ろ紙・保温漏斗・栓の溝・沸騰石・TLC) ===== */
var CUG='<defs><linearGradient id="spCu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E4E27"/><stop offset=".3" stop-color="#E0A06A"/><stop offset=".55" stop-color="#C47A44"/><stop offset="1" stop-color="#7A3F1E"/></linearGradient><linearGradient id="spPo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9DBDC"/><stop offset=".35" stop-color="#FAFAF9"/><stop offset="1" stop-color="#BEC2C4"/></linearGradient></defs>';
function spChip(x,y,r){r=r||6;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:#F1E7D4;stroke:#8C7A58;stroke-width:1.3"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.3)+'" r="'+(r*.16)+'" style="fill:#8C7A58"/><circle cx="'+(x+r*.3)+'" cy="'+(y+r*.1)+'" r="'+(r*.16)+'" style="fill:#8C7A58"/><circle cx="'+(x-r*.05)+'" cy="'+(y+r*.45)+'" r="'+(r*.14)+'" style="fill:#8C7A58"/>';}
/* ---- 11 吸引ろ過 ---- */
L2[11].svg=function(){
  var o=SPD+CUG,i;
  /* 吸引瓶(厚手のフラスコ・側管つき) */
  o+=G(.8,GW.flaskE(170,318,156,36,176,86,{anim:[34,10,.04,1],lv:.3})+'<rect x="186" y="176" width="26" height="9" rx="2" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/><rect x="209" y="173" width="7" height="15" rx="2" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/>');
  /* ゴム栓とブフナー漏斗(多孔板・ろ紙) */
  o+=G(3,GW.stopper(170,138,50,38,32));
  o+=G(.3,'<path d="M112 62 L112 98 L152 124 L152 138 L188 138 L188 124 L228 98 L228 62 Z" style="fill:url(#spPo);stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><rect x="106" y="56" width="128" height="9" rx="3" style="fill:url(#spPo);stroke:var(--ink);stroke-width:2"/><line x1="114" y1="96" x2="226" y2="96" style="stroke:var(--ink);stroke-width:2"/>');
  for(i=0;i<14;i++)o+=G(.5,'<circle cx="'+(122+i*7.4)+'" cy="'+(98.5)+'" r="1.2" style="fill:var(--ink)"/>');
  o+=G(4,'<rect x="114" y="92" width="112" height="4" rx="1.5" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');
  /* 安全瓶(ガラス管2本つき) */
  o+=G(5,GW.flaskE(392,318,112,28,130,64,{})+GW.stopper(392,186,36,28,16)+'<path d="M384 178 L384 160 L398 160 M400 178 L400 168 L418 168" style="fill:none;stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M384 178 L384 160 L398 160 M400 178 L400 168 L418 168" style="fill:none;stroke:#EAF4F8;stroke-width:2.4;stroke-linecap:round"/>');
  /* 水道の蛇口・アスピレーター・流し */
  o+=G(7,'<rect x="548" y="22" width="90" height="26" rx="5" style="fill:url(#spV);stroke:var(--ink);stroke-width:2"/><rect x="572" y="46" width="22" height="26" style="fill:url(#spV);stroke:var(--ink);stroke-width:2"/><path d="M574 72 L592 72 L592 82 L574 82 Z" style="fill:#5E666B;stroke:var(--ink);stroke-width:1.6"/><path d="M572 84 L594 84 L594 156 L587 172 L587 244 L581 262 L579 262 L579 244 L579 172 L572 156 Z" style="fill:#EAF4F8;fill-opacity:.7;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><rect x="574" y="96" width="2.4" height="52" style="fill:#fff;opacity:.85"/><rect x="594" y="170" width="24" height="9" rx="2" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/><path d="M500 300 L660 300 L650 322 L510 322 Z" style="fill:url(#spPo);stroke:var(--ink);stroke-width:2"/><ellipse cx="580" cy="300" rx="70" ry="5" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:1.6"/>');
  /* ゴム管: 吸引瓶→安全瓶(外せる) / 安全瓶→アスピレーター */
  o+=G(6,'<g class="trv" style="--d:50.5s;--dur:1.6s;--mx:0px;--my:-50px">'+tube("M216 180 L260 180 Q290 180 300 168 L384 160",9,RB)+'</g>');
  o+=G(6,tube("M418 168 L470 168 Q490 168 500 175 L618 175",9,RB));
  var w="",a="";
  for(i=0;i<7;i++)w+=mvd(583,90,0,200,1.4,13+i*.2,3.4,"#2F78C4");
  w=ko(56,w);
  for(i=0;i<5;i++)a+=mvd(224,180,150,-14,1.8,14+i*.44,3,"#8A8F94")+mvd(420,168,190,7,2,14+i*.44,3,"#8A8F94");
  a=ko(50.6,a);
  o+=w+a;
  o+=lab(262,84,"ブフナー漏斗",1,"start")+ldr(232,80,258,82,1.2);
  o+=lab(262,112,"ろ紙",2,"start")+ldr(226,94,258,108,2.2);
  o+=lab(262,276,"吸引瓶",3,"start")+ldr(244,274,258,274,3.2);
  o+=lab(458,276,"安全瓶",4,"start")+ldr(446,274,454,274,4.2);
  o+=lab(310,150,"ゴム管",5,"middle");
  o+=lab(630,200,"アスピレーター",6,"start",15)+ldr(596,196,626,198,6.2);
  o+=lab(646,40,"水道水",7,"start");
  o+=ko(34,G(28,'<rect x="116" y="88" width="108" height="8" style="fill:#7FB6E8;opacity:.8"/>')+lab(262,140,"溶媒でぬらして密着",28.4,"start"));
  var p="";
  p+=G(31,'<g transform="translate(206 46) rotate(-42) translate(30 4)">'+GW.beaker(0,40,36,40,{lv:.6,spout:1,nograd:1})+'</g><line x1="212" y1="40" x2="172" y2="84" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/><line x1="212" y1="40" x2="172" y2="84" style="stroke:#DDE4E8;stroke-width:3.2;stroke-linecap:round"/>');
  for(i=0;i<8;i++)p+=mvd(204,48,-30,34,1.1,32+i*.7,3.2,"#7FB6E8");
  p+=lab(262,24,"試料をガラス棒に伝わらせて注ぐ",31.4,"start");
  o+=ko(44,p);
  o+=ko(51,G(33,'<rect x="116" y="76" width="108" height="16" style="'+LQ+'"/>'));
  var q="";for(i=0;i<5;i++)q+=mvd(140+i*16,40,0,40,1,44.3+i*.4,3,"#2F78C4");
  q+=lab(262,24,"純水で沈殿を洗う",44.4,"start");
  o+=ko(49.5,q);
  o+=num(1,300,206,51)+num(2,545,50,56.5);
  o+=tt(300,334,"①ゴム管を外す → ②水を止める",52,20,"hv");
  return o;};
/* ---- 12 ろ紙の折り方 ---- */
L2[12].svg=function(){
  var o=SPD+cardR(20,44,460,150,.2)+cardR(500,44,280,150,13)+cardR(20,206,760,126,25);
  var S="stroke:var(--ink);stroke-width:2;fill:#fff;stroke-linejoin:round",k;
  var PF='<defs><linearGradient id="spPp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E6E8E4"/></linearGradient></defs>';
  o+=PF;
  o+=G(1,'<circle cx="80" cy="110" r="34" style="stroke:var(--ink);stroke-width:2;fill:url(#spPp)"/><line x1="46" y1="110" x2="114" y2="110" style="stroke:#9AA3A8;stroke-width:1.2;stroke-dasharray:4 3"/>')+tt(80,172,"円形のろ紙",1.2,15,"cl");
  o+=arr1(122,110,150,3)+G(4,'<path d="M178 110 A34 34 0 0 1 246 110 Z" style="stroke:var(--ink);stroke-width:2;fill:url(#spPp);stroke-linejoin:round"/><line x1="212" y1="110" x2="212" y2="78" style="stroke:#9AA3A8;stroke-width:1.2;stroke-dasharray:4 3"/>')+tt(212,172,"半分に折る",4.2,15,"cl");
  o+=arr1(262,110,290,6.5)+G(7,'<path d="M330 120 L330 86 A34 34 0 0 1 364 120 Z" style="stroke:var(--ink);stroke-width:2;fill:url(#spPp);stroke-linejoin:round"/>')+tt(338,172,"4分の1に折る",7.2,15,"cl");
  o+=arr1(382,110,404,9)+G(10,'<path d="M424 82 L444 132 L464 82 Z" style="fill:url(#spPp);stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/><ellipse cx="444" cy="82" rx="20" ry="6" style="fill:#F4F4F1;stroke:var(--ink);stroke-width:2"/><path d="M444 88 L444 130" style="stroke:#B5BBBE;stroke-width:1.2"/>')+tt(444,172,"円錐に開く",10.2,15,"cl");
  var pts=[],i;for(i=0;i<24;i++){var r=i%2?30:40,an=i*Math.PI/12;pts.push((640+r*Math.cos(an)).toFixed(1)+","+(120+r*Math.sin(an)).toFixed(1));}
  o+=tt(640,74,"ひだ折りろ紙",13.2,18,"nm")+G(14,'<polygon points="'+pts.join(" ")+'" style="stroke:var(--ink);stroke-width:2;fill:url(#spPp);stroke-linejoin:round"/>');
  for(i=0;i<12;i++){o+=G(14.2,'<line x1="640" y1="120" x2="'+(640+30*Math.cos(i*Math.PI/6+Math.PI/12)).toFixed(1)+'" y2="'+(120+30*Math.sin(i*Math.PI/6+Math.PI/12)).toFixed(1)+'" style="stroke:#B5BBBE;stroke-width:.9"/>');}
  o+=tt(640,180,"表面積が大きい → 速い",16,15,"hv");
  /* 漏斗とろ紙(実物の漏斗) */
  o+=G(25.4,GW.funnel(150,222,170,70,34,{paper:true,cut:true,sw:8}));
  o+=G(36,'<line x1="92" y1="252" x2="208" y2="252" style="stroke:var(--flame);stroke-width:2.5;stroke-dasharray:6 4"/><path d="M262 232 L262 252 M256 238 L262 232 L268 238 M256 246 L262 252 L268 246" style="stroke:var(--ink);stroke-width:2;fill:none"/>');
  o+=lab(290,228,"ろ紙は漏斗より一回り小さく",26.5,"start",17)+lab(290,262,"試料は上端から約1cm下まで",36.4,"start",17)+lab(290,296,"ろ過後は沈殿を純水で洗う",41,"start",17);
  o+=tg("補足",40);
  return o;};

/* ---- 13 保温漏斗・水浴・油浴・マントルヒーター ---- */
L2[13].svg=function(){
  var o=SPD+CUG+cardR(20,44,290,286,.2)+cardR(325,44,185,286,27)+cardR(525,44,255,286,34),i;
  o+=tt(165,74,"保温漏斗",1,20,"nm");
  /* スタンドとリング */
  o+=G(1,spBase(24,326,240)+spRod(262,150,322,8)+spBoss(266,236)+spArm(266,194,236));
  /* 銅の外套(湯が入る)+ガラス漏斗 */
  o+=G(1.5,'<path d="M92 104 L238 104 L190 226 L190 262 L140 262 L140 226 Z" style="fill:url(#spCu);stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M104 108 L226 108 L186 214 L144 214 Z" style="fill:#9CCBEA;opacity:.9"/>');
  o+=G(2.2,'<path d="M110 100 L220 100 L178 232 L178 276 L158 276 L158 232 Z" style="fill:#EAF4F8;fill-opacity:.8;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M116 104 L214 104 L166 228 Z" style="fill:#fff;stroke:#9AA3A8;stroke-width:1.2"/><rect x="104" y="96" width="122" height="7" rx="3" style="fill:url(#spCu);stroke:var(--ink);stroke-width:1.8"/>');
  /* 注水口(上)と加熱用の側管(下) */
  o+=G(3,'<path d="M232 106 L262 84" style="stroke:var(--ink);stroke-width:12;stroke-linecap:round"/><path d="M232 106 L262 84" style="stroke:url(#spCu);stroke-width:8;stroke-linecap:round"/><rect x="258" y="72" width="14" height="10" rx="2" transform="rotate(-36 265 77)" style="fill:#5E666B;stroke:var(--ink);stroke-width:1.4"/>');
  o+=G(3,'<path d="M104 150 L66 214" style="stroke:var(--ink);stroke-width:12;stroke-linecap:round"/><path d="M104 150 L66 214" style="stroke:url(#spCu);stroke-width:8;stroke-linecap:round"/>');
  o+=G(4,'<g transform="translate(60 232)"><path d="M0 0 C-10 -6 -10 -16 0 -26 C10 -16 10 -6 0 0 Z" class="flame" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2"/><path d="M0 0 C-4 -3 -4 -8 0 -14 C4 -8 4 -3 0 0 Z" style="fill:#F6E27A"/></g>'+GW.burner(60,322,84,{flame:false}));
  /* 熱い試料液・ろ液 */
  o+=G(6,'<path d="M118 108 L212 108 L196 150 L134 150 Z" style="fill:#BFE0F0;opacity:.95"/>');
  o+=GW.beaker?G(8,GW.beaker(168,324,84,44,{lv:.15})):'';
  for(i=0;i<3;i++)o+=mvd(168,278,0,36,.9,15+i*.45,2.4,"#6FAAD2");
  o+=lab(236,150,"熱水",1.6,"start",14)+ldr(204,150,232,148,1.7)+lab(246,64,"注水口",1.4,"start",14)+lab(90,262,"加熱部",1.8,"start",14)+ldr(88,258,70,244,1.9)+lab(222,306,"ろ液",8.6,"start",14)+ldr(218,302,206,304,8.8);
  /* 水浴・油浴 */
  o+=tt(418,74,"水浴・油浴",27.4,18,"nm");
  o+=G(28,'<path d="M368 292 L368 306 M468 292 L468 306 M368 306 L468 306" style="stroke:var(--ink);stroke-width:3;fill:none"/><ellipse cx="418" cy="288" rx="52" ry="6" style="fill:#D5DADD;stroke:var(--ink);stroke-width:2"/><ellipse cx="418" cy="288" rx="48" ry="4" style="fill:url(#gz3)"/>'.replace('url(#gz3)','#BFC5C8'));
  o+=G(28.4,GW.beaker(418,284,100,120,{lv:.7,liq:"#BFE0F0"}));
  o+=G(29,GW.flaskR(418,214,26,16,40,{lv:.4,liq:"#F6D8A8"})+'<line x1="418" y1="124" x2="418" y2="214" style="stroke:var(--ink);stroke-width:3"/>');
  o+=G(30,'<path d="M401 168 L401 150" style="stroke:var(--ink);stroke-width:2"/>');
  o+=lab(334,96,"100℃以下:水",30,"start",14)+lab(334,116,"100℃以上:油",31.5,"start",14);
  /* マントルヒーター */
  o+=tt(652,74,"マントルヒーター",41,18,"nm");
  o+=G(41.4,GW.flaskR(652,204,50,24,50,{lv:.45,liq:"#F6D8A8"}));
  o+=G(41.8,'<path d="M594 206 A58 58 0 0 0 710 206 L700 226 A48 36 0 0 1 604 226 Z" style="fill:#8F8A83;stroke:var(--ink);stroke-width:2.2"/><path d="M600 214 A52 52 0 0 0 704 214" style="fill:none;stroke:#F08A3E;stroke-width:3;opacity:.85"/><rect x="620" y="268" width="64" height="38" rx="6" style="fill:url(#spBk);stroke:var(--ink);stroke-width:2"/><circle cx="652" cy="287" r="10" style="fill:#D5DADD;stroke:var(--ink);stroke-width:1.6"/><line x1="652" y1="287" x2="658" y2="281" style="stroke:var(--ink);stroke-width:2"/>');
  o+=lab(540,300,"電源・つまみ",42.4,"start",14);
  o+=G(42,'<text x="652" y="118" text-anchor="middle" class="hv" style="font-size:15px">引火しやすい物質に</text>');
  o+=tg("補足",44);
  return o;};
/* ---- 14 分液ろうとの栓の溝と空気孔(首の部分を拡大して断面で) ---- */
L2[14].svg=function(){
  var o=SPD+cardR(30,40,360,290,.2)+cardR(410,40,360,290,.2);
  function neck(cx,d,al){
    var s="",L=cx-24,R=cx+24;
    /* 首(ガラス)と、そこにあいた小さな空気孔 */
    s+=G(d,'<path d="M'+L+' 112 L'+L+' 126 M'+L+' 146 L'+L+' 214 C'+L+' 232 '+(cx-92)+' 236 '+(cx-92)+' 270 L'+(cx-92)+' 322 L'+(cx+92)+' 322 L'+(cx+92)+' 270 C'+(cx+92)+' 236 '+R+' 232 '+R+' 214 L'+R+' 112" style="fill:#EAF4F8;fill-opacity:.5;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><rect x="'+(L-6)+'" y="106" width="'+(R-L+12)+'" height="8" rx="3" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2.2"/><path d="M'+(cx-86)+' 290 L'+(cx+86)+' 290 L'+(cx+86)+' 318 L'+(cx-86)+' 318 Z" style="fill:#BFE0F0;opacity:.85"/><rect x="'+(L+3)+'" y="150" width="3" height="60" style="fill:#fff;opacity:.8"/>');
    /* すりあわせの栓(頭・差し込む部分・溝) */
    s+=G(d+1,'<path d="M'+(cx-12-0)+' 112 L'+(cx+12)+' 112 L'+(cx+10)+' 200 L'+(cx-10)+' 200 Z" style="fill:#EAF4F8;fill-opacity:.85;stroke:var(--ink);stroke-width:2.2"/><path d="M'+(cx-38)+' 84 Q'+(cx-38)+' 60 '+cx+' 60 Q'+(cx+38)+' 60 '+(cx+38)+' 84 L'+(cx+30)+' 106 L'+(cx-30)+' 106 Z" style="fill:#EAF4F8;fill-opacity:.9;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><path d="M'+(cx-28)+' 78 Q'+(cx-24)+' 66 '+(cx-10)+' 64" style="stroke:#fff;stroke-width:4;fill:none;stroke-linecap:round;opacity:.9"/>');
    /* 栓の溝: 合わせた側=左(空気孔の高さにある)、ずらした側=手前 */
    var gx=al?cx-12:cx-3;
    s+=G(d+2,'<rect x="'+gx+'" y="106" width="6" height="64" rx="2" style="fill:var(--paper,#fff);stroke:var(--ink);stroke-width:1.6"/>');
    return s;}
  function pn(cx,al){
    var k=al?0:1,L=cx-80,t="";
    t+=neck(cx,3,al);
    t+=lab(cx-60,100,"栓の溝",3.8,"end",14)+ldr(cx-56,98,cx-14,124,3.9)+lab(cx-60,150,"空気孔",3.5,"end",14)+ldr(cx-56,148,cx-24,136,3.6);
    if(al){var a="",i;for(i=0;i<4;i++)a+=mvd(cx-54,136,32,0,1.3,11+i*.45,3.2,"#8A8F94")+mvd(cx-18,142,0,60,1.3,11.4+i*.45,3.2,"#8A8F94");t+=ko(24,a);}
    else t+=G(25,'<g transform="translate('+(cx-24)+' 136)"><line x1="-7" y1="-7" x2="7" y2="7" style="stroke:#C8203F;stroke-width:3.5"/><line x1="-7" y1="7" x2="7" y2="-7" style="stroke:#C8203F;stroke-width:3.5"/></g>');
    t+=G(37,'<g transform="translate('+cx+' 250)"><circle r="16" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/><text y="7" text-anchor="middle" style="font:700 22px var(--sans);fill:#fff">!</text></g>');
    return '<g transform="translate('+cx+' 82) scale(.86) translate('+(-cx)+' -60)">'+t+'</g>';}
  o+=pn(210,true)+pn(590,false);
  o+=tt(210,66,"合わせる:空気が出入りできる",10,18,"hv")+tt(590,66,"ずらす:密閉される",24,18,"hv");
  return o;};
/* ---- 15 沸騰石の入れ忘れ ---- */
L2[15].svg=function(){
  var o=SPD+cardR(30,44,360,286,.2)+cardR(410,44,360,286,.2),i;
  function rig(cx,d,fl){
    var s=G(d,'<path d="M'+(cx-36)+' 266 L'+(cx-54)+' 316 M'+cx+' 268 L'+cx+' 318 M'+(cx+36)+' 266 L'+(cx+54)+' 316" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/><ellipse cx="'+cx+'" cy="266" rx="46" ry="6" style="fill:#D5DADD;stroke:var(--ink);stroke-width:2"/><ellipse cx="'+cx+'" cy="266" rx="42" ry="4" style="fill:#BFC5C8"/>');
    s+=G(d,GW.burner(cx,324,36,{flame:false})+GW.flaskE(cx,262,124,24,128,50,{lv:.42}));
    return s;}
  function flame(cx,d){return G(d,'<g class="flame"><path d="M'+cx+' 290 C'+(cx-9)+' 286 '+(cx-9)+' 280 '+cx+' 272 C'+(cx+9)+' 280 '+(cx+9)+' 286 '+cx+' 290 Z" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2"/><path d="M'+cx+' 290 C'+(cx-4)+' 287 '+(cx-4)+' 283 '+cx+' 278 C'+(cx+4)+' 283 '+(cx+4)+' 287 '+cx+' 290 Z" style="fill:#F6E27A"/></g>');}
  o+=rig(210,.5)+rig(590,.5)+flame(210,.9)+tt(210,76,"×  加熱中に入れる",8,20,"nm")+tt(590,76,"○  冷ましてから入れる",20,20,"nm");
  /* 左: 加熱したまま石を入れる → 突沸 */
  o+=G(9,'<g class="trv" style="--d:9s;--dur:1.2s;--mx:0px;--my:120px">'+spChip(210,128,7)+'</g>');
  o+=ko(10.2,"");
  var b="";for(i=0;i<9;i++)b+=mvd(188+i*5,236,(i%3-1)*10,-100-(i%4)*14,.9,10.4+i*.1,4.5+(i%3),"#E6F3FA");
  o+=b+G(11,'<text x="210" y="112" text-anchor="middle" style="font:700 26px var(--sans);fill:#C8203F">突沸!</text>');
  o+=G(10.4,'<path d="M196 150 L192 130 M224 150 L228 130 M210 146 L210 120" style="stroke:#C8203F;stroke-width:3;stroke-linecap:round;fill:none"/>');
  /* 右: 加熱を止める → 冷めてから石を入れる → 加熱 */
  o+=ko(20,flame(590,.9));
  o+=ko(31,G(22,'<text x="590" y="98" text-anchor="middle" class="cl" style="font-size:16px">加熱を止める</text><text x="590" y="120" text-anchor="middle" class="cl" style="font-size:16px">液温が下がるまで待つ</text>'));
  o+=G(27,'<g class="trv" style="--d:27s;--dur:1.2s;--mx:0px;--my:114px">'+spChip(590,134,7)+'</g>');
  o+=ko(28.4,"");
  o+=G(28.4,spChip(590,246,7));
  o+=flame(590,31);
  var sm="";for(i=0;i<4;i++)sm+=mvd(584+i*4,236,0,-26,1.4,32+i*.5,2.2,"#fff");
  o+=sm+G(31.5,'<text x="590" y="98" text-anchor="middle" class="hv" style="font-size:17px">沸騰石を入れてから</text><text x="590" y="120" text-anchor="middle" class="hv" style="font-size:17px">もう一度加熱する</text>');
  return o;};
/* ---- 16 薄層クロマトグラフィー ---- */
L2[16].svg=function(){
  var o=SPD,Y0=256;
  o+=G(.3,GW.beaker(180,302,244,232,{})+'<path d="M64 70 Q180 56 296 70 Q180 80 64 70 Z" style="fill:#EAF4F8;fill-opacity:.8;stroke:var(--ink);stroke-width:2"/>');
  o+=lvl('<rect x="63" y="274" width="234" height="27" style="'+LQ+'"/>',.6,1,0,1);
  /* プレート(ガラス板+シリカゲル層) */
  o+=G(1,'<rect x="130" y="86" width="110" height="212" rx="2" style="fill:#F4F2EA;stroke:var(--ink);stroke-width:2"/><rect x="133" y="89" width="104" height="206" style="fill:none;stroke:#D2CFC2;stroke-width:1"/><line x1="130" y1="'+Y0+'" x2="240" y2="'+Y0+'" style="stroke:#7B7F82;stroke-width:1.6"/>');
  o+=lvl('<rect x="133" y="112" width="104" height="160" style="fill:#7FB6E8;opacity:.35"/>',14,12,0,1);
  o+=ko(14,dotc(165,Y0-2,5,"#2E7D32",8,1)+dotc(205,Y0-2,5,"#C8203F",8.2,1));
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-92px"><circle cx="165" cy="'+(Y0-2)+'" r="5" style="fill:#2E7D32;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-46px"><circle cx="205" cy="'+(Y0-2)+'" r="5" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=lab(310,264,"原点(鉛筆の線)",3.2,"start",15)+ldr(244,Y0,306,260,3.4);
  o+=lab(310,296,"溶媒",1,"start");
  o+=lab(310,116,"溶媒の先端",26,"start")+ldr(244,112,306,114,26.2);
  o+=lab(94,64,"ふた",1.2,"end",14)+ldr(98,62,120,70,1.3);
  var dx=(function(x,y1,y2,d){return G(d,'<path d="M'+x+' '+y1+' L'+x+' '+y2+' M'+(x-5)+' '+(y1-8)+' L'+x+' '+y1+' L'+(x+5)+' '+(y1-8)+' M'+(x-5)+' '+(y2+8)+' L'+x+' '+y2+' L'+(x+5)+' '+(y2+8)+'" style="stroke:var(--flame);stroke-width:2;fill:none"/>');});
  o+=dx(112,168,Y0,28.5)+tt(100,214,"a",29,20,"hv","end");
  o+=dx(252,112,Y0,28.8)+tt(268,190,"b",29,20,"hv","start");
  o+=cardR(430,60,340,92,28)+fe12(556,90,"Rf値 =","a","b",30,22,"var(--ink)")+tt(600,142,"a:試料の移動距離  b:溶媒の移動距離",30.4,15,"cl");
  o+=cardR(430,170,340,100,32)+tt(600,200,"例  溶媒 6.0cm 進んだとき",32.4,16,"mut")+tt(600,230,"A 3.6cm → Rf = 0.60",33,20,"nm")+tt(600,258,"B 1.8cm → Rf = 0.30",35,20,"nm");
  o+=G(38,'<rect x="430" y="286" width="340" height="40" rx="10" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="600" y="313" text-anchor="middle" class="hv" style="font-size:17px">条件が同じなら、物質ごとに一定</text>');
  o+=tg("補足",44);
  return o;};

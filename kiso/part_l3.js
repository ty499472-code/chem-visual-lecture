/* ========== 第3回 構成元素の確認 ========== */
function addHd2(arr,i,list){var f=arr[i].svg,D=arr[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});arr[i].svg=function(p,e){return f(p,e)+HDR(list);};}
function flameIc(x,y,s,col,d,op){var c1="#F08A24",c2="#F7C24A",c3="#FFF3C4";if(/^#[0-9A-Fa-f]{6}$/.test(col)&&col.toUpperCase()!="#F0A040"&&col.toUpperCase()!="#E8651A"){var m=function(k){var t="#",i,v;for(i=1;i<7;i+=2){v=parseInt(col.substr(i,2),16);v=Math.round(v+(255-v)*k);t+=("0"+v.toString(16)).slice(-2);}return t;};c1=col;c2=m(.5);c3=m(.88);}return fireF(x,y,s*.4,c1,c2,c3,d);}
/* 本物らしい炎: 外側・中・芯の3層。(x,by)=底の中心, s=大きさ(高さ約100*s), sx=横の倍率 */
function fireF(x,by,s,c1,c2,c3,d,sx){
  var P='M0 0 C-24 0 -34 -26 -24 -50 C-18 -66 -6 -72 -4 -100 C8 -86 14 -76 20 -62 C34 -40 28 0 0 0 Z';
  var g='<g transform="translate('+x+' '+by+') scale('+((sx||1)*s)+' '+s+')"><g class="flame"><path d="'+P+'" style="fill:'+c1+';opacity:.94"/><path d="'+P+'" transform="scale(.62)" style="fill:'+c2+'"/><path d="'+P+'" transform="scale(.3)" style="fill:'+c3+'"/></g></g>';
  return d==null?g:G(d,g);}
/* 試験管(口は上): 中心x, 上端y, 長さ */
function tube2(x,y,len,liqTop,fill,d,w){
  w=w||17;var b=y+len,body='M'+(x-w)+' '+y+' L'+(x-w)+' '+b+' Q'+x+' '+(b+w+4)+' '+(x+w)+' '+b+' L'+(x+w)+' '+y;
  var o='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  if(fill)o+='<path d="M'+(x-w+1)+' '+liqTop+' L'+(x-w+1)+' '+b+' Q'+x+' '+(b+w+2)+' '+(x+w-1)+' '+b+' L'+(x+w-1)+' '+liqTop+' Z" style="'+fill+'"/><ellipse cx="'+x+'" cy="'+liqTop+'" rx="'+(w-1)+'" ry="2.4" style="fill:#fff;fill-opacity:.5"/>';
  o+='<path d="'+body+'" style="'+KS+';stroke-width:2.2"/><path d="M'+(x-w-2)+' '+y+' L'+(x+w+2)+' '+y+'" style="'+KS+'"/>';
  o+='<rect x="'+(x-w+4)+'" y="'+(y+8)+'" width="4" height="'+(len-14)+'" rx="2" style="fill:#fff;fill-opacity:.6"/><path d="'+body+' Z" style="fill:url(#pgG);opacity:.45;stroke:none"/>';
  return G(d,o);
}
var L3=[
{d:6,caps:[[0,"第3回は、物質にどんな元素が含まれているかを確かめる方法を学びます。"]],svg:title1("炎色反応・沈殿反応・加熱して調べる方法")},
/* 1 概要 */
{d:40,caps:[[0,"物質を構成している元素を、成分元素といいます。物質にどんな成分元素が含まれているかは、いくつかの方法で確かめられます。"],[12,"1つ目は、炎色反応です。物質を炎の中に入れたとき、成分元素に特有の色の炎になる現象です。"],[24,"2つ目は、沈殿ができたり、色が変わったりする反応を使う方法です。"],[34,"この回では、この2つの方法と、実験装置を、順に見ていきます。"]],
 svg:function(){
  var o="";
  o+=cardR(40,50,340,240,.4)+cardR(420,50,340,240,.8);
  o+=tt(210,92,"(a) 炎色反応",12,24,"nm")+tt(590,92,"(b) 沈殿・色の変化",24,24,"nm");
  o+=fireF(140,252,1.05,"#F2C200","#F7DC5A","#FFF6C8",13)+fireF(210,252,1.2,"#E0343B","#F07A7E","#FFE3E3",13.4)+fireF(282,252,1.05,"#B06AB3","#D3A0D6","#F5E6F7",13.8);
  o+=tt(210,276,"炎の色で元素がわかる",14,15,"cl");
  o+=tube2(540,130,110,196,"fill:#EFEFEF;opacity:.9",25)+tube2(640,130,110,196,"fill:#BFE0F0;opacity:.9",25);
  /* 沈殿: 液の中に粒ができて、底へ沈み、たまる */
  [[540,"#fff"],[640,"#2B2B2B"]].forEach(function(T,k){
    for(var i=0;i<12;i++){var sx=T[0]-12+(i%4)*8+((i*5)%3),sy=204+Math.floor(i/4)*9,fy=238-(i%3)*3-Math.floor(i/6)*2,dd=25+(i%4)*.35;
      o+=G(dd,'<g class="trv" style="--d:'+(dd+1+(i%5)*.5)+'s;--dur:'+(2.2+(i%3)*.4)+'s;--mx:0px;--my:'+(fy-sy)+'px"><circle cx="'+sx+'" cy="'+sy+'" r="3.4" style="fill:'+T[1]+';stroke:var(--ink);stroke-width:1"/></g>');}
    o+=G(30,'<path d="M'+(T[0]-15)+' 240 Q'+T[0]+' 252 '+(T[0]+15)+' 240 L'+(T[0]+14)+' 232 Q'+T[0]+' 228 '+(T[0]-14)+' 232 Z" style="fill:'+T[1]+';stroke:none;opacity:.55"/>');});
  o+=tt(540,176,"白い沈殿",30,12,"cl")+tt(640,176,"黒い沈殿",30.4,12,"cl");
  o+=tt(590,276,"沈殿や色の変化で元素がわかる",26,15,"cl");
  o+=tg("成分元素",1);
  return o;}},
/* 2 炎色反応の実験 */
{d:56,caps:[[0,"炎色反応の実験です。白金線の先に試料の水溶液をつけて、ガスバーナーの炎に入れます。"],[9,"手順1。白金線を、濃塩酸で洗います。前の試料の汚れを落とすためです。"],[18,"手順2。洗った白金線を炎に入れて、炎に色がつかないことを確かめます。"],[27,"手順3。試料の水溶液を白金線の先につけて、炎の外側の部分、外炎に入れます。外炎は、温度が高いからです。"],[38,"試料にふくまれる元素によって、白金線の先から、色のついた小さな炎が出ます。ここでは、緑色の炎の例です。"],[48,"このように、炎の色から、試料にふくまれる元素を推測できます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* ガスバーナー */
  o+=G(.4,'<ellipse cx="230" cy="302" rx="48" ry="9" style="'+SF+'"/><rect x="216" y="236" width="28" height="64" style="'+SF+'"/><rect x="210" y="262" width="40" height="12" rx="3" style="fill:#7A7F85;stroke:var(--ink);stroke-width:2"/><rect x="220" y="170" width="20" height="68" style="'+SF+'"/>');
  /* 炎(ガスバーナーの青い炎) */
  o+=fireF(230,170,.9,"#9CC4F2","#5C8FE0","#2F58B8",1,.62);
  o+=lab(290,100,"外炎",1.6,"start")+ldr(286,96,248,118,1.8)+lab(290,152,"内炎",1.6,"start")+ldr(286,148,238,150,1.8)+lab(290,250,"ガスバーナー",1.2,"start")+ldr(286,246,254,250,1.4);
  /* 塩酸のビーカー+白金線(手順1) */
  o+=G(9,GW.beaker(95,316,70,66,{lv:.5,liq:'#E4EEC8',nograd:1}));
  o+=lab(60,238,"濃塩酸",9.2,"start");
  o+='<g class="out" style="--d:18s">'+G(9.6,'<line x1="160" y1="206" x2="96" y2="286" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="94" cy="288" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>')+'</g>';
  /* 白金線(炎の中) */
  o+=G(18,'<line x1="320" y1="40" x2="236" y2="112" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="233" cy="114" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=lab(322,46,"白金線",18.4,"start")+ldr(318,42,300,52,18.6)+'';
  o+=G(27,'<circle cx="233" cy="114" r="5" style="fill:#EDEFF2;stroke:var(--ink);stroke-width:2.4"/>')+'';
  /* 試料の色がついた小さな炎(例:緑)が、白金線の先から出る */
  o+=fireF(233,111,.4,"#2EAD6A","#86DFA8","#EFFFF4",38)+lab(196,66,"色のついた小さな炎",38.4,"end",14)+ldr(200,64,224,80,38.6);
  /* 手順カード */
  o+=cardR(470,50,300,240,.4);
  [["白金線を濃塩酸で洗う",9],["炎に入れ、色がつかないか確認",18],["試料をつけて外炎に入れる",27],["炎の色を観察する",38]].forEach(function(e,i){var y=100+i*46;o+=num(i+1,494,y,e[1])+tt(514,y+6,e[0],e[1]+.2,15,"cl","start");});
  o+=tt(620,76,"炎色反応の手順",1,16,"hv");
  return o;}},
/* 3 色(7つの元素に、同時に白金線を入れる) */
{d:64,caps:[[0,"炎色反応の色は、元素ごとに決まっています。7つの元素を、同時に炎に入れて、見比べましょう。"],[8,"リチウム Li は赤色です。"],[15,"ナトリウム Na は黄色です。"],[22,"カリウム K は赤紫色です。"],[29,"銅 Cu は青緑色です。"],[36,"カルシウム Ca は橙赤色です。"],[43,"ストロンチウム Sr は、紅色、赤色です。"],[51,"バリウム Ba は黄緑色です。"],[58,"この7つは、入試によく出ます。しっかり覚えましょう。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:1.8";
  var E=[["Li","リチウム","赤","#E0343B","#F07A7E","#FFE3E3",8],["Na","ナトリウム","黄","#F2C200","#F7DC5A","#FFF6C8",15],["K","カリウム","赤紫","#B06AB3","#D3A0D6","#F5E6F7",22],["Cu","銅","青緑","#1FAF9A","#6AD7C6","#DFF8F3",29],["Ca","カルシウム","橙赤","#F08A24","#F7B86A","#FFE9CC",36],["Sr","ストロンチウム","紅","#C2185B","#E16A97","#FADCE8",43],["Ba","バリウム","黄緑","#9CC23A","#C6DE7C","#F0F8D8",51]];
  E.forEach(function(e,i){var x0=14+i*110,cx=x0+51,te=e[6];
    o+=cardR(x0,50,102,250,.3+i*.1);
    o+=tt(cx,88,e[0],.5+i*.1,28,"nm")+tt(cx,110,e[1],.6+i*.1,e[1].length>5?10.5:12.5,"cl");
    /* ガスバーナー */
    o+=G(.8+i*.1,'<ellipse cx="'+cx+'" cy="290" rx="26" ry="5" style="'+SF+'"/><rect x="'+(cx-8)+'" y="236" width="16" height="52" style="'+SF+'"/><rect x="'+(cx-11)+'" y="258" width="22" height="8" rx="2" style="fill:#7A7F85;stroke:var(--ink);stroke-width:1.6"/>');
    o+=fireF(cx,236,.62,"#9CC4F2","#5C8FE0","#2F58B8",1+i*.1,.62);
    /* 白金線を、7本同時に炎へ入れる */
    o+=G(2,'<g class="trv" style="--d:2.6s;--dur:2.4s;--mx:-24px;--my:36px"><line x1="'+(cx+68)+'" y1="96" x2="'+(cx+30)+'" y2="150" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><circle cx="'+(cx+30)+'" cy="150" r="3.6" style="fill:none;stroke:var(--ink);stroke-width:2"/></g>');
    /* 色のついた小さな炎(7つ同時) */
    o+=fireF(cx+6,184,.34,e[3],e[4],e[5],5.4);
    /* いま説明している元素の枠と、色の名前 */
    o+=tt(cx,140,e[2],te,22,"hv");
    o+=(i<6)?ko(te+7,G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>')):G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>');
  });
  o+=tg("7つの元素",1);
  return o;}},
/* 4 しくみ */
{d:46,caps:[[0,"なぜ炎に色がつくのでしょうか。原子は、熱せられると、エネルギーの高い状態になります。"],[10,"そのあと、もとの安定した状態にもどるとき、受け取ったエネルギーを、光として放出します。"],[22,"放出されるエネルギーは、元素によって違うので、光の色も、元素によって変わります。"],[34,"花火の色は、この炎色反応を利用しています。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,480,250,.4);
  o+=G(1,'<line x1="70" y1="110" x2="290" y2="110" style="stroke:var(--ink);stroke-width:3"/><line x1="70" y1="250" x2="290" y2="250" style="stroke:var(--ink);stroke-width:3"/>');
  o+=lab(300,116,"エネルギーが高い状態",1.4,"start",14)+lab(300,256,"安定した状態",1.4,"start",14);
  o+=G(3,'<g class="jit" style="--d:3s;--mx:0px;--my:-132px;--dur:2s"><circle cx="190" cy="246" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=G(3,'<text x="110" y="286" class="cl" style="font-size:14px" text-anchor="middle">加熱</text>');
  o+=flameIc(110,240,1.2,"#E8651A",3.4);
  /* 光 */
  o+=G(10,'<g class="mv" style="--mx:150px;--my:0px;--dur:4s;--d:10s"><path d="M206 180 q8 -14 16 0 t16 0 t16 0" style="stroke:#F2C200;stroke-width:3;fill:none"/></g>');
  o+=tt(420,200,"光を放出",10.4,15,"cl","middle");
  /* 花火 */
  o+=cardR(530,50,240,250,.6);
  [[650,150,"#E0343B"],[600,208,"#F2C200"],[700,222,"#1FAF9A"],[660,106,"#B06AB3"]].forEach(function(f,i){
    for(var k=0;k<10;k++){var a=k/10*Math.PI*2;o+=G(34+i*.5,'<circle cx="'+(f[0]+Math.cos(a)*26).toFixed(1)+'" cy="'+(f[1]+Math.sin(a)*26).toFixed(1)+'" r="3.4" style="fill:'+f[2]+'"/><circle cx="'+f[0]+'" cy="'+f[1]+'" r="4" style="fill:'+f[2]+'"/>');}
  });
  o+=tt(650,288,"花火の色",34,16,"hv");
  return o;}},
/* 5 沈殿 */
{d:50,caps:[[0,"次は、沈殿を使った方法です。水溶液の中で反応が起きて、溶媒に溶けにくい固体が生じたとき、その固体を沈殿といいます。"],[10,"塩素 Cl を調べます。まず、試料を、塩化物イオン Cl⁻ を含む水溶液にします。"],[18,"ここへ、硝酸銀 AgNO₃ の水溶液を加えます。"],[25,"白色の沈殿が生じました。これは、塩化銀 AgCl です。Cl があったと確認できます。"],[34,"硫黄 S の場合は、硫化物イオン S²⁻ を含む水溶液にして、酢酸鉛(Ⅱ)の水溶液を加えます。"],[42,"黒色の沈殿、硫化鉛(Ⅱ) PbS が生じます。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,360,250,.4)+cardR(410,50,360,250,.6);
  o+=tt(210,80,"塩素 Cl の検出",10,18,"hv")+tt(590,80,"硫黄 S の検出",34,18,"hv");
  o+=tube2(210,150,90,186,"fill:#BFE0F0;opacity:.9",.8,26)+tube2(590,150,90,186,"fill:#BFE0F0;opacity:.9",34.4,26);
  o+=lab(50,220,"Cl⁻を含む水溶液",10.4,"start",14)+lab(430,220,"S²⁻を含む水溶液",34.6,"start",14);
  /* 滴下 */
  [0,1,2].forEach(function(k){o+=mvd(210,134,0,50,1.2,18+k*.9,3.4,"#8AA0B8");o+=mvd(590,134,0,50,1.2,36+k*.9,3.4,"#8A7A58");});
  o+=G(18,'<path d="M200 92 L220 92 L216 130 L204 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(236,118,"AgNO₃水溶液",18.2,"start",14);
  o+=G(36,'<path d="M580 92 L600 92 L596 130 L584 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(616,118,"酢酸鉛(Ⅱ)水溶液",36.2,"start",14);
  /* 沈殿 */
  [[196,212],[206,216],[218,214],[226,208],[210,206],[200,202],[222,202]].forEach(function(p,i){o+=G(25+i*.25,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');});
  [[576,212],[586,216],[598,214],[606,208],[590,206],[580,202],[602,202]].forEach(function(p,i){o+=G(42+i*.2,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#222;stroke:var(--ink);stroke-width:1.2"/>');});
  o+=tt(210,284,"AgCl(白色沈殿)",25.6,15,"cl")+tt(590,284,"PbS(黒色沈殿)",42.4,15,"cl");
  return o;}},
/* 6 加熱して調べる装置 */
{d:74,caps:[[0,"炭素 C と水素 H は、物質を加熱して調べます。炭酸水素ナトリウムの粉末を、試験管に入れて加熱する装置です。試験管の口は、少し下に向けます。"],[10,"炭酸水素ナトリウムを加熱すると、気体と液体が発生します。気体は、導管を通って、石灰水に入ります。石灰水は、水酸化カルシウムの飽和水溶液です。"],[24,"気体が通ると、石灰水が白く濁りました。この気体は二酸化炭素 CO₂ です。炭酸カルシウム CaCO₃ ができたからです。炭素 C が確認できます。"],[38,"試験管の口の近くには、液体がたまります。"],[44,"この液体を、白色の硫酸銅(Ⅱ)無水塩につけます。無水塩とは、水を含まない塩のことです。"],[54,"青色に変わりました。硫酸銅(Ⅱ)五水和物ができたからで、液体は水 H₂O です。水素 H が確認できます。"],[66,"水の確認には、青色の塩化コバルト紙も使えます。水にふれると、赤色に変わります。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/>';
  /* スタンド・クランプ */
  o+=G(.3,'<polygon points="30,326 260,326 276,314 46,314" style="'+SF+'"/><rect x="30" y="326" width="230" height="11" style="'+SF+'"/><rect x="52" y="96" width="9" height="218" style="'+SF+'"/><rect x="46" y="128" width="22" height="16" style="'+SF+'"/><line x1="68" y1="136" x2="134" y2="138" style="stroke:var(--ink);stroke-width:5"/>');
  /* 試験管(底が上、口が下がる) */
  o+=G(.8,'<g transform="translate(114 156) rotate(10)"><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6;stroke:none"/>'+TB+'<rect x="144" y="-15" width="16" height="30" rx="3" style="fill:#8A6D52;stroke:var(--ink);stroke-width:1.6"/></g>');
  /* 導管(栓からのびて石灰水へ) */
  o+=G(1.6,'<path d="M262 178 L338 178 L338 298" style="stroke:var(--ink);stroke-width:5.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M262 178 L338 178 L338 298" style="stroke:var(--surface);stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  /* ガスバーナー */
  o+=G(2.4,'<rect x="116" y="214" width="26" height="92" style="'+SF+'"/><path d="M129 214 Q114 196 129 176 Q144 196 129 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/>');
  /* 石灰水の試験管 */
  o+=tube2(338,214,90,246,"fill:#EAF3F7;opacity:.95",3,22);
  o+=G(24,'<path d="M317 246 L317 304 Q338 322 359 304 L359 246 Z" style="fill:#FFF;opacity:.94"/>');
  [0,.8,1.6,2.4,3.2,4,4.8].forEach(function(k){o+=mvd(338,296,(k%2?5:-5),-26,1.5,13+k,2.4,"#BFE0F0");});
  /* 発生する気体: 試験管内→導管→石灰水 */
  [0,.9,1.8].forEach(function(k){o+=mvd(150,160,90,18,1.6,10+k,3,"#C9CED2")+mvd(266,178,70,0,1.2,12.4+k,3,"#C9CED2")+mvd(338,182,0,100,1.4,13.8+k,3,"#C9CED2");});
  /* 管口の水滴(試験管内の壁) */
  o+=G(38,'<g transform="translate(114 156) rotate(10)"><circle cx="128" cy="-12" r="3" style="fill:#6BB6E8"/><circle cx="138" cy="-14" r="3" style="fill:#6BB6E8"/><circle cx="122" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  /* 無水塩 */
  o+=G(44,'<ellipse cx="540" cy="292" rx="52" ry="12" style="'+SF+'"/><ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#fff;stroke:var(--muted);stroke-width:1.2"/>');
  o+=G(54,'<ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#3C7AD8;opacity:.95"/>');
  o+=G(44,'<path d="M268 196 Q400 232 520 276" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4;fill:none"/>');
  o+=lab(602,288,"硫酸銅(Ⅱ)無水塩",44.4,"start",14)+lab(602,306,"白→青",54.4,"start",14);
  /* ラベル */
  o+=lab(400,150,"導管",2.8,"start")+ldr(396,146,340,178,3)+lab(400,254,"石灰水",3.8,"start")+ldr(396,250,364,262,4)+lab(400,300,"白濁する",24.4,"start",14);
  o+=lab(78,60,"試験管(NaHCO₃)",1,"start",15)+ldr(160,66,170,152,1.2)+lab(150,290,"ガスバーナー",2.6,"start",14)+lab(200,60,"口は少し下向き",.9,"start",14);
  return o;}},
/* 7 試験管の向き */
{d:46,caps:[[0,"出題されるポイントです。加熱する試験管の口は、どちら向きにしますか。2つを比べます。"],[8,"左は、口を水平よりも下に向けた場合です。管口にできた水は、口のほうへ流れて、外へ落ちます。"],[20,"右は、口を水平よりも上に向けた場合です。管口にできた水が、熱せられた試験管の底のほうへ流れもどります。"],[30,"熱い底に水がふれると、急に冷やされて、試験管が割れる危険があります。"],[40,"だから、試験管の口は、水平よりも下に向けます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=cardR(30,50,360,246,.4)+cardR(410,50,360,246,.6);
  o+=tt(210,84,"口を下に向ける",1,18,"hv")+tt(590,84,"口を上に向ける",1,18,"hv");
  o+=G(8,'<circle cx="360" cy="84" r="14" style="fill:var(--accent)"/><text x="360" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=G(20,'<circle cx="740" cy="84" r="14" style="fill:#C8203F"/><text x="740" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6"/>';
  o+=G(.8,'<g transform="translate(70 150) rotate(12)">'+TB+'</g>');
  o+=G(.8,'<g transform="translate(450 215) rotate(-12)">'+TB+'</g>');
  o+=G(1.2,'<path d="M92 214 Q78 198 92 180 Q106 198 92 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="82" y="214" width="20" height="40" style="'+SF+'"/>');
  o+=G(1.2,'<path d="M472 258 Q458 242 472 224 Q486 242 472 258 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="462" y="258" width="20" height="24" style="'+SF+'"/>');
  /* 左: 管口の水滴が口から落ちる */
  o+=G(9,'<g transform="translate(70 150) rotate(12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="144" cy="10" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=mvd(222,176,12,34,1.5,12+k*1.2,3.2,"#6BB6E8");});
  /* 右: 水滴が壁をつたって底(左)へ */
  o+=G(21,'<g transform="translate(450 215) rotate(-12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="128" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=G(22+k*2,'<g class="trv" style="--d:'+(22+k*2)+'s;--dur:6s;--mx:-100px;--my:0px"><g transform="translate(450 215) rotate(-12)"><circle cx="130" cy="14" r="3.4" style="fill:#6BB6E8"/></g></g>');});
  o+=G(33,'<path d="M474 192 L484 202 L478 210 L490 220 L484 228" style="stroke:#C8203F;stroke-width:3;fill:none;stroke-linecap:round"/><text x="590" y="130" style="font:700 20px var(--sans);fill:#C8203F" text-anchor="middle">割れる!</text>');
  o+=lab(120,282,"水は口から外へ",9,"start")+lab(510,282,"水が熱い底へもどる",21,"start");
  return o;}},
/* 8 例題2 */
{d:44,caps:[[0,"基本例題2です。炭酸水素ナトリウムの水溶液で、炎色反応を調べると、黄色の炎になりました。"],[10,"ナトリウムの炎色反応は黄色です。だから、確認できる元素は Na です。"],[18,"次に、粉末を加熱して、出た気体を石灰水に通すと、白く濁りました。二酸化炭素ができたので、炭素 C です。"],[27,"管口の液体を、硫酸銅(Ⅱ)無水塩につけると、青くなりました。液体は水なので、水素 H です。"],[36,"試験管の口を水平よりも上にすると、水が底へ流れて、試験管が割れます。"]],
 svg:function(){
  var o="";
  var R=[["①","炎色反応で黄色の炎","Na","#F2C200",10],["②","気体が石灰水を白濁","C","#9CA3AB",18],["③","液体が無水塩を青変","H","#3C7AD8",27]];
  R.forEach(function(r,i){var y=60+i*78;
    o+=cardR(40,y,720,66,r[4]-.8)+tt(76,y+42,r[0],r[4]-.6,26,"nm")+tt(130,y+42,r[1],r[4]-.4,19,"cl","start");
    o+=G(r[4]+1,'<circle cx="640" cy="'+(y+33)+'" r="24" style="fill:'+r[3]+';stroke:var(--ink);stroke-width:1.6"/><text x="640" y="'+(y+43)+'" text-anchor="middle" style="font:700 26px var(--sans);fill:var(--ink)">'+r[2]+'</text>');
  });
  o+=cardR(40,296,720,36,36)+tt(400,320,"試験管の口は水平より下:生じた水が底に流れて割れるのを防ぐ",36.4,15,"cl");
  o+=tg("基本例題2",.4);
  return o;}},
/* 9 問題8・9 */
{d:60,caps:[[0,"問題8です。炎色反応の色を答えます。リチウムは赤、カルシウムは橙赤、カリウムは赤紫、銅は青緑です。"],[14,"問題9(a)です。化合物 X の炎色反応が黄緑色なので、バリウム Ba が含まれています。"],[24,"硝酸銀を加えて白色沈殿が生じたので、塩化物イオンがあります。塩素 Cl が含まれています。X は BaCl₂ です。"],[36,"問題9(b)です。化合物 Y を加熱して出た気体が、石灰水を白濁したので、炭素 C です。"],[44,"液体が、青色の塩化コバルト紙を赤変させたので、水素 H です。"],[51,"残った白色の固体の炎色反応が黄色なので、ナトリウム Na です。Y は NaHCO₃ とわかります。"]],
 svg:function(){
  var o="";
  var A=[["Li","赤","#E0343B"],["Ca","橙赤","#F08A24"],["K","赤紫","#B06AB3"],["Cu","青緑","#1FAF9A"]];
  o+=cardR(20,50,330,120,.4)+tt(185,80,"問題8",.5,18,"hv");
  A.forEach(function(a,i){var x=52+i*74;o+=G(3+i*2.5,'<circle cx="'+x+'" cy="112" r="22" style="fill:'+a[2]+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="119" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+a[0]+'</text>')+tt(x,152,a[1],3.2+i*2.5,15,"cl");});
  o+=cardR(20,184,330,130,.6)+tt(185,214,"問題9(a) 化合物X",14,17,"hv");
  o+=tt(40,246,"炎色反応:黄緑 → Ba",14.4,16,"cl","start")+tt(40,276,"AgNO₃で白色沈殿 → Cl",24.4,16,"cl","start")+tt(40,304,"X=BaCl₂",25,16,"nm","start");
  o+=cardR(370,50,410,264,.8)+tt(575,80,"問題9(b) 化合物Y",36,17,"hv");
  o+=tt(392,124,"気体が石灰水を白濁 → C",36.4,16,"cl","start")+tt(392,172,"液体が塩化コバルト紙を赤変 → H",44.4,16,"cl","start")+tt(392,220,"白色の固体の炎色反応:黄 → Na",51.4,16,"cl","start")+tt(392,276,"Y=NaHCO₃(H・C・Na)",54,19,"nm","start");
  return o;}},
/* 10 まとめ */
{d:40,caps:[[0,"構成元素の確認を、まとめます。"],[6,"炎色反応は、Li赤、Na黄、K赤紫、Cu青緑、Ca橙赤、Sr紅、Ba黄緑です。"],[18,"炭素は、石灰水の白濁。水素は、硫酸銅(Ⅱ)無水塩の青変です。"],[28,"塩素は、硝酸銀で白色沈殿。硫黄は、酢酸鉛(Ⅱ)で黒色沈殿です。"]],
 svg:function(){
  var o="";
  var R=[["炭素 C","CO₂にして石灰水へ","白濁",18],["水素 H","H₂Oにして無水塩へ","白→青",18.8],["塩素 Cl","Cl⁻にしてAgNO₃を加える","白色沈殿",28],["硫黄 S","S²⁻にして酢酸鉛(Ⅱ)を加える","黒色沈殿",28.8]];
  o+=cardR(30,50,740,108,.4)+tt(400,80,"炎色反応",.6,17,"hv")+tt(400,118,"Li赤 ・ Na黄 ・ K赤紫 ・ Cu青緑 ・ Ca橙赤 ・ Sr紅 ・ Ba黄緑",6.4,17,"cl");
  R.forEach(function(r,i){var y=172+i*32;o+=cardR(30,y,740,28,r[3]-.4)+tt(60,y+20,r[0],r[3],16,"nm","start")+tt(190,y+20,r[1],r[3]+.1,15,"cl","start")+tt(560,y+20,r[2],r[3]+.2,15,"hv","start");});
  return o;}}
];
addHd2(L3,1,[[0,12,"成分元素"],[12,24,"(a)炎色反応"],[24,40,"(b)沈殿・色"]]);
addHd2(L3,2,[[0,9,"炎色反応:装置"],[9,18,"手順1:洗う"],[18,27,"手順2:確認"],[27,38,"手順3:外炎へ"],[38,56,"結果:炎の色"]]);
addHd2(L3,3,[[0,62,"炎色反応の色"]]);
addHd2(L3,4,[[0,34,"炎色反応のしくみ"],[34,46,"花火"]]);
addHd2(L3,5,[[0,10,"沈殿とは"],[10,34,"塩素Clの検出"],[34,50,"硫黄Sの検出"]]);
addHd2(L3,6,[[0,10,"C・Hの確認:装置"],[10,38,"炭素Cの確認"],[38,66,"水素Hの確認"],[66,74,"塩化コバルト紙"]]);
addHd2(L3,7,[[0,8,"出題:試験管の向き"],[8,20,"口を下に向ける"],[20,40,"口を上に向ける"],[40,46,"結論"]]);
addHd2(L3,8,[[0,44,"基本例題2"]]);
addHd2(L3,9,[[0,14,"問題8"],[14,36,"問題9(a)"],[36,60,"問題9(b)"]]);
addHd2(L3,10,[[0,40,"まとめ"]]);

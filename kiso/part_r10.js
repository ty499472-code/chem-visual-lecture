/* ========== 理論化学 第10回 浸透圧とコロイド ========== */
function cd10(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" class="card"/>');}
function sg10(x,y,r,s,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:#B9C4D6;stroke:var(--ink);stroke-width:1.5"/>'+(s==="−"?'<rect x="'+(x-r*.5)+'" y="'+(y-r*.11)+'" width="'+r+'" height="'+(r*.22)+'" style="fill:rgb(20,24,32)"/>':s?'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font:800 '+Math.round(r*1.2)+'px var(--sans);fill:rgb(20,24,32)">'+s+'</text>':''));}
/* U字管: 中心 x=200、曲がりの中心 y=220、外半径 80・内半径 40(腕は x 120〜160 と 240〜280)。lL・lR は左右の液面 y。
   左(純水)と右(溶液)は、底の真ん中の半透膜(x=200)で分かれる */
function ut10(lL,lR){var o='';
  o+='<path d="M120 '+lL+' V220 A80 80 0 0 0 200 300 V260 A40 40 0 0 1 160 220 V'+lL+' Z" style="fill:rgb(90,160,230);fill-opacity:.42"/>';
  o+='<path d="M280 '+lR+' V220 A80 80 0 0 1 200 300 V260 A40 40 0 0 0 240 220 V'+lR+' Z" style="fill:#F6DDBF;fill-opacity:.85"/>';
  o+='<path d="M120 60 V220 A80 80 0 0 0 280 220 V60 M160 60 V220 A40 40 0 0 0 240 220 V60" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>';
  o+='<path d="M200 258 V302" style="stroke:'+TL13+';stroke-width:4;stroke-dasharray:4 3"/>';
  return o;}
/* a〜b 秒だけ見える */
function W10(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(2)+'s linear;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g>';}
var W10CSS='<style>@keyframes trwin{from{opacity:1}to{opacity:1}}@keyframes mv10{from{transform:translate(0,0)}to{transform:translate(var(--dx),var(--dy))}}@keyframes fo10{from{opacity:1}to{opacity:0}}</style>';
/* なめらかに動かす: a 秒から dur 秒かけて (dx,dy) だけ移動。fo10 は消えていく */
function MV10(a,dur,dx,dy,inner,ez){return '<g style="--dx:'+dx.toFixed(1)+'px;--dy:'+dy.toFixed(1)+'px;animation:mv10 '+dur.toFixed(2)+'s '+(ez||"ease-in-out")+' both;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g>';}
function FO10(a,dur,inner){return '<g style="animation:fo10 '+dur.toFixed(2)+'s linear both;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g>';}
/* 大きなビーカー(x0〜x1、液面 yl、底 yb) */
function bkr10(x0,x1,yl,yb){return '<path d="M'+(x0-6)+' 66 Q'+x0+' 66 '+x0+' 74 V'+(yb-10)+' Q'+x0+' '+yb+' '+(x0+10)+' '+yb+' H'+(x1-10)+' Q'+x1+' '+yb+' '+x1+' '+(yb-10)+' V66" style="fill:none;stroke:#DDE5F0;stroke-width:2.6"/>'+
 '<path d="M'+(x0+1.5)+' '+yl+' H'+(x1-1.5)+' V'+(yb-10)+' Q'+(x1-1.5)+' '+(yb-1.5)+' '+(x1-10)+' '+(yb-1.5)+' H'+(x0+10)+' Q'+(x0+1.5)+' '+(yb-1.5)+' '+(x0+1.5)+' '+(yb-10)+' Z" style="fill:rgb(120,170,215);fill-opacity:.28"/>'+
 [100,140,180,220].map(function(y){return '<path d="M'+(x1-18)+' '+y+' H'+(x1-4)+'" style="stroke:#DDE5F0;stroke-width:1.2"/>';}).join("");}
/* コロイド粒子(疎水: 茶色に −) */
function cp10(x,y,r,col,lab){var c='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.2"/>';
 /* − は文字ではなく濃い横棒で描く(球の陰影や色の自動調整で見えなくならないように) */
 if(lab==="−")c+='<rect x="'+(x-r*.5).toFixed(1)+'" y="'+(y-r*.11).toFixed(1)+'" width="'+(r).toFixed(1)+'" height="'+(r*.22).toFixed(1)+'" rx="'+(r*.08).toFixed(1)+'" style="fill:rgb(20,24,32)"/>';
 else if(lab)c+='<text x="'+x.toFixed(1)+'" y="'+(y+r*.42).toFixed(1)+'" text-anchor="middle" style="font:800 '+Math.round(r*1.25)+'px var(--sans);fill:rgb(20,24,32)">'+lab+'</text>';return c;}
/* 陽イオン(小さい橙の球に価数) */
function ci10(x,y,r,lab){var c=lab==="−"?"#C9A8FF":"#F5D547";return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" style="fill:'+c+';stroke:var(--ink);stroke-width:1"/><text x="'+x.toFixed(1)+'" y="'+(y+r*.4).toFixed(1)+'" text-anchor="middle" style="font:800 '+Math.round(r*1.05)+'px var(--sans);fill:rgb(20,24,32)">'+lab+'</text>';}
function rn10(i,k){var v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);}
function ez10(u){u=Math.max(0,Math.min(1,u));return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;}
var R10=[
{d:6,caps:[[0,"理論化学の第10回は、浸透圧とコロイドです。溶液の、もう1つの性質と、粒子が大きい、コロイドを考えます。"]],svg:title1("浸透圧とコロイド")},
/* 1 浸透圧 */
{d:56,caps:[[0,"溶媒の分子だけを通し、溶質の粒子は通さない膜を、半透膜といいます。"],[8,"半透膜で、純水と水溶液を、へだてて置きます。すると、水分子が、水溶液のほうへ、移動します。この現象を、浸透といいます。"],[26,"水溶液側の液面が上がり、液面に差ができます。"],[36,"この液面の差を、なくすために、水溶液側に、加える圧力を、浸透圧といいます。"],[46,"溶質の粒子が多い、濃い溶液ほど、浸透圧は大きくなります。"]],
 svg:function(){var o="",k;
  var A=ut10(130,130),B=ut10(168,92);
  var Wl=[[133,150],[146,186],[130,214],[150,246],[170,272],[186,286]],Wr=[[252,150],[268,178],[256,206],[246,244],[232,276],[214,288]],Sr=[[262,160],[254,226],[230,262],[268,250]];
  o+=ko(26,G(.6,A)+tc12(140,326,"純水",.8,14,INK13)+tc12(260,326,"溶液",.8,14,INK13));
  Wl.forEach(function(p,i){o+=ko(26,sd8(p[0],p[1],4.5,BL13,1+i*.1));});Wr.forEach(function(p,i){o+=ko(26,sd8(p[0],p[1],4.5,BL13,1+i*.1));});Sr.forEach(function(p,i){o+=ko(26,sd8(p[0],p[1],7.5,OR13,1.2+i*.1));});
  o+=ko(26,G(8,'<path d="M176 280 H222" style="stroke:'+BL13+';stroke-width:3.2"/><path d="M214 272 L224 280 L214 288" style="fill:none;stroke:'+BL13+';stroke-width:3.2"/>'));
  o+=G(26,B)+tc12(140,326,"純水",26.2,14,INK13)+tc12(260,326,"溶液",26.2,14,INK13);
  [[133,186],[146,212],[132,240],[160,262],[178,284]].forEach(function(p,i){o+=sd8(p[0],p[1],4.5,BL13,26.4+i*.05);});
  [[252,110],[268,140],[256,176],[246,210],[262,236],[232,272],[214,288],[270,262]].forEach(function(p,i){o+=sd8(p[0],p[1],4.5,BL13,26.4+i*.05);});
  [[262,124],[254,196],[230,256],[268,224]].forEach(function(p,i){o+=sd8(p[0],p[1],7.5,OR13,26.6+i*.05);});
  /* 浸透圧: 右の液面をピストンで押して、差をなくす */
  o+=G(36,'<rect x="242" y="70" width="36" height="12" rx="2" style="fill:#9AA6B4;stroke:var(--ink);stroke-width:1.4"/>'+'<path d="M260 30 V66" style="stroke:'+OR13+';stroke-width:3.4"/><path d="M252 58 L260 70 L268 58" style="fill:'+OR13+'"/>')+tc12(286,44,"Π",36.2,18,OR13,"start");
  o+=G(30,'<path d="M110 168 H300 M110 92 H300 M312 92 V168 M306 92 H318 M306 168 H318" style="fill:none;stroke:'+RD13+';stroke-width:2;stroke-dasharray:4 3"/>')+tc12(324,136,"Δh",30.2,16,RD13,"start");
  o+=G(.9,'<path d="M204 292 L306 296" style="stroke:'+TL13+';stroke-width:1.4"/>')+tc12(240,322,"",.9,1,TL13)+tc12(334,300,"半透膜",.9,13,TL13);
  o+=cd10(430,60,346,80,8)+tt(446,90,"半透膜",8.2,17,"nm","start")+tt(446,118,"溶媒は通す・溶質は通さない膜",8.5,13.5,"cl","start");
  o+=cd10(430,152,346,80,26)+tt(446,182,"浸透",26.2,17,"nm","start")+tt(446,210,"溶媒が 濃い溶液のほうへ 移動",26.5,13.5,"cl","start");
  o+=G(36,'<rect x="430" y="244" width="346" height="72" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(603,272,"浸透圧 Π",36.2,18,"hv")+tt(603,300,"液面差をなくすために加える圧力",36.5,13,"nm");
  return o;}},
/* 2 ファントホッフの法則 */
{d:44,caps:[[0,"希薄溶液の浸透圧は、溶液の、モル濃度と、絶対温度に比例します。これを、ファントホッフの法則といいます。"],[14,"気体の、状態方程式と、同じ形です。浸透圧 Π、溶液の体積 V、溶質の物質量 n として、Π V は、n R T です。"],[28,"物質量を体積で割った、モル濃度 c を使うと、Π は、c R T と書けます。R は、気体定数と同じ値です。"]],
 svg:function(){var o="";
  o+=cd10(24,62,352,130,.6)+tt(200,94,"気体の状態方程式",.8,16,"nm")+tt(200,150,"P V = n R T",1.2,30,"nm");
  o+=cd10(424,62,352,130,14)+tt(600,94,"ファントホッフの法則",14.2,16,"nm")+tt(600,150,"Π V = n R T",14.4,30,"hv");
  o+=G(14,'<path d="M384 128 H416 M408 120 L418 128 L408 136" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>')+tt(400,112,"同じ形",14.2,13,"nm");
  o+=G(28,'<rect x="24" y="208" width="752" height="108" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(400,246,"Π = c R T",28.2,26,"hv")+tt(400,284,"c = n / V [mol/L]  ,  T [K] = 273 + t [℃]  ,  R = 8.3×10³ Pa・L/(K・mol)",30,14.5,"nm");
  return o;}},
/* 3 浸透圧の計算 */
{d:60,caps:[[0,"0.10 mol 毎リットルの、グルコース水溶液の、27℃での浸透圧を、求めましょう。"],[8,"Π は、c R T です。絶対温度は、273 足す 27 で、300 K。0.10 かける 8.3×10の3乗 かける 300 で、およそ 2.5×10の5乗 Pa です。"],[24,"電解質では、電離後の粒子で、数えます。0.10 mol 毎リットルの、塩化ナトリウムは、粒子が、0.20 mol 毎リットルなので、浸透圧は 2倍の、5.0×10の5乗 Pa です。"],[42,"浸透圧から、分子量も求められます。Π V は、w 割る M かける R T で、M は、w R T 割る Π V です。"]],
 svg:function(){var o="";
  o+=cd10(24,54,752,84,.6)+tt(40,82,"グルコース 0.10 mol/L ,  27 ℃",.8,15,"cl","start")+tt(40,118,"Π = 0.10 × 8.3×10³ × (273 + 27)",4,18,"nm","start")+tt(560,118,"≒ 2.5×10⁵ Pa",8,21,"hv","start");
  o+=cd10(24,150,752,84,24)+tt(40,178,"NaCl 0.10 mol/L → 粒子 0.20 mol/L",24.2,15,"cl","start")+tt(40,214,"Π = 0.20 × 8.3×10³ × 300",28,18,"nm","start")+tt(560,214,"≒ 5.0×10⁵ Pa",34,21,"hv","start");
  o+=G(42,'<rect x="24" y="242" width="752" height="82" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(40,268,"分子量の決定:  Π V = (w / M) R T",42.2,16,"nm","start")+G(46,fe12(40,298,"M =","w R T","Π V",46,17,"var(--ink)"));
  return o;}},
/* 4 コロイドとは */
{d:44,caps:[[0,"直径が、およそ 1 から 100 ナノメートルの、粒子を、コロイド粒子といいます。"],[10,"分子やイオンより大きく、ろ紙は通りますが、半透膜は通りません。"],[20,"コロイド粒子が、ちらばっている物質を、コロイドといいます。ちらばっている粒子を分散質、ちらばらせている物質を、分散媒といいます。"],[34,"流動性のあるコロイドを、ゾル。固まったものを、ゲルといいます。ゼラチンは、冷やすとゲルになります。"]],
 svg:function(){var o="",x=[90,240,390,540,690],lab=["0.1 nm","1 nm","10 nm","100 nm","1 μm"];
  o+=G(.5,'<path d="M60 190 H750" style="stroke:var(--ink);stroke-width:2.2"/>');
  x.forEach(function(v,i){o+=G(.5,'<path d="M'+v+' 184 V196" style="stroke:var(--ink);stroke-width:2"/>')+tt(v,216,lab[i],.5,13,"mut");});
  o+=G(.8,'<rect x="60" y="128" width="180" height="44" rx="8" style="fill:'+BL13+';fill-opacity:.45;stroke:var(--ink);stroke-width:1.6"/>')+tt(150,156,"分子・イオン",.9,15,"nm");
  o+=G(10,'<rect x="240" y="128" width="300" height="44" rx="8" style="fill:'+OR13+';fill-opacity:.6;stroke:var(--ink);stroke-width:1.6"/>')+tt(390,156,"コロイド粒子  1〜100 nm",10.2,16,"nm");
  o+=G(14,'<rect x="540" y="128" width="210" height="44" rx="8" style="fill:#B9C4D6;fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tt(645,156,"懸濁液(泥水など)",14.2,15,"nm");
  o+=G(10.4,'<path d="M240 122 V104 M540 122 V104 M240 112 H540" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tt(390,96,"ろ紙は通る ・ 半透膜は通らない",10.6,14,"hv");
  o+=cd10(24,240,372,80,20)+tt(40,268,"分散質 ⇔ 分散媒",20.2,16,"nm","start")+tt(40,298,"例: 牛乳・墨汁・煙・霧",20.5,13.5,"cl","start");
  o+=cd10(404,240,372,80,34)+tt(420,268,"ゾル(流動) → ゲル(固まる)",34.2,16,"nm","start")+tt(420,298,"例: ゼラチン・寒天",34.5,13.5,"cl","start");
  return o;}},
/* 5 コロイドの性質(チンダル: ビーカー 2 つに光 / ブラウン運動: 限外顕微鏡の視野 / 電気泳動: U字管と電極 / 透析: セロハン袋) */
{d:56,caps:[[0,"コロイドには、特有の性質が、いくつかあります。"],[8,"光を当てると、光の通り道が、輝いて見えます。これを、チンダル現象といいます。コロイド粒子が、光を散乱するためです。"],[20,"顕微鏡で見ると、粒子は、不規則に動いています。これを、ブラウン運動といいます。水分子が、衝突するためです。"],[32,"電圧をかけると、コロイド粒子は、どちらかの電極に、移動します。これを、電気泳動といいます。"],[44,"セロハンなどの膜に、コロイドを入れて、水に浸けると、小さい粒子だけが出ます。これを、透析といい、コロイドの精製に使います。"]],
 svg:function(){var o="",i,Q=function(t){return G(t,'');};
  /* チンダル現象 */
  o+=cd10(24,54,372,132,8)+tt(40,80,"チンダル現象",8.2,15,"nm","start");
  o+=G(8.4,'<rect x="38" y="122" width="26" height="16" rx="3" style="fill:#5C6676;stroke:var(--ink);stroke-width:1.4"/><path d="M64 124 L72 120 V140 L64 136 Z" style="fill:#F5D547"/>')+tc12(52,158,"光",8.5,11,"var(--muted)");
  o+=G(8.6,'<path d="M110 96 V170 H190 V96 M230 96 V170 H310 V96" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><rect x="111" y="112" width="78" height="57" style="fill:#E9C79A;fill-opacity:.55"/><rect x="231" y="112" width="78" height="57" style="fill:rgb(90,160,230);fill-opacity:.42"/>');
  o+=G(9,'<polygon points="72,126 110,124 190,124 190,136 110,136 72,134" style="fill:#F5D547;fill-opacity:.18"/><polygon points="110,122 190,120 190,140 110,138" style="fill:#FFE680;fill-opacity:.75"/><polygon points="190,124 230,124 310,124 310,136 230,136 190,136" style="fill:#F5D547;fill-opacity:.12"/>');
  [[124,130],[140,126],[156,133],[172,127],[184,131]].forEach(function(p,k){o+=sd8(p[0],p[1],2.6,"#C9762B",9.2+k*.05);});
  o+=tc12(150,184,"コロイド溶液",9.4,12,INK13)+tc12(270,184,"ふつうの水溶液",9.4,12,INK13)+tc12(150,108,"光の道が光る",9.8,11.5,OR13)+tc12(270,108,"見えない",9.8,11.5,"var(--muted)");
  o+=tt(350,132,"",9,1,"nm");
  /* ブラウン運動 */
  o+=cd10(404,54,372,132,20)+tt(420,80,"ブラウン運動",20.2,15,"nm","start");
  o+=G(20.3,'<path d="M544.0 130.0 L543.6 135.7 L542.5 141.4 L540.7 146.8 L538.1 152.0 L534.9 156.8 L531.1 161.1 L526.8 164.9 L522.0 168.1 L516.8 170.7 L511.4 172.5 L505.7 173.6 L500.0 174.0 L494.3 173.6 L488.6 172.5 L483.2 170.7 L478.0 168.1 L473.2 164.9 L468.9 161.1 L465.1 156.8 L461.9 152.0 L459.3 146.8 L457.5 141.4 L456.4 135.7 L456.0 130.0 L456.4 124.3 L457.5 118.6 L459.3 113.2 L461.9 108.0 L465.1 103.2 L468.9 98.9 L473.2 95.1 L478.0 91.9 L483.2 89.3 L488.6 87.5 L494.3 86.4 L500.0 86.0 L505.7 86.4 L511.4 87.5 L516.8 89.3 L522.0 91.9 L526.8 95.1 L531.1 98.9 L534.9 103.2 L538.1 108.0 L540.7 113.2 L542.5 118.6 L543.6 124.3 Z" fill="#050505" stroke="#DDE5F0" stroke-width="2"/>')+tc12(500,184,"限外顕微鏡の視野",20.4,11.5,"var(--muted)");
  o+=G(20.6,'<polyline points="476,136 486,118 498,132 492,110 512,116 520,138 528,126" style="fill:none;stroke:#FFD166;stroke-width:1.8;stroke-linejoin:round"/><circle cx="528" cy="126" r="3.4" style="fill:#FFF3B0"/><circle cx="480" cy="104" r="2.4" style="fill:#FFF3B0"/><circle cx="520" cy="150" r="2.8" style="fill:#FFF3B0"/><circle cx="466" cy="146" r="2.2" style="fill:#FFF3B0"/>');
  o+=tt(670,118,"水分子がぶつかって",21.5,12.5,"nm")+tt(670,138,"光る点が不規則に動く",21.7,12.5,"nm");
  /* 電気泳動(U字管。正のコロイドは陰極へ) */
  o+=cd10(24,198,372,130,32)+tt(40,222,"電気泳動",32.2,15,"nm","start");
  /* U字管(内側の曲がりは下向き)。電圧をかけると、正のコロイドの境目が陰極側で上がり、陽極側で下がる */
  var U='<path d="M56 236 V290 A41 41 0 0 0 138 290 V236 M74 236 V290 A23 23 0 0 0 120 290 V236" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>';
  var col='<path d="M57 240 V290 A40 40 0 0 0 137 290 V240 H121 V290 A24 24 0 0 1 73 290 V240 Z" style="fill:#A0522D;fill-opacity:.9"/>';
  var an=function(k){return 'transform-box:fill-box;transform-origin:50% 0;animation:'+k+' 9s ease-in-out both;animation-delay:calc(34s - var(--t,0s))';};
  var wat='<style>@keyframes ep10a{from{transform:scaleY(1)}to{transform:scaleY(.45)}}@keyframes ep10b{from{transform:scaleY(1)}to{transform:scaleY(1.55)}}</style>'+
   '<rect x="57" y="240" width="16" height="26" style="fill:rgb(190,220,240);'+an("ep10a")+'"/><rect x="121" y="240" width="16" height="26" style="fill:rgb(190,220,240);'+an("ep10b")+'"/>';
  o+=G(32.4,col+wat+U);
  o+=G(32.6,'<path d="M65 228 V268 M129 228 V262" style="stroke:#666;stroke-width:3.4"/>')+tc12(48,252,"−",32.7,18,BL13)+tc12(150,252,"+",32.7,18,RD13);
  o+=tt(268,248,"水酸化鉄(Ⅲ)の正コロイドは",34.2,12.5,"nm")+tt(268,268,"陰極(−)のほうへ動く",34.4,12.5,"nm")+tt(268,296,"→ 陰極側の色の境目が上がる",35,12,"cl");
  o+=G(34,'<path d="M40 300 V266" style="stroke:'+RD13+';stroke-width:2.4"/><path d="M35 274 L40 262 L45 274 Z" style="fill:'+RD13+'"/>');
  /* 透析(セロハンの袋を水に浸す) */
  o+=cd10(404,198,372,130,44)+tt(420,222,"透析",44.2,15,"nm","start");
  o+=G(44.4,'<path d="M440 236 V318 H580 V236" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><rect x="441" y="250" width="138" height="67" style="fill:rgb(90,160,230);fill-opacity:.42"/><path d="M490 232 Q484 244 478 260 Q470 300 510 304 Q550 300 542 260 Q536 244 530 232 Z" style="fill:#E9C79A;fill-opacity:.7;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:5 3"/><path d="M486 232 H534" style="stroke:var(--ink);stroke-width:3"/>');
  [[496,272],[520,286],[512,262]].forEach(function(p,k){o+=sd8(p[0],p[1],7,"#A0522D",45+k*.1);});
  [[490,292],[528,268]].forEach(function(p,k){o+=sd8(p[0],p[1],3.5,BL13,45+k*.1);});
  [[556,272],[562,298],[454,286]].forEach(function(p,k){o+=sd8(p[0],p[1],3.5,BL13,48+k*.2);});
  o+=G(48,'<path d="M544 282 H556" style="stroke:'+BL13+';stroke-width:2.4"/>')+tc12(510,252,"セロハン",44.6,11,INK13)+tt(680,262,"小さいイオンや分子だけ",48.4,12.5,"nm")+tt(680,282,"膜を通って外へ出る",48.6,12.5,"nm")+tt(680,306,"コロイド粒子は残る",49,12,"cl");
  return o;}},
/* 6 凝析(大きなビーカー 1 つ。反発はアップで、沈むようすは元の大きさで。Na⁺ はたくさん・ゆっくり、Al³⁺ は少し・すばやく) */
{d:66,caps:[[0,"水酸化鉄や粘土のコロイド粒子は、水との結びつきが弱く、疎水コロイドといいます。"],[8,"ここでは、負の電気を帯びた、粘土のコロイドで考えます。拡大すると、どの粒子も同じ負の電気を帯びていて、反発しあうので、集まらず沈みません。"],[22,"少量の電解質を加えると、陽イオンが、粒子の負の電荷を打ち消し、粒子が集まって沈みます。これを凝析といいます。"],[30,"1価のナトリウムイオンでは、たくさん加えても、なかなか沈みません。"],[44,"3価のアルミニウムイオンなら、少し加えるだけで、すばやく沈みます。反対の符号で、価数が大きいイオンほど、凝析させる力が強いのです。負のコロイドでは、Al³⁺ > Ca²⁺ > Na⁺ の順です。"]],
 svg:function(){var o=W10CSS,i,k,BR="#C08A5A",X0=40,X1=380,YL=104,YB=312;
  var P=[];for(i=0;i<26;i++)P.push([X0+24+rn10(i,1)*(X1-X0-48),YL+20+rn10(i,2)*(YB-YL-48)]);
  /* 沈んだあとの位置(底にかたまる) */
  var Q=P.map(function(p,i){var c=i%5;return [X0+60+c*62+((i*13)%26)-13,YB-14-Math.floor(i/5)*7-((i*7)%10)];});
  o+=G(.4,bkr10(X0,X1,YL,YB));
  function scene(u,ions,lab,tag){var g='';P.forEach(function(p,i){var v=ez10(u*1.25-(i%7)*.05);g+=cp10(p[0]+(Q[i][0]-p[0])*v,p[1]+(Q[i][1]-p[1])*v,8.5,BR,"−");});
   ions.forEach(function(q){g+=ci10(q[0],q[1],q[3],q[2]);});if(lab)g+='<text x="'+((X0+X1)/2)+'" y="92" text-anchor="middle" style="font:800 15px var(--sans);fill:'+OR13+'">'+lab+'</text>';return g;}
  /* ① 散らばって安定 */
  o+=W10(0,8.2,scene(0,[],""))+W10(0,8.2,tc12(210,92,"疎水コロイド(粘土)",0,15,INK13));
  /* ② 拡大して反発を見せる */
  var Z='<rect x="'+(X0+4)+'" y="'+(YL+4)+'" width="'+(X1-X0-8)+'" height="'+(YB-YL-12)+'" rx="12" style="fill:rgb(20,34,64)"/>';
  [[110,170],[290,170],[200,262]].forEach(function(p){Z+=cp10(p[0],p[1],34,BR,"−");});
  Z+='<path d="M148 170 H252 M232 230 L166 198 M168 230 L234 198" style="stroke:'+RD13+';stroke-width:2.4;stroke-dasharray:5 4"/>';
  Z+='<path d="M148 170 l10 -6 v12 z M252 170 l-10 -6 v12 z" style="fill:'+RD13+'"/>';
  Z+='<text x="210" y="132" text-anchor="middle" style="font:800 16px var(--sans);fill:'+RD13+'">同じ − どうしで反発</text>';
  o+=W10(8.2,21.6,scene(0,[],"")+Z+tc12(210,92,"拡大",0,15,"#FFD166"));
  /* ③ Na⁺ をたくさん、ゆっくり(粒子は少しずつ寄るだけ) */
  var DX=206,DY=74,g3='',m;
  P.forEach(function(p,i){g3+=MV10(23+(i%7)*1.2,18,(Q[i][0]-p[0])*.42,(Q[i][1]-p[1])*.42,cp10(p[0],p[1],8.5,BR,"−"));});
  for(m=0;m<30;m++){var tx=X0+24+rn10(m,5)*(X1-X0-48),ty=YL+12+rn10(m,6)*186,st=22+m*.42;g3+=W10(st,44,MV10(st,1.8,tx-DX,ty-DY,ci10(DX,DY,6,"+"),"ease-in"));}
  g3+='<path d="M206 40 V60 M196 40 H216 M200 60 L206 70 L212 60" style="fill:none;stroke:#DDE5F0;stroke-width:2.4"/><text x="210" y="92" text-anchor="middle" style="font:800 15px var(--sans);fill:'+OR13+'">Na⁺(1価)をたくさん → ゆっくり</text>';
  o+=W10(21.6,44,g3);
  /* ④ Al³⁺ を少し、すばやく: 1 つの Al³⁺ のまわりに、負のコロイド粒子が集まって固まり、沈む */
  var g4='',C=[0,1,2,3,4].map(function(c){return [X0+62+c*64,YB-34];}),cnt=[0,0,0,0,0];
  P.forEach(function(p,i){var c=i%5,k=cnt[c]++,n=Math.ceil((26-c)/5),ang=-Math.PI/2+k*2*Math.PI/n,tx=C[c][0]+18*Math.cos(ang),ty=Math.min(C[c][1]+18*Math.sin(ang),YB-10);
   g4+=MV10(45.4+(i%7)*.12,3.4,tx-p[0],ty-p[1],cp10(p[0],p[1],8.5,BR,"−"),"cubic-bezier(.45,0,.75,1)");});
  for(m=0;m<5;m++){var st2=44.2+m*.2;g4+=W10(st2,999,MV10(st2,3.6,C[m][0]-DX,C[m][1]-DY,ci10(DX,DY,8.5,"3+"),"cubic-bezier(.3,0,.6,1)"));}
  g4+='<path d="M206 40 V60 M196 40 H216 M200 60 L206 70 L212 60" style="fill:none;stroke:#DDE5F0;stroke-width:2.4"/><text x="210" y="92" text-anchor="middle" style="font:800 15px var(--sans);fill:'+OR13+'">Al³⁺(3価)を少し → すばやく沈む</text>';
  o+=W10(44,999,g4);
  /* 右のカード */
  o+=cd10(420,54,356,76,.8)+tt(436,84,"疎水コロイド",1,16,"nm","start")+tt(436,112,"水との結びつきが弱い(水酸化鉄・粘土)",1.3,12.5,"cl","start");
  o+=cd10(420,142,356,76,22)+tt(436,172,"凝析",22.2,16,"nm","start")+tt(436,200,"少量の電解質で 集まって沈む",22.5,13,"cl","start");
  o+=G(44,'<rect x="420" y="230" width="356" height="92" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(438,260,"反対符号で 価数が大きいほど 有効",44.2,14,"nm","start")+tt(438,296,"負コロイド: Al³⁺ > Ca²⁺ > Na⁺",46,17,"hv","start");
  return o;}},
/* 7 塩析と保護コロイド(大きなビーカー 1 つ。水和はアップで、塩析は元の大きさで) */
{d:56,caps:[[0,"ゼラチンやデンプン、タンパク質のコロイドは、水と結びつきやすく、親水コロイドといいます。"],[10,"拡大すると、粒子のまわりに、水分子がたくさんついています。このため、少量の電解質では沈みません。"],[18,"多量の電解質を加えると、イオンに水分子を奪われて、粒子が集まり沈みます。これを塩析といいます。"],[30,"疎水コロイドに、親水コロイドを加えると、まわりを包んで、凝析しにくくなります。このときの、親水コロイドを、保護コロイドといいます。"],[44,"覚え方は、「親の応援で、行政訴訟」。親水コロイドは、塩析。凝析するのは、疎水コロイド、です。"]],
 svg:function(){var o=W10CSS,i,k,GN="#7CC79A",X0=40,X1=380,YL=104,YB=312;
  var P=[];for(i=0;i<14;i++)P.push([X0+34+rn10(i,3)*(X1-X0-68),YL+30+rn10(i,4)*(YB-YL-66)]);
  var Q=P.map(function(p,i){var c=i%4;return [X0+80+c*62+((i*11)%22)-11,YB-18-Math.floor(i/4)*14];});
  o+=G(.4,bkr10(X0,X1,YL,YB));
  function hyd(x,y,r,n,a){var g='';for(var j=0;j<n;j++){var t=j*2*Math.PI/n;g+='<circle cx="'+(x+r*Math.cos(t)).toFixed(1)+'" cy="'+(y+r*Math.sin(t)).toFixed(1)+'" r="3" style="fill:'+BL13+';fill-opacity:'+a+'"/>';}return g;}
  function scene(u,ions){var g='';P.forEach(function(p,i){var v=ez10(u*1.3-(i%5)*.06),x=p[0]+(Q[i][0]-p[0])*v,y=p[1]+(Q[i][1]-p[1])*v;g+=hyd(x,y,17,8,Math.max(0,1-u*1.6))+cp10(x,y,11,GN,"");});
   ions.forEach(function(q){g+=ci10(q[0],q[1],6,q[2]);});return g;}
  /* ① 散らばっている */
  o+=W10(0,10.2,scene(0,[])+tc12(210,92,"親水コロイド(ゼラチン・タンパク質など)",0,14,INK13));
  /* ② 拡大: 水分子がたくさんついている */
  var Z='<rect x="'+(X0+4)+'" y="'+(YL+4)+'" width="'+(X1-X0-8)+'" height="'+(YB-YL-12)+'" rx="12" style="fill:rgb(20,34,64)"/>'+cp10(210,206,42,GN,"");
  for(i=0;i<22;i++){var t=i*2*Math.PI/22;Z+='<circle cx="'+(210+60*Math.cos(t)).toFixed(1)+'" cy="'+(206+60*Math.sin(t)).toFixed(1)+'" r="6.5" style="fill:'+BL13+';stroke:var(--ink);stroke-width:1"/>';}
  Z+='<text x="210" y="132" text-anchor="middle" style="font:800 15px var(--sans);fill:#8FC2FF">水分子がたくさんついている(水和)</text>';
  o+=W10(10.2,18,scene(0,[])+Z+tc12(210,92,"拡大",0,15,"#FFD166"));
  /* ③ 多量の電解質で水を奪われて沈む: イオンが入る → 粒子についていた水分子が近くのイオンへ移ってイオンを囲む → 水を失った粒子が集まって沈む */
  var DX=206,DY=74,g3='',m,IP=[],cap=[];
  for(m=0;m<40;m++){var tx=X0+20+rn10(m,7)*(X1-X0-40),ty=YL+34+rn10(m,8)*96,st=18+m*.12;IP.push([tx,ty]);cap.push(0);g3+=W10(st,30.2,MV10(st,1.5,tx-DX,ty-DY,ci10(DX,DY,6,m%2?"+":"−"),"ease-in"));}
  P.forEach(function(p,i){g3+=MV10(25.4+(i%5)*.3,3.4,Q[i][0]-p[0],Q[i][1]-p[1],cp10(p[0],p[1],11,GN,""),"cubic-bezier(.45,0,.75,1)");});
  /* 水分子: 粒子のまわり(半径 17)→ 近くのイオンのまわり(半径 10)。1 つのイオンに 3 個まで */
  P.forEach(function(p,i){for(var j=0;j<8;j++){var t=j*Math.PI/4,x0=p[0]+17*Math.cos(t),y0=p[1]+17*Math.sin(t),best=-1,bd=1e9;
    IP.forEach(function(q,k){if(cap[k]>=3)return;var d=Math.hypot(q[0]-x0,q[1]-y0);if(d<bd){bd=d;best=k;}});
    var q=IP[best],ta=cap[best]*2.09+(best%3)*.6;cap[best]++;var x1=q[0]+10*Math.cos(ta),y1=q[1]+10*Math.sin(ta);
    g3+=MV10(23.4+(i%5)*.35+j*.05,1.9,x1-x0,y1-y0,'<circle cx="'+x0.toFixed(1)+'" cy="'+y0.toFixed(1)+'" r="3.2" style="fill:'+BL13+';stroke:var(--ink);stroke-width:.6"/>',"ease-in-out");}});
  g3+='<path d="M206 40 V60 M196 40 H216 M200 60 L206 70 L212 60" style="fill:none;stroke:#DDE5F0;stroke-width:2.4"/><text x="210" y="92" text-anchor="middle" style="font:800 15px var(--sans);fill:'+OR13+'">イオンが水分子を奪い、粒子が沈む(塩析)</text>';
  g3+='<g><circle cx="300" cy="124" r="3.2" style="fill:'+BL13+'"/><text x="308" y="128" style="font:700 11px var(--sans);fill:#8FC2FF">= 水分子</text></g>';
  o+=W10(18,30.2,g3);
  /* ④ 保護コロイド: 疎水コロイドを親水コロイドが包む → 電解質を入れても沈まない */
  var Pp='';[[110,170],[200,150],[300,180],[150,250],[260,250],[330,120]].forEach(function(p){Pp+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" style="fill:'+GN+';fill-opacity:.55"/>'+cp10(p[0],p[1],10,"#C08A5A","−");});
  [[90,130],[240,200],[180,286],[350,240],[60,240]].forEach(function(q){Pp+=ci10(q[0],q[1],6,"+");});
  o+=W10(30.2,999,Pp+tc12(210,92,"疎水コロイドを親水コロイドが包む → 沈まない",0,14,"#8FE0B0"));
  /* 右のカード */
  o+=cd10(420,54,356,76,.8)+tt(436,84,"親水コロイド",1,16,"nm","start")+tt(436,112,"ゼラチン・デンプン・タンパク質",1.3,12.5,"cl","start");
  o+=cd10(420,142,356,76,18)+tt(436,172,"塩析",18.2,16,"nm","start")+tt(436,200,"多量の電解質で 水を奪われて沈殿",18.5,13,"cl","start");
  o+=cd10(420,230,356,92,30)+tt(436,260,"保護コロイド",30.2,16,"nm","start")+tt(436,290,"例: 墨汁のにかわ・アラビアゴム",30.5,13,"cl","start");
  /* 覚え方(背景はグレーにしない) */
  o+=G(44,'<rect x="60" y="96" width="680" height="170" rx="16" style="fill:rgb(14,24,46);stroke:#FFD166;stroke-width:2"/>')+tc12(400,130,"覚え方",44.2,15,"#FFD166");
  o+=tc12(400,182,"親 の 応援 で 行政 訴訟",44.6,34,"#FFFFFF");
  o+=tc12(180,234,"親 = 親水コロイド",46,15,"#8FE0B0")+tc12(330,234,"応援 = 塩析",46.6,15,"#8FE0B0")+tc12(480,234,"行政 = 凝析",47.2,15,"#FFB27A")+tc12(630,234,"訴訟 = 疎水コロイド",47.8,15,"#FFB27A");
  return o;}},
/* 8 まとめ */
{d:40,caps:[[0,"第10回のまとめです。"],[4,"半透膜を通して、溶媒が移動する現象が浸透で、液面差をなくす圧力が、浸透圧です。"],[14,"浸透圧は、Π が c R T。電解質は、電離後の粒子で数えます。"],[24,"コロイド粒子は、1 から 100 ナノメートル。チンダル現象、ブラウン運動、電気泳動、透析が、特徴です。"],[34,"疎水コロイドは凝析、親水コロイドは塩析で、沈みます。親の応援で、行政訴訟、と覚えましょう。"]],
 svg:function(){var R=[["浸透圧","半透膜 ・ Π = c R T(粒子で数える)",4],["コロイド粒子","1〜100 nm ・ ろ紙は通る",14],["コロイドの性質","チンダル ・ ブラウン運動 ・ 電気泳動 ・ 透析",24],["沈殿のさせかた","疎水 → 凝析(少量)、親水 → 塩析(多量)  「親の応援で行政訴訟」",34]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"粒子の大きさと数に注目",34,14,OR13);return o;}}
];
addHd2(R10,1,[[0,56,"浸透圧"]]);addHd2(R10,2,[[0,44,"ファントホッフの法則"]]);addHd2(R10,3,[[0,60,"浸透圧の計算"]]);addHd2(R10,4,[[0,44,"コロイドとは"]]);addHd2(R10,5,[[0,56,"コロイドの性質"]]);addHd2(R10,6,[[0,66,"凝析"]]);addHd2(R10,7,[[0,56,"塩析と保護コロイド"]]);addHd2(R10,8,[[0,40,"まとめ"]]);
askAdd(R10,ask({ans:"Na₃PO₄",q:"水酸化鉄(Ⅲ)の正コロイドを、最も少量で凝析させるのは、次のうちどれか。|NaCl ・ Na₂SO₄ ・ Na₃PO₄(濃度は同じ)",cap:"水酸化鉄の、正のコロイドを、最も少量で、凝析させる電解質は、塩化ナトリウム、硫酸ナトリウム、リン酸ナトリウムの、どれでしょうか。電荷の符号と、価数に、注目しましょう。",
 ac:"答えは、リン酸ナトリウムです。正のコロイドには、反対符号の、陰イオンが有効で、価数が大きいほど強く働きます。塩化物イオンは 1価、硫酸イオンは 2価、リン酸イオンは 3価です。",
 figQ:function(r){var o="";o+=tt(40,146,"正に帯電したコロイド",1,16,"nm","start");[["NaCl",1],["Na₂SO₄",2],["Na₃PO₄",3]].forEach(function(a,k){o+=cd10(40,164+k*44,260,36,2+k*.3)+tt(56,188+k*44,a[0],2.2+k*.3,16,"nm","start");});return ko(r,o);},
 figA:function(r){var o="";o+=tt(40,146,"正コロイド → 反対符号の陰イオンが有効",r,15,"nm","start")+tt(40,190,"価数: Cl⁻ (1) < SO₄²⁻ (2) < PO₄³⁻ (3)",r+2,16,"nm","start")+pill13(40,222,300,"Na₃PO₄ がいちばん有効",r+4,17,OR13);return o;}}),8);

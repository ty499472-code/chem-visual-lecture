/* ========== 補13 亜鉛と塩酸の反応 グラフ問題【発展・補足】 ========== */
function gp13(ox,W){var kx=W/80,ky=214/600;return {x:function(v){return +(ox+kx*v).toFixed(1);},y:function(v){return +(282-ky*v).toFixed(1);}};}
function ax13(ox,W,t){var g=gp13(ox,W),o="",i;
  for(i=0;i<=6;i++){o+='<line x1="'+ox+'" y1="'+g.y(i*100)+'" x2="'+(ox+W)+'" y2="'+g.y(i*100)+'" style="stroke:var(--muted);stroke-width:.6;opacity:.35"/>';if(i%2===0)o+='<text x="'+(ox-8)+'" y="'+(g.y(i*100)+4)+'" text-anchor="end" style="font-size:13px;fill:var(--muted)">'+(i*100)+'</text>';}
  for(i=0;i<=8;i++){o+='<line x1="'+g.x(i*10)+'" y1="282" x2="'+g.x(i*10)+'" y2="287" style="stroke:var(--ink);stroke-width:1.2"/>';if(i%2===0)o+='<text x="'+g.x(i*10)+'" y="300" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+(i*10)+'</text>';}
  o+='<line x1="'+ox+'" y1="282" x2="'+(ox+W+10)+'" y2="282" style="stroke:var(--ink);stroke-width:2"/><line x1="'+ox+'" y1="282" x2="'+ox+'" y2="58" style="stroke:var(--ink);stroke-width:2"/>';
  o+='<text x="'+(ox+W/2)+'" y="315" text-anchor="middle" style="font-size:13px;fill:var(--ink)">加えた塩酸の体積 [mL]</text><text transform="rotate(-90 '+(ox-40)+' 170)" x="'+(ox-40)+'" y="170" text-anchor="middle" style="font-size:13px;fill:var(--ink)">発生した H₂ の体積 [mL]</text>';
  return G(t,o);}
function ln13(g,t,pts,col,dash){var d="";pts.forEach(function(p,i){d+=(i?"L":"M")+g.x(p[0])+" "+g.y(p[1])+" ";});return G(t,'<path d="'+d+'" style="fill:none;stroke:'+col+';stroke-width:3.2;stroke-linejoin:round'+(dash?';stroke-dasharray:7 5':'')+'"/>');}
function dt13(g,x,y,t,col,r){return G(t,'<circle cx="'+g.x(x)+'" cy="'+g.y(y)+'" r="'+(r||5)+'" style="fill:'+(col||BL13)+';stroke:var(--ink);stroke-width:1.2"/>');}
function gd13(g,x,y,t,col){return G(t,'<line x1="'+g.x(x)+'" y1="'+g.y(y)+'" x2="'+g.x(x)+'" y2="282" style="stroke:'+col+';stroke-width:1.6;stroke-dasharray:5 4"/><line x1="'+g.x(x)+'" y1="'+g.y(y)+'" x2="'+g.x(0)+'" y2="'+g.y(y)+'" style="stroke:'+col+';stroke-width:1.6;stroke-dasharray:5 4"/>');}
function bk13(cx,y,zn,hc,t){var o='<path d="M'+(cx-36)+' '+y+' v62 q0 8 8 8 h56 q8 0 8 -8 v-62" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><rect x="'+(cx-34)+'" y="'+(y+22)+'" width="68" height="48" rx="5" style="fill:#CFE8F7"/>',i;for(i=0;i<zn;i++)o+='<rect x="'+(cx-28+i*20)+'" y="'+(y+58)+'" width="16" height="9" rx="2" style="fill:#9AA0A6;stroke:var(--ink);stroke-width:1"/>';for(i=0;i<hc;i++)o+='<circle cx="'+(cx-22+(i%3)*22)+'" cy="'+(y+34+Math.floor(i/3)*16)+'" r="6" style="fill:#F0A23B;stroke:var(--ink);stroke-width:1"/>';return G(t,o);}
var L13S=[
{d:8,caps:[[0,"ここは補足です。亜鉛と塩酸の反応を、グラフから読み取る問題を解説します。"]],svg:title1("グラフで考える 亜鉛と塩酸の反応")},
/* 1 問題 */
{d:60,caps:[[0,"問題です。亜鉛 Zn 1.30 gを入れた容器に、1.0 mol/Lの塩酸を少しずつ加えていきます。加えた塩酸の体積と、発生した水素の体積を、標準状態に換算して調べました。"],[16,"結果をグラフにすると、このようになりました。塩酸を加えるにつれて水素の体積は増えていきますが、途中でそれ以上増えなくなります。"],[30,"なぜ、グラフは途中で折れ曲がるのでしょうか。どちらの物質が先になくなったのかを考えていきましょう。亜鉛の原子量は65で、標準状態の気体1 molは22.4 Lとします。"]],
 svg:function(){var o="",g=gp13(80,440),A="",k,Hc=[112,224,336,448,448,448,448,448];
  A+=tt(400,58,"亜鉛 Zn 1.30 g に 1.0 mol/L の塩酸を加える",.5,19,"hv");
  A+='<rect x="324" y="84" width="14" height="70" rx="3" style="fill:#EAF5FB;stroke:var(--ink);stroke-width:2"/><rect x="326" y="104" width="10" height="48" style="fill:#F6D9B0"/><line x1="331" y1="154" x2="331" y2="176" style="stroke:var(--ink);stroke-width:2"/>';
  A+=tt(420,106,"塩酸 1.0 mol/L",1.5,15,"nm","start")+bk13(331,190,3,0,.8).replace(/<circle/g,"<circle")+tt(331,286,"Zn 1.30 g",1.8,15,"nm");
  A+='<path d="M367 194 H470" style="fill:none;stroke:var(--ink);stroke-width:2"/><rect x="470" y="176" width="180" height="40" rx="6" style="fill:#F4F9FD;stroke:var(--ink);stroke-width:2"/><rect x="470" y="182" width="96" height="28" style="fill:#E3F0FA"/><line x1="566" y1="176" x2="566" y2="216" style="stroke:var(--ink);stroke-width:2"/><rect x="650" y="188" width="40" height="16" style="fill:#DDE3E6;stroke:var(--ink);stroke-width:1.6"/>';
  A+=tt(560,242,"発生した H₂ の体積を測る",2.2,15,"nm")+tt(400,312,"Zn = 65 ・ 標準状態の気体 1 mol = 22.4 L",2.6,13,"cl");
  o+=ko(16,A);
  o+=ax13(80,440,16);
  [10,20,30,40,50,60,70,80].forEach(function(x,i){o+=dt13(g,x,Math.min(11.2*x,448),17+i);});
  o+=ln13(g,25.5,[[0,0],[40,448],[80,448]],BL13);
  o+=tt(630,70,"塩酸 [mL]",17,13,"cl")+tt(720,70,"H₂ [mL]",17,13,"cl");
  Hc.forEach(function(h,i){o+=tt(630,96+i*24,String((i+1)*10),17.2+i,16,"nm")+tt(720,96+i*24,String(h),17.2+i,16,"nm");});
  o+=G(30,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="15" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40),g.y(448)-24,"なぜ?",30.4,18,RD13);
  return o;}},
/* 2 グラフの読み方 */
{d:54,caps:[[0,"グラフを見てみましょう。折れ曲がる点より左では、塩酸を加えた量に比例して、水素が発生しています。"],[12,"このとき、加えた塩酸はすべて亜鉛と反応しています。亜鉛はまだ残っているので、足りないのは塩酸のほうです。"],[26,"折れ曲がる点より右では、水素の体積が一定です。亜鉛がすべて反応し終わっているので、塩酸を加えても水素は増えません。余っているのは塩酸です。"],[42,"つまり、折れ曲がる点は、亜鉛と塩酸がちょうど反応した点です。この点を、計算で求めましょう。"]],
 svg:function(){var o="",g=gp13(80,440);
  o+=ax13(80,440,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13);[10,20,30,40,50,60,70,80].forEach(function(x){o+=dt13(g,x,Math.min(11.2*x,448),.6);});
  o+=G(12,'<rect x="'+g.x(0)+'" y="62" width="'+(g.x(40)-g.x(0))+'" height="220" style="fill:'+TL13+';opacity:.13"/>')+tt(g.x(18),104,"塩酸が不足",12.4,16,"hv")+tt(g.x(18),126,"亜鉛が余る",12.8,16,"hv");
  o+=G(26,'<rect x="'+g.x(40)+'" y="62" width="'+(g.x(80)-g.x(40))+'" height="220" style="fill:'+OR13+';opacity:.13"/>')+tt(g.x(60),160,"亜鉛がなくなる",26.4,16,"hv")+tt(g.x(60),182,"塩酸が余る",26.8,16,"hv");
  o+=G(42,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="15" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40)-10,g.y(448)-24,"ちょうど反応",42.4,16,RD13);
  o+=bk13(640,78,3,0,12.2)+tt(724,108,"Zn が残る",12.6,15,"nm")+tt(724,128,"HCl は全部反応",12.8,13,"cl")+bk13(640,196,0,6,26.2)+tt(724,226,"HCl が残る",26.6,15,"nm")+tt(724,246,"Zn は全部反応",26.8,13,"cl");
  o+=tc12(640,176,"🟠 = HCl",12.2,13,"#B8691C")+"";
  return o;}},
/* 3 ちょうど反応 */
{d:56,caps:[[0,"折れ曲がる点は、亜鉛と塩酸がちょうど反応した点です。まず亜鉛1.30 gの物質量を求めます。原子量は65なので、n = "+FR("1.30 g","65 g/mol")+" = 0.020 mol です。"],[16,"反応式は Zn + 2HCl → ZnCl₂ + H₂ です。係数を表にします。亜鉛は1 molから0.020 molへ、0.020倍になっています。"],[30,"そこで塩酸は2 molの0.020倍で0.040 mol、水素は1 molの0.020倍で0.020 molです。"],[42,"亜鉛1.30 gとちょうど反応する塩酸は0.040 mol。このとき発生する水素は0.020 molです。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[490,570,650,730],H=["Zn","HCl","ZnCl₂","H₂"],A=["0.020","0.040","0.020","0.020"];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+G(42,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="14" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40)+30,g.y(448)-22,"ここ",42.4,16,RD13);
  o+=eqAt13(cx,[["","Zn"],["2","HCl"],["","ZnCl₂"],["","H₂"]],["+","→","+"],150,16,.8);
  o+=fet13(420,108,"Zn  n =","1.30 g","65 g/mol","= 0.020 mol",3,16,BL13);
  o+=tt(400,190,"係数",16.4,13,"hv","start")+tt(400,258,"実際",21,13,"hv","start");
  ["1","2","1","1"].forEach(function(c,i){o+=cardR(cx[i]-34,164,68,38,16.4+i*.2)+tt(cx[i],189,c+" mol",16.6+i*.2,14,"nm");});
  ["0.020","x","y","z"].forEach(function(c,i){o+=cardR(cx[i]-34,232,68,38,21+i*.2)+(i?ko(30.5,tt(cx[i],258,c,21.2,17,"hv"))+G(30.5,tt(cx[i],258,A[i]+" mol",30.5,13,"hv")):tt(cx[i],258,c+" mol",21.2,13,"nm"));});
  cx.forEach(function(x,i){o+=a10(x,206,x,230,26+i*.4,OR13,3)+tc12(x+8,224,"×0.020",26.2+i*.4,11,OR13,"start");});
  o+=pill13(440,282,340,"HCl 0.040 mol  ・  H₂ 0.020 mol",42,15);
  return o;}},
/* 4 座標 */
{d:50,caps:[[0,"折れ曲がる点の塩酸の体積を求めます。塩酸は1.0 mol/Lなので、V = "+FR("0.040 mol","1.0 mol/L")+" = 0.040 L。つまり、40 mLです。"],[16,"次に水素の体積です。標準状態では1 molが22.4 Lなので、0.020 mol × 22.4 L/mol = 0.448 L。つまり、448 mLです。"],[32,"したがって折れ曲がる点は、塩酸40 mL、水素448 mLの点です。グラフと一致しますね。"]],
 svg:function(){var o="",g=gp13(56,320);
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,40,448,32,RD13,7)+gd13(g,40,448,32,RD13)+tc12(g.x(40),298,"40",32.4,13,RD13)+tc12(g.x(0)-24,g.y(448)+4,"448",32.6,13,RD13);
  o+=tt(605,70,"折れ曲がる点",.6,18,"hv");
  o+=tc12(430,106,"塩酸の体積",1,16,BL13,"start")+fet13(430,150,"V =","0.040 mol","1.0 mol/L","= 0.040 L",4,17,BL13)+tc12(430,198,"= 40 mL",12,20,BL13,"start");
  o+=tc12(430,234,"水素の体積",16.4,16,OR13,"start")+tc12(430,262,"V = 0.020 × 22.4 = 0.448 L",20,16,OR13,"start")+tc12(430,288,"= 448 mL",24,20,OR13,"start");
  o+=G(32,'<rect x="430" y="296" width="345" height="22" rx="11" style="fill:var(--accent);opacity:.16"/>')+tt(602,312,"折れ曲がる点 (40 mL, 448 mL)",32.4,14,"hv");
  return o;}},
/* 5 塩酸が不足 */
{d:66,caps:[[0,"塩酸を25 mL加えたとき、発生する水素の体積と、反応後に残る物質を考えます。塩酸25 mLの物質量は 1.0 mol/L × 0.025 L = 0.025 mol です。"],[14,"亜鉛は0.020 molあります。亜鉛と反応するのに必要な塩酸は0.040 molですが、塩酸は0.025 molしかありません。折れ曲がる点より左なので、塩酸が不足しています。"],[32,"不足している塩酸0.025 molをすべて使います。係数の比から、反応する亜鉛は0.0125 mol、発生する水素も0.0125 molです。"],[48,"亜鉛は 0.020 − 0.0125 = 0.0075 mol 余ります。水素の体積は 0.0125 × 22.4 = 0.280 L で、280 mLです。グラフの点とも一致します。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[525,615,705],V=[["反応前",18,["0.020","0.025","0"]],["変化",33,["−0.0125","−0.025","+0.0125"]],["反応後",49,["0.0075","0","0.0125"]]];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,25,280,50,RD13,7)+gd13(g,25,280,50,RD13)+tc12(g.x(25),298,"25",50.4,13,RD13)+tc12(g.x(0)-24,g.y(280)+4,"280",50.6,13,RD13);
  o+=tt(430,64,"HCl  1.0 mol/L × 0.025 L = 0.025 mol",.8,15,"nm","start");
  ["Zn","HCl","H₂"].forEach(function(h,i){o+=tt(cx[i],108,h,14.2,17,"hv");});o+=tt(430,108,"[mol]",14.2,13,"cl","start");
  V.forEach(function(v,i){var y=142+i*34;o+=tt(430,y+5,v[0],v[1],14,"hv","start");v[2].forEach(function(x,k){o+=tt(cx[k],y+5,x,v[1]+.4+k*.2,16,"nm");});});
  o+=G(22,'<ellipse cx="615" cy="142" rx="46" ry="15" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tc12(430,246,"HCl が不足(0.025 < 0.040)",22.4,15,RD13,"start");
  o+=tc12(430,272,"H₂ : 0.0125 × 22.4 = 0.280 L = 280 mL",50,14,OR13,"start")+tc12(430,298,"余る Zn : 0.0075 × 65 ≈ 0.49 g",54,14,TL13,"start");
  return o;}},
/* 6 亜鉛が不足 */
{d:62,caps:[[0,"塩酸を60 mL加えたときを考えます。塩酸の物質量は 1.0 mol/L × 0.060 L = 0.060 mol です。"],[12,"亜鉛0.020 molと反応する塩酸は0.040 molです。塩酸は0.060 molあるので、今度は亜鉛が不足しています。折れ曲がる点より右です。"],[28,"不足している亜鉛0.020 molをすべて使います。反応する塩酸は0.040 mol、発生する水素は0.020 molです。"],[42,"塩酸は 0.060 − 0.040 = 0.020 mol 余ります。水素は0.020 molのままなので、体積は448 mLで、40 mLのときと変わりません。"],[54,"余った塩酸と反応する亜鉛はもうないので、水素はこれ以上増えないのです。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[525,615,705],V=[["反応前",12,["0.020","0.060","0"]],["変化",29,["−0.020","−0.040","+0.020"]],["反応後",43,["0","0.020","0.020"]]];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,60,448,44,RD13,7)+gd13(g,60,448,44,RD13)+tc12(g.x(60),298,"60",44.4,13,RD13)+tc12(g.x(0)-24,g.y(448)+4,"448",44.6,13,RD13);
  o+=tt(430,64,"HCl  1.0 mol/L × 0.060 L = 0.060 mol",.8,15,"nm","start");
  ["Zn","HCl","H₂"].forEach(function(h,i){o+=tt(cx[i],108,h,8.2,17,"hv");});o+=tt(430,108,"[mol]",8.2,13,"cl","start");
  V.forEach(function(v,i){var y=142+i*34;o+=tt(430,y+5,v[0],v[1],14,"hv","start");v[2].forEach(function(x,k){o+=tt(cx[k],y+5,x,v[1]+.4+k*.2,16,"nm");});});
  o+=G(14,'<ellipse cx="525" cy="142" rx="46" ry="15" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tc12(430,246,"Zn が不足(必要な HCl 0.040 < 0.060)",14.4,15,RD13,"start");
  o+=tc12(430,272,"H₂ : 0.020 × 22.4 = 0.448 L = 448 mL",44,14,OR13,"start")+tc12(430,298,"余る HCl : 0.020 mol",48,14,TL13,"start");
  return o;}},
/* 7 まとめ */
{d:48,caps:[[0,"まとめです。グラフが折れ曲がる点は、亜鉛と塩酸がちょうど反応した点でした。"],[10,"折れ曲がる点より左では、塩酸が不足していて、水素の量は塩酸の量で決まります。右では亜鉛が不足していて、水素の量は亜鉛の量で決まります。"],[26,"つまり、発生する気体の量は、不足している物質で決まります。"],[34,"では、亜鉛を0.65 gに減らして同じ実験をすると、グラフはどうなるでしょうか。折れ曲がる点は、塩酸20 mL、水素224 mLに移ります。傾きは変わりません。"]],
 svg:function(){var o="",g=gp13(80,440),C=[["折れ曲がる点","ちょうど反応した点",.6,INK13],["左 … 塩酸が不足","水素は塩酸の量で決まる",10,TL13],["右 … 亜鉛が不足","水素は亜鉛の量で決まる",18,OR13]];
  o+=ax13(80,440,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,40,448,.6,RD13,6);
  C.forEach(function(c,i){var y=66+i*70;o+=cardR(560,y,230,60,c[2]).replace('class="card"','class="card" style="stroke:'+c[3]+';stroke-width:2.4"')+tt(675,y+26,c[0],c[2]+.3,16,"hv")+tt(675,y+48,c[1],c[2]+.6,14,"nm");});
  o+=G(26,'<rect x="560" y="276" width="230" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(675,297,"不足している物質で決まる",26.4,15,"hv");
  o+=ln13(g,36,[[0,0],[20,224],[80,224]],"#7C8B90",true)+dt13(g,20,224,36.5,RD13,6)+tc12(g.x(52),g.y(224)+22,"Zn 0.65 g のとき",37,15,"#5A6A70")+tc12(g.x(20)-4,g.y(224)-14,"(20, 224)",37.5,14,RD13);
  return o;}}
];
addHd2(L13S,1,[[0,999,"グラフの問題"]]);
addHd2(L13S,2,[[0,999,"グラフの読み方"]]);
addHd2(L13S,3,[[0,999,"ちょうど反応する量"]]);
addHd2(L13S,4,[[0,999,"折れ曲がる点の座標"]]);
addHd2(L13S,5,[[0,999,"塩酸が不足する場合"]]);
addHd2(L13S,6,[[0,999,"塩酸が余る場合"]]);

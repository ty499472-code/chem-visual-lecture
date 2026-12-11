/* ========== 理論化学 第6回 結晶格子① ========== */
function at6(x,y,r,col,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.5"/>');}
/* 球を 8 つに切った形(3D を斜め上から見た図)。gap: 切り分けた間隔、hi: 強調する 1 つ(0〜7、−1 でなし)
   1 つのかけら(球の 1/8)は凸な立体なので、輪郭は投影した点の凸包。こちらを向いた切り口(平らな面)を上に重ねる */
function sph8(cx,cy,R,gap,hi,col){var Y=.62,Pp=.42,cY=Math.cos(Y),sY=Math.sin(Y),cP=Math.cos(Pp),sP=Math.sin(Pp);
 function pr(v){var x=v[0]*cY+v[2]*sY,z1=-v[0]*sY+v[2]*cY,y=v[1]*cP-z1*sP,z=v[1]*sP+z1*cP;return [x,y,z];}
 function arc(a,b,n){var o=[];for(var i=0;i<=n;i++){var t=i/n*Math.PI/2,c=Math.cos(t),s=Math.sin(t);o.push([a[0]*c+b[0]*s,a[1]*c+b[1]*s,a[2]*c+b[2]*s]);}return o;}
 function hull(P){P=P.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});function cr(o,a,b){return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);}
  var lo=[],up=[],i;for(i=0;i<P.length;i++){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],P[i])<=0)lo.pop();lo.push(P[i]);}
  for(i=P.length-1;i>=0;i--){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],P[i])<=0)up.pop();up.push(P[i]);}up.pop();lo.pop();return lo.concat(up);}
 var pcs=[],k=0;[-1,1].forEach(function(sx){[-1,1].forEach(function(sy){[-1,1].forEach(function(sz){pcs.push({s:[sx,sy,sz],i:k++,d:pr([sx,sy,sz])[2]});});});});
 pcs.sort(function(a,b){return a.d-b.d;});var o="";
 pcs.forEach(function(p){var sx=p.s[0],sy=p.s[1],sz=p.s[2],off=pr([sx*gap/R,sy*gap/R,sz*gap/R]),ox=cx+off[0]*R,oy=cy-off[1]*R,on=p.i===hi,dim=hi>=0&&!on;
  function S(v){var q=pr(v);return [ox+q[0]*R,oy-q[1]*R];}
  function path(L){return 'M'+L.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join(" L")+' Z';}
  var pts=[[0,0,0]],a,b2,c;for(a=0;a<=8;a++)for(b2=0;b2<=8-a;b2++){c=8-a-b2;var v=[sx*a,sy*b2,sz*c],n=Math.hypot(v[0],v[1],v[2]);pts.push([v[0]/n,v[1]/n,v[2]/n]);}
  var H=hull(pts.map(S)),cc=on?OR13:(dim?"#4E5D78":col),op=1,X=[sx,0,0],Yv=[0,sy,0],Z=[0,0,sz];
  var g='<path d="'+path(H)+'" style="fill:'+cc+';fill-opacity:'+op+';stroke:var(--ink);stroke-width:1.1;stroke-opacity:.75"/>';
  [[[-sx,0,0],arc(Yv,Z,10)],[[0,-sy,0],arc(Z,X,10)],[[0,0,-sz],arc(X,Yv,10)]].forEach(function(f){if(pr(f[0])[2]>.02)g+='<path d="'+path([S([0,0,0])].concat(f[1].map(S)))+'" style="fill:'+(on?"#FFD7B5":dim?"#7E8BA3":"#CFE0F5")+';fill-opacity:'+op+';stroke:var(--ink);stroke-width:1;stroke-opacity:.6"/>';});
  o+=g;});
 return o;}
/* 立方体(斜投影)。type: "s"(単純) "b"(体心) "f"(面心) */
function cube6(x,y,s,type,t,ac,bc,r){var k=s*.42,yt=y+k,o="",P=function(a,b){return a+" "+b;};
  var FTL=[x,yt],FTR=[x+s,yt],FBL=[x,yt+s],FBR=[x+s,yt+s],BTL=[x+k,y],BTR=[x+k+s,y],BBL=[x+k,y+s],BBR=[x+k+s,y+s];
  o+=G(t,'<path d="M'+P(BTL[0],BTL[1])+' H'+BTR[0]+' V'+BBR[1]+' H'+BBL[0]+'Z" style="fill:none;stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 3"/><path d="M'+P(FBL[0],FBL[1])+' L'+P(BBL[0],BBL[1])+' M'+P(FTL[0],FTL[1])+' L'+P(BTL[0],BTL[1])+' M'+P(FTR[0],FTR[1])+' L'+P(BTR[0],BTR[1])+' M'+P(FBR[0],FBR[1])+' L'+P(BBR[0],BBR[1])+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  o+=G(t,'<rect x="'+x+'" y="'+yt+'" width="'+s+'" height="'+s+'" style="fill:#EAF3FA;fill-opacity:.35;stroke:var(--ink);stroke-width:2.4"/>');
  var cs=[BBL,BBR,BTL,BTR];cs.forEach(function(c){o+=at6(c[0],c[1],r,ac,t+.2);});
  if(type=="b")o+=at6(x+(k+s)/2,y+(k+s)/2,r,bc,t+.4);
  if(type=="f"){[[x+k+s/2,y+s/2],[x+k/2,y+(k+s)/2],[x+s+k/2,y+(k+s)/2],[x+s/2+k/2,y+k/2],[x+s/2+k/2,y+k/2+s]].forEach(function(c){o+=at6(c[0],c[1],r,bc,t+.4);});}
  [FBL,FBR,FTL,FTR].forEach(function(c){o+=at6(c[0],c[1],r,ac,t+.2);});
  if(type=="f")o+=at6(x+s/2,yt+s/2,r,bc,t+.4);
  return o;}
function hexl6(x,y,n,r,col,t,off){var o="",i,j;for(j=0;j<2;j++)for(i=0;i<n;i++)o+=at6(x+i*2*r+(j%2)*r+(off||0),y+j*r*1.74,r,col,t);return o;}
var R6=[
{d:6,caps:[[0,"理論化学の第6回は、結晶格子の1回目です。金属結晶の、構造を考えます。"]],svg:title1("金属結晶の単位格子")},
/* 1 結晶と単位格子 */
{d:62,caps:[[0,"固体のうち、粒子が、規則正しく並んだものを、結晶といいます。"],[10,"結晶には、4つの種類があります。金属結晶、イオン結晶、共有結合結晶、分子結晶です。"],[28,"結晶の中で、同じ並び方が、くり返されている、最小の単位を、単位格子といいます。"],[44,"第6回では、このうち、金属原子が、規則正しく並んだ、金属結晶を、詳しく見ていきます。"]],
 svg:function(){var o="",i,j;
  for(i=0;i<7;i++)for(j=0;j<5;j++)o+=at6(60+i*52,84+j*52,15,i<2&&j<2?OR13:BL13,.6+i*.05);
  o+=G(28,'<rect x="60" y="84" width="52" height="52" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:3;stroke-dasharray:6 4"/>')+tc12(190,60,"同じ並びが くり返される",28.2,14,INK13)+tc12(86,320,"単位格子",30,14,OR13);
  var T=[["金属結晶","Cu・Fe・Na",12,OR13],["イオン結晶","NaCl・CaF₂",16,BL13],["共有結合結晶","C(ダイヤモンド)・SiO₂",20,BL13],["分子結晶","CO₂(ドライアイス)・I₂",24,BL13]];
  T.forEach(function(a,k){var y=60+k*60;o+=G(a[2],'<rect x="460" y="'+y+'" width="320" height="50" rx="12" class="card"/>')+tt(476,y+31,a[0],a[2]+.2,16,"nm","start")+tt(620,y+31,a[1],a[2]+.4,12.5,"cl","start");});
  o+=G(46,'<rect x="456" y="56" width="328" height="58" rx="14" style="fill:none;stroke:'+OR13+';stroke-width:3"/>');
  return o;}},
/* 2 金属結晶の3つの構造 */
{d:72,caps:[[0,"金属結晶の構造は、おもに、3種類です。まず、体心立方格子。立方体の、8つの頂点と、中心に、原子があります。"],[18,"次に、面心立方格子。8つの頂点と、6つの面の中心に、原子があります。"],[32,"もう1つは、六方最密構造です。原子の層が、A、B、A、Bの順に、積み重なります。"],[46,"1つの原子に、接している原子の数を、配位数といいます。配位数は、体心立方格子で 8、面心立方格子と、六方最密構造で 12 です。"],[62,"配位数が大きいほど、原子が、すき間なく、詰まっています。"]],
 svg:function(){var o="";
  o+=cube6(50,70,110,"b",.6,BL13,OR13,10)+G(1,tc12(150,264,"体心立方格子",1,15,INK13));
  o+=cube6(300,70,110,"f",18,BL13,OR13,10)+G(19,tc12(400,264,"面心立方格子",19,15,INK13));
  o+=G(32,tc12(660,264,"六方最密構造",32,15,INK13));(function(){var r=17,sp=34,rh=29.4,Y=[112,141.4,170.8,200.2],C=[BL13,OR13,BL13,OR13],L=["A","B","A","B"],tm=[32,33.4,34.8,36.2];Y.forEach(function(y,k){var q="";for(var i=0;i<5;i++){q+='<circle cx="'+(585+i*sp+(k%2?sp/2:0))+'" cy="'+y+'" r="'+r+'" style="fill:'+C[k]+';stroke:var(--ink);stroke-width:1.6"/>';}o+=G(tm[k],q)+G(tm[k]+.2,tc12(762,y+5,L[k],tm[k]+.2,14,C[k]));});})();
  o+=G(46,'<rect x="40" y="282" width="226" height="34" rx="17" style="fill:'+BL13+';fill-opacity:.14;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(153,305,"配位数 8(Na・Fe)",46.2,14,INK13);
  o+=G(50,'<rect x="288" y="282" width="226" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(401,305,"配位数 12(Cu・Ag・Al)",50.2,14,INK13);
  o+=G(54,'<rect x="536" y="282" width="226" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(649,305,"配位数 12(Mg・Zn)",54.2,14,INK13);
  return o;}},
/* 3 単位格子中の原子数(実際は接している大きな球 → 考えるときは小さな球。頂点の原子は球を 8 つに切った 1 つ) */
{d:72,caps:[[0,"単位格子の中に、原子が何個含まれるかを、数えましょう。体心立方格子で考えます。"],[6,"実際の結晶では、原子は、もっと大きく、となりの原子と、接しています。それでは中が見えにくいので、数えるときは、球を小さくかいて、考えます。"],[20,"頂点の原子は、8個の単位格子で、共有されています。球を、8つに切り分けると、1つの単位格子に入るのは、そのうちの 1つ、8分の 1 個ぶんです。"],[38,"頂点は 8か所ありますから、8分の 1 かける 8 で、1個です。"],[50,"中心の原子は、この単位格子だけのものなので、1個です。"],[60,"合計は、1 足す 1 で、2個です。"]],
 svg:function(){var o="";
  function WIN(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(2)+'s linear;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g>';}
  o+='<style>@keyframes trwin{from{opacity:1}to{opacity:1}}</style>';
  o+=cube6(50,50,160,"b",.6,BL13,OR13,11)+G(.8,tc12(168,308,"体心立方格子",.8,14,INK13));
  /* 実際の大きさ と 小さい球 */
  o+=WIN(6,19.6,cube6(352,62,100,"b",0,BL13,OR13,40)+tc12(423,262,"実際は大きく、接している",0,13,INK13)+cube6(582,62,100,"b",0,BL13,OR13,9)+tc12(653,262,"数えるときは小さくかく",0,13,OR13)+'<path d="M512 140 h40" style="stroke:'+OR13+';stroke-width:2.4"/><path d="M552 140 l-9 -6 v12 z" style="fill:'+OR13+'"/>');
  /* 球を 8 つに切る */
  var cx=470,cy=150,R=58;
  o+=WIN(19.6,24.5,sph8(cx,cy,R,0,-1,BL13));
  o+=WIN(24.5,28,sph8(cx,cy,R,16,-1,BL13));
  o+=WIN(28,37.6,sph8(cx,cy,R,16,7,BL13)+tc12(cx+R+50,cy-34,"この 1 つが",0,15,OR13,"start")+tc12(cx+R+50,cy-12,"単位格子の中",0,15,OR13,"start")+tc12(cx+R+50,cy+18,"= 1/8 個",0,20,OR13,"start"));
  o+=WIN(20,37.6,tc12(470,262,"球を 8 つに切ると、1 つの単位格子に入るのは 1 つだけ",0,14,INK13));
  o+=WIN(30,37.6,'<circle cx="50" cy="117" r="22" style="fill:none;stroke:'+OR13+';stroke-width:2.6"/>'+tc12(50,92,"1/8",0,14,OR13));
  /* 数える */
  o+=G(38,'<rect x="330" y="56" width="450" height="64" rx="12" class="card"/>')+tc12(555,80,"頂点の原子:8個の単位格子で共有",38.1,13.5,INK13)+tc12(555,106,"→ 1個ぶんの 1/8 だけ含まれる",38.3,15,BL13);
  o+=G(39,'<rect x="330" y="134" width="450" height="54" rx="12" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(350,168,"頂点:",39.2,17,INK13,"start")+fr12(420,160,"1","8",39.4,17,"var(--ink)")+tc12(440,168,"× 8 = 1 個",40,17,INK13,"start");
  o+=G(50,'<rect x="330" y="200" width="450" height="46" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(555,230,"中心:1 × 1 = 1 個",50.2,17,OR13);
  o+=G(60,'<rect x="330" y="258" width="450" height="52" rx="26" style="fill:'+OR13+';fill-opacity:.2;stroke:'+OR13+';stroke-width:2"/>')+tc12(555,292,"合計 1 + 1 = 2 個",60.2,21,OR13);
  return o;}},
{d:48,caps:[],svg:function(){return "";}}
];
R6.pop();
R6.push(
/* 4 接する方向と原子半径 */
{d:80,caps:[[0,"原子の半径を、単位格子の一辺 a で表してみましょう。原子は、接している方向で、まっすぐ並びます。"],[12,"体心立方格子では、立方体の、体対角線に沿って、原子が接しています。体対角線の長さは、半径 r の 4個ぶん、つまり 4 r です。"],[30,"体対角線の長さは、三平方の定理から、ルート 3 かける a です。したがって、r は、ルート 3 分の 4 かける a になります。"],[48,"面心立方格子では、面の対角線に沿って、原子が接しています。面の対角線は、4 r です。"],[62,"面の対角線は、ルート 2 かける a ですから、r は、ルート 2 割る 4 かける a になります。"]],
 svg:function(){var o="",k=.42*110;
  o+=cube6(40,70,110,"b",.6,BL13,OR13,10)+G(14,'<path d="M40 '+(70+k+110)+' L'+(40+k+110)+' 70" style="stroke:'+RD13+';stroke-width:4.5;stroke-linecap:round"/>')+tc12(130,266,"体心立方格子",.8,14,INK13);
  o+=G(30,'<rect x="40" y="276" width="200" height="40" rx="12" style="fill:'+RD13+';fill-opacity:.12;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(108,302,"4r = √3 a →",30.2,15,RD13)+G(34,fe12(166,297,"r =","√3 a","4",34,14,RD13));
  o+=cube6(430,70,110,"f",.8,BL13,OR13,10)+G(50,'<path d="M430 '+(70+k)+' L'+(430+110)+' '+(70+k+110)+'" style="stroke:'+RD13+';stroke-width:4.5;stroke-linecap:round"/>')+tc12(520,266,"面心立方格子",.9,14,INK13);
  o+=G(62,'<rect x="430" y="276" width="200" height="40" rx="12" style="fill:'+RD13+';fill-opacity:.12;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(498,302,"4r = √2 a →",62.2,15,RD13)+G(64,fe12(556,297,"r =","√2 a","4",64,14,RD13));
  o+=G(16,'<rect x="250" y="70" width="160" height="104" rx="12" class="card"/>')+tc12(330,96,"体対角線",16.2,13.5,INK13)+tc12(330,120,"a² + a² + a² = (4r)²",20,12.5,INK13)+tc12(330,146,"4r = √3 a",24,15,RD13);
  o+=G(52,'<rect x="640" y="70" width="140" height="104" rx="12" class="card"/>')+tc12(710,96,"面の対角線",52.2,13.5,INK13)+tc12(710,120,"a² + a² = (4r)²",54,12.5,INK13)+tc12(710,146,"4r = √2 a",58,15,RD13);
  return o;}},
/* 5 充填率 */
{d:72,caps:[[0,"単位格子の体積のうち、原子が占める体積の割合を、充填率といいます。"],[10,"体心立方格子で、計算しましょう。原子は2個で、体積は、3分の 4 パイ r の 3乗の、2個ぶんです。r に、ルート 3 a 割る 4 を、代入します。"],[34,"整理すると、ルート 3 パイ割る 8 で、約 0.68。充填率は、約 68 パーセントです。"],[46,"面心立方格子は、原子が 4個で、r は、ルート 2 a 割る 4 です。計算すると、ルート 2 パイ割る 6 で、約 74 パーセントです。"],[62,"六方最密構造も、同じく、約 74 パーセントです。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="24" y="44" width="752" height="46" rx="12" class="card"/>')+tc12(400,74,"充填率 = 原子の体積の合計 ÷ 単位格子の体積",.8,16.5,INK13);
  o+=G(10,fe12(40,134,"体心:","2 × ⁴⁄₃πr³","a³",10,15,"var(--ink)"))+G(22,tt(220,140,"(r = √3a/4 を代入)",22,13,"cl","start"))+G(34,tt(400,140,"= √3π/8 ≒ 0.68",34,15,"hv","start"));
  o+=G(46,fe12(40,190,"面心:","4 × ⁴⁄₃πr³","a³",46,15,"var(--ink)"))+G(48,tt(220,196,"(r = √2a/4 を代入)",48,13,"cl","start"))+G(52,tt(400,196,"= √2π/6 ≒ 0.74",52,15,"hv","start"));
  o+=bar3(580,290,150,46,BL13,36,"体心","68 %")+bar3(646,290,163,46,OR13,54,"面心","74 %")+bar3(712,290,163,46,OR13,64,"六方","74 %");
  o+=G(24,'<rect x="40" y="226" width="440" height="70" rx="12" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(260,254,"接する方向の長さから r を a で表す",24.2,14.5,INK13)+tc12(260,280,"→ 原子の体積 ÷ a³ で 充填率",26,14.5,OR13);
  return o;}},
/* 6 密度の計算 */
{d:84,caps:[[0,"密度を、計算してみましょう。銅は、面心立方格子で、単位格子の一辺は、3.6 × 10⁻⁸ センチメートルです。銅の原子量は 63.5、アボガドロ定数は、6.0 × 10²³ です。"],[20,"面心立方格子の、単位格子には、原子が 4個含まれます。質量は、4 かける 63.5 割る、6.0 × 10²³ で、約 4.2 × 10⁻²² グラムです。"],[44,"体積は、一辺の 3乗で、約 4.7 × 10⁻²³ 立方センチメートルです。"],[56,"密度は、質量 割る 体積で、約 9.1 グラム毎立方センチメートルです。"],[70,"単位格子の、質量と体積から、密度を求められます。"]],
 svg:function(){var o="";
  o+=cardR(24,36,752,60,.3)+tt(44,62,"Cu:面心立方格子 ・ a = 3.6×10⁻⁸ cm ・ 原子量 63.5",.5,15.5,"nm","start")+tt(44,86,"アボガドロ定数 6.0×10²³ /mol",.7,14.5,"nm","start");
  o+=cube6(50,116,100,"f",.9,BL13,OR13,9);
  o+=G(20,'<rect x="230" y="108" width="540" height="56" rx="12" class="card"/>')+G(22,fe12(246,136,"質量:","4 × 63.5","6.0×10²³",22,14.5,"var(--ink)"))+G(30,tt(470,142,"≒ 4.2×10⁻²² g",30,15,"hv","start"));
  o+=G(44,'<rect x="230" y="176" width="540" height="46" rx="12" class="card"/>')+tt(246,206,"体積: (3.6×10⁻⁸)³ ≒ 4.7×10⁻²³ cm³",44.2,15,"nm","start");
  o+=G(56,'<rect x="230" y="236" width="540" height="62" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+G(56.2,fe12(250,268,"密度:","4.2×10⁻²²","4.7×10⁻²³",56.2,15,"var(--ink)"))+G(62,tt(500,276,"≒ 9.1 g/cm³",62,19,"hv","start"));
  return o;}},
{d:48,caps:[[0,"第6回のまとめです。"],[4,"金属結晶には、体心立方格子、面心立方格子、六方最密構造があります。配位数は、8、12、12 です。"],[16,"単位格子の原子数は、体心立方格子が 2個、面心立方格子が 4個です。頂点は 8分の 1、面は 2分の 1 で数えます。"],[30,"原子は、体対角線や面の対角線に沿って接し、そこから、半径が決まります。充填率は、68 パーセントと、74 パーセントです。"],[42,"密度は、単位格子の質量を、体積で割って求めます。"]],
 svg:function(){var R=[["3つの構造","体心立方(配位数 8)、面心立方・六方最密(12)",4],["原子の数","体心 2 個、面心 4 個(頂点 1/8・面 1/2)",16],["半径と充填率","4r = √3 a, √2 a、68 %, 74 %",30],["密度","ρ = 単位格子の質量 ÷ 体積",42]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"単位格子で 数える・測る",44,14,OR13);return o;}});
addHd2(R6,1,[[0,62,"結晶と単位格子"]]);addHd2(R6,2,[[0,72,"金属結晶の3つの構造"]]);addHd2(R6,3,[[0,66,"単位格子の原子数"]]);addHd2(R6,4,[[0,80,"原子半径と接する方向"]]);addHd2(R6,5,[[0,72,"充填率"]]);addHd2(R6,6,[[0,84,"密度の計算"]]);addHd2(R6,7,[[0,48,"まとめ"]]);
askAdd(R6,ask({ans:"4 個",q:"面心立方格子の単位格子には、原子が何個含まれるでしょうか。|頂点は 1/8 個、面の中心は 1/2 個として数えます。",cap:"面心立方格子の、単位格子には、原子が何個、含まれるでしょうか。頂点は、8分の 1 個、面の中心は、2分の 1 個として、数えてみましょう。",
 ac:"答えは、4個です。頂点は、8分の 1 かける 8 で、1個。面の中心は、2分の 1 かける 6 で、3個。合計で、4個です。",
 figQ:function(r){var o="";o+=cube6(80,112,120,"f",.8,BL13,OR13,11)+tc12(165,306,"面心立方格子",1,15,INK13)+tc12(430,200,"?",2,34,INK13);return ko(r,o);},
 figA:function(r){var o="";o+=fe12(40,176,"頂点:","1","8",r,18,"var(--ink)")+tt(150,184,"× 8 = 1",r+1,18,"hv","start")+fe12(40,226,"面:","1","2",r+2,18,"var(--ink)")+tt(150,234,"× 6 = 3",r+3,18,"hv","start")+pill13(40,262,320,"合計 1 + 3 = 4 個",r+5,16,OR13);return o;}}),4);
INSX(6,R6,6,EXR(44,[[0,"原子半径を、求める例題です。銅は、面心立方格子で、単位格子の一辺は、3.6 × 10⁻⁸ cm です。銅原子の半径は、いくらでしょうか。"],[12,"面心立方格子では、面の対角線の上で、原子が、接しています。面の対角線の長さ、ルート2 a が、半径 r の 4つ分です。"],[24,"r は、ルート2 a を 4 で割って、1.41 × 3.6 × 10⁻⁸ ÷ 4 で、約 1.3 × 10⁻⁸ cm です。"],[36,"体心立方格子では、立方体の対角線で接するので、ルート3 a = 4r です。"]],
 "原子の半径を求める",["銅は面心立方格子で、単位格子の一辺は 3.6 × 10⁻⁸ cm である。","銅原子の半径は何 cm か。(√2 = 1.41)"],
 [[12,"面の対角線で原子が接する: √2 a = 4r"],[24,{f:["r =","√2 a","4","= 1.41 × 3.6×10⁻⁸ ÷ 4 ≒ 1.3×10⁻⁸ cm"]}]],
 [30,"r ≒ 1.3 × 10⁻⁸ cm"],[36,"体心: √3 a = 4r ・ 面心: √2 a = 4r"]),"例題 原子半径","面心立方(銅) a = 3.6×10⁻⁸ cm: √2 a = 4r より r ≒ 1.3×10⁻⁸ cm。");

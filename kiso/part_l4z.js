/* ===== 第4回 補足: 水の体積変化 ===== */
function hexV(cx,cy,r){var a=[],k;for(k=0;k<6;k++){var t=(30+60*k)*Math.PI/180;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}return a;}
function bkr(x,y,w,h,d){return G(d,'<path d="M'+x+' '+y+' L'+x+' '+(y+h)+' L'+(x+w)+' '+(y+h)+' L'+(x+w)+' '+y+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>');}
var L4S=[
{d:6,caps:[[0,"第4回の補足です。水の体積の変化を、くわしく見ていきます。"]],svg:title1("氷が水に浮くわけ・4℃で体積が最小になるわけ")},
/* 1 氷と水の体積 */
{d:44,caps:[[0,"水が凍って氷になると、体積が大きくなります。同じ質量の水と氷で、体積を比べます。"],[12,"水が氷になると、体積は約9%増えます。逆に、氷がとけて水になると、体積は減ります。"],[28,"このため、氷は水に浮きます。密度は、1 cm³ あたりの質量です。同じ質量で体積が大きい氷は、密度が小さいので、水に浮くのです。"]],
 svg:function(){
  var o=tt(165,62,"質量 100 g",.5,16,"nm");
  o+=bkr(90,100,150,190,.4);
  o+=ko(14,G(.8,'<rect x="91" y="170" width="148" height="120" style="fill:#BFE0F0;opacity:.85"/>'))+tt(165,236,"水",1,20,"hv");
  o+=G(.8,'<line x1="60" y1="170" x2="250" y2="170" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>')+tt(52,174,"水の液面",1,12,"cl","end");
  o+=G(14,'<rect x="91" y="159" width="148" height="131" style="fill:#DCEEFA;stroke:#7FA2E8;stroke-width:2"/>')+tt(165,236,"氷",14.5,20,"hv");
  o+=G(16,'<path d="M262 170 L262 159" style="stroke:#C8203F;stroke-width:3"/><path d="M262 154 L256 164 L268 164Z" style="fill:#C8203F"/>')+tt(274,170,"体積 約9%増",16.5,16,"hv","start");
  o+=tt(165,312,"水 100 → 氷 109(体積の比べ)",17,13,"cl");
  o+=cardR(380,40,390,262,26);
  o+=G(28,'<path d="M410 120 L410 280 L740 280 L740 120" style="fill:none;stroke:var(--ink);stroke-width:3"/><rect x="411" y="170" width="328" height="110" style="fill:#BFE0F0;opacity:.75"/>');
  o+=G(28.4,'<rect x="530" y="163" width="80" height="74" rx="6" style="fill:#EAF6FF;stroke:#7FA2E8;stroke-width:2.5"/><rect x="411" y="170" width="328" height="110" style="fill:#BFE0F0;opacity:.45"/>');
  o+=G(29,'<line x1="560" y1="163" x2="560" y2="170" style="stroke:var(--ink);stroke-width:1"/>')+tt(570,150,"水面より上(約1/12)",30,14,"cl","start")+tt(570,212,"氷",29.5,22,"hv");
  o+=tt(575,70,"氷は水に浮く",28,20,"hv")+tt(575,302,"密度: 氷 < 水",34,16,"cl");
  return o;}},
/* 2 氷の構造 */
{d:50,caps:[[0,"では、なぜ氷のほうが体積が大きいのでしょうか。氷の中の、水分子のならび方を見てみましょう。"],[10,"水分子の水素原子と、となりの水分子の酸素原子は、強く引き合います。この引力を、水素結合といいます。"],[26,"氷では、水素結合によって、水分子が、すき間の多い六角形のならびをつくります。すき間が多いぶん、体積が大きくなります。"]],
 svg:function(){
  var o="",H1=hexV(330,190,62),H2=hexV(330+2*62*Math.cos(Math.PI/6),190,62),pts=[],seen={},edges=[],rr=lcg(9);
  function key(p){return Math.round(p[0])+","+Math.round(p[1]);}
  function add(p){var k=key(p);if(seen[k]==null){seen[k]=pts.length;pts.push(p);}return seen[k];}
  [H1,H2].forEach(function(H){for(var k=0;k<6;k++){var a=add(H[k]),b=add(H[(k+1)%6]),e=Math.min(a,b)+"-"+Math.max(a,b);if(edges.indexOf(e)<0)edges.push(e);}});
  edges.forEach(function(e,i){var s=e.split("-"),a=pts[+s[0]],b=pts[+s[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy),u=[dx/L,dy/L];
    o+=G(12+i*.6,'<line x1="'+(a[0]+u[0]*17).toFixed(1)+'" y1="'+(a[1]+u[1]*17).toFixed(1)+'" x2="'+(b[0]-u[0]*17).toFixed(1)+'" y2="'+(b[1]-u[1]*17).toFixed(1)+'" style="stroke:#3F7FD0;stroke-width:2.8;stroke-dasharray:5 4"/>');});
  pts.forEach(function(p,i){o+=mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.75,2+i*.5,Math.round((rr()-.5)*40));});
  o+=tt(384,296,"氷:水分子が、すき間の多い六角形のならび",3,15,"cl");
  o+=G(10,'<path d="M548 118 L494 168" style="stroke:var(--flame);stroke-width:2.2;fill:none"/>')+tt(556,112,"水素結合",10.4,18,"hv","start")+tt(556,134,"(水素原子と酸素原子の引力)",10.8,13,"cl","start");
  o+=G(26,'<circle cx="330" cy="190" r="30" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:3;stroke-dasharray:6 4"/><circle cx="437.4" cy="190" r="30" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:3;stroke-dasharray:6 4"/>');
  o+=G(26.6,'<path d="M556 236 L470 198" style="stroke:#1E9E5A;stroke-width:2.2;fill:none"/>')+tt(562,240,"すき間",26.8,20,"hv","start")+tt(562,262,"→ そのぶん体積が大きい",28,14,"cl","start");
  return o;}},
/* 3 融解 */
{d:42,caps:[[0,"氷がとけて水になると、この六角形のならびがこわれます。"],[10,"水分子は、すき間に入りこみます。同じ数の水分子が、より小さな体積の中に、入るようになります。"],[26,"その結果、水の体積は、氷より約9%小さくなります。"]],
 svg:function(){
  var o="",H=hexV(180,175,56),rr=lcg(4),W=[];
  o+=G(.4,'<rect x="60" y="76" width="240" height="190" rx="6" style="fill:none;stroke:var(--ink);stroke-width:3"/>')+tt(180,66,"氷",.5,20,"hv");
  H.forEach(function(p,i){var q=H[(i+1)%6],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.sqrt(dx*dx+dy*dy);
    o+=G(1.5,'<line x1="'+(p[0]+dx/L*17).toFixed(1)+'" y1="'+(p[1]+dy/L*17).toFixed(1)+'" x2="'+(q[0]-dx/L*17).toFixed(1)+'" y2="'+(q[1]-dy/L*17).toFixed(1)+'" style="stroke:#3F7FD0;stroke-width:2.8;stroke-dasharray:5 4"/>');
    o+='<g class="vib" style="--ax:1.5px;--ay:1.5px;--dur:.25s;--d:.8s">'+mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.8,.8+i*.2,Math.round((rr()-.5)*40))+'</g>';});
  o+=G(1.5,'<circle cx="180" cy="175" r="30" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:2.5;stroke-dasharray:6 4"/>')+tt(180,180,"すき間",2,15,"hv");
  o+=arr1(310,175,430,10)+tt(370,160,"融解",10.2,18,"hv");
  o+=G(10.5,'<rect x="440" y="96" width="240" height="170" rx="6" style="fill:#EAF3F9;stroke:var(--ink);stroke-width:3"/>')+tt(560,66,"水",10.6,20,"hv");
  for(var i=0;i<6;i++)o+=bncG(441,97,679,265,16,11+i*.2,40+i*9,34+(i%3)*8,470+(i%3)*80,130+Math.floor(i/3)*70,mol("H2O",0,0,.8,11+i*.2,Math.round((rr()-.5)*70)));
  o+=tt(180,296,"氷の体積:109",12,17,"nm")+tt(560,296,"水の体積:100",12.4,17,"nm");
  o+=G(26,'<path d="M690 96 L704 96 L704 266 L690 266" style="fill:none;stroke:#C8203F;stroke-width:3"/>')+tt(712,186,"約9%",26.4,17,"hv","start")+tt(712,208,"小さい",26.8,17,"hv","start");
  return o;}},
/* 4 水の体積と温度 */
{d:48,caps:[[0,"次は、水の温度による、体積の変化です。同じ質量の水の体積を、0℃から温度を上げながら、見ていきます。"],[10,"0℃から温度を上げると、水の体積は、いったん小さくなります。"],[20,"4℃で、水の体積は、最小になります。体積が最小のとき、密度は最大です。"],[30,"4℃をこえて温度を上げると、体積は、ふたたび大きくなっていきます。"]],
 svg:function(){
  var o="",X=function(T){return 100+62*T;},Y=function(T){return T<4?270-4.4*Math.pow(T-4,2):270-3.6*Math.pow(T-4,2);},i,k;
  o+=G(.3,'<line x1="90" y1="60" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="740" y2="290" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(110,60,"体積",.5,15,"mut","start")+tt(740,330,"温度[℃]",.5,14,"mut","end");
  for(k=0;k<=10;k+=2)o+=tt(X(k),310,String(k),.6,13,"mut");
  var P1="M"+X(0)+" "+Y(0),P2="M"+X(4)+" "+Y(4);
  for(k=.5;k<=4.001;k+=.5)P1+=" L"+X(k).toFixed(1)+" "+Y(k).toFixed(1);
  for(k=4.5;k<=10.001;k+=.5)P2+=" L"+X(k).toFixed(1)+" "+Y(k).toFixed(1);
  o+='<path class="draw" pathLength="1" d="'+P1+'" style="--d:10s;--dur:10s;stroke:#3F7FD0;stroke-width:5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>';
  o+='<path class="draw" pathLength="1" d="'+P2+'" style="--d:30s;--dur:14s;stroke:#E8651A;stroke-width:5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>';
  /* 進む点と温度表示 */
  var T0=[];for(k=0;k<=4.001;k+=.5)T0.push([k,10+k/4*10]);for(k=4.5;k<=10.001;k+=.5)T0.push([k,30+(k-4)/6*14]);
  T0.forEach(function(t,i){var nx=T0[i+1]?T0[i+1][1]:48;o+=ko(nx,G(t[1],'<circle cx="'+X(t[0]).toFixed(1)+'" cy="'+Y(t[0]).toFixed(1)+'" r="7" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/>'));});
  for(k=0;k<=10;k++){var t0=k<=4?10+k/4*10:30+(k-4)/6*14,t1=k<4?10+(k+1)/4*10:(k===4?30:(k<10?30+(k-3)/6*14:48));
    if(k===4){o+=G(20,ko(30,tt(260,122,"4℃",20,34,"hv")));}else o+=G(k===0?9:t0,ko(k===0?10+.25*10:t1,tt(260,122,k+"℃",k===0?9:t0,34,"hv")));}
  o+=tt(260,80,"いまの温度",.8,14,"mut");
  o+=G(20,'<line x1="'+X(4)+'" y1="270" x2="'+X(4)+'" y2="290" style="stroke:#C8203F;stroke-width:3"/><circle cx="'+X(4)+'" cy="'+Y(4)+'" r="10" style="fill:none;stroke:#C8203F;stroke-width:3"/>')+tt(X(4),236,"4℃で体積が最小(密度が最大)",20.4,16,"hv");
  return o;}},
/* 5 4℃で最小になるわけ */
{d:62,caps:[[0,"なぜ、4℃で体積が最小になるのでしょうか。水の体積には、2つの変化が、同時にはたらいています。"],[10,"1つ目は、氷のような、すき間の多いならびが、こわれていく変化です。分子がすき間にうまり、体積は小さくなります。0℃に近いほど、この影響は大きくなります。"],[26,"2つ目は、熱運動が激しくなり、分子どうしの距離が広がる変化です。体積は大きくなります。温度が高いほど、この影響は大きくなります。"],[42,"0℃から4℃までは、1つ目の影響が大きいので、体積は小さくなります。4℃をこえると、2つ目の影響が大きくなり、体積は大きくなります。"],[56,"2つの影響がつり合うところが、4℃です。"]],
 svg:function(){
  var o="",X=function(T){return 110+56*T;},k;
  o+=G(.3,'<line x1="90" y1="60" x2="90" y2="276" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="276" x2="700" y2="276" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(100,56,"影響の大きさ",.5,14,"mut","start")+tt(700,322,"温度[℃]",.5,14,"mut","end");
  for(k=0;k<=10;k+=2)o+=tt(X(k),296,String(k),.6,13,"mut");
  /* 緑: すき間がうまる(0℃で大, 高温で小) / 橙: 距離が広がる(0℃で小, 高温で大)。4℃で交わる */
  o+=G(42,'<rect x="'+X(0)+'" y="70" width="'+(X(4)-X(0))+'" height="206" style="fill:rgba(63,127,208,.14)"/>')+tt(X(2),256,"体積 ↓",42.4,17,"hv");
  o+=G(48,'<rect x="'+X(4)+'" y="70" width="'+(X(10)-X(4))+'" height="206" style="fill:rgba(232,101,26,.12)"/>')+tt(X(7),256,"体積 ↑",48.4,17,"hv");
  var GP="M"+X(0)+" 100",k2;for(k2=.5;k2<=10.001;k2+=.5)GP+=" L"+X(k2).toFixed(1)+" "+(276-176*Math.exp(-k2/5.59)).toFixed(1);
  o+='<path class="draw" pathLength="1" d="'+GP+'" style="--d:10s;--dur:10s;stroke:#2E9E6B;stroke-width:5;fill:none;stroke-linecap:round"/>';
  o+='<path class="draw" pathLength="1" d="M'+X(0)+' 266 L'+X(10)+' 76" style="--d:26s;--dur:10s;stroke:#E8651A;stroke-width:5;fill:none;stroke-linecap:round"/>';
  o+=tt(X(0)+8,86,"① すき間がうまる(体積↓)",11,15,"hv","start")+tt(X(10)-8,62,"② 距離が広がる(体積↑)",27,15,"hv","end");
  o+=G(56,'<line x1="'+X(4)+'" y1="190" x2="'+X(4)+'" y2="276" style="stroke:#C8203F;stroke-width:3;stroke-dasharray:6 4"/><circle cx="'+X(4)+'" cy="190" r="11" style="fill:none;stroke:#C8203F;stroke-width:3.5"/>')+tt(X(4),150,"つり合う = 4℃",56.4,18,"hv");
  return o;}},
/* 6 温度と体積(一般) */
{d:46,caps:[[0,"水にかぎらず、物質は、温度が上がると、熱運動が激しくなり、分子どうしの距離が広がります。"],[14,"このため、ほとんどの物質は、温度が上がると、体積が大きくなります。これを、熱膨張といいます。"],[30,"水は、0℃から4℃のあいだだけが、例外です。気体では、この変化が、とくに大きくなります。"]],
 svg:function(){
  var o="",i;
  o+=cardR(30,44,340,250,.3)+tt(200,76,"低温",.5,20,"hv");
  o+=G(.6,'<rect x="80" y="100" width="240" height="150" rx="6" style="fill:#EAF3F9;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<6;i++)o+=bnc(81,101,319,249,9,"#9DB7E8",.8+i*.1,34+i*6,28+(i%3)*6,100+(i%3)*70,120+Math.floor(i/3)*70);
  o+=tt(200,276,"体積:小",1.5,17,"nm");
  o+=cardR(430,44,340,250,14)+tt(600,76,"高温",14.4,20,"hv");
  o+=G(14.6,'<rect x="450" y="100" width="300" height="165" rx="6" style="fill:#FBEFE6;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<6;i++)o+=bnc(451,101,749,264,9,"#E8651A",15+i*.1,120+i*14,100+(i%3)*18,480+(i%3)*110,130+Math.floor(i/3)*100);
  o+=tt(600,284,"体積:大",15.5,17,"nm");
  o+=arr1(372,170,426,14)+tt(399,156,"加熱",14.2,15,"hv");
  o+=G(30,'<rect x="150" y="296" width="500" height="34" rx="17" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>')+tt(400,319,"水だけは、0〜4℃で、体積が小さくなる(例外)",30.4,15,"hv");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"水の体積の変化を、まとめます。"],[5,"氷は、水素結合で、すき間の多い六角形のならびをつくるので、水より体積が大きく、水に浮きます。"],[18,"水の体積は、4℃で最小になります。0℃から4℃までは、すき間がうまる影響が大きいからです。"],[30,"4℃をこえると、熱運動で分子の距離が広がる影響が大きくなり、体積は大きくなります。"]],
 svg:function(){
  var o="";
  [[5,"氷は水より体積が大きい","すき間の多い六角形のならび(水素結合)"],[18,"水の体積は 4℃ で最小","0〜4℃: すき間がうまる影響が大きい"],[30,"4℃ をこえると、体積は大きくなる","熱運動で、分子の距離が広がる"]].forEach(function(r,i){var y=50+i*92;
    o+=cardR(60,y,680,78,r[0]-.4)+tt(90,y+34,r[1],r[0],21,"nm","start")+tt(90,y+62,r[2],r[0]+.5,15,"cl","start");});
  return o;}}
];
addHd2(L4S,1,[[0,12,"氷と水の体積"],[12,28,"体積の増減"],[28,44,"氷が浮く"]]);
addHd2(L4S,2,[[0,10,"氷の構造"],[10,26,"水素結合"],[26,50,"すき間"]]);
addHd2(L4S,3,[[0,10,"融解"],[10,26,"すき間がうまる"],[26,42,"体積の差"]]);
addHd2(L4S,4,[[0,10,"水の体積と温度"],[10,20,"0〜4℃"],[20,30,"4℃で最小"],[30,48,"4℃から上"]]);
addHd2(L4S,5,[[0,10,"2つの変化"],[10,26,"① すき間"],[26,42,"② 熱運動"],[42,62,"つり合い"]]);
addHd2(L4S,6,[[0,14,"熱運動と距離"],[14,30,"熱膨張"],[30,46,"水は例外"]]);
addHd2(L4S,7,[[0,40,"まとめ"]]);

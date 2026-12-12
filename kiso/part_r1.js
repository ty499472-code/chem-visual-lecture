/* ========== 理論化学 第1回 気体の性質 ========== */
var GC1="#E8793B",GB1="#3F7FD0",GG1="#3FA57A";
/* シリンダー: 左 x、幅 w、底 yb、気体の高さ h(ピストンは気体の上)。粒子 n 個。t=出す時刻 */
function cyl1(x,w,yb,h,t,n,sp,col,hw,nf){hw=hw||190;var py=yb-h,o='',i;
  /* シリンダー: ガラスの肉厚(外線+内線)、気体の部分はうすい色(背景が透けない色で) */
  o+='<rect x="'+(x+3)+'" y="'+py+'" width="'+(w-6)+'" height="'+(h-3)+'" style="fill:rgba(110,170,235,.18)"/>';
  o+='<path d="M'+x+' '+(yb-hw)+' V'+yb+' H'+(x+w)+' V'+(yb-hw)+'" style="fill:none;stroke:var(--ink);stroke-width:3"/><path d="M'+(x-5)+' '+(yb-hw)+' V'+(yb+5)+' H'+(x+w+5)+' V'+(yb-hw)+'" style="fill:none;stroke:var(--ink);stroke-width:1.4;opacity:.6"/>';
  o+='<line x1="'+(x+8)+'" y1="'+(yb-hw+8)+'" x2="'+(x+8)+'" y2="'+(yb-10)+'" style="stroke:rgba(255,255,255,.28);stroke-width:3;stroke-linecap:round"/>';
  /* ピストン(金属・パッキン2本)と棒、取っ手 */
  o+='<rect x="'+(x+3)+'" y="'+(py-16)+'" width="'+(w-6)+'" height="16" rx="2" style="fill:rgb(150,163,178);stroke:var(--ink);stroke-width:1.8"/><line x1="'+(x+3)+'" y1="'+(py-11)+'" x2="'+(x+w-3)+'" y2="'+(py-11)+'" style="stroke:rgb(70,84,100);stroke-width:2"/><line x1="'+(x+3)+'" y1="'+(py-5)+'" x2="'+(x+w-3)+'" y2="'+(py-5)+'" style="stroke:rgb(70,84,100);stroke-width:2"/>';
  o+='<path d="M'+(x+w/2)+' '+(py-16)+' V'+(py-40)+'" style="stroke:rgb(150,163,178);stroke-width:6"/><rect x="'+(x+w/2-16)+'" y="'+(py-46)+'" width="32" height="7" rx="3" style="fill:rgb(150,163,178);stroke:var(--ink);stroke-width:1.4"/>';
  /* 押す力(圧力に比例した本数の矢印) */
  if(nf){for(i=0;i<nf;i++){var ax=x+w/2+(i-(nf-1)/2)*16;o+='<line x1="'+ax+'" y1="'+(py-74)+'" x2="'+ax+'" y2="'+(py-54)+'" style="stroke:'+RD13+';stroke-width:3"/><path d="M'+(ax-5)+' '+(py-56)+' L'+ax+' '+(py-48)+' L'+(ax+5)+' '+(py-56)+' Z" style="fill:'+RD13+'"/>';}}
  o=G(t,o);
  for(i=0;i<n;i++){o+=bnc(x+5,py+2,x+w-5,yb-2,6,col||GC1,t,sp*(1+(i%3)*.35),sp*(.8+(i%2)*.5),x+10+(i*17)%(w-24),py+8+(i*23)%Math.max(10,h-18));}
  return o;}
/* 例題を、できあがった回の場面列に差し込む(o 番目の場面の前)。キーワード一覧の場面番号もずらす */
function INSX(key,A,o,sc,title,desc){A.splice(o,0,sc);addHd2(A,o,[[0,sc.d,title]]);
 try{var K=(typeof KW_R!=="undefined")&&KW_R[key];if(K){K.forEach(function(e){if(e[1]>=o)e[1]++;});K.push([title,o,desc]);K.sort(function(a,b){return a[1]-b[1];});}}catch(e){}}
/* ===== 例題の場面(理論化学 共通): 問題 → 解き方を順に → 答え ===== */
/* L: [[時刻, 内容]] 内容は 文字列 か {f:[前, 分子, 分母, 後]}(分数) */
function EXR(d,caps,title,prob,L,ans,tip,fig){
 return {d:d,caps:caps,svg:function(){var o="",y,i,W=fig?430:760;
  o+=tc12(26,63,"例題 ― "+title,.2,17,OR13,"start");
  var ph=prob.length*24+14;o+=G(.4,'<rect x="24" y="78" width="'+(W+16)+'" height="'+ph+'" rx="10" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.4"/>');
  prob.forEach(function(t,k){o+=tc12(38,100+k*24,t,.6+k*.2,16,INK13,"start");});
  y=78+ph+34;
  L.forEach(function(l){var t=l[0],c=l[1],yy=y;
   if(typeof c==="string")o+=tc12(40,yy,c,t,18,INK13,"start");
   else{var f=c.f,x=40;o+=G(t,fe12(x,yy-6,f[0],f[1],f[2],t,18,"var(--ink)"));var w=wl12(f[0],18)+6+Math.max(wl12(f[1],18),wl12(f[2],18))+8;if(f[3])o+=tc12(x+w+6,yy,f[3],t,18,INK13,"start");}
   y+=(typeof c==="string")?36:48;});
  if(ans)o+=G(ans[0],'<rect x="'+(fig?514:470)+'" y="272" width="'+(fig?262:306)+'" height="44" rx="22" style="fill:'+OR13+';fill-opacity:.16;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(fig?645:623,301,ans[1],ans[0]+.2,20,OR13);
  if(tip)o+=G(tip[0],'<rect x="24" y="280" width="'+(fig?476:430)+'" height="36" rx="10" style="fill:'+TL13+';fill-opacity:.12;stroke:'+TL13+';stroke-width:1.4"/>')+tc12(36,304,tip[1],tip[0]+.2,14,TL13,"start");
  if(fig)o+=fig();
  return o;}};}
var R1=[
{d:6,caps:[[0,"理論化学の第1回は、気体の性質です。気体の圧力、ボイルの法則、シャルルの法則を、粒子の動きから、見ていきましょう。"]],svg:title1("気体の圧力・ボイルの法則・シャルルの法則")},
/* 1 気体の圧力 */
{d:62,caps:[[0,"気体の分子は、たえず、飛び回っています。この運動を、熱運動といいます。"],[10,"分子は、容器の壁に、次々と衝突します。一つ一つの衝突は、小さな力ですが、無数の分子が、壁を押し続けるため、壁には、力がはたらきます。"],[28,"壁の、単位面積あたりに、はたらく力を、圧力といいます。圧力 P は、力 F を、面積 S で割った値です。"],[42,"単位は、パスカル、記号 Pa です。1 Pa は、1 m² あたり、1 N の力です。"],[52,"分子の数が多いほど、また、分子が速いほど、衝突が増えて、圧力は、大きくなります。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="30" y="56" width="400" height="250" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/><rect x="426" y="56" width="10" height="250" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');
  for(i=0;i<14;i++)o+=bnc(36,62,424,300,8,[GC1,GB1,GG1][i%3],1+i*.1,70+(i%4)*28,52+(i%3)*24,60+(i*29)%320,70+(i*37)%200);
  [100,170,240].forEach(function(y,j){o+=G(14+j*.5,a10(392,y,452,y,14+j*.5,RD13,3));});
  o+=G(14,tc12(485,128,"壁を押す力",14.2,15,RD13,"start"));
  o+=G(28,'<rect x="470" y="150" width="310" height="156" rx="12" class="card"/>')+tc12(625,176,"圧力 P",28.2,16,INK13)+G(30,fe12(500,226,"P =","力 F","面積 S",30,24,"var(--ink)"))+G(32,tc12(625,276,"単位 Pa = N/m²",42,16,OR13))+G(36,tc12(625,300,"",36,10,INK13));
  o+=G(52,tc12(625,66,"分子が多い・速い → 圧力 大",52,14,OR13));
  return o;}},
/* 2 大気圧(トリチェリの実験: 水銀に沈めた管を立てると、水銀柱が 760 mm まで下がって止まる) */
{d:56,caps:[[0,"空気にも、重さがあります。そのため、私たちは、つねに、大気の圧力を、受けています。これを、大気圧といいます。"],[12,"トリチェリは、水銀で満たした管を、水銀の入った容器に沈め、閉じた側を上にして、立てていきました。すると、水銀は、約 760 mm の高さまで下がって止まり、上に、真空ができました。"],[28,"容器の水銀面を、大気が押す力と、管の中の水銀柱の重さが、つり合っているからです。"],[38,"このときの大気圧を、1 気圧、1 atm と表します。1 atm = 760 mmHg = 1.013 × 10⁵ Pa です。"],[48,"たとえば、380 mmHg は、380 を 760 で割って、0.50 atm です。"]],
 svg:function(){var o="",i,HG="url(#hgG)",ys=276,PX=70,PY=300,L=250,LIM=ys-190;
  /* a 秒から b 秒のあいだだけ見える */
  function WIN(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(3)+'s linear;animation-delay:calc('+a.toFixed(3)+'s - var(--t,0s))">'+inner+'</g>';}
  o+='<style>@keyframes trwin{from{opacity:1}to{opacity:1}}</style><defs><linearGradient id="hgG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8B949E"/><stop offset=".35" stop-color="#E4E8EC"/><stop offset=".6" stop-color="#B7BEC6"/><stop offset="1" stop-color="#7C8590"/></linearGradient>'+
   '<linearGradient id="hgV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6EAEE"/><stop offset="1" stop-color="#8A939D"/></linearGradient><linearGradient id="airG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FA8DC" stop-opacity=".05"/><stop offset="1" stop-color="#6FA8DC" stop-opacity=".22"/></linearGradient></defs>';
  /* 空気(大気)の層 */
  o+=G(.3,'<rect x="24" y="34" width="372" height="232" rx="10" fill="url(#airG)"/>');
  var dots=[[60,60],[120,90],[190,58],[260,84],[330,62],[96,140],[168,124],[236,150],[310,128],[370,100],[140,200],[210,190],[290,210],[360,176],[80,224]];
  o+=G(1,dots.map(function(d){return '<circle cx="'+d[0]+'" cy="'+d[1]+'" r="3.2" fill="#9CC8F0" fill-opacity=".8"/>';}).join(""))+G(1.4,tc12(380,50,"空気",1.4,13,BL13,"end"));
  /* 容器と水銀(管が見えるよう、少し透かす) */
  var dish='<path d="M26 258 V306 Q26 324 44 324 H376 Q394 324 394 306 V258" fill="none" stroke="#C9D2DC" stroke-width="3"/>';
  /* 管: 回転を 30 コマで表す。水銀は 760 mm の高さ(LIM)より上には上がらない */
  var N=100,t0=14,t1=24;
  for(i=0;i<=N;i++){var u=i/N,e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,ph=(3+87*e)*Math.PI/180,sn=Math.sin(ph),sm=Math.min(L,(PY-LIM)/sn),g='';
   g+='<g transform="translate('+PX+' '+PY+') rotate('+(-ph*180/Math.PI).toFixed(2)+')">';
   g+='<rect x="0" y="-8" width="'+sm.toFixed(1)+'" height="16" fill="'+HG+'"/>';
   if(sm<L)g+='<rect x="'+sm.toFixed(1)+'" y="-8" width="'+(L-sm).toFixed(1)+'" height="16" fill="#fff" fill-opacity=".06"/>';
   g+='<path d="M0 -10 H'+(L-10)+' A10 10 0 0 1 '+(L-10)+' 10 H0" fill="none" stroke="#EEF3F8" stroke-width="2.2"/></g>';
   var a=i===0?0:t0+(t1-t0)*(i-.5)/N,b=i===N?999:t0+(t1-t0)*(i+.5)/N;o+=WIN(a,b,g);}
  o+=G(.6,'<path d="M28 '+ys+' H392 V306 Q392 322 376 322 H44 Q28 322 28 306 Z" fill="url(#hgV)" fill-opacity=".62"/><line x1="28" y1="'+ys+'" x2="392" y2="'+ys+'" stroke="#F4F7FA" stroke-width="2"/>'+dish)+tc12(330,316,"水銀",.8,13,"#1F2937");
  /* 大気が水銀面を押す */
  /* 管を立てているあいだは、矢印をいったん消す(管と重ならないように) */
  var arr=function(d){var q='';[180,260,340].forEach(function(x){q+='<line x1="'+x+'" y1="214" x2="'+x+'" y2="'+(ys-14)+'" stroke="'+BL13+'" stroke-width="3"/><path d="M'+(x-7)+' '+(ys-15)+' L'+x+' '+(ys-3)+' L'+(x+7)+' '+(ys-15)+' Z" fill="'+BL13+'"/>';});return q+'<text x="260" y="206" text-anchor="middle" font-size="15" font-weight="700" fill="'+BL13+'">大気圧</text>';};
  o+=WIN(3,13.6,arr())+G(24.6,arr());
  /* 760 mm と真空 */
  o+=G(25,'<path d="M112 '+LIM+' V'+ys+' M106 '+LIM+' H118 M106 '+ys+' H118" fill="none" stroke="'+OR13+'" stroke-width="2"/><line x1="80" y1="'+LIM+'" x2="106" y2="'+LIM+'" stroke="'+OR13+'" stroke-dasharray="3 3"/>')+G(25.3,tc12(122,234,"760",25.3,17,OR13,"start")+tc12(122,254,"mm",25.4,14,OR13,"start"));
  o+=G(24.5,tc12(88,66,"真空",24.5,13,"var(--muted)","start"));
  /* つり合い: 水銀柱の重さ ↓ と 大気圧 ↑(同じ高さ = 水銀面) */
  o+=G(28,'<line x1="40" y1="'+ys+'" x2="390" y2="'+ys+'" stroke="#FFD166" stroke-width="1.6" stroke-dasharray="6 4"/>')+a10(PX,LIM+14,PX,ys-6,28.3,OR13,3.4)+a10(PX,PY+18,PX,ys+5,28.8,BL13,3.4);
  o+=G(29.2,'<rect x="150" y="44" width="236" height="148" rx="12" style="fill:var(--bg,#0f1a2e);fill-opacity:.88;stroke:#FFD166;stroke-width:1.6"/>');
  o+=G(29.4,'<path d="M268 76 V148 M226 148 H310" stroke="var(--ink)" stroke-width="3" fill="none"/><path d="M268 70 l-7 10 h14 z" fill="var(--ink)"/><line x1="192" y1="96" x2="344" y2="96" stroke="var(--ink)" stroke-width="3"/>'+
   '<path d="M192 96 L176 122 H208 Z M344 96 L328 122 H360 Z" fill="none" stroke="var(--ink)" stroke-width="1.6"/>');
  o+=G(29.8,tc12(192,142,"大気圧",29.8,14,BL13)+tc12(192,160,"(空気の重さ)",30,11,BL13))+G(30.4,tc12(344,142,"水銀柱",30.4,14,OR13)+tc12(344,160,"760 mm の重さ",30.6,11,OR13))+G(31,tc12(268,72,"",31,10,INK13));
  o+=G(31.2,tc12(268,182,"つり合っている",31.2,15,"#FFD166"));
  /* 右: 1 atm と換算 */
  o+=G(38,'<rect x="412" y="56" width="370" height="130" rx="12" class="card"/>')+tc12(597,86,"1 atm =",38.2,18,INK13)+tc12(597,118,"760 mmHg",39,22,OR13)+tc12(597,150,"= 1.013 × 10⁵ Pa",40,22,OR13)+tc12(597,176,"≒ 1.0 × 10⁵ Pa",41,15,"var(--muted)");
  o+=G(48,'<rect x="412" y="204" width="370" height="102" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+G(48.4,fe12(426,252,"380 mmHg =","380","760",48.4,20,"var(--ink)"))+tt(592,258,"atm = 0.50 atm",50,19,"hv","start");
  return o;}},
/* 2-1 例題: 圧力の単位の換算 */
EXR(46,[[0,"では、問題の中で、どう使うのかを見てみましょう。例題です。380 mmHg は、何 Pa でしょうか。"],[8,"760 mmHg が、1.013 × 10⁵ Pa に当たります。380 mmHg は、その 760 分の 380 倍です。"],[17,"1.013 × 10⁵ に、760 分の 380 をかけて、5.07 × 10⁴ Pa です。"],[25,"逆に、2.0 × 10⁵ Pa を mmHg に直すときは、760 に、1.013 × 10⁵ 分の 2.0 × 10⁵ をかけます。答えは、約 1.5 × 10³ mmHg です。"],[38,"単位の換算は、760 mmHg = 1.013 × 10⁵ Pa の、比で考えます。"]],
 "圧力の単位を換算する",["(1) 380 mmHg は何 Pa か。","(2) 2.0 × 10⁵ Pa は何 mmHg か。"],
 [[8,{f:["(1) 1.013 × 10⁵ ×","380","760","= 5.07 × 10⁴ Pa"]}],[25,{f:["(2) 760 ×","2.0 × 10⁵","1.013 × 10⁵","≒ 1.5 × 10³ mmHg"]}]],
 [20,"(1) 5.07 × 10⁴ Pa"],[38,"760 mmHg = 1.013 × 10⁵ Pa の比で換算"]),
/* 2-2 例題: U字管(水銀柱の高さの差から気体の圧力) */
EXR(52,[[0,"入試では、水銀の入った U字管で、気体の圧力を測る問題が、よく出ます。"],[8,"容器の気体の側の水銀面が、大気側より 100 mm 低くなっています。気体のほうが、大気より強く押しているからです。"],[20,"同じ高さの、水銀の中の 2点では、圧力が等しくなります。気体の側の水銀面の高さで比べると、気体の圧力 = 大気圧 + 水銀柱 100 mm 分 です。"],[34,"760 + 100 = 860 mmHg。atm に直すと、860 ÷ 760 で、約 1.13 atm です。"],[44,"高さの差の分だけ、圧力が違う、と考えましょう。"]],
 "U字管で気体の圧力を求める",["大気圧 760 mmHg のもとで、右の装置の","気体の圧力は何 mmHg か。"],
 [[20,"気体の圧力 = 大気圧 + 水銀柱 100 mm"],[34,"= 760 + 100 = 860 mmHg"],[38,{f:["=","860","760","atm ≒ 1.13 atm"]}]],
 [34,"860 mmHg"],[44,"高い側 + 高さの差 = 低い側の圧力"],
 function(){var o="",X=500,L=X+88,R=X+182,yl=196,yr=116,top=82,bot=244,gas="rgba(120,190,255,.30)";
  var C='M'+(X+52)+' 130 H'+(L-14)+' Q'+L+' 130 '+L+' 144 V'+(bot-30)+' Q'+L+' '+bot+' '+(L+30)+' '+bot+' H'+(R-30)+' Q'+R+' '+bot+' '+R+' '+(bot-30)+' V'+top;
  var Hg='M'+L+' '+yl+' V'+(bot-30)+' Q'+L+' '+bot+' '+(L+30)+' '+bot+' H'+(R-30)+' Q'+R+' '+bot+' '+R+' '+(bot-30)+' V'+yr;
  var Gs='M'+(X+52)+' 130 H'+(L-14)+' Q'+L+' 130 '+L+' 144 V'+yl;
  /* 容器(丸底フラスコ)と管: ガラスの肉厚を外線と内側で表す */
  o+=G(1,'<circle cx="'+(X+14)+'" cy="130" r="42" style="fill:'+gas+';stroke:var(--ink);stroke-width:3"/>'+
   '<path d="'+C+'" style="fill:none;stroke:var(--ink);stroke-width:24;stroke-linejoin:round"/><path d="'+C+'" style="fill:none;stroke:rgb(16,28,52);stroke-width:18;stroke-linejoin:round"/>'+
   '<path d="'+Gs+'" style="fill:none;stroke:'+gas+';stroke-width:18"/><rect x="'+(X+44)+'" y="118" width="14" height="24" style="fill:'+gas+'"/>'+
   '<path d="M'+(X-14)+' 112 a32 32 0 0 1 22 -18" style="fill:none;stroke:rgba(255,255,255,.55);stroke-width:3;stroke-linecap:round"/>')+tc12(X+14,136,"気体",1.2,16,INK13);
  /* 水銀(表面はわずかに盛り上がる) */
  o+=G(2,'<path d="'+Hg+'" style="fill:none;stroke:rgb(196,204,214);stroke-width:18"/><path d="'+Hg+'" style="fill:none;stroke:rgba(255,255,255,.55);stroke-width:3;transform:translate(-4px,0)"/>'+
   '<path d="M'+(L-9)+' '+(yl+2)+' Q'+L+' '+(yl-5)+' '+(L+9)+' '+(yl+2)+' Z M'+(R-9)+' '+(yr+2)+' Q'+R+' '+(yr-5)+' '+(R+9)+' '+(yr+2)+' Z" style="fill:rgb(196,204,214)"/>')+tc12((L+R)/2,bot+26,"水銀",2.2,14,INK13);
  /* 大気が右の水銀面を押す・気体が左の水銀面を押す */
  o+=G(3,tc12(R,62,"大気",3,14,BL13)+a10(R,68,R,yr-8,3,BL13,2.6));
  o+=G(4,a10(L,156,L,yl-8,4,RD13,2.6)+tc12(L-20,176,"気体",4,12,RD13,"end"));
  o+=G(8,'<path d="M'+(L-16)+' '+yl+' H'+(X+226)+' M'+(R-12)+' '+yr+' H'+(X+226)+'" style="stroke:'+OR13+';stroke-width:1.6;stroke-dasharray:4 3"/><path d="M'+(X+218)+' '+yr+' V'+yl+' M'+(X+211)+' '+yr+' H'+(X+225)+' M'+(X+211)+' '+yl+' H'+(X+225)+'" style="stroke:'+OR13+';stroke-width:2.2;fill:none"/>')+tc12(X+230,152,"100",8.2,17,OR13,"start")+tc12(X+230,172,"mm",8.3,13,OR13,"start");
  o+=G(20,'<circle cx="'+L+'" cy="'+yl+'" r="5.5" style="fill:#FFD166;stroke:rgb(16,28,52);stroke-width:1.5"/><circle cx="'+R+'" cy="'+yl+'" r="5.5" style="fill:#FFD166;stroke:rgb(16,28,52);stroke-width:1.5"/><line x1="'+L+'" y1="'+yl+'" x2="'+R+'" y2="'+yl+'" style="stroke:#FFD166;stroke-width:1.6;stroke-dasharray:3 3"/>')+tc12((L+R)/2,yl-10,"同じ高さ",20.2,12,"#FFD166");
  return o;}),
/* 3 ボイルの法則 */
{d:72,caps:[[0,"温度が一定のとき、気体の体積と圧力の関係を、見てみましょう。右のグラフの縦軸は、壁に当たる分子の、衝突の回数です。"],[8,"ピストンを押して、体積を、半分にします。同じ数の分子が、半分の空間に、集まるので、壁への衝突が増えて、圧力は、2倍になります。"],[26,"さらに、体積を、4分の1にすると、圧力は、4倍です。"],[38,"壁への衝突の回数が、圧力の大きさです。そこで、縦軸を、圧力 P に、書き換えます。このように、一定量の気体では、温度が一定のとき、圧力 P は、体積 V に、反比例します。これを、ボイルの法則といいます。"],[54,"式で書くと、P × V = 一定。変化の前後では、P₁ × V₁ = P₂ × V₂ です。"],[64,"グラフは、反比例の曲線になります。"]],
 svg:function(){var o="",i,pts="",gx=function(V){return 500+V*62;},gy=function(P){return 284-P*46;};
  o+=cyl1(30,110,296,160,.6,6,60,0,0,1)+tc12(85,322,"体積 V",.8,15,INK13)+G(2,tc12(85,54,"圧力 P",2,16,INK13));
  o+=G(8,cyl1(170,110,296,80,8,6,60,0,0,2))+G(8.4,tc12(225,322,"体積 V/2",8.4,15,INK13)+tc12(225,54,"圧力 2P",9,16,RD13));
  o+=G(26,cyl1(310,110,296,40,26,6,60,0,0,4))+G(26.4,tc12(365,322,"体積 V/4",26.4,15,INK13)+tc12(365,54,"圧力 4P",27,16,RD13));
  o+=G(.6,'<rect x="452" y="44" width="330" height="276" rx="12" class="card"/>')+a10(500,284,770,284,.8,INK13,2)+a10(500,284,500,70,.8,INK13,2);
  [[1,"V/4"],[2,"V/2"],[4,"V"]].forEach(function(v){o+=G(1,'<line x1="'+gx(v[0])+'" y1="284" x2="'+gx(v[0])+'" y2="290" style="stroke:var(--ink);stroke-width:1.6"/>')+tc12(gx(v[0]),304,v[1],1,12,"var(--muted)");});
  o+=ko(38,tc12(640,64,"衝突回数 と V の関係",1,14,INK13)+tc12(474,170,"衝突",1.2,12,"var(--muted)")+tc12(474,186,"回数",1.2,12,"var(--muted)"));
  o+=G(38,tc12(640,64,"P と V の関係",38.2,14,INK13)+tc12(476,176,"P",38.6,14,INK13));
  [[1,"P"],[2,"2P"],[4,"4P"]].forEach(function(p){o+=G(38.6,'<line x1="494" y1="'+gy(p[0])+'" x2="500" y2="'+gy(p[0])+'" style="stroke:var(--ink);stroke-width:1.6"/>')+tc12(490,gy(p[0])+4,p[1],38.6,11,"var(--muted)","end");});
  for(i=0;i<=40;i++){var V=1+i*.08,x=gx(V),y=gy(4/V);pts+=(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)+" ";}
  o+=G(42,'<path d="'+pts+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4"/>');
  [[4,1,1.4],[2,2,9],[1,4,27]].forEach(function(p){o+=G(p[2],'<path d="M500 '+gy(p[1])+' H'+gx(p[0])+' V284" style="fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3"/><circle cx="'+gx(p[0])+'" cy="'+gy(p[1])+'" r="6" style="fill:'+RD13+';stroke:var(--ink);stroke-width:1.4"/>');});
  o+=G(56,pill13(626,92,150,"P × V = 一定",56,15,OR13))+G(58,tc12(701,146,"P₁V₁ = P₂V₂",58,16,INK13));
  return o;}},
/* 3-1 例題: ボイルの法則 */
EXR(40,[[0,"ボイルの法則を、使ってみましょう。1.0 × 10⁵ Pa で 6.0 L の気体を、温度を変えずに、3.0 × 10⁵ Pa にすると、体積は、何 L になるでしょうか。"],[12,"温度一定なので、P₁V₁ = P₂V₂ を使います。はじめの値と、あとの値を、それぞれ代入します。"],[22,"1.0 × 10⁵ × 6.0 = 3.0 × 10⁵ × V₂。V₂ について解くと、2.0 L です。"],[32,"圧力が 3倍になったので、体積は 3分の 1。答えの見当も、つけておきましょう。"]],
 "ボイルの法則",["1.0 × 10⁵ Pa で 6.0 L の気体を、温度一定のまま","3.0 × 10⁵ Pa にすると、体積は何 L になるか。"],
 [[12,"P₁V₁ = P₂V₂ より"],[18,"1.0 × 10⁵ × 6.0 = 3.0 × 10⁵ × V₂"],[24,{f:["V₂ =","1.0 × 10⁵ × 6.0","3.0 × 10⁵","= 2.0 L"]}]],
 [26,"V₂ = 2.0 L"],[32,"圧力 3倍 → 体積 1/3 で見当をつける"]),
/* 4 思考問題(askAdd で index 4) */
/* 4(→5) シャルルの法則 */
{d:68,caps:[[0,"次は、圧力が一定のとき、体積と温度の関係です。"],[8,"気体を、温めると、分子の熱運動が、激しくなります。分子が、壁を強く押すので、ピストンが、持ち上がり、体積が、増えます。"],[24,"0 ℃ の気体は、温度が 1 ℃ 上がるごとに、0 ℃ のときの体積の、273 分の 1 ずつ、増えます。"],[38,"グラフにすると、直線です。この直線を、左へ延ばすと、−273 ℃ で、体積が 0 になります。"],[52,"このように、圧力一定のとき、一定量の気体の体積は、温度が 1 ℃ 上がるごとに、一定の割合で、増えます。これを、シャルルの法則といいます。"]],
 svg:function(){var o="";
  o+=cyl1(30,120,296,80,.6,6,50,GB1)+tc12(90,318,"0 ℃",.8,15,BL13)+tc12(90,146,"体積 V₀",.8,14,INK13);
  /* 右: 0 ℃ から 273 ℃ まで、ゆっくり温めるとピストンが少しずつ上がる(24 コマ) */
  /* 右: 0 ℃ から 273 ℃ まで、ゆっくり温めるとピストンがなめらかに上がる(CSS で連続的に動かす) */
  (function(){var x=190,w=120,yb=296,a0=10,dur=14,i,u;
   o+='<style>@keyframes trwin{from{opacity:1}to{opacity:1}}@keyframes up1{from{transform:translateY(0)}to{transform:translateY(-80px)}}@keyframes sy1{from{transform:scaleY(1)}to{transform:scaleY(2)}}</style>';
   var an=function(k){return 'animation:'+k+' '+dur+'s linear both;animation-delay:calc('+a0+'s - var(--t,0s))';};
   var g='<path d="M'+x+' '+(yb-190)+' V'+yb+' H'+(x+w)+' V'+(yb-190)+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>';
   g+='<rect x="'+(x+3)+'" y="'+(yb-80)+'" width="'+(w-6)+'" height="80" style="fill:#EAF3FA;fill-opacity:.55;transform-box:fill-box;transform-origin:50% 100%;'+an("sy1")+'"/>';
   g+='<clipPath id="cl1gas"><rect x="'+(x+3)+'" y="'+(yb-80)+'" width="'+(w-6)+'" height="80" style="transform-box:fill-box;transform-origin:50% 100%;'+an("sy1")+'"/></clipPath>';
   var pa='';for(i=0;i<6;i++)pa+=bnc(x+5,yb-158,x+w-5,yb-2,6,i<3?GB1:GC1,0,70*(1+(i%3)*.35),70*(.8+(i%2)*.5),x+12+(i*17)%(w-24),yb-70+(i*23)%60);
   g+='<g clip-path="url(#cl1gas)">'+pa+'</g>';
   g+='<g style="'+an("up1")+'"><rect x="'+(x+2)+'" y="'+(yb-94)+'" width="'+(w-4)+'" height="14" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.8"/><path d="M'+(x+w/2)+' '+(yb-94)+' V'+(yb-116)+'" style="stroke:var(--ink);stroke-width:4"/></g>';
   o+=G(10,g);
   /* 温度と体積の数字(数字だけ切りかえる) */
   function WIN(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(3)+'s linear;animation-delay:calc('+a.toFixed(3)+'s - var(--t,0s))">'+inner+'</g>';}
   var N=56;for(i=0;i<=N;i++){u=i/N;var tc=Math.round(273*u),A=a0+dur*(i-.5)/N,B=i===N?999:a0+dur*(i+.5)/N;if(i===0)A=a0;
    o+=WIN(A,B,tc12(250,318,tc+" ℃",0,15,u<.5?BL13:RD13)+tc12(250,96,"体積 "+(1+tc/273).toFixed(2)+" 倍",0,14,u<.5?INK13:RD13));}
   o+=G(10,'<path d="M330 300 q-8 -12 0 -24 q8 12 0 24 z M342 300 q-6 -9 0 -18 q6 9 0 18 z" style="fill:'+OR13+'"/>')+G(10.2,tc12(338,322,"加熱",10.2,12,OR13));})();
  o+=G(24,a10(160,200,186,200,24,OR13,3));
  o+=G(30,'<rect x="350" y="46" width="430" height="270" rx="12" class="card"/><path d="M370 276 H760 M574 276 V70" style="stroke:var(--ink);stroke-width:2;fill:none"/>')+tc12(565,64,"体積 V と温度 t",30.2,14,INK13)+tc12(748,296,"t [℃]",30.4,12,"var(--muted)")+tc12(592,80,"V",30.6,13,"var(--muted)");
  o+=G(38,'<path d="M404 276 L744 118" style="stroke:'+OR13+';stroke-width:3.4;fill:none"/>');
  o+=G(40,'<path d="M404 276 L388 283.4" style="stroke:'+OR13+';stroke-width:2;stroke-dasharray:3 3"/>');
  o+=G(42,'<circle cx="404" cy="276" r="5.5" style="fill:'+RD13+';stroke:var(--ink);stroke-width:1.2"/>')+tc12(404,296,"−273",42,12,RD13)+tc12(404,262,"V = 0",42.4,13,RD13);
  o+=G(44,'<circle cx="574" cy="197" r="5" style="fill:'+BL13+';stroke:var(--ink);stroke-width:1.2"/><circle cx="744" cy="118" r="5" style="fill:'+RD13+';stroke:var(--ink);stroke-width:1.2"/>')+tc12(590,216,"V₀(0 ℃)",44,12,BL13,"start")+tc12(740,104,"2V₀(273 ℃)",44.4,12,RD13,"end");
  o+=G(54,pill13(380,104,186,"V = V₀ × (1 + t/273)",54,13.5,OR13));
  return o;}},
/* 5(→6) 絶対温度 */
{d:52,caps:[[0,"−273 ℃ を、0 とした温度を、絶対温度といいます。単位は、ケルビン、記号 K です。"],[10,"目盛りの間隔は、セルシウス温度と同じです。そこで、T = t + 273 で、換算します。0 ℃ は 273 K、27 ℃ は 300 K、100 ℃ は 373 K です。"],[28,"0 K は、分子の熱運動が、最も小さくなる、理論上の、下限の温度です。"],[38,"絶対温度を使うと、体積は、絶対温度に比例すると、書けます。V ÷ T = 一定。変化の前後では、V₁ ÷ T₁ = V₂ ÷ T₂ です。"]],
 svg:function(){var o="",T=[[-273,"絶対零度",0],[0,"氷がとける",273],[27,"室温",300],[100,"水が沸騰",373]];
  o+=G(.6,'<path d="M250 56 V300" style="stroke:var(--ink);stroke-width:3"/>')+tc12(190,50,"t [℃]",.8,14,BL13)+tc12(310,50,"T [K]",.8,14,RD13);
  T.forEach(function(r,i){var y=r[0]==-273?290:r[0]==0?220:r[0]==27?200:120,t=2+i*1.6;o+=G(t,'<path d="M240 '+y+' H260" style="stroke:var(--ink);stroke-width:2.4"/>')+tc12(228,y+5,String(r[0]),t,15,BL13,"end")+tc12(272,y+5,String(r[2]),t,15,RD13,"start")+tc12(400,y+5,r[1],t,13,"var(--muted)","start");});
  o+=G(26,pill13(470,70,300,"T = t + 273",26,18,OR13))+G(28,tc12(620,128,"0 K = −273 ℃",28,16,INK13))+G(30,tc12(620,152,"熱運動が最小の温度",30,13,"var(--muted)"));
  o+=G(38,'<rect x="470" y="180" width="300" height="120" rx="12" class="card"/>');
  o+=G(40,fe12(512,224,"","V₁","T₁",40,22,"var(--ink)"))+tt(570,232,"=",40.2,22,"hv")+G(40.4,fe12(590,224,"","V₂","T₂",40.4,22,"var(--ink)"))+tc12(620,282,"V ∝ T(比例)",42,14,OR13);
  return o;}},
/* 5-1 例題: シャルルの法則(温度は K に直す) */
EXR(40,[[0,"シャルルの法則の例題です。27 ℃ で 3.0 L の気体を、圧力一定のまま、127 ℃ にすると、体積は、何 L になるでしょうか。"],[10,"まず、温度を、絶対温度に直します。27 ℃ は 300 K、127 ℃ は 400 K です。"],[18,"V₁ / T₁ = V₂ / T₂ に代入すると、3.0 / 300 = V₂ / 400。V₂ は、3.0 × 300 分の 400 で、4.0 L です。"],[32,"℃ のまま、27 と 127 で計算すると、まちがいになります。"]],
 "シャルルの法則",["27 ℃ で 3.0 L の気体を、圧力一定のまま","127 ℃ にすると、体積は何 L になるか。"],
 [[10,"T₁ = 27 + 273 = 300 K、T₂ = 127 + 273 = 400 K"],[18,{f:["V₂ = 3.0 ×","400","300","= 4.0 L"]}]],
 [24,"V₂ = 4.0 L"],[32,"✕ 3.0 × 127/27 としない(必ず K)"]),
/* 6 ボイル・シャルルの法則 */
{d:72,caps:[[0,"ボイルの法則と、シャルルの法則を、合わせてみましょう。圧力も、温度も、変化する場合です。"],[8,"状態 P₁、V₁、T₁ から、状態 P₂、V₂、T₂ へ、2段階で、変化させて考えます。"],[18,"まず、温度 T₁ を一定にして、圧力を P₂ にします。ボイルの法則から、体積は、V′ になります。P₁ × V₁ = P₂ × V′。"],[34,"次に、圧力 P₂ を一定にして、温度を T₂ にします。シャルルの法則から、V′ ÷ T₁ = V₂ ÷ T₂ です。"],[48,"この2式から V′ を消すと、P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂ となります。これを、ボイル・シャルルの法則といいます。"],[62,"一定量の気体では、P × V ÷ T は、つねに、一定です。"]],
 svg:function(){var o="";
  o+=chip17(30,60,200,60,"P₁  V₁  T₁",.8,CC17,19)+a10(236,90,330,90,12,OR13,3)+G(12,tc12(283,76,"① ボイル",12,13,OR13))+G(12.4,tc12(283,112,"T₁ 一定",12.4,12,"var(--muted)"))+chip17(336,60,200,60,"P₂  V′  T₁",14,CB17,19)+a10(542,90,636,90,34,OR13,3)+G(34,tc12(589,76,"② シャルル",34,13,OR13))+G(34.4,tc12(589,112,"P₂ 一定",34.4,12,"var(--muted)"))+chip17(640,60,140,60,"P₂ V₂ T₂",36,CA17,19);
  o+=G(18,'<rect x="30" y="148" width="360" height="52" rx="10" class="card"/>')+tc12(210,182,"P₁V₁ = P₂V′",18.2,22,INK13);
  o+=G(34,'<rect x="410" y="148" width="360" height="52" rx="10" class="card"/>')+fr12(550,172,"V′","T₁",34.2,20,"var(--ink)")+tt(590,180,"=",34.4,20,"hv")+fr12(630,172,"V₂","T₂",34.6,20,"var(--ink)");
  o+=G(48,'<rect x="150" y="226" width="500" height="80" rx="14" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:2"/>')+fr12(310,264,"P₁V₁","T₁",48.2,26,"var(--ink)")+tt(372,273,"=",48.4,26,"hv")+fr12(434,264,"P₂V₂","T₂",48.6,26,"var(--ink)")+tt(492,273,"= 一定",50,22,"hv","start");
  return o;}},
/* 7 計算(ボイル・シャルルの式に代入して組み立てる) */
{d:72,caps:[[0,"計算してみましょう。27 ℃、1.0 × 10⁵ Pa で、6.0 L の気体を、127 ℃、2.0 × 10⁵ Pa にすると、体積は、何 L になるでしょうか。"],[12,"最初に、温度を、絶対温度に直します。27 ℃ は 300 K、127 ℃ は 400 K です。"],[22,"まず、ボイル・シャルルの法則の式、T₁ 分の P₁V₁ = T₂ 分の P₂V₂ を書きます。"],[30,"はじめの値を左に、あとの値を右に、代入します。"],[42,"両辺に 400 をかけて、2.0 × 10⁵ で割り、V₂ について解きます。"],[52,"計算すると、V₂ = 4.0 L です。"],[60,"温度を、℃のまま、代入しないように、注意しましょう。"]],
 svg:function(){var o="",I="var(--ink)";
  o+=chip17(30,48,330,40,"はじめ  1.0×10⁵ Pa ・ 6.0 L ・ 27 ℃",.8,CC17,15)+chip17(440,48,330,40,"あと  2.0×10⁵ Pa ・ V₂ ・ 127 ℃",1.2,CA17,15);
  o+=G(12,tc12(195,116,"T₁ = 27 + 273 = 300 K",12,16,BL13)+tc12(605,116,"T₂ = 127 + 273 = 400 K",14,16,RD13));
  /* ① 式を書く */
  o+=G(22,tc12(30,164,"①",22,15,OR13,"start"))+fr12(100,158,"P₁V₁","T₁",22.2,20,I)+tt(150,166,"=",22.4,20,"hv")+fr12(200,158,"P₂V₂","T₂",22.6,20,I);
  /* ② 代入する */
  o+=G(30,tc12(30,222,"②",30,15,OR13,"start"))+fr12(140,216,"1.0×10⁵ × 6.0","300",30.2,19,I)+tt(238,224,"=",31,20,"hv")+fr12(336,216,"2.0×10⁵ × V₂","400",31.4,19,I);
  /* ③ V₂ について解く */
  o+=G(42,tc12(30,282,"③",42,15,OR13,"start")+tc12(56,284,"V₂ =",42,20,INK13,"start"))+fr12(220,276,"1.0×10⁵ × 6.0 × 400","300 × 2.0×10⁵",42.4,18,I)+G(52,tc12(338,284,"= 4.0 L",52,20,INK13,"start"));
  o+=G(52,'<rect x="490" y="264" width="280" height="42" rx="21" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(630,293,"V₂ = 4.0 L",52.2,22,OR13);
  o+=G(60,'<rect x="490" y="160" width="280" height="64" rx="10" style="fill:'+RD13+';fill-opacity:.1;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(630,186,"✕ 27 や 127 のまま代入しない",60.2,15,RD13)+tc12(630,210,"必ず K(絶対温度)で",60.4,14,RD13);
  return o;}}
];
addHd2(R1,1,[[0,62,"気体の圧力"]]);addHd2(R1,2,[[0,56,"大気圧と圧力の単位"]]);addHd2(R1,3,[[0,46,"例題 単位の換算"]]);addHd2(R1,4,[[0,52,"例題 U字管"]]);addHd2(R1,5,[[0,72,"ボイルの法則"]]);addHd2(R1,6,[[0,40,"例題 ボイル"]]);addHd2(R1,7,[[0,68,"シャルルの法則"]]);addHd2(R1,8,[[0,52,"絶対温度"]]);addHd2(R1,9,[[0,40,"例題 シャルル"]]);addHd2(R1,10,[[0,72,"ボイル・シャルルの法則"]]);addHd2(R1,11,[[0,70,"計算の練習"]]);
askAdd(R1,askT({"q": "27 ℃、1.0×10⁵ Pa で 6.0 L の気体を、127 ℃ にして体積を 4.0 L にした。|圧力は何 Pa か。", "ans": "2.0×10⁵ Pa", "ac": "答えは、2.0×10⁵ Pa です。ボイル・シャルルの法則で、P₂ は、1.0×10⁵ かける 6.0 割る 4.0、かける 400 割る 300 で、2.0×10⁵ Pa です。", "g": ["27 ℃ = 300 K → 127 ℃ = 400 K", "6.0 L → 4.0 L"], "s": ["P₁V₁ / T₁ = P₂V₂ / T₂", "P₂ = 1.0×10⁵ × (6.0/4.0) × (400/300)", "= 1.0×10⁵ × 1.5 × 4/3", "→ 2.0×10⁵ Pa"], "think": 12}),7);
R1.push({d:50,caps:[[0,"第1回のまとめです。"],[4,"圧力の単位は、1 atm = 760 mmHg = 1.013 × 10⁵ Pa です。"],[16,"温度一定のとき、気体の体積は、圧力に反比例します。これが、ボイルの法則です。"],[28,"圧力一定のとき、気体の体積は、絶対温度に比例します。これが、シャルルの法則です。"],[40,"2つを合わせて、P × V ÷ T は、一定です。温度は、必ず絶対温度で、計算します。"]],
 svg:function(){var o="",I="var(--ink)",X=230,Y=[44,106,168,230];
  [["圧力",4],["ボイル",16],["シャルル",28],["ボイル・シャルル",40]].forEach(function(r,i){o+=cardR(24,Y[i],752,54,r[1])+tt(40,Y[i]+34,r[0],r[1]+.2,18,"nm","start");});
  o+=tc12(X,Y[0]+33,"1 atm = 760 mmHg = 1.013×10⁵ Pa",4.5,17,INK13,"start");
  o+=tc12(X,Y[1]+33,"T 一定 :  P₁V₁ = P₂V₂",16.5,17,INK13,"start")+tc12(X+300,Y[1]+33,"P と V は反比例",17,14,"var(--muted)","start");
  o+=tc12(X,Y[2]+33,"P 一定 :",28.5,17,INK13,"start")+fr12(X+104,Y[2]+24,"V₁","T₁",28.6,16,I)+tt(X+136,Y[2]+31,"=",28.7,17,"hv")+fr12(X+168,Y[2]+24,"V₂","T₂",28.8,16,I)+tc12(X+300,Y[2]+33,"V と T は比例",29,14,"var(--muted)","start");
  o+=fr12(X+26,Y[3]+24,"P₁V₁","T₁",40.5,16,I)+tt(X+70,Y[3]+31,"=",40.6,17,"hv")+fr12(X+114,Y[3]+24,"P₂V₂","T₂",40.7,16,I)+tc12(X+300,Y[3]+33,"T = t + 273 [K]",41,16,INK13,"start");
  o+=G(44,'<rect x="150" y="296" width="500" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.16;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,319,"温度は必ず絶対温度(K)で計算する",44.2,15,OR13);
  return o;}});
addHd2(R1,R1.length-1,[[0,50,"まとめ"]]);

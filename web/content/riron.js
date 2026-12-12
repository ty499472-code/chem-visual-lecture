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
askAdd(R10,askT({"q": "27 ℃ で、あるタンパク質 1.0 g を水に溶かして 100 mL にすると、|浸透圧は 4.15×10² Pa だった。分子量はいくらか。(R = 8.3×10³)", "ans": "6.0×10⁴", "ac": "答えは、6.0×10⁴ です。浸透圧の式、パイ V イコール n R T に、n は質量割る分子量を代入します。分子量は、1.0 かける 8.3×10³ かける 300 を、4.15×10² かける 0.100 で割って求めます。", "g": ["1.0 g ・ 0.100 L ・ 300 K", "Π = 4.15×10² Pa"], "s": ["ΠV = (w/M)RT → M = wRT/(ΠV)", "M = 1.0 × 8.3×10³ × 300 ÷ (4.15×10² × 0.100)", "= 2.49×10⁶ ÷ 41.5", "→ 6.0×10⁴"], "think": 12}),8);
/* ========== 理論化学 第11回 反応エンタルピー(ΔH で表す。新課程) ========== */
function ar11(x1,y1,x2,y2,col,t,w){var a=Math.atan2(y2-y1,x2-x1),h=11,p1=[x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45)],p2=[x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45)];return G(t,'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/><path d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' L'+x2+' '+y2+' L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'" style="fill:none;stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/>');}
function lv11(x1,x2,y,lab,t,col){return G(t,'<path d="M'+x1+' '+y+' H'+x2+'" style="stroke:'+(col||'var(--ink)')+';stroke-width:4;stroke-linecap:round"/>')+tt((x1+x2)/2,y-10,lab,t+.2,14,"nm");}
function hax11(x,y1,y2,t){return G(t,'<path d="M'+x+' '+y1+' V'+y2+'" style="stroke:var(--ink);stroke-width:2.2"/><path d="M'+(x-7)+' '+(y2+10)+' L'+x+' '+(y2-2)+' L'+(x+7)+' '+(y2+10)+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(x+12,y2+8,"H",t,16,"nm","start");}
function okc11(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" style="fill:rgb(232,121,59);fill-opacity:.13;stroke:rgb(232,121,59);stroke-opacity:.85;stroke-width:1.8"/>');}
var R11=[
{d:6,caps:[[0,"理論化学の第11回は、反応エンタルピーです。化学反応に伴う、熱の出入りを、エンタルピー変化 ΔH で表します。"]],svg:title1("熱の出入りとエンタルピー変化")},
/* 1 エンタルピーと発熱・吸熱 */
{d:56,caps:[[0,"物質がもっているエネルギーを、エンタルピーといい、記号 H で表します。反応の前後での、エンタルピーの変化量を、エンタルピー変化といい、ΔH で表します。"],[14,"熱を出す反応が、発熱反応です。生成物のエンタルピーが、反応物より小さくなり、その差が、熱として出ていきます。ΔH は、負になります。"],[30,"熱を吸収する反応が、吸熱反応です。生成物のエンタルピーが大きくなり、ΔH は、正になります。"],[44,"燃焼や中和は、発熱反応です。硝酸アンモニウムの溶解は、吸熱反応です。"]],
 svg:function(){var o="";
  o+=hax11(40,290,62,.5);
  o+=lv11(70,170,126,"反応物",14,BL13)+lv11(210,310,226,"生成物",14.4,BL13)+G(14.8,'<path d="M170 126 H190 V226 H210" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>')+ar11(190,132,190,220,RD13,15.4,3.4)+tt(176,170,"ΔH < 0",16,16,"hv","end")+tt(176,192,"熱を放出",16.4,12.5,"cl","end");
  o+=lv11(380,480,226,"反応物",30,BL13)+lv11(520,620,126,"生成物",30.4,BL13)+G(30.8,'<path d="M480 226 H500 V126 H520" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>')+ar11(500,220,500,132,BL13,31.4,3.4)+tt(514,170,"ΔH > 0",32,16,"hv","start")+tt(514,192,"熱を吸収",32.4,12.5,"cl","start");
  o+=G(4,'<rect x="80" y="34" width="560" height="44" rx="12" class="card"/>')+tt(360,62,"ΔH =(生成物の H)−(反応物の H)",4.2,14,"nm");
  o+=G(18,'<rect x="60" y="254" width="270" height="62" rx="12" class="card"/>')+tt(195,280,"発熱反応",18.2,16,"hv")+tt(195,303,"熱を放出 ・ 温度が上がる",18.4,13.5,"cl");
  o+=G(34,'<rect x="380" y="254" width="270" height="62" rx="12" class="card"/>')+tt(515,280,"吸熱反応",34.2,16,"hv")+tt(515,303,"熱を吸収 ・ 温度が下がる",34.4,13.5,"cl");
  o+=G(44,'<rect x="664" y="100" width="116" height="140" rx="12" class="card"/>')+tt(722,128,"発熱",44.2,14,"hv")+tt(722,150,"燃焼・中和",44.4,12.5,"nm")+tt(722,184,"吸熱",46,14,"hv")+tt(722,206,"NH₄NO₃ の",46.2,11,"nm")+tt(722,224,"溶解",46.2,11,"nm");
  return o;}},
/* 2 エンタルピー変化の表し方 */
{d:60,caps:[[0,"エンタルピー変化は、化学反応式に ΔH を書き添えて表します。"],[8,"たとえば、黒鉛の燃焼です。C 黒鉛 たす O₂ から、CO₂ ができ、ΔH は マイナス 394 キロジュールです。"],[18,"書き方には、3つの決まりがあります。1つ目は、物質の状態を書くこと。固体は固、液体は液、気体は気です。"],[30,"2つ目は、注目する物質の係数を、1 にすること。係数は物質量を表すので、ほかの物質は、分数になってもかまいません。"],[40,"3つ目は、発熱なら ΔH をマイナス、吸熱なら プラスにすること。出入りした熱量を Q とすると、ΔH は マイナス Q です。"],[52,"水の蒸発は吸熱で、ΔH は プラス 44 キロジュールです。"]],
 svg:function(){var o="";
  o+=G(8,'<rect x="60" y="54" width="680" height="64" rx="14" class="card"/>')+tt(400,96,"C(黒鉛) + O₂(気) → CO₂(気)　ΔH = −394 kJ",8.4,23,"nm");
  var C=[["① 状態を書く","固 ・ 液 ・ 気(水溶液は aq)",18],["② 注目する物質を 1 mol","係数は物質量(分数でもよい)",30],["③ 発熱は −、吸熱は +","ΔH = −Q(Q: 出た熱量)",40]];
  C.forEach(function(a,k){var x=24+k*254;o+=G(a[2],'<rect x="'+x+'" y="134" width="244" height="96" rx="12" class="card"/>')+tt(x+16,166,a[0],a[2]+.2,15.5,"nm","start")+tt(x+16,198,a[1],a[2]+.5,13,"cl","start");});
  o+=okc11(60,246,680,62,52)+tt(400,286,"H₂O(液) → H₂O(気)　ΔH = +44 kJ",52.2,21,"hv");
  return o;}},
/* 3 反応エンタルピーの種類 */
{d:62,caps:[[0,"化学反応に伴うエンタルピー変化を、反応エンタルピーといいます。反応の種類ごとに、名前があり、物質 1 mol あたりで表します。"],[10,"燃焼エンタルピーは、物質 1 mol が、完全燃焼するときのエンタルピー変化で、必ず負です。水素は、マイナス 286 キロジュール毎モルです。"],[20,"生成エンタルピーは、化合物 1 mol が、成分元素の単体から生成するときです。二酸化炭素は、マイナス 394 です。"],[30,"中和エンタルピーは、水 1 mol が生じるときで、マイナス 56 キロジュール毎モルです。"],[40,"溶解エンタルピーは、物質 1 mol が、多量の水に溶けるときです。水酸化ナトリウムは マイナス 44.5、硝酸アンモニウムは プラス 26 です。"],[52,"状態変化にもあります。氷の融解エンタルピーは プラス 6.0、水の蒸発エンタルピーは プラス 44 です。"]],
 svg:function(){var o="",T=[["燃焼エンタルピー","1 mol が完全燃焼(必ず負)","H₂ : −286 kJ/mol",10],["生成エンタルピー","化合物 1 mol を単体から","CO₂ : −394 kJ/mol",20],["中和エンタルピー","水 1 mol が生じるとき","−56 kJ/mol",30],["溶解エンタルピー","1 mol が多量の水に溶ける","NaOH −44.5 / NH₄NO₃ +26",40],["融解エンタルピー","固体 1 mol が融解","H₂O : +6.0 kJ/mol",52],["蒸発エンタルピー","液体 1 mol が蒸発","H₂O : +44 kJ/mol",56]];
  T.forEach(function(a,k){var x=24+(k%3)*254,y=50+Math.floor(k/3)*124;o+=G(a[3],'<rect x="'+x+'" y="'+y+'" width="244" height="112" rx="12" class="card"/>')+tt(x+16,y+30,a[0],a[3]+.2,16,"nm","start")+tt(x+16,y+58,a[1],a[3]+.5,12.5,"cl","start")+tt(x+16,y+90,a[2],a[3]+.8,k==3?12.5:15,"hv","start");});
  o+=pill13(150,302,500,"どれも 物質 1 mol あたり(中和は 水 1 mol)",58,14,OR13);
  return o;}},
/* 4 熱量の測定 */
{d:52,caps:[[0,"反応エンタルピーは、水溶液の温度変化から、求められます。1.0 mol 毎リットルの、塩酸 50 mL と、水酸化ナトリウム水溶液 50 mL を混ぜたら、温度が 6.7 K 上がりました。"],[14,"水溶液は 100 g、比熱は 4.18 J 毎 g 毎 K とします。熱量は、質量 かける 比熱 かける 温度変化です。"],[26,"100 かける 4.18 かける 6.7 で、およそ 2.8 キロジュールの熱が、出ました。"],[34,"生じた水は 0.050 mol です。水 1 mol あたりでは、2.8 割る 0.050 で、56 キロジュールの発熱です。"],[44,"発熱なので、中和エンタルピーは、マイナス 56 キロジュール毎モルです。"]],
 svg:function(){var o="";
  o+=bk8(60,110,130,150,.62,.6)+G(.8,'<rect x="150" y="84" width="10" height="130" rx="5" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><rect x="152.5" y="150" width="5" height="64" style="fill:'+RD13+'"/><circle cx="155" cy="218" r="8" style="fill:'+RD13+';stroke:var(--ink);stroke-width:1.5"/>')+tc12(125,286,"HCl 50 mL + NaOH 50 mL",.8,13,INK13)+tc12(125,306,"(溶液 100 g)",.9,13,INK13);
  o+=G(6,'<path d="M178 152 V108" style="stroke:'+RD13+';stroke-width:2.6"/><path d="M172 116 L178 106 L184 116" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tt(140,134,"+ 6.7 K",6.2,15,"hv","end");
  o+=cd10(250,50,526,64,14)+tt(266,78,"熱量 q = m × c × Δt",14.2,17,"nm","start")+tt(266,102,"質量 × 比熱 4.18 J/(g・K) × 温度変化",14.5,12.5,"cl","start");
  o+=cd10(250,122,526,50,26)+tt(266,154,"q = 100 × 4.18 × 6.7 ≒ 2.8×10³ J = 2.8 kJ(発熱)",26.2,15.5,"nm","start");
  o+=cd10(250,180,526,66,34)+tt(266,208,"生じる水: 1.0 × 0.050 = 0.050 mol",34.2,15,"nm","start")+G(34.6,fe12(266,234,"水 1 mol あたり","2.8 kJ","0.050 mol",34.6,13,"var(--ink)"))+tt(500,238,"= 56 kJ の発熱",36,14,"nm","start");
  o+=okc11(250,256,526,60,44)+tt(513,294,"中和エンタルピー ΔH = −56 kJ/mol",44.2,19,"hv");
  return o;}},
/* 5 熱量の比例計算 */
{d:46,caps:[[0,"出入りする熱量は、反応する物質の、物質量に比例します。水素 4.0 g が、燃焼するときに出る熱量を、求めましょう。"],[10,"水素の燃焼エンタルピーは、マイナス 286 キロジュール毎モルです。1 mol で 286 キロジュールの熱が出ます。4.0 g は、4.0 割る 2.0 で、2.0 mol です。"],[24,"2.0 mol なので、286 かける 2.0 で、572 キロジュールの熱が出ます。"],[36,"有効数字 2桁では、5.7×10 の 2乗 キロジュールです。ΔH で書くなら、マイナス 5.7×10 の 2乗 キロジュールです。"]],
 svg:function(){var o="";
  o+=tt(40,80,"H₂ 1 mol",.6,16,"nm","start")+G(1,'<rect x="150" y="56" width="110" height="36" rx="6" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tt(205,80,"286 kJ",1.2,15,"nm");
  o+=tt(40,160,"H₂ 2.0 mol",10,16,"nm","start")+G(14,'<rect x="150" y="136" width="110" height="36" rx="6" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/><rect x="264" y="136" width="110" height="36" rx="6" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tt(205,160,"286 kJ",14.2,15,"nm")+tt(319,160,"286 kJ",14.4,15,"nm");
  o+=G(26,'<path d="M150 188 H374" style="stroke:'+RD13+';stroke-width:2"/>')+tt(262,212,"= 572 kJ の発熱",26.2,18,"hv");
  o+=cd10(424,44,352,80,10)+tt(440,68,"H₂ の燃焼エンタルピー −286 kJ/mol",10.2,13.5,"nm","start")+tt(440,104,"4.0 g ÷ 2.0 g/mol = 2.0 mol",12,15,"nm","start");
  o+=cd10(424,134,352,52,24)+tt(440,168,"286 kJ/mol × 2.0 mol = 572 kJ",24.2,16,"nm","start");
  o+=okc11(424,198,352,80,36)+tt(440,230,"出る熱量 ≒ 5.7×10² kJ",36.2,17,"hv","start")+tt(440,262,"(ΔH = −5.7×10² kJ)",37,15,"nm","start");
  return o;}},
/* 6 化学変化と光 */
{d:44,caps:[[0,"化学変化では、熱だけでなく、光が出入りすることもあります。"],[6,"化学変化に伴って光が出る現象を、化学発光といいます。ルミノール反応や、ケミカルライトが例です。ホタルの発光のように、生物によるものは、生物発光といいます。"],[22,"反対に、光を吸収して起こる反応を、光化学反応といいます。光合成や、水素と塩素の反応、ハロゲン化銀の感光が例です。"],[34,"光合成は、二酸化炭素と水から、グルコースと酸素をつくる、吸熱反応で、ΔH は プラス 2803 キロジュールです。"]],
 svg:function(){var o="";
  o+=G(6,'<rect x="24" y="50" width="360" height="200" rx="14" class="card"/>')+tt(204,80,"化学発光(光を出す)",6.2,17,"nm");
  o+=G(8,'<rect x="150" y="104" width="34" height="110" rx="12" style="fill:rgb(120,235,140);fill-opacity:.55;stroke:var(--ink);stroke-width:2"/>');
  [[-40,-6],[-34,-30],[-22,-48],[40,-6],[34,-30],[22,-48]].forEach(function(r,k){o+=G(9+k*.15,'<path d="M'+(167+r[0]*.55)+' '+(160+r[1]*.55)+' L'+(167+r[0])+' '+(160+r[1])+'" style="stroke:rgb(150,240,160);stroke-width:2.6;stroke-linecap:round"/>');});
  o+=tt(290,140,"ルミノール反応",10,14,"nm")+tt(290,166,"ケミカルライト",11,14,"nm")+tt(290,192,"ホタル(生物発光)",14,14,"nm");
  o+=G(22,'<rect x="416" y="50" width="360" height="200" rx="14" class="card"/>')+tt(596,80,"光化学反応(光を吸収)",22.2,17,"nm");
  o+=G(23,'<circle cx="470" cy="130" r="20" style="fill:rgb(255,200,60);stroke:var(--ink);stroke-width:1.6"/>')+ar11(496,142,548,170,OR13,23.6,2.6);
  o+=G(24,'<path d="M560 196 Q600 128 660 150 Q630 210 560 196 Z" style="fill:rgb(90,180,90);stroke:var(--ink);stroke-width:1.8"/><path d="M566 192 L646 154" style="stroke:var(--ink);stroke-width:1.4"/>');
  o+=tt(596,232,"光合成 ・ H₂ と Cl₂ の反応 ・ 感光",25,13,"nm");
  o+=okc11(24,262,752,52,34)+tt(400,295,"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂　ΔH = +2803 kJ(光のエネルギーを吸収)",34.2,15,"hv");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第11回のまとめです。"],[4,"発熱反応は ΔH が負、吸熱反応は ΔH が正です。"],[12,"エンタルピー変化は、状態を書き、注目する物質を 1 mol として、反応式に ΔH を添えて表します。"],[22,"反応エンタルピーには、燃焼、生成、中和、溶解などがあり、状態変化にも、融解や蒸発のエンタルピーがあります。"],[32,"熱量は、物質量に比例し、水溶液では、質量、比熱、温度変化から求められます。"]],
 svg:function(){var R=[["発熱・吸熱","発熱 ΔH < 0(温度上昇)、吸熱 ΔH > 0(温度低下)",4],["表し方","状態 ・ 注目する物質を 1 mol ・ 反応式に ΔH を添える",12],["反応エンタルピー","燃焼・生成・中和・溶解、融解・蒸発 など",22],["熱量の計算","q = m c Δt ・ 熱量 ∝ 物質量",32]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"熱の出入りを ΔH で表す",32,14,OR13);return o;}}
];
addHd2(R11,1,[[0,56,"エンタルピーと発熱・吸熱"]]);addHd2(R11,2,[[0,60,"エンタルピー変化の表し方"]]);addHd2(R11,3,[[0,62,"反応エンタルピーの種類"]]);addHd2(R11,4,[[0,52,"熱量の測定"]]);addHd2(R11,5,[[0,46,"熱量の計算"]]);addHd2(R11,6,[[0,44,"化学変化と光"]]);addHd2(R11,7,[[0,40,"まとめ"]]);
askAdd(R11,askT({"q": "メタンの燃焼エンタルピーは −891 kJ/mol である。水 1.0 kg を 20 ℃ から|80 ℃ にするのに、メタンは何 g 必要か。(比熱 4.2 J/(g・K)、熱はすべて水へ)", "ans": "4.5 g", "ac": "答えは、4.5 g です。水が受け取る熱は、1000 かける 4.2 かける 60 で 252 kJ。メタン1 mol で 891 kJ 出るので、0.283 mol、かける16で 4.5 g です。", "g": ["水 1000 g ・ Δt = 60 K", "CH₄ = 16 ・ 1 mol で 891 kJ"], "s": ["q = 1000 × 4.2 × 60 = 2.52×10⁵ J = 252 kJ", "CH₄ = 252 / 891 = 0.283 mol", "0.283 × 16 = 4.5 g", "→ 4.5 g"], "think": 12}),5);
INSX(11,R11,5,EXR(40,[[0,"熱量の測定の例題です。ある反応で、水 100 g の温度が、5.0 K 上がりました。発生した熱量は、何 kJ でしょうか。水の比熱は、4.2 J/(g·K) とします。"],[12,"熱量は、質量 × 比熱 × 温度変化、で求めます。"],[20,"100 × 4.2 × 5.0 = 2.1 × 10³ J、つまり、2.1 kJ です。"],[32,"温度が上がったので発熱で、反応の ΔH は負になります。J を kJ に直すのも、忘れないようにしましょう。"]],
 "温度変化から熱量を求める",["ある反応で、水 100 g の温度が 5.0 K 上がった。","発生した熱量は何 kJ か。(水の比熱 4.2 J/(g·K))"],
 [[12,"熱量 = 質量 × 比熱 × 温度変化"],[20,"= 100 × 4.2 × 5.0 = 2.1 × 10³ J = 2.1 kJ"]],
 [24,"2.1 kJ"],[32,"温度上昇 → 発熱(ΔH < 0)。J → kJ も忘れない"]),"例題 熱量の測定","q = 質量 × 比熱 × Δt = 100 × 4.2 × 5.0 = 2.1×10³ J = 2.1 kJ。");
/* ========== 理論化学 第12回 ヘスの法則と結合エネルギー(ΔH で表す。新課程) ========== */
function lb12(x1,x2,y,lab,t,pos,col){return G(t,'<path d="M'+x1+' '+y+' H'+x2+'" style="stroke:'+(col||'var(--ink)')+';stroke-width:4;stroke-linecap:round"/>')+tt((x1+x2)/2,pos=="b"?y+24:y-10,lab,t+.2,13.5,"nm");}
var R12=[
{d:6,caps:[[0,"理論化学の第12回は、ヘスの法則と、結合エネルギーです。反応エンタルピーを、計算で求める方法を、学びます。"]],svg:title1("反応エンタルピーを計算で求める")},
/* 1 ヘスの法則 */
{d:50,caps:[[0,"黒鉛が燃えて、二酸化炭素になる反応には、2つの道すじがあります。"],[8,"1つは、直接、二酸化炭素になる道で、ΔH は マイナス 394 キロジュールです。"],[18,"もう1つは、いったん一酸化炭素になり、そのあと二酸化炭素になる道です。ΔH は、マイナス 111 と マイナス 283 です。"],[30,"足すと マイナス 394 で、同じになります。エンタルピー変化の総和は、反応の道すじによらず、はじめと終わりの状態だけで決まります。これを、ヘスの法則といいます。"]],
 svg:function(){var o="";
  o+=hax11(30,300,56,.4);
  o+=lb12(60,280,84,"C(黒鉛) + O₂",.6,"t")+lb12(160,260,138,"CO + ½O₂",18,"t")+lb12(60,300,272,"CO₂",.8,"b");
  o+=ar11(90,92,90,264,RD13,8,3.4)+tt(102,186,"−394 kJ",8.4,15,"hv","start");
  o+=ar11(260,92,260,130,BL13,18,3.2)+tt(272,118,"−111 kJ",18.4,14,"hv","start")+ar11(260,146,260,264,BL13,22,3.2)+tt(272,212,"−283 kJ",22.4,14,"hv","start");
  o+=G(30,'<rect x="370" y="60" width="406" height="72" rx="12" class="card"/>')+tt(386,90,"ヘスの法則",30.2,18,"nm","start")+tt(386,116,"ΔH は 道すじによらず 始めと終わりで決まる",30.5,13,"cl","start");
  o+=okc11(370,146,406,86,30.6)+tt(573,198,"−394 = (−111) + (−283)",31,22,"hv");
  o+=G(38,'<rect x="370" y="246" width="406" height="56" rx="12" class="card"/>')+tt(573,280,"ΔH を添えた反応式も 足し算・引き算できる",38.2,14,"nm");
  return o;}},
/* 2 式の加減 */
{d:62,caps:[[0,"ヘスの法則を使って、メタンの生成エンタルピーを、求めましょう。黒鉛と水素から、メタン 1 mol ができるときの ΔH です。"],[12,"与えられた式は、3つです。黒鉛の燃焼、水素の燃焼、メタンの燃焼です。"],[26,"求める式では、メタンが右辺にあります。そこで、式3 を、引きます。"],[36,"式1 たす、式2 の 2倍 ひく 式3 で、黒鉛 たす 2H₂ から、メタンができる式になります。"],[48,"ΔH も同じように計算します。マイナス 394 たす 2 かける マイナス 286、ひく マイナス 891 で、マイナス 75 キロジュールです。"]],
 svg:function(){var o="";
  o+=lb12(40,220,82,"C + 2H₂ + 2O₂",.6,"t")+lb12(170,380,128,"",36,"t")+tt(180,118,"CH₄ + 2O₂",36.2,13.5,"nm","start")+lb12(40,380,272,"CO₂ + 2H₂O(液)",.8,"b");
  o+=ar11(70,90,70,264,RD13,26,3.4)+tt(84,180,"−394 + 2×(−286)",26.4,13,"hv","start")+tt(84,200,"= −966 kJ",26.6,13,"hv","start");
  o+=ar11(350,90,350,120,OR13,36,3.2)+tt(362,110,"ΔH = ?",36.2,14,"hv","start")+ar11(350,138,350,264,BL13,40,3.2)+tt(362,206,"−891 kJ",40.2,14,"hv","start");
  var E=[["(1) C + O₂ → CO₂　ΔH = −394",12],["(2) H₂ + ½O₂ → H₂O(液)　ΔH = −286",16],["(3) CH₄ + 2O₂ → CO₂ + 2H₂O(液)　ΔH = −891",20]];
  E.forEach(function(a,k){o+=G(a[1],'<rect x="420" y="'+(52+k*52)+'" width="356" height="44" rx="12" class="card"/>')+tt(432,80+k*52,a[0],a[1]+.2,13,"nm","start");});
  o+=okc11(420,212,356,108,36)+tt(436,240,"(1) + (2)×2 − (3)",36.2,14.5,"cl","start")+tt(436,270,"C + 2H₂ → CH₄　ΔH = −75 kJ",44,16.5,"hv","start")+tt(436,302,"ΔH = −394 + 2×(−286) − (−891) = −75",48,12.5,"nm","start");
  return o;}},
/* 3 生成エンタルピーから */
{d:48,caps:[[0,"生成エンタルピーがわかっていれば、反応エンタルピーを、公式で求められます。"],[8,"ΔH は、生成物の生成エンタルピーの和 ひく、反応物の生成エンタルピーの和です。単体の生成エンタルピーは、0 とします。"],[22,"メタンの燃焼で、確かめましょう。生成物は、二酸化炭素と、水 2 mol で、マイナス 394 たす 2 かける マイナス 286 の、マイナス 966。反応物は、メタンの マイナス 75 です。"],[38,"マイナス 966 ひく マイナス 75 で、マイナス 891 キロジュール。燃焼エンタルピーと、一致します。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="24" y="48" width="752" height="82" rx="12" class="card"/>')+tt(40,78,"ΔH =",.8,16,"nm","start")+tt(96,78,"(生成物の生成エンタルピーの和) − (反応物の生成エンタルピーの和)",8,14.5,"hv","start")+tt(40,110,"単体(H₂・O₂・C(黒鉛) など)の生成エンタルピーは 0",10,14,"cl","start");
  o+=hax11(40,320,146,20);
  o+=lb12(70,330,158,"単体 C + 2H₂ + 2O₂(H = 0)",20.4,"t")+lb12(150,330,186,"",22,"t")+tt(340,192,"CH₄ + 2O₂(−75)",22.2,13,"nm","start")+lb12(70,330,300,"",22.6,"t")+tt(340,306,"CO₂ + 2H₂O(液)(−966)",22.8,13,"nm","start");
  o+=ar11(110,164,110,292,BL13,24,2.8)+tt(98,236,"−966",24.4,13,"hv","end");
  o+=ar11(240,192,240,292,OR13,38,3.4)+tt(252,250,"ΔH = −891",38.4,15,"hv","start");
  o+=okc11(520,224,256,86,38)+tt(648,258,"−966 − (−75)",38.2,16,"nm")+tt(648,290,"= −891 kJ",39,19,"hv");
  return o;}},
/* 4 結合エネルギー */
{d:44,caps:[[0,"気体の分子の、共有結合 1 mol を、切って、ばらばらの原子にするのに、必要なエネルギーを、結合エネルギーといいます。"],[12,"水素分子では、436 キロジュール毎モルです。結合を切るのは吸熱なので、ΔH は プラス 436 キロジュールです。大きいほど、切りにくく、強い結合です。"],[26,"おもな値を、覚えておきましょう。水素、酸素、水素と酸素、炭素と水素などです。"],[38,"どれも、結合を切ると吸熱、つくると発熱です。"]],
 svg:function(){var o="";
  o+=dotc(70,128,22,"#fff",.8,1.8)+tt(70,134,"H",.9,18,"nm")+line1(92,128,128,128,.9,"var(--ink)",3)+dotc(150,128,22,"#fff",.8,1.8)+tt(150,134,"H",.9,18,"nm");
  o+=G(10,'<path d="M190 128 H232 M224 120 L234 128 L224 136" style="fill:none;stroke:'+RD13+';stroke-width:3"/>');
  o+=dotc(280,128,22,"#fff",10.4,1.8)+tt(280,134,"H",10.6,18,"nm")+dotc(346,128,22,"#fff",10.4,1.8)+tt(346,134,"H",10.6,18,"nm");
  o+=tc12(110,190,"H₂(気)",1,14,INK13)+tc12(313,190,"2H(気)",10.8,14,INK13)+tt(212,90,"ΔH = +436 kJ",12.2,15,"hv");
  o+=okc11(24,214,372,96,12)+tt(210,246,"結合 1 mol を切るのに必要なエネルギー",12.2,14.5,"nm")+tt(210,276,"大きいほど 強い結合",16,16,"hv")+tt(210,298,"(気体の状態で考える)",16.2,12.5,"cl");
  o+=G(26,'<rect x="420" y="56" width="356" height="254" rx="12" class="card"/>')+tt(438,84,"結合エネルギー [kJ/mol]",26.2,15,"nm","start");
  var V=[["H−H","436"],["O=O","498"],["H−O","463"],["C−H","416"],["C=O","799"],["N≡N","945"],["H−Cl","432"],["Cl−Cl","243"]];
  V.forEach(function(a,k){var x=440+(k>3?172:0),y=118+(k%4)*46;o+=G(27+k*.4,'<rect x="'+x+'" y="'+(y-26)+'" width="156" height="38" rx="10" style="fill:none;stroke:var(--line);stroke-width:1.2"/>')+tt(x+14,y,a[0],27.2+k*.4,16,"nm","start")+tt(x+142,y,a[1],27.4+k*.4,18,"hv","end");});
  return o;}},
/* 5 結合エネルギーから反応エンタルピー */
{d:58,caps:[[0,"結合エネルギーからも、反応エンタルピーが求められます。水素と塩素から、塩化水素ができる反応で、考えましょう。"],[12,"まず、反応物の結合を、すべて切って、ばらばらの原子にします。436 たす 243 で、679 キロジュールを、吸収します。"],[26,"次に、原子から、生成物の結合を、つくります。H−Cl は 2 mol で、2×432 の、864 キロジュールを、放出します。"],[40,"差し引き、679 ひく 864 で、ΔH は マイナス 185 キロジュール。発熱反応です。"],[50,"ΔH は、反応物の結合エネルギーの和 ひく、生成物の和です。生成エンタルピーの式と、引く順が逆なので、注意しましょう。"]],
 svg:function(){var o="";
  o+=lb12(30,150,200,"H₂ + Cl₂",.6,"t")+lb12(190,290,78,"2H + 2Cl",12,"t")+lb12(330,440,235,"2HCl",26,"b");
  o+=G(12,'<path d="M150 200 H190 V80" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3"/>')+ar11(170,194,170,86,RD13,14,3.2)+tt(158,150,"切る +679",14.4,14,"hv","end");
  o+=G(26,'<path d="M290 78 H330 V235" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3"/>')+ar11(310,86,310,228,BL13,28,3.2)+tt(322,160,"つくる −864",28.4,14,"hv","start");
  o+=G(40,'<path d="M30 235 H330" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3"/>')+ar11(60,204,60,232,OR13,40,3)+tt(70,224,"−185",40.4,14,"hv","start");
  o+=G(.8,'<rect x="456" y="52" width="320" height="90" rx="12" class="card"/>')+tt(472,76,"ΔH =",.9,14,"nm","start")+tt(472,100,"(反応物の結合エネルギーの和)",1,13.5,"hv","start")+tt(472,126,"− (生成物の結合エネルギーの和)",1.2,13.5,"hv","start");
  o+=G(12,'<rect x="456" y="152" width="320" height="50" rx="12" class="card"/>')+tt(472,184,"切る: 436 + 243 = 679",12.2,16,"nm","start");
  o+=G(26,'<rect x="456" y="212" width="320" height="50" rx="12" class="card"/>')+tt(472,244,"つくる: 2 × 432 = 864",26.2,16,"nm","start");
  o+=okc11(456,272,320,50,40)+tt(616,304,"ΔH = 679 − 864 = −185 kJ",44,17,"hv");
  return o;}},
/* 6 まとめ */
{d:38,caps:[[0,"第12回のまとめです。"],[4,"ヘスの法則は、エンタルピー変化が、道すじによらず、はじめと終わりの状態で決まる、という法則です。"],[14,"ΔH を添えた反応式は、足したり、引いたり、できます。"],[20,"生成エンタルピーからは、生成物の和 ひく 反応物の和。結合エネルギーからは、反応物の和 ひく 生成物の和です。"],[32,"単体の生成エンタルピーは 0 です。"]],
 svg:function(){var R=[["ヘスの法則","ΔH は 道すじによらない",4],["式の加減","ΔH を添えた式を足し引きして求める",14],["生成エンタルピーから","ΔH = (生成物の和) − (反応物の和) 単体は 0",20],["結合エネルギーから","ΔH = (反応物の和) − (生成物の和)",26]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(300,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"結合を切る: 吸熱 / つくる: 発熱",32,14,OR13);return o;}}
];
addHd2(R12,1,[[0,50,"ヘスの法則"]]);addHd2(R12,2,[[0,62,"式の加減"]]);addHd2(R12,3,[[0,48,"生成エンタルピーから"]]);addHd2(R12,4,[[0,44,"結合エネルギー"]]);addHd2(R12,5,[[0,58,"結合エネルギーから"]]);addHd2(R12,6,[[0,38,"まとめ"]]);
askAdd(R12,askT({"q": "結合エネルギーは H−H 436 kJ/mol、Cl−Cl 243 kJ/mol。HCl の生成エンタルピーは|−92 kJ/mol。H−Cl の結合エネルギーは何 kJ/mol か。", "ans": "432 kJ/mol", "ac": "答えは、432 kJ/mol です。HCl 1 mol をつくるには、H₂ と Cl₂ を 0.5 mol ずつ使います。ΔH は、反応物の結合エネルギーの和から、生成物の和を引いた値なので、218 たす 121.5 ひく x が マイナス92 です。", "g": ["½H₂ + ½Cl₂ → HCl ΔH = −92 kJ", "ΔH = (反応物の和) − (生成物の和)"], "s": ["切る:436 × ½ + 243 × ½ = 339.5 kJ", "−92 = 339.5 − x", "x = 339.5 + 92 ≒ 432", "→ 432 kJ/mol"], "think": 12}),4);
/* ========== 理論化学 第13回 電気分解とファラデーの法則 ========== */
function el13(x,y,h,col,t){return G(t,'<rect x="'+(x-5)+'" y="'+y+'" width="10" height="'+h+'" rx="2" style="fill:'+(col||"#8A93A0")+';stroke:var(--ink);stroke-width:1.8"/>');}
/* 手書き資料に沿う Step 図の部品 */
function s13(x,y,n,t,col){return G(t,'<rect x="'+x+'" y="'+y+'" width="84" height="34" rx="17" style="fill:'+col+';fill-opacity:.2;stroke:'+col+';stroke-width:2"/>')+tt(x+42,y+23,"Step "+n,t+.2,15,"nm");}
function ar13(x1,y,x2,t){return G(t,'<path d="M'+x1+' '+y+' H'+x2+' M'+(x2-8)+' '+(y-8)+' L'+x2+' '+y+' L'+(x2-8)+' '+(y+8)+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>');}
var R13=[
{d:6,caps:[[0,"理論化学の第13回は、電気分解と、ファラデーの法則です。電気エネルギーで、化学変化を起こす方法を学びます。"]],svg:title1("電気分解とファラデーの法則")},
/* 1 電気分解とは */
{d:52,caps:[[0,"電気エネルギーを使って、酸化還元反応を起こすことを、電気分解といいます。塩化銅(Ⅱ)水溶液で、見てみましょう。"],[10,"電源の、マイナス極につないだ電極が、陰極。プラス極につないだ電極が、陽極です。"],[20,"電子は、電源のマイナス極から、陰極へ向かいます。陰極では、銅(Ⅱ)イオンが、電子を受け取って、銅が析出します。還元反応です。"],[34,"陽極では、塩化物イオンが、電子を放出して、塩素が発生します。酸化反応です。"],[44,"電池と同じで、電子を受け取る側が還元、放出する側が酸化です。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="360" y="56" width="80" height="30" rx="4" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tt(372,76,"+",.6,18,"nm")+tt(428,76,"−",.6,18,"nm");
  o+=G(.8,'<path d="M360 71 H330 V118 M440 71 H470 V118" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=bk8(290,134,220,150,.78,.6);
  o+=el13(330,110,150,"#C9CED6",.8)+el13(470,110,150,"#C9CED6",.8);
  o+=tc12(330,306,"陽極 (+)",1,14,RD13)+tc12(470,306,"陰極 (−)",1,14,BL13);
  o+=G(20,'<rect x="463" y="190" width="14" height="70" rx="3" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1"/>');
  [[434,184],[432,240],[402,212]].forEach(function(p,k){o+=ion(p[0],p[1],14,"Cu²⁺",OR13,12+k*.2,9);o+=G(14+k*.2,'<path d="M'+(p[0]+14)+' '+p[1]+' H'+(p[0]+30)+'" style="stroke:var(--muted);stroke-width:1.6"/>');});
  [[356,190],[364,242],[390,236]].forEach(function(p,k){o+=ion(p[0],p[1],13,"Cl⁻",BL13,12+k*.2,10);o+=G(14+k*.2,'<path d="M'+(p[0]-14)+' '+p[1]+' H'+(p[0]-30)+'" style="stroke:var(--muted);stroke-width:1.6"/>');});
  [[316,180],[308,160],[320,140]].forEach(function(p,k){o+=sd8(p[0],p[1],6,"#9BCB7A",34+k*.3);});o+=tt(300,130,"Cl₂",34.8,13,"hv","end");
  o+=G(20.4,ar11(470,62,470,102,BL13,20.4,2.6))+tt(490,90,"e⁻",20.6,14,"hv","start");
  o+=G(34.4,ar11(330,102,330,62,RD13,34.4,2.6))+tt(310,90,"e⁻",34.6,14,"hv","end");
  o+=cd10(530,120,246,130,20)+tt(546,148,"陰極: 還元",20.2,16,"nm","start")+tt(546,184,"Cu²⁺ + 2e⁻ → Cu",22,17,"hv","start")+tt(546,216,"銅が析出する",22.4,13,"cl","start");
  o+=cd10(24,120,246,130,34)+tt(40,148,"陽極: 酸化",34.2,16,"nm","start")+tt(40,184,"2Cl⁻ → Cl₂ + 2e⁻",36,17,"hv","start")+tt(40,216,"塩素が発生する",36.4,13,"cl","start");
  return o;}},
/* 2 陽極 Step1・2 (手書き資料「電気分解 式の立てかた」に沿う) */
{d:50,caps:[[0,"まず、陽極です。電子を放出する、酸化反応が起こります。何が酸化されるかを、ステップに分けて、上から順に調べます。当てはまったら、そこで終わりです。"],[8,"ステップ1。極板が、銅や銀かどうかを見ます。そうなら、極板そのものが溶けて、イオンになります。銅なら、銅が、銅(Ⅱ)イオンと、電子 2個になります。"],[24,"ステップ2。溶液に、塩化物イオン、臭化物イオン、ヨウ化物イオンが、あるかを見ます。あれば、ハロゲンが発生します。塩化物イオンなら、塩素です。"],[40,"フッ化物イオンは、水溶液中では酸化されません。ステップ3で、考えます。"]],
 svg:function(){var o="";
  o+=s13(24,56,1,8,RD13)+cd10(118,52,300,86,8.4)+tt(134,84,"極板が Cu・Ag か?",8.6,16,"nm","start")+tt(134,114,"(Pt・C 以外の金属)",9,12.5,"cl","start");
  o+=ar13(424,95,470,12)+cd10(476,52,300,86,12.4)+tt(492,84,"極板が溶ける",12.6,16,"nm","start")+tt(492,116,"Cu → Cu²⁺ + 2e⁻",14,17,"hv","start");
  o+=s13(24,152,2,24,RD13)+cd10(118,148,300,86,24.4)+tt(134,180,"溶液に Cl⁻・Br⁻・I⁻ があるか?",24.6,15,"nm","start")+tt(134,210,"(F⁻ は酸化されない)",40,12.5,"cl","start");
  o+=ar13(424,191,470,28)+cd10(476,148,300,86,28.4)+tt(492,180,"ハロゲンが発生",28.6,16,"nm","start")+tt(492,212,"2Cl⁻ → Cl₂ + 2e⁻",30,17,"hv","start");
  o+=G(36,'<rect x="24" y="252" width="752" height="62" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(400,278,"上から順に調べる。当てはまったら、そこで終わり。",36.2,16,"hv")+tt(400,302,"どちらも当てはまらなければ  Step 3 へ",36.6,13.5,"nm");
  return o;}},
/* 3 陽極 Step3 */
{d:46,caps:[[0,"ステップ3。ステップ1も2も、当てはまらないときは、水が酸化されて、酸素が発生します。"],[10,"ふつうは、水 2分子から、酸素 1個と、水素イオン 4個、電子 4個が、できます。"],[22,"水溶液が塩基性で、水酸化物イオンが、あるときは、水素イオンが、すぐに水酸化物イオンと結びつきます。そこで、式の両辺に、水酸化物イオン 4個を足して、整理します。"],[36,"その結果、水酸化物イオン 4個から、酸素 1個と、水 2分子、電子 4個ができる、という式になります。どちらも、電子 4個で、酸素 1個です。"]],
 svg:function(){var o="";
  o+=s13(24,54,3,.6,RD13)+G(.8,'<rect x="118" y="52" width="658" height="42" rx="10" style="fill:'+OR13+';fill-opacity:.12;stroke:var(--ink);stroke-width:1.6"/><rect x="450" y="58" width="150" height="30" rx="6" style="fill:rgb(255,225,77);fill-opacity:.12;stroke:rgb(255,225,77);stroke-width:1.6"/>')+tt(134,80,"Step 1・2 でなければ",.9,15,"nm","start")+tt(525,81,"H₂O から O₂ 発生!",1.2,16,"hv");
  o+=cd10(24,110,376,92,10)+tt(40,138,"ふつう(酸性・中性)",10.2,15,"nm","start")+tt(40,176,"2H₂O → O₂ + 4H⁺ + 4e⁻",12,17,"hv","start");
  o+=cd10(412,110,364,92,22)+tt(428,138,"OH⁻ がある(塩基性)",22.2,15,"nm","start")+tt(428,162,"両辺に 4OH⁻ を足す",24,12.5,"cl","start")+tt(428,188,"4H⁺ + 4OH⁻ → 4H₂O",26,13.5,"nm","start");
  o+=G(36,'<rect x="24" y="214" width="752" height="100" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(400,246,"4OH⁻ → O₂ + 2H₂O + 4e⁻",36.2,19,"hv")+tt(400,278,"どちらも  O₂ 1 個 に つき  e⁻ 4 個",40,15,"nm")+tt(400,302,"(電気量の計算で使う)",42,12.5,"cl");
  return o;}},
/* 4 陰極 Step1・2 */
{d:48,caps:[[0,"次は、陰極です。電子を受け取る、還元反応です。こちらも、上から順に調べます。"],[8,"ステップ1。溶液に、銅(Ⅱ)イオンや、銀イオンが、あるかを見ます。あれば、金属が析出します。ナトリウムイオンやアルミニウムイオンなど、イオン化傾向が大きいものは、析出しません。"],[22,"ステップ2。なければ、水素が発生します。酸性の水溶液では、水素イオンが、電子を受け取って、水素になります。"],[32,"水素イオンが少ない、中性や塩基性の水溶液では、両辺に、水酸化物イオン 2個を足します。すると、水素イオンと水酸化物イオンが結びついて、水になります。つまり、水から、水素が発生する式になります。"]],
 svg:function(){var o="";
  o+=s13(24,52,1,.6,BL13)+cd10(118,50,300,66,8.4)+tt(134,80,"溶液に Cu²⁺・Ag⁺ があるか?",8.6,15,"nm","start")+tt(134,102,"(Na⁺・K⁺・Mg²⁺・Al³⁺ は析出しない)",14,11.5,"cl","start");
  o+=ar13(424,83,470,18)+cd10(476,50,300,66,18.4)+tt(492,76,"金属が析出",18.6,15,"nm","start")+tt(492,104,"Ag⁺ + e⁻ → Ag",20,16,"hv","start");
  o+=s13(24,128,2,22,BL13)+cd10(118,126,300,66,22.4)+tt(134,156,"なければ  水素が発生",22.6,15.5,"nm","start")+tt(134,180,"(酸性)",23,12,"cl","start");
  o+=ar13(424,159,470,24)+cd10(476,126,300,66,24.4)+tt(492,152,"H⁺ が電子を受け取る",24.6,13.5,"nm","start")+tt(492,180,"2H⁺ + 2e⁻ → H₂",26,16,"hv","start");
  o+=cd10(24,206,752,112,32)+tt(40,232,"H⁺ が少ない(中性・塩基性)のとき",32.2,14.5,"nm","start")+tt(40,262,"2H⁺ + 2e⁻ → H₂",33,16,"hv","start")+tt(300,262,"両辺に 2OH⁻ を足す",34,13,"cl","start")+tt(40,292,"2H⁺ + 2OH⁻ = 2H₂O より",36,13.5,"nm","start")+G(40,'<rect x="388" y="270" width="372" height="36" rx="8" style="fill:rgb(255,225,77);fill-opacity:.12;stroke:rgb(255,225,77);stroke-width:1.6"/>')+tt(574,295,"2H₂O + 2e⁻ → H₂ + 2OH⁻",40.2,17,"hv");
  return o;}},
/* 4 まとめ表 */
{d:48,caps:[[0,"規則を使って、いくつかの水溶液を、考えましょう。"],[6,"硫酸銅(Ⅱ)水溶液を、白金電極で電気分解すると、陰極で銅が析出し、陽極で、酸素が発生します。"],[18,"塩化ナトリウム水溶液を、炭素電極で電気分解すると、陰極で水素、陽極で、塩素が発生します。"],[30,"水酸化ナトリウムや、硫酸の水溶液では、陰極で水素、陽極で酸素。水の電気分解になります。"],[40,"硫酸銅(Ⅱ)水溶液を、銅電極で電気分解すると、陽極の銅が溶け、陰極に銅が析出します。"]],
 svg:function(){var o="",H=["水溶液(電極)","陰極","陽極"],X=[24,300,548],W=[268,240,228];
  H.forEach(function(h,k){o+=G(.6,'<rect x="'+X[k]+'" y="52" width="'+W[k]+'" height="36" rx="8" style="fill:rgb(63,127,208);fill-opacity:.35;stroke:rgb(63,127,208);stroke-width:1.4"/>')+tt(X[k]+W[k]/2,76,h,.8,15,"nm");});
  var R=[["CuSO₄(Pt)","Cu が析出","O₂ が発生",6],["NaCl(C)","H₂ が発生","Cl₂ が発生",18],["NaOH・H₂SO₄(Pt)","H₂ が発生","O₂ が発生",30],["CuSO₄(Cu)","Cu が析出","Cu が溶ける",40]];
  R.forEach(function(r,i){var y=98+i*56;[r[0],r[1],r[2]].forEach(function(s,k){o+=G(r[3]+k*.3,'<rect x="'+X[k]+'" y="'+y+'" width="'+W[k]+'" height="46" rx="10" class="card"/>')+tt(X[k]+W[k]/2,y+30,s,r[3]+.2+k*.3,k?15.5:15,k?"hv":"nm");});});
  return o;}},
/* 5 ファラデーの法則 */
{d:40,caps:[[0,"電気分解で、変化する物質の量は、流れた電気量に、比例します。これを、ファラデーの法則といいます。"],[10,"電気量は、電流 かける 時間です。単位は、クーロンです。"],[18,"電子 1 mol あたりの、電気量を、ファラデー定数といい、およそ 9.65×10の4乗 クーロン毎モルです。"],[28,"電気量を、ファラデー定数で割ると、流れた電子の、物質量がわかります。あとは、反応式の係数比で、物質量を求めます。"]],
 svg:function(){var o="",B=[["Q = I × t","電気量 [C]",10],["F で割る","F = 9.65×10⁴ C/mol",18],["電子の物質量","n(e⁻) [mol]",28],["係数比","反応式で決まる",32],["物質の量","mol → g・L",36]];
  B.forEach(function(a,k){var x=24+k*152;o+=G(a[2],'<rect x="'+x+'" y="96" width="128" height="92" rx="12" class="card"/>')+tt(x+64,132,a[0],a[2]+.2,k==2?16:17,"hv")+tt(x+64,164,a[1],a[2]+.5,12,"cl");if(k<4)o+=G(a[2]+.8,'<path d="M'+(x+131)+' 142 H'+(x+144)+'" style="stroke:'+OR13+';stroke-width:2.6"/><path d="M'+(x+149)+' 142 L'+(x+141)+' 137 L'+(x+141)+' 147 Z" style="fill:'+OR13+'"/>');});
  o+=G(18,'<rect x="24" y="214" width="752" height="96" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(400,252,"ファラデー定数 F = 9.65×10⁴ C/mol",18.2,19,"hv")+tt(400,286,"電子 1 mol あたりの電気量",18.5,14,"nm");
  return o;}},
/* 6 計算 */
{d:56,caps:[[0,"硫酸銅(Ⅱ)水溶液を、白金電極で、0.50 A の電流で、1930 秒間、電気分解しました。"],[8,"電気量は、0.50 かける 1930 で、965 クーロン。電子の物質量は、965 割る 96500 で、0.010 mol です。"],[22,"陰極では、銅イオンが、電子 2個を受け取って、銅になります。銅は、0.0050 mol で、質量は、およそ 0.32 グラムです。"],[38,"陽極では、電子 4個につき、酸素が 1個発生します。酸素は 0.0025 mol で、標準状態で、56 mL です。"]],
 svg:function(){var o="";
  o+=cd10(24,52,752,50,.6)+tt(40,84,"CuSO₄ 水溶液 ,  Pt 電極 ,  0.50 A ,  1930 秒",.8,15,"nm","start");
  o+=cd10(24,112,752,64,8)+tt(40,150,"Q = 0.50 × 1930 = 965 C",8.2,16,"nm","start")+G(14,fe12(400,144,"n(e⁻) =","965","96500",14,16,"var(--ink)"))+tt(590,150,"= 0.010 mol",16,18,"hv","start");
  o+=cd10(24,186,376,128,22)+tt(40,214,"陰極:  Cu²⁺ + 2e⁻ → Cu",22.2,15,"nm","start")+tt(40,252,"Cu = 0.010 ÷ 2 = 0.0050 mol",24,15,"nm","start")+tt(40,292,"0.0050 × 63.5 ≒ 0.32 g",28,18,"hv","start");
  o+=cd10(412,186,364,128,38)+tt(428,214,"陽極:  2H₂O → O₂ + 4H⁺ + 4e⁻",38.2,14.5,"nm","start")+tt(428,252,"O₂ = 0.010 ÷ 4 = 0.0025 mol",40,15,"nm","start")+tt(428,292,"0.0025 × 22.4 L = 56 mL",44,18,"hv","start");
  return o;}},
/* 7 まとめ */
{d:36,caps:[[0,"第13回のまとめです。"],[4,"電気分解では、電源のマイナス極につないだ電極が陰極で、還元が起こります。プラス極につないだ陽極では、酸化が起こります。"],[16,"陽極は、ステップ1が極板の溶解、ステップ2がハロゲン、ステップ3が酸素の発生です。陰極は、ステップ1が金属の析出、ステップ2が水素の発生です。"],[28,"物質の量は、電気量に比例します。Q は、I かける t、F は 9.65×10の4乗 です。"]],
 svg:function(){var R=[["陰極・陽極","陰極: 還元、陽極: 酸化",4],["陽極の Step","① 極板が溶ける ② ハロゲン ③ H₂O から O₂",16],["陰極の Step","① 金属が析出 ② H₂ が発生(H₂O から)",20],["ファラデーの法則","Q = I t ,  n(e⁻) = Q、F ,  係数比",28]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"電子の物質量で考える",28,14,OR13);return o;}}
];
addHd2(R13,1,[[0,52,"電気分解とは"]]);addHd2(R13,2,[[0,50,"陽極の反応 ①②"]]);addHd2(R13,3,[[0,46,"陽極の反応 ③"]]);addHd2(R13,4,[[0,48,"陰極の反応"]]);addHd2(R13,5,[[0,48,"水溶液ごとの結果"]]);addHd2(R13,6,[[0,40,"ファラデーの法則"]]);addHd2(R13,7,[[0,56,"電気量と物質の量"]]);addHd2(R13,8,[[0,36,"まとめ"]]);
askAdd(R13,askT({"q": "CuSO₄ 水溶液を白金電極で電気分解すると、陰極に銅が 0.64 g 析出した。|陽極で発生する気体は何か。標準状態で何 mL か。(Cu = 64)", "ans": "O₂・112 mL", "ac": "答えは、酸素が 112 mL です。銅 0.010 mol の析出に電子 0.020 mol。陽極では水が酸化されて酸素ができ、電子4 mol で酸素1 mol なので、0.0050 mol、112 mL です。", "g": ["陰極 Cu²⁺ + 2e⁻ → Cu", "陽極(Pt) 2H₂O → O₂ + 4H⁺ + 4e⁻"], "s": ["Cu:0.64 g ÷ 64 = 0.010 mol → e⁻ 0.020 mol", "O₂ = 0.020 / 4 = 5.0×10⁻³ mol", "5.0×10⁻³ × 22.4 L = 0.112 L", "→ O₂ 112 mL"], "think": 12}),8);
/* ========== 理論化学 補13 分解電圧と過電圧【発展・補足】 ========== */
/* 電位のはしご: x:軸の位置, ya:上端(E=e1), yb:下端(E=e0) */
function ey13s(E,ya,yb,e0,e1){return yb-(E-e0)*(yb-ya)/(e1-e0);}
function lad13s(x,ya,yb,e0,e1,t,ticks){var o=G(t,'<path d="M'+x+' '+(ya-10)+' V'+(yb+6)+'" style="stroke:var(--ink);stroke-width:2.2"/><path d="M'+(x-6)+' '+(ya-2)+' L'+x+' '+(ya-12)+' L'+(x+6)+' '+(ya-2)+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(x,ya-18,"E° (V)",t,12,"cl");
  (ticks||[]).forEach(function(v){var y=ey13s(v,ya,yb,e0,e1);o+=G(t,'<path d="M'+(x-5)+' '+y+' H'+(x+5)+'" style="stroke:var(--ink);stroke-width:1.6"/>')+tt(x-9,y+4,(v>0?"+":"")+v.toFixed(1).replace("-","−"),t,11,"cl","end");});return o;}
/* はしごの段: 反応名と E° */
function rung13s(x,y,w,lab,val,col,t){return G(t,'<path d="M'+x+' '+y+' H'+(x+w)+'" style="stroke:'+col+';stroke-width:3;stroke-linecap:round"/><circle cx="'+x+'" cy="'+y+'" r="4.5" style="fill:'+col+'"/>')+tt(x+w+8,y-3,lab,t+.2,13,"nm","start")+tc12(x+w+8,y+14,val,t+.3,12,col,"start");}
/* 上下の矢印(差) */
function gap13s(x,y1,y2,lab,col,t){return G(t,'<path d="M'+x+' '+(y1+3)+' V'+(y2-3)+' M'+(x-6)+' '+(y1+12)+' L'+x+' '+(y1+3)+' L'+(x+6)+' '+(y1+12)+' M'+(x-6)+' '+(y2-12)+' L'+x+' '+(y2-3)+' L'+(x+6)+' '+(y2-12)+'" style="fill:none;stroke:'+col+';stroke-width:2.6"/>')+tc12(x-10,(y1+y2)/2+6,lab,t+.3,17,col,"end");}
var R13S=[
{d:6,caps:[[0,"理論化学の補講です。電気分解を起こすのに必要な電圧、分解電圧と、過電圧について考えましょう。"]],svg:title1("分解電圧と過電圧 ― 電気分解に必要な電圧")},
/* 1 電気分解は電池の逆 */
{d:56,caps:[[0,"塩化銅(Ⅱ)水溶液を電気分解すると、陰極に銅、陽極に塩素ができます。"],[10,"ところが、できた銅と塩素は、そのまま電池になります。銅が電子を出し、塩素が電子を受け取る電池です。"],[24,"この電池は、電源とは逆向きに、電流を流そうとします。その起電力は、約 1.0 V です。"],[38,"そのため、電源の電圧が、この起電力より小さいと、電気分解は進みません。電気分解が起こり始めるのに必要な電圧を、分解電圧といいます。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="150" y="52" width="80" height="30" rx="4" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tt(162,72,"+",.6,18,"nm")+tt(218,72,"−",.6,18,"nm")+tc12(190,44,"電源",.6,12,"var(--muted)");
  o+=G(.8,'<path d="M150 67 H120 V112 M230 67 H260 V112" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=bk8(80,130,220,150,.78,.6)+el13(120,106,150,"#C9CED6",.8)+el13(260,106,150,"#C9CED6",.8);
  o+=tc12(120,302,"陽極 (+)",1,14,RD13)+tc12(260,302,"陰極 (−)",1,14,BL13);
  o+=G(2,'<rect x="253" y="186" width="14" height="70" rx="3" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1"/>')+tc12(244,224,"Cu",2.2,13,OR13,"end");
  [[136,236],[140,206],[134,178]].forEach(function(p,k){o+=sd8(p[0],p[1],6,"#9BCB7A",2.4+k*.3);});o+=tc12(152,184,"Cl₂",3,13,"#6FAF4A","start");
  o+=cd10(340,52,436,104,10)+tt(358,80,"できた Cu と Cl₂ は 電池 になる",10.2,15,"hv","start")+tc12(358,108,"負極: Cu → Cu²⁺ + 2e⁻",12,14,INK13,"start")+tc12(358,134,"正極: Cl₂ + 2e⁻ → 2Cl⁻",14,14,INK13,"start");
  o+=G(24,ar11(470,190,640,190,RD13,24,3))+tc12(555,182,"電源が流そうとする向き",24.2,12,RD13)+G(26,ar11(640,222,470,222,BL13,26,3))+tc12(555,244,"電池が押し返す向き(約 1.0 V)",26.2,12,BL13);
  o+=pill13(340,272,436,"押し返す起電力をこえる電圧 = 分解電圧",38,14,OR13);
  return o;}},
/* 2 標準電極電位から求める */
{d:58,caps:[[0,"理論上の分解電圧を、理論分解電圧といいます。標準電極電位から求められます。"],[8,"陰極で起こる、銅(Ⅱ)イオンが銅になる反応の標準電極電位は、プラス 0.34 V です。"],[18,"陽極で起こる、塩化物イオンが塩素になる反応は、プラス 1.36 V です。"],[28,"理論分解電圧は、この差で、1.36 − 0.34 = 1.02 V です。電池の起電力と、同じ値です。"],[42,"電子を、電位の低い陰極側の反応へ、坂の上へ押し上げるイメージです。差が大きいほど、大きな電圧が必要になります。"]],
 svg:function(){var o="",ya=70,yb=280,e0=-.2,e1=1.6,Y=function(E){return ey13s(E,ya,yb,e0,e1);};
  o+=lad13s(90,ya,yb,e0,e1,.4,[0,0.5,1,1.5]);
  o+=rung13s(100,Y(.34),60,"Cu²⁺ + 2e⁻ → Cu","+0.34 V(陰極)",BL13,8);
  o+=rung13s(100,Y(1.36),60,"Cl₂ + 2e⁻ → 2Cl⁻","+1.36 V(陽極)",RD13,18);
  o+=gap13s(352,Y(1.36),Y(.34),"1.02 V",OR13,28);
  o+=cd10(430,62,346,150,28.2)+tt(448,92,"理論分解電圧",28.4,16,"hv","start")+tc12(448,122,"= E°(陽極の反応) − E°(陰極の反応)",29,13.5,INK13,"start")+tc12(448,158,"= 1.36 − 0.34",30,17,INK13,"start")+tc12(448,192,"= 1.02 V",31,22,OR13,"start");
  o+=pill13(430,236,346,"差が大きいほど、大きな電圧が必要",42,14,OR13);
  return o;}},
/* 3 水の電気分解 */
{d:56,caps:[[0,"水の電気分解でも、考え方は同じです。陰極で水素、陽極で酸素が発生します。"],[10,"陰極の、水素イオンが水素になる反応は 0 V、陽極の、水が酸素になる反応は、プラス 1.23 V です。理論分解電圧は 1.23 V です。"],[26,"これは、水素と酸素からつくる、燃料電池の起電力 1.23 V と、同じ値です。電気分解は、燃料電池の逆向きの反応だからです。"],[40,"燃料電池で取り出せる電気エネルギーを、そのまま返さないと、水は分解できない、ということです。"]],
 svg:function(){var o="",ya=70,yb=262,e0=-.2,e1=1.6,Y=function(E){return ey13s(E,ya,yb,e0,e1);};
  o+=lad13s(90,ya,yb,e0,e1,.4,[0,0.5,1,1.5]);
  o+=rung13s(100,Y(0),60,"2H⁺ + 2e⁻ → H₂","0 V(陰極)",BL13,10);
  o+=rung13s(100,Y(1.23),60,"O₂ + 4H⁺ + 4e⁻ → 2H₂O","+1.23 V(陽極)",RD13,10.6);
  o+=gap13s(380,Y(1.23),Y(0),"1.23 V",OR13,14);
  o+=cd10(440,62,336,82,26)+tt(458,92,"電気分解",26.2,15,"hv","start")+tc12(458,122,"2H₂O → 2H₂ + O₂ (1.23 V 以上)",26.6,13.5,INK13,"start");
  o+=G(27,'<path d="M590 150 V170 M582 162 L590 172 L598 162 M630 172 V152 M622 160 L630 150 L638 160" style="fill:none;stroke:'+OR13+';stroke-width:2.4"/>')+tc12(612,166,"逆",27.2,13,OR13,"middle");
  o+=cd10(440,178,336,82,27.4)+tt(458,208,"燃料電池",27.6,15,"hv","start")+tc12(458,238,"2H₂ + O₂ → 2H₂O (起電力 1.23 V)",28,13.5,INK13,"start");
  o+=pill13(150,290,500,"理論分解電圧 = 逆向きの電池の起電力",40,14,OR13);
  return o;}},
/* 4 実際はもっと大きい電圧 */
{d:50,caps:[[0,"ただし、実際の水の電気分解では、理論分解電圧の 1.23 V では、ほとんど気体が出ません。"],[8,"電極の表面で反応を進めるには、理論分解電圧より余分な電圧が必要です。この余分な電圧を、過電圧といいます。"],[22,"さらに、水溶液や導線の電気抵抗の分も、電圧が必要です。"],[32,"実際の分解電圧は、理論分解電圧に、過電圧と抵抗の分を足したもので、水では約 1.8 から 2 V になります。"]],
 svg:function(){var o="",x=150,w=130,yb=270,k=100,h=function(v){return v*k;};
  o+=G(.4,'<path d="M110 '+yb+' H700" style="stroke:var(--ink);stroke-width:2"/><path d="M110 '+yb+' V60" style="stroke:var(--ink);stroke-width:2"/>')+tt(110,52,"電圧 (V)",.4,12,"cl");
  [0,1,2].forEach(function(v){o+=G(.4,'<path d="M104 '+(yb-h(v))+' H110" style="stroke:var(--ink);stroke-width:1.6"/>')+tt(98,yb-h(v)+4,String(v),.4,11,"cl","end");});
  o+=G(1,'<rect x="'+x+'" y="'+(yb-h(1.23))+'" width="'+w+'" height="'+h(1.23)+'" style="fill:'+OR13+';opacity:.85"/>')+tc12(x+w/2,yb-h(1.23)-8,"1.23 V",1.3,15,OR13)+tt(x+w/2,yb+18,"理論分解電圧",1.2,12,"hv");
  var x2=420;
  o+=G(4,'<rect x="'+x2+'" y="'+(yb-h(1.23))+'" width="'+w+'" height="'+h(1.23)+'" style="fill:'+OR13+';opacity:.85"/>')+tc12(x2+w/2,yb-h(.62),"理論分解電圧",4.2,12.5,"#fff")+tc12(x2+w/2,yb-h(.62)+18,"1.23 V",4.2,13,"#fff");
  o+=G(8,'<rect x="'+x2+'" y="'+(yb-h(1.65))+'" width="'+w+'" height="'+h(.42)+'" style="fill:'+RD13+';opacity:.8"/>')+tt(x2+w+10,yb-h(1.44)+4,"過電圧",8.2,13,"hv","start");
  o+=G(22,'<rect x="'+x2+'" y="'+(yb-h(1.9))+'" width="'+w+'" height="'+h(.25)+'" style="fill:'+BL13+';opacity:.8"/>')+tt(x2+w+10,yb-h(1.78)+4,"抵抗の分",22.2,13,"hv","start");
  o+=tt(x2+w/2,yb+18,"実際の分解電圧",4,12,"hv")+tc12(x2+w/2,yb-h(1.9)-8,"約 1.8〜2 V",32,15,RD13);
  return o;}},
/* 5 どの反応が起こるかも電圧で決まる */
{d:66,caps:[[0,"電極で、どの反応が起こるかも、必要な電圧で考えられます。塩化ナトリウム水溶液の陰極で、見てみましょう。"],[10,"候補は、ナトリウムイオンが還元される反応、マイナス 2.71 V と、水が還元されて水素が出る反応、中性で約マイナス 0.4 V です。"],[24,"陰極では、電位の高い反応ほど、小さい電圧で起こります。そこで、水が還元され、水素が発生します。ナトリウムは出てきません。"],[40,"陽極では、理論分解電圧で比べると、酸素が出る反応のほうが、小さい電圧で起こります。しかし、酸素は過電圧が大きいので、濃い塩化ナトリウム水溶液では、塩素が発生します。"],[56,"電気分解では、過電圧も含めて、いちばん小さい電圧で起こる反応が、先に起こるのです。"]],
 svg:function(){var o="",ya=72,yb=262,e0=-3,e1=1.6,Y=function(E){return ey13s(E,ya,yb,e0,e1);};
  o+=lad13s(80,ya,yb,e0,e1,.4,[-3,-2,-1,0,1]);
  o+=tt(330,50,"陰極(還元)の候補",.6,15,"hv");
  o+=rung13s(90,Y(-.41),50,"2H₂O + 2e⁻ → H₂ + 2OH⁻","約 −0.4 V(中性)",TL13,10);
  o+=rung13s(90,Y(-2.71),50,"Na⁺ + e⁻ → Na","−2.71 V","#8E9AA6",10.4);
  o+=G(24,'<rect x="84" y="'+(Y(-.41)-22)+'" width="296" height="44" rx="10" style="fill:none;stroke:'+TL13+';stroke-width:2.4"/>')+tc12(388,Y(-.41)+6,"○ H₂ が発生",24.4,15,TL13,"start")+tc12(388,Y(-2.71)+6,"× Na は出ない",25,15,RD13,"start");
  o+=cd10(500,62,276,184,40)+tt(516,90,"陽極(酸化)の候補",40.2,15,"hv","start")+tc12(516,120,"O₂ が出る反応 +1.23 V",40.6,13.5,INK13,"start")+tc12(516,146,"Cl₂ が出る反応 +1.36 V",41,13.5,INK13,"start")+tt(516,174,"理論分解電圧では O₂ が有利",44,12.5,"cl","start")+tt(516,196,"しかし O₂ は 過電圧 が大きい",45,12.5,"cl","start")+tc12(516,226,"→ 濃い NaCl 水溶液では Cl₂",46,15,OR13,"start");
  o+=pill13(150,290,500,"いちばん小さい電圧で起こる反応が、先に起こる",56,14,OR13);
  return o;}},
/* 6 まとめ */
{d:40,caps:[[0,"分解電圧と過電圧のまとめです。"],[4,"電気分解でできた物質は電池をつくり、電源と逆向きの起電力を生じます。理論分解電圧は、この起電力に等しく、陽極と陰極の反応の標準電極電位の差で求められます。"],[18,"水の理論分解電圧は、燃料電池の起電力と同じ 1.23 V。実際の分解電圧は、過電圧と抵抗の分だけ大きくなります。"],[30,"いくつかの反応が考えられるときは、小さい電圧で起こる反応が、先に起こります。"]],
 svg:function(){var R=[["理論分解電圧","逆向きの電池の起電力 = E°(陽極) − E°(陰極)",4],["CuCl₂ 水溶液","理論分解電圧 1.36 − 0.34 = 1.02 V",10],["分解電圧","理論分解電圧 + 過電圧 + 抵抗の分(水 1.23 V → 約 2 V)",18],["反応の順","小さい電圧で起こる反応が先(陰極 H₂O > Na⁺)",30]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,14,"cl","start");});
  return o;}}
];
addHd2(R13S,1,[[0,56,"電気分解は電池の逆"]]);addHd2(R13S,2,[[0,58,"理論分解電圧"]]);addHd2(R13S,3,[[0,56,"水の電気分解"]]);addHd2(R13S,4,[[0,50,"過電圧と分解電圧"]]);addHd2(R13S,5,[[0,66,"どの反応が起こるか"]]);addHd2(R13S,6,[[0,40,"まとめ"]]);
askAdd(R13S,askT({"q": "硝酸銀水溶液を、白金電極で電気分解する。|陰極では銀が析出し、陽極では酸素が発生する。理論分解電圧は何 V か。", "ans": "0.43 V", "ac": "答えは、0.43 V です。陰極の反応は、銀イオンが銀になる反応で、プラス 0.80 V。陽極は、水が酸素になる反応で、プラス 1.23 V。差は 1.23 − 0.80 = 0.43 V です。", "g": ["Ag⁺ + e⁻ → Ag:E° = +0.80 V", "O₂ + 4H⁺ + 4e⁻ → 2H₂O:E° = +1.23 V"], "s": ["陰極:Ag⁺ → Ag(+0.80 V)", "陽極:H₂O → O₂(+1.23 V)", "理論分解電圧 = E°(陽極) − E°(陰極)", "= 1.23 − 0.80 = 0.43 V"], "think": 12}),3);
/* ========== 理論化学 第14回 電気分解の応用 ========== */
/* 電解槽(中心 ox)。陽極=左(+)、陰極=右(−)。ecC/ecA: 電極の色と幅 */
function cell14(ox,t,wa,wc){var o="";
  o+=G(t,'<rect x="'+(ox-40)+'" y="56" width="80" height="30" rx="4" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tt(ox-28,76,"+",t,18,"nm")+tt(ox+28,76,"−",t,18,"nm");
  o+=G(t,'<path d="M'+(ox-40)+' 71 H'+(ox-70)+' V118 M'+(ox+40)+' 71 H'+(ox+70)+' V118" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=bk8(ox-110,134,220,150,.78,t);
  return o;}
function pl14(x,w,col,t,lab){return G(t,'<rect x="'+(x-w/2)+'" y="110" width="'+w+'" height="150" rx="2" style="fill:'+col+';stroke:var(--ink);stroke-width:1.8"/>');}
var R14=[
{d:6,caps:[[0,"理論化学の第14回は、電気分解の応用です。電解精錬、電気めっき、そして、水酸化ナトリウムの製造を考えます。"]],svg:title1("電解精錬・めっき・イオン交換膜法")},
/* 1 電解精錬 */
{d:50,caps:[[0,"粗銅から、純粋な銅を得る方法を、電解精錬といいます。硫酸で酸性にした、硫酸銅(Ⅱ)水溶液を使います。"],[10,"粗銅を陽極に、純銅を陰極に、つなぎます。"],[18,"陽極では、銅が溶け出します。亜鉛や鉄、ニッケルのように、銅よりイオン化傾向の大きい金属も、溶けます。"],[30,"銀や金は、銅よりイオン化傾向が小さく、溶けないで、陽極泥として、沈みます。"],[40,"陰極では、銅イオンだけが、電子を受け取って、純粋な銅が析出します。"]],
 svg:function(){var o="";
  o+=cell14(400,.6);
  o+=pl14(330,26,"#B9805A",.8)+pl14(470,12,"#E3A27A",.8);
  o+=tc12(330,306,"粗銅 陽極(+)",1,13.5,RD13)+tc12(470,306,"純銅 陰極(−)",1,13.5,BL13);
  [[428,200],[424,246],[398,224]].forEach(function(p,k){o+=ion(p[0],p[1],13,"Cu²⁺",OR13,12+k*.2,9);});
  [[352,150]].forEach(function(p,k){});
  [[362,262],[348,274],[334,266],[318,274]].forEach(function(p,k){o+=sd8(p[0],p[1],4.5,"#C9A227",30+k*.2);});
  o+=G(30,'<path d="M440 285 H506" style="stroke:none"/>')+tt(386,282,"陽極泥",30.6,12.5,"hv","start");
  o+=cd10(530,110,246,156,18)+tt(546,138,"陰極: 還元",18.2,16,"nm","start")+tt(546,176,"Cu²⁺ + 2e⁻ → Cu",40,17,"hv","start")+tt(546,206,"純粋な銅が析出",40.4,13,"cl","start");
  o+=cd10(24,100,246,176,18)+tt(40,128,"陽極: 酸化",18.2,16,"nm","start")+tt(40,160,"Cu → Cu²⁺ + 2e⁻",20,16,"hv","start")+tt(40,190,"Zn・Fe・Ni も溶ける",22,13,"nm","start")+tt(40,222,"Ag・Au は 陽極泥",30.2,13.5,"nm","start")+tt(40,248,"(沈殿する)",30.4,12,"cl","start");
  return o;}},
/* 2 電気めっき */
{d:52,caps:[[0,"金属の表面を、別の金属の薄い膜で、おおうことを、電気めっきといいます。鉄に銀めっきをする例を、見てみましょう。"],[10,"めっきしたい物を陰極に、めっきする金属を陽極に、つなぎます。硝酸銀水溶液を使います。"],[22,"陽極の銀が溶けて、銀イオンになり、陰極では、銀イオンが、電子を受け取って、鉄の表面に、銀が析出します。"],[34,"0.50 A で 4825 秒、流したとします。電気量は、2412.5 クーロン、電子は 0.025 mol です。"],[44,"銀イオンは、電子 1個で、銀 1個なので、銀は、0.025 mol。質量は、およそ 2.7 グラムです。"]],
 svg:function(){var o="";
  o+=cell14(212,.6);
  o+=pl14(142,12,"#D7DCE3",.8)+pl14(282,12,"#8A93A0",.8);
  o+=G(30,'<rect x="270" y="180" width="6" height="80" style="fill:#E8EDF3;stroke:var(--ink);stroke-width:1"/>');
  o+=tc12(142,306,"銀(陽極)",1,13.5,RD13)+tc12(282,306,"鉄(陰極)",1,13.5,BL13);
  [[244,200],[246,246],[210,222]].forEach(function(p,k){o+=ion(p[0],p[1],13,"Ag⁺",OR13,12+k*.2,10);});
  o+=cd10(420,56,356,70,22)+tt(436,84,"陰極: 被めっき物",22.2,15,"nm","start")+tt(436,112,"Ag⁺ + e⁻ → Ag",22.5,17,"hv","start");
  o+=cd10(420,136,356,70,22.6)+tt(436,164,"陽極: めっきする金属",22.8,15,"nm","start")+tt(436,192,"Ag → Ag⁺ + e⁻",23,17,"hv","start");
  o+=G(34,'<rect x="420" y="216" width="356" height="106" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(436,244,"0.50 A × 4825 s = 2412.5 C",34.2,14.5,"nm","start")+tt(436,272,"e⁻ = 2412.5 ÷ 96500 = 0.025 mol",36,14.5,"nm","start")+tt(436,304,"Ag = 0.025 × 108 ≒ 2.7 g",44,18,"hv","start");
  return o;}},
/* 3 イオン交換膜法 */
{d:56,caps:[[0,"水酸化ナトリウムは、塩化ナトリウム水溶液の電気分解で、つくられます。陽イオンだけを通す、陽イオン交換膜で、2つの部屋に、仕切ります。"],[12,"陽極室では、塩化物イオンが酸化されて、塩素が発生します。"],[22,"陰極室では、水が還元されて、水素が発生し、水酸化物イオンが、できます。"],[32,"陽極室から、ナトリウムイオンが、膜を通って、陰極室へ移ります。陰極室に、水酸化ナトリウムが、できます。"],[44,"膜がないと、塩素と水酸化ナトリウムが、反応して、純粋な水酸化ナトリウムが、得られません。"]],
 svg:function(){var o="",ox=250;
  o+=G(.6,'<rect x="210" y="56" width="80" height="30" rx="4" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tt(222,76,"+",.6,18,"nm")+tt(278,76,"−",.6,18,"nm");
  o+=G(.6,'<path d="M210 71 H100 V112 M290 71 H400 V112" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=bk8(30,128,440,160,.78,.6);
  o+=G(.8,'<path d="M250 128 V288" style="stroke:var(--ink);stroke-width:3.4;stroke-dasharray:6 4"/>');
  o+=pl14(100,10,"#C9CED6",.8).replace('y="110" width="10" height="150"','y="108" width="10" height="150"')+pl14(400,10,"#8A93A0",.8).replace('y="110" width="10" height="150"','y="108" width="10" height="150"');
  o+=tc12(140,308,"陽極室",1,13.5,RD13)+tc12(360,308,"陰極室",1,13.5,BL13)+tt(250,322,"陽イオン交換膜",1,12.5,"hv");
  [[60,200],[150,196],[190,232],[60,252],[150,262]].forEach(function(p,k){var na=k%2==0;o+=ion(p[0],p[1],12,na?"Na⁺":"Cl⁻",na?OR13:BL13,2+k*.1,9);});
  [[100,160],[170,180]].forEach(function(p,k){o+=sd8(p[0],p[1],7,"#9BCB7A",14+k*.3);});o+=tt(128,150,"Cl₂",14.6,13,"hv","start");
  [[300,190],[340,226],[430,250],[290,262]].forEach(function(p,k){o+=ion(p[0],p[1],12,k%2?"Na⁺":"OH⁻",k%2?OR13:TL13,24+k*.2,9);});
  [[420,160],[440,180]].forEach(function(p,k){o+=sd8(p[0],p[1],6,"#B9C4D6",24+k*.3);});o+=tt(430,150,"H₂",24.6,13,"hv","start");
  o+=G(32,'<path d="M196 230 H308 M300 222 L310 230 L300 238" style="fill:none;stroke:'+OR13+';stroke-width:3.4"/>')+tt(262,152,"Na⁺ が膜を通る",32.2,13,"hv","start");
  o+=cd10(490,56,286,72,12)+tt(504,84,"陽極: 2Cl⁻ → Cl₂ + 2e⁻",12.2,14,"hv","start")+tt(504,110,"塩素が発生",12.4,12.5,"cl","start");
  o+=cd10(490,138,286,72,22)+tt(504,166,"陰極: 2H₂O + 2e⁻ → H₂ + 2OH⁻",22.2,14,"hv","start")+tt(504,192,"水素が発生",22.4,12.5,"cl","start");
  o+=G(36,'<rect x="490" y="220" width="286" height="100" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(633,250,"生成物",36.2,13,"cl")+tt(633,282,"Cl₂ ・ H₂ ・ NaOH",36.4,19,"hv")+tt(633,306,"(陰極室に NaOH が得られる)",44,12,"nm");
  return o;}},
/* 4 計算 */
{d:46,caps:[[0,"イオン交換膜法で、5.0 A の電流を、9650 秒間、流しました。"],[8,"電気量は、5.0 かける 9650 で、48250 クーロン。電子は、0.50 mol です。"],[20,"電子 2個で、水素 1個と、水酸化物イオン 2個ができます。つまり、電子 1 mol あたり、水酸化ナトリウムも 1 mol です。0.50 mol で、20 グラムです。"],[34,"塩素は、電子 2個で 1個なので、0.25 mol。標準状態で、5.6 リットルです。"]],
 svg:function(){var o="";
  o+=cd10(24,52,752,50,.6)+tt(40,84,"NaCl 水溶液 ,  イオン交換膜法 ,  5.0 A ,  9650 秒",.8,15,"nm","start");
  o+=cd10(24,112,752,64,8)+tt(40,150,"Q = 5.0 × 9650 = 48250 C",8.2,16,"nm","start")+G(12,fe12(400,144,"n(e⁻) =","48250","96500",12,16,"var(--ink)"))+tt(590,150,"= 0.50 mol",14,18,"hv","start");
  o+=cd10(24,186,376,128,20)+tt(40,214,"NaOH:  e⁻ 1 mol → NaOH 1 mol",20.2,14.5,"nm","start")+tt(40,252,"NaOH = 0.50 mol",24,15,"nm","start")+tt(40,292,"0.50 × 40 = 20 g",28,18,"hv","start");
  o+=cd10(412,186,364,128,34)+tt(428,214,"Cl₂:  2Cl⁻ → Cl₂ + 2e⁻",34.2,14.5,"nm","start")+tt(428,252,"Cl₂ = 0.50 ÷ 2 = 0.25 mol",36,15,"nm","start")+tt(428,292,"0.25 × 22.4 L = 5.6 L",40,18,"hv","start");
  return o;}},
/* 5 まとめ */
{d:40,caps:[[0,"第14回のまとめです。"],[4,"電解精錬は、粗銅を陽極、純銅を陰極にします。銀や金は、陽極泥になります。"],[14,"電気めっきは、めっきしたい物を陰極に、めっきする金属を陽極にします。"],[22,"イオン交換膜法では、陽イオンだけを通す膜で仕切り、水酸化ナトリウム、塩素、水素を得ます。"],[32,"アルミニウムは、溶融塩電解で得ます。これは、化学基礎の製錬で学びました。"]],
 svg:function(){var R=[["電解精錬","陽極: 粗銅、陰極: 純銅、陽極泥: Ag・Au",4],["電気めっき","陰極: めっきする物、陽極: めっき金属",14],["イオン交換膜法","陽極 Cl₂ ・ 陰極 H₂ ・ NaOH を得る",22],["溶融塩電解","Al: Al₂O₃ + 氷晶石(基礎 第19回)",32]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"陰極: 還元 ・ 陽極: 酸化 は いつも同じ",34,14,OR13);return o;}}
];
addHd2(R14,1,[[0,50,"電解精錬"]]);addHd2(R14,2,[[0,52,"電気めっき"]]);addHd2(R14,3,[[0,56,"イオン交換膜法"]]);addHd2(R14,4,[[0,46,"NaOH 製造の計算"]]);addHd2(R14,5,[[0,40,"まとめ"]]);
askAdd(R14,askT({"q": "陽イオン交換膜法で NaCl 水溶液を電気分解し、1.93×10⁵ C を流した。|得られる NaOH は何 g か。陽極の気体は標準状態で何 L か。(F = 9.65×10⁴、NaOH = 40)", "ans": "NaOH 80 g・Cl₂ 22.4 L", "ac": "答えは、水酸化ナトリウム 80 g、塩素 22.4 L です。電子は 1.93×10⁵ 割る 9.65×10⁴ で 2.0 mol。陰極側で水酸化ナトリウムが 2.0 mol、陽極で塩素が 1.0 mol できます。", "g": ["陽極 2Cl⁻ → Cl₂ + 2e⁻", "陰極 2H₂O + 2e⁻ → H₂ + 2OH⁻"], "s": ["e⁻ = 1.93×10⁵ ÷ 9.65×10⁴ = 2.0 mol", "NaOH 2.0 mol × 40 = 80 g", "Cl₂ = 2.0 / 2 = 1.0 mol = 22.4 L", "→ NaOH 80 g ・ Cl₂ 22.4 L"], "think": 12}),3);
/* ========== 理論化学 補14 金属の腐食と防食【発展・補足】 ========== */
function drp14s(x1,x2,top,y,t){var m=(x1+x2)/2;return G(t,'<path d="M'+x1+' '+y+' Q'+x1+' '+top+' '+m+' '+top+' Q'+x2+' '+top+' '+x2+' '+y+' Z" style="fill:#BFE0F5;fill-opacity:.65;stroke:#4A90C8;stroke-width:1.8"/>');}
function ea14s(x1,x2,y,t){var d=x2>x1?1:-1;return G(t,'<path d="M'+x1+' '+y+' H'+x2+' M'+(x2-d*8)+' '+(y-6)+' L'+x2+' '+y+' L'+(x2-d*8)+' '+(y+6)+'" style="fill:none;stroke:'+OR13+';stroke-width:2.4"/>');}
function pn14s(x0,lc,ln,rc,rn,ion1,t,msgA,msgB){var o="";
  o+=G(t,'<rect x="'+(x0+30)+'" y="190" width="155" height="40" style="fill:'+lc+';stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+185)+'" y="190" width="155" height="40" style="fill:'+rc+';stroke:var(--ink);stroke-width:1.8"/>')+tc12(x0+107,214,ln,t+.2,15,"#202226")+tc12(x0+263,214,rn,t+.2,15,"#202226");
  o+=drp14s(x0+85,x0+285,132,190,t+.4);
  o+=ion(x0+130,168,13,ion1,OR13,t+1,8.5);
  o+=ion(x0+240,168,13,"OH⁻",TL13,t+1.4,9);
  o+=ea14s(x0+110,x0+250,222,t+2);
  o+=tt(x0+185,252,"e⁻",t+2.2,12,"hv");
  o+=cd10(x0,262,370,60,t+3)+tt(x0+16,288,msgA,t+3.2,14.5,"nm","start")+tt(x0+16,310,msgB,t+3.6,13,"cl","start");
  return o;}
var R14S=[
{d:6,caps:[[0,"理論化学の補講です。金属の腐食と、防食について、考えましょう。電池の知識で、説明できます。"]],svg:title1("金属の腐食と防食")},
/* 1 鉄の腐食 */
{d:52,caps:[[0,"鉄が、さびることを、腐食といいます。水と酸素があると、鉄の表面で、小さな電池ができて、腐食が進みます。"],[10,"水滴の中心は、酸素が少なく、鉄が、電子を放出して、鉄(Ⅱ)イオンになります。ここが、負極です。"],[22,"電子は、鉄の中を移動して、水滴の縁へ行きます。縁は、酸素が多く、酸素が、電子を受け取ります。ここが、正極です。"],[34,"できた鉄(Ⅱ)イオンと、水酸化物イオンが結びついて、さらに酸化されて、赤さびになります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="40" y="210" width="400" height="46" style="fill:#C9CED6;stroke:var(--ink);stroke-width:1.8"/>')+tc12(70,240,"鉄",.8,15,"#202226");
  o+=drp14s(100,380,128,210,1);
  o+=G(22,'<path d="M125 98 V170 M118 160 L125 170 L132 160 M355 98 V170 M348 160 L355 170 L362 160" style="fill:none;stroke:'+TL13+';stroke-width:2.4"/>')+tt(125,92,"O₂",22.2,13,"hv")+tt(355,92,"O₂",22.2,13,"hv");
  o+=ion(240,188,13,"Fe²⁺",OR13,10,8.5)+ion(150,192,12,"OH⁻",TL13,24,9)+ion(330,192,12,"OH⁻",TL13,24.4,9);
  o+=ea14s(236,150,236,22)+ea14s(244,330,236,22.2)+tt(190,252,"e⁻",22.4,12,"hv")+tt(290,252,"e⁻",22.6,12,"hv");
  o+=tt(240,282,"負極(酸化)",10.2,13,"nm")+tt(130,282,"正極",22.8,13,"nm")+tt(350,282,"正極",22.8,13,"nm");
  o+=tt(240,304,"中心: 酸素が少ない",10.4,12,"cl")+tt(240,322,"縁: 酸素が多い",22.9,12,"cl");
  o+=cd10(470,52,306,72,10)+tt(486,80,"負極: 鉄が酸化される",10.2,14,"nm","start")+tt(486,108,"Fe → Fe²⁺ + 2e⁻",12,17,"hv","start");
  o+=cd10(470,134,306,72,22)+tt(486,162,"正極: 酸素が還元される",22.2,14,"nm","start")+tt(486,190,"O₂ + 2H₂O + 4e⁻ → 4OH⁻",24,15,"hv","start");
  o+=cd10(470,216,306,100,34)+tt(486,244,"Fe²⁺ + 2OH⁻ → Fe(OH)₂",34.2,14,"nm","start")+tt(486,272,"さらに酸化されて",35,12.5,"cl","start")+tt(486,298,"赤さび Fe₂O₃・nH₂O",36,15,"hv","start");
  return o;}},
/* 2 異種金属の接触 */
{d:44,caps:[[0,"鉄に、別の金属が接していると、どうなるでしょうか。水滴の下で、2種類の金属が、電池を作ります。"],[8,"鉄と銅では、イオン化傾向が大きい、鉄が負極になります。鉄が溶けて、腐食が、速く進みます。"],[24,"鉄と亜鉛では、亜鉛のほうが、イオン化傾向が大きく、亜鉛が負極になります。亜鉛が溶けて、鉄は、守られます。"],[38,"イオン化傾向が大きいほうが、負極になり、溶けます。"]],
 svg:function(){var o="";
  o+=tt(209,100,"鉄 + 銅",8,15,"hv")+tt(591,100,"鉄 + 亜鉛",24,15,"hv");
  o+=pn14s(24,"#C9CED6","Fe","#E3A27A","Cu","Fe²⁺",8,"Fe が負極 → 溶ける","腐食が速く進む");
  o+=pn14s(406,"#D7DCE3","Zn","#C9CED6","Fe","Zn²⁺",24,"Zn が負極 → 溶ける","鉄は守られる");
  return o;}},
/* 3 トタンとブリキ */
{d:48,caps:[[0,"鉄の表面を、別の金属で、おおったものが、めっきです。傷がついたとき、違いが出ます。"],[8,"トタンは、鉄に、亜鉛をめっきしたものです。傷がついても、亜鉛のほうが、先に溶けるので、鉄は、さびにくいです。"],[26,"ブリキは、鉄に、スズをめっきしたものです。スズは、鉄より、イオン化傾向が小さいので、傷がつくと、鉄が先に溶けて、かえって、さびやすくなります。"],[42,"傷がつくまでは、どちらも、水と酸素を、さえぎるので、さびにくいです。"]],
 svg:function(){var o="";
  function sec(x0,coat,cn,t,metalIon,ionX,dir,m1,m2,msg){var q="";
    q+=G(t,'<rect x="'+(x0+20)+'" y="198" width="330" height="40" style="fill:#C9CED6;stroke:var(--ink);stroke-width:1.8"/>')+tc12(x0+185,224,"Fe",t+.2,14,"#202226");
    q+=G(t,'<rect x="'+(x0+20)+'" y="170" width="140" height="28" style="fill:'+coat+';stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+210)+'" y="170" width="140" height="28" style="fill:'+coat+';stroke:var(--ink);stroke-width:1.8"/>')+tc12(x0+90,190,cn,t+.2,14,"#202226")+tc12(x0+280,190,cn,t+.2,14,"#202226");
    q+=drp14s(x0+80,x0+290,116,170,t+.6);
    q+=ion(x0+ionX,146,12,metalIon,OR13,t+1.4,8.5);
    q+=tt(x0+185,189,"傷",t+.8,11,"cl");
    q+=cd10(x0,252,370,70,t+3)+tt(x0+16,278,m1,t+3.2,14.5,"nm","start")+tt(x0+16,304,m2,t+3.6,14.5,"hv","start");
    return q;}
  o+=tt(209,100,"トタン (Zn めっき)",8,15,"hv")+tt(591,100,"ブリキ (Sn めっき)",26,15,"hv");
  o+=sec(24,"#D7DCE3","Zn",8,"Zn²⁺",140,1,"Zn が先に溶ける","鉄は守られる(犠牲防食)");
  o+=sec(406,"#EDE7C9","Sn",26,"Fe²⁺",185,1,"鉄が先に溶ける","傷がつくと さびやすい");
  return o;}},
/* 4 防食の方法 */
{d:44,caps:[[0,"さびを防ぐ方法を、まとめましょう。"],[6,"1つめは、塗装や、めっきで、水と酸素を、さえぎる方法です。"],[16,"2つめは、鉄より、イオン化傾向が大きい金属を、つなぐ方法です。船の船体や、地下の管に、亜鉛やマグネシウムを、取り付けます。電気防食といいます。"],[30,"3つめは、表面に、緻密な酸化被膜を作る方法です。アルミニウムは、自然に酸化被膜ができます。鉄に、クロムやニッケルを混ぜた、ステンレス鋼も、さびにくい合金です。"]],
 svg:function(){var R=[["塗装・めっき","水と酸素をさえぎる","ペンキ ・ トタン ・ ブリキ",6],["電気防食","鉄より イオン化傾向が大きい金属をつなぐ","船体に Zn・Mg を取り付ける",16],["酸化被膜・合金","表面に緻密な酸化被膜ができる","Al ・ ステンレス鋼(Fe-Cr-Ni)",30]],o="";
  R.forEach(function(r,i){var y=54+i*88;o+=cd10(24,y,752,76,r[3])+tt(40,y+32,r[0],r[3]+.2,18,"hv","start")+tt(250,y+30,r[1],r[3]+.5,14.5,"nm","start")+tt(250,y+58,r[2],r[3]+1,13.5,"cl","start");});
  return o;}},
/* 5 まとめ */
{d:34,caps:[[0,"補講のまとめです。"],[4,"鉄の腐食は、水と酸素による、電池のはたらきです。鉄が負極で溶け、酸素が正極で還元されます。"],[14,"2種類の金属では、イオン化傾向が大きいほうが、溶けます。"],[22,"トタンは、傷ついても、鉄が守られます。ブリキは、傷つくと、鉄が先に溶けます。"]],
 svg:function(){var R=[["鉄の腐食","負極 Fe → Fe²⁺ + 2e⁻ ・ 正極 O₂ が還元",4],["異種金属","イオン化傾向が大きいほうが 溶ける",14],["トタン","Zn が先に溶け、鉄を守る(犠牲防食)",22],["ブリキ","傷がつくと Fe が先に溶ける",26]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"イオン化傾向が大きい金属ほど、先に酸化される",30,14,OR13);return o;}}
];
addHd2(R14S,1,[[0,52,"鉄の腐食"]]);addHd2(R14S,2,[[0,44,"異種金属の接触"]]);addHd2(R14S,3,[[0,48,"トタンとブリキ"]]);addHd2(R14S,4,[[0,44,"防食の方法"]]);addHd2(R14S,5,[[0,34,"まとめ"]]);
askAdd(R14S,askT({"q": "トタン(鉄に亜鉛めっき)とブリキ(鉄にスズめっき)に傷がつき、鉄が露出した。|それぞれ、先に溶け出す金属はどれか。理由も答えよ。", "ans": "トタン:Zn・ブリキ:Fe", "ac": "答えは、トタンでは亜鉛、ブリキでは鉄が先に溶けます。イオン化傾向は、亜鉛、鉄、スズの順です。傷口で電池ができると、イオン化傾向の大きいほうが負極になって溶け出します。", "g": ["イオン化傾向:Zn > Fe > Sn", "傷口では 2 種の金属が 電池をつくる"], "s": ["トタン:Zn > Fe → Zn が負極 → Zn が溶ける", "→ 鉄は守られる", "ブリキ:Fe > Sn → Fe が負極 → 鉄がさびる", "→ トタン Zn ・ ブリキ Fe"], "think": 12}),4);
/* ========== 理論化学 第15回 反応の速さ ========== */
/* 粒子の衝突マーク(星) */
function st15(x,y,t){var p=[],k,r;for(k=0;k<12;k++){r=k%2?5:12;p.push((x+r*Math.cos(k*Math.PI/6-Math.PI/2)).toFixed(1)+","+(y+r*Math.sin(k*Math.PI/6-Math.PI/2)).toFixed(1));}return G(t,'<polygon points="'+p.join(" ")+'" style="fill:#FFD21F;stroke:#C9A000;stroke-width:1.4"/>');}
/* エネルギーの山(触媒なし/あり)。cat=true で触媒あり曲線も描く */
function hill15(cat,t,tc){var o="",U="M70 210 H130 C190 210 200 70 250 70 C300 70 310 250 370 250 H430",C="M70 210 H130 C175 210 205 130 250 130 C295 130 320 250 370 250 H430";
  o+=G(t,'<path d="M50 282 H482 M50 282 V50" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="M474 276 L482 282 L474 288 M44 60 L50 50 L56 60" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(58,46,"エネルギー",t,12.5,"cl","start")+tt(330,310,"反応の進行 →",t,12.5,"cl");
  o+=G(t+.4,'<path d="M100 210 H430 M100 70 H250" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 4"/>');
  o+=G(t+.6,'<path d="'+U+'" style="fill:none;stroke:'+(cat?"var(--muted)":"var(--ink)")+';stroke-width:'+(cat?2.6:3.6)+';stroke-linecap:round"/>');
  o+=tt(100,230,"反応物",t+.8,13,"nm")+tt(400,272,"生成物",t+.8,13,"nm");
  o+=tt(250,60,cat?"触媒なし":"活性化状態",t+1,13,"nm");
  if(cat){o+=G(tc,'<path d="'+C+'" style="fill:none;stroke:'+BL13+';stroke-width:3.6;stroke-linecap:round"/><path d="M100 70 H100" style="stroke:none"/>')+tc12(250,114,"触媒あり",tc+.2,13.5,BL13);}
  return o;}
var R15=[
{d:6,caps:[[0,"理論化学の第15回は、反応の速さです。反応が、どれくらい速く進むのかを、濃度、温度、触媒のはたらきから、考えます。"]],svg:title1("濃度・温度・触媒と反応速度")},
/* 1 反応速度とは */
{d:50,caps:[[0,"反応が、どれくらいの速さで進むかを、反応速度といいます。過酸化水素の分解で、見てみましょう。"],[8,"時間とともに、過酸化水素の濃度は、減っていきます。"],[18,"最初の 10 秒で、濃度は、1.00 から 0.61 へ、0.39 減りました。"],[28,"反応速度は、単位時間あたりの、濃度の変化量です。減った濃度を、かかった時間で割ります。"],[40,"0.39 割る 10 で、0.039 モル毎リットル毎秒。これを、この区間の、平均の反応速度といいます。"]],
 svg:function(){var o="",P=[[70,70],[170,148],[270,196],[370,226],[470,242]],i;
  o+=G(.6,'<path d="M70 270 H482 M70 270 V52" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="M474 264 L482 270 L474 276 M64 60 L70 50 L76 60" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  for(i=0;i<5;i++)o+=tt(70+i*100,288,String(i*10),.8,12,"mut");
  o+=tt(62,274,"0",.8,12,"mut","end")+tt(62,174,"0.5",.8,12,"mut","end")+tt(62,74,"1.0",.8,12,"mut","end")+tt(280,312,"時間 t [s]",.8,13,"nm")+tt(84,46,"[H₂O₂] [mol/L]",.8,12.5,"nm","start");
  o+=tt(330,96,"2H₂O₂ → 2H₂O + O₂",1,15,"hv");
  o+=G(8,'<path d="'+cr9(P)+'" style="fill:none;stroke:'+TL13+';stroke-width:3.4;stroke-linecap:round"/>');
  P.forEach(function(p,k){o+=dotc(p[0],p[1],5.5,k<2?OR13:TL13,8.2+k*.4,1.4);});
  o+=G(18,'<path d="M70 70 L170 148" style="fill:none;stroke:'+RD13+';stroke-width:2.2;stroke-dasharray:5 4"/><path d="M70 70 H170 V148" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tt(120,63,"Δt = 10 s",18.4,13,"hv")+tt(178,114,"Δc = 0.39 mol/L",18.8,13,"hv","start");
  o+=cd10(500,56,276,112,28)+tt(516,82,"反応速度 v",28.2,15,"nm","start")+tt(516,104,"単位時間あたりの濃度の変化",28.4,12.5,"cl","start")+G(30,fe12(516,138,"v =","c₁ − c₂","t₂ − t₁",30,16,"var(--ink)"));
  o+=cd10(500,180,276,52,32)+tt(516,212,"単位: mol/(L·s)",32.2,15,"hv","start");
  o+=cd10(500,244,276,72,40)+tt(516,272,"0〜10 s の平均",40.2,13.5,"nm","start")+tt(516,299,"0.39 ÷ 10 = 0.039 mol/(L·s)",42,14.5,"hv","start");
  return o;}},
/* 2 平均の反応速度 */
{d:46,caps:[[0,"同じ反応でも、反応速度は、一定ではありません。区間ごとに、平均の反応速度を、求めてみましょう。"],[8,"0 から 10 秒は 0.039。10 から 20 秒は 0.024 です。"],[20,"20 から 30 秒は 0.015。30 から 40 秒は 0.008 です。"],[30,"反応が進むと、反応物の濃度が、下がります。すると、反応速度も、小さくなります。"],[40,"濃度が大きいほど、反応は速いのです。"]],
 svg:function(){var o="",R=[["0〜10 s","(1.00 − 0.61) ÷ 10",234,"0.039",8],["10〜20 s","(0.61 − 0.37) ÷ 10",144,"0.024",14],["20〜30 s","(0.37 − 0.22) ÷ 10",90,"0.015",20],["30〜40 s","(0.22 − 0.14) ÷ 10",48,"0.008",24]];
  o+=tt(30,66,"区間",.6,13,"cl","start")+tt(150,66,"減った濃度 ÷ 時間",.6,13,"cl","start")+tt(400,66,"平均の反応速度 v [mol/(L·s)]",.6,13,"cl","start");
  R.forEach(function(r,i){var y=108+i*52,t=r[4];o+=tt(30,y+5,r[0],t,16,"nm","start")+tt(150,y+5,r[1],t+.3,15,"nm","start")+G(t+.6,'<rect x="400" y="'+(y-15)+'" width="'+r[2]+'" height="30" rx="6" style="fill:'+TL13+';fill-opacity:.78;stroke:var(--ink);stroke-width:1.6"/>')+tt(400+r[2]+10,y+6,r[3],t+1,16,"hv","start");});
  o+=pill13(110,296,580,"反応が進む → 濃度が下がる → 反応速度が小さくなる",30,14,OR13);
  return o;}},
/* 3 濃度と衝突 */
{d:46,caps:[[0,"反応は、粒子どうしが、衝突することで起こります。"],[8,"濃度が小さいと、粒子の数が少なく、衝突の回数も、少なくなります。"],[20,"濃度が大きいと、粒子がたくさんあり、衝突の回数が、増えます。"],[32,"衝突が増えるので、反応速度は、大きくなります。"],[40,"気体の場合は、圧力を高くしても、同じ効果があります。"]],
 svg:function(){var o="",L=[[80,110],[170,150],[189,152],[260,104],[330,190],[120,204],[230,214]],Rr=[[460,108],[520,98],[590,112],[660,100],[728,118],[484,164],[556,158],[575,160],[640,170],[708,172],[727,170],[466,216],[532,208],[600,218],[668,222],[687,218],[736,214]];
  o+=tt(204,58,"濃度 小",6,16,"hv")+tt(596,58,"濃度 大",18,16,"hv");
  o+=G(6,'<rect x="24" y="70" width="360" height="180" rx="10" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+G(18,'<rect x="416" y="70" width="360" height="180" rx="10" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  L.forEach(function(p,k){o+=at6(p[0],p[1],9.5,k%2?OR13:BL13,8+k*.15);});
  Rr.forEach(function(p,k){o+=at6(p[0],p[1],9.5,k%2?OR13:BL13,20+k*.12);});
  o+=st15(179.5,151,12)+st15(565.5,159,26)+st15(717.5,171,26.6)+st15(677.5,220,27);
  o+=tt(204,276,"衝突の回数: 少ない",12,14,"nm")+tt(596,276,"衝突の回数: 多い",26,14,"nm");
  o+=pill13(150,298,500,"濃度が大きい → 衝突が増える → 反応速度が大きい",32,14,OR13);
  return o;}},
/* 4 活性化エネルギー */
{d:48,caps:[[0,"粒子が衝突しても、すべてが、反応するわけではありません。"],[8,"反応するには、エネルギーの山を、越える必要があります。この山の高さを、活性化エネルギーといいます。"],[20,"山の頂上は、反応の途中で、最もエネルギーが高い状態です。活性化状態、または遷移状態といいます。"],[30,"生成物のエネルギーが、反応物より低いので、その差が、熱として出ていきます。発熱反応です。"],[40,"活性化エネルギーが小さいほど、反応は、速く進みます。"]],
 svg:function(){var o="";
  o+=hill15(false,8);
  o+=G(8.8,ar11(100,208,100,72,RD13,8.8,3))+tt(92,142,"Eₐ",9,17,"hv","end");
  o+=G(30,ar11(400,214,400,246,TL13,30,3))+tt(410,238,"熱",30.4,13,"hv","start");
  o+=cd10(500,56,276,96,10)+tt(516,82,"活性化エネルギー Eₐ",10.2,15,"nm","start")+tt(516,108,"反応が起こるために",10.4,12.5,"cl","start")+tt(516,130,"越える 山の高さ",10.6,12.5,"cl","start");
  o+=cd10(500,164,276,84,20)+tt(516,190,"衝突しても、Eₐ 以上の",20.2,13.5,"nm","start")+tt(516,214,"エネルギーがないと",20.4,13.5,"nm","start")+tt(516,236,"反応しない",20.6,13.5,"nm","start");
  o+=cd10(500,260,276,56,40)+tt(516,294,"Eₐ が小さい → 反応が速い",40.2,15,"hv","start");
  return o;}},
/* 5 温度と分子のエネルギー分布 */
{d:50,caps:[[0,"同じ温度でも、粒子のエネルギーは、そろっていません。エネルギーの分布は、このような山形です。"],[10,"活性化エネルギー以上のエネルギーをもつ粒子だけが、反応できます。"],[20,"温度を上げると、分布が右へ広がり、活性化エネルギー以上の粒子の割合が、大きく増えます。"],[32,"そのため、反応速度は、大きくなります。"],[40,"目安として、温度が 10 K 上がると、反応速度は、2倍から3倍になります。"]],
 svg:function(){var o="",E,i,gd=function(th,e){return e*Math.exp(-e/th)/(th*th);},X=function(e){return 70+50*e;},Y=function(f){return 270-516*f;},pt=function(th,a,b){var s=[];for(E=a;E<=b+1e-9;E+=.1)s.push(X(E).toFixed(1)+" "+Y(gd(th,E)).toFixed(1));return s;},tail=function(th){var s=pt(th,3.5,8);return 'M'+s.join(' L')+' L'+X(8).toFixed(1)+' 270 L'+X(3.5).toFixed(1)+' 270 Z';};
  o+=G(.6,'<path d="M70 270 H482 M70 270 V52" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="M474 264 L482 270 L474 276 M64 60 L70 50 L76 60" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(280,312,"粒子のエネルギー E →",.8,13,"nm")+tt(84,46,"粒子の数",.8,12.5,"nm","start");
  o+=G(2,'<path d="M'+pt(1,0,8).join(' L')+'" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>')+tc12(132,64,"低温",2.4,14,BL13,"start");
  o+=G(10,'<path d="M245 270 V60" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4"/>')+tt(245,52,"Eₐ",10.2,15,"hv");
  o+=G(12,'<path d="'+tail(1)+'" style="fill:'+BL13+';fill-opacity:.4;stroke:none"/>');
  o+=G(20,'<path d="M'+pt(1.6,0,8).join(' L')+'" style="fill:none;stroke:'+RD13+';stroke-width:3.4;stroke-linecap:round"/>')+tc12(208,142,"高温",20.4,14,RD13,"start");
  o+=G(24,'<path d="'+tail(1.6)+'" style="fill:'+RD13+';fill-opacity:.35;stroke:none"/>');
  o+=G(24.4,'<path d="M392 188 L352 236" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>')+tt(398,184,"Eₐ 以上の粒子",24.6,13,"hv","start");
  o+=cd10(500,56,276,108,20)+tt(516,82,"温度が高い",20.2,15,"nm","start")+tt(516,108,"Eₐ 以上の粒子の",20.4,13.5,"nm","start")+tt(516,132,"割合が増える",20.6,13.5,"nm","start");
  o+=cd10(500,176,276,56,32)+tt(516,210,"反応速度が大きくなる",32.2,15,"hv","start");
  o+=cd10(500,244,276,72,40)+tt(516,272,"目安: 10 K 上がると",40.2,14,"nm","start")+tt(516,299,"速さが 2〜3 倍",42,16,"hv","start");
  return o;}},
/* 6 触媒 */
{d:50,caps:[[0,"触媒は、反応の前後で、自身は変化せず、反応速度を大きくする物質です。"],[10,"触媒を使うと、反応の道すじが変わり、活性化エネルギーが、小さくなります。"],[22,"山が低くなるので、活性化エネルギー以上の粒子が増え、反応が速くなります。"],[32,"ただし、反応エンタルピーは、変わりません。反応物と生成物の、エネルギーの差は、同じだからです。"],[42,"たとえば、過酸化水素の分解には、酸化マンガン(Ⅳ)が、触媒としてはたらきます。"]],
 svg:function(){var o="";
  o+=hill15(true,.6,12);
  o+=G(.8,ar11(100,208,100,72,RD13,.8,3))+tt(92,142,"Eₐ",1,17,"hv","end");
  o+=G(14,ar11(250,208,250,134,BL13,14,3))+tc12(258,178,"Eₐ′",14.4,15,BL13,"start");
  o+=G(34,ar11(400,214,400,246,TL13,34,3))+tt(410,238,"ΔH 同じ",34.4,12.5,"hv","start");
  o+=cd10(500,56,276,72,10)+tt(516,82,"触媒",10.2,15,"nm","start")+tt(516,108,"反応速度を大きくする",10.4,13,"cl","start");
  o+=cd10(500,140,276,84,22)+tt(516,168,"Eₐ を小さくする",22.2,15,"hv","start")+tt(516,198,"ΔH は変わらない",34,14,"hv","start");
  o+=cd10(500,236,276,80,42)+tt(516,264,"例: H₂O₂ の分解",42.2,14,"nm","start")+tt(516,292,"触媒 MnO₂",42.6,16,"hv","start");
  return o;}},
/* 7 反応速度と係数比 */
{d:44,caps:[[0,"反応式の係数が違えば、物質ごとに、変化する速さも違います。アンモニアの合成で、考えましょう。"],[10,"窒素 1個が減る間に、水素は 3個減り、アンモニアは 2個、増えます。"],[20,"窒素の減る速さが、0.10 モル毎リットル毎秒なら、水素は 0.30、アンモニアは 0.20 です。"],[32,"物質ごとの反応速度の比は、反応式の係数の比に、等しくなります。"]],
 svg:function(){var o="",R=[["N₂ の減る速さ",120,"0.10",BL13,12],["H₂ の減る速さ",360,"0.30",TL13,16],["NH₃ の増える速さ",240,"0.20",OR13,20]];
  o+=tt(400,56,"N₂ + 3H₂ → 2NH₃",.6,22,"hv")+tt(220,88,"[mol/(L·s)]",.8,12,"cl","start");
  R.forEach(function(r,i){var y=118+i*50,t=r[4];o+=tt(24,y+5,r[0],t,14.5,"nm","start")+G(t+.4,'<rect x="220" y="'+(y-15)+'" width="'+r[1]+'" height="30" rx="6" style="fill:'+r[3]+';fill-opacity:.78;stroke:var(--ink);stroke-width:1.6"/>')+tt(220+r[1]+10,y+6,r[2],t+.8,16,"hv","start");});
  o+=cd10(24,250,752,66,32)+tt(400,292,"v(N₂) : v(H₂) : v(NH₃) = 1 : 3 : 2",32.2,20,"hv");
  return o;}},
/* 8 まとめ */
{d:40,caps:[[0,"第15回のまとめです。"],[4,"反応速度は、単位時間あたりの、濃度の変化量です。"],[12,"速さを決めるのは、濃度、温度、触媒です。濃度と温度が高いほど、また、触媒があるほど、速くなります。"],[22,"反応が起こるには、活性化エネルギー以上のエネルギーが必要で、触媒は、これを小さくします。"],[32,"物質ごとの反応速度の比は、反応式の係数の比に、等しくなります。"]],
 svg:function(){var R=[["反応速度","単位時間あたりの濃度の変化量 [mol/(L·s)]",4],["速さを決める要因","濃度 ・ 温度 ・ 触媒",12],["活性化エネルギー","越える山の高さ ・ 触媒で小さくなる",22],["速さの比","= 反応式の係数の比",32]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"反応は 衝突 + Eₐ 以上のエネルギー",34,14,OR13);return o;}}
];
addHd2(R15,1,[[0,50,"反応速度とは"]]);addHd2(R15,2,[[0,46,"平均の反応速度"]]);addHd2(R15,3,[[0,46,"濃度と衝突"]]);addHd2(R15,4,[[0,48,"活性化エネルギー"]]);addHd2(R15,5,[[0,50,"温度の影響"]]);addHd2(R15,6,[[0,50,"触媒"]]);addHd2(R15,7,[[0,44,"反応速度と係数比"]]);addHd2(R15,8,[[0,40,"まとめ"]]);
askAdd(R15,askT({"q": "2H₂O₂ → 2H₂O + O₂ で、H₂O₂ の濃度が 60 秒間で 0.50 から 0.38 mol/L に減った。|H₂O₂ の分解速度と、O₂ の生成速度は何 mol/(L・s) か。", "ans": "2.0×10⁻³・1.0×10⁻³", "ac": "答えは、過酸化水素の分解速度が 2.0×10⁻³、酸素の生成速度が 1.0×10⁻³ mol/(L・s) です。減った濃度 0.12 を 60 秒で割ります。酸素は係数が半分なので、速さも半分です。", "g": ["Δ[H₂O₂] = 0.50 − 0.38 = 0.12 mol/L", "Δt = 60 s"], "s": ["v(H₂O₂) = 0.12 / 60 = 2.0×10⁻³ mol/(L・s)", "係数の比 H₂O₂ : O₂ = 2 : 1", "v(O₂) = 2.0×10⁻³ / 2 = 1.0×10⁻³", "→ 2.0×10⁻³ ・ 1.0×10⁻³ mol/(L・s)"], "think": 12}),8);
INSX(15,R15,6,EXR(36,[[0,"温度と反応速度の例題です。温度を 10 K 上げるごとに、反応速度が 2倍になる反応があります。20 ℃ から 50 ℃ にすると、反応速度は、何倍になるでしょうか。"],[12,"温度差は 30 K です。10 K が、3回分です。"],[18,"2倍が 3回なので、2 × 2 × 2 = 8倍です。"],[28,"2 × 3 = 6倍、と足し算にしないように注意しましょう。"]],
 "温度を上げたときの速さ",["温度を 10 K 上げるごとに反応速度が 2 倍になる反応がある。","20 ℃ から 50 ℃ にすると、反応速度は何倍になるか。"],
 [[12,"50 − 20 = 30 K → 10 K が 3 回"],[18,"2 × 2 × 2 = 2³ = 8 倍"]],
 [22,"8 倍"],[28,"✕ 2 × 3 = 6 倍としない(かけ算)"]),"例題 温度と速さ","10 K で 2 倍の反応: 30 K 上げると 2³ = 8 倍。");
INSX(15,R15,3,EXR(40,[[0,"平均の反応速度を、計算してみましょう。過酸化水素の濃度が、60 秒で、0.50 mol/L から、0.30 mol/L に減りました。この間の、平均の分解速度は、いくらでしょうか。"],[12,"反応速度は、濃度の変化量を、かかった時間で割ります。"],[20,"0.50 − 0.30 = 0.20 を、60 で割って、約 3.3 × 10⁻³ mol/(L·s) です。"],[32,"減る物質では、変化量の、大きさで考えます。"]],
 "平均の反応速度",["H₂O₂ の濃度が 60 秒で 0.50 mol/L から 0.30 mol/L に減った。","この間の平均の分解速度は何 mol/(L·s) か。"],
 [[12,"速度 v は、濃度の変化量を 時間で割る"],[20,{f:["v =","0.50 − 0.30","60","≒ 3.3×10⁻³ mol/(L·s)"]}]],
 [26,"3.3×10⁻³ mol/(L·s)"],[32,"減る物質は、変化量の大きさで考える"]),"例題 平均の反応速度","H₂O₂ 0.50 → 0.30 mol/L(60 秒): v = 0.20/60 ≒ 3.3×10⁻³ mol/(L·s)。");

/* 活性錯体: H₂ + I₂ → 2HI で、山の頂上の粒子の姿を見る */
function at15(x,y,el,t,cls){var H=el==="H",r=H?10:16;return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(H?"#EEF3F8":"#8E6AD6")+';stroke:#0F1B33;stroke-width:1.6"/><text x="'+x+'" y="'+(y+(H?4.5:5.5))+'" text-anchor="middle" style="font:800 '+(H?12:15)+'px var(--sans);fill:'+(H?"#1F2D3A":"#FFFFFF")+'">'+el+'</text>');}
function bd15(x1,y1,x2,y2,t,dash,col){return G(t,'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(col||"var(--ink)")+';stroke-width:3.2;stroke-linecap:round'+(dash?';stroke-dasharray:4 5':'')+'"/>');}
var R15AC={d:52,caps:[[0,"山の頂上、活性化状態では、反応する粒子は、どんな姿になっているのでしょうか。水素とヨウ素から、ヨウ化水素ができる反応で、見てみましょう。"],[8,"水素分子とヨウ素分子が、活性化エネルギー以上のエネルギーをもって、衝突します。"],[16,"頂上では、H−H と I−I の結合が切れかけ、同時に、H−I の結合ができかけています。この、エネルギーが高く、とても不安定な粒子の集まりを、活性錯体といいます。"],[32,"活性錯体は、ほんの一瞬しか存在しません。結合の組みかえが終わると、ヨウ化水素の分子が 2つできます。"],[42,"活性化エネルギーは、反応物が、活性錯体になるために必要なエネルギーです。"]],
 svg:function(){var o="",X=610;
  o+=hill15(false,.4);
  o+=G(16,'<circle cx="250" cy="74" r="10" style="fill:none;stroke:#FFD166;stroke-width:3"/><path d="M264 76 C330 120 420 176 '+(X-66)+' 196" style="fill:none;stroke:#FFD166;stroke-width:2;stroke-dasharray:5 4"/>')+tc12(300,98,"活性錯体",16.4,14,"#FFD166","start");
  o+=G(8,'<circle cx="112" cy="196" r="9" style="fill:none;stroke:'+OR13+';stroke-width:2.6"/>')+G(32,'<circle cx="400" cy="236" r="9" style="fill:none;stroke:'+TL13+';stroke-width:2.6"/>');
  /* 右: 3 段階の粒子の姿 */
  o+=G(.6,'<rect x="'+(X-110)+'" y="46" width="290" height="284" rx="14" class="card"/>');
  /* 反応物 */
  o+=bd15(X-62,92,X-62,124,8)+at15(X-62,92,"H",8)+at15(X-62,124,"H",8)+tc12(X-2,112,"+",8.2,20,INK13)+bd15(X+56,86,X+56,130,8)+at15(X+56,86,"I",8)+at15(X+56,130,"I",8)+tc12(X+130,112,"H₂ + I₂",8.4,13,"var(--muted)");
  o+=G(16,ar11(X,148,X,166,"var(--muted)",16,2.4));
  /* 活性錯体: 古い結合(切れかけ)と新しい結合(できかけ)を点線で */
  o+=G(16,'<rect x="'+(X-62)+'" y="170" width="140" height="78" rx="12" style="fill:#FFD166;fill-opacity:.12;stroke:#FFD166;stroke-width:1.6"/>');
  o+=bd15(X-30,190,X-30,228,16.4,true,"var(--muted)")+bd15(X+46,186,X+46,232,16.4,true,"var(--muted)")+bd15(X-30,190,X+46,186,17.4,true,"#FFD166")+bd15(X-30,228,X+46,232,17.4,true,"#FFD166");
  o+=at15(X-30,190,"H",16)+at15(X-30,228,"H",16)+at15(X+46,186,"I",16)+at15(X+46,232,"I",16)+tc12(X+96,180,"‡",16.6,20,"#FFD166","start");
  o+=tc12(X+130,214,"活性錯体",17,13,"#FFD166");
  o+=G(20,tc12(X-68,212,"切れかけ",20,10.5,"var(--muted)","end"))+G(21,tc12(X+8,262,"できかけ",21,10.5,"#FFD166"));
  o+=G(32,ar11(X,268,X,282,"var(--muted)",32,2.4));
  /* 生成物 */
  o+=bd15(X-74,306,X-38,306,32)+at15(X-74,306,"H",32)+at15(X-38,306,"I",32)+bd15(X+20,306,X+56,306,32.3)+at15(X+20,306,"H",32.3)+at15(X+56,306,"I",32.3)+tc12(X+130,310,"2HI",32.5,13,"var(--muted)");
  return o;}};
(function(){var i=-1;R15.forEach(function(sc,k){if(i<0&&sc.caps&&sc.caps.some(function(c){return /この山の高さを、活性化エネルギー/.test(c[1]);}))i=k;});
 if(i>=0)INSX(15,R15,i+1,R15AC,"活性錯体","活性化状態(遷移状態)にある粒子の集まり。古い結合が切れかけ、新しい結合ができかけた、エネルギーの高い不安定な状態。");})();
/* ========== 理論化学 第16回 反応速度式と速度定数【発展】 ========== */
/* 上つき文字つきの式(tspan)。parts: 文字列 or [上つき] */
function sp16(parts){var o="",up=false;parts.forEach(function(p){if(typeof p==="string"){o+=up?'<tspan dy="9">'+p+'</tspan>':p;up=false;}else{o+='<tspan dy="-9" style="font-size:64%">'+p[0]+'</tspan>';up=true;}});return o;}
var R16=[
{d:6,caps:[[0,"理論化学の第16回は、反応速度式と速度定数です。反応速度を、濃度の式で表します。"]],svg:title1("反応速度式 ・ 速度定数 ・ 反応次数")},
/* 1 反応速度式 */
{d:46,caps:[[0,"第15回では、濃度が大きいほど、反応が速いことを学びました。ここでは、この関係を式で表します。"],[12,"A と B が反応するとき、反応速度は、濃度の累乗に比例します。この式を、反応速度式といいます。"],[26,"比例定数 k を、速度定数といいます。a と b は、反応次数です。"],[36,"反応次数は、反応式の係数と一致するとは限りません。実験で決めます。"]],
 svg:function(){var o="";
  o+=ko(12,tt(400,88,"濃度が大きい → 衝突が増える → 反応速度が大きい",.6,22,"nm")+tt(400,118,"(第15回)",1,15,"cl"));
  o+=tt(400,96,sp16(["v = k[A]",["a"],"[B]",["b"]]),12.6,42,"hv");
  o+=cd10(24,134,236,92,16)+tt(142,168,"v",16.2,20,"hv")+tt(142,198,"反応速度",16.4,15,"nm")+tt(142,218,"mol/(L·s)",16.6,12.5,"cl");
  o+=cd10(282,134,236,92,26)+tt(400,168,"k",26.2,20,"hv")+tt(400,198,"速度定数",26.4,15,"nm")+tt(400,218,"反応ごとの定数",26.6,12.5,"cl");
  o+=cd10(540,134,236,92,28)+tt(658,168,"a ・ b",28.2,20,"hv")+tt(658,198,"反応次数",28.4,15,"nm")+tt(658,218,"実験で決める",28.6,12.5,"cl");
  o+=ar11(142,128,142,110,TL13,16.8,2.4)+ar11(400,128,400,110,OR13,26.8,2.4)+ar11(658,128,658,110,BL13,28.8,2.4);
  o+=pill13(150,262,500,"反応次数 は、係数とは 一致するとは限らない",36,15,RD13);
  return o;}},
/* 2 1次反応(H₂O₂) */
{d:52,caps:[[0,"第15回の、過酸化水素の分解で、確かめてみましょう。"],[8,"区間ごとの平均の反応速度と、その区間の平均の濃度を、並べます。"],[20,"速度を濃度で割ると、どの区間でも、およそ 0.05 になります。"],[32,"つまり、反応速度は、濃度に比例しています。v = k[H₂O₂] と表せます。"],[42,"濃度の 1 乗に比例する反応を、1 次反応といいます。速度定数は、k ≒ 0.05 /s です。"]],
 svg:function(){var o="",R=[["0〜10 s","0.805","0.039","0.048",10],["10〜20 s","0.490","0.024","0.049",12],["20〜30 s","0.295","0.015","0.051",14],["30〜40 s","0.180","0.008","0.044",16]],i;
  o+=tt(24,60,"2H₂O₂ → 2H₂O + O₂",.4,16,"hv","start");
  o+=tt(24,92,"区間",.6,12.5,"cl","start")+tt(122,92,"平均の濃度 [mol/L]",.6,12.5,"cl","start")+tt(276,92,"平均の反応速度 [mol/(L·s)]",.6,12.5,"cl","start")+tt(480,92,"v ÷ 濃度 [/s]",.6,12.5,"cl","start");
  o+=G(20,'<rect x="466" y="98" width="106" height="208" rx="10" style="fill:rgb(232,121,59);fill-opacity:.13;stroke:rgb(232,121,59);stroke-opacity:.8;stroke-width:1.4"/>');
  R.forEach(function(r,k){var y=130+k*46,t=r[4]-1;
   o+=G(t+.2,'<path d="M24 '+(y+18)+' H572" style="stroke:var(--line);stroke-width:1.2"/>')+tt(24,y+4,r[0],t+.4,16,"nm","start")+tt(122,y+4,r[1],t+.8,16,"nm","start")+tt(276,y+4,r[2],t+1.2,16,"nm","start")+tt(480,y+4,r[3],20+k*.6,17,"hv","start");});
  o+=tt(519,298,"ほぼ一定",21,14,"hv");
  o+=cd10(590,60,186,246,32)+tt(683,98,"反応速度は",32.2,14,"nm")+tt(683,120,"濃度に比例",32.4,14,"nm")+tt(683,168,sp16(["v = k[H₂O₂]"]),32.8,18,"hv")+tt(683,208,"濃度の 1 乗",42,14,"nm")+tt(683,232,"→ 1 次反応",42.2,16,"hv")+tt(683,274,"k ≒ 0.05 /s",43,17,"hv");
  return o;}},
/* 3 速度定数 k */
{d:46,caps:[[0,"速度定数 k は、反応ごとに決まった値です。"],[8,"濃度が変わっても、k は変わりません。濃度が 2 倍になれば、v が 2 倍になるだけです。"],[20,"k が変わるのは、温度が変わったときと、触媒を加えたときです。温度が高いほど、また活性化エネルギーが小さいほど、k は大きくなります。"],[34,"k の単位は、反応次数で変わります。1 次反応では /s、2 次反応では L/(mol·s) です。"]],
 svg:function(){var o="";
  o+=cd10(24,44,372,128,.4)+tt(210,72,"濃度を変えても k は一定",.6,15,"hv");
  o+=tt(40,106,"[A] = 0.20",9,14,"nm","start")+G(9.4,'<rect x="150" y="92" width="80" height="20" rx="4" style="fill:'+TL13+';fill-opacity:.78;stroke:var(--ink);stroke-width:1.4"/>')+tt(240,108,"v = k × 0.20",9.8,14,"nm","start");
  o+=tt(40,142,"[A] = 0.40",12,14,"nm","start")+G(12.4,'<rect x="150" y="128" width="160" height="20" rx="4" style="fill:'+TL13+';fill-opacity:.78;stroke:var(--ink);stroke-width:1.4"/>')+tt(320,144,"2 倍",12.8,14,"hv","start");
  o+=cd10(404,44,372,128,20)+tt(590,72,"k が変わるとき",20.2,15,"hv");
  o+=tt(424,106,"温度が高い",22,14,"nm","start")+tt(560,106,"→ k が大きい",22.3,14,"hv","start")+tt(424,134,"触媒を加える",25,14,"nm","start")+tt(560,134,"→ k が大きい",25.3,14,"hv","start")+tt(424,160,"Eₐ が小さい",28,14,"nm","start")+tt(560,160,"→ k が大きい",28.3,14,"hv","start");
  o+=cd10(24,184,752,130,34)+tt(40,212,"反応次数",34.2,13,"cl","start")+tt(230,212,"反応速度式",34.2,13,"cl","start")+tt(520,212,"k の単位",34.2,13,"cl","start");
  o+=G(34.6,'<path d="M40 220 H760" style="stroke:var(--line);stroke-width:1.4"/>');
  o+=tt(40,254,"1 次反応",36,17,"nm","start")+tt(230,254,sp16(["v = k[A]"]),36.2,17,"hv","start")+tt(520,254,"/s",36.4,17,"hv","start");
  o+=tt(40,292,"2 次反応",38,17,"nm","start")+tt(230,292,sp16(["v = k[A]",["2"]]),38.2,17,"hv","start")+tt(520,292,"L/(mol·s)",38.4,17,"hv","start");
  return o;}},
/* 4 2次反応 */
{d:46,caps:[[0,"濃度の 2 乗に比例する反応を、2 次反応といいます。ヨウ化水素の分解で、見てみましょう。"],[10,"2HI → H₂ + I₂ の反応速度は、v = k[HI]² です。"],[20,"HI の濃度が 2 倍になると、反応速度は、2² で 4 倍になります。"],[30,"3 倍になれば、3² で 9 倍です。濃度の変化は、次数のぶんだけ、反応速度に効きます。"]],
 svg:function(){var o="",B=[["濃度 c",44,"× 1",1,18],["濃度 2c",164,"× 4",4,22],["濃度 3c",364,"× 9",9,30]],i;
  o+=tt(400,66,"2HI → H₂ + I₂",.6,20,"hv")+tt(400,106,sp16(["v = k[HI]",["2"]]),10,26,"hv");
  o+=tt(24,152,"濃度",12,12.5,"cl","start")+tt(190,152,"反応速度",12,12.5,"cl","start");
  B.forEach(function(b,k){var y=190+k*46,t=b[4]-2;
   o+=tt(24,y+6,b[0],t,17,"nm","start")+G(t+.4,'<rect x="190" y="'+(y-15)+'" width="'+(b[1]*1.35)+'" height="30" rx="6" style="fill:'+[TL13,OR13,RD13][k]+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.6"/>')+tt(190+b[1]*1.35+12,y+7,b[2],t+.8,19,"hv","start");});
  return o;}},
/* 5 初速度法 */
{d:56,caps:[[0,"反応次数は、反応式からは決まりません。濃度を変えて、反応速度を測り、実験で決めます。"],[10,"A + B → 生成物 の反応で、3 回の実験をしました。"],[18,"実験 1 と 2 を比べます。B は同じで、A だけが 2 倍です。反応速度も 2 倍なので、A について 1 次です。"],[32,"実験 1 と 3 を比べます。A は同じで、B だけが 2 倍です。反応速度は 4 倍なので、B について 2 次です。"],[46,"よって、反応速度式は、v = k[A][B]² です。"]],
 svg:function(){var o="",R=[["1","0.10","0.10","2.0 × 10⁻³",10],["2","0.20","0.10","4.0 × 10⁻³",12],["3","0.10","0.20","8.0 × 10⁻³",14]];
  o+=tt(24,60,"A + B → 生成物",.4,17,"hv","start");
  o+=tt(24,96,"実験",.6,12.5,"cl","start")+tt(92,96,"[A] [mol/L]",.6,12.5,"cl","start")+tt(204,96,"[B] [mol/L]",.6,12.5,"cl","start")+tt(316,96,"v [mol/(L·s)]",.6,12.5,"cl","start");
  R.forEach(function(r,k){var y=134+k*46,t=r[4]-1;
   o+=G(t,'<path d="M24 '+(y+18)+' H470" style="stroke:var(--line);stroke-width:1.2"/>')+tt(24,y+4,r[0],t+.2,17,"nm","start")+tt(92,y+4,r[1],t+.4,17,"nm","start")+tt(204,y+4,r[2],t+.6,17,"nm","start")+tt(316,y+4,r[3],t+.8,17,"nm","start");});
  o+=ko(32,G(18,'<rect x="84" y="116" width="100" height="74" rx="8" style="fill:none;stroke:'+OR13+';stroke-width:2.6"/>')+G(19,'<rect x="196" y="116" width="100" height="74" rx="8" style="fill:none;stroke:'+TL13+';stroke-width:2.2;stroke-dasharray:5 4"/>'));
  o+=G(32,'<rect x="196" y="116" width="100" height="120" rx="8" style="fill:none;stroke:'+BL13+';stroke-width:2.6"/>');
  o+=cd10(490,60,286,104,18)+tt(506,88,"実験 1 と 2",18.2,14,"hv","start")+tt(506,114,"[A] が 2 倍 → v が 2 倍",18.6,14.5,"nm","start")+tt(506,142,"→ A について 1 次",26,16,"hv","start");
  o+=cd10(490,176,286,104,32)+tt(506,204,"実験 1 と 3",32.2,14,"hv","start")+tt(506,230,"[B] が 2 倍 → v が 4 倍",32.6,14.5,"nm","start")+tt(506,258,"→ B について 2 次",40,16,"hv","start");
  o+=pill13(150,296,500,"",46,15,OR13)+tt(400,316,sp16(["v = k[A][B]",["2"]]),46.4,22,"hv");
  return o;}},
/* 6 k を求める */
{d:44,caps:[[0,"反応速度式が決まれば、速度定数 k が求まります。実験 1 の値を、代入しましょう。"],[10,"v = k[A][B]² に、[A] = 0.10 mol/L、[B] = 0.10 mol/L、v = 2.0 × 10⁻³ mol/(L·s) を代入します。"],[22,"k = 2.0 × 10⁻³ ÷ (0.10 × 0.10²) = 2.0 です。"],[32,"単位は、反応速度の単位から、逆算して求めます。L²/(mol²·s) になります。"]],
 svg:function(){var o="";
  o+=tt(40,70,sp16(["v = k[A][B]",["2"]]),.6,22,"hv","start");
  o+=G(10,tc12(40,118,"",10,18,INK13))+tt(40,118,sp16(["2.0 × 10⁻³ = k × 0.10 × (0.10)",["2"]]),10.4,20,"nm","start");
  o+=G(22,fe12(40,184,"k =","2.0 × 10⁻³","0.10 × (0.10)²",22,20,"var(--ink)"))+tt(392,192,"= 2.0",23,22,"hv","start");
  o+=cd10(24,224,752,84,32)+tt(40,256,"k の単位",32.2,14,"cl","start")+G(33,fe12(150,264,"","mol/(L·s)","(mol/L)³",33,16,"var(--ink)"))+tt(300,272,"=",33.4,18,"nm","start")+tt(330,272,"L²/(mol²·s)",34,20,"hv","start");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第16回のまとめです。"],[4,"反応速度は、濃度の累乗に比例します。この式を、反応速度式といいます。"],[13,"比例定数 k は速度定数で、温度や触媒で変わりますが、濃度では変わりません。"],[23,"反応次数は、反応式の係数とは限らず、濃度を変えた実験で決めます。"],[32,"濃度を 2 倍にして、速度が 2 倍なら 1 次、4 倍なら 2 次です。"]],
 svg:function(){var R=[["反応速度式",sp16(["v = k[A]",["a"],"[B]",["b"]]),4],["速度定数 k","温度・触媒で変わる ・ 濃度では変わらない",13],["反応次数","係数とは限らない ・ 実験で決める",23],["次数の見分け","濃度 2 倍 → 速度 2 倍: 1 次 ・ 4 倍: 2 次",32]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,i?13.5:17,i?"cl":"hv","start");});
  o+=pill13(150,298,500,"反応速度は、濃度の累乗に比例する",34,14,OR13);return o;}}
];
addHd2(R16,1,[[0,46,"反応速度式"]]);addHd2(R16,2,[[0,52,"1 次反応"]]);addHd2(R16,3,[[0,46,"速度定数"]]);addHd2(R16,4,[[0,46,"2 次反応"]]);addHd2(R16,5,[[0,56,"反応次数の決め方"]]);addHd2(R16,6,[[0,44,"速度定数の計算"]]);addHd2(R16,7,[[0,40,"まとめ"]]);
askAdd(R16,askT({"q": "A + B → C で、[A] を 2 倍にすると v は 4 倍、[B] を 2 倍にすると v は 2 倍になった。|速度式を書け。[A]・[B] をともに 3 倍にすると v は何倍か。", "ans": "v = k[A]²[B]・27 倍", "ac": "答えは、v イコール k A の2乗 B、27倍です。A を2倍で4倍なので A について2次、B を2倍で2倍なので B について1次です。両方3倍なら、3の2乗かける3で27倍です。", "g": ["[A] 2 倍 → v 4 倍", "[B] 2 倍 → v 2 倍"], "s": ["4 = 2² → [A] について 2 次", "2 = 2¹ → [B] について 1 次", "v = k[A]²[B] → 3² × 3 = 27", "→ v = k[A]²[B] ・ 27 倍"], "think": 12}),7);
/* ========== 理論化学 第17回 化学平衡とルシャトリエの原理 ========== */
var R17=[
{d:6,caps:[[0,"理論化学の第17回は、化学平衡とルシャトリエの原理です。"]],svg:title1("可逆反応 ・ 平衡状態 ・ 平衡移動")},
/* 1 平衡状態 */
{d:54,caps:[[0,"二酸化窒素 NO₂ は赤褐色、四酸化二窒素 N₂O₄ は無色の気体です。この 2 つは、どちらの向きにも反応します。"],[10,"右向きの反応を正反応、左向きの反応を逆反応といいます。どちらにも進む反応を、可逆反応といいます。"],[22,"N₂O₄ だけを入れると、はじめは正反応だけが進みます。NO₂ が増えると、逆反応も起こり始めます。"],[34,"正反応の速さ v₁ は、N₂O₄ が減って小さくなります。逆反応の速さ v₂ は、NO₂ が増えて大きくなります。"],[44,"やがて v₁ と v₂ が等しくなります。この状態を、平衡状態といいます。"]],
 svg:function(){var o="";
  o+=tt(400,56,"N₂O₄ ⇌ 2NO₂",.5,26,"hv")+tt(400,84,"(無色)　　(赤褐色)",.9,13,"cl");
  o+=G(22,'<path d="M70 112 V300 H400" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(40,200,"速さ",22.2,13,"cl")+tt(400,320,"時間",22.2,13,"cl","end");
  o+=G(34,'<path d="M70 124 C150 200,240 212,380 212" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>')+tt(120,114,"v₁ 正反応",34.4,15,"hv","start");
  o+=G(36,'<path d="M70 296 C150 230,240 216,380 216" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>')+tt(120,292,"v₂ 逆反応",36.4,15,"hv","start");
  o+=G(44,'<path d="M300 214 H396" style="fill:none;stroke:'+RD13+';stroke-width:2.2;stroke-dasharray:6 5"/>')+tt(348,196,"v₁ = v₂",44.4,15,"hv");
  o+=cd10(430,112,346,60,10)+tt(446,138,"正反応",10.2,14,"nm","start")+tt(446,160,"N₂O₄ → 2NO₂",10.4,15,"hv","start");
  o+=cd10(430,180,346,60,10.6)+tt(446,206,"逆反応",10.8,14,"nm","start")+tt(446,228,"2NO₂ → N₂O₄",11,15,"hv","start");
  o+=cd10(430,248,346,56,44)+tt(603,284,"v₁ = v₂ → 平衡状態",44.4,19,"hv");
  return o;}},
/* 2 平衡状態の特徴 */
{d:50,caps:[[0,"平衡状態では、反応が止まっているのではありません。正反応と逆反応が、同じ速さで進み続けています。"],[12,"このような状態を、動的平衡といいます。見かけ上は、変化が止まって見えます。"],[24,"物質の濃度は、一定になります。ただし、濃度が等しくなるわけではありません。"],[36,"また、N₂O₄ から始めても、NO₂ から始めても、同じ温度なら、同じ平衡状態になります。"]],
 svg:function(){var R=[["動的平衡","正反応と逆反応が同じ速さで進み続けている",12,TL13],["濃度は一定","変化して見えない ・ 濃度が等しいとは限らない",24,OR13],["どちら側からでも","N₂O₄ から始めても NO₂ から始めても、同じ平衡",36,BL13]],o="";
  R.forEach(function(r,i){var y=46+i*92;o+=cardR(24,y,752,80,r[2]-10)+G(r[2]-10,'<rect x="24" y="'+y+'" width="10" height="80" rx="4" style="fill:'+r[3]+'"/>')+tt(56,y+36,r[0],r[2]-9.6,22,"hv","start")+tt(56,y+64,r[1],r[2]-9.2,15,"nm","start");});
  return o;}},
/* 3 ルシャトリエ */
{d:46,caps:[[0,"平衡状態にある反応の条件を変えると、平衡の位置が変わります。これを、平衡移動といいます。"],[12,"このとき、変化をやわらげる向きに、平衡が移動します。これを、ルシャトリエの原理といいます。"],[24,"条件は、濃度、圧力、温度の 3 つです。それぞれ、どちらに動くかを見ていきましょう。"]],
 svg:function(){var o="";
  o+=cardR(24,44,752,74,12)+tt(400,76,"条件を変える → その変化をやわらげる向きに",12.4,21,"hv")+tt(400,104,"平衡が移動する (ルシャトリエの原理)",12.8,21,"hv");
  var C=[["濃度","増やした物質を 減らす向き",TL13],["圧力","加圧 → 分子の数が 減る向き",OR13],["温度","加熱 → 吸熱の向き",RD13]];
  C.forEach(function(c,i){var x=24+i*254,t=24+i*3;o+=cd10(x,140,244,164,t)+G(t,'<rect x="'+x+'" y="140" width="244" height="10" rx="4" style="fill:'+c[2]+'"/>')+tt(x+122,194,c[0],t+.4,28,"hv")+tt(x+122,244,c[1],t+.8,14.5,"nm");});
  return o;}},
/* 4 濃度 */
{d:52,caps:[[0,"まず濃度です。N₂O₄ ⇌ 2NO₂ で、N₂O₄ を加えると、N₂O₄ が減る向き、つまり右に平衡が移動します。"],[14,"NO₂ を加えると、NO₂ が減る向き、つまり左に移動します。"],[26,"取り除く場合は、その逆です。N₂O₄ を取り除くと左へ、NO₂ を取り除くと右へ移動します。"],[40,"増やした物質は減る向きへ、減らした物質は増える向きへ、と覚えましょう。"]],
 svg:function(){var R=[["N₂O₄ を 加える","右 →","N₂O₄ が減る向き",12,TL13],["NO₂ を 加える","← 左","NO₂ が減る向き",20,OR13],["N₂O₄ を 取り除く","← 左","N₂O₄ が増える向き",28,BL13],["NO₂ を 取り除く","右 →","NO₂ が増える向き",34,RD13]],o="";
  o+=tt(400,52,"N₂O₄ ⇌ 2NO₂",.4,22,"hv");
  R.forEach(function(r,i){var y=76+i*60,t=r[3]-10;o+=cardR(24,y,752,50,t)+G(t,'<rect x="24" y="'+y+'" width="8" height="50" rx="4" style="fill:'+r[4]+'"/>')+tt(48,y+32,r[0],t+.3,19,"nm","start")+tt(330,y+33,r[1],t+.6,22,"hv","start")+tt(480,y+32,r[2],t+.9,17,"nm","start");});
  return o;}},
/* 5 圧力 */
{d:62,caps:[[0,"次に圧力です。N₂ + 3H₂ ⇌ 2NH₃ では、左辺の気体の分子の数は 4、右辺は 2 です。"],[14,"圧力を高くすると、分子の数が減る向き、つまり右に平衡が移動します。"],[26,"圧力を低くすると、分子の数が増える向き、つまり左に移動します。"],[38,"H₂ + I₂ ⇌ 2HI のように、両辺の分子の数が同じ反応では、圧力を変えても、平衡は移動しません。"],[52,"圧力の影響は、気体の分子の数だけで決まります。固体や液体の数は、数えません。"]],
 svg:function(){var o="",i,k;
  o+=tt(400,50,"N₂ + 3H₂ ⇌ 2NH₃",.4,22,"hv");
  o+=cd10(24,66,300,120,1)+tt(174,90,"左辺: 4 個",1.4,15,"nm");
  for(i=0;i<4;i++)o+=dotc(70+i*60,134,i?14:18,i?"#8FB0F5":"#6C8EE0",2+i*.3);
  o+=cd10(476,66,300,120,3)+tt(626,90,"右辺: 2 個",3.4,15,"nm");
  for(i=0;i<2;i++)o+=dotc(560+i*100,134,20,"#7FD6B2",4+i*.3);
  o+=ar11(340,126,460,126,OR13,14,4)+tt(400,112,"加圧",14.2,15,"hv")+ar11(460,152,340,152,TL13,26,4)+tt(400,176,"減圧",26.2,15,"hv");
  o+=cd10(24,204,372,100,38)+tt(210,230,"H₂ + I₂ ⇌ 2HI",38.2,17,"hv")+tt(210,258,"左辺 2 個 = 右辺 2 個",38.6,15,"nm")+tt(210,288,"圧力を変えても 移動しない",39,16,"hv");
  o+=cd10(404,204,372,100,52)+tt(590,238,"数えるのは 気体だけ",52.2,17,"hv")+tt(590,272,"固体・液体は数えない",52.6,15,"nm");
  return o;}},
/* 6 温度 */
{d:56,caps:[[0,"最後に温度です。温度を上げると、熱を吸収する向き、つまり吸熱の向きに平衡が移動します。"],[12,"N₂ + 3H₂ ⇌ 2NH₃ の正反応は、発熱反応です。熱化学方程式で、ΔH は −92 kJ です。"],[24,"加熱すると吸熱の向き、つまり左へ移動します。冷却すると発熱の向き、つまり右へ移動します。"],[38,"N₂O₄ ⇌ 2NO₂ の正反応は吸熱反応です。加熱すると右へ移動し、赤褐色が濃くなります。"],[48,"冷却すると左へ移動し、色はうすくなります。"]],
 svg:function(){var o="";
  o+=cd10(24,44,372,262,.4)+tt(210,72,"N₂ + 3H₂ ⇌ 2NH₃",.6,17,"hv")+tt(210,96,"正反応は 発熱 (ΔH = −92 kJ)",12.2,14,"nm");
  o+=cardR(60,120,300,42,14)+tt(210,148,"加熱 → 左へ (吸熱の向き)",24.2,16,"hv");
  o+=cardR(60,176,300,42,16)+tt(210,204,"冷却 → 右へ (発熱の向き)",26.2,16,"hv");
  o+=tt(210,258,"低温ほど NH₃ が 多くできる",27,15,"nm");
  o+=cd10(404,44,372,262,38)+tt(590,72,"N₂O₄ ⇌ 2NO₂",38.2,17,"hv")+tt(590,96,"正反応は 吸熱 (ΔH = +57 kJ)",38.4,14,"nm");
  o+=G(38.6,'<rect x="440" y="124" width="140" height="70" rx="8" style="fill:#C8A27A;fill-opacity:.35;stroke:var(--ink);stroke-width:1.4"/>')+tt(510,164,"常温",38.8,15,"nm");
  o+=G(40,'<rect x="600" y="124" width="140" height="70" rx="8" style="fill:#B3501F;fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/>')+tt(670,164,"加熱",40.2,15,"nm")+ar11(585,160,597,160,RD13,40,3);
  o+=tt(590,234,"加熱 → 右へ → 赤褐色が濃い",40.6,15,"hv")+tt(590,266,"冷却 → 左へ → 色がうすい",48.4,15,"nm");
  return o;}},
/* 7 触媒 */
{d:42,caps:[[0,"触媒を加えるとどうなるでしょうか。触媒は、正反応と逆反応の速さを、同じだけ大きくします。"],[12,"そのため、平衡に達するまでの時間は短くなりますが、平衡の位置は変わりません。"],[26,"平衡が移動しないので、生成物の量は増えません。"]],
 svg:function(){var o="";
  o+=G(.4,'<path d="M80 54 V300 H500" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(48,178,"生成物",.6,13,"cl")+tt(500,322,"時間",.6,13,"cl","end");
  o+=G(8,'<path d="M80 300 C240 290,380 170,490 150" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>')+tt(300,260,"触媒なし",8.4,14,"hv","start");
  o+=G(14,'<path d="M80 300 C120 210,200 154,490 150" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>')+tt(146,174,"触媒あり",14.4,14,"hv","end");
  o+=G(26,'<path d="M80 150 H496" style="fill:none;stroke:'+RD13+';stroke-width:2;stroke-dasharray:6 5"/>')+tt(300,138,"到達する量は同じ",26.4,14,"hv");
  o+=cd10(530,70,246,110,12)+tt(653,102,"到達する時間",12.2,14,"nm")+tt(653,136,"短くなる",12.6,22,"hv");
  o+=cd10(530,196,246,110,26)+tt(653,228,"平衡の位置",26.2,14,"nm")+tt(653,262,"変わらない",26.6,22,"hv");
  return o;}},
/* 8 まとめ */
{d:42,caps:[[0,"第17回のまとめです。"],[4,"正反応と逆反応の速さが等しくなった状態が、平衡状態です。"],[12,"条件を変えると、その変化をやわらげる向きに、平衡が移動します。"],[22,"濃度は、増やした物質が減る向き。圧力は、分子の数が減る向き。温度は、吸熱の向きです。"],[34,"触媒は、平衡の位置を変えません。"]],
 svg:function(){var R=[["平衡状態","v₁ = v₂ ・ 動的平衡 ・ 濃度は一定",4],["ルシャトリエの原理","変化をやわらげる向きに平衡が移動",12],["濃度 ・ 圧力 ・ 温度","増やした物質が減る向き ・ 分子数が減る向き ・ 吸熱の向き",22],["触媒","平衡に達する時間だけが短くなる",34]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(280,y+32,r[1],r[2]+.5,14,"hv","start");});
  o+=pill13(150,298,500,"平衡は、変化をやわらげる向きに移動する",36,14,OR13);return o;}}
];
addHd2(R17,1,[[0,54,"平衡状態"]]);addHd2(R17,2,[[0,50,"動的平衡"]]);addHd2(R17,3,[[0,46,"ルシャトリエの原理"]]);addHd2(R17,4,[[0,52,"濃度の変化"]]);addHd2(R17,5,[[0,62,"圧力の変化"]]);addHd2(R17,6,[[0,56,"温度の変化"]]);addHd2(R17,7,[[0,42,"触媒"]]);addHd2(R17,8,[[0,42,"まとめ"]]);
askAdd(R17,askT({"q": "N₂ + 3H₂ ⇌ 2NH₃ が平衡にある。温度一定で、アルゴンを加えた。|①体積一定 ②全圧一定 のとき、平衡はそれぞれどうなるか。", "ans": "①移動しない ②左へ", "ac": "答えは、体積一定なら移動しません、全圧一定なら左へ移動します。体積一定では、反応する気体の分圧は変わりません。全圧一定では、体積が増えて分圧が下がるので、分子の数が増える左向きに移動します。", "g": ["左辺 4 分子 ・ 右辺 2 分子", "Ar は 反応しない"], "s": ["①体積一定:N₂・H₂・NH₃ の分圧は 変わらない → 移動しない", "②全圧一定:体積が増える → 各分圧が下がる", "分子の数が増える向き = 左", "→ ①移動しない ②左へ"], "think": 12}),8);
INSX(17,R17,8,EXR(44,[[0,"ルシャトリエの原理の例題です。アンモニアの生成反応は、正反応が、発熱反応です。次の操作で、平衡は、どちらへ移動するでしょうか。"],[12,"(1) 圧力を上げると、分子の数が減る向き、つまり、右へ移動します。左辺は 4分子、右辺は 2分子です。"],[22,"(2) 温度を上げると、吸熱の向き、つまり、左へ移動します。"],[30,"(3) アンモニアを取り除くと、減ったアンモニアを補う向き、右へ移動します。"],[38,"どれも、加えた変化を、やわらげる向きに、移動します。"]],
 "平衡の移動",["N₂ + 3H₂ ⇄ 2NH₃(正反応は発熱)で、平衡はどちらへ移動するか。","(1) 加圧する  (2) 加熱する  (3) NH₃ を取り除く"],
 [[12,"(1) 分子の数が減る向き(4 → 2): 右へ"],[22,"(2) 吸熱の向き: 左へ"],[30,"(3) 減った NH₃ を補う向き: 右へ"]],
 [34,"右 ・ 左 ・ 右"],[38,"加えた変化をやわらげる向きに移動"]),"例題 平衡の移動","N₂ + 3H₂ ⇄ 2NH₃(発熱): 加圧 → 右、加熱 → 左、NH₃ を除く → 右。");
/* ========== 理論化学 第18回 平衡定数 ========== */
var R18=[
{d:6,caps:[[0,"理論化学の第18回は、平衡定数です。平衡状態にある物質の量を、式で扱います。"]],svg:title1("質量作用の法則 ・ 濃度平衡定数 ・ 圧平衡定数")},
/* 1 質量作用の法則 */
{d:48,caps:[[0,"水素とヨウ素からヨウ化水素ができる反応は、H₂ + I₂ ⇌ 2HI です。平衡状態では、各物質の濃度は一定になります。"],[14,"このとき、生成物の濃度の係数乗の積を、反応物の濃度の係数乗の積でわった値が、温度が一定なら一定になります。これを、質量作用の法則といいます。"],[30,"この値 K を、平衡定数といいます。濃度で表したので、濃度平衡定数ともいいます。"],[40,"一般に、aA + bB ⇌ cC + dD では、K = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ です。"]],
 svg:function(){var o="";
  o+=tt(400,56,"H₂ + I₂ ⇌ 2HI",.5,26,"hv");
  o+=G(14,fe12(110,140,"K = ","[HI]²","[H₂][I₂]",14,30,"var(--ink)"));
  o+=cd10(480,100,296,78,16)+tt(628,128,"生成物 ÷ 反応物",16.4,18,"hv")+tt(628,158,"係数が 指数になる",16.8,15,"nm");
  o+=cd10(24,204,752,100,30)+tt(400,236,"K は 温度が決まれば 一定 (濃度が変わっても 同じ値)",30.4,19,"hv")+tt(400,270,"aA + bB ⇌ cC + dD ならば  K = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ",40.4,17,"nm");
  return o;}},
/* 2 平衡定数の性質 */
{d:50,caps:[[0,"平衡定数 K は、温度だけで決まります。温度を変えると、K の値は変わります。"],[12,"濃度や圧力を変えても、触媒を加えても、K は変わりません。平衡が移動しても、新しい平衡でも、同じ値になります。"],[26,"K が大きいほど、生成物が多い、つまり右へ進みやすい反応です。"],[36,"また、固体や液体の濃度は、一定とみなして、式には入れません。"]],
 svg:function(){var R=[["温度","変わる → K も変わる",TL13,0],["濃度 ・ 圧力 ・ 触媒","変えても K は同じ",OR13,12],["K が大きい","生成物が多い (右へ進みやすい)",BL13,26],["固体 ・ 液体","式に入れない",RD13,36]],o="";
  R.forEach(function(r,i){var y=46+i*66,t=r[3];o+=cardR(24,y,752,56,t)+G(t,'<rect x="24" y="'+y+'" width="8" height="56" rx="4" style="fill:'+r[2]+'"/>')+tt(48,y+36,r[0],t+.3,20,"nm","start")+tt(340,y+36,r[1],t+.6,19,"hv","start");});
  return o;}},
/* 3 平衡定数を求める */
{d:60,caps:[[0,"例題です。容積 1.0 L の容器に、H₂ と I₂ を 1.0 mol ずつ入れて反応させたところ、平衡状態で HI が 1.6 mol になりました。K を求めましょう。"],[16,"HI が 1.6 mol できたので、反応した H₂ と I₂ は、係数の比から 0.80 mol ずつです。残りは 1.0 − 0.80 = 0.20 mol ずつです。"],[34,"容積は 1.0 L なので、モル濃度は、H₂ と I₂ が 0.20 mol/L、HI が 1.6 mol/L です。"],[46,"K = 1.6² ÷ (0.20 × 0.20) = 2.56 ÷ 0.040 = 64 です。この反応では、単位はなくなります。"]],
 svg:function(){var o="";
  o+=cd10(24,40,752,150,1);
  var hd=["","H₂","I₂","2HI"],rw=[["はじめ","1.0","1.0","0"],["変化","−0.80","−0.80","+1.6"],["平衡","0.20","0.20","1.6"]],i,j,t=[2,18,34];
  for(j=0;j<4;j++)o+=tt(200+j*160,70,hd[j],1.4,20,"hv");
  for(i=0;i<3;i++){var y=108+i*34;o+=tt(80,y,rw[i][0],t[i],18,"nm");for(j=1;j<4;j++)o+=tt(200+(j-1)*160+160,y,rw[i][j],t[i]+.3,20,i==2?"hv":"nm");}
  o+=tt(740,70,"(mol)",1.6,14,"cl");
  o+=G(46,fe12(150,248,"K = ","1.6²","0.20 × 0.20",46,22,"var(--ink)"))+tt(420,254,"= 64",47,26,"hv");
  return o;}},
/* 4 平衡量を求める */
{d:62,caps:[[0,"逆に、K がわかっているときに、平衡状態の量を求めてみましょう。K = 64 のとき、H₂ と I₂ を 1.0 mol ずつ、1.0 L の容器に入れます。"],[16,"反応した H₂ を x mol とします。平衡時は、H₂ と I₂ が 1.0 − x、HI が 2x です。"],[30,"K の式に入れます。(2x)² ÷ (1.0 − x)² = 64 です。両辺の平方根をとると、2x ÷ (1.0 − x) = 8 になります。"],[46,"これを解くと、x = 0.80 です。HI は 2x = 1.6 mol。平方根がとれるように、問題の数値が選ばれていることが多いです。"]],
 svg:function(){var o="";
  o+=cd10(24,40,752,76,1)+tt(212,70,"H₂  1.0 − x",2,20,"nm")+tt(400,70,"I₂  1.0 − x",3,20,"nm")+tt(588,70,"HI  2x",4,20,"nm")+tt(400,100,"(単位は mol ・ 容積 1.0 L なので 濃度と同じ数値)",5,14,"cl");
  o+=G(30,fe12(120,176,"K = ","(2x)²","(1.0 − x)²",30,24,"var(--ink)"))+tt(372,182,"= 64",31,24,"hv");
  o+=ar11(430,170,520,170,OR13,36,3)+tt(475,152,"√ をとる",36.4,15,"nm");
  o+=G(36.6,fe12(560,176,"","2x","1.0 − x",36.6,24,"var(--ink)"))+tt(690,182,"= 8",37,24,"hv");
  o+=pill13(220,236,360,"x = 0.80 → HI = 1.6 mol",46,17,OR13);
  return o;}},
/* 5 圧平衡定数 */
{d:56,caps:[[0,"気体の反応では、濃度のかわりに、分圧を使って平衡定数を表すこともできます。これを、圧平衡定数 Kp といいます。"],[14,"N₂O₄ ⇌ 2NO₂ では、Kp = P(NO₂)² ÷ P(N₂O₄) です。単位は、圧力の単位から決まり、Pa になります。"],[28,"例題です。平衡状態で、P(N₂O₄) = 0.40 × 10⁵ Pa、P(NO₂) = 0.60 × 10⁵ Pa のとき、Kp = (0.60 × 10⁵)² ÷ (0.40 × 10⁵) = 0.90 × 10⁵ Pa です。"],[44,"濃度で表した K と、分圧で表した Kp は、気体定数 R と温度 T を使って、換算できます。"]],
 svg:function(){var o="";
  o+=tt(400,54,"N₂O₄ ⇌ 2NO₂",.5,24,"hv");
  o+=G(14,fe12(110,126,"Kp = ","P(NO₂)²","P(N₂O₄)",14,26,"var(--ink)"))+tt(330,132,"単位: Pa",15,17,"nm","start");
  o+=cd10(24,170,752,82,28)+tt(400,200,"P(N₂O₄) = 0.40 × 10⁵ Pa ・ P(NO₂) = 0.60 × 10⁵ Pa",28.4,17,"nm")+tt(400,236,"Kp = (0.60 × 10⁵)² ÷ (0.40 × 10⁵) = 0.90 × 10⁵ Pa",34,19,"hv");
  o+=pill13(430,96,330,"分圧で表すと Kp ・ 濃度なら K",44,15,OR13);
  return o;}},
/* 6 温度と平衡定数 */
{d:44,caps:[[0,"温度を変えると、平衡定数 K は変わります。変わる向きは、ルシャトリエの原理で決まります。"],[12,"正反応が発熱反応のときは、温度を上げると平衡が左へ移動するので、K は小さくなります。"],[24,"正反応が吸熱反応のときは、温度を上げると平衡が右へ移動するので、K は大きくなります。"],[34,"どちらの場合も、温度を下げると、逆になります。"]],
 svg:function(){var o="";
  o+=cd10(24,44,372,230,.4)+tt(210,78,"正反応が 発熱",.8,22,"hv")+tt(210,112,"N₂ + 3H₂ ⇌ 2NH₃",1,16,"nm")+tt(210,166,"温度を上げる → 左へ",12.2,17,"nm")+pill13(80,192,260,"K は 小さくなる",14,18,TL13)+tt(210,250,"温度を下げる → K は 大きい",34.2,15,"nm");
  o+=cd10(404,44,372,230,.4)+tt(590,78,"正反応が 吸熱",.8,22,"hv")+tt(590,112,"N₂O₄ ⇌ 2NO₂",1,16,"nm")+tt(590,166,"温度を上げる → 右へ",24.2,17,"nm")+pill13(460,192,260,"K は 大きくなる",26,18,OR13)+tt(590,250,"温度を下げる → K は 小さい",34.6,15,"nm");
  return o;}},
/* 7 まとめ */
{d:42,caps:[[0,"第18回のまとめです。"],[4,"平衡状態では、生成物の濃度の係数乗の積を、反応物でわった値が、一定になります。この値が平衡定数 K です。"],[16,"K は温度だけで決まり、濃度や圧力、触媒では変わりません。"],[26,"平衡量は、変化量を文字でおいて、K の式に代入して求めます。"],[34,"気体では、分圧で表した圧平衡定数 Kp も使います。"]],
 svg:function(){var R=[["質量作用の法則","K = 生成物の係数乗の積 ÷ 反応物の係数乗の積",4],["K の性質","温度だけで決まる ・ 固体と液体は式に入れない",16],["平衡量の求め方","変化量を x とおく → K の式に代入 → 解く",26],["圧平衡定数 Kp","気体の分圧で表す ・ 単位は圧力の単位",34]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,14,"hv","start");});
  o+=pill13(150,298,500,"K は温度だけで決まる",36,14,OR13);return o;}}
];
addHd2(R18,1,[[0,48,"質量作用の法則"]]);addHd2(R18,2,[[0,50,"平衡定数の性質"]]);addHd2(R18,3,[[0,60,"平衡定数を求める"]]);addHd2(R18,4,[[0,62,"平衡量を求める"]]);addHd2(R18,5,[[0,56,"圧平衡定数"]]);addHd2(R18,6,[[0,44,"温度と平衡定数"]]);addHd2(R18,7,[[0,42,"まとめ"]]);
askAdd(R18,askT({"q": "H₂ 1.0 mol と I₂ 1.0 mol を容器に入れて加熱すると、|HI が 1.6 mol できて平衡に達した。平衡定数 K はいくらか。", "ans": "64", "ac": "答えは、64 です。HI が 1.6 mol できたので、H₂ と I₂ は 0.80 mol ずつ反応し、0.20 mol ずつ残ります。体積は約分できるので、1.6 の2乗を、0.20 かける 0.20 で割って 64 です。", "g": ["H₂ + I₂ ⇌ 2HI", "はじめ H₂ 1.0 ・ I₂ 1.0 mol"], "s": ["反応した H₂・I₂ = 1.6 / 2 = 0.80 mol", "平衡:H₂ 0.20 ・ I₂ 0.20 ・ HI 1.6 mol", "K = 1.6² / (0.20 × 0.20)", "→ K = 64"], "think": 12}),7);
/* ========== 理論化学 第19回 電離平衡 ========== */
var R19=[
{d:6,caps:[[0,"理論化学の第19回は、電離平衡です。弱酸や弱塩基の水溶液の pH を、平衡定数から求めます。"]],svg:title1("電離定数 ・ 電離度 ・ 弱酸と弱塩基の pH")},
/* 1 電離平衡 */
{d:50,caps:[[0,"酢酸 CH₃COOH は弱酸です。水に溶けても、ほんの一部の分子だけが電離します。"],[12,"電離は可逆反応で、CH₃COOH ⇌ CH₃COO⁻ + H⁺ の平衡状態になります。これを、電離平衡といいます。"],[28,"水溶液中には、電離していない CH₃COOH 分子が大部分で、イオンはごくわずかです。"],[40,"強酸の塩酸は、ほぼ全部が電離します。この違いが、弱酸と強酸の違いです。"]],
 svg:function(){var o="",i,r,c;
  o+=cd10(24,44,420,240,.4)+tt(234,72,"酢酸水溶液 (100 個のうち 約 1 個が電離)",.6,14,"nm");
  for(r=0;r<5;r++)for(c=0;c<8;c++){var k=r*8+c;if(k==19)continue;o+=dotc(60+c*46,108+r*34,12,"#8FB0F5",1+k*.04);}
  o+=G(14,'<circle cx="'+(60+3*46)+'" cy="'+(108+2*34)+'" r="17" style="fill:none;stroke:'+RD13+';stroke-width:3"/>')+dotc(60+3*46-7,108+2*34,8,"#8FB0F5",14)+dotc(60+3*46+9,108+2*34,6,RD13,14.4);
  o+=tt(234,276,"大部分は CH₃COOH のまま",28,14,"hv");
  o+=cd10(464,44,312,100,.4)+tt(620,84,"CH₃COOH ⇌ CH₃COO⁻ + H⁺",12.2,17,"hv")+tt(620,118,"電離平衡",12.6,15,"nm");
  o+=cd10(464,160,312,124,40)+tt(620,196,"強酸 (塩酸)",40.2,17,"nm")+tt(620,232,"ほぼ 全部が電離",40.6,19,"hv")+tt(620,264,"HCl → H⁺ + Cl⁻",41,15,"nm");
  return o;}},
/* 2 電離定数 */
{d:44,caps:[[0,"電離平衡にも、平衡定数があります。酢酸では、Ka = [CH₃COO⁻][H⁺] ÷ [CH₃COOH] です。"],[14,"この Ka を、電離定数といいます。温度が一定なら、一定です。"],[26,"Ka が大きいほど、電離しやすい、つまり強い酸です。溶媒の水は、濃度が一定とみなして、式に入れません。"]],
 svg:function(){var o="";
  o+=tt(400,56,"CH₃COOH ⇌ CH₃COO⁻ + H⁺",.5,24,"hv");
  o+=G(8,fe12(150,138,"Ka = ","[CH₃COO⁻][H⁺]","[CH₃COOH]",8,28,"var(--ink)"));
  o+=cd10(24,196,372,90,14)+tt(210,228,"温度が一定なら 一定",14.4,19,"hv")+tt(210,262,"酢酸 25 ℃ で  Ka = 2.7 × 10⁻⁵ mol/L",15,15,"nm");
  o+=cd10(404,196,372,90,26)+tt(590,228,"Ka が大きい → 電離しやすい (強い酸)",26.4,16,"hv")+tt(590,262,"水の濃度は 式に入れない",30,15,"nm");
  return o;}},
/* 3 電離度と Ka */
{d:62,caps:[[0,"濃度 c mol/L の酢酸が、電離度 α で電離したとします。電離した酢酸は cα mol/L です。"],[14,"平衡時の濃度は、CH₃COOH が c(1 − α)、CH₃COO⁻ と H⁺ が、どちらも cα です。"],[28,"Ka の式に入れると、Ka = cα² ÷ (1 − α) です。"],[40,"弱酸では、α はとても小さいので、1 − α ≒ 1 と近似できます。Ka ≒ cα² です。"],[52,"これより、α = √(Ka ÷ c)。また、[H⁺] = cα = √(cKa) となります。"]],
 svg:function(){var o="",hd=["","CH₃COOH","CH₃COO⁻","H⁺"],rw=[["はじめ","c","0","0",1],["変化","−cα","+cα","+cα",14],["平衡","c(1 − α)","cα","cα",14]],i,j;
  o+=cd10(24,40,752,130,.4);for(j=1;j<4;j++)o+=tt(190+j*150,66,hd[j],.6,18,"hv");
  for(i=0;i<3;i++){var y=100+i*30;o+=tt(80,y,rw[i][0],rw[i][4]+i*4.0-(i?0:0),17,"nm");for(j=1;j<4;j++)o+=tt(190+j*150,y,rw[i][j],rw[i][4]+i*4.0+.3,19,i==2?"hv":"nm");}
  o+=G(28,fe12(80,222,"Ka = ","cα²","1 − α",28,22,"var(--ink)"))+tt(310,228,"≒ cα²",40,22,"hv")+tt(450,228,"(1 − α ≒ 1)",40.4,15,"nm");
  o+=pill13(300,252,440,"α = √(Ka ÷ c) ・ [H⁺] = cα = √(cKa)",52,17,OR13);
  return o;}},
/* 4 例題 酢酸の pH */
{d:64,caps:[[0,"例題です。0.10 mol/L の酢酸水溶液の pH を求めましょう。酢酸の Ka は 2.7 × 10⁻⁵ mol/L とします。"],[16,"[H⁺] = √(cKa) = √(0.10 × 2.7 × 10⁻⁵) = √(2.7 × 10⁻⁶) です。"],[30,"計算すると、[H⁺] = 1.6 × 10⁻³ mol/L です。"],[40,"電離度は、α = [H⁺] ÷ c = 1.6 × 10⁻³ ÷ 0.10 = 0.016 で、約 1.6 % です。"],[52,"pH = −log(1.6 × 10⁻³) = 3 − 0.20 = 2.8 です。同じ濃度の塩酸は pH 1 なので、ずっと pH が大きくなります。"]],
 svg:function(){var o="";
  o+=cd10(24,44,752,60,.4)+tt(400,80,"0.10 mol/L の酢酸 ・ Ka = 2.7 × 10⁻⁵ mol/L ・ pH は?",.6,19,"hv");
  o+=cd10(24,120,752,162,14);
  o+=tt(60,154,"[H⁺] = √(cKa) = √(0.10 × 2.7 × 10⁻⁵)",16,19,"nm","start")+tt(60,190,"= 1.6 × 10⁻³ mol/L",30,19,"hv","start");
  o+=tt(60,226,"α = 1.6 × 10⁻³ ÷ 0.10 = 0.016",40,18,"nm","start")+pill13(60,242,420,"pH = 3 − 0.20 = 2.8",52,19,OR13);
  o+=cd10(560,136,200,130,52)+tt(660,170,"同じ濃度の塩酸",52.4,15,"nm")+tt(660,206,"pH 1",52.8,26,"hv")+tt(660,246,"酢酸は 2.8",53.2,16,"nm");
  return o;}},
/* 5 弱塩基 */
{d:56,caps:[[0,"アンモニア NH₃ は弱塩基です。水と反応して、わずかに電離します。NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ です。"],[14,"電離定数は、Kb = [NH₄⁺][OH⁻] ÷ [NH₃] です。水は式に入れません。"],[26,"弱酸と同じように考えて、[OH⁻] = cα = √(cKb) となります。"],[36,"例題です。0.10 mol/L のアンモニア水で、Kb = 2.3 × 10⁻⁵ mol/L のとき、[OH⁻] = √(0.10 × 2.3 × 10⁻⁵) = 1.5 × 10⁻³ mol/L です。"],[46,"pOH = 2.8 なので、pH = 14 − 2.8 = 11.2 です。"]],
 svg:function(){var o="";
  o+=tt(400,54,"NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",.5,24,"hv");
  o+=G(14,fe12(110,124,"Kb = ","[NH₄⁺][OH⁻]","[NH₃]",14,26,"var(--ink)"))+tt(430,130,"(水は式に入れない)",15,15,"nm","start");
  o+=cd10(24,166,752,116,26)+tt(60,198,"[OH⁻] = √(cKb) = √(0.10 × 2.3 × 10⁻⁵) = 1.5 × 10⁻³ mol/L",36,18,"nm","start");
  o+=tt(60,238,"pOH = 2.8",46,19,"nm","start")+pill13(250,218,330,"pH = 14 − 2.8 = 11.2",47,19,OR13);
  return o;}},
/* 6 濃度と電離度 */
{d:52,caps:[[0,"弱酸の電離度は、α = √(Ka ÷ c) でした。c が小さいほど、α は大きくなります。"],[12,"酢酸で計算すると、0.10 mol/L では α = 0.016、0.010 mol/L では 0.052、0.0010 mol/L では 0.16 です。"],[28,"うすめるほど、電離度が大きくなります。これを、オストワルトの希釈律といいます。"],[40,"ただし、うすめると [H⁺] そのものは、小さくなります。"]],
 svg:function(){var o="",c=["0.10","0.010","0.0010"],a=[.016,.052,.16],hs=["1.6×10⁻³","5.2×10⁻⁴","1.6×10⁻⁴"],i;
  o+=tt(400,50,"酢酸 (Ka = 2.7 × 10⁻⁵)",.4,19,"hv")+tt(110,86,"濃度 c (mol/L)",.6,14,"cl")+tt(400,86,"電離度 α",.6,14,"cl")+tt(660,86,"[H⁺] (mol/L)",.6,14,"cl");
  for(i=0;i<3;i++){var y=104+i*58,t=12+i*4;o+=tt(110,y+30,c[i],t,22,"hv")+G(t+.3,'<rect x="250" y="'+(y+8)+'" width="'+(a[i]*1000)+'" height="30" style="fill:'+TL13+';opacity:.9"/>')+tt(250+a[i]*1000+10,y+30,String(a[i]),t+.5,18,"hv","start")+G(t+1,'<rect x="560" y="'+y+'" width="200" height="44" rx="10" class="card"/>')+tt(660,y+30,hs[i],t+1.2,18,"nm");}
  o+=pill13(130,284,540,"うすめるほど 電離度は大きく ・ [H⁺] は小さく",28,16,OR13);
  return o;}},
/* 7 まとめ */
{d:42,caps:[[0,"第19回のまとめです。"],[4,"弱酸の電離は平衡で、電離定数 Ka = [CH₃COO⁻][H⁺] ÷ [CH₃COOH] です。"],[16,"α が小さいとき、Ka ≒ cα²。[H⁺] = √(cKa)、α = √(Ka ÷ c) です。"],[28,"弱塩基も同様で、[OH⁻] = √(cKb)。"],[36,"うすめるほど、電離度は大きくなります。"]],
 svg:function(){var R=[["電離定数 Ka","Ka = [CH₃COO⁻][H⁺] ÷ [CH₃COOH]",4],["近似","α ≪ 1 → Ka ≒ cα² ・ [H⁺] = √(cKa)",16],["弱塩基","[OH⁻] = √(cKb) → pOH → pH = 14 − pOH",28],["希釈","うすめるほど 電離度は大きく ・ [H⁺] は小さく",36]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,14,"hv","start");});
  o+=pill13(150,298,500,"弱酸 : [H⁺] = √(cKa)",38,14,OR13);return o;}}
];
addHd2(R19,1,[[0,50,"電離平衡"]]);addHd2(R19,2,[[0,44,"電離定数"]]);addHd2(R19,3,[[0,62,"電離度と Ka"]]);addHd2(R19,4,[[0,64,"酢酸の pH"]]);addHd2(R19,5,[[0,56,"弱塩基の pH"]]);addHd2(R19,6,[[0,52,"濃度と電離度"]]);addHd2(R19,7,[[0,42,"まとめ"]]);
askAdd(R19,askT({"q": "0.050 mol/L の酢酸の電離度は 0.024 である。|電離定数 Ka と pH を求めよ。(log 1.2 = 0.08)", "ans": "Ka 2.9×10⁻⁵・pH 2.9", "ac": "答えは、電離定数 2.9×10⁻⁵、pH 2.9 です。水素イオン濃度は 0.050 かける 0.024 で 1.2×10⁻³。Ka は c α の2乗で、2.9×10⁻⁵ です。", "g": ["c = 0.050 mol/L", "α = 0.024"], "s": ["[H⁺] = cα = 0.050 × 0.024 = 1.2×10⁻³", "Ka = cα² = 0.050 × 0.024² ≒ 2.9×10⁻⁵", "pH = 3 − log 1.2 = 2.92", "→ Ka 2.9×10⁻⁵ ・ pH 2.9"], "think": 12}),7);
/* ========== 理論化学 第2回 気体の状態方程式 ========== */
var R2=[
{d:6,caps:[[0,"理論化学の第2回は、気体の状態方程式です。圧力、体積、温度、そして物質量を、1つの式で結びます。"]],svg:title1("PV = nRT")},
/* 1 導出 */
{d:68,caps:[[0,"前回のボイル・シャルルの法則では、気体の P × V ÷ T は、一定でした。この一定の値は、何で決まるのでしょうか。"],[12,"同じ温度、同じ圧力では、気体の体積は、物質量に比例します。1 mol の気体の体積が 1 とすると、2 mol で 2、3 mol で 3 です。"],[28,"したがって、P × V ÷ T は、物質量 n に比例します。比例定数を R とおくと、P × V ÷ T = n × R です。"],[40,"R の値は、標準状態の、気体 1 mol で求められます。標準状態、つまり、0 ℃、1.013 × 10⁵ Pa で、1 mol の体積は、22.4 L でした。"],[54,"圧力、体積、温度を代入すると、R は約 8.3 × 10³ です。この R を、気体定数といいます。"],[62,"式を変形して、P × V = n × R × T。これが、気体の状態方程式です。"]],
 svg:function(){var o="";
  o+=G(.6,tc12(210,50,"同温・同圧",.6,14,"var(--muted)"))+cyl1(30,100,296,50,.8,3,60,GB1)+cyl1(150,100,296,100,1,6,60,GB1)+cyl1(270,100,296,150,1.2,9,60,GB1)+tc12(80,318,"1 mol",1.4,14,INK13)+tc12(200,318,"2 mol",1.6,14,INK13)+tc12(320,318,"3 mol",1.8,14,INK13);
  o+=G(14,tc12(200,70,"V ∝ n",14,16,OR13));
  o+=G(28,'<rect x="410" y="46" width="370" height="64" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+G(28.2,fe12(450,78,"","P V","T",28.2,22,"var(--ink)"))+tt(528,86,"= n R",28.4,24,"hv","start");
  o+=G(40,'<rect x="410" y="128" width="370" height="104" rx="12" class="card"/>')+tc12(595,152,"標準状態の 1 mol: 0 ℃(273 K)・1.013×10⁵ Pa・22.4 L",40.2,12.5,INK13)+G(48,fe12(430,198,"R =","1.013×10⁵ × 22.4","1 × 273",48,17,"var(--ink)"))+G(54,tt(660,206,"≒ 8.3×10³",54,19,"hv","start"));
  o+=G(62,'<rect x="410" y="250" width="370" height="58" rx="29" style="fill:'+BL13+';fill-opacity:.14;stroke:'+BL13+';stroke-width:2"/>')+tc12(595,288,"P V = n R T",62.2,28,BL13);
  return o;}},
/* 2 気体定数と単位 */
{d:60,caps:[[0,"気体定数 R は、圧力を Pa、体積を L、温度を K、物質量を mol で表したとき、8.3 × 10³ Pa・L/(K・mol) です。"],[14,"単位がそろっていることが、大切です。体積が mL なら、L に直します。500 mL は、0.50 L です。"],[28,"圧力が kPa なら、Pa に直します。100 kPa は、1.0 × 10⁵ Pa です。温度は、必ず K です。"],[42,"圧力を、atm で表すときは、R = 0.082 atm・L/(K・mol) を使います。1.013 × 10⁵ で割った値です。"]],
 svg:function(){var Q=[["圧力 P","Pa",BL13],["体積 V","L",GG1],["物質量 n","mol",OR13],["絶対温度 T","K",RD13]],o="";
  Q.forEach(function(q,i){var y=54+i*50,t=.6+i*.5;o+=cardR(30,y,330,42,t)+tt(50,y+28,q[0],t+.2,17,"nm","start")+G(t+.4,'<rect x="260" y="'+(y+6)+'" width="82" height="30" rx="15" style="fill:'+q[2]+';fill-opacity:.2;stroke:'+q[2]+';stroke-width:1.6"/>')+tc12(301,y+27,q[1],t+.5,16,INK13);});
  o+=G(10,'<rect x="400" y="54" width="380" height="92" rx="14" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:2"/>')+tc12(590,86,"気体定数 R",10.2,15,INK13)+tc12(590,122,"8.3 × 10³ Pa・L/(K・mol)",10.4,21,OR13);
  o+=G(14,'<rect x="30" y="264" width="330" height="46" rx="10" class="card"/>')+tc12(195,293,"500 mL = 0.50 L",14.2,17,INK13)+G(28,'<rect x="400" y="164" width="380" height="46" rx="10" class="card"/>')+tc12(590,193,"100 kPa = 1.0 × 10⁵ Pa",28.2,17,INK13);
  o+=G(42,'<rect x="400" y="228" width="380" height="82" rx="12" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(590,256,"圧力を atm で表すとき",42.2,13.5,INK13)+tc12(590,290,"R = 0.082 atm・L/(K・mol)",42.4,18,BL13);
  return o;}},
/* 3 は思考問題(askAdd) */
/* 3(→4) 物質量を求める */
{d:56,caps:[[0,"状態方程式の使い方です。27 ℃、1.0 × 10⁵ Pa で、5.0 L の気体があります。物質量は、何 mol でしょうか。"],[12,"P × V = n × R × T を、n について解きます。n = P × V ÷ (R × T) です。"],[24,"温度は、27 + 273 = 300 K。代入すると、1.0 × 10⁵ × 5.0 を、8.3 × 10³ × 300 で割って、約 0.20 mol です。"],[42,"単位が、Pa、L、K なので、R は 8.3 × 10³ を使います。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="30" y="56" width="250" height="200" rx="8" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<8;i++)o+=bnc(36,62,274,250,8,[GC1,GB1,GG1][i%3],.8+i*.1,60+(i%3)*20,50+(i%2)*20,50+(i*31)%200,70+(i*37)%160);
  o+=tc12(155,282,"V = 5.0 L",1,16,INK13)+tc12(155,306,"P = 1.0×10⁵ Pa ・ 27 ℃",1.2,14,INK13);
  o+=G(10,'<rect x="320" y="52" width="460" height="96" rx="12" class="card"/>')+tc12(550,80,"P V = n R T",10.2,18,"var(--muted)")+G(12,fe12(430,118,"n =","P V","R T",12,22,"var(--ink)"));
  o+=G(24,tc12(550,176,"T = 27 + 273 = 300 K",24,16,RD13));
  o+=G(28,fe12(350,214,"n =","1.0×10⁵ × 5.0","8.3×10³ × 300",28,19,"var(--ink)"))+G(36,tt(600,222,"≒ 0.20 mol",36,24,"hv","start"));
  o+=G(44,pill13(330,262,440,"単位: Pa ・ L ・ K ・ mol → R = 8.3×10³",44,14,OR13));
  return o;}},
/* 4(→5) 分子量 */
{d:70,caps:[[0,"状態方程式を使うと、気体の分子量を、求めることができます。"],[8,"気体の質量が w グラム、分子量が M のとき、物質量 n は、w ÷ M です。これを、状態方程式に代入します。"],[22,"P × V = (w ÷ M) × R × T。M について解くと、M = w × R × T ÷ (P × V) です。"],[34,"例題です。揮発性の液体 1.50 g を、完全に蒸発させると、127 ℃、1.0 × 10⁵ Pa で、0.83 L の気体になりました。分子量は、いくつでしょうか。"],[52,"T = 127 + 273 = 400 K。代入して計算すると、M = 60 です。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="30" y="46" width="740" height="92" rx="12" class="card"/>')+tc12(400,72,"n = w ÷ M を P V = n R T に代入",.8,14,"var(--muted)")+G(8,fe12(80,114,"P V =","w","M",8,20,"var(--ink)"))+tt(175,122,"× R T",8.2,20,"hv","start")+G(22,tt(300,122,"→",22,22,"hv","start")+fe12(350,114,"M =","w R T","P V",22,22,"var(--ink)"));
  o+=G(34,'<rect x="30" y="156" width="740" height="40" rx="10" style="fill:'+CC17+';fill-opacity:.12;stroke:'+CC17+';stroke-width:1.6"/>')+tc12(400,182,"w = 1.50 g ・ 127 ℃(400 K) ・ 1.0×10⁵ Pa ・ V = 0.83 L",34.2,15,INK13);
  o+=G(48,fe12(80,252,"M =","1.50 × 8.3×10³ × 400","1.0×10⁵ × 0.83",48,20,"var(--ink)"))+G(56,tt(600,262,"= 60",56,34,"hv","start"))+G(60,'<rect x="560" y="276" width="200" height="40" rx="20" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(660,304,"分子量 60",60.2,18,OR13);
  o+=G(52,tc12(300,296,"T = 127 + 273 = 400 K",52,14,RD13));
  return o;}},
/* 5(→6) 密度 */
{d:62,caps:[[0,"気体の密度も、状態方程式から求められます。密度 d は、質量 w ÷ 体積 V です。"],[10,"M = w R T ÷ (P V) を、変形すると、w ÷ V = P M ÷ (R T)。つまり、密度は、圧力と分子量に比例し、温度に反比例します。"],[26,"標準状態では、1 mol が 22.4 L なので、密度は、分子量 M を、22.4 で割った値です。"],[38,"例題です。27 ℃、1.0 × 10⁵ Pa で、密度が 1.6 g/L の気体の分子量は、M = d R T ÷ P で、約 40 です。"],[52,"このように、分子量が大きい気体ほど、同じ条件で、密度が大きくなります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="30" y="46" width="740" height="82" rx="12" class="card"/>')+G(6,fe12(60,98,"密度 d =","w","V",6,20,"var(--ink)"))+G(10,tt(190,106,"=",10,22,"hv","start")+fe12(220,98,"","P M","R T",10,22,"var(--ink)"))+G(14,tc12(560,92,"d は P・M に比例、T に反比例",14,14,OR13));
  o+=G(26,'<rect x="30" y="142" width="360" height="80" rx="12" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(210,164,"標準状態(0 ℃, 1.013×10⁵ Pa)",26.2,13.5,INK13)+G(28,fe12(120,198,"d =","M","22.4",28,18,"var(--ink)"))+tt(250,204,"g/L",28.4,15,"hv","start");
  o+=G(38,'<rect x="410" y="142" width="360" height="80" rx="12" class="card"/>')+tc12(590,164,"27 ℃, 1.0×10⁵ Pa, d = 1.6 g/L",38.2,13.5,INK13);
  o+=G(42,fe12(430,198,"M =","1.6 × 8.3×10³ × 300","1.0×10⁵",42,15,"var(--ink)"))+G(48,tt(700,206,"≒ 40",48,20,"hv","start"));
  var G2=[["H₂","2.0",18],["N₂","28",110],["O₂","32",140],["CO₂","44",200]];
  G2.forEach(function(g,i){var x=60+i*180;var hh=30+(+g[1])*0.9;o+=G(52+i*.4,'<rect x="'+x+'" y="'+(318-hh)+'" width="130" height="'+hh+'" rx="8" style="fill:'+["#9ED8A0","#9FB4D0","#F2C27B","#D8B4E8"][i]+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.4"/>')+tc12(x+65,312,g[0],52+i*.4,15,INK13);});
  o+=G(54,tc12(400,244,"M が大きいほど、同条件で d が大きい",54,13,"var(--muted)"));
  return o;}},
/* 6(→7) 使い分け */
{d:56,caps:[[0,"状態方程式と、ボイル・シャルルの法則の、使い分けを、整理します。"],[8,"気体の、ある1つの状態について、P、V、T、n のうち、未知のものを求めるときは、状態方程式 P V = n R T を使います。"],[24,"物質量が変わらずに、状態が変化して、変化の前後を、比べるときは、ボイル・シャルルの法則を使います。"],[38,"実は、これは、同じ式です。状態方程式から、P V ÷ T = n R。n が一定なら、n R は、前後で同じなので、P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂ となります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="30" y="52" width="350" height="130" rx="14" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:2"/>')+tc12(205,82,"ある1つの状態",.8,16,BL13)+tc12(205,134,"P V = n R T",8,28,INK13)+tc12(205,164,"n・M・d を求める",10,14,"var(--muted)");
  o+=G(24,'<rect x="420" y="52" width="350" height="130" rx="14" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:2"/>')+tc12(595,82,"n 一定で、状態が変化",24.2,16,OR13)+G(26,fe12(450,134,"","P₁V₁","T₁",26,20,"var(--ink)"))+tt(540,142,"=",26.2,20,"hv","start")+G(26.4,fe12(580,134,"","P₂V₂","T₂",26.4,20,"var(--ink)"))+tc12(595,177,"前後を比べる",28,14,"var(--muted)");
  o+=G(38,'<path d="M205 190 V232 H595 V190" style="fill:none;stroke:'+OR13+';stroke-width:2.6;stroke-dasharray:6 4"/>')+G(40,'<rect x="150" y="248" width="500" height="62" rx="14" class="card"/>')+G(40.2,fe12(210,284,"","P V","T",40.2,22,"var(--ink)"))+tt(290,292,"= n R",40.4,22,"hv","start")+tc12(540,292,"n が一定 → 前後で同じ",42,16,OR13);
  return o;}}
];
addHd2(R2,1,[[0,68,"状態方程式のみちびき"]]);addHd2(R2,2,[[0,60,"気体定数と単位"]]);addHd2(R2,3,[[0,56,"物質量を求める"]]);addHd2(R2,4,[[0,70,"分子量の決定"]]);addHd2(R2,5,[[0,62,"気体の密度"]]);addHd2(R2,6,[[0,56,"使い分け"]]);
askAdd(R2,askT({"q": "ある気体 0.64 g は、27 ℃、1.0×10⁵ Pa で 0.50 L を占めた。|この気体の分子量はいくらか。(R = 8.3×10³ Pa・L/(K・mol))", "ans": "32", "ac": "答えは、32 です。状態方程式に、物質量は質量割る分子量を代入して、分子量を求めます。0.64 かける 8.3×10³ かける 300 を、1.0×10⁵ かける 0.50 で割って、約32、酸素と考えられます。", "g": ["0.64 g ・ 300 K", "1.0×10⁵ Pa ・ 0.50 L"], "s": ["PV = (w/M)RT → M = wRT/(PV)", "M = 0.64 × 8.3×10³ × 300 ÷ (1.0×10⁵ × 0.50)", "= 1.59×10⁶ ÷ 5.0×10⁴ ≒ 32", "→ 分子量 32(O₂ と考えられる)"], "think": 12}),3);
R2.push({d:48,caps:[[0,"第2回のまとめです。"],[4,"気体の状態方程式は、P V = n R T です。気体定数は、R = 8.3 × 10³ Pa・L/(K・mol) です。"],[18,"単位は、Pa、L、K、mol。温度は、必ず絶対温度にします。"],[28,"w グラムの気体の分子量は、M = w R T ÷ (P V)。密度は、d = P M ÷ (R T) です。"],[40,"物質量が一定の変化では、ボイル・シャルルの法則を使います。"]],
 svg:function(){var R=[["状態方程式","P V = n R T ・ R = 8.3×10³ Pa・L/(K・mol)",4],["単位","Pa ・ L ・ K ・ mol(温度は必ず K、mL・kPa に注意)",18],["分子量と密度","M = w R T ÷ (P V) ・ d = P M ÷ (R T)",28],["使い分け","1つの状態 → PV = nRT、n 一定の変化 → ボイル・シャルル",40]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(200,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"圧力・体積・温度・物質量を 1つの式で結ぶ",44,14,OR13);return o;}});
addHd2(R2,R2.length-1,[[0,48,"まとめ"]]);
/* ========== 理論化学 第20回 緩衝液と塩の加水分解 ========== */
var R20=[
{d:6,caps:[[0,"理論化学の第20回は、緩衝液と塩の加水分解です。"]],svg:title1("塩の加水分解 ・ 緩衝液 ・ pH の計算")},
/* 1 加水分解(塩基性) */
{d:50,caps:[[0,"酢酸ナトリウム CH₃COONa を水に溶かすと、CH₃COO⁻ と Na⁺ に完全に電離します。"],[12,"CH₃COO⁻ は弱酸のイオンなので、水から H⁺ を受け取って、CH₃COOH にもどろうとします。CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ です。"],[28,"OH⁻ が生じるので、水溶液は塩基性になります。このように、塩のイオンが水と反応する変化を、加水分解といいます。"],[40,"Na⁺ は強塩基のイオンなので、水とは反応しません。"]],
 svg:function(){var o="";
  o+=tt(400,52,"CH₃COONa → CH₃COO⁻ + Na⁺",.5,22,"hv");
  o+=cd10(24,76,752,100,12)+tt(400,116,"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻",12.4,26,"hv")+tt(400,152,"弱酸のイオンが H⁺ を受け取る → OH⁻ が増える",16,16,"nm");
  o+=pill13(220,196,360,"水溶液は 塩基性",28,20,BL13);
  o+=cd10(24,238,752,52,40)+tt(400,272,"Na⁺ は 強塩基のイオン → 水と反応しない",40.4,17,"nm");
  return o;}},
/* 2 加水分解(酸性)・中性 */
{d:48,caps:[[0,"塩化アンモニウム NH₄Cl では、NH₄⁺ が弱塩基のイオンです。NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ と反応して、H₃O⁺ が増えるので、水溶液は酸性です。"],[22,"Cl⁻ は強酸のイオンなので、反応しません。"],[32,"塩化ナトリウム NaCl は、強酸と強塩基からできた塩で、どちらのイオンも加水分解しません。水溶液は中性です。"]],
 svg:function(){var o="";
  o+=cd10(24,44,372,230,.4)+tt(210,78,"NH₄Cl",.6,24,"hv")+tt(210,120,"NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺",1,16,"nm")+tt(210,160,"弱塩基のイオンが反応",8,15,"nm")+pill13(90,190,240,"酸性",12,22,RD13)+tt(210,250,"Cl⁻ は 反応しない",22,15,"nm");
  o+=cd10(404,44,372,230,.4)+tt(590,78,"NaCl",.6,24,"hv")+tt(590,120,"Na⁺ ・ Cl⁻",1,18,"nm")+tt(590,160,"どちらも 加水分解しない",32,16,"nm")+pill13(470,190,240,"中性",34,22,TL13);
  return o;}},
/* 3 塩の液性 */
{d:48,caps:[[0,"塩の水溶液の性質は、もとの酸と塩基の強弱で決まります。"],[10,"強酸と強塩基からできた塩は、中性です。NaCl や KNO₃ がそうです。"],[20,"強酸と弱塩基からできた塩は、酸性です。NH₄Cl や CuSO₄ です。"],[30,"弱酸と強塩基からできた塩は、塩基性です。CH₃COONa や Na₂CO₃ です。"],[40,"覚え方は、強い方の性質が出る、です。"]],
 svg:function(){var R=[["強酸 + 強塩基","中性","NaCl ・ KNO₃",10,TL13],["強酸 + 弱塩基","酸性","NH₄Cl ・ CuSO₄",20,RD13],["弱酸 + 強塩基","塩基性","CH₃COONa ・ Na₂CO₃",30,BL13]],o="";
  o+=tt(150,50,"もとの酸と塩基",.4,15,"cl")+tt(420,50,"水溶液",.4,15,"cl")+tt(620,50,"例",.4,15,"cl");
  R.forEach(function(r,i){var y=64+i*74;o+=cardR(24,y,752,62,r[3])+G(r[3],'<rect x="24" y="'+y+'" width="8" height="62" rx="4" style="fill:'+r[4]+'"/>')+tt(52,y+40,r[0],r[3]+.3,20,"nm","start")+tt(420,y+40,r[1],r[3]+.6,24,"hv")+tt(620,y+40,r[2],r[3]+.9,16,"nm");});
  o+=pill13(180,292,440,"強い方の性質が出る",40,17,OR13);return o;}},
/* 4 加水分解の計算 */
{d:60,caps:[[0,"加水分解の程度も、平衡定数で表せます。CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ の平衡定数を、加水分解定数 Kh といいます。"],[16,"Kh = [CH₃COOH][OH⁻] ÷ [CH₃COO⁻] = Kw ÷ Ka という関係があります。"],[28,"例題です。0.10 mol/L の CH₃COONa 水溶液の pH を求めます。Ka = 2.7 × 10⁻⁵ mol/L です。"],[40,"Kh = 1.0 × 10⁻¹⁴ ÷ 2.7 × 10⁻⁵ = 3.7 × 10⁻¹⁰。[OH⁻] = √(cKh) = √(0.10 × 3.7 × 10⁻¹⁰) = 6.1 × 10⁻⁶ mol/L です。"],[52,"[H⁺] = 1.0 × 10⁻¹⁴ ÷ 6.1 × 10⁻⁶ = 1.6 × 10⁻⁹ で、pH = 8.8 です。"]],
 svg:function(){var o="";
  o+=tt(400,50,"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻",.5,20,"hv");
  o+=G(16,fe12(80,106,"Kh = ","[CH₃COOH][OH⁻]","[CH₃COO⁻]",16,22,"var(--ink)"))+tt(360,112,"= Kw ÷ Ka",17,22,"hv","start");
  o+=cd10(24,150,752,138,28)+tt(60,184,"Kh = 1.0 × 10⁻¹⁴ ÷ 2.7 × 10⁻⁵ = 3.7 × 10⁻¹⁰",40,18,"nm","start")+tt(60,220,"[OH⁻] = √(0.10 × 3.7 × 10⁻¹⁰) = 6.1 × 10⁻⁶ mol/L",44,18,"nm","start")+pill13(60,238,360,"[H⁺] = 1.6 × 10⁻⁹ → pH = 8.8",52,19,OR13);
  return o;}},
/* 5 緩衝液 */
{d:62,caps:[[0,"酢酸 CH₃COOH と酢酸ナトリウム CH₃COONa を混ぜた水溶液は、少量の酸や塩基を加えても、pH がほとんど変わりません。このような水溶液を、緩衝液といいます。"],[20,"水溶液中には、CH₃COOH と CH₃COO⁻ が、たくさんあります。"],[30,"酸 H⁺ を加えると、CH₃COO⁻ が受け取って、CH₃COOH になります。CH₃COO⁻ + H⁺ → CH₃COOH です。"],[44,"塩基 OH⁻ を加えると、CH₃COOH が反応します。CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O です。"],[54,"どちらも、H⁺ や OH⁻ が消費されるので、pH は、ほぼ一定に保たれます。"]],
 svg:function(){var o="";
  o+=cd10(24,44,752,64,.4)+tt(212,82,"弱酸 CH₃COOH",.6,19,"hv")+tt(400,82,"+",1,22,"nm")+tt(588,82,"その塩 CH₃COONa",1.4,19,"hv");
  o+=cd10(24,124,372,150,30)+tt(210,156,"酸を加える (H⁺)",30.4,18,"hv")+tt(210,196,"CH₃COO⁻ + H⁺",31,18,"nm")+tt(210,232,"→ CH₃COOH",32,22,"hv");
  o+=cd10(404,124,372,150,44)+tt(590,156,"塩基を加える (OH⁻)",44.4,18,"hv")+tt(590,196,"CH₃COOH + OH⁻",45,18,"nm")+tt(590,232,"→ CH₃COO⁻ + H₂O",46,20,"hv");
  o+=pill13(180,288,440,"H⁺ ・ OH⁻ が消費される → pH ほぼ一定",54,16,OR13);
  return o;}},
/* 6 緩衝液の pH */
{d:62,caps:[[0,"緩衝液の pH は、Ka の式から求められます。Ka = [CH₃COO⁻][H⁺] ÷ [CH₃COOH] を、[H⁺] について解きます。"],[16,"[H⁺] = Ka × [CH₃COOH] ÷ [CH₃COO⁻] です。弱酸と塩の濃度の比で決まります。"],[28,"例題です。0.10 mol/L の CH₃COOH 100 mL と、0.10 mol/L の CH₃COONa 100 mL を混ぜました。濃度は、どちらも 0.050 mol/L になります。"],[42,"比は 1 なので、[H⁺] = Ka = 2.7 × 10⁻⁵ mol/L。pH = 5 − 0.43 = 4.6 です。"],[54,"水を加えてうすめても、比が変わらないので、pH は変わりません。"]],
 svg:function(){var o="";
  o+=G(.6,fe12(110,92,"[H⁺] = Ka × ","[CH₃COOH]","[CH₃COO⁻]",.6,28,"var(--ink)"));
  o+=cd10(24,150,752,138,28)+tt(60,184,"CH₃COOH 0.050 mol/L ・ CH₃COO⁻ 0.050 mol/L",30,18,"nm","start")+tt(60,220,"比 = 1 → [H⁺] = Ka = 2.7 × 10⁻⁵ mol/L",42,18,"nm","start")+pill13(60,238,300,"pH = 5 − 0.43 = 4.6",44,19,OR13)+tt(440,258,"うすめても pH 不変",54,15,"hv","start");
  return o;}},
/* 7 まとめ */
{d:42,caps:[[0,"第20回のまとめです。"],[4,"塩の水溶液の性質は、強い方の性質が出ます。弱いイオンが水と反応する変化が、加水分解です。"],[16,"緩衝液は、弱酸とその塩の混合液で、少量の酸や塩基を加えても pH がほとんど変わりません。"],[28,"緩衝液の pH は、[H⁺] = Ka × [弱酸] ÷ [塩] で求めます。"]],
 svg:function(){var R=[["塩の液性","強酸 + 強塩基 = 中性 ・ 強酸 + 弱塩基 = 酸性 ・ 弱酸 + 強塩基 = 塩基性",4],["加水分解","弱酸や弱塩基のイオンが水と反応する ・ Kh = Kw ÷ Ka",10],["緩衝液","弱酸とその塩の混合液 ・ pH がほぼ一定",16],["緩衝液の pH","[H⁺] = Ka × [弱酸] ÷ [塩]",28]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(200,y+32,r[1],r[2]+.5,13,"hv","start");});
  o+=pill13(150,298,500,"緩衝液: pH が変わりにくい",32,14,OR13);return o;}}
];
addHd2(R20,1,[[0,50,"塩基性になる塩"]]);addHd2(R20,2,[[0,48,"酸性・中性の塩"]]);addHd2(R20,3,[[0,48,"塩の液性"]]);addHd2(R20,4,[[0,60,"加水分解の計算"]]);addHd2(R20,5,[[0,62,"緩衝液"]]);addHd2(R20,6,[[0,62,"緩衝液の pH"]]);addHd2(R20,7,[[0,42,"まとめ"]]);
askAdd(R20,askT({"q": "0.10 mol/L 酢酸と 0.10 mol/L 酢酸ナトリウム水溶液を同体積ずつ混ぜた。|この水溶液の pH は? (Ka = 2.7×10⁻⁵、log 2.7 = 0.43)", "ans": "pH 4.6", "ac": "答えは、pH 4.6 です。緩衝液では、水素イオン濃度は Ka かける 酸の濃度 割る 塩の濃度です。酢酸と酢酸イオンが同じ濃度なので、水素イオン濃度は Ka に等しく、pH は 5 ひく 0.43 で 4.6 です。", "g": ["酢酸 : 酢酸イオン = 1 : 1", "Ka = 2.7×10⁻⁵"], "s": ["[H⁺] = Ka × [CH₃COOH] / [CH₃COO⁻]", "= 2.7×10⁻⁵ × 1 = 2.7×10⁻⁵", "pH = 5 − log 2.7 = 4.57", "→ pH 4.6"], "think": 12}),7);
/* ========== 理論化学 第21回 溶解度積と沈殿平衡 ========== */
var R21=[
{d:6,caps:[[0,"理論化学の第21回は、溶解度積と沈殿平衡です。"]],svg:title1("溶解度積 ・ 沈殿の条件 ・ 共通イオン効果 ・ 分別沈殿")},
/* 1 溶解平衡 */
{d:50,caps:[[0,"塩化銀 AgCl は、水にほとんど溶けない塩です。それでも、ごくわずかに溶けています。"],[12,"固体の AgCl が溶ける速さと、イオンが固体にもどる速さが等しくなった状態が、溶解平衡です。AgCl(固) ⇌ Ag⁺ + Cl⁻ と表します。"],[28,"この平衡の平衡定数は、固体の濃度を一定として、[Ag⁺][Cl⁻] で表します。この積を、溶解度積 Ksp といいます。"],[40,"25 ℃ の AgCl では、Ksp = 1.8 × 10⁻¹⁰ (mol/L)² です。温度が一定なら一定です。"]],
 svg:function(){var o="",i;
  o+=cd10(24,44,300,240,.4)+G(.8,'<rect x="40" y="236" width="268" height="34" rx="4" style="fill:rgb(240,242,246);stroke:rgb(150,160,175);stroke-width:1.5"/>')+G(1,'<text x="174" y="258" text-anchor="middle" style="font:800 15px var(--sans);fill:rgb(20,24,32)">AgCl(白色の固体)</text>');
  for(i=0;i<4;i++){o+=dotc(80+i*60,190-(i%2)*20,9,"#9DB7E8",12+i*.4)+dotc(100+i*60,150+(i%2)*20,9,"#7FD6B2",12.2+i*.4);}
  o+=tt(174,84,"溶解平衡",.6,18,"hv")+tt(174,112,"(Ag⁺ と Cl⁻ が わずかに存在)",12,13,"nm");
  o+=tt(560,72,"AgCl(固) ⇌ Ag⁺ + Cl⁻",12.4,22,"hv");
  o+=cd10(360,110,416,80,28)+tt(568,140,"Ksp = [Ag⁺][Cl⁻]",28.4,24,"hv")+tt(568,172,"溶解度積 (固体は式に入れない)",29,14,"nm");
  o+=cd10(360,206,416,78,40)+tt(568,236,"25 ℃ の AgCl",40.2,15,"nm")+tt(568,268,"Ksp = 1.8 × 10⁻¹⁰ (mol/L)²",40.6,19,"hv");
  return o;}},
/* 2 沈殿の条件 */
{d:46,caps:[[0,"水溶液中のイオン濃度の積 [Ag⁺][Cl⁻] を、Ksp と比べると、沈殿するかどうかがわかります。"],[12,"積が Ksp より大きいと、溶けきれない分が、沈殿します。"],[24,"積が Ksp と等しいときは、ちょうど飽和した状態です。"],[34,"積が Ksp より小さいときは、まだ溶けることができます。沈殿しません。"]],
 svg:function(){var R=[["[Ag⁺][Cl⁻] > Ksp","沈殿する",12,RD13],["[Ag⁺][Cl⁻] = Ksp","ちょうど飽和",24,OR13],["[Ag⁺][Cl⁻] < Ksp","沈殿しない (未飽和)",34,TL13]],o="";
  R.forEach(function(r,i){var y=54+i*80,t=r[2]-10;o+=cardR(24,y,752,68,t)+G(t,'<rect x="24" y="'+y+'" width="8" height="68" rx="4" style="fill:'+r[3]+'"/>')+tt(52,y+44,r[0],t+.3,24,"hv","start")+tt(450,y+44,r[1],t+.6,24,"nm","start");});
  return o;}},
/* 3 飽和水溶液 */
{d:44,caps:[[0,"AgCl の飽和水溶液中の、イオンの濃度を求めましょう。溶けた AgCl は、Ag⁺ と Cl⁻ に、1 対 1 で分かれます。"],[14,"[Ag⁺] = [Cl⁻] = x mol/L とおくと、Ksp = x² = 1.8 × 10⁻¹⁰ です。"],[28,"x = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ mol/L です。わずかしか溶けていないことがわかります。"]],
 svg:function(){var o="";
  o+=tt(400,56,"AgCl(固) ⇌ Ag⁺ + Cl⁻",.5,24,"hv");
  o+=cd10(24,84,752,70,12)+tt(400,128,"[Ag⁺] = [Cl⁻] = x  →  Ksp = x² = 1.8 × 10⁻¹⁰",14,22,"hv");
  o+=cd10(24,176,752,100,26)+tt(400,214,"x = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ mol/L",28,22,"hv")+tt(400,252,"ごくわずかしか 溶けていない",34,16,"nm");
  return o;}},
/* 4 沈殿が生じるか */
{d:62,caps:[[0,"例題です。1.0 × 10⁻⁴ mol/L の AgNO₃ 水溶液 10 mL と、1.0 × 10⁻⁴ mol/L の NaCl 水溶液 10 mL を混ぜました。AgCl は沈殿するでしょうか。"],[18,"混ぜると体積が 2 倍になるので、濃度は半分になります。[Ag⁺] も [Cl⁻] も、5.0 × 10⁻⁵ mol/L です。"],[34,"イオン濃度の積は、5.0 × 10⁻⁵ × 5.0 × 10⁻⁵ = 2.5 × 10⁻⁹ です。"],[46,"Ksp = 1.8 × 10⁻¹⁰ より大きいので、AgCl の沈殿が生じます。"]],
 svg:function(){var o="";
  o+=cd10(24,44,752,58,.4)+tt(400,80,"1.0×10⁻⁴ mol/L AgNO₃ 10 mL + 1.0×10⁻⁴ mol/L NaCl 10 mL",.6,18,"hv");
  o+=cd10(24,118,752,164,18);
  o+=tt(60,152,"混合後 (体積 2 倍) : [Ag⁺] = [Cl⁻] = 5.0 × 10⁻⁵ mol/L",20,18,"nm","start")+tt(60,190,"[Ag⁺][Cl⁻] = 5.0×10⁻⁵ × 5.0×10⁻⁵ = 2.5 × 10⁻⁹",34,18,"nm","start");
  o+=tt(60,228,"2.5 × 10⁻⁹ > Ksp (1.8 × 10⁻¹⁰)",46,20,"hv","start")+pill13(480,208,260,"沈殿する",48,20,RD13);
  return o;}},
/* 5 共通イオン効果 */
{d:54,caps:[[0,"AgCl は、塩化ナトリウム水溶液中では、純水中より溶けにくくなります。"],[12,"0.10 mol/L の NaCl 水溶液では、[Cl⁻] はほぼ 0.10 mol/L です。Ksp = [Ag⁺][Cl⁻] より、[Ag⁺] = Ksp ÷ [Cl⁻] です。"],[28,"[Ag⁺] = 1.8 × 10⁻¹⁰ ÷ 0.10 = 1.8 × 10⁻⁹ mol/L です。"],[38,"純水中の 1.3 × 10⁻⁵ mol/L の、約 7000 分の 1 です。このように、共通するイオンを加えると、溶解度が小さくなることを、共通イオン効果といいます。"]],
 svg:function(){var o="";
  o+=cd10(24,44,372,100,.4)+tt(210,78,"純水中",.6,17,"nm")+tt(210,118,"[Ag⁺] = 1.3 × 10⁻⁵",.8,20,"hv");
  o+=cd10(404,44,372,100,12)+tt(590,78,"0.10 mol/L NaCl 中",12.2,17,"nm")+tt(590,118,"[Ag⁺] = 1.8 × 10⁻⁹",28.2,20,"hv");
  o+=G(14,fe12(110,206,"[Ag⁺] = ","Ksp","[Cl⁻]",14,22,"var(--ink)"))+tt(330,212,"= 1.8×10⁻¹⁰ ÷ 0.10",28.4,20,"nm","start");
  o+=pill13(150,252,500,"共通イオン効果 : 約 7000 分の 1 に",38,17,OR13);
  return o;}},
/* 6 分別沈殿 */
{d:66,caps:[[0,"Cl⁻ と CrO₄²⁻ が、どちらも 0.010 mol/L ずつ溶けている水溶液に、Ag⁺ を少しずつ加えます。どちらの沈殿が先にできるでしょうか。"],[16,"AgCl が沈殿し始める [Ag⁺] は、Ksp(AgCl) ÷ [Cl⁻] = 1.8 × 10⁻¹⁰ ÷ 0.010 = 1.8 × 10⁻⁸ mol/L です。"],[30,"Ag₂CrO₄ は、Ksp = [Ag⁺]²[CrO₄²⁻] = 3.6 × 10⁻¹² (mol/L)³ とします。沈殿し始める [Ag⁺] は、√(3.6 × 10⁻¹² ÷ 0.010) = 1.9 × 10⁻⁵ mol/L です。"],[46,"必要な Ag⁺ が少ない AgCl の白色沈殿が、先にできます。Cl⁻ がほぼ沈殿し終わると、Ag₂CrO₄ の赤褐色沈殿が現れます。このように、順に沈殿させて分けることを、分別沈殿といいます。"]],
 svg:function(){var o="";
  o+=cd10(24,44,752,56,.4)+tt(400,80,"Cl⁻ 0.010 mol/L ・ CrO₄²⁻ 0.010 mol/L に Ag⁺ を加える",.6,18,"hv");
  o+=cd10(24,116,372,110,16)+tt(210,148,"AgCl (白色)",16.4,19,"hv")+tt(210,184,"[Ag⁺] = 1.8 × 10⁻⁸ で沈殿開始",18,15,"nm")+pill13(80,196,260,"先に沈殿",46,16,TL13);
  o+=cd10(404,116,372,110,30)+tt(590,148,"Ag₂CrO₄ (赤褐色)",30.4,19,"hv")+tt(590,184,"[Ag⁺] = 1.9 × 10⁻⁵ で沈殿開始",32,15,"nm")+pill13(460,196,260,"あとで沈殿",47,16,RD13);
  o+=pill13(120,250,560,"必要な Ag⁺ が少ない方が 先に沈殿する",48,17,OR13);
  return o;}},
/* 7 まとめ */
{d:42,caps:[[0,"第21回のまとめです。"],[4,"沈殿平衡の平衡定数が、溶解度積 Ksp です。AgCl では Ksp = [Ag⁺][Cl⁻] です。"],[16,"イオン濃度の積が Ksp を超えると、沈殿します。"],[24,"共通するイオンが多いと、溶解度は小さくなります。"],[32,"必要な濃度が小さい方の沈殿が先にできます。これが分別沈殿です。"]],
 svg:function(){var R=[["溶解度積","Ksp = [Ag⁺][Cl⁻] ・ 温度だけで決まる",4],["沈殿の条件","イオン濃度の積 > Ksp → 沈殿する",16],["共通イオン効果","共通するイオンが多い → 溶けにくい",24],["分別沈殿","沈殿し始める濃度が小さい方が先",32]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,14,"hv","start");});
  o+=pill13(150,298,500,"積 > Ksp なら 沈殿する",36,14,OR13);return o;}}
];
addHd2(R21,1,[[0,50,"溶解度積"]]);addHd2(R21,2,[[0,46,"沈殿の条件"]]);addHd2(R21,3,[[0,44,"飽和水溶液"]]);addHd2(R21,4,[[0,62,"沈殿が生じるか"]]);addHd2(R21,5,[[0,54,"共通イオン効果"]]);addHd2(R21,6,[[0,66,"分別沈殿"]]);addHd2(R21,7,[[0,42,"まとめ"]]);
askAdd(R21,askT({"q": "AgCl の溶解度積は 1.8×10⁻¹⁰ (mol/L)²。0.010 mol/L NaCl 水溶液 1 L に|AgCl は最大何 mol 溶けるか。純水の場合の何分の 1 か。(√1.8 = 1.34)", "ans": "1.8×10⁻⁸ mol・約 1/750", "ac": "答えは、1.8×10⁻⁸ mol で、純水の約750分の1です。塩化物イオンが 0.010 mol/L あるので、銀イオンは Ksp 割る 0.010 まで。純水では、銀イオンと塩化物イオンが等しく、ルート Ksp で 1.34×10⁻⁵ です。共通イオン効果です。", "g": ["Ksp = [Ag⁺][Cl⁻] = 1.8×10⁻¹⁰", "[Cl⁻] = 0.010 mol/L"], "s": ["NaCl 中:[Ag⁺] = 1.8×10⁻¹⁰ / 0.010 = 1.8×10⁻⁸", "純水:[Ag⁺] = √(1.8×10⁻¹⁰) = 1.34×10⁻⁵", "1.34×10⁻⁵ / 1.8×10⁻⁸ ≒ 750", "→ 1.8×10⁻⁸ mol ・ 約 1/750"], "think": 12}),7);
/* ========== 理論化学 第3回 混合気体と分圧 ========== */
function box3(x,y,w,h,t,ns,sp){/* ns=[[col,個数],…] 容器の中を跳ね回る粒子 */var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>'),k=0;
  ns.forEach(function(g){for(var i=0;i<g[1];i++){o+=bnc(x+5,y+5,x+w-5,y+h-5,7,g[0],t,(sp||60)+(k%4)*18,(sp||60)*.8+(k%3)*16,x+20+(k*37)%(w-40),y+20+(k*53)%(h-40));k++;}});return o;}
function bar3(x,base,h,w,col,t,lab,val){return G(t,'<rect x="'+x+'" y="'+(base-h)+'" width="'+w+'" height="'+h+'" rx="3" style="fill:'+col+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/>')+tc12(x+w/2,base+18,lab,t+.2,14,INK13)+(val?tc12(x+w/2,base-h-8,val,t+.3,13,INK13):"");}
function WIN0(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(2)+'s linear;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g><style>@keyframes trwin{from{opacity:1}to{opacity:1}}</style>';}
var R3=[
{d:6,caps:[[0,"理論化学の第3回は、混合気体と分圧です。いくつかの気体が、混ざったときの、圧力の考え方を見ていきます。"]],svg:title1("全圧と分圧・ドルトンの法則")},
/* 1 分圧 */
{d:66,caps:[[0,"2種類以上の気体が、混ざった気体を、混合気体といいます。たとえば、空気は、窒素と酸素などの、混合気体です。"],[12,"混合気体の圧力を、全圧といいます。全圧は、すべての分子が、壁に衝突して、生じる圧力です。"],[26,"ここで、気体 A の分子だけが、その容器を、1つで占めたと考えます。そのときの圧力を、A の分圧といいます。B の分圧も、同じです。"],[44,"全圧は、各成分気体の分圧の、和に等しくなります。これを、ドルトンの分圧の法則といいます。P = P_A + P_B です。"],[58,"理想気体では、分子どうしが、影響し合わないので、この法則が成り立ちます。"]],
 svg:function(){var o="";
  o+=box3(30,56,380,250,.6,[[GC1,8],[GB1,5]],70)+tc12(220,326,"混合気体(A:橙、B:青)",.8,13,"var(--muted)");
  o+=G(28,'<rect x="450" y="46" width="330" height="270" rx="12" class="card"/><path d="M470 290 H760" style="stroke:var(--ink);stroke-width:2"/>');
  o+=bar3(490,290,110,60,GC1,30,"P_A","分圧")+bar3(580,290,70,60,GB1,34,"P_B","分圧");
  o+=G(44,'<rect x="680" y="'+(290-70)+'" width="64" height="70" rx="3" style="fill:'+GB1+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/><rect x="680" y="'+(290-180)+'" width="64" height="110" rx="3" style="fill:'+GC1+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/>')+tc12(712,308,"全圧 P",44.2,14,INK13);
  o+=G(46,pill13(470,64,290,"P = P_A + P_B",46,17,OR13));
  return o;}},
/* 2 分圧と物質量 */
{d:66,caps:[[0,"分圧は、気体の物質量で決まります。成分気体 A、B が、同じ温度、同じ体積の容器に、入っているとします。"],[10,"A の物質量が n_A のとき、A だけで P_A V = n_A R T が成り立ちます。B も、同様です。"],[24,"全圧は、P V = (n_A + n_B) R T。この2式から、P_A ÷ P = n_A ÷ (n_A + n_B) となります。"],[38,"n_A ÷ (n_A + n_B) を、A のモル分率といいます。分圧は、全圧に、モル分率をかけた値です。"],[50,"例として、水素 0.30 mol と、酸素 0.10 mol の混合気体で、全圧が 1.0 × 10⁵ Pa のとき、水素の分圧は、7.5 × 10⁴ Pa、酸素の分圧は、2.5 × 10⁴ Pa です。"]],
 svg:function(){var o="";
  o+=box3(30,56,260,200,.6,[[GC1,6],[GB1,2]],60)+tc12(160,278,"A : B = 6 : 2 = 3 : 1",.8,14,INK13);
  o+=G(10,'<rect x="320" y="46" width="460" height="108" rx="12" class="card"/>')+G(12,fe12(350,98,"P_A =","n_A","n_A + n_B",12,20,"var(--ink)"))+G(14,tt(540,106,"× P",14,20,"hv","start"))+G(36,tc12(550,140,"分圧 = モル分率 × 全圧",36,14,OR13));
  o+=G(30,'<rect x="320" y="166" width="460" height="152" rx="12" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(550,190,"H₂ 0.30 mol + O₂ 0.10 mol ・ P = 1.0×10⁵ Pa",30.2,13.5,INK13);
  o+=G(50,fe12(350,244,"P_H₂ = 1.0×10⁵ ×","0.30","0.40",50,17,"var(--ink)"))+G(56,tt(600,252,"= 7.5×10⁴ Pa",56,17,"hv","start"))+G(58,fe12(350,288,"P_O₂ = 1.0×10⁵ ×","0.10","0.40",58,17,"var(--ink)"))+G(62,tt(600,296,"= 2.5×10⁴ Pa",62,17,"hv","start"));
  return o;}},
/* 3 は思考問題 */
/* 3(→4) 平均分子量 */
{d:56,caps:[[0,"混合気体を、1種類の気体のように、見たときの、分子量を、平均分子量といいます。"],[10,"各成分の、分子量に、モル分率をかけて、足し合わせます。"],[22,"空気は、体積の割合で、窒素 4、酸素 1 の混合気体とみなせます。窒素の分子量は 28、酸素は 32 です。"],[36,"平均分子量は、28 × 5分の 4 + 32 × 5分の 1 = 28.8 です。およそ 29 です。"],[48,"29 より小さい分子量の気体は、空気より軽く、大きい気体は、空気より重くなります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="30" y="56" width="400" height="48" rx="6" style="fill:'+GB1+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+G(24,'<rect x="30" y="56" width="320" height="48" rx="6" style="fill:'+GB1+';fill-opacity:.75;stroke:var(--ink);stroke-width:1.6"/><rect x="350" y="56" width="80" height="48" rx="6" style="fill:'+GC1+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.6"/>')+tc12(190,86,"N₂ (M = 28) 4",24.2,15,INK13)+tc12(390,86,"O₂ 1",24.4,14,INK13)+tc12(230,50,"空気 = 体積比 N₂ : O₂ = 4 : 1",24.6,13,"var(--muted)");
  o+=G(10,'<rect x="450" y="56" width="330" height="48" rx="12" class="card"/>')+G(12,tt(466,86,"M = M_A x_A + M_B x_B",12,16,"hv","start"));
  o+=G(36,fe12(60,184,"M = 28 ×","4","5",36,22,"var(--ink)"))+G(38,fe12(250,184,"+ 32 ×","1","5",38,22,"var(--ink)"))+G(42,tt(430,192,"= 28.8",42,26,"hv","start"))+G(44,tt(580,192,"≒ 29",44,26,"hv","start"));
  o+=G(48,'<rect x="30" y="240" width="350" height="66" rx="12" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(205,268,"M < 29 → 空気より軽い",48.2,16,BL13)+tc12(205,294,"H₂・He・CH₄・NH₃ など",48.6,13,"var(--muted)")+G(50,'<rect x="410" y="240" width="370" height="66" rx="12" style="fill:'+RD13+';fill-opacity:.1;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(595,268,"M > 29 → 空気より重い",50.2,16,RD13)+tc12(595,294,"CO₂・Cl₂・SO₂ など",50.6,13,"var(--muted)");
  return o;}},
/* 4(→5) コックをあける */

{d:76,caps:[[0,"2つの容器を、コックのついた管で、つなぎます。左の容器 A には、窒素が、2.0 L、3.0 × 10⁵ Pa で入っています。右の容器 B には、酸素が、3.0 L、1.0 × 10⁵ Pa で入っています。温度は、一定とします。"],[22,"コックを開くと、気体は、混ざり合って、全体に、広がります。"],[32,"混ざっても、窒素と酸素は、互いに影響しないので、それぞれの気体が、ボイルの法則で、体積が 5.0 L に、広がったと考えます。"],[48,"窒素の圧力は、3.0 × 10⁵ に、5分の 2 をかけて、1.2 × 10⁵ Pa。酸素は、1.0 × 10⁵ に、5分の 3 をかけて、6.0 × 10⁴ Pa です。"],[66,"全圧は、足して、1.8 × 10⁵ Pa です。"]],
 svg:function(){var o="";
  /* 0〜32 秒: コックでつないだ 2 つの容器 */
  var two=G(.6,'<rect x="30" y="56" width="200" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/><rect x="230" y="108" width="60" height="26" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:2.4"/><rect x="290" y="56" width="300" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>')+tc12(130,208,"A: N₂ 2.0 L",.8,14,GB1)+tc12(130,226,"3.0×10⁵ Pa",.8,13,"var(--muted)")+tc12(440,208,"B: O₂ 3.0 L",.8,14,GC1)+tc12(440,226,"1.0×10⁵ Pa",.8,13,"var(--muted)")+tc12(259,82,"コック",.9,12,INK13);
  o+=WIN0(0,32,two);
  o+=WIN0(.8,22.6,'<rect x="252" y="96" width="14" height="50" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');
  /* 粒子は必ず容器の中だけを動く。コックを開いたら、管を通って少しずつ行き来し、最後は両方の容器に 2 : 3 で広がる */
  function WIN(a,b,inner){return '<g style="opacity:0;animation:trwin '+(b-a).toFixed(2)+'s linear;animation-delay:calc('+a.toFixed(2)+'s - var(--t,0s))">'+inner+'</g>';}
  o+='<style>@keyframes trwin{from{opacity:1}to{opacity:1}}</style>';
  var k=0;function P(x0,x1,list,d){var q="";list.forEach(function(c){for(var j=0;j<c[1];j++){k++;q+=bnc(x0,61,x1,181,6,c[0],d,48+(k*17)%40,40+(k*23)%38,x0+10+(k*37)%(x1-x0-20),70+(k*29)%100);}});return q;}
  var A0=[[GB1,16]],B0=[[GC1,8]],A1=[[GB1,11],[GC1,1]],B1=[[GB1,5],[GC1,7]],A2=[[GB1,6],[GC1,3]],B2=[[GB1,10],[GC1,5]];
  o+=WIN(0,26,P(35,225,A0,.6)+P(295,585,B0,.6));
  o+=WIN(26,32,P(35,225,A1,0)+P(295,585,B1,0));
  /* 管の中を行き来する粒子(コックを開いてから) */
  var fl='';[[GB1,0,70,2.2,0],[GC1,70,-70,2.6,.7],[GB1,0,70,2.4,1.3],[GC1,70,-70,2.0,1.9]].forEach(function(f){fl+='<circle class="mv" cx="'+(226+f[1])+'" cy="121" r="5.5" style="fill:'+f[0]+';--mx:'+f[2]+'px;--my:0px;--dur:'+f[3]+'s;--d:'+(22+f[4])+'s"/>';});
  o+=WIN(22,32,G(22,fl));
  o+=WIN(23,32,G(23,'<rect x="252" y="96" width="14" height="50" rx="3" transform="rotate(90 259 121)" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>'));
  /* 31.4 秒〜: 1 つの大きな 5.0 L の容器に変わり、N₂ と O₂ がまんべんなく広がる */
  o+=G(31.4,'<rect x="30" y="56" width="560" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  o+=G(31.4,P(35,585,[[GB1,16],[GC1,8]],31.4));
  o+=tc12(310,208,"全体 5.0 L",32.4,16,INK13)+tc12(150,232,"N₂: 2.0 L → 5.0 L",33,14,GB1)+tc12(470,232,"O₂: 3.0 L → 5.0 L",33.6,14,GC1);
  o+=G(36,'<rect x="30" y="262" width="740" height="56" rx="12" class="card"/>')+G(48,fe12(50,292,"N₂:  3.0×10⁵ ×","2.0","5.0",48,16,"var(--ink)"))+G(50,tt(260,298,"= 1.2×10⁵ Pa",50,16,"hv","start"))+G(52,fe12(400,292,"O₂:  1.0×10⁵ ×","3.0","5.0",52,16,"var(--ink)"))+G(54,tt(610,298,"= 6.0×10⁴ Pa",54,16,"hv","start"));
  o+=G(66,tc12(660,100,"全圧 1.8×10⁵ Pa",66,15,OR13));
  return o;}},
/* 5(→6) 水上置換 */
{d:76,caps:[[0,"水にとけにくい気体は、水上置換で、集めます。水を満たした容器を、水そうに、逆さに立て、気体を、水と置きかえます。"],[14,"この気体には、水蒸気が、混じっています。水面からは、水が蒸発して、水蒸気になっているからです。"],[26,"一定の温度で、液体の水と、水蒸気が、つり合うときの、水蒸気の圧力を、飽和蒸気圧といいます。27 ℃ では、約 3.6 × 10³ Pa です。"],[42,"容器の内外の、水面を、そろえると、容器内の気体の全圧は、大気圧と、等しくなります。全圧 = 集めた気体の分圧 + 水蒸気の分圧、です。"],[58,"大気圧が 1.0 × 10⁵ Pa なら、集めた気体の分圧は、1.0 × 10⁵ − 3.6 × 10³ = 9.6 × 10⁴ Pa です。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="40" y="226" width="300" height="80" rx="8" style="fill:rgb(90,160,230);fill-opacity:.42;stroke:var(--ink);stroke-width:2.4"/>')+tc12(190,326,"水そう",.8,12,"var(--muted)");
  o+=G(2,'<path d="M130 80 V270 M220 80 V270" style="stroke:var(--ink);stroke-width:3"/><rect x="132" y="236" width="86" height="30" style="fill:rgb(90,160,230);fill-opacity:.42"/><path d="M130 80 H220" style="stroke:var(--ink);stroke-width:3"/>');
  o+=G(4,'<rect x="132" y="82" width="86" height="154" style="fill:#EAF3FA;fill-opacity:.55"/>');
  for(i=0;i<6;i++)o+=bnc(134,86,216,232,6,GG1,5,50+(i%3)*14,44+(i%2)*14,140+(i*13)%60,100+(i*29)%110);
  for(i=0;i<3;i++)o+=bnc(134,86,216,232,4,"#8FD3F4",15,40+(i%3)*14,36,150+(i*20),150+(i*29)%60);
  o+=G(15,tc12(260,150,"水蒸気",15,13,"#2A8FC8","start")+tc12(260,128,"集めた気体",5.4,13,GG1,"start"));
  o+=G(42,a10(300,246,300,216,42,RD13,3)+tc12(300,204,"大気圧 P",42,13,RD13))+G(42.4,tc12(190,70,"全圧 = 大気圧",42.4,13,OR13));
  o+=G(26,'<rect x="370" y="46" width="410" height="108" rx="12" class="card"/>')+tc12(575,72,"飽和蒸気圧(27 ℃)",26.2,14,INK13)+tc12(575,108,"水蒸気の圧力 ≒ 3.6×10³ Pa",26.4,18,"#2A8FC8")+tc12(575,136,"液体の水とつり合うときの蒸気の圧力",27,12.5,"var(--muted)");
  o+=G(44,'<rect x="370" y="168" width="410" height="60" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(575,205,"P = P_気体 + P_水蒸気",44.2,19,OR13);
  o+=G(58,'<rect x="370" y="242" width="410" height="64" rx="12" class="card"/>')+tc12(575,270,"P_気体 = 1.0×10⁵ − 3.6×10³",58.2,16,INK13)+tc12(575,296,"= 9.6×10⁴ Pa",60,18,OR13);
  return o;}},
/* 6(→7) 反応と分圧 */
{d:70,caps:[[0,"反応が起こると、分圧は、どうなるでしょうか。同じ温度、同じ体積の容器では、分圧は、物質量に比例します。"],[12,"水素 4.0 × 10⁴ Pa と、酸素 4.0 × 10⁴ Pa を、同じ容器に入れて、完全に、燃焼させます。生じた水は、液体とし、体積は、無視します。"],[28,"2H₂ + O₂ → 2H₂O より、水素と酸素は、2 対 1 で反応します。水素 4 に対して、酸素は 2 が反応し、2 が、余ります。"],[46,"反応後は、水素はなくなり、酸素の分圧が、2.0 × 10⁴ Pa だけ残ります。全圧も、2.0 × 10⁴ Pa です。"],[60,"このように、分圧の比は、物質量の比なので、反応式の、係数の比で、変化を追えます。"]],
 svg:function(){var o="",i;
  o+=box3(30,56,260,150,.6,[[GB1,4],[GC1,4]],55)+tc12(160,226,"反応前",.8,15,INK13)+tc12(160,248,"H₂ 4.0×10⁴ Pa(青)",.8,13,GB1)+tc12(160,268,"O₂ 4.0×10⁴ Pa(橙)",.8,13,GC1);
  o+=G(16,a10(300,130,400,130,16,OR13,3))+G(16.2,tc12(350,116,"燃焼",16.2,14,OR13))+G(16.4,tc12(350,152,"2H₂ + O₂ → 2H₂O",16.4,12,INK13));
  o+=G(28,box3(410,56,260,150,28,[[GC1,2]],55))+G(46,'<rect x="414" y="196" width="252" height="8" style="fill:#7DC3EB;fill-opacity:.9"/>')+tc12(540,226,"反応後",46.2,15,INK13)+tc12(540,248,"O₂ 2.0×10⁴ Pa",46.4,13,GC1)+tc12(540,268,"H₂O は液体(体積は無視)",46.6,12.5,"var(--muted)");
  o+=G(32,'<rect x="30" y="284" width="740" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,307,"H₂ 4 : O₂ 4 → H₂ 4 と O₂ 2 が反応 → O₂ 2 が残る",32.2,14.5,OR13);
  return o;}}
];
addHd2(R3,1,[[0,66,"全圧と分圧"]]);addHd2(R3,2,[[0,66,"分圧とモル分率"]]);addHd2(R3,3,[[0,56,"平均分子量"]]);addHd2(R3,4,[[0,76,"コックを開く"]]);addHd2(R3,5,[[0,76,"水上置換と飽和蒸気圧"]]);addHd2(R3,6,[[0,70,"反応と分圧"]]);
askAdd(R3,askT({"q": "2.0 L の容器に N₂ 0.10 mol、3.0 L の容器に O₂ 0.15 mol を入れ、27 ℃ で|コックを開いて混合した。全圧と O₂ の分圧は何 Pa か。(R = 8.3×10³)", "ans": "1.2×10⁵ Pa・7.5×10⁴ Pa", "ac": "答えは、全圧 1.2×10⁵ Pa、酸素の分圧 7.5×10⁴ Pa です。全体は 0.25 mol が 5.0 L に広がるので、状態方程式で全圧を出し、酸素のモル分率 0.60 をかけます。", "g": ["N₂ 0.10 mol(2.0 L)", "O₂ 0.15 mol(3.0 L) ・ 300 K"], "s": ["混合後:0.25 mol が 5.0 L に", "全圧 = 0.25 × 8.3×10³ × 300 / 5.0 ≒ 1.2×10⁵ Pa", "O₂ のモル分率 = 0.15 / 0.25 = 0.60", "→ O₂ の分圧 ≒ 7.5×10⁴ Pa"], "think": 12}),3);
R3.push({d:48,caps:[[0,"第3回のまとめです。"],[4,"混合気体の全圧は、各成分の分圧の和です。ドルトンの分圧の法則です。"],[16,"分圧は、全圧にモル分率をかけた値です。分圧の比は、物質量の比に等しくなります。"],[28,"コックを開くときは、各気体を別々に、ボイルの法則で考えます。水上置換では、全圧から、水蒸気圧を、引きます。"],[40,"反応前後の分圧は、反応式の係数の比で、追うことができます。"]],
 svg:function(){var R=[["ドルトンの法則","P = P_A + P_B(全圧 = 分圧の和)",4],["分圧","P_A = P × n_A/(n_A+n_B)(モル分率 × 全圧)",16],["コック・水上置換","各気体を別々に ボイル、P = P_気体 + P_水蒸気",28],["反応と分圧","分圧比 = 物質量比 = 係数の比",40]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"気体は、成分ごとに別々に考える",44,14,OR13);return o;}});
addHd2(R3,R3.length-1,[[0,48,"まとめ"]]);
/* 添字(P_A など)を表示用に変換 */
(function(){var re=/_(O₂|H₂|[AB]|気体|水蒸気)/g;
  R3.forEach(function(s){var f=s.svg;s.svg=function(p,e){return f(p,e).replace(re,function(m,x){return '<tspan dy="0.26em" font-size="68%">'+x+'</tspan><tspan dy="-0.26em">​</tspan>';});};
    s.caps=s.caps.map(function(c){return [c[0],c[1].replace(re,function(m,x){return '<sub>'+x+'</sub>';})];});});})();
INSX(3,R3,3,EXR(42,[[0,"分圧を、求めてみましょう。窒素 0.40 mol と、酸素 0.10 mol の、混合気体の全圧が、1.0 × 10⁵ Pa のとき、それぞれの分圧は、いくらでしょうか。"],[8,"まず、モル分率です。窒素は、0.40 を、全体の 0.50 で割って、0.80。酸素は、0.20 です。"],[16,"分圧は、全圧に、モル分率をかけます。窒素は、1.0 × 10⁵ × 0.80 で、8.0 × 10⁴ Pa。"],[24,"酸素は、1.0 × 10⁵ × 0.20 で、2.0 × 10⁴ Pa です。足すと、全圧に、もどります。"],[34,"分圧 = 全圧 × モル分率、と覚えましょう。"]],
 "分圧をモル分率から求める",["N₂ 0.40 mol と O₂ 0.10 mol の混合気体の全圧が 1.0 × 10⁵ Pa のとき、","それぞれの分圧は何 Pa か。"],
 [[8,{f:["N₂ のモル分率 =","0.40","0.40 + 0.10","= 0.80(O₂ は 0.20)"]}],[16,"P(N₂) = 1.0×10⁵ × 0.80 = 8.0×10⁴ Pa"],[24,"P(O₂) = 1.0×10⁵ × 0.20 = 2.0×10⁴ Pa"]],
 [26,"8.0×10⁴ ・ 2.0×10⁴ Pa"],[34,"分圧 = 全圧 × モル分率"]),"例題 分圧の計算","N₂ 0.40 mol・O₂ 0.10 mol、全圧 1.0×10⁵ Pa → 8.0×10⁴ Pa と 2.0×10⁴ Pa。分圧 = 全圧 × モル分率。");
/* ========== 理論化学 第4回 理想気体と実在気体【発展】 ========== */
function box4(x,y,w,h,t,r,n,col,sp,dash){var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  for(var i=0;i<n;i++)o+=bnc(x+5,y+5,x+w-5,y+h-5,r,col,t,(sp||55)+(i%4)*14,(sp||55)*.8+(i%3)*12,x+20+(i*41)%(w-40),y+20+(i*57)%(h-40));return o;}
/* 分子間力のある粒子: 近づくとヒュッと寄って、くっついたまま動きが鈍くなる(あらかじめ計算して CSS のキーフレームにする) */
var IPMN=0;
function ipm(x0,y0,x1,y1,n,r,col,d,seed,T,A){return ipmDraw(ipmSim(x0,y0,x1,y1,n,r,seed,T,A),r,col,d,T||40);}
function ipmSim(x0,y0,x1,y1,n,r,seed,T,A){
  /* A: 分子間力の強さ(0 なら力なし)。近づくと少し引き寄せられて曲がるが、くっつかずに離れていく */
  A=A===undefined?1:A;T=T||40;var rnd=lcg(seed||7),P=[],i,j,k,dt=1/60,st=.2;
  for(i=0;i<n;i++){var a=rnd()*6.283,v=60+rnd()*20,px,py,ok=false,tr=0;
    while(!ok&&tr++<200){px=x0+r+2+rnd()*(x1-x0-2*r-4);py=y0+r+2+rnd()*(y1-y0-2*r-4);ok=P.every(function(q){return Math.hypot(q.x-px,q.y-py)>4.5*r;});}
    P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,tr:[]});}
  var Rc=7*r,ns=Math.round(T/dt),every=Math.round(st/dt),E0=P.reduce(function(s,p){return s+p.vx*p.vx+p.vy*p.vy;},0);
  for(k=0;k<=ns;k++){
    if(k%every===0)P.forEach(function(p){p.tr.push([p.x,p.y]);});
    for(i=0;i<n;i++)for(j=i+1;j<n;j++){var p=P[i],q=P[j],dx=q.x-p.x,dy=q.y-p.y,dd=Math.hypot(dx,dy)||1e-6,ux=dx/dd,uy=dy/dd;
      if(A&&dd<Rc&&dd>2*r){var f=A*2600*r/(dd*dd)*(1-dd/Rc);p.vx+=f*ux*dt;p.vy+=f*uy*dt;q.vx-=f*ux*dt;q.vy-=f*uy*dt;}
      if(dd<2*r){var ov=(2*r-dd)/2;p.x-=ux*ov;p.y-=uy*ov;q.x+=ux*ov;q.y+=uy*ov;var vn=(q.vx-p.vx)*ux+(q.vy-p.vy)*uy;if(vn<0){p.vx+=vn*ux;p.vy+=vn*uy;q.vx-=vn*ux;q.vy-=vn*uy;}}}
    /* 全体の運動エネルギーを保つ(くっついて止まらない・暴れない) */
    var E=P.reduce(function(s,p){return s+p.vx*p.vx+p.vy*p.vy;},0),sc=E>0?Math.sqrt(E0/E):1;
    P.forEach(function(p){p.vx*=sc;p.vy*=sc;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.x<x0+r){p.x=x0+r;p.vx=Math.abs(p.vx);}if(p.x>x1-r){p.x=x1-r;p.vx=-Math.abs(p.vx);}
      if(p.y<y0+r){p.y=y0+r;p.vy=Math.abs(p.vy);}if(p.y>y1-r){p.y=y1-r;p.vy=-Math.abs(p.vy);}});}
  return P;
}
function ipmDraw(P,r,col,d,T){var id="ipm"+(IPMN++),o="",css="";
  P.forEach(function(p,i){var nm=id+"_"+i,m=p.tr.length-1;css+="@keyframes "+nm+"{";p.tr.forEach(function(c,k){css+=(k/m*100).toFixed(2)+"%{transform:translate("+c[0].toFixed(1)+"px,"+c[1].toFixed(1)+"px)}";});css+="}";
    o+='<g style="--d:'+d+'s;animation:'+nm+' '+T+'s linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))"><circle cx="0" cy="0" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g>';});
  return G(d,'<style>'+css+'</style>'+o);
}
/* 分子自身の体積を「くり抜いて」集め、容器の体積から引く様子
   d0: 動き始め、tf: 止める、th: くり抜く、tm: 穴を隅に集める、tl: 名前を付ける */
function vbx(x,y,w,h,r,n,col,seed,d0,tf,th,tm,tl,lab){
  var T=Math.max(2,tf-d0+.5),P=ipmSim(x+5,y+5,x+w-5,y+h-5,n,r,seed,T,0),k=Math.min(P[0].tr.length-1,Math.round((tf-d0)/.2)),o="",css="",id="vbx"+(IPMN++);
  o+=G(d0,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  var P2=P.map(function(p){return {tr:p.tr.slice(0,k+1)};});o+=ko(th,ipmDraw(P2,r,col,d0,Math.max(.2,k*.2)));
  var still=P.map(function(p){var c=p.tr[k];return '<circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/>';}).join("");

  var cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),bw=cols*2*r,bh=rows*2*r,bx=x+w-6-bw,by=y+h-6-bh,hs="";
  P.forEach(function(p,i){var c=p.tr[k],tx=bx+r+(i%cols)*2*r,ty=by+r+Math.floor(i/cols)*2*r,nm=id+"_"+i;
    css+="@keyframes "+nm+"{0%{transform:translate("+c[0].toFixed(1)+"px,"+c[1].toFixed(1)+"px)}100%{transform:translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px)}}";
    hs+='<g style="--d:'+tm+'s;animation:'+nm+' 1.4s ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))"><circle cx="0" cy="0" r="'+(r-.5)+'" style="fill:#0B1630;stroke:#fff;stroke-width:1.4;stroke-dasharray:3 2.5"/></g>';});
  o+=G(th,'<style>'+css+'</style>'+hs);
  /* 残りの空間(V − nb)と、集めた分子の体積(nb) */
  o+=G(tl,'<path d="M'+x+' '+y+' h'+w+' v'+h+' h'+(-w)+' Z M'+bx+' '+by+' v'+bh+' h'+bw+' v'+(-bh)+' Z" style="fill:'+BL13+';fill-opacity:.22;fill-rule:evenodd"/><rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" style="fill:none;stroke:'+OR13+';stroke-width:2.6"/>');
  o+=G(tl,tt(bx-8,by+bh/2+5,lab&&lab[1]||"nb",tl,Math.min(16,h/6),"hv","end"));
  o+=G(tl+.6,tt(x+(w-bw)/2,y+h/2-4,lab&&lab[0]||"V − nb",tl+.6,Math.min(18,h/5),"nm"));
  return o;}
function box4i(x,y,w,h,t,r,n,col,seed,T,A){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>')+ipm(x+5,y+5,x+w-5,y+h-5,n,r,col,t,seed,T,A);}
var R4=[
{d:6,caps:[[0,"理論化学の第4回は、理想気体と実在気体です。発展的な内容です。理想気体からの、ずれを考えます。"]],svg:title1("理想気体と実在気体【発展】")},
/* 1 理想気体とは */
{d:64,caps:[[0,"これまで使ってきた、状態方程式 PV = nRT は、理想気体という、仮想の気体について、成り立つ式です。"],[12,"理想気体は、2つの約束を、満たす気体です。1つ目は、分子自身の、大きさがない、ということです。"],[26,"2つ目は、分子の間に、引き合う力、分子間力が、はたらかない、ということです。"],[38,"この気体では、どんな温度、どんな圧力でも、PV = nRT が、そのまま成り立ちます。"],[52,"ところが、本物の気体、実在気体には、分子の大きさも、分子間力も、あります。"]],
 svg:function(){var o="";
  o+=box4(30,56,360,190,.6,3,9,GB1,60)+tc12(210,272,"理想気体(仮想の気体)",.8,15,INK13);
  o+=ko(50,chip17(430,60,340,40,"① 分子自身の大きさが ない",12,GB1,15)+chip17(430,114,340,40,"② 分子間力が はたらかない",26,GB1,15)+G(38,'<rect x="430" y="176" width="340" height="70" rx="12" class="card"/>')+tc12(600,220,"PV = nRT",38.2,28,OR13));
  o+=G(50,box4i(430,56,340,190,50,10,7,GC1,11,16,5))+G(50.2,tc12(600,272,"実在気体(大きさ・分子間力あり)",50.2,15,INK13));
  o+=pill13(110,294,580,"理想気体は、計算を簡単にするための、モデル",58,15,OR13);
  return o;}},
/* 2 圧縮因子Z */
{d:72,caps:[[0,"理想気体からの、ずれを、数字で表してみましょう。PV を、nRT で割った値を、Z とします。"],[13,"理想気体なら、Z は、どんな圧力でも、いつも 1 です。"],[24,"グラフの横軸は圧力、縦軸は Z です。理想気体は、Z = 1 の、水平な線になります。"],[38,"実在気体は、この線から、ずれます。水素は、圧力が高いほど、Z が、1 より大きくなります。"],[54,"二酸化炭素などは、まず、1 より小さくなり、さらに圧力が高くなると、1 より大きくなります。"]],
 svg:function(){var o="";
  o+=G(.6,'<path d="M70 50 V290 H470" style="stroke:var(--ink);stroke-width:2.4;fill:none"/>')+tc12(270,314,"圧力 P →",.8,14,INK13)+tc12(46,46,"Z",.8,16,INK13)+tc12(56,194,"1",.8,14,INK13);
  o+=G(24,'<path d="M70 190 H460" style="stroke:var(--ink);stroke-width:2.2;stroke-dasharray:7 5;fill:none"/>')+tc12(160,214,"理想気体 Z = 1",24.2,13,INK13);
  o+=dr15("M72 188 C190 182 320 150 450 108",38,6,BL13,3.6)+tc12(400,96,"水素 H₂",42,13,BL13);
  o+=dr15("M72 190 C130 234 190 268 250 268 C320 268 380 214 450 126",54,8,OR13,3.6)+tc12(360,278,"二酸化炭素 CO₂ など",58,13,OR13);
  o+=G(2,'<rect x="500" y="50" width="280" height="110" rx="12" class="card"/>')+G(4,fe12(540,100,"Z =","PV","nRT",4,24,"var(--ink)"))+tc12(640,148,"(圧縮因子)",6,13,"var(--muted)");
  o+=G(13,'<rect x="500" y="176" width="280" height="50" rx="12" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(640,208,"理想気体:Z = 1",13.2,17,BL13);
  o+=G(30,'<rect x="500" y="240" width="280" height="50" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(640,272,"実在気体:Z ≠ 1",30.2,17,OR13);
  return o;}},
/* 3 ずれの原因 */
{d:76,caps:[[0,"ずれの原因は、2つあります。"],[5,"1つ目は、分子自身の、体積です。分子が、大きさを持つと、分子が動き回れる空間は、容器の体積より、せまくなります。"],[22,"そのぶん、壁にぶつかる回数が増え、圧力は、理想気体より、高くなります。Z は、1 より大きくなります。"],[40,"2つ目は、分子間力です。分子どうしが、引き合うと、壁を押す力が、弱まります。"],[54,"そのため、圧力は、理想気体より、低くなります。Z は、1 より小さくなります。"],[66,"体積の影響は、高圧で、強く出ます。"]],
 svg:function(){var o="",i;
  o+=G(5,tc12(200,46,"① 分子の体積",5.2,17,BL13))+vbx(30,58,340,170,12,9,GB1,3,5.4,9,10.5,12,14,["動ける空間","分子の体積"]);
  o+=G(14,'<rect x="30" y="236" width="340" height="40" rx="12" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(200,262,"動ける空間 V − (分子の体積)",14.2,14.5,BL13);
  o+=G(22,tc12(200,302,"圧力が 高くなる → Z > 1",22.2,16,BL13));
  o+=G(40,tc12(590,46,"② 分子間力",40.2,17,OR13))+box4i(420,58,340,170,40.4,8,8,GC1,5,38,5);
  o+=G(48,'<rect x="420" y="236" width="340" height="40" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(590,262,"引き合うので 壁を押す力が 弱まる",48.2,14.5,OR13);
  o+=G(54,tc12(590,302,"圧力が 低くなる → Z < 1",54.2,16,OR13));
  return o;}},
/* 4 ずれやすい条件 */
{d:62,caps:[[0,"実在気体は、どんなときに、理想気体に、近づくでしょうか。"],[8,"高温では、分子の運動が激しく、分子間力の影響が、小さくなります。低圧では、分子どうしが遠く離れ、分子の体積や、分子間力が、気にならなくなります。"],[30,"つまり、高温、低圧ほど、理想気体に近くなります。"],[40,"また、気体の種類にもよります。水素やヘリウムは、分子が小さく、分子間力が弱いので、理想気体に近い気体です。"],[54,"アンモニアのように、分子間力が強い気体は、ずれが大きくなります。"]],
 svg:function(){var o="";
  o+=G(8,'<rect x="30" y="46" width="350" height="150" rx="12" class="card"/>')+G(8.2,tc12(205,74,"理想気体に 近い条件",8.2,16,BL13))+box4(50,86,150,96,8.4,5,4,GB1,90)+tc12(125,198,"",8.5,10,INK13)+G(12,tc12(290,112,"高温",12,22,OR13)+tc12(290,148,"低圧",14,22,BL13)+tc12(290,178,"(速く・まばら)",16,12.5,"var(--muted)"));
  o+=G(30,'<rect x="400" y="46" width="380" height="150" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(590,86,"ずれが 大きい条件",30.2,16,OR13)+tc12(590,128,"低温・高圧",30.4,26,OR13)+tc12(590,166,"分子間力が 強い 気体",32,15,INK13);
  o+=chip17(30,222,350,44,"近い:H₂・He(分子が小さい・分子間力が弱い)",40,BL13,14.5)+chip17(400,222,380,44,"ずれやすい:NH₃・CO₂(分子間力が強い)",54,OR13,14.5);
  o+=pill13(150,286,500,"高温・低圧 ほど 理想気体に 近い",58,16,OR13);
  return o;}},
{d:48,caps:[[0,"第4回のまとめです。"],[4,"理想気体は、分子の大きさがなく、分子間力もない、仮想の気体です。"],[15,"実在気体のずれは、Z = PV を nRT で割った値で、表します。理想気体では、Z は 1 です。"],[28,"分子の体積は、Z を 1 より大きく、分子間力は、Z を 1 より小さくします。"],[40,"高温・低圧ほど、理想気体に近くなります。"]],svg:function(){return "";}}
];
/* 5(→) 計算と式を思考問題の後ろに追加するため、ここでは後ろの3枚を作る */
R4.pop();
R4.push(
{d:72,caps:[[0,"計算で、ずれを確かめてみましょう。ある気体 1.0 モルを、27 ℃、2.5 L の容器に入れたところ、圧力は、8.0 × 10⁵ パスカルでした。"],[16,"理想気体なら、圧力は、nRT 割る V で、およそ 1.0 × 10⁶ パスカルのはずです。実測値は、それより低くなっています。"],[34,"Z を求めましょう。PV を、nRT で割ります。分子には、8.0 × 10⁵ かける 2.5。分母には、1.0 かける 8.3 × 10³ かける 300 です。"],[54,"Z は、0.80 です。1 より小さいので、分子間力の影響が、大きく出ていることが、わかります。"]],
 svg:function(){var o="";
  o+=cardR(24,36,752,52,.3)+tt(44,68,"1.0 mol・27 ℃・2.5 L・実測 P = 8.0×10⁵ Pa(R = 8.3×10³)",.5,16,"nm","start");
  o+=bar3(80,290,168,70,BL13,16,"理想 nRT/V","1.0×10⁶")+bar3(190,290,134,70,OR13,20,"実測 P","8.0×10⁵");
  o+=G(34,'<rect x="320" y="104" width="460" height="104" rx="12" class="card"/>')+G(36,fe12(336,156,"Z =","8.0×10⁵ × 2.5","1.0 × 8.3×10³ × 300",36,17,"var(--ink)"))+G(48,tt(612,166,"= 0.80",48,30,"hv","start"));
  o+=pill13(320,252,460,"Z < 1 → 分子間力の影響が 大きい",54,15,OR13);
  return o;}},
{d:60,caps:[[0,"ずれを補正した式が、ファンデルワールスの式です。参考として、紹介します。"],[10,"圧力には、分子間力のぶんを、足します。体積からは、分子自身の、体積のぶんを、引きます。"],[28,"a と b は、気体ごとに決まる定数です。分子間力が強いほど、a が大きく、分子が大きいほど、b が大きくなります。"],[48,"補正をすると、理想気体と、同じ形の式に、なります。"]],
 svg:function(){var o="";
  o+=G(.6,tc12(400,70,"ファンデルワールスの式(n mol の気体)",.6,15,"var(--muted)"));
  o+=G(8,'<rect x="40" y="94" width="330" height="70" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(205,138,"( P + a n² / V² )",8.2,24,OR13);
  o+=G(10,'<rect x="380" y="94" width="210" height="70" rx="12" style="fill:'+BL13+';fill-opacity:.14;stroke:'+BL13+';stroke-width:1.8"/>')+tc12(485,138,"( V − nb )",10.2,24,BL13);
  o+=G(44,tc12(660,138,"= nRT",44.2,26,"var(--ink)"));
  o+=G(12,tc12(205,196,"分子間力の補正(圧力を 増やす)",12.2,14,OR13))+G(14,tc12(485,196,"分子の体積の補正(体積を 減らす)",14.2,13,BL13));
  o+=G(28,'<rect x="40" y="224" width="520" height="62" rx="12" class="card"/>')+tc12(300,250,"a:分子間力が 強いほど 大きい",30,15,OR13)+tc12(300,274,"b:分子が 大きいほど 大きい",32,15,BL13);
  o+=vbx(590,212,190,100,9,6,GB1,9,15,17,18.5,20,22,["V − nb","nb"]);
  return o;}},
{d:48,caps:[[0,"第4回のまとめです。"],[4,"理想気体は、分子の大きさがなく、分子間力もない、仮想の気体です。"],[15,"実在気体のずれは、PV を nRT で割った、Z で表します。理想気体では、Z は 1 です。"],[28,"分子の体積は、Z を 1 より大きく、分子間力は、Z を 1 より小さくします。"],[40,"高温・低圧ほど、理想気体に近くなります。"]],
 svg:function(){var R=[["理想気体","分子の大きさ なし・分子間力 なし",4],["Z = PV/nRT","理想気体は 1、実在気体は 1 からずれる",15],["ずれの原因","体積 → Z > 1、分子間力 → Z < 1",28],["近づく条件","高温・低圧・分子が小さく 分子間力が弱い",40]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"高温・低圧 ほど 理想気体に 近い",44,14,OR13);return o;}});
addHd2(R4,1,[[0,64,"理想気体とは"]]);addHd2(R4,2,[[0,72,"圧縮因子 Z"]]);addHd2(R4,3,[[0,76,"ずれの原因"]]);addHd2(R4,4,[[0,62,"ずれやすい条件"]]);addHd2(R4,5,[[0,72,"Z を求める"]]);addHd2(R4,6,[[0,60,"ファンデルワールスの式【参考】"]]);addHd2(R4,7,[[0,48,"まとめ"]]);
askAdd(R4,ask({ans:"Z ≒ 0.99(分子間力)",q:"0 ℃・1.013×10⁵ Pa での 1 mol の体積は、理想気体 22.4 L、NH₃ 22.1 L。|NH₃ の Z は いくらか。Z < 1 の原因は、分子の体積・分子間力 のどちらか。",
 cap:"0 ℃、1.013 × 10 の 5乗 パスカルで、1 mol の体積は、理想気体なら 22.4 L です。ところが、アンモニアでは、22.1 L でした。アンモニアの Z は、いくらでしょうか。また、Z が 1 より小さくなった原因は、分子の体積と、分子間力の、どちらでしょうか。",
 ac:"答えは、Z はおよそ 0.99 で、原因は分子間力です。P と n と T が同じなので、Z は、実際の体積を、理想気体の体積で割った値になり、22.1 割る 22.4 で、およそ 0.99 です。アンモニアは、水素結合で引き合うので、理想気体より縮み、Z が 1 より小さくなります。",
 think:12,cx:640,cy:250,
 figQ:function(r){var o="";o+=box4(40,130,200,140,.8,4,6,GB1,60)+tc12(140,294,"理想気体 22.4 L",1,15,BL13)+box4i(280,150,170,120,1,7,6,GC1,23,30,5)+tc12(365,294,"NH₃ 22.1 L",1.2,15,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=G(r+1,'<rect x="40" y="166" width="400" height="74" rx="12" class="card"/>')+G(r+1.2,fe12(56,212,"Z =","22.1 L","22.4 L",r+1.2,17,"var(--ink)"))+tt(160,216,"≒ 0.99",r+2,22,"hv","start")+tt(56,262,"(P・n・T が同じ → Z は 体積の比)",r+2.5,13,"cl","start")+pill13(40,280,520,"NH₃ は 水素結合で 引き合う → 縮む → Z < 1",r+5,14,OR13);return o;}}),5);
/* ========== 理論化学 第5回 状態変化と蒸気圧 ========== */
function vp5(T,Tb,k){return 1.013*Math.exp(k*(T-Tb));}/* 蒸気圧(×10⁵ Pa)の目安 */
function vpath5(Tb,k,x0,x1,yb,yt,pmax){var s="",T,P,x,y;for(T=0;T<=120;T+=3){P=vp5(T,Tb,k);x=x0+T/120*(x1-x0);y=yb-P/pmax*(yb-yt);if(y<yt)break;s+=(s?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);}return s;}
function cyl5(x,y,w,h,t,liq,n,pistonY){/* 容器(液体 liq px)+ ピストン */
  var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/><rect x="'+(x+1.5)+'" y="'+(y+h-liq)+'" width="'+(w-3)+'" height="'+(liq-1.5)+'" style="fill:#7DC3EB;fill-opacity:.85"/>');
  o+=G(t,'<rect x="'+(x-4)+'" y="'+pistonY+'" width="'+(w+8)+'" height="9" rx="2" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.8"/><path d="M'+(x+w/2)+' '+(pistonY)+' V'+(pistonY-26)+'" style="stroke:var(--ink);stroke-width:4"/><rect x="'+(x+w/2-18)+'" y="'+(pistonY-34)+'" width="36" height="8" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');
  for(var i=0;i<n;i++)o+=bnc(x+4,pistonY+11,x+w-4,y+h-liq-2,6,BL13,t,60+(i%3)*14,50+(i%2)*16,x+20+(i*29)%(w-40),pistonY+20+(i*23)%Math.max(10,(y+h-liq-pistonY-30)));
  return o;}
var R5=[
{d:6,caps:[[0,"理論化学の第5回は、状態変化と蒸気圧です。液体が蒸発するときの、圧力について学びます。"]],svg:title1("状態変化と蒸気圧")},
/* 1 三態と状態変化 */
{d:70,caps:[[0,"物質には、固体、液体、気体の、3つの状態があります。これを三態といいます。"],[10,"固体では、粒子が、決まった位置で、小さく振動しています。液体では、粒子が、互いに近いまま、動き回ります。気体では、粒子が、離れて、自由に飛び回ります。"],[30,"状態が変わることを、状態変化といいます。固体から液体は、融解。液体から固体は、凝固です。"],[44,"液体から気体は、蒸発。気体から液体は、凝縮です。"],[54,"固体から気体へ、直接変わることを、昇華といい、逆向きの変化は、凝華といいます。"]],
 svg:function(){var o="",i,j;
  o+=G(.6,'<rect x="30" y="56" width="180" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<5;i++)for(j=0;j<4;j++)o+=ptc(54+i*27,86+j*27,10,GB1,.8,(i+j)%2?2:-2,(i*j)%2?2:-2,.5+(i%3)*.12);
  o+=G(2,tc12(120,208,"固体",2,17,BL13));
  o+=G(.6,'<rect x="310" y="56" width="180" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<9;i++)o+=bnc(314,100,486,182,10,GG1,.8,22+(i%3)*8,18+(i%2)*8,330+(i*37)%140,115+(i*23)%60);
  o+=G(2,tc12(400,208,"液体",2,17,GG1));
  o+=G(.6,'<rect x="590" y="56" width="180" height="130" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<5;i++)o+=bnc(594,60,766,182,8,GC1,.8,95+(i%3)*18,80+(i%2)*14,610+(i*33)%140,80+(i*29)%90);
  o+=G(2,tc12(680,208,"気体",2,17,OR13));
  o+=G(30,a10(220,100,300,100,30,OR13,3)+tc12(260,90,"融解",30.2,14,OR13)+a10(300,140,220,140,32,BL13,3)+tc12(260,162,"凝固",32.2,14,BL13));
  o+=G(44,a10(500,100,580,100,44,OR13,3)+tc12(540,90,"蒸発",44.2,14,OR13)+a10(580,140,500,140,46,BL13,3)+tc12(540,162,"凝縮",46.2,14,BL13));
  o+=G(54,a10(120,228,680,228,54,OR13,3)+tc12(400,246,"昇華(固体 → 気体)",54.4,15,OR13)+a10(680,278,120,278,58,BL13,3)+tc12(400,310,"凝華(気体 → 固体)",58.2,15,BL13));
  return o;}},
/* 2 気液平衡 */
{d:74,caps:[[0,"ふたをした容器に、液体を入れて、放っておきます。液体の表面から、粒子が飛び出して、気体になります。これが、蒸発です。"],[18,"気体になった粒子の一部は、液体にもどります。これが、凝縮です。気体が増えるにつれて、もどる粒子も、増えていきます。"],[36,"やがて、蒸発する数と、凝縮する数が、等しくなります。見かけ上、変化が止まった状態を、気液平衡といいます。"],[54,"このときの、気体の圧力を、飽和蒸気圧、または単に、蒸気圧といいます。蒸気圧は、温度が決まれば、決まります。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="50" y="60" width="330" height="220" rx="6" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/><rect x="52" y="214" width="326" height="64" style="fill:#7DC3EB;fill-opacity:.85"/>')+tc12(215,302,"密閉容器(液体が 残っている)",.8,13,"var(--muted)");
  for(i=0;i<3;i++)o+=bnc(54,64,376,210,6,GG1,1,60+i*14,50,90+i*60,100+i*20);
  for(i=3;i<9;i++)o+=bnc(54,64,376,210,6,GG1,24,60+(i%3)*14,50+(i%2)*14,90+(i*37)%240,100+(i*23)%90);
  o+=G(6,a10(150,210,150,150,6,OR13,4)+tc12(124,184,"蒸発",6.2,14,OR13));
  o+=G(20,a10(280,150,280,208,20,BL13,3)+tc12(310,184,"凝縮",20.2,14,BL13));
  o+=G(10,'<rect x="420" y="60" width="360" height="54" rx="12" class="card"/>')+tc12(600,94,"蒸発する数 > 凝縮する数",10.2,16,OR13);
  o+=G(36,'<rect x="420" y="128" width="360" height="62" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(600,156,"蒸発 = 凝縮",36.2,20,OR13)+tc12(600,180,"気液平衡(見かけ上 変化なし)",38,13.5,INK13);
  o+=G(54,'<rect x="420" y="204" width="360" height="76" rx="12" class="card"/>')+tc12(600,232,"このときの気体の圧力",54.2,14,INK13)+tc12(600,262,"= 飽和蒸気圧(温度で決まる)",56,17,OR13);
  return o;}},
/* 3 蒸気圧曲線 */
{d:78,caps:[[0,"蒸気圧は、温度が高くなると、大きくなります。温度と蒸気圧の関係を表した、グラフを、蒸気圧曲線といいます。"],[16,"3つの液体を、比べましょう。ジエチルエーテル、エタノール、水です。同じ温度では、ジエチルエーテルの蒸気圧が、いちばん大きく、水が、いちばん小さくなります。"],[36,"蒸気圧が大きい液体ほど、蒸発しやすい、液体です。"],[46,"グラフに、大気圧、1.013 × 10⁵ パスカルの、線を引きます。曲線との交点の温度が、それぞれの沸点です。"],[64,"ジエチルエーテルは、約 35 ℃、エタノールは、約 78 ℃、水は、100 ℃ です。"]],
 svg:function(){var o="",x0=90,x1=460,yb=286,yt=56,pm=2.0;
  o+=G(.6,'<path d="M'+x0+' 46 V'+yb+' H480" style="stroke:var(--ink);stroke-width:2.4;fill:none"/>')+tc12(280,314,"温度 [℃] →",.8,13,INK13)+tc12(44,44,"蒸気圧",.8,13,INK13)+tc12(44,60,"[10⁵ Pa]",.8,11,"var(--muted)");
  var yl=yb-1.013/pm*(yb-yt);
  o+=G(.8,tc12(76,yl+4,"1.013",.8,11,INK13,"end"));
  o+=dr15(vpath5(34.6,.045,x0,x1,yb,yt,pm),20,5,"#8E6FD0",3.6)+G(24,tc12(196,76,"ジエチルエーテル",24,12.5,"#8E6FD0","end"));
  o+=dr15(vpath5(78,.040,x0,x1,yb,yt,pm),26,5,OR13,3.6)+G(30,tc12(320,76,"エタノール",30,12.5,OR13,"end"));
  o+=dr15(vpath5(100,.034,x0,x1,yb,yt,pm),32,5,BL13,3.6)+G(36,tc12(392,76,"水",36,13,BL13,"end"));
  o+=G(46,'<path d="M'+x0+' '+yl+' H470" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:7 5;fill:none"/>')+G(46.2,tc12(x0+8,yl-8,"大気圧",46.2,12.5,INK13,"start"));
  [[34.6,"35",64,"#8E6FD0"],[78,"78",66,OR13],[100,"100",68,BL13]].forEach(function(b){var x=x0+b[0]/120*(x1-x0);o+=G(b[2]-2,'<path d="M'+x+' '+yl+' V'+yb+'" style="stroke:'+b[3]+';stroke-width:2.2;stroke-dasharray:4 3"/><circle cx="'+x+'" cy="'+yl+'" r="5" style="fill:'+b[3]+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(x,yb+18,b[1],b[2],13,b[3]);});
  o+=G(14,'<rect x="508" y="56" width="272" height="86" rx="12" class="card"/>')+tc12(644,86,"蒸気圧曲線",14.2,16,INK13)+tc12(644,112,"温度が上がる → 蒸気圧が大きい",16,12.5,INK13)+tc12(644,132,"蒸気圧が大きい → 蒸発しやすい",38,12.5,OR13);
  o+=G(48,'<rect x="508" y="160" width="272" height="124" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(644,192,"沸点(大気圧のとき)",48.2,15,OR13)+tc12(644,222,"ジエチルエーテル 約 35 ℃",64,13,"#8E6FD0")+tc12(644,246,"エタノール 約 78 ℃",66,13,OR13)+tc12(644,270,"水 100 ℃",68,13,BL13);
  return o;}},
/* 4 沸騰と外圧 */
{d:66,caps:[[0,"液体を加熱すると、液体の内部でも、蒸発が起こり、泡ができます。これが、沸騰です。"],[12,"泡の中の圧力は、その温度の、飽和蒸気圧です。泡の外から、液体が押す圧力、つまり外圧と、飽和蒸気圧が、等しくなると、泡はつぶれずに、成長できます。"],[32,"この温度が、沸点です。沸点では、飽和蒸気圧が、外圧に等しくなっています。"],[44,"外圧が低いと、低い温度で、沸点に達します。富士山の山頂では、外圧が、約 6.3 × 10⁴ パスカルで、水の沸点は、約 87 ℃ です。"],[58,"逆に、圧力なべでは、外圧が高く、沸点が上がります。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<path d="M60 110 L80 250 Q120 270 160 250 L180 110" style="fill:rgb(90,160,230);fill-opacity:.42;stroke:var(--ink);stroke-width:3"/>')+tc12(120,290,"沸騰(液体内部でも蒸発)",.8,13,INK13);
  [[110,220,8],[140,200,6],[125,170,9],[100,150,6],[150,150,7]].forEach(function(b,k){o+=G(2+k*.5,'<circle cx="'+b[0]+'" cy="'+b[1]+'" r="'+b[2]+'" style="fill:#fff;fill-opacity:.85;stroke:var(--ink);stroke-width:1.5"/>');});
  o+=G(12,a10(120,86,120,112,12,RD13,3)+tc12(120,76,"外圧",12.2,14,RD13))+G(16,tc12(240,184,"泡の中:飽和蒸気圧",16,13,OR13,"start")+a10(236,190,170,200,16,OR13,2));
  o+=G(32,'<rect x="220" y="236" width="260" height="46" rx="23" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(350,266,"沸点:飽和蒸気圧 = 外圧",32.2,15,OR13);
  var x0=520,x1=770,yb=270,yt=60,pm=1.2;
  o+=G(44,'<path d="M'+x0+' 46 V'+yb+' H780" style="stroke:var(--ink);stroke-width:2.2;fill:none"/>')+tc12(650,296,"温度 [℃] →",44.2,12,INK13)+tc12(550,44,"圧力",44.2,12,INK13);
  o+=dr15(vpath5(100,.034,x0,x1,yb,yt,pm),44.4,4,BL13,3.4);
  var yA=yb-1.013/pm*(yb-yt),yB=yb-.63/pm*(yb-yt),xA=x0+100/120*(x1-x0),xB=x0+87/120*(x1-x0);
  o+=G(48,'<path d="M'+x0+' '+yA+' H'+xA+' V'+yb+'" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:6 4;fill:none"/><circle cx="'+xA+'" cy="'+yA+'" r="5" style="fill:'+RD13+'"/>')+tc12(xA,yb+16,"100",48.2,12,RD13)+tc12(584,yA-6,"1.013×10⁵",48.4,11.5,RD13);
  o+=G(52,'<path d="M'+x0+' '+yB+' H'+xB+' V'+yb+'" style="stroke:'+OR13+';stroke-width:2;stroke-dasharray:6 4;fill:none"/><circle cx="'+xB+'" cy="'+yB+'" r="5" style="fill:'+OR13+'"/>')+tc12(xB-4,yb+16,"87",52.2,12,OR13)+tc12(584,yB+18,"6.3×10⁴(富士山頂)",52.4,11.5,OR13);
  return o;}},
{d:48,caps:[],svg:function(){return "";}}
];
R5.pop();
R5.push(
{d:84,caps:[[0,"蒸気圧を使った、計算をしてみましょう。10 L の真空の容器に、水を、0.90 グラム入れ、27 ℃ に保ちます。27 ℃ の、水の飽和蒸気圧は、3.6 × 10³ パスカルです。"],[18,"まず、水が、すべて気体になったと、仮定します。0.90 グラムは、0.050 モルです。このときの圧力は、状態方程式から、約 1.2 × 10⁴ パスカルになります。"],[40,"これは、飽和蒸気圧の、3.6 × 10³ パスカルより、大きな値です。つまり、すべては気体になれず、液体が残ります。気体の圧力は、飽和蒸気圧に、等しくなります。"],[62,"気体の水の物質量は、PV 割る RT で、約 0.014 モルです。質量は、約 0.26 グラム。残った液体は、0.64 グラムです。"]],
 svg:function(){var o="";
  o+=cardR(24,36,752,60,.3)+tt(44,62,"10 L の真空容器に 水 0.90 g(0.050 mol)を入れ 27 ℃ に保つ",.5,15.5,"nm","start")+tt(44,86,"27 ℃ の飽和蒸気圧 3.6×10³ Pa ・ R = 8.3×10³",.7,14.5,"nm","start");
  o+=G(18,'<rect x="24" y="108" width="372" height="110" rx="12" class="card"/>')+tc12(210,132,"① すべて気体と仮定",18.2,14.5,INK13)+G(22,fe12(46,176,"P =","0.050 × 8.3×10³ × 300","10",22,15,"var(--ink)"))+G(30,tt(282,184,"≒ 1.2×10⁴ Pa",30,14,"hv","start"));
  o+=G(40,'<rect x="404" y="108" width="372" height="110" rx="12" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(590,136,"1.2×10⁴ > 3.6×10³(飽和蒸気圧)",40.2,15,OR13)+tc12(590,168,"→ 液体が 残る",44,20,OR13)+tc12(590,198,"気体の圧力 = 3.6×10³ Pa",48,14,INK13);
  o+=G(62,'<rect x="24" y="232" width="752" height="82" rx="12" class="card"/>')+G(62.2,fe12(46,274,"n =","3.6×10³ × 10","8.3×10³ × 300",62.2,15,"var(--ink)"))+G(68,tt(310,282,"≒ 0.014 mol(0.26 g)",68,15,"hv","start"))+G(74,tt(520,282,"液体 0.90 − 0.26 = 0.64 g",74,15,"hv","start").replace('x="520"','x="500"'));
  return o;}},
{d:48,caps:[[0,"第5回のまとめです。"],[4,"物質は、融解、凝固、蒸発、凝縮、昇華、凝華の、状態変化をします。"],[15,"容器の中で、蒸発と凝縮が、つり合った状態が、気液平衡です。このときの圧力が、飽和蒸気圧です。"],[28,"飽和蒸気圧は、温度だけで決まり、液体が残っているかぎり、体積や、液体の量には、よりません。"],[40,"飽和蒸気圧が、外圧に等しくなる温度が、沸点です。"]],
 svg:function(){var R=[["状態変化","融解・凝固・蒸発・凝縮・昇華・凝華",4],["気液平衡","蒸発 = 凝縮、そのときの圧力 = 飽和蒸気圧",15],["飽和蒸気圧","温度だけで決まる(体積・液量によらない)",28],["沸点","飽和蒸気圧 = 外圧 となる温度",40]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"蒸気圧は 温度で決まる",44,14,OR13);return o;}});
addHd2(R5,1,[[0,70,"三態と状態変化"]]);addHd2(R5,2,[[0,74,"気液平衡と蒸気圧"]]);addHd2(R5,3,[[0,78,"蒸気圧曲線"]]);addHd2(R5,4,[[0,66,"沸騰と沸点"]]);addHd2(R5,5,[[0,84,"蒸気圧の計算"]]);addHd2(R5,6,[[0,48,"まとめ"]]);
askAdd(R5,askT({"q": "27 ℃ で、8.3 L の真空容器に水 0.10 mol を入れた。水の飽和蒸気圧は 3.6×10³ Pa。|水はすべて蒸発するか。蒸発する水は何 mol か。(R = 8.3×10³)", "ans": "一部だけ・約 0.012 mol", "ac": "答えは、すべては蒸発せず、蒸発するのは約 0.012 mol です。すべて気体だとすると 3.0×10⁴ Pa になり、飽和蒸気圧をこえてしまいます。水蒸気の圧力は 3.6×10³ Pa までなので、その物質量を求めます。", "g": ["水 0.10 mol ・ 8.3 L ・ 300 K", "飽和蒸気圧 3.6×10³ Pa"], "s": ["すべて気体なら P = 0.10 × 8.3×10³ × 300 / 8.3 = 3.0×10⁴ Pa", "3.0×10⁴ > 3.6×10³ → 液体が残る", "n = 3.6×10³ × 8.3 / (8.3×10³ × 300)", "→ 約 0.012 mol だけ蒸発"], "think": 12}),5);
INSX(5,R5,5,EXR(38,[[0,"沸点を、蒸気圧から考える例題です。外圧が 7.0 × 10⁴ Pa の、高い山の上では、水は、何 ℃ で沸騰するでしょうか。水の飽和蒸気圧は、表のとおりです。"],[12,"液体は、飽和蒸気圧が、外圧と等しくなると、沸騰します。"],[20,"表から、飽和蒸気圧が 7.0 × 10⁴ Pa になるのは、90 ℃ です。山の上では、水は、約 90 ℃ で沸騰します。"],[30,"外圧が低いほど、沸点は、低くなります。"]],
 "外圧と沸点",["水の飽和蒸気圧: 80 ℃ 4.7×10⁴ Pa、85 ℃ 5.8×10⁴ Pa、90 ℃ 7.0×10⁴ Pa","外圧 7.0 × 10⁴ Pa の山の上で、水は何 ℃ で沸騰するか。"],
 [[12,"沸騰する: 飽和蒸気圧 = 外圧"],[20,"7.0 × 10⁴ Pa になるのは 90 ℃"]],
 [22,"約 90 ℃"],[30,"外圧が低い → 沸点が下がる"]),"例題 外圧と沸点","外圧 7.0×10⁴ Pa では、飽和蒸気圧がこれに等しくなる約 90 ℃ で沸騰する。");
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
{d:62,caps:[[0,"固体のうち、粒子が、規則正しく並んだものを、結晶といいます。"],[10,"結晶には、4つの種類があります。金属結晶、イオン結晶、共有結合の結晶、分子結晶です。"],[28,"結晶の中で、同じ並び方が、くり返されている、最小の単位を、単位格子といいます。"],[44,"第6回では、このうち、金属原子が、規則正しく並んだ、金属結晶を、詳しく見ていきます。"]],
 svg:function(){var o="",i,j;
  for(i=0;i<7;i++)for(j=0;j<5;j++)o+=at6(60+i*52,84+j*52,15,i<2&&j<2?OR13:BL13,.6+i*.05);
  o+=G(28,'<rect x="60" y="84" width="52" height="52" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:3;stroke-dasharray:6 4"/>')+tc12(190,60,"同じ並びが くり返される",28.2,14,INK13)+tc12(86,320,"単位格子",30,14,OR13);
  var T=[["金属結晶","Cu・Fe・Na",12,OR13],["イオン結晶","NaCl・CaF₂",16,BL13],["共有結合の結晶","C(ダイヤモンド)・SiO₂",20,BL13],["分子結晶","CO₂(ドライアイス)・I₂",24,BL13]];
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
askAdd(R6,askT({"q": "銅は面心立方格子で、単位格子の一辺は 3.6×10⁻⁸ cm である。|銅の密度は何 g/cm³ か。(Cu = 64、Nₐ = 6.0×10²³/mol、3.6³ = 46.7)", "ans": "9.1 g/cm³", "ac": "答えは、約 9.1 g/cm³ です。面心立方格子の単位格子には原子が4個。その質量は、4 かける 64 割るアボガドロ定数。これを単位格子の体積、一辺の3乗で割ります。", "g": ["面心立方格子 → 単位格子に 4 個", "a = 3.6×10⁻⁸ cm"], "s": ["質量 = 4 × 64 / 6.0×10²³ = 4.27×10⁻²² g", "体積 = (3.6×10⁻⁸)³ = 4.67×10⁻²³ cm³", "密度 = 4.27×10⁻²² ÷ 4.67×10⁻²³", "→ 約 9.1 g/cm³"], "think": 12}),4);
INSX(6,R6,6,EXR(44,[[0,"原子半径を、求める例題です。銅は、面心立方格子で、単位格子の一辺は、3.6 × 10⁻⁸ cm です。銅原子の半径は、いくらでしょうか。"],[12,"面心立方格子では、面の対角線の上で、原子が、接しています。面の対角線の長さ、ルート2 a が、半径 r の 4つ分です。"],[24,"r は、ルート2 a を 4 で割って、1.41 × 3.6 × 10⁻⁸ ÷ 4 で、約 1.3 × 10⁻⁸ cm です。"],[36,"体心立方格子では、立方体の対角線で接するので、ルート3 a = 4r です。"]],
 "原子の半径を求める",["銅は面心立方格子で、単位格子の一辺は 3.6 × 10⁻⁸ cm である。","銅原子の半径は何 cm か。(√2 = 1.41)"],
 [[12,"面の対角線で原子が接する: √2 a = 4r"],[24,{f:["r =","√2 a","4","= 1.41 × 3.6×10⁻⁸ ÷ 4 ≒ 1.3×10⁻⁸ cm"]}]],
 [30,"r ≒ 1.3 × 10⁻⁸ cm"],[36,"体心: √3 a = 4r ・ 面心: √2 a = 4r"]),"例題 原子半径","面心立方(銅) a = 3.6×10⁻⁸ cm: √2 a = 4r より r ≒ 1.3×10⁻⁸ cm。");
/* ========== 理論化学 第7回 結晶格子② ========== */
/* 斜投影の座標: u(右) v(上) w(奥) は 0〜1 */
function P7(x,y,s,u,v,w){var kx=s*.56,ky=s*.26;return [x+u*s+w*kx,y+ky+(1-v)*s-w*ky];}
function frame7(x,y,s,t){var kx=s*.56,ky=s*.26,yt=y+ky,o="";
  o+=G(t,'<path d="M'+(x+kx)+' '+y+' H'+(x+kx+s)+' V'+(y+s)+' H'+(x+kx)+'Z" style="fill:none;stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 3"/><path d="M'+x+' '+(yt+s)+' L'+(x+kx)+' '+(y+s)+' M'+x+' '+yt+' L'+(x+kx)+' '+y+' M'+(x+s)+' '+yt+' L'+(x+s+kx)+' '+y+' M'+(x+s)+' '+(yt+s)+' L'+(x+s+kx)+' '+(y+s)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  o+=G(t,'<rect x="'+x+'" y="'+yt+'" width="'+s+'" height="'+s+'" style="fill:#EAF3FA;fill-opacity:.35;stroke:var(--ink);stroke-width:2.4"/>');
  return o;}
/* items: [u,v,w,col,r,t] を奥から手前の順に描く */
function cell7(x,y,s,items,bonds,tb){var o="",L=items.slice().sort(function(a,b){return b[2]-a[2]||a[1]-b[1];});
  if(bonds){var q="";bonds.forEach(function(b){var a=P7(x,y,s,b[0],b[1],b[2]),c=P7(x,y,s,b[3],b[4],b[5]);q+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+c[0].toFixed(1)+'" y2="'+c[1].toFixed(1)+'"/>';});
    o+=G(tb,'<g style="stroke:var(--ink);stroke-width:2.2;stroke-linecap:round">'+q+'</g>');}
  L.forEach(function(a){var p=P7(x,y,s,a[0],a[1],a[2]);o+=at6(p[0].toFixed(1),p[1].toFixed(1),a[4],a[3],a[5]);});
  return o;}
function ring7(x,y,s,items,col,t){var o="";items.forEach(function(a){var p=P7(x,y,s,a[0],a[1],a[2]);o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(a[4]+4)+'" style="fill:none;stroke:'+col+';stroke-width:3"/>';});return G(t,o);}
var FCC7=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1],[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]];
var EDG7=[[.5,0,0],[.5,1,0],[.5,0,1],[.5,1,1],[0,.5,0],[1,.5,0],[0,.5,1],[1,.5,1],[0,0,.5],[1,0,.5],[0,1,.5],[1,1,.5]];
var IN7=[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]];
var CUB7=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
var F8=[[.25,.25,.25],[.75,.25,.25],[.25,.75,.25],[.75,.75,.25],[.25,.25,.75],[.75,.25,.75],[.25,.75,.75],[.75,.75,.75]];
function it7(L,col,r,t){return L.map(function(a){return [a[0],a[1],a[2],col,r,t];});}
function bond7(){var B=[];IN7.forEach(function(a){FCC7.forEach(function(b){var d=Math.sqrt(Math.pow(a[0]-b[0],2)+Math.pow(a[1]-b[1],2)+Math.pow(a[2]-b[2],2));if(Math.abs(d-.433)<.01)B.push([a[0],a[1],a[2],b[0],b[1],b[2]]);});});return B;}
var R7=[
{d:6,caps:[[0,"理論化学の第7回は、結晶格子の2回目です。イオン結晶、共有結合の結晶、分子結晶を、考えます。"]],svg:title1("イオン結晶・共有結合の結晶・分子結晶")},
/* 1 イオン結晶 */
{d:42,caps:[[0,"陽イオンと陰イオンが、静電気力で引き合う結合を、イオン結合といいます。"],[8,"イオン結合でできた結晶が、イオン結晶です。陽イオンと、陰イオンが、交互に並んでいます。"],[18,"イオン結晶は、かたいですが、強い力が加わると、割れやすい性質があります。"],[28,"また、融点が高く、固体では電気を通しませんが、液体や水溶液では、電気を通します。"]],
 svg:function(){var o="",i,j;
  for(i=0;i<5;i++)for(j=0;j<4;j++){var p=(i+j)%2==0;o+=ion(70+i*56,112+j*56,p?14:20,p?"+":"−",p?OR13:BL13,.6+(i+j)*.12,p?18:22);}
  o+=tc12(182,66,"静電気力で引き合う",3,15,INK13)+tc12(182,318,"陽イオンと陰イオンが交互に並ぶ",5,14,INK13);
  var T=[["かたいが、もろい","強い力で ずれると 同じ電荷が 隣り合い 割れる",18],["融点が高い","引き合う力が 強いため",28],["電気の通しかた","固体: 通さない / 液体・水溶液: 通す",33]];
  T.forEach(function(a,k){var y=60+k*84;o+=G(a[2],'<rect x="380" y="'+y+'" width="396" height="68" rx="12" class="card"/>')+tt(398,y+30,a[0],a[2]+.2,17,"nm","start")+tt(398,y+54,a[1],a[2]+.5,13.5,"cl","start");});
  return o;}},
/* 2 NaCl型 */
{d:56,caps:[[0,"代表的なイオン結晶、塩化ナトリウム、NaCl の単位格子を見てみましょう。"],[8,"塩化物イオンは、面心立方格子の位置に、並んでいます。つまり、頂点と、面の中心です。"],[20,"ナトリウムイオンは、辺の中点と、立方体の中心にあります。"],[32,"ナトリウムイオンの、まわりには、塩化物イオンが6個、あります。逆も同じで、配位数は、6 です。"]],
 svg:function(){var o="",x=36,y=64,s=135;
  o+=frame7(x,y,s,.6)+cell7(x,y,s,it7(FCC7,BL13,13,8).concat(it7(EDG7.concat([[.5,.5,.5]]),OR13,9,20)));
  o+=tc12(141,268,"塩化ナトリウム型(NaCl 型)",1,14,INK13);
  o+=ion(318,96,16,"Cl⁻",BL13,8,12)+tt(346,102,"面心立方格子の位置(頂点と面の中心)",8.2,14,"nm","start");
  o+=ion(318,136,12,"Na⁺",OR13,20,10)+tt(346,142,"辺の中点と、立方体の中心",20.2,14,"nm","start");
  o+=G(32,'<rect x="290" y="160" width="486" height="166" rx="12" class="card"/>');
  var cx=430,cy=244,N=[[-70,0],[70,0],[0,-56],[0,56],[36,-30],[-36,30]],q="";
  N.forEach(function(a){q+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+a[0])+'" y2="'+(cy+a[1])+'" style="stroke:var(--ink);stroke-width:2.2"/>';});
  o+=G(32,q);N.forEach(function(a,k){o+=ion(cx+a[0],cy+a[1],14,"Cl⁻",BL13,32.4+k*.5,11);});
  o+=ion(cx,cy,12,"Na⁺",OR13,32.2,10);
  o+=tt(640,226,"配位数 6",36,28,"hv")+tt(640,262,"Na⁺ : Cl⁻ = 6 : 6",38,16,"nm");
  return o;}},
/* 3 イオンの数 */
{d:60,caps:[[0,"単位格子に、イオンが何個ふくまれるか、数えましょう。"],[6,"ナトリウムイオンは、辺の中点が12か所あり、1つにつき、4分の1 個です。中心に、1個あります。"],[22,"12 かける 4分の1 は3個。中心の1個を足して、4個です。"],[34,"塩化物イオンは、頂点が、8分の1 を 8か所、面の中心が、2分の1 を 6か所で、4個です。"],[48,"ナトリウムイオンと塩化物イオンは、4個ずつ。比は 1 対 1 で、組成式 NaCl と一致します。"]],
 svg:function(){var o="",x=36,y=60,s=135,NA=it7(EDG7.concat([[.5,.5,.5]]),OR13,9,.8),CL=it7(FCC7,BL13,13,.8);
  o+=frame7(x,y,s,.6)+cell7(x,y,s,CL.concat(NA))+tc12(141,262,"NaCl 型の単位格子",1,14,INK13);
  o+=ring7(x,y,s,NA,RD13,6)+ring7(x,y,s,CL,RD13,34).replace('<g class="fadein"','<g class="fadein" ');
  o+=G(6,'<rect x="290" y="56" width="486" height="100" rx="12" class="card"/>')+tt(306,82,"Na⁺ の数",6.2,15,"cl","start");
  o+=fe12(310,122,"","1","4",10,18,"var(--ink)")+tt(348,128,"× 12  +  1  =  4 個",10.2,18,"nm","start")+tt(560,128,"辺の中点   中心",10.4,13.5,"cl","start");
  o+=G(34,'<rect x="290" y="166" width="486" height="100" rx="12" class="card"/>')+tt(306,192,"Cl⁻ の数",34.2,15,"cl","start");
  o+=fe12(310,232,"","1","8",38,18,"var(--ink)")+tt(348,238,"× 8  +",38.2,18,"nm","start")+fe12(432,232,"","1","2",40,18,"var(--ink)")+tt(470,238,"× 6  =  4 個",40.2,18,"nm","start")+tt(620,238,"頂点   面の中心",40.4,13.5,"cl","start");
  o+=pill13(290,284,486,"Na⁺ : Cl⁻ = 4 : 4 = 1 : 1  →  NaCl",48,16,OR13);
  return o;}},
/* 4 イオン半径と辺 */
{d:48,caps:[[0,"単位格子の1辺では、塩化物イオン、ナトリウムイオン、塩化物イオンの順に、並んで接しています。"],[12,"よって、1辺の長さ a は、イオン半径の和の、2倍です。"],[22,"ナトリウムイオンの半径は 0.10 ナノメートル、塩化物イオンは 0.18 ナノメートルとして、計算します。"],[34,"a は 0.56 ナノメートル。1 ナノメートルは 10 のマイナス7乗 センチメートルなので、5.6 かける 10 のマイナス8乗 センチメートルです。"]],
 svg:function(){var o="";
  o+=ion(130,140,54,"Cl⁻",BL13,.8,26)+ion(298,140,54,"Cl⁻",BL13,.8,26)+ion(214,140,30,"Na⁺",OR13,.8,18);
  o+=G(8,'<path d="M130 196 V240 M298 196 V240" style="stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 3"/>')+line1(130,232,298,232,10,RD13,3)+tc12(214,262,"a",10.4,22,RD13)+tc12(214,300,"(実際の大きさの比で表した図)",.9,13,INK13);
  var C=[["a = 2 ×(r₊ + r₋)","イオン半径の和の 2 倍",12],["r₊ = 0.10 nm , r₋ = 0.18 nm","Na⁺ と Cl⁻ の半径",22],["a = 2 ×(0.10 + 0.18)= 0.56 nm","",30],["= 5.6 × 10⁻⁸ cm","1 nm = 10⁻⁷ cm より",38]];
  C.forEach(function(a,k){var y=60+k*68;o+=G(a[2],'<rect x="400" y="'+y+'" width="376" height="58" rx="12" class="card"/>')+tt(416,y+(a[1]?30:38),a[0],a[2]+.2,17,k==3?"hv":"nm","start");if(a[1])o+=tt(416,y+50,a[1],a[2]+.5,12.5,"cl","start");});
  return o;}},
/* 5 密度 */
{d:52,caps:[[0,"この単位格子を使って、塩化ナトリウムの密度を求めます。NaCl の式量は 58.5 です。"],[10,"単位格子には、NaCl が4組ぶん入っています。質量は、4 かける 58.5 を、アボガドロ定数で割って、3.9 かける 10 のマイナス22乗 グラムです。"],[26,"体積は a の3乗です。5.6 かける 10 のマイナス8乗 の3乗で、1.76 かける 10 のマイナス22乗 立方センチメートルです。"],[40,"密度は、質量割る体積で、およそ 2.2 グラム毎立方センチメートルです。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="24" y="50" width="752" height="46" rx="12" class="card"/>')+tt(40,80,"NaCl = 58.5 g/mol , 単位格子に NaCl が 4 組 , a = 5.6×10⁻⁸ cm",.8,15,"nm","start");
  o+=G(10,'<rect x="24" y="110" width="752" height="62" rx="12" class="card"/>')+G(10.2,fe12(44,141,"質量:","4 × 58.5","6.0×10²³",10.2,16,"var(--ink)"))+tt(300,148,"≒ 3.9×10⁻²² g",18,18,"hv","start");
  o+=G(26,'<rect x="24" y="186" width="752" height="46" rx="12" class="card"/>')+tt(40,216,"体積: (5.6×10⁻⁸)³ ≒ 1.76×10⁻²² cm³",26.2,16,"nm","start");
  o+=G(40,'<rect x="24" y="246" width="752" height="74" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+G(40.2,fe12(44,284,"密度:","3.9×10⁻²²","1.76×10⁻²²",40.2,16,"var(--ink)"))+tt(320,292,"≒ 2.2 g/cm³",44,22,"hv","start");
  return o;}},
/* 6 CsCl型 */
{d:40,caps:[[0,"次は、塩化セシウム、CsCl の結晶です。"],[6,"立方体の頂点に、塩化物イオン。中心に、セシウムイオンが、あります。"],[16,"塩化物イオンは、8分の1 かける 8 で、1個。セシウムイオンも 1個で、組成式は CsCl です。"],[28,"1つのイオンに接する、反対の電荷のイオンは、8個。配位数は 8 です。"]],
 svg:function(){var o="",x=36,y=64,s=135;
  o+=frame7(x,y,s,.6)+cell7(x,y,s,it7(CUB7,BL13,14,6).concat([[.5,.5,.5,OR13,17,12]]));
  o+=tc12(141,268,"塩化セシウム型(CsCl 型)",1,14,INK13);
  o+=ion(318,96,16,"Cl⁻",BL13,6,12)+tt(346,102,"頂点",6.2,14,"nm","start")+ion(318,136,17,"Cs⁺",OR13,12,11)+tt(346,142,"立方体の中心",12.2,14,"nm","start");
  o+=G(16,'<rect x="290" y="170" width="486" height="70" rx="12" class="card"/>')+tt(306,196,"Cl⁻ :",16.2,16,"nm","start")+fe12(366,191,"","1","8",16.2,17,"var(--ink)")+tt(402,197,"× 8 = 1 個",16.4,17,"nm","start")+tt(560,197,"Cs⁺ : 1 個",18,17,"nm","start")+tt(306,226,"Cl⁻ : Cs⁺ = 1 : 1 → CsCl",20,15,"hv","start");
  o+=G(28,'<rect x="290" y="252" width="486" height="66" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(533,294,"配位数 8 : 8",30,26,"hv");
  return o;}},
/* 7 ZnS型 */
{d:48,caps:[[0,"硫化亜鉛、ZnS の結晶を、見てみましょう。"],[6,"亜鉛イオンは、面心立方格子の位置に、あります。"],[14,"硫化物イオンは、立方体の内部に4個あり、それぞれ、最も近い4個の亜鉛イオンに、囲まれています。"],[28,"亜鉛イオンは、8分の1 かける 8 と、2分の1 かける 6 で、4個。硫化物イオンも4個で、1対1です。"],[40,"配位数は、どちらも 4 です。"]],
 svg:function(){var o="",x=36,y=64,s=135;
  o+=frame7(x,y,s,.6)+cell7(x,y,s,it7(FCC7,BL13,11,6).concat(it7(IN7,OR13,11,14)),bond7(),16);
  o+=tc12(141,268,"硫化亜鉛型(ZnS 型)",1,14,INK13);
  o+=ion(318,96,16,"Zn²⁺",BL13,6,10)+tt(346,102,"面心立方格子の位置",6.2,14,"nm","start")+ion(318,136,16,"S²⁻",OR13,14,10)+tt(346,142,"立方体の内部に 4 個",14.2,14,"nm","start");
  o+=G(28,'<rect x="290" y="170" width="486" height="86" rx="12" class="card"/>')+tt(306,196,"Zn²⁺ :",28.2,16,"nm","start")+fe12(376,191,"","1","8",28.2,17,"var(--ink)")+tt(412,197,"× 8 +",28.4,17,"nm","start")+fe12(472,191,"","1","2",28.6,17,"var(--ink)")+tt(508,197,"× 6 = 4 個",28.8,17,"nm","start")+tt(306,236,"S²⁻ : 4 個  →  Zn²⁺ : S²⁻ = 1 : 1",32,16,"hv","start");
  o+=G(40,'<rect x="290" y="270" width="486" height="52" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(533,305,"配位数 4 : 4",42,22,"hv");
  return o;}},
/* 8 共有結合の結晶 */
{d:52,caps:[[0,"原子どうしが、共有結合で、次々とつながってできた結晶を、共有結合の結晶といいます。"],[10,"ダイヤモンドは、炭素原子だけでできていて、1個の炭素原子が、4個の炭素原子と、つながっています。"],[22,"単位格子の炭素原子は、頂点が1個、面が3個、内部が4個で、合わせて8個です。"],[34,"二酸化ケイ素 SiO₂ では、ケイ素原子に、酸素原子が4個結合し、Si 対 O は 1 対 2 です。"],[44,"共有結合の結晶は、非常にかたく、融点が高いのが、特徴です。"]],
 svg:function(){var o="",x=40,y=60,s=130;
  o+=frame7(x,y,s,.6)+cell7(x,y,s,it7(FCC7.concat(IN7),TL13,10,10),bond7(),12);
  o+=tc12(141,254,"ダイヤモンドの単位格子",1,14,INK13);
  o+=G(10,'<rect x="270" y="56" width="506" height="60" rx="12" class="card"/>')+tt(286,92,"炭素原子 1 個が 4 個の炭素原子と共有結合",10.2,15.5,"nm","start");
  o+=G(22,'<rect x="270" y="126" width="506" height="62" rx="12" class="card"/>')+tt(286,162,"C の数:",22.2,16,"nm","start")+fe12(358,157,"","1","8",22.2,17,"var(--ink)")+tt(394,163,"× 8 +",22.4,17,"nm","start")+fe12(456,157,"","1","2",22.6,17,"var(--ink)")+tt(492,163,"× 6 + 4 = 8 個",22.8,17,"nm","start");
  var cx=340,cy=262,N=[[-52,-36],[52,-36],[-52,40],[52,40]],q="";
  N.forEach(function(a){q+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+a[0])+'" y2="'+(cy+a[1])+'" style="stroke:var(--ink);stroke-width:2.4"/>';});
  o+=G(34,q)+ion(cx,cy,17,"Si",OR13,34.2,13);N.forEach(function(a,k){o+=ion(cx+a[0],cy+a[1],13,"O",BL13,34.4+k*.4,12);});
  o+=tt(520,252,"SiO₂(二酸化ケイ素)",36,16,"nm","start")+tt(520,282,"Si : O = 1 : 2",38,20,"hv","start");
  return o;}},
/* 9 分子結晶 */
{d:46,caps:[[0,"分子が、分子間力で集まってできた結晶を、分子結晶といいます。"],[8,"分子間力とは、分子どうしを引き合わせる、弱い力のことです。"],[16,"ドライアイス、CO₂ では、分子が、面心立方格子の位置に並びます。単位格子には、4分子です。"],[28,"分子間力は弱いので、やわらかく、融点が低く、昇華しやすいものもあります。ヨウ素や、ナフタレンも、分子結晶です。"],[40,"電気は、通しません。"]],
 svg:function(){var o="",x=36,y=64,s=135;
  o+=frame7(x,y,s,.6)+cell7(x,y,s,it7(FCC7,BL13,14,16));
  o+=tc12(141,268,"ドライアイスの単位格子",1,14,INK13)+tc12(141,296,"(青い球 1 個が CO₂ 分子 1 個)",16,13,INK13);
  var T=[["分子間力で 弱く 結びつく","分子どうしを引き合わせる 弱い力",8],["やわらかく、融点が低い","昇華しやすいものも多い",28],["例","CO₂(ドライアイス) , I₂(ヨウ素) , ナフタレン",30],["電気を通さない","",40]];
  T.forEach(function(a,k){var y=56+k*66;o+=G(a[2],'<rect x="320" y="'+y+'" width="456" height="56" rx="12" class="card"/>')+tt(336,y+(a[1]?26:36),a[0],a[2]+.2,16.5,"nm","start");if(a[1])o+=tt(336,y+46,a[1],a[2]+.5,12.5,"cl","start");});
  return o;}},
/* 9-2 結晶と非晶質 */
{d:56,caps:[[0,"結晶は、粒子が規則正しく並んだ固体です。これに対して、粒子の並びに規則性がない固体を、非晶質(アモルファス)といいます。"],[12,"二酸化ケイ素 SiO₂ で比べましょう。左の石英は、Si と O が規則正しく並んだ結晶です。右の石英ガラスは、並び方に規則性がありません。"],[28,"加熱すると、結晶は決まった温度で融解し、融点が一定です。非晶質は一定の融点を示さず、だんだんやわらかくなります。"],[44,"非晶質には、ガラスのほか、太陽電池に使うアモルファスシリコンや、アモルファス金属があります。"]],
 svg:function(){var o="";
  function net(x0,y0,w,h,jit,seed,t){var L=25,a=L*Math.sqrt(3),R=lcg(seed),P={},B=[],i,j,s="",q="";
   function pt(i,j,k){var key=i+","+j+","+k;if(!P[key]){var x=x0+12+i*a+j*a/2,y=y0+12+j*1.5*L+(k?L:0);P[key]=[x+(R()-.5)*2*jit,y+(R()-.5)*2*jit,x,y];}return P[key];}
   for(j=0;j<5;j++)for(i=-3;i<6;i++){var A=pt(i,j,0),Bp=pt(i,j,1);B.push([A,Bp]);B.push([Bp,pt(i,j+1,0)]);B.push([Bp,pt(i-1,j+1,0)]);}
   var inn=function(p){return p[2]>x0+4&&p[2]<x0+w-4&&p[3]>y0+4&&p[3]<y0+h-4;};
   B.forEach(function(b){if(!inn(b[0])||!inn(b[1]))return;s+='<line x1="'+b[0][0].toFixed(1)+'" y1="'+b[0][1].toFixed(1)+'" x2="'+b[1][0].toFixed(1)+'" y2="'+b[1][1].toFixed(1)+'" style="stroke:#AFC0CB;stroke-width:1.6"/>';q+='<circle cx="'+((b[0][0]+b[1][0])/2).toFixed(1)+'" cy="'+((b[0][1]+b[1][1])/2).toFixed(1)+'" r="3.6" style="fill:#E0574A;stroke:var(--ink);stroke-width:.8"/>';});
   for(var k in P){var p=P[k];if(inn(p))q+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="5.6" style="fill:#5B7FD6;stroke:var(--ink);stroke-width:1"/>';}
   return G(t,'<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" rx="10" style="fill:#fff;fill-opacity:.04;stroke:var(--line);stroke-width:1.4"/>'+s+q);}
  o+=net(30,74,240,150,0,1,12)+tc12(150,64,"石英(結晶)",12.2,15,BL13)+tc12(150,244,"規則正しく並ぶ",12.6,13,INK13);
  o+=net(296,74,240,150,8,7,16)+tc12(416,64,"石英ガラス(非晶質)",16.2,15,OR13)+tc12(416,244,"並びに規則性がない",16.6,13,INK13);
  o+=G(12,'<circle cx="44" cy="266" r="5.6" style="fill:#5B7FD6;stroke:var(--ink);stroke-width:1"/><circle cx="96" cy="266" r="3.6" style="fill:#E0574A;stroke:var(--ink);stroke-width:.8"/>')+tc12(54,271,"Si",12,12,INK13,"start")+tc12(104,271,"O",12,12,INK13,"start");
  /* 加熱したときの温度変化 */
  var gx=566,gy=74,gw=200,gh=150,X=function(t){return gx+t*gw/100;},Yv=function(v){return gy+gh-v*gh/100;};
  o+=G(28,'<path d="M'+gx+' '+gy+' V'+(gy+gh)+' H'+(gx+gw)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(gx+2,gy-8,"温度",28,12,"nm","start")+tt(gx+gw,gy+gh+18,"加熱時間",28,12,"nm","end");
  o+=dr15("M"+X(0)+" "+Yv(6)+" L"+X(34)+" "+Yv(52)+" L"+X(70)+" "+Yv(52)+" L"+X(96)+" "+Yv(90),29,3,BL13,3)+tc12(X(52),Yv(52)-8,"融点で一定",31,11.5,BL13);
  o+=dr15("M"+X(0)+" "+Yv(6)+" C"+X(30)+" "+Yv(20)+" "+X(60)+" "+Yv(30)+" "+X(96)+" "+Yv(66),33,3,OR13,3)+tc12(X(60),Yv(28)+20,"一定の融点がない",35,11.5,OR13);
  o+=G(29.4,tc12(X(97),Yv(90)-6,"結晶",29.4,12,BL13,"end"))+G(35.4,tc12(X(96),Yv(66)+18,"非晶質",35.4,12,OR13,"end"));
  o+=pill13(60,292,680,"非晶質の例:ガラス ・ アモルファスシリコン(太陽電池) ・ アモルファス金属",44,14,OR13);
  return o;}},
/* 10 まとめ */
{d:42,caps:[[0,"第7回のまとめです。"],[4,"イオン結晶は、陽イオンと陰イオンが、静電気力で結びついた結晶です。NaCl 型は、配位数が6、CsCl 型は 8、ZnS 型は 4 です。"],[16,"共有結合の結晶は、原子が共有結合でつながった結晶で、ダイヤモンドや SiO₂ があります。"],[28,"分子結晶は、分子間力で集まった結晶で、ドライアイスなどがあります。"],[36,"どの結晶も、イオンや原子の数を数え、質量を体積で割って、密度を求めます。"]],
 svg:function(){var R=[["イオン結晶","配位数 NaCl型 6、CsCl型 8、ZnS型 4",4],["共有結合の結晶","C(ダイヤモンド)・SiO₂ : かたい",16],["分子結晶","ドライアイス・I₂ : やわらかい",28],["密度","ρ = 単位格子の質量 ÷ 体積",36]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(230,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"数える → 質量 を 体積 で割る",36,14,OR13);return o;}}
];
addHd2(R7,1,[[0,42,"イオン結晶"]]);addHd2(R7,2,[[0,56,"NaCl型の構造"]]);addHd2(R7,3,[[0,60,"単位格子のイオンの数"]]);addHd2(R7,4,[[0,48,"イオン半径と辺の長さ"]]);addHd2(R7,5,[[0,52,"密度の計算"]]);addHd2(R7,6,[[0,40,"CsCl型"]]);addHd2(R7,7,[[0,48,"ZnS型"]]);addHd2(R7,8,[[0,52,"共有結合の結晶"]]);addHd2(R7,9,[[0,46,"分子結晶"]]);addHd2(R7,10,[[0,56,"結晶と非晶質"]]);addHd2(R7,11,[[0,42,"まとめ"]]);
askAdd(R7,askT({"q": "塩化ナトリウムの単位格子(NaCl 型)の一辺は 0.56 nm である。|Na⁺ と Cl⁻ の中心間距離は? Na⁺ に最も近い Cl⁻ は何個か。", "ans": "0.28 nm・6 個", "ac": "答えは、0.28 nm、6個です。NaCl 型では、一辺の上に、Na⁺ と Cl⁻ が交互に並び、接しています。中心間距離は一辺の半分です。Na⁺ のまわりには、上下・左右・前後に Cl⁻ が6個あります。", "g": ["NaCl 型:Na⁺ と Cl⁻ が 交互に並ぶ", "一辺 a = 0.56 nm"], "s": ["辺の上で Na⁺ − Cl⁻ − Na⁺ と並ぶ", "中心間距離 = a / 2 = 0.28 nm", "上下・左右・前後に 1 個ずつ", "→ 0.28 nm ・ 配位数 6"], "think": 12}),8);
INSX(7,R7,5,EXR(40,[[0,"イオン半径の例題です。塩化ナトリウムの単位格子の一辺は、0.56 nm です。塩化物イオンの半径を 0.17 nm とすると、ナトリウムイオンの半径は、いくらでしょうか。"],[12,"NaCl 型では、一辺の上で、陽イオンと陰イオンが、接しています。一辺の長さは、陽イオンと陰イオンの半径の和の、2倍です。"],[24,"Na⁺ の半径は、0.56 ÷ 2 − 0.17 で、0.11 nm です。"],[32,"一辺 = 2 ×(陽イオンの半径 + 陰イオンの半径)です。"]],
 "イオンの半径を求める",["NaCl の単位格子の一辺は 0.56 nm、Cl⁻ の半径は 0.17 nm である。","Na⁺ の半径は何 nm か。"],
 [[12,"辺の上で接する: a = 2(r₊ + r₋)"],[24,{f:["r₊ =","0.56","2","− 0.17 = 0.11 nm"]}]],
 [28,"Na⁺ の半径 0.11 nm"],[32,"NaCl 型: 一辺 = 2 × (r₊ + r₋)"]),"例題 イオン半径","NaCl 型: a = 2(r₊ + r₋)。0.56 ÷ 2 − 0.17 = 0.11 nm。");
/* ========== 理論化学 第8回 溶解と溶解度 ========== */
/* 水分子: (x,y)=O の中心, ang=イオンの向き(度, 画面座標), face="O"(O側をイオンへ) / "H"(H側をイオンへ) */
function wat8(x,y,ang,face,t){x=+x;y=+y;var a0=(face=="O"?ang+180:ang),o="",hs=[],k;
  [-52,52].forEach(function(da){var a=(a0+da)*Math.PI/180;hs.push([x+20*Math.cos(a),y+20*Math.sin(a)]);});
  hs.forEach(function(h){o+='<line x1="'+x+'" y1="'+y+'" x2="'+h[0].toFixed(1)+'" y2="'+h[1].toFixed(1)+'" style="stroke:var(--ink);stroke-width:2"/>';});
  o+='<circle cx="'+x+'" cy="'+y+'" r="12" style="fill:#E8584F;stroke:var(--ink);stroke-width:1.4"/>';
  hs.forEach(function(h){o+='<circle cx="'+h[0].toFixed(1)+'" cy="'+h[1].toFixed(1)+'" r="7" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>';});
  return G(t,o);}
function ring8(cx,cy,D,face,t){var o="",i,a;for(i=0;i<4;i++){a=i*90+45;o+=wat8((cx+D*Math.cos(a*Math.PI/180)).toFixed(1),(cy+D*Math.sin(a*Math.PI/180)).toFixed(1),a+180,face,t+i*.4);}return o;}
/* ビーカー */
function bk8(x,y,w,h,wl,t){return G(t,'<rect x="'+x+'" y="'+(y+h*(1-wl))+'" width="'+w+'" height="'+(h*wl)+'" style="fill:rgb(90,160,230);fill-opacity:.42"/><path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round"/>');}
function sd8(x,y,r,col,t){return dotc(x,y,r,col,t,1.2);}
var R8=[
{d:6,caps:[[0,"理論化学の第8回は、溶解と溶解度です。物質が、水に溶けるしくみと、溶ける量を、考えます。"]],svg:title1("溶けるしくみ・溶解度・気体の溶解")},
/* 1 溶解のしくみ */
{d:56,caps:[[0,"食塩を水に入れると、溶けてなくなります。水分子は、O 側がマイナス、H 側がプラスに、かたよっています。この電気の偏りを、極性といいます。"],[16,"ナトリウムイオンの、まわりには、水分子の O 側が、集まります。"],[24,"塩化物イオンの、まわりには、水分子の H 側が、集まります。"],[32,"イオンが水分子に、取り囲まれることを、水和といいます。水和によって、イオンは、ばらばらに、なって溶けます。"],[44,"極性の大きい水は、イオンや極性分子を溶かし、極性のないヘキサンは、ヨウ素などを溶かします。似たものは、似たものを溶かします。"]],
 svg:function(){var o="";
  o+=ion(120,150,22,"Na⁺",OR13,15,14)+ring8(120,150,52,"O",16)+tc12(120,252,"Na⁺ の水和",20,14,INK13);
  o+=ion(300,150,28,"Cl⁻",BL13,23,16)+ring8(300,150,58,"H",24)+tc12(300,252,"Cl⁻ の水和",28,14,INK13);
  o+=G(.6,wat8(60,308,0,"H",.6)+tt(88,314,"水分子: O 側が負(δ−)、H 側が正(δ+)",.8,13.5,"nm","start"));
  o+=G(32,'<rect x="20" y="268" width="380" height="1" style="fill:none"/>')+tc12(210,74,"水和: イオンが水分子に取り囲まれる",32.2,15,RD13);
  var T=[["極性の大きい 水","NaCl ・ エタノール ・ 砂糖",44,OR13],["極性のない ヘキサン","ヨウ素 I₂ ・ ナフタレン",48,BL13]];
  T.forEach(function(a,k){var y=64+k*88;o+=G(a[2],'<rect x="440" y="'+y+'" width="336" height="76" rx="12" class="card"/>')+tt(458,y+32,a[0],a[2]+.2,17,"nm","start")+tt(458,y+58,"よく溶ける: "+a[1],a[2]+.5,13.5,"cl","start");});
  o+=pill13(440,252,336,"似たものは 似たものを溶かす",50,15,OR13);
  return o;}},
/* 2 溶解度と飽和 */
{d:42,caps:[[0,"一定の量の水に、溶ける物質の量には、限りがあります。"],[8,"まだ溶けられる状態の溶液を、不飽和溶液。これ以上、溶けない状態を、飽和溶液といいます。"],[22,"溶媒 100グラムに、溶ける溶質の、最大の質量を、溶解度といいます。単位は、グラム毎 100グラムの水です。"],[34,"溶解度は、物質と、温度で決まります。"]],
 svg:function(){var o="",i;
  o+=bk8(50,96,150,150,.7,.6)+tc12(125,276,"不飽和溶液",1,15,INK13);
  [[80,170],[120,190],[160,176],[100,214],[150,222]].forEach(function(p,k){o+=sd8(p[0],p[1],7,OR13,2+k*.3);});
  o+=bk8(250,96,150,150,.7,10)+tc12(325,276,"飽和溶液",11,15,INK13);
  [[280,170],[320,184],[360,170],[300,206],[345,214],[380,196],[270,200],[335,160]].forEach(function(p,k){o+=sd8(p[0],p[1],7,OR13,12+k*.3);});
  [[290,238],[315,238],[340,238],[365,238]].forEach(function(p,k){o+=G(14,'<rect x="'+(p[0]-9)+'" y="228" width="18" height="16" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>');});
  o+=tc12(325,84,"底に溶け残りがある",14.4,13.5,RD13);
  o+=G(22,'<rect x="450" y="70" width="326" height="116" rx="12" class="card"/>')+tt(466,100,"溶解度",22.2,18,"nm","start")+tt(466,132,"溶媒 100 g に溶ける",22.5,16,"nm","start")+tt(466,160,"溶質の最大の質量 [g]",22.8,16,"nm","start");
  o+=G(34,'<rect x="450" y="204" width="326" height="76" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(613,236,"物質と温度で決まる",34.2,17,"hv")+tt(613,262,"単位: g/水 100 g",34.5,14,"nm");
  return o;}},
/* 3 溶解度曲線 */
{d:44,caps:[[0,"溶解度を、温度に対して、グラフにしたものを、溶解度曲線といいます。"],[8,"硝酸カリウムは、温度が上がるほど、溶解度が大きく増えます。"],[18,"一方、塩化ナトリウムは、温度が変わっても、ほとんど変わりません。"],[28,"硝酸カリウムは、60℃で 110、20℃で 32 です。"],[36,"高温の飽和溶液を冷やすと、溶けきれなくなった分が、結晶として出てきます。これを再結晶といいます。"]],
 svg:function(){var o="",X=function(t){return 80+t*4.6;},Y=function(g){return 290-g*1.2;},i;
  [0,50,100,150].forEach(function(g){o+=G(.4,'<line x1="80" y1="'+Y(g)+'" x2="450" y2="'+Y(g)+'" style="stroke:var(--muted);stroke-width:1;opacity:.45"/>')+tt(72,Y(g)+5,g,.4,13,"mut","end");});
  [0,20,40,60,80].forEach(function(t){o+=tt(X(t),310,t,.4,13,"mut");});
  o+=G(.4,'<path d="M80 '+Y(190)+' V290 H460" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(80,64,"溶解度 [g/水 100 g]",.4,13.5,"nm","start")+tt(460,332,"温度 [℃]",.4,13,"nm","end");
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],N=[[0,35.7],[20,35.9],[40,36.4],[60,37.1],[80,38]];
  function path(P){var s="M"+X(P[0][0])+" "+Y(P[0][1]),k,a,b,c,d,c1,c2;for(k=0;k<P.length-1;k++){a=P[Math.max(k-1,0)];b=P[k];c=P[k+1];d=P[Math.min(k+2,P.length-1)];c1=[X(b[0])+(X(c[0])-X(a[0]))/6,Y(b[1])+(Y(c[1])-Y(a[1]))/6];c2=[X(c[0])-(X(d[0])-X(b[0]))/6,Y(c[1])-(Y(d[1])-Y(b[1]))/6];s+=" C"+c1[0].toFixed(1)+" "+c1[1].toFixed(1)+","+c2[0].toFixed(1)+" "+c2[1].toFixed(1)+","+X(c[0]).toFixed(1)+" "+Y(c[1]).toFixed(1);}return s;}
  o+=G(8,'<path d="'+path(K)+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>');K.forEach(function(p){o+=dotc(X(p[0]),Y(p[1]),5,OR13,8.5,1.5);});
  o+=tc12(X(80)-34,Y(169)-14,"KNO₃",9,15,OR13,"end");
  o+=G(18,'<path d="'+path(N)+'" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>');N.forEach(function(p){o+=dotc(X(p[0]),Y(p[1]),5,BL13,18.5,1.5);});
  o+=tc12(X(80)-6,Y(38)-14,"NaCl",19,15,BL13,"end");
  [[60,110],[20,32]].forEach(function(p,k){var t0=28+k*2;o+=G(t0,'<path d="M80 '+Y(p[1])+' H'+X(p[0])+' V290" style="fill:none;stroke:'+RD13+';stroke-width:1.8;stroke-dasharray:5 4"/>')+tc12(X(p[0])+10,Y(p[1])+(k?26:22),p[1],t0+.4,15,RD13,"start");});
  var C=[["温度が上がると増える","KNO₃ は大きく変化",8],["あまり変わらない","NaCl はほぼ一定",18],["冷やすと 結晶が出る","溶けきれない分が析出(再結晶)",36]];
  C.forEach(function(a,k){var y=70+k*86;o+=G(a[2],'<rect x="500" y="'+y+'" width="276" height="72" rx="12" class="card"/>')+tt(516,y+30,a[0],a[2]+.2,16,"nm","start")+tt(516,y+54,a[1],a[2]+.5,13,"cl","start");});
  return o;}},
/* 4 析出量 */
{d:60,caps:[[0,"硝酸カリウムの、60℃の飽和溶液 210グラムを、20℃まで冷やすと、結晶は何グラム出るでしょう。"],[10,"60℃の飽和溶液 210グラムは、水 100グラムと、硝酸カリウム 110グラムです。"],[20,"20℃では、水 100グラムに、32グラムしか溶けません。"],[28,"溶けきれない、110 引く 32 で、78グラムが、結晶として出ます。"],[38,"では、飽和溶液が 420グラムなら、どうでしょう。溶液の量が、2倍なので、析出量も 2倍の、156グラムです。"],[50,"式で書くと、析出量 x と、飽和溶液の質量の比は、78 対 210 と、同じです。"]],
 svg:function(){var o="",sc=1.35,x0=40;
  o+=tt(40,70,"60 ℃",.6,15,"nm","start");
  o+=G(10,'<rect x="'+x0+'" y="78" width="'+100*sc+'" height="40" style="fill:#2F6496;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+100*sc)+'" y="78" width="'+110*sc+'" height="40" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+67,104,"水 100 g",10.2,14,"nm")+tt(x0+100*sc+74,104,"KNO₃ 110 g",10.4,14,"nm");
  o+=tt(40,160,"20 ℃",.6,15,"nm","start");
  o+=G(20,'<rect x="'+x0+'" y="168" width="'+100*sc+'" height="40" style="fill:#2F6496;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+100*sc)+'" y="168" width="'+32*sc+'" height="40" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+67,194,"水 100 g",20.2,14,"nm")+tt(x0+100*sc+22,194,"32",20.4,14,"nm");
  o+=G(28,'<rect x="'+(x0+132*sc)+'" y="168" width="'+78*sc+'" height="40" style="fill:'+RD13+';fill-opacity:.65;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+132*sc+53,194,"析出 78 g",28.2,14,"nm");
  o+=G(28,'<path d="M'+(x0+100*sc)+' 126 V160" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:4 3"/>');
  o+=G(10,'<path d="M'+x0+' 232 H'+(x0+210*sc)+'" style="stroke:var(--ink);stroke-width:2"/><path d="M'+x0+' 226 V238 M'+(x0+210*sc)+' 226 V238" style="stroke:var(--ink);stroke-width:2"/>')+tt(x0+105*sc,256,"飽和溶液 210 g",10.4,14,"nm");
  o+=G(28,'<rect x="440" y="62" width="336" height="58" rx="12" class="card"/>')+tt(456,98,"析出量 = 110 − 32 = 78 g",28.2,18,"nm","start");
  o+=G(38,'<rect x="440" y="132" width="336" height="48" rx="12" class="card"/>')+tt(456,164,"飽和溶液 420 g では 2 倍",38.2,16,"nm","start");
  o+=G(50,'<rect x="440" y="192" width="336" height="130" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(456,222,"x : 420 = 78 : 210",50.2,17,"nm","start")+G(52,fe12(456,270,"x =  78 ×","420","210",52,17,"var(--ink)"))+tt(620,276,"= 156 g",56,20,"hv","start");
  return o;}},
/* 5 水和物 */
{d:50,caps:[[0,"硫酸銅(Ⅱ)五水和物は、結晶の中に、水を含んでいます。溶かすと、この水は、溶媒の一部になります。"],[10,"CuSO₄ の式量は 160、5H₂O は 90 で、五水和物の式量は 250 です。"],[20,"たとえば、五水和物 50グラムの中には、CuSO₄ が 32グラム、水が 18グラム、含まれています。"],[30,"20℃の溶解度を 20 として、この五水和物を、飽和にする、水の量を求めましょう。"],[38,"溶質 対 溶媒の比は、20 対 100。溶媒は、160グラムなので、加える水は、142グラムです。"]],
 svg:function(){var o="",sc=3.4,x0=40;
  o+=tt(40,68,"CuSO₄・5H₂O  50 g",.6,15,"nm","start");
  o+=G(10,'<rect x="'+x0+'" y="78" width="'+32*sc+'" height="44" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+32*sc)+'" y="78" width="'+18*sc+'" height="44" style="fill:#2F6496;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+16*sc,106,"CuSO₄ 32 g",10.2,13.5,"nm")+tt(x0+41*sc,106,"H₂O 18 g",10.4,13,"nm");
  o+=tt(x0,150,"式量: 160 + 90 = 250",14,14,"cl","start");
  o+=G(20,'<rect x="24" y="168" width="400" height="150" rx="12" class="card"/>')+tt(40,196,"溶液の中身",20.2,15,"nm","start");
  o+=G(20.4,'<rect x="40" y="208" width="'+32*sc+'" height="44" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(40+16*sc,236,"溶質 32 g",20.6,13.5,"nm");
  o+=G(30,'<rect x="'+(40+32*sc)+'" y="208" width="'+160*sc*.45+'" height="44" style="fill:#2F6496;stroke:var(--ink);stroke-width:1.8"/>')+tt(40+32*sc+160*sc*.225,236,"溶媒 (18 + x) g",30.2,13.5,"nm")+tt(232,284,"20 : 100 = 32 : (18 + x)",38,15,"hv","start");
  o+=G(10,'<rect x="460" y="62" width="316" height="58" rx="12" class="card"/>')+tt(476,98,"50 g 中の CuSO₄",10.2,16,"nm","start")+G(10.4,fe12(640,92,"=","160","250",10.4,15,"var(--ink)"))+tt(690,98,"× 50 = 32 g",12,15,"nm","start");
  o+=G(38,'<rect x="460" y="136" width="316" height="62" rx="12" class="card"/>')+tt(476,174,"18 + x = 160",38.2,18,"nm","start");
  o+=G(44,'<rect x="460" y="212" width="316" height="62" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(618,252,"x = 142 g",44.2,22,"hv");
  return o;}},
/* 6 気体の溶解度 */
{d:60,caps:[[0,"気体の溶解度は、固体とは、逆の性質があります。温度が高いほど、溶ける量は、減ります。"],[12,"また、溶ける量は、圧力に比例します。これを、ヘンリーの法則といいます。圧力が 2倍になると、溶ける物質量も、2倍です。"],[28,"混合気体では、それぞれの気体の、分圧に比例します。"],[36,"例として、20℃、1.0×10⁵ Pa の酸素は、水 1 L に、1.4×10⁻³ mol 溶けます。"],[46,"空気中の酸素の分圧は、全圧の 5分の 1 なので、溶ける量も、5分の 1 の、2.8×10⁻⁴ mol です。"]],
 svg:function(){var o="",i;
  function vs(x,P,n,t){var s="",k;s+=bk8(x,76,130,150,.5,t)+tc12(x+65,258,P,t+.2,15,INK13);
    for(k=0;k<n;k++)s+=sd8(x+22+(k%3)*40+(k>2?14:0),104+Math.floor(k/3)*20,6,"#8A93A0",t+.3);
    for(k=0;k<n;k++)s+=sd8(x+26+(k%3)*38,166+Math.floor(k/3)*24+(k%2)*6,6,BL13,t+.6+k*.2);return s;}
  o+=vs(40,"圧力 P",3,12)+vs(210,"圧力 2P",6,16);
  o+=sd8(48,60,6,"#8A93A0",.6)+tt(60,65,"気体",.6,13,"nm","start")+sd8(116,60,6,BL13,.6)+tt(128,65,"水に溶けた気体",.6,13,"nm","start");
  o+=G(.6,'<rect x="20" y="288" width="350" height="36" rx="12" class="card"/>')+tt(195,312,"温度が高いほど 溶ける量は 減る",.8,14.5,"nm");
  o+=G(28,'<rect x="400" y="62" width="376" height="62" rx="12" class="card"/>')+tt(416,92,"ヘンリーの法則",28.2,17,"nm","start")+tt(416,114,"溶ける物質量 ∝ 気体の圧力(混合気体は分圧)",28.5,13.5,"cl","start");
  o+=G(38,'<rect x="400" y="138" width="376" height="184" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(416,166,"空気中の O₂(全圧 1.0×10⁵ Pa)",38.2,14.5,"nm","start")+tt(416,200,"O₂ の分圧 = 全圧 ×",38.4,15,"nm","start")+fe12(566,196,"","1","5",38.6,15,"var(--ink)")+G(46,tt(416,246,"溶ける量 = 1.4×10⁻³ ×",46.2,15,"nm","start")+fe12(592,242,"","1","5",46.2,15,"var(--ink)"))+tt(416,296,"= 2.8×10⁻⁴ mol",52,22,"hv","start");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第8回のまとめです。"],[4,"イオンは、水和して溶けます。似たものは、似たものを溶かします。"],[14,"溶解度は、溶媒 100グラムに、溶ける溶質の最大の質量です。冷やすと、溶解度の差だけ、結晶が出ます。"],[26,"水和物は、結晶の水も、溶媒に数えます。"],[32,"気体の溶解度は、温度が高いほど小さく、圧力、または分圧に比例します。"]],
 svg:function(){var R=[["溶けるしくみ","水和・極性、似たものは似たものを溶かす",4],["溶解度","溶媒 100 g に溶ける溶質の最大質量",14],["析出量","溶解度の差 ・ 質量比で計算",20],["水和物","結晶中の水は 溶媒に数える",26],["気体","高温で減る ・ 分圧に比例(ヘンリー)",32]],o="";
  R.forEach(function(r,i){var y=42+i*50;o+=cardR(24,y,752,42,r[2])+tt(40,y+28,r[0],r[2]+.2,16,"nm","start")+tt(230,y+27,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"溶けるしくみ → 量の計算",36,13.5,OR13);return o;}}
];
addHd2(R8,1,[[0,56,"溶解のしくみ"]]);addHd2(R8,2,[[0,42,"溶解度と飽和"]]);addHd2(R8,3,[[0,44,"溶解度曲線"]]);addHd2(R8,4,[[0,60,"析出量の計算"]]);addHd2(R8,5,[[0,50,"水和物の溶解"]]);addHd2(R8,6,[[0,60,"気体の溶解度"]]);addHd2(R8,7,[[0,40,"まとめ"]]);
askAdd(R8,askT({"q": "0 ℃、1.0×10⁵ Pa で、水 1.0 L に O₂ は標準状態換算で 49 mL 溶ける。|0 ℃、5.0×10⁵ Pa で、水 2.0 L に溶ける O₂ は何 g か。(O₂ = 32)", "ans": "0.70 g", "ac": "答えは、0.70 g です。溶ける量は、圧力と水の量に比例します。標準状態に換算した体積は、49 かける 5 かける 2 で 490 mL、0.0219 mol、かける 32 で 0.70 g です。", "g": ["1.0×10⁵ Pa ・ 水 1.0 L → 49 mL(標準状態)", "圧力 5 倍 ・ 水 2 倍"], "s": ["溶ける量 ∝ 圧力 × 水の量", "49 mL × 5 × 2 = 490 mL(標準状態)", "490 / 22400 = 2.19×10⁻² mol", "→ × 32 ≒ 0.70 g"], "think": 12}),7);
INSX(8,R8,3,EXR(40,[[0,"溶解度を使う例題です。硝酸カリウムの溶解度は、60 ℃ で 110 です。60 ℃ の飽和水溶液 105 g には、硝酸カリウムが、何 g 溶けているでしょうか。"],[12,"溶解度 110 は、水 100 g に、110 g まで溶けるという意味です。飽和溶液 210 g の中に、溶質が 110 g です。"],[22,"溶液と溶質の量の比は、一定です。105 × 210 分の 110 で、55 g です。"],[32,"飽和溶液では、溶液 : 溶質 の比が、いつも同じです。"]],
 "飽和溶液に溶けている量",["KNO₃ の溶解度は 60 ℃ で 110 である。","60 ℃ の飽和水溶液 105 g に溶けている KNO₃ は何 g か。"],
 [[12,"飽和溶液 210 g(水 100 + 溶質 110)に溶質 110 g"],[22,{f:["105 ×","110","210","= 55 g"]}]],
 [26,"55 g"],[32,"飽和溶液: 溶液 : 溶質 の比は一定"]),"例題 飽和溶液の溶質","KNO₃ 60 ℃ 溶解度 110: 飽和溶液 105 g 中 105 × 110/210 = 55 g。");
/* ========== 理論化学 第9回 希薄溶液の性質 ========== */
/* 滑らかな曲線(Catmull-Rom → Bezier)。pts は画面座標 */
function cr9(P){var s="M"+P[0][0].toFixed(1)+" "+P[0][1].toFixed(1),k,a,b,c,d;for(k=0;k<P.length-1;k++){a=P[Math.max(k-1,0)];b=P[k];c=P[k+1];d=P[Math.min(k+2,P.length-1)];s+=" C"+(b[0]+(c[0]-a[0])/6).toFixed(1)+" "+(b[1]+(c[1]-a[1])/6).toFixed(1)+","+(c[0]-(d[0]-b[0])/6).toFixed(1)+" "+(c[1]-(d[1]-b[1])/6).toFixed(1)+","+c[0].toFixed(1)+" "+c[1].toFixed(1);}return s;}
var R9=[
{d:6,caps:[[0,"理論化学の第9回は、希薄溶液の性質です。溶質を溶かすと、沸点や凝固点が、変わることを、考えます。"]],svg:title1("蒸気圧降下・沸点上昇・凝固点降下")},
/* 1 蒸気圧降下 */
{d:52,caps:[[0,"砂糖や食塩のように、蒸発しにくい物質を、不揮発性の溶質といいます。"],[8,"純粋な水では、表面の水分子が、蒸発して、水蒸気になります。"],[18,"砂糖水では、表面に、溶質の粒子が、混ざっています。そのぶん、蒸発する溶媒分子が、減ります。"],[32,"このため、溶液の蒸気圧は、純粋な溶媒より、低くなります。これを、蒸気圧降下といいます。"],[44,"溶質が、不揮発性なら、種類によらず、起こります。"]],
 svg:function(){var o="",i;
  o+=sd8(52,64,6,BL13,.6)+tt(64,69,"溶媒分子",.6,13,"nm","start")+sd8(150,64,9,OR13,.6)+tt(164,69,"溶質(不揮発性)",.6,13,"nm","start");
  o+=bk8(40,104,150,170,.62,.6)+bk8(230,104,150,170,.62,.6)+tc12(115,298,"純溶媒",.8,15,INK13)+tc12(305,298,"溶液",1,15,INK13);
  for(i=0;i<7;i++)o+=sd8(54+i*20.5,178,6,BL13,2+i*.1);
  [[62,200],[100,206],[140,198],[176,204],[80,226],[120,232],[160,228],[96,252],[146,256]].forEach(function(p,k){o+=sd8(p[0],p[1],6,BL13,2.5+k*.05);});
  [[70,136],[104,124],[140,140],[168,128],[122,152],[88,152]].forEach(function(p,k){o+=G(10+k*.3,'<g><circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" style="fill:'+BL13+';stroke:var(--ink);stroke-width:1.2"/></g>')+G(10+k*.3,'<path d="M'+p[0]+' '+(p[1]+10)+' V'+(p[1]+22)+'" style="stroke:var(--muted);stroke-width:1.6;stroke-dasharray:3 3"/>');});
  o+=tt(115,96,"蒸気圧 大",12,14,"hv");
  [[246,178,6,BL13],[272,178,9,OR13],[300,178,6,BL13],[322,178,6,BL13],[346,178,9,OR13],[368,178,6,BL13],[258,208,9,OR13],[290,210,6,BL13],[324,206,6,BL13],[356,212,9,OR13],[268,238,6,BL13],[304,240,9,OR13],[340,236,6,BL13],[286,262,6,BL13],[334,262,9,OR13]].forEach(function(p,k){o+=sd8(p[0],p[1],p[2],p[3],18+k*.1);});
  [[260,140],[318,130],[352,146]].forEach(function(p,k){o+=G(26+k*.3,'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" style="fill:'+BL13+';stroke:var(--ink);stroke-width:1.2"/>')+G(26+k*.3,'<path d="M'+p[0]+' '+(p[1]+10)+' V'+(p[1]+22)+'" style="stroke:var(--muted);stroke-width:1.6;stroke-dasharray:3 3"/>');});
  o+=tt(305,96,"蒸気圧 小",32,14,"hv");
  o+=G(8,'<rect x="420" y="66" width="356" height="70" rx="12" class="card"/>')+tt(438,96,"不揮発性の溶質",8.2,17,"nm","start")+tt(438,120,"蒸発しにくい物質(砂糖・食塩など)",8.5,13.5,"cl","start");
  o+=G(18,'<rect x="420" y="148" width="356" height="80" rx="12" class="card"/>')+tt(438,178,"表面を 溶質が占める",18.2,17,"nm","start")+tt(438,204,"蒸発する溶媒分子が 減る",18.5,13.5,"cl","start");
  o+=G(32,'<rect x="420" y="242" width="356" height="70" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(598,284,"蒸気圧降下: 溶液 < 純溶媒",32.2,18,"hv");
  return o;}},
/* 2 沸点上昇 */
{d:56,caps:[[0,"液体は、蒸気圧が、外の圧力と等しくなると、沸騰します。水は、1.013×10の5乗 Pa で、100℃です。"],[12,"溶液は、蒸気圧が低いので、100℃では、沸騰しません。"],[22,"蒸気圧が、外の圧力に、等しくなるまで、さらに温度を上げる必要があります。"],[32,"溶液の沸点は、純粋な溶媒より、高くなります。これを、沸点上昇といいます。上がった温度を、Δt_b と書きます。"],[46,"電気的な力ではなく、粒子の数で決まるため、不揮発性の溶質なら、どれも同じように、起こります。"]],
 svg:function(){var o="",X=function(t){return 80+(t-40)*4.6;},Y=function(p){return 290-p*1.3;};
  [0,50,100,150].forEach(function(p){o+=G(.4,'<line x1="80" y1="'+Y(p)+'" x2="430" y2="'+Y(p)+'" style="stroke:var(--muted);stroke-width:1;opacity:.45"/>')+tt(72,Y(p)+5,p,.4,13,"mut","end");});
  [40,60,80,100,120].forEach(function(t){o+=tt(X(t),310,t,.4,13,"mut");});
  o+=G(.4,'<path d="M80 '+(Y(165))+' V290 H440" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(80,60,"蒸気圧 [kPa]",.4,13.5,"nm","start")+tt(440,332,"温度 [℃]",.4,13,"nm","end");
  var P=[[40,7.4],[60,19.9],[80,47.4],[100,101.3],[110,143.3]],A=P.map(function(a){return [X(a[0]),Y(a[1])];}),B=P.map(function(a){return [X(a[0]+8),Y(a[1])];});
  o+=G(8,'<path d="'+cr9(A)+'" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>')+tc12(X(100)-14,Y(143)+4,"純溶媒",9,14,BL13,"end");
  o+=G(22,'<path d="'+cr9(B)+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>')+tc12(X(118)+8,Y(150),"溶液",23,14,OR13,"start");
  o+=G(.8,'<path d="M80 '+Y(101.3)+' H'+X(116)+'" style="fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:6 4"/>')+tt(92,Y(101.3)-8,"外圧 1.013×10⁵ Pa",1,13,"nm","start");
  o+=G(8.6,'<path d="M'+X(100)+' '+Y(101.3)+' V290" style="stroke:'+BL13+';stroke-width:1.8;stroke-dasharray:4 3"/>')+dotc(X(100),Y(101.3),5.5,BL13,8.6);
  o+=G(32,'<path d="M'+X(108)+' '+Y(101.3)+' V290" style="stroke:'+OR13+';stroke-width:1.8;stroke-dasharray:4 3"/>')+dotc(X(108),Y(101.3),5.5,OR13,32)+G(32.3,line1(X(100)+4,Y(101.3)+24,X(108)-4,Y(101.3)+24,32.3,RD13,3)+tc12(X(108)+16,Y(101.3)+42,"Δt_b",33,16,RD13,"start"));
  var C=[["沸騰する = 蒸気圧が外圧に等しい","水: 1.013×10⁵ Pa で 100 ℃",0.8],["溶液は 蒸気圧が低い","→ さらに温度を上げる必要",22],["沸点上昇 Δt_b","溶液の沸点 > 純溶媒の沸点",32]];
  C.forEach(function(a,k){var y=66+k*84;o+=G(a[2],'<rect x="480" y="'+y+'" width="296" height="72" rx="12" class="card"/>')+tt(496,y+30,a[0],a[2]+.2,14.5,"nm","start")+tt(496,y+54,a[1],a[2]+.5,13,"cl","start");});
  return o;}},
/* 3 凝固点降下 */
{d:52,caps:[[0,"液体を冷やしていくと、純粋な溶媒は、一定の温度で、固まり始めます。この温度が、凝固点です。凝固している間、温度は変わりません。"],[16,"溶液では、凝固点が、純粋な溶媒より、低くなります。これを、凝固点降下といいます。下がった温度を、Δt_f と書きます。"],[32,"また、溶液では、溶媒だけが、先に固まるので、濃度が少しずつ濃くなり、凝固点も、下がり続けます。"],[44,"冷却曲線は、右下がりに、なります。"]],
 svg:function(){var o="",X=function(t){return 90+t*3.4;},Y=function(T){return 150-T*34;};
  o+=G(.4,'<path d="M90 56 V300 H440" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(90,50,"温度 [℃]",.4,13.5,"nm","start")+tt(440,322,"時間",.4,13.5,"nm","end");
  o+=G(.4,'<line x1="90" y1="'+Y(0)+'" x2="440" y2="'+Y(0)+'" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>')+tt(82,Y(0)+5,"0",.4,13,"mut","end");
  o+=G(1,'<polyline points="'+X(0)+','+Y(1.6)+' '+X(20)+','+Y(0)+' '+X(50)+','+Y(0)+' '+X(70)+','+Y(-1.7)+'" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/>')+tc12(X(0)+6,Y(1.6)-10,"純溶媒",1.2,14,BL13,"start");
  o+=G(16,'<polyline points="'+X(0)+','+Y(1.6)+' '+X(24)+','+Y(-.9)+' '+X(48)+','+Y(-1.35)+' '+X(70)+','+Y(-2.4)+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/>')+tc12(X(70)+6,Y(-2.4)+4,"溶液",17,14,OR13,"start");
  o+=G(8,tt(X(35),Y(0)-10,"凝固が続く(一定)",8.2,13,"nm"));
  o+=G(16,'<line x1="'+X(24)+'" y1="'+Y(-.9)+'" x2="'+X(24)+'" y2="'+Y(0)+'" style="stroke:'+RD13+';stroke-width:2.2"/>')+dotc(X(24),Y(-.9),5.5,OR13,16)+tc12(X(24)+10,(Y(0)+Y(-.9))/2+5,"Δt_f",17,16,RD13,"start");
  o+=G(32,'<path d="M'+X(32)+' '+Y(-1.08)+' L'+X(44)+' '+Y(-1.08)+'" style="stroke:none"/>')+tt(X(36),Y(-3.6),"濃くなり 下がり続ける",32.2,13,"nm");
  var C=[["純溶媒: 一定の温度で凝固","凝固の間は 温度が変わらない",.8],["凝固点降下 Δt_f","溶液の凝固点 < 純溶媒の凝固点",16],["溶液は 右下がり","溶媒だけが固まり 濃度が増す",32]];
  C.forEach(function(a,k){var y=66+k*84;o+=G(a[2],'<rect x="480" y="'+y+'" width="296" height="72" rx="12" class="card"/>')+tt(496,y+30,a[0],a[2]+.2,14.5,"nm","start")+tt(496,y+54,a[1],a[2]+.5,13,"cl","start");});
  return o;}},
/* 3-2 冷却曲線と過冷却 */
{d:58,caps:[[0,"冷却曲線を、もう少しくわしく見ましょう。液体を冷やすと、凝固点より低くなっても、液体のままのことがあります。これを過冷却といいます。"],[14,"過冷却の状態で凝固が始まると、凝固熱が出て、温度が一時的に上がります。純溶媒では、そのあと凝固点で一定になります。"],[28,"溶液でも過冷却が起こり、凝固が始まると温度が上がります。そのあとは溶媒だけが固まって濃度が増すので、右下がりになります。"],[42,"溶液の凝固点は、右下がりの直線を左へのばして、冷やしていく線と交わる点で読みます。過冷却がなかったとして、凝固が始まる温度です。"]],
 svg:function(){var o="",Y=function(T){return 150-T*36;},cl=function(t){return 1.6-.107*t;},
  ax=function(x0,t,lab){var s=G(t,'<path d="M'+x0+' 66 V272 H'+(x0+300)+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><line x1="'+x0+'" y1="'+Y(0)+'" x2="'+(x0+300)+'" y2="'+Y(0)+'" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>')+tt(x0-6,Y(0)+5,"0",t,12,"mut","end")+tt(x0+4,62,"温度",t,12.5,"nm","start")+tt(x0+300,290,"冷却時間",t,12.5,"nm","end");return s+tc12(x0+150,62,lab,t,15,lab==="純溶媒"?BL13:OR13);},
  P=function(X,a){return "M"+a.map(function(p){return X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1);}).join(" L");};
  var X1=function(t){return 70+t*4;},X2=function(t){return 450+t*4;};
  /* 純溶媒 */
  o+=ax(70,.4,"純溶媒");
  o+=dr15(P(X1,[[0,1.6],[20,cl(20)]]),1,8,BL13)+dr15(P(X1,[[20,cl(20)],[22,0],[50,0],[70,-2.0]]),14,6,BL13);
  o+=tc12(X1(20),Y(cl(20))+24,"過冷却",6,14,RD13)+G(6,'<path d="M'+X1(14)+' '+(Y(0)+3)+' L'+X1(19.6)+' '+(Y(cl(20))-2)+'" style="stroke:'+RD13+';stroke-width:5;stroke-linecap:round;opacity:.35"/>');
  o+=G(15,a10(X1(26),Y(-.75),X1(22.6),Y(-.12),15,OR13,1.6))+tc12(X1(27),Y(-.85),"凝固熱で 温度が上がる",15.2,12,OR13,"start");
  o+=tc12(X1(36),Y(0)-10,"凝固点(一定)",17,13,BL13);
  /* 溶液 */
  var tf=22.43,Tf=cl(tf);
  o+=ax(450,28,"溶液");
  o+=G(28,'<line x1="450" y1="'+Y(0)+'" x2="750" y2="'+Y(0)+'" style="stroke:'+BL13+';stroke-width:1.4;stroke-dasharray:4 4"/>')+tc12(748,Y(0)-6,"純溶媒の凝固点",28.2,11.5,BL13,"end");
  o+=dr15(P(X2,[[0,1.6],[32,cl(32)]]),28.4,4,OR13)+dr15(P(X2,[[32,cl(32)],[34,-1.0],[60,-1.45],[72,-2.5]]),32.4,5,OR13);
  o+=tc12(X2(32),Y(cl(32))+24,"過冷却",33,14,RD13)+tc12(X2(50),Y(-1.25)-14,"右下がり",36,13,OR13);
  o+=G(42,'<line x1="'+X2(34)+'" y1="'+Y(-1.0)+'" x2="'+X2(tf)+'" y2="'+Y(Tf)+'" style="stroke:'+OR13+';stroke-width:2;stroke-dasharray:5 4"/>')+G(44,dotc(X2(tf),Y(Tf),6,RD13,44));
  o+=G(44,'<line x1="'+X2(10)+'" y1="'+Y(Tf)+'" x2="'+X2(tf)+'" y2="'+Y(Tf)+'" style="stroke:'+RD13+';stroke-width:1.2;stroke-dasharray:3 3"/><path d="M'+X2(10)+' '+Y(0)+' V'+Y(Tf)+' M'+(X2(10)-5)+' '+Y(0)+' H'+(X2(10)+5)+' M'+(X2(10)-5)+' '+Y(Tf)+' H'+(X2(10)+5)+'" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tc12(X2(10)-8,(Y(0)+Y(Tf))/2+5,"Δt_f",44.4,14,RD13,"end");
  o+=tc12(X2(tf)-10,Y(Tf)+26,"溶液の凝固点",44.6,13,RD13,"end");
  o+=ko(14,pill13(150,300,500,"過冷却:凝固点より下がっても 液体のまま",.8,14,OR13))+ko(28,pill13(150,300,500,"凝固が始まると 凝固熱で温度が一時的に上がる",14,14,OR13))+ko(42,pill13(150,300,500,"溶液は 溶媒だけが固まり 濃度が増すので右下がり",28,14,OR13))+pill13(110,300,580,"溶液の凝固点:右下がりの直線をのばし、冷やしていく線と交わる点",42,14,OR13);
  return o;}},
/* 4 質量モル濃度とΔt=Km */
{d:52,caps:[[0,"沸点上昇と、凝固点降下の大きさは、溶液の、質量モル濃度に、比例します。"],[8,"質量モル濃度は、溶媒 1キログラムあたりに、溶けている溶質の、物質量です。単位は、mol 毎 kg です。"],[22,"溶液の体積を使わないので、温度が変わっても、値は変わりません。"],[30,"式で書くと、Δt は、K かける m。K は、溶媒で決まる定数で、モル沸点上昇、モル凝固点降下と、いいます。"],[42,"水では、沸点上昇が 0.52、凝固点降下が 1.85 です。"]],
 svg:function(){var o="";
  o+=bk8(60,92,150,170,.65,.6)+sd8(110,230,8,OR13,1.5)+sd8(150,222,8,OR13,1.6)+sd8(128,248,8,OR13,1.7)+tc12(135,286,"水 1 kg",2,15,BL13)+tc12(135,76,"溶質 1 mol を溶かす",2.2,14,OR13);
  o+=G(10,'<rect x="250" y="130" width="160" height="80" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(330,164,"1 mol/kg",10.2,22,"hv")+tt(330,192,"質量モル濃度",10.4,14,"nm");
  o+=G(22,'<rect x="440" y="62" width="336" height="86" rx="12" class="card"/>')+tt(456,90,"質量モル濃度 m",22.2,17,"nm","start")+G(22.4,fe12(468,118,"=","溶質の物質量 [mol]","溶媒の質量 [kg]",22.4,13,"var(--ink)"));
  o+=G(30,'<rect x="440" y="158" width="336" height="80" rx="12" class="card"/>')+tt(456,190,"Δt_b = K_b × m",30.2,18,"nm","start")+tt(456,224,"Δt_f = K_f × m",30.5,18,"nm","start");
  o+=G(42,'<rect x="440" y="250" width="336" height="70" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(456,278,"水: K_b = 0.52 K・kg/mol",42.2,15,"hv","start")+tt(456,305,"K_f = 1.85 K・kg/mol",43,15,"hv","start");
  return o;}},
/* 5 計算(非電解質) */
{d:60,caps:[[0,"グルコース 9.0グラムを、水 200グラムに溶かした水溶液の、凝固点と沸点を求めましょう。グルコースの分子量は 180 です。"],[14,"物質量は、9.0 割る 180 で、0.050 mol。水は 0.200 kg なので、質量モル濃度は、0.25 mol 毎 kg です。"],[30,"凝固点降下は、1.85 かける 0.25 で、0.46 K。凝固点は、マイナス 0.46℃ です。"],[44,"沸点上昇は、0.52 かける 0.25 で、0.13 K。沸点は、100.13℃ です。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="24" y="50" width="752" height="46" rx="12" class="card"/>')+tt(40,80,"グルコース C₆H₁₂O₆(分子量 180) 9.0 g + 水 200 g",.8,16,"nm","start");
  o+=G(14,'<rect x="24" y="108" width="752" height="88" rx="12" class="card"/>')+tt(40,138,"物質量: 9.0 ÷ 180 = 0.050 mol",14.2,16,"nm","start")+G(18,fe12(40,168,"m =","0.050 mol","0.200 kg",18,16,"var(--ink)"))+tt(240,174,"= 0.25 mol/kg",20,18,"hv","start");
  o+=G(30,'<rect x="24" y="208" width="376" height="104" rx="12" class="card"/>')+tt(40,236,"凝固点",30.2,15,"cl","start")+tt(40,264,"Δt_f = 1.85 × 0.25 ≒ 0.46 K",30.5,16,"nm","start")+tt(40,296,"凝固点 = −0.46 ℃",34,18,"hv","start");
  o+=G(44,'<rect x="424" y="208" width="352" height="104" rx="12" class="card"/>')+tt(440,236,"沸点",44.2,15,"cl","start")+tt(440,264,"Δt_b = 0.52 × 0.25 = 0.13 K",44.5,16,"nm","start")+tt(440,296,"沸点 = 100.13 ℃",48,18,"hv","start");
  return o;}},
/* 6 電解質 */
{d:52,caps:[[0,"食塩のような、電解質を溶かすと、水の中で電離します。塩化ナトリウム 1個は、ナトリウムイオンと、塩化物イオンの、2個の粒子になります。"],[16,"沸点上昇や、凝固点降下は、溶けている粒子の、数で決まります。そのため、電離後の、粒子の質量モル濃度を、使います。"],[28,"塩化ナトリウム 0.10 mol を、水 500グラムに溶かすと、粒子は、0.20 mol を 2倍して、0.40 mol 毎 kg です。"],[40,"凝固点降下は、1.85 かける 0.40 で、0.74 K。凝固点は、マイナス 0.74℃ です。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="24" y="56" width="372" height="136" rx="12" class="card"/>');
  for(i=0;i<3;i++){o+=G(2+i*.3,'<rect x="'+(44+i*52)+'" y="96" width="40" height="24" rx="6" style="fill:#EAF3FA;stroke:var(--ink);stroke-width:1.4"/>')+tt(64+i*52,113,"NaCl",2.2+i*.3,12.5,"nm");}
  o+=tc12(116,84,"NaCl 3 個",2,14,INK13);
  o+=G(8,'<path d="M200 108 L224 108" style="stroke:var(--ink);stroke-width:2.4;marker-end:none"/><path d="M216 100 L226 108 L216 116" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  [[250,92],[320,92],[250,128],[320,128],[285,92],[285,128]].forEach(function(p,k){var na=k<3;o+=ion(p[0],p[1],14,na?"Na⁺":"Cl⁻",na?OR13:BL13,10+k*.3,10);});
  [[250,92],[320,92],[250,128],[320,128],[285,92],[285,128]].length;
  o+=tt(285,170,"電離して 粒子 6 個",12,14,"hv");
  o+=G(18,'<rect x="24" y="204" width="372" height="112" rx="12" class="card"/>')+tt(40,234,"1 個 → 粒子の数",18.2,15,"nm","start")+tt(40,262,"C₆H₁₂O₆ : 1   NaCl : 2",18.4,16,"nm","start")+tt(40,292,"CaCl₂ : 3",18.6,16,"nm","start");
  o+=G(28,'<rect x="424" y="56" width="352" height="116" rx="12" class="card"/>')+tt(440,84,"NaCl 0.10 mol + 水 500 g",28.2,15,"cl","start")+G(30,fe12(440,134,"粒子 m =","0.10 × 2","0.500",30,16,"var(--ink)"))+tt(640,140,"= 0.40 mol/kg",32,16,"hv","start");
  o+=G(40,'<rect x="424" y="186" width="352" height="130" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(440,222,"Δt_f = 1.85 × 0.40 = 0.74 K",40.2,17,"nm","start")+tt(440,270,"凝固点 = −0.74 ℃",44,22,"hv","start");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第9回のまとめです。"],[4,"不揮発性の溶質を溶かすと、蒸気圧が下がり、沸点は上がり、凝固点は下がります。"],[16,"変化の大きさは、質量モル濃度に比例し、Δt は、K かける m で求めます。"],[28,"電解質では、電離後の、粒子の数で、計算します。"]],
 svg:function(){var R=[["蒸気圧降下","不揮発性の溶質 → 蒸気圧が低くなる",4],["沸点上昇・凝固点降下","沸点は上がり、凝固点は下がる",10],["Δt = K × m","m = 溶質の物質量 ÷ 溶媒の質量 [kg]",16],["電解質","電離後の粒子の数で計算",28]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(290,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,298,500,"粒子の数で決まる",32,14,OR13);return o;}}
];
addHd2(R9,1,[[0,52,"蒸気圧降下"]]);addHd2(R9,2,[[0,56,"沸点上昇"]]);addHd2(R9,3,[[0,52,"凝固点降下"]]);addHd2(R9,4,[[0,58,"冷却曲線と過冷却"]]);addHd2(R9,5,[[0,52,"質量モル濃度とΔt=Km"]]);addHd2(R9,6,[[0,60,"沸点・凝固点の計算"]]);addHd2(R9,7,[[0,52,"電解質の場合"]]);addHd2(R9,8,[[0,40,"まとめ"]]);
askAdd(R9,askT({"q": "ある非電解質 3.0 g を水 100 g に溶かすと、凝固点が 0.31 K 下がった。|この物質の分子量はいくらか。(水の K_f = 1.85 K・kg/mol)", "ans": "約 1.8×10²", "ac": "答えは、約 180 です。質量モル濃度は 0.31 割る 1.85 で 0.168 mol/kg。水 100 g には 0.0168 mol 溶けているので、3.0 g をこれで割って、約180です。", "g": ["溶質 3.0 g ・ 水 100 g", "Δt = 0.31 K ・ K_f = 1.85"], "s": ["m = Δt / K_f = 0.31 / 1.85 = 0.168 mol/kg", "溶質 = 0.168 × 0.100 = 1.68×10⁻² mol", "M = 3.0 / 1.68×10⁻² ≒ 179", "→ 約 1.8×10²"], "think": 12}),8);

BOOKS[1].vid={1:R1,2:R2,3:R3,4:R4,5:R5,6:R6,7:R7,8:R8,9:R9,10:R10,11:R11,12:R12,13:R13,"補13":R13S,14:R14,"補14":R14S,15:R15,16:R16,17:R17,18:R18,19:R19,20:R20,21:R21};
/* ========== 理論化学: 表示の仕上げ(小文字の添字・上付きの 0) ========== */
(function(){if(typeof BOOKS==="undefined"||!BOOKS[1]||!BOOKS[1].vid)return;
 var SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+"};
 var reSub=/(Δt|K)_(b|f)/g,reSup=/[⁻⁺]?[¹²³⁴⁵⁶⁷⁸⁹]*⁰[⁰¹²³⁴⁵⁶⁷⁸⁹]*/g;
 function dig(m){return m.split("").map(function(c){return SUP[c]||c;}).join("");}
 function fixSvg(h){return h.replace(reSub,function(m,a,b){return a+'<tspan dy="0.26em" font-size="68%">'+b+'</tspan><tspan dy="-0.26em">​</tspan>';})
  .replace(/>([^<]*)</g,function(m,t){return t.indexOf("⁰")<0?m:">"+t.replace(reSup,function(x){return '<tspan dy="-0.42em" font-size="66%">'+dig(x)+'</tspan><tspan dy="0.42em">​</tspan>';})+"<";});}
 function fixCap(t){return t.replace(reSub,"$1<sub>$2</sub>").replace(reSup,function(x){return "<sup>"+dig(x)+"</sup>";});}
 Object.keys(BOOKS[1].vid).forEach(function(k){var v=BOOKS[1].vid[k];(v.sc||v).forEach(function(s){
  if(s.__fx)return;s.__fx=1;
  if(typeof s.svg==="function"){var f=s.svg;s.svg=function(p,e){var h=f.apply(this,arguments);return typeof h==="string"?fixSvg(h):h;};}
  if(s.caps)s.caps=s.caps.map(function(c){return typeof c[1]==="string"?[c[0],fixCap(c[1])].concat(c.slice(2)):c;});});});
})();

/* ========== 理論化学: ★電気分解マスター★(章「物質の変化とエネルギー」の資料) ========== */
(function(){
var SH=window.SHIRYO||(window.SHIRYO={});
var SOL=[["CuSO4","硫酸銅(Ⅱ) CuSO₄ 水溶液","Cu²⁺","SO₄²⁻","#4A9AE0"],["CuCl2","塩化銅(Ⅱ) CuCl₂ 水溶液","Cu²⁺","Cl⁻","#4FB0C8"],["AgNO3","硝酸銀 AgNO₃ 水溶液","Ag⁺","NO₃⁻","#D8E6F0"],
 ["NaCl","塩化ナトリウム NaCl 水溶液","Na⁺","Cl⁻","#D8E6F0"],["KI","ヨウ化カリウム KI 水溶液","K⁺","I⁻","#D8E6F0"],["H2SO4","希硫酸 H₂SO₄","H⁺","SO₄²⁻","#D8E6F0"],["HCl","塩酸 HCl","H⁺","Cl⁻","#D8E6F0"],
 ["NaOH","水酸化ナトリウム NaOH 水溶液","Na⁺","OH⁻","#D8E6F0"],["Na2SO4","硫酸ナトリウム Na₂SO₄ 水溶液","Na⁺","SO₄²⁻","#D8E6F0"],["KNO3","硝酸カリウム KNO₃ 水溶液","K⁺","NO₃⁻","#D8E6F0"],["NaClm","塩化ナトリウム NaCl(融解)","Na⁺","Cl⁻","#F4C08A"]];
var EL={Pt:["白金 Pt","#DDE2E7"],C:["炭素 C","#34343A"],Cu:["銅 Cu","#D98B4C"],Ag:["銀 Ag","#C8CCD0"],Fe:["鉄 Fe","#6E7681"]};
var EQ={Cl:"2Cl⁻ → Cl₂ + 2e⁻",I:"2I⁻ → I₂ + 2e⁻",OH:"4OH⁻ → O₂ + 2H₂O + 4e⁻",W1:"2H₂O → O₂ + 4H⁺ + 4e⁻",Cud:"Cu → Cu²⁺ + 2e⁻",Agd:"Ag → Ag⁺ + e⁻",
 Cu:"Cu²⁺ + 2e⁻ → Cu",Ag:"Ag⁺ + e⁻ → Ag",H:"2H⁺ + 2e⁻ → H₂",W2:"2H₂O + 2e⁻ → H₂ + 2OH⁻",Na:"Na⁺ + e⁻ → Na"};
function sol(id){return SOL.filter(function(s){return s[0]===id;})[0];}
/* 規則: 陽極(酸化)・陰極(還元)で何が起こるか */
function rule(sid,an,ca){var s=sol(sid),A,C,note=[];
 if(an==="Cu"||an==="Ag")A={k:an+"d",p:an==="Cu"?"Cu が溶ける(Cu²⁺)":"Ag が溶ける(Ag⁺)",t:"dis",why:"陽極が Cu・Ag などの金属だと、電極そのものが酸化されて溶け出す(Pt・C は溶けない)"};
 else if(s[3]==="Cl⁻")A={k:"Cl",p:"Cl₂",t:"gas",col:"#C9E86A",why:"Pt・C の陽極では、ハロゲン化物イオン(Cl⁻)が酸化される"};
 else if(s[3]==="I⁻")A={k:"I",p:"I₂",t:"io",why:"Pt・C の陽極では、I⁻ が酸化されて I₂(褐色)ができる"};
 else if(s[3]==="OH⁻")A={k:"OH",p:"O₂",t:"gas",col:"#fff",why:"塩基性の水溶液では、OH⁻ が酸化されて O₂"};
 else{A={k:"W1",p:"O₂",t:"gas",col:"#fff",why:"SO₄²⁻・NO₃⁻ は酸化されにくいので、かわりに水が酸化されて O₂(陽極付近は酸性に)"};note.push("陽極付近で H⁺ がふえて酸性になる");}
 if(s[2]==="Cu²⁺")C={k:"Cu",p:"Cu",t:"dep",col:"#D98B4C",why:"Cu²⁺ はイオン化傾向が小さく、還元されて Cu が析出する"};
 else if(s[2]==="Ag⁺")C={k:"Ag",p:"Ag",t:"dep",col:"#E8ECF0",why:"Ag⁺ は還元されて Ag が析出する"};
 else if(s[2]==="H⁺")C={k:"H",p:"H₂",t:"gas",col:"#fff",why:"酸の水溶液では H⁺ が還元されて H₂"};
 else if(sid==="NaClm")C={k:"Na",p:"Na",t:"dep",col:"#D0D4D8",why:"融解塩には水がないので、Na⁺ がそのまま還元されて Na が得られる"};
 else{C={k:"W2",p:"H₂",t:"gas",col:"#fff",why:"Na⁺・K⁺ はイオン化傾向が大きく還元されないので、かわりに水が還元されて H₂(陰極付近は塩基性に)"};note.push("陰極付近で OH⁻ がふえて塩基性になる(フェノールフタレインで赤)");}
 if((sid==="CuSO4"||sid==="CuCl2")&&an!=="Cu")note.push("Cu²⁺ が減るので、青色がうすくなる");
 if(sid==="CuSO4"&&an==="Cu")note.push("陽極で溶けた分だけ陰極に析出 → Cu²⁺ の濃度は変わらない(銅の電解精錬と同じ)");
 return {A:A,C:C,note:note};}
/* 装置の図(動く) */
function fig(sid,an,ca,blank){var s=sol(sid),r=rule(sid,an,ca),o='<svg viewBox="0 0 560 316" style="width:100%;max-width:780px;height:auto;display:block;margin:0 auto" font-family="inherit">';
 var ax=190,cx=370,liq=s[4],mol=sid==="NaClm";
 if(!blank&&(sid==="CuSO4"||sid==="CuCl2")&&an!=="Cu")liq='<animate attributeName="fill" values="'+s[4]+';#B8D4EA" dur="8s" fill="freeze"/>';
 o+='<rect x="230" y="6" width="100" height="30" rx="6" fill="#2A3038" stroke="#9AA6B2"/><text x="244" y="27" font-size="16" fill="#E85A5A" font-weight="800">＋</text><text x="306" y="27" font-size="18" fill="#5BB8F0" font-weight="800">−</text><text x="280" y="26" font-size="10" text-anchor="middle" fill="#fff">電源</text>';
 o+='<path d="M244 36 V44 H'+(ax)+' V70 M316 36 V44 H'+cx+' V70" fill="none" stroke="#C9A227" stroke-width="2.4"/>';
 /* 電子の流れ: 陽極 → 電源 → 陰極 */
 var ep="M"+ax+" 70 V44 H244 V36 M316 36 V44 H"+cx+" V70";
 [0,.5,1,1.5].forEach(function(d){o+='<circle r="3.2" fill="#F2D12E"><animateMotion dur="2s" begin="-'+d+'s" repeatCount="indefinite" path="M'+ax+' 70 V44 H244"/></circle><circle r="3.2" fill="#F2D12E"><animateMotion dur="2s" begin="-'+d+'s" repeatCount="indefinite" path="M316 44 H'+cx+' V70"/></circle>';});
 o+='<text x="280" y="62" font-size="10" text-anchor="middle" fill="#C9A227">● 電子 e⁻ の流れ</text>';
 o+='<path d="M90 90 V276 Q90 290 104 290 H456 Q470 290 470 276 V90" fill="'+(mol?"#3A2A20":"#DCEBF6")+'" fill-opacity=".25" stroke="#9AA6B2" stroke-width="2.4"/>';
 o+='<rect x="92" y="120" width="376" height="168" rx="4" fill="'+(liq.indexOf("<")===0?s[4]:liq)+'" opacity=".85">'+(liq.indexOf("<")===0?liq:"")+'</rect>';
 if(mol)o+='<text x="280" y="284" font-size="10" text-anchor="middle" fill="#7A3A10">融解(約 800 ℃・水はない)</text>';
 /* イオンの移動 */
 [[150,s[3],ax+12,"#E8793B"],[220,s[3],ax+12,"#E8793B"],[300,s[2],cx-12,"#3F7FD0"],[260,s[2],cx-12,"#3F7FD0"]].forEach(function(q,i){var y=170+i*22,dur=3+i*.4;o+='<text font-size="12" font-weight="800" fill="'+q[3]+'" y="'+y+'" text-anchor="middle">'+q[1]+'<animate attributeName="x" values="'+q[0]+';'+(q[1]===s[2]?(cx-30):(ax+30))+'" dur="'+dur+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" dur="'+dur+'s" repeatCount="indefinite"/></text>';});
 /* 電極 */
 function elec(x,m,shrink){var c=EL[m][1];return '<rect x="'+(x-8)+'" y="70" width="16" height="190" rx="2" fill="'+c+'" stroke="#222" stroke-width="1">'+(shrink?'<animate attributeName="width" values="16;9" dur="8s" fill="freeze"/><animate attributeName="x" values="'+(x-8)+';'+(x-4.5)+'" dur="8s" fill="freeze"/>':'')+'</rect>';}
 o+=elec(ax,an,!blank&&r.A.t==="dis")+elec(cx,ca,false);
 if(blank){o+='<rect x="'+(280-130)+'" y="186" width="260" height="40" rx="20" fill="#fff" fill-opacity=".92" stroke="#2748C0" stroke-width="2"/><text x="280" y="212" font-size="15" font-weight="800" text-anchor="middle" fill="#1A2030">'+s[1].replace(" 水溶液","")+'</text>';}
 o+='<text x="'+ax+'" y="310" font-size="11" text-anchor="middle" fill="#E85A5A" font-weight="800">陽極(＋) '+EL[an][0]+'</text><text x="'+cx+'" y="310" font-size="11" text-anchor="middle" fill="#5BB8F0" font-weight="800">陰極(−) '+EL[ca][0]+'</text>';
 function bub(x,col,side){var b="",i;for(i=0;i<9;i++){var bx=x+side*(12+(i%3)*6),y0=250-(i*17)%110;b+='<circle cx="'+bx+'" cy="'+y0+'" r="'+(2.5+(i%3))+'" fill="'+col+'" fill-opacity=".5" stroke="'+col+'" stroke-width="1.2"><animate attributeName="cy" values="'+y0+';118" dur="'+(1.4+(i%4)*.35)+'s" repeatCount="indefinite"/></circle>';}return b;}
 function lab(x,t,col){return '<rect x="'+(x-46)+'" y="88" width="92" height="22" rx="11" fill="#fff" stroke="'+col+'" stroke-width="2"/><text x="'+x+'" y="104" font-size="12" font-weight="800" text-anchor="middle" fill="#1A2030">'+t+'</text>';}
 if(blank)return o+'</svg>';
 if(r.A.t==="gas")o+=bub(ax,r.A.col==="#fff"?"#E8F4FF":r.A.col,1)+lab(ax-58,"☁ "+r.A.p,"#E85A5A");
 if(r.A.t==="io")o+='<ellipse cx="'+(ax+30)+'" cy="210" rx="34" ry="60" fill="#8B4A1A" opacity="0"><animate attributeName="opacity" values="0;.55" dur="6s" fill="freeze"/></ellipse>'+lab(ax-58,"I₂(褐色)","#E85A5A");
 if(r.A.t==="dis")o+=lab(ax-58,an==="Cu"?"Cu²⁺ が溶け出す":"Ag⁺ が溶け出す","#E85A5A");
 if(r.C.t==="gas")o+=bub(cx,"#E8F4FF",-1)+lab(cx+58,"☁ "+r.C.p,"#5BB8F0");
 if(r.C.t==="dep")o+='<rect x="'+(cx+8)+'" y="150" width="0" height="110" fill="'+r.C.col+'" stroke="#555" stroke-width=".6"><animate attributeName="width" values="0;7" dur="8s" fill="freeze"/></rect><rect x="'+(cx-8)+'" y="150" width="0" height="110" fill="'+r.C.col+'" stroke="#555" stroke-width=".6"><animate attributeName="width" values="0;7" dur="8s" fill="freeze"/><animate attributeName="x" values="'+(cx-8)+';'+(cx-15)+'" dur="8s" fill="freeze"/></rect>'+lab(cx+58,"□ "+r.C.p+" が析出","#5BB8F0");
 return o+'</svg>';}
function eqBox(r){return '<div class="emq"><div class="ema"><b>陽極(酸化)</b>'+EQ[r.A.k]+'<small>'+r.A.why+'</small></div><div class="emc"><b>陰極(還元)</b>'+EQ[r.C.k]+'<small>'+r.C.why+'</small></div></div>'+(r.note.length?'<p class="emn">'+r.note.join("<br>")+'</p>':'');}
function anOK(sid){return sid==="NaClm"?["C"]:["Pt","C","Cu","Ag"];}
function caOK(sid){return sid==="NaClm"?["C","Fe"]:["Pt","C","Cu","Fe"];}
window.__em={m:"see",sid:"CuSO4",an:"Pt",ca:"Pt",q:null,ok:0,n:0,
 setm:function(m){this.m=m;if(m!=="see")this.nq();this.draw();},
 pick:function(k,v){this[k]=v;if(k==="sid"){if(anOK(v).indexOf(this.an)<0)this.an=anOK(v)[0];if(caOK(v).indexOf(this.ca)<0)this.ca=caOK(v)[0];}this.draw();},
 nq:function(){var s=SOL[Math.floor(Math.random()*SOL.length)][0],a=anOK(s),c=caOK(s),an=Math.random()<.7?(a.indexOf("Pt")>=0?(Math.random()<.5?"Pt":"C"):a[0]):a[Math.floor(Math.random()*a.length)];
  this.q={sid:s,an:an,ca:c[Math.floor(Math.random()*c.length)],a:null,c:null,done:false};
  if(this.m==="eq"){var r=rule(s,an,this.q.ca),sh=function(a){var i,j,x;for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=a[i];a[i]=a[j];a[j]=x;}return a;};
   var pk=function(pool,must){var o=[];must.forEach(function(m){if(o.indexOf(m)<0)o.push(m);});sh(pool.slice()).forEach(function(k){if(o.length<5&&o.indexOf(k)<0)o.push(k);});return sh(o);};
   this.q.oa=pk(["Cl","I","OH","W1","Cud","Agd","W2"],[r.A.k,"W1"]);this.q.oc=pk(["Cu","Ag","H","W2","Na","W1"],[r.C.k,"W2"]);}},
 ans:function(side,v){if(this.q.done)return;this.q[side]=v;this.draw();},
 jd:function(){var q=this.q,r=rule(q.sid,q.an,q.ca);if(!q.a||!q.c)return;var A=this.m==="eq"?r.A.k:r.A.p,C=this.m==="eq"?r.C.k:r.C.p;q.ra=q.a===A;q.rc=q.c===C;q.done=true;this.n++;if(q.ra&&q.rc)this.ok++;this.draw();},
 btn:function(k,v,t,on){return '<button class="emb'+(on?' on':'')+'" onclick="__em.pick(\''+k+'\',\''+v+'\')">'+t+'</button>';},
 box:function(){var self=this,h='<div class="emtab">'+[["see","① 観察モード"],["pred","② 陽極・陰極をあてる"],["eq","③ ハイレベル: イオン反応式を選ぶ"]].map(function(t){return '<button class="emt'+(self.m===t[0]?' on':'')+'" onclick="__em.setm(\''+t[0]+'\')">'+t[1]+'</button>';}).join("")+'</div>';
  if(this.m==="see"){var r0=rule(this.sid,this.an,this.ca);h+='<div class="emfig">'+fig(this.sid,this.an,this.ca)+'</div>'+eqBox(r0)+'<div class="emh">水溶液を選ぶ</div><div class="emr">'+SOL.map(function(s){return self.btn("sid",s[0],s[1],self.sid===s[0]);}).join("")+'</div>';
   h+='<div class="emh">陽極(＋)の極板</div><div class="emr">'+anOK(this.sid).map(function(e){return self.btn("an",e,EL[e][0],self.an===e);}).join("")+'</div><div class="emh">陰極(−)の極板</div><div class="emr">'+caOK(this.sid).map(function(e){return self.btn("ca",e,EL[e][0],self.ca===e);}).join("")+'</div>';
   return h;}
  var q=this.q,r=rule(q.sid,q.an,q.ca),s=sol(q.sid);
  h+='<div class="emsc">正解 <b>'+this.ok+'</b> / '+this.n+'</div><div class="emfig">'+fig(q.sid,q.an,q.ca,!q.done)+'</div>';
  var AO,CO;if(this.m==="pred"){AO=["Cl₂","O₂","I₂","Cu が溶ける(Cu²⁺)","Ag が溶ける(Ag⁺)"];CO=["H₂","Cu","Ag","Na","O₂"];}else{AO=q.oa;CO=q.oc;}
  function row(side,opts,right){return '<div class="emcol">'+opts.map(function(o){var t=self.m==="eq"?EQ[o]:o,cls="emo";if(q[side]===o)cls+=" on";if(q.done){if(o===right)cls+=" ok";else if(q[side]===o)cls+=" ng";}return '<button class="'+cls+'" onclick="__em.ans(\''+side+'\',\''+o.replace(/'/g,"")+'\')">'+t+'</button>';}).join("")+'</div>';}
  h+='<div class="emlr"><div><div class="emh" style="color:#E85A5A">陽極(＋) '+EL[q.an][0]+(this.m==="eq"?' ・ 酸化の式':' で起こること')+'</div>'+row("a",AO,this.m==="eq"?r.A.k:r.A.p)+'</div><div><div class="emh" style="color:#2E7DC0">陰極(−) '+EL[q.ca][0]+(this.m==="eq"?' ・ 還元の式':' で起こること')+'</div>'+row("c",CO,this.m==="eq"?r.C.k:r.C.p)+'</div></div>';
  if(!q.done)h+='<div class="emgo"><button class="emj" onclick="__em.jd()"'+(q.a&&q.c?'':' disabled')+'>判定する</button></div>';
  else h+='<div class="emres '+(q.ra&&q.rc?'p':'')+'">'+(q.ra&&q.rc?'正解!':'陽極 '+(q.ra?'○':'×')+' ・ 陰極 '+(q.rc?'○':'×'))+'</div>'+eqBox(r)+'<div class="emgo"><button class="emj" onclick="__em.nq();__em.draw()">次の問題</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("embox");if(e)e.innerHTML=this.box();}};
var CSS='<style>.emtab{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.emt{font:inherit;font-weight:800;font-size:14px;padding:8px 14px;border-radius:99px;border:2px solid #2748C0;background:#fff;color:#2748C0;cursor:pointer}.emt.on{background:#2748C0;color:#fff}.emh{font-weight:800;font-size:14px;margin:10px 0 4px}.emr{display:flex;flex-wrap:wrap;gap:6px}.emb,.emo{font:inherit;font-size:13.5px;padding:6px 11px;border-radius:10px;border:1.5px solid #9AA6B2;background:#fff;color:#222;cursor:pointer}.emb.on,.emo.on{border-color:#E8793B;background:#FFF2E6;font-weight:800}.emo.ok{border-color:#3FA57A;background:#E4F4EC;font-weight:800}.emo.ng{border-color:#D0453A;background:#FBE6E4}.emfig{margin:12px 0 4px;padding:8px;border-radius:12px;background:#1E2430}.emlr{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:6px}.emcol{display:flex;flex-direction:column;gap:6px}.emcol .emo{text-align:left;font-size:15px;padding:9px 12px}.emlr>div:first-child .emo.on{border-color:#E85A5A;background:#FDECEC}.emlr>div:last-child .emo.on{border-color:#2E7DC0;background:#E8F2FC}.emlr .emo.ok{border-color:#3FA57A;background:#E4F4EC;font-weight:800}.emlr .emo.ng{border-color:#D0453A;background:#FBE6E4;text-decoration:line-through}.emq{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}@media (max-width:640px){.emq{grid-template-columns:1fr}}.ema,.emc{border-radius:12px;padding:10px 12px;font-size:17px;font-weight:800}.ema{border:2px solid #E85A5A;background:rgba(232,90,90,.08)}.emc{border:2px solid #5BB8F0;background:rgba(91,184,240,.1)}.ema b,.emc b{display:block;font-size:12px;margin-bottom:2px}.ema b{color:#D0453A}.emc b{color:#2E7DC0}.ema small,.emc small{display:block;font-size:12.5px;font-weight:500;margin-top:4px;line-height:1.6}.emn{font-size:14px;margin:8px 0 0;color:#B0562C;font-weight:700}.emsc{text-align:right;font-size:14px}.emqq{font-size:20px;font-weight:800;text-align:center;padding:12px;border-radius:12px;border:2px solid #2748C0;background:rgba(39,72,192,.06);margin:4px 0}.emqq small{display:block;font-size:13px;font-weight:600;margin-top:4px}.emgo{text-align:center;margin-top:12px}.emj{font:inherit;font-weight:800;font-size:16px;padding:9px 26px;border-radius:99px;border:0;background:#2748C0;color:#fff;cursor:pointer}.emj:disabled{opacity:.4}.emres{text-align:center;font-size:20px;font-weight:800;color:#D0601E;margin-top:12px}.emres.p{color:#2E8B57}</style>';
function emHtml(){__em.m="see";return CSS+'<p class="shn" style="margin-top:0">① 水溶液と極板を選ぶと、電気分解のようすが見られる。② 出てきた水溶液で、陽極・陰極に何ができるかをあてる。③ ハイレベル: 陽極・陰極で起こる反応をイオン反応式で選ぶ。</p><div id="embox">'+__em.box()+'</div>';}
var x={t:"★電気分解マスター★",sub:"ミニゲーム ・ 第13・14回",c:"#2748C0"};Object.defineProperty(x,"html",{get:emHtml,enumerable:true});
(SH["物質の変化とエネルギー"]=SH["物質の変化とエネルギー"]||[]).push(x);
})();

/* ========== 理論化学: 単位格子 3D モデル(章「物質の状態」の資料)。中身は tools/cell3d.html ========== */
(function(){var SH=window.SHIRYO||(window.SHIRYO={});
var it={t:"単位格子 3D モデル",sub:"第6回 ・ 体心・面心を回す / 1/8・1/2 に切る / 取り出して数える",c:"#4C86D8"};
Object.defineProperty(it,"html",{get:function(){var D=window.TOOL_DOC&&TOOL_DOC.cell3d;
 return '<p class="shn" style="margin-top:0">ドラッグで回せます。「格子の中だけ」で切った形に、「取り出して数える」でかけらを集めて球にします。</p><iframe title="単位格子 3D モデル" '+(D?'srcdoc="'+D.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'"':'src="tools/cell3d.html"')+' style="width:100%;height:600px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';},enumerable:true});
SH["物質の状態"]=(SH["物質の状態"]||[]).concat([it]);})();







/*CHVIDB*/
(function(){var X=window.__CHX;if(!X)return;var st=X.st,C=X.C,W_=X.W_,fzz=X.fzz,GV=X.GV,GP=X.GP,GM=X.GM,GW=X.GW,RC=X.RC,TX=X.TX,CI=X.CI,LN=X.LN,AR=X.AR,BX=X.BX,BK=X.BK,GRID=X.GRID,DOTS=X.DOTS,STK=X.STK,HB=X.HB,NB=X.NB,XX=X.XX,OK=X.OK,SC=X.SC,FG=X.FG,FGS=X.FGS,HC=X.HC,HALF=X.HALF,DECAY=X.DECAY,MARK=X.MARK,FILM=X.FILM,PHS=X.PHS,IONS=X.IONS,CELL=X.CELL,FLOW=X.FLOW,FL=X.FL,BOHR=X.BOHR,PR=X.PR,AT=X.AT,BD=X.BD,MOL=X.MOL,MX=X.MX,MN=X.MN,PM=X.PM,EL=X.EL,TSET=X.TSET,TCV=X.TCV,BARS=X.BARS,HLR=X.HLR,CUBE=X.CUBE,CORN=X.CORN,FACE=X.FACE,EDGE=X.EDGE,PTS=X.PTS,CHP=X.CHP,HCV=X.HCV;
/* ===== 理論化学 挑戦問題(第2・12・13・18・19・21回)キーは "riron:回" ===== */
function LVL(x,y,w,s,t,col){return LN(x,y,x+w,y,t,col||"var(--ink)",3.5)+TX(x+w+10,y+5,s,t,16,"var(--ink)","start");}
CHAL["riron:2"]=[
{t:"挑戦1 気体の状態方程式",
 q:"容積 8.3 L の容器に、ある気体 14 g を入れ、27 ℃ に保ったところ、圧力は 1.5 × 10<sup>5</sup> Pa になった。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol) とし、気体は理想気体とする。",
 sub:["容器内の気体の物質量は何 mol か。","この気体の分子量を求めよ。","容器の温度を 127 ℃ にしたとき、圧力は何 Pa になるか。","この気体の標準状態での体積は何 L か。"],
 hints:["<i>PV</i> = <i>nRT</i>。温度は絶対温度 [K] にする。","モル質量 = 質量 ÷ 物質量。","体積と物質量が一定なら、圧力は絶対温度に比例する。","標準状態では 1 mol が 22.4 L。"],
 ans:"(1) 0.50 mol　(2) 28　(3) 2.0 × 10<sup>5</sup> Pa　(4) 11.2 L",
 sol:["<b>(1)</b> <i>T</i> = 27 + 273 = 300 K。<i>n</i> = "+FR("<i>PV</i>","<i>RT</i>")+" = "+FR("1.5 × 10<sup>5</sup> × 8.3","8.3 × 10<sup>3</sup> × 300")+" = <b>0.50 mol</b>","<b>(2)</b> モル質量 = 14 ÷ 0.50 = 28 g/mol。分子量は <b>28</b>。","<b>(3)</b> 127 ℃ = 400 K。<i>P</i> は <i>T</i> に比例するので、1.5 × 10<sup>5</sup> × "+FR("400","300")+" = <b>2.0 × 10<sup>5</sup> Pa</b>","<b>(4)</b> 0.50 × 22.4 = <b>11.2 L</b>"],
 vid:{sc:[
  SC("(1) 物質量を求める",[["PV = nRT → n = PV ÷ RT ・ T = 27 + 273 = 300 K","状態方程式をnについて解きます。温度は、絶対温度になおします。27 ℃は300 Kです。"],["n = 1.5×10⁵ × 8.3 ÷ (8.3×10³ × 300) = 0.50 mol","数値を代入して、0.50 molです。"]],"(1) 0.50 mol","(1)の答えは、0.50 molです。",function(ts){var o='';
   o+=BX(24,64,170,44,"P = 1.5×10⁵ Pa",C.bl,ts[0],15)+BX(210,64,170,44,"V = 8.3 L",C.tl,ts[0]+.4,16)+BX(396,64,190,44,"T = 27 + 273 = 300 K",C.or,ts[0]+.8,15)+BX(602,64,176,44,"R = 8.3×10³",C.pu,ts[0]+1.2,15);
   o+=TX(400,150,"温度は 絶対温度 [K] に",ts[0]+1.6,16,C.or);
   o+=NB(400,206,"n = 0.50 mol",ts[1],C.rd,26);return o;}),
  SC("(2) 分子量",[["モル質量 = 質量 ÷ 物質量 = 14 ÷ 0.50 = 28 g/mol","質量を物質量でわると、モル質量が出ます。"],["モル質量 28 g/mol → 分子量 28","モル質量の数値が、分子量です。"]],"(2) 28","(2)の答えは、28です。",function(ts){var o='';
   o+=BX(60,100,140,60,"14 g",C.bl,ts[0],24)+AR(210,130,300,130,ts[0]+.5)+TX(255,116,"÷ 0.50 mol",ts[0]+.5,15,C.or)+BX(310,100,200,60,"28 g/mol",C.tl,ts[0]+1,24);
   o+=NB(650,136,"分子量 28",ts[1],C.rd,24);return o;}),
  SC("(3) 温度を上げたとき",[["体積と物質量が一定 → P ÷ T は一定 ・ T = 127 + 273 = 400 K","体積と物質量が変わらないので、圧力は絶対温度に比例します。127 ℃は400 Kです。"],["P₂ = 1.5×10⁵ × 400 ÷ 300 = 2.0×10⁵ Pa","300 Kから400 Kに、4/3倍になるので、圧力も4/3倍です。"]],"(3) 2.0×10⁵ Pa","(3)の答えは、2.0×10⁵ Paです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1.5,2.0],["300 K","400 K"],60,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10⁵ Pa";},16);
   o+=AR(330,150,400,150,ts[1])+TX(365,136,"× 400/300",ts[1],15,C.or);return o;}),
  SC("(4) 標準状態の体積",[["標準状態: 1 mol = 22.4 L → 0.50 × 22.4 = 11.2 L","標準状態では、1 molが22.4 Lなので、0.50 molは11.2 Lです。"]],"(4) 11.2 L","(4)の答えは、11.2 Lです。",function(ts){var o='';
   o+=BX(80,100,150,60,"0.50 mol",C.bl,ts[0],22)+AR(240,130,340,130,ts[0]+.5)+TX(290,116,"× 22.4",ts[0]+.5,16,C.or)+GV(ts[0]+1,RC(360,86,150,100,C.tl,{op:.6}))+G(ts[0]+1,'<rect x="360" y="86" width="150" height="100" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>')+TX(435,144,"11.2 L",ts[0]+1.6,26);return o;})
 ]}}
];
CHAL["riron:12"]=[
{t:"挑戦1 ヘスの法則とプロパンの生成熱",
 q:"次の熱化学方程式を用いて考える。<br>C(黒鉛) + O<sub>2</sub> = CO<sub>2</sub> + 394 kJ　…①<br>H<sub>2</sub> + 1/2 O<sub>2</sub> = H<sub>2</sub>O(液) + 286 kJ　…②<br>C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> = 3CO<sub>2</sub> + 4H<sub>2</sub>O(液) + 2220 kJ　…③<br>原子量は H = 1、C = 12 とする。",
 sub:["プロパン C<sub>3</sub>H<sub>8</sub> の生成熱を、反応熱の値で答えよ。","プロパンの生成を表す熱化学方程式を書け。","プロパン 22 g を完全燃焼させたときの発熱量は何 kJ か。"],
 hints:["生成熱: 成分元素の単体から 1 mol の化合物ができるときの反応熱。","目的の反応を、①〜③の組合せで表す(① × 3 + ② × 4 − ③)。","C<sub>3</sub>H<sub>8</sub> = 44 g/mol。"],
 ans:"(1) 106 kJ/mol の発熱　(2) 3C(黒鉛) + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + 106 kJ　(3) 1.1 × 10<sup>3</sup> kJ",
 sol:["<b>(1)(2)</b> ① × 3 + ② × 4 − ③ より、3C + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + (3 × 394 + 4 × 286 − 2220) kJ。3 × 394 + 4 × 286 = 1182 + 1144 = 2326。2326 − 2220 = 106。<br><b>3C(黒鉛) + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + 106 kJ</b>(生成熱 106 kJ/mol)","<b>(3)</b> 22 ÷ 44 = 0.50 mol。0.50 × 2220 = 1110 ≒ <b>1.1 × 10<sup>3</sup> kJ</b>"],
 vid:{sc:[
  SC("与えられた式",[["① C + O₂ → CO₂ ・ 発熱 394 kJ","炭素の燃焼熱です。"],["② H₂ + 1/2 O₂ → H₂O(液) ・ 発熱 286 kJ","水素の燃焼熱です。"],["③ C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(液) ・ 発熱 2220 kJ","プロパンの燃焼熱です。ここから、生成熱を求めます。"]],"目的: 3C + 4H₂ → C₃H₈","求めるのは、プロパンの生成熱です。",function(ts){var o='';
   o+=BX(40,64,720,40,"① C(黒鉛) + O₂ → CO₂ + 394 kJ",C.bl,ts[0],18)+BX(40,118,720,40,"② H₂ + 1/2 O₂ → H₂O(液) + 286 kJ",C.tl,ts[1],18)+BX(40,172,720,40,"③ C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(液) + 2220 kJ",C.or,ts[2],18);return o;}),
  SC("(1)(2) エネルギー図で考える",[["3C + 4H₂ + 5O₂ → 3CO₂ + 4H₂O: ① × 3 + ② × 4 = 1182 + 1144 = 2326 kJ","①を3倍、②を4倍して足すと、3CO₂と4H₂Oができる反応で、発熱は2326 kJです。"],["C₃H₈ + 5O₂ → 同じ生成物: 2220 kJ","プロパンを経由する道は、③から、2220 kJです。"],["生成熱 = 2326 − 2220 = 106 kJ","差の106 kJが、3Cと4H₂からプロパンができるときの発熱です。"]],"3C + 4H₂ = C₃H₈ + 106 kJ","(1)(2)の答えです。生成熱は、106 kJ/molです。",function(ts){var o='';
   o+=LVL(60,70,200,"3C + 4H₂ + 5O₂",ts[0]);o+=LVL(60,230,200,"3CO₂ + 4H₂O",ts[0]);
   o+=AR(170,76,170,224,ts[0]+.5,C.bl,3.5)+TX(150,150,"2326 kJ",ts[0]+1,17,C.bl,"end");
   o+=LVL(60,108,200,"C₃H₈ + 5O₂",ts[1],C.or);o+=AR(230,114,230,224,ts[1]+.5,C.or,3.5)+TX(250,176,"2220 kJ",ts[1]+1,17,C.or,"start");
   o+=AR(110,76,110,102,ts[2],C.rd,3.5)+TX(100,92,"106 kJ",ts[2]+.4,17,C.rd,"end");
   o+=TX(560,250,"(図は 見やすくした 縮尺)",ts[0],12,"var(--muted)","start");return o;}),
  SC("(3) 22 g の発熱量",[["C₃H₈ 22 g = 22 ÷ 44 = 0.50 mol","プロパンのモル質量は44 g/molなので、22 gは0.50 molです。"],["発熱量 = 0.50 × 2220 = 1110 ≒ 1.1×10³ kJ","1 molで2220 kJなので、0.50 molなら半分の、1110 kJです。"]],"(3) 1.1×10³ kJ","(3)の答えは、約1.1×10³ kJです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1,.5],["1 mol","0.50 mol"],80,ts[0],[C.or,C.rd],function(x){return Math.round(x*2220)+" kJ";},17);
   o+=TX(560,150,"22 g",ts[0]+.6,22,C.rd);return o;})
 ]}}
];
CHAL["riron:13"]=[
{t:"挑戦1 硫酸銅(II)水溶液の電気分解",
 q:"白金電極を用いて、硫酸銅(II) CuSO<sub>4</sub> 水溶液を、2.0 A の電流で 32 分 10 秒間電気分解した。ファラデー定数を 9.65 × 10<sup>4</sup> C/mol、原子量を Cu = 64 とする。気体は標準状態で 22.4 L/mol とする。",
 sub:["流れた電気量と、電子の物質量を求めよ。","陰極に析出する銅の質量は何 g か。","陽極で発生する気体の名称と、その標準状態での体積を求めよ。"],
 hints:["電気量 [C] = 電流 [A] × 時間 [s]。32 分 10 秒 = 1930 秒。","陰極: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu。","陽極: 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>。"],
 ans:"(1) 3.86 × 10<sup>3</sup> C、0.040 mol　(2) 1.28 g　(3) 酸素、224 mL",
 sol:["<b>(1)</b> 32 分 10 秒 = 1930 秒。2.0 × 1930 = 3860 C。電子は 3860 ÷ 9.65 × 10<sup>4</sup> = <b>0.040 mol</b>","<b>(2)</b> Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu より、Cu は 0.040 ÷ 2 = 0.020 mol。0.020 × 64 = <b>1.28 g</b>","<b>(3)</b> 陽極では 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>。<b>酸素</b>が 0.040 ÷ 4 = 0.010 mol 発生。0.010 × 22.4 = 0.224 L = <b>224 mL</b>"],
 vid:{sc:[
  SC("(1) 電気量と電子",[["時間 32 分 10 秒 = 32 × 60 + 10 = 1930 s","まず、時間を秒になおします。1930秒です。"],["Q = 2.0 × 1930 = 3860 C → 電子 = 3860 ÷ 9.65×10⁴ = 0.040 mol","電気量は、電流と時間の積で、3860 C。ファラデー定数でわると、電子は0.040 molです。"]],"(1) 3860 C ・ 0.040 mol","(1)の答えです。",function(ts){var o='',i;
   o+=BX(40,100,150,54,"2.0 A",C.bl,ts[0],22)+TX(215,136,"×",ts[0]+.4,26)+BX(240,100,170,54,"1930 s",C.tl,ts[0]+.6,22)+TX(435,136,"=",ts[0]+1,26)+BX(460,100,180,54,"3860 C",C.or,ts[0]+1.2,22);
   for(i=0;i<8;i++)o+=GM(ts[1]+i*.2,0,0,CI(120+i*40,214,10,C.yl,ts[1]+i*.2,{lab:"e⁻",fs:9,tc:"#222"}),1);
   o+=NB(620,220,"0.040 mol",ts[1]+1.8,C.rd,22);return o;}),
  SC("(2) 陰極",[["陰極: Cu²⁺ + 2e⁻ → Cu","陰極では、銅(Ⅱ)イオンが電子を受け取って、銅が析出します。"],["Cu = 0.040 ÷ 2 = 0.020 mol → 0.020 × 64 = 1.28 g","電子2 molにつき、銅は1 mol。0.020 molで、1.28 gです。"]],"(2) 1.28 g","(2)の答えは、1.28 gです。",function(ts){var o='';
   o+=BARS(180,200,90,214,[.040,.020],["電子","Cu"],3000,ts[0],[C.yl,C.cu],function(x){return x.toFixed(3)+" mol";},17);
   o+=AR(285,150,370,150,ts[0]+.8)+TX(327,136,"÷ 2",ts[0]+.8,16,C.or)+NB(620,150,"1.28 g",ts[1],C.rd,26);return o;}),
  SC("(3) 陽極",[["陽極: 2H₂O → O₂ + 4H⁺ + 4e⁻ → 酸素が発生","陽極では、水が電子を放出して、酸素が発生します。"],["O₂ = 0.040 ÷ 4 = 0.010 mol → 0.010 × 22.4 = 0.224 L = 224 mL","電子4 molにつき、酸素は1 mol。0.010 molで、224 mLです。"]],"(3) 酸素 ・ 224 mL","(3)の答えは、酸素で、224 mLです。",function(ts){var o='';
   o+=BARS(180,200,90,214,[.040,.010],["電子","O₂"],3000,ts[0],[C.yl,C.rd],function(x){return x.toFixed(3)+" mol";},17);
   o+=AR(285,150,370,150,ts[0]+.8)+TX(327,136,"÷ 4",ts[0]+.8,16,C.or)+NB(620,150,"224 mL",ts[1],C.rd,26);return o;})
 ]}}
];
CHAL["riron:18"]=[
{t:"挑戦1 N₂O₄ の解離と平衡定数",
 q:"容積 2.0 L の密閉容器に、四酸化二窒素 N<sub>2</sub>O<sub>4</sub> 1.0 mol を入れて一定温度に保つと、N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub> の平衡に達し、N<sub>2</sub>O<sub>4</sub> の 40 % が解離した。",
 sub:["平衡状態での N<sub>2</sub>O<sub>4</sub> と NO<sub>2</sub> の物質量を、それぞれ求めよ。","この温度での濃度平衡定数 <i>K</i> を、単位つきで求めよ。","同じ温度での 2NO<sub>2</sub> ⇌ N<sub>2</sub>O<sub>4</sub> の平衡定数 <i>K</i>′ を求めよ。"],
 hints:["解離した N<sub>2</sub>O<sub>4</sub> は 1.0 × 0.40 = 0.40 mol。係数の比から NO<sub>2</sub> の増加量が決まる。","濃度 = 物質量 ÷ 容積(2.0 L)。","逆向きの反応では、平衡定数は逆数になる。"],
 ans:"(1) N<sub>2</sub>O<sub>4</sub> 0.60 mol、NO<sub>2</sub> 0.80 mol　(2) 0.53 mol/L　(3) 1.9 L/mol",
 sol:["<b>(1)</b> 解離した N<sub>2</sub>O<sub>4</sub> は 0.40 mol。残りは 1.0 − 0.40 = <b>0.60 mol</b>。NO<sub>2</sub> は 2 × 0.40 = <b>0.80 mol</b>。","<b>(2)</b> [N<sub>2</sub>O<sub>4</sub>] = 0.60 ÷ 2.0 = 0.30、[NO<sub>2</sub>] = 0.80 ÷ 2.0 = 0.40 mol/L。<i>K</i> = "+FR("[NO<sub>2</sub>]<sup>2</sup>","[N<sub>2</sub>O<sub>4</sub>]")+" = "+FR("0.40<sup>2</sup>","0.30")+" ≒ <b>0.53 mol/L</b>","<b>(3)</b> <i>K</i>′ = "+FR("[N<sub>2</sub>O<sub>4</sub>]","[NO<sub>2</sub>]<sup>2</sup>")+" = 1 ÷ <i>K</i> = 1 ÷ 0.533 ≒ <b>1.9 L/mol</b>"],
 vid:{sc:[
  SC("(1) 平衡時の物質量",[["解離した N₂O₄ = 1.0 × 0.40 = 0.40 mol","40 %が解離したので、0.40 molが反応しました。"],["N₂O₄: 1.0 − 0.40 = 0.60 mol ・ NO₂: 2 × 0.40 = 0.80 mol","残りの N₂O₄ は0.60 mol。NO₂ は係数の比から、0.80 molです。"]],"(1) 0.60 mol ・ 0.80 mol","(1)の答えです。",function(ts){var o='',i;
   o+=BARS(120,150,90,214,[1.0,.60],["はじめ N₂O₄","平衡 N₂O₄"],120,ts[0],[C.bl,C.bl],function(x){return x.toFixed(2)+" mol";},16);
   o+=GV(ts[1],RC(420,214-.8*120,90,.8*120,C.rd,{op:.85}))+TX(465,236,"平衡 NO₂",ts[1],14)+TX(465,214-.8*120-8,"0.80 mol",ts[1]+.5,16);
   o+=NB(640,120,"解離 0.40 mol",ts[0]+.6,C.or,16);return o;}),
  SC("(2) 平衡定数 K",[["[N₂O₄] = 0.60 ÷ 2.0 = 0.30 ・ [NO₂] = 0.80 ÷ 2.0 = 0.40 mol/L","容積2.0 Lでわって、モル濃度にします。"],["K = [NO₂]² ÷ [N₂O₄] = 0.40² ÷ 0.30 ≒ 0.53 mol/L","平衡定数は、約0.53 mol/Lです。単位も忘れないようにしましょう。"]],"(2) 0.53 mol/L","(2)の答えは、0.53 mol/Lです。",function(ts){var o='';
   o+=BX(60,70,200,50,"[N₂O₄] = 0.30",C.bl,ts[0],18)+BX(290,70,200,50,"[NO₂] = 0.40",C.rd,ts[0]+.5,18);
   o+=NB(400,190,"K = 0.40² ÷ 0.30 ≒ 0.53 mol/L",ts[1],C.or,22);return o;}),
  SC("(3) 逆向きの反応",[["2NO₂ ⇌ N₂O₄ では K′ = [N₂O₄] ÷ [NO₂]²","分子と分母が、入れかわります。"],["K′ = 1 ÷ K = 0.30 ÷ 0.40² ≒ 1.9 L/mol","もとの K の逆数で、約1.9です。単位も逆になり、L/molです。"]],"(3) 1.9 L/mol","(3)の答えは、1.9 L/molです。",function(ts){var o='';
   o+=BX(60,80,300,50,"N₂O₄ ⇌ 2NO₂   K ≒ 0.53",C.bl,ts[0],18)+AR(400,105,460,105,ts[0]+.6)+TX(430,90,"逆数",ts[0]+.6,15,C.or)+BX(480,80,290,50,"2NO₂ ⇌ N₂O₄   K′ ≒ 1.9",C.rd,ts[1],18);
   o+=NB(400,200,"K′ = 1 ÷ K",ts[1]+.6,C.or,22);return o;})
 ]}}
];
CHAL["riron:19"]=[
{t:"挑戦1 酢酸の電離と緩衝液",
 q:"0.020 mol/L の酢酸水溶液がある。酢酸の電離定数を <i>K</i><sub>a</sub> = 1.8 × 10<sup>−5</sup> mol/L とし、電離度は 1 に比べて十分小さいとする。log<sub>10</sub>2 = 0.30、log<sub>10</sub>3 = 0.48、log<sub>10</sub>1.8 = 0.26 とする。",
 sub:["この水溶液の水素イオン濃度 [H<sup>+</sup>] を求めよ。","酢酸の電離度 α を求めよ。","この水溶液の pH を小数第 1 位まで求めよ。","この水溶液 100 mL に、0.020 mol/L の酢酸ナトリウム水溶液 100 mL を混ぜた。混合水溶液の pH を小数第 1 位まで求めよ。"],
 hints:["[H<sup>+</sup>] = √(<i>c</i><i>K</i><sub>a</sub>)。","α = [H<sup>+</sup>] ÷ <i>c</i>。","6.0 × 10<sup>−4</sup> = 2 × 3 × 10<sup>−4</sup>。","酢酸と酢酸ナトリウムの混合液は緩衝液。等量を混ぜると、濃度の比は 1。"],
 ans:"(1) 6.0 × 10<sup>−4</sup> mol/L　(2) 0.030　(3) 3.2　(4) 4.7",
 sol:["<b>(1)</b> [H<sup>+</sup>] = √(0.020 × 1.8 × 10<sup>−5</sup>) = √(3.6 × 10<sup>−7</sup>) = <b>6.0 × 10<sup>−4</sup> mol/L</b>","<b>(2)</b> α = 6.0 × 10<sup>−4</sup> ÷ 0.020 = <b>0.030</b>","<b>(3)</b> pH = −log(6.0 × 10<sup>−4</sup>) = 4 − log 6 = 4 − (0.30 + 0.48) = 3.22 ≒ <b>3.2</b>","<b>(4)</b> 混ぜると、CH<sub>3</sub>COOH も CH<sub>3</sub>COO<sup>−</sup> も 0.010 mol/L。[H<sup>+</sup>] = <i>K</i><sub>a</sub> × "+FR("[CH<sub>3</sub>COOH]","[CH<sub>3</sub>COO<sup>−</sup>]")+" = <i>K</i><sub>a</sub> = 1.8 × 10<sup>−5</sup>。pH = 5 − 0.26 = 4.74 ≒ <b>4.7</b>"],
 vid:{sc:[
  SC("(1)(2) 水素イオン濃度と電離度",[["[H⁺] = √(cKa) = √(0.020 × 1.8×10⁻⁵) = √(3.6×10⁻⁷)","弱酸の水素イオン濃度は、濃度と電離定数の積の平方根です。"],["= 6.0×10⁻⁴ mol/L → α = 6.0×10⁻⁴ ÷ 0.020 = 0.030","電離度は、水素イオン濃度を、はじめの濃度でわって、0.030です。"]],"(1) 6.0×10⁻⁴ mol/L ・ (2) 0.030","(1)と(2)の答えです。",function(ts){var o='',i;
   for(i=0;i<100;i++){var c=i%10,r=Math.floor(i/10),on=(i==13||i==47||i==82);if(!on)o+=CI(70+c*17,52+r*17,6,C.bl,ts[0]+.1+i*.01);}
   for(i=0;i<3;i++){var j=[13,47,82][i],c2=j%10,r2=Math.floor(j/10);o+=CI(70+c2*17,52+r2*17,8,C.rd,ts[1]+i*.4,{lab:"H⁺",fs:8});}
   o+=TX(145,236,"酢酸 100 分子のうち 3 個が電離",ts[1]+.2,14,C.rd);
   o+=NB(500,100,"[H⁺] = 6.0×10⁻⁴ mol/L",ts[0]+1,C.or,18)+NB(500,170,"α = 0.030 (3 %)",ts[1],C.rd,20);return o;}),
  SC("(3) pH",[["pH = −log(6.0×10⁻⁴) = 4 − log 6","対数の計算をします。"],["log 6 = log 2 + log 3 = 0.30 + 0.48 = 0.78 → pH = 3.22 ≒ 3.2","6は2と3の積なので、logは足し算になります。pHは、約3.2です。"]],"(3) pH 3.2","(3)の答えは、pH 3.2です。",function(ts){var o=PHS(100,130,600,ts[0],3.2,"pH 3.2");o+=NB(400,222,"4 − 0.78 = 3.22",ts[1],C.or,20);return o;}),
  SC("(4) 緩衝液の pH",[["等量を混ぜる → どちらも 0.010 mol/L (比 = 1)","混ぜると体積が2倍になるので、どちらの濃度も、0.010 mol/Lです。比は1になります。"],["[H⁺] = Ka = 1.8×10⁻⁵ → pH = 5 − 0.26 = 4.7","比が1なので、水素イオン濃度は Ka と同じ。pHは、約4.7です。"]],"(4) pH 4.7","(4)の答えは、pH 4.7です。",function(ts){var o='';
   o+=BK(60,70,120,110,.6,C.bl,ts[0],{tg:.1,lab:"CH₃COOH 0.020",fs:13})+TX(205,130,"+",ts[0],28)+BK(230,70,120,110,.6,C.tl,ts[0]+.4,{tg:ts[0]+.2,lab:"CH₃COONa 0.020",fs:13});
   o+=AR(370,125,430,125,ts[0]+1)+BK(450,60,150,130,.7,C.pu,ts[0]+1.4,{tg:ts[0]+1,lab:"各 0.010 mol/L",fs:13});
   o+=NB(700,130,"pH 4.7",ts[1],C.rd,24);return o;})
 ]}}
];
CHAL["riron:21"]=[
{t:"挑戦1 クロム酸銀の溶解度積",
 q:"クロム酸銀 Ag<sub>2</sub>CrO<sub>4</sub> の溶解度積は、<i>K</i><sub>sp</sub> = [Ag<sup>+</sup>]<sup>2</sup>[CrO<sub>4</sub><sup>2−</sup>] = 4.0 × 10<sup>−12</sup> (mol/L)<sup>3</sup> である。",
 sub:["純水中での飽和水溶液の [Ag<sup>+</sup>] を求めよ。","0.010 mol/L のクロム酸カリウム K<sub>2</sub>CrO<sub>4</sub> 水溶液中での飽和水溶液の [Ag<sup>+</sup>] を求めよ。","[Ag<sup>+</sup>] = 1.0 × 10<sup>−4</sup> mol/L、[CrO<sub>4</sub><sup>2−</sup>] = 1.0 × 10<sup>−4</sup> mol/L の水溶液では、Ag<sub>2</sub>CrO<sub>4</sub> は沈殿するか。"],
 hints:["Ag<sub>2</sub>CrO<sub>4</sub> ⇌ 2Ag<sup>+</sup> + CrO<sub>4</sub><sup>2−</sup>。溶けた量を <i>s</i> mol/L とすると、[Ag<sup>+</sup>] = 2<i>s</i>、[CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>。","[CrO<sub>4</sub><sup>2−</sup>] はほぼ 0.010 mol/L とみなせる。","イオン濃度の積と <i>K</i><sub>sp</sub> を比べる。"],
 ans:"(1) 2.0 × 10<sup>−4</sup> mol/L　(2) 2.0 × 10<sup>−5</sup> mol/L　(3) 沈殿しない",
 sol:["<b>(1)</b> (2<i>s</i>)<sup>2</sup> × <i>s</i> = 4<i>s</i><sup>3</sup> = 4.0 × 10<sup>−12</sup> より <i>s</i> = 1.0 × 10<sup>−4</sup> mol/L。[Ag<sup>+</sup>] = 2<i>s</i> = <b>2.0 × 10<sup>−4</sup> mol/L</b>","<b>(2)</b> [CrO<sub>4</sub><sup>2−</sup>] = 0.010。[Ag<sup>+</sup>] = √("+FR("4.0 × 10<sup>−12</sup>","0.010")+") = √(4.0 × 10<sup>−10</sup>) = <b>2.0 × 10<sup>−5</sup> mol/L</b>(共通イオン効果で、(1) の 1/10)","<b>(3)</b> [Ag<sup>+</sup>]<sup>2</sup>[CrO<sub>4</sub><sup>2−</sup>] = (1.0 × 10<sup>−4</sup>)<sup>2</sup> × 1.0 × 10<sup>−4</sup> = 1.0 × 10<sup>−12</sup>。<i>K</i><sub>sp</sub> = 4.0 × 10<sup>−12</sup> より小さいので、<b>沈殿しない</b>。"],
 vid:{sc:[
  SC("溶解平衡と溶解度積",[["Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻","クロム酸銀は、銀イオン2個と、クロム酸イオン1個に分かれます。"],["Ksp = [Ag⁺]²[CrO₄²⁻] ・ 溶けた量 s → [Ag⁺] = 2s ・ [CrO₄²⁻] = s","銀イオンの濃度は、クロム酸イオンの2倍です。係数が指数になります。"]],"Ksp = [Ag⁺]²[CrO₄²⁻]","溶解度積の式です。",function(ts){var o='',i;
   o+=BX(40,90,170,50,"Ag₂CrO₄ (固)",C.gy,ts[0],16)+AR(220,115,300,115,ts[0]+.4);
   for(i=0;i<2;i++)o+=CI(340+i*44,106,16,C.ag,ts[0]+.8+i*.3,{lab:"Ag⁺",fs:11,tc:"#222"});o+=CI(450,106,20,C.or,ts[0]+1.4,{lab:"CrO₄²⁻",fs:9});
   o+=TX(366,160,"2 個",ts[1],15,C.ag)+TX(450,160,"1 個",ts[1]+.3,15,C.or);
   o+=NB(400,220,"[Ag⁺] = 2s ・ [CrO₄²⁻] = s",ts[1]+.6,C.rd,20);return o;}),
  SC("(1) 純水中の飽和水溶液",[["Ksp = (2s)² × s = 4s³ = 4.0×10⁻¹²","式に、2sとsを代入します。"],["s = 1.0×10⁻⁴ → [Ag⁺] = 2s = 2.0×10⁻⁴ mol/L","sは1.0×10⁻⁴。銀イオンは、その2倍の、2.0×10⁻⁴ mol/Lです。"]],"(1) 2.0×10⁻⁴ mol/L","(1)の答えは、2.0×10⁻⁴ mol/Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[1.0,2.0],["CrO₄²⁻ (s)","Ag⁺ (2s)"],50,ts[0],[C.or,C.ag],function(x){return x.toFixed(1)+"×10⁻⁴";},16);
   o+=NB(620,150,"[Ag⁺] = 2.0×10⁻⁴",ts[1],C.rd,20);return o;}),
  SC("(2) K₂CrO₄ 水溶液中",[["[CrO₄²⁻] = 0.010 mol/L (K₂CrO₄ から)","クロム酸カリウムから、クロム酸イオンが、0.010 mol/L存在します。溶けるクロム酸銀から出る分は、無視できます。"],["[Ag⁺] = √(4.0×10⁻¹² ÷ 0.010) = √(4.0×10⁻¹⁰) = 2.0×10⁻⁵ mol/L","純水中の10分の1です。共通イオン効果で、溶けにくくなります。"]],"(2) 2.0×10⁻⁵ mol/L","(2)の答えは、2.0×10⁻⁵ mol/Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[20,2.0],["純水中","K₂CrO₄ 中"],6,ts[0],[C.ag,C.rd],function(x){return x.toFixed(1)+"×10⁻⁵";},16);
   o+=NB(620,150,"1/10 に減る",ts[1],C.rd,20);return o;}),
  SC("(3) 沈殿するか",[["[Ag⁺]²[CrO₄²⁻] = (1.0×10⁻⁴)² × 1.0×10⁻⁴ = 1.0×10⁻¹²","イオン濃度の積を計算します。銀イオンは2乗です。"],["1.0×10⁻¹² < Ksp (4.0×10⁻¹²) → 沈殿しない","積が溶解度積より小さいので、沈殿しません。"]],"(3) 沈殿しない","(3)の答えは、沈殿しないです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1.0,4.0],["積","Ksp"],30,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10⁻¹²";},16);
   o+=NB(620,150,"積 < Ksp",ts[1],C.tl,22);return o;})
 ]}}
];
/* ===== 理論化学 挑戦問題 第2弾(第3・5・9・11・15・17回)===== */
CHAL["riron:3"]=[
{t:"挑戦1 混合気体と分圧",
 q:"容積 5.0 L の容器に、窒素 N<sub>2</sub> 0.20 mol と酸素 O<sub>2</sub> 0.30 mol を入れ、27 ℃ に保った。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol)、原子量は N = 14、O = 16 とし、気体は理想気体とする。",
 sub:["混合気体の全圧は何 Pa か。","窒素の分圧は何 Pa か。","酸素の分圧は何 Pa か。","混合気体の平均分子量を求めよ。"],
 hints:["全物質量 0.50 mol で <i>PV</i> = <i>nRT</i>。<i>T</i> = 300 K。","分圧 = 全圧 × モル分率。","(2) と (3) の和は全圧に等しい。","平均分子量 = Σ(分子量 × モル分率)。"],
 ans:"(1) 2.5 × 10<sup>5</sup> Pa　(2) 1.0 × 10<sup>5</sup> Pa　(3) 1.5 × 10<sup>5</sup> Pa　(4) 30",
 sol:["<b>(1)</b> <i>P</i> = "+FR("<i>nRT</i>","<i>V</i>")+" = "+FR("0.50 × 8.3 × 10<sup>3</sup> × 300","5.0")+" ≒ <b>2.5 × 10<sup>5</sup> Pa</b>","<b>(2)</b> N<sub>2</sub> のモル分率は 0.20 ÷ 0.50 = 0.40。2.49 × 10<sup>5</sup> × 0.40 ≒ <b>1.0 × 10<sup>5</sup> Pa</b>","<b>(3)</b> O<sub>2</sub> のモル分率は 0.60。2.49 × 10<sup>5</sup> × 0.60 ≒ <b>1.5 × 10<sup>5</sup> Pa</b>","<b>(4)</b> 28 × 0.40 + 32 × 0.60 = 11.2 + 19.2 = 30.4 ≒ <b>30</b>"],
 vid:{sc:[
  SC("(1) 全圧",[["全物質量 = 0.20 + 0.30 = 0.50 mol ・ T = 27 + 273 = 300 K","混合気体も、全体の物質量で、状態方程式が使えます。"],["P = nRT ÷ V = 0.50 × 8.3×10³ × 300 ÷ 5.0 ≒ 2.5×10⁵ Pa","全圧は、約2.5×10⁵ Paです。"]],"(1) 2.5×10⁵ Pa","(1)の答えは、2.5×10⁵ Paです。",function(ts){var o='';
   o+=BX(80,80,200,50,"N₂ 0.20 mol",C.bl,ts[0],18)+TX(310,112,"+",ts[0]+.3,28)+BX(340,80,200,50,"O₂ 0.30 mol",C.rd,ts[0]+.4,18)+TX(570,112,"=",ts[0]+.8,28)+BX(595,80,160,50,"0.50 mol",C.or,ts[0]+1,18);
   o+=NB(400,190,"P = 2.5×10⁵ Pa",ts[1],C.rd,26);return o;}),
  SC("(2)(3) 分圧",[["分圧 = 全圧 × モル分率 ・ N₂ 0.20÷0.50 = 0.40 ・ O₂ 0.60","モル分率をかけると、各気体の分圧が出ます。"],["N₂: 2.5×10⁵ × 0.40 = 1.0×10⁵ Pa ・ O₂: 2.5×10⁵ × 0.60 = 1.5×10⁵ Pa","分圧の和は、全圧に等しくなります。"]],"(2) 1.0×10⁵ Pa ・ (3) 1.5×10⁵ Pa","(2)と(3)の答えです。",function(ts){var o='';
   o+=GV(ts[0],RC(300,154,120,60,C.bl,{op:.85}))+GV(ts[0]+.4,RC(300,64,120,90,C.rd,{op:.85}))+G(ts[0],'<rect x="300" y="64" width="120" height="150" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   o+=TX(290,144,"全圧 2.5×10⁵ Pa",ts[0]+.6,16,"var(--ink)","end");
   o+=TX(436,190,"N₂ 1.0×10⁵ Pa",ts[1],18,C.bl,"start")+TX(436,114,"O₂ 1.5×10⁵ Pa",ts[1]+.4,18,C.rd,"start");return o;}),
  SC("(4) 平均分子量",[["モル分率: N₂ 0.40 ・ O₂ 0.60","分子量に、モル分率をかけて、足し合わせます。"],["28 × 0.40 + 32 × 0.60 = 11.2 + 19.2 = 30.4 ≒ 30","平均分子量は、約30です。"]],"(4) 30","(4)の答えは、30です。",function(ts){var o='';
   o+=GV(ts[0],RC(100,100,240,50,C.bl,{op:.85}))+GV(ts[0]+.3,RC(340,100,360,50,C.rd,{op:.85}))+TX(220,130,"N₂ 0.40",ts[0]+.3,18)+TX(520,130,"O₂ 0.60",ts[0]+.5,18);
   o+=NB(400,200,"28×0.40 + 32×0.60 ≒ 30",ts[1],C.or,22);return o;})
 ]}}
];
CHAL["riron:5"]=[
{t:"挑戦1 飽和蒸気圧",
 q:"容積 8.3 L の真空の容器に、水 0.010 mol を入れて 27 ℃ に保った。27 ℃ での水の飽和蒸気圧は 3.6 × 10<sup>3</sup> Pa、気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol) とする。液体の水の体積は無視してよい。",
 sub:["水 0.010 mol がすべて気体になったと仮定すると、圧力は何 Pa か。","実際の容器内の圧力は何 Pa か。また、水はどのような状態か。","水を 0.020 mol 入れた場合、容器内の圧力は何 Pa か。","(3) のとき、液体で残っている水は何 mol か。"],
 hints:["すべて気体と仮定して <i>PV</i> = <i>nRT</i>。","仮定した圧力と飽和蒸気圧を比べる。小さければ、すべて気体。","仮定が飽和蒸気圧を超えると、飽和蒸気圧で止まる。","気体の物質量は、飽和蒸気圧から <i>n</i> = <i>PV</i>/<i>RT</i> で求める。"],
 ans:"(1) 3.0 × 10<sup>3</sup> Pa　(2) 3.0 × 10<sup>3</sup> Pa、すべて気体(不飽和)　(3) 3.6 × 10<sup>3</sup> Pa　(4) 8.0 × 10<sup>−3</sup> mol",
 sol:["<b>(1)</b> <i>P</i> = "+FR("0.010 × 8.3 × 10<sup>3</sup> × 300","8.3")+" = <b>3.0 × 10<sup>3</sup> Pa</b>","<b>(2)</b> 3.0 × 10<sup>3</sup> は飽和蒸気圧 3.6 × 10<sup>3</sup> より小さいので、すべて気体で、圧力は <b>3.0 × 10<sup>3</sup> Pa</b>(不飽和)。","<b>(3)</b> すべて気体と仮定すると 6.0 × 10<sup>3</sup> Pa で、飽和蒸気圧を超える。よって一部が液体で残り、圧力は飽和蒸気圧の <b>3.6 × 10<sup>3</sup> Pa</b>。","<b>(4)</b> 気体の水は "+FR("3.6 × 10<sup>3</sup> × 8.3","8.3 × 10<sup>3</sup> × 300")+" = 0.012 mol。液体は 0.020 − 0.012 = <b>8.0 × 10<sup>−3</sup> mol</b>"],
 vid:{sc:[
  SC("(1)(2) 0.010 mol の場合",[["すべて気体と仮定: P = nRT ÷ V = 0.010 × 8.3×10³ × 300 ÷ 8.3 = 3.0×10³ Pa","まず、すべて気体になったと仮定して、圧力を求めます。"],["3.0×10³ < 3.6×10³ (飽和蒸気圧) → すべて気体 ・ 不飽和","仮定の圧力が、飽和蒸気圧より小さいので、水はすべて気体です。圧力は3.0×10³ Paです。"]],"(1) 3.0×10³ Pa ・ (2) 3.0×10³ Pa 不飽和","(1)と(2)の答えです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[3.0,3.6],["仮定の圧力","飽和蒸気圧"],40,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10³ Pa";},16);
   o+=NB(620,150,"すべて気体",ts[1],C.tl,22);return o;}),
  SC("(3) 0.020 mol の場合",[["すべて気体と仮定: P = 6.0×10³ Pa > 飽和蒸気圧 3.6×10³ Pa","仮定の圧力が、飽和蒸気圧を超えました。"],["超えた分は液体になり、圧力は飽和蒸気圧 3.6×10³ Pa で止まる","気体と液体が共存し、圧力は、飽和蒸気圧に等しくなります。"]],"(3) 3.6×10³ Pa","(3)の答えは、3.6×10³ Paです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[6.0,3.6],["仮定の圧力","実際の圧力"],24,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10³ Pa";},16);
   o+=NB(620,150,"気体 + 液体",ts[1],C.or,22);return o;}),
  SC("(4) 液体で残る量",[["気体の水 = PV ÷ RT = 3.6×10³ × 8.3 ÷ (8.3×10³ × 300) = 0.012 mol","飽和蒸気圧のときの、気体の物質量を求めます。"],["液体 = 0.020 − 0.012 = 8.0×10⁻³ mol","全体から、気体の分をひくと、液体の物質量が出ます。"]],"(4) 8.0×10⁻³ mol","(4)の答えは、8.0×10⁻³ molです。",function(ts){var o='';
   o+=GV(ts[0],RC(250,70,300,50,C.rd,{op:.85}))+TX(400,102,"気体 0.012 mol",ts[0],18);
   o+=GV(ts[1],RC(250,120,300,50,C.bl,{op:.85}))+TX(400,152,"液体 0.0080 mol",ts[1],18);
   o+=TX(230,150,"全体 0.020 mol",ts[0]+.4,15,"var(--ink)","end");return o;})
 ]}}
];
CHAL["riron:9"]=[
{t:"挑戦1 沸点上昇と凝固点降下",
 q:"水 500 g にグルコース C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(分子量 180)18 g を溶かした水溶液がある。水のモル沸点上昇は 0.52 K·kg/mol、モル凝固点降下は 1.85 K·kg/mol とする。純水の沸点は 100 ℃、凝固点は 0 ℃ とする。",
 sub:["この水溶液の質量モル濃度は何 mol/kg か。","この水溶液の沸点は何 ℃ か。(小数第 2 位まで)","この水溶液の凝固点は何 ℃ か。(小数第 2 位まで)","グルコースのかわりに、塩化ナトリウム NaCl(式量 58.5)5.85 g を同じ 500 g の水に溶かした。完全に電離するとして、凝固点は何 ℃ か。(小数第 2 位まで)"],
 hints:["質量モル濃度 = 溶質の物質量 [mol] ÷ 溶媒の質量 [kg]。","Δ<i>T</i><sub>b</sub> = <i>K</i><sub>b</sub><i>m</i>。","Δ<i>T</i><sub>f</sub> = <i>K</i><sub>f</sub><i>m</i>。凝固点は降下する。","NaCl → Na<sup>+</sup> + Cl<sup>−</sup> で、溶質粒子の物質量は 2 倍。"],
 ans:"(1) 0.20 mol/kg　(2) 100.10 ℃　(3) −0.37 ℃　(4) −0.74 ℃",
 sol:["<b>(1)</b> 18 ÷ 180 = 0.10 mol。<i>m</i> = 0.10 ÷ 0.500 = <b>0.20 mol/kg</b>","<b>(2)</b> Δ<i>T</i><sub>b</sub> = 0.52 × 0.20 = 0.104 K。沸点は <b>100.10 ℃</b>。","<b>(3)</b> Δ<i>T</i><sub>f</sub> = 1.85 × 0.20 = 0.37 K。凝固点は <b>−0.37 ℃</b>。","<b>(4)</b> NaCl 5.85 g = 0.100 mol。電離して粒子は 0.200 mol。<i>m</i> = 0.200 ÷ 0.500 = 0.40 mol/kg。Δ<i>T</i><sub>f</sub> = 1.85 × 0.40 = 0.74 K。凝固点は <b>−0.74 ℃</b>。"],
 vid:{sc:[
  SC("(1) 質量モル濃度",[["グルコース 18 g ÷ 180 g/mol = 0.10 mol","まず、溶質の物質量を求めます。"],["m = 0.10 mol ÷ 0.500 kg = 0.20 mol/kg","溶媒の質量 [kg] でわります。溶液全体ではありません。"]],"(1) 0.20 mol/kg","(1)の答えは、0.20 mol/kgです。",function(ts){var o='';
   o+=BX(60,90,150,56,"18 g",C.bl,ts[0],22)+AR(220,118,300,118,ts[0]+.4)+TX(260,104,"÷ 180",ts[0]+.4,15,C.or)+BX(310,90,170,56,"0.10 mol",C.tl,ts[0]+.8,22);
   o+=NB(400,200,"0.10 ÷ 0.500 = 0.20 mol/kg",ts[1],C.rd,24);return o;}),
  SC("(2)(3) 沸点と凝固点",[["ΔTb = Kb·m = 0.52 × 0.20 = 0.104 K → 沸点 100.10 ℃","沸点は、約0.10 K上がります。"],["ΔTf = Kf·m = 1.85 × 0.20 = 0.37 K → 凝固点 −0.37 ℃","凝固点は、0.37 K下がります。"]],"(2) 100.10 ℃ ・ (3) −0.37 ℃","(2)と(3)の答えです。",function(ts){var o='';
   o+=BX(60,70,160,44,"純水の沸点 100 ℃",C.bl,ts[0],15)+AR(230,92,330,92,ts[0]+.4)+TX(280,78,"+ 0.104",ts[0]+.4,15,C.or)+BX(340,70,200,44,"溶液 100.10 ℃",C.rd,ts[0]+.8,17);
   o+=BX(60,140,160,44,"純水の凝固点 0 ℃",C.bl,ts[1],15)+AR(230,162,330,162,ts[1]+.4)+TX(280,148,"− 0.37",ts[1]+.4,15,C.or)+BX(340,140,200,44,"溶液 −0.37 ℃",C.rd,ts[1]+.8,17);return o;}),
  SC("(4) 電解質の場合",[["NaCl 5.85 g = 0.100 mol → Na⁺ と Cl⁻ で 粒子 0.200 mol","食塩は、水中で完全に電離して、粒子の数が2倍になります。"],["m = 0.200 ÷ 0.500 = 0.40 mol/kg → ΔTf = 1.85 × 0.40 = 0.74 K → −0.74 ℃","粒子の質量モル濃度で計算するので、グルコースの2倍下がります。"]],"(4) −0.74 ℃","(4)の答えは、−0.74 ℃です。",function(ts){var o='';
   o+=BARS(200,200,90,214,[.20,.40],["グルコース","NaCl"],220,ts[0],[C.bl,C.rd],function(x){return x.toFixed(2)+" mol/kg";},15);
   o+=NB(620,150,"ΔTf 0.74 K",ts[1],C.rd,22);return o;})
 ]}}
];
CHAL["riron:11"]=[
{t:"挑戦1 メタンの燃焼熱",
 q:"メタン CH<sub>4</sub> の燃焼熱は 890 kJ/mol である。原子量は H = 1、C = 12、水の比熱は 4.2 J/(g·K) とし、気体の標準状態での体積は 22.4 L/mol とする。生じる水は液体とする。",
 sub:["メタンの燃焼を表す熱化学方程式を書け。","メタン 3.2 g が完全燃焼したときの発熱量は何 kJ か。","(2) と同じ燃焼で、水 1.0 kg を 20 ℃ 温めるのに必要なメタンの質量は何 g か。熱の損失はないものとする。","メタン 3.2 g の完全燃焼で生じる二酸化炭素は、標準状態で何 L か。"],
 hints:["燃焼熱は、物質 1 mol が完全燃焼するときの発熱量。","CH<sub>4</sub> = 16 g/mol。","水が受け取る熱量 = 質量 × 比熱 × 温度変化。","CH<sub>4</sub> 1 mol から CO<sub>2</sub> 1 mol が生じる。"],
 ans:"(1) CH<sub>4</sub> + 2O<sub>2</sub> = CO<sub>2</sub> + 2H<sub>2</sub>O(液) + 890 kJ　(2) 1.8 × 10<sup>2</sup> kJ　(3) 1.5 g　(4) 4.5 L",
 sol:["<b>(1)</b> <b>CH<sub>4</sub> + 2O<sub>2</sub> = CO<sub>2</sub> + 2H<sub>2</sub>O(液) + 890 kJ</b>","<b>(2)</b> 3.2 ÷ 16 = 0.20 mol。0.20 × 890 = 178 ≒ <b>1.8 × 10<sup>2</sup> kJ</b>","<b>(3)</b> 水が受け取る熱 = 1000 × 4.2 × 20 = 84000 J = 84 kJ。必要なメタンは 84 ÷ 890 ≒ 0.094 mol。0.094 × 16 ≒ <b>1.5 g</b>","<b>(4)</b> CO<sub>2</sub> は 0.20 mol。0.20 × 22.4 = 4.48 ≒ <b>4.5 L</b>"],
 vid:{sc:[
  SC("(1) 熱化学方程式",[["燃焼熱 = 1 mol が完全燃焼するときの発熱量","メタン1 molを基準に、式を書きます。"],["CH₄ + 2O₂ = CO₂ + 2H₂O(液) + 890 kJ","右辺に、発熱量を足します。水は液体と書きます。"]],"CH₄ + 2O₂ = CO₂ + 2H₂O(液) + 890 kJ","(1)の答えです。",function(ts){var o='';
   o+=BX(40,90,170,50,"CH₄ 1 mol",C.bl,ts[0],20)+TX(225,122,"+",ts[0]+.2,24)+BX(240,90,140,50,"2O₂",C.tl,ts[0]+.3,20)+AR(395,115,450,115,ts[0]+.6)+BX(460,70,160,44,"CO₂",C.rd,ts[1],18)+BX(460,126,160,44,"2H₂O(液)",C.rd,ts[1]+.3,18)+NB(700,115,"+ 890 kJ",ts[1]+.6,C.or,20);return o;}),
  SC("(2) 3.2 g の発熱量",[["CH₄ 3.2 g = 3.2 ÷ 16 = 0.20 mol","メタンのモル質量は16 g/molです。"],["発熱量 = 0.20 × 890 = 178 ≒ 1.8×10² kJ","1 molで890 kJなので、0.20 molでは約178 kJです。"]],"(2) 1.8×10² kJ","(2)の答えは、約1.8×10² kJです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1,.20],["1 mol","0.20 mol"],110,ts[0],[C.or,C.rd],function(x){return Math.round(x*890)+" kJ";},16);
   o+=NB(620,150,"3.2 g",ts[0]+.6,C.tl,22);return o;}),
  SC("(3) 水を温める",[["水が受け取る熱 = 1000 g × 4.2 J/(g·K) × 20 K = 84000 J = 84 kJ","熱量は、質量、比熱、温度変化の積です。"],["84 ÷ 890 ≒ 0.094 mol → 0.094 × 16 ≒ 1.5 g","必要なメタンは、約0.094 mol。質量にすると、約1.5 gです。"]],"(3) 1.5 g","(3)の答えは、約1.5 gです。",function(ts){var o='';
   o+=BX(40,90,180,56,"水 1.0 kg",C.bl,ts[0],20)+AR(230,118,300,118,ts[0]+.4)+TX(265,104,"+20 ℃",ts[0]+.4,15,C.or)+BX(310,90,170,56,"84 kJ",C.or,ts[0]+.8,22);
   o+=AR(490,118,550,118,ts[1])+TX(520,104,"÷ 890",ts[1],15,C.or)+BX(560,90,200,56,"CH₄ 1.5 g",C.rd,ts[1]+.4,20);return o;}),
  SC("(4) 二酸化炭素の体積",[["CH₄ 1 mol → CO₂ 1 mol ・ 0.20 mol → CO₂ 0.20 mol","係数の比が1対1なので、物質量は同じです。"],["0.20 × 22.4 = 4.48 ≒ 4.5 L","標準状態では、1 molが22.4 Lです。"]],"(4) 4.5 L","(4)の答えは、約4.5 Lです。",function(ts){var o='';
   o+=BX(80,100,170,56,"CO₂ 0.20 mol",C.bl,ts[0],20)+AR(260,128,360,128,ts[1])+TX(310,114,"× 22.4",ts[1],16,C.or)+BX(370,100,170,56,"4.5 L",C.rd,ts[1]+.4,24);return o;})
 ]}}
];
CHAL["riron:15"]=[
{t:"挑戦1 過酸化水素の分解速度",
 q:"1.0 L の水溶液中で、触媒を使って過酸化水素を分解させた。2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub>。H<sub>2</sub>O<sub>2</sub> のモル濃度は、0 s で 0.80 mol/L、60 s で 0.60 mol/L、120 s で 0.45 mol/L であった。反応速度は <i>v</i> = <i>k</i>[H<sub>2</sub>O<sub>2</sub>] で表されるとし、速度は各区間の平均の濃度で考える。",
 sub:["0 〜 60 s での H<sub>2</sub>O<sub>2</sub> の平均分解速度は何 mol/(L·s) か。","60 〜 120 s での平均分解速度は何 mol/(L·s) か。","速度定数 <i>k</i> を、単位つきで求めよ。(0 〜 60 s の区間を使う)","0 〜 60 s の間に発生した O<sub>2</sub> は何 mol か。"],
 hints:["平均速度 = |濃度の変化| ÷ 時間。","(1) より遅くなる理由は、濃度が下がるから。","平均濃度は (0.80 + 0.60) ÷ 2 = 0.70 mol/L。<i>k</i> = <i>v</i> ÷ [H<sub>2</sub>O<sub>2</sub>]。","係数の比 H<sub>2</sub>O<sub>2</sub> : O<sub>2</sub> = 2 : 1。"],
 ans:"(1) 3.3 × 10<sup>−3</sup> mol/(L·s)　(2) 2.5 × 10<sup>−3</sup> mol/(L·s)　(3) 4.8 × 10<sup>−3</sup> /s　(4) 0.10 mol",
 sol:["<b>(1)</b> "+FR("0.80 − 0.60","60")+" ≒ <b>3.3 × 10<sup>−3</sup> mol/(L·s)</b>","<b>(2)</b> "+FR("0.60 − 0.45","60")+" = <b>2.5 × 10<sup>−3</sup> mol/(L·s)</b>。濃度が下がったので、速度は小さくなった。","<b>(3)</b> <i>k</i> = "+FR("3.33 × 10<sup>−3</sup>","0.70")+" ≒ <b>4.8 × 10<sup>−3</sup> /s</b>","<b>(4)</b> 減った H<sub>2</sub>O<sub>2</sub> は 0.20 mol。O<sub>2</sub> はその半分で <b>0.10 mol</b>。"],
 vid:{sc:[
  SC("(1)(2) 平均の分解速度",[["0〜60 s: (0.80 − 0.60) ÷ 60 ≒ 3.3×10⁻³ mol/(L·s)","濃度の変化を、時間でわります。"],["60〜120 s: (0.60 − 0.45) ÷ 60 = 2.5×10⁻³ mol/(L·s) ・ 濃度が下がり、遅くなる","濃度が下がるので、後の区間のほうが、速度が小さくなります。"]],"(1) 3.3×10⁻³ ・ (2) 2.5×10⁻³ mol/(L·s)","(1)と(2)の答えです。",function(ts){var o='',P=[[100,92],[340,124],[580,148]];
   o+=LN(80,215,640,215,ts[0],"var(--ink)",2)+LN(80,60,80,215,ts[0],"var(--ink)",2)+TX(60,70,"[H₂O₂]",ts[0],13,"var(--ink)","end")+TX(630,236,"時間 [s]",ts[0],13);
   o+=LN(P[0][0],P[0][1],P[1][0],P[1][1],ts[0]+.3,C.bl,4)+LN(P[1][0],P[1][1],P[2][0],P[2][1],ts[1],C.tl,4);
   var i,L=["0.80","0.60","0.45"],T=["0","60","120"];for(i=0;i<3;i++){o+=CI(P[i][0],P[i][1],7,C.or,ts[0]+.3*i);o+=TX(P[i][0],P[i][1]-14,L[i],ts[0]+.3*i,14);o+=TX(P[i][0],232,T[i],ts[0]+.3*i,13);}
   o+=TX(220,90,"3.3×10⁻³",ts[0]+.8,16,C.bl)+TX(460,100,"2.5×10⁻³",ts[1]+.4,16,C.tl);return o;}),
  SC("(3) 速度定数",[["v = k[H₂O₂] → k = v ÷ [H₂O₂] ・ 平均濃度 (0.80 + 0.60) ÷ 2 = 0.70 mol/L","速度式を、kについて解きます。濃度には、区間の平均を使います。"],["k = 3.3×10⁻³ ÷ 0.70 ≒ 4.8×10⁻³ /s","速度定数は、約4.8×10⁻³ /sです。単位は、1/sです。"]],"(3) 4.8×10⁻³ /s","(3)の答えは、4.8×10⁻³ /sです。",function(ts){var o='';
   o+=BX(60,80,210,50,"v = 3.3×10⁻³",C.bl,ts[0],18)+TX(295,112,"÷",ts[0]+.3,26)+BX(320,80,230,50,"[H₂O₂] = 0.70",C.tl,ts[0]+.5,18);
   o+=NB(400,190,"k ≒ 4.8×10⁻³ /s",ts[1],C.rd,26);return o;}),
  SC("(4) 発生した酸素",[["減った H₂O₂ = (0.80 − 0.60) × 1.0 L = 0.20 mol","溶液は1.0 Lなので、減った物質量は0.20 molです。"],["2H₂O₂ → O₂ より、O₂ = 0.20 ÷ 2 = 0.10 mol","係数の比が2対1なので、酸素は、半分の0.10 molです。"]],"(4) 0.10 mol","(4)の答えは、0.10 molです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[.20,.10],["減った H₂O₂","発生 O₂"],500,ts[0],[C.bl,C.rd],function(x){return x.toFixed(2)+" mol";},16);
   o+=AR(330,120,410,120,ts[1])+TX(370,106,"÷ 2",ts[1],16,C.or);return o;})
 ]}}
];
CHAL["riron:17"]=[
{t:"挑戦1 ルシャトリエの原理",
 q:"アンモニアの合成 N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>(ΔH = −92 kJ、正反応は発熱)が平衡状態にある。次の操作を行ったとき、平衡は右・左のどちらに移動するか。移動しない場合は「移動しない」と答えよ。",
 sub:["温度一定で、圧力を高くする。","圧力一定で、温度を高くする。","触媒を加える。","体積一定で、アルゴンを加える。"],
 hints:["圧力を高くすると、気体の分子数が減る向きに進む。","温度を高くすると、吸熱の向きに進む。","触媒は、反応速度を変えるだけ。","体積一定でアルゴンを加えても、各成分の濃度は変わらない。"],
 ans:"(1) 右　(2) 左　(3) 移動しない　(4) 移動しない",
 sol:["<b>(1)</b> 左辺は 4 mol、右辺は 2 mol。圧力を上げると分子数が減る<b>右</b>へ移動。","<b>(2)</b> 正反応は発熱なので、逆反応が吸熱。温度を上げると吸熱の<b>左</b>へ移動。","<b>(3)</b> 触媒は、正・逆の反応速度を同じだけ大きくするので、平衡は<b>移動しない</b>(到達時間が短くなる)。","<b>(4)</b> アルゴンは反応しない。体積一定なら、N<sub>2</sub>、H<sub>2</sub>、NH<sub>3</sub> の濃度は変わらず、<b>移動しない</b>。"],
 vid:{sc:[
  SC("平衡の見方",[["N₂ + 3H₂ ⇌ 2NH₃ ・ 左辺 4 mol ・ 右辺 2 mol ・ 正反応は発熱","左辺の気体は4 mol、右辺は2 molです。正反応は発熱反応です。"],["ルシャトリエの原理: 変化をやわらげる向きに平衡が移動する","条件を変えると、その変化を打ち消す向きに、平衡が移動します。"]],"平衡: 変化をやわらげる向き","ルシャトリエの原理です。",function(ts){var o='';
   o+=BX(40,90,280,60,"N₂ + 3H₂  (4 mol)",C.bl,ts[0],20)+TX(400,125,"⇌",ts[0]+.3,36)+BX(480,90,280,60,"2NH₃  (2 mol)  + 92 kJ",C.rd,ts[0]+.5,20);
   o+=TX(400,200,"変化を やわらげる向きへ",ts[1],20,C.or);return o;}),
  SC("(1)(2) 圧力と温度",[["圧力を高くする → 分子数が減る向き = 右 (4 mol → 2 mol)","圧力が高くなると、気体の分子数が減る右向きに移動します。"],["温度を高くする → 吸熱の向き = 左","温度が上がると、熱を吸収する、左向きに移動します。"]],"(1) 右 ・ (2) 左","(1)は右、(2)は左です。",function(ts){var o='';
   o+=BX(40,70,200,44,"圧力 ↑",C.bl,ts[0],18)+AR(250,92,330,92,ts[0]+.4,C.rd,4)+BX(340,70,260,44,"分子数が減る → 右",C.rd,ts[0]+.8,18);
   o+=BX(40,140,200,44,"温度 ↑",C.or,ts[1],18)+AR(250,162,330,162,ts[1]+.4,C.rd,4)+BX(340,140,260,44,"吸熱の向き → 左",C.rd,ts[1]+.8,18);return o;}),
  SC("(3)(4) 移動しない操作",[["触媒: 正反応も逆反応も、同じだけ速くする → 移動しない","触媒は、活性化エネルギーを下げるだけで、平衡の位置は変えません。"],["体積一定でアルゴン: 各濃度は変わらない → 移動しない","反応しない気体を、体積一定で加えても、分圧は変わりません。"]],"(3) 移動しない ・ (4) 移動しない","(3)も(4)も、移動しません。",function(ts){var o='';
   o+=BX(40,70,200,44,"触媒を加える",C.tl,ts[0],18)+TX(300,100,"→",ts[0]+.4,26)+BX(340,70,300,44,"速さだけ変わる → 移動しない",C.gy,ts[0]+.8,17);
   o+=BX(40,140,200,44,"Ar を加える (V 一定)",C.tl,ts[1],16)+TX(300,170,"→",ts[1]+.4,26)+BX(340,140,300,44,"濃度は不変 → 移動しない",C.gy,ts[1]+.8,17);return o;})
 ]}}
];
/* ===== 理論 第4回 理想気体と実在気体 挑戦問題(セミナー 211・219・257、共通テスト型の類題)===== */
/* Z−P グラフ(350 K): A = CO2、B = CH4、C = He(p は 10^6 Pa 単位)*/
function ZPZ(k,p){return k==="A"?1-0.075*p+0.0028*p*p-0.00003*p*p*p:k==="B"?1-0.022*p+0.0006*p*p:1+0.0125*p;}
function ZPG(t,hl){var x0=120,x1=520,y0=225,y1=60,X=function(p){return x0+(x1-x0)*p/40;},Y=function(z){return y0-(y0-y1)*z/1.6;},o='';
 o+=LN(x0,y0,x1+10,y0,t,"var(--ink)",2)+LN(x0,y0,x0,y1-8,t,"var(--ink)",2)+TX(x1+16,y0+5,"P",t,15,"var(--ink)","start")+TX(x0-6,y1-12,"Z",t,15,"var(--ink)","end");
 [0,1,2,3,4].forEach(function(v){o+=TX(X(v*10),y0+20,v?v+"×10⁷":"0",t,12,"var(--muted)");});
 [0.5,1,1.5].forEach(function(z){o+=TX(x0-8,Y(z)+4,z.toFixed(1),t,12,"var(--muted)","end");});
 o+=LN(x0,Y(1),x1,Y(1),t,"var(--muted)",1.4,"5 4");
 [["A",C.rd],["B",C.or],["C",C.bl]].forEach(function(a,i){var d="";for(var p=0;p<=40;p+=1)d+=(p?"L":"M")+X(p).toFixed(1)+" "+Y(ZPZ(a[0],p)).toFixed(1);
  o+=G(t+.4+i*.5,'<path d="'+d+'" style="fill:none;stroke:'+a[1]+';stroke-width:3.2;stroke-linecap:round"/>')+TX(X(40)+8,Y(ZPZ(a[0],40))+5,a[0],t+.6+i*.5,17,a[1],"start");});
 if(hl!==undefined)o+=LN(X(hl),y0,X(hl),y1,t+2,C.gy,1.6,"3 4");
 return o;}
/* 問題文に入れる Z−P グラフ(静止画) */
function ZPSVG(){var x0=60,x1=400,y0=200,y1=30,X=function(p){return x0+(x1-x0)*p/40;},Y=function(z){return y0-(y0-y1)*z/1.6;},o='<svg viewBox="0 0 470 235" style="display:block;width:100%;max-width:470px;margin:10px auto;font-family:inherit">';
 o+='<path d="M'+x0+' '+y0+' H'+(x1+10)+' M'+x0+' '+y0+' V'+(y1-8)+'" style="fill:none;stroke:currentColor;stroke-width:1.6"/>';
 o+='<text x="'+(x1+14)+'" y="'+(y0+4)+'" style="font-size:13px;fill:currentColor">P〔Pa〕</text><text x="'+(x0-4)+'" y="'+(y1-12)+'" text-anchor="end" style="font-size:13px;fill:currentColor;font-style:italic">Z</text>';
 [0,1,2,3,4].forEach(function(v){o+='<text x="'+X(v*10)+'" y="'+(y0+17)+'" text-anchor="middle" style="font-size:11px;fill:currentColor;opacity:.75">'+(v?v+'×10⁷':'0')+'</text>';});
 [0.5,1,1.5].forEach(function(z){o+='<text x="'+(x0-6)+'" y="'+(Y(z)+4)+'" text-anchor="end" style="font-size:11px;fill:currentColor;opacity:.75">'+z.toFixed(1)+'</text>';});
 o+='<path d="M'+x0+' '+Y(1)+' H'+x1+'" style="stroke:#888;stroke-width:1;stroke-dasharray:4 3"/>';
 [["A","#C2412F"],["B","#D9762F"],["C","#2F6FC2"]].forEach(function(a){var d="";for(var p=0;p<=40;p++)d+=(p?"L":"M")+X(p).toFixed(1)+" "+Y(ZPZ(a[0],p)).toFixed(1);
  o+='<path d="'+d+'" style="fill:none;stroke:'+a[1]+';stroke-width:2.4"/><text x="'+(X(40)+6)+'" y="'+(Y(ZPZ(a[0],40))+5)+'" style="font-size:14px;font-weight:700;fill:'+a[1]+'">'+a[0]+'</text>';});
 return o+'</svg>';}
CHAL["riron:4"]=[
{t:"挑戦1 Z−P グラフを読む",
 q:"気体 1 mol について、<i>Z</i> = "+FR("<i>PV</i>","<i>RT</i>")+" の値と圧力 <i>P</i> の関係を、350 K で調べたところ、図のようになった。気体 A〜C は、ヘリウム He、メタン CH<sub>4</sub>、二酸化炭素 CO<sub>2</sub> のいずれかである。"+ZPSVG(),
 sub:["2.0 × 10<sup>7</sup> Pa で、体積が最も小さい気体は A〜C のどれか。","2.0 × 10<sup>7</sup> Pa での気体 B の体積は、同じ条件の理想気体の体積の何倍か。(このとき B の <i>Z</i> は 0.80)","気体 A と B では、圧力を上げると <i>Z</i> がいったん減少し、その後増加する。その理由を述べよ。","気体 A〜C は、He、CH<sub>4</sub>、CO<sub>2</sub> のどれか。理由とともに答えよ。"],
 hints:["<i>P</i>、<i>T</i>、<i>n</i> が同じなら、<i>V</i> は <i>Z</i> に比例する。","理想気体は <i>Z</i> = 1。","<i>Z</i> を小さくするのは分子間力、大きくするのは分子自身の体積。","分子間力が強い(分子が大きい)ほど、<i>Z</i> のへこみが大きい。"],
 ans:"(1) A　(2) 0.80 倍　(3) 低い圧力では分子間力の影響が大きく、高い圧力では分子自身の体積の影響が大きくなるから　(4) A: CO<sub>2</sub>、B: CH<sub>4</sub>、C: He",
 sol:["<b>(1)</b> <i>V</i> = "+FR("<i>ZRT</i>","<i>P</i>")+" なので、同じ <i>P</i>・<i>T</i> では <i>Z</i> が最も小さい気体の体積が最も小さい。<b>A</b>",
  "<b>(2)</b> 理想気体は <i>Z</i> = 1。体積は <i>Z</i> に比例するので <b>0.80 倍</b>",
  "<b>(3)</b> 圧力が低めのときは、分子間力で引き合うことで体積が小さくなり <i>Z</i> &lt; 1 に向かう。圧力が高くなると分子どうしが近づき、分子自身の体積が無視できなくなって、<i>Z</i> が大きくなる。",
  "<b>(4)</b> 分子間力が強いほど <i>Z</i> のへこみが大きい。分子量が大きく分子間力の強い CO<sub>2</sub> が <b>A</b>、CH<sub>4</sub> が <b>B</b>。He は分子間力がほとんどなく、分子の体積の影響だけで <i>Z</i> &gt; 1 となる <b>C</b>。"],
 vid:{sc:[
  SC("(1) 体積が最も小さい気体",[["V = ZRT/P ・ P と T が同じ → V は Z に比例","Zの式を、体積について解きます。圧力と温度が同じなら、体積は、Zに比例します。"],["2.0×10⁷ Pa で Z が最も小さいのは A","2.0×10⁷ Pa のところで、縦に見ると、Zが一番小さいのは、Aです。"]],"(1) A","(1)の答えは、Aです。",function(ts){var o=ZPG(ts[0],20);
   o+=G(ts[1],'<circle cx="320" cy="'+(225-165*ZPZ("A",20)/1.6).toFixed(1)+'" r="7" style="fill:none;stroke:'+C.rd+';stroke-width:3"/>')+NB(670,130,"Z 最小 → V 最小",ts[1]+.4,C.rd,18);return o;}),
  SC("(2) 理想気体と比べる",[["理想気体は Z = 1 ・ B は Z = 0.80","理想気体は、Zがちょうど1です。Bは、0.80です。"],["V(B) ÷ V(理想) = 0.80 ÷ 1 = 0.80 倍","体積はZに比例するので、0.80倍です。"]],"(2) 0.80 倍","(2)の答えは、0.80倍です。",function(ts){var o=ZPG(ts[0],20),yb=225,h=function(z){return 165*z/1.6;};
   o+=GV(ts[1],RC(600,yb-h(1),56,h(1),C.gy,{op:.6}))+GV(ts[1]+.3,RC(680,yb-h(.8),56,h(.8),C.or,{op:.85}))+TX(628,yb+18,"理想",ts[1],14)+TX(708,yb+18,"B",ts[1]+.3,14)+TX(708,yb-h(.8)-8,"0.80",ts[1]+.5,15,C.or);return o;}),
  SC("(3) Z が下がって上がる理由",[["分子間力 → 引き合って縮む → Z < 1","圧力が低めのうちは、分子間力で引き合う効果が大きく、Zは1より小さくなります。"],["高圧 → 分子自身の体積が効く → Z が増加","圧力が高くなると、分子どうしが近づき、分子自身の体積が無視できなくなって、Zが大きくなります。"]],"(3) 分子間力 → 分子の体積","(3)は、はじめは分子間力、高圧では分子自身の体積が、効いてくるからです。",function(ts){var o=ZPG(ts[0]);
   o+=NB(670,150,"へこむ: 分子間力",ts[0]+.8,C.or,16)+NB(670,100,"上がる: 分子の体積",ts[1],C.bl,16);return o;}),
  SC("(4) A〜C を決める",[["分子間力が強いほど Z のへこみが大きい ・ CO₂ > CH₄ > He","へこみの大きさは、分子間力の強さで決まります。分子量が大きいほど、分子間力は強くなります。"],["A: CO₂ ・ B: CH₄ ・ C: He(分子間力ほぼなし → Z > 1)","へこみが最も大きいAが二酸化炭素、Bがメタン、へこまないCがヘリウムです。"]],"(4) A: CO₂ ・ B: CH₄ ・ C: He","(4)の答えは、Aが二酸化炭素、Bがメタン、Cがヘリウムです。",function(ts){var o=ZPG(ts[0]);
   o+=TX(640,90,"A = CO₂",ts[1],20,C.rd)+TX(640,130,"B = CH₄",ts[1]+.4,20,C.or)+TX(640,170,"C = He",ts[1]+.8,20,C.bl);return o;})
 ]}},
{t:"挑戦2 ファンデルワールスの式と Z",
 q:"ある実在気体 2.00 mol を、300 K で 1.00 L の容器に入れた。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol)、この気体のファンデルワールス定数は <i>a</i> = 3.6 × 10<sup>5</sup> Pa·L<sup>2</sup>/mol<sup>2</sup>、<i>b</i> = 0.043 L/mol とする。ファンデルワールスの状態方程式は (<i>P</i> + "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+")(<i>V</i> − <i>nb</i>) = <i>nRT</i> である。",
 sub:["この気体を理想気体とみなすと、圧力は何 Pa か。","ファンデルワールスの状態方程式で求めた圧力は何 Pa か。","この状態での <i>Z</i> = "+FR("<i>PV</i>","<i>nRT</i>")+" の値を求めよ。","別の気体 1 mol を 300 K に保ち、圧力を 1.0 × 10<sup>7</sup> Pa から 5.0 × 10<sup>7</sup> Pa にすると、<i>Z</i> は 0.80 から 1.20 に変わった。体積は何倍になるか。"],
 hints:["<i>P</i> = "+FR("<i>nRT</i>","<i>V</i>")+"。","<i>P</i> = "+FR("<i>nRT</i>","<i>V</i> − <i>nb</i>")+" − "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+"。","(2) の圧力を、(1) の圧力で割ればよい。","<i>V</i> = "+FR("<i>ZnRT</i>","<i>P</i>")+"。<i>n</i>、<i>T</i> は同じなので <i>V</i> は "+FR("<i>Z</i>","<i>P</i>")+" に比例する。"],
 ans:"(1) 5.0 × 10<sup>6</sup> Pa　(2) 4.0 × 10<sup>6</sup> Pa　(3) 0.80　(4) 0.30 倍",
 sol:["<b>(1)</b> <i>P</i> = "+FR("2.00 × 8.3 × 10<sup>3</sup> × 300","1.00")+" = 4.98 × 10<sup>6</sup> ≒ <b>5.0 × 10<sup>6</sup> Pa</b>",
  "<b>(2)</b> <i>V</i> − <i>nb</i> = 1.00 − 2.00 × 0.043 = 0.914 L、"+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+" = 3.6 × 10<sup>5</sup> × 4.00 = 1.44 × 10<sup>6</sup> Pa。<i>P</i> = "+FR("4.98 × 10<sup>6</sup>","0.914")+" − 1.44 × 10<sup>6</sup> = 5.45 × 10<sup>6</sup> − 1.44 × 10<sup>6</sup> ≒ <b>4.0 × 10<sup>6</sup> Pa</b>",
  "<b>(3)</b> <i>Z</i> = "+FR("<i>PV</i>","<i>nRT</i>")+" = "+FR("4.01 × 10<sup>6</sup>","4.98 × 10<sup>6</sup>")+" ≒ <b>0.80</b>",
  "<b>(4)</b> <i>V</i> は "+FR("<i>Z</i>","<i>P</i>")+" に比例する。"+FR("1.20 ÷ 5.0","0.80 ÷ 1.0")+" = "+FR("0.24","0.80")+" = <b>0.30 倍</b>"],
 vid:{sc:[
  SC("(1) 理想気体とみなす",[["P = nRT/V = 2.00 × 8.3×10³ × 300 / 1.00","まず、理想気体として、圧力を求めます。"],["P = 4.98×10⁶ ≒ 5.0×10⁶ Pa","理想気体なら、約5.0×10⁶ Paです。"]],"(1) 5.0×10⁶ Pa","(1)の答えは、5.0×10⁶ Paです。",function(ts){var o='';
   o+=G(ts[0],'<rect x="300" y="70" width="200" height="150" rx="8" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>')+TX(400,140,"2.00 mol",ts[0]+.3,20)+TX(400,170,"300 K ・ 1.00 L",ts[0]+.5,16);
   o+=NB(650,140,"理想 5.0×10⁶ Pa",ts[1],C.bl,18);return o;}),
  SC("(2) ファンデルワールスの式",[["V − nb = 1.00 − 2.00 × 0.043 = 0.914 L ・ an²/V² = 3.6×10⁵ × 4.00 = 1.44×10⁶","体積からは、分子自身の体積のぶんを引きます。圧力の補正は、a n² 割る V² で、1.44×10⁶ Paです。"],["P = 4.98×10⁶ / 0.914 − 1.44×10⁶ ≒ 4.0×10⁶ Pa","式を P について解くと、約4.0×10⁶ Paです。"]],"(2) 4.0×10⁶ Pa","(2)の答えは、4.0×10⁶ Paです。",function(ts){var o='';
   o+=vbx(70,62,280,130,10,8,"#5B9BE0",17,ts[0],ts[0]+1.2,ts[0]+2,ts[0]+2.8,ts[0]+4.3,["V − nb","nb"])+TX(210,218,"体積の補正:分子の体積を 引く",ts[0]+4.3,14,C.bl);
   o+=BX(440,80,300,56,"圧力の補正 + an²/V²",C.or,ts[0]+.4,17)+TX(590,166,"分子間力で 壁を押す力が弱まる",ts[0]+1,14,C.or);
   o+=NB(590,220,"P ≒ 4.0×10⁶ Pa",ts[1],C.rd,20);return o;}),
  SC("(3) Z を求める",[["Z = PV/nRT = 4.01×10⁶ × 1.00 / 4.98×10⁶","Zは、実際の圧力を、理想気体の圧力で割った値になります。"],["Z ≒ 0.80 → Z < 1:分子間力の影響が大きい","Zは約0.80で、1より小さいので、分子間力の影響が大きい状態です。"]],"(3) 0.80","(3)の答えは、0.80です。",function(ts){var o='',yb=225,h=function(v){return 150*v/5;};
   o+=GV(ts[0],RC(300,yb-h(5),70,h(5),C.bl,{op:.6}))+GV(ts[0]+.4,RC(430,yb-h(4),70,h(4),C.rd,{op:.85}))+TX(335,yb+18,"理想 5.0",ts[0],14)+TX(465,yb+18,"実在 4.0",ts[0]+.4,14);
   o+=NB(650,130,"Z = 0.80",ts[1],C.or,22);return o;}),
  SC("(4) 体積は何倍か",[["V = ZnRT/P → n・T 一定なら V は Z/P に比例","Zの式を、体積について解きます。物質量と温度が同じなら、体積は、Z 割る P に比例します。"],["Z/P: はじめ 0.80/1.0 = 0.80 → あと 1.20/5.0 = 0.24","それぞれの、Z 割る P を求めます。はじめは0.80、あとは0.24です。"],["0.24/0.80 = 0.30 倍(理想気体なら 0.20 倍)","比をとると、0.30倍です。圧力は5倍ですが、Zが大きくなるので、理想気体の0.20倍より、大きくなります。"]],"(4) 0.30 倍","(4)の答えは、0.30倍です。",function(ts){var o='',yb=225,h=function(v){return 150*v;};
   o+=GV(ts[0],RC(240,yb-h(1),70,h(1),C.bl,{op:.6}))+TX(275,yb+18,"1.0×10⁷ Pa",ts[0],13)+TX(275,yb-h(1)-8,"1",ts[0],15);
   o+=GV(ts[1],RC(380,yb-h(.3),70,h(.3),C.rd,{op:.85}))+TX(415,yb+18,"5.0×10⁷ Pa",ts[1],13)+TX(415,yb-h(.3)-8,"0.30",ts[1]+.2,15,C.rd);
   o+=GV(ts[1]+.6,RC(500,yb-h(.2),70,h(.2),C.gy,{op:.5}))+TX(535,yb+18,"理想なら",ts[1]+.6,13)+TX(535,yb-h(.2)-8,"0.20",ts[1]+.8,15,C.gy);return o;})
 ]}},
{t:"挑戦3 実在気体の補正の大きさ",
 q:"実在気体を冷やしたり圧縮したりすると、液体や固体に変わる。これは、実在気体では分子間力がはたらき、分子自身に体積があるためで、実在気体にはファンデルワールスの状態方程式 (<i>P</i> + "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+")(<i>V</i> − <i>nb</i>) = <i>nRT</i> が使われる。<i>a</i> は分子間力の大きさを、<i>b</i> は分子自身の体積を表す定数である。窒素とアンモニアの値は表のとおり。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol) とする。"+
  '<table style="margin:10px auto;border-collapse:collapse;font-size:14px"><tr><th style="border:1px solid currentColor;padding:4px 12px">分子</th><th style="border:1px solid currentColor;padding:4px 12px"><i>a</i> 〔Pa·L<sup>2</sup>/mol<sup>2</sup>〕</th><th style="border:1px solid currentColor;padding:4px 12px"><i>b</i> 〔L/mol〕</th></tr><tr><td style="border:1px solid currentColor;padding:4px 12px">窒素 N<sub>2</sub></td><td style="border:1px solid currentColor;padding:4px 12px">1.37 × 10<sup>5</sup></td><td style="border:1px solid currentColor;padding:4px 12px">3.87 × 10<sup>−2</sup></td></tr><tr><td style="border:1px solid currentColor;padding:4px 12px">アンモニア NH<sub>3</sub></td><td style="border:1px solid currentColor;padding:4px 12px">4.23 × 10<sup>5</sup></td><td style="border:1px solid currentColor;padding:4px 12px">3.71 × 10<sup>−2</sup></td></tr></table>',
 sub:["次の文の(ア)〜(オ)に「大きく」「小さく」のどちらかを入れよ。<br>理想気体では、圧力一定で温度を(ア)していくと、体積は限りなく 0 に近づく。実在気体では、圧力一定で温度を(イ)すると分子間力の影響が強くなり、体積は理想気体より(ウ)なる。また、温度一定で圧力を(エ)すると分子自身の体積の影響が大きくなり、体積は理想気体より(オ)なる。",
  "実在気体を理想気体とみなして扱えるのは、どのような温度・圧力のときか。",
  "理想気体 2.00 mol を、47 ℃ で 2.00 L に圧縮するのに必要な圧力は何 Pa か。",
  "窒素とアンモニア 2.00 mol を、47 ℃ で 2.00 L に圧縮したとき、分子自身の体積の補正 <i>nb</i> はそれぞれ何 mL か。",
  "(4) の補正が無視できるとすると、2.00 mol を 47 ℃ で 2.00 L に圧縮するのに必要な圧力は、理想気体の場合 (3) の何 % か。窒素とアンモニアについてそれぞれ求めよ。"],
 hints:["理想気体は分子の体積がないので、温度を下げ続けると体積は 0 に近づく。実在気体では、分子間力は体積を小さくし、分子の体積は体積を大きくする。","分子間力が効きにくいのは分子の運動が激しいとき、分子の体積が無視できるのは分子どうしが離れているとき。","<i>P</i> = "+FR("<i>nRT</i>","<i>V</i>")+"。47 ℃ = 320 K。","<i>nb</i> = 2.00 × <i>b</i>。1 L = 1000 mL。","<i>V</i> − <i>nb</i> ≒ <i>V</i> とすると <i>P</i> = "+FR("<i>nRT</i>","<i>V</i>")+" − "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+"。<i>n</i> = <i>V</i> の数値が同じなので "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+" = <i>a</i>。"],
 ans:"(1) ア 小さく　イ 小さく　ウ 小さく　エ 大きく　オ 大きく　(2) 高温・低圧　(3) 2.7 × 10<sup>6</sup> Pa　(4) 窒素 77 mL、アンモニア 74 mL　(5) 窒素 95 %、アンモニア 84 %",
 sol:["<b>(1)</b> 理想気体は分子の体積がないので、温度を<b>小さく</b>すると体積は 0 に近づく。実在気体は低温で分子間力が効き、体積は理想気体より<b>小さく</b>なる。高圧では分子自身の体積が効き、体積は理想気体より<b>大きく</b>なる。",
  "<b>(2)</b> 高温では分子の運動が激しく分子間力が効きにくい。低圧では分子どうしが離れ、分子の体積が無視できる。よって<b>高温・低圧</b>。",
  "<b>(3)</b> <i>P</i> = "+FR("2.00 × 8.3 × 10<sup>3</sup> × 320","2.00")+" = 2.656 × 10<sup>6</sup> ≒ <b>2.7 × 10<sup>6</sup> Pa</b>",
  "<b>(4)</b> 窒素 2.00 × 3.87 × 10<sup>−2</sup> = 7.74 × 10<sup>−2</sup> L ≒ <b>77 mL</b>、アンモニア 2.00 × 3.71 × 10<sup>−2</sup> = 7.42 × 10<sup>−2</sup> L ≒ <b>74 mL</b>。どちらも 2.00 L の 4 % 程度で、差は小さい。",
  "<b>(5)</b> "+FR("<i>an</i><sup>2</sup>","<i>V</i><sup>2</sup>")+" = <i>a</i> × "+FR("2.00<sup>2</sup>","2.00<sup>2</sup>")+" = <i>a</i>。窒素 "+FR("2.656 × 10<sup>6</sup> − 1.37 × 10<sup>5</sup>","2.656 × 10<sup>6</sup>")+" × 100 ≒ <b>95 %</b>、アンモニア "+FR("2.656 × 10<sup>6</sup> − 4.23 × 10<sup>5</sup>","2.656 × 10<sup>6</sup>")+" × 100 ≒ <b>84 %</b>。アンモニアは分子間力(水素結合)が強く、理想気体からのずれが大きい。"],
 vid:{sc:[
  SC("(1) 温度・圧力と体積のずれ",[["理想気体:P 一定で T を 小さく → V は 0 に近づく(ア)","理想気体は、分子の体積がないので、温度を下げ続けると、体積は0に近づきます。"],["実在気体:低温 → 分子間力 → V は 理想より 小さく(イ・ウ)","実在気体は、温度を下げると、分子間力の影響が強くなり、体積は理想気体より小さくなります。"],["高圧 → 分子自身の体積 → V は 理想より 大きく(エ・オ)","圧力を大きくすると、分子自身の体積が効いて、体積は理想気体より大きくなります。"]],"(1) ア〜ウ 小さく ・ エ・オ 大きく","(1)は、アからウが小さく、エとオが大きく、です。",function(ts){var o='',x0=120,y0=220,X=function(t){return x0+t*1.2;},Y=function(v){return y0-v*1.5;};
   o+=LN(x0,y0,x0+380,y0,ts[0],"var(--ink)",2)+LN(x0,y0,x0,60,ts[0],"var(--ink)",2)+TX(x0+392,y0+5,"T",ts[0],15,"var(--ink)","start")+TX(x0-6,56,"V",ts[0],15,"var(--ink)","end")+TX(x0-6,y0+18,"0",ts[0],13,"var(--muted)","end");
   o+=G(ts[0]+.3,'<path d="M'+X(0)+' '+Y(0)+' L'+X(300)+' '+Y(100)+'" style="stroke:'+C.bl+';stroke-width:3;stroke-dasharray:7 5"/>')+TX(X(300)+8,Y(100),"理想気体",ts[0]+.5,14,C.bl,"start");
   var d="";for(var t=300;t>=130;t-=5){var v=t/3*(1-0.55*Math.pow((300-t)/170,1.6));d+=(t===300?"M":"L")+X(t).toFixed(1)+" "+Y(v).toFixed(1);}
   o+=G(ts[1],'<path d="'+d+'" style="fill:none;stroke:'+C.rd+';stroke-width:3.2"/>')+G(ts[1]+.3,'<path d="M'+X(130)+' '+Y(130/3*0.45).toFixed(1)+' V'+(y0-6)+'" style="stroke:'+C.rd+';stroke-width:2.4;stroke-dasharray:4 4"/>')+TX(X(130)+8,y0-12,"液体になる",ts[1]+.4,13,C.rd,"start")+TX(X(235),165,"実在気体",ts[1]+.2,14,C.rd,"start");
   o+=NB(660,110,"低温:V 小さく",ts[1]+.6,C.rd,16)+NB(660,170,"高圧:V 大きく",ts[2],C.or,16);return o;}),
  SC("(2) 理想気体とみなせる条件",[["高温 → 分子の運動が激しい → 分子間力が効きにくい","温度が高いと、分子は激しく動くので、分子間力の影響が小さくなります。"],["低圧 → 分子どうしが離れる → 分子の体積が無視できる","圧力が低いと、分子どうしが離れているので、分子自身の体積は、無視できます。"]],"(2) 高温・低圧","(2)の答えは、高温・低圧です。",function(ts){var o='';
   o+=BX(80,80,280,60,"高温:分子間力が効かない",C.rd,ts[0],17)+BX(440,80,280,60,"低圧:分子の体積が無視できる",C.bl,ts[1],17);
   o+=NB(400,200,"高温・低圧 → 理想気体に近い",ts[1]+.8,C.or,20);return o;}),
  SC("(3) 理想気体の圧力",[["T = 47 + 273 = 320 K ・ P = nRT/V","温度を絶対温度に直し、状態方程式で圧力を求めます。"],["P = 2.00 × 8.3×10³ × 320 / 2.00 ≒ 2.7×10⁶ Pa","理想気体なら、約2.7×10⁶ Paです。"]],"(3) 2.7×10⁶ Pa","(3)の答えは、2.7×10⁶ Paです。",function(ts){var o='';
   o+=G(ts[0],'<rect x="300" y="70" width="200" height="150" rx="8" style="fill:#EAF3FA;fill-opacity:.55;stroke:var(--ink);stroke-width:3"/>')+TX(400,140,"2.00 mol",ts[0]+.3,20)+TX(400,170,"320 K ・ 2.00 L",ts[0]+.5,16);
   o+=NB(660,140,"2.7×10⁶ Pa",ts[1],C.bl,20);return o;}),
  SC("(4) 体積の補正 nb",[["N₂: nb = 2.00 × 3.87×10⁻² = 7.74×10⁻² L ≒ 77 mL","窒素は、2.00 かける 3.87×10⁻² で、約77 mLです。"],["NH₃: nb = 2.00 × 3.71×10⁻² = 7.42×10⁻² L ≒ 74 mL","アンモニアは、約74 mLです。どちらも、2.00 Lの4 %ほどで、差は小さいです。"]],"(4) N₂ 77 mL ・ NH₃ 74 mL","(4)の答えは、窒素が77 mL、アンモニアが74 mLです。",function(ts){var o='';
   o+=vbx(60,62,300,150,10,8,"#5B9BE0",29,ts[0],ts[0]+1.2,ts[0]+2,ts[0]+2.8,ts[0]+4.3,["V − nb","nb"])+TX(210,236,"容器 2000 mL から 分子の体積を 引く",ts[0]+4.3,13,C.bl);
   o+=TX(570,110,"N₂  nb ≒ 77 mL",ts[0]+4.5,20,C.bl)+TX(570,150,"NH₃ nb ≒ 74 mL",ts[1],20,C.or)+TX(570,192,"どちらも 容器の 約 4 %",ts[1]+.6,15,"var(--ink)");return o;}),
  SC("(5) 必要な圧力の割合",[["V − nb ≒ V ・ P = nRT/V − an²/V² ・ an²/V² = a × (2.00/2.00)² = a","体積の補正を無視すると、必要な圧力は、理想気体の圧力から、aを引いた値になります。"],["N₂: (2.656×10⁶ − 1.37×10⁵) / 2.656×10⁶ ≒ 0.95 → 95 %","窒素は、理想気体の約95 %です。"],["NH₃: (2.656×10⁶ − 4.23×10⁵) / 2.656×10⁶ ≒ 0.84 → 84 %","アンモニアは、約84 %です。分子間力が強いので、理想気体からのずれが大きくなります。"]],"(5) N₂ 95 % ・ NH₃ 84 %","(5)の答えは、窒素が95 %、アンモニアが84 %です。",function(ts){var o='',yb=220,h=function(v){return v*1.5;};
   o+=GV(ts[0],RC(220,yb-h(100),90,h(100),C.gy,{op:.5}))+TX(265,yb+18,"理想 100 %",ts[0],13);
   o+=GV(ts[1],RC(380,yb-h(95),90,h(95),C.bl,{op:.85}))+TX(425,yb+18,"N₂",ts[1],14)+TX(425,yb-h(95)-8,"95 %",ts[1]+.3,15,C.bl);
   o+=GV(ts[2],RC(540,yb-h(84),90,h(84),C.or,{op:.85}))+TX(585,yb+18,"NH₃",ts[2],14)+TX(585,yb-h(84)-8,"84 %",ts[2]+.3,15,C.or);return o;})
 ]}}
];
/* ===== 理論化学 挑戦問題 第3弾(第1・6・7・8・10・14・20回)キーは "riron:回" ===== */
/* 入試問題のテーマを参考にした類題 */
CHAL["riron:1"]=[
{t:"挑戦1 ボイル・シャルルの法則",
 q:"シリンダーに閉じこめた気体がある。27 ℃、1.0 × 10<sup>5</sup> Pa で、体積は 3.0 L であった。気体は理想気体とする。",
 sub:["温度を 27 ℃ に保ったまま、圧力を 2.0 × 10<sup>5</sup> Pa にすると、体積は何 L か。","圧力を 1.0 × 10<sup>5</sup> Pa に保ったまま、温度を 127 ℃ にすると、体積は何 L か。","温度を 87 ℃、圧力を 1.5 × 10<sup>5</sup> Pa にすると、体積は何 L か。","圧力一定で、0 ℃ の気体の体積を 2 倍にするには、何 ℃ にすればよいか。"],
 hints:["温度が一定なら、圧力と体積の積は一定(ボイルの法則)。","圧力が一定なら、体積は絶対温度に比例する(シャルルの法則)。絶対温度 = セルシウス温度 + 273。","<i>P</i><sub>1</sub><i>V</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>P</i><sub>2</sub><i>V</i><sub>2</sub>/<i>T</i><sub>2</sub>。温度は絶対温度にする。","体積を 2 倍にするには、絶対温度を 2 倍にする。"],
 ans:"(1) 1.5 L　(2) 4.0 L　(3) 2.4 L　(4) 273 ℃",
 sol:["<b>(1)</b> <i>P</i><sub>1</sub><i>V</i><sub>1</sub> = <i>P</i><sub>2</sub><i>V</i><sub>2</sub> より、<i>V</i><sub>2</sub> = "+FR("1.0 × 10<sup>5</sup> × 3.0","2.0 × 10<sup>5</sup>")+" = <b>1.5 L</b>","<b>(2)</b> <i>T</i><sub>1</sub> = 300 K、<i>T</i><sub>2</sub> = 400 K。"+FR("3.0","300")+" = "+FR("<i>V</i><sub>2</sub>","400")+" より <i>V</i><sub>2</sub> = <b>4.0 L</b>","<b>(3)</b> <i>T</i><sub>2</sub> = 360 K。"+FR("1.0 × 10<sup>5</sup> × 3.0","300")+" = "+FR("1.5 × 10<sup>5</sup> × <i>V</i><sub>2</sub>","360")+" より <i>V</i><sub>2</sub> = <b>2.4 L</b>","<b>(4)</b> 0 ℃ = 273 K。体積を 2 倍にするには、273 × 2 = 546 K。546 − 273 = <b>273 ℃</b>"],
 vid:{sc:[
  SC("(1) 圧力を変える",[["PV = 一定 ・ 1.0×10⁵ × 3.0 = 2.0×10⁵ × V","温度が一定なので、圧力と体積の積は変わりません。"],["V = 1.0×10⁵ × 3.0 ÷ 2.0×10⁵ = 1.5 L","圧力が2倍になったので、体積は半分の、1.5 Lです。"]],"(1) 1.5 L","(1)の答えは、1.5 Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[3.0,1.5],["1.0×10⁵ Pa","2.0×10⁵ Pa"],40,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+" L";},16);
   o+=NB(620,130,"PV = 一定",ts[1],C.or,22);return o;}),
  SC("(2) 温度を変える",[["V ÷ T = 一定 ・ T₁ = 27 + 273 = 300 K ・ T₂ = 127 + 273 = 400 K","シャルルの法則は、絶対温度で使います。27 ℃は300 K、127 ℃は400 Kです。"],["3.0 ÷ 300 = V ÷ 400 → V = 4.0 L","絶対温度が4/3倍になるので、体積も4/3倍の、4.0 Lです。"]],"(2) 4.0 L","(2)の答えは、4.0 Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[3.0,4.0],["300 K","400 K"],38,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+" L";},16);
   o+=NB(620,130,"V ∝ T",ts[1],C.or,22);return o;}),
  SC("(3) 圧力と温度を変える",[["P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂ ・ T₂ = 87 + 273 = 360 K","ボイル・シャルルの法則です。87 ℃は360 Kです。"],["1.0×10⁵ × 3.0 ÷ 300 = 1.5×10⁵ × V ÷ 360 → V = 2.4 L","式を解くと、体積は2.4 Lです。"]],"(3) 2.4 L","(3)の答えは、2.4 Lです。",function(ts){var o='';
   o+=BARS(110,170,90,214,[3.0,2.0,2.4],["もとの状態","圧力だけ 1.5 倍","さらに 360 K"],38,ts[0],[C.bl,C.tl,C.rd],function(x){return x.toFixed(1)+" L";},16);
   o+=NB(660,130,"V = 2.4 L",ts[1],C.or,22);return o;}),
  SC("(4) 体積を 2 倍にする温度",[["V ÷ T = 一定 ・ 0 ℃ = 273 K ・ V が 2 倍 → T も 2 倍 = 546 K","圧力一定では、体積は絶対温度に比例します。体積を2倍にするには、絶対温度も2倍にします。"],["546 K − 273 = 273 ℃","絶対温度から273をひいて、セルシウス温度に直します。"]],"(4) 273 ℃","(4)の答えは、273 ℃です。",function(ts){var o='';
   o+=BARS(200,200,90,214,[1,2],["273 K (0 ℃)","546 K (273 ℃)"],70,ts[0],[C.bl,C.rd],function(x){return x+" 倍";},16);
   o+=NB(620,130,"体積 2 倍",ts[1],C.or,22);return o;})
 ]}}
];
CHAL["riron:6"]=[
{t:"挑戦1 体心立方格子の鉄",
 q:"鉄は、常温で体心立方格子の結晶をつくる。単位格子の 1 辺は 2.9 × 10<sup>−8</sup> cm、鉄の原子量は 56、アボガドロ定数は 6.0 × 10<sup>23</sup> /mol とする。√3 = 1.73、π = 3.14 とする。",
 sub:["単位格子に含まれる鉄原子の数は何個か。","鉄原子の半径は何 cm か。","鉄の密度は何 g/cm<sup>3</sup> か。","充填率は何 % か。"],
 hints:["頂点の原子は 1/8 個分、中心の原子は 1 個分。","体心立方格子では、体対角線の方向に原子が接している。体対角線の長さは √3<i>a</i>。","密度 = 単位格子の質量 ÷ 単位格子の体積。","充填率 = 原子が占める体積 ÷ 単位格子の体積。"],
 ans:"(1) 2 個　(2) 1.3 × 10<sup>−8</sup> cm　(3) 7.7 g/cm<sup>3</sup>　(4) 68 %",
 sol:["<b>(1)</b> 頂点 8 × "+FR("1","8")+" = 1 個、中心 1 個。合計 <b>2 個</b>","<b>(2)</b> 体対角線 √3<i>a</i> = 4<i>r</i> より <i>r</i> = "+FR("√3<i>a</i>","4")+" = "+FR("1.73 × 2.9 × 10<sup>−8</sup>","4")+" ≒ <b>1.3 × 10<sup>−8</sup> cm</b>","<b>(3)</b> 質量 = "+FR("2 × 56","6.0 × 10<sup>23</sup>")+" ≒ 1.87 × 10<sup>−22</sup> g。体積 = (2.9 × 10<sup>−8</sup>)<sup>3</sup> ≒ 2.44 × 10<sup>−23</sup> cm<sup>3</sup>。密度 ≒ <b>7.7 g/cm<sup>3</sup></b>","<b>(4)</b> 充填率 = "+FR("2 × "+"(4/3)π<i>r</i><sup>3</sup>","<i>a</i><sup>3</sup>")+" = "+FR("√3π","8")+" ≒ <b>68 %</b>"],
 vid:{sc:[
  SC("(1) 単位格子中の原子の数",[["頂点: 8 × 1/8 = 1 個","立方体の8つの頂点の原子は、それぞれ、1/8個分です。"],["中心: 1 個 → 合計 1 + 1 = 2 個","中心の原子は、まるごと1個です。合計2個です。"]],"(1) 2 個","(1)の答えは、2個です。",function(ts){var o='',x0=90,y0=110,s=110,dx=50,dy=-45;
   o+=CUBE(x0,y0,s,dx,dy,ts[0]);o+=PTS(CORN(x0,y0,s,dx,dy),C.tl,ts[0]+.3,.12,6);o+=DT(x0+s/2+dx/2,y0+s/2+dy/2,C.or,ts[1]+.3,8);
   o+=NB(450,110,"頂点 8 × 1/8 = 1",ts[0]+1.5,C.tl,20)+NB(450,170,"中心 1",ts[1]+1.5,C.or,20);return o;}),
  SC("(2) 原子の半径",[["体対角線: √3 a = 4r (原子が接している)","体心立方格子では、体対角線の方向に、原子が一列に接しています。長さは、半径4個分です。"],["r = √3 a ÷ 4 = 1.73 × 2.9×10⁻⁸ ÷ 4 ≒ 1.3×10⁻⁸ cm","式に代入すると、半径は、約1.3×10⁻⁸ cmです。"]],"(2) 1.3×10⁻⁸ cm","(2)の答えは、1.3×10⁻⁸ cmです。",function(ts){var o='';
   o+=CI(180,120,36,C.tl,ts[0])+CI(252,120,36,C.or,ts[0]+.3)+CI(324,120,36,C.tl,ts[0]+.6);
   o+=LN(180,178,324,178,ts[0]+.9,C.rd,4)+TX(252,205,"体対角線 √3 a = 4r",ts[0]+1,15,C.rd);
   o+=NB(580,130,"r = √3a ÷ 4",ts[1],C.or,22);return o;}),
  SC("(3) 密度",[["質量 = 2 × 56 ÷ 6.0×10²³ ≒ 1.87×10⁻²² g","単位格子には、原子が2個です。2個分の質量を、アボガドロ定数でわって求めます。"],["体積 = (2.9×10⁻⁸)³ ≒ 2.44×10⁻²³ cm³","1辺を3乗して、単位格子の体積を求めます。"],["密度 = 1.87×10⁻²² ÷ 2.44×10⁻²³ ≒ 7.7 g/cm³","質量を体積でわって、7.7 g/cm³です。"]],"(3) 7.7 g/cm³","(3)の答えは、7.7 g/cm³です。",function(ts){var o='';
   o+=BX(60,70,300,46,"質量 1.87×10⁻²² g",C.bl,ts[0],18)+BX(60,130,300,46,"体積 2.44×10⁻²³ cm³",C.tl,ts[1],18)+TX(400,152,"÷",ts[2],30)+NB(560,125,"7.7 g/cm³",ts[2]+.4,C.or,26);return o;}),
  SC("(4) 充填率",[["原子の体積 = 2 × (4/3)πr³ ・ 単位格子の体積 = a³","単位格子の中で、原子が占める体積と、単位格子全体の体積を比べます。"],["充填率 = 2 × (4/3)πr³ ÷ a³ = √3π ÷ 8 ≒ 0.68 → 68 %","r = √3a/4 を代入すると、aが消えて、√3π ÷ 8になります。約68 %です。"]],"(4) 68 %","(4)の答えは、68 %です。",function(ts){var o='';
   o+=GV(ts[0],RC(150,70+150*.32,150,150*.68,C.bl,{op:.85}))+G(ts[0],'<rect x="150" y="70" width="150" height="150" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
   o+=TX(330,170,"原子 68 %",ts[0]+.5,18,C.bl,"start")+TX(330,108,"すき間 32 %",ts[0]+.8,18,C.gy,"start")+NB(600,130,"充填率 68 %",ts[1],C.or,24);return o;})
 ]}}
];
CHAL["riron:7"]=[
{t:"挑戦1 塩化セシウムの結晶",
 q:"塩化セシウム CsCl の結晶は、Cl<sup>−</sup> が立方体の 8 つの頂点に、Cs<sup>+</sup> が中心にある単位格子をもつ。単位格子の 1 辺は 4.1 × 10<sup>−8</sup> cm、CsCl の式量は 168.5、アボガドロ定数は 6.0 × 10<sup>23</sup> /mol とする。√3 = 1.73 とする。",
 sub:["単位格子に含まれる Cs<sup>+</sup> と Cl<sup>−</sup> は、それぞれ何個か。","1 個の Cs<sup>+</sup> に最も近い Cl<sup>−</sup> は何個か。","Cs<sup>+</sup> と Cl<sup>−</sup> の最短距離は何 cm か。","CsCl の結晶の密度は何 g/cm<sup>3</sup> か。"],
 hints:["頂点は 1/8 個分、中心は 1 個分。","中心の Cs<sup>+</sup> から、8 つの頂点までの距離はすべて等しい。","中心から頂点までの距離は、体対角線の半分。体対角線の長さは √3<i>a</i>。","単位格子に CsCl が何組入っているかを考える。"],
 ans:"(1) どちらも 1 個　(2) 8 個　(3) 3.5 × 10<sup>−8</sup> cm　(4) 4.1 g/cm<sup>3</sup>",
 sol:["<b>(1)</b> Cl<sup>−</sup>: 8 × "+FR("1","8")+" = 1 個。Cs<sup>+</sup>: 中心の 1 個。<b>どちらも 1 個</b>","<b>(2)</b> 中心の Cs<sup>+</sup> は、8 つの頂点の Cl<sup>−</sup> と接する。<b>8 個</b>","<b>(3)</b> "+FR("√3<i>a</i>","2")+" = "+FR("1.73 × 4.1 × 10<sup>−8</sup>","2")+" ≒ <b>3.5 × 10<sup>−8</sup> cm</b>","<b>(4)</b> 質量 = "+FR("168.5","6.0 × 10<sup>23</sup>")+" ≒ 2.8 × 10<sup>−22</sup> g。体積 = (4.1 × 10<sup>−8</sup>)<sup>3</sup> ≒ 6.9 × 10<sup>−23</sup> cm<sup>3</sup>。密度 ≒ <b>4.1 g/cm<sup>3</sup></b>"],
 vid:{sc:[
  SC("(1)(2) イオンの数と配位数",[["Cl⁻: 頂点 8 × 1/8 = 1 個 ・ Cs⁺: 中心 1 個","頂点の1/8個が8つで1個、中心にまるごと1個です。"],["Cs⁺ のまわりの Cl⁻ = 8 個 (配位数 8)","中心のCs⁺は、8つの頂点のCl⁻と接しています。"]],"(1) 各 1 個 ・ (2) 8 個","(1)と(2)の答えです。",function(ts){var o='',x0=90,y0=110,s=110,dx=50,dy=-45,cx=x0+s/2+dx/2,cy=y0+s/2+dy/2,P=CORN(x0,y0,s,dx,dy),i;
   o+=CUBE(x0,y0,s,dx,dy,ts[0]);o+=PTS(P,C.tl,ts[0]+.3,.12,6);o+=DT(cx,cy,C.or,ts[0]+1.4,9);
   for(i=0;i<P.length;i++)o+=LN(cx,cy,P[i][0],P[i][1],ts[1]+i*.1,C.rd,2);
   o+=TX(330,80,"● Cl⁻",ts[0]+.3,15,C.tl,"start")+TX(330,104,"● Cs⁺",ts[0]+1.4,15,C.or,"start")+NB(470,170,"Cl⁻ 1 個 ・ Cs⁺ 1 個",ts[0]+2,C.tl,18)+NB(470,215,"配位数 8",ts[1]+1.2,C.rd,20);return o;}),
  SC("(3) 最短距離",[["体対角線 = √3 a ・ Cs⁺ と Cl⁻ の距離は、その半分","Cs⁺は立方体の中心、Cl⁻は頂点にあります。その距離は、体対角線の半分です。"],["d = √3 a ÷ 2 = 1.73 × 4.1×10⁻⁸ ÷ 2 ≒ 3.5×10⁻⁸ cm","式に代入すると、約3.5×10⁻⁸ cmです。"]],"(3) 3.5×10⁻⁸ cm","(3)の答えは、3.5×10⁻⁸ cmです。",function(ts){var o='',x0=90,y0=110,s=110,dx=50,dy=-45,cx=x0+s/2+dx/2,cy=y0+s/2+dy/2,P=CORN(x0,y0,s,dx,dy);
   o+=CUBE(x0,y0,s,dx,dy,ts[0]);o+=DT(P[0][0],P[0][1],C.tl,ts[0]+.2,7)+DT(P[7][0],P[7][1],C.tl,ts[0]+.2,7)+DT(cx,cy,C.or,ts[0]+.4,9);
   o+=LN(P[0][0],P[0][1],P[7][0],P[7][1],ts[0]+.8,C.rd,2.5,true)+LN(P[0][0],P[0][1],cx,cy,ts[1],C.rd,5);
   o+=TX(420,110,"体対角線 √3 a",ts[0]+.8,16,C.rd,"start")+NB(540,180,"d = √3a ÷ 2",ts[1]+.4,C.or,22);return o;}),
  SC("(4) 密度",[["質量 = 168.5 ÷ 6.0×10²³ ≒ 2.8×10⁻²² g","単位格子には、CsClが1組です。式量をアボガドロ定数でわって、質量を求めます。"],["体積 = (4.1×10⁻⁸)³ ≒ 6.9×10⁻²³ cm³","1辺を3乗します。"],["密度 = 2.8×10⁻²² ÷ 6.9×10⁻²³ ≒ 4.1 g/cm³","質量を体積でわって、約4.1 g/cm³です。"]],"(4) 4.1 g/cm³","(4)の答えは、4.1 g/cm³です。",function(ts){var o='';
   o+=BX(60,70,300,46,"質量 2.8×10⁻²² g",C.bl,ts[0],18)+BX(60,130,300,46,"体積 6.9×10⁻²³ cm³",C.tl,ts[1],18)+TX(400,152,"÷",ts[2],30)+NB(560,125,"4.1 g/cm³",ts[2]+.4,C.or,26);return o;})
 ]}}
];
CHAL["riron:8"]=[
{t:"挑戦1 溶解度と結晶の析出",
 q:"硝酸カリウム KNO<sub>3</sub> の溶解度は、水 100 g に対して、80 ℃ で 170 g、40 ℃ で 64 g である。",
 sub:["80 ℃ の飽和水溶液 270 g に溶けている KNO<sub>3</sub> は何 g か。","(1) の水溶液を 40 ℃ に冷やすと、何 g の結晶が出るか。","80 ℃ の飽和水溶液 270 g から、80 ℃ に保ったまま水を 50 g 蒸発させると、何 g の結晶が出るか。","(3) のあと、水溶液を 40 ℃ に冷やすと、さらに何 g の結晶が出るか。"],
 hints:["飽和水溶液 = 水 100 g + 溶質 170 g = 270 g。","40 ℃ で水 100 g に溶けるのは 64 g。残りが結晶。","蒸発した水 50 g に溶けていた溶質が、結晶になる。","蒸発後の水は 50 g。40 ℃ で水 50 g に溶ける量を求める。"],
 ans:"(1) 170 g　(2) 106 g　(3) 85 g　(4) 53 g",
 sol:["<b>(1)</b> 270 g = 水 100 g + 溶質 170 g。溶質は <b>170 g</b>","<b>(2)</b> 40 ℃ で水 100 g に溶けるのは 64 g。170 − 64 = <b>106 g</b>","<b>(3)</b> "+FR("170","100")+" = "+FR("<i>x</i>","50")+" より <i>x</i> = <b>85 g</b>","<b>(4)</b> 蒸発後は、水 50 g に溶質 85 g。40 ℃ で水 50 g に溶けるのは 64 × "+FR("50","100")+" = 32 g。85 − 32 = <b>53 g</b>"],
 vid:{sc:[
  SC("(1)(2) 冷却で出る結晶",[["溶液 270 g = 水 100 g + 溶質 170 g → 溶質 170 g","80 ℃の溶解度は、水100 gに170 gです。飽和溶液は、水100 gと溶質170 gで、270 gです。"],["40 ℃: 水 100 g に 64 g まで → 結晶 = 170 − 64 = 106 g","40 ℃では、水100 gに、64 gしか溶けません。残りの106 gが結晶になります。"]],"(1) 170 g ・ (2) 106 g","(1)と(2)の答えです。",function(ts){var o='';
   o+=BARS(110,160,90,214,[170,64,106],["80 ℃ で溶解","40 ℃ で溶解","結晶"],.62,ts[0],[C.bl,C.tl,C.rd],function(x){return x+" g";},16);
   o+=NB(660,130,"結晶 106 g",ts[1],C.rd,22);return o;}),
  SC("(3) 蒸発で出る結晶",[["80 ℃ の基準: 水 100 g に 170 g ・ 蒸発した水 50 g に溶けていた分が結晶になる","水が減った分に、溶けていた溶質が、結晶になります。"],["170 ÷ 100 = x ÷ 50 → x = 85 g","水50 gに溶ける量は、85 gです。これが結晶です。"]],"(3) 85 g","(3)の答えは、85 gです。",function(ts){var o='';
   o+=BX(40,70,170,48,"水 100 g",C.bl,ts[0],18)+AR(220,94,310,94,ts[0]+.4)+TX(265,80,"蒸発 50 g",ts[0]+.4,14,C.or)+BX(320,70,170,48,"水 50 g",C.bl,ts[0]+.8,18);
   o+=BX(40,140,170,48,"溶質 170 g",C.or,ts[1],18)+AR(220,164,310,164,ts[1]+.4)+TX(265,150,"85 g 出る",ts[1]+.4,14,C.rd)+BX(320,140,170,48,"溶質 85 g",C.or,ts[1]+.8,18);
   o+=NB(650,130,"結晶 85 g",ts[1]+1.2,C.rd,22);return o;}),
  SC("(4) さらに冷却",[["蒸発後: 水 50 g に 溶質 85 g が溶けている (80 ℃)","蒸発後の溶液は、水50 gに溶質85 gの、飽和水溶液です。"],["40 ℃: 水 50 g に溶けるのは 64 × 50 ÷ 100 = 32 g → 結晶 = 85 − 32 = 53 g","40 ℃で水50 gに溶けるのは、32 gです。残りの53 gが結晶になります。"]],"(4) 53 g","(4)の答えは、53 gです。",function(ts){var o='';
   o+=BARS(110,160,90,214,[85,32,53],["80 ℃ で溶解","40 ℃ で溶解","結晶"],1.3,ts[0],[C.bl,C.tl,C.rd],function(x){return x+" g";},16);
   o+=NB(660,130,"さらに 53 g",ts[1],C.rd,22);return o;})
 ]}}
];
CHAL["riron:10"]=[
{t:"挑戦1 浸透圧とコロイド",
 q:"半透膜で仕切られた U 字管の片側に水溶液、もう片側に純水を入れ、27 ℃ に保つ。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol)、グルコースの分子量は 180、NaCl の式量は 58.5 とする。",
 sub:["グルコース 3.6 g を水に溶かして 500 mL にした水溶液の、モル濃度は何 mol/L か。","この水溶液の浸透圧は何 Pa か。","NaCl 1.17 g を水に溶かして 500 mL にした水溶液(完全に電離するとする)の浸透圧は何 Pa か。","水酸化鉄(Ⅲ)のコロイド溶液に、少量の電解質を加えると沈殿した。この現象を何というか。また、NaCl と Na<sub>2</sub>SO<sub>4</sub> のうち、より少量で沈殿させるのはどちらか。"],
 hints:["モル濃度 = 物質量 ÷ 溶液の体積 [L]。","Π = <i>cRT</i>。<i>T</i> = 300 K。","電解質は電離して、溶質粒子の物質量が増える。NaCl → Na<sup>+</sup> + Cl<sup>−</sup>。","水酸化鉄(Ⅲ)のコロイド粒子は正に帯電している。反対の電荷をもつ、価数の大きいイオンほど効果が大きい。"],
 ans:"(1) 0.040 mol/L　(2) 1.0 × 10<sup>5</sup> Pa　(3) 2.0 × 10<sup>5</sup> Pa　(4) 凝析、Na<sub>2</sub>SO<sub>4</sub>",
 sol:["<b>(1)</b> 3.6 ÷ 180 = 0.020 mol。<i>c</i> = 0.020 ÷ 0.500 = <b>0.040 mol/L</b>","<b>(2)</b> Π = <i>cRT</i> = 0.040 × 8.3 × 10<sup>3</sup> × 300 ≒ <b>1.0 × 10<sup>5</sup> Pa</b>","<b>(3)</b> NaCl 1.17 g = 0.020 mol。粒子は 0.040 mol で、<i>c</i> = 0.080 mol/L。Π = 0.080 × 8.3 × 10<sup>3</sup> × 300 ≒ <b>2.0 × 10<sup>5</sup> Pa</b>","<b>(4)</b> 疎水コロイドが、少量の電解質で沈殿する現象を<b>凝析</b>という。正に帯電したコロイド粒子には、価数の大きい陰イオン SO<sub>4</sub><sup>2−</sup> が有効なので、<b>Na<sub>2</sub>SO<sub>4</sub></b>"],
 vid:{sc:[
  SC("(1)(2) グルコース水溶液の浸透圧",[["3.6 g ÷ 180 g/mol = 0.020 mol → 0.020 ÷ 0.500 L = 0.040 mol/L","物質量を、溶液の体積 [L] でわって、モル濃度を求めます。"],["Π = cRT = 0.040 × 8.3×10³ × 300 ≒ 1.0×10⁵ Pa","ファントホッフの法則で、浸透圧を求めます。27 ℃は300 Kです。"]],"(1) 0.040 mol/L ・ (2) 1.0×10⁵ Pa","(1)と(2)の答えです。",function(ts){var o='';
   o+=BX(40,70,140,48,"3.6 g",C.bl,ts[0],20)+AR(190,94,260,94,ts[0]+.4)+TX(225,80,"÷ 180",ts[0]+.4,14,C.or)+BX(270,70,160,48,"0.020 mol",C.tl,ts[0]+.8,20)+AR(440,94,510,94,ts[0]+1.2)+TX(475,80,"÷ 0.500 L",ts[0]+1.2,13,C.or)+BX(520,70,210,48,"0.040 mol/L",C.rd,ts[0]+1.6,20);
   o+=NB(400,180,"Π = 1.0×10⁵ Pa",ts[1],C.or,26);return o;}),
  SC("(3) NaCl 水溶液の浸透圧",[["NaCl 1.17 g ÷ 58.5 = 0.020 mol → 0.040 mol/L ・ NaCl → Na⁺ + Cl⁻ で 粒子は 2 倍","電解質は、完全に電離するので、溶けている粒子の濃度は、2倍の0.080 mol/Lです。"],["Π = 0.080 × 8.3×10³ × 300 ≒ 2.0×10⁵ Pa","粒子の濃度で計算するので、グルコースの2倍の、約2.0×10⁵ Paです。"]],"(3) 2.0×10⁵ Pa","(3)の答えは、2.0×10⁵ Paです。",function(ts){var o='';
   o+=BARS(130,230,90,214,[.040,.080],["グルコース","NaCl のイオン"],1200,ts[0],[C.bl,C.rd],function(x){return x.toFixed(3)+" mol/L";},15);
   o+=NB(640,130,"Π = 2.0×10⁵ Pa",ts[1],C.or,22);return o;}),
  SC("(4) コロイドの凝析",[["水酸化鉄(Ⅲ) のコロイド粒子は 正に帯電 → 反対符号の 陰イオン で 反発が弱まる","同じ電荷で反発して、分散しています。反対の電荷のイオンが加わると、反発が弱まります。"],["価数の大きい SO₄²⁻ ほど 少量で沈殿 → 凝析 ・ Na₂SO₄ が有効","少量の電解質で沈殿することを、凝析といいます。2価の硫酸イオンのほうが、効果が大きいです。"]],"(4) 凝析 ・ Na₂SO₄","(4)の答えは、凝析と、硫酸ナトリウムです。",function(ts){var o='',L=[[90,100],[170,80],[250,115],[120,175],[210,165],[290,180]],R=[[470,110],[502,110],[486,138],[518,138],[534,110],[502,166]],i;
   for(i=0;i<L.length;i++)o+=CI(L[i][0],L[i][1],16,C.rd,+(ts[0]+i*.15).toFixed(2),{lab:"+",fs:14,tc:"#fff"});
   o+=AR(340,130,430,130,ts[1]);
   for(i=0;i<R.length;i++)o+=CI(R[i][0],R[i][1],16,C.rd,+(ts[1]+.3+i*.12).toFixed(2),{lab:"+",fs:14,tc:"#fff"});
   o+=CI(450,150,11,C.tl,ts[1]+1,{lab:"SO₄²⁻",fs:7})+CI(556,150,11,C.tl,ts[1]+1.2,{lab:"SO₄²⁻",fs:7})+CI(486,86,11,C.tl,ts[1]+1.4,{lab:"SO₄²⁻",fs:7});
   o+=NB(670,130,"凝析",ts[1]+1.6,C.or,24);return o;})
 ]}}
];
CHAL["riron:14"]=[
{t:"挑戦1 電気分解と析出量",
 q:"硫酸銅(Ⅱ)水溶液に、粗銅を陽極、純銅を陰極として、5.0 A の電流を 1930 秒間流した。ファラデー定数は 9.65 × 10<sup>4</sup> C/mol、原子量は Cu = 64、Ag = 108 とする。",
 sub:["流れた電気量は何 C か。","流れた電子の物質量は何 mol か。","陰極に析出する銅は何 g か。","同じ電気量を、白金電極を使った硝酸銀水溶液に流したとき、陰極に析出する銀は何 g か。"],
 hints:["電気量 [C] = 電流 [A] × 時間 [s]。","電子の物質量 = 電気量 ÷ ファラデー定数。","陰極: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu。電子 2 mol で銅 1 mol。","陰極: Ag<sup>+</sup> + e<sup>−</sup> → Ag。電子 1 mol で銀 1 mol。"],
 ans:"(1) 9.65 × 10<sup>3</sup> C　(2) 0.10 mol　(3) 3.2 g　(4) 10.8 g",
 sol:["<b>(1)</b> 5.0 × 1930 = <b>9.65 × 10<sup>3</sup> C</b>","<b>(2)</b> "+FR("9.65 × 10<sup>3</sup>","9.65 × 10<sup>4</sup>")+" = <b>0.10 mol</b>","<b>(3)</b> Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu より、銅は 0.10 ÷ 2 = 0.050 mol。0.050 × 64 = <b>3.2 g</b>","<b>(4)</b> Ag<sup>+</sup> + e<sup>−</sup> → Ag より、銀は 0.10 mol。0.10 × 108 = <b>10.8 g</b>"],
 vid:{sc:[
  SC("(1)(2) 電気量と電子の物質量",[["Q = I × t = 5.0 A × 1930 s = 9650 C","電気量は、電流と時間の積です。9650 Cです。"],["電子 = 9650 ÷ 9.65×10⁴ = 0.10 mol","ファラデー定数でわって、電子の物質量を求めます。"]],"(1) 9.65×10³ C ・ (2) 0.10 mol","(1)と(2)の答えです。",function(ts){var o='';
   o+=BX(50,70,150,48,"5.0 A",C.bl,ts[0],20)+TX(225,102,"×",ts[0]+.3,28)+BX(250,70,170,48,"1930 s",C.tl,ts[0]+.4,20)+TX(445,102,"=",ts[0]+.8,28)+BX(470,70,230,48,"9650 C",C.or,ts[0]+1,20);
   o+=NB(400,180,"電子 0.10 mol",ts[1],C.rd,26);return o;}),
  SC("(3) 陰極に析出する銅",[["Cu²⁺ + 2e⁻ → Cu ・ 電子 2 mol で 銅 1 mol → 0.10 ÷ 2 = 0.050 mol","電子2個が、銅イオン1個を、銅原子にします。銅は、電子の半分の物質量です。"],["0.050 mol × 64 g/mol = 3.2 g","物質量に原子量をかけて、3.2 gです。"]],"(3) 3.2 g","(3)の答えは、3.2 gです。",function(ts){var o='',i;
   for(i=0;i<10;i++)o+=CI(80+(i%5)*40,90+Math.floor(i/5)*50,14,C.bl,+(ts[0]+i*.1).toFixed(2),{lab:"e⁻",fs:10,tc:"#fff"});
   o+=AR(300,115,400,115,ts[0]+1.2);
   for(i=0;i<5;i++)o+=CI(440+i*42,115,17,C.cu,+(ts[0]+1.4+i*.15).toFixed(2),{lab:"Cu",fs:11,tc:"#fff"});
   o+=TX(180,185,"e⁻ 10 個 (0.10 mol)",ts[0]+.3,15,C.bl)+TX(540,165,"Cu 5 個 (0.050 mol)",ts[0]+1.6,15,C.cu)+NB(640,205,"3.2 g",ts[1],C.or,24);return o;}),
  SC("(4) 析出する銀",[["Ag⁺ + e⁻ → Ag ・ 電子 1 mol で 銀 1 mol → 0.10 mol","銀は、電子1個で、銀原子1個になります。電子と同じ0.10 molです。"],["0.10 mol × 108 g/mol = 10.8 g","物質量に原子量をかけて、10.8 gです。"]],"(4) 10.8 g","(4)の答えは、10.8 gです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[3.2,10.8],["Cu (3.2 g)","Ag (10.8 g)"],10,ts[0],[C.cu,C.ag],function(x){return x+" g";},16);
   o+=NB(660,90,"同じ電気量でも 質量は違う",ts[1],C.or,16);return o;})
 ]}}
];
CHAL["riron:20"]=[
{t:"挑戦1 緩衝液のpH",
 q:"酢酸 CH<sub>3</sub>COOH の電離定数を <i>K</i><sub>a</sub> = 2.0 × 10<sup>−5</sup> mol/L、水のイオン積を <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> (mol/L)<sup>2</sup> とする。log<sub>10</sub>2 = 0.30、log<sub>10</sub>3 = 0.48 とし、溶液を混合したときの体積は、各溶液の体積の和とする。",
 sub:["0.10 mol/L の酢酸 50 mL と、0.10 mol/L の酢酸ナトリウム水溶液 50 mL を混ぜた。この水溶液の pH を、小数第 2 位まで求めよ。","(1) の水溶液 100 mL に、0.10 mol/L の塩酸 10 mL を加えた。pH を、小数第 2 位まで求めよ。","純水 100 mL に、0.10 mol/L の塩酸 10 mL を加えたときの pH を、小数第 1 位まで求めよ。","0.10 mol/L の酢酸ナトリウム水溶液の pH を、小数第 1 位まで求めよ。"],
 hints:["混合後の CH<sub>3</sub>COOH と CH<sub>3</sub>COO<sup>−</sup> の物質量を比べる。[H<sup>+</sup>] = <i>K</i><sub>a</sub> × [CH<sub>3</sub>COOH] / [CH<sub>3</sub>COO<sup>−</sup>]。","加えた H<sup>+</sup> は、CH<sub>3</sub>COO<sup>−</sup> と反応して CH<sub>3</sub>COOH になる。物質量の比を使う。","純水は緩衝作用がない。加えた H<sup>+</sup> の濃度が、そのまま [H<sup>+</sup>] になる。","CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O ⇌ CH<sub>3</sub>COOH + OH<sup>−</sup>。<i>K</i><sub>h</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub>。[OH<sup>−</sup>] = √(<i>K</i><sub>h</sub><i>c</i>)。"],
 ans:"(1) 4.70　(2) 4.52　(3) 2.0　(4) 8.9",
 sol:["<b>(1)</b> CH<sub>3</sub>COOH、CH<sub>3</sub>COO<sup>−</sup> ともに 5.0 mmol で同量。[H<sup>+</sup>] = <i>K</i><sub>a</sub> = 2.0 × 10<sup>−5</sup>。pH = 5 − log2 = <b>4.70</b>","<b>(2)</b> HCl 1.0 mmol が CH<sub>3</sub>COO<sup>−</sup> と反応し、CH<sub>3</sub>COO<sup>−</sup> = 4.0 mmol、CH<sub>3</sub>COOH = 6.0 mmol。[H<sup>+</sup>] = 2.0 × 10<sup>−5</sup> × "+FR("6.0","4.0")+" = 3.0 × 10<sup>−5</sup>。pH = 5 − log3 = <b>4.52</b>","<b>(3)</b> [H<sup>+</sup>] = "+FR("0.10 × 10","110")+" ≒ 9.1 × 10<sup>−3</sup> mol/L。pH ≒ <b>2.0</b>(緩衝液は 4.70 → 4.52 で、ほとんど変わらない)","<b>(4)</b> <i>K</i><sub>h</sub> = "+FR("1.0 × 10<sup>−14</sup>","2.0 × 10<sup>−5</sup>")+" = 5.0 × 10<sup>−10</sup>。[OH<sup>−</sup>] = √(5.0 × 10<sup>−10</sup> × 0.10) = √(5.0 × 10<sup>−11</sup>)。pOH = "+FR("11 − log5.0","2")+" = 5.15。pH = 14 − 5.15 ≒ <b>8.9</b>"],
 vid:{sc:[
  SC("(1) 緩衝液の pH",[["混合後: CH₃COOH = 5.0 mmol ・ CH₃COO⁻ = 5.0 mmol (同量)","どちらも0.10 mol/Lの50 mLなので、物質量は同じ、5.0 mmolです。"],["[H⁺] = Ka × [CH₃COOH] ÷ [CH₃COO⁻] = Ka = 2.0×10⁻⁵ → pH = 5 − log2 = 4.70","酢酸と酢酸イオンが同量なので、[H⁺]は、Kaに等しくなります。"]],"(1) pH 4.70","(1)の答えは、pH 4.70です。",function(ts){var o='';
   o+=BARS(210,200,90,214,[5.0,5.0],["CH₃COOH","CH₃COO⁻"],20,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+" mmol";},16);
   o+=NB(640,130,"pH 4.70",ts[1],C.or,24);return o;}),
  SC("(2) 塩酸を加えた緩衝液",[["HCl 1.0 mmol が CH₃COO⁻ と反応 → CH₃COO⁻ 4.0 mmol ・ CH₃COOH 6.0 mmol","加えたH⁺は、酢酸イオンと反応して、酢酸になります。"],["[H⁺] = 2.0×10⁻⁵ × 6.0 ÷ 4.0 = 3.0×10⁻⁵ → pH = 5 − log3 = 4.52","体積は、比の計算で消えます。pHは、4.70から4.52に、わずかに下がるだけです。"]],"(2) pH 4.52","(2)の答えは、pH 4.52です。",function(ts){var o='';
   o+=BARS(70,140,70,214,[5.0,5.0,6.0,4.0],["酢酸 前","酢酸イオン 前","酢酸 後","酢酸イオン 後"],20,ts[0],[C.bl,C.rd,C.bl,C.rd],function(x){return x.toFixed(1);},15);
   o+=NB(670,130,"pH 4.52",ts[1],C.or,24);return o;}),
  SC("(3) 純水に塩酸を加える",[["純水 100 mL + HCl 1.0 mmol → [H⁺] = 1.0 mmol ÷ 110 mL ≒ 9.1×10⁻³ mol/L → pH ≒ 2.0","純水には、緩衝作用がないので、加えた塩酸の分が、そのままH⁺になります。"],["緩衝液: pH 4.70 → 4.52 (変化 0.18) ・ 純水: pH 7 → 2.0 (変化 約 5)","緩衝液は、少量の酸を加えても、pHがほとんど変わりません。"]],"(3) pH ≒ 2.0","(3)の答えは、pH 約2.0です。",function(ts){var o='',mx=120+560*4.52/14;
   o+=PHS(120,170,560,ts[0],2.04,"純水 + HCl: pH 2.0");
   o+=G(ts[1],'<path d="M'+mx+' 166 l-9 -16 h18 z" style="fill:var(--ink)"/>')+TX(mx+10,112,"緩衝液: pH 4.5",ts[1],16,C.tl,"start");return o;}),
  SC("(4) 酢酸ナトリウム水溶液",[["CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ ・ Kh = Kw ÷ Ka = 1.0×10⁻¹⁴ ÷ 2.0×10⁻⁵ = 5.0×10⁻¹⁰","酢酸イオンの加水分解の平衡定数は、KwをKaでわって求めます。"],["[OH⁻] = √(Kh × c) = √(5.0×10⁻¹¹) ≒ 7.1×10⁻⁶ → pOH ≒ 5.15 → pH ≒ 8.9","[OH⁻]を求めて、pOHから、pHを出します。弱い塩基性です。"]],"(4) pH ≒ 8.9","(4)の答えは、pH 約8.9です。",function(ts){var o='';
   o+=BX(40,60,150,44,"CH₃COO⁻",C.rd,ts[0],18)+TX(205,90,"+",ts[0]+.2,24)+BX(220,60,110,44,"H₂O",C.bl,ts[0]+.3,18)+TX(345,90,"⇌",ts[0]+.6,28)+BX(365,60,150,44,"CH₃COOH",C.bl,ts[0]+.9,18)+TX(530,90,"+",ts[0]+1.1,24)+BX(545,60,110,44,"OH⁻",C.rd,ts[0]+1.2,18);
   o+=PHS(120,175,560,ts[1],8.85,"pH ≒ 8.9");return o;})
 ]}}
];
/* ===== 理論化学: 連結容器の挑戦問題(第3回)と EXTREME 02(温度の違う部分をもつ容器と蒸気圧)===== */
/* 連結した 2 つの容器(コックつき)。fill:[A色,B色]、cock:開閉、TA/TB:温度ラベル */
function CN2(x,y,t,o){o=o||{};var s='',wA=110,wB=190,h=110,gx=x+wA,cx=gx+30;
 s+=RC(x,y,wA,h,o.cA||"rgba(110,170,235,.16)",{rx:14})+RC(cx+30,y,wB,h,o.cB||"rgba(110,170,235,.16)",{rx:14});
 s+='<rect x="'+x+'" y="'+y+'" width="'+wA+'" height="'+h+'" rx="14" style="fill:none;stroke:var(--ink);stroke-width:3"/><rect x="'+(cx+30)+'" y="'+y+'" width="'+wB+'" height="'+h+'" rx="14" style="fill:none;stroke:var(--ink);stroke-width:3"/>';
 s+='<path d="M'+gx+' '+(y+h/2-6)+' H'+(cx+30)+' M'+gx+' '+(y+h/2+6)+' H'+(cx+30)+'" style="stroke:var(--ink);stroke-width:2.4"/>';
 s+='<circle cx="'+(gx+30)+'" cy="'+(y+h/2)+'" r="11" style="fill:rgb(150,163,178);stroke:var(--ink);stroke-width:2"/><line x1="'+(gx+30)+'" y1="'+(y+h/2-15)+'" x2="'+(gx+30)+'" y2="'+(y+h/2+15)+'" style="stroke:var(--ink);stroke-width:4;transform-origin:'+(gx+30)+'px '+(y+h/2)+'px;transform:rotate('+(o.open?90:0)+'deg)"/>';
 s+=TX(x+wA/2,y-10,o.la||"A 1.0 L",t,15,"var(--ink)")+TX(cx+30+wB/2,y-10,o.lb||"B 3.0 L",t,15,"var(--ink)")+TX(gx+30,y+h/2+34,o.open?"コック 開":"コック 閉",t,12,o.open?C.tl:"var(--muted)");
 if(o.TA)s+=TX(x+wA/2,y+h+24,o.TA,t,14,o.TAc||"var(--ink)");if(o.TB)s+=TX(cx+30+wB/2,y+h+24,o.TB,t,14,o.TBc||"var(--ink)");
 return G(t,s);}
function DT(x0,y0,w,h,n,col,t,seed){var s='',i,r=seed||1;for(i=0;i<n;i++){r=(r*9301+49297)%233280;var a=r/233280;r=(r*9301+49297)%233280;var b=r/233280;s+='<circle cx="'+(x0+8+a*(w-16)).toFixed(1)+'" cy="'+(y0+8+b*(h-16)).toFixed(1)+'" r="5" style="fill:'+col+';stroke:rgba(0,0,0,.35);stroke-width:1"/>';}return G(t,s);}
var CN2SVG=function(){var s='<svg viewBox="0 0 470 170" style="display:block;width:100%;max-width:470px;margin:10px auto;--t:99s;--ink:#E8EEF5;--muted:#A7B6CC;--line:#3A4A66;background:#0F1B33;border-radius:12px">';
 s+=CN2(20,30,0,{TA:"プロパン 0.88 g",TB:"酸素 6.4 g",TAc:C.or,TBc:C.bl})+'</svg>';return s;};
CHAL["riron:3"].push({t:"挑戦2 連結容器の温度を変えて燃焼させる",
 q:"コックで連結した耐圧容器 A(内容積 1.0 L)と B(内容積 3.0 L)がある。A と B の温度は別々に設定できる。コックを閉じた状態で、A にプロパン C<sub>3</sub>H<sub>8</sub> 0.88 g、B に酸素 6.4 g を入れ、どちらも 27 ℃ に保った。気体はすべて理想気体とし、容器の内容積の温度変化と連結部の体積は無視する。<i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol)、27 ℃ の飽和水蒸気圧は 3.6 × 10<sup>3</sup> Pa、H = 1.0、C = 12、O = 16 とする。"+CN2SVG(),
 sub:["A 内の圧力は何 Pa か。","A・B を 27 ℃ に保ったままコックを開き、十分に時間がたった。プロパンの分圧は何 Pa か。","次に、コックを開けたまま A を 27 ℃ に保ち、B だけを 127 ℃ にした。十分に時間がたった後の B 内の圧力は何 Pa か。また、B 内の気体は何 mol か。",
  "続いて A も 127 ℃ にし、プロパンを完全燃焼させた。燃焼後の気体はすべて気体のままであった。残った酸素は何 mol か。また、全圧は何 Pa か。",
  "その後コックを閉じ、A は 127 ℃ のまま、B だけを 27 ℃ に下げた。B 内に液体の水は存在するか。理由とともに答えよ。"],
 hints:["物質量は プロパン 0.88 ÷ 44 = 0.020 mol、酸素 6.4 ÷ 32 = 0.20 mol。","コックを開くと、プロパンは 4.0 L 全体に広がる。","コックが開いていれば、A と B の圧力は等しい。<i>P</i> が等しいので、<i>n</i> は <i>V</i> ÷ <i>T</i> に比例する。","C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O の量的関係を表にする。","B 内の水蒸気がすべて気体だと仮定したときの圧力を、飽和水蒸気圧と比べる。"],
 ans:"(1) 5.0 × 10<sup>4</sup> Pa　(2) 1.2 × 10<sup>4</sup> Pa　(3) 1.7 × 10<sup>5</sup> Pa、0.15 mol　(4) 0.10 mol、2.0 × 10<sup>5</sup> Pa　(5) 存在する",
 sol:["<b>(1)</b> プロパン 0.020 mol。<i>P</i> = "+FR("0.020 × 8.3 × 10<sup>3</sup> × 300","1.0")+" ≒ <b>5.0 × 10<sup>4</sup> Pa</b>",
  "<b>(2)</b> プロパンは 4.0 L に広がる。"+FR("0.020 × 8.3 × 10<sup>3</sup> × 300","4.0")+" ≒ <b>1.2 × 10<sup>4</sup> Pa</b>",
  "<b>(3)</b> 圧力は等しいので <i>n</i><sub>A</sub> : <i>n</i><sub>B</sub> = "+FR("1.0","300")+" : "+FR("3.0","400")+" = 4 : 9。全物質量 0.22 mol より <i>n</i><sub>B</sub> = 0.22 × "+FR("9","13")+" ≒ <b>0.15 mol</b>",
  "<i>P</i> = "+FR("0.152 × 8.3 × 10<sup>3</sup> × 400","3.0")+" ≒ <b>1.7 × 10<sup>5</sup> Pa</b>",
  "<b>(4)</b> C<sub>3</sub>H<sub>8</sub> 0.020 mol と O<sub>2</sub> 0.10 mol が反応し、CO<sub>2</sub> 0.060 mol、H<sub>2</sub>O 0.080 mol ができる。残る O<sub>2</sub> は 0.20 − 0.10 = <b>0.10 mol</b>",
  "全物質量 0.10 + 0.060 + 0.080 = 0.24 mol。<i>P</i> = "+FR("0.24 × 8.3 × 10<sup>3</sup> × 400","4.0")+" ≒ <b>2.0 × 10<sup>5</sup> Pa</b>",
  "<b>(5)</b> 同じ温度・組成なので、B 内の H<sub>2</sub>O は 0.080 × "+FR("3.0","4.0")+" = 0.060 mol。すべて気体なら "+FR("0.060 × 8.3 × 10<sup>3</sup> × 300","3.0")+" ≒ 5.0 × 10<sup>4</sup> Pa",
  "これは飽和水蒸気圧 3.6 × 10<sup>3</sup> Pa よりはるかに大きいので、大部分が凝縮する。<b>液体の水が存在する</b>"],
 vid:{sc:[
  SC("(1) A だけの圧力",[["プロパン 0.88 / 44 = 0.020 mol ・ 酸素 6.4 / 32 = 0.20 mol","まず物質量です。プロパンは0.020モル、酸素は0.20モルです。"],["P = 0.020 × 8.3×10³ × 300 / 1.0 ≒ 5.0×10⁴ Pa","コックが閉じているので、Aのプロパンだけで、状態方程式を立てます。"]],"(1) 5.0×10⁴ Pa","(1)の答えです。",function(ts){var o=CN2(170,70,ts[0],{TA:"C₃H₈ 0.020 mol",TB:"O₂ 0.20 mol",TAc:C.or,TBc:C.bl});
   o+=DT(170,70,110,110,4,C.or,ts[0]+.3,3)+DT(340,70,190,110,14,C.bl,ts[0]+.3,7);o+=NB(645,140,"27 ℃ = 300 K",ts[1],C.rd,15);return o;}),
  SC("(2) コックを開く",[["プロパンは A+B の 4.0 L 全体に広がる","コックを開くと、プロパンは、4.0リットル全体に広がります。"],["分圧 = 0.020 × 8.3×10³ × 300 / 4.0 ≒ 1.2×10⁴ Pa","プロパンだけで状態方程式を立てると、分圧が出ます。"]],"(2) 1.2×10⁴ Pa","(2)の答えです。",function(ts){var o=CN2(170,70,ts[0],{open:1,TA:"27 ℃",TB:"27 ℃"});
   o+=DT(170,70,110,110,3,C.or,ts[0]+.3,5)+DT(170,70,110,110,4,C.bl,ts[0]+.3,11)+DT(340,70,190,110,4,C.or,ts[0]+.4,13)+DT(340,70,190,110,10,C.bl,ts[0]+.4,17);
   o+=NB(400,236,"プロパンの体積 = 4.0 L",ts[1],C.or,15);return o;}),
  SC("(3) B だけ 127 ℃ にする",[["コックが開いている → A と B の圧力は等しい","コックが開いているので、AとBの圧力は同じです。"],["P が等しい → n は V / T に比例 ・ nA : nB = 1.0/300 : 3.0/400 = 4 : 9","圧力が同じなら、物質量は、体積を温度で割った値に比例します。4対9です。"],["nB = 0.22 × 9 / 13 ≒ 0.152 mol ・ P = 0.152 × 8.3×10³ × 400 / 3.0 ≒ 1.7×10⁵ Pa","全部で0.22モルなので、Bには0.15モル。Bで状態方程式を立てると、圧力が出ます。"]],"(3) 1.7×10⁵ Pa ・ 0.15 mol","(3)の答えです。",function(ts){var o=CN2(170,70,ts[0],{open:1,TA:"27 ℃(300 K)",TB:"127 ℃(400 K)",TBc:C.rd,cB:"rgba(230,110,90,.18)"});
   o+=DT(170,70,110,110,8,C.tl,ts[1],19)+DT(340,70,190,110,18,C.tl,ts[1],23);
   o+=BX(600,80,170,44,"A : B = 4 : 9",C.or,ts[1]+.5,17)+NB(685,170,"温かい B は少なめ",ts[1]+1,C.rd,13);return o;}),
  SC("(4) 127 ℃ で完全燃焼",[["C₃H₈ + 5O₂ → 3CO₂ + 4H₂O","プロパンの燃焼の反応式です。"],["反応前 0.020 ・ 0.20 → 反応後 0 ・ 0.10 ・ 0.060 ・ 0.080","プロパンがすべて燃え、酸素は0.10モル残ります。"],["全物質量 0.24 mol ・ P = 0.24 × 8.3×10³ × 400 / 4.0 ≒ 2.0×10⁵ Pa","全部で0.24モル。4.0リットル、400ケルビンで、全圧が出ます。"]],"(4) O₂ 0.10 mol ・ 2.0×10⁵ Pa","(4)の答えです。",function(ts){var o='',cx=[260,380,500,620],hd=["C₃H₈","O₂","CO₂","H₂O"],r1=["0.020","0.20","0","0"],r2=["−0.020","−0.10","+0.060","+0.080"],r3=["0","0.10","0.060","0.080"],i;
   for(i=0;i<4;i++){o+=TX(cx[i],80,hd[i],ts[0],18,[C.or,C.bl,C.gy,C.tl][i])+TX(cx[i],116,r1[i],ts[1],16)+TX(cx[i],150,r2[i],ts[1]+.3,16,C.rd)+TX(cx[i],186,r3[i],ts[1]+.6,17,"var(--ink)");}
   o+=TX(160,116,"反応前",ts[1],14,"var(--muted)")+TX(160,150,"変化",ts[1]+.3,14,"var(--muted)")+TX(160,186,"反応後",ts[1]+.6,14,"var(--muted)")+G(ts[1]+.6,'<line x1="130" y1="164" x2="680" y2="164" style="stroke:var(--line);stroke-width:1.6"/>');
   o+=NB(400,228,"合計 0.24 mol(すべて気体)",ts[2],C.or,15);return o;}),
  SC("(5) B だけ 27 ℃ に冷やす",[["B 内の H₂O = 0.080 × 3.0 / 4.0 = 0.060 mol","コックを閉じる前、水蒸気は全体に一様なので、Bには0.060モルあります。"],["すべて気体なら 0.060 × 8.3×10³ × 300 / 3.0 ≒ 5.0×10⁴ Pa","すべて気体だと仮定して、圧力を求めます。"],["5.0×10⁴ Pa ≫ 3.6×10³ Pa(飽和水蒸気圧) → 液体の水がある","飽和水蒸気圧より、はるかに大きいので、ほとんどが凝縮します。液体の水が存在します。"]],"(5) 液体の水が存在する","(5)の答えです。",function(ts){var o=CN2(170,70,ts[0],{TA:"127 ℃",TB:"27 ℃",TAc:C.rd,TBc:C.bl,cB:"rgba(110,170,235,.2)"});
   o+=G(ts[2],'<path d="M345 170 Q437 160 525 170 V178 H345 Z" style="fill:rgba(120,190,255,.75)"/>')+TX(437,160,"水",ts[2]+.2,13,C.bl);
   o+=GV(ts[1],RC(610,76,40,124,C.rd,{op:.8}))+GV(ts[1]+.5,RC(680,192,40,8,C.bl,{op:.9}))+TX(630,68,"5.0×10⁴",ts[1]+.4,12,C.rd)+TX(700,184,"3.6×10³",ts[1]+.8,12,C.bl)+TX(630,218,"仮定",ts[1],12,C.rd)+TX(700,218,"飽和",ts[1]+.5,12,C.bl)+G(ts[1],'<line x1="596" y1="200" x2="734" y2="200" style="stroke:var(--muted);stroke-width:1.4"/>');return o;})
 ]}});

/* ---------- EXTREME 02: 温度の違う部分をもつ容器と、水の蒸気圧 ---------- */
function CY4(x,y,w,h,t,o){o=o||{};var s='';
 if(o.split){var hu=h*o.split;s+=RC(x,y,w,hu,"rgba(230,110,90,.22)")+RC(x,y+hu,w,h-hu,"rgba(110,170,235,.25)")+'<line x1="'+x+'" y1="'+(y+hu)+'" x2="'+(x+w)+'" y2="'+(y+hu)+'" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4"/>';}
 else s+=RC(x,y,w,h,o.col||"rgba(110,170,235,.18)");
 s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>';
 if(o.ice)s+='<rect x="'+(x+4)+'" y="'+(y+h-9)+'" width="'+(w-8)+'" height="6" rx="2" style="fill:rgb(225,240,255)"/>';
 if(o.liq)s+='<rect x="'+(x+4)+'" y="'+(y+h-8)+'" width="'+(w-8)+'" height="5" rx="2" style="fill:rgba(120,190,255,.85)"/>';
 if(o.lab)s+=TX(x+w/2,y-8,o.lab,t,14,"var(--ink)");if(o.sub)s+=TX(x+w/2,y+h+20,o.sub,t,12,o.subc||"var(--muted)");
 return G(t,s);}
var EZ2FIG='<svg viewBox="0 0 560 230" style="display:block;width:100%;max-width:560px;margin:10px auto;--t:99s;--ink:#E8EEF5;--muted:#A7B6CC;--line:#3A4A66;background:#0F1B33;border-radius:12px">'+
 CY4(30,40,90,140,0,{lab:"容器 1",sub:"全体 87 ℃"})+CY4(160,40,90,140,0,{lab:"容器 2",sub:"全体 −13 ℃"})+CY4(290,40+140*2/3,90,140/3,0,{lab:"",sub:"47 ℃ で体積 1/3"})+TX(335,110,"容器 3",0,14,"var(--ink)")+
 CY4(430,40,90,140,0,{lab:"容器 4",split:2/3,sub:"上 2/3:47 ℃ ・ 下 1/3:−13 ℃"})+'</svg>';
window.EZ_DATA=window.EZ_DATA||{};
window.EZ_DATA.ez2={t:"問題(4 つの容器と水の蒸気圧)",
 q:"温度 47 ℃ で、分圧 0.900 × 10<sup>5</sup> Pa の窒素と、分圧 0.106 × 10<sup>5</sup> Pa の水蒸気からなる混合気体が入った円柱状の容器 1〜4 がある。それぞれに次の操作を行った。47 ℃ の水の飽和蒸気圧は 0.106 × 10<sup>5</sup> Pa、−13 ℃ の氷の昇華圧(氷と平衡にある水蒸気の圧力)は 0.00198 × 10<sup>5</sup> Pa とする。気体は理想気体とし、窒素はつねに気体で、水や氷への溶解は無視する。水と氷の体積も無視する。<br>"+
  "<b>容器 1</b>　体積を変えずに、容器全体を 87 ℃ に保つ。<br><b>容器 2</b>　体積を変えずに、容器全体を −13 ℃ に保つ。<br><b>容器 3</b>　47 ℃ に保ったまま、体積を 1/3 にする。<br><b>容器 4</b>　体積を変えずに、容器の上側 2/3 の部分を 47 ℃、下側 1/3 の部分を −13 ℃ に保つ(容器は仕切られていない)。"+EZ2FIG,
 sub:["容器 1 の全圧 [Pa] を有効数字 3 桁で求めよ。","容器 2 の全圧 [Pa] を有効数字 3 桁で求めよ。","容器 3 の全圧 [Pa] を有効数字 3 桁で求めよ。","容器 4 で、上側(47 ℃)と下側(−13 ℃)にある窒素の分子数の比を、最も簡単な整数比で求めよ。","容器 4 の全圧 [Pa] を有効数字 3 桁で求めよ。"],
 hints:["47 ℃ で水蒸気はちょうど飽和している。温度を上げると不飽和になるので、水もすべて気体のまま。","−13 ℃ では水蒸気の大部分が氷になる。残る水蒸気の分圧は昇華圧。窒素は 47 ℃ → −13 ℃ の変化で圧力が <i>T</i> に比例する。","体積を小さくしても、水蒸気の分圧は飽和蒸気圧より大きくなれない(余った分は凝縮する)。","仕切りがないので、上側と下側で窒素の分圧は等しい。<i>P</i> が等しいとき、<i>n</i> は <i>V</i> ÷ <i>T</i> に比例する。","窒素の全物質量は操作の前後で変わらない。水蒸気の分圧は、容器のいちばん冷たい部分で決まる。"],
 ans:"(1) 1.13 × 10<sup>5</sup> Pa　(2) 7.33 × 10<sup>4</sup> Pa　(3) 2.81 × 10<sup>5</sup> Pa　(4) 13 : 8　(5) 8.38 × 10<sup>4</sup> Pa",
 sol:["<b>(1)</b> 87 ℃ では水蒸気は不飽和。混合気体全体で <i>V</i>・<i>n</i> 一定なので <i>P</i> は <i>T</i> に比例。(0.900 + 0.106) × 10<sup>5</sup> × "+FR("360","320")+" ≒ <b>1.13 × 10<sup>5</sup> Pa</b>",
  "<b>(2)</b> 窒素:0.900 × 10<sup>5</sup> × "+FR("260","320")+" = 0.731 × 10<sup>5</sup> Pa。水蒸気は氷と平衡になり 0.00198 × 10<sup>5</sup> Pa。全圧 ≒ <b>7.33 × 10<sup>4</sup> Pa</b>",
  "<b>(3)</b> 窒素はボイルの法則で 3 倍の 2.70 × 10<sup>5</sup> Pa。水蒸気は飽和のまま 0.106 × 10<sup>5</sup> Pa(余分は凝縮)。全圧 ≒ <b>2.81 × 10<sup>5</sup> Pa</b>",
  "<b>(4)</b> 仕切りがないので、上下で窒素の分圧 <i>x</i> は等しい。<i>n</i> = "+FR("<i>xV</i>","<i>RT</i>")+" より、<i>n</i><sub>上</sub> : <i>n</i><sub>下</sub> = "+FR("2/3","320")+" : "+FR("1/3","260")+" = 2 × 260 : 320 = <b>13 : 8</b>",
  "<b>(5)</b> 窒素の全物質量は一定:"+FR("0.900 × 10<sup>5</sup> × <i>V</i>","<i>R</i> × 320")+" = "+FR("<i>x</i> × 2<i>V</i>/3","<i>R</i> × 320")+" + "+FR("<i>x</i> × <i>V</i>/3","<i>R</i> × 260"),
  "<i>x</i> = "+FR("0.900 × 10<sup>5</sup>","2/3 + 320/780")+" ≒ 0.836 × 10<sup>5</sup> Pa",
  "水蒸気は冷たい下側で氷になり、分圧は容器全体で昇華圧 0.00198 × 10<sup>5</sup> Pa にそろう(温かい上側の水蒸気も、拡散して下で凍る)。全圧 ≒ <b>8.38 × 10<sup>4</sup> Pa</b>"],
 vid:{sc:[
  SC("EXTREME 02 ― 4 つの容器、4 つの操作",[["はじめ:47 ℃ ・ N₂ 0.900×10⁵ Pa ・ H₂O 0.106×10⁵ Pa(ちょうど飽和)","はじめ、水蒸気は、ちょうど飽和しています。この状態から、4つの操作をします。"],["見るのは 2 つ:水は気体のままか? ・ 窒素の圧力はどう変わるか?","どの操作でも、水が気体のままでいられるかと、窒素の圧力の変わり方を、分けて考えます。"]],null,null,function(ts){var o='';
   o+=CY4(80,70,90,140,ts[0],{lab:"容器 1",sub:"87 ℃"})+CY4(250,70,90,140,ts[0]+.3,{lab:"容器 2",sub:"−13 ℃"})+CY4(420,70+140*2/3,90,140/3,ts[0]+.6,{sub:"体積 1/3"})+TX(465,140,"容器 3",ts[0]+.6,14)+CY4(590,70,90,140,ts[0]+.9,{lab:"容器 4",split:2/3,sub:"上 47 ℃ / 下 −13 ℃"});
   o+=G(ts[0],'<circle cx="672" cy="28" r="5" style="fill:'+C.bl+'"/><circle cx="726" cy="28" r="5" style="fill:#9FD8FF"/>')+TX(682,33,"N₂",ts[0],13,C.bl,"start")+TX(736,33,"H₂O",ts[0],13,"#9FD8FF","start");
   o+=DT(80,70,90,140,6,C.bl,ts[0]+.2,3)+DT(250,70,90,140,6,C.bl,ts[0]+.5,5)+DT(420,163,90,47,6,C.bl,ts[0]+.8,7)+DT(590,70,90,140,6,C.bl,ts[0]+1.1,9);return o;}),
  SC("(1) 87 ℃ に上げる",[["47 ℃ で飽和 → 温度を上げると不飽和 → 水もすべて気体","温度を上げると、飽和蒸気圧が大きくなるので、水はすべて気体のままです。"],["V・n 一定 → P は T に比例 ・ 1.006×10⁵ × 360 / 320 ≒ 1.13×10⁵ Pa","体積と物質量が一定なので、全圧は絶対温度に比例します。"]],"(1) 1.13×10⁵ Pa","(1)の答えです。",function(ts){var o=CY4(140,60,110,160,ts[0],{lab:"容器 1",sub:"47 ℃ → 87 ℃",subc:C.rd,col:"rgba(230,110,90,.2)"})+DT(140,60,110,160,7,C.bl,ts[0]+.2,3)+DT(140,60,110,160,3,"#9FD8FF",ts[0]+.2,8);
   o+=BX(380,80,330,46,"水蒸気:不飽和(すべて気体)",C.tl,ts[0]+.4,16)+BX(380,150,330,46,"全圧 ∝ T(320 K → 360 K)",C.rd,ts[1],16);return o;}),
  SC("(2) −13 ℃ に下げる",[["水蒸気の大部分が氷に → 残る水蒸気は昇華圧 0.00198×10⁵ Pa","マイナス13度では、水蒸気のほとんどが氷になります。残る水蒸気の圧力は、昇華圧です。"],["N₂:0.900×10⁵ × 260 / 320 = 0.731×10⁵ Pa","窒素は気体のままなので、圧力は絶対温度に比例します。"],["全圧 = 0.731×10⁵ + 0.00198×10⁵ ≒ 7.33×10⁴ Pa","足し合わせて、全圧です。"]],"(2) 7.33×10⁴ Pa","(2)の答えです。",function(ts){var o=CY4(140,60,110,160,ts[0],{lab:"容器 2",sub:"47 ℃ → −13 ℃",subc:C.bl,col:"rgba(110,170,235,.25)",ice:1})+DT(140,60,110,140,7,C.bl,ts[0]+.2,3);
   o+=TX(195,212,"氷",ts[0]+.4,12,"#CFE6FF")+BX(380,70,330,44,"H₂O:昇華圧 0.00198×10⁵",C.tl,ts[0]+.4,15)+BX(380,128,330,44,"N₂:0.731×10⁵ Pa",C.bl,ts[1],16)+NB(545,212,"全圧 7.33×10⁴ Pa",ts[2],C.rd,17);return o;}),
  SC("(3) 体積を 1/3 にする",[["N₂:ボイルの法則で 3 倍 → 2.70×10⁵ Pa","窒素は、ボイルの法則で、圧力が3倍になります。"],["H₂O:飽和蒸気圧より大きくなれない → 0.106×10⁵ Pa のまま(余りは凝縮)","水蒸気は、飽和蒸気圧より大きくなれません。余った分は、水になります。"],["全圧 = 2.70×10⁵ + 0.106×10⁵ ≒ 2.81×10⁵ Pa","足し合わせると、全圧は2.81×10⁵ Paです。"]],"(3) 2.81×10⁵ Pa","(3)の答えです。",function(ts){var o=CY4(140,60,110,160,ts[0],{lab:"はじめ"})+DT(140,60,110,160,6,C.bl,ts[0],3)+AR(262,140,318,140,ts[0]+.3,"var(--muted)",3);
   o+=CY4(330,60+160*2/3,110,160/3,ts[0]+.4,{sub:"体積 1/3",liq:1})+DT(330,167,110,53,6,C.bl,ts[0]+.5,5)+TX(385,150,"水",ts[1],12,C.bl);
   o+=BX(500,70,240,44,"N₂ × 3 = 2.70×10⁵",C.bl,ts[0]+.6,16)+BX(500,128,240,44,"H₂O は 0.106×10⁵ のまま",C.tl,ts[1],15);return o;}),
  SC("(4) 上が温かく、下が冷たい容器",[["仕切りがない → 上と下で圧力(N₂ の分圧)は等しい","仕切りがないので、上と下で、窒素の分圧は同じです。"],["P が等しい → n は V / T に比例","圧力が同じなら、物質量は、体積を絶対温度で割った値に比例します。"],["n上 : n下 = (2/3)/320 : (1/3)/260 = 520 : 320 = 13 : 8","上は体積が大きいが温かい、下は小さいが冷たい。計算すると、13対8です。"]],"(4) 13 : 8","(4)の答えです。",function(ts){var o=CY4(140,66,140,168,ts[0],{split:2/3,lab:""})+TX(130,120,"47 ℃",ts[0],13,C.rd,"end")+TX(130,206,"−13 ℃",ts[0],13,C.bl,"end");
   o+=DT(140,66,140,112,13,C.bl,ts[1]+.2,3)+DT(140,178,140,56,8,C.bl,ts[1]+.4,11);
   o+=BX(360,70,380,44,"上:V × 2/3、T = 320 K",C.rd,ts[1],15)+BX(360,128,380,44,"下:V × 1/3、T = 260 K",C.bl,ts[1]+.3,15)+NB(550,212,"冷たい下側は ぎっしり",ts[2],C.or,15);return o;}),
  SC("(5) 容器 4 の全圧",[["N₂ の全物質量は変わらない:0.900×10⁵ / 320 = x(2/3)/320 + x(1/3)/260","窒素の全物質量は、操作の前後で変わりません。これで分圧xの式を立てます。"],["x = 0.900×10⁵ ÷ (2/3 + 320/780) ≒ 0.836×10⁵ Pa","解くと、窒素の分圧は、0.836×10⁵ Paです。"],["H₂O は冷たい下側で氷になる → 容器全体で 昇華圧 0.00198×10⁵ Pa","水蒸気は、冷たい下側で氷になり、容器全体の水蒸気の圧力が、昇華圧にそろいます。"],["全圧 = 0.836×10⁵ + 0.00198×10⁵ ≒ 8.38×10⁴ Pa","足し合わせて、全圧は8.38×10⁴ Paです。"]],"(5) 8.38×10⁴ Pa","(5)の答えです。",function(ts){var o=CY4(140,66,140,168,ts[0],{split:2/3,ice:1,lab:""})+DT(140,66,140,112,13,C.bl,ts[0],3)+DT(140,178,140,48,8,C.bl,ts[0],11);
   o+=GM(ts[2],0,80,'<circle cx="230" cy="100" r="5" style="fill:#9FD8FF"/>',2)+GM(ts[2]+.4,0,70,'<circle cx="180" cy="120" r="5" style="fill:#9FD8FF"/>',2)+TX(210,228,"氷",ts[2]+1.5,12,"#CFE6FF");
   o+=BX(360,80,380,44,"N₂ 分圧 0.836×10⁵ Pa",C.bl,ts[1],16)+BX(360,140,380,44,"H₂O 0.00198×10⁵ Pa(冷たい所で決まる)",C.tl,ts[2]+.6,14);return o;}),
  SC("答え",[["(1) 1.13×10⁵ Pa ・ (2) 7.33×10⁴ Pa ・ (3) 2.81×10⁵ Pa","(1)から(3)の答えです。"],["(4) 13 : 8 ・ (5) 8.38×10⁴ Pa","(4)と(5)の答えです。"],["水蒸気の圧力は いちばん冷たい所で決まる","水蒸気の圧力は、いちばん冷たい所で決まります。圧力が同じなら、物質量は、体積に比例し、温度に反比例します。"]],null,null,function(ts){var o='';
   o+=BX(70,70,300,50,"水は 気体のままか?",C.tl,ts[0],18)+BX(430,70,300,50,"窒素の圧力の変わり方",C.bl,ts[0]+.3,18);
   o+=TX(220,150,"飽和蒸気圧・昇華圧で 上限",ts[1],15,C.tl)+TX(580,150,"P ∝ T ・ ボイル ・ n ∝ V(P 一定)",ts[1]+.3,15,C.bl);
   o+=NB(400,212,"冷たい所が、水蒸気の圧力を決める",ts[2],C.or,17);return o;})
 ]}};

})();
/*CHVIDBEND*/

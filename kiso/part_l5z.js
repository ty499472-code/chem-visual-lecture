/* 補5: 放射性同位体と半減期【発展・補足】 */
function nuc14(cx,cy,np,d,sc,vibr){
  var P=[[0,0]],i,o="";for(i=0;i<6;i++){var t=i*Math.PI/3;P.push([14*Math.cos(t),14*Math.sin(t)]);}
  for(i=0;i<7;i++){var t2=i*2*Math.PI/7+.3;P.push([28*Math.cos(t2),28*Math.sin(t2)]);}
  /* 先頭np個を陽子に(散らして配置) */
  var ord=[0,2,4,7,10,13,9,12],pk={};for(i=0;i<np;i++)pk[ord[i]]=1;
  P.forEach(function(p,j){o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="6.6" style="fill:'+(pk[j]?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1"/>';});
  var g='<g transform="translate('+cx+' '+cy+') scale('+sc+')">'+(vibr?'<g class="vib" style="--ax:1.2px;--ay:1.2px;--dur:.12s">'+o+'</g>':o)+'</g>';
  return g;}
var L5S=[
{d:8,caps:[[0,"ここは発展・補足です。放射性同位体と、半減期について、まとめます。"]],svg:title1("放射性同位体・半減期・年代測定")},
/* 1 放射性同位体 */
{d:42,caps:[[0,"同位体の中には、原子核が不安定で、放射線を出して、別の原子に変わるものがあります。これを放射性同位体といいます。"],[10,"炭素14の原子核を見てみましょう。陽子6個、中性子8個で、ふるえています。"],[18,"あるとき、中性子が1個、陽子に変わり、電子が飛び出します。この電子の流れが、β線です。"],[28,"陽子が7個になったので、原子番号7の窒素14に変わりました。質量数は変わりません。"],[36,"放射線には、α線・β線・γ線などがあります。"]],
 svg:function(){
  var o="",cx=230,cy=172,sc=2.3;
  o+=ko(19.2,nuc14(cx,cy,6,0,sc,true))+G(19.2,nuc14(cx,cy,7,0,sc,false));
  o+=G(19,'<circle cx="'+cx+'" cy="'+cy+'" r="95" style="fill:none;stroke:var(--flame);stroke-width:3"/>');
  /* β線の電子 */
  o+='<g class="fadein" style="--d:19.2s"><g class="trv" style="--d:19.2s;--dur:2.6s;--mx:260px;--my:-80px"><circle cx="'+(cx+40)+'" cy="'+(cy-30)+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g>';
  o+=tt(cx+318,cy-96,"電子(β線)",21.5,20,"hv","start");
  o+=ko(28,tt(cx,48,"炭素14  ¹⁴C",.6,26,"hv"))+tt(cx,48,"窒素14  ¹⁴N",28.4,26,"hv");
  o+=cardR(470,196,300,110,.4)+ko(28,tt(620,232,"陽子 6 ・ 中性子 8",.8,20,"nm"))+tt(620,232,"陽子 7 ・ 中性子 7",28.4,20,"nm")+tt(620,264,"質量数 14(そのまま)",29,18,"mut")+tt(620,290,"原子番号 6 → 7",29.4,18,"hv");
  o+=tt(620,100,"α線 ・ β線 ・ γ線 など",36.4,22,"hv")+tt(620,132,"放射線を出す性質 = 放射能",38,18,"mut");
  return o;}},
/* 2 半減期 */
{d:46,caps:[[0,"放射性同位体の原子は、時間がたつと、決まった割合で別の原子に変わっていきます。"],[5,"はじめにある原子の半分が変わるまでの時間を、半減期といいます。"],[10,"たとえば、はじめに64個あるとします。半減期が1回たつと、残りは 1/2 の32個です。"],[19,"さらに1回たつと、1/2 の 1/2 で、はじめの 1/4、16個です。"],[28,"もう1回たつと、1/8、8個。"],[36,"半減期の回数が n のとき、残りは、はじめの (1/2)ⁿ です。"]],
 svg:function(){
  var o="",i,gx=40,gy=58,sp=23,E=[[12,32,"32個 (1/2)"],[21,48,"16個 (1/4)"],[30,56,"8個 (1/8)"]];
  o+=cardR(24,36,340,262,.2);
  for(i=0;i<64;i++){
    var x=gx+22+(i%8)*sp+ (i%8)*2,y=gy+16+Math.floor(i/8)*sp;x=gx+26+(i%8)*38;y=gy+14+Math.floor(i/8)*25;
    var step=i>=32?1:(i>=16?2:(i>=8?3:99));
    var red='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>';
    var gry='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>';
    if(step===99)o+=G(.4+i*.01,red);
    else{var T=[0,12,21,30][step];o+=G(.4+i*.01,ko(T,red))+G(T,gry);}
  }
  o+=ko(12,tt(194,286,"残り 64個",.8,20,"nm"))+ko(21,tt(194,286,"残り 32個 (1/2)",12.4,20,"hv"))+ko(30,tt(194,286,"残り 16個 (1/4)",21.4,20,"hv"))+tt(194,286,"残り 8個 (1/8)",30.4,20,"hv");
  /* グラフ */
  var ox=430,oy=262,W=330,H=190,T=96;
  o+=G(3,'<path d="M'+ox+' '+(oy-H-16)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-22,"残りの割合",3.2,15,"mut","start")+tt(ox+W-30,oy+44,"経過時間",3.2,15,"mut");
  [[1,"1"],[.5,"1/2"],[.25,"1/4"],[.125,"1/8"]].forEach(function(r){var y=oy-H*r[0];o+=G(3.2,'<line x1="'+ox+'" y1="'+y+'" x2="'+(ox+W)+'" y2="'+y+'" style="stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 4"/>')+tt(ox-8,y+5,r[1],3.2,14,"mut","end");});
  [1,2,3].forEach(function(k){o+=tt(ox+k*T,oy+20,k+"回",3.2+k*.2,14,"mut");});
  var pts=[];for(i=0;i<=60;i++){var xx=i*T*3/60;pts.push((ox+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/T)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:3s;--dur:27s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  [[1,12],[2,21],[3,30]].forEach(function(p,j){var y=oy-H*Math.pow(.5,p[0]);o+=G(p[1],'<line x1="'+(ox+p[0]*T)+'" y1="'+oy+'" x2="'+(ox+p[0]*T)+'" y2="'+y+'" style="stroke:var(--flame);stroke-width:1.6;stroke-dasharray:4 3"/><circle cx="'+(ox+p[0]*T)+'" cy="'+y+'" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>');});
  o+=G(5,'<circle cx="'+ox+'" cy="'+(oy-H)+'" r="5" style="fill:var(--flame)"/>');
  o+=tt(ox+190,oy-H+4,"半減期 = 1回",5.4,18,"hv")+tt(560,330,"n回後: (1/2)ⁿ",36.4,24,"hv");
  return o;}},
/* 3 半減期の長さ */
{d:30,caps:[[0,"半減期は、放射性同位体の種類ごとに決まっていて、温度や圧力では変わりません。"],[8,"ヨウ素131は、約8日。医療に使われます。"],[15,"炭素14は、5730年。年代測定に使われます。"],[22,"ウラン238は、約45億年と、とても長い半減期です。"]],
 svg:function(){
  var o="",C=[[8,"ヨウ素131","¹³¹I","約8日","医療",.12],[15,"炭素14","¹⁴C","5730年","年代測定",.5],[22,"ウラン238","²³⁸U","約45億年","岩石の年代測定",1]];
  C.forEach(function(c,i){var x=40+i*250,te=c[0];
    o+=cardR(x,50,220,230,te)+tt(x+110,96,c[2],te+.2,38,"fx")+tt(x+110,124,c[1],te+.3,18,"nm");
    /* 半減期の長さ(時計ではなく棒) */
    o+=G(te+.6,'<rect x="'+(x+20)+'" y="146" width="180" height="16" rx="8" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:1.2"/>')+'<g class="grow" style="--d:'+(te+.8)+'s"><rect x="'+(x+20)+'" y="146" width="'+Math.max(6,Math.round(180*c[5]))+'" height="16" rx="8" style="fill:var(--flame)"/></g>';
    o+=tt(x+110,196,"半減期",te+1,15,"mut")+tt(x+110,230,c[3],te+1.2,28,"hv")+tt(x+110,264,c[4],te+1.6,17,"cl");});
  o+=tt(400,318,"半減期の長さは、種類ごとにちがう(棒は長さの目安)",.8,20,"hv");
  return o;}},
/* 4 年代測定のしくみ */
{d:38,caps:[[0,"宇宙線のはたらきで、大気中には、放射性同位体の炭素14が、つねに少しずつできています。"],[8,"植物は、二酸化炭素を取りこむので、生きている間、体内の炭素14の割合は、大気と同じで、一定です。"],[19,"枯れると、取りこみが止まり、体内の炭素14は、半減期5730年ごとに、半分になっていきます。"],[30,"残っている割合を測れば、枯れてからの年代がわかります。"]],
 svg:function(){
  var o="",tx=170,A=[[250,48,163,196],[300,86,177,214],[230,110,163,232],[330,70,177,246]];
  o+='<path d="M20 268 L420 268" style="stroke:var(--ink);stroke-width:3"/>';
  o+=G(.4,'<rect x="'+(tx-15)+'" y="170" width="30" height="98" style="fill:#9A6B43;stroke:var(--ink);stroke-width:1.6"/>');
  o+=ko(19,G(.4,'<circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx-38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx+38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386"/>'));
  o+=tt(300,28,"大気中の ¹⁴C",.8,17,"mut");
  A.forEach(function(a,i){var x=a[0],y=a[1],tx2=a[2],ty=a[3],te=8.6+i*1.8,dxx=tx2-x,dyy=ty-y;
    o+=ko(te,G(.6+i*.2,'<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>'));});
  /* 取りこみ: 同じ位置から幹へ移動する別の点を重ねる */
  A.forEach(function(a,i){var te=8.6+i*1.8,dxx=a[2]-a[0],dyy=a[3]-a[1];
    o+='<g class="trv" style="--d:'+te+'s;--dur:1.6s;--mx:'+dxx+'px;--my:'+dyy+'px"><g class="fadein" style="--d:'+te+'s"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g></g>';});
    o+=G(19,'<rect x="40" y="276" width="260" height="1" style="fill:none"/>');
  /* 枯れた後: 半分が別の原子(灰色)に */
  o+=G(24,'<circle cx="163" cy="196" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/><circle cx="163" cy="232" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(30,'<circle cx="177" cy="246" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=ko(19,tt(tx,296,"生きている木",8.4,18,"nm"));
  o+=tt(tx,296,"枯れた木",19.4,18,"nm");
  /* グラフ */
  var ox=470,oy=250,W=290,H=150;
  o+=G(.6,'<path d="M'+ox+' '+(oy-H-18)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-24,"体内の ¹⁴C の割合",.8,15,"mut","start")+tt(ox+W-24,oy+28,"時間",.8,15,"mut");
  o+='<path class="draw" pathLength="1" d="M'+ox+' '+(oy-H)+' L'+(ox+120)+' '+(oy-H)+'" style="--d:8s;--dur:11s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  var pts=[];for(var i=0;i<=40;i++){var xx=i*170/40;pts.push((ox+120+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/60)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:19s;--dur:11s;stroke:var(--flame);stroke-width:3;fill:none"/>';
  o+=tt(ox+60,oy-H+26,"一定",12,17,"hv")+G(19,'<line x1="'+(ox+120)+'" y1="'+(oy-H-12)+'" x2="'+(ox+120)+'" y2="'+oy+'" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>')+tt(ox+120,oy+20,"枯れる",19.4,14,"mut");
  o+=tt(ox+215,oy-H+40,"半分ずつ減る",22,17,"hv");
  return o;}},
/* 5 年代測定の計算 */
{d:40,caps:[[0,"木が枯れてからの時間と、炭素14の割合の関係です。5730年ごとに、半分になります。"],[22,"遺跡から出た木片の炭素14の割合が、生きている木の 1/4 だったとします。"],[29,"1/4 は、半減期2回分です。5730年 × 2 = 11460年前に枯れた木だとわかります。"]],
 svg:function(){
  var o="",S=[["生きている木","0年",1,.4],["半減期1回","5730年後",.5,5],["半減期2回","11460年後",.25,11],["半減期3回","17190年後",.125,17]];
  S.forEach(function(s,i){var x=20+i*192,te=s[3];
    o+=cardR(x,44,176,206,te)+tt(x+88,76,s[0],te+.2,17,"nm")+G(te+.3,'<rect x="'+(x+38)+'" y="88" width="100" height="26" rx="6" style="fill:#B68350;stroke:var(--ink);stroke-width:1.4"/><ellipse cx="'+(x+138)+'" cy="101" rx="6" ry="13" style="fill:#D9B58A;stroke:var(--ink);stroke-width:1.2"/>');
    var nr=Math.round(8*s[2]);
    for(var j=0;j<8;j++){var dx=x+36+(j%4)*34,dy=140+Math.floor(j/4)*34;
      o+=G(te+.5+j*.1,'<circle cx="'+dx+'" cy="'+dy+'" r="11" style="fill:'+(j<nr?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.2"/>');}
    o+=tt(x+88,226,s[1],te+1.2,19,"hv");
    if(i<3)o+=arr1(x+178,150,x+190,te+1.4);});
  o+=hlR(404,40,184,214,23);
  o+=tt(400,284,"炭素14が 1/4 → 半減期2回分",23,22,"hv")+tt(400,320,"5730年 × 2 = 11460年前",30,24,"hv");
  return o;}},
/* 6 まとめ */
{d:20,caps:[[0,"放射性同位体と半減期を、まとめます。"],[5,"放射性同位体は、放射線を出して、別の原子に変わります。"],[11,"半減期は、原子の数が半分になる時間で、元素ごとに決まっています。n回後は (1/2)ⁿ です。"]],
 svg:function(){
  var o="";
  o+=cardR(60,40,680,70,.3)+tt(400,84,"放射性同位体 = 放射線を出して別の原子に変わる同位体",.6,22,"hv");
  o+=cardR(60,126,680,70,5)+tt(400,170,"半減期 = 原子の数が半分になるまでの時間",5.4,22,"hv");
  o+=cardR(60,212,680,70,11)+tt(400,256,"n回後の残り = はじめの (1/2)ⁿ   例: ¹⁴C は 5730年",11.4,22,"hv");
  return o;}}
];
addHd2(L5S,1,[[0,10,"放射性同位体"],[10,28,"炭素14の変化"],[28,42,"放射線"]]);
addHd2(L5S,2,[[0,10,"半減期とは"],[10,46,"半減期の変化"]]);
addHd2(L5S,3,[[0,30,"半減期の長さ"]]);
addHd2(L5S,4,[[0,19,"炭素14と木"],[19,38,"枯れたあと"]]);
addHd2(L5S,5,[[0,22,"年代測定"],[22,40,"問題例"]]);
addHd2(L5S,6,[[0,20,"まとめ"]]);
addHd2(L5S,0,[[0,8,"発展・補足"]]);

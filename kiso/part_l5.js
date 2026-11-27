/* ========== 第2回 原子の構造 ========== */
function nuc(cx,cy,np,nn,d,r){
  r=r||9;var out="",n=np+nn,i,pos=[];
  var R=n<=1?0:(n<=4?r*1.2:r*2.05);
  for(i=0;i<n;i++){var a=(i/n)*2*Math.PI+0.5,rr=(n>4&&i>=n-1&&n>6)?0:R;pos.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)]);}
  var kinds=[];for(i=0;i<np;i++)kinds.push(1);for(i=0;i<nn;i++)kinds.push(0);
  /* 交互に並べる */
  var order=[];var a1=np,a2=nn;for(i=0;i<n;i++){if((i%2==0&&a1>0)||a2==0){order.push(1);a1--;}else{order.push(0);a2--;}}
  order.forEach(function(k,i){out+=dotc(pos[i][0].toFixed(1),pos[i][1].toFixed(1),r,k?"var(--flame)":CK,d,1.3);});
  return out;
}

function pt(x,y,k,d,fx,fy,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px">'+s+'</g>';}
function ptS(x,y,k,d,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return G(d,s);}
function ringO(cx,cy,R,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="shell" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/></g>';}
function orbE(cx,cy,R,d,per,ph,r){var x=(R*Math.cos(ph)).toFixed(1),y=(R*Math.sin(ph)).toFixed(1);return '<g class="fadein" style="--d:'+d+'s"><g transform="translate('+cx+' '+cy+')"><g class="orb" style="--dur:'+per+'s;--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(r||6.5)+'" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/></g></g></g>';}
function hlR(x,y,w,h,d){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:none;stroke:var(--flame);stroke-width:3"/>');}
/* 原子核の座標: 中心+外周6 (7個) */
function slot7(cx,cy,R){var a=[];for(var i=0;i<6;i++){var t=i*Math.PI/3+.5;a.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]);}a.push([cx,cy]);return a;}
function fl(p,cx,cy,k){var dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1;return [Math.round(dx/L*150+(k%2?60:-60)),Math.round(dy/L*110-40)];}

var L5=[
{d:6,caps:[[0,"第5回は、原子の中身を見ていきます。"]],svg:title1("陽子・中性子・電子・質量数・同位体・イオン")},
/* 1 原子の構造 */
{d:34,caps:[[0,"原子の中心には、原子核があります。"],[5,"原子核は、陽子と中性子でできています。"],[11,"陽子は正(+)の電気をもち、中性子は電気をもちません。"],[17,"原子核のまわりを、負(−)の電気をもつ電子が回っています。"],[25,"陽子の数と電子の数は等しいので、原子全体では、電気的に中性です。"]],
 svg:function(){
  var o="",cx=240,cy=170,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=G(.4,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>')+tt(cx,36,"原子核",.6,22,"hv")+line1(cx,44,cx,134,.8,"var(--muted)",1.4);
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,5.6+i*.8,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,8+i*.8,f[0],f[1],10);});
  o+=ringO(cx,cy,56,17)+ringO(cx,cy,92,17.4);
  o+=orbE(cx,cy,56,17.6,3,0,6.5)+orbE(cx,cy,56,17.9,3,Math.PI,6.5)+orbE(cx,cy,92,18.2,6,1.2,6.5);
  o+=cardR(470,50,290,230,11);
  o+=ptS(510,100,1,11.4,12)+tt(540,108,"陽子 (+)",11.4,22,"nm","start")+
     ptS(510,170,0,12.6,12)+tt(540,178,"中性子 (電気なし)",12.6,20,"nm","start")+
     dotc(510,240,7,"var(--accent)",18,1)+tt(540,248,"電子 (−)",18,22,"nm","start");
  o+=tt(400,322,"陽子(+)3個 と 電子(−)3個 がつり合って、中性",26,22,"hv");
  return o;}},
/* 2 質量(天秤) */
{d:30,caps:[[0,"陽子と中性子の質量は、ほぼ同じです。天秤にのせると、つり合います。"],[7,"電子をのせると、天秤は陽子のほうへ傾きます。電子の質量は、とても小さいのです。"],[15,"電子が約1840個で、やっと陽子1個ぶんの質量です。"],[22,"原子の質量は、ほとんど原子核の質量で決まります。そこで、陽子の数と中性子の数の和を、質量数といいます。"]],
 svg:function(){
  var o="",pan=function(x){return '<path d="M'+x+' 0 L'+(x-48)+' 66 M'+x+' 0 L'+(x+48)+' 66" style="stroke:var(--ink);stroke-width:2;fill:none"/><path d="M'+(x-58)+' 66 L'+(x+58)+' 66" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/>';};
  o+='<path d="M400 110 L378 262 L422 262Z" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:2.5"/><rect x="340" y="262" width="120" height="10" rx="4" style="fill:var(--ink)"/>';
  var inner='<line x1="-190" y1="0" x2="190" y2="0" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>'+pan(-170)+pan(170);
  inner+=ptS(-170,46,1,.8,17)+ko(7,ptS(170,46,0,.8,17))+G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>');
  var dots="";for(var r=0;r<3;r++)for(var c=0;c<12;c++)dots+='<circle cx="'+(137+c*6)+'" cy="'+(56-r*6)+'" r="2.6" style="fill:var(--accent)"/>';
  inner=inner.replace(G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>'),ko(15.4,G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>')))+G(15.6,dots);
  o+='<g transform="translate(400 110)"><g class="tilt" style="--a:-9deg;--d:8.2s;--dur:1.6s"><g class="tilt" style="--a:9deg;--d:17s;--dur:1.8s">'+inner+'</g></g></g>';
  o+='<circle cx="400" cy="110" r="8" style="fill:var(--ink)"/>';
  o+=tt(230,296,"陽子",.8,22,"nm")+ko(7,tt(570,296,"中性子",.8,22,"nm"))+ko(15.4,tt(570,296,"電子",7.6,22,"nm"))+tt(570,296,"電子 約1840個",15.6,22,"hv");
  o+=tt(400,332,"質量数 = 陽子の数 + 中性子の数",23,24,"hv");
  return o;}},
/* 3 原子番号・質量数 */
{d:42,caps:[[0,"原子の中の陽子の数を、原子番号といいます。原子番号は、元素ごとに決まっています。"],[7.5,"リチウムの原子核を、つくってみましょう。まず、陽子が3個。"],[13,"陽子の数が、原子番号です。リチウムは、3です。"],[17,"つぎに、中性子が4個。"],[22.5,"陽子と中性子の数の和が、質量数です。3+4で、7です。"],[27,"電子は、陽子と同じ3個です。"],[33,"電子の数は、原子番号に等しいと覚えます。"]],
 svg:function(){
  var o="",cx=580,cy=150,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=tt(110,126,"7",.4,46,"fx")+tt(110,196,"3",.4,46,"fx")+tt(200,186,"Li",.4,74,"fxl")+tt(110,80,"質量数",.6,17,"mut")+tt(110,238,"原子番号",.6,17,"mut");
  o+=G(.5,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>');
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,8+i*1.1,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,17.6+i*1,f[0],f[1],10);});
  o+=tt(30,270,"陽子",8,17,"nm","start")+tt(30,298,"中性子",17.6,17,"nm","start")+tt(30,326,"電子",27,17,"nm","start");
  for(var i=0;i<3;i++)o+=dotc(112+i*22,264,8,"var(--flame)",8.6+i*1.1,1.2);
  for(i=0;i<4;i++)o+=dotc(112+i*22,292,8,CK,18.2+i*1,1.2);
  for(i=0;i<3;i++)o+=dotc(112+i*22,320,8,"var(--accent)",27.6+i*.5,1.2);
  o+=hlR(84,158,52,48,13)+tt(178,270,"= 3 (原子番号)",13,17,"hv","start");
  o+=hlR(84,88,52,46,24)+tt(206,298,"3 + 4 = 7 (質量数)",24,17,"hv","start");
  o+=tt(184,326,"= 3 (陽子と同じ)",29,17,"hv","start");
  o+=ringO(cx,cy,56,27)+ringO(cx,cy,92,27.2)+orbE(cx,cy,56,27.6,3,0,6.5)+orbE(cx,cy,56,28.1,3,Math.PI,6.5)+orbE(cx,cy,92,28.6,6,1.2,6.5);
  o+=tt(cx,292,"原子番号 = 陽子の数 = 電子の数",35,20,"hv");
  return o;}},
/* 4 同位体 */
{d:46,caps:[[0,"同じ元素でも、中性子の数が違う原子があります。"],[5,"水素の原子を、くらべましょう。どれも、陽子は1個、電子も1個です。"],[10.5,"水素の ¹H は、中性子が0個。質量数は1です。"],[15,"中性子が1個の水素は、質量数2の ²H です。"],[19,"中性子が2個なら、質量数3の ³H です。"],[24,"原子番号が同じで、質量数が異なる原子を、互いに同位体(アイソトープ)といいます。"],[31,"同位体どうしは、電子の数が同じなので、化学的性質はほぼ同じです。"],[37,"同位体の中には、放射線を出して別の原子に変わるものがあり、放射性同位体といいます。くわしくは、補足の動画で見ましょう。"]],
 svg:function(){
  var o="",X=[150,400,650],NM=["¹H","²H","³H"],cy=128;
  o+=ko(4.8,tt(400,160,"同じ元素でも、中性子の数がちがう原子がある?",.4,26,"hv"));
  var pos=[[[0,0,1]],[[-10,0,1],[10,0,0]],[[0,12,1],[-11,-7,0],[11,-7,0]]];
  X.forEach(function(x,i){
    o+=cardR(x-110,40,220,232,5+i*.3)+ringO(x,cy,52,6.4+i*.3)+orbE(x,cy,52,7+i*.3,3.5,i*1.3,6.5);
    pos[i].forEach(function(p,j){
      if(p[2])o+=ptS(x+p[0],cy+p[1],1,6+i*.3,10);
      else{var dd=[0,15.2,19.2+(j-1)*.7][i];o+=pt(x+p[0],cy+p[1],0,dd,(i%2?-70:70),-60,10);}
    });
    var t0=[10.8,15.8,20.4][i];
    o+=tt(x,216,NM[i],t0,32,"fx")+tt(x,240,"質量数 "+(i+1),t0+.3,17,"nm")+tt(x,262,"中性子 "+i+"個",t0+.6,17,"mut");
  });
  o+=G(24,'<rect x="24" y="34" width="752" height="244" rx="16" style="fill:none;stroke:var(--accent);stroke-width:2.4;stroke-dasharray:8 6"/>');
  o+=ko(31,tt(400,306,"原子番号(陽子の数)は同じ。質量数がちがう → 同位体",24.6,21,"hv"));
  o+=G(31.4,'<g>'+X.map(function(x){return '<circle cx="'+x+'" cy="'+cy+'" r="57" style="fill:none;stroke:var(--flame);stroke-width:3"/>';}).join('')+'</g>')+ko(36.5,tt(400,306,"電子の数が同じ → 化学的性質はほぼ同じ",31.6,21,"hv"));
  o+=tg("補足",37)+tt(400,308,"放射性同位体 → 補足の動画へ",37.4,21,"hv");
  return o;}},
/* 5 イオン */
{d:54,caps:[[0,"原子は電気的に中性ですが、電子を失ったり受け取ったりして、電気を帯びることがあります。"],[6,"電気を帯びた原子を、イオンといいます。"],[10,"ナトリウム原子と塩素原子で見てみましょう。どちらも、陽子と電子が同じ数で、中性です。"],[17,"ナトリウム原子が電子を1個失うと、ナトリウムイオン Na⁺ になります。"],[23,"塩素原子は、その電子を受け取って、塩化物イオン Cl⁻ になります。"],[30,"電子を失って、正(+)の電気を帯びたものを陽イオン、受け取って、負(−)の電気を帯びたものを陰イオンといいます。"],[38,"電子が2個出入りすれば、2+ や 2−になります。出入りした電子の数が、電荷の大きさです。"],[46,"陽子の数は変わらないので、イオンになっても元素は同じです。"]],
 svg:function(){
  var o="",nx=200,cx2=600,cy=142;
  o+=cardR(60,62,280,236,.3)+cardR(460,62,280,236,.3);
  o+=G(.4,'<circle cx="'+nx+'" cy="'+cy+'" r="50" style="fill:'+CE+';stroke:var(--ink);stroke-width:1.8"/><circle cx="'+cx2+'" cy="'+cy+'" r="56" style="fill:'+CO+';stroke:var(--ink);stroke-width:1.8"/>');
  o+=ringO(nx,cy,76,.5)+ringO(cx2,cy,82,.5);
  o+=ko(17.8,tt(nx,cy+8,"Na",.6,26,"atxb"))+tt(nx,cy+8,"Na⁺",18,26,"atxb")+ko(22.6,tt(cx2,cy+8,"Cl",.6,26,"atxb"))+tt(cx2,cy+8,"Cl⁻",22.8,26,"atxb");
  /* 電子: Naのまわりを回り、1周期4s、t=17.4で右端 → 塩素へ移動 */
  o+='<g class="fadein" style="--d:.4s"><g transform="translate('+nx+' '+cy+')"><g class="out" style="--d:17.4s"><g class="orb" style="--dur:4s;--d:.4s"><circle cx="0" cy="-76" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g></g>';
  o+='<g class="fadein" style="--d:17.4s"><g class="out" style="--d:22.4s"><g class="trv" style="--d:17.4s;--dur:5s;--mx:'+(cx2-82-(nx+76))+'px;--my:0px"><circle cx="'+(nx+76)+'" cy="'+cy+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g>';
  o+=orbE(cx2,cy,82,22.4,4,Math.PI,7);
  o+=ko(17.8,tt(nx,248,"陽子11 ・ 電子11",.8,18,"nm"))+tt(nx,248,"陽子11 ・ 電子10",18,18,"hv");
  o+=ko(22.8,tt(cx2,248,"陽子17 ・ 電子17",.8,18,"nm"))+tt(cx2,248,"陽子17 ・ 電子18",23,18,"hv");
  o+=ko(17.8,tt(nx,282,"電荷 0",1.2,22,"nm"))+tt(nx,282,"電荷 +1",18,22,"hv")+ko(22.8,tt(cx2,282,"電荷 0",1.2,22,"nm"))+tt(cx2,282,"電荷 −1",23,22,"hv");
  o+=ko(16,tt(400,112,"電気を帯びた原子 = イオン",6.4,22,"hv"));
  o+=tt(nx,44,"陽イオン",30.4,26,"hv")+tt(cx2,44,"陰イオン",33.6,26,"hv");
  o+=ko(45.6,tt(400,328,"電子2個の出入り → 2+ ・ 2−",38.4,22,"hv"));
  o+=hlR(104,226,192,28,46)+hlR(504,226,192,28,46.4)+tt(400,330,"陽子の数は変わらない → 元素は同じ",46.8,22,"hv");
  return o;}},
/* 6 まとめ */
{d:24,caps:[[0,"原子をつくる3つの粒子を整理します。"],[6,"陽子と中性子は原子核に、電子は原子核のまわりにあります。"],[13,"原子番号は陽子の数、質量数は陽子と中性子の数の和です。同位体は、原子番号が同じで、質量数がちがう原子です。"]],
 svg:function(){
  var rows=[["粒子","電気","質量(陽子=1)"],["陽子","+1","1"],["中性子","0","ほぼ 1"],["電子","−1","約 1/1840"]],o="";
  rows.forEach(function(r,i){var y=34+i*62;o+=cardR(60,y,680,54,.3+i*.5)+tt(150,y+36,r[0],.5+i*.5,i?24:19,i?"nm":"mut","start")+tt(400,y+36,r[1],.6+i*.5,i?26:19,i?"fx":"mut")+tt(560,y+36,r[2],.7+i*.5,i?22:19,i?"nm":"mut","start");});
  o+=ptS(105,34+62+27,1,1,13)+ptS(105,34+124+27,0,1.5,13)+orbE(105,34+186+27,16,2,2,0,6)+G(2,'<circle cx="105" cy="'+(34+186+27)+'" r="3" style="fill:var(--ink)"/>');
  o+=tt(400,316,"質量数 = 陽子 + 中性子  /  原子番号 = 陽子 = 電子",6.4,22,"hv");
  return o;}}
];
addHd2(L5,1,[[0,5,"原子核"],[5,17,"陽子・中性子"],[17,34,"電子"]]);
addHd2(L5,2,[[0,22,"粒子の質量"],[22,30,"質量数"]]);
addHd2(L5,3,[[0,7.5,"原子番号"],[7.5,22.5,"原子番号:陽子"],[22.5,27,"質量数"],[27,42,"電子の数"]]);
addHd2(L5,4,[[0,24,"水素の同位体"],[24,46,"同位体"]]);
addHd2(L5,5,[[0,17,"イオンとは"],[17,30,"電子の移動"],[30,38,"陽イオン・陰イオン"],[38,54,"電荷と元素"]]);
addHd2(L5,6,[[0,24,"まとめ"]]);

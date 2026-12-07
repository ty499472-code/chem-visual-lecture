/* ========== 第4回 状態変化と熱運動 ========== */
function ptc(x,y,r,col,d,mx,my,dur){return G(d,'<g class="jit" style="--d:'+d+'s;--mx:'+mx+'px;--my:'+my+'px;--dur:'+dur+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g>');}
/* 壁にあたって跳ね返りながら動く粒子(長方形 x0..x1, y0..y1 の中。速さ vx,vy は 1秒あたりの距離。sx,sy は最初の位置) */
function bnc(x0,y0,x1,y1,r,col,d,vx,vy,sx,sy){
  var W=x1-x0-2*r,H=y1-y0-2*r,px=W/vx,py=H/vy,fx=Math.min(1,Math.max(0,(sx-x0-r)/W)),fy=Math.min(1,Math.max(0,(sy-y0-r)/H));
  return G(d,'<g class="bx" style="--d:'+d+'s;--rx:'+W.toFixed(1)+'px;--px:'+px.toFixed(2)+'s;--ph:'+(fx*px).toFixed(2)+'s"><g class="by" style="--d:'+d+'s;--rx:'+H.toFixed(1)+'px;--px:'+py.toFixed(2)+'s;--ph:'+(fy*py).toFixed(2)+'s"><circle cx="'+(x0+r)+'" cy="'+(y0+r)+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g></g>');
}
/* 分子の図(mol)などを、壁で跳ね返りながら動かす。inner は原点(0,0)中心で描いたもの */
function bncG(x0,y0,x1,y1,r,d,vx,vy,sx,sy,inner){
  var W=x1-x0-2*r,H=y1-y0-2*r,px=W/vx,py=H/vy,fx=Math.min(1,Math.max(0,(sx-x0-r)/W)),fy=Math.min(1,Math.max(0,(sy-y0-r)/H));
  return G(d,'<g class="bx" style="--d:'+d+'s;--rx:'+W.toFixed(1)+'px;--px:'+px.toFixed(2)+'s;--ph:'+(fx*px).toFixed(2)+'s"><g class="by" style="--d:'+d+'s;--rx:'+H.toFixed(1)+'px;--px:'+py.toFixed(2)+'s;--ph:'+(fy*py).toFixed(2)+'s"><g transform="translate('+(x0+r)+' '+(y0+r)+')">'+inner+'</g></g></g>');
}
function bpos(lo,hi,r,v,s,t){var W=hi-lo-2*r,px=W/v,f=Math.min(1,Math.max(0,(s-lo-r)/W)),u=((f*px+t)/px)%2;return lo+r+W*(u<=1?u:2-u);}
function lcg(seed){var s=seed;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
function ok(x,y,good,d){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="14" style="fill:'+(good?'var(--accent)':'#C8203F')+'"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(good?'○':'×')+'</text>');}
var L4=[
{d:6,caps:[[0,"第4回は、物質の三態と、粒子の熱運動、そして水の状態変化を学びます。"]],svg:title1("三態・熱運動・絶対温度・加熱曲線")},
/* 1 三態 */
{d:54,caps:[[0,"物質は、温度や圧力によって、固体、液体、気体の3つの状態をとります。この3つの状態を、物質の三態といいます。"],[10,"固体では、粒子は一定の位置に固定されて、小さく振動しています。体積は一定です。"],[24,"液体では、粒子は位置を変えながら、ゆっくり動いています。容器の下にたまり、体積は一定です。"],[38,"気体では、粒子は自由に飛びまわっています。容器いっぱいに広がります。"],[48,"三態の間で状態が変わることを、状態変化といいます。"]],
 svg:function(){
  var o="",R=lcg(7);
  var names=["固体","液体","気体"],T=[["位置が固定され、小さく振動","体積は一定"],["位置を変えながら、ゆっくり動く","体積は一定"],["自由に飛びまわる","容器いっぱいに広がる"]];
  var D=[8,22,36];
  names.forEach(function(n,i){var x0=20+i*260;
    o+=cardR(x0,50,240,252,D[i]-8+.4)+tt(x0+120,84,n,D[i]-7,26,"nm");
    if(i===1)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104" style="'+KS+'"/><rect x="'+(x0+31)+'" y="140" width="178" height="77" style="fill:#BFE0F0;opacity:.6"/>');
    if(i===2)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104 Z" style="'+KS+'"/>');
    if(i===0){for(var r=0;r<4;r++)for(var c=0;c<5;c++)o+=ptc(x0+56+c*32,128+r*22,5.5,"#9DB7E8",D[i]-5+(r*5+c)*.04,1.2,1,.12+((r+c)%3)*.02);}
    if(i===1){for(var k=0;k<24;k++)o+=bnc(x0+32,142,x0+208,217,5.5,"#9DB7E8",D[i]-5+k*.03,12+(k%4)*3,8+(k%3)*3,x0+44+((k%8)*20)+(R()*6-3),156+Math.floor(k/8)*22+(R()*6-3));}
    if(i===2){var P=[[44,120,150,110],[190,126,120,150],[60,196,170,90],[180,200,130,130],[116,116,110,170],[120,200,190,100],[40,160,140,120],[150,150,100,140],[90,170,130,110],[60,126,150,90]];P.forEach(function(q,k){o+=bnc(x0+31,106,x0+209,216,5,"#9DB7E8",D[i]-5+k*.05,q[2]*.8,q[3]*.8,x0+q[0],q[1]);});}
    T[i].forEach(function(t,k){o+=tt(x0+120,244+k*20,t,D[i]+.5+k*.5,14,"cl");});
  });
  o+=tg("物質の三態",.4);
  return o;}},
/* 2 状態変化の名称 */
{d:64,caps:[[0,"三態の間の状態変化には、それぞれ名前があります。状態変化では、物質の種類は変わりません。このような変化を、物理変化といいます。"],[12,"固体が液体になる変化を融解、その逆を凝固といいます。融解が起こる温度が融点、凝固が起こる温度が凝固点で、同じ温度です。"],[26,"液体が気体になる変化を蒸発、その逆を凝縮といいます。"],[36,"固体が、液体にならずに、直接気体になる変化を昇華といいます。その逆に、気体が直接固体になる変化は、凝華といいます。"],[50,"昇華しやすい物質は、ドライアイス、ヨウ素、ナフタレンです。入試で問われます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var B=[[40,"固体","#9DB7E8"],[330,"液体","#BFE0F0"],[620,"気体","#EAF3F7"]];
  B.forEach(function(b,i){o+=G(.4+i*.4,'<rect x="'+b[0]+'" y="150" width="140" height="90" rx="12" style="fill:'+b[2]+';stroke:var(--ink);stroke-width:2"/><text x="'+(b[0]+70)+'" y="206" text-anchor="middle" class="nm" style="font-size:28px">'+b[1]+'</text>');});
  /* 融解/凝固 */
  o+=arr1(190,176,320,13)+tt(255,164,"融解",13.2,18,"hv")+G(13.4,'<path d="M320 214 L192 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M180 214 L192 207 L192 221 Z" style="fill:var(--ink)"/>')+tt(255,240,"凝固",13.6,18,"hv");
  o+=arr1(480,176,610,27)+tt(545,164,"蒸発",27.2,18,"hv")+G(27.4,'<path d="M610 214 L482 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M470 214 L482 207 L482 221 Z" style="fill:var(--ink)"/>')+tt(545,240,"凝縮",27.6,18,"hv");
  /* 昇華: 上の弧 / 凝華: 下の弧 */
  o+=G(38,'<path d="M110 146 C110 50 690 50 690 140" style="stroke:var(--flame);stroke-width:3;fill:none"/><path d="M690 148 L682 134 L698 134 Z" style="fill:var(--flame)"/>')+tt(400,76,"昇華(固体→気体)",38.4,20,"hv");
  o+=G(42,'<path d="M690 246 C690 340 110 340 110 252" style="stroke:var(--accent);stroke-width:3;fill:none"/><path d="M110 244 L102 258 L118 258 Z" style="fill:var(--accent)"/>')+tt(400,310,"凝華(気体→固体)",42.4,20,"hv");
  o+=tt(255,268,"(同じ温度: 融点=凝固点)",16,14,"cl");
  o+=tg("状態変化",1);
  return o;}},
/* 3 拡散 */
{d:40,caps:[[0,"物質をつくる粒子は、固体、液体、気体のどの状態でも、たえず動いています。粒子の振動や直進などの運動を、熱運動といいます。"],[12,"気体では、粒子が熱運動によって、空間へ広がっていきます。この現象を、拡散といいます。においが広がるのも、拡散です。"],[28,"熱運動は、気体の状態で最も激しくなります。固体では、位置は固定されたまま、振動する程度です。"]],
 svg:function(){
  var o="",R=lcg(11);
  o+=cardR(30,60,500,240,.4);
  o+=ko(28,G(.6,'<rect x="50" y="76" width="460" height="208" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>'));
  for(var k=0;k<22;k++){var sx=62+R()*80,sy=96+R()*168,vx=110+R()*60,vy=90+R()*60,d0=2+k*.05,vx2=vx*1.1,
      x1=bpos(52,150,4.5,vx,sx,14-d0),y1=bpos(78,282,4.5,vy,sy,14-d0);
    o+=ko(14,bnc(52,78,150,282,4.5,"#C69B5E",d0,vx,vy,sx,sy))+ko(28,bnc(52,78,508,282,4.5,"#C69B5E",14,vx2,vy,x1,y1));}
  o+=ko(14,G(.6,'<line x1="152" y1="77" x2="152" y2="283" style="stroke:var(--ink);stroke-width:4"/>')+tt(174,100,"しきり",.8,15,"hv","start")+tt(174,122,"(中の粒子は左だけ)",1,13,"cl","start"));
  o+=ko(20,G(14,tt(300,160,"しきりを外すと…",14,15,"hv")));
  o+=ko(28,tt(280,52,"気体の粒子が広がる(拡散)",14,15,"cl"));
  /* 28秒〜: 状態による熱運動の違い(固体は小さく振動、液体はすべる、気体は飛びまわる) */
  var bx0=[50,215,380],bw=150,by=100,bh=136,e,q;
  [["固体","小さく振動"],["液体","位置を変えて動く"],["気体","飛びまわる"]].forEach(function(n,i){
    var x=bx0[i],g=28+i*3,r=0;q=tt(x+75,88,n[0],g,20,"hv")+G(g,'<rect x="'+x+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
    if(i===1)q+=G(g,'<rect x="'+(x+1)+'" y="140" width="'+(bw-2)+'" height="95" style="fill:#BFE0F0;opacity:.6"/>');
    if(i===0)for(e=0;e<12;e++)q+=ptc(x+30+(e%4)*30,124+Math.floor(e/4)*34,4.5,"#9DB7E8",g+.3+e*.03,1.1,.9,.11+(e%3)*.02);
    if(i===1)for(e=0;e<12;e++)q+=bnc(x+1,141,x+bw-1,by+bh-1,4.5,"#9DB7E8",g+.3+e*.03,11+(e%4)*3,8+(e%3)*3,x+22+(e%4)*36+(e*7%9)-4,160+Math.floor(e/4)*28);
    if(i===2){[[24,118,150,110],[126,122,120,160],[28,214,170,100],[124,216,130,140],[76,112,110,180]].forEach(function(t,k){q+=bnc(x+1,by+1,x+bw-1,by+bh-1,4.5,"#9DB7E8",g+.3+k*.04,t[2]*.8,t[3]*.8,x+t[0],t[1]);});}
    q+=tt(x+75,262,n[1],g+.6,15,"cl");
    o+=q;
  });
  o+=tt(280,288,"熱運動:  小 → 大",34,16,"hv");
  o+=cardR(550,60,230,240,.6);
  [["熱運動","粒子の振動・直進などの運動",1],["拡散","熱運動で粒子が広がる現象",14],["最も激しいのは","気体の状態",28]].forEach(function(r,i){var y=92+i*52;o+=tt(565,y,r[0],r[2]+.2,15,"hv","start")+tt(565,y+22,r[1],r[2]+.6,14,"cl","start");});
  return o;}},
/* 4 温度 */
{d:48,caps:[[0,"同じ状態でも、温度が高いほど、粒子の熱運動は激しくなります。"],[12,"熱運動の大きさを表す尺度が、絶対温度です。単位はケルビンで、記号は K です。"],[22,"セルシウス温度 t ℃ に 273 を足すと、絶対温度 T K になります。0℃は273 K、100℃は373 K です。"],[34,"−273℃は 0 K で、絶対零度といいます。熱運動が停止するとみなされる温度で、これより低い温度は存在しません。"]],
 svg:function(){
  var o="",R=lcg(5);
  [[30,"低温",.5,4,3,.9],[250,"高温",3,22,16,.25]].forEach(function(b,i){
    o+=cardR(b[0],60,200,230,b[2]-.2)+tt(b[0]+100,92,b[1],b[2],20,"hv");
    o+=G(b[2],'<rect x="'+(b[0]+14)+'" y="108" width="172" height="164" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
    for(var k=0;k<8;k++)o+=bnc(b[0]+15,109,b[0]+185,271,5,i?"#E8651A":"#9DB7E8",b[2]+.2+k*.05,(i?230:36)*(1+.15*(k%3)),(i?190:30)*(1-.1*(k%2)),b[0]+40+(k%4)*38+R()*6,140+Math.floor(k/4)*72+R()*10);
  });
  o+=cardR(470,60,310,230,12);
  o+=G(12.4,'<line x1="520" y1="80" x2="520" y2="270" style="stroke:var(--ink);stroke-width:3"/>');
  [[256,"0 K","−273℃ 絶対零度",34],[188,"273 K","(0℃)",22],[130,"373 K","(100℃)",22.6]].forEach(function(t,i){o+=G(t[3]-.4,'<line x1="510" y1="'+t[0]+'" x2="530" y2="'+t[0]+'" style="stroke:var(--ink);stroke-width:3"/>')+tt(545,t[0]-2,t[1],t[3],20,"nm","start")+tt(545,t[0]+18,t[2],t[3]+.3,14,"cl","start");});
  o+=tt(630,100,"T[K] = t[℃] + 273",22.8,18,"hv");
  return o;}},
/* 5 加熱曲線 */
{d:64,caps:[[0,"1.013×10⁵ Pa のもとで、一定量の氷に、熱を加え続けたときの、温度の変化を見ます。"],[8,"氷の温度は上がっていき、0℃になると、融解が始まります。この温度が融点です。"],[19,"融解しているあいだは、氷と水が混じっていて、温度は0℃のまま変わりません。加えた熱が、粒子を固定している引力にうち勝つために使われるからです。"],[34,"すべて水になると、再び温度が上がります。"],[43,"100℃になると、沸騰が始まります。この温度が沸点です。沸騰しているあいだも、温度は100℃で一定です。"],[56,"すべて水蒸気になると、また温度が上がります。"]],
 svg:function(){
  var o="";
  o+=G(.3,'<line x1="76" y1="40" x2="76" y2="296" style="stroke:var(--ink);stroke-width:2.5"/><line x1="76" y1="296" x2="610" y2="296" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(98,60,"温度",.5,15,"mut","middle")+tt(610,320,"加えた熱量",.5,15,"mut","end");
  o+=G(.6,'<line x1="70" y1="232" x2="610" y2="232" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/><line x1="70" y1="112" x2="610" y2="112" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>')+tt(66,237,"0℃",.7,15,"cl","end")+tt(66,117,"100℃",.7,15,"cl","end");
  function seg(d,dur,pts,col){return '<path d="'+pts+'" pathLength="1" class="draw" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:5;fill:none;stroke-linecap:round"/>';}
  var SG=[[8,5,90,270,170,232,"#4A7FD6"],[13,21,170,232,300,232,"#2E9E6B"],[34,9,300,232,390,112,"#4A7FD6"],[43,13,390,112,520,112,"#2E9E6B"],[56,6,520,112,600,52,"#4A7FD6"]];
  SG.forEach(function(s,k){o+=seg(s[0],s[1],"M"+s[2]+" "+s[3]+" L"+s[4]+" "+s[5],s[6]);
    var nx=SG[k+1]?SG[k+1][0]:64;
    o+=ko(nx,G(k?s[0]:.8,'<g class="trv" style="--d:'+s[0]+'s;--dur:'+s[1]+'s;--mx:'+(s[4]-s[2])+'px;--my:'+(s[5]-s[3])+'px"><circle cx="'+s[2]+'" cy="'+s[3]+'" r="7" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/></g>'));});
  o+=tt(112,240,"氷",8.5,16,"hv","middle")+tt(235,252,"氷+水(融解)",19,15,"hv","middle")+tt(385,200,"水",36,16,"hv","middle")+tt(455,134,"水+水蒸気(沸騰)",46,15,"hv","middle")+tt(535,84,"水蒸気",58,16,"hv","middle");
  o+=tt(250,278,"融点 0℃",14,15,"cl","middle")+tt(455,98,"沸点 100℃",44,15,"cl","middle");
  /* 右: 水分子のようす。グラフの進みに合わせて、温度と分子の動きが変わる */
  (function(){
    var rr=lcg(41),i,c,r,n,q="",base=[],liq=[],rot=[],ts=[],te=[],SC=.45;
    for(i=0;i<9;i++){c=i%3;r=Math.floor(i/3);base.push([672+c*30,196+r*22]);liq.push([662+c*42+(rr()-.5)*14,206+r*16+(rr()-.5)*6]);rot.push(Math.round((rr()-.5)*70));ts.push(21+i*1.1);te.push(21+i*1.1+3.5);}
    var M=function(d){return function(x,y,k){return mol("H2O",x,y,SC,d,rot[k]);};};
    var vb=function(ax,dur,d,inner){return '<g class="vib" style="--ax:'+ax+'px;--ay:'+ax+'px;--dur:'+dur+'s;--d:'+d+'s">'+inner+'</g>';};
    q+=cardR(626,36,158,262,.4)+tt(705,56,"いまの温度",.5,12,"mut");
    q+=G(.6,'<rect class="glass" x="640" y="98" width="130" height="154" rx="8"/>');
    /* 温度の表示 */
    var T=[[.8,8,"−3℃"],[8,9.7,"−3℃"],[9.7,11.4,"−2℃"],[11.4,13,"−1℃"],[13,34,"0℃"]],k;
    for(k=1;k<=10;k++)T.push([34+(k-1)*.9,k<10?34+k*.9:56,(k*10)+"℃"]);
    [[56,58,"110℃"],[58,60,"120℃"],[60,64,"130℃"]].forEach(function(t){T.push(t);});
    T.forEach(function(t,m){q+=(m===0?G(t[0],ko(t[1],tt(705,86,t[2],t[0],24,"hv"))):G(t[0],ko(t[1],tt(705,86,t[2],t[0],24,"hv"))));});
    /* 氷: 引力(破線)で固定され、温度が上がるほど振動が激しくなる */
    var bonds=[],bi=0;
    for(i=0;i<9;i++){c=i%3;r=Math.floor(i/3);
      if(c<2)bonds.push([base[i][0]+9,base[i][1],base[i+1][0]-9,base[i+1][1],Math.min(ts[i],ts[i+1])-.3]);
      if(r<2)bonds.push([base[i][0],base[i][1]+7,base[i+3][0],base[i+3][1]-7,Math.min(ts[i],ts[i+3])-.3]);}
    bonds.forEach(function(b){q+=ko(b[4],G(.9,'<line x1="'+b[0]+'" y1="'+b[1]+'" x2="'+b[2]+'" y2="'+b[3]+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:4 3"/>'));});
    for(i=0;i<9;i++){var b0=base[i],l=liq[i];
      q+=ko(8,G(.8,vb(1,.3,.8,M(.8)(b0[0],b0[1],i))));
      q+=ko(13,G(8,vb(2.4,.2,8,M(8)(b0[0],b0[1],i))));
      q+=ko(ts[i],G(13,vb(3.6,.14,13,M(13)(b0[0],b0[1],i))));
      /* 融解: 引力が切れた分子から、動きだす */
      q+=ko(te[i],G(ts[i],'<g class="trv" style="--d:'+ts[i]+'s;--dur:3.5s;--mx:'+(l[0]-b0[0]).toFixed(1)+'px;--my:'+(l[1]-b0[1]).toFixed(1)+'px">'+vb(3.6,.14,ts[i],M(ts[i])(b0[0],b0[1],i))+'</g>'));
      var tl=45+i*1.1,v1x=9+(i%4)*3,v1y=6+(i%3)*2,v2x=v1x*1.5,v2y=v1y*1.5,v3x=v2x*1.5,v3y=v2y*1.5,
          a1x=bpos(641,769,8,v1x,l[0],34-te[i]),a1y=bpos(196,250,8,v1y,l[1],34-te[i]),
          a2x=bpos(641,769,8,v2x,a1x,5),a2y=bpos(196,250,8,v2y,a1y,5),
          a3x=bpos(641,769,8,v3x,a2x,tl-39),a3y=bpos(196,250,8,v3y,a2y,tl-39),
          g1x=70+(i%3)*14,g1y=60+(i%2)*14,
          b1x=bpos(641,769,8,g1x,a3x,56-tl),b1y=bpos(100,250,8,g1y,a3y,56-tl);
      q+=ko(34,bncG(641,196,769,250,8,te[i],v1x,v1y,l[0],l[1],M(te[i])(0,0,i)));
      q+=ko(39,bncG(641,196,769,250,8,34,v2x,v2y,a1x,a1y,M(34)(0,0,i)));
      q+=ko(tl,bncG(641,196,769,250,8,39,v3x,v3y,a2x,a2y,M(39)(0,0,i)));
      q+=ko(56,bncG(641,100,769,250,8,tl,g1x,g1y,a3x,a3y,M(tl)(0,0,i)));
      q+=bncG(641,100,769,250,8,56,g1x*1.7,g1y*1.7,b1x,b1y,M(56)(0,0,i));}
    var lb=function(t0,t1,t){var z=tt(705,276,t,t0,11,"cl");return t1?G(t0,ko(t1,z)):G(t0,z);};
    q+=lb(.8,8,"氷:引力で固定されている")+lb(8,13,"温度が上がり、振動が激しくなる")+lb(13,21,"0℃:引力に打ち勝ちはじめる")+lb(21,34,"融解:引力が切れて、動きだす")+lb(34,43,"水:温度が上がり、速く動く")+lb(43,56,"沸騰:引力を切って、飛び出す")+lb(56,64,"水蒸気:さらに速く飛びまわる");
    o+=ko(64,q);
  })();
  return o;}},
/* 8 まとめ */
{d:36,caps:[[0,"状態変化と熱運動を、まとめます。"],[5,"状態変化の名称は、融解、凝固、蒸発、凝縮、昇華、凝華の6つです。"],[16,"熱運動は、気体で最も激しく、同じ状態なら、高温ほど激しくなります。"],[26,"絶対温度は、T=t+273 です。加熱曲線の平らな部分は、状態変化の最中です。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,740,70,.4)+tt(400,78,"状態変化の6つの名称",.6,17,"hv")+tt(400,106,"融解 ・ 凝固 ・ 蒸発 ・ 凝縮 ・ 昇華 ・ 凝華",6,20,"nm");
  o+=cardR(30,134,740,62,15)+tt(400,160,"熱運動 ― 気体で最も激しい / 同じ状態なら高温ほど激しい",16,17,"cl")+tt(400,184,"拡散:熱運動で粒子が広がる現象",18,15,"mut");
  o+=cardR(30,210,740,86,25)+tt(400,238,"絶対温度 T[K] = t[℃] + 273  (絶対零度 = 0 K = −273℃)",26,18,"nm")+tt(400,276,"加熱曲線の平らな部分:状態変化の最中(融点・沸点)",28,16,"cl");
  return o;}}
];
addHd2(L4,1,[[0,10,"物質の三態"],[10,24,"固体"],[24,38,"液体"],[38,48,"気体"],[48,54,"状態変化"]]);
addHd2(L4,2,[[0,12,"物理変化"],[12,26,"融解・凝固"],[26,36,"蒸発・凝縮"],[36,50,"昇華・凝華"],[50,64,"出題:昇華"]]);
addHd2(L4,3,[[0,12,"熱運動"],[12,28,"拡散"],[28,46,"熱運動の激しさ"]]);
addHd2(L4,4,[[0,12,"温度と熱運動"],[12,22,"絶対温度"],[22,34,"換算"],[34,48,"絶対零度"]]);
addHd2(L4,5,[[0,8,"加熱曲線"],[8,19,"氷→融解"],[19,34,"融解中"],[34,43,"水の加熱"],[43,56,"沸騰"],[56,64,"水蒸気"],[64,74,"融解熱・蒸発熱"]]);
addHd2(L4,6,[[0,36,"まとめ"]]);

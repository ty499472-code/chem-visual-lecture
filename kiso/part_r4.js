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
/* 5(→) 計算と式を問いかけの後ろに追加するため、ここでは後ろの3枚を作る */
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

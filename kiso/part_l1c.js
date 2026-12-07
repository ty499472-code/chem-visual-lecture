/* ===== 第1回 補足(図録): 融点・沸点 / 均一・不均一 ===== */
L1.splice(10,0,
/* 10 水の加熱曲線(-3℃の氷から)+水分子の拡大図(グラフに合わせて変わる) */
{d:72,caps:[[0,"氷を、−3℃から加熱して、水の温度の変化を調べます。右の図は、水分子のようすを拡大したものです。氷は固体、水は液体、水蒸気は気体です。"],[9,"−3℃の氷を加熱すると、温度が上がります。氷の分子は、決まった位置で振動していて、温度が上がるほど、その振動が激しくなります。"],[15,"0℃になると、激しく振動する分子が、氷を形づくっている分子どうしの引力を、ふり切りはじめます。氷が、とけはじめます。氷と水が混じっている間は、加熱を続けても、温度は0℃のまま上がりません。"],[28,"すべて水になると、ふたたび温度が上がります。液体の水では、温度が上がるほど、分子が速く動きまわります。"],[38,"100℃になると、液体の分子が、勢いよく飛び出して、気体の水蒸気になりはじめます。水と水蒸気が混じっている間も、加熱を続けて、温度は100℃のままです。"],[51,"すべて水蒸気になると、また温度が上がります。気体の分子は、温度が上がるほど、さらに速く飛びまわります。"],[62,"このように、状態が変わっている間は、加熱しても温度が上がりません。このわけは、第4回の「状態変化と熱運動」で、くわしく学びます。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  o+=tt(80,125,"100",.5,14,"mut","end")+tt(80,255,"0",.5,14,"mut","end")+tt(80,271,"−3",.5,12,"mut","end");
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/><line x1="90" y1="250" x2="520" y2="250" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+=G(15,'<rect x="130" y="241" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>')+G(38,'<rect x="330" y="111" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>');
  var sg=function(d,dur,path,col){return '<path class="draw" pathLength="1" d="'+path+'" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:4.5;fill:none;stroke-linecap:round"/>';};
  o+=sg(9,3.5,"M90 254 L130 250","var(--accent)")+sg(15,12,"M130 250 L250 250","#E8782A")+sg(28,9,"M250 250 L330 120","var(--accent)")+sg(38,12,"M330 120 L450 120","#E8782A")+sg(51,10,"M450 120 L500 70","var(--accent)");
  o+=tt(104,236,"氷",9.2,14,"hv","middle")+tt(150,278,"氷と水が混じっている",16,14,"cl","start")+tt(318,214,"水",28.5,14,"hv","start")+tt(380,102,"水と水蒸気が混じっている",39,14,"cl","middle")+tt(440,70,"水蒸気",51.5,14,"hv","middle");
  o+=dotc(90,254,6,"#5AA0E0",.8,1)+ko(14,tt(112,276,"−3℃",.9,13,"cl","start"));
  /* 右: 水分子の拡大図 */
  var BX=552,BY=84,BW=218,BH=186,C=4,R=3,X0=BX+40+14,Y0=BY+44,DX=46,DY=50,r,c,i,n;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"水分子のようす(拡大)",.5,15,"nm");
  o+='<g class="fadein" style="--d:.7s"><rect class="glass" x="'+BX+'" y="'+BY+'" width="'+BW+'" height="'+BH+'" rx="12"/></g>';
  var rr=rnd(23),base=[],liq=[],gas=[];
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;base.push([x,y,0]);
    liq.push([x+(rr()-.5)*30,y+(rr()-.5)*30,Math.round((rr()-.5)*90)]);
    gas.push([BX+40+c*48+(rr()-.5)*24,BY+36+r*56+(rr()-.5)*30,Math.round((rr()-.5)*120)]);}
  var vb=function(ax,dur,d,inner){return '<g class="vib" style="--ax:'+ax+'px;--ay:'+ax+'px;--dur:'+dur+'s;--d:'+d+'s">'+inner+'</g>';};
  var set=function(P,t0,t1,ax,dur,rot){var q="";P.forEach(function(p,i){q+=vb(ax*(.8+.4*((i*7)%5)/4),dur*(.9+.2*((i*3)%4)/3),t0+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]));});return t1?ko(t1,G(t0,q)):G(t0,q);};
  /* 氷: 柵(引力の線)でとめられ、振動が激しくなる→柵がこわれ、分子がはなれる */
  var lines="";n=0;
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;
    if(c<C-1)lines+=ko(16+(n++)*.62,'<line x1="'+(x+17)+'" y1="'+y+'" x2="'+(x+DX-17)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');
    if(r<R-1)lines+=ko(16+(n++)*.62,'<line x1="'+x+'" y1="'+(y+15)+'" x2="'+x+'" y2="'+(y+DY-15)+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');}
  o+=G(1.6,lines);
  o+=set(base,1.6,9,1.4,.9)+set(base,9,12,3,.5)+'';
  /* 12秒〜: 振動が激しい氷。16秒から分子がとけて液体の位置へ移る */
  var mv='';base.forEach(function(p,i){var dx=(liq[i][0]-p[0]).toFixed(1),dy=(liq[i][1]-p[1]).toFixed(1);
    mv+='<g class="trv" style="--d:'+(17+(i%6)*.9)+'s;--dur:7s;--mx:'+dx+'px;--my:'+dy+'px">'+vb(5*(.8+.4*((i*7)%5)/4),.34*(.9+.2*((i*3)%4)/3),12+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>';});
  o+=ko(28,G(12,mv));
  /* 液体: 温度が上がるほど速くなる。100℃から、1個ずつ気体になって飛び出す */
  o+=set(liq,28,31,4,.45)+set(liq,31,34,7,.3);
  var tl=[];liq.forEach(function(p,i){tl.push(39+i*.85);});
  liq.forEach(function(p,i){
    o+=ko(tl[i],G(34,vb(10*(.8+.4*((i*7)%5)/4),.2*(.9+.2*((i*3)%4)/3),34+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))));
    o+=ko(51,G(tl[i],'<g class="trv" style="--d:'+tl[i]+'s;--dur:1.8s;--mx:'+(gas[i][0]-p[0]).toFixed(1)+'px;--my:'+(gas[i][1]-p[1]).toFixed(1)+'px">'+vb(14,.17,tl[i],mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>'));});
  /* 気体: 温度が上がるほど、さらに速く */
  o+=set(gas,51,55,14,.17)+set(gas,55,59,19,.13)+set(gas,59,0,24,.1);
  /* いまの状態(ラベル) */
  var lb=function(t0,t1,a,b){return G(t0,ko(t1,tt(661,298,a,t0,15,"nm")+tt(661,319,b,t0+.2,12.5,"cl")));};
  o+=lb(.9,9,"固体(氷)","引力の柵で、決まった位置に固定")+lb(9,15,"固体(氷)","振動が、激しくなる")+lb(15,28,"氷と水が混じっている","引力の柵が、こわれていく")+lb(28,38,"液体(水)","分子が、速く動きまわる");
  o+=lb(38,51,"水と水蒸気が混じっている","分子が、飛び出して気体になる")+G(51,tt(661,298,"気体(水蒸気)",51,15,"nm")+tt(661,319,"分子が、さらに速く飛びまわる",51.2,12.5,"cl"));
  return o;}},
/* 11 なぜ温度が上がらないのか(分子間の引力を切る) */
{d:64,caps:[[0,"状態が変わっている間は、なぜ、加熱しても温度が上がらないのでしょうか。"],[6,"水分子どうしは、たがいに引きつけ合っています。氷では、この分子間の引力で、分子が決まった位置に固定されています。"],[16,"加えた熱は、分子を速く動かすためではなく、この引力を断ち切るために使われます。引力が切れるにつれて、分子が動けるようになり、氷は水に変わっていきます。だから、温度は0℃のままです。"],[32,"引力がすべて切れて、全部が水になると、熱は分子の動きを激しくするために使われます。そこで、温度が上がりはじめます。"],[44,"沸騰も同じです。加えた熱は、液体の分子どうしを引き離して、気体にするために使われます。だから、温度は100℃のままです。"],[58,"状態変化の間は、熱が引力を切るのに使われるので、温度が一定になります。"]],
 svg:function(){
  var C=4,R=3,X0=146,Y0=150,DX=56,DY=42,r,c,k,o="";
  var cluster=function(t0,tb,spread,seed,jd){
    var rr=rnd(seed),lines="",mols="",n=0,boil=tb>40,LR=[76,150,384,252],GR=[66,58,394,258],i=0;
    for(r=0;r<R;r++)for(c=0;c<C;c++){
      var x=X0+c*DX,y=Y0+r*DY,rot=Math.round(rr()*60-30),ox=((rr()-.5)*2*spread),oy=((rr()-.5)*2*spread*.6);
      if(!boil){
        if(c<C-1){lines+=ko(tb+(n++)*.65,'<line x1="'+(x+12)+'" y1="'+y+'" x2="'+(x+DX-12)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
        if(r<R-1){lines+=ko(tb+(n++)*.65,'<line x1="'+x+'" y1="'+(y+10)+'" x2="'+x+'" y2="'+(y+DY-10)+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
        /* 氷: 引力で固定 → 引力が切れて動きだし、水の中を跳ね返りながら動く(32秒から、温度が上がって速く) */
        var tx=x+ox,ty=y+oy,te=tb+4+6,v=12+(i%4)*3,w=8+(i%3)*3,
            ax=bpos(LR[0],LR[2],11,v,tx,32-te),ay=bpos(LR[1],LR[3],11,w,ty,32-te);
        mols+=ko(te,G(t0,'<g class="trv" style="--d:'+(tb+4)+'s;--dur:6s;--mx:'+ox.toFixed(1)+'px;--my:'+oy.toFixed(1)+'px">'+mol("H2O",x,y,.6,t0,rot)+'</g>'));
        mols+=ko(32,bncG(LR[0],LR[1],LR[2],LR[3],11,te,v,w,tx,ty,mol("H2O",0,0,.6,te,rot)));
        mols+=bncG(LR[0],LR[1],LR[2],LR[3],11,32,v*1.6,w*1.6,ax,ay,mol("H2O",0,0,.6,32,rot));
      }else{
        /* 沸騰: 水の中を動いていた分子が、1個ずつ飛び出して、容器いっぱいに跳ね返る */
        var ts=48+i*.65,v1=18+(i%4)*4,w1=12+(i%3)*4,v2=110+(i%4)*16,w2=90+(i%3)*18,
            bx=bpos(LR[0],LR[2],11,v1,x,ts-t0),by=bpos(LR[1],LR[3],11,w1,y,ts-t0);
        mols+=ko(ts,bncG(LR[0],LR[1],LR[2],LR[3],11,t0,v1,w1,x,y,mol("H2O",0,0,.6,t0,rot)));
        mols+=bncG(GR[0],GR[1],GR[2],GR[3],11,ts,v2,w2,bx,by,mol("H2O",0,0,.6,ts,rot));
      }
      i++;}
    return G(t0,lines)+mols;};
  /* 左: 氷→水(0〜42秒)、右ではなく同じ枠で沸騰(44秒〜) */
  o+='<g class="fadein" style="--d:.3s"><rect class="glass" x="60" y="52" width="340" height="226" rx="14"/></g>';
  o+=G(26,lvl('<rect x="62" y="144" width="336" height="132" rx="0" style="fill:#BFE0F0;opacity:.6"/>',50,16,1,.5));o+=tt(230,40,"水分子のようす",.4,16,"mut");
  o+=ko(43,cluster(5,19,16,11,.5))+ko(28,tt(230,293,"氷(固体)",5,16,"nm"))+G(28,ko(43,tt(230,292,"とけて、水(液体)",28,16,"nm")));
  o+=G(44,tt(230,293,"液体の水",44,16,"nm")+cluster(44,48,52,5,.2));
  /* 熱(下から加わる) */
  var heat='';[150,230,310].forEach(function(x,i){heat+=fireF(x,339,.45,"#F08A24","#F7C24A","#FFF3C4",null);});
  o+=G(16,heat)+tt(60,322,"加える熱",16,14,"cl","start");
  /* 右: 温度表示 */
  o+=cardR(430,52,330,226,.4);
  o+=ko(30,tt(595,110,"いまの温度",5,16,"mut")+tt(595,180,"0℃",5,60,"hv")+G(18,tt(595,232,"熱を加えているのに、変わらない",18,15,"cl")));
  o+=G(32,ko(43.5,tt(595,110,"全部が水になった",32,16,"mut")+tt(595,180,"↗ 上がる",32.4,44,"hv")+tt(595,232,"熱で、分子の動きが激しくなる",33,15,"cl")));
  o+=G(44,tt(595,110,"いまの温度",44,16,"mut")+tt(595,180,"100℃",44,60,"hv")+G(47,tt(595,232,"熱を加えているのに、変わらない",47,15,"cl")));
  o+=G(6.5,ko(15.5,tt(230,268,"分子が、引力で固定されている",6.5,14,"cl")));
  o+=G(16.5,ko(31,tt(230,268,"熱が、引力を切るのに使われる",16.5,14,"cl")));
  o+=G(44.5,tt(230,268,"熱が、引力を切って、はなれる",44.5,14,"cl"));
  return o;}},
/* 12 純水と食塩水の沸点 */
{d:44,caps:[[0,"純物質と混合物は、沸点でも区別できます。水と食塩水を同じように加熱して、温度の変化を比べます。"],[10,"純水は、100℃で沸騰を始めると、温度が100℃のまま一定になります。純物質の沸点は、決まった値です。"],[24,"食塩水は、沸騰を始めても温度が上がり続けます。水だけが気体になって減り、食塩水が濃くなるためです。濃くなるほど沸点は高くなります。"],[38,"このように、混合物の沸点は、混ざる割合によって変わります。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  [[100,"100",120],[60,"60",180],[20,"20",250]].forEach(function(q){o+=tt(80,q[2]+5,q[1],.5,14,"mut","end");});
  o+=dotc(90,250,6,"#5AA0E0",1,1)+ko(10,tt(112,272,"いま 20℃",1.1,13,"cl","start"));
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L440 120" style="--d:10s;--dur:10s;stroke:var(--accent);stroke-width:4;fill:none"/>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L270 108 L480 62" style="--d:24s;--dur:10s;stroke:var(--flame);stroke-width:4;fill:none"/>';
  o+=tt(445,144,"純水:100℃で一定",16,15,"hv","middle")+tt(380,52,"食塩水:上がり続ける",34,15,"cl","middle");
  var bx=552,YG=84,YL=176,bw=118,bh=78;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"沸騰中の食塩水",.5,16,"nm");
  [[YG,"気体","水蒸気"],[YL,"液体","食塩水"]].forEach(function(q,i){
    o+=G(.7+i*.2,'<rect class="glass" x="'+bx+'" y="'+q[0]+'" width="'+bw+'" height="'+bh+'" rx="8"/>')+tt(684,q[0]+34,q[1],.9+i*.2,15,"nm","start")+tt(684,q[0]+54,"("+q[2]+")",.9+i*.2,12.5,"mut","start");});
  [[bx+24,YG+22],[bx+88,YG+30],[bx+56,YG+56]].forEach(function(q,i){o+=G(10,'<g class="jit" style="--d:10s;--dur:.22s">'+mol("H2O",q[0],q[1],.6,10+i*.1,i*40)+'</g>');});
  var LW=[[bx+24,YL+22],[bx+60,YL+22],[bx+96,YL+24],[bx+24,YL+56],[bx+60,YL+56],[bx+96,YL+58]];
  LW.forEach(function(q,i){var m='<g class="jit" style="--d:1.2s;--dur:.7s">'+mol("H2O",q[0],q[1],.6,1.8+i*.1,i*30)+'</g>';if(i===2)m=ko(28,m);if(i===5)m=ko(32,m);if(i===0)m=ko(36,m);o+=m;});
  [[bx+42,YL+40,AC.Na],[bx+78,YL+42,AC.Cl],[bx+60,YL+68,AC.Na]].forEach(function(q,i){o+=dotc(q[0],q[1],6,q[2],3+i*.1,1);});
  [0,1.4,2.8,4.2].forEach(function(k,i){o+=mvd(bx+40+i*16,YL+6,(i%2?-4:6),-(YL-YG)+10,2.4,25+k,4.5,"#E8785A");});
  o+=tt(661,300,"●食塩の粒は残る → 濃くなる",30,12.5,"cl");
  o+=tg("補足",38)+tt(300,334,"混合物の沸点・融点は、混ざる割合で変わる",39,20,"hv");
  return o;}},
/* 11 均一混合物と不均一混合物 */
{d:44,caps:[[0,"混合物には、成分が均一に混じり合っているものと、そうでないものがあります。"],[8,"空気、海水、食塩水のように、どこをとっても同じ組成の混合物を、均一混合物といいます。"],[20,"岩石や牛乳のように、場所によって成分が偏っている混合物を、不均一混合物といいます。"],[32,"また、純物質は物質ごとに決まった密度をもちますが、混合物の密度は、成分の割合によって変わります。"]],
 svg:function(){
  var o=cardR(30,40,350,230,.2)+cardR(420,40,350,230,.2);
  o+=tt(205,76,"均一混合物",8,24,"ttl")+tt(595,76,"不均一混合物",20,24,"ttl");
  o+='<g class="fadein" style="--d:8s"><rect class="glass" x="80" y="96" width="250" height="110" rx="10"/></g>';
  o+='<g class="fadein" style="--d:20s"><rect class="glass" x="470" y="96" width="250" height="110" rx="10"/></g>';
  var k,x,y;
  for(k=0;k<30;k++){x=96+(k%10)*24;y=114+Math.floor(k/10)*30;o+=dotc(x+(k%3)*3,y,5,k%2?"#E8A03C":"#7FA2E8",8.5+k*.05,1);}
  var cl=[[500,120,"#E8A03C"],[520,170,"#E8A03C"],[490,180,"#E8A03C"],[640,115,"#7FA2E8"],[670,150,"#7FA2E8"],[690,185,"#7FA2E8"],[610,180,"#7FA2E8"]];
  cl.forEach(function(c,i){for(var j=0;j<4;j++)o+=dotc(c[0]+(j%2)*11,c[1]+Math.floor(j/2)*11,5,c[2],20.5+i*.2+j*.05,1);});
  o+=tt(205,236,"空気・海水・食塩水",10,17,"cl")+tt(595,236,"岩石・牛乳",22,17,"cl");
  o+=cardR(60,282,680,48,32)+tt(400,314,"純物質 → 固有の密度 / 混合物 → 割合で密度が変わる",33,20,"hv");
  return o;}}
);
/* 第4回で再利用する(見出しを付ける前のもの) */
var HC_RAW={d:L1[10].d,caps:L1[10].caps.slice(),svg:L1[10].svg},WHY_RAW={d:L1[11].d,caps:L1[11].caps.slice(),svg:L1[11].svg};
/* 全場面に左上見出し */
(function(){var N=["","原子と分子","元素","単体と化合物","純物質","混合物","溶液","混合物の例","同素体","元素か単体か","沸点・融点","沸点・融点","沸点・融点","均一・不均一","まとめ"];
 for(var i=1;i<L1.length;i++)addHd2(L1,i,[[0,L1[i].d,N[i]]]);})();

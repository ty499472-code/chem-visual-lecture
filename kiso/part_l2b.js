/* 蒸留装置(教科書の図に合わせた描画)。図の座標を DX/DY で最終座標に変換 */
var DK={x:100-450*.93,y:36-40*.93,s:.93};
function DP(x,y){return [DK.x+DK.s*x,DK.y+DK.s*y];}
function distAll(){
  var o="",R=12.73,L=277,cs=Math.cos(R*Math.PI/180),sn=Math.sin(R*Math.PI/180),OX=638,OY=152;
  var S1="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* --- 台・三脚・金網・ガスバーナー(0.3) --- */
  o+=G(.3,GW.base(452,344,144));
  o+=G(.8,'<path d="M520 254 L500 328 M545 256 L546 330 M566 254 L588 328" style="stroke:var(--ink);stroke-width:2.2;fill:none"/><ellipse cx="545" cy="294" rx="34" ry="5" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.2,'<defs><pattern id="gz" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:var(--muted);stroke-width:.8;fill:none"/></pattern></defs><polygon points="466,237 590,237 574,250 484,250" style="fill:url(#gz);stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.6,GW.burner(546,324,52,{flame:false,flip:1}));
  o+=G(6,'<g class="flame"><path d="M546 246 L536 272 L556 272 Z" style="fill:#F4A6B8;stroke:#C84C6A;stroke-width:1.2"/></g>');
  /* --- スタンド・フラスコ・温度計(3) --- */
  o+='<clipPath id="cfl"><circle cx="541" cy="205" r="39"/></clipPath>';
  o+=G(3,GW.rod(558,44,9,282));
  o+=G(4,'<rect x="556" y="126" width="16" height="12" style="'+S1+'"/><rect x="549" y="128" width="9" height="12" style="'+S1+'"/>');
  o+=G(4.6,'<rect x="499" y="210" width="84" height="34" clip-path="url(#cfl)" style="'+LQ+'"/><path d="M531 168 L531 128 M551 168 L551 139" style="'+KS+'"/><circle cx="541" cy="205" r="40" style="'+KS+'"/><ellipse cx="541" cy="212" rx="36" ry="4" style="fill:none;stroke:var(--ink);stroke-width:1.2;opacity:.7"/>');
  o+=G(5.4,'<polygon points="529,106 553,106 551,128 531,128" style="fill:#8A6D52;stroke:var(--ink);stroke-width:2"/>');
  [[522,238],[536,243],[550,242],[561,236],[529,230],[546,234]].forEach(function(p,i){o+=dotc(p[0],p[1],2.4,"#fff",5.6+i*.1,1);});
  o+=G(9,'<line x1="541" y1="44" x2="541" y2="146" style="stroke:var(--ink);stroke-width:4.4;stroke-linecap:round"/><circle cx="541" cy="150" r="5.5" style="fill:#D8423B;stroke:var(--ink);stroke-width:1.6"/><path d="M546 62 L552 62 M546 72 L550 72 M546 82 L552 82 M546 92 L550 92 M546 102 L552 102" style="stroke:var(--ink);stroke-width:1;fill:none"/>');
  /* --- 枝・ゴム管・冷却器・台(14〜) --- */
  o+=G(14,'<g transform="translate(638 152) rotate('+R+')"><rect x="-92" y="-5" width="62" height="10" style="fill:var(--surface);stroke:none"/><path d="M-92 -5 L-30 -5 M-92 5 L-30 5" style="'+KS+'"/><rect x="-36" y="-8" width="40" height="16" rx="3" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>');
  o+=G(16,'<rect x="775" y="185" width="9" height="141" style="'+S1+'"/><polygon points="668,324 808,324 798,344 658,344" style="'+S1+'"/><rect x="658" y="344" width="140" height="12" style="'+S1+'"/><polygon points="798,344 808,324 808,336 798,356" style="'+S1+'"/>');
  var cond='<g transform="translate('+OX+' '+OY+') rotate('+R+')">';
  cond+='<rect x="8" y="-9" width="'+(L-20)+'" height="18" style="fill:#CBE6F5;opacity:.6"/><path d="M8 -9 L'+(L-12)+' -9 M8 9 L'+(L-12)+' 9" style="'+KS+'"/><rect x="4" y="-11" width="6" height="22" style="'+S1+'"/><rect x="'+(L-14)+'" y="-11" width="6" height="22" style="'+S1+'"/>';
  cond+='<rect x="-12" y="-3.6" width="'+(L+14)+'" height="7.2" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  cond+='<rect x="'+(L-6)+'" y="-7" width="18" height="14" rx="2" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>';
  o+=G(16.6,cond);
  o+=G(17.4,'<polygon points="752,166 778,174 778,196 752,190" style="'+S1+'"/><line x1="765" y1="170" x2="765" y2="192" style="stroke:var(--ink);stroke-width:1.4"/>');
  /* --- 冷却水の管 A(出口)・B(入口) --- */
  o+=G(20,tube('M669 150 L669 124 Q669 111 682 111 Q695 111 695 124 L695 206',6.5)+tube('M892 219 L892 262',6.5));
  /* --- アダプター・三角フラスコ(25) --- */
  o+=G(25,tube('M926 217 L952 219 Q988 221 988 252 L988 274',7,"var(--surface)"));
  o+='<clipPath id="cer"><path d="M978 290 L954 358 L1022 358 L998 290 Z"/></clipPath>';
  o+=G(26,GW.flaskE(988,358,68,24,96,28)+'<polygon points="973,258 1003,258 1005,276 971,276" style="fill:#C9CDD2;stroke:var(--ink);stroke-width:1.8"/><path d="M973 266 L1004 266" style="stroke:var(--ink);stroke-width:1;opacity:.5"/>');
  o+=lvl('<rect x="950" y="328" width="76" height="30" clip-path="url(#cer)" style="'+LQ+'"/>',36,50,.12,1);
  return o;
}
function distAnim(){
  var o="",R=12.73,L=277;
  /* 沸騰の泡(フラスコ内) */
  [[522,238,0],[536,240,.5],[550,238,.9],[528,226,1.3],[544,230,.2],[558,226,.7]].forEach(function(b,i){o+=mvd(b[0],b[1],(i%2?3:-3),-22,1.5,29+b[2],2.2,"#fff");});
  /* 蒸気: 首→枝→冷却器 */
  [0,.7,1.4].forEach(function(k){o+=mvd(541,176,0,-34,1.8,31+k,3,"#C9CED2")+mvd(556,144,44,7,1.1,32.4+k*.5,3,"#C9CED2");});
  var cond='<g transform="translate(638 152) rotate('+R+')">';
  [0,.9,1.8,2.7].forEach(function(k){cond+='<g class="mv" style="--mx:150px;--my:0px;--dur:3s;--d:'+(33+k)+'s"><circle cx="4" cy="0" r="2.6" style="fill:#C9CED2"/></g>';});
  /* 凝縮した液滴(管の下側を右へ) */
  [0,1,2].forEach(function(k){cond+='<g class="mv" style="--mx:112px;--my:0px;--dur:2.6s;--d:'+(38+k*.9)+'s"><circle cx="150" cy="1.6" r="2.4" style="fill:#5CA8D8"/></g>';});
  /* 冷却水: ジャケット内を右→左 */
  [0,.8,1.6,2.4].forEach(function(k){cond+='<g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30+k)+'s"><path d="M255 -6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g><g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30.4+k)+'s"><path d="M255 6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g>';});
  cond+='</g>';
  o+=cond;
  /* 冷却水: B(下から入る) → A(上から出る) */
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(892,262,0,-40,1.4,30+k,2.6,"#2F78C4")+mvd(695,124,0,80,1.6,32+k,2.6,"#2F78C4");});
  /* 蒸留水のしずく */
  [0,.9,1.8].forEach(function(k){o+=mvd(988,278,0,64,1.5,38.6+k,2.6,"#5CA8D8");});
  return o;
}

L2.push(
/* 4 蒸留装置 */
{d:90,caps:[[0,"蒸留の装置を、部品ごとに見ていきます。まず、加熱する側です。ガスバーナーの上に、三脚と金網を置き、その上に、液体を入れた枝付きフラスコをのせて、スタンドで固定します。"],[11,"フラスコの口には、温度計をつけます。出ていく蒸気の温度をはかるためです。枝付きフラスコは、首の横に、はじめから枝がつながっているフラスコです。"],[17,"首から枝へ出た蒸気は、ゴム管を通って、リービッヒ冷却器の内側の管に入ります。冷却器の外側には、冷却水を流します。冷却器は、枝側を高く、出口側を低く傾けて、スタンドで固定します。"],[27,"冷却された液体は、アダプターを通って、三角フラスコに集まります。"],[33,"加熱を始めると、液体が沸騰し、蒸気が枝を通って冷却器へ進みます。蒸気は、冷却水に冷やされて、液体にもどります。"],[44,"ここからが出題のポイントです。全部で5つあります。"],[48,"①沸騰石を入れます。沸点をこえても沸騰しない状態から、急に激しく沸騰することを突沸といい、沸騰石は、これを防ぐために入れます。"],[57,"②液体の量は、フラスコの容量の半分以下にします。"],[63,"③温度計の球部は、枝のつけ根の高さに合わせます。はかりたいのは、出ていく蒸気の温度だからです。"],[71,"④冷却水は、冷却器の下の口Bから入れ、上の口Aから出します。下から上へ流すと、冷却器の中が水で満たされ、よく冷やせます。"],[81,"⑤三角フラスコは、密栓しません。アルミニウム箔などでゆるくおおいます。密閉すると、中の圧力が高くなって危険です。"]],
 svg:function(){
  var o=wrapT(DK.x,DK.y,DK.s,distAll()+distAnim());
  function LB(x,y,s,d,an,fs){var p=DP(x,y);return lab(p[0],p[1],s,d,an,fs);}
  function LD(x1,y1,x2,y2,d){var a=DP(x1,y1),b=DP(x2,y2);return ldr(a[0],a[1],b[0],b[1],d);}
  o+=LB(520,70,"温度計",11,"end")+LD(522,66,539,70,11.2);
  o+=LB(578,56,"スタンド",3.4,"start")+LB(500,200,"枝付きフラスコ",4.8,"end")+LD(502,196,505,196,4.9);
  o+=LB(500,228,"液体(海水など)",4.8,"end",14)+LB(500,262,"沸騰石",5.8,"end")+LD(502,258,528,242,5.9);
  o+=LB(500,306,"三脚",1,"end")+LD(502,302,506,302,1.2)+LB(598,246,"金網",1.4,"start",14)+LB(578,306,"ガスバーナー",1.8,"start",14);
  o+=LB(712,124,"リービッヒ冷却器",17.8,"start")+LD(790,130,760,166,18);
  o+=LB(704,236,"冷却水 出",72,"start",14)+LB(900,272,"冷却水 入",72,"start",14);
  o+=LB(1008,196,"アダプター",27.4,"start")+LD(1030,200,980,240,27.6);
  o+=LB(1032,338,"三角フラスコ",27.4,"start")+LB(1032,356,"蒸留水",27.6,"start")+LB(1032,262,"アルミニウム箔",27.8,"start",14);
  var m1=DP(528,246),m2=DP(594,206),m3=DP(572,158),m4=DP(905,244),m5=DP(1016,284);
  o+=num(1,m1[0],m1[1],48.4)+num(2,m2[0],m2[1],57.4)+num(3,m3[0],m3[1],63.4)+num(4,m4[0],m4[1],71.4)+num(5,m5[0],m5[1],81.4);
  var a=DP(500,205),b=DP(584,205);
  o+=G(57,'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  var c=DP(541,150),e=DP(604,150);
  o+=G(63,'<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+e[0]+'" y2="'+e[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=tg("出題ポイント",44);
  return o;}},

/* 5 冷却水の向き */
{d:56,caps:[[0,"冷却器は、蒸気が通る内側の管と、そのまわりの、冷却水を流す外側の部分でできています。この外側の部分を、ジャケットといいます。冷却水を、上と下のどちらから入れるのか、2つの場合を比べます。"],[10,"左は、上の口から入れた場合です。水は、重力で下へ流れ落ちるだけで、ジャケットの下側だけを流れます。"],[20,"ジャケットの上側には、空気が残り、水がふれません。蒸気が十分に冷えず、気体のまま出ていってしまいます。"],[30,"右は、下の口から入れた場合です。水は、下から押し上げられて、ジャケット全体を満たし、上の口から出ていきます。"],[40,"蒸気は、全体が冷たい水にふれるので、液体にもどります。"],[47,"冷却水は、蒸気の進む向きと、反対向きに流れます。このため、いつも水で満たされ、よく冷えます。だから、冷却水は、下から入れて上から出します。"]],
 svg:function(){
  var o="";
  function cond(ox,oy,good,d){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    s+=good?'<rect x="0" y="-14" width="300" height="28" style="fill:#BFE0F0;opacity:.9"/>':'<rect x="0" y="3" width="300" height="11" style="fill:#BFE0F0;opacity:.9"/>';
    s+='<rect x="0" y="-14" width="300" height="28" style="'+KS+'"/><rect x="-14" y="-4" width="328" height="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
    s+=tube('M40 -14 L40 -48',7)+tube('M262 14 L262 48',7)+'</g>';
    return G(d,s);
  }
  function an(ox,oy,good){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    if(!good){
      [0,.8,1.6].forEach(function(k){s+=mvd(40,-46,0,38,1.2,12+k,2.6,"#2F78C4")+mvd(48,10,200,0,2.6,13.2+k,2.6,"#2F78C4")+mvd(262,18,0,28,1,15.8+k,2.6,"#2F78C4");});
      [0,1,2,3].forEach(function(k){s+=mvd(-10,0,324,0,3,22+k*.8,2.6,"#8A9097");});
    }else{
      [0,.7,1.4].forEach(function(k){s+=mvd(262,46,0,-30,1,32+k,2.6,"#2F78C4")+mvd(250,-8,-200,0,2.6,33+k,2.6,"#2F78C4")+mvd(250,8,-200,0,2.6,33.4+k,2.6,"#2F78C4")+mvd(40,-14,0,-30,1,36.6+k,2.6,"#2F78C4");});
      [0,1,2].forEach(function(k){s+=mvd(-10,0,150,0,1.6,40+k*.8,2.6,"#8A9097")+mvd(150,0,160,0,1.8,41.6+k*.8,2.8,"#5CA8D8");});
    }
    return s+'</g>';
  }
  o+=cardR(14,44,380,262,.4)+cardR(406,44,380,262,.4);
  o+=cond(54,134,0,.8)+cond(446,134,1,.8)+an(54,134,0)+an(446,134,1);
  o+=tt(204,80,"上から入れる",.9,19,"hv")+tt(596,80,"下から入れる",.9,19,"hv");
  o+=G(10,'<circle cx="360" cy="80" r="14" style="fill:#C8203F"/><text x="360" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  o+=G(30,'<circle cx="752" cy="80" r="14" style="fill:var(--accent)"/><text x="752" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=lab(108,108,"冷却水 入(上)",10,"start",14)+lab(236,262,"冷却水 出(下)",12,"start",14);
  o+=lab(140,200,"空気がたまる",20,"start",14)+lab(110,236,"気体のまま出る",22,"start",14);
  o+=lab(500,108,"冷却水 出(上)",30,"start",14)+lab(630,262,"冷却水 入(下)",30,"start",14);
  o+=lab(540,200,"水で満たされる",34,"start",14)+lab(500,236,"液体になる",40,"start",14);
  o+=tg("出題ポイント",47);
  return o;}},

/* 5 分留 */
{d:36,caps:[[0,"分留は、沸点の異なる2種類以上の液体の混合物を、加熱して、異なる温度で蒸留して分ける方法です。蒸留の装置の枝付きフラスコのかわりに、分留管をつけます。"],[7,"例は、液体空気です。液体空気は、液体の窒素と酸素などの混合物です。"],[13,"窒素の沸点は −196℃、酸素の沸点は −183℃です。液体空気をゆっくり温めると、沸点の低い窒素が先に気体になって出てきます。そのあとで、酸素が出てきます。"],[23,"石油も、分留でガソリン、灯油、軽油などに分けます。沸点の低い成分から、順に取り出します。"]],
 svg:function(){
  var o="",i;
  /* --- 左: 分留の装置 --- */
  o+=G(.4,GW.flaskR(110,262,44,22,36,{lv:.38,liq:"#BFE0F0"}));
  o+=G(.8,'<rect x="99" y="70" width="22" height="116" style="fill:#DCEFF4;fill-opacity:.25;stroke:var(--ink);stroke-width:2.2"/><rect x="100" y="71" width="20" height="114" style="fill:url(#gTmp);stroke:none"/>');
  for(i=0;i<9;i++)o+='<g class="fadein" style="--d:1.2s">'+'<circle cx="'+(104+(i%2)*10)+'" cy="'+(84+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/><circle cx="'+(112+(i%2)*(-8))+'" cy="'+(90+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/></g>';
  o+=G(1.6,GW.stopper(110,58,28,22,14)+'<line x1="110" y1="44" x2="110" y2="94" style="stroke:var(--ink);stroke-width:3"/><circle cx="110" cy="96" r="4.5" style="fill:#E8393B;stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(2,tube("M121 92 L174 92",9,"#DCEFF4")+'<path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:21;stroke-linecap:butt;fill:none"/><path d="M174 92 L300 170" style="stroke:#BFE0F0;stroke-width:18;fill:none"/><path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:9;fill:none"/><path d="M174 92 L300 170" style="stroke:#fff;stroke-width:6;fill:none"/>');
  /* ラベル */
  o+=lab(88,134,"分留管",3,"end")+ldr(92,132,99,132,3.2)+lab(88,52,"温度計",3.4,"end")+ldr(92,50,106,52,3.6);
  o+=lab(158,152,"上ほど低温",4,"start",14)+lab(204,66,"冷却器",4.4,"start")+ldr(220,72,226,104,4.6);
  o+=ko(23,lab(8,222,"液体空気",5,"start")+ldr(60,226,84,240,5.2));
  /* 加熱 */
  var ha="";for(i=0;i<3;i++)ha+='<path d="M'+(92+i*18)+' 332 L'+(92+i*18)+' 316 M'+(87+i*18)+' 322 L'+(92+i*18)+' 315 L'+(97+i*18)+' 322" style="stroke:#E8793B;stroke-width:2.6;fill:none;stroke-linecap:round"/>';
  o+=G(8,ha+tt(160,330,"ゆっくり加熱",8.2,14,"hv","start"));
  /* 蒸気の上昇と、フラスコの泡 */
  var v="";for(i=0;i<5;i++)v+=mvd(110,180,0,-88,1.8,10+i*.5,3,"#8FB6D6");for(i=0;i<4;i++)v+=mvd(96+i*9,274,0,-20,1.1,10+i*.4,2.6,"#fff");
  o+=ko(30,v);
  /* 受けの試験管(窒素→酸素)と、ずらし */
  o+=G(2.4,'<g class="trv" style="--d:19s;--dur:1.4s;--mx:-46px;--my:0px">'+GW.tube(298,300,28,96,{anim:[14,5,.05,1],lvTop:.42,liq:"#9CC8F0"})+GW.tube(344,300,28,96,{anim:[19.8,4,.05,1],lvTop:.42,liq:"#CFE9F5"})+'</g>');
  var d1="";for(i=0;i<6;i++)d1+=mvd(300,176,0,52,.8,14+i*.8,2.2,"#9CC8F0");
  var d2="";for(i=0;i<5;i++)d2+=mvd(300,176,0,52,.8,20+i*.8,2.2,"#CFE9F5");
  o+=ko(19,d1)+ko(24,d2);
  o+=G(14,'<g class="out" style="--d:19s"><text x="298" y="324" text-anchor="middle" class="hv" style="font-size:14px">窒素 N₂</text></g>')+G(20,ko(23,tt(298,324,"酸素 O₂",20,14,"hv")));
  /* --- 右: 沸点と温度の変化(液体空気) --- */
  var R="";
  R+=tt(600,56,"液体空気 = N₂ + O₂",7.2,17,"nm");
  R+='<g class="fadein" style="--d:13s"><line x1="460" y1="76" x2="460" y2="292" style="stroke:var(--ink);stroke-width:2.2"/><line x1="460" y1="292" x2="770" y2="292" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  R+=tt(462,72,"温度",13,14,"mut","start")+tt(770,312,"加熱時間",13,14,"mut","end");
  R+='<path class="draw" pathLength="1" d="M470 280 L500 236 L568 236 L596 156 L690 156 L720 112" style="--d:13.5s;--dur:9s;stroke:var(--accent);stroke-width:3.6;fill:none"/>';
  R+=G(15,tt(534,224,"N₂ −196℃",15,15,"hv"))+G(18.6,tt(642,144,"O₂ −183℃",18.6,15,"hv"));
  o+=ko(22.6,R);
  /* --- 右: 石油の分留塔 --- */
  var T="";
  T+=G(23,'<rect x="500" y="64" width="110" height="232" rx="8" style="fill:#DCEFF4;fill-opacity:.22;stroke:var(--ink);stroke-width:2.2"/>')+tt(430,70,"低温",23,14,"mut","start")+tt(430,292,"高温",23,14,"mut","start")+'<g class="fadein" style="--d:23s"><path d="M446 84 L446 270 M440 262 L446 272 L452 262" style="stroke:var(--flame);stroke-width:2.4;fill:none"/></g>';
  [[102,"ガソリン","30〜180℃",24],[152,"灯油","170〜250℃",25.4],[202,"軽油","240〜350℃",26.8],[252,"重油など","350℃〜",28.2]].forEach(function(r){
    T+=G(r[3],'<line x1="500" y1="'+(r[0]+22)+'" x2="610" y2="'+(r[0]+22)+'" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 3"/><path d="M610 '+r[0]+' L634 '+r[0]+'" style="stroke:var(--ink);stroke-width:2.2"/>')+tt(640,r[0]-2,r[1],r[3],16,"hv","start")+tt(640,r[0]+16,r[2],r[3]+.2,13,"mut","start");});
  T+=tt(555,312,"原油を加熱して入れる",23.6,13,"cl");
  o+=T;
  return o;}},
/* 6 昇華法 */
{d:50,caps:[[0,"昇華法の装置です。ヨウ素と砂の混合物をビーカーに入れ、金網をのせた三脚の上で加熱します。"],[8,"ビーカーの口には、冷水を入れた丸底フラスコをのせます。"],[15,"加熱すると、ヨウ素だけが固体から直接気体になります。この変化を昇華といいます。"],[26,"ヨウ素の気体は、冷たいフラスコの底に触れると、再び固体になって付着します。気体から直接固体になるこの変化も、昇華といいます。"],[40,"砂は昇華しないので、ビーカーの底に残ります。固体どうしの混合物でも、昇華する物質だけを取り出せます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<polygon points="60,322 330,322 346,310 76,310" style="'+SF+'"/><rect x="60" y="322" width="270" height="12" style="'+SF+'"/>');
  o+=G(.6,'<rect x="178" y="236" width="14" height="74" style="'+SF+'"/><rect x="156" y="300" width="58" height="10" style="'+SF+'"/>');
  o+=G(.9,'<path d="M110 236 L128 304 M270 236 L252 304 M190 236 L190 304" style="'+KS+'"/><line x1="108" y1="236" x2="272" y2="236" style="stroke:var(--ink);stroke-width:5"/><line x1="108" y1="232" x2="272" y2="232" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:4 3"/>');
  o+=G(1.2,'<rect x="172" y="286" width="26" height="26" rx="3" style="'+SF+'"/><path d="M185 262 Q176 280 185 290 Q194 280 185 262 Z" class="flame" style="fill:var(--flame)"/>');
  /* ビーカー+混合物 */
  o+=G(1.6,GW.beaker(190,230,104,110,{nograd:1})+'<rect x="139" y="200" width="102" height="29" style="fill:#E8D8B8;opacity:.9"/>');
  [[150,214],[168,208],[186,216],[204,210],[222,215],[158,222],[232,206]].forEach(function(p,i){o+=dotc(p[0],p[1],3,i%2?CK:"#6B4A9A",1.8+i*.1,1);});
  /* フラスコ(冷水) */
  o+=G(3,GW.flaskR(190,116,48,44,34,{lv:.62,liq:"#BFE0F0"}));
  o+=G(3.4,'<rect x="164" y="34" width="52" height="8" rx="2" style="'+SF+'"/>');
  /* 昇華(紫の気体)と付着 */
  [[160,196,0],[190,200,.7],[218,196,1.4],[176,190,2.1],[206,190,2.8]].forEach(function(p){o+='<g class="mv" style="--mx:'+((190-p[0])/2)+'px;--my:-62px;--dur:3.2s;--d:'+(15+p[2])+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#7A4AB0;stroke:none;opacity:.8"/></g>';});
  [[168,162],[184,166],[200,166],[214,162],[176,166],[192,168],[206,164]].forEach(function(p,i){o+=dotc(p[0],p[1],3,"#5B2E91",27+i*.6,1);});
  o+=lab(290,60,"冷水",3.4,"start")+ldr(286,56,222,100,3.6)+lab(290,100,"丸底フラスコ",8,"start")+ldr(286,96,252,120,8.2);
  o+=lab(290,150,"ヨウ素の結晶(付着)",27,"start",15)+ldr(286,146,214,164,27.2);
  o+=lab(290,206,"ヨウ素+砂",1.8,"start")+ldr(286,202,244,208,2);
  o+=lab(290,250,"金網",.9,"start")+ldr(286,246,272,238,1.1)+lab(290,292,"三脚",.9,"start")+ldr(286,288,252,286,1.1)+lab(14,300,"ガスバーナー",1.2,"start",15)+ldr(104,296,164,296,1.4);
  o+=cardR(480,40,300,250,.4)+tt(630,74,"昇華する物質の例",20,16,"hv");
  ["ヨウ素 I₂","ナフタレン","ドライアイス CO₂","パラジクロロベンゼン"].forEach(function(t,i){o+=num(i+1,506,112+i*46,20+i*.5)+tt(530,118+i*46,t,20+i*.5,16,"cl","start");});
  o+=tg("出題ポイント",15);
  return o;}},

/* 7 再結晶 */
{d:50,caps:[[0,"再結晶は、温度によって物質が溶ける量が変わることを利用して、固体を結晶として取り出す方法です。"],[8,"100gの水に溶ける物質の最大の質量(g)を、溶解度といいます。溶解度は、温度によって変わります。"],[18,"硝酸カリウムは、温度が高いほど、溶解度が大きく増えます。一方、少量の硫酸銅(Ⅱ)は、ほとんど増減しません。"],[28,"少量の硫酸銅(Ⅱ)五水和物をふくむ硝酸カリウムを、熱水に溶かして、冷やします。"],[36,"冷やすと、溶解度の大きく下がる硝酸カリウムだけが、結晶として出てきます。"],[43,"不純物は少量で、溶解度に達していないので、溶液に溶けたままです。ろ過すると、純粋な硝酸カリウムが得られます。"]],
 svg:function(){
  var o="",X0=80,Y0=290,XW=330,YH=240;
  o+=G(7.9,'<path d="M'+X0+' '+(Y0-YH-10)+' L'+X0+' '+Y0+' L'+(X0+XW+10)+' '+Y0+'" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>')+tt(X0+60,28,"溶解度(g/水100g)",8.4,15,"mut","start")+tt(X0+XW,Y0+34,"温度(℃)",8.6,15,"mut","end");
  /* 硝酸カリウム: 0,20,40,60,80 → 13,32,64,110,169 */
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],C=[[0,14],[20,20],[40,29],[60,40],[80,55]];
  function pts(a){return a.map(function(p){return (X0+p[0]*4)+','+(Y0-p[1]*1.3);}).join(' ');}
  o+=G(18.4,'<polyline points="'+pts(K)+'" style="stroke:var(--flame);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+268,Y0-169*1.3-4,"硝酸カリウム",18.6,15,"hv","end");
  o+=G(19.4,'<polyline points="'+pts(C)+'" style="stroke:#3D7DCA;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+250,Y0-22,"硫酸銅(Ⅱ)",19.6,15,"nm","end");
  [0,20,40,60,80].forEach(function(t,i){o+=tt(X0+t*4,Y0+18,t,8.8,13,"mut");});
  /* 右: 操作 */
  o+=cardR(470,30,150,150,28.2)+tt(545,56,"熱水(高温)",28.4,15,"nm")+G(28.6,'<path d="M495 76 L495 150 Q495 160 505 160 L585 160 Q595 160 595 150 L595 76" class="glass" style="stroke-width:2.5"/><path d="M497 100 L497 150 Q497 158 505 158 L585 158 Q593 158 593 150 L593 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  o+=arr1(626,105,672,34)+tt(650,90,"冷やす",34.2,14,"mut");
  o+=cardR(680,30,100,150,36)+tt(730,56,"冷却後",36.2,15,"nm")+G(36.4,'<path d="M696 76 L696 150 Q696 160 706 160 L754 160 Q764 160 764 150 L764 76" class="glass" style="stroke-width:2.5"/><path d="M698 100 L698 150 Q698 158 706 158 L754 158 Q762 158 762 150 L762 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  [[712,150],[730,153],[746,150],[722,144],[738,145]].forEach(function(p,i){o+=dotc(p[0],p[1],4.5,"#fff",36.6+i*.1,1.2);});
  o+=tt(730,196,"KNO₃ 結晶",36.8,14,"hv")+tt(545,196,"全部溶けている",28.8,14,"mut");
  o+=cardR(470,220,310,76,43)+tt(625,250,"少量の不純物(CuSO₄)は",43.2,16,"nm")+tt(625,276,"溶液に残る → ろ過で分離",43.6,16,"nm");
  
  /* 導入: 再結晶の3ステップ(右側。あとで溶解度の図に入れかわる) */
  var iv="";
  iv+=cardR(440,60,340,230,.4)+tt(610,92,"再結晶のながれ",.6,17,"nm");
  iv+=G(1.2,GW.beaker(500,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(500,258,"① 熱水に溶かす",1.4,13,"cl");
  iv+=arr1(540,185,566,2.4);
  iv+=G(3,GW.beaker(610,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(610,258,"② 冷やす",3.2,13,"cl");
  iv+=arr1(650,185,676,4.4);
  iv+=G(5,GW.beaker(720,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1})+[[700,226],[712,222],[724,227],[736,223],[718,228]].map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>';}).join(''))+tt(720,258,"③ 結晶が出る",5.2,13,"cl");
  iv+=tt(610,280,"温度による溶解度の差を利用する",6.5,14,"hv");
  o+='<g transform="translate(-210 0)">'+ko(7.8,iv)+'</g>';
  return o;}},


{d:78,caps:[[0,"抽出の装置です。スタンドのリングに、分液ろうとをのせ、下にビーカーを置きます。リングは、ろうとの下のほうの細くなった部分を支えます。"],[9,"ヨウ素を溶かした水溶液を、分液ろうとに入れます。ヨウ素の水溶液は、褐色です。"],[16,"ここへ、ヘキサンを加えます。ヘキサンは、水と混ざらず、水より軽いので、上の層になります。"],[24,"手順1です。栓をして、ろうとを振ります。ヨウ素は、水よりヘキサンに溶けやすいので、ヘキサンの層へ移っていきます。このように、溶けやすさの差を利用して、目的の物質を、別の溶媒に溶かし出す操作を、抽出といいます。"],[37,"手順2です。静置すると、2つの層に分かれます。ヨウ素が移ったヘキサンの層は、紫色です。水の層は、色がうすくなります。"],[44,"手順3です。出題ポイント。栓をはずします。空気を入れて、下の液を流れやすくするためです。"],[50,"手順4です。コックを開いて、下の層の水を、ビーカーに出します。境目まで来たら、コックを閉じます。"],[57,"コックの向きに注意します。横向きなら閉じていて、縦向きなら開いています。下層を出し終えたら、必ず横向きにして閉じます。"],[62,"手順5です。上の層のヘキサンは、上の口から、別の容器に取り出します。下の口から出すと、下の口に残った水が混ざるからです。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var body='M168 44 L168 78 Q132 102 132 134 Q132 168 178 194 L178 214 L202 214 L202 194 Q248 168 248 134 Q248 102 212 78 L212 44 Z';
  /* スタンド(支柱は短く) */
  o+=G(.3,GW.base(60,322,240)+GW.rod(100,120,10,190));
  /* リングのうしろ半分(ろうとの後ろ) */
  o+=G(.8,'<rect x="96" y="176" width="18" height="18" style="'+SF+'"/><line x1="114" y1="182" x2="148" y2="182" style="'+KS+'"/><line x1="114" y1="190" x2="148" y2="190" style="'+KS+'"/><path d="M148 186 A42 7 0 0 1 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* ビーカー */
  o+=G(1.2,GW.beaker(191,322,82,70,{nograd:1}));
  o+=G(51,lvl('<rect x="152" y="296" width="78" height="25" style="fill:#BFE0F0;opacity:.9"/>',52,8,.05,1));
  /* ろうと本体(振る間ゆれる) */
  var g='<clipPath id="cfun"><path d="'+body+'"/></clipPath>';
  /* 水層(褐色)→ヨウ素が移り、うすくなる */
  g+=G(9,'<g clip-path="url(#cfun)"><g class="lvl" style="--d:52s;--dur:8s;--s0:1;--s1:.02"><rect x="120" y="132" width="140" height="84" style="fill:#BFE0F0;opacity:.9"/><rect x="120" y="132" width="140" height="84" class="out" style="fill:#B9803A;opacity:.6;--d:37s"/></g></g>');
  /* ヘキサン層(無色→紫) */
  g+=G(16,'<g clip-path="url(#cfun)"><g class="trv" style="--d:52s;--dur:8s;--mx:0px;--my:76px"><g class="lvl" style="--d:63s;--dur:9s;--s0:1;--s1:.02"><rect x="120" y="86" width="140" height="46" style="fill:#EAF2F5;opacity:.8"/><rect x="120" y="86" width="140" height="46" class="fadein" style="fill:#9A6BD1;opacity:.65;--d:37s"/></g></g></g><line x1="132" y1="132" x2="248" y2="132" class="out" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3;--d:52s"/>');
  g+=G(1.6,'<path d="'+body+'" style="fill:#DCEFF4;fill-opacity:.14;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M146 108 Q138 134 158 164" style="stroke:#fff;stroke-width:5;stroke-opacity:.6;stroke-linecap:round;fill:none"/><path d="'+body+'" style="fill:url(#pgG);opacity:.4;stroke:none"/>');
  /* 混ざる粒 */
  [[150,120],[172,108],[196,114],[220,110],[236,126],[160,148],[210,152],[188,170]].forEach(function(p,i){g+='<g class="out" style="--d:36s"><g class="mv" style="--mx:'+(i%2?12:-12)+'px;--my:'+(i%3?10:-10)+'px;--dur:1.1s;--d:'+(25+i*.25)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#9A6BD1;stroke:none;opacity:.85"/></g></g>';});
  /* コック: 本体の横に短い取っ手。横=閉、縦=開 */
  var HD='stroke:var(--ink);stroke-width:5;stroke-linecap:round';
  g+=G(1.9,'<rect x="170" y="214" width="40" height="12" rx="3" style="'+SF+'"/><line x1="190" y1="226" x2="190" y2="246" style="stroke:var(--ink);stroke-width:5"/><circle cx="212" cy="220" r="3.4" style="fill:var(--ink);stroke:none"/><line x1="212" y1="220" x2="236" y2="220" class="out" style="'+HD+';--d:50s"/>');
  g+=G(50,ko(57,'<line x1="212" y1="220" x2="212" y2="244" style="'+HD+'"/>'));
  g+=G(57,'<line x1="212" y1="220" x2="236" y2="220" style="'+HD+'"/>')+G(57.4,'<g class="out" style="--d:61s"><rect x="244" y="246" width="96" height="24" rx="12" style="fill:#FDEBD9;stroke:#E8782A;stroke-width:1.6"/><text x="292" y="263" text-anchor="middle" style="font-size:12px;fill:#B5530F;font-weight:700">横 = 閉じている</text></g>');
  /* 栓: 手順3ではずす */
  g+=G(1.6,'<g class="trv" style="--d:44s;--dur:1.2s;--mx:70px;--my:-22px">'+GW.stopper(190,32,56,40,20)+'</g>');
  o+='<g class="trv" style="--d:62s;--dur:1.4s;--mx:150px;--my:0px"><g class="tilt" style="--d:63.6s;--dur:3s;--a:55deg;transform-origin:190px 100px"><g class="shk" style="--d:24s;--n:34;transform-origin:190px 150px">'+g+'</g></g></g>';
  /* リングの手前半分 */
  o+=G(1.2,'<path d="M148 186 A42 7 0 0 0 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* 流れ */
  var DR='';[0,.6,1.2,1.8,2.4,3,3.6,4.2,4.8,5.4,6,6.6].forEach(function(k){DR+=mvd(190,246,0,60,.9,52+k*.5,2.4);});o+=ko(57,DR);
  /* 上層を取り出す: ろうとを持ち上げて傾け、上の口からビーカーへ */
  o+=G(63,'<path d="M378 128 L378 186 L438 186 L438 128" style="'+KS+'"/>');
  o+=G(63,lvl('<rect x="379" y="170" width="58" height="15" style="fill:#C9B3E6;opacity:.9"/>',69,8,.05,1));
  [0,.8,1.6,2.4,3.2,4,4.8,5.6].forEach(function(k){o+=mvd(388,76,22,50,1,67+k,3,"#9A6BD1");});
  /* ラベル */
  var LB="";LB+=lab(330,126,"ヘキサン層",16.4,"start")+ldr(326,122,246,112,16.6)+lab(330,172,"水層",9.4,"start")+ldr(326,168,238,160,9.6);
  LB+=lab(330,200,"リング",1.2,"start")+ldr(326,196,234,188,1.4)+lab(330,238,"コック",2.2,"start")+ldr(326,234,212,222,2.4);
  LB+=lab(330,300,"ビーカー",1.4,"start")+ldr(326,296,234,296,1.6)+lab(330,44,"栓(上の口)",1.8,"start")+ldr(326,40,222,38,2);
  o+=lab(14,170,"スタンド",.6,"start")+ldr(70,166,98,200,.8);
  o+=ko(61,LB);
  /* 操作の順(順に表示) */
  o+=cardR(480,40,300,262,.4)+tt(630,72,"操作の順",3,16,"hv");
  [["栓をして振る",24],["静置して2層に分ける",37],["栓をはずす",44],["コックを開き下層を出す",50],["上層は上の口から出す",62]].forEach(function(e,i){o+=num(i+1,506,110+i*40,e[1])+tt(530,116+i*40,e[0],e[1]+.2,15,"cl","start");});
  o+=tg("出題ポイント",44);
  return o;}},

{d:52,caps:[[0,"クロマトグラフィーは、物質が、ろ紙などに吸着する強さの違いを利用した分離です。吸着とは、物質が、表面にくっつくことです。"],[8,"ろ紙の下のほうに、インクを点で付けます。これを原点とします。"],[14,"ろ紙の下の端を、展開溶媒につけます。原点は、溶媒の液面より、上にします。"],[22,"溶媒が、ろ紙を上へしみ上がります。それと同時に、インクの色素も、原点から上へ動き出します。"],[34,"吸着されにくい物質ほど、速く動いて、高い位置まで進みます。吸着されやすい物質は、あまり進みません。"],[44,"こうして、混合物が、成分ごとに別の位置に分かれます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<path d="M150 70 L150 316 L330 316 L330 70" style="'+KS+'"/><rect x="144" y="62" width="192" height="10" rx="2" style="'+SF+'"/>');
  o+=lvl('<rect x="152" y="270" width="176" height="45" style="fill:#BFE0F0;opacity:.9"/>',14,.8,.2,1);
  o+=G(4,'<rect x="204" y="40" width="72" height="250" style="fill:#fff;stroke:var(--muted);stroke-width:1.5"/>');
  o+=lvl('<rect x="205" y="70" width="70" height="218" style="fill:#BFE0F0;opacity:.5"/>',22,20,.083,1);
  o+=G(8,'<line x1="204" y1="250" x2="276" y2="250" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>');
  o+=dotc(240,250,5,"#222",8,1);
  /* 黒点から3つの色素がまっすぐ上へ(溶媒と同時) */
  [["#2E7D32",-150,5.4],["#C8203F",-100,5],["#1F5FBF",-50,4.6]].forEach(function(c){o+=G(22,'<g class="trv" style="--d:22s;--dur:20s;--mx:0px;--my:'+c[1]+'px"><circle cx="240" cy="250" r="'+c[2]+'" style="fill:'+c[0]+';stroke:none"/></g>');});
  o+=lab(360,76,"展開溶媒の先端",36,"start")+ldr(356,72,278,76,36.2);
  o+=lab(360,254,"原点(インクの点)",8,"start")+ldr(356,250,282,250,8.2);
  o+=lab(360,300,"展開溶媒",1,"start")+ldr(356,296,330,296,1.2);
  o+=lab(360,160,"ろ紙",4,"start")+ldr(356,156,278,170,4.2);
  o+=cardR(560,100,220,190,.4)+tt(670,134,"吸着の強さ",34,16,"hv")+tt(582,172,"弱い→よく進む",34,15,"cl","start")+tt(582,210,"強い→あまり進まない",36,15,"cl","start")+tt(582,252,"Rf=色素の移動距離/溶媒の移動距離",40,12,"mut","start");
  return o;}},


/* 10 まとめ */
{d:56,caps:[[0,"最後に、分離法の選択問題です。(1)少量の硫酸銅(Ⅱ)五水和物を含む硝酸カリウムから、硝酸カリウムの結晶を取り出す。答えは、再結晶です。"],[11,"(2)海水を加熱して、水だけを気体にして集め、真水を取り出す。答えは、蒸留です。"],[21,"(3)水性ペンのインクを、ろ紙につけて、ろ紙の先端を水にひたし、色素を分離する。答えは、クロマトグラフィーです。"],[31,"(4)塩化銀の沈殿を含む水溶液から、塩化銀を取り出す。沈殿は水に溶けない固体なので、答えは、ろ過です。"],[41,"(5)茶葉に熱湯を加えて、お茶に含まれる成分を湯に溶かし出す。答えは、抽出です。"],[50,"キーワードは、沈殿ならろ過、温度による溶解度の差なら再結晶、沸点の差なら蒸留です。"]],
 svg:function(){
  var Q=[["(1)","少量の CuSO₄・5H₂O を含む KNO₃ から KNO₃ を取り出す","再結晶",11],["(2)","海水を加熱し、水だけを気体にして集める","蒸留",21],["(3)","水性ペンのインクを、ろ紙で色素に分ける","クロマトグラフィー",31],["(4)","塩化銀の沈殿を含む水溶液から AgCl を取り出す","ろ過",41],["(5)","茶葉に熱湯を加え、成分を湯に溶かし出す","抽出",50]],o="";
  Q.forEach(function(q,i){var y=48+i*54,d=q[3]-10.8;d=[.3,11,21,31,41][i];o+=cardR(30,y,740,46,d)+tt(48,y+31,q[0],d+.1,17,"mut","start")+tt(90,y+31,q[1],d+.2,17,"cl","start")+tt(752,y+31,q[2],[9.5,17.5,29.5,37.5,46][i],20,"hv","end");});
  o+=tg("入試ポイント",50);
  return o;}}
);

/* 左上の見出し(いま何の説明かを示す) */
function HDR(list){var o="";list.forEach(function(h){var w=h[2].length*15+34;o+='<g class="fadein" style="--d:'+h[0]+'s"><g class="out" style="--d:'+h[1]+'s"><rect x="8" y="6" width="'+w+'" height="26" rx="13" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.2"/><text x="22" y="24" class="hv" text-anchor="start" style="font-size:14px">'+h[2]+'</text></g></g>';});return o;}
function addHd(i,list){var f=L2[i].svg,D=L2[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});L2[i].svg=function(p,e){return f(p,e)+HDR(list);};}
addHd(1,[[0,9,"分離と精製"],[9,16,"分離の方法"],[16,24,"ろ過・蒸留"],[24,32,"昇華法・再結晶"],[32,60,"抽出・クロマト"]]);
addHd(2,[[0,10,"ろ過:装置"],[10,19,"ろ過:注ぎ方"],[19,28,"ろ過:足の先"],[28,33,"ろ過:ろ紙"],[33,39,"ろ過:液面"],[39,60,"残渣とろ液"]]);
addHd(3,[[0,8,"ろ過:選択問題"],[8,15,"ア:棒なし"],[15,22,"イ:棒なし"],[22,29,"ウ:先が離れる"],[29,60,"エ:正解"]]);
addHd(4,[[0,11,"蒸留:加熱部"],[11,17,"蒸留:温度計"],[17,27,"蒸留:冷却器"],[27,33,"蒸留:受け"],[33,44,"蒸留:動き"],[44,48,"出題ポイント"],[48,57,"ポイント1:沸騰石"],[57,63,"ポイント2:液量"],[63,71,"ポイント3:温度計"],[71,81,"ポイント4:冷却水"],[81,100,"ポイント5:密栓"]]);
addHd(5,[[0,10,"冷却水の向き"],[10,20,"上から:水の動き"],[20,30,"上から:結果"],[30,40,"下から:水の動き"],[40,47,"下から:結果"],[47,70,"まとめ"]]);
addHd(6,[[0,7,"分留とは"],[7,13,"分留:例"],[13,23,"分留:液体空気"],[23,40,"分留:石油"]]);
addHd(7,[[0,8,"昇華法:装置"],[8,15,"昇華法:準備"],[15,26,"昇華:気体に"],[26,40,"昇華:付着"],[40,60,"砂は残る"]]);
addHd(8,[[0,8,"再結晶とは"],[8,18,"溶解度"],[18,28,"溶解度曲線"],[28,36,"不純物"],[36,43,"冷やす"],[43,60,"ろ過して精製"]]);
addHd(9,[[0,9,"抽出:装置"],[9,16,"水溶液を入れる"],[16,24,"ヘキサンを加える"],[24,37,"手順1:振る"],[37,44,"手順2:静置"],[44,50,"手順3:栓をはずす"],[50,62,"手順4:コック"],[62,90,"手順5:上層"]]);
addHd(10,[[0,8,"クロマトとは"],[8,14,"原点をつける"],[14,22,"溶媒につける"],[22,34,"溶媒が上昇"],[34,44,"吸着の差"],[44,60,"分離できた"]]);
addHd(11,[[0,11,"選択問題(1)"],[11,21,"選択問題(2)"],[21,31,"選択問題(3)"],[31,41,"選択問題(4)"],[41,50,"選択問題(5)"],[50,70,"まとめ"]]);

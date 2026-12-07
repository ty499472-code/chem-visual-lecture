/* ===== 第3回 構成元素の確認: 図の作り直し(ガラス・水・器具) + 炎色反応の語呂合わせ ===== */
function l3Loc(ox,oy,a,x,y){var r=a*Math.PI/180;return [ox+x*Math.cos(r)-y*Math.sin(r),oy+x*Math.sin(r)+y*Math.cos(r)];}
/* 横向きの試験管(局所座標: 閉じた端が x=0、口が x=Lm、半径18) */
function l3Tube(Lm,inner){var b='M'+Lm+' -18 L18 -18 A18 18 0 0 0 18 18 L'+Lm+' 18';
  return '<path d="'+b+' Z" style="fill:#DCEFF4;fill-opacity:.28;stroke:none"/>'+(inner||'')
   +'<path d="'+b+'" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>'
   +'<rect x="'+(Lm-4)+'" y="-21" width="7" height="42" rx="3" style="fill:#F2F6F8;fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>'
   +'<path d="M22 -11 L'+(Lm-12)+' -11" style="stroke:#fff;stroke-width:3;stroke-opacity:.75;stroke-linecap:round"/>'
   +'<path d="M26 12 L'+(Lm-30)+' 12" style="stroke:#fff;stroke-width:1.6;stroke-opacity:.5;stroke-linecap:round"/>';}
var L3POW='<path d="M12 7 Q10 -3 24 -4 L62 -4 L62 17.4 L22 17.6 Q10 16 12 7 Z" style="fill:#F4F0E6;stroke:#D2C9B4;stroke-width:1"/>';
function l3Wire(x1,y1,x2,y2){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/>';}
var L3BL="#BFE3F2";
/* 沈殿がたまる(粒子が落ちて底の山になる) */
function l3Ppt(cx,by,col,t0,rr){var o="",rows=[[4,-10,6.6],[5,-13,6.6],[5,-13,6.6],[4,-10,6.6]],k,i,n=0;
  for(k=0;k<4;k++){var r=rows[k];for(i=0;i<r[0];i++){var ex=cx+r[1]+i*r[2]+(k%2?1.6:-1.6),ey=by-8-k*6.4,sx=cx-14+((n*7)%28),sy=by-rr-8+((n*5)%10),dd=t0+(n%6)*.25;
    o+=G(dd,'<g class="trv" style="--d:'+(dd+.8)+'s;--dur:'+(2+(n%4)*.35)+'s;--mx:'+(ex-sx).toFixed(1)+'px;--my:'+(ey-sy).toFixed(1)+'px"><circle cx="'+sx.toFixed(1)+'" cy="'+sy.toFixed(1)+'" r="3.1" style="fill:'+col+';stroke:var(--ink);stroke-width:.9"/></g>');n++;}}
  return o;}
/* スポイト */
function l3Drop(x,y0,d){return G(d,'<path d="M'+(x-9)+' '+(y0+18)+' C'+(x-10)+' '+(y0-2)+' '+(x+10)+' '+(y0-2)+' '+(x+9)+' '+(y0+18)+' Z" style="fill:#C8383C;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x-6)+'" y="'+(y0+17)+'" width="12" height="5" rx="1.5" style="fill:#8E9499;stroke:var(--ink);stroke-width:1.4"/><path d="M'+(x-5)+' '+(y0+22)+' L'+(x-5)+' '+(y0+44)+' L'+(x-1.2)+' '+(y0+60)+' L'+(x+1.2)+' '+(y0+60)+' L'+(x+5)+' '+(y0+44)+' L'+(x+5)+' '+(y0+22)+' Z" style="fill:#EAF3F7;fill-opacity:.75;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(x-3)+'" y="'+(y0+26)+'" width="2" height="22" rx="1" style="fill:#fff;opacity:.9"/>');}

/* 1 概要 */
L3[1].svg=function(){
  var o=SPD,i;
  o+=cardR(40,50,340,250,.4)+cardR(420,50,340,250,.8);
  o+=tt(210,80,"(a) 炎色反応",12,22,"nm")+tt(590,80,"(b) 沈殿・色の変化",24,22,"nm");
  o+=tt(210,104,"炎の色で元素がわかる",14,14,"cl")+tt(590,104,"沈殿や色の変化で元素がわかる",26,14,"cl");
  [[112,"#F2C200","#F7DC5A","#FFF6C8","Na","黄"],[210,"#E0343B","#F07A7E","#FFE3E3","Li","赤"],[308,"#B06AB3","#D3A0D6","#F5E6F7","K","赤紫"]].forEach(function(b,i){
    o+=G(1.6+i*.2,GW.burner(b[0]-14,262,60,{flame:false}));
    o+=fireF(b[0]-14,203,.7,b[1],b[2],b[3],13+i*.4);
    o+=tt(b[0]-14,288,b[4]+"  "+b[5],13.4+i*.4,16,"nm");});
  [[520,"#fff","白色沈殿",25],[660,"#2B2B2B","黒色沈殿",31]].forEach(function(T,k){
    o+=G(1.6,GW.tube(T[0],262,36,126,{lv:.6,liq:L3BL}));
    o+=l3Ppt(T[0],262,T[1],T[3],17)+tt(T[0],288,T[2],T[3]+1,15,"nm");});
  o+=tg("成分元素",1);
  return o;};
/* 2 炎色反応の実験 */
L3[2].svg=function(){
  var o=SPD,i;
  o+=G(.4,'<polygon points="146,326 330,326 346,314 162,314" style="fill:#C9D0D4;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>');
  o+=G(.4,GW.burner(222,316,98,{flame:false}));
  o+=fireF(222,216,.98,"#BFD8F7","#6FA3EA","#2F58B8",1,.62);
  o+=lab(290,142,"外炎",1.6,"start")+ldr(286,138,246,150,1.8)+lab(290,198,"内炎",1.6,"start")+ldr(286,194,230,196,1.8)+lab(290,298,"ガスバーナー",1.2,"start")+ldr(286,294,252,302,1.4);
  /* 濃塩酸のビーカー+白金線(手順1) */
  o+=G(9,GW.beaker(80,318,84,76,{lv:.5,liq:"#E8F0CC"}));
  o+=lab(80,236,"濃塩酸",9.2,"middle");
  o+=ko(18,G(9.6,'<line x1="146" y1="214" x2="88" y2="296" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><line x1="146" y1="214" x2="164" y2="190" style="stroke:#8A6D52;stroke-width:9;stroke-linecap:round"/><circle cx="86" cy="298" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>'));
  /* 白金線(炎の中) */
  o+=G(18,'<line x1="332" y1="62" x2="246" y2="142" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><line x1="332" y1="62" x2="356" y2="40" style="stroke:#8A6D52;stroke-width:9;stroke-linecap:round"/><circle cx="243" cy="145" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=lab(364,52,"白金線",18.4,"start")+ldr(360,48,300,100,18.6);
  o+=G(27,'<circle cx="243" cy="145" r="5" style="fill:#EDEFF2;stroke:var(--ink);stroke-width:2.4"/>');
  o+=fireF(244,142,.34,"#2EAD6A","#86DFA8","#EFFFF4",38)+lab(176,92,"色のついた小さな炎",38.4,"end",14)+ldr(180,96,236,118,38.6);
  o+=cardR(470,50,300,240,.4);
  [["白金線を濃塩酸で洗う",9],["炎に入れ、色がつかないか確認",18],["試料をつけて外炎に入れる",27],["炎の色を観察する",38]].forEach(function(e,i){var y=108+i*44;o+=num(i+1,494,y,e[1])+tt(514,y+6,e[0],e[1]+.2,15,"cl","start");});
  o+=tt(620,80,"炎色反応の手順",1,16,"hv");
  return o;};
/* 5(沈殿): スポイトで滴下 */
L3[5].svg=function(){
  var o=SPD;
  o+=cardR(30,50,360,250,.4)+cardR(410,50,360,250,.6);
  o+=tt(46,80,"塩素 Cl の検出",10,17,"hv","start")+tt(426,80,"硫黄 S の検出",34,17,"hv","start");
  [[216,"Cl⁻を含む水溶液","AgNO₃水溶液","AgCl(白色沈殿)","#fff",10,18,25],[596,"S²⁻を含む水溶液","酢酸鉛(Ⅱ)水溶液","PbS(黒色沈殿)","#2B2B2B",34,36,42]].forEach(function(c,k){
    var cx=c[0],by=270,w=54,h=138,top=by-h,ly=by-h*.62;
    o+=G(c[5]+.4,GW.tube(cx,by,w,h,{lv:.62,liq:L3BL}));
    o+=lab(cx-58,172,c[1],c[5]+.6,"end",13)+ldr(cx-54,176,cx-w/2+2,196,c[5]+.8);
    o+=l3Drop(cx,86,c[6]);
    o+=lab(cx+36,106,c[2],c[6]+.2,"start",13)+ldr(cx+32,104,cx+10,106,c[6]+.4);
    [0,1,2].forEach(function(j){o+=mvd(cx,150,0,ly-148,1.0,c[6]+1+j*.9,3.4,"#D5DEE6");});
    o+=ko(c[7]+8,G(c[7]-.4,'<ellipse cx="'+cx+'" cy="'+(ly+26)+'" rx="'+(w/2-9)+'" ry="14" style="fill:'+c[4]+';fill-opacity:.3;stroke:none"/>'));
    o+=l3Ppt(cx,by,c[4],c[7],w/2)+tt(cx,294,c[3],c[7]+1.6,14,"nm");});
  return o;};
/* 6(加熱して調べる装置) */
L3[6].svg=function(){
  var o=SPD,A=8,OX=118,OY=150,Lm=172,loc=function(x,y){return l3Loc(OX,OY,A,x,y);},i,p;
  o+=G(.3,spBase(40,322,200)+spRod(64,84,316,8));
  /* 加熱する試験管(口は少し下向き) */
  var pw=l3Tube(Lm,L3POW);
  var stp='<polygon points="'+(Lm-8)+',-13 '+(Lm+11)+',-16 '+(Lm+11)+',16 '+(Lm-8)+',13" style="fill:url(#spRb);stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>';
  var dr=G(38,'<circle cx="'+(Lm-14)+'" cy="13.5" r="2.6" style="fill:#4FA6E4"/><circle cx="'+(Lm-26)+'" cy="14.5" r="2.2" style="fill:#4FA6E4"/><circle cx="'+(Lm-8)+'" cy="14" r="2.2" style="fill:#4FA6E4"/>');
  p=loc(46,0);
  o+=G(.8,spBoss(68,150)+spArm(68,p[0],150));
  o+=G(.8,'<g transform="translate('+OX+' '+OY+') rotate('+A+')">'+pw+stp+dr+'<rect x="40" y="-24" width="12" height="48" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/></g>');
  /* 導管 */
  var s0=loc(Lm+11,0),dy=s0[1]+2;
  o+=G(1.6,'<path d="M'+loc(Lm-16,0)[0].toFixed(1)+' '+loc(Lm-16,0)[1].toFixed(1)+' L'+(s0[0]+14)+' '+dy+' L338 '+dy+' L338 292" style="stroke:var(--ink);stroke-width:6;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M'+loc(Lm-16,0)[0].toFixed(1)+' '+loc(Lm-16,0)[1].toFixed(1)+' L'+(s0[0]+14)+' '+dy+' L338 '+dy+' L338 292" style="stroke:#EAF3F7;stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  /* ガスバーナー */
  o+=G(2.4,GW.burner(124,314,90,{flame:false}));
  o+=fireF(124,226,.55,"#BFD8F7","#6FA3EA","#2F58B8",2.8,.62);
  /* 石灰水 */
  o+=G(3,GW.tube(338,314,48,134,{lv:.55,liq:"#D9EEF5"}));
  o+=G(24,'<path d="M315 '+(314-134*.55)+' L315 296 A23 23 0 0 0 361 296 L361 '+(314-134*.55)+' Z" style="fill:#fff;fill-opacity:.82;stroke:none"/>');
  [0,.8,1.6,2.4,3.2,4,4.8].forEach(function(k){o+=mvd(338,290,(k%2?5:-5),-40,1.5,13+k,2.6,"#EAF3F7");});
  /* 発生する気体: 試験管内→導管→石灰水 */
  var q1=loc(60,-4),q2=loc(Lm-18,-4);
  [0,.9,1.8].forEach(function(k){o+=mvd(q1[0].toFixed(1),q1[1].toFixed(1),(q2[0]-q1[0]).toFixed(1),(q2[1]-q1[1]).toFixed(1),1.6,10+k,3,"#C9CED2")+mvd(s0[0]+10,dy,338-s0[0]-10,0,1.2,12.4+k,3,"#C9CED2")+mvd(338,dy+4,0,110,1.4,13.8+k,3,"#C9CED2");});
  /* ラベル */
  o+=lab(366,150,"導管",2.8,"start")+ldr(362,146,342,dy-2,3)+lab(376,246,"石灰水",3.8,"start")+ldr(372,242,364,254,4)+lab(376,284,"白濁する",24.4,"start",14);
  o+=lab(200,78,"試験管(NaHCO₃)",1,"start",15)+ldr(244,84,214,148,1.2)+lab(170,302,"ガスバーナー",2.6,"start",14)+ldr(168,298,150,298,2.8)+lab(20,64,"口は少し下向き",.9,"start",14);
  /* 水の確認 */
  o+=cardR(440,50,330,250,43.6)+tt(605,80,"管口にたまった液体で、水を確認",44,15,"hv");
  o+=G(44.4,'<path d="M486 262 Q526 284 566 262 Z" style="fill:#EAF3F7;fill-opacity:.7;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/><ellipse cx="526" cy="261" rx="40" ry="6" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.4"/>')+G(44.6,'<path d="M498 261 Q526 238 554 261 Z" style="fill:#F6F6F2;stroke:#BFC4C8;stroke-width:1.2"/>');
  o+=G(54,'<path d="M498 261 Q526 238 554 261 Z" style="fill:#3C7AD8;stroke:#2A5FB4;stroke-width:1.2"/>');
  o+=G(50,'<line x1="580" y1="140" x2="540" y2="200" style="stroke:#EAF3F7;stroke-width:6;stroke-linecap:round"/><line x1="580" y1="140" x2="540" y2="200" style="stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-opacity:.8"/>');
  o+=mvd(540,204,-4,36,1.2,50.6,3.4,"#4FA6E4")+mvd(540,204,-4,36,1.2,52,3.4,"#4FA6E4");
  o+=lab(526,126,"硫酸銅(Ⅱ)無水塩",44.8,"middle",14)+lab(526,290,"白 → 青",54.4,"middle",15);
  o+=G(66,'<rect x="640" y="236" width="82" height="22" rx="2" style="fill:#3C7AD8;stroke:var(--ink);stroke-width:1.4"/>')+G(70,'<rect x="640" y="236" width="82" height="22" rx="2" style="fill:#D8453A;stroke:var(--ink);stroke-width:1.4"/>');
  o+=lab(681,126,"塩化コバルト紙",66.4,"middle",14)+lab(681,290,"青 → 赤",70.4,"middle",15);
  return o;};
/* 7(試験管の向き) */
L3[7].svg=function(){
  var o=SPD,SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=cardR(30,50,360,246,.4)+cardR(410,50,360,246,.6);
  o+=tt(210,84,"口を下に向ける",1,18,"hv")+tt(590,84,"口を上に向ける",1,18,"hv");
  o+=G(8,'<circle cx="360" cy="84" r="14" style="fill:var(--accent)"/><text x="360" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=G(20,'<circle cx="740" cy="84" r="14" style="fill:#C8203F"/><text x="740" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  var TB=l3Tube(150,L3POW);
  o+=G(.8,'<g transform="translate(76 156) rotate(12)">'+TB+'</g>');
  o+=G(.8,'<g transform="translate(456 214) rotate(-12)">'+TB+'</g>');
  o+=G(1.2,GW.burner(98,270,50,{flame:false})+fireF(98,220,.4,"#BFD8F7","#6FA3EA","#2F58B8",null,.62));
  o+=G(1.2,GW.burner(478,276,40,{flame:false})+fireF(478,236,.4,"#BFD8F7","#6FA3EA","#2F58B8",null,.62));
  var m1=l3Loc(76,156,12,140,14),m2=l3Loc(456,214,-12,140,14);
  o+=G(9,'<circle cx="'+m1[0].toFixed(1)+'" cy="'+m1[1].toFixed(1)+'" r="3" style="fill:#4FA6E4"/>');
  [0,1,2].forEach(function(k){o+=mvd(m1[0].toFixed(1),(m1[1]+4).toFixed(1),10,50,1.5,12+k*1.2,3.2,"#4FA6E4");});
  o+=G(21,'<circle cx="'+m2[0].toFixed(1)+'" cy="'+m2[1].toFixed(1)+'" r="3" style="fill:#4FA6E4"/>');
  [0,1,2].forEach(function(k){o+=G(22+k*2,'<g class="trv" style="--d:'+(22+k*2)+'s;--dur:6s;--mx:'+(-100*Math.cos(12*Math.PI/180)).toFixed(1)+'px;--my:'+(100*Math.sin(12*Math.PI/180)).toFixed(1)+'px"><circle cx="'+m2[0].toFixed(1)+'" cy="'+m2[1].toFixed(1)+'" r="3.2" style="fill:#4FA6E4"/></g>');});
  o+=G(33,'<path d="M440 196 L448 206 L442 214 L450 224 L444 232" style="stroke:#C8203F;stroke-width:3;fill:none;stroke-linecap:round"/><text x="590" y="130" style="font:700 20px var(--sans);fill:#C8203F" text-anchor="middle">割れる!</text>');
  o+=lab(176,290,"水は口から外へ",9,"start")+lab(548,290,"水が熱い底へもどる",21,"start");
  return o;};

/* ===== 炎色反応の語呂合わせ(7色の次に入れる) ===== */
var GORO={d:66,caps:[[0,"炎色反応の7つの色を、語呂合わせで覚えましょう。"],[6,"「"+'<b class="ckw">リアカー</b> <b class="ckw">なき</b> <b class="ckw">K村</b> <b class="ckw">動力</b> <b class="ckw">借りようと</b> <b class="ckw">するもくれない</b> <b class="ckw">馬力</b>'+"」です。"],[16,"リアカー。Li は赤です。リ・アカー、で Li と赤(アカ)です。"],[22,"なき。Na は黄です。ナ・キ、で Na と黄(キ)です。"],[28,"K村。K は赤紫です。ケー・むら、で K と紫(ムラサキ)です。"],[34,"動力。Cu は青緑です。銅(ドウ)・りょく、で Cu と緑(リョク)です。"],[40,"借りようと。Ca は橙赤です。カ・り・よう・と、で Ca と橙(トウ)です。"],[47,"するもくれない。Sr は紅です。スル、で Sr と紅(クレナイ)です。"],[54,"馬力。Ba は黄緑です。バ・りょく、で Ba と黄緑です。"],[60,"この語呂合わせで、7つの元素の炎色反応をまとめて覚えられます。"]],
 svg:function(){
  var o=SPD,E=[["Li","赤","#E0343B","#F07A7E","#FFE3E3","リアカー","Li・赤(アカ)",16],["Na","黄","#F2C200","#F7DC5A","#FFF6C8","なき","Na・黄(キ)",22],["K","赤紫","#B06AB3","#D3A0D6","#F5E6F7","K村","K・紫(ムラ)",28],["Cu","青緑","#1FAF9A","#6AD7C6","#DFF8F3","動力","銅(ドウ)・緑(リョク)",34],["Ca","橙赤","#F08A24","#F7B86A","#FFE9CC","借りようと","Ca・橙(トウ)",40],["Sr","紅","#C2185B","#E16A97","#FADCE8","するもくれない","Sr(スル)・紅(クレナイ)",47],["Ba","黄緑","#9CC23A","#C6DE7C","#F0F8D8","馬力","Ba(バ)・緑(リョク)",54]];
  var x=40,sz=17,gap=14,ch=[];
  E.forEach(function(e){var w=wl12(e[5],sz);ch.push([x,w]);x+=w+gap;});
  var tot=x-gap-40,off=(720-tot)/2;
  o+=cardR(20,44,760,50,.4);
  E.forEach(function(e,i){var cx=ch[i][0]+off,w=ch[i][1];
    o+=tt(cx+w/2,76,e[5],6+i*.4,sz,"nm")+G(6+i*.4,'<rect x="'+cx+'" y="82" width="'+w+'" height="4" rx="2" style="fill:'+e[2]+'"/>');});
  E.forEach(function(e,i){var x0=14+i*110,cx=x0+51,te=e[7];
    o+=cardR(x0,104,102,200,.5+i*.1);
    o+=tt(cx,130,e[5],te,e[5].length>6?12:15,"hv")+tt(cx,150,e[6].split("・")[0],te+.3,12,"cl")+tt(cx,168,e[6].split("・")[1],te+.3,12,"cl");
    o+=fireF(cx,252,.56,e[2],e[3],e[4],.8+i*.1);
    o+=tt(cx,276,e[0],.9+i*.1,22,"nm")+tt(cx,296,e[1],te+.4,15,"hv");
    var hr='<rect x="'+(x0-3)+'" y="101" width="108" height="206" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>';
    o+=(i<6)?ko(te+6,G(te,hr)):G(te,hr);});
  o+=tg("語呂合わせ",1);
  return o;}};

/* 4 炎色反応のしくみ(補足): 炎の中の原子で電子が上がり、もどるときに光が出る。つづいて元素ごとの違い、花火 */
(function(){
var KWd=function(t){return '<b class="ckw">'+t+'</b>';};
L3[4].d=46;
L3[4].caps=[[0,"なぜ炎に色がつくのでしょうか。炎の中の原子は、熱せられると、"+KWd("エネルギーの高い状態")+"になります。"],[11,"そのあと、もとの"+KWd("安定した状態")+"にもどるとき、受け取ったエネルギーを、"+KWd("光")+"として放出します。"],[22,"放出されるエネルギーは元素によって違うので、"+KWd("光の色")+"も元素によって変わります。"],[34,"花火の色は、この炎色反応を利用しています。"]];
L3[4].svg=function(){
  var o="",i,k,AX=92,AY=162,YH=112,YL=250,EX=603;
  var ink="stroke:var(--ink);stroke-width:2.2";
  /* ---- 0〜22秒: 炎の中の原子(左)とエネルギーの図(右) ---- */
  var A=cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3);
  A+=G(.3,GW.burner(AX,262,60,{flame:false}))+fireF(AX,203,.8,"#F2C200","#F7DC5A","#FFF6C8",.4);
  /* 炎の中の一部を拡大して、原子を見る */
  var AX2=272;
  A+=G(.6,'<circle cx="'+AX+'" cy="170" r="13" style="fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:3 3"/><path d="M'+(AX+10)+' 160 L'+(AX2-52)+' 100 M'+(AX+10)+' 180 L'+(AX2-52)+' 220" style="stroke:var(--line);stroke-width:1.6;stroke-dasharray:4 4;fill:none"/>');
  A+=G(.8,'<circle cx="'+AX2+'" cy="'+AY+'" r="76" style="fill:#FDFDFB;stroke:var(--ink);stroke-width:2"/><circle cx="'+AX2+'" cy="'+AY+'" r="62" style="fill:none;stroke:#7B8A92;stroke-width:1.6;stroke-dasharray:4 4"/><circle cx="'+AX2+'" cy="'+AY+'" r="30" style="fill:none;stroke:var(--ink);stroke-width:1.8"/><circle cx="'+AX2+'" cy="'+AY+'" r="9" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.6"/>');
  A+=tt(AX2,AY-86,"炎の中の原子(拡大)",.8,15,"hv");
  var edot=function(x,y,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+s+'" style="fill:#3F86D6;stroke:var(--ink);stroke-width:1.6"/>';};
  A+=ko(11.4,G(.9,'<g class="trv" style="--d:5s;--dur:1.4s;--mx:32px;--my:0px">'+edot(AX2+30,AY,7.5)+'</g>'));
  A+=G(11.2,'<g class="trv" style="--d:12s;--dur:1.2s;--mx:-32px;--my:0px">'+edot(AX2+62,AY,7.5)+'</g>');
  A+=G(12.4,'<g class="trv" style="--d:12.4s;--dur:3s;--mx:84px;--my:0px"><path d="M'+(AX2+76)+' '+AY+' q8 -13 16 0 t16 0 t16 0" style="fill:none;stroke:#F2B800;stroke-width:3.6;stroke-linecap:round"/></g>');
  A+=tt(436,AY-34,"光を放出",13.6,16,"hv");
  /* 右: エネルギーの高さ */
  A+=tt(650,76,"エネルギーの高さ",.3,15,"hv");
  A+=G(.5,'<line x1="556" y1="'+YH+'" x2="650" y2="'+YH+'" style="'+ink+'"/><line x1="556" y1="'+YL+'" x2="650" y2="'+YL+'" style="'+ink+'"/>');
  A+=lab(658,YH+5,"高い状態",.6,"start",13)+lab(658,YL+5,"安定した状態",.6,"start",13);
  A+=ko(11.4,G(.6,'<g class="trv" style="--d:5s;--dur:1.4s;--mx:0px;--my:'+(YH-YL+9)+'px">'+edot(EX,YL-9,8)+'</g>'));
  A+=G(11.2,'<g class="trv" style="--d:12s;--dur:1.2s;--mx:0px;--my:'+(YL-YH-9)+'px">'+edot(EX,YH+9,8)+'</g>');
  A+=G(5,'<path d="M575 232 L575 134 M567 144 L575 134 L583 144" style="fill:none;stroke:#E8651A;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>')+tt(566,188,"吸収",5.2,14,"cl","end");
  A+=G(12.4,'<path d="M634 134 L634 232 M626 222 L634 232 L642 222" style="fill:none;stroke:#F2B800;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>')+tt(642,188,"光",12.6,14,"cl","start");
  o+=A;
  o=cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3)+ko(21.6,o.replace(cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3),""));
  /* ---- 22〜34秒: 元素ごとに、エネルギーの差が違う ---- */
  var T=[["Li","赤","#E0343B",176,"小"],["Na","黄","#F2B800",138,"中"],["Cu","青緑","#1FAF9A",100,"大"]];
  var B="";
  T.forEach(function(e,j){var cx=105+j*165,d0=22.4+j*.9;
    B+=ko(33.6,G(d0,'<line x1="'+(cx-52)+'" y1="'+e[3]+'" x2="'+(cx+52)+'" y2="'+e[3]+'" style="'+ink+'"/><line x1="'+(cx-52)+'" y1="'+YL+'" x2="'+(cx+52)+'" y2="'+YL+'" style="'+ink+'"/><path d="M'+cx+' '+(e[3]+8)+' L'+cx+' '+(YL-8)+' M'+(cx-8)+' '+(YL-18)+' L'+cx+' '+(YL-8)+' L'+(cx+8)+' '+(YL-18)+'" style="fill:none;stroke:'+e[2]+';stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>'));
    B+=ko(33.6,tt(cx,YL+30,e[0]+"  "+e[1],d0+.4,17,"nm"));
    B+=ko(33.6,G(d0+.6,'<text x="'+(cx+12)+'" y="'+Math.round((e[3]+YL)/2+5)+'" class="cl" style="font-size:13px">差 '+e[4]+'</text>'));});
  B+=ko(33.6,tt(270,78,"放出するエネルギー(差)が元素ごとに違う",22.2,15,"hv"));
  o+=B;
  var C=ko(33.6,tt(650,76,"光の色",22.4,16,"hv"));
  T.forEach(function(e,j){var y=118+j*58;C+=ko(33.6,flameIc(566,y+16,.9,e[2],23+j*.9)+tt(594,y+8,e[0]+"  "+e[1]+"色",23.2+j*.9,16,"nm","start")+tt(594,y+28,"差 "+e[4]+"",23.4+j*.9,13,"cl","start"));});
  o+=C;
  /* ---- 34〜46秒: 花火 ---- */
  var F=[[110,170,"#E0343B","Sr"],[228,222,"#F2B800","Na"],[336,150,"#2FAE5A","Ba"],[438,214,"#2F6BD6","Cu"]];
  o+=tt(270,78,"花火は、炎色反応を利用しています",34,15,"hv");
  F.forEach(function(f,j){var d0=34.4+j*.5;
    for(k=0;k<12;k++){var a=k/12*Math.PI*2;o+=G(d0,'<circle cx="'+(f[0]+Math.cos(a)*32).toFixed(1)+'" cy="'+(f[1]+Math.sin(a)*32).toFixed(1)+'" r="4" style="fill:'+f[2]+'"/><circle cx="'+(f[0]+Math.cos(a+.26)*18).toFixed(1)+'" cy="'+(f[1]+Math.sin(a+.26)*18).toFixed(1)+'" r="3" style="fill:'+f[2]+'"/>');}
    o+=G(d0,'<circle cx="'+f[0]+'" cy="'+f[1]+'" r="4.6" style="fill:'+f[2]+'"/>');});
  o+=tt(650,76,"花火の色",34.2,16,"hv");
  [["赤","Sr","#E0343B"],["黄","Na","#F2B800"],["緑","Ba","#2FAE5A"],["青","Cu","#2F6BD6"]].forEach(function(e,j){var y=116+j*42;
    o+=G(34.6+j*.5,'<circle cx="566" cy="'+y+'" r="11" style="fill:'+e[2]+';stroke:var(--ink);stroke-width:1.4"/>')+tt(592,y+6,e[0]+"  "+e[1],34.8+j*.5,17,"nm","start");});
  return o;};
})();

/* ========== 第21回 化学の基本法則 ========== */
function scl21(x,y,w,txt,t,col){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="14" rx="4" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(x+w/2-30)+'" y="'+(y+14)+'" width="60" height="22" rx="4" style="fill:#2B2D31"/>')+tc12(x+w/2,y+31,txt,t+.2,13,"#7CFF9E");}
function jar21(x,y,w,h,t,cap){return G(t,'<path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/>'+(cap?'<rect x="'+(x-4)+'" y="'+(y-10)+'" width="'+(w+8)+'" height="10" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>':''));}
/* 電子天秤(皿・本体・表示窓)。a: はじめの表示,b: あとの表示(時刻 ta に切りかわる) */
function bal21(cx,w,t,a,b,ta,col){var o=G(t,'<rect x="'+(cx-w*.38)+'" y="200" width="'+(w*.76)+'" height="7" rx="3" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(cx-6)+'" y="207" width="12" height="5" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(cx-w/2)+'" y="212" width="'+w+'" height="40" rx="9" style="fill:#D5DADF;stroke:var(--ink);stroke-width:2"/><rect x="'+(cx-w*.3)+'" y="219" width="'+(w*.6)+'" height="25" rx="4" style="fill:#1E2A2E;stroke:var(--ink);stroke-width:1.2"/><circle cx="'+(cx+w*.4)+'" cy="232" r="3.2" style="fill:#9AA3AB;stroke:var(--ink);stroke-width:1"/><circle cx="'+(cx-w*.4)+'" cy="232" r="3.2" style="fill:#9AA3AB;stroke:var(--ink);stroke-width:1"/><rect x="'+(cx-w/2+10)+'" y="252" width="18" height="4" rx="2" style="fill:#6C757D"/><rect x="'+(cx+w/2-28)+'" y="252" width="18" height="4" rx="2" style="fill:#6C757D"/>');
  if(b&&typeof b==="object"){/* 数字が 1 目盛りずつ 変わっていく(デジタル表示) */
    var n=Math.round(Math.abs(b.v1-b.v0)/b.st),k,v,tk,sw=function(t0,t1,txt){var g='<g class="sw" style="--d:'+t0+'s">'+(t1?'<g class="swo" style="--d:'+t1+'s">'+txt+'</g>':txt)+'</g>';return g;};
    o+=sw(t+.3,ta,tc12(cx,238,a,0,16,"#7CFF9E"));
    for(k=1;k<=n;k++){v=(b.v0+(b.v1>b.v0?1:-1)*b.st*k).toFixed(1)+" g";tk=ta+(k-1)*b.dt;o+=sw(tk,k<n?tk+b.dt:0,tc12(cx,238,v,0,16,col||"#7CFF9E"));}
  }else if(b){o+=ko(ta,tc12(cx,238,a,t+.3,16,"#7CFF9E"))+G(ta,tc12(cx,238,b,ta,16,col||"#7CFF9E"));}else o+=tc12(cx,238,a,t+.3,16,col||"#7CFF9E");return o;}
/* 炎(外炎・中炎・内炎の3層)。基部 (x,y)、拡大率 s */
function fl21(x,y,s,t){var P='M0 0 C-11 -3 -14 -17 -7 -30 C-4 -37 -2 -43 -1 -52 C5 -44 13 -31 13 -17 C13 -6 8 -1 0 0Z';
  return G(t,'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="flame"><path d="'+P+'" style="fill:#F28C28;stroke:var(--ink);stroke-width:'+(1.4/s).toFixed(2)+'"/><path d="'+P+'" transform="translate(1.6 -1) scale(.66 .72)" style="fill:#FFC23D"/><path d="'+P+'" transform="translate(2.6 -1) scale(.34 .44)" style="fill:#FFF4B8"/></g></g>');}
/* スチールウール: ほそい鉄の繊維をからませた かたまり */
function wool21(cx,cy,w,h,seed,col,sw,n){var r=lcg(seed),d="",i,k=0;
  while(k<(n||40)){var x0=cx+(r()-.5)*w,y0=cy+(r()-.5)*h,e=((x0-cx)/(w/2))*((x0-cx)/(w/2))+((y0-cy)/(h/2))*((y0-cy)/(h/2));if(e>1)continue;k++;
    var an=r()*Math.PI,l=14+r()*18,x1=x0+Math.cos(an)*l,y1=Math.min(198,y0+Math.sin(an)*l*.55),qx=x0+(r()-.5)*34,qy=Math.min(198,y0+(r()-.5)*22);
    d+='M'+x0.toFixed(1)+' '+y0.toFixed(1)+' Q'+qx.toFixed(1)+' '+qy.toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1)+' ';}
  return '<path d="'+d+'" style="fill:none;stroke:'+col+';stroke-width:'+sw+';stroke-linecap:round"/>';}
/* 酸素分子 O₂(2つの原子)が飛んでくる */
function o221(x,y,t,dx,dy,dur){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+(x-4)+'" cy="'+y+'" r="5.5" style="fill:#7FB5E8;stroke:var(--ink);stroke-width:1.2"/><circle cx="'+(x+4)+'" cy="'+y+'" r="5.5" style="fill:#7FB5E8;stroke:var(--ink);stroke-width:1.2"/></g>');}
var L21=[
{d:6,caps:[[0,"第21回は、化学の基本法則です。物質の量について、昔の科学者たちが見つけた、5つの法則を、見ていきましょう。"]],svg:title1("質量保存・定比例・倍数比例・気体反応・アボガドロ")},
/* 1 質量保存(実験) */
{d:62,caps:[[0,"物質が化学変化しても、変化の前後で、物質全体の質量は変わりません。これを、質量保存の法則といいます。1774年、ラボアジエが、見つけました。"],[16,"スチールウールを、大気中で燃やします。燃やした後は、重くなります。鉄に、空気中の酸素が、結びついたからです。"],[30,"ろうそくを、大気中で燃やすと、軽くなります。炭素や水素が、二酸化炭素や水蒸気になって、空気中へ、逃げたからです。"],[44,"どちらも、容器にふたをして、中のものが外に出ないようにして、はかると、質量は変わりません。出入りした物質も、含めて、考えればよいのです。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="20" y="46" width="250" height="262" rx="12" class="card"/><rect x="285" y="46" width="250" height="262" rx="12" class="card"/><rect x="550" y="46" width="230" height="262" rx="12" class="card"/>');
  /* ---- ① スチールウール(大気中) ---- */
  var c1=145;
  o+=tc12(c1,72,"スチールウール(大気中)",16,15,INK13)+bal21(c1,200,16.4,"5.0 g",{v0:5.0,v1:7.2,st:.1,dt:.45},20.5,"#FF8A70");
  o+=G(16.6,wool21(c1,184,74,28,7,"#9AA3AB",1.3,44));
  o+=G(19,'<ellipse cx="'+c1+'" cy="186" rx="44" ry="15" style="fill:#FF8A3D;fill-opacity:.35"/>')+fl21(c1-20,188,.5,19)+fl21(c1+4,184,.62,19.3)+fl21(c1+24,189,.46,19.6);
  for(i=0;i<4;i++)o+=dot18(c1-30+i*20,178,1.8,"#FFB347",19.6+i*.5,(i-1.5)*6,-34,2,"",0);
  o+=G(23,wool21(c1,184,74,28,7,"#7A3B2A",1.7,44));
  [[48,128,0,48],[246,122,0,56],[70,150,-6,30],[226,150,6,30]].forEach(function(p,k){o+=o221(p[0],p[1],20+k*.6,c1-p[0]-(k<2?(p[0]<c1?-12:12):0)+p[2]*0,172-p[1],3.4);});
  o+=G(16.8,tc12(60,100,"空気中の O₂",16.8,11.5,"#2F6EA8"));
  o+=G(26,tc12(c1,276,"Fe + O₂ → 鉄の酸化物",26,13,INK13))+G(28,tc12(c1,298,"酸素が結びつく → 重い",28,14.5,RD13));
  /* ---- ② ろうそく(大気中) ---- */
  var c2=410;
  o+=tc12(c2,72,"ろうそく(大気中)",30,15,INK13)+bal21(c2,200,30.4,"20.0 g",{v0:20.0,v1:19.4,st:.1,dt:.9},34,"#7CC4FF");
  var can=function(h){return '<rect x="'+(c2-26)+'" y="196" width="52" height="5" rx="2" style="fill:#C9A24A;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(c2-13)+'" y="'+(197-h)+'" width="26" height="'+h+'" rx="2.5" style="fill:#F7F0DC;stroke:var(--ink);stroke-width:1.6"/><path d="M'+(c2-8)+' '+(199-h)+' V'+(190)+'" style="stroke:#FFFFFF;stroke-width:2.4;stroke-linecap:round;opacity:.7"/><path d="M'+c2+' '+(197-h)+' v-8" style="stroke:#3B2F2A;stroke-width:1.8;stroke-linecap:round"/>';};
  o+=ko(40,G(30.6,can(58)+fl21(c2,139,.78,30.6)))+G(40,can(34)+fl21(c2,163,.78,40));
  [["CO₂","#D8D8D8",-16,0],["H₂O","#CFE8F7",14,1.3],["CO₂","#D8D8D8",-4,2.6],["H₂O","#CFE8F7",8,3.9]].forEach(function(g,k){o+=dot18(c2+g[2],120-(k%2)*8,9.5,g[1],32+g[3],(k<2?-1:1)*(30+k*10),-40,4.2,g[0],8);});
  o+=G(41,tc12(c2,276,"C・H + O₂ → CO₂ + H₂O",41,13,INK13))+G(42,tc12(c2,298,"CO₂・H₂O が逃げる → 軽い",42,14.5,BL13));
  /* ---- ③ ふたをして はかる ---- */
  var c3=665;
  o+=tc12(c3,72,"ふたをして はかる",44,15,INK13)+bal21(c3,190,44.4,"100.0 g",null,0,"#7CFF9E");
  o+=G(44.6,'<path d="M'+(c3-14)+' 100 V124 L'+(c3-60)+' 196 Q'+(c3-62)+' 200 '+(c3-56)+' 200 H'+(c3+56)+' Q'+(c3+62)+' 200 '+(c3+60)+' 196 L'+(c3+14)+' 124 V100 Z" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/><path d="M'+(c3-9)+' 112 V124 L'+(c3-48)+' 186" style="fill:none;stroke:#FFFFFF;stroke-width:2.4;stroke-linecap:round;opacity:.8"/><path d="M'+(c3-17)+' 100 L'+(c3-14)+' 84 H'+(c3+14)+' L'+(c3+17)+' 100 Z" style="fill:#B5651D;stroke:var(--ink);stroke-width:1.6"/>');
  o+=G(44.8,'<rect x="'+(c3-9)+'" y="174" width="18" height="22" rx="2" style="fill:#F7F0DC;stroke:var(--ink);stroke-width:1.4"/><path d="M'+c3+' 174 v-6" style="stroke:#3B2F2A;stroke-width:1.6;stroke-linecap:round"/>')+fl21(c3,168,.42,44.8);
  [["#D8D8D8",2,40],["#CFE8F7",3.2,-30],["#7FB5E8",1.1,70],["#D8D8D8",4,10],["#CFE8F7",2.6,90]].forEach(function(g,k){o+=bnc(c3-34,138+((k%3)*4),c3+34,196,5.5,g[0],46+k*.3,34+k*9,26+k*6,c3-30+g[2]*.6,150+k*8);});
  o+=G(53,tc12(c3,276,"出入りがない",53,13,INK13))+G(54,tc12(c3,298,"→ 質量は同じ",54,14.5,"#2E8F5B"));
  return o;}},
/* 2 質量保存(原子) */
{d:62,caps:[[0,"なぜ、質量は、変わらないのでしょうか。化学変化は、原子の組みかえだからです。"],[10,"水素 H₂ 2個と、酸素 O₂ 1個から、水 H₂O 2個ができます。"],[24,"原子の種類も、数も、変わりません。組みかえているだけなので、質量の総和も、変わりません。"],[38,"質量で、確かめます。水素 2 個は、4.0 g。酸素 1 個ぶんは、32 g。合計 36 g です。"],[50,"水 2 個ぶんは、18 × 2 = 36 g。反応の前後で、同じです。"]],
 svg:function(){var o="",y=130;
  [[90,y-24],[90,y+24]].forEach(function(p,i){o+=bd19(p[0]-12,p[1],p[0]+12,p[1],2+i*.3)+at19(p[0]-12,p[1],"H",2+i*.3,11)+at19(p[0]+12,p[1],"H",2+i*.3,11);});
  o+=bd19(190,y-12,190,y+12,3,true)+at19(190,y-12,"O",3,13)+at19(190,y+12,"O",3,13);
  o+=tc12(138,y-56,"2H₂ + O₂",4,15,INK13);
  o+=G(10,a10(250,y,350,y,10,OR13,3))+tc12(300,y-12,"組みかえ",10.2,13,OR13);
  [[430,y-26],[540,y+26]].forEach(function(p,i){var t=12+i*.5;o+=bd19(p[0],p[1],p[0]-26,p[1]+22,t)+bd19(p[0],p[1],p[0]+26,p[1]+22,t)+at19(p[0],p[1],"O",t,14)+at19(p[0]-26,p[1]+22,"H",t,10)+at19(p[0]+26,p[1]+22,"H",t,10);});
  o+=tc12(485,y-56,"2H₂O",13,15,INK13);
  o+=G(24,'<rect x="40" y="206" width="720" height="40" rx="20" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,233,"原子の種類と数は変わらない → 質量の総和も変わらない",24.2,16,OR13);
  o+=G(38,tc12(190,282,"2H₂ + O₂",38,16,INK13)+tc12(190,304,"4.0 + 32 = 36 g",38.4,16,BL13)+tc12(400,296,"=",40,28,INK13)+tc12(610,282,"2H₂O",44,16,INK13)+tc12(610,304,"18 × 2 = 36 g",50,16,BL13));
  return o;}},
/* 3 定比例 */
{d:70,caps:[[0,"次は、定比例の法則です。1799年、プルーストが見つけました。"],[8,"1つの化合物を、つくる成分元素の、質量の比は、いつも一定です。"],[18,"たとえば、水は、どこの水でも、水素と酸素の質量比が、1 : 8 です。H₂O で、水素 2、酸素 16 だからです。"],[34,"二酸化炭素は、炭素と酸素が、3 : 8。酸化銅(Ⅱ)は、銅と酸素が、4 : 1。酸化マグネシウムは、マグネシウムと酸素が、3 : 2 です。"],[52,"右のグラフは、銅を加熱して、酸化銅(Ⅱ)にしたときの、質量の変化です。原点を通る直線で、比例しています。"]],
 svg:function(){var o="",R=[["水 H₂O","H : O","2 : 16 = 1 : 8",18],["二酸化炭素 CO₂","C : O","12 : 32 = 3 : 8",34],["酸化銅(Ⅱ) CuO","Cu : O","64 : 16 = 4 : 1",36],["酸化マグネシウム MgO","Mg : O","24 : 16 = 3 : 2",38]];
  R.forEach(function(r,i){var y=50+i*66;o+=cardR(20,y,420,58,r[3])+tt(36,y+26,r[0],r[3]+.2,15,"nm","start")+tt(36,y+47,r[1],r[3]+.3,13,"cl","start")+tt(250,y+38,r[2],r[3]+.5,18,"hv","start");});
  /* グラフ: 銅 0.4, 0.8, 1.2, 1.6 g → 酸化銅 0.5, 1.0, 1.5, 2.0 g(Cu : CuO = 4 : 5)。横 1 g = 140、縦 1 g = 76 */
  var X0=520,Y0=252,gx=function(v){return X0+v*140;},gy=function(v){return Y0-v*76;};
  o+=G(52,'<rect x="460" y="46" width="320" height="262" rx="12" class="card"/><path d="M'+X0+' '+Y0+' H764 M'+X0+' '+Y0+' V90" style="stroke:var(--ink);stroke-width:2;fill:none"/>')+tc12(620,66,"銅を加熱して 酸化銅(Ⅱ)にする",52.2,13,INK13)+tc12(X0-6,84,"CuO の質量[g]",52.4,11.5,"var(--muted)","start")+tc12(642,292,"銅の質量[g]",52.4,12,"var(--muted)");
  [0.4,0.8,1.2,1.6].forEach(function(v,i){o+=G(53+i*.3,'<path d="M'+gx(v)+' '+Y0+' v5" style="stroke:var(--ink);stroke-width:1.5"/>')+tc12(gx(v),Y0+20,String(v),53+i*.3,11,"var(--muted)");});
  [0.5,1.0,1.5,2.0].forEach(function(v,i){o+=G(53+i*.3,'<path d="M'+(X0-5)+' '+gy(v)+' h5" style="stroke:var(--ink);stroke-width:1.5"/>')+tc12(X0-9,gy(v)+4,v.toFixed(1),53+i*.3,11,"var(--muted)","end");});
  o+=G(58,'<path d="M'+X0+' '+Y0+' L'+gx(1.6)+' '+gy(2.0)+'" style="stroke:'+OR13+';stroke-width:2.6;fill:none"/>');
  [[0.4,0.5],[0.8,1.0],[1.2,1.5],[1.6,2.0]].forEach(function(p,i){o+=G(54+i*.8,'<circle cx="'+gx(p[0])+'" cy="'+gy(p[1])+'" r="5" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.2"/>');});
  o+=G(60,tc12(690,226,"Cu : CuO = 4 : 5",60,14,OR13));
  return o;}},
/* 4 問いかけは askAdd で index 4 */
/* 4(→5) 倍数比例 */
{d:66,caps:[[0,"3つ目は、倍数比例の法則です。1803年、ドルトンが、見つけました。"],[8,"2種類の元素 A と B が、結びついて、いくつかの化合物ができるとき、A の一定質量と結びつく B の質量は、簡単な整数比になります。"],[24,"炭素 12 g と結びつく酸素は、一酸化炭素 CO では 16 g、二酸化炭素 CO₂ では 32 g。比は、1 : 2 です。"],[40,"銅 64 g と結びつく酸素は、酸化銅(Ⅰ) Cu₂O では 8 g、酸化銅(Ⅱ) CuO では 16 g。やはり、1 : 2 です。"],[54,"水 H₂O と過酸化水素 H₂O₂ でも、水素 2 g と結びつく酸素は、16 g と 32 g で、1 : 2 です。"]],
 svg:function(){var R=[["C 12 g と結びつく O","CO",16,"CO₂",32,24,"#8A6FD0"],["Cu 64 g と結びつく O","Cu₂O",8,"CuO",16,40,"#E8793B"],["H 2 g と結びつく O","H₂O",16,"H₂O₂",32,54,"#3F7FD0"]],o="";
  R.forEach(function(r,i){var y=50+i*90,t=r[5],k=r[2]==8?10:5;o+=cardR(20,y,760,82,t)+tt(36,y+24,r[0],t+.2,14,"cl","start");
   o+=tt(120,y+50,r[1],t+.3,14,"nm","end")+G(t+.4,'<rect x="130" y="'+(y+36)+'" width="'+(r[2]*k)+'" height="18" rx="4" style="fill:'+r[6]+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.2"/>')+tt(130+r[2]*k+10,y+50,r[2]+" g",t+.5,13,"hv","start");
   o+=tt(120,y+72,r[3],t+1,14,"nm","end")+G(t+1,'<rect x="130" y="'+(y+58)+'" width="'+(r[4]*k)+'" height="18" rx="4" style="fill:'+r[6]+';stroke:var(--ink);stroke-width:1.2"/>')+tt(130+r[4]*k+10,y+72,r[4]+" g",t+1.2,13,"hv","start");
   o+=tt(660,y+54,"1 : 2",t+1.6,26,"hv","middle");});
  return o;}},
/* 5(→6) 気体反応の法則 */
{d:72,caps:[[0,"4つ目は、気体反応の法則です。1808年、ゲーリュサックが、見つけました。"],[8,"気体どうしが、反応するとき、同温・同圧で、反応する気体と、生成する気体の体積は、簡単な整数比になります。"],[22,"水素 1 に、塩素 1 が反応して、塩化水素が 2。水素 2 に、酸素 1 が反応して、水蒸気が 2。窒素 1 に、水素 3 が反応して、アンモニアが 2 です。"],[42,"この体積比は、反応式の係数の比と、同じです。"],[52,"5つ目は、アボガドロの法則です。同温・同圧で、同体積の気体には、気体の種類によらず、同数の分子が含まれます。"],[64,"だから、体積比は、分子の数の比に、等しくなります。"]],
 svg:function(){var R=[["H₂ + Cl₂ → 2HCl","1 : 1 : 2",1,1,2,22],["2H₂ + O₂ → 2H₂O","2 : 1 : 2",2,1,2,26],["N₂ + 3H₂ → 2NH₃","1 : 3 : 2",1,3,2,32]],o="";
  R.forEach(function(r,i){var y=48+i*74,t=r[5];o+=cardR(20,y,520,66,t)+tt(36,y+28,r[0],t+.2,16,"nm","start")+tt(36,y+54,"体積比 "+r[1],t+.4,14,"hv","start");var x=330;[r[2],r[3],r[4]].forEach(function(n,j){var c=["#E8793B","#3F7FD0","#3FA57A"][j];for(var k=0;k<n;k++)o+=G(t+.6+j*.2,'<rect x="'+(x+k*30)+'" y="'+(y+18)+'" width="26" height="30" rx="4" style="fill:'+c+';fill-opacity:.75;stroke:var(--ink);stroke-width:1.2"/>');x+=n*30+(j==1?30:10);if(j==0)o+=G(t+.8,tc12(x-8,y+40,"+",t+.8,16,INK13));if(j==1)o+=G(t+.9,tc12(x-26,y+40,"→",t+.9,16,OR13));});});
  o+=G(42,'<rect x="20" y="276" width="520" height="40" rx="20" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(280,302,"体積比 = 係数の比",42.2,17,OR13);
  o+=G(52,'<rect x="556" y="48" width="224" height="268" rx="12" class="card"/>')+tc12(668,76,"アボガドロの法則",52.2,15,INK13)+tc12(668,100,"同温・同圧",52.4,13,"var(--muted)");
  [[590,120,"H₂"],[670,120,"O₂"],[590,214,"N₂"],[670,214,"CO₂"]].forEach(function(p,i){o+=G(54+i*.4,'<rect x="'+p[0]+'" y="'+p[1]+'" width="64" height="76" rx="6" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tc12(p[0]+32,p[1]+92,p[2],54+i*.4,12,INK13);[[14,20],[40,26],[22,48],[46,56]].forEach(function(q){o+=G(54+i*.4,'<circle cx="'+(p[0]+q[0]+4)+'" cy="'+(p[1]+q[1]+4)+'" r="6" style="fill:'+["#E8793B","#3F7FD0","#3FA57A","#8A6FD0"][i]+';stroke:var(--ink);stroke-width:1"/>');});});
  o+=G(64,tc12(668,260,"同体積 → 同数の分子",64,14,OR13)+tc12(668,284,"(4 個ずつ)",64.4,12.5,"var(--muted)"));
  return o;}},
/* 6(→7) 原子説と分子説 */
{d:64,caps:[[0,"これらの法則を、説明するために、ドルトンは、1803年、原子説を、唱えました。物質は、これ以上、分けられない原子からできている、という考えです。"],[16,"ところが、原子説だけでは、気体反応の法則が、説明できませんでした。水素 1 体積と、塩素 1 体積から、塩化水素が、1 体積しか、できないはずだからです。"],[34,"1811年、アボガドロは、分子説を、唱えました。気体は、いくつかの原子が、結びついた、分子でできている、という考えです。"],[48,"水素や塩素が、2原子分子で、H₂ と Cl₂ なら、2HCl が、できて、体積比 1 : 1 : 2 を、説明できます。"]],
 svg:function(){var o="",T=[["1774","ラボアジエ","質量保存",.8],["1799","プルースト","定比例",3],["1803","ドルトン","倍数比例・原子説",6],["1808","ゲーリュサック","気体反応",10],["1811","アボガドロ","分子説",34]];
  T.forEach(function(r,i){var x=30+i*152,t=r[3];o+=G(t,'<rect x="'+x+'" y="46" width="140" height="74" rx="10" class="card"/>')+tc12(x+70,68,r[0],t+.2,14,OR13)+tc12(x+70,90,r[1],t+.3,14,INK13)+tc12(x+70,110,r[2],t+.4,12.5,"var(--muted)");if(i<4)o+=G(t+.5,'<path d="M'+(x+142)+' 83 h8" style="stroke:'+OR13+';stroke-width:2.4"/>');});
  o+=G(18,'<rect x="20" y="142" width="370" height="170" rx="12" style="fill:'+RD13+';fill-opacity:.08;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(205,166,"原子説だけだと…",18.2,15,RD13);
  o+=at19(70,206,"H",20,12)+at19(110,206,"Cl",20,14,"#8FD18A")+G(22,tc12(145,212,"→",22,22,INK13))+bd19(200,206,228,206,24)+at19(200,206,"H",24,12)+at19(228,206,"Cl",24,14,"#8FD18A")+G(24,tc12(298,212,"HCl 1個?",24.2,14,RD13));
  o+=G(26,tc12(205,260,"体積比 1 : 1 : 1 になるはず",26,14,INK13)+tc12(205,284,"実際は 1 : 1 : 2 ✕",28,15,RD13));
  o+=G(34,'<rect x="410" y="142" width="370" height="170" rx="12" style="fill:'+BL13+';fill-opacity:.08;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(595,166,"分子説なら…",34.2,15,BL13);
  o+=bd19(450,206,474,206,36)+at19(450,206,"H",36,12)+at19(474,206,"H",36,12)+G(36,tc12(512,200,"+",36,18,INK13))+bd19(540,206,570,206,38)+at19(540,206,"Cl",38,14,"#8FD18A")+at19(570,206,"Cl",38,14,"#8FD18A")+G(40,tc12(610,212,"→",40,22,INK13))+bd19(660,206,686,206,42)+at19(660,206,"H",42,11)+at19(686,206,"Cl",42,13,"#8FD18A")+bd19(714,206,740,206,44)+at19(714,206,"H",44,11)+at19(740,206,"Cl",44,13,"#8FD18A");
  o+=G(48,tc12(595,260,"H₂ + Cl₂ → 2HCl",48,15,INK13)+tc12(595,284,"体積比 1 : 1 : 2 ✓",50,15,"#2E8F5B"));
  return o;}},
/* 7(→8) 法則を使った計算 */
{d:64,caps:[[0,"法則を使って、計算してみましょう。水素 4.0 g と、酸素 40 g を、反応させます。水は、何 g できるでしょうか。"],[14,"水は、水素と酸素が、質量比 1 : 8 で、結びついた化合物です。"],[26,"水素 4.0 g と、過不足なく反応する酸素は、4.0 × 8 = 32 g。40 g のうち、32 g が反応し、8.0 g が、余ります。"],[42,"できる水は、質量保存の法則から、4.0 + 32 = 36 g です。"],[54,"反応後には、水 36 g と、余った酸素 8.0 g が、あるので、全体は 44 g です。反応前の、4.0 + 40 = 44 g と、同じです。"]],
 svg:function(){var o="";
  o+=chip17(30,60,150,48,"水素 4.0 g",.8,OR13,17)+tc12(205,92,"+",1,24,INK13)+chip17(230,60,170,48,"酸素 40 g",1.2,CC17,17)+tc12(430,92,"H : O = 1 : 8",14,18,OR13,"start");
  o+=G(26,'<rect x="30" y="134" width="150" height="44" rx="8" style="fill:'+OR13+';fill-opacity:.2;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(105,162,"H  4.0 g",26.2,16,INK13)+G(28,'<rect x="230" y="134" width="130" height="44" rx="8" style="fill:'+CC17+';fill-opacity:.4;stroke:'+CC17+';stroke-width:1.8"/><rect x="360" y="134" width="40" height="44" rx="8" style="fill:#fff;stroke:'+RD13+';stroke-width:1.8;stroke-dasharray:4 3"/>')+tc12(295,162,"O 32 g(反応)",28.2,15,INK13)+tc12(380,162,"8.0 g",30,12,RD13)+G(32,tc12(380,200,"余る",32,14,RD13));
  o+=G(40,a10(205,214,205,250,40,OR13,3))+G(42,'<rect x="150" y="256" width="170" height="46" rx="10" style="fill:'+BL13+';fill-opacity:.15;stroke:'+BL13+';stroke-width:1.8"/>')+tc12(235,286,"水 36 g",42.2,18,INK13);
  o+=G(52,'<rect x="470" y="140" width="310" height="162" rx="12" class="card"/>')+tc12(625,170,"反応前: 4.0 + 40 = 44 g",52.2,15,INK13)+tc12(625,206,"反応後: 水 36 + O₂ 8.0",54,15,INK13)+tc12(625,232,"= 44 g",56,18,OR13)+tc12(625,272,"質量保存の法則 ✓",58,16,"#2E8F5B");
  return o;}}
];
addHd2(L21,1,[[0,62,"質量保存の法則"]]);addHd2(L21,2,[[0,62,"質量保存と原子の組みかえ"]]);addHd2(L21,3,[[0,70,"定比例の法則"]]);addHd2(L21,4,[[0,66,"倍数比例の法則"]]);addHd2(L21,5,[[0,72,"気体反応・アボガドロの法則"]]);addHd2(L21,6,[[0,64,"原子説と分子説"]]);addHd2(L21,7,[[0,64,"法則を使った計算"]]);
askAdd(L21,ask({ans:"2.5 g",q:"銅 Cu と酸素 O は、質量比 4 : 1 で結びついて、酸化銅(Ⅱ) CuO になります。|銅 2.0 g を、十分に加熱すると、酸化銅(Ⅱ)は、何 g できるでしょうか。",cap:"銅と酸素は、質量比 4 対 1 で結びついて、酸化銅(Ⅱ)になります。銅 2.0 グラムを、十分に加熱すると、酸化銅(Ⅱ)は、何グラム、できるでしょうか。考えてみましょう。",
 ac:"答えは、2.5 グラムです。銅と酸化銅の質量比は、4 対 5 です。銅が 2.0 グラムなら、酸素が 0.50 グラム結びついて、2.5 グラムになります。",
 figQ:function(r){var o="";o+=chip17(90,150,150,56,"Cu 2.0 g",1,CU16,20)+tc12(270,186,"+ O →",1.4,20,INK13)+chip17(350,150,170,56,"CuO ? g",1.8,"#4A4A4F",20)+tc12(430,254,"Cu : O = 4 : 1",2.2,15,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,150,"Cu : CuO = 4 : 5",r,18,RD13,"start")+tc12(40,184,"2.0 : x = 4 : 5",r+2,18,INK13,"start")+tc12(40,218,"x = 2.0 × 5 ÷ 4 = 2.5 g",r+4,18,INK13,"start")+pill13(40,244,380,"酸素は 2.5 − 2.0 = 0.50 g",r+6,14,OR13);
   o+=chip17(480,170,100,56,"Cu 2.0 g",r+1,CU16,17)+tc12(605,206,"+",r+1.3,22,INK13)+chip17(630,170,100,56,"O 0.5 g",r+1.6,CC17,17)+a10(560,244,560,270,r+2,OR13,3)+chip17(500,274,180,40,"CuO 2.5 g",r+2.4,"#4A4A4F",17);return o;}}),4);
/* まとめ */
L21.push({d:52,caps:[[0,"第21回のまとめです。"],[4,"質量保存の法則は、化学変化の前後で、質量の総和が変わらないこと。定比例の法則は、化合物の成分元素の質量比が、一定であること。"],[22,"倍数比例の法則は、同じ2元素からなる化合物で、一定質量と結びつく質量が、簡単な整数比になること。"],[34,"気体反応の法則は、気体の体積比が、簡単な整数比になること。アボガドロの法則は、同温・同圧で、同体積なら同数の分子。"]],
 svg:function(){var R=[["質量保存","反応の前後で質量の総和は変わらない(ラボアジエ)",4],["定比例","化合物の成分元素の質量比は一定(プルースト)",14],["倍数比例","一定質量と結びつく質量は簡単な整数比(ドルトン)",22],["気体反応・アボガドロ","体積比 = 分子数比 = 係数の比(ゲーリュサック・アボガドロ)",34]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,13,"cl","start");});
  o+=pill13(110,300,580,"原子説・分子説が、これらの法則を説明する",44,14,OR13);return o;}});
addHd2(L21,L21.length-1,[[0,52,"まとめ"]]);

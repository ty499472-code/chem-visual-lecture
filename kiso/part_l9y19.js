/* ========== 第19回 金属の製錬と精錬(鉄・銅・アルミニウム) ========== */
var CUS18="#8EC9F0",CUA18="#8E5B3B",CUK18="#EAA67C",CUD18="#C8683A",SLG18="#4A4A4F";var FE18="#8E9AA6",SL19="#B9895B",MT18="#FF8A1F",AL19="#C3CED8",ORE18="#9B3B2A",CK18="#4A4A4A",AN18="#8A6FD0";
function box18(x,y,w,h,txt,t,col,sz){return chip17(x,y,w,h,txt,t,col,sz||16);}
function e18(x,y,t,dx,dy,dur){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+x+'" cy="'+y+'" r="8" style="fill:'+EC16+';stroke:var(--ink);stroke-width:1.2"/><text x="'+x+'" y="'+(y+3.3)+'" text-anchor="middle" style="font:700 9px var(--sans);fill:var(--ink)">e⁻</text></g>');}
function dot18(x,y,r,col,t,dx,dy,dur,lab,fs){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.2"/>'+(lab?'<text x="'+x+'" y="'+(y+(fs||9)*.36)+'" text-anchor="middle" style="font:700 '+(fs||9)+'px var(--sans);fill:var(--ink)">'+lab+'</text>':'')+'</g>');}
/* 電源と導線(xa=陽極, xc=陰極, y=導線の高さ)。t0=導線を出す時刻, ta=陽極側 e⁻ の開始, tc=陰極側 e⁻ の開始 */
function wire18(t0,xa,xc,y,ta,tc){var o=G(t0,'<path d="M'+xa+' 146 V'+y+' H350 M450 '+y+' H'+xc+' V146" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="350" y="'+(y-20)+'" width="100" height="40" rx="8" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tc12(400,y+6,"電源",t0+.2,16,INK13)+tc12(338,y-9,"+",t0+.2,20,RD13)+tc12(462,y-9,"−",t0+.2,20,BL13);
  if(ta!==undefined){o+=e18(xa,142,ta,0,-(142-y),2.4)+e18(xa+8,y,ta+1.2,(350-xa-24),0,2.6)+e18(xa,142,ta+2.4,0,-(142-y),2.4);}
  if(tc!==undefined){o+=e18(462,y,tc,(xc-480),0,2.6)+e18(xc,y+4,tc+1.2,0,(142-y-4),2.4)+e18(462,y,tc+2.4,(xc-480),0,2.6);}
  return o;}
var L19=[
{d:6,caps:[[0,"第19回は、金属の製錬と精錬です。鉄、銅、アルミニウムが、鉱石から、どのように取り出されるかを見ていきましょう。"]],svg:title1("鉄・銅・アルミニウムの製錬と精錬")},
/* 1 鉱石から金属へ */
{d:56,caps:[[0,"金属の多くは、自然界では、酸素や硫黄と結びついた化合物として、鉱石にふくまれています。"],[10,"鉱石とは、金属の化合物を多くふくむ岩石のことです。"],[18,"鉱石から、金属の単体を取り出す操作を、製錬といいます。ふつうは、酸化物などを還元して、金属にします。"],[32,"製錬で得た金属は、不純物をふくむので、粗金属とよびます。"],[42,"粗金属から、不純物をのぞいて、純度を高める操作を、精錬といいます。"],[52,"鉄、銅、アルミニウムの順に、見ていきます。"]],
 svg:function(){var o="",C=[190,440,670],T=[10,32,42],H=["鉱石","粗金属","純度を高めた金属"],S=["金属の化合物を含む岩石","不純物を含む金属","不純物をのぞいた金属"],i;
  C.forEach(function(c,i){o+=box18(c-85,52,170,44,H[i],T[i],i==0?OR13:i==1?CB17:CC17,18)+tc12(c,116,S[i],T[i]+.4,13,"var(--muted)");});
  o+=a10(280,74,352,74,18,OR13,3)+tc12(316,62,"製錬",18.2,16,OR13)+a10(530,74,580,74,42,CC17,3)+tc12(555,62,"精錬",42.2,16,CC17);
  var R=[["鉄","Fe",FE18,"赤鉄鉱 Fe₂O₃","銑鉄(C 約4%)","鋼(C 0.02〜2%)"],["銅","Cu",CU16,"黄銅鉱 CuFeS₂","粗銅(Cu 約99%)","純銅(99.99%以上)"],["Al","Al",AL19,"ボーキサイト → Al₂O₃","Al(約99.7%)","電解で直接得られる"]];
  R.forEach(function(r,k){var y=148+k*54;o+=G(10+k*.5,'<rect x="20" y="'+y+'" width="48" height="44" rx="10" style="fill:'+r[2]+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(44,y+29,r[1],10.2+k*.5,18,INK13);
   o+=G(10.5+k*.5,'<rect x="80" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(190,y+28,r[3],10.8+k*.5,15,INK13)+G(32.5+k*.5,'<rect x="330" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(440,y+28,r[4],32.8+k*.5,15,INK13)+G(42.5+k*.5,'<rect x="560" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(670,y+28,r[5],42.8+k*.5,15,INK13);});
  return o;}},
/* 2 鉄の製錬① 溶鉱炉 */
{d:78,caps:[[0,"鉄は、鉄鉱石から、溶鉱炉という大きな炉で、つくります。"],[8,"鉄鉱石は、おもに、酸化鉄(Ⅲ) Fe₂O₃ をふくむ岩石です。"],[16,"炉の上から、鉄鉱石と、コークス、石灰石を、層にして入れます。コークスは、石炭を蒸し焼きにした、ほぼ炭素 C だけの燃料です。"],[30,"炉の下の、羽口という穴からは、約1200℃の熱風、つまり、熱した空気を吹き込みます。"],[40,"羽口の近くで、コークスが燃えて、一酸化炭素 CO ができ、炉の中を上へ昇ります。"],[52,"この CO が、下りてくる鉄鉱石から酸素をうばい、鉄に変えます。炉の上のほうは低温、下のほうは高温です。"],[64,"とけた鉄は、炉の底にたまります。これを銑鉄といい、炭素を約4%ふくみます。軽いスラグは、その上にうきます。"]],
 svg:function(){var o="",k,P='198,72 282,72 330,180 330,200 302,246 302,298 178,298 178,246 150,200 150,180',Ly="";
  for(k=0;k<9;k++)Ly+='<rect x="140" y="'+(74+k*14)+'" width="200" height="14" style="fill:'+(k%2?CK18:ORE18)+';opacity:.88"/>';
  o+=G(.2,'<defs><clipPath id="bf18"><polygon points="'+P+'"/></clipPath><linearGradient id="tg18" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB3E8"/><stop offset=".5" stop-color="#F2C94C"/><stop offset="1" stop-color="#E5533D"/></linearGradient></defs>');
  o+=G(.5,'<polygon points="'+P+'" style="fill:#EDE8DF"/>')+G(14,'<g clip-path="url(#bf18)">'+Ly+'<rect x="140" y="200" width="200" height="46" style="fill:'+CK18+';opacity:.85"/><rect x="140" y="246" width="200" height="6" style="fill:'+CK18+';opacity:.85"/></g>');
  o+=G(58,'<rect x="170" y="252" width="140" height="20" style="fill:'+SL19+'"/><rect x="170" y="272" width="140" height="26" style="fill:'+MT18+'"/>');
  o+=G(.5,'<polygon points="'+P+'" style="fill:none;stroke:#8A5A44;stroke-width:9;stroke-linejoin:round"/><polygon points="'+P+'" style="fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/>');
  /* 炉頂 */
  o+=G(14,'<polygon points="206,46 274,46 262,72 218,72" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:2"/><path d="M232 72 L240 60 L248 72" style="fill:#7B828A;stroke:var(--ink);stroke-width:1.5"/>')+G(16,a10(240,22,240,44,16,OR13,3)+tc12(196,56,"原料を層にして",16.2,12.5,INK13,"end")+tc12(196,72,"上から投入",16.3,12.5,INK13,"end"));
  o+=G(40,'<path d="M274 54 H350 V30" style="fill:none;stroke:#9AA7B5;stroke-width:8"/>')+G(40.3,tc12(356,40,"炉頂ガス",40.3,12.5,INK13,"start")+tc12(356,56,"(CO・CO₂)",40.4,12,"var(--muted)","start"));
  /* 熱風管と羽口 */
  o+=G(30,'<path d="M78 190 V238 H172 M424 190 V238 H308" style="fill:none;stroke:#9AA7B5;stroke-width:12;stroke-linejoin:round"/><path d="M78 190 V238 H172 M424 190 V238 H308" style="fill:none;stroke:'+OR13+';stroke-width:4;stroke-linejoin:round"/><rect x="164" y="231" width="14" height="14" style="fill:#D6D9DD;stroke:var(--ink);stroke-width:1.4"/><rect x="302" y="231" width="14" height="14" style="fill:#D6D9DD;stroke:var(--ink);stroke-width:1.4"/>')+G(30.5,tc12(112,262,"熱風 約1200℃",30.5,13,OR13)+tc12(352,222,"羽口",30.6,12.5,INK13,"start"));
  o+=G(34,'<circle cx="196" cy="238" r="15" style="fill:#FF9B3D;opacity:.75"/><circle cx="286" cy="238" r="15" style="fill:#FF9B3D;opacity:.75"/>');
  [0,1.4,2.8].forEach(function(d,i){o+=dot18(86,196,3.2,OR13,31+d,0,40,2.4,"",0)+dot18(176,238,3.2,OR13,32+d,0,0,1,"",0).replace('<g class="mv"','<g class="mv"');});
  /* CO(昇る) */
  [[222,0],[246,2],[262,4],[234,6],[252,3]].forEach(function(p,i){o+=dot18(p[0],206,8.5,"#CFE8F7",42+p[1],(i%2?5:-5),-112,4.4,"CO",7.5);});
  /* 出口 */
  o+=G(64,a10(306,285,364,285,64,OR13,3)+tt(370,290,"出銑口 → 銑鉄",64.3,13,"hv","start")+a10(306,262,364,262,66,"#8A6A45",3)+tt(370,266,"出滓口 → スラグ",66.3,13,"hv","start"));
  /* 温度計 */
  o+=G(52,'<rect x="40" y="84" width="14" height="96" rx="7" style="fill:url(#tg18);stroke:var(--ink);stroke-width:1.4"/>')+G(52.3,tc12(62,96,"約200℃",52.3,12,"#3F7FD0","start")+tc12(62,176,"約2000℃",52.5,12,RD13,"start"));
  /* 番号と手順カード */
  var Z=[[3,"羽口付近 約2000℃","2C + O₂ → 2CO(コークスが燃える)",36,240,"#E8793B"],[2,"中部 約1000℃","FeO + CO → Fe + CO₂ ・ CaCO₃ → CaO + CO₂",52.6,160,"#C9A227"],[1,"上部 約200〜700℃","CO が鉄鉱石を還元(Fe₂O₃ → Fe₃O₄ → FeO)",52,120,"#3F7FD0"],[4,"炉底","銑鉄とスラグがたまる",64,282,"#8A6FD0"]];
  Z.forEach(function(z){o+=G(z[3],'<circle cx="240" cy="'+z[4]+'" r="10" style="fill:#fff;stroke:'+z[5]+';stroke-width:2.2"/>')+tc12(240,z[4]+5,String(z[0]),z[3]+.2,13,z[5]);});
  var CY=[60,112,164,216];[[1,52],[2,52.6],[3,36],[4,64]].forEach(function(z,i){var y=60+i*54,zz=Z.filter(function(q){return q[0]==z[0]})[0];o+=G(zz[3],'<rect x="478" y="'+y+'" width="302" height="48" rx="10" class="card" style="stroke:'+zz[5]+';stroke-width:1.8"/><circle cx="498" cy="'+(y+24)+'" r="11" style="fill:#fff;stroke:'+zz[5]+';stroke-width:2.2"/>')+tc12(498,y+29,String(z[0]),zz[3]+.2,13,zz[5])+tt(516,y+20,zz[1],zz[3]+.3,13,"nm","start")+tt(516,y+38,zz[2],zz[3]+.5,11.5,"cl","start");});
  return o;}},
/* 3 鉄の製錬② 反応 */
{d:64,caps:[[0,"溶鉱炉の中の反応を、式で見ましょう。"],[6,"まず、コークスの炭素が、熱風の酸素と反応して、一酸化炭素 CO ができます。"],[18,"この CO が、Fe₂O₃ から酸素をうばい、鉄 Fe になります。CO 自身は、二酸化炭素 CO₂ になります。"],[32,"酸化数を見ると、Fe は +3 から 0 に減るので、還元されています。C は +2 から +4 に増えるので、酸化されています。つまり、CO は還元剤です。"],[48,"石灰石は、熱で分解して酸化カルシウム CaO になり、鉱石にまじる二酸化ケイ素 SiO₂ と反応して、スラグになります。こうして、不純物をのぞきます。"]],
 svg:function(){var o="",y;
  o+=G(6,'<rect x="24" y="44" width="752" height="56" rx="12" class="card"/>')+tc12(48,78,"①",6.2,20,OR13)+eq13([["2C",INK13,6.4],["+",INK13,6.6],["O₂",INK13,6.8],["→",OR13,7],["2CO",OR13,7.2]],24,320,80,12)+tc12(600,78,"炭素が燃えて CO ができる",10,14,"var(--muted)");
  o+=G(18,'<rect x="24" y="108" width="752" height="118" rx="12" class="card"/>')+tc12(48,142,"②",18.2,20,BL13)+eq13([["Fe₂O₃",INK13,18.4],["+",INK13,18.6],["3CO",INK13,18.8],["→",OR13,19],["2Fe",BL13,19.2],["+",INK13,19.4],["3CO₂",INK13,19.6]],24,400,144,12);
  o+=G(32,'<path d="M263 154 L232 176 M360 154 L408 176" style="stroke:var(--line);stroke-width:1.6;fill:none"/>')+tc12(215,194,"Fe: +3 → 0",32.2,16,BL13)+tc12(215,214,"還元された",33,14,BL13)+tc12(425,194,"C: +2 → +4",36,16,RD13)+tc12(425,214,"酸化された(CO は還元剤)",37,14,RD13);
  o+=G(32.5,'<rect x="560" y="168" width="200" height="44" rx="10" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(660,196,"Fe₂O₃ は酸化剤",33,16,BL13);
  o+=G(48,'<rect x="24" y="234" width="752" height="82" rx="12" class="card"/>')+tc12(48,262,"③",48.2,20,CB17)+eq13([["CaCO₃",INK13,48.4],["→",CB17,48.6],["CaO",INK13,48.8],["+",INK13,49],["CO₂",INK13,49.2]],18,250,262,10)+eq13([["CaO",INK13,52],["+",INK13,52.2],["SiO₂",INK13,52.4],["→",CB17,52.6],["CaSiO₃",SL19,52.8]],18,250,294,10)+tc12(560,262,"CaSiO₃ がスラグ",54,15,SL19)+tc12(560,292,"不純物 SiO₂ をのぞく",55,14,"var(--muted)");
  return o;}},
/* 4 銑鉄と鋼 */
{d:56,caps:[[0,"溶鉱炉から出る銑鉄は、炭素を約4%ふくみます。硬いのですが、もろく、衝撃に弱い鉄です。"],[14,"そこで、銑鉄を転炉という容器に移し、酸素を吹き込みます。"],[24,"すると、銑鉄にふくまれる炭素が、酸素と反応して CO₂ になり、出ていきます。"],[36,"こうして、炭素の量を、0.02〜2%に減らした鉄が、鋼です。"],[46,"鋼は、強くて粘りがあるので、建物や自動車、鉄道など、さまざまな用途に使われます。"]],
 svg:function(){var o="",V='M196 110 L196 156 C128 176 116 262 150 292 L310 292 C344 262 332 176 264 156 L264 110 Z';
  o+=G(.2,'<defs><clipPath id="cv18"><path d="'+V+'"/></clipPath></defs>');
  o+=G(14,'<path d="'+V+'" style="fill:#fff;stroke:none"/><g clip-path="url(#cv18)"><rect x="100" y="206" width="260" height="90" style="fill:'+MT18+'"/><rect x="100" y="196" width="260" height="12" style="fill:'+SL19+'"/></g><path d="'+V+'" style="fill:none;stroke:#8A5A44;stroke-width:9;stroke-linejoin:round"/><path d="'+V+'" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><circle cx="130" cy="236" r="9" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><circle cx="330" cy="236" r="9" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>');
  o+=G(14,'<rect x="222" y="40" width="16" height="164" rx="3" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><path d="M226 204 L230 222 L234 204" style="fill:'+OR13+';opacity:.85"/>')+G(14.4,tc12(262,58,"酸素 O₂",14.4,14,BL13,"start")+tc12(262,76,"を吹き込む",14.5,12.5,BL13,"start")+tc12(230,316,"転炉(溶けた銑鉄)",14.6,13,INK13));
  [[200,0],[222,1.2],[246,2.4],[262,3.6],[212,4.8],[238,6]].forEach(function(p,i){o+=dot18(p[0],262-(i%3)*18,5,CK18,24+p[1]*.3,(i%2?-6:6),-46,3.6,"",0);});
  [[214,1],[236,2.5],[250,4],[224,5.5]].forEach(function(p,i){o+=dot18(p[0],180,9,"#CFE8F7",28+p[1],(i%2?4:-4),-86,3.8,"CO₂",7.5);});
  o+=G(24,tc12(230,262,"C + O₂ → CO₂",24.2,14,INK13));
  o+=G(34,'<rect x="420" y="70" width="350" height="104" rx="12" class="card"/>')+tc12(445,98,"銑鉄",34.2,17,INK13,"start")+G(34.5,'<rect x="520" y="82" width="220" height="22" rx="4" style="fill:'+FE18+';opacity:.3"/><rect x="520" y="82" width="200" height="22" rx="4" style="fill:'+CK18+'"/>')+tc12(530,98,"C 約4%",35,13,"#fff","start")+tt(445,138,"硬いが、もろい",36,14,"hv","start")+tt(445,160,"(鋳物 など)",36.5,13,"hv","start");
  o+=G(38,'<rect x="420" y="190" width="350" height="116" rx="12" class="card"/>')+tc12(445,218,"鋼",38.2,17,INK13,"start")+G(38.5,'<rect x="520" y="202" width="220" height="22" rx="4" style="fill:'+FE18+';opacity:.3"/><rect x="520" y="202" width="100" height="22" rx="4" style="fill:'+CK18+'"/>')+tc12(530,218,"C 0.02〜2%",39,13,"#fff","start")+tt(445,258,"強くて、粘りがある",46,14,"hv","start")+tt(445,282,"(建築・自動車・鉄道)",47,13,"hv","start");
  return o;}},
/* 5 銅の製錬 */
{d:54,caps:[[0,"次は、銅です。銅の鉱石は、おもに、黄銅鉱 CuFeS₂ で、硫化物です。"],[10,"黄銅鉱を、コークスなどと溶鉱炉で加熱し、鉄分を、スラグとして取りのぞくと、硫化銅(Ⅰ) Cu₂S ができます。"],[24,"これを転炉に移して、空気を吹き込むと、Cu₂S と O₂ が反応して、銅 Cu ができます。"],[36,"このとき、銅は +1 から 0 に、還元されています。できた銅を、粗銅といい、純度は約99%です。"],[48,"硫黄は、二酸化硫黄 SO₂ になって出ていき、硫酸の原料に使われます。"]],
 svg:function(){var o="",X=[30,300,570],W=[200,200,200],T=[10,10,24];
  o+=box18(30,52,200,60,"黄銅鉱 CuFeS₂",2,OR13,17)+box18(300,52,200,60,"硫化銅(Ⅰ) Cu₂S",10,CB17,17)+box18(570,52,200,60,"粗銅(約99%)",24,CU16,17);
  o+=a10(232,82,298,82,10,OR13,3)+tc12(265,70,"溶鉱炉",10.2,13,OR13)+a10(502,82,568,82,24,OR13,3)+tc12(535,70,"転炉",24.2,13,OR13);
  o+=G(12,tc12(400,134,"(鉄分は スラグとして除く)",12.2,13,"var(--muted)"));
  o+=G(24,'<rect x="140" y="160" width="520" height="62" rx="12" class="card"/>')+eq13([["Cu₂S",INK13,24.4],["+",INK13,24.6],["O₂",INK13,24.8],["→",OR13,25],["2Cu",CU16,25.2],["+",INK13,25.4],["SO₂",INK13,25.6]],26,400,203,14);
  o+=G(36,tc12(260,252,"Cu: +1 → 0 (還元)",36.2,16,BL13)+tc12(540,252,"S: −2 → +4 (酸化)",38,16,RD13)+tc12(400,282,"O: 0 → −2 (還元)",40,16,BL13));
  o+=pill13(220,292,360,"SO₂ は 硫酸 の原料になる",48,14,OR13);
  return o;}},
/* 6 電気分解 */
{d:44,caps:[[0,"ここで、電気分解を、確認しておきましょう。電気分解とは、外から電流を流して、酸化還元反応を起こすことです。"],[12,"電源の + 極につないだ電極を陽極、− 極につないだ電極を陰極といいます。"],[22,"陽極では、電子が電極から電源へ流れ出すので、物質が電子を放す、酸化が起こります。"],[33,"陰極では、電源から電子が送り込まれるので、物質が電子を受け取る、還元が起こります。"]],
 svg:function(){var o="";
  o+=wire18(2,170,630,70,22,34);
  o+=beaker17(110,150,580,140,3)+G(12,'<rect x="160" y="140" width="20" height="120" style="fill:#9AA7B5;stroke:var(--ink);stroke-width:1.8"/><rect x="620" y="140" width="20" height="120" style="fill:#9AA7B5;stroke:var(--ink);stroke-width:1.8"/>');
  o+=G(12.5,tc12(170,308,"陽極(+極につなぐ)",12.5,14,RD13)+tc12(630,308,"陰極(−極につなぐ)",13,14,BL13));
  o+=tc12(290,196,"陽極では",22.2,15,RD13)+tc12(290,222,"酸化が起こる",22.4,18,RD13)+tc12(290,246,"(e⁻ を放す)",22.6,14,RD13);
  o+=tc12(510,196,"陰極では",33.2,15,BL13)+tc12(510,222,"還元が起こる",33.4,18,BL13)+tc12(510,246,"(e⁻ を受け取る)",33.6,14,BL13);
  o+=G(22,a10(380,274,222,274,22,RD13,2))+G(34,a10(420,274,578,274,34,BL13,2));
  return o;}},
/* 7 銅の電解精錬 */
{d:70,caps:[[0,"粗銅は、電気分解を利用して、純銅にします。これを、銅の電解精錬といいます。"],[10,"硫酸銅(Ⅱ)に硫酸を加えた水溶液を用意し、粗銅の板を陽極、純銅の板を陰極にします。"],[22,"そこへ、低い電圧をかけて、電気分解します。"],[30,"陽極では、粗銅の Cu が、電子を放して Cu²⁺ になり、水溶液に溶けだします。"],[42,"陰極では、水溶液中の Cu²⁺ が、電子を受け取って Cu になり、純銅の板の表面に析出します。"],[54,"水溶液中の Cu²⁺ の量は、ほとんど変わりません。"],[62,"こうして、純度99.99%以上の、純銅が得られます。"]],
 svg:function(){var o="",k;
  o+=wire18(10,170,630,70,30,44);
  o+=G(10,'<rect x="100" y="146" width="600" height="152" rx="6" style="fill:#7B828A;stroke:var(--ink);stroke-width:2.4"/>')+beaker17(110,154,580,134,10,CUS18);
  o+=G(12,'<rect x="150" y="138" width="40" height="126" rx="3" style="fill:#8E5B3B;stroke:var(--ink);stroke-width:1.8"/><circle cx="160" cy="170" r="3" style="fill:#5E3A22"/><circle cx="178" cy="206" r="3.5" style="fill:#5E3A22"/><circle cx="162" cy="238" r="3" style="fill:#5E3A22"/><rect x="620" y="138" width="20" height="126" style="fill:#EAA67C;stroke:var(--ink);stroke-width:1.8"/>');
  o+=G(36,'<rect x="170" y="156" width="20" height="108" style="fill:'+CUS18+';stroke:none"/><rect x="170" y="156" width="20" height="108" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-dasharray:4 3"/>')+G(36.4,tc12(146,136,"溶けて細くなる",36.4,11.5,RD13,"end"));
  o+=G(44,'<rect x="640" y="138" width="10" height="126" rx="2" style="fill:'+CUD18+';stroke:var(--ink);stroke-width:1.4"/><rect x="610" y="138" width="10" height="126" rx="2" style="fill:'+CUD18+';stroke:var(--ink);stroke-width:1.4"/>')+G(44.4,tc12(658,134,"Cu が析出",44.4,11.5,BL13,"start"));
  o+=G(11,tc12(170,314,"粗銅(陽極)",11,14,RD13)+tc12(630,314,"純銅(陰極)",11.5,14,BL13)+tc12(400,314,"CuSO₄ + H₂SO₄ の水溶液(Cu²⁺ で青色)",11.8,13,"var(--muted)"));
  o+=G(30,tc12(262,122,"Cu → Cu²⁺ + 2e⁻",30.2,15,RD13))+G(42,tc12(540,122,"Cu²⁺ + 2e⁻ → Cu",42.2,15,BL13));
  [0,1,2].forEach(function(i){o+=dot18(200,190+i*30,11,"#3C8DDB",30+i*2,400,0,6.8,"Cu²⁺",8);});
  [0,1,2].forEach(function(i){o+=dot18(250,205+i*26,11,"#3C8DDB",34+i*2,340,0,6,"Cu²⁺",8);});
  [[340,270,"Zn²⁺","#F2F6FA",24],[430,270,"Fe²⁺","#C9E8B8",26],[520,270,"Ni²⁺","#9ED8A0",28]].forEach(function(p){o+=G(p[4],'<g class="jit">'+ci17(p[0],p[1],11,p[2],p[3],0)+'</g>');});
  o+=G(28.5,tt(430,254,"Zn²⁺ Fe²⁺ Ni²⁺ は溶液に残る",28.5,11.5,"hv"));
  [[160,1],[176,3],[168,5]].forEach(function(p,i){o+=dot18(p[0]+4,264,3.5,i==1?"#E2C044":"#D8D8D8",32+p[1],(i-1)*10,22,3,"",0);});
  o+=G(36,'<path d="M138 292 Q170 270 202 292 Z" style="fill:#4A4A4F"/><circle cx="160" cy="288" r="3" style="fill:#E2C044"/><circle cx="178" cy="289" r="3" style="fill:#D8D8D8"/>')+G(50,tt(214,282,"陽極泥(Ag・Au など)",50,11.5,"hv","start"));
  return o;}},
/* 8 不純物のゆくえ */
{d:54,caps:[[0,"粗銅には、亜鉛、鉄、ニッケル、銀、金などの不純物が、ふくまれています。"],[10,"Cu よりイオン化傾向が大きい、Zn、Fe、Ni は、陽極で、Cu といっしょに、イオンになって溶けます。"],[24,"しかし、これらは、Cu よりイオンのままで居やすいので、低い電圧では、陰極に析出せず、水溶液中に残ります。"],[38,"一方、Cu よりイオン化傾向が小さい、Ag や Au は、陽極で溶けません。そのまま、陽極の下に、沈みます。これを、陽極泥といいます。"]],
 svg:function(){var o="",C=[["Zn",CB17],["Fe",CB17],["Ni",CB17],["Cu",CU16],["Ag",CC17],["Au",CC17]],i;
  C.forEach(function(c,i){o+=chip17(60+i*118,44,98,46,c[0],1+i*.5,c[1],18,false);});
  o+=G(10,'<path d="M60 100 h318" style="stroke:'+CB17+';stroke-width:4"/>')+tc12(219,122,"Cu より大きい",10.2,14,CB17)+G(38,'<path d="M533 100 h160" style="stroke:'+CC17+';stroke-width:4"/>')+tc12(613,122,"Cu より小さい",38.2,14,CC17);
  o+=beaker17(40,136,720,160,12,CUS18);
  [[100,180],[180,230],[250,190],[140,262],[300,250],[330,200]].forEach(function(p,i){var lab=["Zn²⁺","Fe²⁺","Ni²⁺","Zn²⁺","Fe²⁺","Ni²⁺"][i];o+=G(24+i*.6,'<g class="jit">'+ci17(p[0],p[1],14,lab,i%3==0?"#F2F6FA":i%3==1?"#C9E8B8":"#9ED8A0",0)+'</g>');});
  o+=G(26,tc12(210,162,"イオンのまま水溶液中に残る",26.2,14,INK13));
  [[540,0],[600,2],[660,1],[560,4],[640,5]].forEach(function(p,i){o+=dot18(p[0],162,5,i%2?"#E2C044":"#D8D8D8",38+p[1],0,108,4.5,"",0);});
  o+=G(48,'<ellipse cx="610" cy="278" rx="80" ry="8" style="fill:#4A4A4F"/><circle cx="580" cy="276" r="4" style="fill:#E2C044"/><circle cx="610" cy="278" r="4" style="fill:#D8D8D8"/><circle cx="640" cy="276" r="4" style="fill:#E2C044"/>')+G(46,tc12(400,284,"溶けずに沈む → 陽極泥",46.2,14,INK13));
  return o;}},
/* 9 アルミニウムの製錬① */
{d:70,caps:[[0,"最後は、アルミニウムです。アルミニウムの鉱石は、ボーキサイトです。"],[9,"ボーキサイトから、純粋な酸化アルミニウム Al₂O₃ を取り出します。これを、アルミナといいます。"],[22,"アルミナの融点は、約2000℃と、非常に高く、そのままでは、融かすのが大変です。"],[33,"そこで、氷晶石 Na₃AlF₆ という物質を、融かしておき、そこへ、アルミナを溶かします。すると、約1000℃で、液体になります。"],[48,"このように、高温で融かして液体にしたものを、電気分解することを、溶融塩電解といいます。"],[60,"Al³⁺ の水溶液を電気分解しても、水が還元されて、水素が出るだけで、アルミニウムは得られません。"]],
 svg:function(){var o="";
  o+=box18(24,48,190,44,"ボーキサイト",2,OR13,17)+a10(216,70,284,70,9,OR13,3)+tc12(250,58,"精製",9.2,13,OR13)+box18(286,48,190,44,"アルミナ Al₂O₃",9,CB17,17);
  o+=G(33,'<rect x="500" y="48" width="276" height="44" rx="10" style="fill:'+CC17+';fill-opacity:.16;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(638,76,"氷晶石 Na₃AlF₆(融かす)",33.3,16,INK13);
  o+=G(22,'<rect x="70" y="118" width="90" height="170" rx="6" style="fill:#fff;stroke:var(--line);stroke-width:1.4"/><rect x="70" y="138" width="90" height="150" rx="6" style="fill:'+RD13+';fill-opacity:.75"/>')+tc12(115,312,"アルミナ",22.3,13,INK13)+tc12(115,110,"約2000℃",22.4,15,RD13);
  o+=G(34,'<rect x="220" y="118" width="90" height="170" rx="6" style="fill:#fff;stroke:var(--line);stroke-width:1.4"/><rect x="220" y="203" width="90" height="85" rx="6" style="fill:'+OR13+';fill-opacity:.75"/>')+tc12(265,312,"氷晶石にとかす",34.3,13,INK13)+tc12(265,110,"約1000℃",34.4,15,OR13);
  o+=G(48,'<rect x="360" y="118" width="190" height="170" rx="12" style="fill:'+CC17+';fill-opacity:.1;stroke:'+CC17+';stroke-width:1.6"/>')+tc12(455,160,"溶融塩電解",48.2,20,CC17)+tc12(455,190,"高温で融かした液体を",48.4,13,INK13)+tc12(455,210,"電気分解する",48.6,13,INK13)+tc12(455,260,"電気の力で還元",49,15,CC17);
  o+=G(60,'<rect x="580" y="118" width="196" height="170" rx="12" style="fill:'+RD13+';fill-opacity:.1;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(678,152,"Al³⁺ の水溶液",60.2,15,INK13)+tc12(678,178,"を電気分解すると…",60.4,13,INK13)+tc12(678,222,"H₂ が発生",61,18,BL13)+tc12(678,252,"Al は得られない",62,16,RD13)+G(63,'<path d="M610 272 l130 -140 M740 272 l-130 -140" style="stroke:'+RD13+';stroke-width:5;stroke-linecap:round;opacity:.5"/>');
  return o;}},
/* 10 アルミニウムの製錬② 溶融塩電解 */
{d:78,caps:[[0,"溶融塩電解の装置です。鉄の容器の内側に炭素を張り、融かした氷晶石に、アルミナを溶かしてあります。"],[14,"炭素の電極を、上から差し込みます。"],[20,"アルミナは、Al³⁺ と O²⁻ に分かれています。"],[28,"陰極では、Al³⁺ が電子を受け取って、アルミニウム Al になります。Al は重いので、底にたまります。"],[42,"陽極では、O²⁻ が炭素 C と反応して、一酸化炭素 CO や、二酸化炭素 CO₂ になります。"],[56,"このため、陽極の炭素は、少しずつ減っていくので、取り替えます。"],[66,"アルミニウムの製錬には、大量の電力が必要なので、アルミニウムは、電気の缶詰とよばれます。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="110" y="104" width="580" height="170" rx="8" style="fill:#6B7078;stroke:var(--ink);stroke-width:3"/><rect x="124" y="118" width="552" height="142" rx="4" style="fill:#2B2D31"/>')+G(2,'<rect x="136" y="132" width="528" height="116" rx="3" style="fill:#F7DDA8"/><rect x="136" y="132" width="528" height="12" rx="3" style="fill:#EFE9DC"/>')+G(28,'<rect x="136" y="214" width="528" height="34" rx="3" style="fill:'+AL19+';stroke:#8E9AA6;stroke-width:1.2"/>');
  o+=G(14,'<rect x="236" y="60" width="16" height="48" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="548" y="60" width="16" height="48" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="226" y="108" width="70" height="78" rx="3" style="fill:'+"#2B2D31"+';stroke:var(--ink);stroke-width:2"/><rect x="504" y="108" width="70" height="78" rx="3" style="fill:'+"#2B2D31"+';stroke:var(--ink);stroke-width:2"/><path d="M244 60 V46 H556 V60" style="fill:none;stroke:'+RD13+';stroke-width:5"/>')+G(14.5,tc12(400,38,"電源の + 極へ",14.5,13,RD13)+tc12(261,152,"陽極",14.6,14,"#fff")+tc12(261,170,"(炭素)",14.7,12,"#fff")+tc12(539,152,"陽極",14.8,14,"#fff")+tc12(539,170,"(炭素)",14.9,12,"#fff"));
  o+=G(14.5,'<path d="M110 236 H56 V180" style="fill:none;stroke:'+BL13+';stroke-width:5"/>')+G(14.8,tc12(56,170,"電源の − 極へ",14.8,13,BL13)+tc12(140,258,"炭素の内張り = 陰極",15,11.5,"#fff","start"));
  o+=G(3,tc12(400,164,"氷晶石 + Al₂O₃ の融液",3.2,13,INK13)+tc12(400,182,"(約1000℃)",3.4,12,INK13))+G(28.5,tc12(400,236,"Al(融解)",28.6,14,INK13))+G(3.6,tc12(400,141,"固まった氷晶石",3.7,10.5,"var(--muted)"));
  o+=G(58,'<path d="M690 232 H730 V120" style="fill:none;stroke:#9AA7B5;stroke-width:8"/>')+G(58.3,tc12(740,110,"Al を",58.3,12.5,INK13,"middle")+tc12(740,126,"取り出す",58.4,12.5,INK13,"middle"));
  [[312,134],[322,166],[480,138],[488,170],[400,200]].forEach(function(p,i){o+=dot18(p[0],p[1]+10,10,"#9FB4D0",20+i*.6,0,70-(p[1]-120),5,"Al³⁺",8);});
  [[314,128],[318,176],[490,152]].forEach(function(p,i){o+=dot18(p[0],p[1],10,"#E27D6B",21+i,(p[0]<400?-26:26),-12,3.4,"O²⁻",8);});
  [[222,190],[578,190],[304,190]].forEach(function(p,i){o+=dot18(p[0],p[1],9,"#CFE8F7",44+i*3,(i==2?4:-2),-60,3.8,i==1?"CO":"CO₂",7.5);});
  o+=G(28,tc12(230,300,"陰極: Al³⁺ + 3e⁻ → Al",28.2,15,BL13))+G(42,tc12(580,294,"陽極: C + O²⁻ → CO + 2e⁻",42.2,14,RD13)+tc12(580,312,"C + 2O²⁻ → CO₂ + 4e⁻",43,14,RD13));
  return o;}},
/* 11 製錬法とイオン化傾向 */
{d:46,caps:[[0,"どの金属を、どう製錬するかは、イオン化傾向で、決まります。"],[8,"イオン化傾向が大きい Li から Al までは、酸素と強く結びついていて、炭素では還元できないので、溶融塩電解で、電気の力を使って取り出します。"],[24,"Zn、Fe、Cu など、中くらいの金属は、炭素や一酸化炭素などで還元して、取り出します。"],[36,"イオン化傾向が小さい Ag、Pt、Au は、単体で産出することもあります。"]],
 svg:function(){var o="",w=42,x0=(800-17*w-16*4)/2,col=function(i){return i<=5?CA17:(i==11?"#888":(i<=13?CB17:CC17));};
  IL17.forEach(function(m,i){o+=chip17(x0+i*(w+4),52,w,48,m[0],1+i*.2,col(i),17,i==11);});
  o+=G(8,'<rect x="'+x0+'" y="116" width="'+(6*(w+4)-4)+'" height="104" rx="12" style="fill:'+CA17+';fill-opacity:.14;stroke:'+CA17+';stroke-width:1.8"/>')+tc12(x0+3*(w+4),146,"溶融塩電解",8.2,17,CA17)+tc12(x0+3*(w+4),172,"電気の力で",8.4,13,INK13)+tc12(x0+3*(w+4),192,"還元する",8.6,13,INK13);
  o+=G(24,'<rect x="'+(x0+6*(w+4))+'" y="116" width="'+(5*(w+4)-4)+'" height="104" rx="12" style="fill:'+CB17+';fill-opacity:.14;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(x0+8.5*(w+4),146,"炭素・CO",24.2,17,CB17)+tc12(x0+8.5*(w+4),172,"で還元する",24.4,13,INK13)+tc12(x0+8.5*(w+4),192,"(Zn Fe Ni Sn Pb)",24.6,13,INK13);
  o+=G(25,'<rect x="'+(x0+12*(w+4))+'" y="116" width="'+(2*(w+4)-4)+'" height="104" rx="12" style="fill:'+CB17+';fill-opacity:.14;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(x0+13*(w+4)-2,146,"Cu Hg",25.2,15,CB17)+tc12(x0+13*(w+4)-2,172,"硫化物を",25.4,12,INK13)+tc12(x0+13*(w+4)-2,190,"熱して",25.5,12,INK13)+tc12(x0+13*(w+4)-2,208,"得る",25.6,12,INK13);
  o+=G(36,'<rect x="'+(x0+14*(w+4))+'" y="116" width="'+(3*(w+4)-4)+'" height="104" rx="12" style="fill:'+CC17+';fill-opacity:.14;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(x0+15.5*(w+4)-2,146,"単体で",36.2,15,CC17)+tc12(x0+15.5*(w+4)-2,170,"産出",36.4,15,CC17);
  o+=a10(60,252,740,252,4,OR13,3)+tc12(40,282,"大",4.2,18,RD13)+tc12(760,282,"小",4.2,18,BL13)+tc12(400,282,"イオン化傾向  大きいほど、取り出すのに大きなエネルギーが必要",8,15,"var(--muted)");
  o+=pill13(150,292,500,"鉄 → 炭素で還元 ・ 銅 → 硫化物を熱する ・ Al → 溶融塩電解",40,13,OR13);
  return o;}}
];
addHd2(L19,1,[[0,56,"鉱石から金属へ"]]);addHd2(L19,2,[[0,78,"鉄の製錬(溶鉱炉)"]]);addHd2(L19,3,[[0,64,"鉄の製錬(反応)"]]);addHd2(L19,4,[[0,56,"銑鉄と鋼"]]);addHd2(L19,5,[[0,54,"銅の製錬"]]);addHd2(L19,6,[[0,44,"電気分解"]]);addHd2(L19,7,[[0,70,"銅の電解精錬"]]);addHd2(L19,8,[[0,54,"不純物のゆくえ"]]);addHd2(L19,9,[[0,70,"アルミニウムの製錬"]]);addHd2(L19,10,[[0,78,"溶融塩電解"]]);addHd2(L19,11,[[0,46,"製錬法とイオン化傾向"]]);
/* 問いかけ: 銅の電解精錬のあと(アルミニウムの前)に入れる */
askAdd(L19,askT({"q": "Fe₂O₃ + 3CO → 2Fe + 3CO₂|鉄 1.12 kg を得るには、Fe₂O₃ は何 kg 必要か。(Fe = 56、O = 16)", "ans": "1.6 kg", "ac": "答えは、1.6 kg です。鉄 1120 g は 20 mol。酸化鉄3は、その半分の 10 mol 必要で、式量 160 をかけて 1600 g、1.6 kg です。", "g": ["Fe₂O₃ 1 mol から Fe 2 mol", "Fe₂O₃ = 160"], "s": ["Fe:1120 g ÷ 56 = 20 mol", "Fe₂O₃ = 20 ÷ 2 = 10 mol", "10 mol × 160 g/mol = 1600 g", "→ 1.6 kg"], "think": 12}),9);
/* 12 まとめ */
L19.push({d:58,caps:[[0,"第19回のまとめです。"],[4,"鉱石から単体を取り出す操作が製錬、粗金属の純度を高める操作が精錬です。"],[14,"鉄は、溶鉱炉で、鉄鉱石を CO で還元して、銑鉄にします。転炉で炭素を減らしたものが、鋼です。"],[28,"銅は、黄銅鉱から粗銅をつくり、電解精錬で、純銅にします。陽極で Cu が溶け、陰極で Cu が析出し、Ag や Au は、陽極泥になります。"],[44,"アルミニウムは、イオン化傾向が大きいので、アルミナを氷晶石に溶かして、溶融塩電解で取り出します。"]],
 svg:function(){var R=[["製錬・精錬","製錬 = 鉱石から単体 ・ 精錬 = 粗金属の純度を高める",4],["鉄","鉄鉱石 + CO → 銑鉄(C 約4%)→ 転炉 → 鋼(C 0.02〜2%)",14],["銅","黄銅鉱 → 粗銅 → 電解精錬 → 純銅 ・ 陽極 Cu → Cu²⁺ ・ 陰極 Cu²⁺ → Cu",28],["アルミニウム","Al₂O₃ を氷晶石に溶かし、溶融塩電解 ・ 陰極 Al³⁺ + 3e⁻ → Al",44]],o="";
  R.forEach(function(r,i){var y=44+i*60;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,17,"nm","start")+tt(190,y+31,r[1],r[2]+.5,13,"cl","start");});
  o+=pill13(150,290,500,"どの方法を使うかは イオン化傾向 で決まる",54,15,OR13);return o;}});

/* ========== 第17回 金属のイオン化傾向 ========== */
var CA17="#E8793B",CB17="#C9A227",CC17="#3F7FD0",ZN17="#9AA7B5",CUI17="#5BA4E6";
function chip17(x,y,w,h,txt,t,col,sz,dash){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" style="fill:'+col+';fill-opacity:.2;stroke:'+col+';stroke-width:1.8'+(dash?';stroke-dasharray:4 3':'')+'"/>')+tc12(x+w/2,y+h*.62,txt,t+.1,sz||16,INK13);}
var IL17=[["Li",0],["K",0],["Ca",0],["Na",0],["Mg",1],["Al",1],["Zn",1],["Fe",1],["Ni",1],["Sn",1],["Pb",1],["H₂",3],["Cu",2],["Hg",2],["Ag",2],["Pt",2],["Au",2]],GC17=[CA17,CB17,CC17,"#888"];
function row17(y,t0,gap,w,h,sz){var o="",x0=(800-17*w-16*(gap||4))/2;IL17.forEach(function(m,i){o+=chip17(x0+i*(w+(gap||4)),y,w,h||44,m[0],t0+i*.45,GC17[m[1]],sz||16,m[1]==3);});return o;}
function beaker17(x,y,w,h,t,liq){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:'+(liq||"#DCEBF6")+';fill-opacity:.7;stroke:var(--ink);stroke-width:2"/>');}
function tr17(x,y,dx,dy,t0,dur,inner){return G(t0,'<g class="tr1" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t0+'s">'+inner+'</g>');}
function metal17(x,y,w,h,t,col,lab){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" style="fill:'+(col||ZN17)+';stroke:var(--ink);stroke-width:1.6"/>')+(lab?tc12(x+w/2,y+h/2+5,lab,t+.1,15,INK13):"");}
function ci17(x,y,r,lab,col,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font:700 '+(r>13?11.5:10.5)+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}
var L17=[
{d:6,caps:[[0,"第17回は金属のイオン化傾向です。金属の反応のしやすさを、電子を放して陽イオンになる傾向で、整理しましょう。"]],svg:title1("イオン化傾向・金属と水・酸の反応・金属の析出")},
/* 1 イオン化傾向とは */
{d:62,caps:[[0,"金属は、水溶液中で、電子を放して陽イオンになります。たとえば、ナトリウム Na は Na⁺ に、亜鉛 Zn は Zn²⁺ になります。"],[14,"金属の単体が、水溶液中で、電子を放して陽イオンになろうとする性質を、イオン化傾向といいます。"],[28,"イオン化傾向が大きい金属ほど、陽イオンになりやすい、つまり、酸化されやすい金属です。"],[42,"ナトリウムは、すぐに電子を放しますが、金は、ほとんど放しません。"],[52,"イオン化傾向が大きい金属は、相手に電子を与える、還元剤としてはたらきます。"]],
 svg:function(){var o="",X=[40,300,560],N=[["Na","Na → Na⁺ + e⁻","大",8,NA14],["Zn","Zn → Zn²⁺ + 2e⁻","中",8,ZN17],["Au","Au → Au³⁺ + 3e⁻","ほぼ放さない",8,"#E2C044"]],k,i;
  N.forEach(function(n,j){var x=X[j];o+=metal17(x,170,200,70,.5,n[4],n[0])+tc12(x+100,66,n[1],12+j*3,16,j==2?"var(--muted)":RD13)+tc12(x+100,268,"イオン化傾向 "+n[2],14+j*3,16,j==2?BL13:RD13);
    var cnt=j==0?5:j==1?3:0;for(k=0;k<cnt;k++)o+=G(16+j*3+k*.3,'<g class="mv" style="--mx:'+(-12+k*8)+'px;--my:-62px;--dur:'+(2.6+k*.3)+'s;--d:'+(16+j*3+k*.7)+'s"><circle cx="'+(x+30+k*36)+'" cy="160" r="9" style="fill:'+n[4]+';stroke:var(--ink);stroke-width:1.3"/></g>');
    if(j==2)o+=G(22,'<path d="M'+(x+70)+' 140 l60 -40 M'+(x+130)+' 140 l-60 -40" style="stroke:'+BL13+';stroke-width:4;stroke-linecap:round"/>');});
  return o;}},
/* 2 イオン化列 */
{d:64,caps:[[0,"金属を、イオン化傾向の大きい順に並べたものを、イオン化列といいます。"],[8,"水素 H₂ も、基準として並べます。水素より大きい金属は、酸の H⁺ を還元して、水素を発生させます。"],[24,"覚え方は、『リッチに貸そうかな、まああてにすんな、ひどすぎる借金』です。"],[38,"左から、Li K Ca Na、Mg Al Zn Fe Ni Sn Pb、H₂ Cu Hg Ag Pt Au の順です。"],[50,"左ほど大きく、右ほど小さい。大きいほど反応しやすく、小さいほど反応しにくい金属です。"]],
 svg:function(){var o="",w=42,x0=(800-17*w-16*4)/2;
  o+=row17(100,2,4,w,48,17);
  o+=a10(60,176,740,176,10,OR13,3)+tc12(40,206,"大",10.4,18,RD13)+tc12(760,206,"小",10.4,18,BL13)+tc12(400,206,"← イオン化傾向 →",10.6,16,"var(--muted)");
  o+=G(24,'<text x="'+(x0+2*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CA17+'">リッチに貸そうかな</text>')+G(28,'<text x="'+(x0+8*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CB17+'">まああてにすんな</text>')+G(32,'<text x="'+(x0+14*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CC17+'">ひどすぎる借金</text>');
  o+=G(38,'<path d="M'+x0+' 74 h'+(4*(w+4)-4)+' M'+(x0+4*(w+4))+' 74 h'+(7*(w+4)-4)+' M'+(x0+11*(w+4))+' 74 h'+(6*(w+4)-4)+'" style="stroke:var(--line);stroke-width:2"/>');
  o+=tc12(x0+2*(w+4)-2,66,"Li K Ca Na",38,13,CA17)+tc12(x0+7.5*(w+4),66,"Mg Al Zn Fe Ni Sn Pb",38.2,13,CB17)+tc12(x0+14*(w+4)-2,66,"H₂ Cu Hg Ag Pt Au",38.4,13,CC17);
  o+=pill13(110,290,580,"水素 H₂ より左 → 酸に溶けて H₂ を発生 ・ 右 → 酸には溶けない",52,14,OR13);
  return o;}},
/* 3 水・空気との反応 */
{d:72,caps:[[0,"イオン化傾向の大きい金属ほど、空気中の酸素や、水と反応しやすくなります。"],[10,"リチウム、カリウム、カルシウム、ナトリウムは、常温ですぐに酸化され、常温の水とも反応して、水素を発生します。"],[28,"マグネシウムは、熱水と反応します。アルミニウム、亜鉛、鉄は、高温の水蒸気と反応します。"],[44,"ニッケルから水銀までは、水とは反応しません。銀、白金、金は、強熱しても酸化されません。"],[60,"ナトリウムと水の反応は、2Na + 2H₂O → 2NaOH + H₂ です。"]],
 svg:function(){var R=[["Li K Ca Na","常温ですぐ酸化","常温の水と反応",10,CA17],["Mg","加熱で酸化","熱水と反応",28,CB17],["Al Zn Fe","加熱で酸化","高温の水蒸気と反応",30,CB17],["Ni Sn Pb Cu Hg","強熱で酸化","反応しない",44,CC17],["Ag Pt Au","酸化されない","反応しない",48,"#888"]],o="";
  o+=tc12(130,60,"金属",.5,14,"var(--muted)")+tc12(380,60,"空気中",.5,14,"var(--muted)")+tc12(630,60,"水",.5,14,"var(--muted)");
  R.forEach(function(r,i){var y=66+i*46;o+=G(r[3],'<rect x="24" y="'+y+'" width="752" height="40" rx="10" style="fill:'+r[4]+';fill-opacity:.14;stroke:'+r[4]+';stroke-width:1.6"/>')+tc12(130,y+27,r[0],r[3]+.2,18,INK13)+tc12(380,y+27,r[1],r[3]+.4,16,INK13)+tc12(630,y+27,r[2],r[3]+.6,16,INK13);});
  o+=pill13(160,294,480,"2Na + 2H₂O → 2NaOH + H₂↑",62,16,OR13);
  return o;}},
/* 4 酸との反応 */
{d:80,caps:[[0,"水素 H₂ よりイオン化傾向の大きい金属は、希塩酸や希硫酸などの酸に溶けて、水素を発生します。"],[12,"亜鉛 Zn を塩酸に入れると、Zn が電子を放して Zn²⁺ になり、その電子を、酸の H⁺ が受け取って、水素 H₂ になります。"],[34,"Zn → Zn²⁺ + 2e⁻ が酸化、2H⁺ + 2e⁻ → H₂ が還元です。Zn は還元剤、H⁺ は酸化剤としてはたらいています。"],[54,"一方、水素よりイオン化傾向の小さい銅 Cu は、希塩酸には溶けません。"],[68,"全体の反応式は、Zn + 2HCl → ZnCl₂ + H₂ です。"]],
 svg:function(){var o="",k;
  o+=tc12(200,60,"Zn(水素より大きい)",.6,15,RD13)+tc12(600,60,"Cu(水素より小さい)",.6,15,BL13);
  o+=beaker17(40,76,320,200,.6)+beaker17(440,76,320,200,.6)+'<line x1="400" y1="70" x2="400" y2="290" style="stroke:var(--line);stroke-dasharray:5 4;stroke-width:1.4"/>';
  o+=metal17(70,90,34,170,1,ZN17,"")+tc12(87,284,"Zn",1,13,INK13)+metal17(470,90,34,170,1,CU16,"")+tc12(487,284,"Cu",1,13,INK13);
  [[190,130],[250,200],[310,150],[170,230],[300,240]].forEach(function(p,i){o+=ci17(p[0],p[1],11,"H⁺",HP14,1.4)+(i<3?"":"");});
  [[460,0],[210,170],[330,110],[270,250]].forEach(function(p,i){});
  [[550,130],[640,180],[720,140],[600,240],[700,230]].forEach(function(p){o+=ci17(p[0],p[1],11,"H⁺",HP14,1.4);});
  o+=tc12(640,100,"",1,1,INK13);
  /* Zn: Zn²⁺ が出て、e⁻ が H⁺ へ */
  [[0,0],[1,1],[2,2]].forEach(function(z,i){var t=16+i*7;o+=G(t,ko(t+4,'<g class="tr1" style="--mx:30px;--my:0px;--dur:3s;--d:'+t+'s">'+'<circle cx="112" cy="'+(130+i*45)+'" r="9" style="fill:'+EC16+';stroke:var(--ink)"/><text x="112" y="'+(133.8+i*45)+'" text-anchor="middle" style="font:700 9px var(--sans)">e⁻</text></g>'));});
  [[0,150],[1,195],[2,240]].forEach(function(z,i){var t=18+i*7;o+=G(t,'<g class="tr1" style="--mx:'+(10+i*4)+'px;--my:0px;--dur:3s;--d:'+t+'s"><circle cx="124" cy="'+z[1]+'" r="12" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><text x="124" y="'+(z[1]+4)+'" text-anchor="middle" style="font:700 9.5px var(--sans)">Zn²⁺</text></g>');});
  [[190,130],[250,200],[170,230]].forEach(function(p,i){var t=30+i*3;o+=G(t,'<g class="mv" style="--mx:0px;--my:-70px;--dur:2.8s;--d:'+t+'s"><circle cx="'+(p[0]+(i-1)*14)+'" cy="'+(p[1]-10)+'" r="9" style="fill:#EAF6FB;stroke:var(--ink);stroke-width:1.4"/><text x="'+(p[0]+(i-1)*14)+'" y="'+(p[1]-6.5)+'" text-anchor="middle" style="font:700 9px var(--sans)">H₂</text></g>');});
  o+=tc12(200,306,"Zn → Zn²⁺ + 2e⁻(酸化)  ・  2H⁺ + 2e⁻ → H₂(還元)",34,12.5,INK13);
  o+=G(54,'<path d="M590 150 l90 70 M680 150 l-90 70" style="stroke:'+BL13+';stroke-width:6;stroke-linecap:round;opacity:.8"/>')+tc12(600,306,"変化なし(H₂ は発生しない)",56,13.5,BL13);
  return o;}},
/* 5 酸化力の強い酸 */
{d:68,caps:[[0,"イオン化傾向が水素より小さい銅、水銀、銀は、塩酸や希硫酸には溶けません。"],[10,"しかし、硝酸や熱濃硫酸のような、酸化力の強い酸には溶けます。この酸では、H⁺ ではなく、硝酸イオンや硫酸が、電子を受け取ります。"],[30,"白金と金は、ほとんどの酸に溶けませんが、濃硝酸と濃塩酸を 1 対 3 で混ぜた、王水には溶けます。"],[46,"また、アルミニウム、鉄、ニッケルは、濃硝酸には、表面にち密な酸化被膜ができて、溶けません。この状態を不動態といいます。"]],
 svg:function(){var o="",w=36,x0=(800-17*w-16*3)/2;o+=row17(52,.4,3,w,40,15);
  o+=G(10,'<rect x="40" y="116" width="350" height="164" rx="12" style="fill:'+CC17+';fill-opacity:.1;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(215,142,"Cu ・ Hg ・ Ag",10.2,17,CC17)+tc12(215,170,"酸化力の強い酸に溶ける",10.4,15,INK13)+tc12(215,198,"硝酸 HNO₃ ・ 熱濃硫酸",10.6,15,RD13)+tc12(215,232,"Cu + 4HNO₃(濃)",12,15,INK13)+tc12(215,254,"→ Cu(NO₃)₂ + 2NO₂ + 2H₂O",12.2,15,INK13);
  o+=G(30,'<rect x="410" y="116" width="170" height="164" rx="12" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(495,142,"Pt ・ Au",30.2,17,OR13)+tc12(495,172,"王水だけに",30.4,15,INK13)+tc12(495,194,"溶ける",30.4,15,INK13)+tc12(495,230,"濃HNO₃ : 濃HCl",31,13,INK13)+tc12(495,252,"= 1 : 3",31.2,15,RD13);
  o+=G(46,'<rect x="590" y="116" width="180" height="164" rx="12" style="fill:'+CB17+';fill-opacity:.1;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(680,142,"Al ・ Fe ・ Ni",46.2,17,CB17)+tc12(680,172,"濃硝酸には",46.4,15,INK13)+tc12(680,194,"溶けない",46.4,15,INK13)+tc12(680,232,"不動態",47,17,RD13)+tc12(680,254,"(ち密な酸化被膜)",47.2,13,"var(--muted)");
  return o;}},
/* 6 金属の析出 */
{d:76,caps:[[0,"イオン化傾向の差を使うと、水溶液中での金属どうしの反応も、予想できます。"],[8,"硫酸銅(Ⅱ)水溶液に、亜鉛板を入れます。イオン化傾向の大きい亜鉛が、電子を放して Zn²⁺ になり、水溶液に溶けだします。"],[26,"その電子を、水溶液中の Cu²⁺ が受け取って、銅 Cu になり、亜鉛板の表面に析出します。"],[40,"Cu²⁺ が減るので、水溶液の青色は、うすくなります。"],[50,"このように、イオン化傾向の大きい金属は、小さい金属の陽イオンに電子を渡して、その金属を析出させます。"],[66,"逆に、銅板を硫酸亜鉛水溶液に入れても、何も起こりません。"]],
 svg:function(){var o="",ionS=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="13" style="fill:'+CUI17+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font:700 10px var(--sans)">Cu²⁺</text>';};
  o+=beaker17(30,80,380,200,.6,"#BFD9F2")+G(40,'<rect x="30" y="80" width="380" height="200" rx="10" style="fill:#fff;fill-opacity:.5"/>')+metal17(200,76,30,196,1,ZN17,"")+tc12(215,300,"Zn 板",1,13,INK13)+tc12(220,64,"硫酸銅(Ⅱ)水溶液(青色)",.6,14,CC17);
  [[90,140,1,16],[90,230,1,21],[350,150,-1,26],[350,240,-1,31]].forEach(function(p){var t=p[3],dx=p[2]>0?92:-108;
    o+=G(.8,ko(t,ionS(p[0],p[1])))+G(t,ko(t+2.8,'<g class="tr1" style="--mx:'+dx+'px;--my:0px;--dur:2.6s;--d:'+t+'s">'+ionS(p[0],p[1])+'</g>'))+G(t+2.6,'<circle cx="'+(p[2]>0?196:234)+'" cy="'+p[1]+'" r="9" style="fill:'+CU16+';stroke:var(--ink);stroke-width:1.3"/>');
    o+=G(t-4,'<g class="tr1" style="--mx:'+(p[2]>0?-48:48)+'px;--my:0px;--dur:3s;--d:'+(t-4)+'s"><circle cx="'+(p[2]>0?190:240)+'" cy="'+(p[1]-34)+'" r="12" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><text x="'+(p[2]>0?190:240)+'" y="'+(p[1]-30)+'" text-anchor="middle" style="font:700 9.5px var(--sans)">Zn²⁺</text></g>');});
  o+=tc12(600,100,"Zn → Zn²⁺ + 2e⁻",14,20,RD13)+tc12(600,122,"酸化(Zn は還元剤)",14.4,13,RD13)+tc12(600,158,"Cu²⁺ + 2e⁻ → Cu",28,20,BL13)+tc12(600,180,"還元(Cu²⁺ は酸化剤)",28.4,13,BL13)+tc12(600,214,"Zn + Cu²⁺ → Zn²⁺ + Cu",44,19,OR13);
  o+=pill13(440,226,330,"イオン化傾向 Zn > Cu だから反応する",50,14,OR13)+pill13(440,266,330,"Cu 板 + ZnSO₄ 水溶液 → 変化なし",66,14,CC17);
  return o;}}
];
addHd2(L17,1,[[0,62,"イオン化傾向とは"]]);addHd2(L17,2,[[0,64,"イオン化列"]]);addHd2(L17,3,[[0,72,"水・空気との反応"]]);addHd2(L17,4,[[0,80,"酸との反応"]]);addHd2(L17,5,[[0,68,"酸化力の強い酸"]]);addHd2(L17,6,[[0,76,"金属の析出"]]);
/* 7 問いかけ */
askAdd(L17,ask({ans:"Cu が析出し Fe が溶ける",q:"硫酸銅(Ⅱ)水溶液に、鉄くぎを入れました。|鉄くぎの表面と水溶液に、どんな変化が起こるでしょうか。",cap:"硫酸銅(Ⅱ)水溶液に、鉄くぎを入れました。鉄くぎの表面と水溶液に、どんな変化が起こるでしょうか。イオン化列で、鉄と銅の位置を比べて考えてみましょう。",
 ac:"答えは、鉄が Fe²⁺ になって溶け、くぎの表面に、赤い銅が析出する、です。イオン化傾向は Fe のほうが Cu より大きいからです。Cu²⁺ が減るので、水溶液の青色もうすくなります。",
 figQ:function(r){var o="";o+=beaker17(60,140,300,150,.8,"#BFD9F2")+metal17(190,124,26,150,1,"#8B7D6B","")+tc12(203,310,"Fe くぎ",1,13,INK13)+tc12(120,176,"硫酸銅(Ⅱ)",1.4,13,CC17)+tc12(120,194,"水溶液",1.4,13,CC17)+tc12(260,116,"?",2,26,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,176,"Fe → Fe²⁺ + 2e⁻(酸化)",r,17,RD13,"start")+tc12(40,206,"Cu²⁺ + 2e⁻ → Cu(還元)",r+2,17,BL13,"start")+tc12(40,240,"Fe + Cu²⁺ → Fe²⁺ + Cu",r+4,19,OR13,"start")+pill13(40,262,360,"イオン化傾向 Fe > Cu だから反応する",r+6,14,OR13);
   o+=metal17(500,170,24,120,r+1,"#8B7D6B","")+beaker17(450,190,150,100,r+1,"#DCEBF6")+metal17(500,170,24,120,r+1,"#8B7D6B","")+G(r+3,'<rect x="498" y="214" width="6" height="60" style="fill:'+CU16+'"/><rect x="520" y="214" width="6" height="60" style="fill:'+CU16+'"/>')+tc12(525,304,"赤い Cu が析出",r+3,13,CU16);return o;}}),7);
/* 8 まとめ */
L17.push({d:62,caps:[[0,"第17回のまとめです。"],[4,"金属が陽イオンになろうとする性質が、イオン化傾向です。大きい金属ほど、酸化されやすく、還元剤として強くはたらきます。"],[18,"大きい順に並べたものが、イオン化列です。水素より大きい金属は、希塩酸や希硫酸に溶けて、水素を発生します。"],[34,"銅、水銀、銀は、硝酸や熱濃硫酸に溶けます。白金と金は、王水にだけ溶けます。"],[46,"イオン化傾向の大きい金属は、小さい金属の陽イオンから、その金属を析出させます。"]],
 svg:function(){var R=[["イオン化傾向","金属が陽イオンになろうとする性質 ・ 大きい = 酸化されやすい(還元剤)",4],["イオン化列","Li K Ca Na Mg Al Zn Fe Ni Sn Pb (H₂) Cu Hg Ag Pt Au",18],["酸との反応","H₂ より左 → 希酸に溶ける ・ Cu Hg Ag → 硝酸・熱濃硫酸 ・ Pt Au → 王水",34],["金属の析出","大きい金属 + 小さい金属の陽イオン → 小さい金属が析出",46]],o="";
  R.forEach(function(r,i){var y=48+i*60;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,17,"nm","start")+tt(180,y+31,r[1],r[2]+.5,13.5,"cl","start");});
  return o;}});

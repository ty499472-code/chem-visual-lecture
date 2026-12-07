/* ========== 理論化学 第8回 溶解と溶解度 ========== */
/* 水分子: (x,y)=O の中心, ang=イオンの向き(度, 画面座標), face="O"(O側をイオンへ) / "H"(H側をイオンへ) */
function wat8(x,y,ang,face,t){x=+x;y=+y;var a0=(face=="O"?ang+180:ang),o="",hs=[],k;
  [-52,52].forEach(function(da){var a=(a0+da)*Math.PI/180;hs.push([x+20*Math.cos(a),y+20*Math.sin(a)]);});
  hs.forEach(function(h){o+='<line x1="'+x+'" y1="'+y+'" x2="'+h[0].toFixed(1)+'" y2="'+h[1].toFixed(1)+'" style="stroke:var(--ink);stroke-width:2"/>';});
  o+='<circle cx="'+x+'" cy="'+y+'" r="12" style="fill:#E8584F;stroke:var(--ink);stroke-width:1.4"/>';
  hs.forEach(function(h){o+='<circle cx="'+h[0].toFixed(1)+'" cy="'+h[1].toFixed(1)+'" r="7" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>';});
  return G(t,o);}
function ring8(cx,cy,D,face,t){var o="",i,a;for(i=0;i<4;i++){a=i*90+45;o+=wat8((cx+D*Math.cos(a*Math.PI/180)).toFixed(1),(cy+D*Math.sin(a*Math.PI/180)).toFixed(1),a+180,face,t+i*.4);}return o;}
/* ビーカー */
function bk8(x,y,w,h,wl,t){return G(t,'<rect x="'+x+'" y="'+(y+h*(1-wl))+'" width="'+w+'" height="'+(h*wl)+'" style="fill:#CFE6F5;fill-opacity:.7"/><path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round"/>');}
function sd8(x,y,r,col,t){return dotc(x,y,r,col,t,1.2);}
var R8=[
{d:6,caps:[[0,"理論化学の第8回は、溶解と溶解度です。物質が、水に溶けるしくみと、溶ける量を、考えます。"]],svg:title1("溶けるしくみ・溶解度・気体の溶解")},
/* 1 溶解のしくみ */
{d:56,caps:[[0,"食塩を水に入れると、溶けてなくなります。水分子は、O 側がマイナス、H 側がプラスに、かたよっています。この電気の偏りを、極性といいます。"],[16,"ナトリウムイオンの、まわりには、水分子の O 側が、集まります。"],[24,"塩化物イオンの、まわりには、水分子の H 側が、集まります。"],[32,"イオンが水分子に、取り囲まれることを、水和といいます。水和によって、イオンは、ばらばらに、なって溶けます。"],[44,"極性の大きい水は、イオンや極性分子を溶かし、極性のないヘキサンは、ヨウ素などを溶かします。似たものは、似たものを溶かします。"]],
 svg:function(){var o="";
  o+=ion(120,150,22,"Na⁺",OR13,15,14)+ring8(120,150,52,"O",16)+tc12(120,252,"Na⁺ の水和",20,14,INK13);
  o+=ion(300,150,28,"Cl⁻",BL13,23,16)+ring8(300,150,58,"H",24)+tc12(300,252,"Cl⁻ の水和",28,14,INK13);
  o+=G(.6,wat8(60,308,0,"H",.6)+tt(88,314,"水分子: O 側が負(δ−)、H 側が正(δ+)",.8,13.5,"nm","start"));
  o+=G(32,'<rect x="20" y="268" width="380" height="1" style="fill:none"/>')+tc12(210,74,"水和: イオンが水分子に取り囲まれる",32.2,15,RD13);
  var T=[["極性の大きい 水","NaCl ・ エタノール ・ 砂糖",44,OR13],["極性のない ヘキサン","ヨウ素 I₂ ・ ナフタレン",48,BL13]];
  T.forEach(function(a,k){var y=64+k*88;o+=G(a[2],'<rect x="440" y="'+y+'" width="336" height="76" rx="12" class="card"/>')+tt(458,y+32,a[0],a[2]+.2,17,"nm","start")+tt(458,y+58,"よく溶ける: "+a[1],a[2]+.5,13.5,"cl","start");});
  o+=pill13(440,252,336,"似たものは 似たものを溶かす",50,15,OR13);
  return o;}},
/* 2 溶解度と飽和 */
{d:42,caps:[[0,"一定の量の水に、溶ける物質の量には、限りがあります。"],[8,"まだ溶けられる状態の溶液を、不飽和溶液。これ以上、溶けない状態を、飽和溶液といいます。"],[22,"溶媒 100グラムに、溶ける溶質の、最大の質量を、溶解度といいます。単位は、グラム毎 100グラムの水です。"],[34,"溶解度は、物質と、温度で決まります。"]],
 svg:function(){var o="",i;
  o+=bk8(50,96,150,150,.7,.6)+tc12(125,276,"不飽和溶液",1,15,INK13);
  [[80,170],[120,190],[160,176],[100,214],[150,222]].forEach(function(p,k){o+=sd8(p[0],p[1],7,OR13,2+k*.3);});
  o+=bk8(250,96,150,150,.7,10)+tc12(325,276,"飽和溶液",11,15,INK13);
  [[280,170],[320,184],[360,170],[300,206],[345,214],[380,196],[270,200],[335,160]].forEach(function(p,k){o+=sd8(p[0],p[1],7,OR13,12+k*.3);});
  [[290,238],[315,238],[340,238],[365,238]].forEach(function(p,k){o+=G(14,'<rect x="'+(p[0]-9)+'" y="228" width="18" height="16" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>');});
  o+=tc12(325,84,"底に溶け残りがある",14.4,13.5,RD13);
  o+=G(22,'<rect x="450" y="70" width="326" height="116" rx="12" class="card"/>')+tt(466,100,"溶解度",22.2,18,"nm","start")+tt(466,132,"溶媒 100 g に溶ける",22.5,16,"nm","start")+tt(466,160,"溶質の最大の質量 [g]",22.8,16,"nm","start");
  o+=G(34,'<rect x="450" y="204" width="326" height="76" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(613,236,"物質と温度で決まる",34.2,17,"hv")+tt(613,262,"単位: g/水 100 g",34.5,14,"nm");
  return o;}},
/* 3 溶解度曲線 */
{d:44,caps:[[0,"溶解度を、温度に対して、グラフにしたものを、溶解度曲線といいます。"],[8,"硝酸カリウムは、温度が上がるほど、溶解度が大きく増えます。"],[18,"一方、塩化ナトリウムは、温度が変わっても、ほとんど変わりません。"],[28,"硝酸カリウムは、60℃で 110、20℃で 32 です。"],[36,"高温の飽和溶液を冷やすと、溶けきれなくなった分が、結晶として出てきます。これを再結晶といいます。"]],
 svg:function(){var o="",X=function(t){return 80+t*4.6;},Y=function(g){return 290-g*1.2;},i;
  [0,50,100,150].forEach(function(g){o+=G(.4,'<line x1="80" y1="'+Y(g)+'" x2="450" y2="'+Y(g)+'" style="stroke:var(--muted);stroke-width:1;opacity:.45"/>')+tt(72,Y(g)+5,g,.4,13,"mut","end");});
  [0,20,40,60,80].forEach(function(t){o+=tt(X(t),310,t,.4,13,"mut");});
  o+=G(.4,'<path d="M80 '+Y(190)+' V290 H460" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(80,64,"溶解度 [g/水 100 g]",.4,13.5,"nm","start")+tt(460,332,"温度 [℃]",.4,13,"nm","end");
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],N=[[0,35.7],[20,35.9],[40,36.4],[60,37.1],[80,38]];
  function path(P){var s="M"+X(P[0][0])+" "+Y(P[0][1]),k,a,b,c,d,c1,c2;for(k=0;k<P.length-1;k++){a=P[Math.max(k-1,0)];b=P[k];c=P[k+1];d=P[Math.min(k+2,P.length-1)];c1=[X(b[0])+(X(c[0])-X(a[0]))/6,Y(b[1])+(Y(c[1])-Y(a[1]))/6];c2=[X(c[0])-(X(d[0])-X(b[0]))/6,Y(c[1])-(Y(d[1])-Y(b[1]))/6];s+=" C"+c1[0].toFixed(1)+" "+c1[1].toFixed(1)+","+c2[0].toFixed(1)+" "+c2[1].toFixed(1)+","+X(c[0]).toFixed(1)+" "+Y(c[1]).toFixed(1);}return s;}
  o+=G(8,'<path d="'+path(K)+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>');K.forEach(function(p){o+=dotc(X(p[0]),Y(p[1]),5,OR13,8.5,1.5);});
  o+=tc12(X(80)-34,Y(169)-14,"KNO₃",9,15,OR13,"end");
  o+=G(18,'<path d="'+path(N)+'" style="fill:none;stroke:'+BL13+';stroke-width:3.4;stroke-linecap:round"/>');N.forEach(function(p){o+=dotc(X(p[0]),Y(p[1]),5,BL13,18.5,1.5);});
  o+=tc12(X(80)-6,Y(38)-14,"NaCl",19,15,BL13,"end");
  [[60,110],[20,32]].forEach(function(p,k){var t0=28+k*2;o+=G(t0,'<path d="M80 '+Y(p[1])+' H'+X(p[0])+' V290" style="fill:none;stroke:'+RD13+';stroke-width:1.8;stroke-dasharray:5 4"/>')+tc12(X(p[0])+10,Y(p[1])+(k?26:22),p[1],t0+.4,15,RD13,"start");});
  var C=[["温度が上がると増える","KNO₃ は大きく変化",8],["あまり変わらない","NaCl はほぼ一定",18],["冷やすと 結晶が出る","溶けきれない分が析出(再結晶)",36]];
  C.forEach(function(a,k){var y=70+k*86;o+=G(a[2],'<rect x="500" y="'+y+'" width="276" height="72" rx="12" class="card"/>')+tt(516,y+30,a[0],a[2]+.2,16,"nm","start")+tt(516,y+54,a[1],a[2]+.5,13,"cl","start");});
  return o;}},
/* 4 析出量 */
{d:60,caps:[[0,"硝酸カリウムの、60℃の飽和溶液 210グラムを、20℃まで冷やすと、結晶は何グラム出るでしょう。"],[10,"60℃の飽和溶液 210グラムは、水 100グラムと、硝酸カリウム 110グラムです。"],[20,"20℃では、水 100グラムに、32グラムしか溶けません。"],[28,"溶けきれない、110 引く 32 で、78グラムが、結晶として出ます。"],[38,"では、飽和溶液が 420グラムなら、どうでしょう。溶液の量が、2倍なので、析出量も 2倍の、156グラムです。"],[50,"式で書くと、析出量 x と、飽和溶液の質量の比は、78 対 210 と、同じです。"]],
 svg:function(){var o="",sc=1.35,x0=40;
  o+=tt(40,70,"60 ℃",.6,15,"nm","start");
  o+=G(10,'<rect x="'+x0+'" y="78" width="'+100*sc+'" height="40" style="fill:#CFE6F5;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+100*sc)+'" y="78" width="'+110*sc+'" height="40" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+67,104,"水 100 g",10.2,14,"nm")+tt(x0+100*sc+74,104,"KNO₃ 110 g",10.4,14,"nm");
  o+=tt(40,160,"20 ℃",.6,15,"nm","start");
  o+=G(20,'<rect x="'+x0+'" y="168" width="'+100*sc+'" height="40" style="fill:#CFE6F5;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+100*sc)+'" y="168" width="'+32*sc+'" height="40" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+67,194,"水 100 g",20.2,14,"nm")+tt(x0+100*sc+22,194,"32",20.4,14,"nm");
  o+=G(28,'<rect x="'+(x0+132*sc)+'" y="168" width="'+78*sc+'" height="40" style="fill:'+RD13+';fill-opacity:.65;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+132*sc+53,194,"析出 78 g",28.2,14,"nm");
  o+=G(28,'<path d="M'+(x0+100*sc)+' 126 V160" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:4 3"/>');
  o+=G(10,'<path d="M'+x0+' 232 H'+(x0+210*sc)+'" style="stroke:var(--ink);stroke-width:2"/><path d="M'+x0+' 226 V238 M'+(x0+210*sc)+' 226 V238" style="stroke:var(--ink);stroke-width:2"/>')+tt(x0+105*sc,256,"飽和溶液 210 g",10.4,14,"nm");
  o+=G(28,'<rect x="440" y="62" width="336" height="58" rx="12" class="card"/>')+tt(456,98,"析出量 = 110 − 32 = 78 g",28.2,18,"nm","start");
  o+=G(38,'<rect x="440" y="132" width="336" height="48" rx="12" class="card"/>')+tt(456,164,"飽和溶液 420 g では 2 倍",38.2,16,"nm","start");
  o+=G(50,'<rect x="440" y="192" width="336" height="130" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(456,222,"x : 420 = 78 : 210",50.2,17,"nm","start")+G(52,fe12(456,270,"x =  78 ×","420","210",52,17,"var(--ink)"))+tt(620,276,"= 156 g",56,20,"hv","start");
  return o;}},
/* 5 水和物 */
{d:50,caps:[[0,"硫酸銅(Ⅱ)五水和物は、結晶の中に、水を含んでいます。溶かすと、この水は、溶媒の一部になります。"],[10,"CuSO₄ の式量は 160、5H₂O は 90 で、五水和物の式量は 250 です。"],[20,"たとえば、五水和物 50グラムの中には、CuSO₄ が 32グラム、水が 18グラム、含まれています。"],[30,"20℃の溶解度を 20 として、この五水和物を、飽和にする、水の量を求めましょう。"],[38,"溶質 対 溶媒の比は、20 対 100。溶媒は、160グラムなので、加える水は、142グラムです。"]],
 svg:function(){var o="",sc=3.4,x0=40;
  o+=tt(40,68,"CuSO₄・5H₂O  50 g",.6,15,"nm","start");
  o+=G(10,'<rect x="'+x0+'" y="78" width="'+32*sc+'" height="44" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+32*sc)+'" y="78" width="'+18*sc+'" height="44" style="fill:#CFE6F5;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+16*sc,106,"CuSO₄ 32 g",10.2,13.5,"nm")+tt(x0+41*sc,106,"H₂O 18 g",10.4,13,"nm");
  o+=tt(x0,150,"式量: 160 + 90 = 250",14,14,"cl","start");
  o+=G(20,'<rect x="24" y="168" width="400" height="150" rx="12" class="card"/>')+tt(40,196,"溶液の中身",20.2,15,"nm","start");
  o+=G(20.4,'<rect x="40" y="208" width="'+32*sc+'" height="44" style="fill:'+OR13+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>')+tt(40+16*sc,236,"溶質 32 g",20.6,13.5,"nm");
  o+=G(30,'<rect x="'+(40+32*sc)+'" y="208" width="'+160*sc*.45+'" height="44" style="fill:#CFE6F5;stroke:var(--ink);stroke-width:1.8"/>')+tt(40+32*sc+160*sc*.225,236,"溶媒 (18 + x) g",30.2,13.5,"nm")+tt(232,284,"20 : 100 = 32 : (18 + x)",38,15,"hv","start");
  o+=G(10,'<rect x="460" y="62" width="316" height="58" rx="12" class="card"/>')+tt(476,98,"50 g 中の CuSO₄",10.2,16,"nm","start")+G(10.4,fe12(640,92,"=","160","250",10.4,15,"var(--ink)"))+tt(690,98,"× 50 = 32 g",12,15,"nm","start");
  o+=G(38,'<rect x="460" y="136" width="316" height="62" rx="12" class="card"/>')+tt(476,174,"18 + x = 160",38.2,18,"nm","start");
  o+=G(44,'<rect x="460" y="212" width="316" height="62" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(618,252,"x = 142 g",44.2,22,"hv");
  return o;}},
/* 6 気体の溶解度 */
{d:60,caps:[[0,"気体の溶解度は、固体とは、逆の性質があります。温度が高いほど、溶ける量は、減ります。"],[12,"また、溶ける量は、圧力に比例します。これを、ヘンリーの法則といいます。圧力が 2倍になると、溶ける物質量も、2倍です。"],[28,"混合気体では、それぞれの気体の、分圧に比例します。"],[36,"例として、20℃、1.0×10⁵ Pa の酸素は、水 1 L に、1.4×10⁻³ mol 溶けます。"],[46,"空気中の酸素の分圧は、全圧の 5分の 1 なので、溶ける量も、5分の 1 の、2.8×10⁻⁴ mol です。"]],
 svg:function(){var o="",i;
  function vs(x,P,n,t){var s="",k;s+=bk8(x,76,130,150,.5,t)+tc12(x+65,258,P,t+.2,15,INK13);
    for(k=0;k<n;k++)s+=sd8(x+22+(k%3)*40+(k>2?14:0),104+Math.floor(k/3)*20,6,"#8A93A0",t+.3);
    for(k=0;k<n;k++)s+=sd8(x+26+(k%3)*38,166+Math.floor(k/3)*24+(k%2)*6,6,BL13,t+.6+k*.2);return s;}
  o+=vs(40,"圧力 P",3,12)+vs(210,"圧力 2P",6,16);
  o+=sd8(48,60,6,"#8A93A0",.6)+tt(60,65,"気体",.6,13,"nm","start")+sd8(116,60,6,BL13,.6)+tt(128,65,"水に溶けた気体",.6,13,"nm","start");
  o+=G(.6,'<rect x="20" y="288" width="350" height="36" rx="12" class="card"/>')+tt(195,312,"温度が高いほど 溶ける量は 減る",.8,14.5,"nm");
  o+=G(28,'<rect x="400" y="62" width="376" height="62" rx="12" class="card"/>')+tt(416,92,"ヘンリーの法則",28.2,17,"nm","start")+tt(416,114,"溶ける物質量 ∝ 気体の圧力(混合気体は分圧)",28.5,13.5,"cl","start");
  o+=G(38,'<rect x="400" y="138" width="376" height="184" rx="12" style="fill:'+OR13+';fill-opacity:.14;stroke:'+OR13+';stroke-width:1.8"/>')+tt(416,166,"空気中の O₂(全圧 1.0×10⁵ Pa)",38.2,14.5,"nm","start")+tt(416,200,"O₂ の分圧 = 全圧 ×",38.4,15,"nm","start")+fe12(566,196,"","1","5",38.6,15,"var(--ink)")+G(46,tt(416,246,"溶ける量 = 1.4×10⁻³ ×",46.2,15,"nm","start")+fe12(592,242,"","1","5",46.2,15,"var(--ink)"))+tt(416,296,"= 2.8×10⁻⁴ mol",52,22,"hv","start");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第8回のまとめです。"],[4,"イオンは、水和して溶けます。似たものは、似たものを溶かします。"],[14,"溶解度は、溶媒 100グラムに、溶ける溶質の最大の質量です。冷やすと、溶解度の差だけ、結晶が出ます。"],[26,"水和物は、結晶の水も、溶媒に数えます。"],[32,"気体の溶解度は、温度が高いほど小さく、圧力、または分圧に比例します。"]],
 svg:function(){var R=[["溶けるしくみ","水和・極性 / 似たものは似たものを溶かす",4],["溶解度","溶媒 100 g に溶ける溶質の最大質量",14],["析出量","溶解度の差 ・ 質量比で計算",20],["水和物","結晶中の水は 溶媒に数える",26],["気体","高温で減る ・ 分圧に比例(ヘンリー)",32]],o="";
  R.forEach(function(r,i){var y=44+i*54;o+=cardR(24,y,752,46,r[2])+tt(40,y+30,r[0],r[2]+.2,16,"nm","start")+tt(230,y+29,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,314,500,"溶けるしくみ → 量の計算",36,13.5,OR13);return o;}}
];
addHd2(R8,1,[[0,56,"溶解のしくみ"]]);addHd2(R8,2,[[0,42,"溶解度と飽和"]]);addHd2(R8,3,[[0,44,"溶解度曲線"]]);addHd2(R8,4,[[0,60,"析出量の計算"]]);addHd2(R8,5,[[0,50,"水和物の溶解"]]);addHd2(R8,6,[[0,60,"気体の溶解度"]]);addHd2(R8,7,[[0,40,"まとめ"]]);
askAdd(R8,ask({ans:"1.1×10⁻³ mol",q:"20℃、1.0×10⁵ Pa で、N₂ は水 1 L に 0.70×10⁻³ mol 溶ける。|全圧 2.0×10⁵ Pa の空気(N₂ : O₂ = 4 : 1)では、水 1 L に N₂ が何 mol 溶けるか。",cap:"20℃、1.0×10の5乗 Pa で、窒素は、水 1リットルに、0.70×10のマイナス3乗 mol 溶けます。全圧 2.0×10の5乗 Pa の空気では、窒素は、何 mol 溶けるでしょうか。分圧に、注目しましょう。",
 ac:"答えは、1.1×10のマイナス3乗 mol です。窒素の分圧は、2.0×10の5乗 の 5分の 4 で、1.6×10の5乗 Pa。溶ける量は、分圧に比例するので、0.70×10のマイナス3乗 の、1.6 倍になります。",
 figQ:function(r){var o="";o+=tt(40,150,"N₂ : 1.0×10⁵ Pa で 0.70×10⁻³ mol / 水 1 L",1,16,"nm","start")+tt(40,196,"空気: N₂ : O₂ = 4 : 1",2,16,"nm","start")+tt(40,242,"全圧 2.0×10⁵ Pa , 20 ℃",3,16,"nm","start");return ko(r,o);},
 figA:function(r){var o="";o+=tt(40,150,"N₂ の分圧 = 2.0×10⁵ ×",r,16,"nm","start")+fe12(262,146,"","4","5",r,16,"var(--ink)")+tt(298,150,"= 1.6×10⁵ Pa",r+.2,16,"nm","start")+tt(40,204,"1.6×10⁵ ÷ 1.0×10⁵ = 1.6 倍",r+2,16,"nm","start")+pill13(40,236,380,"0.70×10⁻³ × 1.6 ≒ 1.1×10⁻³ mol",r+4,16,OR13);return o;}}),7);

/* ========== 第7回 周期表と元素の性質 ========== */
var T7=[
 [[1,"H"],[18,"He"]],
 [[1,"Li"],[2,"Be"],[13,"B"],[14,"C"],[15,"N"],[16,"O"],[17,"F"],[18,"Ne"]],
 [[1,"Na"],[2,"Mg"],[13,"Al"],[14,"Si"],[15,"P"],[16,"S"],[17,"Cl"],[18,"Ar"]],
 "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ").map(function(s,i){return [i+1,s];}),
 "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ").map(function(s,i){return [i+1,s];}),
 "Cs Ba".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"57-71"]]).concat("Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn".split(" ").map(function(s,i){return [i+4,s];})),
 "Fr Ra".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"89-103"]]).concat("Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ").map(function(s,i){return [i+4,s];}))
];
var NONM7="H He B C N O F Ne Si P S Cl Ar As Se Br Kr Te I Xe At Rn".split(" ");
var TX0=64,TY0=60,TW=40,TH=33;
function tx7(g){return TX0+(g-1)*TW;}
function ty7(p){return TY0+(p-1)*TH;}
/* 周期表の下地(タイル) */
function tblBase(d0,withNum){
  var o="",g;
  for(g=1;g<=18;g++)o+=tt(tx7(g)+19,TY0-8,g,d0,13,"th");
  for(var p=1;p<=7;p++)o+=tt(TX0-10,ty7(p)+21,p,d0,13,"th","end");
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><rect x="'+x+'" y="'+y+'" width="38" height="31" rx="4" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.2"/></g>';});});
  return o;}
function tblTint(d,pred,col,sel){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c){
    var k=pred(c[0],c[1],pi+1);if(!k)return;
    o+='<rect x="'+tx7(c[0])+'" y="'+ty7(pi+1)+'" width="38" height="31" rx="4" style="fill:'+(typeof k==="string"?k:col)+';stroke:none"/>';});});
  return '<g class="fadein" style="--d:'+d+'s">'+o+'</g>';}
function tblText(d0){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><text x="'+(x+19)+'" y="'+(y+(box?14:20))+'" text-anchor="middle" style="font:700 '+(box?9:14)+'px var(--sans);fill:#16262B">'+c[1].replace("-","–")+'</text>'+(box?'<text x="'+(x+19)+'" y="'+(y+26)+'" text-anchor="middle" style="font:700 8px var(--sans);fill:#16262B">'+(pi===5?"ランタノイド":"アクチノイド")+'</text>':'')+'</g>';});});
  return o;}
var C7={typ:"#BFE3D8",tra:"#F6DDA0",met:"#F6D2B8",non:"#C4DDF3",alk:"#F5B9A4",ear:"#F8D9A0",hal:"#BCD9F2",nob:"#D9C9EE"};
var L7=[
{d:6,caps:[[0,"第7回は、周期表と、元素の性質が周期的に変わるようすを学びます。"]],svg:title1("周期律・典型元素と遷移元素・イオン化エネルギー・電気陰性度")},
/* 1 周期律 */
{d:52,caps:[[0,"元素を原子番号の順に並べて、価電子の数を見てみましょう。原子番号1から20まで、価電子の数をグラフにします。"],[14,"価電子の数は、1から7まで増えて、貴ガスで0にもどります。これがくり返されます。"],[28,"このように、元素を原子番号の順に並べると、性質のよく似た元素が、一定の間隔でくり返し現れます。この規則性を、元素の周期律といいます。"],[40,"1869年、ロシアのメンデレーエフは、性質の似た元素が縦にならぶように周期表をつくり、まだ見つかっていない元素の場所を空けておきました。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=292,DY=29,V=[1,0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,0,1,2],i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,56,"価電子の数",.4,14,"mut","start")+tt(500,332,"原子番号",.4,14,"mut","end");
  for(i=0;i<=8;i+=2)o+=tt(X0-8,Y0-i*DY+5,i,.5,13,"mut","end");
  var EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" ");
  var pts="";
  for(i=0;i<20;i++){var x=X0+14+i*DX,y=Y0-V[i]*DY;pts+=(i?" L":"M")+x+" "+y;
    o+=tt(x,Y0+14,EL[i],1+i*.1,10,"mut");
    o+=dotc(x,y,4.5,V[i]===0?"#7A5CB5":(V[i]===1?"#E8793B":"#1F8F78"),2+i*.5,1);}
  o+='<path class="draw" pathLength="1" d="'+pts+'" style="--d:2s;--dur:11s;stroke:var(--accent);stroke-width:2.4;fill:none;opacity:.7"/>';
  o+=G(16,'<rect x="'+(X0+14+1*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+9*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+17*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/>');
  o+=tt(300,60,"周期のくり返し",18,16,"hv");
  o+=cardR(530,52,250,236,40)+tt(655,84,"メンデレーエフ(1869年)",40.3,17,"nm")+tt(655,116,"性質の似た元素を縦にそろえる",41,14,"cl")+tt(655,144,"未発見の元素は空欄にする",43,14,"cl")+tt(655,178,"予言: エカケイ素",45,15,"hv")+tt(655,204,"→ のちに発見された",47,14,"cl")+tt(655,232,"ゲルマニウム Ge(原子番号32)",48.5,15,"hv")+tt(655,264,"予言どおりの性質だった",50,14,"cl");
  return o;}},
/* 2 周期表のつくり */
{d:56,caps:[[0,"元素を原子番号の順に並べて、性質の似た元素が縦にそろうようにしたものが、周期表です。いま、118種類の元素が知られています。"],[14,"横の行を周期といいます。周期は、第1周期から第7周期まであります。同じ周期の元素は、電子殻の数が同じです。"],[28,"縦の列を族といいます。族は、1族から18族まであります。同じ族の元素は、価電子の数が同じで、性質がよく似ています。"],[44,"ランタノイドとアクチノイドは、まとめて下に書くことが多く、ここでは枠で示しています。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1")+tblText(.3);
  /* 周期の強調 */
  o+=G(15,'<rect x="'+(TX0-2)+'" y="'+(ty7(3)-2)+'" width="'+(18*TW+2)+'" height="'+(TH)+'" rx="6" style="fill:none;stroke:var(--flame);stroke-width:3"/>')+'<g class="out" style="--d:27s"></g>';
  /* 族の強調 */
  o+=G(29,'<rect x="'+(tx7(17)-2)+'" y="'+(TY0-2)+'" width="'+(TW)+'" height="'+(7*TH+2)+'" rx="6" style="fill:none;stroke:var(--accent);stroke-width:3"/>');
  o+=G(30,tt(tx7(17)+19,TY0+7*TH+22,"17族",30,15,"hv"));
  o+=G(44,'<rect x="'+tx7(3)+'" y="'+ty7(6)+'" width="38" height="64" rx="4" style="fill:none;stroke:var(--flame);stroke-width:2.5;stroke-dasharray:5 3"/>');
  o+=tg("元素",50)+tt(400,326,"同じ周期 = 電子殻の数が同じ / 同じ族 = 価電子の数が同じ",52,18,"hv");
  return o;}},
/* 3 典型・遷移 / 金属・非金属 */
{d:60,caps:[[0,"周期表の元素は、いくつかに分けられます。1族、2族と、13族から18族の元素を、典型元素といいます。"],[14,"3族から12族の元素を、遷移元素といいます。遷移元素は、すべて金属元素です。"],[28,"もう一つの分け方です。周期表の左下に多いのが金属元素で、右上に多いのが非金属元素です。"],[42,"金属元素の単体は、金属光沢があり、電気をよく通します。金属元素は、電子を放出して陽イオンになりやすい元素です。"],[52,"非金属元素は、電子を受け取って陰イオンになりやすい元素です。ただし、貴ガスは、陰イオンにも陽イオンにもなりにくい元素です。"]],
 svg:function(){
  var typ=function(g,s,p){return g<=2||g>=13;};
  var o=tblBase(.3)+tblTint(2,function(g,s,p){return s.indexOf("-")>0?C7.tra:(typ(g)?C7.typ:C7.tra);}); 
  o+=tblTint(28,function(g,s,p){return NONM7.indexOf(s)>=0?C7.non:C7.met;});
  o+=tblText(.3);
  o+=ko(28,G(2,'<g><rect x="'+tx7(1)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.typ+'"/></g>')+tt(tx7(1)+20,308,"典型元素",2.2,14,"hv","start")+G(2.4,'<rect x="'+(tx7(5))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.tra+'"/>')+tt(tx7(5)+20,308,"遷移元素(3〜12族)",2.6,14,"hv","start"));
  o+='<g class="out" style="--d:28s">'+'</g>';
  o+=G(28,'<rect x="'+tx7(11)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.met+'"/>')+tt(tx7(11)+20,308,"金属元素",28.2,14,"hv","start");
  o+=G(28.4,'<rect x="'+(tx7(15))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.non+'"/>')+tt(tx7(15)+20,308,"非金属元素",28.6,14,"hv","start");
  o+=G(.5,'<rect x="0" y="0" width="0" height="0"/>');
  return o;}},
/* 4 同族元素 */
{d:60,caps:[[0,"同じ族の元素は、価電子の数が同じなので、性質がよく似ています。そのため、いくつかの族には、特別な名前がついています。"],[12,"水素を除く1族の元素を、アルカリ金属といいます。価電子は1個で、1価の陽イオンになりやすい元素です。"],[24,"2族の元素を、アルカリ土類金属といいます。価電子は2個で、2価の陽イオンになりやすい元素です。ただし、ベリリウムとマグネシウムは、アルカリ土類金属に入れないこともあります。"],[38,"17族の元素を、ハロゲンといいます。価電子は7個で、1価の陰イオンになりやすい元素です。"],[48,"18族の元素を、貴ガスといいます。価電子は0で、ほかの原子と結びつきにくい、安定な元素です。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1");
  o+=tblTint(12,function(g,s){return (g===1&&s!=="H")?C7.alk:0;});
  o+=tblTint(24,function(g,s){return g===2?C7.ear:0;});
  o+=tblTint(38,function(g,s){return g===17?C7.hal:0;});
  o+=tblTint(48,function(g,s){return g===18?C7.nob:0;});
  o+=tblText(.3);
  var K=[[12,"アルカリ金属","価電子1 → 1価の陽イオン"],[24,"アルカリ土類金属","価電子2 → 2価の陽イオン"],[38,"ハロゲン","価電子7 → 1価の陰イオン"],[48,"貴ガス","価電子0 → 安定"]];
  K.forEach(function(k,i){var x=60+i*178;o+=G(k[0],'<rect x="'+x+'" y="294" width="170" height="40" rx="8" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.4"/>')+tt(x+85,311,k[1],k[0]+.2,15,"nm")+tt(x+85,328,k[2],k[0]+.4,12,"cl");});
  return o;}},
/* 5 原子半径(図で理解) */
{d:58,caps:[[0,"原子の大きさは、原子半径で表します。"],[10,"第2周期を、左から右へ並べます。電子殻の数は同じなのに、原子核の陽子数は、3から9へ増えていきます。"],[21,"陽子数が増えるほど、電子が強く引きつけられて、原子は小さくなります。"],[31,"同じ族では、下へいくほど電子殻が増えるので、原子は大きくなります。"]],
 svg:function(){
  var o="",SOFT="#F6E3B4";
  /* A: 原子半径とは */
  var A=G(.4,'<circle cx="400" cy="165" r="104" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.4"/><circle cx="400" cy="165" r="8" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.4"/>')+line1(408,165,504,165,1.6,"var(--flame)",4)+G(1.6,'<path d="M504 165 L490 157 L490 173Z" style="fill:var(--flame)"/>')+tt(440,148,"原子半径",2,22,"hv");
  A+=orbE(400,165,70,1.2,5,.4,7);
  o+=ko(9.6,A);
  /* B: 第2周期 */
  var B=[["Li",152,3],["Be",112,4],["B",85,5],["C",77,6],["N",75,7],["O",73,8],["F",72,9]],k=.33,cy=140,i;
  var Bo="";
  B.forEach(function(b,i){var cx=70+i*110,rf=b[1]*k,te=10.2+i*.35;
    var arr="";[0,90,180,270].forEach(function(a){arr+='<g transform="rotate('+a+')"><line x1="'+(rf*.86)+'" y1="0" x2="'+(rf*.42)+'" y2="0" style="stroke:var(--flame);stroke-width:'+(1.2+(b[2]-3)*.55).toFixed(2)+';stroke-linecap:round"/><path d="M'+(rf*.34)+' 0 L'+(rf*.5)+' -5 L'+(rf*.5)+' 5Z" style="fill:var(--flame)"/></g>';});
    Bo+=G(te,'<g transform="translate('+cx+' '+cy+')"><g class="sz" style="--d:21s;--dur:4s;--s0:'+(50/rf).toFixed(3)+';--s1:1"><circle r="'+rf.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke"/></g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
       +G(21.4,'<g transform="translate('+cx+' '+cy+')">'+arr+'</g>')
       +tt(cx,244,b[0],te+.2,22,"nm")+tt(cx,270,"+"+b[2],te+.3,20,"hv")+tt(cx,296,b[1]+" pm",24.5+i*.15,13,"mut");
  });
  Bo+=G(25,'<path d="M160 322 L560 322" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M574 322 L556 313 L556 331Z" style="fill:var(--flame)"/>')+tt(590,328,"小さくなる",25.4,16,"hv","start");
  o+=ko(30.6,Bo);
  /* C: 同じ族 */
  var C=[["Li",152,2,"第2周期"],["Na",186,3,"第3周期"],["K",227,4,"第4周期"]],k2=.4,cy2=160;
  C.forEach(function(c,i){var cx=170+i*230,R=c.length&&c[1]*k2,te=31.6+i*5.6,n=c[2],rg="";
    for(var j=n;j>=1;j--){var rr=R*j/n;
      rg+=(j===n?'<circle r="'+rr.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.2"/>':'<circle r="'+rr.toFixed(1)+'" class="shell"/>');}
    o+=G(te,'<g transform="translate('+cx+' '+cy2+')"><g class="sz" style="--d:'+te+'s;--dur:1.4s;--s0:.55;--s1:1">'+rg+'</g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
      +orbE(cx,cy2,R,te+1,3+i,i,6.5)
      +tt(cx,276,c[0],te+.4,24,"nm")+tt(cx,300,c[3]+"・電子殻 "+n+"つ",te+.6,14,"mut")+tt(cx,320,c[1]+" pm",te+1,13,"mut");});
  o+=tt(400,44,"1族(アルカリ金属) 下へいくほど 大きくなる",48.4,18,"hv")+G(48,'<path d="M170 58 L610 58" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M626 58 L608 49 L608 67Z" style="fill:var(--flame)"/>');
  return o;}},
/* 6 イオン化エネルギー */
{d:62,caps:[[0,"原子から電子を1個とりさって、1価の陽イオンにするのに必要なエネルギーを、第一イオン化エネルギーといいます。たとえば、ナトリウムでは、1モルあたり496キロジュールです。"],[16,"原子番号1から20までのグラフです。貴ガスで最も大きく、アルカリ金属で最も小さくなっています。"],[34,"イオン化エネルギーが小さい原子ほど、電子を放出しやすく、陽イオンになりやすい原子です。"],[46,"同じ周期では、右へいくほど、おおむね大きくなります。同じ族では、下へいくほど小さくなります。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=282,V=[1312,2372,520,899,801,1086,1402,1314,1681,2081,496,738,578,786,1012,1000,1251,1520,419,590],EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" "),i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,44,"第一イオン化エネルギー",.4,13,"mut","start");
  for(i=0;i<20;i++){var x=X0+8+i*DX,h=V[i]*.095,col=(i===0)?"#9AA8A6":([2,10,18].indexOf(i)>=0?"#E8793B":([1,9,17].indexOf(i)>=0?"#7A5CB5":"#3FA88F"));
    o+=lvl('<rect x="'+x+'" y="'+(Y0-h)+'" width="16" height="'+h+'" rx="2" style="fill:'+col+'"/>',16+i*.4,1,0,1)+tt(x+8,Y0+13,EL[i],16+i*.4,10,"mut");}
  o+=G(.8,tt(300,60,"",0,1,"mut"));
  o+=G(34,tt(X0+8+2*DX+8,Y0-520*.095-14,"Li",34,13,"hv")+tt(X0+8+10*DX+8,Y0-496*.095-14,"Na",34.2,13,"hv")+tt(X0+8+18*DX+8,Y0-419*.095-14,"K",34.4,13,"hv"));
  o+=cardR(530,48,250,114,.6)+tt(655,76,"Na → Na⁺ + e⁻",.8,22,"hv")+tt(655,104,"エネルギーが必要",2,15,"cl")+tt(655,132,"小さいほど陽イオンになりやすい",36,13,"nm");
  o+=cardR(530,176,250,112,46)+tt(655,204,"周期表での傾向",46.2,16,"nm")+tt(655,232,"右へいくほど 大きい",46.6,16,"hv")+tt(655,258,"下へいくほど 小さい",48.5,16,"hv");
  return o;}},
/* 7 電子親和力・電気陰性度 */
{d:66,caps:[[0,"原子が電子を1個受け取って、1価の陰イオンになるときに放出されるエネルギーを、電子親和力といいます。大きいほど、陰イオンになりやすい原子です。"],[16,"ハロゲンは、電子親和力が大きく、電子を受け取るとエネルギーを放出します。陰イオンになりやすい元素です。"],[30,"もう一つ、電気陰性度があります。原子が、結びついた相手の電子を引きつける強さを表す値です。"],[42,"電気陰性度は、周期表の右上ほど大きく、フッ素が最大の4.0です。逆に、左下ほど小さくなります。"],[56,"電気陰性度は、このあと学ぶ共有結合や、分子の極性を考えるときに、使います。"]],
 svg:function(){
  var o=cardR(24,48,350,236,.3)+tt(199,80,"電子親和力",.5,20,"ttl");
  o+=G(2,'<circle cx="96" cy="170" r="30" style="fill:#F6E3B4;stroke:var(--ink);stroke-width:2"/><text x="96" y="176" text-anchor="middle" style="font:700 18px var(--sans);fill:#16262B">Cl</text>');
  o+=mvd(28,170,44,0,2,4,5,"#E8793B")+tt(60,214,"e⁻",4,14,"hv");
  o+=arr1(140,170,196,6)+G(7,'<circle cx="264" cy="170" r="34" style="fill:#BCD9F2;stroke:var(--ink);stroke-width:2"/><text x="264" y="176" text-anchor="middle" style="font:700 17px var(--sans);fill:#16262B">Cl⁻</text>');
  o+=tt(199,232,"Cl + e⁻ → Cl⁻ + エネルギー",8,16,"hv")+G(9,'<path d="M176 112 L166 138 L178 138 L168 164" style="fill:none;stroke:#E8793B;stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/>')+tt(199,262,"エネルギーを放出する",10,14,"cl");
  o+=tt(570,50,"電気陰性度(周期2・3)",30.2,17,"nm");
  var R=[[["H",2.2,1]],[["Li",1.0,1],["Be",1.6,2],["B",2.0,13],["C",2.6,14],["N",3.0,15],["O",3.4,16],["F",4.0,17]],[["Na",.9,1],["Mg",1.3,2],["Al",1.6,13],["Si",1.9,14],["P",2.2,15],["S",2.6,16],["Cl",3.2,17]]];
  var colx={1:0,2:1,13:2,14:3,15:4,16:5,17:6};
  R.forEach(function(row,ri){row.forEach(function(c,ci){var x=410+colx[c[2]]*52,y=62+ri*66,a=Math.min(.92,c[1]/4.0*.9),d=31+ci*.3+ri*1.4;
    o+=G(d,'<rect x="'+x+'" y="'+y+'" width="48" height="58" rx="6" style="fill:#E8793B;fill-opacity:'+a.toFixed(2)+';stroke:var(--line,#c9d3d0);stroke-width:1.2"/><text x="'+(x+24)+'" y="'+(y+24)+'" text-anchor="middle" style="font:700 16px var(--sans);fill:#16262B">'+c[0]+'</text><text x="'+(x+24)+'" y="'+(y+46)+'" text-anchor="middle" style="font:600 15px var(--sans);fill:#16262B">'+c[1].toFixed(1)+'</text>');});});
  o+=G(42,'<path d="M420 262 L760 262 M752 255 L763 262 L752 269" style="stroke:var(--flame);stroke-width:2.5;fill:none"/><path d="M780 240 L780 80 M773 90 L780 79 L787 90" style="stroke:var(--flame);stroke-width:2.5;fill:none"/>')+tt(590,282,"右ほど大きい",42.4,15,"hv")+tt(770,76,"上ほど大きい",42.6,14,"hv","end");
  o+=G(46,'<rect x="'+(410+6*52-3)+'" y="'+(62+66-3)+'" width="54" height="64" rx="8" style="fill:none;stroke:var(--accent);stroke-width:3.2"/>')+tt(746,120,"最大",46.4,13,"hv");
  o+=cardR(30,296,740,38,56)+tt(400,322,"電気陰性度 小(左下) ←→ 大(右上)。貴ガスは、ふつう値を考えない",56.4,16,"hv");
  return o;}},
/* 8 問題 */
{d:56,caps:[[0,"確認問題です。第1問。第3周期のナトリウムからアルゴンのうち、貴ガスをのぞいて、原子半径が最も大きい元素はどれでしょう。"],[14,"答えは、ナトリウムです。同じ周期では、左ほど原子半径が大きくなります。"],[18,"第2問。第2周期で、第一イオン化エネルギーが最も小さい元素はどれでしょう。"],[28,"答えは、リチウムです。アルカリ金属で、陽イオンになりやすい元素です。"],[32,"第3問。電気陰性度が最も大きい元素はどれでしょう。"],[40,"答えは、フッ素で、値は4.0です。"],[44,"第4問。ハロゲンの価電子の数と、できやすい陰イオンの価数は、それぞれいくつでしょう。"],[52,"価電子は7個で、1価の陰イオンになりやすい元素です。"]],
 svg:function(){
  var Q=[["第1問","第3周期(貴ガスを除く)で、原子半径が最大の元素は?","Na",0],["第2問","第2周期で、第一イオン化エネルギーが最小の元素は?","Li",18],["第3問","電気陰性度が最大の元素は?","F(4.0)",32],["第4問","ハロゲンの価電子の数と、できやすい陰イオンの価数は?","7個・1価",44]],o="";
  Q.forEach(function(q,i){var x=24+(i%2)*382,y=50+Math.floor(i/2)*138,d=q[3]+.3;
    o+=cardR(x,y,368,126,d)+tt(x+16,y+30,q[0],d+.2,18,"nm","start")+tt(x+184,y+66,q[1].length>20?q[1]:q[1],d+.5,14,"cl");
    o+=G(q[3]+(i===0?14:(i===1?28:(i===2?40:52))),'<rect x="'+(x+84)+'" y="'+(y+80)+'" width="200" height="34" rx="17" style="fill:var(--accent);opacity:.14"/><text x="'+(x+184)+'" y="'+(y+104)+'" text-anchor="middle" class="hv" style="font-size:19px">答え:'+q[2]+'</text>');});
  return o;}},
/* 9 まとめ */
{d:30,caps:[[0,"第7回のまとめです。周期表の見方と、元素の性質の周期的な変化を、整理しておきましょう。"]],
 svg:function(){
  var rows=[["周期表","横=周期(電子殻の数) 縦=族(価電子の数)"],["元素の分類","典型・遷移 / 金属・非金属"],["同族の名称","アルカリ金属・アルカリ土類・ハロゲン・貴ガス"],["周期的な変化","原子半径・イオン化エネルギー・電気陰性度"]],o="";
  rows.forEach(function(r,i){var y=34+i*70;o+=cardR(40,y,720,58,.3+i*2)+tt(70,y+38,r[0],.5+i*2,22,"nm","start")+tt(280,y+38,r[1],.8+i*2,19,"cl","start");});
  return o;}}
];
addHd2(L7,1,[[0,14,"周期律"],[14,28,"価電子のくり返し"],[28,40,"周期律"],[40,52,"メンデレーエフ"]]);
addHd2(L7,2,[[0,14,"周期表"],[14,28,"周期"],[28,44,"族"],[44,56,"f-ブロック"]]);
addHd2(L7,3,[[0,14,"典型元素"],[14,28,"遷移元素"],[28,42,"金属・非金属"],[42,52,"金属元素"],[52,60,"非金属元素"]]);
addHd2(L7,4,[[0,12,"同族元素"],[12,24,"アルカリ金属"],[24,38,"アルカリ土類"],[38,48,"ハロゲン"],[48,60,"貴ガス"]]);
addHd2(L7,5,[[0,10,"原子半径"],[10,31,"同じ周期"],[31,58,"同じ族"]]);
addHd2(L7,6,[[0,16,"イオン化エネルギー"],[16,34,"グラフ"],[34,46,"陽イオン"],[46,62,"周期的変化"]]);
addHd2(L7,7,[[0,30,"電子親和力"],[30,66,"電気陰性度"]]);
addHd2(L7,8,[[0,56,"確認問題"]]);
addHd2(L7,9,[[0,30,"まとめ"]]);

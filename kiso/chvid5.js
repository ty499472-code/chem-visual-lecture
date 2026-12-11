/* ===== 化学基礎 新規 挑戦問題(第6・9・13・14・16回)===== */
function BOHR(cx,cy,sh,t,lab,o){o=o||{};var R=[16,30,44],s='',k,j;
 for(k=0;k<sh.length;k++)s+=G(t,'<circle cx="'+cx+'" cy="'+cy+'" r="'+R[k]+'" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>');
 s+=CI(cx,cy,9,C.pu,t,{lab:o.z||"",fs:9});
 for(k=0;k<sh.length;k++)for(j=0;j<sh[k];j++){var a=-Math.PI/2+(j+.5)/sh[k]*6.2832+k*.4;
  s+=CI(+(cx+R[k]*Math.cos(a)).toFixed(1),+(cy+R[k]*Math.sin(a)).toFixed(1),4.5,(o.hl===k?C.rd:C.bl),+(t+.2+(k*.25)+j*.04).toFixed(2));}
 if(lab)s+=TX(cx,cy+66,lab,t,16,o.lc||"var(--ink)");
 return s;}
function PR(x,y,t,v){var d=v?'cx="'+x+'" cy="'+(y-4)+'"':'cx="'+(x-4)+'" cy="'+y+'"',e=v?'cx="'+x+'" cy="'+(y+4)+'"':'cx="'+(x+4)+'" cy="'+y+'"';
 return G(t,'<circle '+d+' r="2.8" style="fill:'+C.rd+'"/><circle '+e+' r="2.8" style="fill:'+C.rd+'"/>');}
function AT(x,y,r,lab,col,t){return CI(x,y,r,col,t,{lab:lab,fs:r>12?15:12});}
function BD(x1,y1,x2,y2,n,t){var s='',i,dx=x2-x1,dy=y2-y1,L=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/L,ny=dx/L;
 for(i=0;i<n;i++){var off=(i-(n-1)/2)*5;s+=LN(+(x1+nx*off).toFixed(1),+(y1+ny*off).toFixed(1),+(x2+nx*off).toFixed(1),+(y2+ny*off).toFixed(1),t,"var(--ink)",2.4);}return s;}
/* 分子 i=0..4 : N₂ CO₂ H₂O NH₃ CH₄ ; tb=結合(原子)が出る時刻 tl=非共有電子対 */
function MOL(i,cx,cy,tb,tl){var o='';
 if(i==0){o+=BD(cx-15,cy,cx+15,cy,3,tb)+AT(cx-30,cy,15,"N",C.bl,tb)+AT(cx+30,cy,15,"N",C.bl,tb)+PR(cx-54,cy,tl,1)+PR(cx+54,cy,tl,1);}
 if(i==1){o+=BD(cx-47,cy,cx-15,cy,2,tb)+BD(cx+15,cy,cx+47,cy,2,tb)+AT(cx-62,cy,15,"O",C.rd,tb)+AT(cx,cy,15,"C",C.gy,tb)+AT(cx+62,cy,15,"O",C.rd,tb)
  +PR(cx-62,cy-26,tl)+PR(cx-62,cy+26,tl)+PR(cx+62,cy-26,tl)+PR(cx+62,cy+26,tl);}
 if(i==2){o+=BD(cx,cy-8,cx-34,cy+30,1,tb)+BD(cx,cy-8,cx+34,cy+30,1,tb)+AT(cx,cy-8,15,"O",C.rd,tb)+AT(cx-34,cy+30,11,"H","#9AA7AA",tb)+AT(cx+34,cy+30,11,"H","#9AA7AA",tb)+PR(cx-16,cy-30,tl)+PR(cx+16,cy-30,tl);}
 if(i==3){o+=BD(cx,cy-14,cx-38,cy+22,1,tb)+BD(cx,cy-14,cx+38,cy+22,1,tb)+BD(cx,cy-14,cx,cy+36,1,tb)+AT(cx,cy-14,15,"N",C.bl,tb)+AT(cx-38,cy+22,11,"H","#9AA7AA",tb)+AT(cx+38,cy+22,11,"H","#9AA7AA",tb)+AT(cx,cy+36,11,"H","#9AA7AA",tb)+PR(cx,cy-38,tl);}
 if(i==4){o+=BD(cx,cy,cx-40,cy-34,1,tb)+BD(cx,cy,cx+40,cy-34,1,tb)+BD(cx,cy,cx-40,cy+34,1,tb)+BD(cx,cy,cx+40,cy+34,1,tb)+AT(cx,cy,15,"C",C.gy,tb)+AT(cx-40,cy-34,11,"H","#9AA7AA",tb)+AT(cx+40,cy-34,11,"H","#9AA7AA",tb)+AT(cx-40,cy+34,11,"H","#9AA7AA",tb)+AT(cx+40,cy+34,11,"H","#9AA7AA",tb);}
 return o;}
var MX=[80,240,400,560,720],MN=["N₂","CO₂","H₂O","NH₃","CH₄"];
function PM(x,y,lab,col,t){return G(t,'<path d="M'+x+' '+y+' l-8 -14 h16 z" style="fill:'+col+'"/>')+TX(x,y-20,lab,t,14,col);}
function EL(x,y,t){return CI(x,y,9,C.yl,t,{lab:"e⁻",fs:9,tc:"#222"});}

CHAL[6]=[
{t:"挑戦1 電子配置とイオンの大きさ",
 q:"原子 A は、K 殻に 2 個、L 殻に 8 個、M 殻に 7 個の電子をもつ。",
 sub:["A の元素記号と、価電子の数を答えよ。","A が安定なイオンになるときのイオンの化学式と、そのイオンと同じ電子配置をもつ貴ガスを答えよ。","次の粒子を、ネオン Ne と同じ電子配置のものと、アルゴン Ar と同じ電子配置のものに分けよ。<br>O<sup>2−</sup>　F<sup>−</sup>　Na<sup>+</sup>　Mg<sup>2+</sup>　Al<sup>3+</sup>　S<sup>2−</sup>　K<sup>+</sup>　Ca<sup>2+</sup>","(3) のネオン型の粒子を、半径の大きい順に並べよ。"],
 hints:["電子の総数 = 原子番号。","最外殻に 7 個なら、電子 1 個を受け取って 8 個にそろう。","陽イオンは、原子番号 − 電荷、陰イオンは、原子番号 + 電荷で、電子の数が決まる。","電子の数が同じなら、原子核の正の電荷(陽子の数)が大きいほど、電子を強く引きつけて小さくなる。"],
 ans:"(1) Cl , 7 個　(2) Cl<sup>−</sup> , Ar　(3) Ne 型: O<sup>2−</sup>, F<sup>−</sup>, Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> / Ar 型: S<sup>2−</sup>, K<sup>+</sup>, Ca<sup>2+</sup>　(4) O<sup>2−</sup> &gt; F<sup>−</sup> &gt; Na<sup>+</sup> &gt; Mg<sup>2+</sup> &gt; Al<sup>3+</sup>",
 sol:["<b>(1)</b> 電子は 2 + 8 + 7 = 17 個。原子番号 17 の<b>塩素 Cl</b>。価電子は最外殻(M 殻)の <b>7 個</b>。","<b>(2)</b> 電子 1 個を受け取ると M 殻が 8 個になり、(2, 8, 8) の Cl<sup>−</sup> になる。これはアルゴン Ar と同じ電子配置。","<b>(3)</b> 電子の数: O<sup>2−</sup> 8 + 2 = 10、F<sup>−</sup> 9 + 1 = 10、Na<sup>+</sup> 11 − 1 = 10、Mg<sup>2+</sup> 12 − 2 = 10、Al<sup>3+</sup> 13 − 3 = 10 は Ne 型。S<sup>2−</sup> 16 + 2 = 18、K<sup>+</sup> 19 − 1 = 18、Ca<sup>2+</sup> 20 − 2 = 18 は Ar 型。","<b>(4)</b> 電子数が同じ 10 個で、陽子の数は 8, 9, 11, 12, 13。陽子が多いほど電子を強く引きつけて小さくなるので、O<sup>2−</sup> &gt; F<sup>−</sup> &gt; Na<sup>+</sup> &gt; Mg<sup>2+</sup> &gt; Al<sup>3+</sup>。"],
 vid:{sc:[
  SC("(1) 元素と価電子",[["2 + 8 + 7 = 17 → 原子番号 17 の Cl","電子は2 + 8 + 7で17個。原子番号17の塩素です。"],["価電子 = 最外殻(M 殻)の電子 = 7 個","価電子は、いちばん外のM殻にある7個です。"]],"(1) Cl ・ 価電子 7","(1)の答えは、塩素で、価電子は7個です。",function(ts){var o='';
   o+=BOHR(230,140,[2,8,7],ts[0],"Cl",{z:"+17"});
   o+=TX(340,98,"K 殻 2 個",ts[0]+.3,15,"var(--ink)","start")+TX(340,128,"L 殻 8 個",ts[0]+.6,15,"var(--ink)","start")+TX(340,158,"M 殻 7 個",ts[0]+.9,15,"var(--ink)","start");
   o+=BOHR(230,140,[0,0,7],ts[1],"",{hl:2});
   o+=NB(580,130,"価電子 7 個",ts[1]+.6,C.rd,22);return o;}),
  SC("(2) イオンになると",[["Cl + e⁻ → Cl⁻ (2, 8, 8)","塩素は電子を1個受け取ると、M殻が8個になって、安定な陰イオンになります。"],["Cl⁻ = Ar と同じ電子配置 (2, 8, 8)","Cl⁻の電子配置はアルゴンと同じです。"]],"(2) Cl⁻ ・ Ar","(2)の答えは、Cl⁻と、アルゴンです。",function(ts){var o='';
   o+=BOHR(110,140,[2,8,7],ts[0],"Cl");
   o+=GM(ts[0]+1,-80,60,EL(215,60,ts[0]+1),1.4);
   o+=AR(190,140,290,140,ts[0]+2.2)+TX(240,126,"+ e⁻",ts[0]+2.2,15,C.yl);
   o+=BOHR(380,140,[2,8,8],ts[0]+2.6,"Cl⁻",{hl:2});
   o+=TX(500,146,"=",ts[1],30);
   o+=BOHR(620,140,[2,8,8],ts[1],"Ar",{lc:C.tl});return o;}),
  SC("(3) 電子の数で分ける",[["Ne 型: O²⁻ 8+2 ・ F⁻ 9+1 ・ Na⁺ 11−1 ・ Mg²⁺ 12−2 ・ Al³⁺ 13−3 = 10 個","陰イオンは電荷の分を足し、陽イオンは引きます。O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺は、すべて電子が10個で、ネオン型です。"],["Ar 型: S²⁻ 16+2 ・ K⁺ 19−1 ・ Ca²⁺ 20−2 = 18 個","S²⁻、K⁺、Ca²⁺は、すべて電子が18個で、アルゴン型です。"]],"Ne 型 5 種 ・ Ar 型 3 種","ネオン型が5種類、アルゴン型が3種類です。",function(ts){var o='',a=["O²⁻","F⁻","Na⁺","Mg²⁺","Al³⁺"],b=["S²⁻","K⁺","Ca²⁺"],i;
   o+=TX(235,66,"Ne 型 (電子 10 個)",ts[0],16,C.bl);
   for(i=0;i<5;i++)o+=BX(14+i*92,86,84,46,a[i],C.bl,ts[0]+.3+i*.3,19);
   o+=TX(650,66,"Ar 型 (電子 18 個)",ts[1],16,C.tl);
   for(i=0;i<3;i++)o+=BX(492+i*92,86,84,46,b[i],C.tl,ts[1]+.3+i*.3,19);
   var na=["8+2","9+1","11−1","12−2","13−3"],nb=["16+2","19−1","20−2"];
   for(i=0;i<5;i++)o+=TX(56+i*92,162,na[i],ts[0]+.5+i*.3,15,C.bl);
   for(i=0;i<3;i++)o+=TX(534+i*92,162,nb[i],ts[1]+.5+i*.3,15,C.tl);return o;}),
  SC("(4) イオンの大きさ",[["電子はどれも 10 個 → 陽子(+)が多いほど強く引きつけて小さい","電子の数が同じなら、陽子が多いほど、電子を強く引きつけて小さくなります。"],["半径: O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺","陽子は8、9、11、12、13なので、半径は、この順に小さくなります。"]],"O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺","(4)の答えは、O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺の順に小さくなります。",function(ts){var o='',a=["O²⁻","F⁻","Na⁺","Mg²⁺","Al³⁺"],p=[8,9,11,12,13],r=[38,36,28,20,15],i;
   for(i=0;i<5;i++){var x=95+i*150;o+=CI(x,130,r[i],C.bl,ts[0]+.2+i*.4,{sw:2});o+=TX(x,198,a[i],ts[0]+.3+i*.4,18);o+=TX(x,222,"陽子 "+p[i],ts[0]+.5+i*.4,14,C.rd);
    if(i<4)o+=TX(x+75,136,">",ts[1]+i*.4,26,C.or);}
   return o;})
 ]}}
];

CHAL[9]=[
{t:"挑戦1 分子の電子式・形・極性",
 q:"次の 5 種類の分子について答えよ。<br>N<sub>2</sub>　CO<sub>2</sub>　H<sub>2</sub>O　NH<sub>3</sub>　CH<sub>4</sub>",
 sub:["それぞれの分子の共有電子対の数と、非共有電子対の数を答えよ。","三重結合をもつ分子と、二重結合をもつ分子を、それぞれ選べ。","それぞれの分子の形を、直線形・折れ線形・三角錐形・正四面体形から選べ。","無極性分子をすべて選べ。"],
 hints:["電子式で、原子と原子の間の電子対が共有電子対、原子に残っている電子対が非共有電子対。","結合の線の本数が、結合の種類を表す。","分子の形は、中心原子のまわりの電子対が、できるだけ離れた形になる。","結合に極性があっても、形が対称で打ち消し合えば、分子全体は無極性になる。"],
 ans:"(1) N<sub>2</sub> 3・2　CO<sub>2</sub> 4・4　H<sub>2</sub>O 2・2　NH<sub>3</sub> 3・1　CH<sub>4</sub> 4・0 (共有・非共有)　(2) 三重結合 N<sub>2</sub>、二重結合 CO<sub>2</sub>　(3) N<sub>2</sub> 直線形、CO<sub>2</sub> 直線形、H<sub>2</sub>O 折れ線形、NH<sub>3</sub> 三角錐形、CH<sub>4</sub> 正四面体形　(4) N<sub>2</sub>、CO<sub>2</sub>、CH<sub>4</sub>",
 sol:["<b>(1)</b> 共有電子対は結合の数。N<sub>2</sub> 3、CO<sub>2</sub> 4、H<sub>2</sub>O 2、NH<sub>3</sub> 3、CH<sub>4</sub> 4。非共有電子対は、N<sub>2</sub> 2(N に 1 組ずつ)、CO<sub>2</sub> 4(O に 2 組ずつ)、H<sub>2</sub>O 2、NH<sub>3</sub> 1、CH<sub>4</sub> 0。","<b>(2)</b> N≡N は三重結合、O=C=O は二重結合が 2 つ。","<b>(3)</b> N<sub>2</sub> と CO<sub>2</sub> は直線形、H<sub>2</sub>O は折れ線形、NH<sub>3</sub> は三角錐形、CH<sub>4</sub> は正四面体形。","<b>(4)</b> N<sub>2</sub> は同じ原子どうしで無極性。CO<sub>2</sub> と CH<sub>4</sub> は結合に極性があるが、形が対称で打ち消し合うので無極性。H<sub>2</sub>O と NH<sub>3</sub> は打ち消し合わないので極性分子。"],
 vid:{sc:[
  SC("(1)(2) 電子対を数える",[["共有電子対 = 結合の数: N₂ 3 ・ CO₂ 4 ・ H₂O 2 ・ NH₃ 3 ・ CH₄ 4","原子の間の電子対が共有電子対です。結合の線の数を数えます。"],["非共有電子対: N₂ 2 ・ CO₂ 4 ・ H₂O 2 ・ NH₃ 1 ・ CH₄ 0","原子に残っている赤い点が、非共有電子対です。"],["N₂ は三重結合 ・ CO₂ は二重結合が 2 つ","線が3本なら三重結合、2本なら二重結合です。"]],"(2) 三重 N₂ ・ 二重 CO₂","(2)の答えは、三重結合がN₂、二重結合がCO₂です。",function(ts){var o='',i,sh=[3,4,2,3,4],lp=[2,4,2,1,0];
   for(i=0;i<5;i++){o+=MOL(i,MX[i],112,ts[0]+i*.3,ts[1]+i*.3);o+=TX(MX[i],192,MN[i],ts[0]+i*.3,18);
    o+=TX(MX[i],212,"共有 "+sh[i],ts[0]+.6+i*.3,14,C.bl);o+=TX(MX[i],230,"非共有 "+lp[i],ts[1]+.6+i*.3,14,C.rd);}
   o+=PM(MX[0],78,"三重",C.rd,ts[2])+PM(MX[1],78,"二重",C.or,ts[2]);return o;}),
  SC("(3) 分子の形",[["N₂ ・ CO₂ は直線形 ・ H₂O は折れ線形","N₂とCO₂は一直線で、H₂Oは非共有電子対に押されて折れ曲がります。"],["NH₃ は三角錐形 ・ CH₄ は正四面体形","NH₃は、Nを頂点にした三角錐、CH₄は、Cを中心にした正四面体です。"]],"直線 ・ 折れ線 ・ 三角錐 ・ 正四面体","(3)の答えです。",function(ts){var o='',i,sp=["直線形","直線形","折れ線形","三角錐形","正四面体形"],tm=[ts[0],ts[0]+.4,ts[0]+.8,ts[1],ts[1]+.6];
   for(i=0;i<5;i++){o+=MOL(i,MX[i],120,tm[i],tm[i]+.3);o+=TX(MX[i],206,MN[i],tm[i],18);o+=NB(MX[i],236,sp[i],tm[i]+.5,i<2?C.bl:(i==2?C.rd:C.tl),15);}
   return o;}),
  SC("(4) 極性を考える",[["N₂ ・ CO₂ ・ CH₄ は、結合の極性が打ち消し合う → 無極性","同じ原子どうしや、対称な形では、結合の極性が打ち消し合って、分子全体は無極性になります。"],["H₂O ・ NH₃ は、打ち消し合わない → 極性","折れ線形や三角錐形は、打ち消し合わないので、極性分子です。"]],"無極性: N₂ ・ CO₂ ・ CH₄","(4)の答えは、N₂、CO₂、CH₄です。",function(ts){var o='',i;
   for(i=0;i<5;i++){var np=(i==0||i==1||i==4),t=np?ts[0]+i*.3:ts[1]+(i-2)*.4;o+=MOL(i,MX[i],110,.1,.1);o+=TX(MX[i],196,MN[i],.1,18);
    o+=NB(MX[i],232,np?"無極性":"極性",t+.4,np?C.tl:C.or,18);}
   return o;})
 ]}}
];

CHAL[13]=[
{t:"挑戦1 プロパンの燃焼と量的関係",
 q:"プロパン C<sub>3</sub>H<sub>8</sub> 5.5 g を、酸素中で完全燃焼させた。原子量は H = 1.0、C = 12、O = 16 とし、気体は標準状態で 22.4 L/mol とする。",
 sub:["この反応の化学反応式を書け。","燃焼に必要な酸素の体積は、標準状態で何 L か。","生成する二酸化炭素の質量は何 g か。","酸素の体積の割合を 20 % とすると、必要な空気は何 L か。"],
 hints:["左辺と右辺で、C, H, O の数をそろえる。C → H → O の順に係数を決めるとよい。","まず C<sub>3</sub>H<sub>8</sub> の物質量を求め、係数の比を使って、ほしい物質の物質量にする。","物質量 → 体積は × 22.4 L/mol、物質量 → 質量は × モル質量。","空気のうち、酸素は 20 %。空気の体積 × 0.20 = 酸素の体積。"],
 ans:"(1) C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O　(2) 14 L　(3) 16.5 g　(4) 70 L",
 sol:["<b>(1)</b> C: 3 個 → CO<sub>2</sub> 3 個。H: 8 個 → H<sub>2</sub>O 4 個。O: 3 × 2 + 4 = 10 個 → O<sub>2</sub> 5 個。<br>C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O","C<sub>3</sub>H<sub>8</sub> = 44 g/mol なので、5.5 ÷ 44 = 0.125 mol","<b>(2)</b> O<sub>2</sub> は 0.125 × 5 = 0.625 mol。0.625 × 22.4 = <b>14 L</b>(14.0 L)","<b>(3)</b> CO<sub>2</sub> は 0.125 × 3 = 0.375 mol。0.375 × 44 = <b>16.5 g</b>","<b>(4)</b> 14.0 ÷ 0.20 = <b>70 L</b>"],
 vid:{sc:[
  SC("(1) 反応式の係数",[["C の数: C₃H₈ 3 個 → CO₂ 3 個","まず炭素から。C₃H₈には炭素が3個あるので、CO₂を3個つくります。"],["H の数: 8 個 → H₂O 4 個","次に水素。8個の水素は、H₂Oが4個になります。"],["O の数: 3×2 + 4 = 10 個 → O₂ 5 個","最後に酸素。右辺には、6 + 4で10個あるので、O₂は5個必要です。"]],"C₃H₈ + 5O₂ → 3CO₂ + 4H₂O","(1)の答えです。",function(ts){var o='',i;
   o+=BX(24,100,92,44,"C₃H₈",C.gy,ts[0],20);
   o+=AR(400,122,452,122,ts[0]+.4)+G(ts[0],'<text x="426" y="108" text-anchor="middle" style="font:700 14px var(--sans);fill:var(--ink)">燃焼</text>');
   for(i=0;i<3;i++)o+=CI(500+i*44,92,17,C.bl,ts[0]+.8+i*.3,{lab:"CO₂",fs:10});
   o+=TX(566,66,"CO₂ 3 個",ts[0]+1.4,14,C.bl);
   for(i=0;i<4;i++)o+=CI(494+i*40,170,15,C.tl,ts[1]+.2+i*.3,{lab:"H₂O",fs:9});
   o+=TX(566,208,"H₂O 4 個",ts[1]+1.4,14,C.tl);
   for(i=0;i<5;i++)o+=CI(140+i*44,122,15,C.or,ts[2]+.2+i*.3,{lab:"O₂",fs:10});
   o+=TX(236,170,"O₂ 5 個",ts[2]+1.6,14,C.or);return o;}),
  SC("物質量を求める",[["C₃H₈: 5.5 ÷ 44 = 0.125 mol","C₃H₈のモル質量は44 g/mol。5.5 gは、0.125 molです。"],["係数比 1 : 5 : 3 : 4 → 物質量も 1 : 5 : 3 : 4","係数の比が、そのまま物質量の比になります。O₂は0.625 mol、CO₂は0.375 mol、H₂Oは0.500 molです。"]],"O₂ 0.625 ・ CO₂ 0.375 mol","物質量が出ました。",function(ts){var o='',B=212,nm=["C₃H₈","O₂","CO₂","H₂O"],v=[.125,.625,.375,.5],cl=[C.gy,C.or,C.bl,C.tl],tx=["0.125","0.625","0.375","0.500"],i;
   for(i=0;i<4;i++){var t=i==0?ts[0]:ts[1]+(i-1)*.5,h=v[i]*200;o+=GV(t,RC(110+i*150,B-h,80,h,cl[i],{op:.85}));o+=TX(150+i*150,B+20,nm[i],t,16);o+=TX(150+i*150,B-h-8,tx[i]+" mol",t+.6,15,cl[i]);}
   o+=TX(400,58,"係数比 1 : 5 : 3 : 4",ts[1],16,C.or);return o;}),
  SC("(2)(3) 体積と質量",[["O₂: 0.625 × 22.4 = 14.0 L","酸素は、0.625 molに22.4 L/molをかけて、14.0 Lです。"],["CO₂: 0.375 × 44 = 16.5 g","二酸化炭素は、0.375 molにモル質量44をかけて、16.5 gです。"]],"(2) 14 L ・ (3) 16.5 g","(2)は14 L、(3)は16.5 gです。",function(ts){var o='';
   o+=GV(ts[0],RC(120,86,120,130,C.or,{op:.5}))+G(ts[0],'<rect x="120" y="86" width="120" height="130" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   o+=TX(180,66,"O₂ 0.625 mol",ts[0],16,C.or)+TX(180,158,"14.0 L",ts[0]+.8,26,"var(--ink)");
   o+=GV(ts[1],RC(480,126,120,90,C.bl,{op:.7}));
   o+=TX(540,106,"CO₂ 0.375 mol",ts[1],16,C.bl)+TX(540,182,"16.5 g",ts[1]+.8,26,"var(--ink)");return o;}),
  SC("(4) 必要な空気",[["空気の 20 % が O₂ → 空気 × 0.20 = 14.0 L","空気のうち、酸素は20 %だけです。"],["空気 = 14.0 ÷ 0.20 = 70 L","酸素の14.0 Lを、0.20でわって、70 Lです。"]],"70 L","(4)の答えは70 Lです。",function(ts){var o='';
   o+=G(ts[0],RC(80,100,640,50,C.gy,{op:.5}))+G(ts[0],'<rect x="80" y="100" width="640" height="50" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   o+=G(ts[0]+.6,RC(80,100,128,50,C.or,{op:.9}));
   o+=TX(144,176,"O₂ 20 % = 14.0 L",ts[0]+.8,15,C.or)+TX(464,128,"N₂ など 80 %",ts[0]+.8,18,"var(--ink)");
   o+=G(ts[1],'<path d="M80 92 H720" style="stroke:'+C.tl+';stroke-width:3"/>')+TX(400,80,"空気全体 70 L",ts[1],20,C.tl);return o;})
 ]}}
];

CHAL[14]=[
{t:"挑戦1 いろいろな酸・塩基の pH",
 q:"次の水溶液の pH を、小数第 1 位まで求めよ。ただし、25 ℃ とし、水のイオン積 <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> (mol/L)<sup>2</sup>、log<sub>10</sub>2 = 0.30 とする。",
 sub:["0.020 mol/L の硫酸(完全に電離するとする)","0.10 mol/L の酢酸水溶液(電離度 0.010)","0.0010 mol/L の水酸化ナトリウム水溶液","pH 2 の塩酸を水で 1000 倍にうすめた水溶液"],
 hints:["[H<sup>+</sup>] = 価数 × モル濃度 × 電離度。","酢酸は弱酸なので、電離度をかける。","塩基は、まず [OH<sup>−</sup>] を求めて、<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] から [H<sup>+</sup>] を出す。","強酸は 1000 倍にうすめると、[H<sup>+</sup>] が 1000 分の 1 になる。"],
 ans:"(1) 1.4　(2) 3.0　(3) 11.0　(4) 5.0",
 sol:["<b>(1)</b> H<sub>2</sub>SO<sub>4</sub> は 2 価。[H<sup>+</sup>] = 2 × 0.020 = 4.0 × 10<sup>−2</sup> mol/L。pH = 2 − log<sub>10</sub>4 = 2 − 2 × 0.30 = <b>1.4</b>","<b>(2)</b> [H<sup>+</sup>] = 0.10 × 0.010 = 1.0 × 10<sup>−3</sup> mol/L。pH = <b>3.0</b>","<b>(3)</b> [OH<sup>−</sup>] = 1.0 × 10<sup>−3</sup> mol/L。[H<sup>+</sup>] = "+FR("1.0 × 10<sup>−14</sup>","1.0 × 10<sup>−3</sup>")+" = 1.0 × 10<sup>−11</sup> mol/L。pH = <b>11.0</b>","<b>(4)</b> pH 2 は [H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> mol/L。1000 倍にうすめると 1.0 × 10<sup>−5</sup> mol/L で、pH = <b>5.0</b>。(酸は、水でいくらうすめても、pH 7 を超えない)"],
 vid:{sc:[
  SC("(1) 硫酸の pH",[["H₂SO₄ → 2H⁺ + SO₄²⁻ だから [H⁺] = 2 × 0.020 = 4.0×10⁻² mol/L","硫酸は2価の強酸です。1個から、水素イオンが2個出ます。"],["pH = −log(4.0×10⁻²) = 2 − 2×0.30 = 1.4","4は2の2乗なので、logは0.60。pHは2 − 0.60で、1.4です。"]],"(1) pH 1.4","(1)の答えは、pH 1.4です。",function(ts){var o='',i;
   o+=BK(70,80,170,130,.6,C.or,ts[0]+.1,{tg:.1,op:.35});
   for(i=0;i<3;i++){var x=110+i*50;o+=CI(x,172,17,C.or,ts[0]+.4+i*.2,{lab:"H₂SO₄",fs:9});
    o+=CI(x-9,142,7,C.rd,ts[0]+1.2+i*.25,{lab:"+",fs:9})+CI(x+9,142,7,C.rd,ts[0]+1.3+i*.25,{lab:"+",fs:9});}
   o+=TX(155,236,"1 個から H⁺ が 2 個",ts[0]+1.6,14,C.rd);
   o+=PHS(330,140,420,ts[1],1.4,"pH 1.4");return o;}),
  SC("(2) 酢酸の pH",[["電離度 0.010 → 100 分子のうち 1 分子だけが電離","酢酸は弱酸で、電離度は0.010。100個のうち、電離するのは1個だけです。"],["[H⁺] = 0.10 × 0.010 = 1.0×10⁻³ mol/L → pH = 3","濃度に電離度をかけて、水素イオンは1.0×10⁻³ mol/Lです。"]],"(2) pH 3.0","(2)の答えは、pH 3.0です。",function(ts){var o='',i;
   for(i=0;i<100;i++){var c=i%10,r=Math.floor(i/10),isH=(i==44);if(!isH)o+=CI(70+c*17,52+r*17,6,C.bl,ts[0]+.1+i*.012);}
   o+=GP(ts[0]+1.6,'<circle cx="'+(70+4*17)+'" cy="'+(52+4*17)+'" r="9" style="fill:'+C.rd+';stroke:#fff;stroke-width:1.5"/><text x="'+(70+4*17)+'" y="'+(52+4*17+4)+'" text-anchor="middle" style="font:700 10px var(--sans);fill:#fff">H⁺</text>');
   o+=TX(145,236,"CH₃COOH 100 分子",ts[0]+.4,14,C.bl);o+=TX(250,125,"← 電離は 1 個だけ",ts[0]+1.8,15,C.rd,"start");
   o+=NB(560,100,"[H⁺] = 1.0×10⁻³ mol/L",ts[1],C.or,17);
   o+=PHS(350,170,400,ts[1]+.8,3,"pH 3");return o;}),
  SC("(3) 水酸化ナトリウムの pH",[["[OH⁻] = 1.0×10⁻³ mol/L → [H⁺] = 1.0×10⁻¹⁴ ÷ 1.0×10⁻³ = 1.0×10⁻¹¹ mol/L","水酸化ナトリウムは1価の強塩基なので、水酸化物イオンの濃度は、1.0×10⁻³ mol/Lです。水のイオン積から、水素イオンの濃度を出します。"],["pH = −log(1.0×10⁻¹¹) = 11","水素イオンが1.0×10⁻¹¹なので、pHは11です。"]],"(3) pH 11.0","(3)の答えは、pH 11.0です。",function(ts){var o='';
   o+=BX(40,64,150,42,"[H⁺] = ?",C.rd,ts[0],18)+TX(214,92,"×",ts[0]+.3,24)+BX(240,64,230,42,"[OH⁻] = 1.0×10⁻³",C.bl,ts[0]+.4,18)+TX(494,92,"=",ts[0]+.8,24)+BX(520,64,240,42,"Kw = 1.0×10⁻¹⁴",C.or,ts[0]+1,18);
   o+=PHS(100,170,600,ts[1],11,"pH 11");return o;}),
  SC("(4) うすめたときの pH",[["[H⁺] = 1.0×10⁻² ÷ 1000 = 1.0×10⁻⁵ mol/L","pH 2は、[H⁺]が1.0×10⁻²。1000倍にうすめると、10⁻⁵になります。"],["pH = 5 (酸は水でうすめても pH 7 を超えない)","pHは5です。酸性の水溶液は、いくらうすめても、中性の7までしか近づきません。"]],"(4) pH 5.0","(4)の答えは、pH 5.0です。",function(ts){var o='';
   o+=PHS(100,150,600,ts[0],undefined,"");
   o+=PM(100+600*2/14,146,"うすめる前 pH 2",C.rd,ts[0]+.3);
   o+=AR(100+600*2/14+14,176,100+600*5/14-14,176,ts[1],C.or,3.5);
   o+=PM(100+600*5/14,146,"pH 5",C.or,ts[1]+.6);
   o+=LN(100+600*7/14,126,100+600*7/14,216,ts[1]+1.2,C.rd,2.5,"6 5")+TX(100+600*7/14,112,"中性 7 は超えない",ts[1]+1.2,14,C.rd);return o;})
 ]}}
];

CHAL[16]=[
{t:"挑戦1 過マンガン酸カリウムによる過酸化水素の滴定",
 q:"濃度のわからない過酸化水素水 10.0 mL に、硫酸を加えて酸性にし、0.020 mol/L の過マンガン酸カリウム KMnO<sub>4</sub> 水溶液を滴下した。20.0 mL 加えたところで、水溶液の赤紫色が消えなくなった。",
 sub:["酸化剤としてはたらく物質と、還元剤としてはたらく物質を、それぞれ答えよ。","MnO<sub>4</sub><sup>−</sup> と H<sub>2</sub>O<sub>2</sub> の、電子 e<sup>−</sup> を含む反応式(半反応式)を書け。","この反応のイオン反応式を書け。","過酸化水素水のモル濃度は何 mol/L か。"],
 hints:["酸化数が減る物質は、相手から電子を受け取る酸化剤。増える物質は還元剤。","MnO<sub>4</sub><sup>−</sup> → Mn<sup>2+</sup> で Mn の酸化数は +7 → +2。H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> で O の酸化数は −1 → 0。","2 つの半反応式の e<sup>−</sup> の数をそろえて足す(5 と 2 の最小公倍数 10)。","受け取る e<sup>−</sup> の物質量 = 出す e<sup>−</sup> の物質量。"],
 ans:"(1) 酸化剤 KMnO<sub>4</sub>(MnO<sub>4</sub><sup>−</sup>)、還元剤 H<sub>2</sub>O<sub>2</sub>　(2) MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O、H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup>　(3) 2MnO<sub>4</sub><sup>−</sup> + 5H<sub>2</sub>O<sub>2</sub> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5O<sub>2</sub> + 8H<sub>2</sub>O　(4) 0.10 mol/L",
 sol:["<b>(1)</b> Mn は +7 → +2 で減る(還元される)ので、MnO<sub>4</sub><sup>−</sup> が<b>酸化剤</b>。O は −1 → 0 で増える(酸化される)ので、H<sub>2</sub>O<sub>2</sub> が<b>還元剤</b>。","<b>(2)</b> MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O　…①<br>H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup>　…②","<b>(3)</b> ① × 2 + ② × 5 で e<sup>−</sup> を消す。<br>2MnO<sub>4</sub><sup>−</sup> + 5H<sub>2</sub>O<sub>2</sub> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5O<sub>2</sub> + 8H<sub>2</sub>O","<b>(4)</b> KMnO<sub>4</sub>: 0.020 × "+FR("20.0","1000")+" = 4.0 × 10<sup>−4</sup> mol。受け取る e<sup>−</sup> は 5 × 4.0 × 10<sup>−4</sup> = 2.0 × 10<sup>−3</sup> mol。H<sub>2</sub>O<sub>2</sub> は 1 個が e<sup>−</sup> 2 個を出すので、2.0 × 10<sup>−3</sup> ÷ 2 = 1.0 × 10<sup>−3</sup> mol。濃度は 1.0 × 10<sup>−3</sup> ÷ 0.0100 = <b>0.10 mol/L</b>"],
 vid:{sc:[
  SC("(1) 酸化数で見分ける",[["MnO₄⁻ の Mn: +7 → Mn²⁺ の +2 (5 減る = 還元される)","マンガンの酸化数は、+7から+2に減ります。減るのは、還元されたということです。"],["H₂O₂ の O: −1 → O₂ の 0 (1 増える = 酸化される)","酸素の酸化数は、−1から0に増えます。増えるのは、酸化されたということです。"]],"酸化剤 MnO₄⁻ ・ 還元剤 H₂O₂","(1)の答えは、酸化剤が過マンガン酸イオン、還元剤が過酸化水素です。",function(ts){var o='',i,X=function(v){return 60+(v+2)*68;};
   o+=LN(50,170,750,170,.1,"var(--ink)",3);
   for(i=-2;i<=8;i++){o+=LN(X(i),164,X(i),176,.1,"var(--ink)",2);o+=TX(X(i),196,(i>0?"+":(i<0?"−":""))+Math.abs(i),.1,14,"var(--muted)");}
   o+=CI(X(7),170,9,C.bl,ts[0]+.2,{sw:2})+TX(X(7),130,"Mn +7",ts[0]+.4,16,C.bl);
   o+=AR(X(7)-12,150,X(2)+12,150,ts[0]+1.2,C.bl,3.5)+CI(X(2),170,9,C.bl,ts[0]+2.2,{sw:2})+TX(X(2),130,"Mn +2",ts[0]+2.4,16,C.bl)+NB((X(7)+X(2))/2,100,"還元 (5 減る)",ts[0]+2.6,C.bl,16);
   o+=CI(X(-1),170,9,C.rd,ts[1]+.2,{sw:2})+TX(X(-1),130,"O −1",ts[1]+.4,16,C.rd);
   o+=AR(X(-1)+12,150,X(0)-12,150,ts[1]+1.2,C.rd,3.5)+CI(X(0),170,9,C.rd,ts[1]+1.8,{sw:2})+TX(X(0),130,"O 0",ts[1]+2,16,C.rd)+NB(X(-1)+34,100,"酸化 (1 増える)",ts[1]+2.4,C.rd,16);return o;}),
  SC("(2) 電子 e⁻ を含む反応式",[["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","MnO₄⁻は、電子を5個受け取ります。"],["H₂O₂ → O₂ + 2H⁺ + 2e⁻","H₂O₂は、電子を2個出します。"]],"MnO₄⁻ は e⁻ 5 個を受け取る","半反応式は、このとおりです。",function(ts){var o='',i;
   o+=BX(250,62,150,44,"MnO₄⁻",C.bl,ts[0],20);
   for(i=0;i<5;i++)o+=GM(ts[0]+.5+(4-i)*.3,110,0,EL(40+i*24,84,ts[0]+.5),1.2);
   o+=AR(405,84,445,84,ts[0]+2.2)+BX(450,62,150,44,"Mn²⁺",C.tl,ts[0]+2.4,20);
   o+=TX(400,128,"受け取る e⁻ 5 個",ts[0]+2.8,15,C.yl);
   o+=BX(250,152,150,44,"H₂O₂",C.rd,ts[1],20);
   for(i=0;i<2;i++)o+=GM(ts[1]+.5+(1-i)*.4,-110,0,EL(230-i*24,174,ts[1]+.5),1.2);
   o+=AR(405,174,445,174,ts[1]+1.8)+BX(450,152,150,44,"O₂",C.or,ts[1]+2,20);
   o+=TX(400,222,"出す e⁻ 2 個",ts[1]+2.4,15,C.yl);return o;}),
  SC("(3) イオン反応式",[["MnO₄⁻ × 2 ・ H₂O₂ × 5 → e⁻ を 10 個ずつにそろえる","受け取る電子と、出す電子の数をそろえます。5と2の最小公倍数は10。MnO₄⁻を2倍、H₂O₂を5倍にします。"],["2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O","足し合わせて、電子を消すと、イオン反応式になります。"]],"2MnO₄⁻ + 5H₂O₂ + 6H⁺ → …","(3)の答えです。",function(ts){var o='',i;
   for(i=0;i<2;i++)o+=BX(40+i*100,64,90,42,"MnO₄⁻",C.bl,ts[0]+.2+i*.3,18);
   o+=TX(430,92,"5 e⁻ × 2 = 10 個",ts[0]+.8,18,C.yl,"start");
   for(i=0;i<5;i++)o+=BX(40+i*88,142,78,42,"H₂O₂",C.rd,ts[0]+1.2+i*.2,16);
   o+=TX(530,170,"2 e⁻ × 5 = 10 個",ts[0]+2.2,18,C.yl,"start");
   o+=NB(640,122,"10 個 = 10 個",ts[1],C.or,18);return o;}),
  SC("(4) 濃度を求める",[["KMnO₄: 0.020 × 0.0200 = 4.0×10⁻⁴ mol → 受け取る e⁻ 5 × 4.0×10⁻⁴ = 2.0×10⁻³ mol","加えた過マンガン酸カリウムは、4.0×10⁻⁴ mol。1個が電子を5個受け取るので、電子は2.0×10⁻³ molです。"],["H₂O₂ は 1 個で e⁻ 2 個 → 2.0×10⁻³ ÷ 2 = 1.0×10⁻³ mol","受け取る電子と出す電子は等しいので、H₂O₂は、1.0×10⁻³ molです。"],["1.0×10⁻³ mol ÷ 0.0100 L = 0.10 mol/L","10.0 mLは0.0100 Lなので、濃度は0.10 mol/Lです。"]],"(4) 0.10 mol/L","(4)の答えは、0.10 mol/Lです。",function(ts){var o='',B=214;
   o+=GV(ts[0],RC(100,B-24,80,24,C.bl,{op:.85}))+TX(140,B+20,"KMnO₄",ts[0],15)+TX(140,B-32,"4.0×10⁻⁴ mol",ts[0]+.6,14,C.bl);
   o+=AR(190,B-60,290,B-60,ts[0]+1)+TX(240,B-70,"× 5",ts[0]+1,16,C.or);
   o+=GV(ts[0]+1.4,RC(300,B-120,80,120,C.yl,{op:.85}))+TX(340,B+20,"e⁻",ts[0]+1.4,15)+TX(340,B-128,"2.0×10⁻³ mol",ts[0]+2,14,C.yl);
   o+=AR(390,B-60,490,B-60,ts[1])+TX(440,B-70,"÷ 2",ts[1],16,C.or);
   o+=GV(ts[1]+.4,RC(500,B-60,80,60,C.rd,{op:.85}))+TX(540,B+20,"H₂O₂",ts[1]+.4,15)+TX(540,B-68,"1.0×10⁻³ mol",ts[1]+1,14,C.rd);
   o+=NB(690,110,"÷ 0.0100 L",ts[2],C.or,16)+TX(690,150,"0.10 mol/L",ts[2]+.6,24,C.tl);return o;})
 ]}}
];

/* ---- 第15回 挑戦3 指示薬の色の変わり方から物質を見分ける ---- */
/* 滴定の装置(小): x:中心, ti:ビュレットの液の名前, ind:指示薬名, c0→c1:液の色, tc:色が変わり始める時刻, dur:変わるのにかかる秒(急激 .25 / 徐々に 4), lab:下の文字 */
function TSET(x,ti,ind,c0,c1,t,tc,dur,lab,lc){var o=defs15()+burette15(x,54,40,8,t)+TX(x+17,70,ti,t,12,"var(--muted)","start");
  o+=conical15(x,128,78,.46,c0,t,{ch:[[c1,tc,dur]]});
  o+=G(t+.4,ko(tc+dur+.6,'<g class="mv" style="--mx:0px;--my:44px;--dur:.7s;--d:'+(t+.4)+'s"><circle cx="'+x+'" cy="140" r="2.6" style="fill:#A5C6F0"/></g><g class="mv" style="--mx:0px;--my:44px;--dur:.7s;--d:'+(t+.75)+'s"><circle cx="'+x+'" cy="140" r="2.6" style="fill:#A5C6F0"/></g>'));
  o+=TX(x,223,ind,t,12,"var(--ink)",null,600);if(lab)o+=TX(x,240,lab,tc+dur,13,lc||C.or);return o;}
/* 小さな滴定曲線(変色域の帯・中和点つき) */
function TCV(x0,y0,w,h,sa,sb,ai,t,eq,xl){var X=function(v){return x0+v*w/30;},Y=function(p){return y0+h-p*h/14;},o='';
  o+=G(t,'<path d="M'+x0+' '+y0+' V'+(y0+h)+' H'+(x0+w)+'" style="fill:none;stroke:var(--ink);stroke-width:1.8"/><rect x="'+x0+'" y="'+Y(9.8)+'" width="'+w+'" height="'+(Y(8)-Y(9.8))+'" style="fill:#F4A6B8;opacity:.55"/><rect x="'+x0+'" y="'+Y(4.4)+'" width="'+w+'" height="'+(Y(3.1)-Y(4.4))+'" style="fill:#F6C26B;opacity:.6"/>')+TX(x0-6,Y(7)+4,"7",t,11,"var(--muted)","end")+TX(x0,y0-6,"pH",t,12,"var(--muted)","start");
  o+=TX(x0+w+4,Y(8.9)+4,"フェノールフタレイン",t,10.5,PP15,"start",600)+TX(x0+w+4,Y(3.75)+4,"メチルオレンジ",t,10.5,MO15,"start",600);
  o+=dr15(pth8(sa,sb,ai,0,19.9,30,X,Y)+" "+pth8(sa,sb,ai,19.9,20.1,10,X,Y).replace("M","L")+" "+pth8(sa,sb,ai,20.1,30,20,X,Y).replace("M","L"),t+.3,2.4,OR13,2.8);
  o+=eqd15(X(20),Y(ph8(sa,sb,ai,20)),t+2.8,5)+TX(X(20),y0+h+16,eq,t+2.8,12,RD13)+TX(x0+w/2,y0+h+32,xl,t,11,"var(--muted)");return o;}
CHAL[15].push({t:"挑戦3 指示薬の色の変わり方から物質を見分ける",
 q:"次の化合物群のいずれか 1 つを水に溶かして、0.010 mol/L の水溶液 A〜C をつくった。それぞれ 50 mL をコニカルビーカーにとり、指示薬としてフェノールフタレインを加えて、0.10 mol/L の塩酸または 0.10 mol/L の水酸化ナトリウム水溶液で中和滴定した。次に、指示薬をメチルオレンジに変えて、同じ実験を行った。結果を表に示す。<br>化合物群:HCl　H<sub>2</sub>SO<sub>4</sub>　CH<sub>3</sub>COOH　NH<sub>3</sub>　NaOH　Ba(OH)<sub>2</sub>"+
  '<table style="margin:10px auto;border-collapse:collapse;font-size:14px"><tr><th style="border:1px solid currentColor;padding:4px 10px">水溶液</th><th style="border:1px solid currentColor;padding:4px 10px">フェノールフタレインの色の変化</th><th style="border:1px solid currentColor;padding:4px 10px">メチルオレンジの色の変化</th><th style="border:1px solid currentColor;padding:4px 10px">中和に要した液量</th></tr>'+
  '<tr><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">A</td><td style="border:1px solid currentColor;padding:4px 10px">無色から赤に、急激に変化</td><td style="border:1px solid currentColor;padding:4px 10px">赤から黄に、急激に変化</td><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">10 mL</td></tr>'+
  '<tr><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">B</td><td style="border:1px solid currentColor;padding:4px 10px">赤から無色に、徐々に変化</td><td style="border:1px solid currentColor;padding:4px 10px">黄から赤に、急激に変化</td><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">5.0 mL</td></tr>'+
  '<tr><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">C</td><td style="border:1px solid currentColor;padding:4px 10px">赤から無色に、急激に変化</td><td style="border:1px solid currentColor;padding:4px 10px">黄から赤に、急激に変化</td><td style="border:1px solid currentColor;padding:4px 10px;text-align:center">5.0 mL</td></tr></table>'+
  '<table style="margin:6px auto;border-collapse:collapse;font-size:14px"><tr><th style="border:1px solid currentColor;padding:3px 8px"></th><th style="border:1px solid currentColor;padding:3px 8px">A</th><th style="border:1px solid currentColor;padding:3px 8px">B</th><th style="border:1px solid currentColor;padding:3px 8px">C</th><th style="border:1px solid currentColor;padding:3px 8px"></th><th style="border:1px solid currentColor;padding:3px 8px">A</th><th style="border:1px solid currentColor;padding:3px 8px">B</th><th style="border:1px solid currentColor;padding:3px 8px">C</th></tr>'+
  [["①","HCl","NH<sub>3</sub>","NaOH","⑤","H<sub>2</sub>SO<sub>4</sub>","NH<sub>3</sub>","NaOH"],["②","HCl","NH<sub>3</sub>","Ba(OH)<sub>2</sub>","⑥","H<sub>2</sub>SO<sub>4</sub>","NH<sub>3</sub>","Ba(OH)<sub>2</sub>"],["③","HCl","CH<sub>3</sub>COOH","NaOH","⑦","H<sub>2</sub>SO<sub>4</sub>","CH<sub>3</sub>COOH","NaOH"],["④","HCl","CH<sub>3</sub>COOH","Ba(OH)<sub>2</sub>","⑧","H<sub>2</sub>SO<sub>4</sub>","CH<sub>3</sub>COOH","Ba(OH)<sub>2</sub>"]].map(function(r){return '<tr>'+r.map(function(c){return '<td style="border:1px solid currentColor;padding:3px 8px;text-align:center">'+c+'</td>';}).join('')+'</tr>';}).join('')+'</table>',
 sub:["A〜C に入っていた化合物の組合せとして正しいものを、上の ①〜⑧ から 1 つ選べ。","B の滴定の中和点で、水溶液は酸性・中性・塩基性のどれを示すか。理由とともに答えよ。"],
 hints:["色の変わる向きを見る。フェノールフタレインが無色から赤になるのは、はじめ酸性の水溶液に塩基を加えたとき。","色が急激に変わるのは、指示薬の変色域が、滴定曲線の中和点まわりの急な部分に重なるとき。メチルオレンジだけ急激なら、中和点は酸性側にある。","中和に要した液量で価数がわかる。0.010 × 50 × 価数 = 0.10 × (液量)"],
 ans:"(1) ⑤　(2) 酸性",
 sol:["<b>(1)</b> フェノールフタレインが「無色 → 赤」の A は、はじめ酸性 → <b>酸</b>。「赤 → 無色」の B・C は、はじめ塩基性 → <b>塩基</b>。",
  "A:どちらの指示薬も急激 → 中和点は中性付近 → <b>強酸</b>。0.010 × 50 × <i>a</i> = 0.10 × 10 より <i>a</i> = 2 → 2 価の強酸 <b>H<sub>2</sub>SO<sub>4</sub></b>",
  "B:メチルオレンジだけ急激 → 中和点は酸性側 → <b>弱塩基</b> → <b>NH<sub>3</sub></b>(0.010 × 50 × 1 = 0.10 × 5.0 で 1 価とも合う)",
  "C:どちらの指示薬も急激 → <b>強塩基</b>。0.010 × 50 × <i>b</i> = 0.10 × 5.0 より <i>b</i> = 1 → <b>NaOH</b>",
  "よって <b>⑤</b>",
  "<b>(2)</b> NH<sub>3</sub> + HCl → NH<sub>4</sub>Cl。中和点の水溶液は塩化アンモニウムで、NH<sub>4</sub><sup>+</sup> + H<sub>2</sub>O ⇄ NH<sub>3</sub> + H<sub>3</sub>O<sup>+</sup> と加水分解するので、<b>弱い酸性</b>を示す。"],
 vid:{sc:[
  SC("色の変わる向きで、酸か塩基かがわかる",[["フェノールフタレイン:酸性・中性では無色、塩基性では赤","フェノールフタレインは、酸性と中性では無色、塩基性では赤色です。"],["A は 無色 → 赤 … はじめ酸性 → A は 酸(NaOH を滴下)","Aは、無色から赤に変わりました。はじめが酸性なので、Aは酸です。水酸化ナトリウム水溶液を加えています。"],["B・C は 赤 → 無色 … はじめ塩基性 → B・C は 塩基(塩酸を滴下)","BとCは、赤から無色に変わりました。はじめが塩基性なので、BとCは塩基です。塩酸を加えています。"]],"A は 酸 ・ B と C は 塩基","Aは酸、BとCは塩基とわかります。",function(ts){var o='';
   o+=TSET(150,"NaOH","A + フェノールフタレイン","lq15","pk15",ts[1],ts[1]+2.4,.25,"無色 → 赤",C.pk);
   o+=TSET(400,"HCl","B + フェノールフタレイン","pk15","lq15",ts[2],ts[2]+.6,4,"赤 → 無色",C.bl);
   o+=TSET(650,"HCl","C + フェノールフタレイン","pk15","lq15",ts[2],ts[2]+2.4,.25,"赤 → 無色",C.bl);return o;}),
  SC("A:どちらの指示薬でも 急激 に変わる",[["フェノールフタレインもメチルオレンジも急激 → 中和点は中性付近","Aは、どちらの指示薬でも、色が急激に変わりました。どちらの変色域も、急な部分に重なっています。中和点は中性付近です。"],["酸が強い → 強酸","強酸と強塩基の組み合わせなので、Aは強酸です。"],["0.010 × 50 × a = 0.10 × 10 → a = 2(2 価)","中和に10 mL必要でした。価数をaとすると、aは2です。"]],"A = H₂SO₄","Aは、2価の強酸の硫酸です。",function(ts){var o='';
   o+=TSET(90,"NaOH","フェノールフタレイン","lq15","pk15",ts[0],ts[0]+2.6,.25,"急激",C.rd)+TSET(230,"NaOH","メチルオレンジ","mr15","my15",ts[0],ts[0]+2.6,.25,"急激",C.rd);
   o+=TCV(370,70,210,130,1,1,1,ts[0]+.2,"中和点 pH 7","加えた NaOH 水溶液の体積");return o;}),
  SC("B:メチルオレンジだけ 急激 に変わる",[["フェノールフタレインは 徐々に … 変色域が ゆるやかな部分","Bでは、フェノールフタレインの色が、じわじわと変わりました。変色域が、ゆるやかな部分にあるからです。"],["メチルオレンジは 急激 … 中和点は酸性側 → 弱塩基","メチルオレンジは、急激に変わりました。急な部分は酸性側にあり、中和点も酸性側です。Bは弱塩基です。"],["0.010 × 50 × 1 = 0.10 × 5.0 … 1 価で合う","中和に5.0 mL必要で、1価のアンモニアと合います。"]],"B = NH₃","Bは、弱塩基のアンモニアです。",function(ts){var o='';
   o+=TSET(90,"HCl","フェノールフタレイン","pk15","lq15",ts[0],ts[0]+.6,4.5,"徐々に",C.bl)+TSET(230,"HCl","メチルオレンジ","my15","mr15",ts[1],ts[1]+2.4,.25,"急激",C.rd);
   o+=TCV(370,70,210,130,1,0,0,ts[0]+.2,"中和点 酸性側","加えた塩酸の体積");return o;}),
  SC("C:どちらの指示薬でも 急激 に変わる",[["どちらも急激 → 中和点は中性付近 → 強塩基","Cは、どちらの指示薬でも急激に変わったので、強塩基です。"],["0.010 × 50 × b = 0.10 × 5.0 → b = 1(1 価)","中和に5.0 mL必要でした。価数bは1です。"]],"C = NaOH","Cは、1価の強塩基の水酸化ナトリウムです。2価の水酸化バリウムなら、10 mL必要です。",function(ts){var o='';
   o+=TSET(90,"HCl","フェノールフタレイン","pk15","lq15",ts[0],ts[0]+2.6,.25,"急激",C.rd)+TSET(230,"HCl","メチルオレンジ","my15","mr15",ts[0],ts[0]+2.6,.25,"急激",C.rd);
   o+=TCV(370,70,210,130,1,1,0,ts[0]+.2,"中和点 pH 7","加えた塩酸の体積");return o;}),
  SC("(2) B の中和点は 酸性",[["NH₃ + HCl → NH₄Cl(塩化アンモニウム)","中和点では、塩化アンモニウムの水溶液になっています。"],["NH₄⁺ + H₂O ⇄ NH₃ + H₃O⁺ … H₃O⁺ ができる","アンモニウムイオンが加水分解して、オキソニウムイオンができます。"]],"(2) 弱い酸性","強酸と弱塩基からできた塩なので、水溶液は弱い酸性です。",function(ts){var o='';
   o+=BX(110,80,240,56,"強酸 HCl",C.rd,ts[0],18)+BX(450,80,240,56,"弱塩基 NH₃",C.bl,ts[0]+.3,18);
   o+=NB(400,190,"塩 NH₄Cl → 水溶液は 弱い酸性",ts[1],C.or,19);return o;}),
  SC("答え",[["(1) ⑤ … A H₂SO₄ ・ B NH₃ ・ C NaOH","答えは、(1)⑤です。AはH₂SO₄、BはNH₃、CはNaOHです。"],["(2) 酸性(NH₄⁺ が加水分解する)","(2)は、酸性です。"],["急激 = 変色域が急な部分に重なる ・ 液量 = 価数","色の変わり方で酸と塩基の強さが、中和に要した液量で価数がわかります。"]])
 ]}});

/* ========== 無機化学 共通の部品 ========== */
var MC={H:"#D0453A",alk:"#E8793B",ae:"#E8B93B",tm:"#3F7FD0",metal:"#9AA3AD",nm:"#3FA57A",hal:"#C45BA8",noble:"#8E6FD0"};
/* 字幕から場面を作る。texts=字幕の配列、fn(c,d)=図(c[i]=i番目の字幕が始まる秒)。見出しチップは自動 */
function MS(head,texts,fn){var c=[],t=0,i;for(i=0;i<texts.length;i++){c.push(+t.toFixed(1));t+=Math.ceil(Array.from(texts[i]).length/4.2)+1.5;}
 var d=Math.ceil(t+3),caps=texts.map(function(s,i){return [c[i],s];});
 return {d:d,caps:caps,svg:function(p,e){return fn(c,d)+HDR([[0,d,head]]);}};}
function cd10(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" class="card"/>');}
function ar11(x1,y1,x2,y2,col,t,w){var a=Math.atan2(y2-y1,x2-x1),h=11,p1=[x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45)],p2=[x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45)];return G(t,'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/><path d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' L'+x2+' '+y2+' L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'" style="fill:none;stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/>');}
/* 試験管(幅34): 上端 y、液の色 col、液面の位置 f(0〜1)、沈殿 ppt 色 */
function mTube(x,y,col,t,lab,h,f,ppt,sz){h=h||110;f=f===undefined?.4:f;var w=34,b=y+h-17,o="";
 o+=G(t,'<path d="M'+x+' '+(y+h*f)+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+(y+h*f)+' Z" style="fill:'+col+';fill-opacity:.8"/>');
 if(ppt){var i;for(i=0;i<9;i++)o+=G(t+.3+i*.05,'<circle cx="'+(x+7+(i*11)%21)+'" cy="'+(y+h-6-Math.floor(i/3)*5-(i%2)*2)+'" r="3.4" style="fill:'+ppt+';stroke:var(--ink);stroke-width:.6"/>');}
 o+=G(t,'<path d="M'+x+' '+y+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><path d="M'+(x-3)+' '+y+' H'+(x+w+3)+'" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/>');
 return o+tt(x+17,y+h+22,lab,t+.3,sz||14,"hv");}
/* ビーカー */
function mBeaker(x,y,w,h,col,t,lab,f,sz){f=f===undefined?.3:f;var o=G(t,'<rect x="'+(x+1.5)+'" y="'+(y+h*f)+'" width="'+(w-3)+'" height="'+(h*(1-f)-1.5)+'" style="fill:'+col+';fill-opacity:.75"/>');
 o+=G(t,'<path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round"/><path d="M'+(x-4)+' '+(y-3)+' L'+x+' '+y+' M'+(x+w+4)+' '+(y-3)+' L'+(x+w)+' '+y+'" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/>');
 return o+(lab?tt(x+w/2,y+h+22,lab,t+.3,sz||14,"hv"):"");}
/* 気体の入ったびん: 気体の色 col、粒子 n 個が跳ね回る */
function mJar(x,y,w,h,col,t,lab,sub,n){var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+col+';fill-opacity:.42;stroke:var(--ink);stroke-width:2.6"/><rect x="'+(x+w*.12)+'" y="'+(y-9)+'" width="'+(w*.76)+'" height="10" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:2"/>'),i;
 for(i=0;i<(n||6);i++)o+=bnc(x+3,y+3,x+w-3,y+h-3,4.5,col,t+.2,40+(i%3)*18,34+(i%2)*14,x+10+(i*23)%(w-20),y+10+(i*31)%(h-20));
 return o+tt(x+w/2,y+h+22,lab,t+.3,16,"hv")+(sub?tt(x+w/2,y+h+42,sub,t+.5,13,"nm"):"");}
/* 角丸のラベルつきカード */
function mCard(x,y,w,h,t,head,body,col){return cd10(x,y,w,h,t)+G(t,'<rect x="'+x+'" y="'+y+'" width="7" height="'+h+'" rx="3" style="fill:'+(col||OR13)+'"/>')+tt(x+20,y+27,head,t+.2,17,"hv","start")+(body?tt(x+20,y+h-14,body,t+.5,13,"nm","start"):"");}
function mAr(x1,y1,x2,y2,t,col){return ar11(x1,y1,x2,y2,col||"var(--ink)",t,3);}
/* ========== 無機化学 第1回 無機化学の見取り図 ========== */
var PT_ROWS=[[["H",1],["He",18]],[["Li",1],["Be",2],["B",13],["C",14],["N",15],["O",16],["F",17],["Ne",18]],[["Na",1],["Mg",2],["Al",13],["Si",14],["P",15],["S",16],["Cl",17],["Ar",18]],
 [["K",1],["Ca",2],["Sc",3],["Ti",4],["V",5],["Cr",6],["Mn",7],["Fe",8],["Co",9],["Ni",10],["Cu",11],["Zn",12],["Ga",13],["Ge",14],["As",15],["Se",16],["Br",17],["Kr",18]],
 [["Rb",1],["Sr",2],["Y",3],["Zr",4],["Nb",5],["Mo",6],["Tc",7],["Ru",8],["Rh",9],["Pd",10],["Ag",11],["Cd",12],["In",13],["Sn",14],["Sb",15],["Te",16],["I",17],["Xe",18]],
 [["Cs",1],["Ba",2],["La-Lu",3],["Hf",4],["Ta",5],["W",6],["Re",7],["Os",8],["Ir",9],["Pt",10],["Au",11],["Hg",12],["Tl",13],["Pb",14],["Bi",15],["Po",16],["At",17],["Rn",18]]];
var PT_NM=["B","C","N","O","F","Si","P","S","Cl","As","Se","Br","Te","I","At"];
function ptCat(s,g){if(s==="H")return "H";if(g===1)return "alk";if(g===2)return "ae";if(g>=3&&g<=11)return "tm";if(g===17)return "hal";if(g===18)return "noble";return PT_NM.indexOf(s)>=0?"nm":"metal";}
/* 周期表。c[1]=金属/非金属、c[2]=ハロゲン・貴ガス、c[3]=1・2族、c[4]=遷移元素 の色が付く時刻 */
function mPT(c){var o="",X0=40,CW=40,Y0=46,CH=34;
 PT_ROWS.forEach(function(row,pi){row.forEach(function(e){var cat=ptCat(e[0],e[1]),x=X0+(e[1]-1)*CW,y=Y0+pi*CH,R='<rect x="'+(x+1)+'" y="'+(y+1)+'" width="'+(CW-2)+'" height="'+(CH-2)+'" style="fill:';
  o+=G(c[0]+.3+pi*.12,R+'var(--card,#fff);fill-opacity:.5;stroke:var(--ink);stroke-width:.8"/>');
  var base=(cat==="nm"||cat==="hal"||cat==="noble"||cat==="H")?MC.nm:MC.metal;o+=G(c[1],R+base+';fill-opacity:.7"/>');
  if(cat==="hal"||cat==="noble")o+=G(c[2],R+MC[cat]+';fill-opacity:.95"/>');
  if(cat==="alk"||cat==="ae")o+=G(c[3],R+MC[cat]+';fill-opacity:.85"/>');
  if(cat==="tm")o+=G(c[4],R+MC.tm+';fill-opacity:.85"/>');
  o+=G(c[0]+.4+pi*.12,'<text x="'+(x+CW/2)+'" y="'+(y+CH/2+5)+'" text-anchor="middle" style="font-size:'+(e[0].length>2?9:13)+'px;font-weight:700;fill:#fff;stroke:#0B1020;stroke-width:2.6px;paint-order:stroke">'+e[0]+'</text>');});});
 return o;}
function mLeg(items){var o="";items.forEach(function(it,i){var x=28+i*112;o+=G(it[0],'<rect x="'+x+'" y="280" width="16" height="16" rx="3" style="fill:'+it[1]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1"/>')+tt(x+22,293,it[2],it[0]+.2,13,"hv","start");});return o;}
var M1=[
{d:6,caps:[[0,"無機化学の第1回は、無機化学の見取り図です。周期表の見方と、典型元素、遷移元素の違いを整理します。"]],svg:title1("周期表の区分 ・ 典型元素と遷移元素 ・ 無機化学の学び方")},
MS("周期表と元素の仲間",["無機化学は、周期表の元素を、性質の似た仲間ごとに整理して学ぶ分野です。","周期表の左側から中央が金属元素で、右上に、非金属元素が集まっています。","非金属元素のうち、17 族をハロゲン、18 族を貴ガスといいます。","金属元素のうち、1 族の水素以外をアルカリ金属、2 族をアルカリ土類金属といいます。","3 族から 11 族までの金属元素は、遷移元素です。"],function(c){
 return mPT(c)+mLeg([[c[1],MC.metal,"金属"],[c[1]+.3,MC.nm,"非金属"],[c[2],MC.hal,"ハロゲン"],[c[2]+.3,MC.noble,"貴ガス"],[c[3],MC.alk,"アルカリ金属"],[c[3]+.3,MC.ae,"アルカリ土類"],[c[4],MC.tm,"遷移元素"]]);}),
MS("金属と非金属の単体",["金属元素の単体は、金属結合でできていて、金属光沢があり、電気や熱をよく通します。","非金属元素の単体は、ふつう分子でできていて、電気を通さないものが多いです。","炭素の黒鉛のように、電気を通す非金属の単体も、例外としてあります。"],function(c){var o="",i,j;
 o+=cd10(24,46,372,226,c[0]+.3)+tt(210,78,"金属",c[0]+.5,20,"hv");
 for(i=0;i<5;i++)for(j=0;j<3;j++)o+=dotc(80+i*52,116+j*46,17,MC.metal,c[0]+.6+(i+j)*.06);
 for(i=0;i<6;i++)o+=bnc(62,98,360,252,4,"#F2C230",c[0]+1.2,44+(i%3)*20,36+(i%2)*14,80+i*43,110+(i*37)%120);
 o+=tt(210,262,"自由電子が 動き回る → 電気を通す",c[0]+1.6,14,"nm");
 o+=cd10(404,46,372,226,c[1]-1)+tt(590,78,"非金属 (分子)",c[1]-.8,20,"hv");
 for(i=0;i<3;i++)for(j=0;j<2;j++){var x=470+i*100,y=130+j*80;o+=G(c[1]-.5+i*.1+j*.2,'<line x1="'+(x-14)+'" y1="'+y+'" x2="'+(x+14)+'" y2="'+y+'" style="stroke:var(--ink);stroke-width:3"/>')+dotc(x-14,y,14,MC.nm,c[1]-.5+i*.1+j*.2)+dotc(x+14,y,14,MC.nm,c[1]-.5+i*.1+j*.2);}
 o+=tt(590,262,"電子は 原子に とどまる → 電気を通さない",c[1]+.4,14,"nm");
 o+=pill13(430,282,320,"例外: 黒鉛は 電気を通す",c[2],15,OR13);return o;}),
MS("典型元素と遷移元素",["1・2 族と 12〜18 族の元素を、典型元素といいます。同じ族の元素は、価電子の数が同じで、性質がよく似ています。","3〜11 族の遷移元素は、最外殻電子が 1 個か 2 個で、隣り合う元素でも、性質が似ています。","また、イオンや化合物に、色のついたものが多いのも特徴です。Cu²⁺ は青色、Fe³⁺ は黄褐色、MnO₄⁻ は赤紫色です。","一方、Na⁺ や Zn²⁺ のように、典型元素のイオンは、ふつう無色です。"],function(c){var o="";
 o+=cd10(24,44,372,86,c[0]+.3)+tt(210,76,"典型元素",c[0]+.5,19,"hv")+tt(210,108,"1・2 族 ・ 12〜18 族",c[0]+.8,15,"nm");
 o+=cd10(404,44,372,86,c[1]-.5)+tt(590,76,"遷移元素",c[1]-.3,19,"hv")+tt(590,108,"3〜11 族 ・ 最外殻電子 1〜2 個",c[1],15,"nm");
 var T=[["Cu²⁺","青","#4DA3E0",c[2]],["Fe³⁺","黄褐","#C98A2E",c[2]+1.2],["MnO₄⁻","赤紫","#8E2A7A",c[2]+2.4],["Na⁺","無色","#E8F1F8",c[3]],["Zn²⁺","無色","#E8F1F8",c[3]+.8]];
 T.forEach(function(e,i){var x=110+i*130;o+=mTube(x,138,e[2],e[3],e[0],100,.35)+tt(x+17,290,e[1],e[3]+.4,15,"nm");});
 o+=tt(300,296,"",0,1,"nm");return o;}),
MS("気体の色",["気体の中には、色のついたものがあります。見た目が、見分けの手がかりになります。","フッ素 F₂ は淡黄色、塩素 Cl₂ は黄緑色、オゾン O₃ は淡青色です。","二酸化窒素 NO₂ は赤褐色、ヨウ素 I₂ の蒸気は紫色です。ほかの多くの気体は、無色です。"],function(c){var o="";
 o+=tt(400,66,"色のついた気体",c[0]+.3,18,"hv");
 var J=[["F₂","淡黄色","#E9E36A",c[1]],["Cl₂","黄緑色","#B2D63F",c[1]+.5],["O₃","淡青色","#9CCBEA",c[1]+1],["NO₂","赤褐色","#C0562B",c[2]],["I₂","紫色","#7A4AA8",c[2]+.6]];
 J.forEach(function(e,i){o+=mJar(40+i*150,92,100,130,e[2],e[3],e[0],e[1],7);});return o;}),
MS("無機化学の学び方",["無機化学は、次の 4 つの視点で整理すると、見通しが立ちます。","1 つ目は、単体の性質と製法です。2 つ目は、化合物の性質です。","3 つ目は、酸化還元や酸塩基、沈殿などの反応です。4 つ目は、イオンや気体の検出と確認です。"],function(c){var o="";
 var K=[["① 単体","色 ・ 状態 ・ つくり方",c[1],MC.alk],["② 化合物","酸 ・ 塩基 ・ 塩 ・ 酸化物",c[1]+1.5,MC.tm],["③ 反応","酸化還元 ・ 酸塩基 ・ 沈殿 ・ 錯イオン",c[2],MC.nm],["④ 検出","色 ・ 沈殿 ・ 気体 ・ 炎色反応",c[2]+1.8,MC.hal]];
 K.forEach(function(e,i){o+=mCard(24+(i%2)*388,52+Math.floor(i/2)*118,364,102,e[2],e[0],e[1],e[3]);});return o;})
];
askAdd(M1,ask({ans:"Zn²⁺",q:"次のイオンのうち、水溶液が無色のものはどれか。|Cu²⁺ ・ Fe³⁺ ・ Zn²⁺ ・ MnO₄⁻",cap:"次のイオンのうち、水溶液が無色のものは、どれでしょうか。Cu²⁺、Fe³⁺、Zn²⁺、MnO₄⁻ です。",
 ac:"答えは、Zn²⁺ です。亜鉛は 12 族の典型元素で、Zn²⁺ は無色です。Cu²⁺ は青色、Fe³⁺ は黄褐色、MnO₄⁻ は赤紫色です。",
 figQ:function(r){return ko(r,tt(40,160,"Cu²⁺ ・ Fe³⁺ ・ Zn²⁺ ・ MnO₄⁻",1,24,"hv","start")+tt(40,208,"水溶液が 無色なのは?",2,20,"nm","start"));},
 figA:function(r){return mTube(70,130,"#4DA3E0",r,"Cu²⁺",100,.35)+mTube(170,130,"#C98A2E",r+.4,"Fe³⁺",100,.35)+mTube(270,130,"#E8F1F8",r+.8,"Zn²⁺",100,.35)+mTube(370,130,"#8E2A7A",r+1.2,"MnO₄⁻",100,.35)+tt(88,276,"青",r+.3,15,"nm")+tt(188,276,"黄褐",r+.7,15,"nm")+tt(288,276,"無色",r+1.1,15,"nm")+tt(388,276,"赤紫",r+1.5,15,"nm");}}),6);
M1.push(MS("まとめ",["第 1 回のまとめです。","元素は、金属と非金属、典型元素と遷移元素に分けて整理します。","遷移元素は色のついたイオンが多く、典型元素のイオンは、ふつう無色です。","これから、単体、化合物、反応、検出の 4 つの視点で、元素ごとに学んでいきます。"],function(c){var o="",R=[["周期表の区分","金属 ・ 非金属 ・ ハロゲン ・ 貴ガス",c[1]],["典型と遷移","典型: 1・2・12〜18 族 ・ 遷移: 3〜11 族",c[1]+1.6],["イオンの色","遷移元素: 有色が多い ・ 典型元素: 無色",c[2]],["学び方","単体 ・ 化合物 ・ 反応 ・ 検出",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第2回 ハロゲン・貴ガス・水素 ========== */
function mBars(x0,sp,w,B,vals,labs,sc,t,cols,fmt,off){var o="",i;for(i=0;i<vals.length;i++){var h=(vals[i]+(off||0))*sc,t0=+(t+i*.3).toFixed(2);o+=G(t0,'<rect x="'+(x0+i*sp)+'" y="'+(B-h)+'" width="'+w+'" height="'+h+'" style="fill:'+cols[i]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x0+i*sp+w/2,B+20,labs[i],t0,15,"hv")+tt(x0+i*sp+w/2,B-h-8,fmt(vals[i]),t0+.3,13,"nm");}return o;}
var M2=[
{d:6,caps:[[0,"無機化学の第2回は、ハロゲン、貴ガス、水素です。"]],svg:title1("ハロゲンの単体と化合物 ・ 貴ガス ・ 水素")},
MS("ハロゲンの単体",["17 族のハロゲンは、価電子が 7 個で、1 価の陰イオンになりやすい元素です。単体は、二原子分子です。","フッ素 F₂ は淡黄色の気体、塩素 Cl₂ は黄緑色の気体、臭素 Br₂ は赤褐色の液体、ヨウ素 I₂ は黒紫色の固体です。","ヨウ素の固体は、加熱すると、液体にならずに気体になります。この性質を、昇華性といいます。"],function(c){var o="",i;
 o+=cd10(24,44,752,48,c[0]+.3)+tt(400,76,"F ・ Cl ・ Br ・ I : 価電子 7 個 → 1 価の陰イオン (X⁻) になりやすい",c[0]+.6,17,"hv");
 o+=mJar(50,116,100,120,"#E9E36A",c[1],"F₂","淡黄色 気体",6)+mJar(210,116,100,120,"#B2D63F",c[1]+.6,"Cl₂","黄緑色 気体",6);
 o+=G(c[1]+1.2,'<rect x="390" y="116" width="100" height="120" rx="6" style="fill:#B5502A;fill-opacity:.18;stroke:var(--ink);stroke-width:2.6"/><rect x="391.5" y="206" width="97" height="28.5" style="fill:#8E2F18;fill-opacity:.85"/>')+tt(440,258,"Br₂",c[1]+1.5,16,"hv")+tt(440,278,"赤褐色 液体",c[1]+1.7,13,"nm");
 for(i=0;i<4;i++)o+=bnc(392,118,488,200,4,"#B5502A",c[1]+1.4,30+i*9,26+i*7,410+i*20,130+i*14);
 o+=G(c[1]+1.8,'<rect x="570" y="116" width="100" height="120" rx="6" style="fill:#7A4AA8;fill-opacity:.08;stroke:var(--ink);stroke-width:2.6"/>');
 for(i=0;i<4;i++)o+=G(c[1]+2+i*.1,'<polygon points="'+(586+i*20)+',230 '+(596+i*20)+',214 '+(612+i*20)+',214 '+(602+i*20)+',230" style="fill:#2B1A3F;stroke:var(--ink);stroke-width:1"/>');
 o+=tt(620,258,"I₂",c[1]+2.2,16,"hv")+tt(620,278,"黒紫色 固体",c[1]+2.4,13,"nm");
 for(i=0;i<5;i++)o+=G(c[2]+i*.35,'<circle class="mv" style="--d:'+(c[2]+i*.35)+'s;--dur:2.4s;--mx:'+((i%2?8:-8))+'px;--my:-70px" cx="'+(600+i*16)+'" cy="208" r="6" fill="#7A4AA8" fill-opacity=".6"/>');
 o+=pill13(560,292,230,"昇華性: 固体 → 気体",c[2]+.6,14,OR13);return o;}),
MS("酸化力と置換反応",["ハロゲンの単体は、相手から電子を奪う、酸化力が強い物質です。その強さは、F₂ > Cl₂ > Br₂ > I₂ の順です。","臭化カリウム水溶液に塩素を通すと、塩素が臭化物イオンを酸化して、臭素が遊離します。水溶液は、赤褐色になります。","2KBr + Cl₂ → 2KCl + Br₂ です。反対に、ヨウ素を臭化カリウム水溶液に加えても、反応は起こりません。"],function(c){var o="",V=[4,3,2,1],L=["F₂","Cl₂","Br₂","I₂"],i;
 o+=tt(80,62,"酸化力",c[0]+.2,16,"hv");
 for(i=0;i<4;i++)o+=G(c[0]+.4+i*.3,'<rect x="'+(50+i*72)+'" y="'+(250-V[i]*38)+'" width="56" height="'+(V[i]*38)+'" style="fill:'+["#E9E36A","#B2D63F","#B5502A","#7A4AA8"][i]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(78+i*72,272,L[i],c[0]+.4+i*.3,16,"hv");
 o+=mAr(60,90,300,90,c[0]+1.6,RD13)+tt(180,80,"強い → 弱い",c[0]+1.8,13,"nm");
 o+=mBeaker(380,110,110,100,"#E8F1F8",c[1],"KBr 水溶液",.3,14)+tt(435,94,"+ Cl₂ を通す",c[1]+.3,14,"nm")+mAr(500,160,556,160,c[1]+.8)+mBeaker(566,110,110,100,"#B5502A",c[1]+1.2,"赤褐色 (Br₂)",.3,14);
 o+=tt(570,262,"2KBr + Cl₂ → 2KCl + Br₂",c[2]+.2,15,"hv")+pill13(400,282,360,"I₂ + KBr 水溶液 → 変化なし",c[2]+1.6,15,TL13);return o;}),
MS("ハロゲン化水素",["ハロゲンと水素の化合物を、ハロゲン化水素といいます。HF、HCl、HBr、HI があります。","水溶液は、HF だけが弱酸で、HCl、HBr、HI は強酸です。塩酸は、塩化水素の水溶液です。","沸点は、HCl、HBr、HI では、分子量が大きいほど高くなります。HF だけが飛びぬけて高いのは、分子間に水素結合ができるためです。","フッ化水素酸は、ガラスの主成分の二酸化ケイ素を溶かすので、ポリエチレンの容器に入れて保存します。"],function(c){var o="";
 o+=tt(200,62,"沸点 [℃]",c[2]+.2,14,"nm")+G(c[2],'<line x1="52" y1="250" x2="420" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 o+=mBars(70,86,56,250,[19.5,-85,-67,-35],["HF","HCl","HBr","HI"],1.1,c[2]+.4,[RD13,BL13,BL13,BL13],function(v){return v>0?"+"+Math.round(v):"−"+Math.abs(Math.round(v));},100);
 o+=tt(230,150,"← 水素結合で 沸点が高い",c[2]+1.5,14,"hv")+tt(230,292,"縦軸の起点は −100 ℃",c[2]+1.8,12,"nm");
 o+=cd10(440,50,336,104,c[1])+tt(608,80,"水溶液の強さ",c[1]+.2,16,"hv")+pill13(460,96,140,"HF 弱酸",c[1]+.6,15,RD13)+pill13(612,96,150,"HCl HBr HI 強酸",c[1]+1,13,TL13)+tt(608,140,"",0,1);
 o+=cd10(440,166,336,104,c[3])+tt(608,196,"HF + SiO₂ → ガラスを溶かす",c[3]+.2,15,"hv")+tt(608,230,"ポリエチレン容器で 保存",c[3]+.6,15,"nm");
 return o;}),
MS("ハロゲン化銀",["ハロゲン化物イオンに、硝酸銀水溶液を加えると、フッ化銀 AgF 以外は、沈殿ができます。","塩化銀 AgCl は白色、臭化銀 AgBr は淡黄色、ヨウ化銀 AgI は黄色の沈殿です。AgF は、水に溶けます。","アンモニア水に対しては、AgCl は溶けますが、AgBr は少ししか溶けず、AgI は溶けません。","これらは光で分解して銀を生じる感光性があり、臭化銀は、写真のフィルムに使われます。"],function(c){var o="",E=[["AgF","#E8F1F8",null,"溶ける"],["AgCl","#E8F1F8","#F4F4F4","溶ける"],["AgBr","#E8F1F8","#EFE59A","少し溶ける"],["AgI","#E8F1F8","#E8D23A","溶けない"]];
 E.forEach(function(e,i){var x=90+i*150;o+=mTube(x,66,e[1],c[0]+i*.3,"",110,.35,e[2]?null:null);
  if(e[2])o+=mTube(x,66,e[1],c[1]+i*.2,"",110,.35,e[2]);o+=tt(x+17,206,e[0],c[1]+i*.2,17,"hv");
  o+=G(c[2]+i*.3,'<rect x="'+(x-32)+'" y="224" width="98" height="28" rx="14" style="fill:'+(i<2?TL13:i===2?OR13:RD13)+';fill-opacity:.18"/>')+tt(x+17,244,i===0?"水に溶ける":e[3],c[2]+i*.3,14,"hv");});
 o+=tt(400,276,"NH₃ 水 に対する 溶けやすさ",c[2]+1.4,14,"nm")+pill13(250,286,300,"感光性: 光で分解 → 銀 (写真フィルム)",c[3],14,OR13);return o;}),
MS("塩素の性質",["塩素は、水に少し溶けて、一部が水と反応します。Cl₂ + H₂O ⇌ HCl + HClO です。","生じる次亜塩素酸 HClO は、強い酸化力をもち、殺菌や漂白に使われます。水道水の消毒や、漂白剤に利用されます。"],function(c){var o="";
 o+=mBeaker(40,90,120,130,"#B2D63F",c[0],"塩素水",.3,16);
 o+=mAr(176,155,240,155,c[0]+1)+cd10(250,70,300,64,c[0]+1.4)+tt(400,110,"Cl₂ + H₂O ⇌ HCl + HClO",c[0]+1.6,20,"hv")+tt(400,128,"",0,1);
 o+=mCard(250,152,300,60,c[1],"HClO (次亜塩素酸)","強い酸化力",RD13);
 o+=pill13(580,86,180,"殺菌 (水道水の消毒)",c[1]+1,14,TL13)+pill13(580,126,180,"漂白 (漂白剤)",c[1]+1.6,14,OR13);return o;}),
MS("貴ガス",["18 族の貴ガスは、ヘリウム He、ネオン Ne、アルゴン Ar、クリプトン Kr、キセノン Xe などです。","最外殻電子の配置が安定で、ほとんど化合物をつくらず、1 個の原子で、分子としてふるまいます。価電子の数は 0 です。","沸点は非常に低く、He は −269 ℃ です。空気中には、アルゴンが約 0.93 % ふくまれます。","ヘリウムは気球、ネオンはネオンサイン、アルゴンは電球や溶接の保護ガスに使われます。"],function(c){var o="",i;
 o+=G(c[0]+.3,'<rect x="30" y="56" width="320" height="200" rx="8" class="card"/>');
 [["He","#E8C6F2"],["Ne","#F2A07A"],["Ar","#A9B7F2"],["Kr","#9ED8C8"],["Xe","#E8D88A"]].forEach(function(e,i){o+=bncG(36,62,344,250,13,c[0]+.5+i*.2,50+i*9,38+i*8,60+i*55,90+(i%3)*50,'<circle r="13" style="fill:'+e[1]+';stroke:var(--ink);stroke-width:1.4"/><text text-anchor="middle" y="4" style="font-size:11px;font-weight:700;fill:#222">'+e[0]+'</text>');});
 o+=tt(190,276,"1 原子で 安定 (単原子分子)",c[1],15,"hv");
 o+=tt(580,62,"沸点 [℃]",c[2]+.2,14,"nm")+G(c[2],'<line x1="396" y1="250" x2="776" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 o+=mBars(414,70,46,250,[-269,-246,-186,-153,-108],["He","Ne","Ar","Kr","Xe"],.55,c[2]+.4,["#C8A0E0","#E88B64","#7F95E8","#6CC0AC","#D4C060"],function(v){return "−"+Math.abs(v);},280);
 o+=pill13(396,284,380,"He 気球 ・ Ne ネオンサイン ・ Ar 電球 溶接",c[3],13,OR13);return o;}),
MS("水素",["水素 H₂ は、すべての気体の中で最も軽い、無色無臭の気体です。","亜鉛などに希硫酸を加えると、水素が発生します。Zn + H₂SO₄ → ZnSO₄ + H₂ です。","水素は、燃えて水になります。2H₂ + O₂ → 2H₂O です。空気と混ざった水素に点火すると、爆発的に燃えます。"],function(c){var o="",i;
 o+=mTube(80,70,"#E8F1F8",c[1]-.5,"希硫酸",160,.3)+G(c[1]-.2,'<polygon points="88,196 98,190 108,196 104,206 92,206" style="fill:#9AA3AD;stroke:var(--ink);stroke-width:1.4"/>')+tt(98,270,"+ Zn",c[1],14,"nm");
 for(i=0;i<7;i++)o+=G(c[1]+i*.35,'<circle class="mv" style="--d:'+(c[1]+i*.35)+'s;--dur:2.6s;--mx:'+((i%3-1)*5)+'px;--my:-90px" cx="'+(90+(i*9)%20)+'" cy="196" r="4.5" fill="#fff" fill-opacity=".8" stroke="var(--ink)" stroke-width="1"/>');
 o+=tt(98,56,"H₂",c[0]+.4,20,"hv");
 o+=cd10(180,64,596,70,c[1]+.5)+tt(478,106,"Zn + H₂SO₄ → ZnSO₄ + H₂↑",c[1]+.8,22,"hv");
 o+=cd10(180,152,596,70,c[2])+tt(478,194,"2H₂ + O₂ → 2H₂O (燃焼)",c[2]+.3,22,"hv");
 o+=pill13(300,242,360,"最も軽い 気体 (密度 最小)",c[0]+1,16,TL13);return o;})
];
askAdd(M2,ask({ans:"赤褐色",q:"臭化カリウム水溶液に塩素を通すと、水溶液は何色になるか。",cap:"臭化カリウム水溶液に、塩素を通しました。水溶液は、何色になるでしょうか。",
 ac:"答えは、赤褐色です。塩素が臭化物イオンを酸化して、赤褐色の臭素が遊離します。2KBr + Cl₂ → 2KCl + Br₂ です。",
 figQ:function(r){return ko(r,mBeaker(100,130,110,100,"#E8F1F8",1,"KBr 水溶液",.3,14)+tt(155,114,"+ Cl₂ を通す",2,16,"hv")+tt(500,190,"何色に なる?",3,26,"hv"));},
 figA:function(r){return mBeaker(100,130,110,100,"#B5502A",r,"Br₂ が 遊離",.3,14)+tt(450,200,"2KBr + Cl₂ → 2KCl + Br₂",r+.6,22,"hv")+tt(450,250,"赤褐色",r+1.4,26,"hv");}}),8);
M2.push(MS("まとめ",["第 2 回のまとめです。","ハロゲンは、F₂ から I₂ の順に、酸化力が弱くなります。酸化力の強いハロゲンが、弱いハロゲンのイオンを酸化します。","HF だけが弱酸で、沸点が高く、AgF 以外のハロゲン化銀は沈殿します。","貴ガスは、ほとんど化合物をつくらない単原子分子です。水素は、最も軽い気体です。"],function(c){var o="",R=[["酸化力","F₂ > Cl₂ > Br₂ > I₂",c[1]],["ハロゲン化水素","HF のみ 弱酸 ・ 沸点が高い (水素結合)",c[2]],["ハロゲン化銀","AgCl 白 ・ AgBr 淡黄 ・ AgI 黄 ・ AgF 可溶",c[2]+1.4],["貴ガス・水素","単原子分子 ・ 水素は最も軽い",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));

KW_M[1]=[
 ["周期表の区分",1,"金属・非金属、ハロゲン(17 族)、貴ガス(18 族)、アルカリ金属(1 族)、アルカリ土類金属(2 族)、遷移元素(3〜11 族)。"],
 ["金属と非金属の単体",2,"金属は金属結合で電気・熱をよく通す。非金属は分子が多く電気を通さない(黒鉛は例外)。"],
 ["典型元素と遷移元素",3,"典型元素: 1・2 族と 12〜18 族。遷移元素: 3〜11 族で有色のイオンが多い。"],
 ["気体の色",4,"F₂ 淡黄、Cl₂ 黄緑、O₃ 淡青、NO₂ 赤褐、I₂ 蒸気 紫。多くの気体は無色。"],
 ["無機化学の学び方",5,"単体・化合物・反応・検出の 4 つの視点で整理する。"],
 ["問いかけ",6,"無色のイオンは Zn²⁺。Cu²⁺ 青、Fe³⁺ 黄褐、MnO₄⁻ 赤紫。"]
];
KW_M[2]=[
 ["ハロゲンの単体",1,"F₂ 淡黄色気体、Cl₂ 黄緑色気体、Br₂ 赤褐色液体、I₂ 黒紫色固体(昇華性)。"],
 ["酸化力と置換反応",2,"酸化力 F₂ > Cl₂ > Br₂ > I₂。2KBr + Cl₂ → 2KCl + Br₂。"],
 ["ハロゲン化水素",3,"HF だけ弱酸で沸点が高い(水素結合)。HF はガラスを溶かす。"],
 ["ハロゲン化銀",4,"AgCl 白、AgBr 淡黄、AgI 黄。AgF は可溶。感光性がある。"],
 ["塩素の性質",5,"Cl₂ + H₂O ⇌ HCl + HClO。HClO は殺菌・漂白に使う。"],
 ["貴ガス",6,"単原子分子で化合物をつくりにくい。沸点が非常に低い。"],
 ["水素",7,"最も軽い気体。Zn + H₂SO₄ → ZnSO₄ + H₂。燃えて水になる。"],
 ["問いかけ",8,"赤褐色(臭素の遊離)。2KBr + Cl₂ → 2KCl + Br₂。"]
];

BOOKS[2].vid={1:M1,2:M2};

/* ========== 無機化学 第6回 気体の発生と捕集 ========== */
function mFlame(x,y,t,s){s=s||1;return G(t,'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0 C-14 -10 -14 -30 0 -52 C4 -36 16 -30 12 -12 C10 -4 6 0 0 0 Z" style="fill:#F28C28"/><path d="M0 0 C-7 -6 -7 -16 0 -28 C3 -18 9 -14 6 -6 C5 -2 3 0 0 0 Z" style="fill:#F7D23A"/></g>');}
function mStroke(d,t,w){return G(t,'<path d="'+d+'" style="fill:none;stroke:var(--ink);stroke-width:'+(w||2.6)+';stroke-linecap:round;stroke-linejoin:round"/>');}
/* 発生装置: kind A=固体の加熱 B=常温で固体+液体 C=加熱をともなう液体+固体 */
function mApp(kind,x,y,t){var o="";
 if(kind==="A"){o+=G(t,'<g transform="translate('+x+' '+y+') rotate(-12)"><rect x="-10" y="-13" width="64" height="26" style="fill:#F4F0E6;fill-opacity:.7"/><path d="M-62 -14 H44 A14 14 0 0 1 44 14 H-62" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><rect x="-56" y="-9" width="14" height="18" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/></g>');
  o+=mStroke('M'+(x-52)+' '+(y+14)+' L'+(x-84)+' '+(y+12)+' V'+(y+58),t)+mFlame(x+20,y+66,t+.3,.9)+G(t,'<rect x="'+(x+8)+'" y="'+(y+72)+'" width="26" height="12" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');}
 else{o+=G(t,'<path d="M'+(x-12)+' '+(y-14)+' V'+(y-34)+' H'+(x+12)+' V'+(y-14)+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><circle cx="'+x+'" cy="'+y+'" r="30" style="fill:#E8F1F8;fill-opacity:.25;stroke:var(--ink);stroke-width:2.6"/><path d="M'+(x-27)+' '+(y+8)+' Q'+x+' '+(y+2)+' '+(x+27)+' '+(y+8)+' A30 30 0 0 1 '+(x-27)+' '+(y+8)+' Z" style="fill:#6FA8D8;fill-opacity:.55"/><rect x="'+(x-14)+'" y="'+(y-40)+'" width="28" height="8" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');
  o+=mStroke('M'+(x-6)+' '+(y-66)+' L'+(x-16)+' '+(y-100)+' H'+(x+16)+' L'+(x+6)+' '+(y-66)+' V'+(y-36),t)+G(t,'<rect x="'+(x-3)+'" y="'+(y-62)+'" width="6" height="22" style="fill:#6FA8D8;fill-opacity:.7"/>');
  o+=mStroke('M'+(x+8)+' '+(y-36)+' V'+(y-52)+' H'+(x+60)+' V'+(y+20),t);
  if(kind==="C")o+=mFlame(x,y+64,t+.3,.9)+G(t,'<rect x="'+(x-13)+'" y="'+(y+70)+'" width="26" height="12" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>');}
 return o;}
var M6=[
{d:6,caps:[[0,"無機化学の第6回は、気体の発生と捕集です。"]],svg:title1("発生装置 ・ 捕集法 ・ 乾燥剤 ・ 気体のつくり方")},
MS("気体の発生装置",["気体の発生装置は、反応物の状態と、加熱するかどうかで選びます。","固体どうしを加熱する場合は、水が生じて試験管の底にたまらないように、試験管の口を、少し下げます。","固体に液体を加える場合は、常温で反応させます。液体を加える場合は、加熱するかどうかを、反応ごとに確かめます。"],function(c){var o="";
 for(var i=0;i<3;i++)o+=cd10(24+i*254,44,244,262,c[0]+.3+i*.2);
 o+=mApp("A",146,136,c[1])+mApp("B",400,176,c[2])+mApp("C",654,176,c[2]+1);
 o+=tt(146,64,"固体の加熱",c[1]+.2,16,"hv")+tt(400,64,"固体 + 液体",c[2]+.2,16,"hv")+tt(654,64,"加熱をともなう",c[2]+1.2,16,"hv");
 o+=tt(146,280,"NH₄Cl + Ca(OH)₂ → NH₃",c[1]+.6,13,"nm")+tt(146,300,"口を下げる",c[1]+.8,13,"hv");
 o+=tt(400,280,"Zn + H₂SO₄ → H₂",c[2]+.6,13,"nm")+tt(400,300,"CaCO₃ + HCl → CO₂",c[2]+.8,13,"nm");
 o+=tt(654,280,"MnO₂ + HCl → Cl₂",c[2]+1.6,13,"nm")+tt(654,300,"Cu + 濃H₂SO₄ → SO₂",c[2]+1.8,13,"nm");return o;}),
MS("気体の捕集法",["水に溶けにくい気体は、水上置換で集めます。","水に溶けやすく、空気より軽い気体は、上方置換で集めます。","水に溶けやすく、空気より重い気体は、下方置換で集めます。"],function(c){var o="",i,cx;
 for(i=0;i<3;i++)o+=cd10(24+i*254,44,244,230,c[0]+.3+i*.2);
 cx=146;o+=G(c[0]+.6,'<rect x="'+(cx-50)+'" y="170" width="100" height="40" style="fill:#6FA8D8;fill-opacity:.55"/><path d="M'+(cx-50)+' 140 V210 H'+(cx+50)+' V140" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><path d="M'+(cx-14)+' 100 V196 H'+(cx+14)+' V100 Z" style="fill:#fff;fill-opacity:.3;stroke:var(--ink);stroke-width:2.4"/><rect x="'+(cx-12)+'" y="100" width="24" height="64" style="fill:#fff;fill-opacity:.55"/>')+mStroke('M'+(cx-92)+' 120 V204 H'+(cx-4)+' V184',c[0]+.8);
 for(i=0;i<4;i++)o+=G(c[0]+1+i*.4,'<circle class="mv" style="--d:'+(c[0]+1+i*.4)+'s;--dur:1.6s;--mx:0px;--my:-18px" cx="'+(cx-4+(i%2)*6)+'" cy="186" r="3.4" fill="#fff" fill-opacity=".8"/>');
 cx=400;o+=G(c[1]+.6,'<path d="M'+(cx-26)+' 200 V92 H'+(cx+26)+' V200" style="fill:#fff;fill-opacity:.25;stroke:var(--ink);stroke-width:2.6"/>')+mStroke('M'+(cx-92)+' 220 H'+cx+' V128',c[1]+.8);
 for(i=0;i<4;i++)o+=bnc(cx-23,95,cx+23,190,4,"#9CCBEA",c[1]+1,24+i*7,30+i*5,cx-10+i*8,110+i*14);
 o+=tt(cx,84,"↑ 軽い",c[1]+1,13,"hv");
 cx=654;o+=G(c[2]+.6,'<path d="M'+(cx-26)+' 100 V208 H'+(cx+26)+' V100" style="fill:#fff;fill-opacity:.25;stroke:var(--ink);stroke-width:2.6"/>')+mStroke('M'+(cx-92)+' 88 H'+cx+' V196',c[2]+.8);
 for(i=0;i<4;i++)o+=bnc(cx-23,150,cx+23,205,4,"#B2D63F",c[2]+1,24+i*7,20+i*5,cx-10+i*8,170+i*6);
 
 o+=tt(146,244,"水上置換",c[0]+.6,16,"hv")+tt(146,266,"水に溶けにくい",c[0]+.8,13,"nm")+tt(400,244,"上方置換",c[1]+.6,16,"hv")+tt(400,266,"水に溶けやすく 空気より軽い",c[1]+.8,12,"nm")+tt(654,244,"下方置換",c[2]+.6,16,"hv")+tt(654,266,"水に溶けやすく 空気より重い",c[2]+.8,12,"nm");
 o+=tt(146,64,"H₂ ・ O₂ ・ N₂ ・ NO",c[0]+.4,13,"nm")+tt(400,64,"NH₃ (H₂ も可)",c[1]+.4,13,"nm")+tt(654,64,"Cl₂ ・ HCl ・ SO₂ ・ CO₂ ・ H₂S ・ NO₂",c[2]+.4,12,"nm");return o;}),
MS("気体の軽さと重さ",["空気の平均分子量は、約 29 です。これより分子量が小さい気体は、空気より軽く、大きい気体は、空気より重くなります。","アンモニア NH₃ だけが、水に溶けやすく、空気より軽い気体です。塩化水素、硫化水素、二酸化炭素、二酸化窒素、二酸化硫黄、塩素は、空気より重い気体です。"],function(c){var o="",D=[["H₂",2,"#6FBF8E"],["N₂",28,"#6FBF8E"],["CO",28,"#6FBF8E"],["NO",30,"#6FBF8E"],["O₂",32,"#6FBF8E"],["NH₃",17,"#6FA8D8"],["H₂S",34,"#E8793B"],["HCl",36.5,"#E8793B"],["CO₂",44,"#E8793B"],["NO₂",46,"#E8793B"],["SO₂",64,"#E8793B"],["Cl₂",71,"#E8793B"]],i;
 o+=G(c[0],'<line x1="40" y1="250" x2="770" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 for(i=0;i<D.length;i++){var h=D[i][1]*2.2,x=48+i*60;o+=G(c[0]+.3+i*.1,'<rect x="'+x+'" y="'+(250-h)+'" width="44" height="'+h+'" style="fill:'+D[i][2]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x+22,270,D[i][0],c[0]+.3+i*.1,14,"hv")+tt(x+22,244-h,String(D[i][1]),c[0]+.5+i*.1,11,"nm");}
 o+=G(c[0]+1.2,'<line x1="40" y1="'+(250-29*2.2)+'" x2="770" y2="'+(250-29*2.2)+'" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:7 5"/>')+tt(48,150,"赤い破線: 空気 (平均分子量 約 29)",c[0]+1.4,14,"hv","start");
 o+=tt(100,68,"",0,1)+pill13(40,52,230,"緑: 水上置換 (水に溶けにくい)",c[1],13,TL13)+pill13(290,52,200,"青: 上方置換",c[1]+.4,13,BL13)+pill13(510,52,250,"橙: 下方置換 (空気より重い)",c[1]+.8,13,OR13);return o;}),
MS("乾燥剤",["気体を乾燥させる乾燥剤は、気体の性質に合わせて選びます。酸性の気体には、塩基性の乾燥剤は使えません。","濃硫酸は、酸性と中性の気体に使えますが、塩基性のアンモニアには使えません。硫化水素も、濃硫酸に酸化されるので、使えません。","ソーダ石灰は、塩基性と中性の気体に使えます。塩化カルシウムは、アンモニアには使えません。"],function(c){var o="",R=[["濃硫酸 (酸性)",["○","○","×"],c[1]],["十酸化四リン (酸性)",["○","○","×"],c[1]+1.6],["塩化カルシウム (中性)",["○","○","×"],c[2]],["ソーダ石灰 (塩基性)",["×","○","○"],c[2]+1.2]],H=["酸性の気体","中性の気体","塩基性の気体"],i,j;
 for(j=0;j<3;j++)o+=tt(450+j*110,70,H[j],c[0]+.3+j*.2,14,"hv");
 o+=tt(450,88,"CO₂ SO₂ HCl Cl₂",c[0]+.6,10,"nm")+tt(560,88,"H₂ O₂ N₂ CO NO",c[0]+.8,10,"nm")+tt(670,88,"NH₃",c[0]+1,10,"nm");
 R.forEach(function(r,i){var y=100+i*40;o+=cardR(24,y,752,34,r[2])+tt(40,y+23,r[0],r[2]+.2,15,"hv","start");r[1].forEach(function(m,j){o+=tt(450+j*110,y+25,m,r[2]+.3+j*.15,22,"hv");});});
 o+=pill13(160,268,480,"濃硫酸は H₂S にも使えない (H₂S が酸化される)",c[1]+1,14,OR13);return o;}),
MS("気体のつくり方のまとめ",["おもな気体のつくり方を、反応式と一緒に整理しましょう。"],function(c){var o="",R=[["H₂","Zn + H₂SO₄ → ZnSO₄ + H₂","水上"],["O₂","2H₂O₂ → 2H₂O + O₂ (MnO₂)","水上"],["CO₂","CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂","下方"],["H₂S","FeS + H₂SO₄ → FeSO₄ + H₂S","下方"],["NH₃","2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O","上方"],["Cl₂","MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂","下方"],["HCl","NaCl + H₂SO₄ → NaHSO₄ + HCl","下方"],["SO₂","Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O","下方"]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=44+Math.floor(i/2)*58;o+=cardR(x,y,376,50,c[0]+.3+i*.4)+tt(x+16,y+32,r[0],c[0]+.4+i*.4,19,"hv","start")+tt(x+66,y+30,r[1],c[0]+.5+i*.4,11,"nm","start")+tt(x+356,y+44,r[2]+"置換",c[0]+.6+i*.4,10,"hv","end");});return o;}),
MS("塩素の発生と精製",["塩素は、酸化マンガン(Ⅳ)に濃塩酸を加えて、加熱して発生させます。MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ です。","発生した気体には、塩化水素と水蒸気が混ざっています。まず、水に通して、水に溶けやすい塩化水素を取り除きます。","次に、濃硫酸に通して、水蒸気を取り除きます。順序を逆にすると、水蒸気が再び混ざってしまいます。最後に、塩素は空気より重いので、下方置換で集めます。"],function(c){var o="";
 o+=mApp("C",90,168,c[0])+tt(90,276,"MnO₂ + 濃塩酸",c[0]+.4,14,"hv")+tt(90,298,"(加熱)",c[0]+.6,13,"nm");
 o+=mStroke('M150 116 V84 H266 V216',c[1]-.4);
 o+=mBeaker(240,176,64,74,"#6FA8D8",c[1],"",.3,13)+tt(272,274,"水",c[1]+.2,15,"hv")+tt(272,296,"HCl を除く",c[1]+.4,13,"nm");
 o+=mStroke('M290 176 V84 H384 V216',c[2]-.4);
 o+=mBeaker(358,176,64,74,"#E8D8A0",c[2],"",.3,13)+tt(390,274,"濃硫酸",c[2]+.2,15,"hv")+tt(390,296,"水蒸気を除く",c[2]+.4,13,"nm");
 o+=mStroke('M408 176 V84 H520 V232',c[2]+.8);
 o+=G(c[2]+1.4,'<path d="M494 140 V252 H546 V140" style="fill:#B2D63F;fill-opacity:.3;stroke:var(--ink);stroke-width:2.6"/>');
 for(var i=0;i<5;i++)o+=bnc(497,196,543,249,4,"#B2D63F",c[2]+1.6,24+i*6,18+i*4,505+i*8,220+i*4);
 o+=tt(520,274,"下方置換",c[2]+1.6,15,"hv")+tt(520,296,"Cl₂ (空気より重い)",c[2]+1.8,13,"nm");
 o+=pill13(580,100,190,"水 → 濃硫酸 の順",c[2]+.6,15,RD13);return o;})
];
askAdd(M6,ask({ans:"ソーダ石灰",q:"アンモニアの乾燥に使える乾燥剤はどれか。|濃硫酸 ・ 塩化カルシウム ・ 十酸化四リン ・ ソーダ石灰",cap:"アンモニアを乾燥させるのに使える乾燥剤は、どれでしょうか。濃硫酸、塩化カルシウム、十酸化四リン、ソーダ石灰です。",
 ac:"答えは、ソーダ石灰です。アンモニアは塩基性の気体なので、酸性の乾燥剤の濃硫酸や十酸化四リンとは反応します。塩化カルシウムも、アンモニアと結びつくので、使えません。",
 figQ:function(r){return ko(r,tt(40,160,"濃硫酸 ・ 塩化カルシウム",1,26,"hv","start")+tt(40,204,"十酸化四リン ・ ソーダ石灰",1.6,26,"hv","start")+tt(40,252,"NH₃ の乾燥に 使えるのは?",2.4,20,"nm","start"));},
 figA:function(r){return tt(40,150,"NH₃ は 塩基性の気体",r,24,"hv","start")+tt(40,196,"酸性の乾燥剤 (濃硫酸・P₄O₁₀) × ・ CaCl₂ × ",r+1,22,"nm","start")+tt(40,246,"→ ソーダ石灰 (塩基性)",r+2,26,"hv","start");}}),7);
M6.push(MS("まとめ",["第 6 回のまとめです。","捕集法は、水に溶けにくい気体は水上置換、水に溶けやすい気体は、空気より軽ければ上方置換、重ければ下方置換です。","乾燥剤は、気体の性質に合わせて選びます。アンモニアには、ソーダ石灰を使います。","塩素は、水、濃硫酸の順に通して精製し、下方置換で集めます。"],function(c){var o="",R=[["発生装置","固体の加熱 ・ 固体 + 液体 ・ 加熱をともなう",c[1]],["捕集法","水上 ・ 上方 (NH₃) ・ 下方 (空気より重い)",c[1]+1.6],["乾燥剤","酸性: 濃H₂SO₄ ・ 塩基性: ソーダ石灰",c[2]],["塩素","水 → 濃硫酸 → 下方置換",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));

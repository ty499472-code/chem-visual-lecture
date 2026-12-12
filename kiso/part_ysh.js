/* ========== 有機化学の資料(章の「この章を再生」の下) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
/* 構造式の部品: A=[[記号,x,y],...] B=[[i,j,重なり],...]。C はすべて書く */
function YS(A,B,col){var o="";
 B.forEach(function(b){var p=A[b[0]],q=A[b[1]],dx=q[1]-p[1],dy=q[2]-p[2],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,sh=function(a){return a[0].length>1?13:9;},x1=p[1]+ux*sh(p),y1=p[2]+uy*sh(p),x2=q[1]-ux*sh(q),y2=q[2]-uy*sh(q),n=b[2]||1,k;
  for(k=0;k<n;k++){var off=(k-(n-1)/2)*4.2;o+='<line x1="'+(x1-uy*off).toFixed(1)+'" y1="'+(y1+ux*off).toFixed(1)+'" x2="'+(x2-uy*off).toFixed(1)+'" y2="'+(y2+ux*off).toFixed(1)+'" stroke="currentColor" stroke-width="1.7"/>';}});
 A.forEach(function(a,i){var hi=a[3];o+='<text x="'+a[1]+'" y="'+(a[2]+5)+'" font-size="15" text-anchor="middle" font-weight="700" fill="'+(hi?col:"currentColor")+'">'+a[0]+'</text>';});
 return o;}
function card(x,y,w,h,col,t,sub,body){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+col+'" fill-opacity=".09" stroke="'+col+'" stroke-width="1.6"/>'+tx(x+w/2,y+20,t,13,0,col,1)+body+(sub?tx(x+w/2,y+h-10,sub,11):"");}

/* ---------- 1 官能基まとめ ---------- */
var FG=[["ヒドロキシ基","#D0453A","アルコール・フェノール",[["R",0,0],["O",34,0,1],["H",64,0,1]],[[0,1],[1,2]]],
 ["エーテル結合","#E8793B","エーテル",[["R",0,0],["O",34,0,1],["R'",68,0]],[[0,1],[1,2]]],
 ["ホルミル基","#C9A227","アルデヒド",[["R",0,0],["C",34,0,1],["O",34,-30,1],["H",68,0,1]],[[0,1],[1,2,2],[1,3]]],
 ["カルボニル基","#8A6FD0","ケトン",[["R",0,0],["C",34,0,1],["O",34,-30,1],["R'",68,0]],[[0,1],[1,2,2],[1,3]]],
 ["カルボキシ基","#3FA57A","カルボン酸",[["R",0,0],["C",34,0,1],["O",34,-30,1],["O",68,0,1],["H",98,0,1]],[[0,1],[1,2,2],[1,3],[3,4]]],
 ["エステル結合","#2AA198","エステル",[["R",0,0],["C",34,0,1],["O",34,-30,1],["O",68,0,1],["R'",102,0]],[[0,1],[1,2,2],[1,3],[3,4]]],
 ["ニトロ基","#B03060","ニトロ化合物",[["R",0,0],["N",34,0,1],["O",64,-18,1],["O",64,18,1]],[[0,1],[1,2,2],[1,3]]],
 ["アミノ基","#3F7FD0","アミン",[["R",0,0],["N",34,0,1],["H",64,-14,1],["H",64,14,1]],[[0,1],[1,2],[1,3]]],
 ["アミド結合","#6D5BD0","アミド",[["R",0,0],["C",34,0,1],["O",34,-30,1],["N",68,0,1],["H",68,30,1],["R'",102,0]],[[0,1],[1,2,2],[1,3],[3,4],[3,5]]],
 ["スルホ基","#5A6B7A","スルホン酸",[["R",0,0],["S",34,0,1],["O",34,-30,1],["O",34,30,1],["O",68,0,1],["H",98,0,1]],[[0,1],[1,2,2],[1,3,2],[1,4],[4,5]]]];
var fgFig=(function(){var s="";FG.forEach(function(f,i){var x=10+(i%5)*142,y=8+Math.floor(i/5)*150,A=f[3].map(function(a){return [a[0],x+22+a[1],y+78+a[2],a[3]];});s+=card(x,y,134,142,f[1],f[0],f[2],YS(A,f[4],f[1]));});return SF(720,308,s);})();
var fgTab=SHT2("#C9A227",{},["官能基","化合物の分類","例","見分け方・性質"],[
 ["ヒドロキシ基 −OH","アルコール","CH₃−CH₂−OH(エタノール)","Na と反応して H₂。中性"],
 ["ヒドロキシ基 −OH(ベンゼン環に直結)","フェノール類","C₆H₅−OH(フェノール)","FeCl₃ で青紫〜赤紫。弱い酸性"],
 ["エーテル結合 −O−","エーテル","CH₃−CH₂−O−CH₂−CH₃(ジエチルエーテル)","Na と反応しない"],
 ["ホルミル基 −CHO","アルデヒド","CH₃−CHO(アセトアルデヒド)","還元性: 銀鏡反応・フェーリング液の還元"],
 ["カルボニル基 >C=O","ケトン","CH₃−CO−CH₃(アセトン)","還元性なし。CH₃−CO− はヨードホルム反応"],
 ["カルボキシ基 −COOH","カルボン酸","CH₃−COOH(酢酸)","酸性。NaHCO₃ で CO₂ が出る"],
 ["エステル結合 −COO−","エステル","CH₃−COO−CH₂−CH₃(酢酸エチル)","水に溶けにくく芳香。NaOH でけん化"],
 ["ニトロ基 −NO₂","ニトロ化合物","C₆H₅−NO₂(ニトロベンゼン)","中性。還元するとアミノ基に"],
 ["アミノ基 −NH₂","アミン","C₆H₅−NH₂(アニリン)","塩基性。塩酸に溶ける"],
 ["アミド結合 −NH−CO−","アミド","C₆H₅−NH−CO−CH₃(アセトアニリド)","加水分解でアミンとカルボン酸に"],
 ["スルホ基 −SO₃H","スルホン酸","C₆H₅−SO₃H(ベンゼンスルホン酸)","強い酸性"]],["yn","ya","yn","yn","yn","ya2","yn","yn","yb","yn","ya3"]);
var fgLeg='<style>.shtb tr.yn>*{background:rgba(63,165,122,.13)!important}.shtb tr.ya>*{background:rgba(232,90,140,.12)!important}.shtb tr.ya2>*{background:rgba(232,90,140,.24)!important}.shtb tr.ya3>*{background:rgba(232,90,140,.4)!important}.shtb tr.yb>*{background:rgba(63,127,208,.26)!important}.ylg{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin:0 4px 0 12px}</style><p class="shn" style="margin:0 0 6px">水溶液の性質:<span class="ylg" style="background:rgba(63,165,122,.35)"></span>中性<span class="ylg" style="background:linear-gradient(90deg,rgba(232,90,140,.2),rgba(232,90,140,.6))"></span>酸性(濃いほど強い)<span class="ylg" style="background:rgba(63,127,208,.45)"></span>塩基性</p>';

/* ---------- 2 元素分析の方法 ---------- */
var eaFig=(function(){var s='<defs><linearGradient id="eaGl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".25" stop-color="#EAF3FA"/><stop offset=".7" stop-color="#D3E3F0"/><stop offset="1" stop-color="#B9CFE2"/></linearGradient><linearGradient id="eaRb" x1="0" x2="1"><stop offset="0" stop-color="#6E4A2E"/><stop offset=".45" stop-color="#A9754A"/><stop offset="1" stop-color="#5C3C24"/></linearGradient><linearGradient id="eaMt" x1="0" x2="1"><stop offset="0" stop-color="#5E6976"/><stop offset=".35" stop-color="#D5DCE3"/><stop offset=".65" stop-color="#9AA6B2"/><stop offset="1" stop-color="#4A535E"/></linearGradient><radialGradient id="eaBl" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>',k;
 s+=tx(360,18,"試料を完全に燃やし、できた H₂O と CO₂ を順に吸収させて、管の質量の増加をはかる",13,0,0,1);
 /* 乾燥した O₂ を送る */
 s+='<path d="M8 96 H44" stroke="#3F7FD0" stroke-width="3" marker-end="url(#shar)"/>'+tx(8,122,"乾燥した O₂",12,"start","#3F7FD0",1);
 /* 燃焼管(石英ガラス) */
 s+='<rect x="52" y="80" width="300" height="32" rx="6" fill="url(#eaGl)" stroke="#7F98AD" stroke-width="1.8"/>';
 /* 白金ボートと試料 */
 s+='<path d="M80 103 L86 112 H118 L124 103 Z" fill="#F4F2EC" stroke="#9A9486" stroke-width="1.2"/><ellipse cx="102" cy="104" rx="15" ry="3" fill="#E8C36A"/>';
 /* 酸化銅(Ⅱ)の粒(黒) */
 for(k=0;k<52;k++){var cx=158+(k%13)*12+(Math.floor(k/13)%2?6:0),cy=88+Math.floor(k/13)*6.5+((k*7)%3);s+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="3.6" fill="#2B2B2E" stroke="#000" stroke-width=".5"/><circle cx="'+(cx-1.2).toFixed(1)+'" cy="'+(cy-1.3).toFixed(1)+'" r="1.1" fill="#fff" fill-opacity=".35"/>';}
 s+='<line x1="58" y1="85" x2="346" y2="85" stroke="#fff" stroke-width="2.2" stroke-opacity=".9"/>';
 /* ゴム栓 */
 s+='<rect x="44" y="82" width="12" height="28" rx="2" fill="url(#eaRb)"/><rect x="348" y="82" width="12" height="28" rx="2" fill="url(#eaRb)"/>';
 /* ガスバーナー 2本 */
 [102,232].forEach(function(x){s+='<path d="M'+x+' 116 C'+(x-12)+' 128 '+(x-11)+' 146 '+x+' 160 C'+(x+11)+' 146 '+(x+12)+' 128 '+x+' 116 Z" transform="rotate(180 '+x+' 138)" fill="#7FA8FF" fill-opacity=".55" stroke="#5B8CE6" stroke-opacity=".6"/><path d="M'+x+' 128 C'+(x-6)+' 136 '+(x-5)+' 146 '+x+' 154 C'+(x+5)+' 146 '+(x+6)+' 136 '+x+' 128 Z" transform="rotate(180 '+x+' 141)" fill="#2F7FE0" fill-opacity=".85"/>';
  s+='<rect x="'+(x-7)+'" y="160" width="14" height="44" fill="url(#eaMt)" stroke="#333" stroke-opacity=".5"/><rect x="'+(x-9)+'" y="186" width="18" height="7" rx="2" fill="#6B7480"/><path d="M'+(x-24)+' 214 L'+(x-17)+' 204 H'+(x+17)+' L'+(x+24)+' 214 Z" fill="url(#eaMt)" stroke="#333" stroke-opacity=".5"/>';});
 s+=tx(102,232,"試料を燃やす",11,0,"#E8793B",1)+tx(232,232,"CuO を熱する",11,0,"#E8793B",1);
 s+=tx(102,64,"試料(白金ボート)",11,0,0,1)+tx(256,64,"酸化銅(Ⅱ) CuO(燃え残りを酸化)",11,0,0,1)+'<line x1="102" y1="68" x2="102" y2="98" stroke="#888" stroke-width="1"/><line x1="256" y1="68" x2="256" y2="86" stroke="#888" stroke-width="1"/>';
 /* U字管 */
 function U(x,col,gr,lab1,lab2){var o='',p='M'+x+' 70 V168 A25 25 0 0 0 '+(x+50)+' 168 V70';
  o+='<path d="'+p+'" fill="none" stroke="#7F98AD" stroke-width="20" stroke-linecap="butt"/><path d="'+p+'" fill="none" stroke="#EEF5FA" stroke-width="16"/>';
  var pts=[],y,a;for(y=84;y<=168;y+=6){pts.push([x-3.5,y]);pts.push([x+3.5,y+3]);pts.push([x+46.5,y]);pts.push([x+53.5,y+3]);}
  for(a=0;a<=180;a+=14){var r=a*Math.PI/180;pts.push([x+25-25*Math.cos(r),168+25*Math.sin(r)]);}
  pts.forEach(function(q){o+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="3.3" fill="'+gr+'" stroke="#8A8A8A" stroke-width=".5"/>';});
  o+='<path d="M'+(x-5)+' 80 V168" stroke="#fff" stroke-width="2" stroke-opacity=".8"/><path d="M'+(x+45)+' 80 V168" stroke="#fff" stroke-width="2" stroke-opacity=".8"/>';
  o+='<rect x="'+(x-11)+'" y="58" width="22" height="16" rx="2" fill="url(#eaRb)"/><rect x="'+(x+39)+'" y="58" width="22" height="16" rx="2" fill="url(#eaRb)"/>';
  o+=tx(x+25,216,lab1,12,0,col,1)+tx(x+25,232,lab2,11);return o;}
 s+=U(392,"#C9A227","#FFFFFF","① 塩化カルシウム管","H₂O だけを吸収");
 s+=U(522,"#3FA57A","#F2EEE6","② ソーダ石灰管","CO₂ を吸収");
 /* 連結(ゴム管) */
 s+='<path d="M360 96 H372 Q380 96 380 88 V48 Q380 42 386 42 H386 Q392 42 392 48 V58" fill="none" stroke="#3A3A3A" stroke-width="6" stroke-linejoin="round"/>';
 s+='<path d="M442 58 V48 Q442 42 448 42 H516 Q522 42 522 48 V58" fill="none" stroke="#3A3A3A" stroke-width="6"/>';
 s+='<path d="M572 58 V48 Q572 42 578 42 H640" fill="none" stroke="#3A3A3A" stroke-width="6"/><path d="M644 42 H690" stroke="#555" stroke-width="2.4" marker-end="url(#shar)"/>'+tx(690,30,"外へ",11,"end");
 s+=tx(360,256,"順番が逆だと、ソーダ石灰が H₂O と CO₂ の両方を吸収してしまい、分けてはかれない",13,0,"#D0453A",1);
 return SF(720,266,s);})();
var eaHow='<h4 style="--c:#3F7FD0">計算の流れ(例: 試料 4.6 mg → CO₂ 8.8 mg、H₂O 5.4 mg)</h4>'+SHT2("#3F7FD0",{},["手順","考え方","例"],[
 ["① C の質量","CO₂ の質量 × "+FR("12","44"),"8.8 × "+FR("12","44")+" = 2.4 mg"],
 ["② H の質量","H₂O の質量 × "+FR("2","18"),"5.4 × "+FR("2","18")+" = 0.6 mg"],
 ["③ O の質量","試料 − C − H","4.6 − 2.4 − 0.6 = 1.6 mg"],
 ["④ 原子の数の比","それぞれを原子量で割る","C : H : O = "+FR("2.4","12")+" : "+FR("0.6","1")+" : "+FR("1.6","16")+" = 0.2 : 0.6 : 0.1 = 2 : 6 : 1"],
 ["⑤ 組成式","いちばん簡単な整数比","C₂H₆O(式量 46)"],
 ["⑥ 分子式","分子量 = 組成式の式量 × n","分子量 46 なら n = 1 → C₂H₆O"]])+'<p class="shn">O は直接はかれないので、引き算で求める。N を含む試料なら、N も別に求めて引く。</p>';

/* ---------- 3 不飽和度 ---------- */
var unFig=(function(){var s="",bz=(function(){var A=[],B=[],k;for(k=0;k<6;k++){var a=Math.PI/2+k*Math.PI/3;A.push(["C",Math.round(34*Math.cos(a)),Math.round(-34*Math.sin(a))]);B.push([k,(k+1)%6,k%2?1:2]);}return [A,B];})(),
 E=[["C=C 1つ",1,"#E8793B",[["C",-20,0],["C",20,0]],[[0,1,2]]],["環 1つ",1,"#3FA57A",[["C",0,-24],["C",26,14],["C",-26,14]],[[0,1],[1,2],[2,0]]],["C=O 1つ",1,"#8A6FD0",[["C",-20,0],["O",20,0]],[[0,1,2]]],["C≡C 1つ",2,"#D0453A",[["C",-22,0],["C",22,0]],[[0,1,3]]],["ベンゼン環",4,"#3F7FD0",null,null]];
 E.forEach(function(e,i){var x=10+i*142;if(!e[3]){s+=card(x,6,134,148,e[2],e[0],"不飽和度 "+e[1],BZ(x+67,80,30,[],1,e[2]));return;}var A=e[3].map(function(a){return [a[0],x+67+a[1],80+a[2]];});s+=card(x,6,134,148,e[2],e[0],"不飽和度 "+e[1],YS(A,e[4],e[2]));});
 s+=tx(360,176,"ベンゼン環 = 環 1つ + C=C 3つ → 不飽和度 4",14,0,"#3F7FD0",1);
 return SF(720,188,s);})();
var unTab='<p class="shn" style="font-size:16px;margin-top:0"><b>不飽和度 = '+FR("2 × C の数 + 2 − H の数","2")+'</b>  (O は無視。ハロゲン X は H と同じに数え、N は 1 個につき +1)</p>'+SHT2("#E8793B",{},["分子式","計算","不飽和度","考えられる構造"],[
 ["C₂H₆",FR("4 + 2 − 6","2"),"0","単結合だけ(アルカン)"],
 ["C₂H₄",FR("4 + 2 − 4","2"),"1","C=C 1つ(アルケン)または環 1つ"],
 ["C₂H₂",FR("4 + 2 − 2","2"),"2","C≡C 1つ、または C=C 2つ"],
 ["C₃H₆O",FR("6 + 2 − 6","2"),"1","C=O(アルデヒド・ケトン)か C=C か 環"],
 ["C₆H₆",FR("12 + 2 − 6","2"),"4","ベンゼン環"],
 ["C₈H₁₀",FR("16 + 2 − 10","2"),"4","ベンゼン環 + 単結合だけの側鎖(キシレン・エチルベンゼン)"]])+'<p class="shn">不飽和度 4 以上 → まずベンゼン環を疑う。C の数が 6 以上で不飽和度 4 なら、ベンゼン環 1 つの可能性が高い。</p>';

/* ---------- 4 脂肪族の反応集 ---------- */
var alTab='<h4 style="--c:#3F7FD0">炭化水素</h4>'+SHT2("#3F7FD0",{},["反応","反応式","条件・ポイント"],[
 ["アルカンの置換","CH₄ + Cl₂ → CH₃Cl + HCl","光を当てる。H が Cl に順に置きかわる"],
 ["アルケンの付加(H₂)","CH₂=CH₂ + H₂ → CH₃−CH₃","Ni や Pt を触媒"],
 ["アルケンの付加(Br₂)","CH₂=CH₂ + Br₂ → CH₂Br−CH₂Br","臭素水の赤褐色が消える(C=C の検出)"],
 ["アルケンの付加(H₂O)","CH₂=CH₂ + H₂O → CH₃−CH₂−OH","リン酸を触媒。エタノールの工業的製法"],
 ["エチレンの製法","CH₃−CH₂−OH → CH₂=CH₂ + H₂O","濃硫酸・160〜170 ℃(分子内脱水)"],
 ["アセチレンの製法","CaC₂ + 2H₂O → CH≡CH + Ca(OH)₂","炭化カルシウムに水"],
 ["アルキンの付加(H₂O)","CH≡CH + H₂O → CH₃−CHO","HgSO₄ を触媒。ビニルアルコールを経てアセトアルデヒド"],
 ["付加重合","n CH₂=CH₂ → [−CH₂−CH₂−]ₙ","ポリエチレン。C=C が開いてつながる"]])+
 '<h4 style="--c:#D0453A">アルコール・アルデヒド・カルボン酸</h4>'+SHT2("#D0453A",{},["反応","反応式","条件・ポイント"],[
 ["アルコール + Na","2CH₃−CH₂−OH + 2Na → 2CH₃−CH₂−ONa + H₂","−OH の検出(H₂ が出る)"],
 ["分子間脱水","2CH₃−CH₂−OH → CH₃−CH₂−O−CH₂−CH₃ + H₂O","濃硫酸・130〜140 ℃ → ジエチルエーテル"],
 ["第1級アルコールの酸化","CH₃−CH₂−OH → CH₃−CHO → CH₃−COOH","K₂Cr₂O₇ など。アルデヒドを経てカルボン酸"],
 ["第2級アルコールの酸化","CH₃−CH(OH)−CH₃ → CH₃−CO−CH₃","ケトンになる(それ以上酸化されにくい)"],
 ["第3級アルコール","(CH₃)₃C−OH","酸化されにくい"],
 ["銀鏡反応","R−CHO + [Ag(NH₃)₂]⁺ → Ag が析出","アンモニア性硝酸銀水溶液。−CHO の検出"],
 ["フェーリング液の還元","R−CHO + Cu²⁺ → Cu₂O(赤色沈殿)","−CHO の検出"],
 ["ヨードホルム反応","CH₃−CO−R + I₂ + NaOH → CHI₃(黄色沈殿)","CH₃−CO− か CH₃−CH(OH)− をもつもの"],
 ["エステル化","CH₃−COOH + CH₃−CH₂−OH ⇄ CH₃−COO−CH₂−CH₃ + H₂O","濃硫酸を触媒・加熱(縮合)"],
 ["けん化","CH₃−COO−CH₂−CH₃ + NaOH → CH₃−COONa + CH₃−CH₂−OH","エステルを塩基で加水分解"],
 ["酸無水物","2CH₃−COOH → (CH₃−CO)₂O + H₂O","P₄O₁₀ など。無水酢酸"]]);

/* ---------- 5 芳香族反応集 ---------- */
var arTab='<h4 style="--c:#3F7FD0">ベンゼン</h4>'+SHT2("#3F7FD0",{},["反応","反応式","条件・ポイント"],[
 ["ハロゲン化(置換)","C₆H₆ + Cl₂ → C₆H₅−Cl + HCl","鉄(Fe)を触媒 → クロロベンゼン"],
 ["ニトロ化(置換)","C₆H₆ + HNO₃ → C₆H₅−NO₂ + H₂O","濃硝酸 + 濃硫酸(混酸)・約 60 ℃ → ニトロベンゼン"],
 ["スルホン化(置換)","C₆H₆ + H₂SO₄ → C₆H₅−SO₃H + H₂O","濃硫酸・加熱 → ベンゼンスルホン酸"],
 ["付加(H₂)","C₆H₆ + 3H₂ → C₆H₁₂","Ni を触媒・高温高圧 → シクロヘキサン"],
 ["付加(Cl₂)","C₆H₆ + 3Cl₂ → C₆H₆Cl₆","光を当てる → ヘキサクロロシクロヘキサン"]])+
 '<h4 style="--c:#D0453A">フェノール</h4>'+SHT2("#D0453A",{},["反応","反応式","条件・ポイント"],[
 ["クメン法","C₆H₆ + CH₂=CH−CH₃ → C₆H₅−CH(CH₃)₂ → C₆H₅−OH + CH₃−CO−CH₃","O₂ で酸化 → 希硫酸で分解。アセトンもできる"],
 ["中和","C₆H₅−OH + NaOH → C₆H₅−ONa + H₂O","弱い酸。NaHCO₃ とは反応しない"],
 ["弱酸の遊離","C₆H₅−ONa + CO₂ + H₂O → C₆H₅−OH + NaHCO₃","フェノールは炭酸より弱い酸"],
 ["呈色","FeCl₃ 水溶液","青紫〜赤紫(フェノール類の検出)"],
 ["臭素で置換","C₆H₅−OH + 3Br₂ → C₆H₂Br₃−OH + 3HBr","2,4,6-トリブロモフェノール(白色沈殿)"]])+
 '<h4 style="--c:#3FA57A">芳香族カルボン酸</h4>'+SHT2("#3FA57A",{},["反応","反応式","条件・ポイント"],[
 ["側鎖の酸化","C₆H₅−CH₃ → C₆H₅−COOH","KMnO₄ で酸化 → 安息香酸"],
 ["フタル酸 → 無水フタル酸","C₆H₄(COOH)₂ → C₆H₄(CO)₂O + H₂O","o-キシレンを酸化してフタル酸。加熱で分子内脱水"],
 ["サリチル酸の製法","C₆H₅−ONa + CO₂ → C₆H₄(OH)COONa → C₆H₄(OH)COOH","高温高圧で CO₂、希硫酸で遊離"],
 ["アセチルサリチル酸","C₆H₄(OH)COOH + (CH₃CO)₂O → C₆H₄(OCOCH₃)COOH + CH₃COOH","無水酢酸でアセチル化(解熱鎮痛剤)"],
 ["サリチル酸メチル","C₆H₄(OH)COOH + CH₃−OH → C₆H₄(OH)COOCH₃ + H₂O","メタノール + 濃硫酸(エステル化・消炎剤)"]])+
 '<h4 style="--c:#8A6FD0">アニリン・アゾ化合物</h4>'+SHT2("#8A6FD0",{},["反応","反応式","条件・ポイント"],[
 ["アニリンの製法","C₆H₅−NO₂ → C₆H₅−NH₃Cl → C₆H₅−NH₂","Sn + 濃塩酸で還元 → NaOH で遊離"],
 ["アセチル化","C₆H₅−NH₂ + (CH₃CO)₂O → C₆H₅−NH−CO−CH₃ + CH₃COOH","アセトアニリド(アミド)"],
 ["呈色","さらし粉水溶液","赤紫色(アニリンの検出)"],
 ["ジアゾ化","C₆H₅−NH₂ + NaNO₂ + 2HCl → C₆H₅−N₂Cl + NaCl + 2H₂O","5 ℃ 以下(高温では分解して N₂ とフェノール)"],
 ["カップリング","C₆H₅−N₂Cl + C₆H₅−ONa → C₆H₅−N=N−C₆H₄−OH + NaCl","p-ヒドロキシアゾベンゼン(橙赤色の染料)"]]);

/* ---------- 反応経路図(反応集)と ミニゲーム ---------- */
/* ベンゼン環の略図(六角形・ケクレ構造)。sub=[[頂点番号,文字],...] 頂点0=上、時計回り。ring=0 ならシクロヘキサン */
function BZ(cx,cy,r,sub,ring,col,rot){var o="",P=[],k,R0=-Math.PI/2+(rot||0);col=col||"currentColor";for(k=0;k<6;k++){var a=R0+k*Math.PI/3;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
 for(k=0;k<6;k++){var p=P[k],q=P[(k+1)%6];o+='<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'" stroke="'+col+'" stroke-width="1.6"/>';
  if(ring!==0&&k%2===0){var mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,ix=(cx-mx)*.22,iy=(cy-my)*.22,dx=(q[0]-p[0])*.18,dy=(q[1]-p[1])*.18;o+='<line x1="'+(p[0]+ix+dx).toFixed(1)+'" y1="'+(p[1]+iy+dy).toFixed(1)+'" x2="'+(q[0]+ix-dx).toFixed(1)+'" y2="'+(q[1]+iy-dy).toFixed(1)+'" stroke="'+col+'" stroke-width="1.6"/>';}}
 (sub||[]).forEach(function(u){var a=R0+u[0]*Math.PI/3,p=P[u[0]],ex=p[0]+Math.cos(a)*7,ey=p[1]+Math.sin(a)*7,c=Math.cos(a),anc=c>.3?"start":(c<-.3?"end":"middle"),tx2=ex+(anc==="start"?1:(anc==="end"?-1:0));
  /* 上下に出す置換基は、先頭の原子(C・N・O など)の真上/真下に結合が来るよう、先頭文字を結合の端にそろえる */
  if(anc==="middle"){anc="start";tx2=ex-3.6;}
  var ty2=ey+(Math.sin(a)<-.5?-2:(Math.sin(a)>.5?10:4));
  o+='<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+ex.toFixed(1)+'" y2="'+ey.toFixed(1)+'" stroke="'+col+'" stroke-width="1.6"/><text x="'+tx2.toFixed(1)+'" y="'+ty2.toFixed(1)+'" font-size="10.5" font-weight="700" text-anchor="'+anc+'" fill="'+col+'">'+u[1]+'</text>';});
 return o;}

var RMAP={
 ali:{w:900,h:420,X:[64,256,448,640,834],Y:[40,150,260,370],
  N:[["炭化カルシウム","CaC₂",0,0,"#8A94A0"],["アセチレン","CH≡CH",1,0,"#D0453A"],["エチレン","CH₂=CH₂",1,1,"#E8793B"],["エタン","CH₃−CH₃",0,1,"#8A94A0"],
     ["1,2-ジブロモエタン","CH₂Br−CH₂Br",0,2,"#8A94A0"],["ポリエチレン","[−CH₂−CH₂−]ₙ",0,3,"#8A94A0"],["エタノール","CH₃−CH₂−OH",2,1,"#3F7FD0"],
     ["ジエチルエーテル","CH₃−CH₂−O−CH₂−CH₃",2,2,"#3F7FD0"],["ナトリウムエトキシド","CH₃−CH₂−ONa",1,2,"#3F7FD0"],["アセトアルデヒド","CH₃−CHO",3,1,"#C9A227"],
     ["酢酸","CH₃−COOH",4,1,"#3FA57A"],["無水酢酸","(CH₃−CO)₂O",4,0,"#3FA57A"],["酢酸エチル","CH₃−COO−CH₂−CH₃",3,2,"#2AA198"],["酢酸ナトリウム","CH₃−COONa",4,2,"#2AA198"],
     ["メタン","CH₄",3,3,"#8A94A0"],["クロロメタン","CH₃Cl",4,3,"#8A94A0"]],
  E:[[0,1,"H₂O"],[1,2,"H₂(Ni)"],[2,3,"H₂(Ni)"],[2,4,"Br₂"],[2,5,"付加重合"],[2,6,"H₂O|(リン酸)",1],[6,2,"濃硫酸|160〜170 ℃",1],[6,7,"濃硫酸 130〜140 ℃"],[6,8,"Na"],
     [1,9,"H₂O(HgSO₄)"],[6,9,"酸化|(K₂Cr₂O₇)"],[9,10,"酸化"],[10,11,"脱水"],[10,12,"エタノール|濃硫酸"],[12,13,"NaOH|(けん化)"],[14,15,"Cl₂・光"]]},
 aro:{w:900,h:500,BH:84,X:[64,256,448,640,834],Y:[48,175,302,429],
  S:[[[0,"COONa"],[1,"OH"]],[[0,"COOH"],[1,"OH"]],[[0,"COOH"],[1,"OCOCH₃"]],[[0,"CH₃"]],[[0,"COOH"]],[[0,"ONa"]],[[0,"COOCH₃"],[1,"OH"]],[[0,"Cl"]],[[0,"NH−CO−CH₃"]],[[0,"OH"]],[[0,"SO₃H"]],[],[[0,"NO₂"]],[[0,"NH₂"]],[[0,"CH(CH₃)₂"]],"cy","azo",[[0,"N₂Cl"]]],
  N:[["サリチル酸ナトリウム","C₆H₄(OH)COONa",0,0,"#3FA57A"],["サリチル酸","C₆H₄(OH)COOH",1,0,"#3FA57A"],["アセチルサリチル酸","C₆H₄(OCOCH₃)COOH",2,0,"#3FA57A"],["トルエン","C₆H₅−CH₃",3,0,"#8A94A0"],["安息香酸","C₆H₅−COOH",4,0,"#3FA57A"],
     ["ナトリウムフェノキシド","C₆H₅−ONa",0,1,"#D0453A"],["サリチル酸メチル","C₆H₄(OH)COOCH₃",1,1,"#2AA198"],["クロロベンゼン","C₆H₅−Cl",2,1,"#8A94A0"],["アセトアニリド","C₆H₅−NH−CO−CH₃",4,1,"#8A6FD0"],
     ["フェノール","C₆H₅−OH",0,2,"#D0453A"],["ベンゼンスルホン酸","C₆H₅−SO₃H",1,2,"#C9A227"],["ベンゼン","C₆H₆",2,2,"#3F7FD0"],["ニトロベンゼン","C₆H₅−NO₂",3,2,"#B03060"],["アニリン","C₆H₅−NH₂",4,2,"#8A6FD0"],
     ["クメン","C₆H₅−CH(CH₃)₂",1,3,"#8A94A0"],["シクロヘキサン","C₆H₁₂",2,3,"#8A94A0"],["p-ヒドロキシアゾベンゼン","C₆H₅−N=N−C₆H₄−OH",3,3,"#E8793B"],["塩化ベンゼンジアゾニウム","C₆H₅−N₂Cl",4,3,"#8A6FD0"]],
  E:[[11,7,"Cl₂(Fe)"],[11,12,"濃硝酸|濃硫酸"],[12,13,"Sn・HCl|→ NaOH"],[13,8,"無水酢酸"],[13,17,"NaNO₂・HCl|(5 ℃以下)"],[17,16,"ナトリウム|フェノキシド"],[11,10,"濃硫酸"],[10,5,"NaOH(融解)"],
     [11,14,"プロペン"],[14,9,"O₂ → 希硫酸"],[9,5,"NaOH",1],[5,9,"CO₂|H₂O",1],[5,0,"CO₂(高温高圧)"],[0,1,"希硫酸"],[1,2,"無水|酢酸"],[1,6,"メタノール|濃硫酸"],[3,4,"KMnO₄"],[11,15,"H₂(Ni)"]]}};
function rmSvg(id,st){var M=RMAP[id],BW=118,BH=M.BH||46,s="",hidN=st?st.hn:{},hidE=st?st.he:{},sel=st?st.sel:null,fill=st?st.ok:{};
 function P(n){return [M.X[n[2]],M.Y[n[3]]];}
 function edge(e,k){var a=P(M.N[e[0]]),b=P(M.N[e[1]]),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L;
  var cut=function(){var tx=Math.abs(ux)>1e-6?(BW/2+4)/Math.abs(ux):1e9,ty=Math.abs(uy)>1e-6?(BH/2+4)/Math.abs(uy):1e9;return Math.min(tx,ty);}(),off=e[3]?6:0;
  var x1=a[0]+ux*cut-uy*off,y1=a[1]+uy*cut+ux*off,x2=b[0]-ux*(cut+2)-uy*off,y2=b[1]-uy*(cut+2)+ux*off;
  var o='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#555" stroke-width="1.8" marker-end="url(#shar)"/>';
  var mx=(x1+x2)/2,my=(y1+y2)/2,t=e[2],key="e"+k,h=hidE[k]&&!fill[key],L2=t.split("|"),hor=Math.abs(uy)<.01,ver=Math.abs(ux)<.01;
  var side=e[3]?((hor?ux*off:-uy*off)>0?1:-1):-1;
  if(h){var on=sel===key;o+='<g style="cursor:pointer" onclick="__rg.sel(\''+id+'\',\''+key+'\')"><rect x="'+(mx-26)+'" y="'+(my-10)+'" width="52" height="20" rx="10" fill="'+(on?"#FFE7A8":"#FFF7E0")+'" stroke="#E8793B" stroke-width="'+(on?2.4:1.4)+'" stroke-dasharray="3 2"/><text x="'+mx+'" y="'+(my+4.5)+'" font-size="12" text-anchor="middle" font-weight="700" fill="#E8793B">?</text></g>';}
  else{var col=fill[key]?"#2E8B57":"#333",fw=fill[key]?' font-weight="700"':'',i2;
   if(hor){for(i2=0;i2<L2.length;i2++){var yy=side<0?my-8-(L2.length-1-i2)*12:my+16+i2*12;o+='<text x="'+mx.toFixed(1)+'" y="'+yy.toFixed(1)+'" font-size="10.5" text-anchor="middle" fill="'+col+'"'+fw+'>'+L2[i2]+'</text>';}}
   else if(ver){var sx=e[3]?(off*(-uy)>0?1:-1):(mx>M.w-130?-1:1);for(i2=0;i2<L2.length;i2++)o+='<text x="'+(mx+sx*7).toFixed(1)+'" y="'+(my+4-(L2.length-1)*6+i2*12).toFixed(1)+'" font-size="10.5" text-anchor="'+(sx>0?"start":"end")+'" fill="'+col+'"'+fw+'>'+L2[i2]+'</text>';}
   else{var tw=Math.max.apply(null,L2.map(function(z){return z.length;}))*10.4+10,th=L2.length*12+6;o+='<rect x="'+(mx-tw/2).toFixed(1)+'" y="'+(my-th/2).toFixed(1)+'" width="'+tw.toFixed(1)+'" height="'+th+'" rx="8" fill="#fff" stroke="'+(fill[key]?"#3FA57A":"#ccc")+'"/>';for(i2=0;i2<L2.length;i2++)o+='<text x="'+mx.toFixed(1)+'" y="'+(my+4-(L2.length-1)*6+i2*12).toFixed(1)+'" font-size="10.5" text-anchor="middle" fill="'+col+'"'+fw+'>'+L2[i2]+'</text>';}}
  return o;}
 function node(n,k){var p=P(n),key="n"+k,h=hidN[k]&&!fill[key],on=sel===key,o="";
  if(h)return '<g style="cursor:pointer" onclick="__rg.sel(\''+id+'\',\''+key+'\')"><rect x="'+(p[0]-BW/2)+'" y="'+(p[1]-BH/2)+'" width="'+BW+'" height="'+BH+'" rx="10" fill="'+(on?"#FFE7A8":"#FFF7E0")+'" stroke="#E8793B" stroke-width="'+(on?2.6:1.6)+'" stroke-dasharray="5 3"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" font-size="18" text-anchor="middle" font-weight="700" fill="#E8793B">?</text></g>';
  o+='<rect x="'+(p[0]-BW/2)+'" y="'+(p[1]-BH/2)+'" width="'+BW+'" height="'+BH+'" rx="10" fill="'+n[4]+'" fill-opacity=".14" stroke="'+(fill[key]?"#3FA57A":n[4])+'" stroke-width="'+(fill[key]?2.6:1.6)+'"/>';
  var fsz=n[0].length>10?10:(n[0].length>8?11:12.5);
  if(M.S){var sv=M.S[k],cy=p[1]+12;o+='<text x="'+p[0]+'" y="'+(p[1]-BH/2+15)+'" font-size="'+fsz+'" text-anchor="middle" font-weight="700" fill="currentColor">'+n[0]+'</text>';
   if(sv==="cy")o+=BZ(p[0],cy+6,14,[],0,"#444");
   else if(sv==="azo")o+=BZ(p[0]-38,cy+10,13,[],1,"#444",Math.PI/6)+'<line x1="'+(p[0]-25)+'" y1="'+(cy+10)+'" x2="'+(p[0]-16)+'" y2="'+(cy+10)+'" stroke="#444" stroke-width="1.6"/><text x="'+(p[0]-1)+'" y="'+(cy+14)+'" font-size="10.5" font-weight="700" text-anchor="middle" fill="#444">N=N</text><line x1="'+(p[0]+14)+'" y1="'+(cy+10)+'" x2="'+(p[0]+21)+'" y2="'+(cy+10)+'" stroke="#444" stroke-width="1.6"/>'+BZ(p[0]+34,cy+10,13,[[1,"OH"]],1,"#444",Math.PI/6);
   else{var sh=sv.some(function(u){return u[0]===1;})?-12:0;o+=BZ(p[0]+sh,cy+(sv.length?10:4),16,sv,1,"#444");}}
  else o+='<text x="'+p[0]+'" y="'+(p[1]-4)+'" font-size="'+fsz+'" text-anchor="middle" font-weight="700" fill="currentColor">'+n[0]+'</text><text x="'+p[0]+'" y="'+(p[1]+13)+'" font-size="'+(n[1].length>14?9.5:11)+'" text-anchor="middle" fill="#555">'+n[1]+'</text>';
  return o;}
 M.E.forEach(function(e,k){s+=edge(e,k);});M.N.forEach(function(n,k){s+=node(n,k);});
 return SF(M.w,M.h,s);}
/* 反応集: 経路図 */
var alMap='<p class="shn" style="margin-top:0">矢印の上が、反応に使うもの・条件。色: <b style="color:#D0453A">炭化水素</b> → <b style="color:#3F7FD0">アルコール</b> → <b style="color:#C9A227">アルデヒド</b> → <b style="color:#3FA57A">カルボン酸</b> → <b style="color:#2AA198">エステル</b></p>'+rmSvg("ali")+'<p class="shn">エタノール・アセトアルデヒドはヨードホルム反応、アセトアルデヒドは銀鏡反応・フェーリング液の還元を示す。</p>';
var arMap='<p class="shn" style="margin-top:0">矢印の上が、反応に使うもの・条件。ベンゼンを中心に、置換・付加でつながる。</p>'+rmSvg("aro")+'<p class="shn">クメン法ではフェノールと同時にアセトンができる。フェノールは炭酸より弱い酸なので、ナトリウムフェノキシドに CO₂ と水を加えるとフェノールが遊離する。</p>';
/* ミニゲーム */
/* 山札: 全部出し切るまで同じ問題を出さない。足りなくなったら残りを出し、残りを除いて新しく切り直す */
function ysDeck(key,n,cnt){var D=window.__ysd||(window.__ysd={}),d=D[key]||[],out=[],i,j,x;
 function fresh(ex){var a=[];for(i=0;i<n;i++)if(ex.indexOf(i)<0)a.push(i);for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=a[i];a[i]=a[j];a[j]=x;}return a;}
 while(out.length<cnt){if(!d.length){d=fresh(out);if(!d.length)break;}out.push(d.shift());}
 D[key]=d;return out;}
window.__rg={st:{},
 nw:function(id,mode){var M=RMAP[id],st={mode:mode||"n",hn:{},he:{},ok:{},sel:null,miss:0,msg:""},nAll=mode==="e"?M.E.length:M.N.length,i,
   pick=ysDeck("rg:"+id+":"+(mode||"n"),nAll,Math.min(6,nAll)),pool=pick.slice();
  for(i=0;i<nAll;i++)if(pick.indexOf(i)<0)pool.push(i);
  for(i=pool.length-1;i>6;i--){var j=6+Math.floor(Math.random()*(i-5)),t=pool[i];pool[i]=pool[j];pool[j]=t;}pick.forEach(function(k){(mode==="e"?st.he:st.hn)[k]=1;});
  var lb=function(k){return mode==="e"?M.E[k][2].replace("|"," "):M.N[k][0];},ans=pick.map(lb),dec=pool.slice(6).map(lb).filter(function(x){return ans.indexOf(x)<0;}).slice(0,2);
  var ch=ans.concat(dec);for(i=ch.length-1;i>0;i--){var j2=Math.floor(Math.random()*(i+1)),t2=ch[i];ch[i]=ch[j2];ch[j2]=t2;}
  st.ch=ch.filter(function(x,i){return ch.indexOf(x)===i;});st.sel=(mode==="e"?"e":"n")+pick[0];this.st[id]=st;return st;},
 box:function(id){var st=this.st[id],M=RMAP[id],left=0,k;for(k in st.hn)if(!st.ok["n"+k])left++;for(k in st.he)if(!st.ok["e"+k])left++;
  var h='<div class="rgbar"><button class="rgm'+(st.mode==="n"?" on":"")+'" onclick="__rg.go(\''+id+'\',\'n\')">物質を当てる</button><button class="rgm'+(st.mode==="e"?" on":"")+'" onclick="__rg.go(\''+id+'\',\'e\')">条件を当てる</button><span class="rgs">残り <b>'+left+'</b> ・ ミス <b>'+st.miss+'</b></span></div>';
  h+=rmSvg(id,st);
  if(left){h+='<p class="rgq">'+(st.msg||'オレンジの「?」を押して選び、下から答えを選ぼう。')+'</p><div class="rgch">'+st.ch.map(function(c){return '<button class="rgc" onclick="__rg.ans(\''+id+'\',this)" data-a="'+c+'">'+c+'</button>';}).join("")+'</div>';}
  else h+='<p class="rgq" style="color:#2E8B57;font-weight:700;font-size:17px">クリア! ミス '+st.miss+' 回'+(st.miss===0?' ・ パーフェクト!':'')+'</p><div class="rgch"><button class="rgc rgn" onclick="__rg.go(\''+id+'\',\''+st.mode+'\')">次の問題</button></div>';
  return h;},
 draw:function(id){var el=document.getElementById("rg_"+id);if(el)el.innerHTML=this.box(id);},
 go:function(id,mode){this.nw(id,mode);this.draw(id);},
 sel:function(id,key){var st=this.st[id];st.sel=key;st.msg="";this.draw(id);},
 ans:function(id,btn){var st=this.st[id],M=RMAP[id],a=btn.getAttribute("data-a");if(!st.sel){st.msg="先に「?」を選んでね。";this.draw(id);return;}
  var k=+st.sel.slice(1),right=st.sel[0]==="n"?M.N[k][0]:M.E[k][2].replace("|"," ");
  if(a===right){st.ok[st.sel]=1;st.msg="正解! "+a;var nx=null,q;for(q in st.hn)if(!st.ok["n"+q]&&!nx)nx="n"+q;for(q in st.he)if(!st.ok["e"+q]&&!nx)nx="e"+q;st.sel=nx;}
  else{st.miss++;st.msg="ちがうよ。もう一度。";}
  this.draw(id);}};
var RGCSS='<style>.rgbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 6px}.rgm{font:inherit;font-weight:700;font-size:13px;padding:6px 14px;border-radius:99px;border:1.5px solid #E8793B;background:#fff;color:#E8793B;cursor:pointer}.rgm.on{background:#E8793B;color:#fff}.rgs{margin-left:auto;font-size:14px}.rgq{text-align:center;margin:4px 0 8px;font-size:15px}.rgch{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.rgc{font:inherit;font-size:14px;padding:8px 14px;border-radius:10px;border:1.5px solid #8A94A0;background:#fff;cursor:pointer}.rgc:hover{border-color:#E8793B;background:#FFF7E0}.rgn{border-color:#3FA57A;color:#2E8B57;font-weight:700}</style>';
function rgHtml(id){__rg.nw(id,"n");return RGCSS+'<p class="shn" style="margin-top:0">経路図の「?」に入る物質(または条件)を当てよう。6問ずつ、毎回ちがう場所が出ます。</p><div id="rg_'+id+'">'+__rg.box(id)+'</div>';}

/* ---------- 構造特定ミニゲーム: 「この反応でわかるものを すべて選ぼう」 ---------- */
var KG_C=[["エタノール","CH₃−CH₂−OH"],["メタノール","CH₃−OH"],["2-プロパノール","CH₃−CH(OH)−CH₃"],["アセトアルデヒド","CH₃−CHO"],["ホルムアルデヒド","H−CHO"],["アセトン","CH₃−CO−CH₃"],
 ["酢酸","CH₃−COOH"],["ギ酸","H−COOH"],["酢酸エチル","CH₃−COO−CH₂−CH₃"],["ギ酸メチル","H−COO−CH₃"],["ジエチルエーテル","CH₃−CH₂−O−CH₂−CH₃"],["エチレン","CH₂=CH₂"],["アセチレン","CH≡CH"],
 ["フェノール","C₆H₅−OH"],["安息香酸","C₆H₅−COOH"],["サリチル酸","C₆H₄(OH)COOH"],["アニリン","C₆H₅−NH₂"],["トルエン","C₆H₅−CH₃"],["ニトロベンゼン","C₆H₅−NO₂"]];
var KG_T=[["銀鏡反応を示す",["アセトアルデヒド","ホルムアルデヒド","ギ酸","ギ酸メチル"],"ホルミル基 −CHO をもつもの。ギ酸 H−COOH・ギ酸メチル H−COO−CH₃ も −CHO の形を含む。"],
 ["フェーリング液を還元する(赤色沈殿)",["アセトアルデヒド","ホルムアルデヒド","ギ酸","ギ酸メチル"],"銀鏡反応と同じく −CHO をもつもの。"],
 ["ヨードホルム反応を示す(黄色沈殿)",["エタノール","2-プロパノール","アセトアルデヒド","アセトン"],"CH₃−CO−R または CH₃−CH(OH)−R の形をもつもの。メタノールは C が足りず、示さない。"],
 ["ナトリウムと反応して H₂ が出る",["エタノール","メタノール","2-プロパノール","酢酸","ギ酸","フェノール","安息香酸","サリチル酸"],"−OH または −COOH をもつもの。エーテル・エステルは出ない。"],
 ["NaHCO₃ と反応して CO₂ が出る",["酢酸","ギ酸","安息香酸","サリチル酸"],"カルボン酸(炭酸より強い酸)。フェノールは炭酸より弱いので出ない。"],
 ["NaOH 水溶液に塩をつくって溶ける",["酢酸","ギ酸","フェノール","安息香酸","サリチル酸"],"酸性のもの(カルボン酸とフェノール類)。"],
 ["FeCl₃ 水溶液で青紫〜赤紫",["フェノール","サリチル酸"],"ベンゼン環に −OH が直接ついたもの(フェノール類)。"],
 ["臭素が付加して、臭素水の色が消える",["エチレン","アセチレン"],"C=C や C≡C をもつもの(付加反応)。"],
 ["塩酸に塩をつくって溶ける",["アニリン"],"塩基性のアミノ基 −NH₂ をもつもの。"],
 ["さらし粉水溶液で赤紫",["アニリン"],"アニリンの検出反応。"],
 ["NaOH 水溶液で加水分解(けん化)される",["酢酸エチル","ギ酸メチル"],"エステル −COO− をもつもの。"]];
window.__kg={st:null,score:0,round:0,
 nw:function(){var t=KG_T[ysDeck("kg",KG_T.length,1)[0]],ok=t[1].slice(),others=KG_C.map(function(c){return c[0];}).filter(function(n){return ok.indexOf(n)<0;}),i,j,x;
  for(i=others.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=others[i];others[i]=others[j];others[j]=x;}
  for(i=ok.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=ok[i];ok[i]=ok[j];ok[j]=x;}
  var nOk=Math.min(ok.length,Math.max(1,Math.min(5,ok.length))),pick=ok.slice(0,nOk).concat(others.slice(0,9-nOk));
  for(i=pick.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=pick[i];pick[i]=pick[j];pick[j]=x;}
  this.st={t:t,c:pick,sel:{},done:false};},
 box:function(){var s=this.st,t=s.t,h='<div class="kgtop"><span>第 <b>'+(this.round+(s.done?0:1))+'</b> 問</span><span>全問正解 <b>'+this.score+'</b> / '+this.round+'</span></div>';
  h+='<div class="kgq">'+t[0]+'</div><p class="kgsub">この反応でわかるものを、<b>すべて</b>選ぼう</p><div class="kggrid">';
  s.c.forEach(function(n,i){var f=KG_C.filter(function(c){return c[0]===n;})[0],on=s.sel[n],cls="kgc";
   if(s.done){var r=t[1].indexOf(n)>=0;cls+=r&&on?" ok":(r&&!on?" miss":(!r&&on?" ng":""));}else if(on)cls+=" on";
   h+='<button class="'+cls+'" '+(s.done?'disabled':'onclick="__kg.tg('+i+')"')+'><b>'+n+'</b><small>'+f[1]+'</small>'+(s.done?'<i>'+(t[1].indexOf(n)>=0?(on?"○ 正解":"△ 見落とし"):(on?"× ちがう":""))+'</i>':'')+'</button>';});
  h+='</div>';
  if(!s.done)h+='<div class="kgbt"><button class="kgb" onclick="__kg.jd()">判定する</button></div>';
  else h+='<div class="kgres '+(s.perfect?"p":"")+'">'+(s.perfect?"全問正解!":"おしい!")+'</div><p class="kgexp">'+t[2]+'</p><div class="kgbt"><button class="kgb" onclick="__kg.nx()">次の問題</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("kgbox");if(e)e.innerHTML=this.box();},
 tg:function(i){var n=this.st.c[i];this.st.sel[n]=!this.st.sel[n];this.draw();},
 jd:function(){var s=this.st,t=s.t,p=true;s.c.forEach(function(n){if((t[1].indexOf(n)>=0)!==!!s.sel[n])p=false;});s.done=true;s.perfect=p;this.round++;if(p)this.score++;this.draw();},
 nx:function(){this.nw();this.draw();}};
var KGCSS='<style>.kgtop{display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px}.kgq{font-size:22px;font-weight:800;text-align:center;padding:14px;border-radius:12px;background:rgba(208,69,58,.08);border:2px solid #D0453A;color:#B0322A}.kgsub{text-align:center;margin:8px 0 12px;font-size:15px}.kggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}@media (max-width:640px){.kggrid{grid-template-columns:repeat(2,1fr)}}.kgc{font:inherit;text-align:center;padding:12px 8px;border-radius:12px;border:2px solid #C8CDD3;background:#fff;cursor:pointer;display:flex;flex-direction:column;gap:3px;color:inherit}.kgc b{font-size:16px}.kgc small{font-size:13px;color:#555}.kgc i{font-style:normal;font-size:13px;font-weight:800}.kgc.on{border-color:#3F7FD0;background:#E8F0FC}.kgc.ok{border-color:#3FA57A;background:#E4F4EC}.kgc.ok i{color:#2E8B57}.kgc.miss{border-color:#E8793B;background:#FFF2E6;border-style:dashed}.kgc.miss i{color:#D0601E}.kgc.ng{border-color:#D0453A;background:#FBE6E4}.kgc.ng i{color:#B0322A}.kgbt{text-align:center;margin-top:14px}.kgb{font:inherit;font-weight:800;font-size:16px;padding:10px 28px;border-radius:99px;border:0;background:#D0453A;color:#fff;cursor:pointer}.kgres{text-align:center;font-size:20px;font-weight:800;margin-top:14px;color:#D0601E}.kgres.p{color:#2E8B57}.kgexp{text-align:center;font-size:15px;margin:6px 0 0}</style>';
function kgHtml(){__kg.score=0;__kg.round=0;__kg.nw();return KGCSS+'<p class="shn" style="margin-top:0">反応・性質を読んで、それを示す物質をすべて選び、「判定する」を押そう。○ 正解 ・ △ 見落とし ・ × ちがう</p><div id="kgbox">'+__kg.box()+'</div>';}

/* ---------- 6 必見★構造特定キーワード ---------- */
var kwTab=SHT2("#D0453A",{},["問題文のキーワード","わかること(構造)","注意"],[
 ["銀鏡反応・フェーリング液を還元","<b style=\"color:#D0453A\">ホルミル基 −CHO</b>","ギ酸 HCOOH・ギ酸エステル HCOOR もあてはまる"],
 ["ヨードホルム反応(黄色沈殿)","<b style=\"color:#D0453A\">CH₃−CO−R または CH₃−CH(OH)−R</b>","エタノール・アセトン・2-プロパノールなど"],
 ["Na で H₂ が出る","<b style=\"color:#D0453A\">−OH または −COOH</b>","エーテル・エステルは出ない"],
 ["NaHCO₃ で CO₂ が出る","<b style=\"color:#D0453A\">−COOH(カルボン酸)</b>","フェノールは出ない(炭酸より弱い)"],
 ["FeCl₃ で青紫〜赤紫","<b style=\"color:#D0453A\">フェノール性の −OH</b>","ベンゼン環に −OH が直接つく"],
 ["臭素水の色が消える","<b style=\"color:#D0453A\">C=C または C≡C</b>","フェノールは白色沈殿ができる"],
 ["酸化するとアルデヒド → カルボン酸","<b style=\"color:#D0453A\">第1級アルコール R−CH₂−OH</b>",""],
 ["酸化するとケトン","<b style=\"color:#D0453A\">第2級アルコール</b>",""],
 ["酸化されにくい","<b style=\"color:#D0453A\">第3級アルコール</b>",""],
 ["NaOH で加水分解(けん化)","<b style=\"color:#D0453A\">エステル −COO−</b>","生成物のアルコールと酸から構造をもどす"],
 ["加熱で分子内脱水 → 酸無水物","<b style=\"color:#D0453A\">シス形(マレイン酸)・オルト位(フタル酸)</b>","トランス形のフマル酸はならない"],
 ["鏡像異性体がある","<b style=\"color:#D0453A\">不斉炭素原子</b>","4 つの異なる原子・原子団がつく C"],
 ["シス-トランス異性体がある","<b style=\"color:#D0453A\">C=C の両端にそれぞれ異なる原子団</b>",""],
 ["塩酸に溶ける","<b style=\"color:#D0453A\">アミノ基 −NH₂(塩基性)</b>","アニリンなど"],
 ["さらし粉で赤紫","<b style=\"color:#D0453A\">アニリン</b>",""],
 ["不飽和度 4 以上・C が 6 以上","<b style=\"color:#D0453A\">ベンゼン環</b>","まず疑う"],
 ["ヨウ素デンプン反応(青紫)","<b style=\"color:#D0453A\">デンプン</b>","加熱すると消え、冷やすともどる"],
 ["ニンヒドリンで紫","<b style=\"color:#D0453A\">アミノ酸(−NH₂)</b>","タンパク質も"],
 ["ビウレット反応(赤紫)","<b style=\"color:#D0453A\">ペプチド結合 2 つ以上</b>","トリペプチド以上"],
 ["キサントプロテイン反応(黄色)","<b style=\"color:#D0453A\">ベンゼン環をもつアミノ酸</b>","濃硝酸で加熱"]]);

SH["有機化学のはじめに"]=[
 {t:"官能基まとめ",sub:"第2回で紹介",c:"#C9A227",html:fgFig+fgLeg+fgTab+'<p class="shn">R・R\' は炭素を含む原子団(炭化水素基)。官能基が同じなら、よく似た性質を示す。</p>'},
 {t:"元素分析の方法",sub:"第3回で紹介",c:"#3F7FD0",html:eaFig+eaHow},
 {t:"不飽和度",sub:"第3回で紹介",c:"#E8793B",html:unFig+unTab}];
SH["酸素を含む化合物"]=[{t:"脂肪族の反応集(経路図)",sub:"第4〜10回",c:"#D0453A",html:alMap},{t:"反応経路ミニゲーム(脂肪族)",sub:"経路図の ? を当てよう",c:"#E8793B",html:"",gm:"ali"}];
SH["芳香族化合物"]=[{t:"芳香族の反応集(経路図)",sub:"第11〜14回",c:"#3FA57A",html:arMap},{t:"反応経路ミニゲーム(芳香族)",sub:"経路図の ? を当てよう",c:"#E8793B",html:"",gm:"aro"}];
/* ゲームは開くたびに新しい問題(html を getter にする) */
["酸素を含む化合物","芳香族化合物"].forEach(function(c){SH[c].forEach(function(x){if(x.gm){var g=x.gm;delete x.html;Object.defineProperty(x,"html",{get:function(){return rgHtml(g);},enumerable:true});}});});
SH["入試で差がつく整理"]=[{t:"必見★構造特定キーワード",sub:"第24回 構造決定の演習",c:"#D0453A",html:'<p class="shn" style="margin-top:0">問題文にこの言葉が出たら、すぐに構造が決まる。</p>'+kwTab},{t:"構造特定ミニゲーム",sub:"わかるものをすべて選ぼう",c:"#E8793B",gk:1}];
(function(){var x=SH["入試で差がつく整理"][1];Object.defineProperty(x,"html",{get:function(){return kgHtml();},enumerable:true});})();
})();

/* ========== 無機化学の資料(章の「この章を再生」の下) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var CD={"白":"#F4F4F0","黒":"#222","褐":"#8B5A2B","赤褐":"#A0422A","黄":"#F2D12E","青白":"#9CC8EE","青緑":"#3FA59A","深青":"#2A5BD0","淡赤":"#F2B5C0","緑白":"#BFD9B5","無色":"#FFFFFF","淡緑":"#9BD08A","青紫":"#5B4FC8","赤":"#D33"};
function dot(c){return '<span class="cd" style="background:'+(CD[c]||"#ccc")+';box-shadow:0 0 0 1px #9AA1AC"></span>';}
/* 「AgCl 白」→ 色の丸つき */
function PC(x){if(!x||x==="−")return '<span style="color:#999">−</span>';return x.split("|").map(function(p){var m=p.match(/^(.*) (白|黒|褐|赤褐|黄|青白|青緑|深青|淡赤|緑白|無色|淡緑|青紫|赤)(.*)$/);return m?m[1]+' '+dot(m[2])+m[2]+m[3]:p;}).join("<br>");}

/* ---------- 1 工業的製法 ---------- */
function flow(st,col){/* st: [物質, 矢印の上, 物質, ...] */var n=Math.ceil(st.length/2),bw=118,gap=(720-n*bw)/(n-1||1),s="",i;
 for(i=0;i<n;i++){var x=i*(bw+gap),t=st[i*2];s+=rc(x,26,bw,40,col+"22",col,10)+tx(x+bw/2,51,t,t.length>10?11:13,0,0,1);
  if(i<n-1){var a=st[i*2+1],x1=x+bw+3,x2=x+bw+gap-5;s+='<line x1="'+x1+'" y1="46" x2="'+x2+'" y2="46" stroke="currentColor" stroke-opacity=".6" stroke-width="2" marker-end="url(#shar)"/>';
   a.split("|").forEach(function(l,k,arr){s+=tx((x1+x2)/2,40-(arr.length-1-k)*12,l,10.5,0,"currentColor",1);});}}
 return SF(720,72,s);}
var IND=[
 ["ハーバー・ボッシュ法","アンモニア NH₃","#3F7FD0",["N₂ + H₂","Fe₃O₄ が主成分の触媒|高温・高圧","NH₃"],"N₂ + 3H₂ ⇄ 2NH₃","触媒: 四酸化三鉄 Fe₃O₄ が主成分 ・ 約 500 ℃ ・ 約 2×10⁷〜3×10⁷ Pa。発熱反応なので、低温ほど NH₃ が多くなるが、反応を速くするため高温にする。"],
 ["オストワルト法","硝酸 HNO₃","#2AA198",["NH₃","O₂ ・ Pt 触媒|約 800 ℃","NO","O₂","NO₂","H₂O","HNO₃"],"4NH₃ + 5O₂ → 4NO + 6H₂O|2NO + O₂ → 2NO₂|3NO₂ + H₂O → 2HNO₃ + NO","まとめると NH₃ + 2O₂ → HNO₃ + H₂O。最後にできた NO は、また NO₂ にもどして使う。"],
 ["接触法","硫酸 H₂SO₄","#C9A227",["S","O₂","SO₂","O₂ ・ V₂O₅ 触媒","SO₃","濃硫酸に吸収|→ 発煙硫酸","H₂SO₄"],"S + O₂ → SO₂|2SO₂ + O₂ → 2SO₃|SO₃ + H₂O → H₂SO₄","触媒: 酸化バナジウム(Ⅴ) V₂O₅。SO₃ は水に直接吸収させると霧になるので、濃硫酸に吸収させて発煙硫酸にし、希硫酸でうすめる。"],
 ["アンモニアソーダ法(ソルベー法)","炭酸ナトリウム Na₂CO₃","#E8793B",["NaCl 飽和水溶液","NH₃ → CO₂","NaHCO₃(沈殿)","加熱","Na₂CO₃"],"NaCl + H₂O + NH₃ + CO₂ → NaHCO₃ + NH₄Cl|2NaHCO₃ → Na₂CO₃ + H₂O + CO₂|CaCO₃ → CaO + CO₂|CaO + H₂O → Ca(OH)₂|2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃","溶けにくい NaHCO₃ を沈殿させる。CO₂ は石灰石から、NH₃ は回収して再利用。全体では 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂。"],
 ["イオン交換膜法","水酸化ナトリウム NaOH ・ 塩素 Cl₂","#8A6FD0",["NaCl 水溶液","電気分解|(陽イオン交換膜)","NaOH ・ Cl₂ ・ H₂"],"陽極: 2Cl⁻ → Cl₂ + 2e⁻|陰極: 2H₂O + 2e⁻ → H₂ + 2OH⁻|全体: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂","陽イオン交換膜は Na⁺ だけを通すので、陰極側に純度の高い NaOH ができる。"],
 ["溶鉱炉(高炉)","鉄 Fe(銑鉄)","#A0422A",["鉄鉱石 Fe₂O₃","コークス C → CO|で還元","Fe₃O₄ → FeO","CO","Fe(銑鉄)","転炉で O₂","鋼"],"Fe₂O₃ + 3CO → 2Fe + 3CO₂(段階的に Fe₃O₄・FeO を経る)","石灰石 CaCO₃ はスラグ(不純物)をつくる。銑鉄は C を約 4 % 含みもろい。転炉で O₂ を吹きこみ C を減らすと、ねばり強い鋼になる。"],
 ["溶融塩電解(ホール・エルー法)","アルミニウム Al","#5A6B7A",["ボーキサイト","NaOH で溶かす|→ 精製","Al₂O₃(アルミナ)","氷晶石と融解|電気分解","Al"],"陰極: Al³⁺ + 3e⁻ → Al|陽極: C + O²⁻ → CO + 2e⁻ ・ C + 2O²⁻ → CO₂ + 4e⁻","Al はイオン化傾向が大きく、水溶液の電気分解では得られない。融点の高い Al₂O₃ を、氷晶石 Na₃AlF₆ に溶かして約 1000 ℃ で電気分解する。陽極の炭素は消耗する。"],
 ["電解精錬","銅 Cu(純銅)","#D98B4C",["粗銅(陽極)","CuSO₄ 水溶液|電気分解","純銅(陰極)"],"陽極: Cu → Cu²⁺ + 2e⁻|陰極: Cu²⁺ + 2e⁻ → Cu","粗銅中の Ag・Au は溶けずに陽極の下にたまる(陽極泥)。Zn・Fe などは溶けて水溶液に残る。"],
 ["ケイ素の製法","ケイ素 Si","#6D5BD0",["ケイ砂 SiO₂","コークス C|電気炉で強熱","Si"],"SiO₂ + 2C → Si + 2CO","半導体や太陽電池の材料。"]];
var indHtml='<p class="shn" style="margin-top:0">流れ図の矢印の上は、加えるもの・条件。</p>'+IND.map(function(p){return '<h4 style="--c:'+p[2]+'">'+p[0]+' ― '+p[1]+'</h4>'+flow(p[3],p[2])+SHT2(p[2],{},["反応式","ポイント"],[[p[4].split("|").join("<br>"),p[5]]]);}).join("");

/* ---------- 2 沈殿の生成一覧 ---------- */
var PPT=[
 ["Ag⁺","AgCl 白","−","Ag₂S 黒","Ag₂S 黒","Ag₂O 褐 → 溶けない","Ag₂O 褐 → 溶ける(無色の [Ag(NH₃)₂]⁺)","Ag₂CrO₄ 赤褐","Ag₂CO₃ 白"],
 ["Pb²⁺","PbCl₂ 白(熱水に溶ける)","PbSO₄ 白","PbS 黒","PbS 黒","Pb(OH)₂ 白 → 溶ける","Pb(OH)₂ 白 → 溶けない","PbCrO₄ 黄","PbCO₃ 白"],
 ["Cu²⁺","−","−","CuS 黒","CuS 黒","Cu(OH)₂ 青白 → 溶けない","Cu(OH)₂ 青白 → 溶ける(深青 [Cu(NH₃)₄]²⁺)","−","CuCO₃ 青緑"],
 ["Fe³⁺","−","−","−(Fe²⁺ に還元され S が白濁)","FeS 黒","Fe(OH)₃ 赤褐 → 溶けない","Fe(OH)₃ 赤褐 → 溶けない","−","−"],
 ["Fe²⁺","−","−","−","FeS 黒","Fe(OH)₂ 緑白 → 溶けない","Fe(OH)₂ 緑白 → 溶けない","−","FeCO₃ 白"],
 ["Al³⁺","−","−","−","Al(OH)₃ 白","Al(OH)₃ 白 → 溶ける","Al(OH)₃ 白 → 溶けない","−","−"],
 ["Zn²⁺","−","−","−","ZnS 白","Zn(OH)₂ 白 → 溶ける","Zn(OH)₂ 白 → 溶ける(無色 [Zn(NH₃)₄]²⁺)","−","ZnCO₃ 白"],
 ["Ni²⁺","−","−","−","NiS 黒","Ni(OH)₂ 淡緑 → 溶けない","Ni(OH)₂ 淡緑 → 溶ける(青紫)","−","−"],
 ["Mn²⁺","−","−","−","MnS 淡赤","Mn(OH)₂ 白 → 溶けない","Mn(OH)₂ 白 → 溶けない","−","MnCO₃ 白"],
 ["Ba²⁺","−","BaSO₄ 白","−","−","−","−","BaCrO₄ 黄","BaCO₃ 白"],
 ["Ca²⁺","−","CaSO₄ 白(少し溶ける)","−","−","−","−","−","CaCO₃ 白"],
 ["Na⁺ ・ K⁺","−","−","−","−","−","−","−","−"]];
var pptHtml='<p class="shn" style="margin-top:0">沈殿の化学式と色。NaOH・NH₃ は「少量で沈殿 → 過剰に加えると」の順。</p>'+SHT2("#3F7FD0",{},["イオン","Cl⁻(塩酸)","SO₄²⁻(希硫酸)","H₂S(酸性)","H₂S(中性・塩基性)","NaOH 少量 → 過剰","NH₃ 少量 → 過剰","CrO₄²⁻","CO₃²⁻"],PPT.map(function(r){return [r[0]].concat(r.slice(1).map(PC));}))+
 '<p class="shn">黒い硫化物: Ag₂S・PbS・CuS・FeS・NiS(白は ZnS、淡赤は MnS)。酸性でも沈殿するのは、イオン化傾向の小さい Ag⁺・Pb²⁺・Cu²⁺(Sn²⁺・Hg²⁺ も)。<br>NaOH 過剰で溶ける = 両性(Al・Zn・Pb・Sn) ・ NH₃ 過剰で溶ける = アンミン錯イオン(Ag・Cu・Zn・Ni)。</p>';

/* ---------- 3 系統分離の流れ ---------- */
var sepHtml=SHT2("#8A6FD0",{},["順","加えるもの","沈殿する(分けられる)","ろ液に残る"],[
 ["①","希塩酸 HCl","AgCl 白 ・ PbCl₂ 白(熱水で PbCl₂ だけ溶ける)","そのほか"],
 ["②","H₂S(酸性のまま)","CuS 黒(ほかに HgS・CdS など)","そのほか"],
 ["③","煮沸して H₂S を除く → 希硝酸で Fe²⁺ を Fe³⁺ に → NH₃ 水を過剰","Fe(OH)₃ 赤褐 ・ Al(OH)₃ 白(NaOH 過剰で Al(OH)₃ だけ溶ける)","Zn²⁺(錯イオン)など"],
 ["④","H₂S(塩基性)","ZnS 白(ほかに NiS・MnS)","そのほか"],
 ["⑤","(NH₄)₂CO₃","BaCO₃ 白 ・ CaCO₃ 白(溶かして K₂CrO₄ で BaCrO₄ 黄)","Na⁺・K⁺(炎色反応で確認)"]]);

/* ---------- 4 沈殿分離ミニゲーム ---------- */
var IONS={Ag:["Ag⁺","#B8C0C8"],Pb:["Pb²⁺","#7A8691"],Cu:["Cu²⁺","#3D8FE0"],Fe:["Fe³⁺","#C8743A"],Al:["Al³⁺","#A0A8B8"],Zn:["Zn²⁺","#8C9BAA"],Ba:["Ba²⁺","#7FB86A"],Ca:["Ca²⁺","#E0703A"],Na:["Na⁺","#E8C33A"]};
var PF={Ag:{Cl:["AgCl","白"],S:["Ag₂S","黒"],OH:["Ag₂O","褐"],CrO4:["Ag₂CrO₄","赤褐"],CO3:["Ag₂CO₃","白"]},Pb:{Cl:["PbCl₂","白"],SO4:["PbSO₄","白"],S:["PbS","黒"],OH:["Pb(OH)₂","白"],CrO4:["PbCrO₄","黄"],CO3:["PbCO₃","白"]},
 Cu:{S:["CuS","黒"],OH:["Cu(OH)₂","青白"],CO3:["CuCO₃","青緑"]},Fe:{S:["FeS","黒"],OH:["Fe(OH)₃","赤褐"],CO3:["Fe(OH)₃","赤褐"]},Al:{OH:["Al(OH)₃","白"],CO3:["Al(OH)₃","白"]},
 Zn:{S:["ZnS","白"],OH:["Zn(OH)₂","白"],CO3:["ZnCO₃","白"]},Ba:{SO4:["BaSO₄","白"],CrO4:["BaCrO₄","黄"],CO3:["BaCO₃","白"]},Ca:{SO4:["CaSO₄","白"],CO3:["CaCO₃","白"]}};
/* ろ液(溶液)に加えるもの: 沈殿するイオンと、その形 */
var RS=[["希塩酸 HCl",{Ag:"Cl",Pb:"Cl"}],["希硫酸 H₂SO₄",{Pb:"SO4",Ba:"SO4",Ca:"SO4"}],["H₂S(酸性)",{Ag:"S",Pb:"S",Cu:"S"}],["NH₃ 水(過剰)",{Fe:"OH",Al:"OH",Pb:"OH"}],["NaOH 水溶液(過剰)",{Fe:"OH",Cu:"OH",Ag:"OH"}],
 ["H₂S(塩基性)",{Ag:"S",Pb:"S",Cu:"S",Fe:"S",Zn:"S",Al:"OH"}],["K₂CrO₄",{Ag:"CrO4",Pb:"CrO4",Ba:"CrO4"}],["(NH₄)₂CO₃",{Ag:"CO3",Pb:"CO3",Cu:"CO3",Fe:"CO3",Al:"CO3",Zn:"CO3",Ba:"CO3",Ca:"CO3"}]];
/* 沈殿に加えるもの: 溶けるイオン(形の条件つき) */
var RP=[["熱水",function(i,f){return i==="Pb"&&f==="Cl";},"PbCl₂ は熱水に溶ける"],["NH₃ 水(過剰)",function(i,f){return (i==="Ag"&&(f==="Cl"||f==="OH"))||((i==="Cu"||i==="Zn")&&f==="OH");},"アンミン錯イオンになって溶ける"],
 ["NaOH 水溶液(過剰)",function(i,f){return (i==="Al"||i==="Zn"||i==="Pb")&&f==="OH";},"両性: ヒドロキシド錯イオンになって溶ける"],["希塩酸",function(i,f){return (f==="OH"||f==="CO3")&&i!=="Ag"&&i!=="Pb";},"水酸化物・炭酸塩が溶ける(Ag・Pb は塩化物になって残る)"]];
window.__sg={lv:1,
 nw:function(lv){if(lv)this.lv=lv;var pool=["Ag","Pb","Cu","Fe","Al","Zn","Ba","Ca","Na"],n=this.lv+2,i,j,x;for(i=pool.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=pool[i];pool[i]=pool[j];pool[j]=x;}
  var pick=pool.slice(0,n),ord=["Ag","Pb","Cu","Fe","Al","Zn","Ba","Ca","Na"];pick.sort(function(a,b){return ord.indexOf(a)-ord.indexOf(b);});
  this.C=[{k:"sol",ions:pick.map(function(i){return [i,null];})}];this.sel=0;this.hist=[];this.msg="容器を選んで、加えるものを押そう。";this.steps=0;},
 snap:function(){return JSON.stringify([this.C,this.sel,this.steps,this.msg]);},
 un:function(){if(!this.hist.length)return;var a=JSON.parse(this.hist.pop());this.C=a[0];this.sel=a[1];this.steps=a[2];this.msg="1つ前にもどしました。";this.draw();},
 act:function(r){var c=this.C[this.sel],self=this;if(!c)return;this.hist.push(this.snap());var pr=[],rest=[],t;
  if(c.k==="sol"){t=RS[r];c.ions.forEach(function(q){var f=t[1][q[0]];if(f)pr.push([q[0],f]);else rest.push([q[0],null]);});
   if(!pr.length){this.hist.pop();this.msg=t[0]+" を加えても、沈殿はできない。";this.draw();return;}
   this.steps++;var nm=pr.map(function(q){var p=PF[q[0]][q[1]];return p[0]+"("+p[1]+")";}).join("・");
   this.C.splice(this.sel,1,{k:"ppt",ions:pr,by:t[0]});if(rest.length)this.C.splice(this.sel+1,0,{k:"sol",ions:rest,by:"ろ液"});
   this.msg=t[0]+" → "+nm+" が沈殿。ろ過して分けた。";}
  else{t=RP[r];c.ions.forEach(function(q){if(t[1](q[0],q[1]))rest.push([q[0],null]);else pr.push(q);});
   if(!rest.length){this.hist.pop();this.msg=t[0]+" では、この沈殿は溶けない。";this.draw();return;}
   this.steps++;this.C.splice(this.sel,1);if(pr.length)this.C.splice(this.sel,0,{k:"ppt",ions:pr,by:c.by});this.C.splice(this.sel+(pr.length?1:0),0,{k:"sol",ions:rest,by:t[0]+" に溶けた"});
   this.msg=t[0]+" → "+rest.map(function(q){return IONS[q[0]][0];}).join("・")+" が溶けた("+t[2]+")。";}
  var mi=-1;this.C.forEach(function(x,i){if(x.ions.length>1&&mi<0)mi=i;});this.sel=mi<0?0:mi;this.draw();},
 done:function(){return this.C.every(function(c){return c.ions.length===1;});},
 card:function(c,i){var on=i===this.sel,h='<button class="sgc'+(on?' on':'')+(c.ions.length===1?' one':'')+'" onclick="__sg.sel='+i+';__sg.msg=\'\';__sg.draw()">';
  if(c.k==="sol"){var col=c.ions.length===1&&c.ions[0][0]==="Cu"?"#7FB6F0":"#CFE6F7";h+='<svg viewBox="0 0 60 60" width="54" height="54"><path d="M10 8 V50 Q10 56 16 56 H44 Q50 56 50 50 V8" fill="none" stroke="#8AA3B8" stroke-width="2.4"/><rect x="11.5" y="24" width="37" height="30" rx="4" fill="'+col+'" opacity=".85"/></svg><span class="sgk">溶液</span>';}
  else{var p=PF[c.ions[0][0]][c.ions[0][1]];h+='<svg viewBox="0 0 60 60" width="54" height="54"><path d="M8 12 L52 12 L30 50 Z" fill="#F6F2E6" stroke="#B8A27A" stroke-width="2"/>'+c.ions.map(function(q,k){var pp=PF[q[0]][q[1]];return '<circle cx="'+(22+k*9)+'" cy="'+(22+(k%2)*6)+'" r="6" fill="'+(CD[pp[1]]||"#ccc")+'" stroke="#666" stroke-width=".8"/>';}).join("")+'</svg><span class="sgk">沈殿</span>';}
  h+='<span class="sgi">'+c.ions.map(function(q){var t=IONS[q[0]][0];if(q[1]){var p=PF[q[0]][q[1]];t=p[0]+'<small> '+p[1]+'</small>';}return '<b>'+t+'</b>';}).join(" ")+'</span>';
  if(c.ions.length===1)h+='<span class="sgok">分離 ✓</span>';
  return h+'</button>';},
 box:function(){var self=this,c=this.C[this.sel],h='<div class="sglv">'+[1,2,3,4,5,6,7].map(function(l){return '<button class="sgl'+(l===self.lv?' on':'')+'" onclick="__sg.nw('+l+');__sg.draw()">Lv'+l+'<small>'+(l+2)+'種</small></button>';}).join("")+'</div>';
  h+='<div class="sgtop">金属イオンを1種類ずつに分けよう。<span>操作 <b>'+this.steps+'</b> 回</span></div><div class="sggrid">'+this.C.map(function(c,i){return self.card(c,i);}).join("")+'</div>';
  if(this.done()){h+='<div class="sgwin">クリア! '+this.steps+' 回の操作ですべて分離できた</div><div class="sgbt"><button class="sgb" onclick="__sg.nw('+Math.min(7,this.lv+1)+');__sg.draw()">'+(this.lv<7?'次のレベルへ':'もう一度')+'</button><button class="sgu" onclick="__sg.nw();__sg.draw()">同じレベルで別の問題</button></div>';return h;}
  h+='<p class="sgmsg">'+this.msg+'</p>';
  if(c){var L=c.k==="sol"?RS:RP;h+='<div class="sgh">'+(c.k==="sol"?"選んだ溶液に加える":"選んだ沈殿に加える")+'</div><div class="sgr">'+L.map(function(r,i){return '<button class="sgrb" onclick="__sg.act('+i+')">'+r[0]+'</button>';}).join("")+'</div>';}
  h+='<div class="sgbt"><button class="sgu" onclick="__sg.un()">1つもどす</button><button class="sgu" onclick="__sg.nw();__sg.draw()">はじめから</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("sgbox");if(e)e.innerHTML=this.box();}};
var SGCSS='<style>.sglv{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:10px}.sgl{font:inherit;font-weight:800;font-size:14px;padding:6px 10px;border-radius:10px;border:1.5px solid #8A94A0;background:#fff;color:#333;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.2}.sgl small{font-weight:500;font-size:11px}.sgl.on{background:#3F7FD0;border-color:#3F7FD0;color:#fff}.sgtop{display:flex;justify-content:space-between;font-size:15px;font-weight:700;margin-bottom:8px}.sggrid{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.sgc{font:inherit;color:#222;min-width:150px;max-width:260px;padding:8px 10px;border-radius:12px;border:2px solid #C8CDD3;background:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}.sgc.on{border-color:#E8793B;box-shadow:0 0 0 3px rgba(232,121,59,.25)}.sgc.one{border-color:#3FA57A;background:#EEF8F2}.sgc.one.on{border-color:#E8793B}.sgk{font-size:12px;color:#666}.sgi{font-size:15px;text-align:center}.sgi b{margin:0 3px;white-space:nowrap}.sgi small{font-weight:500;font-size:11px;color:#666}.sgok{font-size:12px;font-weight:800;color:#2E8B57}.sgmsg{text-align:center;margin:12px 0 6px;font-size:15px;color:#333;background:#F4F6F8;border-radius:10px;padding:8px}.sgh{text-align:center;font-weight:800;font-size:14px;color:#E8793B;margin:6px 0}.sgr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.sgrb{font:inherit;font-size:14px;padding:8px 12px;border-radius:10px;border:1.5px solid #3F7FD0;background:#fff;color:#1F4F9A;cursor:pointer}.sgrb:hover{background:#E8F0FC}.sgbt{display:flex;gap:8px;justify-content:center;margin-top:12px}.sgu{font:inherit;font-size:13px;padding:6px 14px;border-radius:99px;border:1.5px solid #8A94A0;background:#fff;color:#444;cursor:pointer}.sgb{font:inherit;font-weight:800;font-size:15px;padding:9px 24px;border-radius:99px;border:0;background:#3FA57A;color:#fff;cursor:pointer}.sgwin{text-align:center;font-size:20px;font-weight:800;color:#2E8B57;margin-top:14px}</style>';
function sgHtml(){__sg.nw(__sg.lv||1);return SGCSS+'<p class="shn" style="margin-top:0">容器(溶液・沈殿)を選んで、加えるものを押す。沈殿はろ過して分けられる。沈殿にも試薬を加えて溶かし分けられる。すべての容器が1種類のイオンになればクリア。レベルが上がるたびに金属イオンが1種類ふえる。</p><div id="sgbox">'+__sg.box()+'</div>';}

SH["金属イオンの分離と確認"]=[
 {t:"沈殿の生成一覧",sub:"第13〜15回",c:"#3F7FD0",html:pptHtml},
 {t:"系統分離の流れ",sub:"第13回で紹介",c:"#8A6FD0",html:sepHtml},
 {t:"沈殿分離ミニゲーム",sub:"Lv1〜7 ・ 金属イオンを分けよう",c:"#E8793B",html:""}];
(function(){var x=SH["金属イオンの分離と確認"][2];delete x.html;Object.defineProperty(x,"html",{get:function(){return sgHtml();},enumerable:true});})();
SH["工業と材料"]=[{t:"工業的製法のまとめ",sub:"第16回で紹介",c:"#C9A227",html:indHtml}];
})();

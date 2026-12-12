/* ========== 理論化学: ★電気分解マスター★(章「物質の変化とエネルギー」の資料) ========== */
(function(){
var SH=window.SHIRYO||(window.SHIRYO={});
var SOL=[["CuSO4","硫酸銅(Ⅱ) CuSO₄ 水溶液","Cu²⁺","SO₄²⁻","#4A9AE0"],["CuCl2","塩化銅(Ⅱ) CuCl₂ 水溶液","Cu²⁺","Cl⁻","#4FB0C8"],["AgNO3","硝酸銀 AgNO₃ 水溶液","Ag⁺","NO₃⁻","#D8E6F0"],
 ["NaCl","塩化ナトリウム NaCl 水溶液","Na⁺","Cl⁻","#D8E6F0"],["KI","ヨウ化カリウム KI 水溶液","K⁺","I⁻","#D8E6F0"],["H2SO4","希硫酸 H₂SO₄","H⁺","SO₄²⁻","#D8E6F0"],["HCl","塩酸 HCl","H⁺","Cl⁻","#D8E6F0"],
 ["NaOH","水酸化ナトリウム NaOH 水溶液","Na⁺","OH⁻","#D8E6F0"],["Na2SO4","硫酸ナトリウム Na₂SO₄ 水溶液","Na⁺","SO₄²⁻","#D8E6F0"],["KNO3","硝酸カリウム KNO₃ 水溶液","K⁺","NO₃⁻","#D8E6F0"],["NaClm","塩化ナトリウム NaCl(融解)","Na⁺","Cl⁻","#F4C08A"]];
var EL={Pt:["白金 Pt","#DDE2E7"],C:["炭素 C","#34343A"],Cu:["銅 Cu","#D98B4C"],Ag:["銀 Ag","#C8CCD0"],Fe:["鉄 Fe","#6E7681"]};
var EQ={Cl:"2Cl⁻ → Cl₂ + 2e⁻",I:"2I⁻ → I₂ + 2e⁻",OH:"4OH⁻ → O₂ + 2H₂O + 4e⁻",W1:"2H₂O → O₂ + 4H⁺ + 4e⁻",Cud:"Cu → Cu²⁺ + 2e⁻",Agd:"Ag → Ag⁺ + e⁻",
 Cu:"Cu²⁺ + 2e⁻ → Cu",Ag:"Ag⁺ + e⁻ → Ag",H:"2H⁺ + 2e⁻ → H₂",W2:"2H₂O + 2e⁻ → H₂ + 2OH⁻",Na:"Na⁺ + e⁻ → Na"};
function sol(id){return SOL.filter(function(s){return s[0]===id;})[0];}
/* 規則: 陽極(酸化)・陰極(還元)で何が起こるか */
function rule(sid,an,ca){var s=sol(sid),A,C,note=[];
 if(an==="Cu"||an==="Ag")A={k:an+"d",p:an==="Cu"?"Cu が溶ける(Cu²⁺)":"Ag が溶ける(Ag⁺)",t:"dis",why:"陽極が Cu・Ag などの金属だと、電極そのものが酸化されて溶け出す(Pt・C は溶けない)"};
 else if(s[3]==="Cl⁻")A={k:"Cl",p:"Cl₂",t:"gas",col:"#C9E86A",why:"Pt・C の陽極では、ハロゲン化物イオン(Cl⁻)が酸化される"};
 else if(s[3]==="I⁻")A={k:"I",p:"I₂",t:"io",why:"Pt・C の陽極では、I⁻ が酸化されて I₂(褐色)ができる"};
 else if(s[3]==="OH⁻")A={k:"OH",p:"O₂",t:"gas",col:"#fff",why:"塩基性の水溶液では、OH⁻ が酸化されて O₂"};
 else{A={k:"W1",p:"O₂",t:"gas",col:"#fff",why:"SO₄²⁻・NO₃⁻ は酸化されにくいので、かわりに水が酸化されて O₂(陽極付近は酸性に)"};note.push("陽極付近で H⁺ がふえて酸性になる");}
 if(s[2]==="Cu²⁺")C={k:"Cu",p:"Cu",t:"dep",col:"#D98B4C",why:"Cu²⁺ はイオン化傾向が小さく、還元されて Cu が析出する"};
 else if(s[2]==="Ag⁺")C={k:"Ag",p:"Ag",t:"dep",col:"#E8ECF0",why:"Ag⁺ は還元されて Ag が析出する"};
 else if(s[2]==="H⁺")C={k:"H",p:"H₂",t:"gas",col:"#fff",why:"酸の水溶液では H⁺ が還元されて H₂"};
 else if(sid==="NaClm")C={k:"Na",p:"Na",t:"dep",col:"#D0D4D8",why:"融解塩には水がないので、Na⁺ がそのまま還元されて Na が得られる"};
 else{C={k:"W2",p:"H₂",t:"gas",col:"#fff",why:"Na⁺・K⁺ はイオン化傾向が大きく還元されないので、かわりに水が還元されて H₂(陰極付近は塩基性に)"};note.push("陰極付近で OH⁻ がふえて塩基性になる(フェノールフタレインで赤)");}
 if((sid==="CuSO4"||sid==="CuCl2")&&an!=="Cu")note.push("Cu²⁺ が減るので、青色がうすくなる");
 if(sid==="CuSO4"&&an==="Cu")note.push("陽極で溶けた分だけ陰極に析出 → Cu²⁺ の濃度は変わらない(銅の電解精錬と同じ)");
 return {A:A,C:C,note:note};}
/* 装置の図(動く) */
function fig(sid,an,ca,blank){var s=sol(sid),r=rule(sid,an,ca),o='<svg viewBox="0 0 560 316" style="width:100%;max-width:780px;height:auto;display:block;margin:0 auto" font-family="inherit">';
 var ax=190,cx=370,liq=s[4],mol=sid==="NaClm";
 if(!blank&&(sid==="CuSO4"||sid==="CuCl2")&&an!=="Cu")liq='<animate attributeName="fill" values="'+s[4]+';#B8D4EA" dur="8s" fill="freeze"/>';
 o+='<rect x="230" y="6" width="100" height="30" rx="6" fill="#2A3038" stroke="#9AA6B2"/><text x="244" y="27" font-size="16" fill="#E85A5A" font-weight="800">＋</text><text x="306" y="27" font-size="18" fill="#5BB8F0" font-weight="800">−</text><text x="280" y="26" font-size="10" text-anchor="middle" fill="#fff">電源</text>';
 o+='<path d="M244 36 V44 H'+(ax)+' V70 M316 36 V44 H'+cx+' V70" fill="none" stroke="#C9A227" stroke-width="2.4"/>';
 /* 電子の流れ: 陽極 → 電源 → 陰極 */
 var ep="M"+ax+" 70 V44 H244 V36 M316 36 V44 H"+cx+" V70";
 [0,.5,1,1.5].forEach(function(d){o+='<circle r="3.2" fill="#F2D12E"><animateMotion dur="2s" begin="-'+d+'s" repeatCount="indefinite" path="M'+ax+' 70 V44 H244"/></circle><circle r="3.2" fill="#F2D12E"><animateMotion dur="2s" begin="-'+d+'s" repeatCount="indefinite" path="M316 44 H'+cx+' V70"/></circle>';});
 o+='<text x="280" y="62" font-size="10" text-anchor="middle" fill="#C9A227">● 電子 e⁻ の流れ</text>';
 o+='<path d="M90 90 V276 Q90 290 104 290 H456 Q470 290 470 276 V90" fill="'+(mol?"#3A2A20":"#DCEBF6")+'" fill-opacity=".25" stroke="#9AA6B2" stroke-width="2.4"/>';
 o+='<rect x="92" y="120" width="376" height="168" rx="4" fill="'+(liq.indexOf("<")===0?s[4]:liq)+'" opacity=".85">'+(liq.indexOf("<")===0?liq:"")+'</rect>';
 if(mol)o+='<text x="280" y="284" font-size="10" text-anchor="middle" fill="#7A3A10">融解(約 800 ℃・水はない)</text>';
 /* イオンの移動 */
 [[150,s[3],ax+12,"#E8793B"],[220,s[3],ax+12,"#E8793B"],[300,s[2],cx-12,"#3F7FD0"],[260,s[2],cx-12,"#3F7FD0"]].forEach(function(q,i){var y=170+i*22,dur=3+i*.4;o+='<text font-size="12" font-weight="800" fill="'+q[3]+'" y="'+y+'" text-anchor="middle">'+q[1]+'<animate attributeName="x" values="'+q[0]+';'+(q[1]===s[2]?(cx-30):(ax+30))+'" dur="'+dur+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" dur="'+dur+'s" repeatCount="indefinite"/></text>';});
 /* 電極 */
 function elec(x,m,shrink){var c=EL[m][1];return '<rect x="'+(x-8)+'" y="70" width="16" height="190" rx="2" fill="'+c+'" stroke="#222" stroke-width="1">'+(shrink?'<animate attributeName="width" values="16;9" dur="8s" fill="freeze"/><animate attributeName="x" values="'+(x-8)+';'+(x-4.5)+'" dur="8s" fill="freeze"/>':'')+'</rect>';}
 o+=elec(ax,an,!blank&&r.A.t==="dis")+elec(cx,ca,false);
 if(blank){o+='<rect x="'+(280-130)+'" y="186" width="260" height="40" rx="20" fill="#fff" fill-opacity=".92" stroke="#2748C0" stroke-width="2"/><text x="280" y="212" font-size="15" font-weight="800" text-anchor="middle" fill="#1A2030">'+s[1].replace(" 水溶液","")+'</text>';}
 o+='<text x="'+ax+'" y="310" font-size="11" text-anchor="middle" fill="#E85A5A" font-weight="800">陽極(＋) '+EL[an][0]+'</text><text x="'+cx+'" y="310" font-size="11" text-anchor="middle" fill="#5BB8F0" font-weight="800">陰極(−) '+EL[ca][0]+'</text>';
 function bub(x,col,side){var b="",i;for(i=0;i<9;i++){var bx=x+side*(12+(i%3)*6),y0=250-(i*17)%110;b+='<circle cx="'+bx+'" cy="'+y0+'" r="'+(2.5+(i%3))+'" fill="'+col+'" fill-opacity=".5" stroke="'+col+'" stroke-width="1.2"><animate attributeName="cy" values="'+y0+';118" dur="'+(1.4+(i%4)*.35)+'s" repeatCount="indefinite"/></circle>';}return b;}
 function lab(x,t,col){return '<rect x="'+(x-46)+'" y="88" width="92" height="22" rx="11" fill="#fff" stroke="'+col+'" stroke-width="2"/><text x="'+x+'" y="104" font-size="12" font-weight="800" text-anchor="middle" fill="#1A2030">'+t+'</text>';}
 if(blank)return o+'</svg>';
 if(r.A.t==="gas")o+=bub(ax,r.A.col==="#fff"?"#E8F4FF":r.A.col,1)+lab(ax-58,"☁ "+r.A.p,"#E85A5A");
 if(r.A.t==="io")o+='<ellipse cx="'+(ax+30)+'" cy="210" rx="34" ry="60" fill="#8B4A1A" opacity="0"><animate attributeName="opacity" values="0;.55" dur="6s" fill="freeze"/></ellipse>'+lab(ax-58,"I₂(褐色)","#E85A5A");
 if(r.A.t==="dis")o+=lab(ax-58,an==="Cu"?"Cu²⁺ が溶け出す":"Ag⁺ が溶け出す","#E85A5A");
 if(r.C.t==="gas")o+=bub(cx,"#E8F4FF",-1)+lab(cx+58,"☁ "+r.C.p,"#5BB8F0");
 if(r.C.t==="dep")o+='<rect x="'+(cx+8)+'" y="150" width="0" height="110" fill="'+r.C.col+'" stroke="#555" stroke-width=".6"><animate attributeName="width" values="0;7" dur="8s" fill="freeze"/></rect><rect x="'+(cx-8)+'" y="150" width="0" height="110" fill="'+r.C.col+'" stroke="#555" stroke-width=".6"><animate attributeName="width" values="0;7" dur="8s" fill="freeze"/><animate attributeName="x" values="'+(cx-8)+';'+(cx-15)+'" dur="8s" fill="freeze"/></rect>'+lab(cx+58,"□ "+r.C.p+" が析出","#5BB8F0");
 return o+'</svg>';}
function eqBox(r){return '<div class="emq"><div class="ema"><b>陽極(酸化)</b>'+EQ[r.A.k]+'<small>'+r.A.why+'</small></div><div class="emc"><b>陰極(還元)</b>'+EQ[r.C.k]+'<small>'+r.C.why+'</small></div></div>'+(r.note.length?'<p class="emn">'+r.note.join("<br>")+'</p>':'');}
function anOK(sid){return sid==="NaClm"?["C"]:["Pt","C","Cu","Ag"];}
function caOK(sid){return sid==="NaClm"?["C","Fe"]:["Pt","C","Cu","Fe"];}
window.__em={m:"see",sid:"CuSO4",an:"Pt",ca:"Pt",q:null,ok:0,n:0,
 setm:function(m){this.m=m;if(m!=="see")this.nq();this.draw();},
 pick:function(k,v){this[k]=v;if(k==="sid"){if(anOK(v).indexOf(this.an)<0)this.an=anOK(v)[0];if(caOK(v).indexOf(this.ca)<0)this.ca=caOK(v)[0];}this.draw();},
 nq:function(){var s=SOL[Math.floor(Math.random()*SOL.length)][0],a=anOK(s),c=caOK(s),an=Math.random()<.7?(a.indexOf("Pt")>=0?(Math.random()<.5?"Pt":"C"):a[0]):a[Math.floor(Math.random()*a.length)];
  this.q={sid:s,an:an,ca:c[Math.floor(Math.random()*c.length)],a:null,c:null,done:false};
  if(this.m==="eq"){var r=rule(s,an,this.q.ca),sh=function(a){var i,j,x;for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=a[i];a[i]=a[j];a[j]=x;}return a;};
   var pk=function(pool,must){var o=[];must.forEach(function(m){if(o.indexOf(m)<0)o.push(m);});sh(pool.slice()).forEach(function(k){if(o.length<5&&o.indexOf(k)<0)o.push(k);});return sh(o);};
   this.q.oa=pk(["Cl","I","OH","W1","Cud","Agd","W2"],[r.A.k,"W1"]);this.q.oc=pk(["Cu","Ag","H","W2","Na","W1"],[r.C.k,"W2"]);}},
 ans:function(side,v){if(this.q.done)return;this.q[side]=v;this.draw();},
 jd:function(){var q=this.q,r=rule(q.sid,q.an,q.ca);if(!q.a||!q.c)return;var A=this.m==="eq"?r.A.k:r.A.p,C=this.m==="eq"?r.C.k:r.C.p;q.ra=q.a===A;q.rc=q.c===C;q.done=true;this.n++;if(q.ra&&q.rc)this.ok++;this.draw();},
 btn:function(k,v,t,on){return '<button class="emb'+(on?' on':'')+'" onclick="__em.pick(\''+k+'\',\''+v+'\')">'+t+'</button>';},
 box:function(){var self=this,h='<div class="emtab">'+[["see","① 観察モード"],["pred","② 陽極・陰極をあてる"],["eq","③ ハイレベル: イオン反応式を選ぶ"]].map(function(t){return '<button class="emt'+(self.m===t[0]?' on':'')+'" onclick="__em.setm(\''+t[0]+'\')">'+t[1]+'</button>';}).join("")+'</div>';
  if(this.m==="see"){var r0=rule(this.sid,this.an,this.ca);h+='<div class="emfig">'+fig(this.sid,this.an,this.ca)+'</div>'+eqBox(r0)+'<div class="emh">水溶液を選ぶ</div><div class="emr">'+SOL.map(function(s){return self.btn("sid",s[0],s[1],self.sid===s[0]);}).join("")+'</div>';
   h+='<div class="emh">陽極(＋)の極板</div><div class="emr">'+anOK(this.sid).map(function(e){return self.btn("an",e,EL[e][0],self.an===e);}).join("")+'</div><div class="emh">陰極(−)の極板</div><div class="emr">'+caOK(this.sid).map(function(e){return self.btn("ca",e,EL[e][0],self.ca===e);}).join("")+'</div>';
   return h;}
  var q=this.q,r=rule(q.sid,q.an,q.ca),s=sol(q.sid);
  h+='<div class="emsc">正解 <b>'+this.ok+'</b> / '+this.n+'</div><div class="emfig">'+fig(q.sid,q.an,q.ca,!q.done)+'</div>';
  var AO,CO;if(this.m==="pred"){AO=["Cl₂","O₂","I₂","Cu が溶ける(Cu²⁺)","Ag が溶ける(Ag⁺)"];CO=["H₂","Cu","Ag","Na","O₂"];}else{AO=q.oa;CO=q.oc;}
  function row(side,opts,right){return '<div class="emcol">'+opts.map(function(o){var t=self.m==="eq"?EQ[o]:o,cls="emo";if(q[side]===o)cls+=" on";if(q.done){if(o===right)cls+=" ok";else if(q[side]===o)cls+=" ng";}return '<button class="'+cls+'" onclick="__em.ans(\''+side+'\',\''+o.replace(/'/g,"")+'\')">'+t+'</button>';}).join("")+'</div>';}
  h+='<div class="emlr"><div><div class="emh" style="color:#E85A5A">陽極(＋) '+EL[q.an][0]+(this.m==="eq"?' ・ 酸化の式':' で起こること')+'</div>'+row("a",AO,this.m==="eq"?r.A.k:r.A.p)+'</div><div><div class="emh" style="color:#2E7DC0">陰極(−) '+EL[q.ca][0]+(this.m==="eq"?' ・ 還元の式':' で起こること')+'</div>'+row("c",CO,this.m==="eq"?r.C.k:r.C.p)+'</div></div>';
  if(!q.done)h+='<div class="emgo"><button class="emj" onclick="__em.jd()"'+(q.a&&q.c?'':' disabled')+'>判定する</button></div>';
  else h+='<div class="emres '+(q.ra&&q.rc?'p':'')+'">'+(q.ra&&q.rc?'正解!':'陽極 '+(q.ra?'○':'×')+' ・ 陰極 '+(q.rc?'○':'×'))+'</div>'+eqBox(r)+'<div class="emgo"><button class="emj" onclick="__em.nq();__em.draw()">次の問題</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("embox");if(e)e.innerHTML=this.box();}};
var CSS='<style>.emtab{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.emt{font:inherit;font-weight:800;font-size:14px;padding:8px 14px;border-radius:99px;border:2px solid #2748C0;background:#fff;color:#2748C0;cursor:pointer}.emt.on{background:#2748C0;color:#fff}.emh{font-weight:800;font-size:14px;margin:10px 0 4px}.emr{display:flex;flex-wrap:wrap;gap:6px}.emb,.emo{font:inherit;font-size:13.5px;padding:6px 11px;border-radius:10px;border:1.5px solid #9AA6B2;background:#fff;color:#222;cursor:pointer}.emb.on,.emo.on{border-color:#E8793B;background:#FFF2E6;font-weight:800}.emo.ok{border-color:#3FA57A;background:#E4F4EC;font-weight:800}.emo.ng{border-color:#D0453A;background:#FBE6E4}.emfig{margin:12px 0 4px;padding:8px;border-radius:12px;background:#1E2430}.emlr{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:6px}.emcol{display:flex;flex-direction:column;gap:6px}.emcol .emo{text-align:left;font-size:15px;padding:9px 12px}.emlr>div:first-child .emo.on{border-color:#E85A5A;background:#FDECEC}.emlr>div:last-child .emo.on{border-color:#2E7DC0;background:#E8F2FC}.emlr .emo.ok{border-color:#3FA57A;background:#E4F4EC;font-weight:800}.emlr .emo.ng{border-color:#D0453A;background:#FBE6E4;text-decoration:line-through}.emq{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}@media (max-width:640px){.emq{grid-template-columns:1fr}}.ema,.emc{border-radius:12px;padding:10px 12px;font-size:17px;font-weight:800}.ema{border:2px solid #E85A5A;background:rgba(232,90,90,.08)}.emc{border:2px solid #5BB8F0;background:rgba(91,184,240,.1)}.ema b,.emc b{display:block;font-size:12px;margin-bottom:2px}.ema b{color:#D0453A}.emc b{color:#2E7DC0}.ema small,.emc small{display:block;font-size:12.5px;font-weight:500;margin-top:4px;line-height:1.6}.emn{font-size:14px;margin:8px 0 0;color:#B0562C;font-weight:700}.emsc{text-align:right;font-size:14px}.emqq{font-size:20px;font-weight:800;text-align:center;padding:12px;border-radius:12px;border:2px solid #2748C0;background:rgba(39,72,192,.06);margin:4px 0}.emqq small{display:block;font-size:13px;font-weight:600;margin-top:4px}.emgo{text-align:center;margin-top:12px}.emj{font:inherit;font-weight:800;font-size:16px;padding:9px 26px;border-radius:99px;border:0;background:#2748C0;color:#fff;cursor:pointer}.emj:disabled{opacity:.4}.emres{text-align:center;font-size:20px;font-weight:800;color:#D0601E;margin-top:12px}.emres.p{color:#2E8B57}</style>';
function emHtml(){__em.m="see";return CSS+'<p class="shn" style="margin-top:0">① 水溶液と極板を選ぶと、電気分解のようすが見られる。② 出てきた水溶液で、陽極・陰極に何ができるかをあてる。③ ハイレベル: 陽極・陰極で起こる反応をイオン反応式で選ぶ。</p><div id="embox">'+__em.box()+'</div>';}
var x={t:"★電気分解マスター★",sub:"ミニゲーム ・ 第13・14回",c:"#2748C0"};Object.defineProperty(x,"html",{get:emHtml,enumerable:true});
(SH["物質の変化とエネルギー"]=SH["物質の変化とエネルギー"]||[]).push(x);
})();

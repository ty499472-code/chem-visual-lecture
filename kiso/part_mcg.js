/* ========== 無機化学の資料: 錯イオン名前ゲーム(名前 ⇄ 化学式) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var MET={Ag:{n:"銀",ox:[1],c:"#C9D1DA"},Cu:{n:"銅",ox:[2],c:"#E8793B"},Zn:{n:"亜鉛",ox:[2],c:"#8FD0FF"},Fe:{n:"鉄",ox:[2,3],c:"#C0675A"},Ni:{n:"ニッケル",ox:[2],c:"#7FD1A0"},Co:{n:"コバルト",ox:[2,3],c:"#6A8CFF"},Al:{n:"アルミン",ox:[3],c:"#B9C4D8"}},
 MK=["Ag","Cu","Zn","Fe","Ni","Co","Al"],
 LIG={NH3:{f:"NH₃",p:1,q:0,n:"アンミン"},H2O:{f:"H₂O",p:1,q:0,n:"アクア"},OH:{f:"OH",p:1,q:-1,n:"ヒドロキシド"},CN:{f:"CN",p:1,q:-1,n:"シアニド"},Cl:{f:"Cl",p:0,q:-1,n:"クロリド"},S2O3:{f:"S₂O₃",p:1,q:-2,n:"チオスルファト"}},
 LK=["NH3","H2O","OH","CN","Cl","S2O3"],
 NUM=["ジ","トリ","テトラ","ペンタ","ヘキサ"],RO=["Ⅰ","Ⅱ","Ⅲ","なし"],
 /* [金属,酸化数,配位子,数,名前] */
 Q=[["Ag",1,"NH3",2,"ジアンミン銀(Ⅰ)イオン"],["Cu",2,"NH3",4,"テトラアンミン銅(Ⅱ)イオン"],["Zn",2,"NH3",4,"テトラアンミン亜鉛(Ⅱ)イオン"],["Cu",2,"H2O",4,"テトラアクア銅(Ⅱ)イオン"],
  ["Zn",2,"OH",4,"テトラヒドロキシド亜鉛(Ⅱ)酸イオン"],["Al",3,"OH",4,"テトラヒドロキシドアルミン酸イオン"],["Fe",2,"CN",6,"ヘキサシアニド鉄(Ⅱ)酸イオン"],["Fe",3,"CN",6,"ヘキサシアニド鉄(Ⅲ)酸イオン"],
  ["Fe",2,"H2O",6,"ヘキサアクア鉄(Ⅱ)イオン"],["Fe",3,"H2O",6,"ヘキサアクア鉄(Ⅲ)イオン"],["Ni",2,"NH3",6,"ヘキサアンミンニッケル(Ⅱ)イオン"],["Co",3,"NH3",6,"ヘキサアンミンコバルト(Ⅲ)イオン"],
  ["Co",2,"H2O",6,"ヘキサアクアコバルト(Ⅱ)イオン"],["Ag",1,"CN",2,"ジシアニド銀(Ⅰ)酸イオン"],["Ni",2,"CN",4,"テトラシアニドニッケル(Ⅱ)酸イオン"],["Cu",2,"Cl",4,"テトラクロリド銅(Ⅱ)酸イオン"],
  ["Zn",2,"CN",4,"テトラシアニド亜鉛(Ⅱ)酸イオン"],["Ag",1,"S2O3",2,"ビス(チオスルファト)銀(Ⅰ)酸イオン",1]];
var SUP={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"},SUB={"2":"₂","3":"₃","4":"₄","5":"₅","6":"₆"};
function chg(m,ox,l,n){return ox+LIG[l].q*n;}
function fml(m,ox,l,n){var L=LIG[l],z=chg(m,ox,l,n),s="["+m+(L.p?"("+L.f+")":L.f)+(n>1?SUB[n]:"")+"]";if(z)s+=(Math.abs(z)>1?SUP[Math.abs(z)]:"")+(z>0?"⁺":"⁻");return s;}
function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
/* 図: 中心金属のまわりに配位子 n 個 */
function fig(m,ox,l,n){var o='',cx=200,cy=120,R=78,i;
 if(l&&n){for(i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#9AA6B2" stroke-width="4"/>';}
  for(i=0;i<n;i++){var a2=-Math.PI/2+i*2*Math.PI/n,x2=cx+R*Math.cos(a2),y2=cy+R*Math.sin(a2),L=LIG[l];o+='<circle cx="'+x2.toFixed(1)+'" cy="'+y2.toFixed(1)+'" r="24" fill="#5D8DFF" stroke="#fff" stroke-width="2"/><text x="'+x2.toFixed(1)+'" y="'+(y2+5).toFixed(1)+'" font-size="'+(L.f.length>3?11:14)+'" font-weight="800" text-anchor="middle" fill="#fff">'+L.f+(L.q?(L.q===-2?"²⁻":"⁻"):"")+'</text>';}}
 if(m){o+='<circle cx="'+cx+'" cy="'+cy+'" r="32" fill="'+MET[m].c+'" stroke="#fff" stroke-width="2.4"/><text x="'+cx+'" y="'+(cy+6)+'" font-size="18" font-weight="800" text-anchor="middle" fill="#1A2030">'+m+(ox>1?SUP[ox]:"")+'⁺</text>';}
 else o+='<circle cx="'+cx+'" cy="'+cy+'" r="32" fill="none" stroke="#9AA6B2" stroke-width="2" stroke-dasharray="5 4"/><text x="'+cx+'" y="'+(cy+5)+'" font-size="13" text-anchor="middle" fill="#9AA6B2">中心金属</text>';
 return '<svg viewBox="0 0 400 240" style="width:100%;max-width:420px;display:block;margin:0 auto">'+o+'</svg>';}
window.__cg={mode:0,
 start:function(m){this.mode=m;this.ord=sh(Q.map(function(x,i){return i;}).filter(function(i){return m===0||!Q[i][5];}));this.k=0;this.ok=0;this.done=0;this.reset();},
 reset:function(){this.st={m:"",ox:0,l:"",n:0,num:-1,ln:-1,mn:-1,ro:-1,acid:0,res:null};},
 q:function(){return Q[this.ord[this.k]];},
 name:function(){var s=this.st;if(s.num<0&&s.ln<0&&s.mn<0)return "";return (s.num>=0?NUM[s.num]:"□")+(s.ln>=0?LIG[LK[s.ln]].n:"□")+(s.mn>=0?MET[MK[s.mn]].n:"□")+(s.ro>=0&&s.ro<3?"("+RO[s.ro]+")":"")+(s.acid===1?"酸":"")+"イオン";},
 box:function(){var s=this.st,q=this.q(),self=this,h='<div class="cgtab"><button class="cgt'+(this.mode===0?" on":"")+'" onclick="__cg.sw(0)">名前 → 化学式</button><button class="cgt'+(this.mode===1?" on":"")+'" onclick="__cg.sw(1)">化学式 → 名前</button></div>';
  h+='<div class="cgtop"><span>第 <b>'+(this.k+1)+'</b> / '+this.ord.length+' 問</span><span>正解 <b>'+this.ok+'</b> / '+this.done+'</span></div>';
  if(this.mode===0){
   h+='<div class="cgq">'+q[4]+'</div><p class="cgsub">この錯イオンをつくろう</p>';
   h+=fig(s.m,s.ox,s.l,s.n)+'<div class="cgans'+(s.res?(s.res==="ok"?" ok":" ng"):"")+'">'+(s.m&&s.l?fml(s.m,s.ox,s.l,s.n):'<span style="opacity:.45">化学式がここにできる</span>')+'</div>';
   if(!s.res){
    h+='<div class="cgst"><span class="cgn">①</span><b>中心金属</b><small>Fe・Co は押すたびに酸化数(Ⅱ・Ⅲ)が変わる</small></div><div class="cgrow">'+MK.map(function(k){var M=MET[k],on=s.m===k;return '<button class="cgc'+(on?" on":"")+'" onclick="__cg.met(\''+k+'\')">'+k+(on?(s.ox>1?SUP[s.ox]:"")+"⁺":(M.ox.length>1?"²⁺/³⁺":(M.ox[0]>1?SUP[M.ox[0]]:"")+"⁺"))+'<small>'+M.n+(k==="Al"?"(アルミニウム)":"")+'</small></button>';}).join("")+'</div>';
    h+='<div class="cgst"><span class="cgn">②</span><b>配位子</b><small>押すたびに 2 → 3 → 4 → 5 → 6 個とくっつく</small></div><div class="cgrow">'+LK.map(function(k){var L=LIG[k],on=s.l===k;return '<button class="cgc'+(on?" on":"")+'" onclick="__cg.lig(\''+k+'\')">'+L.f+(L.q?(L.q===-2?"²⁻":"⁻"):"")+(on?' ×'+s.n:'')+'<small>'+L.n+'</small></button>';}).join("")+'</div>';}
  }else{
   h+='<div class="cgq">'+fml(q[0],q[1],q[2],q[3])+'</div><p class="cgsub">この錯イオンの名前をつくろう(押すたびに切り替わる)</p>';
   h+='<div class="cgans'+(s.res?(s.res==="ok"?" ok":" ng"):"")+'">'+(this.name()||'<span style="opacity:.45">名前がここにできる</span>')+'</div>';
   if(!s.res){
    var B=[["num","数",s.num>=0?NUM[s.num]:"数を選ぶ"],["ln","配位子",s.ln>=0?LIG[LK[s.ln]].n:"配位子を選ぶ"],["mn","中心元素",s.mn>=0?MET[MK[s.mn]].n:"元素を選ぶ"],["ro","酸化数",s.ro>=0?(s.ro<3?"("+RO[s.ro]+")":"なし"):"酸化数を選ぶ"],["acid","酸",s.acid===1?"酸":"なし"]];
    h+='<div class="cgrow cgbig">'+B.map(function(b){return '<button class="cgc tg'+((s[b[0]]>=0&&!(b[0]==="acid"&&!s.acid))?" on":"")+'" onclick="__cg.tg(\''+b[0]+'\')"><small>'+b[1]+'</small>'+b[2]+'</button>';}).join("")+'</div><p class="cgsub" style="margin-top:6px">数 → 配位子 → 中心元素 → (酸化数) → (酸) → イオン の順に並ぶ</p>';}
  }
  if(s.res){h+='<div class="cgres">'+(s.res==="ok"?"○ 正解!":"× 正しくは <b>"+(this.mode===0?fml(q[0],q[1],q[2],q[3]):q[4])+"</b>")+'</div><p class="cgexp">'+this.exp(q)+'</p><div class="cgbt"><button class="cgb" onclick="__cg.nx()">'+(this.k<this.ord.length-1?"次の問題":"もう一度")+'</button></div>';}
  else h+='<div class="cgbt"><button class="cgb" onclick="__cg.jd()">決定</button><button class="cgb sub" onclick="__cg.reset();__cg.draw()">やり直す</button></div>';
  return h;},
 exp:function(q){var L=LIG[q[2]],z=chg(q[0],q[1],q[2],q[3]);return fml(q[0],q[1],q[2],q[3])+' = '+q[4]+'<br>電荷: '+q[0]+'('+(q[0]==="Al"?"+3":"+"+q[1])+') + '+L.f+'('+(L.q||0)+') × '+q[3]+' = '+(z>0?"+":"")+z+(z<0?' → 陰イオンなので「酸」をつける':'');},
 draw:function(){var e=document.getElementById("cgbox");if(e)e.innerHTML=this.box();},
 sw:function(m){this.start(m);this.draw();},
 met:function(k){var s=this.st,M=MET[k];if(s.m===k&&M.ox.length>1){var i=M.ox.indexOf(s.ox);s.ox=M.ox[(i+1)%M.ox.length];}else{s.m=k;s.ox=M.ox[0];}this.draw();},
 lig:function(k){var s=this.st;if(s.l===k)s.n=s.n>=6?2:s.n+1;else{s.l=k;s.n=2;}this.draw();},
 tg:function(k){var s=this.st,N={num:5,ln:5,mn:7,ro:4,acid:2}[k];s[k]=(s[k]+1)%N;this.draw();},
 jd:function(){var s=this.st,q=this.q(),ok;
  if(this.mode===0)ok=s.m===q[0]&&s.ox===q[1]&&s.l===q[2]&&s.n===q[3];else ok=this.name()===q[4];
  if(this.mode===0&&!(s.m&&s.l))return;if(this.mode===1&&!this.name())return;
  s.res=ok?"ok":"ng";this.done++;if(ok)this.ok++;this.draw();},
 nx:function(){if(this.k>=this.ord.length-1)this.start(this.mode);else{this.k++;this.reset();}this.draw();}};
var CGCSS='<style>.cgtab{display:flex;gap:8px;justify-content:center;margin-bottom:10px}.cgt{font:inherit;font-weight:800;font-size:15px;padding:8px 18px;border-radius:999px;border:2px solid #C8CDD3;background:#fff;color:#1A2030;cursor:pointer}.cgt.on{background:#E8793B;border-color:#E8793B;color:#fff}.cgtop{display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px}.cgq{font-size:24px;font-weight:800;text-align:center;padding:12px;border-radius:12px;border:2px solid #E8793B;background:rgba(232,121,59,.1)}.cgsub{text-align:center;margin:6px 0;font-size:14px;opacity:.85}.cgans{margin:8px 0;text-align:center;font-size:26px;font-weight:800;padding:10px;border-radius:12px;border:2px dashed #9AA6B2;min-height:30px}.cgans.ok{border:2px solid #3FA57A;background:rgba(63,165,122,.15)}.cgans.ng{border:2px solid #D0453A;background:rgba(208,69,58,.12)}.cgst{display:flex;align-items:baseline;gap:8px;margin:10px 0 6px;font-size:15px}.cgst small{font-size:12.5px;opacity:.75}.cgn{color:#E8793B;font-weight:800;font-size:18px}.cgrow{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}.cgc{font:inherit;font-weight:800;font-size:16px;padding:7px 12px;border-radius:10px;border:2px solid #C8CDD3;background:#fff;color:#1A2030;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.25;min-width:64px}.cgc small{font-size:11px;font-weight:600;color:#666}.cgc.on{border-color:#E8793B;background:#FDEBDD}.cgbig .cgc{font-size:19px;min-width:110px;padding:10px 14px}.cgbt{text-align:center;margin-top:14px;display:flex;gap:10px;justify-content:center}.cgb{font:inherit;font-weight:800;font-size:17px;padding:10px 28px;border-radius:12px;border:none;background:#E8793B;color:#fff;cursor:pointer}.cgb.sub{background:#8A93A8}.cgres{text-align:center;font-size:20px;font-weight:800;margin:6px 0}.cgexp{text-align:center;margin:4px 0;font-size:15px;line-height:1.8}</style>';
function cgHtml(){__cg.start(0);return CGCSS+'<p class="shn" style="margin-top:0">名前から錯イオンをつくる・化学式から名前をつくる、の 2 つのモード。陰イオンになる錯イオンは「〜酸イオン」。</p><div id="cgbox">'+__cg.box()+'</div>';}
var it={t:"錯イオン名前ゲーム",sub:"名前 ⇄ 化学式 ・ 押して組み立てる",c:"#D0453A"};Object.defineProperty(it,"html",{get:function(){return cgHtml();},enumerable:true});
SH["金属元素"]=(SH["金属元素"]||[]).concat([it]);
})();

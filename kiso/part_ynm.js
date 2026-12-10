/* ========== 有機化学の資料: 命名50選クイズ(後ろから名前を組み立てる) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
/* 構造: c=主鎖の C の数(横一列), d=[[i,結合次数]] i と i+1 の結合, s=[[i,向き,元素,次数,さらに先の元素]], R=1 なら右端が 1 番 */
var NM=[
 ["メタン",{c:1}],["エタン",{c:2}],["プロパン",{c:3}],["ブタン",{c:4}],["ペンタン",{c:5}],["ヘキサン",{c:6}],
 ["2-メチルプロパン",{c:3,s:[[1,"u","C"]]}],["2-メチルブタン",{c:4,s:[[1,"u","C"]]}],["2,2-ジメチルプロパン",{c:3,s:[[1,"u","C"],[1,"d","C"]]}],
 ["2,3-ジメチルブタン",{c:4,s:[[1,"u","C"],[2,"u","C"]]}],["3-メチルペンタン",{c:5,s:[[2,"u","C"]]}],["3-エチルペンタン",{c:5,s:[[2,"u","C",1,"C"]]}],
 ["3-エチル-2-メチルペンタン",{c:5,s:[[1,"u","C"],[2,"d","C",1,"C"]]},"違う置換基はアルファベット順(エチル → メチル)に並べる。"],
 ["エテン",{c:2,d:[[0,2]]},"慣用名はエチレン。"],["プロペン",{c:3,d:[[0,2]]},"C 3 個の二重結合は位置が 1 つに決まるので番号は不要。"],["1-ブテン",{c:4,d:[[0,2]]}],["2-ブテン",{c:4,d:[[1,2]]}],
 ["2-メチルプロペン",{c:3,d:[[0,2]],s:[[1,"u","C"]]}],["1-ペンテン",{c:5,d:[[0,2]]}],["2-ペンテン",{c:5,d:[[1,2]]}],
 ["3-メチル-1-ブテン",{c:4,d:[[0,2]],s:[[2,"u","C"]]},"二重結合の番号を小さくする方が、置換基より優先。"],["2-メチル-2-ブテン",{c:4,d:[[1,2]],s:[[1,"u","C"]]}],
 ["エチン",{c:2,d:[[0,3]]},"慣用名はアセチレン。"],["プロピン",{c:3,d:[[0,3]]}],["1-ブチン",{c:4,d:[[0,3]]}],["2-ブチン",{c:4,d:[[1,3]]}],
 ["メタノール",{c:1,s:[[0,"r","O"]]}],["エタノール",{c:2,s:[[1,"r","O"]],R:1}],["1-プロパノール",{c:3,s:[[2,"r","O"]],R:1}],["2-プロパノール",{c:3,s:[[1,"u","O"]]}],
 ["1-ブタノール",{c:4,s:[[3,"r","O"]],R:1}],["2-ブタノール",{c:4,s:[[1,"u","O"]]}],
 ["2-メチル-1-プロパノール",{c:3,s:[[2,"r","O"],[1,"u","C"]],R:1},"OH のつく C を 1 番にする。"],["2-メチル-2-プロパノール",{c:3,s:[[1,"u","O"],[1,"d","C"]]}],
 ["3-メチル-2-ブタノール",{c:4,s:[[1,"u","O"],[2,"d","C"]]},"OH の番号を小さくする端から数える。"],["3-ペンタノール",{c:5,s:[[2,"u","O"]]}],
 ["メタナール",{c:1,s:[[0,"u","O",2],[0,"r","H"],[0,"l","H"]]},"慣用名はホルムアルデヒド。"],["エタナール",{c:2,s:[[1,"u","O",2],[1,"r","H"]],R:1},"慣用名はアセトアルデヒド。"],
 ["プロパナール",{c:3,s:[[2,"u","O",2],[2,"r","H"]],R:1},"アルデヒドの −CHO はいつも 1 番なので番号は不要。"],["2-メチルプロパナール",{c:3,s:[[2,"u","O",2],[2,"r","H"],[1,"d","C"]],R:1}],
 ["プロパノン",{c:3,s:[[1,"u","O",2]]},"慣用名はアセトン。"],["ブタノン",{c:4,s:[[1,"u","O",2]]},"C 4 個のケトンは位置が 1 つに決まるので番号は不要。"],["2-ペンタノン",{c:5,s:[[1,"u","O",2]]}],["3-ペンタノン",{c:5,s:[[2,"u","O",2]]}],
 ["メタン酸",{c:1,s:[[0,"u","O",2],[0,"r","O"],[0,"l","H"]]},"慣用名はギ酸。"],["エタン酸",{c:2,s:[[1,"u","O",2],[1,"r","O"]],R:1},"慣用名は酢酸。"],["プロパン酸",{c:3,s:[[2,"u","O",2],[2,"r","O"]],R:1}],
 ["2-メチルプロパン酸",{c:3,s:[[2,"u","O",2],[2,"r","O"],[1,"d","C"]],R:1},"−COOH の C が 1 番。"],
 ["ジクロロメタン",{c:1,s:[[0,"r","Cl"],[0,"l","Cl"]]}],["1,2-ジクロロエタン",{c:2,s:[[0,"l","Cl"],[1,"r","Cl"]]}]];
var STEM=["メタ","エタ","プロパ","ブタ","ペンタ","ヘキサ"],
 SUF=[["an","アン","アルカン"],["en","エン","アルケン"],["in","イン","アルキン"],["ol","オール","アルコール"],["al","アール","アルデヒド"],["on","オン","ケトン"],["ac","酸","カルボン酸"]],
 FORM={an:["メタン","エタン","プロパン","ブタン","ペンタン","ヘキサン"],en:["メテン","エテン","プロペン","ブテン","ペンテン","ヘキセン"],in:["メチン","エチン","プロピン","ブチン","ペンチン","ヘキシン"],
  ol:["メタノール","エタノール","プロパノール","ブタノール","ペンタノール","ヘキサノール"],al:["メタナール","エタナール","プロパナール","ブタナール","ペンタナール","ヘキサナール"],
  on:["メタノン","エタノン","プロパノン","ブタノン","ペンタノン","ヘキサノン"],ac:["メタン酸","エタン酸","プロパン酸","ブタン酸","ペンタン酸","ヘキサン酸"]},
 SUB=["メチル","エチル","クロロ"],MUL=["","","ジ","トリ","テトラ"];
var DV={u:[0,-1],d:[0,1],r:[1,0],l:[-1,0]},GAP=52;
function nmSvg(m,num){var A=[],B=[],deg=[],i,c=m.c;
 for(i=0;i<c;i++){A.push(["C",i*GAP,0]);deg.push(0);}
 for(i=0;i<c-1;i++){var o=1;(m.d||[]).forEach(function(d){if(d[0]===i)o=d[1];});B.push([i,i+1,o]);}
 (m.s||[]).forEach(function(s){var v=DV[s[1]],p=A[s[0]],k=A.length;A.push([s[2],p[1]+v[0]*GAP,p[2]+v[1]*GAP]);B.push([s[0],k,s[3]||1]);if(s[4]){A.push([s[4],p[1]+v[0]*GAP*2,p[2]+v[1]*GAP*2]);B.push([k,k+1,1]);}});
 /* O の単結合 1 本は OH と書く */
 A.forEach(function(a,j){if(a[0]!=="O")return;var n=0;B.forEach(function(b){if(b[0]===j||b[1]===j)n+=b[2];});if(n===1)a[0]="OH";});
 var xs=A.map(function(a){return a[1];}),ys=A.map(function(a){return a[2];}),x0=Math.min.apply(null,xs)-34,x1=Math.max.apply(null,xs)+34,y0=Math.min.apply(null,ys)-34,y1=Math.max.apply(null,ys)+34,o="";
 B.forEach(function(b){var p=A[b[0]],q=A[b[1]],dx=q[1]-p[1],dy=q[2]-p[2],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,sh=function(a){return a[0].length>1?15:10;},n=b[2],k;
  for(k=0;k<n;k++){var off=(k-(n-1)/2)*5;o+='<line x1="'+(p[1]+ux*sh(p)-uy*off).toFixed(1)+'" y1="'+(p[2]+uy*sh(p)+ux*off).toFixed(1)+'" x2="'+(q[1]-ux*sh(q)-uy*off).toFixed(1)+'" y2="'+(q[2]-uy*sh(q)+ux*off).toFixed(1)+'" stroke="currentColor" stroke-width="2"/>';}});
 A.forEach(function(a){var col=a[0]==="C"?"currentColor":(a[0]==="Cl"?"#3FA57A":(a[0]==="H"?"currentColor":"#D0453A"));o+='<text x="'+a[1]+'" y="'+(a[2]+6)+'" font-size="18" font-weight="800" text-anchor="middle" fill="'+col+'">'+a[0]+'</text>';});
 if(num)for(i=0;i<c;i++){var n=m.R?c-i:i+1,x=i*GAP-15,y=-19;o+='<circle cx="'+x+'" cy="'+y+'" r="9" fill="#3FA57A"/><text x="'+x+'" y="'+(y+4)+'" font-size="11" font-weight="800" text-anchor="middle" fill="#fff">'+n+'</text>';}
 return '<svg viewBox="'+x0+' '+y0+' '+(x1-x0)+' '+(y1-y0)+'" style="width:'+Math.min(100,(x1-x0)/3.4)+'%;max-height:230px;display:block;margin:0 auto">'+o+'</svg>';}
function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function LB(x){var z=x.l.every(function(n){return !n;});return (z?"":x.l.join(",")+"-")+MUL[x.l.length]+x.t;}
window.__nm={
 start:function(){this.ord=sh(NM.map(function(x,i){return i;}));this.k=0;this.ok=0;this.done=0;this.reset();},
 reset:function(){this.st={stem:-1,suf:"",loc:"",subs:[],ty:"",ll:[],res:null};},
 base:function(){var s=this.st;if(s.stem<0)return "";return FORM[s.suf||"an"][s.stem];},
 name:function(){var s=this.st,b=this.base();if(!b)return "";var pre=s.subs.map(function(x){return LB(x);}).join("-");
  var main=(s.loc?s.loc+"-":"")+b;return pre?(pre+(s.loc?"-":"")+main):main;},
 box:function(){var s=this.st,m=NM[this.ord[this.k]],self=this,h='';
  h+='<div class="nmtop"><span>第 <b>'+(this.k+1)+'</b> / 50 問</span><span>正解 <b>'+this.ok+'</b> / '+this.done+'</span></div>';
  h+='<div class="nmfig">'+nmSvg(m[1],!!s.res)+'</div>';
  var nm=this.name();h+='<div class="nmname'+(s.res?(s.res==="ok"?" ok":" ng"):"")+'">'+(nm||'<span style="opacity:.45">ここに名前ができていく</span>')+'</div>';
  if(s.res){h+='<div class="nmres">'+(s.res==="ok"?"○ 正解!":"× 正しくは <b>"+m[0]+"</b>")+'</div>'+(m[2]?'<p class="nmexp">'+m[2]+'</p>':'')+'<p class="nmexp">緑の数字が主鎖の番号です。</p><div class="nmbt"><button class="nmb" onclick="__nm.nx()">'+(this.k<49?"次の問題":"もう一度 50 問")+'</button></div>';return h;}
  h+='<div class="nmst"><span class="nmn">①</span><b>主鎖</b><small>いちばん長い炭素鎖の C の数</small></div><div class="nmrow">'+STEM.map(function(t,i){return '<button class="nmc'+(s.stem===i?" on":"")+'" onclick="__nm.set(\'stem\','+i+')">'+t+'<small>C'+(i+1)+'</small></button>';}).join("")+'</div>';
  h+='<div class="nmst"><span class="nmn">②</span><b>官能基(語尾)</b><small>選ぶと名前が自動で変わる</small></div><div class="nmrow">'+SUF.map(function(t){return '<button class="nmc'+((s.suf||"an")===t[0]?" on":"")+'" onclick="__nm.set(\'suf\',\''+t[0]+'\')">−'+t[1]+'<small>'+t[2]+'</small></button>';}).join("")+'</div>';
  h+='<div class="nmst"><span class="nmn">③</span><b>番地(官能基・二重結合の位置)</b><small>いらなければ「なし」</small></div><div class="nmrow">'+["","1","2","3"].map(function(t){return '<button class="nmc sm'+(s.loc===t?" on":"")+'" onclick="__nm.set(\'loc\',\''+t+'\')">'+(t||"なし")+'</button>';}).join("")+'</div>';
  h+='<div class="nmst"><span class="nmn">④</span><b>置換基</b><small>種類 → 番号(同じものが 2 つなら 2 回押す。番号が要らないときは「番号なし」) → 追加</small></div><div class="nmrow">'+SUB.map(function(t){return '<button class="nmc sm'+(s.ty===t?" on":"")+'" onclick="__nm.ty(\''+t+'\')">'+t+'</button>';}).join("")+'<span class="nmsep"></span>'+[1,2,3,4,5,0].map(function(n){return '<button class="nmc sm" onclick="__nm.ll('+n+')">'+(n||"番号なし")+'</button>';}).join("")+'<span class="nmpend">'+(s.ty?(s.ll.length?LB({t:s.ty,l:s.ll}):"?-"+s.ty):"")+'</span><button class="nmc sm" onclick="__nm.add()">追加</button><button class="nmc sm" onclick="__nm.clr()">消す</button></div>';
  if(s.subs.length)h+='<div class="nmrow">'+s.subs.map(function(x,i){return '<button class="nmchip" onclick="__nm.del('+i+')">'+LB(x)+' ✕</button>';}).join("")+'</div>';
  h+='<div class="nmbt"><button class="nmb" onclick="__nm.jd()"'+(nm?'':' disabled')+'>⑤ 名前を決定</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("nmbox");if(e)e.innerHTML=this.box();},
 set:function(k,v){if(this.st.res)return;this.st[k]=v;this.draw();},
 ty:function(t){this.st.ty=t;this.st.ll=[];this.draw();},
 ll:function(n){if(!this.st.ty||this.st.ll.length>=4)return;this.st.ll.push(n);this.st.ll.sort();this.draw();},
 add:function(){var s=this.st;if(!s.ty||!s.ll.length)return;s.subs.push({t:s.ty,l:s.ll.slice()});s.ty="";s.ll=[];this.draw();},
 clr:function(){this.st.ty="";this.st.ll=[];this.draw();},
 del:function(i){this.st.subs.splice(i,1);this.draw();},
 jd:function(){var nm=this.name();if(!nm)return;var m=NM[this.ord[this.k]];this.st.res=nm===m[0]?"ok":"ng";this.done++;if(this.st.res==="ok")this.ok++;this.draw();},
 nx:function(){if(this.k>=49)this.start();else{this.k++;this.reset();}this.draw();}};
var NMCSS='<style>.nmtop{display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px}.nmfig{padding:10px;border-radius:12px;background:rgba(63,165,122,.07);border:2px solid #3FA57A;min-height:120px;display:flex;align-items:center;justify-content:center}.nmname{margin:12px 0 8px;text-align:center;font-size:26px;font-weight:800;padding:10px;border-radius:12px;border:2px dashed #C8CDD3;min-height:30px;letter-spacing:.02em}.nmname.ok{border:2px solid #3FA57A;background:rgba(63,165,122,.12)}.nmname.ng{border:2px solid #D0453A;background:rgba(208,69,58,.1)}.nmst{display:flex;align-items:baseline;gap:8px;margin:12px 0 6px;font-size:15px}.nmst small{font-size:12.5px;opacity:.75}.nmn{color:#E8793B;font-weight:800;font-size:18px}.nmrow{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.nmc{font:inherit;font-weight:800;font-size:16px;padding:7px 12px;border-radius:10px;border:2px solid #C8CDD3;background:#fff;color:#1A2030;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.2}.nmc small{font-size:11px;font-weight:600;color:#666}.nmc.sm{font-size:15px;padding:6px 11px}.nmc.on{border-color:#3FA57A;background:#E5F5EC}.nmsep{width:10px}.nmpend{min-width:90px;font-weight:800;color:#3F7FD0;font-size:16px}.nmchip{font:inherit;font-weight:800;padding:5px 11px;border-radius:999px;border:2px solid #3F7FD0;background:#EAF2FC;color:#1A2030;cursor:pointer}.nmbt{text-align:center;margin-top:14px}.nmb{font:inherit;font-weight:800;font-size:17px;padding:10px 28px;border-radius:12px;border:none;background:#3FA57A;color:#fff;cursor:pointer}.nmb[disabled]{opacity:.4;cursor:default}.nmres{text-align:center;font-size:20px;font-weight:800;margin:6px 0}.nmexp{text-align:center;margin:4px 0;font-size:15px}</style>';
function nmHtml(){__nm.start();return NMCSS+'<p class="shn" style="margin-top:0">名前は<b>後ろから</b>組み立てる。① 主鎖 → ② 語尾 → ③ 番地 → ④ 置換基 → ⑤ 決定。H は省略して書いています。</p><div id="nmbox">'+__nm.box()+'</div>';}
SH["炭化水素"]=SH["炭化水素"]||[];
var it={t:"命名50選クイズ",sub:"補6 命名法 ・ 後ろから名前を組み立てる",c:"#3FA57A"};Object.defineProperty(it,"html",{get:function(){return nmHtml();},enumerable:true});
SH["炭化水素"].push(it);
})();

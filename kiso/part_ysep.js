/* ========== 有機化学の資料: 分離ミニゲーム(〜を単離せよ!) ==========
   エーテル溶液に 4 種類(カルボン酸・フェノール類・塩基・中性物質)。分液漏斗に入れる試薬を選び、
   どちらの層を取るかを選ぶ。エーテル層を取ったら「エーテルを蒸発させる」で終了。
   試薬は十分な量を加えるものとし、最後に加えた試薬で塩か分子かが決まる */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
/* 種類: a=カルボン酸, p=フェノール類, b=塩基, n=中性。[名前, 分子の式, 塩の名前, 塩の式] */
var CP={
 a:[["安息香酸","C₆H₅COOH","安息香酸ナトリウム","C₆H₅COONa"],["サリチル酸","C₆H₄(OH)COOH","サリチル酸ナトリウム","C₆H₄(OH)COONa","サリチル酸二ナトリウム","C₆H₄(ONa)COONa"]],
 p:[["フェノール","C₆H₅OH","ナトリウムフェノキシド","C₆H₅ONa"],["o-クレゾール","C₆H₄(CH₃)OH","ナトリウムクレゾキシド","C₆H₄(CH₃)ONa"]],
 b:[["アニリン","C₆H₅NH₂","アニリン塩酸塩","C₆H₅NH₃Cl"]],
 n:[["ニトロベンゼン","C₆H₅NO₂"],["トルエン","C₆H₅CH₃"],["ナフタレン","C₁₀H₈"]]};
var CAT=["a","p","b","n"];
/* 試薬: 最後に加えた試薬で、分子(m)か塩(s)かが決まる。"="は変わらない */
var RG={
 hcl:{n:"塩酸",r:{a:"m",p:"m",b:"s",n:"m"},e:"塩酸は強い酸。アニリンは塩(アニリン塩酸塩)になって水に溶ける。カルボン酸・フェノール類の塩は、弱い酸(もとの分子)にもどる。"},
 naoh:{n:"NaOH 水溶液",r:{a:"s",p:"s",b:"m",n:"m"},e:"NaOH は強い塩基。カルボン酸もフェノール類も中和されて塩になり、水に溶ける。アニリン塩酸塩はアニリンにもどる。"},
 nahco3:{n:"NaHCO₃ 水溶液",r:{a:"s",p:"=",b:"m",n:"m"},e:"NaHCO₃ と反応するのは、炭酸より強い酸(カルボン酸)だけ。フェノール類は炭酸より弱いので反応しない(CO₂ が発生するのはカルボン酸)。"},
 co2:{n:"CO₂ を吹き込む",r:{a:"=",p:"m",b:"=",n:"m"},e:"炭酸はフェノール類より強く、カルボン酸より弱い。ナトリウムフェノキシドなどからだけフェノール類が遊離する。"}};
var DECK=[];
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function nextTarget(){if(!DECK.length){DECK=CAT.slice();for(var i=DECK.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=DECK[i];DECK[i]=DECK[j];DECK[j]=x;}}return DECK.shift();}
function nm(it){var c=it.c;return it.f==="s"?(it.d&&c[4]?c[4]:c[2]||c[0]):c[0];}
function fm(it){var c=it.c;return it.f==="s"?(it.d&&c[5]?c[5]:c[3]||c[1]):c[1];}
/* 分液漏斗の図(静置後)。L=[上の層, 下の層] それぞれ null か {k:"e"|"w", it:[...]} */
function funnel(L,shake,show,pickable){
 var o='<svg viewBox="0 0 600 310" style="width:100%;max-width:600px;display:block;margin:0 auto">';
 var body="M123,44 L123,62 C123,82 68,96 68,132 C68,166 117,194 125,214 L135,214 C143,194 192,166 192,132 C192,96 137,82 137,62 L137,44 Z";
 o+='<defs><clipPath id="spclip"><path d="'+body+'"/><rect x="127.5" y="212" width="5" height="12"/></clipPath></defs>';
 /* スタンド */
 o+='<rect x="14" y="20" width="7" height="282" rx="3" fill="#9AA4B0"/><rect x="0" y="298" width="200" height="8" rx="3" fill="#7D8794"/>';
 o+='<rect x="21" y="168" width="40" height="5" rx="2" fill="#9AA4B0"/><ellipse cx="130" cy="172" rx="56" ry="7" fill="none" stroke="#7D8794" stroke-width="4"/>';
 var g='<g'+(shake?' class="spshk"':'')+'>';
 var top=L[0],bot=L[1],ys=[[78,150],[150,290]];
 if(top&&!bot)ys=[[78,290]];
 [top,bot].forEach(function(l,i){if(!l)return;var y=ys[i]||ys[0],col=l.k==="e"?"#FFF1BF":"#CFE4F8";
  g+='<g clip-path="url(#spclip)"'+(pickable?' style="cursor:pointer" onclick="__sp.take('+i+')"':'')+'><rect x="60" y="'+y[0]+'" width="140" height="'+(y[1]-y[0])+'" fill="'+col+'"/></g>';
  if(!bot)return;});
 if(top&&bot)g+='<line x1="70" y1="150" x2="190" y2="150" stroke="#8A9BB0" stroke-width="1.4" stroke-dasharray="4 3" clip-path="url(#spclip)"/>';
 g+='<path d="'+body+'" fill="none" stroke="#56657A" stroke-width="2.6" stroke-linejoin="round"/>';
 g+='<rect x="126.5" y="214" width="7" height="78" rx="2" fill="none" stroke="#56657A" stroke-width="2.2"/>';
 g+='<path d="M127,292 L130,300 L133,292" fill="none" stroke="#56657A" stroke-width="2"/>';
 g+='<rect x="117" y="28" width="26" height="17" rx="4" fill="#E9EDF2" stroke="#56657A" stroke-width="2.2"/>';
 g+='<ellipse cx="130" cy="232" rx="9" ry="8" fill="#E9EDF2" stroke="#56657A" stroke-width="2"/><rect x="106" y="229" width="48" height="6" rx="3" fill="#D45A3A" stroke="#56657A" stroke-width="1.4"/>';
 o+=g+'</g>';
 /* 層のラベル */
 [top,bot].forEach(function(l,i){if(!l)return;var y=(ys[i]||ys[0]),ym=top&&bot?(i?190:112):150,nmL=l.k==="e"?"エーテル層":"水層";
  o+='<line x1="190" y1="'+ym+'" x2="232" y2="'+ym+'" stroke="#8A9BB0" stroke-width="1.4"/><circle cx="190" cy="'+ym+'" r="2.6" fill="#8A9BB0"/>';
  o+='<text x="240" y="'+(ym+5)+'" font-size="16" font-weight="800" fill="'+(l.k==="e"?"#A27A0F":"#2F6FB0")+'">'+nmL+(top&&bot?(i?"(下)":"(上)"):"")+'</text>';
  var t=show?(l.it.length?l.it.map(function(x){return nm(x)+" "+fm(x);}):["(なし)"]):["?"];
  t.forEach(function(s,k){o+='<text x="244" y="'+(ym+26+k*19)+'" font-size="13.5" fill="#33404F">'+(show?"・":"")+s+'</text>';});});
 return o+'</svg>';}
window.__sp={show:false,
 nw:function(){var it=CAT.map(function(k){return {k:k,c:pick(CP[k]),f:"m"};}),tk=nextTarget();
  this.st={it:it,t:it[CAT.indexOf(tk)],cur:{k:"e",it:it.slice()},L:null,log:[],ph:"add",shake:false,res:null,steps:0};},
 add:function(r){var s=this.st;if(s.ph!=="add")return;var R=RG[r],cur=s.cur;
  cur.it.forEach(function(x){var v=R.r[x.k];if(v!=="=")x.f=v;x.d=x.f==="s"&&(r==="naoh"||(x.d&&r!=="nahco3"&&r!=="hcl"));});
  var e=cur.it.filter(function(x){return x.f==="m";}),w=cur.it.filter(function(x){return x.f==="s";});
  s.L=[{k:"e",it:e},{k:"w",it:w}];s.ph="pick";s.shake=true;s.steps++;
  s.log.push({r:R.n,from:cur.k,e:e.slice(),w:w.slice(),ws:e.map(function(x){return {c:x.c,f:x.f,d:x.d};}),ww:w.map(function(x){return {c:x.c,f:x.f,d:x.d};})});
  this.draw();var self=this;setTimeout(function(){s.shake=false;},700);},
 take:function(i){var s=this.st;if(s.ph!=="pick")return;var l=s.L[i];s.cur={k:l.k,it:l.it.slice()};s.L=null;s.ph="add";
  s.log[s.log.length-1].take=l.k;this.draw();},
 evap:function(){var s=this.st;if(s.ph!=="add"||s.cur.k!=="e")return;var it=s.cur.it;s.ph="end";
  s.res=it.length===1&&it[0]===s.t?"ok":"ng";this.draw();},
 tog:function(){this.show=!this.show;this.draw();},
 again:function(){var s=this.st;s.it.forEach(function(x){x.f="m";x.d=false;});s.cur={k:"e",it:s.it.slice()};s.L=null;s.log=[];s.ph="add";s.res=null;s.steps=0;this.draw();},
 next:function(){this.nw();this.draw();},
 box:function(){var s=this.st,self=this,h='';
  h+='<div class="sptop"><div class="spord"><b>'+s.t.c[0]+'</b> を単離せよ!</div><div class="spmix">エーテル溶液に '+s.it.map(function(x){return '<span class="spchip'+(x===s.t?' tg':'')+'">'+x.c[0]+' <small>'+x.c[1]+'</small></span>';}).join("")+' が溶けている</div></div>';
  var show=this.show||s.ph==="end",L=s.ph==="pick"?s.L:[s.cur,null];
  h+=funnel(L,s.shake&&s.ph==="pick",show,s.ph==="pick");
  if(s.ph==="pick"){h+='<p class="spq">'+s.log[s.log.length-1].r+'を加えてよく振り、静置した。<b>どちらを取りますか?</b></p><div class="spbt"><button class="spb e" onclick="__sp.take(0)">エーテル層(上)を取る</button><button class="spb w" onclick="__sp.take(1)">水層(下)を取る</button></div>';}
  else if(s.ph==="add"){var w=s.cur.k==="w";
   h+='<p class="spq">'+(s.log.length?(w?"水層を取った。":"エーテル層を取った。"):"")+'<b>'+(w?"水層に加えるものは?(このあとエーテルを加えて振る)":"分液漏斗に加える試薬は?")+'</b></p><div class="spbt">';
   (w?["hcl","naoh","nahco3","co2"]:["hcl","naoh","nahco3"]).forEach(function(r){h+='<button class="spb" onclick="__sp.add(\''+r+'\')">'+RG[r].n+'</button>';});
   if(!w&&s.log.length)h+='<button class="spb ev" onclick="__sp.evap()">エーテルを蒸発させる</button>';
   h+='</div>';}
  else{var it=s.cur.it;
   h+='<div class="spres '+s.res+'">'+(s.res==="ok"?'単離成功! '+s.t.c[0]+' だけが残った('+s.steps+' 手)':'失敗… 残ったのは '+(it.length?it.map(function(x){return x.c[0];}).join("、"):"なし")+'')+'</div>';
   h+='<div class="splog"><b>操作のふりかえり</b>'+s.log.map(function(g,i){var R=null;for(var k in RG)if(RG[k].n===g.r)R=RG[k];
    return '<div class="spl"><span class="spn">'+(i+1)+'</span>'+(g.from==="w"?"水層に ":"")+g.r+(g.from==="w"?" → エーテルを加えて振る":"")+'<br><small>エーテル層: '+(g.ws.length?g.ws.map(function(x){return nm(x);}).join("、"):"なし")+' / 水層: '+(g.ww.length?g.ww.map(function(x){return nm(x);}).join("、"):"なし")+' → <b>'+(g.take==="e"?"エーテル層":"水層")+'</b>を取った</small><br><small class="spe">'+R.e+'</small></div>';}).join("")+'</div>';
   h+='<div class="spbt"><button class="spb" onclick="__sp.again()">同じ問題をやり直す</button><button class="spb ev" onclick="__sp.next()">次の問題</button></div>';}
  if(s.ph!=="end")h+='<div class="spbt" style="margin-top:6px"><label class="sptg"><input type="checkbox" '+(this.show?"checked":"")+' onchange="__sp.tog()"> 層の中身を表示(ヒント)</label>'+(s.log.length?'<button class="spb sm" onclick="__sp.again()">はじめから</button>':'')+'</div>';
  return h;},
 draw:function(){var e=document.getElementById("spbox");if(e)e.innerHTML=this.box();}};
var SPCSS='<style>.sptop{text-align:center;margin:0 0 6px}.spord{font-size:20px;font-weight:800;color:#C0392B;margin-bottom:4px}.spmix{font-size:13.5px;line-height:2}'+
 '.spchip{display:inline-block;margin:0 3px;padding:1px 9px;border-radius:99px;border:1.5px solid #B9C3CF;background:#fff}.spchip small{color:#667}.spchip.tg{border-color:#C0392B;color:#C0392B;font-weight:700}'+
 '.spq{text-align:center;margin:6px 0 8px;font-size:15px}.spbt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}'+
 '.spb{font:inherit;font-size:14px;padding:8px 14px;border-radius:10px;border:1.5px solid #8A94A0;background:#fff;color:#222;cursor:pointer}.spb:hover{border-color:#E8793B}'+
 '.spb.e{border-color:#C9A227;background:#FFF6D6}.spb.w{border-color:#3F7FD0;background:#E4F0FC}.spb.ev{border-color:#E8793B;background:#E8793B;color:#fff;font-weight:700}.spb.sm{font-size:12.5px;padding:5px 10px}'+
 '.sptg{font-size:13px;color:#556;cursor:pointer}.spres{text-align:center;font-size:18px;font-weight:800;margin:8px 0}.spres.ok{color:#2E8B57}.spres.ng{color:#C0392B}'+
 '.splog{border:1px solid #D5DCE4;border-radius:10px;padding:8px 12px;margin:6px 0 10px;font-size:14px;background:#FAFBFD}.spl{margin:6px 0;line-height:1.5}.spn{display:inline-block;width:20px;height:20px;border-radius:50%;background:#E8793B;color:#fff;text-align:center;font-size:12px;line-height:20px;margin-right:6px}.spe{color:#667}'+
 '.spshk{transform-origin:130px 172px;animation:spshk .7s ease-in-out}@keyframes spshk{0%,100%{transform:none}20%{transform:rotate(-7deg)}45%{transform:rotate(6deg)}70%{transform:rotate(-3deg)}}</style>';
var it={t:"分離ミニゲーム(芳香族)",sub:"〜を単離せよ!",c:"#3F7FD0"};
Object.defineProperty(it,"html",{get:function(){__sp.nw();return SPCSS+'<p class="shn" style="margin-top:0">分液漏斗に加える試薬と、取る層を選んで、目的の物質だけを取り出そう。最後はエーテル層から「エーテルを蒸発させる」。</p><div id="spbox">'+__sp.box()+'</div>';},enumerable:true});
SH["芳香族化合物"]=(SH["芳香族化合物"]||[]).concat([it]);
})();

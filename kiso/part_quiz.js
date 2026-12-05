
/* ================= 確認問題(動画を止めて選択肢を出す) =================
   QZ[タグ] = { mid:[{before:場面番号, q, o:[選択肢...], a:正解の番号, e:解説}], fin:{before:場面番号, qs:[…5問]} }
   ・mid: 場面 before のはじめで止まり、1問答えると続きが再生される(間違えたら同じ問題をもう一度)
   ・fin: 5問。1問でも間違えたら最初から。5問正解でクリア(印は端末に保存)
*/
var QZ={};
var CLR={},CLR_KEY="chem-clear",CLR_HOOK=null;try{CLR=JSON.parse(localStorage.getItem(CLR_KEY)||"{}");}catch(er){CLR={};}
function clrKey(p){return (BK?BK.id:"")+":"+p.tag;}
function isClr(p){return !!CLR[clrKey(p)];}
function setClr(p){CLR[clrKey(p)]=1;try{localStorage.setItem(CLR_KEY,JSON.stringify(CLR));}catch(er){}if(CLR_HOOK){try{CLR_HOOK(CLR);}catch(er){}}}
(function(){
  var st=document.createElement("style");
  st.textContent=[
    ".ib.spd{width:auto;min-width:48px;padding:0 10px;border-radius:99px;font:inherit;font-weight:700;font-size:13px}.supbar{margin:0 0 10px}.supbtn{font:inherit;font-weight:700;font-size:14px;padding:8px 16px;border-radius:99px;border:1.5px solid var(--accent);background:var(--accent-soft);color:var(--accent);cursor:pointer}.supbtn.back{background:none}",
    ".qz{position:absolute;inset:0;z-index:5;background:var(--surface);display:flex;flex-direction:column;padding:clamp(10px,2.2cqw,22px) clamp(12px,3cqw,30px);overflow:auto}",
    ".qz .qh{display:flex;align-items:center;gap:10px;margin-bottom:8px}",
    ".qz .qtag{background:var(--accent-soft);color:var(--accent);border:1.5px solid var(--accent);border-radius:99px;padding:3px 12px;font-weight:700;font-size:clamp(12px,2cqw,15px)}",
    ".qz .dots{display:flex;gap:6px;margin-left:auto}.qz .dots i{width:11px;height:11px;border-radius:50%;border:2px solid var(--accent);background:none}.qz .dots i.on{background:var(--accent)}.qz .dots i.cur{box-shadow:0 0 0 3px var(--accent-soft)}",
    ".qz .qq{font-size:clamp(15px,2.8cqw,22px);font-weight:700;line-height:1.5;margin:4px 0 10px;color:var(--ink)}",
    ".qz .qo{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    "@container (max-width:560px){.qz .qo{grid-template-columns:1fr}}",
    ".qz .qo button{display:flex;gap:8px;align-items:center;text-align:left;padding:9px 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:clamp(13px,2.3cqw,18px);cursor:pointer;min-height:44px}",
    ".qz .qo button:hover:not(:disabled){border-color:var(--accent)}",
    ".qz .qo button b{flex:none;width:1.6em;height:1.6em;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-size:.85em}",
    ".qz .qo button.ok{border-color:#1E9E5A;background:#E2F4EA;color:#0F5A32}.qz .qo button.ng{border-color:#D14343;background:#FBE6E6;color:#7A1F1F}",
    ":root[data-theme=dark] .qz .qo button.ok,:root:not([data-theme=light]) .qz .qo button.ok{}",
    ".qz .qf{margin-top:10px;padding:10px 12px;border-radius:10px;font-size:clamp(13px,2.2cqw,17px);line-height:1.6}",
    ".qz .qf.ok{background:#E2F4EA;color:#0F5A32}.qz .qf.ng{background:#FBE6E6;color:#7A1F1F}",
    ".qz .qf strong{display:block;margin-bottom:2px}",
    ".qz .qa{margin-top:10px;display:flex;justify-content:flex-end}",
    ".qz .qa button{padding:9px 20px;border-radius:99px;border:0;background:var(--accent);color:var(--accent-ink);font:inherit;font-weight:700;cursor:pointer;min-height:44px}",
    ".qzp{position:absolute;left:0;top:0;width:100%;aspect-ratio:800/340;z-index:5;pointer-events:none}.qzp button[data-popt]{position:absolute;background:transparent;border:0;border-radius:10px;cursor:pointer;pointer-events:auto;padding:0}.qzp button[data-popt]:hover:not(:disabled){outline:3px solid var(--accent)}.qzp button[data-popt].ok{outline:3px solid #1E9E5A;background:rgba(30,158,90,.14)}.qzp button[data-popt].ng{outline:3px solid #D14343;background:rgba(209,67,67,.14)}",
    ".qzp #pfb{position:absolute;width:46.5%;pointer-events:auto}.qzp .pf{font-size:clamp(12px,2.1cqw,17px);display:flex;align-items:center;gap:10px;flex-wrap:wrap}.qzp .pf.hint{color:var(--muted)}.qzp .pf.ok strong{color:#0F5A32}.qzp .pf.ng strong{color:#B3261E}.qzp .pf button{padding:6px 14px;border-radius:99px;border:0;background:var(--accent);color:var(--accent-ink);font:inherit;font-weight:700;cursor:pointer}",
    ".clrm{display:inline-block;margin-left:.6em;padding:1px 9px;border-radius:99px;background:#1E9E5A;color:#fff;font-size:.78em;font-weight:700;vertical-align:middle}",
    ".st.clr{color:#1E9E5A}"
  ].join("\n");
  document.head.appendChild(st);
})();

function qzTriggers(){
  var p=PAGES[S.pi],d=QZ[p.tag],a=[],starts=[],acc=0;
  S.scenes.forEach(function(s){starts.push(acc);acc+=s.d;});
  /* 問題ページ: 各問題の「答えを見せる直前」で止めて、選択肢を押してもらう */
  S.scenes.forEach(function(s,i){if(s.pqd)a.push({t:starts[i]+s.r,pqd:s.pqd,qs:[],fin:false});});
  if(a.length)return a;
  if(!d)return a;
  (d.mid||[]).forEach(function(m){if(starts[m.before]!=null)a.push({t:starts[m.before],qs:[m],fin:false});});
  if(d.fin)a.push({t:(starts[d.fin.before]!=null?starts[d.fin.before]:acc),qs:d.fin.qs,fin:true});
  a.sort(function(x,y){return x.t-y.t;});
  return a;
}
function qzNext(a,b){
  var tr=(S.qz&&S.qz.trig)||[],i;
  for(i=0;i<tr.length;i++)if(tr[i].t>a&&tr[i].t<=b&&!S.qz.done[tr[i].t])return tr[i];
  return null;
}
var _tick=tick;
tick=function(ts){
  if(!S.playing)return;
  var t0=S.t,tr=S.qz?qzNext(t0,t0+(ts-S.last)/1000):null;
  if(tr){
    S.t=Math.max(0,tr.t-0.05);S.last=ts;update(false);
    S.qz.done[tr.t]=1;
    _sp(false);qzShow(tr);return;
  }
  _tick(ts);
};
var _sp=setPlaying;
setPlaying=function(v){
  if(v&&S.qzOpen)return;
  if(v&&S.qz&&S.t>=S.total)S.qz.done={};
  _sp(v);
};
var _op=openPage;
function isSup(p){return typeof p.tag==="string"&&/^[補ド基発]/.test(p.tag);}
var PQ_ON=false; /* 問題ページ(ドリル/基礎問/発展問)のボタンを出すか。いまは動画づくり優先でオフ */
function supUI(){
  if(S.view!=="player")return;
  var p=PAGES[S.pi],pt=document.querySelector(".ptitle"),k,x,b="";
  document.querySelectorAll(".plist .pi").forEach(function(e){var n=e.querySelector(".no");if(n&&/^[補ド基発]/.test(n.textContent))e.remove();});
  if(!pt)return;
  if(isSup(p)){for(k=0;k<PAGES.length;k++){x=PAGES[k];if(String(x.tag)===p.tag.slice(1).split("-")[0]&&x.ch===p.ch)b='<button class="supbtn back" data-open="'+x.i+'">← 本編にもどる</button>';}}
  else{[["補","補足(発展)"],["ド","ドリル"],["基","基礎問"],["発","発展問"]].forEach(function(m){if(m[0]!=="補"&&!PQ_ON)return;for(k=0;k<PAGES.length;k++){x=PAGES[k];if((x.tag===m[0]+p.tag||String(x.tag).indexOf(m[0]+p.tag+"-")===0)&&VIDEOS[x.tag])b+='<button class="supbtn" data-open="'+x.i+'">'+m[1]+(x.tag===m[0]+p.tag?"":"②")+(m[0]==="補"?"を見る ▶":" ▶")+'</button> ';}});}
  if(b&&!pt.querySelector(".supbtn"))pt.insertAdjacentHTML("afterbegin",'<div class="supbar">'+b+'</div>');
}
openPage=function(i,auto){
  S.qzOpen=false;
  S.qz={trig:[],done:{}};
  _op(i,auto);
  S.qz.trig=qzTriggers();
  markClear();
  supUI();
};
var _row2=rowHTML;
rowHTML=function(p){return isSup(p)?"":_row2(p);};
function fixCnt(){document.querySelectorAll(".chap").forEach(function(s){var n=s.querySelectorAll(".rows .row").length,c=s.querySelector(".cnt");if(c)c.textContent=n+"回";});
  var m=document.querySelector(".meta");if(m){var a=PAGES.filter(function(x){return !isSup(x)}),r=a.filter(function(x){return VIDEOS[x.tag]}).length;m.textContent=m.textContent.replace(/(\d+)回 ・ (?:動画あり|本編) (\d+)回/,a.length+"回 ・ 本編 "+r+"回");}}
var _sc2=showCover;
showCover=function(){_sc2();fixCnt();};
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("button");if(!t)return;
  var d=t.hasAttribute("data-next")?1:t.hasAttribute("data-prev")?-1:0;if(!d||S.view!=="player")return;
  var j=S.pi+d;while(j>=0&&j<PAGES.length&&isSup(PAGES[j]))j+=d;
  e.stopImmediatePropagation();e.preventDefault();
  if(j>=0&&j<PAGES.length)openPage(j);
},true);
function markClear(){return;
  if(S.view!=="player")return;
  var p=PAGES[S.pi],h=document.querySelector(".tline h2");
  if(h&&isClr(p)&&!h.querySelector(".clrm"))h.insertAdjacentHTML("beforeend",'<span class="clrm">✓ Clear</span>');
  var pl=PAGES.filter(function(x){return x.ch===p.ch;});
  document.querySelectorAll(".plist .pi").forEach(function(b,k){
    var x=pl[k],sm=b.querySelector("small");
    if(x&&sm&&isClr(x)&&sm.textContent.indexOf("Clear")<0)sm.textContent+=" ・ ✓ Clear";
  });
}
/* ---- 問題の表示 ---- */
function qzShuffle(n){
  var a=[],i,j,t;for(i=0;i<n;i++)a.push(i);
  for(i=n-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}
var KANA="アイウエ";
function qzPShow(tr){
  S.qzOpen=true;S.qzs={tr:tr,i:0,sel:null};
  var stg=$("#stage");if(!stg)return;
  var old=$("#qz");if(old)old.remove();
  var d=document.createElement("div"),n=tr.pqd.opts.length;d.className="qzp";d.id="qz";d.setAttribute("role","group");d.setAttribute("aria-label","答えを選ぶ");
  d.innerHTML=tr.pqd.opts.map(function(t,i){return '<button data-popt="'+i+'" aria-label="'+KANA.charAt(i)+' '+esc(t)+'" style="left:3.75%;top:'+((124+i*40)/3.4).toFixed(2)+'%;width:46.5%;height:'+(32/3.4).toFixed(2)+'%"></button>';}).join("")+'<div id="pfb" style="left:3.75%;top:'+((124+n*40+2)/3.4).toFixed(2)+'%"></div>';
  stg.appendChild(d);
  var h=document.createElement("div");h.id="pfb0";
  d.querySelector("#pfb").innerHTML='<div class="pf hint">答えを選んでください</div>';
}
function qzPPick(k){
  var z=S.qzs,q=z.tr.pqd,box=$("#qz");if(!box||z.sel!=null)return;
  z.sel=k;var ok=(k===q.a);
  box.querySelectorAll("button[data-popt]").forEach(function(b){var v=+b.getAttribute("data-popt");b.disabled=true;if(v===q.a)b.classList.add("ok");else if(v===k)b.classList.add("ng");});
  box.querySelector("#pfb").innerHTML='<div class="pf '+(ok?'ok':'ng')+'"><strong>'+(ok?'✓ 正解!':'✗ 不正解。正解は '+KANA.charAt(q.a)+' です')+'</strong><button data-qgo="done">解説を見る ▶</button></div>';
}
function qzShow(tr){
  if(tr.pqd){qzPShow(tr);return;}
  S.qzOpen=true;S.qzs={tr:tr,i:0,sel:null};
  var stg=$("#stage");if(!stg)return;
  var old=$("#qz");if(old)old.remove();
  var d=document.createElement("div");d.className="qz";d.id="qz";d.setAttribute("role","dialog");d.setAttribute("aria-label","確認問題");
  stg.appendChild(d);
  qzRender();
}
function qzRender(){
  var z=S.qzs,tr=z.tr,q=tr.qs[z.i],box=$("#qz");if(!box)return;
  z.ord=qzShuffle(q.o.length);z.sel=null;
  var dots="";if(tr.fin){dots='<span class="dots" aria-hidden="true">'+tr.qs.map(function(_,k){return '<i class="'+(k<z.i?'on':'')+(k===z.i?' cur':'')+'"></i>';}).join("")+'</span>';}
  var head='<div class="qh"><span class="qtag">'+(tr.fin?'確認問題 '+(z.i+1)+' / '+tr.qs.length:'ちょっと確認')+'</span>'+dots+'</div>';
  var opts=z.ord.map(function(k,n){return '<button data-qopt="'+k+'"><b>'+"ABCD"[n]+'</b><span>'+esc(q.o[k])+'</span></button>';}).join("");
  box.innerHTML=head+'<div class="qq">'+esc(q.q)+'</div><div class="qo">'+opts+'</div><div id="qfb"></div>';
  if(tr.fin&&z.i===0){var n=box.querySelector(".qq");n.insertAdjacentHTML("beforebegin",'<p style="margin:0 0 4px;font-size:clamp(11px,1.9cqw,14px);color:var(--muted)">5問すべて正解でクリア。1問でも間違えたら、最初からやり直しです。</p>');}
}
function qzPick(k){
  var z=S.qzs,tr=z.tr,q=tr.qs[z.i],box=$("#qz");if(!box||z.sel!=null)return;
  z.sel=k;var ok=(k===q.a),last=z.i===tr.qs.length-1;
  box.querySelectorAll(".qo button").forEach(function(b){
    var v=+b.getAttribute("data-qopt");b.disabled=true;
    if(v===q.a)b.classList.add("ok");else if(v===k)b.classList.add("ng");
  });
  var act,fb;
  if(ok){
    if(tr.fin&&last){setClr(PAGES[S.pi]);markClear();fb='<strong>✓ 正解! 全問正解でクリアです!</strong>';act='<button data-qgo="done">クリア! 続きを見る</button>';}
    else if(tr.fin){fb='<strong>✓ 正解!</strong>';act='<button data-qgo="next">次の問題へ</button>';}
    else{fb='<strong>✓ 正解!</strong>';act='<button data-qgo="done">続きを見る</button>';}
  }else{
    fb='<strong>✗ 不正解。正解は「'+esc(q.o[q.a])+'」</strong>';
    act=tr.fin?'<button data-qgo="restart">最初からやり直す</button>':'<button data-qgo="retry">もう一度</button>';
  }
  $("#qfb").innerHTML='<div class="qf '+(ok?'ok':'ng')+'">'+fb+esc(q.e)+'</div><div class="qa">'+act+'</div>';
}
function qzGo(w){
  var z=S.qzs;
  if(w==="next"){z.i++;qzRender();}
  else if(w==="retry"){qzRender();}
  else if(w==="restart"){z.i=0;qzRender();}
  else if(w==="done"){
    var b=$("#qz");if(b)b.remove();S.qzOpen=false;
    S.t=Math.min(S.total,z.tr.t);update(true);if(S.t<S.total-0.01)setPlaying(true);
  }
}
function qzClose(){var b=$("#qz");if(b)b.remove();S.qzOpen=false;}
document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-popt")){qzPPick(+t.getAttribute("data-popt"));return;}
  if(t.hasAttribute("data-qopt")){qzPick(+t.getAttribute("data-qopt"));return;}
  if(t.hasAttribute("data-qgo")){qzGo(t.getAttribute("data-qgo"));return;}
});
document.addEventListener("input",function(e){
  if(e.target.id!=="seek"||!S.qz)return;
  if(S.qzOpen)qzClose();
  var t=(+e.target.value)/10;
  Object.keys(S.qz.done).forEach(function(k){if(+k>=t)delete S.qz.done[k];});
});
var _sc=showCover;
showCover=function(){qzClose();_sc();};

/* ---- 問題データ ---- */
QZ[1]={
  mid:[
    {before:3,q:"元素記号 Na で表される元素は、どれか。",o:["ナトリウム","窒素","ネオン","ニッケル"],a:0,e:"Na は、ラテン語名の頭文字 N に小文字 a を添えた記号で、ナトリウムです。窒素は N、ネオンは Ne、ニッケルは Ni です。"},
    {before:6,q:"窒素や酸素などが混じり合った「空気」は、どれにあたるか。",o:["混合物","単体","化合物","純物質"],a:0,e:"空気は、窒素・酸素・アルゴンなどが混じった混合物です。混ざる割合が決まっていないのが特徴です。"}
  ],
  fin:{before:9,qs:[
    {q:"次のうち、単体はどれか。",o:["水 H₂O","酸素 O₂","二酸化炭素 CO₂","塩化ナトリウム NaCl"],a:1,e:"単体は、1種類の元素だけからなる物質です。O₂ は酸素原子だけでできています。ほかは2種類以上の元素からなる化合物です。"},
    {q:"次のうち、化合物はどれか。",o:["鉄 Fe","窒素 N₂","ネオン Ne","塩化ナトリウム NaCl"],a:3,e:"化合物は、2種類以上の元素からなる物質です。NaCl は、ナトリウムと塩素の2種類の元素からできています。"},
    {q:"次のうち、混合物はどれか。",o:["水","酸素","空気","二酸化炭素"],a:2,e:"空気は、複数の物質が混じった混合物です。水・酸素・二酸化炭素は、それぞれ1種類の物質からなる純物質です。"},
    {q:"「植物の生育には、窒素が欠かせない」の「窒素」は、元素と単体のどちらの意味か。",o:["元素","単体","化合物","混合物"],a:0,e:"植物が必要とするのは、肥料などに含まれる窒素原子(窒素という成分)です。気体の N₂ そのものではないので、「元素」の意味です。"},
    {q:"次のうち、同素体の組み合わせはどれか。",o:["ダイヤモンドと黒鉛","水と水蒸気","一酸化炭素と二酸化炭素","酸素と窒素"],a:0,e:"同素体は、同じ元素からなる単体で、性質が異なるものです。ダイヤモンドと黒鉛は、どちらも炭素だけからなります。"}
  ]}
};
QZ[2]={
  mid:[
    {before:4,q:"ろ過で、ろうとの先の長いほうは、どこにつけるか。",o:["ビーカーの内壁","ビーカーの底","ビーカーの中心の上の空中","ビーカーのふちの外側"],a:0,e:"ろうとの先の長いほうを内壁につけると、ろ液が壁をつたってはね返らず、静かに落ちます。"},
    {before:6,q:"リービッヒ冷却器で、冷却水を流す向きは、どれか。",o:["下から入れて、上から出す","上から入れて、下から出す","どちらでも同じ","両方から入れる"],a:0,e:"下から入れて上から出すと、外側の部分が水で満たされ、蒸気と逆向きに流れてよく冷えます。"},
    {before:8,q:"再結晶で、冷やしたときに結晶として多く出てくるのは、どんな物質か。",o:["温度による溶解度の差が大きい物質","少量しか含まれていない物質","沸点が低い物質","水に溶けない物質"],a:0,e:"高温では溶けるが、低温では溶けきれない物質が結晶になります。少量の不純物は、溶解度に達しないので溶液に残ります。"},
    {before:9,q:"分液ろうとで下層の水を出し終えたあと、上層のヘキサンは、どこから取り出すか。",o:["上の口から別の容器へ","下の口のコックから","栓をしたまま下の口から","ろうとごと加熱する"],a:0,e:"下の口から出すと、下の口に残った水がまざります。そのため、上層は上の口から取り出します。"}
  ],
  fin:{before:11,qs:[
    {q:"ヨウ素と砂の混合物から、ヨウ素を取り出す方法は、どれか。",o:["昇華法","ろ過","再結晶","抽出"],a:0,e:"ヨウ素は加熱すると固体から直接気体になる(昇華)ので、昇華法で分けられます。砂は昇華しません。"},
    {q:"海水を加熱して水を気体にして集め、真水を取り出す方法は、どれか。",o:["蒸留","ろ過","抽出","クロマトグラフィー"],a:0,e:"沸点の差を利用して、液体を気体にしてから冷やして集める操作が、蒸留です。"},
    {q:"塩化銀の沈殿を含む水溶液から、塩化銀を取り出す方法は、どれか。",o:["ろ過","蒸留","昇華法","再結晶"],a:0,e:"沈殿は、水に溶けない固体です。ろ紙でこしとるろ過で分けられます。"},
    {q:"水性ペンのインクを、ろ紙で色素に分ける方法は、どれか。",o:["クロマトグラフィー","蒸留","ろ過","抽出"],a:0,e:"ろ紙への吸着されやすさの差で、色素が別々の位置まで移動します。これがクロマトグラフィーです。"},
    {q:"少量の硫酸銅(Ⅱ)を含む硝酸カリウムから、硝酸カリウムの結晶を取り出す方法は、どれか。",o:["再結晶","昇華法","蒸留","クロマトグラフィー"],a:0,e:"硝酸カリウムは温度による溶解度の差が大きいので、熱水に溶かして冷やすと結晶になります。少量の硫酸銅(Ⅱ)は溶液に残ります。"}
  ]}
};

QZ[3]={"mid": [], "fin": {"before": 999, "qs": [{"q": "炭酸水素ナトリウムの水溶液の炎色反応を調べると、黄色の炎になった。このことから確認できる元素は、どれか。", "o": ["ナトリウム Na", "カリウム K", "リチウム Li", "カルシウム Ca"], "a": 0, "e": "黄色の炎は、ナトリウム Na の炎色反応です。K は赤紫、Li は赤、Ca は橙赤です。"}, {"q": "炭酸水素ナトリウムの粉末を加熱し、生じた気体を石灰水に通すと白く濁った。また、管口付近にたまった液体を、白色の硫酸銅(Ⅱ)無水塩につけると青色になった。確認できる元素の組み合わせは、どれか。", "o": ["炭素 C と水素 H", "炭素 C と塩素 Cl", "水素 H と硫黄 S", "塩素 Cl と硫黄 S"], "a": 0, "e": "石灰水の白濁から二酸化炭素 CO₂ ができたので炭素 C、無水塩の青変から水 H₂O ができたので水素 H が確認できます。"}, {"q": "炭酸水素ナトリウムの粉末を加熱するとき、試験管の口を水平よりも上に向けると、どうなるか。", "o": ["生じた水が熱い底へ流れもどり、試験管が割れる恐れがある", "気体が出にくくなり、反応が止まる", "粉末が試験管の外へ飛び出す", "石灰水が逆流して、白濁しなくなる"], "a": 0, "e": "管口にたまった水が、熱せられた底のほうへ流れもどると、急に冷やされて試験管が割れる恐れがあります。だから口は、水平よりも下に向けます。"}, {"q": "炎色反応の色の組み合わせとして、正しいものは、どれか。", "o": ["Li:赤、Ca:橙赤、K:赤紫、Cu:青緑", "Li:橙赤、Ca:赤、K:赤紫、Cu:青緑", "Li:赤、Ca:橙赤、K:黄、Cu:赤紫", "Li:赤紫、Ca:赤、K:橙赤、Cu:黄緑"], "a": 0, "e": "Li は赤、Ca は橙赤、K は赤紫、Cu は青緑です。黄は Na、黄緑は Ba の色です。"}, {"q": "化合物 X の水溶液の炎色反応は、黄緑色だった。また、X の水溶液に硝酸銀水溶液を加えると、白色の沈殿が生じた。X に含まれる元素の組み合わせは、どれか。", "o": ["バリウム Ba と塩素 Cl", "バリウム Ba と硫黄 S", "カルシウム Ca と塩素 Cl", "銅 Cu と塩素 Cl"], "a": 0, "e": "黄緑色の炎色反応は Ba です。硝酸銀で白色沈殿(AgCl)が生じたので、塩化物イオン、つまり塩素 Cl が含まれます。Ca は橙赤、Cu は青緑です。"}]}};
QZ[4]={"mid": [{"before": 3, "q": "次のうち、昇華しやすい物質は、どれか。", "o": ["ドライアイス", "食塩", "鉄", "砂糖"], "a": 0, "e": "昇華しやすい物質は、ドライアイス、ヨウ素、ナフタレンです。入試でよく問われます。"}, {"before": 6, "q": "1.013×10⁵ Pa で、氷が融解しているあいだの温度は、どうなるか。", "o": ["0℃で一定", "上がり続ける", "下がる", "100℃で一定"], "a": 0, "e": "加えた熱が、粒子を固定している引力にうち勝つために使われるので、融解中は温度が変わりません。"}], "fin": {"before": 8, "qs": [{"q": "固体が液体になる変化は、どれか。", "o": ["融解", "凝固", "蒸発", "凝縮"], "a": 0, "e": "固体→液体が融解、液体→固体が凝固です。蒸発は液体→気体、凝縮は気体→液体です。"}, {"q": "気体が直接固体になる変化は、どれか。", "o": ["凝華", "昇華", "凝縮", "凝固"], "a": 0, "e": "気体が直接固体になる変化は凝華です。その逆の、固体が直接気体になる変化が昇華です。"}, {"q": "同じ状態では、温度が高いほど、粒子の熱運動は、どうなるか。", "o": ["激しくなる", "変わらない", "おだやかになる", "止まる"], "a": 0, "e": "温度が高いほど、粒子の熱運動は激しくなります。"}, {"q": "セルシウス温度 27 ℃ は、絶対温度で何 K か。", "o": ["300 K", "246 K", "273 K", "327 K"], "a": 0, "e": "T = t + 273 なので、27 + 273 = 300 K です。"}, {"q": "水 1 mol あたりで、熱量が大きいのは、どちらか。", "o": ["蒸発熱", "融解熱", "どちらも同じ", "比べられない"], "a": 0, "e": "水では、蒸発熱は 40.7 kJ、融解熱は 6.01 kJ で、蒸発熱のほうがはるかに大きくなります。"}]}};
QZ[5]={"mid": [{"before": 3, "q": "原子核を構成している粒子は、どれか。", "o": ["陽子と中性子", "陽子と電子", "中性子と電子", "電子だけ"], "a": 0, "e": "原子核は、陽子と中性子でできています。電子は、原子核のまわりにあります。"}, {"before": 5, "q": "水素の同位体のうち、中性子が1個のものの質量数は、いくつか。", "o": ["2", "1", "3", "0"], "a": 0, "e": "質量数は、陽子の数と中性子の数の和です。陽子1個、中性子1個なので、質量数は 2 です。"}], "fin": {"before": 6, "qs": [{"q": "質量数7、原子番号3のリチウム原子の、中性子の数は、いくつか。", "o": ["4", "3", "7", "10"], "a": 0, "e": "中性子の数は、質量数から原子番号を引いて、7 − 3 = 4 個です。"}, {"q": "質量数35、原子番号17の塩素原子の、中性子の数は、いくつか。", "o": ["18", "17", "35", "52"], "a": 0, "e": "35 − 17 = 18 個です。"}, {"q": "同位体どうしで、同じものは、どれか。", "o": ["陽子の数", "中性子の数", "質量数", "質量"], "a": 0, "e": "同位体は、原子番号(陽子の数)が同じで、質量数(中性子の数)が異なる原子です。"}, {"q": "原子番号11のナトリウム原子が、電子を1個失ってできたイオンの、電子の数は、いくつか。", "o": ["10", "11", "12", "1"], "a": 0, "e": "ナトリウム原子の電子は11個です。1個失うと 10 個になります。"}, {"q": "電子を受け取ってできたイオンは、どれか。", "o": ["陰イオン", "陽イオン", "同位体", "原子核"], "a": 0, "e": "電子(負の電気)を受け取ると、負の電気を帯びて、陰イオンになります。"}]}};
QZ[6]={"mid": [{"before": 3, "q": "ナトリウム Na の最外殻電子は、何個か。", "o": ["1個", "2個", "8個", "11個"], "a": 0, "e": "Na の電子配置は、K殻2・L殻8・M殻1 です。最外殻のM殻に1個あります。"}, {"before": 4, "q": "17族の元素の最外殻電子は、何個か。", "o": ["7個", "1個", "8個", "17個"], "a": 0, "e": "1族は1個、2族は2個、13族から17族は、族の数から10を引いた個数で、17族は7個です。"}], "fin": {"before": 5, "qs": [{"q": "K殻に入ることができる電子は、最大で何個か。", "o": ["2個", "8個", "18個", "1個"], "a": 0, "e": "K殻は最大2個、L殻は最大8個、M殻は最大18個です。"}, {"q": "酸素原子(原子番号8)の電子配置は、どれか。", "o": ["K殻2・L殻6", "K殻2・L殻8", "K殻8・L殻0", "K殻6・L殻2"], "a": 0, "e": "電子は内側から入ります。K殻に2個、残りの6個がL殻に入ります。"}, {"q": "硫黄原子(原子番号16)の最外殻電子は、何個か。", "o": ["6個", "8個", "16個", "2個"], "a": 0, "e": "電子配置は、K殻2・L殻8・M殻6 です。最外殻のM殻に6個あります。"}, {"q": "18族の元素のうち、最外殻電子が2個のものは、どれか。", "o": ["ヘリウム He", "ネオン Ne", "アルゴン Ar", "どれも2個"], "a": 0, "e": "He だけが、K殻が最外殻で、2個です。Ne と Ar は8個です。"}, {"q": "最外殻電子の数が同じ元素どうしは、どうなるか。", "o": ["性質がよく似る", "質量が等しい", "原子番号が等しい", "同位体になる"], "a": 0, "e": "最外殻電子の数が、元素の性質を決めます。同じ族の元素は、性質がよく似ています。"}]}};
QZ[7]={"mid": [{"before": 3, "q": "周期表の横の行を、何というか。", "o": ["周期", "族", "電子殻", "系列"], "a": 0, "e": "横の行が周期、縦の列が族です。"}, {"before": 5, "q": "アルカリ金属は、周期表の何族の元素か(水素をのぞく)。", "o": ["1族", "2族", "17族", "18族"], "a": 0, "e": "1族の、水素をのぞく元素です。リチウム、ナトリウム、カリウムなどで、価電子は1個です。"}, {"before": 7, "q": "リチウム Li、ナトリウム Na、カリウム K を、原子半径の小さい順に並べたものは、どれか。", "o": ["Li < Na < K", "Li > Na > K", "どれも同じ", "Na が最大"], "a": 0, "e": "同じ族では、原子番号が大きいほど電子殻が増えるので、原子半径は大きくなります。"}], "fin": {"before": 8, "qs": [{"q": "同じ族の元素で、同じになるものは、どれか。", "o": ["価電子の数", "原子番号", "質量数", "電子殻の数"], "a": 0, "e": "同じ族は、価電子の数が同じなので、性質がよく似ています。"}, {"q": "ハロゲンは、周期表の何族の元素か。", "o": ["17族", "1族", "2族", "18族"], "a": 0, "e": "フッ素 F、塩素 Cl、臭素 Br、ヨウ素 I などの17族です。"}, {"q": "同じ周期で、原子番号が大きくなると、原子半径は、どうなるか(貴ガスはのぞく)。", "o": ["小さくなる", "大きくなる", "変わらない", "不規則に変わる"], "a": 0, "e": "原子核の正の電荷が増えて、電子を強く引きつけるので、原子半径は小さくなります。"}, {"q": "第3周期で、第一イオン化エネルギーが最も小さいのは、どれか。", "o": ["Na", "Mg", "Cl", "Ar"], "a": 0, "e": "電子を1個とりさるのに必要なエネルギーが、最も小さいのは1族の Na です。貴ガスの Ar が最大です。"}, {"q": "電気陰性度が最も大きい元素は、どれか(貴ガスはのぞく)。", "o": ["フッ素 F", "塩素 Cl", "酸素 O", "ナトリウム Na"], "a": 0, "e": "フッ素が最大で、約4.0です。電子を引きつける力が最も強い元素です。"}]}};
/* 確認問題は、各回の最後(まとめのあと)にまとめて出す */
Object.keys(QZ).forEach(function(k){QZ[k].mid=[];QZ[k].fin.before=999;});
window.__dbg=function(){return {S:S,CLR:CLR};};

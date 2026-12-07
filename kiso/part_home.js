/* ========== ホーム(動画学習 / 教材) と 教材PDFのダウンロード ========== */
(function(){
var st=document.createElement("style");st.textContent=
".homegrid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:26px 0 10px}@media(max-width:640px){.homegrid{grid-template-columns:1fr}}"+
".hcard{display:block;text-align:left;font:inherit;border:1.5px solid var(--line);border-radius:18px;background:var(--surface);padding:26px 24px;cursor:pointer;color:var(--ink);transition:transform .15s,box-shadow .15s}"+
".hcard:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.09);border-color:var(--accent)}"+
".hcard .hi{font-size:13px;font-weight:700;color:var(--accent);letter-spacing:.08em}.hcard h2{font-size:26px;margin:6px 0 8px}.hcard p{margin:0;color:var(--muted);font-size:15px;line-height:1.75}"+
".hcard .go{display:inline-block;margin-top:16px;padding:8px 18px;border-radius:99px;background:var(--accent);color:var(--accent-ink);font-weight:700;font-size:14px}"+
".homebtn{margin-left:auto;font:inherit;font-weight:700;font-size:13px;padding:6px 14px;border-radius:99px;border:1.5px solid var(--accent);background:var(--surface);color:var(--accent);cursor:pointer}"+
"body[data-v=home] .homebtn{display:none}body[data-v=home] #tabs{display:none}body[data-v=kyozai] #tabs{display:none}"+
".kzrow{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);margin:0 0 8px}"+
".kzrow .no{min-width:30px;font-weight:700;color:var(--accent);font-size:18px}.kzrow .tl{flex:1;font-weight:700}.kzrow .tl small{display:block;color:var(--muted);font-weight:400;font-size:12px;margin-top:2px}"+
".kzbts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.kzrow{flex-wrap:wrap}"+
".kzbtn{font:inherit;font-weight:700;font-size:14px;padding:8px 16px;border-radius:99px;border:0;background:var(--accent);color:var(--accent-ink);cursor:pointer;white-space:nowrap}.kzbtn:disabled{opacity:.6;cursor:default}"+
".kzsoon{color:var(--muted);font-size:13px}.kzmsg{color:#B3412F;font-size:13px;margin:8px 0}";
document.head.appendChild(st);
var tw=document.querySelector(".top .wrap");
if(tw&&!tw.querySelector(".homebtn"))tw.insertAdjacentHTML("beforeend",'<button class="homebtn" data-go="home">ホーム</button>');
})();
var _sc0=showCover;
showCover=function(){document.body.setAttribute("data-v","video");_sc0();};
function showHome(){
  cancelAnimationFrame(S.raf);S.playing=false;S.view="home";document.body.setAttribute("data-v","home");document.documentElement.removeAttribute("data-book");
  $("#app").innerHTML='<main class="wrap"><section class="hero">'+HERO_SVG+'<h1 class="logo">化学 ビジュアル講義</h1></section><header class="mast hm"><div><p class="eyebrow-h">大学受験 化学</p><p class="lead">動く図で学ぶ「動画学習」と、動画に沿った解説・演習のPDF「教材」が使えます。</p></div></header>'+
   '<div class="pearls"><button class="pearl" data-go="video"><span>動画学習</span></button><button class="pearl" data-go="kyozai"><span>教材</span></button></div></main>';
  window.scrollTo(0,0);
}
function kzM(n){return (BOOKS[0].kz&&BOOKS[0].kz[n])||(BOOKS[1].kz&&BOOKS[1].kz[n])||{};}
function kzSec(CH,kz,pre,all){
  return CH.map(function(c){
    var rows=c.pages.filter(function(p){return all?true:typeof p[0]==="number";});
    return '<section class="chap" style="display:block"><div class="roman">第'+c.roman+'章</div><h2 style="margin:2px 0 12px">'+esc(c.title)+'</h2>'+rows.map(function(p){
      var id=String(p[0]).replace("補","s"),m=pre?null:kz[p[0]],w=kz[pre+"w"+id],an=kz[pre+"a"+id],bt="";
      if(m)bt+='<button class="kzbtn" data-kz="'+p[0]+'">解説PDF</button>';
      if(w)bt+='<button class="kzbtn" data-kz="'+pre+'w'+id+'">ワーク(表裏1枚)</button>';
      if(an)bt+='<button class="kzbtn" data-kz="'+pre+'a'+id+'">解答</button>';
      return '<div class="kzrow"><span class="no">'+p[0]+'</span><span class="tl">'+esc(p[1])+((m||w)?'<small>'+(m?'解説('+m.p+'ページ)':'')+(m&&w?' ／ ':'')+(w?'ワーク(A4 表裏1枚 表:穴埋め 裏:類題)・解答は別紙':'')+'</small>':'')+'</span><span class="kzbts">'+(bt||'<span class="kzsoon">準備中</span>')+'</span></div>';}).join("")+'</section>';
  }).join("");
}
function showKyozai(){
  cancelAnimationFrame(S.raf);S.playing=false;S.view="kyozai";document.body.setAttribute("data-v","kyozai");
  var h='<main class="wrap"><header class="mast"><div><p class="eyebrow-h">大学受験 化学 ・ 化学基礎 / 理論化学</p><h1>教材</h1><p class="lead">各回のPDF教材です。「ワーク」は、表が穴埋めプリント、裏が類題の、A4 表裏1枚です。「解答」は別のPDFになっています。</p></div></header><div id="kzmsg" class="kzmsg"></div>';
  h+='<h2 class="kzbook" style="margin:18px 0 6px;font-size:22px">化学基礎</h2>'+kzSec(CH_K,BOOKS[0].kz||{},"",false);
  h+='<h2 class="kzbook" style="margin:28px 0 6px;font-size:22px">理論化学</h2>'+kzSec(CH_R,BOOKS[1].kz||{},"r",true);
  $("#app").innerHTML=h+'<p class="foot">ダウンロードしたPDFには、ご購入者のメールアドレスが透かしで入ります。無断での転載・再配布はご遠慮ください。</p></main>';
  window.scrollTo(0,0);
}
function kzB64(b){var bin=atob(b),u=new Uint8Array(bin.length),i;for(i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}
function kzFetch(n){
  if(typeof KZ_LOCAL!=="undefined"&&KZ_LOCAL[n])return Promise.resolve(KZ_LOCAL[n]);
  var m=kzM(n),ps=[],i;
  for(i=0;i<m.c;i++)ps.push(GATE.getDoc("content/kz"+n+"_"+i).then(function(d){if(!d.exists)throw new Error("none");return d.data().d;}));
  return Promise.all(ps).then(function(a){return a.join("");});
}
function kzLib(){
  if(window.PDFLib)return Promise.resolve(window.PDFLib);
  return new Promise(function(res,rej){var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";s.onload=function(){window.PDFLib?res(window.PDFLib):rej();};s.onerror=rej;document.head.appendChild(s);});
}
function kzEmail(){var e="";try{e=(typeof GATE!=="undefined"&&GATE.email&&GATE.email())||"";}catch(x){}return e||"preview@example.com";}
/* 購入者のメールアドレスを、全ページに薄い斜め文字と下部の1行で入れる(PDFの情報欄にも記録) */
function kzStamp(P,bytes,email){
  var asc=email.replace(/[^\x20-\x7e]/g,"?");
  return P.PDFDocument.load(bytes).then(function(doc){return doc.embedFont(P.StandardFonts.Helvetica).then(function(f){
    doc.getPages().forEach(function(pg){var w=pg.getWidth(),h=pg.getHeight(),x,y,r=0;
      for(y=-40;y<h+260;y+=250){r++;for(x=-100+(r%2?0:200);x<w+120;x+=420){pg.drawText(asc,{x:x,y:y,size:16,font:f,color:P.rgb(.5,.5,.5),opacity:.055,rotate:P.degrees(32)});}}
      pg.drawText("Licensed to "+asc+"  -  do not copy or distribute",{x:28,y:10,size:7,font:f,color:P.rgb(.3,.3,.3),opacity:.85});});
    doc.setSubject("Licensed to "+asc);doc.setKeywords([asc]);doc.setProducer("chem-visual-lecture");
    return doc.save();});});
}
function kzDownload(n,btn){
  var m=kzM(n),msg=document.getElementById("kzmsg"),old=btn.textContent;
  btn.disabled=true;btn.textContent="準備中…";msg.textContent="";
  Promise.all([kzFetch(n),kzLib()]).then(function(r){return kzStamp(r[1],kzB64(r[0]),kzEmail());}).then(function(out){
    var url=URL.createObjectURL(new Blob([out],{type:"application/pdf"})),a=document.createElement("a");
    a.href=url;a.download=m.f||("化学基礎_第"+n+"回_"+m.t+".pdf");document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},60000);
    btn.disabled=false;btn.textContent=old;
  }).catch(function(e){btn.disabled=false;btn.textContent=old;msg.textContent="ダウンロードできませんでした。通信を確認して、もう一度お試しください。";try{console.error("kz:",e&&e.message);}catch(x){}});
}
document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-go")){var g=t.getAttribute("data-go");
    if(g==="home")showHome();
    else if(g==="kyozai")showKyozai();
    else if(g==="video"){var sv=null;try{sv=localStorage.getItem("chem-book");}catch(x){}setBook(sv||"kiso");}
    return;}
  if(t.hasAttribute("data-kz"))kzDownload(t.getAttribute("data-kz"),t);
});

/* ---- タグ・キーワード検索 ---- */
(function(){
var st=document.createElement("style");
st.textContent=".srch{margin:6px 0 22px}.srch input{width:100%;box-sizing:border-box;padding:12px 16px;font-size:16px;border:1.5px solid var(--line,#cfd8d4);border-radius:999px;background:var(--card,#fff);color:inherit;outline:none}.srch input:focus{border-color:var(--accent,#2E9E8F)}#qr{margin-top:10px;display:grid;gap:8px}.srr{display:block;width:100%;text-align:left;border:1px solid var(--line,#d6ded9);background:var(--card,#fff);border-radius:12px;padding:10px 14px;cursor:pointer;color:inherit;font:inherit}.srr:hover{border-color:var(--accent,#2E9E8F)}.srr .sw{font-weight:700;color:var(--accent,#2E9E8F);margin-right:10px}.srr .sl{font-size:13px;color:var(--muted,#6b7a75)}.srr .sd{display:block;font-size:14px;margin-top:3px;line-height:1.5}.srn{font-size:14px;color:var(--muted,#6b7a75);padding:4px 2px}";
document.head.appendChild(st);
function fold(s){s=String(s).normalize("NFKC").toLowerCase();return s.replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-96);});}
var IDX=null,HITS=[];
function build(){IDX=[];BOOKS.forEach(function(b){if(b.soon||!b.kw)return;
  b.ch.forEach(function(c){c.pages.forEach(function(pg){var tag=pg[0],lab=typeof tag==="number"?"第"+tag+"回":tag;
    IDX.push({book:b,tag:tag,lab:lab,title:pg[1],scene:0,word:pg[1].replace(/【.*】/,""),def:"",page:true});
    (b.kw[tag]||[]).forEach(function(k){if(k[1]<0)return;IDX.push({book:b,tag:tag,lab:lab,title:pg[1],scene:k[1],word:k[0],def:k[2]||"",page:false});});});});});
  IDX.forEach(function(x){x.f=fold(x.word+" "+x.def+" "+x.title+" "+x.lab);x.fw=fold(x.word);});}
function run(q){var out=document.getElementById("qr");if(!out)return;q=fold(q).trim();
  if(!q){out.innerHTML="";HITS=[];return;}
  if(!IDX)build();var T=q.split(/\s+/);
  HITS=IDX.filter(function(x){return T.every(function(t){return x.f.indexOf(t)>=0;});});
  HITS.sort(function(a,b){var A=T.every(function(t){return a.fw.indexOf(t)>=0;})?0:1,B=T.every(function(t){return b.fw.indexOf(t)>=0;})?0:1;return A-B||(a.page?1:0)-(b.page?1:0);});
  HITS=HITS.slice(0,40);
  out.innerHTML=HITS.length?HITS.map(function(x,i){return '<button class="srr" data-sr="'+i+'"><span class="sw">'+(x.page?'':'#')+esc(x.word)+'</span><span class="sl">'+esc(x.lab)+'「'+esc(x.title.replace(/【.*】/,""))+'」'+(x.scene>0?'':'')+'</span>'+(x.def?'<span class="sd">'+esc(x.def)+'</span>':'')+'</button>';}).join(""):'<div class="srn">見つかりませんでした。別の言葉でお試しください。</div>';}
function wrap(){var w=document.querySelector("#app .wrap");if(!w||w.querySelector(".srch"))return;
  var m=w.querySelector(".mast"),h='<div class="srch"><input id="q" type="search" placeholder="キーワード・タグで検索(例:モル、半減期、水和物)" autocomplete="off"><div id="qr"></div></div>';
  if(m)m.insertAdjacentHTML("afterend",h);else w.insertAdjacentHTML("afterbegin",h);
  var q=document.getElementById("q");q.addEventListener("input",function(){run(q.value);});}
var _sc2=showCover;showCover=function(){_sc2();wrap();};
document.addEventListener("click",function(e){var t=e.target.closest(".srr");if(!t)return;
  var x=HITS[+t.getAttribute("data-sr")];if(!x)return;
  if(x.book.id!==BK.id)setBook(x.book.id);
  var idx=-1;PAGES.forEach(function(p){if(p.tag===x.tag)idx=p.i;});if(idx<0)return;
  S.ret=null;openPage(idx,false);
  var a=0,j;for(j=0;j<x.scene&&j<S.scenes.length;j++)a+=S.scenes[j].d;
  S.t=a;update(true);setPlaying(true);e.stopPropagation();},true);
})();

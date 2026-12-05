/* ========== 目次の「本編 / 問題挑戦」ボタンと、入試レベルの挑戦問題の表示 ========== */
(function(){
var st=document.createElement("style");st.textContent=
".sts{display:flex;gap:8px;align-items:center;justify-content:flex-end}"+
".chbtn{display:inline-block;padding:3px 12px;border:1.6px solid var(--accent);border-radius:99px;font-size:12.5px;font-weight:700;color:var(--accent);background:var(--surface);cursor:pointer;white-space:nowrap;line-height:1.5}"+
".chbtn:hover{background:var(--accent);color:var(--accent-ink,#fff)}"+
".chbtn.off{border-color:var(--line);color:var(--muted);background:none;cursor:default;font-weight:500}.chbtn.off:hover{background:none;color:var(--muted)}"+
".row .sts .st{min-width:0}"+
"@media(max-width:640px){.row .sts{grid-column:2;justify-content:flex-start}}"+
".pbar .chbtn{margin-left:auto}"+
"#chal{position:fixed;inset:0;z-index:60;background:rgba(20,28,34,.55);overflow:auto;padding:22px 14px}"+
"#chal .chp{max-width:860px;margin:0 auto;background:var(--paper,#fff);color:var(--ink);border-radius:18px;padding:22px 24px 26px;box-shadow:0 14px 40px rgba(0,0,0,.28)}"+
"#chal .chh{display:flex;align-items:center;gap:12px;margin-bottom:6px}#chal .chh h2{margin:0;font-size:20px;flex:1}"+
"#chal .chx{font:inherit;font-weight:700;font-size:13px;padding:6px 14px;border-radius:99px;border:1.5px solid var(--line);background:var(--surface);cursor:pointer;color:var(--ink)}"+
"#chal .chs{margin:4px 0 14px;color:var(--muted);font-size:13px}"+
"#chal .cq{border:1.5px solid var(--line);border-radius:14px;padding:16px 18px;margin:0 0 16px;background:var(--surface)}"+
"#chal .cq h3{margin:0 0 8px;font-size:16px;color:var(--accent)}#chal .cq .qt{font-size:15.5px;line-height:1.95}"+
"#chal .cq ol{margin:8px 0 0;padding-left:1.4em;line-height:1.95}"+
"#chal details{margin:10px 0 0;border-top:1px dashed var(--line);padding-top:8px}"+
"#chal summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--accent)}"+
"#chal .hn{margin:6px 0 0;padding-left:1.4em;line-height:1.85;font-size:14.5px}"+
"#chal .an{font-size:18px;font-weight:800;color:var(--accent);margin:6px 0}"+
"#chal .sl{font-size:15px;line-height:2.05}#chal .sl .ln{display:block}#chal .sl b{color:var(--accent)}";
document.head.appendChild(st);
function hasCh(p){return typeof CHAL!=="undefined"&&CHAL[p.tag]&&CHAL[p.tag].length;}
rowHTML=function(p){
  if(isSup(p))return "";
  var ready=!!VIDEOS[p.tag],txt=typeof p.tag==="string",h=hasCh(p);
  return '<button class="row" data-open="'+p.i+'"><span class="no'+(txt?' tg':'')+'">'+p.tag+'</span><span class="tt">'+esc(p.title)+'</span><span class="sts"><span class="st'+(ready?' on':'')+'">'+(ready?'<i class="tri"></i>本編':'制作前')+'</span>'+(ready?'<span class="chbtn'+(h?'':' off')+'" role="button" '+(h?'tabindex="0" data-chal="'+p.i+'"':'aria-disabled="true"')+'>問題挑戦'+(h?'':'(準備中)')+'</span>':'')+'</span></button>';
};
function closeCh(){var c=document.getElementById("chal");if(c)c.remove();document.body.style.overflow="";}
function openCh(i){
  var p=PAGES[i],a=(typeof CHAL!=="undefined"&&CHAL[p.tag])||[];if(!a.length)return;
  closeCh();
  var h='<div class="chp" role="dialog" aria-label="挑戦問題"><div class="chh"><h2>'+(typeof p.tag==="number"?'第'+p.tag+'回 ':'')+esc(p.title)+' ― 入試レベル 挑戦問題</h2><button class="chx" data-chx>閉じる ✕</button></div><p class="chs">まず自分で解いてみましょう。ヒントと解答・解説は、押すと開きます。</p>';
  a.forEach(function(q){
    h+='<section class="cq"><h3>'+q.t+'</h3><div class="qt">'+q.q+(q.sub?'<ol>'+q.sub.map(function(s){return '<li>'+s+'</li>';}).join("")+'</ol>':'')+'</div>';
    if(q.hints)h+='<details><summary>ヒントを見る</summary><ol class="hn">'+q.hints.map(function(s){return '<li>'+s+'</li>';}).join("")+'</ol></details>';
    h+='<details><summary>解答・解説を見る</summary><div class="an">'+q.ans+'</div><div class="sl">'+q.sol.map(function(s){return '<span class="ln">'+s+'</span>';}).join("")+'</div></details></section>';
  });
  h+='</div>';
  var d=document.createElement("div");d.id="chal";d.innerHTML=h;document.body.appendChild(d);document.body.style.overflow="hidden";d.scrollTop=0;
}
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-chal]");
  if(t){e.stopImmediatePropagation();e.preventDefault();openCh(+t.getAttribute("data-chal"));return;}
  var o=e.target.closest&&e.target.closest(".chbtn.off");if(o){e.stopImmediatePropagation();e.preventDefault();return;}
  if(e.target.closest&&e.target.closest("[data-chx]")){closeCh();return;}
  if(e.target.id==="chal")closeCh();
},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeCh();
  if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute&&e.target.getAttribute("data-chal")){e.preventDefault();openCh(+e.target.getAttribute("data-chal"));}});
/* ---- 資料(章の一覧表) ---- */
var st2=document.createElement("style");st2.textContent=
".shiryo{margin-top:16px;border-top:1px dashed var(--line);padding-top:10px}.shiryo .shh{font-size:12px;font-weight:700;color:var(--muted);letter-spacing:.1em;margin-bottom:6px}"+
".shbtn{display:block;width:100%;text-align:left;font:inherit;font-size:13px;line-height:1.5;padding:7px 10px;margin:0 0 6px;border:1.4px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);cursor:pointer}"+
".shbtn:hover{border-color:var(--accent);color:var(--accent)}.shbtn small{display:block;color:var(--muted);font-size:11px}"+
"#chal .chp h4{margin:16px 0 6px;font-size:15px;color:var(--c,var(--accent));border-left:6px solid var(--c,var(--accent));padding-left:8px}"+
".shtb{border-collapse:collapse;width:100%;font-size:14px;line-height:1.7;margin:4px 0}.shtb th,.shtb td{border:1px solid var(--line);padding:6px 9px;text-align:left;vertical-align:top}"+
".shtb thead th{background:color-mix(in srgb,var(--tc,#3F7FD0) 24%,var(--surface));border-bottom:2.5px solid var(--tc,#3F7FD0);font-size:13px;white-space:nowrap}.shtb tbody th{background:color-mix(in srgb,var(--tc,#3F7FD0) 12%,var(--surface));white-space:nowrap}.shtb tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--tc,#3F7FD0) 6%,transparent)}.chip{display:inline-block;padding:1px 10px;border-radius:999px;font-weight:700;font-size:13px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,#fff);border:1.5px solid var(--c);white-space:nowrap}.cd{display:inline-block;width:12px;height:12px;border-radius:50%;margin:0 4px -1px 1px;border:1.4px solid #0006}"+
".shtb tr.s td:first-child,.shtb tr.s th:first-child{}.shtb tr.a td:nth-child(2){color:#B03060;font-weight:700}.shtb tr.b td:nth-child(2){color:#2E6FBF;font-weight:700}"+
".shn{margin:10px 0 0;font-size:14px;line-height:1.9;color:var(--ink)}";
document.head.appendChild(st2);
function addShiryo(){
  if(typeof SHIRYO==="undefined")return;
  document.querySelectorAll(".chap").forEach(function(s){
    var h=s.querySelector("h2"),a=h&&SHIRYO[h.textContent.trim()],box=s.querySelector(".openchap");
    if(!a||!box||s.querySelector(".shiryo"))return;
    box.parentNode.insertAdjacentHTML("beforeend",'<div class="shiryo"><div class="shh">資料</div>'+a.map(function(x,i){return '<button class="shbtn" data-sh="'+i+'" style="border-left:7px solid '+(x.c||"#3F7FD0")+'">'+x.t+'<small>'+x.sub+'</small></button>';}).join("")+'</div>');
  });
}
function openSh(btn){
  var s=btn.closest(".chap"),h=s.querySelector("h2").textContent.trim(),x=SHIRYO[h][+btn.getAttribute("data-sh")];
  closeCh();
  var d=document.createElement("div");d.id="chal";d.innerHTML='<div class="chp" role="dialog" aria-label="資料" style="border-top:7px solid '+(x.c||"#3F7FD0")+'"><div class="chh"><h2>資料 ― '+x.t+'</h2><button class="chx" data-chx>閉じる ✕</button></div><p class="chs">'+x.sub+'</p>'+x.html+'</div>';
  document.body.appendChild(d);document.body.style.overflow="hidden";d.scrollTop=0;
}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-sh]");if(t){e.stopImmediatePropagation();e.preventDefault();openSh(t);}},true);
var _sc3=showCover;showCover=function(){_sc3();addShiryo();};
var _op3=openPage;
openPage=function(i,auto){_op3(i,auto);
  var b=document.querySelector(".pbar"),p=PAGES[S.pi];if(!b||!p||b.querySelector(".chbtn")||isSup(p))return;
  var h=hasCh(p);b.insertAdjacentHTML("beforeend",'<span class="chbtn'+(h?'':' off')+'" role="button" '+(h?'tabindex="0" data-chal="'+p.i+'"':'aria-disabled="true"')+'>問題挑戦'+(h?'':'(準備中)')+'</span>');
};
})();

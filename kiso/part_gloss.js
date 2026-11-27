
/* ---- 全体の用語集: 後の回のタグ(-1)は、初めて説明した回へ戻る ---- */
function kwHome(w){
  for(var bi=0;bi<BOOKS.length;bi++){var b=BOOKS[bi];if(b.soon)continue;
    for(var ci=0;ci<b.ch.length;ci++){var pg=b.ch[ci].pages;
      for(var pi=0;pi<pg.length;pi++){var tag=pg[pi][0],a=b.kw[tag];if(!a)continue;
        for(var k=0;k<a.length;k++)if(a[k][0]===w&&a[k][1]>=0)return {book:b,tag:tag,title:pg[pi][1],scene:a[k][1],def:a[k][2]};}}}
  return null;
}
function kwBtn(k,withDef){
  if(k[1]>=0)return '<button class="kw" data-kw="'+k[1]+'" title="'+esc(k[2])+'">#'+esc(k[0])+'</button>';
  var h=kwHome(k[0]);
  if(!h)return '<button class="kw ref" disabled>#'+esc(k[0])+'</button>';
  return '<button class="kw ref" data-kwref="'+esc(k[0])+'" title="'+esc(h.def)+'(第'+h.tag+'回で説明)">#'+esc(k[0])+' ↩</button>';
}
kwChips=function(p){
  var a=KWS[p.tag];if(!a)return '';
  return '<div class="kws">'+a.map(function(k){return kwBtn(k);}).join("")+'</div>';
};
kwGloss=function(p){
  var a=KWS[p.tag];if(!a)return '';
  return '<section class="gloss"><h3>この回のキーワード(押すと説明の場面へ。↩は、前に説明した回へ戻ります)</h3><dl>'+a.map(function(k){
    var d=k[2];if(k[1]<0){var h=kwHome(k[0]);d=h?h.def+'('+(typeof h.tag==='number'?'第'+h.tag+'回':h.tag)+'「'+h.title+'」で説明)':'';}
    return '<dt>'+kwBtn(k)+'</dt><dd>'+esc(d)+'</dd>';}).join("")+'</dl></section>';
};
var _ph=playerHTML;
playerHTML=function(){
  var h=_ph();
  if(S.ret)h=h.replace('<main class="wrap player">','<main class="wrap player"><div class="retbar"><button class="back" data-ret>↩ 「'+esc(S.ret.title)+'」の動画へ戻る</button></div>');
  return h;
};
document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-open")||t.hasAttribute("data-prev")||t.hasAttribute("data-next")||t.hasAttribute("data-back")){S.ret=null;return;}
  if(t.hasAttribute("data-kwref")){
    var h=kwHome(t.getAttribute("data-kwref"));if(!h)return;
    var ret={book:BK.id,pi:S.pi,t:S.t,title:PAGES[S.pi].title};
    if(h.book.id!==BK.id)setBook(h.book.id);
    var idx=-1;PAGES.forEach(function(p){if(p.tag===h.tag)idx=p.i;});
    if(idx<0)return;
    S.ret=ret;
    openPage(idx,false);
    var a=0,j;for(j=0;j<h.scene&&j<S.scenes.length;j++)a+=S.scenes[j].d;
    S.t=a;update(true);setPlaying(true);
    e.stopPropagation();return;
  }
  if(t.hasAttribute("data-ret")){
    var r=S.ret;S.ret=null;if(!r)return;
    if(r.book!==BK.id)setBook(r.book);
    openPage(r.pi,false);S.t=r.t;update(true);setPlaying(true);
    e.stopPropagation();return;
  }
},true);

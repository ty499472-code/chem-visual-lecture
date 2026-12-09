/* ========== 実験器具の部品ライブラリ(ガラスの質感つき) ==========
   使い方: GW.beaker(cx,底y,幅,高さ,{lv:液面0-1,liq:色,anim:[d,dur,s0,s1],spout:1})
   どの部品も「底の中心 (cx, 底y)」を基準に置く。 */
var PDEFS='<defs>'
+'<linearGradient id="pgG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".78"/><stop offset=".16" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>'
+'<linearGradient id="pgL" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>'
+'<linearGradient id="pgM" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8B949A"/><stop offset=".35" stop-color="#E7EBED"/><stop offset=".7" stop-color="#B3BBC0"/><stop offset="1" stop-color="#7C858B"/></linearGradient>'
+'<linearGradient id="pgR" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#A9784B"/><stop offset=".4" stop-color="#D9B58C"/><stop offset="1" stop-color="#94673F"/></linearGradient>'
+'<linearGradient id="pgW" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#F1F1EC"/><stop offset="1" stop-color="#D8D8D0"/></linearGradient>'
+'<linearGradient id="gTmp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB6E8" stop-opacity=".4"/><stop offset="1" stop-color="#F08A4B" stop-opacity=".4"/></linearGradient><radialGradient id="pgS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
+'<pattern id="gz" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:var(--muted);stroke-width:.8;fill:none"/></pattern></defs>';
var PI="stroke:var(--ink);stroke-width:2;stroke-linejoin:round;stroke-linecap:round";
var PGL="fill:#DCEFF4;fill-opacity:.22;"+PI;   /* ガラスの本体 */
var PLQ="#BFE0F0";
function pLv(inner,a){return a?lvl(inner,a[0],a[1],a[2],a[3]):inner;}
function pShadow(cx,y,w){return '<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w*.62)+'" ry="'+(w*.09)+'" style="fill:url(#pgS)"/>';}
var GW={
 /* 影 */
 shadow:pShadow,
 /* ビーカー */
 beaker:function(cx,by,w,h,o){o=o||{};
  var l=cx-w/2,r=cx+w/2,t=by-h,rr=Math.min(10,w*.12),s="",lv=o.lv===undefined?0:o.lv,ly=by-h*lv+ (0);
  var body='M'+l+' '+t+' L'+l+' '+(by-rr)+' Q'+l+' '+by+' '+(l+rr)+' '+by+' L'+(r-rr)+' '+by+' Q'+r+' '+by+' '+r+' '+(by-rr)+' L'+r+' '+t;
  if(lv>0||o.anim){
    var top=o.anim?by-h*o.anim[3]:ly; /* アニメ時は最終液面を高さとして描き、lvl で伸縮 */
    var topA=o.anim?by-h*(o.lvTop||o.anim[3]):ly;
    var liq='<path d="M'+(l+1.5)+' '+topA+' L'+(l+1.5)+' '+(by-rr)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+rr)+' '+(by-1.5)+' L'+(r-rr)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+topA+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>'
      +'<path d="M'+(l+1.5)+' '+topA+' L'+(l+1.5)+' '+(by-rr)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+rr)+' '+(by-1.5)+' L'+(r-rr)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+topA+' Z" style="fill:url(#pgL)"/>'
      +'<ellipse cx="'+cx+'" cy="'+topA+'" rx="'+(w/2-2)+'" ry="2.6" style="fill:#fff;fill-opacity:.55"/>';
    s+=o.anim?'<g class="fadein" style="--d:'+o.anim[0]+'s">'+pLv(liq,o.anim)+'</g>':liq;
  }
  s=s?'<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>'+s:'<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  /* ふち(注ぎ口つき) */
  s+='<path d="M'+(l-3)+' '+(t-1)+' L'+(r+3)+' '+(t-1)+'" style="'+PI+';stroke-width:2.2"/>';
  if(o.spout)s+='<path d="M'+(l-3)+' '+(t-1)+' L'+(l-10)+' '+(t-4)+'" style="'+PI+'"/>';
  /* 目盛り */
  if(w>=60&&!o.nograd)for(var i=1;i<=4;i++){var yy=by-h*i/5,long=i%2===0;s+='<path d="M'+(r-1)+' '+yy+' L'+(r-(long?14:8))+' '+yy+'" style="stroke:var(--ink);stroke-width:1.3;opacity:.65"/>';}
  /* ガラスの反射 */
  s+='<rect x="'+(l+4)+'" y="'+(t+6)+'" width="'+Math.max(4,w*.06)+'" height="'+(h-rr-16)+'" rx="3" style="fill:#fff;fill-opacity:.55"/>';
  s+='<rect x="'+(l+3)+'" y="'+t+'" width="'+(w-6)+'" height="'+h+'" style="fill:url(#pgG);opacity:.55;pointer-events:none"/>';
  return s;},
 /* 三角フラスコ: 底幅wb・首幅wn・全高h・首の高さhn */
 flaskE:function(cx,by,wb,wn,h,hn,o){o=o||{};
  var l=cx-wb/2,r=cx+wb/2,nl=cx-wn/2,nr=cx+wn/2,t=by-h,sh=by-(h-hn),s="";
  var body='M'+nl+' '+t+' L'+nl+' '+sh+' L'+l+' '+(by-4)+' Q'+l+' '+by+' '+(l+6)+' '+by+' L'+(r-6)+' '+by+' Q'+r+' '+by+' '+r+' '+(by-4)+' L'+nr+' '+sh+' L'+nr+' '+t;
  var lv=o.lv||0;
  if(lv>0||o.anim){var f=o.anim?o.anim[3]:lv,y=by-(h-hn)*f;
    /* 液面での幅: 斜辺上の位置(y) */
    var k=(by-y)/(by-sh),wl=l+(nl-l)*k,wr=r-(r-nr)*k;
    var liq='<path d="M'+wl+' '+y+' L'+(l+1.5)+' '+(by-4)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+7)+' '+(by-1.5)+' L'+(r-7)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-4)+' L'+wr+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/><ellipse cx="'+cx+'" cy="'+y+'" rx="'+((wr-wl)/2)+'" ry="2.6" style="fill:#fff;fill-opacity:.5"/>';
    s+=pLv(liq,o.anim);}
  s='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>'+s;
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(nl-3)+' '+t+' L'+(nr+3)+' '+t+'" style="'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(l+10)+' '+(by-10)+' L'+(nl-3)+' '+(sh+4)+'" style="stroke:#fff;stroke-width:4;stroke-opacity:.55;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.5;stroke:none"/>';
  return s;},
 /* 丸底(平底)フラスコ: 中心(cx,cy)・半径r・首 */
 flaskR:function(cx,cy,r,nw,nh,o){o=o||{};
  var a=Math.asin(nw/2/r),dx=r*Math.cos(a),ny=cy-dx,s="",body='M'+(cx-nw/2)+' '+(ny-nh)+' L'+(cx-nw/2)+' '+ny+' A'+r+' '+r+' 0 1 0 '+(cx+nw/2)+' '+ny+' L'+(cx+nw/2)+' '+(ny-nh);
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  if(o.lv){var y=cy+r-2*r*o.lv,hw=Math.sqrt(Math.max(0,r*r-(y-cy)*(y-cy)));
    s+=pLv('<path d="M'+(cx-hw)+' '+y+' A'+r+' '+r+' 0 '+(o.lv>.5?1:0)+' 0 '+(cx+hw)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/><ellipse cx="'+cx+'" cy="'+y+'" rx="'+hw+'" ry="2.6" style="fill:#fff;fill-opacity:.5"/>',o.anim);}
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(cx-r*.62)+' '+(cy+r*.32)+' A'+(r*.7)+' '+(r*.7)+' 0 0 1 '+(cx-r*.5)+' '+(cy-r*.5)+'" style="stroke:#fff;stroke-width:4.5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.45;stroke:none"/>';
  return s;},
 /* 試験管 */
 tube:function(cx,by,w,h,o){o=o||{};var l=cx-w/2,r=cx+w/2,t=by-h,rr=w/2,s="";
  var body='M'+l+' '+t+' L'+l+' '+(by-rr)+' A'+rr+' '+rr+' 0 0 0 '+r+' '+(by-rr)+' L'+r+' '+t;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  if(o.lv||o.anim){var f=o.anim?(o.lvTop||o.anim[3]):o.lv,y=by-h*f;s+=o.anim?'<g class="fadein" style="--d:'+o.anim[0]+'s">'+pLv('<path d="M'+(l+1.5)+' '+y+' L'+(l+1.5)+' '+(by-rr)+' A'+(rr-1.5)+' '+(rr-1.5)+' 0 0 0 '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>',o.anim)+'</g>':pLv('<path d="M'+(l+1.5)+' '+y+' L'+(l+1.5)+' '+(by-rr)+' A'+(rr-1.5)+' '+(rr-1.5)+' 0 0 0 '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>',null);}
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/><path d="M'+(l-2)+' '+t+' L'+(r+2)+' '+t+'" style="'+PI+'"/>';
  s+='<rect x="'+(l+3)+'" y="'+(t+6)+'" width="3" height="'+(h-w-10)+'" rx="1.5" style="fill:#fff;fill-opacity:.6"/>';
  return s;},
 /* ろうと(円錐形): 上端中心 (cx,top)・上端幅w・錐の高さh・足の長さst */
 funnel:function(cx,top,w,h,st,o){o=o||{};var l=cx-w/2,r=cx+w/2,sw=o.sw||7,s="";
  var body='M'+l+' '+top+' L'+(cx-sw/2)+' '+(top+h)+' L'+(cx-sw/2)+' '+(top+h+st+(o.cut&&o.flip?10:0))+' L'+(cx+sw/2)+' '+(top+h+st+(o.cut&&!o.flip?10:0))+' L'+(cx+sw/2)+' '+(top+h)+' L'+r+' '+top;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  if(o.paper)s+='<path d="M'+(l+6)+' '+(top+3)+' L'+(cx-1)+' '+(top+h-1)+' L'+(r-6)+' '+(top+3)+' Z" style="fill:#fff;fill-opacity:.9;stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/><path d="M'+(l-2)+' '+top+' L'+(r+2)+' '+top+'" style="'+PI+'"/>';
  s+='<path d="M'+(l+8)+' '+(top+4)+' L'+(cx-sw/2-1)+' '+(top+h-4)+'" style="stroke:#fff;stroke-width:3.5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  return s;},
 /* ゴム栓: 上端中心 (cx,top)・上幅wt・下幅wb・高さh */
 stopper:function(cx,top,wt,wb,h){return '<polygon points="'+(cx-wt/2)+','+top+' '+(cx+wt/2)+','+top+' '+(cx+wb/2)+','+(top+h)+' '+(cx-wb/2)+','+(top+h)+'" style="fill:url(#pgR);stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>';},
 /* 金属(スタンド・クランプの棒など)の長方形 */
 rod:function(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(3,w/2)+'" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/>';},
 /* スタンドの台(立体): 左上 (x,y)・幅w */
 base:function(x,y,w){return '<polygon points="'+x+','+y+' '+(x+w)+','+y+' '+(x+w+16)+','+(y-12)+' '+(x+16)+','+(y-12)+'" style="fill:#C9D0D4;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="11" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/><polygon points="'+(x+w)+','+y+' '+(x+w+16)+','+(y-12)+' '+(x+w+16)+','+(y-1)+' '+(x+w)+','+(y+11)+'" style="fill:#8B949A;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>';},
 /* ガスバーナー: 底中心 (cx,by)・高さh。flame:true で炎 */
 burner:function(cx,by,h,o){o=o||{};var s='<ellipse cx="'+cx+'" cy="'+by+'" rx="26" ry="6" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/>';
  s+='<path d="M'+(cx-5)+' '+by+' L'+(cx-4)+' '+(by-h+12)+' L'+(cx+4)+' '+(by-h+12)+' L'+(cx+5)+' '+by+' Z" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.6"/>';
  s+='<rect x="'+(cx-7)+'" y="'+(by-h)+'" width="14" height="'+(h-10)+'" rx="2" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(cx-9)+'" y="'+(by-h+(h-10)*.58)+'" width="18" height="8" rx="2" style="fill:#6E767B;stroke:var(--ink);stroke-width:1.6"/>';
  s+='<path d="M'+(cx+5)+' '+(by-4)+' C'+(cx+30)+' '+(by+6)+' '+(cx+44)+' '+(by-6)+' '+(cx+60)+' '+(by-2)+'" style="stroke:var(--ink);stroke-width:5;fill:none;stroke-linecap:round"/>';
  if(o.flame!==false)s+='<g class="flame"><path d="M'+cx+' '+(by-h-2)+' C'+(cx-9)+' '+(by-h-12)+' '+(cx-7)+' '+(by-h-30)+' '+cx+' '+(by-h-42)+' C'+(cx+7)+' '+(by-h-30)+' '+(cx+9)+' '+(by-h-12)+' '+cx+' '+(by-h-2)+' Z" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2;fill-opacity:.9"/><path d="M'+cx+' '+(by-h-4)+' C'+(cx-4)+' '+(by-h-10)+' '+(cx-3)+' '+(by-h-20)+' '+cx+' '+(by-h-26)+' C'+(cx+3)+' '+(by-h-20)+' '+(cx+4)+' '+(by-h-10)+' '+cx+' '+(by-h-4)+' Z" style="fill:#F6E27A;stroke:none"/></g>';
  return o.flip?'<g transform="translate('+(2*cx)+' 0) scale(-1 1)">'+s+'</g>':s;},
 /* 三脚と金網 */
 tripod:function(cx,by,w,h){var l=cx-w/2,r=cx+w/2,t=by-h;return '<path d="M'+(l+6)+' '+t+' L'+l+' '+by+' M'+(cx)+' '+(t+4)+' L'+cx+' '+by+' M'+(r-6)+' '+t+' L'+r+' '+by+'" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round;fill:none"/><ellipse cx="'+cx+'" cy="'+t+'" rx="'+(w/2)+'" ry="6" style="fill:#D5DADD;fill-opacity:.9;stroke:var(--ink);stroke-width:2"/><ellipse cx="'+cx+'" cy="'+t+'" rx="'+(w/2-3)+'" ry="4" style="fill:url(#gz);stroke:none"/>';},
 /* 分液ろうと: 底(活栓の先)中心 (cx,by)・全高h */
 sep:function(cx,by,h,o){o=o||{};var s="",t=by-h,bw=44,bt=t+h*.14,bb=by-h*.16;
  var body='M'+(cx-6)+' '+t+' L'+(cx-6)+' '+bt+' C'+(cx-bw)+' '+(bt+h*.12)+' '+(cx-bw)+' '+(bb-h*.18)+' '+(cx-5)+' '+bb+' L'+(cx-5)+' '+(by-8)+' L'+(cx+5)+' '+(by-8)+' L'+(cx+5)+' '+bb+' C'+(cx+bw)+' '+(bb-h*.18)+' '+(cx+bw)+' '+(bt+h*.12)+' '+(cx+6)+' '+bt+' L'+(cx+6)+' '+t;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<rect x="'+(cx-14)+'" y="'+(by-h*.17)+'" width="28" height="10" rx="3" style="fill:url(#pgW);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(cx-3)+'" y="'+(by-h*.17+10)+'" width="6" height="14" style="fill:url(#pgW);stroke:var(--ink);stroke-width:1.5"/>';
  s+='<path d="M'+(cx-bw+10)+' '+(bt+h*.2)+' C'+(cx-bw+6)+' '+(bt+h*.32)+' '+(cx-bw+10)+' '+(bb-h*.28)+' '+(cx-bw+18)+' '+(bb-h*.18)+'" style="stroke:#fff;stroke-width:5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.4;stroke:none"/>';
  return s;},
 /* ガラス管(ゴム管): パスと太さ */
 hose:function(d,w){return tube(d,w,"#C9BFAE");}
};
/* ========== 問題ページ共通(選択 → 解説動画) ==========
   pq({k,q,cap,opts,ans,ac,fig}) : 問題文と選択肢 → 答えを選ぶ → 図で解説 */
function pqBox(x,y,w,h,kind,d,col){
  var q=G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(kind==="l"?'#EAF3F9':'none')+';stroke:var(--ink);stroke-width:2"/>'),i,c=col||"#9DB7E8";
  if(kind==="s")for(i=0;i<9;i++)q+=ptc(x+w*.2+(i%3)*w*.3,y+h*.22+Math.floor(i/3)*h*.28,6,c,d+.2,1.3,1,.12+(i%3)*.02);
  if(kind==="l")for(i=0;i<8;i++)q+=bnc(x+1,y+h*.35,x+w-1,y+h-1,6,c,d+.2,w*(.45+.1*(i%3)),h*(.35+.08*(i%2)),x+w*.18+(i%4)*w*.22,y+h*.52+Math.floor(i/4)*h*.26);
  if(kind==="g")[[.18,.22],[.8,.2],[.2,.78],[.8,.8],[.5,.15],[.5,.85]].forEach(function(p,k){q+=bnc(x+1,y+1,x+w-1,y+h-1,6,c,d+.2+k*.04,w*(1.1+.25*(k%3)),h*(1.0+.2*(k%2)),x+w*p[0],y+h*p[1]);});
  return q;
}
function pq(o){
  var qcap=o.cap||o.q.replace("|",""),r=Math.max(10,Math.ceil(qcap.length/5)+3),d=r+Math.ceil(o.ac.length/5)+4,L="アイウエ";
  return {d:d,r:r,pqd:{opts:o.opts,a:o.ans},caps:[[0,qcap],[r,o.ac]],svg:function(){
    var s=cardR(24,36,752,66,.3),i;
    o.q.split("|").forEach(function(t,k){s+=tt(44,64+k*26,t,.5,17,"nm","start");});
    o.opts.forEach(function(t,i){var y=124+i*40,dd=1+i*.5;
      s+=G(dd,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:var(--surface);stroke:var(--line);stroke-width:1.5"/>')+tt(46,y+22,L.charAt(i)+"  "+t,dd,15,"nm","start");
      if(i===o.ans)s+=G(r,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(386,y+24,"○",r,20,"hv","end");});
    s+=o.fig(r);
    return s;}};
}
/* ========== 問いかけ(各回に1つ。選ばせず、考える時間をとってから答えを見せる) ==========
   ask({q,cap,think,ac,figQ,figA}) → 場面。 q: 問題文('|'で改行) figQ():問いの図(左) figA(r):答えの図(右、時刻r以降) */
function askCue(t0,n,x,y,sz,lab){var s=tt(x,y-sz-4,lab||"考えてみよう",t0,20,"hv"),k;for(k=0;k<n;k++)s+=ko(t0+k+1,tt(x,y,String(n-k),t0+k,sz,"hv"));return s;}
function ask(o){
  var qc=o.cap||o.q.replace("|",""),tq=Math.max(8,Math.ceil(qc.length/5)+2),TH=o.think||8,r=tq+TH,d=r+Math.ceil(o.ac.length/5)+Math.max(6,o.hold||8);
  return {d:d,tq:tq,r:r,caps:[[0,qc],[tq,"少し考えてみましょう。"],[r,o.ac]],
   svg:function(){
    var s=cardR(24,36,752,66,.3);
    o.q.split("|").forEach(function(t,k){s+=tt(44,64+k*26,t,.5,17,"nm","start");});
    s+=o.figQ(r);
    s+=ko(r,askCue(tq,TH,608,214,64))+G(r,'<rect x="450" y="118" width="316" height="34" rx="17" style="fill:var(--accent);opacity:.14"/>')+tt(608,142,o.ans?"答え: "+o.ans:"答え",r,20,"hv");
    s+=o.figA(r);
    return s;}};
}
function askAdd(A,sc,at){A.splice(at<0?A.length+at:at,0,sc);var i=A.indexOf(sc);addHd2(A,i,[[0,sc.tq,"問いかけ"],[sc.tq,sc.r,"考えよう"],[sc.r,sc.d,"答え"]]);}
/* ========== 第1回 物質の分類 ========== */
var L1=[
{d:6,caps:[[0,"第1回は物質をどう分類するかを学びます。"]],svg:title1("元素・単体・化合物・純物質・混合物・同素体")},
/* 1 原子と分子 */
{d:18,caps:[[0,"身のまわりの物質はとても小さな粒子でできています。物質をつくる基本の粒子を原子といいます。"],[5.5,"原子がいくつか結びついてできた粒子を、分子といいます。水の分子は酸素原子1個と水素原子2個からできています。"],[12.5,"原子の中身は第5回でくわしく見ます。"]],
 svg:function(){
  var o=cardR(40,40,220,240,.2)+cardR(290,40,220,240,.2)+cardR(540,40,220,240,.2);
  o+=tt(150,84,"原子",.5,28,"ttl")+mol("Ar",150,170,2.6,1.2)+tt(150,250,"アルゴン原子 Ar",1.6,18,"mut");
  o+=tt(400,84,"分子",6,28,"ttl")+mol("H2O",400,165,2.4,6.4)+tt(400,250,"水分子 "+fm("H_{2}O"),7.2,18,"mut");
  o+=tt(650,84,"分子",9,28,"ttl")+mol("O2",650,170,2.4,9.4)+tt(650,250,"酸素分子 "+fm("O_{2}"),10,18,"mut");
  return o;}},
/* 2 元素 */
{d:28,caps:[[0,"物質を構成する基本的な成分を元素といいます。元素は約120種類あり、そのうち約90種類が自然界に存在します。"],[9,"元素はラテン語名などの頭文字、またはそれに小文字を添えた、元素記号で表します。"],[15,"水素 H、炭素 C、窒素 N、酸素 O、ナトリウム Na、硫黄 S、リン P、鉄 Fe、銅 Cu はよく出てくる元素です。"],[23,"原子は「粒」の名前、元素は「原子の種類」の名前です。"]],
 svg:function(){
  var N=["水素","炭素","窒素","酸素","ナトリウム","硫黄","リン","鉄","銅"],S=["H","C","N","O","Na","S","P","Fe","Cu"],o="";
  o+=tt(36,90,"元素名",.4,17,"mut","start")+tt(36,170,"元素記号",.6,17,"mut","start");
  N.forEach(function(n,i){var x=140+i*72,d=15.2+i*.6;o+=cardR(x-34,100,68,100,d)+tt(x,140,n,d+.1,i==4?13:17,"nm")+tt(x,182,S[i],d+.3,30,"fx");});
  return o;}},
/* 3 単体と化合物 */
{d:46,caps:[[0,"元素の組み合わせで物質を分けてみます。1種類の元素だけからなる物質を単体といいます。"],[7,"水素 H₂、酸素 O₂、塩素 Cl₂、ナトリウム Na、鉄 Fe などが単体です。"],[18,"2種類以上の元素からなる物質を化合物といいます。"],[24,"水 H₂O、二酸化炭素 CO₂、塩化ナトリウム NaCl、エタノール C₂H₆O などが化合物です。"],[35,"「酸素」「水素」のように元素と単体は同じ名前で呼ばれることが多いので、注意しましょう。"]],
 svg:function(){
  var o=cardR(30,36,360,264,.2)+cardR(410,36,360,264,17)+tt(210,78,"単体",.4,28,"ttl")+tt(590,78,"化合物",17.4,28,"ttl");
  o+=tt(210,106,"1種類の元素だけ",1,18,"mut")+tt(590,106,"2種類以上の元素",18,18,"mut");
  o+=mol("H2",80,160,1.6,7.4)+tt(80,206,fm("H_{2}"),7.6,22,"fx")+mol("O2",160,160,1.6,8.2)+tt(160,206,fm("O_{2}"),8.4,22,"fx")+mol("Cl2",250,160,1.5,9)+tt(250,206,fm("Cl_{2}"),9.2,22,"fx")+mol("Na",320,160,1.7,9.8)+tt(320,206,"Na",10,22,"fx")+mol("Fe",160,252,1.7,10.6)+tt(160,288,"Fe",10.8,22,"fx");
  o+=mol("H2O",480,165,1.7,24.4)+tt(480,216,fm("H_{2}O"),24.6,22,"fx")+mol("CO2",610,160,1.5,25.2)+tt(610,206,fm("CO_{2}"),25.4,22,"fx")+tt(520,262,"NaCl",26,26,"fx")+tt(680,262,fm("C_{2}H_{6}O"),26.6,26,"fx");
  o+=tg("注意",35)+tt(400,324,"「元素」と「単体」は同じ名前で呼ばれやすい",35.5,21,"hv");
  return o;}},
/* 4 純物質 */
{d:34,caps:[[0,"1種類の物質だけからなるものを純物質といいます。純物質は単体か化合物のどちらかです。"],[9,"酸素だけを集めた容器の中はすべて同じ酸素分子 O₂ です。水だけを集めた容器の中はすべて同じ水分子 H₂O です。"],[19,"純物質は決まった融点・沸点・密度を示します。融点は固体が液体になる温度、沸点は液体が沸騰して気体になる温度、密度は体積1あたりの質量です。"]],
 svg:function(){
  var o=tt(200,32,"酸素(単体)",9,22,"nm")+tt(600,32,"水(化合物)",12,22,"nm");
  o+='<g class="fadein" style="--d:.3s"><rect class="glass" x="80" y="46" width="240" height="190" rx="14"/><rect class="glass" x="480" y="46" width="240" height="190" rx="14"/></g>';
  scatter(14,200,142,0,48,5,"rect",90,70).forEach(function(p,i){o+=mol("O2",p[0].toFixed(1),p[1].toFixed(1),1.4,9.4+i*.1,p[2]);});
  scatter(14,600,142,0,48,9,"rect",90,70).forEach(function(p,i){o+=mol("H2O",p[0].toFixed(1),p[1].toFixed(1),1.3,12.4+i*.1,p[2]);});
  o+=tt(200,262,"すべて同じ分子",13,19,"mut")+tt(600,262,"すべて同じ分子",13.4,19,"mut");
  o+=tg("補足",19)+tt(400,314,"純物質の水:融点 0℃・沸点 100℃(一定)",20,22,"hv");
  return o;}},
/* 5 混合物(空気) */
{d:44,caps:[[0,"2種類以上の物質が混じり合っているものを、混合物といいます。"],[5,"空気を分子のレベルで見てみましょう。空気は窒素 N₂ が約78%、酸素 O₂ が約21%、そのほかにアルゴン Ar などが混じった混合物です。"],[17,"混じっていてもそれぞれの分子は自分の性質を保っています。"],[24,"混合物では混ざる割合が決まっていません。"],[31,"そのため、混合物の融点や沸点は混ざる割合によって変わります。"]],
 svg:function(){
  var o="",cx=250,cy=186,R=138;
  o+='<g class="fadein" style="--d:.3s"><circle class="glass" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/></g>'+tt(cx,22,"空気(拡大したようす)",.4,18,"mut");
  var P=scatter(16,cx,cy,R-26,50,3),k=0;
  P.forEach(function(p,i){var kind=(i===5)?"Ar":(i%5===0)?"O2":"N2";o+=mol(kind,p[0].toFixed(1),p[1].toFixed(1),1.3,5.6+i*.18,p[2]);});
  o+=cardR(450,40,320,160,5)+mol("N2",486,80,1.4,6)+tt(526,87,"窒素 "+fm("N_{2}")+" 約78%",6.2,19,"nm","start")+mol("O2",486,130,1.4,7)+tt(526,137,"酸素 "+fm("O_{2}")+" 約21%",7.2,19,"nm","start")+mol("Ar",486,180,1.4,8)+tt(526,187,"アルゴン Ar など 約1%",8.2,17,"nm","start");
  o+=tt(610,236,"割合は決まっていない",24.5,22,"hv")+tt(610,282,"→ 沸点・融点も変わる",31.5,22,"hv");
  return o;}},
/* 6 溶液 */
{d:24,caps:[[0,"食塩水で用語を確認します。"],[3,"物質を溶かしている液体を溶媒、溶けている物質を溶質、溶質が溶媒に溶けた液全体を溶液といいます。"],[9,"溶質の食塩 NaCl は固体でナトリウムイオン Na⁺ と塩化物イオン Cl⁻ が並んでできています。水に入れるとこのイオンにばらばらに分かれて、全体に広がります。これを電離といいます。"],[18,"溶媒が水の溶液はとくに水溶液といいます。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><path class="glass" d="M240 60 L240 250 Q240 275 265 275 L535 275 Q560 275 560 250 L560 60"/><path d="M243 120 L243 250 Q243 272 265 272 L535 272 Q557 272 557 250 L557 120Z" class="water"/></g>';
  /* 固体の NaCl(イオンが規則正しく並ぶ)→ 電離して広がる */
  var T=[[290,170],[350,150],[430,140],[500,175],[300,235],[375,200],[455,220],[510,240]],L=[],c,r,i;
  for(r=0;r<2;r++)for(c=0;c<4;c++){i=r*4+c;
    var x0=370+c*23,y0=237+r*23,na=((c+r)%2===0),tx=T[i][0]-x0,ty=T[i][1]-y0;
    o+='<g class="trv" style="--d:11s;--dur:5s;--mx:'+tx+'px;--my:'+ty+'px">'+dotl(x0,y0,11,na?AC.Na:AC.Cl,na?"Na⁺":"Cl⁻",3.4+i*.1,9)+'</g>';}
  o+=ko(10.5,tt(403,298,"食塩 NaCl(固体)",5,16,"mut"));
  o+=tt(150,150,"溶質",5,24,"hv")+tt(150,178,"食塩",5.2,18,"mut")+tt(650,150,"溶媒",3.6,24,"hv")+tt(650,178,"水",3.8,18,"mut")+tt(650,216,"溶液",6.5,24,"hv")+tt(650,244,"食塩水",6.8,18,"mut")+tt(650,286,"水溶液",18.4,24,"hv");
  return o;}},
/* 7 混合物の例 */
{d:24,caps:[[0,"混合物の例を確認します。空気、海水、岩石、石油、塩酸、食塩水などはすべて混合物です。"],[8,"海水や食塩水は水に塩化ナトリウムなどが溶けたものです。石油はさまざまな炭化水素の混合物です。"],[16,"塩酸は塩化水素という気体が水に溶けた水溶液で、これも混合物です。純物質の塩化水素とは別のものです。"]],
 svg:function(){
  var it=[["空気","N₂・O₂など",0],["海水","水・塩化ナトリウムなど",1],["岩石","いろいろな鉱物",2],["石油","いろいろな炭化水素",3],["塩酸","塩化水素の水溶液",4],["食塩水","塩化ナトリウムの水溶液",5]],o="";
  it.forEach(function(e,i){var x=40+(i%3)*240,y=40+Math.floor(i/3)*140,d=.4+i*.8;o+=cardR(x,y,220,120,d)+tt(x+110,y+50,e[0],d+.2,28,"nm")+tt(x+110,y+86,e[1],d+.4,15,"mut");});
  o+=tg("入試ポイント",16)+tt(400,326,"塩酸・食塩水・海水・空気 → 混合物",16.4,21,"hv");
  return o;}},
/* 8 同素体 */
{d:38,caps:[[0,"同じ元素からなる単体で性質の異なる物質どうしを、同素体といいます。"],[4,"炭素 C にはダイヤモンド、黒鉛、フラーレン C₆₀、カーボンナノチューブがあります。"],[12,"酸素 O には酸素 O₂ とオゾン O₃ があります。"],[18,"リン P には黄リン P₄ と赤リン P があります。"],[24,"硫黄 S には斜方硫黄 S₈、単斜硫黄 S₈、ゴム状硫黄 S があります。"],[32,"S、C、O、P の4つは頭文字から「SCOP(スコップ)」と覚えます。"]],
 svg:function(){
  var rows=[["C","ダイヤモンド・黒鉛・フラーレン C₆₀・カーボンナノチューブ",4],["O","酸素 O₂・オゾン O₃",12],["P","黄リン P₄・赤リン P",18],["S","斜方硫黄 S₈・単斜硫黄 S₈・ゴム状硫黄 S",24]],o="";
  rows.forEach(function(r,i){var y=46+i*60;o+=cardR(40,y,720,52,r[2]-.2)+dotl(86,y+26,20,[CK,CO,CE,CN][i],r[0],r[2],18)+tt(130,y+34,r[1],r[2]+.6,i%3==0?19:22,"nm","start");});
  o+=tt(400,26,"同じ元素の単体で性質が異なるもの",.4,20,"hv")+tg("入試ポイント",32)+tt(400,316,"SCOP:S・C・O・P",32.4,22,"hv");
  return o;}},
/* 9 元素か単体か */
{d:56,caps:[[0,"入試では「元素」と「単体」の区別がよく問われます。下線部はどちらの意味でしょうか。"],[5,"判断の目安は水に溶けにくいなどの具体的な性質を示していれば単体、物質を構成する成分を表していれば元素です。"],[14,"(1)酸素は水に溶けにくい。これは性質なので単体です。"],[20,"(2)食塩にはナトリウムと塩素が含まれる。成分なので元素です。"],[27,"(3)植物の生育には窒素が欠かせない。成分としての窒素なので元素です。"],[34,"(4)黄リンも赤リンもリンの同素体である。成分としてのリンなので元素です。"],[42,"(5)水を電気分解すると水素と酸素を生じる。実際に得られる気体なので単体です。"],[50,"迷ったら、「具体的な物質として取り出せるか」を考えます。"]],
 svg:function(){
  var Q=[["(1)","酸素は、水に溶けにくい。","単体",14],["(2)","食塩にはナトリウムと塩素が含まれる。","元素",20],["(3)","植物の生育には窒素が欠かせない。","元素",27],["(4)","黄リンも赤リンもリンの同素体である。","元素",34],["(5)","水を電気分解すると水素と酸素を生じる。","単体",42]],o="";
  Q.forEach(function(q,i){var y=40+i*52,dq=.4+i*.8;o+=cardR(40,y,720,44,dq)+tt(62,y+30,q[0],dq+.1,20,"mut","start")+tt(110,y+30,q[1],dq+.2,20,"nm","start")+tt(730,y+30,q[2],q[3]+2.5,24,"hv","end");});
  o+=tg("入試ポイント",5)+tt(400,328,"具体的な性質・取り出せる物質 → 単体  /  成分 → 元素",50.5,19,"hv");
  return o;}},
/* 10 まとめ */
{d:18,caps:[[0,"物質の分類をまとめます。物質は純物質と混合物に分かれ、純物質は単体と化合物に分かれます。"],[9,"同素体は単体の中の分類です。"]],
 svg:function(){
  var o=cardR(300,18,200,54,.2)+tt(400,55,"物質",.3,26,"ttl");
  o+=line1(360,72,200,116,1.2)+line1(440,72,600,116,1.2);
  o+=cardR(100,116,200,54,1.5)+tt(200,152,"純物質",1.6,26,"nm")+cardR(500,116,200,54,1.5)+tt(600,152,"混合物",1.6,26,"nm")+tt(600,198,"空気・海水・食塩水",3,18,"mut");
  o+=line1(170,170,110,226,3.4)+line1(230,170,290,226,3.4);
  o+=cardR(30,226,160,50,3.6)+tt(110,260,"単体",3.8,24,"nm")+cardR(210,226,160,50,3.6)+tt(290,260,"化合物",3.8,24,"nm");
  o+=tt(110,300,fm("O_{2}")+"・Fe",4.6,18,"mut")+tt(290,304,fm("H_{2}O")+"・NaCl",4.6,18,"mut");
  o+=tt(110,334,"同素体",9.5,18,"hv");
  return o;}}
];
/* ===== 第1回 補足(図録): 融点・沸点 / 均一・不均一 ===== */
L1.splice(10,0,
/* 10 水の加熱曲線(-3℃の氷から)+水分子の拡大図(グラフに合わせて変わる) */
{d:72,caps:[[0,"氷を−3℃から加熱して、水の温度の変化を調べます。右の図は水分子のようすを拡大したものです。氷は固体、水は液体、水蒸気は気体です。"],[9,"−3℃の氷を加熱すると温度が上がります。氷の分子は決まった位置で振動していて、温度が上がるほど、その振動が激しくなります。"],[15,"0℃になると激しく振動する分子が氷を形づくっている分子どうしの引力を、ふり切りはじめます。氷がとけはじめます。氷と水が混じっている間は加熱を続けても、温度は0℃のまま上がりません。"],[28,"すべて水になるとふたたび温度が上がります。液体の水では温度が上がるほど、分子が速く動きまわります。水分子どうしは水素結合という引力で、ゆるくつながっています。くわしくは第10回で学びます。"],[38,"100℃になると液体の分子が水素結合を切って、勢いよく飛び出し、気体の水蒸気になりはじめます。水と水蒸気が混じっている間も加熱を続けて、温度は100℃のままです。"],[51,"すべて水蒸気になるとまた温度が上がります。気体の分子は温度が上がるほど、さらに速く飛びまわります。"],[62,"このように状態が変わっている間は加熱しても温度が上がりません。このわけは第4回の「状態変化と熱運動」で、くわしく学びます。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  o+=tt(80,125,"100",.5,14,"mut","end")+tt(80,255,"0",.5,14,"mut","end")+tt(80,271,"−3",.5,12,"mut","end");
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/><line x1="90" y1="250" x2="520" y2="250" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+=G(15,'<rect x="130" y="241" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>')+G(38,'<rect x="330" y="111" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>');
  var sg=function(d,dur,path,col){return '<path class="draw" pathLength="1" d="'+path+'" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:4.5;fill:none;stroke-linecap:round"/>';};
  o+=sg(9,3.5,"M90 254 L130 250","var(--accent)")+sg(15,12,"M130 250 L250 250","#E8782A")+sg(28,9,"M250 250 L330 120","var(--accent)")+sg(38,12,"M330 120 L450 120","#E8782A")+sg(51,10,"M450 120 L500 70","var(--accent)");
  o+=tt(104,236,"氷",9.2,14,"hv","middle")+tt(150,278,"氷と水が混じっている",16,14,"cl","start")+tt(318,214,"水",28.5,14,"hv","start")+tt(380,102,"水と水蒸気が混じっている",39,14,"cl","middle")+tt(440,70,"水蒸気",51.5,14,"hv","middle");
  o+=dotc(90,254,6,"#5AA0E0",.8,1)+ko(14,tt(112,276,"−3℃",.9,13,"cl","start"));
  /* 右: 水分子の拡大図 */
  var BX=552,BY=84,BW=218,BH=186,C=4,R=3,X0=BX+40+14,Y0=BY+44,DX=46,DY=50,r,c,i,n;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"水分子のようす(拡大)",.5,15,"nm");
  o+='<g class="fadein" style="--d:.7s"><rect class="glass" x="'+BX+'" y="'+BY+'" width="'+BW+'" height="'+BH+'" rx="12"/></g>';
  var rr=rnd(23),base=[],liq=[],gas=[];
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;base.push([x,y,0]);
    liq.push([x+(rr()-.5)*30,y+(rr()-.5)*30,Math.round((rr()-.5)*90)]);
    gas.push([BX+40+c*48+(rr()-.5)*24,BY+36+r*56+(rr()-.5)*30,Math.round((rr()-.5)*120)]);}
  var vb=function(ax,dur,d,inner){return '<g class="vib" style="--ax:'+ax+'px;--ay:'+ax+'px;--dur:'+dur+'s;--d:'+d+'s">'+inner+'</g>';};
  var set=function(P,t0,t1,ax,dur,rot){var q="";P.forEach(function(p,i){q+=vb(ax*(.8+.4*((i*7)%5)/4),dur*(.9+.2*((i*3)%4)/3),t0+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]));});return t1?ko(t1,G(t0,q)):G(t0,q);};
  /* 氷: 柵(引力の線)でとめられ、振動が激しくなる→柵がこわれ、分子がはなれる */
  var lines="";n=0;
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;
    if(c<C-1)lines+=ko(16+(n++)*.62,'<line x1="'+(x+17)+'" y1="'+y+'" x2="'+(x+DX-17)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');
    if(r<R-1)lines+=ko(16+(n++)*.62,'<line x1="'+x+'" y1="'+(y+15)+'" x2="'+x+'" y2="'+(y+DY-15)+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');}
  o+=G(1.6,lines);
  o+=set(base,1.6,9,1.4,.9)+set(base,9,12,3,.5)+'';
  /* 12秒〜: 振動が激しい氷。16秒から分子がとけて液体の位置へ移る */
  var mv='';base.forEach(function(p,i){var dx=(liq[i][0]-p[0]).toFixed(1),dy=(liq[i][1]-p[1]).toFixed(1);
    mv+='<g class="trv" style="--d:'+(17+(i%6)*.9)+'s;--dur:7s;--mx:'+dx+'px;--my:'+dy+'px">'+vb(5*(.8+.4*((i*7)%5)/4),.34*(.9+.2*((i*3)%4)/3),12+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>';});
  o+=ko(28,G(12,mv));
  /* 液体: 温度が上がるほど速くなる。100℃から、1個ずつ気体になって飛び出す */
  o+=set(liq,28,31,4,.45)+set(liq,31,34,7,.3);
  var tl=[];liq.forEach(function(p,i){tl.push(39+i*.85);});
  liq.forEach(function(p,i){
    o+=ko(tl[i],G(34,vb(10*(.8+.4*((i*7)%5)/4),.2*(.9+.2*((i*3)%4)/3),34+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))));
    o+=ko(51,G(tl[i],'<g class="trv" style="--d:'+tl[i]+'s;--dur:1.8s;--mx:'+(gas[i][0]-p[0]).toFixed(1)+'px;--my:'+(gas[i][1]-p[1]).toFixed(1)+'px">'+vb(14,.17,tl[i],mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>'));});
  /* 液体の水素結合: 34秒にあらわれ、飛び出す分子の分から1本ずつ赤くなって切れる */
  var hl="",a;
  for(r=0;r<R;r++)for(c=0;c<C;c++){a=r*C+c;
    [c<C-1?a+1:-1,r<R-1?a+C:-1].forEach(function(b){if(b<0)return;
      var dx=liq[b][0]-liq[a][0],dy=liq[b][1]-liq[a][1],L=Math.sqrt(dx*dx+dy*dy);if(L<26)return;
      var k=Math.min(17,L*.3)/L,x1=(liq[a][0]+dx*k).toFixed(1),y1=(liq[a][1]+dy*k).toFixed(1),x2=(liq[b][0]-dx*k).toFixed(1),y2=(liq[b][1]-dy*k).toFixed(1),ts=Math.min(tl[a],tl[b]),
          ln=function(col,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+col+';stroke-width:'+w+';stroke-dasharray:5 4"/>';};
      hl+=ko(ts-.8,G(34+a*.05,ln("#3F7FD0",2.2)))+ko(ts,G(ts-.8,ln("#D0453A",3.4)));});}
  o+=hl;
  /* 気体: 温度が上がるほど、さらに速く */
  (function(){var X0=BX+3,X1=BX+BW-3,Y0=BY+3,Y1=BY+BH-3,rr2=19,seg=[[51,55,1],[55,59,1.5],[59,0,2.1]],pos=gas.map(function(p){return [p[0],p[1]];}),ELP=0;
    seg.forEach(function(sg,k){var q="";
      pos.forEach(function(p,i){var vx=(80+((i*37)%55))*sg[2],vy=(70+((i*53)%60))*sg[2],mx=i%2,my=(i%3)==0,sx=mx?X0+X1-p[0]:p[0],sy=my?Y0+Y1-p[1]:p[1],
        inner=mol("H2O",0,0,.85,0,gas[i][2]),b=bncG(X0,Y0,X1,Y1,rr2,sg[0],vx,vy,sx,sy,inner);
        q+='<g transform="translate('+(mx?X0+X1:0)+' '+(my?Y0+Y1:0)+') scale('+(mx?-1:1)+' '+(my?-1:1)+')">'+b+'</g>';});
      o+=sg[1]?ko(sg[1],q):q;
      if(sg[1]){var T=sg[1]-sg[0];pos=pos.map(function(p,i){var vx=(80+((i*37)%55))*sg[2],vy=(70+((i*53)%60))*sg[2],mx=i%2,my=(i%3)==0,sx=mx?X0+X1-p[0]:p[0],sy=my?Y0+Y1-p[1]:p[1],nx=bpos(X0,X1,rr2,vx,sx,T),ny=bpos(Y0,Y1,rr2,vy,sy,T);return [mx?X0+X1-nx:nx,my?Y0+Y1-ny:ny];});}});})();
  /* いまの状態(ラベル) */
  var lb=function(t0,t1,a,b){return G(t0,ko(t1,tt(661,298,a,t0,15,"nm")+tt(661,319,b,t0+.2,12.5,"cl")));};
  o+=lb(.9,9,"固体(氷)","引力の柵で決まった位置に固定")+lb(9,15,"固体(氷)","振動が、激しくなる")+lb(15,28,"氷と水が混じっている","引力の柵が、こわれていく")+lb(28,34,"液体(水)","分子が、速く動きまわる")+lb(34,38,"液体(水)","水素結合で、ゆるくつながる");
  o+=lb(38,51,"水と水蒸気が混じっている","水素結合を切って飛び出す")+G(51,tt(661,298,"気体(水蒸気)",51,15,"nm")+tt(661,319,"分子がさらに速く飛びまわる",51.2,12.5,"cl"));
  return o;}},
/* 11 なぜ温度が上がらないのか(分子間の引力を切る) */
{d:64,caps:[[0,"状態が変わっている間はなぜ、加熱しても温度が上がらないのでしょうか。"],[6,"水分子どうしはたがいに引きつけ合っています。氷ではこの分子間の引力で分子が決まった位置に固定されています。"],[16,"加えた熱は分子を速く動かすためではなく、この引力を断ち切るために使われます。引力が切れるにつれて、分子が動けるようになり、氷は水に変わっていきます。だから、温度は0℃のままです。"],[32,"引力がすべて切れて、全部が水になると熱は分子の動きを激しくするために使われます。そこで、温度が上がりはじめます。"],[44,"沸騰も同じです。加えた熱は液体の分子どうしを引き離して、気体にするために使われます。だから、温度は100℃のままです。"],[58,"状態変化の間は熱が引力を切るのに使われるので、温度が一定になります。"]],
 svg:function(){
  var C=4,R=3,X0=146,Y0=150,DX=56,DY=42,r,c,k,o="";
  var cluster=function(t0,tb,spread,seed,jd){
    var rr=rnd(seed),lines="",mols="",n=0,boil=tb>40,LR=[76,150,384,252],GR=[66,58,394,258],i=0;
    for(r=0;r<R;r++)for(c=0;c<C;c++){
      var x=X0+c*DX,y=Y0+r*DY,rot=Math.round(rr()*60-30),ox=((rr()-.5)*2*spread),oy=((rr()-.5)*2*spread*.6);
      if(!boil){
        if(c<C-1){lines+=ko(tb+(n++)*.65,'<line x1="'+(x+12)+'" y1="'+y+'" x2="'+(x+DX-12)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
        if(r<R-1){lines+=ko(tb+(n++)*.65,'<line x1="'+x+'" y1="'+(y+10)+'" x2="'+x+'" y2="'+(y+DY-10)+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
        /* 氷: 引力で固定 → 引力が切れて動きだし、水の中を跳ね返りながら動く(32秒から、温度が上がって速く) */
        var tx=x+ox,ty=y+oy,te=tb+4+6,v=12+(i%4)*3,w=8+(i%3)*3,
            ax=bpos(LR[0],LR[2],11,v,tx,32-te),ay=bpos(LR[1],LR[3],11,w,ty,32-te);
        mols+=ko(te,G(t0,'<g class="trv" style="--d:'+(tb+4)+'s;--dur:6s;--mx:'+ox.toFixed(1)+'px;--my:'+oy.toFixed(1)+'px">'+mol("H2O",x,y,.6,t0,rot)+'</g>'));
        mols+=ko(32,bncG(LR[0],LR[1],LR[2],LR[3],11,te,v,w,tx,ty,mol("H2O",0,0,.6,te,rot)));
        mols+=bncG(LR[0],LR[1],LR[2],LR[3],11,32,v*1.6,w*1.6,ax,ay,mol("H2O",0,0,.6,32,rot));
      }else{
        /* 沸騰: 水の中を動いていた分子が、1個ずつ飛び出して、容器いっぱいに跳ね返る */
        var ts=48+i*.65,v1=18+(i%4)*4,w1=12+(i%3)*4,v2=110+(i%4)*16,w2=90+(i%3)*18,
            bx=bpos(LR[0],LR[2],11,v1,x,ts-t0),by=bpos(LR[1],LR[3],11,w1,y,ts-t0);
        mols+=ko(ts,bncG(LR[0],LR[1],LR[2],LR[3],11,t0,v1,w1,x,y,mol("H2O",0,0,.6,t0,rot)));
        mols+=bncG(GR[0],GR[1],GR[2],GR[3],11,ts,v2,w2,bx,by,mol("H2O",0,0,.6,ts,rot));
      }
      i++;}
    return G(t0,lines)+mols;};
  /* 左: 氷→水(0〜42秒)、右ではなく同じ枠で沸騰(44秒〜) */
  o+='<g class="fadein" style="--d:.3s"><rect class="glass" x="60" y="52" width="340" height="226" rx="14"/></g>';
  o+=G(26,lvl('<rect x="62" y="144" width="336" height="132" rx="0" style="fill:#BFE0F0;opacity:.6"/>',50,16,1,.5));o+=tt(230,40,"水分子のようす",.4,16,"mut");
  o+=ko(43,cluster(5,19,16,11,.5))+ko(28,tt(230,298,"氷(固体)",5,16,"nm"))+G(28,ko(43,tt(230,297,"とけて、水(液体)",28,16,"nm")));
  o+=G(44,tt(230,293,"液体の水",44,16,"nm")+cluster(44,48,52,5,.2));
  /* 熱(下から加わる) */
  var heat='';[150,310].forEach(function(x,i){heat+=fireF(x,339,.45,"#F08A24","#F7C24A","#FFF3C4",null);});
  o+=G(16,heat)+tt(60,322,"加える熱",16,14,"cl","start");
  /* 右: 温度表示 */
  o+=cardR(430,52,330,226,.4);
  o+=ko(30,tt(595,110,"いまの温度",5,16,"mut")+tt(595,180,"0℃",5,60,"hv")+G(18,tt(595,232,"熱を加えているのに変わらない",18,15,"cl")));
  o+=G(32,ko(43.5,tt(595,110,"全部が水になった",32,16,"mut")+tt(595,180,"↗ 上がる",32.4,44,"hv")+tt(595,232,"熱で分子の動きが激しくなる",33,15,"cl")));
  o+=G(44,tt(595,110,"いまの温度",44,16,"mut")+tt(595,180,"100℃",44,60,"hv")+G(47,tt(595,232,"熱を加えているのに変わらない",47,15,"cl")));
  o+=G(6.5,ko(15.5,tt(230,268,"分子が引力で固定されている",6.5,14,"cl")));
  o+=G(16.5,ko(31,tt(230,80,"熱が引力を切るのに使われる",16.5,14,"cl")));
  o+=G(44.5,tt(230,268,"熱が引力を切って、はなれる",44.5,14,"cl"));
  return o;}},
/* 12 純水と食塩水の沸点 */
{d:44,caps:[[0,"純物質と混合物は沸点でも区別できます。水と食塩水を同じように加熱して、温度の変化を比べます。"],[10,"純水は100℃で沸騰を始めると温度が100℃のまま一定になります。純物質の沸点は決まった値です。"],[24,"食塩水は沸騰を始めても温度が上がり続けます。水だけが気体になって減り、食塩水が濃くなるためです。濃くなるほど沸点は高くなります。"],[38,"このように混合物の沸点は混ざる割合によって変わります。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  [[100,"100",120],[60,"60",180],[20,"20",250]].forEach(function(q){o+=tt(80,q[2]+5,q[1],.5,14,"mut","end");});
  o+=dotc(90,250,6,"#5AA0E0",1,1)+ko(10,tt(112,272,"いま 20℃",1.1,13,"cl","start"));
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L440 120" style="--d:10s;--dur:10s;stroke:var(--accent);stroke-width:4;fill:none"/>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L270 108 L480 62" style="--d:24s;--dur:10s;stroke:var(--flame);stroke-width:4;fill:none"/>';
  o+=tt(445,144,"純水:100℃で一定",16,15,"hv","middle")+tt(380,52,"食塩水:上がり続ける",34,15,"cl","middle");
  var bx=552,YG=84,YL=176,bw=118,bh=78;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"沸騰中の食塩水",.5,16,"nm");
  [[YG,"気体","水蒸気"],[YL,"液体","食塩水"]].forEach(function(q,i){
    o+=G(.7+i*.2,'<rect class="glass" x="'+bx+'" y="'+q[0]+'" width="'+bw+'" height="'+bh+'" rx="8"/>')+tt(684,q[0]+34,q[1],.9+i*.2,15,"nm","start")+tt(684,q[0]+54,"("+q[2]+")",.9+i*.2,12.5,"mut","start");});
  [[bx+24,YG+22],[bx+88,YG+30],[bx+56,YG+56]].forEach(function(q,i){o+=G(10,'<g class="jit" style="--d:10s;--dur:.22s">'+mol("H2O",q[0],q[1],.6,10+i*.1,i*40)+'</g>');});
  var LW=[[bx+24,YL+22],[bx+60,YL+22],[bx+96,YL+24],[bx+24,YL+56],[bx+60,YL+56],[bx+96,YL+58]];
  LW.forEach(function(q,i){var m='<g class="jit" style="--d:1.2s;--dur:.7s">'+mol("H2O",q[0],q[1],.6,1.8+i*.1,i*30)+'</g>';if(i===2)m=ko(28,m);if(i===5)m=ko(32,m);if(i===0)m=ko(36,m);o+=m;});
  [[bx+42,YL+40,AC.Na],[bx+78,YL+42,AC.Cl],[bx+60,YL+68,AC.Na]].forEach(function(q,i){o+=dotc(q[0],q[1],6,q[2],3+i*.1,1);});
  [0,1.4,2.8,4.2].forEach(function(k,i){o+=mvd(bx+40+i*16,YL+6,(i%2?-4:6),-(YL-YG)+10,2.4,25+k,4.5,"#E8785A");});
  o+=tt(661,300,"●食塩の粒は残る → 濃くなる",30,12.5,"cl");
  o+=tg("補足",38)+tt(300,334,"混合物の沸点・融点は混ざる割合で変わる",39,20,"hv");
  return o;}},
/* 11 均一混合物と不均一混合物 */
{d:44,caps:[[0,"混合物には成分が均一に混じり合っているものと、そうでないものがあります。"],[8,"空気、海水、食塩水のようにどこをとっても同じ組成の混合物を、均一混合物といいます。"],[20,"岩石や牛乳のように場所によって成分が偏っている混合物を、不均一混合物といいます。"],[32,"また、純物質は物質ごとに決まった密度をもちますが、混合物の密度は成分の割合によって変わります。"]],
 svg:function(){
  var o=cardR(30,40,350,230,.2)+cardR(420,40,350,230,.2);
  o+=tt(205,76,"均一混合物",8,24,"ttl")+tt(595,76,"不均一混合物",20,24,"ttl");
  o+='<g class="fadein" style="--d:8s"><rect class="glass" x="80" y="96" width="250" height="110" rx="10"/></g>';
  o+='<g class="fadein" style="--d:20s"><rect class="glass" x="470" y="96" width="250" height="110" rx="10"/></g>';
  var k,x,y;
  for(k=0;k<30;k++){x=96+(k%10)*24;y=114+Math.floor(k/10)*30;o+=dotc(x+(k%3)*3,y,5,k%2?"#E8A03C":"#7FA2E8",8.5+k*.05,1);}
  var cl=[[500,120,"#E8A03C"],[520,170,"#E8A03C"],[490,180,"#E8A03C"],[640,115,"#7FA2E8"],[670,150,"#7FA2E8"],[690,185,"#7FA2E8"],[610,180,"#7FA2E8"]];
  cl.forEach(function(c,i){for(var j=0;j<4;j++)o+=dotc(c[0]+(j%2)*11,c[1]+Math.floor(j/2)*11,5,c[2],20.5+i*.2+j*.05,1);});
  o+=tt(205,236,"空気・海水・食塩水",10,17,"cl")+tt(595,236,"岩石・牛乳",22,17,"cl");
  o+=cardR(60,282,680,48,32)+tt(400,314,"純物質 → 固有の密度 / 混合物 → 割合で密度が変わる",33,20,"hv");
  return o;}}
);
/* 第4回で再利用する(見出しを付ける前のもの) */
var HC_RAW={d:L1[10].d,caps:L1[10].caps.slice(),svg:L1[10].svg},WHY_RAW={d:L1[11].d,caps:L1[11].caps.slice(),svg:L1[11].svg};
/* 全場面に左上見出し */
(function(){var N=["","原子と分子","元素","単体と化合物","純物質","混合物","溶液","混合物の例","同素体","元素か単体か","沸点・融点","沸点・融点","沸点・融点","均一・不均一","まとめ"];
 for(var i=1;i<L1.length;i++)addHd2(L1,i,[[0,L1[i].d,N[i]]]);})();
/* 第1回: 「なぜ温度が上がらないのか」(11)と「純水と食塩水の沸点」(12)は、第4回(状態変化)・のちの回でくわしく扱うため外す */
L1.splice(11,2);
/* ========== 第2回 混合物の分離 ========== */
var KS="stroke:var(--ink);stroke-width:2;fill:none;stroke-linejoin:round;stroke-linecap:round";
var LQ="fill:#BFE0F0;opacity:.9";
function mvd(x,y,dx,dy,dur,d,r,fill){return '<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(r||2.4)+'" style="fill:'+(fill||"#7FB6E8")+';stroke:none"/></g>';}
function lvl(inner,d,dur,s0,s1){return '<g class="lvl" style="--d:'+d+'s;--dur:'+dur+'s;--s0:'+s0+';--s1:'+s1+'">'+inner+'</g>';}
function wrapT(tx,ty,s,inner){return '<g transform="translate('+tx+' '+ty+') scale('+s+')">'+inner+'</g>';}
function tube(d,w,col){return '<path d="'+d+'" style="stroke:var(--ink);stroke-width:'+(w+3)+';fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="'+d+'" style="stroke:'+(col||"var(--surface)")+';stroke-width:'+w+';fill:none;stroke-linecap:round;stroke-linejoin:round"/>';}
/* ろ過(教科書p.4の図) */
var FT={x:6,y:4,s:.93};
function FP(x,y){return [FT.x+FT.s*x,FT.y+FT.s*y];}
var FUN_X=190;
function filtApp(d0){
  var o="",SF="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8";
  /* 台・支柱 */
  o+=G(d0,GW.base(30,338,220));
  o+=G(d0+.4,GW.rod(62,40,10,286));
  /* 受けビーカー(注ぎ口つき): 右の内壁にろうとの足の先がふれる */
  o+=G(d0+.8,GW.beaker(142.5,326,105,84,{spout:1,anim:[d0+4,36,.2,1],lvTop:.25,nograd:1}));
  /* ろうと台のアームと輪 */
  o+=G(d0+1.2,'<rect x="58" y="146" width="18" height="16" rx="2" style="'+SF+'"/><rect x="76" y="150" width="64" height="9" rx="2" style="'+SF+'"/><ellipse cx="'+FUN_X+'" cy="155" rx="52" ry="5" style="fill:none;stroke:var(--ink);stroke-width:3.2"/><rect x="240" y="150" width="18" height="9" rx="2" style="'+SF+'"/>');
  /* ろうと: 円すいの鉢と、ななめに切った足 */
  o+=G(d0+1.6,GW.funnel(FUN_X,92,100,84,86,{cut:1,sw:8}));
  /* ろ紙(円すい形) */
  o+=G(d0+2.2,'<path d="M146 96 L'+FUN_X+' 166 L234 96 Z" style="fill:#fff;fill-opacity:.92;stroke:var(--muted);stroke-width:1.5"/>');
  return o;
}
function pourBeaker(L,w,h,ang,cid){
  var P=[[0,0],[0,h],[w,h],[w,0]].map(function(p){return rotp(L,ang,p[0],p[1]);}),pp="M"+P.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" L");
  var l2=[[0,0],[0,h*.62],[w,h*.62],[w,0]].map(function(p){return rotp(L,ang,p[0],p[1]);}),lp="M"+l2.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" L");
  var sp=rotp(L,ang,-7,-4);
  return '<path d="'+pp+' Z" style="fill:#DCEFF4;fill-opacity:.22;stroke:none"/><path d="'+lp+' Z" style="'+LQ+'"/><path d="'+pp+' Z" style="'+KS+'"/><path d="M'+L[0].toFixed(1)+' '+L[1].toFixed(1)+' L'+sp[0].toFixed(1)+' '+sp[1].toFixed(1)+'" style="'+KS+'"/>';
}
/* ガラス棒: 上端 RODT → 先端 RODB(ろ紙の三重の側にあてる)。注ぎ口は棒にふれ、液は棒をつたう */
var RODT=[152,44],RODB=[186,152];
function rodX(y){return RODT[0]+(RODB[0]-RODT[0])*(y-RODT[1])/(RODB[1]-RODT[1]);}
var SPY=84,SPX=rodX(84);
function filtPour(d0){
  var o="",L=[SPX+3.25,SPY-7.38];
  o+=G(d0,pourBeaker(L,40,62,-96));
  o+=G(d0+.6,'<line x1="'+RODT[0]+'" y1="'+RODT[1]+'" x2="'+RODB[0]+'" y2="'+RODB[1]+'" style="stroke:var(--ink);stroke-width:4.5;stroke-linecap:round"/>');
  return o;
}
function filtFlow(d0){
  var o="";
  /* 注ぎ口 → ガラス棒 → ろ紙(棒の右がわをつたう) */
  o+=G(d0,'<path d="M'+(SPX+2.5)+' '+SPY+' L'+(RODB[0]-1)+' '+(RODB[1]-8)+'" style="stroke:#8EC5D6;stroke-width:3;fill:none;stroke-linecap:round"/>');
  [0,.5,1,1.5].forEach(function(k){o+=mvd(SPX+3,SPY+2,RODB[0]-SPX-4,RODB[1]-SPY-10,1.1,d0+.2+k*.3,2,"#7FB6E8");});
  /* ろうと内の液面(ろ紙の内側にだけ、液面はろ紙の縁より低く) */
  o+='<clipPath id="cpap"><polygon points="150,104 190,160 230,104"/></clipPath>'+G(d0,'<g clip-path="url(#cpap)">'+lvl('<path d="M146 114 L'+FUN_X+' 160 L234 114 Z" style="'+LQ+'"/>',d0,6,.2,.9)+'</g>');
  /* ろ紙の縁(液面はこれより低く) */
  o+=G(33,'<line x1="142" y1="96" x2="238" y2="96" style="stroke:var(--flame);stroke-width:2.4;stroke-dasharray:6 4"/>');
  /* ろ紙・足の先を強調 */
  o+=ko(28,G(19.5,'<ellipse cx="190" cy="266" rx="16" ry="14" style="fill:none;stroke:var(--flame);stroke-width:3"/>'));
  o+=ko(33,G(28,'<path d="M146 96 L'+FUN_X+' 166 L234 96 Z" style="fill:none;stroke:var(--flame);stroke-width:3.2;stroke-linejoin:round"/>'));
  /* 残渣 */
  [[178,150],[192,153],[204,148],[186,140],[198,138]].forEach(function(p,i){o+=dotc(p[0],p[1],3.4,CK,d0+.5+i*.2,1);});
  /* ろ液のしずく(足の先の長い側から、内壁をつたって落ちる) */
  [0,.6,1.2].forEach(function(k){o+=mvd(192,276,0,30,1.8,d0+1+k,2.3,"#7FB6E8");});
  return o;
}
/* 輪スタンド型のろ過(基本問題2) */
function ringFilt(ox,oy,rod,wall,d,ok,da){
  var o="";d=d;da=da||d;
  var f=function(inner){return '<g transform="translate('+ox+' '+oy+')">'+inner+'</g>';};
  var s="";
  s+='<polygon points="10,246 156,246 146,236 22,236" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/><rect x="10" y="246" width="146" height="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  s+='<rect x="32" y="8" width="6" height="228" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/><line x1="38" y1="118" x2="92" y2="118" style="'+KS+'"/><ellipse cx="104" cy="118" rx="14" ry="3" style="'+KS+'"/><line x1="118" y1="118" x2="136" y2="118" style="'+KS+'"/><rect x="29" y="112" width="12" height="12" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  /* 受けビーカー */
  var bl=wall?50:78,br=wall?108:136;
  s+='<path d="M'+bl+' 150 L'+bl+' 236 L'+br+' 236 L'+br+' 150" style="'+KS+'"/><rect x="'+(bl+1)+'" y="226" width="'+(br-bl-2)+'" height="9" style="'+LQ+'"/>';
  /* ろうと */

  s+='<path d="M84 84 L104 130 M124 84 L104 130" style="'+KS+'"/><ellipse cx="104" cy="84" rx="20" ry="3.5" style="'+KS+'"/><polygon points="101,130 107,130 107,184 101,176" style="fill:#DCEFF4;fill-opacity:.3;stroke:var(--ink);stroke-width:1.8"/>';
  s+=mvd(106,186,0,40,1.6,da+.5,2.2)+mvd(106,186,0,40,1.6,da+1.3,2.2);
  /* ろ液がはねる(足の先が内壁から離れているとき) */
  if(!wall)s+=mvd(104,226,-16,-18,.9,da+1.6,2,"#7FB6E8")+mvd(104,226,16,-18,.9,da+1.9,2,"#7FB6E8")+mvd(104,226,-9,-22,.9,da+2.2,2,"#7FB6E8");
  /* 注ぐビーカー */
  if(rod)s+=pourBeaker([95.75,54.6],30,46,-96);else s+=pourBeaker([112,60],36,58,-128);
  if(rod){s+='<line x1="80" y1="16" x2="106" y2="112" style="stroke:var(--ink);stroke-width:3.4;stroke-linecap:round"/>'+mvd(94,64,10,40,1.1,da+.2,2,"#7FB6E8")+mvd(94,64,10,40,1.1,da+.7,2,"#7FB6E8");}
  else{s+=mvd(96,74,-6,40,1.3,da+.2,2,"#7FB6E8")+mvd(98,74,-8,40,1.3,da+.8,2,"#7FB6E8")+mvd(86,86,-14,-10,.8,da+.9,2,"#7FB6E8")+mvd(122,86,14,-10,.8,da+1.1,2,"#7FB6E8")+mvd(100,84,-10,-16,.8,da+1.5,2,"#7FB6E8");}
  return G(d,f(s));
}

var L2=[
{d:6,caps:[[0,"第2回は混合物から目的の物質を取り出す方法と、その実験装置を学びます。"]],svg:title1("ろ過・蒸留・昇華法・再結晶・抽出・クロマトグラフィー")},
/* 1 分離と精製 */
{d:40,caps:[[0,"混合物から目的の物質を取り出す操作を、分離といいます。分離した物質をさらに純粋なものにする操作を、精製といいます。"],[9,"分離の方法は混合物の成分がもつ性質の違いを利用します。主な方法は6つあります。"],[16,"ろ過は液体に溶けない固体をろ紙で分けます。蒸留は沸点の違いで液体を分けます。"],[24,"昇華法は固体が液体を経ずに直接気体になる性質を使います。再結晶は温度によって溶ける量が変わる性質を使います。"],[32,"抽出は液体への溶けやすさの違いをクロマトグラフィーは紙への付きやすさの違いを使います。"]],
 svg:function(){
  var R=[["ろ過","液体に溶けない固体を分ける",16],["蒸留","沸点の差で液体と溶けた固体を分ける",17],["昇華法","固体が直接気体になる性質",24.5],["再結晶","温度で溶ける量が変わる性質",26],["抽出","液体への溶けやすさの差",32.5],["クロマトグラフィー","紙への付きやすさの差",34]],o="";
  R.forEach(function(r,i){var y=76+i*38,dr=9.4+i*.4;o+=cardR(30,y,740,32,dr)+tt(54,y+23,r[0],dr+.1,18,"nm","start")+tt(300,y+23,r[1],r[2],16,"cl","start");});o+=tt(400,34,"分離:混合物から目的の物質を取り出す操作",.4,20,"hv")+tt(400,62,"精製:分離した物質をさらに純粋にする操作",4,20,"hv");
  return o;}},

/* 2 ろ過 */
{d:46,caps:[[0,"ろ過の装置です。ろうと台にろうとをのせ、ろ紙を入れます。下にはろ液を受けるビーカーを置きます。"],[10,"ろ過する液はガラス棒に伝わらせて、静かに注ぎます。"],[19,"ろうとの足の先はななめに切ってあります。この先をビーカーの内壁につけます。こうすると液がはねず、ろ液がきれいに流れ落ちます。"],[28,"ろ紙は水でぬらして、ろうとに密着させます。"],[33,"ろ液の液面はろ紙の縁より低くします。あふれると固体が混ざってしまいます。"],[39,"ろ紙の上に残った固体を残渣、通り抜けた液をろ液といいます。"]],
 svg:function(){
  var o=wrapT(FT.x,FT.y,FT.s,filtApp(.3)+filtPour(8.6)+filtFlow(10.6));
  o+=lab(112,54,"ガラス棒",9.2,"end",15)+ldr(116,52,150,52,9.4);
  o+=lab(310,110,"ろ紙",28)+ldr(306,106,214,118,28.2)+lab(310,156,"ろうと",1.6)+ldr(306,152,222,134,1.8)+lab(310,204,"ろうと台",1.2)+ldr(306,200,262,138,1.4)+lab(310,300,"ろ液",39.2)+ldr(306,296,196,298,39.4)+lab(300,334,"ろうと台(支柱・棚・底板)",1.2,"start",13);
  o+=num(1,128,92,10.6)+num(2,214,262,19.6);
  var ord=[[1,"ガラス棒に伝わらせて注ぐ",10],[2,"ろうとの足の先を内壁につける",19],[3,"ろ紙は水でぬらして密着させる",28],[4,"液面はろ紙の縁より低くする",33]];
  o+=cardR(480,70,300,230,.4);
  ord.forEach(function(e,i){var y=112+i*52;o+=num(e[0],506,y,e[2])+tt(526,y+6,e[1],e[2]+.2,16,"cl","start");});
  o+=tg("出題ポイント",10);
  o+=lab(526,328,"残渣:ろ紙の上  ろ液:通った液",39,"start",15);
  return o;}},
/* 3 ろ過の誤り */
{d:40,caps:[[0,"ろ過の問題では4つの装置から正しいものを選ばせます。2つの点で比べます。ガラス棒を使っているか、ろうとの足の先が内壁についているか、です。"],[8,"ア:ガラス棒を使わず、足の先も内壁についていません。液がはね、ろ液もはねます。"],[15,"イ:足の先は内壁についていますがガラス棒を使っていません。液がはねてこぼれます。"],[22,"ウ:ガラス棒は使っていますが足の先が内壁についていません。ろ液がはねます。"],[29,"エ:ガラス棒に伝わらせて注ぎ、足の先を内壁につけています。これが正しい装置です。"]],
 svg:function(){
  var S=[["ア","棒なし・先が離れる",8,0,0,0],["イ","棒なし・先が内壁",15,0,1,0],["ウ","棒あり・先が離れる",22,1,0,0],["エ","棒あり・先が内壁",29,1,1,1]],o="";
  S.forEach(function(s,i){
    var x0=18+i*196;
    o+=cardR(x0,34,184,292,.4+i*.4)+tt(x0+50,66,s[0],.6+i*.4,26,"ttl")+ringFilt(x0+0,44,s[3],s[4],.8+i*.4,s[5],s[2]);
    o+=tt(x0+92,322,s[1],s[2],15,"mut");
    o+=G(s[2]+.6,'<circle cx="'+(x0+88)+'" cy="56" r="14" style="fill:'+(s[5]?'var(--accent)':'#C8203F')+'"/><text x="'+(x0+88)+'" y="63" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(s[5]?'○':'×')+'</text>');
  });
  return o;}},
];
/* 蒸留装置(教科書の図に合わせた描画)。図の座標を DX/DY で最終座標に変換 */
var DK={x:100-450*.93,y:36-40*.93,s:.93};
function DP(x,y){return [DK.x+DK.s*x,DK.y+DK.s*y];}
function distAll(){
  var o="",R=12.73,L=277,cs=Math.cos(R*Math.PI/180),sn=Math.sin(R*Math.PI/180),OX=638,OY=152;
  var S1="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* --- 台・三脚・金網・ガスバーナー(0.3) --- */
  o+=G(.3,GW.base(452,344,144));
  o+=G(.8,'<path d="M520 254 L500 328 M545 256 L546 330 M566 254 L588 328" style="stroke:var(--ink);stroke-width:2.2;fill:none"/><ellipse cx="545" cy="294" rx="34" ry="5" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.2,'<defs><pattern id="gz" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:var(--muted);stroke-width:.8;fill:none"/></pattern></defs><polygon points="466,237 590,237 574,250 484,250" style="fill:url(#gz);stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.6,GW.burner(546,324,52,{flame:false,flip:1}));
  o+=G(6,'<g class="flame"><path d="M546 246 L536 272 L556 272 Z" style="fill:#F4A6B8;stroke:#C84C6A;stroke-width:1.2"/></g>');
  /* --- スタンド・フラスコ・温度計(3) --- */
  o+='<clipPath id="cfl"><circle cx="541" cy="205" r="39"/></clipPath>';
  o+=G(3,GW.rod(558,44,9,282));
  o+=G(4,'<rect x="556" y="126" width="16" height="12" style="'+S1+'"/><rect x="549" y="128" width="9" height="12" style="'+S1+'"/>');
  o+=G(4.6,'<rect x="499" y="210" width="84" height="34" clip-path="url(#cfl)" style="'+LQ+'"/><path d="M531 168 L531 128 M551 168 L551 139" style="'+KS+'"/><circle cx="541" cy="205" r="40" style="'+KS+'"/><ellipse cx="541" cy="212" rx="36" ry="4" style="fill:none;stroke:var(--ink);stroke-width:1.2;opacity:.7"/>');
  o+=G(5.4,'<polygon points="529,106 553,106 551,128 531,128" style="fill:#8A6D52;stroke:var(--ink);stroke-width:2"/>');
  [[522,238],[536,243],[550,242],[561,236],[529,230],[546,234]].forEach(function(p,i){o+=dotc(p[0],p[1],2.4,"#fff",5.6+i*.1,1);});
  o+=G(9,'<line x1="541" y1="44" x2="541" y2="146" style="stroke:var(--ink);stroke-width:4.4;stroke-linecap:round"/><circle cx="541" cy="150" r="5.5" style="fill:#D8423B;stroke:var(--ink);stroke-width:1.6"/><path d="M546 62 L552 62 M546 72 L550 72 M546 82 L552 82 M546 92 L550 92 M546 102 L552 102" style="stroke:var(--ink);stroke-width:1;fill:none"/>');
  /* --- 枝・ゴム管・冷却器・台(14〜) --- */
  o+=G(14,'<g transform="translate(638 152) rotate('+R+')"><rect x="-92" y="-5" width="62" height="10" style="fill:var(--surface);stroke:none"/><path d="M-92 -5 L-30 -5 M-92 5 L-30 5" style="'+KS+'"/><rect x="-36" y="-8" width="40" height="16" rx="3" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>');
  o+=G(16,'<rect x="775" y="185" width="9" height="141" style="'+S1+'"/><polygon points="668,324 808,324 798,344 658,344" style="'+S1+'"/><rect x="658" y="344" width="140" height="12" style="'+S1+'"/><polygon points="798,344 808,324 808,336 798,356" style="'+S1+'"/>');
  var cond='<g transform="translate('+OX+' '+OY+') rotate('+R+')">';
  cond+='<rect x="8" y="-9" width="'+(L-20)+'" height="18" style="fill:#CBE6F5;opacity:.6"/><path d="M8 -9 L'+(L-12)+' -9 M8 9 L'+(L-12)+' 9" style="'+KS+'"/><rect x="4" y="-11" width="6" height="22" style="'+S1+'"/><rect x="'+(L-14)+'" y="-11" width="6" height="22" style="'+S1+'"/>';
  cond+='<rect x="-12" y="-3.6" width="'+(L+14)+'" height="7.2" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  cond+='<rect x="'+(L-6)+'" y="-7" width="18" height="14" rx="2" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>';
  o+=G(16.6,cond);
  o+=G(17.4,'<polygon points="752,166 778,174 778,196 752,190" style="'+S1+'"/><line x1="765" y1="170" x2="765" y2="192" style="stroke:var(--ink);stroke-width:1.4"/>');
  /* --- 冷却水の管 A(出口)・B(入口) --- */
  o+=G(20,tube('M669 150 L669 124 Q669 111 682 111 Q695 111 695 124 L695 206',6.5)+tube('M892 219 L892 262',6.5));
  /* --- アダプター・三角フラスコ(25) --- */
  o+=G(25,tube('M926 217 L952 219 Q988 221 988 252 L988 274',7,"var(--surface)"));
  o+='<clipPath id="cer"><path d="M978 290 L954 358 L1022 358 L998 290 Z"/></clipPath>';
  o+=G(26,GW.flaskE(988,358,68,24,96,28)+'<polygon points="973,258 1003,258 1005,276 971,276" style="fill:#C9CDD2;stroke:var(--ink);stroke-width:1.8"/><path d="M973 266 L1004 266" style="stroke:var(--ink);stroke-width:1;opacity:.5"/>');
  o+=lvl('<rect x="950" y="328" width="76" height="30" clip-path="url(#cer)" style="'+LQ+'"/>',36,50,.12,1);
  return o;
}
function distAnim(){
  var o="",R=12.73,L=277;
  /* 沸騰の泡(フラスコ内) */
  [[522,238,0],[536,240,.5],[550,238,.9],[528,226,1.3],[544,230,.2],[558,226,.7]].forEach(function(b,i){o+=mvd(b[0],b[1],(i%2?3:-3),-22,1.5,29+b[2],2.2,"#fff");});
  /* 蒸気: 首→枝→冷却器 */
  [0,.7,1.4].forEach(function(k){o+=mvd(541,176,0,-34,1.8,31+k,3,"#C9CED2")+mvd(556,144,44,7,1.1,32.4+k*.5,3,"#C9CED2");});
  var cond='<g transform="translate(638 152) rotate('+R+')">';
  [0,.9,1.8,2.7].forEach(function(k){cond+='<g class="mv" style="--mx:150px;--my:0px;--dur:3s;--d:'+(33+k)+'s"><circle cx="4" cy="0" r="2.6" style="fill:#C9CED2"/></g>';});
  /* 凝縮した液滴(管の下側を右へ) */
  [0,1,2].forEach(function(k){cond+='<g class="mv" style="--mx:112px;--my:0px;--dur:2.6s;--d:'+(38+k*.9)+'s"><circle cx="150" cy="1.6" r="2.4" style="fill:#5CA8D8"/></g>';});
  /* 冷却水: ジャケット内を右→左 */
  [0,.8,1.6,2.4].forEach(function(k){cond+='<g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30+k)+'s"><path d="M255 -6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g><g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30.4+k)+'s"><path d="M255 6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g>';});
  cond+='</g>';
  o+=cond;
  /* 冷却水: B(下から入る) → A(上から出る) */
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(892,262,0,-40,1.4,30+k,2.6,"#2F78C4")+mvd(695,124,0,80,1.6,32+k,2.6,"#2F78C4");});
  /* 蒸留水のしずく */
  [0,.9,1.8].forEach(function(k){o+=mvd(988,278,0,64,1.5,38.6+k,2.6,"#5CA8D8");});
  return o;
}

L2.push(
/* 4 蒸留装置 */
{d:90,caps:[[0,"蒸留の装置を部品ごとに見ていきます。まず、加熱する側です。ガスバーナーの上に三脚と金網を置き、その上に液体を入れた枝付きフラスコをのせて、スタンドで固定します。"],[11,"フラスコの口には温度計をつけます。出ていく蒸気の温度をはかるためです。枝付きフラスコは首の横にはじめから枝がつながっているフラスコです。"],[17,"首から枝へ出た蒸気はゴム管を通って、リービッヒ冷却器の内側の管に入ります。冷却器の外側には冷却水を流します。冷却器は枝側を高く、出口側を低く傾けて、スタンドで固定します。"],[27,"冷却された液体はアダプターを通って、三角フラスコに集まります。"],[33,"加熱を始めると液体が沸騰し、蒸気が枝を通って冷却器へ進みます。蒸気は冷却水に冷やされて、液体にもどります。"],[44,"ここからが出題のポイントです。全部で5つあります。"],[48,"①沸騰石を入れます。沸点をこえても沸騰しない状態から急に激しく沸騰することを突沸といい、沸騰石はこれを防ぐために入れます。"],[57,"②液体の量はフラスコの容量の半分以下にします。"],[63,"③温度計の球部は枝のつけ根の高さに合わせます。はかりたいのは出ていく蒸気の温度だからです。"],[71,"④冷却水は冷却器の下の口Bから入れ、上の口Aから出します。下から上へ流すと冷却器の中が水で満たされ、よく冷やせます。"],[81,"⑤三角フラスコは密栓しません。アルミニウム箔などでゆるくおおいます。密閉すると中の圧力が高くなって危険です。"]],
 svg:function(){
  var o=wrapT(DK.x,DK.y,DK.s,distAll()+distAnim());
  function LB(x,y,s,d,an,fs){var p=DP(x,y);return lab(p[0],p[1],s,d,an,fs);}
  function LD(x1,y1,x2,y2,d){var a=DP(x1,y1),b=DP(x2,y2);return ldr(a[0],a[1],b[0],b[1],d);}
  o+=LB(520,70,"温度計",11,"end")+LD(522,66,539,70,11.2);
  o+=LB(578,56,"スタンド",3.4,"start")+LB(500,200,"枝付きフラスコ",4.8,"end")+LD(502,196,505,196,4.9);
  o+=LB(500,228,"液体(海水など)",4.8,"end",14)+LB(500,262,"沸騰石",5.8,"end")+LD(502,258,528,242,5.9);
  o+=LB(500,306,"三脚",1,"end")+LD(502,302,506,302,1.2)+LB(598,246,"金網",1.4,"start",14)+LB(578,306,"ガスバーナー",1.8,"start",14);
  o+=LB(712,124,"リービッヒ冷却器",17.8,"start")+LD(790,130,760,166,18);
  o+=LB(704,236,"冷却水 出",72,"start",14)+LB(900,272,"冷却水 入",72,"start",14);
  o+=LB(1008,196,"アダプター",27.4,"start")+LD(1030,200,980,240,27.6);
  o+=LB(1032,338,"三角フラスコ",27.4,"start")+LB(1032,356,"蒸留水",27.6,"start")+LB(1032,262,"アルミニウム箔",27.8,"start",14);
  var m1=DP(528,246),m2=DP(594,206),m3=DP(572,158),m4=DP(905,244),m5=DP(1016,284);
  o+=num(1,m1[0],m1[1],48.4)+num(2,m2[0],m2[1],57.4)+num(3,m3[0],m3[1],63.4)+num(4,m4[0],m4[1],71.4)+num(5,m5[0],m5[1],81.4);
  var a=DP(500,205),b=DP(584,205);
  o+=G(57,'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  var c=DP(541,150),e=DP(604,150);
  o+=G(63,'<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+e[0]+'" y2="'+e[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=tg("出題ポイント",44);
  return o;}},

/* 5 冷却水の向き */
{d:56,caps:[[0,"冷却器は蒸気が通る内側の管とそのまわりの冷却水を流す外側の部分でできています。この外側の部分をジャケットといいます。冷却水を上と下のどちらから入れるのか、2つの場合を比べます。"],[10,"左は上の口から入れた場合です。水は重力で下へ流れ落ちるだけでジャケットの下側だけを流れます。"],[20,"ジャケットの上側には空気が残り、水がふれません。蒸気が十分に冷えず、気体のまま出ていってしまいます。"],[30,"右は下の口から入れた場合です。水は下から押し上げられて、ジャケット全体を満たし、上の口から出ていきます。"],[40,"蒸気は全体が冷たい水にふれるので液体にもどります。"],[47,"冷却水は蒸気の進む向きと反対向きに流れます。このため、いつも水で満たされ、よく冷えます。だから、冷却水は下から入れて上から出します。"]],
 svg:function(){
  var o="";
  function cond(ox,oy,good,d){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    s+=good?'<rect x="0" y="-14" width="300" height="28" style="fill:#BFE0F0;opacity:.9"/>':'<rect x="0" y="3" width="300" height="11" style="fill:#BFE0F0;opacity:.9"/>';
    s+='<rect x="0" y="-14" width="300" height="28" style="'+KS+'"/><rect x="-14" y="-4" width="328" height="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
    s+=tube('M40 -14 L40 -48',7)+tube('M262 14 L262 48',7)+'</g>';
    return G(d,s);
  }
  function an(ox,oy,good){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    if(!good){
      [0,.8,1.6].forEach(function(k){s+=mvd(40,-46,0,38,1.2,12+k,2.6,"#2F78C4")+mvd(48,10,200,0,2.6,13.2+k,2.6,"#2F78C4")+mvd(262,18,0,28,1,15.8+k,2.6,"#2F78C4");});
      [0,1,2,3].forEach(function(k){s+=mvd(-10,0,324,0,3,22+k*.8,2.6,"#8A9097");});
    }else{
      [0,.7,1.4].forEach(function(k){s+=mvd(262,46,0,-30,1,32+k,2.6,"#2F78C4")+mvd(250,-8,-200,0,2.6,33+k,2.6,"#2F78C4")+mvd(250,8,-200,0,2.6,33.4+k,2.6,"#2F78C4")+mvd(40,-14,0,-30,1,36.6+k,2.6,"#2F78C4");});
      [0,1,2].forEach(function(k){s+=mvd(-10,0,150,0,1.6,40+k*.8,2.6,"#8A9097")+mvd(150,0,160,0,1.8,41.6+k*.8,2.8,"#5CA8D8");});
    }
    return s+'</g>';
  }
  o+=cardR(14,44,380,262,.4)+cardR(406,44,380,262,.4);
  o+=cond(54,134,0,.8)+cond(446,134,1,.8)+an(54,134,0)+an(446,134,1);
  o+=tt(204,80,"上から入れる",.9,19,"hv")+tt(596,80,"下から入れる",.9,19,"hv");
  o+=G(10,'<circle cx="360" cy="80" r="14" style="fill:#C8203F"/><text x="360" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  o+=G(30,'<circle cx="752" cy="80" r="14" style="fill:var(--accent)"/><text x="752" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=lab(108,108,"冷却水 入(上)",10,"start",14)+lab(236,262,"冷却水 出(下)",12,"start",14);
  o+=lab(140,200,"空気がたまる",20,"start",14)+lab(110,236,"気体のまま出る",22,"start",14);
  o+=lab(500,108,"冷却水 出(上)",30,"start",14)+lab(630,262,"冷却水 入(下)",30,"start",14);
  o+=lab(540,200,"水で満たされる",34,"start",14)+lab(500,236,"液体になる",40,"start",14);
  o+=tg("出題ポイント",47);
  return o;}},

/* 5 分留 */
{d:36,caps:[[0,"分留は沸点の異なる2種類以上の液体の混合物を、加熱して、異なる温度で蒸留して分ける方法です。蒸留の装置の枝付きフラスコのかわりに、分留管をつけます。"],[7,"例は液体空気です。液体空気は液体の窒素と酸素などの混合物です。"],[13,"窒素の沸点は −196℃、酸素の沸点は −183℃です。液体空気をゆっくり温めると沸点の低い窒素が先に気体になって出てきます。そのあとで酸素が出てきます。"],[23,"石油も分留でガソリン、灯油、軽油などに分けます。沸点の低い成分から順に取り出します。"]],
 svg:function(){
  var o="",i;
  /* --- 左: 分留の装置 --- */
  o+=G(.4,GW.flaskR(110,262,44,22,36,{lv:.38,liq:"#BFE0F0"}));
  o+=G(.8,'<rect x="99" y="70" width="22" height="116" style="fill:#DCEFF4;fill-opacity:.25;stroke:var(--ink);stroke-width:2.2"/><rect x="100" y="71" width="20" height="114" style="fill:url(#gTmp);stroke:none"/>');
  for(i=0;i<9;i++)o+='<g class="fadein" style="--d:1.2s">'+'<circle cx="'+(104+(i%2)*10)+'" cy="'+(84+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/><circle cx="'+(112+(i%2)*(-8))+'" cy="'+(90+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/></g>';
  o+=G(1.6,GW.stopper(110,58,28,22,14)+'<line x1="110" y1="44" x2="110" y2="94" style="stroke:var(--ink);stroke-width:3"/><circle cx="110" cy="96" r="4.5" style="fill:#E8393B;stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(2,tube("M121 92 L174 92",9,"#DCEFF4")+'<path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:21;stroke-linecap:butt;fill:none"/><path d="M174 92 L300 170" style="stroke:#BFE0F0;stroke-width:18;fill:none"/><path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:9;fill:none"/><path d="M174 92 L300 170" style="stroke:#fff;stroke-width:6;fill:none"/>');
  /* ラベル */
  o+=lab(88,134,"分留管",3,"end")+ldr(92,132,99,132,3.2)+lab(88,52,"温度計",3.4,"end")+ldr(92,50,106,52,3.6);
  o+=lab(158,152,"上ほど低温",4,"start",14)+lab(204,66,"冷却器",4.4,"start")+ldr(220,72,226,104,4.6);
  o+=ko(23,lab(8,222,"液体空気",5,"start")+ldr(60,226,84,240,5.2));
  /* 加熱 */
  var ha="";for(i=0;i<3;i++)ha+='<path d="M'+(92+i*18)+' 332 L'+(92+i*18)+' 316 M'+(87+i*18)+' 322 L'+(92+i*18)+' 315 L'+(97+i*18)+' 322" style="stroke:#E8793B;stroke-width:2.6;fill:none;stroke-linecap:round"/>';
  o+=G(8,ha+tt(160,330,"ゆっくり加熱",8.2,14,"hv","start"));
  /* 蒸気の上昇と、フラスコの泡 */
  var v="";for(i=0;i<5;i++)v+=mvd(110,180,0,-88,1.8,10+i*.5,3,"#8FB6D6");for(i=0;i<4;i++)v+=mvd(96+i*9,274,0,-20,1.1,10+i*.4,2.6,"#fff");
  o+=ko(30,v);
  /* 受けの試験管(窒素→酸素)と、ずらし */
  o+=G(2.4,'<g class="trv" style="--d:19s;--dur:1.4s;--mx:-46px;--my:0px">'+GW.tube(298,300,28,96,{anim:[14,5,.05,1],lvTop:.42,liq:"#9CC8F0"})+GW.tube(344,300,28,96,{anim:[19.8,4,.05,1],lvTop:.42,liq:"#CFE9F5"})+'</g>');
  var d1="";for(i=0;i<6;i++)d1+=mvd(300,176,0,52,.8,14+i*.8,2.2,"#9CC8F0");
  var d2="";for(i=0;i<5;i++)d2+=mvd(300,176,0,52,.8,20+i*.8,2.2,"#CFE9F5");
  o+=ko(19,d1)+ko(24,d2);
  o+=G(14,'<g class="out" style="--d:19s"><text x="298" y="324" text-anchor="middle" class="hv" style="font-size:14px">窒素 N₂</text></g>')+G(20,ko(23,tt(298,324,"酸素 O₂",20,14,"hv")));
  /* --- 右: 沸点と温度の変化(液体空気) --- */
  var R="";
  R+=tt(600,56,"液体空気 = N₂ + O₂",7.2,17,"nm");
  R+='<g class="fadein" style="--d:13s"><line x1="460" y1="76" x2="460" y2="292" style="stroke:var(--ink);stroke-width:2.2"/><line x1="460" y1="292" x2="770" y2="292" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  R+=tt(462,72,"温度",13,14,"mut","start")+tt(770,312,"加熱時間",13,14,"mut","end");
  R+='<path class="draw" pathLength="1" d="M470 280 L500 236 L568 236 L596 156 L690 156 L720 112" style="--d:13.5s;--dur:9s;stroke:var(--accent);stroke-width:3.6;fill:none"/>';
  R+=G(15,tt(534,224,"N₂ −196℃",15,15,"hv"))+G(18.6,tt(642,144,"O₂ −183℃",18.6,15,"hv"));
  o+=ko(22.6,R);
  /* --- 右: 石油の分留塔 --- */
  var T="";
  T+=G(23,'<rect x="500" y="64" width="110" height="232" rx="8" style="fill:#DCEFF4;fill-opacity:.22;stroke:var(--ink);stroke-width:2.2"/>')+tt(430,70,"低温",23,14,"mut","start")+tt(430,292,"高温",23,14,"mut","start")+'<g class="fadein" style="--d:23s"><path d="M446 84 L446 270 M440 262 L446 272 L452 262" style="stroke:var(--flame);stroke-width:2.4;fill:none"/></g>';
  [[102,"ガソリン","30〜180℃",24],[152,"灯油","170〜250℃",25.4],[202,"軽油","240〜350℃",26.8],[252,"重油など","350℃〜",28.2]].forEach(function(r){
    T+=G(r[3],'<line x1="500" y1="'+(r[0]+22)+'" x2="610" y2="'+(r[0]+22)+'" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 3"/><path d="M610 '+r[0]+' L634 '+r[0]+'" style="stroke:var(--ink);stroke-width:2.2"/>')+tt(640,r[0]-2,r[1],r[3],16,"hv","start")+tt(640,r[0]+16,r[2],r[3]+.2,13,"mut","start");});
  T+=tt(555,312,"原油を加熱して入れる",23.6,13,"cl");
  o+=T;
  return o;}},
/* 6 昇華法 */
{d:50,caps:[[0,"昇華法の装置です。ヨウ素と砂の混合物をビーカーに入れ、金網をのせた三脚の上で加熱します。"],[8,"ビーカーの口には冷水を入れた丸底フラスコをのせます。"],[15,"加熱するとヨウ素だけが固体から直接気体になります。この変化を昇華といいます。"],[26,"ヨウ素の気体は冷たいフラスコの底に触れると、再び固体になって付着します。気体から直接固体になるこの変化も昇華といいます。"],[40,"砂は昇華しないのでビーカーの底に残ります。固体どうしの混合物でも昇華する物質だけを取り出せます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<polygon points="60,322 330,322 346,310 76,310" style="'+SF+'"/><rect x="60" y="322" width="270" height="12" style="'+SF+'"/>');
  o+=G(.6,'<rect x="178" y="236" width="14" height="74" style="'+SF+'"/><rect x="156" y="300" width="58" height="10" style="'+SF+'"/>');
  o+=G(.9,'<path d="M110 236 L128 304 M270 236 L252 304 M190 236 L190 304" style="'+KS+'"/><line x1="108" y1="236" x2="272" y2="236" style="stroke:var(--ink);stroke-width:5"/><line x1="108" y1="232" x2="272" y2="232" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:4 3"/>');
  o+=G(1.2,'<rect x="172" y="286" width="26" height="26" rx="3" style="'+SF+'"/><path d="M185 262 Q176 280 185 290 Q194 280 185 262 Z" class="flame" style="fill:var(--flame)"/>');
  /* ビーカー+混合物 */
  o+=G(1.6,GW.beaker(190,230,104,110,{nograd:1})+'<rect x="139" y="200" width="102" height="29" style="fill:#E8D8B8;opacity:.9"/>');
  [[150,214],[168,208],[186,216],[204,210],[222,215],[158,222],[232,206]].forEach(function(p,i){o+=dotc(p[0],p[1],3,i%2?CK:"#6B4A9A",1.8+i*.1,1);});
  /* フラスコ(冷水) */
  o+=G(3,GW.flaskR(190,116,48,44,34,{lv:.62,liq:"#BFE0F0"}));
  o+=G(3.4,'<rect x="164" y="34" width="52" height="8" rx="2" style="'+SF+'"/>');
  /* 昇華(紫の気体)と付着 */
  [[160,196,0],[190,200,.7],[218,196,1.4],[176,190,2.1],[206,190,2.8]].forEach(function(p){o+='<g class="mv" style="--mx:'+((190-p[0])/2)+'px;--my:-62px;--dur:3.2s;--d:'+(15+p[2])+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#7A4AB0;stroke:none;opacity:.8"/></g>';});
  [[168,162],[184,166],[200,166],[214,162],[176,166],[192,168],[206,164]].forEach(function(p,i){o+=dotc(p[0],p[1],3,"#5B2E91",27+i*.6,1);});
  o+=lab(290,60,"冷水",3.4,"start")+ldr(286,56,222,100,3.6)+lab(290,100,"丸底フラスコ",8,"start")+ldr(286,96,252,120,8.2);
  o+=lab(290,150,"ヨウ素の結晶(付着)",27,"start",15)+ldr(286,146,214,164,27.2);
  o+=lab(290,206,"ヨウ素+砂",1.8,"start")+ldr(286,202,244,208,2);
  o+=lab(290,250,"金網",.9,"start")+ldr(286,246,272,238,1.1)+lab(290,292,"三脚",.9,"start")+ldr(286,288,252,286,1.1)+lab(14,300,"ガスバーナー",1.2,"start",15)+ldr(104,296,164,296,1.4);
  o+=cardR(480,40,300,250,.4)+tt(630,74,"昇華する物質の例",20,16,"hv");
  ["ヨウ素 I₂","ナフタレン","ドライアイス CO₂","パラジクロロベンゼン"].forEach(function(t,i){o+=num(i+1,506,112+i*46,20+i*.5)+tt(530,118+i*46,t,20+i*.5,16,"cl","start");});
  o+=tg("出題ポイント",15);
  return o;}},

/* 7 再結晶 */
{d:50,caps:[[0,"再結晶は温度によって物質が溶ける量が変わることを利用して、固体を結晶として取り出す方法です。"],[8,"100gの水に溶ける物質の最大の質量(g)を、溶解度といいます。溶解度は温度によって変わります。"],[18,"硝酸カリウムは温度が高いほど、溶解度が大きく増えます。一方、少量の硫酸銅(Ⅱ)はほとんど増減しません。"],[28,"少量の硫酸銅(Ⅱ)五水和物をふくむ硝酸カリウムを、熱水に溶かして、冷やします。"],[36,"冷やすと溶解度の大きく下がる硝酸カリウムだけが、結晶として出てきます。"],[43,"不純物は少量で溶解度に達していないので、溶液に溶けたままです。ろ過すると純粋な硝酸カリウムが得られます。"]],
 svg:function(){
  var o="",X0=80,Y0=290,XW=330,YH=240;
  o+=G(7.9,'<path d="M'+X0+' '+(Y0-YH-10)+' L'+X0+' '+Y0+' L'+(X0+XW+10)+' '+Y0+'" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>')+tt(X0+60,28,"溶解度(g/水100g)",8.4,15,"mut","start")+tt(X0+XW,Y0+34,"温度(℃)",8.6,15,"mut","end");
  /* 硝酸カリウム: 0,20,40,60,80 → 13,32,64,110,169 */
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],C=[[0,14],[20,20],[40,29],[60,40],[80,55]];
  function pts(a){return a.map(function(p){return (X0+p[0]*4)+','+(Y0-p[1]*1.3);}).join(' ');}
  o+=G(18.4,'<polyline points="'+pts(K)+'" style="stroke:var(--flame);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+268,Y0-169*1.3-4,"硝酸カリウム",18.6,15,"hv","end");
  o+=G(19.4,'<polyline points="'+pts(C)+'" style="stroke:#3D7DCA;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+250,Y0-22,"硫酸銅(Ⅱ)",19.6,15,"nm","end");
  [0,20,40,60,80].forEach(function(t,i){o+=tt(X0+t*4,Y0+18,t,8.8,13,"mut");});
  /* 右: 操作 */
  o+=cardR(470,30,150,150,28.2)+tt(545,56,"熱水(高温)",28.4,15,"nm")+G(28.6,'<path d="M495 76 L495 150 Q495 160 505 160 L585 160 Q595 160 595 150 L595 76" class="glass" style="stroke-width:2.5"/><path d="M497 100 L497 150 Q497 158 505 158 L585 158 Q593 158 593 150 L593 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  o+=arr1(626,105,672,34)+tt(650,90,"冷やす",34.2,14,"mut");
  o+=cardR(680,30,100,150,36)+tt(730,56,"冷却後",36.2,15,"nm")+G(36.4,'<path d="M696 76 L696 150 Q696 160 706 160 L754 160 Q764 160 764 150 L764 76" class="glass" style="stroke-width:2.5"/><path d="M698 100 L698 150 Q698 158 706 158 L754 158 Q762 158 762 150 L762 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  [[712,150],[730,153],[746,150],[722,144],[738,145]].forEach(function(p,i){o+=dotc(p[0],p[1],4.5,"#fff",36.6+i*.1,1.2);});
  o+=tt(730,196,"KNO₃ 結晶",36.8,14,"hv")+tt(545,196,"全部溶けている",28.8,14,"mut");
  o+=cardR(470,220,310,76,43)+tt(625,250,"少量の不純物(CuSO₄)は",43.2,16,"nm")+tt(625,276,"溶液に残る → ろ過で分離",43.6,16,"nm");
  
  /* 導入: 再結晶の3ステップ(右側。あとで溶解度の図に入れかわる) */
  var iv="";
  iv+=cardR(440,60,340,230,.4)+tt(610,92,"再結晶のながれ",.6,17,"nm");
  iv+=G(1.2,GW.beaker(500,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(500,258,"① 熱水に溶かす",1.4,13,"cl");
  iv+=arr1(540,185,566,2.4);
  iv+=G(3,GW.beaker(610,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(610,258,"② 冷やす",3.2,13,"cl");
  iv+=arr1(650,185,676,4.4);
  iv+=G(5,GW.beaker(720,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1})+[[700,226],[712,222],[724,227],[736,223],[718,228]].map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>';}).join(''))+tt(720,258,"③ 結晶が出る",5.2,13,"cl");
  iv+=tt(610,280,"温度による溶解度の差を利用する",6.5,14,"hv");
  o+='<g transform="translate(-210 0)">'+ko(7.8,iv)+'</g>';
  return o;}},


{d:78,caps:[[0,"抽出の装置です。スタンドのリングに分液ろうとをのせ、下にビーカーを置きます。リングはろうとの下のほうの細くなった部分を支えます。"],[9,"ヨウ素を溶かした水溶液を分液ろうとに入れます。ヨウ素の水溶液は褐色です。"],[16,"ここへヘキサンを加えます。ヘキサンは水と混ざらず、水より軽いので上の層になります。"],[24,"手順1です。栓をして、ろうとを振ります。ヨウ素は水よりヘキサンに溶けやすいので、ヘキサンの層へ移っていきます。このように溶けやすさの差を利用して、目的の物質を別の溶媒に溶かし出す操作を、抽出といいます。"],[37,"手順2です。静置すると2つの層に分かれます。ヨウ素が移ったヘキサンの層は紫色です。水の層は色がうすくなります。"],[44,"手順3です。出題ポイント。栓をはずします。空気を入れて、下の液を流れやすくするためです。"],[50,"手順4です。コックを開いて、下の層の水をビーカーに出します。境目まで来たら、コックを閉じます。"],[57,"コックの向きに注意します。横向きなら閉じていて、縦向きなら開いています。下層を出し終えたら、必ず横向きにして閉じます。"],[62,"手順5です。上の層のヘキサンは上の口から別の容器に取り出します。下の口から出すと下の口に残った水が混ざるからです。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var body='M168 44 L168 78 Q132 102 132 134 Q132 168 178 194 L178 214 L202 214 L202 194 Q248 168 248 134 Q248 102 212 78 L212 44 Z';
  /* スタンド(支柱は短く) */
  o+=G(.3,GW.base(60,322,240)+GW.rod(100,120,10,190));
  /* リングのうしろ半分(ろうとの後ろ) */
  o+=G(.8,'<rect x="96" y="176" width="18" height="18" style="'+SF+'"/><line x1="114" y1="182" x2="148" y2="182" style="'+KS+'"/><line x1="114" y1="190" x2="148" y2="190" style="'+KS+'"/><path d="M148 186 A42 7 0 0 1 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* ビーカー */
  o+=G(1.2,GW.beaker(191,322,82,70,{nograd:1}));
  o+=G(51,lvl('<rect x="152" y="296" width="78" height="25" style="fill:#BFE0F0;opacity:.9"/>',52,8,.05,1));
  /* ろうと本体(振る間ゆれる) */
  var g='<clipPath id="cfun"><path d="'+body+'"/></clipPath>';
  /* 水層(褐色)→ヨウ素が移り、うすくなる */
  g+=G(9,'<g clip-path="url(#cfun)"><g class="lvl" style="--d:52s;--dur:8s;--s0:1;--s1:.02"><rect x="120" y="132" width="140" height="84" style="fill:#BFE0F0;opacity:.9"/><rect x="120" y="132" width="140" height="84" class="out" style="fill:#B9803A;opacity:.6;--d:37s"/></g></g>');
  /* ヘキサン層(無色→紫) */
  g+=G(16,'<g clip-path="url(#cfun)"><g class="trv" style="--d:52s;--dur:8s;--mx:0px;--my:76px"><g class="lvl" style="--d:63s;--dur:9s;--s0:1;--s1:.02"><rect x="120" y="86" width="140" height="46" style="fill:#EAF2F5;opacity:.8"/><rect x="120" y="86" width="140" height="46" class="fadein" style="fill:#9A6BD1;opacity:.65;--d:37s"/></g></g></g><line x1="132" y1="132" x2="248" y2="132" class="out" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3;--d:52s"/>');
  g+=G(1.6,'<path d="'+body+'" style="fill:#DCEFF4;fill-opacity:.14;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M146 108 Q138 134 158 164" style="stroke:#fff;stroke-width:5;stroke-opacity:.6;stroke-linecap:round;fill:none"/><path d="'+body+'" style="fill:url(#pgG);opacity:.4;stroke:none"/>');
  /* 混ざる粒 */
  [[150,120],[172,108],[196,114],[220,110],[236,126],[160,148],[210,152],[188,170]].forEach(function(p,i){g+='<g class="out" style="--d:36s"><g class="mv" style="--mx:'+(i%2?12:-12)+'px;--my:'+(i%3?10:-10)+'px;--dur:1.1s;--d:'+(25+i*.25)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#9A6BD1;stroke:none;opacity:.85"/></g></g>';});
  /* コック: 本体の横に短い取っ手。横=閉、縦=開 */
  var HD='stroke:var(--ink);stroke-width:5;stroke-linecap:round';
  g+=G(1.9,'<rect x="170" y="214" width="40" height="12" rx="3" style="'+SF+'"/><line x1="190" y1="226" x2="190" y2="246" style="stroke:var(--ink);stroke-width:5"/><circle cx="212" cy="220" r="3.4" style="fill:var(--ink);stroke:none"/><line x1="212" y1="220" x2="236" y2="220" class="out" style="'+HD+';--d:50s"/>');
  g+=G(50,ko(57,'<line x1="212" y1="220" x2="212" y2="244" style="'+HD+'"/>'));
  g+=G(57,'<line x1="212" y1="220" x2="236" y2="220" style="'+HD+'"/>')+G(57.4,'<g class="out" style="--d:61s"><rect x="244" y="246" width="96" height="24" rx="12" style="fill:#FDEBD9;stroke:#E8782A;stroke-width:1.6"/><text x="292" y="263" text-anchor="middle" style="font-size:12px;fill:#B5530F;font-weight:700">横 = 閉じている</text></g>');
  /* 栓: 手順3ではずす */
  g+=G(1.6,'<g class="trv" style="--d:44s;--dur:1.2s;--mx:70px;--my:-22px">'+GW.stopper(190,32,56,40,20)+'</g>');
  o+='<g class="trv" style="--d:62s;--dur:1.4s;--mx:150px;--my:0px"><g class="tilt" style="--d:63.6s;--dur:3s;--a:55deg;transform-origin:190px 100px"><g class="shk" style="--d:24s;--n:34;transform-origin:190px 150px">'+g+'</g></g></g>';
  /* リングの手前半分 */
  o+=G(1.2,'<path d="M148 186 A42 7 0 0 0 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* 流れ */
  var DR='';[0,.6,1.2,1.8,2.4,3,3.6,4.2,4.8,5.4,6,6.6].forEach(function(k){DR+=mvd(190,246,0,60,.9,52+k*.5,2.4);});o+=ko(57,DR);
  /* 上層を取り出す: ろうとを持ち上げて傾け、上の口からビーカーへ */
  o+=G(63,'<path d="M378 128 L378 186 L438 186 L438 128" style="'+KS+'"/>');
  o+=G(63,lvl('<rect x="379" y="170" width="58" height="15" style="fill:#C9B3E6;opacity:.9"/>',69,8,.05,1));
  [0,.8,1.6,2.4,3.2,4,4.8,5.6].forEach(function(k){o+=mvd(388,76,22,50,1,67+k,3,"#9A6BD1");});
  /* ラベル */
  var LB="";LB+=lab(330,126,"ヘキサン層",16.4,"start")+ldr(326,122,246,112,16.6)+lab(330,172,"水層",9.4,"start")+ldr(326,168,238,160,9.6);
  LB+=lab(330,200,"リング",1.2,"start")+ldr(326,196,234,188,1.4)+lab(330,238,"コック",2.2,"start")+ldr(326,234,212,222,2.4);
  LB+=lab(330,300,"ビーカー",1.4,"start")+ldr(326,296,234,296,1.6)+lab(330,44,"栓(上の口)",1.8,"start")+ldr(326,40,222,38,2);
  o+=lab(14,170,"スタンド",.6,"start")+ldr(70,166,98,200,.8);
  o+=ko(61,LB);
  /* 操作の順(順に表示) */
  o+=cardR(480,40,300,262,.4)+tt(630,72,"操作の順",3,16,"hv");
  [["栓をして振る",24],["静置して2層に分ける",37],["栓をはずす",44],["コックを開き下層を出す",50],["上層は上の口から出す",62]].forEach(function(e,i){o+=num(i+1,506,110+i*40,e[1])+tt(530,116+i*40,e[0],e[1]+.2,15,"cl","start");});
  o+=tg("出題ポイント",44);
  return o;}},

{d:52,caps:[[0,"クロマトグラフィーは物質がろ紙などに吸着する強さの違いを利用した分離です。吸着とは物質が表面にくっつくことです。"],[8,"ろ紙の下のほうにインクを点で付けます。これを原点とします。"],[14,"ろ紙の下の端を展開溶媒につけます。原点は溶媒の液面より上にします。"],[22,"溶媒がろ紙を上へしみ上がります。それと同時にインクの色素も原点から上へ動き出します。"],[34,"吸着されにくい物質ほど、速く動いて、高い位置まで進みます。吸着されやすい物質はあまり進みません。"],[44,"こうして、混合物が成分ごとに別の位置に分かれます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<path d="M150 70 L150 316 L330 316 L330 70" style="'+KS+'"/><rect x="144" y="62" width="192" height="10" rx="2" style="'+SF+'"/>');
  o+=lvl('<rect x="152" y="270" width="176" height="45" style="fill:#BFE0F0;opacity:.9"/>',14,.8,.2,1);
  o+=G(4,'<rect x="204" y="40" width="72" height="250" style="fill:#fff;stroke:var(--muted);stroke-width:1.5"/>');
  o+=lvl('<rect x="205" y="70" width="70" height="218" style="fill:#BFE0F0;opacity:.5"/>',22,20,.083,1);
  o+=G(8,'<line x1="204" y1="250" x2="276" y2="250" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>');
  o+=dotc(240,250,5,"#222",8,1);
  /* 黒点から3つの色素がまっすぐ上へ(溶媒と同時) */
  [["#2E7D32",-150,5.4],["#C8203F",-100,5],["#1F5FBF",-50,4.6]].forEach(function(c){o+=G(22,'<g class="trv" style="--d:22s;--dur:20s;--mx:0px;--my:'+c[1]+'px"><circle cx="240" cy="250" r="'+c[2]+'" style="fill:'+c[0]+';stroke:none"/></g>');});
  o+=lab(360,76,"展開溶媒の先端",36,"start")+ldr(356,72,278,76,36.2);
  o+=lab(360,254,"原点(インクの点)",8,"start")+ldr(356,250,282,250,8.2);
  o+=lab(360,300,"展開溶媒",1,"start")+ldr(356,296,330,296,1.2);
  o+=lab(360,160,"ろ紙",4,"start")+ldr(356,156,278,170,4.2);
  o+=cardR(560,100,220,190,.4)+tt(670,134,"吸着の強さ",34,16,"hv")+tt(582,172,"弱い→よく進む",34,15,"cl","start")+tt(582,210,"強い→あまり進まない",36,15,"cl","start")+tt(582,252,"Rf=色素の移動距離/溶媒の移動距離",40,12,"mut","start");
  return o;}},


/* 10 まとめ */
{d:56,caps:[[0,"最後に、分離法の選択問題です。(1)少量の硫酸銅(Ⅱ)五水和物を含む硝酸カリウムから、硝酸カリウムの結晶を取り出す。答えは再結晶です。"],[11,"(2)海水を加熱して、水だけを気体にして集め、真水を取り出す。答えは蒸留です。"],[21,"(3)水性ペンのインクをろ紙につけて、ろ紙の先端を水にひたし、色素を分離する。答えはクロマトグラフィーです。"],[31,"(4)塩化銀の沈殿を含む水溶液から、塩化銀を取り出す。沈殿は水に溶けない固体なので答えはろ過です。"],[41,"(5)茶葉に熱湯を加えて、お茶に含まれる成分を湯に溶かし出す。答えは抽出です。"],[50,"キーワードは沈殿ならろ過、温度による溶解度の差なら再結晶、沸点の差なら蒸留です。"]],
 svg:function(){
  var Q=[["(1)","少量の CuSO₄・5H₂O を含む KNO₃ から KNO₃ を取り出す","再結晶",11],["(2)","海水を加熱し、水だけを気体にして集める","蒸留",21],["(3)","水性ペンのインクをろ紙で色素に分ける","クロマトグラフィー",31],["(4)","塩化銀の沈殿を含む水溶液から AgCl を取り出す","ろ過",41],["(5)","茶葉に熱湯を加え、成分を湯に溶かし出す","抽出",50]],o="";
  Q.forEach(function(q,i){var y=48+i*54,d=q[3]-10.8;d=[.3,11,21,31,41][i];o+=cardR(30,y,740,46,d)+tt(48,y+31,q[0],d+.1,17,"mut","start")+tt(90,y+31,q[1],d+.2,17,"cl","start")+tt(752,y+31,q[2],[9.5,17.5,29.5,37.5,46][i],20,"hv","end");});
  o+=tg("入試ポイント",50);
  return o;}}
);

/*L2FIX*/
/* ===== 第2回 混合物の分離: 図の描き直し(ガラスの厚み・つや・金属の質感・クランプまで) =====
   L2[3] ろ過の選択問題 / L2[4] 蒸留 / L2[5] 冷却水の向き / L2[7] 昇華法 / L2[9] 抽出 の svg を差し替える */
var SPD='<defs><linearGradient id="spV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F8F9"/><stop offset=".5" stop-color="#C3CBD0"/><stop offset="1" stop-color="#8A949B"/></linearGradient>'
+'<linearGradient id="spW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC0EC"/><stop offset="1" stop-color="#3F8FD0"/></linearGradient>'
+'<linearGradient id="spGl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#6E96AB" stop-opacity=".25"/></linearGradient>'
+'<linearGradient id="spRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B98B63"/><stop offset=".5" stop-color="#8F6240"/><stop offset="1" stop-color="#6B472B"/></linearGradient>'
+'<linearGradient id="spBk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#666B6F"/><stop offset=".5" stop-color="#34383B"/><stop offset="1" stop-color="#1B1D1F"/></linearGradient></defs>';
var SPI="stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round";
/* ボスヘッド(支柱に付く留め具)と腕、クランプのつかみ */
function spBoss(rx,y){return '<rect x="'+(rx-10)+'" y="'+(y-9)+'" width="20" height="18" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/><circle cx="'+rx+'" cy="'+y+'" r="3" style="fill:#5E666B;stroke:var(--ink);stroke-width:1"/><line x1="'+(rx-5)+'" y1="'+y+'" x2="'+(rx+5)+'" y2="'+y+'" style="stroke:#222;stroke-width:1"/>';}
function spArm(x1,x2,y){var a=Math.min(x1,x2),w=Math.abs(x2-x1);return '<rect x="'+a+'" y="'+(y-3.5)+'" width="'+w+'" height="7" rx="3.2" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.7"/><rect x="'+(a+2)+'" y="'+(y-2.4)+'" width="'+Math.max(0,w-4)+'" height="1.6" rx=".8" style="fill:#fff;opacity:.7"/>';}
function spJaw(cx,cy,w){var o='<path d="M'+(cx-w/2-6)+' '+(cy-12)+' L'+(cx-w/2-6)+' '+(cy+12)+' L'+(cx-w/2)+' '+(cy+12)+' L'+(cx-w/2)+' '+(cy-12)+' Z M'+(cx+w/2)+' '+(cy-12)+' L'+(cx+w/2)+' '+(cy+12)+' L'+(cx+w/2+6)+' '+(cy+12)+' L'+(cx+w/2+6)+' '+(cy-12)+' Z" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/>';
  o+='<rect x="'+(cx-w/2-1)+'" y="'+(cy-4)+'" width="'+(w+2)+'" height="8" rx="2" style="fill:#9A7A56;fill-opacity:.55;stroke:none"/>';return o;}
/* 金属の支柱(丸棒)。ハイライトつき */
function spRod(x,y1,y2,w){w=w||8;return '<rect x="'+x+'" y="'+y1+'" width="'+w+'" height="'+(y2-y1)+'" rx="'+(w/2)+'" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x+1.6)+'" y="'+(y1+3)+'" width="1.8" height="'+(y2-y1-6)+'" rx=".9" style="fill:#fff;opacity:.75"/>';}
/* スタンドの底板 */
function spBase(x,y,w){return GW.base(x,y,w)+'<ellipse cx="'+(x+w*.55)+'" cy="'+(y+14)+'" rx="'+(w*.5)+'" ry="3" style="fill:url(#pgS)"/>';}
/* 丸いリング(後ろ半分→物→前半分で、物をリングが囲むように見せる) */
function spRingBack(cx,y,rx){return '<path d="M'+(cx-rx)+' '+y+' A'+rx+' '+(rx*.2)+' 0 0 1 '+(cx+rx)+' '+y+'" style="fill:none;stroke:var(--ink);stroke-width:4.4;stroke-linecap:round"/><path d="M'+(cx-rx)+' '+y+' A'+rx+' '+(rx*.2)+' 0 0 1 '+(cx+rx)+' '+y+'" style="fill:none;stroke:#C3CBD0;stroke-width:2;stroke-linecap:round"/>';}
function spRingFront(cx,y,rx){return '<path d="M'+(cx-rx)+' '+y+' A'+rx+' '+(rx*.2)+' 0 0 0 '+(cx+rx)+' '+y+'" style="fill:none;stroke:var(--ink);stroke-width:4.4;stroke-linecap:round"/><path d="M'+(cx-rx)+' '+y+' A'+rx+' '+(rx*.2)+' 0 0 0 '+(cx+rx)+' '+y+'" style="fill:none;stroke:#E1E6E9;stroke-width:2;stroke-linecap:round"/>';}
/* ガラスのつや(縦の白い筋) */
function spShine(x,y,h,w){return '<rect x="'+x+'" y="'+y+'" width="'+(w||3.4)+'" height="'+h+'" rx="'+((w||3.4)/2)+'" style="fill:#fff;opacity:.7"/>';}
/* ---- ろ過の選択問題: ろうと台+ろうと+ろ紙+ビーカー+ガラス棒 を1組 ---- */
function spFilt(x0,rod,touch,t0,ok){
  var o="",fx=x0+80,bt=282,bw=92,bcx=touch?fx+39.6:fx+1,top=112,i;
  var lx=rod?fx+20:fx+8,ly=rod?90:80;
  o+=G(t0,spBase(x0+8,bt,152)+spRod(x0+22,92,bt-4,8));
  o+=G(t0+.2,spBoss(x0+26,148)+spArm(x0+26,fx-26,148)+spRingBack(fx,148,27));
  /* 受けのビーカー(目盛り・液・つや) */
  o+=G(t0+.3,GW.beaker(bcx,bt-5,bw,100,{lv:.15,nograd:0}));
  /* ろうと(ろ紙つき) */
  o+=G(t0+.4,GW.funnel(fx,top,70,48,64,{paper:true,cut:true,sw:7,flip:touch}));
  o+=G(t0+.5,spRingFront(fx,148,27));
  /* ろうとの中の液 */
  o+=G(t0+.7,'<path d="M'+(fx-15)+' '+(top+30)+' L'+(fx+15)+' '+(top+30)+' L'+(fx+2)+' '+(top+44)+' L'+(fx-2)+' '+(top+44)+' Z" style="fill:url(#spW);opacity:.9"/>');
  /* 注ぐビーカー(傾ける) */
  o+=G(t0+.8,'<g transform="translate('+lx+' '+ly+') rotate(-42) translate(30 4)">'+GW.beaker(0,48,40,48,{lv:.6,spout:1,nograd:1})+'</g>');
  if(rod){
    /* ガラス棒: 注ぎ口から、ろうとの内壁へ。液は棒を伝って流れる */
    o+=G(t0+1,'<path d="M'+(lx+6)+' '+(ly-4)+' L'+(fx-12)+' '+(top+37)+'" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round;fill:none"/><path d="M'+(lx+6)+' '+(ly-4)+' L'+(fx-12)+' '+(top+37)+'" style="stroke:#DDE4E8;stroke-width:3.2;stroke-linecap:round;fill:none"/><path d="M'+(lx+2)+' '+(ly+4)+' L'+(fx-10)+' '+(top+36)+'" style="stroke:#86BDE0;stroke-width:2.2;stroke-linecap:round;fill:none"/>');
  }else{
    /* 棒なし: 高いところから落ちて、ろうとのふちではねる */
    o+=G(t0+1,'<path d="M'+(lx-1)+' '+(ly+2)+' C'+(lx-6)+' '+(ly+24)+' '+(fx+1)+' '+(top-4)+' '+(fx+2)+' '+(top+32)+'" style="stroke:#86BDE0;stroke-width:3;fill:none;stroke-linecap:round"/>');
    [[fx-30,top-6],[fx-38,top+4],[fx+32,top-10],[fx+40,top+2],[fx+25,top-22],[fx-22,top-16]].forEach(function(p,k){o+=G(t0+1.2+k*.1,'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k%2?2.2:3)+'" style="fill:#86BDE0;stroke:#4E8CB5;stroke-width:.8"/>');});
  }
  /* 足の先から出る液 */
  if(touch){
    o+=G(t0+1,'<path d="M'+(fx-3)+' '+(top+122)+' L'+(fx-3)+' '+(bt-5-15)+'" style="stroke:#86BDE0;stroke-width:2.2;fill:none;stroke-linecap:round"/>');
    for(i=0;i<3;i++)o+=mvd(fx-3,top+124,0,26,.9,t0+1+i*.4,1.6,"#6FAAD2");
  }else{
    for(i=0;i<3;i++)o+=mvd(fx+1,top+122,0,34,.8,t0+1+i*.35,2.4,"#6FAAD2");
    [[bcx-14,bt-26],[bcx+12,bt-30],[bcx-2,bt-34]].forEach(function(p,k){o+=G(t0+1.8+k*.15,'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k%2?1.8:2.6)+'" style="fill:#86BDE0;stroke:#4E8CB5;stroke-width:.8"/>');});
  }
  return o;}
L2[3].svg=function(){
  var S=[["ア","棒なし・先が離れる",8,0,0,0],["イ","棒なし・先が内壁",15,0,1,0],["ウ","棒あり・先が離れる",22,1,0,0],["エ","棒あり・先が内壁",29,1,1,1]],o=SPD;
  S.forEach(function(s,i){var x0=18+i*196;
    o+=cardR(x0,34,184,292,.4+i*.4)+tt(x0+14,66,s[0],.6+i*.4,26,"ttl","start");
    o+=spFilt(x0,s[3],s[4],s[2]>0?.8+i*.4:.8,s[5]);
    o+=tt(x0+92,316,s[1],s[2],15,"mut");
    o+=G(s[2]+.6,(s[5]?'<rect x="'+(x0-2)+'" y="32" width="188" height="296" rx="12" style="fill:none;stroke:#1E9E5A;stroke-width:4"/>':'')+'<circle cx="'+(x0+64)+'" cy="54" r="14" style="fill:'+(s[5]?'#1E9E5A':'#C8203F')+'"/><text x="'+(x0+64)+'" y="61" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(s[5]?'○':'×')+'</text>');
  });
  return o;};
/* ---- リービッヒ冷却器(斜め): 外筒のガラス・内管・ゴム栓・冷却水の口 ----
   water: 0=下側だけ水 / 1=満たされる。局所座標で左右に伸び、rotate で傾ける */
function spLiebig(ox,oy,ang,water,t0){
  var o='<g transform="translate('+ox+' '+oy+') rotate('+ang+')">';
  /* 外筒(ガラス) */
  o+='<rect x="14" y="-17" width="272" height="34" rx="5" style="fill:#EAF4F8;fill-opacity:.55"/>';
  o+=water===2?G(30,'<rect x="15.5" y="-15.5" width="269" height="31" rx="4" style="fill:url(#spW);opacity:.9"/>'):water?'<rect x="15.5" y="-15.5" width="269" height="31" rx="4" style="fill:url(#spW);opacity:.9"/>':'<rect x="15.5" y="4" width="269" height="11.5" rx="3" style="fill:url(#spW);opacity:.9"/>';
  /* 内管(蒸気の通り道) */
  o+='<rect x="-18" y="-5.5" width="338" height="11" rx="2" style="fill:#fff;stroke:var(--ink);stroke-width:2.2"/><rect x="-16" y="-3.4" width="334" height="2" style="fill:#DCEFF4;opacity:.9"/>';
  /* 外筒のふち・つや */
  o+='<rect x="14" y="-17" width="272" height="34" rx="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="22" y="-14.6" width="256" height="2.2" rx="1.1" style="fill:#fff;opacity:.8"/>';
  /* ゴム栓 */
  [8,278].forEach(function(x){o+='<rect x="'+x+'" y="-15" width="10" height="30" rx="2.5" style="fill:url(#spRb);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x+2)+'" y="-12" width="1.8" height="24" rx=".9" style="fill:#fff;opacity:.35"/>';});
  /* 冷却水の口(上の口 A=44、下の口 B=256) */
  o+='<rect x="39.5" y="-47" width="9" height="30" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/><rect x="37" y="-60" width="14" height="15" rx="3" style="fill:url(#spBk);stroke:var(--ink);stroke-width:1.8"/>';
  o+='<rect x="251.5" y="17" width="9" height="30" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/><rect x="249" y="45" width="14" height="15" rx="3" style="fill:url(#spBk);stroke:var(--ink);stroke-width:1.8"/>';
  return G(t0,o+'</g>');}
L2[5].svg=function(){
  var o=SPD;
  function an(ox,oy,good){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">',k;
    if(!good){
      [0,.8,1.6].forEach(function(k){s+=mvd(44,-52,0,50,1.2,12+k,2.6,"#1F6FD0")+mvd(52,10,190,0,2.6,13.2+k,2.6,"#1F6FD0")+mvd(256,20,0,34,1,15.8+k,2.6,"#1F6FD0");});
      [0,1,2,3].forEach(function(k){s+=mvd(-16,0,330,0,3,22+k*.8,2.6,"#8A9097");});
      for(k=0;k<5;k++)s+=G(21+k*.2,'<circle cx="'+(70+k*42)+'" cy="'+(-8+(k%2)*3)+'" r="2.4" style="fill:#fff;stroke:#8A9097;stroke-width:1"/>');
    }else{
      [0,.7,1.4].forEach(function(k){s+=mvd(256,52,0,-34,1,32+k,2.6,"#1F6FD0")+mvd(244,-11,-190,0,2.6,33+k,2.6,"#1F6FD0")+mvd(244,11,-190,0,2.6,33.4+k,2.6,"#1F6FD0")+mvd(44,-14,0,-34,1,36.6+k,2.6,"#1F6FD0");});
      [0,1,2].forEach(function(k){s+=mvd(-16,0,150,0,1.6,40+k*.8,2.6,"#8A9097")+mvd(150,0,160,0,1.8,41.6+k*.8,2.8,"#5CA8D8");});
    }
    return s+'</g>';
  }
  o+=cardR(14,44,380,262,.4)+cardR(406,44,380,262,.4);
  o+=spLiebig(40,134,10,0,.8)+spLiebig(432,134,10,1,.8)+an(40,134,0)+an(432,134,1);
  o+=tt(204,80,"上から入れる",.9,19,"hv")+tt(596,80,"下から入れる",.9,19,"hv");
  o+=G(10,'<circle cx="360" cy="80" r="14" style="fill:#C8203F"/><text x="360" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  o+=G(30,'<circle cx="752" cy="80" r="14" style="fill:var(--accent)"/><text x="752" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=lab(108,102,"冷却水 入(上)",10,"start",14)+lab(250,276,"冷却水 出(下)",12,"start",14);
  o+=lab(130,222,"空気がたまる",20,"start",14)+lab(110,252,"気体のまま出る",22,"start",14);
  o+=lab(500,102,"冷却水 出(上)",30,"start",14)+lab(642,276,"冷却水 入(下)",30,"start",14);
  o+=lab(520,222,"水で満たされる",34,"start",14)+lab(500,252,"液体になる",40,"start",14);
  o+=tg("出題ポイント",47);
  return o;};

/* ---- 蒸留装置(全体) ---- */
L2[4].svg=function(){
  var o=SPD+'<defs><pattern id="gz3" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:#6E767B;stroke-width:.8;fill:none"/></pattern><clipPath id="cfl3"><circle cx="135" cy="214" r="41"/></clipPath></defs>';
  var FX=135,FY=214,FR=42,OX=258,OY=160,AX=650;
  /* --- 台1・スタンド・バーナー・三脚・金網 --- */
  o+=G(.3,GW.base(22,318,150));
  o+=G(.8,'<path d="M104 262 L88 312 M135 264 L135 314 M166 262 L182 312" style="stroke:var(--ink);stroke-width:3.2;fill:none;stroke-linecap:round"/><path d="M104 262 L88 312 M135 264 L135 314 M166 262 L182 312" style="stroke:#9AA3A8;stroke-width:1.2;fill:none;stroke-linecap:round"/><ellipse cx="135" cy="292" rx="46" ry="5" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>');
  o+=G(1.2,'<ellipse cx="135" cy="262" rx="46" ry="6.5" style="fill:#D5DADD;stroke:var(--ink);stroke-width:2"/><ellipse cx="135" cy="262" rx="42" ry="4.6" style="fill:url(#gz3)"/><path d="M89 262 Q135 270 181 262" style="fill:none;stroke:var(--ink);stroke-width:1.2;opacity:.6"/>');
  o+=G(1.6,GW.burner(135,312,38,{flame:false}));
  o+=G(6,'<g class="flame"><path d="M135 275 C126 272 126 266 135 258 C144 266 144 272 135 275 Z" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2"/><path d="M135 275 C131 272 131 269 135 264 C139 269 139 272 135 275 Z" style="fill:#F6E27A"/></g>');
  o+=G(3,spRod(34,26,314,8));
  /* ボスヘッドとクランプ(首をつかむ) */
  o+=G(4,spBoss(38,120)+spArm(38,124,120)+'<rect x="121" y="112" width="28" height="16" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/><rect x="123" y="116" width="24" height="3" rx="1" style="fill:#9A7A56;opacity:.6"/><circle cx="152" cy="120" r="4.5" style="fill:#5E666B;stroke:var(--ink);stroke-width:1.4"/>');
  /* 枝つきフラスコ(液・沸騰石) */
  o+=G(4.6,'<g transform="translate(146 140) rotate(10)"><rect x="0" y="-6.5" width="114" height="13" style="fill:#EAF4F8;fill-opacity:.5;stroke:none"/><path d="M0 -6.5 L114 -6.5 M0 6.5 L114 6.5" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><rect x="6" y="-4.4" width="100" height="1.8" style="fill:#fff;opacity:.8"/></g>');
  o+=G(4.8,GW.flaskR(FX,FY,FR,22,72,{lv:.42}));
  [[120,250],[133,252],[146,251],[127,246],[141,247]].forEach(function(c,i){o+=G(5.6+i*.1,'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="3.4" style="fill:#fff;stroke:#8A949B;stroke-width:1"/><circle cx="'+(c[0]-1)+'" cy="'+(c[1]-1)+'" r=".9" style="fill:#8A949B"/><circle cx="'+(c[0]+1.2)+'" cy="'+(c[1]+.8)+'" r=".8" style="fill:#8A949B"/>');});
  /* 温度計(球部は枝のつけ根の高さ) */
  o+=G(9,'<rect x="132" y="30" width="6" height="110" rx="3" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><rect x="134.2" y="64" width="1.6" height="78" style="fill:#D8423B"/><circle cx="135" cy="144" r="6" style="fill:#D8423B;stroke:var(--ink);stroke-width:1.6"/><path d="M139 40 L143 40 M139 48 L141.5 48 M139 56 L143 56 M139 64 L141.5 64 M139 72 L143 72 M139 80 L141.5 80" style="stroke:var(--ink);stroke-width:1;fill:none"/>');
  o+=G(5.4,GW.stopper(FX,92,30,22,20)+'<rect x="125" y="95" width="2" height="14" style="fill:#fff;opacity:.3"/>');
  /* --- 台2・支柱・クランプ・リービッヒ冷却器 --- */
  o+=G(14,GW.base(330,318,150)+spRod(388,100,314,8));
  o+=G(14.4,spBoss(392,176)+spArm(392,404,176));
  o+=spLiebig(OX,OY,10,2,14.6);
  /* 冷却器をはさむバンド */
  o+=G(15.2,'<g transform="translate(404 182) rotate(10)"><rect x="-7" y="-21" width="14" height="42" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/><circle cx="0" cy="-12" r="3" style="fill:#5E666B;stroke:var(--ink);stroke-width:1"/></g>');
  /* 枝とゴムのつなぎ */
  o+=G(14.8,'<g transform="translate(258 160) rotate(10)"><rect x="-22" y="-8.5" width="30" height="17" rx="3" style="fill:url(#spRb);stroke:var(--ink);stroke-width:1.8"/><rect x="-18" y="-6" width="22" height="2" rx="1" style="fill:#fff;opacity:.35"/></g>');
  /* 冷却水のホース A(上・出) B(下・入) */
  o+=G(20,hose2('M311 112 L311 94 Q311 82 323 82 L348 82')+hose2('M500 262 L500 284 Q500 296 488 296 L468 296'));
  /* --- アダプター・三角フラスコ --- */
  o+=G(25,tube('M566 212 L592 216 Q650 226 650 262',8,"#EAF4F8")+'<path d="M570 208 L582 211" style="stroke:#fff;stroke-width:2;opacity:.8"/>');
  o+=G(26,GW.flaskE(AX,326,84,26,92,26,{anim:[38.6,12,.02,.12],liq:"#9FD3CC"})+'<polygon points="634,229 666,229 669,247 631,247" style="fill:#C9CDD2;stroke:var(--ink);stroke-width:1.8"/><path d="M634 237 L667 237" style="stroke:var(--ink);stroke-width:1;opacity:.45"/>');
  /* --- 動き --- */
  [[120,246,0],[134,247,.5],[147,246,.9],[128,240,1.3],[142,242,.2]].forEach(function(b,i){o+=mvd(b[0],b[1],(i%2?2:-2),-18,1.5,29+b[2],2.2,"#fff");});
  [0,.7,1.4].forEach(function(k){o+=mvd(135,176,0,-34,1.8,31+k,3,"#C9CED2")+mvd(148,142,100,17,1.1,32.4+k*.5,3,"#C9CED2");});
  var cd='<g transform="translate('+OX+' '+OY+') rotate(10)">';
  [0,.9,1.8,2.7].forEach(function(k){cd+=mvd(-12,0,150,0,3,33+k,2.6,"#C9CED2");});
  [0,1,2].forEach(function(k){cd+=mvd(160,2.6,112,0,2.6,38+k*.9,2.6,"#7CC4BA");});
  [0,.8,1.6,2.4].forEach(function(k){cd+=mvd(250,-6,-200,0,3.4,30+k,2.6,"#1F6FD0")+mvd(250,6,-200,0,3.4,30.4+k,2.6,"#1F6FD0");});
  o+=cd+'</g>';
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(468,296,0,0,.1,0,0,"none");o+=mvd(488,296,0,0,.1,0,0,"none");});
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(500,284,0,-20,1.2,30+k,2.6,"#1F6FD0")+mvd(311,100,0,-18,1.2,34+k,2.6,"#1F6FD0");});
  [0,.9,1.8].forEach(function(k){o+=mvd(650,240,0,70,1.5,38.6+k,2.8,"#7CC4BA");});
  /* --- ラベル --- */
  o+=lab(122,64,"温度計",11,"end")+ldr(124,60,131,66,11.2);
  o+=lab(46,176,"スタンド",3.4,"start");
  o+=lab(200,208,"枝付きフラスコ",4.8,"start")+ldr(198,204,176,206,4.9);
  o+=lab(200,232,"液体(海水など)",4.8,"start",14)+ldr(198,228,160,230,4.9);
  o+=lab(200,256,"沸騰石",5.8,"start")+ldr(198,252,152,250,5.9);
  o+=lab(200,280,"金網",1.4,"start",14)+ldr(198,276,178,264,1.5);
  o+=lab(200,302,"三脚",1,"start")+ldr(198,298,176,292,1.2);
  o+=lab(200,326,"ガスバーナー",1.8,"start",14);
  o+=lab(404,126,"リービッヒ冷却器",17.8,"start")+ldr(440,132,450,176,18);
  o+=lab(354,86,"冷却水 出",72,"start",14)+lab(514,290,"冷却水 入",72,"start",14);
  o+=lab(580,172,"アダプター",27.4,"start")+ldr(604,180,606,214,27.6);
  o+=lab(706,262,"三角フラスコ",27.4,"start",14)+lab(706,296,"蒸留水",27.6,"start",14)+lab(700,232,"アルミニウム箔",27.8,"start",13);
  o+=num(1,104,252,48.4)+num(2,86,214,57.4)+num(3,112,142,63.4)+num(4,466,270,71.4)+num(5,680,240,81.4);
  o+=G(57,'<line x1="90" y1="214" x2="180" y2="214" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=G(63,'<line x1="118" y1="143" x2="152" y2="143" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=tg("出題ポイント",44);
  return o;};
function hose2(d){return tube(d,6,"#C7B9A3");}
/* ---- 昇華法 ---- */
L2[7].svg=function(){
  var o=SPD+'<defs><pattern id="gz3" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:#6E767B;stroke-width:.8;fill:none"/></pattern><linearGradient id="spHz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A4AB0" stop-opacity=".12"/><stop offset="1" stop-color="#7A4AB0" stop-opacity=".5"/></linearGradient><clipPath id="cbk"><rect x="137" y="142" width="106" height="114"/></clipPath></defs>';
  var CX=190,BY=256,FY=111,FR=62,i;
  o+=G(.3,GW.base(60,322,230));
  o+=G(.9,'<path d="M150 262 L128 312 M190 264 L190 314 M230 262 L252 312" style="stroke:var(--ink);stroke-width:3.2;fill:none;stroke-linecap:round"/><path d="M150 262 L128 312 M190 264 L190 314 M230 262 L252 312" style="stroke:#9AA3A8;stroke-width:1.2;fill:none;stroke-linecap:round"/><ellipse cx="190" cy="296" rx="56" ry="6" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><ellipse cx="190" cy="259" rx="62" ry="7" style="fill:#D5DADD;stroke:var(--ink);stroke-width:2"/><ellipse cx="190" cy="259" rx="57" ry="5" style="fill:url(#gz3)"/>');
  o+=G(1.2,GW.burner(190,312,36,{flame:false})+'<g class="flame"><path d="M190 276 C180 272 180 266 190 260 C200 266 200 272 190 276 Z" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2"/><path d="M190 276 C186 273 186 270 190 266 C194 270 194 273 190 276 Z" style="fill:#F6E27A"/></g>');
  /* ビーカーと混合物(砂+ヨウ素の結晶) */
  o+=G(1.6,GW.beaker(CX,BY,106,116,{nograd:1})+'<g clip-path="url(#cbk)"><rect x="137" y="230" width="106" height="26" style="fill:#E3CFA3"/><path d="M137 230 Q160 226 190 231 T243 229 L243 233 L137 233 Z" style="fill:#EBDCB8"/></g>');
  [[148,241],[160,247],[172,238],[184,244],[198,240],[210,246],[222,239],[234,244],[155,233],[205,233],[228,233],[176,251],[216,252]].forEach(function(p,k){o+=G(1.8+k*.05,'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.4" style="fill:#B5986A"/>');});
  [[154,238],[178,233],[196,246],[214,236],[228,246],[166,250],[238,238]].forEach(function(p,k){o+=G(1.8+k*.1,ko(13+k*2.3,'<polygon points="'+(p[0]-3.5)+','+p[1]+' '+(p[0]-.5)+','+(p[1]-3.6)+' '+(p[0]+3.5)+','+(p[1]-1.5)+' '+(p[0]+2)+','+(p[1]+3)+'" style="fill:#4B2A78;stroke:#2B1648;stroke-width:.8"/><line x1="'+(p[0]-1.5)+'" y1="'+(p[1]-1.5)+'" x2="'+(p[0]+.5)+'" y2="'+(p[1]-2.4)+'" style="stroke:#B79CDA;stroke-width:1"/>'));});
  /* 紫の気体(ビーカー内に満ちる) */
  o+=G(15,'<rect x="139" y="150" width="102" height="82" clip-path="url(#cbk)" style="fill:url(#spHz)"/>');
  [[152,0],[168,.6],[184,1.2],[200,1.8],[216,.3],[230,.9],[176,2.4],[208,2.8]].forEach(function(p,k){o+=mvd(p[0],228,(190-p[0])/3,-62,3.2,15+p[1],3.4,"#7A4AB0");});
  /* 丸底フラスコ(冷水)をビーカーの口にのせる */
  o+=G(3,GW.flaskR(CX,FY,FR,40,30,{lv:.62,liq:"#BFE0F0"}));
  /* 付着したヨウ素の結晶(フラスコ底の外側) */
  for(i=0;i<11;i++){var ph=(-34+i*6.8)*Math.PI/180,rr=FR+2,px=CX+rr*Math.sin(ph),py=FY+rr*Math.cos(ph),rot=-ph*180/Math.PI;
    o+=G(27+i*.5,'<g transform="translate('+px.toFixed(1)+' '+py.toFixed(1)+') rotate('+rot.toFixed(0)+')"><polygon points="-3.4,0 -1,3.6 3,3 3.6,-.4 .6,-3" style="fill:#4B2A78;stroke:#2B1648;stroke-width:.8"/><line x1="-1.2" y1="1" x2="1" y2="2.2" style="stroke:#B79CDA;stroke-width:1"/></g>');}
  /* ラベル */
  o+=lab(290,60,"冷水",3.4,"start")+ldr(286,56,232,104,3.6)+lab(290,100,"丸底フラスコ",8,"start")+ldr(286,96,254,112,8.2);
  o+=lab(290,150,"ヨウ素の結晶(付着)",27,"start",15)+ldr(286,146,224,166,27.2);
  o+=lab(290,206,"ヨウ素+砂",1.8,"start")+ldr(286,202,234,242,2);
  o+=lab(290,250,"金網",.9,"start")+ldr(286,246,250,259,1.1)+lab(290,296,"三脚",.9,"start")+ldr(286,292,250,302,1.1)+lab(14,300,"ガスバーナー",1.2,"start",15)+ldr(104,296,160,300,1.4);
  o+=cardR(480,40,300,250,.4)+tt(630,74,"昇華する物質の例",20,16,"hv");
  ["ヨウ素 I₂","ナフタレン","ドライアイス CO₂","パラジクロロベンゼン"].forEach(function(t,i){o+=num(i+1,506,112+i*46,20+i*.5)+tt(530,118+i*46,t,20+i*.5,16,"cl","start");});
  o+=tg("出題ポイント",15);
  return o;};

/* ---- 抽出(分液ろうと): 実物の形(洋ナシ形・すりあわせの栓・PTFEコック)で描き直し ---- */
L2[9].svg=function(){
  var o=SPD+'<defs><pattern id="spFr" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" style="fill:#8A949B"/></pattern></defs>',SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var body='M179 54 L179 82 C179 98 140 108 140 144 C140 176 172 196 183 214 L183 226 L197 226 L197 214 C208 196 240 176 240 144 C240 108 201 98 201 82 L201 54 Z';
  o+=G(.3,spBase(52,322,210)+spRod(100,118,316,9));
  o+=G(.8,spBoss(104,180)+spArm(104,150,180)+spRingBack(190,180,38));
  o+=G(1.2,GW.beaker(191,322,82,74,{}));
  o+=G(51,lvl('<rect x="152" y="296" width="78" height="25" style="fill:#BFE0F0;opacity:.9"/>',52,8,.05,1));
  var g='<clipPath id="cfun"><path d="'+body+'"/></clipPath>';
  /* 液(つねに水平。傾けるときは逆回転して水平を保つ) */
  var liq='<g class="tilt" style="--d:63.6s;--dur:3s;--a:-120deg;transform-origin:190px 120px">';
  liq+='<g class="lvl" style="--d:52s;--dur:8s;--s0:1;--s1:.02"><rect x="120" y="132" width="140" height="98" style="fill:#BFE0F0;opacity:.9"/><rect x="120" y="132" width="140" height="98" class="out" style="fill:#B9803A;opacity:.62;--d:37s"/></g>';
  liq+='<g class="trv" style="--d:63.6s;--dur:3s;--mx:0px;--my:-30px"><g class="trv" style="--d:52s;--dur:8s;--mx:0px;--my:76px"><g class="lvl" style="--d:63s;--dur:9s;--s0:1;--s1:.02"><rect x="120" y="92" width="140" height="40" style="fill:#EAF2F5;opacity:.8"/><rect x="120" y="92" width="140" height="40" class="fadein" style="fill:#9A6BD1;opacity:.65;--d:37s"/></g></g></g></g>';
  g+=G(9,'<g clip-path="url(#cfun)">'+liq+'</g>');
  g+=G(1.6,'<path d="'+body+'" style="fill:#DCEFF4;fill-opacity:.16;stroke:none"/><path d="'+body+'" style="fill:url(#pgG);opacity:.4;stroke:none"/><path d="'+body+'" style="fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><path d="M152 134 Q148 154 162 172" style="stroke:#fff;stroke-width:5;stroke-opacity:.65;stroke-linecap:round;fill:none"/><path d="M186 70 L186 80" style="stroke:#fff;stroke-width:2.4;stroke-opacity:.8;fill:none"/><rect x="172" y="50" width="36" height="6" rx="3" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2"/><rect x="180" y="60" width="20" height="20" style="fill:url(#spFr);opacity:.9"/>');
  [[150,124],[172,110],[196,112],[220,118],[230,136],[158,150],[212,152],[188,168]].forEach(function(q,i){g+='<g class="out" style="--d:36s"><g class="mv" style="--mx:'+(i%2?12:-12)+'px;--my:'+(i%3?10:-10)+'px;--dur:1.1s;--d:'+(25+i*.25)+'s"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="4" style="fill:#9A6BD1;stroke:none;opacity:.85"/></g></g>';});
  /* コック: 横=閉じている(PTFEの栓), 縦=開いている */
  var HD='fill:url(#spV);stroke:var(--ink);stroke-width:1.8';
  g+=G(1.9,'<path d="M185.5 243 L185.5 258 L190 265 L194.5 258 L194.5 243" style="fill:#EAF4F8;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/><rect x="187" y="246" width="1.6" height="12" style="fill:#fff;opacity:.8"/><rect x="170" y="226" width="40" height="18" rx="5" style="fill:#EAF4F8;fill-opacity:.7;stroke:var(--ink);stroke-width:2.2"/><rect x="176" y="229" width="28" height="2.4" rx="1.2" style="fill:#fff;opacity:.85"/><rect x="164" y="231" width="62" height="9" rx="3" style="fill:#F4F6F7;stroke:var(--ink);stroke-width:1.8"/><circle cx="168" cy="235.5" r="4" style="fill:#F4F6F7;stroke:var(--ink);stroke-width:1.6"/><rect x="224" y="228" width="7" height="15" rx="2.5" style="fill:#F4F6F7;stroke:var(--ink);stroke-width:1.8"/>');
  g+=G(1.9,'<g class="out" style="--d:50s"><rect x="231" y="231.5" width="26" height="8" rx="4" style="'+HD+'"/></g>');
  g+=G(50,ko(57,'<rect x="227" y="243" width="8" height="26" rx="4" style="'+HD+'"/>'));
  g+=G(57,'<rect x="231" y="231.5" width="26" height="8" rx="4" style="'+HD+'"/>')+G(57.4,'<g class="out" style="--d:61s"><rect x="270" y="250" width="96" height="24" rx="12" style="fill:#FDEBD9;stroke:#E8782A;stroke-width:1.6"/><text x="318" y="267" text-anchor="middle" style="font-size:12px;fill:#B5530F;font-weight:700">横 = 閉じている</text></g>');
  /* 栓(すりあわせ。頭が大きい): 手順3ではずす */
  var stp='<path d="M181 52 L199 52 L197 80 L183 80 Z" style="fill:#EAF4F8;fill-opacity:.8;stroke:var(--ink);stroke-width:2"/><rect x="185" y="54" width="2" height="24" style="fill:#fff;opacity:.8"/><path d="M166 40 Q166 28 190 28 Q214 28 214 40 L210 52 L170 52 Z" style="fill:#EAF4F8;fill-opacity:.85;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M174 36 Q180 31 190 31" style="stroke:#fff;stroke-width:3;fill:none;stroke-linecap:round;opacity:.85"/>';
  g+=G(1.6,ko(44,stp));
  o+='<g class="trv" style="--d:62s;--dur:1.4s;--mx:150px;--my:0px"><g class="tilt" style="--d:63.6s;--dur:3s;--a:120deg;transform-origin:190px 100px"><g class="shk" style="--d:24s;--n:34;transform-origin:190px 150px">'+g+'</g></g></g>';
  o+=G(1.2,spRingFront(190,180,38));
  o+=G(44,'<g class="trv" style="--d:44s;--dur:1.4s;--mx:-128px;--my:262px">'+stp+'</g>');
  var DR='';[0,.6,1.2,1.8,2.4,3,3.6,4.2,4.8,5.4,6,6.6].forEach(function(k){DR+=mvd(190,262,0,44,.9,52+k*.5,2.4);});o+=ko(57,DR);
  /* 上層(ヘキサン)を上の口から: 受ける容器と、流れ出る筋 */
  o+=G(63,GW.beaker(418,236,70,76,{}));
  o+=G(66.4,'<path d="M392 132 Q404 150 410 196" style="stroke:#9A6BD1;stroke-width:5;fill:none;stroke-linecap:round"/>');
  o+=ko(73.6,'<g></g>');
  o+=G(66.6,lvl('<rect x="384" y="214" width="62" height="21" style="fill:#B58FE0;opacity:.9"/>',67,8,.05,1));
  var LB="";LB+=lab(330,126,"ヘキサン層",16.4,"start")+ldr(326,122,236,112,16.6)+lab(330,172,"水層",9.4,"start")+ldr(326,168,236,160,9.6);
  LB+=lab(330,200,"リング",1.2,"start")+ldr(326,196,226,184,1.4)+lab(330,238,"コック",2.2,"start")+ldr(326,234,232,236,2.4);
  LB+=lab(330,300,"ビーカー",1.4,"start")+ldr(326,296,234,296,1.6)+lab(330,44,"栓(上の口)",1.8,"start")+ldr(326,40,216,38,2);
  o+=lab(14,170,"スタンド",.6,"start")+ldr(70,166,98,200,.8);
  o+=ko(61,LB);
  o+=cardR(480,40,300,262,.4)+tt(630,72,"操作の順",3,16,"hv");
  [["栓をして振る",24],["静置して2層に分ける",37],["栓をはずす",44],["コックを開き下層を出す",50],["上層は上の口から出す",62]].forEach(function(e,i){o+=num(i+1,506,110+i*40,e[1])+tt(530,116+i*40,e[0],e[1]+.2,15,"cl","start");});
  o+=tg("出題ポイント",44);
  return o;};
/* ---- クロマトグラフィー: ビーカー・ガラス棒 ---- */
L2[10].svg=function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o=SPD+o;o+=G(.3,GW.beaker(240,318,184,252,{}));
  o+=lvl('<rect x="152" y="270" width="176" height="45" style="fill:#BFE0F0;opacity:.9"/>',14,.8,.2,1);
  o+=G(4,'<rect x="204" y="40" width="72" height="250" style="fill:#fff;stroke:var(--muted);stroke-width:1.5"/>');
  o+=lvl('<rect x="205" y="70" width="70" height="218" style="fill:#BFE0F0;opacity:.5"/>',22,20,.083,1);
  o+=G(4.2,'<rect x="128" y="50" width="224" height="9" rx="4.5" style="fill:#EAF4F8;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/><rect x="134" y="52.4" width="212" height="2" rx="1" style="fill:#fff;opacity:.85"/>');o+=G(8,'<line x1="204" y1="250" x2="276" y2="250" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>');
  o+=dotc(240,250,5,"#222",8,1);
  /* 黒点から3つの色素がまっすぐ上へ(溶媒と同時) */
  [["#2E7D32",-150,5.4],["#C8203F",-100,5],["#1F5FBF",-50,4.6]].forEach(function(c){o+=G(22,'<g class="trv" style="--d:22s;--dur:20s;--mx:0px;--my:'+c[1]+'px"><circle cx="240" cy="250" r="'+c[2]+'" style="fill:'+c[0]+';stroke:none"/></g>');});
  o+=lab(360,76,"展開溶媒の先端",36,"start")+ldr(356,72,278,76,36.2);
  o+=lab(360,254,"原点(インクの点)",8,"start")+ldr(356,250,282,250,8.2);
  o+=lab(360,300,"展開溶媒",1,"start")+ldr(356,296,330,296,1.2);
  o+=lab(360,160,"ろ紙",4,"start")+ldr(356,156,278,170,4.2);
  o+=cardR(560,100,220,190,.4)+tt(670,134,"吸着の強さ",34,16,"hv")+tt(582,172,"弱い→よく進む",34,15,"cl","start")+tt(582,210,"強い→あまり進まない",36,15,"cl","start")+tt(582,252,"Rf=色素の移動距離/溶媒の移動距離",40,12,"mut","start");
  return o;};

/* ---- 分留(補足): 左の装置を描き直し ---- */
L2[6].svg=function(){
  var o="",i;
  /* --- 左: 分留の装置 --- */
  o+=SPD+'<defs><pattern id="gz3" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:#6E767B;stroke-width:.8;fill:none"/></pattern></defs>';
  o+=G(.3,spBase(14,330,160)+spRod(26,56,326,7));
  o+=G(.4,'<path d="M80 286 L64 324 M110 288 L110 326 M140 286 L156 324" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/><ellipse cx="110" cy="284" rx="46" ry="6" style="fill:#D5DADD;stroke:var(--ink);stroke-width:2"/><ellipse cx="110" cy="284" rx="42" ry="4" style="fill:url(#gz3)"/>'+GW.burner(110,326,24,{flame:false}));
  o+=G(.8,GW.flaskR(110,238,40,22,6,{lv:.38,liq:"#BFE0F0"}));
  var cw='M98 194 L98 182',dl='';
  for(i=0;i<5;i++){var yy=176-i*20;cw+=' L98 '+(yy+6)+' L104 '+yy+' L98 '+(yy-6);}
  var cr='M122 194 L122 184';
  for(i=0;i<5;i++){var y2=166-i*20;cr+=' L122 '+(y2+6)+' L116 '+y2+' L122 '+(y2-6);}
  o+=G(1,'<rect x="98" y="92" width="24" height="104" style="fill:#DCEFF4;fill-opacity:.3;stroke:none"/><path d="'+cw+' L98 92" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="'+cr+' L122 92" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><rect x="101" y="96" width="2.4" height="90" style="fill:#fff;opacity:.7"/>');
  o+=G(.6,spBoss(30,150)+spArm(30,94,150)+'<rect x="94" y="144" width="34" height="12" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/>');
  o+=G(1.6,'<rect x="108.6" y="46" width="3.6" height="62" rx="1.8" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/><rect x="109.8" y="70" width="1.4" height="38" style="fill:#D8423B"/><circle cx="110" cy="110" r="4.6" style="fill:#D8423B;stroke:var(--ink);stroke-width:1.3"/>'+GW.stopper(110,82,30,24,16));
  o+=G(2,tube("M122 109 L152 103",8,"#DCEFF4")+'<g transform="translate(150 104) rotate(24) scale(.5)">'+spLiebig(0,0,0,1,2)+'</g>');
  o+=lab(86,196,"分留管",3,"end")+ldr(90,194,97,186,3.2)+lab(86,56,"温度計",3.4,"end")+ldr(90,54,105,60,3.6);
  o+=lab(134,172,"上ほど低温",4,"start",14)+lab(204,60,"冷却器",4.4,"start")+ldr(220,66,218,124,4.6);
  o+=ko(23,lab(158,250,"液体空気",5,"start")+ldr(154,246,132,244,5.2));
  /* 加熱 */
  o+=G(8,tt(200,324,"ゆっくり加熱",8.2,14,"hv","start"));
  /* 蒸気の上昇と、フラスコの泡 */
  var v="";for(i=0;i<5;i++)v+=mvd(110,196,0,-86,1.8,10+i*.5,3,"#8FB6D6");for(i=0;i<4;i++)v+=mvd(98+i*9,262,0,-22,1.1,10+i*.4,2.6,"#fff");
  o+=ko(30,v);
  /* 受けの試験管(窒素→酸素)と、ずらし */
  o+=G(2.4,'<g class="trv" style="--d:19s;--dur:1.4s;--mx:-46px;--my:0px">'+GW.tube(298,300,28,96,{anim:[14,5,.05,1],lvTop:.42,liq:"#9CC8F0"})+GW.tube(344,300,28,96,{anim:[19.8,4,.05,1],lvTop:.42,liq:"#CFE9F5"})+'</g>');
  var d1="";for(i=0;i<6;i++)d1+=mvd(300,176,0,52,.8,14+i*.8,2.2,"#9CC8F0");
  var d2="";for(i=0;i<5;i++)d2+=mvd(300,176,0,52,.8,20+i*.8,2.2,"#CFE9F5");
  o+=ko(19,d1)+ko(24,d2);
  o+=G(14,'<g class="out" style="--d:19s"><text x="298" y="324" text-anchor="middle" class="hv" style="font-size:14px">窒素 N₂</text></g>')+G(20,ko(23,tt(298,324,"酸素 O₂",20,14,"hv")));
  /* --- 右: 沸点と温度の変化(液体空気) --- */
  var R="";
  R+=tt(600,56,"液体空気 = N₂ + O₂",7.2,17,"nm");
  R+='<g class="fadein" style="--d:13s"><line x1="460" y1="76" x2="460" y2="292" style="stroke:var(--ink);stroke-width:2.2"/><line x1="460" y1="292" x2="770" y2="292" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  R+=tt(462,72,"温度",13,14,"mut","start")+tt(770,312,"加熱時間",13,14,"mut","end");
  R+='<path class="draw" pathLength="1" d="M470 280 L500 236 L568 236 L596 156 L690 156 L720 112" style="--d:13.5s;--dur:9s;stroke:var(--accent);stroke-width:3.6;fill:none"/>';
  R+=G(15,tt(534,224,"N₂ −196℃",15,15,"hv"))+G(18.6,tt(642,144,"O₂ −183℃",18.6,15,"hv"));
  o+=ko(22.6,R);
  /* --- 右: 石油の分留塔 --- */
  var T="";
  T+=G(23,'<rect x="500" y="64" width="110" height="232" rx="8" style="fill:#DCEFF4;fill-opacity:.22;stroke:var(--ink);stroke-width:2.2"/>')+tt(430,70,"低温",23,14,"mut","start")+tt(430,292,"高温",23,14,"mut","start")+'<g class="fadein" style="--d:23s"><path d="M446 84 L446 270 M440 262 L446 272 L452 262" style="stroke:var(--flame);stroke-width:2.4;fill:none"/></g>';
  [[102,"ガソリン","30〜180℃",24],[152,"灯油","170〜250℃",25.4],[202,"軽油","240〜350℃",26.8],[252,"重油など","350℃〜",28.2]].forEach(function(r){
    T+=G(r[3],'<line x1="500" y1="'+(r[0]+22)+'" x2="610" y2="'+(r[0]+22)+'" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 3"/><path d="M610 '+r[0]+' L634 '+r[0]+'" style="stroke:var(--ink);stroke-width:2.2"/>')+tt(640,r[0]-2,r[1],r[3],16,"hv","start")+tt(640,r[0]+16,r[2],r[3]+.2,13,"mut","start");});
  T+=tt(555,312,"原油を加熱して入れる",23.6,13,"cl");
  o+=T;
  return o;};

/*L2FIXend*/
/* 左上の見出し(いま何の説明かを示す) */
function HDR(list){var o="";list.forEach(function(h){var w=h[2].length*15+34;o+='<g class="fadein" style="--d:'+h[0]+'s"><g class="out" style="--d:'+h[1]+'s"><rect x="8" y="6" width="'+w+'" height="26" rx="13" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.2"/><text x="22" y="24" class="hv" text-anchor="start" style="font-size:14px">'+h[2]+'</text></g></g>';});return o;}
function addHd(i,list){var f=L2[i].svg,D=L2[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});L2[i].svg=function(p,e){return f(p,e)+HDR(list);};}
addHd(1,[[0,9,"分離と精製"],[9,16,"分離の方法"],[16,24,"ろ過・蒸留"],[24,32,"昇華法・再結晶"],[32,60,"抽出・クロマト"]]);
addHd(2,[[0,10,"ろ過:装置"],[10,19,"ろ過:注ぎ方"],[19,28,"ろ過:足の先"],[28,33,"ろ過:ろ紙"],[33,39,"ろ過:液面"],[39,60,"残渣とろ液"]]);
addHd(3,[[0,8,"ろ過:選択問題"],[8,15,"ア:棒なし"],[15,22,"イ:棒なし"],[22,29,"ウ:先が離れる"],[29,60,"エ:正解"]]);
addHd(4,[[0,11,"蒸留:加熱部"],[11,17,"蒸留:温度計"],[17,27,"蒸留:冷却器"],[27,33,"蒸留:受け"],[33,44,"蒸留:動き"],[44,48,"出題ポイント"],[48,57,"ポイント1:沸騰石"],[57,63,"ポイント2:液量"],[63,71,"ポイント3:温度計"],[71,81,"ポイント4:冷却水"],[81,100,"ポイント5:密栓"]]);
addHd(5,[[0,10,"冷却水の向き"],[10,20,"上から:水の動き"],[20,30,"上から:結果"],[30,40,"下から:水の動き"],[40,47,"下から:結果"],[47,70,"まとめ"]]);
addHd(6,[[0,7,"分留とは"],[7,13,"分留:例"],[13,23,"分留:液体空気"],[23,40,"分留:石油"]]);
addHd(7,[[0,8,"昇華法:装置"],[8,15,"昇華法:準備"],[15,26,"昇華:気体に"],[26,40,"昇華:付着"],[40,60,"砂は残る"]]);
addHd(8,[[0,8,"再結晶とは"],[8,18,"溶解度"],[18,28,"溶解度曲線"],[28,36,"不純物"],[36,43,"冷やす"],[43,60,"ろ過して精製"]]);
addHd(9,[[0,9,"抽出:装置"],[9,16,"水溶液を入れる"],[16,24,"ヘキサンを加える"],[24,37,"手順1:振る"],[37,44,"手順2:静置"],[44,50,"手順3:栓をはずす"],[50,62,"手順4:コック"],[62,90,"手順5:上層"]]);
addHd(10,[[0,8,"クロマトとは"],[8,14,"原点をつける"],[14,22,"溶媒につける"],[22,34,"溶媒が上昇"],[34,44,"吸着の差"],[44,60,"分離できた"]]);
addHd(11,[[0,11,"選択問題(1)"],[11,21,"選択問題(2)"],[21,31,"選択問題(3)"],[31,41,"選択問題(4)"],[41,50,"選択問題(5)"],[50,70,"まとめ"]]);
/* ===== 第2回 補足(図録) ===== */
var SFC="fill:var(--surface);",RB="#CFC7B8";
function ko(d,inner){return '<g class="out" style="--d:'+d+'s">'+inner+'</g>';}
L2.splice(11,0,
/* 11 吸引ろ過 */
{d:66,caps:[[0,"ふつうのろ過では時間がかかるときは、吸引ろ過を行います。装置はブフナー漏斗、吸引瓶、アスピレーターなどでできています。"],[13,"アスピレーターに水を流すとまわりの空気が水といっしょに流れ出ます。そのため、吸引瓶の中の空気が次々と吸い出されます。吸引瓶とアスピレーターの間に安全瓶をつけることもあります。"],[28,"まず、ろ紙を溶媒でぬらして吸引し、ろ紙を漏斗に密着させます。そして、吸引しながら、試料をガラス棒に伝わらせて注ぎます。"],[44,"ろ過が終わったら、沈殿を純水で洗います。"],[50,"吸引ろ過を終えるときは先に吸引瓶からゴム管を外します。そのあとで水を止めます。水を先に止めると水が逆流してしまうからです。"]],
 svg:function(){
  var o="";
  /* ブフナー漏斗 */
  o+=G(.3,'<rect x="105" y="70" width="130" height="55" style="'+KS+';'+SFC+'"/><line x1="108" y1="118" x2="232" y2="118" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:3 3"/><rect x="160" y="125" width="20" height="26" style="'+KS+';'+SFC+'"/>');
  o+=G(3,GW.stopper(170,148,40,32,20));
  /* ろ紙 */
  o+=G(4,'<rect id="rp" x="110" y="112" width="120" height="5" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');
  /* 吸引瓶 */
  o+=G(.8,GW.flaskE(170,300,150,32,150,90,{anim:[34,10,.04,1],lv:.28}));
  /* 安全瓶 */
  o+=G(5,GW.flaskE(385,300,110,28,130,70,{})+GW.stopper(385,160,40,32,16));
  /* アスピレーター・蛇口・流し */
  o+=G(7,'<rect x="560" y="28" width="70" height="20" rx="4" style="'+KS+';'+SFC+'"/><rect x="580" y="48" width="20" height="38" style="'+KS+';'+SFC+'"/><path d="M575 86 L605 86 L605 240 L596 262 L584 262 L575 240 Z" style="'+KS+';'+SFC+'"/><rect x="520" y="300" width="140" height="18" rx="4" style="'+KS+';'+SFC+'"/>');
  /* ゴム管(吸引瓶→安全瓶:外せる) */
  o+=G(6,'<g class="trv" style="--d:50.5s;--dur:1.6s;--mx:0px;--my:-46px">'+tube("M186 190 L372 190",9,RB)+'</g>');
  o+=G(6,tube("M398 190 L575 190",9,RB));
  /* 水の流れ・空気の流れ */
  var w="",a="",i;
  for(i=0;i<7;i++)w+=mvd(590,92,0,206,1.4,13+i*.2,3.4,"#4FA0E0");
  w=ko(56,w);
  for(i=0;i<5;i++)a+=mvd(192,190,168,0,2.2,14+i*.44,3,"#8A8F94")+mvd(402,190,168,0,2.2,14+i*.44,3,"#8A8F94");
  a=ko(50.6,a);
  o+=w+a;
  /* ラベル */
  o+=lab(255,92,"ブフナー漏斗",1,"start")+ldr(236,92,252,90,1.2);
  o+=lab(255,128,"ろ紙",2,"start")+ldr(232,116,252,124,2.2);
  o+=lab(255,262,"吸引瓶",3,"start")+ldr(224,262,252,258,3.2);
  o+=lab(452,262,"安全瓶",4,"start")+ldr(440,260,449,258,4.2);
  o+=lab(275,176,"ゴム管",5,"middle");
  o+=lab(620,170,"アスピレーター",6,"start")+ldr(606,170,617,166,6.2);
  o+=lab(640,34,"水道水",7,"start");
  /* ろ紙をぬらす */
  o+=ko(34,G(28,'<rect x="112" y="108" width="116" height="9" style="fill:#7FB6E8;opacity:.8"/>')+lab(255,152,"溶媒でぬらして密着",28.4,"start"));
  /* 試料を注ぐ */
  var p="";
  p+=G(31,'<line x1="104" y1="34" x2="150" y2="102" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>');
  for(i=0;i<8;i++)p+=mvd(108,40,38,58,1.2,32+i*.7,3.5,"#7FB6E8");
  p+=lab(200,48,"試料をガラス棒に伝わらせて注ぐ",31.4,"start");
  o+=ko(44,p);
  o+=ko(51,G(33,'<rect x="112" y="92" width="116" height="20" style="'+LQ+'"/>'));
  /* 純水で洗う */
  var q="";for(i=0;i<5;i++)q+=mvd(140+i*16,58,0,52,1,44.3+i*.4,3,"#4FA0E0");
  q+=lab(200,48,"純水で沈殿を洗う",44.4,"start");
  o+=ko(49.5,q);
  /* 手順番号 */
  o+=num(1,300,222,51)+num(2,545,44,56.5);
  o+=tt(300,334,"①ゴム管を外す → ②水を止める",52,20,"hv");
  o+=ko(66,"");
  return o;}},
/* 12 ろ紙の折り方・選び方 */
{d:48,caps:[[0,"ろ紙は円形のものを半分に折り、さらに4分の1に折ります。これを円錐状に開いて、漏斗にはめます。"],[14,"ひだ折りろ紙を使うとろ紙の表面積が大きくなるので、ろ過にかかる時間を短縮できます。"],[26,"ろ紙は折ったときに漏斗より一回り小さくなるものを選びます。"],[36,"試料はろ紙の上端から1センチメートル程度の所をこえないように注ぎます。ろ過が終わったら、沈殿を純水で洗います。"]],
 svg:function(){
  var o=cardR(20,44,460,150,.2)+cardR(500,44,280,150,13)+cardR(20,206,760,126,25);
  var S="stroke:var(--ink);stroke-width:2;fill:#fff;stroke-linejoin:round";
  o+=G(1,'<circle cx="80" cy="110" r="34" style="'+S+'"/>')+tt(80,172,"円形のろ紙",1.2,15,"cl");
  o+=arr1(122,110,150,3)+G(4,'<path d="M178 110 A34 34 0 0 1 246 110 Z" style="'+S+'"/>')+tt(212,172,"半分に折る",4.2,15,"cl");
  o+=arr1(262,110,290,6.5)+G(7,'<path d="M330 120 L330 86 A34 34 0 0 1 364 120 Z" style="'+S+'"/>')+tt(338,172,"4分の1に折る",7.2,15,"cl");
  o+=arr1(382,110,404,9)+G(10,'<path d="M424 80 L444 130 L464 80" style="'+S+'"/><ellipse cx="444" cy="80" rx="20" ry="6" style="'+S+'"/>')+tt(444,172,"円錐に開く",10.2,15,"cl");
  /* ひだ折り */
  var pts=[],k;for(k=0;k<24;k++){var r=k%2?30:40,an=k*Math.PI/12;pts.push((640+r*Math.cos(an)).toFixed(1)+","+(120+r*Math.sin(an)).toFixed(1));}
  o+=tt(640,74,"ひだ折りろ紙",13.2,18,"nm")+G(14,'<polygon points="'+pts.join(" ")+'" style="'+S+'"/>');
  o+=tt(640,180,"表面積が大きい → 速い",16,15,"hv");
  /* 漏斗とろ紙 */
  o+=G(25.4,'<polygon points="70,222 250,222 170,300 170,324 150,324 150,300" style="'+KS+';'+SFC+'"/>');
  o+=G(26,'<polygon points="82,232 238,232 158,302" style="fill:#fff;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(36,'<line x1="90" y1="252" x2="230" y2="252" style="stroke:var(--flame);stroke-width:2.5;stroke-dasharray:6 4"/><path d="M262 232 L262 252 M256 238 L262 232 L268 238 M256 246 L262 252 L268 246" style="stroke:var(--ink);stroke-width:2;fill:none"/>');
  o+=lab(290,228,"ろ紙は漏斗より一回り小さく",26.5,"start",17)+lab(290,262,"試料は上端から約1cm下まで",36.4,"start",17)+lab(290,296,"ろ過後は沈殿を純水で洗う",41,"start",17);
  o+=tg("補足",40);
  return o;}},
/* 13 保温漏斗・水浴・油浴 */
{d:50,caps:[[0,"熱いうちにろ過したいときは保温漏斗を使います。保温漏斗は漏斗のまわりに熱い水を入れ、横から加熱できる構造になっています。"],[14,"熱水に溶かした試料を保温漏斗でろ過します。冷めないので漏斗の中で結晶が出てしまうことを防げます。ろ液は冷却して結晶を析出させます。"],[28,"一定の温度で加熱し続けたいときは水浴や油浴を使います。100℃以下なら水を100℃以上なら油を入れます。"],[41,"引火しやすい物質を加熱するときは直火や水浴ではなく、マントルヒーターを使います。"]],
 svg:function(){
  var o=cardR(20,44,290,286,.2)+cardR(325,44,185,286,27)+cardR(525,44,255,286,34);
  /* 保温漏斗 */
  o+=tt(165,76,"保温漏斗",1,20,"nm");
  o+=G(1.5,'<polygon points="50,96 280,96 185,236 185,288 145,288 145,236" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/>');
  o+=G(2.5,'<polygon points="72,100 258,100 172,232 158,232" style="'+SFC+'stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(3,'<rect x="168" y="232" width="0" height="0"/><path d="M280 96 L300 86" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M62 128 L36 190" style="stroke:var(--ink);stroke-width:7;stroke-linecap:round"/>');
  o+=flameIc(34,230,.9,"var(--flame2)",3.5,1);
  o+=lab(220,90,"注水口",4,"start",14)+lab(56,252,"加熱部",5,"start",14);
  o+=lab(262,172,"熱水",6,"start",14)+ldr(258,166,230,160,6.2)+tt(175,122,"試料",14.2,15,"cl");
  /* ろ過 */
  o+=G(14,'<rect x="100" y="104" width="150" height="26" style="'+LQ+';opacity:.8"/>');
  for(var i=0;i<5;i++)o+=mvd(165,232,0,56,1,15+i*.5,3,"#7FB6E8");
  o+=G(14,'<path d="M110 306 L116 322 L184 322 L190 306" style="'+KS+'"/>');
  o+=lvl('<path d="M117 306 L120 321 L180 321 L183 306 Z" style="'+LQ+'"/>',16,12,.05,1);
  o+=lab(200,298,"ろ液",16,"start",14);
  for(i=0;i<5;i++)o+=dotc(132+i*9,316,3.2,"#E8E1D0",26,1);
  o+=lab(222,326,"結晶(冷却)",26,"start",13);
  /* 水浴 */
  o+=tt(417,76,"水浴・油浴",28,20,"nm");
  o+=G(28.2,GW.beaker(417,290,130,160,{lv:.76,nograd:1}));
  o+=G(29,'<circle cx="417" cy="236" r="36" style="'+KS+';fill:#fff"/><path d="M405 202 L405 120 M429 202 L429 120" style="'+KS+'"/><path d="M388 236 A30 30 0 0 0 446 236 Z" style="fill:#F4D9A0;opacity:.9"/>');
  o+=G(30,'<line x1="448" y1="112" x2="448" y2="236" style="stroke:var(--ink);stroke-width:2.5"/><circle cx="448" cy="238" r="4" style="fill:var(--flame);stroke:var(--ink);stroke-width:1"/>');
  o+=lab(458,106,"温度計",30,"start",13);
  o+=flameIc(417,330,.8,"var(--flame2)",30.5,1);
  /* ルール */
  o+=tt(652,76,"加熱のしかた",34,20,"nm");
  var R=[["100℃以下","水浴(水)",35],["100℃以上","油浴(油)",38],["引火性の物質","マントルヒーター",41]];
  R.forEach(function(r,i){var y=100+i*76;o+=cardR(542,y,222,64,r[2]-.4)+tt(653,y+26,r[0],r[2],16,"mut")+tt(653,y+52,r[1],r[2]+.3,r[1].length>8?19:22,"hv");});
  o+=tg("補足",44);
  return o;}},
/* 14 分液漏斗の栓の溝 */
{d:46,caps:[[0,"分液漏斗の上の口には栓がしてあります。栓には溝があり、漏斗の首には小さな空気孔があります。"],[10,"栓の溝を空気孔に合わせると空気が出入りできるようになります。下層の液を流し出すときはこうします。"],[24,"溝と空気孔をずらすとすき間がふさがれ、密閉されます。液を振るときや、静置するときはこうしておきます。"],[37,"溝を合わせないままコックを開くと空気が入らないため、液が流れ出ません。流し出す前に必ず溝を合わせます。"]],
 svg:function(){
  var o=cardR(30,40,360,290,.2)+cardR(410,40,360,290,.2);
  function fun(cx,d,al){
    var s="",liq='<path d="M'+(cx-42)+' 220 L'+(cx+42)+' 220 L'+(cx+57)+' 242 Q'+(cx+62)+' 262 '+(cx+30)+' 292 L'+(cx-30)+' 292 Q'+(cx-62)+' 262 '+(cx-57)+' 242 Z" style="fill:#BFE0F0;opacity:.8"/>';
    s+=G(d,liq+'<path d="M'+(cx-30)+' 100 L'+(cx-30)+' 108 M'+(cx-30)+' 128 L'+(cx-30)+' 176 L'+(cx-62)+' 242 Q'+(cx-70)+' 270 '+(cx-30)+' 296 L'+(cx-8)+' 310" style="'+KS+'"/><path d="M'+(cx+30)+' 100 L'+(cx+30)+' 176 L'+(cx+62)+' 242 Q'+(cx+70)+' 270 '+(cx+30)+' 296 L'+(cx+8)+' 310" style="'+KS+'"/><rect x="'+(cx-9)+'" y="310" width="18" height="14" style="'+KS+';'+SFC+'"/>');
    s+=G(d+1,'<polygon points="'+(cx-40)+',84 '+(cx+40)+',84 '+(cx+36)+',98 '+(cx-36)+',98" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/><polygon points="'+(cx-26)+',98 '+(cx+26)+',98 '+(cx+22)+',140 '+(cx-22)+',140" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/>');
    var gx=al?cx-27:cx+19;
    s+=G(d+2,'<rect x="'+gx+'" y="98" width="8" height="42" style="fill:#fff"/>');
    return s;}
  o+=wrapT(210*.08,10,.92,fun(210,3,true))+wrapT(590*.08,10,.92,fun(590,3,false));
  o+=tt(210,66,"合わせる:空気が出入りできる",10,18,"hv")+tt(590,66,"ずらす:密閉される",24,18,"hv");
  /* ラベル */
  o+=lab(120,112,"栓の溝",3.8,"end",14)+ldr(124,110,186,114,3.9)+lab(120,142,"空気孔",3.5,"end",14)+ldr(124,140,178,128,3.6);
  o+=lab(500,112,"栓の溝",3.8,"end",14)+ldr(504,110,606,114,3.9)+lab(500,142,"空気孔",3.5,"end",14)+ldr(504,140,558,128,3.6);
  /* 空気の出入り(合わせた側のみ) */
  var a="",i;for(i=0;i<4;i++)a+=mvd(162,124,34,0,1.2,11+i*.4,3.2,"#8A8F94")+mvd(186,126,0,34,1.2,11.2+i*.4,3.2,"#8A8F94");
  o+=ko(24,a);
  /* ずらした側:×の印 */
  o+=G(25,'<g transform="translate(560 124)"><line x1="-7" y1="-7" x2="7" y2="7" style="stroke:#C8203F;stroke-width:3.5"/><line x1="-7" y1="7" x2="7" y2="-7" style="stroke:#C8203F;stroke-width:3.5"/></g>');
  o+=ko(46,"")+G(37,'<rect x="60" y="298" width="0" height="0"/>');
  /* 注意 */
  o+=G(37,'<g transform="translate(210 248)"><circle r="16" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/><text y="7" text-anchor="middle" style="font:700 22px var(--sans);fill:#fff">!</text></g>');
  return o;}},
/* 15 沸騰石を入れ忘れたとき */
{d:36,caps:[[0,"蒸留の加熱を始めてから沸騰石を入れ忘れたことに気づいたら、どうすればよいでしょう。"],[8,"熱くなった液体にそのまま沸騰石を入れてはいけません。液が急に沸騰して、吹きこぼれる突沸が起こり、危険です。"],[20,"加熱をいったん止めて、液の温度が十分に下がってから沸騰石を入れます。そのあとでもう一度加熱します。"]],
 svg:function(){
  var o=cardR(30,44,360,286,.2)+cardR(410,44,360,286,.2);
  function fl(cx,d,col){return G(d,GW.flaskE(cx,276,124,16,126,40,{lv:.44}));}
  o+=fl(210,.5,"#BFE0F0")+fl(590,.5,"#BFE0F0");
  o+=G(.5,'<rect x="190" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/><rect x="570" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/>');
  o+=flameIc(210,288,.9,"var(--flame2)",1,1)+tt(210,76,"×  加熱中に入れる",8,20,"nm")+tt(590,76,"○  冷ましてから入れる",20,20,"nm");
  /* 左:加熱したまま石を入れる → 突沸 */
  o+=G(9,'<g class="trv" style="--d:9s;--dur:1.4s;--mx:0px;--my:120px"><circle cx="210" cy="130" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  var b="",i;for(i=0;i<9;i++)b+=mvd(172+i*9,250,(i%3-1)*8,-70-(i%4)*12,.9,11+i*.12,5+(i%3),"#E6F3FA");
  o+=b+G(11,'<text x="210" y="124" text-anchor="middle" style="font:700 26px var(--sans);fill:#C8203F">突沸!</text>');
  o+=ko(20,"");
  /* 右:加熱を止める → 冷めてから石を入れる */
  o+=ko(20,flameIc(590,288,.9,"var(--flame2)",1,1));
  o+=ko(31,G(22,'<text x="590" y="116" text-anchor="middle" class="cl" style="font-size:16px">加熱を止める</text><text x="590" y="136" text-anchor="middle" class="cl" style="font-size:16px">液温が下がるまで待つ</text>'));
  o+=G(27,'<g class="trv" style="--d:27s;--dur:1.2s;--mx:0px;--my:100px"><circle cx="590" cy="150" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=flameIc(590,288,.9,"var(--flame2)",31,1);
  o+=G(31.5,'<text x="590" y="126" text-anchor="middle" class="hv" style="font-size:17px">沸騰石を入れてから</text><text x="590" y="148" text-anchor="middle" class="hv" style="font-size:17px">もう一度加熱する</text>');
  return o;}},
/* 16 薄層クロマトグラフィー */
{d:52,caps:[[0,"ろ紙のかわりにガラス板などにシリカゲルなどの吸着剤を薄く塗ったプレートを使う方法を、薄層クロマトグラフィーといいます。TLCと略します。"],[10,"試料の溶液をプレートの下の方に少しつけて、プレートの下の端を溶媒にひたします。すると、溶媒が上がり、試料の成分が分かれていきます。"],[28,""+FR("試料が動いた距離","溶媒が動いた距離")+"の値を、Rf値といいます。"],[38,"条件が同じなら、Rf値は物質ごとに一定です。そのため、Rf値を使って、物質を確認できます。"]],
 svg:function(){
  var o=G(.3,'<path d="M60 70 L60 300 L300 300 L300 70" style="'+KS+'"/>');
  o+=lvl('<rect x="62" y="272" width="236" height="27" style="'+LQ+'"/>',.6,1,0,1);
  o+=G(1,'<rect x="130" y="50" width="110" height="246" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>');
  /* 溶媒の上昇 */
  o+=lvl('<rect x="132" y="108" width="106" height="164" style="fill:#7FB6E8;opacity:.35"/>',14,12,0,1);
  o+=G(3,'<line x1="130" y1="256" x2="240" y2="256" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>');
  o+=ko(14,dotc(165,256,5,"#2E7D32",8,1)+dotc(205,256,5,"#C8203F",8.2,1));
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-92px"><circle cx="165" cy="256" r="5" style="fill:#2E7D32;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-46px"><circle cx="205" cy="256" r="5" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=lab(310,262,"原点",3.2,"start")+ldr(244,256,306,258,3.4);
  o+=lab(310,296,"溶媒",1,"start");
  o+=lab(310,106,"溶媒の先端",26,"start")+ldr(244,108,306,104,26.2);
  /* 距離の矢印 */
  var dx=(function(x,y1,y2,d,t){return G(d,'<path d="M'+x+' '+y1+' L'+x+' '+y2+' M'+(x-5)+' '+(y1-8)+' L'+x+' '+y1+' L'+(x+5)+' '+(y1-8)+' M'+(x-5)+' '+(y2+8)+' L'+x+' '+y2+' L'+(x+5)+' '+(y2+8)+'" style="stroke:var(--flame);stroke-width:2;fill:none"/>');});
  o+=dx(112,164,256,28.5)+tt(100,214,"a",29,20,"hv","end");
  o+=dx(252,108,256,28.8)+tt(268,190,"b",29,20,"hv","start");
  /* 右の説明 */
  o+=cardR(430,60,340,92,28)+fe12(556,90,"Rf値 =","a","b",30,22,"var(--ink)")+tt(600,124,"a:試料の移動距離  b:溶媒の移動距離",30.4,16,"cl");
  o+=cardR(430,170,340,100,32)+tt(600,200,"例  溶媒 6.0cm 進んだとき",32.4,16,"mut")+tt(600,230,"A 3.6cm → Rf = 0.60",33,20,"nm")+tt(600,258,"B 1.8cm → Rf = 0.30",35,20,"nm");
  o+=G(38,'<rect x="430" y="286" width="340" height="40" rx="10" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="600" y="313" text-anchor="middle" class="hv" style="font-size:17px">条件が同じなら、物質ごとに一定</text>');
  o+=tg("補足",44);
  return o;}},
/* 17 身近な抽出 */
{d:34,caps:[[0,"抽出は身近なところでも使われています。たとえば、紅茶のティーパックです。"],[8,"お湯に茶葉から味や香りの成分が溶け出します。これが抽出です。"],[20,"そして、ティーパックの袋が茶葉をろ過して取り除いています。抽出とろ過がいっしょに行われているのです。"]],
 svg:function(){
  var o=cardR(30,44,740,286,.2)+tt(400,80,"紅茶のティーパック",.5,22,"ttl");
  o+=G(1,'<path d="M270 130 L270 290 Q270 310 290 310 L430 310 Q450 310 450 290 L450 130" style="'+KS+';'+SFC+'"/><path d="M450 160 Q490 160 490 200 Q490 240 446 240" style="'+KS+'"/>');
  o+=G(2,'<rect x="272" y="170" width="176" height="138" style="fill:#BFE0F0;opacity:.85"/>');
  o+=G(8,'<rect x="272" y="170" width="176" height="138" style="fill:#B5651D;opacity:.38"/>');
  o+=G(3,'<path d="M330 120 L330 100 L390 100 L390 120" style="stroke:var(--ink);stroke-width:2;fill:none"/><rect x="330" y="116" width="60" height="70" rx="4" style="fill:#F3EBD8;stroke:var(--ink);stroke-width:2"/>');
  var i;for(i=0;i<6;i++)o+=dotc(340+(i%3)*18,134+Math.floor(i/3)*20,4,"#5C7A2E",3.4,1);
  for(i=0;i<8;i++)o+=mvd(360+(i%4-1.5)*14,190,(i%2?1:-1)*(30+i*5),30+(i%3)*14,2.4,8.5+i*.4,3.4,"#B5651D");
  o+=lab(520,150,"茶葉",4,"start",17)+ldr(396,140,516,146,4.2);
  o+=lab(520,206,"お湯に成分が溶け出す = 抽出",9,"start",17)+ldr(448,215,516,202,9.2);
  o+=lab(520,262,"袋が茶葉をろ過している",20,"start",17)+ldr(392,175,516,258,20.2);
  o+=tg("補足",24);
  return o;}}
);
/*L2FIX2*/
/* (補足の器具の図は削除) */
/*L2FIX2end*/
/* 見出し(吸引ろ過〜)と、まとめの位置 */
addHd2(L2,11,[[0,999,"吸引ろ過"]]);
addHd2(L2,12,[[0,999,"ろ紙の折り方"]]);
addHd2(L2,13,[[0,999,"熱時ろ過"]]);
addHd2(L2,14,[[0,999,"栓の溝と空気孔"]]);
addHd2(L2,15,[[0,999,"沸騰石の入れ忘れ"]]);
addHd2(L2,16,[[0,999,"薄層クロマト(TLC)"]]);
addHd2(L2,17,[[0,999,"身近な抽出"]]);
/*L2FIX3*/
/* ===== 第2回 補足: 溶解度と結晶の析出量(補足は溶解度だけ) と 挑戦問題 ===== */
function spXtal(x,y,k,s){s=s||1;var r=(k*47)%60-30;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><polygon points="-5,2 -2,-5 5,-3 6,3 0,5" style="fill:#fff;stroke:#7B8A92;stroke-width:1.2;stroke-linejoin:round"/><line x1="-2" y1="-4" x2="0" y2="3" style="stroke:#C8D3D8;stroke-width:.9"/></g>';}
function spBar(x,y,w,h,fill,txt,d,dash){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:'+fill+';stroke:var(--ink);stroke-width:1.6'+(dash?';stroke-dasharray:4 3':'')+'"/>')+(txt?tt(x+w/2,y+h/2+5,txt,d+.2,14,"nm"):'');}
function spPt(x,y,d,col){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="5.5" style="fill:'+col+';stroke:var(--ink);stroke-width:1.5"/>');}
var KW=function(t){return '<b class="ckw">'+t+'</b>';};
function EQ(x,cy,t,sz,col,parts){var o="";parts.forEach(function(q){if(typeof q==="string"){o+=tc12(x,cy+sz*.35,q,t,sz,col,"start");x+=wl12(q,sz)+5;}else{var W=Math.max(wl12(q[0],sz),wl12(q[1],sz))+8;o+=fr12(x+W/2,cy,q[0],q[1],t,sz,col);x+=W+5;}});return o;}
var HAT='<defs><pattern id="spHt" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><line x1="0" y1="0" x2="0" y2="6" style="stroke:#C8203F;stroke-width:1.8;opacity:.75"/></pattern></defs>';
/* 精巧なビーカー(縁の楕円・厚い底・目盛と数字・注ぎ口・ガラスの反射)。o.lv=液の高さ(0〜1) o.liq=液の色 */
function spBkL(cx,by,w,h,lv,col){var l=cx-w/2,r=cx+w/2,hw=w/2,ry=Math.max(5,w*.045),ly=by-h*lv;
  return '<path d="M'+(l+2)+' '+ly+' L'+(l+2)+' '+by+' A'+(hw-2)+' '+ry+' 0 0 0 '+(r-2)+' '+by+' L'+(r-2)+' '+ly+' Z" style="fill:'+col+';fill-opacity:.9;stroke:none"/>'
   +'<ellipse cx="'+cx+'" cy="'+ly+'" rx="'+(hw-2)+'" ry="'+(ry-.5)+'" style="fill:#fff;fill-opacity:.45;stroke:'+col+';stroke-width:1"/>'
   +'<rect x="'+(l+9)+'" y="'+(ly+5)+'" width="4" height="'+Math.max(4,by-ly-16)+'" rx="2" style="fill:#fff;fill-opacity:.35"/>';}
function spBk(cx,by,w,h,o){o=o||{};var l=cx-w/2,r=cx+w/2,hw=w/2,t=by-h,ry=Math.max(5,w*.045),s='';
  s+='<ellipse cx="'+cx+'" cy="'+t+'" rx="'+hw+'" ry="'+ry+'" style="fill:#E6F1F6;fill-opacity:.45;stroke:var(--ink);stroke-width:1.6"/>';
  if(o.lv)s+=(o.liqRaw?o.liqRaw:spBkL(cx,by,w,h,o.lv,o.liq||"#BFE0F0"));
  s+=(o.inner||'');
  var body='M'+l+' '+t+' L'+l+' '+by+' A'+hw+' '+ry+' 0 0 0 '+r+' '+by+' L'+r+' '+t;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.16;stroke:none"/>';
  s+='<path d="M'+(l+3.5)+' '+(by-2.5)+' A'+(hw-3.5)+' '+(ry-.8)+' 0 0 0 '+(r-3.5)+' '+(by-2.5)+'" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-opacity:.4"/>';
  s+='<path d="'+body+'" style="fill:none;stroke:var(--ink);stroke-width:2.3;stroke-linejoin:round"/>';
  s+='<path d="M'+l+' '+t+' A'+hw+' '+ry+' 0 0 0 '+r+' '+t+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>';
  s+='<path d="M'+(l+1.5)+' '+(t+3.4)+' A'+(hw-1.5)+' '+(ry-.6)+' 0 0 0 '+(r-1.5)+' '+(t+3.4)+'" style="fill:none;stroke:var(--ink);stroke-width:1;stroke-opacity:.35"/>';
  s+='<path d="M'+(l-1)+' '+(t-1)+' Q'+(l-8)+' '+(t-2)+' '+(l-11)+' '+(t-7)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>';
  if(!o.nograd){var gl=o.grad||["100","200","300"];gl.forEach(function(g,i){var yy=by-h*(i+1)/(gl.length+1);s+='<path d="M'+(r-2)+' '+yy+' L'+(r-(i%2?10:15))+' '+yy+'" style="stroke:var(--ink);stroke-width:1.3;opacity:.7"/>';if(w>=100)s+='<text x="'+(r-19)+'" y="'+(yy+3.4)+'" text-anchor="end" style="font:600 9px var(--sans);fill:var(--ink);opacity:.62">'+g+'</text>';});}
  s+='<rect x="'+(l+5)+'" y="'+(t+8)+'" width="'+Math.max(4,w*.05)+'" height="'+(h-22)+'" rx="3" style="fill:#fff;fill-opacity:.55"/>';
  s+='<rect x="'+(r-9)+'" y="'+(t+14)+'" width="2.6" height="'+(h-34)+'" rx="1.3" style="fill:#fff;fill-opacity:.4"/>';
  return s;}
function spChip(x,y,w,txt,d,col){return G(d,'<rect x="'+x+'" y="'+(y-16)+'" width="'+w+'" height="24" rx="12" style="fill:'+col+';stroke:none"/><text x="'+(x+w/2)+'" y="'+(y+1)+'" text-anchor="middle" style="font:700 14px var(--sans);fill:#fff">'+txt+'</text>');}
function spBlX(x,y,k,s){s=s||1;var r=(k*53)%70-35;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><polygon points="-7,2 -3,-7 7,-4 8,3 0,7" style="fill:#3F86D6;stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round"/><line x1="-3" y1="-6" x2="1" y2="4" style="stroke:#BBD8F4;stroke-width:1.2"/></g>';}
var SOLS=[
/* 0 タイトル */
{d:10,caps:[[0,"ここは発展・補足です。再結晶で使った溶解度を、くわしく見ていきます。溶解度の意味、溶解度曲線の読み方、飽和水溶液の濃さ、そして結晶がどれだけ出るかの計算を学びます。"]],svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">溶解度 ・ 溶解度曲線 ・ 結晶の析出量</text>');}},
/* 1 溶解度とは: 溶解平衡 */
{d:50,caps:[[0,"物質が水に溶ける量には、限りがあります。溶けきれなくなった状態を"+KW("飽和")+"といい、その水溶液を"+KW("飽和水溶液")+"といいます。"],[11,"粒子の動きで見てみます。固体の表面では、粒子が溶け出すことと、溶けた粒子が固体にもどることが、同時に起こっています。"],[22,"飽和水溶液では、溶け出す粒子の数と、もどる粒子の数が等しくなります。"],[34,"だから見かけ上、溶けている量は変わりません。この状態を"+KW("溶解平衡")+"といいます。"],[42,"水100 gに溶ける物質の最大の質量を、"+KW("溶解度")+"といいます。温度が決まれば、物質ごとに決まった値です。"]],
 svg:function(){
  var o=SPD,k,i,P=12.2,R=6,CX=216,BY=299;
  o+=cardR(20,44,392,286,.3)+tt(216,70,"飽和水溶液の粒子のようす(拡大)",.5,15,"hv");
  o+=G(1,GW.beaker(216,308,300,204,{lv:.84,liq:"#CFE6F4"}));
  var HL=[[3,11],[2,12]],S=[[6,1],[6,7],[6,4],[5,0],[6,2],[6,6],[5,9],[6,5],[4,0],[6,3],[6,0],[6,8],[4,10],[3,0]],TC=[12,16,20,24,28,32,36,40];
  var pos=function(k,i){return [CX+(i-(14-k)/2)*P,BY-k*10.56];};
  var circ=function(p){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+R+'" style="fill:#E8782A;stroke:var(--ink);stroke-width:.9"/>';};
  var td=function(p,dx,dy,d){return '<g class="trv" style="--d:'+d+'s;--dur:3s;--mx:'+dx+'px;--my:'+dy+'px">'+circ(p)+'</g>';};
  var slot={};
  S.forEach(function(q,j){slot[q]={ds:TC[Math.floor(j/2)],rt:TC[Math.floor(j/2)+1]};});
  HL.forEach(function(q,j){slot[q]={ds:null,rt:TC[0]};});
  var cr='';
  for(k=0;k<7;k++)for(i=0;i<15-k;i++){var sl=slot[[k,i]];if(!sl)cr+=circ(pos(k,i));else if(sl.ds!==null)cr+=ko(sl.ds,circ(pos(k,i)));}
  o+=G(1.5,cr);
  var n=0;
  for(var key in slot){var kk=key.split(",").map(Number),sl2=slot[key],p=pos(kk[0],kk[1]),sg=(n++%2?1:-1);
    if(sl2.ds!==null)o+=ko(sl2.ds+2.3,td(p,8*sg,-46,sl2.ds));
    o+=G(sl2.rt,ko(sl2.rt+3,td([p[0]-8*sg,p[1]-46],8*sg,46,sl2.rt)));
    o+=G(sl2.rt+3,circ(p));}
  o+=G(12,'<text x="74" y="226" class="cl" style="font-size:14px;fill:#C8203F;font-weight:700">↑ 溶ける</text><text x="74" y="250" class="cl" style="font-size:14px;fill:#1F6FD0;font-weight:700">↓ もどる</text>');
  o+=tt(300,232,"固体",1.8,13,"cl","start");
  o+=cardR(430,44,350,286,.3);
  o+=tt(605,76,"飽和水溶液",.3,16,"hv")+tt(605,100,"溶けきれなくなった水溶液",.3,14,"cl");
  o+=G(34,'<path d="M462 124 L748 124" style="stroke:var(--line);stroke-width:1.4"/><rect x="462" y="140" width="286" height="58" rx="12" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="605" y="166" text-anchor="middle" class="hv" style="font-size:17px">溶ける数 = もどる数</text><text x="605" y="188" text-anchor="middle" class="cl" style="font-size:14px">→ 溶解平衡</text>');
  o+=tt(605,238,"溶解度",42,18,"hv")+tt(605,262,"水 100 g に溶ける物質の最大の質量",42.2,13,"cl")+tt(605,286,"温度が決まれば、物質ごとに決まった値",42.4,13,"cl");
  o+=tg("補足",1);
  return o;}},
/* 2 溶解度曲線 */
{d:62,caps:[[0,"溶解度を温度ごとに表したグラフを、"+KW("溶解度曲線")+"といいます。硝酸カリウムの曲線です。固体の溶解度は、ふつう温度が高いほど大きくなります。"],[12,"60℃の曲線の高さは110です。これは、"+KW("水100 g")+"に110 gまで溶ける、という意味です。"],[26,"この高さを、そのまま20℃のところまで、横にずらします。"],[36,"20℃の曲線の高さは32です。"+KW("曲線をこえた部分")+"は溶けきれず、結晶になって出てきます。"],[48,"結晶の量は、110 − 32 = 78 g です。"],[54,"曲線上の点は、ちょうど飽和した状態です。曲線より下は、まだ溶ける"+KW("不飽和")+"です。"]],
 svg:function(){
  var o=SPD+HAT,i,OX=96,OY=290,kx=4.4,ky=1.3,X=function(t){return OX+t*kx;},Y=function(v){return OY-v*ky;};
  o+=cardR(20,40,760,296,.3);
  for(i=0;i<=4;i++){o+='<line x1="'+X(i*20)+'" y1="'+(OY)+'" x2="'+X(i*20)+'" y2="'+(OY-176)+'" style="stroke:var(--line);stroke-width:1;stroke-dasharray:3 4"/>'+tt(X(i*20),OY+20,String(i*20),.4,13,"mut");}
  for(i=0;i<=3;i++){o+='<line x1="'+OX+'" y1="'+Y(i*50)+'" x2="'+X(80)+'" y2="'+Y(i*50)+'" style="stroke:var(--line);stroke-width:1;stroke-dasharray:3 4"/>'+tt(OX-8,Y(i*50)+5,String(i*50),.4,13,"mut","end");}
  o+='<g class="fadein" style="--d:.3s"><line x1="'+OX+'" y1="'+OY+'" x2="'+OX+'" y2="'+(OY-186)+'" style="stroke:var(--ink);stroke-width:2.4"/><line x1="'+OX+'" y1="'+OY+'" x2="'+(X(80)+14)+'" y2="'+OY+'" style="stroke:var(--ink);stroke-width:2.4"/></g>';
  o+=G(.4,'<text x="'+(OX+4)+'" y="'+(OY-190)+'" class="mut" style="font-size:13px">溶解度 [g/<tspan style="fill:#1F6FD0;font-weight:700">水100 g</tspan>]</text>')+tt(X(40),OY+40,"温度[℃]",.4,13,"mut");
  var K=[[0,13],[10,21],[20,32],[30,46],[40,64],[50,85],[60,110],[70,138],[80,169]],pth="";
  K.forEach(function(p,k){pth+=(k?' L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);});
  o+='<path class="draw" pathLength="1" d="'+pth+'" style="--d:1.5s;--dur:5s;stroke:#E8782A;stroke-width:3.6;fill:none;stroke-linejoin:round;stroke-linecap:round"/>'+tt(X(80)+8,Y(169)+4,"KNO₃",6.5,15,"nm","start");
  var x60=X(60),x20=X(20),top=Y(110),bw=18,bh=OY-top;
  o+=G(13,'<line x1="'+OX+'" y1="'+top+'" x2="'+x60+'" y2="'+top+'" style="stroke:var(--flame);stroke-width:1.8;stroke-dasharray:5 4"/>')+tt(OX+30,top-6,"110",13.4,15,"hv");
  o+=ko(27,G(13.4,'<text x="250" y="'+(top-6)+'" text-anchor="middle" style="font:700 15px var(--sans);fill:#1F6FD0">水100 g に溶ける質量</text>'));
  o+=G(27,'<rect x="'+(x60-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+bh+'" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3"/>');
  o+=G(13,'<g class="trv" style="--d:27s;--dur:6s;--mx:'+(x20-x60)+'px;--my:0px"><rect x="'+(x60-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+bh+'" style="fill:#F2B66B;stroke:var(--ink);stroke-width:1.8"/></g>');
  o+=spPt(x60,top,13.4,"#E8782A");
  o+=G(34,'<line x1="'+OX+'" y1="'+Y(32)+'" x2="'+x20+'" y2="'+Y(32)+'" style="stroke:var(--flame);stroke-width:1.8;stroke-dasharray:5 4"/>')+tt(OX+30,Y(32)-6,"32",34.4,15,"hv");
  o+=G(37,'<rect x="'+(x20-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+(Y(32)-top)+'" style="fill:url(#spHt);stroke:#C8203F;stroke-width:2;stroke-dasharray:4 3"/>')+tt(x20,top-10,"結晶 78 g",48,16,"hv")+spPt(x20,Y(32),37.2,"#E8782A");
  o+=cardR(530,56,236,220,.5)+tt(648,84,"固体の溶解度",.8,16,"hv")+tt(648,116,"温度が高い → 大きい",1,15,"nm");
  o+=G(54,'<path d="M552 136 L744 136" style="stroke:var(--line);stroke-width:1.4"/>')+tt(648,166,"曲線上 = 飽和",54.4,15,"nm")+tt(648,196,"曲線の下 = 不飽和",55.2,15,"nm")+tt(648,226,"曲線をこえた分 = 結晶",56,15,"hv");
  o+=tg("補足",13);
  return o;}},
/* 3 飽和水溶液の濃さ */
{d:50,caps:[[0,"溶解度の値から、飽和水溶液の濃さを求められます。60℃の硝酸カリウムの飽和水溶液で考えます。"],[10,"ビーカーの中の水は100 g、溶けている硝酸カリウムは110 gです。あわせた溶液の質量は、210 gです。"],[22,KW("質量パーセント濃度")+"は、溶液の質量のうち、溶質の質量が何%かを表します。"+FR("溶質の質量","溶液の質量")+" × 100 で求めます。"],[34,"溶液210 gのうち、溶質は110 gです。よって "+FR("110","210")+" × 100 ≒ "+KW("52 %")+" です。"],[42,"水100 gだけを分母にしてはいけません。溶液の質量には、"+KW("溶質の質量もふくまれます")+"。"]],
 svg:function(){
  var o=SPD,i,R=lcg(5);
  o+=cardR(20,44,400,286,.3)+tt(220,70,"60℃ の KNO₃ 飽和水溶液",.5,16,"hv");
  o+=G(1,GW.beaker(220,208,170,112,{lv:.8,liq:"#CFE6F4"}));
  for(i=0;i<36;i++){o+=bncG(139,124,301,205,3.4,2+i*.1,14+(i*7)%11,13+(i*5)%12,139+R()*160,124+R()*75,'<circle r="3.4" style="fill:#E8782A;stroke:var(--ink);stroke-width:.7"/>');}
  o+=tt(124,243,"水の質量",10.4,14,"nm","end")+spBar(134,228,100,22,"#BFE0F0","100 g",10.4);
  o+=tt(124,273,"溶質の質量",13,14,"nm","end")+spBar(134,258,110,22,"#F2B66B","110 g",13);
  o+=tt(124,303,"溶液の質量",17,14,"nm","end")+spBar(134,288,100,22,"#BFE0F0","100 g",17)+spBar(234,288,110,22,"#F2B66B","110 g",17.2)+tt(352,304,"= 210 g",18,15,"hv","start");
  o+=cardR(436,44,344,286,.3)+tt(608,74,"質量パーセント濃度",22,16,"hv");
  o+=EQ(456,126,22.4,15,"var(--ink)",["濃度[%] =",["溶質の質量","溶液の質量"],"× 100"]);
  o+=EQ(456,204,34,20,"var(--ink)",["=",["110","210"]])+tt(540,210,"× 100 ≒ 52 %",34.4,20,"hv","start");
  o+=G(42,'<rect x="456" y="262" width="304" height="40" rx="10" style="fill:var(--surface);stroke:#C8203F;stroke-width:2"/><text x="608" y="287" text-anchor="middle" class="hv" style="font-size:14px;fill:#C8203F">× 分母を水の質量 100 g だけにしない</text>');
  o+=tg("補足",20);
  return o;}},
/* 4 冷却による析出量 */
{d:108,caps:[[0,"溶解度の値を使うと、冷やしたときに出てくる結晶の量を計算できます。例は硝酸カリウムです。"],[8,"溶解度は、60℃で110、20℃で32です。どちらも、水100 gに溶ける質量です。"],[17,"60℃の飽和水溶液420 gを、20℃まで冷やします。まず、60℃の水溶液に、溶質がどれだけ溶けているかを求めます。"],[28,"60℃の溶解度は、水100 gに溶質110 gです。このとき、溶液は 100 + 110 = 210 g です。これが"+KW("基準")+"です。"],[39,"飽和水溶液どうしを比べるので、"+KW("溶液にしめる溶質の割合は同じ")+"になります。"],[49,"基準では、溶液210 gに溶質110 gが溶けています。現状の溶液は420 gです。ここに溶けている溶質を x g とします。"],[60,"溶質の割合を比べると、 "+FR("110","210")+" = "+FR("x","420")+" という式になります。"],[68,"これを解くと、x = "+KW("220 g")+" です。水は 420 − 220 = 200 g です。"],[77,"次に、20℃まで冷やします。20℃の溶解度は、水100 gに溶質32 gです。これが新しい基準です。"],[86,"ここまでは、溶液にしめる溶質の割合で比べました。飽和どうしなので、"+KW("水に溶ける量")+"で比べることもできます。20℃では、こちらを使います。"],[94,"溶ける量を y g とすると、 "+FR("32","100")+" = "+FR("y","200")+" より、y = 64 g です。"+KW("水の量が2倍なので、溶ける量も2倍")+"です。"],[103,"溶けきれない分が結晶です。220 − 64 = "+KW("156 g")+" です。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,360,98,1)+tt(200,72,"硝酸カリウム KNO₃ の溶解度  [g/水100 g]",1.4,15,"hv");
  o+=G(8,'<line x1="40" y1="82" x2="360" y2="82" style="stroke:var(--line);stroke-width:1.4"/><line x1="200" y1="82" x2="200" y2="134" style="stroke:var(--line);stroke-width:1.4"/>');
  o+=tt(120,104,"60℃",8.2,17,"nm")+tt(280,104,"20℃",8.4,17,"nm")+tt(120,130,"110",8.6,22,"hv")+tt(280,130,"32",8.8,22,"hv");
  o+=ko(77,G(28,'<rect x="80" y="88" width="80" height="48" rx="9" style="fill:none;stroke:#E8651A;stroke-width:3"/>'));
  o+=G(77,'<rect x="240" y="88" width="80" height="48" rx="9" style="fill:none;stroke:#E8651A;stroke-width:3"/>');
  o+=G(17,spBk(110,318,110,126,{lv:.78,liq:"#F8D9AE"}))+tt(110,158,"60℃",17.2,18,"hv")+tt(110,177,"飽和水溶液 420 g",17.4,15,"cl");
  o+=G(77,'<path d="M178 250 L230 250 M222 242 L230 250 L222 258" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/>')+tt(204,236,"冷やす",77.4,15,"cl");
  var c2="";for(i=0;i<10;i++)c2+=G(99+i*.15,spXtal(266+(i*17)%80,308-((i*7)%3)*5,i+1));
  o+=G(77.6,spBk(300,318,110,126,{lv:.78,liq:"#FBEBD3"}))+c2+tt(300,158,"20℃",78,18,"hv")+tt(300,177,"結晶が出る",99.4,15,"cl");
  o+=cardR(400,44,380,286,1);
  /* A: 60℃ 溶質の割合で比べる */
  var A=ko(28,tt(590,66,"60℃ の飽和水溶液 420 g に溶けている量は?",17.2,15,"hv"))+tt(590,66,"60℃ の溶解度が基準",28.2,15,"hv");
  A+=tt(472,95,"基準 210 g",28.6,13,"cl","end")+spBar(478,80,60,20,"#BFE0F0","水 100",28.8)+spBar(538,80,66,20,"#F2B66B","溶質 110",29);
  A+=tt(472,121,"現状 420 g",49.4,13,"cl","end")+ko(67.8,spBar(478,106,252,20,"#EEF2F4","溶液 420 g",49.6));
  A+=spBar(478,106,120,20,"#BFE0F0","水 200",68)+spBar(598,106,132,20,"#F2B66B","溶質 220",68.2);
  A+=spChip(430,152,196,"溶質の割合で比べる",39,"#E8651A");
  A+=tt(430,180,"飽和どうし → 溶質の割合は同じ",40,14,"hv","start");
  A+=EQ(430,214,60,17,"var(--ink)",["溶質の割合",["110","210"],"=",["x","420"]]);
  A+=tt(430,262,"x = 220 g",68.4,19,"hv","start")+tt(560,262,"水 = 420 − 220 = 200 g",69.6,15,"nm","start");
  o+=ko(76.4,A);
  /* B: 20℃ 水に溶ける量で比べる */
  var B=tt(590,66,"60℃: 溶質 220 g ・ 水 200 g",77.6,15,"nm");
  B+=tt(590,98,"20℃ の溶解度が基準",78.2,15,"hv");
  B+=tt(472,125,"基準",78.6,13,"cl","end")+spBar(478,110,60,20,"#BFE0F0","水 100",78.8)+spBar(538,110,19,20,"#F2B66B","",79)+tt(566,125,"溶質 32",79.4,13,"cl","start");
  B+=spChip(430,176,184,"水に溶ける量で比べる",86,"#1F6FD0");
  B+=tt(430,204,"飽和どうし → 水の量の比 = 溶ける量の比",87,14,"hv","start");
  B+=EQ(430,240,94,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","200"]]);
  B+=tt(430,278,"y = 64 g",98,19,"hv","start")+tt(530,278,"水の量が2倍 → 溶ける量も2倍",98.6,14,"cl","start");
  B+=tt(590,314,"結晶 = 220 − 64 = 156 g",103.6,20,"hv");
  o+=B;
  o+=tg("補足",12);
  return o;}},
/* 5 蒸発(続き): 60℃で水が50 g蒸発したとして、そのあと冷却 */
{d:98,caps:[[0,"さっきの問題の続きです。60℃の飽和水溶液420 gには、水が200 g、溶質が220 g入っています。"],[10,"ここから、水が50 g蒸発したとします。"],[19,"水が減ると、溶けていられなくなった溶質が、結晶になって出てきます。この量を求めます。"],[28,"60℃の飽和水溶液どうしを比べます。基準は、水100 gに溶質110 gです。"+KW("水に溶ける量")+"で比べます。"],[38,"水が50 g減ったので、溶けていられなくなる量を x g とします。 "+FR("110","100")+" = "+FR("x","50")+" です。"],[47,"これを解くと、x = "+KW("55 g")+" です。この55 gが、結晶になります。"],[55,"蒸発後の溶液は、水が 200 − 50 = 150 g、溶質が 220 − 55 = 165 g です。"],[63,"次に、この溶液を20℃に冷やします。20℃の基準は、水100 gに溶質32 gです。現状の水は150 gです。"],[72,"水に溶ける量で比べます。 "+FR("32","100")+" = "+FR("y","150")+" より、20℃で溶けていられるのは y = "+KW("48 g")+" です。"],[82,"溶質165 gのうち、48 gが溶けているので、冷却で出る結晶は 165 − 48 = "+KW("117 g")+" です。"],[90,"結晶は、蒸発で55 g、冷却で117 gです。合計は 55 + 117 = "+KW("172 g")+" です。"]],
 svg:function(){
  var o=SPD,i,BX=180,BY=318,BW=140,BH=150;
  o+=cardR(20,44,320,286,1)+ko(63,tt(180,72,"60℃ 飽和水溶液 420 g",1,15,"hv"))+tt(180,72,"20℃ に冷やす",63.4,15,"hv");
  o+=ko(63,tt(180,92,"(水 200 g ・ 溶質 220 g)",1.4,13,"cl"));
  /* ビーカー: 液は10〜18秒で 水50 g 分だけ減る(4分の1) */
  var liq=lvl(spBkL(BX,BY,BW,BH,.78,"#F8D9AE"),10,8,1,.75);
  var cold=G(63,spBkL(BX,BY,BW,BH,.78*.75,"#FBEBD3"));
  o+=G(.5,spBk(BX,BY,BW,BH,{lv:1,liqRaw:ko(63,liq)+cold}));
  var v="";for(i=0;i<6;i++)v+=mvd(BX-48+i*19,BY-BH*.78-4,(i%2?6:-6),-52,2.6,10+i*.8,3.2,"#C9D8E0");
  o+=ko(19,v)+ko(19,tt(BX+BW/2+16,BY-BH*.78-26,"水が蒸発",10.4,14,"cl","start"));
  for(i=0;i<6;i++)o+=G(20+i*.5,spXtal(BX-44+(i*19)%88,BY-9-((i*5)%3)*5,i+1));
  for(i=0;i<12;i++)o+=G(75+i*.8,spXtal(BX-50+(i*23)%100,BY-12-((i*7)%4)*5,i+9));
  o+=G(23,tt(BX+BW/2+14,BY-24,"結晶",23.4,15,"cl","start"));
  o+=cardR(360,44,420,286,1);
  /* 蒸発のとき(10〜54秒) */
  var A=tt(570,68,"① 60℃ のまま 水 50 g が蒸発",10.4,15,"hv");
  A+=tt(472,98,"基準",28.4,13,"cl","end")+spBar(478,83,60,20,"#BFE0F0","水 100",28.6)+spBar(538,83,66,20,"#F2B66B","溶質 110",28.8);
  A+=spChip(396,138,220,"水に溶ける量で比べる",34,"#1F6FD0");
  A+=EQ(396,184,38,17,"var(--ink)",["溶ける量",["110","100"],"=",["x","50"]]);
  A+=tt(396,226,"x = 55 g(結晶)",47,19,"hv","start");
  o+=ko(54.4,A);
  var Bt=tt(570,68,"蒸発後:",55,15,"hv");
  o+=Bt+tt(396,98,"水 200 − 50 = 150 g",55.4,16,"nm","start")+tt(396,124,"溶質 220 − 55 = 165 g",56.6,16,"nm","start")+tt(640,98,"結晶 55 g",57.4,16,"hv","start");
  var C=spChip(396,162,330,"② 20℃ に冷やす(基準: 水100 gに32 g)",63.6,"#1F6FD0");
  C+=EQ(396,208,72,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","150"]]);
  C+=tt(396,244,"y = 48 g",78,19,"hv","start");
  C+=tt(396,276,"結晶 = 165 − 48 = 117 g",83,17,"hv","start");
  C+=tt(396,312,"合計 = 55 + 117 = 172 g",90.6,19,"hv","start");
  o+=C;
  o+=tg("補足",11);
  return o;}},
/* 6 水和物: 問題の説明(リアルな状況) */
{d:56,caps:[[0,"次に、結晶が水和物の場合です。"],[6,"60℃の硫酸銅(Ⅱ)の飽和水溶液が、280 gあります。青い水溶液です。"],[16,"この水溶液の入ったビーカーを、氷水に入れて、20℃まで冷やします。"],[28,"すると、溶けきれなくなった青い結晶が出てきます。この結晶は、CuSO<sub>4</sub>・5H<sub>2</sub>O という水和物です。"],[39,"問題です。析出する CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶は、何gでしょうか。"],[47,"溶解度は、無水物 CuSO<sub>4</sub> で、60℃が40、20℃が20です。式量は、CuSO<sub>4</sub> が160、H<sub>2</sub>O が18です。"]],
 svg:function(){
  var o=SPD,i,BL="#5FA9E6",CX=220,B0=262,BH=140,BW=132;
  o+=cardR(20,44,400,286,1)+tt(220,70,"硫酸銅(Ⅱ)の飽和水溶液を冷やす",1,15,"hv");
  var beaker=spBk(CX,B0,BW,BH,{lv:.8,liq:BL,grad:["100","200","300"]});
  o+='<g class="trv" style="--d:17s;--dur:3s;--mx:0px;--my:34px">'+G(.5,beaker)+'</g>';
  o+=G(16,'<path d="M86 220 L86 306 Q86 320 100 320 L340 320 Q354 320 354 306 L354 220 Z" style="fill:#CFE8F6;fill-opacity:.55;stroke:none"/><rect x="88" y="236" width="264" height="82" style="fill:#9CCDEB;fill-opacity:.35"/><path d="M86 220 L86 306 Q86 320 100 320 L340 320 Q354 320 354 306 L354 220" style="fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><ellipse cx="220" cy="220" rx="134" ry="5" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><rect x="94" y="226" width="5" height="78" rx="2.5" style="fill:#fff;opacity:.55"/>');
  [[112,246,-14],[150,252,10],[300,248,16],[330,254,-8],[128,282,24],[316,286,-20],[96,262,6]].forEach(function(c,k){o+=G(16.4+k*.25,'<g transform="translate('+c[0]+' '+c[1]+') rotate('+c[2]+')"><rect x="-13" y="-12" width="26" height="24" rx="5" style="fill:#F0F9FE;fill-opacity:.9;stroke:#8FB8D8;stroke-width:1.6"/><path d="M-8 -6 L-2 -9" style="stroke:#fff;stroke-width:2.6;stroke-linecap:round"/></g>');});
  o+=lab(104,212,"氷水",16.6,"start",14);
  for(i=0;i<14;i++){o+=G(30+i*.5,spBlX(178+(i*17)%80,293-((i*5)%3)*6,i+1));}
  o+=G(1,'<rect x="372" y="86" width="10" height="150" rx="5" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="10" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="7" style="fill:#D8453A"/>');
  o+=G(1,lvl('<rect x="374.5" y="100" width="5" height="144" rx="2.5" style="fill:#D8453A"/>',20,10,1,.1667));
  [[100,"60"],[160,"40"],[220,"20"]].forEach(function(t){o+=G(1,'<line x1="384" y1="'+t[0]+'" x2="392" y2="'+t[0]+'" style="stroke:var(--ink);stroke-width:1.4"/>')+tt(398,t[0]+4,t[1],1,12,"cl","start");});
  o+=ko(28,tt(377,76,"60℃",6,15,"hv"))+G(28,tt(377,76,"20℃",28,15,"hv"));
  o+=cardR(436,44,344,286,1)+tt(608,72,"問題",1,18,"hv");
  o+=G(6,'<text x="456" y="112" style="font:700 15px var(--sans);fill:var(--ink)">60℃ の飽和水溶液 280 g</text>');
  o+=G(16,'<text x="456" y="142" style="font:700 15px var(--sans);fill:var(--ink)">20℃ まで冷却する</text>');
  o+=G(39,'<text x="456" y="182" style="font:700 15px var(--sans);fill:#C8203F">析出する CuSO₄・5H₂O は何 g か</text>');
  o+=G(47,'<path d="M456 200 L760 200" style="stroke:var(--line);stroke-width:1.4"/><text x="456" y="226" style="font:500 14px var(--sans);fill:var(--muted)">CuSO₄(無水物)の溶解度  [g/水100 g]</text><text x="456" y="256" style="font:700 15px var(--sans);fill:var(--ink)">60℃ : 40       20℃ : 20</text>');
  o+=G(51,'<text x="456" y="288" style="font:500 14px var(--sans);fill:var(--muted)">式量: CuSO₄ = 160    H₂O = 18</text>');
  o+=tg("補足",1);
  return o;}},
/* 7 水和物とは */
{d:32,caps:[[0,"この問題を解くために、結晶 CuSO<sub>4</sub>・5H<sub>2</sub>O の中身を確認します。"+KW("水和物")+"は、結晶の中に水が入っています。CuSO<sub>4</sub> の1組に、水5個がついています。"],[12,"式量は、CuSO<sub>4</sub> が160、5H<sub>2</sub>O が90で、合わせて250です。結晶250 gのうち、CuSO<sub>4</sub> が160 g、水が90 gです。"],[22,"だから、"+KW("結晶に含まれる水の質量")+"が分かれば、CuSO<sub>4</sub> の質量は 水 × "+FR("160","90")+"、結晶全体は 水 × "+FR("250","90")+" とすぐに求められます。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,360,286,.3)+tt(200,72,"CuSO₄・5H₂O の組成(1組)",.5,16,"hv");
  o+=G(2,'<circle cx="150" cy="146" r="28" style="fill:#B87333;stroke:var(--ink);stroke-width:2"/><text x="150" y="152" text-anchor="middle" style="font:700 16px var(--sans);fill:#fff">Cu²⁺</text><rect x="190" y="118" width="58" height="56" rx="10" style="fill:#F2D45C;stroke:var(--ink);stroke-width:2"/><text x="219" y="152" text-anchor="middle" style="font:700 15px var(--sans);fill:var(--ink)">SO₄²⁻</text>');
  o+=tt(200,206,"CuSO₄ 1組",2.4,15,"hv");
  for(i=0;i<5;i++){o+=G(6+i*.9,'<circle cx="'+(68+i*66)+'" cy="250" r="19" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><text x="'+(68+i*66)+'" y="255" text-anchor="middle" style="font:700 13px var(--sans);fill:var(--ink)">H₂O</text>');}
  o+=tt(200,296,"結晶水 5個",11,15,"hv")+tt(200,320,"CuSO₄ 1組につき H₂O 5個",11.4,13,"cl");
  o+=cardR(400,44,380,286,.3);
  o+=tt(590,76,"結晶 250 g の中身",12.4,16,"hv");
  o+=spBar(420,92,230,28,"#F2D45C","CuSO₄ 160",12.6)+spBar(650,92,106,28,"#BFE0F0","水 90",13);
  o+=tt(590,160,"CuSO₄ : 水 = 160 : 90",14,16,"nm");
  o+=EQ(440,206,22.4,18,"var(--ink)",["CuSO₄ = 水 ×",["160","90"]]);
  o+=EQ(440,262,26,18,"var(--ink)",["結晶 = 水 ×",["250","90"]]);
  o+=tg("補足",13);
  return o;}},
/* 8 水和物の析出量の計算: ビーカーの中の物質を追いかける */
{d:126,caps:[[0,"問題です。60℃の飽和水溶液280 gを、20℃に冷やします。CuSO<sub>4</sub>・5H<sub>2</sub>O は何g出るでしょうか。ビーカーの中の物質を、順に追いかけます。"],[10,"まず、60℃の飽和水溶液280 gに、溶質 CuSO<sub>4</sub> と水が、それぞれ何g入っているかを求めます。"],[17,"60℃の溶解度は、水100 gに溶質40 gです。溶液は 100 + 40 = 140 g です。これが"+KW("基準")+"です。"],[27,"飽和水溶液どうしを比べるので、溶質の割合は同じです。現状の溶液は280 gです。ここに溶けている溶質を x g とします。"],[36,"溶質の割合を比べると、 "+FR("40","140")+" = "+FR("x","280")+" となります。これを解くと、x = "+KW("80 g")+" です。"],[44,"水は 280 − 80 = "+KW("200 g")+" です。ビーカーの中には、溶質80 gと水200 gが入っています。"],[52,"次に、20℃まで冷やします。結晶 CuSO<sub>4</sub>・5H<sub>2</sub>O が出てきます。この結晶には、"+KW("CuSO<sub>4</sub> と水の両方")+"が含まれています。"],[62,"結晶に含まれる水を "+KW("y g")+" とします。結晶中の CuSO<sub>4</sub> と水の質量比は 160 : 90 です。結晶中の CuSO<sub>4</sub> は、y × "+FR("160","90")+" = "+FR("16","9")+" y g です。"],[74,"結晶が出た分だけ、溶液から CuSO<sub>4</sub> と水が減ります。溶液に残るのは、溶質が 80 − "+FR("16","9")+" y g、水が 200 − y g です。"],[86,"20℃の溶解度は、水100 gに溶質20 gです。残った溶液も飽和なので、溶質と水の比は、これと同じです。"],[95,"溶質と水の比で比べます。 "+FR("80 − 16y/9","200 − y")+" = "+FR("20","100")+" です。"],[104,"分母をはらうと、5 (80 − "+FR("16","9")+" y) = 200 − y です。これを解くと、y = "+FR("1800","71")+" ≒ 25.4 g です。"],[114,"結晶は、水 y g に対して "+FR("250","90")+" 倍なので、結晶 = y × "+FR("250","90")+" ≒ "+KW("70.4 g")+" です。"]],
 svg:function(){
  var o=SPD,i,BX=115,BY=316,BW=150,BH=170,YEL="#F2D45C",WB="#BFE0F0";
  var sq=function(x,y){return '<rect x="'+(x-5.5)+'" y="'+(y-5.5)+'" width="11" height="11" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>';};
  var blk=function(x,y){return '<rect x="'+(x-11)+'" y="'+(y-6.5)+'" width="11" height="13" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.3"/><rect x="'+x+'" y="'+(y-6.5)+'" width="11" height="13" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.3"/>';};
  o+=cardR(20,44,380,286,1);
  o+=ko(52,tt(210,72,"60℃ の飽和水溶液 280 g",1,15,"hv"))+tt(210,72,"20℃ に冷やす → 結晶が出る",52.4,15,"hv");
  /* ビーカー: 溶質(黄)が溶けた水(青)。冷やすと、溶質4個と水が結晶になって底に集まる */
  var STAY=[[80,208],[112,222],[146,206],[160,240],[62,278],[150,284]],MOVE=[[84,262,69,307],[112,268,93,307],[142,266,117,307],[100,238,141,307]];
  var inner=lvl(spBkL(BX,BY,BW,BH,.8,WB),55,4,1,.93);
  STAY.forEach(function(q){inner+=sq(q[0],q[1]);});
  MOVE.forEach(function(q,k){inner+=ko(58.6+k*.1,'<g class="trv" style="--d:'+(55+k*.3)+'s;--dur:3s;--mx:'+(q[2]-q[0])+'px;--my:'+(q[3]-q[1])+'px">'+sq(q[0],q[1])+'</g>');});
  [[74,307],[98,307],[122,307],[146,307],[86,294],[110,294],[134,294]].forEach(function(q,k){inner+=G(58.6+k*.12,blk(q[0],q[1]));});
  o+=G(.5,spBk(BX,BY,BW,BH,{lv:1,liqRaw:inner,grad:["100","200","300"]}));
  /* ビーカーのとなり: 中身の内訳 */
  var L1=G(44,'<rect x="212" y="190" width="12" height="12" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,201,"溶質 CuSO₄  80 g",44.2,15,"nm","start")+G(44.6,'<rect x="212" y="218" width="12" height="12" rx="2" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,229,"水  200 g",44.8,15,"nm","start");
  o+=ko(74,L1);
  o+=G(74.4,'<rect x="212" y="190" width="12" height="12" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>')+EQ(232,196,74.6,14,"var(--ink)",["溶質 = 80 −",["16","9"],"y"]);
  o+=G(75,'<rect x="212" y="218" width="12" height="12" rx="2" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,229,"水 = 200 − y",75.2,15,"nm","start");
  o+=G(62,'<path d="M206 296 L176 304" style="stroke:var(--muted);stroke-width:1.4;fill:none"/>')+tt(212,284,"結晶 CuSO₄・5H₂O",62.2,14,"hv","start");
  o+=EQ(212,306,66,14,"var(--ink)",["CuSO₄",["16","9"],"y g  +  水 y g"]);
  /* 右: 計算 */
  o+=cardR(412,44,368,286,1);
  var P1=tt(596,68,"60℃ の飽和水溶液 280 g の中身",10.4,15,"hv");
  P1+=tt(480,100,"基準 140 g",17.2,13,"cl","end")+spBar(486,85,100,20,WB,"水 100",17.4)+spBar(586,85,40,20,YEL,"",17.6)+tt(632,100,"溶質 40",17.8,13,"cl","start");
  P1+=tt(480,126,"現状 280 g",27.2,13,"cl","end")+ko(44,spBar(486,111,280,20,"#EEF2F4","溶液 280 g",27));
  P1+=spBar(486,111,200,20,WB,"水 200",44.2)+spBar(686,111,80,20,YEL,"溶質 80",44.4);
  P1+=spChip(430,160,196,"溶質の割合で比べる",27.4,"#E8651A")+tt(430,184,"飽和どうし → 溶質の割合は同じ",28,14,"hv","start");
  P1+=EQ(430,222,36,17,"var(--ink)",["溶質の割合",["40","140"],"=",["x","280"]]);
  P1+=tt(430,274,"x = 80 g",40,19,"hv","start")+tt(560,274,"水 = 280 − 80 = 200 g",45,15,"nm","start");
  o+=ko(51.6,P1);
  var P2=tt(596,68,"結晶 CuSO₄・5H₂O の中身",52.4,15,"hv");
  P2+=spBar(470,80,144,22,YEL,"CuSO₄ 160",53)+spBar(614,80,81,22,WB,"水 90",53.4)+tt(596,124,"質量比  CuSO₄ : 水 = 160 : 90",56,13,"cl");
  P2+=spChip(430,152,190,"結晶中の水を y g とする",62.4,"#C8203F");
  P2+=EQ(430,196,66,17,"var(--ink)",["CuSO₄ = y ×",["160","90"],"=",["16","9"],"y g"]);
  P2+=tt(430,244,"溶液に残る量",74.4,14,"hv","start")+EQ(430,272,76,17,"var(--ink)",["溶質 = 80 −",["16","9"],"y"])+tt(430,312,"水 = 200 − y",78,17,"nm","start");
  o+=ko(85.6,P2);
  var P3=tt(596,68,"20℃ の基準: 水 100 g に 溶質 20 g",86.4,15,"hv");
  P3+=spBar(470,80,100,20,WB,"水 100",87)+spBar(570,80,20,20,YEL,"",87.2)+tt(598,95,"溶質 20",87.4,13,"cl","start");
  P3+=spChip(430,128,180,"溶質と水の比で比べる",90,"#1F6FD0");
  P3+=EQ(430,172,95,17,"var(--ink)",[["80 − 16y/9","200 − y"],"=",["20","100"]]);
  P3+=EQ(430,218,104,17,"var(--ink)",["5 (80 −",["16","9"],"y) = 200 − y"]);
  P3+=EQ(430,262,108,17,"var(--ink)",["y =",["1800","71"],"≒ 25.4 g"]);
  P3+=EQ(430,306,114,17,"#C8203F",["結晶 = y ×",["250","90"],"≒ 70.4 g"]);
  o+=P3;
  o+=tg("補足",20);
  return o;}}

];
addHd2(SOLS,1,[[0,999,"溶解度とは"]]);
addHd2(SOLS,2,[[0,999,"溶解度曲線"]]);
addHd2(SOLS,3,[[0,999,"飽和水溶液の濃さ"]]);
addHd2(SOLS,4,[[0,999,"析出量:冷却"]]);
addHd2(SOLS,5,[[0,999,"析出量:蒸発"]]);
addHd2(SOLS,6,[[0,999,"析出量:水和物(問題)"]]);
addHd2(SOLS,7,[[0,999,"水和物とは"]]);
addHd2(SOLS,8,[[0,999,"析出量:水和物"]]);
/* ========== 第2回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[2]=[
{t:"挑戦1 溶解度と結晶の析出量(冷却と水の蒸発)",
 q:"硝酸カリウム KNO<sub>3</sub> の溶解度(水100 g に溶ける最大の質量)は、60℃で 110 g、20℃で 32 g である。次の問いに答えよ。",
 sub:["60℃の硝酸カリウムの飽和水溶液 420 g を 20℃まで冷却すると、何 g の結晶が析出するか。","60℃の硝酸カリウムの飽和水溶液 420 g から、温度を 60℃に保ったまま水 50 g を蒸発させると、何 g の結晶が析出するか。","60℃の硝酸カリウムの飽和水溶液 420 g から水 100 g を蒸発させ、そのあと 20℃まで冷却すると、全部で何 g の結晶が析出するか。"],
 hints:["60℃の飽和水溶液は、水 100 g に KNO<sub>3</sub> 110 g が溶けていて、溶液は 210 g である。420 g はその2倍である。","(2) 温度が同じなら、水 100 g に溶ける量は変わらない。減った水 50 g に溶けていた分が結晶になる。","(3) 先に水の量を書き出す。蒸発のあと、水は何 g 、溶けている KNO<sub>3</sub> は何 g 残っているか。そのあとで20℃の溶解度と比べる。"],
 ans:"(1) 156 g　(2) 55 g　(3) 188 g",
 sol:["<b>(1)</b> 60℃の飽和水溶液 210 g(水 100 g + KNO<sub>3</sub> 110 g)を 20℃にすると、水 100 g には 32 g しか溶けないので、110 − 32 = 78 g が結晶になる。","比は、溶液 210 g : 結晶 78 g = 420 g : <i>x</i> なので、<i>x</i> = 420 × "+FR("78","210")+" = <b>156 g</b>","<b>(2)</b> 60℃では、水 100 g に 110 g 溶ける。水 50 g に溶けていた分は、110 × "+FR("50","100")+" = <b>55 g</b>","<b>(3)</b> 60℃の飽和水溶液 420 g は、水 200 g と KNO<sub>3</sub> 220 g である。","水 100 g を蒸発させると、水は 100 g、KNO<sub>3</sub> は 220 g のまま残る。","20℃では、水 100 g に 32 g しか溶けないので、結晶は 220 − 32 = <b>188 g</b>"]},
{t:"挑戦2 水和物の結晶の析出(硫酸銅(Ⅱ)五水和物)",
 q:"硫酸銅(Ⅱ) CuSO<sub>4</sub>(無水物)の溶解度は、60℃で 40 g、20℃で 20 g(水100 g あたりの無水物の質量)である。結晶は硫酸銅(Ⅱ)五水和物 CuSO<sub>4</sub>・5H<sub>2</sub>O として析出する。式量は CuSO<sub>4</sub> = 160、H<sub>2</sub>O = 18 とする。",
 sub:["60℃の硫酸銅(Ⅱ)の飽和水溶液 560 g を 20℃まで冷却すると、CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶は何 g 析出するか。有効数字2桁で答えよ。","CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶 50 g を水に溶かして、60℃の飽和水溶液をつくりたい。加える水は何 g か。"],
 hints:["CuSO<sub>4</sub>・5H<sub>2</sub>O = 250。結晶 1 g 中に、CuSO<sub>4</sub> が "+FR("160","250")+" g、水が "+FR("90","250")+" g 含まれる。","(1) 析出した結晶を <i>x</i> g とおく。結晶に含まれる CuSO<sub>4</sub> と水の分だけ、溶液の中の溶質と水が減る。","(1) 冷却後の溶液は飽和なので、「溶質 : 水 = 20 : 100」になる。"],
 ans:"(1) 1.4 × 10<sup>2</sup> g　(2) 62 g",
 sol:["<b>(1)</b> 60℃の飽和水溶液 560 g は、水 400 g と CuSO<sub>4</sub> 160 g である。","析出した CuSO<sub>4</sub>・5H<sub>2</sub>O を <i>x</i> g とすると、その中の CuSO<sub>4</sub> は "+FR("160","250")+" <i>x</i> g、水は "+FR("90","250")+" <i>x</i> g。","冷却後の溶液は、CuSO<sub>4</sub> が 160 − 0.64<i>x</i>、水が 400 − 0.36<i>x</i> で、20℃の飽和水溶液である。","溶質 : 水 = 20 : 100 より、"+FR("160 − 0.64<i>x</i>","400 − 0.36<i>x</i>")+" = "+FR("20","100"),"5(160 − 0.64<i>x</i>) = 400 − 0.36<i>x</i>　→　800 − 3.2<i>x</i> = 400 − 0.36<i>x</i>　→　400 = 2.84<i>x</i>","<i>x</i> = 140.8 ≒ <b>1.4 × 10<sup>2</sup> g</b>","<b>(2)</b> 結晶 50 g 中に、CuSO<sub>4</sub> は 50 × "+FR("160","250")+" = 32 g、水は 50 × "+FR("90","250")+" = 18 g 含まれる。","加える水を <i>y</i> g とすると、60℃の飽和水溶液は 溶質 : 水 = 40 : 100 なので、"+FR("32","18 + <i>y</i>")+" = "+FR("40","100"),"18 + <i>y</i> = 80　→　<i>y</i> = <b>62 g</b>"]}
];


/*L2CHVID*/
(function(){
var W="#7FB6E8",SO="#F2A65A",CR="#FFD65C",INK="#101010";
function R(x,y,w,h,f,d,t,gh){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:'+(gh?'none':f)+';stroke:'+(gh?'#9DB0D3':'rgba(255,255,255,.4)')+';stroke-width:1.3'+(gh?';stroke-dasharray:5 4':'')+'"/>'+(t?'<text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle" style="font:700 15px sans-serif;fill:'+(gh?'#9DB0D3':INK)+'">'+t+'</text>':''));}
function L(x,y,s,d,sz,a,c){return '<text class="fadein" x="'+x+'" y="'+y+'" text-anchor="'+(a||"start")+'" style="--d:'+d+'s;font:700 '+(sz||17)+'px sans-serif;fill:'+(c||"var(--ink)")+'">'+s+'</text>';}
function BR(x1,x2,y,s,d){return G(d,'<path d="M'+x1+' '+y+' v6 H'+x2+' v-6" style="fill:none;stroke:#9DB0D3;stroke-width:1.5"/><text x="'+((x1+x2)/2)+'" y="'+(y+26)+'" text-anchor="middle" style="font:700 15px sans-serif;fill:#E9F0FF">'+s+'</text>');}
var S1={d:17,caps:[[0,"60℃の飽和水溶液は、水100 gにKNO₃が110 g溶けていて、溶液は210 gです。"],[6.5,"20℃まで冷やすと、水100 gには32 gしか溶けません。"],[12,"だから、110 − 32 = 78 gが、結晶になって出てきます。"]],
 svg:function(){var k=1.5,x=90,o="";
  o+=L(20,76,"60℃",.3,18)+R(x,52,100*k,36,W,.6,"水 100 g")+R(x+100*k,52,110*k,36,SO,1.6,"KNO₃ 110 g")+BR(x,x+210*k,96,"溶液 210 g",2.6);
  o+=L(20,206,"20℃",6.2,18)+R(x,182,100*k,36,W,6.6,"水 100 g")+R(x+100*k,182,32*k,36,SO,7.4,"32")+R(x+132*k,182,78*k,36,CR,12,"結晶 78 g");
  o+=G(6.5,'<path d="M'+(x+100*k+60)+' 124 v34" style="stroke:#E9F0FF;stroke-width:2;fill:none"/><path d="M'+(x+100*k+54)+' 152 l6 8 l6 -8" style="stroke:#E9F0FF;stroke-width:2;fill:none"/>');
  o+=BR(x+100*k,x+132*k,226,"溶けた分",7.8);
  o+=tt(650,150,"110 − 32",12.6,28,"hv")+tt(650,190,"= 78 g",13.6,34,"hv");return o;}};
var S2={d:15,caps:[[0,"(1) 溶液と結晶の比で考えます。溶液210 gから結晶78 gが出るので、溶液420 gからはx gの結晶が出ます。"],[8,"x = 420 × 78 ÷ 210 = 156。(1)の答えは156 gです。"]],
 svg:function(){var o="";
  o+=tt(400,60,"(1) 60℃ → 20℃",.3,24,"hv")+cardR(90,90,620,70,1.2);
  o+=tt(400,136,"溶液 210 g : 結晶 78 g = 420 g : x",1.6,28,"hv");
  o+=tt(400,206,"x = 420 × 78 ÷ 210",8,28,"hv")+G(10,'<rect class="card" x="250" y="228" width="300" height="60" rx="14"/>')+tt(400,270,"x = 156 g",10.4,38,"hv");return o;}};
var S3={d:15,caps:[[0,"(2) 温度は60℃のままなので、水100 gに110 g溶ける、という関係は変わりません。"],[5.5,"水が50 g減ると、その水に溶けていた 110 × 50 ÷ 100 = 55 gが、結晶になります。"],[11.5,"(2)の答えは55 gです。"]],
 svg:function(){var k=1.5,x=90,o="";
  o+=tt(400,50,"(2) 60℃のまま、水を 50 g 蒸発",.3,22,"hv");
  o+=L(20,126,"はじめ",.6,16)+R(x,102,100*k,36,W,.8,"水 100 g")+R(x+100*k,102,110*k,36,SO,1.2,"KNO₃ 110 g");
  o+=L(20,236,"蒸発後",5.2,16)+R(x,212,50*k,36,W,5.6,"水 50 g")+R(x+50*k,212,50*k,36,W,5.6,"蒸発",1)+R(x+100*k,212,55*k,36,SO,6.4,"55 g")+R(x+100*k+55*k,212,55*k,36,CR,9.5,"結晶 55 g");
  o+=BR(x+100*k,x+100*k+55*k,256,"溶けたまま",7)+tt(650,190,"110 × 50 ÷ 100",6.2,26,"hv")+tt(650,228,"= 55 g",9.5,34,"hv");return o;}};
var S4={d:21,caps:[[0,"(3) まず、60℃の飽和水溶液420 gを、水と溶質に分けます。水200 g、KNO₃220 gです。"],[6,"水を100 g蒸発させても、KNO₃は220 gのまま残ります。水は100 gです。"],[12,"20℃では、水100 gに32 gしか溶けないので、220 − 32 = 188 gが結晶です。"],[18,"(3)の答えは188 gです。"]],
 svg:function(){var k=1,x=90,o="";
  o+=L(20,66,"①",.3,18)+R(x,42,200,36,W,.6,"水 200 g")+R(x+200,42,220,36,SO,1,"KNO₃ 220 g");
  o+=L(20,146,"②",6.2,18)+R(x,122,100,36,W,6.6,"水 100 g")+R(x+100,122,100,36,W,6.6,"蒸発 100 g",1)+R(x+200,122,220,36,SO,7.4,"KNO₃ 220 g");
  o+=L(20,226,"③",12.2,18)+R(x,202,100,36,W,12.6,"水 100 g")+R(x+100,202,32,36,SO,13.2,"32")+R(x+132,202,188,36,CR,15,"結晶 188 g");
  o+=tt(650,136,"水 100 g に 32 g",12.8,17,"nm")+tt(650,230,"220 − 32",14,26,"hv")+tt(650,268,"= 188 g",16,34,"hv");return o;}};
var S5={d:9,caps:[[0,"答えは、(1)156 g、(2)55 g、(3)188 g。"],[4,"ポイントは、水の量と溶質の量を、いつも分けて書き出すことです。"]],
 svg:function(){var o="";
  o+=cardR(150,50,500,90,.3)+tt(400,100,"(1) 156 g　(2) 55 g　(3) 188 g",.8,28,"hv");
  o+=cardR(150,180,500,80,4)+tt(400,228,"水の量 と 溶質の量 を分けて書く",4.4,24,"hv");return o;}};
CHAL[2][0].vid={sc:[S1,S2,S3,S4,S5]};
})();
/*L5CH*/
/* 第5回: 挑戦問題(半減期) */

CHAL[5]=[
{t:"挑戦1 半減期と、("+FR("1","2")+")<sup>n</sup> の n",
 q:"ある放射性同位体の半減期は 12 日である。次の問いに答えよ。",
 sub:["60日間は、半減期の何回分にあたるか。","60日後に残っている原子の数は、はじめの数の何倍か。("+FR("1","2")+")<sup>□</sup> の □ にあてはまる数を答え、分数で表せ。","はじめに 480 mg あった試料は、60日後に何 mg になるか。","残っている原子の数が、はじめの "+FR("1","64")+" になるのは、何日後か。"],
 hints:["半減期の回数 n は、経過した時間と半減期の比で決まる。この n が、("+FR("1","2")+")<sup>n</sup> の指数部分に入る。","(3) 残る量は、はじめの量 × ("+FR("1","2")+")<sup>n</sup>。","(4) "+FR("1","64")+" = ("+FR("1","2")+")<sup>□</sup> となる □ を先に求める。2を何回かけると64になるか。"],
 ans:"(1) 5回分　(2) ("+FR("1","2")+")<sup>5</sup> = "+FR("1","32")+" 倍　(3) 15 mg　(4) 72日後",
 sol:["<b>(1)</b> 半減期の回数は、経過した時間と半減期の比で決まる。<i>n</i> = "+FR("60 日","12 日")+" = <b>5</b>(回分)","<b>(2)</b> 半減期が5回分なので、残る数は ("+FR("1","2")+")<sup>5</sup> 倍。指数部分に入る数は <b>5</b> である。","("+FR("1","2")+")<sup>5</sup> = "+FR("1","2<sup>5</sup>")+" = "+FR("1","32")+"(倍)","<b>(3)</b> 480 mg × "+FR("1","32")+" = <b>15 mg</b>","<b>(4)</b> "+FR("1","64")+" = ("+FR("1","2")+")<sup>□</sup> で、2を6回かけると64になるので、□ = 6。つまり半減期6回分である。","12 日 × 6 = <b>72日後</b>"]},
{t:"挑戦2 炭素14による年代測定",
 q:"大気中の炭素14の割合は一定で、生きている木には、その割合の炭素14が含まれている。木が枯れると、炭素14は半減期 5730 年で減っていく。次の問いに答えよ。",
 sub:["ある木片に含まれる炭素14の割合を測ると、生きている木の "+FR("1","8")+" だった。("+FR("1","2")+")<sup>□</sup> = "+FR("1","8")+" の □ にあてはまる数を答えよ。","この木片は、約何年前に枯れた木か。有効数字2桁で答えよ。","11460 年前に枯れた木片に含まれる炭素14の割合は、生きている木の何倍か。"],
 hints:["割合が ("+FR("1","2")+")<sup>n</sup> になっていれば、半減期 <i>n</i> 回分の時間が過ぎている。","(2) 年数 = 半減期 × <i>n</i>。","(3) 先に、11460 年が半減期の何回分かを求める。"],
 ans:"(1) 3　(2) 1.7 × 10<sup>4</sup> 年前　(3) "+FR("1","4")+" 倍",
 sol:["<b>(1)</b> "+FR("1","8")+" = "+FR("1","2<sup>3</sup>")+" = ("+FR("1","2")+")<sup>3</sup> なので、□ = <b>3</b>(半減期3回分)","<b>(2)</b> 5730 年 × 3 = 17190 年 ≒ <b>1.7 × 10<sup>4</sup> 年前</b>","<b>(3)</b> 半減期の回数は、<i>n</i> = "+FR("11460 年","5730 年")+" = 2","("+FR("1","2")+")<sup>2</sup> = <b>"+FR("1","4")+" 倍</b>"]}
];
/*L5CH3*/
CHAL[5].push({t:"挑戦3 半減期の整数倍でない年数(中途半端な年数)",
 q:"炭素14の半減期は 5730 年である。経過年数が半減期の整数倍でないときも、残る割合は ("+FR("1","2")+")<sup>n</sup>(n = 経過年数 ÷ 5730)で表せる。√2 = 1.41 として、次の問いに答えよ。",
 sub:["8595 年前に枯れた木片に含まれる炭素14の割合は、生きている木の何倍か。有効数字2桁で答えよ。","2865 年前に枯れた木片では、何倍か。有効数字2桁で答えよ。","炭素14の割合が、生きている木の "+FR("√2","8")+" 倍だった木片は、約何年前に枯れたか。有効数字2桁で答えよ。"],
 hints:["まず n = 経過年数 ÷ 5730 を計算する。整数にならなくてもよい。","指数が小数のときは、("+FR("1","2")+")<sup>1.5</sup> = ("+FR("1","2")+")<sup>1</sup> × ("+FR("1","2")+")<sup>0.5</sup> のように分けて、("+FR("1","2")+")<sup>0.5</sup> = "+FR("1","√2")+" を使う。","(3) "+FR("√2","8")+" を 2 のべき乗で表す。√2 = 2<sup>0.5</sup>、8 = 2<sup>3</sup> である。"],
 ans:"(1) 0.35 倍　(2) 0.71 倍　(3) 1.4 × 10<sup>4</sup> 年前",
 sol:["<b>(1)</b> <i>n</i> = "+FR("8595 年","5730 年")+" = 1.5(回分)。("+FR("1","2")+")<sup>1.5</sup> = ("+FR("1","2")+")<sup>1</sup> × ("+FR("1","2")+")<sup>0.5</sup>","("+FR("1","2")+")<sup>0.5</sup> = "+FR("1","√2")+" = "+FR("√2","2")+" なので、"+FR("1","2")+" × "+FR("√2","2")+" = "+FR("√2","4")+" = "+FR("1.41","4")+" ≒ <b>0.35 倍</b>","<b>(2)</b> <i>n</i> = "+FR("2865 年","5730 年")+" = 0.5(回分)。("+FR("1","2")+")<sup>0.5</sup> = "+FR("1","√2")+" = "+FR("√2","2")+" = "+FR("1.41","2")+" ≒ <b>0.71 倍</b>(半分よりも多く残っている)","<b>(3)</b> "+FR("√2","8")+" = "+FR("2<sup>0.5</sup>","2<sup>3</sup>")+" = 2<sup>−2.5</sup> = ("+FR("1","2")+")<sup>2.5</sup> なので、<i>n</i> = 2.5(回分)","5730 年 × 2.5 = 14325 年 ≒ <b>1.4 × 10<sup>4</sup> 年前</b>","(考え方のまとめ) 指数が小数でも、整数の部分と 0.5 に分ければ、("+FR("1","2")+")<sup>0.5</sup> = "+FR("1","√2")+" を使って計算できる。"]});

/*L5CHend*/

/*L2FIX3end*/
/* 第2回は10分に収めるため、発展・補足を別項目(補2)に分ける。17(抽出の身近な例)は本編に残す */
var L2S=SOLS;
L2.splice(11,6);
L2.splice(6,1);
L2.pop();/*L2POP*/
/* ========== 第3回 構成元素の確認 ========== */
function addHd2(arr,i,list){var f=arr[i].svg,D=arr[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});arr[i].svg=function(p,e){return f(p,e)+HDR(list);};}
function flameIc(x,y,s,col,d,op){var c1="#F08A24",c2="#F7C24A",c3="#FFF3C4";if(/^#[0-9A-Fa-f]{6}$/.test(col)&&col.toUpperCase()!="#F0A040"&&col.toUpperCase()!="#E8651A"){var m=function(k){var t="#",i,v;for(i=1;i<7;i+=2){v=parseInt(col.substr(i,2),16);v=Math.round(v+(255-v)*k);t+=("0"+v.toString(16)).slice(-2);}return t;};c1=col;c2=m(.5);c3=m(.88);}return fireF(x,y,s*.4,c1,c2,c3,d);}
/* 本物らしい炎: 外側・中・芯の3層。(x,by)=底の中心, s=大きさ(高さ約100*s), sx=横の倍率 */
function fireF(x,by,s,c1,c2,c3,d,sx){
  var P='M0 0 C-24 0 -34 -26 -24 -50 C-18 -66 -6 -72 -4 -100 C8 -86 14 -76 20 -62 C34 -40 28 0 0 0 Z';
  var g='<g transform="translate('+x+' '+by+') scale('+((sx||1)*s)+' '+s+')"><g class="flame"><path d="'+P+'" style="fill:'+c1+';opacity:.94"/><path d="'+P+'" transform="scale(.62)" style="fill:'+c2+'"/><path d="'+P+'" transform="scale(.3)" style="fill:'+c3+'"/></g></g>';
  return d==null?g:G(d,g);}
/* 試験管(口は上): 中心x, 上端y, 長さ */
function tube2(x,y,len,liqTop,fill,d,w){
  w=w||17;var b=y+len,body='M'+(x-w)+' '+y+' L'+(x-w)+' '+b+' Q'+x+' '+(b+w+4)+' '+(x+w)+' '+b+' L'+(x+w)+' '+y;
  var o='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  if(fill)o+='<path d="M'+(x-w+1)+' '+liqTop+' L'+(x-w+1)+' '+b+' Q'+x+' '+(b+w+2)+' '+(x+w-1)+' '+b+' L'+(x+w-1)+' '+liqTop+' Z" style="'+fill+'"/><ellipse cx="'+x+'" cy="'+liqTop+'" rx="'+(w-1)+'" ry="2.4" style="fill:#fff;fill-opacity:.5"/>';
  o+='<path d="'+body+'" style="'+KS+';stroke-width:2.2"/><path d="M'+(x-w-2)+' '+y+' L'+(x+w+2)+' '+y+'" style="'+KS+'"/>';
  o+='<rect x="'+(x-w+4)+'" y="'+(y+8)+'" width="4" height="'+(len-14)+'" rx="2" style="fill:#fff;fill-opacity:.6"/><path d="'+body+' Z" style="fill:url(#pgG);opacity:.45;stroke:none"/>';
  return G(d,o);
}
var L3=[
{d:6,caps:[[0,"第3回は物質にどんな元素が含まれているかを確かめる方法を学びます。"]],svg:title1("炎色反応・沈殿反応・加熱して調べる方法")},
/* 1 概要 */
{d:40,caps:[[0,"物質を構成している元素を成分元素といいます。物質にどんな成分元素が含まれているかは、いくつかの方法で確かめられます。"],[12,"1つ目は炎色反応です。物質を炎の中に入れたとき、成分元素に特有の色の炎になる現象です。"],[24,"2つ目は沈殿ができたり、色が変わったりする反応を使う方法です。"],[34,"この回ではこの2つの方法と実験装置を順に見ていきます。"]],
 svg:function(){
  var o="";
  o+=cardR(40,50,340,240,.4)+cardR(420,50,340,240,.8);
  o+=tt(210,92,"(a) 炎色反応",12,24,"nm")+tt(590,92,"(b) 沈殿・色の変化",24,24,"nm");
  o+=fireF(140,252,1.05,"#F2C200","#F7DC5A","#FFF6C8",13)+fireF(210,252,1.2,"#E0343B","#F07A7E","#FFE3E3",13.4)+fireF(282,252,1.05,"#B06AB3","#D3A0D6","#F5E6F7",13.8);
  o+=tt(210,276,"炎の色で元素がわかる",14,15,"cl");
  o+=tube2(540,130,110,196,"fill:#EFEFEF;opacity:.9",25)+tube2(640,130,110,196,"fill:#BFE0F0;opacity:.9",25);
  /* 沈殿: 液の中に粒ができて、底へ沈み、たまる */
  [[540,"#fff"],[640,"#2B2B2B"]].forEach(function(T,k){
    for(var i=0;i<12;i++){var sx=T[0]-12+(i%4)*8+((i*5)%3),sy=204+Math.floor(i/4)*9,fy=238-(i%3)*3-Math.floor(i/6)*2,dd=25+(i%4)*.35;
      o+=G(dd,'<g class="trv" style="--d:'+(dd+1+(i%5)*.5)+'s;--dur:'+(2.2+(i%3)*.4)+'s;--mx:0px;--my:'+(fy-sy)+'px"><circle cx="'+sx+'" cy="'+sy+'" r="3.4" style="fill:'+T[1]+';stroke:var(--ink);stroke-width:1"/></g>');}
    o+=G(30,'<path d="M'+(T[0]-15)+' 240 Q'+T[0]+' 252 '+(T[0]+15)+' 240 L'+(T[0]+14)+' 232 Q'+T[0]+' 228 '+(T[0]-14)+' 232 Z" style="fill:'+T[1]+';stroke:none;opacity:.55"/>');});
  o+=tt(540,176,"白い沈殿",30,12,"cl")+tt(640,176,"黒い沈殿",30.4,12,"cl");
  o+=tt(590,276,"沈殿や色の変化で元素がわかる",26,15,"cl");
  o+=tg("成分元素",1);
  return o;}},
/* 2 炎色反応の実験 */
{d:56,caps:[[0,"炎色反応の実験です。白金線の先に試料の水溶液をつけて、ガスバーナーの炎に入れます。"],[9,"手順1。白金線を濃塩酸で洗います。前の試料の汚れを落とすためです。"],[18,"手順2。洗った白金線を炎に入れて、炎に色がつかないことを確かめます。"],[27,"手順3。試料の水溶液を白金線の先につけて、炎の外側の部分、外炎に入れます。外炎は温度が高いからです。"],[38,"試料にふくまれる元素によって、白金線の先から色のついた小さな炎が出ます。ここでは緑色の炎の例です。"],[48,"このように炎の色から試料にふくまれる元素を推測できます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* ガスバーナー */
  o+=G(.4,'<ellipse cx="230" cy="302" rx="48" ry="9" style="'+SF+'"/><rect x="216" y="236" width="28" height="64" style="'+SF+'"/><rect x="210" y="262" width="40" height="12" rx="3" style="fill:#7A7F85;stroke:var(--ink);stroke-width:2"/><rect x="220" y="170" width="20" height="68" style="'+SF+'"/>');
  /* 炎(ガスバーナーの青い炎) */
  o+=fireF(230,170,.9,"#9CC4F2","#5C8FE0","#2F58B8",1,.62);
  o+=lab(290,100,"外炎",1.6,"start")+ldr(286,96,248,118,1.8)+lab(290,152,"内炎",1.6,"start")+ldr(286,148,238,150,1.8)+lab(290,250,"ガスバーナー",1.2,"start")+ldr(286,246,254,250,1.4);
  /* 塩酸のビーカー+白金線(手順1) */
  o+=G(9,GW.beaker(95,316,70,66,{lv:.5,liq:'#E4EEC8',nograd:1}));
  o+=lab(60,238,"濃塩酸",9.2,"start");
  o+='<g class="out" style="--d:18s">'+G(9.6,'<line x1="160" y1="206" x2="96" y2="286" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="94" cy="288" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>')+'</g>';
  /* 白金線(炎の中) */
  o+=G(18,'<line x1="320" y1="40" x2="236" y2="112" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="233" cy="114" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=lab(322,46,"白金線",18.4,"start")+ldr(318,42,300,52,18.6)+'';
  o+=G(27,'<circle cx="233" cy="114" r="5" style="fill:#EDEFF2;stroke:var(--ink);stroke-width:2.4"/>')+'';
  /* 試料の色がついた小さな炎(例:緑)が、白金線の先から出る */
  o+=fireF(233,111,.4,"#2EAD6A","#86DFA8","#EFFFF4",38)+lab(196,66,"色のついた小さな炎",38.4,"end",14)+ldr(200,64,224,80,38.6);
  /* 手順カード */
  o+=cardR(470,50,300,240,.4);
  [["白金線を濃塩酸で洗う",9],["炎に入れ、色がつかないか確認",18],["試料をつけて外炎に入れる",27],["炎の色を観察する",38]].forEach(function(e,i){var y=100+i*46;o+=num(i+1,494,y,e[1])+tt(514,y+6,e[0],e[1]+.2,15,"cl","start");});
  o+=tt(620,76,"炎色反応の手順",1,16,"hv");
  return o;}},
/* 3 色(7つの元素に、同時に白金線を入れる) */
{d:64,caps:[[0,"炎色反応の色は元素ごとに決まっています。7つの元素を同時に炎に入れて、見比べましょう。"],[8,"リチウム Li は赤色です。"],[15,"ナトリウム Na は黄色です。"],[22,"カリウム K は赤紫色です。"],[29,"銅 Cu は青緑色です。"],[36,"カルシウム Ca は橙赤色です。"],[43,"ストロンチウム Sr は紅色、赤色です。"],[51,"バリウム Ba は黄緑色です。"],[58,"この7つは入試によく出ます。しっかり覚えましょう。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:1.8";
  var E=[["Li","リチウム","赤","#E0343B","#F07A7E","#FFE3E3",8],["Na","ナトリウム","黄","#F2C200","#F7DC5A","#FFF6C8",15],["K","カリウム","赤紫","#B06AB3","#D3A0D6","#F5E6F7",22],["Cu","銅","青緑","#1FAF9A","#6AD7C6","#DFF8F3",29],["Ca","カルシウム","橙赤","#F08A24","#F7B86A","#FFE9CC",36],["Sr","ストロンチウム","紅","#C2185B","#E16A97","#FADCE8",43],["Ba","バリウム","黄緑","#9CC23A","#C6DE7C","#F0F8D8",51]];
  E.forEach(function(e,i){var x0=14+i*110,cx=x0+51,te=e[6];
    o+=cardR(x0,50,102,250,.3+i*.1);
    o+=tt(cx,88,e[0],.5+i*.1,28,"nm")+tt(cx,110,e[1],.6+i*.1,e[1].length>5?10.5:12.5,"cl");
    /* ガスバーナー */
    o+=G(.8+i*.1,'<ellipse cx="'+cx+'" cy="290" rx="26" ry="5" style="'+SF+'"/><rect x="'+(cx-8)+'" y="236" width="16" height="52" style="'+SF+'"/><rect x="'+(cx-11)+'" y="258" width="22" height="8" rx="2" style="fill:#7A7F85;stroke:var(--ink);stroke-width:1.6"/>');
    o+=fireF(cx,236,.62,"#9CC4F2","#5C8FE0","#2F58B8",1+i*.1,.62);
    /* 白金線を、7本同時に炎へ入れる */
    o+=G(2,'<g class="trv" style="--d:2.6s;--dur:2.4s;--mx:-24px;--my:36px"><line x1="'+(cx+68)+'" y1="96" x2="'+(cx+30)+'" y2="150" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><circle cx="'+(cx+30)+'" cy="150" r="3.6" style="fill:none;stroke:var(--ink);stroke-width:2"/></g>');
    /* 色のついた小さな炎(7つ同時) */
    o+=fireF(cx+6,184,.34,e[3],e[4],e[5],5.4);
    /* いま説明している元素の枠と、色の名前 */
    o+=tt(cx,140,e[2],te,22,"hv");
    o+=(i<6)?ko(te+7,G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>')):G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>');
  });
  o+=tg("7つの元素",1);
  return o;}},
/* 4 しくみ */
{d:46,caps:[[0,"なぜ炎に色がつくのでしょうか。原子は熱せられるとエネルギーの高い状態になります。"],[10,"そのあともとの安定した状態にもどるとき、受け取ったエネルギーを光として放出します。"],[22,"放出されるエネルギーは元素によって違うので、光の色も元素によって変わります。"],[34,"花火の色はこの炎色反応を利用しています。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,480,250,.4);
  o+=G(1,'<line x1="70" y1="110" x2="290" y2="110" style="stroke:var(--ink);stroke-width:3"/><line x1="70" y1="250" x2="290" y2="250" style="stroke:var(--ink);stroke-width:3"/>');
  o+=lab(300,116,"エネルギーが高い状態",1.4,"start",14)+lab(300,256,"安定した状態",1.4,"start",14);
  o+=G(3,'<g class="jit" style="--d:3s;--mx:0px;--my:-132px;--dur:2s"><circle cx="190" cy="246" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=G(3,'<text x="110" y="286" class="cl" style="font-size:14px" text-anchor="middle">加熱</text>');
  o+=flameIc(110,240,1.2,"#E8651A",3.4);
  /* 光 */
  o+=G(10,'<g class="mv" style="--mx:150px;--my:0px;--dur:4s;--d:10s"><path d="M206 180 q8 -14 16 0 t16 0 t16 0" style="stroke:#F2C200;stroke-width:3;fill:none"/></g>');
  o+=tt(420,200,"光を放出",10.4,15,"cl","middle");
  /* 花火 */
  o+=cardR(530,50,240,250,.6);
  [[650,150,"#E0343B"],[600,208,"#F2C200"],[700,222,"#1FAF9A"],[660,106,"#B06AB3"]].forEach(function(f,i){
    for(var k=0;k<10;k++){var a=k/10*Math.PI*2;o+=G(34+i*.5,'<circle cx="'+(f[0]+Math.cos(a)*26).toFixed(1)+'" cy="'+(f[1]+Math.sin(a)*26).toFixed(1)+'" r="3.4" style="fill:'+f[2]+'"/><circle cx="'+f[0]+'" cy="'+f[1]+'" r="4" style="fill:'+f[2]+'"/>');}
  });
  o+=tt(650,288,"花火の色",34,16,"hv");
  return o;}},
/* 5 沈殿 */
{d:50,caps:[[0,"次は、沈殿を使った方法です。水溶液の中で反応が起きて、溶媒に溶けにくい固体が生じたとき、その固体を沈殿といいます。"],[10,"塩素 Cl を調べます。まず、試料を塩化物イオン Cl⁻ を含む水溶液にします。"],[18,"ここへ硝酸銀 AgNO₃ の水溶液を加えます。"],[25,"白色の沈殿が生じました。これは塩化銀 AgCl です。Cl があったと確認できます。"],[34,"硫黄 S の場合は硫化物イオン S²⁻ を含む水溶液にして、酢酸鉛(Ⅱ)の水溶液を加えます。"],[42,"黒色の沈殿、硫化鉛(Ⅱ) PbS が生じます。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,360,250,.4)+cardR(410,50,360,250,.6);
  o+=tt(210,80,"塩素 Cl の検出",10,18,"hv")+tt(590,80,"硫黄 S の検出",34,18,"hv");
  o+=tube2(210,150,90,186,"fill:#BFE0F0;opacity:.9",.8,26)+tube2(590,150,90,186,"fill:#BFE0F0;opacity:.9",34.4,26);
  o+=lab(50,220,"Cl⁻を含む水溶液",10.4,"start",14)+lab(430,220,"S²⁻を含む水溶液",34.6,"start",14);
  /* 滴下 */
  [0,1,2].forEach(function(k){o+=mvd(210,134,0,50,1.2,18+k*.9,3.4,"#8AA0B8");o+=mvd(590,134,0,50,1.2,36+k*.9,3.4,"#8A7A58");});
  o+=G(18,'<path d="M200 92 L220 92 L216 130 L204 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(236,118,"AgNO₃水溶液",18.2,"start",14);
  o+=G(36,'<path d="M580 92 L600 92 L596 130 L584 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(616,118,"酢酸鉛(Ⅱ)水溶液",36.2,"start",14);
  /* 沈殿 */
  [[196,212],[206,216],[218,214],[226,208],[210,206],[200,202],[222,202]].forEach(function(p,i){o+=G(25+i*.25,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');});
  [[576,212],[586,216],[598,214],[606,208],[590,206],[580,202],[602,202]].forEach(function(p,i){o+=G(42+i*.2,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#222;stroke:var(--ink);stroke-width:1.2"/>');});
  o+=tt(210,284,"AgCl(白色沈殿)",25.6,15,"cl")+tt(590,284,"PbS(黒色沈殿)",42.4,15,"cl");
  return o;}},
/* 6 加熱して調べる装置 */
{d:74,caps:[[0,"炭素 C と水素 H は物質を加熱して調べます。炭酸水素ナトリウムの粉末を試験管に入れて加熱する装置です。試験管の口は少し下に向けます。"],[10,"炭酸水素ナトリウムを加熱すると気体と液体が発生します。気体は導管を通って、石灰水に入ります。石灰水は水酸化カルシウムの飽和水溶液です。"],[24,"気体が通ると石灰水が白く濁りました。この気体は二酸化炭素 CO₂ です。炭酸カルシウム CaCO₃ ができたからです。炭素 C が確認できます。"],[38,"試験管の口の近くには液体がたまります。"],[44,"この液体を白色の硫酸銅(Ⅱ)無水塩につけます。無水塩とは水を含まない塩のことです。"],[54,"青色に変わりました。硫酸銅(Ⅱ)五水和物ができたからで、液体は水 H₂O です。水素 H が確認できます。"],[66,"水の確認には青色の塩化コバルト紙も使えます。水にふれると赤色に変わります。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/>';
  /* スタンド・クランプ */
  o+=G(.3,'<polygon points="30,326 260,326 276,314 46,314" style="'+SF+'"/><rect x="30" y="326" width="230" height="11" style="'+SF+'"/><rect x="52" y="96" width="9" height="218" style="'+SF+'"/><rect x="46" y="128" width="22" height="16" style="'+SF+'"/><line x1="68" y1="136" x2="134" y2="138" style="stroke:var(--ink);stroke-width:5"/>');
  /* 試験管(底が上、口が下がる) */
  o+=G(.8,'<g transform="translate(114 156) rotate(10)"><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6;stroke:none"/>'+TB+'<rect x="144" y="-15" width="16" height="30" rx="3" style="fill:#8A6D52;stroke:var(--ink);stroke-width:1.6"/></g>');
  /* 導管(栓からのびて石灰水へ) */
  o+=G(1.6,'<path d="M262 178 L338 178 L338 298" style="stroke:var(--ink);stroke-width:5.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M262 178 L338 178 L338 298" style="stroke:var(--surface);stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  /* ガスバーナー */
  o+=G(2.4,'<rect x="116" y="214" width="26" height="92" style="'+SF+'"/><path d="M129 214 Q114 196 129 176 Q144 196 129 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/>');
  /* 石灰水の試験管 */
  o+=tube2(338,214,90,246,"fill:#EAF3F7;opacity:.95",3,22);
  o+=G(24,'<path d="M317 246 L317 304 Q338 322 359 304 L359 246 Z" style="fill:#FFF;opacity:.94"/>');
  [0,.8,1.6,2.4,3.2,4,4.8].forEach(function(k){o+=mvd(338,296,(k%2?5:-5),-26,1.5,13+k,2.4,"#BFE0F0");});
  /* 発生する気体: 試験管内→導管→石灰水 */
  [0,.9,1.8].forEach(function(k){o+=mvd(150,160,90,18,1.6,10+k,3,"#C9CED2")+mvd(266,178,70,0,1.2,12.4+k,3,"#C9CED2")+mvd(338,182,0,100,1.4,13.8+k,3,"#C9CED2");});
  /* 管口の水滴(試験管内の壁) */
  o+=G(38,'<g transform="translate(114 156) rotate(10)"><circle cx="128" cy="-12" r="3" style="fill:#6BB6E8"/><circle cx="138" cy="-14" r="3" style="fill:#6BB6E8"/><circle cx="122" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  /* 無水塩 */
  o+=G(44,'<ellipse cx="540" cy="292" rx="52" ry="12" style="'+SF+'"/><ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#fff;stroke:var(--muted);stroke-width:1.2"/>');
  o+=G(54,'<ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#3C7AD8;opacity:.95"/>');
  o+=G(44,'<path d="M268 196 Q400 232 520 276" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4;fill:none"/>');
  o+=lab(602,288,"硫酸銅(Ⅱ)無水塩",44.4,"start",14)+lab(602,306,"白→青",54.4,"start",14);
  /* ラベル */
  o+=lab(400,150,"導管",2.8,"start")+ldr(396,146,340,178,3)+lab(400,254,"石灰水",3.8,"start")+ldr(396,250,364,262,4)+lab(400,300,"白濁する",24.4,"start",14);
  o+=lab(78,60,"試験管(NaHCO₃)",1,"start",15)+ldr(160,66,170,152,1.2)+lab(150,290,"ガスバーナー",2.6,"start",14)+lab(200,60,"口は少し下向き",.9,"start",14);
  return o;}},
/* 7 試験管の向き */
{d:46,caps:[[0,"出題されるポイントです。加熱する試験管の口はどちら向きにしますか。2つを比べます。"],[8,"左は口を水平よりも下に向けた場合です。管口にできた水は口のほうへ流れて、外へ落ちます。"],[20,"右は口を水平よりも上に向けた場合です。管口にできた水が熱せられた試験管の底のほうへ流れもどります。"],[30,"熱い底に水がふれると急に冷やされて、試験管が割れる危険があります。"],[40,"だから、試験管の口は水平よりも下に向けます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=cardR(30,50,360,246,.4)+cardR(410,50,360,246,.6);
  o+=tt(210,84,"口を下に向ける",1,18,"hv")+tt(590,84,"口を上に向ける",1,18,"hv");
  o+=G(8,'<circle cx="360" cy="84" r="14" style="fill:var(--accent)"/><text x="360" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=G(20,'<circle cx="740" cy="84" r="14" style="fill:#C8203F"/><text x="740" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6"/>';
  o+=G(.8,'<g transform="translate(70 150) rotate(12)">'+TB+'</g>');
  o+=G(.8,'<g transform="translate(450 215) rotate(-12)">'+TB+'</g>');
  o+=G(1.2,'<path d="M92 214 Q78 198 92 180 Q106 198 92 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="82" y="214" width="20" height="40" style="'+SF+'"/>');
  o+=G(1.2,'<path d="M472 258 Q458 242 472 224 Q486 242 472 258 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="462" y="258" width="20" height="24" style="'+SF+'"/>');
  /* 左: 管口の水滴が口から落ちる */
  o+=G(9,'<g transform="translate(70 150) rotate(12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="144" cy="10" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=mvd(222,176,12,34,1.5,12+k*1.2,3.2,"#6BB6E8");});
  /* 右: 水滴が壁をつたって底(左)へ */
  o+=G(21,'<g transform="translate(450 215) rotate(-12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="128" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=G(22+k*2,'<g class="trv" style="--d:'+(22+k*2)+'s;--dur:6s;--mx:-100px;--my:0px"><g transform="translate(450 215) rotate(-12)"><circle cx="130" cy="14" r="3.4" style="fill:#6BB6E8"/></g></g>');});
  o+=G(33,'<path d="M474 192 L484 202 L478 210 L490 220 L484 228" style="stroke:#C8203F;stroke-width:3;fill:none;stroke-linecap:round"/><text x="590" y="130" style="font:700 20px var(--sans);fill:#C8203F" text-anchor="middle">割れる!</text>');
  o+=lab(120,282,"水は口から外へ",9,"start")+lab(510,282,"水が熱い底へもどる",21,"start");
  return o;}},
/* 8 例題2 */
{d:44,caps:[[0,"基本例題2です。炭酸水素ナトリウムの水溶液で炎色反応を調べると黄色の炎になりました。"],[10,"ナトリウムの炎色反応は黄色です。だから、確認できる元素は Na です。"],[18,"次に、粉末を加熱して、出た気体を石灰水に通すと白く濁りました。二酸化炭素ができたので炭素 C です。"],[27,"管口の液体を硫酸銅(Ⅱ)無水塩につけると、青くなりました。液体は水なので水素 H です。"],[36,"試験管の口を水平よりも上にすると水が底へ流れて、試験管が割れます。"]],
 svg:function(){
  var o="";
  var R=[["①","炎色反応で黄色の炎","Na","#F2C200",10],["②","気体が石灰水を白濁","C","#9CA3AB",18],["③","液体が無水塩を青変","H","#3C7AD8",27]];
  R.forEach(function(r,i){var y=60+i*78;
    o+=cardR(40,y,720,66,r[4]-.8)+tt(76,y+42,r[0],r[4]-.6,26,"nm")+tt(130,y+42,r[1],r[4]-.4,19,"cl","start");
    o+=G(r[4]+1,'<circle cx="640" cy="'+(y+33)+'" r="24" style="fill:'+r[3]+';stroke:var(--ink);stroke-width:1.6"/><text x="640" y="'+(y+43)+'" text-anchor="middle" style="font:700 26px var(--sans);fill:var(--ink)">'+r[2]+'</text>');
  });
  o+=cardR(40,296,720,36,36)+tt(400,320,"試験管の口は水平より下:生じた水が底に流れて割れるのを防ぐ",36.4,15,"cl");
  o+=tg("基本例題2",.4);
  return o;}},
/* 9 問題8・9 */
{d:60,caps:[[0,"問題8です。炎色反応の色を答えます。リチウムは赤、カルシウムは橙赤、カリウムは赤紫、銅は青緑です。"],[14,"問題9(a)です。化合物 X の炎色反応が黄緑色なので、バリウム Ba が含まれています。"],[24,"硝酸銀を加えて白色沈殿が生じたので、塩化物イオンがあります。塩素 Cl が含まれています。X は BaCl₂ です。"],[36,"問題9(b)です。化合物 Y を加熱して出た気体が石灰水を白濁したので炭素 C です。"],[44,"液体が青色の塩化コバルト紙を赤変させたので、水素 H です。"],[51,"残った白色の固体の炎色反応が黄色なので、ナトリウム Na です。Y は NaHCO₃ とわかります。"]],
 svg:function(){
  var o="";
  var A=[["Li","赤","#E0343B"],["Ca","橙赤","#F08A24"],["K","赤紫","#B06AB3"],["Cu","青緑","#1FAF9A"]];
  o+=cardR(20,50,330,120,.4)+tt(185,80,"問題8",.5,18,"hv");
  A.forEach(function(a,i){var x=52+i*74;o+=G(3+i*2.5,'<circle cx="'+x+'" cy="112" r="22" style="fill:'+a[2]+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="119" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+a[0]+'</text>')+tt(x,152,a[1],3.2+i*2.5,15,"cl");});
  o+=cardR(20,184,330,130,.6)+tt(185,214,"問題9(a) 化合物X",14,17,"hv");
  o+=tt(40,246,"炎色反応:黄緑 → Ba",14.4,16,"cl","start")+tt(40,276,"AgNO₃で白色沈殿 → Cl",24.4,16,"cl","start")+tt(40,304,"X=BaCl₂",25,16,"nm","start");
  o+=cardR(370,50,410,264,.8)+tt(575,80,"問題9(b) 化合物Y",36,17,"hv");
  o+=tt(392,124,"気体が石灰水を白濁 → C",36.4,16,"cl","start")+tt(392,172,"液体が塩化コバルト紙を赤変 → H",44.4,16,"cl","start")+tt(392,220,"白色の固体の炎色反応:黄 → Na",51.4,16,"cl","start")+tt(392,276,"Y=NaHCO₃(H・C・Na)",54,19,"nm","start");
  return o;}},
/* 10 まとめ */
{d:40,caps:[[0,"構成元素の確認をまとめます。"],[6,"炎色反応はLi赤、Na黄、K赤紫、Cu青緑、Ca橙赤、Sr紅、Ba黄緑です。"],[18,"炭素は石灰水の白濁。水素は硫酸銅(Ⅱ)無水塩の青変です。"],[28,"塩素は硝酸銀で白色沈殿。硫黄は酢酸鉛(Ⅱ)で黒色沈殿です。"]],
 svg:function(){
  var o="";
  var R=[["炭素 C","CO₂にして石灰水へ","白濁",18],["水素 H","H₂Oにして無水塩へ","白→青",18.8],["塩素 Cl","Cl⁻にしてAgNO₃を加える","白色沈殿",28],["硫黄 S","S²⁻にして酢酸鉛(Ⅱ)を加える","黒色沈殿",28.8]];
  o+=cardR(30,50,740,108,.4)+tt(400,80,"炎色反応",.6,17,"hv")+tt(400,118,"Li赤 ・ Na黄 ・ K赤紫 ・ Cu青緑 ・ Ca橙赤 ・ Sr紅 ・ Ba黄緑",6.4,17,"cl");
  R.forEach(function(r,i){var y=172+i*32;o+=cardR(30,y,740,28,r[3]-.4)+tt(60,y+20,r[0],r[3],16,"nm","start")+tt(190,y+20,r[1],r[3]+.1,15,"cl","start")+tt(560,y+20,r[2],r[3]+.2,15,"hv","start");});
  return o;}}
];
/*L3FIX*/
/* ===== 第3回 構成元素の確認: 図の作り直し(ガラス・水・器具) + 炎色反応の語呂合わせ ===== */
function l3Loc(ox,oy,a,x,y){var r=a*Math.PI/180;return [ox+x*Math.cos(r)-y*Math.sin(r),oy+x*Math.sin(r)+y*Math.cos(r)];}
/* 横向きの試験管(局所座標: 閉じた端が x=0、口が x=Lm、半径18) */
function l3Tube(Lm,inner){var b='M'+Lm+' -18 L18 -18 A18 18 0 0 0 18 18 L'+Lm+' 18';
  return '<path d="'+b+' Z" style="fill:#DCEFF4;fill-opacity:.28;stroke:none"/>'+(inner||'')
   +'<path d="'+b+'" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>'
   +'<rect x="'+(Lm-4)+'" y="-21" width="7" height="42" rx="3" style="fill:#F2F6F8;fill-opacity:.7;stroke:var(--ink);stroke-width:1.8"/>'
   +'<path d="M22 -11 L'+(Lm-12)+' -11" style="stroke:#fff;stroke-width:3;stroke-opacity:.75;stroke-linecap:round"/>'
   +'<path d="M26 12 L'+(Lm-30)+' 12" style="stroke:#fff;stroke-width:1.6;stroke-opacity:.5;stroke-linecap:round"/>';}
var L3POW='<path d="M12 7 Q10 -3 24 -4 L62 -4 L62 17.4 L22 17.6 Q10 16 12 7 Z" style="fill:#F4F0E6;stroke:#D2C9B4;stroke-width:1"/>';
function l3Wire(x1,y1,x2,y2){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/>';}
var L3BL="#BFE3F2";
/* 沈殿がたまる(粒子が落ちて底の山になる) */
function l3Ppt(cx,by,col,t0,rr){var o="",rows=[[4,-10,6.6],[5,-13,6.6],[5,-13,6.6],[4,-10,6.6]],k,i,n=0;
  for(k=0;k<4;k++){var r=rows[k];for(i=0;i<r[0];i++){var ex=cx+r[1]+i*r[2]+(k%2?1.6:-1.6),ey=by-8-k*6.4,sx=cx-14+((n*7)%28),sy=by-rr-8+((n*5)%10),dd=t0+(n%6)*.25;
    o+=G(dd,'<g class="trv" style="--d:'+(dd+.8)+'s;--dur:'+(2+(n%4)*.35)+'s;--mx:'+(ex-sx).toFixed(1)+'px;--my:'+(ey-sy).toFixed(1)+'px"><circle cx="'+sx.toFixed(1)+'" cy="'+sy.toFixed(1)+'" r="3.1" style="fill:'+col+';stroke:var(--ink);stroke-width:.9"/></g>');n++;}}
  return o;}
/* スポイト */
function l3Drop(x,y0,d){return G(d,'<path d="M'+(x-9)+' '+(y0+18)+' C'+(x-10)+' '+(y0-2)+' '+(x+10)+' '+(y0-2)+' '+(x+9)+' '+(y0+18)+' Z" style="fill:#C8383C;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x-6)+'" y="'+(y0+17)+'" width="12" height="5" rx="1.5" style="fill:#8E9499;stroke:var(--ink);stroke-width:1.4"/><path d="M'+(x-5)+' '+(y0+22)+' L'+(x-5)+' '+(y0+44)+' L'+(x-1.2)+' '+(y0+60)+' L'+(x+1.2)+' '+(y0+60)+' L'+(x+5)+' '+(y0+44)+' L'+(x+5)+' '+(y0+22)+' Z" style="fill:#EAF3F7;fill-opacity:.75;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(x-3)+'" y="'+(y0+26)+'" width="2" height="22" rx="1" style="fill:#fff;opacity:.9"/>');}

/* 1 概要 */
L3[1].svg=function(){
  var o=SPD,i;
  o+=cardR(40,50,340,250,.4)+cardR(420,50,340,250,.8);
  o+=tt(210,80,"(a) 炎色反応",12,22,"nm")+tt(590,80,"(b) 沈殿・色の変化",24,22,"nm");
  o+=tt(210,104,"炎の色で元素がわかる",14,14,"cl")+tt(590,104,"沈殿や色の変化で元素がわかる",26,14,"cl");
  [[112,"#F2C200","#F7DC5A","#FFF6C8","Na","黄"],[210,"#E0343B","#F07A7E","#FFE3E3","Li","赤"],[308,"#B06AB3","#D3A0D6","#F5E6F7","K","赤紫"]].forEach(function(b,i){
    o+=G(1.6+i*.2,GW.burner(b[0]-14,262,60,{flame:false}));
    o+=fireF(b[0]-14,203,.7,b[1],b[2],b[3],13+i*.4);
    o+=tt(b[0]-14,288,b[4]+"  "+b[5],13.4+i*.4,16,"nm");});
  [[520,"#fff","白色沈殿",25],[660,"#2B2B2B","黒色沈殿",31]].forEach(function(T,k){
    o+=G(1.6,GW.tube(T[0],262,36,126,{lv:.6,liq:L3BL}));
    o+=l3Ppt(T[0],262,T[1],T[3],17)+tt(T[0],288,T[2],T[3]+1,15,"nm");});
  o+=tg("成分元素",1);
  return o;};
/* 2 炎色反応の実験 */
L3[2].svg=function(){
  var o=SPD,i;
  o+=G(.4,'<polygon points="146,326 330,326 346,314 162,314" style="fill:#C9D0D4;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>');
  o+=G(.4,GW.burner(222,316,98,{flame:false}));
  o+=fireF(222,216,.98,"#BFD8F7","#6FA3EA","#2F58B8",1,.62);
  o+=lab(290,142,"外炎",1.6,"start")+ldr(286,138,246,150,1.8)+lab(290,198,"内炎",1.6,"start")+ldr(286,194,230,196,1.8)+lab(290,298,"ガスバーナー",1.2,"start")+ldr(286,294,252,302,1.4);
  /* 濃塩酸のビーカー+白金線(手順1) */
  o+=G(9,GW.beaker(80,318,84,76,{lv:.5,liq:"#E8F0CC"}));
  o+=lab(80,236,"濃塩酸",9.2,"middle");
  o+=ko(18,G(9.6,'<line x1="146" y1="214" x2="88" y2="296" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><line x1="146" y1="214" x2="164" y2="190" style="stroke:#8A6D52;stroke-width:9;stroke-linecap:round"/><circle cx="86" cy="298" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>'));
  /* 白金線(炎の中) */
  o+=G(18,'<line x1="332" y1="62" x2="246" y2="142" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><line x1="332" y1="62" x2="356" y2="40" style="stroke:#8A6D52;stroke-width:9;stroke-linecap:round"/><circle cx="243" cy="145" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=lab(364,52,"白金線",18.4,"start")+ldr(360,48,300,100,18.6);
  o+=G(27,'<circle cx="243" cy="145" r="5" style="fill:#EDEFF2;stroke:var(--ink);stroke-width:2.4"/>');
  o+=fireF(244,142,.34,"#2EAD6A","#86DFA8","#EFFFF4",38)+lab(176,92,"色のついた小さな炎",38.4,"end",14)+ldr(180,96,236,118,38.6);
  o+=cardR(470,50,300,240,.4);
  [["白金線を濃塩酸で洗う",9],["炎に入れ、色がつかないか確認",18],["試料をつけて外炎に入れる",27],["炎の色を観察する",38]].forEach(function(e,i){var y=108+i*44;o+=num(i+1,494,y,e[1])+tt(514,y+6,e[0],e[1]+.2,15,"cl","start");});
  o+=tt(620,80,"炎色反応の手順",1,16,"hv");
  return o;};
/* 5(沈殿): スポイトで滴下 */
L3[5].svg=function(){
  var o=SPD;
  o+=cardR(30,50,360,250,.4)+cardR(410,50,360,250,.6);
  o+=tt(46,80,"塩素 Cl の検出",10,17,"hv","start")+tt(426,80,"硫黄 S の検出",34,17,"hv","start");
  [[216,"Cl⁻を含む水溶液","AgNO₃水溶液","AgCl(白色沈殿)","#fff",10,18,25],[596,"S²⁻を含む水溶液","酢酸鉛(Ⅱ)水溶液","PbS(黒色沈殿)","#2B2B2B",34,36,42]].forEach(function(c,k){
    var cx=c[0],by=270,w=54,h=138,top=by-h,ly=by-h*.62;
    o+=G(c[5]+.4,GW.tube(cx,by,w,h,{lv:.62,liq:L3BL}));
    o+=lab(cx-58,172,c[1],c[5]+.6,"end",13)+ldr(cx-54,176,cx-w/2+2,196,c[5]+.8);
    o+=l3Drop(cx,86,c[6]);
    o+=lab(cx+36,106,c[2],c[6]+.2,"start",13)+ldr(cx+32,104,cx+10,106,c[6]+.4);
    [0,1,2].forEach(function(j){o+=mvd(cx,150,0,ly-148,1.0,c[6]+1+j*.9,3.4,"#D5DEE6");});
    o+=ko(c[7]+8,G(c[7]-.4,'<ellipse cx="'+cx+'" cy="'+(ly+26)+'" rx="'+(w/2-9)+'" ry="14" style="fill:'+c[4]+';fill-opacity:.3;stroke:none"/>'));
    o+=l3Ppt(cx,by,c[4],c[7],w/2)+tt(cx,294,c[3],c[7]+1.6,14,"nm");});
  return o;};
/* 6(加熱して調べる装置) */
L3[6].svg=function(){
  var o=SPD,A=8,OX=118,OY=150,Lm=172,loc=function(x,y){return l3Loc(OX,OY,A,x,y);},i,p;
  o+=G(.3,spBase(40,322,200)+spRod(64,84,316,8));
  /* 加熱する試験管(口は少し下向き) */
  var pw=l3Tube(Lm,L3POW);
  var stp='<polygon points="'+(Lm-8)+',-13 '+(Lm+11)+',-16 '+(Lm+11)+',16 '+(Lm-8)+',13" style="fill:url(#spRb);stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>';
  var dr=G(38,'<circle cx="'+(Lm-14)+'" cy="13.5" r="2.6" style="fill:#4FA6E4"/><circle cx="'+(Lm-26)+'" cy="14.5" r="2.2" style="fill:#4FA6E4"/><circle cx="'+(Lm-8)+'" cy="14" r="2.2" style="fill:#4FA6E4"/>');
  p=loc(46,0);
  o+=G(.8,spBoss(68,150)+spArm(68,p[0],150));
  o+=G(.8,'<g transform="translate('+OX+' '+OY+') rotate('+A+')">'+pw+stp+dr+'<rect x="40" y="-24" width="12" height="48" rx="3" style="fill:url(#spV);stroke:var(--ink);stroke-width:1.8"/></g>');
  /* 導管 */
  var s0=loc(Lm+11,0),dy=s0[1]+2;
  o+=G(1.6,'<path d="M'+loc(Lm-16,0)[0].toFixed(1)+' '+loc(Lm-16,0)[1].toFixed(1)+' L'+(s0[0]+14)+' '+dy+' L338 '+dy+' L338 292" style="stroke:var(--ink);stroke-width:6;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M'+loc(Lm-16,0)[0].toFixed(1)+' '+loc(Lm-16,0)[1].toFixed(1)+' L'+(s0[0]+14)+' '+dy+' L338 '+dy+' L338 292" style="stroke:#EAF3F7;stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  /* ガスバーナー */
  o+=G(2.4,GW.burner(124,314,90,{flame:false}));
  o+=fireF(124,226,.55,"#BFD8F7","#6FA3EA","#2F58B8",2.8,.62);
  /* 石灰水 */
  o+=G(3,GW.tube(338,314,48,134,{lv:.55,liq:"#D9EEF5"}));
  o+=G(24,'<path d="M315 '+(314-134*.55)+' L315 296 A23 23 0 0 0 361 296 L361 '+(314-134*.55)+' Z" style="fill:#fff;fill-opacity:.82;stroke:none"/>');
  [0,.8,1.6,2.4,3.2,4,4.8].forEach(function(k){o+=mvd(338,290,(k%2?5:-5),-40,1.5,13+k,2.6,"#EAF3F7");});
  /* 発生する気体: 試験管内→導管→石灰水 */
  var q1=loc(60,-4),q2=loc(Lm-18,-4);
  [0,.9,1.8].forEach(function(k){o+=mvd(q1[0].toFixed(1),q1[1].toFixed(1),(q2[0]-q1[0]).toFixed(1),(q2[1]-q1[1]).toFixed(1),1.6,10+k,3,"#C9CED2")+mvd(s0[0]+10,dy,338-s0[0]-10,0,1.2,12.4+k,3,"#C9CED2")+mvd(338,dy+4,0,110,1.4,13.8+k,3,"#C9CED2");});
  /* ラベル */
  o+=lab(366,150,"導管",2.8,"start")+ldr(362,146,342,dy-2,3)+lab(376,246,"石灰水",3.8,"start")+ldr(372,242,364,254,4)+lab(376,284,"白濁する",24.4,"start",14);
  o+=lab(200,78,"試験管(NaHCO₃)",1,"start",15)+ldr(244,84,214,148,1.2)+lab(170,302,"ガスバーナー",2.6,"start",14)+ldr(168,298,150,298,2.8)+lab(20,64,"口は少し下向き",.9,"start",14);
  /* 水の確認 */
  o+=cardR(440,50,330,250,43.6)+tt(605,80,"管口にたまった液体で、水を確認",44,15,"hv");
  o+=G(44.4,'<path d="M486 262 Q526 284 566 262 Z" style="fill:#EAF3F7;fill-opacity:.7;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/><ellipse cx="526" cy="261" rx="40" ry="6" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.4"/>')+G(44.6,'<path d="M498 261 Q526 238 554 261 Z" style="fill:#F6F6F2;stroke:#BFC4C8;stroke-width:1.2"/>');
  o+=G(54,'<path d="M498 261 Q526 238 554 261 Z" style="fill:#3C7AD8;stroke:#2A5FB4;stroke-width:1.2"/>');
  o+=G(50,'<line x1="580" y1="140" x2="540" y2="200" style="stroke:#EAF3F7;stroke-width:6;stroke-linecap:round"/><line x1="580" y1="140" x2="540" y2="200" style="stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-opacity:.8"/>');
  o+=mvd(540,204,-4,36,1.2,50.6,3.4,"#4FA6E4")+mvd(540,204,-4,36,1.2,52,3.4,"#4FA6E4");
  o+=lab(526,126,"硫酸銅(Ⅱ)無水塩",44.8,"middle",14)+lab(526,290,"白 → 青",54.4,"middle",15);
  o+=G(66,'<rect x="640" y="236" width="82" height="22" rx="2" style="fill:#3C7AD8;stroke:var(--ink);stroke-width:1.4"/>')+G(70,'<rect x="640" y="236" width="82" height="22" rx="2" style="fill:#D8453A;stroke:var(--ink);stroke-width:1.4"/>');
  o+=lab(681,126,"塩化コバルト紙",66.4,"middle",14)+lab(681,290,"青 → 赤",70.4,"middle",15);
  return o;};
/* 7(試験管の向き) */
L3[7].svg=function(){
  var o=SPD,SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=cardR(30,50,360,246,.4)+cardR(410,50,360,246,.6);
  o+=tt(210,84,"口を下に向ける",1,18,"hv")+tt(590,84,"口を上に向ける",1,18,"hv");
  o+=G(8,'<circle cx="360" cy="84" r="14" style="fill:var(--accent)"/><text x="360" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=G(20,'<circle cx="740" cy="84" r="14" style="fill:#C8203F"/><text x="740" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  var TB=l3Tube(150,L3POW);
  o+=G(.8,'<g transform="translate(76 156) rotate(12)">'+TB+'</g>');
  o+=G(.8,'<g transform="translate(456 214) rotate(-12)">'+TB+'</g>');
  o+=G(1.2,GW.burner(98,270,50,{flame:false})+fireF(98,220,.4,"#BFD8F7","#6FA3EA","#2F58B8",null,.62));
  o+=G(1.2,GW.burner(478,276,40,{flame:false})+fireF(478,236,.4,"#BFD8F7","#6FA3EA","#2F58B8",null,.62));
  var m1=l3Loc(76,156,12,140,14),m2=l3Loc(456,214,-12,140,14);
  o+=G(9,'<circle cx="'+m1[0].toFixed(1)+'" cy="'+m1[1].toFixed(1)+'" r="3" style="fill:#4FA6E4"/>');
  [0,1,2].forEach(function(k){o+=mvd(m1[0].toFixed(1),(m1[1]+4).toFixed(1),10,50,1.5,12+k*1.2,3.2,"#4FA6E4");});
  o+=G(21,'<circle cx="'+m2[0].toFixed(1)+'" cy="'+m2[1].toFixed(1)+'" r="3" style="fill:#4FA6E4"/>');
  [0,1,2].forEach(function(k){o+=G(22+k*2,'<g class="trv" style="--d:'+(22+k*2)+'s;--dur:6s;--mx:'+(-100*Math.cos(12*Math.PI/180)).toFixed(1)+'px;--my:'+(100*Math.sin(12*Math.PI/180)).toFixed(1)+'px"><circle cx="'+m2[0].toFixed(1)+'" cy="'+m2[1].toFixed(1)+'" r="3.2" style="fill:#4FA6E4"/></g>');});
  o+=G(33,'<path d="M440 196 L448 206 L442 214 L450 224 L444 232" style="stroke:#C8203F;stroke-width:3;fill:none;stroke-linecap:round"/><text x="590" y="130" style="font:700 20px var(--sans);fill:#C8203F" text-anchor="middle">割れる!</text>');
  o+=lab(176,290,"水は口から外へ",9,"start")+lab(548,290,"水が熱い底へもどる",21,"start");
  return o;};

/* ===== 炎色反応の語呂合わせ(7色の次に入れる) ===== */
var GORO={d:66,caps:[[0,"炎色反応の7つの色を、語呂合わせで覚えましょう。"],[6,"「"+'<b class="ckw">リアカー</b> <b class="ckw">なき</b> <b class="ckw">K村</b> <b class="ckw">動力</b> <b class="ckw">借りようと</b> <b class="ckw">するもくれない</b> <b class="ckw">馬力</b>'+"」です。"],[16,"リアカー。Li は赤です。リ・アカー、で Li と赤(アカ)です。"],[22,"なき。Na は黄です。ナ・キ、で Na と黄(キ)です。"],[28,"K村。K は赤紫です。ケー・むら、で K と紫(ムラサキ)です。"],[34,"動力。Cu は青緑です。銅(ドウ)・りょく、で Cu と緑(リョク)です。"],[40,"借りようと。Ca は橙赤です。カ・り・よう・と、で Ca と橙(トウ)です。"],[47,"するもくれない。Sr は紅です。スル、で Sr と紅(クレナイ)です。"],[54,"馬力。Ba は黄緑です。バ・りょく、で Ba と黄緑です。"],[60,"この語呂合わせで、7つの元素の炎色反応をまとめて覚えられます。"]],
 svg:function(){
  var o=SPD,E=[["Li","赤","#E0343B","#F07A7E","#FFE3E3","リアカー","Li・赤(アカ)",16],["Na","黄","#F2C200","#F7DC5A","#FFF6C8","なき","Na・黄(キ)",22],["K","赤紫","#B06AB3","#D3A0D6","#F5E6F7","K村","K・紫(ムラ)",28],["Cu","青緑","#1FAF9A","#6AD7C6","#DFF8F3","動力","銅(ドウ)・緑(リョク)",34],["Ca","橙赤","#F08A24","#F7B86A","#FFE9CC","借りようと","Ca・橙(トウ)",40],["Sr","紅","#C2185B","#E16A97","#FADCE8","するもくれない","Sr(スル)・紅(クレナイ)",47],["Ba","黄緑","#9CC23A","#C6DE7C","#F0F8D8","馬力","Ba(バ)・緑(リョク)",54]];
  var x=40,sz=17,gap=14,ch=[];
  E.forEach(function(e){var w=wl12(e[5],sz);ch.push([x,w]);x+=w+gap;});
  var tot=x-gap-40,off=(720-tot)/2;
  o+=cardR(20,44,760,50,.4);
  E.forEach(function(e,i){var cx=ch[i][0]+off,w=ch[i][1];
    o+=tt(cx+w/2,76,e[5],6+i*.4,sz,"nm")+G(6+i*.4,'<rect x="'+cx+'" y="82" width="'+w+'" height="4" rx="2" style="fill:'+e[2]+'"/>');});
  E.forEach(function(e,i){var x0=14+i*110,cx=x0+51,te=e[7];
    o+=cardR(x0,104,102,200,.5+i*.1);
    o+=tt(cx,130,e[5],te,e[5].length>6?12:15,"hv")+tt(cx,150,e[6].split("・")[0],te+.3,12,"cl")+tt(cx,168,e[6].split("・")[1],te+.3,12,"cl");
    o+=fireF(cx,252,.56,e[2],e[3],e[4],.8+i*.1);
    o+=tt(cx,276,e[0],.9+i*.1,22,"nm")+tt(cx,296,e[1],te+.4,15,"hv");
    var hr='<rect x="'+(x0-3)+'" y="101" width="108" height="206" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>';
    o+=(i<6)?ko(te+6,G(te,hr)):G(te,hr);});
  o+=tg("語呂合わせ",1);
  return o;}};

/* 4 炎色反応のしくみ(補足): 炎の中の原子で電子が上がり、もどるときに光が出る。つづいて元素ごとの違い、花火 */
(function(){
var KWd=function(t){return '<b class="ckw">'+t+'</b>';};
L3[4].d=46;
L3[4].caps=[[0,"なぜ炎に色がつくのでしょうか。炎の中の原子は、熱せられると、"+KWd("エネルギーの高い状態")+"になります。"],[11,"そのあと、もとの"+KWd("安定した状態")+"にもどるとき、受け取ったエネルギーを、"+KWd("光")+"として放出します。"],[22,"放出されるエネルギーは元素によって違うので、"+KWd("光の色")+"も元素によって変わります。"],[34,"花火の色は、この炎色反応を利用しています。"]];
L3[4].svg=function(){
  var o="",i,k,AX=92,AY=162,YH=112,YL=250,EX=603;
  var ink="stroke:var(--ink);stroke-width:2.2";
  /* ---- 0〜22秒: 炎の中の原子(左)とエネルギーの図(右) ---- */
  var A=cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3);
  A+=G(.3,GW.burner(AX,262,60,{flame:false}))+fireF(AX,203,.8,"#F2C200","#F7DC5A","#FFF6C8",.4);
  /* 炎の中の一部を拡大して、原子を見る */
  var AX2=272;
  A+=G(.6,'<circle cx="'+AX+'" cy="170" r="13" style="fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:3 3"/><path d="M'+(AX+10)+' 160 L'+(AX2-52)+' 100 M'+(AX+10)+' 180 L'+(AX2-52)+' 220" style="stroke:var(--line);stroke-width:1.6;stroke-dasharray:4 4;fill:none"/>');
  A+=G(.8,'<circle cx="'+AX2+'" cy="'+AY+'" r="76" style="fill:#FDFDFB;stroke:var(--ink);stroke-width:2"/><circle cx="'+AX2+'" cy="'+AY+'" r="62" style="fill:none;stroke:#7B8A92;stroke-width:1.6;stroke-dasharray:4 4"/><circle cx="'+AX2+'" cy="'+AY+'" r="30" style="fill:none;stroke:var(--ink);stroke-width:1.8"/><circle cx="'+AX2+'" cy="'+AY+'" r="9" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.6"/>');
  A+=tt(AX2,AY-86,"炎の中の原子(拡大)",.8,15,"hv");
  var edot=function(x,y,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+s+'" style="fill:#3F86D6;stroke:var(--ink);stroke-width:1.6"/>';};
  A+=ko(11.4,G(.9,'<g class="trv" style="--d:5s;--dur:1.4s;--mx:32px;--my:0px">'+edot(AX2+30,AY,7.5)+'</g>'));
  A+=G(11.2,'<g class="trv" style="--d:12s;--dur:1.2s;--mx:-32px;--my:0px">'+edot(AX2+62,AY,7.5)+'</g>');
  A+=G(12.4,'<g class="trv" style="--d:12.4s;--dur:3s;--mx:84px;--my:0px"><path d="M'+(AX2+76)+' '+AY+' q8 -13 16 0 t16 0 t16 0" style="fill:none;stroke:#F2B800;stroke-width:3.6;stroke-linecap:round"/></g>');
  A+=tt(436,AY-34,"光を放出",13.6,16,"hv");
  /* 右: エネルギーの高さ */
  A+=tt(650,76,"エネルギーの高さ",.3,15,"hv");
  A+=G(.5,'<line x1="556" y1="'+YH+'" x2="650" y2="'+YH+'" style="'+ink+'"/><line x1="556" y1="'+YL+'" x2="650" y2="'+YL+'" style="'+ink+'"/>');
  A+=lab(658,YH+5,"高い状態",.6,"start",13)+lab(658,YL+5,"安定した状態",.6,"start",13);
  A+=ko(11.4,G(.6,'<g class="trv" style="--d:5s;--dur:1.4s;--mx:0px;--my:'+(YH-YL+9)+'px">'+edot(EX,YL-9,8)+'</g>'));
  A+=G(11.2,'<g class="trv" style="--d:12s;--dur:1.2s;--mx:0px;--my:'+(YL-YH-9)+'px">'+edot(EX,YH+9,8)+'</g>');
  A+=G(5,'<path d="M575 232 L575 134 M567 144 L575 134 L583 144" style="fill:none;stroke:#E8651A;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>')+tt(566,188,"吸収",5.2,14,"cl","end");
  A+=G(12.4,'<path d="M634 134 L634 232 M626 222 L634 232 L642 222" style="fill:none;stroke:#F2B800;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>')+tt(642,188,"光",12.6,14,"cl","start");
  o+=A;
  o=cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3)+ko(21.6,o.replace(cardR(30,50,480,250,.3)+cardR(530,50,240,250,.3),""));
  /* ---- 22〜34秒: 元素ごとに、エネルギーの差が違う ---- */
  var T=[["Li","赤","#E0343B",176,"小"],["Na","黄","#F2B800",138,"中"],["Cu","青緑","#1FAF9A",100,"大"]];
  var B="";
  T.forEach(function(e,j){var cx=105+j*165,d0=22.4+j*.9;
    B+=ko(33.6,G(d0,'<line x1="'+(cx-52)+'" y1="'+e[3]+'" x2="'+(cx+52)+'" y2="'+e[3]+'" style="'+ink+'"/><line x1="'+(cx-52)+'" y1="'+YL+'" x2="'+(cx+52)+'" y2="'+YL+'" style="'+ink+'"/><path d="M'+cx+' '+(e[3]+8)+' L'+cx+' '+(YL-8)+' M'+(cx-8)+' '+(YL-18)+' L'+cx+' '+(YL-8)+' L'+(cx+8)+' '+(YL-18)+'" style="fill:none;stroke:'+e[2]+';stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>'));
    B+=ko(33.6,tt(cx,YL+30,e[0]+"  "+e[1],d0+.4,17,"nm"));
    B+=ko(33.6,G(d0+.6,'<text x="'+(cx+12)+'" y="'+Math.round((e[3]+YL)/2+5)+'" class="cl" style="font-size:13px">差 '+e[4]+'</text>'));});
  B+=ko(33.6,tt(270,78,"放出するエネルギー(差)が元素ごとに違う",22.2,15,"hv"));
  o+=B;
  var C=ko(33.6,tt(650,76,"光の色",22.4,16,"hv"));
  T.forEach(function(e,j){var y=118+j*58;C+=ko(33.6,flameIc(566,y+16,.9,e[2],23+j*.9)+tt(594,y+8,e[0]+"  "+e[1]+"色",23.2+j*.9,16,"nm","start")+tt(594,y+28,"差 "+e[4]+"",23.4+j*.9,13,"cl","start"));});
  o+=C;
  /* ---- 34〜46秒: 花火 ---- */
  var F=[[110,170,"#E0343B","Sr"],[228,222,"#F2B800","Na"],[336,150,"#2FAE5A","Ba"],[438,214,"#2F6BD6","Cu"]];
  o+=tt(270,78,"花火は、炎色反応を利用しています",34,15,"hv");
  F.forEach(function(f,j){var d0=34.4+j*.5;
    for(k=0;k<12;k++){var a=k/12*Math.PI*2;o+=G(d0,'<circle cx="'+(f[0]+Math.cos(a)*32).toFixed(1)+'" cy="'+(f[1]+Math.sin(a)*32).toFixed(1)+'" r="4" style="fill:'+f[2]+'"/><circle cx="'+(f[0]+Math.cos(a+.26)*18).toFixed(1)+'" cy="'+(f[1]+Math.sin(a+.26)*18).toFixed(1)+'" r="3" style="fill:'+f[2]+'"/>');}
    o+=G(d0,'<circle cx="'+f[0]+'" cy="'+f[1]+'" r="4.6" style="fill:'+f[2]+'"/>');});
  o+=tt(650,76,"花火の色",34.2,16,"hv");
  [["赤","Sr","#E0343B"],["黄","Na","#F2B800"],["緑","Ba","#2FAE5A"],["青","Cu","#2F6BD6"]].forEach(function(e,j){var y=116+j*42;
    o+=G(34.6+j*.5,'<circle cx="566" cy="'+y+'" r="11" style="fill:'+e[2]+';stroke:var(--ink);stroke-width:1.4"/>')+tt(592,y+6,e[0]+"  "+e[1],34.8+j*.5,17,"nm","start");});
  return o;};
})();

/*L3FIXend*/
addHd2(L3,1,[[0,999,"成分元素"]]);
addHd2(L3,2,[[0,999,"炎色反応"]]);
addHd2(L3,3,[[0,999,"炎色反応の色"]]);
addHd2(L3,4,[[0,999,"炎色反応のしくみ"]]);
addHd2(L3,5,[[0,999,"沈殿反応"]]);
addHd2(L3,6,[[0,999,"C・Hの確認"]]);
addHd2(L3,7,[[0,999,"試験管の向き"]]);
addHd2(L3,8,[[0,999,"基本例題2"]]);
addHd2(L3,9,[[0,999,"確認問題"]]);
addHd2(L3,10,[[0,999,"まとめ"]]);
/* 第3回: 「炎色反応のしくみ」(4)は補足(補3)へ。例題・問題の場面(8,9)は、動画内で選んで答える最後の5問に組みこむため外す */
var L3S=[
{d:8,caps:[[0,"ここは発展・補足です。炎色反応が起こるしくみと前の7つ以外の元素を紹介します。"]],svg:title1("炎色反応のしくみ・そのほかの元素")},
L3[4],
{d:42,caps:[[0,"炎色反応を示す元素はほかにもあります。入試では前の7つを覚えれば十分ですが、いくつか紹介します。"],[8,"ルビジウム Rb は赤紫色です。"],[14,"セシウム Cs は青紫色です。"],[20,"インジウム In は藍色です。"],[26,"タリウム Tl は緑色です。"],[33,"いっぽう、マグネシウム Mg やアルミニウム Al は、炎色反応を示しません。"]],
 svg:function(){
  var o="",E=[["Rb","ルビジウム","赤紫","#B8326E","#DB78A6","#F8DCE9",8],["Cs","セシウム","青紫","#6A4FC8","#A290E8","#E8E2FA",14],["In","インジウム","藍","#2F4BB0","#7088DA","#DDE4F8",20],["Tl","タリウム","緑","#2EAD6A","#86DFA8","#EFFFF4",26]];
  o+=cardR(20,48,760,52,.3)+tt(40,82,"前の7つ",.5,15,"cl","start");
  [["Li","#E0343B"],["Na","#F2C200"],["K","#B06AB3"],["Cu","#1FAF9A"],["Ca","#F08A24"],["Sr","#C2185B"],["Ba","#9CC23A"]].forEach(function(e,i){var x=170+i*84;o+=G(.8+i*.1,'<circle cx="'+x+'" cy="74" r="17" style="fill:'+e[1]+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="80" text-anchor="middle" style="font:700 15px var(--sans);fill:#fff">'+e[0]+'</text>');});
  E.forEach(function(e,i){var x=20+i*152,cx=x+70,te=e[6];
    o+=cardR(x,112,140,190,te-.4)+tt(cx,148,e[0],te,26,"nm")+tt(cx,168,e[1],te+.1,e[1].length>5?11:12.5,"cl");
    o+=fireF(cx,262,.72,e[3],e[4],e[5],te+.4)+tt(cx,290,e[2],te+.6,18,"hv");});
  o+=cardR(628,112,140,190,32.6)+tt(698,148,"Mg・Al",33,22,"nm")+G(33.4,'<path d="M698 262 C674 262 664 236 674 212 C680 198 692 192 694 178 C706 192 712 200 718 214 C732 236 722 262 698 262 Z" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4"/>')+tt(698,290,"色がつかない",33.6,15,"hv");
  return o;}}
];
addHd2(L3S,2,[[0,999,"そのほかの元素"]]);
addHd2(L3S,0,[[0,999,"発展・補足"]]);
L3.splice(8,2);
L3.splice(4,1);
/*L3GORO*/L3.splice(4,0,GORO);addHd2(L3,4,[[0,999,"炎色反応の語呂合わせ"]]);
/* ========== 第4回 状態変化と熱運動 ========== */
function ptc(x,y,r,col,d,mx,my,dur){return G(d,'<g class="jit" style="--d:'+d+'s;--mx:'+mx+'px;--my:'+my+'px;--dur:'+dur+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g>');}
/* 壁にあたって跳ね返りながら動く粒子(長方形 x0..x1, y0..y1 の中。速さ vx,vy は 1秒あたりの距離。sx,sy は最初の位置) */
function bnc(x0,y0,x1,y1,r,col,d,vx,vy,sx,sy){
  var W=x1-x0-2*r,H=y1-y0-2*r,px=W/vx,py=H/vy,fx=Math.min(1,Math.max(0,(sx-x0-r)/W)),fy=Math.min(1,Math.max(0,(sy-y0-r)/H));
  return G(d,'<g class="bx" style="--d:'+d+'s;--rx:'+W.toFixed(1)+'px;--px:'+px.toFixed(2)+'s;--ph:'+(fx*px).toFixed(2)+'s"><g class="by" style="--d:'+d+'s;--rx:'+H.toFixed(1)+'px;--px:'+py.toFixed(2)+'s;--ph:'+(fy*py).toFixed(2)+'s"><circle cx="'+(x0+r)+'" cy="'+(y0+r)+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g></g>');
}
/* 分子の図(mol)などを、壁で跳ね返りながら動かす。inner は原点(0,0)中心で描いたもの */
function bncG(x0,y0,x1,y1,r,d,vx,vy,sx,sy,inner){
  var W=x1-x0-2*r,H=y1-y0-2*r,px=W/vx,py=H/vy,fx=Math.min(1,Math.max(0,(sx-x0-r)/W)),fy=Math.min(1,Math.max(0,(sy-y0-r)/H));
  return G(d,'<g class="bx" style="--d:'+d+'s;--rx:'+W.toFixed(1)+'px;--px:'+px.toFixed(2)+'s;--ph:'+(fx*px).toFixed(2)+'s"><g class="by" style="--d:'+d+'s;--rx:'+H.toFixed(1)+'px;--px:'+py.toFixed(2)+'s;--ph:'+(fy*py).toFixed(2)+'s"><g transform="translate('+(x0+r)+' '+(y0+r)+')">'+inner+'</g></g></g>');
}
function bpos(lo,hi,r,v,s,t){var W=hi-lo-2*r,px=W/v,f=Math.min(1,Math.max(0,(s-lo-r)/W)),u=((f*px+t)/px)%2;return lo+r+W*(u<=1?u:2-u);}
function lcg(seed){var s=seed;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
function ok(x,y,good,d){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="14" style="fill:'+(good?'var(--accent)':'#C8203F')+'"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(good?'○':'×')+'</text>');}
var L4=[
{d:6,caps:[[0,"第4回は物質の三態と粒子の熱運動、そして水の状態変化を学びます。"]],svg:title1("三態・熱運動・絶対温度・加熱曲線")},
/* 1 三態 */
{d:54,caps:[[0,"物質は温度や圧力によって、固体、液体、気体の3つの状態をとります。この3つの状態を物質の三態といいます。"],[10,"固体では粒子は一定の位置に固定されて、小さく振動しています。体積は一定です。"],[24,"液体では粒子は位置を変えながら、ゆっくり動いています。容器の下にたまり、体積は一定です。"],[38,"気体では粒子は自由に飛びまわっています。容器いっぱいに広がります。"],[48,"三態の間で状態が変わることを状態変化といいます。"]],
 svg:function(){
  var o="",R=lcg(7);
  var names=["固体","液体","気体"],T=[["位置が固定され、小さく振動","体積は一定"],["位置を変えながら、ゆっくり動く","体積は一定"],["自由に飛びまわる","容器いっぱいに広がる"]];
  var D=[8,22,36];
  names.forEach(function(n,i){var x0=20+i*260;
    o+=cardR(x0,50,240,252,D[i]-8+.4)+tt(x0+120,84,n,D[i]-7,26,"nm");
    if(i===1)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104" style="'+KS+'"/><rect x="'+(x0+31)+'" y="140" width="178" height="77" style="fill:#BFE0F0;opacity:.6"/>');
    if(i===2)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104 Z" style="'+KS+'"/>');
    if(i===0){for(var r=0;r<4;r++)for(var c=0;c<5;c++)o+=ptc(x0+56+c*32,128+r*22,5.5,"#9DB7E8",D[i]-5+(r*5+c)*.04,1.2,1,.12+((r+c)%3)*.02);}
    if(i===1){for(var k=0;k<24;k++)o+=bnc(x0+32,142,x0+208,217,5.5,"#9DB7E8",D[i]-5+k*.03,12+(k%4)*3,8+(k%3)*3,x0+44+((k%8)*20)+(R()*6-3),156+Math.floor(k/8)*22+(R()*6-3));}
    if(i===2){var P=[[44,120,150,110],[190,126,120,150],[60,196,170,90],[180,200,130,130],[116,116,110,170],[120,200,190,100],[40,160,140,120],[150,150,100,140],[90,170,130,110],[60,126,150,90]];P.forEach(function(q,k){o+=bnc(x0+31,106,x0+209,216,5,"#9DB7E8",D[i]-5+k*.05,q[2]*.8,q[3]*.8,x0+q[0],q[1]);});}
    T[i].forEach(function(t,k){o+=tt(x0+120,244+k*20,t,D[i]+.5+k*.5,14,"cl");});
  });
  o+=tg("物質の三態",.4);
  return o;}},
/* 2 状態変化の名称 */
{d:64,caps:[[0,"三態の間の状態変化にはそれぞれ名前があります。状態変化では物質の種類は変わりません。このような変化を物理変化といいます。"],[12,"固体が液体になる変化を融解、その逆を凝固といいます。融解が起こる温度が融点、凝固が起こる温度が凝固点で同じ温度です。"],[26,"液体が気体になる変化を蒸発、その逆を凝縮といいます。"],[36,"固体が液体にならずに直接気体になる変化を昇華といいます。その逆に気体が直接固体になる変化は、凝華といいます。"],[50,"昇華しやすい物質はドライアイス、ヨウ素、ナフタレンです。入試で問われます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var B=[[40,"固体","#9DB7E8"],[330,"液体","#BFE0F0"],[620,"気体","#EAF3F7"]];
  B.forEach(function(b,i){o+=G(.4+i*.4,'<rect x="'+b[0]+'" y="150" width="140" height="90" rx="12" style="fill:'+b[2]+';stroke:var(--ink);stroke-width:2"/><text x="'+(b[0]+70)+'" y="206" text-anchor="middle" class="nm" style="font-size:28px">'+b[1]+'</text>');});
  /* 融解/凝固 */
  o+=arr1(190,176,320,13)+tt(255,164,"融解",13.2,18,"hv")+G(13.4,'<path d="M320 214 L192 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M180 214 L192 207 L192 221 Z" style="fill:var(--ink)"/>')+tt(255,240,"凝固",13.6,18,"hv");
  o+=arr1(480,176,610,27)+tt(545,164,"蒸発",27.2,18,"hv")+G(27.4,'<path d="M610 214 L482 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M470 214 L482 207 L482 221 Z" style="fill:var(--ink)"/>')+tt(545,240,"凝縮",27.6,18,"hv");
  /* 昇華: 上の弧 / 凝華: 下の弧 */
  o+=G(38,'<path d="M110 146 C110 50 690 50 690 140" style="stroke:var(--flame);stroke-width:3;fill:none"/><path d="M690 148 L682 134 L698 134 Z" style="fill:var(--flame)"/>')+tt(400,76,"昇華(固体→気体)",38.4,20,"hv");
  o+=G(42,'<path d="M690 246 C690 340 110 340 110 252" style="stroke:var(--accent);stroke-width:3;fill:none"/><path d="M110 244 L102 258 L118 258 Z" style="fill:var(--accent)"/>')+tt(400,310,"凝華(気体→固体)",42.4,20,"hv");
  o+=tt(255,268,"(同じ温度: 融点=凝固点)",16,14,"cl");
  o+=tg("状態変化",1);
  return o;}},
/* 3 拡散 */
{d:40,caps:[[0,"物質をつくる粒子は固体、液体、気体のどの状態でもたえず動いています。粒子の振動や直進などの運動を熱運動といいます。"],[12,"気体では粒子が熱運動によって、空間へ広がっていきます。この現象を拡散といいます。においが広がるのも拡散です。"],[28,"熱運動は気体の状態で最も激しくなります。固体では位置は固定されたまま、振動する程度です。"]],
 svg:function(){
  var o="",R=lcg(11);
  o+=cardR(30,60,500,240,.4);
  o+=ko(28,G(.6,'<rect x="50" y="76" width="460" height="208" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>'));
  for(var k=0;k<22;k++){var sx=62+R()*80,sy=96+R()*168,vx=110+R()*60,vy=90+R()*60,d0=2+k*.05,vx2=vx*1.1,
      x1=bpos(52,150,4.5,vx,sx,14-d0),y1=bpos(78,282,4.5,vy,sy,14-d0);
    o+=ko(14,bnc(52,78,150,282,4.5,"#C69B5E",d0,vx,vy,sx,sy))+ko(28,bnc(52,78,508,282,4.5,"#C69B5E",14,vx2,vy,x1,y1));}
  o+=ko(14,G(.6,'<line x1="152" y1="77" x2="152" y2="283" style="stroke:var(--ink);stroke-width:4"/>')+tt(174,100,"しきり",.8,15,"hv","start")+tt(174,122,"(中の粒子は左だけ)",1,13,"cl","start"));
  o+=ko(20,G(14,tt(300,160,"しきりを外すと…",14,15,"hv")));
  o+=ko(28,tt(280,52,"気体の粒子が広がる(拡散)",14,15,"cl"));
  /* 28秒〜: 状態による熱運動の違い(固体は小さく振動、液体はすべる、気体は飛びまわる) */
  var bx0=[50,215,380],bw=150,by=100,bh=136,e,q;
  [["固体","小さく振動"],["液体","位置を変えて動く"],["気体","飛びまわる"]].forEach(function(n,i){
    var x=bx0[i],g=28+i*3,r=0;q=tt(x+75,88,n[0],g,20,"hv")+G(g,'<rect x="'+x+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
    if(i===1)q+=G(g,'<rect x="'+(x+1)+'" y="140" width="'+(bw-2)+'" height="95" style="fill:#BFE0F0;opacity:.6"/>');
    if(i===0)for(e=0;e<12;e++)q+=ptc(x+30+(e%4)*30,124+Math.floor(e/4)*34,4.5,"#9DB7E8",g+.3+e*.03,1.1,.9,.11+(e%3)*.02);
    if(i===1)for(e=0;e<12;e++)q+=bnc(x+1,141,x+bw-1,by+bh-1,4.5,"#9DB7E8",g+.3+e*.03,11+(e%4)*3,8+(e%3)*3,x+22+(e%4)*36+(e*7%9)-4,160+Math.floor(e/4)*28);
    if(i===2){[[24,118,150,110],[126,122,120,160],[28,214,170,100],[124,216,130,140],[76,112,110,180]].forEach(function(t,k){q+=bnc(x+1,by+1,x+bw-1,by+bh-1,4.5,"#9DB7E8",g+.3+k*.04,t[2]*.8,t[3]*.8,x+t[0],t[1]);});}
    q+=tt(x+75,262,n[1],g+.6,15,"cl");
    o+=q;
  });
  o+=tt(280,288,"熱運動:  小 → 大",34,16,"hv");
  o+=cardR(550,60,230,240,.6);
  [["熱運動","粒子の振動・直進などの運動",1],["拡散","熱運動で粒子が広がる現象",14],["最も激しいのは","気体の状態",28]].forEach(function(r,i){var y=92+i*52;o+=tt(565,y,r[0],r[2]+.2,15,"hv","start")+tt(565,y+22,r[1],r[2]+.6,14,"cl","start");});
  return o;}},
/* 4 温度 */
{d:48,caps:[[0,"同じ状態でも温度が高いほど、粒子の熱運動は激しくなります。"],[12,"熱運動の大きさを表す尺度が絶対温度です。単位はケルビンで記号は K です。"],[22,"セルシウス温度 t ℃ から絶対温度 T K へはT = t + 273 で変換します。0℃は273 K、100℃は373 K です。"],[34,"−273℃は 0 K で絶対零度といいます。熱運動が停止するとみなされる温度で、これより低い温度は存在しません。"]],
 svg:function(){
  var o="",R=lcg(5);
  [[30,"低温",.5,4,3,.9],[250,"高温",3,22,16,.25]].forEach(function(b,i){
    o+=cardR(b[0],60,200,230,b[2]-.2)+tt(b[0]+100,92,b[1],b[2],20,"hv");
    o+=G(b[2],'<rect x="'+(b[0]+14)+'" y="108" width="172" height="164" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
    for(var k=0;k<8;k++)o+=bnc(b[0]+15,109,b[0]+185,271,5,i?"#E8651A":"#9DB7E8",b[2]+.2+k*.05,(i?230:36)*(1+.15*(k%3)),(i?190:30)*(1-.1*(k%2)),b[0]+40+(k%4)*38+R()*6,140+Math.floor(k/4)*72+R()*10);
  });
  o+=cardR(470,60,310,230,12);
  o+=G(12.4,'<line x1="520" y1="80" x2="520" y2="270" style="stroke:var(--ink);stroke-width:3"/>');
  [[256,"0 K","−273℃ 絶対零度",34],[188,"273 K","(0℃)",22],[130,"373 K","(100℃)",22.6]].forEach(function(t,i){o+=G(t[3]-.4,'<line x1="510" y1="'+t[0]+'" x2="530" y2="'+t[0]+'" style="stroke:var(--ink);stroke-width:3"/>')+tt(545,t[0]-2,t[1],t[3],20,"nm","start")+tt(545,t[0]+18,t[2],t[3]+.3,14,"cl","start");});
  o+=tt(630,100,"T[K] = t[℃] + 273",22.8,18,"hv");
  return o;}},
/* 5 加熱曲線 */
{d:64,caps:[[0,"1.013×10⁵ Pa のもとで、一定量の氷に熱を加え続けたときの温度の変化を見ます。"],[8,"氷の温度は上がっていき、0℃になると融解が始まります。この温度が融点です。"],[19,"融解しているあいだは氷と水が混じっていて、温度は0℃のまま変わりません。加えた熱が粒子を固定している引力にうち勝つために使われるからです。"],[34,"すべて水になると再び温度が上がります。"],[43,"100℃になると沸騰が始まります。この温度が沸点です。沸騰しているあいだも温度は100℃で一定です。"],[56,"すべて水蒸気になるとまた温度が上がります。"]],
 svg:function(){
  var o="";
  o+=G(.3,'<line x1="76" y1="40" x2="76" y2="296" style="stroke:var(--ink);stroke-width:2.5"/><line x1="76" y1="296" x2="610" y2="296" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(98,60,"温度",.5,15,"mut","middle")+tt(610,320,"加えた熱量",.5,15,"mut","end");
  o+=G(.6,'<line x1="70" y1="232" x2="610" y2="232" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/><line x1="70" y1="112" x2="610" y2="112" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>')+tt(66,237,"0℃",.7,15,"cl","end")+tt(66,117,"100℃",.7,15,"cl","end");
  function seg(d,dur,pts,col){return '<path d="'+pts+'" pathLength="1" class="draw" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:5;fill:none;stroke-linecap:round"/>';}
  var SG=[[8,5,90,270,170,232,"#4A7FD6"],[13,21,170,232,300,232,"#2E9E6B"],[34,9,300,232,390,112,"#4A7FD6"],[43,13,390,112,520,112,"#2E9E6B"],[56,6,520,112,600,52,"#4A7FD6"]];
  SG.forEach(function(s,k){o+=seg(s[0],s[1],"M"+s[2]+" "+s[3]+" L"+s[4]+" "+s[5],s[6]);
    var nx=SG[k+1]?SG[k+1][0]:64;
    o+=ko(nx,G(k?s[0]:.8,'<g class="trv" style="--d:'+s[0]+'s;--dur:'+s[1]+'s;--mx:'+(s[4]-s[2])+'px;--my:'+(s[5]-s[3])+'px"><circle cx="'+s[2]+'" cy="'+s[3]+'" r="7" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/></g>'));});
  o+=tt(112,240,"氷",8.5,16,"hv","middle")+tt(235,252,"氷+水(融解)",19,15,"hv","middle")+tt(385,200,"水",36,16,"hv","middle")+tt(455,134,"水+水蒸気(沸騰)",46,15,"hv","middle")+tt(535,84,"水蒸気",58,16,"hv","middle");
  o+=tt(250,278,"融点 0℃",14,15,"cl","middle")+tt(455,98,"沸点 100℃",44,15,"cl","middle");
  /* 右: 水分子のようす。グラフの進みに合わせて、温度と分子の動きが変わる */
  (function(){
    var rr=lcg(41),i,c,r,n,q="",base=[],liq=[],rot=[],ts=[],te=[],SC=.45;
    for(i=0;i<9;i++){c=i%3;r=Math.floor(i/3);base.push([672+c*30,196+r*22]);liq.push([662+c*42+(rr()-.5)*14,206+r*16+(rr()-.5)*6]);rot.push(Math.round((rr()-.5)*70));ts.push(21+i*1.1);te.push(21+i*1.1+3.5);}
    var M=function(d){return function(x,y,k){return mol("H2O",x,y,SC,d,rot[k]);};};
    var vb=function(ax,dur,d,inner){return '<g class="vib" style="--ax:'+ax+'px;--ay:'+ax+'px;--dur:'+dur+'s;--d:'+d+'s">'+inner+'</g>';};
    q+=cardR(626,36,158,262,.4)+tt(705,56,"いまの温度",.5,12,"mut");
    q+=G(.6,'<rect class="glass" x="640" y="98" width="130" height="154" rx="8"/>');
    /* 温度の表示 */
    var T=[[.8,8,"−3℃"],[8,9.7,"−3℃"],[9.7,11.4,"−2℃"],[11.4,13,"−1℃"],[13,34,"0℃"]],k;
    for(k=1;k<=10;k++)T.push([34+(k-1)*.9,k<10?34+k*.9:56,(k*10)+"℃"]);
    [[56,58,"110℃"],[58,60,"120℃"],[60,64,"130℃"]].forEach(function(t){T.push(t);});
    T.forEach(function(t,m){q+=(m===0?G(t[0],ko(t[1],tt(705,86,t[2],t[0],24,"hv"))):G(t[0],ko(t[1],tt(705,86,t[2],t[0],24,"hv"))));});
    /* 氷: 引力(破線)で固定され、温度が上がるほど振動が激しくなる */
    var bonds=[],bi=0;
    for(i=0;i<9;i++){c=i%3;r=Math.floor(i/3);
      if(c<2)bonds.push([base[i][0]+9,base[i][1],base[i+1][0]-9,base[i+1][1],Math.min(ts[i],ts[i+1])-.3]);
      if(r<2)bonds.push([base[i][0],base[i][1]+7,base[i+3][0],base[i+3][1]-7,Math.min(ts[i],ts[i+3])-.3]);}
    bonds.forEach(function(b){q+=ko(b[4],G(.9,'<line x1="'+b[0]+'" y1="'+b[1]+'" x2="'+b[2]+'" y2="'+b[3]+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:4 3"/>'));});
    for(i=0;i<9;i++){var b0=base[i],l=liq[i];
      q+=ko(8,G(.8,vb(1,.3,.8,M(.8)(b0[0],b0[1],i))));
      q+=ko(13,G(8,vb(2.4,.2,8,M(8)(b0[0],b0[1],i))));
      q+=ko(ts[i],G(13,vb(3.6,.14,13,M(13)(b0[0],b0[1],i))));
      /* 融解: 引力が切れた分子から、動きだす */
      q+=ko(te[i],G(ts[i],'<g class="trv" style="--d:'+ts[i]+'s;--dur:3.5s;--mx:'+(l[0]-b0[0]).toFixed(1)+'px;--my:'+(l[1]-b0[1]).toFixed(1)+'px">'+vb(3.6,.14,ts[i],M(ts[i])(b0[0],b0[1],i))+'</g>'));
      var tl=45+i*1.1,v1x=9+(i%4)*3,v1y=6+(i%3)*2,v2x=v1x*1.5,v2y=v1y*1.5,v3x=v2x*1.5,v3y=v2y*1.5,
          a1x=bpos(641,769,8,v1x,l[0],34-te[i]),a1y=bpos(196,250,8,v1y,l[1],34-te[i]),
          a2x=bpos(641,769,8,v2x,a1x,5),a2y=bpos(196,250,8,v2y,a1y,5),
          a3x=bpos(641,769,8,v3x,a2x,tl-39),a3y=bpos(196,250,8,v3y,a2y,tl-39),
          g1x=70+(i%3)*14,g1y=60+(i%2)*14,
          b1x=bpos(641,769,8,g1x,a3x,56-tl),b1y=bpos(100,250,8,g1y,a3y,56-tl);
      q+=ko(34,bncG(641,196,769,250,8,te[i],v1x,v1y,l[0],l[1],M(te[i])(0,0,i)));
      q+=ko(39,bncG(641,196,769,250,8,34,v2x,v2y,a1x,a1y,M(34)(0,0,i)));
      q+=ko(tl,bncG(641,196,769,250,8,39,v3x,v3y,a2x,a2y,M(39)(0,0,i)));
      q+=ko(56,bncG(641,100,769,250,8,tl,g1x,g1y,a3x,a3y,M(tl)(0,0,i)));
      q+=bncG(641,100,769,250,8,56,g1x*1.7,g1y*1.7,b1x,b1y,M(56)(0,0,i));}
    var lb=function(t0,t1,t){var z=tt(705,276,t,t0,11,"cl");return t1?G(t0,ko(t1,z)):G(t0,z);};
    q+=lb(.8,8,"氷:引力で固定されている")+lb(8,13,"温度が上がり、振動が激しくなる")+lb(13,21,"0℃:引力に打ち勝ちはじめる")+lb(21,34,"融解:引力が切れて、動きだす")+lb(34,43,"水:温度が上がり、速く動く")+lb(43,56,"沸騰:引力を切って、飛び出す")+lb(56,64,"水蒸気:さらに速く飛びまわる");
    o+=ko(64,q);
  })();
  return o;}},
/* 8 まとめ */
{d:36,caps:[[0,"状態変化と熱運動をまとめます。"],[5,"状態変化の名称は融解、凝固、蒸発、凝縮、昇華、凝華の6つです。"],[16,"熱運動は気体で最も激しく、同じ状態なら、高温ほど激しくなります。"],[26,"絶対温度はT=t+273 です。加熱曲線の平らな部分は状態変化の最中です。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,740,70,.4)+tt(400,78,"状態変化の6つの名称",.6,17,"hv")+tt(400,106,"融解 ・ 凝固 ・ 蒸発 ・ 凝縮 ・ 昇華 ・ 凝華",6,20,"nm");
  o+=cardR(30,134,740,62,15)+tt(400,160,"熱運動 ― 気体で最も激しい / 同じ状態なら高温ほど激しい",16,17,"cl")+tt(400,184,"拡散:熱運動で粒子が広がる現象",18,15,"mut");
  o+=cardR(30,210,740,86,25)+tt(400,238,"絶対温度 T[K] = t[℃] + 273  (絶対零度 = 0 K = −273℃)",26,18,"nm")+tt(400,276,"加熱曲線の平らな部分:状態変化の最中(融点・沸点)",28,16,"cl");
  return o;}}
];
addHd2(L4,1,[[0,999,"物質の三態"]]);
addHd2(L4,2,[[0,999,"物理変化"]]);
addHd2(L4,3,[[0,999,"熱運動"]]);
addHd2(L4,4,[[0,999,"絶対温度"]]);
addHd2(L4,5,[[0,999,"加熱曲線"]]);
addHd2(L4,6,[[0,999,"まとめ"]]);
/* 第4回 補完: 状態変化中に温度が上がらない理由(第1回から移した図解場面) */
L4.splice(6,0,{d:WHY_RAW.d,caps:WHY_RAW.caps,svg:WHY_RAW.svg});
addHd2(L4,6,[[0,999,"加熱曲線の疑問"]]);
/* ========== 第4回 問題ページ(ドリル / 基礎問 / 発展問) ========== */
/* ---- ドリル ---- */
var L4D=[
{d:6,caps:[[0,"第4回のドリルです。短い問題で用語を確かめましょう。問題を見て、答えを考えてから解説を見てください。"]],svg:title1("第4回 ドリル")},
pq({k:"ドリル 1/6",q:"固体が液体になる変化の名称は?",opts:["融解","凝固","蒸発"],ans:0,ac:"答えはア、融解です。固体が液体になる変化が融解、その逆が凝固です。",
 fig:function(r){return pqBox(430,140,130,110,"s",.6)+pqBox(640,140,130,110,"l",.6)+tt(495,132,"固体",.6,15,"nm")+tt(705,132,"液体",.6,15,"nm")+arr1(570,195,632,.8)+ko(r,tt(601,184,"?",.8,26,"hv"))+tt(601,184,"融解",r,18,"hv");}}),
pq({k:"ドリル 2/6",q:"液体が気体になる変化の名称は?",opts:["凝縮","蒸発","昇華"],ans:1,ac:"答えはイ、蒸発です。液体が気体になる変化が蒸発、その逆が凝縮です。",
 fig:function(r){return pqBox(430,140,130,110,"l",.6)+pqBox(640,140,130,110,"g",.6)+tt(495,132,"液体",.6,15,"nm")+tt(705,132,"気体",.6,15,"nm")+arr1(570,195,632,.8)+ko(r,tt(601,184,"?",.8,26,"hv"))+tt(601,184,"蒸発",r,18,"hv");}}),
pq({k:"ドリル 3/6",q:"固体が液体にならずに直接気体になる変化の名称は?",opts:["融解","昇華","凝華"],ans:1,ac:"答えはイ、昇華です。ドライアイス、ヨウ素、ナフタレンが昇華しやすい物質です。",
 fig:function(r){return pqBox(430,140,130,110,"s",.6)+pqBox(640,140,130,110,"g",.6)+tt(495,132,"固体",.6,15,"nm")+tt(705,132,"気体",.6,15,"nm")+G(.8,'<path d="M495 136 C495 70 705 70 705 134" style="stroke:var(--flame);stroke-width:3;fill:none"/><path d="M705 138 L698 124 L712 124Z" style="fill:var(--flame)"/>')+ko(r,tt(601,86,"?",.8,24,"hv"))+tt(601,86,"昇華",r,18,"hv")+tt(600,285,"ドライアイス・ヨウ素・ナフタレン",r+3,14,"cl");}}),
pq({k:"ドリル 4/6",q:"0℃は絶対温度で何 K か?",opts:["0 K","100 K","273 K"],ans:2,ac:"答えはウ、273 K です。絶対温度はT = t + 273 で求めます。",
 fig:function(r){var s="",R=[[150,"100℃","373 K"],[210,"0℃","273 K"],[280,"−273℃","0 K"]];
  s+=tt(480,126,"セルシウス温度",.6,14,"mut")+tt(700,126,"絶対温度",.6,14,"mut");
  R.forEach(function(t,i){s+=tt(480,t[0],t[1],.8+i*.3,20,"nm")+arr1(530,t[0]-7,640,1+i*.3);
   if(i===1)s+=ko(r,tt(700,t[0],"?",1.4,22,"hv"))+tt(700,t[0],t[2],r,22,"hv")+G(r,'<rect x="650" y="'+(t[0]-26)+'" width="100" height="38" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>');
   else s+=tt(700,t[0],t[2],r+2+i*.5,20,"cl");});
  s+=tt(585,196,"+273",r,16,"hv");return s;}}),
pq({k:"ドリル 5/6",q:"固体・液体・気体のうち、熱運動が最も激しいのは?",opts:["固体","液体","気体"],ans:2,ac:"答えはウ、気体です。気体の粒子は自由に飛びまわっています。",
 fig:function(r){return pqBox(425,150,100,100,"s",.6)+pqBox(545,150,100,100,"l",.6)+pqBox(665,150,100,100,"g",.6)+tt(475,140,"固体",.6,15,"nm")+tt(595,140,"液体",.6,15,"nm")+tt(715,140,"気体",.6,15,"nm")
  +G(r,'<rect x="660" y="145" width="110" height="110" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(715,284,"最も激しい",r,16,"hv")+tt(475,284,"小さく振動",r+1,13,"cl")+tt(595,284,"すべる",r+1.4,13,"cl");}}),
pq({k:"ドリル 6/6",q:"加熱曲線の平らな部分で加えた熱は何に使われる?",opts:["温度を上げる","分子間の引力を切る","粒子を小さくする"],ans:1,ac:"答えはイ、分子間の引力を切るために使われます。だから、状態変化の間は温度が上がりません。",
 fig:function(r){var s="";
  s+=G(.6,'<line x1="440" y1="130" x2="440" y2="270" style="stroke:var(--ink);stroke-width:2.5"/><line x1="440" y1="270" x2="590" y2="270" style="stroke:var(--ink);stroke-width:2.5"/><path d="M450 255 L480 225 L540 225 L575 160" style="stroke:var(--ink);stroke-width:4;fill:none;stroke-linecap:round"/>');
  s+=G(r,'<path d="M480 225 L540 225" style="stroke:#2E9E6B;stroke-width:7;fill:none;stroke-linecap:round"/>')+tt(510,212,"平ら",r,14,"hv");
  s+=G(.8,'<circle cx="640" cy="190" r="12" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>')+ko(r+3,G(.8,'<line x1="652" y1="190" x2="728" y2="190" style="stroke:#3F7FD0;stroke-width:3;stroke-dasharray:6 4"/>'))
   +'<g class="trv" style="--d:'+(r+3)+'s;--dur:2s;--mx:28px;--my:0px">'+G(.8,'<circle cx="740" cy="190" r="12" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>')+'</g>';
  s+=flameIc(640,262,.8,"#F0A040",r,1)+flameIc(700,262,.8,"#F0A040",r+.3,1)+tt(690,292,"熱 → 引力を切る",r+1,15,"hv");
  return s;}})
];
/* ---- 基礎問 ---- */
var L4B=[
{d:6,caps:[[0,"第4回の基礎問です。標準的な問題を図と一緒に考えます。"]],svg:title1("第4回 基礎問")},
pq({k:"基礎問 1/4",q:"身近な現象と状態変化の名称の組み合わせとして、|正しいものを1つ選びなさい。",cap:"身近な現象と状態変化の名称の組み合わせとして、正しいものを1つ選びます。ア、冷たいコップに水滴がつくのは蒸発。イ、濡れた洗濯物が乾くのは蒸発。ウ、ドライアイスが小さくなるのは融解。エ、池の氷がとけるのは凝固です。",
 opts:["コップに水滴がつく:蒸発","洗濯物が乾く:蒸発","ドライアイスが縮む:融解","池の氷がとける:凝固"],ans:1,ac:"答えはイです。洗濯物の水は液体から気体になるので、蒸発です。アは気体から液体なので凝縮、ウは固体から気体なので昇華、エは固体から液体なので融解です。",
 fig:function(r){var s=pqBox(430,130,80,60,"s",.6)+pqBox(560,130,80,60,"l",.6)+pqBox(690,130,80,60,"g",.6)+tt(470,122,"固体",.6,14,"nm")+tt(600,122,"液体",.6,14,"nm")+tt(730,122,"気体",.6,14,"nm");
  s+=G(r,'<path d="M640 160 L684 160" style="stroke:#1E9E5A;stroke-width:4"/><path d="M690 160 L678 153 L678 167Z" style="fill:#1E9E5A"/>')+tt(662,148,"蒸発",r,15,"hv");
  [["ア  水滴 = 気体→液体 = 凝縮",218],["ウ  縮む = 固体→気体 = 昇華",244],["エ  とける = 固体→液体 = 融解",270]].forEach(function(t,i){s+=tt(430,t[1],t[0],r+1+i*1.2,14,"cl","start");});
  return s;}}),
pq({k:"基礎問 2/4",q:"図の加熱曲線で液体と気体が混じっている部分は?",cap:"図は氷を加熱したときの加熱曲線です。液体と気体が混じっている部分はどこか、選びます。",
 opts:["B","C","D","E"],ans:2,ac:"答えはウ、Dです。Dは100℃で温度が一定の部分で水と水蒸気が混じっています。Bは氷と水が混じっている部分、CとEは温度が上がっている部分です。",
 fig:function(r){var s=G(.6,'<line x1="430" y1="130" x2="430" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="430" y1="290" x2="770" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><path d="M440 270 L480 240 L550 240 L610 160 L690 160 L750 105" style="stroke:var(--ink);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  [["A",452,236],["B",515,262],["C",562,190],["D",650,184],["E",734,150]].forEach(function(t,i){s+=tt(t[1],t[2],t[0],1+i*.3,20,"hv");});
  s+=G(r,'<path d="M610 160 L690 160" style="stroke:#2E9E6B;stroke-width:8;fill:none;stroke-linecap:round"/>')+tt(650,206,"水 + 水蒸気",r,15,"hv")+tt(636,140,"100℃",r+.5,14,"cl");
  return s;}}),
pq({k:"基礎問 3/4",q:"27℃を絶対温度で表すと何 K か?",opts:["246 K","273 K","300 K","327 K"],ans:2,ac:"答えはウ、300 K です。T = t + 273 なので27 + 273 = 300 K です。",
 fig:function(r){var s="";
  s+=G(.8,'<rect x="430" y="170" width="246" height="34" style="fill:#CBD6D0;stroke:var(--ink);stroke-width:1.5"/>')+tt(553,193,"0℃ = 273 K",.9,16,"nm");
  s+=G(1.4,'<rect x="676" y="170" width="24" height="34" style="fill:#7FA2E8;stroke:var(--ink);stroke-width:1.5"/>')+tt(688,160,"27℃",1.5,15,"hv");
  s+=G(r,'<path d="M430 218 L430 228 L700 228 L700 218" style="stroke:#1E9E5A;stroke-width:3;fill:none"/>')+tt(565,256,"273 + 27 = 300 K",r,22,"hv");return s;}}),
pq({k:"基礎問 4/4",q:"同じ温度の気体ではすべての粒子が同じ速さで動いている。|この記述は正しいか、誤りか。",opts:["正しい","誤り"],ans:1,ac:"答えはイ、誤りです。同じ温度でも速い粒子もあれば、遅い粒子もあります。温度は粒子の運動の平均で決まります。",
 fig:function(r){var s=G(.6,'<rect x="440" y="130" width="320" height="150" rx="8" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  [[470,160,60,50,.35,"#E8651A"],[530,250,50,-40,.45,"#9DB7E8"],[600,160,10,8,.9,"#9DB7E8"],[640,240,70,-60,.4,"#E8651A"],[700,170,-30,40,.6,"#9DB7E8"],[500,210,6,6,1.0,"#9DB7E8"],[720,250,-8,-6,1.0,"#9DB7E8"]].forEach(function(p,i){var f=p[5]==="#E8651A"?230:(Math.abs(p[2])<20?30:90);s+=bnc(441,131,759,279,7,p[5],.8+i*.05,f,f*.8,p[0],p[1]);});
  s+=tt(600,306,"速い粒子も遅い粒子も混じっている",r,15,"hv")+G(r,'<rect x="430" y="122" width="340" height="166" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>');return s;}})
];
/* ---- 発展問 ---- */
var L4A=[
{d:6,caps:[[0,"第4回の発展問です。理由まで考える問題に挑戦しましょう。"]],svg:title1("第4回 発展問")},
pq({k:"発展問 1/3",q:"水の蒸発熱は融解熱よりずっと大きい。その理由として、|最も適当なものはどれか。",cap:"水の蒸発熱は融解熱よりずっと大きくなっています。その理由として、最も適当なものを選びます。",
 opts:["蒸発では引力をほとんど断ち切るから","融解では分子が動けないから","蒸発では、温度が上がるから"],ans:0,ac:"答えはアです。融解では分子は引力でつながったまま、動けるようになるだけです。蒸発では分子が1個ずつバラバラに離れるので、引力をほとんど断ち切る熱が必要になります。",
 fig:function(r){var s="";
  s+=tt(430,150,"融解熱(小さい)",.8,15,"nm","start")+ptc(446,176,8,"#9DB7E8",.9,1.5,1,.15)+ptc(486,176,8,"#9DB7E8",.9,1.5,1,.15)+G(.9,'<line x1="454" y1="176" x2="478" y2="176" style="stroke:#3F7FD0;stroke-width:3;stroke-dasharray:5 3"/>')+G(r,'<rect x="520" y="166" width="27" height="20" style="fill:#7FA2E8;stroke:var(--ink);stroke-width:1.5"/>');
  s+=tt(430,230,"蒸発熱(大きい)",1.4,15,"nm","start")+ptc(446,258,8,"#9DB7E8",1.5,1.5,1,.15)+ptc(570,258,8,"#9DB7E8",1.5,1.5,1,.15)+G(r,'<rect x="600" y="248" width="170" height="20" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/>')+tt(515,296,"引力が切れて、はなれる",r+1,13,"cl");
  s+=tt(690,290,"約7倍",r+1.5,18,"hv");return s;}}),
pq({k:"発展問 2/3",q:"香水のにおいは夏と冬ではどちらが速く部屋に広がるか。|その理由とともに選びなさい。",cap:"香水のにおいは夏と冬のどちらが速く部屋に広がるか、理由とともに選びます。",
 opts:["夏。高温ほど熱運動が激しいから","冬。低温ほど粒子が軽いから","差はない"],ans:0,ac:"答えはアです。高温では粒子の熱運動が激しくなり、拡散が速く進みます。",
 fig:function(r){var s=pqBox(430,150,150,110,"n",.6)+pqBox(620,150,150,110,"n",.6)+tt(505,140,"冬(低温)",.6,15,"nm")+tt(695,140,"夏(高温)",.6,15,"nm");
  for(var i=0;i<5;i++){s+=bnc(431,151,505,259,6,"#C69B5E",1+i*.1,30+i*4,24+i*3,446,175+i*17)+bnc(621,151,769,259,6,"#C69B5E",1+i*.1,200+i*15,160+i*10,636,175+i*17);}
  s+=G(r,'<rect x="612" y="144" width="166" height="122" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(695,290,"速く広がる",r,17,"hv");return s;}}),
pq({k:"発展問 3/3",q:"−300℃という温度は存在するか。理由とともに選びなさい。",opts:["存在する。極低温の物質で使う","存在しない。−273℃が下限だから","存在する。0 K より低い"],ans:1,ac:"答えはイです。−273℃が0 K、絶対零度で熱運動が停止するとみなされる温度です。これより低い温度は存在しません。",
 fig:function(r){var s=G(.6,'<line x1="470" y1="130" x2="470" y2="260" style="stroke:var(--ink);stroke-width:4"/><line x1="450" y1="260" x2="490" y2="260" style="stroke:#C8203F;stroke-width:4"/>')+tt(500,138,"0℃ = 273 K",.8,15,"nm","start")+tt(500,266,"−273℃ = 0 K",1,15,"hv","start")
  +G(r,'<path d="M455 292 L485 312 M485 292 L455 312" style="stroke:#C8203F;stroke-width:4;fill:none"/>')+tt(500,308,"−300℃ は存在しない",r,15,"cl","start");
  s+=G(.6,'<rect x="640" y="140" width="130" height="110" rx="8" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  for(var i=0;i<6;i++)s+=ko(r+2,bnc(641,141,769,249,7,"#9DB7E8",.8+i*.05,26+i*4,20+i*3,655+(i%3)*45,165+Math.floor(i/3)*55))+G(r+2,'<circle cx="'+(655+(i%3)*45)+'" cy="'+(165+Math.floor(i/3)*55)+'" r="7" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>');
  s+=tt(705,276,"粒子の運動が止まる",r+2.4,13,"cl");return s;}})
];
(function(){[L4D,L4B,L4A].forEach(function(A){A.forEach(function(sc,i){if(i>0)addHd2(A,i,[[0,sc.r,"問題"],[sc.r,sc.d,"解説"]]);});});})();
/* ===== 第4回 補足: 水の体積変化 ===== */
function hexV(cx,cy,r){var a=[],k;for(k=0;k<6;k++){var t=(30+60*k)*Math.PI/180;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}return a;}
function bkr(x,y,w,h,d){return G(d,'<path d="M'+x+' '+y+' L'+x+' '+(y+h)+' L'+(x+w)+' '+(y+h)+' L'+(x+w)+' '+y+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>');}
var L4S=[
{d:6,caps:[[0,"第4回の補足です。水の体積の変化をくわしく見ていきます。"]],svg:title1("氷が水に浮くわけ・4℃で体積が最小になるわけ")},
/* 1 氷と水の体積 */
{d:44,caps:[[0,"水が凍って氷になると体積が大きくなります。同じ質量の水と氷で体積を比べます。"],[12,"水が氷になると体積は約9%増えます。逆に氷がとけて水になると体積は減ります。"],[28,"このため、氷は水に浮きます。密度は1 cm³ あたりの質量です。同じ質量で体積が大きい氷は密度が小さいので水に浮くのです。"]],
 svg:function(){
  var o=tt(165,62,"質量 100 g",.5,16,"nm");
  o+=bkr(90,100,150,190,.4);
  o+=ko(14,G(.8,'<rect x="91" y="170" width="148" height="120" style="fill:#BFE0F0;opacity:.85"/>'))+tt(165,236,"水",1,20,"hv");
  o+=G(.8,'<line x1="60" y1="170" x2="250" y2="170" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>')+tt(52,174,"水の液面",1,12,"cl","end");
  o+=G(14,'<rect x="91" y="159" width="148" height="131" style="fill:#DCEEFA;stroke:#7FA2E8;stroke-width:2"/>')+tt(165,236,"氷",14.5,20,"hv");
  o+=G(16,'<path d="M262 170 L262 159" style="stroke:#C8203F;stroke-width:3"/><path d="M262 154 L256 164 L268 164Z" style="fill:#C8203F"/>')+tt(274,170,"体積 約9%増",16.5,16,"hv","start");
  o+=tt(165,312,"水 100 → 氷 109(体積の比べ)",17,13,"cl");
  o+=cardR(380,40,390,262,26);
  o+=G(28,'<path d="M410 120 L410 280 L740 280 L740 120" style="fill:none;stroke:var(--ink);stroke-width:3"/><rect x="411" y="170" width="328" height="110" style="fill:#BFE0F0;opacity:.75"/>');
  o+=G(28.4,'<rect x="530" y="163" width="80" height="74" rx="6" style="fill:#EAF6FF;stroke:#7FA2E8;stroke-width:2.5"/><rect x="411" y="170" width="328" height="110" style="fill:#BFE0F0;opacity:.45"/>');
  o+=G(29,'<line x1="560" y1="163" x2="560" y2="170" style="stroke:var(--ink);stroke-width:1"/>')+tt(570,150,"水面より上(約1/12)",30,14,"cl","start")+tt(570,212,"氷",29.5,22,"hv");
  o+=tt(575,70,"氷は水に浮く",28,20,"hv")+tt(575,302,"密度: 氷 < 水",34,16,"cl");
  return o;}},
/* 2 氷の構造 */
{d:50,caps:[[0,"では、なぜ氷のほうが体積が大きいのでしょうか。氷の中の水分子のならび方を見てみましょう。"],[10,"水分子の水素原子ととなりの水分子の酸素原子は、強く引き合います。この引力を水素結合といいます。"],[26,"氷では水素結合によって、水分子がすき間の多い六角形のならびをつくります。すき間が多いぶん、体積が大きくなります。"]],
 svg:function(){
  var o="",H1=hexV(330,190,62),H2=hexV(330+2*62*Math.cos(Math.PI/6),190,62),pts=[],seen={},edges=[],rr=lcg(9);
  function key(p){return Math.round(p[0])+","+Math.round(p[1]);}
  function add(p){var k=key(p);if(seen[k]==null){seen[k]=pts.length;pts.push(p);}return seen[k];}
  [H1,H2].forEach(function(H){for(var k=0;k<6;k++){var a=add(H[k]),b=add(H[(k+1)%6]),e=Math.min(a,b)+"-"+Math.max(a,b);if(edges.indexOf(e)<0)edges.push(e);}});
  edges.forEach(function(e,i){var s=e.split("-"),a=pts[+s[0]],b=pts[+s[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy),u=[dx/L,dy/L];
    o+=G(12+i*.6,'<line x1="'+(a[0]+u[0]*17).toFixed(1)+'" y1="'+(a[1]+u[1]*17).toFixed(1)+'" x2="'+(b[0]-u[0]*17).toFixed(1)+'" y2="'+(b[1]-u[1]*17).toFixed(1)+'" style="stroke:#3F7FD0;stroke-width:2.8;stroke-dasharray:5 4"/>');});
  pts.forEach(function(p,i){o+=mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.75,2+i*.5,Math.round((rr()-.5)*40));});
  o+=tt(384,296,"氷:水分子がすき間の多い六角形のならび",3,15,"cl");
  o+=G(10,'<path d="M548 118 L494 168" style="stroke:var(--flame);stroke-width:2.2;fill:none"/>')+tt(556,112,"水素結合",10.4,18,"hv","start")+tt(556,134,"(水素原子と酸素原子の引力)",10.8,13,"cl","start");
  o+=G(26,'<circle cx="330" cy="190" r="30" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:3;stroke-dasharray:6 4"/><circle cx="437.4" cy="190" r="30" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:3;stroke-dasharray:6 4"/>');
  o+=G(26.6,'<path d="M556 236 L470 198" style="stroke:#1E9E5A;stroke-width:2.2;fill:none"/>')+tt(562,240,"すき間",26.8,20,"hv","start")+tt(562,262,"→ そのぶん体積が大きい",28,14,"cl","start");
  return o;}},
/* 3 融解 */
{d:42,caps:[[0,"氷がとけて水になると水素結合が切れて、この六角形のならびがこわれます。"],[10,"水分子はまん中のすき間に入りこみます。"],[18,"同じ数の水分子がより小さな体積の中に入るようになり、水面が下がります。"],[26,"その結果、水の体積は氷より約9%小さくなります。"]],
 svg:function(){
  var o="",H=hexV(230,176,70),F=hexV(230,176,32),rr=lcg(4),i,sp=[[34,40,196,150],[40,36,230,142],[36,44,264,150],[44,38,264,202],[38,42,230,210],[42,36,196,202]];
  o+=bkr(130,86,200,180,.4);
  o+=ko(18,G(.4,'<rect x="131" y="86" width="198" height="179" style="fill:#EEF6FB"/>'))+G(18,'<rect x="131" y="101" width="198" height="164" style="fill:#CFE6F5"/>');
  o+=ko(18,tt(230,70,"氷",.5,20,"hv"))+tt(230,70,"水",18.4,20,"hv");
  H.forEach(function(p,i){var q=H[(i+1)%6],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.sqrt(dx*dx+dy*dy);
    o+=ko(7,G(1.5,'<line x1="'+(p[0]+dx/L*17).toFixed(1)+'" y1="'+(p[1]+dy/L*17).toFixed(1)+'" x2="'+(q[0]-dx/L*17).toFixed(1)+'" y2="'+(q[1]-dy/L*17).toFixed(1)+'" style="stroke:#3F7FD0;stroke-width:2.8;stroke-dasharray:5 4"/>'));});
  o+=ko(7,tt(405,150,"水素結合が",4,15,"hv","start")+tt(405,172,"切れる",4.2,15,"hv","start")+G(4,'<path d="M402 160 L378 176" style="stroke:#3F7FD0;stroke-width:2;fill:none"/>'));
  o+=ko(16.2,G(1.5,'<g transform="translate(230 176)"><g class="sz" style="--d:10s;--dur:6s;--s0:1;--s1:.02"><circle r="46" style="fill:rgba(30,158,90,.16);stroke:#1E9E5A;stroke-width:2.5;stroke-dasharray:6 4;vector-effect:non-scaling-stroke"/></g></g>'))+ko(10,tt(230,181,"すき間",2,15,"hv"))+ko(16.2,G(10,tt(230,181,"うまる",10.2,13,"hv")));
  H.forEach(function(p,i){
    var q=F[i],rot=Math.round((rr()-.5)*40);
    o+=ko(10,'<g class="vib" style="--ax:1.5px;--ay:1.5px;--dur:.25s;--d:.8s">'+mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.8,.8+i*.2,rot)+'</g>');
    o+=ko(16,G(9.9,'<g class="trv" style="--d:10s;--dur:6s;--mx:'+(q[0]-p[0]).toFixed(1)+'px;--my:'+(q[1]-p[1]).toFixed(1)+'px">'+mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.8,10,rot)+'</g>'));
    o+=bncG(150,116,310,236,15,16,22+i*3,20+(i%3)*4,q[0],q[1],mol("H2O",0,0,.8,16,rot));});
  /* 水位 */
  o+=G(18,'<line x1="130" y1="86" x2="352" y2="86" style="stroke:#C8203F;stroke-width:1.8;stroke-dasharray:5 4"/>')+tt(358,90,"氷の水面",18.4,13,"cl","start");
  o+=G(19,'<line x1="130" y1="101" x2="352" y2="101" style="stroke:#1F6FB5;stroke-width:2.2"/>')+tt(358,114,"水の水面",19.4,13,"cl","start");
  o+=G(20,'<path d="M342 87 L342 100" style="stroke:#C8203F;stroke-width:3;fill:none"/>');
  /* 右: 体積の比較 */
  o+=G(26,'<line x1="480" y1="266" x2="760" y2="266" style="stroke:var(--ink);stroke-width:2.5"/><rect x="520" y="92" width="80" height="174" rx="3" style="fill:#EEF6FB;stroke:var(--ink);stroke-width:2.5"/><rect x="650" y="106" width="80" height="160" rx="3" style="fill:#CFE6F5;stroke:var(--ink);stroke-width:2.5"/>');
  o+=tt(560,84,"109",26.4,18,"hv")+tt(690,98,"100",26.8,18,"hv")+tt(560,288,"氷の体積",27,15,"nm")+tt(690,288,"水の体積",27.2,15,"nm");
  o+=G(30,'<path d="M744 107 L758 107 L758 266 L744 266" style="fill:none;stroke:#C8203F;stroke-width:0"/>')+tt(625,56,"水のほうが、約9%小さい",31,19,"hv");
  return o;}},
/* 4 水の体積と温度 */
{d:48,caps:[[0,"次は、水の温度による、体積の変化です。同じ質量の水の体積を0℃から温度を上げながら、見ていきます。"],[10,"0℃から温度を上げると水の体積はいったん小さくなります。"],[20,"4℃で水の体積は最小になります。体積が最小のとき、密度は最大です。"],[30,"4℃をこえて温度を上げると体積はふたたび大きくなっていきます。"]],
 svg:function(){
  var o="",X=function(T){return 100+62*T;},Y=function(T){return T<4?270-4.4*Math.pow(T-4,2):270-3.6*Math.pow(T-4,2);},i,k;
  o+=G(.3,'<line x1="90" y1="60" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="740" y2="290" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(110,60,"体積",.5,15,"mut","start")+tt(740,330,"温度[℃]",.5,14,"mut","end");
  for(k=0;k<=10;k+=2)o+=tt(X(k),310,String(k),.6,13,"mut");
  var P1="M"+X(0)+" "+Y(0),P2="M"+X(4)+" "+Y(4);
  for(k=.5;k<=4.001;k+=.5)P1+=" L"+X(k).toFixed(1)+" "+Y(k).toFixed(1);
  for(k=4.5;k<=10.001;k+=.5)P2+=" L"+X(k).toFixed(1)+" "+Y(k).toFixed(1);
  o+='<path class="draw" pathLength="1" d="'+P1+'" style="--d:10s;--dur:10s;stroke:#3F7FD0;stroke-width:5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>';
  o+='<path class="draw" pathLength="1" d="'+P2+'" style="--d:30s;--dur:14s;stroke:#E8651A;stroke-width:5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>';
  /* 進む点と温度表示 */
  var T0=[];for(k=0;k<=4.001;k+=.5)T0.push([k,10+k/4*10]);for(k=4.5;k<=10.001;k+=.5)T0.push([k,30+(k-4)/6*14]);
  T0.forEach(function(t,i){var nx=T0[i+1]?T0[i+1][1]:48;o+=ko(nx,G(t[1],'<circle cx="'+X(t[0]).toFixed(1)+'" cy="'+Y(t[0]).toFixed(1)+'" r="7" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/>'));});
  for(k=0;k<=10;k++){var t0=k<=4?10+k/4*10:30+(k-4)/6*14,t1=k<4?10+(k+1)/4*10:(k===4?30:(k<10?30+(k-3)/6*14:48));
    if(k===4){o+=G(20,ko(30,tt(260,122,"4℃",20,34,"hv")));}else o+=G(k===0?9:t0,ko(k===0?10+.25*10:t1,tt(260,122,k+"℃",k===0?9:t0,34,"hv")));}
  o+=tt(260,80,"いまの温度",.8,14,"mut");
  o+=G(20,'<line x1="'+X(4)+'" y1="270" x2="'+X(4)+'" y2="290" style="stroke:#C8203F;stroke-width:3"/><circle cx="'+X(4)+'" cy="'+Y(4)+'" r="10" style="fill:none;stroke:#C8203F;stroke-width:3"/>')+tt(X(4),236,"4℃で体積が最小(密度が最大)",20.4,16,"hv");
  return o;}},
/* 5 4℃で最小になるわけ */
{d:62,caps:[[0,"なぜ、4℃で体積が最小になるのでしょうか。水の体積には2つの変化が同時にはたらいています。"],[10,"1つ目は氷のような、すき間の多いならびがこわれていく変化です。分子がすき間にうまり、体積は小さくなります。0℃に近いほど、この影響は大きくなります。"],[26,"2つ目は熱運動が激しくなり、分子どうしの距離が広がる変化です。体積は大きくなります。温度が高いほど、この影響は大きくなります。"],[42,"0℃から4℃までは1つ目の影響が大きいので、体積は小さくなります。4℃をこえると2つ目の影響が大きくなり、体積は大きくなります。"],[56,"2つの影響がつり合うところが4℃です。"]],
 svg:function(){
  var o="",X=function(T){return 110+56*T;},k;
  o+=G(.3,'<line x1="90" y1="60" x2="90" y2="276" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="276" x2="700" y2="276" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(100,56,"影響の大きさ",.5,14,"mut","start")+tt(700,322,"温度[℃]",.5,14,"mut","end");
  for(k=0;k<=10;k+=2)o+=tt(X(k),296,String(k),.6,13,"mut");
  /* 緑: すき間がうまる(0℃で大, 高温で小) / 橙: 距離が広がる(0℃で小, 高温で大)。4℃で交わる */
  o+=G(42,'<rect x="'+X(0)+'" y="70" width="'+(X(4)-X(0))+'" height="206" style="fill:rgba(63,127,208,.14)"/>')+tt(X(2),256,"体積 ↓",42.4,17,"hv");
  o+=G(48,'<rect x="'+X(4)+'" y="70" width="'+(X(10)-X(4))+'" height="206" style="fill:rgba(232,101,26,.12)"/>')+tt(X(7),256,"体積 ↑",48.4,17,"hv");
  var GP="M"+X(0)+" 100",k2;for(k2=.5;k2<=10.001;k2+=.5)GP+=" L"+X(k2).toFixed(1)+" "+(276-176*Math.exp(-k2/5.59)).toFixed(1);
  o+='<path class="draw" pathLength="1" d="'+GP+'" style="--d:10s;--dur:10s;stroke:#2E9E6B;stroke-width:5;fill:none;stroke-linecap:round"/>';
  o+='<path class="draw" pathLength="1" d="M'+X(0)+' 266 L'+X(10)+' 76" style="--d:26s;--dur:10s;stroke:#E8651A;stroke-width:5;fill:none;stroke-linecap:round"/>';
  o+=tt(X(0)+8,86,"① すき間がうまる(体積↓)",11,15,"hv","start")+tt(X(10)-8,62,"② 距離が広がる(体積↑)",27,15,"hv","end");
  o+=G(56,'<line x1="'+X(4)+'" y1="190" x2="'+X(4)+'" y2="276" style="stroke:#C8203F;stroke-width:3;stroke-dasharray:6 4"/><circle cx="'+X(4)+'" cy="190" r="11" style="fill:none;stroke:#C8203F;stroke-width:3.5"/>')+tt(X(4),150,"つり合う = 4℃",56.4,18,"hv");
  return o;}},
/* 6 温度と体積(一般) */
{d:46,caps:[[0,"水にかぎらず、物質は温度が上がると熱運動が激しくなり、分子どうしの距離が広がります。"],[14,"このため、ほとんどの物質は温度が上がると体積が大きくなります。これを熱膨張といいます。"],[30,"水は0℃から4℃のあいだだけが例外です。気体ではこの変化がとくに大きくなります。"]],
 svg:function(){
  var o="",i;
  o+=cardR(30,44,340,250,.3)+tt(200,76,"低温",.5,20,"hv");
  o+=G(.6,'<rect x="80" y="100" width="240" height="150" rx="6" style="fill:#EAF3F9;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<6;i++)o+=bnc(81,101,319,249,9,"#9DB7E8",.8+i*.1,34+i*6,28+(i%3)*6,100+(i%3)*70,120+Math.floor(i/3)*70);
  o+=tt(200,276,"体積:小",1.5,17,"nm");
  o+=cardR(430,44,340,250,14)+tt(600,76,"高温",14.4,20,"hv");
  o+=G(14.6,'<rect x="450" y="100" width="300" height="165" rx="6" style="fill:#FBEFE6;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<6;i++)o+=bnc(451,101,749,264,9,"#E8651A",15+i*.1,120+i*14,100+(i%3)*18,480+(i%3)*110,130+Math.floor(i/3)*100);
  o+=tt(600,284,"体積:大",15.5,17,"nm");
  o+=arr1(372,170,426,14)+tt(399,156,"加熱",14.2,15,"hv");
  o+=G(30,'<rect x="150" y="296" width="500" height="34" rx="17" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>')+tt(400,319,"水だけは0〜4℃で体積が小さくなる(例外)",30.4,15,"hv");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"水の体積の変化をまとめます。"],[5,"氷は水素結合ですき間の多い六角形のならびをつくるので、水より体積が大きく、水に浮きます。"],[18,"水の体積は4℃で最小になります。0℃から4℃まではすき間がうまる影響が大きいからです。"],[30,"4℃をこえると熱運動で分子の距離が広がる影響が大きくなり、体積は大きくなります。"]],
 svg:function(){
  var o="";
  [[5,"氷は水より体積が大きい","すき間の多い六角形のならび(水素結合)"],[18,"水の体積は 4℃ で最小","0〜4℃: すき間がうまる影響が大きい"],[30,"4℃ をこえると体積は大きくなる","熱運動で分子の距離が広がる"]].forEach(function(r,i){var y=50+i*92;
    o+=cardR(60,y,680,78,r[0]-.4)+tt(90,y+34,r[1],r[0],21,"nm","start")+tt(90,y+62,r[2],r[0]+.5,15,"cl","start");});
  return o;}}
];
addHd2(L4S,1,[[0,999,"氷と水の体積"]]);
addHd2(L4S,2,[[0,999,"氷の構造"]]);
addHd2(L4S,3,[[0,999,"氷が融けるとき"]]);
addHd2(L4S,4,[[0,999,"水の体積と温度"]]);
addHd2(L4S,5,[[0,999,"2つの変化"]]);
addHd2(L4S,6,[[0,999,"熱運動と距離"]]);
addHd2(L4S,7,[[0,999,"まとめ"]]);
/* ========== 第2回 原子の構造 ========== */
function nuc(cx,cy,np,nn,d,r){
  r=r||9;var out="",n=np+nn,i,pos=[];
  var R=n<=1?0:(n<=4?r*1.2:r*2.05);
  for(i=0;i<n;i++){var a=(i/n)*2*Math.PI+0.5,rr=(n>4&&i>=n-1&&n>6)?0:R;pos.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)]);}
  var kinds=[];for(i=0;i<np;i++)kinds.push(1);for(i=0;i<nn;i++)kinds.push(0);
  /* 交互に並べる */
  var order=[];var a1=np,a2=nn;for(i=0;i<n;i++){if((i%2==0&&a1>0)||a2==0){order.push(1);a1--;}else{order.push(0);a2--;}}
  order.forEach(function(k,i){out+=dotc(pos[i][0].toFixed(1),pos[i][1].toFixed(1),r,k?"var(--flame)":CK,d,1.3);});
  return out;
}

function pt(x,y,k,d,fx,fy,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px">'+s+'</g>';}
function ptS(x,y,k,d,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return G(d,s);}
function ringO(cx,cy,R,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="shell" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/></g>';}
function orbE(cx,cy,R,d,per,ph,r){var x=(R*Math.cos(ph)).toFixed(1),y=(R*Math.sin(ph)).toFixed(1);return '<g class="fadein" style="--d:'+d+'s"><g transform="translate('+cx+' '+cy+')"><g class="orb" style="--dur:'+per+'s;--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(r||6.5)+'" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/></g></g></g>';}
function hlR(x,y,w,h,d){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:none;stroke:var(--flame);stroke-width:3"/>');}
/* 原子核の座標: 中心+外周6 (7個) */
function slot7(cx,cy,R){var a=[];for(var i=0;i<6;i++){var t=i*Math.PI/3+.5;a.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]);}a.push([cx,cy]);return a;}
function fl(p,cx,cy,k){var dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1;return [Math.round(dx/L*150+(k%2?60:-60)),Math.round(dy/L*110-40)];}

var L5=[
{d:6,caps:[[0,"第5回は原子の中身を見ていきます。"]],svg:title1("陽子・中性子・電子・質量数・同位体・イオン")},
/* 1 原子の構造 */
{d:34,caps:[[0,"原子の中心には原子核があります。"],[5,"原子核は陽子と中性子でできています。"],[11,"陽子は正(+)の電気をもち、中性子は電気をもちません。"],[17,"原子核のまわりを負(−)の電気をもつ電子が回っています。"],[25,"陽子の数と電子の数は等しいので原子全体では電気的に中性です。"]],
 svg:function(){
  var o="",cx=240,cy=170,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=G(.4,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>')+tt(cx,36,"原子核",.6,22,"hv")+line1(cx,44,cx,134,.8,"var(--muted)",1.4);
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,5.6+i*.8,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,8+i*.8,f[0],f[1],10);});
  o+=ringO(cx,cy,56,17)+ringO(cx,cy,92,17.4);
  o+=orbE(cx,cy,56,17.6,3,0,6.5)+orbE(cx,cy,56,17.9,3,Math.PI,6.5)+orbE(cx,cy,92,18.2,6,1.2,6.5);
  o+=cardR(470,50,290,230,11);
  o+=ptS(510,100,1,11.4,12)+tt(540,108,"陽子 (+)",11.4,22,"nm","start")+
     ptS(510,170,0,12.6,12)+tt(540,178,"中性子 (電気なし)",12.6,20,"nm","start")+
     dotc(510,240,7,"var(--accent)",18,1)+tt(540,248,"電子 (−)",18,22,"nm","start");
  o+=tt(400,322,"陽子(+)3個 と 電子(−)3個 がつり合って、中性",26,22,"hv");
  return o;}},
/* 2 質量(天秤) */
{d:30,caps:[[0,"陽子と中性子の質量はほぼ同じです。天秤にのせるとつり合います。"],[7,"電子をのせると天秤は陽子のほうへ傾きます。電子の質量はとても小さいのです。"],[15,"電子が約1840個でやっと陽子1個ぶんの質量です。"],[22,"原子の質量はほとんど原子核の質量で決まります。そこで、陽子の数と中性子の数の和を質量数といいます。"]],
 svg:function(){
  var o="",pan=function(x){return '<path d="M'+x+' 0 L'+(x-48)+' 66 M'+x+' 0 L'+(x+48)+' 66" style="stroke:var(--ink);stroke-width:2;fill:none"/><path d="M'+(x-58)+' 66 L'+(x+58)+' 66" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/>';};
  o+='<path d="M400 110 L378 262 L422 262Z" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:2.5"/><rect x="340" y="262" width="120" height="10" rx="4" style="fill:var(--ink)"/>';
  var inner='<line x1="-190" y1="0" x2="190" y2="0" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>'+pan(-170)+pan(170);
  inner+=ptS(-170,46,1,.8,17)+ko(7,ptS(170,46,0,.8,17))+G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>');
  var dots="";for(var r=0;r<3;r++)for(var c=0;c<12;c++)dots+='<circle cx="'+(137+c*6)+'" cy="'+(56-r*6)+'" r="2.6" style="fill:var(--accent)"/>';
  inner=inner.replace(G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>'),ko(15.4,G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>')))+G(15.6,dots);
  o+='<g transform="translate(400 110)"><g class="tilt" style="--a:-9deg;--d:8.2s;--dur:1.6s"><g class="tilt" style="--a:9deg;--d:17s;--dur:1.8s">'+inner+'</g></g></g>';
  o+='<circle cx="400" cy="110" r="8" style="fill:var(--ink)"/>';
  o+=tt(230,296,"陽子",.8,22,"nm")+ko(7,tt(570,296,"中性子",.8,22,"nm"))+ko(15.4,tt(570,296,"電子",7.6,22,"nm"))+tt(570,296,"電子 約1840個",15.6,22,"hv");
  o+=tt(400,332,"質量数 = 陽子の数 + 中性子の数",23,24,"hv");
  return o;}},
/* 3 原子番号・質量数 */
{d:42,caps:[[0,"原子の中の陽子の数を原子番号といいます。原子番号は元素ごとに決まっています。"],[7.5,"リチウムの原子核をつくってみましょう。まず、陽子が3個。"],[13,"陽子の数が原子番号です。リチウムは3です。"],[17,"つぎに、中性子が4個。"],[22.5,"陽子と中性子の数の和が質量数です。3+4で7です。"],[27,"電子は陽子と同じ3個です。"],[33,"電子の数は原子番号に等しいと覚えます。"]],
 svg:function(){
  var o="",cx=580,cy=150,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=tt(110,126,"7",.4,46,"fx")+tt(110,196,"3",.4,46,"fx")+tt(200,186,"Li",.4,74,"fxl")+tt(110,80,"質量数",.6,17,"mut")+tt(110,238,"原子番号",.6,17,"mut");
  o+=G(.5,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>');
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,8+i*1.1,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,17.6+i*1,f[0],f[1],10);});
  o+=tt(30,270,"陽子",8,17,"nm","start")+tt(30,298,"中性子",17.6,17,"nm","start")+tt(30,326,"電子",27,17,"nm","start");
  for(var i=0;i<3;i++)o+=dotc(112+i*22,264,8,"var(--flame)",8.6+i*1.1,1.2);
  for(i=0;i<4;i++)o+=dotc(112+i*22,292,8,CK,18.2+i*1,1.2);
  for(i=0;i<3;i++)o+=dotc(112+i*22,320,8,"var(--accent)",27.6+i*.5,1.2);
  o+=hlR(84,158,52,48,13)+tt(178,270,"= 3 (原子番号)",13,17,"hv","start");
  o+=hlR(84,88,52,46,24)+tt(206,298,"3 + 4 = 7 (質量数)",24,17,"hv","start");
  o+=tt(184,326,"= 3 (陽子と同じ)",29,17,"hv","start");
  o+=ringO(cx,cy,56,27)+ringO(cx,cy,92,27.2)+orbE(cx,cy,56,27.6,3,0,6.5)+orbE(cx,cy,56,28.1,3,Math.PI,6.5)+orbE(cx,cy,92,28.6,6,1.2,6.5);
  o+=tt(cx,292,"原子番号 = 陽子の数 = 電子の数",35,20,"hv");
  return o;}},
/* 4 同位体 */
{d:46,caps:[[0,"同じ元素でも中性子の数が違う原子があります。"],[5,"水素の原子をくらべましょう。どれも陽子は1個、電子も1個です。"],[10.5,"水素の ¹H は中性子が0個。質量数は1です。"],[15,"中性子が1個の水素は質量数2の ²H です。"],[19,"中性子が2個なら、質量数3の ³H です。"],[24,"原子番号が同じで質量数が異なる原子を、互いに同位体(アイソトープ)といいます。"],[31,"同位体どうしは電子の数が同じなので、化学的性質はほぼ同じです。"],[37,"同位体の中には放射線を出して別の原子に変わるものがあり、放射性同位体といいます。くわしくは補足の動画で見ましょう。"]],
 svg:function(){
  var o="",X=[150,400,650],NM=["¹H","²H","³H"],cy=128;
  o+=ko(4.8,tt(400,160,"同じ元素でも中性子の数がちがう原子がある?",.4,26,"hv"));
  var pos=[[[0,0,1]],[[-10,0,1],[10,0,0]],[[0,12,1],[-11,-7,0],[11,-7,0]]];
  X.forEach(function(x,i){
    o+=cardR(x-110,40,220,232,5+i*.3)+ringO(x,cy,52,6.4+i*.3)+orbE(x,cy,52,7+i*.3,3.5,i*1.3,6.5);
    pos[i].forEach(function(p,j){
      if(p[2])o+=ptS(x+p[0],cy+p[1],1,6+i*.3,10);
      else{var dd=[0,15.2,19.2+(j-1)*.7][i];o+=pt(x+p[0],cy+p[1],0,dd,(i%2?-70:70),-60,10);}
    });
    var t0=[10.8,15.8,20.4][i];
    o+=tt(x,216,NM[i],t0,32,"fx")+tt(x,240,"質量数 "+(i+1),t0+.3,17,"nm")+tt(x,262,"中性子 "+i+"個",t0+.6,17,"mut");
  });
  o+=G(24,'<rect x="24" y="34" width="752" height="244" rx="16" style="fill:none;stroke:var(--accent);stroke-width:2.4;stroke-dasharray:8 6"/>');
  o+=ko(31,tt(400,306,"原子番号(陽子の数)は同じ。質量数がちがう → 同位体",24.6,21,"hv"));
  o+=G(31.4,'<g>'+X.map(function(x){return '<circle cx="'+x+'" cy="'+cy+'" r="57" style="fill:none;stroke:var(--flame);stroke-width:3"/>';}).join('')+'</g>')+ko(36.5,tt(400,306,"電子の数が同じ → 化学的性質はほぼ同じ",31.6,21,"hv"));
  o+=tg("補足",37)+tt(400,308,"放射性同位体 → 補足の動画へ",37.4,21,"hv");
  return o;}},
/* 5 イオン */
{d:54,caps:[[0,"原子は電気的に中性ですが電子を失ったり受け取ったりして、電気を帯びることがあります。"],[6,"電気を帯びた原子をイオンといいます。"],[10,"ナトリウム原子と塩素原子で見てみましょう。どちらも陽子と電子が同じ数で中性です。"],[17,"ナトリウム原子が電子を1個失うとナトリウムイオン Na⁺ になります。"],[23,"塩素原子はその電子を受け取って、塩化物イオン Cl⁻ になります。"],[30,"電子を失って、正(+)の電気を帯びたものを陽イオン、受け取って、負(−)の電気を帯びたものを陰イオンといいます。"],[38,"電子が2個出入りすれば、2+ や 2−になります。出入りした電子の数が電荷の大きさです。"],[46,"陽子の数は変わらないのでイオンになっても元素は同じです。"]],
 svg:function(){
  var o="",nx=200,cx2=600,cy=142;
  o+=cardR(60,62,280,236,.3)+cardR(460,62,280,236,.3);
  o+=G(.4,'<circle cx="'+nx+'" cy="'+cy+'" r="50" style="fill:'+CE+';stroke:var(--ink);stroke-width:1.8"/><circle cx="'+cx2+'" cy="'+cy+'" r="56" style="fill:'+CO+';stroke:var(--ink);stroke-width:1.8"/>');
  o+=ringO(nx,cy,76,.5)+ringO(cx2,cy,82,.5);
  o+=ko(17.8,tt(nx,cy+8,"Na",.6,26,"atxb"))+tt(nx,cy+8,"Na⁺",18,26,"atxb")+ko(22.6,tt(cx2,cy+8,"Cl",.6,26,"atxb"))+tt(cx2,cy+8,"Cl⁻",22.8,26,"atxb");
  /* 電子: Naのまわりを回り、1周期4s、t=17.4で右端 → 塩素へ移動 */
  o+='<g class="fadein" style="--d:.4s"><g transform="translate('+nx+' '+cy+')"><g class="out" style="--d:17.4s"><g class="orb" style="--dur:4s;--d:.4s"><circle cx="0" cy="-76" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g></g>';
  o+='<g class="fadein" style="--d:17.4s"><g class="out" style="--d:22.4s"><g class="trv" style="--d:17.4s;--dur:5s;--mx:'+(cx2-82-(nx+76))+'px;--my:0px"><circle cx="'+(nx+76)+'" cy="'+cy+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g>';
  o+=orbE(cx2,cy,82,22.4,4,Math.PI,7);
  o+=ko(17.8,tt(nx,248,"陽子11 ・ 電子11",.8,18,"nm"))+tt(nx,248,"陽子11 ・ 電子10",18,18,"hv");
  o+=ko(22.8,tt(cx2,248,"陽子17 ・ 電子17",.8,18,"nm"))+tt(cx2,248,"陽子17 ・ 電子18",23,18,"hv");
  o+=ko(17.8,tt(nx,282,"電荷 0",1.2,22,"nm"))+tt(nx,282,"電荷 +1",18,22,"hv")+ko(22.8,tt(cx2,282,"電荷 0",1.2,22,"nm"))+tt(cx2,282,"電荷 −1",23,22,"hv");
  o+=ko(16,tt(400,112,"電気を帯びた原子 = イオン",6.4,22,"hv"));
  o+=tt(nx,44,"陽イオン",30.4,26,"hv")+tt(cx2,44,"陰イオン",33.6,26,"hv");
  o+=ko(45.6,tt(400,328,"電子2個の出入り → 2+ ・ 2−",38.4,22,"hv"));
  o+=hlR(104,226,192,28,46)+hlR(504,226,192,28,46.4)+tt(400,330,"陽子の数は変わらない → 元素は同じ",46.8,22,"hv");
  return o;}},
/* 6 まとめ */
{d:24,caps:[[0,"原子をつくる3つの粒子を整理します。"],[6,"陽子と中性子は原子核に電子は原子核のまわりにあります。"],[13,"原子番号は陽子の数、質量数は陽子と中性子の数の和です。同位体は原子番号が同じで質量数がちがう原子です。"]],
 svg:function(){
  var rows=[["粒子","電気","質量(陽子=1)"],["陽子","+1","1"],["中性子","0","ほぼ 1"],["電子","−1","約 1/1840"]],o="";
  rows.forEach(function(r,i){var y=34+i*62;o+=cardR(60,y,680,54,.3+i*.5)+tt(150,y+36,r[0],.5+i*.5,i?24:19,i?"nm":"mut","start")+tt(400,y+36,r[1],.6+i*.5,i?26:19,i?"fx":"mut")+tt(560,y+36,r[2],.7+i*.5,i?22:19,i?"nm":"mut","start");});
  o+=ptS(105,34+62+27,1,1,13)+ptS(105,34+124+27,0,1.5,13)+orbE(105,34+186+27,16,2,2,0,6)+G(2,'<circle cx="105" cy="'+(34+186+27)+'" r="3" style="fill:var(--ink)"/>');
  o+=tt(400,316,"質量数 = 陽子 + 中性子  /  原子番号 = 陽子 = 電子",6.4,22,"hv");
  return o;}}
];
addHd2(L5,1,[[0,999,"原子の構造"]]);
addHd2(L5,2,[[0,999,"粒子の質量"]]);
addHd2(L5,3,[[0,999,"電子の数"]]);
addHd2(L5,4,[[0,999,"水素の同位体"]]);
addHd2(L5,5,[[0,999,"イオンとは"]]);
addHd2(L5,6,[[0,999,"まとめ"]]);
/* 補5: 放射性同位体と半減期【発展・補足】 */
function nuc14(cx,cy,np,d,sc,vibr){
  var P=[[0,0]],i,o="";for(i=0;i<6;i++){var t=i*Math.PI/3;P.push([14*Math.cos(t),14*Math.sin(t)]);}
  for(i=0;i<7;i++){var t2=i*2*Math.PI/7+.3;P.push([28*Math.cos(t2),28*Math.sin(t2)]);}
  /* 先頭np個を陽子に(散らして配置) */
  var ord=[0,2,4,7,10,13,9,12],pk={};for(i=0;i<np;i++)pk[ord[i]]=1;
  P.forEach(function(p,j){o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="6.6" style="fill:'+(pk[j]?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1"/>';});
  var g='<g transform="translate('+cx+' '+cy+') scale('+sc+')">'+(vibr?'<g class="vib" style="--ax:1.2px;--ay:1.2px;--dur:.12s">'+o+'</g>':o)+'</g>';
  return g;}
var L5S=[
{d:8,caps:[[0,"ここは発展・補足です。放射性同位体と半減期について、まとめます。"]],svg:title1("放射性同位体・半減期・年代測定")},
/* 1 放射性同位体 */
{d:42,caps:[[0,"同位体の中には原子核が不安定で放射線を出して、別の原子に変わるものがあります。これを放射性同位体といいます。"],[10,"炭素14の原子核を見てみましょう。陽子6個、中性子8個でふるえています。"],[18,"あるとき、中性子が1個、陽子に変わり、電子が飛び出します。この電子の流れがβ線です。このような変化をβ崩壊といいます。"],[28,"陽子が7個になったので原子番号7の窒素14に変わりました。質量数は変わりません。"],[36,"放射線にはα線・β線・γ線などがあります。次の場面でくわしく見ましょう。"]],
 svg:function(){
  var o="",cx=230,cy=172,sc=2.3;
  o+=ko(19.2,nuc14(cx,cy,6,0,sc,true))+G(19.2,nuc14(cx,cy,7,0,sc,false));
  o+=G(19,'<circle cx="'+cx+'" cy="'+cy+'" r="95" style="fill:none;stroke:var(--flame);stroke-width:3"/>');
  /* β線の電子 */
  o+='<g class="fadein" style="--d:19.2s"><g class="trv" style="--d:19.2s;--dur:2.6s;--mx:260px;--my:-80px"><circle cx="'+(cx+40)+'" cy="'+(cy-30)+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g>';
  o+=tt(cx+318,cy-96,"電子(β線)",21.5,20,"hv","start");
  o+=ko(28,tt(cx,48,"炭素14  <tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>C</tspan>",.6,26,"hv"))+tt(cx,48,"窒素14  <tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>N</tspan>",28.4,26,"hv");
  o+=cardR(470,196,300,110,.4)+ko(28,tt(620,232,"陽子 6 ・ 中性子 8",.8,20,"nm"))+tt(620,232,"陽子 7 ・ 中性子 7",28.4,20,"nm")+tt(620,264,"質量数 14(そのまま)",29,18,"mut")+tt(620,290,"原子番号 6 → 7",29.4,18,"hv");
  o+=tt(620,100,"α線 ・ β線 ・ γ線 など",36.4,22,"hv")+tt(620,132,"放射線を出す性質 = 放射能",38,18,"mut");
  return o;}},
/* 2 α崩壊・β崩壊・γ線 */
{d:58,caps:[[0,"放射性同位体の原子核が放射線を出して、別の原子核に変わることを放射性崩壊、または壊変といいます。放射線にはおもに3種類あります。"],[8,"α線はヘリウム原子核の流れです。陽子2個と中性子2個なのでα線を出すと質量数は4、原子番号は2、減ります。これをα崩壊といいます。ウラン238はトリウム234に変わります。"],[22,"β線は電子の流れです。原子核の中の中性子が陽子に変わるときに、電子が出ます。質量数は変わらず、原子番号が1、増えます。これをβ崩壊といいます。"],[36,"γ線は波長の短い電磁波です。原子核が余分なエネルギーを出すときに放出され、質量数も原子番号も変わりません。"],[48,"質量数が減るのはα崩壊だけです。β崩壊では原子番号が1、増えます。"]],
 svg:function(){
  var o="",CKc="var(--flame)";
  function iz(m,sym){return '<tspan dy="-.55em" font-size="70%">'+m+'</tspan><tspan dy=".55em">'+sym+'</tspan>';}
  function nuc(cx,t,lab,fillc,sz){return G(t,'<circle cx="'+cx+'" cy="130" r="40" style="fill:'+fillc+';stroke:var(--ink);stroke-width:2"/>')+tt(cx,138,lab,t,sz||22,"hv");}
  function col(cx,t0,head,L1,L2,lines,fn){
    var r=cardR(cx-128,36,256,232,t0-.4)+tt(cx,70,head,t0,24,"hv");
    r+=fn;
    lines.forEach(function(l,i){r+=tt(cx,192+i*22,l,t0+1+i*1.2,15.5,i<2?"nm":"hv");});
    return r;}
  var PA='var(--card,#fff)',DA='rgba(46,158,143,.25)';
  /* α */
  var a=ko(15,nuc(140,8.4,iz(238,"U"),CKc.length?"#E9ECEE":PA))+nuc(140,15,iz(234,"Th"),DA)
   +'<g class="fadein" style="--d:14s"><g class="trv" style="--d:14s;--dur:2s;--mx:85px;--my:-12px"><circle cx="140" cy="118" r="15" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.5"/><text x="140" y="124" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#fff">α</text></g></g>';
  o+=col(140,8,"α崩壊","","",["α線 = ヘリウム原子核","(陽子2・中性子2)","質量数 − 4","原子番号 − 2"],a);
  /* β */
  var b=ko(29,nuc(400,22.4,iz(14,"C"),"#E9ECEE"))+nuc(400,29,iz(14,"N"),DA)
   +'<g class="fadein" style="--d:28s"><g class="trv" style="--d:28s;--dur:2s;--mx:85px;--my:-12px"><circle cx="400" cy="118" r="10" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.5"/><text x="400" y="123" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#fff">e⁻</text></g></g>';
  o+=col(400,22,"β崩壊","","",["β線 = 電子の流れ","中性子 → 陽子 + 電子","質量数 変わらない","原子番号 + 1"],b);
  /* γ */
  var pts=[],i;for(i=0;i<=40;i++){pts.push((704+i*2.0).toFixed(1)+' '+(122+Math.sin(i*.9)*10).toFixed(1));}
  var g=ko(42,nuc(660,36.4,iz(60,"Ni*"),"rgba(232,121,59,.35)"))+nuc(660,42,iz(60,"Ni"),DA)
   +'<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:41s;--dur:1.6s;stroke:var(--flame);stroke-width:3;fill:none"/>';
  o+=col(660,36,"γ線","","",["γ線 = 波長の短い電磁波","余分なエネルギーを放出","質量数 変わらない","原子番号 変わらない"],g);
  o+=G(48,'<rect x="150" y="280" width="500" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,301,"質量数が 4 減るのは α崩壊だけ",48.4,16,"hv");
  return o;}},
/* 3 半減期 */
{d:46,caps:[[0,"放射性同位体の原子は時間が経過すると、決まった割合で別の原子に変わっていきます。"],[5,"はじめにある原子の半分が変わるまでの時間を、半減期といいます。"],[10,"たとえば、はじめに64個あるとします。半減期が1回すぎると残りは 1/2 の32個です。"],[19,"さらに1回すぎると1/2 の 1/2 で、はじめの 1/4、16個です。"],[28,"もう1回すぎると1/8、8個。"],[36,"半減期の回数が n のとき、残りははじめの (1/2)ⁿ です。"]],
 svg:function(){
  var o="",i,gx=40,gy=58,sp=23,E=[[12,32,"32個 (1/2)"],[21,48,"16個 (1/4)"],[30,56,"8個 (1/8)"]];
  o+=cardR(24,36,340,262,.2);
  for(i=0;i<64;i++){
    var x=gx+22+(i%8)*sp+ (i%8)*2,y=gy+16+Math.floor(i/8)*sp;x=gx+26+(i%8)*38;y=gy+14+Math.floor(i/8)*25;
    var step=i>=32?1:(i>=16?2:(i>=8?3:99));
    var red='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>';
    var gry='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>';
    if(step===99)o+=G(.4+i*.01,red);
    else{var T=[0,12,21,30][step];o+=G(.4+i*.01,ko(T,red))+G(T,gry);}
  }
  o+=ko(12,tt(194,286,"残り 64個",.8,20,"nm"))+ko(21,tt(194,286,"残り 32個 (1/2)",12.4,20,"hv"))+ko(30,tt(194,286,"残り 16個 (1/4)",21.4,20,"hv"))+tt(194,286,"残り 8個 (1/8)",30.4,20,"hv");
  /* グラフ */
  var ox=430,oy=262,W=330,H=190,T=96;
  o+=G(3,'<path d="M'+ox+' '+(oy-H-16)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-22,"残りの割合",3.2,15,"mut","start")+tt(ox+W-30,oy+44,"経過時間",3.2,15,"mut");
  [[1,"1"],[.5,"1/2"],[.25,"1/4"],[.125,"1/8"]].forEach(function(r){var y=oy-H*r[0];o+=G(3.2,'<line x1="'+ox+'" y1="'+y+'" x2="'+(ox+W)+'" y2="'+y+'" style="stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 4"/>')+tt(ox-8,y+5,r[1],3.2,14,"mut","end");});
  [1,2,3].forEach(function(k){o+=tt(ox+k*T,oy+20,k+"回",3.2+k*.2,14,"mut");});
  var pts=[];for(i=0;i<=60;i++){var xx=i*T*3/60;pts.push((ox+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/T)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:3s;--dur:27s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  [[1,12],[2,21],[3,30]].forEach(function(p,j){var y=oy-H*Math.pow(.5,p[0]);o+=G(p[1],'<line x1="'+(ox+p[0]*T)+'" y1="'+oy+'" x2="'+(ox+p[0]*T)+'" y2="'+y+'" style="stroke:var(--flame);stroke-width:1.6;stroke-dasharray:4 3"/><circle cx="'+(ox+p[0]*T)+'" cy="'+y+'" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>');});
  o+=G(5,'<circle cx="'+ox+'" cy="'+(oy-H)+'" r="5" style="fill:var(--flame)"/>');
  o+=tt(ox+190,oy-H+4,"半減期 = 1回",5.4,18,"hv")+tt(560,330,"n回後: (1/2)ⁿ",36.4,24,"hv");
  return o;}},
/* 3 半減期の長さ */
{d:30,caps:[[0,"半減期は放射性同位体の種類ごとに決まっていて、温度や圧力では変わりません。"],[8,"ヨウ素131は約8日。医療に使われます。"],[15,"炭素14は5730年。年代測定に使われます。"],[22,"ウラン238は約45億年ととても長い半減期です。"]],
 svg:function(){
  var o="",C=[[8,"ヨウ素131","<tspan dy='-.55em' font-size='70%'>131</tspan><tspan dy='.55em'>I</tspan>","約8日","医療",.12],[15,"炭素14","<tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>C</tspan>","5730年","年代測定",.5],[22,"ウラン238","<tspan dy='-.55em' font-size='70%'>238</tspan><tspan dy='.55em'>U</tspan>","約45億年","岩石の年代測定",1]];
  C.forEach(function(c,i){var x=40+i*250,te=c[0];
    o+=cardR(x,50,220,230,te)+tt(x+110,96,c[2],te+.2,38,"fx")+tt(x+110,124,c[1],te+.3,18,"nm");
    /* 半減期の長さ(時計ではなく棒) */
    o+=G(te+.6,'<rect x="'+(x+20)+'" y="146" width="180" height="16" rx="8" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:1.2"/>')+'<g class="grow" style="--d:'+(te+.8)+'s"><rect x="'+(x+20)+'" y="146" width="'+Math.max(6,Math.round(180*c[5]))+'" height="16" rx="8" style="fill:var(--flame)"/></g>';
    o+=tt(x+110,196,"半減期",te+1,15,"mut")+tt(x+110,230,c[3],te+1.2,28,"hv")+tt(x+110,264,c[4],te+1.6,17,"cl");});
  o+=tt(400,318,"半減期の長さは種類ごとにちがう(棒は長さの目安)",.8,20,"hv");
  return o;}},
/* 4 年代測定のしくみ */
{d:38,caps:[[0,"宇宙線のはたらきで大気中には放射性同位体の炭素14がつねに少しずつできています。"],[8,"植物は光合成で二酸化炭素を取りこみ、呼吸で放出しています。つねに出し入れしているので生きている間、体内の炭素14の割合は大気と同じで、一定です。"],[19,"枯れると取りこみが止まり、体内の炭素14は半減期5730年ごとに、半分になっていきます。"],[30,"残っている割合を測れば、枯れてからの年代がわかります。"]],
 svg:function(){
  var o="",tx=170,A=[[250,48,163,196],[300,86,177,214],[230,110,163,232],[330,70,177,246]];
  o+='<path d="M20 268 L420 268" style="stroke:var(--ink);stroke-width:3"/>';
  o+=G(.4,'<rect x="'+(tx-15)+'" y="170" width="30" height="98" style="fill:#9A6B43;stroke:var(--ink);stroke-width:1.6"/>');
  o+=ko(19,G(.4,'<circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx-38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx+38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386"/>'));
  o+=tt(300,28,"大気中の <tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>C</tspan>",.8,17,"mut");
  A.forEach(function(a,i){var x=a[0],y=a[1],tx2=a[2],ty=a[3],te=8.6+i*1.8,dxx=tx2-x,dyy=ty-y;
    o+=ko(te,G(.6+i*.2,'<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>'));});
  /* 呼吸で放出: 葉から大気へ */
  o+=ko(19,[[196,150,318,110],[190,140,326,134],[184,160,318,158]].map(function(a,i){var te=9.6+i*1.8;return '<g class="trv" style="--d:'+te+'s;--dur:1.6s;--mx:'+(a[2]-a[0])+'px;--my:'+(a[3]-a[1])+'px"><g class="fadein" style="--d:'+te+'s"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g></g>';}).join(''));
  o+=ko(19,tt(342,126,"呼吸で放出",9,15,"hv","start")+tt(342,202,"光合成で取りこむ",8.6,15,"hv","start"));
  /* 取りこみ: 同じ位置から幹へ移動する別の点を重ねる */
  A.forEach(function(a,i){var te=8.6+i*1.8,dxx=a[2]-a[0],dyy=a[3]-a[1];
    o+='<g class="trv" style="--d:'+te+'s;--dur:1.6s;--mx:'+dxx+'px;--my:'+dyy+'px"><g class="fadein" style="--d:'+te+'s"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g></g>';});
    o+=G(19,'<rect x="40" y="276" width="260" height="1" style="fill:none"/>');
  /* 枯れた後: 半分が別の原子(灰色)に */
  o+=G(24,'<circle cx="163" cy="196" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/><circle cx="163" cy="232" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(30,'<circle cx="177" cy="246" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=ko(19,tt(tx,296,"生きている木",8.4,18,"nm"));
  o+=tt(tx,296,"枯れた木",19.4,18,"nm");
  /* グラフ */
  var ox=470,oy=250,W=290,H=150;
  o+=G(.6,'<path d="M'+ox+' '+(oy-H-18)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-24,"体内の <tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>C</tspan> の割合",.8,15,"mut","start")+tt(ox+W-24,oy+28,"時間",.8,15,"mut");
  o+='<path class="draw" pathLength="1" d="M'+ox+' '+(oy-H)+' L'+(ox+120)+' '+(oy-H)+'" style="--d:8s;--dur:11s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  var pts=[];for(var i=0;i<=40;i++){var xx=i*170/40;pts.push((ox+120+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/60)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:19s;--dur:11s;stroke:var(--flame);stroke-width:3;fill:none"/>';
  o+=tt(ox+60,oy-H+26,"一定",12,17,"hv")+G(19,'<line x1="'+(ox+120)+'" y1="'+(oy-H-12)+'" x2="'+(ox+120)+'" y2="'+oy+'" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>')+tt(ox+120,oy+20,"枯れる",19.4,14,"mut");
  o+=tt(ox+215,oy-H+40,"半分ずつ減る",22,17,"hv");
  return o;}},
/* 5 年代測定の計算 */
{d:40,caps:[[0,"木が枯れてからの時間と炭素14の割合の関係です。5730年ごとに半分になります。"],[22,"遺跡から出た木片の炭素14の割合が、生きている木の 1/4 だったとします。"],[29,"1/4 は半減期2回分です。5730年 × 2 = 11460年前に枯れた木だとわかります。"]],
 svg:function(){
  var o="",S=[["生きている木","0年",1,.4],["半減期1回","5730年後",.5,5],["半減期2回","11460年後",.25,11],["半減期3回","17190年後",.125,17]];
  S.forEach(function(s,i){var x=20+i*192,te=s[3];
    o+=cardR(x,44,176,206,te)+tt(x+88,76,s[0],te+.2,17,"nm")+G(te+.3,'<rect x="'+(x+38)+'" y="88" width="100" height="26" rx="6" style="fill:#B68350;stroke:var(--ink);stroke-width:1.4"/><ellipse cx="'+(x+138)+'" cy="101" rx="6" ry="13" style="fill:#D9B58A;stroke:var(--ink);stroke-width:1.2"/>');
    var nr=Math.round(8*s[2]);
    for(var j=0;j<8;j++){var dx=x+36+(j%4)*34,dy=140+Math.floor(j/4)*34;
      o+=G(te+.5+j*.1,'<circle cx="'+dx+'" cy="'+dy+'" r="11" style="fill:'+(j<nr?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.2"/>');}
    o+=tt(x+88,226,s[1],te+1.2,19,"hv");
    if(i<3)o+=arr1(x+178,150,x+190,te+1.4);});
  o+=hlR(404,40,184,214,23);
  o+=tt(400,284,"炭素14が 1/4 → 半減期2回分",23,22,"hv")+tt(400,320,"5730年 × 2 = 11460年前",30,24,"hv");
  return o;}},
/* 6 まとめ */
{d:20,caps:[[0,"放射性同位体と半減期をまとめます。"],[5,"放射性同位体は放射線を出して、別の原子に変わります。"],[11,"半減期は原子の数が半分になる時間で、元素ごとに決まっています。n回後は (1/2)ⁿ です。"]],
 svg:function(){
  var o="";
  o+=cardR(60,40,680,70,.3)+tt(400,84,"放射性同位体 = 放射線(α線・β線・γ線)を出して別の原子に変わる同位体",.6,19,"hv");
  o+=cardR(60,126,680,70,5)+tt(400,170,"半減期 = 原子の数が半分になるまでの時間",5.4,22,"hv");
  o+=cardR(60,212,680,70,11)+tt(400,256,"n回後の残り = はじめの (1/2)ⁿ   例: <tspan dy='-.55em' font-size='70%'>14</tspan><tspan dy='.55em'>C</tspan> は 5730年",11.4,22,"hv");
  return o;}}
];
addHd2(L5S,1,[[0,999,"放射性同位体"]]);
addHd2(L5S,2,[[0,999,"放射性崩壊"]]);
addHd2(L5S,3,[[0,999,"半減期"]]);
addHd2(L5S,4,[[0,999,"半減期の長さ"]]);
addHd2(L5S,5,[[0,999,"炭素14と木"]]);
addHd2(L5S,6,[[0,999,"年代測定"]]);
addHd2(L5S,7,[[0,999,"まとめ"]]);
addHd2(L5S,0,[[0,999,"発展・補足"]]);
/* ========== 第3回 電子配置 ========== */
var L6=[
{d:6,caps:[[0,"第6回は電子が原子の中でどう並んでいるかを学びます。"]],svg:title1("電子殻・電子配置・最外殻電子・価電子・貴ガス")},
/* 1 電子殻 */
{d:36,caps:[[0,"電子は原子核のまわりのいくつかの層に分かれて存在します。この層を電子殻といい、原子核に近い内側からK殻、L殻、M殻、N殻と呼びます。"],[10,"各電子殻に入れる電子の最大数は決まっていて、内側から n 番目の殻には2n² 個まで入ります。"],[20,"K殻は2個、L殻は8個、M殻は18個、N殻は32個です。"],[29,"原子核に近い殻ほどエネルギーが低く、電子は内側の殻から順に入ります。"]],
 svg:function(){
  var o="",cx=190,cy=184,R=[30,62,94,126],N=["K","L","M","N"];
  o+='<g class="fadein" style="--d:.3s"><circle cx="'+cx+'" cy="'+cy+'" r="5" style="fill:var(--ink)"/></g>';
  R.forEach(function(r,i){o+='<g class="fadein" style="--d:'+(1.5+i*2)+'s"><circle class="shell" style="stroke-dasharray:none;stroke-width:2" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/></g>'+tt(cx+r*.707+2,cy-r*.707-4,N[i]+"殻",1.8+i*2,18,"hv","start");});
  var rows=[["K殻","n=1","2×1² = 2個"],["L殻","n=2","2×2² = 8個"],["M殻","n=3","2×3² = 18個"],["N殻","n=4","2×4² = 32個"]];
  rows.forEach(function(r,i){var y=42+i*70,d=10.5+i*2.2;o+=cardR(400,y,360,58,d)+tt(420,y+38,r[0],d+.2,24,"nm","start")+tt(500,y+37,r[1],d+.3,18,"mut","start")+tt(580,y+38,r[2],d+.5,22,"hv","start");});
  return o;}},
/* 2 電子配置のルール */
{d:50,caps:[[0,"電子は内側の電子殻から順に入ります。K殻が満員になってからL殻に入ります。"],[4.5,"ナトリウム Na は電子が11個です。まずK殻に2個、次にL殻に8個、残りの1個がM殻に入ります。"],[13,"電子殻ごとの電子の数を並べたものを、電子配置といいます。Na は K殻2・L殻8・M殻1 です。"],[22,"いちばん外側の電子殻にある電子を最外殻電子といいます。Na の最外殻電子は1個です。"],[31,"最外殻電子はイオンになるときや、原子が結びつくときに重要なはたらきをするので、価電子ともいいます。"],[40,"原子番号19のカリウム K ではM殻に8個入ったあと次の電子はN殻に入ります。"]],
 svg:function(){
  var o="",cx=210,cy=188;
  o+=bohr(cx,cy,11,34,4,{base:30,step:.5,nr:5,er:5.5,hl:true});
  o+=tt(cx,60,"ナトリウム Na(電子11個)",4,20,"mut");
  var rows=[["K殻","2個",6.4],["L殻","8個",8.4],["M殻","1個",10.4]];
  rows.forEach(function(r,i){var y=52+i*44;o+=cardR(440,y,320,38,r[2])+tt(460,y+28,r[0],r[2]+.2,22,"nm","start")+tt(620,y+28,r[1],r[2]+.4,22,"nm","start");});
  o+=tt(600,246,"電子配置  K2 L8 M1",14,24,"hv")+tt(600,280,"最外殻電子 = 1個",23,24,"hv")+tt(600,314,"= 価電子 1個",32,24,"hv");
  o+=tg("補足",40)+tt(600,214,"K(19)は K2 L8 M8 N1",41,18,"mut");
  return o;}},
/* 3 周期表 */
{d:68,caps:[[0,"原子番号1〜20の元素の電子配置を、並べて見てみましょう。縦の列を族、横の行を周期といいます。"],[7,"第1周期は水素 H とヘリウム He です。K殻に電子が1個、2個と入ります。"],[14,"第2周期はリチウム Li からネオン Ne までです。L殻に電子が1個ずつ増えて、Ne で8個になります。"],[25,"第3周期はナトリウム Na からアルゴン Ar までです。M殻に電子が入って、Ar で8個になります。"],[36,"第4周期はカリウム K とカルシウム Ca です。M殻が8個のまま、N殻に電子が入ります。"],[45,"同じ族の元素は最外殻電子の数が同じです。1族は1個、2族は2個、13族は3個、14族は4個、15族は5個、16族は6個、17族は7個です。"],[58,"18族はHe だけ2個、ほかは8個です。最外殻電子の数が同じ元素は性質がよく似ています。"]],
 svg:function(){
  var G=["1","2","13","14","15","16","17","18"],X0=150,DX=84,Y0=[72,134,196,258],o="",i,j;
  var els=[["H","He"],["Li","Be","B","C","N","O","F","Ne"],["Na","Mg","Al","Si","P","S","Cl","Ar"],["K","Ca"]];
  var Z0=[1,3,11,19],rowD=[7,14.5,25.5,36.5];
  G.forEach(function(g,k){o+=tt(X0+k*DX,24,g+"族",.4,15,"th");});
  for(j=0;j<4;j++)o+=tt(46,Y0[j]+5,(j+1)+"周期",.4,15,"th");
  var cells=[];
  for(i=0;i<2;i++){cells.push([0,i?7:0,1+i,"H He".split(" ")[i]]);}
  /* 1周期は族1と18 */
  var cols=[[0,7],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7],[0,1]];
  for(j=0;j<4;j++){
    cols[j].forEach(function(c,idx){
      var Z=Z0[j]+(j===0?idx:idx),x=X0+c*DX,y=Y0[j],d=rowD[j]+idx*(j?.5:1.2);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+(x-38)+'" y="'+(y-29)+'" width="76" height="58" rx="5"/></g>'+tt(x-33,y-16,els[j][idx],d,13,"th","start")+bohr(x,y,Z,j===3?5.3:6.5,d,{base:j===3?4.5:5.5,nr:2.4,er:1.9});
    });
  }
  /* 矢印と最外殻電子数 */
  var NUM=["1","2","3","4","5","6","7","8(2)"];
  for(i=0;i<8;i++){var yb=(i<2)?(Y0[3]+29):(i===7?Y0[2]+29:Y0[2]+29);if(i===7)yb=Y0[2]+29;o+=arrD(X0+i*DX,yb+2,300,45+i*.6);o+=tt(X0+i*DX,326,NUM[i],45.2+i*.6,22,"nm");}
  o+=tt(44,300,"最外殻",45,14,"th")+tt(44,320,"電子数",45,14,"th");
  return o;}},
/* 4 貴ガスとイオン */
{d:44,caps:[[0,"ヘリウム He、ネオン Ne、アルゴン Ar などの18族の元素を、貴ガス(希ガス)といいます。"],[6,"貴ガスの電子配置は安定でほかの原子と結びつきにくく、イオンにもなりにくいので価電子の数は0とします。"],[16,"ナトリウム Na は電子を1個失うと、Ne と同じ電子配置の Na⁺ になって安定します。"],[26,"フッ素 F は電子を1個受け取ると、Ne と同じ電子配置の F⁻ になって安定します。"],[36,"このように原子は貴ガスと同じ電子配置になろうとします。"]],
 svg:function(){
  var o="",Y=150,u=13,b=8;
  o+=bohr(400,Y,10,u,.3,{base:b,er:3,nr:3.5})+tt(400,236,"Ne",.5,24,"fx");
  o+=bohr(110,Y,11,u,16,{base:b,er:3,nr:3.5,hl:true})+tt(110,236,"Na",16.2,24,"fx");
  o+=arr1(166,Y,214,17)+tt(190,Y-16,"−e⁻",17,16,"mut");
  o+=bohr(260,Y,11,u,18,{sh:[2,8],base:b,er:3,nr:3.5})+tt(260,236,"Na⁺",18.2,24,"fx");
  o+=bohr(690,Y,9,u,26,{base:b,er:3,nr:3.5,hl:true})+tt(690,236,"F",26.2,24,"fx");
  o+=arr1(636,Y,586,27)+tt(611,Y-16,"+e⁻",27,16,"mut");
  o+=bohr(540,Y,9,u,28,{sh:[2,8],base:b,er:3,nr:3.5})+tt(540,236,"F⁻",28.2,24,"fx");
  o+='<g class="fadein" style="--d:36s"><path d="M218 262 L218 272 L582 272 L582 262" class="arr" style="stroke-width:2"/></g>'+tt(400,306,"どれも Ne と同じ電子配置",36.4,22,"hv");
  return o;}},
/* 5 まとめ */
{d:20,caps:[[0,"電子配置のポイントをまとめます。電子は内側の殻から順に入り、最外殻電子の数が元素の性質を決めます。"],[10,"貴ガスは安定で価電子0。ほかの原子は電子を出し入れして貴ガスと同じ電子配置になろうとします。"]],
 svg:function(){
  var rows=[["電子殻","K・L・M・N … 最大 2n² 個"],["電子配置","内側の殻から順に入る"],["最外殻電子","価電子(貴ガスは 0)"],["安定な配置","貴ガスと同じ電子配置"]],o="";
  rows.forEach(function(r,i){var y=44+i*66;o+=cardR(60,y,680,56,.3+i*2.2)+tt(90,y+38,r[0],.5+i*2.2,24,"nm","start")+tt(330,y+38,r[1],.8+i*2.2,22,"cl","start");});
  return o;}}
];
addHd2(L6,1,[[0,999,"電子殻"]]);
addHd2(L6,2,[[0,999,"電子配置"]]);
addHd2(L6,3,[[0,999,"周期表へ"]]);
addHd2(L6,4,[[0,999,"貴ガス"]]);
addHd2(L6,5,[[0,999,"まとめ"]]);
/* ========== 第6回 問題ページ(ドリル / 基礎問 / 発展問) ========== */
function ec(cx,cy,Z,u,base,d,o){o=o||{};o.base=base;o.er=o.er||3.6;o.nr=o.nr||5;return bohr(cx,cy,Z,u,d,o);}
function hlb(x,y,w,h,d){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>');}
/* ---- ドリル ---- */
var L6D=[
{d:6,caps:[[0,"第6回のドリルです。電子殻と電子配置を短い問題で確かめましょう。問題を見て、答えを考えてから解説を見てください。"]],svg:title1("第6回 ドリル")},
pq({k:"ドリル 1/6",q:"K殻に入ることのできる電子は最大で何個か?",opts:["2個","8個","18個"],ans:0,ac:"答えはア、2個です。n番目の電子殻には 2n² 個まで入ります。K殻は n=1 なので2×1²=2個です。",
 fig:function(r){return ec(560,215,0,14,34,.6,{sh:[0]})+tt(560,282,"K殻",.8,17,"nm")
  +ko(r,tt(690,204,"?",.8,30,"hv"))+tt(690,196,"2 × 1² =",r,19,"nm")+tt(690,228,"2個",r+.3,26,"hv")
  +G(r+.6,'<circle cx="'+(560+34)+'" cy="215" r="5" style="fill:var(--accent)"/><circle cx="'+(560-34)+'" cy="215" r="5" style="fill:var(--accent)"/>');}}),
pq({k:"ドリル 2/6",q:"M殻に入ることのできる電子は最大で何個か?",opts:["8個","18個","32個"],ans:1,ac:"答えはイ、18個です。M殻は n=3 なので2×3²=18個です。",
 fig:function(r){return ec(560,215,0,22,22,.6,{sh:[0,0,0]})+tt(560,206,"K",.8,13,"mut")+tt(560+22,180,"L",.9,13,"mut")+tt(560+44,152,"M",1,13,"mut")
  +G(r,'<circle cx="560" cy="215" r="66" style="fill:none;stroke:#1E9E5A;stroke-width:4"/>')+ko(r,tt(700,210,"?",.8,30,"hv"))+tt(700,196,"2 × 3² =",r,19,"nm")+tt(700,230,"18個",r+.3,26,"hv");}}),
pq({k:"ドリル 3/6",q:"ナトリウム Na(原子番号11)の最外殻電子は、何個か?",opts:["1個","2個","8個"],ans:0,ac:"答えはア、1個です。電子11個はK殻に2個、L殻に8個、M殻に1個と入ります。いちばん外のM殻の1個が最外殻電子です。",
 fig:function(r){return ec(550,215,11,20,22,.6,{hl:true,er:4})+tt(550,306,"Na",.8,18,"nm")
  +tt(690,170,"K殻  2個",1,17,"nm")+tt(690,200,"L殻  8個",1.6,17,"nm")+tt(690,230,"M殻  1個",2.2,17,"nm")+hlb(630,208,120,32,r)+tt(690,266,"最外殻電子 = 1個",r,17,"hv");}}),
pq({k:"ドリル 4/6",q:"塩素 Cl(原子番号17)の最外殻電子は、何個か?",opts:["1個","7個","8個"],ans:1,ac:"答えはイ、7個です。電子17個はK殻に2個、L殻に8個、M殻に7個と入ります。",
 fig:function(r){return ec(550,215,17,20,22,.6,{hl:true,er:4})+tt(550,306,"Cl",.8,18,"nm")
  +tt(690,170,"K殻  2個",1,17,"nm")+tt(690,200,"L殻  8個",1.6,17,"nm")+tt(690,230,"M殻  7個",2.2,17,"nm")+hlb(630,208,120,32,r)+tt(690,266,"最外殻電子 = 7個",r,17,"hv");}}),
pq({k:"ドリル 5/6",q:"価電子の数が 0 とされる原子はどれか?",opts:["ネオン Ne","ナトリウム Na","塩素 Cl"],ans:0,ac:"答えはア、ネオン Ne です。Ne は貴ガスで電子配置が安定でほかの原子と結びつきにくいので、価電子の数は 0 とします。",
 fig:function(r){return ec(540,215,10,22,22,.6,{er:4})+tt(540,296,"Ne(貴ガス)",.8,17,"nm")+G(r,'<circle cx="540" cy="215" r="62" style="fill:rgba(30,158,90,.12);stroke:#1E9E5A;stroke-width:3.5"/>')
  +tt(690,200,"電子配置が安定",r,17,"nm")+tt(690,232,"価電子 = 0",r+.5,24,"hv");}}),
pq({k:"ドリル 6/6",q:"同じ族の元素で等しくなるものはどれか?",opts:["原子番号","最外殻電子の数","電子殻の数"],ans:1,ac:"答えはイ、最外殻電子の数です。同じ族の元素は最外殻電子の数が同じなので、性質がよく似ています。",
 fig:function(r){var s="",X=[490,590,690],Z=[3,11,19],N=["Li","Na","K"];
  X.forEach(function(x,i){s+=ec(x,205,Z[i],i<2?14:11,i<2?9:7,.6+i*.3,{hl:true,er:3.2,nr:4})+tt(x,284,N[i],.8+i*.3,18,"nm");});
  return s+tt(590,134,"1族",.8,17,"hv")+hlb(448,160,284,104,r)+tt(590,306,"どれも 最外殻電子 1個",r,17,"hv");}})
];
/* ---- 基礎問 ---- */
var L6B=[
{d:6,caps:[[0,"第6回の基礎問です。標準的な問題を図と一緒に考えます。"]],svg:title1("第6回 基礎問")},
pq({k:"基礎問 1/4",q:"電子配置が K殻2個・L殻8個・M殻2個 の原子は、どれか。|原子番号はNa=11、Mg=12、Al=13、Ca=20 です。",cap:"電子配置がK殻2個、L殻8個、M殻2個の原子はどれかを選びます。原子番号はNaが11、Mgが12、Alが13、Caが20です。",
 opts:["Na","Mg","Al","Ca"],ans:1,ac:"答えはイ、Mg です。電子の総数は2+8+2=12個です。原子では電子の数が原子番号に等しいので、原子番号12のマグネシウムです。",
 fig:function(r){return ec(550,225,12,18,20,.6,{hl:true,er:3.8})+tt(550,306,"?",.8,22,"hv")+tt(690,180,"2 + 8 + 2",1,22,"nm")+tt(690,212,"= 12個",r-1,22,"nm")+tt(690,246,"原子番号 12",r,20,"hv")+hlb(612,225,156,34,r)+ko(r,tt(550,306,"?",.8,22,"hv"))+tt(550,306,"Mg",r,22,"hv");}}),
pq({k:"基礎問 2/4",q:"硫黄 S(原子番号16)の電子配置として、正しいものを選びなさい。",
 opts:["K2 L8 M6","K2 L7 M7","K2 L6 M8","K2 L8 M8"],ans:0,ac:"答えはア、K2 L8 M6 です。内側の殻から順にK殻に2個、L殻に8個、残りの6個がM殻に入ります。",
 fig:function(r){var s=ec(550,222,16,18,20,.6,{hl:true,er:3.8})+tt(550,306,"S",.8,20,"nm");
  [["K殻 2個",170,1],["L殻 8個",200,2],["M殻 6個",230,3]].forEach(function(t,i){s+=tt(690,t[1],t[0],t[2],18,"nm");});
  return s+tt(690,262,"2 + 8 + 6 = 16",r,18,"hv")+hlb(626,208,128,32,r);}}),
pq({k:"基礎問 3/4",q:"最外殻電子の数が等しい原子の組み合わせを、1つ選びなさい。",
 opts:["Li と Na","Be と B","C と O","N と Ne"],ans:0,ac:"答えはア、Li と Na です。どちらも1族で最外殻電子は1個です。Be は2個、B は3個、C は4個、O は6個、N は5個、Ne は8個です。",
 fig:function(r){var s=ec(520,192,3,16,10,.6,{hl:true,er:3.4,nr:4})+ec(680,192,11,14,10,1,{hl:true,er:3.4,nr:4})+tt(520,266,"Li  K2 L1",.8,16,"nm")+tt(680,266,"Na  K2 L8 M1",1.2,16,"nm");
  return s+tt(600,134,"どちらも 1族",r-1,17,"hv")+hlb(450,144,300,134,r)+tt(600,304,"最外殻電子 1個ずつ",r,17,"hv");}}),
pq({k:"基礎問 4/4",q:"マグネシウム Mg が安定な陽イオンになったとき、同じ電子配置になる貴ガスは?",
 opts:["He","Ne","Ar"],ans:1,ac:"答えはイ、Ne です。Mg は最外殻電子2個を放して Mg²⁺ になり、K2 L8 の Ne と同じ電子配置になります。",
 fig:function(r){var s=ec(470,168,12,12,12,.6,{hl:true,er:3.2,nr:4})+tt(470,238,"Mg",.8,19,"nm")+arr1(528,168,598,1.2)+tt(563,150,"−2e⁻",1.4,15,"mut")
  +ec(670,168,12,12,12,2,{sh:[2,8],er:3.2,nr:4})+tt(670,238,"Mg²⁺",2.2,19,"nm");
  return s+G(r,'<path d="M480 262 L480 272 L760 272 L760 262" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(620,298,"Ne と同じ電子配置(K2 L8)",r,17,"hv");}})
];
/* ---- 発展問 ---- */
var L6A=[
{d:6,caps:[[0,"第6回の発展問です。教科書の少し先の内容にもふれる問題です。図と一緒に考えます。"]],svg:title1("第6回 発展問")},
pq({k:"発展問 1/3",q:"カリウム K(原子番号19)の19番目の電子は、M殻に空きがあるのにN殻に入る。|その理由として、最も適切なものを選びなさい。",cap:"カリウムの19番目の電子はM殻に空きがあるのにN殻に入ります。その理由として、最も適切なものを選びます。",
 opts:["M殻は8個で満員になるから","N殻の4sがM殻の3dより低いから","N殻のほうが原子核に近いから"],ans:1,ac:"答えはイです。M殻の3d軌道よりN殻の4s軌道のほうがエネルギーが低いので、19番目の電子は先に4sに入ります。",
 fig:function(r){var L=[["1s",300],["2s",276],["2p",258],["3s",236],["3p",218],["4s",196],["3d",176]],s="";
  s+=G(.6,'<line x1="440" y1="316" x2="440" y2="128" style="stroke:var(--ink);stroke-width:2.5"/><path d="M440 122 L434 134 L446 134Z" style="fill:var(--ink)"/>')+tt(500,126,"エネルギー",.6,13,"mut");
  L.forEach(function(l,i){s+=G(.8+i*.25,'<line x1="470" y1="'+l[1]+'" x2="560" y2="'+l[1]+'" style="stroke:var(--ink);stroke-width:3.5"/>')+tt(600,l[1]+5,l[0],.8+i*.25,16,"nm");});
  s+=hlb(462,182,106,28,r)
  +tt(690,170,"4s < 3d",r+.6,22,"hv")+tt(690,246,"19番目の電子は",r+1.4,15,"cl")+tt(690,268,"4s に入る",r+1.6,17,"hv");return s;}}),
pq({k:"発展問 2/3",q:"ナトリウムイオン Na⁺ とネオン Ne で等しいものはどれか。",
 opts:["電子の数","陽子の数","原子番号"],ans:0,ac:"答えはア、電子の数です。Na⁺ も Ne も電子は10個です。陽子の数はNa⁺ が11個、Ne が10個で異なります。",
 fig:function(r){var s=ec(510,200,11,14,12,.6,{sh:[2,8],er:3.4,nr:5})+ec(690,200,10,14,12,1,{er:3.4,nr:5})+tt(510,282,"Na⁺",.8,20,"nm")+tt(690,282,"Ne",1.2,20,"nm");
  return s+hlb(450,138,300,28,r)+tt(600,158,"電子 10個 と 10個",r,17,"hv")+tt(510,306,"陽子 11",r+1,15,"cl")+tt(690,306,"陽子 10",r+1,15,"cl");}}),
pq({k:"発展問 3/3",q:"塩素 Cl が電子を1個受け取ってできる Cl⁻ と、同じ電子配置の貴ガスは?",
 opts:["He","Ne","Ar"],ans:2,ac:"答えはウ、Ar です。Cl は電子17個で1個受け取ると18個になり、K2 L8 M8 の Ar と同じ電子配置になります。",
 fig:function(r){var s=ec(470,168,17,10,12,.6,{hl:true,er:3,nr:4})+tt(470,238,"Cl",.8,19,"nm")+arr1(528,168,598,1.2)+tt(563,150,"+e⁻",1.4,15,"mut")
  +ec(670,168,18,10,12,2,{er:3,nr:4})+tt(670,238,"Cl⁻",2.2,19,"nm");
  return s+G(r,'<path d="M480 262 L480 272 L760 272 L760 262" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(620,298,"Ar と同じ電子配置(K2 L8 M8)",r,17,"hv");}})
];
(function(){[L6D,L6B,L6A].forEach(function(A){A.forEach(function(sc,i){if(i>0)addHd2(A,i,[[0,sc.r,"問題"],[sc.r,sc.d,"解説"]]);});});})();
/* ========== 第7回 周期表と元素の性質 ========== */
var T7=[
 [[1,"H"],[18,"He"]],
 [[1,"Li"],[2,"Be"],[13,"B"],[14,"C"],[15,"N"],[16,"O"],[17,"F"],[18,"Ne"]],
 [[1,"Na"],[2,"Mg"],[13,"Al"],[14,"Si"],[15,"P"],[16,"S"],[17,"Cl"],[18,"Ar"]],
 "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ").map(function(s,i){return [i+1,s];}),
 "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ").map(function(s,i){return [i+1,s];}),
 "Cs Ba".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"57-71"]]).concat("Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn".split(" ").map(function(s,i){return [i+4,s];})),
 "Fr Ra".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"89-103"]]).concat("Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ").map(function(s,i){return [i+4,s];}))
];
var NONM7="H He B C N O F Ne Si P S Cl Ar As Se Br Kr Te I Xe At Rn".split(" ");
var TX0=64,TY0=60,TW=40,TH=33;
function tx7(g){return TX0+(g-1)*TW;}
function ty7(p){return TY0+(p-1)*TH;}
/* 周期表の下地(タイル) */
function tblBase(d0,withNum){
  var o="",g;
  for(g=1;g<=18;g++)o+=tt(tx7(g)+19,TY0-8,g,d0,13,"th");
  for(var p=1;p<=7;p++)o+=tt(TX0-10,ty7(p)+21,p,d0,13,"th","end");
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><rect x="'+x+'" y="'+y+'" width="38" height="31" rx="4" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.2"/></g>';});});
  return o;}
function tblTint(d,pred,col,sel){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c){
    var k=pred(c[0],c[1],pi+1);if(!k)return;
    o+='<rect x="'+tx7(c[0])+'" y="'+ty7(pi+1)+'" width="38" height="31" rx="4" style="fill:'+(typeof k==="string"?k:col)+';stroke:none"/>';});});
  return '<g class="fadein" style="--d:'+d+'s">'+o+'</g>';}
function tblText(d0){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><text x="'+(x+19)+'" y="'+(y+(box?14:20))+'" text-anchor="middle" style="font:700 '+(box?9:14)+'px var(--sans);fill:#16262B">'+c[1].replace("-","–")+'</text>'+(box?'<text x="'+(x+19)+'" y="'+(y+26)+'" text-anchor="middle" style="font:700 8px var(--sans);fill:#16262B">'+(pi===5?"ランタノイド":"アクチノイド")+'</text>':'')+'</g>';});});
  return o;}
var C7={typ:"#BFE3D8",tra:"#F6DDA0",met:"#F6D2B8",non:"#C4DDF3",alk:"#F5B9A4",ear:"#F8D9A0",hal:"#BCD9F2",nob:"#D9C9EE"};
var L7=[
{d:6,caps:[[0,"第7回は周期表と元素の性質が周期的に変わるようすを学びます。"]],svg:title1("周期律・典型元素と遷移元素・イオン化エネルギー・電気陰性度")},
/* 1 周期律 */
{d:52,caps:[[0,"元素を原子番号の順に並べて、価電子の数を見てみましょう。原子番号1から20まで価電子の数をグラフにします。"],[14,"価電子の数は1から7まで増えて、貴ガスで0にもどります。これがくり返されます。"],[28,"このように元素を原子番号の順に並べると、性質のよく似た元素が一定の間隔でくり返し現れます。この規則性を元素の周期律といいます。"],[40,"1869年、ロシアのメンデレーエフは性質の似た元素が縦にならぶように周期表をつくり、まだ見つかっていない元素の場所を空けておきました。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=292,DY=29,V=[1,0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,0,1,2],i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,56,"価電子の数",.4,14,"mut","start")+tt(500,332,"原子番号",.4,14,"mut","end");
  for(i=0;i<=8;i+=2)o+=tt(X0-8,Y0-i*DY+5,i,.5,13,"mut","end");
  var EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" ");
  var pts="";
  for(i=0;i<20;i++){var x=X0+14+i*DX,y=Y0-V[i]*DY;pts+=(i?" L":"M")+x+" "+y;
    o+=tt(x,Y0+14,EL[i],1+i*.1,10,"mut");
    o+=dotc(x,y,4.5,V[i]===0?"#7A5CB5":(V[i]===1?"#E8793B":"#1F8F78"),2+i*.5,1);}
  o+='<path class="draw" pathLength="1" d="'+pts+'" style="--d:2s;--dur:11s;stroke:var(--accent);stroke-width:2.4;fill:none;opacity:.7"/>';
  o+=G(16,'<rect x="'+(X0+14+1*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+9*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+17*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/>');
  o+=tt(300,60,"周期のくり返し",18,16,"hv");
  o+=cardR(530,52,250,236,40)+tt(655,84,"メンデレーエフ(1869年)",40.3,17,"nm")+tt(655,116,"性質の似た元素を縦にそろえる",41,14,"cl")+tt(655,144,"未発見の元素は空欄にする",43,14,"cl")+tt(655,178,"予言: エカケイ素",45,15,"hv")+tt(655,204,"→ のちに発見された",47,14,"cl")+tt(655,232,"ゲルマニウム Ge(原子番号32)",48.5,15,"hv")+tt(655,264,"予言どおりの性質だった",50,14,"cl");
  return o;}},
/* 2 周期表のつくり */
{d:56,caps:[[0,"元素を原子番号の順に並べて、性質の似た元素が縦にそろうようにしたものが、周期表です。いま、118種類の元素が知られています。"],[14,"横の行を周期といいます。周期は第1周期から第7周期まであります。同じ周期の元素は電子殻の数が同じです。"],[28,"縦の列を族といいます。族は1族から18族まであります。同じ族の元素は価電子の数が同じで性質がよく似ています。"],[44,"ランタノイドとアクチノイドはまとめて下に書くことが多く、ここでは枠で示しています。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1")+tblText(.3);
  /* 周期の強調 */
  o+=G(15,'<rect x="'+(TX0-2)+'" y="'+(ty7(3)-2)+'" width="'+(18*TW+2)+'" height="'+(TH)+'" rx="6" style="fill:none;stroke:var(--flame);stroke-width:3"/>')+'<g class="out" style="--d:27s"></g>';
  /* 族の強調 */
  o+=G(29,'<rect x="'+(tx7(17)-2)+'" y="'+(TY0-2)+'" width="'+(TW)+'" height="'+(7*TH+2)+'" rx="6" style="fill:none;stroke:var(--accent);stroke-width:3"/>');
  o+=G(30,tt(tx7(17)+19,TY0+7*TH+22,"17族",30,15,"hv"));
  o+=G(44,'<rect x="'+tx7(3)+'" y="'+ty7(6)+'" width="38" height="64" rx="4" style="fill:none;stroke:var(--flame);stroke-width:2.5;stroke-dasharray:5 3"/>');
  o+=tg("元素",50)+tt(400,326,"同じ周期 = 電子殻の数が同じ / 同じ族 = 価電子の数が同じ",52,18,"hv");
  return o;}},
/* 3 典型・遷移 / 金属・非金属 */
{d:60,caps:[[0,"周期表の元素はいくつかに分けられます。1族、2族と13族から18族の元素を典型元素といいます。"],[14,"3族から12族の元素を遷移元素といいます。遷移元素はすべて金属元素です。"],[28,"もう一つの分け方です。周期表の左下に多いのが金属元素で右上に多いのが非金属元素です。"],[42,"金属元素の単体は金属光沢があり、電気をよく通します。金属元素は電子を放出して陽イオンになりやすい元素です。"],[52,"非金属元素は電子を受け取って陰イオンになりやすい元素です。ただし、貴ガスは陰イオンにも陽イオンにもなりにくい元素です。"]],
 svg:function(){
  var typ=function(g,s,p){return g<=2||g>=13;};
  var o=tblBase(.3)+tblTint(2,function(g,s,p){return s.indexOf("-")>0?C7.tra:(typ(g)?C7.typ:C7.tra);}); 
  o+=tblTint(28,function(g,s,p){return NONM7.indexOf(s)>=0?C7.non:C7.met;});
  o+=tblText(.3);
  o+=ko(28,G(2,'<g><rect x="'+tx7(1)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.typ+'"/></g>')+tt(tx7(1)+20,308,"典型元素",2.2,14,"hv","start")+G(2.4,'<rect x="'+(tx7(5))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.tra+'"/>')+tt(tx7(5)+20,308,"遷移元素(3〜12族)",2.6,14,"hv","start"));
  o+='<g class="out" style="--d:28s">'+'</g>';
  o+=G(28,'<rect x="'+tx7(11)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.met+'"/>')+tt(tx7(11)+20,308,"金属元素",28.2,14,"hv","start");
  o+=G(28.4,'<rect x="'+(tx7(15))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.non+'"/>')+tt(tx7(15)+20,308,"非金属元素",28.6,14,"hv","start");
  o+=G(.5,'<rect x="0" y="0" width="0" height="0"/>');
  return o;}},
/* 4 同族元素 */
{d:60,caps:[[0,"同じ族の元素は価電子の数が同じなので、性質がよく似ています。そのため、いくつかの族には特別な名前がついています。"],[12,"水素を除く1族の元素をアルカリ金属といいます。価電子は1個で1価の陽イオンになりやすい元素です。"],[24,"2族の元素をアルカリ土類金属といいます。価電子は2個で2価の陽イオンになりやすい元素です。ただし、ベリリウムとマグネシウムはアルカリ土類金属に入れないこともあります。"],[38,"17族の元素をハロゲンといいます。価電子は7個で1価の陰イオンになりやすい元素です。"],[48,"18族の元素を貴ガスといいます。価電子は0でほかの原子と結びつきにくい、安定な元素です。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1");
/*HL7*/
  var GR=[[12,24,function(g,s){return g===1&&s!=="H";},C7.alk,"#E8793B","アルカリ金属","1族","価電子 1個","→ 1価の陽イオンになりやすい","Na → Na⁺ + e⁻",1],
          [24,38,function(g,s){return g===2;},C7.ear,"#C98E12","アルカリ土類金属","2族","価電子 2個","→ 2価の陽イオンになりやすい","Mg → Mg²⁺ + 2e⁻",2],
          [38,48,function(g,s){return g===17;},C7.hal,"#3F7FD0","ハロゲン","17族","価電子 7個","→ 1価の陰イオンになりやすい","Cl + e⁻ → Cl⁻",17],
          [48,60,function(g,s){return g===18;},C7.nob,"#7B5CC4","貴ガス","18族","価電子 0","ほかの原子と結びつきにくい","安定な元素",18]];
  function tn(pred,col,op,d){var r="";T7.forEach(function(row,pi){row.forEach(function(c){if(!pred(c[0],c[1],pi+1))return;r+='<rect x="'+tx7(c[0])+'" y="'+ty7(pi+1)+'" width="38" height="31" style="fill:'+col+';fill-opacity:'+op+'"/>';});});return G(d,r);}
  function outl(pred,col,d){var r="";T7.forEach(function(row,pi){row.forEach(function(c){if(!pred(c[0],c[1],pi+1))return;r+='<rect x="'+(tx7(c[0])-1.5)+'" y="'+(ty7(pi+1)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:'+col+';stroke-width:3.2"/>';});});return G(d,'<g class="hpul" style="--d:0s">'+r+'</g>');}
  /* 導入: 縦の列(族)をひとつずつ見せる */
  var intro="";
  GR.forEach(function(g,k){var t=3+k*2.2;intro+=tn(g[2],g[4],.5,t);});
  intro+=tt(372,92,"同じ族(縦の列)は",1,20,"nm")+tt(372,120,"価電子の数が同じ → 性質が似ている",1.6,20,"hv")+tt(372,150,"特別な名前がついた族",9,16,"cl");
  o+=ko(12,intro);
  GR.forEach(function(g,k){
    var s0=g[0],e0=g[1],last=(k===GR.length-1),gx=tx7(g[10])+19,
        anc="middle",lx=372;
    var L=tn(g[2],g[4],.55,s0)+outl(g[2],g[4],s0);
    L+=tt(372,78,g[5]+"("+g[6]+")",s0+.2,22,"hv")+tt(372,114,g[7],s0+5,30,"hv")+tt(372,138,g[8],s0+8,18,"nm");
    if(g[10]===18)L+=tt(372,156,g[9],s0+10,15,"cl");else if(g[10]!==2)L+=tt(372,156,g[9],s0+11,15,"cl");
    if(g[10]===2){
      L+=G(s0+9.5,'<rect x="'+(tx7(2)-1.5)+'" y="'+(ty7(2)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:var(--muted);stroke-width:2.4;stroke-dasharray:5 4"/><rect x="'+(tx7(2)-1.5)+'" y="'+(ty7(3)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:var(--muted);stroke-width:2.4;stroke-dasharray:5 4"/>');
      L+=tt(372,156,"Be・Mg は入れないこともある",s0+9.5,15,"hv");}
    o+=last?L:ko(e0,L);
    if(!last)o+=tn(g[2],g[4],.32,e0);
  });
  o+=tblText(.3);
  var K=[[12,"アルカリ金属","価電子1 → 1価の陽イオン"],[24,"アルカリ土類金属","価電子2 → 2価の陽イオン"],[38,"ハロゲン","価電子7 → 1価の陰イオン"],[48,"貴ガス","価電子0 → 安定"]];
  K.forEach(function(k,i){var x=60+i*178,g=GR[i];o+=G(k[0],'<rect x="'+x+'" y="294" width="170" height="40" rx="8" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.4"/>')+tt(x+85,311,k[1],k[0]+.2,15,"nm")+tt(x+85,328,k[2],k[0]+.4,12,"cl");
    var H=G(k[0],'<g class="hpul" style="--d:0s"><rect x="'+(x-2)+'" y="292" width="174" height="44" rx="9" style="fill:'+g[3]+';fill-opacity:.35;stroke:'+g[4]+';stroke-width:3.2"/></g>');
    o+=(i===K.length-1)?H:ko(g[1],H);});
  return o;}},
/* 5 原子半径(図で理解) */
{d:58,caps:[[0,"原子の大きさは原子半径で表します。"],[10,"第2周期を左から右へ並べます。電子殻の数は同じなのに原子核の陽子数は、3から9へ増えていきます。"],[21,"陽子数が増えるほど、電子が強く引きつけられて、原子は小さくなります。"],[31,"同じ族では下へいくほど電子殻が増えるので、原子は大きくなります。"]],
 svg:function(){
  var o="",SOFT="#F6E3B4";
  /* A: 原子半径とは */
  var A=G(.4,'<circle cx="400" cy="165" r="104" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.4"/><circle cx="400" cy="165" r="8" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.4"/>')+line1(408,165,504,165,1.6,"var(--flame)",4)+G(1.6,'<path d="M504 165 L490 157 L490 173Z" style="fill:var(--flame)"/>')+tt(440,148,"原子半径",2,22,"hv");
  A+=orbE(400,165,70,1.2,5,.4,7);
  o+=ko(9.6,A);
  /* B: 第2周期 */
  var B=[["Li",152,3],["Be",112,4],["B",85,5],["C",77,6],["N",75,7],["O",73,8],["F",72,9]],k=.33,cy=140,i;
  var Bo="";
  B.forEach(function(b,i){var cx=70+i*110,rf=b[1]*k,te=10.2+i*.35;
    var arr="";[0,90,180,270].forEach(function(a){arr+='<g transform="rotate('+a+')"><line x1="'+(rf*.86)+'" y1="0" x2="'+(rf*.42)+'" y2="0" style="stroke:var(--flame);stroke-width:'+(1.2+(b[2]-3)*.55).toFixed(2)+';stroke-linecap:round"/><path d="M'+(rf*.34)+' 0 L'+(rf*.5)+' -5 L'+(rf*.5)+' 5Z" style="fill:var(--flame)"/></g>';});
    Bo+=G(te,'<g transform="translate('+cx+' '+cy+')"><g class="sz" style="--d:21s;--dur:4s;--s0:'+(50/rf).toFixed(3)+';--s1:1"><circle r="'+rf.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke"/></g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
       +G(21.4,'<g transform="translate('+cx+' '+cy+')">'+arr+'</g>')
       +tt(cx,244,b[0],te+.2,22,"nm")+tt(cx,270,"+"+b[2],te+.3,20,"hv")+tt(cx,296,b[1]+" pm",24.5+i*.15,13,"mut");
  });
  Bo+=G(25,'<path d="M160 322 L560 322" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M574 322 L556 313 L556 331Z" style="fill:var(--flame)"/>')+tt(590,328,"小さくなる",25.4,16,"hv","start");
  o+=ko(30.6,Bo);
  /* C: 同じ族 */
  var C=[["Li",152,2,"第2周期"],["Na",186,3,"第3周期"],["K",227,4,"第4周期"]],k2=.4,cy2=160;
  C.forEach(function(c,i){var cx=170+i*230,R=c.length&&c[1]*k2,te=31.6+i*5.6,n=c[2],rg="";
    for(var j=n;j>=1;j--){var rr=R*j/n;
      rg+=(j===n?'<circle r="'+rr.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.2"/>':'<circle r="'+rr.toFixed(1)+'" class="shell"/>');}
    o+=G(te,'<g transform="translate('+cx+' '+cy2+')"><g class="sz" style="--d:'+te+'s;--dur:1.4s;--s0:.55;--s1:1">'+rg+'</g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
      +orbE(cx,cy2,R,te+1,3+i,i,6.5)
      +tt(cx,276,c[0],te+.4,24,"nm")+tt(cx,300,c[3]+"・電子殻 "+n+"つ",te+.6,14,"mut")+tt(cx,320,c[1]+" pm",te+1,13,"mut");});
  o+=tt(400,44,"1族(アルカリ金属) 下へいくほど 大きくなる",48.4,18,"hv")+G(48,'<path d="M170 58 L610 58" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M626 58 L608 49 L608 67Z" style="fill:var(--flame)"/>');
  return o;}},
/* 6 イオン化エネルギー */
{d:62,caps:[[0,"原子から電子を1個とりさって、1価の陽イオンにするのに必要なエネルギーを、第一イオン化エネルギーといいます。"],[16,"原子番号1から20までのグラフです。貴ガスで最も大きく、アルカリ金属で最も小さくなっています。"],[34,"イオン化エネルギーが小さい原子ほど、電子を放出しやすく、陽イオンになりやすい原子です。"],[46,"同じ周期では右へいくほど、おおむね大きくなります。同じ族では下へいくほど小さくなります。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=282,V=[1312,2372,520,899,801,1086,1402,1314,1681,2081,496,738,578,786,1012,1000,1251,1520,419,590],EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" "),i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,44,"第一イオン化エネルギー",.4,13,"mut","start");
  for(i=0;i<20;i++){var x=X0+8+i*DX,h=V[i]*.095,col=(i===0)?"#9AA8A6":([2,10,18].indexOf(i)>=0?"#E8793B":([1,9,17].indexOf(i)>=0?"#7A5CB5":"#3FA88F"));
    o+=lvl('<rect x="'+x+'" y="'+(Y0-h)+'" width="16" height="'+h+'" rx="2" style="fill:'+col+'"/>',16+i*.4,1,0,1)+tt(x+8,Y0+13,EL[i],16+i*.4,10,"mut");}
  o+=G(.8,tt(300,60,"",0,1,"mut"));
  o+=G(34,tt(X0+8+2*DX+8,Y0-520*.095-14,"Li",34,13,"hv")+tt(X0+8+10*DX+8,Y0-496*.095-14,"Na",34.2,13,"hv")+tt(X0+8+18*DX+8,Y0-419*.095-14,"K",34.4,13,"hv"));
  o+=cardR(530,48,250,114,.6)+tt(655,76,"Na → Na⁺ + e⁻",.8,22,"hv")+tt(655,104,"エネルギーが必要",2,15,"cl")+tt(655,132,"小さいほど陽イオンになりやすい",36,13,"nm");
  o+=cardR(530,176,250,112,46)+tt(655,204,"周期表での傾向",46.2,16,"nm")+tt(655,232,"右へいくほど 大きい",46.6,16,"hv")+tt(655,258,"下へいくほど 小さい",48.5,16,"hv");
  return o;}},
/* 7 電子親和力・電気陰性度 */
{d:66,caps:[[0,"原子が電子を1個受け取って、1価の陰イオンになるときに放出されるエネルギーを、電子親和力といいます。大きいほど、陰イオンになりやすい原子です。"],[16,"ハロゲンは電子親和力が大きく、電子を受け取るとエネルギーを放出します。陰イオンになりやすい元素です。"],[30,"もう一つ、電気陰性度があります。原子が結びついた相手の電子を引きつける強さを表す値です。"],[42,"電気陰性度は周期表の右上ほど大きく、フッ素が最大の4.0です。逆に左下ほど小さくなります。"],[56,"電気陰性度はこのあと学ぶ共有結合や、分子の極性を考えるときに使います。"]],
 svg:function(){
  var o=cardR(24,48,350,236,.3)+tt(199,80,"電子親和力",.5,20,"ttl");
  o+=G(2,'<circle cx="96" cy="170" r="30" style="fill:#F6E3B4;stroke:var(--ink);stroke-width:2"/><text x="96" y="176" text-anchor="middle" style="font:700 18px var(--sans);fill:#16262B">Cl</text>');
  o+=mvd(28,170,44,0,2,4,5,"#E8793B")+tt(60,214,"e⁻",4,14,"hv");
  o+=arr1(140,170,196,6)+G(7,'<circle cx="264" cy="170" r="34" style="fill:#BCD9F2;stroke:var(--ink);stroke-width:2"/><text x="264" y="176" text-anchor="middle" style="font:700 17px var(--sans);fill:#16262B">Cl⁻</text>');
  o+=tt(199,232,"Cl + e⁻ → Cl⁻ + エネルギー",8,16,"hv")+G(9,'<path d="M176 112 L166 138 L178 138 L168 164" style="fill:none;stroke:#E8793B;stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/>')+tt(199,262,"エネルギーを放出する",10,14,"cl");
  o+=tt(570,50,"電気陰性度(周期2・3)",30.2,17,"nm");
  var R=[[["H",2.2,1]],[["Li",1.0,1],["Be",1.6,2],["B",2.0,13],["C",2.6,14],["N",3.0,15],["O",3.4,16],["F",4.0,17]],[["Na",.9,1],["Mg",1.3,2],["Al",1.6,13],["Si",1.9,14],["P",2.2,15],["S",2.6,16],["Cl",3.2,17]]];
  var colx={1:0,2:1,13:2,14:3,15:4,16:5,17:6};
  R.forEach(function(row,ri){row.forEach(function(c,ci){var x=410+colx[c[2]]*52,y=62+ri*66,a=Math.min(.92,c[1]/4.0*.9),d=31+ci*.3+ri*1.4;
    o+=G(d,'<rect x="'+x+'" y="'+y+'" width="48" height="58" rx="6" style="fill:#E8793B;fill-opacity:'+a.toFixed(2)+';stroke:var(--line,#c9d3d0);stroke-width:1.2"/><text x="'+(x+24)+'" y="'+(y+24)+'" text-anchor="middle" style="font:700 16px var(--sans);fill:#16262B">'+c[0]+'</text><text x="'+(x+24)+'" y="'+(y+46)+'" text-anchor="middle" style="font:600 15px var(--sans);fill:#16262B">'+c[1].toFixed(1)+'</text>');});});
  o+=G(42,'<path d="M420 262 L760 262 M752 255 L763 262 L752 269" style="stroke:var(--flame);stroke-width:2.5;fill:none"/><path d="M780 240 L780 80 M773 90 L780 79 L787 90" style="stroke:var(--flame);stroke-width:2.5;fill:none"/>')+tt(590,282,"右ほど大きい",42.4,15,"hv")+tt(770,76,"上ほど大きい",42.6,14,"hv","end");
  o+=G(46,'<rect x="'+(410+6*52-3)+'" y="'+(62+66-3)+'" width="54" height="64" rx="8" style="fill:none;stroke:var(--accent);stroke-width:3.2"/>')+tt(746,120,"最大",46.4,13,"hv");
  o+=cardR(30,296,740,38,56)+tt(400,322,"電気陰性度 小(左下) ←→ 大(右上)。貴ガスはふつう値を考えない",56.4,16,"hv");
  return o;}},
/* 8 問題 */
{d:56,caps:[[0,"確認問題です。第1問。第3周期のナトリウムからアルゴンのうち、貴ガスをのぞいて、原子半径が最も大きい元素はどれでしょう。"],[14,"答えはナトリウムです。同じ周期では左ほど原子半径が大きくなります。"],[18,"第2問。第2周期で第一イオン化エネルギーが最も小さい元素はどれでしょう。"],[28,"答えはリチウムです。アルカリ金属で陽イオンになりやすい元素です。"],[32,"第3問。電気陰性度が最も大きい元素はどれでしょう。"],[40,"答えはフッ素で値は4.0です。"],[44,"第4問。ハロゲンの価電子の数とできやすい陰イオンの価数は、それぞれいくつでしょう。"],[52,"価電子は7個で1価の陰イオンになりやすい元素です。"]],
 svg:function(){
  var Q=[["第1問","第3周期(貴ガスを除く)で原子半径が最大の元素は?","Na",0],["第2問","第2周期で第一イオン化エネルギーが最小の元素は?","Li",18],["第3問","電気陰性度が最大の元素は?","F(4.0)",32],["第4問","ハロゲンの価電子の数とできやすい陰イオンの価数は?","7個・1価",44]],o="";
  Q.forEach(function(q,i){var x=24+(i%2)*382,y=50+Math.floor(i/2)*138,d=q[3]+.3;
    o+=cardR(x,y,368,126,d)+tt(x+16,y+30,q[0],d+.2,18,"nm","start")+tt(x+184,y+66,q[1].length>20?q[1]:q[1],d+.5,14,"cl");
    o+=G(q[3]+(i===0?14:(i===1?28:(i===2?40:52))),'<rect x="'+(x+84)+'" y="'+(y+80)+'" width="200" height="34" rx="17" style="fill:var(--accent);opacity:.14"/><text x="'+(x+184)+'" y="'+(y+104)+'" text-anchor="middle" class="hv" style="font-size:19px">答え:'+q[2]+'</text>');});
  return o;}},
/* 9 まとめ */
{d:30,caps:[[0,"第7回のまとめです。周期表の見方と元素の性質の周期的な変化を、整理しておきましょう。"]],
 svg:function(){
  var rows=[["周期表","横=周期(電子殻の数) 縦=族(価電子の数)"],["元素の分類","典型・遷移 / 金属・非金属"],["同族の名称","アルカリ金属・アルカリ土類・ハロゲン・貴ガス"],["周期的な変化","原子半径・イオン化エネルギー・電気陰性度"]],o="";
  rows.forEach(function(r,i){var y=34+i*70;o+=cardR(40,y,720,58,.3+i*2)+tt(70,y+38,r[0],.5+i*2,22,"nm","start")+tt(280,y+38,r[1],.8+i*2,19,"cl","start");});
  return o;}}
];
addHd2(L7,1,[[0,999,"周期律"]]);
addHd2(L7,2,[[0,999,"周期表"]]);
addHd2(L7,3,[[0,999,"元素の分類"]]);
addHd2(L7,4,[[0,999,"同族元素"]]);
addHd2(L7,5,[[0,999,"原子半径"]]);
addHd2(L7,6,[[0,999,"イオン化エネルギー"]]);
addHd2(L7,7,[[0,999,"電子親和力・電気陰性度"]]);
addHd2(L7,8,[[0,999,"確認問題"]]);
addHd2(L7,9,[[0,999,"まとめ"]]);
/* ========== 第7回 補足: イオン化エネルギーと電子親和力の大小の理由 ========== */
function nuc(cx,cy,r,lab,d){return G(d,'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" style="fill:#F6C9A8;stroke:var(--ink);stroke-width:2"/><text x="'+cx+'" y="'+(cy+r*.36)+'" text-anchor="middle" style="font:700 '+Math.round(r*1.05)+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}
function edot(x,y,d,col,r){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="'+(r||7)+'" style="fill:'+(col||'var(--flame)')+';stroke:var(--ink);stroke-width:1.2"/>');}
function pull(x1,y1,x2,y2,w,d,col){var a=Math.atan2(y2-y1,x2-x1),h=6+w*1.6,ux=Math.cos(a),uy=Math.sin(a),bx=x2-ux*h,by=y2-uy*h,px=-uy*h*.6,py=ux*h*.6;col=col||'var(--ink)';
  return G(d,'<line x1="'+x1+'" y1="'+y1+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" style="stroke:'+col+';stroke-width:'+w+';stroke-linecap:round"/><path d="M'+x2+' '+y2+' L'+(bx+px).toFixed(1)+' '+(by+py).toFixed(1)+' L'+(bx-px).toFixed(1)+' '+(by-py).toFixed(1)+'Z" style="fill:'+col+'"/>');}
function ringc(cx,cy,r,d,col){return G(d,'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" style="fill:none;stroke:'+(col||'#7C8B90')+';stroke-width:1.6"/>');}
function trvg(d,dur,mx,my,inner){return G(d-.1,'<g class="trv" style="--d:'+d+'s;--dur:'+dur+'s;--mx:'+mx+'px;--my:'+my+'px">'+inner+'</g>');}
var IEV=[["Li",520],["Be",900],["B",801],["C",1086],["N",1402],["O",1314],["F",1681],["Ne",2081]];
var L7S=[
{d:6,caps:[[0,"第7回の補足です。イオン化エネルギーと電子親和力が大きくなったり、小さくなったりする理由を考えます。"]],svg:title1("イオン化エネルギーと電子親和力の大小の理由")},
/* 1 2つの量 */
{d:40,caps:[[0,"この補足では第一イオン化エネルギーと電子親和力が、元素によって、なぜ大きくなったり、小さくなったりするのかを考えます。"],[10,"第一イオン化エネルギーは原子から電子を1個、取り去るのに必要なエネルギーです。電子が核に強く引きつけられているほど、大きくなります。"],[24,"電子親和力は原子が電子を1個受け取るときに、放出されるエネルギーです。外から来た電子を核が強く引きつけるほど、大きくなります。"],[34,"どちらも核が電子を引きつける強さで、決まります。"]],
 svg:function(){var o=cardR(24,48,360,216,.3)+cardR(416,48,360,216,.3);
  o+=tt(204,80,"第一イオン化エネルギー",.5,18,"hv")+tt(596,80,"電子親和力",.5,18,"hv");
  o+=ringc(130,170,50,1)+nuc(130,170,14,"+",1)+edot(180,170,1.2);
  o+=G(14,'<g class="trv" style="--d:14s;--dur:5s;--mx:150px;--my:0px"><circle cx="180" cy="170" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')+ko(14,edot(180,170,1.2));
  o+=G(14,tt(300,150,"e⁻",14,16,"hv"));
  o+=tt(204,238,"X → X⁺ + e⁻",10,18,"nm")+tt(204,258,"",10,1,"cl");
  o+=G(16,tt(204,290,"エネルギーが 必要",16,16,"hv"));
  o+=ringc(596,170,50,1)+nuc(596,170,14,"+",1);
  o+=ko(28,edot(740,170,1.2))+G(28,'<g class="trv" style="--d:28s;--dur:5s;--mx:-104px;--my:0px"><circle cx="740" cy="170" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=G(28,tt(700,150,"e⁻",28,16,"hv"));
  o+=tt(596,238,"X + e⁻ → X⁻",24,18,"nm");
  o+=G(30,tt(596,290,"エネルギーを 放出",30,16,"hv"));
  o+=G(34,'<rect x="140" y="288" width="520" height="0"/>');
  return o;}},
/* 2 引きつける力を決める3つ */
{d:52,caps:[[0,"電子を引きつける力はおもに3つで決まります。"],[6,"1つ目は原子核の陽子数です。陽子数が多いほど、電子を強く引きつけます。"],[18,"2つ目は電子と核との距離です。電子が核から遠いほど、引きつける力は弱くなります。"],[32,"3つ目は内側の電子です。内側の電子は原子核の引力をさえぎるので外側の電子を引きつける力は、弱くなります。"],[46,"この3つを使って、周期表の中での大小を見ていきます。"]],
 svg:function(){var o=cardR(24,44,236,250,.3)+cardR(282,44,236,250,.3)+cardR(540,44,236,250,.3);
  o+=G(6,tt(142,76,"① 原子核の陽子数",6,18,"hv"))+G(18,tt(400,76,"② 距離",18,18,"hv"))+G(32,tt(658,76,"③ 内側の電子",32,18,"hv"));
  /* ① */
  o+=G(6,nuc(70,130,13,"+3",6)+edot(190,130,6.2)+pull(184,130,96,130,2,6.4)+tt(142,168,"+3 : 引力 弱い",7,14,"cl"));
  o+=G(8,nuc(70,222,19,"+9",8)+edot(190,222,8.2)+pull(184,222,94,222,7,8.4)+tt(142,264,"+9 : 引力 強い",9,14,"hv"));
  /* ② */
  o+=G(18,nuc(320,130,15,"+5",18)+edot(378,130,18.2)+pull(372,130,340,130,7,18.4)+tt(400,168,"近い : 引力 強い",19,14,"hv"));
  o+=G(20,nuc(320,222,15,"+5",20)+edot(496,222,20.2)+pull(490,222,340,222,2,20.4)+tt(400,264,"遠い : 引力 弱い",21,14,"cl"));
  /* ③ */
  o+=G(32,nuc(580,170,15,"+11",32)+ringc(580,170,34,32.2));
  [[-90],[0],[90],[180]].forEach(function(a,i){var r=a[0]*Math.PI/180;o+=edot((580+34*Math.cos(r)).toFixed(1),(170+34*Math.sin(r)).toFixed(1),33+i*.3,"#7FA2E8",5);});
  o+=edot(722,170,34.5)+pull(716,170,600,170,2,35,"#8A9499");
  o+=G(36,'<path d="M606 140 L606 200" style="stroke:#C8203F;stroke-width:3.5;fill:none;stroke-dasharray:5 4"/>')+tt(658,126,"さえぎる",36,15,"hv")+tt(658,246,"内側の電子が多い",38,14,"cl")+tt(658,266,"→ 引力 弱い",39,14,"cl");
  return o;}},
/* 3 同じ周期 */
{d:62,caps:[[0,"同じ周期で左から右へ見てみましょう。第2周期を例にします。"],[8,"電子が入る外側の電子殻はどれもL殻です。核からの距離はあまり変わりません。"],[20,"いっぽう、原子核の陽子数は3、6、8、10と増えていきます。内側のK殻の電子は2個のままなので、さえぎる効果はあまり変わりません。"],[34,"そのため、最外殻の電子は右の元素ほど、核に強く引きつけられ、取り去るのにより大きなエネルギーが必要になります。"],[48,"こうして、同じ周期では右へいくほど、第一イオン化エネルギーが大きくなります。"]],
 svg:function(){var o="",X=[110,290,470,650],Z=[3,6,8,10],N=["Li","C","O","Ne"],BR=[[18,36],[17,32],[16,29],[15,26]],V=[520,1086,1314,2081],i;
  for(i=0;i<4;i++){o+=bohr(X[i],150,Z[i],BR[i][1]-BR[i][0],.8+i*.4,{base:BR[i][0],er:4,nr:5,hl:true});}
  X.forEach(function(x,i){o+=tt(x,236,N[i],1+i*.4,20,"nm");});
  o+=G(8,'<path d="M30 78 L770 78" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 4;fill:none"/>')+tt(400,70,"外側の殻は、どれも L殻",8,15,"hv");
  X.forEach(function(x,i){o+=G(20+i*1.4,tt(x,258,"陽子数 "+Z[i],20+i*1.4,17,"hv"));});
  X.forEach(function(x,i){var w=[3,5,7,10][i];o+=pull(x+BR[i][1]+34,150,x+BR[i][1]+4,150,w,34+i*.8,"#C8203F");});
  o+=G(34,tt(400,286,"",34,1,"cl"));
  return o;}},
/* 4 同じ族 */
{d:60,caps:[[0,"次に、同じ族を上から下へ見てみましょう。1族のリチウム、ナトリウム、カリウムです。"],[10,"下へいくほど、電子殻の数が増えて、最外殻の電子は核から遠くなります。"],[22,"さらに、内側の電子が増えるので原子核の引力をさえぎる効果も、大きくなります。"],[34,"陽子数も増えますが距離とさえぎる効果のほうが大きく、最外殻の電子は弱くしか引きつけられません。"],[46,"そのため、下へいくほど、第一イオン化エネルギーは小さくなります。"]],
 svg:function(){var o="",X=[110,290,470],Z=[3,11,19],N=["Li","Na","K"],V=[520,496,419],i;
  for(i=0;i<3;i++)o+=bohr(X[i],160,Z[i],17,.8+i*.5,{base:14,er:4,nr:5,hl:true});
  X.forEach(function(x,i){o+=tt(x,262,N[i],1+i*.5,20,"nm");});
  o+=G(10,tt(290,50,"電子殻の数: 2 → 3 → 4",10,16,"hv"))+G(12,'<path d="M100 66 L480 66 M472 60 L482 66 L472 72" style="stroke:var(--flame);stroke-width:2.2;fill:none"/>');
  o+=G(22,'<rect x="80" y="118" width="60" height="84" rx="8" style="fill:none"/>');
  o+=cardR(590,52,186,210,10);
  o+=G(10,tt(683,84,"距離  大",10,17,"hv"))+G(22,tt(683,126,"さえぎる効果  大",22,15,"hv"))+G(34,tt(683,170,"引力  弱い",34,19,"hv"));
  o+=G(46,tt(683,236,"下ほど 小さい",46.4,19,"hv"))+G(46,'<path d="M683 190 L683 204 M677 198 L683 206 L689 198" style="stroke:var(--flame);stroke-width:2.2;fill:none"/>');
  return o;}},
/* 5 へこみの理由 */
{d:66,caps:[[0,"第2周期のグラフをよく見るとところどころ、へこんでいます。ベリリウムからホウ素と窒素から酸素で、値が少し下がります。"],[14,"理由を知るには電子殻の中の小部屋を考えます。L殻にはs軌道という部屋が1つとp軌道という部屋が3つあります。ふつう、s軌道のほうがエネルギーが低くなります。"],[30,"ホウ素の5個目の電子はエネルギーが高い、p軌道に入ります。そのため、取り去りやすく、値が少し下がります。"],[46,"酸素の8個目の電子はすでに電子が1個いる部屋に入ります。電子どうしが反発するので取り去りやすく、値が少し下がります。"]],
 svg:function(){var o="",Y0=270,X0=36,DX=46,i;
  o+=G(.3,'<line x1="30" y1="'+Y0+'" x2="396" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/>')+tt(36,56,"第一イオン化エネルギー",.5,13,"mut","start");
  IEV.forEach(function(v,i){var h=v[1]*.095,x=X0+i*DX,col=(i===2||i===5)?"#E8793B":"#7FA2E8";o+=lvl('<rect x="'+x+'" y="'+(Y0-h)+'" width="34" height="'+h+'" rx="3" style="fill:'+col+'"/>',.8+i*.5,1,0,1)+tt(x+17,Y0+16,v[0],.8+i*.5,14,"nm");});
  o+=G(6,tt(X0+1.5*DX,Y0-900*.095-24,"へこみ",6,14,"hv"));
  o+=G(8,tt(X0+5.5*DX,Y0-1402*.095-24,"へこみ",8,14,"hv"));
  o+=cardR(414,44,362,250,14);
  o+=G(14,tt(595,70,"L殻の小部屋(軌道)",14,16,"nm"))+G(18,tt(595,92,"エネルギー  s軌道 < p軌道",18,14,"hv"));
  function bx(x,y,k,txt,d,hl){return G(d,'<rect x="'+x+'" y="'+y+'" width="34" height="34" rx="4" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>')+(txt?G(d+.2,'<text x="'+(x+17)+'" y="'+(y+26)+'" text-anchor="middle" style="font:700 22px var(--sans);fill:var(--ink)">'+(hl?(txt.length>1?txt.charAt(0)+'<tspan style="fill:#E8793B">'+txt.charAt(1)+'</tspan>':'<tspan style="fill:#E8793B">'+txt+'</tspan>'):txt)+'</text>'):"");}
  o+=G(16,tt(477,140,"s",16,15,"mut")+tt(529,140,"p",16,15,"mut")+tt(567,140,"p",16,15,"mut")+tt(605,140,"p",16,15,"mut"));
  /* B */
  o+=G(30,tt(430,176,"B",30,20,"hv","start"))+bx(460,148,0,"↑↓",30)+bx(512,148,0,"↑",30.3,true)+bx(550,148,0,"",30.4)+bx(588,148,0,"",30.5)+G(31,tt(700,170,"高い p軌道の電子",31,13,"cl"));
  /* O */
  o+=G(46,tt(430,262,"O",46,20,"hv","start"))+bx(460,234,0,"↑↓",46)+bx(512,234,0,"↑↓",46.3,true)+bx(550,234,0,"↑",46.4)+bx(588,234,0,"↑",46.5)+G(47,tt(700,252,"同じ部屋に2個",47,13,"cl"))+G(47,tt(700,270,"→ 反発",47,13,"cl"));
  return o;}},
/* 6 電子親和力 */
{d:66,caps:[[0,"次は、電子親和力です。電子親和力が大きいのは17族のハロゲンです。"],[8,"塩素は電子を1個受け取るとアルゴンと同じ安定な電子配置になります。しかも原子核の陽子数が多いので外から来た電子を、強く引きつけます。"],[22,"そのため、大きなエネルギーが放出されます。"],[34,"反対に貴ガスは電子殻が満員です。電子を受け取るには新しい外側の殻に入れなければならず、ほとんど引きつけられません。"],[48,"アルカリ金属は電子を受け取るより放出して陽イオンになりやすいので、電子親和力は小さな値です。"],[58,"なお、フッ素は塩素より少し小さい値です。原子が小さく、電子どうしの反発が強いからです。"]],
 svg:function(){var o="",Y0=270,i;
  o+=cardR(24,44,350,250,.3);
  o+=bohr(130,170,17,22,.6,{sh:[2,8,7],base:16,er:4,nr:5,hl:true})+tt(130,262,"Cl",.8,20,"nm");
  o+=G(8,'<g class="trv" style="--d:10s;--dur:5s;--mx:-110px;--my:0px"><circle cx="300" cy="170" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')+ko(10,G(8,'<circle cx="300" cy="170" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>'))+G(8,tt(300,150,"e⁻",8,16,"hv"));
  o+=G(16,'<circle cx="130" cy="170" r="60" style="fill:rgba(30,158,90,.12);stroke:#1E9E5A;stroke-width:3"/>')+G(16,tt(250,262,"Cl⁻ = Ar と同じ配置",16,15,"hv"));
  o+=G(22,tt(199,76,"+ エネルギー",22,18,"hv"));
  o+=tt(582,60,"電子親和力",.6,15,"mut");
  o+=G(.4,'<line x1="410" y1="'+Y0+'" x2="770" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/>');
  var B=[["Na",53,448,48,"#7FA2E8"],["F",328,544,22.8,"#E8793B"],["Cl",349,640,22,"#E8793B"],["Ne","≈0",736,34,"#9AA0A6"]];
  B.forEach(function(b){var h=typeof b[1]==="number"?b[1]*.5:3,x=b[2]-26;o+=lvl('<rect x="'+x+'" y="'+(Y0-h)+'" width="52" height="'+h+'" rx="3" style="fill:'+b[4]+'"/>',b[3],1,0,1)+tt(b[2],Y0+18,b[0],b[3],17,"nm");});
  o+=G(34,tt(736,Y0-34,"満員",34,14,"cl"))+G(58,'<path d="M544 '+(Y0-328*.5-26)+' L544 '+(Y0-328*.5-16)+'" style="stroke:none"/>')+G(58,tt(690,150,"F < Cl",58,18,"hv")+tt(690,172,"原子が小さく、電子どうしの",58.4,13,"cl")+tt(690,190,"反発が強いため",58.8,13,"cl"));
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"まとめます。"],[4,"同じ周期の右ほど、原子核の陽子数が増えて、第一イオン化エネルギーは大きくなります。"],[14,"同じ族の下ほど、距離とさえぎる効果が増えて、第一イオン化エネルギーは小さくなります。"],[24,"電子親和力はハロゲンが大きく、貴ガスはほとんど0です。"],[32,"どれも核が電子を引きつける強さで説明できます。"]],
 svg:function(){var R=[["同じ周期の 右ほど","陽子数 ↑ → イオン化エネルギー 大",4],["同じ族の 下ほど","距離・さえぎり ↑ → イオン化エネルギー 小",14],["電子親和力","ハロゲン 大 / 貴ガス ほぼ 0",24]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,20,"nm","start")+tt(290,y+40,r[1],r[2]+.5,19,"hv","start");});
  o+=G(32,tt(400,300,"すべて「核が電子を引きつける強さ」で説明できる",32,19,"hv"));
  return o;}}
];
addHd2(L7S,1,[[0,999,"2つの量"]]);
addHd2(L7S,2,[[0,999,"3つの要素"]]);
addHd2(L7S,3,[[0,999,"同じ周期"]]);
addHd2(L7S,4,[[0,999,"同じ族"]]);
addHd2(L7S,5,[[0,999,"へこみ"]]);
addHd2(L7S,6,[[0,999,"電子親和力の周期性"]]);
addHd2(L7S,7,[[0,999,"まとめ"]]);
/* ========== 第8回 イオンとイオン結合 ========== */
var C_CAT="#F4C95D",C_AN="#7FCB8E";
function ion(x,y,r,lab,col,d,sz){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.6"/><text x="'+x+'" y="'+(y+(sz||r*.62)*.36)+'" text-anchor="middle" style="font:700 '+(sz||Math.round(r*.62))+'px var(--sans);fill:#0B1322">'+lab+'</text>');}
function dbar(x1,x2,y,d,col){return G(d,'<line x1="'+(x1+9)+'" y1="'+y+'" x2="'+(x2-9)+'" y2="'+y+'" style="stroke:'+(col||'var(--ink)')+';stroke-width:2.6"/><path d="M'+x2+' '+y+' L'+(x2-12)+' '+(y-6)+' L'+(x2-12)+' '+(y+6)+'Z" style="fill:'+(col||'var(--ink)')+'"/><path d="M'+x1+' '+y+' L'+(x1+12)+' '+(y-6)+' L'+(x1+12)+' '+(y+6)+'Z" style="fill:'+(col||'var(--ink)')+'"/>');}
function pcl(x,y,k,d,s){/* 多原子イオンのかんたんな図(○の中に元素記号) */
  s=s||1;var P={O:["#F0875A",11],N:["#7FA2E8",11],H:["#F4F4F0",8],C:["#9AA0A6",11],S:["#F4D35E",13],P:["#E0A040",12]},o="";
  function a(t,dx,dy){var q=P[t],r=q[1]*s;o+='<circle cx="'+(x+dx*s).toFixed(1)+'" cy="'+(y+dy*s).toFixed(1)+'" r="'+r.toFixed(1)+'" style="fill:'+q[0]+';stroke:var(--ink);stroke-width:1.3"/><text x="'+(x+dx*s).toFixed(1)+'" y="'+(y+dy*s+r*.36).toFixed(1)+'" text-anchor="middle" style="font:700 '+(r*1.05).toFixed(1)+'px var(--sans);fill:#0B1322">'+t+'</text>';}
  if(k==="NH4"){a("N",0,0);a("H",-22,-16);a("H",22,-16);a("H",-22,18);a("H",22,18);}
  if(k==="OH"){a("O",-8,0);a("H",12,-9);}
  if(k==="NO3"){a("N",0,0);a("O",0,-24);a("O",-21,14);a("O",21,14);}
  if(k==="SO4"){a("S",0,0);a("O",0,-26);a("O",-26,0);a("O",26,0);a("O",0,26);}
  if(k==="CO3"){a("C",0,0);a("O",0,-24);a("O",-21,14);a("O",21,14);}
  if(k==="PO4"){a("P",0,0);a("O",0,-26);a("O",-26,0);a("O",26,0);a("O",0,26);}
  return G(d,o);}
var L8=[
{d:6,caps:[[0,"第8回はイオンが引き合ってできる、イオン結合を学びます。"]],svg:title1("イオン結合・組成式・イオン結晶")},
/* 1 イオン結合のでき方 */
{d:66,caps:[[0,"ナトリウム原子と塩素原子です。原子は貴ガスと同じ安定な電子配置になりたがります。"],[8,"ナトリウムは最外殻電子が1個です。この1個を放すとK殻2個、L殻8個のネオンと同じ安定な電子配置になれます。"],[20,"塩素は最外殻電子が7個です。あと1個、電子を受け取るとアルゴンと同じ安定な電子配置になれます。"],[30,"そこで、ナトリウム原子から塩素原子へ電子が1個移ります。"],[36,"電子を放したナトリウムはプラスの電気を帯びた、ナトリウムイオンに。電子を受け取った塩素はマイナスの電気を帯びた、塩化物イオンになりました。"],[46,"イオンになってから正の電気と負の電気の間に、引力がはたらき、2つのイオンは引き合います。この引力を静電気力といいます。"],[57,"このように陽イオンと陰イオンが静電気力で引き合ってできる結合を、イオン結合といいます。"]],
 svg:function(){var o="";
  var bg=function(x,c,t,col){return G(36.5,'<circle cx="'+x+'" cy="100" r="14" style="fill:#fff;stroke:'+col+';stroke-width:2.5"/><text x="'+x+'" y="108" text-anchor="middle" style="font:700 22px var(--sans);fill:'+col+'">'+t+'</text>');};
  var na='<g>'+bohr(150,178,11,18,.6,{sh:[2,8],base:14,er:4,nr:6})+ko(36.2,G(.6,'<circle class="shell" style="stroke-dasharray:none;stroke-width:1.1" cx="150" cy="178" r="50"/>'))+ko(36,tt(150,262,"Na",.8,22,"nm"))+tt(150,262,"Na⁺",36.2,22,"hv")+bg(150,"","+","#C8203F")+'</g>';
  var cl='<g>'+bohr(340,178,17,18,.6,{sh:[2,8,7],base:14,er:4,nr:6,hl:true})+ko(36,tt(340,262,"Cl",.8,22,"nm"))+tt(340,262,"Cl⁻",36.2,22,"hv")+G(36,edot(291.3,166.8,36,"var(--flame)",4))+bg(340,"","−","#1F6FB5")+'</g>';
  o+=G(.5,'<g class="trv" style="--d:46s;--dur:5s;--mx:40px;--my:0px">'+na+'</g>');
  o+=G(.5,'<g class="trv" style="--d:46s;--dur:5s;--mx:-40px;--my:0px">'+cl+'</g>');
  /* Na の最外殻電子(橙)が Cl の外側へ */
  o+=ko(30,edot(200,178,.7,"var(--flame)",4))+ko(36,trvg(30,5,91.3,-11.2,edot(200,178,30,"var(--flame)",4)));
  o+=ko(36,G(30,tt(246,132,"電子 1個 が移る",30.2,16,"hv")));
  o+=cardR(450,36,324,40,.5)+tt(612,62,"貴ガスと同じ電子配置 = 安定",.8,17,"hv");
  o+=cardR(450,84,324,64,8)+tt(612,112,"Na → Na⁺ + e⁻",8.3,20,"hv")+tt(612,136,"K2 L8 M1 → K2 L8(Ne と同じ)",9,14,"cl");
  o+=cardR(450,156,324,64,20)+tt(612,184,"Cl + e⁻ → Cl⁻",20.3,20,"hv")+tt(612,208,"K2 L8 M7 → K2 L8 M8(Ar と同じ)",21,14,"cl");
  o+=G(46,tt(245,70,"静電気力で 引き合う",46.4,17,"hv"))+dbar(206,284,100,46.6,"#C8203F");
  o+=G(57,'<rect x="450" y="240" width="324" height="56" rx="28" style="fill:var(--accent);opacity:.16"/>')+tt(612,278,"イオン結合",57.4,26,"hv");
  return o;}},
/* 2 金属元素と非金属元素 */
{d:40,caps:[[0,"イオン結合はおもに金属元素と非金属元素の間でできます。"],[8,"周期表の左側の1族と2族の元素は電子を放して、陽イオンになりやすい元素です。"],[18,"右側の16族と17族の元素は電子を受け取って、陰イオンになりやすい元素です。"],[28,"この組み合わせでできる物質には塩化ナトリウム、酸化マグネシウム、塩化カルシウムなどがあります。"]],
 svg:function(){var o="",GR=["1","2","13","14","15","16","17","18"],X=function(c){return 150+c*68;},Y=[100,156,212],i,j;
  var EL=[["Li","Be","B","C","N","O","F","Ne"],["Na","Mg","Al","Si","P","S","Cl","Ar"],["K","Ca"]];
  GR.forEach(function(g,k){o+=tt(X(k),66,g+"族",.4,15,"th");});
  for(j=0;j<3;j++){o+=tt(62,Y[j]+6,"第"+(j+2)+"周期",.4,14,"th");EL[j].forEach(function(e,c){var cat=(c<2),an=(c===5||c===6);o+=G(.6+c*.1+j*.2,'<rect x="'+(X(c)-30)+'" y="'+(Y[j]-22)+'" width="60" height="44" rx="6" style="fill:'+(cat?'#FBF0CF':(an?'#DFF3E4':'var(--surface)'))+';stroke:var(--line);stroke-width:1.5"/>')+tt(X(c),Y[j]+8,e,.6+c*.1+j*.2,20,"nm");});}
  o+=G(8,'<rect x="'+(X(0)-35)+'" y="'+(Y[0]-27)+'" width="'+(68+70)+'" height="'+(Y[2]-Y[0]+54)+'" rx="10" style="fill:none;stroke:#E0A02A;stroke-width:3.5"/>')+tt((X(0)+X(1))/2,272,"電子を放して 陽イオン",8.4,16,"hv");
  o+=G(18,'<rect x="'+(X(5)-35)+'" y="'+(Y[0]-27)+'" width="'+(68+70)+'" height="'+(Y[1]-Y[0]+54)+'" rx="10" style="fill:none;stroke:#2E9E6B;stroke-width:3.5"/>')+tt((X(5)+X(6))/2,236,"電子を受け取って 陰イオン",18.4,16,"hv");
  o+=G(28,tt(400,306,"NaCl ・ MgO ・ CaCl₂ など",28.4,20,"hv"));
  [[1,0],[1,6],[1,1],[0,5],[2,1]].forEach(function(p,k){o+=G(28.2+k*.5,'<rect x="'+(X(p[1])-30)+'" y="'+(Y[p[0]]-22)+'" width="60" height="44" rx="6" style="fill:none;stroke:#C8203F;stroke-width:3.2"/>');});
  return o;}},
/* 3 組成式(出っぱりとへこみのブロック) */
{d:66,caps:[[0,"イオン結合でできた物質は陽イオンと陰イオンが、規則正しく、たくさんならんだものです。"],[8,"物質全体では電気的に中性です。そのため、プラスの電気の合計とマイナスの電気の合計が、等しくなります。"],[16,"電気の数をブロックの出っぱりとへこみで表してみましょう。陽イオンはプラスの数だけ出っぱり、陰イオンはマイナスの数だけ、へこみがあります。"],[23,"ナトリウムイオンは出っぱりが1つ。塩化物イオンはへこみが1つ。ぴったりはまります。数の比は1対1です。"],[28,"マグネシウムイオンは+2なので出っぱりが2つ。へこみが1つの塩化物イオンが2個はまります。数の比は1対2です。"],[40,"アルミニウムイオンは+3で出っぱりが3つ。酸化物イオンは−2でへこみが2つ。出っぱり6つとへこみ6つでちょうどはまります。数の比は2対3です。"],[54,"このようにイオンの数の最も簡単な整数の比で表した式を、組成式といいます。陽イオンを先に陰イオンを後に書きます。"]],
 svg:function(){var o="",i,j;
  var lat="";for(j=0;j<3;j++)for(i=0;i<6;i++){var cat=(i+j)%2===0;
    lat+=ion(130+i*46,110+j*46,cat?15:19,cat?"+":"−",cat?C_CAT:C_AN,.6+(i+j*6)*.08+(i+j)%2*.05,22);}
  lat+=G(8,tt(560,160,"(+)の合計 = (−)の合計",8.4,22,"hv")+tt(560,196,"全体で 電気的に中性",9.4,17,"cl"));
  o+=ko(16,lat);
  function blk(x,y,w,n,kind,col,lab){var pp=30,h=n*pp,k,cy,d="M"+x+" "+y+" L"+(x+w)+" "+y;
    if(kind==="c"){for(k=0;k<n;k++){cy=y+pp*(k+.5);d+=" L"+(x+w)+" "+(cy-8)+" L"+(x+w+10)+" "+(cy-8)+" L"+(x+w+10)+" "+(cy+8)+" L"+(x+w)+" "+(cy+8);}d+=" L"+(x+w)+" "+(y+h)+" L"+x+" "+(y+h)+" Z";}
    else{d+=" L"+(x+w)+" "+(y+h)+" L"+x+" "+(y+h);for(k=n-1;k>=0;k--){cy=y+pp*(k+.5);d+=" L"+x+" "+(cy+8)+" L"+(x+10)+" "+(cy+8)+" L"+(x+10)+" "+(cy-8)+" L"+x+" "+(cy-8);}d+=" Z";}
    return '<path d="'+d+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/><text x="'+(x+w/2+(kind==="a"?5:-2))+'" y="'+(y+h/2+6)+'" text-anchor="middle" style="font:700 16px var(--sans);fill:var(--ink)">'+lab+'</text>';}
  var PN=[{x:20,t:16.5,s:23,f:"NaCl",eq:"(+1) + (−1) = 0  ・ 比 1 : 1",C:[["Na⁺",1,C_CAT]],A:[["Cl⁻",1,C_AN]]},
          {x:280,t:28.5,s:35,f:"MgCl₂",eq:"(+2) + (−1)×2 = 0  ・ 比 1 : 2",C:[["Mg²⁺",2,"#F7B267"]],A:[["Cl⁻",1,C_AN],["Cl⁻",1,C_AN]]},
          {x:540,t:40.5,s:48,f:"Al₂O₃",eq:"(+3)×2 + (−2)×3 = 0  ・ 比 2 : 3",C:[["Al³⁺",3,"#C7B7F0"],["Al³⁺",3,"#C7B7F0"]],A:[["O²⁻",2,"#F0875A"],["O²⁻",2,"#F0875A"],["O²⁻",2,"#F0875A"]]}];
  var out="";
  PN.forEach(function(q){var cx0=q.x+60,H=(q.C.length*q.C[0][1])*30,yt=84+(180-H)/2,y=yt,cs="",as="";
    q.C.forEach(function(c){cs+=blk(cx0,y,56,c[1],"c",c[2],c[0]);y+=c[1]*30;});
    y=yt;q.A.forEach(function(c){as+=blk(cx0+56+50,y,56,c[1],"a",c[2],c[0]);y+=c[1]*30;});
    out+=cardR(q.x,52,240,238,q.t)+G(q.t+.3,cs)+G(q.t+.6,'<g class="trv" style="--d:'+q.s+'s;--dur:3s;--mx:-50px;--my:0px">'+as+'</g>');
    out+=tt(q.x+120,286,q.eq,q.s+2,13,"nm");
    out+=G(q.s+3.5,'<rect x="'+(q.x+50)+'" y="56" width="140" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(q.x+120,79,q.f,q.s+3.7,22,"hv");});
  o+=G(16,out);
  o+=ko(54,G(16.2,tt(400,44,"出っぱり = + の数 ・ へこみ = − の数",16.4,15,"hv")));
  o+=ko(54,G(16.2,tt(400,44,"",16.4,1,"hv")))+G(54,tt(400,44,"組成式",54.4,22,"hv"));
  return o;}},
/* 4 多原子イオンと名前 */
{d:62,caps:[[0,"いくつかの原子が結びついて、全体で電気を帯びたイオンを多原子イオンといいます。"],[8,"代表的なものはアンモニウムイオン、水酸化物イオン、硝酸イオン、硫酸イオン、炭酸イオン、リン酸イオンです。"],[24,"組成式では多原子イオンをひとまとまりで扱います。同じ多原子イオンが2個以上のときは、かっこでくくって、数を右下に書きます。"],[38,"水酸化マグネシウムは Mg(OH)₂、硝酸アルミニウムは Al(NO₃)₃、硫酸アンモニウムは (NH₄)₂SO₄ です。"],[50,"物質の名前は陰イオンを先に陽イオンを後に読みます。NaCl は塩化ナトリウム、Mg(OH)₂ は水酸化マグネシウムです。"]],
 svg:function(){var o="",I=[["NH4","アンモニウムイオン","NH₄⁺"],["OH","水酸化物イオン","OH⁻"],["NO3","硝酸イオン","NO₃⁻"],["SO4","硫酸イオン","SO₄²⁻"],["CO3","炭酸イオン","CO₃²⁻"],["PO4","リン酸イオン","PO₄³⁻"]],out="";
  I.forEach(function(q,i){var x=24+(i%2)*226,y=48+Math.floor(i/2)*86,d=8.5+i*1.8;
    out+=cardR(x,y,214,76,d)+pcl(x+42,y+38,q[0],d+.2,.9)+tt(x+88,y+32,q[1],d+.3,13,"cl","start")+tt(x+88,y+58,q[2],d+.5,19,"hv","start");});
  var intro=pcl(300,176,"SO4",.5,2.2)+G(1,'<path d="M200 96 L186 96 L186 256 L200 256 M400 96 L414 96 L414 256 L400 256" style="fill:none;stroke:var(--ink);stroke-width:3"/>')+tt(440,110,"2−",1.2,34,"hv","start")+tt(560,170,"原子が結びついて",2,18,"nm")+tt(560,198,"全体で 2− の電気を帯びる",3,18,"hv")+tt(300,290,"硫酸イオン  SO₄²⁻",4,18,"nm");
  o+=ko(8,intro);
  o+=ko(50,out);
  /* 24-38: Mg(OH)2 のつくり方 */
  var e1=G(24,'<rect x="480" y="48" width="300" height="220" rx="12" style="fill:var(--surface);stroke:var(--line);stroke-width:1.5"/>')
   +ion(518,126,22,"Mg²⁺","#F7B267",24.4,13)+tt(554,134,"+",24.6,22,"nm")+pcl(604,126,"OH",24.8,1.6)+pcl(686,126,"OH",25.2,1.6)+tt(604,172,"OH⁻",25.4,14,"cl")+tt(686,172,"OH⁻",25.6,14,"cl")
   +G(28,'<path d="M568 92 Q645 66 722 92" style="fill:none;stroke:#C8203F;stroke-width:3"/>')+tt(645,64,"ひとまとまり",28.4,14,"hv")
   +tt(630,214,"Mg(OH)₂",30,30,"hv")+G(32,'<path d="M598 196 L598 232 M646 196 L646 232" style="stroke:none"/>')+tt(630,246,"( ) でくくり、数を右下に",32.4,14,"cl");
  o+=ko(38,e1);
  var f=[["硝酸アルミニウム","Al(NO₃)₃",38.4],["硫酸アンモニウム","(NH₄)₂SO₄",42],["水酸化マグネシウム","Mg(OH)₂",46]],e2="";
  f.forEach(function(q,i){var y=56+i*70;e2+=cardR(480,y,300,60,q[2])+tt(496,y+26,q[0],q[2]+.2,14,"cl","start")+tt(496,y+50,"",q[2],1,"cl")+tt(700,y+40,q[1],q[2]+.5,26,"hv");});
  o+=ko(50,e2);
  var e3=cardR(480,48,300,102,50)+tt(630,84,"NaCl",50.4,24,"nm")+tt(630,116,"塩化 + ナトリウム",50.8,18,"hv")+tt(630,140,"= 塩化ナトリウム",51.2,14,"cl")
   +cardR(480,162,300,102,54)+tt(630,198,"Mg(OH)₂",54.4,24,"nm")+tt(630,230,"水酸化 + マグネシウム",54.8,18,"hv")+tt(630,254,"= 水酸化マグネシウム",55.2,14,"cl");
  o+=e3+G(50,tt(250,170,"陰イオン → 陽イオン の順に読む",50.4,22,"hv"))+G(50,'<rect x="40" y="130" width="420" height="80" rx="12" style="fill:var(--accent);opacity:.12"/>');
  return o;}},
/* 5 イオン結晶(奥の面から1面ずつ) */
{d:66,caps:[[0,"塩化ナトリウムの結晶を一番奥の面から、1面ずつ、つくってみましょう。まず、奥の面です。ナトリウムイオンと塩化物イオンがたて・よこに交互にならびます。"],[8,"つぎに、真ん中の面です。奥の面でナトリウムイオンの真ん前には、塩化物イオンがくるようにならびます。"],[15,"最後に、手前の面です。奥の面と同じならび方になります。"],[22,"こうして、ナトリウムイオンと塩化物イオンが立体的に交互にならびます。塩化ナトリウムの固体はこのような結晶で、イオン結晶といいます。"],[34,"1個の塩化物イオンのまわりには6個のナトリウムイオンがとりかこんでいます。このようにあるイオンに接している反対の符号のイオンの数を配位数といいます。塩化ナトリウムの配位数は6です。"],[52,"イオン結晶では静電気力があらゆる方向にはたらいて、イオンを強く結びつけています。そのため、融点が高く、かたい物質です。塩化ナトリウムの融点は801℃です。"]],
 svg:function(){var o="",x,y,z,P=function(x,y,z){return [60+66*x+33*z,272-56*y-28*z];},T={2:2,1:8,0:15},NM={2:"奥の面",1:"真ん中の面",0:"手前の面"};
  /* 線(各面の時刻で出現) */
  [2,1,0].forEach(function(z){var ln="",pl="";
    for(y=0;y<3;y++)for(x=0;x<3;x++){var p=P(x,y,z);
      if(x<2){var q=P(x+1,y,z);ln+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'"/>';}
      if(y<2){var q2=P(x,y+1,z);ln+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q2[0]+'" y2="'+q2[1]+'"/>';}
      if(z<2){var q3=P(x,y,z+1);ln+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q3[0]+'" y2="'+q3[1]+'"/>';}}
    var a=P(0,0,z),b=P(2,0,z),c2=P(2,2,z),d2=P(0,2,z);
    pl='<polygon points="'+a+' '+b+' '+c2+' '+d2+'" style="fill:#4F86C6;fill-opacity:.10;stroke:none"/>';
    o+=G(T[z],pl+'<g style="stroke:#9AA6AB;stroke-width:1.6">'+ln+'</g>');});
  /* イオン(奥の面から) */
  [2,1,0].forEach(function(z){for(y=0;y<3;y++)for(x=0;x<3;x++){var na=((x+y+z)%2===0),p2=P(x,y,z);o+=ion(p2[0].toFixed(0),p2[1].toFixed(0),na?8:12.5,"",na?C_CAT:C_AN,T[z]+.3+(y*3+x)*.3);}
    var lp=P(2,1,z);o+=ko(34,tt(300,lp[1]+5,NM[z],T[z]+.2,15,"hv","start"));});
  o+=G(22,tt(200,304,"NaCl の結晶(イオン結晶)",22.2,16,"nm"));
  var c=P(1,1,1);o+=G(34,'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="17" style="fill:none;stroke:#C8203F;stroke-width:3.5"/>');
  [[0,1,1],[2,1,1],[1,0,1],[1,2,1],[1,1,0],[1,1,2]].forEach(function(n,i){var q=P(n[0],n[1],n[2]);o+=G(36+i*1.4,'<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" style="stroke:#C8203F;stroke-width:3.2"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="14" style="fill:none;stroke:#C8203F;stroke-width:3.2"/>');});
  o+=G(.8,'<circle cx="400" cy="296" r="8" style="fill:'+C_CAT+';stroke:var(--ink);stroke-width:1.4"/><circle cx="480" cy="296" r="12" style="fill:'+C_AN+';stroke:var(--ink);stroke-width:1.4"/>')+tt(414,302,"Na⁺",.8,15,"nm","start")+tt(497,302,"Cl⁻",.8,15,"nm","start");
  o+=ko(52,cardR(470,100,300,100,40)+tt(620,140,"配位数 = 6",40.4,30,"hv")+tt(620,176,"(まわりの反対の符号のイオン)",41,14,"cl"));
  o+=G(52,tt(640,52,"融点 [℃]",52.2,15,"mut"));
  [["NaCl",801,53],["CaCl₂",772,54.2],["Al₂O₃",2054,55.4],["MgO",2826,56.6]].forEach(function(q,i){var yy=76+i*52,w=q[1]*.07;o+=tt(530,yy+22,q[0],q[2],16,"nm","end")+G(q[2],'<rect x="540" y="'+yy+'" width="'+w.toFixed(0)+'" height="32" rx="4" style="fill:#E8793B"/>')+tt(540+w+8,yy+23,String(q[1]),q[2]+.3,15,"hv","start");});
  return o;}},
/* 6 イオン結晶の性質 */
{d:80,caps:[[0,"イオン結晶の性質を見てみましょう。まず、力を加えたときです。"],[6,"イオン結晶はかたい物質ですが強い力を加えるとイオンの層が、ずれます。"],[14,"ずれると同じ符号のイオンどうしが向かい合います。すると、反発し合います。"],[22,"反発して、結晶はずれた面で割れて離れます。このような性質をもろい、といいます。"],[30,"割れた面はほぼ平らできれいです。結晶が特定の面にそって、きれいに割れる性質をへき開といいます。"],[42,"次に、電気の通しやすさです。固体の塩化ナトリウムではイオンが決まった位置にあって、動けません。そのため、電気を通しません。"],[54,"水に溶かすとイオンがばらばらになって、動けるようになります。電圧をかけるとプラスのイオンはマイナス極へマイナスのイオンは、プラス極へ引き寄せられて動きます。このイオンの移動が電気の流れです。水溶液は電気を通します。"],[68,"加熱して融解させても同じです。イオンが動けるので電気を通します。"]],
 svg:function(){var o="",i,j,A="";
  var cols=6,rows=3,x0=190,y0=120,dx=44,sy=-30;
  for(j=0;j<rows;j++)for(i=0;i<cols;i++){var cat=(i+j)%2===0;var inner=ion(x0+i*dx,y0+j*dx,cat?14:18,cat?"+":"−",cat?C_CAT:C_AN,.5+(i+j*cols)*.05,18);
    if(j===0)inner='<g class="trv" style="--d:7s;--dur:6s;--mx:'+dx+'px;--my:0px"><g class="trv" style="--d:22s;--dur:3s;--mx:0px;--my:'+sy+'px">'+inner+'</g></g>';A+=inner;}
  A+=G(.5,tt(400,64,"イオン結晶に、強い力",.6,18,"nm"));
  A+=ko(14,G(6,arr1(70,y0,150,6.2)+tt(110,y0-14,"強い力",6.3,16,"hv")));
  /* 反発(同符号が向かい合う) */
  var rp="";for(i=0;i<cols-1;i++){var xx=x0+dx*(i+1);rp+=G(14.2+i*.1,'<path d="M'+xx+' '+(y0+6)+' l0 -9 m-4 4 l4 -4 l4 4 M'+xx+' '+(y0+38)+' l0 9 m-4 -4 l4 4 l4 -4" style="fill:none;stroke:#C8203F;stroke-width:2.6"/>');}
  A+=ko(22,rp+tt(430,252,"同じ符号が向かい合う → 反発",14.4,18,"hv"));
  A+=G(22,tt(430,252,"反発して 割れる → もろい",22.4,18,"hv"));
  /* へき開面 */
  var fx=x0-24,fw=cols*dx+dx+4;
  A+=G(30,'<line x1="'+fx+'" y1="'+(y0-10)+'" x2="'+(fx+fw)+'" y2="'+(y0-10)+'" style="stroke:#1E9E5A;stroke-width:3.4"/><line x1="'+fx+'" y1="'+(y0+26)+'" x2="'+(fx+fw-dx)+'" y2="'+(y0+26)+'" style="stroke:#1E9E5A;stroke-width:3.4"/>');
  A+=G(30.5,cardR(500,100,272,120,0)+tt(636,146,"へき開",30.8,32,"hv")+tt(636,178,"特定の面にそって",31.2,15,"cl")+tt(636,200,"平らに きれいに割れる",31.6,15,"cl"));
  o+=ko(42,A);
  /* B: 電気伝導 */
  var B="",P=[["固体",42,0],["水溶液",54,1],["融解液",68,2]];
  P.forEach(function(p,k){var x=24+k*240,t=p[1],sx=x+40;
    B+=cardR(x,52,232,240,t);
    B+=tt(x+116,80,p[0],t+.3,18,"hv");
    B+=G(t+.5,'<rect x="'+(x+40)+'" y="200" width="152" height="60" rx="4" style="fill:'+(k===1?'#DCEBF6':(k===2?'#FCE7D2':'none'))+';stroke:var(--ink);stroke-width:2.4"/>');
    B+=G(t+.5,'<line x1="'+(x+70)+'" y1="130" x2="'+(x+70)+'" y2="240" style="stroke:var(--ink);stroke-width:5"/><line x1="'+(x+162)+'" y1="130" x2="'+(x+162)+'" y2="240" style="stroke:var(--ink);stroke-width:5"/>')+tt(x+70,122,"+",t+.6,18,"hv")+tt(x+162,122,"−",t+.6,18,"hv");
    var on=(k>0),tl=t+2;
    B+=G(t+.5,'<circle cx="'+(x+116)+'" cy="112" r="16" style="fill:#EEE;stroke:var(--ink);stroke-width:2"/>')+(on?G(tl+2.5,'<circle cx="'+(x+116)+'" cy="112" r="20" style="fill:#FFE27A;stroke:#E8A400;stroke-width:3"/><path d="M'+(x+116)+' 80 L'+(x+116)+' 86 M'+(x+88)+' 92 L'+(x+93)+' 97 M'+(x+144)+' 92 L'+(x+139)+' 97" style="stroke:#E8A400;stroke-width:3"/>'):'');
    var ions=[],c,r;for(r=0;r<3;r++)for(c=0;c<4;c++)ions.push({x:x+88+c*21,y:214+r*18,cat:((c+r)%2===0)});
    if(k===0){ions.forEach(function(q,n){B+=G(t+.7+n*.04,'<g class="jit" style="--ax:1.2px;--ay:1.2px;--dur:.3s;--d:'+(t+1)+'s"><circle cx="'+q.x+'" cy="'+q.y+'" r="'+(q.cat?5:7)+'" style="fill:'+(q.cat?C_CAT:C_AN)+';stroke:var(--ink);stroke-width:1"/></g>');});
      B+=tt(x+116,284,"動けない → 通さない",t+3,14,"cl");}
    else{var cs=ions.filter(function(q){return q.cat;}).sort(function(a,b){return a.y-b.y||b.x-a.x;}),as=ions.filter(function(q){return !q.cat;}).sort(function(a,b){return a.y-b.y||a.x-b.x;});
      var ct=[[x+154,214],[x+154,228],[x+154,242],[x+143,221],[x+143,235],[x+143,249]],at=[[x+76,212],[x+76,228],[x+76,244],[x+90,220],[x+90,236],[x+90,252]];
      cs.forEach(function(q,n){B+=G(t+.7,'<g class="trv" style="--d:'+(t+3)+'s;--dur:5s;--mx:'+(ct[n][0]-q.x)+'px;--my:'+(ct[n][1]-q.y)+'px"><circle cx="'+q.x+'" cy="'+q.y+'" r="5" style="fill:'+C_CAT+';stroke:var(--ink);stroke-width:1"/></g>');});
      as.forEach(function(q,n){B+=G(t+.7,'<g class="trv" style="--d:'+(t+3)+'s;--dur:5s;--mx:'+(at[n][0]-q.x)+'px;--my:'+(at[n][1]-q.y)+'px"><circle cx="'+q.x+'" cy="'+q.y+'" r="7" style="fill:'+C_AN+';stroke:var(--ink);stroke-width:1"/></g>');});
      B+=tt(x+116,172,"→ 陽イオン",t+3,11,"hv")+tt(x+116,187,"← 陰イオン",t+3,11,"hv");
      B+=tt(x+116,284,"イオンが動ける → 通す",t+8,14,"cl");}
  });
  o+=G(42,'')+B;
  return o;}},
{d:44,caps:[[0,"第8回のまとめです。"],[4,"陽イオンと陰イオンが静電気力で引き合う結合を、イオン結合といいます。"],[11,"イオン結合は基本的に金属元素と非金属元素の間でできる結合です。"],[19,"組成式はイオンの数の最も簡単な整数の比で表します。電気の合計が0になるように決めます。"],[29,"イオン結晶は融点が高く、もろい物質でへき開します。固体は電気を通さず、水溶液や融解液は通します。"]],
 svg:function(){var R=[["イオン結合","陽イオン と 陰イオン が 静電気力で結びつく",4],["金属 + 非金属","基本は 金属元素と非金属元素の間の結合",11],["組成式","数の最も簡単な整数比 ・ 電荷の合計 = 0",19],["イオン結晶","融点が高い・もろい(へき開) ・ 固体は電気を通さない",29]],o="";
  R.forEach(function(r,i){var y=44+i*66;o+=cardR(30,y,740,56,r[2])+tt(54,y+36,r[0],r[2]+.2,21,"nm","start")+tt(250,y+36,r[1],r[2]+.5,17,"cl","start");});
  return o;}}
];
addHd2(L8,1,[[0,999,"イオン結合"]]);
addHd2(L8,2,[[0,999,"イオンのでき方"]]);
addHd2(L8,3,[[0,999,"組成式"]]);
addHd2(L8,4,[[0,999,"多原子イオン"]]);
addHd2(L8,5,[[0,999,"イオン結晶"]]);
addHd2(L8,6,[[0,999,"イオン結晶の性質"]]);
addHd2(L8,7,[[0,999,"まとめ"]]);
/* ========== 補8-2 限界半径比と結晶構造【発展・補足】 ========== */
function sp82(cx,cy,n,t,R,ra,rc){var o="",i,a,x,y;
  for(i=0;i<n;i++){a=(-90+360*i/n)*Math.PI/180;x=cx+R*Math.cos(a);y=cy+R*Math.sin(a);o+=line1(cx,cy,x.toFixed(1),y.toFixed(1),t+.2+i*.1,"#7C8B90",2.6);}
  for(i=0;i<n;i++){a=(-90+360*i/n)*Math.PI/180;x=cx+R*Math.cos(a);y=cy+R*Math.sin(a);o+=ion(x.toFixed(1),y.toFixed(1),ra,"−",C_AN,t+.3+i*.1,ra*1.1);}
  return o+ion(cx,cy,rc,"+",C_CAT,t,rc*1.1);}
function pan82(cx,cy,rp,dd,t,rm,ra){ra=ra||30;var o="",P=[[dd,0],[-dd,0],[0,dd],[0,-dd]],fs=ra*.87;
  P.forEach(function(p){o+=ion(cx+p[0],cy+p[1],ra,"−",C_AN,t,fs);});
  o+=ion(cx,cy,rp,"+",C_CAT,t+.3,Math.max(12,rp*1.1));
  var dot=function(x,y,tm){return G(tm,'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4.6" style="fill:#E8793B;stroke:var(--ink);stroke-width:1"/>');};
  if(rm&1)[[rp,0],[-rp,0],[0,rp],[0,-rp]].forEach(function(q){o+=dot(cx+q[0],cy+q[1],t+1);});
  if(rm&2)[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){o+=dot(cx+q[0]*dd/2,cy+q[1]*dd/2,t+1.4);});
  return o;}
/* 単位格子(斜投影) kind: zns/nacl/cscl */
function cell82(cx,cy,sz,kind,t){var P=function(x,y,z){return [cx+sz*(x+.4*y-.7),cy+sz*(-z-.25*y+.625)];},o="",E=[],i,j,k,A=[],C=[],v=[0,1];
  var cr=[],ed=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]];
  ed.forEach(function(e){var a=P(e[0],e[1],e[2]),b=P(e[3],e[4],e[5]),back=(e[1]===1&&e[4]===1);o+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" style="stroke:#7C8B90;stroke-width:1.4;'+(back?'stroke-dasharray:3 3;opacity:.7':'')+'"/>';});
  for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++)A.push([i,j,k]);
  if(kind!=="cscl"){[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]].forEach(function(q){A.push(q);});}
  if(kind==="cscl")C.push([.5,.5,.5]);
  if(kind==="nacl"){[[.5,0,0],[.5,1,0],[.5,0,1],[.5,1,1],[0,.5,0],[1,.5,0],[0,.5,1],[1,.5,1],[0,0,.5],[1,0,.5],[0,1,.5],[1,1,.5],[.5,.5,.5]].forEach(function(q){C.push(q);});}
  if(kind==="zns"){[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]].forEach(function(q){C.push(q);});}
  var L=A.map(function(q){return [q,1];}).concat(C.map(function(q){return [q,0];}));
  L.sort(function(a,b){return b[0][1]-a[0][1];});
  L.forEach(function(m){var q=m[0],p=P(q[0],q[1],q[2]);o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(m[1]?sz*.1:sz*.07).toFixed(1)+'" style="fill:'+(m[1]?"#7FCB8E":"#F4C95D")+';stroke:var(--ink);stroke-width:1"/>';});
  return G(t,o);}
var L8S2=[
{d:6,caps:[[0,"第8回の補足、その2です。イオン結晶の構造が何で決まるのかを、考えます。"]],svg:title1("限界半径比 イオンの大きさと結晶構造")},
/* 1 型と配位数 */
{d:50,caps:[[0,"イオン結晶にはいくつかの型があります。型によって、陽イオン1個を囲む、陰イオンの数がちがいます。"],[14,"この数を配位数といいます。塩化ナトリウム型は配位数が6。塩化セシウム型は8。閃亜鉛鉱型は硫化亜鉛 ZnS の型で、配位数は4です。"],[30,"では、どの型になるかは何で決まるのでしょうか。陽イオンと陰イオンの大きさの比が関係します。"]],
 svg:function(){var o="";
  [[140,4,"閃亜鉛鉱型","ZnS",16],[400,6,"塩化ナトリウム型","NaCl ・ MgO",17],[660,8,"塩化セシウム型","CsCl",18]].forEach(function(m,i){var t=14+i*5;
    o+=sp82(m[0],160,m[1],t,58,15,14);
    o+=tt(m[0],252,"配位数 "+m[1],t+.6,19,"hv")+tt(m[0],278,m[2],t+.8,15,"nm")+tt(m[0],298,m[3],t+1,13,"cl");});
  o+=G(36,'<rect x="230" y="40" width="340" height="32" rx="16" style="fill:var(--accent);opacity:.16"/>')+tt(400,63,"決め手 = 半径比  r⁺ / r⁻",36.4,19,"hv");
  return o;}},
/* 2 限界 */
{d:56,caps:[[0,"陽イオンは陰イオンのすき間に入りこんでいます。ここでは陽イオンのまわりに陰イオンが4個ならぶ、断面で考えます。"],[10,"陽イオンがじゅうぶん大きいと陽イオンと陰イオンが接して、陰イオンどうしは離れています。安定な状態です。オレンジの点は接している場所です。"],[24,"陽イオンが小さくなっていくと陰イオンどうしが接する状態になります。ここが限界です。このときの半径の比を限界半径比といいます。"],[38,"それより小さくなると陰イオンどうしが接して、反発します。陽イオンは陰イオンに接することができず、この配置は不安定になります。そのため、まわりの陰イオンが少ない構造に変わります。"]],
 svg:function(){var o="";
  o+=pan82(150,170,18,48,10,1)+tt(150,66,"r⁺/r⁻ = 0.60",10.4,16,"nm")+tt(150,268,"陽イオンが 接している",11,14,"hv")+tt(150,290,"安定",11.4,14,"cl");
  o+=pan82(400,170,12.4,42.4,24,3)+tt(400,66,"r⁺/r⁻ = 0.414",24.4,16,"nm")+tt(400,268,"すべて 接する",25,14,"hv")+tt(400,290,"限界(限界半径比)",25.4,14,"cl");
  o+=pan82(650,170,8,42.4,38,2)+tt(650,66,"r⁺/r⁻ = 0.27",38.4,16,"nm")+tt(650,268,"陰イオンどうしが接触",39,14,"hv")+tt(650,290,"反発 → 不安定",39.4,14,"cl");
  o+=G(25,'<line x1="270" y1="70" x2="270" y2="260" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 6"/>')+G(39,'<line x1="525" y1="70" x2="525" y2="260" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 6"/>');
  return o;}},
/* 3 計算 */
{d:58,caps:[[0,"限界のときの半径比を計算で求めてみましょう。4個の陰イオンが並び、中心に陽イオンがある、断面です。"],[12,"陰イオンどうしが接しているので正方形の1辺は陰イオンの半径の2倍、2r⁻ です。対角線は辺のルート2倍です。"],[26,"いっぽう、対角線は陽イオンの半径と陰イオンの半径の和の2倍でもあります。"],[36,"2(r⁺ + r⁻) = √2 × 2r⁻ から、r⁺ / r⁻ = √2 − 1、約0.414 です。"],[48,"立方体の頂点に陰イオンが8個ならぶ場合は、同じように考えて、約0.732。正四面体の頂点に4個ならぶ場合は約0.225です。"]],
 svg:function(){var o="",cx=200,cy=172,dd=62,ra=44,rp=18,B="#3F7FD0",O="#E8793B";
  o+=pan82(cx,cy,rp,dd,.5,0,ra);
  o+=G(12,'<polygon points="'+cx+','+(cy-dd)+' '+(cx+dd)+','+cy+' '+cx+','+(cy+dd)+' '+(cx-dd)+','+cy+'" style="fill:none;stroke:'+O+';stroke-width:4"/>');
  o+=G(26,'<line x1="'+(cx-dd)+'" y1="'+cy+'" x2="'+(cx+dd)+'" y2="'+cy+'" style="stroke:'+B+';stroke-width:5"/>');
  o+=G(12,'<rect x="450" y="50" width="12" height="24" rx="3" style="fill:'+O+'"/>')+tt(472,70,"辺 = 2r⁻",12.2,19,"nm","start")+tt(472,100,"対角線 = √2 × 2r⁻",14.5,17,"cl","start");
  o+=G(26,'<rect x="450" y="124" width="12" height="24" rx="3" style="fill:'+B+'"/>')+tt(472,144,"対角線 = 2(r⁺ + r⁻)",26.2,19,"nm","start");
  o+=tt(472,184,"2(r⁺ + r⁻) = 2√2 r⁻",36.2,18,"cl","start")+G(37.5,'<rect x="450" y="198" width="320" height="34" rx="17" style="fill:var(--accent);opacity:.16"/>')+tt(610,222,"r⁺ / r⁻ = √2 − 1 ≈ 0.414",37.8,20,"hv");
  o+=tt(610,262,"8個(立方体の頂点)→ 約 0.732",48.4,15,"nm")+tt(610,288,"4個(正四面体の頂点)→ 約 0.225",49.4,15,"nm");
  return o;}},
/* 4 範囲 */
{d:58,caps:[[0,"半径比によって、結晶の構造が決まります。"],[6,"0.225から0.414では配位数が4の閃亜鉛鉱型です。硫化亜鉛 ZnS などです。"],[16,"0.414から0.732では配位数が6の塩化ナトリウム型です。"],[26,"0.732以上では配位数が8の塩化セシウム型です。"],[36,"実際の値はZnS が約0.40、NaCl が約0.52、CsCl が約0.93です。それぞれ、範囲に入っています。"],[44,"つまり、陽イオンが大きいほど、配位数の大きい型になりやすいのです。"]],
 svg:function(){var o="",X=function(v){return 80+(v-.2)/.8*660;},S=[[.225,.414,"#4F86C6",4,"ZnS型",6],[.414,.732,"#5DB37E",6,"NaCl型",16],[.732,1.0,"#E8A33B",8,"CsCl型",26]];
  S.forEach(function(g,i){var x1=X(g[0]),x2=X(g[1]),t=g[5];
    o+=G(t,'<rect x="'+x1.toFixed(1)+'" y="150" width="'+(x2-x1).toFixed(1)+'" height="34" style="fill:'+g[2]+';stroke:var(--ink);stroke-width:1.4"/>');
    o+=sp82((x1+x2)/2,84,g[3],t+.2,24,7,7)+tt(((x1+x2)/2).toFixed(1),132,"配位数 "+g[3]+"・"+g[4],t+.6,15,"nm");});
  [.225,.414,.732,1.0].forEach(function(v,i){o+=tt(X(v).toFixed(1),204,String(v),6+i*8,14,"cl");});
  o+=tt(40,174,"r⁺/r⁻",.6,14,"cl");
  o+=tt(40,258,"単位格子",.6,13,"cl","start");
  [[.40,"ZnS","約0.40","zns",6.6],[.52,"NaCl","約0.52","nacl",16.6],[.93,"CsCl","約0.93","cscl",26.6]].forEach(function(m,i){var cx=[178.6,388,630][i],t=36+i*2;
    o+=cell82(cx,248,62,m[3],m[4])+tt(cx,306,m[1]+"(実際 "+m[2]+")",t,14,"hv");});
  o+=G(44,'<line x1="100" y1="42" x2="730" y2="42" style="stroke:#E8793B;stroke-width:3"/><path d="M742 42 L728 35 L728 49Z" style="fill:#E8793B"/>')+tt(420,30,"陽イオンが大きい(r⁺/r⁻が大きい)ほど、配位数の大きい型になりやすい",44.4,15,"hv");
  return o;}},
/* 5 まとめ */
{d:34,caps:[[0,"補足のまとめです。"],[4,"陰イオンどうしが接してしまうほど、陽イオンが小さいとその配置は不安定になります。ちょうどの半径比が限界半径比です。"],[16,"半径比が0.225から0.414で、配位数4。0.414から0.732で配位数6。0.732以上で配位数8です。"]],
 svg:function(){var R=[["限界半径比","陰イオンどうしが接するときの r⁺/r⁻ ・ 配位数を決める目安",4],["配位数 4","0.225 ~ 0.414 ・ 閃亜鉛鉱型(ZnS)",16],["配位数 6","0.414 ~ 0.732 ・ 塩化ナトリウム型(NaCl, MgO)",20],["配位数 8","0.732 以上 ・ 塩化セシウム型(CsCl)",24]],o="";
  R.forEach(function(r,i){var y=44+i*66;o+=cardR(30,y,740,56,r[2])+tt(48,y+35,r[0],r[2]+.2,19,"nm","start")+tt(210,y+35,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
];
askAdd(L8S2,ask({ans:"約0.46 ・ 配位数6",q:"酸化マグネシウム MgO ではMg²⁺ が約0.065 nm、|O²⁻ が約0.140 nm です。半径比と配位数は?",cap:"酸化マグネシウムではマグネシウムイオンの半径が、約0.065ナノメートル、酸化物イオンの半径が約0.140ナノメートルです。半径比と配位数を答えましょう。",
 ac:"答えは半径比が約0.46で配位数は6です。0.414から0.732の範囲にあるので、塩化ナトリウム型の構造になります。",
 figQ:function(r){return ion(150,236,19.5,"Mg²⁺",C_CAT,.8,12)+ion(210,236,42,"O²⁻",C_AN,1,17)+tt(150,296,"0.065 nm",1.4,14,"cl")+tt(230,296,"0.140 nm",1.6,14,"cl");},
 figA:function(r){return fe12(540,190,"","0.065","0.140",r+.4,20,"var(--ink)")+tt(618,198,"≈ 0.46",r+.8,21,"hv","start")+tt(608,246,"0.414 < 0.46 < 0.732",r+1.6,18,"nm")+tt(608,280,"→ 配位数 6(NaCl型)",r+3,21,"hv");}}),5);
addHd2(L8S2,1,[[0,999,"イオン結晶の型"]]);
addHd2(L8S2,2,[[0,999,"断面で考える"]]);
addHd2(L8S2,3,[[0,999,"計算する"]]);
addHd2(L8S2,4,[[0,999,"配位数と半径比"]]);
addHd2(L8S2,6,[[0,999,"まとめ"]]);
/* ========== 補8 イオン結晶の融点 — 電荷と距離【発展・補足】 ========== */
function ipair(x,y,rc,ra,lc,la,d,cc,ca){/* 陽イオンと陰イオンを接して描く(x=陽イオン中心) */
  return ion(x,y,rc,lc,cc||C_CAT,d,Math.round(rc*.7))+ion(x+rc+ra,y,ra,la,ca||C_AN,d,Math.round(ra*.62));}
var L8S=[
{d:6,caps:[[0,"第8回の補足です。イオン結晶の融点の差が何で決まるのかを、考えます。"]],svg:title1("イオン結晶の融点 — 電荷と距離")},
/* 1 クーロンの法則 */
{d:50,caps:[[0,"イオン結晶の融点が高いのはイオンどうしを結ぶ、静電気力が強いからです。この力の大きさは何で決まるのでしょうか。"],[10,"静電気力は2つの電気の量の積に比例し、距離の2乗に反比例します。これをクーロンの法則といいます。"],[20,"まず、基準です。プラス1とマイナス1のイオンが距離 r だけ離れているときの力を、1とします。"],[28,"電気の量を2倍ずつにすると積は4倍。力は4倍になります。"],[38,"距離を2倍にすると距離の2乗は4倍。力は4分の1になります。"],[46,"電荷が大きく、距離が小さいほど、静電気力は強くなります。"]],
 svg:function(){var o="";
  o+=tt(300,70,"静電気力 F = k ×",.8,24,"nm","end")+fr12(386,62,"q₁ × q₂","r²",.8,24,"var(--ink)");
  o+=G(10.5,tt(386,88,"電荷の積",10.5,14,"cl")+tt(512,88,"距離の2乗",10.8,14,"cl"));
  var R=[[20.5,118,"基準",[200,320,14,18,"+","−",3],"r","力 = 1",1,20],[28.5,184,"電荷 ×2",[200,320,17,21,"2+","2−",9],"r","力 = 4倍",4,28],[38.5,250,"距離 ×2",[130,370,14,18,"+","−",1.3],"2r","力 = 1/4",.25,38]];
  R.forEach(function(r){var t=r[0],y=r[1],q=r[3],cx=q[0],ax=q[1];
    o+=tt(36,y+6,r[2],t,16,"nm","start");
    o+=ion(cx,y,q[2],q[4],C_CAT,t+.1,q[4].length>1?13:20)+ion(ax,y,q[3],q[5],C_AN,t+.1,q[5].length>1?14:22);
    /* 引き合う矢印 */
    var g=Math.min(44,(ax-cx-q[2]-q[3])/2-6);
    o+=pull(cx+q[2]+6,y,cx+q[2]+6+g,y,q[6],t+.6,"#C8203F")+pull(ax-q[3]-6,y,ax-q[3]-6-g,y,q[6],t+.6,"#C8203F");
    /* 距離 */
    o+=G(t+.3,'<line x1="'+cx+'" y1="'+(y+28)+'" x2="'+ax+'" y2="'+(y+28)+'" style="stroke:#7C8B90;stroke-width:1.6"/><line x1="'+cx+'" y1="'+(y+24)+'" x2="'+cx+'" y2="'+(y+32)+'" style="stroke:#7C8B90;stroke-width:1.6"/><line x1="'+ax+'" y1="'+(y+24)+'" x2="'+ax+'" y2="'+(y+32)+'" style="stroke:#7C8B90;stroke-width:1.6"/>')+tt((cx+ax)/2,y+44,r[4],t+.3,14,"cl");
    o+=G(t+2,'<rect x="560" y="'+(y-22)+'" width="190" height="44" rx="22" style="fill:var(--accent);opacity:.14"/>')+tt(655,y+8,r[5],t+2.2,22,"hv");});
  return o;}},
/* 2 問いかけ: 距離が近い vs 電荷が大きい */
{d:48,caps:[[0,"4つの物質を比べてみましょう。塩化ナトリウム、フッ化ナトリウム、酸化カルシウム、酸化マグネシウムです。電荷とイオン間の距離はこのとおりです。"],[14,"問いかけです。融点が高くなるのは距離が近いことと、電荷が大きいことのどちらの影響が大きいでしょうか。"],[24,"少し考えてみましょう。"],[32,"答えは電荷が大きいことです。融点は塩化ナトリウム、フッ化ナトリウム、酸化カルシウム、酸化マグネシウムの順に高くなります。距離が近いフッ化ナトリウムよりも電荷が大きい酸化物のほうが、はるかに高い融点です。"]],
 svg:function(){var o="",D=[["NaCl",17.3,30.8,"Na⁺","Cl⁻",.282,"±1",801,C_CAT,C_AN],["NaF",17.3,22.6,"Na⁺","F⁻",.231,"±1",996,C_CAT,C_AN],["CaO",17,23.8,"Ca²⁺","O²⁻",.240,"±2",2613,"#F7B267","#F0875A"],["MgO",12.2,23.8,"Mg²⁺","O²⁻",.211,"±2",2826,"#F7B267","#F0875A"]];
  o+=G(14,'<rect x="40" y="34" width="720" height="34" rx="17" style="fill:var(--accent);opacity:.14"/>')+ko(32,tt(400,57,"融点が高くなるのは  距離が近い?  電荷が大きい?",14.4,18,"hv"))+G(32,tt(400,57,"答え: 電荷が大きいほうが 影響が大きい",32.2,18,"hv"));
  D.forEach(function(q,k){var cx=110+k*193,t=.6+k*.6,dist=(q[1]+q[2]);
    o+=tt(cx,96,q[0],t,22,"nm");
    o+=ipair(cx-dist/2,136,q[1],q[2],q[3],q[4],t+.2,q[8],q[9]);
    o+=G(t+1,tt(cx,182,"電荷 "+q[6],t+1,16,"hv")+tt(cx,204,"距離 "+q[5].toFixed(2)+" nm",t+1.4,15,"cl"));
    var h=q[7]*.025,w=56;
    o+=G(33+k*.7,'<rect x="'+(cx-w/2)+'" y="'+(306-h)+'" width="'+w+'" height="'+h+'" rx="4" style="fill:#E8793B"/>')+tt(cx,299-h,q[7]+"℃",33.3+k*.7,16,"hv");});
  o+=ko(32,askCue(24,8,400,300,50,"考えてみよう"));
  o+=tt(26,300,"融点",33,13,"mut","start");
  return o;}},
/* 3 どれだけ変わる? */
{d:44,caps:[[0,"では、距離と電荷が融点をどれだけ変えるのかを、数字で見てみましょう。"],[8,"距離だけが近づく場合です。塩化ナトリウムからフッ化ナトリウムへ。距離は0.28から0.23ナノメートルへ。融点は約1.2倍です。酸化カルシウムから酸化マグネシウムへは、約1.1倍です。"],[22,"電荷が2倍ずつになる場合です。フッ化ナトリウムから酸化カルシウムへは、約2.6倍。塩化ナトリウムから酸化マグネシウムへは、約3.5倍です。"],[36,"電荷が変わると融点ははるかに大きく変化します。"]],
 svg:function(){var o="",y0=208,u=50;
  o+=G(.5,'<line x1="40" y1="'+y0+'" x2="760" y2="'+y0+'" style="stroke:var(--ink);stroke-width:2"/>')+tt(44,y0+16,"もとの融点 = ×1",.6,12,"mut","start");
  o+=tt(180,54,"距離だけが近づく",8.2,19,"nm")+tt(540,54,"電荷が2倍ずつ",22.2,19,"nm");
  var B=[[110,1.24,"NaCl → NaF","距離 0.28 → 0.23",9,"#4F86C6"],[250,1.08,"CaO → MgO","距離 0.24 → 0.21",13,"#4F86C6"],[470,2.6,"NaF → CaO","±1 → ±2",23,"#E8793B"],[610,3.53,"NaCl → MgO","±1 → ±2",27,"#E8793B"]];
  B.forEach(function(b){var h=(b[1]-1)*u;
    o+=G(b[4],'<rect x="'+(b[0]-32)+'" y="'+(y0-h)+'" width="64" height="'+h.toFixed(0)+'" rx="4" style="fill:'+b[5]+'"/>')+tt(b[0],y0-h-8,"×"+b[1],b[4]+.4,20,"hv");
    o+=tt(b[0],y0+36,b[2],b[4],14,"nm")+tt(b[0],y0+56,b[3],b[4]+.3,12,"cl");});
  o+=G(36,'<rect x="170" y="276" width="460" height="32" rx="16" style="fill:var(--accent);opacity:.16"/>')+tt(400,300,"電荷の変化 ≫ 距離の変化",36.4,22,"hv");
  return o;}},
/* 4 力の目安と融点 */
{d:50,caps:[[0,"なぜ、電荷が大きく効くのでしょうか。静電気力の目安を"+FR("電荷の積","(距離)²")+"で、求めてみます。"],[10,"まず、距離の効果です。距離が近いほど、大きくなりますが1.4倍から1.8倍ほどです。"],[18,"つぎに、電荷の効果です。電荷が±1から±2になると電荷の積は1から4へ4倍です。"],[27,"この式で求めた、力の目安は塩化ナトリウムを1とすると、フッ化ナトリウムが約1.5、酸化カルシウムが約5.5、酸化マグネシウムが約7です。"],[38,"実際の融点も同じ順番です。力の目安が大きい物質ほど、融点が高くなっています。"]],
 svg:function(){var o="",N=["NaCl","NaF","CaO","MgO"],X=[330,470,610,750],i;
  var R=[[100,"距離の効果 1/r²",["×1","×1.5","×1.4","×1.8"],[1,1.5,1.4,1.8],10,0],[156,"電荷の効果 q₁q₂",["×1","×1","×4","×4"],[1,1,4,4],18,0],[214,"力の目安(上の2つの積)",["×1","×1.5","×5.5","×7.1"],[1,1.49,5.52,7.14],27,1],[270,"実際の融点(NaCl = 1)",["×1","×1.2","×3.3","×3.5"],[1,1.24,3.26,3.53],38,1]];
  for(i=0;i<4;i++)o+=tt(X[i]-30,66,N[i],.6+i*.2,20,"nm","middle");
  R.forEach(function(r){var t=r[4];o+=tt(16,r[0]+8,r[1],t,15,"nm","start");
    for(i=0;i<4;i++){o+=tt(X[i]-30,r[0]+8,r[2][i],t+.3+i*.3,22,"hv");
      if(r[5]){var w=r[3][i]*10.5;o+=G(t+.5+i*.3,'<rect x="'+(X[i]-30-37)+'" y="'+(r[0]+16)+'" width="'+w.toFixed(0)+'" height="9" rx="3" style="fill:'+(r[4]===38?"#E8793B":"#4F86C6")+'"/>');}}});
  o+=G(18.5,'<rect x="196" y="132" width="580" height="46" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>');
  o+=G(10.5,'<rect x="196" y="76" width="580" height="46" rx="10" style="fill:none;stroke:#7C8B90;stroke-width:2.4;stroke-dasharray:6 4"/>');
  return o;}},
{d:34,caps:[[0,"補足のまとめです。"],[4,"融点を高くするのは距離が近いことよりも、電荷が大きいことの影響のほうが大きいです。"],[14,"静電気力は電荷の積に比例し、距離の2乗に反比例します。電荷の積は4倍も変わるので融点に大きく効きます。"],[26,"融点は塩化ナトリウム、フッ化ナトリウム、酸化カルシウム、酸化マグネシウムの順に高くなります。"]],
 svg:function(){var R=[["答え","電荷が大きいことの影響 > 距離が近いことの影響",4],["静電気力","電荷の積に比例 ・ 距離の2乗に反比例",14],["融点の順","NaCl 801 < NaF 996 < CaO 2613 < MgO 2826 (℃)",26]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,22,"nm","start")+tt(200,y+40,r[1],r[2]+.5,18,"cl","start");});
  return o;}}
];
addHd2(L8S,1,[[0,999,"融点を決めるもの"]]);
addHd2(L8S,2,[[0,999,"4つを比べる"]]);
addHd2(L8S,3,[[0,999,"数字で見る"]]);
addHd2(L8S,4,[[0,999,"力の目安"]]);
addHd2(L8S,5,[[0,999,"まとめ"]]);
/* ========== 第9回 共有結合と分子 ========== */
var ECOL={Cl:"#3E9B5B",H:"#3F7FD0",C:"#5A6670",N:"#8A5CD6",O:"#E8742A",F:"#2E9E6B",Ne:"#7C8B90"};
var SLOT={T:[[-4.5,-19],[4.5,-19]],B:[[-4.5,19],[4.5,19]],L:[[-19,-4.5],[-19,4.5]],R:[[19,-4.5],[19,4.5]],
 t:[[0,-19]],b:[[0,19]],l:[[-19,0]],r:[[19,0]],
 "T!":[[-9,-19],[9,-19]],"B!":[[-9,19],[9,19]],"L!":[[-19,-9],[-19,9]],"R!":[[19,-9],[19,9]]};
var ORD=[[-4.5,-19],[19,-4.5],[4.5,19],[-19,4.5],[4.5,-19],[19,4.5],[-4.5,19],[-19,-4.5]];
/* 電子式の原子(spec: 'T B l r' など。大文字=対、小文字=1個) */
function edA(cx,cy,s,sym,spec,d,step){var o=tt(cx,cy+8.5*s,sym,d,24*s,"nm"),k=0,c=ECOL[sym]||"#444";
  (spec||"").split(" ").forEach(function(tok){if(!SLOT[tok])return;SLOT[tok].forEach(function(p){o+=edot((cx+p[0]*s).toFixed(1),(cy+p[1]*s).toFixed(1),d+(step?k*step:0),c,3.3*s);k++;});});return o;}
/* 最外殻電子n個の電子式(ORDの順に打つ。tms=各点の出現時刻) */
function edN(cx,cy,s,sym,n,tms,sd){var o=tt(cx,cy+8.5*s,sym,sd,24*s,"nm"),i,c=ECOL[sym]||"#444";
  var ex=sym.length>1?9:0;
  /* 電子が入る席(四角の破線の箱)を、2席ずつのセットで4組、先に描いておく */
  ORD.forEach(function(q,qi){if((sym==="H"||sym==="He")&&qi!==0&&qi!==4)return;var qx=q[0]+(q[0]>10?ex:(q[0]<-10?-ex:0));o+=G(sd,'<rect x="'+(cx+(qx-4.5)*s).toFixed(1)+'" y="'+(cy+(q[1]-4.5)*s).toFixed(1)+'" width="'+(9*s).toFixed(1)+'" height="'+(9*s).toFixed(1)+'" rx="'+(1.8*s).toFixed(1)+'" style="fill:none;stroke:#9AA8A6;stroke-width:'+Math.max(1.3,s*1.1).toFixed(1)+';stroke-dasharray:3.4 2.6"/>');});
  for(i=0;i<n;i++)o+=edot((cx+(ORD[i][0]+(ORD[i][0]>10?ex:(ORD[i][0]<-10?-ex:0)))*s).toFixed(1),(cy+ORD[i][1]*s).toFixed(1),tms[i],c,3.3*s);return o;}
function pairD(x,y,o,c1,c2,d,s){var dx=o==="h"?4.5*s:0,dy=o==="v"?4.5*s:0;return edot((x-dx).toFixed(1),(y-dy).toFixed(1),d,c1,3.3*s)+edot((x+dx).toFixed(1),(y+dy).toFixed(1),d,c2,3.3*s);}
var EFM={
 H2:{a:[[-23,0,"H"],[23,0,"H"]],sh:[[0,0,"v","H","H"]],lp:[],hl:[[0,0,18,30]]},
 H2O:{a:[[-46,0,"H"],[0,0,"O"],[46,0,"H"]],sh:[[-23,0,"v","H","O"],[23,0,"v","H","O"]],lp:[[0,-19,"h","O"],[0,19,"h","O"]],hl:[[-23,0,18,30],[23,0,18,30]]},
 NH3:{a:[[-46,0,"H"],[0,0,"N"],[46,0,"H"],[0,46,"H"]],sh:[[-23,0,"v","H","N"],[23,0,"v","H","N"],[0,23,"h","H","N"]],lp:[[0,-19,"h","N"]],hl:[[-23,0,18,30],[23,0,18,30],[0,23,30,18]]},
 CH4:{a:[[-46,0,"H"],[0,0,"C"],[46,0,"H"],[0,-46,"H"],[0,46,"H"]],sh:[[-23,0,"v","H","C"],[23,0,"v","H","C"],[0,-23,"h","H","C"],[0,23,"h","H","C"]],lp:[],hl:[[-23,0,18,30],[23,0,18,30],[0,-23,30,18],[0,23,30,18]]},
 CO2:{a:[[-62,0,"O"],[0,0,"C"],[62,0,"O"]],sh:[[-37,0,"v","O","C"],[-25,0,"v","O","C"],[25,0,"v","O","C"],[37,0,"v","O","C"]],lp:[[-62,-19,"h","O"],[-62,19,"h","O"],[62,-19,"h","O"],[62,19,"h","O"]],hl:[[-31,0,36,32],[31,0,36,32]]},
 HCl:{a:[[-30,0,"H"],[30,0,"Cl"]],sh:[[-3,0,"v","H","Cl"]],lp:[[30,-19,"h","Cl"],[30,19,"h","Cl"],[54,0,"v","Cl"]],hl:[[-3,0,18,30]]},
 Clm:{a:[[0,0,"Cl"]],sh:[],lp:[[0,-19,"h","Cl"],[0,19,"h","Cl"],[-25,0,"v","Cl"],[25,0,"v","Cl"]],hl:[]},
 H3O:{a:[[-46,0,"H"],[0,0,"O"],[46,0,"H"],[0,-46,"H"]],sh:[[-23,0,"v","H","O"],[23,0,"v","H","O"],[0,-23,"h","O","O"]],lp:[[0,19,"h","O"]],hl:[[-23,0,18,30],[23,0,18,30],[0,-23,30,18]]},
 CCl4:{a:[[-52,0,"Cl"],[0,0,"C"],[52,0,"Cl"],[0,-46,"Cl"],[0,46,"Cl"]],sh:[[-26,0,"v","Cl","C"],[26,0,"v","Cl","C"],[0,-23,"h","Cl","C"],[0,23,"h","Cl","C"]],lp:[[-52,-19,"h","Cl"],[-52,19,"h","Cl"],[-76,0,"v","Cl"],[52,-19,"h","Cl"],[52,19,"h","Cl"],[76,0,"v","Cl"],[-24,-46,"v","Cl"],[24,-46,"v","Cl"],[0,-65,"h","Cl"],[-24,46,"v","Cl"],[24,46,"v","Cl"],[0,65,"h","Cl"]],hl:[[-26,0,18,30],[26,0,18,30],[0,-23,30,18],[0,23,30,18]]},
 N2:{a:[[-32,0,"N"],[32,0,"N"]],sh:[[0,-10,"h","N","N"],[0,0,"h","N","N"],[0,10,"h","N","N"]],lp:[[-51,0,"v","N"],[51,0,"v","N"]],hl:[[0,0,30,38]]}
};
/* P={a:時刻,s:共有電子対,l:非共有電子対,h:共有の緑枠,L:非共有の橙枠} */
function efm(kind,cx,cy,s,P){var M=EFM[kind],o="";
  if(P.a!==undefined)M.a.forEach(function(q){o+=tt(cx+q[0]*s,cy+q[1]*s+8.5*s,q[2],P.a,24*s,"nm");});
  if(P.s!==undefined)M.sh.forEach(function(q){o+=pairD(cx+q[0]*s,cy+q[1]*s,q[2],ECOL[q[3]],ECOL[q[4]],P.s,s);});
  if(P.l!==undefined)M.lp.forEach(function(q){o+=pairD(cx+q[0]*s,cy+q[1]*s,q[2],ECOL[q[3]],ECOL[q[3]],P.l,s);});
  if(P.h!==undefined)M.hl.forEach(function(q){o+=G(P.h,'<rect x="'+(cx+(q[0]-q[2]/2)*s).toFixed(1)+'" y="'+(cy+(q[1]-q[3]/2)*s).toFixed(1)+'" width="'+(q[2]*s).toFixed(1)+'" height="'+(q[3]*s).toFixed(1)+'" rx="'+(8*s).toFixed(1)+'" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:2.4"/>');});
  if(P.L!==undefined)M.lp.forEach(function(q){var h=q[2]==="h";o+=G(P.L,'<ellipse cx="'+(cx+q[0]*s).toFixed(1)+'" cy="'+(cy+q[1]*s).toFixed(1)+'" rx="'+((h?11:7.5)*s).toFixed(1)+'" ry="'+((h?7.5:11)*s).toFixed(1)+'" style="fill:none;stroke:#E8742A;stroke-width:2;stroke-dasharray:4 3"/>');});
  return o;}
/* 原子ごとに、まわりの電子(共有電子対は両方の原子に数える)を輪で囲み、個数を示す。sel: "c"=中心の原子, "h"=水素, "all"=すべて */
function efr(kind,cx,cy,s,t0,t1,sel){var M=EFM[kind],o="",COL="#D6336C",mx=0,my=0;
  function dist(a,b){return Math.sqrt((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1]));}
  var rings=M.a.map(function(at){var pts=[[at[0],at[1]]],n=0;
    M.sh.forEach(function(q){var ds=M.a.map(function(b,i){return [dist(q,b),i];}).sort(function(x,y){return x[0]-y[0];});
      if(M.a[ds[0][1]]===at||M.a[ds[1][1]]===at){pts.push([q[0],q[1]]);n+=2;}});
    M.lp.forEach(function(q){var ds=M.a.map(function(b){return dist(q,b);});
      if(M.a[ds.indexOf(Math.min.apply(null,ds))]===at){pts.push([q[0],q[1]]);n+=2;}});
    var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});
    return {at:at,n:n,x0:x0-13,x1:x1+13,y0:y0-14,y1:y1+13};});
  M.a.forEach(function(a){mx+=a[0];my+=a[1];});mx/=M.a.length;my/=M.a.length;
  var fnI=-1;var cI=-1,cd=1e9;if(M.a.length>=3)M.a.forEach(function(a,i){var dd=Math.sqrt((a[0]-mx)*(a[0]-mx)+(a[1]-my)*(a[1]-my));if(dd<cd){cd=dd;cI=i;}});
  M.a.forEach(function(a,i){if(fnI<0&&i!==cI)fnI=i;});
  rings.forEach(function(r,k){var h=r.at[2]==="H",ax=r.at[0]-mx,ay=r.at[1]-my,lx,ly,an="middle";
    var ce=(k===cI);if(sel==="1"&&(ce||k!==fnI))return;if(sel==="c"&&!ce)return;if((sel==="h"||sel==="n")&&ce)return;
    if(!ce){if(Math.abs(ax)>=Math.abs(ay)&&ax<0){lx=r.x0-3;ly=(r.y0+r.y1)/2+5;an="end";}else{lx=r.x1+3;ly=(r.y0+r.y1)/2+5;an="start";}}
    else if(r.x1-r.x0>90){lx=(r.x0+r.x1)/2;ly=r.y0-5;an="middle";}else{lx=r.x0-2;ly=r.y0-4;an="end";}
    var g='<rect x="'+(cx+r.x0*s).toFixed(1)+'" y="'+(cy+r.y0*s).toFixed(1)+'" width="'+((r.x1-r.x0)*s).toFixed(1)+'" height="'+((r.y1-r.y0)*s).toFixed(1)+'" rx="'+(16*s).toFixed(1)+'" style="fill:none;stroke:'+COL+';stroke-width:2.4;stroke-dasharray:2 5;stroke-linecap:round"/>'+
      '<text x="'+(cx+lx*s).toFixed(1)+'" y="'+(cy+ly*s).toFixed(1)+'" text-anchor="'+an+'" style="font:700 17px var(--sans);fill:'+COL+'">'+r.n+'個</text>';
    o+=G(t0,g);});
  return t1?ko(t1,o):o;}
var STF={H2:{a:[[-20,0,"H"],[20,0,"H"]],l:[[-11,0,11,0]]},
 H2O:{a:[[-34,0,"H"],[0,0,"O"],[34,0,"H"]],l:[[-24,0,-10,0],[10,0,24,0]]},
 NH3:{a:[[-34,0,"H"],[0,0,"N"],[34,0,"H"],[0,34,"H"]],l:[[-24,0,-10,0],[10,0,24,0],[0,12,0,23]]},
 CH4:{a:[[-34,0,"H"],[0,0,"C"],[34,0,"H"],[0,-34,"H"],[0,34,"H"]],l:[[-24,0,-10,0],[10,0,24,0],[0,-12,0,-23],[0,12,0,23]]},
 CO2:{a:[[-44,0,"O"],[0,0,"C"],[44,0,"O"]],l:[[-35,-3,-9,-3],[-35,3,-9,3],[9,-3,35,-3],[9,3,35,3]]},
 N2:{a:[[-26,0,"N"],[26,0,"N"]],l:[[-15,-5,15,-5],[-15,0,15,0],[-15,5,15,5]]}};
function stf(kind,cx,cy,s,d){var M=STF[kind],o="";
  M.a.forEach(function(q){o+=tt(cx+q[0]*s,cy+q[1]*s+8*s,q[2],d,22*s,"nm");});
  M.l.forEach(function(q){o+=G(d,'<line x1="'+(cx+q[0]*s).toFixed(1)+'" y1="'+(cy+q[1]*s).toFixed(1)+'" x2="'+(cx+q[2]*s).toFixed(1)+'" y2="'+(cy+q[3]*s).toFixed(1)+'" style="stroke:var(--ink);stroke-width:2.2;stroke-linecap:round"/>');});
  return o;}
function ball(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+c+';stroke:var(--ink);stroke-width:1.2"/>';}
function stick(x1,y1,x2,y2){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:#7C8B90;stroke-width:3"/>';}
function ballM(kind,cx,cy,s,d){var HC="#BDE3F5",o="",P=function(x,y){return [cx+x*s,cy+y*s];},q;
  function B(x,y,r,c){var p=P(x,y);return ball(p[0].toFixed(1),p[1].toFixed(1),(r*s).toFixed(1),c);}
  function S(x1,y1,x2,y2){var a=P(x1,y1),b=P(x2,y2);return stick(a[0].toFixed(1),a[1].toFixed(1),b[0].toFixed(1),b[1].toFixed(1));}
  if(kind==="H2")o=B(-7,0,7,HC)+B(7,0,7,HC);
  if(kind==="H2O")o=S(0,-6,-17,9)+S(0,-6,17,9)+B(0,-6,11,AC.O)+B(-17,9,7,HC)+B(17,9,7,HC);
  if(kind==="NH3")o=S(0,-6,-18,8)+S(0,-6,18,8)+B(0,-6,10,AC.N)+B(-18,8,7,HC)+B(18,8,7,HC)+S(0,-6,3,17)+B(3,17,7,HC);
  if(kind==="CH4")o=S(0,0,0,-22)+S(0,0,-21,9)+S(0,0,21,9)+S(0,0,3,21)+B(0,-22,7,HC)+B(-21,9,7,HC)+B(21,9,7,HC)+B(0,0,9,AC.C)+B(3,21,7,HC);
  if(kind==="CO2")o=B(0,0,10.5,AC.C)+B(-17,0,9.5,AC.O)+B(17,0,9.5,AC.O);
  if(kind==="N2")o=B(-9,0,9,AC.N)+B(9,0,9,AC.N);
  return G(d,o);}

/* 3D 球モデル(回転) */
if(typeof M3D==="undefined")var M3D=null;
function spin3d(t){
  var g=document.getElementById("m3d");if(!g||!M3D)return;
  var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var th=0.6+(rm?0:t*0.75),ph=0.38,ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph),out="";
  M3D.forEach(function(m){
    if(m.sw){th=0.45+m.sw*Math.sin(t*0.8);ct=Math.cos(th);st=Math.sin(th);}
    var P=m.atoms.map(function(a){
      var x=a[1]*ct+a[3]*st,z=-a[1]*st+a[3]*ct,y=a[2]*cp-z*sp,z2=a[2]*sp+z*cp,f=1+z2*0.1;
      return {k:a[0],x:m.cx+m.s*x,y:m.cy+m.s*y,z:z2,f:f,r:a[4]*f};
    }),it=[];
    m.bonds.forEach(function(b){var p=P[b[0]],q=P[b[1]],n=b[2]||1,w=(p.f+q.f)/2,dx=q.x-p.x,dy=q.y-p.y,L=Math.sqrt(dx*dx+dy*dy)||1,k,s="",off=(n>1?7:0)*w;
      for(k=0;k<n;k++){var o=(k-(n-1)/2)*off,ox=-dy/L*o,oy=dx/L*o,a1=(p.x+ox).toFixed(1),b1=(p.y+oy).toFixed(1),a2=(q.x+ox).toFixed(1),b2=(q.y+oy).toFixed(1),bw=n>1?4.6:9;
        s+='<line x1="'+a1+'" y1="'+b1+'" x2="'+a2+'" y2="'+b2+'" stroke="#6F7A80" stroke-width="'+(bw*w).toFixed(1)+'" stroke-linecap="round"/><line x1="'+a1+'" y1="'+b1+'" x2="'+a2+'" y2="'+b2+'" stroke="#E2E8EA" stroke-width="'+(bw*.4*w).toFixed(1)+'" stroke-linecap="round"/>';}
      it.push({z:(p.z+q.z)/2,s:s});});
    P.forEach(function(p){it.push({z:p.z,s:'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/><circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#kSph)"/>'});});
    it.sort(function(a,b){return a.z-b.z});
    it.forEach(function(e){out+=e.s;});
  });
  g.innerHTML=out;
}
/* ===== 第9回: 席(四角の破線の箱)と、お互いの空席を埋める共有 ===== */
var SETP={T:[[-4.5,-19],[4.5,-19]],B:[[-4.5,19],[4.5,19]],L:[[-19,-4.5],[-19,4.5]],R:[[19,-4.5],[19,4.5]]};
function seatP(S,i,ex){var p=SETP[S][i];return [p[0]+(S==="R"?ex:(S==="L"?-ex:0)),p[1]];}
function seatAtom(cx,cy,s,sym,sets,els,d,de){
  var ex=sym.length>1?9:0,c=ECOL[sym]||"#444",o=tt(cx,cy+8.5*s,sym,d,24*s,"nm");
  sets.split("").forEach(function(S){[0,1].forEach(function(i){var p=seatP(S,i,ex);
    o+=G(d,'<rect x="'+(cx+(p[0]-4.5)*s).toFixed(1)+'" y="'+(cy+(p[1]-4.5)*s).toFixed(1)+'" width="'+(9*s).toFixed(1)+'" height="'+(9*s).toFixed(1)+'" rx="'+(1.8*s).toFixed(1)+'" style="fill:none;stroke:#9AA8A6;stroke-width:'+Math.max(1.3,s*1.1).toFixed(1)+';stroke-dasharray:3.4 2.6"/>');});});
  els.split(" ").forEach(function(t,k){if(!t)return;var p=seatP(t.charAt(0),+t.charAt(1),ex);
    o+=edot((cx+p[0]*s).toFixed(1),(cy+p[1]*s).toFixed(1),de+k*.1,c,3.3*s);});
  return o;}
function m3dDefs(){return '<defs>'+[["H","#ffffff","#aeb4b8"],["C","#8a9096","#2f3338"],["N","#7fa6f0","#2a4fa8"],["O","#f08a80","#b4291f"],["Cl","#8fe3a0","#1f7a3a"]].map(function(g){return '<radialGradient id="g'+g[0]+'" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="'+g[1]+'"/><stop offset="1" stop-color="'+g[2]+'"/></radialGradient>';}).join("")+'</defs>';}
var T3=1/Math.sqrt(3);
var M9={
 H2O:{c:"O",ce:"T0 T1 B0 B1 L0 R0",lg:[["H","L"],["H","R"]],s:1.8,tx:272,
  nm:"水 H₂O",cn:"酸素原子",ln:"水素原子",cE:"電子が6個で、空いている席が2つ",lE:"電子が1個で、空いている席が1つ",np:2,sh:2,
  lpc:"酸素原子に非共有電子対が2組できました。",
  mdl:{c:["O",0,-.2,0,30],a:[["H",.79,.412,0,19],["H",-.79,.412,0,19]],sc:96},form:"折れ線形"},
 NH3:{c:"N",ce:"T0 T1 L0 R0 B0",lg:[["H","L"],["H","R"],["H","B"]],s:1.6,tx:318,
  nm:"アンモニア NH₃",cn:"窒素原子",ln:"水素原子",cE:"電子が5個で、空いている席が3つ",lE:"電子が1個で、空いている席が1つ",np:1,sh:3,
  lpc:"窒素原子に非共有電子対が1組できました。",
  mdl:{c:["N",0,-.2,0,30],a:[["H",.928,.373,0,19],["H",.928*Math.cos(2.094),.373,.928*Math.sin(2.094),19],["H",.928*Math.cos(4.189),.373,.928*Math.sin(4.189),19]],sc:92},form:"三角錐形"},
 CH4:{c:"C",ce:"T0 B0 L0 R0",lg:[["H","T"],["H","L"],["H","R"],["H","B"]],s:1.6,tx:322,
  nm:"メタン CH₄",cn:"炭素原子",ln:"水素原子",cE:"電子が4個で、空いている席が4つ",lE:"電子が1個で、空いている席が1つ",np:0,sh:4,
  lpc:"メタンには非共有電子対がありません。",
  mdl:{c:["C",0,0,0,28],a:[["H",T3,T3,T3,18],["H",T3,-T3,-T3,18],["H",-T3,T3,-T3,18],["H",-T3,-T3,T3,18]],sc:82},form:"正四面体形"},
 CCl4:{c:"C",ce:"T0 B0 L0 R0",lg:[["Cl","T"],["Cl","L"],["Cl","R"],["Cl","B"]],s:1.45,tx:314,
  nm:"四塩化炭素 CCl₄",cn:"炭素原子",ln:"塩素原子",cE:"電子が4個で、空いている席が4つ",lE:"電子が7個で、空いている席が1つ",np:12,sh:4,
  lpc:"塩素原子1個につき非共有電子対が3組で、全部で12組できました。",
  mdl:{c:["C",0,0,0,22],a:[["Cl",1.5*T3,1.5*T3,1.5*T3,26],["Cl",1.5*T3,-1.5*T3,-1.5*T3,26],["Cl",-1.5*T3,1.5*T3,-1.5*T3,26],["Cl",-1.5*T3,-1.5*T3,1.5*T3,26]],sc:58},form:"正四面体形"}
};
function MK9(k){var M=M9[k],s=M.s,X1=200,X2=600,Yc=170,OP={L:"R",R:"L",T:"B",B:"T"},ex=function(sym){return sym.length>1?9:0;};
  var caps=[
   [0,M.nm+" です。破線の四角は、電子が入る席です。"+M.cn+"は"+M.cE+"。"+M.ln+"は"+M.lE+"。"],
   [10,"原子が近づいて、お互いの空いている席を、相手の電子で埋めます。電子を共有するのです。"],
   [17,"できた共有電子対は"+M.sh+"組です。"],
   [22,"できた電子式を、原子ごとに見てみましょう。"+M.cn+"で見ると、まわりの電子は8個ですよね。"],
   [27,(k==="CCl4"?"塩素原子で見ても、8個です。どれも安定です。":"水素原子で見ると、まわりの電子は2個です。どちらも安定です。")],
   [31.5,"残った、対になっている電子は非共有電子対です。"+M.lpc],
   [37.5,"左の図を、実際の分子模型にしてみます。"+M.form+"で、結合の棒が、共有電子対1組を表す価標です。"]];
  return {d:48,caps:caps,svg:function(){
    var o="",top="",mv=32*s,i;
    top+=seatAtom(X1,Yc,s,M.c,"TBLR",M.ce,.4,.8);
    M.lg.forEach(function(L,j){var sym=L[0],S=L[1],e=ex(sym),dd=(38+e)*s,fx=X1,fy=Yc,mx=0,my=0,sets,els;
      if(S==="L"){fx=X1-dd-mv;mx=mv;}else if(S==="R"){fx=X1+dd+mv;mx=-mv;}else if(S==="T"){fy=Yc-dd-mv;my=mv;}else{fy=Yc+dd+mv;my=-mv;}
      var F=OP[S];
      if(sym==="H"){sets=F;els=F+"1";}else{sets="TBLR";els=F+"1";"TBLR".split("").forEach(function(Q){if(Q!==F)els+=" "+Q+"0 "+Q+"1";});}
      top+='<g class="trv" style="--d:11s;--dur:3.2s;--mx:'+mx.toFixed(1)+'px;--my:'+my.toFixed(1)+'px">'+seatAtom(fx,fy,s,sym,sets,els,.4,.9+j*.15)+'</g>';});
    o+=ko(37.5,top);
    o+=arr1(344,Yc,396,17)+efm(k,X2,Yc,s,{a:17.5,s:18.5,h:19,l:19.5,L:31.5});
    o+=efr(k,X2,Yc,s,22.5,27,"c")+(k==="CCl4"?efr(k,X2,Yc,s,27.5,31,"1"):efr(k,X2,Yc,s,27.5,31,"h"));
    o+=tt(X2,M.tx,"共有 "+M.sh+"組 ・ 非共有 "+M.np+"組",32,15,"cl");
    /* 分子模型(回転) */
    var m=M.mdl,atoms=[[m.c[0],m.c[1],m.c[2],m.c[3],m.c[4]]].concat(M.mdl.a),bonds=[];for(i=1;i<atoms.length;i++)bonds.push([0,i]);
    M3D=[{cx:X1,cy:Yc,s:m.sc,atoms:atoms,bonds:bonds}];
    o+=m3dDefs()+'<g class="fadein" style="--d:37.5s"><g id="m3d"></g></g>'+G(38.5,'<rect x="'+(X1-70)+'" y="296" width="140" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(X1,317,"棒 = 価標",38.8,16,"hv");
    return o;}};}
var L9=[
{d:6,caps:[[0,"第9回は原子どうしが電子を共有してできる、共有結合を学びます。"]],svg:title1("共有結合・電子式・構造式・配位結合")},
/* 1 共有結合のでき方(なぜ共有するのか → どうやって) */
{d:94,caps:[[0,"第8回のイオン結合ではナトリウムが電子を放し、塩素が電子を受け取りました。電子を放しやすい金属と受け取りやすい非金属の組み合わせです。"],[13,"では、水素原子どうしはどうでしょう。水素原子の電子はK殻に1個です。このように対になっていない電子を不対電子といいます。K殻は2個で満員なのでどちらも電子があと1個ほしい原子です。どちらも電子を放さないので電子は移りません。"],[33,"そこで、電子を1個ずつ出し合い、2個の電子を2つの原子でいっしょに使います。そうすれば、どちらもK殻が満員になります。"],[43,"2つの水素原子を近づけていきます。K殻が重なり、それぞれの電子は両方の原子核に引かれるようになります。"],[55,"不対電子を1個ずつ出し合い、2個の電子を2つの原子で共有します。"],[64,"共有された、電子の対を共有電子対といいます。"],[72,"水素原子はそれぞれ、K殻に電子が2個ある状態になり、ヘリウムと同じ安定な電子配置になります。"],[83,"このように不対電子を出し合い、共有電子対をつくってできる結合を共有結合といいます。非金属元素の原子どうしでできます。"]],
 svg:function(){var o="",cx=[130,360];
  /* A: イオン結合のおさらい(Na→Cl) */
  var A=bohr(110,176,11,14,.6,{sh:[2,8],base:10,er:3,nr:5})+G(.6,'<circle class="shell" style="stroke-dasharray:none;stroke-width:1.1" cx="110" cy="176" r="38"/>')+bohr(300,176,17,14,.6,{sh:[2,8,7],base:10,er:3,nr:5,hl:true});
  A+=edot(148,176,.7,"var(--flame)",3.8);
  A+=tt(110,236,"Na",.8,20,"nm")+tt(300,236,"Cl",.8,20,"nm")+tt(110,262,"電子を放す",1,15,"hv")+tt(300,262,"電子を受け取る",1,15,"hv");
  A+=G(5,cardR(450,60,324,90,5)+tt(612,96,"イオン結合",5.3,22,"hv")+tt(612,126,"放す側 + 受け取る側",5.6,16,"cl"));
  o+=ko(13,A);
  o+=ko(13,trvg(5.5,5,115,-8.5,edot(148,176,5.5,"var(--flame)",3.8)));
  /* B: 水素原子どうし */
  function at(x,dir){return G(12.5,'<circle cx="'+x+'" cy="170" r="50" style="fill:none;stroke:#7C8B90;stroke-width:1.6"/>')+nuc(x,170,10,"+",12.6)+ko(55,edot(x+dir*50,170,12.8,ECOL.H,6.5))+tt(x,248,"H",12.6,22,"nm");}
  o+=G(12.5,'<g class="trv" style="--d:43s;--dur:8s;--mx:85px;--my:0px">'+at(cx[0],1)+'</g>');
  o+=G(12.5,'<g class="trv" style="--d:43s;--dur:8s;--mx:-75px;--my:0px">'+at(cx[1],-1)+'</g>');
  o+=ko(24,G(14,line1(245,104,182,160,14,"var(--muted)",1.4)+line1(245,104,308,160,14,"var(--muted)",1.4)+tt(245,94,"不対電子",14.2,17,"hv")));
  /* あと1個ほしい */
  o+=ko(43,G(18,'<circle cx="80" cy="170" r="6.5" style="fill:none;stroke:'+ECOL.H+';stroke-width:2;stroke-dasharray:3 3"/><circle cx="410" cy="170" r="6.5" style="fill:none;stroke:'+ECOL.H+';stroke-width:2;stroke-dasharray:3 3"/>')+tt(80,142,"あと1個",18.2,14,"hv")+tt(410,142,"あと1個",18.2,14,"hv"));
  /* どちらも放さない */
  o+=ko(33,G(24,'<path d="M232 158 L258 182 M258 158 L232 182" style="stroke:#C8203F;stroke-width:4.5;stroke-linecap:round"/>')+tt(245,208,"どちらも 放さない",24.3,15,"hv")+tt(245,130,"電子は 移らない",24.3,15,"cl"));
  /* 出し合う */
  o+=ko(43,G(33,pull(190,160,238,160,3,33,"#1E9E5A")+pull(300,180,252,180,3,33.4,"#1E9E5A")+tt(245,136,"電子を 出し合う",33.4,16,"hv")));
  /* 共有電子対 */
  o+=G(56,'<ellipse cx="250" cy="170" rx="17" ry="27" style="fill:rgba(30,158,90,.16);stroke:#1E9E5A;stroke-width:2.6"/>')+pairD(250,170,"v",ECOL.H,ECOL.H,55.5,1.7);
  o+=tt(250,298,"共有電子対",64.4,17,"hv")+G(64,line1(250,290,250,204,64,"#1E9E5A",1.8));
  o+=tt(215,276,"K殻 2個",73,14,"cl")+tt(285,276,"K殻 2個",73.3,14,"cl");
  o+=cardR(450,40,324,58,14.5)+tt(612,66,"不対電子",14.8,19,"hv")+tt(612,88,"対になっていない電子",15.2,14,"cl");
  o+=cardR(450,106,324,58,64)+tt(612,132,"共有電子対",64.4,19,"hv")+tt(612,154,"共有された電子の対",64.8,14,"cl");
  o+=bohr(490,214,2,0,72,{base:26,nr:5,er:4})+tt(490,262,"He",72,17,"nm")+tt(640,208,"K殻 2個 = He と同じ",72.4,17,"hv")+tt(640,234,"安定な電子配置",73,15,"cl");
  o+=G(83,'<rect x="450" y="268" width="324" height="40" rx="20" style="fill:var(--accent);opacity:.16"/>')+tt(612,297,"共有結合 = 非金属どうし",83.4,20,"hv");
  return o;}},
/* 2 電子式 */
{d:62,caps:[[0,"原子の最外殻電子を点で表した式を電子式といいます。"],[6,"酸素原子で書いてみましょう。酸素は最外殻電子が6個です。元素記号のまわりには、電子が入る席があります。破線の四角の箱で、2席ずつのセットが、上下左右に4組です。"],[17,"はじめの4個は、4組のセットに1個ずつ入れます。5個目と6個目は、すでに電子がいるセットの、空いている席に入れて対にします。"],[27,"対になっている電子を非共有電子対といいます。対になっていない電子が不対電子です。酸素原子には非共有電子対が2組、不対電子が2個あります。"],[41,"ほかの元素も同じように書けます。不対電子の数がほかの原子と結びつく、手の数になります。"]],
 svg:function(){var o="",s=2.8,X=170,Y=182,i;
  var T=[8.4,10.4,12.4,14.4,18,20];
  o+=ko(41,edN(X,Y,s,"O",6,T,6));
  o+=ko(41,G(28,'<rect x="'+(X-9*s-6)+'" y="'+(Y-19*s-4.5*s-6)+'" width="'+(18*s+12)+'" height="'+(9*s+12)+'" rx="9" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/><rect x="'+(X+19*s-4.5*s-6)+'" y="'+(Y-9*s-6)+'" width="'+(9*s+12)+'" height="'+(18*s+12)+'" rx="9" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/><circle cx="'+(X+4.5*s)+'" cy="'+(Y+19*s)+'" r="12" style="fill:none;stroke:#1E9E5A;stroke-width:3"/><circle cx="'+(X-19*s)+'" cy="'+(Y+4.5*s)+'" r="12" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>'));
  o+=ko(41,G(28,'<rect x="316" y="108" width="48" height="24" rx="8" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/><circle cx="340" cy="200" r="12" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>')+tt(370,127,"非共有電子対(2組)",28.4,19,"hv","start")+tt(370,207,"不対電子(2個)",29.4,19,"hv","start"));
  /* 他の元素 */
  var EL=[["H",1],["C",4],["N",5],["O",6],["F",7],["Ne",8]],un=[1,4,3,2,1,0];
  EL.forEach(function(e,k){var x=360+(k%3)*140,y=50+Math.floor(k/3)*128,tm=[],j;for(j=0;j<e[1];j++)tm.push(42+k*.6+j*.25);
    o+=cardR(x-60,y,128,114,41.5+k*.4)+edN(x+4,y+48,1.4,e[0],e[1],tm,42+k*.6)+tt(x+4,y+100,"不対電子 "+un[k]+"個",44+k*.4,14,"cl");});
  return o;}},
/* 3-6 分子のでき方(席を埋め合う → 電子式 → 分子模型) */
MK9('H2O'),MK9('NH3'),MK9('CH4'),MK9('CCl4'),
/* 4 二重結合・三重結合 */
{d:64,caps:[[0,"二酸化炭素 CO₂ では炭素原子の不対電子が4個、酸素原子の不対電子が2個ずつです。"],[10,"炭素原子と酸素原子の間で共有電子対が2組できます。このように2組の共有電子対による結合を、二重結合といいます。"],[17,"炭素原子で見ると、まわりの電子は8個ですよね。"],[21.5,"酸素原子で見ても、8個です。どちらも安定です。"],[26,"窒素分子 N₂ では窒素原子の不対電子は、3個ずつ。共有電子対が3組できます。3組の共有電子対による結合を三重結合といいます。"],[42,"窒素原子で見ると、まわりの電子は8個ですよね。どちらの原子も安定な電子配置です。"],[50,"共有電子対が1組なら単結合、2組なら二重結合、3組なら三重結合です。"],[55.5,"実際の分子模型では、二重結合は棒が2本、三重結合は棒が3本です。"]],
 svg:function(){var o="",Yb=104,Ya=212;
  /* CO2 */
  o+=ko(55.5,G(.4,edA(100,Yb,1,"O","T B R!",.5)+edA(225,Yb,1,"C","L! R!",.5)+edA(350,Yb,1,"O","T B L!",.5)));
  o+=ko(55.5,arrD(225,140,172,6))+efm("CO2",225,Ya,1.15,{a:7,s:9.5,h:10,l:14,L:14.5});
  o+=tt(225,296,"共有電子対 2組 = 二重結合",16,16,"hv")+efr("CO2",225,Ya,1.15,17.5,22,"c")+efr("CO2",225,Ya,1.15,22.5,0,"n");
  /* N2 */
  o+=ko(55.5,G(26,edA(545,Yb,1,"N","L t b r",26.5)+edA(655,Yb,1,"N","R t b l",26.5)));
  o+=ko(55.5,arrD(600,140,172,31))+efm("N2",600,Ya,1.3,{a:32,s:34,h:34.5,l:38,L:38.5});
  o+=ringc(600-41.6,Ya,36,43,"#2E9E6B")+ringc(600+41.6,Ya,36,43.5,"#2E9E6B");
  o+=tt(600,296,"共有電子対 3組 = 三重結合",44,16,"hv")+efr("N2",600,Ya,1.3,43.5,0,"all");
  o+=G(50,'<rect x="150" y="30" width="500" height="34" rx="17" style="fill:var(--accent);opacity:.14"/>')+tt(400,54,"1組 = 単結合  /  2組 = 二重結合  /  3組 = 三重結合",50.4,17,"hv");
  M3D=[{cx:225,cy:Yb,s:46,atoms:[["C",0,0,0,19],["O",-1.3,0,0,18],["O",1.3,0,0,18]],bonds:[[0,1,2],[0,2,2]],sw:.55},{cx:600,cy:Yb,s:64,atoms:[["N",-.52,0,0,17],["N",.52,0,0,17]],bonds:[[0,1,3]],sw:.55}];
  o+=m3dDefs()+'<g class="fadein" style="--d:55s"><g id="m3d"></g></g>'+tt(225,156,"二重結合 = 棒2本",56,15,"hv")+tt(600,156,"三重結合 = 棒3本",56.4,15,"hv");
  return o;}},
/* 5 分子式・電子式・構造式・形 */
{d:66,caps:[[0,"分子を表す、いろいろな式を整理しましょう。まず、分子式です。原子の種類と数を元素記号で表します。"],[10,"つぎに、電子式です。共有電子対も非共有電子対もすべて点で表します。"],[21,"電子式の共有電子対1組を1本の線で表した式を、構造式といいます。この線を価標といいます。二重結合は2本、三重結合は3本です。"],[37,"構造式では非共有電子対はふつう書きません。"],[43,"分子の形も見てみましょう。水は折れ線形、アンモニアは三角錐形、メタンは正四面体形、二酸化炭素と窒素は直線形です。"]],
 svg:function(){var o="",K=["H2","H2O","NH3","CH4","CO2","N2"],F=["H₂","H₂O","NH₃","CH₄","CO₂","N₂"],NM=["直線形","折れ線形","三角錐形","正四面体形","直線形","直線形"],AN=["","104.5°","107°","109.5°","180°",""],i;
  function X(k){return 139+k*118;}
  for(i=1;i<6;i++)o+=line1(80+118*i,44,80+118*i,290,.3,"var(--line)",1);
  o+=line1(14,76,790,76,.3,"var(--line)",1)+line1(14,166,790,166,.3,"var(--line)",1)+line1(14,236,790,236,.3,"var(--line)",1);
  o+=tt(40,66,"分子式",.5,15,"th")+tt(40,126,"電子式",10.4,15,"th")+tt(40,206,"構造式",21.4,15,"th")+tt(40,264,"形",43.4,15,"th");
  K.forEach(function(k,j){
    o+=tt(X(j),64,F[j],.6+j*.5,26,"nm");
    o+=efm(k,X(j),122,.7,{a:10.5+j*.7,s:11+j*.7,l:11.5+j*.7});
    o+=stf(k,X(j),200,.72,21.5+j*.6);
    o+=ballM(k,X(j),260,.95,43.5+j*.9)+tt(X(j),302,NM[j]+(AN[j]?" "+AN[j]:""),44+j*.9,13,"cl");
  });
  return o;}},
/* 6 配位結合 */
{d:54,caps:[[0,"アンモニア NH₃ の窒素原子には、非共有電子対が1組あります。ここへ電子をもたない、水素イオン H⁺ が近づきます。"],[12,"窒素原子の非共有電子対が水素イオンとの間で、共有されます。"],[18,"このように一方の原子の非共有電子対を、もう一方の原子と共有してできる結合を、配位結合といいます。アンモニウムイオン NH₄⁺ ができました。"],[34,"水 H₂O も非共有電子対をもっています。水素イオンと配位結合して、オキソニウムイオン H₃O⁺ ができます。"],[45,"できてしまうと配位結合もほかの共有結合と、区別できません。"]],
 svg:function(){var o="";
  function panel(cx,kind,t,hy,lp,pos){var cy=214,top=cy-46,s="";
    s+=efm(kind,cx,cy,1,{a:t+.3,s:t+.6,l:t+.9});
    s+=ko(t+12,G(t+3,'<ellipse cx="'+cx+'" cy="'+(cy-19)+'" rx="12" ry="8" style="fill:none;stroke:#E8742A;stroke-width:2.2;stroke-dasharray:4 3"/>'));
    s+=ko(t+12,G(t+3,tt(cx+66,cy-34,"非共有電子対",t+3.2,14,"hv","start")+line1(cx+62,cy-31,cx+14,cy-21,t+3.2,"var(--muted)",1.3)));
    s+=ko(t+17,G(t+6,'<g class="trv" style="--d:'+(t+11)+'s;--dur:5s;--mx:0px;--my:'+(top-80)+'px"><circle cx="'+cx+'" cy="80" r="14" style="fill:#FFE9C7;stroke:var(--ink);stroke-width:1.6"/><text x="'+cx+'" y="86" text-anchor="middle" style="font:700 15px var(--sans);fill:var(--ink)">H⁺</text></g>'));
    s+=ko(t+11,tt(cx+30,84,"電子なし",t+6.4,14,"cl","start"));
    s+=G(t+17,tt(cx,top+8,"H",t+17,24,"nm"));
    s+=ko(t+17,pairD(cx,cy-19,"h",ECOL[lp],ECOL[lp],t,1));
    s+=pairD(cx,cy-23,"h",ECOL[lp],ECOL[lp],t+17,1)+G(t+17,'<rect x="'+(cx-15)+'" y="'+(cy-37)+'" width="30" height="18" rx="8" style="fill:rgba(30,158,90,.14);stroke:#1E9E5A;stroke-width:2.4"/>');
    s+=tt(cx-88,top+8,"配位結合",t+18,16,"hv","end");
    s+=G(t+21,'<path d="M'+(cx-72)+' '+(top-14)+' L'+(cx-80)+' '+(top-14)+' L'+(cx-80)+' '+(cy+68)+' L'+(cx-72)+' '+(cy+68)+'" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><path d="M'+(cx+72)+' '+(top-14)+' L'+(cx+80)+' '+(top-14)+' L'+(cx+80)+' '+(cy+68)+' L'+(cx+72)+' '+(cy+68)+'" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>')+tt(cx+96,top-6,"+",t+21.3,26,"hv");
    s+=tt(cx,304,pos,t+22,18,"hv");return s;}
  o+=panel(190,"NH3",.2,0,"N","NH₃ + H⁺ → NH₄⁺");
  o+=panel(590,"H2O",33.2,0,"O","H₂O + H⁺ → H₃O⁺");
  return o;}},
{d:40,caps:[[0,"第9回のまとめです。"],[4,"原子どうしが不対電子を出し合い、共有電子対をつくる結合を共有結合といいます。"],[13,"共有電子対1組は構造式では価標1本です。1組なら単結合、2組なら二重結合、3組なら三重結合です。"],[25,"一方の原子の非共有電子対を共有してできる結合を配位結合といいます。"],[34,"次回は分子の極性を学びます。"]],
 svg:function(){var R=[["共有結合と分子","非金属どうしが電子を共有 → できた粒子が分子",4],["単結合・二重・三重","共有電子対 1組・2組・3組 = 価標 1本・2本・3本",13],["電子式・構造式","非共有電子対は構造式では省略する",19],["配位結合","一方の非共有電子対を共有  NH₄⁺ ・ H₃O⁺",25]],o="";
  R.forEach(function(r,i){var y=44+i*68;o+=cardR(30,y,740,58,r[2])+tt(54,y+37,r[0],r[2]+.2,21,"nm","start")+tt(280,y+37,r[1],r[2]+.5,17,"cl","start");});
  return o;}}
];
addHd2(L9,1,[[0,999,"共有結合"]]);
addHd2(L9,2,[[0,999,"電子式"]]);
addHd2(L9,3,[[0,999,"分子の電子式"]]);addHd2(L9,4,[[0,999,"分子の電子式"]]);addHd2(L9,5,[[0,999,"分子の電子式"]]);addHd2(L9,6,[[0,999,"分子の電子式"]]);
addHd2(L9,7,[[0,999,"二重結合・三重結合"]]);
addHd2(L9,8,[[0,999,"分子の表し方"]]);
addHd2(L9,9,[[0,999,"配位結合"]]);
addHd2(L9,10,[[0,999,"まとめ"]]);

/* 共有結合と分子(非金属どうし・分子の定義) */
(function(){
 var sc={d:46,caps:[[0,"共有結合は非金属元素の原子どうしで、できる結合です。金属と非金属の間でできる、イオン結合とはちがいます。"],[11,"たとえば、水素と酸素、炭素と酸素の組み合わせです。周期表の右上にある、非金属元素どうしです。"],[21,"共有結合で結びついてできた、粒子を分子といいます。水素 H₂、水 H₂O、二酸化炭素 CO₂ はどれも分子です。"],[34,"金属元素を含む、塩化ナトリウムや、酸化マグネシウムはイオン結合でできていて、分子ではありません。組成式で表します。"]],
  svg:function(){var o="",EL=[["H",0,0],["He",0,7],["Li",1,0],["Be",1,1],["B",1,2],["C",1,3],["N",1,4],["O",1,5],["F",1,6],["Ne",1,7],["Na",2,0],["Mg",2,1],["Al",2,2],["Si",2,3],["P",2,4],["S",2,5],["Cl",2,6],["Ar",2,7]],GR=["1","2","13","14","15","16","17","18"];
   var MET={Li:1,Be:1,Na:1,Mg:1,Al:1},NOB={He:1,Ne:1,Ar:1};
   function X(c){return 24+c*50;}function Y(r){return 62+r*40;}
   GR.forEach(function(g,k){o+=tt(X(k)+23,52,g,.4,13,"th");});
   EL.forEach(function(e,k){var fill=MET[e[0]]?"#FBF0CF":(NOB[e[0]]?"#EEF0F1":"#DFF3E4");
     o+=G(.5+k*.04,'<rect x="'+X(e[2])+'" y="'+Y(e[1])+'" width="46" height="34" rx="6" style="fill:'+fill+';stroke:var(--line);stroke-width:1.4"/>')+tt(X(e[2])+23,Y(e[1])+24,e[0],.5+k*.04,17,"nm");});
   o+=G(.6,'<rect x="24" y="186" width="14" height="14" rx="3" style="fill:#FBF0CF;stroke:var(--line)"/><rect x="100" y="186" width="14" height="14" rx="3" style="fill:#DFF3E4;stroke:var(--line)"/>')+tt(44,198,"金属",.6,13,"cl","start")+tt(120,198,"非金属",.6,13,"cl","start");
   o+=G(1,'<rect x="24" y="214" width="400" height="44" rx="22" style="fill:var(--accent);opacity:.18"/>')+tt(224,244,"共有結合 = 非金属 + 非金属",1.4,22,"hv");
   o+=G(6,'<rect x="24" y="264" width="400" height="36" rx="18" style="fill:#EEF0F1"/>')+tt(224,290,"(イオン結合 = 金属 + 非金属)",6.4,17,"cl");
   [[0,0],[1,5],[1,3]].forEach(function(q,i){o+=G(11+i*.7,'<rect x="'+(X(q[1])-2)+'" y="'+(Y(q[0])-2)+'" width="50" height="38" rx="8" style="fill:none;stroke:#C8203F;stroke-width:3"/>');});
   o+=cardR(450,44,326,170,21)+G(21.2,'<rect x="506" y="54" width="214" height="30" rx="15" style="fill:var(--accent);opacity:.2"/>')+tt(613,76,"分子 = 共有結合でできた粒子",21.4,16,"hv");
   o+=mol("H2",510,140,2,22)+mol("H2O",613,140,2.1,22.6)+mol("CO2",716,140,1.6,23.2)+tt(510,196,"H₂",22.4,18,"nm")+tt(613,196,"H₂O",23,18,"nm")+tt(716,196,"CO₂",23.6,18,"nm");
   o+=cardR(450,226,326,72,34)+tt(613,254,"NaCl ・ MgO など",34.4,18,"nm")+tt(613,282,"→ 分子ではない(組成式で表す)",34.8,15,"hv");
   return o;}};
 L9.splice(2,0,sc);addHd2(L9,2,[[0,11,"非金属どうし"],[11,21,"例"],[21,34,"分子"],[34,46,"イオン結合の物質"]]);})();
/* ========== 問いかけ(各回に1つ) ========== */
/* 第4回 */
askAdd(L4,ask({ans:"上がらない",q:"氷と水が混ざった状態で加熱し続けます。|氷が残っているあいだ、温度は上がるでしょうか。",cap:"氷と水が混ざった状態で加熱し続けます。氷が残っているあいだ、温度は上がるでしょうか。",
 ac:"答えは上がりません。氷がとけきるまで温度は0℃のまま、一定です。加えた熱は分子間の引力を切るために使われるからです。",
 figQ:function(){var s=bkr(90,150,230,130,.6)+G(.6,'<rect x="91" y="176" width="228" height="103" style="fill:#CFE6F5"/>');
  [[118,160],[188,166],[246,158]].forEach(function(p,i){s+=G(.8+i*.2,'<rect x="'+p[0]+'" y="'+p[1]+'" width="42" height="38" rx="6" style="fill:#EEF6FB;stroke:#3F7FD0;stroke-width:2"/>');});
  s+=tt(205,134,"氷 + 水",.8,17,"nm")+flameIc(170,300,.7,"#F0A040",1,1)+flameIc(240,300,.7,"#F0A040",1.2,1);
  s+=G(.8,'<rect x="352" y="150" width="14" height="116" rx="7" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><rect x="355" y="236" width="8" height="28" rx="4" style="fill:#C8203F"/>')+tt(359,290,"0℃",.9,17,"hv");return s;},
 figA:function(r){var s=G(r,'<line x1="470" y1="170" x2="470" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="470" y1="290" x2="760" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><path d="M480 274 L530 250" style="stroke:var(--ink);stroke-width:4;fill:none"/><path d="M650 250 L720 196" style="stroke:var(--ink);stroke-width:4;fill:none"/>')+tt(500,162,"温度",r,14,"mut")+tt(740,310,"時間",r,14,"mut");
  s+=G(r+1,'<path d="M530 250 L650 250" style="stroke:#2E9E6B;stroke-width:8;fill:none;stroke-linecap:round"/>')+tt(590,236,"0℃ のまま 一定",r+1.4,17,"hv")+tt(590,272,"熱 → 引力を切る",r+3,15,"cl");
  s+=tt(608,184,"",r,1,"cl");return s;}}),-1);
/* 第5回 */
(function(){function nucl(cx,cy,d){var s="",i,a,rr;for(i=0;i<14;i++){a=i*2.4;rr=10*Math.sqrt(i+.4);s+=ptS((cx+rr*Math.cos(a)).toFixed(1),(cy+rr*Math.sin(a)).toFixed(1),i<6?1:0,d,12);}return s;}
 askAdd(L5,ask({ans:"質量数14・電子6個",q:"陽子が6個、中性子が8個の原子があります。|質量数はいくつでしょう。また、中性のとき、電子は何個でしょう。",cap:"陽子が6個、中性子が8個の原子があります。質量数はいくつでしょう。また、この原子が中性のとき、電子は何個でしょう。",
 ac:"答えは質量数が14、電子が6個です。質量数は陽子と中性子の数の和です。中性の原子では電子の数は陽子の数に等しくなります。電子は、内側のK殻に2個、外側のL殻に4個入ります。",
 figQ:function(){return nucl(230,200,.6)+tt(230,298,"陽子 6個 ・ 中性子 8個",.8,16,"nm");},
 figA:function(r){var s="",cx=230,cy=200,pl=function(Rr,n,off,d0){var t="",i;for(i=0;i<n;i++){var a=(off+360*i/n)*Math.PI/180;t+=edot((cx+Rr*Math.cos(a)).toFixed(1),(cy+Rr*Math.sin(a)).toFixed(1),d0+i*.15,"var(--accent)",6);}return t;};
  s+=G(r,'<circle cx="230" cy="200" r="60" style="fill:none;stroke:#7C8B90;stroke-width:1.4"/>')+pl(60,2,-45,r+.4)+G(r+1.2,'<circle cx="230" cy="200" r="90" style="fill:none;stroke:#7C8B90;stroke-width:1.4"/>')+pl(90,4,45,r+1.6);
  s+=tt(230,131,"K殻",r+.4,14,"cl")+tt(238+90,204,"L殻",r+1.6,14,"cl","start");
  return s+tt(608,170,"質量数 = 6 + 8 = 14",r+.6,20,"hv")+tt(608,206,"電子 = 陽子 = 6個",r+2,20,"hv")+tt(608,232,"(原子は電気的に中性)",r+3,15,"cl")+tt(608,268,"K殻 2個 ・ L殻 4個",r+4.2,19,"nm")+tt(608,300,"= 炭素14",r+5.4,18,"nm");}}),-1);})();
/* 第6回 */
askAdd(L6,ask({ans:"2個放出・Ne と同じ",q:"マグネシウム Mg(原子番号12)が、安定な陽イオンになります。|電子を何個放出して、どの貴ガスと同じ電子配置になるでしょう。",cap:"マグネシウム、原子番号12が安定な陽イオンになります。電子を何個放出して、どの貴ガスと同じ電子配置になるでしょう。",
 ac:"答えは電子を2個放出して、ネオンと同じ電子配置になります。Mg は最外殻の電子2個を放して、K殻2個、L殻8個のMg²⁺ になります。",
 figQ:function(r){return ko(r,ec(230,200,12,18,20,.6,{hl:true,er:3.8})+tt(230,286,"Mg(K2 L8 M2)",.8,17,"nm"));},
 figA:function(r){return ec(230,200,12,18,20,r,{sh:[2,8],er:3.8})+tt(230,286,"Mg²⁺(K2 L8)",r+.2,17,"nm")+ko(r+4.5,G(r,'<g class="trv" style="--d:'+r+'s;--dur:4s;--mx:-80px;--my:-34px"><circle cx="230" cy="144" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g><g class="trv" style="--d:'+r+'s;--dur:4s;--mx:-80px;--my:34px"><circle cx="230" cy="256" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>'))+tt(608,184,"電子 2個 を放出",r+.4,20,"hv")+tt(608,220,"Mg → Mg²⁺ + 2e⁻",r+1.6,19,"nm")+tt(608,256,"K2 L8 = Ne と同じ",r+3,20,"hv");}}),-1);
/* 第7回: 確認問題 → 問いかけ(考える時間つき) */
(function(){var Q=[["問いかけ ①","第3周期(貴ガスを除く)で原子半径が最大の元素は?","Na",0,9,17],["問いかけ ②","第2周期で第一イオン化エネルギーが最小の元素は?","Li",25,32,40],["問いかけ ③","電気陰性度が最大の元素は?","F(4.0)",48,53,61],["問いかけ ④","ハロゲンの価電子の数とできやすい陰イオンの価数は?","7個・1価",66,73,81]];
 var sc={d:90,caps:[[0,"問いかけです。第1問。第3周期で貴ガスをのぞいて、原子半径が最も大きい元素はどれでしょう。"],[9,"少し考えてみましょう。"],[17,"答えはナトリウムです。同じ周期では左ほど原子半径が大きくなります。"],[25,"第2問。第2周期で第一イオン化エネルギーが最も小さい元素は、どれでしょう。"],[32,"少し考えてみましょう。"],[40,"答えはリチウムです。アルカリ金属で陽イオンになりやすい元素です。"],[48,"第3問。電気陰性度が最も大きい元素はどれでしょう。"],[53,"少し考えてみましょう。"],[61,"答えはフッ素で値は4.0です。"],[66,"第4問。ハロゲンの価電子の数とできやすい陰イオンの価数は、それぞれいくつでしょう。"],[73,"少し考えてみましょう。"],[81,"価電子は7個で1価の陰イオンになりやすい元素です。"]],
 svg:function(){var o="";
  Q.forEach(function(q,i){var x=24+(i%2)*382,y=50+Math.floor(i/2)*138,d=q[3]+.3;
   o+=cardR(x,y,368,126,d)+tt(x+16,y+30,q[0],d+.2,18,"nm","start")+tt(x+184,y+62,q[1],d+.5,14,"cl");
   o+=ko(q[5],askCue(q[4],8,x+184,y+118,26,"考えてみよう"));
   o+=G(q[5],'<rect x="'+(x+84)+'" y="'+(y+80)+'" width="200" height="34" rx="17" style="fill:var(--accent);opacity:.14"/><text x="'+(x+184)+'" y="'+(y+104)+'" text-anchor="middle" class="hv" style="font-size:19px">答え:'+q[2]+'</text>');});
  return o;}};
 var i=0;for(;i<L7.length;i++)if(L7[i].caps[0][1].indexOf("確認問題です")===0)break;
 L7[i]=sc;addHd2(L7,i,[[0,25,"問いかけ ①"],[25,48,"問いかけ ②"],[48,66,"問いかけ ③"],[66,90,"問いかけ ④"]]);})();
/* 第8回 */
askAdd(L8,ask({ans:"Al₂(SO₄)₃",q:"アルミニウムイオン Al³⁺ と硫酸イオン SO₄²⁻ からできる物質の|組成式を書きなさい。",cap:"アルミニウムイオンと硫酸イオンからできる物質の組成式を書きましょう。",
 ac:"答えはAl₂(SO₄)₃ です。プラス3が2個でプラス6。マイナス2が3個でマイナス6。つり合います。硫酸イオンはかっこでくくって、3を右下に書きます。",
 figQ:function(r){return ion(110,176,34,"Al³⁺","#C7B7F0",.6,20)+tt(170,184,"と",.7,22,"nm")+pcl(240,176,"SO4",.8,1.6)+tt(240,256,"SO₄²⁻",.9,17,"nm")+tt(110,274,"+3",.9,18,"hv")+tt(240,282,"−2",.9,18,"hv");},
 figA:function(r){return tt(608,184,"+3 × 2 = +6",r+.4,22,"hv")+tt(608,220,"−2 × 3 = −6",r+1.4,22,"hv")+tt(608,262,"Al₂(SO₄)₃",r+2.6,30,"hv");}}),-1);
/* 第9回 */
askAdd(L9,ask({ans:"2組 ・ 1組 ・ 0組",q:"水 H₂O・アンモニア NH₃・メタン CH₄ の|非共有電子対は、それぞれ何組あるでしょう。",cap:"水、アンモニア、メタンの非共有電子対はそれぞれ何組あるでしょう。",
 ac:"答えは水が2組、アンモニアが1組、メタンは0組です。最外殻電子のうち、共有電子対に使った残りが非共有電子対になります。",
 figQ:function(r){return efm("H2O",85,215,.8,{a:.7,s:.8})+efm("NH3",240,205,.8,{a:.8,s:.9})+efm("CH4",395,215,.8,{a:.9,s:1})+tt(85,150,"H₂O",.9,17,"nm")+tt(240,150,"NH₃",1,17,"nm")+tt(395,150,"CH₄",1.1,17,"nm");},
 figA:function(r){return efm("H2O",85,215,.8,{l:r+.2,L:r+.4})+efm("NH3",240,205,.8,{l:r+.4,L:r+.6})+tt(608,196,"H₂O … 2組",r+.8,21,"hv")+tt(608,232,"NH₃ … 1組",r+1.8,21,"hv")+tt(608,268,"CH₄ … 0組",r+2.8,21,"hv");}}),-1);
/* ========== 第10回 分子の極性と分子間力 ========== */
function a10(x1,y1,x2,y2,d,col,w){var a=Math.atan2(y2-y1,x2-x1),hl=9+w*1.4,hx=x2-hl*Math.cos(a),hy=y2-hl*Math.sin(a),nx=-Math.sin(a)*w*1.7,ny=Math.cos(a)*w*1.7;
  return G(d,'<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+hx.toFixed(1)+'" y2="'+hy.toFixed(1)+'" style="stroke:'+col+';stroke-width:'+w+';stroke-linecap:round"/><polygon points="'+x2.toFixed(1)+','+y2.toFixed(1)+' '+(hx+nx).toFixed(1)+','+(hy+ny).toFixed(1)+' '+(hx-nx).toFixed(1)+','+(hy-ny).toFixed(1)+'" style="fill:'+col+'"/>');}
function p10(ax,ay,bx,by,f0,f1,d,col,w){return a10(ax+(bx-ax)*f0,ay+(by-ay)*f0,ax+(bx-ax)*f1,ay+(by-ay)*f1,d,col||"#E8793B",w||4);}
var C10H="#BDE3F5",C10Cl="#8FD18C",C10C="#AEB6BC",OR10="#E8793B";
function bd10(x1,y1,x2,y2,d){return line1(x1,y1,x2,y2,d,"#7C8B90",4);}
var L10=[
{d:6,caps:[[0,"第10回は分子の極性と分子間力を学びます。"]],svg:title1("極性・分子間力・水素結合")},
/* 1 電気陰性度と結合の極性 */
{d:64,caps:[[0,"共有結合では2つの原子が電子対を共有します。ただし、電子対を引きつける強さは原子によって、ちがいます。"],[11,"この強さを表す目安が電気陰性度です。周期表で右上にいくほど大きく、フッ素が最大の4.0です。貴ガスはふつう、考えません。"],[25,"同じ原子どうしの結合では引きつける強さが同じなので、電子対は真ん中にあります。電気の偏りはありません。"],[37,"異なる原子どうしでは電気陰性度の大きいほうに、電子対が偏ります。大きいほうが少しマイナス、小さいほうが少しプラスになります。このような、電気の偏りを極性といいます。"],[53,"偏りのない結合は極性がなく、偏りのある結合は極性があります。"]],
 svg:function(){var o="",E2=[["Li",1.0],["Be",1.6],["B",2.0],["C",2.6],["N",3.0],["O",3.4],["F",4.0]],E3=[["Na",.9],["Mg",1.3],["Al",1.6],["Si",1.9],["P",2.2],["S",2.6],["Cl",3.2]];
  o+=tt(44,64,"電気陰性度",11,15,"cl","start");
  [E2,E3].forEach(function(R,k){var y=86+k*50;o+=tt(40,y+28,"第"+(k+2)+"周期",11.2,11,"cl","start");
    R.forEach(function(e,i){var x=92+i*46,t=11.3+k*.5+i*.15,op=(.12+(e[1]-.8)/3.2*.7).toFixed(2);
      o+=G(t,'<rect x="'+x+'" y="'+y+'" width="44" height="44" rx="6" style="fill:#E8793B;opacity:'+op+';stroke:var(--ink);stroke-width:1"/>')+tt(x+22,y+20,e[0],t,15,"nm")+tt(x+22,y+37,e[1].toFixed(1),t,12,"hv");});});
  o+=G(18.5,'<rect x="'+(92+6*46-2)+'" y="84" width="48" height="48" rx="8" style="fill:none;stroke:var(--accent);stroke-width:3"/>')+tt(92+6*46+22,76,"最大",18.6,13,"hv");
  o+=a10(100,196,400,196,17,"#7C8B90",3)+tt(250,222,"右ほど 大きい",17.4,14,"cl")+tt(250,242,"(上ほど 大きい)",17.6,13,"cl");
  o+=G(53,'<rect x="100" y="262" width="300" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(250,283,"電気の偏り = 極性",53.3,17,"hv");
  /* 右: H-H と H-Cl */
  o+=G(25,'<line x1="430" y1="60" x2="430" y2="300" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:6 6"/>');
  o+=ion(500,96,22,"H",C10H,25.2,18)+ion(640,96,22,"H",C10H,25.2,18)+pairD(570,96,"v",ECOL.H,ECOL.H,26,1.2)+tt(500,134,"2.2",26.4,14,"cl")+tt(640,134,"2.2",26.4,14,"cl")+tt(570,158,"偏りなし → 極性なし",27,15,"hv");
  o+=ion(500,222,20,"H",C10H,37.2,17)+ion(645,222,29,"Cl",C10Cl,37.2,22)+G(37.6,'<g class="trv" style="--d:41s;--dur:3s;--mx:29px;--my:0px">'+pairD(572.5,222,"v",ECOL.H,ECOL.Cl,0,1.2)+'</g>')+tt(500,270,"2.2",38.4,14,"cl")+tt(645,270,"3.2",38.4,14,"cl");
  o+=G(44.6,tt(500,184,"δ+",44.6,16,"hv")+tt(645,176,"δ−",44.6,16,"hv"))+tt(572,298,"偏りあり → 極性あり",47,15,"hv");
  o+=G(44.4,'<ellipse cx="'+(500+145*.7)+'" cy="222" rx="14" ry="12" style="fill:none;stroke:var(--accent);stroke-width:2.4;stroke-dasharray:4 3"/>');
  return o;}},
/* 2 分子全体で考える */
{d:72,caps:[[0,"結合に極性があっても分子全体として、極性があるとは限りません。分子の形も関係します。"],[10,"まず、二原子分子です。水素や窒素のように同じ原子どうしの分子は、結合に極性がないので分子にも極性がありません。塩化水素は結合に極性があり、分子にも極性があります。"],[26,"二酸化炭素を見てみます。酸素は炭素より電子を強く引きつけるので、結合はそれぞれ、酸素の側に偏っています。"],[38,"二酸化炭素は直線形です。左右から同じ強さで引っぱり合うので、偏りが打ち消されて、分子全体では極性がありません。綱引きの引き分けです。"],[52,"水は折れ線形です。2本の結合の偏りは打ち消されず、足し合わされて、酸素の側がマイナス、水素の側がプラスになります。極性分子です。"]],
 svg:function(){var o="",A="";
  var RS=tt(400,64,"分子にはいろいろな形がある",.3,17,"hv");
  [[110,"CO2","直線形","CO₂"],[290,"H2O","折れ線形","H₂O"],[470,"NH3","三角錐形","NH₃"],[650,"CH4","正四面体形","CH₄"]].forEach(function(m,i){var t=.6+i*.6;RS+=G(t,'<g class="orb" style="--d:'+t+'s;--dur:9s;transform-box:fill-box;transform-origin:50% 50%">'+ballM(m[1],m[0],140,2.3,0)+'</g>')+tt(m[0],244,m[2],t+.4,19,"hv")+tt(m[0],272,m[3],t+.6,16,"nm");});
  o+=ko(9.6,RS);
  [[120,"H₂","結合: 偏りなし","分子: 無極性",0],[300,"N₂","結合: 偏りなし","分子: 無極性",0],[480,"HCl","結合: 偏りあり","分子: 極性",1]].forEach(function(m,i){var x=m[0],t=10.5+i*3.5;
    if(i<2)A+=ballM(i?"N2":"H2",x,140,2.6,t);
    else A+=ion(x-18,140,13,"H",C10H,t,12)+ion(x+16,140,21,"Cl",C10Cl,t,16)+G(t+9,tt(x-18,106,"δ+",t+9,15,"hv")+tt(x+16,100,"δ−",t+9,15,"hv"));
    A+=tt(x,198,m[1],t+.3,20,"nm")+tt(x,226,m[2],t+.8,14,"cl")+tt(x,252,m[3],t+1.4,16,"hv");});
  o+=ko(25.5,A);
  /* CO2 */
  o+=G(26,'<line x1="400" y1="60" x2="400" y2="300" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:6 6"/>');
  var cy=170;
  o+=tt(200,70,"二酸化炭素 CO₂(直線形)",26,16,"nm");
  [-3,3].forEach(function(dy){o+=line1(124,cy+dy,176,cy+dy,26.2,"#7C8B90",3)+line1(224,cy+dy,276,cy+dy,26.2,"#7C8B90",3);});
  o+=ion(100,cy,20,"O",AC.O,26,16)+ion(200,cy,17,"C",C10C,26,16)+ion(300,cy,20,"O",AC.O,26,16);
  o+=p10(200,cy+18,100,cy+18,.12,.7,30,OR10,4)+p10(200,cy+18,300,cy+18,.12,.7,30.4,OR10,4);
  o+=G(32,tt(100,cy-34,"δ−",32,15,"hv")+tt(200,cy-30,"δ+",32,15,"hv")+tt(300,cy-34,"δ−",32,15,"hv"));
  o+=tt(200,112,"同じ強さで 引っぱり合う",39,14,"cl")+G(41,'<rect x="150" y="226" width="100" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(200,246,"合計 0",41.2,16,"hv");
  o+=G(44,'<rect x="105" y="266" width="190" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(200,287,"無極性分子",44.3,18,"hv");
  /* H2O */
  var ox=585,oy=130,h1=[525,188],h2=[645,188];
  o+=tt(585,70,"水 H₂O(折れ線形)",46,16,"nm");
  o+=bd10(ox,oy,h1[0],h1[1],46.2)+bd10(ox,oy,h2[0],h2[1],46.2)+ion(ox,oy,20,"O",AC.O,46,16)+ion(h1[0],h1[1],13,"H",C10H,46,13)+ion(h2[0],h2[1],13,"H",C10H,46,13);
  o+=p10(h1[0],h1[1],ox,oy,.25,.7,53,OR10,4)+p10(h2[0],h2[1],ox,oy,.25,.7,53.4,OR10,4);
  o+=G(56,tt(ox,oy-32,"δ−",56,15,"hv")+tt(h1[0]-16,h1[1]+30,"δ+",56,15,"hv")+tt(h2[0]+16,h2[1]+30,"δ+",56,15,"hv"));
  o+=a10(ox,234,ox,198,59,"var(--accent)",5)+tt(ox,254,"足し合わさる",59.4,14,"hv");
  o+=G(63,'<rect x="490" y="266" width="190" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(585,287,"極性分子",63.3,18,"hv");
  return o;}},
/* 3 形と極性(CH4, NH3) */
{d:60,caps:[[0,"メタン CH₄ を見てみましょう。炭素のほうが水素より電気陰性度が大きいので、結合は炭素の側に少し偏ります。"],[12,"メタンは正四面体形です。4本の偏りが四方に広がって、すべて打ち消し合います。分子全体では極性がありません。"],[26,"アンモニア NH₃ は三角錐形です。3本の偏りが窒素の側に足し合わされて、極性分子になります。"],[40,"このように結合に極性があっても分子の形が対称なら、打ち消し合って、無極性分子になります。対称でなければ、極性分子です。"]],
 svg:function(){var o="",cx=190,cy=160,P=[[cx-48,cy-36],[cx+48,cy-36],[cx-33,cy+48],[cx+33,cy+48]];
  o+=tt(190,66,"メタン CH₄(正四面体形)",1,16,"nm")+tt(590,66,"アンモニア NH₃(三角錐形)",27,16,"nm");
  P.forEach(function(p,i){o+=bd10(cx,cy,p[0],p[1],1.4+i*.3);});
  o+=ion(cx,cy,16,"C",C10C,1,16);P.forEach(function(p,i){o+=ion(p[0],p[1],11,"H",C10H,1.2+i*.3,11);});
  P.forEach(function(p,i){o+=p10(p[0],p[1],cx,cy,.3,.68,6+i*.3,OR10,3.6);});
  o+=G(8,tt(cx,cy-34,"δ−",8,15,"hv"))+G(9,tt(P[0][0]-18,P[0][1]-14,"δ+",9,14,"hv")+tt(P[1][0]+18,P[1][1]-14,"δ+",9,14,"hv")+tt(P[2][0]-18,P[2][1]+22,"δ+",9,14,"hv")+tt(P[3][0]+18,P[3][1]+22,"δ+",9,14,"hv"));
  o+=G(16,'<circle cx="'+cx+'" cy="'+(cy+2)+'" r="22" style="fill:none;stroke:var(--accent);stroke-width:2.6;stroke-dasharray:5 4"/>')+tt(cx+78,cy+2,"合計 0",16.4,15,"hv");
  o+=G(18,'<rect x="105" y="250" width="170" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(190,270,"無極性分子",18.3,17,"hv");
  o+=G(26,'<line x1="400" y1="56" x2="400" y2="282" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:6 6"/>');
  var nx=590,ny=118,Q=[[540,196],[640,196],[590,222]];
  Q.forEach(function(p,i){o+=bd10(nx,ny,p[0],p[1],27.4+i*.3);});
  o+=ion(nx,ny,17,"N",AC.N,27,16);Q.forEach(function(p,i){o+=ion(p[0],p[1],11,"H",C10H,27.2+i*.3,11);});
  Q.forEach(function(p,i){o+=p10(p[0],p[1],nx,ny,.3,.7,31+i*.3,OR10,3.6);});
  o+=G(33,tt(nx,ny-30,"δ−",33,15,"hv")+tt(520,214,"δ+",33,14,"hv")+tt(662,214,"δ+",33,14,"hv")+tt(612,240,"δ+",33,14,"hv"));
  o+=a10(700,226,700,150,35,"var(--accent)",5)+tt(728,190,"合計",35.4,14,"hv");
  o+=G(36,'<rect x="505" y="250" width="170" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(590,270,"極性分子",36.3,17,"hv");
  o+=G(40,'<rect x="60" y="282" width="680" height="26" rx="13" style="fill:var(--accent);opacity:.12"/>')+tt(400,301,"形が対称 → 打ち消し合う(無極性) ・ 対称でない → 足し合わさる(極性)",40.4,15,"hv");
  return o;}}
];
/* 問いかけ: CCl4 */
askAdd(L10,ask({ans:"無極性分子",q:"四塩化炭素 CCl₄ は正四面体形で、C−Cl 結合には極性があります。|CCl₄ は極性分子でしょうか。",cap:"四塩化炭素は正四面体形の分子です。炭素と塩素の結合には極性があります。では、四塩化炭素は極性分子でしょうか、無極性分子でしょうか。",
 ac:"答えは無極性分子です。4本の結合の偏りが正四面体の四方向に、広がって、すべて打ち消し合います。メタンと同じ考え方です。",
 figQ:function(r){var cx=190,cy=222,P=[[cx-44,cy-34],[cx+44,cy-34],[cx-30,cy+42],[cx+30,cy+42]],s="";
  P.forEach(function(p,i){s+=bd10(cx,cy,p[0],p[1],.8+i*.2);});
  s+=ion(cx,cy,14,"C",C10C,.7,14);P.forEach(function(p,i){s+=ion(p[0],p[1],12,"Cl",C10Cl,1+i*.2,11);});
  P.forEach(function(p,i){s+=p10(cx,cy,p[0],p[1],.3,.7,2+i*.2,OR10,3.4);});
  return ko(r,s)+tt(330,206,"正四面体形",1.6,16,"nm","start")+tt(330,240,"C−Cl: 極性あり",2.2,16,"nm","start");},
 figA:function(r){var cx=190,cy=222,P=[[cx-44,cy-34],[cx+44,cy-34],[cx-30,cy+42],[cx+30,cy+42]],s="";
  P.forEach(function(p,i){s+=bd10(cx,cy,p[0],p[1],r)+p10(cx,cy,p[0],p[1],.3,.7,r,OR10,3.4);});
  P.forEach(function(p){s+=ion(p[0],p[1],12,"Cl",C10Cl,r,11);});s+=ion(cx,cy,14,"C",C10C,r,14);
  s+=G(r+.6,'<circle cx="'+cx+'" cy="'+cy+'" r="22" style="fill:none;stroke:var(--accent);stroke-width:2.6;stroke-dasharray:5 4"/>');
  return s+tt(608,196,"四方に対称 → 合計 0",r+.6,19,"nm")+tt(608,232,"打ち消し合う",r+1.8,19,"nm")+tt(608,268,"無極性分子",r+3,23,"hv");}}),4);
L10.splice(L10.length,0,
/* 5 分子間力 */
{d:62,caps:[[0,"分子と分子の間には弱い引力がはたらいています。これを分子間力といいます。"],[9,"分子間力はすべての分子にはたらきます。分子の質量が大きいほど、強くなります。"],[22,"極性分子ではプラスの部分とマイナスの部分が引き合うので、さらに引力が強くなります。"],[34,"分子間力が強いほど、分子どうしを引きはなすのに多くのエネルギーが必要です。そのため、沸点が高くなります。"],[48,"14族の水素化合物では分子の質量が大きいほど、沸点が高くなっています。"]],
 svg:function(){var o="";
  o+=tt(230,70,"分子間力 = 分子と分子の間の引力",.6,17,"hv");
  o+=ion(120,178,30,"分子",C10C,1,15)+ion(340,178,30,"分子",C10C,1.2,15)+a10(168,178,194,178,2,"#7C8B90",3)+a10(292,178,266,178,2,"#7C8B90",3)+G(2,'<line x1="196" y1="178" x2="264" y2="178" style="stroke:#7C8B90;stroke-width:3;stroke-dasharray:5 5"/>');
  o+=G(9,tt(230,128,"すべての分子にはたらく",9,14,"cl")+tt(230,222,"質量が大きいほど 強い",11,14,"hv"));
  /* 極性分子どうし */
  o+=ion(90,266,10,"H",C10H,22,10)+ion(120,266,16,"Cl",C10Cl,22,14)+ion(250,266,10,"H",C10H,22.3,10)+ion(280,266,16,"Cl",C10Cl,22.3,14);
  o+=G(25,tt(90,242,"+",25,15,"hv")+tt(120,242,"−",25,15,"hv")+tt(250,242,"+",25,15,"hv")+tt(280,242,"−",25,15,"hv"));
  o+=G(27,'<line x1="100" y1="266" x2="104" y2="266" style="stroke:none"/>')+a10(240,288,134,288,28,OR10,3)+tt(188,304,"+ と − が引き合う",28.4,13,"hv");
  /* 沸点 */
  var D=[["CH₄","16",-162],["SiH₄","32",-112],["GeH₄","77",-88],["SnH₄","123",-52]],bx=500;
  o+=G(34,'<line x1="470" y1="268" x2="780" y2="268" style="stroke:var(--ink);stroke-width:2"/>')+tt(620,78,"沸点(14族の水素化合物)",34,14,"cl");
  D.forEach(function(d,i){var x=bx+i*72,h=(d[2]+175)*.9,t=35+i*.4,yv=268-h;
    o+=G(t,'<rect x="'+(x-22)+'" y="'+yv.toFixed(1)+'" width="44" height="'+h.toFixed(1)+'" rx="4" style="fill:#4F86C6"/>')+tt(x,yv-8,d[2]+"℃",t+.3,13,"hv")+tt(x,286,d[0],t,14,"nm")+tt(x,304,"質量 "+d[1],t+.2,12,"cl");});
  o+=a10(500,122,780,122,48,OR10,3)+tt(640,106,"質量が大きい → 沸点が高い",48.4,14,"hv");
  return o;}},
/* 6 水素結合 */
{d:88,caps:[[0,"分子間力のなかでも特に強いものが水素結合です。"],[8,"フッ素、酸素、窒素は電気陰性度がとくに大きい原子です。これらと結合した水素原子は強いプラスの性質をもちます。"],[22,"この水素原子がとなりの分子のフッ素、酸素、窒素の非共有電子対と引き合います。これが水素結合です。水では水分子が次々と結びついています。"],[40,"14族から17族の水素化合物の沸点を比べます。ふつうは分子の質量が大きいほど、沸点が高くなります。"],[54,"ところがフッ化水素、水、アンモニアは水素結合のためにほかより沸点が高くなっています。特に水は100℃と突出しています。"],[68,"水素結合は共有結合よりはずっと弱い結合です。"],[74,"ですが水の沸点を大きく引き上げるなど、物質の性質にはっきり影響をあたえるには、十分な力をもっています。"]],
 svg:function(){var o="",S=1.3,sc=function(p){return [60+(p[0]-60)*S,170+(p[1]-170)*S];},L="",i,
 M=[[[90,150],[62,182],[126,176]],[[180,188],[150,218],[218,172]],[[272,160],[300,192],[314,142]]].map(function(m){return m.map(sc);});
  /* 0〜8秒: 結合の強さのくらべ / 8〜21秒: O-H の電子の偏り */
  var BR=tt(400,66,"結合の強さのくらべ",.4,16,"cl");
  [["ふつうの分子間力",130,70,"#7C8B90",.8,"弱い"],["水素結合",190,200,OR10,1.8,"それより強い"],["共有結合",250,430,"#3F7FD0",2.8,"ずっと強い"]].forEach(function(b){BR+=tt(235,b[1]+6,b[0],b[4],17,"nm","end")+G(b[4]+.2,'<rect x="250" y="'+(b[1]-15)+'" width="'+b[2]+'" height="30" rx="6" style="fill:'+b[3]+'"/>')+tt(250+b[2]+12,b[1]+6,b[5],b[4]+.6,15,"hv","start");});
  o+=ko(8.2,BR);
  var BM=bd10(190,150,135,208,8.6)+bd10(190,150,245,208,8.6)+ion(190,150,26,"O",AC.O,8.5,22)+ion(135,208,16,"H",C10H,8.5,14)+ion(245,208,16,"H",C10H,8.5,14);
  [[135,208],[245,208]].forEach(function(h){BM+=pairD(190+(h[0]-190)*.46,150+(h[1]-150)*.46,"h",ECOL.O,ECOL.H,12,1.4);});
  BM+=G(15,tt(190,108,"δ−",15,17,"hv")+tt(112,240,"δ+",15,17,"hv")+tt(268,240,"δ+",15,17,"hv"))+tt(190,284,"O−H の電子対は O に偏る",17,15,"nm");
  o+=ko(21.4,BM);
  M.forEach(function(m,i){var t=22+i*.6;
    L+=bd10(m[0][0],m[0][1],m[1][0],m[1][1],t)+bd10(m[0][0],m[0][1],m[2][0],m[2][1],t)+ion(m[0][0],m[0][1],21,"O",AC.O,t,17)+ion(m[1][0],m[1][1],12,"H",C10H,t,11)+ion(m[2][0],m[2][1],12,"H",C10H,t,11);
    [1,2].forEach(function(j){var h=m[j],f=.46,x=m[0][0]+(h[0]-m[0][0])*f,y=m[0][1]+(h[1]-m[0][1])*f,o2=Math.abs(h[0]-m[0][0])>Math.abs(h[1]-m[0][1])?"v":"h";
      L+=pairD(x,y,o2,ECOL.O,ECOL.H,24.5+i*.4,1.1)+G(27+i*.4,tt(h[0]+(h[0]>=m[0][0]?20:-20),h[1]+(h[1]>=m[0][1]?22:-8),"δ+",27+i*.4,13,"hv"));});
    L+=G(27+i*.4,tt(m[0][0],m[0][1]-30,"δ−",27+i*.4,13,"hv"));});
  [[M[0][2],M[1][0]],[M[1][2],M[2][0]]].forEach(function(h,i){var dx=h[1][0]-h[0][0],dy=h[1][1]-h[0][1];
    L+=G(30+i*.8,'<line x1="'+(h[0][0]+dx*.2).toFixed(1)+'" y1="'+(h[0][1]+dy*.2).toFixed(1)+'" x2="'+(h[0][0]+dx*.72).toFixed(1)+'" y2="'+(h[0][1]+dy*.72).toFixed(1)+'" style="stroke:'+OR10+';stroke-width:3.4;stroke-dasharray:5 4"/>')+tt(h[0][0]+dx*.46,h[0][1]+dy*.46-12,"水素結合",30.4+i*.8,12,"hv");
    var ux=-dx,uy=-dy,n=Math.sqrt(ux*ux+uy*uy),px=h[1][0]+ux/n*30,py=h[1][1]+uy/n*30;
    L+=pairD(px,py,Math.abs(ux)>Math.abs(uy)?"v":"h",ECOL.O,ECOL.O,34+i*.6,1.1);
    if(i===0)L+=G(34,'<ellipse cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" rx="10" ry="13" style="fill:none;stroke:'+OR10+';stroke-width:2.2;stroke-dasharray:4 3"/><line x1="'+(px+2).toFixed(1)+'" y1="'+(py-14).toFixed(1)+'" x2="215" y2="112" style="stroke:var(--muted);stroke-width:1.2"/>')+tt(215,104,"O の非共有電子対",34.2,14,"hv");});
  L+=tt(230,296,"水分子どうしが 次々と結びつく",36,15,"cl");
  var R=tt(590,70,"電気陰性度が とくに大きい",8,15,"cl");
  [["F","4.0",500],["O","3.4",590],["N","3.0",680]].forEach(function(e,i){var t=9+i*.8;R+=ion(e[2],118,26,e[0],i?(i===1?AC.O:AC.N):"#CFEBA8",t,22)+tt(e[2],168,e[1],t+.2,14,"cl");});
  R+=G(14,tt(590,212,"F・O・N に結合した H",14,16,"nm")+tt(590,238,"→ 強いプラス(δ+)",15.5,17,"hv"));
  R+=G(34,tt(590,278,"H ⋯ :O の 引き合い = 水素結合",34,15,"hv"));
  o+=ko(40,L+R);
  /* グラフ */
  var G14=[-162,-112,-88,-52],G15=[-33,-88,-62,-17],G16=[100,-60,-41,-2],G17=[20,-85,-67,-35],X=[190,305,420,535],Y=function(v){return 288-(v+180)*.74;};
  o+=G(40,'<line x1="110" y1="72" x2="110" y2="290" style="stroke:var(--ink);stroke-width:2"/><line x1="110" y1="290" x2="565" y2="290" style="stroke:var(--ink);stroke-width:2"/><line x1="110" y1="'+Y(0).toFixed(1)+'" x2="540" y2="'+Y(0).toFixed(1)+'" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 5"/>');
  o+=tt(60,Y(100)+4,"100",40.2,12,"cl")+tt(60,Y(0)+4,"0",40.2,12,"cl")+tt(60,Y(-100)+4,"−100",40.2,12,"cl")+tt(84,66,"沸点(℃)",40.2,12,"cl");
  X.forEach(function(x,i){o+=tt(x,306,"第"+(i+2)+"周期",40.4,12,"cl");});
  [[G14,"#3F7FD0","14族",41,"CH₄ …"],[G15,"#2E9E6B","15族",44,"NH₃ …"],[G16,"#D6453D","16族",47,"H₂O …"],[G17,"#8A5CD6","17族",50,"HF …"]].forEach(function(g,k){var t=g[3],d="";
    g[0].forEach(function(v,i){d+=(i?"L":"M")+X[i]+" "+Y(v).toFixed(1)+" ";});
    o+=G(t,'<path d="'+d+'" style="fill:none;stroke:'+g[1]+';stroke-width:3"/>');
    g[0].forEach(function(v,i){o+=G(t+i*.25,'<circle cx="'+X[i]+'" cy="'+Y(v).toFixed(1)+'" r="5.5" style="fill:'+g[1]+';stroke:var(--ink);stroke-width:1"/>');});
    o+=G(t,'<circle cx="596" cy="'+(96+k*28)+'" r="7" style="fill:'+g[1]+'"/>')+tt(612,(96+k*28)+5,g[2]+"  "+g[4],t,14,"nm","start");});
  o+=G(54,[100,20,-33].map(function(v){return '<ellipse cx="190" cy="'+Y(v).toFixed(1)+'" rx="16" ry="14" style="fill:none;stroke:'+OR10+';stroke-width:2.6"/>';}).join(""));
  o+=tt(164,Y(100)+5,"H₂O",54.4,15,"hv","end")+tt(164,Y(20)+5,"HF",54.6,15,"hv","end")+tt(164,Y(-33)+5,"NH₃",54.8,15,"hv","end")+ko(67.5,G(55,tt(676,254,"水素結合の",55,14,"hv")+tt(676,274,"ため 突出",55.2,14,"hv")));
  o+=G(68,'<rect x="560" y="246" width="214" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(667,266,"共有結合より ずっと弱い",68.3,14,"hv");
  o+=G(74,'<rect x="560" y="280" width="214" height="28" rx="14" style="fill:var(--accent);opacity:.26"/>')+tt(667,300,"でも 性質を変える十分な力",74.3,14,"hv");
  return o;}},
/* 7 まとめ */
{d:40,caps:[[0,"第10回のまとめです。"],[3,"電気陰性度の大きい原子に電子対が偏ると、結合に極性が生じます。"],[13,"分子全体の極性は結合の偏りと分子の形で決まります。形が対称なら、打ち消し合って、無極性分子です。"],[26,"分子間力は質量が大きいほど、また、極性分子ほど強く、沸点が高くなります。"],[33,"フッ素、酸素、窒素と結合した水素は水素結合をつくり、沸点をいちじるしく高くします。"]],
 svg:function(){var R=[["結合の極性","電気陰性度の差 → 電子対が偏る(δ+ と δ−)",3],["分子の極性","形が対称 → 無極性(CO₂ CH₄ CCl₄) ・ 非対称 → 極性(H₂O NH₃)",13],["分子間力","質量が大きい ・ 極性分子 → 強い → 沸点が高い",26],["水素結合","F・O・N に結合した H ⋯ 非共有電子対 → 沸点が突出(H₂O)",33]],o="";
  R.forEach(function(r,i){var y=44+i*66;o+=cardR(30,y,740,56,r[2])+tt(48,y+35,r[0],r[2]+.2,19,"nm","start")+tt(210,y+35,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
);
addHd2(L10,1,[[0,999,"結合の極性"]]);
addHd2(L10,2,[[0,999,"分子の極性"]]);
addHd2(L10,3,[[0,999,"分子の極性"]]);
addHd2(L10,5,[[0,999,"分子間力"]]);
addHd2(L10,6,[[0,999,"水素結合"]]);
addHd2(L10,7,[[0,999,"まとめ"]]);
/* ========== 補10 共有結合の結晶と分子結晶【発展・補足】 ========== */
var L10S=[
{d:6,caps:[[0,"第10回の補足です。共有結合でできた結晶には二種類あります。分子結晶と共有結合の結晶のちがいを整理しましょう。"]],svg:title1("共有結合の結晶と分子結晶")},
/* 1 二種類の結晶 */
{d:50,caps:[[0,"共有結合でできた物質の一つ目は分子をつくるものです。ドライアイスの二酸化炭素のように分子が集まってできた結晶を、分子結晶といいます。"],[14,"分子の中の原子どうしは強い共有結合です。ですが分子と分子の間は弱い分子間力だけで、つながっています。"],[28,"二つ目はダイヤモンドのように原子が共有結合だけでどこまでもつながった、共有結合の結晶です。分子という単位はありません。"],[41,"そのため、分子結晶は分子式、共有結合の結晶は組成式で表します。"]],
 svg:function(){var o="",i,j,P=[];
  o+=tt(205,50,"分子結晶(ドライアイス)",.4,17,"hv");
  for(j=0;j<2;j++)for(i=0;i<3;i++){var x=90+i*115,y=130+j*95,t=1+(j*3+i)*.4;P.push([x,y]);o+=ballM("CO2",x,y,1.1,t);}
  P.forEach(function(p,k){var q;
    if(k%3<2){q=P[k+1];o+=G(15,'<line x1="'+(p[0]+44)+'" y1="'+p[1]+'" x2="'+(q[0]-44)+'" y2="'+q[1]+'" style="stroke:'+OR10+';stroke-width:2.6;stroke-dasharray:4 4"/>');}
    if(k<3){q=P[k+3];o+=G(15.4,'<line x1="'+p[0]+'" y1="'+(p[1]+18)+'" x2="'+q[0]+'" y2="'+(q[1]-18)+'" style="stroke:'+OR10+';stroke-width:2.6;stroke-dasharray:4 4"/>');}});
  o+=G(15,tt(205,262,"分子間 … 弱い分子間力(点線)",15.2,14,"hv")+tt(205,284,"分子内 … 強い共有結合",16.5,14,"cl"));
  o+=G(27.8,'<line x1="400" y1="40" x2="400" y2="300" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 5"/>');
  o+=tt(595,50,"共有結合の結晶(ダイヤモンド)",28.2,17,"hv");
  o+=dnet(595,160,44,[29,32],AC.C,"C",[11,10,9]);
  o+=G(36,tt(595,262,"原子が 共有結合だけで どこまでも",36,14,"hv")+tt(595,284,"分子という まとまりは ない",37,14,"cl"));
  o+=G(41.5,'<rect x="60" y="298" width="290" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(205,319,"分子式  CO₂",41.8,15,"hv")+G(43,'<rect x="450" y="298" width="290" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(595,319,"組成式  C",43.3,15,"hv");
  return o;}},
/* 2 融けるとき何が切れるか */
{d:54,caps:[[0,"結晶を加熱して、融かすときを考えます。分子結晶では分子どうしをつなぐ、弱い分子間力だけが切れて、分子はそのまま動きだします。"],[13,"分子の中の共有結合は切れません。だから、少しの熱で融けたり、昇華したりします。"],[24,"共有結合の結晶は融けるために原子を結ぶ、強い共有結合そのものを切らなければなりません。"],[35,"ですから、融点は非常に高くなります。"],[40,"ドライアイスはマイナス78℃で昇華し、ヨウ素は114℃で融けます。一方、二酸化ケイ素は約1700℃、ダイヤモンドは約3550℃です。"]],
 svg:function(){var A="",i;
  A+=tt(205,50,"分子結晶",.4,17,"hv");
  [[90,140],[205,140],[320,140]].forEach(function(p,k){var dx=(k-1)*34;
    A+=G(.6,'<g class="trv" style="--d:3s;--dur:4s;--mx:'+dx+'px;--my:'+(k===1?-26:0)+'px">'+ballM("CO2",p[0],p[1],1.1,0)+'</g>');});
  A+=G(8,tt(205,236,"弱い分子間力だけが 切れる",8,15,"hv"));
  A+=G(13.5,'<ellipse cx="205" cy="114" rx="52" ry="26" style="fill:none;stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:4 3"/>')+tt(205,266,"分子の中の共有結合は そのまま",14,14,"cl");
  A+=G(23.8,'<line x1="400" y1="40" x2="400" y2="300" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 5"/>');
  A+=tt(595,50,"共有結合の結晶",24.2,17,"hv")+dnet(595,160,44,[25,27.4],AC.C,"C",[11,10,9]);
  for(i=0;i<4;i++)A+=line1(595,160,(595+DT[i][0]*44).toFixed(1),(160+DT[i][1]*44).toFixed(1),29+i*.5,"#D64545",5);
  A+=G(33,tt(595,262,"共有結合そのものを 切る",33,15,"hv"))+G(35.4,tt(595,286,"→ 非常に高い温度が必要",35.4,15,"cl"));
  var o=ko(39.4,A);
  var B=[["CO₂(ドライアイス)","−78 昇華",0,"#7FB6E0"],["I₂(ヨウ素)","114",114,"#7FB6E0"],["SiO₂(二酸化ケイ素)","約1700",1700,"#E8793B"],["C(ダイヤモンド)","約3550",3550,"#E8793B"]];
  o+=tt(400,50,"融点(℃)のくらべ",40,17,"hv");
  B.forEach(function(b,k){var y=100+k*52,w=Math.max(8,b[2]/3550*400),t=40.6+k*.9;
    o+=tt(230,y+6,b[0],t,16,"nm","end")+G(t+.2,'<rect x="244" y="'+(y-16)+'" width="'+w.toFixed(1)+'" height="32" rx="6" style="fill:'+b[3]+'"/>')+tt(244+w+10,y+6,b[1],t+.5,15,"hv","start");});
  o+=G(46,tt(120,320,"■ 分子結晶 …… 分子間力を切る",46,14,"cl","start")+tt(440,320,"■ 共有結合の結晶 …… 共有結合を切る",47,14,"cl","start"));
  return o;}}
];
askAdd(L10S,ask({ans:"I₂ … 分子間力 ・ C … 共有結合",q:"ヨウ素 I₂ とダイヤモンド C を、それぞれ融かすとき、切れる結合は何でしょうか。|分子をつくるかどうかがポイントです。",cap:"ヨウ素とダイヤモンドをそれぞれ融かすとき、切れるのは何の結合でしょうか。ヨウ素が分子をつくるかどうかがポイントです。考えてみましょう。",
 ac:"答えはヨウ素は分子間力、ダイヤモンドは共有結合です。ヨウ素は分子結晶なので分子の間の弱い力だけが切れます。ダイヤモンドは共有結合そのものを切る必要があります。",
 figQ:function(r){return ko(r,ballM("N2",150,190,2.2,.6)+tt(150,262,"I₂(分子結晶)",.8,16,"nm")+tt(150,150,"I₂",.8,0,"nm")+dnet(560,190,36,[1,1.4],AC.C,"C",[10,9,8])+tt(560,282,"C(ダイヤモンド)",1.6,16,"nm"))+tt(400,60,"融かすとき 切れるのは?",1.8,18,"hv");},
 figA:function(r){return tt(150,150,"分子間力",r+.2,19,"hv")+tt(150,184,"(弱い)",r+.5,15,"cl")+ballM("N2",150,230,1.6,r)+tt(560,120,"共有結合",r+1,19,"hv")+tt(560,150,"(強い)",r+1.3,15,"cl")+dnet(560,230,26,[r+1.5,r+1.9],AC.C,"C",[8,7,6]);}}),3);
L10S.splice(L10S.length,0,
/* 4 性質のくらべ */
{d:48,caps:[[0,"二つの結晶の性質をくらべます。融点は分子結晶が低く、共有結合の結晶は非常に高くなります。"],[12,"硬さもちがいます。分子結晶はやわらかく、もろいものが多く、共有結合の結晶は非常に硬くなります。"],[24,"電気はどちらもふつう通しません。ただし、黒鉛だけは例外でしたね。"],[34,"また、分子結晶にはドライアイスやヨウ素のように、昇華しやすいものが多くあります。"],[42,"見分けるときはまず、分子をつくるかどうかを考えましょう。"]],
 svg:function(){var H=[["","分子結晶",0],["","共有結合の結晶",0]],R=[["融点","低い","非常に高い",2],["硬さ","やわらかい・もろい","非常に硬い",12],["電気","通さない","通さない(黒鉛は例外)",24],["昇華","しやすいものが多い","しにくい",34]],o="";
  o+=tt(330,50,"分子結晶",.6,19,"hv")+tt(590,50,"共有結合の結晶",.8,19,"hv");
  R.forEach(function(r,i){var y=70+i*56,t=r[3];
    o+=cardR(30,y,740,46,t)+tt(60,y+31,r[0],t+.2,19,"nm","start")+tt(330,y+31,r[1],t+.5,17,"cl")+tt(590,y+31,r[2],t+.9,17,"cl");});
  o+=G(42,'<rect x="150" y="298" width="500" height="32" rx="16" style="fill:var(--accent);opacity:.18"/>')+tt(400,320,"分子をつくる? → つくる=分子結晶 / つくらない=共有結合の結晶",42.4,14,"hv");
  return o;}},
/* 5 まとめ */
{d:34,caps:[[0,"補足のまとめです。"],[4,"分子結晶は分子が弱い分子間力で集まった結晶です。融けるときは分子間力だけが切れ、融点は低くなります。"],[16,"共有結合の結晶は原子が共有結合だけで、どこまでもつながった結晶です。融けるには共有結合を切るので融点は非常に高く、組成式で表します。"],[28,"まず、分子をつくるかどうかで見分けましょう。"]],
 svg:function(){var R=[["分子結晶","分子間力で集合 ・ 融点が低い ・ 分子式",4],["共有結合の結晶","共有結合が全体に ・ 融点が非常に高い ・ 組成式",16],["見分け方","分子をつくる? → つくる/つくらない",28]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,21,"nm","start")+tt(290,y+40,r[1],r[2]+.5,16,"cl","start");});
  return o;}}
);
addHd2(L10S,1,[[0,999,"分子結晶"]]);
addHd2(L10S,2,[[0,999,"融点の比較"]]);
addHd2(L10S,4,[[0,999,"性質の比較"]]);
addHd2(L10S,5,[[0,999,"まとめ"]]);
/* ========== 補10-2 塩化水素は何結合? — 共有結合性とイオン結合性【発展・補足】 ========== */
var L10S2=[
{d:6,caps:[[0,"第10回の補足、その2です。塩化水素は何結合なのか。共有結合とイオン結合の割合を考えます。"]],svg:title1("共有結合性とイオン結合性")}
];
askAdd(L10S2,ask({ans:"共有結合",q:"塩化水素 HCl はイオン結合でしょうか、共有結合でしょうか。|水に溶けるとH⁺ と Cl⁻ になることも、思い出して考えましょう。",cap:"塩化水素はイオン結合でしょうか、共有結合でしょうか。水に溶けると水素イオンと塩化物イオンになることも、思い出して、考えてみましょう。",
 ac:"答えは共有結合です。水素も塩素も非金属元素です。塩化水素はイオンではなく、分子として存在します。水に溶けたときだけ、イオンに分かれます。",
 figQ:function(r){return ko(r,ion(100,200,26,"H","#BDE3F5",.7,22)+tt(150,208,"+",.8,24,"nm")+ion(200,200,34,"Cl","#8FD18C",.9,24)+tt(150,268,"HCl",1,20,"nm"))+tt(290,180,"水に溶けると",1.2,14,"cl","start")+tt(290,204,"H⁺ + Cl⁻",1.4,18,"hv","start");},
 figA:function(r){return efm("HCl",160,206,1.6,{a:r+.2,s:r+.6,l:r+1,h:r+.8})+tt(608,196,"H : 非金属",r+.6,19,"nm")+tt(608,226,"Cl : 非金属",r+1.2,19,"nm")+tt(160,288,"HCl",r+.6,17,"nm")+tt(608,262,"→ 共有結合(分子)",r+2,21,"hv");}}),1);
/* 電子の偏り */
L10S2.splice(L10S2.length,0,
{d:48,caps:[[0,"共有結合では電子対を2つの原子が共有しています。ただし、電子対を引きつける強さは原子によって、ちがいます。"],[10,"この強さの目安が電気陰性度です。数字が大きいほど、電子を強く引きつけます。水素は2.2、塩素は3.2、ナトリウムは0.9です。"],[22,"水素どうしでは強さが同じなので電子対は真ん中にあります。塩化水素では塩素のほうが強いので電子対は塩素に偏ります。少しだけ偏った電気をデルタプラス、デルタマイナスで表します。"],[38,"塩化ナトリウムではナトリウムの電子が、塩素に完全に移っています。これがイオン結合です。"]],
 svg:function(){var o="",R=[[96,"H₂","H","H",20,20,"#BDE3F5","#BDE3F5",.5,"2.2","2.2",.5,"偏りなし",1,"H","H"],[176,"HCl","H","Cl",20,28,"#BDE3F5","#8FD18C",22,"2.2","3.2",.68,"Cl 側に少し偏る",22,"H","Cl"],[256,"NaCl","Na","Cl",24,28,"#D9A3EE","#8FD18C",36,"0.9","3.2",.82,"完全に Cl へ(イオン)",36,"Na","Cl"]];
  R.forEach(function(r,k){var y=r[0],t=r[8],ax=265,bx=385,px=ax+(bx-ax)*r[11];
    o+=tt(40,y+8,r[1],t,24,"nm","start");
    var A=r[14],B=r[15];
    if(k===2){o+=ion(ax,y,r[4],"Na⁺",C_CAT,t+.2,13)+ion(bx,y,r[5],"Cl⁻",C_AN,t+.2,17);}
    else o+=ion(ax,y,r[4],A,r[6],t+.2,17)+ion(bx,y,r[5],B,r[7],t+.2,k===1?20:17);
    o+=pairD(px,y,"v",ECOL[A]||"#8A5CD6",ECOL[B]||"#3E9B5B",t+.6,1.2);
    o+=tt(ax-r[4]-8,y+5,r[9],t+.6,15,"hv","end")+tt(bx+r[5]+8,y+5,r[10],t+.6,15,"hv","start");
    o+=G(t+1,'<rect x="500" y="'+(y-20)+'" width="270" height="40" rx="20" style="fill:var(--accent);opacity:.14"/>')+tt(635,y+7,r[12],t+1.2,17,"hv");});
  o+=G(28,tt(265,146,"δ+",28,16,"hv")+tt(385,137,"δ−",28,16,"hv"));
  o+=G(10.5,tt(430,48,"電気陰性度 = 電子を引きつける強さ(大きいほど強い)",10.8,15,"cl"));
  return o;}},
/* 割合 */
{d:46,caps:[[0,"このように共有結合とイオン結合ははっきり二つに分かれるのではなく、電子の偏りの大きさでつながっています。"],[10,"結びつく2つの原子の電気陰性度の差が、大きいほど、電子は偏ります。イオン結合の性質が強くなります。"],[22,"水素分子は差が0でイオン結合の性質は、0です。塩化水素は差が1.0でイオン結合の性質は、約2割です。"],[32,"塩化ナトリウムは差が2.3で約7〜8割です。イオン結合といっても完全に100パーセントのイオンではなく、共有結合の性質も含んでいます。"],[42,"差がおよそ2以上で金属と非金属の組み合わせなら、イオン結合として扱います。"]],
 svg:function(){var o="",R=[[110,"H₂","0",0,22],[180,"HCl","1.0",20,23],[250,"NaCl","2.3",75,33]];
  o+=tt(400,56,"共有結合の性質  ←→  イオン結合の性質",.6,18,"nm");
  R.forEach(function(r,k){var y=r[0],t=r[4],W=380,x0=210,wi=W*r[3]/100;
    o+=tt(40,y+8,r[1],t-.4,24,"nm","start")+tt(150,y+7,"差 "+r[2],t-.2,15,"cl");
    o+=G(t,'<rect x="'+x0+'" y="'+(y-20)+'" width="'+W+'" height="40" rx="6" style="fill:#4F86C6"/>');
    if(wi>0)o+=G(t+.3,'<rect x="'+(x0+W-wi)+'" y="'+(y-20)+'" width="'+wi+'" height="40" rx="6" style="fill:#E8793B"/>');
    o+=tt(x0+W+16,y+7,r[3]===0?"0":"約"+(r[3]===75?"7〜8":"2")+"割",t+.5,19,"hv","start");});
  o+=G(.6,'<rect x="210" y="326" width="0" height="0"/>');
  o+=G(.8,'<rect x="210" y="286" width="16" height="14" style="fill:#4F86C6"/>')+tt(232,298,"共有結合の性質",.8,13,"cl","start")+G(.8,'<rect x="360" y="286" width="16" height="14" style="fill:#E8793B"/>')+tt(382,298,"イオン結合の性質",.8,13,"cl","start");
  o+=G(42,'<rect x="560" y="280" width="214" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(667,300,"差 約2以上 → イオン結合",42.4,14,"hv");
  return o;}},
/* 大学へ一歩: 双極子モーメント */
{d:62,caps:[[0,"ここから大学の化学へ少しだけ踏みこみます。電気の偏りの大きさは双極子モーメントという量で、実際にはかることができます。"],[12,"双極子モーメントは電気の量 q と、プラスとマイナスの間の距離 r の積です。単位はデバイ D です。"],[24,"もし、塩化水素が完全なイオン、H⁺ と Cl⁻ だったとします。電子1個分の電気 e と結合の長さ0.127ナノメートルから、約6.1デバイになります。"],[37,"ところが実測値は約1.1デバイです。"+FR("1.1","6.1")+"で約0.18。つまり、イオンの割合は約18パーセントです。"],[48,"電気陰性度の差から見積もった、約2割とよく合っています。"],[55,"なお、分子全体の極性も各結合の双極子モーメントを足し合わせて決まります。二酸化炭素は0、水は約1.9デバイです。"]],
 svg:function(){var o="";
  o+=tt(400,60,"双極子モーメント  μ = q × r",.6,19,"hv");
  o+=ion(130,150,22,"H",C10H,2,18)+ion(300,150,30,"Cl",C10Cl,2,22);
  o+=G(8,tt(130,112,"+q",8,16,"hv")+tt(300,106,"−q",8,16,"hv"));
  o+=G(12,'<line x1="130" y1="200" x2="300" y2="200" style="stroke:var(--ink);stroke-width:2"/><line x1="130" y1="192" x2="130" y2="208" style="stroke:var(--ink);stroke-width:2"/><line x1="300" y1="192" x2="300" y2="208" style="stroke:var(--ink);stroke-width:2"/>')+tt(215,228,"r(結合の長さ 0.127 nm)",12.4,14,"nm");
  o+=G(24,'<rect x="440" y="86" width="340" height="40" rx="10" style="fill:var(--accent-soft)"/>')+tt(610,112,"完全なイオンなら  μ = e × r ≈ 6.1 D",24.4,15,"nm");
  o+=G(37,'<rect x="440" y="136" width="340" height="40" rx="10" style="fill:var(--accent-soft)"/>')+tt(610,162,"実測値  μ ≈ 1.1 D",37.4,16,"nm");
  o+=fe12(560,204,"","1.1","6.1",38.6,17,"var(--ink)")+tt(620,210,"≈ 0.18",38.9,18,"hv","start");
  o+=G(40,'<rect x="80" y="262" width="380" height="30" rx="6" style="fill:#4F86C6"/><rect x="'+(80+380*.82)+'" y="262" width="'+(380*.18)+'" height="30" rx="6" style="fill:#E8793B"/>')+tt(270,284,"共有結合の性質 約82%",40.4,13,"nm")+tt(80+380*.91,254,"約18%",40.6,14,"hv");
  o+=tt(640,254,"イオン結合性",40.8,13,"cl")+G(48,'<rect x="480" y="262" width="290" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(625,283,"電気陰性度の見積もり 約2割 と一致",48.4,13,"hv");
  o+=G(55.5,tt(610,236,"CO₂ … 0 D ・ H₂O … 約1.9 D",55.5,14,"cl"));
  return o;}},
/* 水に溶けると */
{d:44,caps:[[0,"では、塩化水素はなぜ、水に溶けるとイオンになるのでしょうか。"],[7,"塩化水素が水に溶けると水分子のはたらきで、共有電子対が完全に塩素のほうへ移ります。水素は水素イオン、塩素は塩化物イオンになります。"],[20,"水素イオンは水分子の非共有電子対と、配位結合して、オキソニウムイオンになります。"],[31,"塩化水素はもともと共有結合でできた分子です。水に溶けたときだけ、イオンになります。"]],
 svg:function(){var o="",cy=160;
  o+=efm("HCl",100,cy,1.15,{a:.5,s:.8,h:1,l:1.2})+tt(100,224,"HCl",.6,17,"nm");
  o+=tt(210,cy+8,"+",.6,26,"nm")+efm("H2O",300,cy,1.15,{a:.7,s:.9,l:1.1})+tt(300,224,"H₂O",.7,17,"nm");
  o+=arr1(380,cy,440,9);
  o+=tt(410,cy-18,"水に溶ける",9.2,14,"cl");
  /* Cl- */
  var cl=efm("Clm",520,cy,1.15,{a:10,l:10.4})+G(10,'<path d="M486 '+(cy-44)+' L478 '+(cy-44)+' L478 '+(cy+44)+' L486 '+(cy+44)+' M556 '+(cy-44)+' L564 '+(cy-44)+' L564 '+(cy+44)+' L556 '+(cy+44)+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(582,cy-44,"−",10.2,24,"hv")+tt(520,224,"Cl⁻",10.4,17,"nm");
  o+=cl+G(11,'<ellipse cx="'+(520-25*1.15)+'" cy="'+cy+'" rx="9" ry="14" style="fill:none;stroke:#E8742A;stroke-width:2.4;stroke-dasharray:4 3"/>')+tt(520,262,"共有電子対 → Cl の非共有電子対",11.4,13,"hv");
  var hx=690,hs=.95,hy=cy+6,bl=hx-64,br=hx+64;
  var h3=efm("H3O",hx,hy,hs,{a:20,s:20.4,l:20.8,h:21})+G(20,'<path d="M'+(bl+8)+' '+(hy-64)+' L'+bl+' '+(hy-64)+' L'+bl+' '+(hy+48)+' L'+(bl+8)+' '+(hy+48)+' M'+(br-8)+' '+(hy-64)+' L'+br+' '+(hy-64)+' L'+br+' '+(hy+48)+' L'+(br-8)+' '+(hy+48)+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(br+12,hy-60,"+",20.2,24,"hv")+tt(hx,hy+76,"H₃O⁺",20.4,17,"nm")+tt(hx,hy+98,"配位結合",21,15,"hv");
  o+=h3;
  o+=G(.6,tt(300,300,"HCl + H₂O → Cl⁻ + H₃O⁺",.6,16,"cl"));
  return o;}},
{d:30,caps:[[0,"補足のまとめです。"],[4,"塩化水素は非金属どうしの共有結合でできた分子です。"],[12,"電気陰性度の差が大きいほど、電子は偏り、イオン結合の性質が強くなります。"],[21,"塩化水素は水に溶けたときだけ、電子対が塩素に移り、水素イオンと塩化物イオンになります。"]],
 svg:function(){var R=[["HCl の結合","水素と塩素は非金属 → 共有結合(分子)",4],["電気陰性度の差","大きいほど 電子が偏る ・ イオン結合の性質が強い",12],["水に溶けると","HCl → H⁺ + Cl⁻(H⁺ は H₃O⁺ に)",21]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,22,"nm","start")+tt(250,y+40,r[1],r[2]+.5,18,"cl","start");});
  return o;}}
);
addHd2(L10S2,2,[[0,999,"結合の極性"]]);
addHd2(L10S2,3,[[0,999,"イオン結合との連続"]]);
addHd2(L10S2,5,[[0,999,"配位結合の見直し"]]);
addHd2(L10S2,6,[[0,999,"まとめ"]]);
addHd2(L10S2,4,[[0,999,"双極子モーメント"]]);
/* ========== 第11回 金属結合と結晶 ========== */
var E11="#3F7FD0";
function el11(x,y,t,dur,mx,my){return G(t,'<g class="jit" style="--d:'+t+'s;--dur:'+dur+'s;--mx:'+mx+'px;--my:'+my+'px"><circle cx="'+x+'" cy="'+y+'" r="5.2" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g>');}
var L11=[
{d:6,caps:[[0,"第11回は金属結合と結晶の種類をまとめます。"]],svg:title1("金属結合と結晶")},
/* 1 金属結合のでき方 */
{d:58,caps:[[0,"金属の原子は価電子を放しやすい性質があります。たとえば、ナトリウムの価電子は1個です。"],[14,"金属の原子がたくさん集まると価電子はもとの原子から離れて、結晶全体を自由に動きまわります。この電子を自由電子といいます。"],[30,"電子を放した原子は陽イオンになります。"],[40,"この金属の陽イオンと自由電子の間の静電気的な引力による結合が、金属結合です。"],[50,"自由電子はどの原子のものでもなく、結晶全体で共有されています。"]],
 svg:function(){var o="",r=rnd(11),i,j,n=0,A="",C="",EL="",sp=60,R0=21,cols=6,rows=3,xs0=250,ys0=110;
  for(j=0;j<rows;j++)for(i=0;i<cols;i++){var x=xs0+i*sp,y=ys0+j*sp,up=(i%2===0),ex=x+16,ey=y+(up?-12:12),lane=up?-18:18;
    A+=ion(x,y,R0,"Na",AC.Na,.5+n*.08,17);
    C+=ion(x,y,R0,"Na⁺",C_CAT,14.6,16);
    var dir=r()<.5?-1:1,avail=dir>0?(572-ex):(ex-228),rx=dir*Math.round(Math.min(230,avail)*(.55+r()*.45)),px=(2.6+r()*2.4).toFixed(2),ph=(r()*1.2).toFixed(2);
    EL+=G(1+n*.08,'<g class="trv" style="--d:14s;--dur:2.6s;--mx:0px;--my:'+lane+'px"><g class="bx" style="--d:16.8s;--px:'+px+'s;--rx:'+rx+'px;--ph:'+ph+'s"><circle cx="'+ex+'" cy="'+ey+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g></g>');n++;}
  o+=G(14.2,'<rect x="215" y="65" width="370" height="210" rx="26" style="fill:rgba(63,127,208,.08);stroke:rgba(63,127,208,.38);stroke-width:1.6"/>');
  o+=ko(14.4,A)+C+EL;
  o+=G(.6,tt(400,38,"ナトリウムの結晶",.6,17,"hv"));
  o+=ko(14,G(.9,'<circle cx="300" cy="326" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/>')+tt(312,331,"価電子(1個)",.9,13,"cl","start"));
  o+=ko(40.5,G(18,'<rect x="215" y="288" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"自由電子 … 結晶全体を 動きまわる",18.4,15,"hv"));
  o+=G(31,'<circle cx="262" cy="326" r="8" style="fill:'+C_CAT+';stroke:var(--ink);stroke-width:1.4"/><circle cx="470" cy="326" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/>')+tt(276,331,"Na⁺ … 金属の陽イオン",31,13,"cl","start")+tt(482,331,"自由電子",31,13,"cl","start");
  o+=G(41,'<rect x="130" y="288" width="540" height="30" rx="15" style="fill:var(--accent);opacity:.18"/>')+tt(400,309,"金属陽イオン と 自由電子 の 静電気的な引力 = 金属結合",41.4,15,"hv");
  return o;}},
/* 2 電気と熱 */
{d:52,caps:[[0,"金属に電圧をかけると自由電子が一方向に動きます。このため、金属は電気をよく通します。これを電気伝導性といいます。"],[16,"また、金属の一部を熱するとそこの自由電子が、激しく動き、熱を全体に運びます。このため、熱もよく伝えます。これを熱伝導性といいます。"],[34,"金属は自由電子が光を反射するので特有の輝きをもちます。これが金属光沢です。"]],
 svg:function(){var sp=60,R0=21,cols=6,rows=3,xs0=250,ys0=110,i,j,k,A="",B="",o="";
  var back=function(t,fill,stroke){return G(t,'<rect x="215" y="65" width="370" height="210" rx="26" style="fill:'+fill+';stroke:'+stroke+';stroke-width:1.6"/>');};
  var lat=function(t,vib){var s="";for(j=0;j<rows;j++)for(i=0;i<cols;i++){var x=xs0+i*sp,y=ys0+j*sp;
    s+=vib?G(t,'<g class="vib" style="--d:'+t+'s;--dur:'+(.1+i*.035).toFixed(2)+'s;--ax:'+(4.4-i*.7).toFixed(1)+'px;--ay:'+(4.4-i*.7).toFixed(1)+'px">'+ion(x,y,R0,"M⁺",C_CAT,0,15)+'</g>'):ion(x,y,R0,"M⁺",C_CAT,t,15);}return s;};
  /* 電気 */
  A+=tt(400,38,"電気を通す(電気伝導性)",.4,17,"hv")+back(.5,"rgba(63,127,208,.08)","rgba(63,127,208,.38)")+lat(.7,false);
  A+=G(1,'<rect x="150" y="70" width="14" height="200" rx="7" style="fill:#E0554F;stroke:var(--ink);stroke-width:1.4"/><rect x="636" y="70" width="14" height="200" rx="7" style="fill:#3F7FD0;stroke:var(--ink);stroke-width:1.4"/>')+tt(157,296,"−",1,26,"hv")+tt(643,296,"+",1,26,"hv");
  for(k=0;k<4;k++)for(i=0;i<3;i++)A+=G(3,'<g class="mv" style="--d:'+(2+k*.45+i*.05).toFixed(2)+'s;--dur:2.4s;--mx:120px;--my:0px"><circle cx="'+(232+i*120)+'" cy="'+(80+k*60)+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g>');
  A+=G(5,'<rect x="215" y="288" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"自由電子が 一方向に動く → 電流",5,15,"hv");
  o+=ko(15.6,A);
  /* 熱 */
  B+=tt(400,38,"熱を伝える(熱伝導性)",16.4,17,"hv");
  B+=G(16.6,'<defs><linearGradient id="hg11b" x1="0" x2="1"><stop offset="0" stop-color="#E8553B" stop-opacity=".5"/><stop offset="1" stop-color="#E8553B" stop-opacity=".02"/></linearGradient></defs><rect x="215" y="65" width="370" height="210" rx="26" style="fill:url(#hg11b);stroke:rgba(232,85,59,.4);stroke-width:1.6"/>');
  B+=lat(16.8,true);
  B+=tt(180,175,"高温",16.8,16,"hv")+tt(620,175,"低温",16.8,16,"hv");
  for(k=0;k<4;k++)for(i=0;i<3;i++)B+=G(18,'<g class="mv" style="--d:'+(18+k*.3).toFixed(2)+'s;--dur:'+(.9+i*.55).toFixed(2)+'s;--mx:'+(110-i*20)+'px;--my:'+((k%2?1:-1)*10)+'px"><circle cx="'+(232+i*120)+'" cy="'+(80+k*60)+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g>');
  B+=G(20,'<rect x="170" y="288" width="460" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"熱いところの 電子が 激しく動いて 熱を運ぶ",20,15,"hv");
  o+=ko(33.4,B);
  /* 光沢 */
  o+=tt(400,38,"金属光沢",34,17,"hv");
  o+=G(34.4,'<defs><linearGradient id="mt11" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAFBFB"/><stop offset=".45" stop-color="#9FAAB1"/><stop offset=".6" stop-color="#EEF1F2"/><stop offset="1" stop-color="#8C979D"/></linearGradient></defs><polygon points="190,196 610,196 650,166 230,166" style="fill:#F4F7F8;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/><rect x="190" y="196" width="420" height="44" rx="4" style="fill:url(#mt11);stroke:var(--ink);stroke-width:1.6"/><polygon points="610,196 650,166 650,210 610,240" style="fill:#8C979D;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/><polygon points="230,170 330,170 300,194 200,194" style="fill:#fff;opacity:.7"/>');
  o+=G(36,'<line x1="400" y1="176" x2="400" y2="76" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4"/><path d="M140 66 L398 174" style="fill:none;stroke:#F2A81E;stroke-width:4;stroke-linecap:round"/><path d="M398 174 L380.9 173.3 L385.5 162.3Z" style="fill:#F2A81E"/><path d="M402 174 L660 66" style="fill:none;stroke:#F2A81E;stroke-width:4;stroke-linecap:round;stroke-dasharray:1 0"/><path d="M660 66 L647.5 77.7 L642.9 66.7Z" style="fill:#F2A81E"/>')+tt(140,56,"入射光",36,15,"hv","start")+tt(660,56,"反射光",37,15,"hv","end");
  o+=G(38,'<rect x="215" y="272" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,293,"自由電子が 光を反射する",38,15,"hv");
  return o;}}
];
/* 3 電気・熱の伝わりやすさ(順位) */
var RANK11={d:48,caps:[[0,"金属の電気の通しやすさ、電気伝導性を、比べてみましょう。"],[8,"いちばん高いのは銀 Ag で、つぎに銅 Cu、金 Au、アルミニウム Al の順です。鉄 Fe はこれらよりずっと低くなります。"],[24,"熱の伝わりやすさ、熱伝導性も同じ順です。銀、銅、金、アルミニウムの順に高くなります。"],[38,"銅は銀の次に電気をよく通し、安いので電線に使われます。"]],
 svg:function(){var o="",D=[["銀 Ag","#C9D3D9",[100,100]],["銅 Cu","#DB8D5E",[95,93]],["金 Au","#EBC84A",[72,74]],["アルミニウム Al","#B0BDC6",[60,55]],["鉄 Fe","#7F8B93",[16,19]]],P=[["電気伝導性",30,2,0],["熱伝導性",420,24,1]];
  P.forEach(function(p){var px=p[1],t0=p[2],k=p[3];
    o+=cardR(px-10,40,370,262,t0-.2)+tt(px+175,74,p[0],t0,19,"hv")+tt(px+175,96,"銀を100とした比",t0+.2,13,"cl");
    D.forEach(function(d,idx){var y=116+idx*34,v=d[2][k],t=t0+(k?0:6)+idx*.6;
      o+=tt(px+116,y+17,d[0],t,14,"nm","end")+G(t,'<rect x="'+(px+124)+'" y="'+y+'" width="190" height="22" rx="11" style="fill:#EEF1F2"/>')+'<rect class="grow" x="'+(px+124)+'" y="'+y+'" width="'+(v*1.9).toFixed(0)+'" height="22" rx="11" style="--d:'+(t+.3).toFixed(1)+'s;fill:'+d[1]+';stroke:var(--ink);stroke-width:1.3"/>'+tt(px+322,y+17,v,t+.6,14,"hv","start");});});
  o+=G(38,'<rect x="170" y="308" width="460" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(400,327,"銅は 安くて よく通すので 電線に使われる",38.4,14,"hv");
  return o;}};
L11.splice(3,0,RANK11);
addHd2(L11,3,[[0,999,"電気・熱の伝わりやすさ"]]);
L11.splice(L11.length,0,
/* 4 展性・延性 */
{d:58,caps:[[0,"金属に力を加えて、原子の層をずらしてみます。"],[8,"金属では原子の位置がずれても自由電子が全体をつつんで結合を、保ちつづけます。"],[20,"このため、金属は割れずに薄く広がります。これを展性といいます。また、細くのびます。これを延性といいます。"],[34,"一方、イオン結晶では層がずれると同じ電荷のイオンが向き合います。"],[44,"すると、静電気的な反発がはたらき、結晶は割れてしまいます。"]],
 svg:function(){var o="",i,A="",B="";
  A+=tt(205,44,"金属",.4,18,"hv")+tt(595,44,"イオン結晶(NaCl)",.4,18,"hv");
  for(i=0;i<4;i++){A+=ion(105+i*55,150,21,"M⁺",C_CAT,.6,13);A+=G(.6,'<g class="trv" style="--d:3s;--dur:3s;--mx:55px;--my:0px">'+ion(105+i*55,205,21,"M⁺",C_CAT,0,13)+'</g>');}
  for(i=0;i<4;i++)A+=el11(120+i*55,178,1,.5,10,6);
  A+=G(3,'<path d="M60 238 L350 238" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>');
  A+=G(8.4,'<rect x="85" y="125" width="240" height="105" rx="16" style="fill:none;stroke:'+E11+';stroke-width:2.2;stroke-dasharray:5 4"/>')+tt(205,262,"自由電子が つつむ → 結合は保たれる",9,14,"hv");
  A+=G(20,tt(205,292,"→ 展性・延性(割れずに のびる)",20,15,"cl"));
  for(i=0;i<4;i++){var c=i%2?[C_AN,"Cl⁻"]:[C_CAT,"Na⁺"],d=i%2?[C_CAT,"Na⁺"]:[C_AN,"Cl⁻"];
    B+=ion(505+i*55,150,21,c[1],c[0],.6,13);
    B+=G(.6,'<g class="trv" style="--d:34s;--dur:3s;--mx:55px;--my:0px">'+ion(505+i*55,205,21,d[1],d[0],0,13)+'</g>');}
  B+=G(37.6,'<path d="M590 176 L610 176" style="stroke:#D64545;stroke-width:3"/>')+tt(600,262,"同じ電荷が 向き合う → 反発",44,14,"hv");
  B+=G(44,'<path d="M640 168 L620 188 L640 190 L624 212" style="fill:none;stroke:#D64545;stroke-width:4;stroke-linecap:round"/>')+tt(600,292,"→ 割れる",46,15,"cl");
  o+=A+B;
  return o;}},
/* 5 結晶の4分類 */
{d:64,caps:[[0,"ここまでで結晶の種類が四つそろいました。まとめましょう。"],[6,"イオン結晶は陽イオンと陰イオンがイオン結合でできた結晶です。融点は高く、固体では電気を通しませんが液体や、水溶液にすると通します。"],[20,"分子結晶は分子が分子間力で集まった結晶です。融点は低く、電気を通しません。"],[32,"共有結合の結晶は原子が共有結合でつながった結晶です。融点が非常に高く、ふつうは電気を通しません。"],[46,"金属結晶は金属の陽イオンと自由電子による、金属結合の結晶です。固体でも電気を通します。"]],
 svg:function(){var H=["結晶","例","構成粒子と結合","融点","電気"],X=[40,170,260,520,650],R=[["イオン結晶","NaCl","陽・陰イオン(イオン結合)","高い","液体・水溶液で〇",6],["分子結晶","CO₂ ・ I₂","分子(分子間力)","低い","×",20],["共有結合の結晶","C ・ SiO₂","原子(共有結合)","非常に高い","×(黒鉛は〇)",32],["金属結晶","Fe ・ Cu","金属陽イオン+自由電子","さまざま","固体でも〇",46]],o="";
  H.forEach(function(h,i){o+=tt(X[i],60,h,.4,14,"cl","start");});
  R.forEach(function(r,j){var y=70+j*64,t=r[5];o+=cardR(24,y,752,56,t);
    o+=tt(X[0],y+35,r[0],t+.2,16,"nm","start")+tt(X[1],y+35,r[1],t+.5,15,"hv","start")+tt(X[2],y+35,r[2],t+.8,14,"cl","start")+tt(X[3],y+35,r[3],t+1.1,15,"cl","start")+tt(X[4],y+35,r[4],t+1.4,14,"cl","start");});
  return o;}},
/* 6 見分け方 */
{d:52,caps:[[0,"物質がどの結晶かは次の順で見分けられます。"],[8,"まず、金属元素だけでできていれば、金属結晶です。"],[18,"金属元素と非金属元素の組み合わせなら、イオン結晶です。"],[28,"非金属元素だけなら、分子をつくるかどうかで分かれます。分子をつくれば、分子結晶、つくらなければ、共有結合の結晶です。"],[42,"ダイヤモンドや、二酸化ケイ素は後者です。"]],
 svg:function(){var o="",LC="#5B6B73",bx=function(x,y,w,h,s,t,c){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" style="fill:'+(c||"var(--accent-soft)")+';stroke:var(--ink);stroke-width:1.6"/>')+tt(x+w/2,y+h/2+5,s,t+.2,15,"nm");};
  o+=bx(290,34,180,40,"どんな元素から?",.4);
  o+=line1(380,74,380,100,.8,LC,2.2);
  o+=line1(380,100,150,100,8,LC,2.2)+line1(150,100,150,124,8,LC,2.2)+line1(380,100,380,124,18,LC,2.2)+line1(380,100,620,100,28,LC,2.2)+line1(620,100,620,124,28,LC,2.2);
  o+=bx(60,124,180,42,"金属元素だけ",8.4)+bx(290,124,180,42,"金属 + 非金属",18.4)+bx(530,124,180,42,"非金属だけ",28.4);
  o+=line1(150,166,150,232,10,LC,2.2)+bx(75,232,150,42,"金属結晶",10.4,"#F4C95D");
  o+=line1(380,166,380,232,20,LC,2.2)+bx(305,232,150,42,"イオン結晶",20.4,"#7FCB8E");
  o+=line1(620,166,620,184,29,LC,2.2)+line1(545,184,705,184,29.4,LC,2.2)+line1(545,184,545,232,30,LC,2.2)+line1(705,184,705,232,42,LC,2.2);
  o+=tt(537,214,"分子をつくる",30.4,13,"cl","end")+tt(713,214,"つくらない",42.4,13,"cl","start");
  o+=bx(480,232,130,42,"分子結晶",31,"#7FB6E0")+bx(630,232,150,42,"共有結合の結晶",43,"#E8793B");
  o+=tt(150,298,"Fe ・ Cu ・ Na",11,14,"cl")+tt(380,298,"NaCl ・ MgO",21,14,"cl")+tt(545,298,"CO₂ ・ I₂",32,14,"cl")+tt(705,298,"C ・ SiO₂",44,14,"cl");
  return o;}},
/* 7 まとめ */
{d:34,caps:[[0,"第11回のまとめです。"],[4,"金属結合は金属の陽イオンと自由電子による結合です。"],[14,"自由電子のはたらきで電気や熱をよく通し、展性、延性、金属光沢をもちます。"],[24,"結晶はイオン結晶、分子結晶、共有結合の結晶、金属結晶の四つに分けられます。"]],
 svg:function(){var R=[["金属結合","金属陽イオン と 自由電子の静電気的な引力",4],["金属の性質","電気・熱をよく通す ・ 展性・延性 ・ 金属光沢",14],["結晶の4種類","イオン ・ 分子 ・ 共有結合 ・ 金属",24]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,21,"nm","start")+tt(250,y+40,r[1],r[2]+.5,16,"cl","start");});
  return o;}}
);
addHd2(L11,1,[[0,999,"金属結合"]]);
addHd2(L11,2,[[0,999,"金属の性質"]]);
addHd2(L11,4,[[0,999,"展性・延性"]]);
addHd2(L11,5,[[0,999,"結晶の4種類"]]);
addHd2(L11,6,[[0,999,"結晶の見分け方"]]);
addHd2(L11,7,[[0,999,"まとめ"]]);
/* ========== 補11 ファン・アルケル・ケテラーの三角形【発展・補足】 ========== */
function X11(m){return 100+(m-.8)*137.5;}
function Y11(d){return 285-d*71;}
function ax11(t){var o="";
  o+=G(t,'<line x1="100" y1="285" x2="560" y2="285" style="stroke:var(--ink);stroke-width:2"/><line x1="100" y1="285" x2="100" y2="40" style="stroke:var(--ink);stroke-width:2"/>');
  [1,2,3,4].forEach(function(v){o+=G(t,'<line x1="'+X11(v).toFixed(1)+'" y1="285" x2="'+X11(v).toFixed(1)+'" y2="290" style="stroke:var(--ink);stroke-width:1.5"/>')+tt(X11(v).toFixed(1),304,v,t,12,"cl");});
  [0,1,2,3].forEach(function(v){o+=G(t,'<line x1="95" y1="'+Y11(v).toFixed(1)+'" x2="100" y2="'+Y11(v).toFixed(1)+'" style="stroke:var(--ink);stroke-width:1.5"/>')+tt(88,Y11(v)+4,v,t,12,"cl","end");});
  o+=tt(572,290,"平均 χ →",t+.3,12,"cl","start")+tt(20,150,"差",t+.3,12,"cl","start")+tt(20,168,"Δχ ↑",t+.3,12,"cl","start");
  return o;}
function tri11(t,op){return G(t,'<polygon points="'+X11(.8).toFixed(1)+','+Y11(0)+' '+X11(4).toFixed(1)+','+Y11(0)+' '+X11(2.4).toFixed(1)+','+Y11(3.3).toFixed(1)+'" style="fill:var(--accent);fill-opacity:'+(op||.12)+';stroke:var(--accent);stroke-width:2.4"/>');}
function pt11(d,m,lab,t,col,dx,dy,an){var x=X11(m),y=Y11(d);return G(t,'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="6.5" style="fill:'+(col||"#E8793B")+';stroke:var(--ink);stroke-width:1.5"/>')+tt((x+dx).toFixed(1),(y+dy).toFixed(1),lab,t+.2,13,"hv",an||"start");}
var L11S=[
{d:6,caps:[[0,"第11回の補足です。結合の三つの種類を一枚の図にまとめてみます。"]],svg:title1("ファン・アルケル・ケテラーの三角形")},
/* 1 三つの極 */
{d:52,caps:[[0,"結合を金属結合、イオン結合、共有結合に分けてきました。ですが実際の物質はきれいに三つに分かれるわけでは、ありません。"],[12,"そこで、結合を一枚の図に表したのがファン・アルケル・ケテラーの三角形です。"],[22,"横軸は二つの原子の電気陰性度の平均。縦軸は結びつく二つの原子の電気陰性度の差です。"],[34,"三角形の三つの頂点が金属結合、イオン結合、共有結合の極にあたります。"],[44,"物質はこの三角形の中のどこかに位置します。"]],
 svg:function(){var o=ax11(.5)+tri11(23,.12);
  o+=G(23,tt(440,26,"二つの原子の 電気陰性度から 位置が決まる",23,14,"cl"));
  o+=G(34,'<circle cx="'+X11(.8).toFixed(1)+'" cy="'+Y11(0)+'" r="9" style="fill:#F4C95D;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+X11(4).toFixed(1)+'" cy="'+Y11(0)+'" r="9" style="fill:#7FB6E0;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+X11(2.4).toFixed(1)+'" cy="'+Y11(3.3).toFixed(1)+'" r="9" style="fill:#7FCB8E;stroke:var(--ink);stroke-width:1.6"/>');
  o+=tt(X11(.8)+14,Y11(0)-20,"金属結合の極",34.4,16,"hv","start")+tt(X11(4)-4,Y11(0)-20,"共有結合の極",34.6,16,"hv","end")+tt(X11(2.4)+18,Y11(3.3)+6,"イオン結合の極",34.8,16,"hv","start");
  o+=G(36,tt(580,120,"金属結合 … 小さい × 小さい",36,13,"cl","start"));
  o+=G(36.6,tt(580,150,"共有結合 … 大きい × 大きい",36.6,13,"cl","start"));
  o+=G(37.2,tt(580,180,"イオン結合 … 小さい × 大きい",37.2,13,"cl","start"));
  return o;}},
/* 2 座標の決め方 */
{d:56,caps:[[0,"座標の決め方を塩化ナトリウムで確かめます。ナトリウムの電気陰性度は0.9、塩素は3.2です。"],[14,"差は3.2−0.9で2.3。平均は"+FR("0.9 + 3.2","2")+"で、2.05です。"],[30,"横軸が平均の2.05、縦軸が差の2.3の点が塩化ナトリウムです。"],[40,"イオン結合の極に近いところに位置します。"],[48,"同じ原子どうしの塩素分子は差が0で横軸の上、共有結合の極の近くです。"]],
 svg:function(){var o=ax11(.3)+tri11(.6,.1);
  o+=G(2,'<rect x="570" y="60" width="210" height="150" rx="12" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:1.4"/>')+tt(675,86,"NaCl",2.2,17,"hv")+tt(675,112,"Na 0.9 ・ Cl 3.2",3,14,"nm");
  o+=G(14,tt(675,142,"差 Δχ = 3.2 − 0.9 = 2.3",14,14,"hv"))+G(20,fe12(580,164,"平均 χ =","0.9 + 3.2","2",20,13,"var(--ink)")+tt(700,168,"= 2.05",20.3,14,"hv","start"));
  o+=G(28,'<line x1="'+X11(2.05).toFixed(1)+'" y1="285" x2="'+X11(2.05).toFixed(1)+'" y2="'+Y11(2.3).toFixed(1)+'" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 4"/><line x1="100" y1="'+Y11(2.3).toFixed(1)+'" x2="'+X11(2.05).toFixed(1)+'" y2="'+Y11(2.3).toFixed(1)+'" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 4"/>');
  o+=pt11(2.3,2.05,"NaCl",30,"#E8793B",10,-8);
  o+=G(48,tt(675,200,"Cl₂ は Δχ=0 → 横軸の上",48,13,"cl"));
  o+=pt11(0,3.2,"Cl₂",48.4,"#7FB6E0",0,-14,"middle");
  return o;}}
];
askAdd(L11S,ask({ans:"金属と共有結合の間",q:"ケイ素 Si は三角形のどのあたりにあるでしょうか。|ケイ素の電気陰性度は1.9です。",cap:"ケイ素の電気陰性度は1.9です。ケイ素どうしの結合は三角形のどのあたりに、位置するでしょうか。考えてみましょう。",
 ac:"答えは金属結合と共有結合の間です。ケイ素どうしでは差が0なので横軸の上にあります。両極の真ん中は2.4あたり。ケイ素の1.9はそれより少し、金属寄りで半導体の性質を示します。炭素や硫黄は2.6で真ん中を少し越えて、共有結合の側です。",
 figQ:function(r){return ko(r,'<g transform="translate(6,108) scale(.6)">'+ax11(.3)+tri11(.5,.12)+'</g>'+tt(465,150,"Si ・ Si",.6,24,"nm")+tt(465,190,"電気陰性度 1.9",.9,19,"hv")+tt(465,226,"差 Δχ = 0 、平均 χ = 1.9",1.4,15,"cl")+tt(465,272,"三角形の どこ?",1.8,19,"hv"));},
 figA:function(r){return '<g transform="translate(6,108) scale(.6)">'+ax11(0)+tri11(0,.12)+G(r,'<line x1="'+X11(2.4).toFixed(1)+'" y1="285" x2="'+X11(2.4).toFixed(1)+'" y2="'+Y11(3.3).toFixed(1)+'" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:6 5"/>')+tt(X11(2.4).toFixed(1),Y11(1.6).toFixed(1),"中央",r+.2,15,"cl")+pt11(0,1.9,"Si",r+.5,"#E8793B",0,-18,"middle")+pt11(0,2.6,"C・S",r+1.8,"#7FB6E0",0,-18,"middle")+'</g>'+tt(395,215,"Si 1.9 … 中央(2.4)より 少し金属寄り",r+1,15,"hv","start")+tt(395,250,"C・S 2.6 … 中央を少し越え 共有結合寄り",r+1.8,15,"hv","start")+tt(395,285,"→ Si は 半導体の性質",r+2.6,15,"cl","start");}}),3);
L11S.splice(L11S.length,0,
/* 4 物質を並べる */
{d:62,caps:[[0,"いろいろな物質をこの図にのせてみます。横軸の上には同じ原子どうしの物質が、並びます。"],[12,"下からナトリウム、マグネシウム、アルミニウムは金属結合の極に近く、塩素は共有結合の極に近い位置です。"],[26,"その間にある、ケイ素は少し金属寄りの中間にあたり、半導体の性質を示します。リン、硫黄、炭素は2.2から2.6で共有結合の極に、近づいていきます。"],[40,"塩化水素と二酸化ケイ素は三角形の内側にあり、共有結合にイオン結合の性質がまじっています。"],[52,"塩化ナトリウムはイオン結合の極にいちばん近いところです。"]],
 svg:function(){var o=ax11(.3)+tri11(.6,.1);
  [["Na",.9,12],["Mg",1.3,12.4],["Al",1.6,12.8],["Si",1.9,26],["P",2.2,29],["C・S",2.6,29.6],["Cl₂",3.2,13.2]].forEach(function(p){o+=pt11(0,p[1],p[0],p[2],p[0]==="Si"?"#9AA5AB":(p[1]<1.7?"#F4C95D":"#7FB6E0"),0,-14,"middle");});
  o+=G(22,'<ellipse cx="'+((X11(.9)+X11(1.6))/2).toFixed(1)+'" cy="285" rx="68" ry="22" style="fill:none;stroke:#C98F1F;stroke-width:2;stroke-dasharray:4 3"/>')+tt(165,246,"金属",22.4,14,"hv");
  o+=G(26.6,tt(262,252,"↑ Si … 少し金属寄りの中間(半導体)",26.8,13,"hv","start"));
  o+=pt11(1.0,2.7,"HCl",41,"#7FB6E0",10,4)+pt11(1.5,2.65,"SiO₂",42,"#7FB6E0",10,-8);
  o+=pt11(2.3,2.05,"NaCl",52.4,"#E8793B",10,-8);
  o+=G(54,tt(675,120,"△ の 内側には",54,13,"cl")+tt(675,144,"二つの性質が まじった",54.4,13,"cl")+tt(675,168,"結合がある",54.8,13,"cl"));
  return o;}},
/* 5 まとめ */
{d:30,caps:[[0,"補足のまとめです。"],[4,"結合ははっきりと三つに分かれるわけでは、なく、連続的につながっています。"],[14,"ファン・アルケル・ケテラーの三角形は、二つの原子の電気陰性度の差と平均で結合の性質を位置として表します。"],[24,"三つの頂点が金属結合、イオン結合、共有結合の極です。"]],
 svg:function(){var R=[["連続的","結合は 三つにきれいに 分かれない",4],["三角形の座標","横軸 χ(平均) ・ 縦軸 Δχ(差)",14],["三つの極","金属結合 ・ イオン結合 ・ 共有結合",24]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(40,y,720,62,r[2])+tt(66,y+40,r[0],r[2]+.2,21,"nm","start")+tt(290,y+40,r[1],r[2]+.5,17,"cl","start");});
  return o;}}
);
addHd2(L11S,1,[[0,999,"結合の分類"]]);
addHd2(L11S,2,[[0,999,"電気陰性度の差と平均"]]);
addHd2(L11S,4,[[0,999,"物質をのせる"]]);
addHd2(L11S,5,[[0,999,"まとめ"]]);
/* ========== 第12回 原子量と物質量 ========== */
var CH12="#9AA0A6",H12="#BDE3F5",O12="#F0875A",Cl12="#8FD18C",Cl37="#F2B56B",NA12="#D9A3EE";
/* 質量数つきの元素記号 / N の添字A (小さい文字) */
function iso12(m,sym,sz){var d=(sz*.38).toFixed(1);return '<tspan dy="-'+d+'" font-size="'+(sz*.62).toFixed(1)+'">'+m+'</tspan><tspan dy="'+d+'" font-size="'+sz+'">'+sym+'</tspan>';}
function na12(rest,sz){var d=(sz*.2).toFixed(1);return 'N<tspan dy="'+d+'" font-size="'+(sz*.62).toFixed(1)+'">A</tspan><tspan dy="-'+d+'" font-size="'+sz+'">'+rest+'</tspan>';}
/* てんびん: 左右のさらは常に水平。ビームだけ傾く。L,R=さらにのせるもの(局所座標) */
function pan12(cx,W,html,tl,dur,a){return '<g style="transform-origin:'+cx+'px 120px;transform:rotate('+a+'deg)"><g class="tilt" style="--d:'+tl+'s;--dur:'+dur+'s;--a:'+(-a)+'deg;transform-origin:'+cx+'px 120px"><line x1="'+cx+'" y1="120" x2="'+(cx-W+8)+'" y2="185" style="stroke:#7C8B90;stroke-width:1.6"/><line x1="'+cx+'" y1="120" x2="'+(cx+W-8)+'" y2="185" style="stroke:#7C8B90;stroke-width:1.6"/><line x1="'+(cx-W)+'" y1="185" x2="'+(cx+W)+'" y2="185" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>'+html+'</g></g>';}
function bal12(t0,tl,dur,L,R){var W=62,a=8;
  return G(t0,'<path d="M400 120 L372 262 L428 262 Z" style="fill:#C9D1D5;stroke:var(--ink);stroke-width:1.4"/><line x1="340" y1="262" x2="460" y2="262" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/><g style="transform-origin:400px 120px;transform:rotate(-'+a+'deg)"><g class="tilt" style="--d:'+tl+'s;--dur:'+dur+'s;--a:'+a+'deg;transform-origin:400px 120px"><line x1="250" y1="120" x2="550" y2="120" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/>'+pan12(250,W,L,tl,dur,a)+pan12(550,W,R,tl,dur,a)+'</g></g><circle cx="400" cy="120" r="7" style="fill:var(--ink)"/>');}
/* 箱・雲・はかり */
function box12(cx,cy,w,h,t,n,col){var cols=Math.max(1,Math.floor((w-12)/12)),rows=Math.max(1,Math.floor((h-12)/12)),m=Math.min(n,cols*rows),k,o='<rect x="'+(cx-w/2)+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="8" style="fill:#FBF3DC;stroke:var(--ink);stroke-width:2"/><line x1="'+(cx-w/2)+'" y1="'+(cy-h/2+7)+'" x2="'+(cx+w/2)+'" y2="'+(cy-h/2+7)+'" style="stroke:var(--ink);stroke-width:1.2;opacity:.5"/>';
  for(k=0;k<m;k++){var row=rows-1-Math.floor(k/cols),c=k%cols;o+='<circle cx="'+(cx-w/2+6+(w-12)/cols*(c+.5)).toFixed(1)+'" cy="'+(cy-h/2+10+(h-16)/rows*(row+.5)).toFixed(1)+'" r="'+Math.min(4.6,(w-12)/cols/2.6).toFixed(1)+'" style="fill:'+(col||"#7FB6E0")+';stroke:var(--ink);stroke-width:.9"/>';}
  return G(t,o);}
function cloud12(cx,cy,s,t){var d=[[-22,2],[-6,-8],[12,0],[24,8],[-10,10],[4,12],[-24,12],[16,-6]],o='<rect x="-52" y="-40" width="108" height="80" rx="6" style="fill:#F4F9FD;stroke:var(--ink);stroke-width:2.2"/><path d="M-34 16 a14 14 0 0 1 2 -27 a20 20 0 0 1 38 -8 a17 17 0 0 1 28 14 a13 13 0 0 1 -6 21 Z" style="fill:#E3F0FA;stroke:var(--ink);stroke-width:2.2"/>';
  d.forEach(function(q,i){o+='<g class="jit" style="--d:'+t+'s;--dur:'+(.5+i*.07).toFixed(2)+'s;--mx:'+(4+i%3*2)+'px;--my:'+(3+i%2*3)+'px"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.2" style="fill:#7FB6E0;stroke:var(--ink);stroke-width:.8"/></g>';});
  return G(t,'<g transform="translate('+cx+' '+cy+') scale('+s+')">'+o+'</g>');}
function wl12(s,sz){s=String(s).replace(/<[^>]*>/g,"");var w=0,i;for(i=0;i<s.length;i++)w+=(s.charCodeAt(i)>255?1:.56)*sz;return w;}
function fr12(cx,cy,n,d,t,sz,col){var W=Math.max(wl12(n,sz),wl12(d,sz))+8;return G(t,'<line x1="'+(cx-W/2).toFixed(1)+'" y1="'+cy+'" x2="'+(cx+W/2).toFixed(1)+'" y2="'+cy+'" style="stroke:'+col+';stroke-width:1.6"/>')+tc12(cx,cy-4,n,t,sz,col)+tc12(cx,cy+sz,d,t,sz,col);}
function fe12(x,cy,lead,n,d,t,sz,col){var wl=wl12(lead,sz)+6,W=Math.max(wl12(n,sz),wl12(d,sz))+8;return tc12(x,cy+sz*.35,lead,t,sz,col,"start")+fr12(x+wl+W/2,cy,n,d,t,sz,col);}
function tc12(x,y,str,d,sz,col,an){return tt(x,y,str,d,sz,"hv",an).replace('style="--d','style="fill:'+col+';--d');}
function scaleS12(cx,y,reading,t){return G(t,'<rect x="'+(cx-80)+'" y="'+y+'" width="160" height="52" rx="10" style="fill:#DDE3E6;stroke:var(--ink);stroke-width:2"/><rect x="'+(cx-56)+'" y="'+(y+12)+'" width="112" height="28" rx="5" style="fill:#1F2D31"/><line x1="'+(cx-70)+'" y1="'+y+'" x2="'+(cx+70)+'" y2="'+y+'" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>')+tt(cx,y+33,reading,t+.4,19,"hv").replace('style="--d','style="fill:#9CF0B0;--d');}
/* 比計算の場面 */
function ratio12(c){return function(){var o="",A="",i;
  o+=tt(400,34,c.title,.4,17,"hv");
  A+=c.icon(8.4)+tt(260,112,c.f1,10,20,"nm","start")+tt(260,152,c.f2,12.5,20,"nm","start")+G(14.5,'<line x1="260" y1="176" x2="480" y2="176" style="stroke:var(--muted);stroke-width:1.2"/>')+tt(260,206,"1箱(1 mol)あたりの 関係",14.8,16,"hv","start");
  o+=ko(17.6,A);
  o+=tt(265,84,c.h[0],18,15,"cl")+tt(415,84,c.h[1],18.3,15,"cl");
  o+=tt(105,124,c.lab1||"1 mol(1箱)",18.6,15,"hv")+cardR(200,96,130,44,18.6)+tt(265,126,c.r1[0],18.9,20,"nm")+cardR(350,96,130,44,18.6)+tt(415,126,c.r1[1],19.2,18,"nm");
  o+=tt(105,218,"求める",19.6,15,"hv")+cardR(200,190,130,44,19.6)+tt(265,220,c.r2[0],19.9,20,"nm")+cardR(350,190,130,44,19.6)+ko(c.tAns,tt(415,220,"x",20.2,22,"hv"))+G(c.tAns,tt(415,220,c.ans,c.tAns,18,"hv"));
  o+=a10(265,148,265,184,c.tDiv,"#E8793B",3.4)+a10(415,148,415,184,c.tDiv+.5,"#E8793B",3.4)+tc12(282,176,"×",c.tDiv+.3,20,"#E8793B","start")+fr12(314,172,"1",c.div,c.tDiv+.3,18,"#E8793B")+tc12(432,176,"×",c.tDiv+.8,20,"#E8793B","start")+fr12(464,172,"1",c.div,c.tDiv+.8,18,"#E8793B");
  c.eq.forEach(function(e,i){o+=(e.length>2?fe12(505,100+i*40+(i>1?12:0),"x =",e[2],e[3],e[1],17,"var(--ink)"):tt(505,114+i*40,e[0],e[1],17,"nm","start"));});
  o+=G(c.tAns,'<rect x="498" y="232" width="280" height="40" rx="12" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.6"/>')+tt(638,260,"x = "+c.ans,c.tAns+.3,22,"hv");
  o+=box12(110,282,110,56,c.end.t,Math.round(28*c.end.frac*2),"#7FB6E0")+tt(190,280,c.end.lab,c.end.t+.5,16,"hv","start");
  return o;};}
var L12=[
{d:6,caps:[[0,"第12回は原子量と物質量です。化学基礎の計算の土台になる、大切な回です。ゆっくり、図で確かめていきましょう。"]],svg:title1("原子量と物質量")},
/* 1 相対質量 */
{d:62,caps:[[0,"原子は非常に小さく、非常に軽い粒子です。たとえば、炭素原子1個の質量は約2×10⁻²³ gです。このままでは使いにくいですね。"],[14,"そこで、質量数12の炭素原子の質量を12とし、これを基準として、ほかの原子の質量を相対的に表した値を使います。これを相対質量といいます。"],[28,"てんびんで考えましょう。炭素原子1個とつりあうのは水素原子12個です。つまり、水素の相対質量は約1です。"],[42,"酸素原子1個は水素原子16個とつりあいます。だから、酸素の相対質量は約16です。"],[54,"相対質量はくらべた値なので単位はありません。"]],
 svg:function(){var o="",A="",B="",L1="",R1="",L2="",R2="",k;
  A+=tt(400,46,"原子1個の質量",.5,17,"hv")+ion(130,170,30,"C",CH12,1,24)+tt(130,222,"炭素原子 1個",1.2,15,"cl");
  A+=tt(460,140,"約 2 × 10⁻²³ g",3,36,"hv")+tt(460,184,"0."+"0".repeat(22)+"2 g",6,15,"cl");
  A+=G(9,'<rect x="250" y="222" width="420" height="40" rx="20" style="fill:var(--accent);opacity:.16"/>')+tt(460,248,"1 g の炭素には 約 5 × 10²² 個の原子",9.4,17,"hv")+tt(460,290,"→ このままでは 使いにくい",12,17,"cl");
  o+=ko(13.8,A);
  B+=tt(400,46,"基準を決めて くらべる",14.4,17,"hv")+ion(170,160,56,iso12("12","C",34),CH12,15,34)+tt(170,244,"炭素12の原子 1個",15.4,15,"cl")+G(17,tt(170,274,"質量を ちょうど 12 とする",17,17,"hv"));
  B+=tt(520,96,"相対質量(くらべた値)",19.4,19,"hv")+ion(390,150,14,"H",H12,22,13)+tt(430,157,"水素 H … 約 1",22.4,20,"nm","start")+ion(390,204,22,"O",O12,24,18)+tt(430,211,"酸素 O … 約 16",24.4,20,"nm","start")+G(26.6,tt(520,262,"くらべた値なので 単位はない",26.6,16,"cl"));
  o+=ko(27.8,B);
  o+=tt(400,46,"てんびんで くらべる",28.2,17,"hv");
  L1=ion(250,165,20,"C",CH12,28.6,17);
  for(k=0;k<12;k++)R1+=ion(515+(k%6)*14,178-Math.floor(k/6)*14,7,"",H12,29.4+k*.35,1);
  o+=ko(41.6,bal12(28.4,33.8,2.2,L1,R1)+G(36.5,tt(400,300,"C 1個 = H 12個   →   水素の相対質量 ≈ 1",36.5,19,"hv")));
  L2=ion(250,159,26,"O",O12,42.6,20);
  for(k=0;k<16;k++)R2+=ion(501+(k%8)*14,178-Math.floor(k/8)*14,7,"",H12,43.4+k*.3,1);
  o+=bal12(42.2,48.4,2.2,L2,R2)+G(50,tt(400,300,"O 1個 = H 16個   →   酸素の相対質量 ≈ 16",50,19,"hv"));
  o+=G(55,'<rect x="230" y="62" width="340" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,83,"相対質量は くらべた値 → 単位なし",55.3,16,"hv");
  return o;}},
/* 2 同位体と原子量 */
{d:66,caps:[[0,"ところが自然界の塩素原子には質量数が35のものと37のものがあります。陽子の数が同じで中性子の数がちがう原子を、たがいに同位体といいます。"],[14,"存在する割合は質量数35の塩素が約75%、質量数37の塩素が約25%です。塩素原子100個を集めてみましょう。"],[26,"75個が35、25個が37。全体は35×75+37×25=3550。1個あたりの平均は"+FR("3550","100")+"=35.5です。"],[40,"式にすると35×0.75+37×0.25=35.5。これが塩素の原子量です。"],[52,"原子量は各同位体の相対質量と存在比から求めた、平均値です。周期表にはこの値がのっています。"]],
 svg:function(){var o="",A="",i,r,c,row,G1,x0=60,y0=72;
  A+=tt(400,46,"自然界の塩素原子",.5,17,"hv")+ion(250,170,48,iso12("35","Cl",26),Cl12,2,26)+ion(550,170,50,iso12("37","Cl",26),Cl37,5,26);
  A+=tt(250,244,"質量数 35",3.5,16,"nm")+tt(250,268,"陽子17・中性子18",4.5,13,"cl")+tt(550,244,"質量数 37",6,16,"nm")+tt(550,268,"陽子17・中性子20",7,13,"cl")+G(9,'<rect x="335" y="150" width="130" height="40" rx="20" style="fill:var(--accent);opacity:.18"/>')+tt(400,178,"同位体",9.3,19,"hv");
  o+=ko(13.8,A);
  o+=tt(150,46,"塩素原子 100個",14.2,16,"hv");
  for(row=0;row<10;row++){G1="";for(c=0;c<10;c++){i=row*10+c;G1+='<circle cx="'+(x0+c*22)+'" cy="'+(y0+row*22)+'" r="9" style="fill:'+(i<75?Cl12:Cl37)+';stroke:var(--ink);stroke-width:1.1"/>';}
    o+=G(14.6+row*.45,G1);}
  o+=G(20,'<circle cx="62" cy="298" r="7" style="fill:'+Cl12+';stroke:var(--ink);stroke-width:1.1"/><circle cx="190" cy="298" r="7" style="fill:'+Cl37+';stroke:var(--ink);stroke-width:1.1"/>')+tt(76,303,iso12("35","Cl",14)+" … 75個",20,14,"nm","start")+tt(204,303,iso12("37","Cl",14)+" … 25個",21.5,14,"nm","start");
  o+=tt(300,96,"全体の質量",26,15,"cl","start")+tt(300,128,"35 × 75 + 37 × 25",27,22,"nm","start")+tt(300,164,"= 2625 + 925 = 3550",31,22,"nm","start")+fe12(300,196,"","3550","100",35,22,"var(--ink)")+tt(372,206,"= 35.5",35.4,24,"hv","start");
  o+=G(40,'<rect x="300" y="222" width="360" height="70" rx="12" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.6"/>')+tt(480,250,"35 × 0.75 + 37 × 0.25",40.4,19,"nm")+tt(480,280,"= 26.25 + 9.25 = 35.5",43,19,"hv");
  o+=G(52,'<rect x="676" y="70" width="100" height="120" rx="10" style="fill:#EAF6EA;stroke:var(--ink);stroke-width:2"/>')+tt(726,98,"17",52.2,16,"cl")+tt(726,142,"Cl",52.4,36,"hv")+tt(726,174,"35.5",52.8,20,"hv")+tt(726,212,"原子量",53.4,15,"cl");
  return o;}},
/* 3 分子量・式量 */
{d:52,caps:[[0,"原子量を使うと分子の質量もくらべられます。分子を構成する原子の原子量の総和を、分子量といいます。"],[10,"水 H₂O は水素が2個と酸素が1個。1×2+16で18です。"],[22,"二酸化炭素 CO₂ は12+16×2で、44です。"],[32,"塩化ナトリウムのように分子をつくらない物質では、組成式を構成する原子の原子量の総和を使い、これを式量といいます。23+35.5=58.5です。"],[46,"分子量も式量も単位はありません。"]],
 svg:function(){var o="",C=[[145,"分子量","H₂O",10],[400,"分子量","CO₂",22],[655,"式量","NaCl",32]],k;
  C.forEach(function(c){var t=c[3];o+=cardR(c[0]-120,46,240,244,t-.4)+tt(c[0]-96,78,c[1],t,15,"cl","start")+tt(c[0]+96,80,c[2],t+.2,21,"hv","end");});
  o+=ballM("H2O",145,142,2.4,10.6)+G(11.6,tt(145,94,"16",11.6,17,"hv")+tt(104,200,"1",11.8,17,"hv")+tt(186,200,"1",12,17,"hv"));
  o+=G(14,tt(145,232,"1 × 2 + 16",14,19,"nm"))+G(17,tt(145,270,"= 18",17,26,"hv"));
  o+=ballM("CO2",400,146,2.0,22.6)+G(23.6,tt(400,108,"12",23.6,17,"hv")+tt(366,196,"16",23.8,17,"hv")+tt(434,196,"16",24,17,"hv"));
  o+=G(26,tt(400,232,"12 + 16 × 2",26,19,"nm"))+G(29,tt(400,270,"= 44",29,26,"hv"));
  o+=ion(620,146,30,"Na⁺",C_CAT,32.6,17)+ion(692,146,38,"Cl⁻",C_AN,32.8,19)+G(33.6,tt(620,200,"23",33.6,17,"hv")+tt(692,200,"35.5",33.8,17,"hv"));
  o+=G(37,tt(655,232,"23 + 35.5",37,19,"nm"))+G(40,tt(655,270,"= 58.5",40,26,"hv"));
  o+=G(46,'<rect x="240" y="298" width="320" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,319,"分子量・式量には 単位がない",46.3,15,"hv");
  return o;}},
/* 4 物質量 */
{d:84,caps:[[0,"原子や分子は数が多すぎて、1個ずつは数えられません。そこで、粒子の数をまとめて数える、新しい単位を使います。"],[10,"たとえば、鉛筆は12本を1ダースと数えますね。"],[20,"粒子も同じように箱に詰めて数えましょう。ばらばらの粒子を一つの箱に集めます。"],[28,"この箱に粒子が6.0×10²³個、入っているとき、これを1箱と数えます。"],[36,"化学ではこの1箱を1 mol(モル)と書きます。粒子6.0×10²³個の集団を1 molとして表した量を、物質量といいます。"],[48,"1 molあたりの粒子の数、6.0×10²³/molをアボガドロ定数といいます。"],[60,"6.0×10²³は6000垓。6のあとに0が23個もつく、ものすごく大きな数です。"],[72,"だから、モルは粒子を手で扱える量にまとめた単位です。個数は物質量×アボガドロ定数で求まります。"]],
 svg:function(){var o="",A="",B="",C="",D="",E="",F="",r=rnd(7),i,j,Q="#7FB6E0";
  A+=tt(400,46,"原子や分子は 小さすぎて 1個ずつ 数えられない",.5,17,"hv");
  for(i=0;i<70;i++){A+=G(.8+i*.03,'<g class="jit" style="--d:1s;--dur:'+(.3+r()*.4).toFixed(2)+'s;--mx:'+Math.round(r()*16-8)+'px;--my:'+Math.round(r()*16-8)+'px"><circle cx="'+Math.round(60+r()*680)+'" cy="'+Math.round(80+r()*200)+'" r="4.5" style="fill:'+Q+';stroke:var(--ink);stroke-width:1"/></g>');}
  A+=G(5,'<rect x="280" y="140" width="240" height="56" rx="28" style="fill:var(--bg,#fff);stroke:var(--accent);stroke-width:2.4"/>')+tt(400,177,"数えきれない!",5.3,26,"hv");
  o+=ko(9.8,A);
  B+=tt(400,46,"まとめて数える単位",10.2,17,"hv")+G(11,'<rect x="250" y="90" width="300" height="130" rx="14" style="fill:none;stroke:var(--accent);stroke-width:2.6;stroke-dasharray:6 5"/>');
  for(i=0;i<12;i++)B+=G(11.6+i*.2,'<rect x="'+(268+(i%6)*46)+'" y="'+(118+Math.floor(i/6)*54)+'" width="38" height="14" rx="3" style="fill:'+["#F2B42A","#E8793B","#4F86C6","#5DB37E"][i%4]+';stroke:var(--ink);stroke-width:1.2"/><polygon points="'+(268+(i%6)*46+38)+','+(118+Math.floor(i/6)*54)+' '+(268+(i%6)*46+48)+','+(125+Math.floor(i/6)*54)+' '+(268+(i%6)*46+38)+','+(132+Math.floor(i/6)*54)+'" style="fill:#F3D9B1;stroke:var(--ink);stroke-width:1"/>');
  B+=G(15,tt(400,258,"12本 = 1 ダース",15,24,"hv"));
  o+=ko(19.8,B);
  /* 粒子を箱に詰める → 1箱 → 1 mol */
  C+=tt(400,34,"粒子を 箱に詰めて 数える",20.2,17,"hv");
  C+=G(21,'<rect x="70" y="92" width="224" height="170" rx="10" style="fill:#FBF3DC;stroke:var(--ink);stroke-width:2.4"/><line x1="70" y1="102" x2="294" y2="102" style="stroke:var(--ink);stroke-width:1.2;opacity:.5"/>');
  for(i=0;i<110;i++){var sx=330+r()*430,sy=70+r()*230,tx=84+(i%11)*19.2,ty=118+Math.floor(i/11)*14.6;
    C+=G(21.4+i*.012,'<g class="trv" style="--d:23s;--dur:4.2s;--mx:'+Math.round(tx-sx)+'px;--my:'+Math.round(ty-sy)+'px"><circle cx="'+sx.toFixed(0)+'" cy="'+sy.toFixed(0)+'" r="4.6" style="fill:'+Q+';stroke:var(--ink);stroke-width:.9"/></g>');}
  C+=G(28,tt(182,300,"",28,1,"nm"))+G(28,tt(560,150,"粒子 6.0 × 10²³ 個 の集団",28,22,"hv"));
  C+=G(28.4,tt(150,299,"1",28.4,30,"hv","middle"))+tt(180,299,"箱",28.6,30,"hv","middle");
  C+=G(35,'<line x1="162" y1="289" x2="198" y2="289" style="stroke:#D64545;stroke-width:5;stroke-linecap:round"/>')+tc12(206,299,"mol",36,30,"#E8793B","start");
  C+=G(37.5,tt(560,210,"= 1 mol",37.5,40,"hv"))+G(41,tt(560,250,"物質量(単位 mol)",41,18,"cl"));
  o+=ko(47.8,C);
  D+=tt(400,46,"アボガドロ定数",48.2,17,"hv")+G(49,'<rect x="120" y="96" width="560" height="110" rx="16" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>')+tt(400,162,na12(" = 6.0 × 10²³ /mol",38),50.5,38,"hv")+tt(400,246,"1 mol あたりの 粒子の数",53,20,"nm");
  o+=ko(59.8,D);
  E+=tt(400,46,"6.0 × 10²³ とは",60.2,17,"hv")+tt(400,128,"600 000 000 000 000 000 000 000",61,28,"nm");
  E+=G(64,'<path d="M400 148 L400 176" style="stroke:var(--ink);stroke-width:3"/>')+tt(400,226,"6000 垓",65.5,44,"hv")+tt(400,278,"(万 → 億 → 兆 → 京 → 垓)",68,15,"cl");
  o+=ko(71.8,E);
  F+=tt(400,46,"個数 N = 物質量 n × "+na12("",20),72.2,20,"hv");
  [[160,"1 mol","6.0 × 10²³ 個",73,"1箱"],[400,"2 mol","1.2 × 10²⁴ 個",75.5,"2箱"],[640,"0.5 mol","3.0 × 10²³ 個",78,"半箱"]].forEach(function(b){F+=cardR(b[0]-105,70,210,106,b[3])+tt(b[0],118,b[1],b[3]+.3,32,"hv")+tt(b[0],158,b[2],b[3]+.8,19,"nm");
    var bx=b[4]==="1箱"?box12(b[0],232,110,62,b[3]+1.4,40,"#7FB6E0"):b[4]==="2箱"?box12(b[0]-48,232,84,62,b[3]+1.4,40,"#7FB6E0")+box12(b[0]+48,232,84,62,b[3]+1.8,40,"#7FB6E0"):box12(b[0],232,110,62,b[3]+1.4,16,"#7FB6E0");
    F+=bx+tt(b[0],292,b[4],b[3]+2.2,20,"hv");});
  o+=F;
  return o;}}
];
/* 問いかけ */
askAdd(L12,ask({ans:"同じ(どちらも 6.0×10²³ 個)",q:"炭素原子 C を 12 g、水素原子 H を 1 g、用意しました。|原子の個数が多いのはどちらでしょうか。",cap:"炭素原子を12 g、水素原子を1 g、用意しました。原子の個数が多いのはどちらでしょうか。炭素原子は水素原子の12倍重いことを、思い出して、考えてみましょう。",
 ac:"答えは同じ個数です。炭素原子は水素原子より12倍重いので、同じ個数をそろえるには12倍の質量が必要です。炭素12 gと水素1 gはどちらも1 mol、6.0×10²³個です。",
 figQ:function(r){var o="";[[130,"C 原子","12 g"],[360,"H 原子","1 g"]].forEach(function(p,k){var t=.6+k*.5;o+=tt(p[0],134,p[1],t,19,"hv")+tt(p[0],206,"?",t+.4,48,"hv")+scaleS12(p[0],222,p[2],t+.6);});o+=tt(245,304,"個数が多いのは?",2.6,22,"hv");return ko(r,o);},
 figA:function(r){var o="";[[130,"C 12 g",24],[360,"H 1 g",24]].forEach(function(p,k){o+=tt(p[0],132,p[1],r+k*.4,19,"hv")+box12(p[0],178,120,70,r+.3+k*.4,p[2],k?"#BDE3F5":"#9AA0A6")+scaleS12(p[0],222,k?"1 g":"12 g",r+.3+k*.4);});o+=tt(245,190,"=",r+1.2,30,"hv")+tt(245,304,"どちらも 1箱(1 mol) = 6.0×10²³ 個",r+1.6,18,"hv");return o;}}),5);
L12.splice(L12.length,0,
/* 5 モル質量 */
{d:62,caps:[[0,"原子1個の質量の比は相対質量の比です。炭素は12、水素は1。つまり、1個ずつくらべると炭素は水素の12倍重いのです。"],[14,"原子を同じ数だけ、集めてもこの質量の比は変わりません。6.0×10²³個ずつ、集めると炭素は12 g、水素は1 gになります。"],[28,"物質1 molあたりの質量をモル質量といい、単位は g/mol です。その値は原子量・分子量・式量にg/mol をつけた値になります。"],[40,"水 H₂O の分子量は18。だから、モル質量は18 g/mol。水1 molの質量は18 gです。"],[52,"塩化ナトリウムも同じです。式量58.5だからモル質量は58.5 g/mol です。"]],
 svg:function(){var o="",A="",B="",C="",D="",E="";
  var scale=function(cx,reading,t,ballsHTML,lab){return G(t,'<rect x="'+(cx-90)+'" y="214" width="180" height="62" rx="10" style="fill:#DDE3E6;stroke:var(--ink);stroke-width:2"/><rect x="'+(cx-62)+'" y="226" width="124" height="30" rx="5" style="fill:#1F2D31"/><line x1="'+(cx-78)+'" y1="214" x2="'+(cx+78)+'" y2="214" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>')+ballsHTML+tt(cx,248,reading,t+.8,20,"hv").replace('style="--d','style="fill:#9CF0B0;--d')+tt(cx,296,lab,t+1.2,14,"cl");};
  var pile=function(cx,r0,n,col,t){var h="",i,rows=[4,3,2,1],k=0,j;rows.forEach(function(m,ri){for(j=0;j<m&&k<n;j++,k++){h+=ion((cx-(m-1)*r0+j*2*r0).toFixed(1),(206-r0-ri*r0*1.75).toFixed(1),r0,"",col,t+.2+k*.08,1);}});return h;};
  A+=tt(400,46,"原子 1個ずつの 質量の比",.5,17,"hv")+ion(200,150,40,"C",CH12,1,28)+ion(560,150,15,"H",H12,2,13)+tt(200,212,"相対質量 12",2.5,20,"hv")+tt(560,212,"相対質量 1",3.5,20,"hv")+G(6,'<rect x="280" y="130" width="200" height="44" rx="22" style="fill:var(--accent);opacity:.16"/>')+tt(380,160,"12 : 1",6.3,28,"hv")+tt(380,266,"C は H の 12倍 重い",9,19,"nm");
  o+=ko(13.8,A);
  B+=tt(400,46,"同じ数(6.0×10²³個)ずつ 集める",14.2,17,"hv");
  B+=scale(200,"12 g",15,pile(200,14,10,CH12,15)+tt(200,92,"C  6.0 × 10²³ 個",15.4,16,"hv"),"炭素 1 mol")+scale(600,"1 g",18,pile(600,7,10,H12,18)+tt(600,92,"H  6.0 × 10²³ 個",18.4,16,"hv"),"水素 1 mol");
  B+=G(23,tt(400,176,"12 g : 1 g",23,22,"hv")+tt(400,150,"= 12 : 1",24,18,"cl"));
  o+=ko(27.8,B);
  C+=tt(400,46,"モル質量",28.2,17,"hv")+G(29,'<rect x="110" y="90" width="580" height="76" rx="14" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>')+tt(400,120,"1 mol の質量 = 原子量・分子量・式量 に g をつけた値",30,20,"nm")+tt(400,152,"単位は g/mol",33,20,"hv");
  [[200,"C","12 g/mol",CH12,34],[400,"H","1.0 g/mol",H12,36],[600,"O","16 g/mol",O12,38]].forEach(function(p){C+=ion(p[0]-50,240,24,p[1],p[3],p[4],18)+tt(p[0]+10,248,p[2],p[4]+.3,20,"hv","start");});
  o+=ko(39.8,C);
  D+=tt(400,46,"水 H₂O",40.2,17,"hv")+ballM("H2O",230,150,2.2,41)+scale(560,"18 g",42,"","水 1 mol")+tt(230,232,"分子量 18",43,20,"nm")+tt(230,264,"モル質量 18 g/mol",46,19,"hv");
  o+=ko(51.8,D);
  E+=tt(400,46,"塩化ナトリウム NaCl",52.2,17,"hv")+ion(190,150,30,"Na⁺",C_CAT,53,17)+ion(262,150,38,"Cl⁻",C_AN,53.2,19)+scale(560,"58.5 g",54,"","NaCl 1 mol")+tt(226,232,"式量 58.5",55,20,"nm")+tt(226,264,"モル質量 58.5 g/mol",58,19,"hv");
  o+=ko(61.8,E);
  return o;}},
/* 6 気体の体積 */
{d:60,caps:[[0,"気体では体積で物質量を表すことができます。"],[6,"同じ温度、同じ圧力で同じ体積の気体には気体の種類に関係なく、同じ数の分子が含まれます。これをアボガドロの法則といいます。"],[22,"0℃、1.013×10⁵ Paの状態を標準状態といいます。標準状態ではどんな気体も1 molの体積が、22.4 Lです。"],[36,"水素、酸素、二酸化炭素。質量は2.0 g、32 g、44 gとちがいますが体積はどれも22.4 L。分子の数はどれも6.0×10²³個です。"],[54,"22.4 Lは一辺が約28 cmの立方体の大きさです。"]],
 svg:function(){var o="",r=rnd(21),k,i,cb=function(cx,t){var x0=cx-52,y0=98,w=104,h=98,dx=24,dy=-18;return G(t,'<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" style="fill:#EAF3F8;fill-opacity:.55;stroke:var(--ink);stroke-width:2"/><polyline points="'+x0+','+y0+' '+(x0+dx)+','+(y0+dy)+' '+(x0+w+dx)+','+(y0+dy)+' '+(x0+w)+','+y0+'" style="fill:none;stroke:var(--ink);stroke-width:2"/><line x1="'+(x0+w+dx)+'" y1="'+(y0+dy)+'" x2="'+(x0+w+dx)+'" y2="'+(y0+h+dy)+'" style="stroke:var(--ink);stroke-width:2"/><line x1="'+(x0+w)+'" y1="'+(y0+h)+'" x2="'+(x0+w+dx)+'" y2="'+(y0+h+dy)+'" style="stroke:var(--ink);stroke-width:2"/>');};
  var X=[150,400,650],kind=["H2","O2","CO2"],gname=["H₂","O₂","CO₂"],mass=["2.0 g","32 g","44 g"];
  o+=tt(400,46,"同じ温度・同じ圧力・同じ体積",6.2,17,"hv");
  X.forEach(function(cx,j){o+=cb(cx,6.4+j*.3);
    var pos=[[-30,-6],[8,-34],[28,2],[-14,22],[22,26],[-34,-30]];
    pos.forEach(function(q,m){var mx=cx+q[0]+6,my=140+q[1]+0,jt='<g class="jit" style="--d:9s;--dur:'+(.5+r()*.5).toFixed(2)+'s;--mx:'+Math.round(r()*10-5)+'px;--my:'+Math.round(r()*10-5)+'px">';
      var mol=kind[j]==="O2"?ball(mx-7,my,7,O12)+ball(mx+7,my,7,O12):(kind[j]==="H2"?ball(mx-4,my,5,H12)+ball(mx+4,my,5,H12):ball(mx-12,my,6,O12)+ball(mx,my,7,CH12)+ball(mx+12,my,6,O12));
      o+=G(9+m*.3+j*.1,jt+mol+'</g>');});
    o+=G(10.5,tt(cx,226,gname[j],10.5,22,"hv"));});
  o+=G(14,tt(400,272,"分子の数は どれも 同じ",14,17,"nm"));
  o+=G(22,'<rect x="150" y="56" width="500" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,77,"標準状態  0 ℃ ・ 1.013 × 10⁵ Pa",22.3,16,"hv");
  o+=G(25,'<rect x="170" y="282" width="460" height="32" rx="16" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.8"/>')+tt(400,305,"1 mol  =  22.4 L(標準状態)",25.4,20,"hv");
  X.forEach(function(cx,j){o+=G(36+j*.8,tt(cx,248,mass[j]+" ・ 6.0×10²³個",36+j*.8,15,"cl"));});
  o+=G(54,'<line x1="334" y1="98" x2="334" y2="196" style="stroke:#E8793B;stroke-width:3"/><line x1="326" y1="98" x2="342" y2="98" style="stroke:#E8793B;stroke-width:3"/><line x1="326" y1="196" x2="342" y2="196" style="stroke:#E8793B;stroke-width:3"/>')+G(54.4,tt(326,152,"約 28 cm",54.4,15,"hv","end"));
  return o;}},
/* 6b 溶液の濃度(質量パーセント) */
{d:58,caps:[[0,"溶液の濃さの表し方を図で確かめましょう。ビーカーに食塩水が入っています。🟠の粒子が溶質の食塩で10 g、水色の部分が溶媒の水で90 gです。あわせて、溶液は100 gです。"],[10,"質量パーセント濃度は溶質の質量が溶液の質量の何%にあたるかを表します。式の分子は溶質の質量。ビーカーの🟠の粒子の部分です。"],[24,"分母は溶液の質量です。溶質だけでなく、溶媒の水も含めた、ビーカーの中身、全体にあたります。"],[36,"式にあてはめます。濃度 [%] = "+FR("10 g","100 g")+" × 100 = 10 % です。"],[48,"分母は溶媒の90 gではなく、溶液全体の100 gです。ここがまちがえやすい点です。"]],
 svg:function(){var o="",SO="#E8793B",BL="#3F7FD0",cx=150,cy=190,k=1.5,i;
  var pts=function(){return (cx-45*k)+','+(cy-55*k)+' '+(cx-40*k)+','+(cy+55*k)+' '+(cx+40*k)+','+(cy+55*k)+' '+(cx+45*k)+','+(cy-55*k);};
  o+=tt(400,32,"質量パーセント濃度",.4,19,"hv")+tt(400,54,"🟠の粒子 = 溶質 ・ 水色 = 溶媒",.8,13,"cl");
  o+=G(1,'<polygon points="'+(cx-43*k)+','+(cy-30*k)+' '+(cx-40*k)+','+(cy+55*k)+' '+(cx+40*k)+','+(cy+55*k)+' '+(cx+43*k)+','+(cy-30*k)+'" style="fill:#D6EAF8"/>');
  for(i=0;i<10;i++){o+=G(1.4+i*.1,'<circle cx="'+(cx-44+(i%5)*22)+'" cy="'+(cy-10+Math.floor(i/5)*22)+'" r="6.5" style="fill:'+SO+';stroke:var(--ink);stroke-width:1"/>');}
  o+=G(1,'<polyline points="'+pts()+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
  o+=tc12(8,98,"溶質 10 g",3,14,SO,"start")+tc12(cx,252,"溶媒 90 g",4,15,BL,"middle");
  o+=tt(cx,300,"溶液 100 g",5,17,"hv");
  /* 式 */
  o+=tt(330,200,"濃度 [%] =",10,17,"hv","start");
  /* 分子 */
  o+=G(10.4,'<line x1="440" y1="196" x2="620" y2="196" style="stroke:var(--ink);stroke-width:2.2"/>');
  o+=tc12(556,170,"溶質の質量",10.6,19,SO,"middle")+G(10.8,'<g transform="translate(466 150)"><rect x="-17" y="-13" width="34" height="26" rx="8" style="fill:none;stroke:'+SO+';stroke-width:2;stroke-dasharray:4 3"/><circle cx="-6" cy="-3" r="4.5" style="fill:'+SO+'"/><circle cx="6" cy="-3" r="4.5" style="fill:'+SO+'"/><circle cx="0" cy="6" r="4.5" style="fill:'+SO+'"/></g>');
  o+=G(10.6,'<rect x="'+(cx-56)+'" y="156" width="112" height="62" rx="12" style="fill:none;stroke:'+SO+';stroke-width:3.2;stroke-dasharray:7 5"/><path d="M'+(cx+56)+' 176 C300 176 330 150 440 152" style="fill:none;stroke:'+SO+';stroke-width:2.6"/>');
  /* 分母 */
  o+=tc12(556,226,"溶液の質量",24.2,19,BL,"middle")+G(24.4,'<g transform="translate(466 246)"><polyline points="-12,-14 -10,14 10,14 12,-14" style="fill:#D6EAF8;stroke:'+BL+';stroke-width:2.2"/><circle cx="-4" cy="2" r="3.5" style="fill:'+SO+'"/><circle cx="4" cy="6" r="3.5" style="fill:'+SO+'"/></g>');
  o+=G(24,'<rect x="'+(cx-62)+'" y="'+(cy-40*k)+'" width="124" height="'+(95*k+2)+'" rx="8" style="fill:none;stroke:'+BL+';stroke-width:3.2;stroke-dasharray:7 5"/><path d="M'+(cx+64)+' 262 C300 262 330 240 440 240" style="fill:none;stroke:'+BL+';stroke-width:2.6"/>');
  /* 計算 */
  o+=tt(640,200,"=",36,22,"hv")+fe12(660,196,"","10 g","100 g",36.4,17,"var(--ink)")+tt(726,202,"× 100",37,17,"nm","start");
  o+=tt(690,262,"= 10 %",38,30,"hv")+G(48,'<rect x="300" y="286" width="300" height="26" rx="13" style="fill:var(--accent);opacity:.16"/>')+tt(450,304,"分母は 溶液全体(溶質 + 溶媒)",48.4,14,"hv");
  return o;}},
/* 6c 溶液の濃度(モル濃度) */
{d:60,caps:[[0,"モル濃度は溶液 1 L に溶質が何 mol 入っているかを表す量です。だから、1 L あたりで考えます。"],[8,"ここにある溶液は2.0 L です。🟠の粒子が全体に散らばっていて、1個を 0.025 mol とすると、20個で 0.50 mol です。"],[18,"式の分子は溶質の物質量です。溶液に散らばっている🟠の粒子すべてにあたります。"],[30,"分母は溶液の体積です。溶質だけでなく、水もふくめた、溶液全体の体積で目盛りの 2.0 L にあたります。"],[42,"式にあてはめると、c = "+FR("0.50 mol","2.0 L")+" = 0.25 mol/L です。"],[52,"2.0 L を1 L ずつに区切ってみましょう。どちらの 1 L にも10個の粒子、0.25 mol が入っています。これが1 L あたりの量です。"]],
 svg:function(){var o="",SO="#E8793B",BL="#3F7FD0",cx=150,cy=190,k=1.5,i;
  var pts=function(){return (cx-45*k)+','+(cy-55*k)+' '+(cx-40*k)+','+(cy+55*k)+' '+(cx+40*k)+','+(cy+55*k)+' '+(cx+45*k)+','+(cy-55*k);};
  var yb=cy+55*k,yt=cy-30*k,ym=(yb+yt)/2,RY=[yb-15,yb-45,ym-18,ym-48];
  o+=tt(400,32,"モル濃度",.4,19,"hv")+tt(400,54,"🟠の粒子 1 個 = 0.025 mol(溶質)",.8,13,"cl");
  o+=G(1,'<polygon points="'+(cx-43*k)+','+yt+' '+(cx-40*k)+','+yb+' '+(cx+40*k)+','+yb+' '+(cx+43*k)+','+yt+'" style="fill:#D6EAF8"/>');
  for(i=0;i<20;i++){o+=G(1.4+i*.08,'<circle cx="'+(cx-40+(i%5)*20)+'" cy="'+(RY[Math.floor(i/5)]+((i*11)%5-2)*2)+'" r="6.5" style="fill:'+SO+';stroke:var(--ink);stroke-width:1"/>');}
  o+=G(1,'<polyline points="'+pts()+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
  o+=G(2,'<line x1="'+(cx+66)+'" y1="'+yb+'" x2="'+(cx+80)+'" y2="'+yb+'" style="stroke:var(--ink);stroke-width:2"/><line x1="'+(cx+64)+'" y1="'+ym+'" x2="'+(cx+80)+'" y2="'+ym+'" style="stroke:var(--ink);stroke-width:2"/><line x1="'+(cx+62)+'" y1="'+yt+'" x2="'+(cx+80)+'" y2="'+yt+'" style="stroke:var(--ink);stroke-width:2"/>')+tt(cx+86,yb+5,"0",2.2,13,"cl","start")+tt(cx+86,ym+5,"1.0 L",2.4,13,"cl","start")+tt(cx+86,yt+5,"2.0 L",2.6,13,"cl","start");
  o+=tc12(8,98,"溶質 0.50 mol",3,14,SO,"start")+tt(cx,300,"溶液 2.0 L",5,17,"hv");
  o+=tt(330,200,"c [mol/L] =",18,17,"hv","start");
  o+=G(18.4,'<line x1="460" y1="196" x2="660" y2="196" style="stroke:var(--ink);stroke-width:2.2"/>');
  o+=tc12(578,170,"溶質の物質量",18.6,19,SO,"middle");
  var ring='';for(i=0;i<20;i++){ring+='<circle cx="'+(cx-40+(i%5)*20)+'" cy="'+(RY[Math.floor(i/5)]+((i*11)%5-2)*2)+'" r="9" style="fill:none;stroke:'+SO+';stroke-width:2;stroke-dasharray:3 2"/>';}
  o+=G(18.6,ring+'<path d="M'+(cx+56)+' 176 C300 176 340 150 458 152" style="fill:none;stroke:'+SO+';stroke-width:2.6"/><g transform="translate(488 148)"><circle cx="-10" cy="-4" r="5.5" style="fill:'+SO+'"/><circle cx="2" cy="-4" r="5.5" style="fill:'+SO+'"/><circle cx="14" cy="-4" r="5.5" style="fill:'+SO+'"/><circle cx="-4" cy="8" r="5.5" style="fill:'+SO+'"/><circle cx="8" cy="8" r="5.5" style="fill:'+SO+'"/></g>');
  o+=tc12(578,226,"溶液の体積",30.2,19,BL,"middle")+G(30.4,'<g transform="translate(488 246)"><polyline points="-12,-14 -10,14 10,14 12,-14" style="fill:#D6EAF8;stroke:'+BL+';stroke-width:2.2"/><line x1="12" y1="-14" x2="20" y2="-14" style="stroke:'+BL+';stroke-width:2"/><line x1="10" y1="14" x2="20" y2="14" style="stroke:'+BL+';stroke-width:2"/><text x="23" y="3" style="font-size:10px;fill:'+BL+';font-weight:700">L</text></g>');
  o+=G(30,'<rect x="'+(cx-62)+'" y="'+(yt-3)+'" width="124" height="'+(yb-yt+6)+'" rx="8" style="fill:none;stroke:'+BL+';stroke-width:3.2;stroke-dasharray:7 5"/><path d="M'+(cx+66)+' 266 C300 266 340 240 458 240" style="fill:none;stroke:'+BL+';stroke-width:2.6"/>');
  o+=tt(672,200,"=",42,22,"hv")+fe12(690,196,"","0.50 mol","2.0 L",42.4,15,"var(--ink)");
  o+=tt(690,262,"= 0.25 mol/L",44,26,"hv");
  o+=G(52,'<line x1="'+(cx-40*k)+'" y1="'+ym+'" x2="'+(cx+40*k)+'" y2="'+ym+'" style="stroke:var(--accent);stroke-width:2.6;stroke-dasharray:6 4"/><rect x="'+(cx-58)+'" y="'+(ym+2)+'" width="116" height="'+(yb-ym)+'" rx="8" style="fill:none;stroke:'+SO+';stroke-width:3.2"/>')+tt(330,304,"下の 1 L: 10 個 = 0.25 mol",52.4,15,"hv","start");
  o+=G(56,'<rect x="'+(cx-58)+'" y="'+(yt+2)+'" width="116" height="'+(ym-yt-4)+'" rx="8" style="fill:none;stroke:'+SO+';stroke-width:3.2"/>')+tt(330,284,"上の 1 L: 10 個 = 0.25 mol",56.4,15,"hv","start");
  return o;}},
/* 6d モル濃度の比べ */
{d:58,caps:[[0,"2.0 L に 0.50 mol 入った容器と、0.20 L に 0.050 mol 入った容器で、濃度を比べてみましょう。まず、2.0 L の容器です。🟠の粒子は全体に散らばっていて、1 L ずつに分けると、どちらにも10個、0.25 mol ずつ入っています。"],[8,"次に、0.20 L の容器を見ます。溶質は 0.050 mol で、粒子は2個です。体積も粒子の数も 10 分の 1 なので、粒子のこみ具合は同じです。"],[18,"式にあてはめると2.0 L の溶液は、"+FR("0.50 mol","2.0 L")+" = 0.25 mol/L。0.20 L の溶液は"+FR("0.050 mol","0.20 L")+" = 0.25 mol/L です。"],[28,"モル濃度は1 L あたりの量でした。そこで、0.20 L の溶液も1 L ぶんにそろえてみましょう。5つ分あわせるとちょうど 1 L です。粒子は2個 × 5 = 10個になります。"],[40,"物質量は0.050 mol × 5 = 0.25 mol。2.0 L の溶液の1 L ぶんと、まったく同じです。"],[48,"体積がちがっても1 L あたりの物質量が同じなら、濃さは同じです。モル濃度はこの濃さを表す量です。"]],
 svg:function(){var o="",SO="#E8793B",BL="#3F7FD0",i,j;
  var bk=function(cx,yb,w,h,ext,t){return G(t,'<rect x="'+(cx-w/2)+'" y="'+(yb-h)+'" width="'+w+'" height="'+h+'" style="fill:#D6EAF8"/><polyline points="'+(cx-w/2)+','+(yb-h-ext)+' '+(cx-w/2)+','+yb+' '+(cx+w/2)+','+yb+' '+(cx+w/2)+','+(yb-h-ext)+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>');};
  var dt=function(x,y,r,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+SO+';stroke:var(--ink);stroke-width:1"/>');};
  o+=tt(400,32,"濃さを見比べる",.4,19,"hv")+tt(400,54,"🟠の粒子 1 個 = 0.025 mol",.8,13,"cl");
  var cx=110,yb=250;
  o+=bk(cx,yb,100,120,14,1);
  for(i=0;i<20;i++){o+=dt(cx-36+(i%5)*18+((i*7)%5-2)*.8,yb-15-30*Math.floor(i/5)+((i*11)%5-2)*2,6.2,1.4+i*.06);}
  o+=G(2,'<line x1="'+(cx+52)+'" y1="'+yb+'" x2="'+(cx+62)+'" y2="'+yb+'" style="stroke:var(--ink);stroke-width:2"/><line x1="'+(cx+52)+'" y1="'+(yb-60)+'" x2="'+(cx+62)+'" y2="'+(yb-60)+'" style="stroke:var(--ink);stroke-width:2"/><line x1="'+(cx+52)+'" y1="'+(yb-120)+'" x2="'+(cx+62)+'" y2="'+(yb-120)+'" style="stroke:var(--ink);stroke-width:2"/>')+tt(cx+66,yb+4,"0",2.2,12,"cl","start")+tt(cx+66,yb-56,"1.0 L",2.4,12,"cl","start")+tt(cx+66,yb-116,"2.0 L",2.6,12,"cl","start");
  o+=G(4,'<line x1="'+(cx-50)+'" y1="'+(yb-60)+'" x2="'+(cx+50)+'" y2="'+(yb-60)+'" style="stroke:var(--accent);stroke-width:2.4;stroke-dasharray:6 4"/><rect x="'+(cx-48)+'" y="'+(yb-58)+'" width="96" height="56" rx="8" style="fill:none;stroke:'+SO+';stroke-width:3"/>')+tt(cx+112,yb-26,"10 個",4.4,14,"hv","start")+G(5.5,'<rect x="'+(cx-48)+'" y="'+(yb-118)+'" width="96" height="56" rx="8" style="fill:none;stroke:'+SO+';stroke-width:3"/>')+tt(cx+112,yb-86,"10 個",5.9,14,"hv","start");
  o+=tc12(cx,100,"溶質 0.50 mol",3,14,SO,"middle")+tt(cx,270,"溶液 2.0 L",3.4,15,"hv");
  var rx=375,sw=32,sh=37.5;
  o+=bk(rx,yb,sw,sh,14,8.6);
  o+=dt(rx-8,yb-19,6,9.2)+dt(rx+8,yb-19,6,9.4);
  o+=tc12(rx,184,"溶質 0.050 mol",9.6,14,SO,"middle")+tt(rx,270,"溶液 0.20 L",9.8,15,"hv");
  o+=fe12(14,298,"","0.50 mol","2.0 L",18,14,"var(--ink)")+tt(104,303,"= 0.25 mol/L",18.4,14,"hv","start");
  o+=fe12(276,298,"","0.050 mol","0.20 L",19,14,"var(--ink)")+tt(372,303,"= 0.25 mol/L",19.4,14,"hv","start");
  o+=tt(612,86,"1 L あたりに そろえる",28,16,"hv");
  for(i=0;i<5;i++){var bx=520+i*46;o+=bk(bx,200,32,37.5,14,28.6+i*.6)+dt(bx-8,181,6,29+i*.6)+dt(bx+8,181,6,29.2+i*.6);}
  o+=G(32.5,'<path d="M498 216 L498 222 L726 222 L726 216" style="fill:none;stroke:'+BL+';stroke-width:2.6"/>')+tc12(612,240,"合わせて 1 L",32.8,15,BL,"middle");
  o+=tt(612,262,"0.20 L × 5 = 1.0 L",33,15,"hv")+tt(612,284,"0.050 mol × 5 = 0.25 mol",40,15,"hv");
  o+=G(48,'<rect x="470" y="296" width="320" height="26" rx="13" style="fill:var(--accent);opacity:.16"/>')+tt(630,314,"どちらも 1 L あたり 0.25 mol → 同じ濃さ",48.4,14,"hv");
  return o;}},
/* 7 比計算1 */
{d:72,caps:[[0,"では、計算してみましょう。水 H₂O 9.0 gに含まれる水分子は、何個でしょうか。比で考えます。"],[8,"水のモル質量は18 g/mol。つまり、水1箱、1 molは18 gで水分子6.0×10²³個です。"],[18,"これを表にします。質量が18 gのとき、個数は6.0×10²³個。9.0 gのとき、個数をx個とします。"],[28,"質量は18 gから9.0 gへ× "+FR("1","2")+" になっています。質量と個数は比例するので個数も× "+FR("1","2")+" になります。"],[40,"比例式で書くと18 : 9.0 = 6.0×10²³ : x。内項の積と外項の積は等しいので18x = 9.0 × 6.0×10²³ です。"],[52,"x = "+FR("9.0 × 6.0×10²³","18")+" = 3.0×10²³ 個です。"],[62,"9.0 gは0.50 mol、つまり、半箱です。個数も半箱分の3.0×10²³個です。"]],
 svg:ratio12({title:"例1  水 H₂O 9.0 g に含まれる分子の数",icon:function(t){return box12(115,150,150,100,t,60,"#7FB6E0")+tt(115,226,"水 1箱 = 1 mol",t+.6,16,"hv");},f1:"質量 … 18 g",f2:"個数 … 6.0×10²³ 個",h:["質量 [g]","個数 [個]"],r1:["18","6.0×10²³"],r2:["9.0","x"],div:"2",tDiv:28,eq:[["18 : 9.0 = 6.0×10²³ : x",40],["18x = 9.0 × 6.0×10²³",44],["",52,"9.0 × 6.0×10²³","18"]],ans:"3.0×10²³ 個",tAns:54,end:{t:62,frac:.5,lab:"9.0 g = 0.50 mol(半箱)"}})},
/* 8 比計算2 */
{d:62,caps:[[0,"もう一問。標準状態で5.6 Lの二酸化炭素は、何gでしょうか。これも比で考えます。"],[8,"標準状態の気体は1 molで22.4 L。二酸化炭素のモル質量は44 g/molなので、1箱は22.4 Lで44 gです。"],[18,"表にします。体積が22.4 Lのとき、質量は44 g。5.6 Lのとき、質量をx gとします。"],[28,"体積は22.4 Lから5.6 Lへ、× "+FR("1","4")+" になっています。質量も× "+FR("1","4")+" になります。"],[38,"比例式は22.4 : 5.6 = 44 : x。22.4x = 5.6 × 44 から、x = "+FR("5.6 × 44","22.4")+" = 11 g です。"],[50,"5.6 Lは0.25 mol、つまり、1/4箱です。質量も1/4箱分の11 gです。"]],
 svg:ratio12({title:"例2  標準状態の CO₂ 5.6 L の質量",icon:function(t){return cloud12(115,150,1.7,t)+tt(115,226,"CO₂ 1 mol = 22.4 L",t+.6,16,"hv");},f1:"体積 … 22.4 L",f2:"質量 … 44 g",h:["体積 [L]","質量 [g]"],r1:["22.4","44"],r2:["5.6","x"],div:"4",tDiv:28,eq:[["22.4 : 5.6 = 44 : x",38],["22.4x = 5.6 × 44",42],["",46,"5.6 × 44","22.4"]],ans:"11 g",tAns:48,end:{t:50,frac:.25,lab:"5.6 L = 0.25 mol(1/4箱)"}})},
/* 8b 比計算3 */
{d:62,caps:[[0,"溶液でも同じように比で考えます。0.20 mol/Lの水溶液500 mLには、溶質は何molとけているでしょうか。"],[8,"0.20 mol/Lは溶液1 Lに、溶質が0.20 mol、とけているという意味です。体積の単位はLにそろえます。500 mLは0.50 Lです。"],[18,"表にします。溶液が1.0 Lのとき、溶質は0.20 mol。0.50 Lのとき、溶質をx molとします。"],[28,"溶液は1.0 Lから0.50 Lへ、× "+FR("1","2")+" です。溶質も、× "+FR("1","2")+" になります。"],[40,"比例式は1.0 : 0.50 = 0.20 : x。1.0x = 0.50 × 0.20 です。"],[52,"x = 0.50 × 0.20 = 0.10 mol です。"]],
 svg:ratio12({title:"例3  0.20 mol/L の水溶液 500 mL の溶質",lab1:"1.0 L あたり",icon:function(t){return tt(115,150,"0.20 mol/L",t,24,"hv")+tt(115,190,"= 1.0 L に 0.20 mol",t+.6,15,"nm");},f1:"溶液 … 1.0 L",f2:"溶質 … 0.20 mol",h:["溶液の体積 [L]","溶質の物質量 [mol]"],r1:["1.0","0.20"],r2:["0.50","x"],div:"2",tDiv:28,eq:[["1.0 : 0.50 = 0.20 : x",40],["1.0x = 0.50 × 0.20",44],["x = 0.50 × 0.20",52]],ans:"0.10 mol",tAns:50,end:{t:56,frac:.1,lab:"0.10 mol(1/10箱)"}})},
/* 9 公式の導入 */
{d:72,caps:[[0,"比計算の中身を式にまとめます。中心にあるのは物質量。粒子を詰めた、箱の数です。"],[8,"粒子の数は箱の中の粒子の数です。1 molあたり6.0×10²³個で、どの物質でも同じです。N = n × N<span class='sbA'>A</span> です。アボガドロ定数 N<span class='sbA'>A</span> は、6.0×10²³/mol です。"],[22,"質量は箱の重さです。1 molの質量は物質によって、ちがいます。n = "+FR("w","M")+" で物質量が求められます。"],[36,"気体の体積は気体が入っている四角い箱の大きさです。標準状態ではどの気体も1 molで22.4 L。n = "+FR("V","22.4 L/mol")+" です。"],[50,"ちがうのは質量だけです。粒子の数と標準状態の気体の体積は物質によらず、同じです。"],[58,"溶液ではモル濃度 c[mol/L]と、溶液の体積 V[L]からn = c × V で求められます。"],[64,"どの量も物質量を経由して、変換できます。"]],
 svg:function(){var o="",TL="#2E9E8F",OR="#E8793B",BL="#3F7FD0";
  o+=box12(400,172,118,92,.5,40,"#7FB6E0")+G(1,'<circle cx="400" cy="172" r="26" style="fill:var(--bg,#fff);stroke:var(--ink);stroke-width:2"/>')+tt(400,182,"n",1.2,30,"hv")+tt(400,240,"物質量 [mol]",1.6,16,"hv")+tt(400,260,"= 箱の数(1箱 = 1 mol)",2,13,"cl");
  var card=function(x,y,col,a,b,t,ic){return cardR(x-88,y-34,176,68,t-.4).replace('class="card"','class="card" style="stroke:'+col+';stroke-width:2.6"')+ic+tc12(x-42,y-6,a,t,15,col,"start")+tc12(x-42,y+18,b,t+.3,12,col,"start");};
  o+=card(110,170,TL,"粒子の数 N [個]","箱の中の粒子の数",8,box12(44,170,36,32,8,12,"#7FB6E0"))+a10(200,166,336,166,8.8,TL,4)+a10(336,192,200,192,10.4,TL,4)+fe12(228,138,"n =","N",na12("",14),9,14,TL)+tc12(224,214,"N = n × "+na12("",14),10.6,14,TL,"start");
  o+=card(690,76,OR,"質量 w [g]","箱の重さ",22,box12(626,66,34,26,22,10,"#7FB6E0")+G(22,'<rect x="604" y="80" width="44" height="9" rx="3" style="fill:#DDE3E6;stroke:var(--ink);stroke-width:1.5"/>'))+a10(604,88,466,142,22.8,OR,4)+a10(462,162,604,108,24.4,OR,4)+fe12(480,86,"n =","w","M",23,14,OR)+tc12(548,150,"w = n × M",24.6,14,OR,"start");
  o+=card(690,264,BL,"気体の体積 V [L]","気体の入る箱",36,cloud12(626,266,.36,36))+a10(604,252,466,200,36.8,BL,4)+a10(462,182,604,232,38.4,BL,4)+fe12(470,276,"n =","V","22.4 L/mol",37,13,BL)+tc12(520,184,"V = n × 22.4 L/mol",38.6,13,BL,"start");
  o+=G(50,'<rect x="22" y="238" width="206" height="76" rx="10" style="fill:var(--card,#fff);stroke:var(--muted);stroke-width:1.2"/>')+tc12(34,260,"● どの物質でも同じ",50.4,14,TL,"start")+tc12(46,280,"粒子の数 ・ 気体の体積",50.8,13,BL,"start")+tc12(34,302,"● 物質で変わる … 質量",51.6,14,OR,"start");
  o+=G(58,'<rect x="40" y="70" width="330" height="28" rx="14" style="fill:#8E6FC2;opacity:.18"/>')+tc12(205,90,"溶液 … n = c × V (c [mol/L]、V [L])",58.4,14,"#6A4FA3")+G(64,'<rect x="150" y="14" width="500" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,35,"どの量も 物質量を経由して 変換する",64.3,16,"hv");
  return o;}},
/* 10 まとめ */
{d:40,caps:[[0,"第12回のまとめです。"],[4,"原子量は各同位体の相対質量と存在比から求めた、平均値です。分子量や式量はその総和です。"],[16,"6.0×10²³個の集団が1 mol。モル質量は原子量などにg/mol をつけた値。標準状態の気体1 molは22.4 Lです。"],[30,"計算はまず、比で考えます。それをまとめた式がn = "+FR("w","M")+" などの、公式です。"]],
 svg:function(){var R=[["原子量・分子量・式量","相対質量(¹²C = 12)・同位体の平均 ・ 総和をとる",4],["1 mol(1箱)","6.0×10²³ 個 ・ モル質量 g/mol ・ 気体は 22.4 L ・ 溶液はモル濃度 mol/L",16],["計算の基本","",30]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(30,y,740,62,r[2])+tt(50,y+40,r[0],r[2]+.2,20,"nm","start")+tt(290,y+40,r[1],r[2]+.5,15,"cl","start");});
  o+=tt(290,238,"比で考える →",30.4,15,"cl","start")+fe12(392,230,"n =","w","M",30.6,15,"var(--ink)")+tc12(462,236,"N = n × "+na12("",15),30.8,15,"var(--ink)","start")+tc12(580,236,"V = n × 22.4 L/mol",31,13,"var(--ink)","start");
  return o;}}
);
addHd2(L12,1,[[0,999,"相対質量"]]);
addHd2(L12,2,[[0,999,"原子量"]]);
addHd2(L12,3,[[0,999,"分子量・式量"]]);
addHd2(L12,4,[[0,999,"物質量(mol)"]]);
addHd2(L12,6,[[0,999,"モル質量"]]);
addHd2(L12,7,[[0,999,"気体の体積"]]);
addHd2(L12,11,[[0,999,"比計算 例1"]]);
addHd2(L12,12,[[0,999,"比計算 例2"]]);
addHd2(L12,14,[[0,999,"物質量の公式"]]);
addHd2(L12,15,[[0,999,"まとめ"]]);
addHd2(L12,8,[[0,999,"質量パーセント濃度"]]);
addHd2(L12,9,[[0,999,"モル濃度"]]);
addHd2(L12,10,[[0,999,"モル濃度の比較"]]);
addHd2(L12,13,[[0,999,"比計算 例3"]]);
/* ========== 第12回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[12]=[
{t:"挑戦1 ステアリン酸の単分子膜とアボガドロ定数(文字式)",
 q:"ステアリン酸 C<sub>17</sub>H<sub>35</sub>COOH の単分子膜を利用して、アボガドロ定数 <i>N</i><sub>A</sub> を求める実験を行った。ステアリン酸 <i>w</i> [g] をヘキサンに溶かして <i>V</i> [mL] の溶液をつくった。この溶液を、水を張った水槽の水面に <i>v</i> [mL] 滴下すると、ヘキサンはすべて蒸発し、ステアリン酸が水面上に1分子の厚さの膜(単分子膜)をつくって、面積 <i>S</i> [cm<sup>2</sup>] を占めた。ステアリン酸1分子が水面上で占める面積を <i>a</i> [cm<sup>2</sup>]、ステアリン酸のモル質量を <i>M</i> [g/mol] とする。",
 sub:["水面に滴下した溶液中に含まれるステアリン酸の質量は何 g か。<i>w</i>, <i>V</i>, <i>v</i> で表せ。","(1) のステアリン酸の物質量は何 mol か。<i>M</i> を用いて表せ。","アボガドロ定数 <i>N</i><sub>A</sub> [/mol] を、<i>w</i>, <i>V</i>, <i>v</i>, <i>S</i>, <i>a</i>, <i>M</i> で表せ。","<i>M</i> = 284 g/mol、<i>w</i> = 1.42 × 10<sup>−2</sup> g、<i>V</i> = 100 mL、<i>v</i> = 0.050 mL、<i>S</i> = 33 cm<sup>2</sup>、<i>a</i> = 2.2 × 10<sup>−15</sup> cm<sup>2</sup> のとき、<i>N</i><sub>A</sub> を有効数字2桁で求めよ。"],
 hints:["溶液はどこも同じ濃さなので、滴下した溶液に含まれるステアリン酸は、全体の <i>v</i>/<i>V</i> の割合になる。","質量 → 物質量は、モル質量 <i>M</i> でわる。物質量 → 分子の数は、<i>N</i><sub>A</sub> をかける。","単分子膜の面積 <i>S</i> は、(分子の数) × (1分子の面積 <i>a</i>) に等しい。この式を <i>N</i><sub>A</sub> について解く。"],
 ans:"(1) "+FR("<i>w</i><i>v</i>","<i>V</i>")+" [g]　(2) "+FR("<i>w</i><i>v</i>","<i>V</i><i>M</i>")+" [mol]　(3) <i>N</i><sub>A</sub> = "+FR("<i>S</i><i>V</i><i>M</i>","<i>a</i><i>w</i><i>v</i>")+" [/mol]　(4) 6.0 × 10<sup>23</sup> /mol",
 sol:["<b>(1)</b> 滴下した割合は "+FR("<i>v</i>","<i>V</i>")+"。よって、ステアリン酸の質量は <i>w</i> × "+FR("<i>v</i>","<i>V</i>")+" = "+FR("<i>w</i><i>v</i>","<i>V</i>")+" [g]","<b>(2)</b> 物質量 = 質量 ÷ モル質量 なので、"+FR("<i>w</i><i>v</i>","<i>V</i>")+" ÷ <i>M</i> = "+FR("<i>w</i><i>v</i>","<i>V</i><i>M</i>")+" [mol]","<b>(3)</b> 分子の数 = 物質量 × <i>N</i><sub>A</sub> = "+FR("<i>w</i><i>v</i>","<i>V</i><i>M</i>")+" × <i>N</i><sub>A</sub> [個]","単分子膜の面積 = (分子の数) × (1分子の面積) より、<i>S</i> = "+FR("<i>w</i><i>v</i>","<i>V</i><i>M</i>")+" × <i>N</i><sub>A</sub> × <i>a</i>","<i>N</i><sub>A</sub> について解くと、<b><i>N</i><sub>A</sub> = "+FR("<i>S</i><i>V</i><i>M</i>","<i>a</i><i>w</i><i>v</i>")+"</b> [/mol]","<b>(4)</b> <i>N</i><sub>A</sub> = "+FR("33 × 100 × 284","2.2 × 10<sup>−15</sup> × 1.42 × 10<sup>−2</sup> × 0.050")+" = "+FR("9.372 × 10<sup>5</sup>","1.562 × 10<sup>−18</sup>")+" ≒ <b>6.0 × 10<sup>23</sup> /mol</b>","(考え方のまとめ) 質量 → 物質量 → 分子の数 → 面積、と順にたどり、面積が合うという式を立てる。"]},
{t:"挑戦2 98 % 濃硫酸から 2.0 mol/L の希硫酸をつくる",
 q:"質量パーセント濃度 98 %、密度 1.8 g/cm<sup>3</sup> の濃硫酸 H<sub>2</sub>SO<sub>4</sub> を水でうすめて、2.0 mol/L の希硫酸を 500 mL つくりたい。H<sub>2</sub>SO<sub>4</sub> のモル質量は 98 g/mol とする。",
 sub:["この濃硫酸のモル濃度は何 mol/L か。","必要な濃硫酸は何 mL か。有効数字2桁で答えよ。","うすめるときは、水に濃硫酸を加えるのと、濃硫酸に水を加えるのと、どちらがよいか。理由とともに答えよ。"],
 hints:["濃硫酸 1 L (= 1000 cm<sup>3</sup>) の質量を、密度から求める。そのうち 98 % が H<sub>2</sub>SO<sub>4</sub> である。","「mol/L × g/mol」は質量にならない。希硫酸 500 mL 中の H<sub>2</sub>SO<sub>4</sub> の<b>物質量</b>を先に求め、それを含む濃硫酸の体積を考える。","うすめる前後で、溶質の物質量は変わらない。"],
 ans:"(1) 18 mol/L　(2) 56 mL　(3) 水に濃硫酸を少しずつ加える",
 sol:["<b>(1)</b> 濃硫酸 1 L = 1000 cm<sup>3</sup> の質量: 1.8 g/cm<sup>3</sup> × 1000 cm<sup>3</sup> = 1800 g","このうち H<sub>2</sub>SO<sub>4</sub> は 1800 × "+FR("98","100")+" = 1764 g","物質量は "+FR("1764 g","98 g/mol")+" = 18 mol。つまり、1 L 中に 18 mol あるので、<b>18 mol/L</b>","<b>(2)</b> つくる希硫酸 500 mL 中の H<sub>2</sub>SO<sub>4</sub>: 2.0 mol/L × 0.500 L = 1.0 mol","必要な濃硫酸の体積を <i>x</i> [mL] とすると、うすめる前後で物質量が等しいので、 18 mol/L × "+FR("<i>x</i>","1000")+" L = 1.0 mol","<i>x</i> = "+FR("1.0 × 1000","18")+" = 55.5… ≒ <b>56 mL</b>","(別解) 1.0 mol の H<sub>2</sub>SO<sub>4</sub> は 98 g。これを含む濃硫酸の質量は 98 ÷ 0.98 = 100 g で、体積は "+FR("100 g","1.8 g/cm<sup>3</sup>")+" ≒ 56 cm<sup>3</sup>","<b>(3)</b> <b>水に濃硫酸を少しずつ加える</b>。濃硫酸が水に溶けるときに大量の熱が出るので、濃硫酸に水を加えると、水が沸騰して濃硫酸がはねて危険である。実際には、メスフラスコ(500 mL)に水を入れておき、かき混ぜながら濃硫酸 56 mL を少しずつ加え、冷めてから標線まで水を加える。"]}
];
/* ========== 補12 化学式と物質量 原子・イオンの数【発展・補足】 ========== */
var C12_H="#A9C6E6",C12_O="#E0706A",C12_N="#7C9BE0",C12_S="#E6C84C";
function clu12(cx,cy,cc,ccol,oc,ocol,n,chg,t,sc){
  var o="",i,s=sc||1,P=n===4?[[-27,-27],[27,-27],[-27,27],[27,27]]:n===3?[[0,-34],[-30,20],[30,20]]:[[-34,0],[34,0]];
  o+='<path d="M-60 -52 h-9 v104 h9 M60 -52 h9 v104 h-9" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>';
  P.forEach(function(p){o+='<line x1="0" y1="0" x2="'+p[0]+'" y2="'+p[1]+'" style="stroke:var(--ink);stroke-width:2.4"/>';});
  P.forEach(function(p){o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" style="fill:'+ocol+';stroke:var(--ink);stroke-width:1.6"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" style="font-size:13px;font-weight:700;fill:var(--ink)">'+oc+'</text>';});
  o+='<circle cx="0" cy="0" r="17" style="fill:'+ccol+';stroke:var(--ink);stroke-width:1.8"/><text x="0" y="6" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--ink)">'+cc+'</text>';
  o+='<text x="86" y="-40" style="font-size:22px;font-weight:700;fill:var(--ink)">'+chg+'</text>';
  return G(t,'<g transform="translate('+cx+' '+cy+') scale('+s+')">'+o+'</g>');}
var L12S=[
{d:8,caps:[[0,"ここは発展・補足です。化学式と物質量の関係から原子やイオンの数を求めます。"]],svg:title1("原子・イオンの数を求める")},
/* 1 化学式は粒子の数の比 */
{d:48,caps:[[0,"H₂Oは水分子1個でひとつの塊です。この塊の中にH原子が2個、O原子が1個、入っています。H₂Oを1個、分解するとHが2個、Oが1個、取り出せます。"],[10,"では、H₂Oが10個あったら、どうでしょうか。1個ごとにHが2個ずつ取れるのでH原子は10 × 2 = 20個。O原子は10個です。"],[22,"H₂Oが6.0×10²³個、つまり、1 molあったら、どうでしょうか。H原子は2 × 6.0×10²³個、つまり、2 mol。O原子は1 molです。"],[36,"H₂O : H : O = 1 : 2 : 1。化学式の下付きの数字は個数の比であり、そのまま、物質量の比になります。"]],
 svg:function(){var o="",A="",B="",C="",i,r,c;
  function m3(x,y,t,k){return G(t,'<g transform="translate('+x+' '+y+') scale('+k+')"><line x1="0" y1="-4" x2="-11" y2="8" style="stroke:var(--ink);stroke-width:1.6"/><line x1="0" y1="-4" x2="11" y2="8" style="stroke:var(--ink);stroke-width:1.6"/><circle cx="0" cy="-6" r="8" style="fill:'+C12_O+';stroke:var(--ink);stroke-width:1.3"/><circle cx="-12" cy="8" r="5.5" style="fill:'+C12_H+';stroke:var(--ink);stroke-width:1.3"/><circle cx="12" cy="8" r="5.5" style="fill:'+C12_H+';stroke:var(--ink);stroke-width:1.3"/></g>');}
  function dot(x,y,rr,col,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/>');}
  /* A: 1個 */
  A+=tt(400,40,"H₂O 1個 = ひとつの塊",.4,19,"hv")+ballM("H2O",130,170,2.2,.6)+tt(130,262,"H₂O 1個",1.2,18,"hv")+a10(230,170,330,170,4,"#2E9E8F",4)+tt(280,150,"分解",4.2,18,"hv");
  A+=dot(430,140,17,C12_H,5)+dot(490,140,17,C12_H,5.4)+dot(460,205,22,C12_O,6.4)+tt(460,262,"H 2個 + O 1個",7,20,"hv");
  A+=tt(640,150,"H₂O 1個 → H 2個",7.6,18,"nm")+tt(640,190,"H₂O 1個 → O 1個",8.4,18,"nm");
  o+=ko(9.8,A);
  /* B: 10個 */
  B+=tt(400,40,"H₂O 10個 では?",10.2,19,"hv");
  for(i=0;i<10;i++){B+=m3(52+(i%5)*46,130+Math.floor(i/5)*58,10.6+i*.12,1.05);}
  B+=tt(140,252,"H₂O 10個",12.6,18,"hv")+a10(262,170,330,170,13.4,"#2E9E8F",4)+tt(296,150,"分解",13.6,16,"hv");
  for(i=0;i<20;i++){B+=dot(372+(i%10)*20,132+Math.floor(i/10)*22,7,C12_H,14.4+i*.08);}
  for(i=0;i<10;i++){B+=dot(372+i*20,196,8.5,C12_O,16.4+i*.08);}
  B+=tt(470,246,"H 20個 (= 10 × 2)",18,19,"hv")+tt(470,274,"O 10個",19,19,"hv");
  o+=ko(21.8,B);
  /* C: 1 mol */
  C+=tt(400,40,"H₂O 6.0×10²³個 = 1 mol では?",22.2,19,"hv")+box12(120,170,130,96,22.6,60,"#7FB6E0")+tt(120,236,"H₂O 1 mol",23,17,"hv")+a10(200,170,296,170,24,"#2E9E8F",4);
  C+=box12(390,112,100,62,26,28,C12_H)+box12(510,112,100,62,26.4,28,C12_H)+tt(450,166,"H原子 2 mol",27,17,"hv")+box12(450,238,100,62,29,28,C12_O)+tt(450,284,"O原子 1 mol",30,17,"hv");
  C+=tt(690,140,"H : 2 × 6.0×10²³個",31,15,"nm")+tt(690,166,"= 2 mol",31.4,17,"hv")+tt(690,230,"O : 6.0×10²³個",32.4,15,"nm")+tt(690,256,"= 1 mol",32.8,17,"hv");
  o+=ko(35.8,C);
  o+=tt(400,66,"H₂O : H : O = 1 : 2 : 1",36.2,30,"hv")+tt(400,130,"個数の比 = 物質量の比",38,22,"nm");
  o+=tt(400,250,"化学式の下付き数字 = 個数の比",41,19,"hv")+tt(400,284,"H₂O 10個 → H 20個 ・ 1 mol → H 2 mol",43,17,"cl");
  return o;}},
/* 2 例1 水 9.0 g の H 原子数 */
{d:70,caps:[[0,"水 H₂O 9.0 gに含まれる、水素原子Hの数は何個でしょうか。比で考えます。"],[8,"水のモル質量は18 g/mol。水1 molは18 gでその中にH原子が2 mol、つまり、1.2×10²⁴個、含まれます。"],[18,"表にします。質量が18 gのとき、H原子は1.2×10²⁴個。9.0 gのとき、H原子をx個とします。"],[28,"質量は18 gから9.0 gへ× "+FR("1","2")+" です。H原子の数も、× "+FR("1","2")+" になります。"],[40,"比例式は18 : 9.0 = 1.2×10²⁴ : x。内項の積と外項の積は等しいので18x = 9.0 × 1.2×10²⁴ です。"],[52,"x = "+FR("9.0 × 1.2×10²⁴","18")+" = 6.0×10²³ 個です。"],[62,"9.0 gは0.50 mol。H原子はその2倍の1.0 mol。つまり、アボガドロ定数と同じ6.0×10²³個です。"]],
 svg:ratio12({title:"例1  水 H₂O 9.0 g に含まれる H 原子の数",icon:function(t){return box12(70,150,90,64,t,40,"#7FB6E0")+box12(170,128,56,38,t+.8,12,C12_H)+box12(170,174,56,38,t+1,12,C12_H)+a10(122,150,142,150,t+.6,"#2E9E8F",3)+tt(115,226,"水 1箱 → H原子 2箱",t+1.4,15,"hv");},f1:"質量 … 18 g",f2:"H原子の数 … 1.2×10²⁴ 個",h:["質量 [g]","H原子の数 [個]"],r1:["18","1.2×10²⁴"],r2:["9.0","x"],div:"2",tDiv:28,eq:[["18 : 9.0 = 1.2×10²⁴ : x",40],["18x = 9.0 × 1.2×10²⁴",44],["",52,"9.0 × 1.2×10²⁴","18"]],ans:"6.0×10²³ 個",tAns:54,end:{t:62,frac:.5,lab:"9.0 g = 0.50 mol(半箱)"}})},
/* 3 問いかけ(askAdd で挿入) */
/* 4 多原子イオン */
{d:58,caps:[[0,"原子が複数結合した原子団が電気を帯びたものを多原子イオンといいます。"],[10,"アンモニウムイオン NH₄⁺ はN原子1個とH原子4個がまとまって、+1の電荷をもつ、1個のイオンです。"],[22,"ほかにも水酸化物イオン OH⁻、硝酸イオン NO₃⁻、硫酸イオン SO₄²⁻、炭酸イオン CO₃²⁻、リン酸イオン PO₄³⁻ などがあります。"],[40,"これらはまとまりで1個として数えます。硫酸イオン SO₄²⁻ 1個にはS原子1個とO原子4個が含まれます。"]],
 svg:function(){var o="",A="",B="",C="",D="";
  A+=tt(400,40,"多原子イオン = 原子団が電気を帯びたイオン",.4,19,"hv")+tt(400,290,"まとまりで 1個のイオン",6,20,"hv");
  A+=clu12(400,160,"N",C12_N,"H",C12_H,4,"+",2,1.5);
  o+=ko(9.8,A);
  B+=tt(400,40,"アンモニウムイオン  NH₄⁺",10.2,20,"hv")+clu12(250,170,"N",C12_N,"H",C12_H,4,"+",10.4,1.5)+tt(520,130,"N原子 … 1個",14,22,"nm","start")+tt(520,176,"H原子 … 4個",16,22,"nm","start")+tt(520,222,"電荷 … +1",18,22,"nm","start");
  o+=ko(21.8,B);
  var I=[["NH₄⁺","アンモニウムイオン"],["OH⁻","水酸化物イオン"],["NO₃⁻","硝酸イオン"],["SO₄²⁻","硫酸イオン"],["CO₃²⁻","炭酸イオン"],["PO₄³⁻","リン酸イオン"]];
  C+=tt(400,40,"おもな多原子イオン",22.2,19,"hv");
  I.forEach(function(q,i){var x=24+(i%3)*252,y=64+Math.floor(i/3)*104,t=23+i*1.4;C+=cardR(x,y,236,88,t)+tt(x+118,y+46,q[0],t+.3,32,"hv")+tt(x+118,y+74,q[1],t+.6,15,"nm");});
  o+=ko(39.8,C);
  D+=tt(400,40,"硫酸イオン  SO₄²⁻  1個",40.2,20,"hv")+clu12(250,170,"S",C12_S,"O",C12_O,4,"2−",40.4,1.5)+tt(520,130,"S原子 … 1個",44,22,"nm","start")+tt(520,176,"O原子 … 4個",46,22,"nm","start")+tt(520,222,"電荷 … 2−",48,22,"nm","start")+tt(520,276,"まとまりで 1個として数える",52,17,"hv","start");
  o+=D;
  return o;}},
/* 5 組成式と数 */
{d:58,caps:[[0,"硫酸アンモニウム (NH₄)₂SO₄ は、アンモニウムイオン NH₄⁺ 2個と、硫酸イオン SO₄²⁻ 1個からできています。"],[12,"括弧の外の数字2はNH₄⁺ のまとまりが、2個あることを表します。括弧の中の数字はそのまとまりの中の原子の数です。"],[26,"したがって、1 molの (NH₄)₂SO₄ には、NH₄⁺ が2 mol、SO₄²⁻ が1 mol。"],[36,"原子ではN が2 mol、H が 4 × 2 = 8 mol、S が1 mol、O が4 mol 含まれます。"],[48,"原子の総数は2 + 8 + 1 + 4 = 15 mol です。"]],
 svg:function(){var o="",R=[["N","2 mol",C12_N,36],["H","4 × 2 = 8 mol",C12_H,38],["S","1 mol",C12_S,40],["O","4 mol",C12_O,42]],i;
  o+=tt(190,66,"(NH₄)₂SO₄",.5,30,"hv");
  o+=clu12(78,160,"N",C12_N,"H",C12_H,4,"+",1.4,.7)+clu12(205,160,"N",C12_N,"H",C12_H,4,"+",2.2,.7)+clu12(340,160,"S",C12_S,"O",C12_O,4,"2−",3.2,.7);
  o+=tt(141,232,"NH₄⁺ が 2個",6,16,"hv")+tt(340,232,"SO₄²⁻ が 1個",7,16,"hv");
  o+=G(12,'<path d="M40 246 q101 20 202 0" style="fill:none;stroke:var(--accent);stroke-width:2.4"/>')+tt(190,290,"括弧の外の 2 = まとまりの個数",12.4,16,"hv");
  o+=G(26,'<rect x="476" y="84" width="296" height="34" rx="10" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.6"/>')+tt(624,108,"1 mol あたり",26.2,18,"hv");
  o+=tt(520,146,"NH₄⁺",27,18,"nm","start")+tt(640,146,"2 mol",27.2,18,"hv","start")+tt(520,176,"SO₄²⁻",28,18,"nm","start")+tt(640,176,"1 mol",28.2,18,"hv","start");
  o+=G(35.8,'<line x1="484" y1="190" x2="764" y2="190" style="stroke:var(--muted);stroke-width:1.2"/>');
  R.forEach(function(r,i){var y=214+i*24;o+=G(r[3],'<circle cx="502" cy="'+(y-5)+'" r="8" style="fill:'+r[2]+';stroke:var(--ink);stroke-width:1.4"/>')+tt(524,y,r[0]+" 原子",r[3]+.2,16,"nm","start")+tt(640,y,r[1],r[3]+.4,16,"hv","start");});
  o+=G(48,'<rect x="560" y="288" width="212" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(666,308,"総数 = 15 mol",48.4,17,"hv");
  return o;}},
/* 6 例2 (NH₄)₂SO₄ 6.6 g の NH₄⁺ の数 */
{d:70,caps:[[0,"硫酸アンモニウム (NH₄)₂SO₄ 6.6 gに、含まれる、アンモニウムイオン NH₄⁺ は何個でしょうか。式量は14×2 + 1×8 + 32 + 16×4 = 132 です。"],[8,"モル質量は132 g/mol。1 molにはNH₄⁺ が2 mol、つまり、1.2×10²⁴個、含まれます。"],[18,"表にします。質量が132 gのとき、NH₄⁺ は1.2×10²⁴個。6.6 gのとき、x個とします。"],[28,"質量は132 gから6.6 gへ× "+FR("1","20")+" です。個数も、× "+FR("1","20")+" になります。"],[40,"比例式は132 : 6.6 = 1.2×10²⁴ : x。132x = 6.6 × 1.2×10²⁴ です。"],[52,"x = "+FR("6.6 × 1.2×10²⁴","132")+" = 6.0×10²² 個です。"],[62,"6.6 gは0.050 mol、つまり、1/20箱です。NH₄⁺ の数も1/20箱分の6.0×10²² 個です。"]],
 svg:ratio12({title:"例2  (NH₄)₂SO₄ 6.6 g に含まれる NH₄⁺ の数",icon:function(t){return box12(70,150,90,64,t,40,"#7FB6E0")+box12(170,150,56,64,t+.8,20,C12_N)+a10(122,150,142,150,t+.6,"#2E9E8F",3)+tt(115,226,"1箱 → NH₄⁺ 2箱分",t+1.4,15,"hv");},f1:"質量 … 132 g",f2:"NH₄⁺ の数 … 1.2×10²⁴ 個",h:["質量 [g]","NH₄⁺ の数 [個]"],r1:["132","1.2×10²⁴"],r2:["6.6","x"],div:"20",tDiv:28,eq:[["132 : 6.6 = 1.2×10²⁴ : x",40],["132x = 6.6 × 1.2×10²⁴",44],["",52,"6.6 × 1.2×10²⁴","132"]],ans:"6.0×10²² 個",tAns:54,end:{t:62,frac:.05,lab:"6.6 g = 0.050 mol(1/20箱)"}})},
/* 7 まとめ */
{d:40,caps:[[0,"補12のまとめです。"],[4,"化学式の数字は粒子の数の比です。そのまま、物質量の比になります。"],[16,"多原子イオンはまとまりで1個。括弧の外の数字はそのまとまりの個数です。"],[28,"個数は比計算で物質量をそろえてから、求めます。"]],
 svg:function(){var R=[["化学式の数字","= 粒子の数の比 = 物質量の比  (H₂O : H : O = 1 : 2 : 1)",4],["多原子イオン","まとまりで 1個 ・ (NH₄)₂SO₄ は NH₄⁺ 2個 + SO₄²⁻ 1個",16],["個数の求め方","比で考える → 物質量 × 1個あたりの原子数 × "+na12("",15),28]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(30,y,740,62,r[2])+tt(50,y+40,r[0],r[2]+.2,20,"nm","start")+tt(250,y+40,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
];
askAdd(L12S,ask({ans:"4.8×10²³ 個",q:"アンモニア NH₃ 3.4 g に含まれる、原子の総数は何個でしょうか。|NH₃ のモル質量は 17 g/mol です。",cap:"アンモニア NH₃ 3.4 gに含まれる、原子の総数は何個でしょうか。NH₃のモル質量は17 g/molです。考えてみましょう。",
 ac:"答えは4.8×10²³個です。3.4 gはn = "+FR("3.4 g","17 g/mol")+" = 0.20 mol。NH₃1分子にはN1個とH3個で原子が4個。原子の物質量は0.20 mol × 4 = 0.80 mol。個数は0.80 mol × 6.0×10²³/mol = 4.8×10²³個です。",
 figQ:function(r){return ko(r,ballM("NH3",150,208,1.8,.6)+tt(150,284,"アンモニア NH₃  3.4 g",1,17,"hv")+tt(150,304,"モル質量 17 g/mol",1.4,14,"cl")+tt(560,262,"原子は 全部で 何個?",2,19,"hv"));},
 figA:function(r){return ballM("NH3",150,208,1.8,0)+tt(150,284,"N 1個 + H 3個 = 4個",r+.4,15,"hv")+fe12(440,196,"n =","3.4 g","17 g/mol",r+1,15,"var(--ink)")+tt(560,202,"= 0.20 mol",r+1.4,15,"hv","start")+tt(440,252,"0.20 mol × 4 = 0.80 mol",r+3,15,"nm","start")+tt(440,296,"0.80 mol × 6.0×10²³ /mol = 4.8×10²³ 個",r+5,15,"nm","start");}}),3);
addHd2(L12S,1,[[0,999,"化学式と物質量"]]);
addHd2(L12S,2,[[0,999,"原子の数 例1"]]);
addHd2(L12S,4,[[0,999,"多原子イオン"]]);
addHd2(L12S,5,[[0,999,"組成と物質量"]]);
addHd2(L12S,6,[[0,999,"イオンの数 例2"]]);
addHd2(L12S,7,[[0,999,"まとめ"]]);
addHd2(L12S,0,[[0,999,"発展・補足"]]);
/* ========== 補12-2 水和物と物質量【発展・補足】 ========== */
function wat12(cx,cy,t){return G(t,'<circle cx="'+cx+'" cy="'+cy+'" r="16" style="fill:#9CC9EE;stroke:var(--ink);stroke-width:1.6"/><text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">H₂O</text>');}

function beak12(cx,yb,w,h,lv,t,col){var x=cx-w/2;return G(t,(lv>0?'<rect x="'+x+'" y="'+(yb-lv)+'" width="'+w+'" height="'+lv+'" style="fill:'+(col||'#D6EAF8')+'"/>':'')+'<polyline points="'+x+','+(yb-h)+' '+x+','+yb+' '+(x+w)+','+yb+' '+(x+w)+','+(yb-h)+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>');}
function cry12(cx,yb,n,t,s){s=s||9;var o='',i;for(i=0;i<n;i++){o+='<rect x="'+(cx-n*(s+2)/2+i*(s+2))+'" y="'+(yb-s-2)+'" width="'+s+'" height="'+s+'" rx="1.5" style="fill:#4A8FD6;stroke:var(--ink);stroke-width:1.2"/>';}return G(t,o);}
function flk12(cx,t,lv){var C=' C'+(cx+38)+' 204 '+(cx+40)+' 272 '+cx+' 272 C'+(cx-40)+' 272 '+(cx-38)+' 204 '+(cx-8)+' 196',o='';
 if(lv==='top')o+='<path d="M'+(cx-8)+' 140 L'+(cx+8)+' 140 L'+(cx+8)+' 196'+C+' Z" style="fill:#BBD9F0"/>';
 if(lv==='mid')o+='<path d="M'+(cx-34)+' 225 L'+(cx+34)+' 225 C'+(cx+40)+' 250 '+(cx+30)+' 272 '+cx+' 272 C'+(cx-30)+' 272 '+(cx-40)+' 250 '+(cx-34)+' 225 Z" style="fill:#BBD9F0"/>';
 o+='<path d="M'+(cx-8)+' 105 L'+(cx-8)+' 196 C'+(cx-38)+' 204 '+(cx-40)+' 272 '+cx+' 272 C'+(cx+40)+' 272 '+(cx+38)+' 204 '+(cx+8)+' 196 L'+(cx+8)+' 105" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><line x1="'+(cx-12)+'" y1="140" x2="'+(cx+12)+'" y2="140" style="stroke:#E8793B;stroke-width:2.6"/>';
 return G(t,o);}
function bal12(cx,t){return G(t,'<rect x="'+(cx-100)+'" y="272" width="200" height="38" rx="8" style="fill:#ECEBE6;stroke:var(--ink);stroke-width:2.2"/><rect x="'+(cx-60)+'" y="264" width="120" height="8" rx="3" style="fill:#9A9A94;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(cx+34)+'" y="280" width="58" height="22" rx="4" style="fill:var(--ink)"/>');}
function dsp12(cx,txt,t1,t2){var e='<text x="'+(cx+63)+'" y="296" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#fff">'+txt+'</text>';return G(t1,t2?ko(t2,e):e);}
var L12S2=[
{d:8,caps:[[0,"ここは発展・補足です。水和物を物質量で考えます。"]],svg:title1("水和物と物質量")},
/* 1 水和物とは */
{d:46,caps:[[0,"結晶の中に決まった数の水分子を含む物質を、水和物といい、その水を結晶水といいます。"],[10,"硫酸銅(Ⅱ)五水和物 CuSO₄・5H₂O は、青色の結晶です。CuSO₄ 1組に水分子5個が含まれています。"],[22,"加熱すると結晶水が失われ、白色の硫酸銅(Ⅱ) CuSO₄ になります。結晶水を含まないものを無水物といいます。"],[34,"結晶水が抜けるだけでCuSO₄ の部分は、変わりません。水和物は水も含めて、ひとつの結晶です。そのため、はかり取った質量には結晶水の質量も、含まれます。"]],
 svg:function(){var o="",A="",B="",P=[[-36,-46],[0,-46],[36,-46],[-18,46],[18,46]],i;
  A+=tt(190,68,"硫酸銅(Ⅱ)五水和物  CuSO₄・5H₂O",.4,17,"hv")+tt(190,90,"青色の結晶",.8,15,"cl");
  A+=G(2,'<rect x="130" y="150" width="120" height="60" rx="8" style="fill:#B7D3EE;stroke:var(--ink);stroke-width:2.2"/>')+tt(190,188,"CuSO₄",2.2,24,"hv");
  P.forEach(function(p,j){A+=wat12(190+p[0],180+p[1],11+j*.4);});
  A+=tt(190,300,"水 = 結晶水(5個)",14,17,"hv");
  o+=A;
  o+=G(21.8,'<rect x="360" y="0" width="1" height="1" style="fill:none"/>')+G(22,a10(300,180,430,180,22,"#E8793B",5))+tt(365,160,"加熱",22.2,20,"hv");
  o+=ko(22,"")+tt(600,68,"硫酸銅(Ⅱ)  CuSO₄(無水物)",24,17,"hv")+tt(600,90,"白色",24.4,15,"cl");
  var Bb=G(24,'<rect x="540" y="150" width="120" height="60" rx="8" style="fill:#F4F4F2;stroke:var(--ink);stroke-width:2.2"/>')+tt(600,188,"CuSO₄",24.2,24,"hv");
  var Bw="";P.forEach(function(p,j){Bw+='<g class="fadein" style="--d:25s"><g class="trv" style="--d:25s;--dur:5s;--mx:'+(p[0]>0?110:-110)+'px;--my:-14px"><g style="opacity:1">'+wat12(600+p[0],180+p[1],0)+'</g></g></g>';});
  B="";
  o+=Bb+ko(31,Bw)+tt(600,300,"結晶水が 抜ける",28,17,"hv");
  return o;}},
/* 2 式量 */
{d:44,caps:[[0,"水和物の式量は無水物の式量と結晶水の式量の和です。"],[10,"CuSO₄ はCu 64、S 32、O 16 × 4 で160。H₂O は1 × 2 + 16 で、18 です。"],[22,"CuSO₄・5H₂O の式量は160 + 18 × 5 = 250。モル質量は250 g/mol です。"],[34,"1 molの CuSO₄・5H₂O、250 gのうち、160 gが CuSO₄、90 gが水です。"]],
 svg:function(){var o="",x0=110,W=580,w1=W*160/250,w2=W*90/250;
  o+=tt(400,44,"CuSO₄・5H₂O  1 mol",.4,20,"hv")+G(.8,'<rect x="'+x0+'" y="62" width="'+w1.toFixed(1)+'" height="52" style="fill:#B7D3EE;stroke:var(--ink);stroke-width:2"/><rect x="'+(x0+w1).toFixed(1)+'" y="62" width="'+w2.toFixed(1)+'" height="52" style="fill:#DCEBF7;stroke:var(--ink);stroke-width:2"/>')+tt(x0+w1/2,96,"CuSO₄",1,22,"hv")+tt(x0+w1+w2/2,96,"5H₂O",1.2,22,"hv");
  o+=G(34,tt(x0+w1/2,142,"160 g",34.2,22,"hv")+tt(x0+w1+w2/2,142,"90 g",34.6,22,"hv"))+G(22,tt(400,136,"250 g",22.2,22,"hv","middle")).replace('--d:22s','--d:22s');
  o+=tt(110,186,"CuSO₄ = 64 + 32 + 16 × 4 = 160",10,20,"nm","start")+tt(110,226,"H₂O = 1 × 2 + 16 = 18",14,20,"nm","start")+tt(110,272,"CuSO₄・5H₂O = 160 + 18 × 5 = 250",22.4,22,"hv","start");
  return o;}},
/* 3 例 */
{d:70,caps:[[0,"硫酸銅(Ⅱ)五水和物 CuSO₄・5H₂O 5.0 gを、加熱して、水をすべて失わせると無水物 CuSO₄ は、何gになるでしょうか。比で考えます。"],[8,"モル質量は250 g/mol。水和物1 molは250 gでその中にCuSO₄ が1 mol、つまり、160 g、含まれます。"],[18,"表にします。水和物が250 gのとき、CuSO₄ は160 g。5.0 gのとき、CuSO₄ をx gとします。"],[28,"水和物は250 gから5.0 gへ、× "+FR("1","50")+" です。CuSO₄ の質量も× "+FR("1","50")+" になります。"],[40,"比例式は250 : 5.0 = 160 : x。250x = 5.0 × 160 です。"],[52,"x = "+FR("5.0 × 160","250")+" = 3.2 g です。"],[62,"5.0 gは0.020 mol。CuSO₄ も0.020 mol で、3.2 g。失われた水は5.0 − 3.2 = 1.8 g です。"]],
 svg:ratio12({title:"例1  CuSO₄・5H₂O 5.0 g から得られる CuSO₄ の質量",icon:function(t){return box12(70,150,90,64,t,40,"#7FB6E0")+a10(122,150,142,150,t+.6,"#2E9E8F",3)+box12(176,150,56,64,t+.8,25,"#B7D3EE")+tt(115,226,"水和物 1箱 → CuSO₄ 1箱",t+1.4,15,"hv");},f1:"水和物 … 250 g",f2:"CuSO₄ … 160 g",h:["水和物 [g]","CuSO₄ [g]"],r1:["250","160"],r2:["5.0","x"],div:"50",tDiv:28,eq:[["250 : 5.0 = 160 : x",40],["250x = 5.0 × 160",44],["",52,"5.0 × 160","250"]],ans:"3.2 g",tAns:54,end:{t:62,frac:.02,lab:"5.0 g = 0.020 mol(1/50箱)"}})},
/* 4 溶液をつくる(質量で決める) */
{d:70,caps:[[0,"水和物から溶液をつくる問題を、実験のようすで考えます。まず、質量で決める場合です。CuSO₄・5H₂O 25 g を水 75 g に溶かした水溶液の濃さを求めます。"],[8,"秤にビーカーをのせて、水和物を 25 g 量りとります。"],[16,"そこへ水を 75 g 加えます。秤の表示は 100 g です。量り入れた物の合計が、溶液の質量になります。"],[28,"よくかき混ぜると、結晶は溶けます。溶質は CuSO₄ だけで、結晶水の分は、水の側に加わります。"],[40,"25 g のうち CuSO₄ は 16 g、結晶水は 9 g です。溶媒の水は、75 g + 9 g = 84 g になります。"],[50,"質量パーセント濃度は、"+FR("16 g","100 g")+" × 100 = 16 % です。"],[58,"無水物の粉末なら、CuSO₄ 16 g と水 84 g で同じ溶液になります。質量で決める溶液は、ビーカーに直接量り入れてかまいません。"]],
 svg:function(){var o="",cx=150,yb=264,i,xe;
  o+=tt(400,28,"溶液をつくる ① 質量で決める",.4,17,"hv")+tt(400,50,"CuSO₄・5H₂O 25 g + 水 75 g",.8,14,"cl");
  o+=bal12(cx,1)+dsp12(cx,"0.0 g",1.2,8)+dsp12(cx,"25.0 g",8,16)+dsp12(cx,"100.0 g",16,0);
  o+=beak12(cx,yb,76,84,0,1.4);
  o+=G(16,'<rect x="'+(cx-38)+'" y="'+(yb-60)+'" width="76" height="60" style="fill:#D6EAF8"/>')+G(28,'<rect x="'+(cx-38)+'" y="'+(yb-60)+'" width="76" height="60" style="fill:#9CC9EE"/>');
  o+=G(1.4,'<polyline points="'+(cx-38)+','+(yb-84)+' '+(cx-38)+','+yb+' '+(cx+38)+','+yb+' '+(cx+38)+','+(yb-84)+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>');
  o+=G(8,ko(28,cry12(cx,yb,6,0,9)));
  o+=G(8,ko(16,tt(cx,160,"水和物 25 g",0,15,"hv")+a10(cx,168,cx,196,0,"#4A8FD6",3)))+G(16,ko(28,tt(cx,160,"水 75 g",0,15,"hv")+a10(cx,168,cx,196,0,"#3F7FD0",3)));
  /* 右 */
  var x0=360,W=380,w1=W*.16;
  o+=G(26,ko(40,'<rect x="'+x0+'" y="100" width="'+W+'" height="30" style="fill:#D6EAF8;stroke:var(--ink);stroke-width:2"/>'))+tt(x0+W/2,92,"溶液 100 g",26.4,15,"hv");
  o+=G(40,'<rect x="'+x0+'" y="100" width="'+w1+'" height="30" style="fill:#4A8FD6;stroke:var(--ink);stroke-width:2"/><rect x="'+(x0+w1)+'" y="100" width="'+(W-w1)+'" height="30" style="fill:#D6EAF8;stroke:var(--ink);stroke-width:2"/>')+tc12(x0+w1/2,152,"CuSO₄ 16 g",40.4,14,"#2F6FB5","middle")+tc12(x0+w1+(W-w1)/2,152,"水 84 g(75 g + 結晶水 9 g)",40.8,14,"#3F7FD0","middle");
  var wl=wl12("濃度 [%] =",18)+6,W2=Math.max(wl12("16 g",18),wl12("100 g",18))+8;xe=350+wl+W2+12;
  o+=fe12(350,214,"濃度 [%] =","16 g","100 g",50,18,"var(--ink)")+tt(xe,220,"× 100 = 16 %",50.6,18,"hv","start");
  o+=tt(350,262,"無水物 CuSO₄ 16 g + 水 84 g でも 同じ溶液(100 g)",58,14,"nm","start");
  o+=G(62,'<rect x="330" y="282" width="440" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(550,303,"質量で決める溶液は ビーカーに直接 量り入れてよい",62.4,14,"hv");
  return o;}},
/* 5 溶液をつくる(体積で決める) */
{d:74,caps:[[0,"次は、体積で決める場合です。0.20 mol/L の硫酸銅(Ⅱ)水溶液を 500 mL つくります。必要な水和物は 25 g でした。"],[10,"まず、秤で水和物を 25 g 量りとります。"],[20,"次に、小さなビーカーに入れて、少量の水で溶かします。ここでは、水の量は気にしません。"],[32,"溶けたら、500 mL のメスフラスコに移します。ビーカーに残った液も、水で洗って、フラスコに入れます。"],[46,"最後に、標線まで水を加えて、全体を 500 mL にします。"],[58,"体積は、メスフラスコの標線でしか、正確に決められません。だから、初めから大きなビーカーで溶かすのではなく、溶かしてからフラスコで合わせます。"]],
 svg:function(){var o="",c1=106,c2=292,c3=470,c4=640;
  o+=tt(400,28,"溶液をつくる ② 体積で決める",.4,17,"hv")+tt(400,50,"0.20 mol/L  500 mL",.8,14,"cl");
  /* ① */
  o+=tc12(c1,84,"① 水和物 25 g を量る",10,14,"#2F6FB5","middle")+bal12(c1,10.4).replace('x="0"','x="0"')+dsp12(c1,"25.0 g",10.8,0);
  o+=cry12(c1,264,5,10.6,10)+cry12(c1,254,3,10.7,10);
  o+=a10(214,200,246,200,20,"#2E9E8F",3);
  /* ② */
  o+=tc12(c2,84,"② 小さなビーカーで溶かす",20,14,"#2F6FB5","middle")+beak12(c2,262,60,70,22,20.4)+G(22,'<line x1="'+(c2+6)+'" y1="168" x2="'+(c2-8)+'" y2="246" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/>')+cry12(c2,262,4,20.6,8)+G(26,'<rect x="'+(c2-30)+'" y="240" width="60" height="22" style="fill:#9CC9EE"/>');
  o+=a10(332,200,420,200,32,"#2E9E8F",3);
  /* ③ */
  o+=tc12(c3,84,"③ フラスコに移す",32,14,"#2F6FB5","middle")+flk12(c3,32.4,'mid')+tt(c3+16,166,"洗液も",32.8,12,"cl","start");
  o+=a10(522,200,590,200,46,"#2E9E8F",3);
  /* ④ */
  o+=tc12(c4,84,"④ 標線まで水を加える",46,14,"#2F6FB5","middle")+flk12(c4,46.4,'top')+tt(c4+18,144,"標線",47,13,"hv","start")+tt(c4+48,246,"全体で 500 mL",48,12,"hv","start");
  o+=G(58,'<rect x="250" y="288" width="500" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(500,307,"体積は メスフラスコの標線で決める(水の量は決まっていない)",58.4,14,"hv");
  return o;}},
/* 6 言い回しのちがい */
{d:60,caps:[[0,"問題文の書き方には、2通りあります。「水 100 g に溶かす」と「全体で 100 mL にする」では、溶液がちがいます。"],[10,"「水 100 g に溶かす」場合です。水 100 g に粉末 25 g を溶かすと、溶液の質量は 100 g + 25 g = 125 g になります。体積も 100 mL より大きくなります。"],[28,"「全体で 100 mL にする」場合です。粉末を入れてから、全体が 100 mL になるように水を加えます。だから、水は 100 mL より少なくなります。"],[44,"質量で決めるなら水の質量、体積で決めるなら全体の体積です。どちらで決めているかを、問題文から読みとります。"],[54,"水和物を使うときは、量りとった質量に、結晶水も含まれることを忘れないようにします。"]],
 svg:function(){var o="";
  o+=tt(200,66,"「水 100 g に溶かす」",.4,16,"hv")+tt(600,66,"「全体で 100 mL にする」",.4,16,"hv")+G(.6,'<line x1="400" y1="60" x2="400" y2="300" style="stroke:var(--ink);stroke-width:1.4;stroke-dasharray:6 5;opacity:.35"/>');
  o+=beak12(100,260,70,130,70,1)+G(1.4,'<line x1="60" y1="190" x2="140" y2="190" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 4"/>')+tt(100,284,"水 100 g",1.8,14,"hv");
  o+=a10(150,215,236,215,10,"#4A8FD6",3)+tt(193,200,"+ 粉末 25 g",10.4,13,"nm");
  o+=beak12(290,260,70,130,88,11)+G(11,'<line x1="250" y1="190" x2="330" y2="190" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 4"/>')+cry12(290,260,4,10.6,8)+G(20,ko(28,'<rect x="0" y="0" width="0" height="0"/>'))+tt(290,284,"溶液 125 g",16,14,"hv")+tt(366,180,"ふえる",18,13,"hv","end");
  o+=flk12(560,28,'top')+cry12(560,272,3,28.4,7)+tt(588,144,"標線 = 100 mL",29,13,"hv","start")+tt(616,230,"粉末が体積をしめる",34,13,"nm","start")+tt(616,252,"→ 水は 100 mL より少ない",36,13,"hv","start");
  o+=G(44,'<rect x="40" y="296" width="320" height="26" rx="13" style="fill:var(--accent);opacity:.16"/>')+tt(200,314,"質量で決める → 水の質量が基準",44.4,13,"hv")+G(46,'<rect x="440" y="296" width="320" height="26" rx="13" style="fill:var(--accent);opacity:.16"/>')+tt(600,314,"体積で決める → 全体の体積が基準",46.4,13,"hv");
  return o;}},
/* 4 例2 溶液の調製(モル濃度) */
{d:70,caps:[[0,"0.20 mol/Lの硫酸銅(Ⅱ)水溶液を、500 mL、つくります。溶質の CuSO₄ は0.20 mol/L × 0.500 L = 0.10 mol 必要です。水和物は水も含めて結晶なのではかり取るのは水和物です。"],[8,"CuSO₄ 1 molは水和物1 mol。水和物のモル質量は250 g/molなので、水和物1 molは250 gです。"],[18,"表にします。水和物が1 molのとき、250 g。0.10 molのとき、水和物をx gとします。"],[28,"水和物は1 molから0.10 molへ、× "+FR("1","10")+" です。質量も、× "+FR("1","10")+" になります。"],[40,"比例式は1 : 0.10 = 250 : x。x = 0.10 × 250 です。"],[52,"x = 0.10 × 250 = 25 g です。"],[62,"水和物25 gを水に溶かして、全体を500 mLにします。結晶水の水も溶媒の一部になるので加える水の量は決まっていません。メスフラスコで全体を500 mLに合わせます。"]],
 svg:ratio12({title:"例2  0.20 mol/L の CuSO₄ 水溶液 500 mL をつくる",lab1:"水和物",icon:function(t){return box12(70,150,90,64,t,25,"#B7D3EE")+a10(122,150,142,150,t+.6,"#2E9E8F",3)+box12(176,150,56,64,t+.8,40,"#7FB6E0")+tt(115,226,"CuSO₄ 0.10 mol ← 水和物 ? g",t+1.4,15,"hv");},f1:"必要な CuSO₄ … 0.20 mol/L × 0.500 L = 0.10 mol",f2:"水和物 1 mol … 250 g",h:["水和物 [mol]","質量 [g]"],r1:["1","250"],r2:["0.10","x"],div:"10",tDiv:28,eq:[["1 : 0.10 = 250 : x",40],["x = 0.10 × 250",44],["",99]],ans:"25 g",tAns:54,end:{t:62,frac:.1,lab:"0.10 mol(1/10箱)= 25 g"}})},
/* 5 まとめ */
{d:36,caps:[[0,"補12-2のまとめです。"],[4,"水和物は結晶水を含む結晶です。式量は無水物と結晶水の式量の和です。"],[16,"CuSO₄・5H₂O 1 molは250 g。そのうち、160 gが CuSO₄、90 gが水です。"],[26,"質量は比計算で求め、結晶水の数は物質量の比から決まります。"]],
 svg:function(){var R=[["水和物","結晶水を含む結晶 ・ はかり取る質量に結晶水も含まれる",4],["式量","160 + 18 × 5 = 250 ・ 水和物 250 : CuSO₄ 160 : 水 90",16],["結晶水の数 x","水の物質量 : 無水物の物質量 = x : 1",26]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(30,y,740,62,r[2])+tt(50,y+40,r[0],r[2]+.2,20,"nm","start")+tt(200,y+40,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
];
askAdd(L12S2,ask({ans:"x = 5",q:"CuSO₄・xH₂O 2.50 g を加熱すると、CuSO₄ が 1.60 g 残りました。|x の値はいくつでしょうか。(CuSO₄ = 160、H₂O = 18)",cap:"硫酸銅(Ⅱ)の水和物 CuSO₄・xH₂O 2.50 gを、加熱するとCuSO₄ が1.60 g、残りました。結晶水の数 x はいくつでしょうか。考えてみましょう。",
 ac:"答えはx = 5 です。加熱で失われた水は2.50 − 1.60 = 0.90 g。水の物質量はn = "+FR("0.90 g","18 g/mol")+" = 0.050 mol。残った CuSO₄ はn = "+FR("1.60 g","160 g/mol")+" = 0.010 mol。水 : CuSO₄ = 0.050 : 0.010 = 5 : 1 なので、x = 5 です。",
 figQ:function(r){return ko(r,'<rect x="60" y="150" width="110" height="60" rx="8" style="fill:#B7D3EE;stroke:var(--ink);stroke-width:2.2"/>'+tt(115,186,"CuSO₄・xH₂O",.6,15,"hv")+tt(115,230,"2.50 g",.8,20,"hv")+a10(185,180,255,180,1.2,"#E8793B",4)+tt(220,164,"加熱",1.4,15,"hv")+'<rect x="270" y="150" width="110" height="60" rx="8" style="fill:#F4F4F2;stroke:var(--ink);stroke-width:2.2"/>'+tt(325,186,"CuSO₄",1.6,18,"hv")+tt(325,230,"1.60 g",1.8,20,"hv")+tt(220,290,"x = ?",2.4,22,"hv"));},
 figA:function(r){var w="";for(var q=0;q<5;q++){w+=G(r+3.4+q*.3,'<circle cx="'+(176+q*26)+'" cy="224" r="10" style="fill:#D6EAF8;stroke:#3F7FD0;stroke-width:2"/>');}
 return G(r+.2,'<rect x="50" y="130" width="192" height="30" style="fill:#B7D3EE;stroke:var(--ink);stroke-width:2"/><rect x="242" y="130" width="108" height="30" style="fill:#D6EAF8;stroke:var(--ink);stroke-width:2"/>')+tt(146,150,"CuSO₄ 1.60 g",r+.4,13,"hv")+tt(296,150,"H₂O 0.90 g",r+.6,13,"hv")+tt(200,122,"2.50 g",r+.3,14,"nm")+G(r+2.6,'<rect x="50" y="206" width="70" height="36" rx="5" style="fill:#B7D3EE;stroke:var(--ink);stroke-width:2"/>')+tt(85,229,"CuSO₄",r+2.8,14,"hv")+w+tt(85,262,"0.010 mol",r+3,12,"cl")+tt(240,262,"0.050 mol",r+3.6,12,"cl")+tt(200,292,"1組に 水分子 5 個 → x = 5",r+5,16,"hv")+tt(440,178,"水 : 2.50 − 1.60 = 0.90 g",r+1,15,"nm","start")+fe12(440,218,"n(H₂O) =","0.90 g","18 g/mol",r+2,14,"var(--ink)")+tt(600,224,"= 0.050 mol",r+2.6,14,"hv","start")+fe12(440,262,"n(CuSO₄) =","1.60 g","160 g/mol",r+3.4,14,"var(--ink)")+tt(618,268,"= 0.010 mol",r+4,14,"hv","start")+tt(440,300,"0.050 : 0.010 = 5 : 1",r+5.2,15,"hv","start");}}),8);
addHd2(L12S2,1,[[0,999,"水和物"]]);
addHd2(L12S2,2,[[0,999,"水和物の式量"]]);
addHd2(L12S2,3,[[0,999,"水和物 例1"]]);
addHd2(L12S2,4,[[0,999,"溶液の調製(質量)"]]);
addHd2(L12S2,5,[[0,999,"溶液の調製(体積)"]]);
addHd2(L12S2,6,[[0,999,"溶液の言い回し"]]);
addHd2(L12S2,7,[[0,999,"水和物 例2"]]);
addHd2(L12S2,9,[[0,999,"まとめ"]]);
addHd2(L12S2,0,[[0,999,"発展・補足"]]);
/* ========== 第13回 化学反応式と量的関係 ========== */
var OR13="#E8793B",BL13="#3F7FD0",TL13="#2E9E8F",RD13="#D0453A",INK13="var(--ink)";
function lay13(toks,sz,cx,gap){var ws=toks.map(function(k){return wl12(k[0],sz)+(k[3]===undefined?gap:k[3]);}),tot=0,x,xs=[],lg=toks[toks.length-1][3];ws.forEach(function(w){tot+=w;});tot-=(lg===undefined?gap:lg);x=cx-tot/2;toks.forEach(function(k,i){xs.push(x+wl12(k[0],sz)/2);x+=ws[i];});return xs;}
function eq13(toks,sz,cx,y,gap){var xs=lay13(toks,sz,cx,gap),o="";toks.forEach(function(k,i){o+=tc12(xs[i].toFixed(1),y,k[0],k[2],sz,k[1]||INK13);});return o;}
function T13(c,f,t,col){var a=[];if(c!=="")a.push([c,OR13,t,3]);a.push([f,col||INK13,t]);return a;}
function P13(t,s){return [[s||"+","var(--muted)",t]];}
function rx13(L,R,t){var a=[];L.forEach(function(p,i){if(i)a=a.concat(P13(t));a=a.concat(T13(p[0],p[1],t));});a=a.concat(P13(t,"→"));R.forEach(function(p,i){if(i)a=a.concat(P13(t));a=a.concat(T13(p[0],p[1],t));});return a;}
function mol13(k,x,y,s,t){if(k==="O2")return G(t,ball((x-9*s).toFixed(1),y,(9*s).toFixed(1),AC.O)+ball((x+9*s).toFixed(1),y,(9*s).toFixed(1),AC.O));return ballM(k,x,y,s,t);}
var MW13={H2:40,O2:42,H2O:52,CH4:62,CO2:72,NH3:54,N2:42};
function mols13(k,n,cx,y,s,t,g){var o="",i;g=g||MW13[k]*s+8;for(i=0;i<n;i++)o+=mol13(k,cx+(i-(n-1)/2)*g,y,s,t);return o;}
function row13(items,cx,y,s,t){var ws=items.map(function(it){return it.length===1?30:(MW13[it[0]]*s+8)*it[1]-8;}),tot=0,x,o="";ws.forEach(function(w){tot+=w;});x=cx-tot/2;items.forEach(function(it,i){var w=ws[i],c=x+w/2;if(it.length===1)o+=tc12(c,y+8,it[0],t,26,"var(--muted)");else o+=mols13(it[0],it[1],c,y,s,t,MW13[it[0]]*s+8);x+=w+0;});return o;}
function cnt13(t,vals,y){var o="";vals.forEach(function(v,i){var cx=190+i*210,ok=v[1]===v[2],col=ok?TL13:RD13;o+=cardR(cx-95,y,190,64,t).replace('class="card"','class="card" style="stroke:'+col+';stroke-width:2.4"')+tt(cx-62,y+42,v[0],t+.2,26,"hv")+tc12(cx+14,y+40,"左 "+v[1]+(ok?" = ":" ≠ ")+"右 "+v[2],t+.4,17,col)+tc12(cx+78,y+42,ok?"✓":"✗",t+.6,24,col);});return o;}
function pill13(x,y,w,txt,t,sz,col){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="28" rx="14" style="fill:'+(col||"var(--accent)")+';opacity:.16"/>')+tt(x+w/2,y+20,txt,t+.3,sz||15,"hv");}
/* 比の表: o={eq,cols,coef,given,unit,mult,ans,tc,tg,tm,ta} */
function eqAt13(ex,terms,seps,y,sz,t){var o="";terms.forEach(function(p,i){o+=eq13(T13(p[0],p[1],t),sz,ex[i],y,3);if(i<terms.length-1)o+=tc12(((ex[i]+ex[i+1])/2).toFixed(1),y,seps[i],t,sz,"var(--muted)");});return o;}
function tab13(o){return function(){var cx=o.cx||[290,470,650],s="",i;
  s+=eqAt13(o.ex||cx,o.terms,o.seps,112,22,.5);
  s+=tt(24,155,"反応式の係数",o.tc+.2,15,"hv","start")+tt(24,241,o.lab||"実際の量",o.tg,15,"hv","start");
  o.coef.forEach(function(c,i){s+=cardR(cx[i]-65,124,130,46,o.tc+.3+i*.2)+tt(cx[i],155,c+(o.cunit===undefined?" "+o.unit:o.cunit),o.tc+.5+i*.2,20,"nm");});
  o.given.forEach(function(g,i){var known=g!=="x"&&g!=="y";s+=cardR(cx[i]-65,210,130,46,o.tg+i*.3)+(known?tt(cx[i],241,g+" "+o.unit,o.tg+.3+i*.3,20,"nm"):ko(o.ta,tt(cx[i],241,g,o.tg+.3+i*.3,22,"hv"))+G(o.ta,tt(cx[i],241,o.ans[i]+" "+o.unit,o.ta,20,"hv")));});
  cx.forEach(function(x,i){s+=a10(x,174,x,206,o.tm+i*.4,OR13,3.4)+tc12(x+14,196,"× "+o.mult,o.tm+.3+i*.4,18,OR13,"start");});
  s+=G(o.ta,'<rect x="200" y="272" width="400" height="38" rx="12" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.6"/>')+tt(400,298,o.ansText,o.ta+.3,20,"hv");
  return s;};}
var L13=[
{d:6,caps:[[0,"第13回は化学反応式と量的関係です。反応のときの物質の量を、式から計算できるようになりましょう。"]],svg:title1("係数の合わせ方・量的な関係・過不足のある反応")},
/* 1 化学反応式とは */
{d:54,caps:[[0,"物質が別の物質に変わる変化を、化学式を使って表したものを化学反応式といいます。水素が燃えて水ができる反応は、2H₂ + O₂ → 2H₂O と書きます。"],[15,"反応する前の物質を反応物、反応してできた物質を生成物といいます。矢印の左側が反応物で、右側が生成物です。"],[27,"化学式の前についている数字を係数といいます。係数は反応する粒子の数の比を表します。係数が1のときは省略します。"],[39,"図で見ると、水素分子2個と酸素分子1個から、水分子2個ができています。反応の前後で、原子の種類と数は変わりません。"]],
 svg:function(){var o="",T=rx13([["2","H₂"],["","O₂"]],[["2","H₂O"]],.6),xs=lay13(T,30,400,12),ym=148,e=232;
  o+=mols13("H2",2,(xs[0]+xs[1])/2,ym,1.3,.8,52)+mol13("O2",xs[3],ym,1.6,.8)+mols13("H2O",2,(xs[5]+xs[6])/2+22,ym,1.3,.8,66)+tc12(xs[2],ym+8,"+",.8,26,"var(--muted)")+tc12(xs[4],ym+8,"→",.8,26,"var(--muted)");
  o+=eq13(T,30,400,e,12);
  o+=G(15,'<path d="M'+(xs[0]-34)+' 250 v8 H'+(xs[3]+30)+' v-8" style="fill:none;stroke:'+BL13+';stroke-width:2.2"/><path d="M'+(xs[5]-34)+' 250 v8 H'+(xs[6]+56)+' v-8" style="fill:none;stroke:'+OR13+';stroke-width:2.2"/>')+tc12((xs[0]+xs[3])/2,280,"反応物",15.4,18,BL13)+tc12((xs[5]+xs[6])/2+10,280,"生成物",16,18,OR13);
  o+=ko(38,"");
  o+=G(27,'<rect x="'+(xs[0]-18)+'" y="206" width="36" height="34" rx="8" style="fill:none;stroke:'+RD13+';stroke-width:2.4"/><rect x="'+(xs[5]-18)+'" y="206" width="36" height="34" rx="8" style="fill:none;stroke:'+RD13+';stroke-width:2.4"/>')+tc12(xs[0]+10,196,"係数",27.4,16,RD13,"middle")+tc12(xs[5]+10,196,"係数",27.8,16,RD13,"middle");
  o+=pill13(140,292,520,"反応の前後で 原子の種類と数は同じ(H 4個 ・ O 2個)",39,15);
  return o;}},
/* 2 目算法 */
{d:66,caps:[[0,"係数の合わせ方を見ていきます。反応の前後で原子の種類と数が同じになるように、係数を決めます。メタン CH₄ の燃焼を例に考えましょう。"],[14,"まず係数をつけずに式を書きます。炭素 C は左右とも1個でそろっています。水素 H は左が4個で右が2個です。酸素 O は左が2個で右が3個です。"],[30,"そこで水素から合わせます。H₂O の係数を2にすると右の水素が4個になり、左右そろいました。"],[42,"すると右の酸素は CO₂ の2個と H₂O の2個で、合わせて4個です。左の酸素を4個にするため、O₂ の係数を2にします。"],[56,"これですべての原子の数がそろいました。数の合わない原子を順にそろえていくこの方法を、目算法といいます。"]],
 svg:function(){var o="",V=[
  {a:.5,b:30,L:[["","CH₄"],["","O₂"]],R:[["","CO₂"],["","H₂O"]],m:[["CH4",1],["+"],["O2",1],["→"],["CO2",1],["+"],["H2O",1]],c:[["C",1,1],["H",4,2],["O",2,3]],n:"①  左右の原子の数を数える"},
  {a:30,b:42,L:[["","CH₄"],["","O₂"]],R:[["","CO₂"],["2","H₂O"]],m:[["CH4",1],["+"],["O2",1],["→"],["CO2",1],["+"],["H2O",2]],c:[["C",1,1],["H",4,4],["O",2,4]],n:"②  H をそろえる → H₂O に 2"},
  {a:42,b:999,L:[["","CH₄"],["2","O₂"]],R:[["","CO₂"],["2","H₂O"]],m:[["CH4",1],["+"],["O2",2],["→"],["CO2",1],["+"],["H2O",2]],c:[["C",1,1],["H",4,4],["O",4,4]],n:"③  O をそろえる → O₂ に 2"}];
  V.forEach(function(v,i){var s=eq13(rx13(v.L,v.R,v.a),26,400,78,10)+row13(v.m,400,142,.9,v.a+.4)+cnt13(v.a+1.2,v.c,196)+(i===2?ko(56,pill13(250,282,300,v.n,v.a+1.6,15)):pill13(250,282,300,v.n,v.a+1.6,15));o+=(v.b<999?ko(v.b,s):s);});
  o+=pill13(210,282,380,"目算法 … 数の合わない原子を順にそろえる",56.4,15,"#8E6FC2");
  return o;}},
];
function fet13(x,cy,lead,n,d,tail,t,sz,col){var wl=wl12(lead,sz)+6,W=Math.max(wl12(n,sz),wl12(d,sz))+8;return fe12(x,cy,lead,n,d,t,sz,col)+tc12(x+wl+W+8,cy+sz*.35,tail,t+.3,sz,col,"start");}

var KM13={"CH₄":"CH4","O₂":"O2","CO₂":"CO2","H₂O":"H2O","H₂":"H2"};
function under13(toks,sz,cx,y,s,t){var xs=lay13(toks,sz,cx,10),o="";toks.forEach(function(k,i){var kind=KM13[k[0]];if(!kind)return;var n=1,c=xs[i],pk=toks[i-1];if(pk&&pk[1]===OR13){n=+pk[0];c=(xs[i-1]+xs[i])/2;}o+=mols13(kind,n,c,y,s,t,MW13[kind]*s+6);});return o;}
/* 第13回 つづき */
L13.splice(L13.length,0,
/* 3 未定係数法 */
{d:70,caps:[[0,"係数が合わせにくいときは、未定係数法を使います。エタン C₂H₆ の燃焼で考えましょう。係数をそれぞれ a、b、c、d とおきます。"],[13,"炭素 C は左が 2a 個で右が c 個なので、2a = c です。水素 H は左が 6a 個で右が 2d 個なので、6a = 2d。酸素 O は左が 2b 個で右が 2c + d 個なので、2b = 2c + d です。"],[34,"a = 1 とおきます。すると c = 2、d = 3 と決まります。酸素の式に入れると 2b = 2 × 2 + 3 = 7 なので、b は 2 分の 7 です。"],[52,"係数が分数になったので、すべてを2倍して整数にします。a = 2、b = 7、c = 4、d = 6 です。"],[62,"答えは 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O です。分数が出たら、整数になるように全体を何倍かします。"]],
 svg:function(){var o="",A=eq13(rx13([["a","C₂H₆"],["b","O₂"]],[["c","CO₂"],["d","H₂O"]],.5),26,400,76,10),B=eq13(rx13([["2","C₂H₆"],["7","O₂"]],[["4","CO₂"],["6","H₂O"]],52),26,400,76,10);
  var R=[["C","2a = c","左の C 2a 個 = 右の C c 個",AC.C,14],["H","6a = 2d","左の H 6a 個 = 右の H 2d 個","#BDE3F5",22],["O","2b = 2c + d","左の O 2b 個 = 右の O 2c + d 個",AC.O,28]];
  o+=ko(52,A)+B;
  R.forEach(function(r,i){var y=150+i*52;o+=ion(52,y-6,17,r[0],r[3],r[4],17)+tt(84,y,r[1],r[4]+.4,22,"nm","start")+tt(84,y+20,r[2],r[4]+.8,13,"cl","start");});
  o+=tt(450,150,"a = 1 とおく",34,20,"hv","start")+tt(450,196,"c = 2",38,22,"nm","start")+tt(560,196,"d = 3",38.4,22,"nm","start")+tt(450,236,"2b = 2 × 2 + 3 = 7",42,20,"nm","start")+fe12(450,282,"b =","7","2",46,22,INK13);
  o+=tc12(560,288,"× 2 → a = 2  b = 7  c = 4  d = 6",52.4,15,OR13,"start")+pill13(30,282,380,"分数が出たら 全体を何倍かして 整数にする",56,15);
  return o;}},
/* 4 係数の意味 */
{d:58,caps:[[0,"係数は反応する粒子の数の比を表します。2H₂ + O₂ → 2H₂O では、水素分子2個と酸素分子1個が反応して、水分子2個ができます。粒子の数の比は 2 : 1 : 2 です。"],[16,"粒子6.0×10²³個の集団が1 molでしたね。だから、同じ比で、物質量も 2 mol : 1 mol : 2 mol です。係数の比は、物質量の比に等しいのです。"],[32,"気体の体積は、同じ温度と圧力なら物質量に比例します。だから気体の体積の比も 2 : 1 : 2 です。"],[44,"ただし質量の比は、係数の比になりません。水素4 g、酸素32 g、水36 gで、比は 1 : 8 : 9 です。物質ごとにモル質量がちがうからです。"]],
 svg:function(){var o="",cx=[270,420,570],H=[["2","H₂"],["","O₂"],["2","H₂O"]],lab=[["粒子の数",.6],["物質量",17],["気体の体積",33],["質量",45]],ys=[122,186,240,294],rt=[[.6,"2 : 1 : 2"],[28,"2 : 1 : 2"],[41,"2 : 1 : 2"],[52,"1 : 8 : 9"]];
  H.forEach(function(h,i){o+=eq13(T13(h[0],h[1],.4),22,cx[i],62,3);});
  lab.forEach(function(l,i){o+=tt(24,ys[i]+6,l[0],l[1],17,"hv","start");if(i)o+=G(l[1],'<line x1="20" y1="'+(ys[i]-26)+'" x2="780" y2="'+(ys[i]-26)+'" style="stroke:var(--muted);stroke-width:.8;opacity:.5"/>');});
  o+=tt(24,ys[2]+26,"(同温・同圧)",33,12,"cl","start");
  o+=mols13("H2",2,cx[0],ys[0],.9,.6,48)+mol13("O2",cx[1],ys[0],1.2,.8)+mols13("H2O",2,cx[2],ys[0],.9,1,58);
  o+=tt(cx[0],ys[1]+8,"2 mol",17.2,22,"nm")+tt(cx[1],ys[1]+8,"1 mol",17.6,22,"nm")+tt(cx[2],ys[1]+8,"2 mol",18,22,"nm");
  [2,1,2].forEach(function(n,i){var k;for(k=0;k<n;k++)o+=cloud12(cx[i]+(k-(n-1)/2)*52,ys[2]-2,.42,33.2+i*.3);});
  o+=tt(cx[0],ys[3]+8,"4 g",45.2,22,"nm")+tt(cx[1],ys[3]+8,"32 g",45.6,22,"nm")+tt(cx[2],ys[3]+8,"36 g",46,22,"nm");
  rt.forEach(function(r,i){var c=i===3?RD13:OR13;o+=tc12(702,ys[i]+8,r[1],r[0]+.4,22,c);});
  o+=tc12(702,ys[3]+30,"係数の比と ちがう",52.6,13,RD13)+G(52.2,'<path d="M628 '+(ys[3]-8)+' l14 14 m0 -14 l-14 14" style="stroke:'+RD13+';stroke-width:3;stroke-linecap:round"/>');
  return o;}},
/* 5 量的関係 例1 */
{d:50,caps:[[0,"では、反応式を使って量を計算してみましょう。水素 H₂ 4.0 molが完全に燃えるとき、必要な酸素 O₂ と、生じる水 H₂O は、それぞれ何 molでしょうか。"],[14,"まず、反応式の係数を表にします。2H₂ + O₂ → 2H₂O ですから、物質量の比は 2 : 1 : 2 です。"],[22,"水素は2 molから4.0 molへ、2倍になっています。係数の比がそのまま物質量の比ですから、ほかの物質も同じ2倍にします。"],[36,"酸素は1 molの2倍で2.0 mol、水は2 molの2倍で4.0 molです。"]],
 svg:tab13({terms:[["2","H₂"],["","O₂"],["2","H₂O"]],seps:["+","→"],cols:["H₂","O₂","H₂O"],coef:["2","1","2"],given:["4.0","x","y"],unit:"mol",mult:"2",ans:["","2.0","4.0"],ansText:"O₂ 2.0 mol  ・  H₂O 4.0 mol",tc:14.5,tg:19,tm:24,ta:36.5})},
/* 6 量的関係 例2 質量・体積 */
{d:66,caps:[[0,"質量や体積が与えられたときは、物質量を経由して考えます。メタン CH₄ 8.0 gが完全に燃えるとき、生じる CO₂ の質量と、標準状態での体積を求めましょう。"],[14,"反応式は CH₄ + 2O₂ → CO₂ + 2H₂O です。まず CH₄ の質量を物質量に直します。モル質量は16 g/molなので、n = "+FR("8.0 g","16 g/mol")+" = 0.50 mol です。"],[30,"次に係数の比を使います。CH₄ と CO₂ の係数はどちらも1なので、CO₂ も0.50 mol できます。"],[42,"最後に物質量を質量と体積に直します。CO₂ のモル質量は44 g/molなので、0.50 × 44 で22 g。標準状態の体積は、0.50 × 22.4 で11.2 L です。"],[56,"質量、物質量、係数の比、物質量、質量や体積。この順に進めばよいのです。"]],
 svg:function(){var o="",nd=function(x,y,w,a,b,t,col){return cardR(x,y,w,56,t).replace('class="card"','class="card" style="stroke:'+col+';stroke-width:2.4"')+tt(x+w/2,y+22,a,t+.2,14,"cl")+tt(x+w/2,y+46,b,t+.4,19,"hv");};
  o+=eq13(rx13([["","CH₄"],["2","O₂"]],[["","CO₂"],["2","H₂O"]],.5),22,400,62,10);
  o+=nd(20,120,140,"CH₄","8.0 g",8,INK13)+nd(220,120,140,"CH₄","0.50 mol",16,BL13)+nd(440,120,140,"CO₂","0.50 mol",30,TL13)+nd(640,76,150,"CO₂ の質量","22 g",42,OR13)+nd(640,168,150,"CO₂ の体積(標準状態)","11.2 L",44,OR13);
  o+=a10(160,148,220,148,16,BL13,3.6)+a10(360,148,440,148,30,TL13,3.6)+a10(580,148,640,104,42,OR13,3.6)+a10(580,148,640,196,44,OR13,3.6);
  o+=tc12(190,112,"①",16,22,BL13)+tc12(400,112,"②",30,22,TL13)+tc12(610,112,"③",42,22,OR13);
  o+=fet13(24,262,"n =","8.0 g","16 g/mol","= 0.50 mol",17,17,BL13)+tc12(300,268,"係数の比 1 : 1 より 0.50 mol",31,16,TL13,"start")+tc12(640,262,"0.50 × 44 = 22 g",43,15,OR13,"start")+tc12(640,284,"0.50 × 22.4 = 11.2 L",45,15,OR13,"start");
  o+=pill13(100,292,600,"質量 → 物質量 → 係数の比 → 物質量 → 質量・体積",56,16);
  return o;}},
/* 7 量的関係 例3 体積 */
{d:56,caps:[[0,"気体の反応では、体積で計算することもできます。同じ温度と圧力のもとで、気体の体積の比は物質量の比に等しいからです。"],[13,"プロパン C₃H₈ 2.0 Lが完全に燃えるとき、必要な酸素と、生じる二酸化炭素は何 Lでしょうか。体積はすべて、同じ温度と圧力で測ったものとします。"],[28,"係数の比は C₃H₈ : O₂ : CO₂ = 1 : 5 : 3 です。プロパンは1から2.0へ、2倍になっています。"],[42,"だから酸素は5の2倍で10 L、二酸化炭素は3の2倍で6.0 Lです。体積のまま計算できるので、22.4 L/mol を使う必要はありません。"]],
 svg:tab13({cx:[210,380,550],ex:[210,380,550,720],terms:[["","C₃H₈"],["5","O₂"],["3","CO₂"],["4","H₂O"]],seps:["+","→","+"],cols:["C₃H₈","O₂","CO₂"],coef:["1","5","3"],cunit:"",lab:"実際の体積",given:["2.0","x","y"],unit:"L",mult:"2",ans:["","10","6.0"],ansText:"O₂ 10 L  ・  CO₂ 6.0 L",tc:28.5,tg:32,tm:36,ta:42.5})},
/* 8 過不足とは */
{d:58,caps:[[0,"ここまでは、反応する物質がちょうどの量のときでした。実際には、片方が多すぎたり少なすぎたりすることがあります。"],[10,"たとえば、水素分子4個と酸素分子1個を反応させます。2H₂ + O₂ → 2H₂O なので、酸素1個と反応できる水素は2個だけです。"],[26,"酸素分子がなくなると、反応は止まります。生じる水分子は2個で、反応しなかった水素分子2個が余ります。"],[40,"このように、先になくなる物質が、生成物の量を決めます。"],[48,"反応のあとに、何が何 mol 残るのかを調べるのが、過不足のある反応の計算です。"]],
 svg:function(){var o="",B=function(x,y,t){return cardR(x,y,260,140,t);};
  o+=tt(170,98,"反応前",10.4,18,"hv")+B(40,110,10.4)+tt(630,98,"反応後",27,18,"hv")+B(500,110,27);
  o+=mols13("H2",2,125,150,1.2,10.8,60)+mol13("O2",230,150,1.5,11.2)+mols13("H2",2,125,215,1.2,11.6,60);
  o+=eq13(rx13([["2","H₂"],["","O₂"]],[["2","H₂O"]],14),15,400,138,6)+a10(310,170,490,170,14,OR13,3.6);
  o+=G(20,'<rect x="64" y="122" width="204" height="56" rx="10" style="fill:none;stroke:'+OR13+';stroke-width:2.4;stroke-dasharray:6 4"/>')+tc12(128,198,"ちょうど反応",20.4,14,OR13);
  o+=mols13("H2O",2,555+35,150,1.2,27.4,70)+mols13("H2",2,590,215,1.2,27.8,70)+G(32,'<rect x="526" y="190" width="132" height="50" rx="10" style="fill:none;stroke:'+BL13+';stroke-width:2.4;stroke-dasharray:6 4"/>')+tc12(592,264,"余る",32.4,16,BL13)+tc12(236,198,"不足",30,15,RD13);
  o+=ko(48,pill13(150,276,500,"先になくなる物質が 生成物の量を決める",40,16))+pill13(130,276,540,"何が何 mol 残るかを調べる … 過不足のある反応",48.4,16);
  return o;}},
/* 9 まとめ前の例 */
{d:72,caps:[[0,"もう1つ、質量で与えられた例を見ましょう。メタン CH₄ 1.6 gと酸素 O₂ 4.8 gを反応させたとき、生じる二酸化炭素の質量と、反応後に残る物質を求めます。"],[16,"まず質量を物質量に直します。メタンは "+FR("1.6 g","16 g/mol")+" で0.10 mol。酸素は "+FR("4.8 g","32 g/mol")+" で0.15 molです。"],[30,"CH₄ + 2O₂ → CO₂ + 2H₂O なので、メタン0.10 molとちょうど反応する酸素は0.20 molです。ところが酸素は0.15 molしかないので、酸素が不足しています。"],[46,"そこで不足している酸素0.15 molをすべて使うと考えます。反応するメタンは、係数の比から0.075 molです。CO₂ は0.075 mol、水は0.15 molできます。メタンは 0.10 − 0.075 で、0.025 mol 余ります。"],[62,"CO₂ の質量は 0.075 × 44 = 3.3 g です。"]],
 svg:function(){var o="",cx=[250,400,550,700],ys=[182,220,258],H=["CH₄","O₂","CO₂","H₂O"],V=[["反応前",22,["0.10","0.15","0","0"]],["変化",46,["−0.075","−0.15","+0.075","+0.15"]],["反応後",54,["0.025","0","0.075","0.15"]]];
  o+=ko(16,tt(400,58,"CH₄ 1.6 g と O₂ 4.8 g を反応させる",.5,20,"nm")+tt(400,92,"生じる CO₂ の質量と 反応後に残る物質は?",1.5,20,"hv"));
  o+=fet13(24,70,"CH₄  n =","1.6 g","16 g/mol","= 0.10 mol",16.5,16,BL13)+fet13(420,70,"O₂  n =","4.8 g","32 g/mol","= 0.15 mol",20.5,16,BL13);
  o+=eqAt13(cx,[["","CH₄"],["2","O₂"],["","CO₂"],["2","H₂O"]],["+","→","+"],118,18,20);
  o+=tt(28,150,"[mol]",20.4,14,"cl","start");
  V.forEach(function(v,i){o+=tt(28,ys[i]+6,v[0],v[1],17,"hv","start")+G(v[1],'<line x1="20" y1="'+(ys[i]-18)+'" x2="780" y2="'+(ys[i]-18)+'" style="stroke:var(--muted);stroke-width:.7;opacity:.45"/>');v[2].forEach(function(x,k){o+=tt(cx[k],ys[i]+6,x,v[1]+.4+k*.2,20,"nm");});});
  o+=G(54.6,'<ellipse cx="400" cy="258" rx="40" ry="17" style="fill:none;stroke:'+RD13+';stroke-width:2.2"/><ellipse cx="250" cy="258" rx="46" ry="17" style="fill:none;stroke:'+BL13+';stroke-width:2.2"/>')+G(32,'<rect x="352" y="98" width="96" height="34" rx="8" style="fill:none;stroke:'+RD13+';stroke-width:2.2"/>');
  o+=ko(46,pill13(120,282,560,"CH₄ 0.10 mol に必要な O₂ は 0.20 mol > 0.15 mol → O₂ が不足",31,15,RD13))+ko(62,pill13(180,282,440,"不足の O₂ 0.15 mol をすべて使う → 係数の比で計算",47,15))+pill13(200,282,400,"CO₂  0.075 mol × 44 g/mol = 3.3 g",62.4,17);
  return o;}},
/* 10 まとめ */
{d:44,caps:[[0,"第13回のまとめです。"],[4,"係数は、原子の数が左右でそろうように決めます。目算法や未定係数法を使います。"],[16,"係数の比は、粒子の数の比、物質量の比、気体の体積の比に等しくなります。質量の比ではありません。"],[30,"量の計算は、物質量を経由して、係数の比で考えます。過不足があるときは、不足する物質をもとに計算します。"]],
 svg:function(){var R=[["係数の合わせ方","原子の数を左右でそろえる ・ 目算法 ・ 未定係数法",4],["量的な関係","係数の比 = 物質量の比 = 気体の体積比 ・ 質量の比ではない",16],["過不足のある反応","不足する物質が生成物の量を決める ・ 余る物質は残る",30]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(30,y,740,62,r[2])+tt(50,y+40,r[0],r[2]+.2,20,"nm","start")+tt(290,y+40,r[1],r[2]+.5,15,"cl","start");});
  o+=pill13(110,284,580,"質量 → 物質量 → 係数の比 → 物質量 → 質量・体積",34,17);
  return o;}}
);
addHd2(L13,1,[[0,999,"化学反応式"]]);
addHd2(L13,2,[[0,999,"係数の合わせ方(目算法)"]]);
addHd2(L13,3,[[0,999,"係数の合わせ方(未定係数法)"]]);
addHd2(L13,4,[[0,999,"係数の意味"]]);
addHd2(L13,5,[[0,999,"量的関係 例1"]]);
addHd2(L13,6,[[0,999,"量的関係 例2"]]);
addHd2(L13,7,[[0,999,"量的関係 例3"]]);
addHd2(L13,8,[[0,999,"過不足のある反応"]]);
addHd2(L13,9,[[0,999,"過不足 例"]]);
askAdd(L13,ask({ans:"水 3.0 mol ・ 余り 0.50 mol",q:"水素 H₂ 3.0 mol と酸素 O₂ 2.0 mol を反応させます。|生じる水 H₂O は何 mol で、余る物質は何 mol でしょうか。",cap:"水素3.0 molと酸素2.0 molを反応させます。生じる水は何 molで、余る物質は何 molでしょうか。2H₂ + O₂ → 2H₂O の係数の比から、どちらが先になくなるか考えてみましょう。",
 ac:"答えは、水が3.0 molで、酸素が0.50 mol余ります。水素3.0 molと反応する酸素は1.5 molです。酸素は2.0 molあるので、水素が先になくなります。水は水素と同じ3.0 molできて、酸素は 2.0 − 1.5 = 0.50 mol 余ります。",
 figQ:function(r){var o="";o+=eq13(rx13([["2","H₂"],["","O₂"]],[["2","H₂O"]],.6),22,230,150,8);[[125,"H₂","3.0 mol"],[335,"O₂","2.0 mol"]].forEach(function(p,k){var t=1+k*.6;o+=cardR(p[0]-80,176,160,60,t)+tt(p[0],214,p[1]+"  "+p[2],t+.3,22,"hv");});return ko(r,o);},
 figA:function(r){var o="",cx=[150,250,350],H=["H₂","O₂","H₂O"],V=[["反応前",["3.0","2.0","0"]],["変化",["−3.0","−1.5","+3.0"]],["反応後",["0","0.50","3.0"]]],i;
  o+=eqAt13(cx,[["2","H₂"],["","O₂"],["2","H₂O"]],["+","→"],130,15,r);
  V.forEach(function(v,i){var y=202+i*38;o+=tt(24,y+6,v[0],r+.5+i*.5,14,"hv","start");v[1].forEach(function(x,k){o+=tt(cx[k],y+6,x,r+.6+i*.5,18,"nm");});});
  o+=tt(458,196,"H₂ 3.0 mol に必要な O₂ は 1.5 mol",r+4,15,"nm","start")+tt(458,226,"1.5 mol < 2.0 mol なので",r+4.6,15,"nm","start")+tc12(458,258,"H₂ が不足 → O₂ が余る",r+5.2,17,RD13,"start");
  return o;}}),9);
/* ========== 補13 亜鉛と塩酸の反応 グラフ問題【発展・補足】 ========== */
function gp13(ox,W){var kx=W/80,ky=214/600;return {x:function(v){return +(ox+kx*v).toFixed(1);},y:function(v){return +(282-ky*v).toFixed(1);}};}
function ax13(ox,W,t){var g=gp13(ox,W),o="",i;
  for(i=0;i<=6;i++){o+='<line x1="'+ox+'" y1="'+g.y(i*100)+'" x2="'+(ox+W)+'" y2="'+g.y(i*100)+'" style="stroke:var(--muted);stroke-width:.6;opacity:.35"/>';if(i%2===0)o+='<text x="'+(ox-8)+'" y="'+(g.y(i*100)+4)+'" text-anchor="end" style="font-size:13px;fill:var(--muted)">'+(i*100)+'</text>';}
  for(i=0;i<=8;i++){o+='<line x1="'+g.x(i*10)+'" y1="282" x2="'+g.x(i*10)+'" y2="287" style="stroke:var(--ink);stroke-width:1.2"/>';if(i%2===0)o+='<text x="'+g.x(i*10)+'" y="300" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+(i*10)+'</text>';}
  o+='<line x1="'+ox+'" y1="282" x2="'+(ox+W+10)+'" y2="282" style="stroke:var(--ink);stroke-width:2"/><line x1="'+ox+'" y1="282" x2="'+ox+'" y2="58" style="stroke:var(--ink);stroke-width:2"/>';
  o+='<text x="'+(ox+W/2)+'" y="315" text-anchor="middle" style="font-size:13px;fill:var(--ink)">加えた塩酸の体積 [mL]</text><text transform="rotate(-90 '+(ox-40)+' 170)" x="'+(ox-40)+'" y="170" text-anchor="middle" style="font-size:13px;fill:var(--ink)">発生した H₂ の体積 [mL]</text>';
  return G(t,o);}
function ln13(g,t,pts,col,dash){var d="";pts.forEach(function(p,i){d+=(i?"L":"M")+g.x(p[0])+" "+g.y(p[1])+" ";});return G(t,'<path d="'+d+'" style="fill:none;stroke:'+col+';stroke-width:3.2;stroke-linejoin:round'+(dash?';stroke-dasharray:7 5':'')+'"/>');}
function dt13(g,x,y,t,col,r){return G(t,'<circle cx="'+g.x(x)+'" cy="'+g.y(y)+'" r="'+(r||5)+'" style="fill:'+(col||BL13)+';stroke:var(--ink);stroke-width:1.2"/>');}
function gd13(g,x,y,t,col){return G(t,'<line x1="'+g.x(x)+'" y1="'+g.y(y)+'" x2="'+g.x(x)+'" y2="282" style="stroke:'+col+';stroke-width:1.6;stroke-dasharray:5 4"/><line x1="'+g.x(x)+'" y1="'+g.y(y)+'" x2="'+g.x(0)+'" y2="'+g.y(y)+'" style="stroke:'+col+';stroke-width:1.6;stroke-dasharray:5 4"/>');}
function bk13(cx,y,zn,hc,t){var o='<path d="M'+(cx-36)+' '+y+' v62 q0 8 8 8 h56 q8 0 8 -8 v-62" style="fill:none;stroke:var(--ink);stroke-width:2.2"/><rect x="'+(cx-34)+'" y="'+(y+22)+'" width="68" height="48" rx="5" style="fill:#CFE8F7"/>',i;for(i=0;i<zn;i++)o+='<rect x="'+(cx-28+i*20)+'" y="'+(y+58)+'" width="16" height="9" rx="2" style="fill:#9AA0A6;stroke:var(--ink);stroke-width:1"/>';for(i=0;i<hc;i++)o+='<circle cx="'+(cx-22+(i%3)*22)+'" cy="'+(y+34+Math.floor(i/3)*16)+'" r="6" style="fill:#F0A23B;stroke:var(--ink);stroke-width:1"/>';return G(t,o);}
var L13S=[
{d:8,caps:[[0,"ここは補足です。亜鉛と塩酸の反応を、グラフから読み取る問題を解説します。"]],svg:title1("グラフで考える 亜鉛と塩酸の反応")},
/* 1 問題 */
{d:60,caps:[[0,"問題です。亜鉛 Zn 1.30 gを入れた容器に、1.0 mol/Lの塩酸を少しずつ加えていきます。加えた塩酸の体積と、発生した水素の体積を、標準状態に換算して調べました。"],[16,"結果をグラフにすると、このようになりました。塩酸を加えるにつれて水素の体積は増えていきますが、途中でそれ以上増えなくなります。"],[30,"なぜ、グラフは途中で折れ曲がるのでしょうか。どちらの物質が先になくなったのかを考えていきましょう。亜鉛の原子量は65で、標準状態の気体1 molは22.4 Lとします。"]],
 svg:function(){var o="",g=gp13(80,440),A="",k,Hc=[112,224,336,448,448,448,448,448];
  A+=tt(400,58,"亜鉛 Zn 1.30 g に 1.0 mol/L の塩酸を加える",.5,19,"hv");
  A+='<rect x="324" y="84" width="14" height="70" rx="3" style="fill:#EAF5FB;stroke:var(--ink);stroke-width:2"/><rect x="326" y="104" width="10" height="48" style="fill:#F6D9B0"/><line x1="331" y1="154" x2="331" y2="176" style="stroke:var(--ink);stroke-width:2"/>';
  A+=tt(420,106,"塩酸 1.0 mol/L",1.5,15,"nm","start")+bk13(331,190,3,0,.8).replace(/<circle/g,"<circle")+tt(331,286,"Zn 1.30 g",1.8,15,"nm");
  A+='<path d="M367 194 H470" style="fill:none;stroke:var(--ink);stroke-width:2"/><rect x="470" y="176" width="180" height="40" rx="6" style="fill:#F4F9FD;stroke:var(--ink);stroke-width:2"/><rect x="470" y="182" width="96" height="28" style="fill:#E3F0FA"/><line x1="566" y1="176" x2="566" y2="216" style="stroke:var(--ink);stroke-width:2"/><rect x="650" y="188" width="40" height="16" style="fill:#DDE3E6;stroke:var(--ink);stroke-width:1.6"/>';
  A+=tt(560,242,"発生した H₂ の体積を測る",2.2,15,"nm")+tt(400,312,"Zn = 65 ・ 標準状態の気体 1 mol = 22.4 L",2.6,13,"cl");
  o+=ko(16,A);
  o+=ax13(80,440,16);
  [10,20,30,40,50,60,70,80].forEach(function(x,i){o+=dt13(g,x,Math.min(11.2*x,448),17+i);});
  o+=ln13(g,25.5,[[0,0],[40,448],[80,448]],BL13);
  o+=tt(630,70,"塩酸 [mL]",17,13,"cl")+tt(720,70,"H₂ [mL]",17,13,"cl");
  Hc.forEach(function(h,i){o+=tt(630,96+i*24,String((i+1)*10),17.2+i,16,"nm")+tt(720,96+i*24,String(h),17.2+i,16,"nm");});
  o+=G(30,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="15" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40),g.y(448)-24,"なぜ?",30.4,18,RD13);
  return o;}},
/* 2 グラフの読み方 */
{d:54,caps:[[0,"グラフを見てみましょう。折れ曲がる点より左では、塩酸を加えた量に比例して、水素が発生しています。"],[12,"このとき、加えた塩酸はすべて亜鉛と反応しています。亜鉛はまだ残っているので、足りないのは塩酸のほうです。"],[26,"折れ曲がる点より右では、水素の体積が一定です。亜鉛がすべて反応し終わっているので、塩酸を加えても水素は増えません。余っているのは塩酸です。"],[42,"つまり、折れ曲がる点は、亜鉛と塩酸がちょうど反応した点です。この点を、計算で求めましょう。"]],
 svg:function(){var o="",g=gp13(80,440);
  o+=ax13(80,440,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13);[10,20,30,40,50,60,70,80].forEach(function(x){o+=dt13(g,x,Math.min(11.2*x,448),.6);});
  o+=G(12,'<rect x="'+g.x(0)+'" y="62" width="'+(g.x(40)-g.x(0))+'" height="220" style="fill:'+TL13+';opacity:.13"/>')+tt(g.x(18),104,"塩酸が不足",12.4,16,"hv")+tt(g.x(18),126,"亜鉛が余る",12.8,16,"hv");
  o+=G(26,'<rect x="'+g.x(40)+'" y="62" width="'+(g.x(80)-g.x(40))+'" height="220" style="fill:'+OR13+';opacity:.13"/>')+tt(g.x(60),160,"亜鉛がなくなる",26.4,16,"hv")+tt(g.x(60),182,"塩酸が余る",26.8,16,"hv");
  o+=G(42,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="15" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40)-10,g.y(448)-24,"ちょうど反応",42.4,16,RD13);
  o+=bk13(640,78,3,0,12.2)+tt(724,108,"Zn が残る",12.6,15,"nm")+tt(724,128,"HCl は全部反応",12.8,13,"cl")+bk13(640,196,0,6,26.2)+tt(724,226,"HCl が残る",26.6,15,"nm")+tt(724,246,"Zn は全部反応",26.8,13,"cl");
  o+=tc12(640,176,"🟠 = HCl",12.2,13,"#B8691C")+"";
  return o;}},
/* 3 ちょうど反応 */
{d:56,caps:[[0,"折れ曲がる点は、亜鉛と塩酸がちょうど反応した点です。まず亜鉛1.30 gの物質量を求めます。原子量は65なので、n = "+FR("1.30 g","65 g/mol")+" = 0.020 mol です。"],[16,"反応式は Zn + 2HCl → ZnCl₂ + H₂ です。係数を表にします。亜鉛は1 molから0.020 molへ、0.020倍になっています。"],[30,"そこで塩酸は2 molの0.020倍で0.040 mol、水素は1 molの0.020倍で0.020 molです。"],[42,"亜鉛1.30 gとちょうど反応する塩酸は0.040 mol。このとき発生する水素は0.020 molです。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[490,570,650,730],H=["Zn","HCl","ZnCl₂","H₂"],A=["0.020","0.040","0.020","0.020"];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+G(42,'<circle cx="'+g.x(40)+'" cy="'+g.y(448)+'" r="14" style="fill:none;stroke:'+RD13+';stroke-width:2.6"/>')+tc12(g.x(40)+30,g.y(448)-22,"ここ",42.4,16,RD13);
  o+=eqAt13(cx,[["","Zn"],["2","HCl"],["","ZnCl₂"],["","H₂"]],["+","→","+"],150,16,.8);
  o+=fet13(420,108,"Zn  n =","1.30 g","65 g/mol","= 0.020 mol",3,16,BL13);
  o+=tt(400,190,"係数",16.4,13,"hv","start")+tt(400,258,"実際",21,13,"hv","start");
  ["1","2","1","1"].forEach(function(c,i){o+=cardR(cx[i]-34,164,68,38,16.4+i*.2)+tt(cx[i],189,c+" mol",16.6+i*.2,14,"nm");});
  ["0.020","x","y","z"].forEach(function(c,i){o+=cardR(cx[i]-34,232,68,38,21+i*.2)+(i?ko(30.5,tt(cx[i],258,c,21.2,17,"hv"))+G(30.5,tt(cx[i],258,A[i]+" mol",30.5,13,"hv")):tt(cx[i],258,c+" mol",21.2,13,"nm"));});
  cx.forEach(function(x,i){o+=a10(x,206,x,230,26+i*.4,OR13,3)+tc12(x+8,224,"×0.020",26.2+i*.4,11,OR13,"start");});
  o+=pill13(440,282,340,"HCl 0.040 mol  ・  H₂ 0.020 mol",42,15);
  return o;}},
/* 4 座標 */
{d:50,caps:[[0,"折れ曲がる点の塩酸の体積を求めます。塩酸は1.0 mol/Lなので、V = "+FR("0.040 mol","1.0 mol/L")+" = 0.040 L。つまり、40 mLです。"],[16,"次に水素の体積です。標準状態では1 molが22.4 Lなので、0.020 mol × 22.4 L/mol = 0.448 L。つまり、448 mLです。"],[32,"したがって折れ曲がる点は、塩酸40 mL、水素448 mLの点です。グラフと一致しますね。"]],
 svg:function(){var o="",g=gp13(56,320);
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,40,448,32,RD13,7)+gd13(g,40,448,32,RD13)+tc12(g.x(40),298,"40",32.4,13,RD13)+tc12(g.x(0)-24,g.y(448)+4,"448",32.6,13,RD13);
  o+=tt(605,70,"折れ曲がる点",.6,18,"hv");
  o+=tc12(430,106,"塩酸の体積",1,16,BL13,"start")+fet13(430,150,"V =","0.040 mol","1.0 mol/L","= 0.040 L",4,17,BL13)+tc12(430,198,"= 40 mL",12,20,BL13,"start");
  o+=tc12(430,234,"水素の体積",16.4,16,OR13,"start")+tc12(430,262,"V = 0.020 × 22.4 = 0.448 L",20,16,OR13,"start")+tc12(430,288,"= 448 mL",24,20,OR13,"start");
  o+=G(32,'<rect x="430" y="296" width="345" height="22" rx="11" style="fill:var(--accent);opacity:.16"/>')+tt(602,312,"折れ曲がる点 (40 mL, 448 mL)",32.4,14,"hv");
  return o;}},
/* 5 塩酸が不足 */
{d:66,caps:[[0,"塩酸を25 mL加えたとき、発生する水素の体積と、反応後に残る物質を考えます。塩酸25 mLの物質量は 1.0 mol/L × 0.025 L = 0.025 mol です。"],[14,"亜鉛は0.020 molあります。亜鉛と反応するのに必要な塩酸は0.040 molですが、塩酸は0.025 molしかありません。折れ曲がる点より左なので、塩酸が不足しています。"],[32,"不足している塩酸0.025 molをすべて使います。係数の比から、反応する亜鉛は0.0125 mol、発生する水素も0.0125 molです。"],[48,"亜鉛は 0.020 − 0.0125 = 0.0075 mol 余ります。水素の体積は 0.0125 × 22.4 = 0.280 L で、280 mLです。グラフの点とも一致します。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[525,615,705],V=[["反応前",18,["0.020","0.025","0"]],["変化",33,["−0.0125","−0.025","+0.0125"]],["反応後",49,["0.0075","0","0.0125"]]];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,25,280,50,RD13,7)+gd13(g,25,280,50,RD13)+tc12(g.x(25),298,"25",50.4,13,RD13)+tc12(g.x(0)-24,g.y(280)+4,"280",50.6,13,RD13);
  o+=tt(430,64,"HCl  1.0 mol/L × 0.025 L = 0.025 mol",.8,15,"nm","start");
  ["Zn","HCl","H₂"].forEach(function(h,i){o+=tt(cx[i],108,h,14.2,17,"hv");});o+=tt(430,108,"[mol]",14.2,13,"cl","start");
  V.forEach(function(v,i){var y=142+i*34;o+=tt(430,y+5,v[0],v[1],14,"hv","start");v[2].forEach(function(x,k){o+=tt(cx[k],y+5,x,v[1]+.4+k*.2,16,"nm");});});
  o+=G(22,'<ellipse cx="615" cy="142" rx="46" ry="15" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tc12(430,246,"HCl が不足(0.025 < 0.040)",22.4,15,RD13,"start");
  o+=tc12(430,272,"H₂ : 0.0125 × 22.4 = 0.280 L = 280 mL",50,14,OR13,"start")+tc12(430,298,"余る Zn : 0.0075 × 65 ≈ 0.49 g",54,14,TL13,"start");
  return o;}},
/* 6 亜鉛が不足 */
{d:62,caps:[[0,"塩酸を60 mL加えたときを考えます。塩酸の物質量は 1.0 mol/L × 0.060 L = 0.060 mol です。"],[12,"亜鉛0.020 molと反応する塩酸は0.040 molです。塩酸は0.060 molあるので、今度は亜鉛が不足しています。折れ曲がる点より右です。"],[28,"不足している亜鉛0.020 molをすべて使います。反応する塩酸は0.040 mol、発生する水素は0.020 molです。"],[42,"塩酸は 0.060 − 0.040 = 0.020 mol 余ります。水素は0.020 molのままなので、体積は448 mLで、40 mLのときと変わりません。"],[54,"余った塩酸と反応する亜鉛はもうないので、水素はこれ以上増えないのです。"]],
 svg:function(){var o="",g=gp13(56,320),cx=[525,615,705],V=[["反応前",12,["0.020","0.060","0"]],["変化",29,["−0.020","−0.040","+0.020"]],["反応後",43,["0","0.020","0.020"]]];
  o+=ax13(56,320,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,60,448,44,RD13,7)+gd13(g,60,448,44,RD13)+tc12(g.x(60),298,"60",44.4,13,RD13)+tc12(g.x(0)-24,g.y(448)+4,"448",44.6,13,RD13);
  o+=tt(430,64,"HCl  1.0 mol/L × 0.060 L = 0.060 mol",.8,15,"nm","start");
  ["Zn","HCl","H₂"].forEach(function(h,i){o+=tt(cx[i],108,h,8.2,17,"hv");});o+=tt(430,108,"[mol]",8.2,13,"cl","start");
  V.forEach(function(v,i){var y=142+i*34;o+=tt(430,y+5,v[0],v[1],14,"hv","start");v[2].forEach(function(x,k){o+=tt(cx[k],y+5,x,v[1]+.4+k*.2,16,"nm");});});
  o+=G(14,'<ellipse cx="525" cy="142" rx="46" ry="15" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tc12(430,246,"Zn が不足(必要な HCl 0.040 < 0.060)",14.4,15,RD13,"start");
  o+=tc12(430,272,"H₂ : 0.020 × 22.4 = 0.448 L = 448 mL",44,14,OR13,"start")+tc12(430,298,"余る HCl : 0.020 mol",48,14,TL13,"start");
  return o;}},
/* 7 まとめ */
{d:48,caps:[[0,"まとめです。グラフが折れ曲がる点は、亜鉛と塩酸がちょうど反応した点でした。"],[10,"折れ曲がる点より左では、塩酸が不足していて、水素の量は塩酸の量で決まります。右では亜鉛が不足していて、水素の量は亜鉛の量で決まります。"],[26,"つまり、発生する気体の量は、不足している物質で決まります。"],[34,"では、亜鉛を0.65 gに減らして同じ実験をすると、グラフはどうなるでしょうか。折れ曲がる点は、塩酸20 mL、水素224 mLに移ります。傾きは変わりません。"]],
 svg:function(){var o="",g=gp13(80,440),C=[["折れ曲がる点","ちょうど反応した点",.6,INK13],["左 … 塩酸が不足","水素は塩酸の量で決まる",10,TL13],["右 … 亜鉛が不足","水素は亜鉛の量で決まる",18,OR13]];
  o+=ax13(80,440,.3)+ln13(g,.5,[[0,0],[40,448],[80,448]],BL13)+dt13(g,40,448,.6,RD13,6);
  C.forEach(function(c,i){var y=66+i*70;o+=cardR(560,y,230,60,c[2]).replace('class="card"','class="card" style="stroke:'+c[3]+';stroke-width:2.4"')+tt(675,y+26,c[0],c[2]+.3,16,"hv")+tt(675,y+48,c[1],c[2]+.6,14,"nm");});
  o+=G(26,'<rect x="560" y="276" width="230" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(675,297,"不足している物質で決まる",26.4,15,"hv");
  o+=ln13(g,36,[[0,0],[20,224],[80,224]],"#7C8B90",true)+dt13(g,20,224,36.5,RD13,6)+tc12(g.x(52),g.y(224)+22,"Zn 0.65 g のとき",37,15,"#5A6A70")+tc12(g.x(20)-4,g.y(224)-14,"(20, 224)",37.5,14,RD13);
  return o;}}
];
addHd2(L13S,1,[[0,999,"グラフの問題"]]);
addHd2(L13S,2,[[0,999,"グラフの読み方"]]);
addHd2(L13S,3,[[0,999,"ちょうど反応する量"]]);
addHd2(L13S,4,[[0,999,"折れ曲がる点の座標"]]);
addHd2(L13S,5,[[0,999,"塩酸が不足する場合"]]);
addHd2(L13S,6,[[0,999,"塩酸が余る場合"]]);
/* 第13回 追加: 串のたとえ(過不足のイメージ) */
function chk13(x,y){return '<rect x="'+(x-15)+'" y="'+(y-13)+'" width="30" height="26" rx="9" style="fill:#E3A66B;stroke:#B9773B;stroke-width:1.6"/><path d="M'+(x-7)+' '+(y-4)+' q6 -5 12 0" style="fill:none;stroke:#F6D3A8;stroke-width:2"/>';}
function neg13(x,y){return '<rect x="'+(x-12)+'" y="'+(y-14)+'" width="24" height="28" rx="10" style="fill:#8ED081;stroke:#4E9A4B;stroke-width:1.6"/><ellipse cx="'+x+'" cy="'+y+'" rx="6" ry="8" style="fill:#D8F0C8;stroke:#4E9A4B;stroke-width:1.1"/>';}
function ski13(x,y){return '<path d="M'+(x-8)+' '+y+' H'+(x+112)+'" style="stroke:#8B6B3E;stroke-width:3;stroke-linecap:round"/>'+chk13(x+22,y)+neg13(x+56,y)+chk13(x+90,y);}
L13.splice(8,0,
{d:68,caps:[[0,"焼き鳥の串を作る場面で、過不足のある反応をイメージしてみましょう。"],[8,"串1本には、鶏肉2個とねぎ1個を刺します。反応式のように書くと、2 鶏肉 + ねぎ → 串 で、1 は省略します。この数字が係数です。"],[22,"いま、手元に鶏肉が4個、ねぎが3個あります。何本の串ができるでしょうか。"],[34,"鶏肉は4個なので2本分、ねぎは3個なので3本分です。鶏肉が先になくなるので、串は2本です。"],[48,"反応した分だけを式にすると、4 鶏肉 + 2 ねぎ → 2 串 で、ねぎが1個余ります。先になくなる材料が、できる量を決めます。"],[58,"化学反応でも同じです。材料が反応物、串が生成物、余った材料が余る物質にあたります。"]],
 svg:function(){var o="",i;
  o+=G(8,chk13(215,56)+chk13(255,56))+tc12(295,62,"+",8.4,24,"var(--muted)")+G(8.6,neg13(335,56))+a10(375,56,425,56,9,OR13,3.2)+G(9.4,ski13(440,56))+tc12(640,62,"1本",9.6,20,OR13,"start");
  o+=eq13(rx13([[2,"鶏肉"],["","ねぎ"]],[["","串"]],10),20,400,100,12)+tc12(660,100,"(1 は省略)",10.4,12,"var(--muted)");
  o+=cardR(30,112,300,122,22)+tt(180,132,"手元の材料",22.2,14,"cl");
  for(i=0;i<4;i++)o+=G(22.4+i*.3,chk13(75+i*50,164));
  for(i=0;i<3;i++)o+=G(23.6+i*.3,neg13(100+i*50,208));
  o+=tc12(250,168,"4個",24,13,"#B9773B","start")+tc12(250,212,"3個",24.2,13,"#4E9A4B","start");
  o+=a10(334,172,396,172,34,OR13,3.2);
  o+=cardR(400,112,370,122,34)+tt(585,132,"できた串",34.2,14,"cl");
  o+=G(35,ski13(420,162))+G(35.6,ski13(420,204))+tc12(570,188,"2本",36,20,OR13,"start");
  o+=G(48,neg13(722,172))+tc12(722,214,"余り 1個",48.4,13,"#4E9A4B");
  o+=ko(48,tc12(400,258,"鶏肉 → 2本分 ・ ねぎ → 3本分 ・ 少ないほうで 2本",34.6,14,INK13))+eq13(rx13([[4,"鶏肉"],[2,"ねぎ"]],[[2,"串"]],48.4),18,400,258,12)+tc12(640,258,"(ねぎ 1個 余り)",49,12,"var(--muted)");
  o+=pill13(50,276,700,"材料 = 反応物 ・ 串 = 生成物 ・ 余った材料 = 余る物質",58,15,RD13);
  return o;}}
);
addHd2(L13,8,[[0,999,"過不足のたとえ"]]);
/* ========== 第14回 酸と塩基の性質 ========== */
var HP14="#F29C8F",OH14="#8FB6F2",CL14="#8FD18C",NA14="#D9A3EE";
function wat14(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:#DCEBF6;opacity:.7;stroke:var(--line);stroke-width:1.4"/>');}
function c14(x,y,r,lab,col,sz){return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.5"/>'+(lab?'<text x="'+x.toFixed(1)+'" y="'+(y+sz*.36).toFixed(1)+'" text-anchor="middle" style="font:700 '+sz+'px var(--sans);fill:var(--ink)">'+lab+'</text>':'');}
/* くっついた分子(split=false)と電離した状態(split=true)。nH=2 は2価 */
function pair14(x,y,s,xl,xc,split,nH){var xr=(nH===2?11.5:10)*s,hr=6*s,xx=x+(split?(nH===2?13:11):6)*s,hl=split?"H⁺":"H",hc=split?HP14:"#F4F4F0",hz=Math.max(6.5,Math.round((split?6.2:6.8)*s*10)/10),o=c14(xx,y,xr,xl,xc,Math.round((nH===2?6.4:8.4)*s));
  if(nH===2){o+=c14(x+(split?-17:-6)*s,y-(split?9:6)*s,hr,hl,hc,hz)+c14(x+(split?-17:-6)*s,y+(split?9:6)*s,hr,hl,hc,hz);}
  else o+=c14(x+(split?-17:-6)*s,y,hr,hl,hc,hz);
  return o;}
var L14=[
{d:6,caps:[[0,"第14回は酸と塩基の性質です。酸性と塩基性の強さを、pH で表せるようになりましょう。"]],svg:title1("酸と塩基の定義・電離度・pH")},
/* 1 酸と塩基(アレニウス) */
{d:58,caps:[[0,"酸と塩基について学びます。塩化水素 HCl を水に溶かすと、水素イオン H⁺ と塩化物イオン Cl⁻ に分かれます。"],[12,"このように、物質が水に溶けてイオンに分かれることを電離といいます。"],[19,"水に溶けて水素イオン H⁺ を出す物質を酸といいます。塩酸 HCl や硫酸 H₂SO₄、酢酸 CH₃COOH などが酸です。"],[32,"次に、水酸化ナトリウム NaOH を水に溶かすと、ナトリウムイオン Na⁺ と水酸化物イオン OH⁻ に電離します。"],[44,"水に溶けて水酸化物イオン OH⁻ を出す物質を塩基といいます。この考え方を、アレニウスの定義といいます。"]],
 svg:function(){var o="";
  o+=wat14(30,120,350,150,.4)+wat14(420,120,350,150,.4);
  o+=tt(205,106,"塩化水素 HCl を水に溶かす",.6,16,"hv")+tt(595,106,"水酸化ナトリウム NaOH を水に溶かす",32.4,16,"hv");
  o+=ion(78,190,13,"H","#F4F4F0",1,12)+ion(106,190,20,"Cl",CL14,1,15)+a10(150,190,205,190,10,OR13,3.4)+tc12(178,174,"電離",12.4,15,OR13)+ion(250,166,17,"H⁺",HP14,10.4,14)+ion(310,214,22,"Cl⁻",CL14,10.6,15);
  o+=tc12(205,255,"HCl → H⁺ + Cl⁻",11,19,INK13);
  o+=ion(468,190,20,"Na",NA14,33,15)+ion(508,190,19,"OH",OH14,33,15)+a10(548,190,600,190,36,OR13,3.4)+ion(646,166,21,"Na⁺",NA14,36.4,14)+ion(706,214,21,"OH⁻",OH14,36.6,14);
  o+=tc12(595,255,"NaOH → Na⁺ + OH⁻",37,19,INK13);
  o+=pill13(60,284,290,"H⁺ を出す物質 = 酸",19.5,16,RD13)+pill13(450,284,290,"OH⁻ を出す物質 = 塩基",44.5,16,BL13);
  return o;}},
/* 2 ブレンステッド・ローリー */
{d:56,caps:[[0,"酸と塩基は、水素イオンのやりとりで考えることもできます。これをブレンステッド・ローリーの定義といいます。"],[12,"水素イオン H⁺ を相手に与える物質が酸、相手から受け取る物質が塩基です。"],[22,"たとえば、アンモニア NH₃ を水に溶かすと、水 H₂O が H⁺ を NH₃ に与えます。H⁺ を与える H₂O が酸で、H⁺ を受け取る NH₃ が塩基です。"],[40,"H⁺ を受け取った NH₃ は NH₄⁺ に、H⁺ を失った H₂O は OH⁻ になります。だから水溶液は OH⁻ を含み、塩基性を示します。"]],
 svg:function(){var o="",T=function(t,t2){return [["NH₃",INK13,.6],["+","var(--muted)",.6],["H₂O",INK13,.6],["⇌","var(--muted)",t2],["NH₄⁺",INK13,t2],["+","var(--muted)",t2],["OH⁻",INK13,t2]];};
  o+=eq13(T(0,40),26,400,70,14);
  o+=ballM("NH3",160,170,1.5,.8)+tc12(255,178,"+",.8,28,"var(--muted)")+ballM("H2O",350,170,1.5,.8);
  o+=a10(318,142,206,142,22,RD13,3.4)+ion(262,116,13,"H⁺",HP14,22,12);
  o+=tc12(350,236,"酸(H⁺ を与える)",24,16,RD13)+tc12(160,236,"塩基(H⁺ を受け取る)",26,16,BL13);
  o+=a10(430,170,490,170,40,OR13,3.4)+ion(570,170,36,"NH₄⁺",AC.N,40.4,16)+ion(690,170,26,"OH⁻",OH14,40.6,15);
  o+=pill13(150,276,500,"H⁺ を与える = 酸 ・ H⁺ を受け取る = 塩基",14,16);
  return o;}},
/* 3 価数 */
{d:56,caps:[[0,"酸1分子が出せる H⁺ の数を、酸の価数といいます。塩基では、出せる OH⁻ の数、または受け取れる H⁺ の数が価数です。"],[14,"塩酸 HCl と酢酸 CH₃COOH は1価の酸、硫酸 H₂SO₄ は2価の酸、リン酸 H₃PO₄ は3価の酸です。"],[28,"塩基では、水酸化ナトリウム NaOH とアンモニア NH₃ が1価、水酸化カルシウム Ca(OH)₂ が2価、水酸化アルミニウム Al(OH)₃ が3価です。"],[42,"酢酸には H が4個ありますが、H⁺ になれるのは COOH の H の1個だけです。だから1価の酸です。"]],
 svg:function(){var o="",A=[["HCl",1,15],["CH₃COOH",1,17],["H₂SO₄",2,21],["H₃PO₄",3,24.5]],B=[["NaOH",1,29],["NH₃",1,31],["Ca(OH)₂",2,34],["Al(OH)₃",3,37]];
  o+=tt(205,84,"酸 … 出せる H⁺ の数",.5,17,"hv")+tt(595,84,"塩基 … 出せる OH⁻ の数",.5,17,"hv");
  A.forEach(function(r,i){var y=128+i*40,k;o+=tt(30,y+6,r[0],r[2],20,"hv","start")+tc12(200,y+6,r[1]+"価",r[2]+.3,18,OR13,"start");for(k=0;k<r[1];k++)o+=ion(270+k*30,y,12,"H⁺",HP14,r[2]+.5,10);});
  B.forEach(function(r,i){var y=128+i*40,k;o+=tt(420,y+6,r[0],r[2],20,"hv","start")+tc12(590,y+6,r[1]+"価",r[2]+.3,18,OR13,"start");for(k=0;k<r[1];k++)o+=ion(660+k*30,y,12,i===1?"H⁺":"OH⁻",i===1?HP14:OH14,r[2]+.5,i===1?10:9);});
  o+=tc12(700,160,"(H⁺ を受け取る)",31.4,12,"var(--muted)","start").replace('x="700"','x="670"');
  o+=pill13(50,290,320,"酢酸の H⁺ になれる H は COOH の1個だけ",42,14);
  return o;}},
/* 4 電離度・強弱 */
{d:72,caps:[[0,"酸や塩基が水に溶けたとき、どれだけ電離するかは物質によってちがいます。電離している割合を電離度といい、記号 α で表します。"],[14,"電離度 α は、電離した物質量を、溶かした物質量で割った値です。α が1に近いほど、よく電離しています。"],[26,"塩酸 HCl は、水に溶けると H⁺ と Cl⁻ に離れます。ほとんどすべてが電離する酸を強酸といい、10個のうち10個が電離するので、α = "+FR("10","10")+" = 1 です。"],[38,"酢酸のように、一部しか電離しない酸を弱酸といいます。電離した H⁺ と A⁻ は、またくっついて HA にもどります。"],[48,"このように、くっついたり離れたりを一定の割合でくり返し、いつも10個のうち1個が電離しています。α = "+FR("1","10")+" = 0.1 です。"],[60,"塩基にも強弱があり、NaOH や KOH は強塩基、アンモニア NH₃ は弱塩基です。"]],
 svg:function(){var o="",i,r,k,x,y,SEQ=[3,8,1,6,0,9,4,7],T0=38.4,W={};
  o+=ko(60,fet13(250,70,"α =","電離した物質量","溶かした物質量","",14,18,INK13));
  o+=G(60,'<rect x="40" y="52" width="720" height="44" rx="12" style="fill:var(--accent-soft)"/>')+tt(400,82,"強酸: HCl ・ H₂SO₄ ・ HNO₃   強塩基: NaOH ・ KOH ・ Ca(OH)₂   弱酸: CH₃COOH   弱塩基: NH₃",60.4,14,"nm");
  o+=wat14(30,118,350,150,.5)+wat14(420,118,350,150,.5);
  o+=tt(205,110,"塩酸(強酸)",16,16,"hv")+tt(595,110,"酢酸(弱酸)",38,16,"hv");
  for(k=0;k<10;k++){x=62+(k%5)*66;y=158+Math.floor(k/5)*46;o+=G(16+k*.1,ko(28+k*.1,pair14(x,y,1.2,"Cl",CL14,false,1)))+G(28+k*.1,pair14(x,y,1.2,"Cl",CL14,true,1));}
  SEQ.forEach(function(sl,j){W[sl]=[41+j*2.4,j<SEQ.length-1?43+j*2.4:null];});
  for(k=0;k<10;k++){x=470+(k%5)*62;y=158+Math.floor(k/5)*46;
    if(W[k]){o+=G(T0,ko(W[k][0],pair14(x,y,1.2,"A",CL14,false,1)));o+=W[k][1]===null?G(W[k][0],pair14(x,y,1.2,"A",CL14,true,1)):G(W[k][0],ko(W[k][1],pair14(x,y,1.2,"A",CL14,true,1)))+G(W[k][1],pair14(x,y,1.2,"A",CL14,false,1));}
    else o+=G(T0,pair14(x,y,1.2,"A",CL14,false,1));}
  o+=tc12(205,250,"HCl → H⁺ + Cl⁻  (すべて電離)",29,13,RD13)+tc12(595,250,"HA ⇌ H⁺ + A⁻  (くり返し・いつも1個)",42,13,BL13);
  o+=fe12(70,292,"α =","10","10",30,15,RD13)+tc12(160,298,"= 1",30.4,17,RD13,"start");
  o+=fe12(460,292,"α =","1","10",49,15,BL13)+tc12(550,298,"= 0.1",49.4,17,BL13,"start");
  return o;}}
];
/* 第14回 つづき */
function bar14(x,y,w,t,mk){var o="",i,cols=["#E4574B","#EC7B4B","#F3A04A","#F7C94B","#F4E24E","#C9E160","#7FCB7A","#5CC2A2","#58B8D2","#5A9AE0","#5A7CE0","#5F63D6","#6A4FC8","#7B3FB8"];
  for(i=0;i<14;i++)o+='<rect x="'+(x+i*w/14)+'" y="'+y+'" width="'+(w/14+.5)+'" height="26" style="fill:'+cols[i]+'"/>';
  o=G(t,'<g>'+o+'</g>');
  for(i=0;i<=14;i+=1)o+=tc12((x+i*w/14).toFixed(1),y+46,String(i),t+.2,i%7===0?16:13,i===7?RD13:"var(--muted)");
  return o;}
L14.splice(L14.length,0,
/* 4.4 pH とは(導入) */
{d:28,caps:[[0,"ここで、水溶液にふくまれる H⁺ の濃度によって、酸の強さを表す方法を紹介します。それが pH です。"],[12,"H⁺ が多いほど酸性は強く、pH は小さくなります。では、その H⁺ の数は、どうやって求めるのでしょうか。"]],
 svg:function(){var o="",B=[[50,"pH 小",30,6,5,RD13,"H⁺ 多い ・ 酸性が強い",1.5],[250,"pH 大",4,2,2,BL13,"H⁺ 少ない ・ 酸性が弱い",4]];
  B.forEach(function(b,i){var x=b[0],d="",c,r,px,py;
   for(r=0;r<b[4];r++)for(c=0;c<b[3];c++){px=x+8+(c+.5)*(b[2]>10?82/b[3]:82/b[3]);py=84+(r+.5)*(b[2]>10?76/b[4]:76/b[4]);d+="M"+px.toFixed(1)+" "+py.toFixed(1)+"h0";}
   o+=G(b[7],'<rect x="'+(x+3)+'" y="80" width="84" height="94" rx="4" style="fill:#E4574B;opacity:'+(i?.12:.42)+'"/><path d="M'+x+' 66 v104 q0 10 10 10 h70 q10 0 10 -10 v-104" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><path d="'+d+'" style="stroke:#B8322A;stroke-width:3.4;stroke-linecap:round;fill:none"/>')+tt(x+45,206,b[1],b[7]+.4,20,"hv")+tc12(x+45,232,b[6],b[7]+.7,12.5,b[5]);});
  o+=G(2,'<path d="M150 124 H236" style="stroke:'+OR13+';stroke-width:3;marker-end:url(#ar)"/>').replace(/<path[^>]*\/>/,'')+a10(148,124,236,124,4.6,OR13,3);
  o+=cardR(440,70,330,150,12)+tt(605,126,"H⁺ の数は",12.4,22,"hv")+tt(605,166,"どうやって求める?",13,22,"hv")+tc12(605,206,"?",13.6,30,OR13);
  o+=bar14(100,262,600,6);
  return o;}},
/* 4.5 なぜ α をかけるか */
{d:66,caps:[[0,"H⁺ の数は、電離度 α をかけて求めます。なぜ α をかけるのかを、粒子の個数で考えましょう。酸を10個溶かしたとします。"],[10,"塩酸 HCl は強酸で、10個すべてが H⁺ と Cl⁻ に電離します。だから H⁺ は 10 × 1 = 10 個です。"],[24,"酢酸のような弱酸では α = 0.1 なので、10個のうち1個だけが電離して、H⁺ は 10 × 0.1 = 1 個です。"],[38,"硫酸 H₂SO₄ は、1個から H⁺ を2個出します。電離度が1でも、H⁺ は 10 × 2 × 1 = 20 個になります。"],[54,"つまり、H⁺ の個数は、溶かした個数 × 価数 × α で決まります。α は実際に電離した割合なので、かけるのです。"]],
 svg:function(){var o="",R=[["強酸 HCl (α = 1)","HCl → H⁺ + Cl⁻","α = 1","10 × 1 = 10 個","Cl",1,10,10,12,15,1],["弱酸 HA (α = 0.1)","HA ⇌ H⁺ + A⁻","α = 0.1","10 × 0.1 = 1 個","A",1,1,24,26,30,1],["強酸 H₂SO₄ (α = 1)","H₂SO₄ → 2H⁺ + SO₄²⁻","α = 1","10 × 2 × 1 = 20 個","SO₄",2,20,36,40,44,1.1]],k;
  o+=G(.5,c14(300,54,7,"",HP14,0))+tc12(314,58,"赤い丸 = 電離した H⁺",.5,13,RD13,"start");
  R.forEach(function(r,j){var y=96+j*66,t0=j===0?1:r[8]-1.6,n=r[6]===1?1:10,x,sp;
   o+=cardR(24,y-30,752,58,t0-.4)+tt(36,y-12,r[0],t0,13.5,"hv","start")+tc12(36,y+3,r[1],t0+.3,10.5,"var(--muted)","start")+tc12(36,y+20,r[3],r[9],12.5,OR13,"start");
   for(k=0;k<10;k++){x=228+k*54;o+=G(t0+.2,'<rect x="'+(x-26)+'" y="'+(y-24)+'" width="52" height="48" rx="10" style="fill:#fff;opacity:.75;stroke:var(--line);stroke-width:1.2"/>');sp=(r[6]===1)?(k===3):true;
     if(sp)o+=G(t0+.2,ko(r[8]+k*.08,pair14(x,y,r[10],r[4],CL14,false,r[5])))+G(r[8]+k*.08,pair14(x,y,r[10],r[4],CL14,true,r[5]));
     else o+=G(t0+.2,pair14(x,y,r[10],r[4],CL14,false,r[5]));
   }
  });
  o+=pill13(110,300,580,"H⁺ の個数 = 溶かした個数 × 価数 × α",54,16,RD13);
  return o;}},
/* 5 水素イオン濃度 */
{d:62,caps:[[0,"この個数の関係を、モル濃度で表してみましょう。水素イオンの濃度 [H⁺] は、モル濃度 c、価数、電離度 α から求められます。"],[11,"[H⁺] は、価数 × c × α です。"],[19,"0.10 mol/L の塩酸は1価の強酸で α = 1 なので、[H⁺] = 1 × 0.10 × 1 = 0.10 mol/L です。"],[31,"0.010 mol/L の硫酸は2価の強酸で α = 1 なので、[H⁺] = 2 × 0.010 × 1 = 0.020 mol/L です。"],[43,"0.10 mol/L の酢酸は1価の弱酸で、α = 0.010 とすると、[H⁺] = 1 × 0.10 × 0.010 = 1.0×10⁻³ mol/L です。"],[56,"同じ濃度でも、強酸と弱酸では [H⁺] が大きくちがいます。"]],
 svg:function(){var o="",R=[["0.10 mol/L 塩酸 HCl","1 × 0.10 × 1","= 0.10 mol/L",19.5],["0.010 mol/L 硫酸 H₂SO₄","2 × 0.010 × 1","= 0.020 mol/L",31.5],["0.10 mol/L 酢酸 CH₃COOH","1 × 0.10 × 0.010","= 1.0×10⁻³ mol/L",43.5]];
  o+=tc12(400,76,"[H⁺] =",11.4,26,INK13)+tc12(520,76,"価数",11.8,24,OR13);
  o+=tc12(570,76,"×",12,22,"var(--muted)")+tc12(612,76,"c",12.2,26,BL13)+tc12(650,76,"×",12.4,22,"var(--muted)")+tc12(690,76,"α",12.6,26,RD13);
  R.forEach(function(r,i){var y=120+i*58;o+=cardR(30,y-4,740,50,r[3]-.4)+tt(48,y+28,r[0],r[3],17,"hv","start")+tc12(420,y+28,r[1],r[3]+.5,18,INK13,"start")+tc12(590,y+28,r[2],r[3]+1.2,18,OR13,"start");});
  o+=pill13(150,296,500,"同じ濃度でも 強酸と弱酸で [H⁺] は大きくちがう",56,15);
  return o;}},
/* 6 水のイオン積とpH */
{d:66,caps:[[0,"純粋な水もごくわずかに電離していて、H⁺ と OH⁻ を同じ濃度だけふくみます。25℃では、どちらも 1.0×10⁻⁷ mol/L です。"],[14,"この2つの濃度をかけた値は一定で、[H⁺] × [OH⁻] = 1.0×10⁻¹⁴ (mol/L)² です。これを水のイオン積といいます。"],[28,"酸性の水溶液では [H⁺] が 1.0×10⁻⁷ より大きく、塩基性では小さくなります。ちょうど等しいときが中性です。"],[42,"そこで、[H⁺] = 1.0×10⁻ⁿ mol/L のとき、pH = n と表します。pH 7 が中性で、7 より小さければ酸性、大きければ塩基性です。"]],
 svg:function(){var o="";
  o+=eq13([["H₂O",INK13,.5],["⇌","var(--muted)",.5],["H⁺",HP14==0?INK13:"#D9534F",.5],["+","var(--muted)",.5],["OH⁻",BL13,.5]],22,200,70,12);
  o+=cardR(380,46,170,50,.8)+tt(465,78,"[H⁺] = 1.0×10⁻⁷",1,18,"hv")+cardR(570,46,190,50,1.4)+tt(665,78,"[OH⁻] = 1.0×10⁻⁷",1.6,18,"hv");
  o+=G(14,'<rect x="150" y="108" width="500" height="40" rx="12" style="fill:var(--accent-soft)"/>')+tt(400,136,"[H⁺] × [OH⁻] = 1.0×10⁻¹⁴ (mol/L)²",14.4,20,"hv");
  o+=bar14(100,180,600,28);
  o+=tc12(190,172,"酸性",28.4,16,RD13)+tc12(400,172,"中性",28.6,16,TL13)+tc12(610,172,"塩基性",28.8,16,BL13);
  o+=tc12(400,262,"[H⁺] = 1.0×10⁻ⁿ mol/L のとき  pH = n",42,19,INK13);
  o+=pill13(220,284,360,"pH 7 が中性 ・ 7より小さい=酸性 ・ 大きい=塩基性",50,14);
  return o;}},
/* 7 pH例1 */
{d:56,caps:[[0,"pH を求めてみましょう。0.010 mol/L の塩酸です。塩酸は1価の強酸なので、[H⁺] = 0.010 mol/L で、1.0×10⁻² mol/L と書けます。"],[14,"したがって pH = 2 です。"],[21,"次に、0.10 mol/L の酢酸で、電離度は 0.010 とします。[H⁺] = 0.10 × 0.010 = 1.0×10⁻³ mol/L なので、pH = 3 です。"],[38,"同じ 0.10 mol/L の塩酸なら pH 1 ですから、弱酸は pH が大きく、酸性が弱いことがわかります。"]],
 svg:function(){var o="",R=[["0.010 mol/L 塩酸",["c = 0.010","[H⁺] = 1.0×10⁻² mol/L","pH = 2"],.6,14],["0.10 mol/L 酢酸 (α = 0.010)",["0.10 × 0.010","[H⁺] = 1.0×10⁻³ mol/L","pH = 3"],21,35]];
  R.forEach(function(r,i){var y=64+i*92;o+=tt(30,y,r[0],r[2],17,"hv","start");[0,1,2].forEach(function(k){var x=30+k*250,w=k===1?250:190;o+=cardR(k===2?600:x,y+10,k===1?230:170,44,r[2]+.5+k*(r[3]-r[2])/3*.4)+tt((k===2?600:x)+(k===1?115:85),y+39,r[1][k],r[2]+.8+k*(r[3]-r[2])/3*.4,k===1?15:18,k===2?"hv":"nm");if(k<2)o+=a10(x+(k===1?232:172),y+32,x+(k===1?272:236),y+32,r[2]+.6+k*2,OR13,3);});});
  o+=bar14(100,238,600,38);o+=G(38,"");
  o+=ion(g14(2),232,11,"2",RD13,14.5,12)+ion(g14(3),232,11,"3",BL13,36,12)+ion(g14(1),232,11,"1",OR13,40,12);
  return o;}},
/* 8 pH例2 塩基 */
{d:60,caps:[[0,"塩基の水溶液の pH です。0.0010 mol/L の水酸化ナトリウム水溶液を考えます。NaOH は1価の強塩基なので、[OH⁻] = 0.0010 mol/L で、1.0×10⁻³ mol/L と書けます。"],[16,"水のイオン積から、[H⁺] を求めます。[H⁺] = "+FR("1.0×10⁻¹⁴","[OH⁻]")+" = "+FR("1.0×10⁻¹⁴","1.0×10⁻³")+" = 1.0×10⁻¹¹ mol/L です。"],[36,"したがって pH = 11 です。"],[44,"塩基の水溶液は、[OH⁻] から [H⁺] を求めて、pH を出します。"]],
 svg:function(){var o="";
  o+=cardR(30,60,300,50,.6)+tt(180,92,"0.0010 mol/L NaOH 水溶液",.8,16,"hv")+a10(180,112,180,142,6,OR13,3)+cardR(30,146,300,50,6.4)+tt(180,178,"[OH⁻] = 1.0×10⁻³ mol/L",6.8,18,"hv");
  o+=a10(334,170,400,170,16,OR13,3)+fe12(420,168,"[H⁺] =","1.0×10⁻¹⁴","1.0×10⁻³",16.5,20,INK13)+tc12(630,176,"= 1.0×10⁻¹¹ mol/L",24,18,OR13,"start");
  o+=G(36,'<rect x="560" y="60" width="200" height="60" rx="14" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>')+tt(660,100,"pH = 11",36.4,26,"hv");
  o+=bar14(100,262,600,36)+ion(g14(11),256,12,"11",BL13,36.6,12);
  o+=pill13(150,214,500,"塩基は [OH⁻] → [H⁺] → pH の順に求める",44,15);
  return o;}},
/* 9 うすめたとき */
{d:58,caps:[[0,"酸を水でうすめると、pH はどう変わるでしょう。同じ体積あたりの H⁺ の数で見てみます。pH 2 の塩酸では、H⁺ が1000個あるとします。"],[12,"水を加えて10倍にうすめると、同じ体積にふくまれる H⁺ は100個に減ります。pH は3です。"],[26,"さらに10倍にうすめると H⁺ は10個で pH 4、もう10倍にうすめると1個で pH 5 です。"],[38,"酸は10倍にうすめるごとに、H⁺ の数が10分の1になり、pH は1ずつ大きくなります。"],[48,"ただし、どれだけうすめても、酸性の水溶液が塩基性になることはありません。pH は7に近づくだけです。"]],
 svg:function(){var o="",B=[["pH 2",.5,.5,40,25,1000],["pH 3",12.4,.34,10,10,100],["pH 4",26.4,.2,5,2,10],["pH 5",30,.1,1,1,1]];
  B.forEach(function(b,i){var x=40+i*180,d="",c,r,px,py;
   for(r=0;r<b[4];r++)for(c=0;c<b[3];c++){px=x+8+(b[3]===1?39:(c+.5)*82/b[3]);py=88+(b[4]===1?43:(r+.5)*86/b[4]);d+="M"+px.toFixed(1)+" "+py.toFixed(1)+"h0";}
   o+=G(b[1],'<rect x="'+(x+3)+'" y="84" width="84" height="94" rx="4" style="fill:#E4574B;opacity:'+b[2]+'"/><path d="M'+x+' 70 v100 q0 10 10 10 h70 q10 0 10 -10 v-100" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><path d="'+d+'" style="stroke:#B8322A;stroke-width:'+(b[5]>=1000?1.5:3.2)+';stroke-linecap:round;fill:none"/>'+(b[5]===1?'<circle cx="'+(x+47)+'" cy="131" r="11" style="fill:none;stroke:'+OR13+';stroke-width:2"/>':''))+tt(x+45,204,b[0],b[1]+.3,20,"hv")+tc12(x+45,228,"H⁺ "+b[5]+"個",b[1]+.5,14,OR13);
   if(i)o+=a10(x-34,128,x-6,128,b[1],OR13,3)+tc12(x-20,112,"×10",b[1]+.2,14,OR13);});
  o+=tc12(400,262,"10倍うすめるごとに  H⁺ の数は 1/10 ・ pH は 1 大きくなる",38.6,15,INK13);
  o+=bar14(100,274,600,48.2);
  o+=G(48,'<path d="M'+(100+7*600/14)+' 268 v34" style="stroke:'+RD13+';stroke-width:3;stroke-dasharray:5 4"/>')+tc12(100+7*600/14+4,266,"7(中性)をこえない",48.4,13,RD13,"start");
  return o;}}
);
function g14(n){return 100+(n+.5)*600/14;}
/* 第14回 つづき2 */
L14.splice(L14.length,0,
/* 10 指示薬 */
{d:54,caps:[[0,"水溶液の性質を調べるには、指示薬を使います。指示薬は、pH によって色が変わる物質です。"],[10,"リトマスは、酸性で赤、塩基性で青になります。青いリトマス紙が赤くなれば酸性、赤いリトマス紙が青くなれば塩基性です。"],[22,"BTB 溶液は、酸性で黄色、中性で緑色、塩基性で青色になります。"],[32,"フェノールフタレイン溶液は、塩基性のときだけ赤色になります。酸性と中性では無色です。"],[44,"メチルオレンジ溶液は、酸性で赤色、中性と塩基性では黄色です。"]],
 svg:function(){var o="",R=[["リトマス",[["赤","#E4574B"],["紫","#9B6CC9"],["青","#4B7BE5"]],10.6],["BTB 溶液",[["黄","#F2D54A"],["緑","#5FBF6E"],["青","#4B7BE5"]],22.6],["フェノールフタレイン",[["無色",""],["無色",""],["赤","#E4577F"]],32.6],["メチルオレンジ",[["赤","#E4574B"],["黄","#F2D54A"],["黄","#F2D54A"]],44.6]];
  [["酸性",330,RD13],["中性",500,TL13],["塩基性",670,BL13]].forEach(function(h){o+=tc12(h[1],70,h[0],.6,18,h[2]);});
  R.forEach(function(r,i){var y=96+i*52;o+=tt(30,y+34,r[0],r[2],r[0].length>8?15:18,"hv","start");r[1].forEach(function(c,k){var x=330+k*170-60;o+=G(r[2]+.4+k*.3,'<rect x="'+x+'" y="'+y+'" width="120" height="44" rx="12" style="fill:'+(c[1]||"#fff")+';stroke:var(--ink);stroke-width:1.6'+(c[1]?"":";stroke-dasharray:5 4")+'"/>')+tt(x+60,y+30,c[0],r[2]+.6+k*.3,18,"hv").replace('class="','class="');});});
  return o;}},
/* 11 まとめ */
{d:46,caps:[[0,"第14回のまとめです。"],[4,"水に溶けて H⁺ を出すものが酸、OH⁻ を出すものが塩基です。H⁺ を与えるものを酸、受け取るものを塩基ともいいます。"],[17,"酸や塩基の強さは電離度 α で表されます。[H⁺] は、価数 × c × α で求めます。"],[30,"[H⁺] = 1.0×10⁻ⁿ mol/L のとき pH = n で、7が中性です。酸は10倍うすめるごとに pH が1ずつ大きくなります。"]],
 svg:function(){var R=[["酸と塩基の定義","酸 = H⁺ を出す(与える)  ・  塩基 = OH⁻ を出す(H⁺ を受け取る)",4],["電離度と [H⁺]","α = 電離した物質量 / 溶かした物質量  ・  [H⁺] = 価数 × c × α",17],["pH と指示薬","[H⁺] = 1.0×10⁻ⁿ mol/L → pH = n  ・  BTB: 黄 / 緑 / 青",30]],o="";
  R.forEach(function(r,i){var y=52+i*76;o+=cardR(30,y,740,62,r[2])+tt(50,y+38,r[0],r[2]+.2,19,"nm","start")+tt(250,y+38,r[1],r[2]+.5,14,"cl","start");});
  o+=pill13(150,284,500,"pH 7 が中性 ・ 小さいほど強い酸性 ・ 大きいほど強い塩基性",34,15);
  return o;}}
);
addHd2(L14,1,[[0,999,"酸・塩基の定義"]]);
addHd2(L14,2,[[0,999,"ブレンステッドの定義"]]);
addHd2(L14,3,[[0,999,"酸・塩基の価数"]]);
addHd2(L14,4,[[0,999,"電離度と強弱"]]);
addHd2(L14,5,[[0,999,"pH と H⁺ の数"]]);
addHd2(L14,6,[[0,999,"電離度をかける理由"]]);
addHd2(L14,7,[[0,999,"水素イオン濃度"]]);
addHd2(L14,8,[[0,999,"水のイオン積と pH"]]);
addHd2(L14,9,[[0,999,"pH の計算 例1"]]);
addHd2(L14,10,[[0,999,"pH の計算 例2"]]);
addHd2(L14,11,[[0,999,"うすめたときの pH"]]);
addHd2(L14,12,[[0,999,"指示薬"]]);
askAdd(L14,ask({ans:"pH 7 に近い",q:"pH 5 の塩酸を、水を加えて1000倍にうすめました。|うすめた水溶液の pH はいくつでしょうか。",cap:"pH 5 の塩酸を、水を加えて1000倍にうすめました。うすめた水溶液の pH はいくつでしょうか。計算どおりなら pH 8 になりそうですが、本当でしょうか。考えてみましょう。",
 ac:"答えは、pH 7 に近い値で、酸性のままです。計算どおりなら [H⁺] は 1.0×10⁻⁸ mol/L で pH 8 になりますが、酸を水でうすめて塩基性になることはありません。水がもともと出している H⁺ が 1.0×10⁻⁷ mol/L あり、これが加わるので、[H⁺] はおよそ 1.1×10⁻⁷ mol/L、pH は約7になります。",
 figQ:function(r){var o="";o+=G(.8,'<path d="M60 130 v80 q0 10 10 10 h80 q10 0 10 -10 v-80" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="63" y="146" width="94" height="72" rx="4" style="fill:#E4574B;opacity:.6"/>')+tt(110,250,"pH 5 の塩酸",1,17,"hv")+a10(190,176,270,176,1.6,OR13,3.4)+tc12(230,158,"×1000 にうすめる",1.8,14,OR13)+G(2,'<path d="M290 130 v80 q0 10 10 10 h80 q10 0 10 -10 v-80" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="293" y="146" width="94" height="72" rx="4" style="fill:#E4574B;opacity:.08"/>')+tt(340,250,"pH = ?",2.2,22,"hv");return ko(r,o);},
 figA:function(r){var o="";o+=fe12(40,148,"[H⁺] =","1.0×10⁻⁵","1000",r,17,INK13)+tc12(250,156,"= 1.0×10⁻⁸  →  pH 8 ?",r+.4,16,OR13,"start")+tc12(40,206,"でも、酸をうすめても塩基性にはならない",r+3.5,16,RD13,"start")+tc12(40,242,"水の H⁺ 1.0×10⁻⁷ mol/L が加わる → [H⁺] ≈ 1.1×10⁻⁷ mol/L",r+6.5,15,INK13,"start")+tt(40,284,"→ pH ≈ 7(酸性のまま)",r+9,20,"hv","start");return o;}}),12);
/* ========== 補14 pH に log を使う理由 / 補14-2 カルボン酸が酸としてはたらくしくみ ========== */
function tx14(x,y,lab,col,sz,anc){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anc||"middle")+'" style="font:700 '+(sz||20)+'px var(--sans);fill:'+(col||"var(--ink)")+'">'+lab+'</text>';}
function bn14(x1,y1,x2,y2,w,col){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+(col||"var(--ink)")+';stroke-width:'+(w||2.4)+';stroke-linecap:round;fill:none"/>';}
/* 酢酸の構造式 mode0:そのまま 1:酢酸イオン+H⁺ 2:酢酸イオン(電荷が広がる)+H⁺ */
function ac14(x,y,mode){var o="";
  o+=bn14(x+24,y,x+46,y)+bn14(x+74,y,x+108,y)+bn14(x+56,y-12,x+56,y-30)+bn14(x+64,y-12,x+64,y-30);
  o+=tx14(x,y+7,"CH₃")+tx14(x+60,y+7,"C")+tx14(x+60,y-39,"O")+tx14(x+120,y+7,"O");
  if(mode===0)o+=bn14(x+132,y,x+156,y)+tx14(x+168,y+7,"H");
  else{o+=c14(x+205,y,13,"H⁺",HP14,10);
    if(mode===1)o+=tx14(x+138,y-10,"−",BL13,22);
    else o+=tx14(x+82,y-40,"−½",BL13,13,"start")+tx14(x+136,y-8,"−½",BL13,13,"start");}
  return o;}
function eth14(x,y){return bn14(x+24,y,x+48,y)+bn14(x+92,y,x+114,y)+bn14(x+128,y,x+150,y)+tx14(x,y+7,"CH₃")+tx14(x+70,y+7,"CH₂")+tx14(x+120,y+7,"O")+tx14(x+162,y+7,"H");}
var L14S=[
{d:8,caps:[[0,"ここは補足です。pH の計算で、なぜ log を使うのかを説明します。"]],svg:title1("pH に log を使う理由")},
/* 1 幅の広さ */
{d:50,caps:[[0,"水溶液の水素イオン濃度 [H⁺] は、とても幅の広い値をとります。"],[10,"たとえば、1 mol/L の強い酸性から、1.0×10⁻¹⁴ mol/L の強い塩基性まで、14けたもちがいます。"],[24,"これを小数で書くと、0 がたくさん並んで、読みにくく、まちがえやすくなります。"],[36,"そこで、0 の数を数えるかわりに、10 の何乗かだけを取り出す方法を考えます。それが対数 log です。"]],
 svg:function(){var R=[["1","1.0×10⁰"],["0.0010","1.0×10⁻³"],["0.00000010","1.0×10⁻⁷"],["0.00000000000010","1.0×10⁻¹⁴"]],o="";
  o+=tt(250,64,"小数で書くと",.5,15,"cl")+tt(610,64,"10 の何乗かで書くと",24.4,15,"cl");
  R.forEach(function(r,i){var y=76+i*56,t=10.5+i*3;o+=cardR(30,y,740,46,t-.4)+tc12(60,y+31,r[0],t,22,INK13,"start")+G(24.6+i*.5,'<path d="M440 '+(y+23)+' h40" style="stroke:'+OR13+';stroke-width:3;marker-end:url(#ar)"/>').replace(/<path[^>]*\/>/,'')+tc12(500,y+31,r[1],24.6+i*.5,22,OR13,"start");});
  return o;}},
/* 2 そのまま棒にすると */
{d:56,caps:[[0,"もし、[H⁺] をそのまま棒の長さで表したら、どうなるでしょう。pH 1 の [H⁺] = 0.10 mol/L を、この長さとします。"],[14,"pH 2 は 0.010 mol/L で、長さは10分の1です。pH 3 では100分の1、pH 4 では1000分の1になります。"],[28,"pH 3 や pH 4 の棒は、ほとんど見えません。酸性の強さのちがいが、グラフでわからなくなってしまいます。"],[42,"しかも、pH 7 や pH 10 の値は、どんなに目をこらしても描けません。"]],
 svg:function(){var R=[["pH 1","0.10 mol/L",560,.8],["pH 2","0.010 mol/L",56,14.5],["pH 3","0.0010 mol/L",5.6,17.5],["pH 4","0.00010 mol/L",.56,20.5],["pH 7","0.00000010 mol/L",0,42.5]],o="";
  R.forEach(function(r,i){var y=62+i*46;o+=tt(40,y+26,r[0],r[3],18,"hv","start")+G(r[3],'<rect x="130" y="'+(y+8)+'" width="'+Math.max(r[2],1.2)+'" height="26" rx="2" style="fill:'+(i?"#E4574B":"#E4574B")+';opacity:'+(r[2]?1:.0)+'"/>')+tc12(Math.max(150,130+r[2]+12),y+28,r[1],r[3]+.4,15,"var(--muted)","start");});
  o+=tc12(560,236,"棒が見えない!",30,26,RD13)+tc12(560,262,"pH 3 以降は線にもならない",30.4,14,RD13)+tc12(640,160,"pH 7 → 描けない",42.5,15,RD13);
  return o.replace('+tc12(640,160',"");}},
/* 3 log とは */
{d:62,caps:[[0,"そこで使うのが、常用対数 log です。log とは、10 を何乗すればその数になるかを表したものです。"],[12,"たとえば、100 は 10 の2乗なので、log 100 = 2 です。1000 は 10 の3乗なので、log 1000 = 3 です。"],[26,"[H⁺] は1より小さいので、10⁻³ のように、指数がマイナスになります。log 10⁻³ = −3 です。"],[38,"これでは負の数になるので、マイナスをつけて正の数にしたものを pH と定めました。pH = −log[H⁺] です。"],[52,"[H⁺] = 1.0×10⁻³ mol/L なら、pH = −log 10⁻³ = −(−3) = 3 です。"]],
 svg:function(){var R=[["100 = 10²","log 100 = 2",12.5],["1000 = 10³","log 1000 = 3",14],["0.0010 = 10⁻³","log 10⁻³ = −3",26.5]],o="";
  R.forEach(function(r,i){var y=58+i*54;o+=cardR(30,y,740,44,r[2]-.4)+tc12(60,y+30,r[0],r[2],21,INK13,"start")+a10(340,y+22,420,y+22,r[2]+.5,OR13,3)+tc12(450,y+30,r[1],r[2]+.8,21,OR13,"start");});
  o+=G(38,'<rect x="170" y="226" width="460" height="46" rx="14" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>')+tc12(400,258,"pH = −log[H⁺]",38.4,26,INK13);
  o+=tc12(400,296,"[H⁺] = 1.0×10⁻³ のとき  pH = −log 10⁻³ = 3",52.5,15,OR13);
  return o;}},
/* 4 等間隔 */
{d:52,caps:[[0,"log を使うと、さっきの [H⁺] が、きれいに等間隔に並びます。"],[10,"pH が1ふえるごとに、[H⁺] は10分の1になります。つまり、pH の差が1なら、濃度は10倍ちがうということです。"],[26,"pH が2ちがえば100倍、3ちがえば1000倍です。0 から 14 までの数字だけで、14けたものちがいを表せます。"],[40,"たとえば、pH 2 と pH 5 の酸性の水溶液では、[H⁺] は 10³ = 1000 倍ちがいます。"]],
 svg:function(){var o="",n,cx=function(i){return 120+i*140;};
  o+=bar14(100,56,600,.5)+tc12(40,198,"[H⁺]",10,16,"var(--muted)","start");
  for(n=0;n<5;n++)o+=tc12(cx(n),160,"pH "+(n+1),10+n*.5,20,BL13)+tc12(cx(n),198,"10⁻"+"¹²³⁴⁵".charAt(n),10+n*.5,22,INK13);
  for(n=0;n<4;n++)o+=tc12(cx(n)+70,176,"÷10",12+n*.8,15,OR13)+a10(cx(n)+34,214,cx(n+1)-34,214,12+n*.8,OR13,2.8);
  o+=G(40,'<path d="M'+cx(1)+' 236 v12 H'+cx(4)+' v-12" style="fill:none;stroke:'+RD13+';stroke-width:3"/>')+tc12((cx(1)+cx(4))/2,276,"pH 2 → pH 5:10 × 10 × 10 = 1000 倍",40.4,18,RD13);
  return o;}},
/* 5 きれいでない値 */
{d:56,caps:[[0,"[H⁺] が 1.0×10⁻ⁿ のようにきれいな値でないときも、log で pH が求められます。"],[10,"たとえば、[H⁺] = 2.0×10⁻³ mol/L のとき、log を分けて計算します。log(2.0×10⁻³) = log 2.0 + log 10⁻³ です。"],[26,"入試では、log 2.0 = 0.30 のように値が与えられます。すると、log(2.0×10⁻³) = 0.30 − 3 = −2.70 です。"],[40,"したがって、pH = 2.70 です。pH 2 と pH 3 の間の値で、[H⁺] が 1.0×10⁻² と 1.0×10⁻³ の間にあることとも合っています。"]],
 svg:function(){var R=[["[H⁺] = 2.0×10⁻³ mol/L",.6],["pH = −log(2.0×10⁻³)",10],["= −(log 2.0 + log 10⁻³)",15],["= −(0.30 − 3)",28],["= 2.70 ≈ 2.7",40]],o="";
  R.forEach(function(r,i){o+=tc12(60,56+i*34,r[0],r[1],i===4?24:20,i===4?OR13:INK13,"start");});
  o+=G(26.5,'<rect x="440" y="62" width="300" height="46" rx="12" style="fill:var(--accent-soft)"/>')+tc12(590,92,"log 2.0 = 0.30 (与えられる)",26.8,16,INK13);
  o+=bar14(100,232,600,40.2);
  o+=ion(g14(2)+(g14(3)-g14(2))*.7,226,12,"2.7",OR13,40.6,10);
  return o;}},
/* 6 まとめ */
{d:38,caps:[[0,"補足のまとめです。"],[4,"[H⁺] は14けたもの幅があるので、そのまま表すと不便です。"],[14,"そこで、対数を使って pH = −log[H⁺] と定めました。"],[24,"pH が1ちがうと、[H⁺] は10倍ちがいます。これが pH の読み方です。"]],
 svg:function(){var R=[["幅が広い","[H⁺] は 1 〜 1.0×10⁻¹⁴ mol/L。棒にもできず、読みにくい",4],["log を使う","pH = −log[H⁺]  →  0 〜 14 の数で表せる",14],["pH の差","pH が 1 ちがう = [H⁺] が 10 倍ちがう",24]],o="";
  R.forEach(function(r,i){var y=60+i*80;o+=cardR(30,y,740,66,r[2])+tt(50,y+40,r[0],r[2]+.2,19,"nm","start")+tt(200,y+40,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
];
addHd2(L14S,1,[[0,999,"[H⁺] の幅"]]);
addHd2(L14S,2,[[0,999,"そのまま表すと"]]);
addHd2(L14S,3,[[0,999,"log とは"]]);
addHd2(L14S,4,[[0,999,"log で並べると"]]);
addHd2(L14S,5,[[0,999,"きれいでない値の pH"]]);

var L14S2=[
{d:8,caps:[[0,"ここは補足です。酢酸などのカルボン酸が、なぜ酸としてはたらくのかを説明します。"]],svg:title1("カルボン酸が酸としてはたらくしくみ")},
/* 1 カルボキシ基 */
{d:54,caps:[[0,"酢酸のように、カルボキシ基 −COOH をもつ化合物を、カルボン酸といいます。"],[10,"カルボキシ基は、炭素 C に、二重結合の酸素 O と、ヒドロキシ基 −OH が結合した形をしています。"],[24,"ギ酸 HCOOH、酢酸 CH₃COOH、シュウ酸 (COOH)₂ などが、カルボン酸の仲間です。シュウ酸はカルボキシ基を2つもつので、2価の酸です。"],[40,"水に溶けると、−COOH の中の H が H⁺ となって離れます。このため、カルボン酸は酸性を示します。"]],
 svg:function(){var o="",R=[["ギ酸","HCOOH","1価",24.5],["酢酸","CH₃COOH","1価",28],["シュウ酸","(COOH)₂","2価",31]];
  o+=G(.6,ac14(50,180,0))+G(10.4,'<rect x="94" y="116" width="150" height="86" rx="14" style="fill:none;stroke:'+OR13+';stroke-width:2.6;stroke-dasharray:6 4"/>')+tc12(170,232,"カルボキシ基 −COOH",10.8,16,OR13);
  o+=tt(150,100,"酢酸",.8,16,"hv");
  R.forEach(function(r,i){var y=70+i*66;o+=cardR(400,y,370,54,r[3]-.4)+tt(418,y+34,r[0],r[3],18,"hv","start")+tc12(540,y+35,r[1],r[3]+.3,20,INK13,"start")+tc12(700,y+35,r[2],r[3]+.6,17,OR13,"start");});
  o+=G(40,'<path d="M170 240 v0" />').replace(/<path[^>]*\/>/,'')+pill13(60,268,330,"−COOH の H が H⁺ になる → 酸性",40.5,15,RD13);
  return o;}},
/* 2 電離 */
{d:62,caps:[[0,"酢酸を水に溶かすと、カルボキシ基の O−H 結合が切れて、H⁺ が出ていきます。"],[10,"H⁺ を失った酢酸は、酢酸イオン CH₃COO⁻ になります。式にすると、CH₃COOH ⇌ CH₃COO⁻ + H⁺ です。"],[24,"ただし、酢酸は弱酸なので、電離するのはごく一部です。0.1 mol/L では、100個のうち1個くらいしか電離しません。"],[38,"電離しなかった多くの分子は、CH₃COOH のままです。くっついたり離れたりが、一定の割合で起こっています。"],[50,"このため、酢酸の電離度 α は 0.01 ほどで、同じ濃度の塩酸より、H⁺ の濃度がずっと小さくなります。"]],
 svg:function(){var o="",k,x,y;
  o+=ko(10,G(.6,ac14(60,150,0)))+G(10,ac14(60,150,1));
  o+=eq13([["CH₃COOH",INK13,10.6],["⇌","var(--muted)",10.6],["CH₃COO⁻",INK13,10.6],["+","var(--muted)",10.6],["H⁺",RD13,10.6]],20,250,66,12);
  o+=tc12(160,206,"酢酸イオン",12,14,BL13);
  for(k=0;k<100;k++){x=480+(k%10)*26;y=84+Math.floor(k/10)*20;o+=G(24+k*.01,c14(x,y,6.5,"",k===37?"#fff":"#B9D3F0",0));}
  o+=G(24.6,'<circle cx="'+(480+7*26)+'" cy="'+(84+3*20)+'" r="9" style="fill:'+HP14+';stroke:var(--ink);stroke-width:1.6"/><text x="'+(480+7*26)+'" y="'+(84+3*20+3)+'" text-anchor="middle" style="font:700 8px var(--sans);fill:var(--ink)">H⁺</text>');
  o+=tc12(610,300,"100個のうち1個が電離  α ≈ 0.01",50,15,BL13);
  return o;}},
/* 3 なぜ酸性 */
{d:56,caps:[[0,"同じ O−H 結合をもっていても、エタノール C₂H₅OH は、ほとんど H⁺ を出さず、中性です。酢酸とのちがいはどこでしょう。"],[14,"酢酸では、O−H の隣の C に、二重結合の酸素 =O がついています。この =O が、電子を強く引きつけます。"],[28,"その結果、O−H 結合の電子が O の側に引かれ、H が H⁺ として離れやすくなります。"],[40,"離れたあとの COO⁻ では、負の電荷が2つの O に分かれて広がり、安定になります。これも H⁺ が出やすい理由です。"]],
 svg:function(){var o="",x=440,y=172;
  o+=tt(130,58,"エタノール",.6,16,"hv")+tt(x+100,58,"酢酸",.6,16,"hv");
  o+=G(.8,eth14(40,y))+tc12(130,y+46,"=O がない → H⁺ をほぼ出さない",3,13,"var(--muted)");
  o+=ko(40,G(14,ac14(x,y,0)))+G(40,ac14(x,y,2));
  o+=G(14.4,'<rect x="'+(x+44)+'" y="'+(y-62)+'" width="32" height="40" rx="8" style="fill:none;stroke:'+OR13+';stroke-width:2.6;stroke-dasharray:5 3"/>')+tc12(x+60,y-76,"=O が電子を強く引きつける",14.8,13,OR13);
  o+=ko(40,a10(x+150,y+26,x+66,y+26,28,OR13,3.2)+tc12(x+108,y+50,"O−H の電子が C=O 側へ",28.4,13,OR13));
  o+=tc12(x+110,y+54,"負電荷が2つの O に広がる",41,14,BL13);
  o+=pill13(120,268,560,"=O が電子を引く + 電荷が広がる → H⁺ が出やすい",44,15,RD13);
  return o;}},
/* 4 中和とNaHCO3 */
{d:62,caps:[[0,"カルボン酸は酸なので、塩基と中和します。酢酸に水酸化ナトリウム NaOH を加えると、酢酸ナトリウムと水ができます。"],[14,"CH₃COOH + NaOH → CH₃COONa + H₂O です。酢酸の H が Na に置きかわった形の塩ができます。"],[28,"また、炭酸水素ナトリウム NaHCO₃ を加えると、二酸化炭素が発生して泡立ちます。"],[40,"CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂ です。この反応は、カルボン酸の検出に使われます。"],[52,"カルボン酸が、炭酸 H₂CO₃ より強い酸だからです。炭酸は、水と二酸化炭素に分かれます。"]],
 svg:function(){var o="";
  o+=cardR(30,56,740,84,.6)+tt(60,82,"中和",.8,15,"cl","start")+eq13(rx13([["","CH₃COOH"],["","NaOH"]],[["","CH₃COONa"],["","H₂O"]],14),22,400,118,14);
  o+=cardR(30,156,740,100,28)+tt(60,182,"炭酸水素ナトリウムとの反応",28.2,15,"cl","start")+eq13(rx13([["","CH₃COOH"],["","NaHCO₃"]],[["","CH₃COONa"],["","H₂O"],["","CO₂ ↑"]],40),21,400,226,12);
  o+=pill13(150,272,500,"炭酸より強い酸 → CO₂ が発生(カルボン酸の検出)",52,14,RD13);
  return o;}},
/* 5 酸の強さ */
{d:58,caps:[[0,"酸の強さは、塩酸 HCl のような強酸が一番上で、次にカルボン酸、炭酸 H₂CO₃、フェノールの順に弱くなります。"],[14,"強い酸は、弱い酸の塩から、弱い酸を追い出します。これを弱酸の遊離といいます。"],[26,"たとえば、酢酸ナトリウムに塩酸を加えると、塩酸が強い酸なので、酢酸が遊離します。CH₃COONa + HCl → CH₃COOH + NaCl です。"],[42,"一方、炭酸は酢酸より弱い酸なので、酢酸ナトリウムに二酸化炭素を通しても、酢酸は遊離しません。"]],
 svg:function(){var o="",R=[["塩酸 HCl","強酸",.6],["カルボン酸 R−COOH","弱酸",2],["炭酸 H₂CO₃","弱酸",3.4],["フェノール C₆H₅OH","弱酸",4.8]];
  R.forEach(function(r,i){var y=62+i*54;o+=cardR(30,y,330,44,r[2])+tt(46,y+30,r[0],r[2]+.2,16,"hv","start")+tc12(330,y+30,r[1],r[2]+.4,13,i?BL13:RD13,"end");});
  o+=G(6,'<path d="M394 70 V250" style="stroke:'+OR13+';stroke-width:3.4;marker-end:url(#ar)"/>').replace(/<path[^>]*\/>/,'')+a10(386,76,386,252,6,OR13,3.4)+tc12(372,160,"",6,1,"#000");
  o+=tc12(440,100,"酸の強さ: 強い",6.4,14,RD13,"start")+tc12(440,236,"弱い",6.6,14,BL13,"start");
  o+=cardR(430,116,340,100,26.4)+tt(600,142,"弱酸の遊離",26.6,15,"cl")+tc12(600,170,"CH₃COONa + HCl",27,17,INK13)+tc12(600,198,"→ CH₃COOH + NaCl",28,17,OR13);
  o+=tc12(600,250,"強い酸が弱い酸を追い出す",30,14,RD13);
  return o;}},
/* 6 まとめ */
{d:40,caps:[[0,"補足のまとめです。"],[4,"カルボン酸は、カルボキシ基 −COOH の H が H⁺ として離れるので、酸性を示します。"],[16,"酢酸は弱酸で、電離するのはごく一部です。"],[24,"NaOH と中和し、NaHCO₃ とは CO₂ を発生して反応します。炭酸より強い酸なので、検出に使えます。"]],
 svg:function(){var R=[["酸性のもと","−COOH の H が H⁺ として離れる(=O が電子を引く)",4],["弱酸","CH₃COOH ⇌ CH₃COO⁻ + H⁺ (電離はごく一部)",16],["反応","NaOH と中和 ・ NaHCO₃ と反応して CO₂ が発生",24]],o="";
  R.forEach(function(r,i){var y=60+i*80;o+=cardR(30,y,740,66,r[2])+tt(50,y+40,r[0],r[2]+.2,19,"nm","start")+tt(200,y+40,r[1],r[2]+.5,14,"cl","start");});
  return o;}}
];
addHd2(L14S2,1,[[0,999,"カルボキシ基"]]);
addHd2(L14S2,2,[[0,999,"カルボン酸の電離"]]);
addHd2(L14S2,3,[[0,999,"酸性になる理由"]]);
addHd2(L14S2,4,[[0,999,"カルボン酸の反応"]]);
addHd2(L14S2,5,[[0,999,"酸の強さと弱酸の遊離"]]);
/* ========== 第15回 中和 ========== */
function cell15(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" style="fill:#fff;stroke:'+OR13+';stroke-width:2;stroke-dasharray:6 4"/>');}
function val15(x,y,w,h,txt,t,col,sz){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" style="fill:#fff;stroke:var(--line);stroke-width:2"/>')+tc12(x+w/2,y+h*.68,txt,t+.15,sz||21,col||INK13);}
/* 価数 × 濃度 × 体積 の3マス(酸=左, 塩基=右)。vals=[[価数,濃度,体積]左,[..]右], ts=[[t,t,t],[t,t,t]] 値が空文字なら空欄のまま */
function tpl15(y,tHead,ts,vals,units){var o="",g,k,x,H=["価数","濃度 (mol/L)",units||"体積 (mL)"],X0=[74,430],tg=Array.isArray(tHead)?tHead:[tHead,tHead];
  for(g=0;g<2;g++){
    o+=tc12(X0[g]+148,y-34,g?"塩基が出す OH⁻ の物質量":"酸が出す H⁺ の物質量",tg[g],15,g?BL13:RD13);
    for(k=0;k<3;k++){x=X0[g]+k*106;
      o+=tc12(x+42,y-8,H[k],tg[g]+.1,11.5,"var(--muted)")+cell15(x,y,84,46,tg[g]+.1+k*.1);
      if(vals[g][k]!=="")o+=val15(x,y,84,46,vals[g][k],ts[g][k],g?BL13:RD13);
      if(k<2)o+=tc12(x+95,y+31,"×",tg[g]+.2,20,"var(--muted)");}
  }
  o+=tc12(400,y+32,"=",tg[0],34,OR13);
  return o;}
var L15=[
{d:6,caps:[[0,"第15回は中和です。酸と塩基の量的な関係を、H⁺ と OH⁻ の物質量で考えて、濃度や体積を求められるようになりましょう。"]],svg:title1("中和反応・塩・中和滴定")},
/* 1 中和とは */
{d:58,caps:[[0,"酸と塩基を混ぜると、たがいの性質を打ち消し合います。この反応を中和といいます。"],[10,"たとえば、塩酸 HCl と水酸化ナトリウム NaOH を混ぜると、塩化ナトリウム NaCl と水 H₂O ができます。"],[24,"酸の陰イオンと塩基の陽イオンからできる物質を塩といいます。NaCl は塩です。"],[36,"中和の本質は、酸の H⁺ と塩基の OH⁻ が結びついて、水ができることです。"],[48,"酸 + 塩基 → 塩 + 水 と覚えましょう。"]],
 svg:function(){var o="";
  o+=eq13([["HCl",INK13,.6],["+","var(--muted)",.6],["NaOH",INK13,.6],["→","var(--muted)",10],["NaCl",INK13,10.4],["+","var(--muted)",10.8],["H₂O",INK13,11.2]],24,400,62,14);
  o+=wat14(30,100,340,140,.8)+wat14(430,100,340,140,.8);
  o+=tt(200,94,"混ぜる前",1,15,"cl")+tt(600,94,"混ぜた後",12,15,"cl");
  o+=ion(70,160,14,"H⁺",HP14,1.2,12)+ion(120,160,19,"Cl⁻",CL14,1.2,13)+ion(225,160,20,"Na⁺",NA14,1.6,13)+ion(285,160,20,"OH⁻",OH14,1.6,13);
  o+=tc12(95,205,"酸(塩酸)",2,13,RD13)+tc12(255,205,"塩基(NaOH)",2.4,13,BL13);
  o+=a10(374,170,426,170,10,OR13,3.4);
  o+=ion(490,160,20,"Na⁺",NA14,24,13)+ion(550,160,19,"Cl⁻",CL14,24,13)+tc12(520,205,"塩 NaCl",25,13,TL13)+ballM("H2O",680,158,1.3,36)+tc12(680,205,"水",36.5,13,INK13);
  o+=pill13(150,262,500,"H⁺ + OH⁻ → H₂O ・ 酸 + 塩基 → 塩 + 水",38,17,OR13);
  return o;}},
/* 2 H⁺とOH⁻の打ち消し合い */
{d:46,caps:[[0,"中和を、H⁺ と OH⁻ のぶつかり合いとして見てみましょう。酸の側の H⁺ と、塩基の側の OH⁻ が、たがいに向かって飛び出します。"],[12,"H⁺ と OH⁻ が出会うと、結びついて水 H₂O になり、たがいに打ち消し合います。"],[24,"H⁺ と OH⁻ の数が同じなら、すべてが打ち消し合って、中性になります。"],[34,"どちらかが多ければ、打ち消し合ったあとに、余った側の性質が残ります。H⁺ が余れば酸性、OH⁻ が余れば塩基性です。"]],
 svg:function(){var o="",k,y,t;
  o+=tc12(80,62,"酸の側",.5,16,RD13)+tc12(720,62,"塩基の側",.5,16,BL13);
  for(k=0;k<4;k++){y=100+k*52;t=9+k*3;
    o+=G(.5,ko(t,ion(70,y,17,"H⁺",HP14,0,12)))+G(.5,ko(t,ion(730,y,17,"OH⁻",OH14,0,11)));
    o+=G(t,ko(t+1.3,'<path d="M92 '+(y-6)+' Q186 '+(y-58)+' 276 '+(y-8)+'" style="fill:none;stroke:'+RD13+';stroke-width:2.6;stroke-dasharray:6 4"/><path d="M708 '+(y-6)+' Q614 '+(y-58)+' 524 '+(y-8)+'" style="fill:none;stroke:'+BL13+';stroke-width:2.6;stroke-dasharray:6 4"/>'+ion(296,y,15,"H⁺",HP14,0,11)+ion(504,y,15,"OH⁻",OH14,0,10)));
    o+=G(t+1.3,ko(t+2.4,'<circle cx="400" cy="'+y+'" r="20" style="fill:#FFE7A8;stroke:'+OR13+';stroke-width:2"/><path d="M400 '+(y-26)+' v-6 M400 '+(y+26)+' v6 M374 '+y+' h-6 M426 '+y+' h6 M381 '+(y-19)+' l-4 -4 M419 '+(y-19)+' l4 -4 M381 '+(y+19)+' l-4 4 M419 '+(y+19)+' l4 4" style="stroke:'+OR13+';stroke-width:2.4;stroke-linecap:round"/>'));
    o+=ballM("H2O",400,y,.85,t+1.5);}
  o+=ko(34,pill13(180,284,440,"H⁺ + OH⁻ → H₂O  (1個ずつ打ち消し合う)",24,15,RD13))+pill13(110,284,580,"同じ数 → 中性 ・ H⁺ が余る → 酸性 ・ OH⁻ が余る → 塩基性",34.5,14,OR13);
  return o;}},
/* 2 塩の性質 */
{d:50,caps:[[0,"中和でできた塩の水溶液は、いつも中性とは限りません。酸と塩基の強さで決まります。"],[12,"強酸と強塩基からできた塩、たとえば NaCl の水溶液は中性です。"],[24,"強酸と弱塩基からできた塩 NH₄Cl は酸性、弱酸と強塩基からできた塩 CH₃COONa は塩基性を示します。"],[40,"つまり、強いほうの性質が現れると覚えましょう。"]],
 svg:function(){var R=[["強酸 + 強塩基","HCl + NaOH","NaCl","中性",TL13,12.5],["強酸 + 弱塩基","HCl + NH₃","NH₄Cl","酸性",RD13,24.5],["弱酸 + 強塩基","CH₃COOH + NaOH","CH₃COONa","塩基性",BL13,31.5]],o="";
  o+=tt(150,66,"酸と塩基の組み合わせ",.5,14,"cl")+tt(420,66,"できる塩",.5,14,"cl")+tt(660,66,"水溶液の性質",.5,14,"cl");
  R.forEach(function(r,i){var y=80+i*66;o+=cardR(30,y,740,56,r[5]-.4)+tt(48,y+35,r[0],r[5],18,"hv","start")+tc12(300,y+35,r[1],r[5]+.3,14,"var(--muted)","start")+tc12(450,y+35,"→ "+r[2],r[5]+.6,19,INK13,"start")+G(r[5]+1,'<rect x="590" y="'+(y+8)+'" width="160" height="40" rx="20" style="fill:'+r[4]+'"/>')+tc12(670,y+36,r[3],r[5]+1.2,19,"#fff");});
  o+=pill13(200,288,400,"強いほうの性質が現れる",40,17,OR13);
  return o;}},
/* 4 量的関係 */
{d:64,caps:[[0,"中和が完全に進むとき、酸が出した H⁺ の物質量と、塩基が出した OH⁻ の物質量は、等しくなります。"],[12,"H⁺ の物質量 = OH⁻ の物質量。この考え方が、中和の計算のすべてのもとになります。"],[22,"酸が水溶液のとき、H⁺ の物質量は、価数 × モル濃度 × 体積 で求められます。"],[34,"塩基も同じで、OH⁻ の物質量は、価数 × モル濃度 × 体積 です。体積は、両辺で単位をそろえれば mL のままで使えます。"],[48,"そこで、両辺に3つずつ空欄をつくり、問題文の数字を当てはめます。空欄のまま残った1か所が、求めるものです。"]],
 svg:function(){var o="";
  o+=cardR(60,48,300,60,.6)+tt(210,72,"酸が出した H⁺ の物質量",.9,15,"cl")+tc12(210,98,"H⁺ [mol]",1.1,22,RD13);
  o+=tc12(400,92,"=",1.4,36,OR13)+cardR(440,48,300,60,2)+tt(590,72,"塩基が出した OH⁻ の物質量",2.3,15,"cl")+tc12(590,98,"OH⁻ [mol]",2.5,22,BL13);
  o+=tpl15(172,[22,34],[[0,0,0],[0,0,0]],[["","",""],["","",""]]);
  o+=pill13(110,252,580,"文中の数字を入れる → 空欄のまま残った所が求めるもの",48,16,RD13);
  return o;}},
/* 5 例1 */
{d:62,caps:[[0,"例題です。0.10 mol/L の硫酸 10 mL を中和するのに、0.10 mol/L の水酸化ナトリウム水溶液は何 mL 必要でしょうか。"],[14,"まず、酸と塩基に分けて、価数、モル濃度、体積を空欄に当てはめます。硫酸 H₂SO₄ は2価なので、価数は2です。"],[28,"水酸化ナトリウム NaOH は1価なので、価数は1です。体積は、求めたい V mL だけが分からないので、空欄のままです。"],[40,"H⁺ の物質量 = OH⁻ の物質量 より、2 × 0.10 × 10 = 1 × 0.10 × V となります。空欄だった V を求めると、V = 20 mL です。"]],
 svg:function(){var o="";
  o+=cardR(30,44,340,50,.6)+tt(200,66,"酸: 硫酸 H₂SO₄",.9,14,"hv")+tc12(200,86,"0.10 mol/L ・ 10 mL",1.1,14,RD13);
  o+=cardR(430,44,340,50,1.6)+tt(600,66,"塩基: 水酸化ナトリウム NaOH",1.9,14,"hv")+tc12(600,86,"0.10 mol/L ・ V mL",2.1,14,BL13);
  o+=tpl15(168,3,[[15,17,19],[29,31,0]],[["2","0.10","10"],["1","0.10",""]]);
  o+=G(30.5,'<rect x="'+(430+212)+'" y="168" width="84" height="46" rx="9" style="fill:#FFF3E6;stroke:'+OR13+';stroke-width:2.6;stroke-dasharray:6 4"/>')+tc12(642+42,198,"V",31,22,OR13);
  o+=tc12(400,248,"2 × 0.10 × 10  =  1 × 0.10 × V",40,24,INK13);
  o+=fe12(300,292,"V =","2.0","0.10",46,20,INK13)+tc12(450,300,"= 20 mL",47,26,OR13,"start");
  return o;}},
/* 6 固体・気体 */
{d:62,caps:[[0,"H⁺ の物質量、OH⁻ の物質量で考えるので、塩基が固体や気体のときも、同じように解けます。"],[10,"たとえば、固体の水酸化ナトリウム NaOH 0.40 g を、0.10 mol/L の塩酸で中和します。NaOH のモル質量は 40 g/mol なので、OH⁻ の物質量は "+FR("0.40","40")+" × 1 = 0.010 mol です。"],[26,"H⁺ の物質量も 0.010 mol なので、1 × 0.10 × V = 0.010 より、V = 0.10 L、つまり 100 mL です。"],[38,"気体のアンモニア NH₃ 0.448 L(標準状態)を、0.050 mol/L の硫酸で中和するときは、OH⁻ の物質量は "+FR("0.448","22.4")+" × 1 = 0.020 mol です。"],[52,"硫酸は2価なので、2 × 0.050 × V = 0.020 より、V = 0.20 L、つまり 200 mL です。"]],
 svg:function(){var o="",R=[["固体","NaOH 0.40 g",[["0.40","40"],"× 1 = 0.010 mol"],"1 × 0.10 × V = 0.010  →  V = 0.10 L = 100 mL",10,26],["気体","NH₃ 0.448 L",[["0.448","22.4"],"× 1 = 0.020 mol"],"2 × 0.050 × V = 0.020  →  V = 0.20 L = 200 mL",38,52]];
  R.forEach(function(r,i){var y0=48+i*112;
    o+=cardR(24,y0,752,102,r[4]-.4)+tt(100,y0+30,r[0],r[4],17,"hv")+tc12(100,y0+56,r[1],r[4]+.2,15,OR13);
    o+=G(r[4]+.4,i?'<circle cx="96" cy="'+(y0+84)+'" r="9" style="fill:#EAF2FB;stroke:'+GS15+';stroke-width:1.4"/><circle cx="116" cy="'+(y0+88)+'" r="7" style="fill:#EAF2FB;stroke:'+GS15+';stroke-width:1.4"/><circle cx="78" cy="'+(y0+88)+'" r="6" style="fill:#EAF2FB;stroke:'+GS15+';stroke-width:1.4"/>':'<rect x="74" y="'+(y0+76)+'" width="14" height="9" rx="4.5" style="fill:#fff;stroke:'+GS15+';stroke-width:1.4"/><rect x="92" y="'+(y0+80)+'" width="14" height="9" rx="4.5" style="fill:#fff;stroke:'+GS15+';stroke-width:1.4"/><rect x="82" y="'+(y0+88)+'" width="14" height="9" rx="4.5" style="fill:#fff;stroke:'+GS15+';stroke-width:1.4"/>');
    o+=fe12(230,y0+40,"OH⁻ =",r[2][0][0],r[2][0][1],r[4]+1,17,BL13)+tc12(366,y0+48,r[2][1],r[4]+1.3,17,BL13,"start");
    o+=tc12(230,y0+84,"H⁺:  "+r[3],r[5],16,RD13,"start");});
  o+=pill13(150,284,500,"固体・気体でも H⁺ と OH⁻ の物質量を等しくおく",56,14,OR13);
  return o;}},
/* 7 中和滴定の操作 */
{d:60,caps:[[0,"中和反応を使って、濃度のわからない酸や塩基の濃度を求める操作を、中和滴定といいます。"],[12,"まず、濃度を求めたい酸を、ホールピペットで正確にはかり取り、コニカルビーカーに入れます。"],[26,"そこに指示薬を加えます。"],[32,"次に、濃度のわかっている塩基の水溶液を、ビュレットから少しずつ滴下します。"],[44,"指示薬の色が変わったところが中和点です。ここで滴下をやめ、加えた体積を読み取ります。食酢を使った実際の実験は、補15の特番で、器具ごとにくわしく見ます。"]],
 svg:function(){var o=defs15();
  o+=stand15(120,380,296,350,238,104,.6)+burette15(238,58,112,40,.6)+ko(12,conical15(238,199,108,0,"lq15",.6))+G(12,ko(44,conical15(238,199,108,.34,"lr15",0)))+G(44,conical15(238,199,108,.36,"pk15",0));
  o+=pipette15(84,66,12);
  o+=G(12.4,'<path d="M98 240 Q150 224 208 214" style="fill:none;stroke:'+OR13+';stroke-width:3;stroke-dasharray:6 4;marker-end:url(#ar)"/>');
  o+=tt(84,58,"ホールピペット",12.6,12,"hv")+G(12.6,'<path d="M92 104 H110" style="stroke:#2F3A41;stroke-width:1.2"/>')+tt(114,108,"標線",12.8,11,"cl","start");
  o+=tt(358,78,"ビュレット",32,13,"hv","start")+G(32,'<path d="M352 74 H262" style="stroke:#6F7F89;stroke-width:1;stroke-dasharray:3 3"/>');
  o+=tt(358,178,"コック",32.4,13,"hv","start")+G(32.4,'<path d="M352 174 H284" style="stroke:#6F7F89;stroke-width:1;stroke-dasharray:3 3"/>');
  o+=tt(24,284,"コニカルビーカー",12.4,13,"hv","start")+tt(24,262,"指示薬を数滴",26,12,"cl","start");
  o+=G(33,'<circle cx="238" cy="222" r="3.4" style="fill:#9CC0EE;stroke:#6B93C9;stroke-width:.8"/>')+G(33.8,'<circle cx="238" cy="229" r="3" style="fill:#9CC0EE;stroke:#6B93C9;stroke-width:.8"/>');
  [["① ホールピペットで酸をはかり取る",12],["② 指示薬を加える",26],["③ ビュレットから塩基を滴下",32],["④ 色が変わった点が中和点",44]].forEach(function(s,i){var y=58+i*62;o+=cardR(430,y,340,50,s[1]-.4)+tt(448,y+31,s[0],s[1],15,"hv","start");});
  return o;}},
/* 11 まとめ */
{d:56,caps:[[0,"第15回のまとめです。"],[4,"中和は、酸の H⁺ と塩基の OH⁻ が打ち消し合って、水ができる反応です。"],[14,"できる塩は、H や OH が残っているかで、酸性塩、正塩、塩基性塩に分けます。水溶液の性質は、酸と塩基の強さで決まります。"],[26,"完全に中和したとき、H⁺ の物質量と OH⁻ の物質量は等しくなります。水溶液なら、価数 × モル濃度 × 体積 で求めます。"],[40,"中和滴定では、指示薬の変色域が、滴定曲線の垂直な部分に重なっていることが条件です。食酢の滴定は、補15の特番で、器具の使い方から酸度の計算まで、くわしく見ます。"]],
 svg:function(){var R=[["中和","H⁺ + OH⁻ → H₂O  ・  酸 + 塩基 → 塩 + 水",4],["塩","正塩・酸性塩・塩基性塩  ・  液性は酸と塩基の強さ",14],["量的関係","H⁺ の物質量 = OH⁻ の物質量  (価数 × 濃度 × 体積)",26],["中和滴定","変色域が、滴定曲線の垂直な部分に重なる指示薬を使う",40]],o="";
  R.forEach(function(r,i){var y=48+i*60;o+=cardR(30,y,740,52,r[2])+tt(50,y+34,r[0],r[2]+.2,19,"nm","start")+tt(190,y+33,r[1],r[2]+.5,14,"cl","start");});
  o+=pill13(150,292,500,"食酢の中和滴定 → 補15(特番)で くわしく",46,14,OR13);
  return o;}}
];
/* ===== 実験器具(精巧版)共通パーツ: ビュレット・コニカルビーカー・ホールピペット・スタンド =====
   使い方: defs15() をSVG先頭に1回入れる。各関数は G(t,…) でフェードインする文字列を返す。 */
function defs15(){return '<defs><linearGradient id="gl15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#DCE8F2" stop-opacity=".72"/><stop offset=".7" stop-color="#F1F6FB" stop-opacity=".62"/><stop offset="1" stop-color="#BFD0E0" stop-opacity=".85"/></linearGradient><linearGradient id="lq15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#D2E4F8"/><stop offset=".5" stop-color="#A5C6F0"/><stop offset="1" stop-color="#86AEE2"/></linearGradient><linearGradient id="lr15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F8DAD6"/><stop offset=".5" stop-color="#F0B3AE"/><stop offset="1" stop-color="#E69A94"/></linearGradient><linearGradient id="pk15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F9D2E0"/><stop offset=".5" stop-color="#F0A3BE"/><stop offset="1" stop-color="#E7819F"/></linearGradient><linearGradient id="vg15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F6E2AE"/><stop offset=".5" stop-color="#EBC468"/><stop offset="1" stop-color="#DDAE4C"/></linearGradient><linearGradient id="va15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#FCF3D8"/><stop offset=".5" stop-color="#F6E5B0"/><stop offset="1" stop-color="#EDD58E"/></linearGradient><linearGradient id="mt15" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E9EEF1"/><stop offset="1" stop-color="#9AA7AF"/></linearGradient></defs>';}
var GS15='#6F7F89';
/* ビュレット x:中心, y0:上端, len:管の長さ, fill:液面までの深さ */
function burette15(x,y0,len,fill,t,an){var o='',i,y,lq;
  o+='<path d="M'+(x-24)+' '+(y0-16)+' L'+(x-11)+' '+y0+' L'+(x+11)+' '+y0+' L'+(x+24)+' '+(y0-16)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.5"/>';
  o+='<rect x="'+(x-11)+'" y="'+y0+'" width="22" height="'+len+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.6"/>';
  lq='<rect x="'+(x-9.4)+'" y="'+(y0+fill)+'" width="18.8" height="'+(len-fill)+'" style="fill:url(#lq15)"/><ellipse cx="'+x+'" cy="'+(y0+fill)+'" rx="9.4" ry="2.2" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/>';
  if(an)an.slice().reverse().forEach(function(a){lq=lvl(lq,a[0],a[1],1,a[2]);});/* an=[[開始s,長さs,倍率],…] 液面が下がる */
  o+=lq;
  for(i=0;i<=Math.floor((len-20)/8);i++){y=y0+12+i*8;o+='<path d="M'+(x-11)+' '+y+' H'+(x-(i%5===0?3:7))+'" style="stroke:#4B575F;stroke-width:'+(i%5===0?1.3:.8)+'"/>';if(i%5===0)o+='<text x="'+(x-14)+'" y="'+(y+2.6)+'" text-anchor="end" style="font:600 7.5px var(--sans);fill:#4B575F">'+(i*2)+'</text>';}
  o+='<rect x="'+(x+6.2)+'" y="'+(y0+4)+'" width="2.4" height="'+(len-8)+'" rx="1.2" style="fill:#fff;opacity:.7"/>';
  y=y0+len;
  o+='<rect x="'+(x-9)+'" y="'+y+'" width="18" height="11" rx="2" style="fill:url(#mt15);stroke:#55616A;stroke-width:1.2"/>';
  o+='<rect x="'+(x+9)+'" y="'+(y+3)+'" width="28" height="5" rx="2.5" style="fill:#3E4A52"/><circle cx="'+(x+39)+'" cy="'+(y+5.5)+'" r="4.6" style="fill:#2F3A41"/>';
  o+='<path d="M'+(x-6.5)+' '+(y+11)+' L'+(x-2.4)+' '+(y+44)+' L'+(x+2.4)+' '+(y+44)+' L'+(x+6.5)+' '+(y+11)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.3"/><path d="M'+(x-1.6)+' '+(y+12)+' V'+(y+42)+'" style="stroke:#A5C6F0;stroke-width:2.4"/>';
  return G(t,o);}
/* コニカルビーカー x:中心, y:口の上端, w:底の幅, f:液の深さ(0〜1), liq:液のグラデーションID */
function conical15(x,y,w,f,liq,t){var hb=Math.round(w*.62),yb=y+30+hb,hw=function(yy){return 15+(w/2-15)*(yy-(y+30))/hb;},yl=yb-f*hb,o='',i;
  o+='<ellipse cx="'+x+'" cy="'+(yb+3)+'" rx="'+(w/2+6)+'" ry="4.5" style="fill:#000;opacity:.10"/>';
  o+='<path d="M'+(x-15)+' '+y+' V'+(y+30)+' L'+(x-w/2+5)+' '+(yb-4)+' Q'+(x-w/2)+' '+yb+' '+(x-w/2+9)+' '+yb+' H'+(x+w/2-9)+' Q'+(x+w/2)+' '+yb+' '+(x+w/2-5)+' '+(yb-4)+' L'+(x+15)+' '+(y+30)+' V'+y+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.7"/>';
  o+='<path d="M'+(x-hw(yl))+' '+yl+' H'+(x+hw(yl))+' L'+(x+w/2-5)+' '+(yb-4)+' Q'+(x+w/2)+' '+yb+' '+(x+w/2-9)+' '+yb+' H'+(x-w/2+9)+' Q'+(x-w/2)+' '+yb+' '+(x-w/2+5)+' '+(yb-4)+' Z" style="fill:url(#'+liq+');opacity:.92"/><ellipse cx="'+x+'" cy="'+yl+'" rx="'+hw(yl)+'" ry="3.2" style="fill:#fff;opacity:.35;stroke:#fff;stroke-width:.6"/>';
  o+='<ellipse cx="'+x+'" cy="'+y+'" rx="17" ry="3.6" style="fill:#fff;opacity:.6;stroke:'+GS15+';stroke-width:1.5"/>';
  for(i=1;i<=3;i++){var yy=yb-i*hb*.24;o+='<path d="M'+(x-hw(yy)+1)+' '+yy+' h'+(i===2?12:8)+'" style="stroke:#4B575F;stroke-width:1.1"/>';}
  o+='<path d="M'+(x-hw(y+40))+' '+(y+38)+' L'+(x-w/2+12)+' '+(yb-14)+'" style="fill:none;stroke:#fff;stroke-width:3;opacity:.7;stroke-linecap:round"/>';
  return G(t,o);}
/* ホールピペット x:中心, y:上端 (全長 約176) */
function pipette15(x,y,t,liq){var o='';liq=liq||'lr15';
  o+='<rect x="'+(x-4.2)+'" y="'+y+'" width="8.4" height="58" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/>';
  o+='<ellipse cx="'+x+'" cy="'+(y+84)+'" rx="16" ry="26" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.5"/>';
  o+='<rect x="'+(x-4.2)+'" y="'+(y+108)+'" width="8.4" height="46" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/>';
  o+='<path d="M'+(x-4.2)+' '+(y+154)+' L'+(x-1.6)+' '+(y+176)+' L'+(x+1.6)+' '+(y+176)+' L'+(x+4.2)+' '+(y+154)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.2"/>';
  o+='<ellipse cx="'+x+'" cy="'+(y+88)+'" rx="14" ry="21" style="fill:url(#'+liq+');opacity:.95"/><rect x="'+(x-3)+'" y="'+(y+108)+'" width="6" height="48" style="fill:url(#'+liq+')"/><rect x="'+(x-3)+'" y="'+(y+38)+'" width="6" height="22" style="fill:url(#'+liq+')"/>';
  o+='<path d="M'+(x-5.6)+' '+(y+38)+' H'+(x+5.6)+'" style="stroke:#2F3A41;stroke-width:1.8"/>';
  o+='<path d="M'+(x-9)+' '+(y+72)+' q-2 12 3 22" style="fill:none;stroke:#fff;stroke-width:3;opacity:.75;stroke-linecap:round"/>';
  return G(t,o);}
/* スタンド: 台座(x0〜x1,y)・支柱(xr)・ビュレットばさみ(xb:ビュレット中心, yc:はさむ高さ) */
function stand15(x0,x1,y,xr,xb,yc,t){var o='';
  o+='<rect x="'+x0+'" y="'+y+'" width="'+(x1-x0)+'" height="10" rx="3" style="fill:#46535B"/><rect x="'+(x0+30)+'" y="'+(y-3)+'" width="'+(x1-x0-130)+'" height="3" style="fill:#fff;stroke:#C9D2D8;stroke-width:.8"/>';
  o+='<rect x="'+(xr-4)+'" y="'+(yc-60)+'" width="8" height="'+(y-yc+60)+'" rx="2" style="fill:url(#mt15);stroke:#55616A;stroke-width:1"/>';
  o+='<rect x="'+(xb+10)+'" y="'+(yc-3)+'" width="'+(xr-xb-10)+'" height="6" rx="2" style="fill:#7B8890;stroke:#55616A;stroke-width:1"/>';
  o+='<rect x="'+(xb-17)+'" y="'+(yc-9)+'" width="34" height="18" rx="5" style="fill:#5B6770;stroke:#3E4A52;stroke-width:1.2"/><rect x="'+(xb-12)+'" y="'+(yc-6)+'" width="24" height="12" rx="3" style="fill:#7B8890;opacity:.6"/>';
  o+='<rect x="'+(xr-8)+'" y="'+(yc-7)+'" width="16" height="14" rx="3" style="fill:#3E4A52"/><circle cx="'+(xr+13)+'" cy="'+yc+'" r="4" style="fill:#2F3A41"/>';
  return G(t,o);}

/* ===== メスフラスコ(100 mL) x:中心, y:口の上端 (全高 約144) ===== 標線は y+30、球部は y+64〜y+144 */
function msk15(x,y,t,stp){var o='',cy=y+104;
  o+='<ellipse cx="'+x+'" cy="'+(y+147)+'" rx="50" ry="4.5" style="fill:#000;opacity:.10"/>';
  o+='<path d="M'+(x-6)+' '+y+' V'+(y+64.4)+' A44 40 0 1 0 '+(x+6)+' '+(y+64.4)+' V'+y+' Z" style="fill:url(#gl15);stroke:none"/>';
  o+='<path d="M'+(x-6)+' '+y+' V'+(y+64.4)+' A44 40 0 1 0 '+(x+6)+' '+(y+64.4)+' V'+y+'" style="fill:none;stroke:'+GS15+';stroke-width:1.7"/>';
  o+='<ellipse cx="'+x+'" cy="'+y+'" rx="8" ry="2.2" style="fill:#fff;opacity:.6;stroke:'+GS15+';stroke-width:1.4"/>';
  o+='<ellipse cx="'+x+'" cy="'+(y+30)+'" rx="6.2" ry="1.7" style="fill:none;stroke:#C0392B;stroke-width:1.7"/>';
  o+='<text x="'+x+'" y="'+(cy+4)+'" text-anchor="middle" style="font:700 10px var(--sans);fill:#55616A">100 mL</text>';
  o+='<path d="M'+(x-28)+' '+(cy-18)+' q-8 14 -3 32" style="fill:none;stroke:#fff;stroke-width:3.4;opacity:.75;stroke-linecap:round"/>';
  if(stp)o+='<path d="M'+(x-6)+' '+(y-1)+' L'+(x-9)+' '+(y-15)+' H'+(x+9)+' L'+(x+6)+' '+(y-1)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/><rect x="'+(x-11)+'" y="'+(y-21)+'" width="22" height="7" rx="3" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/>';
  return G(t,o);}
/* メスフラスコの中の液 k:クリップID(重ならない文字列), f0→f1:液面の高さ(0〜1, 1=口まで; 標線は0.806), dur>0 なら f0→f1 へ上昇 */
function mskl15(x,y,k,f0,f1,t,dur,liq){var c='<clipPath id="'+k+'"><rect x="'+(x-6)+'" y="'+y+'" width="12" height="70"/><ellipse cx="'+x+'" cy="'+(y+104)+'" rx="44" ry="40"/></clipPath>',r;
  if(dur&&f0!==f1)r=lvl('<rect x="'+(x-46)+'" y="'+y+'" width="92" height="144" style="fill:url(#'+liq+');opacity:.92"/>',t,dur,f0,f1);
  else r='<rect x="'+(x-46)+'" y="'+(y+144-f1*144)+'" width="92" height="'+(f1*144)+'" style="fill:url(#'+liq+');opacity:.92"/>';
  return G(t,c+'<g clip-path="url(#'+k+')">'+r+'</g>');}
/* 溶質粒子(🟠)の点 pts=[[x,y],…] */
function sdots15(pts,t,r){return G(t,pts.map(function(p,i){return '<g class="jit" style="--d:0s;--mx:'+((i%2?1:-1)*(2+i%3))+'px;--my:'+((i%3?1:-1)*(2+(i+1)%3))+'px;--dur:'+(.45+((i*37)%5)/10)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(r||3.2)+'" style="fill:'+OR13+';stroke:#fff;stroke-width:.7"/></g>';}).join(''));}
/* スポイト(こまごめピペット) x:中心, y:先端の下端 → 上に伸びる */
function dropper15(x,y,t){var o='';
  o+='<path d="M'+(x-1.4)+' '+y+' L'+(x-3.4)+' '+(y-26)+' V'+(y-64)+' H'+(x+3.4)+' V'+(y-26)+' L'+(x+1.4)+' '+y+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.3"/>';
  o+='<path d="M'+(x-6)+' '+(y-64)+' H'+(x+6)+' V'+(y-70)+' Q'+(x+10)+' '+(y-92)+' '+x+' '+(y-100)+' Q'+(x-10)+' '+(y-92)+' '+(x-6)+' '+(y-70)+' Z" style="fill:#B5483C;stroke:#7E2E26;stroke-width:1.3"/>';
  return G(t,o);}
/* ビーカー x:左端, y:上端, w, h, f:液の深さ(0〜1), liq */
function beaker15(x,y,w,h,f,liq,t){var yl=y+h*(1-f),o='';
  o+='<ellipse cx="'+(x+w/2)+'" cy="'+(y+h+3)+'" rx="'+(w/2+6)+'" ry="4" style="fill:#000;opacity:.10"/>';
  o+='<path d="M'+x+' '+yl+' H'+(x+w)+' V'+(y+h-5)+' Q'+(x+w)+' '+(y+h)+' '+(x+w-6)+' '+(y+h)+' H'+(x+6)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-5)+' Z" style="fill:url(#'+liq+');opacity:.92"/>';
  o+='<path d="M'+(x-3)+' '+y+' H'+x+' V'+(y+h-5)+' Q'+x+' '+(y+h)+' '+(x+6)+' '+(y+h)+' H'+(x+w-6)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-5)+' V'+y+' H'+(x+w+3)+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.7"/>';
  o+='<path d="M'+(x+7)+' '+(y+8)+' V'+(y+h-14)+'" style="stroke:#fff;stroke-width:3;opacity:.7;stroke-linecap:round"/>';
  return G(t,o);}
/* ========== 第15回 追加: 塩の分類 / 滴定曲線 / 指示薬 ========== */
/* 滴定曲線の pH(電荷収支を二分法で解く) k: "sa"強酸+NaOH, "wa"酢酸+NaOH, "wb"NH3+HCl  (0.10 mol/L 20 mL を 0.10 mol/L で滴定) */
function ph15(k,V){var V0=20,n=V0+V,Ca=.1*V0/n,Cn=.1*V/n,Ka=2.8e-5,Kb=5.6e-10,lo=-1,hi=15,m,h,oh,g,i;
  for(i=0;i<70;i++){m=(lo+hi)/2;h=Math.pow(10,-m);oh=Math.pow(10,m-14);
    if(k==="sa")g=Cn+h-oh-Ca;else if(k==="wa")g=Cn+h-oh-Ca*Ka/(Ka+h);else g=Ca*h/(h+Kb)+h-oh-Cn;
    if(g>0)lo=m;else hi=m;}
  return (lo+hi)/2;}
function pth15(k,v0,v1,n,X,Y,mv){var a=[],i,v;for(i=0;i<=n;i++){v=v0+(v1-v0)*i/n;a.push(X(v).toFixed(1)+" "+Y(ph15(k,v)).toFixed(1));}return (mv===false?"L":"M")+a.join(" L");}
function dr15(d,t,dur,col,w){return '<path class="draw" pathLength="1" d="'+d+'" style="--d:'+t+'s;--dur:'+dur+'s;fill:none;stroke:'+col+';stroke-width:'+(w||3.4)+';stroke-linecap:round;stroke-linejoin:round"/>';}
var PP15="#B03060",MO15="#B26A00";
/* 塩の分類(組成)と水溶液の性質 */
L15.splice(3,0,
{d:64,caps:[[0,"塩は、酸の H や、塩基の OH が残っているかどうかで、3つに分類されます。"],[10,"硫酸 H₂SO₄ に、水酸化ナトリウム NaOH を少しだけ加えると、H が1個残った NaHSO₄ ができます。このように、酸の H が残っている塩を、酸性塩といいます。"],[28,"さらに NaOH を加えると、H がすべてなくなった Na₂SO₄ ができます。酸の H も、塩基の OH も、残っていない塩を、正塩といいます。"],[42,"また、水酸化マグネシウム Mg(OH)₂ に、塩酸を少しだけ加えると、OH が残った MgCl(OH) ができます。塩基の OH が残っている塩を、塩基性塩といいます。"],[56,"塩の分類は、H や OH が残っているかどうかで決まります。"]],
 svg:function(){var o="",R=[
  [[["H₂SO₄",INK13,10.5],["+","var(--muted)",10.8],["NaOH",INK13,11.1],["→","var(--muted)",12],["Na",INK13,12.6,1],["H",RD13,12.6,1],["SO₄",INK13,12.6],["+","var(--muted)",13],["H₂O",INK13,13.4]],"酸性塩","酸の H が残る",RD13,10],
  [[["NaHSO₄",INK13,28.5],["+","var(--muted)",28.8],["NaOH",INK13,29.1],["→","var(--muted)",30],["Na₂SO₄",INK13,30.6],["+","var(--muted)",31],["H₂O",INK13,31.4]],"正塩","H も OH も残らない",TL13,28],
  [[["Mg(OH)₂",INK13,42.5],["+","var(--muted)",42.8],["HCl",INK13,43.1],["→","var(--muted)",44],["Mg",INK13,44.6,1],["Cl",INK13,44.6,1],["(OH)",BL13,44.6],["+","var(--muted)",45],["H₂O",INK13,45.4]],"塩基性塩","塩基の OH が残る",BL13,42]];
  R.forEach(function(r,i){var y=88+i*76,t=r[4];
    o+=cardR(20,y-34,760,62,t-.4)+eq13(r[0],20,290,y,12);
    o+=G(t+1,'<rect x="566" y="'+(y-26)+'" width="196" height="46" rx="23" style="fill:'+r[3]+';opacity:.16"/>')+tc12(664,y-2,r[1],t+1.2,19,r[3])+tt(664,y+15,r[2],t+1.5,12,"cl");});
  o+=pill13(150,296,500,"残っているもの(H・OH)で、塩の名前が決まる",56.5,15,OR13);
  return o;}});
L15.splice(5,0,
{d:44,caps:[[0,"ここで注意が必要です。酸性塩、正塩、塩基性塩という分類は、化学式の形による分類で、水溶液が酸性か塩基性かとは、別のことです。"],[14,"たとえば、酸性塩の NaHSO₄ の水溶液は酸性ですが、同じ酸性塩の NaHCO₃ の水溶液は、弱い塩基性を示します。"],[28,"正塩でも、NH₄Cl の水溶液は酸性、CH₃COONa の水溶液は塩基性です。水溶液の性質は、さきほどの、酸と塩基の強さで決まります。"]],
 svg:function(){var o="",R=[["NaHSO₄","酸性塩",RD13,"酸性",RD13,14.5],["NaHCO₃","酸性塩",RD13,"塩基性",BL13,21],["NH₄Cl","正塩",TL13,"酸性",RD13,28.5],["CH₃COONa","正塩",TL13,"塩基性",BL13,33.5],["NaCl","正塩",TL13,"中性",TL13,38]];
  o+=tt(130,62,"塩",.5,14,"cl")+tt(330,62,"化学式による分類",.5,14,"cl")+tt(620,62,"水溶液の性質",.5,14,"cl")+G(2,'<path d="M440 70 V272" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 5"/>')+tt(440,292,"別のこと",2.4,13,"hv");
  R.forEach(function(r,i){var y=72+i*44;o+=cardR(30,y,740,38,r[5]-.4)+tc12(130,y+27,r[0],r[5],19,INK13)+G(r[5]+.4,'<rect x="260" y="'+(y+5)+'" width="140" height="28" rx="14" style="fill:'+r[2]+'"/>')+tc12(330,y+25,r[1],r[5]+.5,15,"#fff")+G(r[5]+.8,'<rect x="540" y="'+(y+5)+'" width="160" height="28" rx="14" style="fill:'+r[4]+'"/>')+tc12(620,y+25,r[3],r[5]+1.2,15,"#fff");});
  return o;}});

/* 滴定曲線のでき方(右: 滴定装置 / 左: pH 曲線) */
(function(){
var X=function(v){return 70+v*11.33},Y=function(p){return 290-p*17},BX=565;
L15.splice(10,0,
{d:62,caps:[[0,"強酸の塩酸 20 mL に、同じ濃度の水酸化ナトリウム水溶液を加えていくとき、pH がどう変わるかを、グラフにかいていきます。"],[9,"ビュレットから塩基を加えるにつれて、グラフが右へのびます。はじめのうちは、H⁺ がたくさん残っているので、塩基を加えても、pH はあまり変わりません。"],[24,"中和点が近づくと、H⁺ が少なくなってきます。そして、中和点のすぐ手前で、わずか 0.1 mL、つまり2滴ほどで、pH が 4 から 10 ほどまで、ほぼ垂直に上がります。このとき、指示薬の色が変わります。"],[40,"中和点をこえると、OH⁻ が余るので、pH は 12 から 13 のあたりで、ほとんど変わらなくなります。"],[50,"この、ほぼ垂直な部分があるおかげで、中和点を、はっきり見つけることができるのです。"]],
 svg:function(){var o=defs15(),i;
  /* グラフ */
  o+=G(.4,'<path d="M70 52 V290 H410" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(52,294,"0",.5,12,"cl")+tt(52,Y(7)+4,"7",.5,12,"cl")+tt(48,Y(14)+4,"14",.5,12,"cl")+tt(70,44,"pH",.5,13,"hv");
  [0,10,20,30].forEach(function(v){o+=tt(X(v),306,v,.5,12,"cl");});
  o+=tt(240,322,"加えた NaOH 水溶液の体積 (mL)",.5,12,"cl");
  o+=G(36,'<rect x="'+(X(20)-6)+'" y="'+Y(10.1)+'" width="12" height="'+(Y(3.9)-Y(10.1))+'" style="fill:'+OR13+';opacity:.25"/>');
  o+=G(40,'<path d="M'+X(20)+' 56 V290" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:5 4"/>')+tc12(X(20)-4,50,"中和点",40.4,13,RD13,"end");
  o+=dr15(pth15("sa",0,19,40,X,Y),9,15,OR13)+dr15(pth15("sa",19,19.95,20,X,Y),24,4,OR13)+dr15(pth15("sa",19.95,20.05,8,X,Y),28,4,OR13)+dr15(pth15("sa",20.05,30,30,X,Y),32,8,OR13);
  o+=G(.6,ko(40,""));
  o+=tc12(96,242,"H⁺ が多く残る (pH 1〜2)",12,12,RD13,"start");
  o+=tc12(316,148,"0.1 mL (約2滴) で",36,12,INK13,"start")+tc12(316,172,"pH 4 → 10",36.4,18,OR13,"start")+tt(316,194,"ほぼ垂直!",37,14,"hv","start");
  o+=tc12(316,108,"OH⁻ が余る (pH 12〜13)",42,12,BL13,"start");
  /* 装置 */
  o+=stand15(450,775,296,742,BX,104,.6)+burette15(BX,58,112,40,.6,[[9,15,.6],[24,8,.985],[32,8,.75]]);
  o+=ko(30.8,conical15(BX,199,108,.36,"lq15",.6))+G(30.8,conical15(BX,199,108,.36,"pk15",0));
  o+=tt(612,70,"NaOH 水溶液",.8,13,"hv","start")+tc12(612,90,"0.10 mol/L",.8,12,BL13,"start");
  o+=tt(628,232,"塩酸 20 mL",.8,12,"hv","start")+tc12(628,250,"0.10 mol/L",.8,12,RD13,"start")+tt(628,268,"+ 指示薬",.8,12,"cl","start");
  o+=tc12(565,326,"うすい赤色に変わる!",31.5,13,"#B03060");
  o+=G(9,ko(40,'<g class="mv" style="--mx:0px;--my:34px;--dur:.8s;--d:9s"><circle cx="'+BX+'" cy="222" r="3" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/></g><g class="mv" style="--mx:0px;--my:34px;--dur:.8s;--d:9.4s"><circle cx="'+BX+'" cy="222" r="3" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/></g>'));
  return o;}},
/* 指示薬と垂直な部分(強酸+強塩基) */
{d:44,caps:[[0,"さきほどの滴定曲線で、ほぼ垂直な部分の pH の範囲に、色をつけてみました。およそ pH 4 から 10 です。"],[12,"指示薬には、色が変わる pH の範囲、変色域があります。フェノールフタレインの変色域は 8.0 から 9.8 で、垂直な部分に重なっています。"],[24,"メチルオレンジの変色域は 3.1 から 4.4 で、これも垂直な部分に重なっています。"],[34,"このように、変色域が垂直な部分に重なる指示薬なら、1滴加えるだけで色が変わるので、中和点をはっきり見つけられます。"]],
 svg:function(){var o="";
  o+=G(.4,'<path d="M70 52 V290 H410" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(52,294,"0",.5,12,"cl")+tt(52,Y(7)+4,"7",.5,12,"cl")+tt(48,Y(14)+4,"14",.5,12,"cl")+tt(70,44,"pH",.5,13,"hv");
  [0,10,20,30].forEach(function(v){o+=tt(X(v),306,v,.5,12,"cl");});o+=tt(240,322,"加えた NaOH 水溶液の体積 (mL)",.5,12,"cl");
  o+=G(3,'<rect x="70" y="'+Y(10.1)+'" width="340" height="'+(Y(3.9)-Y(10.1))+'" style="fill:#8A98A2;opacity:.16"/>')+tc12(78,Y(7)+4,"垂直な部分の pH の範囲",3.4,11,"var(--muted)","start");
  o+=G(1,'<path d="'+pth15("sa",0,30,120,X,Y)+'" style="fill:none;stroke:'+OR13+';stroke-width:3.4;stroke-linecap:round"/>');
  o+=G(12,'<rect x="70" y="'+Y(9.8)+'" width="340" height="'+(Y(8)-Y(9.8))+'" style="fill:#F4A6B8;opacity:.6"/>')+tc12(404,Y(8.9)+4,"フェノールフタレイン",12.4,11,PP15,"end");
  o+=G(24,'<rect x="70" y="'+Y(4.4)+'" width="340" height="'+(Y(3.1)-Y(4.4))+'" style="fill:#F6C26B;opacity:.65"/>')+tc12(150,Y(3.75)+4,"メチルオレンジ",24.4,11,MO15,"start");
  [["フェノールフタレイン","8.0 〜 9.8","垂直な部分と重なる",PP15,12.5,"○"],["メチルオレンジ","3.1 〜 4.4","垂直な部分と重なる",MO15,24.5,"○"]].forEach(function(r,i){var y=62+i*86;o+=cardR(444,y,330,74,r[4]-.4)+tt(462,y+26,r[0],r[4],15,"hv","start")+tc12(462,y+50,"変色域 "+r[1],r[4]+.3,13,r[3],"start")+tt(462,y+68,r[2],r[4]+.6,12,"cl","start")+tc12(742,y+52,r[5],r[4]+.8,36,TL13);});
  o+=pill13(444,240,330,"変色域が垂直な部分に重なる指示薬を使う",34,13,OR13);
  return o;}},
/* 指示薬の使い分け(弱酸+強塩基 / 強酸+弱塩基) */
{d:64,caps:[[0,"弱酸の酢酸に強塩基の水酸化ナトリウムを加えると、滴定曲線はこのようになります。中和点は塩基性側にあり、垂直な部分は、pH 7 から 10 のあたりです。"],[14,"フェノールフタレインの変色域 8.0 から 9.8 は、垂直な部分と重なるので、1滴で色が変わります。使えます。"],[26,"メチルオレンジの変色域 3.1 から 4.4 は、曲線のゆるやかな部分にあるので、色がじわじわ変わり、中和点がわかりません。使えません。"],[36,"次に、強酸の塩酸に、弱塩基のアンモニアを反対に加える場合です。中和点は酸性側にあり、垂直な部分は、pH 4 から 7 のあたりです。"],[46,"メチルオレンジの変色域は、垂直な部分に重なるので、使えます。"],[54,"フェノールフタレインは、ゆるやかな部分にあるので、使えません。"]],
 svg:function(){var o="",P=[{x0:44,k:"wa",ti:"弱酸 + 強塩基",su:"CH₃COOH + NaOH",t0:1,tc:2,ts:8,tp:14,pp:"○",tm:26,mm:"×",ex:["メチルオレンジは、ゆるやかな部分で","色がじわじわ変わる → 中和点がわからない"],te:26.5,xl:"加えた NaOH 水溶液の体積"},
   {x0:436,k:"wb",ti:"強酸 + 弱塩基",su:"HCl + NH₃",t0:36,tc:37,ts:40,tp:54,pp:"×",tm:46,mm:"○",ex:["フェノールフタレインは、ゆるやかな部分で","色がじわじわ変わる → 中和点がわからない"],te:54.5,xl:"加えた塩酸の体積"}];
  P.forEach(function(p,j){var x0=p.x0,Xp=function(v){return x0+v*(320/30)},Yp=function(q){return 262-q*13.4},lo=ph15(p.k,19.95),hi=ph15(p.k,20.05),a=Math.min(lo,hi),b=Math.max(lo,hi);
    o+=tt(x0+180,56,p.ti,p.t0,16,"hv")+tc12(x0+180,76,p.su,p.t0+.2,13,"var(--muted)");
    o+=G(p.t0,'<path d="M'+x0+' 84 V262 H'+(x0+330)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tt(x0-14,266,"0",p.t0,11,"cl")+tt(x0-14,Yp(7)+4,"7",p.t0,11,"cl")+tt(x0-16,Yp(14)+4,"14",p.t0,11,"cl")+tt(x0,80,"pH",p.t0,12,"hv","start")+tt(x0+165,278,p.xl+" (mL)",p.t0,11,"cl");
    o+=G(p.ts,'<rect x="'+x0+'" y="'+Yp(b)+'" width="330" height="'+(Yp(a)-Yp(b))+'" style="fill:#8A98A2;opacity:.18"/>')+tc12(x0+6,Yp(b)+13,"垂直な部分",p.ts+.3,10.5,"var(--muted)","start");
    o+=dr15(pth15(p.k,0,19,34,Xp,Yp)+" "+pth15(p.k,19,19.95,10,Xp,Yp)+" "+pth15(p.k,19.95,20.05,6,Xp,Yp)+" "+pth15(p.k,20.05,30,24,Xp,Yp),p.tc,5,OR13,3.2);
    o+=G(p.tp,'<rect x="'+x0+'" y="'+Yp(9.8)+'" width="330" height="'+(Yp(8)-Yp(9.8))+'" style="fill:#F4A6B8;opacity:.6"/>')+tc12(x0+326,Yp(8.9)+4,"フェノールフタレイン "+p.pp+(p.pp==="○"?" 使える":" 使えない"),p.tp+.4,11,p.pp==="○"?TL13:RD13,"end");
    o+=G(p.tm,'<rect x="'+x0+'" y="'+Yp(4.4)+'" width="330" height="'+(Yp(3.1)-Yp(4.4))+'" style="fill:#F6C26B;opacity:.65"/>')+tc12(x0+326,Yp(3.75)+4,"メチルオレンジ "+p.mm+(p.mm==="○"?" 使える":" 使えない"),p.tm+.4,11,p.mm==="○"?TL13:RD13,"end");
    o+=tt(x0+165,298,p.ex[0],p.te,11.5,"cl")+tt(x0+165,314,p.ex[1],p.te+.3,11.5,"cl");});
  return o;}});
})();

addHd2(L15,1,[[0,999,"中和反応"]]);
addHd2(L15,2,[[0,999,"H⁺ と OH⁻ の打ち消し合い"]]);
addHd2(L15,3,[[0,999,"塩の分類"]]);
addHd2(L15,4,[[0,999,"塩の水溶液の性質"]]);
addHd2(L15,5,[[0,999,"塩の分類と水溶液の性質"]]);
addHd2(L15,6,[[0,999,"中和の量的関係"]]);
addHd2(L15,7,[[0,999,"中和の計算 例1"]]);
addHd2(L15,8,[[0,999,"固体・気体との中和"]]);
addHd2(L15,9,[[0,999,"中和滴定の操作"]]);
addHd2(L15,10,[[0,999,"滴定曲線"]]);
addHd2(L15,11,[[0,999,"指示薬の条件"]]);
addHd2(L15,12,[[0,999,"指示薬の使い分け"]]);
askAdd(L15,ask({ans:"pH 1",q:"0.20 mol/L の塩酸 20 mL に、0.10 mol/L の水酸化ナトリウム水溶液 10 mL を加えました。|混ぜた水溶液の pH はいくつでしょうか。",cap:"0.20 mol/L の塩酸 20 mL に、0.10 mol/L の水酸化ナトリウム水溶液 10 mL を加えました。混ぜた水溶液の pH はいくつでしょうか。どちらがどれだけ余るかを考えてみましょう。",
 ac:"答えは pH 1 です。H⁺ は 0.20 × 20 = 4.0 mmol、OH⁻ は 0.10 × 10 = 1.0 mmol なので、H⁺ が 3.0 mmol 余ります。全体の体積は 30 mL なので、[H⁺] = "+FR("3.0 mmol","30 mL")+" = 0.10 mol/L、pH は1です。",
 figQ:function(r){var o="";o+=cardR(30,126,220,60,.8)+tt(140,152,"塩酸 0.20 mol/L",1,14,"hv")+tc12(140,176,"20 mL",1.2,15,RD13)+tc12(270,164,"+",1.4,26,"var(--muted)")+cardR(290,126,220,60,1.6)+tt(400,152,"NaOH 0.10 mol/L",1.8,14,"hv")+tc12(400,176,"10 mL",2,15,BL13)+a10(400,194,400,222,2.4,OR13,3)+tt(400,256,"pH = ?",2.6,22,"hv");return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,150,"H⁺: 0.20 × 20 = 4.0 mmol ・ OH⁻: 0.10 × 10 = 1.0 mmol",r,16,INK13,"start")+tc12(40,190,"余る H⁺ = 4.0 − 1.0 = 3.0 mmol",r+3,16,RD13,"start")+fe12(40,240,"[H⁺] =","3.0","30",r+6,20,INK13)+tc12(190,248,"= 0.10 mol/L",r+6.4,18,OR13,"start")+tt(40,290,"→ pH = 1",r+9,20,"hv","start");return o;}}),13);
/* ========== 第15回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[15]=[
{t:"挑戦1 過不足のある中和と pH(塩基が余る場合)",
 q:"0.10 mol/L の塩酸 20 mL に、0.10 mol/L の水酸化バリウム Ba(OH)<sub>2</sub> 水溶液 20 mL を加えた。混合した水溶液の pH を、小数第2位まで求めよ。ただし、水のイオン積は <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> (mol/L)<sup>2</sup>、log<sub>10</sub>2 = 0.30 とし、混合後の体積は 40 mL とする。",
 hints:["H<sup>+</sup> の物質量と OH<sup>−</sup> の物質量を、それぞれ「価数 × モル濃度 × 体積」で求めて、どちらが余るかを考える。","Ba(OH)<sub>2</sub> は 2 価の塩基である。","余った OH<sup>−</sup> を、混合後の体積 40 mL でわって [OH<sup>−</sup>] を出し、<i>K</i><sub>w</sub> から [H<sup>+</sup>] を求めて、pH を計算する。"],
 ans:"pH = 12.70",
 sol:["① H<sup>+</sup> の物質量: 1 × 0.10 × 20 = 2.0 mmol","② OH<sup>−</sup> の物質量: 2 × 0.10 × 20 = 4.0 mmol","③ OH<sup>−</sup> のほうが多いので、<b>OH<sup>−</sup> が 2.0 mmol 余る</b>。(酸が余る場合と違い、H<sup>+</sup> ではなく OH<sup>−</sup> から濃度を求める)","④ [OH<sup>−</sup>] = "+FR("2.0 mmol","40 mL")+" = 5.0 × 10<sup>−2</sup> mol/L","⑤ [H<sup>+</sup>] = "+FR("<i>K</i><sub>w</sub>","[OH<sup>−</sup>]")+" = "+FR("1.0 × 10<sup>−14</sup>","5.0 × 10<sup>−2</sup>")+" = 2.0 × 10<sup>−13</sup> mol/L","⑥ pH = −log<sub>10</sub>(2.0 × 10<sup>−13</sup>) = 13 − log<sub>10</sub>2 = 13 − 0.30 = <b>12.70</b>","(別解) pOH = −log<sub>10</sub>(5.0 × 10<sup>−2</sup>) = 2 − log<sub>10</sub>5 = 2 − (1 − 0.30) = 1.30 より、pH = 14 − 1.30 = 12.70"]},
{t:"挑戦2 アンモニアの逆滴定",
 q:"大気中のアンモニア NH<sub>3</sub> を調べるため、0.050 mol/L の硫酸 100 mL に、アンモニアをふくむ気体を通して、アンモニアをすべて吸収させた。この水溶液を、0.10 mol/L の水酸化ナトリウム水溶液で滴定したところ、中和までに 50 mL を要した。",
 sub:["吸収されたアンモニアの物質量を求めよ。","吸収されたアンモニアの体積は、標準状態で何 mL か。(標準状態のモル体積は 22.4 L/mol)","この滴定に用いる指示薬は、フェノールフタレインとメチルオレンジのどちらがよいか。理由とともに答えよ。"],
 hints:["酸が出す H<sup>+</sup> の物質量 = 塩基が受けとる(出す)分の合計、と考える。塩基は、NH<sub>3</sub> と NaOH の2つ。","硫酸は 2 価の酸、NH<sub>3</sub> は 1 価の塩基としてはたらく。","(3) 終点でできている塩の水溶液の性質を考える。"],
 ans:"(1) 5.0 × 10<sup>−3</sup> mol　(2) 112 mL　(3) メチルオレンジ",
 sol:["<b>(1)</b> 硫酸の H<sup>+</sup>: 2 × 0.050 × 100 = 10 mmol","NaOH の OH<sup>−</sup>: 1 × 0.10 × 50 = 5.0 mmol","H<sup>+</sup> の物質量 = (NH<sub>3</sub> の物質量) + (NaOH の OH<sup>−</sup> の物質量) だから、","10 = <i>n</i> + 5.0　より　<i>n</i> = 5.0 mmol = <b>5.0 × 10<sup>−3</sup> mol</b>","<b>(2)</b> 5.0 × 10<sup>−3</sup> mol × 22.4 L/mol = 0.112 L = <b>112 mL</b>","<b>(3)</b> 終点では、(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> と Na<sub>2</sub>SO<sub>4</sub> の水溶液になっている。NH<sub>4</sub><sup>+</sup> が加水分解して、中和点は<b>酸性側</b>にあるので、変色域が酸性側にある<b>メチルオレンジ</b>を用いる。(フェノールフタレインだと、NH<sub>4</sub><sup>+</sup> の分まで NaOH を加えてしまい、誤差が出る)"]}
];
/* ========== 補15-3 二段階中和 / 逆滴定(部品) ========== */
function fl15(cx,top,w,liq,t,liqTop){var hw=function(y){return 15+(w/2-15)*((y-(top+30))/80);},ly=liqTop||top+66,P='M'+(cx-15)+' '+top+' L'+(cx-15)+' '+(top+30)+' L'+(cx-w/2)+' '+(top+110)+' L'+(cx+w/2)+' '+(top+110)+' L'+(cx+15)+' '+(top+30)+' L'+(cx+15)+' '+top;
  return G(t,'<path d="'+P+' Z" style="fill:#fff"/><path d="M'+(cx-hw(ly))+' '+ly+' L'+(cx-w/2)+' '+(top+110)+' L'+(cx+w/2)+' '+(top+110)+' L'+(cx+hw(ly))+' '+ly+' Z" style="fill:'+liq+';opacity:.9"/><path d="'+P+'" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/>');}
var L15D=[
/* 二段階中和 */
{d:68,caps:[[0,"炭酸ナトリウム Na₂CO₃ を、塩酸で滴定すると、中和が、2段階で起こります。"],[9,"まず、Na₂CO₃ + HCl → NaHCO₃ + NaCl で、炭酸水素ナトリウム NaHCO₃ ができます。この第1中和点は、約 pH 8 で、フェノールフタレインの色が、赤から無色に変わります。"],[28,"さらに塩酸を加えると、NaHCO₃ + HCl → NaCl + H₂O + CO₂ と進みます。第2中和点は、約 pH 4 で、メチルオレンジの色が、黄から赤に変わります。"],[46,"第1段階と第2段階で使う塩酸の量は、同じです。"],[53,"NaOH と Na₂CO₃ の混合水溶液では、第1中和点までに、NaOH と、Na₂CO₃ の第1段階の分が使われ、そのあとの第2段階の分は、Na₂CO₃ だけです。"]],
 svg:function(){var o="",Y=function(p){return 290-p*16;};
  o+=G(1,'<path d="M60 56 V290 H430" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tc12(40,66,"pH",1.2,14,"var(--muted)")+tc12(410,314,"加えた塩酸の体積",1.2,12.5,"var(--muted)");
  [4,8,12].forEach(function(p){o+=G(1.4,'<path d="M56 '+Y(p)+' H64" style="stroke:var(--ink);stroke-width:1.6"/>')+tc12(46,Y(p)+5,String(p),1.4,12,"var(--muted)","end");});
  o+=dr15('M60 104 C90 110 110 118 128 125 C150 134 170 142 182 150 C188 156 192 164 198 172 C230 186 270 192 295 196 C305 200 312 212 320 224 C330 236 350 246 420 256',3,34,OR13,3.6);
  o+=G(14,'<path d="M190 60 V290 M322 60 V290" style="stroke:var(--line);stroke-width:1.4;stroke-dasharray:4 3"/><circle cx="190" cy="'+Y(8.3)+'" r="6" style="fill:'+PP15+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(190,52,"V₁",14.2,15,PP15)+tc12(190,310,"第1中和点",14.4,12,PP15);
  o+=G(32,'<circle cx="322" cy="'+Y(4)+'" r="6" style="fill:'+MO15+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(322,52,"V₂",32.2,15,MO15)+tc12(322,310,"第2中和点",32.4,12,MO15);
  o+=G(48,'<path d="M60 74 H190" style="stroke:'+PP15+';stroke-width:3"/><path d="M190 74 H322" style="stroke:'+MO15+';stroke-width:3"/>')+tc12(125,92,"V₁",48.2,13,PP15)+tc12(256,92,"V₂ − V₁",48.4,13,MO15)+tc12(256,110,"(= V₁ と同じ長さ)",48.6,11.5,"var(--muted)");
  o+=G(9,'<rect x="450" y="52" width="330" height="96" rx="12" class="card" style="stroke:'+PP15+';stroke-width:1.8"/>')+tc12(615,76,"第1中和点 約 pH 8",9.2,15,PP15)+tc12(615,100,"Na₂CO₃ + HCl → NaHCO₃ + NaCl",9.4,14,INK13)+G(12,'<rect x="500" y="114" width="64" height="24" rx="12" style="fill:#E0589A"/><rect x="636" y="114" width="64" height="24" rx="12" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>')+tc12(600,131,"→",12.2,16,INK13)+tc12(532,131,"赤",12.2,13,"#fff")+tc12(668,131,"無色",12.4,13,INK13);
  o+=G(28,'<rect x="450" y="158" width="330" height="96" rx="12" class="card" style="stroke:'+MO15+';stroke-width:1.8"/>')+tc12(615,182,"第2中和点 約 pH 4",28.2,15,MO15)+tc12(615,206,"NaHCO₃ + HCl → NaCl + H₂O + CO₂",28.4,13.5,INK13)+G(31,'<rect x="500" y="220" width="64" height="24" rx="12" style="fill:#F2D03B"/><rect x="636" y="220" width="64" height="24" rx="12" style="fill:#E0402F"/>')+tc12(600,237,"→",31.2,16,INK13)+tc12(532,237,"黄",31.2,13,INK13)+tc12(668,237,"赤",31.4,13,"#fff");
  o+=G(53,'<rect x="450" y="266" width="80" height="26" style="fill:'+RD13+'"/><rect x="530" y="266" width="90" height="26" style="fill:'+PP15+'"/><rect x="620" y="266" width="90" height="26" style="fill:'+MO15+'"/>')+tc12(490,284,"NaOH",53.2,12,"#fff")+tc12(575,284,"Na₂CO₃ ①",53.2,12,"#fff")+tc12(665,284,"Na₂CO₃ ②",53.2,12,"#fff")+tc12(540,310,"V₁ までに使う塩酸",53.5,11.5,INK13)+tc12(665,310,"V₂ − V₁",53.5,11.5,INK13);
  return o;}},
/* 逆滴定 */
{d:62,caps:[[0,"アンモニアのような気体や、水に溶けにくい固体は、そのままでは、滴定しにくいことがあります。"],[10,"そこで、物質量のわかっている、過剰の酸にすべて反応させ、残った酸を、塩基の水溶液で滴定します。これを、逆滴定といいます。"],[26,"例として、0.10 mol/L の塩酸 50 mL に、アンモニアを吸収させ、残った塩酸を、0.10 mol/L の水酸化ナトリウム水溶液で滴定すると、20 mL を要しました。"],[44,"酸が出せる H⁺ の物質量は、アンモニアと水酸化ナトリウムが受け取る分の合計に、等しくなります。"],[54,"5.0 = n + 2.0 より、アンモニアは 3.0 mmol です。"]],
 svg:function(){var o="",k;
  o+=fl15(110,66,110,"#EAF4FA",1)+G(1.4,tc12(110,206,"塩酸 0.10 mol/L 50 mL",1.4,13,INK13)+tc12(110,224,"(H⁺ 5.0 mmol)",1.5,12,RD13));
  o+=G(10,tc12(34,70,"NH₃",10,14,"#2F8F5B")+a10(60,84,100,100,10.2,"#2F8F5B",2));
  [0,1.2,2.4].forEach(function(d,i){o+=dot18(50,96+i*6,5,"#7AD0A2",12+d,50,10,2.6,"",0);});
  o+=G(26,a10(180,150,252,150,26,OR13,3)+tc12(216,138,"残った HCl",26.2,12.5,OR13));
  o+=G(26,'<rect x="326" y="34" width="16" height="70" rx="3" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><rect x="327.5" y="52" width="13" height="50" style="fill:'+BL13+';opacity:.55"/><path d="M334 104 v10" style="stroke:var(--ink);stroke-width:2"/>')+tc12(334,28,"NaOH 0.10 mol/L",26.4,12.5,BL13)+fl15(334,118,100,"#F4C9C0",26.3,176)+tc12(334,260,"メチルオレンジ(赤 → 黄)",26.6,12,"var(--muted)")+tc12(334,278,"NaOH 20 mL(OH⁻ 2.0 mmol)",27,12,BL13);
  o+=G(44,'<rect x="440" y="40" width="340" height="38" rx="10" style="fill:'+RD13+';fill-opacity:.12;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(610,64,"酸の H⁺ の総量 = 5.0 mmol",44.2,15,RD13);
  o+=G(44.6,'<rect x="440" y="96" width="204" height="38" rx="10" style="fill:#2F8F5B;fill-opacity:.15;stroke:#2F8F5B;stroke-width:1.6"/><rect x="644" y="96" width="136" height="38" rx="10" style="fill:'+BL13+';fill-opacity:.15;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(542,120,"NH₃ n mmol",44.8,14,"#2F8F5B")+tc12(712,120,"NaOH 2.0",45,14,BL13)+tc12(610,150,"= 合計が等しい",45.2,13,"var(--muted)");
  o+=G(54,'<rect x="440" y="170" width="340" height="96" rx="12" class="card"/>')+tc12(610,200,"0.10 × 50 = n + 0.10 × 20",54.2,16,INK13)+tc12(610,226,"5.0 = n + 2.0",54.6,16,INK13)+tc12(610,254,"n = 3.0 mmol(NH₃)",55,18,OR13);
  return o;}}
];
/* ========== 補15 特番: 食酢の中和滴定 ― 器具の使い方から酸度(質量%)まで ========== */
function scl15(x,y,s,inner){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+inner+'</g>';}
/* 溶質粒子の位置(メスフラスコの球部の中心からの相対位置) */
var SP15=[[-22,-22],[8,-30],[-31,-2],[0,-10],[26,-14],[-12,14],[19,10],[-24,24],[4,28],[31,6]];
function spread15(cx,cy){return SP15.map(function(p){return [cx+p[0],cy+p[1]];});}
function bottom15(cx,y){var a=[],i;for(i=0;i<5;i++){a.push([cx-24+i*12,y-6]);a.push([cx-24+i*12,y-17]);}return a;}
/* 内壁の水滴 */
function drops15(pts,t){return G(t,pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.4" style="fill:#BBD6F2;stroke:#7FA7DC;stroke-width:.8"/>';}).join(''));}
/* 液面(メニスカス)の拡大図 */
function menis15(cx,cy,t){var o='';
  o+='<rect x="'+(cx-20)+'" y="'+(cy-78)+'" width="40" height="156" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.8"/>';
  o+='<path d="M'+(cx-19)+' '+(cy-9)+' Q'+cx+' '+(cy+9)+' '+(cx+19)+' '+(cy-9)+' V'+(cy+77)+' H'+(cx-19)+' Z" style="fill:url(#vg15);opacity:.95"/>';
  o+='<path d="M'+(cx-34)+' '+cy+' H'+(cx+34)+'" style="stroke:#C0392B;stroke-width:2.2"/><text x="'+(cx+38)+'" y="'+(cy+4)+'" style="font:700 12px var(--sans);fill:#C0392B">標線</text>';
  o+='<ellipse cx="'+(cx-80)+'" cy="'+cy+'" rx="14" ry="8" style="fill:#fff;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(cx-76)+'" cy="'+cy+'" r="4" style="fill:var(--ink)"/>';
  o+='<path d="M'+(cx-64)+' '+cy+' H'+(cx-22)+'" style="stroke:'+OR13+';stroke-width:1.8;stroke-dasharray:4 3"/>';
  return G(t,o)+tt(cx-80,cy+28,"目の高さ",t+.3,11.5,"cl")+G(t+.4,'<path d="M'+(cx+60)+' '+(cy-34)+' L'+(cx+6)+' '+(cy-2)+'" style="stroke:'+RD13+';stroke-width:1.8;marker-end:url(#ar)"/>')+tt(cx+64,cy-38,"液面の下端",t+.5,12,"hv","start");}
var L15S=[
{d:6,caps:[[0,"食酢にふくまれる酢酸の割合を求める中和滴定は、入試でも頻出です。器具の使い方から、酸度の計算まで、特番として見ていきます。"]],svg:title1("食酢の中和滴定 ― 器具から酸度まで")},
/* 1 全体の流れ */
{d:44,caps:[[0,"食酢にふくまれる酢酸の質量パーセントを、酸度といいます。酸度を、中和滴定で求める実験は、入試でもよく出題されます。"],[12,"食酢 10.0 mL を、ホールピペットではかり取り、メスフラスコで 100 mL にして、10倍にうすめます。"],[22,"希釈溶液を 10.0 mL はかり取り、コニカルビーカーに入れて、0.100 mol/L の水酸化ナトリウム水溶液を、ビュレットから滴下します。"],[34,"中和に必要な体積から、希釈溶液の濃度、食酢の濃度を求めて、最後に質量パーセントにします。"]],
 svg:function(){var o="",C=[["① うすめる","食酢 10.0 mL","→ 100 mL (10倍)",12.5],["② 取り出す","希釈溶液","10.0 mL",22.5],["③ 滴定","NaOH 0.100 mol/L","7.50 mL で中和",23.5],["④ 計算","濃度 → 質量%","酸度 = ? %",34.5]];
  C.forEach(function(c,i){var x=26+i*190;o+=cardR(x,70,166,110,c[3]-.4)+tt(x+83,100,c[0],c[3],17,"hv")+tc12(x+83,134,c[1],c[3]+.3,14,INK13)+tc12(x+83,160,c[2],c[3]+.6,15,i===3?RD13:OR13);if(i<3)o+=a10(x+168,125,x+188,125,c[3]+.5,OR13,3);});
  o+=tt(400,38,"食酢(酢酸の水溶液)の酸度を求める",.5,16,"hv");
  o+=pill13(150,226,500,"酸度 = 食酢中の酢酸の質量パーセント",8,15,OR13)+pill13(150,262,500,"食酢の密度 1.00 g/mL ・ CH₃COOH = 60",8.5,14,"var(--muted)");
  return o;}},
/* 2 4つの器具 */
{d:48,caps:[[0,"この実験で使う器具は、4つです。それぞれの役割を確認しましょう。"],[8,"ホールピペットは、一定の体積の液体を、正確にはかり取る器具です。標線まで液を入れると、決まった体積になります。"],[18,"メスフラスコは、一定の体積の溶液をつくる器具です。標線まで水を入れると、正確な体積になります。"],[28,"ビュレットは、滴下した液体の体積を、目盛りで読み取る器具です。コックで、少しずつ滴下できます。"],[38,"コニカルビーカーは、中和滴定を行う容器です。ふり混ぜやすい形をしています。"]],
 svg:function(){var o=defs15(),X=[105,290,470,665],N=[["ホールピペット","一定体積を正確にはかり取る",8],["メスフラスコ","一定体積の溶液をつくる",18],["ビュレット","滴下した体積を目盛りで読む",28],["コニカルビーカー","滴定を行う容器",38]];
  o+=pipette15(X[0],70,8,"vg15")+G(8.5,'<path d="M'+(X[0]+8)+' 108 H'+(X[0]+30)+'" style="stroke:#2F3A41;stroke-width:1.2"/>')+tt(X[0]+34,112,"標線",8.8,11.5,"cl","start");
  o+=msk15(X[1],100,18)+G(18.5,'<path d="M'+(X[1]+10)+' 130 H'+(X[1]+34)+'" style="stroke:#C0392B;stroke-width:1.2"/>')+tt(X[1]+38,134,"標線",18.8,11.5,"cl","start");
  o+=burette15(X[2],76,112,50,28)+tt(X[2]+50,194,"コック",28.8,11.5,"cl","start");
  o+=conical15(X[3],150,108,.34,"lq15",38);
  N.forEach(function(n,i){o+=tt(X[i],276,n[0],n[2]+.4,15,"hv")+tt(X[i],296,n[1],n[2]+.8,11.5,"cl");});
  return o;}},
/* 3 ホールピペットではかり取る */
{d:56,caps:[[0,"では、10倍にうすめる操作から見ていきます。まず、ホールピペットで、食酢 10.0 mL を、正確にはかり取ります。"],[8,"ホールピペットの先を食酢に入れ、安全ピペッターで、標線より少し上まで吸い上げます。口で吸ってはいけません。"],[20,"次に、ピペッターをはずして、液面を標線に合わせます。目の高さで見て、液面の下端が、標線に重なるようにします。"],[34,"最後に、ピペットの先を、メスフラスコの内壁につけて、液を自然に流し出します。"],[42,"先に残った少しの液は、ピペットの上を指でふさぎ、球部を手で温めて、中の空気を膨らませ、押し出します。"]],
 svg:function(){var o=defs15();
  o+=beaker15(60,190,140,82,.72,"vg15",8)+G(8,scl15(130,109,.8,pipette15(0,0,0,"vg15")))+tt(90,266,"食酢",8.4,12,"hv")+tc12(130,296,"① 吸い上げる",8.4,15,INK13)+tt(130,314,"口では吸わない(ピペッターを使う)",8.6,11.5,"cl");
  o+=cardR(296,82,208,176,20)+menis15(400,170,20.2)+tc12(400,296,"② 標線に合わせる",20.4,15,INK13)+tt(400,314,"目の高さで、液面の下端を標線に",20.6,11.5,"cl");
  o+=msk15(655,108,34)+mskl15(655,108,"k3a",.12,.12,34.6,0,"vg15")+G(34,scl15(652,36,.55,pipette15(0,0,0,"vg15")))+tc12(655,296,"③ 流し出す",34.4,15,INK13)+tt(655,314,"内壁につけて流し、残りは指で押し出す",34.6,11.5,"cl");
  o+=G(34.8,ko(42,'<g class="mv" style="--mx:0px;--my:26px;--dur:1s;--d:34.8s"><circle cx="652" cy="134" r="2.6" style="fill:#EBC468;stroke:#C99A2E;stroke-width:.8"/></g>'));
  o+=G(42,'<rect x="645" y="26" width="14" height="16" rx="7" style="fill:#F2C9A5;stroke:#C98F5E;stroke-width:1.2"/>')+tt(690,34,"指でふさぐ",42.2,11.5,"hv","start")+G(44,'<path d="M628 62 q-8 12 0 24 M622 58 q-12 16 0 32" style="fill:none;stroke:'+RD13+';stroke-width:2;stroke-linecap:round"/>')+tt(690,58,"球部を手で温める",44.2,11.5,"hv","start");
  o+=a10(210,200,288,190,20,OR13,3)+a10(512,190,590,200,34,OR13,3);
  return o;}},
/* 4 メスフラスコでうすめる */
{d:52,caps:[[0,"メスフラスコは、一定の体積の溶液をつくる器具です。10 mL の食酢を 100 mL にして、10倍にうすめます。"],[12,"食酢を入れたメスフラスコに、純水を、標線の少し手前まで加えます。"],[24,"最後は、スポイトで、1滴ずつ水を加えて、液面の下端を、標線にぴったり合わせます。"],[34,"栓をして、上下を返しながら、よく振り混ぜます。🟠の粒子の数は変わらず、体積が10倍になったので、濃度は10分の1になります。"]],
 svg:function(){var o=defs15(),X=[105,285,465,655],y=100,T=[2,12,24,34];
  o+=pill13(150,44,500,"10 mL → 100 mL (体積 10倍 ・ 濃度 1/10)",34.5,14,OR13);
  /* 1 */
  o+=msk15(X[0],y,T[0])+mskl15(X[0],y,"k4a",.12,.12,T[0]+.2,0,"vg15")+sdots15(bottom15(X[0],y+144),T[0]+.6);
  /* 2 */
  o+=msk15(X[1],y,T[1])+mskl15(X[1],y,"k4b",.12,.76,T[1]+.2,8,"va15")+ko(T[1]+7,sdots15(bottom15(X[1],y+144),T[1]+.6))+sdots15(spread15(X[1],y+104),T[1]+7.5)+G(T[1]+.2,'<path d="M'+(X[1]+40)+' '+(y-14)+' L'+(X[1]+12)+' '+(y+10)+'" style="stroke:'+BL13+';stroke-width:2.4;marker-end:url(#ar)"/>')+tc12(X[1]+46,y-14,"純水",T[1]+.4,13,BL13,"start");
  /* 3 */
  o+=msk15(X[2],y,T[2])+mskl15(X[2],y,"k4c",.806,.806,T[2]+.2,0,"va15")+sdots15(spread15(X[2],y+104),T[2]+.6)+G(T[2]+.4,scl15(X[2],y-6,.7,dropper15(0,0,0)))+G(T[2]+1,'<g class="mv" style="--mx:0px;--my:22px;--dur:1.2s;--d:'+(T[2]+1)+'s"><circle cx="'+X[2]+'" cy="'+(y+2)+'" r="2.4" style="fill:#BBD6F2;stroke:#7FA7DC;stroke-width:.8"/></g>');
  /* 4 */
  o+=msk15(X[3],y,T[3],true)+mskl15(X[3],y,"k4d",.806,.806,T[3]+.2,0,"va15")+sdots15(spread15(X[3],y+104),T[3]+.6)+G(T[3]+.8,'<path d="M'+(X[3]+62)+' '+(y+70)+' Q'+(X[3]+84)+' '+(y+104)+' '+(X[3]+62)+' '+(y+138)+'" style="fill:none;stroke:'+OR13+';stroke-width:2.6;marker-end:url(#ar)"/><path d="M'+(X[3]-62)+' '+(y+138)+' Q'+(X[3]-84)+' '+(y+104)+' '+(X[3]-62)+' '+(y+70)+'" style="fill:none;stroke:'+OR13+';stroke-width:2.6;marker-end:url(#ar)"/>');
  [["① 食酢 10 mL","ピペットで入れた状態"],["② 純水を加える","標線の少し手前まで"],["③ 標線に合わせる","スポイトで 1滴ずつ"],["④ 振り混ぜる","栓をして、上下を返す"]].forEach(function(n,i){o+=tt(X[i],276,n[0],T[i]+.4,15,"hv")+tt(X[i],296,n[1],T[i]+.6,11.5,"cl");});
  o+=G(.5,'<circle cx="40" cy="316" r="3.6" style="fill:'+OR13+'"/>')+tt(50,320,"= 酢酸の粒子(溶質粒子)",.6,11.5,"cl","start");
  return o;}},
/* 5 共洗い */
{d:52,caps:[[0,"ここからは、器具の洗い方を、器具ごとに見ていきます。まず、水でぬれたままのホールピペットで、食酢をはかり取ると、どうなるでしょうか。"],[12,"内壁に残っていた水が、食酢をうすめてしまいます。標線まで取っても、食酢にふくまれる酢酸の🟠の粒子の数が、少なくなってしまいます。"],[28,"そこで、はかり取る溶液で、内壁を2〜3回すすぎます。これを共洗いといいます。内壁が同じ溶液でぬれているので、濃度が変わりません。"],[42,"共洗いが必要なのは、ホールピペットと、ビュレットです。入れる溶液の濃度が、そのまま結果に関わる器具だからです。"]],
 svg:function(){var o=defs15(),k,a,P=[{x:95,cx:260,t:2,col:"#9CC0EE",w:"水でぬれたまま",n:8,mk:"×",mc:RD13,tx:"はかり取れる粒子が 少ない",tt:12},{x:450,cx:610,t:28,col:"#E6C26B",w:"使う溶液で共洗い",n:10,mk:"○",mc:TL13,tx:"粒子の数は そのまま",tt:30}];
  P.forEach(function(p){
    o+=pipette15(p.x,66,p.t,"vg15");
    a=[];for(k=0;k<8;k++){a.push([p.x+(k%2?-1:1)*(13+(k%3)),66+66+k*9]);}
    o+=G(p.t+.5,a.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="2" style="fill:'+p.col+';stroke:#7FA7DC;stroke-width:.6"/>';}).join(''));
    o+=G(p.t+.8,'<path d="M'+(p.x+16)+' 128 L'+(p.cx-52)+' 112" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/><path d="M'+(p.x+16)+' 150 L'+(p.cx-52)+' 192" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/>');
    o+=G(p.t+1,'<circle cx="'+p.cx+'" cy="152" r="62" style="fill:url(#vg15);stroke:var(--ink);stroke-width:2"/><circle cx="'+p.cx+'" cy="152" r="57" style="fill:none;stroke:'+p.col+';stroke-width:'+(p.n<10?9:7)+';opacity:'+(p.n<10?.85:.8)+'"/>');
    o+=tc12(p.cx,83,p.n<10?"内壁の水":"同じ溶液",p.t+1.4,11,p.n<10?"#4F7FBF":"#A57A12");
    o+=sdots15(spread15(p.cx,152).slice(0,p.n),p.t+2,3.4);
    o+=tc12(p.cx,236,p.w,p.t+1.6,15,INK13)+tc12(p.cx,260,"粒子 "+p.n+" 個",p.t+2.2,16,p.mc)+tc12(p.cx+70,100,p.mk,p.t+2.4,34,p.mc)+tt(p.cx,282,p.tx,p.tt+2,12,"cl");});
  o+=pill13(150,296,500,"共洗いする器具 → ホールピペット ・ ビュレット",42,14,OR13);
  return o;}},
/* 6 水洗いのままでよい */
{d:58,caps:[[0,"では、水でぬれたままで、そのまま使える器具は、どれでしょうか。"],[8,"メスフラスコは、水洗いしただけで使えます。はかり取った食酢の中の🟠の粒子の数は、水がぬれていても、変わりません。"],[18,"最後に、標線まで水を加えて体積を決めるので、はじめに水が残っていても、濃度には影響しないからです。"],[30,"コニカルビーカーも、水洗いしただけで使えます。入れた希釈溶液の🟠の粒子の数は、変わらないので、中和に必要な塩基の物質量も、変わりません。水が増えても、結果には影響しません。"],[48,"つまり、はかり取った溶質の物質量が変わらない器具は、水でぬれていても使えます。"]],
 svg:function(){var o=defs15();
  o+=tt(185,60,"メスフラスコ",.5,16,"hv")+tt(560,60,"コニカルビーカー",.5,16,"hv");
  /* メスフラスコ: 水でぬれている → 食酢 10 mL + 水 → 標線 */
  o+=msk15(100,84,1)+drops15([[67,172],[72,200],[132,185],[126,160],[96,222],[95,140],[105,110]],1.4);
  o+=a10(150,170,192,170,8,OR13,3);
  o+=msk15(250,84,8.4)+mskl15(250,84,"k6a",.806,.806,8.6,0,"va15")+sdots15(spread15(250,188),9);
  o+=tc12(100,246,"水でぬれている",1.6,12,"#4F7FBF")+tc12(250,246,"食酢 10 mL + 水 → 標線",9,12,INK13);
  /* コニカル */
  o+=conical15(450,136,100,0,"lq15",30)+drops15([[420,190],[430,212],[470,208],[478,190],[452,226]],30.4);
  o+=a10(512,190,560,190,34,OR13,3);
  o+=conical15(640,136,100,.5,"va15",36)+sdots15([[618,212],[630,218],[642,212],[654,218],[666,212],[624,201],[640,205],[656,201],[648,222],[634,224]].slice(0,10),37);
  o+=tc12(450,246,"水でぬれている",30.6,12,"#4F7FBF")+tc12(640,246,"希釈溶液 10.0 mL + 水",36,12,INK13);
  o+=tc12(175,272,"溶質粒子 10 個のまま",14.4,14,OR13)+tc12(550,272,"溶質粒子 10 個のまま",40,14,OR13);
  o+=pill13(110,296,580,"溶質の物質量が変わらない器具 → 水洗いのままでOK",48,14,TL13);
  return o;}},
/* 7 器具ごとのまとめ */
{d:60,caps:[[0,"器具ごとに、洗い方と、その理由をまとめます。"],[8,"ホールピペットは、はかり取る溶液で共洗いします。内壁の水で溶液がうすまり、はかり取れる溶質の量が減るからです。"],[18,"ビュレットも、入れる水酸化ナトリウム水溶液で共洗いします。内壁の水で、滴下する溶液がうすまり、濃度が変わってしまうからです。"],[30,"メスフラスコは、水洗いのままで使えます。溶質の物質量は変わらず、最後に標線まで水を加えて、体積を決めるからです。"],[40,"コニカルビーカーも、水洗いのままで使えます。水が増えても、入れた酸の物質量は変わらないので、必要な塩基の量も同じだからです。"],[52,"なお、ホールピペット、メスフラスコ、ビュレットは、加熱して乾かしてはいけません。ガラスが膨張して、体積がくるってしまうからです。"]],
 svg:function(){var o="",R=[["ホールピペット","共洗いする",RD13,"内壁の水で溶液がうすまり、","はかり取れる溶質の量が減るから",8.5],["ビュレット","共洗いする",RD13,"内壁の水で NaOH 水溶液がうすまり、","濃度が変わってしまうから",18.5],["メスフラスコ","水洗いでOK",TL13,"溶質の物質量は変わらず、最後に","標線まで水を加えて体積を決めるから",30.5],["コニカルビーカー","水洗いでOK",TL13,"水が増えても、入れた酸の物質量は","変わらず、必要な塩基の量も同じだから",40.5]];
  o+=tt(110,50,"器具",.5,13,"cl")+tt(290,50,"洗い方",.5,13,"cl")+tt(560,50,"理由",.5,13,"cl");
  R.forEach(function(r,i){var y=58+i*58;o+=cardR(24,y,752,52,r[5]-.4)+tt(40,y+32,r[0],r[5],16,"hv","start")+G(r[5]+.4,'<rect x="226" y="'+(y+10)+'" width="128" height="32" rx="16" style="fill:'+r[2]+'"/>')+tc12(290,y+32,r[1],r[5]+.6,15,"#fff")+tt(376,y+22,r[3],r[5]+.8,12.5,"cl","start")+tt(376,y+40,r[4],r[5]+1,12.5,"cl","start");});
  o+=pill13(30,292,740,"加熱乾燥はしない(ホールピペット・メスフラスコ・ビュレット): 体積がくるうため",52.5,13,OR13);
  return o;}},
/* 8 滴定の操作と読み取り */
{d:58,caps:[[0,"食酢の希釈溶液を、中和滴定します。まず、ビュレットを、水酸化ナトリウム水溶液で共洗いしてから、水溶液を入れます。ロートをはずして、先端の空気も追い出します。"],[14,"このときの液面を読みます。目盛りは、最小目盛りの10分の1まで、目分量で読みます。ここでは、0.20 mL とします。"],[24,"コニカルビーカーに、希釈溶液を 10.0 mL はかり取り、指示薬を加えます。酢酸は弱酸なので、中和点は塩基性側にあり、フェノールフタレインを使います。"],[36,"ビュレットから、ふり混ぜながら滴下して、うすい赤色が消えなくなったところで、止めます。"],[48,"液面を読むと、7.70 mL でした。滴下した体積は、7.70 − 0.20 で、7.50 mL です。"]],
 svg:function(){var o=defs15();
  o+=stand15(120,380,296,350,238,104,.6)+burette15(238,58,112,40,.6,[[36,8,.78]]);
  o+=ko(44,conical15(238,199,108,.34,"va15",.6))+G(44,conical15(238,199,108,.36,"pk15",0));
  o+=tt(124,70,"NaOH",.8,12,"hv","start")+tc12(124,88,"0.100 mol/L",.8,12,BL13,"start")+tt(24,246,"希釈溶液 10.0 mL",24,12,"hv","start")+tt(24,262,"+ フェノールフタレイン",24.4,11.5,"cl","start");
  o+=G(36,ko(44,'<g class="mv" style="--mx:0px;--my:34px;--dur:.8s;--d:36s"><circle cx="238" cy="222" r="3" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/></g><g class="mv" style="--mx:0px;--my:34px;--dur:.8s;--d:36.4s"><circle cx="238" cy="222" r="3" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/></g>'));
  [["① NaOH 水溶液を入れる","共洗い → ロートをはずす → 空気を追い出す ・ 液面 0.20 mL",.6],["② 希釈溶液 10.0 mL をはかり取る","ホールピペットで取り、指示薬を加える",24],["③ ふり混ぜながら滴下","うすい赤色が消えなくなったところで止める",36],["④ 液面を読む: 7.70 mL","滴下量 = 7.70 − 0.20 = 7.50 mL",48]].forEach(function(s,i){var y=52+i*62;o+=cardR(410,y,368,54,s[2]-.4)+tt(426,y+23,s[0],s[2],14,"hv","start")+tt(426,y+43,s[1],s[2]+.4,11,"cl","start");});
  return o;}},
/* 9 希釈溶液の濃度 */
{d:52,caps:[[0,"希釈溶液の酢酸の濃度を、中和の関係から求めます。ここでも、H⁺ の物質量 = OH⁻ の物質量 を、両辺3マスの空欄で表します。"],[12,"酢酸は1価の酸で、体積は 10.0 mL、濃度 c が空欄のままです。水酸化ナトリウムは1価で、0.100 mol/L、7.50 mL です。"],[26,"1 × c × 10.0 = 1 × 0.100 × 7.50 より、c = 0.0750 mol/L です。"],[38,"これは10倍に希釈溶液の濃度なので、もとの食酢の濃度は、0.0750 の10倍で、0.750 mol/L です。"]],
 svg:function(){var o="",C=[["食酢","10.0 mL",.6],["希釈溶液","100 mL",2.4],["取り出す","10.0 mL",4.2],["NaOH 0.100 mol/L","7.50 mL で中和",6]];
  C.forEach(function(c,i){var x=30+i*195;o+=cardR(x,40,165,56,c[2])+tt(x+82,64,c[0],c[2]+.2,i===3?12:14,"hv")+tc12(x+82,86,c[1],c[2]+.4,i===3?12:15,i===3?BL13:OR13);if(i<3)o+=a10(x+168,68,x+192,68,c[2]+.3,OR13,3);});
  o+=tpl15(168,12,[[13,0,15],[17,19,21]],[["1","","10.0"],["1","0.100","7.50"]]);
  o+=G(14,'<rect x="180" y="168" width="84" height="46" rx="9" style="fill:#FFF3E6;stroke:'+OR13+';stroke-width:2.6;stroke-dasharray:6 4"/>')+tc12(222,198,"c",14.4,22,OR13);
  o+=tc12(400,248,"1 × c × 10.0  =  1 × 0.100 × 7.50",26,22,INK13);
  o+=fe12(110,292,"c =","0.100 × 7.50","10.0",29,18,INK13)+tc12(300,300,"= 0.0750 mol/L",32,19,OR13,"start")+pill13(500,276,270,"食酢: 0.0750 × 10 = 0.750 mol/L",38,13,RD13);
  return o;}},
/* 10 酸度(質量%) */
{d:66,caps:[[0,"次に、もとの食酢にふくまれる酢酸の質量パーセント、つまり酸度を求めます。食酢 1 L で考えます。"],[10,"食酢の濃度は 0.750 mol/L です。これは、食酢 1 L の中に、酢酸が 0.750 mol ある、という意味です。"],[22,"酢酸 CH₃COOH のモル質量は 60 g/mol なので、1 mol が 60 g です。0.750 mol の質量は、0.750 × 60 = 45.0 g です。"],[34,"食酢 1 L、つまり 1000 mL の質量は、密度が 1.00 g/mL なので、1000 × 1.00 = 1000 g です。"],[46,"質量パーセントは、酢酸の質量 ÷ 食酢の質量 × 100 なので、45.0 ÷ 1000 × 100 = 4.50 %。酸度は 4.50 % です。"]],
 svg:function(){var o=defs15();
  o+=cardR(30,44,520,56,10)+tt(48,66,"0.750 mol/L とは、食酢 1 L の中に 酢酸が 0.750 mol ある",10.4,13,"cl","start")+tc12(48,90,"酢酸 0.750 mol",11,19,OR13,"start");
  o+=cardR(30,108,520,56,22)+tt(48,130,"1 mol が 60 g (モル質量 60 g/mol) なので",22.4,13,"cl","start")+tc12(48,154,"0.750 mol × 60 g/mol  =  45.0 g",23,19,INK13,"start");
  o+=cardR(30,172,520,56,34)+tt(48,194,"食酢 1 L の質量 (密度 1.00 g/mL)",34.4,13,"cl","start")+tc12(48,218,"1000 mL × 1.00 g/mL  =  1000 g",35,19,INK13,"start");
  o+=G(46,'<rect x="30" y="236" width="520" height="48" rx="12" style="fill:#fff;stroke:var(--line);stroke-width:2"/>')+fe12(48,262,"質量% =","45.0","1000",46.4,16,INK13)+tc12(300,268,"× 100  =  4.50 %",47.4,20,RD13,"start");
  /* 1 L ビーカー */
  o+=beaker15(610,60,110,150,.92,"va15",10)+G(10.4,'<path d="M606 70 H614 M606 135 H614" style="stroke:#6F7F89;stroke-width:1.2"/>')+tt(665,48,"食酢 1 L",10.4,14,"hv");
  o+=sdots15([[640,170],[655,176],[670,170],[685,176],[648,190],[664,194],[680,190]],11,4)+tc12(665,232,"酢酸 0.750 mol",11.4,13,OR13)+tc12(665,252,"= 45.0 g",23.4,15,OR13)+tc12(665,276,"食酢 1000 g",35.4,13,INK13);
  return o;}},
/* 11 まとめ */
{d:42,caps:[[0,"食酢の中和滴定のまとめです。"],[4,"食酢は、ホールピペットとメスフラスコで、10倍にうすめます。"],[14,"ホールピペットとビュレットは共洗い、メスフラスコとコニカルビーカーは、水洗いのままで使えます。"],[28,"滴定値から、希釈溶液の濃度を求め、10倍して、食酢の濃度にします。それに 60 g/mol をかけて、食酢の質量で割ると、酸度が求まります。"]],
 svg:function(){var R=[["うすめる","ホールピペット + メスフラスコ で 10倍",4],["洗い方","共洗い: ホールピペット・ビュレット / 水洗いOK: メスフラスコ・コニカル",14],["計算","c → ×10 → ×60 g/mol → ÷ 食酢の質量 × 100 = 酸度",28]],o="";
  R.forEach(function(r,i){var y=60+i*80;o+=cardR(24,y,752,66,r[2])+tt(44,y+40,r[0],r[2]+.2,19,"nm","start")+tt(170,y+39,r[1],r[2]+.5,13.5,"cl","start");});
  return o;}}
];
[[1,"実験の流れ"],[2,"4つの器具"],[3,"ホールピペットの使い方"],[4,"メスフラスコでうすめる"],[5,"共洗いが必要な器具"],[6,"水洗いのままでよい器具"],[7,"器具ごとのまとめ"],[8,"滴定の操作と読み取り"],[9,"希釈溶液の濃度"],[10,"酸度(質量%)を求める"],[11,"まとめ"]].forEach(function(h){addHd2(L15S,h[0],[[0,999,h[1]]]);});
/* ========== 補15-2 塩の加水分解 / 弱酸・弱塩基の遊離 / 揮発性の酸の遊離 / エントロピー ========== */
var AC15="#E3D6F3",NH15="#CFE6CB";
/* 動くH⁺(開始 t0 〜 終了 t1 まで繰り返し) */
function hmv15(x,y,dx,dy,t0,t1,lab,col){var c='<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:2.2s;--d:'+t0+'s"><circle cx="'+x+'" cy="'+y+'" r="11" style="fill:'+(col||HP14)+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font:700 11px var(--sans);fill:var(--ink)">'+(lab||"H⁺")+'</text></g>';return G(t0,ko(t1,c));}
function arc15(d,t,col){return G(t,'<path d="'+d+'" style="fill:none;stroke:'+(col||RD13)+';stroke-width:2.6;stroke-dasharray:6 4;marker-end:url(#ar)"/>');}
function chip15(x,y,w,txt,col,t,sz){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="42" rx="21" style="fill:'+col+'"/>')+tc12(x+w/2,y+28,txt,t+.3,sz||19,"#fff");}
/* 煙(粒子)の位置 */
var SM0=[],SM1=[],SM2=[];(function(){var i;for(i=0;i<24;i++){SM0.push([424+(i%6)*10,198+Math.floor(i/6)*10]);SM1.push([422+((i*149)%330),86+((i*83)%142)]);}
  for(i=0;i<24;i++)SM2.push([(SM0[i][0]*.4+SM1[i][0]*.6)|0,(SM0[i][1]*.4+SM1[i][1]*.6)|0]);})();
var L15S2=[
{d:6,caps:[[0,"塩の加水分解と、弱酸・弱塩基の遊離、揮発性の酸の遊離を見ていきます。これらは、すべて、エントロピーという考え方につながります。"]],svg:title1("塩の加水分解・遊離反応・エントロピー")},
/* 1 加水分解① */
{d:56,caps:[[0,"塩を水にとかすと、水溶液が、酸性や塩基性になることがあります。これは、塩が電離してできたイオンが、水と反応するためで、塩の加水分解といいます。"],[14,"酢酸ナトリウム CH₃COONa は、水にとけて、CH₃COO⁻ と Na⁺ に、完全に電離します。"],[24,"弱酸の陰イオン CH₃COO⁻ は、もとの CH₃COOH にもどりやすい性質があります。そのため、水 H₂O から H⁺ を受け取って、CH₃COOH になります。"],[38,"水は H⁺ を失って OH⁻ になり、OH⁻ が残るので、水溶液は塩基性になります。ただし、この反応は、ほんの一部しか進みません。"]],
 svg:function(){var o="";
  o+=eq13([["CH₃COONa",INK13,14.4],["→","var(--muted)",14.8],["CH₃COO⁻",INK13,15.2],["+","var(--muted)",15.6],["Na⁺",INK13,16]],22,400,62,14);
  o+=ion(110,170,34,"CH₃COO⁻",AC15,24,12)+tc12(182,178,"+",24.2,26,"var(--muted)")+ballM("H2O",255,166,1.3,24.4)+tc12(255,214,"水",24.6,13,INK13);
  o+=arc15("M262 142 Q190 84 132 142",26)+tc12(200,98,"H⁺ を受け取る",26.4,13,RD13);
  o+=tc12(345,180,"⇌",36,32,"var(--muted)")+ion(430,170,34,"CH₃COOH",AC15,36,11)+tc12(494,178,"+",36.2,26,"var(--muted)")+ion(556,170,22,"OH⁻",OH14,36.4,14);
  o+=tc12(430,222,"もとの酢酸にもどる",36.8,12,INK13)+tc12(556,208,"OH⁻ が残る",37,12,BL13);
  o+=tc12(400,248,"ほんの一部だけ進む反応(⇌)",40.5,12,"var(--muted)")+pill13(120,266,560,"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻  →  塩基性",42,15,BL13);
  return o;}},
/* 2 加水分解② */
{d:50,caps:[[0,"塩化アンモニウム NH₄Cl では、弱塩基の陽イオン NH₄⁺ が、もとの NH₃ にもどりやすい性質をもちます。"],[12,"NH₄⁺ は、水 H₂O に H⁺ をわたして NH₃ になり、H₃O⁺ ができます。H⁺ が増えるので、水溶液は酸性になります。"],[28,"一方、NaCl の Na⁺ と Cl⁻ は、強塩基と強酸のイオンで、もとにもどる性質がほとんどないので、水とは反応せず、水溶液は中性です。"],[40,"つまり、弱い酸や塩基にもどりやすいイオンだけが、水と反応して、水溶液の性質を決めます。"]],
 svg:function(){var o="";
  o+=cardR(24,52,752,92,2)+tt(40,74,"弱塩基の塩  NH₄Cl",2.2,12.5,"cl","start")+eq13([["NH₄⁺",INK13,2.6],["+","var(--muted)",2.8],["H₂O",INK13,3],["⇌","var(--muted)",12],["NH₃",INK13,12.4],["+","var(--muted)",12.8],["H₃O⁺",RD13,13.2]],24,280,114,14)+chip15(560,82,190,"酸性",RD13,14,21);
  o+=cardR(24,160,752,92,28)+tt(40,182,"強酸 + 強塩基の塩  NaCl",28.2,12.5,"cl","start")+eq13([["Na⁺ ・ Cl⁻",INK13,28.6],["+","var(--muted)",28.8],["H₂O",INK13,29],["→","var(--muted)",30],["変化なし","var(--muted)",30.4]],24,280,222,14)+chip15(560,190,190,"中性",TL13,31,21);
  o+=pill13(120,268,560,"弱酸・弱塩基にもどりやすいイオンだけが、水と反応する",40,15,OR13);
  return o;}},
/* 3 弱酸の遊離 */
{d:60,caps:[[0,"では、酢酸ナトリウム CH₃COONa に、塩酸 HCl を加えると、どうなるでしょうか。"],[10,"塩酸は強酸なので、水溶液中で、ほぼすべてが H⁺ と Cl⁻ に電離していて、H⁺ がたくさんあります。"],[22,"CH₃COO⁻ は、H⁺ と結びついて、もとの CH₃COOH にもどりやすいので、H⁺ を受け取って、CH₃COOH ができます。これを、弱酸の遊離といいます。"],[38,"反応式は、CH₃COONa + HCl → CH₃COOH + NaCl です。弱酸の塩に強酸を加えると、弱酸が遊離して、強酸の塩ができます。"],[48,"同じように、炭酸水素ナトリウムに塩酸を加えると、弱酸の炭酸が遊離して、二酸化炭素が発生します。硫化鉄(Ⅱ)に硫酸を加えると、硫化水素が発生します。"]],
 svg:function(){var o="",H=[[222,128],[222,160],[222,192]],C=[[290,128],[290,160],[290,192]],i;
  o+=eq13([["CH₃COONa",INK13,38.4],["+","var(--muted)",38.6],["HCl",INK13,38.8],["→","var(--muted)",39.2],["CH₃COOH",INK13,39.6],["+","var(--muted)",39.8],["NaCl",INK13,40]],20,400,56,12);
  o+=tt(110,76,"酢酸ナトリウム",2,12,"cl")+tt(256,76,"塩酸(H⁺ がたくさん)",10,12,"cl");
  o+=ko(24,ion(80,150,30,"CH₃COO⁻",AC15,2,11))+ion(160,214,15,"Na⁺",NA14,2.4,12);
  for(i=0;i<3;i++){o+=(i===1?ko(22,ion(H[i][0],H[i][1],13,"H⁺",HP14,10+i*.4,11)):ion(H[i][0],H[i][1],13,"H⁺",HP14,10+i*.4,11))+ion(C[i][0],C[i][1],13,"Cl⁻",CL14,10.8+i*.4,11);}
  o+=G(22,ko(24,'<path d="M208 154 L116 150" style="stroke:'+RD13+';stroke-width:2.6;stroke-dasharray:6 4;marker-end:url(#ar)"/>'));
  o+=hmv15(222,160,-100,-8,22,24.5);
  o+=a10(352,160,420,160,24,OR13,3.4);
  o+=ion(460,160,30,"CH₃COOH",AC15,24.5,10.5)+ion(580,214,15,"Na⁺",NA14,24.5,11)+ion(540,120,13,"H⁺",HP14,24.5,11)+ion(560,176,13,"H⁺",HP14,24.5,11)+ion(640,132,13,"Cl⁻",CL14,24.5,11)+ion(690,176,13,"Cl⁻",CL14,24.5,11)+ion(620,194,13,"Cl⁻",CL14,24.5,11);
  o+=tc12(460,206,"弱酸にもどった",25,12,"#7A55B0");
  o+=pill13(150,254,500,"弱酸の塩 + 強酸 → 弱酸 + 強酸の塩",40,15,OR13);
  o+=tc12(400,300,"NaHCO₃ + HCl → NaCl + H₂O + CO₂↑",48.5,15,INK13)+tc12(400,322,"FeS + H₂SO₄ → FeSO₄ + H₂S↑",50,15,INK13);
  return o;}},
/* 4 弱塩基の遊離 */
{d:52,caps:[[0,"今度は、塩化アンモニウム NH₄Cl に、水酸化ナトリウム NaOH を加えると、どうなるでしょうか。"],[10,"NaOH は強塩基で、OH⁻ がたくさんあります。NH₄⁺ は、OH⁻ に H⁺ をわたして、もとの NH₃ にもどり、水ができます。"],[24,"これを、弱塩基の遊離といいます。反応式は、NH₄Cl + NaOH → NH₃ + H₂O + NaCl です。"],[36,"弱塩基の塩に強塩基を加えると、弱塩基が遊離して、強塩基の塩ができます。アンモニアの発生実験は、塩化アンモニウムと水酸化カルシウムを混ぜて、加熱して行います。"]],
 svg:function(){var o="",OHp=[[236,112],[236,150],[236,188]],NAp=[[296,112],[296,150],[296,188]],i;
  o+=eq13([["NH₄Cl",INK13,24.4],["+","var(--muted)",24.6],["NaOH",INK13,24.8],["→","var(--muted)",25.2],["NH₃",INK13,25.6],["+","var(--muted)",25.8],["H₂O",INK13,26],["+","var(--muted)",26.2],["NaCl",INK13,26.4]],20,400,56,12);
  o+=tt(100,76,"塩化アンモニウム",2,12,"cl")+tt(266,76,"NaOH(OH⁻ がたくさん)",10,12,"cl");
  o+=ko(26,ion(100,150,30,"NH₄⁺",NH15,2,13));
  for(i=0;i<3;i++)o+=ion(OHp[i][0],OHp[i][1],15,"OH⁻",OH14,10+i*.4,11)+ion(NAp[i][0],NAp[i][1],15,"Na⁺",NA14,10.8+i*.4,11);
  o+=arc15("M118 122 Q176 80 226 126",12)+tc12(176,92,"H⁺ をわたす",12.4,13,RD13);
  o+=a10(352,150,420,150,24,OR13,3.4);
  o+=ion(470,150,28,"NH₃",NH15,24.5,14)+tc12(470,196,"NH₃ にもどった",25,12,"#4F8F4A")+ballM("H2O",552,148,1.1,24.5)+tc12(552,190,"水",25,12,INK13)+ion(630,120,15,"OH⁻",OH14,24.5,11)+ion(630,170,15,"OH⁻",OH14,24.5,11)+ion(700,112,15,"Na⁺",NA14,24.5,11)+ion(700,150,15,"Na⁺",NA14,24.5,11)+ion(700,188,15,"Na⁺",NA14,24.5,11);
  o+=pill13(150,222,500,"弱塩基の塩 + 強塩基 → 弱塩基 + 強塩基の塩",36,15,OR13);
  o+=tc12(400,272,"2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑ (加熱)",42,16,INK13);
  return o;}},
/* 5 煙が広がる理由 */
{d:68,caps:[[0,"ところで、たばこの煙や、においは、なぜ、空気中に広がっていくのでしょうか。箱の左はしに、煙の粒子を入れたとします。"],[10,"粒子は、ぶつかりながら、でたらめに動きます。粒子が4個のとき、左と右のどちらにいるかの並び方は、2の4乗で、16通りです。"],[24,"そのうち、4個とも左にかたよるのは、1通りだけです。左右に2個ずつの場合は、6通りもあります。"],[34,"粒子が100個になると、全部が左にかたよる確率は、2の100乗分の1、およそ10の30乗分の1で、まず起こりません。"],[46,"このように、粒子が広がった状態のほうが、並び方の数が圧倒的に多いので、自然に起こりやすいのです。この、粒子の散らばり方の多さを表す量を、エントロピーといいます。"],[58,"自然に起こる変化は、エントロピーが増える向きに進みます。煙が広がるのは、そのためです。"]],
 svg:function(){var o="",i,cnt=[1,4,6,4,1],bx=function(i){return 70+i*65},Hh="";
  /* 煙の箱 */
  o+=G(.4,'<rect x="410" y="76" width="360" height="160" rx="6" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tt(590,64,"煙の粒子の箱",.5,13,"hv");
  o+=G(.5,SM0.map(function(p,i){var q=SM1[i];return '<g class="tr1" style="--d:46s;--dur:'+(8+(i%4))+'s;--mx:'+(q[0]-p[0])+'px;--my:'+(q[1]-p[1])+'px"><g class="jit" style="--d:0s;--mx:'+((i%2?1:-1)*(3+i%4))+'px;--my:'+((i%3?1:-1)*(3+(i+2)%4))+'px;--dur:'+(.35+((i*29)%6)/10)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:'+OR13+';stroke:#fff;stroke-width:.7"/></g></g>';}).join(''));
  /* ヒストグラム(4個) */
  Hh+=tt(40,66,"粒子 4 個の並び方(全部で 16 通り)",10,13,"hv","start");
  Hh+='<path d="M40 232 H390" style="stroke:var(--ink);stroke-width:2"/>';
  for(i=0;i<5;i++)Hh+=G(12+i*.8,'<rect x="'+(bx(i)-20)+'" y="'+(232-cnt[i]*18)+'" width="40" height="'+(cnt[i]*18)+'" rx="3" style="fill:'+(i===4?RD13:i===2?TL13:"#B8C7D6")+'"/>')+tc12(bx(i),232-cnt[i]*18-6,cnt[i],12.4+i*.8,15,INK13)+tc12(bx(i),248,i,12+i*.8,13,"var(--muted)");
  Hh+=tt(215,268,"左にいる粒子の数",13,12,"cl")+tc12(40,84,"並び方の数(通り)",13,11,"var(--muted)","start");
  Hh+=G(24,'<path d="M'+bx(4)+' 192 V206" style="stroke:'+RD13+';stroke-width:2;marker-end:url(#ar)"/>')+tc12(bx(4)+8,186,"全部左: 1通り",24.4,12,RD13);
  Hh+=tc12(bx(2),102,"2個ずつ: 6通り",26,12,TL13);
  o+=ko(34,Hh);
  /* 100個 */
  o+=G(34,'<path d="M40 232 H390" style="stroke:var(--ink);stroke-width:2"/>')+tt(40,66,"粒子 100 個の場合",34.2,13,"hv","start")+tt(215,268,"左にいる粒子の数 (0 〜 100)",34.4,12,"cl");
  var P=[];for(i=0;i<=100;i++){P.push((40+i*3.5).toFixed(1)+" "+(232-150*Math.exp(-Math.pow((i-50)/9,2))).toFixed(1));}
  o+=G(35,'<path d="M'+P.join(" L")+'" style="fill:#B8C7D6;stroke:#6F7F89;stroke-width:2"/>')+G(36,'<circle cx="390" cy="231" r="5" style="fill:'+RD13+'"/>');
  o+=tc12(325,118,"全部が左にかたよる確率",36.4,12,RD13)+tc12(325,140,"2¹⁰⁰ 分の 1 ≈ 10³⁰ 分の 1",36.8,14,RD13)+G(37,'<path d="M345 150 L386 222" style="stroke:'+RD13+';stroke-width:2;marker-end:url(#ar)"/>');
  o+=tt(590,258,"散らばり方の多さ = エントロピー",46.4,13,"hv");
  o+=ko(58,pill13(150,284,500,"広がった状態 = 並び方が圧倒的に多い = エントロピーが大きい",46,14,OR13))+pill13(150,284,500,"自然に起こる変化 → エントロピーが増える向き",58.4,14,RD13);
  return o;}},
/* 6 揮発性の酸の遊離 */
{d:68,caps:[[0,"弱酸の遊離のほかに、揮発性の酸の遊離という反応があります。揮発性とは、蒸発しやすく、気体になりやすい性質のことです。"],[10,"塩化ナトリウム NaCl に、濃硫酸 H₂SO₄ を加えて加熱すると、塩化水素 HCl の気体が発生します。反応式は、NaCl + H₂SO₄ → NaHSO₄ + HCl です。"],[26,"塩酸も硫酸も強酸です。それなのに反応が進むのは、HCl が気体になって、反応する液体から出ていくからです。"],[38,"気体の粒子は、さきほどの煙のように、まわりの空間いっぱいに広がります。広がるほど、エントロピーが大きく増えるので、HCl が気体になって出ていく向きに、反応が進むのです。"],[52,"不揮発性の濃硫酸を、揮発性の酸の塩に加えて加熱すると、揮発性の酸が遊離します。硝酸ナトリウムから硝酸、フッ化カルシウムからフッ化水素も、同じ反応です。"]],
 svg:function(){var o=defs15(),i,E=[["NaCl + H₂SO₄ → NaHSO₄ + HCl↑",10.5],["NaNO₃ + H₂SO₄ → NaHSO₄ + HNO₃↑",52.5],["CaF₂ + H₂SO₄ → CaSO₄ + 2HF↑",54.5]],D=[[-70,-92,0],[0,-112,.5],[74,-92,1],[126,-46,1.5],[-126,-46,2],[40,-130,2.5]];
  o+=conical15(160,150,108,.36,"lq15",1)+G(1.4,'<path d="M160 280 C144 266 150 254 160 244 C170 254 176 266 160 280Z" style="fill:#F4A93B"/><path d="M160 280 C152 270 155 262 160 256 C165 262 168 270 160 280Z" style="fill:#FFE08A"/>');
  o+=tc12(160,300,"NaCl + 濃硫酸 を加熱",1.6,12,INK13);
  D.forEach(function(d){var t0=22+d[2];o+=G(t0,ko(66,'<g class="mv" style="--mx:'+d[0]+'px;--my:'+d[1]+'px;--dur:3.2s;--d:'+t0+'s"><circle cx="160" cy="138" r="11" style="fill:#CFE8D6;stroke:var(--ink);stroke-width:1.3"/><text x="160" y="141.5" text-anchor="middle" style="font:700 8.5px var(--sans);fill:var(--ink)">HCl</text></g>'));});
  o+=tc12(160,322,"HCl は気体になって出ていく",22.5,13,"#2E7D4F");
  E.forEach(function(e,i){var y=52+i*58;o+=cardR(330,y,450,50,e[1]-.4)+tc12(555,y+32,e[0],e[1],16,INK13);});
  o+=cardR(330,226,450,48,38)+tt(555,247,"気体の粒子は空間いっぱいに広がる",38.4,13,"hv")+tt(555,265,"→ エントロピーが大きく増える → 反応が進む",39,12.5,"cl");
  o+=pill13(330,284,450,"揮発性の酸の塩 + 不揮発性の酸 → 揮発性の酸↑",56,12.5,OR13);
  return o;}},
/* 7 まとめ */
{d:48,caps:[[0,"まとめです。"],[4,"塩の加水分解は、弱酸や弱塩基にもどりやすいイオンが、水と反応して、水溶液が塩基性や酸性になることです。"],[16,"弱酸の塩に強酸を加えると弱酸が、弱塩基の塩に強塩基を加えると弱塩基が、遊離します。"],[28,"揮発性の酸の塩に濃硫酸を加えて加熱すると、揮発性の酸が気体として出ていきます。"],[38,"気体が出ていく反応は、粒子が広がって、エントロピーが増えるので、進みやすいのです。"]],
 svg:function(){var R=[["加水分解","弱酸・弱塩基にもどりやすいイオン + H₂O → 塩基性・酸性",4],["弱酸・弱塩基の遊離","弱酸の塩 + 強酸 → 弱酸 ・ 弱塩基の塩 + 強塩基 → 弱塩基",16],["揮発性の酸の遊離","揮発性の酸の塩 + 濃硫酸(加熱) → 揮発性の酸↑",28],["エントロピー","粒子が広がる(散らばり方が増える)向きに進む",38]],o="";
  R.forEach(function(r,i){var y=44+i*64;o+=cardR(24,y,752,54,r[2])+tt(40,y+34,r[0],r[2]+.2,16,"nm","start")+tt(250,y+33,r[1],r[2]+.5,13,"cl","start");});
  return o;}}
];
[[1,"塩の加水分解 ①"],[2,"塩の加水分解 ②"],[3,"弱酸の遊離"],[4,"弱塩基の遊離"],[5,"煙が広がる理由とエントロピー"],[6,"揮発性の酸の遊離"],[7,"まとめ"]].forEach(function(h){addHd2(L15S2,h[0],[[0,999,h[1]]]);});
/* ========== 補15-3 二段階中和と逆滴定 ========== */
var L15S3=[
{d:6,caps:[[0,"二段階中和と、逆滴定を見ていきます。どちらも、中和滴定の応用で、入試によく出ます。"]],svg:title1("二段階中和・逆滴定")}
].concat(L15D);
L15S3.push({d:44,caps:[[0,"補15-3のまとめです。"],[4,"炭酸ナトリウムは、二段階で中和されます。第1中和点は、フェノールフタレインで、第2中和点は、メチルオレンジで、見分けます。"],[22,"気体や、溶けにくい固体は、過剰の酸に反応させ、残った酸を、塩基で滴定します。これが、逆滴定です。"],[36,"酸の H⁺ の総量は、試料と NaOH が受け取る分の、合計に等しくなります。"]],
 svg:function(){var R=[["二段階中和","Na₂CO₃ → NaHCO₃(pH 8)→ CO₂ + H₂O(pH 4) ・ フェノールフタレイン → メチルオレンジ",4],["逆滴定","過剰の酸に反応させ、残った酸を NaOH で滴定",22],["量的関係","酸の H⁺ の総量 = 試料が受け取る分 + NaOH の OH⁻",36]],o="";
  R.forEach(function(r,i){var y=50+i*74;o+=cardR(24,y,752,62,r[2])+tt(40,y+38,r[0],r[2]+.2,18,"nm","start")+tt(200,y+37,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,280,500,"食酢の滴定 → 補15 ・ 塩の加水分解 → 補15-2",40,13.5,OR13);return o;}});
[[1,"二段階中和"],[2,"逆滴定"],[3,"まとめ"]].forEach(function(h){addHd2(L15S3,h[0],[[0,999,h[1]]]);});
/* ========== 第16回 酸化還元反応 ========== */
var EC16="#FFD84D",CU16="#D98B4C";
function el16(x,y,d,r){r=r||9;return G(d,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+EC16+';stroke:var(--ink);stroke-width:1.3"/><text x="'+x+'" y="'+(y+3.6)+'" text-anchor="middle" style="font:700 10px var(--sans);fill:var(--ink)">e⁻</text>');}
function elm16(x,y,dx,dy,t0,dur,t1){var c='<g class="tr1" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t0+'s"><circle cx="'+x+'" cy="'+y+'" r="10" style="fill:'+EC16+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+3.8)+'" text-anchor="middle" style="font:700 10.5px var(--sans);fill:var(--ink)">e⁻</text></g>';return G(t0,t1?ko(t1,c):c);}
function badge16(x,y,txt,t,col){return G(t,'<rect x="'+(x-22)+'" y="'+(y-13)+'" width="44" height="26" rx="13" style="fill:'+col+';opacity:.2"/><rect x="'+(x-22)+'" y="'+(y-13)+'" width="44" height="26" rx="13" style="fill:none;stroke:'+col+';stroke-width:1.6"/>')+tc12(x,y+6,txt,t+.1,16,col);}
var L16=[
{d:6,caps:[[0,"第16回は酸化還元反応です。電子のやり取りを、酸化数という数で追いかけて、酸化剤と還元剤のはたらきを理解しましょう。"]],svg:title1("酸化・還元・酸化数・酸化剤と還元剤")},
/* 1 酸素・水素 */
{d:68,caps:[[0,"酸化と還元は、もともと、酸素や水素のやり取りで定義されました。"],[8,"銅 Cu が酸素と結びつくと、酸化銅(Ⅱ) CuO になります。物質が酸素と結びつく変化を、酸化といいます。"],[26,"逆に、酸化銅(Ⅱ)を水素 H₂ と反応させると、酸素を失って、もとの Cu にもどります。物質が酸素を失う変化を、還元といいます。"],[44,"このとき、H₂ は酸素と結びついて H₂O になっています。つまり、酸化と還元は、必ず同時に起こります。"],[54,"中学では、酸素と結びつくかどうかで考えました。でも、酸素が出てこない酸化還元もあります。高校では、電子の受け渡しで見抜きます。"]],
 svg:function(){var o="",a=[["2Cu",INK13,2],["+","var(--muted)",2],["O₂",INK13,2],["→",OR13,10],["2CuO",INK13,10.5]],b=[["CuO",INK13,26],["+","var(--muted)",26],["H₂",INK13,26],["→",OR13,34],["Cu",INK13,34.5],["+","var(--muted)",35],["H₂O",INK13,35.5]],xa=lay13(a,26,400,18),xb=lay13(b,26,400,36);
  o+=eq13(a,26,400,90,18)+tc12(xa[0],128,"酸素と結びつく → 酸化",12,15,RD13)+tc12(xb[0],234,"酸素を失う",38,15,BL13)+tc12(xb[0],254,"→ 還元",38.4,16,BL13)+tc12(xb[2],234,"酸素と結びつく",40,15,RD13)+tc12(xb[2],254,"→ 酸化",40.4,16,RD13);
  o+=eq13(b,26,400,198,36);
  o+=G(8,'<rect x="60" y="62" width="680" height="82" rx="14" style="fill:none;stroke:'+RD13+';stroke-width:1.6;stroke-dasharray:5 4;opacity:.5"/>')+G(26,'<rect x="60" y="164" width="680" height="92" rx="14" style="fill:none;stroke:'+BL13+';stroke-width:1.6;stroke-dasharray:5 4;opacity:.5"/>');
  o+=ko(55,pill13(160,284,480,"酸化と還元は、必ず同時に起こる",46,17,OR13))+pill13(110,284,580,"酸素がなくても酸化還元は起こる → 電子の受け渡しで見抜く",57,15,TL13);
  return o;}},
/* 2 電子のやり取り */
{d:62,caps:[[0,"現代では、酸化と還元を、もっと広く、電子のやり取りで定義します。"],[8,"ナトリウム Na が塩素 Cl と反応すると、Na は電子を1個失って Na⁺ に、Cl は電子を受け取って Cl⁻ になります。"],[28,"電子を失う変化が酸化、電子を受け取る変化が還元です。"],[40,"電子は、なくなるわけではありません。一方が失った電子を、もう一方が受け取っています。ですから、酸化と還元は同時に起こります。"]],
 svg:function(){var o="";
  o+=G(.5,ko(16,ion(150,170,34,"Na",NA14,0,18)))+G(16,ion(150,170,30,"Na⁺",NA14,0,16))+G(.5,ko(18.5,ion(650,170,32,"Cl",CL14,0,18)))+G(18.5,ion(650,170,36,"Cl⁻",CL14,0,16));
  o+=ko(8,el16(188,150,.8))+elm16(188,150,430,0,8,3);
  o+=tc12(150,236,"電子を失った → 酸化",28,15,RD13)+tc12(650,236,"電子を受け取った → 還元",30,15,BL13);
  o+=tc12(150,82,"Na → Na⁺ + e⁻",14,22,RD13)+tc12(650,82,"Cl + e⁻ → Cl⁻",16,22,BL13);
  
  o+=pill13(80,282,640,"電子を失う = 酸化 ・ 電子を受け取る = 還元",42,17,OR13);
  return o;}},
/* 3 酸化数とは */
{d:64,caps:[[0,"電子のやり取りを追いかけるために、酸化数という数を使います。酸化数とは、物質中の原子が、電子をどれだけ失ったか、または受け取ったかを表す数です。"],[16,"イオンでは、酸化数はイオンの電荷そのものです。Na⁺ は +1、Cl⁻ は −1 です。"],[30,"分子では、共有している電子対を、電子をひきつける力の強いほうの原子に、すべて渡したと考えます。"],[42,"水 H₂O では、電子は酸素 O に渡されるので、O は電子を2個多く持ち、−2。H は電子を1個失い、+1 です。"],[54,"電子を失うと酸化数は増え、電子を受け取ると酸化数は減ります。"]],
 svg:function(){var o="";
  o+=tc12(200,60,"イオン",.6,17,TL13)+tc12(580,60,"分子(共有結合)",.6,17,TL13)+'<line x1="400" y1="52" x2="400" y2="270" style="stroke:var(--line);stroke-width:1.4;stroke-dasharray:5 4"/>';
  o+=ion(130,160,30,"Na⁺",NA14,2,16)+ion(270,160,34,"Cl⁻",CL14,2.4,16)+badge16(130,222,"+1",18,RD13)+badge16(270,222,"−1",19,BL13)+tc12(200,262,"酸化数 = イオンの電荷",20,14,"var(--muted)");
  o+=ballM("H2O",580,168,2.4,3);
  o+=tc12(580,266,"共有電子対を O に渡す",32,14,"var(--muted)");
  o+=elm16(556,176,18,-14,32,2.4,41)+elm16(604,176,-18,-14,33,2.4,41);
  o+=badge16(580,100,"−2",44,BL13)+badge16(526,222,"+1",46,RD13)+badge16(634,222,"+1",46.5,RD13);
  o+=pill13(150,286,500,"電子を失う → 酸化数 増 ・ 電子を受け取る → 酸化数 減",56,15,OR13);
  return o;}},
/* 4 酸化数の決め方 */
{d:66,caps:[[0,"酸化数の決め方には、決まりがあります。"],[6,"①単体の原子の酸化数は0です。"],[16,"②単原子イオンの酸化数は、そのイオンの電荷です。"],[26,"③化合物では、原子の酸化数の総和が0です。多原子イオンでは、総和がイオンの電荷になります。"],[40,"④化合物中の水素 H は +1、酸素 O は −2 とします。例外は、H₂O₂ の O が −1、NaH のような金属の水素化物の H が −1 です。"],[56,"⑤化合物中のアルカリ金属は +1、アルカリ土類金属は +2 です。"]],
 svg:function(){var R=[["① 単体の原子 → 0","H₂ ・ Cu ・ O₂ の原子は、すべて 0",6],["② 単原子イオン → イオンの電荷","Na⁺ は +1 ・ Cl⁻ は −1 ・ Mg²⁺ は +2",16],["③ 総和 = 0(イオンは電荷)","H₂O: (+1)×2 + (−2) = 0 ・ SO₄²⁻: S + (−2)×4 = −2",26],["④ H は +1 ・ O は −2","例外 H₂O₂ の O は −1 ・ NaH の H は −1",40],["⑤ アルカリ金属 +1・土類金属 +2","Na, K は +1 ・ Mg, Ca は +2",56]],o="";
  R.forEach(function(r,i){var y=46+i*54;o+=cardR(24,y,752,46,r[2])+tt(40,y+29,r[0],r[2]+.3,16,"nm","start")+tt(400,y+29,r[1],r[2]+.8,14,"cl","start");});
  return o;}},
/* 5 酸化数を求める */
{d:76,caps:[[0,"決まりを使って、酸化数を求めましょう。求めたい原子の酸化数を□として、総和の式をつくります。"],[10,"硫酸 H₂SO₄ の S です。H が +1 で2個、O が −2 で4個。総和は0なので、□は +6 です。"],[28,"過マンガン酸イオン MnO₄⁻ の Mn です。O が −2 で4個。総和はイオンの電荷 −1 なので、□は +7 です。"],[46,"二クロム酸イオン Cr₂O₇²⁻ の Cr です。Cr は2個あるので、2×□ + (−2)×7 = −2 より、□は +6 です。"],[64,"多原子イオンのときは、右辺が0ではなく、イオンの電荷になることに注意しましょう。"]],
 svg:function(){var o="",E=[["H₂SO₄","(+1)×2 + □ + (−2)×4 = 0","+6",10,16],["MnO₄⁻","□ + (−2)×4 = −1","+7",28,34],["Cr₂O₇²⁻","□×2 + (−2)×7 = −2","+6",46,52]];
  E.forEach(function(e,i){var y=48+i*84;o+=cardR(24,y,752,72,e[3]);
   o+=tc12(48,y+44,e[0],e[3]+.2,24,INK13,"start")+tc12(250,y+44,e[1].replace("□","□"),e[3]+.8,20,INK13,"start");
   o+=G(e[3]+1,'<rect x="560" y="'+(y+14)+'" width="46" height="42" rx="9" style="fill:#fff;stroke:'+OR13+';stroke-width:2;stroke-dasharray:6 4"/>')+G(e[4],'<rect x="640" y="'+(y+12)+'" width="110" height="46" rx="12" style="fill:'+OR13+';opacity:.14"/>')+tc12(695,y+44,"□ = "+e[2],e[4]+.2,22,OR13);
   o+=tc12(583,y+44,"□",e[3]+1.2,19,OR13);});
  o+=pill13(110,296,580,"多原子イオンでは、総和 = イオンの電荷",66,15,OR13);
  return o;}},
/* 6 酸化数の増減 */
{d:60,caps:[[0,"酸化数の変化で、酸化と還元を判断できます。硫黄 S を例に見てみましょう。"],[8,"硫化水素 H₂S の S は −2、単体の硫黄 S は 0、二酸化硫黄 SO₂ の S は +4、硫酸 H₂SO₄ の S は +6 です。"],[28,"酸化数が増える向きの変化は、酸化です。酸化数が減る向きの変化は、還元です。"],[42,"また、酸化数が増えた原子は、電子を失っています。減った原子は、電子を受け取っています。"]],
 svg:function(){var L=[["H₂S","−2",8],["S","0",12],["SO₂","+4",16],["H₂SO₄","+6",20]],o="",X=[120,290,460,630],Y=[236,196,130,84];
  o+=tc12(40,64,"酸化数",.6,14,"var(--muted)");
  L.forEach(function(l,i){o+=cardR(X[i]-70,Y[i]-24,140,48,l[2])+tc12(X[i],Y[i]+2,l[0],l[2]+.3,20,INK13)+badge16(X[i],Y[i]+36,l[1],l[2]+.5,OR13);});
  for(var i=0;i<3;i++)o+=a10(X[i]+66,Y[i]+(Y[i+1]-Y[i])*.1,X[i+1]-72,Y[i+1]+(Y[i]-Y[i+1])*.1+0,28+i*1.5,RD13,3);
  o+=tc12(380,288,"→ 酸化数が増える = 酸化(電子を失う)",30,17,RD13)+tc12(380,312,"← 酸化数が減る = 還元(電子を受け取る)",36,17,BL13);
  return o;}},
/* 7 酸化剤・還元剤 */
{d:64,caps:[[0,"酸化還元反応では、相手を酸化する物質と、相手を還元する物質があります。"],[8,"相手を酸化する物質を、酸化剤といいます。酸化剤は、相手から電子を奪うので、自分は還元されます。"],[24,"相手を還元する物質を、還元剤といいます。還元剤は、相手に電子を与えるので、自分は酸化されます。"],[40,"電子は、還元剤から酸化剤へ移ります。酸化剤は電子を受け取り、還元剤は電子を与える、と覚えましょう。"],[54,"酸化剤の例は、過マンガン酸カリウムや過酸化水素。還元剤の例は、硫化水素やシュウ酸です。"]],
 svg:function(){var o="";
  o+=cardR(30,70,260,150,.6)+cardR(510,70,260,150,.6);
  o+=tc12(160,108,"還元剤",2,24,RD13)+tc12(640,108,"酸化剤",10,24,BL13);
  o+=tc12(160,140,"相手を還元する",24,15,INK13)+tc12(160,164,"自分は酸化される",26,15,RD13)+tc12(160,194,"電子を与える",28,16,RD13);
  o+=tc12(640,140,"相手を酸化する",8,15,INK13)+tc12(640,164,"自分は還元される",12,15,BL13)+tc12(640,194,"電子を受け取る",14,16,BL13);
  o+=a10(296,150,490,150,41,OR13,2.6)+elm16(300,150,170,0,42,2.4)+elm16(300,150,170,0,46,2.4)+elm16(300,150,170,0,50,2.4)+tc12(400,128,"電子の移動",42,14,OR13);
  o+=pill13(30,248,260,"例 H₂S ・ (COOH)₂ ・ Zn ・ I⁻",56,13,RD13)+pill13(510,248,260,"例 KMnO₄ ・ H₂O₂ ・ K₂Cr₂O₇ ・ Cl₂",56.5,13,BL13);
  
  return o;}},
/* 8 半反応式 */
{d:76,caps:[[0,"酸化剤や還元剤が、電子をやり取りするようすを、電子 e⁻ を含む式で表したものを、半反応式といいます。"],[10,"過マンガン酸イオン MnO₄⁻ が、Mn²⁺ になる半反応式をつくってみましょう。"],[18,"まず、反応物と生成物を書きます。次に、O の数を H₂O で合わせます。左に O が4個あるので、右に H₂O を4個加えます。"],[36,"さらに、H の数を H⁺ で合わせます。右に H が8個あるので、左に H⁺ を8個加えます。"],[50,"最後に、電荷の総和を e⁻ で合わせます。左は −1 + 8 = +7、右は +2 なので、左に e⁻ を5個加えると、どちらも +2 になります。"],[66,"この式は、MnO₄⁻ が電子を5個受け取る式です。"]],
 svg:function(){var o="",S=[["① 反応物と生成物を書く",[["MnO₄⁻",INK13,10],["→","var(--muted)",10],["Mn²⁺",INK13,10]],10],["② O を H₂O で合わせる",[["MnO₄⁻",INK13,20],["→","var(--muted)",20],["Mn²⁺",INK13,20],["+","var(--muted)",24],["4H₂O",OR13,24]],24],["③ H を H⁺ で合わせる",[["MnO₄⁻",INK13,38],["+","var(--muted)",40],["8H⁺",RD13,40],["→","var(--muted)",38],["Mn²⁺",INK13,38],["+","var(--muted)",38],["4H₂O",INK13,38]],40],["④ 電荷を e⁻ で合わせる",[["MnO₄⁻",INK13,52],["+","var(--muted)",52],["8H⁺",INK13,52],["+","var(--muted)",56],["5e⁻",BL13,56],["→","var(--muted)",52],["Mn²⁺",INK13,52],["+","var(--muted)",52],["4H₂O",INK13,52]],56]];
  S.forEach(function(s,i){var y=58+i*50;o+=tc12(24,y+6,s[0],s[2]-.4,13,TL13,"start")+eq13(s[1],23,540,y+16,14);});
  o+=G(58,'<rect x="150" y="238" width="520" height="30" rx="9" style="fill:'+BL13+';opacity:.12"/>')+tc12(410,259,"電荷: 左 (−1) + (+8) + (−5) = +2 ・ 右 +2 ✓",58,16,BL13);
  o+=pill13(110,290,580,"MnO₄⁻ は電子を5個受け取る → 還元されている(酸化剤)",68,15,OR13);
  return o;}},
/* 9 酸化還元反応式 */
{d:84,caps:[[0,"2つの半反応式を足し合わせて、酸化還元反応全体の式をつくります。"],[8,"硫酸酸性で、過マンガン酸カリウムと過酸化水素を反応させましょう。"],[14,"酸化剤 MnO₄⁻ は、電子を5個受け取ります。還元剤 H₂O₂ は、電子を2個放出します。"],[28,"電子の数をそろえるために、上の式を2倍、下の式を5倍すると、どちらも電子10個になります。"],[44,"2つの式を足すと、e⁻ が消えて、イオンの反応式ができます。H⁺ は、左の16個から右の10個を引いて、6個です。"],[60,"反応に関係しなかった K⁺ と SO₄²⁻ を、両辺に加えると、化学反応式ができます。"],[74,"原子の数が両辺で合っているか、確かめましょう。"]],
 svg:function(){var o="",A=[["MnO₄⁻",INK13,14],["+","var(--muted)",14],["8H⁺",INK13,14],["+","var(--muted)",14],["5e⁻",BL13,14],["→","var(--muted)",14],["Mn²⁺",INK13,14],["+","var(--muted)",14],["4H₂O",INK13,14]],B=[["H₂O₂",INK13,18],["→","var(--muted)",18],["O₂",INK13,18],["+","var(--muted)",18],["2H⁺",INK13,18],["+","var(--muted)",18],["2e⁻",RD13,18]];
  o+=G(14,pill13(20,60,112,"酸化剤 ×2",14,14,BL13))+eq13(A,19,500,80,12)+G(18,pill13(20,112,112,"還元剤 ×5",18,14,RD13))+eq13(B,19,500,132,12);
  o+=tc12(40,168,"どちらも e⁻ 10個にそろえる",30,13,OR13,"start");
  o+='<line x1="40" y1="150" x2="760" y2="150" style="stroke:var(--line);stroke-width:1.6"/>'.replace('<line','<line');
  o+=eq13([["2MnO₄⁻",INK13,44],["+","var(--muted)",44],["6H⁺",OR13,44.5],["+","var(--muted)",44],["5H₂O₂",INK13,44],["→","var(--muted)",44],["2Mn²⁺",INK13,44],["+","var(--muted)",44],["8H₂O",INK13,44],["+","var(--muted)",44],["5O₂",INK13,44]],19,400,204,12);
  o+=tc12(500,172,"足して e⁻ を消す(H⁺: 16 − 10 = 6)",44,13,"var(--muted)","end");
  o+=eq13([["2KMnO₄",INK13,60],["+","var(--muted)",60],["3H₂SO₄",INK13,60],["+","var(--muted)",60],["5H₂O₂",INK13,60],["→","var(--muted)",60],["2MnSO₄",INK13,60],["+","var(--muted)",60],["K₂SO₄",INK13,60],["+","var(--muted)",60],["8H₂O",INK13,60],["+","var(--muted)",60],["5O₂",INK13,60]],17,400,254,10);
  o+=pill13(160,284,480,"左右の原子の数が合っているか確かめる(K, Mn, S, H, O)",76,14,OR13);
  return o;}},
/* 10 酸化還元滴定 */
{d:92,caps:[[0,"酸化還元反応でも、中和と同じように、量的な関係から濃度を求められます。これを酸化還元滴定といいます。"],[10,"酸化剤が受け取る電子の物質量と、還元剤が放出する電子の物質量は、等しくなります。"],[24,"硫酸酸性にした、濃度未知のシュウ酸 (COOH)₂ 水溶液 10.0 mL に、0.020 mol/L の過マンガン酸カリウム水溶液を滴下したところ、16.0 mL でうすい赤紫色が消えなくなりました。"],[44,"MnO₄⁻ は電子を5個、(COOH)₂ は電子を2個やり取りします。酸化剤が受け取る電子の物質量は、5 × 0.020 × 16.0 ÷ 1000 です。"],[60,"還元剤が放出する電子の物質量は、2 × c × 10.0 ÷ 1000 です。この2つが等しいので、濃度 c を求めると、0.080 mol/L になります。"],[78,"過マンガン酸カリウム自身の色が、終点の目印になるので、指示薬は必要ありません。"]],
 svg:function(){var o="",H=["価数(e⁻の数)","濃度 (mol/L)","体積 (mL)"],X0=[74,430],V=[["5","0.020","16.0"],["2","","10.0"]],TT=[[44,46,48],[50,0,52]],g,k,x;
  o+=tc12(222,56,"酸化剤 KMnO₄ が受け取る e⁻",30,15,BL13)+tc12(578,56,"還元剤 (COOH)₂ が放出する e⁻",32,15,RD13);
  for(g=0;g<2;g++)for(k=0;k<3;k++){x=X0[g]+k*106;o+=tc12(x+42,92,H[k],30,11.5,"var(--muted)")+cell15(x,100,84,46,30+k*.1);if(V[g][k]!=="")o+=val15(x,100,84,46,V[g][k],TT[g][k]-18,g?RD13:BL13);if(k<2)o+=tc12(x+95,131,"×",30,20,"var(--muted)");}
  o+=tc12(400,132,"=",30,34,OR13)+tc12(X0[1]+106+42,131,"c",32,24,OR13);
  o+=fe12(70,214,"c = ",'5 × 0.020 × 16.0','2 × 10.0',60,20,INK13)+tc12(380,222,"= 0.080 mol/L",64,22,OR13,"start");
  o+=G(66,'<rect x="540" y="186" width="230" height="64" rx="12" style="fill:#F4C6D6;opacity:.45"/>')+tc12(655,214,"終点: うすい赤紫色が",70,14,"#7A2D4A")+tc12(655,236,"消えなくなった点",72,14,"#7A2D4A");
  o+=pill13(100,282,600,"受け取る e⁻ の物質量 = 放出する e⁻ の物質量",80,16,OR13);
  return o;}},
/* 11 まとめ */
{d:74,caps:[[0,"第16回のまとめです。"],[4,"酸化は、電子を失う変化で、酸化数が増えます。還元は、電子を受け取る変化で、酸化数が減ります。酸化と還元は同時に起こります。"],[18,"酸化数は、単体を0、イオンを電荷、化合物の総和を0として求めます。H は +1、O は −2 です。"],[32,"相手を酸化し、自分は還元されるのが酸化剤。相手を還元し、自分は酸化されるのが還元剤です。"],[44,"半反応式は、O を H₂O、H を H⁺、電荷を e⁻ で合わせてつくります。電子の数をそろえて足すと、反応式になります。"],[56,"酸化還元滴定では、受け取る電子と放出する電子の物質量が等しくなります。"],[66,"中性・塩基性での半反応式の書き方は補16で、水の汚れを表す COD は補16-2で扱います。"]],
 svg:function(){var R=[["酸化・還元","酸化 = 電子を失う・酸化数 増  ・  還元 = 電子を受け取る・酸化数 減",4],["酸化数","単体 0 ・ イオン = 電荷 ・ 総和 0 ・ H は +1 ・ O は −2",18],["酸化剤・還元剤","酸化剤: 相手を酸化(自分は還元) ・ 還元剤: 相手を還元(自分は酸化)",32],["半反応式","O → H₂O ・ H → H⁺ ・ 電荷 → e⁻ で合わせる。e⁻ の数をそろえて足す",44],["酸化還元滴定","受け取る e⁻ の物質量 = 放出する e⁻ の物質量",56]],o="";
  R.forEach(function(r,i){var y=34+i*50;o+=cardR(24,y,752,42,r[2])+tt(40,y+27,r[0],r[2]+.2,17,"nm","start")+tt(190,y+26,r[1],r[2]+.5,13,"cl","start");});
  o+=pill13(60,288,680,"中性・塩基性の半反応式 → 補16 ・ 水の汚れ COD → 補16-2",66,15,OR13);return o;}}
];
addHd2(L16,1,[[0,68,"酸素・水素と酸化還元"]]);addHd2(L16,2,[[0,62,"電子と酸化還元"]]);addHd2(L16,3,[[0,64,"酸化数とは"]]);addHd2(L16,4,[[0,66,"酸化数の決め方"]]);addHd2(L16,5,[[0,76,"酸化数を求める"]]);addHd2(L16,6,[[0,60,"酸化数の増減"]]);addHd2(L16,7,[[0,64,"酸化剤と還元剤"]]);addHd2(L16,8,[[0,76,"半反応式のつくり方"]]);addHd2(L16,9,[[0,84,"酸化還元反応式"]]);addHd2(L16,10,[[0,92,"酸化還元滴定"]]);

askAdd(L16,ask({ans:"H₂(水素)",q:"水素 H₂ とヨウ素 I₂ が反応して、ヨウ化水素 HI ができました。|酸素は出てきませんが、酸化されたのは、どちらでしょうか。",cap:"水素 H₂ とヨウ素 I₂ が反応して、ヨウ化水素 HI ができました。酸素は出てきませんが、酸化されたのは、どちらでしょうか。電子の受け渡しで、考えてみましょう。",
 ac:"答えは、水素 H₂ です。HI では、共有電子対がヨウ素 I のほうにかたよるので、H は +1、I は −1。H は 0 から +1 に増えたので酸化、I は 0 から −1 に減ったので還元です。酸素がなくても、酸化数の増減で見抜けます。",
 figQ:function(r){var o="",T=[["H₂",INK13,1],["+","var(--muted)",1],["I₂",INK13,1],["→",OR13,1.4],["2HI",INK13,1.6]];o+=eq13(T,34,230,190,18)+pill13(70,236,330,"酸素は出てこない … どちらが酸化された?",2.4,14,OR13)+tc12(230,150,"中学の知識だけでは決められない",2,14,"var(--muted)");return ko(r,o);},
 figA:function(r){var o="",T=[["H₂",INK13,r],["+","var(--muted)",r],["I₂",INK13,r],["→",OR13,r],["2HI",INK13,r]],X=lay13(T,28,400,24);o+=eq13(T,28,400,258,24);
  o+=badge16(X[0],212,"0",r+.6,"#888")+badge16(X[2],212,"0",r+.6,"#888")+badge16(X[4]-26,212,"+1",r+1.6,RD13)+badge16(X[4]+26,212,"−1",r+1.6,BL13);
  o+=tc12(X[0],292,"H: 0 → +1 酸化",r+3,14,RD13)+tc12(X[2],296,"I: 0 → −1 還元",r+4,14,BL13)+tc12(X[4],240,"H   I",r+1.6,13,"var(--muted)");return o;}}),7);
/* ========== 補16 中性・塩基性水溶液中の半反応式の書き方 ========== */
function rows16(S,y0,st,sz,gap){var o="";S.forEach(function(s,i){var y=y0+i*st;o+=tc12(24,y+4,s[0],s[2]-.4,13,TL13,"start")+eq13(s[1],sz||22,510,y+16,gap||12);});return o;}
var L16S=[
{d:6,caps:[[0,"補足として、中性や塩基性の水溶液中での、半反応式の書き方を見ていきます。"]],svg:title1("中性・塩基性の水溶液中の半反応式の書き方")},
/* 1 酸性と中性・塩基性 */
{d:58,caps:[[0,"第16回では、酸性の水溶液中での半反応式を書きました。水溶液が中性や塩基性のときは、どうなるでしょうか。"],[14,"過マンガン酸イオン MnO₄⁻ は、硫酸酸性では Mn²⁺ になり、赤紫色が消えます。"],[28,"しかし、中性や塩基性では、MnO₂ になり、褐色の沈殿ができます。"],[42,"塩基性の水溶液には、H⁺ がほとんどなく、OH⁻ が多くあります。そこで、まず酸性の式を書き、あとから、H⁺ を OH⁻ に置きかえる手順で、書きます。"]],
 svg:function(){var o="",X=[30,290,550],T=[["硫酸酸性",RD13],["中性",TL13],["塩基性",BL13]];
  T.forEach(function(t,i){o+=chip15(X[i]+20,48,160,t[0],t[1],.6+i*.2,18);
   o+=beaker17(X[i],110,200,150,1,"#F4B8D6")+G(14,'<rect x="'+X[i]+'" y="110" width="200" height="150" rx="10" style="fill:'+(i==0?"#F2F6F7":"#D9C3A5")+';fill-opacity:'+(i==0?.9:.85)+';stroke:var(--ink);stroke-width:2"/>')+tc12(X[i]+100,100,"",1,1,INK13);});
  o+=ko(14,tc12(130,134,"MnO₄⁻(赤紫色)",1.4,13,PK16)+tc12(390,134,"MnO₄⁻(赤紫色)",1.6,13,PK16)+tc12(650,134,"MnO₄⁻(赤紫色)",1.8,13,PK16));
  o+=dots16([[575,236],[610,244],[648,236],[686,244],[722,236]],18,"#6B4A2B",8)+dots16([[315,236],[350,244],[390,236],[428,244],[462,236]],20,"#6B4A2B",8);
  o+=tc12(130,200,"Mn²⁺",16,18,INK13)+tc12(130,222,"(ほぼ無色)",16.2,14,INK13)+tc12(390,196,"MnO₂",20,18,INK13)+tc12(650,196,"MnO₂",20.4,18,INK13)+tc12(390,214,"(褐色の沈殿)",20.2,13,"#6B4A2B")+tc12(650,214,"(褐色の沈殿)",20.6,13,"#6B4A2B");
  o+=tc12(130,290,"H⁺ が多い",30,15,RD13)+tc12(650,290,"OH⁻ が多い",34,15,BL13)+tc12(390,290,"H⁺ も OH⁻ も少ない",32,15,TL13);
  o+=pill13(110,300,580,"酸性の式を書く → H⁺ を OH⁻ に置きかえる",44,15,OR13);
  return o;}},
/* 2 手順 */
{d:60,caps:[[0,"酸性の水溶液中では、①反応物と生成物を書き、②O を H₂O で、③H を H⁺ で、④電荷を e⁻ で合わせました。"],[14,"中性・塩基性でも、まず、酸性とまったく同じ手順で、④まで進めます。この途中の式では、H⁺ を使ってかまいません。"],[30,"⑤式の中の H⁺ の数を数え、その数だけ、OH⁻ を、両辺に加えます。両辺に同じ数を加えるので、式は成り立ったままです。"],[46,"⑥H⁺ と OH⁻ は、結びついて H₂O になります。両辺の H₂O を整理すれば、完成です。"]],
 svg:function(){var o="",A=[["① 反応物と生成物を書く",3],["② O を H₂O で合わせる",4],["③ H を H⁺ で合わせる",6],["④ 電荷を e⁻ で合わせる",8]];
  o+=cardR(20,50,340,250,.6)+cardR(400,50,380,250,14)+tc12(190,84,"酸性",.8,20,RD13)+tc12(590,84,"中性・塩基性",14,20,BL13);
  A.forEach(function(a,i){o+=tc12(40,128+i*42,a[0],a[1],16,INK13,"start");});
  o+=G(16,'<rect x="410" y="102" width="360" height="40" rx="10" style="fill:'+RD13+';fill-opacity:.12;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(424,128,"① 〜 ④ 酸性と まったく同じ",16,16,RD13,"start");
  o+=G(30,'<rect x="410" y="150" width="360" height="40" rx="10" style="fill:'+OR13+';fill-opacity:.2;stroke:'+OR13+';stroke-width:2"/>')+tc12(424,176,"⑤ H⁺ の数だけ 両辺に OH⁻ を加える",30,16,OR13,"start");
  o+=G(46,'<rect x="410" y="198" width="360" height="40" rx="10" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(424,224,"⑥ H⁺ + OH⁻ → H₂O で整理する",46,16,BL13,"start");
  o+=tc12(590,266,"H⁺ は 計算の途中にだけ 現れる",50,14,"var(--muted)")+tc12(190,288,"H⁺ と H₂O を使う",12,14,RD13);
  return o;}},
/* 3 例1 */
{d:80,caps:[[0,"過マンガン酸イオン MnO₄⁻ が、MnO₂ になる半反応式を書きます。"],[8,"まず、酸性と同じ手順で、①から④まで進めます。Mn の酸化数は +7 から +4 に、3 減るので、e⁻ は 3 個。O は H₂O を 2 個、電荷は H⁺ を 4 個で合わせて、酸性の式ができます。"],[28,"⑤この式の H⁺ は 4 個です。両辺に、OH⁻ を 4 個ずつ加えます。"],[40,"⑥左辺の 4H⁺ と 4OH⁻ は、4H₂O になります。"],[50,"右辺にも H₂O が 2 個あるので、両辺から 2H₂O を引いて、整理します。"],[62,"これが、中性・塩基性での、MnO₄⁻ の半反応式です。"]],
 svg:function(){var S=[["酸性の式(①〜④)",[["MnO₄⁻",INK13,8],["+","var(--muted)",10],["4H⁺",RD13,10],["+","var(--muted)",12],["3e⁻",INK13,12],["→","var(--muted)",8],["MnO₂",INK13,8],["+","var(--muted)",14],["2H₂O",INK13,14]],8],["⑤ 両辺に 4OH⁻ を加える",[["MnO₄⁻",INK13,28],["+","var(--muted)",28],["4H⁺",RD13,28],["+","var(--muted)",30],["4OH⁻",BL13,30],["+","var(--muted)",28],["3e⁻",INK13,28],["→","var(--muted)",28],["MnO₂",INK13,28],["+","var(--muted)",28],["2H₂O",INK13,28],["+","var(--muted)",32],["4OH⁻",BL13,32]],28],["⑥ 4H⁺ + 4OH⁻ → 4H₂O",[["MnO₄⁻",INK13,40],["+","var(--muted)",40],["4H₂O",OR13,40],["+","var(--muted)",40],["3e⁻",INK13,40],["→","var(--muted)",40],["MnO₂",INK13,40],["+","var(--muted)",40],["2H₂O",INK13,40],["+","var(--muted)",40],["4OH⁻",INK13,40]],40],["両辺の H₂O 2個 を整理",[["MnO₄⁻",INK13,52],["+","var(--muted)",52],["2H₂O",OR13,52],["+","var(--muted)",52],["3e⁻",INK13,52],["→","var(--muted)",52],["MnO₂",INK13,52],["+","var(--muted)",52],["4OH⁻",INK13,52]],52]],o=rows16(S,64,56,17,8);
  o+=G(62,'<rect x="150" y="288" width="540" height="30" rx="10" style="fill:'+BL13+';opacity:.12"/>')+tc12(420,309,"電荷: −1 − 3 = −4 = 右 −4 ・ O: 4 + 2 = 6 = 2 + 4 ・ H: 4 = 4 ✓",62.2,14,BL13);
  return o;}},
/* 4 例2 */
{d:72,caps:[[0,"次は、亜硫酸イオン SO₃²⁻ が、硫酸イオン SO₄²⁻ になる半反応式です。"],[8,"酸性と同じ手順で、①から④まで進めます。S の酸化数は +4 から +6 に、2 増えるので、右に e⁻ を 2 個。O は左に H₂O を 1 個、電荷は右に H⁺ を 2 個で合わせます。"],[28,"⑤この式の H⁺ は 2 個で、右辺にあります。それでも、両辺に、OH⁻ を 2 個ずつ加えます。"],[42,"⑥右辺の 2H⁺ と 2OH⁻ は、2H₂O になります。"],[52,"左辺の H₂O 1 個と、右辺の H₂O 2 個を整理すると、右辺に H₂O が 1 個残ります。"],[64,"還元剤では、e⁻ が右辺に出てくる点も、酸性の場合と同じです。"]],
 svg:function(){var S=[["酸性の式(①〜④)",[["SO₃²⁻",INK13,8],["+","var(--muted)",10],["H₂O",INK13,10],["→","var(--muted)",8],["SO₄²⁻",INK13,8],["+","var(--muted)",12],["2H⁺",RD13,12],["+","var(--muted)",12],["2e⁻",INK13,12]],8],["⑤ 両辺に 2OH⁻ を加える",[["SO₃²⁻",INK13,28],["+","var(--muted)",28],["H₂O",INK13,28],["+","var(--muted)",30],["2OH⁻",BL13,30],["→","var(--muted)",28],["SO₄²⁻",INK13,28],["+","var(--muted)",28],["2H⁺",RD13,28],["+","var(--muted)",32],["2OH⁻",BL13,32],["+","var(--muted)",28],["2e⁻",INK13,28]],28],["⑥ 2H⁺ + 2OH⁻ → 2H₂O",[["SO₃²⁻",INK13,42],["+","var(--muted)",42],["H₂O",INK13,42],["+","var(--muted)",42],["2OH⁻",INK13,42],["→","var(--muted)",42],["SO₄²⁻",INK13,42],["+","var(--muted)",42],["2H₂O",OR13,42],["+","var(--muted)",42],["2e⁻",INK13,42]],42],["両辺の H₂O 1個 を整理",[["SO₃²⁻",INK13,54],["+","var(--muted)",54],["2OH⁻",INK13,54],["→","var(--muted)",54],["SO₄²⁻",INK13,54],["+","var(--muted)",54],["H₂O",OR13,54],["+","var(--muted)",54],["2e⁻",INK13,54]],54]],o=rows16(S,64,56,17,8);
  o+=G(60,'<rect x="150" y="288" width="540" height="30" rx="10" style="fill:'+BL13+';opacity:.12"/>')+tc12(420,309,"電荷: −2 − 2 = −4 = 右 −2 − 2 ・ O: 3 + 2 = 5 = 4 + 1 ・ H: 2 = 2 ✓",60.2,14,BL13);
  return o;}},
/* 5 反応式 */
{d:86,caps:[[0,"2つの半反応式を足して、反応式をつくります。"],[8,"MnO₄⁻ は電子を 3 個受け取り、SO₃²⁻ は電子を 2 個放出します。電子の数を 6 個にそろえるため、それぞれ 2 倍と 3 倍します。"],[28,"2つを足すと、e⁻ が消えます。H₂O は、左の 4 個から右の 3 個を引いて 1 個、OH⁻ は、右の 8 個から左の 6 個を引いて 2 個です。"],[52,"両辺に K⁺ を加えると、化学反応式になります。"],[64,"原子の数と、電荷の総和が、両辺で合っているか確かめましょう。"],[76,"電荷は、左が −2 − 6 = −8、右が −6 − 2 = −8 です。"]],
 svg:function(){var A=[["2MnO₄⁻",INK13,10],["+","var(--muted)",10],["4H₂O",INK13,10],["+","var(--muted)",10],["6e⁻",BL13,10],["→","var(--muted)",10],["2MnO₂",INK13,10],["+","var(--muted)",10],["8OH⁻",INK13,10]],B=[["3SO₃²⁻",INK13,16],["+","var(--muted)",16],["6OH⁻",INK13,16],["→","var(--muted)",16],["3SO₄²⁻",INK13,16],["+","var(--muted)",16],["3H₂O",INK13,16],["+","var(--muted)",16],["6e⁻",RD13,16]],o="";
  o+=G(8,pill13(20,62,110,"酸化剤 ×2",8,14,BL13))+eq13(A,19,500,80,12)+G(14,pill13(20,110,110,"還元剤 ×3",14,14,RD13))+eq13(B,19,500,128,12);
  o+='<line x1="40" y1="150" x2="760" y2="150" style="stroke:var(--line);stroke-width:1.6"/>';
  o+=tc12(500,172,"足して e⁻ を消す(H₂O: 4 − 3 = 1 ・ OH⁻: 8 − 6 = 2)",30,13,"var(--muted)","end");
  o+=eq13([["2MnO₄⁻",INK13,32],["+","var(--muted)",32],["H₂O",OR13,32],["+","var(--muted)",32],["3SO₃²⁻",INK13,32],["→","var(--muted)",32],["2MnO₂",INK13,32],["+","var(--muted)",32],["3SO₄²⁻",INK13,32],["+","var(--muted)",32],["2OH⁻",OR13,32]],19,400,206,12);
  o+=eq13([["2KMnO₄",INK13,54],["+","var(--muted)",54],["H₂O",INK13,54],["+","var(--muted)",54],["3K₂SO₃",INK13,54],["→","var(--muted)",54],["2MnO₂",INK13,54],["+","var(--muted)",54],["3K₂SO₄",INK13,54],["+","var(--muted)",54],["2KOH",INK13,54]],18,400,256,10);
  o+=pill13(160,286,480,"左右で 原子の数と電荷の総和が合っている",66,14,OR13);
  return o;}},
/* 6 比較 */
{d:60,caps:[[0,"同じ酸化剤・還元剤でも、水溶液の性質で、半反応式が変わります。比べてみましょう。"],[10,"過マンガン酸イオンは、酸性では Mn²⁺、中性・塩基性では MnO₂ になり、受け取る電子の数も、5 個と 3 個でちがいます。"],[26,"過酸化水素の酸化剤としてのはたらきは、酸性では 2H₂O、塩基性では 2OH⁻ になります。"],[40,"亜硫酸イオンは、酸性では H⁺ が、塩基性では OH⁻ が、式に現れます。"],[52,"酸性は H⁺ と H₂O、塩基性は OH⁻ と H₂O を使う、と覚えましょう。"]],
 svg:function(){var R=[["MnO₄⁻","MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻",10],["H₂O₂","H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O","H₂O₂ + 2e⁻ → 2OH⁻",26],["SO₃²⁻","SO₃²⁻ + H₂O → SO₄²⁻ + 2H⁺ + 2e⁻","SO₃²⁻ + 2OH⁻ → SO₄²⁻ + H₂O + 2e⁻",40]],o="";
  o+=tc12(240,64,"酸性",.6,17,RD13)+tc12(615,64,"中性・塩基性",.6,17,BL13);
  R.forEach(function(r,i){var y=84+i*66;o+=G(r[3],'<rect x="20" y="'+y+'" width="370" height="54" rx="10" style="fill:'+RD13+';fill-opacity:.1;stroke:'+RD13+';stroke-width:1.6"/><rect x="410" y="'+y+'" width="370" height="54" rx="10" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(205,y+23,r[0],r[3]+.1,15,TL13)+tc12(205,y+44,r[1],r[3]+.2,13.5,INK13)+tc12(595,y+23,r[0],r[3]+.1,15,TL13)+tc12(595,y+44,r[2],r[3]+.2,13.5,INK13);});
  o+=pill13(110,290,580,"酸性: H⁺ と H₂O ・ 塩基性: OH⁻ と H₂O",52,15,OR13);
  return o;}},
/* 7 確認用の別解 */
{d:44,caps:[[0,"確認用に、もう一つの書き方も、紹介しておきます。"],[8,"e⁻ の数を書いたあと、右辺に OH⁻ を足して、電荷を合わせます。MnO₄⁻ + 3e⁻ の電荷は −4 なので、右に 4OH⁻ を加えます。"],[26,"最後に、O と H を、H₂O で合わせます。左に H₂O を 2 個加えると、合います。"],[38,"どちらの方法でも、同じ式になります。答えの確かめに使いましょう。"]],
 svg:function(){var S=[["e⁻ を書く",[["MnO₄⁻",INK13,8],["+","var(--muted)",10],["3e⁻",INK13,10],["→","var(--muted)",8],["MnO₂",INK13,8]],8],["電荷を OH⁻ で合わせる",[["MnO₄⁻",INK13,10],["+","var(--muted)",12],["3e⁻",INK13,12],["→","var(--muted)",10],["MnO₂",INK13,10],["+","var(--muted)",14],["4OH⁻",BL13,14]],14],["O と H を H₂O で合わせる",[["MnO₄⁻",INK13,26],["+","var(--muted)",28],["2H₂O",OR13,28],["+","var(--muted)",26],["3e⁻",INK13,26],["→","var(--muted)",26],["MnO₂",INK13,26],["+","var(--muted)",26],["4OH⁻",INK13,26]],28]],o=rows16(S,76,64,20,10);
  o+=G(38,'<rect x="150" y="272" width="540" height="40" rx="10" style="fill:'+OR13+';opacity:.14"/>')+tc12(420,298,"H⁺ から置きかえた式と、同じ式になる ✓",38.2,17,OR13);return o;}},
{d:48,caps:[[0,"補16のまとめです。"],[4,"中性・塩基性の水溶液では、H⁺ がほとんどないので、H⁺ のかわりに OH⁻ を使います。"],[16,"手順は、まず酸性と同じ手順で式を書き、H⁺ の数だけ、両辺に OH⁻ を加えて、H₂O に整理します。"],[32,"MnO₄⁻ は、酸性では Mn²⁺、中性・塩基性では MnO₂ の褐色沈殿になります。"]],
 svg:function(){var R=[["酸性","O → H₂O ・ H → H⁺ ・ 電荷 → e⁻",4],["中性・塩基性","酸性の式 → H⁺ の数だけ両辺に OH⁻ → H⁺ + OH⁻ → H₂O で整理",16],["MnO₄⁻","酸性: Mn²⁺(ほぼ無色) ・ 中性・塩基性: MnO₂(褐色の沈殿)",32],["確認","原子の数と電荷の総和が、両辺で合っているか",36]],o="";
  R.forEach(function(r,i){var y=48+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,18,"nm","start")+tt(190,y+31,r[1],r[2]+.5,14,"cl","start");});return o;}}
];
addHd2(L16S,1,[[0,58,"酸性と中性・塩基性"]]);addHd2(L16S,2,[[0,60,"書き方の手順"]]);addHd2(L16S,3,[[0,80,"例 MnO₄⁻ → MnO₂"]]);addHd2(L16S,4,[[0,72,"例 SO₃²⁻ → SO₄²⁻"]]);addHd2(L16S,5,[[0,86,"酸化還元反応式"]]);addHd2(L16S,6,[[0,60,"酸性との比較"]]);
addHd2(L16S,7,[[0,44,"確認用の別解"]]);addHd2(L16S,8,[[0,48,"まとめ"]]);
/* ========== 補16-2 COD(化学的酸素要求量) ========== */
var PK16="#E5559B",OG16="#8B5A2B";
function dots16(pts,t,col,r){var o="";pts.forEach(function(p,i){o+=G(t,'<g class="mv" style="--mx:'+((i%3)*5-5)+'px;--my:'+((i%2)*6-3)+'px;--dur:'+(1.8+(i%4)*.3)+'s;--d:'+(t+i*.15)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(r||6)+'" style="fill:'+(col||OG16)+';stroke:var(--ink);stroke-width:1"/></g>');});return o;}
function flask16(x,y,w,h,liq,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" style="fill:'+liq+';fill-opacity:.85;stroke:var(--ink);stroke-width:2"/>');}
var L16S2=[
{d:6,caps:[[0,"補足として、水の汚れの指標である COD を、酸化還元滴定でもとめる方法を見ていきます。"]],svg:title1("COD(化学的酸素要求量) ― 水の汚れを酸化還元滴定ではかる")},
/* 1 CODとは */
{d:58,caps:[[0,"川や湖の水には、生物の死がいや排水などに由来する、有機物がふくまれています。"],[10,"有機物は、酸化されやすい物質、つまり、還元剤としてはたらきます。そこで、酸化剤の過マンガン酸カリウム KMnO₄ を使って、有機物をどれだけ酸化できるかを調べます。"],[30,"有機物を酸化するために消費された酸化剤の量を、酸素 O₂ の質量に換算して、水 1 L あたりの mg で表したものを、COD、化学的酸素要求量といいます。"],[48,"COD の値が大きいほど、水に有機物が多く、汚れているといえます。"]],
 svg:function(){var o="",P=[[90,200],[130,230],[170,205],[110,250],[150,250],[190,235],[100,215]];
  o+=tc12(130,70,"試料水",.6,16,INK13)+flask16(50,110,170,170,"#E6D6AE",.6)+dots16(P,1,OG16,7)+tc12(135,300,"有機物(還元剤)",3,14,OG16);
  o+=G(12,'<circle cx="345" cy="150" r="22" style="fill:'+PK16+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(345,196,"KMnO₄",12.2,16,PK16)+tc12(345,216,"(酸化剤・赤紫色)",12.4,12,PK16)+a10(380,170,470,170,14,OR13,3);
  o+=G(20,tc12(600,70,"有機物が酸化される",20.1,16,INK13))+G(20,'<rect x="510" y="110" width="170" height="170" rx="12" style="fill:#F2EEDF;fill-opacity:.9;stroke:var(--ink);stroke-width:2"/>')+dots16([[560,235],[620,250]],20.5,OG16,7)+G(20.5,'<circle cx="540" cy="150" r="9" style="fill:'+PK16+';fill-opacity:.35"/>');
  o+=tc12(595,300,"消費された KMnO₄ の量 → COD",34,14,OR13);
  return o;}},
/* 2 酸素への換算 */
{d:62,caps:[[0,"酸化剤の量は、そのまま表すと、使った酸化剤によって数値がかわってしまいます。そこで、酸素 O₂ が酸化剤としてはたらいたと考えたときの量に、そろえます。"],[16,"酸素は、O₂ + 4H⁺ + 4e⁻ → 2H₂O で、電子を4個受け取ります。過マンガン酸イオンは、電子を5個受け取ります。"],[34,"電子の数で比べると、MnO₄⁻ 4個と、O₂ 5個が、どちらも電子20個ぶんで、同じ酸化力です。"],[48,"このように、電子の数を物差しにして、酸素の量に換算します。"]],
 svg:function(){var o="",i,j;
  o+=tc12(400,60,"MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",1,16,BL13)+tc12(400,86,"O₂ + 4H⁺ + 4e⁻ → 2H₂O",2,16,BL13);
  for(i=0;i<4;i++)o+=G(18+i*.6,'<rect x="'+(52+i*84)+'" y="130" width="76" height="56" rx="12" style="fill:'+PK16+';fill-opacity:.2;stroke:'+PK16+';stroke-width:1.8"/>')+tc12(90+i*84,154,"MnO₄⁻",18.2+i*.6,15,PK16)+tc12(90+i*84,175,"5 e⁻",18.4+i*.6,14,OR13);
  for(i=0;i<5;i++)o+=G(24+i*.6,'<rect x="'+(430+i*66)+'" y="130" width="60" height="56" rx="12" style="fill:'+BL13+';fill-opacity:.15;stroke:'+BL13+';stroke-width:1.8"/>')+tc12(460+i*66,154,"O₂",24.2+i*.6,16,BL13)+tc12(460+i*66,175,"4 e⁻",24.4+i*.6,14,OR13);
  o+=G(34,'<rect x="40" y="206" width="320" height="38" rx="19" style="fill:'+OR13+';fill-opacity:.18"/><rect x="430" y="206" width="330" height="38" rx="19" style="fill:'+OR13+';fill-opacity:.18"/>')+tc12(200,232,"5 × 4 = 20 個の e⁻",34.2,16,OR13)+tc12(595,232,"4 × 5 = 20 個の e⁻",34.4,16,OR13)+tc12(400,172,"=",34,30,OR13);
  o+=G(48,'<rect x="140" y="262" width="520" height="40" rx="20" style="fill:#fff;fill-opacity:.6;stroke:'+OR13+';stroke-width:2"/>')+tc12(400,289,"KMnO₄ 1 mol = O₂ 5/4 mol = 40 g ぶんの酸化力",48.3,17,OR13);
  return o;}},
/* 3 測定手順 */
{d:78,caps:[[0,"COD は、逆滴定をふくむ、少し長い手順ではかります。"],[8,"①試料水に硫酸と、濃度のわかった KMnO₄ を、過剰に加えて、沸騰した湯の中で30分間加熱します。有機物が酸化され、KMnO₄ の一部が使われます。"],[28,"②残った KMnO₄ を、濃度のわかったシュウ酸ナトリウム Na₂C₂O₄ を、一定量加えて、すべて還元します。赤紫色が消えます。"],[48,"③余ったシュウ酸ナトリウムを、KMnO₄ で滴定します。うすい赤紫色が消えなくなる点が、終点です。"],[66,"海水のように Cl⁻ が多い試料では、先に硝酸銀水溶液を加えて、AgCl として取りのぞきます。"]],
 svg:function(){var o="";
  o+=chip15(30,48,150,"① 加熱 30 分",OR13,8,17)+chip15(300,48,150,"② 還元",RD13,28,17)+chip15(570,48,170,"③ 滴定",BL13,48,17);
  o+=flask16(40,130,130,130,"#F4B8D6",8.4)+dots16([[80,220],[120,235],[100,200]],8.6,OG16,6)+tc12(105,284,"試料 + H₂SO₄",8.6,13,INK13)+tc12(105,302,"+ KMnO₄(過剰)",8.8,13,PK16)+G(10,'<path d="M60 266 q10 -16 0 -26 M90 266 q10 -16 0 -26 M120 266 q10 -16 0 -26" style="fill:none;stroke:'+RD13+';stroke-width:3;stroke-linecap:round;opacity:.6" class="mv"/>').replace('<path','<path');
  o+=a10(185,200,285,200,26,OR13,3);
  o+=flask16(310,130,130,130,"#EEF4F5",28.4)+tc12(375,284,"+ Na₂C₂O₄(一定量)",28.6,13,RD13)+tc12(375,302,"色が消える",30,13,INK13);
  o+=a10(455,200,555,200,46,OR13,3);
  o+=flask16(580,150,130,110,"#F9D8E8",48.4)+G(48.6,'<rect x="636" y="96" width="18" height="52" rx="4" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><rect x="638" y="100" width="14" height="40" style="fill:'+PK16+';fill-opacity:.55"/>')+tc12(645,284,"KMnO₄ で滴定",48.6,13,PK16)+tc12(645,302,"うすい赤紫色 → 終点",52,13,INK13)+G(50,'<circle cx="645" cy="160" r="5" style="fill:'+PK16+'" class="mv"/>');
  return o;}},
/* 4 計算 */
{d:86,caps:[[0,"次の例で計算しましょう。試料水 100 mL に、5.00 × 10⁻³ mol/L の KMnO₄ 10.0 mL を加えて加熱し、続いて、1.25 × 10⁻² mol/L のシュウ酸ナトリウム水溶液 10.0 mL を加えました。余ったシュウ酸ナトリウムの滴定に、同じ KMnO₄ が 4.00 mL 必要でした。"],[24,"電子の収支を考えます。KMnO₄ が受け取った電子は、合計 14.0 mL ぶんで、5 × 5.00 × 10⁻³ × 14.0 = 0.350 mmol です。"],[40,"一方、電子を出したのは、シュウ酸ナトリウムと有機物です。シュウ酸ナトリウムが出した電子は、2 × 1.25 × 10⁻² × 10.0 = 0.250 mmol。"],[54,"よって、有機物が出した電子は、0.350 − 0.250 = 0.100 mmol です。"],[64,"酸素は電子を4個受け取るので、O₂ に換算すると、0.100 を 4 でわって 0.0250 mmol。32 mg/mmol をかけて、0.800 mg です。"],[76,"これは試料水 100 mL ぶんなので、1 L あたりにすると、8.00 mg/L。COD は 8.00 mg/L です。"]],
 svg:function(){var o="",s=900;
  o+=cardR(24,44,752,50,.6)+tc12(400,66,"試料水 100 mL ・ KMnO₄ 5.00×10⁻³ mol/L:10.0 mL + 滴定 4.00 mL",.8,14,INK13)+tc12(400,86,"Na₂C₂O₄ 1.25×10⁻² mol/L:10.0 mL",1,14,INK13);
  o+=tc12(40,128,"受け取った e⁻",26,13,BL13,"start")+G(26,'<rect x="170" y="112" width="'+(0.350*s)+'" height="26" rx="6" style="fill:'+BL13+';fill-opacity:.35;stroke:'+BL13+';stroke-width:2"/>')+tc12(170+0.350*s/2,130,"KMnO₄ 計 0.350 mmol",26.4,13,BL13);
  o+=tc12(40,170,"出した e⁻",42,13,RD13,"start")+G(42,'<rect x="170" y="154" width="'+(0.250*s)+'" height="26" rx="6" style="fill:'+OR13+';fill-opacity:.35;stroke:'+OR13+';stroke-width:2"/>')+tc12(170+0.250*s/2,172,"シュウ酸 0.250",42.4,13,OR13)+G(54,'<rect x="'+(170+0.250*s)+'" y="154" width="'+(0.100*s)+'" height="26" rx="6" style="fill:'+RD13+';fill-opacity:.4;stroke:'+RD13+';stroke-width:2"/>')+tc12(170+0.250*s+0.050*s,172,"有機物 0.100",54.4,12,RD13);
  o+=tc12(400,222,"有機物が出した e⁻ = 0.350 − 0.250 = 0.100 mmol",56,17,INK13)+fe12(80,260,"O₂ に換算: ",'0.100','4',66,19,INK13)+tc12(300,268,"= 0.0250 mmol → × 32 mg/mmol = 0.800 mg",68,17,INK13,"start")+fe12(80,302,"COD = 0.800 mg × ",'1000 mL','100 mL',78,19,INK13)+tc12(360,310,"= 8.00 mg/L",80,22,OR13,"start");
  return o;}},
/* 5 CODとBOD */
{d:44,caps:[[0,"COD は、おもに、湖や海などの水質の指標に使われます。川の水質には、微生物が有機物を分解するときに使う酸素の量を表す、BOD がおもに使われます。"],[24,"どちらも、値が大きいほど、水中の有機物が多く、汚れていることを表します。"]],
 svg:function(){var o="";
  o+=cardR(40,60,320,170,.6)+tc12(200,100,"COD",1,28,BL13)+tc12(200,132,"化学的酸素要求量",1.2,15,INK13)+tc12(200,168,"酸化剤(KMnO₄)で酸化",1.6,15,INK13)+tc12(200,196,"湖沼・海域の指標",3,15,BL13);
  o+=cardR(440,60,320,170,8)+tc12(600,100,"BOD",8,28,RD13)+tc12(600,132,"生物化学的酸素要求量",8.2,15,INK13)+tc12(600,168,"微生物が分解に使う酸素",8.6,15,INK13)+tc12(600,196,"河川の指標",10,15,RD13);
  o+=a10(120,280,680,280,24,OR13,3)+tc12(110,270,"きれい",24.4,15,BL13)+tc12(690,270,"汚れている",24.6,15,RD13)+tc12(400,306,"値が大きい → 有機物が多い",26,15,OR13);
  return o;}},
{d:46,caps:[[0,"補16のまとめです。"],[4,"COD は、水中の有機物などを、KMnO₄ で酸化するときに消費された酸化剤の量を、酸素の質量に換算した値です。"],[20,"酸素 O₂ は電子を4個、MnO₄⁻ は電子を5個受け取るので、電子の数で換算します。"],[34,"測定は、過剰の KMnO₄ で酸化、シュウ酸ナトリウムで還元、残りを KMnO₄ で滴定、の逆滴定です。"]],
 svg:function(){var R=[["COD","有機物を酸化するのに使った酸化剤の量 → O₂ の mg/L に換算",4],["換算","MnO₄⁻:e⁻ 5個 ・ O₂:e⁻ 4個 → 電子の数でそろえる",20],["測定","KMnO₄ 過剰 → Na₂C₂O₄ 一定量 → KMnO₄ で滴定",34],["収支","受け取った e⁻ = シュウ酸が出した e⁻ + 有機物が出した e⁻",34.4]],o="";
  R.forEach(function(r,i){var y=48+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,18,"nm","start")+tt(150,y+31,r[1],r[2]+.5,14,"cl","start");});return o;}}
];
addHd2(L16S2,1,[[0,58,"CODとは"]]);addHd2(L16S2,2,[[0,62,"酸素への換算"]]);addHd2(L16S2,3,[[0,78,"COD の測定手順"]]);addHd2(L16S2,4,[[0,86,"COD の計算"]]);addHd2(L16S2,5,[[0,44,"CODとBOD"]]);
/* ========== 第17回 金属のイオン化傾向 ========== */
var CA17="#E8793B",CB17="#C9A227",CC17="#3F7FD0",ZN17="#9AA7B5",CUI17="#5BA4E6";
function chip17(x,y,w,h,txt,t,col,sz,dash){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" style="fill:'+col+';fill-opacity:.2;stroke:'+col+';stroke-width:1.8'+(dash?';stroke-dasharray:4 3':'')+'"/>')+tc12(x+w/2,y+h*.62,txt,t+.1,sz||16,INK13);}
var IL17=[["Li",0],["K",0],["Ca",0],["Na",0],["Mg",1],["Al",1],["Zn",1],["Fe",1],["Ni",1],["Sn",1],["Pb",1],["H₂",3],["Cu",2],["Hg",2],["Ag",2],["Pt",2],["Au",2]],GC17=[CA17,CB17,CC17,"#888"];
function row17(y,t0,gap,w,h,sz){var o="",x0=(800-17*w-16*(gap||4))/2;IL17.forEach(function(m,i){o+=chip17(x0+i*(w+(gap||4)),y,w,h||44,m[0],t0+i*.45,GC17[m[1]],sz||16,m[1]==3);});return o;}
function beaker17(x,y,w,h,t,liq){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:'+(liq||"#DCEBF6")+';fill-opacity:.7;stroke:var(--ink);stroke-width:2"/>');}
function tr17(x,y,dx,dy,t0,dur,inner){return G(t0,'<g class="tr1" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t0+'s">'+inner+'</g>');}
function metal17(x,y,w,h,t,col,lab){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" style="fill:'+(col||ZN17)+';stroke:var(--ink);stroke-width:1.6"/>')+(lab?tc12(x+w/2,y+h/2+5,lab,t+.1,15,INK13):"");}
function ci17(x,y,r,lab,col,t){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font:700 '+(r>13?11.5:10.5)+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}
var L17=[
{d:6,caps:[[0,"第17回は金属のイオン化傾向です。金属の反応のしやすさを、電子を放して陽イオンになる傾向で、整理しましょう。"]],svg:title1("イオン化傾向・金属と水・酸の反応・金属の析出")},
/* 1 イオン化傾向とは */
{d:62,caps:[[0,"金属は、水溶液中で、電子を放して陽イオンになります。たとえば、ナトリウム Na は Na⁺ に、亜鉛 Zn は Zn²⁺ になります。"],[14,"金属の単体が、水溶液中で、電子を放して陽イオンになろうとする性質を、イオン化傾向といいます。"],[28,"イオン化傾向が大きい金属ほど、陽イオンになりやすい、つまり、酸化されやすい金属です。"],[42,"ナトリウムは、すぐに電子を放しますが、金は、ほとんど放しません。"],[52,"イオン化傾向が大きい金属は、相手に電子を与える、還元剤としてはたらきます。"]],
 svg:function(){var o="",X=[40,300,560],N=[["Na","Na → Na⁺ + e⁻","大",8,NA14],["Zn","Zn → Zn²⁺ + 2e⁻","中",8,ZN17],["Au","Au → Au³⁺ + 3e⁻","ほぼ放さない",8,"#E2C044"]],k,i;
  N.forEach(function(n,j){var x=X[j];o+=metal17(x,170,200,70,.5,n[4],n[0])+tc12(x+100,66,n[1],12+j*3,16,j==2?"var(--muted)":RD13)+tc12(x+100,268,"イオン化傾向 "+n[2],14+j*3,16,j==2?BL13:RD13);
    var cnt=j==0?5:j==1?3:0;for(k=0;k<cnt;k++)o+=G(16+j*3+k*.3,'<g class="mv" style="--mx:'+(-12+k*8)+'px;--my:-62px;--dur:'+(2.6+k*.3)+'s;--d:'+(16+j*3+k*.7)+'s"><circle cx="'+(x+30+k*36)+'" cy="160" r="9" style="fill:'+n[4]+';stroke:var(--ink);stroke-width:1.3"/></g>');
    if(j==2)o+=G(22,'<path d="M'+(x+70)+' 140 l60 -40 M'+(x+130)+' 140 l-60 -40" style="stroke:'+BL13+';stroke-width:4;stroke-linecap:round"/>');});
  return o;}},
/* 2 イオン化列 */
{d:64,caps:[[0,"金属を、イオン化傾向の大きい順に並べたものを、イオン化列といいます。"],[8,"水素 H₂ も、基準として並べます。水素より大きい金属は、酸の H⁺ を還元して、水素を発生させます。"],[24,"覚え方は、『リッチに貸そうかな、まああてにすんな、ひどすぎる借金』です。"],[38,"左から、Li K Ca Na、Mg Al Zn Fe Ni Sn Pb、H₂ Cu Hg Ag Pt Au の順です。"],[50,"左ほど大きく、右ほど小さい。大きいほど反応しやすく、小さいほど反応しにくい金属です。"]],
 svg:function(){var o="",w=42,x0=(800-17*w-16*4)/2;
  o+=row17(100,2,4,w,48,17);
  o+=a10(60,176,740,176,10,OR13,3)+tc12(40,206,"大",10.4,18,RD13)+tc12(760,206,"小",10.4,18,BL13)+tc12(400,206,"← イオン化傾向 →",10.6,16,"var(--muted)");
  o+=G(24,'<text x="'+(x0+2*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CA17+'">リッチに貸そうかな</text>')+G(28,'<text x="'+(x0+8*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CB17+'">まああてにすんな</text>')+G(32,'<text x="'+(x0+14*(w+4)+w/2)+'" y="258" text-anchor="middle" style="font:700 17px var(--sans);fill:'+CC17+'">ひどすぎる借金</text>');
  o+=G(38,'<path d="M'+x0+' 74 h'+(4*(w+4)-4)+' M'+(x0+4*(w+4))+' 74 h'+(7*(w+4)-4)+' M'+(x0+11*(w+4))+' 74 h'+(6*(w+4)-4)+'" style="stroke:var(--line);stroke-width:2"/>');
  o+=tc12(x0+2*(w+4)-2,66,"Li K Ca Na",38,13,CA17)+tc12(x0+7.5*(w+4),66,"Mg Al Zn Fe Ni Sn Pb",38.2,13,CB17)+tc12(x0+14*(w+4)-2,66,"H₂ Cu Hg Ag Pt Au",38.4,13,CC17);
  o+=pill13(110,290,580,"水素 H₂ より左 → 酸に溶けて H₂ を発生 ・ 右 → 酸には溶けない",52,14,OR13);
  return o;}},
/* 3 水・空気との反応 */
{d:72,caps:[[0,"イオン化傾向の大きい金属ほど、空気中の酸素や、水と反応しやすくなります。"],[10,"リチウム、カリウム、カルシウム、ナトリウムは、常温ですぐに酸化され、常温の水とも反応して、水素を発生します。"],[28,"マグネシウムは、熱水と反応します。アルミニウム、亜鉛、鉄は、高温の水蒸気と反応します。"],[44,"ニッケルから水銀までは、水とは反応しません。銀、白金、金は、強熱しても酸化されません。"],[60,"ナトリウムと水の反応は、2Na + 2H₂O → 2NaOH + H₂ です。"]],
 svg:function(){var R=[["Li K Ca Na","常温ですぐ酸化","常温の水と反応",10,CA17],["Mg","加熱で酸化","熱水と反応",28,CB17],["Al Zn Fe","加熱で酸化","高温の水蒸気と反応",30,CB17],["Ni Sn Pb Cu Hg","強熱で酸化","反応しない",44,CC17],["Ag Pt Au","酸化されない","反応しない",48,"#888"]],o="";
  o+=tc12(130,60,"金属",.5,14,"var(--muted)")+tc12(380,60,"空気中",.5,14,"var(--muted)")+tc12(630,60,"水",.5,14,"var(--muted)");
  R.forEach(function(r,i){var y=66+i*46;o+=G(r[3],'<rect x="24" y="'+y+'" width="752" height="40" rx="10" style="fill:'+r[4]+';fill-opacity:.14;stroke:'+r[4]+';stroke-width:1.6"/>')+tc12(130,y+27,r[0],r[3]+.2,18,INK13)+tc12(380,y+27,r[1],r[3]+.4,16,INK13)+tc12(630,y+27,r[2],r[3]+.6,16,INK13);});
  o+=pill13(160,294,480,"2Na + 2H₂O → 2NaOH + H₂↑",62,16,OR13);
  return o;}},
/* 4 酸との反応 */
{d:80,caps:[[0,"水素 H₂ よりイオン化傾向の大きい金属は、希塩酸や希硫酸などの酸に溶けて、水素を発生します。"],[12,"亜鉛 Zn を塩酸に入れると、Zn が電子を放して Zn²⁺ になり、その電子を、酸の H⁺ が受け取って、水素 H₂ になります。"],[34,"Zn → Zn²⁺ + 2e⁻ が酸化、2H⁺ + 2e⁻ → H₂ が還元です。Zn は還元剤、H⁺ は酸化剤としてはたらいています。"],[54,"一方、水素よりイオン化傾向の小さい銅 Cu は、希塩酸には溶けません。"],[68,"全体の反応式は、Zn + 2HCl → ZnCl₂ + H₂ です。"]],
 svg:function(){var o="",k;
  o+=tc12(200,60,"Zn(水素より大きい)",.6,15,RD13)+tc12(600,60,"Cu(水素より小さい)",.6,15,BL13);
  o+=beaker17(40,76,320,200,.6)+beaker17(440,76,320,200,.6)+'<line x1="400" y1="70" x2="400" y2="290" style="stroke:var(--line);stroke-dasharray:5 4;stroke-width:1.4"/>';
  o+=metal17(70,90,34,170,1,ZN17,"")+tc12(87,284,"Zn",1,13,INK13)+metal17(470,90,34,170,1,CU16,"")+tc12(487,284,"Cu",1,13,INK13);
  [[190,130],[250,200],[310,150],[170,230],[300,240]].forEach(function(p,i){o+=ci17(p[0],p[1],11,"H⁺",HP14,1.4)+(i<3?"":"");});
  [[460,0],[210,170],[330,110],[270,250]].forEach(function(p,i){});
  [[550,130],[640,180],[720,140],[600,240],[700,230]].forEach(function(p){o+=ci17(p[0],p[1],11,"H⁺",HP14,1.4);});
  o+=tc12(640,100,"",1,1,INK13);
  /* Zn: Zn²⁺ が出て、e⁻ が H⁺ へ */
  [[0,0],[1,1],[2,2]].forEach(function(z,i){var t=16+i*7;o+=G(t,ko(t+4,'<g class="tr1" style="--mx:30px;--my:0px;--dur:3s;--d:'+t+'s">'+'<circle cx="112" cy="'+(130+i*45)+'" r="9" style="fill:'+EC16+';stroke:var(--ink)"/><text x="112" y="'+(133.8+i*45)+'" text-anchor="middle" style="font:700 9px var(--sans)">e⁻</text></g>'));});
  [[0,150],[1,195],[2,240]].forEach(function(z,i){var t=18+i*7;o+=G(t,'<g class="tr1" style="--mx:'+(10+i*4)+'px;--my:0px;--dur:3s;--d:'+t+'s"><circle cx="124" cy="'+z[1]+'" r="12" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><text x="124" y="'+(z[1]+4)+'" text-anchor="middle" style="font:700 9.5px var(--sans)">Zn²⁺</text></g>');});
  [[190,130],[250,200],[170,230]].forEach(function(p,i){var t=30+i*3;o+=G(t,'<g class="mv" style="--mx:0px;--my:-70px;--dur:2.8s;--d:'+t+'s"><circle cx="'+(p[0]+(i-1)*14)+'" cy="'+(p[1]-10)+'" r="9" style="fill:#EAF6FB;stroke:var(--ink);stroke-width:1.4"/><text x="'+(p[0]+(i-1)*14)+'" y="'+(p[1]-6.5)+'" text-anchor="middle" style="font:700 9px var(--sans)">H₂</text></g>');});
  o+=tc12(200,306,"Zn → Zn²⁺ + 2e⁻(酸化)  ・  2H⁺ + 2e⁻ → H₂(還元)",34,12.5,INK13);
  o+=G(54,'<path d="M590 150 l90 70 M680 150 l-90 70" style="stroke:'+BL13+';stroke-width:6;stroke-linecap:round;opacity:.8"/>')+tc12(600,306,"変化なし(H₂ は発生しない)",56,13.5,BL13);
  return o;}},
/* 5 酸化力の強い酸 */
{d:68,caps:[[0,"イオン化傾向が水素より小さい銅、水銀、銀は、塩酸や希硫酸には溶けません。"],[10,"しかし、硝酸や熱濃硫酸のような、酸化力の強い酸には溶けます。この酸では、H⁺ ではなく、硝酸イオンや硫酸が、電子を受け取ります。"],[30,"白金と金は、ほとんどの酸に溶けませんが、濃硝酸と濃塩酸を 1 対 3 で混ぜた、王水には溶けます。"],[46,"また、アルミニウム、鉄、ニッケルは、濃硝酸には、表面にち密な酸化被膜ができて、溶けません。この状態を不動態といいます。"]],
 svg:function(){var o="",w=36,x0=(800-17*w-16*3)/2;o+=row17(52,.4,3,w,40,15);
  o+=G(10,'<rect x="40" y="116" width="350" height="164" rx="12" style="fill:'+CC17+';fill-opacity:.1;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(215,142,"Cu ・ Hg ・ Ag",10.2,17,CC17)+tc12(215,170,"酸化力の強い酸に溶ける",10.4,15,INK13)+tc12(215,198,"硝酸 HNO₃ ・ 熱濃硫酸",10.6,15,RD13)+tc12(215,232,"Cu + 4HNO₃(濃)",12,15,INK13)+tc12(215,254,"→ Cu(NO₃)₂ + 2NO₂ + 2H₂O",12.2,15,INK13);
  o+=G(30,'<rect x="410" y="116" width="170" height="164" rx="12" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(495,142,"Pt ・ Au",30.2,17,OR13)+tc12(495,172,"王水だけに",30.4,15,INK13)+tc12(495,194,"溶ける",30.4,15,INK13)+tc12(495,230,"濃HNO₃ : 濃HCl",31,13,INK13)+tc12(495,252,"= 1 : 3",31.2,15,RD13);
  o+=G(46,'<rect x="590" y="116" width="180" height="164" rx="12" style="fill:'+CB17+';fill-opacity:.1;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(680,142,"Al ・ Fe ・ Ni",46.2,17,CB17)+tc12(680,172,"濃硝酸には",46.4,15,INK13)+tc12(680,194,"溶けない",46.4,15,INK13)+tc12(680,232,"不動態",47,17,RD13)+tc12(680,254,"(ち密な酸化被膜)",47.2,13,"var(--muted)");
  return o;}},
/* 5b 溶ける境界 */
{d:74,caps:[[0,"どの金属が、何に溶けるかは、イオン化列の境界で整理できます。"],[8,"常温の水と反応するのは、ナトリウムまで。熱水とも反応するのは、マグネシウムまで。高温の水蒸気とも反応するのは、鉄までです。"],[26,"水素の位置が、次の境界です。鉛までの、水素より左の金属は、希塩酸や希硫酸に溶けます。ただし、鉛は、水に溶けにくい塩化鉛(Ⅱ)や硫酸鉛(Ⅱ)ができて、表面をおおうため、実際には溶けにくくなります。"],[46,"硝酸や熱濃硫酸のような、酸化力の強い酸を使うと、銀まで溶けます。"],[56,"最後に、王水を使うと、白金や金まで、すべての金属が溶けます。"],[66,"右にいくほど、強い条件が必要になります。"]],
 svg:function(){var o="",x0=70,w=36,st=39,R=[["常温の水(Na まで)",3,"#E8793B",10],["熱水(Mg まで)",4,"#E8A23B",14],["高温の水蒸気(Fe まで)",7,"#C9A227",18],["希塩酸・希硫酸(Pb まで・△)",10,"#6DAA4A",26],["硝酸・熱濃硫酸(Ag まで)",14,"#3F7FD0",46],["王水(Au まで・すべて)",16,"#8A6FD0",56]];
  IL17.forEach(function(m,i){o+=chip17(x0+i*st,48,w,40,m[0],.4+i*.1,GC17[m[1]],15,m[1]==3);});
  R.forEach(function(r,i){var y=98+i*33,e=x0+r[1]*st+w,t=r[3];
   o+=G(t,'<rect x="'+x0+'" y="'+y+'" width="'+(e-x0)+'" height="27" rx="8" style="fill:'+r[2]+';fill-opacity:.25;stroke:'+r[2]+';stroke-width:2"/><line x1="'+e+'" y1="92" x2="'+e+'" y2="'+(y+27)+'" style="stroke:'+r[2]+';stroke-width:2.2;stroke-dasharray:4 3"/>');
   o+=tc12(x0+8,y+19,r[0],t+.2,13,INK13,"start");});
  o+=G(30,'<rect x="70" y="294" width="660" height="26" rx="13" style="fill:'+RD13+';fill-opacity:.14;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(400,312,"△ 鉛 Pb:難溶性の PbCl₂・PbSO₄ が表面をおおい、溶けにくい",30.3,14,RD13)+tc12(70+10*39+36-18,44,"△",30,15,RD13);
  return o;}},
/* 6 金属の析出 */
{d:76,caps:[[0,"イオン化傾向の差を使うと、水溶液中での金属どうしの反応も、予想できます。"],[8,"硫酸銅(Ⅱ)水溶液に、亜鉛板を入れます。イオン化傾向の大きい亜鉛が、電子を放して Zn²⁺ になり、水溶液に溶けだします。"],[26,"その電子を、水溶液中の Cu²⁺ が受け取って、銅 Cu になり、亜鉛板の表面に析出します。"],[40,"Cu²⁺ が減るので、水溶液の青色は、うすくなります。"],[50,"このように、イオン化傾向の大きい金属は、小さい金属の陽イオンに電子を渡して、その金属を析出させます。"],[66,"逆に、銅板を硫酸亜鉛水溶液に入れても、何も起こりません。"]],
 svg:function(){var o="",ionS=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="13" style="fill:'+CUI17+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font:700 10px var(--sans)">Cu²⁺</text>';};
  o+=beaker17(30,80,380,200,.6,"#BFD9F2")+G(40,'<rect x="30" y="80" width="380" height="200" rx="10" style="fill:#fff;fill-opacity:.5"/>')+metal17(200,76,30,196,1,ZN17,"")+tc12(215,300,"Zn 板",1,13,INK13)+tc12(220,64,"硫酸銅(Ⅱ)水溶液(青色)",.6,14,CC17);
  [[90,140,1,16],[90,230,1,21],[350,150,-1,26],[350,240,-1,31]].forEach(function(p){var t=p[3],dx=p[2]>0?92:-108;
    o+=G(.8,ko(t,ionS(p[0],p[1])))+G(t,ko(t+2.8,'<g class="tr1" style="--mx:'+dx+'px;--my:0px;--dur:2.6s;--d:'+t+'s">'+ionS(p[0],p[1])+'</g>'))+G(t+2.6,'<circle cx="'+(p[2]>0?196:234)+'" cy="'+p[1]+'" r="9" style="fill:'+CU16+';stroke:var(--ink);stroke-width:1.3"/>');
    o+=G(t-4,'<g class="tr1" style="--mx:'+(p[2]>0?-48:48)+'px;--my:0px;--dur:3s;--d:'+(t-4)+'s"><circle cx="'+(p[2]>0?190:240)+'" cy="'+(p[1]-34)+'" r="12" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><text x="'+(p[2]>0?190:240)+'" y="'+(p[1]-30)+'" text-anchor="middle" style="font:700 9.5px var(--sans)">Zn²⁺</text></g>');});
  o+=tc12(600,100,"Zn → Zn²⁺ + 2e⁻",14,20,RD13)+tc12(600,122,"酸化(Zn は還元剤)",14.4,13,RD13)+tc12(600,158,"Cu²⁺ + 2e⁻ → Cu",28,20,BL13)+tc12(600,180,"還元(Cu²⁺ は酸化剤)",28.4,13,BL13)+tc12(600,214,"Zn + Cu²⁺ → Zn²⁺ + Cu",44,19,OR13);
  o+=pill13(440,226,330,"イオン化傾向 Zn > Cu だから反応する",50,14,OR13)+pill13(440,266,330,"Cu 板 + ZnSO₄ 水溶液 → 変化なし",66,14,CC17);
  return o;}}
];
addHd2(L17,1,[[0,62,"イオン化傾向とは"]]);addHd2(L17,2,[[0,64,"イオン化列"]]);addHd2(L17,3,[[0,72,"水・空気との反応"]]);addHd2(L17,4,[[0,80,"酸との反応"]]);addHd2(L17,5,[[0,68,"酸化力の強い酸"]]);addHd2(L17,6,[[0,68,"溶ける境界"]]);addHd2(L17,7,[[0,76,"金属の析出"]]);
/* 7 問いかけ */
askAdd(L17,ask({ans:"Cu が析出し Fe が溶ける",q:"硫酸銅(Ⅱ)水溶液に、鉄くぎを入れました。|鉄くぎの表面と水溶液に、どんな変化が起こるでしょうか。",cap:"硫酸銅(Ⅱ)水溶液に、鉄くぎを入れました。鉄くぎの表面と水溶液に、どんな変化が起こるでしょうか。イオン化列で、鉄と銅の位置を比べて考えてみましょう。",
 ac:"答えは、鉄が Fe²⁺ になって溶け、くぎの表面に、赤い銅が析出する、です。イオン化傾向は Fe のほうが Cu より大きいからです。Cu²⁺ が減るので、水溶液の青色もうすくなります。",
 figQ:function(r){var o="";o+=beaker17(60,140,300,150,.8,"#BFD9F2")+metal17(190,124,26,150,1,"#8B7D6B","")+tc12(203,310,"Fe くぎ",1,13,INK13)+tc12(120,176,"硫酸銅(Ⅱ)",1.4,13,CC17)+tc12(120,194,"水溶液",1.4,13,CC17)+tc12(260,116,"?",2,26,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,176,"Fe → Fe²⁺ + 2e⁻(酸化)",r,17,RD13,"start")+tc12(40,206,"Cu²⁺ + 2e⁻ → Cu(還元)",r+2,17,BL13,"start")+tc12(40,240,"Fe + Cu²⁺ → Fe²⁺ + Cu",r+4,19,OR13,"start")+pill13(40,262,360,"イオン化傾向 Fe > Cu だから反応する",r+6,14,OR13);
   o+=metal17(500,170,24,120,r+1,"#8B7D6B","")+beaker17(450,190,150,100,r+1,"#DCEBF6")+metal17(500,170,24,120,r+1,"#8B7D6B","")+G(r+3,'<rect x="498" y="214" width="6" height="60" style="fill:'+CU16+'"/><rect x="520" y="214" width="6" height="60" style="fill:'+CU16+'"/>')+tc12(525,304,"赤い Cu が析出",r+3,13,CU16);return o;}}),8);
/* 8 まとめ */
L17.push({d:68,caps:[[0,"第17回のまとめです。"],[4,"金属が陽イオンになろうとする性質が、イオン化傾向です。大きい金属ほど、酸化されやすく、還元剤として強くはたらきます。"],[18,"大きい順に並べたものが、イオン化列です。水素より大きい金属は、希塩酸や希硫酸に溶けて、水素を発生します。"],[34,"銅、水銀、銀は、硝酸や熱濃硫酸に溶けます。このとき、硝酸は NO₂ や NO に、熱濃硫酸は SO₂ に変わります。白金と金は、王水にだけ溶けます。"],[50,"イオン化傾向の大きい金属は、小さい金属の陽イオンから、その金属を析出させます。"],[58,"イオン化傾向を数値で表した、標準電極電位は、補17でくわしく扱います。"]],
 svg:function(){var R=[["イオン化傾向","金属が陽イオンになろうとする性質 ・ 大きい = 酸化されやすい(還元剤)",4],["イオン化列","Li K Ca Na Mg Al Zn Fe Ni Sn Pb (H₂) Cu Hg Ag Pt Au",18],["酸との反応","H₂ より左 → 希酸に溶ける ・ Cu Hg Ag → 硝酸・熱濃硫酸 ・ Pt Au → 王水",34],["金属の析出","大きい金属 + 小さい金属の陽イオン → 小さい金属が析出",46]],o="";
  R.forEach(function(r,i){var y=44+i*54;o+=cardR(24,y,752,46,r[2])+tt(40,y+29,r[0],r[2]+.2,17,"nm","start")+tt(180,y+28,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,278,500,"標準電極電位 → 補17 で くわしく",52,15,OR13);return o;}});
/* ========== 第17回 追加: 硝酸・熱濃硫酸の半反応式 ========== */
function bk17(x,y,w,h,gas,t,gcol,lab){var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:#8EC9F0;fill-opacity:.55;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x+w*.4)+'" y="'+(y-8)+'" width="9" height="'+(h-6)+'" rx="2" style="fill:#C8683A;stroke:var(--ink);stroke-width:1.2"/>');
  [0,1.1,2.2].forEach(function(d,i){o+=dot18(x+12+i*(w-24)/2,y+h-8,5,gcol,t+.5+d,(i-1)*5,-(h+16),2.8,"",0);});
  return o;}
var L17B=[
{d:76,caps:[[0,"酸化力の強い酸が、金属を溶かすしくみを、半反応式で見ましょう。"],[8,"銅は、どの酸でも、Cu → Cu²⁺ + 2e⁻ と、電子を放します。酸のほうが、この電子を受け取ります。"],[20,"濃硝酸では、硝酸イオン NO₃⁻ が、H⁺ と電子 1 個を受け取って、二酸化窒素 NO₂ になります。NO₂ は、赤褐色の気体です。"],[36,"希硝酸では、NO₃⁻ が、電子 3 個を受け取って、一酸化窒素 NO になります。NO は無色ですが、空気に触れると、すぐに NO₂ になり、赤褐色に変わります。"],[54,"熱濃硫酸では、硫酸が、電子 2 個を受け取って、二酸化硫黄 SO₂ になります。SO₂ は、無色で、刺激臭があります。"],[68,"受け取る電子の数は、酸によって、1個、3個、2個と、ちがいます。"]],
 svg:function(){var o="",R=[["濃硝酸","HNO₃","NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O","Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O","e⁻ 1個","#B5533C","赤褐色の NO₂",20],["希硝酸","HNO₃","NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O","3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O","e⁻ 3個","#DDE6EE","無色の NO(空気中で赤褐色)",36],["熱濃硫酸","H₂SO₄","H₂SO₄ + 2H⁺ + 2e⁻ → SO₂ + 2H₂O","Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O","e⁻ 2個","#EEF1F4","無色の SO₂(刺激臭)",54]];
  o+=G(8,tc12(400,40,"Cu → Cu²⁺ + 2e⁻(どの場合も)",8.2,15,RD13));
  R.forEach(function(r,i){var y=50+i*90,t=r[7];o+=G(t,'<rect x="20" y="'+y+'" width="760" height="82" rx="12" class="card"/>')+chip17(32,y+20,104,42,r[0],t+.1,CB17,16)+tc12(84,y+74,r[1],t+.2,12,"var(--muted)")+tc12(300,y+30,r[2],t+.5,16,BL13)+tc12(300,y+58,r[3],t+3,13,INK13)+chip17(500,y+24,70,34,r[4],t+1.5,OR13,14)+bk17(610,y+22,70,38,"",t+1,r[5],r[6])+tt(645,y+77,r[6],t+1.2,11,"hv");});
  return o;}},
{d:58,caps:[[0,"希硝酸と銅の反応式を、半反応式から、つくってみましょう。"],[8,"銅は、Cu → Cu²⁺ + 2e⁻。希硝酸は、NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O です。"],[20,"電子の数をそろえるため、銅の式を 3 倍、硝酸の式を 2 倍して、足し合わせます。"],[32,"すると、イオン反応式 3Cu + 2NO₃⁻ + 8H⁺ → 3Cu²⁺ + 2NO + 4H₂O ができます。"],[44,"最後に、両辺に、NO₃⁻ を 6 個ずつ加えると、化学反応式になります。"]],
 svg:function(){var o="";
  o+=G(8,'<rect x="24" y="44" width="752" height="48" rx="10" class="card"/>')+tc12(60,76,"①",8.2,18,RD13)+eq13([["Cu",INK13,8.4],["→",OR13,8.6],["Cu²⁺",INK13,8.8],["+",INK13,9],["2e⁻",RD13,9.2]],22,300,76,12)+G(20,'<rect x="540" y="52" width="86" height="32" rx="16" style="fill:'+RD13+'"/>')+tc12(583,74,"× 3",20.2,16,"#fff");
  o+=G(10,'<rect x="24" y="100" width="752" height="48" rx="10" class="card"/>')+tc12(60,132,"②",10.2,18,BL13)+eq13([["NO₃⁻",INK13,10.4],["+",INK13,10.5],["4H⁺",INK13,10.6],["+",INK13,10.7],["3e⁻",BL13,10.8],["→",OR13,10.9],["NO",INK13,11],["+",INK13,11.1],["2H₂O",INK13,11.2]],20,360,132,10)+G(21,'<rect x="680" y="108" width="86" height="32" rx="16" style="fill:'+BL13+'"/>')+tc12(723,130,"× 2",21.2,16,"#fff");
  o+=G(32,'<rect x="24" y="162" width="752" height="62" rx="10" style="fill:'+OR13+';fill-opacity:.1;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(60,200,"①×3 + ②×2",32.2,14,OR13,"start")+eq13([["3Cu",INK13,32.4],["+",INK13,32.5],["2NO₃⁻",INK13,32.6],["+",INK13,32.7],["8H⁺",INK13,32.8],["→",OR13,32.9],["3Cu²⁺",INK13,33],["+",INK13,33.1],["2NO",INK13,33.2],["+",INK13,33.3],["4H₂O",INK13,33.4]],19,450,203,8);
  o+=G(44,'<rect x="24" y="236" width="752" height="78" rx="10" class="card"/>')+tc12(60,262,"③ 両辺に 6NO₃⁻ を加える",44.2,14,"var(--muted)","start")+eq13([["3Cu",INK13,44.6],["+",INK13,44.7],["8HNO₃",INK13,44.8],["→",OR13,44.9],["3Cu(NO₃)₂",INK13,45],["+",INK13,45.1],["2NO",INK13,45.2],["+",INK13,45.3],["4H₂O",INK13,45.4]],21,400,298,10);
  return o;}}
];
(function(){var at=L17.findIndex(function(s){return s.caps[0][1].indexOf("イオン化傾向が水素より小さい銅")==0;})+1;L17.splice.apply(L17,[at,0].concat(L17B));addHd2(L17,at,[[0,76,"硝酸・硫酸の半反応式"]]);addHd2(L17,at+1,[[0,58,"希硝酸と銅の反応式"]]);})();
/* ========== 補17 標準電極電位 ========== */
var EP17=[["Li",-3.04,0],["K",-2.93,0],["Ca",-2.87,0],["Na",-2.71,0],["Mg",-2.37,1],["Al",-1.66,1],["Zn",-0.76,1],["Fe",-0.44,1],["Ni",-0.26,1],["Sn",-0.14,1],["Pb",-0.13,1],["H₂",0,3],["Cu",0.34,2],["Hg",0.85,2],["Ag",0.80,2],["Pt",1.18,2],["Au",1.50,2]];
function sg17(v){return (v>0?"+":v<0?"−":"")+Math.abs(v).toFixed(2);}
var L17S=[
{d:6,caps:[[0,"補足として、イオン化傾向を数値で表す、標準電極電位を見ていきます。"]],svg:title1("標準電極電位 ― イオン化傾向を数値で表す")},
/* 1 電位とは */
{d:54,caps:[[0,"イオン化傾向は、金属の順番しか教えてくれません。電子を放しやすいか、受け取りやすいかを、数値で表したものが、標準電極電位です。"],[16,"Mⁿ⁺ + ne⁻ → M の反応で、電子を受け取りやすいほど、電位は大きくなります。"],[30,"電位が大きいほど、還元されやすい、つまり、酸化剤として強くはたらきます。電位が小さいほど、酸化されやすい、つまり、還元剤として強くはたらきます。"],[46,"電位の単位は、ボルト V です。"]],
 svg:function(){var o="",Y=function(e){return 80+(1.0-e)*120;},M=[["Cu²⁺ + 2e⁻ → Cu","+0.34 V",0.34,CC17,10],["2H⁺ + 2e⁻ → H₂","0 V",0,"#888",14],["Zn²⁺ + 2e⁻ → Zn","−0.76 V",-0.76,CB17,18]];
  o+=G(.6,'<line x1="150" y1="60" x2="150" y2="320" style="stroke:var(--ink);stroke-width:2.4"/>')+a10(150,320,150,56,1,INK13,3);
  M.forEach(function(m){var y=Y(m[2]);o+=G(m[4],'<circle cx="150" cy="'+y+'" r="9" style="fill:'+m[3]+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(180,y+5,m[0]+"  "+m[1],m[4]+.2,18,m[3]==="#888"?INK13:m[3],"start");});
  o+=tc12(120,70,"大",.8,20,BL13,"end")+tc12(120,310,"小",.8,20,RD13,"end");
  o+=G(30,'<rect x="470" y="70" width="290" height="70" rx="12" style="fill:'+BL13+';fill-opacity:.14;stroke:'+BL13+';stroke-width:1.8"/>')+tc12(615,100,"還元されやすい",30.2,18,BL13)+tc12(615,126,"= 酸化剤として強い",30.4,15,BL13);
  o+=G(34,'<rect x="470" y="220" width="290" height="70" rx="12" style="fill:'+RD13+';fill-opacity:.14;stroke:'+RD13+';stroke-width:1.8"/>')+tc12(615,250,"酸化されやすい",34.2,18,RD13)+tc12(615,276,"= 還元剤として強い",34.4,15,RD13);
  return o;}},
/* 2 標準水素電極 */
{d:56,caps:[[0,"電位は、基準との差として表します。基準は、標準水素電極で、その電位を 0 V と決めます。"],[14,"白金 Pt の電極を、水素イオン H⁺ が 1 mol/L の水溶液に入れ、1 気圧の水素 H₂ を吹きこみます。温度は 25 ℃ です。"],[32,"白金は、水素が H⁺ になる反応や、H⁺ が水素になる反応を助けるだけで、自分は変化しません。"],[44,"2H⁺ + 2e⁻ ⇌ H₂ の電位が 0 V です。"]],
 svg:function(){var o="",k;
  o+=beaker17(300,110,260,180,.6)+G(1,'<rect x="418" y="60" width="14" height="150" rx="3" style="fill:#EEF3F8;stroke:var(--ink);stroke-width:1.6"/><rect x="408" y="170" width="34" height="76" rx="3" style="fill:#444;stroke:var(--ink);stroke-width:1.6"/>');
  o+=tc12(425,50,"H₂ 1 気圧",1.2,15,BL13)+tc12(425,264,"Pt",1.6,15,"#fff").replace('fill','fill')+tc12(250,150,"白金 Pt の電極",2,14,INK13,"end")+a10(256,152,404,196,2.2,"#888",2);
  [[330,140],[360,200],[500,150],[520,230],[330,250]].forEach(function(p,i){o+=ci17(p[0],p[1],11,"H⁺",HP14,3+i*.2);});
  for(k=0;k<4;k++)o+=G(8+k,'<g class="mv" style="--mx:'+(k%2?8:-8)+'px;--my:-60px;--dur:2.4s;--d:'+(8+k*.6)+'s"><circle cx="'+(416+k*5)+'" cy="168" r="6" style="fill:#EAF6FB;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=tc12(430,314,"H⁺ 1 mol/L ・ 25 ℃",4,14,INK13);
  o+=G(40,'<rect x="590" y="120" width="190" height="90" rx="12" style="fill:'+OR13+';fill-opacity:.16;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(685,150,"2H⁺ + 2e⁻ ⇌ H₂",40.2,16,INK13)+tc12(685,184,"E° = 0 V",40.4,22,OR13);
  return o;}},
/* 3 一覧 */
{d:70,caps:[[0,"おもな金属の標準電極電位を、水素を基準に並べました。"],[8,"電位の小さい順に並べると、イオン化列と、ほぼ同じ順番になります。"],[28,"水素より電位が小さい金属は、酸の H⁺ を還元して、水素を発生させます。"],[44,"水素より電位が大きい銅や銀などは、酸の H⁺ を還元できないので、希塩酸には溶けません。"],[58,"ただし、水銀と銀のように、電位の順が、イオン化列と少し入れかわるものもあります。"]],
 svg:function(){var o="",x0=520,sc=125,h=17,y0=44;
  o+=G(.5,'<line x1="'+x0+'" y1="'+(y0-4)+'" x2="'+x0+'" y2="'+(y0+17*h)+'" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:4 3"/>')+tc12(x0,y0-8,"0 V",.6,12,INK13);
  EP17.forEach(function(m,i){var y=y0+i*h,e=m[1],t=1+i*.35,col=GC17[m[2]],bw=Math.abs(e)*sc;
   o+=tc12(130,y+h-5,m[0],t,13,INK13,"end");
   o+=G(t,'<rect x="'+(e<0?x0-bw:x0)+'" y="'+(y+2)+'" width="'+Math.max(bw,2)+'" height="'+(h-4)+'" rx="3" style="fill:'+col+';fill-opacity:.55;stroke:'+col+';stroke-width:1.4"/>');
   o+=e<0?tc12(x0+6,y+h-5,sg17(e),t+.1,12,INK13,"start"):e>0?tc12(x0-6,y+h-5,sg17(e),t+.1,12,INK13,"end"):tc12(x0+6,y+h-5,"0.00",t+.1,12,INK13,"start");});
  o+=G(28,'<rect x="140" y="'+(y0-2)+'" width="'+(x0-140-8)+'" height="'+(11*h)+'" rx="6" style="fill:none;stroke:'+RD13+';stroke-width:1.6;stroke-dasharray:5 4"/>')+tc12(650,y0+4*h,"水素より小さい → 酸に溶ける",28.2,14,RD13);
  o+=G(44,'<rect x="'+(x0+4)+'" y="'+(y0+12*h-2)+'" width="250" height="'+(5*h+2)+'" rx="6" style="fill:none;stroke:'+BL13+';stroke-width:1.6;stroke-dasharray:5 4"/>')+tc12(x0+160,y0+9*h,"水素より大きい → 希酸に溶けない",44.2,13.5,BL13);
  return o;}},
/* 4 反応が起こるか */
{d:64,caps:[[0,"標準電極電位を使うと、酸化還元反応が起こるかどうかを、予想できます。"],[8,"硫酸銅(Ⅱ)水溶液に亜鉛板を入れる場合を考えます。Cu²⁺ の電位は +0.34 V、Zn²⁺ の電位は −0.76 V です。"],[24,"電位が高いほうの酸化剤、Cu²⁺ が、電位が低いほうの還元剤、Zn から、電子を受け取ります。よって、Zn + Cu²⁺ → Zn²⁺ + Cu の反応が起こります。"],[42,"電位の差、0.34 − (−0.76) = 1.10 V が、この反応の起電力です。この反応を利用した電池が、ダニエル電池です。"],[56,"逆の、Cu + Zn²⁺ → Cu²⁺ + Zn は、電位の高低が逆なので、起こりません。"]],
 svg:function(){var o="",Y=function(e){return 90+(0.5-e)*150;},y1=Y(0.34),y2=Y(-0.76);
  o+=G(.6,'<line x1="150" y1="60" x2="150" y2="320" style="stroke:var(--ink);stroke-width:2.2"/>')+tc12(120,70,"高",.8,18,BL13,"end")+tc12(120,310,"低",.8,18,RD13,"end");
  o+=G(8,'<circle cx="150" cy="'+y1+'" r="10" style="fill:'+CC17+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(178,y1+5,"Cu²⁺/Cu  +0.34 V",8.2,17,CC17,"start")+G(10,'<circle cx="150" cy="'+y2+'" r="10" style="fill:'+CB17+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(178,y2+5,"Zn²⁺/Zn  −0.76 V",10.2,17,CB17,"start");
  o+=a10(130,y2-14,130,y1+14,24,OR13,3)+tc12(100,(y1+y2)/2+5,"e⁻",24.2,16,OR13,"end");
  o+=G(42,'<path d="M360 '+y1+' L376 '+y1+' L376 '+y2+' L360 '+y2+'" style="fill:none;stroke:'+OR13+';stroke-width:2.4"/>')+tc12(392,(y1+y2)/2+6,"差 1.10 V",42.2,18,OR13,"start");
  o+=tc12(570,100,"Zn + Cu²⁺ → Zn²⁺ + Cu",24.4,19,INK13)+tc12(570,128,"起こる ○",24.6,17,BL13)+tc12(570,206,"Cu + Zn²⁺ → Cu²⁺ + Zn",56,19,INK13)+tc12(570,234,"起こらない ×",56.2,17,RD13);
  o+=tc12(570,170,"電位が高い酸化剤が、低い還元剤から奪う",12,13,"var(--muted)");
  return o;}},
/* 5 酸化剤の強さ */
{d:64,caps:[[0,"酸化剤についても、電位が大きいほど、強い酸化剤です。"],[8,"過酸化水素、過マンガン酸イオン、二クロム酸イオンなどは、電位が大きく、強い酸化剤です。"],[24,"電位の大きい酸化剤は、電位の小さい還元剤を酸化できます。たとえば、Fe³⁺ は I⁻ を酸化して I₂ にしますが、I₂ は Fe²⁺ を酸化できません。"],[44,"また、MnO₄⁻ は Cl⁻ を酸化できるので、COD の測定では、Cl⁻ を先に取りのぞく必要があるのです。"]],
 svg:function(){var R=[["H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O",1.78],["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",1.51],["Cl₂ + 2e⁻ → 2Cl⁻",1.36],["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O",1.33],["O₂ + 4H⁺ + 4e⁻ → 2H₂O",1.23],["Fe³⁺ + e⁻ → Fe²⁺",0.77],["I₂ + 2e⁻ → 2I⁻",0.54]],o="",x0=400,sc=190;
  R.forEach(function(r,i){var y=54+i*34,t=3+i*.8;o+=tc12(x0-8,y+20,r[0],t,13,INK13,"end")+G(t,'<rect x="'+x0+'" y="'+(y+3)+'" width="'+(r[1]*sc*0.9)+'" height="24" rx="5" style="fill:'+(i<5?BL13:OR13)+';fill-opacity:.4;stroke:'+(i<5?BL13:OR13)+';stroke-width:1.6"/>')+tc12(x0+r[1]*sc*0.9+8,y+21,"+"+r[1].toFixed(2)+" V",t+.1,14,INK13,"start");});
  o+=G(24,'<rect x="40" y="296" width="720" height="28" rx="14" style="fill:'+OR13+';fill-opacity:.18"/>')+tc12(400,316,"2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ は起こる(0.77 > 0.54)・ 逆は起こらない",24.3,14.5,OR13);
  return o;}},
/* 6 例外 */
{d:68,caps:[[0,"標準電極電位や、イオン化傾向の順番だけでは、説明できない場合もあります。"],[8,"鉛 Pb は、電位が −0.13 V で、水素より小さいのですが、希塩酸や希硫酸には、溶けにくくなります。水に溶けにくい PbCl₂ や PbSO₄ が表面をおおうからです。"],[26,"アルミニウム Al は、電位が −1.66 V と、とても小さいのに、空気中で安定です。表面にち密な酸化被膜ができて、内部を守るからです。"],[44,"また、水銀 Hg と銀 Ag は、電位では Hg が大きく、イオン化列とは、順が入れかわります。"],[58,"電位は、反応が起こる向きを教えてくれますが、反応の速さや、表面の状態までは、教えてくれません。"]],
 svg:function(){var o="";
  o+=cardR(24,60,240,230,8)+cardR(280,60,240,230,26)+cardR(536,60,240,230,44);
  o+=tc12(144,92,"鉛 Pb",8.2,20,INK13)+tc12(144,118,"−0.13 V < 0",8.4,15,RD13)+G(14,'<rect x="104" y="140" width="80" height="90" rx="6" style="fill:#9AA7B5;stroke:var(--ink);stroke-width:1.6"/><rect x="98" y="134" width="92" height="102" rx="10" style="fill:none;stroke:'+BL13+';stroke-width:3;stroke-dasharray:5 3"/>')+tc12(144,260,"PbCl₂・PbSO₄ が表面をおおう",16,12.5,BL13)+tc12(144,278,"→ 溶けにくい",16.2,13,RD13);
  o+=tc12(400,92,"アルミニウム Al",26.2,20,INK13)+tc12(400,118,"−1.66 V(とても小さい)",26.4,15,RD13)+G(32,'<rect x="360" y="140" width="80" height="90" rx="6" style="fill:#C8CDD3;stroke:var(--ink);stroke-width:1.6"/><rect x="356" y="136" width="88" height="98" rx="8" style="fill:none;stroke:#E8793B;stroke-width:4"/>')+tc12(400,260,"Al₂O₃ のち密な被膜",36,13,OR13)+tc12(400,278,"→ 内部を守る",36.2,13,RD13);
  o+=tc12(656,92,"Hg と Ag",44.2,20,INK13)+tc12(656,128,"Hg²⁺/Hg  +0.85 V",44.4,16,CC17)+tc12(656,156,"Ag⁺/Ag  +0.80 V",46,16,CC17)+tc12(656,196,"イオン化列では Cu Hg Ag",48,13.5,INK13)+tc12(656,222,"電位では Ag < Hg",50,13.5,RD13)+tc12(656,266,"順が少し入れかわる",52,14,OR13);
  return o;}},
{d:44,caps:[[0,"補17のまとめです。"],[4,"標準電極電位は、標準水素電極を 0 V としたときの、電子の受け取りやすさを表す数値です。大きいほど酸化剤として強く、小さいほど還元剤として強くはたらきます。"],[24,"電位が高い酸化剤は、電位が低い還元剤から、電子を奪います。電位の差が、起電力になります。"],[38,"ただし、難溶性の塩や酸化被膜などで、実際の反応は変わることがあります。"]],
 svg:function(){var R=[["標準電極電位","H⁺/H₂ を 0 V とした、電子の受け取りやすさ",4],["大きい・小さい","大きい = 酸化剤として強い ・ 小さい = 還元剤として強い",4.4],["反応の予想","電位が高い酸化剤 + 低い還元剤 → 反応が起こる",24],["例外","Pb(難溶性の塩)・Al(酸化被膜)・Hg と Ag(順の入れかわり)",38]],o="";
  R.forEach(function(r,i){var y=48+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,18,"nm","start")+tt(210,y+31,r[1],r[2]+.5,14,"cl","start");});return o;}}
];
addHd2(L17S,1,[[0,54,"標準電極電位とは"]]);addHd2(L17S,2,[[0,56,"標準水素電極"]]);addHd2(L17S,3,[[0,70,"標準電極電位の一覧"]]);addHd2(L17S,4,[[0,64,"反応が起こるか"]]);addHd2(L17S,5,[[0,64,"酸化剤の強さ"]]);addHd2(L17S,6,[[0,68,"例外と注意"]]);
/* ========== 第18回 電池 ========== */
var PB18="#6E7681",PO18="#7A4A2B",PS18="#F2F2F2";
function pl18(x,y,w,h,col,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" style="fill:'+col+';stroke:var(--ink);stroke-width:1.8"/>');}
/* 導線(板の上端 yp から ytop まで立ち上げて x1→x2)と、流れる e⁻。te=e⁻ 開始時刻 */
function wr18(t,x1,x2,ytop,yp,te){var o=G(t,'<path d="M'+x1+' '+yp+' V'+ytop+' H'+x2+' V'+yp+'" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  if(te!==undefined){o+=e18(x1,yp-6,te,0,-(yp-ytop-6),2)+e18(x1+10,ytop,te+1.4,(x2-x1-20),0,3)+e18(x2,ytop+6,te+3.4,0,(yp-ytop-6),2)+e18(x1,yp-6,te+3.2,0,-(yp-ytop-6),2)+e18(x1+10,ytop,te+4.6,(x2-x1-20),0,3);}
  return o;}
var L18=[
{d:6,caps:[[0,"第18回は、電池です。イオン化傾向を使って、電気をつくる仕組みを、見ていきましょう。"]],svg:title1("電池")},
/* 1 電池とは */
{d:60,caps:[[0,"硫酸銅水溶液に、亜鉛板を入れます。亜鉛は銅よりイオン化傾向が大きいので、亜鉛が溶けて、銅が析出します。"],[16,"このとき、亜鉛から銅イオンへ、電子が、直接わたっています。"],[26,"この電子を、導線を通して、わたすようにしたものが、電池です。"],[38,"電池で、電子が出ていく電極を、負極、電子が入っていく電極を、正極といいます。"],[50,"電池は、酸化還元反応の、エネルギーを、電気エネルギーとして、取り出す装置です。"]],
 svg:function(){var o="",i;
  o+=beaker17(30,120,330,170,.6,"#BFE3F7")+pl18(120,96,26,170,ZN17,1.4)+tc12(133,86,"Zn",1.6,15,INK13);
  [[220,170],[270,214],[310,160],[236,250]].forEach(function(p,i){o+=G(2+i*.2,'<g class="mv" style="--mx:-70px;--my:0px;--dur:3.2s;--d:'+(5+i*.6)+'s">'+ci17(p[0],p[1],13,"Cu²⁺",CUI17,0)+'</g>');});
  [[160,150],[160,200],[160,240]].forEach(function(p,i){o+=G(5+i*.5,'<g class="mv" style="--mx:50px;--my:0px;--dur:3s;--d:'+(8+i*.7)+'s">'+ci17(p[0],p[1],13,"Zn²⁺","#E3E9EF",0)+'</g>');});
  o+=tc12(195,312,"Zn → Zn²⁺ + 2e⁻ ・ Cu²⁺ + 2e⁻ → Cu",8,13,INK13)+G(16,tc12(250,114,"電子が直接わたる",16,14,OR13));
  o+=G(26,'<rect x="400" y="60" width="380" height="250" rx="12" class="card"/>')+tc12(590,86,"電子を導線にとおす",26.2,15,INK13);
  o+=pl18(430,150,26,90,ZN17,28)+pl18(724,150,26,90,CU16,28)+tc12(443,262,"Zn",28.2,15,INK13)+tc12(737,262,"Cu",28.2,15,INK13)+wr18(30,443,737,116,150,31);
  o+=G(40,chip17(412,264,100,30,"負極",40,BL13,16)+chip17(668,264,100,30,"正極",40.2,RD13,16))+G(42,tc12(443,134,"電子が出る",42,12.5,BL13)+tc12(737,134,"電子が入る",42.2,12.5,RD13));
  o+=G(50,pill13(420,284,350,"酸化還元のエネルギー → 電気エネルギー",50,13.5,OR13));
  return o;}},
/* 2 ボルタ電池 */
{d:70,caps:[[0,"最初の電池は、ボルタ電池です。うすい硫酸に、亜鉛板と、銅板を入れ、導線でつなぎます。"],[12,"亜鉛のほうが、イオン化傾向が大きいので、亜鉛が負極です。Zn は電子を出して、Zn²⁺ になって溶けます。"],[26,"電子は、導線を通って、銅板へ向かいます。"],[36,"銅板、つまり正極では、水溶液中の H⁺ が、電子を受け取って、水素 H₂ になり、気体として発生します。"],[50,"全体では、Zn + 2H⁺ → Zn²⁺ + H₂ です。起電力は、約 1.1 V です。"],[62,"なお、電流の向きは、電子の向きと、逆で、正極から負極です。"]],
 svg:function(){var o="";
  o+=beaker17(30,150,380,150,.6,"#E6F1FA")+pl18(110,100,26,170,ZN17,.8)+pl18(300,100,26,170,CU16,.8)+wr18(2,123,313,50,100,26);
  o+=G(12,chip17(40,306,100,26,"負極 Zn",12,BL13,14)+chip17(270,306,100,26,"正極 Cu",12.2,RD13,14));
  [[150,200],[160,250],[160,170]].forEach(function(p,i){o+=dot18(p[0]+10,p[1],12,"#E3E9EF",14+i*.8,-4,0,0,"",0);o+=G(14+i*.8,'<g class="mv" style="--mx:50px;--my:-6px;--dur:3.4s;--d:'+(14+i*.8)+'s">'+ci17(p[0],p[1],12,"Zn²⁺","#E3E9EF",0)+'</g>');});
  [[350,190],[372,240],[388,170]].forEach(function(p,i){o+=G(30+i*.6,'<g class="mv" style="--mx:-36px;--my:0px;--dur:3.2s;--d:'+(36+i*.6)+'s">'+ci17(p[0],p[1],11,"H⁺","#F6B8B8",0)+'</g>');});
  [[320,170],[336,216],[318,250]].forEach(function(p,i){o+=dot18(p[0]+16,p[1],8,"#DDE9F3",38+i*.9,0,-90,2.6,"H₂",8);});
  o+=G(8,'<rect x="440" y="56" width="340" height="62" rx="10" class="card"/>')+tc12(460,80,"負極 Zn",12.4,15,BL13,"start")+tc12(610,80,"Zn → Zn²⁺ + 2e⁻",12.6,17,INK13,"start")+tc12(460,106,"(酸化される)",12.8,12.5,"var(--muted)","start");
  o+=G(36,'<rect x="440" y="128" width="340" height="62" rx="10" class="card"/>')+tc12(460,152,"正極 Cu",36.2,15,RD13,"start")+tc12(610,152,"2H⁺ + 2e⁻ → H₂",36.4,17,INK13,"start")+tc12(460,178,"(還元される)",36.6,12.5,"var(--muted)","start");
  o+=G(50,pill13(440,206,340,"全体: Zn + 2H⁺ → Zn²⁺ + H₂",50,15,OR13))+G(54,tc12(610,264,"起電力 約 1.1 V",54,18,INK13));
  o+=G(62,a10(470,290,420,290,62,OR13,3))+G(62.4,tc12(620,296,"電流の向き: 正極 → 負極",62.4,14,OR13));
  return o;}},
/* 3 分極 */
{d:56,caps:[[0,"ボルタ電池には、欠点があります。使っていると、すぐに、電圧が下がってしまいます。"],[10,"正極の銅板に、発生した水素の泡が、びっしり付くからです。"],[22,"泡で、表面がおおわれると、H⁺ が電子を受け取れなくなり、電流が流れにくくなります。この現象を、分極といいます。"],[38,"分極を防ぐには、水素を酸化して取り除く、酸化剤を入れます。これを、減極剤といいます。過酸化水素水や、酸化マンガン(Ⅳ)が使われます。"]],
 svg:function(){var o="",i;
  o+=beaker17(30,130,300,160,.6,"#E6F1FA")+pl18(150,90,26,170,CU16,.8)+tc12(163,82,"Cu(正極)",1,14,INK13);
  for(i=0;i<9;i++)o+=G(12+i*.7,'<circle cx="'+(142+(i%2)*34)+'" cy="'+(150+i*12)+'" r="'+(7+(i%3))+'" style="fill:#fff;stroke:var(--ink);stroke-width:1.4;fill-opacity:.9"/>');
  o+=G(22,tc12(230,160,"H₂ の泡が付く",22,14,RD13,"start"))+G(26,tc12(250,212,"H⁺ は電子を",26,13,INK13,"start")+tc12(250,232,"受け取れない",26.2,13,INK13,"start"))+G(28,'<path d="M232 248 l-30 -10" style="stroke:'+RD13+';stroke-width:0"/>');
  o+=G(.6,'<rect x="370" y="46" width="410" height="150" rx="12" class="card"/>')+tc12(575,70,"電圧の変化",.8,15,INK13);
  o+=G(4,'<rect x="420" y="88" width="64" height="86" style="fill:'+OR13+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/>')+tc12(452,190,"はじめ",4.2,13,INK13);
  o+=G(16,'<rect x="520" y="140" width="64" height="34" style="fill:'+RD13+';fill-opacity:.8;stroke:var(--ink);stroke-width:1.4"/>')+tc12(552,190,"しばらく後",16.2,13,INK13)+G(24,tc12(660,150,"電圧が低下",24,16,RD13)+tc12(660,172,"= 分極",24.2,16,RD13));
  o+=G(36,'<rect x="370" y="212" width="410" height="100" rx="12" style="fill:'+BL13+';fill-opacity:.1;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(575,238,"減極剤(酸化剤)で H₂ を除く",36.2,16,BL13)+tc12(575,266,"H₂O₂ 水・MnO₂ など",38,15,INK13)+tc12(575,292,"H₂ + 酸化剤 → H₂O など",40,14,"var(--muted)");
  return o;}},
/* 4 ダニエル電池 */
{d:84,caps:[[0,"分極を防ぐ電池が、ダニエル電池です。"],[6,"左は、硫酸亜鉛水溶液に、亜鉛板、右は、硫酸銅水溶液に、銅板を入れ、間を、素焼き板で仕切ります。"],[20,"負極の亜鉛は、電子を出して、Zn²⁺ になって溶けます。"],[30,"電子は、導線を通って、銅板へ行き、正極では、Cu²⁺ が、電子を受け取って、銅 Cu になって、析出します。"],[46,"水素が発生しないので、分極が起こりません。"],[54,"反応が進むと、左は、Zn²⁺ が増えて、プラスに、右は、Cu²⁺ が減って、マイナスに、かたよります。"],[68,"そこで、素焼き板を通って、イオンが移動して、かたよりを打ち消します。そのため、電流が、流れ続けます。起電力は、約 1.1 V です。"]],
 svg:function(){var o="";
  o+=beaker17(40,136,340,164,.6,"#EDEFF2")+beaker17(380,136,340,164,.6,"#BFE3F7")+G(.8,'<rect x="372" y="132" width="16" height="170" style="fill:#D9C7A8;stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 3"/>')+tc12(380,322,"素焼き板",1,12.5,"var(--muted)");
  o+=pl18(150,92,26,170,ZN17,1.2)+pl18(560,92,26,170,CU16,1.2)+tc12(110,288,"ZnSO₄ aq",1.6,13,INK13)+tc12(650,288,"CuSO₄ aq",1.6,13,INK13);
  o+=wr18(8,163,573,56,92,32)+G(14,chip17(50,304,110,24,"負極 Zn",14,BL13,13)+chip17(600,304,110,24,"正極 Cu",14.2,RD13,13));
  o+=G(20,tc12(188,126,"Zn → Zn²⁺ + 2e⁻",20,14,INK13,"start"))+G(30,tc12(400,126,"Cu²⁺ + 2e⁻ → Cu",30,14,INK13,"start"));
  [[210,200],[222,240]].forEach(function(p,i){o+=G(21+i*.8,'<g class="mv" style="--mx:50px;--my:0px;--dur:3.4s;--d:'+(21+i*.8)+'s">'+ci17(p[0],p[1],12,"Zn²⁺","#E3E9EF",0)+'</g>');});
  [[500,190],[520,236],[640,214]].forEach(function(p,i){o+=G(31+i*.8,'<g class="mv" style="--mx:'+(p[0]>600?-60:-30)+'px;--my:0px;--dur:3.4s;--d:'+(32+i*.8)+'s">'+ci17(p[0],p[1],12,"Cu²⁺",CUI17,0)+'</g>');});
  o+=G(54,tc12(290,162,"+ にかたよる",54,13,RD13)+tc12(660,162,"− にかたよる",54.2,13,BL13));
  [[420,196],[430,238]].forEach(function(p,i){o+=G(68+i,'<g class="mv" style="--mx:-70px;--my:0px;--dur:3.6s;--d:'+(68+i*1.2)+'s">'+ci17(p[0],p[1],12,"SO₄²⁻","#F5E6A8",0)+'</g>');});
  o+=G(70,tc12(380,126,"← SO₄²⁻ が移動",70,12.5,OR13));
  return o;}},
/* 5 問いかけは askAdd で index 5 に挿入 */
/* 5(→6) 電池式と質量変化 */
{d:64,caps:[[0,"電池の構成は、電池式で表します。負極を左、正極を右に書き、間の縦線は、物質の境目です。"],[16,"ダニエル電池は、(−) Zn | ZnSO₄ aq | CuSO₄ aq | Cu (+) です。"],[28,"反応の量を、考えましょう。亜鉛 Zn 6.5 g は、0.10 mol で、溶けると、電子を 0.20 mol 出します。"],[44,"電子 0.20 mol で、Cu²⁺ が、0.10 mol 還元されるので、銅 Cu 6.4 g が析出します。"],[56,"亜鉛板は軽くなり、銅板は重くなります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="40" y="46" width="720" height="72" rx="14" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(400,92,"(−) Zn | ZnSO₄ aq | CuSO₄ aq | Cu (+)",16,26,INK13);
  o+=G(28,chip17(40,150,150,56,"Zn 6.5 g",28,CB17,18)+tc12(115,226,"0.10 mol",28.4,14,INK13))+G(32,a10(196,178,266,178,32,OR13,3)+tc12(231,166,"溶ける",32.2,13,OR13));
  o+=G(34,chip17(270,150,160,56,"e⁻ 0.20 mol",34,EC16,18))+G(40,tc12(350,226,"Zn → Zn²⁺ + 2e⁻",40,13,INK13));
  o+=G(44,a10(436,178,506,178,44,OR13,3)+tc12(471,166,"還元",44.2,13,OR13))+G(46,chip17(510,150,130,56,"Cu 6.4 g",46,CU16,18)+tc12(575,226,"0.10 mol",46.3,14,INK13));
  o+=G(56,'<rect x="60" y="250" width="320" height="52" rx="12" class="card"/><rect x="420" y="250" width="320" height="52" rx="12" class="card"/>')+tc12(220,284,"Zn 板: 6.5 g 減る(軽くなる)",56.2,16,BL13)+tc12(580,284,"Cu 板: 6.4 g 増える(重くなる)",57,16,RD13);
  return o;}},
/* 6 乾電池 */
{d:66,caps:[[0,"充電できず、使い切りの電池を、一次電池といいます。身近な乾電池が、そうです。"],[12,"マンガン乾電池は、負極に亜鉛、正極に酸化マンガン(Ⅳ) MnO₂、電解液に、塩化アンモニウム水溶液を使います。起電力は、約 1.5 V です。"],[34,"アルカリマンガン乾電池は、電解液に、水酸化カリウム水溶液を使います。長持ちして、大きな電流を、取り出せます。"],[52,"正極の MnO₂ は、H⁺ と電子を受け取って、減極剤としてもはたらきます。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="60" y="86" width="130" height="190" rx="14" style="fill:#fff;stroke:var(--ink);stroke-width:2.4"/><rect x="104" y="70" width="42" height="18" rx="4" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.8"/><rect x="74" y="100" width="102" height="164" rx="8" style="fill:'+ZN17+';fill-opacity:.55;stroke:var(--ink);stroke-width:1.4"/><rect x="92" y="112" width="66" height="140" rx="6" style="fill:'+CK18+';fill-opacity:.85"/><rect x="118" y="100" width="14" height="164" style="fill:#2B2D31"/>')+tc12(125,62,"+",.8,20,RD13)+tc12(125,296,"−",.8,22,BL13);
  o+=G(4,tc12(216,126,"← 正極 MnO₂",4,14,INK13,"start"))+G(5,tc12(216,200,"← 負極 Zn(外側の缶)",5,14,INK13,"start"))+G(6,tc12(216,262,"← 電解液(ペースト)",6,14,INK13,"start"));
  o+=G(12,'<rect x="440" y="52" width="340" height="120" rx="12" class="card"/>')+tc12(610,78,"マンガン乾電池",12.2,16,INK13)+tc12(460,106,"負極 Zn",12.4,14,BL13,"start")+tc12(460,128,"正極 MnO₂",12.6,14,RD13,"start")+tc12(460,150,"電解液 NH₄Cl 水溶液",12.8,14,INK13,"start")+tc12(660,106,"約 1.5 V",13,16,OR13,"start");
  o+=G(34,'<rect x="440" y="184" width="340" height="120" rx="12" class="card"/>')+tc12(610,210,"アルカリマンガン乾電池",34.2,16,INK13)+tc12(460,238,"負極 Zn",34.4,14,BL13,"start")+tc12(460,260,"正極 MnO₂",34.6,14,RD13,"start")+tc12(460,282,"電解液 KOH 水溶液",34.8,14,INK13,"start")+tc12(660,238,"約 1.5 V",35,16,OR13,"start")+tc12(660,260,"長持ち・大電流",35.2,13,"var(--muted)","start");
  o+=G(52,pill13(210,302,200,"一次電池 = 充電できない",52,13,OR13));
  return o;}},
/* 7 鉛蓄電池 */
{d:86,caps:[[0,"充電すると、くり返し使える電池を、二次電池、または蓄電池といいます。自動車のバッテリーに使われる、鉛蓄電池が代表です。"],[16,"鉛蓄電池は、負極に鉛 Pb、正極に酸化鉛(Ⅳ) PbO₂、電解液に、希硫酸を使います。"],[30,"放電すると、負極では、Pb が、SO₄²⁻ と結びついて、硫酸鉛(Ⅱ) PbSO₄ になり、電子を出します。"],[44,"正極でも、PbO₂ が、電子と H⁺、SO₄²⁻ を受け取って、PbSO₄ と水になります。"],[58,"どちらの極にも、PbSO₄ が付き、希硫酸の濃度が、下がっていきます。起電力は、約 2.0 V です。"],[72,"外から電流を流して、充電すると、この反応が、逆向きに進み、もとにもどります。"]],
 svg:function(){var o="",i;
  o+=beaker17(30,140,320,160,.6,"#EEF3F6")+pl18(100,92,28,180,PB18,.8)+pl18(250,92,28,180,PO18,.8)+tc12(114,84,"Pb",1,15,INK13)+tc12(264,84,"PbO₂",1,15,INK13)+tc12(190,288,"希硫酸 H₂SO₄ aq",1.4,13,INK13);
  o+=G(16,chip17(60,306,76,24,"負極",16,BL13,13)+chip17(240,306,76,24,"正極",16.2,RD13,13));
  for(i=0;i<6;i++){o+=G(32+i*.8,'<rect x="'+(100+(i%2)*14)+'" y="'+(150+i*18)+'" width="12" height="8" rx="2" style="fill:'+PS18+';stroke:var(--ink);stroke-width:1"/>');o+=G(46+i*.8,'<rect x="'+(250+(i%2)*14)+'" y="'+(150+i*18)+'" width="12" height="8" rx="2" style="fill:'+PS18+';stroke:var(--ink);stroke-width:1"/>');}
  o+=G(34,tc12(114,64,"PbSO₄ が付く",34,12.5,INK13))+G(48,tc12(264,64,"PbSO₄ が付く",48,12.5,INK13));
  o+=G(30,'<rect x="390" y="46" width="390" height="56" rx="10" class="card"/>')+tc12(404,70,"(−)",30.2,14,BL13,"start")+tc12(440,70,"Pb + SO₄²⁻ → PbSO₄ + 2e⁻",30.4,15,INK13,"start");
  o+=G(44,'<rect x="390" y="110" width="390" height="70" rx="10" class="card"/>')+tc12(404,134,"(+)",44.2,14,RD13,"start")+tc12(440,134,"PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻",44.4,15,INK13,"start")+tc12(440,160,"→ PbSO₄ + 2H₂O",44.6,15,INK13,"start");
  o+=G(58,'<rect x="390" y="190" width="390" height="70" rx="10" style="fill:'+OR13+';fill-opacity:.12;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(585,216,"Pb + PbO₂ + 2H₂SO₄",58.2,16,INK13)+tc12(585,242,"⇄ 2PbSO₄ + 2H₂O",58.4,16,INK13);
  o+=G(64,a10(450,284,560,284,64,BL13,3)+tc12(505,274,"放電",64.2,13,BL13))+G(72,a10(660,284,550,284,72,RD13,3)+tc12(605,274,"充電",72.2,13,RD13))+G(60,tc12(690,290,"約 2.0 V",60,15,OR13));
  return o;}},
/* 8 燃料電池 */
{d:70,caps:[[0,"もう一つ、燃料電池があります。水素を燃料にして、酸素と反応させ、電気を取り出します。"],[10,"左の負極には、水素 H₂ を送ります。H₂ は、電子を出して、H⁺ になります。"],[24,"電子は、導線を通って、右の正極へ行きます。H⁺ は、電解液の、リン酸水溶液の中を、正極へ移動します。"],[38,"正極では、送られた酸素 O₂ が、電子と H⁺ を受け取って、水 H₂O になります。"],[50,"全体では、水素と酸素から、水ができる反応で、2H₂ + O₂ → 2H₂O です。排出されるのは、水だけで、環境への負荷が小さい電池です。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="150" y="110" width="30" height="160" rx="3" style="fill:#4A4A4F;stroke:var(--ink);stroke-width:1.8"/><rect x="520" y="110" width="30" height="160" rx="3" style="fill:#4A4A4F;stroke:var(--ink);stroke-width:1.8"/><rect x="180" y="110" width="340" height="160" style="fill:#F7E8C8;fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tc12(350,262,"リン酸 H₃PO₄ aq(電解液)",1,13,INK13);
  o+=wr18(2,165,535,100,110,22);
  o+=G(4,a10(30,190,146,190,4,BL13,3)+tc12(88,176,"H₂",4.2,20,BL13))+G(28,a10(670,190,554,190,28,RD13,3)+tc12(612,176,"O₂",28.2,20,RD13));
  o+=G(8,chip17(110,278,110,28,"負極",8,BL13,14)+chip17(480,278,110,28,"正極",8.2,RD13,14));
  [[210,150],[220,200],[230,236]].forEach(function(p,i){o+=G(12+i,'<g class="mv" style="--mx:230px;--my:0px;--dur:5s;--d:'+(26+i*1.2)+'s">'+ci17(p[0],p[1],11,"H⁺","#F6B8B8",0)+'</g>');});
  [[500,160],[500,220]].forEach(function(p,i){o+=dot18(p[0]+30,p[1],10,"#CFE8F7",40+i,60,0,2.8,"H₂O",7);});
  o+=G(10,'<rect x="40" y="40" width="300" height="40" rx="10" class="card"/>')+tc12(56,66,"(−) H₂ → 2H⁺ + 2e⁻",10.2,16,INK13,"start");
  o+=G(38,'<rect x="450" y="40" width="330" height="40" rx="10" class="card"/>')+tc12(466,66,"(+) O₂ + 4H⁺ + 4e⁻ → 2H₂O",38.2,15,INK13,"start");
  o+=G(50,pill13(236,284,230,"全体: 2H₂ + O₂ → 2H₂O",50,14,OR13))+G(58,tc12(640,300,"排出は水だけ",58,14,OR13));
  return o;}}
];
addHd2(L18,1,[[0,60,"電池とは"]]);addHd2(L18,2,[[0,70,"ボルタ電池"]]);addHd2(L18,3,[[0,56,"分極と減極剤"]]);addHd2(L18,4,[[0,84,"ダニエル電池"]]);addHd2(L18,5,[[0,64,"電池式と質量変化"]]);addHd2(L18,6,[[0,66,"一次電池(乾電池)"]]);addHd2(L18,7,[[0,86,"二次電池(鉛蓄電池)"]]);addHd2(L18,8,[[0,70,"燃料電池"]]);
/* 問いかけ: ダニエル電池の直後 */
askAdd(L18,ask({ans:"イオン化傾向が大きいから",q:"ダニエル電池では、亜鉛が負極、銅が正極になります。|なぜ、亜鉛が負極になるのでしょうか。イオン化傾向を手がかりに、考えましょう。",cap:"ダニエル電池では、亜鉛が負極、銅が正極になります。なぜ、亜鉛が負極になるのでしょうか。イオン化傾向を手がかりに、考えてみましょう。",
 ac:"答えは、亜鉛のほうが、銅よりイオン化傾向が大きいから、です。イオン化傾向が大きいほうが、電子を出して、陽イオンになりやすいので、負極になります。イオン化傾向の差が大きいほど、起電力も大きくなります。",
 figQ:function(r){var o="";o+=pl18(190,110,26,150,ZN17,.8)+pl18(584,110,26,150,CU16,.8)+tc12(203,100,"Zn",1,16,INK13)+tc12(597,100,"Cu",1,16,INK13)+tc12(203,288,"正極? 負極?",1.4,15,OR13)+tc12(597,288,"正極? 負極?",1.6,15,OR13)+tc12(400,190,"どちらが負極?",2,20,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,168,"Zn > Cu(イオン化傾向)",r,18,RD13,"start")+tc12(40,200,"→ Zn のほうが電子を出しやすい",r+2,16,INK13,"start")+tc12(40,230,"→ Zn が負極(酸化される)",r+4,16,INK13,"start")+pill13(40,252,370,"イオン化傾向の差が大きいほど 起電力が大きい",r+6,13,OR13);
   o+=chip17(480,170,90,56,"Zn",r+1,ZN17,22)+tc12(600,208,">",r+1.3,28,INK13)+chip17(630,170,90,56,"Cu",r+1.6,CU16,22)+tc12(525,252,"負極(−)",r+2,15,BL13)+tc12(675,252,"正極(+)",r+2.2,15,RD13);return o;}}),5);
/* まとめ */
L18.push({d:56,caps:[[0,"第18回のまとめです。"],[4,"電池は、酸化還元反応で、電子を取り出す装置で、電子が出る極が負極、入る極が正極です。"],[18,"ボルタ電池は分極が起こり、ダニエル電池は、分極が起こりません。"],[30,"一次電池は、乾電池など、充電できない電池、二次電池は、鉛蓄電池など、充電できる電池です。"],[44,"燃料電池は、水素と酸素から、電気と水を、つくる電池です。"]],
 svg:function(){var R=[["電池","負極: 電子が出る(酸化) ・ 正極: 電子が入る(還元)",4],["ボルタ・ダニエル","Zn が負極 ・ ダニエルは分極しない(起電力 約 1.1 V)",18],["一次・二次","一次: 乾電池 ・ 二次: 鉛蓄電池(約 2.0 V、充電可能)",30],["燃料電池","負極 H₂ → 2H⁺ + 2e⁻ ・ 正極 O₂ → H₂O",44]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,18,"nm","start")+tt(210,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,300,500,"電池 = イオン化傾向の差を利用して 電子を取り出す",50,14,OR13);return o;}});
addHd2(L18,L18.length-1,[[0,56,"まとめ"]]);
/* ========== 第18回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[18]=[
{t:"挑戦1 鉛蓄電池の放電と、電極・溶液の変化",
 q:"鉛蓄電池は、負極に Pb、正極に PbO<sub>2</sub>、電解液に希硫酸を用いる。放電のとき、各電極では次の反応が起こる。<br>負極: Pb + SO<sub>4</sub><sup>2-</sup> → PbSO<sub>4</sub> + 2e<sup>-</sup><br>正極: PbO<sub>2</sub> + 4H<sup>+</sup> + SO<sub>4</sub><sup>2-</sup> + 2e<sup>-</sup> → PbSO<sub>4</sub> + 2H<sub>2</sub>O<br>質量パーセント濃度 35.0 % の希硫酸 1.30 × 10<sup>3</sup> g を電解液として、この電池を放電させたところ、電子が 2.00 mol 流れた。原子量は H = 1.0、O = 16、S = 32、Pb = 207 とする。",
 sub:["負極の質量は何 g 増加したか。","正極の質量は何 g 増加したか。","放電後の電解液の質量パーセント濃度は何 % か。小数第1位まで答えよ。"],
 hints:["負極では Pb(式量 207)が PbSO<sub>4</sub>(式量 303)に変わる。電子 2 mol あたり、Pb 1 mol が PbSO<sub>4</sub> 1 mol になる。","正極では PbO<sub>2</sub>(式量 239)が PbSO<sub>4</sub>(式量 303)に変わる。1 mol あたりの質量の増加分は、303 − 239 で求まる。","電解液は、H<sub>2</sub>SO<sub>4</sub> が両極で使われて減り、正極で H<sub>2</sub>O が生じる。溶質と溶液の質量を、それぞれ計算する。"],
 ans:"(1) 96.0 g　(2) 64.0 g　(3) 22.7 %",
 sol:["電子 2.00 mol が流れたので、負極・正極とも、反応は 1.00 mol ぶん進む(式の電子が 2e<sup>-</sup> のため)。","<b>(1)</b> 負極は Pb → PbSO<sub>4</sub>。1.00 mol あたり 303 − 207 = 96 g 増える(SO<sub>4</sub> が付くぶん)。よって <b>96.0 g</b> の増加。","<b>(2)</b> 正極は PbO<sub>2</sub> → PbSO<sub>4</sub>。1.00 mol あたり 303 − 239 = 64 g 増える(SO<sub>2</sub> ぶん)。よって <b>64.0 g</b> の増加。","<b>(3)</b> はじめの H<sub>2</sub>SO<sub>4</sub> は 1.30 × 10<sup>3</sup> g × "+FR("35.0","100")+" = 455 g。","H<sub>2</sub>SO<sub>4</sub> は、負極で 1.00 mol、正極で 1.00 mol、あわせて 2.00 mol(196 g)減る。","水は、正極で 2 × 1.00 = 2.00 mol(36 g)増える。","溶液の質量は 1300 − 196 + 36 = 1140 g(両極の増加 96 + 64 = 160 g の分だけ、溶液が軽くなったとも確かめられる)。","H<sub>2</sub>SO<sub>4</sub> は 455 − 196 = 259 g なので、濃度は "+FR("259","1140")+" × 100 = <b>22.7 %</b>(35.0 % から約 12.3 ポイント低下)","(考え方のまとめ) 電極の質量増加は、PbSO<sub>4</sub> と元の物質の式量の差。溶液は「溶質が減り、水が増える」ので、溶質と溶液の質量を別々に追う。"]},
{t:"挑戦2 燃料電池(リン酸形)",
 q:"リン酸形燃料電池では、電解液にリン酸水溶液を用い、各電極で次の反応が起こる。<br>負極: H<sub>2</sub> → 2H<sup>+</sup> + 2e<sup>-</sup><br>正極: O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>-</sup> → 2H<sub>2</sub>O<br>この電池に、標準状態で 22.4 L の水素を供給して、すべて反応させた。電解液は、質量パーセント濃度 85.0 % のリン酸水溶液 100 g であり、生じた水は、すべて電解液に加わるものとする。原子量は H = 1.0、O = 16 とし、標準状態で 22.4 L/mol とする。",
 sub:["流れた電子は何 mol か。","反応した酸素は、標準状態で何 L か。","生じた水は何 g か。","反応後の電解液の質量パーセント濃度は何 % か。小数第1位まで答えよ。"],
 hints:["H<sub>2</sub> 1 mol は、電子を何 mol 出すか。","正極の式では、電子 4 mol あたり O<sub>2</sub> が 1 mol 反応する。","リン酸の質量は変わらず、溶液の質量だけが、水のぶん増える。"],
 ans:"(1) 2.00 mol　(2) 11.2 L　(3) 18.0 g　(4) 72.0 %",
 sol:["<b>(1)</b> H<sub>2</sub> 22.4 L は "+FR("22.4","22.4")+" = 1.00 mol。H<sub>2</sub> 1 mol から電子 2 mol が出るので、<b>2.00 mol</b>","<b>(2)</b> 正極では、電子 4 mol あたり O<sub>2</sub> 1 mol。電子 2.00 mol なら O<sub>2</sub> は 0.500 mol。体積は 0.500 × 22.4 = <b>11.2 L</b>","<b>(3)</b> 正極では、電子 4 mol あたり H<sub>2</sub>O が 2 mol。電子 2.00 mol なら H<sub>2</sub>O は 1.00 mol で、<b>18.0 g</b>(全体の 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O からも、H<sub>2</sub> 1.00 mol で H<sub>2</sub>O 1.00 mol と確かめられる)","<b>(4)</b> リン酸は、85.0 g(変化しない)。溶液は 100 + 18.0 = 118 g。濃度は "+FR("85.0","118")+" × 100 = <b>72.0 %</b>","(考え方のまとめ) 燃料電池は水を生じるので、電解液は少しずつうすまる。溶質の質量は一定で、溶液の質量だけが増える。"]}
];
/* ========== 第19回 金属の製錬と精錬(鉄・銅・アルミニウム) ========== */
var CUS18="#8EC9F0",CUA18="#8E5B3B",CUK18="#EAA67C",CUD18="#C8683A",SLG18="#4A4A4F";var FE18="#8E9AA6",SL19="#B9895B",MT18="#FF8A1F",AL19="#C3CED8",ORE18="#9B3B2A",CK18="#4A4A4A",AN18="#8A6FD0";
function box18(x,y,w,h,txt,t,col,sz){return chip17(x,y,w,h,txt,t,col,sz||16);}
function e18(x,y,t,dx,dy,dur){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+x+'" cy="'+y+'" r="8" style="fill:'+EC16+';stroke:var(--ink);stroke-width:1.2"/><text x="'+x+'" y="'+(y+3.3)+'" text-anchor="middle" style="font:700 9px var(--sans);fill:var(--ink)">e⁻</text></g>');}
function dot18(x,y,r,col,t,dx,dy,dur,lab,fs){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.2"/>'+(lab?'<text x="'+x+'" y="'+(y+(fs||9)*.36)+'" text-anchor="middle" style="font:700 '+(fs||9)+'px var(--sans);fill:var(--ink)">'+lab+'</text>':'')+'</g>');}
/* 電源と導線(xa=陽極, xc=陰極, y=導線の高さ)。t0=導線を出す時刻, ta=陽極側 e⁻ の開始, tc=陰極側 e⁻ の開始 */
function wire18(t0,xa,xc,y,ta,tc){var o=G(t0,'<path d="M'+xa+' 146 V'+y+' H350 M450 '+y+' H'+xc+' V146" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="350" y="'+(y-20)+'" width="100" height="40" rx="8" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>')+tc12(400,y+6,"電源",t0+.2,16,INK13)+tc12(338,y-9,"+",t0+.2,20,RD13)+tc12(462,y-9,"−",t0+.2,20,BL13);
  if(ta!==undefined){o+=e18(xa,142,ta,0,-(142-y),2.4)+e18(xa+8,y,ta+1.2,(350-xa-24),0,2.6)+e18(xa,142,ta+2.4,0,-(142-y),2.4);}
  if(tc!==undefined){o+=e18(462,y,tc,(xc-480),0,2.6)+e18(xc,y+4,tc+1.2,0,(142-y-4),2.4)+e18(462,y,tc+2.4,(xc-480),0,2.6);}
  return o;}
var L19=[
{d:6,caps:[[0,"第19回は、金属の製錬と精錬です。鉄、銅、アルミニウムが、鉱石から、どのように取り出されるかを見ていきましょう。"]],svg:title1("鉄・銅・アルミニウムの製錬と精錬")},
/* 1 鉱石から金属へ */
{d:56,caps:[[0,"金属の多くは、自然界では、酸素や硫黄と結びついた化合物として、鉱石にふくまれています。"],[10,"鉱石とは、金属の化合物を多くふくむ岩石のことです。"],[18,"鉱石から、金属の単体を取り出す操作を、製錬といいます。ふつうは、酸化物などを還元して、金属にします。"],[32,"製錬で得た金属は、不純物をふくむので、粗金属とよびます。"],[42,"粗金属から、不純物をのぞいて、純度を高める操作を、精錬といいます。"],[52,"鉄、銅、アルミニウムの順に、見ていきます。"]],
 svg:function(){var o="",C=[190,440,670],T=[10,32,42],H=["鉱石","粗金属","純度を高めた金属"],S=["金属の化合物を含む岩石","不純物を含む金属","不純物をのぞいた金属"],i;
  C.forEach(function(c,i){o+=box18(c-85,52,170,44,H[i],T[i],i==0?OR13:i==1?CB17:CC17,18)+tc12(c,116,S[i],T[i]+.4,13,"var(--muted)");});
  o+=a10(280,74,352,74,18,OR13,3)+tc12(316,62,"製錬",18.2,16,OR13)+a10(530,74,580,74,42,CC17,3)+tc12(555,62,"精錬",42.2,16,CC17);
  var R=[["鉄","Fe",FE18,"赤鉄鉱 Fe₂O₃","銑鉄(C 約4%)","鋼(C 0.02〜2%)"],["銅","Cu",CU16,"黄銅鉱 CuFeS₂","粗銅(Cu 約99%)","純銅(99.99%以上)"],["Al","Al",AL19,"ボーキサイト → Al₂O₃","Al(約99.7%)","電解で直接得られる"]];
  R.forEach(function(r,k){var y=148+k*54;o+=G(10+k*.5,'<rect x="20" y="'+y+'" width="48" height="44" rx="10" style="fill:'+r[2]+';stroke:var(--ink);stroke-width:1.6"/>')+tc12(44,y+29,r[1],10.2+k*.5,18,INK13);
   o+=G(10.5+k*.5,'<rect x="80" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(190,y+28,r[3],10.8+k*.5,15,INK13)+G(32.5+k*.5,'<rect x="330" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(440,y+28,r[4],32.8+k*.5,15,INK13)+G(42.5+k*.5,'<rect x="560" y="'+y+'" width="220" height="44" rx="10" class="card"/>')+tc12(670,y+28,r[5],42.8+k*.5,15,INK13);});
  return o;}},
/* 2 鉄の製錬① 溶鉱炉 */
{d:78,caps:[[0,"鉄は、鉄鉱石から、溶鉱炉という大きな炉で、つくります。"],[8,"鉄鉱石は、おもに、酸化鉄(Ⅲ) Fe₂O₃ をふくむ岩石です。"],[16,"炉の上から、鉄鉱石と、コークス、石灰石を、層にして入れます。コークスは、石炭を蒸し焼きにした、ほぼ炭素 C だけの燃料です。"],[30,"炉の下の、羽口という穴からは、約1200℃の熱風、つまり、熱した空気を吹き込みます。"],[40,"羽口の近くで、コークスが燃えて、一酸化炭素 CO ができ、炉の中を上へ昇ります。"],[52,"この CO が、下りてくる鉄鉱石から酸素をうばい、鉄に変えます。炉の上のほうは低温、下のほうは高温です。"],[64,"とけた鉄は、炉の底にたまります。これを銑鉄といい、炭素を約4%ふくみます。軽いスラグは、その上にうきます。"]],
 svg:function(){var o="",k,P='198,72 282,72 330,180 330,200 302,246 302,298 178,298 178,246 150,200 150,180',Ly="";
  for(k=0;k<9;k++)Ly+='<rect x="140" y="'+(74+k*14)+'" width="200" height="14" style="fill:'+(k%2?CK18:ORE18)+';opacity:.88"/>';
  o+=G(.2,'<defs><clipPath id="bf18"><polygon points="'+P+'"/></clipPath><linearGradient id="tg18" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB3E8"/><stop offset=".5" stop-color="#F2C94C"/><stop offset="1" stop-color="#E5533D"/></linearGradient></defs>');
  o+=G(.5,'<polygon points="'+P+'" style="fill:#EDE8DF"/>')+G(14,'<g clip-path="url(#bf18)">'+Ly+'<rect x="140" y="200" width="200" height="46" style="fill:'+CK18+';opacity:.85"/><rect x="140" y="246" width="200" height="6" style="fill:'+CK18+';opacity:.85"/></g>');
  o+=G(58,'<rect x="170" y="252" width="140" height="20" style="fill:'+SL19+'"/><rect x="170" y="272" width="140" height="26" style="fill:'+MT18+'"/>');
  o+=G(.5,'<polygon points="'+P+'" style="fill:none;stroke:#8A5A44;stroke-width:9;stroke-linejoin:round"/><polygon points="'+P+'" style="fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/>');
  /* 炉頂 */
  o+=G(14,'<polygon points="206,46 274,46 262,72 218,72" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:2"/><path d="M232 72 L240 60 L248 72" style="fill:#7B828A;stroke:var(--ink);stroke-width:1.5"/>')+G(16,a10(240,22,240,44,16,OR13,3)+tc12(196,56,"原料を層にして",16.2,12.5,INK13,"end")+tc12(196,72,"上から投入",16.3,12.5,INK13,"end"));
  o+=G(40,'<path d="M274 54 H350 V30" style="fill:none;stroke:#9AA7B5;stroke-width:8"/>')+G(40.3,tc12(356,40,"炉頂ガス",40.3,12.5,INK13,"start")+tc12(356,56,"(CO・CO₂)",40.4,12,"var(--muted)","start"));
  /* 熱風管と羽口 */
  o+=G(30,'<path d="M78 190 V238 H172 M424 190 V238 H308" style="fill:none;stroke:#9AA7B5;stroke-width:12;stroke-linejoin:round"/><path d="M78 190 V238 H172 M424 190 V238 H308" style="fill:none;stroke:'+OR13+';stroke-width:4;stroke-linejoin:round"/><rect x="164" y="231" width="14" height="14" style="fill:#D6D9DD;stroke:var(--ink);stroke-width:1.4"/><rect x="302" y="231" width="14" height="14" style="fill:#D6D9DD;stroke:var(--ink);stroke-width:1.4"/>')+G(30.5,tc12(112,262,"熱風 約1200℃",30.5,13,OR13)+tc12(352,222,"羽口",30.6,12.5,INK13,"start"));
  o+=G(34,'<circle cx="196" cy="238" r="15" style="fill:#FF9B3D;opacity:.75"/><circle cx="286" cy="238" r="15" style="fill:#FF9B3D;opacity:.75"/>');
  [0,1.4,2.8].forEach(function(d,i){o+=dot18(86,196,3.2,OR13,31+d,0,40,2.4,"",0)+dot18(176,238,3.2,OR13,32+d,0,0,1,"",0).replace('<g class="mv"','<g class="mv"');});
  /* CO(昇る) */
  [[222,0],[246,2],[262,4],[234,6],[252,3]].forEach(function(p,i){o+=dot18(p[0],206,8.5,"#CFE8F7",42+p[1],(i%2?5:-5),-112,4.4,"CO",7.5);});
  /* 出口 */
  o+=G(64,a10(306,285,364,285,64,OR13,3)+tt(370,290,"出銑口 → 銑鉄",64.3,13,"hv","start")+a10(306,262,364,262,66,"#8A6A45",3)+tt(370,266,"出滓口 → スラグ",66.3,13,"hv","start"));
  /* 温度計 */
  o+=G(52,'<rect x="40" y="84" width="14" height="96" rx="7" style="fill:url(#tg18);stroke:var(--ink);stroke-width:1.4"/>')+G(52.3,tc12(62,96,"約200℃",52.3,12,"#3F7FD0","start")+tc12(62,176,"約2000℃",52.5,12,RD13,"start"));
  /* 番号と手順カード */
  var Z=[[3,"羽口付近 約2000℃","2C + O₂ → 2CO(コークスが燃える)",36,240,"#E8793B"],[2,"中部 約1000℃","FeO + CO → Fe + CO₂ ・ CaCO₃ → CaO + CO₂",52.6,160,"#C9A227"],[1,"上部 約200〜700℃","CO が鉄鉱石を還元(Fe₂O₃ → Fe₃O₄ → FeO)",52,120,"#3F7FD0"],[4,"炉底","銑鉄とスラグがたまる",64,282,"#8A6FD0"]];
  Z.forEach(function(z){o+=G(z[3],'<circle cx="240" cy="'+z[4]+'" r="10" style="fill:#fff;stroke:'+z[5]+';stroke-width:2.2"/>')+tc12(240,z[4]+5,String(z[0]),z[3]+.2,13,z[5]);});
  var CY=[60,112,164,216];[[1,52],[2,52.6],[3,36],[4,64]].forEach(function(z,i){var y=60+i*54,zz=Z.filter(function(q){return q[0]==z[0]})[0];o+=G(zz[3],'<rect x="478" y="'+y+'" width="302" height="48" rx="10" class="card" style="stroke:'+zz[5]+';stroke-width:1.8"/><circle cx="498" cy="'+(y+24)+'" r="11" style="fill:#fff;stroke:'+zz[5]+';stroke-width:2.2"/>')+tc12(498,y+29,String(z[0]),zz[3]+.2,13,zz[5])+tt(516,y+20,zz[1],zz[3]+.3,13,"nm","start")+tt(516,y+38,zz[2],zz[3]+.5,11.5,"cl","start");});
  return o;}},
/* 3 鉄の製錬② 反応 */
{d:64,caps:[[0,"溶鉱炉の中の反応を、式で見ましょう。"],[6,"まず、コークスの炭素が、熱風の酸素と反応して、一酸化炭素 CO ができます。"],[18,"この CO が、Fe₂O₃ から酸素をうばい、鉄 Fe になります。CO 自身は、二酸化炭素 CO₂ になります。"],[32,"酸化数を見ると、Fe は +3 から 0 に減るので、還元されています。C は +2 から +4 に増えるので、酸化されています。つまり、CO は還元剤です。"],[48,"石灰石は、熱で分解して酸化カルシウム CaO になり、鉱石にまじる二酸化ケイ素 SiO₂ と反応して、スラグになります。こうして、不純物をのぞきます。"]],
 svg:function(){var o="",y;
  o+=G(6,'<rect x="24" y="44" width="752" height="56" rx="12" class="card"/>')+tc12(48,78,"①",6.2,20,OR13)+eq13([["2C",INK13,6.4],["+",INK13,6.6],["O₂",INK13,6.8],["→",OR13,7],["2CO",OR13,7.2]],24,320,80,12)+tc12(600,78,"炭素が燃えて CO ができる",10,14,"var(--muted)");
  o+=G(18,'<rect x="24" y="108" width="752" height="118" rx="12" class="card"/>')+tc12(48,142,"②",18.2,20,BL13)+eq13([["Fe₂O₃",INK13,18.4],["+",INK13,18.6],["3CO",INK13,18.8],["→",OR13,19],["2Fe",BL13,19.2],["+",INK13,19.4],["3CO₂",INK13,19.6]],24,400,144,12);
  o+=G(32,'<path d="M263 154 L232 176 M360 154 L408 176" style="stroke:var(--line);stroke-width:1.6;fill:none"/>')+tc12(215,194,"Fe: +3 → 0",32.2,16,BL13)+tc12(215,214,"還元された",33,14,BL13)+tc12(425,194,"C: +2 → +4",36,16,RD13)+tc12(425,214,"酸化された(CO は還元剤)",37,14,RD13);
  o+=G(32.5,'<rect x="560" y="168" width="200" height="44" rx="10" style="fill:'+BL13+';fill-opacity:.12;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(660,196,"Fe₂O₃ は酸化剤",33,16,BL13);
  o+=G(48,'<rect x="24" y="234" width="752" height="82" rx="12" class="card"/>')+tc12(48,262,"③",48.2,20,CB17)+eq13([["CaCO₃",INK13,48.4],["→",CB17,48.6],["CaO",INK13,48.8],["+",INK13,49],["CO₂",INK13,49.2]],18,250,262,10)+eq13([["CaO",INK13,52],["+",INK13,52.2],["SiO₂",INK13,52.4],["→",CB17,52.6],["CaSiO₃",SL19,52.8]],18,250,294,10)+tc12(560,262,"CaSiO₃ がスラグ",54,15,SL19)+tc12(560,292,"不純物 SiO₂ をのぞく",55,14,"var(--muted)");
  return o;}},
/* 4 銑鉄と鋼 */
{d:56,caps:[[0,"溶鉱炉から出る銑鉄は、炭素を約4%ふくみます。硬いのですが、もろく、衝撃に弱い鉄です。"],[14,"そこで、銑鉄を転炉という容器に移し、酸素を吹き込みます。"],[24,"すると、銑鉄にふくまれる炭素が、酸素と反応して CO₂ になり、出ていきます。"],[36,"こうして、炭素の量を、0.02〜2%に減らした鉄が、鋼です。"],[46,"鋼は、強くて粘りがあるので、建物や自動車、鉄道など、さまざまな用途に使われます。"]],
 svg:function(){var o="",V='M196 110 L196 156 C128 176 116 262 150 292 L310 292 C344 262 332 176 264 156 L264 110 Z';
  o+=G(.2,'<defs><clipPath id="cv18"><path d="'+V+'"/></clipPath></defs>');
  o+=G(14,'<path d="'+V+'" style="fill:#fff;stroke:none"/><g clip-path="url(#cv18)"><rect x="100" y="206" width="260" height="90" style="fill:'+MT18+'"/><rect x="100" y="196" width="260" height="12" style="fill:'+SL19+'"/></g><path d="'+V+'" style="fill:none;stroke:#8A5A44;stroke-width:9;stroke-linejoin:round"/><path d="'+V+'" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><circle cx="130" cy="236" r="9" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><circle cx="330" cy="236" r="9" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>');
  o+=G(14,'<rect x="222" y="40" width="16" height="164" rx="3" style="fill:#fff;stroke:var(--ink);stroke-width:2"/><path d="M226 204 L230 222 L234 204" style="fill:'+OR13+';opacity:.85"/>')+G(14.4,tc12(262,58,"酸素 O₂",14.4,14,BL13,"start")+tc12(262,76,"を吹き込む",14.5,12.5,BL13,"start")+tc12(230,316,"転炉(溶けた銑鉄)",14.6,13,INK13));
  [[200,0],[222,1.2],[246,2.4],[262,3.6],[212,4.8],[238,6]].forEach(function(p,i){o+=dot18(p[0],262-(i%3)*18,5,CK18,24+p[1]*.3,(i%2?-6:6),-46,3.6,"",0);});
  [[214,1],[236,2.5],[250,4],[224,5.5]].forEach(function(p,i){o+=dot18(p[0],180,9,"#CFE8F7",28+p[1],(i%2?4:-4),-86,3.8,"CO₂",7.5);});
  o+=G(24,tc12(230,262,"C + O₂ → CO₂",24.2,14,INK13));
  o+=G(34,'<rect x="420" y="70" width="350" height="104" rx="12" class="card"/>')+tc12(445,98,"銑鉄",34.2,17,INK13,"start")+G(34.5,'<rect x="520" y="82" width="220" height="22" rx="4" style="fill:'+FE18+';opacity:.3"/><rect x="520" y="82" width="200" height="22" rx="4" style="fill:'+CK18+'"/>')+tc12(530,98,"C 約4%",35,13,"#fff","start")+tt(445,138,"硬いが、もろい",36,14,"hv","start")+tt(445,160,"(鋳物 など)",36.5,13,"hv","start");
  o+=G(38,'<rect x="420" y="190" width="350" height="116" rx="12" class="card"/>')+tc12(445,218,"鋼",38.2,17,INK13,"start")+G(38.5,'<rect x="520" y="202" width="220" height="22" rx="4" style="fill:'+FE18+';opacity:.3"/><rect x="520" y="202" width="100" height="22" rx="4" style="fill:'+CK18+'"/>')+tc12(530,218,"C 0.02〜2%",39,13,"#fff","start")+tt(445,258,"強くて、粘りがある",46,14,"hv","start")+tt(445,282,"(建築・自動車・鉄道)",47,13,"hv","start");
  return o;}},
/* 5 銅の製錬 */
{d:54,caps:[[0,"次は、銅です。銅の鉱石は、おもに、黄銅鉱 CuFeS₂ で、硫化物です。"],[10,"黄銅鉱を、コークスなどと溶鉱炉で加熱し、鉄分を、スラグとして取りのぞくと、硫化銅(Ⅰ) Cu₂S ができます。"],[24,"これを転炉に移して、空気を吹き込むと、Cu₂S と O₂ が反応して、銅 Cu ができます。"],[36,"このとき、銅は +1 から 0 に、還元されています。できた銅を、粗銅といい、純度は約99%です。"],[48,"硫黄は、二酸化硫黄 SO₂ になって出ていき、硫酸の原料に使われます。"]],
 svg:function(){var o="",X=[30,300,570],W=[200,200,200],T=[10,10,24];
  o+=box18(30,52,200,60,"黄銅鉱 CuFeS₂",2,OR13,17)+box18(300,52,200,60,"硫化銅(Ⅰ) Cu₂S",10,CB17,17)+box18(570,52,200,60,"粗銅(約99%)",24,CU16,17);
  o+=a10(232,82,298,82,10,OR13,3)+tc12(265,70,"溶鉱炉",10.2,13,OR13)+a10(502,82,568,82,24,OR13,3)+tc12(535,70,"転炉",24.2,13,OR13);
  o+=G(12,tc12(400,134,"(鉄分は スラグとして除く)",12.2,13,"var(--muted)"));
  o+=G(24,'<rect x="140" y="160" width="520" height="62" rx="12" class="card"/>')+eq13([["Cu₂S",INK13,24.4],["+",INK13,24.6],["O₂",INK13,24.8],["→",OR13,25],["2Cu",CU16,25.2],["+",INK13,25.4],["SO₂",INK13,25.6]],26,400,203,14);
  o+=G(36,tc12(260,252,"Cu: +1 → 0 (還元)",36.2,16,BL13)+tc12(540,252,"S: −2 → +4 (酸化)",38,16,RD13)+tc12(400,282,"O: 0 → −2 (還元)",40,16,BL13));
  o+=pill13(220,292,360,"SO₂ は 硫酸 の原料になる",48,14,OR13);
  return o;}},
/* 6 電気分解 */
{d:44,caps:[[0,"ここで、電気分解を、確認しておきましょう。電気分解とは、外から電流を流して、酸化還元反応を起こすことです。"],[12,"電源の + 極につないだ電極を陽極、− 極につないだ電極を陰極といいます。"],[22,"陽極では、電子が電極から電源へ流れ出すので、物質が電子を放す、酸化が起こります。"],[33,"陰極では、電源から電子が送り込まれるので、物質が電子を受け取る、還元が起こります。"]],
 svg:function(){var o="";
  o+=wire18(2,170,630,70,22,34);
  o+=beaker17(110,150,580,140,3)+G(12,'<rect x="160" y="140" width="20" height="120" style="fill:#9AA7B5;stroke:var(--ink);stroke-width:1.8"/><rect x="620" y="140" width="20" height="120" style="fill:#9AA7B5;stroke:var(--ink);stroke-width:1.8"/>');
  o+=G(12.5,tc12(170,308,"陽極(+極につなぐ)",12.5,14,RD13)+tc12(630,308,"陰極(−極につなぐ)",13,14,BL13));
  o+=tc12(290,196,"陽極では",22.2,15,RD13)+tc12(290,222,"酸化が起こる",22.4,18,RD13)+tc12(290,246,"(e⁻ を放す)",22.6,14,RD13);
  o+=tc12(510,196,"陰極では",33.2,15,BL13)+tc12(510,222,"還元が起こる",33.4,18,BL13)+tc12(510,246,"(e⁻ を受け取る)",33.6,14,BL13);
  o+=G(22,a10(380,274,222,274,22,RD13,2))+G(34,a10(420,274,578,274,34,BL13,2));
  return o;}},
/* 7 銅の電解精錬 */
{d:70,caps:[[0,"粗銅は、電気分解を利用して、純銅にします。これを、銅の電解精錬といいます。"],[10,"硫酸銅(Ⅱ)に硫酸を加えた水溶液を用意し、粗銅の板を陽極、純銅の板を陰極にします。"],[22,"そこへ、低い電圧をかけて、電気分解します。"],[30,"陽極では、粗銅の Cu が、電子を放して Cu²⁺ になり、水溶液に溶けだします。"],[42,"陰極では、水溶液中の Cu²⁺ が、電子を受け取って Cu になり、純銅の板の表面に析出します。"],[54,"水溶液中の Cu²⁺ の量は、ほとんど変わりません。"],[62,"こうして、純度99.99%以上の、純銅が得られます。"]],
 svg:function(){var o="",k;
  o+=wire18(10,170,630,70,30,44);
  o+=G(10,'<rect x="100" y="146" width="600" height="152" rx="6" style="fill:#7B828A;stroke:var(--ink);stroke-width:2.4"/>')+beaker17(110,154,580,134,10,CUS18);
  o+=G(12,'<rect x="150" y="138" width="40" height="126" rx="3" style="fill:#8E5B3B;stroke:var(--ink);stroke-width:1.8"/><circle cx="160" cy="170" r="3" style="fill:#5E3A22"/><circle cx="178" cy="206" r="3.5" style="fill:#5E3A22"/><circle cx="162" cy="238" r="3" style="fill:#5E3A22"/><rect x="620" y="138" width="20" height="126" style="fill:#EAA67C;stroke:var(--ink);stroke-width:1.8"/>');
  o+=G(36,'<rect x="170" y="156" width="20" height="108" style="fill:'+CUS18+';stroke:none"/><rect x="170" y="156" width="20" height="108" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-dasharray:4 3"/>')+G(36.4,tc12(146,136,"溶けて細くなる",36.4,11.5,RD13,"end"));
  o+=G(44,'<rect x="640" y="138" width="10" height="126" rx="2" style="fill:'+CUD18+';stroke:var(--ink);stroke-width:1.4"/><rect x="610" y="138" width="10" height="126" rx="2" style="fill:'+CUD18+';stroke:var(--ink);stroke-width:1.4"/>')+G(44.4,tc12(658,134,"Cu が析出",44.4,11.5,BL13,"start"));
  o+=G(11,tc12(170,314,"粗銅(陽極)",11,14,RD13)+tc12(630,314,"純銅(陰極)",11.5,14,BL13)+tc12(400,314,"CuSO₄ + H₂SO₄ の水溶液(Cu²⁺ で青色)",11.8,13,"var(--muted)"));
  o+=G(30,tc12(262,122,"Cu → Cu²⁺ + 2e⁻",30.2,15,RD13))+G(42,tc12(540,122,"Cu²⁺ + 2e⁻ → Cu",42.2,15,BL13));
  [0,1,2].forEach(function(i){o+=dot18(200,190+i*30,11,"#3C8DDB",30+i*2,400,0,6.8,"Cu²⁺",8);});
  [0,1,2].forEach(function(i){o+=dot18(250,205+i*26,11,"#3C8DDB",34+i*2,340,0,6,"Cu²⁺",8);});
  [[340,270,"Zn²⁺","#F2F6FA",24],[430,270,"Fe²⁺","#C9E8B8",26],[520,270,"Ni²⁺","#9ED8A0",28]].forEach(function(p){o+=G(p[4],'<g class="jit">'+ci17(p[0],p[1],11,p[2],p[3],0)+'</g>');});
  o+=G(28.5,tt(430,254,"Zn²⁺ Fe²⁺ Ni²⁺ は溶液に残る",28.5,11.5,"hv"));
  [[160,1],[176,3],[168,5]].forEach(function(p,i){o+=dot18(p[0]+4,264,3.5,i==1?"#E2C044":"#D8D8D8",32+p[1],(i-1)*10,22,3,"",0);});
  o+=G(36,'<path d="M138 292 Q170 270 202 292 Z" style="fill:#4A4A4F"/><circle cx="160" cy="288" r="3" style="fill:#E2C044"/><circle cx="178" cy="289" r="3" style="fill:#D8D8D8"/>')+G(50,tt(214,282,"陽極泥(Ag・Au など)",50,11.5,"hv","start"));
  return o;}},
/* 8 不純物のゆくえ */
{d:54,caps:[[0,"粗銅には、亜鉛、鉄、ニッケル、銀、金などの不純物が、ふくまれています。"],[10,"Cu よりイオン化傾向が大きい、Zn、Fe、Ni は、陽極で、Cu といっしょに、イオンになって溶けます。"],[24,"しかし、これらは、Cu よりイオンのままで居やすいので、低い電圧では、陰極に析出せず、水溶液中に残ります。"],[38,"一方、Cu よりイオン化傾向が小さい、Ag や Au は、陽極で溶けません。そのまま、陽極の下に、沈みます。これを、陽極泥といいます。"]],
 svg:function(){var o="",C=[["Zn",CB17],["Fe",CB17],["Ni",CB17],["Cu",CU16],["Ag",CC17],["Au",CC17]],i;
  C.forEach(function(c,i){o+=chip17(60+i*118,44,98,46,c[0],1+i*.5,c[1],18,false);});
  o+=G(10,'<path d="M60 100 h318" style="stroke:'+CB17+';stroke-width:4"/>')+tc12(219,122,"Cu より大きい",10.2,14,CB17)+G(38,'<path d="M533 100 h160" style="stroke:'+CC17+';stroke-width:4"/>')+tc12(613,122,"Cu より小さい",38.2,14,CC17);
  o+=beaker17(40,136,720,160,12,CUS18);
  [[100,180],[180,230],[250,190],[140,262],[300,250],[330,200]].forEach(function(p,i){var lab=["Zn²⁺","Fe²⁺","Ni²⁺","Zn²⁺","Fe²⁺","Ni²⁺"][i];o+=G(24+i*.6,'<g class="jit">'+ci17(p[0],p[1],14,lab,i%3==0?"#F2F6FA":i%3==1?"#C9E8B8":"#9ED8A0",0)+'</g>');});
  o+=G(26,tc12(210,162,"イオンのまま水溶液中に残る",26.2,14,INK13));
  [[540,0],[600,2],[660,1],[560,4],[640,5]].forEach(function(p,i){o+=dot18(p[0],162,5,i%2?"#E2C044":"#D8D8D8",38+p[1],0,108,4.5,"",0);});
  o+=G(48,'<ellipse cx="610" cy="278" rx="80" ry="8" style="fill:#4A4A4F"/><circle cx="580" cy="276" r="4" style="fill:#E2C044"/><circle cx="610" cy="278" r="4" style="fill:#D8D8D8"/><circle cx="640" cy="276" r="4" style="fill:#E2C044"/>')+G(46,tc12(400,284,"溶けずに沈む → 陽極泥",46.2,14,INK13));
  return o;}},
/* 9 アルミニウムの製錬① */
{d:70,caps:[[0,"最後は、アルミニウムです。アルミニウムの鉱石は、ボーキサイトです。"],[9,"ボーキサイトから、純粋な酸化アルミニウム Al₂O₃ を取り出します。これを、アルミナといいます。"],[22,"アルミナの融点は、約2000℃と、非常に高く、そのままでは、融かすのが大変です。"],[33,"そこで、氷晶石 Na₃AlF₆ という物質を、融かしておき、そこへ、アルミナを溶かします。すると、約1000℃で、液体になります。"],[48,"このように、高温で融かして液体にしたものを、電気分解することを、溶融塩電解といいます。"],[60,"Al³⁺ の水溶液を電気分解しても、水が還元されて、水素が出るだけで、アルミニウムは得られません。"]],
 svg:function(){var o="";
  o+=box18(24,48,190,44,"ボーキサイト",2,OR13,17)+a10(216,70,284,70,9,OR13,3)+tc12(250,58,"精製",9.2,13,OR13)+box18(286,48,190,44,"アルミナ Al₂O₃",9,CB17,17);
  o+=G(33,'<rect x="500" y="48" width="276" height="44" rx="10" style="fill:'+CC17+';fill-opacity:.16;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(638,76,"氷晶石 Na₃AlF₆(融かす)",33.3,16,INK13);
  o+=G(22,'<rect x="70" y="118" width="90" height="170" rx="6" style="fill:#fff;stroke:var(--line);stroke-width:1.4"/><rect x="70" y="138" width="90" height="150" rx="6" style="fill:'+RD13+';fill-opacity:.75"/>')+tc12(115,312,"アルミナ",22.3,13,INK13)+tc12(115,110,"約2000℃",22.4,15,RD13);
  o+=G(34,'<rect x="220" y="118" width="90" height="170" rx="6" style="fill:#fff;stroke:var(--line);stroke-width:1.4"/><rect x="220" y="203" width="90" height="85" rx="6" style="fill:'+OR13+';fill-opacity:.75"/>')+tc12(265,312,"氷晶石にとかす",34.3,13,INK13)+tc12(265,110,"約1000℃",34.4,15,OR13);
  o+=G(48,'<rect x="360" y="118" width="190" height="170" rx="12" style="fill:'+CC17+';fill-opacity:.1;stroke:'+CC17+';stroke-width:1.6"/>')+tc12(455,160,"溶融塩電解",48.2,20,CC17)+tc12(455,190,"高温で融かした液体を",48.4,13,INK13)+tc12(455,210,"電気分解する",48.6,13,INK13)+tc12(455,260,"電気の力で還元",49,15,CC17);
  o+=G(60,'<rect x="580" y="118" width="196" height="170" rx="12" style="fill:'+RD13+';fill-opacity:.1;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(678,152,"Al³⁺ の水溶液",60.2,15,INK13)+tc12(678,178,"を電気分解すると…",60.4,13,INK13)+tc12(678,222,"H₂ が発生",61,18,BL13)+tc12(678,252,"Al は得られない",62,16,RD13)+G(63,'<path d="M610 272 l130 -140 M740 272 l-130 -140" style="stroke:'+RD13+';stroke-width:5;stroke-linecap:round;opacity:.5"/>');
  return o;}},
/* 10 アルミニウムの製錬② 溶融塩電解 */
{d:78,caps:[[0,"溶融塩電解の装置です。鉄の容器の内側に炭素を張り、融かした氷晶石に、アルミナを溶かしてあります。"],[14,"炭素の電極を、上から差し込みます。"],[20,"アルミナは、Al³⁺ と O²⁻ に分かれています。"],[28,"陰極では、Al³⁺ が電子を受け取って、アルミニウム Al になります。Al は重いので、底にたまります。"],[42,"陽極では、O²⁻ が炭素 C と反応して、一酸化炭素 CO や、二酸化炭素 CO₂ になります。"],[56,"このため、陽極の炭素は、少しずつ減っていくので、取り替えます。"],[66,"アルミニウムの製錬には、大量の電力が必要なので、アルミニウムは、電気の缶詰とよばれます。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="110" y="104" width="580" height="170" rx="8" style="fill:#6B7078;stroke:var(--ink);stroke-width:3"/><rect x="124" y="118" width="552" height="142" rx="4" style="fill:#2B2D31"/>')+G(2,'<rect x="136" y="132" width="528" height="116" rx="3" style="fill:#F7DDA8"/><rect x="136" y="132" width="528" height="12" rx="3" style="fill:#EFE9DC"/>')+G(28,'<rect x="136" y="214" width="528" height="34" rx="3" style="fill:'+AL19+';stroke:#8E9AA6;stroke-width:1.2"/>');
  o+=G(14,'<rect x="236" y="60" width="16" height="48" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="548" y="60" width="16" height="48" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="226" y="108" width="70" height="78" rx="3" style="fill:'+"#2B2D31"+';stroke:var(--ink);stroke-width:2"/><rect x="504" y="108" width="70" height="78" rx="3" style="fill:'+"#2B2D31"+';stroke:var(--ink);stroke-width:2"/><path d="M244 60 V46 H556 V60" style="fill:none;stroke:'+RD13+';stroke-width:5"/>')+G(14.5,tc12(400,38,"電源の + 極へ",14.5,13,RD13)+tc12(261,152,"陽極",14.6,14,"#fff")+tc12(261,170,"(炭素)",14.7,12,"#fff")+tc12(539,152,"陽極",14.8,14,"#fff")+tc12(539,170,"(炭素)",14.9,12,"#fff"));
  o+=G(14.5,'<path d="M110 236 H56 V180" style="fill:none;stroke:'+BL13+';stroke-width:5"/>')+G(14.8,tc12(56,170,"電源の − 極へ",14.8,13,BL13)+tc12(140,258,"炭素の内張り = 陰極",15,11.5,"#fff","start"));
  o+=G(3,tc12(400,164,"氷晶石 + Al₂O₃ の融液",3.2,13,INK13)+tc12(400,182,"(約1000℃)",3.4,12,INK13))+G(28.5,tc12(400,236,"Al(融解)",28.6,14,INK13))+G(3.6,tc12(400,141,"固まった氷晶石",3.7,10.5,"var(--muted)"));
  o+=G(58,'<path d="M690 232 H730 V120" style="fill:none;stroke:#9AA7B5;stroke-width:8"/>')+G(58.3,tc12(740,110,"Al を",58.3,12.5,INK13,"middle")+tc12(740,126,"取り出す",58.4,12.5,INK13,"middle"));
  [[312,134],[322,166],[480,138],[488,170],[400,200]].forEach(function(p,i){o+=dot18(p[0],p[1]+10,10,"#9FB4D0",20+i*.6,0,70-(p[1]-120),5,"Al³⁺",8);});
  [[314,128],[318,176],[490,152]].forEach(function(p,i){o+=dot18(p[0],p[1],10,"#E27D6B",21+i,(p[0]<400?-26:26),-12,3.4,"O²⁻",8);});
  [[222,190],[578,190],[304,190]].forEach(function(p,i){o+=dot18(p[0],p[1],9,"#CFE8F7",44+i*3,(i==2?4:-2),-60,3.8,i==1?"CO":"CO₂",7.5);});
  o+=G(28,tc12(230,300,"陰極: Al³⁺ + 3e⁻ → Al",28.2,15,BL13))+G(42,tc12(580,294,"陽極: C + O²⁻ → CO + 2e⁻",42.2,14,RD13)+tc12(580,312,"C + 2O²⁻ → CO₂ + 4e⁻",43,14,RD13));
  return o;}},
/* 11 製錬法とイオン化傾向 */
{d:46,caps:[[0,"どの金属を、どう製錬するかは、イオン化傾向で、決まります。"],[8,"イオン化傾向が大きい Li から Al までは、酸素と強く結びついていて、炭素では還元できないので、溶融塩電解で、電気の力を使って取り出します。"],[24,"Zn、Fe、Cu など、中くらいの金属は、炭素や一酸化炭素などで還元して、取り出します。"],[36,"イオン化傾向が小さい Ag、Pt、Au は、単体で産出することもあります。"]],
 svg:function(){var o="",w=42,x0=(800-17*w-16*4)/2,col=function(i){return i<=5?CA17:(i==11?"#888":(i<=13?CB17:CC17));};
  IL17.forEach(function(m,i){o+=chip17(x0+i*(w+4),52,w,48,m[0],1+i*.2,col(i),17,i==11);});
  o+=G(8,'<rect x="'+x0+'" y="116" width="'+(6*(w+4)-4)+'" height="104" rx="12" style="fill:'+CA17+';fill-opacity:.14;stroke:'+CA17+';stroke-width:1.8"/>')+tc12(x0+3*(w+4),146,"溶融塩電解",8.2,17,CA17)+tc12(x0+3*(w+4),172,"電気の力で",8.4,13,INK13)+tc12(x0+3*(w+4),192,"還元する",8.6,13,INK13);
  o+=G(24,'<rect x="'+(x0+6*(w+4))+'" y="116" width="'+(5*(w+4)-4)+'" height="104" rx="12" style="fill:'+CB17+';fill-opacity:.14;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(x0+8.5*(w+4),146,"炭素・CO",24.2,17,CB17)+tc12(x0+8.5*(w+4),172,"で還元する",24.4,13,INK13)+tc12(x0+8.5*(w+4),192,"(Zn Fe Ni Sn Pb)",24.6,13,INK13);
  o+=G(25,'<rect x="'+(x0+12*(w+4))+'" y="116" width="'+(2*(w+4)-4)+'" height="104" rx="12" style="fill:'+CB17+';fill-opacity:.14;stroke:'+CB17+';stroke-width:1.8"/>')+tc12(x0+13*(w+4)-2,146,"Cu Hg",25.2,15,CB17)+tc12(x0+13*(w+4)-2,172,"硫化物を",25.4,12,INK13)+tc12(x0+13*(w+4)-2,190,"熱して",25.5,12,INK13)+tc12(x0+13*(w+4)-2,208,"得る",25.6,12,INK13);
  o+=G(36,'<rect x="'+(x0+14*(w+4))+'" y="116" width="'+(3*(w+4)-4)+'" height="104" rx="12" style="fill:'+CC17+';fill-opacity:.14;stroke:'+CC17+';stroke-width:1.8"/>')+tc12(x0+15.5*(w+4)-2,146,"単体で",36.2,15,CC17)+tc12(x0+15.5*(w+4)-2,170,"産出",36.4,15,CC17);
  o+=a10(60,252,740,252,4,OR13,3)+tc12(40,282,"大",4.2,18,RD13)+tc12(760,282,"小",4.2,18,BL13)+tc12(400,282,"イオン化傾向  大きいほど、取り出すのに大きなエネルギーが必要",8,15,"var(--muted)");
  o+=pill13(150,292,500,"鉄 → 炭素で還元 ・ 銅 → 硫化物を熱する ・ Al → 溶融塩電解",40,13,OR13);
  return o;}}
];
addHd2(L19,1,[[0,56,"鉱石から金属へ"]]);addHd2(L19,2,[[0,78,"鉄の製錬(溶鉱炉)"]]);addHd2(L19,3,[[0,64,"鉄の製錬(反応)"]]);addHd2(L19,4,[[0,56,"銑鉄と鋼"]]);addHd2(L19,5,[[0,54,"銅の製錬"]]);addHd2(L19,6,[[0,44,"電気分解"]]);addHd2(L19,7,[[0,70,"銅の電解精錬"]]);addHd2(L19,8,[[0,54,"不純物のゆくえ"]]);addHd2(L19,9,[[0,70,"アルミニウムの製錬"]]);addHd2(L19,10,[[0,78,"溶融塩電解"]]);addHd2(L19,11,[[0,46,"製錬法とイオン化傾向"]]);
/* 問いかけ: 銅の電解精錬のあと(アルミニウムの前)に入れる */
askAdd(L19,ask({ans:"取り出せない",q:"酸化アルミニウム(アルミナ) Al₂O₃ を、鉄鉱石と同じように、コークス(炭素 C)と加熱して、|アルミニウムの単体を取り出せるでしょうか。イオン化列を手がかりに、考えましょう。",cap:"酸化アルミニウム、アルミナを、鉄鉱石と同じように、コークス、つまり炭素と加熱して、アルミニウムの単体を取り出せるでしょうか。イオン化列を手がかりに、考えてみましょう。",
 ac:"答えは、取り出せない、です。アルミニウムは、鉄よりイオン化傾向が大きく、酸素と強く結びついているので、炭素では、酸素をうばえません。そこで、電気の力で還元する方法が、必要になります。",
 figQ:function(r){var o="";o+=box18(40,150,130,52,"Al₂O₃",1,CB17,20)+tc12(200,184,"+",1.2,24,INK13)+box18(224,150,90,52,"C",1.3,CK18,20)+a10(320,176,392,176,1.6,OR13,3)+tc12(356,162,"加熱",1.8,14,OR13)+tc12(420,186,"Al ?",2,22,OR13)+tc12(230,250,"Fe₂O₃ + 3CO → 2Fe + 3CO₂ のように…",2.4,14,"var(--muted)");return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,168,"Al は Fe よりイオン化傾向が大きい",r,16,RD13,"start")+tc12(40,198,"→ O と強く結びついている",r+2,16,INK13,"start")+tc12(40,228,"→ C では O をうばえない",r+4,16,INK13,"start")+pill13(40,248,370,"電気の力で還元する(溶融塩電解)",r+6,14,OR13);
   o+=chip17(480,184,70,56,"Al",r+1,CA17,22)+tc12(590,222,">",r+1.3,26,INK13)+chip17(620,184,70,56,"Fe",r+1.6,CB17,22)+tc12(515,264,"大",r+2,15,RD13)+tc12(655,264,"小",r+2,15,BL13);return o;}}),9);
/* 12 まとめ */
L19.push({d:58,caps:[[0,"第19回のまとめです。"],[4,"鉱石から単体を取り出す操作が製錬、粗金属の純度を高める操作が精錬です。"],[14,"鉄は、溶鉱炉で、鉄鉱石を CO で還元して、銑鉄にします。転炉で炭素を減らしたものが、鋼です。"],[28,"銅は、黄銅鉱から粗銅をつくり、電解精錬で、純銅にします。陽極で Cu が溶け、陰極で Cu が析出し、Ag や Au は、陽極泥になります。"],[44,"アルミニウムは、イオン化傾向が大きいので、アルミナを氷晶石に溶かして、溶融塩電解で取り出します。"]],
 svg:function(){var R=[["製錬・精錬","製錬 = 鉱石から単体 ・ 精錬 = 粗金属の純度を高める",4],["鉄","鉄鉱石 + CO → 銑鉄(C 約4%)→ 転炉 → 鋼(C 0.02〜2%)",14],["銅","黄銅鉱 → 粗銅 → 電解精錬 → 純銅 ・ 陽極 Cu → Cu²⁺ ・ 陰極 Cu²⁺ → Cu",28],["アルミニウム","Al₂O₃ を氷晶石に溶かし、溶融塩電解 ・ 陰極 Al³⁺ + 3e⁻ → Al",44]],o="";
  R.forEach(function(r,i){var y=44+i*60;o+=cardR(24,y,752,52,r[2])+tt(40,y+32,r[0],r[2]+.2,17,"nm","start")+tt(190,y+31,r[1],r[2]+.5,13,"cl","start");});
  o+=pill13(150,290,500,"どの方法を使うかは イオン化傾向 で決まる",54,15,OR13);return o;}});
/* ========== 第19回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[19]=[
{t:"挑戦1 黄鉄鉱から 98 % 硫酸をつくるときの酸素",
 q:"硫酸は、黄鉄鉱 FeS<sub>2</sub> を原料として、次の3つの反応でつくられる。<br>① 4FeS<sub>2</sub> + 11O<sub>2</sub> → 2Fe<sub>2</sub>O<sub>3</sub> + 8SO<sub>2</sub><br>② 2SO<sub>2</sub> + O<sub>2</sub> → 2SO<sub>3</sub><br>③ SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub><br>この方法で、質量パーセント濃度 98 % の硫酸 1.0 × 10<sup>3</sup> kg をつくりたい。原子量は H = 1.0、O = 16、S = 32 とし、反応はすべて完全に進むものとする。",
 sub:["FeS<sub>2</sub> 4 mol から、H<sub>2</sub>SO<sub>4</sub> は何 mol できるか。","98 % 硫酸 1.0 × 10<sup>3</sup> kg にふくまれる H<sub>2</sub>SO<sub>4</sub> は何 mol か。","必要な O<sub>2</sub> は何 kg か。また、標準状態で何 m<sup>3</sup> か。有効数字2桁で答えよ。(標準状態で 22.4 L/mol)"],
 hints:["FeS<sub>2</sub> 4 個の S は 8 個。S の数は、SO<sub>2</sub> → SO<sub>3</sub> → H<sub>2</sub>SO<sub>4</sub> と変わっても、そのまま引きつがれる。","③ では O<sub>2</sub> は使わない。O<sub>2</sub> を使うのは ① と ② だけである。","① と ② で使う O<sub>2</sub> の物質量を足し、H<sub>2</sub>SO<sub>4</sub> 1 mol あたりの O<sub>2</sub> の物質量を求めると、あとは比例で計算できる。"],
 ans:"(1) 8 mol　(2) 1.0 × 10<sup>4</sup> mol　(3) 6.0 × 10<sup>2</sup> kg、4.2 × 10<sup>2</sup> m<sup>3</sup>",
 sol:["<b>(1)</b> ① で SO<sub>2</sub> が 8 mol でき、② で SO<sub>3</sub> も 8 mol、③ で H<sub>2</sub>SO<sub>4</sub> も <b>8 mol</b> できる。(S の物質量は変わらない。FeS<sub>2</sub> 1 mol から H<sub>2</sub>SO<sub>4</sub> 2 mol)","<b>(2)</b> H<sub>2</sub>SO<sub>4</sub> の質量は 1.0 × 10<sup>6</sup> g × "+FR("98","100")+" = 9.8 × 10<sup>5</sup> g。モル質量 98 g/mol より、"+FR("9.8 × 10<sup>5</sup> g","98 g/mol")+" = <b>1.0 × 10<sup>4</sup> mol</b>","<b>(3)</b> FeS<sub>2</sub> 4 mol あたりの O<sub>2</sub>: ① で 11 mol、② で SO<sub>2</sub> 8 mol を SO<sub>3</sub> にするのに 4 mol。合計 15 mol。これで H<sub>2</sub>SO<sub>4</sub> が 8 mol できる。","つまり O<sub>2</sub> : H<sub>2</sub>SO<sub>4</sub> = 15 : 8。必要な O<sub>2</sub> は 1.0 × 10<sup>4</sup> mol × "+FR("15","8")+" = 1.875 × 10<sup>4</sup> mol","質量は 1.875 × 10<sup>4</sup> mol × 32 g/mol = 6.0 × 10<sup>5</sup> g = <b>6.0 × 10<sup>2</sup> kg</b>","体積は 1.875 × 10<sup>4</sup> mol × 22.4 L/mol = 4.2 × 10<sup>5</sup> L = <b>4.2 × 10<sup>2</sup> m<sup>3</sup></b>","(考え方のまとめ) 目的物 H<sub>2</sub>SO<sub>4</sub> の物質量 → 係数の比 → O<sub>2</sub> の物質量、とたどる。段階が多いときは、途中の物質をまとめた比(O<sub>2</sub> : H<sub>2</sub>SO<sub>4</sub> = 15 : 8)をつくる。"]},
{t:"挑戦2 銅の電解精錬",
 q:"質量パーセントで Cu 96.0 %、Zn 3.25 %、Ag 0.75 % をふくむ粗銅 1.00 × 10<sup>3</sup> g を陽極、純銅を陰極として、硫酸酸性の硫酸銅(Ⅱ)水溶液を、低い電圧で電気分解した。陽極の粗銅はすべて溶けた(Ag は溶けずに沈んだ)。陰極では Cu<sup>2+</sup> だけが還元され、Zn<sup>2+</sup> は水溶液中に残るものとする。原子量は Cu = 64、Zn = 65 とする。",
 sub:["陽極の下に沈んだ陽極泥は何 g か。","陽極で溶けた Cu と Zn が放出した電子は、あわせて何 mol か。","陰極に析出した Cu は何 g か。","電気分解の前後で、水溶液中の Cu<sup>2+</sup> の物質量は、何 mol 増えたか、または減ったか。"],
 hints:["Ag は Cu よりイオン化傾向が小さいので、溶けずに陽極泥になる。","陽極で、Cu → Cu<sup>2+</sup> + 2e<sup>-</sup>、Zn → Zn<sup>2+</sup> + 2e<sup>-</sup>。どちらも金属 1 mol あたり電子 2 mol を放出する。","陽極が放出した電子は、すべて陰極に届く。陰極では Cu<sup>2+</sup> + 2e<sup>-</sup> → Cu。"],
 ans:"(1) 7.5 g　(2) 31.0 mol　(3) 9.92 × 10<sup>2</sup> g　(4) 0.50 mol 減った",
 sol:["粗銅 1.00 × 10<sup>3</sup> g の内訳は、Cu が 960 g、Zn が 32.5 g、Ag が 7.5 g。","<b>(1)</b> Ag は溶けずに陽極泥となるので、<b>7.5 g</b>","<b>(2)</b> Cu は "+FR("960","64")+" = 15.0 mol、Zn は "+FR("32.5","65")+" = 0.500 mol。それぞれ 2 価の陽イオンになるので、電子は 2 × 15.0 + 2 × 0.500 = <b>31.0 mol</b>","<b>(3)</b> 電子 31.0 mol は、すべて陰極に届き、Cu<sup>2+</sup> + 2e<sup>-</sup> → Cu で、"+FR("31.0","2")+" = 15.5 mol の Cu になる。質量は 15.5 × 64 = 992 g ≒ <b>9.92 × 10<sup>2</sup> g</b>(陽極の Cu の 960 g より多い)","<b>(4)</b> 陽極から水溶液に出た Cu<sup>2+</sup> は 15.0 mol、陰極で使われた Cu<sup>2+</sup> は 15.5 mol。差し引き 15.0 − 15.5 = −0.50 より、<b>0.50 mol 減った</b>。(かわりに Zn<sup>2+</sup> が 0.500 mol 増えている)","(考え方のまとめ) 陽極で放出された電子の総量 = 陰極で受け取る電子の総量。Cu より前に並ぶ Zn が電子を放出したぶん、陰極の Cu は増え、水溶液の Cu<sup>2+</sup> は減る。"]}
];

/*L2CHVID_ALL*/
(function(){
function W_(s){var u=0;for(var i=0;i<s.length;i++)u+=s.charCodeAt(i)>255?1:.56;return u;}
function fz(s,mx){return Math.max(15,Math.min(mx||26,Math.floor(730/W_(s))));}
// 1つの場面: 見出し + 順に現れる式(各式に字幕) + 答えのカード
function PART(h,steps,ans,ansCap,fig){
  var n=steps.length,T=5,sp=n<=3?58:(n==4?50:40),caps=[],i;
  for(i=0;i<n;i++)caps.push([+(.3+i*T).toFixed(1),steps[i][1]]);
  var ta=+(.3+n*T).toFixed(1);if(ans)caps.push([ta,ansCap||""]);
  var d=ans?ta+4.5:ta+1.5;
  return {_h:h,_s:steps,_a:ans,_c:ansCap,d:d,caps:caps,svg:function(){
    var o=tt(400,40,h,.2,23,"hv"),j,fs=99;steps.forEach(function(s){fs=Math.min(fs,fz(s[0],n<=2?34:(n==3?30:26)));});
    if(fig)o+=fig();
    for(j=0;j<n;j++)o+=tt(400,(fig?100:90)+j*sp,steps[j][0],+(.3+j*T).toFixed(1),fs,"nm");
    if(ans)o+=G(ta,'<rect class="card" x="130" y="266" width="540" height="58" rx="14"/>')+tt(400,305,ans,ta+.2,fz(ans,30),"hv");
    return o;}};
}
function V(tag,i,sc){CHAL[tag][i].vid={sc:sc};}
var P=PART;

/* ---- 第2回 挑戦2 ---- */
V(2,1,[
 P("問題の整理",[["CuSO₄(無水物)の溶解度: 60℃ 40 g ・ 20℃ 20 g","硫酸銅(Ⅱ)の溶解度は、60℃で40 g、20℃で20 g(水100 gあたりの無水物)です。"],["結晶は CuSO₄・5H₂O(式量 160 + 5×18 = 250)","結晶は五水和物で、式量は160 + 90 = 250。結晶1 g中に、CuSO₄が160/250 g、水が90/250 g含まれます。"]]),
 P("(1) 60℃の飽和水溶液 560 g を 20℃まで冷却",[["560 g = 水 400 g + CuSO₄ 160 g","60℃の飽和水溶液は溶質:水=40:100なので、560 gは、水400 gとCuSO₄ 160 gです。"],["結晶 x g 中:CuSO₄ 0.64x g、水 0.36x g","析出する結晶をx gとすると、その中にCuSO₄が0.64x g、水が0.36x g含まれます。"],["残り:CuSO₄ (160 − 0.64x) g、水 (400 − 0.36x) g","残った溶液は20℃の飽和水溶液なので、溶質:水=20:100です。"],["(160 − 0.64x) : (400 − 0.36x) = 20 : 100","溶質と水の比を式にします。"],["5(160 − 0.64x) = 400 − 0.36x → x = 140.8","5倍して解くと、400 = 2.84x、x = 140.8 です。"]],"(1) 1.4 × 10² g","有効数字2桁で、1.4×10² gです。"),
 P("(2) 結晶 50 g から 60℃の飽和水溶液をつくる",[["結晶 50 g 中:CuSO₄ 32 g、水 18 g","結晶50 g中には、CuSO₄が50×160/250=32 g、水が50×90/250=18 g含まれます。"],["加える水を y g とする → 水は (18 + y) g","加える水をy gとすると、溶液中の水は(18+y) gです。"],["60℃の飽和: 32 : (18 + y) = 40 : 100","60℃の飽和水溶液は、溶質:水=40:100です。"],["18 + y = 80 → y = 62","32×100/40=80より、18+y=80です。"]],"(2) 62 g","加える水は62 gです。"),
 P("答え",[["(1) 1.4 × 10² g　　(2) 62 g","答えは、(1)1.4×10² g、(2)62 gです。"],["水和物は、無水物と水に分けて追う","ポイントは、水和物を無水物と水に分けて、溶質と水を別々に追うことです。"]])
]);

/* ---- 第5回 挑戦1 ---- */
V(5,0,[
 {d:14,caps:[[0,"半減期は12日。12日たつごとに、残る量が半分になっていきます。"],[7,"60日は、12日の5回分。5回半分にすると、はじめの 1/32 になります。"]],
  svg:function(){var o="",i,x=110,L=["0日","12日","24日","36日","48日","60日"],F=["1","1/2","1/4","1/8","1/16","1/32"];
   o+=tt(400,34,"半減期 12 日:残る量",.2,22,"hv");
   for(i=0;i<6;i++){var w=Math.round(520/Math.pow(2,i)),t=+(1+i*1.1).toFixed(1);
    o+=G(t,'<text x="30" y="'+(84+i*42)+'" style="font:700 16px sans-serif;fill:#E9F0FF">'+L[i]+'</text><rect x="'+x+'" y="'+(62+i*42)+'" width="'+w+'" height="30" style="fill:#7FB6E8;stroke:rgba(255,255,255,.4)"/><text x="'+(x+w+10)+'" y="'+(84+i*42)+'" style="font:700 17px sans-serif;fill:#FFD65C">'+F[i]+'</text>');}
   return o;}},
 P("(1) 60日は半減期の何回分?",[["n = 60 日 ÷ 12 日 = 5(回分)","半減期の回数は、経過した時間÷半減期で決まります。60÷12で5回分です。"]],"(1) 5回分","(1)の答えは5回分です。"),
 P("(2) 60日後に残る数は?",[["半減期が5回分 → (1/2)⁵ 倍","5回半分にするので、(1/2)の5乗倍です。指数に入る数は5です。"],["(1/2)⁵ = 1/2⁵ = 1/32","1/2⁵ = 1/32 倍です。"]],"(2) (1/2)⁵ = 1/32 倍","(2)の答えは1/32倍です。"),
 P("(3) 480 mg は 60日後に?",[["480 mg × 1/32 = 15 mg","はじめの量×(1/2)⁵で、480×1/32=15 mgです。"]],"(3) 15 mg","(3)の答えは15 mgです。"),
 P("(4) 1/64 になるのは何日後?",[["1/64 = (1/2)⁶ ( 2を6回かけて64 )","1/64は、(1/2)の6乗です。2を6回かけると64になります。"],["半減期 6 回分 → 12 日 × 6 = 72 日後","半減期6回分なので、12日×6=72日後です。"]],"(4) 72 日後","(4)の答えは72日後です。"),
 P("答え",[["(1) 5回分　(2) 1/32 倍　(3) 15 mg　(4) 72 日後","答えは、(1)5回分、(2)1/32倍、(3)15 mg、(4)72日後です。"],["経過時間 ÷ 半減期 = n → (1/2)ⁿ","ポイントは、経過時間÷半減期でnを出して、(1/2)のn乗にすることです。"]])
]);

/* ---- 第5回 挑戦2 ---- */
V(5,1,[
 P("問題の整理",[["炭素14の半減期 = 5730 年","炭素14は、木が枯れてから、半減期5730年で減っていきます。"],["残る割合 = (1/2)ⁿ(n = 経過年数 ÷ 5730)","残る割合は、(1/2)のn乗。nは、経過年数÷5730です。"]]),
 P("(1) 割合が 1/8 のとき",[["1/8 = 1/2³ = (1/2)³","1/8は、(1/2)の3乗です。"]],"(1) 3(半減期3回分)","□は3、半減期3回分です。"),
 P("(2) 何年前に枯れた?",[["5730 年 × 3 = 17190 年","半減期3回分なので、5730年×3=17190年です。"],["≒ 1.7 × 10⁴ 年前","有効数字2桁にして、約1.7×10⁴年前です。"]],"(2) 1.7 × 10⁴ 年前","(2)の答えは約1.7×10⁴年前です。"),
 P("(3) 11460 年前に枯れた木片は?",[["n = 11460 ÷ 5730 = 2","半減期の回数は、11460÷5730で2回分です。"],["(1/2)² = 1/4 倍","2回半分なので、(1/2)の2乗、1/4倍です。"]],"(3) 1/4 倍","(3)の答えは1/4倍です。"),
 P("答え",[["(1) 3　(2) 1.7 × 10⁴ 年前　(3) 1/4 倍","答えは、(1)3、(2)1.7×10⁴年前、(3)1/4倍です。"]])
]);


/* ---- 第5回 挑戦3 ---- */
V(5,2,[
 P("問題の整理",[["炭素14の半減期 = 5730 年 ・ √2 = 1.41","半減期は5730年。√2は1.41として計算します。"],["残る割合 = (1/2)ⁿ(n = 経過年数 ÷ 5730)","経過年数が半減期の整数倍でなくても、残る割合は(1/2)のn乗です。nは、経過年数÷5730です。"]]),
 P("(1) 8595 年前に枯れた木片",[["n = 8595 ÷ 5730 = 1.5(回分)","半減期の回数は、8595÷5730で1.5回分。整数ではありません。"],["(1/2)^1.5 = (1/2)^1 × (1/2)^0.5","1.5を、1と0.5に分けます。"],["(1/2)^0.5 = 1/√2 = √2/2","(1/2)の0.5乗は、1/√2、つまり√2/2です。"],["1/2 × √2/2 = √2/4 = 1.41/4","かけると、√2/4。1.41を入れます。"]],"(1) 約 0.35 倍","(1)の答えは約0.35倍です。"),
 P("(2) 2865 年前に枯れた木片",[["n = 2865 ÷ 5730 = 0.5(回分)","2865は5730のちょうど半分。半減期0.5回分です。"],["(1/2)^0.5 = 1/√2 = √2/2 = 1.41/2","(1/2)の0.5乗は、√2/2=1.41/2です。"]],"(2) 約 0.71 倍","(2)の答えは約0.71倍。半分よりも多く残っています。"),
 P("(3) √2/8 倍だった木片は?",[["√2/8 = 2^0.5 / 2³ = 2^(−2.5)","√2を2の0.5乗、8を2の3乗で表すと、2の−2.5乗です。"],["= (1/2)^2.5 → n = 2.5(回分)","これは、(1/2)の2.5乗。半減期2.5回分です。"],["5730 年 × 2.5 = 14325 年","5730年に2.5をかけて、14325年です。"]],"(3) 約 1.4 × 10⁴ 年前","有効数字2桁で、約1.4×10⁴年前です。"),
 P("答え",[["(1) 0.35 倍　(2) 0.71 倍　(3) 1.4 × 10⁴ 年前","答えは、(1)0.35倍、(2)0.71倍、(3)1.4×10⁴年前です。"],["小数の指数は、整数部分と 0.5 に分ける","ポイントは、小数の指数を、整数の部分と0.5に分けることです。(1/2)の0.5乗は、1/√2です。"]])
]);

/* ---- 第12回 挑戦1 ---- */
V(12,0,[
 P("問題の整理",[["ステアリン酸 w g を、ヘキサン V mL に溶かす","ステアリン酸w gをヘキサンV mLに溶かした溶液をつくります。"],["その溶液 v mL を水面に滴下 → 単分子膜(面積 S cm²)","この溶液をv mL水面に滴下すると、ヘキサンが蒸発して、面積S cm²の単分子膜ができます。"],["1分子の面積 a cm²、モル質量 M","ステアリン酸1分子が占める面積はa cm²、モル質量はMです。"]]),
 P("(1) 滴下した溶液中の質量は?",[["滴下した割合 = v / V","溶液V mLのうち、v mLを滴下したので、割合はv/Vです。"],["質量 = w × v/V g","よって、ステアリン酸の質量は、w×v/V gです。"]],"(1) w v / V [g]","(1)の答えは、wv/V gです。"),
 P("(2) 物質量は?",[["物質量 = 質量 ÷ モル質量","物質量は、質量÷モル質量です。"],["(w v / V) ÷ M = w v / (V M) mol","質量w v/VをMで割って、wv/(VM) molです。"]],"(2) w v / (V M) [mol]","(2)の答えは、wv/(VM) molです。"),
 P("(3) アボガドロ定数 Nₐ は?",[["分子の数 = 物質量 × Nₐ = w v / (V M) × Nₐ","分子の数は、物質量×Nₐです。"],["面積:S = 分子の数 × a = w v / (V M) × Nₐ × a","単分子膜の面積は、分子の数×1分子の面積aに等しいので、この式が立ちます。"],["Nₐ について解く","Nₐについて解きます。"]],"(3) Nₐ = S V M / (a w v) [/mol]","(3)の答えは、Nₐ = SVM/(awv)です。"),
 P("(4) 数値を入れる",[["Nₐ = 33 × 100 × 284 / (2.2×10⁻¹⁵ × 1.42×10⁻² × 0.050)","値を代入します。"],["= 9.372×10⁵ / 1.562×10⁻¹⁸","分子は9.372×10⁵、分母は1.562×10⁻¹⁸です。"],["≒ 6.0 × 10²³ /mol","計算すると、約6.0×10²³ /molです。"]],"(4) 6.0 × 10²³ /mol","(4)の答えは、6.0×10²³ /molです。"),
 P("答え",[["質量 → 物質量 → 分子の数 → 面積","ポイントは、質量、物質量、分子の数、面積と順にたどることです。"],["面積が合う式を立てて、Nₐ を求める","面積が合うという式を立てて、アボガドロ定数を求めます。"]])
]);

/* ---- 第12回 挑戦2 ---- */
V(12,1,[
 P("問題の整理",[["濃硫酸:98 %、密度 1.8 g/cm³、H₂SO₄ = 98 g/mol","質量パーセント濃度98%、密度1.8 g/cm³の濃硫酸を使います。"],["つくる:2.0 mol/L の希硫酸 500 mL","これを水でうすめて、2.0 mol/Lの希硫酸500 mLをつくります。"]]),
 P("(1) 濃硫酸のモル濃度",[["1 L = 1000 cm³ の質量 = 1.8 × 1000 = 1800 g","濃硫酸1 Lの質量は、1.8×1000=1800 gです。"],["H₂SO₄ = 1800 × 98/100 = 1764 g","そのうち98%がH₂SO₄なので、1764 gです。"],["1764 ÷ 98 = 18 mol → 18 mol/L","物質量は1764÷98=18 mol。1 L中に18 molなので、18 mol/Lです。"]],"(1) 18 mol/L","(1)の答えは18 mol/Lです。"),
 P("(2) 必要な濃硫酸は?",[["希硫酸 500 mL 中:2.0 × 0.500 = 1.0 mol","つくる希硫酸中のH₂SO₄は、2.0×0.500=1.0 molです。"],["うすめる前後で、物質量は等しい","うすめても、H₂SO₄の物質量は変わりません。"],["18 × x/1000 = 1.0 → x = 55.5…","濃硫酸をx mLとすると、18×x/1000=1.0。x=55.5…です。"]],"(2) 56 mL","有効数字2桁で、56 mLです。"),
 P("(3) 安全なうすめ方",[["水に、濃硫酸を少しずつ加える","水に濃硫酸を少しずつ加えます。"],["濃硫酸は水に溶けるとき、大量の熱が出る","濃硫酸が水に溶けるときは、大量の熱が出るからです。"],["逆だと、水が沸騰してはねて危険","濃硫酸に水を入れると、水が沸騰して濃硫酸がはね、危険です。"]],"(3) 水に濃硫酸を少しずつ","かき混ぜながら少しずつ加え、冷めてから標線まで水を加えます。"),
 P("答え",[["(1) 18 mol/L　(2) 56 mL　(3) 水に濃硫酸","答えは、(1)18 mol/L、(2)56 mL、(3)水に濃硫酸を少しずつです。"]])
]);

/* ---- 第15回 挑戦1 ---- */
V(15,0,[
 P("問題の整理",[["0.10 mol/L 塩酸 20 mL + 0.10 mol/L Ba(OH)₂ 20 mL","0.10 mol/Lの塩酸20 mLに、0.10 mol/Lの水酸化バリウム水溶液20 mLを加えました。"],["Kw = 1.0 × 10⁻¹⁴、log₁₀2 = 0.30、全体 40 mL","水のイオン積はKw=1.0×10⁻¹⁴、log₁₀2=0.30、混合後は40 mLです。"]]),
 P("まず、H⁺ と OH⁻ の物質量を比べる",[["H⁺:1 × 0.10 × 20 = 2.0 mmol","塩酸は1価の酸なので、H⁺は2.0 mmolです。"],["OH⁻:2 × 0.10 × 20 = 4.0 mmol","Ba(OH)₂は2価の塩基なので、OH⁻は4.0 mmolです。"],["OH⁻ が多い → OH⁻ が 2.0 mmol 余る","OH⁻のほうが多いので、OH⁻が2.0 mmol余ります。H⁺ではなく、OH⁻から濃度を求めます。"]],"OH⁻ が 2.0 mmol 余る","塩基性になるので、OH⁻から計算します。"),
 P("余った OH⁻ から pH を求める",[["[OH⁻] = 2.0 mmol ÷ 40 mL = 5.0 × 10⁻² mol/L","余ったOH⁻を、全体の40 mLで割ります。"],["[H⁺] = Kw / [OH⁻] = 2.0 × 10⁻¹³ mol/L","水のイオン積から、[H⁺]を出します。"],["pH = −log₁₀(2.0 × 10⁻¹³) = 13 − 0.30","pHは、13 − log₁₀2 = 13 − 0.30です。"]],"pH = 12.70","答えは、pH = 12.70です。"),
 P("答え",[["pH = 12.70","答えは、pH 12.70です。"],["別解:pOH = 1.30 → pH = 14 − 1.30","別解として、pOH=1.30から、pH=14−1.30=12.70と求めても同じです。"]])
]);

/* ---- 第15回 挑戦2 ---- */
V(15,1,[
 P("問題の整理",[["0.050 mol/L H₂SO₄ 100 mL に、NH₃ をすべて吸収","0.050 mol/Lの硫酸100 mLに、アンモニアをすべて吸収させます。"],["残った酸を、0.10 mol/L NaOH 50 mL で中和","残った酸を、0.10 mol/LのNaOH 50 mLで中和しました。"]]),
 P("(1) 吸収された NH₃ の物質量",[["H₂SO₄ の H⁺:2 × 0.050 × 100 = 10 mmol","硫酸は2価の酸なので、H⁺は10 mmolです。"],["NaOH の OH⁻:1 × 0.10 × 50 = 5.0 mmol","NaOHのOH⁻は5.0 mmolです。"],["H⁺ = NH₃ + OH⁻  →  10 = n + 5.0","H⁺の物質量は、NH₃とNaOHのOH⁻の合計に等しくなります。"]],"(1) 5.0 × 10⁻³ mol","n = 5.0 mmol = 5.0×10⁻³ molです。"),
 P("(2) 標準状態での体積",[["5.0 × 10⁻³ mol × 22.4 L/mol","物質量にモル体積22.4 L/molをかけます。"],["= 0.112 L = 112 mL","0.112 L、つまり112 mLです。"]],"(2) 112 mL","(2)の答えは112 mLです。"),
 P("(3) 指示薬は?",[["終点:(NH₄)₂SO₄ と Na₂SO₄ の水溶液","終点では、硫酸アンモニウムと硫酸ナトリウムの水溶液になっています。"],["NH₄⁺ が加水分解 → 弱い酸性","NH₄⁺が加水分解するので、中和点は酸性側にあります。"],["酸性側に変色域 → メチルオレンジ","変色域が酸性側にある、メチルオレンジを使います。"]],"(3) メチルオレンジ","フェノールフタレインだと、NH₄⁺の分までNaOHを加えて、誤差が出ます。"),
 P("答え",[["(1) 5.0 × 10⁻³ mol　(2) 112 mL　(3) メチルオレンジ","答えは、(1)5.0×10⁻³ mol、(2)112 mL、(3)メチルオレンジです。"]])
]);

/* ---- 第18回 挑戦1 ---- */
V(18,0,[
 P("問題の整理",[["負極 Pb + SO₄²⁻ → PbSO₄ + 2e⁻","負極では、PbがPbSO₄になり、電子を2個出します。"],["正極 PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ → PbSO₄ + 2H₂O","正極では、PbO₂がPbSO₄になり、水が2個できます。"],["電子 2.00 mol が流れた → どちらの電極も 1.00 mol 反応","式の電子は2e⁻なので、電子2.00 molなら、どちらの電極も1.00 mol反応します。"]]),
 P("(1) 負極の質量の増加",[["Pb(207) → PbSO₄(303)","負極は、Pb(207)がPbSO₄(303)になります。"],["1.00 mol あたり 303 − 207 = 96 g 増える","SO₄が付くぶん、1.00 molあたり96 g増えます。"]],"(1) 96.0 g 増加","(1)の答えは96.0 gの増加です。"),
 P("(2) 正極の質量の増加",[["PbO₂(239) → PbSO₄(303)","正極は、PbO₂(239)がPbSO₄(303)になります。"],["1.00 mol あたり 303 − 239 = 64 g 増える","SO₂のぶん、1.00 molあたり64 g増えます。"]],"(2) 64.0 g 増加","(2)の答えは64.0 gの増加です。"),
 P("(3) 放電後の電解液の濃度",[["はじめの H₂SO₄ = 1300 × 0.350 = 455 g","はじめのH₂SO₄は、1300×0.350=455 gです。"],["H₂SO₄ は 196 g 減り、水は 36 g 増える","H₂SO₄は両極で合わせて2.00 mol、196 g減ります。水は正極で2.00 mol、36 g増えます。"],["溶液 1140 g ・ H₂SO₄ 259 g","溶液は1300−196+36=1140 g、H₂SO₄は455−196=259 gになります。"],["濃度 = 259 ÷ 1140 × 100","溶質÷溶液×100で、濃度を出します。"]],"(3) 22.7 %","(3)の答えは22.7%です。35.0%から、約12.3ポイント下がります。"),
 P("答え",[["(1) 96.0 g　(2) 64.0 g　(3) 22.7 %","答えは、(1)96.0 g、(2)64.0 g、(3)22.7%です。"],["溶質と溶液の質量を、別々に追う","ポイントは、溶質は減り、水は増えるので、溶質と溶液の質量を別々に追うことです。"]])
]);

/* ---- 第18回 挑戦2 ---- */
V(18,1,[
 P("問題の整理",[["負極 H₂ → 2H⁺ + 2e⁻ ・ 正極 O₂ + 4H⁺ + 4e⁻ → 2H₂O","燃料電池では、負極でH₂が電子を出し、正極でO₂が水になります。"],["H₂ 22.4 L(標準状態)を反応 ・ リン酸 85.0 % 100 g","標準状態で22.4 Lの水素を反応させます。電解液は、85.0%のリン酸水溶液100 gです。"]]),
 P("(1)〜(3) 電子・酸素・水",[["H₂ 22.4 L = 1.00 mol → 電子 2.00 mol","水素22.4 Lは1.00 mol。H₂1 molから電子2 molが出るので、電子は2.00 molです。"],["O₂:電子 4 mol あたり 1 mol → 0.500 mol = 11.2 L","正極では、電子4 molあたりO₂が1 mol。電子2.00 molなら、O₂は0.500 mol、11.2 Lです。"],["H₂O:電子 4 mol あたり 2 mol → 1.00 mol = 18.0 g","正極では、電子4 molあたり水が2 mol。電子2.00 molなら、水は1.00 mol、18.0 gです。"]],"(1) 2.00 mol (2) 11.2 L (3) 18.0 g","(1)から(3)の答えです。"),
 P("(4) 反応後の電解液の濃度",[["リン酸は 85.0 g のまま(変化しない)","リン酸の質量は、85.0 gのまま変わりません。"],["溶液 = 100 + 18.0 = 118 g","溶液は、生じた水が加わって118 gです。"],["濃度 = 85.0 ÷ 118 × 100","溶質÷溶液×100です。"]],"(4) 72.0 %","(4)の答えは72.0%です。"),
 P("答え",[["(1) 2.00 mol　(2) 11.2 L　(3) 18.0 g　(4) 72.0 %","答えは、(1)2.00 mol、(2)11.2 L、(3)18.0 g、(4)72.0%です。"],["溶質は一定、溶液の質量だけが増える","燃料電池は水を生じるので、電解液は少しずつうすまります。"]])
]);

/* ---- 第19回 挑戦1 ---- */
V(19,0,[
 P("問題の整理",[["① 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂","黄鉄鉱FeS₂から、硫酸は3つの反応でつくられます。"],["② 2SO₂ + O₂ → 2SO₃　③ SO₃ + H₂O → H₂SO₄","①でSO₂、②でSO₃、③でH₂SO₄ができます。"],["98 % 硫酸 1.0 × 10³ kg をつくる","98%硫酸1.0×10³ kgをつくるときの、酸素の量を求めます。"]]),
 P("(1) FeS₂ 4 mol から H₂SO₄ は?",[["① FeS₂ 4 mol → SO₂ 8 mol","①で、SO₂が8 molできます。"],["② SO₂ 8 mol → SO₃ 8 mol","②で、SO₃も8 molです。"],["③ SO₃ 8 mol → H₂SO₄ 8 mol","③で、H₂SO₄も8 molできます。Sの物質量は変わりません。"]],"(1) 8 mol","(1)の答えは8 molです。"),
 P("(2) 98 % 硫酸 1.0 × 10³ kg 中の H₂SO₄",[["1.0 × 10⁶ g × 98/100 = 9.8 × 10⁵ g","98%硫酸1.0×10³ kgは1.0×10⁶ gで、そのうちH₂SO₄は9.8×10⁵ gです。"],["9.8 × 10⁵ ÷ 98 = 1.0 × 10⁴ mol","モル質量98 g/molで割って、1.0×10⁴ molです。"]],"(2) 1.0 × 10⁴ mol","(2)の答えは1.0×10⁴ molです。"),
 P("(3) 必要な O₂",[["O₂:① 11 mol + ② 4 mol = 15 mol","FeS₂ 4 molあたりのO₂は、①で11 mol、②で4 molの、合わせて15 molです。"],["H₂SO₄ 8 mol に O₂ 15 mol → O₂ : H₂SO₄ = 15 : 8","このとき、H₂SO₄が8 molできるので、O₂:H₂SO₄=15:8です。"],["O₂ = 1.0×10⁴ × 15/8 = 1.875 × 10⁴ mol","必要なO₂は、1.0×10⁴×15/8=1.875×10⁴ molです。"],["質量 6.0×10² kg ・ 体積 4.2×10² m³","質量は32 g/molをかけて6.0×10²kg、体積は22.4 L/molをかけて4.2×10² m³です。"]],"(3) 6.0×10² kg、4.2×10² m³","(3)の答えです。"),
 P("答え",[["(1) 8 mol　(2) 1.0×10⁴ mol","答えは、(1)8 mol、(2)1.0×10⁴ mol、"],["(3) O₂ 6.0×10² kg、4.2×10² m³","(3)は酸素6.0×10² kg、4.2×10² m³です。"],["段階が多いときは、途中をまとめた比 O₂ : H₂SO₄ = 15 : 8","段階が多いときは、途中の物質をまとめた比をつくるのがポイントです。"]])
]);

/* ---- 第19回 挑戦2 ---- */
V(19,1,[
 P("問題の整理",[["粗銅 1.00×10³ g:Cu 96.0 % ・ Zn 3.25 % ・ Ag 0.75 %","粗銅1.00×10³ gの内訳は、Cu 960 g、Zn 32.5 g、Ag 7.5 gです。"],["陽極:粗銅 ・ 陰極:純銅 ・ 低い電圧","陽極に粗銅、陰極に純銅を使い、低い電圧で電気分解します。"]]),
 P("(1)(2) 陽極で何が起こる?",[["Ag は溶けずに沈む → 陽極泥 7.5 g","Agは溶けずに、陽極泥となって沈みます。7.5 gです。"],["Cu:960 ÷ 64 = 15.0 mol、Zn:32.5 ÷ 65 = 0.500 mol","溶けるCuは15.0 mol、Znは0.500 molです。"],["どちらも 2 価の陽イオン → 電子 2×15.0 + 2×0.500 = 31.0 mol","どちらも2価の陽イオンになるので、電子は2×15.0+2×0.500=31.0 molです。"]],"(1) 7.5 g　(2) 31.0 mol","(1)(2)の答えです。"),
 P("(3) 陰極に析出する Cu",[["Cu²⁺ + 2e⁻ → Cu :電子 31.0 mol → Cu 15.5 mol","陰極では、電子2 molあたりCuが1 mol。電子31.0 molなら、Cuは15.5 molです。"],["15.5 × 64 = 992 g","質量は15.5×64=992 gです。陽極のCuの960 gより多くなります。"]],"(3) 9.92 × 10² g","(3)の答えは9.92×10² gです。"),
 P("(4) 水溶液中の Cu²⁺ の変化",[["陽極から出た Cu²⁺ = 15.0 mol","陽極から水溶液に出たCu²⁺は15.0 molです。"],["陰極で使われた Cu²⁺ = 15.5 mol","陰極で使われたCu²⁺は15.5 molです。"],["15.0 − 15.5 = −0.50 mol","差し引き、0.50 mol減ります。かわりにZn²⁺が0.500 mol増えています。"]],"(4) 0.50 mol 減った","(4)の答えは0.50 mol減ったです。"),
 P("答え",[["(1) 7.5 g　(2) 31.0 mol","答えは、(1)7.5 g、(2)31.0 mol、"],["(3) 9.92×10² g　(4) 0.50 mol 減少","(3)9.92×10² g、(4)0.50 mol減少です。"],["陽極の電子の総量 = 陰極の電子の総量","ポイントは、陽極で放出された電子の総量が、陰極で受け取る電子の総量に等しいことです。"]])
]);
})();
/*CHVID4*/
/* 挑戦問題の動画を「図が主役」に作り直す。
   上 = 図(アニメーション)、下 = 式の帯(現在の式+ひとつ前の式)。字幕は従来どおり。 */
(function(){
var st=document.createElement("style");
st.textContent=".gv{transform-box:fill-box;transform-origin:50% 100%;animation:gv 1.1s ease-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes gv{from{transform:scaleY(0)}to{transform:none}}"
+".gp{transform-box:fill-box;transform-origin:50% 50%;animation:gp .6s ease-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes gp{0%{opacity:0;transform:scale(.3)}70%{transform:scale(1.15)}100%{opacity:1;transform:none}}"
+".gm{animation:gm var(--du,1.6s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes gm{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}"
+".gw{animation:gw 1.4s ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes gw{from{transform:translateY(0)}to{transform:translateY(-5px)}}"
+".stage.paused .gv,.stage.paused .gp,.stage.paused .gm,.stage.paused .gw{animation-play-state:paused}"
+"@media (prefers-reduced-motion:reduce){.gv,.gp,.gm,.gw{animation:none}}";
document.head.appendChild(st);

var C={bl:"#3F7FD0",or:"#E8793B",tl:"#2E9E8F",rd:"#D0453A",yl:"#E0B030",gy:"#9AA7AA",pk:"#C9568F",pu:"#7B5CC4",cu:"#C8743A",ag:"#B9C2C6"};
function W_(s){var u=0;for(var i=0;i<s.length;i++)u+=s.charCodeAt(i)>255?1:.56;return u;}
function fzz(s,mx){return Math.max(14,Math.min(mx||26,Math.floor(740/W_(s))));}
/* ---- 図の部品 ---- */
function GV(d,inner){return '<g class="gv" style="--d:'+d+'s">'+inner+'</g>';}
function GP(d,inner){return '<g class="gp" style="--d:'+d+'s">'+inner+'</g>';}
function GM(d,mx,my,inner,du){return '<g class="gm" style="--d:'+d+'s;--mx:'+mx+'px;--my:'+my+'px;--du:'+(du||1.6)+'s">'+inner+'</g>';}
function GW(inner,d){return '<g class="gw" style="--d:'+(d||0)+'s">'+inner+'</g>';}
function RC(x,y,w,h,fill,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(o.rx?' rx="'+o.rx+'"':'')+' style="fill:'+fill+(o.op?';opacity:'+o.op:'')+(o.st?';stroke:'+o.st+';stroke-width:'+(o.sw||1.5):'')+'"/>';}
function TX(x,y,s,t,sz,col,an,w){return G(t,'<text x="'+x+'" y="'+y+'" text-anchor="'+(an||'middle')+'" style="font:'+(w||700)+' '+(sz||15)+'px var(--sans);fill:'+(col||'var(--ink)')+'">'+s+'</text>');}
function CI(x,y,r,fill,t,o){o=o||{};return GP(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+fill+';stroke:'+(o.st||'rgba(0,0,0,.35)')+';stroke-width:'+(o.sw||1)+'"/>'+(o.lab?'<text x="'+x+'" y="'+(y+(o.fs||12)*.36)+'" text-anchor="middle" style="font:700 '+(o.fs||12)+'px var(--sans);fill:'+(o.tc||'#fff')+'">'+o.lab+'</text>':''));}
function LN(x1,y1,x2,y2,t,col,w,dash){return G(t,'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(col||'var(--ink)')+';stroke-width:'+(w||2)+';stroke-linecap:round'+(dash?';stroke-dasharray:'+dash:'')+'"/>');}
function AR(x1,y1,x2,y2,t,col,w){col=col||"var(--ink)";w=w||3;var a=Math.atan2(y2-y1,x2-x1),h=11,p1=[x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45)],p2=[x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45)];return G(t,'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+col+';stroke-width:'+w+';stroke-linecap:round"/><path d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' L'+x2+' '+y2+' L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'" style="fill:none;stroke:'+col+';stroke-width:'+w+';stroke-linecap:round"/>');}
function BX(x,y,w,h,s,col,t,sz){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:'+col+';opacity:.2"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:none;stroke:'+col+';stroke-width:2"/><text x="'+(x+w/2)+'" y="'+(y+h/2+(sz||16)*.36)+'" text-anchor="middle" style="font:700 '+(sz||16)+'px var(--sans);fill:var(--ink)">'+s+'</text>');}
/* ビーカー: x,y=左上, lv=液面の割合, tl=液の出る時刻 */
function BK(x,y,w,h,lv,col,tl,o){o=o||{};var ly=y+h*(1-lv),s='';
 if(lv>0)s+=GV(tl===undefined?.2:tl,'<rect x="'+(x+2)+'" y="'+ly.toFixed(1)+'" width="'+(w-4)+'" height="'+(h*lv-2).toFixed(1)+'" style="fill:'+col+';opacity:'+(o.op||.5)+'"/>');
 s+=G(o.tg||.1,'<path d="M'+x+' '+y+' L'+x+' '+(y+h)+' Q'+x+' '+(y+h+6)+' '+(x+8)+' '+(y+h+6)+' L'+(x+w-8)+' '+(y+h+6)+' Q'+(x+w)+' '+(y+h+6)+' '+(x+w)+' '+(y+h)+' L'+(x+w)+' '+y+'" class="glass"/>');
 if(o.lab)s+=TX(x+w/2,y+h+26,o.lab,o.tg||.1,o.fs||14,"var(--ink)");
 return s;}
/* 粒子の格子 */
function GRID(x0,y0,nx,ny,dx,dy){var a=[],i,j;for(j=0;j<ny;j++)for(i=0;i<nx;i++)a.push([x0+i*dx,y0+j*dy]);return a;}
function DOTS(pts,r,col,t,st,o){var s='',i;for(i=0;i<pts.length;i++)s+=CI(pts[i][0],pts[i][1],r,col,+(t+i*(st||.05)).toFixed(2),o);return s;}
/* 積み上げ棒(縦): parts=[[値,色,ラベル]] 下から積む。H=全体の高さに対する total */
function STK(x,yb,w,H,total,parts,t,dt,o){o=o||{};var s='',acc=0,i;
 for(i=0;i<parts.length;i++){var h=H*parts[i][0]/total,y=yb-acc-h,tt0=+(t+i*(dt||.8)).toFixed(2);
  s+=GV(tt0,'<rect x="'+x+'" y="'+y.toFixed(1)+'" width="'+w+'" height="'+h.toFixed(1)+'" style="fill:'+parts[i][1]+';opacity:.85;stroke:rgba(0,0,0,.3)"/>');
  if(parts[i][2])s+=TX(o.lx!==undefined?o.lx:x+w+8,y+h/2+5,parts[i][2],tt0+.4,o.fs||14,"var(--ink)","start");
  acc+=h;}
 return s;}
/* 横棒 */
function HB(x,y,w,h,col,t,o){o=o||{};return '<g class="grow" style="--d:'+t+'s">'+'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:'+col+';opacity:.85;stroke:rgba(0,0,0,.3)"/></g>';}
/* 数値カード */
function NB(x,y,s,t,col,sz){var w=Math.round(W_(s)*(sz||18)+22);return G(t,'<rect x="'+(x-w/2)+'" y="'+(y-(sz||18)-2)+'" width="'+w+'" height="'+((sz||18)+14)+'" rx="9" style="fill:'+(col||C.or)+';opacity:.2"/><rect x="'+(x-w/2)+'" y="'+(y-(sz||18)-2)+'" width="'+w+'" height="'+((sz||18)+14)+'" rx="9" style="fill:none;stroke:'+(col||C.or)+';stroke-width:2"/><text x="'+x+'" y="'+(y+(sz||18)*.0+4)+'" text-anchor="middle" style="font:700 '+(sz||18)+'px var(--sans);fill:var(--ink)">'+s+'</text>');}
/* ×マーク */
function XX(x,y,r,t,col){return G(t,'<path d="M'+(x-r)+' '+(y-r)+' L'+(x+r)+' '+(y+r)+' M'+(x+r)+' '+(y-r)+' L'+(x-r)+' '+(y+r)+'" style="stroke:'+(col||C.rd)+';stroke-width:5;stroke-linecap:round"/>');}
function OK(x,y,r,t,col){return G(t,'<path d="M'+(x-r)+' '+y+' L'+(x-r*.3)+' '+(y+r*.7)+' L'+(x+r)+' '+(y-r*.7)+'" style="fill:none;stroke:'+(col||C.tl)+';stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>');}

/* ---- 場面の組み立て ---- */
// steps=[[式,字幕]], ans=答えの文字(任意), fig(ts)=図のSVG(ts[i]=第i段が出る時刻, ts[n]=答え)
function SC(h,steps,ans,ansCap,fig,opt){
  var n=steps.length,T=5,ts=[],caps=[],i;
  for(i=0;i<n;i++){ts.push(+(.3+i*T).toFixed(1));caps.push([ts[i],steps[i][1]]);}
  var ta=+(.3+n*T).toFixed(1);ts.push(ta);if(ans)caps.push([ta,ansCap||""]);
  var d=ans?ta+4.5:ta+1.5;
  return {_h:h,_s:steps,_a:ans,_c:ansCap,d:d,caps:caps,svg:function(){
    var o=tt(400,32,h,.2,21,"hv"),j;
    o+=G(.1,'<rect class="card" x="14" y="250" width="772" height="84" rx="14"/>');
    if(fig)o+=fig(ts);
    var eqs=steps.map(function(s){return s[0];});
    for(j=0;j<n;j++){
      var cur=tt(400,303,eqs[j],ts[j],fzz(eqs[j],26),"nm");
      var nxt=(j<n-1)?ts[j+1]:(ans?ta:null);
      if(nxt!==null)cur=ko(nxt,cur);
      o+=cur;
      if(nxt!==null){
        var pv=G(nxt,'<text x="400" y="272" text-anchor="middle" style="font:600 '+Math.min(15,fzz(eqs[j],16))+'px var(--sans);fill:var(--muted)">'+eqs[j]+'</text>');
        var nn=(j<n-2)?ts[j+2]:(j==n-2&&ans?ta:null);
        if(j==n-1)nn=null;
        if(nn!==null&&j<n-1)pv=ko(nn,pv);
        o+=pv;}
    }
    if(ans)o+=G(ta,'<rect x="150" y="280" width="500" height="48" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(400,313,ans,ta+.2,fzz(ans,27),"hv");
    return o;}};
}
// 既存の場面(PART)の見出し・式・字幕はそのままに、図だけ差し替える
function FG(tag,i,j,fig){var sc=CHAL[tag][i].vid.sc,o=sc[j];sc[j]=SC(o._h,o._s,o._a,o._c,fig);}
// 全場面の図を一括指定: arr=[fig0,fig1,...](nullは差し替えない)
function FGS(tag,i,arr){arr.forEach(function(f,j){if(f)FG(tag,i,j,f);});}

/* ================= 第2回 挑戦2 結晶の析出(CuSO₄) ================= */
FGS(2,1,[
 // 0 問題の整理
 function(ts){var o='';
  o+=BK(60,70,110,130,.8,C.bl,ts[0],{tg:.2});o+=TX(115,222,"60℃",ts[0]+.2,15,C.or);
  o+=DOTS(GRID(74,100,4,4,20,18),6,C.bl,ts[0]+.6,.05);
  o+=TX(115,62,"飽和水溶液 140 g",ts[0]+.4,13);
  o+=TX(115,240,"水100 g に 40 g",ts[0]+.8,13,C.bl);
  o+=AR(190,135,262,135,ts[0]+2,"var(--ink)");o+=TX(226,122,"冷却",ts[0]+2,14);
  o+=BK(280,70,110,130,.8,C.bl,ts[0]+2.4,{tg:ts[0]+2});o+=TX(335,222,"20℃",ts[0]+2,15,C.or);
  o+=DOTS(GRID(294,100,4,2,20,18),6,C.bl,ts[0]+2.6,.05);
  o+=DOTS(GRID(298,170,4,1,20,18),6,C.cu,ts[0]+3.6,.1,{st:C.bl});
  o+=TX(335,62,"溶けきれず析出",ts[0]+3.8,13,C.cu);
  o+=TX(335,240,"水100 g に 20 g",ts[0]+4,13,C.bl);
  // 結晶の組成
  o+=TX(560,62,"結晶 CuSO₄・5H₂O 250",ts[1],14);
  o+=STK(520,205,70,130,250,[[160,C.bl,""],[90,C.tl,""]],ts[1]+.3,.8);
  o+=TX(604,165,"CuSO₄ 160",ts[1]+.6,14,C.bl,"start");
  o+=TX(604,92,"5H₂O 90",ts[1]+1.4,14,C.tl,"start");
  o+=NB(722,185,"64 %",ts[1]+2,C.bl,16);o+=NB(722,112,"36 %",ts[1]+2.6,C.tl,16);
  return o;},
 // 1 (1) 冷却
 function(ts){var o='';
  o+=TX(120,62,"はじめ 560 g",ts[0]+.2,14);
  o+=STK(80,225,80,150,560,[[160,C.bl,""],[400,C.tl,""]],ts[0]+.3,.9);
  o+=TX(172,150,"水 400 g",ts[0]+1.2,14,C.tl,"start");o+=TX(172,205,"CuSO₄ 160 g",ts[0]+.6,14,C.bl,"start");
  o+=AR(290,140,350,140,ts[1],"var(--ink)");o+=TX(320,128,"20℃",ts[1],14);
  // 冷却後
  o+=TX(520,62,"冷却後",ts[1]+.2,14);
  o+=STK(430,225,70,150,560,[[140.8,C.cu,""],[160-.64*140.8,C.bl,""],[400-.36*140.8,C.tl,""]],ts[1]+.4,.7);
  o+=TX(512,208,"結晶 x g",ts[1]+1.2,14,C.cu,"start");
  o+=TX(512,170,"溶けている CuSO₄",ts[1]+2,13,C.bl,"start");o+=TX(512,110,"水",ts[1]+2.4,13,C.tl,"start");
  o+=NB(700,140,"20 : 100",ts[2],C.or,18);o+=TX(700,112,"溶液は飽和",ts[2],13,C.or);
  o+=GP(ts[2]+.8,'<text x="700" y="190" text-anchor="middle" style="font:700 17px var(--sans);fill:var(--ink)">x = 1.4×10² g</text>');
  return o;},
 // 2 (2) 結晶50 g
 function(ts){var o='';
  o+=G(ts[0],RC(70,100,60,60,C.cu,{op:.9}));o+=TX(100,92,"結晶 50 g",ts[0],14);
  o+=STK(160,170,40,80,50,[[32,C.bl,""],[18,C.tl,""]],ts[0]+.5,.6);
  o+=TX(210,128,"CuSO₄ 32 g",ts[0]+.9,14,C.bl,"start");o+=TX(210,158,"水 18 g",ts[0]+1.4,14,C.tl,"start");
  o+=BK(430,80,110,130,.55,C.tl,ts[1],{lab:"60℃の飽和溶液にしたい",tg:.2,fs:13});
  o+=DOTS(GRID(446,150,4,3,20,18),6,C.bl,ts[1]+.4,.05);
  o+=GM(ts[1]+1,0,24,CI(486,40,12,C.tl,ts[1]+1,{lab:"水",fs:10}),1.4);
  o+=TX(520,46,"水 y g を加える",ts[1]+1,13,C.tl,"start");
  o+=NB(650,130,"32 : (18+y)",ts[1]+.6,C.or,17);o+=TX(650,160,"= 40 : 100",ts[1]+.6,17,C.or);
  o+=TX(650,200,"y = 62 g",ts[2],18,C.tl);
  return o;},
 // 3 答え
 function(ts){var o='';
  o+=TX(220,100,"水和物は",ts[0],20);o+=BX(120,115,200,46,"無水物 + 水",C.bl,ts[0]+.4,20);
  o+=TX(220,190,"に分けて",ts[0]+.8,20);o+=TX(220,220,"溶質と水を別々に追う",ts[0]+1.2,18,C.or);
  o+=STK(480,215,80,150,250,[[160,C.bl,"溶質 160"],[90,C.tl,"水 90"]],ts[0]+.6,.8,{fs:16});
  return o;}
]);

/* ================= 第5回 半減期 ================= */
var HC=function(n){return Math.pow(.5,n);};
// 半減期の「粒子」図: n回半分にしていく(32個)
function HALF(x0,y0,total,perRow,dx,dy,t0,dtc,steps,col){var o='',pts=GRID(x0,y0,perRow,Math.ceil(total/perRow),dx,dy).slice(0,total),i,k;
 for(i=0;i<total;i++){
  // 何回目の半減で消えるか
  var gone=0,idx=i,rem=total;
  // 残る集合: 先頭 total/2^k 個
  for(k=1;k<=steps;k++){if(i>=total/Math.pow(2,k)){gone=k;break;}}
  var c=CI(pts[i][0],pts[i][1],7,col,t0,{});
  if(gone>0){var tg_=+(t0+gone*dtc).toFixed(2);c=ko(tg_,c)+G(tg_,'<circle cx="'+pts[i][0]+'" cy="'+pts[i][1]+'" r="6" style="fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3;opacity:.7"/>');}
  o+=c;}
 return o;}
FGS(5,0,[
 null,
 // (1) 回数
 function(ts){var o='',i;
  o+=LN(80,150,720,150,ts[0],"var(--ink)",3);
  for(i=0;i<=5;i++){var x=80+i*128;o+=LN(x,140,x,160,ts[0]+i*.4,"var(--ink)",3);o+=TX(x,186,(i*12)+"日",ts[0]+i*.4,15);}
  for(i=0;i<5;i++){var xa=80+i*128;o+=G(ts[0]+.6+i*.7,'<path d="M'+(xa+6)+' 142 Q'+(xa+64)+' 90 '+(xa+122)+' 142" style="fill:none;stroke:'+C.or+';stroke-width:3"/>');o+=TX(xa+64,96,"半減期 "+(i+1)+"回",ts[0]+.8+i*.7,14,C.or);}
  o+=NB(400,222,"60 日 ÷ 12 日 = 5 回",ts[0]+4.4,C.bl,17);
  return o;},
 // (2) (1/2)^5 : 32個の粒子が半分ずつ
 function(ts){var o='';
  o+=HALF(60,70,32,8,22,24,.4,1.0,5,C.bl);
  var i,lab=["1","1/2","1/4","1/8","1/16","1/32"];
  for(i=0;i<=5;i++){o+=G(.4+i*1.0,'<text x="'+(300+i*80)+'" y="'+(92)+'" text-anchor="middle" style="font:700 15px var(--sans);fill:'+C.or+'">'+(i?'×(1/2)':'')+'</text>');}
  o+=TX(60,48,"はじめ 32 個 → 半減期ごとに半分",.6,14,"var(--muted)","start");
  for(i=1;i<=5;i++){o+=TX(300+(i-1)*80,150,(32/Math.pow(2,i))+"個",.4+i*1.0,16,C.bl);}
  o+=NB(400,225,"(1/2)⁵ = 1/32 倍",ts[1],C.or,19);
  return o;},
 // (3) 480 mg
 function(ts){var o='',i,v=[480,240,120,60,30,15];
  for(i=0;i<6;i++){var w=Math.round(420*v[i]/480);
   o+=TX(70,82+i*26,(i*12)+"日",ts[0]+i*.5,14,"var(--ink)","end");
   o+=HB(80,68+i*26,w,20,C.bl,ts[0]+i*.5);
   o+=TX(88+w,83+i*26,v[i]+" mg",ts[0]+.5+i*.5,15,i==5?C.or:"var(--ink)","start");}
  o+=NB(640,140,"480 × 1/32",ts[0]+3.4,C.or,18);
  return o;},
 // (4) 1/64
 function(ts){var o='',i;
  o+=HALF(50,48,64,16,16,17,.4,.9,6,C.bl);
  for(i=1;i<=6;i++){o+=TX(110+(i-1)*95,134,(64/Math.pow(2,i))+"個",.4+i*.9,15,C.bl);}
  o+=NB(400,172,"半減期 6 回 → 72 日",ts[0]+3,C.or,16);
  o+=LN(60,205,740,205,ts[0],"var(--ink)",3);
  for(i=0;i<=6;i++){o+=LN(60+i*113,198,60+i*113,212,ts[0]+i*.3,"var(--ink)",3);o+=TX(60+i*113,232,(i*12)+"日",ts[0]+i*.3,13);}
  return o;},
 // 答え
 function(ts){var o='';
  o+=BX(80,80,190,60,"経過時間 ÷ 半減期",C.bl,ts[0],18);o+=TX(300,118,"= n",ts[0]+.6,22);
  o+=AR(350,110,430,110,ts[0]+1.2,"var(--ink)");
  o+=BX(440,80,200,60,"残る割合 (1/2)ⁿ",C.or,ts[0]+1.6,19);
  o+=DOTS(GRID(120,175,16,1,34,0),9,C.bl,ts[0]+2,.1);
  return o;}
]);

/* ---- 第5回 挑戦2 炭素14 ---- */
function DECAY(x0,y0,w,h,mk,t,o){o=o||{};var s='',i,pts=[],N=60,xm=o.xmax||3,ym=1;
 s+=LN(x0,y0,x0+w,y0,t,"var(--ink)",2.5);s+=LN(x0,y0,x0,y0-h,t,"var(--ink)",2.5);
 for(i=0;i<=N;i++){var n=xm*i/N;pts.push((x0+w*n/xm).toFixed(1)+','+(y0-h*Math.pow(.5,n)).toFixed(1));}
 s+=G(t+.3,'<polyline points="'+pts.join(' ')+'" style="fill:none;stroke:'+C.bl+';stroke-width:3.5"/>');
 var k;for(k=0;k<=Math.floor(xm);k++){s+=LN(x0+w*k/xm,y0,x0+w*k/xm,y0+6,t,"var(--ink)",2);s+=TX(x0+w*k/xm,y0+22,String(k),t,13);}
 s+=TX(x0+w,y0+40,"n(半減期の回数)",t,13,"var(--muted)","end");
 s+=TX(x0-6,y0-h+6,"1",t,13,"var(--ink)","end");s+=TX(x0-6,y0-h/2+5,"1/2",t,13,"var(--ink)","end");s+=TX(x0-6,y0-h/4+5,"1/4",t,13,"var(--ink)","end");s+=TX(x0-6,y0-h/8+5,"1/8",t,13,"var(--ink)","end");
 return s;}
function MARK(x0,y0,w,h,n,xm,t,lab,col,o){o=o||{};var x=x0+w*n/xm,y=y0-h*Math.pow(.5,n),s='';
 s+=LN(x,y0,x,y,t,col,2,"5 4");s+=LN(x0,y,x,y,t,col,2,"5 4");s+=CI(x,y,8,col,t+.3);
 s+=TX(x+(o.dx||12),y+(o.dy||-10),lab,t+.5,15,col,o.an||"start");return s;}
FGS(5,1,[
 function(ts){var o='';
  o+=GP(ts[0],'<rect x="110" y="120" width="14" height="90" rx="3" style="fill:#8A6A3E"/><path d="M117 125 L90 95 M117 135 L148 100 M117 110 L117 75" style="stroke:#6C8E3A;stroke-width:6;stroke-linecap:round;fill:none"/>');
  o+=TX(117,238,"枯れる(0年)",ts[0],13);
  o+=LN(200,215,740,215,ts[0]+.6,"var(--ink)",3);
  var i;for(i=0;i<=3;i++){o+=LN(200+i*180,208,200+i*180,222,ts[0]+.8+i*.4,"var(--ink)",3);o+=TX(200+i*180,240,(i*5730)+"年",ts[0]+.8+i*.4,13);}
  o+=TX(300,130,"炭素14",ts[0]+1,14,C.bl);o+=DOTS(GRID(250,150,4,2,22,22),8,C.bl,ts[0]+1,.1);
  o+=TX(500,130,"半減期 5730年で半分",ts[1],15,C.or);
  return o;},
 function(ts){var o='',x0=120,y0=200,w=380,h=120;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=MARK(x0,y0,w,h,1,3,ts[0]+.8,"1/2",C.gy,{dx:10,dy:-8});o+=MARK(x0,y0,w,h,2,3,ts[0]+1.6,"1/4",C.gy,{dx:10,dy:-8});
  o+=MARK(x0,y0,w,h,3,3,ts[0]+2.4,"1/8 = (1/2)³ → n = 3",C.or,{dx:14,dy:4});
  return o;},
 function(ts){var o='',i;
  o+=LN(80,160,730,160,ts[0],"var(--ink)",3);
  for(i=0;i<=3;i++){o+=LN(80+i*210,152,80+i*210,168,ts[0]+i*.4,"var(--ink)",3);o+=TX(80+i*210,190,(i*5730)+"年",ts[0]+i*.4,15);}
  for(i=0;i<3;i++){o+=G(ts[0]+.6+i*.7,'<path d="M'+(88+i*210)+' 150 Q'+(185+i*210)+' 100 '+(282+i*210)+' 150" style="fill:none;stroke:'+C.or+';stroke-width:3"/>');o+=TX(185+i*210,108,"5730年",ts[0]+.8+i*.7,15,C.or);}
  o+=NB(400,236,"5730 × 3 = 17190 ≒ 1.7×10⁴ 年前",ts[1],C.bl,17);
  return o;},
 function(ts){var o='',x0=120,y0=200,w=380,h=120;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=MARK(x0,y0,w,h,2,3,ts[0]+1.2,"11460年 → n = 2",C.or,{dx:12,dy:-14});
  o+=NB(640,120,"(1/2)² = 1/4 倍",ts[1],C.or,18);
  return o;},
 function(ts){var o='';o+=BX(120,90,220,60,"(1/2)ⁿ",C.or,ts[0],26);o+=TX(430,128,"n = 経過年数 ÷ 5730",ts[0]+.6,20);o+=DOTS(GRID(160,190,8,1,60,0),12,C.bl,ts[0]+1,.1);return o;}
]);
/* ---- 第5回 挑戦3 べき指数が小数 ---- */
FGS(5,2,[
 function(ts){var o='',x0=120,y0=200,w=480,h=130;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=TX(640,100,"整数でなくても",ts[1],16,C.or);o+=TX(640,124,"曲線は続いている",ts[1],16,C.or);
  return o;},
 function(ts){var o='',x0=120,y0=200,w=480,h=130;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=MARK(x0,y0,w,h,1,3,ts[0]+.4,"1回 = 1/2",C.gy,{dx:10,dy:-8});
  o+=MARK(x0,y0,w,h,1.5,3,ts[2],"n = 1.5 → 0.35",C.or,{dx:12,dy:-14});
  return o;},
 function(ts){var o='',x0=120,y0=200,w=480,h=130;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=MARK(x0,y0,w,h,.5,3,ts[0]+.6,"n = 0.5 → 0.71(半分より多い)",C.or,{dx:14,dy:-14});
  o+=MARK(x0,y0,w,h,1,3,ts[0]+2.4,"1/2",C.gy,{dx:10,dy:-8});
  return o;},
 function(ts){var o='',x0=120,y0=200,w=480,h=130;
  o+=DECAY(x0,y0,w,h,[],ts[0],{xmax:3});
  o+=MARK(x0,y0,w,h,2.5,3,ts[1],"√2/8 → n = 2.5",C.or,{dx:-10,dy:-16,an:"end"});
  o+=NB(660,140,"5730 × 2.5",ts[2],C.bl,18);o+=TX(660,168,"= 14325 年",ts[2],16,C.bl);
  return o;},
 function(ts){var o='';o+=BX(100,80,250,56,"小数の指数",C.bl,ts[0],20);o+=AR(360,108,430,108,ts[0]+.8);o+=BX(440,80,260,56,"整数 + 0.5 に分ける",C.or,ts[0]+1.2,19);o+=TX(400,190,"(1/2)^0.5 = 1/√2 = √2/2",ts[0]+2,22,C.tl);return o;}
]);
/* ================= 第12回 挑戦1 単分子膜とアボガドロ定数 ================= */
function FILM(x,y,nx,ny,dx,t,r,col,st){var o='',i,j;for(j=0;j<ny;j++)for(i=0;i<nx;i++)o+=CI(x+i*dx,y+j*dx,r,col||C.or,+(t+(i+j*nx)*(st||.03)).toFixed(2));return o;}
FGS(12,0,[
 function(ts){var o='',i;
  o+=BK(40,72,80,110,.7,C.yl,ts[0]+.2,{tg:.2});
  o+=DOTS(GRID(52,122,3,3,22,20),5,C.or,ts[0]+.6,.05);
  o+=TX(80,62,"ステアリン酸 w g",ts[0]+.3,13,C.yl);o+=TX(80,214,"ヘキサン V mL",ts[0]+.5,13);
  o+=AR(135,125,212,125,ts[0]+1.4);o+=TX(174,112,"v mL 滴下",ts[0]+1.4,13,C.or);
  o+=BK(226,150,240,56,.75,C.bl,ts[0]+1.6,{tg:ts[0]+1.4});
  for(i=0;i<15;i++)o+=CI(238+i*15.5,162,6,C.or,ts[0]+2.2+i*.08);
  o+=TX(346,138,"単分子膜",ts[0]+2.8,14,C.or);o+=TX(346,236,"ヘキサンは蒸発して、膜だけ残る",ts[0]+3,13,"var(--muted)");
  o+=G(ts[1],'<rect x="552" y="76" width="212" height="132" rx="8" style="fill:none;stroke:var(--accent);stroke-width:2.5"/>');
  o+=FILM(570,94,10,5,20,ts[1]+.2,7,C.or,.02);
  o+=TX(658,66,"上から見る(面積 S cm²)",ts[1]+.3,13,"var(--accent)");
  o+=G(ts[2],'<rect x="560" y="86" width="20" height="20" style="fill:none;stroke:'+C.rd+';stroke-width:2.5"/>');o+=TX(658,232,"1分子の面積 a cm²",ts[2],14,C.rd);
  return o;},
 function(ts){var o='';
  o+=TX(60,70,"溶液 V mL",ts[0],14,"var(--ink)","start");o+=HB(60,80,640,26,C.yl,ts[0]+.1);
  o+=HB(60,80,128,26,C.or,ts[0]+1);o+=TX(124,128,"v mL(滴下)",ts[0]+1.2,14,C.or);
  o+=LN(60,106,60,160,ts[0]+1.4,"var(--muted)",1.5,"4 4");o+=LN(188,106,188,160,ts[0]+1.4,"var(--muted)",1.5,"4 4");
  o+=TX(60,160,"ステアリン酸 w g",ts[0]+1.6,14,"var(--ink)","start");o+=HB(60,170,640,26,C.yl,ts[0]+1.7);
  o+=HB(60,170,128,26,C.or,ts[0]+2.4);o+=TX(124,218,"w × v/V g",ts[0]+2.6,15,C.or);
  o+=NB(520,140,"v/V の割合だけ取り出す",ts[1],C.or,16);
  return o;},
 function(ts){var o='';
  o+=BX(40,100,150,56,"質量 w v/V g",C.or,ts[0],17);o+=AR(195,128,262,128,ts[0]+.6);o+=TX(228,114,"÷ M",ts[0]+.6,16,C.bl);
  o+=BX(268,100,150,56,"物質量 mol",C.bl,ts[0]+.8,17);
  o+=DOTS(GRID(300,175,6,1,20,0),7,C.bl,ts[0]+1.4,.1);o+=TX(360,205,"1 mol ずつの粒子のかたまり",ts[0]+1.8,12,"var(--muted)");
  o+=NB(620,132,"w v / (V M) mol",ts[1],C.tl,19);
  return o;},
 function(ts){var o='';
  o+=BX(30,86,130,48,"物質量 n",C.bl,ts[0],17);o+=AR(165,110,220,110,ts[0]+.4);o+=TX(192,98,"× Nₐ",ts[0]+.4,15,C.bl);
  o+=BX(226,86,140,48,"分子の数 N",C.tl,ts[0]+.6,17);o+=AR(371,110,426,110,ts[1]);o+=TX(398,98,"× a",ts[1],15,C.rd);
  o+=BX(432,86,130,48,"面積 S",C.or,ts[1]+.4,17);
  o+=G(ts[1]+.8,'<rect x="590" y="64" width="190" height="130" rx="8" style="fill:none;stroke:var(--accent);stroke-width:2.5"/>');
  o+=FILM(604,78,8,5,20,ts[1]+1,7,C.or,.02);o+=G(ts[1]+2,'<rect x="598" y="72" width="20" height="20" style="fill:none;stroke:'+C.rd+';stroke-width:2.5"/>');
  o+=NB(250,190,"S = N × a",ts[1]+1.5,C.or,18);
  o+=NB(250,232,"Nₐ = S V M / (a w v)",ts[2],C.tl,18);
  return o;},
 function(ts){var o='';
  o+=TX(400,62,"分子 : S V M",ts[0],14,"var(--muted)");
  o+=BX(60,74,150,40,"S = 33",C.or,ts[0]+.2,16);o+=BX(220,74,150,40,"V = 100",C.yl,ts[0]+.4,16);o+=BX(380,74,150,40,"M = 284",C.bl,ts[0]+.6,16);
  o+=LN(60,128,730,128,ts[0]+.8,"var(--ink)",3);
  o+=TX(400,150,"分母 : a w v",ts[0]+.9,14,"var(--muted)");
  o+=BX(60,160,200,40,"a = 2.2×10⁻¹⁵",C.rd,ts[1],15);o+=BX(270,160,200,40,"w = 1.42×10⁻²",C.yl,ts[1]+.2,15);o+=BX(480,160,170,40,"v = 0.050",C.or,ts[1]+.4,15);
  o+=NB(690,106,"9.372×10⁵",ts[0]+1.4,C.tl,14);o+=NB(690,226,"1.562×10⁻¹⁸",ts[1]+1,C.tl,14);
  o+=GP(ts[2],'<text x="400" y="232" text-anchor="middle" style="font:700 22px var(--sans);fill:'+C.tl+'">≒ 6.0 × 10²³ /mol</text>');
  return o;},
 function(ts){var o='';
  var nm=["質量","物質量","分子の数","面積"],cl=[C.yl,C.bl,C.tl,C.or],i;
  for(i=0;i<4;i++){o+=BX(40+i*185,100,150,56,nm[i],cl[i],ts[0]+i*.6,19);if(i<3)o+=AR(192+i*185,128,222+i*185,128,ts[0]+.4+i*.6);}
  o+=TX(400,196,"面積が合う式を立てて、Nₐ を求める",ts[1],18,C.or);
  return o;}
]);

/* ================= 第12回 挑戦2 濃硫酸のうすめ方 ================= */
FGS(12,1,[
 function(ts){var o='';
  o+=BK(60,80,100,130,.9,C.yl,ts[0]+.2,{tg:.2});o+=TX(110,70,"濃硫酸",ts[0]+.3,14,C.yl);
  o+=TX(110,240,"98 %・1.8 g/cm³",ts[0]+.6,13);
  o+=AR(190,145,300,145,ts[1]);o+=TX(245,130,"水でうすめる",ts[1],14,C.bl);
  o+=BK(330,70,150,140,.7,C.bl,ts[1]+.4,{tg:ts[1]});o+=TX(405,60,"希硫酸 500 mL",ts[1]+.6,14,C.bl);
  o+=TX(405,240,"2.0 mol/L",ts[1]+.8,14,C.bl);
  o+=NB(640,130,"濃硫酸は何 mL?",ts[1]+1.4,C.or,18);
  return o;},
 function(ts){var o='';
  o+=BK(60,70,90,130,.9,C.yl,ts[0]+.2,{tg:.2});o+=TX(105,222,"濃硫酸 1 L",ts[0]+.3,14);
  o+=STK(240,215,70,160,1800,[[1764,C.yl,"H₂SO₄ 1764 g"],[36,C.bl,"水 36 g"]],ts[0]+.6,.8,{fs:14});
  o+=TX(275,50,"1800 g",ts[0]+.4,15);
  o+=AR(160,130,225,130,ts[0]+.5);
  o+=TX(540,70,"1764 g ÷ 98 g/mol",ts[1]-.4,15,C.or);o+=DOTS(GRID(480,92,6,3,24,22),9,C.yl,ts[1]+.2,.1);
  o+=NB(620,200,"18 mol/L",ts[2],C.or,20);
  return o;},
 function(ts){var o='';
  o+=BK(50,90,90,120,.35,C.yl,ts[0]+.2,{tg:.1});o+=TX(95,80,"濃硫酸 x mL",ts[0]+.3,14,C.yl);
  o+=DOTS(GRID(62,170,4,2,18,18),7,C.yl,ts[0]+.6,.08);o+=TX(95,232,"1.0 mol",ts[0]+1.2,15,C.or);
  o+=AR(165,150,250,150,ts[1]);o+=TX(207,136,"水を加える",ts[1],13,C.bl);
  o+=BK(270,80,170,130,.8,C.bl,ts[1]+.4,{tg:ts[1]});
  o+=DOTS(GRID(290,160,4,2,34,18),7,C.yl,ts[1]+.8,.08);o+=TX(355,232,"希硫酸 500 mL・1.0 mol",ts[1]+1.2,14,C.bl);
  o+=NB(620,120,"うすめても物質量は同じ",ts[1]+1.4,C.or,16);
  o+=NB(620,172,"18 × x/1000 = 1.0",ts[2],C.tl,17);
  return o;},
 function(ts){var o='',i;
  // 正しい方
  o+=BK(70,110,150,100,.6,C.bl,ts[0]+.2,{tg:.1});o+=TX(145,100,"水",ts[0]+.3,14,C.bl);
  o+=GM(ts[0]+.4,0,34,CI(145,42,13,C.yl,ts[0]+.4,{lab:"酸",fs:11,tc:"#222"}),1.4);o+=TX(145,34,"濃硫酸を少しずつ",ts[0]+.4,13,C.yl);
  for(i=0;i<3;i++)o+=GW(G(ts[1]+i*.2,'<path d="M'+(105+i*40)+' 150 q8 -12 0 -24 q-8 -12 0 -24" style="fill:none;stroke:'+C.rd+';stroke-width:3;opacity:.8"/>'),i*.3);
  o+=TX(145,236,"熱が出る → 少しずつ・かき混ぜる",ts[1],13,C.rd);o+=OK(60,60,14,ts[0]+.5);
  // 危険な方
  o+=BK(430,110,150,100,.6,C.yl,ts[2]+.2,{tg:ts[2]});o+=TX(505,100,"濃硫酸",ts[2]+.3,14,C.yl);
  o+=GM(ts[2]+.4,0,34,CI(505,42,13,C.bl,ts[2]+.4,{lab:"水",fs:11}),1.4);
  for(i=0;i<5;i++)o+=G(ts[2]+1.6,'<circle cx="'+(470+i*18)+'" cy="'+(80-(i%2)*16)+'" r="4" style="fill:'+C.yl+'"/>');
  o+=TX(505,236,"水が沸騰してはねる!",ts[2],13,C.rd);o+=XX(640,60,14,ts[2]+.5);
  return o;},
 function(ts){var o='';o+=NB(150,130,"(1) 18 mol/L",ts[0],C.or,20);o+=NB(400,130,"(2) 56 mL",ts[0]+.5,C.bl,20);o+=NB(640,130,"(3) 水に濃硫酸",ts[0]+1,C.tl,20);
  o+=BK(330,170,80,60,.6,C.bl,ts[0]+1.4,{tg:ts[0]+1.2});o+=GM(ts[0]+1.6,0,20,CI(370,150,9,C.yl,ts[0]+1.6),1.2);return o;}
]);
/* ================= 第15回 挑戦1 混合液の pH ================= */
function PHS(x,y,w,t,mk,lab){var o='',i,cols=["#D0453A","#E8793B","#E0B030","#9CC13A","#2E9E8F","#3F7FD0","#7B5CC4"];
 for(i=0;i<14;i++)o+=G(t,'<rect x="'+(x+i*w/14)+'" y="'+y+'" width="'+(w/14)+'" height="22" style="fill:'+cols[Math.min(6,Math.floor(i/2))]+';opacity:.85"/>');
 for(i=0;i<=14;i+=2)o+=TX(x+i*w/14,y+40,String(i),t,13);
 if(mk!==undefined){var mx=x+w*mk/14;o+=G(t+.8,'<path d="M'+mx+' '+(y-4)+' l-9 -16 h18 z" style="fill:var(--ink)"/>');o+=TX(mx,y-26,lab,t+.8,16,C.or);}
 return o;}
function IONS(pts,lab,col,t,st){var s='',i;for(i=0;i<pts.length;i++)s+=CI(pts[i][0],pts[i][1],11,col,+(t+i*(st||.15)).toFixed(2),{lab:lab,fs:9});return s;}
FGS(15,0,[
 function(ts){var o='';
  o+=BK(50,80,110,110,.6,C.rd,ts[0]+.2,{tg:.1});o+=TX(105,70,"塩酸 20 mL",ts[0]+.3,14,C.rd);o+=TX(105,222,"0.10 mol/L",ts[0]+.5,13);
  o+=BK(240,80,110,110,.6,C.bl,ts[0]+.6,{tg:ts[0]+.4});o+=TX(295,70,"Ba(OH)₂ 20 mL",ts[0]+.7,14,C.bl);o+=TX(295,222,"0.10 mol/L",ts[0]+.9,13);
  o+=AR(370,135,440,135,ts[1]);o+=TX(405,120,"混ぜる",ts[1],14);
  o+=BK(460,70,140,120,.8,C.tl,ts[1]+.4,{tg:ts[1]});o+=TX(530,60,"全体 40 mL",ts[1]+.6,14);
  o+=NB(690,120,"Kw = 1.0×10⁻¹⁴",ts[1]+1,C.or,15);o+=NB(690,170,"log₁₀2 = 0.30",ts[1]+1.4,C.or,15);
  return o;},
 function(ts){var o='',i;
  o+=TX(160,60,"H⁺ 2.0 mmol",ts[0],16,C.rd);o+=TX(560,60,"OH⁻ 4.0 mmol",ts[1],16,C.bl);
  var hp=[[100,110],[160,110]],op=[[480,110],[540,110],[600,110],[660,110]];
  o+=ko(ts[2],IONS(hp,"H⁺",C.rd,ts[0]+.2));o+=IONS(op.slice(2),"OH⁻",C.bl,ts[1]+.6);
  o+=ko(ts[2]+1.7,IONS(op.slice(0,2),"OH⁻",C.bl,ts[1]+.2));
  o+=TX(130,140,"1個 = 1 mmol",ts[0]+.4,12,"var(--muted)");
  for(i=0;i<2;i++)o+=ko(ts[2]+1.8,G(ts[2],GM(0,380,0,'<circle cx="'+hp[i][0]+'" cy="110" r="11" style="fill:'+C.rd+';stroke:rgba(0,0,0,.35)"/><text x="'+hp[i][0]+'" y="113" text-anchor="middle" style="font:700 9px var(--sans);fill:#fff">H⁺</text>',1.4).replace('--d:0s','--d:'+ts[2]+'s')));
  o+=CI(480,110,11,C.tl,ts[2]+1.8,{lab:"H₂O",fs:7});o+=CI(540,110,11,C.tl,ts[2]+1.8,{lab:"H₂O",fs:7});
  o+=G(ts[2]+1.8,'<text x="300" y="195" text-anchor="middle" style="font:700 16px var(--sans);fill:'+C.tl+'">H⁺ + OH⁻ → H₂O(2組)</text>');
  o+=NB(620,200,"OH⁻ が 2.0 mmol 余る",ts[2]+2.4,C.bl,16);
  return o;},
 function(ts){var o='';
  o+=BK(40,70,120,120,.8,C.bl,ts[0]+.2,{tg:.1});o+=IONS([[70,150],[110,150]],"OH⁻",C.bl,ts[0]+.4);o+=TX(100,222,"40 mL・OH⁻ 2.0 mmol",ts[0]+.6,13);
  o+=NB(300,110,"[OH⁻] = 5.0×10⁻² mol/L",ts[0]+1,C.bl,16);o+=NB(300,160,"[H⁺] = 2.0×10⁻¹³ mol/L",ts[1],C.rd,16);
  o+=PHS(430,150,320,ts[2]-.5,12.7,"pH = 13 − 0.30");
  return o;},
 function(ts){var o='';o+=PHS(120,130,560,ts[0],12.7,"pH 12.70");
  o+=G(ts[1],'<path d="M'+(120+560*12.7/14)+' 195 H'+(120+560)+'" style="stroke:'+C.bl+';stroke-width:4"/>');o+=TX(120+560*13.35/14,215,"pOH 1.30",ts[1],14,C.bl);return o;}
]);

/* ================= 第15回 挑戦2 アンモニアの逆滴定 ================= */
FGS(15,1,[
 function(ts){var o='',i;
  o+=BK(40,90,130,110,.5,C.rd,ts[0]+.2,{tg:.1});o+=TX(105,236,"H₂SO₄ 100 mL・0.050 mol/L",ts[0]+.3,13,C.rd);
  for(i=0;i<4;i++)o+=GM(ts[0]+.8+i*.3,0,20,CI(80+i*22,60,6,C.tl,ts[0]+.8+i*.3),1.2);
  o+=TX(200,60,"NH₃ をすべて吸収",ts[0]+.8,14,C.tl,"start");
  o+=G(ts[1],'<rect x="520" y="70" width="26" height="130" rx="4" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
  o+=GV(ts[1]+.2,'<rect x="523" y="90" width="20" height="108" style="fill:'+C.bl+';opacity:.6"/>');
  o+=GM(ts[1]+.6,0,0,CI(533,208,5,C.bl,ts[1]+.6),1);
  o+=TX(533,62,"0.10 mol/L NaOH 50 mL",ts[1]+.3,14,C.bl);
  o+=BK(440,200,150,20,0,C.rd,.1,{tg:ts[1]+.3});
  o+=AR(430,140,330,140,ts[1]+.8);o+=TX(380,126,"残った酸を中和",ts[1]+.8,13,C.bl);
  return o;},
 function(ts){var o='',u=62;
  o+=TX(60,68,"H⁺(硫酸) 10 mmol",ts[0],16,C.rd,"start");o+=HB(60,78,10*u,36,C.rd,ts[0]+.2);
  o+=TX(60,150,"使われた分",ts[0]+.6,14,"var(--muted)","start");
  o+=HB(60,160,5*u,36,C.tl,ts[0]+1);o+=HB(60+5*u,160,5*u,36,C.bl,ts[1]);
  o+=TX(60+2.5*u,184,"NH₃ n",ts[0]+1.2,16,"#fff");o+=TX(60+7.5*u,184,"OH⁻ 5.0",ts[1]+.2,16,"#fff");
  o+=LN(60+5*u,110,60+5*u,205,ts[1]+.4,"var(--ink)",2,"4 4");
  o+=NB(600,232,"n = 5.0 mmol",ts[2],C.tl,17);
  return o;},
 function(ts){var o='',i;
  o+=G(ts[0],'<rect x="130" y="70" width="90" height="150" rx="10" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
  o+=GV(ts[0]+.3,'<rect x="133" y="140" width="84" height="76" style="fill:'+C.tl+';opacity:.35"/>');
  o+=DOTS(GRID(146,160,4,2,20,24),6,C.tl,ts[0]+.6,.1);
  o+=TX(175,240,"NH₃ 5.0×10⁻³ mol",ts[0]+.8,14,C.tl);
  o+=AR(250,145,330,145,ts[0]+1.2);o+=TX(290,130,"× 22.4 L/mol",ts[0]+1.2,13,C.or);
  o+=NB(450,150,"0.112 L",ts[0]+1.8,C.or,20);
  o+=GP(ts[1],'<text x="620" y="152" text-anchor="middle" style="font:700 28px var(--sans);fill:'+C.or+'">= 112 mL</text>');
  return o;},
 function(ts){var o='',x0=80,y0=215,w=420,h=150,i;
  function X(v){return x0+w*v/1.6;}function Y(ph){return y0-h*ph/12;}
  o+=LN(x0,y0,x0+w+20,y0,ts[0],"var(--ink)",2.5);o+=LN(x0,y0,x0,y0-h-10,ts[0],"var(--ink)",2.5);
  o+=TX(x0+w/2,y0+30,"NaOH を加えた量 →",ts[0],13,"var(--muted)");o+=TX(x0-8,y0-h,"12",ts[0],12,"var(--ink)","end");o+=TX(x0-8,y0+4,"0",ts[0],12,"var(--ink)","end");o+=TX(x0-8,Y(7)+4,"7",ts[0],12,"var(--ink)","end");
  o+=G(ts[0]+.3,'<rect x="'+x0+'" y="'+Y(4.4)+'" width="'+(w+10)+'" height="'+(Y(3.1)-Y(4.4))+'" style="fill:'+C.rd+';opacity:.28"/>');o+=TX(x0+w+16,Y(3.75)+4,"メチルオレンジ",ts[0]+.4,12,C.rd,"start");
  o+=G(ts[0]+.6,'<rect x="'+x0+'" y="'+Y(9.8)+'" width="'+(w+10)+'" height="'+(Y(8)-Y(9.8))+'" style="fill:'+C.pk+';opacity:.28"/>');o+=TX(x0+w+16,Y(8.9)+4,"フェノールフタレイン",ts[0]+.7,12,C.pk,"start");
  var pts=[[0,1.2],[.5,1.6],[.8,2.1],[.95,3.2],[1,5.2],[1.05,6.5],[1.2,8],[1.4,9.2],[1.6,10]],pl=pts.map(function(q){return X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1);}).join(' ');
  o+=G(ts[0]+1,'<polyline points="'+pl+'" style="fill:none;stroke:'+C.bl+';stroke-width:3.5"/>');
  o+=CI(X(1),Y(5.2),8,C.or,ts[1]);o+=TX(X(1)-12,Y(5.2)+24,"終点 pH ≒ 5(酸性側)",ts[1]+.3,14,C.or,"end");
  o+=NB(660,196,"メチルオレンジ",ts[2],C.rd,18);
  return o;},
 function(ts){var o='';o+=NB(150,130,"(1) 5.0×10⁻³ mol",ts[0],C.tl,18);o+=NB(400,130,"(2) 112 mL",ts[0]+.5,C.or,18);o+=NB(640,130,"(3) メチルオレンジ",ts[0]+1,C.rd,18);return o;}
]);

/* ================= 第18回 挑戦1 鉛蓄電池 ================= */
function CELL(x,y,w,h,t,lL,lR,colL,colR){var o='';
 o+=BK(x,y,w,h,.7,C.bl,t+.2,{tg:t,op:.25});
 o+=G(t,'<rect x="'+(x+w*.2)+'" y="'+(y-20)+'" width="22" height="'+(h*.8)+'" style="fill:'+colL+'"/><rect x="'+(x+w*.8-22)+'" y="'+(y-20)+'" width="22" height="'+(h*.8)+'" style="fill:'+colR+'"/>');
 o+=G(t+.3,'<path d="M'+(x+w*.2+11)+' '+(y-20)+' V'+(y-42)+' H'+(x+w*.8-11)+' V'+(y-20)+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
 o+=TX(x+w*.2+11,y+h*.8-4+16,lL,t+.4,14,"var(--ink)");o+=TX(x+w*.8-11,y+h*.8-4+16,lR,t+.4,14,"var(--ink)");
 return o;}
FGS(18,0,[
 function(ts){var o='',i;
  o+=CELL(200,100,300,110,ts[0],"負極 Pb","正極 PbO₂",C.gy,"#7A4A32");
  for(i=0;i<4;i++)o+=GM(ts[1]+i*.4,200,0,CI(262,58,5,C.yl,ts[1]+i*.4),1.8);
  o+=TX(360,50,"e⁻ 2.00 mol",ts[1],14,C.yl);
  o+=TX(130,170,"Pb → PbSO₄",ts[1]+.6,13,C.gy,"end");o+=TX(570,170,"PbO₂ → PbSO₄",ts[1]+.6,13,"#C98B6A","start");
  o+=NB(650,100,"各 1.00 mol 反応",ts[2],C.or,16);
  return o;},
 function(ts){var o='';
  o+=STK(160,215,70,150,303,[[207,C.gy,"Pb 207"]],ts[0]+.2,.6,{fs:14});o+=TX(195,50,"1.00 mol あたり",ts[0],14);
  o+=AR(300,140,380,140,ts[0]+.8);o+=TX(340,126,"+ SO₄",ts[0]+.8,14,C.or);
  o+=STK(420,215,70,150,303,[[207,C.gy,""],[96,C.or,"+ 96 g"]],ts[0]+1.2,.8,{fs:15});o+=TX(455,50,"PbSO₄ 303",ts[0]+1.4,14);
  o+=NB(650,150,"303 − 207 = 96 g",ts[1],C.or,17);
  return o;},
 function(ts){var o='';
  o+=STK(160,215,70,150,303,[[239,"#8A5A40","PbO₂ 239"]],ts[0]+.2,.6,{fs:14});o+=TX(195,50,"1.00 mol あたり",ts[0],14);
  o+=AR(300,140,380,140,ts[0]+.8);o+=TX(340,126,"+ SO₂",ts[0]+.8,14,C.or);
  o+=STK(420,215,70,150,303,[[239,"#8A5A40",""],[64,C.or,"+ 64 g"]],ts[0]+1.2,.8,{fs:15});o+=TX(455,50,"PbSO₄ 303",ts[0]+1.4,14);
  o+=NB(650,150,"303 − 239 = 64 g",ts[1],C.or,17);
  return o;},
 function(ts){var o='';
  o+=TX(150,50,"はじめ 1300 g",ts[0],14);o+=STK(110,225,80,150,1300,[[455,C.yl,"H₂SO₄ 455"],[845,C.bl,"水 845"]],ts[0]+.2,.7,{fs:14,lx:200});
  o+=NB(150,244,"35.0 %",ts[0]+1.2,C.yl,15);
  o+=AR(330,140,400,140,ts[1]);o+=TX(365,126,"放電",ts[1],14);
  o+=TX(540,50,"放電後 1140 g",ts[1]+.2,14);o+=STK(500,225,80,150,1300,[[259,C.yl,"H₂SO₄ 259"],[881,C.bl,"水 881"]],ts[1]+.4,.7,{fs:14,lx:590});
  o+=NB(540,244,"259 ÷ 1140 × 100",ts[2],C.yl,13);
  o+=GP(ts[3],'<text x="690" y="130" text-anchor="middle" style="font:700 26px var(--sans);fill:'+C.or+'">22.7 %</text>');
  return o;},
 function(ts){var o='';o+=NB(150,120,"(1) 負極 +96.0 g",ts[0],C.or,18);o+=NB(400,120,"(2) 正極 +64.0 g",ts[0]+.4,C.or,18);o+=NB(650,120,"(3) 22.7 %",ts[0]+.8,C.yl,18);
  o+=TX(400,190,"溶質は減り、水は増える → 別々に追う",ts[1],18,C.tl);return o;}
]);

/* ================= 第18回 挑戦2 燃料電池 ================= */
FGS(18,1,[
 function(ts){var o='',i;
  o+=G(ts[0],'<rect x="200" y="100" width="40" height="110" style="fill:'+C.gy+'"/><rect x="560" y="100" width="40" height="110" style="fill:#8AA7B8"/><rect x="240" y="100" width="320" height="110" style="fill:'+C.yl+';opacity:.18"/>');
  o+=TX(220,224,"負極",ts[0],14);o+=TX(580,224,"正極",ts[0],14);o+=TX(400,232,"リン酸水溶液",ts[0],14,C.yl);
  o+=AR(110,150,198,150,ts[0]+.4,C.tl);o+=TX(100,136,"H₂",ts[0]+.4,16,C.tl,"end");
  o+=AR(690,150,602,150,ts[0]+.6,C.rd);o+=TX(700,136,"O₂",ts[0]+.6,16,C.rd,"start");
  o+=G(ts[1],'<path d="M220 100 V62 H580 V100" style="fill:none;stroke:var(--ink);stroke-width:3"/>');
  for(i=0;i<3;i++)o+=GM(ts[1]+i*.5,300,0,CI(250,62,6,C.yl,ts[1]+i*.5),2);o+=TX(400,50,"e⁻ →",ts[1],14,C.yl);
  for(i=0;i<3;i++)o+=GM(ts[1]+.3+i*.5,230,0,CI(260,140+i*20,9,C.rd,ts[1]+.3+i*.5,{lab:"H⁺",fs:8}),2);
  return o;},
 function(ts){var o='',nm=[["H₂","1.00 mol","22.4 L",C.tl],["e⁻","2.00 mol","",C.yl],["O₂","0.500 mol","11.2 L",C.rd],["H₂O","1.00 mol","18.0 g",C.bl]],i;
  for(i=0;i<4;i++){var x=40+i*190;o+=BX(x,95,140,60,nm[i][0],nm[i][3],ts[Math.min(i,2)]+(i==3?.2:0),22);o+=TX(x+70,176,nm[i][1],ts[Math.min(i,2)]+.5+(i==3?.2:0),16,nm[i][3]);if(nm[i][2])o+=TX(x+70,198,nm[i][2],ts[Math.min(i,2)]+.8+(i==3?.2:0),15,nm[i][3]);
   if(i<3)o+=AR(x+145,125,x+185,125,ts[Math.min(i,2)]+.3);}
  o+=TX(135,78,"(1)",ts[0],14,"var(--muted)");o+=TX(515,78,"(2)",ts[1],14,"var(--muted)");o+=TX(705,78,"(3)",ts[2],14,"var(--muted)");
  return o;},
 function(ts){var o='';
  o+=TX(150,50,"はじめ 100 g",ts[0],14);o+=STK(110,225,80,150,118,[[85,C.yl,"H₃PO₄ 85.0"],[15,C.bl,"水 15.0"]],ts[0]+.2,.7,{fs:14,lx:200});
  o+=AR(330,140,400,140,ts[1]);o+=TX(365,126,"水ができる",ts[1],14,C.bl);
  o+=TX(540,50,"反応後 118 g",ts[1]+.2,14);o+=STK(500,225,80,150,118,[[85,C.yl,"H₃PO₄ 85.0(変わらない)"],[33,C.bl,"水 33.0"]],ts[1]+.4,.7,{fs:13,lx:590});
  o+=GP(ts[2],'<text x="700" y="130" text-anchor="middle" style="font:700 26px var(--sans);fill:'+C.or+'">72.0 %</text>');
  return o;},
 function(ts){var o='';o+=NB(130,110,"(1) 2.00 mol",ts[0],C.yl,17);o+=NB(330,110,"(2) 11.2 L",ts[0]+.4,C.rd,17);o+=NB(520,110,"(3) 18.0 g",ts[0]+.8,C.bl,17);o+=NB(710,110,"(4) 72.0 %",ts[0]+1.2,C.or,17);
  o+=TX(400,190,"溶質は一定・溶液の質量だけが増える",ts[1],18,C.tl);return o;}
]);

/* ================= 第19回 挑戦1 硫酸の工業的製法 ================= */
function FLOW(ts,t0,amt){var o='',nm=["FeS₂","SO₂","SO₃","H₂SO₄"],cl=[C.yl,C.or,C.rd,C.bl],i,rx=["①  + O₂","②  + O₂","③  + H₂O"];
 for(i=0;i<4;i++){o+=BX(30+i*190,92,120,52,nm[i],cl[i],t0+i*.7,20);if(amt)o+=TX(90+i*190,168,amt[i],t0+.4+i*.7,15,cl[i]);
  if(i<3){o+=AR(155+i*190,118,215+i*190,118,t0+.4+i*.7);o+=TX(185+i*190,104,rx[i].split("  ")[0],t0+.4+i*.7,15,"var(--ink)");}}
 return o;}
FGS(19,0,[
 function(ts){var o=FLOW(ts,ts[0],null);o+=TX(400,70,"黄鉄鉱 → 硫酸",ts[0],15,"var(--muted)");
  o+=NB(400,200,"98 % 硫酸 1.0×10³ kg をつくる",ts[2],C.or,18);return o;},
 function(ts){var o=FLOW(ts,ts[0],["4 mol","8 mol","8 mol","8 mol"]),i;
  for(i=0;i<4;i++)o+=DOTS(GRID(46+i*190,186,8,1,12,0).slice(0,8),4.5,C.yl,ts[2]+i*.3,.05);
  o+=TX(400,230,"S の数は変わらない(8 個のまま)",ts[2]+1.2,14,C.yl);
  return o;},
 function(ts){var o='';
  o+=STK(140,215,80,150,100,[[98,C.bl,"H₂SO₄ 98 %"],[2,C.tl,""]],ts[0]+.2,.6,{fs:14,lx:230});o+=TX(180,50,"1.0×10⁶ g",ts[0],15);
  o+=NB(430,130,"9.8×10⁵ g",ts[0]+1,C.bl,18);o+=AR(500,130,560,130,ts[1]);o+=TX(530,116,"÷ 98",ts[1],14,C.or);
  o+=DOTS(GRID(580,100,5,4,22,22),8,C.bl,ts[1]+.4,.06);o+=NB(640,225,"1.0×10⁴ mol",ts[1]+1.6,C.bl,18);
  return o;},
 function(ts){var o='';
  o+=TX(150,62,"FeS₂ 4 mol あたり",ts[0],14,"var(--muted)");
  o+=HB(60,72,11*18,30,C.yl,ts[0]+.2);o+=TX(60+11*9,92,"① O₂ 11 mol",ts[0]+.4,14,"#222");
  o+=HB(60,110,4*18,30,C.or,ts[0]+.8);o+=TX(60+4*9,130,"② 4 mol",ts[0]+1,14,"#222");
  o+=LN(60+15*18,70,60+15*18,142,ts[0]+1.4,"var(--ink)",2,"4 4");o+=NB(60+15*18+60,100,"計 15 mol",ts[0]+1.4,C.or,16);
  o+=HB(60,160,8*18,30,C.bl,ts[1]);o+=TX(60+8*9,180,"H₂SO₄ 8 mol",ts[1]+.2,14,"#fff");
  o+=NB(520,176,"O₂ : H₂SO₄ = 15 : 8",ts[1]+.4,C.tl,17);
  o+=NB(680,92,"6.0×10² kg",ts[2],C.rd,16);o+=NB(680,134,"4.2×10² m³",ts[3],C.rd,16);
  return o;},
 function(ts){var o='';o+=NB(150,110,"(1) 8 mol",ts[0],C.bl,18);o+=NB(400,110,"(2) 1.0×10⁴ mol",ts[0]+.4,C.bl,18);o+=NB(650,110,"(3) 6.0×10² kg",ts[0]+.8,C.rd,18);
  o+=TX(400,180,"途中の物質をまとめた比 O₂ : H₂SO₄ = 15 : 8",ts[2],18,C.tl);return o;}
]);

/* ================= 第19回 挑戦2 銅の電解精錬 ================= */
FGS(19,1,[
 function(ts){var o='';
  o+=STK(80,215,70,150,1000,[[960,C.cu,"Cu 960 g"],[32.5,C.pu,""],[7.5,C.ag,""]],ts[0]+.2,.8,{fs:14});o+=TX(160,64,"Zn 32.5 g",ts[0]+1.2,13,C.pu,"start");o+=TX(160,80,"Ag 7.5 g",ts[0]+1.8,13,C.ag,"start");o+=TX(115,50,"粗銅 1.00×10³ g",ts[0],14);
  o+=BK(380,100,300,110,.7,C.bl,ts[1],{tg:ts[1]-.2,op:.25});
  o+=G(ts[1],'<rect x="410" y="80" width="26" height="100" style="fill:'+C.cu+'"/><rect x="620" y="80" width="26" height="100" style="fill:#D99A6C"/>');
  o+=TX(423,236,"陽極(粗銅)",ts[1],13);o+=TX(633,236,"陰極(純銅)",ts[1],13);
  o+=G(ts[1]+.3,'<path d="M423 80 V54 H633 V80" style="fill:none;stroke:var(--ink);stroke-width:3"/>');o+=TX(528,46,"低い電圧",ts[1]+.4,13,C.or);
  return o;},
 function(ts){var o='',i;
  o+=G(ts[0],'<rect x="90" y="70" width="60" height="110" style="fill:'+C.cu+'"/>');
  o+=TX(120,60,"陽極",ts[0],14);
  for(i=0;i<3;i++)o+=GM(ts[0]+.8+i*.4,0,48,CI(110+i*14,185,5,C.ag,ts[0]+.8+i*.4),1.6);
  o+=G(ts[0]+2,'<rect x="86" y="228" width="72" height="8" style="fill:'+C.ag+'"/>');o+=TX(122,254-4,"陽極泥 Ag 7.5 g",ts[0]+2,13,C.ag);
  for(i=0;i<4;i++)o+=GM(ts[1]+i*.3,170,-10+i*16,CI(165,100+i*16,10,C.bl,ts[1]+i*.3,{lab:"Cu²⁺",fs:7}),1.8);
  o+=GM(ts[1]+1.4,190,40,CI(165,170,10,C.pu,ts[1]+1.4,{lab:"Zn²⁺",fs:7}),1.8);
  o+=TX(330,66,"Cu: 15.0 mol  Zn: 0.500 mol",ts[1],14,C.bl);
  o+=TX(560,110,"e⁻",ts[2]-1,22,C.yl);o+=AR(470,130,580,130,ts[2]-1,C.yl);
  o+=NB(640,190,"2×15.0 + 2×0.500",ts[2],C.yl,15);o+=NB(640,226,"= 31.0 mol",ts[2]+.6,C.yl,18);
  return o;},
 function(ts){var o='',i;
  o+=G(ts[0],'<rect x="640" y="70" width="40" height="120" style="fill:#D99A6C"/>');o+=TX(660,60,"陰極",ts[0],14);
  for(i=0;i<5;i++)o+=GM(ts[0]+.2+i*.3,-150,0,CI(560+(i%2)*14,90+i*20,10,C.bl,ts[0]+.2+i*.3,{lab:"Cu²⁺",fs:7}),1.8);
  o+=G(ts[0]+2.6,'<rect x="618" y="70" width="22" height="120" style="fill:'+C.cu+';opacity:.9"/>');o+=TX(580,214,"Cu が析出",ts[0]+2.6,14,C.cu);
  o+=TX(220,70,"電子 2 mol あたり Cu 1 mol",ts[0]+.4,15,C.yl);
  o+=NB(230,130,"31.0 mol → Cu 15.5 mol",ts[0]+.8,C.cu,16);o+=NB(230,180,"15.5 × 64 = 992 g",ts[1],C.cu,18);
  return o;},
 function(ts){var o='';
  o+=TX(200,64,"溶液中の Cu²⁺ の増減(mol)",ts[0],14,"var(--muted)");
  o+=HB(200,82,15*18,30,C.bl,ts[0]+.2);o+=TX(200+15*9,102,"陽極から + 15.0",ts[0]+.4,14,"#fff");
  o+=HB(200+15*18-15.5*18,128,15.5*18,30,C.rd,ts[1]);o+=TX(200+15*9-5,148,"陰極で − 15.5",ts[1]+.2,14,"#fff");
  o+=LN(200+15*18,76,200+15*18,166,ts[1]+.4,"var(--ink)",2,"4 4");
  o+=NB(560,190,"差し引き 0.50 mol 減少",ts[2]+.4,C.rd,17);
  o+=CI(120,190,11,C.pu,ts[2]+.6,{lab:"Zn²⁺",fs:8});o+=TX(150,196,"Zn²⁺ が 0.500 mol 増える",ts[2]+.8,13,C.pu,"start");
  return o;},
 function(ts){var o='';o+=NB(100,100,"(1) 7.5 g",ts[0],C.ag,16);o+=NB(270,100,"(2) 31.0 mol",ts[0]+.4,C.yl,16);o+=NB(470,100,"(3) 9.92×10² g",ts[0]+.8,C.cu,16);o+=NB(680,100,"(4) 0.50 mol 減",ts[0]+1.2,C.rd,16);
  o+=BX(180,140,200,44,"陽極で出た電子の総量",C.yl,ts[1],15);o+=TX(400,168,"=",ts[1]+.5,24);o+=BX(420,140,200,44,"陰極で受ける電子の総量",C.yl,ts[1]+.8,15);return o;}
]);
/* ===== 化学基礎 新規 挑戦問題(第6・9・13・14・16回)===== */
function BOHR(cx,cy,sh,t,lab,o){o=o||{};var R=[16,30,44],s='',k,j;
 for(k=0;k<sh.length;k++)s+=G(t,'<circle cx="'+cx+'" cy="'+cy+'" r="'+R[k]+'" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>');
 s+=CI(cx,cy,9,C.pu,t,{lab:o.z||"",fs:9});
 for(k=0;k<sh.length;k++)for(j=0;j<sh[k];j++){var a=-Math.PI/2+(j+.5)/sh[k]*6.2832+k*.4;
  s+=CI(+(cx+R[k]*Math.cos(a)).toFixed(1),+(cy+R[k]*Math.sin(a)).toFixed(1),4.5,(o.hl===k?C.rd:C.bl),+(t+.2+(k*.25)+j*.04).toFixed(2));}
 if(lab)s+=TX(cx,cy+66,lab,t,16,o.lc||"var(--ink)");
 return s;}
function PR(x,y,t,v){var d=v?'cx="'+x+'" cy="'+(y-4)+'"':'cx="'+(x-4)+'" cy="'+y+'"',e=v?'cx="'+x+'" cy="'+(y+4)+'"':'cx="'+(x+4)+'" cy="'+y+'"';
 return G(t,'<circle '+d+' r="2.8" style="fill:'+C.rd+'"/><circle '+e+' r="2.8" style="fill:'+C.rd+'"/>');}
function AT(x,y,r,lab,col,t){return CI(x,y,r,col,t,{lab:lab,fs:r>12?15:12});}
function BD(x1,y1,x2,y2,n,t){var s='',i,dx=x2-x1,dy=y2-y1,L=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/L,ny=dx/L;
 for(i=0;i<n;i++){var off=(i-(n-1)/2)*5;s+=LN(+(x1+nx*off).toFixed(1),+(y1+ny*off).toFixed(1),+(x2+nx*off).toFixed(1),+(y2+ny*off).toFixed(1),t,"var(--ink)",2.4);}return s;}
/* 分子 i=0..4 : N₂ CO₂ H₂O NH₃ CH₄ ; tb=結合(原子)が出る時刻 tl=非共有電子対 */
function MOL(i,cx,cy,tb,tl){var o='';
 if(i==0){o+=BD(cx-15,cy,cx+15,cy,3,tb)+AT(cx-30,cy,15,"N",C.bl,tb)+AT(cx+30,cy,15,"N",C.bl,tb)+PR(cx-54,cy,tl,1)+PR(cx+54,cy,tl,1);}
 if(i==1){o+=BD(cx-47,cy,cx-15,cy,2,tb)+BD(cx+15,cy,cx+47,cy,2,tb)+AT(cx-62,cy,15,"O",C.rd,tb)+AT(cx,cy,15,"C",C.gy,tb)+AT(cx+62,cy,15,"O",C.rd,tb)
  +PR(cx-62,cy-26,tl)+PR(cx-62,cy+26,tl)+PR(cx+62,cy-26,tl)+PR(cx+62,cy+26,tl);}
 if(i==2){o+=BD(cx,cy-8,cx-34,cy+30,1,tb)+BD(cx,cy-8,cx+34,cy+30,1,tb)+AT(cx,cy-8,15,"O",C.rd,tb)+AT(cx-34,cy+30,11,"H","#9AA7AA",tb)+AT(cx+34,cy+30,11,"H","#9AA7AA",tb)+PR(cx-16,cy-30,tl)+PR(cx+16,cy-30,tl);}
 if(i==3){o+=BD(cx,cy-14,cx-38,cy+22,1,tb)+BD(cx,cy-14,cx+38,cy+22,1,tb)+BD(cx,cy-14,cx,cy+36,1,tb)+AT(cx,cy-14,15,"N",C.bl,tb)+AT(cx-38,cy+22,11,"H","#9AA7AA",tb)+AT(cx+38,cy+22,11,"H","#9AA7AA",tb)+AT(cx,cy+36,11,"H","#9AA7AA",tb)+PR(cx,cy-38,tl);}
 if(i==4){o+=BD(cx,cy,cx-40,cy-34,1,tb)+BD(cx,cy,cx+40,cy-34,1,tb)+BD(cx,cy,cx-40,cy+34,1,tb)+BD(cx,cy,cx+40,cy+34,1,tb)+AT(cx,cy,15,"C",C.gy,tb)+AT(cx-40,cy-34,11,"H","#9AA7AA",tb)+AT(cx+40,cy-34,11,"H","#9AA7AA",tb)+AT(cx-40,cy+34,11,"H","#9AA7AA",tb)+AT(cx+40,cy+34,11,"H","#9AA7AA",tb);}
 return o;}
var MX=[80,240,400,560,720],MN=["N₂","CO₂","H₂O","NH₃","CH₄"];
function PM(x,y,lab,col,t){return G(t,'<path d="M'+x+' '+y+' l-8 -14 h16 z" style="fill:'+col+'"/>')+TX(x,y-20,lab,t,14,col);}
function EL(x,y,t){return CI(x,y,9,C.yl,t,{lab:"e⁻",fs:9,tc:"#222"});}

CHAL[6]=[
{t:"挑戦1 電子配置とイオンの大きさ",
 q:"原子 A は、K 殻に 2 個、L 殻に 8 個、M 殻に 7 個の電子をもつ。",
 sub:["A の元素記号と、価電子の数を答えよ。","A が安定なイオンになるときのイオンの化学式と、そのイオンと同じ電子配置をもつ貴ガスを答えよ。","次の粒子を、ネオン Ne と同じ電子配置のものと、アルゴン Ar と同じ電子配置のものに分けよ。<br>O<sup>2−</sup>　F<sup>−</sup>　Na<sup>+</sup>　Mg<sup>2+</sup>　Al<sup>3+</sup>　S<sup>2−</sup>　K<sup>+</sup>　Ca<sup>2+</sup>","(3) のネオン型の粒子を、半径の大きい順に並べよ。"],
 hints:["電子の総数 = 原子番号。","最外殻に 7 個なら、電子 1 個を受け取って 8 個にそろう。","陽イオンは、原子番号 − 電荷、陰イオンは、原子番号 + 電荷で、電子の数が決まる。","電子の数が同じなら、原子核の正の電荷(陽子の数)が大きいほど、電子を強く引きつけて小さくなる。"],
 ans:"(1) Cl , 7 個　(2) Cl<sup>−</sup> , Ar　(3) Ne 型: O<sup>2−</sup>, F<sup>−</sup>, Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> / Ar 型: S<sup>2−</sup>, K<sup>+</sup>, Ca<sup>2+</sup>　(4) O<sup>2−</sup> &gt; F<sup>−</sup> &gt; Na<sup>+</sup> &gt; Mg<sup>2+</sup> &gt; Al<sup>3+</sup>",
 sol:["<b>(1)</b> 電子は 2 + 8 + 7 = 17 個。原子番号 17 の<b>塩素 Cl</b>。価電子は最外殻(M 殻)の <b>7 個</b>。","<b>(2)</b> 電子 1 個を受け取ると M 殻が 8 個になり、(2, 8, 8) の Cl<sup>−</sup> になる。これはアルゴン Ar と同じ電子配置。","<b>(3)</b> 電子の数: O<sup>2−</sup> 8 + 2 = 10、F<sup>−</sup> 9 + 1 = 10、Na<sup>+</sup> 11 − 1 = 10、Mg<sup>2+</sup> 12 − 2 = 10、Al<sup>3+</sup> 13 − 3 = 10 は Ne 型。S<sup>2−</sup> 16 + 2 = 18、K<sup>+</sup> 19 − 1 = 18、Ca<sup>2+</sup> 20 − 2 = 18 は Ar 型。","<b>(4)</b> 電子数が同じ 10 個で、陽子の数は 8, 9, 11, 12, 13。陽子が多いほど電子を強く引きつけて小さくなるので、O<sup>2−</sup> &gt; F<sup>−</sup> &gt; Na<sup>+</sup> &gt; Mg<sup>2+</sup> &gt; Al<sup>3+</sup>。"],
 vid:{sc:[
  SC("(1) 元素と価電子",[["2 + 8 + 7 = 17 → 原子番号 17 の Cl","電子は2 + 8 + 7で17個。原子番号17の塩素です。"],["価電子 = 最外殻(M 殻)の電子 = 7 個","価電子は、いちばん外のM殻にある7個です。"]],"(1) Cl ・ 価電子 7","(1)の答えは、塩素で、価電子は7個です。",function(ts){var o='';
   o+=BOHR(230,140,[2,8,7],ts[0],"Cl",{z:"+17"});
   o+=TX(340,98,"K 殻 2 個",ts[0]+.3,15,"var(--ink)","start")+TX(340,128,"L 殻 8 個",ts[0]+.6,15,"var(--ink)","start")+TX(340,158,"M 殻 7 個",ts[0]+.9,15,"var(--ink)","start");
   o+=BOHR(230,140,[0,0,7],ts[1],"",{hl:2});
   o+=NB(580,130,"価電子 7 個",ts[1]+.6,C.rd,22);return o;}),
  SC("(2) イオンになると",[["Cl + e⁻ → Cl⁻ (2, 8, 8)","塩素は電子を1個受け取ると、M殻が8個になって、安定な陰イオンになります。"],["Cl⁻ = Ar と同じ電子配置 (2, 8, 8)","Cl⁻の電子配置はアルゴンと同じです。"]],"(2) Cl⁻ ・ Ar","(2)の答えは、Cl⁻と、アルゴンです。",function(ts){var o='';
   o+=BOHR(110,140,[2,8,7],ts[0],"Cl");
   o+=GM(ts[0]+1,-80,60,EL(215,60,ts[0]+1),1.4);
   o+=AR(190,140,290,140,ts[0]+2.2)+TX(240,126,"+ e⁻",ts[0]+2.2,15,C.yl);
   o+=BOHR(380,140,[2,8,8],ts[0]+2.6,"Cl⁻",{hl:2});
   o+=TX(500,146,"=",ts[1],30);
   o+=BOHR(620,140,[2,8,8],ts[1],"Ar",{lc:C.tl});return o;}),
  SC("(3) 電子の数で分ける",[["Ne 型: O²⁻ 8+2 ・ F⁻ 9+1 ・ Na⁺ 11−1 ・ Mg²⁺ 12−2 ・ Al³⁺ 13−3 = 10 個","陰イオンは電荷の分を足し、陽イオンは引きます。O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺は、すべて電子が10個で、ネオン型です。"],["Ar 型: S²⁻ 16+2 ・ K⁺ 19−1 ・ Ca²⁺ 20−2 = 18 個","S²⁻、K⁺、Ca²⁺は、すべて電子が18個で、アルゴン型です。"]],"Ne 型 5 種 ・ Ar 型 3 種","ネオン型が5種類、アルゴン型が3種類です。",function(ts){var o='',a=["O²⁻","F⁻","Na⁺","Mg²⁺","Al³⁺"],b=["S²⁻","K⁺","Ca²⁺"],i;
   o+=TX(235,66,"Ne 型 (電子 10 個)",ts[0],16,C.bl);
   for(i=0;i<5;i++)o+=BX(14+i*92,86,84,46,a[i],C.bl,ts[0]+.3+i*.3,19);
   o+=TX(650,66,"Ar 型 (電子 18 個)",ts[1],16,C.tl);
   for(i=0;i<3;i++)o+=BX(492+i*92,86,84,46,b[i],C.tl,ts[1]+.3+i*.3,19);
   var na=["8+2","9+1","11−1","12−2","13−3"],nb=["16+2","19−1","20−2"];
   for(i=0;i<5;i++)o+=TX(56+i*92,162,na[i],ts[0]+.5+i*.3,15,C.bl);
   for(i=0;i<3;i++)o+=TX(534+i*92,162,nb[i],ts[1]+.5+i*.3,15,C.tl);return o;}),
  SC("(4) イオンの大きさ",[["電子はどれも 10 個 → 陽子(+)が多いほど強く引きつけて小さい","電子の数が同じなら、陽子が多いほど、電子を強く引きつけて小さくなります。"],["半径: O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺","陽子は8、9、11、12、13なので、半径は、この順に小さくなります。"]],"O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺","(4)の答えは、O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺の順に小さくなります。",function(ts){var o='',a=["O²⁻","F⁻","Na⁺","Mg²⁺","Al³⁺"],p=[8,9,11,12,13],r=[38,36,28,20,15],i;
   for(i=0;i<5;i++){var x=95+i*150;o+=CI(x,130,r[i],C.bl,ts[0]+.2+i*.4,{sw:2});o+=TX(x,198,a[i],ts[0]+.3+i*.4,18);o+=TX(x,222,"陽子 "+p[i],ts[0]+.5+i*.4,14,C.rd);
    if(i<4)o+=TX(x+75,136,">",ts[1]+i*.4,26,C.or);}
   return o;})
 ]}}
];

CHAL[9]=[
{t:"挑戦1 分子の電子式・形・極性",
 q:"次の 5 種類の分子について答えよ。<br>N<sub>2</sub>　CO<sub>2</sub>　H<sub>2</sub>O　NH<sub>3</sub>　CH<sub>4</sub>",
 sub:["それぞれの分子の共有電子対の数と、非共有電子対の数を答えよ。","三重結合をもつ分子と、二重結合をもつ分子を、それぞれ選べ。","それぞれの分子の形を、直線形・折れ線形・三角錐形・正四面体形から選べ。","無極性分子をすべて選べ。"],
 hints:["電子式で、原子と原子の間の電子対が共有電子対、原子に残っている電子対が非共有電子対。","結合の線の本数が、結合の種類を表す。","分子の形は、中心原子のまわりの電子対が、できるだけ離れた形になる。","結合に極性があっても、形が対称で打ち消し合えば、分子全体は無極性になる。"],
 ans:"(1) N<sub>2</sub> 3・2　CO<sub>2</sub> 4・4　H<sub>2</sub>O 2・2　NH<sub>3</sub> 3・1　CH<sub>4</sub> 4・0 (共有・非共有)　(2) 三重結合 N<sub>2</sub>、二重結合 CO<sub>2</sub>　(3) N<sub>2</sub> 直線形、CO<sub>2</sub> 直線形、H<sub>2</sub>O 折れ線形、NH<sub>3</sub> 三角錐形、CH<sub>4</sub> 正四面体形　(4) N<sub>2</sub>、CO<sub>2</sub>、CH<sub>4</sub>",
 sol:["<b>(1)</b> 共有電子対は結合の数。N<sub>2</sub> 3、CO<sub>2</sub> 4、H<sub>2</sub>O 2、NH<sub>3</sub> 3、CH<sub>4</sub> 4。非共有電子対は、N<sub>2</sub> 2(N に 1 組ずつ)、CO<sub>2</sub> 4(O に 2 組ずつ)、H<sub>2</sub>O 2、NH<sub>3</sub> 1、CH<sub>4</sub> 0。","<b>(2)</b> N≡N は三重結合、O=C=O は二重結合が 2 つ。","<b>(3)</b> N<sub>2</sub> と CO<sub>2</sub> は直線形、H<sub>2</sub>O は折れ線形、NH<sub>3</sub> は三角錐形、CH<sub>4</sub> は正四面体形。","<b>(4)</b> N<sub>2</sub> は同じ原子どうしで無極性。CO<sub>2</sub> と CH<sub>4</sub> は結合に極性があるが、形が対称で打ち消し合うので無極性。H<sub>2</sub>O と NH<sub>3</sub> は打ち消し合わないので極性分子。"],
 vid:{sc:[
  SC("(1)(2) 電子対を数える",[["共有電子対 = 結合の数: N₂ 3 ・ CO₂ 4 ・ H₂O 2 ・ NH₃ 3 ・ CH₄ 4","原子の間の電子対が共有電子対です。結合の線の数を数えます。"],["非共有電子対: N₂ 2 ・ CO₂ 4 ・ H₂O 2 ・ NH₃ 1 ・ CH₄ 0","原子に残っている赤い点が、非共有電子対です。"],["N₂ は三重結合 ・ CO₂ は二重結合が 2 つ","線が3本なら三重結合、2本なら二重結合です。"]],"(2) 三重 N₂ ・ 二重 CO₂","(2)の答えは、三重結合がN₂、二重結合がCO₂です。",function(ts){var o='',i,sh=[3,4,2,3,4],lp=[2,4,2,1,0];
   for(i=0;i<5;i++){o+=MOL(i,MX[i],112,ts[0]+i*.3,ts[1]+i*.3);o+=TX(MX[i],192,MN[i],ts[0]+i*.3,18);
    o+=TX(MX[i],212,"共有 "+sh[i],ts[0]+.6+i*.3,14,C.bl);o+=TX(MX[i],230,"非共有 "+lp[i],ts[1]+.6+i*.3,14,C.rd);}
   o+=PM(MX[0],78,"三重",C.rd,ts[2])+PM(MX[1],78,"二重",C.or,ts[2]);return o;}),
  SC("(3) 分子の形",[["N₂ ・ CO₂ は直線形 ・ H₂O は折れ線形","N₂とCO₂は一直線で、H₂Oは非共有電子対に押されて折れ曲がります。"],["NH₃ は三角錐形 ・ CH₄ は正四面体形","NH₃は、Nを頂点にした三角錐、CH₄は、Cを中心にした正四面体です。"]],"直線 ・ 折れ線 ・ 三角錐 ・ 正四面体","(3)の答えです。",function(ts){var o='',i,sp=["直線形","直線形","折れ線形","三角錐形","正四面体形"],tm=[ts[0],ts[0]+.4,ts[0]+.8,ts[1],ts[1]+.6];
   for(i=0;i<5;i++){o+=MOL(i,MX[i],120,tm[i],tm[i]+.3);o+=TX(MX[i],206,MN[i],tm[i],18);o+=NB(MX[i],236,sp[i],tm[i]+.5,i<2?C.bl:(i==2?C.rd:C.tl),15);}
   return o;}),
  SC("(4) 極性を考える",[["N₂ ・ CO₂ ・ CH₄ は、結合の極性が打ち消し合う → 無極性","同じ原子どうしや、対称な形では、結合の極性が打ち消し合って、分子全体は無極性になります。"],["H₂O ・ NH₃ は、打ち消し合わない → 極性","折れ線形や三角錐形は、打ち消し合わないので、極性分子です。"]],"無極性: N₂ ・ CO₂ ・ CH₄","(4)の答えは、N₂、CO₂、CH₄です。",function(ts){var o='',i;
   for(i=0;i<5;i++){var np=(i==0||i==1||i==4),t=np?ts[0]+i*.3:ts[1]+(i-2)*.4;o+=MOL(i,MX[i],110,.1,.1);o+=TX(MX[i],196,MN[i],.1,18);
    o+=NB(MX[i],232,np?"無極性":"極性",t+.4,np?C.tl:C.or,18);}
   return o;})
 ]}}
];

CHAL[13]=[
{t:"挑戦1 プロパンの燃焼と量的関係",
 q:"プロパン C<sub>3</sub>H<sub>8</sub> 5.5 g を、酸素中で完全燃焼させた。原子量は H = 1.0、C = 12、O = 16 とし、気体は標準状態で 22.4 L/mol とする。",
 sub:["この反応の化学反応式を書け。","燃焼に必要な酸素の体積は、標準状態で何 L か。","生成する二酸化炭素の質量は何 g か。","酸素の体積の割合を 20 % とすると、必要な空気は何 L か。"],
 hints:["左辺と右辺で、C, H, O の数をそろえる。C → H → O の順に係数を決めるとよい。","まず C<sub>3</sub>H<sub>8</sub> の物質量を求め、係数の比を使って、ほしい物質の物質量にする。","物質量 → 体積は × 22.4 L/mol、物質量 → 質量は × モル質量。","空気のうち、酸素は 20 %。空気の体積 × 0.20 = 酸素の体積。"],
 ans:"(1) C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O　(2) 14 L　(3) 16.5 g　(4) 70 L",
 sol:["<b>(1)</b> C: 3 個 → CO<sub>2</sub> 3 個。H: 8 個 → H<sub>2</sub>O 4 個。O: 3 × 2 + 4 = 10 個 → O<sub>2</sub> 5 個。<br>C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O","C<sub>3</sub>H<sub>8</sub> = 44 g/mol なので、5.5 ÷ 44 = 0.125 mol","<b>(2)</b> O<sub>2</sub> は 0.125 × 5 = 0.625 mol。0.625 × 22.4 = <b>14 L</b>(14.0 L)","<b>(3)</b> CO<sub>2</sub> は 0.125 × 3 = 0.375 mol。0.375 × 44 = <b>16.5 g</b>","<b>(4)</b> 14.0 ÷ 0.20 = <b>70 L</b>"],
 vid:{sc:[
  SC("(1) 反応式の係数",[["C の数: C₃H₈ 3 個 → CO₂ 3 個","まず炭素から。C₃H₈には炭素が3個あるので、CO₂を3個つくります。"],["H の数: 8 個 → H₂O 4 個","次に水素。8個の水素は、H₂Oが4個になります。"],["O の数: 3×2 + 4 = 10 個 → O₂ 5 個","最後に酸素。右辺には、6 + 4で10個あるので、O₂は5個必要です。"]],"C₃H₈ + 5O₂ → 3CO₂ + 4H₂O","(1)の答えです。",function(ts){var o='',i;
   o+=BX(24,100,92,44,"C₃H₈",C.gy,ts[0],20);
   o+=AR(400,122,452,122,ts[0]+.4)+G(ts[0],'<text x="426" y="108" text-anchor="middle" style="font:700 14px var(--sans);fill:var(--ink)">燃焼</text>');
   for(i=0;i<3;i++)o+=CI(500+i*44,92,17,C.bl,ts[0]+.8+i*.3,{lab:"CO₂",fs:10});
   o+=TX(566,66,"CO₂ 3 個",ts[0]+1.4,14,C.bl);
   for(i=0;i<4;i++)o+=CI(494+i*40,170,15,C.tl,ts[1]+.2+i*.3,{lab:"H₂O",fs:9});
   o+=TX(566,208,"H₂O 4 個",ts[1]+1.4,14,C.tl);
   for(i=0;i<5;i++)o+=CI(140+i*44,122,15,C.or,ts[2]+.2+i*.3,{lab:"O₂",fs:10});
   o+=TX(236,170,"O₂ 5 個",ts[2]+1.6,14,C.or);return o;}),
  SC("物質量を求める",[["C₃H₈: 5.5 ÷ 44 = 0.125 mol","C₃H₈のモル質量は44 g/mol。5.5 gは、0.125 molです。"],["係数比 1 : 5 : 3 : 4 → 物質量も 1 : 5 : 3 : 4","係数の比が、そのまま物質量の比になります。O₂は0.625 mol、CO₂は0.375 mol、H₂Oは0.500 molです。"]],"O₂ 0.625 ・ CO₂ 0.375 mol","物質量が出ました。",function(ts){var o='',B=212,nm=["C₃H₈","O₂","CO₂","H₂O"],v=[.125,.625,.375,.5],cl=[C.gy,C.or,C.bl,C.tl],tx=["0.125","0.625","0.375","0.500"],i;
   for(i=0;i<4;i++){var t=i==0?ts[0]:ts[1]+(i-1)*.5,h=v[i]*200;o+=GV(t,RC(110+i*150,B-h,80,h,cl[i],{op:.85}));o+=TX(150+i*150,B+20,nm[i],t,16);o+=TX(150+i*150,B-h-8,tx[i]+" mol",t+.6,15,cl[i]);}
   o+=TX(400,58,"係数比 1 : 5 : 3 : 4",ts[1],16,C.or);return o;}),
  SC("(2)(3) 体積と質量",[["O₂: 0.625 × 22.4 = 14.0 L","酸素は、0.625 molに22.4 L/molをかけて、14.0 Lです。"],["CO₂: 0.375 × 44 = 16.5 g","二酸化炭素は、0.375 molにモル質量44をかけて、16.5 gです。"]],"(2) 14 L ・ (3) 16.5 g","(2)は14 L、(3)は16.5 gです。",function(ts){var o='';
   o+=GV(ts[0],RC(120,86,120,130,C.or,{op:.5}))+G(ts[0],'<rect x="120" y="86" width="120" height="130" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   o+=TX(180,66,"O₂ 0.625 mol",ts[0],16,C.or)+TX(180,158,"14.0 L",ts[0]+.8,26,"var(--ink)");
   o+=GV(ts[1],RC(480,126,120,90,C.bl,{op:.7}));
   o+=TX(540,106,"CO₂ 0.375 mol",ts[1],16,C.bl)+TX(540,182,"16.5 g",ts[1]+.8,26,"var(--ink)");return o;}),
  SC("(4) 必要な空気",[["空気の 20 % が O₂ → 空気 × 0.20 = 14.0 L","空気のうち、酸素は20 %だけです。"],["空気 = 14.0 ÷ 0.20 = 70 L","酸素の14.0 Lを、0.20でわって、70 Lです。"]],"70 L","(4)の答えは70 Lです。",function(ts){var o='';
   o+=G(ts[0],RC(80,100,640,50,C.gy,{op:.5}))+G(ts[0],'<rect x="80" y="100" width="640" height="50" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   o+=G(ts[0]+.6,RC(80,100,128,50,C.or,{op:.9}));
   o+=TX(144,176,"O₂ 20 % = 14.0 L",ts[0]+.8,15,C.or)+TX(464,128,"N₂ など 80 %",ts[0]+.8,18,"var(--ink)");
   o+=G(ts[1],'<path d="M80 92 H720" style="stroke:'+C.tl+';stroke-width:3"/>')+TX(400,80,"空気全体 70 L",ts[1],20,C.tl);return o;})
 ]}}
];

CHAL[14]=[
{t:"挑戦1 いろいろな酸・塩基の pH",
 q:"次の水溶液の pH を、小数第 1 位まで求めよ。ただし、25 ℃ とし、水のイオン積 <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> (mol/L)<sup>2</sup>、log<sub>10</sub>2 = 0.30 とする。",
 sub:["0.020 mol/L の硫酸(完全に電離するとする)","0.10 mol/L の酢酸水溶液(電離度 0.010)","0.0010 mol/L の水酸化ナトリウム水溶液","pH 2 の塩酸を水で 1000 倍にうすめた水溶液"],
 hints:["[H<sup>+</sup>] = 価数 × モル濃度 × 電離度。","酢酸は弱酸なので、電離度をかける。","塩基は、まず [OH<sup>−</sup>] を求めて、<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] から [H<sup>+</sup>] を出す。","強酸は 1000 倍にうすめると、[H<sup>+</sup>] が 1000 分の 1 になる。"],
 ans:"(1) 1.4　(2) 3.0　(3) 11.0　(4) 5.0",
 sol:["<b>(1)</b> H<sub>2</sub>SO<sub>4</sub> は 2 価。[H<sup>+</sup>] = 2 × 0.020 = 4.0 × 10<sup>−2</sup> mol/L。pH = 2 − log<sub>10</sub>4 = 2 − 2 × 0.30 = <b>1.4</b>","<b>(2)</b> [H<sup>+</sup>] = 0.10 × 0.010 = 1.0 × 10<sup>−3</sup> mol/L。pH = <b>3.0</b>","<b>(3)</b> [OH<sup>−</sup>] = 1.0 × 10<sup>−3</sup> mol/L。[H<sup>+</sup>] = "+FR("1.0 × 10<sup>−14</sup>","1.0 × 10<sup>−3</sup>")+" = 1.0 × 10<sup>−11</sup> mol/L。pH = <b>11.0</b>","<b>(4)</b> pH 2 は [H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> mol/L。1000 倍にうすめると 1.0 × 10<sup>−5</sup> mol/L で、pH = <b>5.0</b>。(酸は、水でいくらうすめても、pH 7 を超えない)"],
 vid:{sc:[
  SC("(1) 硫酸の pH",[["H₂SO₄ → 2H⁺ + SO₄²⁻ だから [H⁺] = 2 × 0.020 = 4.0×10⁻² mol/L","硫酸は2価の強酸です。1個から、水素イオンが2個出ます。"],["pH = −log(4.0×10⁻²) = 2 − 2×0.30 = 1.4","4は2の2乗なので、logは0.60。pHは2 − 0.60で、1.4です。"]],"(1) pH 1.4","(1)の答えは、pH 1.4です。",function(ts){var o='',i;
   o+=BK(70,80,170,130,.6,C.or,ts[0]+.1,{tg:.1,op:.35});
   for(i=0;i<3;i++){var x=110+i*50;o+=CI(x,172,17,C.or,ts[0]+.4+i*.2,{lab:"H₂SO₄",fs:9});
    o+=CI(x-9,142,7,C.rd,ts[0]+1.2+i*.25,{lab:"+",fs:9})+CI(x+9,142,7,C.rd,ts[0]+1.3+i*.25,{lab:"+",fs:9});}
   o+=TX(155,236,"1 個から H⁺ が 2 個",ts[0]+1.6,14,C.rd);
   o+=PHS(330,140,420,ts[1],1.4,"pH 1.4");return o;}),
  SC("(2) 酢酸の pH",[["電離度 0.010 → 100 分子のうち 1 分子だけが電離","酢酸は弱酸で、電離度は0.010。100個のうち、電離するのは1個だけです。"],["[H⁺] = 0.10 × 0.010 = 1.0×10⁻³ mol/L → pH = 3","濃度に電離度をかけて、水素イオンは1.0×10⁻³ mol/Lです。"]],"(2) pH 3.0","(2)の答えは、pH 3.0です。",function(ts){var o='',i;
   for(i=0;i<100;i++){var c=i%10,r=Math.floor(i/10),isH=(i==44);if(!isH)o+=CI(70+c*17,52+r*17,6,C.bl,ts[0]+.1+i*.012);}
   o+=GP(ts[0]+1.6,'<circle cx="'+(70+4*17)+'" cy="'+(52+4*17)+'" r="9" style="fill:'+C.rd+';stroke:#fff;stroke-width:1.5"/><text x="'+(70+4*17)+'" y="'+(52+4*17+4)+'" text-anchor="middle" style="font:700 10px var(--sans);fill:#fff">H⁺</text>');
   o+=TX(145,236,"CH₃COOH 100 分子",ts[0]+.4,14,C.bl);o+=TX(250,125,"← 電離は 1 個だけ",ts[0]+1.8,15,C.rd,"start");
   o+=NB(560,100,"[H⁺] = 1.0×10⁻³ mol/L",ts[1],C.or,17);
   o+=PHS(350,170,400,ts[1]+.8,3,"pH 3");return o;}),
  SC("(3) 水酸化ナトリウムの pH",[["[OH⁻] = 1.0×10⁻³ mol/L → [H⁺] = 1.0×10⁻¹⁴ ÷ 1.0×10⁻³ = 1.0×10⁻¹¹ mol/L","水酸化ナトリウムは1価の強塩基なので、水酸化物イオンの濃度は、1.0×10⁻³ mol/Lです。水のイオン積から、水素イオンの濃度を出します。"],["pH = −log(1.0×10⁻¹¹) = 11","水素イオンが1.0×10⁻¹¹なので、pHは11です。"]],"(3) pH 11.0","(3)の答えは、pH 11.0です。",function(ts){var o='';
   o+=BX(40,64,150,42,"[H⁺] = ?",C.rd,ts[0],18)+TX(214,92,"×",ts[0]+.3,24)+BX(240,64,230,42,"[OH⁻] = 1.0×10⁻³",C.bl,ts[0]+.4,18)+TX(494,92,"=",ts[0]+.8,24)+BX(520,64,240,42,"Kw = 1.0×10⁻¹⁴",C.or,ts[0]+1,18);
   o+=PHS(100,170,600,ts[1],11,"pH 11");return o;}),
  SC("(4) うすめたときの pH",[["[H⁺] = 1.0×10⁻² ÷ 1000 = 1.0×10⁻⁵ mol/L","pH 2は、[H⁺]が1.0×10⁻²。1000倍にうすめると、10⁻⁵になります。"],["pH = 5 (酸は水でうすめても pH 7 を超えない)","pHは5です。酸性の水溶液は、いくらうすめても、中性の7までしか近づきません。"]],"(4) pH 5.0","(4)の答えは、pH 5.0です。",function(ts){var o='';
   o+=PHS(100,150,600,ts[0],undefined,"");
   o+=PM(100+600*2/14,146,"うすめる前 pH 2",C.rd,ts[0]+.3);
   o+=AR(100+600*2/14+14,176,100+600*5/14-14,176,ts[1],C.or,3.5);
   o+=PM(100+600*5/14,146,"pH 5",C.or,ts[1]+.6);
   o+=LN(100+600*7/14,126,100+600*7/14,216,ts[1]+1.2,C.rd,2.5,"6 5")+TX(100+600*7/14,112,"中性 7 は超えない",ts[1]+1.2,14,C.rd);return o;})
 ]}}
];

CHAL[16]=[
{t:"挑戦1 過マンガン酸カリウムによる過酸化水素の滴定",
 q:"濃度のわからない過酸化水素水 10.0 mL に、硫酸を加えて酸性にし、0.020 mol/L の過マンガン酸カリウム KMnO<sub>4</sub> 水溶液を滴下した。20.0 mL 加えたところで、水溶液の赤紫色が消えなくなった。",
 sub:["酸化剤としてはたらく物質と、還元剤としてはたらく物質を、それぞれ答えよ。","MnO<sub>4</sub><sup>−</sup> と H<sub>2</sub>O<sub>2</sub> の、電子 e<sup>−</sup> を含む反応式(半反応式)を書け。","この反応のイオン反応式を書け。","過酸化水素水のモル濃度は何 mol/L か。"],
 hints:["酸化数が減る物質は、相手から電子を受け取る酸化剤。増える物質は還元剤。","MnO<sub>4</sub><sup>−</sup> → Mn<sup>2+</sup> で Mn の酸化数は +7 → +2。H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> で O の酸化数は −1 → 0。","2 つの半反応式の e<sup>−</sup> の数をそろえて足す(5 と 2 の最小公倍数 10)。","受け取る e<sup>−</sup> の物質量 = 出す e<sup>−</sup> の物質量。"],
 ans:"(1) 酸化剤 KMnO<sub>4</sub>(MnO<sub>4</sub><sup>−</sup>)、還元剤 H<sub>2</sub>O<sub>2</sub>　(2) MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O、H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup>　(3) 2MnO<sub>4</sub><sup>−</sup> + 5H<sub>2</sub>O<sub>2</sub> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5O<sub>2</sub> + 8H<sub>2</sub>O　(4) 0.10 mol/L",
 sol:["<b>(1)</b> Mn は +7 → +2 で減る(還元される)ので、MnO<sub>4</sub><sup>−</sup> が<b>酸化剤</b>。O は −1 → 0 で増える(酸化される)ので、H<sub>2</sub>O<sub>2</sub> が<b>還元剤</b>。","<b>(2)</b> MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O　…①<br>H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup>　…②","<b>(3)</b> ① × 2 + ② × 5 で e<sup>−</sup> を消す。<br>2MnO<sub>4</sub><sup>−</sup> + 5H<sub>2</sub>O<sub>2</sub> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5O<sub>2</sub> + 8H<sub>2</sub>O","<b>(4)</b> KMnO<sub>4</sub>: 0.020 × "+FR("20.0","1000")+" = 4.0 × 10<sup>−4</sup> mol。受け取る e<sup>−</sup> は 5 × 4.0 × 10<sup>−4</sup> = 2.0 × 10<sup>−3</sup> mol。H<sub>2</sub>O<sub>2</sub> は 1 個が e<sup>−</sup> 2 個を出すので、2.0 × 10<sup>−3</sup> ÷ 2 = 1.0 × 10<sup>−3</sup> mol。濃度は 1.0 × 10<sup>−3</sup> ÷ 0.0100 = <b>0.10 mol/L</b>"],
 vid:{sc:[
  SC("(1) 酸化数で見分ける",[["MnO₄⁻ の Mn: +7 → Mn²⁺ の +2 (5 減る = 還元される)","マンガンの酸化数は、+7から+2に減ります。減るのは、還元されたということです。"],["H₂O₂ の O: −1 → O₂ の 0 (1 増える = 酸化される)","酸素の酸化数は、−1から0に増えます。増えるのは、酸化されたということです。"]],"酸化剤 MnO₄⁻ ・ 還元剤 H₂O₂","(1)の答えは、酸化剤が過マンガン酸イオン、還元剤が過酸化水素です。",function(ts){var o='',i,X=function(v){return 60+(v+2)*68;};
   o+=LN(50,170,750,170,.1,"var(--ink)",3);
   for(i=-2;i<=8;i++){o+=LN(X(i),164,X(i),176,.1,"var(--ink)",2);o+=TX(X(i),196,(i>0?"+":(i<0?"−":""))+Math.abs(i),.1,14,"var(--muted)");}
   o+=CI(X(7),170,9,C.bl,ts[0]+.2,{sw:2})+TX(X(7),130,"Mn +7",ts[0]+.4,16,C.bl);
   o+=AR(X(7)-12,150,X(2)+12,150,ts[0]+1.2,C.bl,3.5)+CI(X(2),170,9,C.bl,ts[0]+2.2,{sw:2})+TX(X(2),130,"Mn +2",ts[0]+2.4,16,C.bl)+NB((X(7)+X(2))/2,100,"還元 (5 減る)",ts[0]+2.6,C.bl,16);
   o+=CI(X(-1),170,9,C.rd,ts[1]+.2,{sw:2})+TX(X(-1),130,"O −1",ts[1]+.4,16,C.rd);
   o+=AR(X(-1)+12,150,X(0)-12,150,ts[1]+1.2,C.rd,3.5)+CI(X(0),170,9,C.rd,ts[1]+1.8,{sw:2})+TX(X(0),130,"O 0",ts[1]+2,16,C.rd)+NB(X(-1)+34,100,"酸化 (1 増える)",ts[1]+2.4,C.rd,16);return o;}),
  SC("(2) 電子 e⁻ を含む反応式",[["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","MnO₄⁻は、電子を5個受け取ります。"],["H₂O₂ → O₂ + 2H⁺ + 2e⁻","H₂O₂は、電子を2個出します。"]],"MnO₄⁻ は e⁻ 5 個を受け取る","半反応式は、このとおりです。",function(ts){var o='',i;
   o+=BX(250,62,150,44,"MnO₄⁻",C.bl,ts[0],20);
   for(i=0;i<5;i++)o+=GM(ts[0]+.5+(4-i)*.3,110,0,EL(40+i*24,84,ts[0]+.5),1.2);
   o+=AR(405,84,445,84,ts[0]+2.2)+BX(450,62,150,44,"Mn²⁺",C.tl,ts[0]+2.4,20);
   o+=TX(400,128,"受け取る e⁻ 5 個",ts[0]+2.8,15,C.yl);
   o+=BX(250,152,150,44,"H₂O₂",C.rd,ts[1],20);
   for(i=0;i<2;i++)o+=GM(ts[1]+.5+(1-i)*.4,-110,0,EL(230-i*24,174,ts[1]+.5),1.2);
   o+=AR(405,174,445,174,ts[1]+1.8)+BX(450,152,150,44,"O₂",C.or,ts[1]+2,20);
   o+=TX(400,222,"出す e⁻ 2 個",ts[1]+2.4,15,C.yl);return o;}),
  SC("(3) イオン反応式",[["MnO₄⁻ × 2 ・ H₂O₂ × 5 → e⁻ を 10 個ずつにそろえる","受け取る電子と、出す電子の数をそろえます。5と2の最小公倍数は10。MnO₄⁻を2倍、H₂O₂を5倍にします。"],["2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O","足し合わせて、電子を消すと、イオン反応式になります。"]],"2MnO₄⁻ + 5H₂O₂ + 6H⁺ → …","(3)の答えです。",function(ts){var o='',i;
   for(i=0;i<2;i++)o+=BX(40+i*100,64,90,42,"MnO₄⁻",C.bl,ts[0]+.2+i*.3,18);
   o+=TX(430,92,"5 e⁻ × 2 = 10 個",ts[0]+.8,18,C.yl,"start");
   for(i=0;i<5;i++)o+=BX(40+i*88,142,78,42,"H₂O₂",C.rd,ts[0]+1.2+i*.2,16);
   o+=TX(530,170,"2 e⁻ × 5 = 10 個",ts[0]+2.2,18,C.yl,"start");
   o+=NB(640,122,"10 個 = 10 個",ts[1],C.or,18);return o;}),
  SC("(4) 濃度を求める",[["KMnO₄: 0.020 × 0.0200 = 4.0×10⁻⁴ mol → 受け取る e⁻ 5 × 4.0×10⁻⁴ = 2.0×10⁻³ mol","加えた過マンガン酸カリウムは、4.0×10⁻⁴ mol。1個が電子を5個受け取るので、電子は2.0×10⁻³ molです。"],["H₂O₂ は 1 個で e⁻ 2 個 → 2.0×10⁻³ ÷ 2 = 1.0×10⁻³ mol","受け取る電子と出す電子は等しいので、H₂O₂は、1.0×10⁻³ molです。"],["1.0×10⁻³ mol ÷ 0.0100 L = 0.10 mol/L","10.0 mLは0.0100 Lなので、濃度は0.10 mol/Lです。"]],"(4) 0.10 mol/L","(4)の答えは、0.10 mol/Lです。",function(ts){var o='',B=214;
   o+=GV(ts[0],RC(100,B-24,80,24,C.bl,{op:.85}))+TX(140,B+20,"KMnO₄",ts[0],15)+TX(140,B-32,"4.0×10⁻⁴ mol",ts[0]+.6,14,C.bl);
   o+=AR(190,B-60,290,B-60,ts[0]+1)+TX(240,B-70,"× 5",ts[0]+1,16,C.or);
   o+=GV(ts[0]+1.4,RC(300,B-120,80,120,C.yl,{op:.85}))+TX(340,B+20,"e⁻",ts[0]+1.4,15)+TX(340,B-128,"2.0×10⁻³ mol",ts[0]+2,14,C.yl);
   o+=AR(390,B-60,490,B-60,ts[1])+TX(440,B-70,"÷ 2",ts[1],16,C.or);
   o+=GV(ts[1]+.4,RC(500,B-60,80,60,C.rd,{op:.85}))+TX(540,B+20,"H₂O₂",ts[1]+.4,15)+TX(540,B-68,"1.0×10⁻³ mol",ts[1]+1,14,C.rd);
   o+=NB(690,110,"÷ 0.0100 L",ts[2],C.or,16)+TX(690,150,"0.10 mol/L",ts[2]+.6,24,C.tl);return o;})
 ]}}
];
/* ===== 化学基礎 挑戦問題 第2弾(第7・8・10・11・17・21回)===== */
function BARS(x0,sp,w,B,vals,labs,sc,t,col,fmt,fs){var o='',i;
 for(i=0;i<vals.length;i++){var h=vals[i]*sc,t0=+(t+i*.25).toFixed(2),c=(typeof col==="string")?col:col[i];
  o+=GV(t0,RC(x0+i*sp,B-h,w,h,c,{op:.85}));o+=TX(x0+i*sp+w/2,B+20,labs[i],t0,16);o+=TX(x0+i*sp+w/2,B-h-8,fmt?fmt(vals[i]):String(vals[i]),t0+.5,fs||14,"var(--ink)");}
 return o;}
function HLR(x,y,w,h,t,col){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:none;stroke:'+(col||C.rd)+';stroke-width:3.5"/>');}
function DT(x,y,col,t,r){return CI(+x.toFixed(1),+y.toFixed(1),r||6,col,t,{sw:1.5});}
/* 立方体の針金 + 点 */
function CUBE(x0,y0,s,dx,dy,t,o){o=o||{};var out='',i,P=[];
 out+=G(t,'<path d="M'+x0+' '+y0+' h'+s+' v'+s+' h-'+s+' z M'+(x0+dx)+' '+(y0+dy)+' h'+s+' v'+s+' h-'+s+' z M'+x0+' '+y0+' l'+dx+' '+dy+' M'+(x0+s)+' '+y0+' l'+dx+' '+dy+' M'+x0+' '+(y0+s)+' l'+dx+' '+dy+' M'+(x0+s)+' '+(y0+s)+' l'+dx+' '+dy+'" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
 return out;}
function CORN(x0,y0,s,dx,dy){var a=[],i,j,k;for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++)a.push([x0+j*s+k*dx,y0+i*s+k*dy]);return a;}
function FACE(x0,y0,s,dx,dy){return [[x0+s/2,y0+s/2],[x0+s/2+dx,y0+s/2+dy],[x0+dx/2,y0+s/2+dy/2],[x0+s+dx/2,y0+s/2+dy/2],[x0+s/2+dx/2,y0+dy/2],[x0+s/2+dx/2,y0+s+dy/2]];}
function EDGE(x0,y0,s,dx,dy){var a=[],k;for(k=0;k<2;k++){a.push([x0+s/2+k*dx,y0+k*dy],[x0+s/2+k*dx,y0+s+k*dy],[x0+k*dx,y0+s/2+k*dy],[x0+s+k*dx,y0+s/2+k*dy]);}
 a.push([x0+dx/2,y0+dy/2],[x0+s+dx/2,y0+dy/2],[x0+dx/2,y0+s+dy/2],[x0+s+dx/2,y0+s+dy/2]);return a;}
function PTS(a,col,t,st,r){var o='',i;for(i=0;i<a.length;i++)o+=DT(a[i][0],a[i][1],col,+(t+i*(st||.12)).toFixed(2),r);return o;}

/* ---------- 第7回 ---------- */
(function(){var EL=["Na","Mg","Al","Si","P","S","Cl","Ar"];
CHAL[7]=[
{t:"挑戦1 第3周期の元素の性質",
 q:"第3周期の元素 Na, Mg, Al, Si, P, S, Cl, Ar について答えよ。",
 sub:["原子半径が最も大きい元素を答えよ。(貴ガスを除く)","第一イオン化エネルギーが最も大きい元素を答えよ。","価電子の数が 5 個の元素を答えよ。","電気陰性度が最も大きい元素を答えよ。(貴ガスを除く)"],
 hints:["同じ周期では、原子番号が大きいほど、原子核の正電荷が増えて、電子を強く引きつける。","第一イオン化エネルギーは、原子から電子 1 個を取り去るのに必要なエネルギー。","価電子は最外殻の電子の数。貴ガスは 0 個と数える。","電気陰性度は、共有結合で電子を引きつける強さ。"],
 ans:"(1) Na　(2) Ar　(3) P　(4) Cl",
 sol:["<b>(1)</b> 同じ周期では、右へいくほど小さくなる。左端の <b>Na</b> が最大。","<b>(2)</b> 値は Na 496、Mg 738、Al 578、Si 786、P 1012、S 1000、Cl 1251、Ar 1521 kJ/mol。最大は貴ガスの <b>Ar</b>。","<b>(3)</b> 価電子は Na 1、Mg 2、Al 3、Si 4、P 5、S 6、Cl 7、Ar 0。5 個は <b>P</b>(15 族)。","<b>(4)</b> 電気陰性度は右へいくほど大きい(貴ガスを除く)。最大は <b>Cl</b>(3.0)。"],
 vid:{sc:[
  SC("(1) 原子半径",[["同じ周期では、右へいくほど原子核の正電荷が増える → 電子が引きつけられて小さくなる","陽子が増えると、電子を強く引きつけるので、右へいくほど、原子は小さくなります。"],["最大 = 左端の Na","いちばん左のナトリウムが最大です。"]],"(1) Na","(1)の答えは、ナトリウムです。",function(ts){var o='',r=[31,27,24,20,18,17,16],i;
   for(i=0;i<7;i++){var x=75+i*108;o+=CI(x,128,r[i],C.bl,ts[0]+.2+i*.4,{sw:2});o+=TX(x,196,EL[i],ts[0]+.3+i*.4,18);o+=TX(x,216,"+"+(11+i),ts[0]+.5+i*.4,13,C.rd);}
   o+=HLR(75-36,128-36,72,72,ts[1],C.rd);return o;}),
  SC("(2) 第一イオン化エネルギー",[["Na 496 ・ Mg 738 ・ Al 578 ・ Si 786 ・ P 1012 ・ S 1000 ・ Cl 1251 ・ Ar 1521 kJ/mol","電子を1個取り去るのに必要なエネルギーです。Mg、Alの順と、P、Sの順は、逆転しています。"],["最大 = 貴ガスの Ar","安定な電子配置のアルゴンは、電子が取れにくく、最大です。"]],"(2) Ar","(2)の答えは、アルゴンです。",function(ts){var o='',v=[496,738,578,786,1012,1000,1251,1521];
   o+=BARS(50,90,56,214,v,EL,.095,ts[0],C.bl);o+=HLR(50+7*90-3,214-1521*.095-3,62,1521*.095+3,ts[1],C.rd);return o;}),
  SC("(3) 価電子の数",[["価電子: Na 1 ・ Mg 2 ・ Al 3 ・ Si 4 ・ P 5 ・ S 6 ・ Cl 7 ・ Ar 0","最外殻の電子の数を数えます。貴ガスは0個です。"],["5 個 = P (15 族)","価電子が5個の元素は、リンです。"]],"(3) P","(3)の答えは、リンです。",function(ts){var o='',v=[1,2,3,4,5,6,7,0];
   o+=BARS(50,90,56,214,v,EL,18,ts[0],C.tl);o+=HLR(50+4*90-3,214-5*18-3,62,5*18+3,ts[1],C.rd);return o;}),
  SC("(4) 電気陰性度",[["電子を引きつける強さ: Na 0.9 ・ Mg 1.2 ・ Al 1.5 ・ Si 1.8 ・ P 2.1 ・ S 2.5 ・ Cl 3.0","右へいくほど大きくなります。貴ガスは、ほとんど結合をつくらないので除きます。"],["最大 = Cl (3.0)","最大は、塩素です。"]],"(4) Cl","(4)の答えは、塩素です。",function(ts){var o='',v=[.9,1.2,1.5,1.8,2.1,2.5,3.0];
   o+=BARS(50,90,56,214,v,EL.slice(0,7),42,ts[0],C.or,function(x){return x.toFixed(1);});o+=HLR(50+6*90-3,214-3*42-3,62,3*42+3,ts[1],C.rd);return o;})
 ]}}
];})();

/* ---------- 第8回 ---------- */
CHAL[8]=[
{t:"挑戦1 イオン結晶の組成と性質",
 q:"イオン結晶について答えよ。ただし、アボガドロ定数は 6.0 × 10<sup>23</sup> /mol、NaCl の式量は 58.5 とする。",
 sub:["Ca<sup>2+</sup> と Cl<sup>−</sup>、Al<sup>3+</sup> と SO<sub>4</sub><sup>2−</sup> からできる物質の組成式を、それぞれ答えよ。","MgO、NaCl、KCl を融点の高い順に並べ、理由も答えよ。","塩化ナトリウムの結晶の単位格子(立方体)に含まれる Na<sup>+</sup> の数を答えよ。","この単位格子の 1 辺を 0.56 nm (5.6 × 10<sup>−8</sup> cm) として、NaCl 結晶の密度は何 g/cm<sup>3</sup> か。"],
 hints:["陽イオンの電荷の合計と、陰イオンの電荷の合計が、打ち消し合うようにする。","イオンの電荷が大きく、イオン間の距離が小さいほど、静電気力は強い。","立方体の頂点は 1/8、辺は 1/4、面は 1/2、中心は 1 個分。","密度 = 単位格子の質量 ÷ 単位格子の体積。"],
 ans:"(1) CaCl<sub>2</sub>、Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>　(2) MgO &gt; NaCl &gt; KCl　(3) 4 個　(4) 2.2 g/cm<sup>3</sup>",
 sol:["<b>(1)</b> Ca<sup>2+</sup> 1 個と Cl<sup>−</sup> 2 個で +2 − 2 = 0 → <b>CaCl<sub>2</sub></b>。Al<sup>3+</sup> 2 個と SO<sub>4</sub><sup>2−</sup> 3 個で +6 − 6 = 0 → <b>Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></b>。","<b>(2)</b> MgO は 2 価どうしで静電気力が最大。NaCl と KCl は 1 価どうしだが、K<sup>+</sup> の方が大きく、イオン間の距離が長いので、静電気力が小さい。よって <b>MgO &gt; NaCl &gt; KCl</b>。","<b>(3)</b> Cl<sup>−</sup> は頂点 8 × 1/8 + 面 6 × 1/2 = 4 個。Na<sup>+</sup> は辺 12 × 1/4 + 中心 1 = <b>4 個</b>。","<b>(4)</b> 質量 = 4 × 58.5 ÷ (6.0 × 10<sup>23</sup>) g。体積 = (5.6 × 10<sup>−8</sup>)<sup>3</sup> = 1.756 × 10<sup>−22</sup> cm<sup>3</sup>。密度 = 3.9 × 10<sup>−22</sup> ÷ 1.756 × 10<sup>−22</sup> = <b>2.2 g/cm<sup>3</sup></b>"],
 vid:{sc:[
  SC("(1) 組成式",[["Ca²⁺ 1 個 + Cl⁻ 2 個 → +2 − 2 = 0 → CaCl₂","電荷の合計が0になる個数の比を考えます。カルシウムイオン1個に、塩化物イオン2個です。"],["Al³⁺ 2 個 + SO₄²⁻ 3 個 → +6 − 6 = 0 → Al₂(SO₄)₃","アルミニウムイオン2個に、硫酸イオン3個で、+6と−6で打ち消し合います。"]],"CaCl₂ ・ Al₂(SO₄)₃","(1)の答えです。",function(ts){var o='';
   o+=CI(150,105,22,C.or,ts[0]+.2,{lab:"Ca²⁺",fs:12})+CI(230,80,17,C.tl,ts[0]+.6,{lab:"Cl⁻",fs:11})+CI(230,130,17,C.tl,ts[0]+.9,{lab:"Cl⁻",fs:11});
   o+=TX(190,178,"+2 − 2 = 0",ts[0]+1.2,18,C.yl)+TX(190,214,"CaCl₂",ts[0]+1.5,24);
   o+=CI(470,75,20,C.or,ts[1]+.2,{lab:"Al³⁺",fs:11})+CI(470,135,20,C.or,ts[1]+.5,{lab:"Al³⁺",fs:11});
   o+=CI(575,65,22,C.tl,ts[1]+.8,{lab:"SO₄²⁻",fs:9})+CI(575,105,22,C.tl,ts[1]+1.1,{lab:"SO₄²⁻",fs:9})+CI(575,145,22,C.tl,ts[1]+1.4,{lab:"SO₄²⁻",fs:9});
   o+=TX(560,186,"+6 − 6 = 0",ts[1]+1.7,18,C.yl)+TX(560,222,"Al₂(SO₄)₃",ts[1]+2,24);return o;}),
  SC("(2) 融点の比べ方",[["MgO は Mg²⁺ と O²⁻ → 電荷が大きく、静電気力が最大","2価どうしなので、静電気力が、とても強くなります。"],["NaCl > KCl: K⁺ は Na⁺ より大きく、イオン間の距離が長い → 静電気力が小さい","どちらも1価どうしですが、カリウムイオンの方が大きく、距離が長いので、融点が低くなります。"]],"MgO > NaCl > KCl","(2)の答えは、MgO、NaCl、KClの順です。",function(ts){var o='';
   o+=BARS(150,180,90,198,[2852,801,770],["MgO","NaCl","KCl"],.05,ts[0],[C.rd,C.bl,C.tl],function(x){return x+" ℃";},15);
   o+=TX(195,240,"2価 × 2価",ts[0]+.8,13,C.rd)+TX(375,240,"1価 × 1価",ts[1],13,C.bl)+TX(555,240,"距離 長い",ts[1]+.6,13,C.tl);return o;}),
  SC("(3) 単位格子中の数",[["Cl⁻: 頂点 8 × 1/8 + 面 6 × 1/2 = 1 + 3 = 4 個","立方体の頂点は1/8個分、面の中心は1/2個分です。"],["Na⁺: 辺 12 × 1/4 + 中心 1 = 3 + 1 = 4 個","辺の中心は1/4個分で、中心の1個はまるごとです。"]],"(3) Na⁺ は 4 個","(3)の答えは、4個です。",function(ts){var o='',x0=80,y0=110,s=110,dx=50,dy=-45;
   o+=CUBE(x0,y0,s,dx,dy,ts[0]);o+=PTS(CORN(x0,y0,s,dx,dy).concat(FACE(x0,y0,s,dx,dy)),C.tl,ts[0]+.3,.15,6);
   o+=PTS(EDGE(x0,y0,s,dx,dy),C.or,ts[1]+.3,.12,5.5);o+=DT(x0+s/2+dx/2,y0+s/2+dy/2,C.or,ts[1]+2,7);
   o+=NB(470,110,"Cl⁻ 4 個",ts[0]+2,C.tl,20)+NB(470,170,"Na⁺ 4 個",ts[1]+2,C.or,20);
   o+=TX(300,70,"● Cl⁻",ts[0]+.3,15,C.tl,"start")+TX(300,92,"● Na⁺",ts[1]+.3,15,C.or,"start");return o;}),
  SC("(4) 密度",[["単位格子の質量 = 4 × 58.5 ÷ 6.0×10²³ ≒ 3.9×10⁻²² g","単位格子には、NaClが4組入っています。質量は、4 × 58.5を、アボガドロ定数でわって、3.9×10⁻²² gです。"],["体積 = (5.6×10⁻⁸ cm)³ ≒ 1.76×10⁻²² cm³","1辺を、cmになおして3乗します。"],["密度 = 質量 ÷ 体積 ≒ 2.2 g/cm³","質量を体積でわって、2.2 g/cm³です。"]],"(4) 2.2 g/cm³","(4)の答えは、2.2 g/cm³です。",function(ts){var o='';
   o+=CUBE(70,120,100,45,-40,ts[0]);o+=TX(120,240,"1 辺 5.6×10⁻⁸ cm",ts[0]+.4,14,C.or);
   o+=BX(340,66,260,40,"質量 3.9×10⁻²² g",C.bl,ts[0]+.6,18);o+=BX(340,126,260,40,"体積 1.76×10⁻²² cm³",C.tl,ts[1],18);
   o+=TX(300,150,"÷",ts[2],28);o+=NB(680,130,"2.2 g/cm³",ts[2]+.4,C.or,22);return o;})
 ]}}
];

/* ---------- 第10回 ---------- */
(function(){
function BPG(t,A){var o='',i,X=function(i){return 130+i*150;},Y=function(T){return 215-(T+170)*165/280;};
 o+=LN(90,215,650,215,t,"var(--ink)",2.5)+LN(90,215,90,45,t,"var(--ink)",2.5);
 var tk=[-100,0,100];for(i=0;i<3;i++){o+=LN(86,Y(tk[i]),94,Y(tk[i]),t,"var(--ink)",2)+TX(82,Y(tk[i])+5,String(tk[i]),t,13,"var(--ink)","end");}
 o+=LN(90,Y(0),650,Y(0),t,"var(--muted)",1.2,"4 4")+TX(90,44,"沸点 (℃)",t,13,"var(--muted)","end");
 for(i=0;i<4;i++)o+=TX(X(i),234,"第"+(i+2)+"周期",t,13);
 return o;}
function PL(pts,nm,col,t,st,above){var o='',i;for(i=0;i<pts.length;i++){var x=130+(pts[i][0]-2)*150,y=215-(pts[i][1]+170)*165/280,t0=+(t+i*(st||.6)).toFixed(2);
  if(i>0){var px=130+(pts[i-1][0]-2)*150,py=215-(pts[i-1][1]+170)*165/280;o+=LN(px,py,x,y,t0,col,3.5);}
  o+=CI(x,y,7,col,t0+.1,{sw:2});o+=TX(x,y-14,nm[i]+" "+pts[i][1],t0+.3,14,col);}return o;}
CHAL[10]=[
{t:"挑戦1 分子間力と沸点",
 q:"次の水素化合物の沸点(℃)を考える。<br>14 族: CH<sub>4</sub> −162、SiH<sub>4</sub> −112、GeH<sub>4</sub> −88、SnH<sub>4</sub> −52<br>16 族: H<sub>2</sub>O 100、H<sub>2</sub>S −60、H<sub>2</sub>Se −42、H<sub>2</sub>Te −2",
 sub:["14 族の水素化合物の沸点が、周期が大きいほど高くなる理由を答えよ。","16 族で、H<sub>2</sub>O の沸点だけが異常に高い理由を答えよ。","次のうち、分子どうしの間に水素結合をつくるものをすべて選べ。<br>CH<sub>3</sub>OH　CH<sub>4</sub>　HCl　NH<sub>3</sub>　CH<sub>3</sub>OCH<sub>3</sub>"],
 hints:["構造のよく似た分子では、分子量が大きいほど、ファンデルワールス力が強い。","水素結合は、F, O, N に結合した H と、別の分子の F, O, N との間にはたらく。","H が F, O, N に直接結合しているかどうかを確認する。"],
 ans:"(1) 分子量が大きくなり、ファンデルワールス力が強くなるため　(2) 分子間に水素結合ができるため　(3) CH<sub>3</sub>OH、NH<sub>3</sub>",
 sol:["<b>(1)</b> 14 族の水素化合物は、どれも無極性分子で、構造が似ている。分子量が大きいほど<b>ファンデルワールス力</b>が強くなり、沸点が高くなる。","<b>(2)</b> 分子量から予想される沸点は、約 −80 ℃。H<sub>2</sub>O は O の電気陰性度が大きく、分子間に<b>水素結合</b>ができるため、100 ℃ と異常に高い。","<b>(3)</b> 水素結合は、H が F・O・N に結合しているとき。CH<sub>3</sub>OH (O−H)、NH<sub>3</sub> (N−H) は○。CH<sub>4</sub>、HCl、CH<sub>3</sub>OCH<sub>3</sub>(O に H がついていない)は×。"],
 vid:{sc:[
  SC("(1) 14 族の沸点",[["CH₄ −162 < SiH₄ −112 < GeH₄ −88 < SnH₄ −52 ℃","14族の水素化合物は、周期が大きくなるほど、沸点が高くなります。"],["分子量が大きい → ファンデルワールス力が強い → 沸点が高い","構造が似ているので、分子量が大きいほど、分子どうしを引き合う力が強くなります。"]],"分子量 大 → 沸点 高","(1)の答えは、分子量が大きくなり、ファンデルワールス力が強くなるためです。",function(ts){var o=BPG(ts[0],0);
   o+=PL([[2,-162],[3,-112],[4,-88],[5,-52]],["CH₄","SiH₄","GeH₄","SnH₄"],C.tl,ts[0]+.4,.7);return o;}),
  SC("(2) 16 族の沸点",[["H₂S −60 < H₂Se −42 < H₂Te −2 に比べて H₂O は 100 ℃","16族も、H₂S、H₂Se、H₂Teは、分子量とともに高くなります。ところが、H₂Oだけ、とび抜けて高いのです。"],["予想 約 −80 ℃ より 180 ℃ も高い → 水素結合","分子量から予想される沸点より、約180 ℃も高い。分子間に水素結合ができるからです。"]],"水素結合が理由","(2)の答えは、分子間に水素結合ができるためです。",function(ts){var o=BPG(ts[0],1);
   o+=PL([[3,-60],[4,-42],[5,-2]],["H₂S","H₂Se","H₂Te"],C.tl,ts[0]+.4,.6);
   o+=CI(130,215-(-80+170)*165/280,7,"none",ts[1],{st:C.gy,sw:2.5})+TX(130,215-90*165/280+22,"予想 −80",ts[1]+.2,13,C.gy);
   o+=GM(ts[1]+.6,0,0,CI(130,215-270*165/280,8,C.rd,ts[1]+.6,{sw:2}),1)+TX(190,56,"H₂O 100",ts[1]+.8,15,C.rd,"start");
   o+=AR(130,215-90*165/280-10,130,215-270*165/280+14,ts[1]+1.2,C.rd,3);return o;}),
  SC("(3) 水素結合をつくるもの",[["水素結合: F ・ O ・ N に結合した H が、別の分子の F ・ O ・ N と引き合う","水素原子が、F、O、Nにくっついているとき、別の分子のF、O、Nと、引き合います。"],["○: CH₃OH (O−H) ・ NH₃ (N−H) / ×: CH₄ ・ HCl ・ CH₃OCH₃","CH₃OHにはO−H、NH₃にはN−Hがあります。CH₄とHClと、CH₃OCH₃は、H が F、O、N に結合していません。"]],"(3) CH₃OH ・ NH₃","(3)の答えは、CH₃OHとNH₃です。",function(ts){var o='';
   o+=LN(100,110,72,140,ts[0],"var(--ink)",2.5)+LN(100,110,140,125,ts[0],"var(--ink)",2.5)+AT(100,110,15,"O",C.rd,ts[0])+AT(72,140,10,"H","#9AA7AA",ts[0])+AT(140,125,10,"H","#9AA7AA",ts[0]);
   o+=AT(230,138,15,"O",C.rd,ts[0]+.3)+LN(230,138,256,166,ts[0]+.3,"var(--ink)",2.5)+LN(230,138,204,170,ts[0]+.3,"var(--ink)",2.5)+AT(256,166,10,"H","#9AA7AA",ts[0]+.3)+AT(204,170,10,"H","#9AA7AA",ts[0]+.3);
   o+=LN(150,127,214,136,ts[0]+.8,C.or,3,"6 5")+TX(190,112,"水素結合",ts[0]+1,14,C.or);
   var nm=["CH₃OH","CH₄","HCl","NH₃","CH₃OCH₃"],ok=[1,0,0,1,0],px=[340,490,640,340,490],py=[66,66,66,136,136];
   for(var i=0;i<5;i++){o+=BX(px[i],py[i],130,40,nm[i],"#7a8a9a",ts[0]+1.2+i*.3,16);}
   for(i=0;i<5;i++){o+=ok[i]?OK(px[i]+112,py[i]+20,9,ts[1]+i*.3,C.tl):XX(px[i]+112,py[i]+20,8,ts[1]+i*.3,C.rd);}return o;})
 ]}}
];})();

/* ---------- 第11回 ---------- */
CHAL[11]=[
{t:"挑戦1 面心立方格子の金属結晶",
 q:"アルミニウム Al の結晶は面心立方格子で、単位格子(立方体)の 1 辺は 0.40 nm (4.0 × 10<sup>−8</sup> cm) である。Al の原子量を 27、アボガドロ定数を 6.0 × 10<sup>23</sup> /mol、√2 = 1.41 とする。",
 sub:["単位格子に含まれる原子の数を答えよ。","1 個の原子に最も近い原子の数(配位数)を答えよ。","Al 原子の半径は何 nm か。原子は、面の対角線上で互いに接しているとする。","Al の密度は何 g/cm<sup>3</sup> か。"],
 hints:["頂点は 1/8 個、面の中心は 1/2 個分。","面心立方格子の配位数は、六方最密と同じ。","面の対角線の長さは √2 × (1 辺)。その上に原子 3 個が並び、半径 r の 4 個分に相当する。","密度 = 単位格子の質量 ÷ 単位格子の体積。"],
 ans:"(1) 4 個　(2) 12　(3) 0.14 nm　(4) 2.8 g/cm<sup>3</sup>",
 sol:["<b>(1)</b> 頂点 8 × 1/8 + 面 6 × 1/2 = 1 + 3 = <b>4 個</b>","<b>(2)</b> <b>12</b>","<b>(3)</b> 面の対角線の長さは √2 × 0.40 nm で、原子の半径 r の 4 個分に等しい。4<i>r</i> = √2 × 0.40、<i>r</i> = 1.41 × 0.40 ÷ 4 = 0.141 ≒ <b>0.14 nm</b>","<b>(4)</b> 質量 = 4 × 27 ÷ (6.0 × 10<sup>23</sup>) = 1.8 × 10<sup>−22</sup> g。体積 = (4.0 × 10<sup>−8</sup>)<sup>3</sup> = 6.4 × 10<sup>−23</sup> cm<sup>3</sup>。密度 = 1.8 × 10<sup>−22</sup> ÷ 6.4 × 10<sup>−23</sup> ≒ <b>2.8 g/cm<sup>3</sup></b>"],
 vid:{sc:[
  SC("(1)(2) 原子の数と配位数",[["頂点 8 × 1/8 + 面 6 × 1/2 = 1 + 3 = 4 個","立方体の頂点は1/8個分、面の中心は1/2個分です。合わせて4個になります。"],["1 個のまわりに最も近い原子 12 個 → 配位数 12","面の中心の原子には、同じ面の4個、上の4個、下の4個の、合わせて12個が接しています。"]],"(1) 4 個 ・ (2) 12","(1)は4個、(2)は12です。",function(ts){var o='',x0=90,y0=110,s=110,dx=50,dy=-45,F=FACE(x0,y0,s,dx,dy),Cn=CORN(x0,y0,s,dx,dy);
   o+=CUBE(x0,y0,s,dx,dy,ts[0]);o+=PTS(Cn.concat(F),C.cu,ts[0]+.3,.15,8);
   o+=NB(450,110,"原子 4 個",ts[0]+2,C.cu,22);
   var fc=F[0],near=[[x0,y0],[x0+s,y0],[x0,y0+s],[x0+s,y0+s]],i;for(i=0;i<4;i++)o+=LN(fc[0],fc[1],near[i][0],near[i][1],ts[1]+i*.3,C.rd,3);
   o+=NB(450,180,"配位数 12",ts[1]+1.4,C.rd,22);return o;}),
  SC("(3) 原子の半径",[["面の対角線に原子 3 個 → 4r = √2 × 0.40","面の対角線の上で、原子が接しています。長さは、半径4個分です。"],["r = 1.41 × 0.40 ÷ 4 = 0.14 nm","計算すると、0.14 nmです。"]],"(3) 0.14 nm","(3)の答えは、0.14 nmです。",function(ts){var o='',a=100,x=110,y=76,r=35.4;
   o+=G(ts[0],'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+a+'" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>');
   var P=[[x,y],[x+a,y],[x,y+a],[x+a,y+a],[x+a/2,y+a/2]],i;for(i=0;i<5;i++)o+=CI(P[i][0],P[i][1],r,C.cu,ts[0]+.3+i*.3,{sw:2});
   o+=LN(x,y,x+a,y+a,ts[0]+1.8,C.rd,3.5)+TX(x+a+52,y+a-6,"4r",ts[0]+2,22,C.rd,"start");
   o+=TX(x+a/2,y+a+52,"1 辺 a = 0.40 nm",ts[0]+2.2,15,"var(--ink)");
   o+=NB(500,110,"4r = √2 × 0.40",ts[0]+2.6,C.rd,20)+NB(500,180,"r ≒ 0.14 nm",ts[1],C.or,22);return o;}),
  SC("(4) 密度",[["単位格子の質量 = 4 × 27 ÷ 6.0×10²³ = 1.8×10⁻²² g","Al原子は4個分です。質量は、4 × 27を、アボガドロ定数でわって、1.8×10⁻²² gです。"],["体積 = (4.0×10⁻⁸ cm)³ = 6.4×10⁻²³ cm³","1辺を、cmになおして、3乗します。"],["密度 = 質量 ÷ 体積 = 2.8 g/cm³","質量を体積でわって、2.8 g/cm³です。"]],"(4) 2.8 g/cm³","(4)の答えは、2.8 g/cm³です。",function(ts){var o='';
   o+=CUBE(70,120,100,45,-40,ts[0]);o+=PTS(CORN(70,120,100,45,-40).concat(FACE(70,120,100,45,-40)),C.cu,ts[0]+.3,.1,6);
   o+=BX(340,66,270,40,"質量 1.8×10⁻²² g",C.bl,ts[0]+.6,18);o+=BX(340,126,270,40,"体積 6.4×10⁻²³ cm³",C.tl,ts[1],18);
   o+=TX(300,150,"÷",ts[2],28);o+=NB(690,130,"2.8 g/cm³",ts[2]+.4,C.or,22);return o;})
 ]}}
];

/* ---------- 第17回 ---------- */
CHAL[17]=[
{t:"挑戦1 イオン化傾向と金属板の質量変化",
 q:"金属 Mg, Zn, Fe, Cu, Ag について答えよ。原子量は Zn = 65、Cu = 64 とする。",
 sub:["5 種類の金属を、イオン化傾向の大きい順に並べよ。","次の ① 〜 ⑤ のうち、反応が起こるものをすべて選べ。<br>① Cu 板を ZnSO<sub>4</sub> 水溶液に入れる　② Fe 板を CuSO<sub>4</sub> 水溶液に入れる　③ Ag 板を CuSO<sub>4</sub> 水溶液に入れる　④ Zn 板を希塩酸に入れる　⑤ Cu 板を希塩酸に入れる","質量 20.0 g の Zn 板を CuSO<sub>4</sub> 水溶液に浸したところ、取り出したときの質量は 19.8 g になった。反応した Zn は何 mol か。","このとき析出した Cu は何 g か。"],
 hints:["Li K Ca Na Mg Al Zn Fe Ni Sn Pb (H<sub>2</sub>) Cu Hg Ag Pt Au。","イオン化傾向の大きい金属は、小さい金属のイオンに電子を渡して溶ける。H<sub>2</sub> より大きい金属は、希塩酸に溶ける。","Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu。Zn 1 mol が溶けて、Cu 1 mol が析出する。","析出した Cu の物質量は、溶けた Zn の物質量と等しい。"],
 ans:"(1) Mg &gt; Zn &gt; Fe &gt; Cu &gt; Ag　(2) ②、④　(3) 0.20 mol　(4) 12.8 g",
 sol:["<b>(1)</b> <b>Mg &gt; Zn &gt; Fe &gt; Cu &gt; Ag</b>","<b>(2)</b> ① Cu &lt; Zn なので反応しない。② Fe &gt; Cu で反応する。③ Ag &lt; Cu で反応しない。④ Zn &gt; H<sub>2</sub> で反応する。⑤ Cu &lt; H<sub>2</sub> で反応しない。答えは <b>②、④</b>。","<b>(3)</b> Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu。Zn 1 mol (65 g) が溶けて Cu 1 mol (64 g) が付くので、1 mol あたり 1 g 減る。20.0 − 19.8 = 0.2 g 減ったので、反応した Zn は 0.2 ÷ 1 = <b>0.20 mol</b>。","<b>(4)</b> Cu も 0.20 mol。0.20 × 64 = <b>12.8 g</b>。(確かめ: 溶けた Zn は 0.20 × 65 = 13.0 g で、13.0 − 12.8 = 0.2 g の減少)"],
 vid:{sc:[
  SC("(1) イオン化傾向の順",[["大きい順: Mg > Zn > Fe > (H₂) > Cu > Ag","マグネシウム、亜鉛、鉄、水素をはさんで、銅、銀の順です。"],["左ほど、電子を失って陽イオンになりやすい","左にある金属ほど、陽イオンになりやすい金属です。"]],"Mg > Zn > Fe > Cu > Ag","(1)の答えは、Mg、Zn、Fe、Cu、Agの順です。",function(ts){var o='',nm=["Mg","Zn","Fe","H₂","Cu","Ag"],cl=[C.rd,C.or,C.yl,C.gy,C.cu,C.ag],i;
   o+=AR(60,70,740,70,ts[0])+TX(60,56,"大",ts[0],15,C.rd,"start")+TX(740,56,"小",ts[0],15,C.bl,"end");
   for(i=0;i<6;i++)o+=BX(36+i*124,100,100,56,nm[i],cl[i],ts[0]+.3+i*.4,24);
   o+=TX(400,196,"陽イオンになりやすい ◀──────▶ なりにくい",ts[1],16,"var(--muted)");return o;}),
  SC("(2) 反応が起こるもの",[["相手より イオン化傾向が大きい金属は 溶けて 反応する","イオン化傾向の大きい金属が、小さい金属のイオンに電子を渡します。H₂より大きければ、希塩酸にも溶けます。"],["起こる: ② Fe + CuSO₄ ・ ④ Zn + 希塩酸","②は、Fe > Cu。④は、Zn > H₂ です。"]],"(2) ② ・ ④","(2)の答えは、②と④です。",function(ts){var o='',T=["① Cu 板 + ZnSO₄ 水溶液","② Fe 板 + CuSO₄ 水溶液","③ Ag 板 + CuSO₄ 水溶液","④ Zn 板 + 希塩酸","⑤ Cu 板 + 希塩酸"],R=["Cu < Zn","Fe > Cu","Ag < Cu","Zn > H₂","Cu < H₂"],ok=[0,1,0,1,0],i;
   for(i=0;i<5;i++){var y=72+i*38;o+=TX(40,y,T[i],ts[0]+i*.3,18,"var(--ink)","start");
    o+=ok[i]?OK(470,y-6,10,ts[1]+i*.3,C.tl):XX(470,y-6,9,ts[1]+i*.3,C.rd);o+=TX(520,y,R[i],ts[1]+i*.3,18,ok[i]?C.tl:C.rd,"start");}return o;}),
  SC("(3) 質量の変化から物質量",[["Zn + Cu²⁺ → Zn²⁺ + Cu: Zn 1 mol 溶けて 65 g 減 ・ Cu 1 mol 付いて 64 g 増","亜鉛1 molが溶けると65 g減り、銅1 molが付くと64 g増えます。"],["1 mol あたり 65 − 64 = 1 g 減少 → 20.0 − 19.8 = 0.2 g 減 → 0.2 ÷ 1 = 0.20 mol","1 molで1 g減るので、0.2 g減ったなら、0.20 molが反応しました。"]],"(3) 0.20 mol","(3)の答えは、0.20 molです。",function(ts){var o='';
   o+=GV(ts[0],RC(110,82,80,130,C.gy,{op:.85}))+TX(150,232,"Zn 溶ける",ts[0],15)+TX(150,74,"− 65 g",ts[0]+.6,16,C.rd);
   o+=GV(ts[0]+.8,RC(260,84,80,128,C.cu,{op:.85}))+TX(300,232,"Cu 付く",ts[0]+.8,15)+TX(300,76,"+ 64 g",ts[0]+1.4,16,C.tl);
   o+=G(ts[1],'<rect x="258" y="80" width="84" height="4" style="fill:'+C.rd+'"/>')+NB(520,100,"差 1 g / mol",ts[1],C.rd,20);
   o+=NB(520,170,"20.0 → 19.8 g (0.2 g 減)",ts[1]+.8,C.or,17);return o;}),
  SC("(4) 析出した Cu",[["Cu の物質量 = Zn の物質量 = 0.20 mol → 0.20 × 64 = 12.8 g","反応式の係数は1対1なので、銅も0.20 mol。質量は、0.20 × 64で、12.8 gです。"],["確かめ: 溶けた Zn 0.20 × 65 = 13.0 g → 13.0 − 12.8 = 0.2 g 減","溶けた亜鉛は13.0 g。13.0 − 12.8で、確かに0.2 g減っています。"]],"(4) 12.8 g","(4)の答えは、12.8 gです。",function(ts){var o='';
   o+=GV(ts[0],RC(130,82,90,130,C.gy,{op:.85}))+TX(175,232,"溶けた Zn 13.0 g",ts[0],15)+GV(ts[0]+.6,RC(290,84,90,128,C.cu,{op:.85}))+TX(335,232,"付いた Cu 12.8 g",ts[0]+.6,15);
   o+=NB(580,140,"13.0 − 12.8 = 0.2 g 減",ts[1],C.rd,18);return o;})
 ]}}
];

/* ---------- 第21回 ---------- */
CHAL[21]=[
{t:"挑戦1 基本法則と気体の量的関係",
 q:"気体の体積は、すべて同温・同圧で測定したものとする。原子量は N = 14、O = 16。",
 sub:["窒素 N と酸素 O からなる NO と NO<sub>2</sub> で、窒素 14 g と化合する酸素の質量の比を求め、この関係を表す法則の名前を答えよ。","水素 30 mL と酸素 10 mL を混合して完全に反応させ、水蒸気をつくった。反応後に残る気体の種類と体積、および全体の体積を求めよ。(水蒸気は凝縮しないとする)","標準状態(0 ℃、1.013 × 10<sup>5</sup> Pa)で、ある気体 1.0 L の質量は 1.25 g であった。この気体の分子量を求めよ。(標準状態のモル体積 22.4 L/mol)"],
 hints:["NO は N : O = 14 : 16、NO<sub>2</sub> は N : O = 14 : 32。","2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O。気体の反応では、体積の比が係数の比になる。どちらが先になくなるかを考える。","1 mol (22.4 L) の質量が、そのままモル質量になる。"],
 ans:"(1) 1 : 2、倍数比例の法則　(2) H<sub>2</sub> 10 mL と H<sub>2</sub>O (水蒸気) 20 mL、全体 30 mL　(3) 28",
 sol:["<b>(1)</b> N 14 g あたり、O は NO で 16 g、NO<sub>2</sub> で 32 g。比は 16 : 32 = <b>1 : 2</b> の簡単な整数比。これは<b>倍数比例の法則</b>。","<b>(2)</b> 体積比は H<sub>2</sub> : O<sub>2</sub> : H<sub>2</sub>O = 2 : 1 : 2。H<sub>2</sub> 30 mL には O<sub>2</sub> 15 mL が必要だが、10 mL しかないので O<sub>2</sub> が先になくなる。反応するのは H<sub>2</sub> 20 mL と O<sub>2</sub> 10 mL で、H<sub>2</sub>O (水蒸気) 20 mL ができ、<b>H<sub>2</sub> が 10 mL 残る</b>。全体は 20 + 10 = 30 mL。","<b>(3)</b> 1 mol (22.4 L) の質量 = 1.25 × 22.4 = 28 g。モル質量 28 g/mol なので、分子量は <b>28</b>。"],
 vid:{sc:[
  SC("(1) 倍数比例の法則",[["N 14 g あたりの O: NO は 16 g ・ NO₂ は 32 g","NOとNO₂で、窒素14 gと化合する酸素の質量を比べます。"],["O の質量比 16 : 32 = 1 : 2 (簡単な整数比) → 倍数比例の法則","酸素の質量比は、1対2の簡単な整数比になります。これを、倍数比例の法則といいます。"]],"1 : 2 ・ 倍数比例の法則","(1)の答えは、1対2で、倍数比例の法則です。",function(ts){var o='';
   o+=STK(150,214,90,98,30,[[14,C.bl,"N 14 g"],[16,C.rd,"O 16 g"]],ts[0],.6,{lx:250});o+=TX(195,236,"NO",ts[0],18);
   o+=STK(400,214,90,150,46,[[14,C.bl,"N 14 g"],[32,C.rd,"O 32 g"]],ts[0]+1,.6,{lx:500});o+=TX(445,236,"NO₂",ts[0]+1,18);
   o+=NB(670,130,"O の質量比",ts[1],C.or,17)+NB(670,172,"16 : 32 = 1 : 2",ts[1]+.4,C.or,20);return o;}),
  SC("(2) 気体反応",[["2H₂ + O₂ → 2H₂O (体積比 2 : 1 : 2)","気体の反応では、体積の比が、係数の比になります。"],["H₂ 30 mL には O₂ 15 mL が必要 → O₂ 10 mL が先になくなる","酸素が足りません。酸素10 mLが、先になくなります。"],["反応: H₂ 20 mL + O₂ 10 mL → H₂O 20 mL ・ H₂ 10 mL が残る","水素は20 mLだけ反応して、水蒸気20 mLができ、水素が10 mL残ります。"]],"H₂ 10 mL ・ H₂O 20 mL","全体は30 mLです。",function(ts){var o='',i;
   for(i=0;i<3;i++)o+=BX(40+i*52,100,44,44,"H₂",C.bl,ts[0]+i*.3,16);
   o+=TX(130,86,"H₂ 30 mL",ts[0]+1,14,C.bl)+BX(214,100,44,44,"O₂",C.or,ts[0]+1.2,16)+TX(236,86,"O₂ 10 mL",ts[0]+1.4,14,C.or);
   o+=HLR(210,96,52,52,ts[1],C.rd)+TX(236,172,"不足!",ts[1]+.3,15,C.rd);
   o+=AR(290,122,400,122,ts[2])+BX(430,100,44,44,"H₂O",C.tl,ts[2]+.4,13)+BX(480,100,44,44,"H₂O",C.tl,ts[2]+.6,13)+BX(570,100,44,44,"H₂",C.bl,ts[2]+.9,16);
   o+=TX(478,86,"H₂O 20 mL",ts[2]+1,14,C.tl)+TX(592,86,"H₂ 10 mL 残る",ts[2]+1.2,14,C.bl);return o;}),
  SC("(3) 分子量",[["標準状態 1.0 L の質量 1.25 g","1リットルあたり1.25 gです。"],["1 mol = 22.4 L の質量 = 1.25 × 22.4 = 28 g","標準状態で1 molは22.4 Lなので、1 molの質量は、28 gです。"],["モル質量 28 g/mol → 分子量 28","モル質量の数値が、そのまま分子量です。"]],"(3) 28","(3)の答えは、28です。",function(ts){var o='';
   o+=BX(80,120,80,60,"1.0 L",C.bl,ts[0],18)+TX(120,106,"1.25 g",ts[0]+.4,16,C.rd);
   o+=AR(175,150,305,150,ts[1])+TX(240,136,"× 22.4",ts[1],17,C.or);
   o+=BX(320,76,170,140,"22.4 L",C.tl,ts[1]+.6,20)+TX(405,64,"1 mol",ts[1]+.8,15,C.tl)+TX(405,196,"28 g",ts[1]+1,22,C.rd);
   o+=NB(640,146,"分子量 28",ts[2],C.or,22);return o;})
 ]}}
];
/* ===== 理論化学 挑戦問題(第2・12・13・18・19・21回)キーは "riron:回" ===== */
function LVL(x,y,w,s,t,col){return LN(x,y,x+w,y,t,col||"var(--ink)",3.5)+TX(x+w+10,y+5,s,t,16,"var(--ink)","start");}
CHAL["riron:2"]=[
{t:"挑戦1 気体の状態方程式",
 q:"容積 8.3 L の容器に、ある気体 14 g を入れ、27 ℃ に保ったところ、圧力は 1.5 × 10<sup>5</sup> Pa になった。気体定数は <i>R</i> = 8.3 × 10<sup>3</sup> Pa·L/(K·mol) とし、気体は理想気体とする。",
 sub:["容器内の気体の物質量は何 mol か。","この気体の分子量を求めよ。","容器の温度を 127 ℃ にしたとき、圧力は何 Pa になるか。","この気体の標準状態での体積は何 L か。"],
 hints:["<i>PV</i> = <i>nRT</i>。温度は絶対温度 [K] にする。","モル質量 = 質量 ÷ 物質量。","体積と物質量が一定なら、圧力は絶対温度に比例する。","標準状態では 1 mol が 22.4 L。"],
 ans:"(1) 0.50 mol　(2) 28　(3) 2.0 × 10<sup>5</sup> Pa　(4) 11.2 L",
 sol:["<b>(1)</b> <i>T</i> = 27 + 273 = 300 K。<i>n</i> = "+FR("<i>PV</i>","<i>RT</i>")+" = "+FR("1.5 × 10<sup>5</sup> × 8.3","8.3 × 10<sup>3</sup> × 300")+" = <b>0.50 mol</b>","<b>(2)</b> モル質量 = 14 ÷ 0.50 = 28 g/mol。分子量は <b>28</b>。","<b>(3)</b> 127 ℃ = 400 K。<i>P</i> は <i>T</i> に比例するので、1.5 × 10<sup>5</sup> × "+FR("400","300")+" = <b>2.0 × 10<sup>5</sup> Pa</b>","<b>(4)</b> 0.50 × 22.4 = <b>11.2 L</b>"],
 vid:{sc:[
  SC("(1) 物質量を求める",[["PV = nRT → n = PV ÷ RT ・ T = 27 + 273 = 300 K","状態方程式をnについて解きます。温度は、絶対温度になおします。27 ℃は300 Kです。"],["n = 1.5×10⁵ × 8.3 ÷ (8.3×10³ × 300) = 0.50 mol","数値を代入して、0.50 molです。"]],"(1) 0.50 mol","(1)の答えは、0.50 molです。",function(ts){var o='';
   o+=BX(24,64,170,44,"P = 1.5×10⁵ Pa",C.bl,ts[0],15)+BX(210,64,170,44,"V = 8.3 L",C.tl,ts[0]+.4,16)+BX(396,64,190,44,"T = 27 + 273 = 300 K",C.or,ts[0]+.8,15)+BX(602,64,176,44,"R = 8.3×10³",C.pu,ts[0]+1.2,15);
   o+=TX(400,150,"温度は 絶対温度 [K] に",ts[0]+1.6,16,C.or);
   o+=NB(400,206,"n = 0.50 mol",ts[1],C.rd,26);return o;}),
  SC("(2) 分子量",[["モル質量 = 質量 ÷ 物質量 = 14 ÷ 0.50 = 28 g/mol","質量を物質量でわると、モル質量が出ます。"],["モル質量 28 g/mol → 分子量 28","モル質量の数値が、分子量です。"]],"(2) 28","(2)の答えは、28です。",function(ts){var o='';
   o+=BX(60,100,140,60,"14 g",C.bl,ts[0],24)+AR(210,130,300,130,ts[0]+.5)+TX(255,116,"÷ 0.50 mol",ts[0]+.5,15,C.or)+BX(310,100,200,60,"28 g/mol",C.tl,ts[0]+1,24);
   o+=NB(650,136,"分子量 28",ts[1],C.rd,24);return o;}),
  SC("(3) 温度を上げたとき",[["体積と物質量が一定 → P ÷ T は一定 ・ T = 127 + 273 = 400 K","体積と物質量が変わらないので、圧力は絶対温度に比例します。127 ℃は400 Kです。"],["P₂ = 1.5×10⁵ × 400 ÷ 300 = 2.0×10⁵ Pa","300 Kから400 Kに、4/3倍になるので、圧力も4/3倍です。"]],"(3) 2.0×10⁵ Pa","(3)の答えは、2.0×10⁵ Paです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1.5,2.0],["300 K","400 K"],60,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10⁵ Pa";},16);
   o+=AR(330,150,400,150,ts[1])+TX(365,136,"× 400/300",ts[1],15,C.or);return o;}),
  SC("(4) 標準状態の体積",[["標準状態: 1 mol = 22.4 L → 0.50 × 22.4 = 11.2 L","標準状態では、1 molが22.4 Lなので、0.50 molは11.2 Lです。"]],"(4) 11.2 L","(4)の答えは、11.2 Lです。",function(ts){var o='';
   o+=BX(80,100,150,60,"0.50 mol",C.bl,ts[0],22)+AR(240,130,340,130,ts[0]+.5)+TX(290,116,"× 22.4",ts[0]+.5,16,C.or)+GV(ts[0]+1,RC(360,86,150,100,C.tl,{op:.6}))+G(ts[0]+1,'<rect x="360" y="86" width="150" height="100" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>')+TX(435,144,"11.2 L",ts[0]+1.6,26);return o;})
 ]}}
];
CHAL["riron:12"]=[
{t:"挑戦1 ヘスの法則とプロパンの生成熱",
 q:"次の熱化学方程式を用いて考える。<br>C(黒鉛) + O<sub>2</sub> = CO<sub>2</sub> + 394 kJ　…①<br>H<sub>2</sub> + 1/2 O<sub>2</sub> = H<sub>2</sub>O(液) + 286 kJ　…②<br>C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> = 3CO<sub>2</sub> + 4H<sub>2</sub>O(液) + 2220 kJ　…③<br>原子量は H = 1、C = 12 とする。",
 sub:["プロパン C<sub>3</sub>H<sub>8</sub> の生成熱を、反応熱の値で答えよ。","プロパンの生成を表す熱化学方程式を書け。","プロパン 22 g を完全燃焼させたときの発熱量は何 kJ か。"],
 hints:["生成熱: 成分元素の単体から 1 mol の化合物ができるときの反応熱。","目的の反応を、①〜③の組合せで表す(① × 3 + ② × 4 − ③)。","C<sub>3</sub>H<sub>8</sub> = 44 g/mol。"],
 ans:"(1) 106 kJ/mol の発熱　(2) 3C(黒鉛) + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + 106 kJ　(3) 1.1 × 10<sup>3</sup> kJ",
 sol:["<b>(1)(2)</b> ① × 3 + ② × 4 − ③ より、3C + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + (3 × 394 + 4 × 286 − 2220) kJ。3 × 394 + 4 × 286 = 1182 + 1144 = 2326。2326 − 2220 = 106。<br><b>3C(黒鉛) + 4H<sub>2</sub> = C<sub>3</sub>H<sub>8</sub> + 106 kJ</b>(生成熱 106 kJ/mol)","<b>(3)</b> 22 ÷ 44 = 0.50 mol。0.50 × 2220 = 1110 ≒ <b>1.1 × 10<sup>3</sup> kJ</b>"],
 vid:{sc:[
  SC("与えられた式",[["① C + O₂ → CO₂ ・ 発熱 394 kJ","炭素の燃焼熱です。"],["② H₂ + 1/2 O₂ → H₂O(液) ・ 発熱 286 kJ","水素の燃焼熱です。"],["③ C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(液) ・ 発熱 2220 kJ","プロパンの燃焼熱です。ここから、生成熱を求めます。"]],"目的: 3C + 4H₂ → C₃H₈","求めるのは、プロパンの生成熱です。",function(ts){var o='';
   o+=BX(40,64,720,40,"① C(黒鉛) + O₂ → CO₂ + 394 kJ",C.bl,ts[0],18)+BX(40,118,720,40,"② H₂ + 1/2 O₂ → H₂O(液) + 286 kJ",C.tl,ts[1],18)+BX(40,172,720,40,"③ C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(液) + 2220 kJ",C.or,ts[2],18);return o;}),
  SC("(1)(2) エネルギー図で考える",[["3C + 4H₂ + 5O₂ → 3CO₂ + 4H₂O: ① × 3 + ② × 4 = 1182 + 1144 = 2326 kJ","①を3倍、②を4倍して足すと、3CO₂と4H₂Oができる反応で、発熱は2326 kJです。"],["C₃H₈ + 5O₂ → 同じ生成物: 2220 kJ","プロパンを経由する道は、③から、2220 kJです。"],["生成熱 = 2326 − 2220 = 106 kJ","差の106 kJが、3Cと4H₂からプロパンができるときの発熱です。"]],"3C + 4H₂ = C₃H₈ + 106 kJ","(1)(2)の答えです。生成熱は、106 kJ/molです。",function(ts){var o='';
   o+=LVL(60,70,200,"3C + 4H₂ + 5O₂",ts[0]);o+=LVL(60,230,200,"3CO₂ + 4H₂O",ts[0]);
   o+=AR(170,76,170,224,ts[0]+.5,C.bl,3.5)+TX(150,150,"2326 kJ",ts[0]+1,17,C.bl,"end");
   o+=LVL(60,108,200,"C₃H₈ + 5O₂",ts[1],C.or);o+=AR(230,114,230,224,ts[1]+.5,C.or,3.5)+TX(250,176,"2220 kJ",ts[1]+1,17,C.or,"start");
   o+=AR(110,76,110,102,ts[2],C.rd,3.5)+TX(100,92,"106 kJ",ts[2]+.4,17,C.rd,"end");
   o+=TX(560,250,"(図は 見やすくした 縮尺)",ts[0],12,"var(--muted)","start");return o;}),
  SC("(3) 22 g の発熱量",[["C₃H₈ 22 g = 22 ÷ 44 = 0.50 mol","プロパンのモル質量は44 g/molなので、22 gは0.50 molです。"],["発熱量 = 0.50 × 2220 = 1110 ≒ 1.1×10³ kJ","1 molで2220 kJなので、0.50 molなら半分の、1110 kJです。"]],"(3) 1.1×10³ kJ","(3)の答えは、約1.1×10³ kJです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1,.5],["1 mol","0.50 mol"],80,ts[0],[C.or,C.rd],function(x){return Math.round(x*2220)+" kJ";},17);
   o+=TX(560,150,"22 g",ts[0]+.6,22,C.rd);return o;})
 ]}}
];
CHAL["riron:13"]=[
{t:"挑戦1 硫酸銅(II)水溶液の電気分解",
 q:"白金電極を用いて、硫酸銅(II) CuSO<sub>4</sub> 水溶液を、2.0 A の電流で 32 分 10 秒間電気分解した。ファラデー定数を 9.65 × 10<sup>4</sup> C/mol、原子量を Cu = 64 とする。気体は標準状態で 22.4 L/mol とする。",
 sub:["流れた電気量と、電子の物質量を求めよ。","陰極に析出する銅の質量は何 g か。","陽極で発生する気体の名称と、その標準状態での体積を求めよ。"],
 hints:["電気量 [C] = 電流 [A] × 時間 [s]。32 分 10 秒 = 1930 秒。","陰極: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu。","陽極: 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>。"],
 ans:"(1) 3.86 × 10<sup>3</sup> C、0.040 mol　(2) 1.28 g　(3) 酸素、224 mL",
 sol:["<b>(1)</b> 32 分 10 秒 = 1930 秒。2.0 × 1930 = 3860 C。電子は 3860 ÷ 9.65 × 10<sup>4</sup> = <b>0.040 mol</b>","<b>(2)</b> Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu より、Cu は 0.040 ÷ 2 = 0.020 mol。0.020 × 64 = <b>1.28 g</b>","<b>(3)</b> 陽極では 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>。<b>酸素</b>が 0.040 ÷ 4 = 0.010 mol 発生。0.010 × 22.4 = 0.224 L = <b>224 mL</b>"],
 vid:{sc:[
  SC("(1) 電気量と電子",[["時間 32 分 10 秒 = 32 × 60 + 10 = 1930 s","まず、時間を秒になおします。1930秒です。"],["Q = 2.0 × 1930 = 3860 C → 電子 = 3860 ÷ 9.65×10⁴ = 0.040 mol","電気量は、電流と時間の積で、3860 C。ファラデー定数でわると、電子は0.040 molです。"]],"(1) 3860 C ・ 0.040 mol","(1)の答えです。",function(ts){var o='',i;
   o+=BX(40,100,150,54,"2.0 A",C.bl,ts[0],22)+TX(215,136,"×",ts[0]+.4,26)+BX(240,100,170,54,"1930 s",C.tl,ts[0]+.6,22)+TX(435,136,"=",ts[0]+1,26)+BX(460,100,180,54,"3860 C",C.or,ts[0]+1.2,22);
   for(i=0;i<8;i++)o+=GM(ts[1]+i*.2,0,0,CI(120+i*40,214,10,C.yl,ts[1]+i*.2,{lab:"e⁻",fs:9,tc:"#222"}),1);
   o+=NB(620,220,"0.040 mol",ts[1]+1.8,C.rd,22);return o;}),
  SC("(2) 陰極",[["陰極: Cu²⁺ + 2e⁻ → Cu","陰極では、銅(Ⅱ)イオンが電子を受け取って、銅が析出します。"],["Cu = 0.040 ÷ 2 = 0.020 mol → 0.020 × 64 = 1.28 g","電子2 molにつき、銅は1 mol。0.020 molで、1.28 gです。"]],"(2) 1.28 g","(2)の答えは、1.28 gです。",function(ts){var o='';
   o+=BARS(180,200,90,214,[.040,.020],["電子","Cu"],3000,ts[0],[C.yl,C.cu],function(x){return x.toFixed(3)+" mol";},17);
   o+=AR(285,150,370,150,ts[0]+.8)+TX(327,136,"÷ 2",ts[0]+.8,16,C.or)+NB(620,150,"1.28 g",ts[1],C.rd,26);return o;}),
  SC("(3) 陽極",[["陽極: 2H₂O → O₂ + 4H⁺ + 4e⁻ → 酸素が発生","陽極では、水が電子を放出して、酸素が発生します。"],["O₂ = 0.040 ÷ 4 = 0.010 mol → 0.010 × 22.4 = 0.224 L = 224 mL","電子4 molにつき、酸素は1 mol。0.010 molで、224 mLです。"]],"(3) 酸素 ・ 224 mL","(3)の答えは、酸素で、224 mLです。",function(ts){var o='';
   o+=BARS(180,200,90,214,[.040,.010],["電子","O₂"],3000,ts[0],[C.yl,C.rd],function(x){return x.toFixed(3)+" mol";},17);
   o+=AR(285,150,370,150,ts[0]+.8)+TX(327,136,"÷ 4",ts[0]+.8,16,C.or)+NB(620,150,"224 mL",ts[1],C.rd,26);return o;})
 ]}}
];
CHAL["riron:18"]=[
{t:"挑戦1 N₂O₄ の解離と平衡定数",
 q:"容積 2.0 L の密閉容器に、四酸化二窒素 N<sub>2</sub>O<sub>4</sub> 1.0 mol を入れて一定温度に保つと、N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub> の平衡に達し、N<sub>2</sub>O<sub>4</sub> の 40 % が解離した。",
 sub:["平衡状態での N<sub>2</sub>O<sub>4</sub> と NO<sub>2</sub> の物質量を、それぞれ求めよ。","この温度での濃度平衡定数 <i>K</i> を、単位つきで求めよ。","同じ温度での 2NO<sub>2</sub> ⇌ N<sub>2</sub>O<sub>4</sub> の平衡定数 <i>K</i>′ を求めよ。"],
 hints:["解離した N<sub>2</sub>O<sub>4</sub> は 1.0 × 0.40 = 0.40 mol。係数の比から NO<sub>2</sub> の増加量が決まる。","濃度 = 物質量 ÷ 容積(2.0 L)。","逆向きの反応では、平衡定数は逆数になる。"],
 ans:"(1) N<sub>2</sub>O<sub>4</sub> 0.60 mol、NO<sub>2</sub> 0.80 mol　(2) 0.53 mol/L　(3) 1.9 L/mol",
 sol:["<b>(1)</b> 解離した N<sub>2</sub>O<sub>4</sub> は 0.40 mol。残りは 1.0 − 0.40 = <b>0.60 mol</b>。NO<sub>2</sub> は 2 × 0.40 = <b>0.80 mol</b>。","<b>(2)</b> [N<sub>2</sub>O<sub>4</sub>] = 0.60 ÷ 2.0 = 0.30、[NO<sub>2</sub>] = 0.80 ÷ 2.0 = 0.40 mol/L。<i>K</i> = "+FR("[NO<sub>2</sub>]<sup>2</sup>","[N<sub>2</sub>O<sub>4</sub>]")+" = "+FR("0.40<sup>2</sup>","0.30")+" ≒ <b>0.53 mol/L</b>","<b>(3)</b> <i>K</i>′ = "+FR("[N<sub>2</sub>O<sub>4</sub>]","[NO<sub>2</sub>]<sup>2</sup>")+" = 1 ÷ <i>K</i> = 1 ÷ 0.533 ≒ <b>1.9 L/mol</b>"],
 vid:{sc:[
  SC("(1) 平衡時の物質量",[["解離した N₂O₄ = 1.0 × 0.40 = 0.40 mol","40 %が解離したので、0.40 molが反応しました。"],["N₂O₄: 1.0 − 0.40 = 0.60 mol ・ NO₂: 2 × 0.40 = 0.80 mol","残りの N₂O₄ は0.60 mol。NO₂ は係数の比から、0.80 molです。"]],"(1) 0.60 mol ・ 0.80 mol","(1)の答えです。",function(ts){var o='',i;
   o+=BARS(120,150,90,214,[1.0,.60],["はじめ N₂O₄","平衡 N₂O₄"],120,ts[0],[C.bl,C.bl],function(x){return x.toFixed(2)+" mol";},16);
   o+=GV(ts[1],RC(420,214-.8*120,90,.8*120,C.rd,{op:.85}))+TX(465,236,"平衡 NO₂",ts[1],14)+TX(465,214-.8*120-8,"0.80 mol",ts[1]+.5,16);
   o+=NB(640,120,"解離 0.40 mol",ts[0]+.6,C.or,16);return o;}),
  SC("(2) 平衡定数 K",[["[N₂O₄] = 0.60 ÷ 2.0 = 0.30 ・ [NO₂] = 0.80 ÷ 2.0 = 0.40 mol/L","容積2.0 Lでわって、モル濃度にします。"],["K = [NO₂]² ÷ [N₂O₄] = 0.40² ÷ 0.30 ≒ 0.53 mol/L","平衡定数は、約0.53 mol/Lです。単位も忘れないようにしましょう。"]],"(2) 0.53 mol/L","(2)の答えは、0.53 mol/Lです。",function(ts){var o='';
   o+=BX(60,70,200,50,"[N₂O₄] = 0.30",C.bl,ts[0],18)+BX(290,70,200,50,"[NO₂] = 0.40",C.rd,ts[0]+.5,18);
   o+=NB(400,190,"K = 0.40² ÷ 0.30 ≒ 0.53 mol/L",ts[1],C.or,22);return o;}),
  SC("(3) 逆向きの反応",[["2NO₂ ⇌ N₂O₄ では K′ = [N₂O₄] ÷ [NO₂]²","分子と分母が、入れかわります。"],["K′ = 1 ÷ K = 0.30 ÷ 0.40² ≒ 1.9 L/mol","もとの K の逆数で、約1.9です。単位も逆になり、L/molです。"]],"(3) 1.9 L/mol","(3)の答えは、1.9 L/molです。",function(ts){var o='';
   o+=BX(60,80,300,50,"N₂O₄ ⇌ 2NO₂   K ≒ 0.53",C.bl,ts[0],18)+AR(400,105,460,105,ts[0]+.6)+TX(430,90,"逆数",ts[0]+.6,15,C.or)+BX(480,80,290,50,"2NO₂ ⇌ N₂O₄   K′ ≒ 1.9",C.rd,ts[1],18);
   o+=NB(400,200,"K′ = 1 ÷ K",ts[1]+.6,C.or,22);return o;})
 ]}}
];
CHAL["riron:19"]=[
{t:"挑戦1 酢酸の電離と緩衝液",
 q:"0.020 mol/L の酢酸水溶液がある。酢酸の電離定数を <i>K</i><sub>a</sub> = 1.8 × 10<sup>−5</sup> mol/L とし、電離度は 1 に比べて十分小さいとする。log<sub>10</sub>2 = 0.30、log<sub>10</sub>3 = 0.48、log<sub>10</sub>1.8 = 0.26 とする。",
 sub:["この水溶液の水素イオン濃度 [H<sup>+</sup>] を求めよ。","酢酸の電離度 α を求めよ。","この水溶液の pH を小数第 1 位まで求めよ。","この水溶液 100 mL に、0.020 mol/L の酢酸ナトリウム水溶液 100 mL を混ぜた。混合水溶液の pH を小数第 1 位まで求めよ。"],
 hints:["[H<sup>+</sup>] = √(<i>c</i><i>K</i><sub>a</sub>)。","α = [H<sup>+</sup>] ÷ <i>c</i>。","6.0 × 10<sup>−4</sup> = 2 × 3 × 10<sup>−4</sup>。","酢酸と酢酸ナトリウムの混合液は緩衝液。等量を混ぜると、濃度の比は 1。"],
 ans:"(1) 6.0 × 10<sup>−4</sup> mol/L　(2) 0.030　(3) 3.2　(4) 4.7",
 sol:["<b>(1)</b> [H<sup>+</sup>] = √(0.020 × 1.8 × 10<sup>−5</sup>) = √(3.6 × 10<sup>−7</sup>) = <b>6.0 × 10<sup>−4</sup> mol/L</b>","<b>(2)</b> α = 6.0 × 10<sup>−4</sup> ÷ 0.020 = <b>0.030</b>","<b>(3)</b> pH = −log(6.0 × 10<sup>−4</sup>) = 4 − log 6 = 4 − (0.30 + 0.48) = 3.22 ≒ <b>3.2</b>","<b>(4)</b> 混ぜると、CH<sub>3</sub>COOH も CH<sub>3</sub>COO<sup>−</sup> も 0.010 mol/L。[H<sup>+</sup>] = <i>K</i><sub>a</sub> × "+FR("[CH<sub>3</sub>COOH]","[CH<sub>3</sub>COO<sup>−</sup>]")+" = <i>K</i><sub>a</sub> = 1.8 × 10<sup>−5</sup>。pH = 5 − 0.26 = 4.74 ≒ <b>4.7</b>"],
 vid:{sc:[
  SC("(1)(2) 水素イオン濃度と電離度",[["[H⁺] = √(cKa) = √(0.020 × 1.8×10⁻⁵) = √(3.6×10⁻⁷)","弱酸の水素イオン濃度は、濃度と電離定数の積の平方根です。"],["= 6.0×10⁻⁴ mol/L → α = 6.0×10⁻⁴ ÷ 0.020 = 0.030","電離度は、水素イオン濃度を、はじめの濃度でわって、0.030です。"]],"(1) 6.0×10⁻⁴ mol/L ・ (2) 0.030","(1)と(2)の答えです。",function(ts){var o='',i;
   for(i=0;i<100;i++){var c=i%10,r=Math.floor(i/10),on=(i==13||i==47||i==82);if(!on)o+=CI(70+c*17,52+r*17,6,C.bl,ts[0]+.1+i*.01);}
   for(i=0;i<3;i++){var j=[13,47,82][i],c2=j%10,r2=Math.floor(j/10);o+=CI(70+c2*17,52+r2*17,8,C.rd,ts[1]+i*.4,{lab:"H⁺",fs:8});}
   o+=TX(145,236,"酢酸 100 分子のうち 3 個が電離",ts[1]+.2,14,C.rd);
   o+=NB(500,100,"[H⁺] = 6.0×10⁻⁴ mol/L",ts[0]+1,C.or,18)+NB(500,170,"α = 0.030 (3 %)",ts[1],C.rd,20);return o;}),
  SC("(3) pH",[["pH = −log(6.0×10⁻⁴) = 4 − log 6","対数の計算をします。"],["log 6 = log 2 + log 3 = 0.30 + 0.48 = 0.78 → pH = 3.22 ≒ 3.2","6は2と3の積なので、logは足し算になります。pHは、約3.2です。"]],"(3) pH 3.2","(3)の答えは、pH 3.2です。",function(ts){var o=PHS(100,130,600,ts[0],3.2,"pH 3.2");o+=NB(400,222,"4 − 0.78 = 3.22",ts[1],C.or,20);return o;}),
  SC("(4) 緩衝液の pH",[["等量を混ぜる → どちらも 0.010 mol/L (比 = 1)","混ぜると体積が2倍になるので、どちらの濃度も、0.010 mol/Lです。比は1になります。"],["[H⁺] = Ka = 1.8×10⁻⁵ → pH = 5 − 0.26 = 4.7","比が1なので、水素イオン濃度は Ka と同じ。pHは、約4.7です。"]],"(4) pH 4.7","(4)の答えは、pH 4.7です。",function(ts){var o='';
   o+=BK(60,70,120,110,.6,C.bl,ts[0],{tg:.1,lab:"CH₃COOH 0.020",fs:13})+TX(205,130,"+",ts[0],28)+BK(230,70,120,110,.6,C.tl,ts[0]+.4,{tg:ts[0]+.2,lab:"CH₃COONa 0.020",fs:13});
   o+=AR(370,125,430,125,ts[0]+1)+BK(450,60,150,130,.7,C.pu,ts[0]+1.4,{tg:ts[0]+1,lab:"各 0.010 mol/L",fs:13});
   o+=NB(700,130,"pH 4.7",ts[1],C.rd,24);return o;})
 ]}}
];
CHAL["riron:21"]=[
{t:"挑戦1 クロム酸銀の溶解度積",
 q:"クロム酸銀 Ag<sub>2</sub>CrO<sub>4</sub> の溶解度積は、<i>K</i><sub>sp</sub> = [Ag<sup>+</sup>]<sup>2</sup>[CrO<sub>4</sub><sup>2−</sup>] = 4.0 × 10<sup>−12</sup> (mol/L)<sup>3</sup> である。",
 sub:["純水中での飽和水溶液の [Ag<sup>+</sup>] を求めよ。","0.010 mol/L のクロム酸カリウム K<sub>2</sub>CrO<sub>4</sub> 水溶液中での飽和水溶液の [Ag<sup>+</sup>] を求めよ。","[Ag<sup>+</sup>] = 1.0 × 10<sup>−4</sup> mol/L、[CrO<sub>4</sub><sup>2−</sup>] = 1.0 × 10<sup>−4</sup> mol/L の水溶液では、Ag<sub>2</sub>CrO<sub>4</sub> は沈殿するか。"],
 hints:["Ag<sub>2</sub>CrO<sub>4</sub> ⇌ 2Ag<sup>+</sup> + CrO<sub>4</sub><sup>2−</sup>。溶けた量を <i>s</i> mol/L とすると、[Ag<sup>+</sup>] = 2<i>s</i>、[CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>。","[CrO<sub>4</sub><sup>2−</sup>] はほぼ 0.010 mol/L とみなせる。","イオン濃度の積と <i>K</i><sub>sp</sub> を比べる。"],
 ans:"(1) 2.0 × 10<sup>−4</sup> mol/L　(2) 2.0 × 10<sup>−5</sup> mol/L　(3) 沈殿しない",
 sol:["<b>(1)</b> (2<i>s</i>)<sup>2</sup> × <i>s</i> = 4<i>s</i><sup>3</sup> = 4.0 × 10<sup>−12</sup> より <i>s</i> = 1.0 × 10<sup>−4</sup> mol/L。[Ag<sup>+</sup>] = 2<i>s</i> = <b>2.0 × 10<sup>−4</sup> mol/L</b>","<b>(2)</b> [CrO<sub>4</sub><sup>2−</sup>] = 0.010。[Ag<sup>+</sup>] = √("+FR("4.0 × 10<sup>−12</sup>","0.010")+") = √(4.0 × 10<sup>−10</sup>) = <b>2.0 × 10<sup>−5</sup> mol/L</b>(共通イオン効果で、(1) の 1/10)","<b>(3)</b> [Ag<sup>+</sup>]<sup>2</sup>[CrO<sub>4</sub><sup>2−</sup>] = (1.0 × 10<sup>−4</sup>)<sup>2</sup> × 1.0 × 10<sup>−4</sup> = 1.0 × 10<sup>−12</sup>。<i>K</i><sub>sp</sub> = 4.0 × 10<sup>−12</sup> より小さいので、<b>沈殿しない</b>。"],
 vid:{sc:[
  SC("溶解平衡と溶解度積",[["Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻","クロム酸銀は、銀イオン2個と、クロム酸イオン1個に分かれます。"],["Ksp = [Ag⁺]²[CrO₄²⁻] ・ 溶けた量 s → [Ag⁺] = 2s ・ [CrO₄²⁻] = s","銀イオンの濃度は、クロム酸イオンの2倍です。係数が指数になります。"]],"Ksp = [Ag⁺]²[CrO₄²⁻]","溶解度積の式です。",function(ts){var o='',i;
   o+=BX(40,90,170,50,"Ag₂CrO₄ (固)",C.gy,ts[0],16)+AR(220,115,300,115,ts[0]+.4);
   for(i=0;i<2;i++)o+=CI(340+i*44,106,16,C.ag,ts[0]+.8+i*.3,{lab:"Ag⁺",fs:11,tc:"#222"});o+=CI(450,106,20,C.or,ts[0]+1.4,{lab:"CrO₄²⁻",fs:9});
   o+=TX(366,160,"2 個",ts[1],15,C.ag)+TX(450,160,"1 個",ts[1]+.3,15,C.or);
   o+=NB(400,220,"[Ag⁺] = 2s ・ [CrO₄²⁻] = s",ts[1]+.6,C.rd,20);return o;}),
  SC("(1) 純水中の飽和水溶液",[["Ksp = (2s)² × s = 4s³ = 4.0×10⁻¹²","式に、2sとsを代入します。"],["s = 1.0×10⁻⁴ → [Ag⁺] = 2s = 2.0×10⁻⁴ mol/L","sは1.0×10⁻⁴。銀イオンは、その2倍の、2.0×10⁻⁴ mol/Lです。"]],"(1) 2.0×10⁻⁴ mol/L","(1)の答えは、2.0×10⁻⁴ mol/Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[1.0,2.0],["CrO₄²⁻ (s)","Ag⁺ (2s)"],50,ts[0],[C.or,C.ag],function(x){return x.toFixed(1)+"×10⁻⁴";},16);
   o+=NB(620,150,"[Ag⁺] = 2.0×10⁻⁴",ts[1],C.rd,20);return o;}),
  SC("(2) K₂CrO₄ 水溶液中",[["[CrO₄²⁻] = 0.010 mol/L (K₂CrO₄ から)","クロム酸カリウムから、クロム酸イオンが、0.010 mol/L存在します。溶けるクロム酸銀から出る分は、無視できます。"],["[Ag⁺] = √(4.0×10⁻¹² ÷ 0.010) = √(4.0×10⁻¹⁰) = 2.0×10⁻⁵ mol/L","純水中の10分の1です。共通イオン効果で、溶けにくくなります。"]],"(2) 2.0×10⁻⁵ mol/L","(2)の答えは、2.0×10⁻⁵ mol/Lです。",function(ts){var o='';
   o+=BARS(200,200,90,214,[20,2.0],["純水中","K₂CrO₄ 中"],6,ts[0],[C.ag,C.rd],function(x){return x.toFixed(1)+"×10⁻⁵";},16);
   o+=NB(620,150,"1/10 に減る",ts[1],C.rd,20);return o;}),
  SC("(3) 沈殿するか",[["[Ag⁺]²[CrO₄²⁻] = (1.0×10⁻⁴)² × 1.0×10⁻⁴ = 1.0×10⁻¹²","イオン濃度の積を計算します。銀イオンは2乗です。"],["1.0×10⁻¹² < Ksp (4.0×10⁻¹²) → 沈殿しない","積が溶解度積より小さいので、沈殿しません。"]],"(3) 沈殿しない","(3)の答えは、沈殿しないです。",function(ts){var o='';
   o+=BARS(210,200,90,214,[1.0,4.0],["積","Ksp"],30,ts[0],[C.bl,C.rd],function(x){return x.toFixed(1)+"×10⁻¹²";},16);
   o+=NB(620,150,"積 < Ksp",ts[1],C.tl,22);return o;})
 ]}}
];
/* ===== 化学基礎 挑戦問題 第3弾(第1・3・4・20回)===== */
function CHP(x,y,w,s,col,t){return BX(x,y,w,42,s,col,t,16);}
/* 第1回 物質の分類 */
CHAL[1]=[
{t:"挑戦1 物質の分類",
 q:"次の(a)〜(f)の物質について答えよ。<br>(a) 空気　(b) ドライアイス　(c) オゾン　(d) 海水　(e) ダイヤモンド　(f) 塩酸",
 sub:["混合物をすべて選べ。","単体をすべて選べ。","化合物をすべて選べ。","(c) のオゾンと互いに同素体である単体の名称を答えよ。"],
 hints:["混合物は、2 種類以上の純物質が混ざったもの。","単体は、1 種類の元素だけからできた純物質。","化合物は、2 種類以上の元素からできた純物質。","同素体: 同じ元素からなる、性質の異なる単体。"],
 ans:"(1) (a), (d), (f)　(2) (c), (e)　(3) (b)　(4) 酸素",
 sol:["<b>(1)</b> 空気(N<sub>2</sub> や O<sub>2</sub> など)、海水(水と塩化ナトリウムなど)、塩酸(塩化水素の水溶液)は混合物。答えは <b>(a), (d), (f)</b>。","<b>(2)</b> オゾン O<sub>3</sub> は酸素、ダイヤモンドは炭素だけからなる。答えは <b>(c), (e)</b>。","<b>(3)</b> ドライアイス CO<sub>2</sub> は炭素と酸素からなる化合物。答えは <b>(b)</b>。","<b>(4)</b> オゾン O<sub>3</sub> と同素体の関係にあるのは、酸素 O<sub>2</sub>。"],
 vid:{sc:[
  SC("(1) 混合物",[["混合物 = 2 種類以上の純物質が混ざったもの","純物質が、何種類混ざっているかで見分けます。"],["空気 (N₂, O₂ など) ・ 海水 (水, NaCl など) ・ 塩酸 (HCl と水)","空気、海水、塩酸は、いずれも混合物です。"]],"(1) (a), (d), (f)","(1)の答えは、空気、海水、塩酸です。",function(ts){var o='',L=["(a) 空気","(b) ドライアイス","(c) オゾン","(d) 海水","(e) ダイヤモンド","(f) 塩酸"],i;
   for(i=0;i<6;i++)o+=CHP(40+(i%3)*250,70+Math.floor(i/3)*70,220,L[i],C.bl,ts[0]+i*.15);
   for(i=0;i<6;i++)if(i==0||i==3||i==5)o+=HLR(37+(i%3)*250,67+Math.floor(i/3)*70,226,48,ts[1]+(i==0?0:i==3?.3:.6),C.rd);return o;}),
  SC("(2) 単体",[["単体 = 1 種類の元素だけからできた純物質","元素が1種類だけの純物質が、単体です。"],["オゾン O₃ (酸素) ・ ダイヤモンド C (炭素)","オゾンは酸素だけ、ダイヤモンドは炭素だけからできています。"]],"(2) (c), (e)","(2)の答えは、オゾンとダイヤモンドです。",function(ts){var o='',L=["(a) 空気","(b) ドライアイス","(c) オゾン","(d) 海水","(e) ダイヤモンド","(f) 塩酸"],i;
   for(i=0;i<6;i++)o+=CHP(40+(i%3)*250,70+Math.floor(i/3)*70,220,L[i],C.bl,ts[0]+i*.1);
   o+=HLR(537,67,226,48,ts[1]);o+=HLR(287,137,226,48,ts[1]+.3);
   o+=TX(400,222,"O₃: O だけ ・ C: C だけ",ts[1]+.5,17,C.or);return o;}),
  SC("(3) 化合物",[["化合物 = 2 種類以上の元素からできた純物質","純物質のうち、単体でないものが化合物です。"],["ドライアイス CO₂ = C + O","ドライアイスは、炭素と酸素の化合物です。"]],"(3) (b)","(3)の答えは、ドライアイスです。",function(ts){var o='';
   o+=CHP(60,90,240,"純物質",C.tl,ts[0])+AR(310,111,380,70,ts[0]+.4)+AR(310,111,380,152,ts[0]+.4);
   o+=CHP(390,50,200,"単体 (c) (e)",C.bl,ts[0]+.6)+CHP(390,132,260,"化合物 (b) ドライアイス",C.or,ts[0]+.9);
   o+=HLR(387,129,266,48,ts[1],C.rd);return o;}),
  SC("(4) 同素体",[["同素体 = 同じ元素の単体で、性質が異なるもの","同じ元素からできていても、原子の結びつきが違うと、別の性質になります。"],["オゾン O₃ の同素体 → 酸素 O₂","酸素とオゾンは、どちらも酸素原子だけからできた、同素体です。"]],"(4) 酸素 (O₂)","(4)の答えは、酸素です。",function(ts){var o='',i;
   for(i=0;i<2;i++)o+=CI(160+i*50,120,22,C.rd,ts[0]+i*.3,{lab:"O",fs:16});o+=TX(185,180,"酸素 O₂",ts[0]+.6,18);
   for(i=0;i<3;i++)o+=CI(500+i*50,120,22,C.rd,ts[1]+i*.3,{lab:"O",fs:16});o+=TX(550,180,"オゾン O₃",ts[1]+.6,18);
   o+=TX(350,125,"⇔ 同素体",ts[1],18,C.or);return o;})
 ]}}
];
/* 第3回 構成元素の確認 */
CHAL[3]=[
{t:"挑戦1 成分元素の検出",
 q:"次の実験(ア)〜(エ)について答えよ。<br>(ア) ある水溶液を白金線につけて炎に入れると、黄色になった。<br>(イ) 別の水溶液を炎に入れると、青緑色になった。<br>(ウ) 別の水溶液に硝酸銀水溶液を加えると、白色沈殿が生じた。<br>(エ) ある有機物を燃焼させて、発生した気体を石灰水に通すと、白く濁った。",
 sub:["(ア)の水溶液に含まれる金属元素を答えよ。","(イ)の水溶液に含まれる金属元素を答えよ。","(ウ)の沈殿の化学式と、水溶液中に含まれていたイオンを答えよ。","(エ)の有機物に含まれていた元素を答えよ。"],
 hints:["炎色反応: Li 赤、Na 黄、K 赤紫、Ca 橙赤、Sr 紅、Ba 黄緑、Cu 青緑。","(ア)と(イ)は、炎色反応の色表から選ぶ。","Ag<sup>+</sup> + Cl<sup>−</sup> → AgCl↓","石灰水を白濁させるのは、二酸化炭素 CO<sub>2</sub>。"],
 ans:"(1) Na　(2) Cu　(3) AgCl、塩化物イオン Cl<sup>−</sup>　(4) 炭素 C",
 sol:["<b>(1)</b> 黄色の炎色反応は <b>ナトリウム Na</b>。","<b>(2)</b> 青緑色の炎色反応は <b>銅 Cu</b>。","<b>(3)</b> Ag<sup>+</sup> + Cl<sup>−</sup> → AgCl。白色沈殿は <b>AgCl</b>、含まれていたのは <b>塩化物イオン Cl<sup>−</sup></b>。","<b>(4)</b> 石灰水が白濁 → CO<sub>2</sub> が発生 → 有機物に <b>炭素 C</b> が含まれる。"],
 vid:{sc:[
  SC("(1)(2) 炎色反応",[["黄色 → Na ・ 青緑色 → Cu","炎の色から、元素がわかります。黄色はナトリウム、青緑色は銅です。"],["Li 赤 ・ Na 黄 ・ K 赤紫 ・ Ca 橙赤 ・ Sr 紅 ・ Ba 黄緑 ・ Cu 青緑","ほかの元素の色も、あわせて覚えておきましょう。"]],"(1) Na ・ (2) Cu","(1)と(2)の答えは、ナトリウムと銅です。",function(ts){var o='',E=["Li","Na","K","Ca","Sr","Ba","Cu"],K=["赤","黄","赤紫","橙赤","紅","黄緑","青緑"],F=["#e53935","#fdd835","#b05cc8","#ff7043","#c2185b","#9ccc65","#26a69a"],i;
   for(i=0;i<7;i++){var x=70+i*110;o+=CI(x,120,28,F[i],ts[1]+i*.25,{sw:1.5});o+=TX(x,178,E[i],ts[1]+i*.25,20);o+=TX(x,200,K[i],ts[1]+i*.25,15);}
   o+=HLR(70+110-36,120-36,72,72,ts[0],C.rd)+HLR(70+660-36,120-36,72,72,ts[0]+.5,C.rd);return o;}),
  SC("(3) 塩化物イオンの検出",[["Ag⁺ + Cl⁻ → AgCl ↓ (白色沈殿)","銀イオンと塩化物イオンが結びついて、塩化銀の白色沈殿ができます。"],["硝酸銀水溶液で白色沈殿 → Cl⁻ を含む","白色沈殿ができたので、もとの水溶液には、塩化物イオンが含まれていました。"]],"(3) AgCl ・ Cl⁻","(3)の答えは、AgClと、塩化物イオンです。",function(ts){var o='';
   o+=CI(140,120,26,C.ag,ts[0],{lab:"Ag⁺",fs:15,tc:"#222"})+TX(200,128,"+",ts[0]+.2,26)+CI(260,120,26,C.tl,ts[0]+.3,{lab:"Cl⁻",fs:15})+AR(310,120,390,120,ts[0]+.6)+CHP(400,99,150,"AgCl ↓ 白色",C.gy,ts[0]+.9);
   o+=NB(400,200,"白色沈殿 → Cl⁻ を含む",ts[1],C.rd,20);return o;}),
  SC("(4) 炭素の検出",[["有機物 + O₂ → CO₂ + H₂O ・ CO₂ + Ca(OH)₂ → CaCO₃ ↓ + H₂O","燃焼で二酸化炭素ができ、石灰水に通すと、炭酸カルシウムの白色沈殿ができます。"],["石灰水が白濁 → CO₂ → 炭素 C を含む","二酸化炭素ができたので、有機物には炭素が含まれていました。"]],"(4) 炭素 C","(4)の答えは、炭素です。",function(ts){var o='';
   o+=CHP(30,100,150,"有機物",C.or,ts[0])+AR(190,121,240,121,ts[0]+.4)+CHP(250,100,130,"CO₂",C.bl,ts[0]+.7)+AR(390,121,440,121,ts[0]+1)+CHP(450,100,200,"石灰水 白濁",C.gy,ts[0]+1.3);
   o+=NB(400,200,"炭素 C を含む",ts[1],C.rd,22);return o;})
 ]}}
];
/* 第4回 状態変化 */
CHAL[4]=[
{t:"挑戦1 加熱曲線",
 q:"1.0 × 10<sup>5</sup> Pa のもとで、氷 (−20 ℃) に一定の割合で熱を加えていくと、温度が下の図のように変化した。(図: 固体 → 温度上昇 → 0 ℃で平ら → 温度上昇 → 100 ℃で平ら → 温度上昇)",
 sub:["氷の融点は何 ℃ か。","0 ℃ のところで、熱を加え続けているのに温度が上がらないのはなぜか。","水の沸点は何 ℃ か。","ドライアイスが固体から直接気体になる変化を何というか。"],
 hints:["温度が一定になる平らな部分が、状態変化の起こっているところ。","加えた熱は、何に使われているか。","沸騰中も温度は一定。","固体 → 気体の変化。"],
 ans:"(1) 0 ℃　(2) 加えた熱が、粒子間の引力を断ち切る(固体から液体に変える)のに使われるため　(3) 100 ℃　(4) 昇華",
 sol:["<b>(1)</b> 最初の平らな部分が融解。融点は <b>0 ℃</b>。","<b>(2)</b> 融解している間は、加えた熱が粒子の配列をくずす(粒子間の引力を断ち切る)のに使われ、温度の上昇には使われない。","<b>(3)</b> 2 番目の平らな部分が沸騰。沸点は <b>100 ℃</b>。","<b>(4)</b> 固体から直接気体になる変化は<b>昇華</b>。"],
 vid:{sc:[
  SC("(1) 融点",[["氷 (−20 ℃) を加熱 → 温度が上がる","熱を加えると、まず、氷の温度が上がります。"],["0 ℃ で平ら = 融解中 → 融点 0 ℃","温度が変わらない平らな部分で、氷がとけています。"]],"(1) 0 ℃","(1)の答えは、0 ℃です。",function(ts){var o='';o+=HCV(ts);o+=HLR(172,150,136,24,ts[1],C.rd)+TX(240,196,"固体 + 液体",ts[1],15,C.rd);return o;}),
  SC("(2) 温度が上がらない理由",[["融解中: 加えた熱 → 粒子間の引力を断ち切る","加えた熱は、粒子を固体の配列からはなすために使われます。"],["温度の上昇には使われない → 温度は一定","粒子の運動の激しさ、つまり温度は変わりません。"]],"(2) 状態変化に熱が使われる","(2)の答えです。熱が、状態変化に使われるためです。",function(ts){var o='',i,j;
   for(i=0;i<4;i++)for(j=0;j<3;j++)o+=CI(110+i*40,90+j*40,13,C.bl,ts[0]+.1*(i+j));
   o+=AR(290,130,380,130,ts[0]+.6)+TX(335,115,"熱",ts[0]+.6,18,C.or);
   for(i=0;i<6;i++)o+=CI(430+(i%3)*55+((i*37)%11),90+Math.floor(i/3)*60+((i*53)%13),13,C.bl,ts[1]+i*.1);
   o+=TX(180,222,"固体: 規則的",ts[0]+.8,16)+TX(520,222,"液体: 配列がくずれる",ts[1]+.6,16);return o;}),
  SC("(3) 沸点",[["2 番目の平らな部分 = 沸騰中","液体が気体に変わっているところで、温度は一定です。"],["沸点 = 100 ℃","1.0×10⁵ Paでの水の沸点は、100 ℃です。"]],"(3) 100 ℃","(3)の答えは、100 ℃です。",function(ts){var o='';o+=HCV(ts);o+=HLR(472,76,176,24,ts[1],C.rd)+TX(560,60,"液体 + 気体",ts[1],15,C.rd);return o;}),
  SC("(4) 昇華",[["固体 → 液体 (融解) → 気体 (蒸発) ・ 固体 → 気体 (昇華)","ふつうは液体を経ますが、ドライアイスは液体にならず、直接気体になります。"]],"(4) 昇華","(4)の答えは、昇華です。",function(ts){var o='';
   o+=CHP(60,70,140,"固体",C.bl,ts[0])+CHP(330,70,140,"液体",C.tl,ts[0]+.3)+CHP(600,70,140,"気体",C.rd,ts[0]+.6);
   o+=AR(205,91,325,91,ts[0]+.9)+TX(265,78,"融解",ts[0]+.9,14,C.or)+AR(475,91,595,91,ts[0]+1.1)+TX(535,78,"蒸発",ts[0]+1.1,14,C.or);
   o+=LN(130,116,130,170,ts[0]+1.4,C.rd,3.5)+LN(130,170,670,170,ts[0]+1.4,C.rd,3.5)+AR(670,170,670,118,ts[0]+1.6,C.rd,3.5)+TX(400,162,"昇華",ts[0]+1.6,20,C.rd);return o;})
 ]}}
];
function HCV(ts){var o='',t0=ts[0];
 o+=LN(90,215,720,215,t0,"var(--ink)",2)+LN(90,40,90,215,t0,"var(--ink)",2);
 o+=TX(84,164,"0",t0,13,"var(--ink)","end")+TX(84,89,"100",t0,13,"var(--ink)","end")+TX(40,60,"温度 [℃]",t0,13)+TX(660,236,"加えた熱",t0,13);
 o+=LN(90,175,180,160,t0+.2,C.bl,4)+LN(180,160,300,160,t0+.5,C.rd,4)+LN(300,160,480,85,t0+.8,C.tl,4)+LN(480,85,640,85,t0+1.1,C.rd,4)+LN(640,85,700,55,t0+1.4,C.or,4);
 o+=TX(135,190,"固体",t0+.2,14)+TX(390,148,"液体",t0+.8,14)+TX(680,100,"気体",t0+1.4,14);return o;}
/* 第20回 合金と高分子 */
CHAL[20]=[
{t:"挑戦1 合金と高分子",
 q:"合金と高分子化合物について答えよ。原子量は H = 1、C = 12 とする。",
 sub:["青銅の主成分となる 2 種類の金属元素を答えよ。","ジュラルミンの主成分となる金属元素を答えよ。","平均分子量 2.8 × 10<sup>4</sup> のポリエチレン (−CH<sub>2</sub>−CH<sub>2</sub>−)<sub><i>n</i></sub> の重合度 <i>n</i> を求めよ。","エチレン CH<sub>2</sub>=CH<sub>2</sub> 1.4 kg を付加重合して、すべてポリエチレンにした。生じるポリエチレンは何 kg か。"],
 hints:["青銅: 銅とスズ。ジュラルミン: アルミニウムに銅、マグネシウム。","繰り返し単位 CH<sub>2</sub>CH<sub>2</sub> の式量は 28。","分子量 = 繰り返し単位の式量 × <i>n</i>。","付加重合では、モノマーがそのままつながり、質量は変わらない。"],
 ans:"(1) Cu と Sn　(2) Al　(3) 1000　(4) 1.4 kg",
 sol:["<b>(1)</b> 青銅は銅 Cu とスズ Sn の合金。","<b>(2)</b> ジュラルミンは <b>アルミニウム Al</b> に Cu、Mg などを加えた軽くて強い合金。","<b>(3)</b> 繰り返し単位 CH<sub>2</sub>CH<sub>2</sub> = 12 × 2 + 1 × 4 = 28。<i>n</i> = 2.8 × 10<sup>4</sup> ÷ 28 = <b>1000</b>","<b>(4)</b> 付加重合では、原子が増減しないので、質量は変わらない。答えは <b>1.4 kg</b>。"],
 vid:{sc:[
  SC("(1)(2) 合金の成分",[["青銅 = Cu + Sn ・ ステンレス鋼 = Fe + Cr + Ni ・ ジュラルミン = Al + Cu + Mg","代表的な合金の成分を整理します。"],["青銅 → Cu と Sn ・ ジュラルミン → Al が主成分","青銅は、銅とスズ。ジュラルミンは、アルミニウムが主成分です。"]],"(1) Cu と Sn ・ (2) Al","(1)と(2)の答えです。",function(ts){var o='';
   o+=CHP(40,64,200,"青銅",C.or,ts[0])+TX(380,91,"Cu + Sn",ts[0]+.3,22,C.or);
   o+=CHP(40,124,200,"ステンレス鋼",C.gy,ts[0]+.6)+TX(380,151,"Fe + Cr + Ni",ts[0]+.9,22);
   o+=CHP(40,184,200,"ジュラルミン",C.bl,ts[0]+1.2)+TX(380,211,"Al + Cu + Mg",ts[0]+1.5,22,C.bl);
   o+=HLR(262,64,260,42,ts[1],C.rd)+HLR(262,184,260,42,ts[1]+.4,C.rd);return o;}),
  SC("(3) 重合度",[["繰り返し単位 CH₂CH₂ = 12×2 + 1×4 = 28","炭素2個と水素4個で、式量は28です。"],["n = 2.8×10⁴ ÷ 28 = 1000","分子量を、繰り返し単位の式量でわると、重合度が出ます。"]],"(3) n = 1000","(3)の答えは、1000です。",function(ts){var o='',i;
   for(i=0;i<5;i++)o+=BX(60+i*100,90,84,44,"CH₂CH₂",C.bl,ts[0]+i*.15,14);o+=TX(560,118,"× n",ts[0]+.8,20,C.or);
   o+=TX(400,176,"28 × n = 2.8×10⁴",ts[0]+1,22);o+=NB(400,222,"n = 1000",ts[1],C.rd,24);return o;}),
  SC("(4) 付加重合と質量",[["付加重合: 原子の出入りがない → 質量は変わらない","エチレンが、そのままつながるだけなので、質量は変わりません。"],["エチレン 1.4 kg → ポリエチレン 1.4 kg","生じるポリエチレンも、1.4 kgです。"]],"(4) 1.4 kg","(4)の答えは、1.4 kgです。",function(ts){var o='';
   o+=BARS(200,260,90,214,[1.4,1.4],["エチレン","ポリエチレン"],80,ts[0],[C.bl,C.tl],function(x){return x.toFixed(1)+" kg";},16);
   o+=TX(400,150,"=",ts[1],30,C.rd);return o;})
 ]}}
];

})();
/*CHVID4END*/
























































/* ========== 第20回 身近な化学(合金と高分子) ========== */
var CN19={C:"#9AA0A6",O:"#F0875A",H:"#F4F4F0"};
function at19(x,y,lab,t,r,col){r=r||10;col=col||CN19[lab]||"#fff";return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" style="font:700 '+Math.round(r*1.1)+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}
function bd19(x1,y1,x2,y2,t,dbl,col){var a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*3,ny=Math.cos(a)*3,s='stroke:'+(col||"var(--ink)")+';stroke-width:2';return G(t,dbl?'<path d="M'+(x1+nx)+' '+(y1+ny)+' L'+(x2+nx)+' '+(y2+ny)+' M'+(x1-nx)+' '+(y1-ny)+' L'+(x2-nx)+' '+(y2-ny)+'" style="'+s+'"/>':'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="'+s+'"/>');}
function coin19(cx,cy,r,col,txt,t,hole){return G(t,'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:2.4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-6)+'" style="fill:none;stroke:var(--ink);stroke-width:1;opacity:.35"/>'+(hole?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.2)+'" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>':''))+tc12(cx,cy+(hole?r*.62:7),txt,t+.2,hole?15:22,INK13);}
/* ===== 構造式の部品: 結合の長さはどれも 28(H−O と同じ)に統一。結合線は原子の下に敷き、C や O の文字に重ならない ===== */
var RA19={C:10,O:10,H:8};
function ln19(x1,y1,x2,y2,dbl,t1,t2){var dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy),ux=dx/l,uy=dy/l,px=-uy*3,py=ux*3;t1=t1||0;t2=t2||0;
  function m(ox,oy){return 'M'+(x1+ux*t1+ox).toFixed(1)+' '+(y1+uy*t1+oy).toFixed(1)+' L'+(x2-ux*t2+ox).toFixed(1)+' '+(y2-uy*t2+oy).toFixed(1)+' ';}
  return '<path d="'+(dbl?m(px,py)+m(-px,-py):m(0,0))+'" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round"/>';}
function A1_(x,y,lab,r){r=r||RA19[lab];var c=lab==="C"?"#9AA0A6":lab==="O"?"#F0875A":"#F4F4F0";
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+c+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" style="font:700 '+Math.round(r*1.1)+'px var(--sans);fill:var(--ink)">'+lab+'</text>';}
/* テレフタル酸の中心部(C_L=xc, C_R=xc+112, 環の中心=xc+56)。L,R: 両端の −OH をつけるか */
function acid19(xc,L,R){var b="",a="",k,cx=xc+56,P=[];
  for(k=0;k<6;k++)P.push([cx+28*Math.cos(k*Math.PI/3),28*Math.sin(k*Math.PI/3)]);
  b+=ln19(xc,0,P[3][0],0)+ln19(P[0][0],0,xc+112,0)+ln19(xc,0,xc,-28,true)+ln19(xc+112,0,xc+112,-28,true);
  for(k=0;k<6;k++){var p=P[k],q=P[(k+1)%6];b+=ln19(p[0],p[1],q[0],q[1]);
    if(k%2===0){var mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=cx-mx,dy=0-my,dl=Math.sqrt(dx*dx+dy*dy),ox=dx/dl*5.5,oy=dy/dl*5.5;b+=ln19(p[0]+ox+(q[0]-p[0])*.2,p[1]+oy+(q[1]-p[1])*.2,q[0]+ox-(q[0]-p[0])*.2,q[1]+oy-(q[1]-p[1])*.2);}}
  [1,2,4,5].forEach(function(k){var p=P[k],u=[Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3)];b+=ln19(p[0],p[1],p[0]+u[0]*28,p[1]+u[1]*28);a+=A1_(+(p[0]+u[0]*28).toFixed(1),+(p[1]+u[1]*28).toFixed(1),"H");});
  P.forEach(function(p){a+=A1_(+p[0].toFixed(1),+p[1].toFixed(1),"C",9);});
  a+=A1_(xc,0,"C")+A1_(xc,-28,"O")+A1_(xc+112,0,"C")+A1_(xc+112,-28,"O");
  var o=b+a;if(L)o=ohL19(xc-28,xc)+o;if(R)o=o+ohR19(xc+140,xc+112);return o;}
/* 右の −OH(O の位置 xo、つなぐ C は xc)/ 左の −OH */
function ohR19(xo,xc){return ln19(xc,0,xo,0,false,10,0)+ln19(xo,0,xo+28,0)+A1_(xo,0,"O")+A1_(xo+28,0,"H");}
function ohL19(xo,xc){return ln19(xc,0,xo,0,false,10,0)+ln19(xo,0,xo-28,0)+A1_(xo,0,"O")+A1_(xo-28,0,"H");}
/* エチレングリコールの中心部(O_L=xo, C=xo+28,xo+56, O_R=xo+84)。hl: 左端の H,hr: 右端の H */
function glyc19(xo,hl,hr){var b=ln19(xo,0,xo+28,0)+ln19(xo+28,0,xo+56,0)+ln19(xo+56,0,xo+84,0),a="";
  [xo+28,xo+56].forEach(function(x){b+=ln19(x,0,x,-28)+ln19(x,0,x,28);a+=A1_(x,-28,"H")+A1_(x,28,"H");});
  if(hl){b+=ln19(xo,0,xo-28,0);a+=A1_(xo-28,0,"H");}if(hr){b+=ln19(xo+84,0,xo+112,0);a+=A1_(xo+112,0,"H");}
  a+=A1_(xo,0,"O")+A1_(xo+28,0,"C")+A1_(xo+56,0,"C")+A1_(xo+84,0,"O");return b+a;}
/* 部品どうしのつなぎ目(原子の縁から縁まで) */
function jn19(x1,x2){return ln19(x1,0,x2,0,false,10,10);}
function zm19(ts,s0,s1,inner,dur){return '<g class="zm" style="--d:'+ts+'s;--s0:'+s0+';--s1:'+s1+';--dur:'+(dur||1.6)+'s">'+inner+'</g>';}
function mv19(ts,dx,dur,inner){return '<g class="tr1" style="--mx:'+(-dx)+'px;--my:0px;--dur:'+dur+'s;--d:'+ts+'s">'+inner+'</g>';}
function ov19(x1,x2,t,t2){return G(t,ko(t2,'<rect x="'+x1+'" y="-24" width="'+(x2-x1)+'" height="48" rx="24" style="fill:none;stroke:'+RD13+';stroke-width:2.4;stroke-dasharray:5 4"/>'));}
function wat19(x,t,lab){return G(t,'<g class="tr1" style="--mx:34px;--my:-62px;--dur:3s;--d:'+t+'s">'+ko(t+4.5,'<circle cx="'+x+'" cy="0" r="15" style="fill:#CFE8F7;stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="4" text-anchor="middle" style="font:700 12px var(--sans)">H₂O</text>')+'</g>');}
var L20=[
{d:6,caps:[[0,"第20回は、身近な化学です。合金と、PET などの高分子を、見ていきましょう。"]],svg:title1("合金・高分子・PET")},
/* 1 合金とは */
{d:58,caps:[[0,"金属に、ほかの金属や炭素などの元素を混ぜて、溶かし合わせたものを、合金といいます。"],[12,"合金にすると、もとの金属にはない性質を、持たせることができます。たとえば、硬くなる、さびにくくなる、融点が変わる、などです。"],[30,"身近な合金は、硬貨です。5円玉は、銅と亜鉛の合金で、黄銅といいます。"],[42,"10円玉は、銅にスズなどを混ぜた、青銅。100円玉は、銅とニッケルの合金で、白銅です。"]],
 svg:function(){var o="";
  o+=chip17(60,46,110,46,"銅 Cu",.6,CU16,17)+tc12(200,76,"+",1,26,INK13)+chip17(228,46,110,46,"亜鉛 Zn",1.2,ZN17,17)+a10(350,69,438,69,2,OR13,3)+tc12(394,56,"溶かし合わせる",2.2,12.5,OR13)+chip17(450,46,150,46,"黄銅(合金)",3,"#D9B44A",17);
  o+=pill13(110,118,150,"硬くなる",12,14,RD13)+pill13(325,118,150,"さびにくくなる",16,14,BL13)+pill13(540,118,150,"融点が変わる",20,14,OR13);
  o+=coin19(160,212,48,"#E3C25A","5",30,true)+tc12(160,282,"5円玉",30.2,15,INK13)+tc12(160,302,"黄銅 Cu + Zn",30.4,13,"var(--muted)");
  o+=coin19(400,212,48,"#B5651D","10",42,false)+tc12(400,282,"10円玉",42.2,15,INK13)+tc12(400,302,"青銅 Cu + Sn など",42.4,13,"var(--muted)");
  o+=coin19(640,212,48,"#D3D8DD","100",46,false)+tc12(640,282,"100円玉",46.2,15,INK13)+tc12(640,302,"白銅 Cu + Ni",46.4,13,"var(--muted)");
  return o;}},
/* 2 主な合金 */
{d:78,caps:[[0,"身のまわりで、使われている合金を、見ていきます。"],[6,"ステンレス鋼は、鉄に、クロムやニッケルを混ぜた合金で、さびにくく、食器や流し台に使われます。"],[18,"ジュラルミンは、アルミニウムに、銅やマグネシウムを混ぜた合金で、軽くて強いので、航空機に使われます。"],[30,"黄銅は、銅と亜鉛の合金で、加工しやすく、金管楽器に使われます。青銅は、銅とスズの合金で、硬く、銅像などに使われます。"],[46,"白銅は、銅とニッケルの合金で、銀色をしています。はんだは、スズなどの合金で、融点が低く、金属の接合に使われます。"],[62,"形状記憶合金は、ニッケルとチタンの合金、水素吸蔵合金は、水素を出し入れできる合金です。"]],
 svg:function(){var A=[["ステンレス鋼","Fe + Cr + Ni","さびにくい(食器・流し台)","#8E9AA6",6],["ジュラルミン","Al + Cu + Mg","軽くて強い(航空機)","#B7C4D1",18],["黄銅(真鍮)","Cu + Zn","加工しやすい(金管楽器)","#D9B44A",30],["青銅","Cu + Sn","硬い(銅像・10円玉)","#B5651D",36],["白銅","Cu + Ni","銀色(100円玉)","#C8CDD2",46],["はんだ","Sn + Pb など","融点が低い(接合)","#9AA7B5",52],["形状記憶合金","Ni + Ti","熱で形が復元(メガネ枠)","#7FB3A5",62],["水素吸蔵合金","La + Ni など","H₂ を出し入れ(電池)","#8A6FD0",67]],o="";
  A.forEach(function(a,i){var x=i%2?410:20,y=44+Math.floor(i/2)*68,t=a[4];o+=G(t,'<rect x="'+x+'" y="'+y+'" width="370" height="60" rx="10" class="card"/><rect x="'+x+'" y="'+y+'" width="12" height="60" rx="5" style="fill:'+a[3]+';stroke:var(--ink);stroke-width:1.2"/>')+tc12(x+26,y+26,a[0],t+.2,16,INK13,"start")+tc12(x+26,y+48,a[1],t+.3,13,"var(--muted)","start")+tc12(x+150,y+37,a[2],t+.5,13,INK13,"start");});
  return o;}},
/* 3 性質のしくみ */
{d:60,caps:[[0,"合金で、性質が変わるしくみを、3つの例で見ましょう。"],[6,"ステンレス鋼は、鉄にクロムを混ぜた合金です。表面に、クロムの酸化被膜ができて、内部を守るので、さびにくくなります。第17回の、不動態と同じ考え方です。"],[26,"はんだは、スズと鉛などの合金で、純粋なスズや鉛より、融点が低くなります。そのため、低い温度で融けて、金属の接合に使えます。"],[44,"形状記憶合金は、ニッケルとチタンの合金で、曲げても、加熱すると、もとの形にもどります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="20" y="44" width="240" height="262" rx="12" class="card"/><rect x="275" y="44" width="250" height="262" rx="12" class="card"/><rect x="540" y="44" width="240" height="262" rx="12" class="card"/>');
  o+=tc12(140,70,"ステンレス鋼",6,16,INK13)+G(8,'<rect x="50" y="130" width="180" height="90" rx="4" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.8"/>')+G(14,'<rect x="50" y="130" width="180" height="9" style="fill:#4FB6A0"/>')+tc12(140,120,"Cr の酸化被膜",14.2,14,"#2E8F7B")+tc12(140,180,"Fe + Cr + Ni",8.4,15,"#fff")+tc12(140,254,"酸化被膜が内部を守る",20,13.5,INK13)+tc12(140,278,"= 不動態のはたらき",20.4,13.5,INK13);
  var H=function(v){return v*.42;};
  o+=tc12(400,70,"はんだ",26,16,INK13)+G(28,'<rect x="305" y="'+(270-H(232))+'" width="46" height="'+H(232)+'" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><rect x="379" y="'+(270-H(327))+'" width="46" height="'+H(327)+'" style="fill:#7B828A;stroke:var(--ink);stroke-width:1.4"/>')+G(36,'<rect x="453" y="'+(270-H(183))+'" width="46" height="'+H(183)+'" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(328,288,"Sn",28.2,14,INK13)+tc12(402,288,"Pb",28.4,14,INK13)+tc12(476,288,"はんだ",36.2,13,INK13)+tc12(328,262-H(232),"232℃",28.6,12.5,INK13)+tc12(402,262-H(327),"327℃",28.8,12.5,INK13)+tc12(476,262-H(183),"約183℃",36.4,12.5,OR13)+G(38,'<path d="M502 140 v40" style="stroke:'+OR13+';stroke-width:0"/>')+tc12(400,102,"混ぜると融点が下がる",40,13.5,OR13);
  o+=tc12(660,70,"形状記憶合金",44,16,INK13)+ko(52,G(46,'<path d="M590 250 C600 170 620 150 640 190 C655 220 675 140 730 130" style="fill:none;stroke:#7FB3A5;stroke-width:8;stroke-linecap:round"/>'))+G(52,'<path d="M590 220 L730 150" style="fill:none;stroke:#7FB3A5;stroke-width:8;stroke-linecap:round"/>')+tc12(660,288,"曲げる → 加熱 → もとの形",46,13,INK13)+G(50,'<path d="M660 262 C640 245 650 232 660 238 C670 232 680 245 660 262 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(618,110,"曲げた形",46.2,12.5,"var(--muted)")+G(52,tc12(690,122,"加熱でもとの形",52.2,12.5,OR13));
  return o;}},
/* 4 高分子とは */
{d:66,caps:[[0,"次は、高分子です。分子量が、約1万以上の、非常に大きな分子を、高分子化合物といいます。"],[12,"小さな分子が、たくさん、つながってできます。もとになる小さな分子を単量体、できた高分子を重合体といいます。"],[28,"単量体をつなげて、高分子にする反応を、重合といいます。つながった数 n を、重合度といいます。"],[42,"高分子の分子量は、繰り返し単位の式量 × n で求められます。"],[52,"ポリエチレンや PET のような、人工的につくった高分子を、合成高分子、デンプンやタンパク質のように、自然界にあるものを、天然高分子といいます。"]],
 svg:function(){var o="",i,X=function(i){return 70+i*84;};
  for(i=0;i<9;i++)o+=G(2+i*.4,'<g class="mv" style="--mx:0px;--my:'+(i%2?5:-5)+'px;--dur:2.4s;--d:'+(2+i*.3)+'s"><rect x="'+(X(i)-17)+'" y="96" width="34" height="34" rx="8" style="fill:'+["#E8793B","#3F7FD0","#3FA57A"][i%3]+';stroke:var(--ink);stroke-width:1.6"/></g>');
  o+=tc12(400,70,"単量体(モノマー) × n 個",8,15,INK13)+G(12,'<path d="M60 150 H740" style="stroke:var(--line);stroke-width:1.4;stroke-dasharray:4 3"/>');
  o+=G(28,a10(400,150,400,172,28,OR13,3))+tc12(480,168,"重合",28.2,15,OR13);
  for(i=0;i<9;i++)o+=G(30+i*.3,'<rect x="'+(X(i)-17)+'" y="186" width="34" height="34" rx="8" style="fill:'+["#E8793B","#3F7FD0","#3FA57A"][i%3]+';stroke:var(--ink);stroke-width:1.6"/>')+(i<8?G(32+i*.3,'<path d="M'+(X(i)+17)+' 203 H'+(X(i+1)-17)+'" style="stroke:var(--ink);stroke-width:4"/>'):"");
  o+=tc12(400,246,"重合体(ポリマー) ・ 重合度 n",34,15,INK13)+G(42,'<rect x="150" y="262" width="500" height="36" rx="18" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,286,"分子量 = 繰り返し単位の式量 × n",42.2,17,OR13);
  o+=G(52,tc12(180,324,"合成高分子: ポリエチレン・PET など",52,13,INK13)+tc12(600,324,"天然高分子: デンプン・タンパク質など",54,13,INK13));
  return o;}},
/* 5 付加重合(ポリエチレン) */
{d:70,caps:[[0,"エチレン CH₂=CH₂ のように、二重結合をもつ分子が、二重結合を開いて、次々とつながる重合を、付加重合といいます。"],[16,"エチレンが n 個つながると、ポリエチレンになります。"],[28,"炭素どうしが、一重結合で、鎖のようにつながり、各 C に、H が2個ずつ、ついています。"],[42,"式で書くと、n CH₂=CH₂ → (−CH₂−CH₂−)n。かっこの中が、繰り返し単位です。"],[56,"繰り返し単位の式量は 28 なので、分子量は 28n です。"]],
 svg:function(){var o="",i,k;
  [150,400,650].forEach(function(cx,j){var y=76,t=2+j*.8;o+=bd19(cx-22,y,cx+22,y,t,true);[[cx-22,y,-14,-22],[cx-22,y,-14,22],[cx+22,y,14,-22],[cx+22,y,14,22]].forEach(function(h){o+=bd19(h[0],h[1],h[0]+h[2],h[1]+h[3],t)+at19(h[0]+h[2],h[1]+h[3],"H",t,8);});o+=at19(cx-22,y,"C",t,11)+at19(cx+22,y,"C",t,11);});
  o+=tc12(400,128,"エチレン CH₂=CH₂ (n 個)",4,14,INK13);
  o+=G(16,a10(400,140,400,162,16,OR13,3))+tc12(500,158,"付加重合",16.2,15,OR13)+tc12(300,158,"二重結合が開く",16.4,13,"var(--muted)");
  for(i=0;i<8;i++){var x=150+i*70,t=18+i*.4;if(i<7)o+=bd19(x,214,x+70,214,t);o+=bd19(x,214,x,188,t)+at19(x,188,"H",t,8)+bd19(x,214,x,240,t)+at19(x,240,"H",t,8);}
  for(i=0;i<8;i++)o+=at19(150+i*70,214,"C",18+i*.4,11);
  o+=G(28,'<path d="M104 176 Q92 214 104 252" style="fill:none;stroke:var(--ink);stroke-width:3"/><path d="M696 176 Q708 214 696 252" style="fill:none;stroke:var(--ink);stroke-width:3"/>')+tc12(724,264,"n",28.2,18,OR13)+G(18,'<path d="M60 214 H100 M700 214 H740" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:3 3"/>');
  o+=G(42,'<rect x="100" y="272" width="600" height="38" rx="19" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,298,"n CH₂=CH₂ → (−CH₂−CH₂−)ₙ ・ 分子量 28n",42.2,17,OR13);
  return o;}},
/* 6 付加重合の例 */
{d:50,caps:[[0,"エチレンの H が、ほかの原子や原子団 X に置きかわった、CH₂=CHX も、同じように、付加重合します。"],[12,"X が H なら、ポリエチレン。レジ袋や容器に使われます。X が CH₃ なら、ポリプロピレンで、食品容器などに使われます。"],[28,"X が Cl なら、ポリ塩化ビニルで、水道管などに、X が C₆H₅ なら、ポリスチレンで、発泡スチロールに使われます。"]],
 svg:function(){var R=[["H","ポリエチレン(PE)","袋・容器",12,"#3FA57A"],["CH₃","ポリプロピレン(PP)","食品容器",20,"#3F7FD0"],["Cl","ポリ塩化ビニル(PVC)","水道管",30,"#E8793B"],["C₆H₅","ポリスチレン(PS)","発泡スチロール",36,"#8A6FD0"]],o="";
  o+=G(.6,'<rect x="120" y="46" width="560" height="42" rx="21" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,74,"n CH₂=CH–X → (−CH₂−CH(X)−)ₙ",.8,19,OR13);
  R.forEach(function(r,i){var y=104+i*52,t=r[3];o+=cardR(30,y,740,44,t)+G(t,'<rect x="46" y="'+(y+6)+'" width="82" height="32" rx="16" style="fill:'+r[4]+'"/>')+tc12(87,y+28,"X = "+r[0],t+.2,14,"#fff")+tt(150,y+29,r[1],t+.4,17,"nm","start")+tt(480,y+28,r[2],t+.6,15,"cl","start");});
  return o;}},
/* 7 PET: 縮合重合(原料が1つずつ つながっていく) */
{d:116,caps:[[0,"PET は、ポリエチレンテレフタラートの略で、ペットボトルの材料です。"],[8,"原料は、2つあります。テレフタル酸は、両端に、カルボキシ基 −COOH が、1個ずつ、ついています。"],[20,"エチレングリコールは、2価のアルコールで、ヒドロキシ基 −OH が2個、ついています。"],[30,"カルボキシ基の OH と、アルコールの H がとれて、水 H₂O ができます。"],[42,"のこった部分どうしが、結びつきます。こうして、2つの分子が、つながりました。"],[54,"このように、水などの小さな分子がとれながら、つながる重合を、縮合重合といいます。"],[66,"両端に、−COOH と −OH が残っているので、同じ反応が、くり返されます。つぎは、テレフタル酸です。"],[78,"つぎは、エチレングリコール。また、水がとれて、つながります。"],[90,"さらに、テレフタル酸が、つながります。"],[102,"こうして、2つの原料が、交互に、どんどんつながって、長い鎖になります。これが、PET です。"]],
 svg:function(){var o="",DX=130,M="";
  /* ---- はじめの2分子(ここまでは拡大率 1) ---- */
  M+=G(8,acid19(56,true,false)+ko(34,ohR19(196,168)));
  M+=G(20,mv19(36,DX,2.5,glyc19(196+DX,false,false)+ko(34,ln19(168+DX,0,196+DX,0,false,0,10)+A1_(168+DX,0,"H"))+ko(72,ln19(280+DX,0,308+DX,0,false,10,0)+A1_(308+DX,0,"H"))));
  M+=ov19(180,316,30,35.5)+wat19(240,34)+G(38,ko(66,tc12(300,-62,"H₂O がとれる",38,16,RD13,"start")))+G(40,jn19(168,196));
  /* ---- 2つめのテレフタル酸 ---- */
  M+=G(67.5,mv19(74,DX,2.5,acid19(308+DX,false,false)+ko(84,ohR19(448+DX,420+DX))+ko(72,ohL19(280+DX,308+DX))));
  M+=ov19(294,426,69,72.5)+wat19(340,72)+G(77.5,jn19(280,308));
  /* ---- 2つめのエチレングリコール ---- */
  M+=G(79.5,mv19(86,DX,2.5,glyc19(448+DX,false,false)+ko(84,ln19(420+DX,0,448+DX,0,false,0,10)+A1_(420+DX,0,"H"))+ko(96,ln19(532+DX,0,560+DX,0,false,10,0)+A1_(560+DX,0,"H"))));
  M+=ov19(430,566,81,84.5)+wat19(500,84)+G(89.5,jn19(420,448));
  /* ---- 3つめのテレフタル酸 ---- */
  M+=G(91.5,mv19(98,DX,2.5,acid19(560+DX,false,true)+ko(96,ohL19(532+DX,560+DX))));
  M+=ov19(546,690,93,96.5)+wat19(610,96)+G(101.5,jn19(532,560));
  /* 拡大率: 1 → .9 → .78 → .66 → .56 */
  M=zm19(102,1,.8485,zm19(90,1,.8462,zm19(78,1,.8667,zm19(66,1,.9,M))));
  o+='<g transform="translate(30,128)">'+M+'</g>';
  o+=ko(66,tc12(145,128+82,"テレフタル酸",10,14,INK13)+tc12(145,128+100,"(−COOH が2個)",10.2,12,"var(--muted)")+G(22,tc12(430,128+82,"エチレングリコール",22,14,INK13)+tc12(430,128+100,"(−OH が2個)",22.2,12,"var(--muted)")));
  o+=G(54,ko(66,'<rect x="60" y="256" width="680" height="52" rx="12" class="card"/>'+tc12(400,278,"縮合重合: 小さな分子(H₂O)がとれながら つながる",54.2,16,INK13)+tc12(400,300,"付加重合: 二重結合が開いて つながる(とれる分子なし)",56,14,"var(--muted)")));
  o+=G(103,'<rect x="150" y="262" width="500" height="44" rx="12" class="card"/>')+tc12(400,290,"テレフタル酸 と エチレングリコール が 交互につながる",103.4,16,INK13);
  return o;}},
/* 8 PETの構造と用途 */
{d:56,caps:[[0,"PET の繰り返し単位です。この形が、n 個、くり返しつながって、PET の長い鎖になります。"],[14,"繰り返し単位の式量は、192 です。分子量は、192 × n になります。"],[26,"PET は、透明で、軽くて、丈夫なので、ペットボトルに使われます。"],[38,"また、繊維にすると、ポリエステルとよばれ、衣類やフリースに使われます。"]],
 svg:function(){var o="",y=118;
  var u=ln19(0,0,28,0)+ln19(140,0,168,0)+ln19(252,0,280,0)+acid19(28,false,false)+glyc19(168,false,false);
  o+=G(2,'<g transform="translate(260,'+y+')"><path d="M14 -64 Q2 0 14 64" style="fill:none;stroke:var(--ink);stroke-width:3"/><path d="M266 -64 Q278 0 266 64" style="fill:none;stroke:var(--ink);stroke-width:3"/>'+u+'<text x="290" y="72" style="font:700 18px var(--sans);fill:'+OR13+'">n</text></g>');
  o+=G(14,'<rect x="140" y="188" width="320" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(300,211,"繰り返し単位 C₁₀H₈O₄ = 192",14.2,16,OR13)+G(15,tc12(300,248,"分子量 = 192n",15,18,INK13));
  o+=G(26,'<rect x="40" y="262" width="340" height="50" rx="12" class="card"/>')+tc12(210,284,"ペットボトル",26.2,16,INK13)+tc12(210,304,"透明・軽い・丈夫",26.4,12.5,"var(--muted)")+G(38,'<rect x="420" y="262" width="340" height="50" rx="12" class="card"/>')+tc12(590,284,"繊維(ポリエステル)",38.2,16,INK13)+tc12(590,304,"衣類・フリース",38.4,12.5,"var(--muted)");
  o+=G(26,'<rect x="640" y="62" width="54" height="130" rx="14" style="fill:#CFE8F7;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/><rect x="654" y="48" width="26" height="16" rx="3" style="fill:#3F7FD0;stroke:var(--ink);stroke-width:1.6"/>')+tc12(667,212,"PET",26.2,13,INK13);
  return o;}},
/* 9 熱可塑性と熱硬化性 */
{d:58,caps:[[0,"プラスチックは、熱に対する性質で、2つに分けられます。"],[8,"鎖状の分子が、からみ合っているだけのものは、加熱すると、やわらかくなり、冷やすと、また固まります。これを、熱可塑性樹脂といいます。"],[26,"ポリエチレン、ポリ塩化ビニル、PET などが、あてはまります。"],[34,"鎖どうしが、網目状に、つながっているものは、加熱しても、やわらかくならず、さらに加熱すると、分解します。これを、熱硬化性樹脂といいます。"],[50,"フェノール樹脂などが、あてはまります。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="20" y="44" width="370" height="262" rx="12" class="card"/><rect x="410" y="44" width="370" height="262" rx="12" class="card"/>')+tc12(205,72,"熱可塑性樹脂",8,17,BL13)+tc12(595,72,"熱硬化性樹脂",34,17,RD13);
  for(i=0;i<5;i++){var y=110+i*24;o+=G(8+i*.3,'<path d="M50 '+y+' q20 -16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" style="fill:none;stroke:#3F7FD0;stroke-width:3;stroke-linecap:round"/>');}
  o+=G(14,'<path d="M320 130 L346 130" style="stroke:'+OR13+';stroke-width:0"/>')+G(16,'<path d="M300 250 C310 232 296 222 308 206 C316 222 326 232 318 250 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(205,262,"加熱 → やわらかくなる(流れる)",16.2,13.5,OR13)+tc12(205,284,"冷やす → 固まる",18,13.5,BL13)+tc12(205,300,"PE・PVC・PET など",26.2,13,"var(--muted)");
  var gx=[440,500,560,620,680,740],gy=[110,148,186];
  gy.forEach(function(y,r){gx.forEach(function(x,c){if(c<5)o+=G(34+r*.3,'<path d="M'+x+' '+y+' H'+(x+60)+'" style="stroke:#E8793B;stroke-width:3"/>');if(r<2)o+=G(35+c*.1,'<path d="M'+x+' '+y+' V'+(y+38)+'" style="stroke:#E8793B;stroke-width:3"/>');o+=G(34,'<circle cx="'+x+'" cy="'+y+'" r="5" style="fill:#E8793B;stroke:var(--ink);stroke-width:1.2"/>');});});
  o+=G(42,'<path d="M570 258 C580 240 566 230 578 214 C586 230 596 240 588 258 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(595,276,"加熱してもやわらかくならない",42.2,13.5,OR13)+tc12(595,296,"フェノール樹脂など",50,13,"var(--muted)");
  return o;}},
/* 10 PETのリサイクル */
{d:52,caps:[[0,"使い終わった PET ボトルは、回収して、リサイクルされます。"],[8,"まず、細かく砕いて、フレークにします。これを融かして、繊維やシートにする方法を、マテリアルリサイクルといいます。"],[24,"また、化学反応で、テレフタル酸などの原料にまで、もどす方法を、ケミカルリサイクルといいます。縮合重合の、逆の反応にあたります。"],[40,"原料にもどせば、新品と同じ品質の、PET ボトルを、つくることができます。"]],
 svg:function(){var o="";
  o+=chip17(30,126,130,52,"PET ボトル",.6,"#3F7FD0",17)+a10(164,152,214,152,4,OR13,3)+chip17(218,126,130,52,"粉砕・洗浄",6,CB17,17)+tc12(283,198,"フレーク",6.4,13,"var(--muted)");
  o+=G(10,'<path d="M350 152 L410 90 H452" style="fill:none;stroke:'+BL13+';stroke-width:3;marker-end:url(#ar)"/>')+chip17(456,66,180,48,"マテリアル",10.2,BL13,16)+tc12(546,134,"融かして繊維・シートに",10.4,13,INK13)+G(12,a10(640,90,700,90,12,BL13,3))+chip17(704,66,76,48,"繊維",12.2,"#7FB3A5",15);
  o+=G(24,'<path d="M350 152 L410 216 H452" style="fill:none;stroke:'+RD13+';stroke-width:3;marker-end:url(#ar)"/>')+chip17(456,192,180,48,"ケミカル",24.2,RD13,16)+tc12(546,258,"分解して原料にもどす",24.4,13,INK13)+G(26,a10(640,216,700,216,26,RD13,3))+chip17(704,192,76,48,"原料",26.2,"#E8793B",15);
  o+=G(40,'<path d="M742 244 V292 H90 V186" style="fill:none;stroke:#3FA57A;stroke-width:3;stroke-dasharray:6 4;marker-end:url(#ar)"/>')+tc12(420,284,"原料 → 重合 → 新しい PET ボトル(水平リサイクル)",40.2,14,"#2E8F5B");
  return o;}}
];
addHd2(L20,1,[[0,58,"合金とは"]]);addHd2(L20,2,[[0,78,"おもな合金"]]);addHd2(L20,3,[[0,60,"合金の性質のしくみ"]]);addHd2(L20,4,[[0,66,"高分子とは"]]);addHd2(L20,5,[[0,70,"付加重合"]]);addHd2(L20,6,[[0,50,"付加重合の例"]]);addHd2(L20,7,[[0,76,"PET(縮合重合)"]]);addHd2(L20,8,[[0,56,"PET の構造と用途"]]);addHd2(L20,9,[[0,58,"熱可塑性と熱硬化性"]]);addHd2(L20,10,[[0,52,"PET のリサイクル"]]);
/* 問いかけ: 合金とは の直後 */
askAdd(L20,ask({ans:"原子の大きさがちがうから",q:"純粋な金属より、合金のほうが、一般に硬くなります。|金属の原子の並び方から、その理由を考えましょう。",cap:"純粋な金属より、合金のほうが、一般に硬くなります。金属の原子の並び方から、その理由を考えてみましょう。原子のならんだ層が、ずれにくくなる理由が、ポイントです。",
 ac:"答えは、大きさのちがう原子が混ざって、層のずれを、さまたげるから、です。純粋な金属では、同じ大きさの原子が、規則正しく並び、層がずれやすいので、やわらかくなります。",
 figQ:function(r){var o="",i,j;for(j=0;j<3;j++)for(i=0;i<9;i++)o+=G(.8,'<circle cx="'+(70+i*34+(j==0?18:0))+'" cy="'+(170+j*30)+'" r="15" style="fill:'+CU16+';stroke:var(--ink);stroke-width:1.4"/>');o+=a10(70,142,150,142,1.4,OR13,3)+tc12(250,146,"層がずれる",1.6,14,OR13,"start")+tc12(200,276,"純粋な金属: 同じ大きさの原子",2,14,INK13);return ko(r,o);},
 figA:function(r){var o="",i,j;for(j=0;j<3;j++)for(i=0;i<8;i++){var big=(i*2+j*3)%7==0;o+=G(r,'<circle cx="'+(470+i*34)+'" cy="'+(208+j*34)+'" r="'+(big?19:14)+'" style="fill:'+(big?"#7B828A":CU16)+';stroke:var(--ink);stroke-width:1.4"/>');}
   o+=tc12(40,168,"大きさのちがう原子が、層の間にはさまる",r,16,RD13,"start")+tc12(40,198,"→ 層がずれにくい",r+2,16,INK13,"start")+tc12(40,228,"→ 硬くなる",r+4,16,INK13,"start")+G(r+3,'<path d="M470 184 L560 184" style="stroke:'+RD13+';stroke-width:3;stroke-dasharray:5 4"/><path d="M548 172 l16 12 l-16 12" style="fill:none;stroke:'+RD13+';stroke-width:3"/>')+tc12(640,180,"✕ ずれない",r+3.4,14,RD13);return o;}}),2);
/* 11 まとめ */
L20.push({d:58,caps:[[0,"第20回のまとめです。"],[4,"合金は、金属に、ほかの元素を混ぜて、溶かし合わせたもので、硬くなる、さびにくくなる、融点が変わる、などの性質が出ます。"],[20,"高分子は、小さな分子が、たくさんつながったものです。つなぐ反応を、重合といいます。"],[32,"二重結合が開いてつながるのが、付加重合で、ポリエチレンなどです。小さな分子がとれながらつながるのが、縮合重合で、PET などです。"],[48,"プラスチックには、熱可塑性樹脂と、熱硬化性樹脂があります。"]],
 svg:function(){var R=[["合金","金属 + 他の元素 → 硬い・さびにくい・融点が変わる",4],["高分子","単量体 → 重合体 ・ 分子量 = 繰り返し単位の式量 × n",20],["重合の種類","付加重合: PE など ・ 縮合重合(H₂O がとれる): PET など",32],["プラスチック","熱可塑性(PE・PVC・PET)と 熱硬化性(フェノール樹脂)",48]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,18,"nm","start")+tt(180,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,296,500,"PET の原料 = テレフタル酸 + エチレングリコール",52,14,OR13);return o;}});
addHd2(L20,L20.length-1,[[0,58,"まとめ"]]);
/* ========== 第21回 化学の基本法則 ========== */
function scl21(x,y,w,txt,t,col){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="14" rx="4" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(x+w/2-30)+'" y="'+(y+14)+'" width="60" height="22" rx="4" style="fill:#2B2D31"/>')+tc12(x+w/2,y+31,txt,t+.2,13,"#7CFF9E");}
function jar21(x,y,w,h,t,cap){return G(t,'<path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/>'+(cap?'<rect x="'+(x-4)+'" y="'+(y-10)+'" width="'+(w+8)+'" height="10" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.6"/>':''));}
/* 電子天秤(皿・本体・表示窓)。a: はじめの表示,b: あとの表示(時刻 ta に切りかわる) */
function bal21(cx,w,t,a,b,ta,col){var o=G(t,'<rect x="'+(cx-w*.38)+'" y="200" width="'+(w*.76)+'" height="7" rx="3" style="fill:#B7BDC4;stroke:var(--ink);stroke-width:1.6"/><rect x="'+(cx-6)+'" y="207" width="12" height="5" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(cx-w/2)+'" y="212" width="'+w+'" height="40" rx="9" style="fill:#D5DADF;stroke:var(--ink);stroke-width:2"/><rect x="'+(cx-w*.3)+'" y="219" width="'+(w*.6)+'" height="25" rx="4" style="fill:#1E2A2E;stroke:var(--ink);stroke-width:1.2"/><circle cx="'+(cx+w*.4)+'" cy="232" r="3.2" style="fill:#9AA3AB;stroke:var(--ink);stroke-width:1"/><circle cx="'+(cx-w*.4)+'" cy="232" r="3.2" style="fill:#9AA3AB;stroke:var(--ink);stroke-width:1"/><rect x="'+(cx-w/2+10)+'" y="252" width="18" height="4" rx="2" style="fill:#6C757D"/><rect x="'+(cx+w/2-28)+'" y="252" width="18" height="4" rx="2" style="fill:#6C757D"/>');
  if(b&&typeof b==="object"){/* 数字が 1 目盛りずつ 変わっていく(デジタル表示) */
    var n=Math.round(Math.abs(b.v1-b.v0)/b.st),k,v,tk,sw=function(t0,t1,txt){var g='<g class="sw" style="--d:'+t0+'s">'+(t1?'<g class="swo" style="--d:'+t1+'s">'+txt+'</g>':txt)+'</g>';return g;};
    o+=sw(t+.3,ta,tc12(cx,238,a,0,16,"#7CFF9E"));
    for(k=1;k<=n;k++){v=(b.v0+(b.v1>b.v0?1:-1)*b.st*k).toFixed(1)+" g";tk=ta+(k-1)*b.dt;o+=sw(tk,k<n?tk+b.dt:0,tc12(cx,238,v,0,16,col||"#7CFF9E"));}
  }else if(b){o+=ko(ta,tc12(cx,238,a,t+.3,16,"#7CFF9E"))+G(ta,tc12(cx,238,b,ta,16,col||"#7CFF9E"));}else o+=tc12(cx,238,a,t+.3,16,col||"#7CFF9E");return o;}
/* 炎(外炎・中炎・内炎の3層)。基部 (x,y)、拡大率 s */
function fl21(x,y,s,t){var P='M0 0 C-11 -3 -14 -17 -7 -30 C-4 -37 -2 -43 -1 -52 C5 -44 13 -31 13 -17 C13 -6 8 -1 0 0Z';
  return G(t,'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="flame"><path d="'+P+'" style="fill:#F28C28;stroke:var(--ink);stroke-width:'+(1.4/s).toFixed(2)+'"/><path d="'+P+'" transform="translate(1.6 -1) scale(.66 .72)" style="fill:#FFC23D"/><path d="'+P+'" transform="translate(2.6 -1) scale(.34 .44)" style="fill:#FFF4B8"/></g></g>');}
/* スチールウール: ほそい鉄の繊維をからませた かたまり */
function wool21(cx,cy,w,h,seed,col,sw,n){var r=lcg(seed),d="",i,k=0;
  while(k<(n||40)){var x0=cx+(r()-.5)*w,y0=cy+(r()-.5)*h,e=((x0-cx)/(w/2))*((x0-cx)/(w/2))+((y0-cy)/(h/2))*((y0-cy)/(h/2));if(e>1)continue;k++;
    var an=r()*Math.PI,l=14+r()*18,x1=x0+Math.cos(an)*l,y1=Math.min(198,y0+Math.sin(an)*l*.55),qx=x0+(r()-.5)*34,qy=Math.min(198,y0+(r()-.5)*22);
    d+='M'+x0.toFixed(1)+' '+y0.toFixed(1)+' Q'+qx.toFixed(1)+' '+qy.toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1)+' ';}
  return '<path d="'+d+'" style="fill:none;stroke:'+col+';stroke-width:'+sw+';stroke-linecap:round"/>';}
/* 酸素分子 O₂(2つの原子)が飛んでくる */
function o221(x,y,t,dx,dy,dur){return G(t,'<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+t+'s"><circle cx="'+(x-4)+'" cy="'+y+'" r="5.5" style="fill:#7FB5E8;stroke:var(--ink);stroke-width:1.2"/><circle cx="'+(x+4)+'" cy="'+y+'" r="5.5" style="fill:#7FB5E8;stroke:var(--ink);stroke-width:1.2"/></g>');}
var L21=[
{d:6,caps:[[0,"第21回は、化学の基本法則です。物質の量について、昔の科学者たちが見つけた、5つの法則を、見ていきましょう。"]],svg:title1("質量保存・定比例・倍数比例・気体反応・アボガドロ")},
/* 1 質量保存(実験) */
{d:62,caps:[[0,"物質が化学変化しても、変化の前後で、物質全体の質量は変わりません。これを、質量保存の法則といいます。1774年、ラボアジエが、見つけました。"],[16,"スチールウールを、大気中で燃やします。燃やした後は、重くなります。鉄に、空気中の酸素が、結びついたからです。"],[30,"ろうそくを、大気中で燃やすと、軽くなります。炭素や水素が、二酸化炭素や水蒸気になって、空気中へ、逃げたからです。"],[44,"どちらも、容器にふたをして、中のものが外に出ないようにして、はかると、質量は変わりません。出入りした物質も、含めて、考えればよいのです。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="20" y="46" width="250" height="262" rx="12" class="card"/><rect x="285" y="46" width="250" height="262" rx="12" class="card"/><rect x="550" y="46" width="230" height="262" rx="12" class="card"/>');
  /* ---- ① スチールウール(大気中) ---- */
  var c1=145;
  o+=tc12(c1,72,"スチールウール(大気中)",16,15,INK13)+bal21(c1,200,16.4,"5.0 g",{v0:5.0,v1:7.2,st:.1,dt:.45},20.5,"#FF8A70");
  o+=G(16.6,wool21(c1,184,74,28,7,"#9AA3AB",1.3,44));
  o+=G(19,'<ellipse cx="'+c1+'" cy="186" rx="44" ry="15" style="fill:#FF8A3D;fill-opacity:.35"/>')+fl21(c1-20,188,.5,19)+fl21(c1+4,184,.62,19.3)+fl21(c1+24,189,.46,19.6);
  for(i=0;i<4;i++)o+=dot18(c1-30+i*20,178,1.8,"#FFB347",19.6+i*.5,(i-1.5)*6,-34,2,"",0);
  o+=G(23,wool21(c1,184,74,28,7,"#7A3B2A",1.7,44));
  [[48,128,0,48],[246,122,0,56],[70,150,-6,30],[226,150,6,30]].forEach(function(p,k){o+=o221(p[0],p[1],20+k*.6,c1-p[0]-(k<2?(p[0]<c1?-12:12):0)+p[2]*0,172-p[1],3.4);});
  o+=G(16.8,tc12(60,100,"空気中の O₂",16.8,11.5,"#2F6EA8"));
  o+=G(26,tc12(c1,276,"Fe + O₂ → 鉄の酸化物",26,13,INK13))+G(28,tc12(c1,298,"酸素が結びつく → 重い",28,14.5,RD13));
  /* ---- ② ろうそく(大気中) ---- */
  var c2=410;
  o+=tc12(c2,72,"ろうそく(大気中)",30,15,INK13)+bal21(c2,200,30.4,"20.0 g",{v0:20.0,v1:19.4,st:.1,dt:.9},34,"#7CC4FF");
  var can=function(h){return '<rect x="'+(c2-26)+'" y="196" width="52" height="5" rx="2" style="fill:#C9A24A;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(c2-13)+'" y="'+(197-h)+'" width="26" height="'+h+'" rx="2.5" style="fill:#F7F0DC;stroke:var(--ink);stroke-width:1.6"/><path d="M'+(c2-8)+' '+(199-h)+' V'+(190)+'" style="stroke:#FFFFFF;stroke-width:2.4;stroke-linecap:round;opacity:.7"/><path d="M'+c2+' '+(197-h)+' v-8" style="stroke:#3B2F2A;stroke-width:1.8;stroke-linecap:round"/>';};
  o+=ko(40,G(30.6,can(58)+fl21(c2,139,.78,30.6)))+G(40,can(34)+fl21(c2,163,.78,40));
  [["CO₂","#D8D8D8",-16,0],["H₂O","#CFE8F7",14,1.3],["CO₂","#D8D8D8",-4,2.6],["H₂O","#CFE8F7",8,3.9]].forEach(function(g,k){o+=dot18(c2+g[2],120-(k%2)*8,9.5,g[1],32+g[3],(k<2?-1:1)*(30+k*10),-40,4.2,g[0],8);});
  o+=G(41,tc12(c2,276,"C・H + O₂ → CO₂ + H₂O",41,13,INK13))+G(42,tc12(c2,298,"CO₂・H₂O が逃げる → 軽い",42,14.5,BL13));
  /* ---- ③ ふたをして はかる ---- */
  var c3=665;
  o+=tc12(c3,72,"ふたをして はかる",44,15,INK13)+bal21(c3,190,44.4,"100.0 g",null,0,"#7CFF9E");
  o+=G(44.6,'<path d="M'+(c3-14)+' 100 V124 L'+(c3-60)+' 196 Q'+(c3-62)+' 200 '+(c3-56)+' 200 H'+(c3+56)+' Q'+(c3+62)+' 200 '+(c3+60)+' 196 L'+(c3+14)+' 124 V100 Z" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/><path d="M'+(c3-9)+' 112 V124 L'+(c3-48)+' 186" style="fill:none;stroke:#FFFFFF;stroke-width:2.4;stroke-linecap:round;opacity:.8"/><path d="M'+(c3-17)+' 100 L'+(c3-14)+' 84 H'+(c3+14)+' L'+(c3+17)+' 100 Z" style="fill:#B5651D;stroke:var(--ink);stroke-width:1.6"/>');
  o+=G(44.8,'<rect x="'+(c3-9)+'" y="174" width="18" height="22" rx="2" style="fill:#F7F0DC;stroke:var(--ink);stroke-width:1.4"/><path d="M'+c3+' 174 v-6" style="stroke:#3B2F2A;stroke-width:1.6;stroke-linecap:round"/>')+fl21(c3,168,.42,44.8);
  [["#D8D8D8",2,40],["#CFE8F7",3.2,-30],["#7FB5E8",1.1,70],["#D8D8D8",4,10],["#CFE8F7",2.6,90]].forEach(function(g,k){o+=bnc(c3-34,138+((k%3)*4),c3+34,196,5.5,g[0],46+k*.3,34+k*9,26+k*6,c3-30+g[2]*.6,150+k*8);});
  o+=G(53,tc12(c3,276,"出入りがない",53,13,INK13))+G(54,tc12(c3,298,"→ 質量は同じ",54,14.5,"#2E8F5B"));
  return o;}},
/* 2 質量保存(原子) */
{d:62,caps:[[0,"なぜ、質量は、変わらないのでしょうか。化学変化は、原子の組みかえだからです。"],[10,"水素 H₂ 2個と、酸素 O₂ 1個から、水 H₂O 2個ができます。"],[24,"原子の種類も、数も、変わりません。組みかえているだけなので、質量の総和も、変わりません。"],[38,"質量で、確かめます。水素 2 個は、4.0 g。酸素 1 個ぶんは、32 g。合計 36 g です。"],[50,"水 2 個ぶんは、18 × 2 = 36 g。反応の前後で、同じです。"]],
 svg:function(){var o="",y=130;
  [[90,y-24],[90,y+24]].forEach(function(p,i){o+=bd19(p[0]-12,p[1],p[0]+12,p[1],2+i*.3)+at19(p[0]-12,p[1],"H",2+i*.3,11)+at19(p[0]+12,p[1],"H",2+i*.3,11);});
  o+=bd19(190,y-12,190,y+12,3,true)+at19(190,y-12,"O",3,13)+at19(190,y+12,"O",3,13);
  o+=tc12(138,y-56,"2H₂ + O₂",4,15,INK13);
  o+=G(10,a10(250,y,350,y,10,OR13,3))+tc12(300,y-12,"組みかえ",10.2,13,OR13);
  [[430,y-26],[540,y+26]].forEach(function(p,i){var t=12+i*.5;o+=bd19(p[0],p[1],p[0]-26,p[1]+22,t)+bd19(p[0],p[1],p[0]+26,p[1]+22,t)+at19(p[0],p[1],"O",t,14)+at19(p[0]-26,p[1]+22,"H",t,10)+at19(p[0]+26,p[1]+22,"H",t,10);});
  o+=tc12(485,y-56,"2H₂O",13,15,INK13);
  o+=G(24,'<rect x="40" y="206" width="720" height="40" rx="20" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,233,"原子の種類と数は変わらない → 質量の総和も変わらない",24.2,16,OR13);
  o+=G(38,tc12(190,282,"2H₂ + O₂",38,16,INK13)+tc12(190,304,"4.0 + 32 = 36 g",38.4,16,BL13)+tc12(400,296,"=",40,28,INK13)+tc12(610,282,"2H₂O",44,16,INK13)+tc12(610,304,"18 × 2 = 36 g",50,16,BL13));
  return o;}},
/* 3 定比例 */
{d:70,caps:[[0,"次は、定比例の法則です。1799年、プルーストが見つけました。"],[8,"1つの化合物を、つくる成分元素の、質量の比は、いつも一定です。"],[18,"たとえば、水は、どこの水でも、水素と酸素の質量比が、1 : 8 です。H₂O で、水素 2、酸素 16 だからです。"],[34,"二酸化炭素は、炭素と酸素が、3 : 8。酸化銅(Ⅱ)は、銅と酸素が、4 : 1。酸化マグネシウムは、マグネシウムと酸素が、3 : 2 です。"],[52,"右のグラフは、銅を加熱して、酸化銅(Ⅱ)にしたときの、質量の変化です。原点を通る直線で、比例しています。"]],
 svg:function(){var o="",R=[["水 H₂O","H : O","2 : 16 = 1 : 8",18],["二酸化炭素 CO₂","C : O","12 : 32 = 3 : 8",34],["酸化銅(Ⅱ) CuO","Cu : O","64 : 16 = 4 : 1",36],["酸化マグネシウム MgO","Mg : O","24 : 16 = 3 : 2",38]];
  R.forEach(function(r,i){var y=50+i*66;o+=cardR(20,y,420,58,r[3])+tt(36,y+26,r[0],r[3]+.2,15,"nm","start")+tt(36,y+47,r[1],r[3]+.3,13,"cl","start")+tt(250,y+38,r[2],r[3]+.5,18,"hv","start");});
  /* グラフ: 銅 0.4, 0.8, 1.2, 1.6 g → 酸化銅 0.5, 1.0, 1.5, 2.0 g(Cu : CuO = 4 : 5)。横 1 g = 140、縦 1 g = 76 */
  var X0=520,Y0=252,gx=function(v){return X0+v*140;},gy=function(v){return Y0-v*76;};
  o+=G(52,'<rect x="460" y="46" width="320" height="262" rx="12" class="card"/><path d="M'+X0+' '+Y0+' H764 M'+X0+' '+Y0+' V90" style="stroke:var(--ink);stroke-width:2;fill:none"/>')+tc12(620,66,"銅を加熱して 酸化銅(Ⅱ)にする",52.2,13,INK13)+tc12(X0-6,84,"CuO の質量[g]",52.4,11.5,"var(--muted)","start")+tc12(642,292,"銅の質量[g]",52.4,12,"var(--muted)");
  [0.4,0.8,1.2,1.6].forEach(function(v,i){o+=G(53+i*.3,'<path d="M'+gx(v)+' '+Y0+' v5" style="stroke:var(--ink);stroke-width:1.5"/>')+tc12(gx(v),Y0+20,String(v),53+i*.3,11,"var(--muted)");});
  [0.5,1.0,1.5,2.0].forEach(function(v,i){o+=G(53+i*.3,'<path d="M'+(X0-5)+' '+gy(v)+' h5" style="stroke:var(--ink);stroke-width:1.5"/>')+tc12(X0-9,gy(v)+4,v.toFixed(1),53+i*.3,11,"var(--muted)","end");});
  o+=G(58,'<path d="M'+X0+' '+Y0+' L'+gx(1.6)+' '+gy(2.0)+'" style="stroke:'+OR13+';stroke-width:2.6;fill:none"/>');
  [[0.4,0.5],[0.8,1.0],[1.2,1.5],[1.6,2.0]].forEach(function(p,i){o+=G(54+i*.8,'<circle cx="'+gx(p[0])+'" cy="'+gy(p[1])+'" r="5" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.2"/>');});
  o+=G(60,tc12(690,226,"Cu : CuO = 4 : 5",60,14,OR13));
  return o;}},
/* 4 問いかけは askAdd で index 4 */
/* 4(→5) 倍数比例 */
{d:66,caps:[[0,"3つ目は、倍数比例の法則です。1803年、ドルトンが、見つけました。"],[8,"2種類の元素 A と B が、結びついて、いくつかの化合物ができるとき、A の一定質量と結びつく B の質量は、簡単な整数比になります。"],[24,"炭素 12 g と結びつく酸素は、一酸化炭素 CO では 16 g、二酸化炭素 CO₂ では 32 g。比は、1 : 2 です。"],[40,"銅 64 g と結びつく酸素は、酸化銅(Ⅰ) Cu₂O では 8 g、酸化銅(Ⅱ) CuO では 16 g。やはり、1 : 2 です。"],[54,"水 H₂O と過酸化水素 H₂O₂ でも、水素 2 g と結びつく酸素は、16 g と 32 g で、1 : 2 です。"]],
 svg:function(){var R=[["C 12 g と結びつく O","CO",16,"CO₂",32,24,"#8A6FD0"],["Cu 64 g と結びつく O","Cu₂O",8,"CuO",16,40,"#E8793B"],["H 2 g と結びつく O","H₂O",16,"H₂O₂",32,54,"#3F7FD0"]],o="";
  R.forEach(function(r,i){var y=50+i*90,t=r[5],k=r[2]==8?10:5;o+=cardR(20,y,760,82,t)+tt(36,y+24,r[0],t+.2,14,"cl","start");
   o+=tt(120,y+50,r[1],t+.3,14,"nm","end")+G(t+.4,'<rect x="130" y="'+(y+36)+'" width="'+(r[2]*k)+'" height="18" rx="4" style="fill:'+r[6]+';fill-opacity:.7;stroke:var(--ink);stroke-width:1.2"/>')+tt(130+r[2]*k+10,y+50,r[2]+" g",t+.5,13,"hv","start");
   o+=tt(120,y+72,r[3],t+1,14,"nm","end")+G(t+1,'<rect x="130" y="'+(y+58)+'" width="'+(r[4]*k)+'" height="18" rx="4" style="fill:'+r[6]+';stroke:var(--ink);stroke-width:1.2"/>')+tt(130+r[4]*k+10,y+72,r[4]+" g",t+1.2,13,"hv","start");
   o+=tt(660,y+54,"1 : 2",t+1.6,26,"hv","middle");});
  return o;}},
/* 5(→6) 気体反応の法則 */
{d:72,caps:[[0,"4つ目は、気体反応の法則です。1808年、ゲーリュサックが、見つけました。"],[8,"気体どうしが、反応するとき、同温・同圧で、反応する気体と、生成する気体の体積は、簡単な整数比になります。"],[22,"水素 1 に、塩素 1 が反応して、塩化水素が 2。水素 2 に、酸素 1 が反応して、水蒸気が 2。窒素 1 に、水素 3 が反応して、アンモニアが 2 です。"],[42,"この体積比は、反応式の係数の比と、同じです。"],[52,"5つ目は、アボガドロの法則です。同温・同圧で、同体積の気体には、気体の種類によらず、同数の分子が含まれます。"],[64,"だから、体積比は、分子の数の比に、等しくなります。"]],
 svg:function(){var R=[["H₂ + Cl₂ → 2HCl","1 : 1 : 2",1,1,2,22],["2H₂ + O₂ → 2H₂O","2 : 1 : 2",2,1,2,26],["N₂ + 3H₂ → 2NH₃","1 : 3 : 2",1,3,2,32]],o="";
  R.forEach(function(r,i){var y=48+i*74,t=r[5];o+=cardR(20,y,520,66,t)+tt(36,y+28,r[0],t+.2,16,"nm","start")+tt(36,y+54,"体積比 "+r[1],t+.4,14,"hv","start");var x=330;[r[2],r[3],r[4]].forEach(function(n,j){var c=["#E8793B","#3F7FD0","#3FA57A"][j];for(var k=0;k<n;k++)o+=G(t+.6+j*.2,'<rect x="'+(x+k*30)+'" y="'+(y+18)+'" width="26" height="30" rx="4" style="fill:'+c+';fill-opacity:.75;stroke:var(--ink);stroke-width:1.2"/>');x+=n*30+(j==1?30:10);if(j==0)o+=G(t+.8,tc12(x-8,y+40,"+",t+.8,16,INK13));if(j==1)o+=G(t+.9,tc12(x-26,y+40,"→",t+.9,16,OR13));});});
  o+=G(42,'<rect x="20" y="276" width="520" height="40" rx="20" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(280,302,"体積比 = 係数の比",42.2,17,OR13);
  o+=G(52,'<rect x="556" y="48" width="224" height="268" rx="12" class="card"/>')+tc12(668,76,"アボガドロの法則",52.2,15,INK13)+tc12(668,100,"同温・同圧",52.4,13,"var(--muted)");
  [[590,120,"H₂"],[670,120,"O₂"],[590,214,"N₂"],[670,214,"CO₂"]].forEach(function(p,i){o+=G(54+i*.4,'<rect x="'+p[0]+'" y="'+p[1]+'" width="64" height="76" rx="6" style="fill:#EAF3FA;fill-opacity:.7;stroke:var(--ink);stroke-width:1.6"/>')+tc12(p[0]+32,p[1]+92,p[2],54+i*.4,12,INK13);[[14,20],[40,26],[22,48],[46,56]].forEach(function(q){o+=G(54+i*.4,'<circle cx="'+(p[0]+q[0]+4)+'" cy="'+(p[1]+q[1]+4)+'" r="6" style="fill:'+["#E8793B","#3F7FD0","#3FA57A","#8A6FD0"][i]+';stroke:var(--ink);stroke-width:1"/>');});});
  o+=G(64,tc12(668,260,"同体積 → 同数の分子",64,14,OR13)+tc12(668,284,"(4 個ずつ)",64.4,12.5,"var(--muted)"));
  return o;}},
/* 6(→7) 原子説と分子説 */
{d:64,caps:[[0,"これらの法則を、説明するために、ドルトンは、1803年、原子説を、唱えました。物質は、これ以上、分けられない原子からできている、という考えです。"],[16,"ところが、原子説だけでは、気体反応の法則が、説明できませんでした。水素 1 体積と、塩素 1 体積から、塩化水素が、1 体積しか、できないはずだからです。"],[34,"1811年、アボガドロは、分子説を、唱えました。気体は、いくつかの原子が、結びついた、分子でできている、という考えです。"],[48,"水素や塩素が、2原子分子で、H₂ と Cl₂ なら、2HCl が、できて、体積比 1 : 1 : 2 を、説明できます。"]],
 svg:function(){var o="",T=[["1774","ラボアジエ","質量保存",.8],["1799","プルースト","定比例",3],["1803","ドルトン","倍数比例・原子説",6],["1808","ゲーリュサック","気体反応",10],["1811","アボガドロ","分子説",34]];
  T.forEach(function(r,i){var x=30+i*152,t=r[3];o+=G(t,'<rect x="'+x+'" y="46" width="140" height="74" rx="10" class="card"/>')+tc12(x+70,68,r[0],t+.2,14,OR13)+tc12(x+70,90,r[1],t+.3,14,INK13)+tc12(x+70,110,r[2],t+.4,12.5,"var(--muted)");if(i<4)o+=G(t+.5,'<path d="M'+(x+142)+' 83 h8" style="stroke:'+OR13+';stroke-width:2.4"/>');});
  o+=G(18,'<rect x="20" y="142" width="370" height="170" rx="12" style="fill:'+RD13+';fill-opacity:.08;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(205,166,"原子説だけだと…",18.2,15,RD13);
  o+=at19(70,206,"H",20,12)+at19(110,206,"Cl",20,14,"#8FD18A")+G(22,tc12(145,212,"→",22,22,INK13))+bd19(200,206,228,206,24)+at19(200,206,"H",24,12)+at19(228,206,"Cl",24,14,"#8FD18A")+G(24,tc12(298,212,"HCl 1個?",24.2,14,RD13));
  o+=G(26,tc12(205,260,"体積比 1 : 1 : 1 になるはず",26,14,INK13)+tc12(205,284,"実際は 1 : 1 : 2 ✕",28,15,RD13));
  o+=G(34,'<rect x="410" y="142" width="370" height="170" rx="12" style="fill:'+BL13+';fill-opacity:.08;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(595,166,"分子説なら…",34.2,15,BL13);
  o+=bd19(450,206,474,206,36)+at19(450,206,"H",36,12)+at19(474,206,"H",36,12)+G(36,tc12(512,200,"+",36,18,INK13))+bd19(540,206,570,206,38)+at19(540,206,"Cl",38,14,"#8FD18A")+at19(570,206,"Cl",38,14,"#8FD18A")+G(40,tc12(610,212,"→",40,22,INK13))+bd19(660,206,686,206,42)+at19(660,206,"H",42,11)+at19(686,206,"Cl",42,13,"#8FD18A")+bd19(714,206,740,206,44)+at19(714,206,"H",44,11)+at19(740,206,"Cl",44,13,"#8FD18A");
  o+=G(48,tc12(595,260,"H₂ + Cl₂ → 2HCl",48,15,INK13)+tc12(595,284,"体積比 1 : 1 : 2 ✓",50,15,"#2E8F5B"));
  return o;}},
/* 7(→8) 法則を使った計算 */
{d:64,caps:[[0,"法則を使って、計算してみましょう。水素 4.0 g と、酸素 40 g を、反応させます。水は、何 g できるでしょうか。"],[14,"水は、水素と酸素が、質量比 1 : 8 で、結びついた化合物です。"],[26,"水素 4.0 g と、過不足なく反応する酸素は、4.0 × 8 = 32 g。40 g のうち、32 g が反応し、8.0 g が、余ります。"],[42,"できる水は、質量保存の法則から、4.0 + 32 = 36 g です。"],[54,"反応後には、水 36 g と、余った酸素 8.0 g が、あるので、全体は 44 g です。反応前の、4.0 + 40 = 44 g と、同じです。"]],
 svg:function(){var o="";
  o+=chip17(30,60,150,48,"水素 4.0 g",.8,OR13,17)+tc12(205,92,"+",1,24,INK13)+chip17(230,60,170,48,"酸素 40 g",1.2,CC17,17)+tc12(430,92,"H : O = 1 : 8",14,18,OR13,"start");
  o+=G(26,'<rect x="30" y="134" width="150" height="44" rx="8" style="fill:'+OR13+';fill-opacity:.2;stroke:'+OR13+';stroke-width:1.8"/>')+tc12(105,162,"H  4.0 g",26.2,16,INK13)+G(28,'<rect x="230" y="134" width="130" height="44" rx="8" style="fill:'+CC17+';fill-opacity:.4;stroke:'+CC17+';stroke-width:1.8"/><rect x="360" y="134" width="40" height="44" rx="8" style="fill:#fff;stroke:'+RD13+';stroke-width:1.8;stroke-dasharray:4 3"/>')+tc12(295,162,"O 32 g(反応)",28.2,15,INK13)+tc12(380,162,"8.0 g",30,12,RD13)+G(32,tc12(380,200,"余る",32,14,RD13));
  o+=G(40,a10(205,214,205,250,40,OR13,3))+G(42,'<rect x="150" y="256" width="170" height="46" rx="10" style="fill:'+BL13+';fill-opacity:.15;stroke:'+BL13+';stroke-width:1.8"/>')+tc12(235,286,"水 36 g",42.2,18,INK13);
  o+=G(52,'<rect x="470" y="140" width="310" height="162" rx="12" class="card"/>')+tc12(625,170,"反応前: 4.0 + 40 = 44 g",52.2,15,INK13)+tc12(625,206,"反応後: 水 36 + O₂ 8.0",54,15,INK13)+tc12(625,232,"= 44 g",56,18,OR13)+tc12(625,272,"質量保存の法則 ✓",58,16,"#2E8F5B");
  return o;}}
];
addHd2(L21,1,[[0,62,"質量保存の法則"]]);addHd2(L21,2,[[0,62,"質量保存と原子の組みかえ"]]);addHd2(L21,3,[[0,70,"定比例の法則"]]);addHd2(L21,4,[[0,66,"倍数比例の法則"]]);addHd2(L21,5,[[0,72,"気体反応・アボガドロの法則"]]);addHd2(L21,6,[[0,64,"原子説と分子説"]]);addHd2(L21,7,[[0,64,"法則を使った計算"]]);
askAdd(L21,ask({ans:"2.5 g",q:"銅 Cu と酸素 O は、質量比 4 : 1 で結びついて、酸化銅(Ⅱ) CuO になります。|銅 2.0 g を、十分に加熱すると、酸化銅(Ⅱ)は、何 g できるでしょうか。",cap:"銅と酸素は、質量比 4 対 1 で結びついて、酸化銅(Ⅱ)になります。銅 2.0 グラムを、十分に加熱すると、酸化銅(Ⅱ)は、何グラム、できるでしょうか。考えてみましょう。",
 ac:"答えは、2.5 グラムです。銅と酸化銅の質量比は、4 対 5 です。銅が 2.0 グラムなら、酸素が 0.50 グラム結びついて、2.5 グラムになります。",
 figQ:function(r){var o="";o+=chip17(90,150,150,56,"Cu 2.0 g",1,CU16,20)+tc12(270,186,"+ O →",1.4,20,INK13)+chip17(350,150,170,56,"CuO ? g",1.8,"#4A4A4F",20)+tc12(430,254,"Cu : O = 4 : 1",2.2,15,OR13);return ko(r,o);},
 figA:function(r){var o="";o+=tc12(40,150,"Cu : CuO = 4 : 5",r,18,RD13,"start")+tc12(40,184,"2.0 : x = 4 : 5",r+2,18,INK13,"start")+tc12(40,218,"x = 2.0 × 5 ÷ 4 = 2.5 g",r+4,18,INK13,"start")+pill13(40,244,380,"酸素は 2.5 − 2.0 = 0.50 g",r+6,14,OR13);
   o+=chip17(480,170,100,56,"Cu 2.0 g",r+1,CU16,17)+tc12(605,206,"+",r+1.3,22,INK13)+chip17(630,170,100,56,"O 0.5 g",r+1.6,CC17,17)+a10(560,244,560,270,r+2,OR13,3)+chip17(500,274,180,40,"CuO 2.5 g",r+2.4,"#4A4A4F",17);return o;}}),4);
/* まとめ */
L21.push({d:52,caps:[[0,"第21回のまとめです。"],[4,"質量保存の法則は、化学変化の前後で、質量の総和が変わらないこと。定比例の法則は、化合物の成分元素の質量比が、一定であること。"],[22,"倍数比例の法則は、同じ2元素からなる化合物で、一定質量と結びつく質量が、簡単な整数比になること。"],[34,"気体反応の法則は、気体の体積比が、簡単な整数比になること。アボガドロの法則は、同温・同圧で、同体積なら同数の分子。"]],
 svg:function(){var R=[["質量保存","反応の前後で質量の総和は変わらない(ラボアジエ)",4],["定比例","化合物の成分元素の質量比は一定(プルースト)",14],["倍数比例","一定質量と結びつく質量は簡単な整数比(ドルトン)",22],["気体反応・アボガドロ","体積比 = 分子数比 = 係数の比(ゲーリュサック・アボガドロ)",34]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,13,"cl","start");});
  o+=pill13(110,300,580,"原子説・分子説が、これらの法則を説明する",44,14,OR13);return o;}});
addHd2(L21,L21.length-1,[[0,52,"まとめ"]]);
/* ========== 資料(章の「この章を再生」の下に置く一覧表) キー = 章のタイトル ========== */
var SHIRYO=SHIRYO||{};
var CHIP_={"強酸":"#D0453A","弱酸":"#E8793B","強塩基":"#3F7FD0","弱塩基":"#6FA8E0","酸性":"#D0453A","塩基性":"#3F7FD0","中性":"#3FA57A","弱い塩基性":"#6FA8E0","ほぼ中性":"#8AA39A","正塩":"#3FA57A","酸性塩":"#D0453A","塩基性塩":"#3F7FD0","イオン結合":"#E8793B","共有結合":"#3F7FD0","金属結合":"#8A6FD0","イオン結晶":"#E8793B","共有結合の結晶":"#3F7FD0","分子結晶":"#2AA198","金属結晶":"#8A6FD0","ファンデルワールス力":"#6FA8E0","双極子間の力":"#3F7FD0","水素結合":"#D0453A","弱酸の遊離":"#E8793B","弱塩基の遊離":"#3F7FD0","揮発性の酸の遊離":"#2AA198"},CWD_={"赤紫色":"#B03060","橙赤色":"#E8552B","赤褐色":"#A0522D","黄緑色":"#9ACD32","淡緑色":"#9BD08A","黄褐色":"#B8860B","青紫":"#4B3FA0","無色":"#FFFFFF","緑色":"#3FA57A","白濁":"#F2F2EA","褐色":"#8B5A2B","灰色":"#9AA7B5","青緑":"#2AA198","赤":"#E53935","黄":"#F2D12E","青":"#3D6FD1","緑":"#3FA57A","橙":"#F28C28","紫":"#7B3FA0"},CWR_=new RegExp(Object.keys(CWD_).sort(function(a,b){return b.length-a.length;}).join("|"),"g");
function CW_(s){return s.replace(CWR_,function(w){return '<span class="cd" style="background:'+CWD_[w]+'"></span>'+w;});}
function EQ_(s){return s.replace(/(\d*e⁻)/g,'<b style="color:#E8793B">$1</b>').replace(/(\d*H⁺)/g,'<b style="color:#D0453A">$1</b>').replace(/(\d*H₂O)(?!₂)/g,'<b style="color:#3F7FD0">$1</b>');}
function SHT(h,r,cl,col,o){o=o||{};var f=function(x,j){x=String(x);if(CHIP_[x])return '<span class="chip" style="--c:'+CHIP_[x]+'">'+x+'</span>';if(o.cw&&o.cw.indexOf(j)>=0)x=CW_(x);if(o.eq&&o.eq.indexOf(j)>=0)x=EQ_(x);return x;};return '<table class="shtb" style="--tc:'+(col||"#3F7FD0")+'"><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join("")+'</tr></thead><tbody>'+r.map(function(row,i){return '<tr'+(cl&&cl[i]?' class="'+cl[i]+'"':'')+'>'+row.map(function(x,j){return '<'+(j===0?'th scope="row"':'td')+'>'+f(x,j)+'</'+(j===0?'th':'td')+'>';}).join("")+'</tr>';}).join("")+'</tbody></table>';}
function SHT2(col,o,h,r,cl){return SHT(h,r,cl,col,o);}
/*L3SH*/
SHIRYO["物質の構成"]=SHIRYO["物質の構成"]||[];
SHIRYO["物質の構成"].push({t:"炎色反応の色と語呂合わせ",sub:"第3回で紹介",c:"#E8793B",
 html:SHT2("#E8793B",{},["元素","Li","Na","K","Cu","Ca","Sr","Ba"],[["炎の色", "<span class=\"cd\" style=\"background:#E0343B\"></span>赤", "<span class=\"cd\" style=\"background:#F2C200\"></span>黄", "<span class=\"cd\" style=\"background:#B06AB3\"></span>赤紫", "<span class=\"cd\" style=\"background:#1FAF9A\"></span>青緑", "<span class=\"cd\" style=\"background:#F08A24\"></span>橙赤", "<span class=\"cd\" style=\"background:#C2185B\"></span>紅", "<span class=\"cd\" style=\"background:#9CC23A\"></span>黄緑"], ["語呂", "リアカー", "なき", "K村", "動力", "借りようと", "するもくれない", "馬力"], ["読み方", "Li<br>赤(アカ)", "Na<br>黄(キ)", "K<br>紫(ムラ)", "銅(ドウ)<br>緑(リョク)", "Ca<br>橙(トウ)", "Sr(スル)<br>紅(クレナイ)", "Ba(バ)<br>緑(リョク)"]],["","","","","","","",""])+
 '<p class="shn" style="font-size:1.05em"><b style="color:#E0343B">リアカー</b> <b style="color:#F2C200">なき</b> <b style="color:#B06AB3">K村</b> <b style="color:#1FAF9A">動力</b> <b style="color:#F08A24">借りようと</b> <b style="color:#C2185B">するもくれない</b> <b style="color:#9CC23A">馬力</b> </p><p class="shn">炎色反応は、白金線に試料の水溶液をつけて、ガスバーナーの外炎に入れて調べる。色が元素ごとに決まっていることを利用する。</p>'});
SHIRYO["物質の構成"].push({t:"構成元素の確認のまとめ",sub:"第3回で紹介",c:"#3F7FD0",
 html:SHT2("#3F7FD0",{},["調べる元素","方法","結果"],[["炭素 C","加熱して生じた気体(CO₂)を石灰水に通す","石灰水が白濁(CaCO₃)"],["水素 H","生じた液体(H₂O)を硫酸銅(Ⅱ)無水塩につける","白 → 青(五水和物)"],["水素 H","生じた液体(H₂O)を塩化コバルト紙につける","青 → 赤"],["塩素 Cl","Cl⁻を含む水溶液に硝酸銀 AgNO₃ を加える","白色沈殿(AgCl)"],["硫黄 S","S²⁻を含む水溶液に酢酸鉛(Ⅱ)を加える","黒色沈殿(PbS)"],["金属元素","炎色反応","Li赤・Na黄・K赤紫・Cu青緑・Ca橙赤・Sr紅・Ba黄緑"]],["","","","","",""])+
''});
/*L3SHend*/
SHIRYO["物質の変化"]=[
{t:"酸・塩基の強弱と価数",sub:"第14回で紹介",
 html:SHT2("#14213D",{},["価数","強酸<br>3強「昇竜拳」","弱酸","強塩基<br>4強「バカかな」","弱塩基"],[["1価","HNO₃(硝酸) <b>昇</b><br>HCl(塩酸) <b>拳</b>","CH₃COOH(酢酸)","KOH <b>カ</b><br>NaOH <b>な</b>","NH₃(アンモニア)"],["2価","H₂SO₄(硫酸) <b>竜</b>","H₂CO₃(炭酸)<br>(COOH)₂(シュウ酸)<br>H₂S(硫化水素)","Ba(OH)₂ <b>バ</b><br>Ca(OH)₂ <b>か</b>","Mg(OH)₂<br>Cu(OH)₂"],["3価","―","H₃PO₄(リン酸)","―","Fe(OH)₃"]],["","",""])+
  '<p class="shn">強い = 電離度が 1 に近い(ほぼ完全に電離)。価数 = 1 分子が出せる H⁺ の数、または受け取れる H⁺ の数(OH⁻ の数)。<b>強弱と価数は別のこと</b>(例: 硫酸は強酸で2価、酢酸は弱酸で1価)。</p>'},
{t:"指示薬の変色域と色",sub:"第14・15回",
 html:SHT2("#8A6FD0",{cw:[2,3]},["指示薬","変色域 (pH)","酸性側の色","塩基性側の色","おもな使いどころ"],[
  ["メチルオレンジ","3.1 〜 4.4","赤","黄","強酸 + 弱塩基の滴定"],["ブロモチモールブルー (BTB)","6.0 〜 7.6","黄","青(中性は緑)","中性付近の確認"],["フェノールフタレイン","8.0 〜 9.8","無色","赤","弱酸 + 強塩基の滴定"],["リトマス紙","(約 5 〜 8)","青 → 赤","赤 → 青","酸性・塩基性の判定"]])+
  '<p class="shn">強酸 + 強塩基の滴定では、どちらの指示薬も使える。変色域が、滴定曲線の垂直な部分に重なることが条件。</p>'},
{t:"塩の分類と水溶液の性質",sub:"第15回で紹介",
 html:SHT2("#3FA57A",{},["塩","分類(化学式の形)","もとの酸 + 塩基","水溶液の性質"],[
  ["NaCl","正塩","強酸 + 強塩基","中性"],["Na₂SO₄","正塩","強酸 + 強塩基","中性"],["NH₄Cl","正塩","強酸 + 弱塩基","酸性"],["CuSO₄","正塩","強酸 + 弱塩基","酸性"],["CH₃COONa","正塩","弱酸 + 強塩基","塩基性"],["Na₂CO₃","正塩","弱酸 + 強塩基","塩基性"],
  ["NaHSO₄","酸性塩","強酸 + 強塩基","酸性"],["NaHCO₃","酸性塩","弱酸 + 強塩基","弱い塩基性"],["MgCl(OH)","塩基性塩","強酸 + 弱塩基","(水に溶けにくい)"]],["","","","","","","a","a","b"])+
  '<p class="shn">分類: 酸の H が残る → 酸性塩 ・ H も OH も残らない → 正塩 ・ 塩基の OH が残る → 塩基性塩。<br>水溶液の性質は、分類とは別で、もとの酸・塩基の強いほうの性質が現れる(NaHSO₄ は例外的に酸性)。</p>'},
{t:"遊離反応のまとめ",sub:"補15-2",
 html:SHT2("#E8793B",{},["反応","規則","例","起こる理由"],[
  ["弱酸の遊離","弱酸の塩 + 強酸 → 弱酸 + 強酸の塩","CH₃COONa + HCl → CH₃COOH + NaCl<br>NaHCO₃ + HCl → NaCl + H₂O + CO₂↑<br>FeS + H₂SO₄ → FeSO₄ + H₂S↑","弱酸は H⁺ と結びついてもどりやすい"],
  ["弱塩基の遊離","弱塩基の塩 + 強塩基 → 弱塩基 + 強塩基の塩","NH₄Cl + NaOH → NH₃ + H₂O + NaCl<br>2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑","弱塩基は H⁺ を受け取ったまま電離しにくい"],
  ["揮発性の酸の遊離","揮発性の酸の塩 + 不揮発性の酸(濃硫酸・加熱) → 揮発性の酸↑","NaCl + H₂SO₄ → NaHSO₄ + HCl↑<br>NaNO₃ + H₂SO₄ → NaHSO₄ + HNO₃↑<br>CaF₂ + H₂SO₄ → CaSO₄ + 2HF↑","気体が広がり、エントロピーが増える"]])+
  '<p class="shn">エントロピー = 粒子の散らばり方の多さ。自然に起こる変化は、エントロピーが増える向きに進む(煙が広がるのと同じ)。</p>'}
];
SHIRYO["化学結合"]=[
{t:"化学結合・分子間力・結晶のまとめ",sub:"第8〜11回",
 html:SHT2("#3F7FD0",{},["","結びつくもの","結びつきの正体","例"],[
  ["イオン結合","陽イオン と 陰イオン(金属 + 非金属)","静電気力(クーロン力)","NaCl, MgO, CaCl₂"],
  ["共有結合","非金属原子どうし","電子対の共有","H₂O, CO₂, CH₄, ダイヤモンド"],
  ["金属結合","金属原子どうし","自由電子による結びつき","Fe, Cu, Na, Al"]])+
  '<h4 style="--c:#8A6FD0">分子どうしを引き合わせる力(分子間力)</h4>'+SHT2("#8A6FD0",{},["力","はたらく分子","強さの目安","例・特徴"],[
  ["ファンデルワールス力","すべての分子(無極性分子にも)","弱い ・ 分子が大きい(分子量が大きい)ほど強い","CH₄, I₂ ・ 分子量が大きいほど沸点が高い"],
  ["双極子間の力","極性分子","ファンデルワールス力より少し強い","HCl, H₂S"],
  ["水素結合","F・O・N に結合した H と、別の分子の F・O・N","分子間力の中では強い","HF, H₂O, NH₃ ・ 沸点が異常に高い"]])+
  '<p class="shn">強さの順: 共有結合・イオン結合・金属結合 ≫ 水素結合 &gt; 双極子間の力 &gt; ファンデルワールス力。分子間力は、結合に比べてずっと弱いので、分子結晶は融点が低い。</p>'},
{t:"結晶の4つの分類",sub:"第8〜11回",
 html:SHT2("#2AA198",{},["結晶","構成粒子","結合","融点","電気伝導性","例"],[
  ["イオン結晶","陽イオン・陰イオン","イオン結合","高い","固体: ×(融解・水溶液: ○)","NaCl, CaCO₃"],
  ["共有結合の結晶","原子","共有結合(網目状)","非常に高い","×(黒鉛は ○)","ダイヤモンド, SiO₂, Si"],
  ["分子結晶","分子","分子間力","低い(昇華しやすいものも)","×","H₂O(氷), CO₂(ドライアイス), I₂"],
  ["金属結晶","金属原子 と 自由電子","金属結合","高いものが多い(Hg は液体)","○","Fe, Cu, Na"]])}
];
/* ---- 資料に入れる図(SVG) ---- */
function SF(w,h,b){return '<svg class="shfig" viewBox="0 0 '+w+' '+h+'" role="img" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:'+w+'px;height:auto;display:block;margin:6px auto 14px" font-family="inherit"><defs><marker id="shar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#555"/></marker></defs>'+b+'</svg>';}
function cc(x,y,r,f,t){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="#0004"/>'+(t?'<text x="'+x+'" y="'+(y+5)+'" font-size="'+(r>11?15:12)+'" text-anchor="middle" fill="#fff" font-weight="700">'+t+'</text>':'');}
function tx(x,y,s,z,a,f,w){return '<text x="'+x+'" y="'+y+'" font-size="'+(z||14)+'" text-anchor="'+(a||'middle')+'" fill="'+(f||'currentColor')+'"'+(w?' font-weight="700"':'')+'>'+s+'</text>';}
function rc(x,y,w,h,f,s,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?8:r)+'" fill="'+f+'" stroke="'+(s||'#0005')+'"/>';}
var OR13c="#E8793B",RDc="#D9534F",GRc="#3FA57A",ORc="#E08A3C",BLc="#3D6FD1";
function pill(x,y,w,t,f,z){return rc(x,y,w,24,f||"#E7E4DC","#0004",12)+tx(x+w/2,y+17,t,z||12);}
function ionGrid(cx,cy,n,sp,r){var s="";for(var j=0;j<n;j++)for(var i=0;i<n;i++){var p=(i+j)%2;s+=cc(cx+(i-(n-1)/2)*sp,cy+(j-(n-1)/2)*sp,r,p?GRc:ORc,p?"−":"+");}return s;}
function covPair(x,y){return cc(x,y,9,"#8FA3B8")+cc(x+18,y,9,"#8FA3B8")+'<line x1="'+(x+4)+'" y1="'+y+'" x2="'+(x+14)+'" y2="'+y+'" stroke="#333" stroke-width="2"/>';}
function metalFig(cx,cy,cols,rows,sp,r){var s="",k=0;for(var j=0;j<rows;j++)for(var i=0;i<cols;i++)s+=cc(cx+(i-(cols-1)/2)*sp,cy+(j-(rows-1)/2)*sp*1.3,r,ORc,"+");
  for(j=0;j<rows+1;j++)for(i=0;i<cols;i++){k++;s+='<circle cx="'+(cx+(i-(cols-1)/2)*sp+((j%2)?sp/2.6:-sp/2.6)+(k%3-1)*3)+'" cy="'+(cy+(j-rows/2)*sp*1.3)+'" r="3.6" fill="'+BLc+'"/>';}return s;}
/* A 強酸/弱酸の電離 */
var FA=(function(){var s=tx(180,26,"強酸 HCl(ほぼ全部が電離)",15,0,0,1)+tx(540,26,"弱酸 CH₃COOH(ごく一部だけ電離)",15,0,0,1)+rc(20,40,320,165,"none")+rc(380,40,320,165,"none");
 [[50,80],[130,105],[210,78],[270,125],[75,150],[170,158]].forEach(function(p){s+=cc(p[0],p[1],12,RDc,"H⁺")+cc(p[0]+36,p[1]+20,13,GRc,"Cl⁻");});
 [[400,62],[500,78],[600,62],[420,116],[540,126],[620,112],[430,168]].forEach(function(p){s+=pill(p[0],p[1],68,"CH₃COOH");});
 s+=pill(520,166,66,"CH₃COO⁻","#CDE9DC")+cc(626,178,12,RDc,"H⁺");
 s+=cc(250,232,9,RDc)+tx(264,237,"H⁺(酸性のもと)",13,"start")+cc(420,232,9,GRc)+tx(434,237,"陰イオン",13,"start")+tx(580,237,"電離度 α = 電離した分子数 ÷ 溶けた分子数",13,"start");
 return SF(720,248,s);})();
/* B 指示薬の変色域 */
var FB=(function(){var X=function(p){return 40+p*640/14;},s='<defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#E8564A"/><stop offset=".5" stop-color="#8CCB7E"/><stop offset="1" stop-color="#4A6FD1"/></linearGradient></defs>';
 s+=tx(X(2),24,"酸性",15,0,0,1)+tx(X(7),24,"中性",15,0,0,1)+tx(X(12),24,"塩基性",15,0,0,1)+'<rect x="40" y="34" width="640" height="22" rx="6" fill="url(#phg)"/>';
 for(var i=0;i<=14;i++)s+='<line x1="'+X(i)+'" y1="56" x2="'+X(i)+'" y2="62" stroke="currentColor"/>'+tx(X(i),78,i,13);
 s+=tx(40,98,"pH",12,"start");
 [["メチルオレンジ 赤→黄",3.1,4.4,"#E53935","#F2D12E"],["BTB 黄→青",6.0,7.6,"#F2D12E","#3D6FD1"],["フェノールフタレイン 無色→赤",8.0,9.8,"#FFFFFF","#D6336C"]].forEach(function(a,k){var y=108+k*34,m=(X(a[1])+X(a[2]))/2;
  s+='<line x1="'+X(a[1])+'" y1="56" x2="'+X(a[1])+'" y2="'+(y+9)+'" stroke="#8885" stroke-dasharray="3 3"/><line x1="'+X(a[2])+'" y1="56" x2="'+X(a[2])+'" y2="'+(y+9)+'" stroke="#8885" stroke-dasharray="3 3"/>';
  s+='<rect x="'+X(a[1])+'" y="'+y+'" width="'+(m-X(a[1]))+'" height="18" fill="'+a[3]+'" stroke="#0005"/><rect x="'+m+'" y="'+y+'" width="'+(X(a[2])-m)+'" height="18" fill="'+a[4]+'" stroke="#0005"/>';
  s+=tx(a[2]>7?X(a[1])-8:X(a[2])+8,y+14,a[0]+"("+a[1]+"〜"+a[2]+")",13,a[2]>7?"end":"start");});
 return SF(720,222,s);})();
/* C 塩の液性 2×2 */
var FC=(function(){var s=tx(285,24,"強酸からできた塩",14,0,0,1).replace('x="285"','x="285"')+tx(555,24,"弱酸からできた塩",14,0,0,1)+tx(285,42,"(HCl・H₂SO₄ など)",12)+tx(555,42,"(CH₃COOH・H₂CO₃ など)",12);
 var cell=function(x,y,f,a,b){return rc(x,y,262,82,f)+tx(x+131,y+34,a,22,0,0,1)+tx(x+131,y+62,b,14);};
 s+=rc(10,52,130,82,"#EEE")+tx(75,88,"強塩基と",14,0,0,1)+tx(75,108,"(NaOH など)",12)+rc(10,142,130,82,"#EEE")+tx(75,178,"弱塩基と",14,0,0,1)+tx(75,198,"(NH₃ など)",12);
 s+=cell(150,52,"#DDF0DD","中性","NaCl")+cell(420,52,"#D6E4F7","塩基性","CH₃COONa")+cell(150,142,"#F9D9DC","酸性","NH₄Cl")+cell(420,142,"#ECECEC","ほぼ中性","CH₃COONH₄");
 s+=tx(360,252,"強いほうのもとの酸・塩基の性質が、水溶液に現れる",14,0,0,1);
 return SF(720,264,s);})();
/* D 遊離のしくみ */
var FD=(function(){var s=rc(20,70,170,52,"#E7E4DC")+tx(105,102,"弱酸の塩 CH₃COO⁻Na⁺",13)+tx(207,102,"+",20)+rc(225,70,140,52,"#F9D9DC")+tx(295,102,"強酸 H⁺Cl⁻",14)+'<line x1="378" y1="96" x2="430" y2="96" stroke="#555" stroke-width="2" marker-end="url(#shar)"/>'+rc(440,70,130,52,"#E7E4DC")+tx(505,102,"弱酸 CH₃COOH",13)+tx(585,102,"+",20)+rc(600,70,100,52,"#DDF0DD")+tx(650,102,"強酸の塩 NaCl",12);
 s+='<path d="M285 66 Q190 14 100 66" fill="none" stroke="#B03060" stroke-width="2.4" marker-end="url(#shar)"/>'+tx(190,24,"H⁺ を渡す",14,0,"#B03060",1);
 s+=tx(360,160,"強い酸は H⁺ を出しやすい → 弱酸のイオンは H⁺ を受け取って、もとの弱酸(分子)にもどる",14)+tx(360,184,"弱塩基の遊離も同じ(NH₄⁺ が H⁺ を強塩基の OH⁻ にわたし NH₃ になる)",14);
 return SF(720,200,s);})();
/* E 3つの結合 */
var FE=(function(){var s=tx(120,24,"イオン結合",16,0,0,1)+tx(360,24,"共有結合",16,0,0,1)+tx(600,24,"金属結合",16,0,0,1);
 s+=ionGrid(120,110,3,44,16)+tx(120,196,"陽イオン と 陰イオンが",13)+tx(120,214,"静電気力で引き合う",13);
 s+=cc(334,100,32,"#8FA3B880")+cc(386,100,32,"#8FA3B880")+cc(360,90,6,RDc)+cc(360,110,6,RDc)+'<line x1="360" y1="116" x2="360" y2="150" stroke="#555" marker-end="url(#shar)"/>'+tx(360,166,"共有電子対",14,0,RDc,1)+tx(360,196,"非金属の原子どうしが",13)+tx(360,214,"電子を出し合って共有する",13);
 s+=metalFig(600,88,4,2,40,15)+tx(600,150,"● 自由電子",13,0,BLc,1)+tx(600,196,"金属の陽イオンの間を",13)+tx(600,214,"自由電子が動きまわる",13);
 return SF(720,232,s);})();
var FE2=(function(){var s=tx(360,22,"結びつきの強さ(目安)",15,0,0,1),B=[["ファンデルワールス力",16,"#BFD3F2"],["双極子間の力",36,"#90B1E6"],["水素結合",62,"#5E8CD6"],["共有・イオン・金属結合",110,"#2B5AB5"]];
 B.forEach(function(b,i){var x=40+i*170;s+=rc(x,140-b[1],110,b[1],b[2])+tx(x+55,160,b[0],i==3?12:13);});
 s+=tx(40,186,"分子間力(分子どうしの引力)",12,"start")+tx(360,186,"",12)+tx(680,186,"化学結合(原子やイオンを結ぶ)",12,"end");
 return SF(720,196,s);})();
/* F 結晶 */
var FF=(function(){var s=tx(90,22,"イオン結晶",15,0,0,1)+tx(270,22,"共有結合の結晶",15,0,0,1)+tx(450,22,"分子結晶",15,0,0,1)+tx(630,22,"金属結晶",15,0,0,1);
 s+=ionGrid(90,90,3,34,13);
 for(var j=0;j<3;j++)for(var i=0;i<3;i++){var x=240+i*30,y=60+j*30;if(i<2)s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+30)+'" y2="'+y+'" stroke="#333" stroke-width="2"/>';if(j<2)s+='<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+30)+'" stroke="#333" stroke-width="2"/>';}
 for(j=0;j<3;j++)for(i=0;i<3;i++)s+=cc(240+i*30,60+j*30,9,"#8FA3B8");
 [[415,60],[455,56],[420,90],[462,95],[418,122],[458,125]].forEach(function(p){s+=covPair(p[0],p[1]);});
 s+=metalFig(630,92,3,2,36,13);
 s+=tx(90,160,"イオン",13)+tx(270,160,"原子(網目状)",13)+tx(450,160,"分子(弱い分子間力)",13)+tx(630,160,"金属原子 + 自由電子",13);
 return SF(720,174,s);})();

SHIRYO["物質の変化"][1].html=FB+SHIRYO["物質の変化"][1].html;
SHIRYO["物質の変化"][2].html=FC+SHIRYO["物質の変化"][2].html;
SHIRYO["物質の変化"][3].html=FD+SHIRYO["物質の変化"][3].html;

SHIRYO["物質の変化"].push({t:"酸化数の決め方と酸化数の増減",sub:"第16回で紹介",html:(function(){var X=[120,290,460,630],Y=[220,180,114,68],L=[["H₂S","−2"],["S","0"],["SO₂","+4"],["H₂SO₄","+6"]],s=tx(40,26,"硫黄 S の酸化数",14,"start","currentColor",1);
 L.forEach(function(l,i){s+=rc(X[i]-62,Y[i]-22,124,44,["#D6E4F7","#E6E6E6","#FBE3CC","#F9D0CC"][i],["#3F7FD0","#888","#E8793B","#D0453A"][i])+tx(X[i],Y[i]+7,l[0],18,0,0,1)+tx(X[i],Y[i]+40,l[1],15,0,["#3F7FD0","#666","#E8793B","#D0453A"][i],1);if(i<3)s+='<line x1="'+(X[i]+62)+'" y1="'+(Y[i]-4)+'" x2="'+(X[i+1]-64)+'" y2="'+(Y[i+1]+6)+'" stroke="#D0453A" stroke-width="2.4" marker-end="url(#shar)"/>';});
 s+=tx(360,276,"酸化数が増える = 酸化(電子を失う)  ・  減る = 還元(電子を受け取る)",14,0,0,1);
 return SF(720,290,s)+SHT2("#E8793B",{},["決まり","内容","例"],[["①","単体の原子 → 0","H₂, Cu, O₂ の原子"],["②","単原子イオン → イオンの電荷","Na⁺ は +1、Cl⁻ は −1、Mg²⁺ は +2"],["③","化合物では総和 = 0(多原子イオンでは総和 = 電荷)","H₂O: (+1)×2 + (−2) = 0 ／ SO₄²⁻: S + (−2)×4 = −2 → S = +6"],["④","H は +1、O は −2","例外: H₂O₂ の O は −1、NaH の H は −1"],["⑤","アルカリ金属 +1、アルカリ土類金属 +2","Na, K は +1 ／ Mg, Ca は +2"]]);})()},
{t:"おもな酸化剤・還元剤と半反応式",sub:"第16回で紹介",html:'<h4 style="--c:#3F7FD0">酸化剤(相手を酸化する・自分は還元される)</h4>'+SHT2("#3F7FD0",{cw:[2],eq:[1]},["物質","半反応式","変化の色など"],[["過マンガン酸カリウム KMnO₄(硫酸酸性)","MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","赤紫色 → ほぼ無色"],["二クロム酸カリウム K₂Cr₂O₇(硫酸酸性)","Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O","橙赤色 → 緑色"],["過酸化水素 H₂O₂","H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O","(還元剤にもなる)"],["二酸化硫黄 SO₂(相手が H₂S など)","SO₂ + 4H⁺ + 4e⁻ → S + 2H₂O","(ふつうは還元剤)"],["塩素 Cl₂","Cl₂ + 2e⁻ → 2Cl⁻","黄緑色 → 無色"],["濃硝酸 HNO₃","HNO₃ + H⁺ + e⁻ → NO₂ + H₂O","赤褐色の気体 NO₂ が出る"]])+
 '<h4 style="--c:#D0453A">還元剤(相手を還元する・自分は酸化される)</h4>'+SHT2("#D0453A",{cw:[2],eq:[1]},["物質","半反応式","変化の色など"],[["シュウ酸 (COOH)₂","(COOH)₂ → 2CO₂ + 2H⁺ + 2e⁻","無色 → 無色(CO₂ の気体が出る)"],["過酸化水素 H₂O₂","H₂O₂ → O₂ + 2H⁺ + 2e⁻","無色 → 無色(O₂ の気体が出る)"],["二酸化硫黄 SO₂","SO₂ + 2H₂O → SO₄²⁻ + 4H⁺ + 2e⁻","無色 → 無色(硫酸イオンになる)"],["硫化水素 H₂S","H₂S → S + 2H⁺ + 2e⁻","無色 → 白濁(S の粒が出る)"],["鉄(Ⅱ)イオン Fe²⁺","Fe²⁺ → Fe³⁺ + e⁻","淡緑色 → 黄褐色"],["ヨウ化物イオン I⁻","2I⁻ → I₂ + 2e⁻","無色 → 褐色(デンプンで青紫)"],["亜鉛 Zn","Zn → Zn²⁺ + 2e⁻","灰色 → 無色(Zn²⁺)"]])+
 '<p class="shn">半反応式のつくり方: ① 反応物と生成物を書く → ② O を H₂O で合わせる → ③ H を H⁺ で合わせる → ④ 電荷を e⁻ で合わせる。</p>'});

SHIRYO["物質の変化"].push({t:"イオン化列と金属の反応性",sub:"第17回で紹介",html:(function(){var G4=["#E8793B","#C9A227","#3F7FD0","#888"],M=[["Li",0],["K",0],["Ca",0],["Na",0],["Mg",1],["Al",1],["Zn",1],["Fe",1],["Ni",1],["Sn",1],["Pb",1],["H₂",3],["Cu",2],["Hg",2],["Ag",2],["Pt",2],["Au",2]],s="";
 M.forEach(function(m,i){s+=rc(10+i*41,30,37,40,"#fff",G4[m[1]],8)+tx(28.5+i*41,56,m[0],15,0,0,1);});
 s+='<line x1="30" y1="96" x2="690" y2="96" stroke="#E8793B" stroke-width="2.6" marker-end="url(#shar)"/>'+tx(24,24,"大",14,"start","#D0453A",1)+tx(700,24,"小",14,"end","#3F7FD0",1)+tx(360,118,"イオン化傾向(大 → 小)",13)+tx(360,150,"リッチに貸そうかな、まああてにすんな、ひどすぎる借金",15,0,0,1);
 return SF(720,168,s)+SHT2("#C9A227",{},["金属","空気中","水","酸"],[["Li K Ca Na","常温ですぐ酸化","常温の水と反応(H₂)","希酸に溶けて H₂"],["Mg","加熱で酸化","熱水と反応","希酸に溶けて H₂"],["Al Zn Fe","加熱で酸化(Al・Zn は表面に酸化被膜)","高温の水蒸気と反応","希酸に溶けて H₂(Al は濃硝酸で不動態)"],["Ni Sn Pb","強熱で酸化","反応しない","希酸に溶けて H₂(Pb は PbCl₂・PbSO₄ ができ溶けにくい)"],["Cu Hg Ag","強熱で酸化(Ag は酸化されない)","反応しない","硝酸・熱濃硫酸に溶ける"],["Pt Au","酸化されない","反応しない","王水にだけ溶ける"]])+
 '<p class="shn">例: 2Na + 2H₂O → 2NaOH + H₂ ・ Zn + 2HCl → ZnCl₂ + H₂ ・ Cu + 4HNO₃(濃) → Cu(NO₃)₂ + 2NO₂ + 2H₂O ・ Zn + Cu²⁺ → Zn²⁺ + Cu<br>王水 = 濃硝酸 : 濃塩酸 = 1 : 3(体積比)</p>';})()});

SHIRYO["物質の変化"].push({t:"金属は何で溶ける? 境界のまとめ",sub:"第17回で紹介",c:"#8A6FD0",html:(function(){var G4=["#E8793B","#C9A227","#3F7FD0","#888"],M=[["Li",0],["K",0],["Ca",0],["Na",0],["Mg",1],["Al",1],["Zn",1],["Fe",1],["Ni",1],["Sn",1],["Pb",1],["H₂",3],["Cu",2],["Hg",2],["Ag",2],["Pt",2],["Au",2]],R=[["常温の水(Na まで)",3,"#E8793B"],["熱水(Mg まで)",4,"#E8A23B"],["高温の水蒸気(Fe まで)",7,"#C9A227"],["希塩酸・希硫酸(Pb まで)",10,"#6DAA4A"],["硝酸・熱濃硫酸(Ag まで)",14,"#3F7FD0"],["王水(Au まで・すべて)",16,"#8A6FD0"]],s="",x0=14,w=36,st=40.5;
 M.forEach(function(m,i){s+=rc(x0+i*st,10,w,38,"#fff",G4[m[1]],8)+tx(x0+i*st+w/2,35,m[0],15,0,0,1);});
 R.forEach(function(r,i){var y=66+i*34,e=x0+r[1]*st+w;s+='<rect x="'+x0+'" y="'+y+'" width="'+(e-x0)+'" height="27" rx="8" fill="'+r[2]+'" fill-opacity=".25" stroke="'+r[2]+'" stroke-width="2"/><line x1="'+e+'" y1="52" x2="'+e+'" y2="'+(y+27)+'" stroke="'+r[2]+'" stroke-width="2.2" stroke-dasharray="4 3"/>'+tx(x0+8,y+19,r[0],13,"start");});
 s+=tx(360,286,"右の金属ほど、強い条件(より酸化力の強いもの)でないと溶けない",14,0,0,1);
 return SF(720,298,s)+SHT2("#8A6FD0",{},["境界","ここまでの金属が反応・溶解","反応のようす"],[["常温の水","Li K Ca Na","2Na + 2H₂O → 2NaOH + H₂↑"],["熱水","+ Mg","Mg + 2H₂O → Mg(OH)₂ + H₂↑"],["高温の水蒸気","+ Al Zn Fe","3Fe + 4H₂O(気) → Fe₃O₄ + 4H₂"],["希塩酸・希硫酸","+ Ni Sn Pb","Zn + 2HCl → ZnCl₂ + H₂↑(Pb は PbCl₂・PbSO₄ ができ溶けにくい)"],["硝酸・熱濃硫酸","+ Cu Hg Ag","Cu + 2H₂SO₄ → CuSO₄ + SO₂↑ + 2H₂O"],["王水","+ Pt Au","Au + HNO₃ + 4HCl → H[AuCl₄] + NO + 2H₂O"]])+'<p class="shn">例外: Al・Fe・Ni は濃硝酸中で不動態になり溶けない。Al・Zn は酸にも強塩基にも溶ける(両性金属)。</p>';})()});

SHIRYO["物質の変化"].push({t:"標準電極電位の表",sub:"補17",c:"#3F7FD0",html:'<h4 style="--c:#D0453A">金属(Mⁿ⁺ + ne⁻ → M)</h4>'+SHT2("#D0453A",{},["金属","半反応式","E° (V)","水・酸との反応"],[["Li","Li⁺ + e⁻ → Li","−3.04","常温の水と反応"],["K","K⁺ + e⁻ → K","−2.93","常温の水と反応"],["Ca","Ca²⁺ + 2e⁻ → Ca","−2.87","常温の水と反応"],["Na","Na⁺ + e⁻ → Na","−2.71","常温の水と反応"],["Mg","Mg²⁺ + 2e⁻ → Mg","−2.37","熱水と反応"],["Al","Al³⁺ + 3e⁻ → Al","−1.66","高温の水蒸気と反応"],["Zn","Zn²⁺ + 2e⁻ → Zn","−0.76","高温の水蒸気と反応"],["Fe","Fe²⁺ + 2e⁻ → Fe","−0.44","高温の水蒸気と反応"],["Ni","Ni²⁺ + 2e⁻ → Ni","−0.26","希酸に溶ける"],["Sn","Sn²⁺ + 2e⁻ → Sn","−0.14","希酸に溶ける"],["Pb","Pb²⁺ + 2e⁻ → Pb","−0.13","希酸に溶ける(難溶性の塩に注意)"],["H₂(基準)","2H⁺ + 2e⁻ → H₂","0.00","基準(0 V)"],["Cu","Cu²⁺ + 2e⁻ → Cu","+0.34","硝酸・熱濃硫酸に溶ける"],["Ag","Ag⁺ + e⁻ → Ag","+0.80","硝酸・熱濃硫酸に溶ける"],["Hg","Hg²⁺ + 2e⁻ → Hg","+0.85","基準(0 V)"],["Pt","Pt²⁺ + 2e⁻ → Pt","+1.18","王水に溶ける"],["Au","Au³⁺ + 3e⁻ → Au","+1.50","王水に溶ける"]],null,0)+'<h4 style="--c:#3F7FD0">おもな酸化剤(酸性水溶液中)</h4>'+SHT2("#3F7FD0",{eq:[1]},["酸化剤","半反応式","E° (V)"],[["過酸化水素","H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O","+1.78"],["過マンガン酸イオン","MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","+1.51"],["塩素","Cl₂ + 2e⁻ → 2Cl⁻","+1.36"],["二クロム酸イオン","Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O","+1.33"],["酸素","O₂ + 4H⁺ + 4e⁻ → 2H₂O","+1.23"],["鉄(Ⅲ)イオン","Fe³⁺ + e⁻ → Fe²⁺","+0.77"],["ヨウ素","I₂ + 2e⁻ → 2I⁻","+0.54"]])+'<p class="shn">電位が大きい酸化剤は、電位が小さい還元剤を酸化できる。値は代表的な標準電極電位(25 ℃)。Pb(難溶性の塩)・Al(酸化被膜)など、電位からの予想とずれる例もある。</p>'});
SHIRYO["化学結合"][0].html=FE+SHIRYO["化学結合"][0].html.replace('<h4 style="--c:#8A6FD0">分子どうしを引き合わせる力(分子間力)</h4>','<h4 style="--c:#8A6FD0">分子どうしを引き合わせる力(分子間力)</h4>'+FE2);
SHIRYO["化学結合"][1].html=FF+SHIRYO["化学結合"][1].html;

(function(){var K=SHIRYO["物質の変化"],C=["#D0453A","#8A6FD0","#3FA57A","#E8793B","#E8793B","#3F7FD0","#C9A227","#8A6FD0","#3F7FD0"],i;for(i=0;i<K.length;i++)K[i].c=C[i]||"#3F7FD0";var B=SHIRYO["化学結合"];B[0].c="#3F7FD0";if(B[1])B[1].c="#2AA198";})();
(function(){var B=SHIRYO["化学結合"];B[0].html+='<h4 style="--c:#2AA198">結晶の4つの分類</h4>'+B[1].html;B.splice(1,1);B[0].c="#3F7FD0";})();

/* ---- 第21回: 化学の基本法則のまとめ(章「身近な化学」) ---- */
SHIRYO["身近な化学"]=SHIRYO["身近な化学"]||[];
SHIRYO["身近な化学"].push({t:"化学の基本法則のまとめ",sub:"第21回で紹介",c:"#E8793B",html:(function(){
  var T=[["1774","ラボアジエ","質量保存の法則","#3F7FD0"],["1799","プルースト","定比例の法則","#E8793B"],["1803","ドルトン","倍数比例の法則・原子説","#3FA57A"],["1808","ゲーリュサック","気体反応の法則","#8A6FD0"],["1811","アボガドロ","分子説・アボガドロの法則","#D0453A"]],s="",i;
  for(i=0;i<5;i++){var x=8+i*144,c=T[i][3];s+=rc(x,40,136,96,c+"22",c)+tx(x+68,62,T[i][0],15,0,c,1)+tx(x+68,86,T[i][1],14,0,0,1)+tx(x+68,112,T[i][2].length>9?T[i][2].slice(0,T[i][2].indexOf("・")>0?T[i][2].indexOf("・"):9):T[i][2],12,0,"#555");
    if(T[i][2].indexOf("・")>0)s+=tx(x+68,128,T[i][2].slice(T[i][2].indexOf("・")+1),12,0,"#555");
    if(i<4)s+='<path d="M'+(x+137)+' 88 h6" stroke="#555" stroke-width="2.4" marker-end="url(#shar)"/>';}
  s+=tx(360,22,"基本法則が見つかった順",14,0,0,1)+rc(8,160,704,44,"#FDF1E7","#E8793B")+tx(360,188,"これらの法則を説明するために、ドルトンの原子説と、アボガドロの分子説が生まれた",14,0,0,1);
  return SF(720,214,s)+SHT2("#E8793B",{},["法則","内容","例"],[
   ["質量保存の法則","化学変化の前後で、物質全体の質量の総和は変わらない","Mg 3.0 g + O 2.0 g → MgO 5.0 g"],
   ["定比例の法則","化合物の成分元素の質量比は、いつも一定","H₂O: H : O = 1 : 8 ／ CO₂: C : O = 3 : 8 ／ CuO: Cu : O = 4 : 1 ／ MgO: Mg : O = 3 : 2"],
   ["倍数比例の法則","同じ2元素からなる化合物が複数あるとき、一方の一定質量と結びつく他方の質量は、簡単な整数比","C 12 g と結びつく O は、CO で 16 g、CO₂ で 32 g → 1 : 2"],
   ["気体反応の法則","気体どうしが反応するとき、体積の比は簡単な整数比","H₂ + Cl₂ → 2HCl: 体積比 1 : 1 : 2"],
   ["アボガドロの法則","同温・同圧・同体積の気体には、種類によらず同数の分子が含まれる","体積比 = 分子数の比 = 反応式の係数の比"],
   ["原子説(ドルトン)","物質は、これ以上分けられない原子からできている","質量保存・定比例・倍数比例を説明"],
   ["分子説(アボガドロ)","気体は、いくつかの原子が結びついた分子からできている","H₂ と Cl₂ から 2HCl: 気体反応の法則を説明"]])+
   '<p class="shn">反応の前後で原子の組みかえだけが起こり、原子の種類と数は変わらない。だから質量の総和も変わらない(質量保存の法則)。</p>';})()});
/* ========== 補9 共有結合の結晶【発展・補足】(ダイヤモンド・黒鉛・二酸化ケイ素) ========== */
var DT=[[-.8,-.6],[.8,-.6],[-.55,.8],[.55,.8]],DI=[[.8,.6],[-.8,.6],[.55,-.8],[-.55,-.8]];
/* ダイヤモンド型の網目。level0=中心, 1=となり, 2=そのとなり。tm=[t1,t2] 各段階の出現時刻 */
function dnet(cx,cy,u,tm,col,lab,rr){
  var bonds="",atoms="",i,j;
  function ball2(x,y,r,t,f){return ion(x.toFixed(1),y.toFixed(1),r,lab,col,t,f);}
  for(i=0;i<4;i++){
    var x1=cx+DT[i][0]*u,y1=cy+DT[i][1]*u;
    bonds+=line1(cx,cy,x1.toFixed(1),y1.toFixed(1),tm[0]+i*.4,"#7C8B90",3.4);
    for(j=0;j<4;j++){if(j===i)continue;
      var x2=x1+DI[j][0]*u,y2=y1+DI[j][1]*u;
      bonds+=line1(x1.toFixed(1),y1.toFixed(1),x2.toFixed(1),y2.toFixed(1),tm[1]+i*.3,"#9AA5AB",2.6);
      atoms+=ball2(x2,y2,rr[2],tm[1]+i*.3+.2,rr[2]*.95);}
    atoms+=ball2(x1,y1,rr[1],tm[0]+i*.4+.2,rr[1]*.95);}
  return bonds+atoms+ball2(cx,cy,rr[0],tm[0]-.4,rr[0]*.95);}
/* 黒鉛のハチの巣(平面図)。tm=[中心の環, まわりの環] */
function hnet(cx,cy,L,tm,r){
  var C=[[0,0,0],[0,52,1],[0,-52,1],[45,26,1],[45,-26,1],[-45,26,1],[-45,-26,1]],seen={},V=[],E="",k=L,o="",i;
  C.forEach(function(c){var t=tm[c[2]],q,a,b;
    for(q=0;q<6;q++){a=[(c[0]+30*Math.cos(q*Math.PI/3))*k,(c[1]+30*Math.sin(q*Math.PI/3))*k];
      b=[(c[0]+30*Math.cos((q+1)*Math.PI/3))*k,(c[1]+30*Math.sin((q+1)*Math.PI/3))*k];
      var ka=Math.round(a[0])+","+Math.round(a[1]),kb=Math.round(b[0])+","+Math.round(b[1]),ke=ka<kb?ka+"|"+kb:kb+"|"+ka;
      if(!seen[ke]){seen[ke]=1;E+=line1((cx+a[0]).toFixed(1),(cy+a[1]).toFixed(1),(cx+b[0]).toFixed(1),(cy+b[1]).toFixed(1),t,"#7C8B90",3);}
      if(!seen[ka]){seen[ka]=1;V.push([cx+a[0],cy+a[1],t]);}
      if(!seen[kb]){seen[kb]=1;V.push([cx+b[0],cy+b[1],t]);}}});
  V.forEach(function(v){o+=G(v[2]+.2,'<circle cx="'+v[0].toFixed(1)+'" cy="'+v[1].toFixed(1)+'" r="'+r+'" style="fill:#AEB6BC;stroke:var(--ink);stroke-width:1.2"/>');});
  return {svg:E+o,V:V};}
function bulbI(x,y,t,on){return '<rect x="'+(x-9)+'" y="'+(y+14)+'" width="18" height="12" rx="3" style="fill:#7C8B90"/><circle cx="'+x+'" cy="'+y+'" r="18" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>'+G(on,'<circle cx="'+x+'" cy="'+y+'" r="18" style="fill:#FFE27A;stroke:#E8A81C;stroke-width:2.4"/>');}
var L9S=[
{d:6,caps:[[0,"第9回の補足です。共有結合の結晶について、学びます。"]],svg:title1("共有結合の結晶 ダイヤモンド・黒鉛・二酸化ケイ素")},
/* 1 共有結合の結晶とは */
{d:54,caps:[[0,"共有結合でできた物質には分子をつくらないものがあります。"],[8,"水や二酸化炭素のような分子は原子が数個だけ結びついた、小さな粒子です。粒子どうしは弱い力でゆるくくっついているだけです。"],[20,"いっぽう、共有結合の結晶では原子が共有結合で、次々とつながって、全体が一つの巨大な粒子のようになっています。"],[32,"分子というまとまりがないので組成式で表します。ダイヤモンド C、黒鉛 C、ケイ素 Si、二酸化ケイ素 SiO₂ などです。"],[44,"結晶全体の共有結合を切らないと融けません。そのため、融点が非常に高く、硬いものが多くなります。"]],
 svg:function(){var o="";
  o+=tt(205,66,"分子",.6,22,"nm")+tt(600,66,"共有結合の結晶",.6,22,"nm");
  o+=G(.5,'<line x1="400" y1="52" x2="400" y2="276" style="stroke:var(--muted);stroke-width:1.6;stroke-dasharray:6 6"/>');
  [[100,150,8.5],[230,215,9],[310,135,9.5]].forEach(function(p,i){o+=ballM("H2O",p[0],p[1],1.7,9+i*.5);});
  o+=G(14,'<line x1="132" y1="162" x2="205" y2="196" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:4 5"/><line x1="256" y1="196" x2="290" y2="160" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:4 5"/>');
  o+=tt(205,262,"小さな粒子(H₂O)・粒子どうしは弱い力",14,15,"cl");
  o+=dnet(600,176,36,[20,23],"#AEB6BC","C",[11,9,7.5]);
  o+=tt(600,262,"原子がすべて共有結合でつながる",25,15,"cl");
  [["ダイヤモンド C",470,112],["黒鉛 C",572,88],["Si",650,56],["SiO₂",722,76]].forEach(function(p,i){var t=32+i*.8;
    o+=G(t,'<rect x="'+(p[1]-p[2]/2)+'" y="278" width="'+p[2]+'" height="26" rx="13" style="fill:var(--accent);opacity:.16"/>')+tt(p[1],297,p[0],t+.2,14,"hv");});
  o+=tt(640,248,"",44,1,"cl");
  o+=G(44,'<rect x="420" y="46" width="360" height="0" style="fill:none"/>')+tt(600,100,"",44,1,"cl");
  o+=G(44,tt(710,92,"共有結合を",44,15,"hv")+tt(710,112,"全部切る",44,15,"hv")+tt(710,132,"→ 融点 高い",44,15,"hv"));
  return o;}},
/* 2 ダイヤモンド */
{d:64,caps:[[0,"ダイヤモンドは炭素原子だけでできた、共有結合の結晶です。"],[8,"炭素原子は最外殻電子が4個です。この4個を使って、ほかの炭素原子4個と共有結合します。"],[20,"4個の炭素原子は中心の炭素原子を囲む、正四面体の頂点の位置にあります。"],[32,"その4個の炭素原子もそれぞれ、ほかの3個の炭素原子と結合します。これがどこまでも続いています。"],[46,"すべての結合が強く、向きも決まっているのでダイヤモンドは、非常に硬いです。電子は結合に使われて、動けないので電気も通しません。"]],
 svg:function(){var o="";
  o+=dnet(200,180,64,[10,33],"#AEB6BC","C",[14,12,9]);
  o+=G(21,'<polygon points="149,142 251,142 235,231 165,231" style="fill:var(--accent);opacity:.16;stroke:var(--accent);stroke-width:2.2;stroke-dasharray:6 4"/>');
  o+=tt(200,300,"",21,1,"cl");
  o+=tt(610,64,"炭素原子 C",8,18,"nm")+edN(610,112,1.5,"C",4,[8.6,9,9.4,9.8],8.2)+tt(610,160,"最外殻電子 4個",9,16,"cl");
  o+=tt(610,194,"→ 共有結合 4本",14,19,"hv");
  o+=tt(610,226,"4個の C は 正四面体の頂点",21,15,"cl");
  o+=G(46,'<rect x="520" y="244" width="180" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(610,264,"非常に硬い",46.2,16,"hv");
  o+=G(47.5,'<rect x="520" y="278" width="180" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(610,298,"電気を通さない",47.7,16,"hv");
  return o;}}
];
/* 問いかけ: 黒鉛の余る電子 */
askAdd(L9S,ask({ans:"1個 ・ 電気を通す",q:"黒鉛ではC原子1個が3個の C原子と共有結合します。|余る電子は何個でどんな性質を生むでしょう。",cap:"黒鉛では炭素原子1個がほかの炭素原子3個と、共有結合します。炭素の最外殻電子は4個です。結合に使われずに余る電子は何個でどんな性質を生むでしょう。",
 ac:"答えは1個です。結合に使われなかった電子は自由に動けるので黒鉛は電気を通します。",
 figQ:function(r){var cx=190,cy=232,u=50,s="",i,a;
  for(i=0;i<3;i++){a=(-90+120*i)*Math.PI/180;s+=line1(cx,cy,(cx+u*Math.cos(a)).toFixed(1),(cy+u*Math.sin(a)).toFixed(1),.8+i*.3,"#7C8B90",3.4);}
  for(i=0;i<3;i++){a=(-90+120*i)*Math.PI/180;s+=ion((cx+u*Math.cos(a)).toFixed(1),(cy+u*Math.sin(a)).toFixed(1),10,"C","#AEB6BC",1+i*.3,10);}
  s+=ion(cx,cy,13,"C","#AEB6BC",.7,13)+tt(300,206,"最外殻電子 4個",1.6,16,"nm","start")+tt(300,236,"共有結合 3本",2,16,"nm","start");
  return ko(r,s)+G(0,"");},
 figA:function(r){var cx=190,cy=232,u=50,s="",i,a;
  for(i=0;i<3;i++){a=(-90+120*i)*Math.PI/180;s+=line1(cx,cy,(cx+u*Math.cos(a)).toFixed(1),(cy+u*Math.sin(a)).toFixed(1),r,"#7C8B90",3.4)+ion((cx+u*Math.cos(a)).toFixed(1),(cy+u*Math.sin(a)).toFixed(1),10,"C","#AEB6BC",r,10);}
  s+=ion(cx,cy,13,"C","#AEB6BC",r,13);
  s+=G(r+.4,'<g class="jit" style="--d:'+(r+.4)+'s;--mx:26px;--my:0px;--dur:1.1s"><circle cx="'+(cx+34)+'" cy="'+(cy-4)+'" r="6" style="fill:#F0A030;stroke:var(--ink);stroke-width:1.4"/></g>');
  s+=tt(608,196,"4 − 3 = 1個",r+.4,22,"hv")+tt(608,232,"自由に動ける",r+1.6,19,"nm")+tt(608,266,"→ 電気を通す",r+3,21,"hv");
  return s;}}),3);
L9S.splice(L9S.length,0,
/* 4 黒鉛 */
{d:72,caps:[[0,"黒鉛は鉛筆の芯に使われる、炭素だけでできた物質です。"],[9,"黒鉛では炭素原子1個がほかの炭素原子3個と、共有結合しています。結びついた炭素は正六角形の網目をつくり、平らな層になります。"],[24,"炭素の最外殻電子4個のうち、結合に使われたのは3個です。残りの1個が層の中を自由に動きます。"],[38,"この六角形の網を斜めから見てみましょう。平らなシートの上を余った電子が浮かぶように自由に動きます。だから、黒鉛は電気をよく通します。"],[54,"層と層は弱い力で重なっているだけです。層はすべりやすく、はがれやすいので鉛筆で字が書けます。"]],
 svg:function(){var o="",h=hnet(200,180,1,[9,12],7.5),i;
  o+=G(0,"")+'<g class="rot3" style="--d:38s;--dur:4s;--tf:matrix(1,0,-0.6,.45,108,99)">'+h.svg+'</g>';
  o+=tt(200,300,"",9,1,"cl");
  var S="";h.V.forEach(function(v,k){S+='<circle cx="'+(v[0]+9).toFixed(1)+'" cy="'+(v[1]-11).toFixed(1)+'" r="3.2" style="fill:#F0A030;stroke:var(--ink);stroke-width:.8"/>';});
  o+=ko(38,G(24,S));
  var T="";h.V.forEach(function(v,k){var px=v[0]-.6*v[1]+108,py=.45*v[1]+99,sg=k%2?-1:1;
    T+='<ellipse cx="'+px.toFixed(1)+'" cy="'+(py+4).toFixed(1)+'" rx="4" ry="1.8" style="fill:#000;opacity:.16"/>'+'<g class="jit" style="--d:42s;--mx:'+(sg*(10+k%3*5))+'px;--my:'+(-3-k%2*3)+'px;--dur:'+(1.1+k%4*.25).toFixed(2)+'s"><circle cx="'+px.toFixed(1)+'" cy="'+(py-15).toFixed(1)+'" r="3.8" style="fill:#F0A030;stroke:var(--ink);stroke-width:.8"/></g>';});
  o+=G(41.5,T)+a10(105,112,255,112,44,"#E8793B",4)+tt(180,98,"電子が自由に動く",44.4,14,"hv");
  o+=ko(40,tt(200,296,"炭素原子が正六角形の網目をつくる",16,15,"cl"))+tt(200,262,"平らなシート(層)",43,17,"nm");
  /* 右: 説明 → 46s以降は層の図 */
  var R=tt(610,64,"炭素 C",9,18,"nm")+tt(610,100,"最外殻電子 4個",10,16,"cl")+tt(610,142,"結合に使った 3個",24,17,"nm")+tt(610,176,"のこる 1個 ●",25,19,"hv")+tt(610,210,"→ 層の中を 自由に動く",27,16,"nm");
  R+=G(38,bulbI(610,252,38,38.2))+tt(610,290,"電気をよく通す",38.4,16,"hv");
  o+=ko(53.5,R);
  /* 層の図 */
  var Ly=[150,206,262],L="";
  Ly.forEach(function(y,k){var t=54+k*.5,mv=k===0?' class="trv" style="--d:63s;--dur:4s;--mx:46px;--my:0px"':'';
    var P='<polygon points="440,'+(y+12)+' 700,'+(y+12)+' 730,'+(y-12)+' 470,'+(y-12)+'" style="fill:#CFE6D8;stroke:var(--ink);stroke-width:1.6"/>';
    [0,1,2,3,4,5].forEach(function(q){P+='<circle cx="'+(472+q*40)+'" cy="'+(y+(q%2?4:-4))+'" r="5.5" style="fill:#AEB6BC;stroke:var(--ink);stroke-width:1"/>';});
    L+=G(t,k===0?'<g class="trv" style="--d:63s;--dur:4s;--mx:46px;--my:0px">'+P+'</g>':P);});
  o+=L+G(56,'<line x1="420" y1="178" x2="760" y2="178" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 5"/><line x1="420" y1="234" x2="760" y2="234" style="stroke:#E8793B;stroke-width:2;stroke-dasharray:5 5"/>')+tt(610,102,"層と層",54,18,"nm")+tt(610,124,"弱い力で重なるだけ",55,15,"cl");
  o+=G(63,tt(610,298,"層がすべる ・ はがれる",63.2,16,"hv"));
  return o;}},
/* 5 二酸化ケイ素 */
{d:54,caps:[[0,"もう一つの代表的な共有結合の結晶が、二酸化ケイ素 SiO₂ です。水晶や、石英、ガラスの主成分です。"],[10,"ケイ素原子も最外殻電子が4個で炭素と同じように酸素原子4個と、結合します。"],[22,"ところがそれぞれの酸素原子はとなりの別のケイ素原子とも、結合しています。つまり、酸素原子は2個のケイ素原子に共有されています。"],[36,"ケイ素1個に対して、酸素は4個の2分の1で2個になります。だから、組成式はSiO₂ です。"],[46,"ダイヤモンドと同じように硬く、融点が高く、電気を通しません。"]],
 svg:function(){var o="",cx=210,cy=180,u=58,i,B="",A="";
  for(i=0;i<4;i++){var ox=cx+DT[i][0]*u,oy=cy+DT[i][1]*u,sx=cx+DT[i][0]*u*2,sy=cy+DT[i][1]*u*2;
    B+=line1(cx,cy,ox.toFixed(1),oy.toFixed(1),10.5+i*.4,"#7C8B90",3.4);
    A+=ion(ox.toFixed(1),oy.toFixed(1),10,"O","#F0875A",10.7+i*.4,11);
    B+=G(22+i*.4,'<line x1="'+ox.toFixed(1)+'" y1="'+oy.toFixed(1)+'" x2="'+sx.toFixed(1)+'" y2="'+sy.toFixed(1)+'" style="stroke:#7C8B90;stroke-width:3;stroke-linecap:round"/>');
    A+=ion(sx.toFixed(1),sy.toFixed(1),12,"Si","#C9B8E8",22.2+i*.4,12);}
  o+=B+A+ion(cx,cy,16,"Si","#C9B8E8",10,15);
  o+=G(22,'<circle cx="'+(cx+DT[0][0]*u).toFixed(1)+'" cy="'+(cy+DT[0][1]*u).toFixed(1)+'" r="17" style="fill:none;stroke:#E8742A;stroke-width:2.4;stroke-dasharray:4 3"/>');
  o+=tt(610,64,"二酸化ケイ素 SiO₂",.6,19,"nm")+tt(610,92,"水晶 ・ 石英 ・ ガラス",1.2,15,"cl");
  o+=tt(610,138,"O は 2個の Si に共有される",23,16,"hv");
  o+=tt(610,176,"Si 1個あたり",36,16,"cl")+tt(610,204,"O は 4個 × ½ = 2個",36.4,19,"nm");
  o+=G(38.4,'<rect x="500" y="218" width="220" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(610,240,"Si : O = 1 : 2",38.6,18,"hv")+tt(610,276,"組成式 SiO₂",40,22,"hv");
  o+=G(47,'<rect x="470" y="284" width="280" height="26" rx="13" style="fill:var(--accent);opacity:.14"/>')+tt(610,303,"硬い ・ 融点が高い ・ 電気を通さない",47.2,14,"hv");
  return o;}},
/* 6 まとめ */
{d:40,caps:[[0,"補足のまとめです。"],[4,"共有結合の結晶は原子が共有結合で全体につながっているので分子をつくらず、組成式で表します。融点が高く、硬いものが多いです。"],[16,"ダイヤモンドは炭素4本の結合で電気を通しません。"],[22,"黒鉛は3本の結合で余った電子が動けるので、電気を通します。"],[31,"二酸化ケイ素はケイ素と酸素が1対2の割合でつながっています。"]],
 svg:function(){var R=[["共有結合の結晶","原子が共有結合で全体につながる ・ 組成式 ・ 硬い 融点が高い",4],["ダイヤモンド C","1個の C が4本結合(正四面体)・ 電気を通さない",16],["黒鉛 C","3本結合(六角形の層)・ 余る1個の電子が動く → 電気を通す",22],["二酸化ケイ素 SiO₂","Si と O が交互につながる ・ Si : O = 1 : 2",31]],o="";
  R.forEach(function(r,i){var y=44+i*66;o+=cardR(30,y,740,56,r[2])+tt(48,y+35,r[0],r[2]+.2,19,"nm","start")+tt(250,y+35,r[1],r[2]+.5,15,"cl","start");});
  return o;}}
);
addHd2(L9S,1,[[0,999,"共有結合の結晶"]]);
addHd2(L9S,2,[[0,999,"ダイヤモンド"]]);
addHd2(L9S,4,[[0,999,"黒鉛"]]);
addHd2(L9S,5,[[0,999,"SiO₂"]]);
addHd2(L9S,6,[[0,999,"まとめ"]]);
KW_K[1]=[
 ["原子",1,"物質をつくる基本の粒子。"],
 ["分子",1,"原子がいくつか結びついてできた粒子。例:水分子 H₂O。"],
 ["元素",2,"物質を構成する基本的な成分。約120種類。元素記号で表す。"],
 ["元素記号",2,"元素をラテン語名などの頭文字(+小文字)で表した記号。H、C、Naなど。"],
 ["単体",3,"1種類の元素だけからなる物質。H₂、O₂、Na、Fe など。"],
 ["化合物",3,"2種類以上の元素からなる物質。H₂O、CO₂、NaCl など。"],
 ["純物質",4,"1種類の物質だけからなるもの(単体か化合物)。一定の融点・沸点・密度を示す。"],
 ["融点・沸点・密度",4,"固体が液体になる温度が融点、液体が沸騰して気体になる温度が沸点、体積あたりの質量が密度。"],
 ["電離",6,"物質が水に溶けて、イオンに分かれること。例:NaCl → Na⁺ + Cl⁻"],
 ["イオン",6,"電気を帯びた粒子。+ の電気を帯びたものが陽イオン(Na⁺)、- のものが陰イオン(Cl⁻)。くわしくは第5回で学ぶ。"],
 ["混合物",5,"2種類以上の物質が混じり合ったもの。混ざる割合により融点・沸点が変わる。"],
 ["溶媒・溶質・溶液・水溶液",6,"溶かす液体が溶媒、溶ける物質が溶質、全体が溶液。溶媒が水なら水溶液。"],
 ["同素体",8,"同じ元素からなる単体で性質の異なるもの。SCOP(S・C・O・P)。"],
 ["元素と単体の区別",9,"性質を表すなら単体、成分を表すなら元素。"],
 ["均一混合物・不均一混合物",11,"成分が均一に混じるのが均一混合物(空気・海水)、偏るのが不均一混合物(岩石・牛乳)。"]
];
KW_K[2]=[
 ["分離・精製",1,"混合物から目的の物質を取り出す操作が分離。さらに純粋にする操作が精製。"],
 ["ろ過",2,"液体に溶けない固体を、ろ紙で分ける。残渣=ろ紙に残るもの、ろ液=通り抜けた液。"],
 ["ろ過の装置",3,"ガラス棒に伝わらせて注ぐ、ろうとの先を内壁につける。"],
 ["蒸留",4,"沸点の差を利用し、気体にして冷やして集める。装置の5ポイント。"],
 ["突沸",4,"沸点をこえても沸騰しない状態から急に激しく沸騰すること。沸騰石で防ぐ。"],
 ["リービッヒ冷却器",4,"蒸気を冷やして液体にもどす器具。冷却水は下から上へ。"],
 ["冷却水の向き",5,"冷却水は下から入れて上から出す。ジャケットが満たされ、蒸気と反対向きに流れて、よく冷える。"],
 ["昇華法",6,"固体が直接気体になる昇華を利用。ヨウ素・ドライアイス・ナフタレン。"],
 ["再結晶・溶解度",7,"溶解度=水100gに溶ける最大質量(g)。温度による溶解度の差を利用して結晶を取り出す。"],
 ["抽出・分液ろうと",8,"溶媒への溶けやすさの差を利用。ヨウ素はヘキサンに溶けやすい。ヘキサンは上層。"],
 ["クロマトグラフィー・吸着",9,"吸着のされやすさの差を利用。原点は水面より上。"],
];

KW_K["補2"]=[
 ["溶解度",1,"水100gに溶ける物質の最大の質量(g/100g水)。温度で決まる。"],
 ["飽和水溶液・溶解平衡",1,"溶けきれなくなった水溶液。溶け出す粒子の数ともどる粒子の数が等しい状態。"],
 ["溶解度曲線",2,"溶解度を温度ごとに表したグラフ。曲線の上は結晶が出る、下は不飽和。"],
 ["飽和水溶液の濃さ",3,"質量パーセント濃度=溶質/(水+溶質)×100。分母は溶液全体の質量。"],
 ["結晶の析出量(冷却)",4,"溶液の質量:析出量=高温の溶液:(溶解度の差) の比で求める。"],
 ["結晶の析出量(蒸発)",5,"温度が同じなら、減った水に溶けていた分が析出。蒸発→冷却の順に水の量を書き出す。"],
 ["水和物の問題",6,"60℃の飽和水溶液280 gを20℃に冷やすと、CuSO₄・5H₂Oは何g析出するか。"],
 ["水和物の組成",7,"CuSO₄・5H₂Oは結晶250 gのうちCuSO₄160 g・水90 g。"],
 ["水和物の析出量",8,"溶質をx、結晶中の水をyとおき、溶解度の比で式を立てる。"]
];
KW_K[3]=[
 ["成分元素",1,"物質を構成している元素。炎色反応や沈殿反応などで確認する。"],
 ["炎色反応",2,"物質を炎に入れたとき、成分元素に特有の色がつく現象。"],
 ["炎色反応の色",3,"Li赤・Na黄・K赤紫・Cu青緑・Ca橙赤・Sr紅・Ba黄緑。"],
 ["炎色反応の語呂合わせ",4,"リアカー なき K村 動力 借りようと するもくれない 馬力。"],
 ["沈殿",5,"溶液中の反応で生じた、溶媒に溶けにくい固体。Cl⁻+Ag⁺→AgCl(白)。"],
 ["石灰水",6,"水酸化カルシウムの飽和水溶液。CO₂を通すと白濁(CaCO₃)。"],
 ["硫酸銅(Ⅱ)無水塩",6,"白色。水にふれると青色の五水和物になる。H₂Oの検出に使う。"],
 ["試験管の口の向き",7,"加熱するときは水平よりも下。生じた水が底に流れて割れるのを防ぐ。"],
 ["溶媒・溶質・溶液・水溶液",-1,""]
];
KW_K["補3"]=[
 ["炎色反応のしくみ",1,"熱せられた原子が高いエネルギーの状態になり、もとにもどるときに光を出す。光の色は元素ごとに違う。"],
 ["そのほかの炎色反応の元素",2,"Rb赤紫・Cs青紫・In藍・Tl緑。Mg・Alは炎色反応を示さない。"]
];
KW_K[4]=[
 ["三態",1,"固体・液体・気体の3つの状態。"],
 ["状態変化・物理変化",1,"三態の間の変化。物質の種類は変わらない(物理変化)。"],
 ["融解・凝固・蒸発・凝縮",2,"固→液が融解、液→固が凝固。液→気が蒸発、気→液が凝縮。"],
 ["昇華・凝華",2,"固体→気体が昇華、気体→固体が凝華。ヨウ素・ナフタレン・ドライアイス。"],
 ["融点・凝固点・沸点",2,"融解が起こる温度が融点(凝固点と同じ)。沸騰が起こる温度が沸点。"],
 ["熱運動",3,"粒子の振動や直進などの運動。気体で最も激しく、高温ほど激しい。"],
 ["拡散",3,"粒子が熱運動によって空間に広がる現象。"],
 ["絶対温度",4,"熱運動の大きさを表す尺度。T[K]=t[℃]+273。0 K が絶対零度。"],
 ["加熱曲線・融解熱・蒸発熱",5,"状態変化の最中は温度が一定。加えた熱は状態変化に使われる。"]
];

KW_K["補4"]=[
 ["水素結合",2,"水素原子と、となりの水分子の酸素原子との間にはたらく強い引力。"],
 ["氷が水に浮く",1,"同じ質量で体積が大きい氷は、密度が小さいので、水に浮く。"],
 ["4℃で体積最小",4,"水の体積は4℃で最小(密度が最大)になる。"],
 ["熱膨張",6,"温度が上がると、分子の距離が広がり、体積が大きくなること。"]
];
KW_K[5]=[
 ["原子",-1,""],
 ["元素",-1,""],
 ["原子核",1,"原子の中心にあり、陽子と中性子でできている。"],
 ["陽子・中性子・電子",1,"陽子は+、電子は−の電気をもつ。中性子は電気をもたない。"],
 ["原子番号",3,"陽子の数。電子の数にも等しい。"],
 ["質量数",3,"陽子の数と中性子の数の和。"],
 ["同位体",4,"原子番号が同じで質量数が異なる原子(中性子の数が異なる)。"],
 ["放射性同位体",4,"放射線を出して別の原子に変わる同位体。くわしくは補5。"],
 ["イオン",5,"電子を失ったり受け取ったりして電気を帯びた原子。"],
 ["陽イオン・陰イオン",5,"電子を失う→陽イオン(+)、受け取る→陰イオン(−)。"]
];
KW_K["補5"]=[
 ["放射性同位体",1,"原子核が不安定で、放射線を出して別の原子に変わる同位体。例:炭素14。"],
 ["放射線・放射能",1,"α線・β線・γ線など。放射線を出す性質を放射能という。"],
 ["放射性崩壊",2,"放射性同位体の原子核が、放射線を出して別の原子核に変わること(壊変)。"],
 ["α崩壊",2,"α線(ヘリウム原子核)を出す。質量数 −4、原子番号 −2。"],
 ["β崩壊",2,"β線(電子)を出す。中性子→陽子。質量数そのまま、原子番号 +1。"],
 ["γ線",2,"波長の短い電磁波。質量数・原子番号は変わらない。"],
 ["半減期",3,"放射性同位体の原子の数が、半分になるまでの時間。n回後の残りは(1/2)ⁿ。"],
 ["年代測定(炭素14)",6,"遺跡の木片などに残る炭素14の割合から、枯れてからの年代を求める。"]
];
KW_K[6]=[
 ["原子番号",-1,""],
 ["陽イオン・陰イオン",-1,""],
 ["電子殻",1,"原子核のまわりの電子の層。内側からK・L・M・N殻。"],
 ["電子殻の収容数",1,"n番目の殻には最大 2n² 個(K2・L8・M18・N32)。"],
 ["電子配置",2,"電子殻ごとの電子の数を並べたもの。内側の殻から入る。"],
 ["最外殻電子",2,"いちばん外側の電子殻にある電子。"],
 ["価電子",2,"最外殻電子のうち、イオンや結合に関わる電子(貴ガスは0)。"],
 ["周期・族",3,"周期表の横の行が周期、縦の列が族。"],
 ["貴ガス",4,"18族の元素。電子配置が安定で価電子は0。"]
];
KW_K[7]=[
 ["周期・族",-1,""],
 ["価電子",-1,""],
 ["貴ガス",-1,""],
 ["周期律",1,"元素を原子番号の順に並べると、性質の似た元素が一定の間隔でくり返し現れる規則性。"],
 ["メンデレーエフ",1,"1869年に周期表をつくり、未発見の元素(エカケイ素=ゲルマニウム)を予言したロシアの化学者。"],
 ["周期表",2,"元素を原子番号順に、性質の似たものが縦にそろうよう並べた表。現在118種。"],
 ["典型元素",3,"1・2族と13〜18族の元素。同族で性質が似る。"],
 ["遷移元素",3,"3〜12族の元素。すべて金属で、同周期でも性質が似る。"],
 ["金属元素・非金属元素",3,"周期表の左下に多いのが金属、右上に多いのが非金属。金属は陽イオン、非金属は陰イオンになりやすい。"],
 ["アルカリ金属",4,"水素を除く1族。価電子1で1価の陽イオンになりやすい。"],
 ["アルカリ土類金属",4,"2族。価電子2で2価の陽イオンになりやすい。"],
 ["ハロゲン",4,"17族。価電子7で1価の陰イオンになりやすい。"],
 ["原子半径",5,"原子の大きさ。同周期で右ほど小さく、同族で下ほど大きい。"],
 ["イオン化エネルギー",6,"原子から電子1個をとって1価の陽イオンにするのに必要なエネルギー。小さいほど陽イオンになりやすい。"],
 ["電子親和力",7,"原子が電子1個を受け取って1価の陰イオンになるとき放出するエネルギー。大きいほど陰イオンになりやすい。"],
 ["電気陰性度",7,"結びついた相手の電子を引きつける強さの目安。右上ほど大きく、Fが最大(4.0)。"]
];

KW_K["補7"]=[
 ["核が引きつける強さ",2,"原子核の陽子数、核との距離、内側の電子のさえぎりで決まる。"],
 ["同じ周期で右ほど大きい",3,"陽子数が増え、外側の殻は同じなので、電子を強く引きつける。"],
 ["同じ族で下ほど小さい",4,"殻が増えて距離が大きくなり、さえぎりも増える。"],
 ["イオン化エネルギーのへこみ",5,"B(p軌道の電子)とO(同じ部屋の電子の反発)で、少し下がる。"],
 ["電子親和力",6,"ハロゲンが大きく、貴ガスはほぼ0。"]
];
KW_K[8]=[
 ["イオン結合",1,"陽イオンと陰イオンが静電気力で引き合ってできる結合。"],
 ["静電気力",1,"正の電気と負の電気の間にはたらく引力。"],
 ["組成式",3,"イオンの数の最も簡単な整数の比で表した式。陽イオン→陰イオンの順に書く。"],
 ["多原子イオン",4,"いくつかの原子が結びついてできた、電気を帯びたイオン。"],
 ["イオン結晶",5,"陽イオンと陰イオンが規則正しく並んだ結晶。"],
 ["配位数",5,"あるイオンに接している、反対の符号のイオンの数。NaClでは6。"],
 ["もろい",6,"強い力を加えると、層がずれて同符号が反発し、割れる性質。"],
 ["へき開",6,"結晶が、特定の面にそってきれいに割れる性質。"]
];
KW_K[9]=[
 ["共有結合",1,"不対電子を出し合い、共有電子対をつくってできる結合。非金属元素どうし。"],
 ["不対電子",1,"対になっていない電子。"],
 ["共有電子対",1,"2つの原子に共有されている電子の対。"],
 ["分子",2,"共有結合で結びついてできた粒子。H₂、H₂O、CO₂ など。"],
 ["電子式",3,"元素記号のまわりに、最外殻電子を点で表した式。"],
 ["非共有電子対",3,"共有結合に使われず、1つの原子に属している電子の対。"],
 ["二重結合",5,"共有電子対2組による結合。"],
 ["三重結合",5,"共有電子対3組による結合。"],
 ["分子式",6,"分子をつくる原子の種類と数を、元素記号で表した式。"],
 ["構造式",6,"共有電子対1組を1本の線(価標)で表した式。"],
 ["価標",6,"構造式で、共有電子対1組を表す線。"],
 ["配位結合",7,"一方の原子の非共有電子対を共有してできる結合。"]
];
KW_K["補8"]=[
 ["クーロンの法則",1,"静電気力は、電気の量の積に比例し、距離の2乗に反比例する。"],
 ["問いかけ",2,"距離が近いことと、電荷が大きいことの、どちらが融点に強く影響するか。"],
 ["電荷の影響 > 距離の影響",3,"電荷が2倍になると融点は2.6〜3.5倍、距離が近づくだけなら1.1〜1.2倍。"],
 ["力の目安",4,"電荷の積 ÷ 距離の2乗。融点の順と一致する。"]
];
KW_K["補10"]=[
 ["分子結晶",1,"分子が分子間力で集まった結晶。分子内は共有結合だが、分子間は弱く、融点が低く昇華しやすい。分子式で表す。"],
 ["共有結合の結晶",1,"原子が共有結合だけで全体につながった結晶。融点が非常に高く硬い。組成式で表す。"],
 ["融けるとき切れるもの",2,"分子結晶は分子間力、共有結合の結晶は共有結合そのもの。"],
 ["問いかけ",3,"I₂ と C を融かすとき、切れる結合は何か。"],
 ["見分け方",4,"分子をつくるなら分子結晶、つくらないなら共有結合の結晶。"]
];
KW_K["補10-2"]=[
 ["塩化水素は共有結合",1,"水素も塩素も非金属。HCl は分子で、水に溶けたときだけイオンになる。"],
 ["電気陰性度",2,"原子が共有電子対を引きつける強さの目安。大きいほど強い。"],
 ["イオン結合性の割合",3,"電気陰性度の差が大きいほど、イオン結合の性質が強い。"],
 ["双極子モーメント",4,"電気の偏りの大きさをはかる量。μ=q×r(単位 D)。HCl は約1.1 D で、完全なイオンの約6.1 D の約18%。"],
 ["HCl の電離",5,"水に溶けると共有電子対が Cl に移り H⁺ と Cl⁻ になる。H⁺ は H₃O⁺ に。"]
];
KW_K["補9"]=[
 ["共有結合の結晶",1,"原子が共有結合で全体につながった結晶。分子をつくらず組成式で表す。融点が高く硬い。"],
 ["ダイヤモンド",2,"C 1個が4個の C と結合(正四面体)。非常に硬く、電気を通さない。"],
 ["問いかけ",3,"黒鉛で結合に使われずに余る電子は何個か。"],
 ["黒鉛",4,"C が3本結合した六角形の層。余る電子が動き、電気を通す。層はすべりやすい。"],
 ["二酸化ケイ素",5,"Si に O が4個結合し、O は2個の Si に共有される。Si:O=1:2 で SiO₂。"]
];
KW_K[10]=[
 ["電気陰性度",1,"原子が共有電子対を引きつける強さの目安。右上ほど大きく、Fが最大(4.0)。"],
 ["極性",1,"結合や分子における電気の偏り(δ+とδ−)。"],
 ["極性分子・無極性分子",2,"分子全体で電気の偏りがあるものが極性分子。形が対称で打ち消し合えば無極性分子。"],
 ["分子の形と極性",3,"CO₂・CH₄・CCl₄は対称で無極性、H₂O・NH₃は非対称で極性。"],
 ["問いかけ",4,"CCl₄は極性分子か。"],
 ["分子間力",5,"分子と分子の間にはたらく弱い引力。質量が大きいほど、極性分子ほど強い。"],
 ["水素結合",6,"F・O・Nに結合したHと、別分子のF・O・Nの非共有電子対との引き合い。"]
];
KW_K["補8-2"]=[
 ["配位数",1,"陽イオン1個を囲む陰イオンの数。ZnS型4、NaCl型6、CsCl型8。"],
 ["限界半径比",2,"陰イオンどうしが接するときの r⁺/r⁻。これより小さいと配置が不安定になる。"],
 ["半径比0.414",3,"配位数6の限界。√2−1。"],
 ["半径比と構造",4,"0.225〜0.414は配位数4、0.414〜0.732は6、0.732以上は8。"],
 ["問いかけ",5,"MgOの半径比と配位数。"]
];

KW_K[11]=[
 ["金属結合",1,"金属の陽イオンと自由電子の間の静電気的な引力による結合。"],
 ["自由電子",1,"原子から離れ、結晶全体を動きまわる価電子。"],
 ["電気伝導性・熱伝導性",2,"自由電子が電気や熱を運ぶので、金属はどちらもよく通す。"],
 ["金属光沢",2,"自由電子が光を反射するため、金属特有の輝きをもつ。"],
 ["問いかけ",3,"金属は広がるが、食塩の結晶は割れる。そのちがいは何か。"],
 ["展性・延性",4,"原子がずれても自由電子が結合を保つので、薄く広がり、細くのびる。"],
 ["結晶の4種類",5,"イオン結晶・分子結晶・共有結合の結晶・金属結晶。"],
 ["見分け方",6,"金属だけ→金属、金属+非金属→イオン、非金属だけ→分子をつくるかで分ける。"]
];

KW_K["補11"]=[
 ["三角形",1,"横軸=電気陰性度の差、縦軸=平均。頂点が金属・イオン・共有結合の極。"],
 ["座標の決め方",2,"NaCl は Δχ=2.3、平均2.05 の点。"],
 ["問いかけ",3,"Si–Si は三角形のどこか。"],
 ["物質をのせる",4,"Si(1.9)は中央(2.4)より少し金属寄りの半導体。C・S(2.6)は共有結合寄り。HCl・SiO₂ は内側にある。"]
];

KW_K[12]=[
 ["相対質量",1,"¹²C 原子の質量を12として、ほかの原子の質量をくらべた値。単位はない。"],
 ["原子量",2,"同位体の相対質量を、存在比で平均した値。Cl は 35×0.75+37×0.25=35.5。"],
 ["分子量・式量",3,"構成する原子の原子量の総和。分子をつくらない物質は式量。単位はない。"],
 ["物質量(mol)",4,"粒子 6.0×10²³ 個の集まりを 1 mol とする量。"],
 ["アボガドロ定数",4,"1 mol あたりの粒子の数。6.0×10²³ /mol。"],
 ["問いかけ",5,"C 12 g と H 1 g、原子の個数が多いのは?(同じ)"],
 ["モル質量",6,"1 mol の質量。原子量・分子量・式量に g/mol をつけた値。n = w/M"],
 ["22.4 L/mol",7,"標準状態(0℃, 1.013×10⁵ Pa)の気体 1 mol の体積。"],
 ["溶質・溶媒・溶液",8,"溶けている物質が溶質、溶かす液体が溶媒、全体が溶液。"],
 ["質量パーセント濃度",8,"溶質の質量/溶液の質量 × 100 [%]。"],
 ["モル濃度",9,"溶液1 L あたりの溶質の物質量 [mol/L]。c = n/V。分母は溶液全体の体積。"],
 ["濃さの比べ(2.0 L と 0.20 L)",10,"体積がちがっても、1 L あたりの物質量が同じなら同じ濃さ。0.25 mol/L。"],
 ["比計算",11,"1 mol あたりの関係を表にして、比例式で求める。水 9.0 g は半箱で 3.0×10²³ 個。CO₂ 5.6 L は 1/4箱で 11 g。"],
 ["公式",14,"N = n × N_A、n = w/M、n = V ÷ 22.4。質量だけ物質で変わる。"]
];

KW_K["補12"]=[
 ["化学式と物質量の比",1,"化学式の下付き数字は、粒子の数の比で、そのまま物質量の比になる。H₂O 1 mol に H は 2 mol。"],
 ["原子の数の求め方",2,"水 9.0 g の H 原子:18 g に H が 1.2×10²⁴ 個 → 比例式で 6.0×10²³ 個。"],
 ["問いかけ",3,"NH₃ 3.4 g の原子の総数は 4.8×10²³ 個(0.20 mol × 4 = 0.80 mol)。"],
 ["多原子イオン",4,"原子団が電気を帯びたイオン。NH₄⁺・OH⁻・NO₃⁻・SO₄²⁻・CO₃²⁻・PO₄³⁻。まとまりで1個。"],
 ["組成式と括弧",5,"(NH₄)₂SO₄ は NH₄⁺ 2個 + SO₄²⁻ 1個。1 mol に原子は 15 mol。"],
 ["イオンの数の求め方",6,"(NH₄)₂SO₄ 6.6 g の NH₄⁺:132 g に 1.2×10²⁴ 個 → 6.0×10²² 個。"]
];

KW_K["補12-2"]=[
 ["水和物・結晶水",1,"結晶中に決まった数の水分子を含む物質が水和物。その水が結晶水。例:CuSO₄・5H₂O(青色)。加熱すると無水物 CuSO₄(白色)。"],
 ["水和物の式量",2,"無水物の式量 + 結晶水の式量。CuSO₄・5H₂O = 160 + 18×5 = 250。"],
 ["水和物の質量計算",3,"水和物 250 g : CuSO₄ 160 g の比で求める。5.0 g → 3.2 g(失う水 1.8 g)。"],
 ["溶液の調製(質量で決める)",4,"秤にビーカーをのせ、水和物25 gと水75 gを入れる。合計100 gが溶液の質量。溶質はCuSO₄ 16 gだけで、結晶水9 gは水の側。16/100×100 = 16 %。"],
 ["メスフラスコ",5,"体積で決める溶液は、秤で量る→小さなビーカーで溶かす→メスフラスコに移す(洗液も)→標線まで水を加える。"],
 ["水100 gに溶かす / 全体で100 mLにする",6,"前者は溶液の質量が100 g + 粉末の質量。後者は水が100 mLより少ない。"],
 ["溶液の調製の計算",7,"0.20 mol/L CuSO₄水溶液500 mL には CuSO₄ 0.10 mol → 水和物 25 g。"],
 ["問いかけ",8,"CuSO₄・xH₂O 2.50 g → CuSO₄ 1.60 g。水 0.050 mol : CuSO₄ 0.010 mol = 5 : 1 で x = 5。"]
];
KW_K[13]=[
 ["化学反応式",1,"化学変化を化学式で表した式。反応物(左)→生成物(右)。係数は粒子数の比。"],
 ["反応物・生成物",1,"反応前の物質が反応物、反応でできた物質が生成物。"],
 ["係数",1,"化学式の前の数字。1は省略。反応する粒子の数の比を表す。"],
 ["目算法",2,"数の合わない原子を順にそろえて係数を決める方法。CH₄ + 2O₂ → CO₂ + 2H₂O。"],
 ["未定係数法",3,"係数を a, b, c, d とおき、原子ごとに式をつくって解く。分数が出たら整数倍する。"],
 ["係数の比と物質量・体積",4,"係数の比 = 粒子数の比 = 物質量の比 = (同温同圧の)気体の体積比。質量の比ではない。"],
 ["量的関係の計算",5,"係数の比を使い、表にして同じ倍率で求める。H₂ 4.0 mol → O₂ 2.0 mol、H₂O 4.0 mol。"],
 ["質量・体積の計算",6,"質量 → 物質量 → 係数の比 → 物質量 → 質量・体積。CH₄ 8.0 g → CO₂ 22 g、11.2 L。"],
 ["気体の体積比",7,"同温同圧では体積比 = 物質量比。C₃H₈ 2.0 L → O₂ 10 L、CO₂ 6.0 L。"],
 ["串のたとえ",8,"鶏肉2個+ねぎ1個→串1本。鶏肉4個・ねぎ3個なら串2本、ねぎ1個余る。先になくなる材料が量を決める。"],
 ["過不足",9,"先になくなる物質(不足)が生成物の量を決める。余る物質は反応後も残る。"],
 ["問いかけ",10,"H₂ 3.0 mol と O₂ 2.0 mol → H₂O 3.0 mol、O₂ 0.50 mol 余る。"],
 ["過不足の計算",11,"反応前・変化・反応後の表。CH₄ 1.6 g と O₂ 4.8 g → CO₂ 3.3 g、CH₄ 0.025 mol 余る。"]
];
KW_K["補13"]=[
 ["グラフの問題",1,"Zn 1.30 g に 1.0 mol/L 塩酸を加える。H₂ の体積は途中で一定になる。"],
 ["グラフの読み方",2,"折れ点より左は塩酸が不足(Zn 余り)、右は Zn が不足(HCl 余り)。"],
 ["ちょうど反応する量",3,"Zn 0.020 mol に HCl 0.040 mol、H₂ 0.020 mol。"],
 ["折れ曲がる点",4,"塩酸 40 mL、H₂ 448 mL。"],
 ["塩酸が不足する場合",5,"25 mL: HCl 0.025 mol → H₂ 0.0125 mol = 280 mL、Zn 0.0075 mol 余る。"],
 ["塩酸が余る場合",6,"60 mL: Zn 0.020 mol が不足 → H₂ 448 mL、HCl 0.020 mol 余る。"],
 ["まとめ",7,"気体の量は不足している物質で決まる。Zn 0.65 g なら折れ点は (20 mL, 224 mL)。"]
];
KW_K[14]=[
 ["電離",1,"物質が水に溶けてイオンに分かれること。"],
 ["酸・塩基(アレニウス)",1,"酸は水に溶けて H⁺ を出す物質、塩基は OH⁻ を出す物質。"],
 ["ブレンステッド・ローリーの定義",2,"H⁺ を与える物質が酸、受け取る物質が塩基。NH₃ + H₂O ⇌ NH₄⁺ + OH⁻。"],
 ["価数",3,"酸が出せる H⁺ の数、塩基が出せる OH⁻(受け取る H⁺)の数。H₂SO₄ は2価、CH₃COOH は1価。"],
 ["電離度 α",4,"α = 電離した物質量 / 溶かした物質量。強酸・強塩基は α≈1、弱酸・弱塩基は小さい。"],
 ["強酸・弱酸",4,"強酸: HCl, H₂SO₄, HNO₃。弱酸: CH₃COOH。強塩基: NaOH, KOH, Ca(OH)₂。弱塩基: NH₃。"],
 ["pH とは(導入)",5,"水溶液中の H⁺ の濃度で酸の強さを表す方法が pH。H⁺ が多いほど酸性が強く pH は小さい。"],
 ["なぜ α をかけるか",6,"H⁺ の個数 = 溶かした個数 × 価数 × α。HCl 10個→H⁺10個、弱酸(α=0.1)10個→1個、H₂SO₄ 10個→20個。"],
 ["水素イオン濃度 [H⁺]",7,"[H⁺] = 価数 × c × α。0.10 mol/L 塩酸 → 0.10 mol/L。"],
 ["水のイオン積",8,"[H⁺][OH⁻] = 1.0×10⁻¹⁴ (mol/L)²(25℃)。純水は [H⁺]=[OH⁻]=1.0×10⁻⁷。"],
 ["pH",8,"[H⁺] = 1.0×10⁻ⁿ mol/L のとき pH = n。7 が中性、小さいと酸性、大きいと塩基性。"],
 ["pH の計算",9,"0.010 mol/L 塩酸 → pH 2。0.10 mol/L 酢酸(α=0.010) → pH 3。"],
 ["塩基の pH",10,"0.0010 mol/L NaOH → [OH⁻]=1.0×10⁻³ → [H⁺]=1.0×10⁻¹¹ → pH 11。"],
 ["うすめたときの pH",11,"酸を10倍にうすめるごとに pH が1大きくなる。7をこえない。"],
 ["問いかけ",12,"pH 5 の塩酸を1000倍にうすめても pH 7 に近い酸性のまま(8にはならない)。"],
 ["指示薬",13,"BTB: 酸性黄・中性緑・塩基性青。フェノールフタレイン: 塩基性で赤。メチルオレンジ: 酸性で赤。リトマス: 酸性赤・塩基性青。"]
];
KW_K[15]=[
 ["中和",1,"酸と塩基が反応して塩と水ができる反応。本質は H⁺ + OH⁻ → H₂O。"],
 ["塩",1,"酸の陰イオンと塩基の陽イオンからできる物質。NaCl など。"],
 ["H⁺ と OH⁻ の打ち消し合い",2,"H⁺ と OH⁻ が1個ずつ結びついて H₂O になる。同数なら中性、H⁺ が余れば酸性、OH⁻ が余れば塩基性。"],
 ["塩の分類",3,"酸性塩(酸の H が残る: NaHSO₄, NaHCO₃)、正塩(H も OH も残らない: NaCl, Na₂SO₄)、塩基性塩(塩基の OH が残る: MgCl(OH))。"],
 ["塩の水溶液の性質",4,"強酸+強塩基 → 中性、強酸+弱塩基 → 酸性、弱酸+強塩基 → 塩基性。強いほうの性質が現れる。"],
 ["塩の分類と液性は別",5,"分類(酸性塩など)と水溶液の性質は別。NaHSO₄ は酸性、NaHCO₃ は塩基性、NH₄Cl は酸性、CH₃COONa は塩基性。"],
 ["中和の量的関係",6,"H⁺ の物質量 = OH⁻ の物質量。水溶液なら 価数 × モル濃度 × 体積。両辺3マスの空欄に数字を当てはめ、空欄のまま残る所を求める。"],
 ["中和の計算",7,"0.10 mol/L H₂SO₄ 10 mL: 2×0.10×10 = 1×0.10×V → V = 20 mL。"],
 ["固体・気体との中和",8,"NaOH 0.40 g → OH⁻ 0.010 mol → 0.10 mol/L HCl 100 mL。NH₃ 0.448 L → 0.020 mol → 0.050 mol/L H₂SO₄ 200 mL。"],
 ["中和滴定",9,"ホールピペットで酸をはかり、コニカルビーカーで指示薬を加え、ビュレットから塩基を滴下。色が変わる点が中和点。"],
 ["滴定曲線",10,"中和点付近でほぼ垂直に pH が急変(約0.1 mL で pH 4→10)。"],
 ["指示薬の条件",11,"変色域が滴定曲線の垂直な部分に重なる指示薬を使う。フェノールフタレイン 8.0〜9.8、メチルオレンジ 3.1〜4.4。"],
 ["指示薬の使い分け",12,"弱酸+強塩基はフェノールフタレイン(メチルオレンジは×)、強酸+弱塩基はメチルオレンジ(フェノールフタレインは×)。強酸+強塩基はどちらも可。"],
 ["問いかけ",13,"0.20 mol/L HCl 20 mL + 0.10 mol/L NaOH 10 mL → pH 1。"]
];

KW_K["補14"]=[
 ["[H⁺] の幅",1,"水溶液の [H⁺] は 1 〜 1.0×10⁻¹⁴ mol/L と14けたの幅がある。"],
 ["そのまま棒にすると",2,"pH 1 を 0.10 mol/L として、pH 3 以降は棒がほとんど見えない。"],
 ["常用対数 log",3,"log は 10 を何乗すればその数になるか。log 100=2、log 10⁻³=−3。pH = −log[H⁺]。"],
 ["pH の差と濃度比",4,"pH が1ちがうと [H⁺] は10倍、2ちがうと100倍。"],
 ["きれいでない値",5,"[H⁺]=2.0×10⁻³、log 2.0=0.30 → pH = 3 − 0.30 = 2.70。"]
];
KW_K["補14-2"]=[
 ["カルボン酸",1,"カルボキシ基 −COOH をもつ化合物。ギ酸 HCOOH、酢酸 CH₃COOH、シュウ酸 (COOH)₂(2価)。"],
 ["酢酸の電離",2,"CH₃COOH ⇌ CH₃COO⁻ + H⁺。弱酸で α≈0.01、100個のうち1個ほど電離。"],
 ["酸性になる理由",3,"=O が電子を引きつけ O−H の H が離れやすい。COO⁻ は負電荷が2つの O に広がり安定。エタノールは =O がなく中性。"],
 ["カルボン酸の反応",4,"CH₃COOH + NaOH → CH₃COONa + H₂O。NaHCO₃ とは CO₂ を発生。"],
 ["酸の強さ・弱酸の遊離",5,"HCl > カルボン酸 > H₂CO₃ > フェノール。CH₃COONa + HCl → CH₃COOH + NaCl。"]
];

KW_K["補15"]=[
 ["酸度",1,"食酢にふくまれる酢酸の質量パーセント。中和滴定で求める。"],
 ["ホールピペット",2,"一定体積を正確にはかり取る器具。標線まで液を入れる。"],
 ["メスフラスコ",2,"一定体積の溶液をつくる器具。標線まで水を加える。"],
 ["ビュレット",2,"滴下した体積を目盛りで読む器具。コックで少しずつ滴下。"],
 ["コニカルビーカー",2,"中和滴定を行う容器。ふり混ぜやすい形。"],
 ["ホールピペットの使い方",3,"ピペッターで標線より少し上まで吸い上げ、目の高さで液面の下端を標線に合わせ、先を内壁につけて自然に流し出す。先に残った液は、上を指でふさぎ球部を手で温めて押し出す。"],
 ["10倍にうすめる",4,"食酢 10 mL をメスフラスコに入れ、純水を標線の少し手前まで加え、スポイトで標線に合わせ、栓をして振り混ぜる。粒子の数は同じで体積が10倍、濃度は1/10。"],
 ["共洗い",5,"使う溶液で内壁を2〜3回すすぐ操作。ホールピペットとビュレットで行う。内壁の水で溶液がうすまるのを防ぐ。"],
 ["水洗いのまま使える器具",6,"メスフラスコとコニカルビーカー。溶質の物質量が変わらないので、水でぬれていてもよい。"],
 ["加熱乾燥",7,"ホールピペット・メスフラスコ・ビュレットは加熱乾燥しない(体積がくるう)。"],
 ["滴定の読み取り",8,"最小目盛りの1/10まで読む。0.20 mL → 7.70 mL、滴下量 7.50 mL。酢酸(弱酸)+NaOH はフェノールフタレイン。"],
 ["希釈溶液の濃度",9,"1×c×10.0 = 1×0.100×7.50 → c = 0.0750 mol/L → 食酢 0.750 mol/L。"],
 ["酸度の計算",10,"0.750 mol/L = 食酢 1 L 中に酢酸 0.750 mol。0.750 mol × 60 g/mol = 45.0 g、食酢 1 L = 1000 g → 45.0/1000×100 = 4.50 %。"]
];

KW_K["補15-2"]=[
 ["塩の加水分解",1,"塩が電離してできたイオンが水と反応し、水溶液が酸性・塩基性になる。CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻(塩基性)。"],
 ["NH₄Cl の加水分解",2,"NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (酸性)。NaCl は水と反応せず中性。"],
 ["弱酸の遊離",3,"弱酸の塩 + 強酸 → 弱酸 + 強酸の塩。CH₃COONa + HCl → CH₃COOH + NaCl、NaHCO₃ + HCl → NaCl + H₂O + CO₂、FeS + H₂SO₄ → FeSO₄ + H₂S。"],
 ["弱塩基の遊離",4,"弱塩基の塩 + 強塩基 → 弱塩基 + 強塩基の塩。2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃(加熱)。"],
 ["エントロピー",5,"粒子の散らばり方の多さ。煙が広がるのは、広がった状態の並び方の数が圧倒的に多いから。自然に起こる変化はエントロピーが増える向き。"],
 ["揮発性の酸の遊離",6,"揮発性の酸の塩 + 不揮発性の酸(濃硫酸、加熱) → 揮発性の酸(気体)。NaCl + H₂SO₄ → NaHSO₄ + HCl、NaNO₃ → HNO₃、CaF₂ → HF。気体が広がりエントロピーが増えるので進む。"]
];
KW_K[16]=[
 ["酸化(酸素・水素)",1,"物質が酸素と結びつく、または水素を失う変化。逆に酸素を失う、水素と結びつく変化が還元。酸化と還元は同時に起こる。"],
 ["酸化・還元(電子)",2,"電子を失う変化が酸化、電子を受け取る変化が還元。Na → Na⁺ + e⁻ は酸化、Cl + e⁻ → Cl⁻ は還元。"],
 ["酸化数",3,"物質中の原子の酸化の程度を表す数。イオンでは電荷、共有結合では共有電子対を電子をひきつける力の強い原子に渡したとみなして数える。"],
 ["酸化数の決まり",4,"単体は0、単原子イオンは電荷、化合物の総和は0(多原子イオンは電荷)。H は +1、O は −2(H₂O₂ の O は −1)。アルカリ金属 +1、アルカリ土類 +2。"],
 ["酸化数を求める",5,"H₂SO₄ の S は +6、MnO₄⁻ の Mn は +7、Cr₂O₇²⁻ の Cr は +6。求めたい原子を□として総和の式をつくる。"],
 ["酸化数の増減",6,"酸化数が増える = 酸化、減る = 還元。S: H₂S(−2) → S(0) → SO₂(+4) → H₂SO₄(+6)。"],
 ["酸化剤・還元剤",8,"相手を酸化し自分は還元されるのが酸化剤(電子を受け取る)。相手を還元し自分は酸化されるのが還元剤(電子を与える)。"],
 ["半反応式",9,"e⁻ を含む式。O を H₂O、H を H⁺、電荷を e⁻ で合わせる。MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O"],
 ["酸化還元反応式",10,"e⁻ の数をそろえて半反応式を足す。2KMnO₄ + 3H₂SO₄ + 5H₂O₂ → 2MnSO₄ + K₂SO₄ + 8H₂O + 5O₂"],
 ["酸化還元滴定",11,"受け取る e⁻ の物質量 = 放出する e⁻ の物質量。KMnO₄ 自身の色が終点の目印(指示薬不要)。"],
 ["問いかけ",7,"H₂ + I₂ → 2HI では、H は 0 → +1(酸化)、I は 0 → −1(還元)。酸素がなくても、酸化数の増減で酸化還元を見抜ける。"]
];
KW_K[17]=[
 ["イオン化傾向",1,"金属の単体が、水溶液中で電子を放して陽イオンになろうとする性質。大きいほど酸化されやすく、還元剤として強い。"],
 ["イオン化列",2,"Li K Ca Na Mg Al Zn Fe Ni Sn Pb (H₂) Cu Hg Ag Pt Au。覚え方: リッチに貸そうかな、まああてにすんな、ひどすぎる借金。"],
 ["水・空気との反応",3,"Li K Ca Na は常温で酸化され常温の水と反応。Mg は熱水、Al Zn Fe は高温の水蒸気と反応。Ni〜Hg は水と反応しない。Ag Pt Au は酸化されない。"],
 ["酸との反応",4,"H₂ より大きい金属は希塩酸・希硫酸に溶けて H₂ を発生(Zn + 2HCl → ZnCl₂ + H₂)。Pb は不溶性の PbCl₂・PbSO₄ ができて溶けにくい。"],
 ["酸化力の強い酸",5,"Cu Hg Ag は硝酸・熱濃硫酸に溶ける。Pt Au は王水(濃硝酸:濃塩酸 = 1:3)にだけ溶ける。Al Fe Ni は濃硝酸で不動態になり溶けない。"],
 ["硝酸・硫酸の半反応式",6,"濃硝酸: NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O(赤褐色)。希硝酸: NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O(無色、空気中で NO₂ に)。熱濃硫酸: H₂SO₄ + 2H⁺ + 2e⁻ → SO₂ + 2H₂O(無色・刺激臭)。"],
 ["希硝酸と銅の反応式",7,"Cu → Cu²⁺ + 2e⁻(×3)、NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O(×2)。足して両辺に 6NO₃⁻ を加え、3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O。"],
 ["溶ける境界",8,"右にいくほど強い条件が必要。常温の水(Na まで)→ 熱水(Mg まで)→ 高温の水蒸気(Fe まで)→ 希酸(Pb まで)→ 硝酸・熱濃硫酸(Ag まで)→ 王水(Au まで)。"],
 ["金属の析出",9,"イオン化傾向の大きい金属は、小さい金属の陽イオンに電子を渡して析出させる。Zn + Cu²⁺ → Zn²⁺ + Cu。逆は起こらない。"],
 ["問いかけ",10,"Fe + CuSO₄ → FeSO₄ + Cu。Fe > Cu なので、くぎの表面に Cu が析出し、青色はうすくなる。"]
];
KW_K["補16-2"]=[
 ["COD",1,"化学的酸素要求量。水中の有機物などを酸化するのに消費された酸化剤の量を、酸素 O₂ の質量(mg/L)に換算したもの。値が大きいほど汚れている。"],
 ["酸素への換算",2,"O₂ は e⁻ 4個、MnO₄⁻ は e⁻ 5個を受け取る。MnO₄⁻ 4個 = O₂ 5個(どちらも e⁻ 20個)。KMnO₄ 1 mol = O₂ 5/4 mol = 40 g。"],
 ["COD の測定手順",3,"試料 + H₂SO₄ + 過剰の KMnO₄ を30分加熱 → 一定量の Na₂C₂O₄ で残りの KMnO₄ を還元 → 余った Na₂C₂O₄ を KMnO₄ で滴定。Cl⁻ は AgNO₃ で除く。"],
 ["COD の計算",4,"KMnO₄ の受け取った e⁻ = Na₂C₂O₄ の出した e⁻ + 有機物の出した e⁻。有機物の e⁻ ÷ 4 = O₂ の物質量 → × 32 で質量。"],
 ["COD と BOD",5,"COD は湖沼・海域、BOD は河川の水質指標。どちらも値が大きいほど有機物が多い。"]
];
KW_K["補17"]=[
 ["標準電極電位",1,"Mⁿ⁺ + ne⁻ → M の電位。大きいほど還元されやすい(酸化剤として強い)、小さいほど酸化されやすい(還元剤として強い)。単位は V。"],
 ["標準水素電極",2,"Pt 電極、H⁺ 1 mol/L、H₂ 1 気圧、25 ℃。2H⁺ + 2e⁻ ⇌ H₂ の電位を 0 V と決める。"],
 ["電位の一覧",3,"Li −3.04, K −2.93, Ca −2.87, Na −2.71, Mg −2.37, Al −1.66, Zn −0.76, Fe −0.44, Ni −0.26, Sn −0.14, Pb −0.13, H₂ 0, Cu +0.34, Ag +0.80, Hg +0.85, Pt +1.18, Au +1.50 (V)。"],
 ["反応が起こるか",4,"電位が高い酸化剤が低い還元剤から電子を奪う。Zn + Cu²⁺ → Zn²⁺ + Cu、差 1.10 V(ダニエル電池)。"],
 ["酸化剤の強さ",5,"H₂O₂ +1.78, MnO₄⁻ +1.51, Cl₂ +1.36, Cr₂O₇²⁻ +1.33, O₂ +1.23, Fe³⁺ +0.77, I₂ +0.54 (V)。大きいほど強い酸化剤。"],
 ["例外と注意",6,"Pb は難溶性の塩、Al は酸化被膜で、電位から予想されるほど反応しない。Hg と Ag は電位とイオン化列で順が入れかわる。"]
];
KW_K["補16"]=[
 ["酸性と中性・塩基性",1,"MnO₄⁻ は酸性では Mn²⁺(ほぼ無色)、中性・塩基性では MnO₂(褐色の沈殿)になる。塩基性では H⁺ がほとんどないので OH⁻ を使う。"],
 ["書き方の手順",2,"酸性と同じ手順で ①〜④ を行い(H⁺ を使ってよい)、⑤ H⁺ の数だけ両辺に OH⁻ を加え、⑥ H⁺ + OH⁻ → H₂O として H₂O を整理する。"],
 ["MnO₄⁻ → MnO₂",3,"MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻(中性・塩基性)。"],
 ["SO₃²⁻ → SO₄²⁻",4,"SO₃²⁻ + 2OH⁻ → SO₄²⁻ + H₂O + 2e⁻(塩基性)。"],
 ["酸化還元反応式",5,"2MnO₄⁻ + H₂O + 3SO₃²⁻ → 2MnO₂ + 3SO₄²⁻ + 2OH⁻ ⇒ 2KMnO₄ + H₂O + 3K₂SO₃ → 2MnO₂ + 3K₂SO₄ + 2KOH。"],
 ["酸性との比較",6,"H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O(酸性)と H₂O₂ + 2e⁻ → 2OH⁻(塩基性)など。酸性は H⁺ と H₂O、塩基性は OH⁻ と H₂O。"],
 ["確認用の別解",7,"e⁻ の数を書いたあと、右辺に OH⁻ を足して電荷を合わせ、H₂O で O と H を合わせる方法でも同じ式になる。"]
];

KW_K[19]=[
 ["製錬と精錬",1,"製錬 = 鉱石から金属の単体を取り出す操作(還元)。精錬 = 粗金属から不純物をのぞき純度を高める操作。"],
 ["鉄の製錬(溶鉱炉)",2,"鉄鉱石 Fe₂O₃・コークス C・石灰石 CaCO₃ を上から、熱風を下から入れる。C が燃えて CO ができ、CO が Fe₂O₃ を還元して銑鉄(C 約4%)になる。"],
 ["鉄の製錬(反応)",3,"2C + O₂ → 2CO、Fe₂O₃ + 3CO → 2Fe + 3CO₂(Fe: +3→0 還元、C: +2→+4 酸化)。CaCO₃ → CaO + CO₂、CaO + SiO₂ → CaSiO₃(スラグ)。"],
 ["銑鉄と鋼",4,"銑鉄(C 約4%)は硬いがもろい。転炉で O₂ を吹き込み C を CO₂ として除いたものが鋼(C 0.02〜2%)。強くて粘りがある。"],
 ["銅の製錬",5,"黄銅鉱 CuFeS₂ → 硫化銅(Ⅰ) Cu₂S(Fe はスラグ)→ 転炉で Cu₂S + O₂ → 2Cu + SO₂。粗銅の純度は約99%。"],
 ["電気分解",6,"外から電流を流して酸化還元反応を起こすこと。電源の + につなぐ電極が陽極(酸化)、− につなぐ電極が陰極(還元)。"],
 ["銅の電解精錬",7,"粗銅を陽極、純銅を陰極、CuSO₄ + H₂SO₄ 水溶液で低電圧で電気分解。陽極 Cu → Cu²⁺ + 2e⁻、陰極 Cu²⁺ + 2e⁻ → Cu。純度 99.99%以上。"],
 ["不純物のゆくえ",8,"Cu よりイオン化傾向が大きい Zn Fe Ni はイオンで溶液中に残る。小さい Ag Au は溶けず陽極泥として沈む。"],
 ["問いかけ",9,"Al₂O₃ は C では還元できない(Al は Fe よりイオン化傾向が大きい)。溶融塩電解で取り出す。"],
 ["アルミニウムの製錬",10,"ボーキサイト → アルミナ Al₂O₃(融点約2000℃)。氷晶石 Na₃AlF₆ に溶かして約1000℃にし溶融塩電解。水溶液では H₂ が出て Al は得られない。"],
 ["溶融塩電解",11,"陰極(炭素の内張り): Al³⁺ + 3e⁻ → Al(底にたまる)。陽極(炭素): C + O²⁻ → CO + 2e⁻、C + 2O²⁻ → CO₂ + 4e⁻。炭素は消耗する。電気の缶詰。"],
 ["製錬法とイオン化傾向",12,"Li〜Al: 溶融塩電解、Zn Fe Sn Pb: C・CO で還元、Cu Hg: 硫化物を熱して得る、Ag Pt Au: 単体で産出。"]
];

KW_K["補15-3"]=[
 ["二段階中和",1,"Na₂CO₃ + HCl → NaHCO₃ + NaCl(第1中和点 約 pH 8、フェノールフタレイン 赤→無色)、NaHCO₃ + HCl → NaCl + H₂O + CO₂(第2中和点 約 pH 4、メチルオレンジ 黄→赤)。2段階で使う塩酸の量は同じ(V₂ − V₁ = V₁)。"],
 ["逆滴定",2,"気体や溶けにくい固体を、過剰の酸に反応させ、残った酸を塩基で滴定する。酸の H⁺ の総量 = 試料(NH₃など)が受け取る分 + NaOH の OH⁻。"]
];

KW_K[20]=[
 ["合金",1,"金属に、ほかの金属や炭素などの元素を混ぜて溶かし合わせたもの。硬くなる・さびにくくなる・融点が変わるなどの性質が出る。"],
 ["問いかけ",2,"合金が硬いのは、大きさのちがう原子が混ざって、原子の層のずれをさまたげるから。"],
 ["おもな合金",3,"ステンレス鋼(Fe+Cr+Ni)、ジュラルミン(Al+Cu+Mg)、黄銅(Cu+Zn)、青銅(Cu+Sn)、白銅(Cu+Ni)、はんだ(Sn など)、形状記憶合金(Ni+Ti)、水素吸蔵合金。"],
 ["合金の性質のしくみ",4,"ステンレス鋼は Cr の酸化被膜(不動態)でさびにくい。はんだは Sn や Pb より融点が低い。形状記憶合金は加熱でもとの形にもどる。"],
 ["高分子",5,"分子量が約1万以上の大きな分子。小さな分子(単量体)がつながった重合体。分子量 = 繰り返し単位の式量 × 重合度 n。"],
 ["付加重合",6,"二重結合をもつ分子が、二重結合を開いてつながる重合。n CH₂=CH₂ → (−CH₂−CH₂−)n(ポリエチレン、分子量 28n)。"],
 ["付加重合の例",7,"CH₂=CHX。X = H: ポリエチレン、CH₃: ポリプロピレン、Cl: ポリ塩化ビニル、C₆H₅: ポリスチレン。"],
 ["縮合重合(PET)",8,"テレフタル酸(−COOH が2個)とエチレングリコール(−OH が2個)から、H₂O がとれてエステル結合 −COO− ができ、PET になる。"],
 ["PET の構造と用途",9,"繰り返し単位 C₁₀H₈O₄(式量 192)。ペットボトル、繊維(ポリエステル)。"],
 ["熱可塑性と熱硬化性",10,"熱可塑性: 加熱でやわらかくなる鎖状分子(PE・PVC・PET)。熱硬化性: 網目状で加熱してもやわらかくならない(フェノール樹脂)。"],
 ["PET のリサイクル",11,"マテリアルリサイクル: 融かして繊維・シートに。ケミカルリサイクル: 分解して原料にもどす。"]
];
KW_K[18]=[
 ["電池とは",1,"酸化還元反応で電子を導線に取り出す装置。電子が出る電極が負極、電子が入る電極が正極。"],
 ["ボルタ電池",2,"Zn|希H₂SO₄|Cu。負極 Zn → Zn²⁺ + 2e⁻、正極 2H⁺ + 2e⁻ → H₂。起電力 約1.1 V。"],
 ["分極と減極剤",3,"正極に H₂ の泡が付いて電圧が下がる現象が分極。酸化剤(H₂O₂、MnO₂)の減極剤で防ぐ。"],
 ["ダニエル電池",4,"Zn|ZnSO₄|CuSO₄|Cu。素焼き板でイオンが移動して電荷のかたよりを打ち消す。分極しない。約1.1 V。"],
 ["問いかけ",5,"Zn が負極なのは、イオン化傾向が Cu より大きく電子を出しやすいから。"],
 ["電池式と質量変化",6,"(−)Zn|ZnSO₄aq|CuSO₄aq|Cu(+)。Zn 6.5 g(0.10 mol)が溶けると e⁻ 0.20 mol、Cu 6.4 g 析出。"],
 ["一次電池(乾電池)",7,"充電できない電池。マンガン乾電池(NH₄Cl)・アルカリマンガン乾電池(KOH)、負極 Zn、正極 MnO₂、約1.5 V。"],
 ["二次電池(鉛蓄電池)",8,"充電できる電池。(−)Pb (+)PbO₂ 希硫酸、約2.0 V。放電で PbSO₄ が生じ硫酸濃度が下がる。"],
 ["燃料電池",9,"H₂ と O₂ から電気と水。(−)H₂→2H⁺+2e⁻ (+)O₂+4H⁺+4e⁻→2H₂O。"]
];

KW_K[21]=[
 ["質量保存の法則",1,"化学変化の前後で、物質全体の質量の総和は変わらない(ラボアジエ)。出入りした物質も含めて考える。"],
 ["原子の組みかえ",2,"化学変化は原子の組みかえ。原子の種類と数が変わらないので質量も変わらない。2H₂ + O₂ → 2H₂O: 4.0 + 32 = 36 g。"],
 ["定比例の法則",3,"化合物の成分元素の質量比は一定(プルースト)。H₂O: H:O = 1:8、CO₂: C:O = 3:8、CuO: Cu:O = 4:1、MgO: Mg:O = 3:2。"],
 ["問いかけ",4,"Cu : CuO = 4 : 5 より、Cu 2.0 g から CuO 2.5 g。"],
 ["倍数比例の法則",5,"同じ2元素の化合物で、一方の一定質量と結びつく他方の質量は簡単な整数比(ドルトン)。CO と CO₂ は O が 1:2。"],
 ["気体反応・アボガドロの法則",6,"気体の体積比は簡単な整数比で、係数の比に等しい。同温・同圧で同体積の気体には同数の分子が含まれる。"],
 ["原子説と分子説",7,"ドルトンの原子説では気体反応の法則を説明できず、アボガドロの分子説(H₂・Cl₂ など2原子分子)で説明できた。"],
 ["法則を使った計算",8,"H : O = 1 : 8。H 4.0 g と O 40 g から水 36 g、O 8.0 g 余る。"]
];
KW_R[1]=[
 ["圧力",1,"壁の単位面積あたりにはたらく力。P = F ÷ S。単位は Pa(= N/m²)。分子の衝突によって生じる。"],
 ["熱運動",1,"粒子がたえず不規則に動くこと。温度が高いほど激しい。"],
 ["大気圧と圧力の単位",2,"1 atm = 760 mmHg = 1.013×10⁵ Pa。トリチェリの実験で水銀柱が約760 mm で止まる。"],
 ["ボイルの法則",3,"温度一定で、一定量の気体の体積は圧力に反比例する。P₁V₁ = P₂V₂。"],
 ["問いかけ",4,"温度一定で体積が 1/3 になると、圧力は 3倍。"],
 ["シャルルの法則",5,"圧力一定で、一定量の気体の体積は絶対温度に比例する。V₁/T₁ = V₂/T₂。"],
 ["絶対温度",6,"−273 ℃ を 0 とした温度。単位は K。T = t + 273。0 K は熱運動が最小の下限の温度。"],
 ["ボイル・シャルルの法則",7,"一定量の気体で、PV/T は一定。P₁V₁/T₁ = P₂V₂/T₂。温度は K で代入する。"],
 ["計算の練習",8,"27℃,1.0×10⁵Pa,6.0L → 127℃,2.0×10⁵Pa: V₂ = 6.0 × (1/2) × (4/3) = 4.0 L。"]
];
KW_R[2]=[
 ["状態方程式のみちびき",1,"P V ÷ T は物質量 n に比例: PV/T = nR。標準状態の 1 mol(22.4 L)から R ≒ 8.3×10³。PV = nRT。"],
 ["気体定数と単位",2,"R = 8.3×10³ Pa・L/(K・mol)。圧力 Pa・体積 L・温度 K。atm のときは R = 0.082 atm・L/(K・mol)。"],
 ["問いかけ",3,"n 一定で P も T も 2倍なら V は変わらない(V = nRT/P)。"],
 ["物質量を求める",4,"n = PV/(RT)。27℃, 1.0×10⁵ Pa, 5.0 L で n ≒ 0.20 mol。"],
 ["分子量の決定",5,"M = wRT/(PV)。1.50 g, 127℃, 1.0×10⁵ Pa, 0.83 L で M = 60。"],
 ["気体の密度",6,"d = PM/(RT)。標準状態では d = M/22.4 [g/L]。"],
 ["使い分け",7,"1つの状態は PV = nRT、n 一定の変化はボイル・シャルルの法則(PV/T = nR が一定)。"]
];
KW_R[3]=[
 ["全圧と分圧",1,"混合気体の圧力が全圧。成分気体だけが容器を占めたときの圧力が分圧。全圧 = 分圧の和(ドルトンの分圧の法則)。"],
 ["分圧とモル分率",2,"P_A = P × n_A/(n_A+n_B)。分圧の比 = 物質量の比。H₂ 0.30 mol + O₂ 0.10 mol, 1.0×10⁵ Pa → 7.5×10⁴ と 2.5×10⁴ Pa。"],
 ["問いかけ",3,"N₂:O₂ = 4:1, 全圧 1.0×10⁵ Pa → O₂ の分圧は 2.0×10⁴ Pa。"],
 ["平均分子量",4,"M = Σ(M × モル分率)。空気は 28×4/5 + 32×1/5 = 28.8 ≒ 29。"],
 ["コックを開く",5,"各気体を別々に、ボイルの法則で広がると考える。N₂ 3.0×10⁵×2/5 = 1.2×10⁵、O₂ 1.0×10⁵×3/5 = 6.0×10⁴ Pa。"],
 ["水上置換と飽和蒸気圧",6,"全圧 = 集めた気体の分圧 + 水蒸気圧。27℃の飽和蒸気圧 ≒ 3.6×10³ Pa。"],
 ["反応と分圧",7,"同温・同体積で分圧比 = 物質量比 = 係数の比。H₂ 4 と O₂ 4 の燃焼で O₂ 2 が残る。"]
];
KW_R[4]=[
 ["理想気体とは",1,"分子の大きさがなく、分子間力もはたらかない仮想の気体。どんな温度・圧力でも PV = nRT が成り立つ。"],
 ["圧縮因子 Z",2,"Z = PV/nRT。理想気体では常に 1。実在気体は 1 からずれる。"],
 ["ずれの原因",3,"分子の体積 → 圧力が高くなり Z > 1。分子間力 → 圧力が低くなり Z < 1。"],
 ["ずれやすい条件",4,"高温・低圧で理想気体に近い。分子が小さく分子間力が弱い気体(H₂・He)ほど近い。"],
 ["問いかけ",5,"H₂ と NH₃ では H₂ が理想気体に近い(NH₃ は水素結合で分子間力が強い)。"],
 ["Z を求める",6,"1.0 mol, 27℃, 2.5 L, 8.0×10⁵ Pa → Z = 0.80 (< 1, 分子間力の影響)。"],
 ["ファンデルワールスの式",7,"(P + a n²/V²)(V − nb) = nRT。a は分子間力、b は分子の体積の補正。"]
];
KW_R[5]=[
 ["三態と状態変化",1,"固体・液体・気体。融解・凝固・蒸発・凝縮・昇華・凝華。"],
 ["気液平衡と蒸気圧",2,"蒸発と凝縮がつり合った状態が気液平衡。そのときの気体の圧力が飽和蒸気圧(温度だけで決まる)。"],
 ["蒸気圧曲線",3,"温度と飽和蒸気圧の関係。蒸気圧が大きい液体ほど蒸発しやすい。大気圧との交点が沸点。"],
 ["沸騰と沸点",4,"飽和蒸気圧 = 外圧 となる温度が沸点。外圧が低いと沸点は低い(富士山頂 約87℃)。"],
 ["問いかけ",5,"液体が残っていれば、体積を2倍にしても蒸気圧は変わらない。"],
 ["蒸気圧の計算",6,"10 L, 27℃, 水0.90 g: 全部気体なら 1.2×10⁴ Pa > 3.6×10³ Pa → 液体が残る。気体の水 0.014 mol, 液体 0.64 g。"]
];
KW_R[6]=[
 ["結晶と単位格子",1,"粒子が規則正しく並んだ固体が結晶。同じ並びの最小のくり返し単位が単位格子。結晶は金属・イオン・共有結合・分子の4種。"],
 ["金属結晶の3つの構造",2,"体心立方格子(配位数8)、面心立方格子(12)、六方最密構造(12)。"],
 ["単位格子の原子数",3,"頂点1/8、面1/2、中心1。体心立方 = 1/8×8 + 1 = 2 個。"],
 ["問いかけ",4,"面心立方格子の原子数は 1/8×8 + 1/2×6 = 4 個。"],
 ["原子半径と接する方向",5,"体心立方: 体対角線 √3 a = 4r。面心立方: 面の対角線 √2 a = 4r。"],
 ["充填率",6,"体心立方 √3π/8 ≒ 68%、面心立方・六方最密 √2π/6 ≒ 74%。"],
 ["密度の計算",7,"Cu(面心立方, a = 3.6×10⁻⁸ cm): 4×63.5/6.0×10²³ ÷ (3.6×10⁻⁸)³ ≒ 9.1 g/cm³。"]
];

KW_R[7]=[
 ["イオン結晶",1,"陽イオンと陰イオンが静電気力(イオン結合)で結びついた結晶。かたいがもろく、融点が高い。固体は電気を通さず、液体・水溶液は通す。"],
 ["NaCl型の構造",2,"Cl⁻が面心立方格子の位置、Na⁺が辺の中点と中心。配位数は6:6。"],
 ["単位格子のイオンの数",3,"Na⁺: 1/4×12+1=4、Cl⁻: 1/8×8+1/2×6=4。比1:1で組成式NaCl。"],
 ["イオン半径と辺の長さ",4,"辺に沿ってCl⁻・Na⁺・Cl⁻が接する。a = 2(r₊+r₋) = 2×(0.10+0.18) = 0.56 nm。"],
 ["密度の計算",5,"NaCl: 4×58.5/6.0×10²³ ÷ (5.6×10⁻⁸)³ ≒ 2.2 g/cm³。"],
 ["CsCl型",6,"頂点にCl⁻、中心にCs⁺。各1個、配位数8:8。"],
 ["ZnS型",7,"Zn²⁺は面心立方格子の位置(4個)、S²⁻は内部に4個。配位数4:4。"],
 ["問いかけ",8,"CaF₂(蛍石)でCa²⁺が4個ならF⁻は8個(Ca:F=1:2)。"],
 ["共有結合結晶",9,"原子が共有結合で次々つながった結晶。ダイヤモンドの単位格子のC原子は 1/8×8+1/2×6+4=8個。SiO₂はSi:O=1:2。かたく融点が高い。"],
 ["分子結晶",10,"分子間力(弱い力)で集まった結晶。ドライアイスは面心立方格子で4分子。やわらかく融点が低く、昇華しやすいものもある。"]
];

KW_R[8]=[
 ["溶解のしくみ",1,"水分子は極性(O側が負・H側が正)。イオンのまわりに水分子が集まる(水和)ことで溶ける。似たものは似たものを溶かす。"],
 ["溶解度と飽和",2,"溶媒100gに溶ける溶質の最大の質量[g]が溶解度。それ以上溶けない溶液が飽和溶液。"],
 ["溶解度曲線",3,"KNO₃は温度で大きく変化(60℃で110、20℃で32)。NaClはほぼ一定。冷却で結晶が析出(再結晶)。"],
 ["析出量の計算",4,"60℃の飽和溶液210g(水100+KNO₃110)を20℃に冷やすと 110−32=78 g析出。420gなら 78×420/210=156 g。"],
 ["水和物の溶解",5,"CuSO₄・5H₂O(式量250)50g中にCuSO₄ 32 g・水18 g。結晶中の水は溶媒に数える。"],
 ["気体の溶解度",6,"高温で減少。溶ける物質量は圧力(混合気体は分圧)に比例(ヘンリーの法則)。"],
 ["問いかけ",7,"N₂の分圧は 2.0×10⁵×4/5 = 1.6×10⁵ Pa。溶ける量は 0.70×10⁻³×1.6 ≒ 1.1×10⁻³ mol。"]
];

KW_R[9]=[
 ["蒸気圧降下",1,"不揮発性の溶質が溶けると、溶液の蒸気圧は純溶媒より低くなる。"],
 ["沸点上昇",2,"沸騰は蒸気圧=外圧。溶液は蒸気圧が低いため沸点が高くなる(Δt_b)。"],
 ["凝固点降下",3,"溶液の凝固点は純溶媒より低い(Δt_f)。冷却曲線は右下がりになる。"],
 ["質量モル濃度とΔt=Km",4,"m=溶質の物質量/溶媒の質量[kg]。Δt=K×m。水は K_b=0.52、K_f=1.85 K・kg/mol。"],
 ["沸点・凝固点の計算",5,"グルコース9.0 g+水200 g: m=0.25 mol/kg、凝固点 −0.46℃、沸点 100.13℃。"],
 ["電解質の場合",6,"電離後の粒子の質量モル濃度で計算。NaCl 0.10 mol/水500 g: 粒子0.40 mol/kg、凝固点 −0.74℃。"],
 ["問いかけ",7,"CaCl₂は3粒子。0.10×3/0.500=0.60 mol/kg、Δt_f=1.85×0.60=1.11 K。"]
];

KW_R[10]=[
 ["浸透圧",1,"半透膜は溶媒だけを通す。溶媒が濃い溶液へ移動する現象が浸透。液面差をなくすために加える圧力が浸透圧。"],
 ["ファントホッフの法則",2,"希薄溶液で ΠV=nRT、Π=cRT。気体の状態方程式と同じ形。"],
 ["浸透圧の計算",3,"グルコース0.10 mol/L・27℃: Π=0.10×8.3×10³×300≒2.5×10⁵ Pa。電解質は電離後の粒子で数える。M=wRT/(ΠV)。"],
 ["コロイドとは",4,"直径1〜100 nmの粒子。ろ紙は通るが半透膜は通らない。分散質・分散媒、ゾルとゲル。"],
 ["コロイドの性質",5,"チンダル現象・ブラウン運動・電気泳動・透析。"],
 ["凝析",6,"疎水コロイドは少量の電解質で沈殿(凝析)。反対符号で価数の大きいイオンほど有効(負コロイド: Al³⁺>Ca²⁺>Na⁺)。"],
 ["塩析と保護コロイド",7,"親水コロイドは多量の電解質で沈殿(塩析)。親水コロイドが疎水コロイドを守るのが保護コロイド。"],
 ["問いかけ",8,"正コロイドには価数の大きい陰イオン。Na₃PO₄ が最も有効。"]
];

KW_R[11]=[
 ["発熱反応と吸熱反応",1,"熱を出す反応が発熱反応(周囲の温度上昇)、吸収する反応が吸熱反応(温度低下)。"],
 ["熱化学方程式",2,"状態を書く・係数は物質量・反応熱は右辺(発熱+、吸熱−)・等号。C(黒鉛)+O₂(気)=CO₂(気)+394 kJ。"],
 ["反応熱の種類",3,"燃焼熱・生成熱・中和熱(56 kJ/mol)・溶解熱・融解熱・蒸発熱。いずれも物質1 molあたり。"],
 ["熱量の測定",4,"q=m×c×ΔT。HCl 50 mL+NaOH 50 mL(各1.0 mol/L)で6.7 K上昇→2.8 kJ→中和熱56 kJ/mol。"],
 ["熱量の計算",5,"熱量は物質量に比例。H₂ 4.0 g(2.0 mol)の燃焼: 286×2.0=572 kJ。"],
 ["問いかけ",6,"CH₄ 4.0 g=0.25 mol、891×0.25≒2.2×10² kJ。"]
];

KW_R[12]=[
 ["ヘスの法則",1,"反応熱の総和は、反応の道すじによらず、はじめと終わりの状態で決まる。C→CO(111)+CO→CO₂(283)=394 kJ。"],
 ["熱化学方程式の加減",2,"式を足し引きして反応熱を求める。(1)+(2)×2−(3)でCH₄の生成熱75 kJ。"],
 ["生成熱から反応熱",3,"Q=(生成物の生成熱の和)−(反応物の生成熱の和)。単体の生成熱は0。"],
 ["問いかけ",4,"C₂H₄の燃焼: (2×394+2×286)−(−52)=1412 kJ。"],
 ["結合エネルギー",5,"気体分子の共有結合1 molを切るのに必要なエネルギー。H−H 436、O=O 498、H−O 463、C−H 416 など。"],
 ["結合エネルギーから反応熱",6,"H₂+Cl₂→2HCl: 切る436+243=679、つくる2×432=864、Q=864−679=185 kJ。"]
];

KW_R[13]=[
 ["電気分解とは",1,"電源の−極につないだ電極が陰極(還元)、+極が陽極(酸化)。CuCl₂水溶液: 陰極でCu析出、陽極でCl₂発生。"],
 ["陽極の反応 Step1・2",2,"上から順に調べ、当てはまれば終わり。Step1 極板がCu・Agなら溶ける。Step2 Cl⁻・Br⁻・I⁻ があればハロゲン発生(F⁻は酸化されない)。"],
 ["陽極の反応 Step3",3,"どちらもなければ水が酸化: 2H₂O → O₂ + 4H⁺ + 4e⁻。OH⁻が多いときは両辺に4OH⁻を足し 4OH⁻ → O₂ + 2H₂O + 4e⁻。"],
 ["陰極の反応",4,"Step1 Cu²⁺・Ag⁺ などは金属が析出(Na⁺・Mg²⁺・Al³⁺ は析出しない)。Step2 H₂発生: 2H⁺ + 2e⁻ → H₂。H⁺が少ないときは両辺に2OH⁻を足し 2H₂O + 2e⁻ → H₂ + 2OH⁻。"],
 ["水溶液ごとの結果",5,"CuSO₄(Pt): Cu/O₂、NaCl(C): H₂/Cl₂、NaOH・H₂SO₄(Pt): H₂/O₂、CuSO₄(Cu): Cu析出/Cu溶解。"],
 ["ファラデーの法則",6,"Q=I×t [C]。F=9.65×10⁴ C/mol。n(e⁻)=Q/F、反応式の係数比で物質量を求める。"],
 ["電気量と物質の量",7,"CuSO₄・Pt・0.50 A・1930 s: Q=965 C、e⁻ 0.010 mol、Cu 0.32 g、O₂ 56 mL。"],
 ["問いかけ",8,"NaCl・Pt・0.20 A・9650 s: Q=1930 C、e⁻ 0.020 mol、H₂ 0.010 mol=224 mL。"]
];

KW_R[14]=[
 ["電解精錬",1,"粗銅を陽極、純銅を陰極に。Zn・Fe・Niは溶け、Ag・Auは陽極泥になる。陰極にCuが析出。"],
 ["電気めっき",2,"めっきする物を陰極、めっき金属を陽極に。Ag⁺+e⁻→Ag。0.50 A・4825 sでAg約2.7 g。"],
 ["問いかけ",3,"Cu 6.35 g=0.100 mol、e⁻ 0.200 mol、Q=0.200×96500=1.93×10⁴ C。"],
 ["イオン交換膜法",4,"陽イオン交換膜で仕切る。陽極でCl₂、陰極でH₂とOH⁻。Na⁺が膜を通り陰極室にNaOH。"],
 ["NaOH製造の計算",5,"5.0 A・9650 s: e⁻ 0.50 mol、NaOH 20 g、Cl₂ 5.6 L。"]
];

KW_R["補14"]=[
 ["鉄の腐食",1,"水と酸素で鉄の表面に小さな電池ができる。負極: Fe → Fe²⁺ + 2e⁻、正極: O₂ + 2H₂O + 4e⁻ → 4OH⁻。赤さびは Fe₂O₃・nH₂O。"],
 ["異種金属の接触",2,"イオン化傾向が大きいほうが負極になって溶ける。Fe+Cu なら Fe が、Fe+Zn なら Zn が溶ける。"],
 ["トタンとブリキ",3,"トタン(Zn めっき)は傷ついても Zn が先に溶け鉄を守る(犠牲防食)。ブリキ(Sn めっき)は傷つくと Fe が先に溶ける。"],
 ["問いかけ",4,"傷ついたトタンとブリキで鉄が先に腐食するのはブリキ(イオン化傾向 Zn > Fe > Sn)。"],
 ["防食の方法",5,"塗装・めっき、電気防食(Zn・Mg をつなぐ)、酸化被膜(Al)・ステンレス鋼。"]
];
KW_R[15]=[
 ["反応速度",1,"単位時間あたりの濃度の変化量。v = (c₁ − c₂)/(t₂ − t₁)、単位は mol/(L·s)。"],
 ["平均の反応速度",2,"ある時間の区間での濃度変化 ÷ 時間。反応が進むと濃度が下がり、速さは小さくなる。"],
 ["衝突",3,"反応は粒子どうしの衝突で起こる。濃度が大きいほど衝突の回数が増え、反応は速くなる。"],
 ["活性化エネルギー",4,"反応が起こるために越える、エネルギーの山の高さ(Eₐ)。小さいほど反応は速い。"],
 ["温度の影響",5,"温度が高いと Eₐ 以上のエネルギーをもつ粒子の割合が増え、反応が速くなる。目安: 10 K で 2〜3 倍。"],
 ["触媒",6,"自身は変化せず、Eₐ を小さくして反応速度を大きくする。反応熱は変わらない。"],
 ["係数比",7,"物質ごとの反応速度の比は、反応式の係数の比に等しい。N₂ : H₂ : NH₃ = 1 : 3 : 2。"],
 ["問いかけ",8,"v(NH₃) = 0.060 のとき v(H₂) = 0.060 × 3/2 = 0.090 mol/(L·s)。"]
];
KW_R[16]=[
 ["反応速度式",1,"反応速度を濃度で表した式。v = k[A]ᵃ[B]ᵇ のように、濃度の累乗に比例する。"],
 ["1次反応",2,"v = k[A]。反応速度が濃度の 1 乗に比例する。H₂O₂ の分解は k ≒ 0.05 /s。"],
 ["速度定数",3,"反応速度式の比例定数 k。温度・触媒で変わり、濃度では変わらない。"],
 ["2次反応",4,"v = k[A]²。濃度が 2 倍になると、反応速度は 4 倍になる。"],
 ["反応次数",5,"反応速度式の指数。係数とは限らず、濃度を変えた実験で決める。"],
 ["速度定数の計算",6,"実験の値を代入して k を求める。単位は反応速度の単位から逆算する。"],
 ["問いかけ",7,"v = k[NO]²[O₂] で、[NO] 2 倍・[O₂] 半分 → 2² × 1/2 = 2 倍。"]
];
KW_R[17]=[
 ["平衡状態",1,"正反応と逆反応の速さが等しくなり、見かけ上、変化が止まった状態。"],
 ["可逆反応",1,"正反応にも逆反応にも進む反応。⇌ で表す。"],
 ["動的平衡",2,"反応は止まらず、正反応と逆反応が同じ速さで進み続けている状態。"],
 ["ルシャトリエの原理",3,"平衡状態の条件を変えると、その変化をやわらげる向きに平衡が移動する。"],
 ["濃度の変化",4,"増やした物質は減る向きへ、減らした物質は増える向きへ平衡が移動する。"],
 ["圧力の変化",5,"加圧すると気体の分子の数が減る向きへ移動。分子数が同じなら移動しない。"],
 ["温度の変化",6,"加熱すると吸熱の向きへ、冷却すると発熱の向きへ移動する。"],
 ["触媒",7,"平衡に達する時間を短くするが、平衡の位置は変えない。"],
 ["問いかけ",8,"H₂ + I₂ ⇌ 2HI は両辺の分子数が同じ → 圧力を変えても移動しない。"]
];
KW_R[18]=[
 ["質量作用の法則",1,"平衡状態では、生成物の濃度の係数乗の積 ÷ 反応物の濃度の係数乗の積が、温度一定なら一定になる。"],
 ["平衡定数",1,"質量作用の法則の一定値 K。濃度で表すと濃度平衡定数。"],
 ["平衡定数の性質",2,"K は温度だけで決まる。濃度・圧力・触媒では変わらない。固体・液体は式に入れない。"],
 ["平衡定数を求める",3,"変化量の表をつくり、平衡時の濃度を K の式に代入する。"],
 ["平衡量を求める",4,"変化量を x とおき、K の式に代入して解く。平方根がとれる数値が多い。"],
 ["圧平衡定数",5,"気体の分圧で表した平衡定数 Kp。単位は圧力の単位から決まる。"],
 ["温度と平衡定数",6,"発熱反応は温度を上げると K が小さく、吸熱反応は温度を上げると K が大きくなる。"],
 ["問いかけ",7,"反応式を逆向きに書くと、平衡定数は逆数になる。"]
];
KW_R[19]=[
 ["電離平衡",1,"弱酸・弱塩基は、一部だけが電離して、電離していない分子とイオンが平衡状態になる。"],
 ["電離定数",2,"電離平衡の平衡定数。酢酸では Ka = [CH₃COO⁻][H⁺] ÷ [CH₃COOH]。"],
 ["電離度と Ka",3,"α が小さいとき Ka ≒ cα²。[H⁺] = cα = √(cKa)。"],
 ["酢酸の pH",4,"0.10 mol/L 酢酸(Ka = 2.7×10⁻⁵)は [H⁺] = 1.6×10⁻³、pH 2.8。"],
 ["弱塩基の pH",5,"[OH⁻] = √(cKb) から pOH、pH = 14 − pOH を求める。"],
 ["濃度と電離度",6,"α = √(Ka ÷ c)。うすめるほど電離度は大きくなる(希釈律)。"],
 ["問いかけ",7,"100 倍にうすめると α は √100 = 10 倍。"]
];
KW_R[20]=[
 ["加水分解",1,"弱酸や弱塩基のイオンが水と反応して、OH⁻ や H⁺ を生じる変化。"],
 ["酸性・中性の塩",2,"NH₄Cl は酸性、NaCl は中性。"],
 ["塩の液性",3,"強酸 + 強塩基は中性、強酸 + 弱塩基は酸性、弱酸 + 強塩基は塩基性。強い方の性質が出る。"],
 ["加水分解定数",4,"Kh = Kw ÷ Ka。[OH⁻] = √(cKh)。"],
 ["緩衝液",5,"弱酸とその塩(または弱塩基とその塩)の混合液。少量の酸・塩基で pH がほとんど変わらない。"],
 ["緩衝液の pH",6,"[H⁺] = Ka × [弱酸] ÷ [塩]。うすめても比が変わらないので pH は変わらない。"],
 ["問いかけ",7,"H⁺ を加えると CH₃COO⁻ が減り CH₃COOH が増える。"]
];
KW_R[21]=[
 ["溶解度積",1,"溶解平衡の平衡定数。AgCl では Ksp = [Ag⁺][Cl⁻]。固体は式に入れない。"],
 ["沈殿の条件",2,"イオン濃度の積 > Ksp で沈殿する。= で飽和、< で未飽和。"],
 ["飽和水溶液",3,"[Ag⁺] = [Cl⁻] = √Ksp = 1.3×10⁻⁵ mol/L。"],
 ["沈殿が生じるか",4,"混合後の濃度の積を Ksp と比べる。"],
 ["共通イオン効果",5,"共通するイオンを加えると溶解度が小さくなる。"],
 ["分別沈殿",6,"沈殿し始める濃度が小さい方が先に沈殿する。"],
 ["問いかけ",7,"積 1.0×10⁻¹⁰ < Ksp 1.8×10⁻¹⁰ → 沈殿しない。"]
];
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


BOOKS[0].kz={"1":{t:"物質の分類",p:10,c:4,k:"",f:""},"w1":{t:"物質の分類",p:2,c:1,k:"ワーク",f:"化学基礎_第1回_ワーク.pdf"},"a1":{t:"物質の分類",p:1,c:1,k:"解答",f:"化学基礎_第1回_解答.pdf"},"2":{t:"混合物の分離",p:10,c:4,k:"",f:""},"w2":{t:"混合物の分離",p:2,c:1,k:"ワーク",f:"化学基礎_第2回_ワーク.pdf"},"a2":{t:"混合物の分離",p:1,c:1,k:"解答",f:"化学基礎_第2回_解答.pdf"},"3":{t:"構成元素の確認",p:8,c:3,k:"",f:""},"w3":{t:"構成元素の確認",p:2,c:1,k:"ワーク",f:"化学基礎_第3回_ワーク.pdf"},"a3":{t:"構成元素の確認",p:1,c:1,k:"解答",f:"化学基礎_第3回_解答.pdf"},"w4":{t:"状態変化と熱運動",p:2,c:1,k:"ワーク",f:"化学基礎_第4回_ワーク.pdf"},"a4":{t:"状態変化と熱運動",p:1,c:1,k:"解答",f:"化学基礎_第4回_解答.pdf"},"w5":{t:"原子の構造",p:2,c:1,k:"ワーク",f:"化学基礎_第5回_ワーク.pdf"},"a5":{t:"原子の構造",p:1,c:1,k:"解答",f:"化学基礎_第5回_解答.pdf"},"w6":{t:"電子配置",p:2,c:1,k:"ワーク",f:"化学基礎_第6回_ワーク.pdf"},"a6":{t:"電子配置",p:1,c:1,k:"解答",f:"化学基礎_第6回_解答.pdf"},"w7":{t:"周期表と元素の性質",p:2,c:1,k:"ワーク",f:"化学基礎_第7回_ワーク.pdf"},"a7":{t:"周期表と元素の性質",p:1,c:1,k:"解答",f:"化学基礎_第7回_解答.pdf"},"w8":{t:"イオンとイオン結合",p:2,c:1,k:"ワーク",f:"化学基礎_第8回_ワーク.pdf"},"a8":{t:"イオンとイオン結合",p:1,c:1,k:"解答",f:"化学基礎_第8回_解答.pdf"},"w9":{t:"共有結合と分子",p:2,c:1,k:"ワーク",f:"化学基礎_第9回_ワーク.pdf"},"a9":{t:"共有結合と分子",p:1,c:1,k:"解答",f:"化学基礎_第9回_解答.pdf"},"w10":{t:"分子の極性と分子間力",p:2,c:1,k:"ワーク",f:"化学基礎_第10回_ワーク.pdf"},"a10":{t:"分子の極性と分子間力",p:1,c:1,k:"解答",f:"化学基礎_第10回_解答.pdf"},"w11":{t:"金属結合と結晶",p:2,c:1,k:"ワーク",f:"化学基礎_第11回_ワーク.pdf"},"a11":{t:"金属結合と結晶",p:1,c:1,k:"解答",f:"化学基礎_第11回_解答.pdf"},"w12":{t:"原子量と物質量",p:2,c:1,k:"ワーク",f:"化学基礎_第12回_ワーク.pdf"},"a12":{t:"原子量と物質量",p:1,c:1,k:"解答",f:"化学基礎_第12回_解答.pdf"},"w13":{t:"化学反応式と量的関係",p:2,c:1,k:"ワーク",f:"化学基礎_第13回_ワーク.pdf"},"a13":{t:"化学反応式と量的関係",p:1,c:1,k:"解答",f:"化学基礎_第13回_解答.pdf"},"w14":{t:"酸と塩基の性質",p:2,c:1,k:"ワーク",f:"化学基礎_第14回_ワーク.pdf"},"a14":{t:"酸と塩基の性質",p:1,c:1,k:"解答",f:"化学基礎_第14回_解答.pdf"},"w15":{t:"中和",p:2,c:1,k:"ワーク",f:"化学基礎_第15回_ワーク.pdf"},"a15":{t:"中和",p:1,c:1,k:"解答",f:"化学基礎_第15回_解答.pdf"},"w16":{t:"酸化還元反応",p:2,c:1,k:"ワーク",f:"化学基礎_第16回_ワーク.pdf"},"a16":{t:"酸化還元反応",p:1,c:1,k:"解答",f:"化学基礎_第16回_解答.pdf"},"w17":{t:"金属のイオン化傾向",p:2,c:1,k:"ワーク",f:"化学基礎_第17回_ワーク.pdf"},"a17":{t:"金属のイオン化傾向",p:1,c:1,k:"解答",f:"化学基礎_第17回_解答.pdf"},"w18":{t:"電池",p:2,c:1,k:"ワーク",f:"化学基礎_第18回_ワーク.pdf"},"a18":{t:"電池",p:1,c:1,k:"解答",f:"化学基礎_第18回_解答.pdf"},"w19":{t:"金属の製錬と精錬",p:2,c:1,k:"ワーク",f:"化学基礎_第19回_ワーク.pdf"},"a19":{t:"金属の製錬と精錬",p:1,c:1,k:"解答",f:"化学基礎_第19回_解答.pdf"},"w20":{t:"身近な化学(合金と高分子)",p:2,c:1,k:"ワーク",f:"化学基礎_第20回_ワーク.pdf"},"a20":{t:"身近な化学(合金と高分子)",p:1,c:1,k:"解答",f:"化学基礎_第20回_解答.pdf"},"w21":{t:"化学の基本法則",p:2,c:1,k:"ワーク",f:"化学基礎_第21回_ワーク.pdf"},"a21":{t:"化学の基本法則",p:1,c:1,k:"解答",f:"化学基礎_第21回_解答.pdf"}};

BOOKS[0].vid={1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,5:L5,"補5":L5S,6:L6,"ド6":L6D,"基6":L6B,"発6":L6A,7:L7,"補7":L7S,8:L8,"補8":L8S,"補8-2":L8S2,9:L9,"補9":L9S,10:L10,"補10":L10S,"補10-2":L10S2,11:L11,"補11":L11S,12:L12,"補12":L12S,"補12-2":L12S2,13:L13,"補13":L13S,14:L14,"補14":L14S,"補14-2":L14S2,15:L15,"補15":L15S,"補15-2":L15S2,"補15-3":L15S3,16:L16,17:L17,"補16":L16S,"補16-2":L16S2,"補17":L17S,18:L18,19:L19,20:L20,21:L21};
window.__EV=function(x){return eval(x);};


























/*KZR*/BOOKS[1].kz={"rw1":{t:"理論化学 第1回",p:2,c:1,k:"ワーク",f:"理論化学_第1回_ワーク.pdf"},"ra1":{t:"理論化学 第1回",p:1,c:1,k:"解答",f:"理論化学_第1回_解答.pdf"},"rw2":{t:"理論化学 第2回",p:2,c:1,k:"ワーク",f:"理論化学_第2回_ワーク.pdf"},"ra2":{t:"理論化学 第2回",p:1,c:1,k:"解答",f:"理論化学_第2回_解答.pdf"},"rw3":{t:"理論化学 第3回",p:2,c:1,k:"ワーク",f:"理論化学_第3回_ワーク.pdf"},"ra3":{t:"理論化学 第3回",p:1,c:1,k:"解答",f:"理論化学_第3回_解答.pdf"},"rw4":{t:"理論化学 第4回",p:2,c:1,k:"ワーク",f:"理論化学_第4回_ワーク.pdf"},"ra4":{t:"理論化学 第4回",p:1,c:1,k:"解答",f:"理論化学_第4回_解答.pdf"},"rw5":{t:"理論化学 第5回",p:2,c:1,k:"ワーク",f:"理論化学_第5回_ワーク.pdf"},"ra5":{t:"理論化学 第5回",p:1,c:1,k:"解答",f:"理論化学_第5回_解答.pdf"},"rw6":{t:"理論化学 第6回",p:2,c:1,k:"ワーク",f:"理論化学_第6回_ワーク.pdf"},"ra6":{t:"理論化学 第6回",p:1,c:1,k:"解答",f:"理論化学_第6回_解答.pdf"},"rw7":{t:"理論化学 第7回",p:2,c:1,k:"ワーク",f:"理論化学_第7回_ワーク.pdf"},"ra7":{t:"理論化学 第7回",p:1,c:1,k:"解答",f:"理論化学_第7回_解答.pdf"},"rw8":{t:"理論化学 第8回",p:2,c:1,k:"ワーク",f:"理論化学_第8回_ワーク.pdf"},"ra8":{t:"理論化学 第8回",p:1,c:1,k:"解答",f:"理論化学_第8回_解答.pdf"},"rw9":{t:"理論化学 第9回",p:2,c:1,k:"ワーク",f:"理論化学_第9回_ワーク.pdf"},"ra9":{t:"理論化学 第9回",p:1,c:1,k:"解答",f:"理論化学_第9回_解答.pdf"},"rw10":{t:"理論化学 第10回",p:2,c:1,k:"ワーク",f:"理論化学_第10回_ワーク.pdf"},"ra10":{t:"理論化学 第10回",p:1,c:1,k:"解答",f:"理論化学_第10回_解答.pdf"},"rw11":{t:"理論化学 第11回",p:2,c:1,k:"ワーク",f:"理論化学_第11回_ワーク.pdf"},"ra11":{t:"理論化学 第11回",p:1,c:1,k:"解答",f:"理論化学_第11回_解答.pdf"},"rw12":{t:"理論化学 第12回",p:2,c:1,k:"ワーク",f:"理論化学_第12回_ワーク.pdf"},"ra12":{t:"理論化学 第12回",p:1,c:1,k:"解答",f:"理論化学_第12回_解答.pdf"},"rw13":{t:"理論化学 第13回",p:2,c:1,k:"ワーク",f:"理論化学_第13回_ワーク.pdf"},"ra13":{t:"理論化学 第13回",p:1,c:1,k:"解答",f:"理論化学_第13回_解答.pdf"},"rw14":{t:"理論化学 第14回",p:2,c:1,k:"ワーク",f:"理論化学_第14回_ワーク.pdf"},"ra14":{t:"理論化学 第14回",p:1,c:1,k:"解答",f:"理論化学_第14回_解答.pdf"},"rws14":{t:"理論化学 補14",p:2,c:1,k:"ワーク",f:"理論化学_補14_ワーク.pdf"},"ras14":{t:"理論化学 補14",p:1,c:1,k:"解答",f:"理論化学_補14_解答.pdf"},"rw15":{t:"理論化学 第15回",p:2,c:1,k:"ワーク",f:"理論化学_第15回_ワーク.pdf"},"ra15":{t:"理論化学 第15回",p:1,c:1,k:"解答",f:"理論化学_第15回_解答.pdf"}};/*KZRend*/

/*SHR*/var SHIRYO=SHIRYO||{};
SHIRYO["物質の変化とエネルギー"]=[
{t:"電気分解 式の立てかた",sub:"第13回で紹介",c:"#E8793B",
 html:'<h4 style="--c:#D0453A">陽極(+): 酸化 ― 電子を放出する</h4>'+SHT2("#D0453A",{eq:[3]},["ステップ","調べること","当てはまれば","反応式"],[
  ["Step 1","極板が Cu・Ag など(Pt・C 以外の金属)か","極板が溶ける","Cu → Cu²⁺ + 2e⁻"],
  ["Step 2","溶液に Cl⁻・Br⁻・I⁻ があるか","ハロゲンが発生","2Cl⁻ → Cl₂ + 2e⁻"],
  ["Step 3","どちらも当てはまらない","H₂O から O₂ が発生","2H₂O → O₂ + 4H⁺ + 4e⁻"],
  ["Step 3(OH⁻ があるとき)","塩基性で OH⁻ が多い","両辺に 4OH⁻ を足す","4OH⁻ → O₂ + 2H₂O + 4e⁻"]])+
 '<h4 style="--c:#3F7FD0">陰極(−): 還元 ― 電子を受け取る</h4>'+SHT2("#3F7FD0",{eq:[3]},["ステップ","調べること","当てはまれば","反応式"],[
  ["Step 1","溶液に Cu²⁺・Ag⁺ など(イオン化傾向が小さい金属のイオン)があるか","金属が析出","Ag⁺ + e⁻ → Ag<br>Cu²⁺ + 2e⁻ → Cu"],
  ["Step 2","どちらも当てはまらない","H₂ が発生(酸性)","2H⁺ + 2e⁻ → H₂"],
  ["Step 2(H⁺ が少ないとき)","中性・塩基性","両辺に 2OH⁻ を足す<br>(2H⁺ + 2OH⁻ = 2H₂O)","2H₂O + 2e⁻ → H₂ + 2OH⁻"]])+
 '<p class="shn">上から順に調べ、当てはまったらそこで終わり。<br>O₂ は e⁻ 4 個で 1 個、H₂ は e⁻ 2 個で 1 個、Cl₂ は e⁻ 2 個で 1 個(電気量の計算で使う)。<br>Na⁺・K⁺・Mg²⁺・Al³⁺ など、イオン化傾向が大きい金属のイオンは水溶液中では析出しない。F⁻ は水溶液中では酸化されず、水が酸化される(Step 3)。</p>'}
];
SHIRYO["反応の速さと化学平衡"]=[
{t:"反応速度のまとめ",sub:"第15回で紹介",c:"#3FA57A",
 html:'<h4 style="--c:#3FA57A">反応速度の表し方</h4>'+SHT2("#3FA57A",{},["項目","内容"],[
  ["反応速度 v","単位時間あたりの濃度の変化量(単位 mol/(L·s))"],
  ["平均の反応速度","v = "+FR("c₁ − c₂","t₂ − t₁")+"(t₁ から t₂ の間に c₁ から c₂ へ変化)"],
  ["反応が進むと","反応物の濃度が下がる → 反応速度は小さくなる"]])+
 '<h4 style="--c:#3F7FD0">H₂O₂ の分解 2H₂O₂ → 2H₂O + O₂(例)</h4>'+SHT2("#3F7FD0",{},["区間","濃度の変化 [mol/L]","平均の反応速度 [mol/(L·s)]"],[
  ["0〜10 s","1.00 → 0.61","0.039"],["10〜20 s","0.61 → 0.37","0.024"],["20〜30 s","0.37 → 0.22","0.015"],["30〜40 s","0.22 → 0.14","0.008"]],["s","s","w","w"])+
 '<h4 style="--c:#E8793B">反応速度と係数</h4>'+SHT2("#E8793B",{},["N₂ + 3H₂ → 2NH₃","N₂","H₂","NH₃"],[
  ["係数","1","3","2"],["反応速度(例)","0.10","0.30","0.20"]])+
 '<p class="shn">物質ごとの反応速度の比は、反応式の係数の比に等しい。<br>反応物は「減る速さ」、生成物は「増える速さ」で表す(どちらも正の値)。</p>'},
{t:"反応を速くする条件と活性化エネルギー",sub:"第15回で紹介",c:"#E8793B",
 html:'<h4 style="--c:#E8793B">反応速度を大きくするもの</h4>'+SHT2("#E8793B",{},["条件","なぜ速くなるか","ポイント"],[
  ["濃度を大きくする","粒子の衝突の回数が増える","気体は圧力を高くしても同じ"],
  ["温度を高くする","Eₐ 以上のエネルギーをもつ粒子の割合が増える","10 K 上がると 2〜3 倍が目安"],
  ["触媒を加える","活性化エネルギー Eₐ が小さくなる","反応熱(ΔH)は変わらない。触媒自身は変化しない"]])+
 '<h4 style="--c:#3F7FD0">活性化エネルギーのエネルギー図</h4><svg viewBox="0 0 520 250" style="width:100%;max-width:560px;display:block;margin:6px auto;background:#fff;border:1px solid #D9DEE3;border-radius:10px"><path d="M40 224 H500 M40 224 V24" style="fill:none;stroke:#16262B;stroke-width:2"/><path d="M60 170 H130 C190 170 200 50 250 50 C300 50 310 200 370 200 H460" style="fill:none;stroke:#16262B;stroke-width:3.4;stroke-linecap:round"/><path d="M60 170 H130 C175 170 205 100 250 100 C295 100 320 200 370 200 H460" style="fill:none;stroke:#3F7FD0;stroke-width:3.4;stroke-linecap:round"/><path d="M90 168 V52 M90 50 H250" style="fill:none;stroke:#D0453A;stroke-width:2.2;stroke-dasharray:4 4"/><path d="M85 60 L90 50 L95 60" style="fill:none;stroke:#D0453A;stroke-width:2.2"/><path d="M150 168 V102 M145 112 L150 102 L155 112 M150 100 H250" style="fill:none;stroke:#3F7FD0;stroke-width:2.2"/><path d="M420 174 V198 M415 190 L420 200 L425 190" style="fill:none;stroke:#3FA57A;stroke-width:2.2"/><g font-size="13" font-family="sans-serif" fill="#16262B"><text x="98" y="118" fill="#D0453A" font-weight="700">Eₐ</text><text x="158" y="140" fill="#3F7FD0" font-weight="700">Eₐ′</text><text x="274" y="40">触媒なし</text><text x="224" y="126" fill="#3F7FD0">触媒あり</text><text x="62" y="190">反応物</text><text x="410" y="220">生成物</text><text x="428" y="192" fill="#3FA57A" font-weight="700">ΔH</text><text x="46" y="20">エネルギー</text><text x="400" y="244">反応の進行 →</text></g></svg>'+
 '<p class="shn">反応するには、Eₐ(山の高さ)以上のエネルギーで衝突する必要がある。<br>触媒は山を低くするだけで、反応物と生成物のエネルギー差(反応熱)は変えない。</p>'}
];
/*SHRend*/

/*EXP*/window.CHAL=CHAL;window.SHIRYO=SHIRYO;/*EXPend*/

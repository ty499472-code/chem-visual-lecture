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
  var body='M'+l+' '+top+' L'+(cx-sw/2)+' '+(top+h)+' L'+(cx-sw/2)+' '+(top+h+st)+' L'+(cx+sw/2)+' '+(top+h+st+(o.cut?10:0))+' L'+(cx+sw/2)+' '+(top+h)+' L'+r+' '+top;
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

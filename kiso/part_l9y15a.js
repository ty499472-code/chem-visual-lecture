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

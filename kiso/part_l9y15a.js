/* ===== 実験器具(精巧版)共通パーツ: ビュレット・コニカルビーカー・ホールピペット・スタンド =====
   使い方: defs15() をSVG先頭に1回入れる。各関数は G(t,…) でフェードインする文字列を返す。 */
function defs15(){return '<defs><linearGradient id="gl15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#DCE8F2" stop-opacity=".72"/><stop offset=".7" stop-color="#F1F6FB" stop-opacity=".62"/><stop offset="1" stop-color="#BFD0E0" stop-opacity=".85"/></linearGradient><linearGradient id="lq15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#D2E4F8"/><stop offset=".5" stop-color="#A5C6F0"/><stop offset="1" stop-color="#86AEE2"/></linearGradient><linearGradient id="lr15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F8DAD6"/><stop offset=".5" stop-color="#F0B3AE"/><stop offset="1" stop-color="#E69A94"/></linearGradient><linearGradient id="pk15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F9D2E0"/><stop offset=".5" stop-color="#F0A3BE"/><stop offset="1" stop-color="#E7819F"/></linearGradient><linearGradient id="mt15" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E9EEF1"/><stop offset="1" stop-color="#9AA7AF"/></linearGradient></defs>';}
var GS15='#6F7F89';
/* ビュレット x:中心, y0:上端, len:管の長さ, fill:液面までの深さ */
function burette15(x,y0,len,fill,t){var o='',i,y;
  o+='<path d="M'+(x-24)+' '+(y0-16)+' L'+(x-11)+' '+y0+' L'+(x+11)+' '+y0+' L'+(x+24)+' '+(y0-16)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.5"/>';
  o+='<rect x="'+(x-11)+'" y="'+y0+'" width="22" height="'+len+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.6"/>';
  o+='<rect x="'+(x-9.4)+'" y="'+(y0+fill)+'" width="18.8" height="'+(len-fill)+'" style="fill:url(#lq15)"/><ellipse cx="'+x+'" cy="'+(y0+fill)+'" rx="9.4" ry="2.2" style="fill:#7FA7DC;stroke:#6B93C9;stroke-width:.8"/>';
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
function pipette15(x,y,t){var o='';
  o+='<rect x="'+(x-4.2)+'" y="'+y+'" width="8.4" height="58" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/>';
  o+='<ellipse cx="'+x+'" cy="'+(y+84)+'" rx="16" ry="26" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.5"/>';
  o+='<rect x="'+(x-4.2)+'" y="'+(y+108)+'" width="8.4" height="46" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4"/>';
  o+='<path d="M'+(x-4.2)+' '+(y+154)+' L'+(x-1.6)+' '+(y+176)+' L'+(x+1.6)+' '+(y+176)+' L'+(x+4.2)+' '+(y+154)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.2"/>';
  o+='<ellipse cx="'+x+'" cy="'+(y+88)+'" rx="14" ry="21" style="fill:url(#lr15);opacity:.95"/><rect x="'+(x-3)+'" y="'+(y+108)+'" width="6" height="48" style="fill:url(#lr15)"/><rect x="'+(x-3)+'" y="'+(y+38)+'" width="6" height="22" style="fill:url(#lr15)"/>';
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

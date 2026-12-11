/* ===== 実験器具(精巧版)共通パーツ: ビュレット・コニカルビーカー・ホールピペット・スタンド =====
   使い方: defs15() をSVG先頭に1回入れる。各関数は G(t,…) でフェードインする文字列を返す。 */
function defs15(){return '<defs><linearGradient id="gl15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#DCE8F2" stop-opacity=".72"/><stop offset=".7" stop-color="#F1F6FB" stop-opacity=".62"/><stop offset="1" stop-color="#BFD0E0" stop-opacity=".85"/></linearGradient><linearGradient id="lq15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#D2E4F8"/><stop offset=".5" stop-color="#A5C6F0"/><stop offset="1" stop-color="#86AEE2"/></linearGradient><linearGradient id="lr15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F8DAD6"/><stop offset=".5" stop-color="#F0B3AE"/><stop offset="1" stop-color="#E69A94"/></linearGradient><linearGradient id="pk15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F9D2E0"/><stop offset=".5" stop-color="#F0A3BE"/><stop offset="1" stop-color="#E7819F"/></linearGradient><linearGradient id="vg15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F6E2AE"/><stop offset=".5" stop-color="#EBC468"/><stop offset="1" stop-color="#DDAE4C"/></linearGradient><linearGradient id="va15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#FCF3D8"/><stop offset=".5" stop-color="#F6E5B0"/><stop offset="1" stop-color="#EDD58E"/></linearGradient><linearGradient id="mt15" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E9EEF1"/><stop offset="1" stop-color="#9AA7AF"/></linearGradient><linearGradient id="kp15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#C25A9E"/><stop offset=".5" stop-color="#9A2F7A"/><stop offset="1" stop-color="#7A2060"/></linearGradient><linearGradient id="wr15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#D0608E"/><stop offset=".5" stop-color="#B0306A"/><stop offset="1" stop-color="#8E2252"/></linearGradient><linearGradient id="bu15" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#6E9BEA"/><stop offset=".5" stop-color="#3E6CD6"/><stop offset="1" stop-color="#2A52B4"/></linearGradient></defs>';}
var GS15='#6F7F89';
/* 器具の輪郭: 半幅の関数 hw(y) から左右対称の閉じた輪郭を作る。d:内側へのずらし(液の形に使う), y0〜y1:範囲 */
function sm15(u){return u<=0?0:u>=1?1:(1-Math.cos(Math.PI*u))/2;}
function prof15(x,y0,y1,hw,d,st){var L=[],R=[],v,w,f=function(n){return n.toFixed(1);};st=st||1.5;d=d||0;
  for(v=y0;v<y1;v+=st){w=Math.max(.3,hw(v)-d);L.push(f(x-w)+' '+f(v));R.unshift(f(x+w)+' '+f(v));}
  w=Math.max(.3,hw(y1)-d);L.push(f(x-w)+' '+f(y1));R.unshift(f(x+w)+' '+f(y1));
  return 'M'+L.join(' L')+' L'+R.join(' L')+' Z';}
/* ビュレット x:中心, y0:上端, len:管の長さ, fill:液面までの深さ, an:液面が下がるアニメ [[開始s,長さs,倍率],…], op:{fun:true でロートをのせる}
   管の下: 絞り(+8) → コック(+12, 取っ手は右 x+16〜x+31) → 先端(+44) */
function burette15(x,y0,len,fill,t,an,op){var o='',i,y,lq,yf=y0+fill,yc;op=op||{};
  if(op.fun)o+='<path d="M'+(x-26)+' '+(y0-24)+' L'+(x-6)+' '+(y0-4)+' V'+(y0+10)+' H'+(x+6)+' V'+(y0-4)+' L'+(x+26)+' '+(y0-24)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4;stroke-linejoin:round"/><ellipse cx="'+x+'" cy="'+(y0-24)+'" rx="26" ry="3" style="fill:#fff;opacity:.5;stroke:'+GS15+';stroke-width:1.3"/>';
  o+='<rect x="'+(x-11)+'" y="'+y0+'" width="22" height="'+len+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.6"/>';
  o+='<rect x="'+(x-12.6)+'" y="'+(y0-2)+'" width="25.2" height="4" rx="1.6" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.3"/>';
  lq='<path d="M'+(x-9.4)+' '+(yf-1.6)+' Q'+x+' '+(yf+3.4)+' '+(x+9.4)+' '+(yf-1.6)+' V'+(y0+len)+' H'+(x-9.4)+' Z" style="fill:url(#'+(op.liq||'lq15')+')"/><path d="M'+(x-9.4)+' '+(yf-1.6)+' Q'+x+' '+(yf+3.4)+' '+(x+9.4)+' '+(yf-1.6)+'" style="fill:none;stroke:'+(op.liq?'#6E2558':'#4F7FBF')+';stroke-width:1.4"/>';
  if(an)an.slice().reverse().forEach(function(a){lq=lvl(lq,a[0],a[1],1,a[2]);});
  o+=lq;
  for(i=0;i<=Math.floor((len-20)/8);i++){y=y0+12+i*8;
    o+='<path d="M'+(x-11)+' '+y+' H'+(x+(i%5===0?6:i%5===0?0:-4))+'" style="stroke:#3E4A52;stroke-width:'+(i%5===0?1.2:.75)+'"/>';
    if(i%5===0)o+='<text x="'+(x-14)+'" y="'+(y+2.6)+'" text-anchor="end" style="font:600 7.5px var(--sans);fill:#4B575F">'+(i*2)+'</text>';}
  o+='<rect x="'+(x-8.6)+'" y="'+(y0+5)+'" width="2.2" height="'+(len-10)+'" rx="1.1" style="fill:#fff;opacity:.55"/><rect x="'+(x+6.4)+'" y="'+(y0+5)+'" width="1.4" height="'+(len-10)+'" rx=".7" style="fill:#fff;opacity:.45"/>';
  y=y0+len;yc=y+12;
  /* 絞り → 細い管 */
  o+='<path d="M'+(x-11)+' '+y+' C'+(x-11)+' '+(y+5)+' '+(x-3.6)+' '+(y+4)+' '+(x-3.6)+' '+(y+9)+' V'+(y+30)+' L'+(x-1.4)+' '+(y+44)+' H'+(x+1.4)+' L'+(x+3.6)+' '+(y+30)+' V'+(y+9)+' C'+(x+3.6)+' '+(y+4)+' '+(x+11)+' '+(y+5)+' '+(x+11)+' '+y+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.3;stroke-linejoin:round"/>';
  o+='<path d="M'+x+' '+(y+2)+' V'+(y+42)+'" style="stroke:'+(op.liq?'#C46AA6':'#A5C6F0')+';stroke-width:2.2"/>';
  /* コック: 横向きの栓(胴) + 右の取っ手 */
  o+='<rect x="'+(x+12)+'" y="'+(yc-2)+'" width="8" height="4" rx="1" style="fill:#C9D2D8;stroke:#55616A;stroke-width:.9"/>';
  o+='<rect x="'+(x+19)+'" y="'+(yc-9)+'" width="7" height="18" rx="2.6" style="fill:#2F3A41;stroke:#1E272D;stroke-width:1"/><rect x="'+(x+20.6)+'" y="'+(yc-7)+'" width="1.6" height="14" rx=".8" style="fill:#fff;opacity:.28"/>';
  o+='<path d="M'+(x-14)+' '+(yc-4.6)+' L'+(x+13)+' '+(yc-5.6)+' Q'+(x+16)+' '+yc+' '+(x+13)+' '+(yc+5.6)+' L'+(x-14)+' '+(yc+4.6)+' Q'+(x-17)+' '+yc+' '+(x-14)+' '+(yc-4.6)+' Z" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.3"/>';
  o+='<path d="M'+(x-12)+' '+(yc-2.2)+' L'+(x+11)+' '+(yc-3)+'" style="stroke:#fff;stroke-width:1.4;opacity:.75;stroke-linecap:round"/><path d="M'+x+' '+(yc-4.4)+' V'+(yc+4.4)+'" style="stroke:'+(op.liq?'#C46AA6':'#A5C6F0')+';stroke-width:2.2"/>';
  return G(t,o);}
/* コニカルビーカー x:中心, y:口の上端, w:底の幅, f:液の深さ(0〜1), liq:液のグラデーションID
   口は広め(半幅 0.3w)で短い首と注ぎ口がある。全高 30+0.62w */
function conical15(x,y,w,f,liq,t){var hb=Math.round(w*.62),yb=y+30+hb;w=w*.8;var nw=Math.max(13,w*.3),yn=y+9,o='',i,
  hw=function(v){var r;if(v<y+2)return nw+1.4*(1-(v-y)/2);if(v<yn)return nw;r=nw+(w/2-nw)*Math.min(1,(v-yn)/(yb-yn))+(-2.6)*(1-sm15((v-yn)/7))*(v<yn+7?1:0);
    if(v>yb-6)r-=6-Math.sqrt(Math.max(0,36-(v-(yb-6))*(v-(yb-6))));return r;},
  yl=yb-f*hb,P=prof15(x,y,yb,hw,0,2);
  o+='<ellipse cx="'+x+'" cy="'+(yb+3)+'" rx="'+(w/2+6)+'" ry="4.5" style="fill:#000;opacity:.10"/>';
  o+='<path d="'+P+'" style="fill:url(#gl15);stroke:none"/>';
  if(f>0)o+='<path d="'+prof15(x,yl,yb-1.4,hw,1.6,2)+'" style="fill:url(#'+liq+');opacity:.92"/><ellipse cx="'+x+'" cy="'+yl+'" rx="'+(hw(yl)-1.6).toFixed(1)+'" ry="3" style="fill:#fff;opacity:.32;stroke:#fff;stroke-width:.6"/>';
  o+='<path d="'+P+'" style="fill:none;stroke:'+GS15+';stroke-width:1.7;stroke-linejoin:round"/>';
  /* 口(開口部) と 注ぎ口 */
  o+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(nw+1.4)+'" ry="3.6" style="fill:#fff;opacity:.55;stroke:'+GS15+';stroke-width:1.5"/>';
  o+='<path d="M'+(x-nw-1)+' '+(y-1.6)+' Q'+(x-nw-6)+' '+(y-3.4)+' '+(x-nw-8)+' '+(y-1.2)+' Q'+(x-nw-4)+' '+(y+1.4)+' '+(x-nw-1)+' '+(y+4)+'" style="fill:url(#gl15);stroke:'+GS15+';stroke-width:1.4;stroke-linejoin:round"/>';
  /* 目盛り(右の斜面) */
  for(i=1;i<=3;i++){var yy=yb-i*hb*.24;o+='<path d="M'+(x+hw(yy)-1.5).toFixed(1)+' '+yy.toFixed(1)+' h-'+(i===2?12:8)+'" style="stroke:#4B575F;stroke-width:1.1"/>';}
  /* 光沢 */
  o+='<path d="M'+(x-hw(yn+10)+5).toFixed(1)+' '+(yn+10)+' L'+(x-w/2+13)+' '+(yb-12)+'" style="fill:none;stroke:#fff;stroke-width:3;opacity:.7;stroke-linecap:round"/><path d="M'+(x-nw+4)+' '+(y+3)+' V'+(yn+2)+'" style="stroke:#fff;stroke-width:2;opacity:.55;stroke-linecap:round"/>';
  return G(t,o);}
/* ホールピペット x:中心, y:上端 (全長 176) 標線 y+38, 球部 y+54〜y+112, 先端 y+176 */
function pipette15(x,y,t,liq){var o='';liq=liq||'lr15';
  var hw=function(v){v-=y;if(v<48)return 3.6;if(v<66)return 3.6+11.4*sm15((v-48)/18);if(v<100)return 15+.6*Math.sin(Math.PI*(v-66)/34);if(v<118)return 15-11.4*sm15((v-100)/18);if(v<152)return 3.6;return 3.6-2.4*(v-152)/24;},
  P=prof15(x,y,y+176,hw,0,1.5);
  o+='<path d="'+P+'" style="fill:url(#gl15);stroke:none"/>';
  o+='<path d="'+prof15(x,y+38,y+175,hw,1.3,1.5)+'" style="fill:url(#'+liq+');opacity:.95"/>';
  o+='<path d="M'+(x-2.3)+' '+(y+37.4)+' Q'+x+' '+(y+40.2)+' '+(x+2.3)+' '+(y+37.4)+'" style="fill:none;stroke:#8A6A1E;stroke-width:.9;opacity:.8"/>';
  o+='<path d="'+P+'" style="fill:none;stroke:'+GS15+';stroke-width:1.3;stroke-linejoin:round"/>';
  /* 標線(管をぐるりと1周) */
  o+='<path d="M'+(x-4.4)+' '+(y+38)+' Q'+x+' '+(y+40.4)+' '+(x+4.4)+' '+(y+38)+'" style="fill:none;stroke:#1E272D;stroke-width:1.6"/><path d="M'+(x-4.4)+' '+(y+38)+' Q'+x+' '+(y+35.8)+' '+(x+4.4)+' '+(y+38)+'" style="fill:none;stroke:#1E272D;stroke-width:.7;opacity:.5"/>';
  /* 球部の表示と光沢 */
  o+='<text x="'+x+'" y="'+(y+86)+'" text-anchor="middle" style="font:700 6.6px var(--sans);fill:#3E4A52;opacity:.85">10 mL</text>';
  o+='<path d="M'+(x-10.4)+' '+(y+68)+' Q'+(x-12.6)+' '+(y+83)+' '+(x-10.4)+' '+(y+98)+'" style="fill:none;stroke:#fff;stroke-width:2.6;opacity:.75;stroke-linecap:round"/><path d="M'+(x-1.8)+' '+(y+4)+' V'+(y+46)+' M'+(x-1.8)+' '+(y+120)+' V'+(y+150)+'" style="stroke:#fff;stroke-width:1;opacity:.6"/>';
  return G(t,o);}
/* スタンド: 台座(x0〜x1,y)・支柱(xr)・ビュレットばさみ(xb:ビュレット中心, yc:はさむ高さ) */
function stand15(x0,x1,y,xr,xb,yc,t){var o='';
  o+='<rect x="'+x0+'" y="'+y+'" width="'+(x1-x0)+'" height="10" rx="3" style="fill:#46535B"/><rect x="'+(x0+30)+'" y="'+(y-3)+'" width="'+(x1-x0-130)+'" height="3" style="fill:#fff;stroke:#C9D2D8;stroke-width:.8"/>';
  o+='<rect x="'+(xr-4)+'" y="'+(yc-60)+'" width="8" height="'+(y-yc+60)+'" rx="2" style="fill:url(#mt15);stroke:#55616A;stroke-width:1"/>';
  o+='<rect x="'+(xb+10)+'" y="'+(yc-3)+'" width="'+(xr-xb-10)+'" height="6" rx="2" style="fill:#7B8890;stroke:#55616A;stroke-width:1"/>';
  o+='<rect x="'+(xb-17)+'" y="'+(yc-9)+'" width="34" height="18" rx="5" style="fill:#5B6770;stroke:#3E4A52;stroke-width:1.2"/><rect x="'+(xb-12)+'" y="'+(yc-6)+'" width="24" height="12" rx="3" style="fill:#7B8890;opacity:.6"/>';
  o+='<rect x="'+(xr-8)+'" y="'+(yc-7)+'" width="16" height="14" rx="3" style="fill:#3E4A52"/><circle cx="'+(xr+13)+'" cy="'+yc+'" r="4" style="fill:#2F3A41"/>';
  return G(t,o);}

/* ===== メスフラスコ x:中心, y:口の上端 (全高 144) ===== 標線は y+30、球部は y+60〜y+144(中心 y+102, 半幅 44)、底は平ら。lab:容量の表示(既定 100 mL) */
function mskhw15(x,y){var cy=y+100;return function(v){var e=0,u,r;if(v<y+2.4)return 6+1.6*(1-(v-y)/2.4);
  if(v>=cy-46&&v<cy){u=(cy-v)/46;e=44*Math.pow(Math.max(0,1-Math.pow(u,1.75)),1/1.75);}else if(v>=cy){u=(v-cy)/50;e=44*Math.pow(Math.max(0,1-Math.pow(u,2.3)),1/2.3);}
  r=Math.sqrt(36+e*e);if(v>y+139)r-=5-Math.sqrt(Math.max(0,25-(v-y-139)*(v-y-139)));return r;};}
function msk15(x,y,t,stp,lab){var o='',cy=y+102,P=prof15(x,y,y+144,mskhw15(x,y),0,1.5);
  o+='<ellipse cx="'+x+'" cy="'+(y+147)+'" rx="44" ry="4.5" style="fill:#000;opacity:.10"/>';
  o+='<path d="'+P+'" style="fill:url(#gl15);stroke:none"/>';
  o+='<path d="'+P+'" style="fill:none;stroke:'+GS15+';stroke-width:1.7;stroke-linejoin:round"/>';
  o+='<ellipse cx="'+x+'" cy="'+y+'" rx="7.6" ry="2.2" style="fill:#fff;opacity:.6;stroke:'+GS15+';stroke-width:1.3"/>';
  o+='<path d="M'+(x-6.2)+' '+(y+30)+' Q'+x+' '+(y+32.6)+' '+(x+6.2)+' '+(y+30)+'" style="fill:none;stroke:#C0392B;stroke-width:1.8"/><path d="M'+(x-6.2)+' '+(y+30)+' Q'+x+' '+(y+27.6)+' '+(x+6.2)+' '+(y+30)+'" style="fill:none;stroke:#C0392B;stroke-width:.8;opacity:.55"/>';
  o+='<text x="'+x+'" y="'+(cy+8)+'" text-anchor="middle" style="font:700 10px var(--sans);fill:#55616A">'+(lab||'100 mL')+'</text><text x="'+x+'" y="'+(cy+19)+'" text-anchor="middle" style="font:600 7px var(--sans);fill:#55616A;opacity:.8">20℃</text>';
  o+='<path d="M'+(x-31)+' '+(cy-16)+' q-7 15 -2 34" style="fill:none;stroke:#fff;stroke-width:3.4;opacity:.75;stroke-linecap:round"/><path d="M'+(x-2.6)+' '+(y+4)+' V'+(y+56)+'" style="stroke:#fff;stroke-width:1.4;opacity:.6"/>';
  if(stp)o+='<path d="M'+(x-6)+' '+(y-1)+' L'+(x-8.4)+' '+(y-13)+' H'+(x+8.4)+' L'+(x+6)+' '+(y-1)+' Z" style="fill:#E9EEF3;stroke:'+GS15+';stroke-width:1.3"/><path d="M'+(x-11)+' '+(y-21)+' H'+(x+11)+' V'+(y-15)+' Q'+(x+11)+' '+(y-12.6)+' '+(x+8.6)+' '+(y-12.6)+' H'+(x-8.6)+' Q'+(x-11)+' '+(y-12.6)+' '+(x-11)+' '+(y-15)+' Z" style="fill:#E9EEF3;stroke:'+GS15+';stroke-width:1.3"/><path d="M'+(x-8)+' '+(y-17.5)+' H'+(x+8)+'" style="stroke:#C3CDD5;stroke-width:1"/>';
  return G(t,o);}
/* メスフラスコの中の液 k:クリップID(重ならない文字列), f0→f1:液面の高さ(0〜1, 1=口まで; 標線は0.806), dur>0 なら f0→f1 へ上昇 */
function mskl15(x,y,k,f0,f1,t,dur,liq){var c='<clipPath id="'+k+'"><path d="'+prof15(x,y,y+142.6,mskhw15(x,y),1.5,1.5)+'"/></clipPath>',r;
  if(dur&&f0!==f1)r=lvl('<rect x="'+(x-46)+'" y="'+y+'" width="92" height="144" style="fill:url(#'+liq+');opacity:.92"/>',t,dur,f0,f1);
  else return G(t,'<path d="'+prof15(x,y+144-f1*144,y+142.6,mskhw15(x,y),1.5,1.5)+'" style="fill:url(#'+liq+');opacity:.92"/>');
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

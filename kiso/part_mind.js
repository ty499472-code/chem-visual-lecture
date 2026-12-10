/* ========== 無機化学: 工業的製法(1つずつ・動く装置図) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var W=760,H=330;
var ST={g:"☁",l:"💧",aq:"💧",s:"□"};
/* ---- 部品 ---- */
var DEF='<defs>'+
 '<linearGradient id="ipSt" x1="0" x2="1"><stop offset="0" stop-color="#55606C"/><stop offset=".3" stop-color="#C9D2DB"/><stop offset=".55" stop-color="#97A3AF"/><stop offset="1" stop-color="#46505B"/></linearGradient>'+
 '<linearGradient id="ipBr" x1="0" x2="1"><stop offset="0" stop-color="#6E3524"/><stop offset=".4" stop-color="#B0583A"/><stop offset="1" stop-color="#5A2A1C"/></linearGradient>'+
 '<linearGradient id="ipMolt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".5" stop-color="#FF9A2E"/><stop offset="1" stop-color="#D2481A"/></linearGradient>'+
 '<linearGradient id="ipAl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F2F5F8"/><stop offset="1" stop-color="#9AA6B2"/></linearGradient>'+
 '<radialGradient id="ipFire" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".5" stop-color="#FF9A2E" stop-opacity=".9"/><stop offset="1" stop-color="#D2481A" stop-opacity="0"/></radialGradient>'+
 '<pattern id="ipPk" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="#C9B48A" stroke="#7A6A4A" stroke-width=".6"/></pattern>'+
 '<pattern id="ipCat" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2.6" fill="#3A3A40" stroke="#888" stroke-width=".5"/></pattern>'+
 '<pattern id="ipMesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" stroke="#E8E2C8" stroke-width=".9"/></pattern>'+
 '<pattern id="ipBk" width="16" height="9" patternUnits="userSpaceOnUse"><rect width="16" height="9" fill="#8E4630"/><path d="M0 0.5H16M0 4.5H16M8 0.5V4.5M0 4.5V8.5M16 4.5V8.5" stroke="#4A2214" stroke-width="1"/></pattern>'+
 '<pattern id="ipTray" width="10" height="24" patternUnits="userSpaceOnUse"><path d="M0 22H10" stroke="#3A4450" stroke-width="2"/><path d="M3 22v-3h4v3" fill="#55606C"/></pattern>'+
 '<linearGradient id="ipDome" x1="0" x2="1"><stop offset="0" stop-color="#4A5560"/><stop offset=".35" stop-color="#D5DCE3"/><stop offset=".6" stop-color="#9AA6B2"/><stop offset="1" stop-color="#3E4852"/></linearGradient>'+
 '<marker id="ipAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9AA6B2"/></marker></defs>';
function T(x,y,s,z,col,a,w){return '<text x="'+x+'" y="'+y+'" font-size="'+(z||12)+'" text-anchor="'+(a||"middle")+'" fill="'+(col||"currentColor")+'"'+(w===0?'':' font-weight="700"')+'>'+s+'</text>';}
function V(x,y,w,h,col,lab,sub){/* 縦の容器(鋼鉄の塔): 上下の鏡板・溶接線・マンホール・脚 */var d=Math.min(16,w*.18),o="",k;
 o+='<rect x="'+(x+w*.18)+'" y="'+(y+h-2)+'" width="'+(w*.1)+'" height="'+(10)+'" fill="#3A4450"/><rect x="'+(x+w*.72)+'" y="'+(y+h-2)+'" width="'+(w*.1)+'" height="10" fill="#3A4450"/><rect x="'+(x+w*.1)+'" y="'+(y+h+7)+'" width="'+(w*.8)+'" height="3" fill="#2A3038"/>';
 o+='<path d="M'+x+' '+(y+d)+' Q'+x+' '+y+' '+(x+w/2)+' '+(y-d*.4)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+d)+' V'+(y+h-d)+' Q'+(x+w)+' '+(y+h)+' '+(x+w/2)+' '+(y+h+d*.4)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-d)+' Z" fill="url(#ipSt)" stroke="#2A3038" stroke-width="1.4"/>';
 o+='<path d="M'+x+' '+(y+d)+' Q'+x+' '+y+' '+(x+w/2)+' '+(y-d*.4)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+d)+' V'+(y+h-d)+' Q'+(x+w)+' '+(y+h)+' '+(x+w/2)+' '+(y+h+d*.4)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-d)+' Z" fill="'+col+'" fill-opacity=".26"/>';
 o+='<path d="M'+x+' '+(y+d)+' H'+(x+w)+' M'+x+' '+(y+h-d)+' H'+(x+w)+'" stroke="#2A3038" stroke-opacity=".7" stroke-width="1.2"/>';
 for(k=y+d+46;k<y+h-d-20;k+=46)o+='<path d="M'+x+' '+k+' H'+(x+w)+'" stroke="#fff" stroke-opacity=".18" stroke-width="1"/><path d="M'+x+' '+(k+1.2)+' H'+(x+w)+'" stroke="#000" stroke-opacity=".25" stroke-width="1"/>';
 o+='<rect x="'+(x+w*.2)+'" y="'+(y+d)+'" width="'+(w*.06)+'" height="'+(h-2*d)+'" fill="#fff" opacity=".18"/>';
 o+='<rect x="'+(x+w/2-6)+'" y="'+(y-d*.4-7)+'" width="12" height="8" fill="#55606C" stroke="#2A3038"/>';
 if(h>120)o+='<circle cx="'+(x+w-11)+'" cy="'+(y+h-d-16)+'" r="6.5" fill="#55606C" stroke="#2A3038"/><circle cx="'+(x+w-11)+'" cy="'+(y+h-d-16)+'" r="3.5" fill="#2A3038"/>';
 if(lab)o+='<rect x="'+(x+w/2-Math.max(30,lab.length*7.5))+'" y="'+(y+h+12)+'" width="'+Math.max(60,lab.length*15)+'" height="18" rx="9" fill="'+col+'"/>'+T(x+w/2,y+h+25,lab,11.5,"#fff");
 if(sub)o+=T(x+w/2,y+h+42,sub,10,"currentColor","middle",0);
 return o;}
function P(d,valve){var o='<path d="'+d+'" fill="none" stroke="#2A3038" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#7D8894" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#C9D2DB" stroke-width="1.6" stroke-opacity=".7" stroke-linejoin="round"/>';
 /* 長い直線の中ほどにフランジ */
 var m=d.match(/[MHV]\s*-?[\d.]+(\s+-?[\d.]+)?/g)||[],x=0,y=0,pts=[];m.forEach(function(t){var c=t[0],v=t.slice(1).trim().split(/\s+/).map(Number);if(c==="M"){x=v[0];y=v[1];}else if(c==="H")x=v[0];else y=v[0];pts.push([x,y]);});
 for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],L=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(L<44)continue;var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,hz=a[1]===b[1];
  o+=hz?'<rect x="'+(mx-2.5)+'" y="'+(my-7)+'" width="5" height="14" rx="1" fill="#9AA6B2" stroke="#2A3038" stroke-width=".8"/>':'<rect x="'+(mx-7)+'" y="'+(my-2.5)+'" width="14" height="5" rx="1" fill="#9AA6B2" stroke="#2A3038" stroke-width=".8"/>';
  if(valve&&i===1){var vx=a[0]+(b[0]-a[0])*.3,vy=a[1]+(b[1]-a[1])*.3;o+=hz?'<path d="M'+(vx-7)+' '+(vy-6)+' L'+(vx+7)+' '+(vy+6)+' V'+(vy-6)+' L'+(vx-7)+' '+(vy+6)+'Z" fill="#C8303A" stroke="#2A1010"/><path d="M'+vx+' '+vy+' V'+(vy-11)+' M'+(vx-5)+' '+(vy-11)+' H'+(vx+5)+'" stroke="#2A1010" stroke-width="2"/>':'<path d="M'+(vx-6)+' '+(vy-7)+' L'+(vx+6)+' '+(vy+7)+' H'+(vx-6)+' L'+(vx+6)+' '+(vy-7)+'Z" fill="#C8303A" stroke="#2A1010"/>';}}
 return o;}
/* 圧力計・温度計 */
function GA(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="11" fill="#F4F4F0" stroke="#2A3038" stroke-width="2"/><path d="M'+(x-7)+' '+(y+4)+' A8 8 0 1 1 '+(x+7)+' '+(y+4)+'" fill="none" stroke="#999" stroke-width="1"/><line x1="'+x+'" y1="'+y+'" x2="'+(x+5)+'" y2="'+(y-6)+'" stroke="#C8303A" stroke-width="1.6"><animateTransform attributeName="transform" type="rotate" values="-8 '+x+' '+y+';8 '+x+' '+y+';-8 '+x+' '+y+'" dur="2.4s" repeatCount="indefinite"/></line><circle cx="'+x+'" cy="'+y+'" r="1.6" fill="#2A3038"/>'+(t?T(x,y+21,t,8.5,"currentColor","middle",0):"");}
function TH(x,y,h,t){return '<rect x="'+(x-3)+'" y="'+y+'" width="6" height="'+h+'" rx="3" fill="#F4F4F0" stroke="#2A3038"/><rect x="'+(x-1.5)+'" y="'+(y+h*.3)+'" width="3" height="'+(h*.7)+'" fill="#D0453A"/><circle cx="'+x+'" cy="'+(y+h)+'" r="4.5" fill="#D0453A" stroke="#2A3038"/>'+(t?T(x+8,y+8,t,8.5,"currentColor","start",0):"");}
/* 散水ノズルと落ちるしずく */
function SPR(x,y,w,col){var o='<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="5" rx="2" fill="#55606C"/>',i;for(i=0;i<6;i++){var dx=x-w/2+6+i*(w-12)/5;o+='<path d="M'+dx+' '+(y+5)+' l-3 5 h6z" fill="#55606C"/><circle cx="'+dx+'" cy="'+(y+12)+'" r="1.8" fill="'+(col||"#7FC0F0")+'"><animate attributeName="cy" values="'+(y+12)+';'+(y+60)+'" dur="'+(.8+i%3*.25)+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="'+(.8+i%3*.25)+'s" repeatCount="indefinite"/></circle>';}return o;}
/* 床 */
function FLOOR(y){return '<rect x="0" y="'+y+'" width="760" height="4" fill="#3A4450"/><path d="'+Array.apply(null,Array(48)).map(function(_,i){return "M"+(i*16)+" "+(y+4)+" l-8 8";}).join(" ")+'" stroke="#3A4450" stroke-width="1"/>';}
function F(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="-6" rx="16" ry="20" fill="url(#ipFire)"/><path d="M0 4 C-10 -4 -8 -16 0 -28 C8 -16 10 -4 0 4Z" fill="#FF8A2A" fill-opacity=".9"/><path d="M0 3 C-5 -2 -4 -9 0 -16 C4 -9 5 -2 0 3Z" fill="#FFE38A"/></g>';}
function COIL(x,y,w,h){var d="M"+(x+6)+" "+y,i,n=8;for(i=1;i<=n;i++)d+=" L"+(x+(i%2?w-6:6))+" "+(y+h*i/n);return '<path d="'+d+'" fill="none" stroke="#5BB8F0" stroke-width="3"/>';}
function BUB(x,y,w,h,n,col){var o="",i;for(i=0;i<n;i++){var cx=x+((i*37)%w),cy=y+((i*53)%h);o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(2+(i%3))+'" fill="none" stroke="'+(col||"#E8F4FF")+'" stroke-width="1.2"><animate attributeName="cy" values="'+cy+';'+(y-4)+'" dur="'+(1.6+(i%4)*.4)+'s" repeatCount="indefinite"/></circle>';}return o;}
function TANK(x,y,w,h,liq,lab){var o='<rect x="'+(x+4)+'" y="'+(y+h-2)+'" width="6" height="8" fill="#3A4450"/><rect x="'+(x+w-10)+'" y="'+(y+h-2)+'" width="6" height="8" fill="#3A4450"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="url(#ipSt)" stroke="#2A3038"/><ellipse cx="'+(x+w/2)+'" cy="'+(y+2)+'" rx="'+(w/2-2)+'" ry="4" fill="url(#ipDome)" stroke="#2A3038" stroke-width=".8"/>';
 if(liq)o+='<rect x="'+(x+5)+'" y="'+(y+h*.35)+'" width="'+(w-10)+'" height="'+(h*.65-5)+'" rx="5" fill="'+liq+'"/><rect x="'+(x+5)+'" y="'+(y+h*.35)+'" width="'+(w-10)+'" height="2" fill="#fff" opacity=".6"/><rect x="'+(x+w-9)+'" y="'+(y+8)+'" width="4" height="'+(h-16)+'" rx="2" fill="#fff" fill-opacity=".35" stroke="#2A3038" stroke-width=".6"/>';
 o+='<rect x="'+(x+w*.16)+'" y="'+(y+4)+'" width="'+(w*.06)+'" height="'+(h-8)+'" fill="#fff" opacity=".2"/>';
 return o+(lab?T(x+w/2,y+h+19,lab,11.5):"");}
function PILE(x,y,w,col){var o="",i;for(i=0;i<14;i++)o+='<rect x="'+(x+(i*13)%w)+'" y="'+(y-(i%3)*6-((i*7)%5))+'" width="9" height="7" rx="1.5" fill="'+col+'" stroke="#222" stroke-width=".5" transform="rotate('+((i*23)%40-20)+' '+(x+(i*13)%w)+' '+y+')"/>';return o;}

/* ---- 9つの製法: svg(背景の装置) ・ p(流れの道筋 [d, 中=1 は配管を描かない]) ・ e(反応式・説明) ・ s(流れ: [道筋, 物質, 状態, 式, 秒]) ---- */
var IP={};
IP.haber={t:"ハーバー・ボッシュ法",sub:"アンモニア NH₃",c:"#3F7FD0",
 p:[["M110 68 H160 V150 H172",0,1],["M110 228 H160 V150 H172",0,1],["M228 150 H262 V292 H345 V270"],["M345 268 V58",1],["M345 40 V30 H505 V62"],["M505 64 V196",1],["M505 210 V236 H570 V140 H600"],["M645 196 V252"],["M645 60 V14 H200 V122"]],
 svg:function(){return V(20,32,90,72,"#3F7FD0","N₂","空気を液化・分留")+V(20,192,90,72,"#E8793B","H₂","天然ガス + 水蒸気")+
  '<circle cx="200" cy="150" r="28" fill="url(#ipSt)" stroke="#2A3038"/><g><path d="M200 128 L207 150 L200 172 L193 150Z M178 150 L200 143 L222 150 L200 157Z" fill="#3A4450"><animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="1.2s" repeatCount="indefinite"/></path></g>'+T(200,194,"圧縮機",11)+
  V(290,40,110,230,"#D0453A","反応塔","Fe₃O₄ 触媒 ・ 約500 ℃ ・ 2〜3×10⁷ Pa")+'<rect x="302" y="90" width="86" height="140" rx="6" fill="url(#ipCat)"/>'+T(345,82,"触媒層",10)+
  V(460,70,90,140,"#5BB8F0","冷却器")+COIL(470,80,70,118)+
  V(600,60,90,136,"#8A6FD0","分離器")+'<rect x="606" y="160" width="78" height="30" rx="5" fill="#9CCBEA"/>'+
  TANK(612,252,66,60,"#9CCBEA","液体の NH₃")+GA(418,96,"圧力")+TH(418,128,46,"約500 ℃")+'<path d="M404 96 H400 M404 146 H400" stroke="#2A3038" stroke-width="3"/>'+
  '<path d="M550 180 H578 M550 92 H578" stroke="#3F7FD0" stroke-width="5"/><path d="M578 180 h8" stroke="#3F7FD0" stroke-width="2" marker-end="url(#ipAr)"/>'+T(566,206,"冷却水",9,"#5BB8F0","middle",0)+
  '<rect x="686" y="90" width="6" height="96" rx="3" fill="#fff" fill-opacity=".3" stroke="#2A3038"/><rect x="687" y="160" width="4" height="25" fill="#9CCBEA"/>'+
  T(430,9,"未反応の N₂・H₂ を循環",10,"#9AA6B2","middle",0);},
 e:["原料: N₂ は空気を液化して分留、H₂ は天然ガス(CH₄)と水蒸気からつくる","N₂ + 3H₂ ⇄ 2NH₃ (発熱反応。四酸化三鉄 Fe₃O₄ を主成分とする触媒・約 500 ℃・2×10⁷〜3×10⁷ Pa)","冷却すると、沸点の高い NH₃ だけが液体になって分かれる","反応しなかった N₂・H₂ は、もう一度反応塔へもどす(循環)"],
 s:[[0,"N₂","g",0,1.6],[1,"H₂","g",0,1.6],[2,"N₂ + H₂(圧縮)","g",0,1.8],[3,"N₂ + 3H₂ → 2NH₃","g",1,2.8],[4,"NH₃ ・ N₂ ・ H₂","g",1,1.8],[5,"NH₃ が液体に","l",2,2],[6,"NH₃ + N₂・H₂","l",2,1.6],[7,"NH₃","l",2,1.4],[8,"N₂ ・ H₂(未反応)","g",3,2.8]],
 k:[[-1,65,68,"☁ N₂"],[-1,65,228,"☁ H₂"],[3,345,240,["☁ N₂ ・ H₂"]],[4,345,240,["☁ NH₃","☁ N₂ ・ H₂"]],[5,345,240,""],[5,505,176,["☁ NH₃","☁ N₂ ・ H₂"]],[6,505,176,["💧 NH₃","☁ N₂ ・ H₂"]],[7,505,176,""],[7,645,124,["💧 NH₃","☁ N₂ ・ H₂"]],[8,645,124,["☁ N₂ ・ H₂"]],[9,645,124,""],[8,645,282,"💧 NH₃"]]};
IP.ostwald={t:"オストワルト法",sub:"硝酸 HNO₃",c:"#2AA198",
 p:[["M100 100 H140 V160 H170",0,1],["M100 230 H140 V160 H170",0,1],["M172 160 H278",1],["M280 160 H310 V285 H390 V266"],["M390 264 V82",1],["M390 60 V40 H470 V262 H512"],["M565 4 V40"],["M565 262 V64",1],["M565 280 V300 H650",0,1],["M600 40 V16 H420 V60"]],
 svg:function(){return V(20,60,80,80,"#3F7FD0","NH₃")+V(20,190,80,80,"#9AA6B2","空気(O₂)")+
  V(170,60,110,200,"#E8793B","反応器","白金網 Pt ・ 約 800 ℃")+'<rect x="206" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="221" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="236" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="210" y="72" width="30" height="176" fill="#FFB84A" opacity=".25"><animate attributeName="opacity" values=".15;.45;.15" dur="1.4s" repeatCount="indefinite"/></rect>'+
  V(340,60,100,200,"#C9A227","酸化塔","NO + O₂ → NO₂")+'<rect x="352" y="80" width="76" height="160" rx="6" fill="#B0562C" fill-opacity=".35"/>'+
  V(512,40,110,240,"#2AA198","吸収塔","上から水を流す")+'<rect x="524" y="66" width="86" height="186" rx="6" fill="url(#ipPk)"/>'+T(574,12,"H₂O 💧",11,"#5BB8F0","start")+SPR(565,62,80)+GA(296,88,"")+
  TANK(650,250,90,50,"#F2E6A0","硝酸 HNO₃")+T(410,12,"吸収塔で出た NO を酸化塔へもどす",10,"#9AA6B2","end",0);},
 e:["4NH₃ + 5O₂ → 4NO + 6H₂O (白金 Pt 網を触媒にして、約 800 ℃ で一瞬だけ接触させる)","2NO + O₂ → 2NO₂ (空気中ですぐに酸化され、赤褐色の NO₂ になる)","3NO₂ + H₂O → 2HNO₃ + NO (吸収塔で水に吸収させる。このとき NO が出てくる)","③で出た NO は酸化塔にもどして、また NO₂ にする。全体: NH₃ + 2O₂ → HNO₃ + H₂O"],
 s:[[0,"NH₃","g",0,1.4],[1,"O₂(空気)","g",0,1.4],[2,"NH₃ + O₂ → NO","g",0,2.4],[3,"NO","g",0,1.8],[4,"NO + O₂ → NO₂","g",1,2.4],[5,"NO₂","g",1,2],[6,"H₂O","l",2,1.2],[7,"3NO₂ + H₂O → 2HNO₃ + NO","aq",2,3],[8,"HNO₃","aq",2,1.4],[9,"吸収塔で出た NO","g",3,2.6]],
 k:[[-1,60,100,"☁ NH₃"],[-1,60,230,"☁ 空気"],[2,225,215,["☁ NH₃ ・ O₂"]],[3,225,215,["☁ NO","☁ H₂O"]],[4,225,215,""],[4,390,220,["☁ NO ・ O₂"]],[5,390,220,"☁ NO₂"],[6,390,220,""],[10,390,220,["☁ NO(もどり)"]],[6,565,250,"☁ NO₂"],[7,565,250,["☁ NO₂","💧 H₂O"]],[8,565,250,["💧 HNO₃","☁ NO"]],[9,565,250,"☁ NO"],[10,565,250,""],[9,695,276,"💧 HNO₃"]]};
IP.contact={t:"接触法",sub:"硫酸 H₂SO₄",c:"#C9A227",
 p:[["M80 30 V98"],["M140 160 H180"],["M182 170 H248",1],["M250 170 H268 V296 H345 V282"],["M345 280 V58",1],["M345 40 V26 H440 V262 H460"],["M510 262 V74",1],["M510 280 V300 H630 V276",0,1],["M672 240 H692"]],
 svg:function(){return '<rect x="104" y="40" width="22" height="62" fill="url(#ipBk)" stroke="#2A1810"/><path d="M20 100 H140 V250 H20Z" fill="url(#ipBk)" stroke="#2A1810"/><rect x="34" y="150" width="92" height="86" rx="6" fill="#2A1810"/>'+F(80,232,1.3)+'<rect x="54" y="208" width="52" height="16" fill="#F2D12E" stroke="#8A6A10"/>'+T(80,268,"燃焼炉",11.5)+T(80,22,"S □",11,"#F2D12E")+
  V(180,120,70,110,"#9AA6B2","精製・乾燥")+
  V(290,40,110,240,"#C9A227","転化器","V₂O₅ 触媒 ・ 約 450 ℃")+[70,140,210].map(function(y){return '<rect x="302" y="'+y+'" width="86" height="40" rx="5" fill="url(#ipCat)"/>';}).join("")+
  V(460,50,100,230,"#D0453A","吸収塔","濃硫酸に吸収")+'<rect x="472" y="86" width="76" height="170" rx="6" fill="url(#ipPk)"/>'+SPR(510,66,72,"#F2E6A0")+T(510,40,"濃硫酸 💧",10.5,"#F2E6A0")+
  TANK(600,206,72,68,"#E8D9A0","発煙硫酸")+TANK(692,206,62,68,"#F2E6A0","H₂SO₄")+T(721,198,"希硫酸でうすめる",9.5,"currentColor","middle",0);},
 e:["S + O₂ → SO₂ (硫黄を燃やす。不純物を除き、乾燥させる)","2SO₂ + O₂ ⇄ 2SO₃ (酸化バナジウム(Ⅴ) V₂O₅ 触媒・約 450 ℃)","SO₃ を濃硫酸に吸収させて発煙硫酸にする(水に直接吸収させると霧になる)","発煙硫酸を希硫酸でうすめて濃硫酸にする。SO₃ + H₂O → H₂SO₄"],
 s:[[0,"S","s",0,1.4],[1,"SO₂","g",0,1.4],[2,"SO₂(精製・乾燥)","g",0,1.6],[3,"SO₂ + O₂","g",1,1.8],[4,"2SO₂ + O₂ → 2SO₃","g",1,2.6],[5,"SO₃","g",1,2],[6,"SO₃ → 濃硫酸に吸収","l",2,2.2],[7,"発煙硫酸","l",2,1.6],[8,"H₂SO₄","l",3,1.6]],
 k:[[1,80,128,"□ S ＋ ☁ O₂"],[2,80,128,"☁ SO₂"],[3,80,128,""],[2,215,195,"☁ SO₂"],[3,215,195,""],[4,345,140,["☁ SO₂ ・ O₂"]],[5,345,140,"☁ SO₃"],[6,345,140,""],[6,510,250,"☁ SO₃"],[7,510,250,["💧 濃硫酸","＋ SO₃"]],[8,510,250,""],[8,636,250,"💧 発煙硫酸"],[9,723,250,"💧 H₂SO₄"]]};
IP.solvay={t:"アンモニアソーダ法(ソルベー法)",sub:"炭酸ナトリウム Na₂CO₃",c:"#E8793B",
 p:[["M75 22 V64"],["M75 70 V250",1],["M120 240 H150 V70 H182"],["M230 74 V252",1],["M280 250 H306 V232 H330"],["M375 206 V132"],["M440 80 H482"],["M385 42 V12 H162 V272 H182"],["M530 148 V174"],["M482 236 H458 V314 H200 V280"],["M580 246 H622"],["M656 212 V172"],["M420 246 H446 V160 H622"],["M672 60 V6 H12 V240 H30"]],
 svg:function(){return V(30,60,90,200,"#3F7FD0","NH₃ 吸収塔")+'<rect x="40" y="110" width="70" height="140" rx="6" fill="#9CCBEA" opacity=".7"/><rect x="40" y="110" width="70" height="140" fill="url(#ipTray)" opacity=".7"/>'+T(84,40,"NaCl 飽和水溶液 💧",10,"#9CCBEA","start")+
  V(180,40,100,240,"#E8793B","炭酸化塔")+T(330,328,"CO₂ を通す",9.5,"currentColor","middle",0)+'<rect x="190" y="90" width="80" height="180" rx="6" fill="#CFE6F5" opacity=".6"/><rect x="190" y="90" width="80" height="180" fill="url(#ipTray)" opacity=".85"/>'+BUB(196,120,68,140,10)+
  '<rect x="330" y="206" width="90" height="56" rx="6" fill="url(#ipSt)" stroke="#2A3038"/><path d="M340 214 H410 L375 248Z" fill="#F4F2EC" stroke="#999"/><path d="M350 218 H400" stroke="#ccc" stroke-dasharray="2 2"/>'+T(375,278,"ろ過",11)+
  '<rect x="330" y="40" width="110" height="90" rx="8" fill="url(#ipBk)" stroke="#2A1810"/><rect x="344" y="58" width="82" height="40" rx="6" fill="#2A1810"/>'+F(385,122,.9)+T(385,30,"焼成炉(加熱)",10.5)+
  TANK(482,40,90,78,null,"")+PILE(492,106,70,"#F4F4F0")+T(527,134,"Na₂CO₃ □",11)+
  '<path d="M482 170 H582 V280 H482Z" fill="url(#ipBk)" stroke="#2A1810"/><rect x="496" y="196" width="72" height="60" rx="6" fill="#2A1810"/>'+F(532,272,1)+T(532,186,"石灰炉",10.5,"#fff")+T(532,296,"CaCO₃ → CaO",9.5,"#fff","middle",0)+
  TANK(622,212,68,62,"#E8E2D0","")+T(656,290,"CaO + H₂O",9.5,"currentColor","middle",0)+
  V(622,60,100,110,"#8A6FD0","NH₃ 回収塔")+T(738,190,"CaCl₂",10,"#9AA6B2","middle",0)+'<path d="M722 150 H738 V176" fill="none" stroke="#9AA6B2" marker-end="url(#ipAr)"/>';},
 e:["NaCl + H₂O + NH₃ + CO₂ → NaHCO₃ + NH₄Cl (溶けにくい NaHCO₃ が沈殿する)","2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ (焼いて Na₂CO₃。CO₂ は炭酸化塔へもどす)","CaCO₃ → CaO + CO₂ (石灰石を焼き、CO₂ を炭酸化塔へ)","CaO + H₂O → Ca(OH)₂","2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃ (NH₃ を回収して再利用)。全体: 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂"],
 s:[[0,"NaCl","aq",0,1.2],[1,"NaCl + NH₃","aq",0,1.8],[2,"NaCl ・ NH₃","aq",0,1.8],[3,"NaHCO₃ が沈殿","s",0,2.4],[4,"NaHCO₃ □ + NH₄Cl 💧","s",0,1.8],[5,"NaHCO₃","s",1,1.4],[6,"Na₂CO₃","s",1,1.4],[7,"CO₂(もどす)","g",1,2.4],[8,"CaCO₃","s",2,1.2],[9,"CO₂","g",2,2.4],[10,"CaO","s",3,1.2],[11,"Ca(OH)₂","s",3,1.2],[12,"NH₄Cl","aq",4,2],[13,"NH₃(回収)","g",4,2.8]],
 k:[[1,75,232,"💧 NaCl"],[2,75,232,["💧 NaCl","＋ NH₃"]],[3,75,232,""],[14,75,232,"☁ NH₃"],[3,230,250,["💧 NaCl","＋ NH₃"]],[4,230,250,["□ NaHCO₃","💧 NH₄Cl"]],[5,230,250,""],[8,230,250,"☁ CO₂"],[10,230,250,"☁ CO₂"],[5,375,224,"□ NaHCO₃"],[6,375,224,""],[6,385,78,"□ NaHCO₃"],[7,385,78,["□ Na₂CO₃","☁ CO₂ ・ H₂O"]],[8,385,78,""],[9,532,212,"□ CaCO₃"],[10,532,212,"□ CaO ・ ☁ CO₂"],[11,532,212,""],[11,656,242,"□ CaO"],[12,656,242,"Ca(OH)₂"],[13,656,242,""],[12,672,124,"Ca(OH)₂"],[13,672,124,["Ca(OH)₂","💧 NH₄Cl"]],[14,672,124,"💧 CaCl₂"]]};
IP.membrane={t:"イオン交換膜法",sub:"水酸化ナトリウム NaOH ・ 塩素 Cl₂",c:"#8A6FD0",
 p:[["M20 280 H134",0,1],["M300 220 H184",1],["M176 160 V30 H70"],["M300 240 H520",1],["M740 280 H626",0,1],["M596 160 V30 H700"],["M520 150 H740"]],
 svg:function(){return '<rect x="290" y="6" width="180" height="26" rx="6" fill="#2A3038" stroke="#9AA6B2"/>'+T(330,24,"＋",14,"#E85A5A")+T(430,24,"−",16,"#5BB8F0")+T(380,24,"直流電源",11,"#fff")+
  '<path d="M300 32 V44 H176 V70 M460 32 V44 H596 V70" fill="none" stroke="#C9A227" stroke-width="2.4"/>'+
  '<rect x="120" y="60" width="520" height="250" rx="10" fill="url(#ipSt)" stroke="#2A3038"/><rect x="130" y="100" width="245" height="200" fill="#E9F5D0" opacity=".85"/><rect x="385" y="100" width="245" height="200" fill="#CFE6F5" opacity=".85"/>'+
  '<rect x="376" y="70" width="8" height="234" fill="#C9A227" opacity=".85"/><path d="M380 74 V300" stroke="#2A3038" stroke-dasharray="6 4"/>'+T(380,322,"陽イオン交換膜(Na⁺ だけ通す)",11,"#C9A227")+
  '<rect x="170" y="70" width="12" height="230" fill="#7A8694" stroke="#2A3038"/><rect x="170" y="100" width="12" height="196" fill="url(#ipMesh)" opacity=".7"/><rect x="590" y="70" width="12" height="230" fill="#9AA6B2" stroke="#2A3038"/><rect x="590" y="100" width="12" height="196" fill="url(#ipMesh)" opacity=".7"/>'+
  '<path d="M130 60 H372 V100 H130Z M388 60 H630 V100 H388Z" fill="#fff" fill-opacity=".06" stroke="#9AA6B2" stroke-dasharray="4 3"/>'+T(250,84,"気体だまり",9,"#9AA6B2","middle",0)+T(508,84,"気体だまり",9,"#9AA6B2","middle",0)+T(176,92,"陽極",10,"#fff")+T(596,92,"陰極",10,"#fff")+
  BUB(186,110,40,180,8,"#C9E86A")+BUB(560,110,30,180,8,"#fff")+T(252,120,"NaCl 水溶液",11,"#3A5A1A")+T(507,120,"水(NaOH 水溶液)",11,"#1A3A5A")+T(20,272,"NaCl 水溶液 💧",10.5,"#C9E86A","start")+T(70,22,"Cl₂ ☁",11,"#C9E86A","start")+T(700,22,"H₂ ☁",11,"#fff","start")+T(740,272,"H₂O 💧",10.5,"#9CCBEA","end")+T(740,142,"NaOH 💧",10.5,"#9CCBEA","end");},
 e:["陽極: 2Cl⁻ → Cl₂ + 2e⁻ (黄緑色の Cl₂ が出る)","Na⁺ だけが陽イオン交換膜を通って陰極側へ移る(Cl⁻ は通らない)","陰極: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (陰極側に Na⁺ と OH⁻ → NaOH)","全体: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ (膜のおかげで、純度の高い NaOH が得られる)"],
 s:[[0,"NaCl","aq",3,1.4],[1,"Cl⁻","aq",0,1.6],[2,"Cl₂","g",0,2],[3,"Na⁺","aq",1,2.4],[4,"H₂O","l",2,1.4],[5,"H₂","g",2,2],[6,"NaOH","aq",3,1.8]],
 k:[[1,280,286,"💧 Na⁺ ・ Cl⁻"],[3,280,286,"💧 Cl⁻ が減る"],[4,280,286,"💧 うすい NaCl"],[4,480,286,"💧 Na⁺"],[6,480,286,"💧 Na⁺ ・ OH⁻"]]};
IP.blast={t:"溶鉱炉(高炉)と転炉",sub:"鉄 Fe ・ 鋼",c:"#A0422A",
 p:[["M230 4 V58"],["M84 230 H162"],["M230 232 V76",1],["M214 84 V258",1],["M312 260 H352"],["M300 284 H428 V256"],["M590 24 V160"],["M640 250 H710"]],
 svg:function(){return '<path d="M30 90 Q30 60 56 60 Q82 60 82 90 V290 H30Z" fill="url(#ipBk)" stroke="#2A1810"/>'+T(56,304,"熱風炉",10)+'<path d="M82 120 H112 V228 H128" fill="none" stroke="#C8743A" stroke-width="7"/><ellipse cx="230" cy="229" rx="104" ry="9" fill="none" stroke="#7A8694" stroke-width="6"/><path d="M200 40 V18 H150" fill="none" stroke="#7A8694" stroke-width="7"/>'+T(144,22,"高炉ガス",9,"#9AA6B2","end",0)+'<path d="M190 40 H270 L312 190 L292 300 H168 L148 190Z" fill="url(#ipBk)" stroke="#2A1810"/><path d="M200 50 H260 L298 188 L282 292 H178 L162 188Z" fill="#2A1810"/>'+
  [60,82,104,126,148].map(function(y,i){var w=60+(y-50)*.6;return '<rect x="'+(230-w/2)+'" y="'+y+'" width="'+w+'" height="11" fill="'+(i%2?"#2E2E32":"#8A4A34")+'"/>';}).join("")+
  '<path d="M164 200 H296 L288 262 H172Z" fill="url(#ipFire)" opacity=".9"/><rect x="176" y="256" width="108" height="12" fill="#C8B86A"/><rect x="172" y="268" width="116" height="24" fill="url(#ipMolt)"/>'+T(230,264,"スラグ",9,"#3A3010")+T(230,286,"銑鉄(液体)",10,"#5A1A00")+
  '<rect x="186" y="0" width="88" height="14" fill="#55606C"/>'+T(310,14,"鉄鉱石 Fe₂O₃ □ ・ コークス C □ ・ 石灰石 CaCO₃ □",10,"currentColor","start",0)+
  '<rect x="128" y="222" width="34" height="14" fill="#7A8694"/><rect x="298" y="222" width="34" height="14" fill="#7A8694"/>'+T(96,212,"熱風(O₂)",10,"#FFB84A")+
  '<rect x="508" y="186" width="164" height="10" rx="4" fill="#3A4450"/><circle cx="514" cy="191" r="9" fill="#55606C" stroke="#2A3038"/><circle cx="666" cy="191" r="9" fill="#55606C" stroke="#2A3038"/><path d="M520 120 L540 270 Q590 300 640 270 L660 120 Z" fill="url(#ipSt)" stroke="#2A3038"/><path d="M536 200 L544 262 Q590 288 636 262 L644 200Z" fill="url(#ipMolt)"/>'+T(664,128,"転炉",11.5,"currentColor","start")+'<rect x="586" y="10" width="8" height="150" fill="#9AA6B2"/>'+T(600,20,"O₂",11,"#5BB8F0","start")+
  '<path d="M700 240 L708 290 H750 L758 240Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="706" y="256" width="46" height="30" fill="url(#ipMolt)"/>'+T(729,308,"鋼",11.5)+'<path d="M428 256 H440 Q470 240 500 230 H520" fill="none" stroke="#FF9A2E" stroke-width="3" stroke-dasharray="4 3"/>';},
 e:["C + O₂ → CO₂ ・ CO₂ + C → 2CO (下から熱風を送り、コークスを燃やして CO をつくる)","3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂ → FeO → Fe (CO で段階的に還元。まとめると Fe₂O₃ + 3CO → 2Fe + 3CO₂)","CaCO₃ → CaO + CO₂ ・ CaO が不純物の SiO₂ と結びつきスラグ CaSiO₃ になる(銑鉄の上に浮く)","銑鉄(C を約 4 % 含み、もろい) → 転炉で O₂ を吹きこみ C を燃やして減らす → ねばり強い鋼"],
 s:[[0,"Fe₂O₃ ・ C ・ CaCO₃","s",1,1.6],[1,"O₂(熱風)","g",0,1.6],[2,"C → CO","g",0,2.4],[3,"Fe₂O₃ → Fe","s",1,2.8],[4,"スラグ","l",2,1.6],[5,"銑鉄 Fe","l",3,2],[6,"O₂","g",3,2],[7,"鋼","l",3,1.6]],
 k:[[1,230,118,["□ Fe₂O₃ ・ C","□ CaCO₃"]],[4,230,118,""],[3,230,200,"☁ CO"],[4,230,200,["☁ CO₂","💧 Fe"]],[5,230,200,""],[6,590,236,["💧 銑鉄","(C を含む)"]],[7,590,236,["💧 Fe","(C が減る)"]],[8,590,236,""]]};
IP.hall={t:"溶融塩電解(ホール・エルー法)",sub:"アルミニウム Al",c:"#5A6B7A",
 p:[["M100 90 H132"],["M170 64 V134",1],["M210 100 H242"],["M285 64 V134",1],["M330 110 H356 V42 H550 V152"],["M500 196 V266",1],["M620 232 V186",1],["M620 120 V60 H740"],["M712 278 H756",0,1]],
 svg:function(){return PILE(24,116,70,"#B8704A")+T(60,140,"ボーキサイト □",10.5)+
  V(132,50,76,90,"#3F7FD0","NaOH に溶かす")+'<rect x="140" y="80" width="60" height="54" rx="5" fill="#CFE6F5" opacity=".8"/>'+
  '<rect x="242" y="50" width="86" height="90" rx="8" fill="url(#ipBr)" stroke="#2A1810"/>'+F(285,134,.8)+T(285,160,"加熱して Al₂O₃",10.5)+
  '<path d="M360 140 H720 V300 H360Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="372" y="150" width="336" height="140" fill="#2A2A30"/><rect x="380" y="168" width="320" height="86" fill="#F2B86A" opacity=".8"/><rect x="380" y="254" width="320" height="30" fill="url(#ipAl)"/>'+
  T(540,212,"融解した氷晶石 Na₃AlF₆ + Al₂O₃(約 1000 ℃)",11,"#5A2A00")+T(540,274,"融解した Al(陰極側)",10.5,"#2A3038")+
  '<path d="M520 4 H580 L560 28 H540Z" fill="url(#ipSt)" stroke="#2A3038"/>'+T(600,14,"Al₂O₃ 供給",9,"currentColor","start",0)+'<rect x="380" y="160" width="320" height="8" fill="#E8E2D0" opacity=".85"/>'+'<rect x="420" y="76" width="260" height="12" fill="#C9A227"/>'+[440,540,630].map(function(x){return '<rect x="'+(x-4)+'" y="88" width="8" height="34" fill="#9AA6B2"/><rect x="'+(x-30)+'" y="120" width="60" height="70" rx="3" fill="#2E2E34" stroke="#555"/><rect x="'+(x-10)+'" y="112" width="20" height="10" fill="#55606C" stroke="#2A3038"/><path d="M'+(x-26)+' 140 H'+(x+26)+' M'+(x-26)+' 160 H'+(x+26)+'" stroke="#444" stroke-width="1"/>';}).join("")+T(424,70,"陽極(炭素) ＋",10.5,"#E85A5A","start")+T(540,318,"陰極(炭素の内張り) −",10.5,"#5BB8F0")+BUB(600,160,60,30,6,"#fff");},
 e:["ボーキサイトを NaOH 水溶液に溶かし、不純物(Fe₂O₃ など)を除く: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]","Na[Al(OH)₄] から Al(OH)₃ を沈殿させ、加熱して酸化アルミニウム Al₂O₃(アルミナ)にする","融点の高い Al₂O₃ を、融解した氷晶石 Na₃AlF₆ に溶かして電気分解する(水溶液では H₂ が出て Al は得られない)","陰極: Al³⁺ + 3e⁻ → Al (液体の Al が底にたまる)","陽極: C + O²⁻ → CO + 2e⁻ ・ C + 2O²⁻ → CO₂ + 4e⁻ (陽極の炭素が消耗する)"],
 s:[[0,"ボーキサイト","s",0,1.4],[1,"Na[Al(OH)₄]","aq",0,1.6],[2,"Al(OH)₃","s",1,1.4],[3,"Al₂O₃","s",1,1.6],[4,"Al₂O₃","s",2,2.4],[5,"Al³⁺ → Al","l",3,2.4],[6,"O²⁻","l",4,1.8],[7,"CO ・ CO₂","g",4,2.2],[8,"Al","l",3,1.4]],
 k:[[1,170,112,["□ Al₂O₃","💧 NaOH"]],[2,170,112,""],[3,285,108,"□ Al(OH)₃"],[4,285,108,"□ Al₂O₃"],[5,285,108,""],[5,432,238,"💧 Al³⁺ ・ O²⁻"]]};
IP.copper={t:"銅の電解精錬",sub:"純銅 Cu",c:"#D98B4C",still:1,
 p:[],
 svg:function(){var D="10s",o='<rect x="300" y="8" width="160" height="26" rx="6" fill="#2A3038" stroke="#9AA6B2"/>'+T(380,26,"直流電源",11,"#fff")+'<rect x="180" y="58" width="420" height="10" fill="#C9A227"/>'+T(170,66,"＋",14,"#E85A5A","end")+'<rect x="180" y="78" width="420" height="10" fill="#9AA6B2"/>'+T(170,88,"−",16,"#5BB8F0","end")+
  '<path d="M144 96 H616 V306 H144Z" fill="#3A4450" stroke="#2A3038"/><path d="M150 100 H610 V300 H150Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="160" y="110" width="440" height="180" fill="#5AA6E0" opacity=".75"/>'+T(620,236,"CuSO₄ 水溶液",11,"currentColor","start")+T(620,252,"(硫酸酸性)",10,"currentColor","start",0);
  function an(at,v){return '<animate attributeName="'+at+'" values="'+v+'" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/>';}
  /* 粗銅(陽極)はやせる・純銅(陰極)は太る */
  [[232,0],[322,1],[432,0],[522,1]].forEach(function(a){var x=a[0];
   o+=a[1]?'<path d="M'+(x-9)+' 112 q0 -8 9 -8 q9 0 9 8" fill="none" stroke="#9AA6B2" stroke-width="2.4"/><rect x="'+(x-4)+'" y="78" width="8" height="40" fill="#9AA6B2"/><rect y="112" height="150" fill="#E07B3A" stroke="#8A3A10" x="'+(x-4)+'" width="8">'+an("x",(x-4)+";"+(x-13)+";"+(x-13))+an("width","8;26;26")+'</rect>'
    :'<path d="M'+(x-14)+' 112 q0 -10 14 -10 q14 0 14 10" fill="none" stroke="#C9A227" stroke-width="2.4"/><rect x="'+(x-4)+'" y="58" width="8" height="60" fill="#C9A227"/><rect y="112" height="150" fill="#A0623A" stroke="#4A2A10" x="'+(x-13)+'" width="26">'+an("x",(x-13)+";"+(x-4)+";"+(x-4))+an("width","26;8;8")+'</rect>';
   o+=T(x,316,a[1]?"純銅(陰極)":"粗銅(陽極)",10)+T(x,329,a[1]?"だんだん太る":"だんだんやせる",8.5,a[1]?"#F2A66A":"#C9A27A","middle",0);});
  /* 陽極泥: Ag・Au が下に積もる */
  [232,432].forEach(function(x){o+='<path fill="#6A6450" stroke="#3A3428" d="M'+(x-8)+' 290 Q'+x+' 289 '+(x+8)+' 290Z">'+'<animate attributeName="d" values="M'+(x-8)+' 290 Q'+x+' 289 '+(x+8)+' 290Z;M'+(x-30)+' 290 Q'+x+' 270 '+(x+30)+' 290Z;M'+(x-30)+' 290 Q'+x+' 270 '+(x+30)+' 290Z" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/></path>';
   [[-6,"#E8C547",0],[4,"#D8DDE3",.7],[-2,"#E8C547",1.4],[7,"#D8DDE3",2.1],[0,"#E8C547",2.8]].forEach(function(q){o+='<circle r="2.6" cy="262" opacity="0" fill="'+q[1]+'" stroke="#5A4A20" stroke-width=".6" cx="'+(x+q[0])+'"><animate attributeName="cy" values="262;286" dur="1.6s" begin="'+q[2]+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.6s" begin="'+q[2]+'s" repeatCount="indefinite"/></circle>';});});
  /* Cu²⁺: 陽極から陰極へ */
  function ion(x1,x2,y,b,lab,col){return '<g opacity="0"><circle r="9" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text y="2.6" font-size="7.5" font-weight="800" text-anchor="middle" fill="#fff">'+lab+'</text><animateMotion path="M'+x1+' '+y+' Q'+((x1+x2)/2)+' '+(y-10)+' '+x2+' '+y+'" dur="2.6s" begin="'+b+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.6s" begin="'+b+'s" repeatCount="indefinite"/></g>';}
  [[246,309],[418,335],[446,509]].forEach(function(g,i){[[140,0],[185,.9],[230,1.7]].forEach(function(q,j){o+=ion(g[0],g[1],q[0]+(i%2)*12,q[1]+i*.4,"Cu²⁺","#2F7FD8");});});
  /* Zn²⁺・Ni²⁺: 溶け出すだけで陰極へは行かない */
  function drift(x,y,dx,lab,col,b){return '<g opacity="0"><circle r="9" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text y="2.6" font-size="7.5" font-weight="800" text-anchor="middle" fill="#1A2030">'+lab+'</text><animateMotion path="M'+x+' '+y+' q'+(dx*.5)+' -14 '+dx+' -6 t'+(dx*.4)+' 8" dur="4s" begin="'+b+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="4s" begin="'+b+'s" repeatCount="indefinite"/></g>';}
  o+=drift(218,170,-34,"Zn²⁺","#C9D1DA",.3)+drift(218,236,-30,"Ni²⁺","#7BD88F",2.2)+drift(446,250,40,"Zn²⁺","#C9D1DA",1.2)+drift(418,124,-36,"Ni²⁺","#7BD88F",3);
  /* 凡例 */
  o+='<circle cx="628" cy="126" r="5.5" fill="#2F7FD8" stroke="#fff"/>'+T(638,130,"Cu²⁺ → 陰極で Cu に",9.5,"currentColor","start")+
   '<circle cx="628" cy="152" r="5.5" fill="#C9D1DA" stroke="#fff"/><circle cx="640" cy="152" r="5.5" fill="#7BD88F" stroke="#fff"/>'+T(650,148,"Zn²⁺・Ni²⁺",9.5,"currentColor","start")+T(650,160,"溶けたまま残る",9,"currentColor","start",0)+
   '<circle cx="628" cy="182" r="4" fill="#E8C547" stroke="#5A4A20"/><circle cx="638" cy="182" r="4" fill="#D8DDE3" stroke="#5A4A20"/>'+T(648,178,"Ag・Au",9.5,"currentColor","start")+T(648,190,"下に沈む(陽極泥)",9,"currentColor","start",0);
  return o;},
 e:["陽極(粗銅): Cu → Cu²⁺ + 2e⁻ (不純物の Zn・Fe・Ni もイオンになって溶ける)","陰極(純銅): Cu²⁺ + 2e⁻ → Cu (純度 99.99 % 以上の銅)","Ag・Au はイオンにならず、陽極の下に沈む(陽極泥)","Zn²⁺・Fe²⁺・Ni²⁺ は水溶液に残る(イオン化傾向が Cu より大きく、陰極に析出しない)"],
 s:[],k:[]};
IP.si={t:"ケイ素の製法",sub:"ケイ素 Si",c:"#6D5BD0",
 p:[["M110 60 H262 V140"],["M330 150 V262",1],["M498 132 V40 H600"],["M522 284 H650",0,1],["M652 284 H724"]],
 svg:function(){return PILE(30,74,70,"#E8E2C8")+PILE(46,92,60,"#2E2E32")+T(70,112,"ケイ砂 SiO₂ □ + コークス C □",10.5,"currentColor","start",0)+
  '<path d="M220 120 H520 L500 300 H240Z" fill="url(#ipBk)" stroke="#2A1810"/><path d="M236 132 H504 L488 290 H252Z" fill="#2A1810"/><path d="M246 170 H494 L486 250 H254Z" fill="url(#ipFire)"/><rect x="254" y="258" width="232" height="30" fill="url(#ipMolt)"/>'+T(370,278,"液体の Si",10.5,"#5A1A00")+
  '<rect x="560" y="40" width="70" height="56" rx="6" fill="#3A4450" stroke="#9AA6B2"/>'+COIL(570,48,50,40)+T(595,110,"変圧器",9.5,"currentColor","middle",0)+'<path d="M560 60 H452 M560 72 H382 M560 84 H312" fill="none" stroke="#C9A227" stroke-width="2"/>'+[300,370,440].map(function(x){return '<rect x="'+(x-16)+'" y="54" width="32" height="12" rx="3" fill="#7A8694" stroke="#2A3038"/><rect x="'+(x-12)+'" y="20" width="24" height="170" fill="#2E2E34" stroke="#666"/><path d="M'+(x-8)+' 192 L'+x+' 214 L'+(x+8)+' 192" fill="none" stroke="#FFF3B0" stroke-width="2"><animate attributeName="opacity" values="1;.3;1" dur=".5s" repeatCount="indefinite"/></path>';}).join("")+T(370,14,"炭素電極(アーク放電 ・ 約 2000 ℃)",10.5)+T(604,36,"CO ☁",11,"#9AA6B2","start")+
  TANK(650,262,74,40,null,"Si □(固体)")+'<rect x="658" y="276" width="58" height="20" fill="#8A93A8"/>';},
 e:["原料: ケイ砂(二酸化ケイ素 SiO₂)とコークス C を電気炉に入れる","SiO₂ + 2C → Si + 2CO (アーク放電の熱で約 2000 ℃。C が SiO₂ を還元する)","液体の Si を取り出し、冷やして固体にする(さらに精製して、半導体・太陽電池用の高純度 Si にする)"],
 s:[[0,"SiO₂ + C","s",0,1.8],[1,"SiO₂ + 2C → Si","l",1,2.6],[2,"CO","g",1,2],[3,"Si","l",2,1.6],[4,"Si","s",2,1.4]],
 k:[[1,370,214,"□ SiO₂ ＋ □ C"],[2,370,214,["💧 Si","☁ CO"]],[3,370,214,"💧 Si"],[4,370,214,""]]};

function ipHtml(id){var d=IP[id];
 var svg='<svg class="ipsvg" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block" font-family="inherit">'+DEF+d.p.map(function(p,k){return p[1]?"":P(p[0],p[2]);}).join("")+d.svg()+
  d.p.map(function(p,k){return '<path data-p="'+k+'" d="'+p[0]+'" fill="none" stroke="'+d.c+'" stroke-width="2.4" stroke-dasharray="5 5" opacity="0"/>';}).join("")+
  '<g class="ipin"></g><g class="iptk"><rect x="-60" y="-13" width="120" height="26" rx="13" fill="#fff" stroke="'+d.c+'" stroke-width="2.4"/><text x="0" y="5" font-size="13" font-weight="800" text-anchor="middle" fill="#1A2030"></text></g></svg>';
 var eq='<div class="ipeq">'+d.e.map(function(e,i){return '<div class="ipe" data-i="'+i+'" onclick="__ip.jump(this)"><span class="ipn">'+"①②③④⑤⑥"[i]+'</span>'+e.replace(/□/g,CUBEH)+'</div>';}).join("")+'</div>';
 return '<style>.ipw{border-radius:14px;padding:8px;background:rgba(127,140,160,.08)}.iplg{font-size:13px;text-align:right;margin:0 0 4px}.ipeq{margin-top:10px}.ipe{cursor:pointer;padding:8px 12px;margin:5px 0;border-radius:10px;border:1.5px solid rgba(127,140,160,.35);font-size:15.5px;line-height:1.7;transition:background .25s,border-color .25s,transform .25s}.ipe .ipn{font-weight:800;margin-right:8px;color:'+d.c+'}.ipe.on{background:'+d.c+'33;border-color:'+d.c+';transform:translateX(4px);font-weight:700}</style>'+
  '<p class="iplg">☁ 気体 ・ 💧 液体・水溶液 ・ '+CUBEH+' 固体 ・ 下の式を押すと、その段階に移ります</p><div class="ipw" data-ip="'+id+'">'+svg+'</div>'+eq;}
/* 固体の印: □ の文字を立方体の絵に置きかえる */
function CUBEP(cx,cy,r){var a=r*.87,b=r*.5;function q(p){return p.map(function(v){return v[0].toFixed(1)+" "+v[1].toFixed(1);}).join(" L");}
 var T=[cx,cy-r],L=[cx-a,cy-b],Rr=[cx+a,cy-b],C=[cx,cy],BL=[cx-a,cy+b],BR=[cx+a,cy+b],B=[cx,cy+r];
 return '<path class="cbx" d="M'+q([T,Rr,C,L])+'Z" fill="#F1F3F6"/><path class="cbx" d="M'+q([L,C,B,BL])+'Z" fill="#B9C2CE"/><path class="cbx" d="M'+q([C,Rr,BR,B])+'Z" fill="#8792A2"/><path class="cbx" d="M'+q([T,Rr,BR,B,BL,L])+'Z M'+q([L,C,Rr])+' M'+q([C,B])+'" fill="none" stroke="#2A3038" stroke-width=".9" stroke-linejoin="round"/>';}
var CUBEH='<svg viewBox="-9 -10 18 20" style="width:1.2em;height:1.2em;vertical-align:-.22em">'+CUBEP(0,0,8.4)+'</svg>';
function cubeify(root){if(!root)return;var ns="http://www.w3.org/2000/svg";
 root.querySelectorAll("text").forEach(function(t){var s=t.textContent,par=t.parentNode;
  par.querySelectorAll('[data-cbf]').forEach(function(x){if(x._f===t)x.remove();});if(s.indexOf("□")<0)return;
  var g=document.createElementNS(ns,"g");g.setAttribute("data-cbf","1");g._f=t;var o="";
  for(var i=0;i<s.length;i++)if(s[i]==="□"){try{var e=t.getExtentOfChar(i),r=e.height*.4;o+=CUBEP(e.x+e.width/2,e.y+e.height*.52,r);}catch(z){}}
  if(!t._cb){t._cb=1;t.innerHTML=t.innerHTML.replace(/□/g,'<tspan fill-opacity="0" stroke-opacity="0">□</tspan>');}
  g.innerHTML=o;par.insertBefore(g,t.nextSibling);});}
/* 装置に入ったものを、その装置の中に札(チップ)で残す。d.k=[[完了したステップ(-1=最初から),x,y,文字 or [行...]],...] */
function ipChips(w,d){var g=w.querySelector(".ipin");if(!g||!d.k)return;var k=w._k,m={},o="",i;
 d.k.forEach(function(c){var key=c[1]+","+c[2];if(!m[key])m[key]=[];m[key].push(c);});
 var N=d.s.length+1;for(i in m){var best=null,bv=-1e9;m[i].forEach(function(c){var v=c[0]<=k?c[0]:(w._cyc&&c[0]>=0?c[0]-N:-1e9);if(v>bv){bv=v;best=c;}});if(!best||bv<-1e8)continue;
  var L=typeof best[3]==="string"?[best[3]]:best[3];if(!L.length||!L[0])continue;
  var wd=Math.max.apply(null,L.map(function(t){return t.length;}))*9.4+18,h=L.length*16+6;
  o+='<g transform="translate('+best[1]+' '+best[2]+')"><rect x="'+(-wd/2)+'" y="'+(-h/2)+'" width="'+wd+'" height="'+h+'" rx="9" fill="#fff" fill-opacity=".9" stroke="'+d.c+'" stroke-width="1.6"/>'+
   L.map(function(t,j){return '<text y="'+(-h/2+15+j*16)+'" font-size="11.5" font-weight="800" text-anchor="middle" fill="#1A2030">'+t+'</text>';}).join("")+'</g>';}
 g.innerHTML=o;cubeify(g);}
/* 動かす(資料の画面に .ipw があるあいだだけ) */
window.__ip={tot:function(w){return IP[w.getAttribute("data-ip")].s.reduce(function(a,b){return a+b[4];},0);},jump:function(el){var w=document.querySelector(".ipw");if(!w)return;var d=IP[w.getAttribute("data-ip")];if(d.still)return;var i=+el.getAttribute("data-i"),t=0,k;for(k=0;k<d.s.length;k++){if(d.s[k][3]===i)break;t+=d.s[k][4];}w._t0=performance.now()-t*1000;}};
if(!window.__ipTick)window.__ipTick=setInterval(function(){var w=document.querySelector(".ipw");if(!w)return;var d=IP[w.getAttribute("data-ip")];if(!d)return;
 if(!w._t0)w._t0=performance.now();if(!w._cbd){w._cbd=1;cubeify(w.querySelector("svg"));}if(d.still){if(!w._st){w._st=1;var t0=w.querySelector(".iptk");if(t0)t0.style.display="none";w.parentNode.querySelectorAll(".ipe").forEach(function(e){e.classList.add("on");});}return;}var tot=d.s.reduce(function(a,b){return a+b[4];},0),t=((performance.now()-w._t0)/1000)%tot,k=0;while(k<d.s.length-1&&t>=d.s[k][4]){t-=d.s[k][4];k++;}
 var st=d.s[k],path=w.querySelector('[data-p="'+st[0]+'"]'),tk=w.querySelector(".iptk");if(!path||!tk)return;var L=path.getTotalLength(),f=Math.min(1,t/(st[4]*.85)),pt=path.getPointAtLength(L*f);
 tk.setAttribute("transform","translate("+pt.x.toFixed(1)+" "+pt.y.toFixed(1)+")");
 if(w._k!==k){w._k=k;var tx=tk.querySelector("text"),lab=ST[st[2]]+" "+st[1],wd=Math.max(56,lab.length*12.5+14);tx.textContent=lab;tx._cb=0;cubeify(tk);var r=tk.querySelector("rect");r.setAttribute("x",-wd/2);r.setAttribute("width",wd);
  w.querySelectorAll("[data-p]").forEach(function(p){p.setAttribute("opacity",+p.getAttribute("data-p")===st[0]?".9":"0");});
  if(w._pk!=null&&k<w._pk)w._cyc=1;w._pk=k;ipChips(w,d);
  var eqs=w.parentNode.querySelectorAll(".ipe");eqs.forEach(function(e){e.classList.toggle("on",+e.getAttribute("data-i")===st[3]);});}},40);

var order=["haber","ostwald","contact","solvay","membrane","blast","hall","copper","si"];
SH["工業と材料"]=order.map(function(id){var d=IP[id],x={t:d.t+" ― "+d.sub,sub:"第16回で紹介 ・ 動く装置図",c:d.c};Object.defineProperty(x,"html",{get:function(){return ipHtml(id);},enumerable:true});return x;});
})();

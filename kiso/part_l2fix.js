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
  var o="",fx=x0+80,bt=282,bw=92,bcx=touch?fx+43:fx+1,top=112,i;
  var lx=rod?fx+20:fx+8,ly=rod?90:80;
  o+=G(t0,spBase(x0+8,bt,152)+spRod(x0+22,92,bt-4,8));
  o+=G(t0+.2,spBoss(x0+26,148)+spArm(x0+26,fx-26,148)+spRingBack(fx,148,27));
  /* 受けのビーカー(目盛り・液・つや) */
  o+=G(t0+.3,GW.beaker(bcx,bt-5,bw,100,{lv:.15,nograd:0}));
  /* ろうと(ろ紙つき) */
  o+=G(t0+.4,GW.funnel(fx,top,70,48,64,{paper:true,cut:true,sw:7}));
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
    o+=G(t0+1,'<path d="M'+(fx-3)+' '+(top+114)+' L'+(fx-3)+' '+(bt-5-15)+'" style="stroke:#86BDE0;stroke-width:2.4;fill:none;stroke-linecap:round"/>');
    for(i=0;i<3;i++)o+=mvd(fx-3,top+112,0,70,1.1,t0+1+i*.4,1.8,"#6FAAD2");
  }else{
    for(i=0;i<3;i++)o+=mvd(fx+1,top+114,0,64,.9,t0+1+i*.35,2.4,"#6FAAD2");
    [[bcx-22,bt-34],[bcx+20,bt-40],[bcx-8,bt-52],[bcx+30,bt-30]].forEach(function(p,k){o+=G(t0+1.8+k*.15,'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k%2?1.8:2.6)+'" style="fill:#86BDE0;stroke:#4E8CB5;stroke-width:.8"/>');});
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
  o+=G(26,GW.flaskE(AX,326,84,26,92,26,{anim:[38.6,12,.02,.12],liq:"#D5E3E9"})+'<polygon points="634,229 666,229 669,247 631,247" style="fill:#C9CDD2;stroke:var(--ink);stroke-width:1.8"/><path d="M634 237 L667 237" style="stroke:var(--ink);stroke-width:1;opacity:.45"/>');
  /* --- 動き --- */
  [[120,246,0],[134,247,.5],[147,246,.9],[128,240,1.3],[142,242,.2]].forEach(function(b,i){o+=mvd(b[0],b[1],(i%2?2:-2),-18,1.5,29+b[2],2.2,"#fff");});
  [0,.7,1.4].forEach(function(k){o+=mvd(135,176,0,-34,1.8,31+k,3,"#C9CED2")+mvd(148,142,100,17,1.1,32.4+k*.5,3,"#C9CED2");});
  var cd='<g transform="translate('+OX+' '+OY+') rotate(10)">';
  [0,.9,1.8,2.7].forEach(function(k){cd+=mvd(-12,0,150,0,3,33+k,2.6,"#C9CED2");});
  [0,1,2].forEach(function(k){cd+=mvd(160,2.6,112,0,2.6,38+k*.9,2.6,"#F4F7F8");});
  [0,.8,1.6,2.4].forEach(function(k){cd+=mvd(250,-6,-200,0,3.4,30+k,2.6,"#1F6FD0")+mvd(250,6,-200,0,3.4,30.4+k,2.6,"#1F6FD0");});
  o+=cd+'</g>';
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(468,296,0,0,.1,0,0,"none");o+=mvd(488,296,0,0,.1,0,0,"none");});
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(500,284,0,-20,1.2,30+k,2.6,"#1F6FD0")+mvd(311,100,0,-18,1.2,34+k,2.6,"#1F6FD0");});
  [0,.9,1.8].forEach(function(k){o+=mvd(650,240,0,70,1.5,38.6+k,2.8,"#F4F7F8");});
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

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
{d:6,caps:[[0,"第2回は、混合物から目的の物質を取り出す方法と、その実験装置を学びます。"]],svg:title1("ろ過・蒸留・昇華法・再結晶・抽出・クロマトグラフィー")},
/* 1 分離と精製 */
{d:40,caps:[[0,"混合物から、目的の物質を取り出す操作を、分離といいます。分離した物質を、さらに純粋なものにする操作を、精製といいます。"],[9,"分離の方法は、混合物の成分がもつ性質の違いを利用します。主な方法は6つあります。"],[16,"ろ過は、液体に溶けない固体を、ろ紙で分けます。蒸留は、沸点の違いで液体を分けます。"],[24,"昇華法は、固体が液体を経ずに直接気体になる性質を使います。再結晶は、温度によって溶ける量が変わる性質を使います。"],[32,"抽出は、液体への溶けやすさの違いを、クロマトグラフィーは、紙への付きやすさの違いを使います。"]],
 svg:function(){
  var R=[["ろ過","液体に溶けない固体を分ける",16],["蒸留","沸点の差で液体と溶けた固体を分ける",17],["昇華法","固体が直接気体になる性質",24.5],["再結晶","温度で溶ける量が変わる性質",26],["抽出","液体への溶けやすさの差",32.5],["クロマトグラフィー","紙への付きやすさの差",34]],o="";
  R.forEach(function(r,i){var y=76+i*38,dr=9.4+i*.4;o+=cardR(30,y,740,32,dr)+tt(54,y+23,r[0],dr+.1,18,"nm","start")+tt(300,y+23,r[1],r[2],16,"cl","start");});o+=tt(400,34,"分離:混合物から目的の物質を取り出す操作",.4,20,"hv")+tt(400,62,"精製:分離した物質をさらに純粋にする操作",4,20,"hv");
  return o;}},

/* 2 ろ過 */
{d:46,caps:[[0,"ろ過の装置です。ろうと台にろうとをのせ、ろ紙を入れます。下には、ろ液を受けるビーカーを置きます。"],[10,"ろ過する液は、ガラス棒に伝わらせて、静かに注ぎます。"],[19,"ろうとの足の先は、ななめに切ってあります。この先を、ビーカーの内壁につけます。こうすると、液がはねず、ろ液がきれいに流れ落ちます。"],[28,"ろ紙は水でぬらして、ろうとに密着させます。"],[33,"ろ液の液面は、ろ紙の縁より低くします。あふれると、固体が混ざってしまいます。"],[39,"ろ紙の上に残った固体を残渣、通り抜けた液をろ液といいます。"]],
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
{d:40,caps:[[0,"ろ過の問題では、4つの装置から、正しいものを選ばせます。2つの点で比べます。ガラス棒を使っているか、ろうとの足の先が内壁についているか、です。"],[8,"ア:ガラス棒を使わず、足の先も内壁についていません。液がはね、ろ液もはねます。"],[15,"イ:足の先は内壁についていますが、ガラス棒を使っていません。液がはねてこぼれます。"],[22,"ウ:ガラス棒は使っていますが、足の先が内壁についていません。ろ液がはねます。"],[29,"エ:ガラス棒に伝わらせて注ぎ、足の先を内壁につけています。これが正しい装置です。"]],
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

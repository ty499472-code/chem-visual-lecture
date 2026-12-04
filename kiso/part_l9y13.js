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

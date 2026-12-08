var CHAPTERS=[
 {roman:"Ⅰ",title:"物質の構成",pages:[[1,"物質の分類",0],[2,"混合物の分離",0],["補2","混合物の分離【発展・補足】",0],[3,"構成元素の確認",0],["補3","構成元素の確認【発展・補足】",0],[4,"状態変化と熱運動",0],["補4","水の体積変化【発展・補足】",0],["ド4","第4回 ドリル",0],["基4","第4回 基礎問",0],["発4","第4回 発展問",0],[5,"原子の構造",0],["補5","原子の構造【発展・補足】",0],[6,"電子配置",0],["ド6","第6回 ドリル",0],["基6","第6回 基礎問",0],["発6","第6回 発展問",0],[7,"周期表と元素の性質",0],["補7","イオン化エネルギーと電子親和力【発展・補足】",0]]},
 {roman:"Ⅱ",title:"化学結合",pages:[[8,"イオンとイオン結合",0],["補8","イオン結晶の融点 電荷と距離【発展・補足】",0],["補8-2","限界半径比と結晶構造【発展・補足】",0],[9,"共有結合と分子",0],["補9","共有結合の結晶【発展・補足】",0],[10,"分子の極性と分子間力",0],["補10","共有結合の結晶と分子結晶【発展・補足】",0],["補10-2","塩化水素は何結合?【発展・補足】",0],[11,"金属結合と結晶",0],["補11","結合を一枚の図に ファン・アルケル・ケテラーの三角形【発展・補足】",0]]},
 {roman:"Ⅲ",title:"物質の変化",pages:[[12,"原子量と物質量",0],["補12","化学式と物質量 原子・イオンの数【発展・補足】",0],["補12-2","水和物と物質量【発展・補足】",0],[13,"化学反応式と量的関係",0],["補13","亜鉛と塩酸のグラフ問題【発展・補足】",0],[14,"酸と塩基の性質",0],["補14","pH に log を使う理由【発展・補足】",0],["補14-2","カルボン酸が酸としてはたらくしくみ【発展・補足】",0],[15,"中和",0],["補15","食酢の中和滴定 ― 器具から酸度まで【特番・入試頻出】",0],["補15-2","塩の加水分解・弱酸と弱塩基の遊離・揮発性の酸の遊離【発展・補足】",0],["補15-3","二段階中和と逆滴定【発展・補足】",0],[16,"酸化還元反応",0],["補16","中性・塩基性水溶液中の半反応式の書き方【発展・補足】",0],["補16-2","水の汚れを調べる COD【発展・補足】",0],[17,"金属のイオン化傾向",0],["補17","標準電極電位とイオン化傾向【発展・補足】",0],[18,"電池",0],[19,"金属の製錬と精錬",0]]},
 {roman:"Ⅳ",title:"身近な化学",pages:[[20,"合金と高分子",0],[21,"化学の基本法則",0]]}
];
function FR(n,d){return '<span class="fr"><span>'+n+'</span><span>'+d+'</span></span>';}
(function(){var st=document.createElement("style");st.textContent=".sbA{font-size:.7em;position:relative;top:.3em}.fr{white-space:nowrap;display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .18em;font-size:.9em;line-height:1.15}.fr>span:first-child{border-bottom:1.6px solid currentColor;padding:0 .25em}.fr>span:last-child{padding:0 .25em}";document.head.appendChild(st);})();
var PAGES=[];
var KWS={};
CHAPTERS.forEach(function(c,ci){c.pages.forEach(function(p){PAGES.push({i:PAGES.length,ch:ci,tag:p[0],title:p[1],ref:p[2]});});});
/* ---- 共通の部品 ---- */
function tt(x,y,s,d,sz,cls,an){return '<text class="'+(cls||'nm')+' fadein" x="'+x+'" y="'+y+'"'+(an===false?'':' text-anchor="'+(an||'middle')+'"')+' style="--d:'+d+'s;font-size:'+(sz||22)+'px">'+s+'</text>';}
function cardR(x,y,w,h,d){return '<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12"/></g>';}
function dotc(x,y,r,fill,d,stroke){return '<g class="fadein" style="--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+fill+';stroke:var(--ink);stroke-width:'+(stroke===undefined?1.5:stroke)+'"/></g>';}
function dotl(x,y,r,fill,lab,d,fs){return '<g class="fadein" style="--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+fill+';stroke:var(--ink);stroke-width:1.5"/><text class="atxb" x="'+x+'" y="'+(y+(fs||18)*.35)+'" text-anchor="middle" style="font-size:'+(fs||18)+'px">'+lab+'</text></g>';}
function title1(sub){return function(pg){return titleSVG(pg,'<text class="sub fadein" x="60" y="250" style="--d:1s">'+sub+'</text>');};}
var CE="var(--accent-soft)",CO="var(--flame2)",CN="#9DB7E8",CK="#C9CED2";
function line1(x1,y1,x2,y2,d,col,w){return '<g class="fadein" style="--d:'+d+'s"><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(col||'var(--ink)')+';stroke-width:'+(w||2.5)+';stroke-linecap:round"/></g>';}
/* ボーア模型 */
function shellsOf(Z){var a=[],c=[2,8,8,18,18],r=Z,i=0;for(;r>0;i++){var n=Math.min(r,c[i]);a.push(n);r-=n;}return a;}
function bohr(cx,cy,Z,u,d,o){
  o=o||{};var sh=o.sh||shellsOf(Z),out="",k,i,step=o.step||0,base=o.base||6,n0=0;
  out+='<g class="fadein" style="--d:'+d+'s"><circle cx="'+cx+'" cy="'+cy+'" r="'+(o.nr||3.2)+'" style="fill:var(--ink)"/>';
  sh.forEach(function(n,k){out+='<circle class="shell" style="stroke-dasharray:none;stroke-width:1.1" cx="'+cx+'" cy="'+cy+'" r="'+(base+u*k)+'"/>';});
  out+='</g>';
  sh.forEach(function(n,k){
    var R=base+u*k,off=(o.off===undefined?-90:o.off)+(k%2?180/Math.max(n,1):0);
    for(i=0;i<n;i++){
      var a=(off+360*i/n)*Math.PI/180,dd=step?d+.3+n0*step:d;n0++;
      out+='<g class="fadein" style="--d:'+dd.toFixed(2)+'s"><circle cx="'+(cx+R*Math.cos(a)).toFixed(1)+'" cy="'+(cy+R*Math.sin(a)).toFixed(1)+'" r="'+(o.er||2.3)+'" style="fill:'+(o.hl&&k===sh.length-1?'var(--flame)':'var(--accent)')+'"/></g>';
    }
  });
  return out;
}
function arr1(x1,y,x2,d){return line1(x1,y,x2-8,y,d)+'<g class="fadein" style="--d:'+d+'s"><path d="M'+(x2)+' '+y+' L'+(x2-12)+' '+(y-7)+' L'+(x2-12)+' '+(y+7)+'Z" style="fill:var(--ink)"/></g>';}
function arrD(x,y1,y2,d){return line1(x,y1,x,y2-8,d)+'<g class="fadein" style="--d:'+d+'s"><path d="M'+x+' '+y2+' L'+(x-7)+' '+(y2-12)+' L'+(x+7)+' '+(y2-12)+'Z" style="fill:var(--ink)"/></g>';}
/* 粒子(分子)の描画 */
var AC={O:"#F0875A",N:"#7FA2E8",H:"#F4F4F0",C:"#9AA0A6",Ar:"#B9A6E6",Cl:"#8FD18C",Na:"#D9A3EE"};
function mol(kind,x,y,s,d,rot){
  var a=[],b=[];s=s||1;
  if(kind==="O2")a=[["O",-8,0,9],["O",8,0,9]];
  else if(kind==="N2")a=[["N",-8,0,9],["N",8,0,9]];
  else if(kind==="H2")a=[["H",-5,0,6],["H",5,0,6]];
  else if(kind==="Cl2")a=[["Cl",-10,0,10],["Cl",10,0,10]];
  else if(kind==="H2O")a=[["O",0,-3,10],["H",-11,8,6],["H",11,8,6]];
  else if(kind==="CO2")a=[["C",0,0,10],["O",-16,0,9],["O",16,0,9]];
  else if(kind==="Ar")a=[["Ar",0,0,9]];
  else if(kind==="Na")a=[["Na",0,0,10]];
  else if(kind==="Fe")a=[["Fe",0,0,11]];
  var o='<g class="fadein" style="--d:'+d+'s"><g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')">';
  a.forEach(function(t){o+='<circle cx="'+t[1]+'" cy="'+t[2]+'" r="'+t[3]+'" style="fill:'+(AC[t[0]]||"#C9CED2")+';stroke:var(--ink);stroke-width:1.2"/>';});
  return o+'</g></g>';
}
function rnd(seed){var s=seed;return function(){s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};}
/* 円または矩形の中に重ならないように粒子の位置を決める */
function scatter(n,cx,cy,R,minD,seed,shape,hw,hh){
  var r=rnd(seed),P=[],tries=0;
  while(P.length<n&&tries<4000){tries++;
    var x,y;
    if(shape==="rect"){x=cx+(r()*2-1)*hw;y=cy+(r()*2-1)*hh;}else{var a=r()*6.283,q=Math.sqrt(r())*R;x=cx+q*Math.cos(a);y=cy+q*Math.sin(a);}
    if(P.every(function(p){return Math.hypot(p[0]-x,p[1]-y)>=minD;}))P.push([x,y,r()*360]);
  }
  return P;
}
function num(n,x,y,d){return '<g class="fadein" style="--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="11" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/><text x="'+x+'" y="'+(y+5.5)+'" text-anchor="middle" style="font:700 15px var(--sans);fill:#fff">'+n+'</text></g>';}
function lab(x,y,s,d,an,fs){return tt(x,y,s,d,fs||15,"cl",an||"start");}
function ldr(x1,y1,x2,y2,d){return '<g class="fadein" style="--d:'+d+'s"><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:var(--muted);stroke-width:1.2"/></g>';}
function G(d,inner){return '<g class="fadein" style="--d:'+d+'s">'+inner+'</g>';}
function Pth(dd,cls,st){return '<path d="'+dd+'" class="'+(cls||'glass')+'"'+(st?' style="'+st+'"':'')+'/>';}
function rotp(l,th,x,y){var c=Math.cos(th*Math.PI/180),s=Math.sin(th*Math.PI/180);return [l[0]+x*c-y*s,l[1]+x*s+y*c];}

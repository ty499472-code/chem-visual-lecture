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
})();
/*CHVID4END*/

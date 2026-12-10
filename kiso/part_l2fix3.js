/* ===== 第2回 補足: 溶解度と結晶の析出量(補足は溶解度だけ) と 挑戦問題 ===== */
function spXtal(x,y,k,s){s=s||1;var r=(k*47)%60-30;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><polygon points="-5,2 -2,-5 5,-3 6,3 0,5" style="fill:#fff;stroke:#7B8A92;stroke-width:1.2;stroke-linejoin:round"/><line x1="-2" y1="-4" x2="0" y2="3" style="stroke:#C8D3D8;stroke-width:.9"/></g>';}
function spBar(x,y,w,h,fill,txt,d,dash){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:'+fill+';stroke:var(--ink);stroke-width:1.6'+(dash?';stroke-dasharray:4 3':'')+'"/>')+(txt?tt(x+w/2,y+h/2+5,txt,d+.2,14,"nm"):'');}
function spPt(x,y,d,col){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="5.5" style="fill:'+col+';stroke:var(--ink);stroke-width:1.5"/>');}
var KW=function(t){return '<b class="ckw">'+t+'</b>';};
function EQ(x,cy,t,sz,col,parts){var o="";parts.forEach(function(q){if(typeof q==="string"){o+=tc12(x,cy+sz*.35,q,t,sz,col,"start");x+=wl12(q,sz)+5;}else{var W=Math.max(wl12(q[0],sz),wl12(q[1],sz))+8;o+=fr12(x+W/2,cy,q[0],q[1],t,sz,col);x+=W+5;}});return o;}
var HAT='<defs><pattern id="spHt" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><line x1="0" y1="0" x2="0" y2="6" style="stroke:#C8203F;stroke-width:1.8;opacity:.75"/></pattern></defs>';
/* 精巧なビーカー(縁の楕円・厚い底・目盛と数字・注ぎ口・ガラスの反射)。o.lv=液の高さ(0〜1) o.liq=液の色 */
function spBkL(cx,by,w,h,lv,col){var l=cx-w/2,r=cx+w/2,hw=w/2,ry=Math.max(5,w*.045),ly=by-h*lv;
  return '<path d="M'+(l+2)+' '+ly+' L'+(l+2)+' '+by+' A'+(hw-2)+' '+ry+' 0 0 0 '+(r-2)+' '+by+' L'+(r-2)+' '+ly+' Z" style="fill:'+col+';fill-opacity:.9;stroke:none"/>'
   +'<path d="M'+(l+2)+' '+ly+' L'+(l+2)+' '+by+' A'+(hw-2)+' '+ry+' 0 0 0 '+(r-2)+' '+by+' L'+(r-2)+' '+ly+' Z" style="fill:url(#rgSh)"/>'
   +'<ellipse cx="'+cx+'" cy="'+ly+'" rx="'+(hw-2)+'" ry="'+(ry-.5)+'" style="fill:'+col+';stroke:#fff;stroke-opacity:.6;stroke-width:1.2"/><ellipse cx="'+cx+'" cy="'+ly+'" rx="'+(hw-2)+'" ry="'+(ry-.5)+'" style="fill:#fff;fill-opacity:.18"/>'
   +'';}
function spBk(cx,by,w,h,o){o=o||{};var l=cx-w/2,r=cx+w/2,hw=w/2,t=by-h,ry=Math.max(5,w*.045),s='';
  s+='<ellipse cx="'+cx+'" cy="'+t+'" rx="'+hw+'" ry="'+ry+'" style="fill:#CFE3F5;fill-opacity:.12;stroke:#D6E6F4;stroke-opacity:.9;stroke-width:1.6"/>';
  if(o.lv)s+=(o.liqRaw?o.liqRaw:spBkL(cx,by,w,h,o.lv,o.liq||"#BFE0F0"));
  s+=(o.inner||'');
  var body='M'+l+' '+t+' L'+l+' '+by+' A'+hw+' '+ry+' 0 0 0 '+r+' '+by+' L'+r+' '+t;
  s=RDEF+s+'<path d="'+body+' Z" style="fill:url(#rgGl);stroke:none"/>';
  s+='<path d="M'+(l+3.5)+' '+(by-2.5)+' A'+(hw-3.5)+' '+(ry-.8)+' 0 0 0 '+(r-3.5)+' '+(by-2.5)+'" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-opacity:.4"/>';
  s+='<path d="'+body+'" style="fill:none;stroke:#D6E6F4;stroke-opacity:.92;stroke-width:2.3;stroke-linejoin:round"/>';
  s+='<path d="M'+l+' '+t+' A'+hw+' '+ry+' 0 0 0 '+r+' '+t+'" style="fill:none;stroke:#D6E6F4;stroke-opacity:.92;stroke-width:2.2"/>';
  s+='<path d="M'+(l+1.5)+' '+(t+3.4)+' A'+(hw-1.5)+' '+(ry-.6)+' 0 0 0 '+(r-1.5)+' '+(t+3.4)+'" style="fill:none;stroke:var(--ink);stroke-width:1;stroke-opacity:.35"/>';
  s+='<path d="M'+(l-1)+' '+(t-1)+' Q'+(l-8)+' '+(t-2)+' '+(l-11)+' '+(t-7)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/>';
  if(!o.nograd){var gl=o.grad||["100","200","300"];gl.forEach(function(g,i){var yy=by-h*(i+1)/(gl.length+1);s+='<path d="M'+(r-2)+' '+yy+' L'+(r-(i%2?10:15))+' '+yy+'" style="stroke:var(--ink);stroke-width:1.3;opacity:.7"/>';if(w>=100)s+='<text x="'+(r-19)+'" y="'+(yy+3.4)+'" text-anchor="end" style="font:600 9px var(--sans);fill:var(--ink);opacity:.62">'+g+'</text>';});}
  s+='<path d="M'+(r-w*.24)+' '+(t+12)+' V'+(by-12)+'" style="stroke:#fff;stroke-opacity:.38;stroke-width:3;stroke-linecap:round"/><path d="M'+(l+w*.1)+' '+(t+16)+' V'+(t+h*.45)+'" style="stroke:#fff;stroke-opacity:.18;stroke-width:2;stroke-linecap:round"/>';
  return s;}
function spChip(x,y,w,txt,d,col){return G(d,'<rect x="'+x+'" y="'+(y-16)+'" width="'+w+'" height="24" rx="12" style="fill:'+col+';stroke:none"/><text x="'+(x+w/2)+'" y="'+(y+1)+'" text-anchor="middle" style="font:700 14px var(--sans);fill:#fff">'+txt+'</text>');}
function spBlX(x,y,k,s){s=s||1;var r=(k*53)%70-35;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><polygon points="-7,2 -3,-7 7,-4 8,3 0,7" style="fill:#3F86D6;stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round"/><line x1="-3" y1="-6" x2="1" y2="4" style="stroke:#BBD8F4;stroke-width:1.2"/></g>';}
var SOLS=[
/* 0 タイトル */
{d:10,caps:[[0,"ここは発展・補足です。再結晶で使った溶解度を、くわしく見ていきます。溶解度の意味、溶解度曲線の読み方、飽和水溶液の濃さ、そして結晶がどれだけ出るかの計算を学びます。"]],svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">溶解度 ・ 溶解度曲線 ・ 結晶の析出量</text>');}},
/* 1 溶解度とは: 溶解平衡 */
{d:50,caps:[[0,"物質が水に溶ける量には、限りがあります。溶けきれなくなった状態を"+KW("飽和")+"といい、その水溶液を"+KW("飽和水溶液")+"といいます。"],[11,"粒子の動きで見てみます。固体の表面では、粒子が溶け出すことと、溶けた粒子が固体にもどることが、同時に起こっています。"],[22,"飽和水溶液では、溶け出す粒子の数と、もどる粒子の数が等しくなります。"],[34,"だから見かけ上、溶けている量は変わりません。この状態を"+KW("溶解平衡")+"といいます。"],[42,"水100 gに溶ける物質の最大の質量を、"+KW("溶解度")+"といいます。温度が決まれば、物質ごとに決まった値です。"]],
 svg:function(){
  var o=SPD,k,i,P=12.2,R=6,CX=216,BY=299;
  o+=cardR(20,44,392,286,.3)+tt(216,70,"飽和水溶液の粒子のようす(拡大)",.5,15,"hv");
  o+=G(1,GW.beaker(216,308,300,204,{lv:.84,liq:"#CFE6F4"}));
  var HL=[[3,11],[2,12]],S=[[6,1],[6,7],[6,4],[5,0],[6,2],[6,6],[5,9],[6,5],[4,0],[6,3],[6,0],[6,8],[4,10],[3,0]],TC=[12,16,20,24,28,32,36,40];
  var pos=function(k,i){return [CX+(i-(14-k)/2)*P,BY-k*10.56];};
  var circ=function(p){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+R+'" style="fill:#E8782A;stroke:var(--ink);stroke-width:.9"/>';};
  var td=function(p,dx,dy,d){return '<g class="trv" style="--d:'+d+'s;--dur:3s;--mx:'+dx+'px;--my:'+dy+'px">'+circ(p)+'</g>';};
  var slot={};
  S.forEach(function(q,j){slot[q]={ds:TC[Math.floor(j/2)],rt:TC[Math.floor(j/2)+1]};});
  HL.forEach(function(q,j){slot[q]={ds:null,rt:TC[0]};});
  var cr='';
  for(k=0;k<7;k++)for(i=0;i<15-k;i++){var sl=slot[[k,i]];if(!sl)cr+=circ(pos(k,i));else if(sl.ds!==null)cr+=ko(sl.ds,circ(pos(k,i)));}
  o+=G(1.5,cr);
  var n=0;
  for(var key in slot){var kk=key.split(",").map(Number),sl2=slot[key],p=pos(kk[0],kk[1]),sg=(n++%2?1:-1);
    if(sl2.ds!==null)o+=ko(sl2.ds+2.3,td(p,8*sg,-46,sl2.ds));
    o+=G(sl2.rt,ko(sl2.rt+3,td([p[0]-8*sg,p[1]-46],8*sg,46,sl2.rt)));
    o+=G(sl2.rt+3,circ(p));}
  o+=G(12,'<text x="74" y="226" class="cl" style="font-size:14px;fill:#C8203F;font-weight:700">↑ 溶ける</text><text x="74" y="250" class="cl" style="font-size:14px;fill:#1F6FD0;font-weight:700">↓ もどる</text>');
  o+=tt(300,232,"固体",1.8,13,"cl","start");
  o+=cardR(430,44,350,286,.3);
  o+=tt(605,76,"飽和水溶液",.3,16,"hv")+tt(605,100,"溶けきれなくなった水溶液",.3,14,"cl");
  o+=G(34,'<path d="M462 124 L748 124" style="stroke:var(--line);stroke-width:1.4"/><rect x="462" y="140" width="286" height="58" rx="12" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="605" y="166" text-anchor="middle" class="hv" style="font-size:17px">溶ける数 = もどる数</text><text x="605" y="188" text-anchor="middle" class="cl" style="font-size:14px">→ 溶解平衡</text>');
  o+=tt(605,238,"溶解度",42,18,"hv")+tt(605,262,"水 100 g に溶ける物質の最大の質量",42.2,13,"cl")+tt(605,286,"温度が決まれば、物質ごとに決まった値",42.4,13,"cl");
  o+=tg("補足",1);
  return o;}},
/* 2 溶解度曲線 */
{d:62,caps:[[0,"溶解度を温度ごとに表したグラフを、"+KW("溶解度曲線")+"といいます。硝酸カリウムの曲線です。固体の溶解度は、ふつう温度が高いほど大きくなります。"],[12,"60℃の曲線の高さは110です。これは、"+KW("水100 g")+"に110 gまで溶ける、という意味です。"],[26,"この高さを、そのまま20℃のところまで、横にずらします。"],[36,"20℃の曲線の高さは32です。"+KW("曲線をこえた部分")+"は溶けきれず、結晶になって出てきます。"],[48,"結晶の量は、110 − 32 = 78 g です。"],[54,"曲線上の点は、ちょうど飽和した状態です。曲線より下は、まだ溶ける"+KW("不飽和")+"です。"]],
 svg:function(){
  var o=SPD+HAT,i,OX=96,OY=290,kx=4.4,ky=1.3,X=function(t){return OX+t*kx;},Y=function(v){return OY-v*ky;};
  o+=cardR(20,40,760,296,.3);
  for(i=0;i<=4;i++){o+='<line x1="'+X(i*20)+'" y1="'+(OY)+'" x2="'+X(i*20)+'" y2="'+(OY-176)+'" style="stroke:var(--line);stroke-width:1;stroke-dasharray:3 4"/>'+tt(X(i*20),OY+20,String(i*20),.4,13,"mut");}
  for(i=0;i<=3;i++){o+='<line x1="'+OX+'" y1="'+Y(i*50)+'" x2="'+X(80)+'" y2="'+Y(i*50)+'" style="stroke:var(--line);stroke-width:1;stroke-dasharray:3 4"/>'+tt(OX-8,Y(i*50)+5,String(i*50),.4,13,"mut","end");}
  o+='<g class="fadein" style="--d:.3s"><line x1="'+OX+'" y1="'+OY+'" x2="'+OX+'" y2="'+(OY-186)+'" style="stroke:var(--ink);stroke-width:2.4"/><line x1="'+OX+'" y1="'+OY+'" x2="'+(X(80)+14)+'" y2="'+OY+'" style="stroke:var(--ink);stroke-width:2.4"/></g>';
  o+=G(.4,'<text x="'+(OX+4)+'" y="'+(OY-190)+'" class="mut" style="font-size:13px">溶解度 [g/<tspan style="fill:#1F6FD0;font-weight:700">水100 g</tspan>]</text>')+tt(X(40),OY+40,"温度[℃]",.4,13,"mut");
  var K=[[0,13],[10,21],[20,32],[30,46],[40,64],[50,85],[60,110],[70,138],[80,169]],pth="";
  K.forEach(function(p,k){pth+=(k?' L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);});
  o+='<path class="draw" pathLength="1" d="'+pth+'" style="--d:1.5s;--dur:5s;stroke:#E8782A;stroke-width:3.6;fill:none;stroke-linejoin:round;stroke-linecap:round"/>'+tt(X(80)+8,Y(169)+4,"KNO₃",6.5,15,"nm","start");
  var x60=X(60),x20=X(20),top=Y(110),bw=18,bh=OY-top;
  o+=G(13,'<line x1="'+OX+'" y1="'+top+'" x2="'+x60+'" y2="'+top+'" style="stroke:var(--flame);stroke-width:1.8;stroke-dasharray:5 4"/>')+tt(OX+30,top-6,"110",13.4,15,"hv");
  o+=ko(27,G(13.4,'<text x="250" y="'+(top-6)+'" text-anchor="middle" style="font:700 15px var(--sans);fill:#1F6FD0">水100 g に溶ける質量</text>'));
  o+=G(27,'<rect x="'+(x60-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+bh+'" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3"/>');
  o+=G(13,'<g class="trv" style="--d:27s;--dur:6s;--mx:'+(x20-x60)+'px;--my:0px"><rect x="'+(x60-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+bh+'" style="fill:#F2B66B;stroke:var(--ink);stroke-width:1.8"/></g>');
  o+=spPt(x60,top,13.4,"#E8782A");
  o+=G(34,'<line x1="'+OX+'" y1="'+Y(32)+'" x2="'+x20+'" y2="'+Y(32)+'" style="stroke:var(--flame);stroke-width:1.8;stroke-dasharray:5 4"/>')+tt(OX+30,Y(32)-6,"32",34.4,15,"hv");
  o+=G(37,'<rect x="'+(x20-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+(Y(32)-top)+'" style="fill:url(#spHt);stroke:#C8203F;stroke-width:2;stroke-dasharray:4 3"/>')+tt(x20,top-10,"結晶 78 g",48,16,"hv")+spPt(x20,Y(32),37.2,"#E8782A");
  o+=cardR(530,56,236,220,.5)+tt(648,84,"固体の溶解度",.8,16,"hv")+tt(648,116,"温度が高い → 大きい",1,15,"nm");
  o+=G(54,'<path d="M552 136 L744 136" style="stroke:var(--line);stroke-width:1.4"/>')+tt(648,166,"曲線上 = 飽和",54.4,15,"nm")+tt(648,196,"曲線の下 = 不飽和",55.2,15,"nm")+tt(648,226,"曲線をこえた分 = 結晶",56,15,"hv");
  o+=tg("補足",13);
  return o;}},
/* 3 飽和水溶液の濃さ */
{d:50,caps:[[0,"溶解度の値から、飽和水溶液の濃さを求められます。60℃の硝酸カリウムの飽和水溶液で考えます。"],[10,"ビーカーの中の水は100 g、溶けている硝酸カリウムは110 gです。あわせた溶液の質量は、210 gです。"],[22,KW("質量パーセント濃度")+"は、溶液の質量のうち、溶質の質量が何%かを表します。"+FR("溶質の質量","溶液の質量")+" × 100 で求めます。"],[34,"溶液210 gのうち、溶質は110 gです。よって "+FR("110","210")+" × 100 ≒ "+KW("52 %")+" です。"],[42,"水100 gだけを分母にしてはいけません。溶液の質量には、"+KW("溶質の質量もふくまれます")+"。"]],
 svg:function(){
  var o=SPD,i,R=lcg(5);
  o+=cardR(20,44,400,286,.3)+tt(220,70,"60℃ の KNO₃ 飽和水溶液",.5,16,"hv");
  o+=G(1,GW.beaker(220,208,170,112,{lv:.8,liq:"#CFE6F4"}));
  for(i=0;i<36;i++){o+=bncG(139,124,301,205,3.4,2+i*.1,14+(i*7)%11,13+(i*5)%12,139+R()*160,124+R()*75,'<circle r="3.4" style="fill:#E8782A;stroke:var(--ink);stroke-width:.7"/>');}
  o+=tt(124,243,"水の質量",10.4,14,"nm","end")+spBar(134,228,100,22,"#BFE0F0","100 g",10.4);
  o+=tt(124,273,"溶質の質量",13,14,"nm","end")+spBar(134,258,110,22,"#F2B66B","110 g",13);
  o+=tt(124,303,"溶液の質量",17,14,"nm","end")+spBar(134,288,100,22,"#BFE0F0","100 g",17)+spBar(234,288,110,22,"#F2B66B","110 g",17.2)+tt(352,304,"= 210 g",18,15,"hv","start");
  o+=cardR(436,44,344,286,.3)+tt(608,74,"質量パーセント濃度",22,16,"hv");
  o+=EQ(456,126,22.4,15,"var(--ink)",["濃度[%] =",["溶質の質量","溶液の質量"],"× 100"]);
  o+=EQ(456,204,34,20,"var(--ink)",["=",["110","210"]])+tt(540,210,"× 100 ≒ 52 %",34.4,20,"hv","start");
  o+=G(42,'<rect x="456" y="262" width="304" height="40" rx="10" style="fill:var(--surface);stroke:#C8203F;stroke-width:2"/><text x="608" y="287" text-anchor="middle" class="hv" style="font-size:14px;fill:#C8203F">× 分母を水の質量 100 g だけにしない</text>');
  o+=tg("補足",20);
  return o;}},
/* 4 冷却による析出量 */
{d:108,caps:[[0,"溶解度の値を使うと、冷やしたときに出てくる結晶の量を計算できます。例は硝酸カリウムです。"],[8,"溶解度は、60℃で110、20℃で32です。どちらも、水100 gに溶ける質量です。"],[17,"60℃の飽和水溶液420 gを、20℃まで冷やします。まず、60℃の水溶液に、溶質がどれだけ溶けているかを求めます。"],[28,"60℃の溶解度は、水100 gに溶質110 gです。このとき、溶液は 100 + 110 = 210 g です。これが"+KW("基準")+"です。"],[39,"飽和水溶液どうしを比べるので、"+KW("溶液にしめる溶質の割合は同じ")+"になります。"],[49,"基準では、溶液210 gに溶質110 gが溶けています。現状の溶液は420 gです。ここに溶けている溶質を x g とします。"],[60,"溶質の割合を比べると、 "+FR("110","210")+" = "+FR("x","420")+" という式になります。"],[68,"これを解くと、x = "+KW("220 g")+" です。水は 420 − 220 = 200 g です。"],[77,"次に、20℃まで冷やします。20℃の溶解度は、水100 gに溶質32 gです。これが新しい基準です。"],[86,"ここまでは、溶液にしめる溶質の割合で比べました。飽和どうしなので、"+KW("水に溶ける量")+"で比べることもできます。20℃では、こちらを使います。"],[94,"溶ける量を y g とすると、 "+FR("32","100")+" = "+FR("y","200")+" より、y = 64 g です。"+KW("水の量が2倍なので、溶ける量も2倍")+"です。"],[103,"溶けきれない分が結晶です。220 − 64 = "+KW("156 g")+" です。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,360,98,1)+tt(200,72,"硝酸カリウム KNO₃ の溶解度  [g/水100 g]",1.4,15,"hv");
  o+=G(8,'<line x1="40" y1="82" x2="360" y2="82" style="stroke:var(--line);stroke-width:1.4"/><line x1="200" y1="82" x2="200" y2="134" style="stroke:var(--line);stroke-width:1.4"/>');
  o+=tt(120,104,"60℃",8.2,17,"nm")+tt(280,104,"20℃",8.4,17,"nm")+tt(120,130,"110",8.6,22,"hv")+tt(280,130,"32",8.8,22,"hv");
  o+=ko(77,G(28,'<rect x="80" y="88" width="80" height="48" rx="9" style="fill:none;stroke:#E8651A;stroke-width:3"/>'));
  o+=G(77,'<rect x="240" y="88" width="80" height="48" rx="9" style="fill:none;stroke:#E8651A;stroke-width:3"/>');
  o+=G(17,spBk(110,318,110,126,{lv:.78,liq:"#F8D9AE"}))+tt(110,158,"60℃",17.2,18,"hv")+tt(110,177,"飽和水溶液 420 g",17.4,15,"cl");
  o+=G(77,'<path d="M178 250 L230 250 M222 242 L230 250 L222 258" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/>')+tt(204,236,"冷やす",77.4,15,"cl");
  var c2="";for(i=0;i<10;i++)c2+=G(99+i*.15,spXtal(266+(i*17)%80,308-((i*7)%3)*5,i+1));
  o+=G(77.6,spBk(300,318,110,126,{lv:.78,liq:"#FBEBD3"}))+c2+tt(300,158,"20℃",78,18,"hv")+tt(300,177,"結晶が出る",99.4,15,"cl");
  o+=cardR(400,44,380,286,1);
  /* A: 60℃ 溶質の割合で比べる */
  var A=ko(28,tt(590,66,"60℃ の飽和水溶液 420 g に溶けている量は?",17.2,15,"hv"))+tt(590,66,"60℃ の溶解度が基準",28.2,15,"hv");
  A+=tt(472,95,"基準 210 g",28.6,13,"cl","end")+spBar(478,80,60,20,"#BFE0F0","水 100",28.8)+spBar(538,80,66,20,"#F2B66B","溶質 110",29);
  A+=tt(472,121,"現状 420 g",49.4,13,"cl","end")+ko(67.8,spBar(478,106,252,20,"#EEF2F4","溶液 420 g",49.6));
  A+=spBar(478,106,120,20,"#BFE0F0","水 200",68)+spBar(598,106,132,20,"#F2B66B","溶質 220",68.2);
  A+=spChip(430,152,196,"溶質の割合で比べる",39,"#E8651A");
  A+=tt(430,180,"飽和どうし → 溶質の割合は同じ",40,14,"hv","start");
  A+=EQ(430,214,60,17,"var(--ink)",["溶質の割合",["110","210"],"=",["x","420"]]);
  A+=tt(430,262,"x = 220 g",68.4,19,"hv","start")+tt(560,262,"水 = 420 − 220 = 200 g",69.6,15,"nm","start");
  o+=ko(76.4,A);
  /* B: 20℃ 水に溶ける量で比べる */
  var B=tt(590,66,"60℃: 溶質 220 g ・ 水 200 g",77.6,15,"nm");
  B+=tt(590,98,"20℃ の溶解度が基準",78.2,15,"hv");
  B+=tt(472,125,"基準",78.6,13,"cl","end")+spBar(478,110,60,20,"#BFE0F0","水 100",78.8)+spBar(538,110,19,20,"#F2B66B","",79)+tt(566,125,"溶質 32",79.4,13,"cl","start");
  B+=spChip(430,176,184,"水に溶ける量で比べる",86,"#1F6FD0");
  B+=tt(430,204,"飽和どうし → 水の量の比 = 溶ける量の比",87,14,"hv","start");
  B+=EQ(430,240,94,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","200"]]);
  B+=tt(430,278,"y = 64 g",98,19,"hv","start")+tt(530,278,"水の量が2倍 → 溶ける量も2倍",98.6,14,"cl","start");
  B+=tt(590,314,"結晶 = 220 − 64 = 156 g",103.6,20,"hv");
  o+=B;
  o+=tg("補足",12);
  return o;}},
/* 5 蒸発(続き): 60℃で水が50 g蒸発したとして、そのあと冷却 */
{d:98,caps:[[0,"さっきの問題の続きです。60℃の飽和水溶液420 gには、水が200 g、溶質が220 g入っています。"],[10,"ここから、水が50 g蒸発したとします。"],[19,"水が減ると、溶けていられなくなった溶質が、結晶になって出てきます。この量を求めます。"],[28,"60℃の飽和水溶液どうしを比べます。基準は、水100 gに溶質110 gです。"+KW("水に溶ける量")+"で比べます。"],[38,"水が50 g減ったので、溶けていられなくなる量を x g とします。 "+FR("110","100")+" = "+FR("x","50")+" です。"],[47,"これを解くと、x = "+KW("55 g")+" です。この55 gが、結晶になります。"],[55,"蒸発後の溶液は、水が 200 − 50 = 150 g、溶質が 220 − 55 = 165 g です。"],[63,"次に、この溶液を20℃に冷やします。20℃の基準は、水100 gに溶質32 gです。現状の水は150 gです。"],[72,"水に溶ける量で比べます。 "+FR("32","100")+" = "+FR("y","150")+" より、20℃で溶けていられるのは y = "+KW("48 g")+" です。"],[82,"溶質165 gのうち、48 gが溶けているので、冷却で出る結晶は 165 − 48 = "+KW("117 g")+" です。"],[90,"結晶は、蒸発で55 g、冷却で117 gです。合計は 55 + 117 = "+KW("172 g")+" です。"]],
 svg:function(){
  var o=SPD,i,BX=180,BY=318,BW=140,BH=150;
  o+=cardR(20,44,320,286,1)+ko(63,tt(180,72,"60℃ 飽和水溶液 420 g",1,15,"hv"))+tt(180,72,"20℃ に冷やす",63.4,15,"hv");
  o+=ko(63,tt(180,92,"(水 200 g ・ 溶質 220 g)",1.4,13,"cl"));
  /* ビーカー: 液は10〜18秒で 水50 g 分だけ減る(4分の1) */
  var liq=lvl(spBkL(BX,BY,BW,BH,.78,"#F8D9AE"),10,8,1,.75);
  var cold=G(63,spBkL(BX,BY,BW,BH,.78*.75,"#FBEBD3"));
  o+=G(.5,spBk(BX,BY,BW,BH,{lv:1,liqRaw:ko(63,liq)+cold}));
  var v="";for(i=0;i<6;i++)v+=mvd(BX-48+i*19,BY-BH*.78-4,(i%2?6:-6),-52,2.6,10+i*.8,3.2,"#C9D8E0");
  o+=ko(19,v)+ko(19,tt(BX+BW/2+16,BY-BH*.78-26,"水が蒸発",10.4,14,"cl","start"));
  for(i=0;i<6;i++)o+=G(20+i*.5,spXtal(BX-44+(i*19)%88,BY-9-((i*5)%3)*5,i+1));
  for(i=0;i<12;i++)o+=G(75+i*.8,spXtal(BX-50+(i*23)%100,BY-12-((i*7)%4)*5,i+9));
  o+=G(23,tt(BX+BW/2+14,BY-24,"結晶",23.4,15,"cl","start"));
  o+=cardR(360,44,420,286,1);
  /* 蒸発のとき(10〜54秒) */
  var A=tt(570,68,"① 60℃ のまま 水 50 g が蒸発",10.4,15,"hv");
  A+=tt(472,98,"基準",28.4,13,"cl","end")+spBar(478,83,60,20,"#BFE0F0","水 100",28.6)+spBar(538,83,66,20,"#F2B66B","溶質 110",28.8);
  A+=spChip(396,138,220,"水に溶ける量で比べる",34,"#1F6FD0");
  A+=EQ(396,184,38,17,"var(--ink)",["溶ける量",["110","100"],"=",["x","50"]]);
  A+=tt(396,226,"x = 55 g(結晶)",47,19,"hv","start");
  o+=ko(54.4,A);
  var Bt=tt(570,68,"蒸発後:",55,15,"hv");
  o+=Bt+tt(396,98,"水 200 − 50 = 150 g",55.4,16,"nm","start")+tt(396,124,"溶質 220 − 55 = 165 g",56.6,16,"nm","start")+tt(640,98,"結晶 55 g",57.4,16,"hv","start");
  var C=spChip(396,162,330,"② 20℃ に冷やす(基準: 水100 gに32 g)",63.6,"#1F6FD0");
  C+=EQ(396,208,72,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","150"]]);
  C+=tt(396,244,"y = 48 g",78,19,"hv","start");
  C+=tt(396,276,"結晶 = 165 − 48 = 117 g",83,17,"hv","start");
  C+=tt(396,312,"合計 = 55 + 117 = 172 g",90.6,19,"hv","start");
  o+=C;
  o+=tg("補足",11);
  return o;}},
/* 6 水和物: 問題の説明(リアルな状況) */
{d:56,caps:[[0,"次に、結晶が水和物の場合です。"],[6,"60℃の硫酸銅(Ⅱ)の飽和水溶液が、280 gあります。青い水溶液です。"],[16,"この水溶液の入ったビーカーを、氷水に入れて、20℃まで冷やします。"],[28,"すると、溶けきれなくなった青い結晶が出てきます。この結晶は、CuSO<sub>4</sub>・5H<sub>2</sub>O という水和物です。"],[39,"問題です。析出する CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶は、何gでしょうか。"],[47,"溶解度は、無水物 CuSO<sub>4</sub> で、60℃が40、20℃が20です。式量は、CuSO<sub>4</sub> が160、H<sub>2</sub>O が18です。"]],
 svg:function(){
  var o=SPD,i,BL="#5FA9E6",CX=220,B0=262,BH=140,BW=132;
  o+=cardR(20,44,400,286,1)+tt(220,70,"硫酸銅(Ⅱ)の飽和水溶液を冷やす",1,15,"hv");
  var beaker=spBk(CX,B0,BW,BH,{lv:.8,liq:BL,grad:["100","200","300"]});
  o+='<g class="trv" style="--d:17s;--dur:3s;--mx:0px;--my:34px">'+G(.5,beaker)+'</g>';
  o+=G(16,'<path d="M86 220 L86 306 Q86 320 100 320 L340 320 Q354 320 354 306 L354 220 Z" style="fill:#CFE8F6;fill-opacity:.55;stroke:none"/><rect x="88" y="236" width="264" height="82" style="fill:#9CCDEB;fill-opacity:.35"/><path d="M86 220 L86 306 Q86 320 100 320 L340 320 Q354 320 354 306 L354 220" style="fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><ellipse cx="220" cy="220" rx="134" ry="5" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><rect x="94" y="226" width="5" height="78" rx="2.5" style="fill:#fff;opacity:.55"/>');
  [[112,246,-14],[150,252,10],[300,248,16],[330,254,-8],[128,282,24],[316,286,-20],[96,262,6]].forEach(function(c,k){o+=G(16.4+k*.25,'<g transform="translate('+c[0]+' '+c[1]+') rotate('+c[2]+')"><rect x="-13" y="-12" width="26" height="24" rx="5" style="fill:rgb(226,242,252);fill-opacity:.78;stroke:rgb(160,200,228);stroke-width:1.4"/><rect x="-13" y="-12" width="26" height="24" rx="5" style="fill:url(#rgSh);opacity:.6"/><path d="M-8 -6 L-2 -9" style="stroke:#fff;stroke-width:2.6;stroke-linecap:round"/></g>');});
  o+=lab(104,212,"氷水",16.6,"start",14);
  for(i=0;i<14;i++){o+=G(30+i*.5,spBlX(178+(i*17)%80,293-((i*5)%3)*6,i+1));}
  o+=G(1,'<rect x="372" y="86" width="10" height="150" rx="5" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="10" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="7" style="fill:#D8453A"/>');
  o+=G(1,lvl('<rect x="374.5" y="100" width="5" height="144" rx="2.5" style="fill:#D8453A"/>',20,10,1,.1667));
  [[100,"60"],[160,"40"],[220,"20"]].forEach(function(t){o+=G(1,'<line x1="384" y1="'+t[0]+'" x2="392" y2="'+t[0]+'" style="stroke:var(--ink);stroke-width:1.4"/>')+tt(398,t[0]+4,t[1],1,12,"cl","start");});
  o+=ko(28,tt(377,76,"60℃",6,15,"hv"))+G(28,tt(377,76,"20℃",28,15,"hv"));
  o+=cardR(436,44,344,286,1)+tt(608,72,"問題",1,18,"hv");
  o+=G(6,'<text x="456" y="112" style="font:700 15px var(--sans);fill:var(--ink)">60℃ の飽和水溶液 280 g</text>');
  o+=G(16,'<text x="456" y="142" style="font:700 15px var(--sans);fill:var(--ink)">20℃ まで冷却する</text>');
  o+=G(39,'<text x="456" y="182" style="font:700 15px var(--sans);fill:#C8203F">析出する CuSO₄・5H₂O は何 g か</text>');
  o+=G(47,'<path d="M456 200 L760 200" style="stroke:var(--line);stroke-width:1.4"/><text x="456" y="226" style="font:500 14px var(--sans);fill:var(--muted)">CuSO₄(無水物)の溶解度  [g/水100 g]</text><text x="456" y="256" style="font:700 15px var(--sans);fill:var(--ink)">60℃ : 40       20℃ : 20</text>');
  o+=G(51,'<text x="456" y="288" style="font:500 14px var(--sans);fill:var(--muted)">式量: CuSO₄ = 160    H₂O = 18</text>');
  o+=tg("補足",1);
  return o;}},
/* 7 水和物とは */
{d:32,caps:[[0,"この問題を解くために、結晶 CuSO<sub>4</sub>・5H<sub>2</sub>O の中身を確認します。"+KW("水和物")+"は、結晶の中に水が入っています。CuSO<sub>4</sub> の1組に、水5個がついています。"],[12,"式量は、CuSO<sub>4</sub> が160、5H<sub>2</sub>O が90で、合わせて250です。結晶250 gのうち、CuSO<sub>4</sub> が160 g、水が90 gです。"],[22,"だから、"+KW("結晶に含まれる水の質量")+"が分かれば、CuSO<sub>4</sub> の質量は 水 × "+FR("160","90")+"、結晶全体は 水 × "+FR("250","90")+" とすぐに求められます。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,360,286,.3)+tt(200,72,"CuSO₄・5H₂O の組成(1組)",.5,16,"hv");
  o+=G(2,'<circle cx="150" cy="146" r="28" style="fill:#B87333;stroke:var(--ink);stroke-width:2"/><text x="150" y="152" text-anchor="middle" style="font:700 16px var(--sans);fill:#fff">Cu²⁺</text><rect x="190" y="118" width="58" height="56" rx="10" style="fill:#F2D45C;stroke:var(--ink);stroke-width:2"/><text x="219" y="152" text-anchor="middle" style="font:700 15px var(--sans);fill:var(--ink)">SO₄²⁻</text>');
  o+=tt(200,206,"CuSO₄ 1組",2.4,15,"hv");
  for(i=0;i<5;i++){o+=G(6+i*.9,'<circle cx="'+(68+i*66)+'" cy="250" r="19" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><text x="'+(68+i*66)+'" y="255" text-anchor="middle" style="font:700 13px var(--sans);fill:var(--ink)">H₂O</text>');}
  o+=tt(200,296,"結晶水 5個",11,15,"hv")+tt(200,320,"CuSO₄ 1組につき H₂O 5個",11.4,13,"cl");
  o+=cardR(400,44,380,286,.3);
  o+=tt(590,76,"結晶 250 g の中身",12.4,16,"hv");
  o+=spBar(420,92,230,28,"#F2D45C","CuSO₄ 160",12.6)+spBar(650,92,106,28,"#BFE0F0","水 90",13);
  o+=tt(590,160,"CuSO₄ : 水 = 160 : 90",14,16,"nm");
  o+=EQ(440,206,22.4,18,"var(--ink)",["CuSO₄ = 水 ×",["160","90"]]);
  o+=EQ(440,262,26,18,"var(--ink)",["結晶 = 水 ×",["250","90"]]);
  o+=tg("補足",13);
  return o;}},
/* 8 水和物の析出量の計算: ビーカーの中の物質を追いかける */
{d:126,caps:[[0,"問題です。60℃の飽和水溶液280 gを、20℃に冷やします。CuSO<sub>4</sub>・5H<sub>2</sub>O は何g出るでしょうか。ビーカーの中の物質を、順に追いかけます。"],[10,"まず、60℃の飽和水溶液280 gに、溶質 CuSO<sub>4</sub> と水が、それぞれ何g入っているかを求めます。"],[17,"60℃の溶解度は、水100 gに溶質40 gです。溶液は 100 + 40 = 140 g です。これが"+KW("基準")+"です。"],[27,"飽和水溶液どうしを比べるので、溶質の割合は同じです。現状の溶液は280 gです。ここに溶けている溶質を x g とします。"],[36,"溶質の割合を比べると、 "+FR("40","140")+" = "+FR("x","280")+" となります。これを解くと、x = "+KW("80 g")+" です。"],[44,"水は 280 − 80 = "+KW("200 g")+" です。ビーカーの中には、溶質80 gと水200 gが入っています。"],[52,"次に、20℃まで冷やします。結晶 CuSO<sub>4</sub>・5H<sub>2</sub>O が出てきます。この結晶には、"+KW("CuSO<sub>4</sub> と水の両方")+"が含まれています。"],[62,"結晶に含まれる水を "+KW("y g")+" とします。結晶中の CuSO<sub>4</sub> と水の質量比は 160 : 90 です。結晶中の CuSO<sub>4</sub> は、y × "+FR("160","90")+" = "+FR("16","9")+" y g です。"],[74,"結晶が出た分だけ、溶液から CuSO<sub>4</sub> と水が減ります。溶液に残るのは、溶質が 80 − "+FR("16","9")+" y g、水が 200 − y g です。"],[86,"20℃の溶解度は、水100 gに溶質20 gです。残った溶液も飽和なので、溶質と水の比は、これと同じです。"],[95,"溶質と水の比で比べます。 "+FR("80 − 16y/9","200 − y")+" = "+FR("20","100")+" です。"],[104,"分母をはらうと、5 (80 − "+FR("16","9")+" y) = 200 − y です。これを解くと、y = "+FR("1800","71")+" ≒ 25.4 g です。"],[114,"結晶は、水 y g に対して "+FR("250","90")+" 倍なので、結晶 = y × "+FR("250","90")+" ≒ "+KW("70.4 g")+" です。"]],
 svg:function(){
  var o=SPD,i,BX=115,BY=316,BW=150,BH=170,YEL="#F2D45C",WB="#BFE0F0";
  var sq=function(x,y){return '<rect x="'+(x-5.5)+'" y="'+(y-5.5)+'" width="11" height="11" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>';};
  var blk=function(x,y){return '<rect x="'+(x-11)+'" y="'+(y-6.5)+'" width="11" height="13" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.3"/><rect x="'+x+'" y="'+(y-6.5)+'" width="11" height="13" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.3"/>';};
  o+=cardR(20,44,380,286,1);
  o+=ko(52,tt(210,72,"60℃ の飽和水溶液 280 g",1,15,"hv"))+tt(210,72,"20℃ に冷やす → 結晶が出る",52.4,15,"hv");
  /* ビーカー: 溶質(黄)が溶けた水(青)。冷やすと、溶質4個と水が結晶になって底に集まる */
  var STAY=[[80,208],[112,222],[146,206],[160,240],[62,278],[150,284]],MOVE=[[84,262,69,307],[112,268,93,307],[142,266,117,307],[100,238,141,307]];
  var inner=lvl(spBkL(BX,BY,BW,BH,.8,WB),55,4,1,.93);
  STAY.forEach(function(q){inner+=sq(q[0],q[1]);});
  MOVE.forEach(function(q,k){inner+=ko(58.6+k*.1,'<g class="trv" style="--d:'+(55+k*.3)+'s;--dur:3s;--mx:'+(q[2]-q[0])+'px;--my:'+(q[3]-q[1])+'px">'+sq(q[0],q[1])+'</g>');});
  [[74,307],[98,307],[122,307],[146,307],[86,294],[110,294],[134,294]].forEach(function(q,k){inner+=G(58.6+k*.12,blk(q[0],q[1]));});
  o+=G(.5,spBk(BX,BY,BW,BH,{lv:1,liqRaw:inner,grad:["100","200","300"]}));
  /* ビーカーのとなり: 中身の内訳 */
  var L1=G(44,'<rect x="212" y="190" width="12" height="12" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,201,"溶質 CuSO₄  80 g",44.2,15,"nm","start")+G(44.6,'<rect x="212" y="218" width="12" height="12" rx="2" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,229,"水  200 g",44.8,15,"nm","start");
  o+=ko(74,L1);
  o+=G(74.4,'<rect x="212" y="190" width="12" height="12" rx="2" style="fill:'+YEL+';stroke:var(--ink);stroke-width:1.2"/>')+EQ(232,196,74.6,14,"var(--ink)",["溶質 = 80 −",["16","9"],"y"]);
  o+=G(75,'<rect x="212" y="218" width="12" height="12" rx="2" style="fill:'+WB+';stroke:var(--ink);stroke-width:1.2"/>')+tt(232,229,"水 = 200 − y",75.2,15,"nm","start");
  o+=G(62,'<path d="M206 296 L176 304" style="stroke:var(--muted);stroke-width:1.4;fill:none"/>')+tt(212,284,"結晶 CuSO₄・5H₂O",62.2,14,"hv","start");
  o+=EQ(212,306,66,14,"var(--ink)",["CuSO₄",["16","9"],"y g  +  水 y g"]);
  /* 右: 計算 */
  o+=cardR(412,44,368,286,1);
  var P1=tt(596,68,"60℃ の飽和水溶液 280 g の中身",10.4,15,"hv");
  P1+=tt(480,100,"基準 140 g",17.2,13,"cl","end")+spBar(486,85,100,20,WB,"水 100",17.4)+spBar(586,85,40,20,YEL,"",17.6)+tt(632,100,"溶質 40",17.8,13,"cl","start");
  P1+=tt(480,126,"現状 280 g",27.2,13,"cl","end")+ko(44,spBar(486,111,280,20,"#EEF2F4","溶液 280 g",27));
  P1+=spBar(486,111,200,20,WB,"水 200",44.2)+spBar(686,111,80,20,YEL,"溶質 80",44.4);
  P1+=spChip(430,160,196,"溶質の割合で比べる",27.4,"#E8651A")+tt(430,184,"飽和どうし → 溶質の割合は同じ",28,14,"hv","start");
  P1+=EQ(430,222,36,17,"var(--ink)",["溶質の割合",["40","140"],"=",["x","280"]]);
  P1+=tt(430,274,"x = 80 g",40,19,"hv","start")+tt(560,274,"水 = 280 − 80 = 200 g",45,15,"nm","start");
  o+=ko(51.6,P1);
  var P2=tt(596,68,"結晶 CuSO₄・5H₂O の中身",52.4,15,"hv");
  P2+=spBar(470,80,144,22,YEL,"CuSO₄ 160",53)+spBar(614,80,81,22,WB,"水 90",53.4)+tt(596,124,"質量比  CuSO₄ : 水 = 160 : 90",56,13,"cl");
  P2+=spChip(430,152,190,"結晶中の水を y g とする",62.4,"#C8203F");
  P2+=EQ(430,196,66,17,"var(--ink)",["CuSO₄ = y ×",["160","90"],"=",["16","9"],"y g"]);
  P2+=tt(430,244,"溶液に残る量",74.4,14,"hv","start")+EQ(430,272,76,17,"var(--ink)",["溶質 = 80 −",["16","9"],"y"])+tt(430,312,"水 = 200 − y",78,17,"nm","start");
  o+=ko(85.6,P2);
  var P3=tt(596,68,"20℃ の基準: 水 100 g に 溶質 20 g",86.4,15,"hv");
  P3+=spBar(470,80,100,20,WB,"水 100",87)+spBar(570,80,20,20,YEL,"",87.2)+tt(598,95,"溶質 20",87.4,13,"cl","start");
  P3+=spChip(430,128,180,"溶質と水の比で比べる",90,"#1F6FD0");
  P3+=EQ(430,172,95,17,"var(--ink)",[["80 − 16y/9","200 − y"],"=",["20","100"]]);
  P3+=EQ(430,218,104,17,"var(--ink)",["5 (80 −",["16","9"],"y) = 200 − y"]);
  P3+=EQ(430,262,108,17,"var(--ink)",["y =",["1800","71"],"≒ 25.4 g"]);
  P3+=EQ(430,306,114,17,"#C8203F",["結晶 = y ×",["250","90"],"≒ 70.4 g"]);
  o+=P3;
  o+=tg("補足",20);
  return o;}}

];
addHd2(SOLS,1,[[0,999,"溶解度とは"]]);
addHd2(SOLS,2,[[0,999,"溶解度曲線"]]);
addHd2(SOLS,3,[[0,999,"飽和水溶液の濃さ"]]);
addHd2(SOLS,4,[[0,999,"析出量:冷却"]]);
addHd2(SOLS,5,[[0,999,"析出量:蒸発"]]);
addHd2(SOLS,6,[[0,999,"析出量:水和物(問題)"]]);
addHd2(SOLS,7,[[0,999,"水和物とは"]]);
addHd2(SOLS,8,[[0,999,"析出量:水和物"]]);
/* ========== 第2回 入試レベル 挑戦問題 ========== */
var CHAL=CHAL||{};
CHAL[2]=[
{t:"挑戦1 溶解度と結晶の析出量(冷却と水の蒸発)",
 q:"硝酸カリウム KNO<sub>3</sub> の溶解度(水100 g に溶ける最大の質量)は、60℃で 110 g、20℃で 32 g である。次の問いに答えよ。",
 sub:["60℃の硝酸カリウムの飽和水溶液 420 g を 20℃まで冷却すると、何 g の結晶が析出するか。","60℃の硝酸カリウムの飽和水溶液 420 g から、温度を 60℃に保ったまま水 50 g を蒸発させると、何 g の結晶が析出するか。","60℃の硝酸カリウムの飽和水溶液 420 g から水 100 g を蒸発させ、そのあと 20℃まで冷却すると、全部で何 g の結晶が析出するか。"],
 hints:["60℃の飽和水溶液は、水 100 g に KNO<sub>3</sub> 110 g が溶けていて、溶液は 210 g である。420 g はその2倍である。","(2) 温度が同じなら、水 100 g に溶ける量は変わらない。減った水 50 g に溶けていた分が結晶になる。","(3) 先に水の量を書き出す。蒸発のあと、水は何 g 、溶けている KNO<sub>3</sub> は何 g 残っているか。そのあとで20℃の溶解度と比べる。"],
 ans:"(1) 156 g　(2) 55 g　(3) 188 g",
 sol:["<b>(1)</b> 60℃の飽和水溶液 210 g(水 100 g + KNO<sub>3</sub> 110 g)を 20℃にすると、水 100 g には 32 g しか溶けないので、110 − 32 = 78 g が結晶になる。","比は、溶液 210 g : 結晶 78 g = 420 g : <i>x</i> なので、<i>x</i> = 420 × "+FR("78","210")+" = <b>156 g</b>","<b>(2)</b> 60℃では、水 100 g に 110 g 溶ける。水 50 g に溶けていた分は、110 × "+FR("50","100")+" = <b>55 g</b>","<b>(3)</b> 60℃の飽和水溶液 420 g は、水 200 g と KNO<sub>3</sub> 220 g である。","水 100 g を蒸発させると、水は 100 g、KNO<sub>3</sub> は 220 g のまま残る。","20℃では、水 100 g に 32 g しか溶けないので、結晶は 220 − 32 = <b>188 g</b>"]},
{t:"挑戦2 水和物の結晶の析出(硫酸銅(Ⅱ)五水和物)",
 q:"硫酸銅(Ⅱ) CuSO<sub>4</sub>(無水物)の溶解度は、60℃で 40 g、20℃で 20 g(水100 g あたりの無水物の質量)である。結晶は硫酸銅(Ⅱ)五水和物 CuSO<sub>4</sub>・5H<sub>2</sub>O として析出する。式量は CuSO<sub>4</sub> = 160、H<sub>2</sub>O = 18 とする。",
 sub:["60℃の硫酸銅(Ⅱ)の飽和水溶液 560 g を 20℃まで冷却すると、CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶は何 g 析出するか。有効数字2桁で答えよ。","CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶 50 g を水に溶かして、60℃の飽和水溶液をつくりたい。加える水は何 g か。"],
 hints:["CuSO<sub>4</sub>・5H<sub>2</sub>O = 250。結晶 1 g 中に、CuSO<sub>4</sub> が "+FR("160","250")+" g、水が "+FR("90","250")+" g 含まれる。","(1) 析出した結晶を <i>x</i> g とおく。結晶に含まれる CuSO<sub>4</sub> と水の分だけ、溶液の中の溶質と水が減る。","(1) 冷却後の溶液は飽和なので、「溶質 : 水 = 20 : 100」になる。"],
 ans:"(1) 1.4 × 10<sup>2</sup> g　(2) 62 g",
 sol:["<b>(1)</b> 60℃の飽和水溶液 560 g は、水 400 g と CuSO<sub>4</sub> 160 g である。","析出した CuSO<sub>4</sub>・5H<sub>2</sub>O を <i>x</i> g とすると、その中の CuSO<sub>4</sub> は "+FR("160","250")+" <i>x</i> g、水は "+FR("90","250")+" <i>x</i> g。","冷却後の溶液は、CuSO<sub>4</sub> が 160 − 0.64<i>x</i>、水が 400 − 0.36<i>x</i> で、20℃の飽和水溶液である。","溶質 : 水 = 20 : 100 より、"+FR("160 − 0.64<i>x</i>","400 − 0.36<i>x</i>")+" = "+FR("20","100"),"5(160 − 0.64<i>x</i>) = 400 − 0.36<i>x</i>　→　800 − 3.2<i>x</i> = 400 − 0.36<i>x</i>　→　400 = 2.84<i>x</i>","<i>x</i> = 140.8 ≒ <b>1.4 × 10<sup>2</sup> g</b>","<b>(2)</b> 結晶 50 g 中に、CuSO<sub>4</sub> は 50 × "+FR("160","250")+" = 32 g、水は 50 × "+FR("90","250")+" = 18 g 含まれる。","加える水を <i>y</i> g とすると、60℃の飽和水溶液は 溶質 : 水 = 40 : 100 なので、"+FR("32","18 + <i>y</i>")+" = "+FR("40","100"),"18 + <i>y</i> = 80　→　<i>y</i> = <b>62 g</b>"]}
];

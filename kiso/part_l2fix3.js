/* ===== 第2回 補足: 溶解度と結晶の析出量(補足は溶解度だけ) と 挑戦問題 ===== */
function spXtal(x,y,k,s){s=s||1;var r=(k*47)%60-30;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><polygon points="-5,2 -2,-5 5,-3 6,3 0,5" style="fill:#fff;stroke:#7B8A92;stroke-width:1.2;stroke-linejoin:round"/><line x1="-2" y1="-4" x2="0" y2="3" style="stroke:#C8D3D8;stroke-width:.9"/></g>';}
function spBar(x,y,w,h,fill,txt,d,dash){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="fill:'+fill+';stroke:var(--ink);stroke-width:1.6'+(dash?';stroke-dasharray:4 3':'')+'"/>')+(txt?tt(x+w/2,y+h/2+5,txt,d+.2,14,"nm"):'');}
function spPt(x,y,d,col){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="5.5" style="fill:'+col+';stroke:var(--ink);stroke-width:1.5"/>');}
var KW=function(t){return '<b class="ckw">'+t+'</b>';};
function EQ(x,cy,t,sz,col,parts){var o="";parts.forEach(function(q){if(typeof q==="string"){o+=tc12(x,cy+sz*.35,q,t,sz,col,"start");x+=wl12(q,sz)+5;}else{var W=Math.max(wl12(q[0],sz),wl12(q[1],sz))+8;o+=fr12(x+W/2,cy,q[0],q[1],t,sz,col);x+=W+5;}});return o;}
var HAT='<defs><pattern id="spHt" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><line x1="0" y1="0" x2="0" y2="6" style="stroke:#C8203F;stroke-width:1.8;opacity:.75"/></pattern></defs>';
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
{d:56,caps:[[0,"溶解度の値を使うと、冷やしたときに出てくる結晶の量を計算できます。例は硝酸カリウムです。溶解度は、60℃で110、20℃で32です。"],[12,"60℃の飽和水溶液420 gを、20℃まで冷やします。まず、溶けている溶質の量を求めます。60℃の基準は、水100 gに溶質110 gで、溶液は210 gです。"],[22,"溶質の割合は、基準でも現状でも同じです。 "+FR("110","210")+" = "+FR("x","420")+" より、x = "+KW("220 g")+" です。水は 420 − 220 = 200 g です。"],[34,"次に、20℃の溶解度を"+KW("基準")+"にします。基準は、水100 gに溶質32 gです。現状の水は200 gで、基準の2倍です。"+KW("水の量が2倍なので、溶ける量も2倍")+"の64 gです。"],[46,"溶けきれない分が結晶です。220 − 64 = "+KW("156 g")+" です。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,360,98,.3)+tt(200,72,"硝酸カリウム KNO₃ の溶解度  [g/水100 g]",.3,15,"hv");
  o+=G(.3,'<line x1="40" y1="82" x2="360" y2="82" style="stroke:var(--line);stroke-width:1.4"/><line x1="200" y1="82" x2="200" y2="130" style="stroke:var(--line);stroke-width:1.4"/>');
  o+=tt(120,104,"60℃",.3,17,"nm")+tt(280,104,"20℃",.3,17,"nm")+tt(120,130,"110",.3,22,"hv")+tt(280,130,"32",.3,22,"hv");
  o+=G(.3,GW.beaker(110,318,110,126,{lv:.78,liq:"#F8D9AE"}));
  o+=tt(110,162,"60℃",.3,18,"hv")+tt(110,182,"飽和水溶液 420 g",.3,15,"cl");
  o+=G(34,'<path d="M178 250 L230 250 M222 242 L230 250 L222 258" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/>')+tt(204,236,"冷やす",34.4,15,"cl");
  var c2=GW.beaker(300,318,110,126,{lv:.78,liq:"#FBEBD3"});for(i=0;i<10;i++)c2+=G(35+i*.15,spXtal(256+(i*17)%88,310-((i*7)%3)*5,i+1));
  o+=G(34.6,c2)+tt(300,162,"20℃",35,18,"hv")+tt(300,182,"結晶が出る",35.2,15,"cl");
  o+=cardR(400,44,380,286,.3);
  o+=tt(590,70,"60℃ の溶解度を基準にする",12.4,15,"hv");
  o+=tt(476,101,"基準",12.6,13,"cl","end")+spBar(482,86,60,20,"#BFE0F0","水 100",12.8)+spBar(542,86,66,20,"#F2B66B","溶質 110",13);
  o+=tt(476,127,"現状 420 g",14,13,"cl","end")+spBar(482,112,120,20,"#BFE0F0","水 200",24)+spBar(602,112,132,20,"#F2B66B","溶質 220",23);
  o+=EQ(430,162,22.4,17,"var(--ink)",["溶質の割合",["110","210"],"=",["x","420"],"→  x = 220 g"]);
  o+=tt(560,206,"水 = 420 − 220 = 200 g",26,15,"nm");
  o+=G(34,'<path d="M424 217 L756 217" style="stroke:var(--line);stroke-width:1.4"/>')+tt(590,235,"20℃ の溶解度を基準にする",34.4,15,"hv");
  o+=EQ(430,266,38,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","200"],"→  y = 64 g"]);
  o+=tt(590,304,"水の量が2倍 → 溶ける量も2倍",40,14,"cl");
  o+=tt(590,327,"結晶 = 220 − 64 = 156 g",46,18,"hv");
  o+=tg("補足",12);
  return o;}},
/* 5 蒸発(続き): 60℃で水が減り、そのあと冷却 */
{d:70,caps:[[0,"さっきの問題の続きです。60℃の飽和水溶液420 gは、水200 g、溶質220 gでした。ここから水を蒸発させて、そのあとで冷却します。"],[12,"まず、60℃のまま水が50 g蒸発します。60℃の基準は、水100 gに溶質110 gです。溶けていられる量の割合は同じなので、 "+FR("110","100")+" = "+FR("x","50")+" より、x = "+KW("55 g")+" が結晶になります。"],[28,"蒸発後の溶液は、水が 200 − 50 = 150 g、溶質が 220 − 55 = 165 g です。"],[38,"これを20℃に冷やします。20℃の基準は、水100 gに溶質32 gです。現状の水150 gは、基準の1.5倍です。 "+FR("32","100")+" = "+FR("y","150")+" より、溶けていられるのは y = "+KW("48 g")+" です。"],[54,"溶質165 gのうち、48 gが溶けているので、冷却で出る結晶は 165 − 48 = "+KW("117 g")+" です。"],[62,"結晶は、蒸発で55 g、冷却で117 gで、合計 "+KW("172 g")+" です。"]],
 svg:function(){
  var o=SPD,i;
  o+=cardR(20,44,320,286,.3)+tt(180,72,"60℃ 飽和水溶液 420 g",.3,15,"hv");
  o+=ko(36,tt(180,92,"(水 200 g・溶質 220 g)",.3,13,"cl"))+G(37,tt(180,92,"20℃ に冷やす",37,14,"hv"));
  o+=G(.3,lvl('<rect x="107" y="179" width="146" height="137" style="fill:#F8D9AE;opacity:.9"/>',12,16,1,.8));
  o+=G(.3,GW.beaker(180,318,150,170,{}));
  o+=G(37,'<rect x="107" y="195" width="146" height="121" style="fill:#FDF1DF;opacity:.7"/>');
  var v="";for(i=0;i<7;i++)v+=mvd(124+i*18,178,(i%2?6:-6),-70,2.4,13+i*.8,3.2,"#C9D8E0");
  o+=ko(30,v);
  for(i=0;i<8;i++)o+=G(18+i*1.2,spXtal(128+(i*23)%104,312-((i*5)%3)*6,i+1));
  for(i=0;i<12;i++)o+=G(40+i*1.1,spXtal(122+(i*19)%112,306-((i*7)%4)*6,i+9));
  o+=lab(266,150,"水が蒸発",14,"start",14)+lab(266,302,"結晶",18,"start",14)+ldr(262,300,216,308,18.2);
  o+=cardR(360,44,420,286,.3);
  o+=tt(570,72,"① 60℃ のまま 水 50 g が蒸発",12.4,15,"hv");
  o+=EQ(396,106,14,17,"var(--ink)",["溶質/水",["110","100"],"=",["x","50"],"→  x = 55 g(結晶)"]);
  o+=tt(570,146,"蒸発後: 水 200 − 50 = 150 g  溶質 220 − 55 = 165 g",28,14,"nm");
  o+=G(37,'<path d="M380 162 L760 162" style="stroke:var(--line);stroke-width:1.4"/>')+tt(570,184,"② 20℃ に冷やす(基準: 水 100 g に 32 g)",38.4,15,"hv");
  o+=EQ(396,222,40,17,"var(--ink)",["溶ける量",["32","100"],"=",["y","150"],"→  y = 48 g"]);
  o+=tt(570,262,"結晶 = 165 − 48 = 117 g",54,16,"hv");
  o+=tt(570,300,"合計 = 55 + 117 = 172 g",62,18,"hv");
  o+=tg("補足",11);
  return o;}},
/* 6 水和物: 問題の説明(リアルな状況) */
{d:46,caps:[[0,KW("まず問題に取り組んでみましょう")+"。"],[5,"60℃の硫酸銅(Ⅱ)の飽和水溶液が、280 gあります。青い水溶液です。"],[14,"この水溶液を、氷水で20℃まで冷やします。"],[24,"溶解度が小さくなるので、溶けきれなくなった青い結晶が出てきます。この結晶は、CuSO<sub>4</sub>・5H<sub>2</sub>O です。"],[34,"問題です。析出する CuSO<sub>4</sub>・5H<sub>2</sub>O の結晶は、何gでしょうか。CuSO<sub>4</sub>(無水物)の溶解度は、60℃で40、20℃で20です。"]],
 svg:function(){
  var o=SPD,i,BL="#6FB1EA";
  o+=cardR(20,44,400,286,.3)+tt(220,70,"硫酸銅(Ⅱ)の飽和水溶液を冷やす",.3,15,"hv");
  /* 氷水の浴(14秒以降) */
  o+=G(14,'<path d="M92 214 L92 292 Q92 304 104 304 L336 304 Q348 304 348 292 L348 214 Z" style="fill:#D6EAF6;fill-opacity:.55;stroke:none"/>');
  /* ホットプレート(0〜14秒) */
  o+=ko(14,G(.3,'<rect x="96" y="296" width="248" height="26" rx="6" style="fill:#6C7378;stroke:var(--ink);stroke-width:2"/><rect x="104" y="282" width="232" height="16" rx="6" style="fill:#B8BEC2;stroke:var(--ink);stroke-width:2"/><ellipse cx="220" cy="282" rx="104" ry="5" style="fill:#D9DDE0;stroke:var(--ink);stroke-width:1.4"/><circle cx="318" cy="310" r="6" style="fill:#E8782A;stroke:var(--ink);stroke-width:1.4"/><circle cx="296" cy="310" r="5" style="fill:#2E3236;stroke:var(--ink);stroke-width:1.2"/>'));
  /* ビーカー+青い水溶液 */
  o+=G(.3,GW.beaker(220,282,120,130,{lv:.8,liq:BL}));
  o+=G(14.2,'<path d="M92 214 L92 292 Q92 304 104 304 L336 304 Q348 304 348 292 L348 214" style="fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/><path d="M92 214 L348 214" style="stroke:#9CC4E0;stroke-width:3"/><rect x="100" y="222" width="5" height="64" rx="2.5" style="fill:#fff;opacity:.6"/>');
  [[120,262],[160,284],[300,266],[330,284],[132,236],[312,238]].forEach(function(c,k){o+=G(14.5+k*.3,'<g transform="translate('+c[0]+' '+c[1]+') rotate('+(k*17)+')"><rect x="-12" y="-12" width="24" height="24" rx="5" style="fill:#EAF6FD;fill-opacity:.85;stroke:#8FB8D8;stroke-width:1.6"/><path d="M-7 -6 L-2 -9" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/></g>');});
  /* 湯気(加熱中) */
  var st="";for(i=0;i<5;i++)st+=mvd(184+i*18,160,(i%2?5:-5),-40,2.4,1+i*.7,3,"#D5DEE4");
  o+=ko(14,st);
  /* 結晶(青)が出る */
  for(i=0;i<14;i++){var cx=178+(i*17)%84,cy=276-((i*5)%3)*6;o+=G(26+i*.6,'<g transform="translate('+cx+' '+cy+') rotate('+((i*47)%70-35)+')"><polygon points="-6,2 -2,-6 6,-3 7,3 0,6" style="fill:#3F86D6;stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round"/><line x1="-2" y1="-5" x2="1" y2="3" style="stroke:#BBD8F4;stroke-width:1.2"/></g>');}
  /* 温度計 */
  o+=G(.3,'<rect x="372" y="86" width="10" height="150" rx="5" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="10" style="fill:#F2F6F8;stroke:var(--ink);stroke-width:1.8"/><circle cx="377" cy="244" r="7" style="fill:#D8453A"/>');
  o+=G(.3,lvl('<rect x="374.5" y="108" width="5" height="136" rx="2.5" style="fill:#D8453A"/>',16,10,1,.5));
  [[110,"60"],[170,"40"],[230,"20"]].forEach(function(t){o+=G(.3,'<line x1="384" y1="'+(t[0]-14)+'" x2="392" y2="'+(t[0]-14)+'" style="stroke:var(--ink);stroke-width:1.4"/>')+tt(398,t[0]-9,t[1],.3,12,"cl","start");});
  o+=ko(16,tt(377,78,"60℃",.5,15,"hv"))+G(26,tt(377,78,"20℃",26,15,"hv"));
  o+=ko(14,lab(130,112,"ホットプレート",.5,"middle",13))+G(14.4,lab(220,326,"氷水",14.6,"middle",14));
  o+=cardR(436,44,344,286,.3)+tt(608,72,"問題",.3,18,"hv");
  o+=G(5,'<text x="456" y="112" style="font:700 15px var(--sans);fill:var(--ink)">60℃ の飽和水溶液 280 g</text>');
  o+=G(14,'<text x="456" y="142" style="font:700 15px var(--sans);fill:var(--ink)">20℃ まで冷却する</text>');
  o+=G(34,'<text x="456" y="182" style="font:700 15px var(--sans);fill:#C8203F">析出する CuSO₄・5H₂O は何 g か</text>');
  o+=G(34.6,'<path d="M456 200 L760 200" style="stroke:var(--line);stroke-width:1.4"/><text x="456" y="226" style="font:500 14px var(--sans);fill:var(--muted)">CuSO₄(無水物)の溶解度  [g/水100 g]</text><text x="456" y="256" style="font:700 15px var(--sans);fill:var(--ink)">60℃: 40      20℃: 20</text>');
  o+=G(35,'<text x="456" y="288" style="font:500 14px var(--sans);fill:var(--muted)">式量: CuSO₄ = 160   H₂O = 18</text>');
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
/* 8 水和物の析出量の計算 */
{d:94,caps:[[0,"60℃の硫酸銅(Ⅱ)の飽和水溶液280 gを、20℃に冷やします。結晶 CuSO<sub>4</sub>・5H<sub>2</sub>O が何g出るかを求めます。溶解度は、60℃で40、20℃で20です。"],[10,"初めに溶けていた溶質を "+KW("x g")+" とします。60℃の溶解度が基準で、水100 gに溶質40 gです。水は x × "+FR("100","40")+" = 2.5x g とわかります。"],[24,"次に、結晶に含まれる水を "+KW("y g")+" とします。結晶中の CuSO<sub>4</sub> と水は 160 : 90 なので、含まれる CuSO<sub>4</sub> は y × "+FR("160","90")+" = "+FR("16","9")+" y g です。"],[36,"初めの溶液は280 gなので、x + 2.5x = 280 より x = 80 g です。水は200 gです。"],[46,"冷やしたあとの溶液を見ます。溶質は x − "+FR("16","9")+" y g、水は 2.5x − y g です。"],[56,"この溶液も飽和です。20℃の溶解度が基準で、水100 gに溶質20 gなので、"+KW("溶質と水の比が基準と等しく")+" "+FR("溶質","水")+" = "+FR("20","100")+" です。"],[68,"x = 80 を代入すると、5 (80 − "+FR("16","9")+" y) = 200 − y です。"],[78,"これを解いて、y = "+FR("1800","71")+" ≒ 25.4 g です。"],[86,"結晶全体は、水 y の "+FR("250","90")+" 倍なので、結晶 ≒ "+KW("70.4 g")+" です。"]],
 svg:function(){
  var o=SPD+HAT,x0=76;
  o+=cardR(20,44,380,286,.3)+tt(210,70,"60℃ 飽和水溶液 280 g を 20℃ に冷やす",.5,15,"hv");
  o+=G(1,'<path d="M'+x0+' 92 L'+x0+' 98 L'+(x0+280)+' 98 L'+(x0+280)+' 92" style="stroke:var(--ink);stroke-width:1.6;fill:none"/>')+tt(x0+140,88,"280 g",1.2,13,"cl");
  o+=tt(68,125,"60℃",1.4,14,"nm","end")+spBar(x0,108,80,30,"#F2D45C","溶質 x",2)+spBar(x0+80,108,200,30,"#BFE0F0","水 2.5x",2.4);
  o+=G(46,'<path d="M216 146 L216 184 M208 176 L216 186 L224 176" style="stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round"/>')+tt(232,170,"冷やす",46.4,14,"cl","start");
  var a=34.9,b=174.7,c1=45.1,c2=25.3,yb=196;
  o+=tt(68,217,"20℃",48,14,"nm","end");
  o+=G(48,'<rect x="'+x0+'" y="'+yb+'" width="'+a+'" height="30" style="fill:#F2D45C;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+a)+'" y="'+yb+'" width="'+b+'" height="30" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:1.8"/>')+tt(x0+a+b/2,yb+20,"水 2.5x − y",48.4,14,"nm");
  o+=G(52,'<rect x="'+(x0+a+b)+'" y="'+yb+'" width="'+c1+'" height="30" style="fill:#F2D45C;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+a+b+c1)+'" y="'+yb+'" width="'+c2+'" height="30" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:1.8"/><rect x="'+(x0+a+b)+'" y="'+yb+'" width="'+(c1+c2)+'" height="30" style="fill:url(#spHt);fill-opacity:.35;stroke:#C8203F;stroke-width:2;stroke-dasharray:4 3"/><text x="'+(x0+a+b+c1/2)+'" y="'+(yb+19)+'" text-anchor="middle" style="font:700 11px var(--sans);fill:var(--ink)">CuSO₄</text><text x="'+(x0+a+b+c1+c2/2)+'" y="'+(yb+19)+'" text-anchor="middle" style="font:700 12px var(--sans);fill:var(--ink)">y</text>');
  o+=G(48.6,'<line x1="'+(x0+a/2)+'" y1="'+(yb+30)+'" x2="'+(x0+a/2)+'" y2="246" style="stroke:var(--muted);stroke-width:1.2"/>')+EQ(x0-6,264,48.8,14,"var(--ink)",["溶質 = x −",["16","9"],"y"]);
  o+=G(53,'<line x1="'+(x0+a+b+(c1+c2)/2)+'" y1="'+(yb+30)+'" x2="'+(x0+a+b+(c1+c2)/2)+'" y2="246" style="stroke:#C8203F;stroke-width:1.2"/>')+EQ(236,264,53.4,14,"#C8203F",["結晶 =",["25","9"],"y"]);
  o+=G(2,'<rect x="60" y="298" width="14" height="14" style="fill:#F2D45C;stroke:var(--ink);stroke-width:1.2"/><rect x="150" y="298" width="14" height="14" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:1.2"/>')+tt(80,310,"CuSO₄",2.2,13,"cl","start")+tt(170,310,"水",2.2,13,"cl","start");
  o+=cardR(412,44,368,286,.3);
  var G1='';
  G1+=tt(596,72,"① 初めの溶質を x g とする(60℃の基準)",10.4,14,"hv")+EQ(430,102,11,16,"var(--ink)",["水 = x ×",["100","40"],"=",["5","2"],"x"]);
  G1+=tt(596,142,"② 結晶中の水を y g とする",24.4,14,"hv")+EQ(430,172,25,16,"var(--ink)",["CuSO₄ = y ×",["160","90"],"=",["16","9"],"y"]);
  G1+=tt(596,210,"③ 初めの溶液は 280 g",36.4,14,"hv")+EQ(430,240,37,16,"var(--ink)",["x +",["5","2"],"x = 280   →   x = 80 g"]);
  o+=ko(48,G1);
  var G2=tt(596,70,"冷却後の溶液(20℃で飽和)",50,14,"hv");
  G2+=EQ(430,100,50.4,16,"var(--ink)",["溶質 = x −",["16","9"],"y"])+EQ(430,136,50.8,16,"var(--ink)",["水 =",["5","2"],"x − y"]);
  G2+=EQ(430,176,57,16,"var(--ink)",[["溶質","水"],"=",["20","100"],"(20℃の基準)"]);
  G2+=EQ(430,216,69,16,"var(--ink)",["5 (80 −",["16","9"],"y) = 200 − y"]);
  G2+=EQ(430,254,79,16,"var(--ink)",["y =",["1800","71"],"≒ 25.4 g"]);
  G2+=EQ(430,292,87,16,"#C8203F",["結晶 = y ×",["250","90"],"≒ 70.4 g"]);
  o+=G(48.4,G2);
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

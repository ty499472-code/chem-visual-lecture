/* ===== EXTREME ZONE(関連する動画をすべて見ると解放される、分野をまたぐ融合問題) =====
   window.EZ_DATA[id] = {t,q,sub,hints,ans,sol,vid}  ― 表示は index.html の EXTREME ZONE 画面 */
(function(){
/* ---- 冷却曲線(溶媒・溶液 A〜C)。sc:{x0,y0,w,h} の枠に描く。anim=null なら静止画 ---- */
var EZT0=0,EZT1=170,EZY0=-5,EZY1=14,EZTF=[6,4,2,0],EZS=0.03,EZTB=-14,EZTAU=90,EZT00=[14,13,12,11],EZSC=14,EZJ=2.5;
/* 冷却曲線のモデル: 液体はニュートン冷却 T = Tb + (T0 − Tb)e^(−t/τ)。凝固点を横切った後 EZSC 秒だけ過冷却し、
   凝固が始まると約 1.5 秒で急に上がる。溶媒は凝固点で一定(凝固がすべて終わると固体がまた冷える)。
   溶液は、凝固が進む直線 T = Tf − s(t − tc) に乗る。この直線を左へ延ばすと、冷却曲線と (tc, Tf) で交わる */
var EZTCK=EZTF.map(function(f,k){return EZTAU*Math.log((EZT00[k]-EZTB)/(f-EZTB));}),EZTC=EZTCK[1];
function ezL(t,k){return EZTB+(EZT00[k]-EZTB)*Math.exp(-t/EZTAU);}
/* 角を丸める: 生のモデルをガウス関数でなめらかにする(直線部分と曲線の交点はほぼ変わらない) */
function ezT(t,k){var sg=1.6,a=0,w=0,u,g;for(u=-3*sg;u<=3*sg;u+=sg/4){g=Math.exp(-u*u/(2*sg*sg));a+=g*ezR(t+u,k);w+=g;}return a/w;}
function ezR(t,k){var Tf=EZTF[k],tc=EZTCK[k],tj=tc+EZSC;
  if(t<=tj)return ezL(t,k);
  var lo=ezL(tj,k),line=k?Tf-EZS*(t-tc):Tf;
  if(t<=tj+EZJ){var u=(t-tj)/EZJ;return lo+(line-lo)*(1-Math.pow(1-u,3));}
  if(!k&&t>150)return EZTB+(Tf-EZTB)*Math.exp(-(t-150)/38);
  return line;}
function ezPath(k,X,Y,t1){var s="",t;t1=t1||166;for(t=0;t<=t1;t+=0.5)s+=(t?" L":"M")+X(t).toFixed(1)+" "+Y(ezT(t,k)).toFixed(1);return s;}
function ezSeg(k,X,Y,a,b){var s='',t;for(t=a;t<=b;t+=0.5)s+=(t>a?' L':'M')+X(t).toFixed(1)+' '+Y(ezT(t,k)).toFixed(1);return s;}
function ezCool(g,anim){
  var T1=g.t1||EZT1,V0=g.v0!=null?g.v0:EZY0,x0=g.x0,y0=g.y0,w=g.w,h=g.h,X=function(t){return x0+(t-EZT0)*w/(T1-EZT0);},Y=function(v){return y0+h-(v-V0)*h/(EZY1-V0);},o="",t,v,fs=g.fs||11;
  var gr="",GC=g.vid?"rgba(190,205,225,.22)":"#C9D3DA";
  for(t=0;t<=T1;t+=10)gr+='<line x1="'+X(t)+'" y1="'+y0+'" x2="'+X(t)+'" y2="'+(y0+h)+'" style="stroke:'+GC+';stroke-width:'+(t%50?0.6:1.1)+'"/>';
  for(v=V0;v<=EZY1;v++)gr+='<line x1="'+x0+'" y1="'+Y(v)+'" x2="'+(x0+w)+'" y2="'+Y(v)+'" style="stroke:'+GC+';stroke-width:'+(v%5?0.6:1.1)+'"/>';
  gr+='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" style="fill:none;stroke:'+(g.vid?'var(--ink)':'#33424A')+';stroke-width:1.4"/>';
  for(t=0;t<=T1;t+=20)gr+='<text x="'+X(t)+'" y="'+(y0+h+fs+3)+'" text-anchor="middle" style="font:500 '+fs+'px var(--sans);fill:var(--ink)">'+t+'</text>';
  for(v=V0+(V0%2===0?0:1);v<=EZY1;v+=2)gr+='<text x="'+(x0-5)+'" y="'+(Y(v)+fs*.35)+'" text-anchor="end" style="font:500 '+fs+'px var(--sans);fill:var(--ink)">'+v+'</text>';
  gr+='<text x="'+(x0+w/2)+'" y="'+(y0+h+fs*2+8)+'" text-anchor="middle" style="font:600 '+fs+'px var(--sans);fill:var(--ink)">時間 [秒]</text>';
  gr+='<text x="'+(x0-fs*2.6)+'" y="'+(y0+h/2)+'" text-anchor="middle" transform="rotate(-90 '+(x0-fs*2.6)+' '+(y0+h/2)+')" style="font:600 '+fs+'px var(--sans);fill:var(--ink)">温度 [℃]</text>';
  var cols=[g.vid?"var(--ink)":"#33424A","#D0453A","#3F7FD0","#2E9E8F"],nm=["溶媒","溶液 A","溶液 B","溶液 C"],k,cv="";
  for(k=0;k<4;k++){if(g.only&&g.only.indexOf(k)<0)continue;
    var p='<path d="'+ezPath(k,X,Y,T1<EZT1?T1:0)+'"'+(anim?' pathLength="1" class="ezdr"':'')+' style="'+(anim?'--d:'+anim[k]+'s;':'')+'fill:none;stroke:'+(g.mono?'#22313A':cols[k])+';stroke-width:'+(g.lw||2)+';stroke-linejoin:round"/>';
    var lt=T1<EZT1?(k?T1-8:T1-24):(k?150:133);var lb='<text x="'+X(lt)+'" y="'+(Y(ezT(lt,k))-6)+'" text-anchor="middle" style="font:700 '+fs+'px var(--sans);fill:'+(g.mono?'#22313A':cols[k])+'">'+nm[k]+'</text>';
    cv+=anim?p+G(anim[k]+1.4,lb):p+lb;}
  var lg='<rect x="'+X(62)+'" y="'+(Y(13.6))+'" width="'+(X(168)-X(62))+'" height="'+(fs*3.9)+'" style="fill:#FFFFFF;stroke:#33424A;stroke-width:1"/>'+
   ['溶液 A:尿素 0.24 g + 溶媒 10.0 g','溶液 B:尿素 0.48 g + 溶媒 10.0 g','溶液 C:尿素 0.72 g + 溶媒 10.0 g'].map(function(s,i){return '<text x="'+X(65)+'" y="'+(Y(13.6)+fs*1.15*(i+1))+'" style="font:500 '+fs+'px var(--sans);fill:#22313A">'+s+'</text>';}).join("");
  if(g.vid)lg="";o+=(anim?G(anim[0]-.3,gr):gr)+cv+(anim?G(anim[0],lg):lg);
  return {s:o,X:X,Y:Y};}
/* 描線のアニメーション用 */
(function(){var st=document.createElement("style");st.textContent=".ezdr{stroke-dasharray:1;stroke-dashoffset:1;animation:ezdr 2.4s ease-out forwards;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes ezdr{to{stroke-dashoffset:0}}.stage.paused .ezdr{animation-play-state:paused}@media (prefers-reduced-motion:reduce){.ezdr{animation:none;stroke-dashoffset:0}}";document.head.appendChild(st);})();

/* ---- 八員環(頂点 0 = 左上、時計回り)。dbl: 二重結合にする辺(辺 i は頂点 i と i+1)、subs:{頂点:ラベル} ---- */
var OV=[[-.5,-1.207],[.5,-1.207],[1.207,-.5],[1.207,.5],[.5,1.207],[-.5,1.207],[-1.207,.5],[-1.207,-.5]];
function oct(dbl,subs){var A=[],B=[],i,k;dbl=dbl||[];subs=subs||{};
  for(i=0;i<8;i++)A.push([OV[i][0],OV[i][1],"C"]);
  for(i=0;i<8;i++)B.push([i,(i+1)%8,dbl.indexOf(i)>=0?2:1]);
  for(k in subs){k=+k;var v=OV[k],n=Math.hypot(v[0],v[1]),f=1+1/n;A.push(v[0]<0?[v[0]*f,v[1]*f,subs[k],"L"]:[v[0]*f,v[1]*f,subs[k]]);B.push([k,A.length-1,1]);}
  return [A,B];}
function OCT(cx,cy,dbl,subs,t,L,o){var m=oct(dbl,subs),L2=L||26;o=o||{};
  var A=m[0],P=function(i){return [cx+A[i][0]*L2,cy+A[i][1]*L2];},s=qmol(cx,cy,A,m[1],t,{L:L2,sq:true,fs:o.fs||Math.round(L2*.52),gap:L2*.3});
  return s;}
/* 二重結合の辺を切る印 */
function CUT(cx,cy,e,t,L){var a=OV[e],b=OV[(e+1)%8],mx=cx+(a[0]+b[0])/2*L,my=cy+(a[1]+b[1])/2*L,dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n,r=L*.62;
  return GP(t,'<line x1="'+(mx-nx*r)+'" y1="'+(my-ny*r)+'" x2="'+(mx+nx*r)+'" y2="'+(my+ny*r)+'" style="stroke:'+C.rd+';stroke-width:3.2;stroke-dasharray:5 4;stroke-linecap:round"/>');}

var EZH='<svg viewBox="0 0 620 400" style="display:block;width:100%;max-width:620px;margin:12px auto;background:#FFFFFF;border-radius:10px">'+ezCool({x0:62,y0:16,w:540,h:328,fs:12,lw:1.8},null).s+'</svg>'+
  '<p style="text-align:center;margin:0 0 6px;font-size:14px;font-weight:700">図 溶媒と溶液 A〜C の冷却曲線</p>';
var EZST='<svg viewBox="0 0 300 200" style="display:block;width:100%;max-width:300px;margin:8px auto;--t:99s;--ink:#E8EEF5;--muted:#A7B6CC;--line:#3A4A66;background:#0F1B33;border-radius:14px">'+OCT(150,100,[],{0:"OH",4:"OH"},0,40,{fs:19})+'</svg>';

window.EZ_DATA=window.EZ_DATA||{};
window.EZ_DATA.ez1={t:"問題(実験 1〜5 と冷却曲線)",
 q:"次の文章を読み、問いに答えよ。(H = 1.00、C = 12.00、O = 16.00。標準状態の気体のモル体積は 22.4 L/mol)<br>"+
  "　非電解質の希薄溶液の凝固点降下度は、溶質の種類によらず、溶液の(ア)に比例する。この比例定数を溶媒の(イ)といい、その値がわかれば、溶かした非電解質の分子量を求めることができる。ただし、溶液を冷やしていくと、凝固点より低い温度になってもすぐには凝固が始まらない(ウ)の状態がしばしば現れるので、冷却曲線から凝固点を読み取るときには注意が必要である。<br>"+
  "　炭素・水素・酸素からなるアルコール X は、ヒドロキシ基以外の酸素原子をもたず、1 つの炭素原子にヒドロキシ基が 2 つ以上結合することもない。また、X は不斉炭素原子をもたない。X について、次の実験 1〜5 を行った。<br>"+
  "<b>実験 1</b>　X 7.20 mg を完全燃焼させ、生じた気体を塩化カルシウム管、ソーダ石灰管の順に通したところ、質量がそれぞれ 7.20 mg、17.6 mg 増加した。<br>"+
  "<b>実験 2</b>　ある溶媒 10.0 g に尿素 CO(NH<sub>2</sub>)<sub>2</sub>(分子量 60.00)を 0.24 g、0.48 g、0.72 g 溶かした溶液 A〜C と、溶媒そのものを同じ条件で冷却し、下の図の冷却曲線を得た。次に、X 1.00 g を同じ溶媒 10.0 g に溶かした溶液 D の凝固点降下度を測定したところ、3.47 K であった。尿素と X は、この溶媒中で電離も会合もしないものとする。"+EZH+
  "<b>実験 3</b>　X 5.76 g に十分な量のナトリウムを加えたところ、気体が発生した。<br>"+
  "<b>実験 4</b>　X を硫酸酸性の二クロム酸カリウム水溶液で十分に酸化すると、カルボニル化合物 Z が得られた。Z はアンモニア性硝酸銀水溶液と反応せず、ナトリウムとも反応しなかった。<br>"+
  "<b>実験 5</b>　X に濃硫酸を加えて加熱すると、1 分子の X から 2 分子の水がとれて、炭素骨格が X と同じ 2 種類の炭化水素 Y<sub>1</sub>、Y<sub>2</sub> が生じた。Y<sub>1</sub> と Y<sub>2</sub> の混合物に硫酸酸性の過マンガン酸カリウム水溶液を十分に作用させると、すべての炭素間の二重結合が開裂し、炭素鎖に枝分かれのない 3 種類のジカルボン酸だけが得られた。なお、この反応では次のように、−CH=CH− の部分が開裂してアルデヒドとなり、さらに酸化されてカルボン酸となる。<br>"+
  '<p style="text-align:center;margin:6px 0">R<sup>1</sup>−CH=CH−R<sup>2</sup>　→　R<sup>1</sup>−CHO + OHC−R<sup>2</sup>　→　R<sup>1</sup>−COOH + HOOC−R<sup>2</sup></p>',
 sub:["文中の(ア)〜(ウ)に当てはまる語句を答えよ。",
  "図から、溶媒と溶液 A〜C の凝固点を読み取り、この溶媒のモル凝固点降下 [K·kg/mol] を有効数字 2 桁で求めよ。",
  "実験 1 から、X の組成式を求めよ。",
  "実験 1・2 から、X の分子式を求めよ。",
  "実験 3 で発生した気体の名称と、標準状態での体積 [L] を有効数字 3 桁で答えよ。また、この気体の捕集法として最も適切なものを、上方置換・下方置換・水上置換から選べ。",
  "実験 5 で得られたジカルボン酸のうち、分子量が最も小さいものの名称と示性式を答えよ。",
  "X の構造式を、炭素原子をすべて書いて示せ(立体異性体は考えなくてよい)。"],
 hints:["凝固点は、凝固が進む直線部分を左へ延ばし、過冷却がなかったときの冷却曲線と交わる点で読む。",
  "溶液 A の質量モル濃度は、尿素 0.24 g が何 mol かを出し、溶媒 0.0100 kg で割る。",
  "塩化カルシウム管は H<sub>2</sub>O を、ソーダ石灰管は CO<sub>2</sub> を吸収する。",
  "分子式の H の数を、炭素数が同じ鎖式の飽和化合物と比べると、環や二重結合の数がわかる。",
  "ジカルボン酸だけが得られる → Y は環状で、二重結合の炭素はすべて H を 1 つもつ。8 個の炭素の環に −CH=CH− を 2 つ置く置き方は 3 通りある。",
  "「不斉炭素原子をもたない」という条件で、2 つの −OH の位置が 1 つに決まる。"],
 ans:"問1 (ア) 質量モル濃度 (イ) モル凝固点降下 (ウ) 過冷却　問2 溶媒 6.0 ℃・A 4.0 ℃・B 2.0 ℃・C 0.0 ℃、5.0 K·kg/mol　問3 C<sub>4</sub>H<sub>8</sub>O　問4 C<sub>8</sub>H<sub>16</sub>O<sub>2</sub>　問5 水素、0.896 L、水上置換　問6 マロン酸、HOOC−CH<sub>2</sub>−COOH　問7 下の図(1,5 位に −OH をもつ八員環)"+EZST,
 sol:["<b>問1</b> 凝固点降下度 Δ<i>t</i> は質量モル濃度 <i>m</i> に比例し、Δ<i>t</i> = <i>K</i><sub>f</sub><i>m</i>。<i>K</i><sub>f</sub> がモル凝固点降下。凝固点より冷えても液体のままの状態が過冷却。",
  "<b>問2</b> 直線部分を左へ延ばして読むと、溶媒 <b>6.0 ℃</b>、A <b>4.0 ℃</b>、B <b>2.0 ℃</b>、C <b>0.0 ℃</b>。A の Δ<i>t</i> = 2.0 K。",
  "尿素 0.24 g = "+FR("0.24","60.00")+" = 0.00400 mol、<i>m</i> = "+FR("0.00400","0.0100")+" = 0.400 mol/kg。<i>K</i><sub>f</sub> = "+FR("2.0","0.400")+" = <b>5.0 K·kg/mol</b>(B・C でも同じ)",
  "<b>問3</b> C:17.6 × "+FR("12.00","44.00")+" = 4.80 mg、H:7.20 × "+FR("2.00","18.00")+" = 0.800 mg、O:7.20 − 4.80 − 0.800 = 1.60 mg",
  "C : H : O = "+FR("4.80","12.00")+" : "+FR("0.800","1.00")+" : "+FR("1.60","16.00")+" = 0.400 : 0.800 : 0.100 = 4 : 8 : 1 → <b>C<sub>4</sub>H<sub>8</sub>O</b>(式量 72.0)",
  "<b>問4</b> 溶液 D:<i>m</i> = "+FR("3.47","5.0")+" = 0.694 mol/kg。X は 0.694 × 0.0100 = 0.00694 mol なので、<i>M</i> = "+FR("1.00","0.00694")+" ≒ 144。72.0 × 2 = 144 → <b>C<sub>8</sub>H<sub>16</sub>O<sub>2</sub></b>",
  "<b>問5</b> 鎖式飽和なら C<sub>8</sub>H<sub>18</sub>O<sub>2</sub>。H が 2 少ないので、環か二重結合が 1 つ。O 2 個はどちらも −OH → 2 価アルコール。",
  "R(OH)<sub>2</sub> 1 mol から H<sub>2</sub> 1 mol。"+FR("5.76","144")+" = 0.0400 mol、0.0400 × 22.4 = <b>0.896 L</b>。水素は水に溶けにくいので<b>水上置換</b>。",
  "<b>実験 4</b> 酸化で得た Z は銀鏡反応をせず(アルデヒドでない)、Na とも反応しない(−OH が残らない) → 2 つの −OH はどちらも<b>第二級</b>。",
  "<b>問6</b> Y は C<sub>8</sub>H<sub>12</sub>。ジカルボン酸だけ・枝分かれなし → 炭素 8 個の環に −CH=CH− が 2 つ。置き方は ① 1,3 位 ② 1,4 位 ③ 1,5 位 の 3 通り。",
  "開裂すると ① シュウ酸 + アジピン酸 HOOC−(CH<sub>2</sub>)<sub>4</sub>−COOH ② マロン酸 + グルタル酸 HOOC−(CH<sub>2</sub>)<sub>3</sub>−COOH ③ コハク酸 HOOC−(CH<sub>2</sub>)<sub>2</sub>−COOH 2 分子",
  "2 種類の混合物で 3 種類になるのは ①+③ か ②+③。X は Y の二重結合に水を付加した形なので、どちらからでも生じる X を考える。",
  "1,5 位に −OH をもつ X なら、脱水で ② と ③ ができ、2 つの −OH の炭素はどちらも、環の両側が同じ(C 3 個ずつ)なので<b>不斉炭素ではない</b>。①+③ を生じる X はない。",
  "よって Y は ② と ③、ジカルボン酸はマロン酸・グルタル酸・コハク酸。最も分子量が小さいのは <b>マロン酸 HOOC−CH<sub>2</sub>−COOH</b>",
  "<b>問7</b> X は 8 個の炭素の環の 1 位と 5 位(向かい合う位置)に −OH をもつ第二級アルコール(シクロオクタン-1,5-ジオール)。"],
 vid:{sc:[
  SC("EXTREME 01 ― 7 つの実験結果を 1 本につなぐ",[["実験 2 → 溶媒の Kf → X の分子量 M","まず、冷却曲線から、溶媒のモル凝固点降下を求めます。それを使うと、Xの分子量がわかります。"],["実験 1 → 組成式 → 分子式","次に、元素分析で組成式を出し、分子量と合わせて、分子式を決めます。"],["実験 3〜5 → −OH の数と級 → 炭素骨格 → 構造式","最後に、反応の結果から、ヒドロキシ基の数と種類、炭素の骨格を決めて、構造式にたどり着きます。"]],null,null,function(ts){var o='',L=[["冷却曲線",C.bl],["Kf",C.bl],["分子量 M",C.tl],["元素分析",C.or],["分子式",C.tl],["反応",C.pk],["構造式",C.rd]],xs=[60,170,280,390,500,610,720],i,tt0=[ts[0],ts[0]+.4,ts[0]+.8,ts[1],ts[1]+.4,ts[2],ts[2]+.6];
   for(i=0;i<7;i++){o+=BX(xs[i]-50,110,100,52,L[i][0],L[i][1],tt0[i],15);if(i<6)o+=AR(xs[i]+52,136,xs[i+1]-54,136,tt0[i+1],"var(--muted)",2.4);}
   o+=TX(225,94,"凝固点降下",ts[0],14,C.bl)+TX(445,94,"元素分析",ts[1],14,C.or)+TX(665,94,"有機の反応",ts[2],14,C.pk);
   o+=TX(400,214,"分野をまたいで、ひとつの物質 X を決める",ts[2]+1.2,17,"var(--ink)");return o;}),
  SC("問1 冷却曲線の読み方 ― 過冷却",[["凝固点より下がっても液体のまま … 過冷却","冷却曲線のくぼみの部分は、過冷却です。凝固点より低くなっても、液体のままで冷えています。"],["凝固が始まると、凝固熱で温度が上がる","凝固が始まると、凝固熱が出て、温度が上がります。"],["溶液は溶媒だけが固体になり、濃くなる → 温度がゆっくり下がる","溶液では、溶媒だけが固体になるので、残った溶液が濃くなります。だから、温度がゆっくり下がり続けます。"],["凝固点 = 直線部分を左へ延ばし、冷却曲線と交わる点","凝固点は、この直線部分を左に延ばし、過冷却がなかったときの冷却曲線と交わる点で読みます。"]],"(ア) 質量モル濃度 (イ) モル凝固点降下 (ウ) 過冷却","問1の答えです。",function(ts){var g=ezCool({x0:62,y0:50,w:390,h:170,fs:11,lw:2.4,vid:1,only:[0,1],t1:100,v0:-2},[ts[0],ts[0]+.4,0,0]),o=g.s,X=g.X,Y=g.Y;
   o+=G(ts[0]+1,'<path d="'+ezSeg(1,X,Y,Math.ceil(EZTC),EZTC+EZSC)+'" style="fill:none;stroke:'+C.or+';stroke-width:8;opacity:.4;stroke-linecap:round"/>');
   o+=G(ts[3],'<line x1="'+X(EZTC-14)+'" y1="'+Y(4+EZS*14)+'" x2="'+X(80)+'" y2="'+Y(4-EZS*(80-EZTC))+'" style="stroke:'+C.rd+';stroke-width:2.6;stroke-dasharray:7 5"/>')+eqd15(X(EZTC),Y(4),ts[3]+.6,6);
   var B=[[EZTC+EZSC-5,ezT(EZTC+EZSC-5,1)-1.8,C.or,ts[0]+1],[EZTC+EZSC+5,ezT(EZTC+EZSC+5,1)+1.8,C.rd,ts[1]],[82,ezT(82,1)+1.5,C.bl,ts[2]],[EZTC-8,1.4,C.rd,ts[3]+.6]],L=["過冷却(液体のまま冷える)","凝固開始 → 凝固熱で上がる","溶液が濃くなり、ゆっくり下がる","交点 = 凝固点(A は 4.0 ℃)"],i;
   for(i=0;i<4;i++){var n="①②③④"[i];o+=GP(B[i][3],'<circle cx="'+X(B[i][0])+'" cy="'+Y(B[i][1])+'" r="11" style="fill:'+B[i][2]+'"/><text x="'+X(B[i][0])+'" y="'+(Y(B[i][1])+5)+'" text-anchor="middle" style="font:800 14px var(--sans);fill:#FFFFFF">'+(i+1)+'</text>');
    o+=GP(B[i][3],'<circle cx="488" cy="'+(78+i*40)+'" r="12" style="fill:'+B[i][2]+'"/><text x="488" y="'+(83+i*40)+'" text-anchor="middle" style="font:800 14px var(--sans);fill:#FFFFFF">'+(i+1)+'</text>')+TX(508,84+i*40,L[i],B[i][3],16,B[i][2],"start");}
   return o;}),
  SC("問2 冷却曲線から Kf を求める",[["凝固点:溶媒 6.0 ℃ ・ A 4.0 ℃ ・ B 2.0 ℃ ・ C 0.0 ℃","同じように読むと、溶媒は6.0度、溶液AからCは、4.0度、2.0度、0.0度です。"],["A:Δt = 6.0 − 4.0 = 2.0 K","溶液Aの凝固点降下度は、2.0ケルビンです。"],["A:尿素 0.24 / 60.00 = 0.00400 mol → m = 0.400 mol/kg","尿素0.24グラムは、0.00400モル。溶媒0.0100キログラムで割ると、質量モル濃度は0.400です。"],["Kf = 2.0 / 0.400 = 5.0 K·kg/mol","凝固点降下度を質量モル濃度で割ると、モル凝固点降下は5.0です。BとCでも同じ値になります。"]],"Kf = 5.0 K·kg/mol","この溶媒のモル凝固点降下は、5.0です。",function(ts){var g=ezCool({x0:58,y0:50,w:320,h:170,fs:10,lw:2,vid:1,t1:110},null),o=G(.2,g.s),X=g.X,Y=g.Y,k,cl=["#33424A",C.rd,C.bl,C.tl];
   for(k=0;k<4;k++){o+=(k?G(ts[0]+k*.3,'<line x1="'+X(EZTCK[k]-10)+'" y1="'+Y(EZTF[k]+EZS*10)+'" x2="'+X(EZTCK[k]+EZSC+20)+'" y2="'+Y(EZTF[k]-EZS*(EZSC+20))+'" style="stroke:'+cl[k]+';stroke-width:2;stroke-dasharray:5 4"/>'):'')+eqd15(X(EZTCK[k]),Y(EZTF[k]),ts[0]+k*.3+.3,4.2);}
   o+=G(ts[2],'<rect x="'+(420+66+82+84)+'" y="84" width="90" height="28" rx="8" style="fill:none;stroke:'+C.rd+';stroke-width:2.4"/>');
   var hx=420,hy=72,rw=[66,82,84,90],hd=["","尿素","m","Δt"],rows=[["A","0.24 g","0.400","2.0"],["B","0.48 g","0.800","4.0"],["C","0.72 g","1.20","6.0"]],i,j,x;
   x=hx;for(j=0;j<4;j++){o+=TX(x+rw[j]/2,hy,hd[j],ts[2],14,"var(--muted)");x+=rw[j];}
   for(i=0;i<3;i++){x=hx;for(j=0;j<4;j++){o+=TX(x+rw[j]/2,hy+30+i*30,rows[i][j],ts[2]+(j===3?-.6:0)+i*.2,15,j===0?cl[i+1]:"var(--ink)");x+=rw[j];}}
   o+=G(ts[2],'<line x1="'+hx+'" y1="'+(hy+8)+'" x2="'+(hx+322)+'" y2="'+(hy+8)+'" style="stroke:var(--line);stroke-width:1.4"/>');
   o+=TX(hx+161,hy+130,"Δt ÷ m はどれも 5.0",ts[3],17,C.rd)+TX(hx+161,hy+156,"(単位 mol/kg ・ K)",ts[3],12,"var(--muted)");return o;}),
  SC("問3 元素分析から組成式",[["CaCl₂ 管 → H₂O 7.20 mg ・ ソーダ石灰管 → CO₂ 17.6 mg","塩化カルシウム管は水を、ソーダ石灰管は二酸化炭素を吸収します。"],["C = 17.6 × 12.00 / 44.00 = 4.80 mg ・ H = 7.20 × 2.00 / 18.00 = 0.800 mg","炭素は4.80ミリグラム、水素は0.800ミリグラムです。"],["O = 7.20 − 4.80 − 0.800 = 1.60 mg","残りの1.60ミリグラムが、酸素です。"],["C : H : O = 0.400 : 0.800 : 0.100 = 4 : 8 : 1","物質量の比は、4対8対1です。"]],"組成式 C₄H₈O(式量 72.0)","組成式はC4H8Oです。",function(ts){var o='',W=7.20,sc=40,x0=120,y=96;
   o+=BX(40,60,210,44,"H₂O 7.20 mg",C.bl,ts[0],16)+BX(40,118,210,44,"CO₂ 17.6 mg",C.or,ts[0]+.4,16);
   o+=TX(145,52,"吸収管で増えた質量",ts[0],13,"var(--muted)");
   o+=AR(256,82,330,92,ts[1],C.bl,2.4)+AR(256,140,330,120,ts[1],C.or,2.4);
   var bx=340,bw=420,segs=[[4.80,C.or,"C 4.80 mg",ts[1]],[0.80,C.bl,"H 0.800",ts[1]+.4],[1.60,C.rd,"O 1.60",ts[2]]],acc=0,i;
   o+=TX(bx+bw/2,64,"X 7.20 mg の内わけ",ts[1],14,"var(--muted)");
   for(i=0;i<3;i++){var w=segs[i][0]/W*bw;o+=G(segs[i][3],'<rect x="'+(bx+acc)+'" y="78" width="'+w+'" height="48" style="fill:'+segs[i][1]+';opacity:.85"/><rect x="'+(bx+acc)+'" y="78" width="'+w+'" height="48" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>')+TX(bx+acc+w/2,108,segs[i][2],segs[i][3]+.2,i?12:16,"#FFFFFF");acc+=w;}
   var R=[["C","4.80 ÷ 12.00","0.400","4",C.or],["H","0.800 ÷ 1.00","0.800","8",C.bl],["O","1.60 ÷ 16.00","0.100","1",C.rd]];
   for(i=0;i<3;i++){o+=TX(370+i*140,168,R[i][0],ts[3],18,R[i][4])+TX(370+i*140,194,R[i][2]+" mol",ts[3]+.2,14,"var(--ink)")+TX(370+i*140,226,R[i][3],ts[3]+.5,24,R[i][4]);}
   o+=TX(290,226,"比",ts[3]+.5,15,"var(--muted)");return o;}),
  SC("問4 分子量と分子式",[["溶液 D:m = 3.47 / 5.0 = 0.694 mol/kg","溶液Dの凝固点降下度3.47を、モル凝固点降下5.0で割ると、質量モル濃度は0.694です。"],["X の物質量 = 0.694 × 0.0100 = 0.00694 mol","溶媒は0.0100キログラムなので、Xは0.00694モルです。"],["M = 1.00 / 0.00694 ≒ 144","1.00グラムが0.00694モルなので、分子量はおよそ144です。"],["C₄H₈O = 72.0 → 144 ÷ 72.0 = 2","組成式の式量72.0の、ちょうど2倍です。"]],"分子式 C₈H₁₆O₂","分子式は、C8H16O2です。",function(ts){var o='';
   o+=BX(60,70,200,56,"Kf = 5.0",C.bl,ts[0],20)+BX(60,140,200,56,"Δt = 3.47 K",C.rd,ts[0]+.3,20);
   o+=AR(270,133,350,133,ts[2],"var(--muted)",3)+GP(ts[2],'<circle cx="430" cy="133" r="62" style="fill:'+C.tl+';opacity:.18;stroke:'+C.tl+';stroke-width:2.4"/>')+TX(430,126,"M ≒ 144",ts[2]+.2,22,C.tl)+TX(430,154,"X の分子量",ts[2]+.2,13,"var(--muted)");
   o+=BX(60,210,200,30,"m = 0.694 mol/kg",C.tl,ts[0]+.6,14)+AR(500,133,560,133,ts[3],"var(--muted)",3)+BX(570,82,180,44,"C₄H₈O × 2",C.or,ts[3],18)+BX(570,142,180,44,"= C₈H₁₆O₂",C.rd,ts[3]+.6,19);return o;}),
  SC("問5 −OH は 2 つ ― ナトリウムとの反応",[["鎖式飽和なら C₈H₁₈O₂ … H が 2 少ない → 環 か C=C が 1 つ","炭素8個の鎖式飽和の化合物なら、水素は18個です。2個少ないので、環か二重結合が1つあります。"],["O 2 個はどちらも −OH → 2 価アルコール","酸素はヒドロキシ基にしかないので、ヒドロキシ基が2つの、2価アルコールです。"],["R(OH)₂ + 2Na → R(ONa)₂ + H₂ … X 1 mol から H₂ 1 mol","ナトリウムと反応すると、X 1モルから水素が1モル出ます。"],["5.76 / 144 = 0.0400 mol → 0.0400 × 22.4 = 0.896 L","Xは0.0400モルなので、水素は0.896リットルです。"]],"水素 0.896 L ・ 水上置換","水素は水に溶けにくいので、水上置換で集めます。",function(ts){var o='';
   o+=BX(40,62,230,46,"C₈H₁₈O₂(鎖式飽和)",C.gy,ts[0],16)+BX(40,120,230,46,"C₈H₁₆O₂(X)",C.rd,ts[0]+.4,16)+NB(155,200,"H − 2 → 環 or C=C × 1",ts[0]+.8,C.or,15);
   o+=BX(310,62,200,46,"−OH × 2",C.bl,ts[1],18);
   o+=BX(310,120,200,46,"X 1 mol → H₂ 1 mol",C.tl,ts[2],15);
   /* 水上置換 */
   var x=640,y=80;
   o+=G(ts[3],'<path d="M'+(x-90)+' '+(y+60)+' V'+(y+140)+' H'+(x+90)+' V'+(y+60)+'" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><rect x="'+(x-88)+'" y="'+(y+86)+'" width="176" height="52" style="fill:#8EC5F0;opacity:.55"/>'+
    '<path d="M'+(x-16)+' '+(y+128)+' V'+(y-2)+' a16 16 0 0 1 32 0 V'+(y+128)+'" style="fill:#8EC5F0;fill-opacity:.35;stroke:var(--ink);stroke-width:2.2"/>'+
    '<rect x="'+(x-14)+'" y="'+(y-2)+'" width="28" height="'+40+'" style="fill:#FFFFFF;opacity:.9"/><path d="M'+(x-150)+' '+(y+118)+' H'+(x-40)+' Q'+(x-6)+' '+(y+118)+' '+(x-6)+' '+(y+96)+'" style="fill:none;stroke:var(--ink);stroke-width:3"/>')+
    TX(x,y-24,"水上置換",ts[3],16,C.bl)+TX(x+46,y+18,"H₂",ts[3]+.4,16,C.tl,"start");return o;}),
  SC("実験4 2 つの −OH は どちらも第二級",[["酸化 → カルボニル化合物 Z","二クロム酸カリウムで酸化すると、カルボニル化合物ができました。"],["Z は銀鏡反応しない → アルデヒドではない → 第一級ではない","Zは、アンモニア性硝酸銀と反応しません。アルデヒドではないので、第一級アルコールではありません。"],["Z は Na と反応しない → −OH が残っていない → 第三級もない","Zはナトリウムとも反応しないので、ヒドロキシ基が残っていません。酸化されない第三級のヒドロキシ基もありません。"]],"−OH はどちらも 第二級(CH−OH)","2つのヒドロキシ基は、どちらも第二級です。",function(ts){var o='';
   o+=QM(170,140,[[0,0,"C"],[1,1,"C"],[2,0,"C"],[1,3,"OH"]],[[0,1],[1,2],[1,3]],ts[0],{L:40,fs:18})+TX(170,70,"第二級アルコール",ts[0],15,C.bl);
   o+=AR(260,140,350,140,ts[0]+.6,"var(--muted)",3)+TX(305,126,"酸化",ts[0]+.6,13,"var(--muted)");
   o+=QM(440,140,[[0,0,"C"],[1,1,"C"],[2,0,"C"],[1,3,"O"]],[[0,1],[1,2],[1,3,2]],ts[0]+.9,{L:40,fs:18})+TX(440,70,"ケトン(Z)",ts[0]+.9,15,C.or);
   o+=BX(560,70,210,46,"銀鏡反応 しない",C.rd,ts[1],16)+XX(752,93,9,ts[1]+.3,C.rd);
   o+=BX(560,132,210,46,"Na と 反応しない",C.rd,ts[2],16)+XX(752,155,9,ts[2]+.3,C.rd);
   o+=TX(665,212,"−OH が残らない",ts[2]+.6,14,"var(--muted)");return o;}),
  SC("問6 Y の骨格 ― 8 個の炭素の環に C=C が 2 つ",[["Y = X − 2H₂O = C₈H₁₂ … 環 1 つ + C=C 2 つ","Xから水が2分子とれると、C8H12です。環が1つと、二重結合が2つあります。"],["ジカルボン酸だけ・枝分かれなし → 炭素 8 個の環、C=C の炭素はすべて H をもつ","ジカルボン酸だけができ、枝分かれもないので、炭素8個の環です。"],["C=C 2 つの置き方は ① 1,3 位 ② 1,4 位 ③ 1,5 位","二重結合2つの置き方は、1,3位、1,4位、1,5位の3通りです。"],["開裂すると ① シュウ酸 + アジピン酸 ② マロン酸 + グルタル酸 ③ コハク酸 × 2","二重結合を切ると、それぞれ、このようなジカルボン酸になります。"]],null,null,function(ts){var o='',xs=[140,400,660],D=[[0,2],[0,3],[0,4]],nm=["①","②","③"],ac=[["HOOC−COOH","HOOC−(CH₂)₄−COOH"],["HOOC−CH₂−COOH","HOOC−(CH₂)₃−COOH"],["HOOC−(CH₂)₂−COOH","× 2 分子"]],an=[["シュウ酸","アジピン酸"],["マロン酸","グルタル酸"],["コハク酸",""]],i;
   for(i=0;i<3;i++){var t=ts[2]+i*.5;o+=OCT(xs[i],112,D[i],{},t,30,{fs:14})+TX(xs[i]-84,74,nm[i],t,24,C.rd);
    o+=CUT(xs[i],112,D[i][0],ts[3]+i*.4,30)+CUT(xs[i],112,D[i][1],ts[3]+i*.4,30);
    o+=TX(xs[i],182,ac[i][0]+(i<2?"":""),ts[3]+.6+i*.4,13,C.bl)+TX(xs[i],216,ac[i][1],ts[3]+.9+i*.4,13,C.bl)+TX(xs[i],198,an[i][0],ts[3]+.6+i*.4,12,"var(--muted)")+(an[i][1]?TX(xs[i],232,an[i][1],ts[3]+.9+i*.4,12,"var(--muted)"):"");}
   o+=NB(714,58,"Y = C₈H₁₂",ts[0],C.rd,15);return o;}),
  SC("問6・問7 X を 1 つに決める",[["3 種類になる組合せ:①+③(シュウ酸・アジピン酸・コハク酸)か ②+③","2種類で、合わせて3種類のジカルボン酸になるのは、①と③か、②と③です。"],["X は Y の C=C に水を付加した形 → 1,5 位の −OH なら ② と ③ が生じる","Xは、Yの二重結合に水を付けた形です。向かい合う1位と5位にヒドロキシ基があると、脱水で、②と③ができます。"],["−OH の炭素の両側は C 3 個ずつで同じ → 不斉炭素ではない","ヒドロキシ基の炭素から見ると、環の両側はどちらも炭素3個で同じです。不斉炭素原子ではありません。"],["①+③ を同時に生じる X はない → Y は ② と ③","①と③を同時に生じるXはありません。Yは②と③で、ジカルボン酸の中で最も分子量が小さいのは、マロン酸です。"]],"問6 マロン酸 HOOC−CH₂−COOH","問6の答えは、マロン酸です。",function(ts){var o='';
   o+=OCT(400,140,[],{0:"OH",4:"OH"},ts[1],28,{fs:15})+TX(470,82,"X",ts[1],22,C.rd);
   o+=AR(330,140,232,140,ts[1]+.8,C.bl,3)+AR(470,140,568,140,ts[1]+.8,C.bl,3)+TX(282,128,"− 2H₂O",ts[1]+.8,14,C.bl)+TX(518,128,"− 2H₂O",ts[1]+.8,14,C.bl);
   o+=OCT(140,140,[0,3],{},ts[1]+1.2,28,{fs:14})+TX(140,84,"②",ts[1]+1.2,22,C.rd)+OCT(660,140,[0,4],{},ts[1]+1.4,28,{fs:14})+TX(660,84,"③",ts[1]+1.4,22,C.rd);
   o+=TX(400,236,"OH の C から見て、左回りも右回りも C 3 個 → 不斉炭素なし",ts[2],15,C.or);
   return o;}),
  SC("答え",[["問1 質量モル濃度・モル凝固点降下・過冷却 ・ 問2 5.0 K·kg/mol","問1と問2の答えです。"],["問3 C₄H₈O ・ 問4 C₈H₁₆O₂ ・ 問5 水素 0.896 L、水上置換","問3から問5の答えです。"],["問6 マロン酸 ・ 問7 1,5 位に −OH をもつ八員環","問6はマロン酸、問7は、炭素8個の環の、向かい合う位置にヒドロキシ基をもつアルコールです。"]],null,null,function(ts){return OCT(250,145,[],{0:"OH",4:"OH"},ts[2],30,{fs:15})+TX(540,130,"X",ts[2],26,C.rd)+TX(540,162,"シクロオクタン-1,5-ジオール",ts[2]+.3,16,C.or)+TX(540,188,"1 位と 5 位に 第二級の −OH",ts[2]+.5,14,"var(--muted)");})
 ]}};
})();

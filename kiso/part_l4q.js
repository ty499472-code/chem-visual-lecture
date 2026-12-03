/* ========== 第4回 問題ページ(ドリル / 基礎問 / 発展問) ==========
   各問題は1場面: 問題文と選択肢 → 考える時間 → 答えと、図による解説 */
function pqBox(x,y,w,h,kind,d,col){
  var q=G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(kind==="l"?'#EAF3F9':'none')+';stroke:var(--ink);stroke-width:2"/>'),i,c=col||"#9DB7E8";
  if(kind==="s")for(i=0;i<9;i++)q+=ptc(x+w*.2+(i%3)*w*.3,y+h*.22+Math.floor(i/3)*h*.28,6,c,d+.2,1.3,1,.12+(i%3)*.02);
  if(kind==="l")for(i=0;i<8;i++)q+=ptc(x+w*.18+(i%4)*w*.22,y+h*.52+Math.floor(i/4)*h*.26,6,c,d+.2,(i%2?w*.09:-w*.09),(i%3?6:-6),.5+(i%3)*.12);
  if(kind==="g")[[.18,.22],[.8,.2],[.2,.78],[.8,.8],[.5,.15],[.5,.85]].forEach(function(p,k){q+=ptc(x+w*p[0],y+h*p[1],6,c,d+.2+k*.04,(p[0]<.5?1:-1)*w*(.3+.1*(k%3)),(p[1]<.5?1:-1)*h*(.3+.08*(k%2)),.7+(k%3)*.12);});
  return q;
}
function pq(o){
  var qcap=o.cap||o.q.replace("|",""),r=Math.max(10,Math.ceil(qcap.length/5)+3),d=r+Math.ceil(o.ac.length/5)+4,L="アイウエ";
  return {d:d,r:r,caps:[[0,qcap],[r,o.ac]],svg:function(){
    var s=cardR(24,36,752,66,.3),i;
    o.q.split("|").forEach(function(t,k){s+=tt(44,64+k*26,t,.5,17,"nm","start");});
    o.opts.forEach(function(t,i){var y=124+i*40,dd=1+i*.5;
      s+=G(dd,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:var(--surface);stroke:var(--line);stroke-width:1.5"/>')+tt(46,y+22,L.charAt(i)+"  "+t,dd,15,"nm","start");
      if(i===o.ans)s+=G(r,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(386,y+24,"○",r,20,"hv","end");});
    s+=o.fig(r);
    return s;}};
}
/* ---- ドリル ---- */
var L4D=[
{d:6,caps:[[0,"第4回のドリルです。短い問題で、用語を確かめましょう。問題を見て、答えを考えてから、解説を見てください。"]],svg:title1("第4回 ドリル")},
pq({k:"ドリル 1/6",q:"固体が液体になる変化の名称は?",opts:["融解","凝固","蒸発"],ans:0,ac:"答えは、ア、融解です。固体が液体になる変化が融解、その逆が凝固です。",
 fig:function(r){return pqBox(430,140,130,110,"s",.6)+pqBox(640,140,130,110,"l",.6)+tt(495,132,"固体",.6,15,"nm")+tt(705,132,"液体",.6,15,"nm")+arr1(570,195,632,.8)+ko(r,tt(601,184,"?",.8,26,"hv"))+tt(601,184,"融解",r,18,"hv");}}),
pq({k:"ドリル 2/6",q:"液体が気体になる変化の名称は?",opts:["凝縮","蒸発","昇華"],ans:1,ac:"答えは、イ、蒸発です。液体が気体になる変化が蒸発、その逆が凝縮です。",
 fig:function(r){return pqBox(430,140,130,110,"l",.6)+pqBox(640,140,130,110,"g",.6)+tt(495,132,"液体",.6,15,"nm")+tt(705,132,"気体",.6,15,"nm")+arr1(570,195,632,.8)+ko(r,tt(601,184,"?",.8,26,"hv"))+tt(601,184,"蒸発",r,18,"hv");}}),
pq({k:"ドリル 3/6",q:"固体が、液体にならずに直接気体になる変化の名称は?",opts:["融解","昇華","凝華"],ans:1,ac:"答えは、イ、昇華です。ドライアイス、ヨウ素、ナフタレンが、昇華しやすい物質です。",
 fig:function(r){return pqBox(430,140,130,110,"s",.6)+pqBox(640,140,130,110,"g",.6)+tt(495,132,"固体",.6,15,"nm")+tt(705,132,"気体",.6,15,"nm")+G(.8,'<path d="M495 136 C495 70 705 70 705 134" style="stroke:var(--flame);stroke-width:3;fill:none"/><path d="M705 138 L698 124 L712 124Z" style="fill:var(--flame)"/>')+ko(r,tt(601,86,"?",.8,24,"hv"))+tt(601,86,"昇華",r,18,"hv")+tt(600,285,"ドライアイス・ヨウ素・ナフタレン",r+3,14,"cl");}}),
pq({k:"ドリル 4/6",q:"0℃は、絶対温度で何 K か?",opts:["0 K","100 K","273 K"],ans:2,ac:"答えは、ウ、273 K です。絶対温度は、セルシウス温度に 273 を足して求めます。",
 fig:function(r){var s="",R=[[150,"100℃","373 K"],[210,"0℃","273 K"],[280,"−273℃","0 K"]];
  s+=tt(480,126,"セルシウス温度",.6,14,"mut")+tt(700,126,"絶対温度",.6,14,"mut");
  R.forEach(function(t,i){s+=tt(480,t[0],t[1],.8+i*.3,20,"nm")+arr1(530,t[0]-7,640,1+i*.3);
   if(i===1)s+=ko(r,tt(700,t[0],"?",1.4,22,"hv"))+tt(700,t[0],t[2],r,22,"hv")+G(r,'<rect x="650" y="'+(t[0]-26)+'" width="100" height="38" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>');
   else s+=tt(700,t[0],t[2],r+2+i*.5,20,"cl");});
  s+=tt(585,196,"+273",r,16,"hv");return s;}}),
pq({k:"ドリル 5/6",q:"固体・液体・気体のうち、熱運動が最も激しいのは?",opts:["固体","液体","気体"],ans:2,ac:"答えは、ウ、気体です。気体の粒子は、自由に飛びまわっています。",
 fig:function(r){return pqBox(425,150,100,100,"s",.6)+pqBox(545,150,100,100,"l",.6)+pqBox(665,150,100,100,"g",.6)+tt(475,140,"固体",.6,15,"nm")+tt(595,140,"液体",.6,15,"nm")+tt(715,140,"気体",.6,15,"nm")
  +G(r,'<rect x="660" y="145" width="110" height="110" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(715,284,"最も激しい",r,16,"hv")+tt(475,284,"小さく振動",r+1,13,"cl")+tt(595,284,"すべる",r+1.4,13,"cl");}}),
pq({k:"ドリル 6/6",q:"加熱曲線の平らな部分で、加えた熱は何に使われる?",opts:["温度を上げる","分子間の引力を切る","粒子を小さくする"],ans:1,ac:"答えは、イ、分子間の引力を切るために使われます。だから、状態変化の間は温度が上がりません。",
 fig:function(r){var s="";
  s+=G(.6,'<line x1="440" y1="130" x2="440" y2="270" style="stroke:var(--ink);stroke-width:2.5"/><line x1="440" y1="270" x2="590" y2="270" style="stroke:var(--ink);stroke-width:2.5"/><path d="M450 255 L480 225 L540 225 L575 160" style="stroke:var(--ink);stroke-width:4;fill:none;stroke-linecap:round"/>');
  s+=G(r,'<path d="M480 225 L540 225" style="stroke:#2E9E6B;stroke-width:7;fill:none;stroke-linecap:round"/>')+tt(510,212,"平ら",r,14,"hv");
  s+=G(.8,'<circle cx="640" cy="190" r="12" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>')+ko(r+3,G(.8,'<line x1="652" y1="190" x2="728" y2="190" style="stroke:#3F7FD0;stroke-width:3;stroke-dasharray:6 4"/>'))
   +'<g class="trv" style="--d:'+(r+3)+'s;--dur:2s;--mx:28px;--my:0px">'+G(.8,'<circle cx="740" cy="190" r="12" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>')+'</g>';
  s+=flameIc(640,262,.8,"#F0A040",r,1)+flameIc(700,262,.8,"#F0A040",r+.3,1)+tt(690,292,"熱 → 引力を切る",r+1,15,"hv");
  return s;}})
];
/* ---- 基礎問 ---- */
var L4B=[
{d:6,caps:[[0,"第4回の基礎問です。標準的な問題を、図と一緒に考えます。"]],svg:title1("第4回 基礎問")},
pq({k:"基礎問 1/4",q:"身近な現象と、状態変化の名称の組み合わせとして、|正しいものを1つ選びなさい。",cap:"身近な現象と、状態変化の名称の組み合わせとして、正しいものを1つ選びます。ア、冷たいコップに水滴がつくのは、蒸発。イ、濡れた洗濯物が乾くのは、蒸発。ウ、ドライアイスが小さくなるのは、融解。エ、池の氷がとけるのは、凝固です。",
 opts:["コップに水滴がつく:蒸発","洗濯物が乾く:蒸発","ドライアイスが縮む:融解","池の氷がとける:凝固"],ans:1,ac:"答えは、イです。洗濯物の水は、液体から気体になるので、蒸発です。アは気体から液体なので凝縮、ウは固体から気体なので昇華、エは固体から液体なので融解です。",
 fig:function(r){var s=pqBox(430,130,80,60,"s",.6)+pqBox(560,130,80,60,"l",.6)+pqBox(690,130,80,60,"g",.6)+tt(470,122,"固体",.6,14,"nm")+tt(600,122,"液体",.6,14,"nm")+tt(730,122,"気体",.6,14,"nm");
  s+=G(r,'<path d="M640 160 L684 160" style="stroke:#1E9E5A;stroke-width:4"/><path d="M690 160 L678 153 L678 167Z" style="fill:#1E9E5A"/>')+tt(662,148,"蒸発",r,15,"hv");
  [["ア  水滴 = 気体→液体 = 凝縮",218],["ウ  縮む = 固体→気体 = 昇華",244],["エ  とける = 固体→液体 = 融解",270]].forEach(function(t,i){s+=tt(430,t[1],t[0],r+1+i*1.2,14,"cl","start");});
  return s;}}),
pq({k:"基礎問 2/4",q:"図の加熱曲線で、液体と気体が混じっている部分は?",cap:"図は、氷を加熱したときの加熱曲線です。液体と気体が混じっている部分はどこか、選びます。",
 opts:["B","C","D","E"],ans:2,ac:"答えは、ウ、Dです。Dは100℃で温度が一定の部分で、水と水蒸気が混じっています。Bは氷と水が混じっている部分、CとEは、温度が上がっている部分です。",
 fig:function(r){var s=G(.6,'<line x1="430" y1="130" x2="430" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="430" y1="290" x2="770" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><path d="M440 270 L480 240 L550 240 L610 160 L690 160 L750 105" style="stroke:var(--ink);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  [["A",452,236],["B",515,262],["C",562,190],["D",650,184],["E",734,150]].forEach(function(t,i){s+=tt(t[1],t[2],t[0],1+i*.3,20,"hv");});
  s+=G(r,'<path d="M610 160 L690 160" style="stroke:#2E9E6B;stroke-width:8;fill:none;stroke-linecap:round"/>')+tt(650,206,"水 + 水蒸気",r,15,"hv")+tt(636,140,"100℃",r+.5,14,"cl");
  return s;}}),
pq({k:"基礎問 3/4",q:"27℃を絶対温度で表すと、何 K か?",opts:["246 K","273 K","300 K","327 K"],ans:2,ac:"答えは、ウ、300 K です。T = t + 273 なので、27 + 273 = 300 K です。",
 fig:function(r){var s="";
  s+=G(.8,'<rect x="430" y="170" width="246" height="34" style="fill:#CBD6D0;stroke:var(--ink);stroke-width:1.5"/>')+tt(553,193,"0℃ = 273 K",.9,16,"nm");
  s+=G(1.4,'<rect x="676" y="170" width="24" height="34" style="fill:#7FA2E8;stroke:var(--ink);stroke-width:1.5"/>')+tt(688,160,"27℃",1.5,15,"hv");
  s+=G(r,'<path d="M430 218 L430 228 L700 228 L700 218" style="stroke:#1E9E5A;stroke-width:3;fill:none"/>')+tt(565,256,"273 + 27 = 300 K",r,22,"hv");return s;}}),
pq({k:"基礎問 4/4",q:"同じ温度の気体では、すべての粒子が同じ速さで動いている。|この記述は、正しいか、誤りか。",opts:["正しい","誤り"],ans:1,ac:"答えは、イ、誤りです。同じ温度でも、速い粒子もあれば、遅い粒子もあります。温度は、粒子の運動の平均で決まります。",
 fig:function(r){var s=G(.6,'<rect x="440" y="130" width="320" height="150" rx="8" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  [[470,160,60,50,.35,"#E8651A"],[530,250,50,-40,.45,"#9DB7E8"],[600,160,10,8,.9,"#9DB7E8"],[640,240,70,-60,.4,"#E8651A"],[700,170,-30,40,.6,"#9DB7E8"],[500,210,6,6,1.0,"#9DB7E8"],[720,250,-8,-6,1.0,"#9DB7E8"]].forEach(function(p,i){s+=ptc(p[0],p[1],7,p[5],.8+i*.05,p[2],p[3],p[4]);});
  s+=tt(600,306,"速い粒子も、遅い粒子も、混じっている",r,15,"hv")+G(r,'<rect x="430" y="122" width="340" height="166" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3"/>');return s;}})
];
/* ---- 発展問 ---- */
var L4A=[
{d:6,caps:[[0,"第4回の発展問です。理由まで考える問題に挑戦しましょう。"]],svg:title1("第4回 発展問")},
pq({k:"発展問 1/3",q:"水の蒸発熱は、融解熱よりずっと大きい。その理由として、|最も適当なものはどれか。",cap:"水の蒸発熱は、融解熱よりずっと大きくなっています。その理由として、最も適当なものを選びます。",
 opts:["蒸発では、引力をほとんど断ち切るから","融解では、分子が動けないから","蒸発では、温度が上がるから"],ans:0,ac:"答えは、アです。融解では、分子は引力でつながったまま、動けるようになるだけです。蒸発では、分子が1個ずつバラバラに離れるので、引力をほとんど断ち切る熱が必要になります。",
 fig:function(r){var s="";
  s+=tt(430,150,"融解熱  6.01 kJ/mol",.8,15,"nm","start")+ptc(446,176,8,"#9DB7E8",.9,1.5,1,.15)+ptc(486,176,8,"#9DB7E8",.9,1.5,1,.15)+G(.9,'<line x1="454" y1="176" x2="478" y2="176" style="stroke:#3F7FD0;stroke-width:3;stroke-dasharray:5 3"/>')+G(r,'<rect x="520" y="166" width="27" height="20" style="fill:#7FA2E8;stroke:var(--ink);stroke-width:1.5"/>');
  s+=tt(430,230,"蒸発熱  40.7 kJ/mol",1.4,15,"nm","start")+ptc(446,258,8,"#9DB7E8",1.5,1.5,1,.15)+ptc(570,258,8,"#9DB7E8",1.5,1.5,1,.15)+G(r,'<rect x="600" y="248" width="170" height="20" style="fill:#E8651A;stroke:var(--ink);stroke-width:1.5"/>')+tt(515,296,"引力が切れて、はなれる",r+1,13,"cl");
  s+=tt(690,290,"約7倍",r+1.5,18,"hv");return s;}}),
pq({k:"発展問 2/3",q:"香水のにおいは、夏と冬では、どちらが速く部屋に広がるか。|その理由とともに選びなさい。",cap:"香水のにおいは、夏と冬のどちらが速く部屋に広がるか、理由とともに選びます。",
 opts:["夏。高温ほど熱運動が激しいから","冬。低温ほど粒子が軽いから","差はない"],ans:0,ac:"答えは、アです。高温では、粒子の熱運動が激しくなり、拡散が速く進みます。",
 fig:function(r){var s=pqBox(430,150,150,110,"n",.6)+pqBox(620,150,150,110,"n",.6)+tt(505,140,"冬(低温)",.6,15,"nm")+tt(695,140,"夏(高温)",.6,15,"nm");
  for(var i=0;i<5;i++){s+=ptc(446,175+i*17,6,"#C69B5E",1+i*.1,12+i%2*6,8,1.2)+ptc(636,175+i*17,6,"#C69B5E",1+i*.1,100,(i%2?30:-30),.5+i*.05);}
  s+=G(r,'<rect x="612" y="144" width="166" height="122" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(695,290,"速く広がる",r,17,"hv");return s;}}),
pq({k:"発展問 3/3",q:"−300℃という温度は存在するか。理由とともに選びなさい。",opts:["存在する。極低温の物質で使う","存在しない。−273℃が下限だから","存在する。0 K より低い"],ans:1,ac:"答えは、イです。−273℃が0 K、絶対零度で、熱運動が停止するとみなされる温度です。これより低い温度は存在しません。",
 fig:function(r){var s=G(.6,'<line x1="470" y1="130" x2="470" y2="260" style="stroke:var(--ink);stroke-width:4"/><line x1="450" y1="260" x2="490" y2="260" style="stroke:#C8203F;stroke-width:4"/>')+tt(500,138,"0℃ = 273 K",.8,15,"nm","start")+tt(500,266,"−273℃ = 0 K",1,15,"hv","start")
  +G(r,'<path d="M455 292 L485 312 M485 292 L455 312" style="stroke:#C8203F;stroke-width:4;fill:none"/>')+tt(500,308,"−300℃ は存在しない",r,15,"cl","start");
  s+=G(.6,'<rect x="640" y="140" width="130" height="110" rx="8" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  for(var i=0;i<6;i++)s+=ko(r+2,ptc(655+(i%3)*45,165+Math.floor(i/3)*55,7,"#9DB7E8",.8+i*.05,3,2,.2))+G(r+2,'<circle cx="'+(655+(i%3)*45)+'" cy="'+(165+Math.floor(i/3)*55)+'" r="7" style="fill:#9DB7E8;stroke:var(--ink);stroke-width:1.4"/>');
  s+=tt(705,276,"粒子の運動が止まる",r+2.4,13,"cl");return s;}})
];
(function(){[L4D,L4B,L4A].forEach(function(A){A.forEach(function(sc,i){if(i>0)addHd2(A,i,[[0,sc.r,"問題"],[sc.r,sc.d,"解説"]]);});});})();

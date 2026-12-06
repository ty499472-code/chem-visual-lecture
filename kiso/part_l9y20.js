/* ========== 第20回 身近な化学(合金と高分子) ========== */
var CN19={C:"#9AA0A6",O:"#F0875A",H:"#F4F4F0"};
function at19(x,y,lab,t,r,col){r=r||10;col=col||CN19[lab]||"#fff";return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" style="font:700 '+Math.round(r*1.1)+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}
function bd19(x1,y1,x2,y2,t,dbl,col){var a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*3,ny=Math.cos(a)*3,s='stroke:'+(col||"var(--ink)")+';stroke-width:2';return G(t,dbl?'<path d="M'+(x1+nx)+' '+(y1+ny)+' L'+(x2+nx)+' '+(y2+ny)+' M'+(x1-nx)+' '+(y1-ny)+' L'+(x2-nx)+' '+(y2-ny)+'" style="'+s+'"/>':'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="'+s+'"/>');}
function coin19(cx,cy,r,col,txt,t,hole){return G(t,'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:2.4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-6)+'" style="fill:none;stroke:var(--ink);stroke-width:1;opacity:.35"/>'+(hole?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.2)+'" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>':''))+tc12(cx,cy+(hole?r*.62:7),txt,t+.2,hole?15:22,INK13);}
/* ===== 構造式の部品: 結合の長さはどれも 28(H−O と同じ)に統一。結合線は原子の下に敷き、C や O の文字に重ならない ===== */
var RA19={C:10,O:10,H:8};
function ln19(x1,y1,x2,y2,dbl,t1,t2){var dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy),ux=dx/l,uy=dy/l,px=-uy*3,py=ux*3;t1=t1||0;t2=t2||0;
  function m(ox,oy){return 'M'+(x1+ux*t1+ox).toFixed(1)+' '+(y1+uy*t1+oy).toFixed(1)+' L'+(x2-ux*t2+ox).toFixed(1)+' '+(y2-uy*t2+oy).toFixed(1)+' ';}
  return '<path d="'+(dbl?m(px,py)+m(-px,-py):m(0,0))+'" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round"/>';}
function A1_(x,y,lab,r){r=r||RA19[lab];var c=lab==="C"?"#9AA0A6":lab==="O"?"#F0875A":"#F4F4F0";
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+c+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" style="font:700 '+Math.round(r*1.1)+'px var(--sans);fill:var(--ink)">'+lab+'</text>';}
/* テレフタル酸の中心部(C_L=xc, C_R=xc+112, 環の中心=xc+56)。L,R: 両端の −OH をつけるか */
function acid19(xc,L,R){var b="",a="",k,cx=xc+56,P=[];
  for(k=0;k<6;k++)P.push([cx+28*Math.cos(k*Math.PI/3),28*Math.sin(k*Math.PI/3)]);
  b+=ln19(xc,0,P[3][0],0)+ln19(P[0][0],0,xc+112,0)+ln19(xc,0,xc,-28,true)+ln19(xc+112,0,xc+112,-28,true);
  for(k=0;k<6;k++){var p=P[k],q=P[(k+1)%6];b+=ln19(p[0],p[1],q[0],q[1]);
    if(k%2===0){var mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=cx-mx,dy=0-my,dl=Math.sqrt(dx*dx+dy*dy),ox=dx/dl*5.5,oy=dy/dl*5.5;b+=ln19(p[0]+ox+(q[0]-p[0])*.2,p[1]+oy+(q[1]-p[1])*.2,q[0]+ox-(q[0]-p[0])*.2,q[1]+oy-(q[1]-p[1])*.2);}}
  [1,2,4,5].forEach(function(k){var p=P[k],u=[Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3)];b+=ln19(p[0],p[1],p[0]+u[0]*28,p[1]+u[1]*28);a+=A1_(+(p[0]+u[0]*28).toFixed(1),+(p[1]+u[1]*28).toFixed(1),"H");});
  P.forEach(function(p){a+=A1_(+p[0].toFixed(1),+p[1].toFixed(1),"C",9);});
  a+=A1_(xc,0,"C")+A1_(xc,-28,"O")+A1_(xc+112,0,"C")+A1_(xc+112,-28,"O");
  var o=b+a;if(L)o=ohL19(xc-28,xc)+o;if(R)o=o+ohR19(xc+140,xc+112);return o;}
/* 右の −OH(O の位置 xo、つなぐ C は xc)/ 左の −OH */
function ohR19(xo,xc){return ln19(xc,0,xo,0,false,10,0)+ln19(xo,0,xo+28,0)+A1_(xo,0,"O")+A1_(xo+28,0,"H");}
function ohL19(xo,xc){return ln19(xc,0,xo,0,false,10,0)+ln19(xo,0,xo-28,0)+A1_(xo,0,"O")+A1_(xo-28,0,"H");}
/* エチレングリコールの中心部(O_L=xo, C=xo+28,xo+56, O_R=xo+84)。hl: 左端の H,hr: 右端の H */
function glyc19(xo,hl,hr){var b=ln19(xo,0,xo+28,0)+ln19(xo+28,0,xo+56,0)+ln19(xo+56,0,xo+84,0),a="";
  [xo+28,xo+56].forEach(function(x){b+=ln19(x,0,x,-28)+ln19(x,0,x,28);a+=A1_(x,-28,"H")+A1_(x,28,"H");});
  if(hl){b+=ln19(xo,0,xo-28,0);a+=A1_(xo-28,0,"H");}if(hr){b+=ln19(xo+84,0,xo+112,0);a+=A1_(xo+112,0,"H");}
  a+=A1_(xo,0,"O")+A1_(xo+28,0,"C")+A1_(xo+56,0,"C")+A1_(xo+84,0,"O");return b+a;}
/* 部品どうしのつなぎ目(原子の縁から縁まで) */
function jn19(x1,x2){return ln19(x1,0,x2,0,false,10,10);}
function zm19(ts,s0,s1,inner,dur){return '<g class="zm" style="--d:'+ts+'s;--s0:'+s0+';--s1:'+s1+';--dur:'+(dur||1.6)+'s">'+inner+'</g>';}
function mv19(ts,dx,dur,inner){return '<g class="tr1" style="--mx:'+(-dx)+'px;--my:0px;--dur:'+dur+'s;--d:'+ts+'s">'+inner+'</g>';}
function ov19(x1,x2,t,t2){return G(t,ko(t2,'<rect x="'+x1+'" y="-24" width="'+(x2-x1)+'" height="48" rx="24" style="fill:none;stroke:'+RD13+';stroke-width:2.4;stroke-dasharray:5 4"/>'));}
function wat19(x,t,lab){return G(t,'<g class="tr1" style="--mx:34px;--my:-62px;--dur:3s;--d:'+t+'s">'+ko(t+4.5,'<circle cx="'+x+'" cy="0" r="15" style="fill:#CFE8F7;stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="4" text-anchor="middle" style="font:700 12px var(--sans)">H₂O</text>')+'</g>');}
var L20=[
{d:6,caps:[[0,"第20回は、身近な化学です。合金と、PET などの高分子を、見ていきましょう。"]],svg:title1("合金・高分子・PET")},
/* 1 合金とは */
{d:58,caps:[[0,"金属に、ほかの金属や炭素などの元素を混ぜて、溶かし合わせたものを、合金といいます。"],[12,"合金にすると、もとの金属にはない性質を、持たせることができます。たとえば、硬くなる、さびにくくなる、融点が変わる、などです。"],[30,"身近な合金は、硬貨です。5円玉は、銅と亜鉛の合金で、黄銅といいます。"],[42,"10円玉は、銅にスズなどを混ぜた、青銅。100円玉は、銅とニッケルの合金で、白銅です。"]],
 svg:function(){var o="";
  o+=chip17(60,46,110,46,"銅 Cu",.6,CU16,17)+tc12(200,76,"+",1,26,INK13)+chip17(228,46,110,46,"亜鉛 Zn",1.2,ZN17,17)+a10(350,69,438,69,2,OR13,3)+tc12(394,56,"溶かし合わせる",2.2,12.5,OR13)+chip17(450,46,150,46,"黄銅(合金)",3,"#D9B44A",17);
  o+=pill13(110,118,150,"硬くなる",12,14,RD13)+pill13(325,118,150,"さびにくくなる",16,14,BL13)+pill13(540,118,150,"融点が変わる",20,14,OR13);
  o+=coin19(160,212,48,"#E3C25A","5",30,true)+tc12(160,282,"5円玉",30.2,15,INK13)+tc12(160,302,"黄銅 Cu + Zn",30.4,13,"var(--muted)");
  o+=coin19(400,212,48,"#B5651D","10",42,false)+tc12(400,282,"10円玉",42.2,15,INK13)+tc12(400,302,"青銅 Cu + Sn など",42.4,13,"var(--muted)");
  o+=coin19(640,212,48,"#D3D8DD","100",46,false)+tc12(640,282,"100円玉",46.2,15,INK13)+tc12(640,302,"白銅 Cu + Ni",46.4,13,"var(--muted)");
  return o;}},
/* 2 主な合金 */
{d:78,caps:[[0,"身のまわりで、使われている合金を、見ていきます。"],[6,"ステンレス鋼は、鉄に、クロムやニッケルを混ぜた合金で、さびにくく、食器や流し台に使われます。"],[18,"ジュラルミンは、アルミニウムに、銅やマグネシウムを混ぜた合金で、軽くて強いので、航空機に使われます。"],[30,"黄銅は、銅と亜鉛の合金で、加工しやすく、金管楽器に使われます。青銅は、銅とスズの合金で、硬く、銅像などに使われます。"],[46,"白銅は、銅とニッケルの合金で、銀色をしています。はんだは、スズなどの合金で、融点が低く、金属の接合に使われます。"],[62,"形状記憶合金は、ニッケルとチタンの合金、水素吸蔵合金は、水素を出し入れできる合金です。"]],
 svg:function(){var A=[["ステンレス鋼","Fe + Cr + Ni","さびにくい(食器・流し台)","#8E9AA6",6],["ジュラルミン","Al + Cu + Mg","軽くて強い(航空機)","#B7C4D1",18],["黄銅(真鍮)","Cu + Zn","加工しやすい(金管楽器)","#D9B44A",30],["青銅","Cu + Sn","硬い(銅像・10円玉)","#B5651D",36],["白銅","Cu + Ni","銀色(100円玉)","#C8CDD2",46],["はんだ","Sn + Pb など","融点が低い(接合)","#9AA7B5",52],["形状記憶合金","Ni + Ti","熱で形が復元(メガネ枠)","#7FB3A5",62],["水素吸蔵合金","La + Ni など","H₂ を出し入れ(電池)","#8A6FD0",67]],o="";
  A.forEach(function(a,i){var x=i%2?410:20,y=44+Math.floor(i/2)*68,t=a[4];o+=G(t,'<rect x="'+x+'" y="'+y+'" width="370" height="60" rx="10" class="card"/><rect x="'+x+'" y="'+y+'" width="12" height="60" rx="5" style="fill:'+a[3]+';stroke:var(--ink);stroke-width:1.2"/>')+tc12(x+26,y+26,a[0],t+.2,16,INK13,"start")+tc12(x+26,y+48,a[1],t+.3,13,"var(--muted)","start")+tc12(x+150,y+37,a[2],t+.5,13,INK13,"start");});
  return o;}},
/* 3 性質のしくみ */
{d:60,caps:[[0,"合金で、性質が変わるしくみを、3つの例で見ましょう。"],[6,"ステンレス鋼は、鉄にクロムを混ぜた合金です。表面に、クロムの酸化被膜ができて、内部を守るので、さびにくくなります。第17回の、不動態と同じ考え方です。"],[26,"はんだは、スズと鉛などの合金で、純粋なスズや鉛より、融点が低くなります。そのため、低い温度で融けて、金属の接合に使えます。"],[44,"形状記憶合金は、ニッケルとチタンの合金で、曲げても、加熱すると、もとの形にもどります。"]],
 svg:function(){var o="";
  o+=G(.6,'<rect x="20" y="44" width="240" height="262" rx="12" class="card"/><rect x="275" y="44" width="250" height="262" rx="12" class="card"/><rect x="540" y="44" width="240" height="262" rx="12" class="card"/>');
  o+=tc12(140,70,"ステンレス鋼",6,16,INK13)+G(8,'<rect x="50" y="130" width="180" height="90" rx="4" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:1.8"/>')+G(14,'<rect x="50" y="130" width="180" height="9" style="fill:#4FB6A0"/>')+tc12(140,120,"Cr の酸化被膜",14.2,14,"#2E8F7B")+tc12(140,180,"Fe + Cr + Ni",8.4,15,"#fff")+tc12(140,254,"酸化被膜が内部を守る",20,13.5,INK13)+tc12(140,278,"= 不動態のはたらき",20.4,13.5,INK13);
  var H=function(v){return v*.42;};
  o+=tc12(400,70,"はんだ",26,16,INK13)+G(28,'<rect x="305" y="'+(270-H(232))+'" width="46" height="'+H(232)+'" style="fill:'+ZN17+';stroke:var(--ink);stroke-width:1.4"/><rect x="379" y="'+(270-H(327))+'" width="46" height="'+H(327)+'" style="fill:#7B828A;stroke:var(--ink);stroke-width:1.4"/>')+G(36,'<rect x="453" y="'+(270-H(183))+'" width="46" height="'+H(183)+'" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(328,288,"Sn",28.2,14,INK13)+tc12(402,288,"Pb",28.4,14,INK13)+tc12(476,288,"はんだ",36.2,13,INK13)+tc12(328,262-H(232),"232℃",28.6,12.5,INK13)+tc12(402,262-H(327),"327℃",28.8,12.5,INK13)+tc12(476,262-H(183),"約183℃",36.4,12.5,OR13)+G(38,'<path d="M502 140 v40" style="stroke:'+OR13+';stroke-width:0"/>')+tc12(400,102,"混ぜると融点が下がる",40,13.5,OR13);
  o+=tc12(660,70,"形状記憶合金",44,16,INK13)+ko(52,G(46,'<path d="M590 250 C600 170 620 150 640 190 C655 220 675 140 730 130" style="fill:none;stroke:#7FB3A5;stroke-width:8;stroke-linecap:round"/>'))+G(52,'<path d="M590 220 L730 150" style="fill:none;stroke:#7FB3A5;stroke-width:8;stroke-linecap:round"/>')+tc12(660,288,"曲げる → 加熱 → もとの形",46,13,INK13)+G(50,'<path d="M660 262 C640 245 650 232 660 238 C670 232 680 245 660 262 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(618,110,"曲げた形",46.2,12.5,"var(--muted)")+G(52,tc12(690,122,"加熱でもとの形",52.2,12.5,OR13));
  return o;}},
/* 4 高分子とは */
{d:66,caps:[[0,"次は、高分子です。分子量が、約1万以上の、非常に大きな分子を、高分子化合物といいます。"],[12,"小さな分子が、たくさん、つながってできます。もとになる小さな分子を単量体、できた高分子を重合体といいます。"],[28,"単量体をつなげて、高分子にする反応を、重合といいます。つながった数 n を、重合度といいます。"],[42,"高分子の分子量は、繰り返し単位の式量 × n で求められます。"],[52,"ポリエチレンや PET のような、人工的につくった高分子を、合成高分子、デンプンやタンパク質のように、自然界にあるものを、天然高分子といいます。"]],
 svg:function(){var o="",i,X=function(i){return 70+i*84;};
  for(i=0;i<9;i++)o+=G(2+i*.4,'<g class="mv" style="--mx:0px;--my:'+(i%2?5:-5)+'px;--dur:2.4s;--d:'+(2+i*.3)+'s"><rect x="'+(X(i)-17)+'" y="96" width="34" height="34" rx="8" style="fill:'+["#E8793B","#3F7FD0","#3FA57A"][i%3]+';stroke:var(--ink);stroke-width:1.6"/></g>');
  o+=tc12(400,70,"単量体(モノマー) × n 個",8,15,INK13)+G(12,'<path d="M60 150 H740" style="stroke:var(--line);stroke-width:1.4;stroke-dasharray:4 3"/>');
  o+=G(28,a10(400,150,400,172,28,OR13,3))+tc12(480,168,"重合",28.2,15,OR13);
  for(i=0;i<9;i++)o+=G(30+i*.3,'<rect x="'+(X(i)-17)+'" y="186" width="34" height="34" rx="8" style="fill:'+["#E8793B","#3F7FD0","#3FA57A"][i%3]+';stroke:var(--ink);stroke-width:1.6"/>')+(i<8?G(32+i*.3,'<path d="M'+(X(i)+17)+' 203 H'+(X(i+1)-17)+'" style="stroke:var(--ink);stroke-width:4"/>'):"");
  o+=tc12(400,246,"重合体(ポリマー) ・ 重合度 n",34,15,INK13)+G(42,'<rect x="150" y="262" width="500" height="36" rx="18" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,286,"分子量 = 繰り返し単位の式量 × n",42.2,17,OR13);
  o+=G(52,tc12(180,324,"合成高分子: ポリエチレン・PET など",52,13,INK13)+tc12(600,324,"天然高分子: デンプン・タンパク質など",54,13,INK13));
  return o;}},
/* 5 付加重合(ポリエチレン) */
{d:70,caps:[[0,"エチレン CH₂=CH₂ のように、二重結合をもつ分子が、二重結合を開いて、次々とつながる重合を、付加重合といいます。"],[16,"エチレンが n 個つながると、ポリエチレンになります。"],[28,"炭素どうしが、一重結合で、鎖のようにつながり、各 C に、H が2個ずつ、ついています。"],[42,"式で書くと、n CH₂=CH₂ → (−CH₂−CH₂−)n。かっこの中が、繰り返し単位です。"],[56,"繰り返し単位の式量は 28 なので、分子量は 28n です。"]],
 svg:function(){var o="",i,k;
  [150,400,650].forEach(function(cx,j){var y=76,t=2+j*.8;o+=bd19(cx-22,y,cx+22,y,t,true);[[cx-22,y,-14,-22],[cx-22,y,-14,22],[cx+22,y,14,-22],[cx+22,y,14,22]].forEach(function(h){o+=bd19(h[0],h[1],h[0]+h[2],h[1]+h[3],t)+at19(h[0]+h[2],h[1]+h[3],"H",t,8);});o+=at19(cx-22,y,"C",t,11)+at19(cx+22,y,"C",t,11);});
  o+=tc12(400,128,"エチレン CH₂=CH₂ (n 個)",4,14,INK13);
  o+=G(16,a10(400,140,400,162,16,OR13,3))+tc12(500,158,"付加重合",16.2,15,OR13)+tc12(300,158,"二重結合が開く",16.4,13,"var(--muted)");
  for(i=0;i<8;i++){var x=150+i*70,t=18+i*.4;if(i<7)o+=bd19(x,214,x+70,214,t);o+=bd19(x,214,x,188,t)+at19(x,188,"H",t,8)+bd19(x,214,x,240,t)+at19(x,240,"H",t,8);}
  for(i=0;i<8;i++)o+=at19(150+i*70,214,"C",18+i*.4,11);
  o+=G(28,'<path d="M104 176 Q92 214 104 252" style="fill:none;stroke:var(--ink);stroke-width:3"/><path d="M696 176 Q708 214 696 252" style="fill:none;stroke:var(--ink);stroke-width:3"/>')+tc12(724,264,"n",28.2,18,OR13)+G(18,'<path d="M60 214 H100 M700 214 H740" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:3 3"/>');
  o+=G(42,'<rect x="100" y="272" width="600" height="38" rx="19" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,298,"n CH₂=CH₂ → (−CH₂−CH₂−)ₙ ・ 分子量 28n",42.2,17,OR13);
  return o;}},
/* 6 付加重合の例 */
{d:50,caps:[[0,"エチレンの H が、ほかの原子や原子団 X に置きかわった、CH₂=CHX も、同じように、付加重合します。"],[12,"X が H なら、ポリエチレン。レジ袋や容器に使われます。X が CH₃ なら、ポリプロピレンで、食品容器などに使われます。"],[28,"X が Cl なら、ポリ塩化ビニルで、水道管などに、X が C₆H₅ なら、ポリスチレンで、発泡スチロールに使われます。"]],
 svg:function(){var R=[["H","ポリエチレン(PE)","袋・容器",12,"#3FA57A"],["CH₃","ポリプロピレン(PP)","食品容器",20,"#3F7FD0"],["Cl","ポリ塩化ビニル(PVC)","水道管",30,"#E8793B"],["C₆H₅","ポリスチレン(PS)","発泡スチロール",36,"#8A6FD0"]],o="";
  o+=G(.6,'<rect x="120" y="46" width="560" height="42" rx="21" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(400,74,"n CH₂=CH–X → (−CH₂−CH(X)−)ₙ",.8,19,OR13);
  R.forEach(function(r,i){var y=104+i*52,t=r[3];o+=cardR(30,y,740,44,t)+G(t,'<rect x="46" y="'+(y+6)+'" width="82" height="32" rx="16" style="fill:'+r[4]+'"/>')+tc12(87,y+28,"X = "+r[0],t+.2,14,"#fff")+tt(150,y+29,r[1],t+.4,17,"nm","start")+tt(480,y+28,r[2],t+.6,15,"cl","start");});
  return o;}},
/* 7 PET: 縮合重合(原料が1つずつ つながっていく) */
{d:116,caps:[[0,"PET は、ポリエチレンテレフタラートの略で、ペットボトルの材料です。"],[8,"原料は、2つあります。テレフタル酸は、両端に、カルボキシ基 −COOH が、1個ずつ、ついています。"],[20,"エチレングリコールは、2価のアルコールで、ヒドロキシ基 −OH が2個、ついています。"],[30,"カルボキシ基の OH と、アルコールの H がとれて、水 H₂O ができます。"],[42,"のこった部分どうしが、結びつきます。こうして、2つの分子が、つながりました。"],[54,"このように、水などの小さな分子がとれながら、つながる重合を、縮合重合といいます。"],[66,"両端に、−COOH と −OH が残っているので、同じ反応が、くり返されます。つぎは、テレフタル酸です。"],[78,"つぎは、エチレングリコール。また、水がとれて、つながります。"],[90,"さらに、テレフタル酸が、つながります。"],[102,"こうして、2つの原料が、交互に、どんどんつながって、長い鎖になります。これが、PET です。"]],
 svg:function(){var o="",DX=130,M="";
  /* ---- はじめの2分子(ここまでは拡大率 1) ---- */
  M+=G(8,acid19(56,true,false)+ko(34,ohR19(196,168)));
  M+=G(20,mv19(36,DX,2.5,glyc19(196+DX,false,false)+ko(34,ln19(168+DX,0,196+DX,0,false,0,10)+A1_(168+DX,0,"H"))+ko(72,ln19(280+DX,0,308+DX,0,false,10,0)+A1_(308+DX,0,"H"))));
  M+=ov19(180,316,30,35.5)+wat19(240,34)+G(38,ko(66,tc12(300,-62,"H₂O がとれる",38,16,RD13,"start")))+G(40,jn19(168,196));
  /* ---- 2つめのテレフタル酸 ---- */
  M+=G(67.5,mv19(74,DX,2.5,acid19(308+DX,false,false)+ko(84,ohR19(448+DX,420+DX))+ko(72,ohL19(280+DX,308+DX))));
  M+=ov19(294,426,69,72.5)+wat19(340,72)+G(77.5,jn19(280,308));
  /* ---- 2つめのエチレングリコール ---- */
  M+=G(79.5,mv19(86,DX,2.5,glyc19(448+DX,false,false)+ko(84,ln19(420+DX,0,448+DX,0,false,0,10)+A1_(420+DX,0,"H"))+ko(96,ln19(532+DX,0,560+DX,0,false,10,0)+A1_(560+DX,0,"H"))));
  M+=ov19(430,566,81,84.5)+wat19(500,84)+G(89.5,jn19(420,448));
  /* ---- 3つめのテレフタル酸 ---- */
  M+=G(91.5,mv19(98,DX,2.5,acid19(560+DX,false,true)+ko(96,ohL19(532+DX,560+DX))));
  M+=ov19(546,690,93,96.5)+wat19(610,96)+G(101.5,jn19(532,560));
  /* 拡大率: 1 → .9 → .78 → .66 → .56 */
  M=zm19(102,1,.8485,zm19(90,1,.8462,zm19(78,1,.8667,zm19(66,1,.9,M))));
  o+='<g transform="translate(30,128)">'+M+'</g>';
  o+=ko(66,tc12(145,128+82,"テレフタル酸",10,14,INK13)+tc12(145,128+100,"(−COOH が2個)",10.2,12,"var(--muted)")+G(22,tc12(430,128+82,"エチレングリコール",22,14,INK13)+tc12(430,128+100,"(−OH が2個)",22.2,12,"var(--muted)")));
  o+=G(54,ko(66,'<rect x="60" y="256" width="680" height="52" rx="12" class="card"/>'+tc12(400,278,"縮合重合: 小さな分子(H₂O)がとれながら つながる",54.2,16,INK13)+tc12(400,300,"付加重合: 二重結合が開いて つながる(とれる分子なし)",56,14,"var(--muted)")));
  o+=G(103,'<rect x="150" y="262" width="500" height="44" rx="12" class="card"/>')+tc12(400,290,"テレフタル酸 と エチレングリコール が 交互につながる",103.4,16,INK13);
  return o;}},
/* 8 PETの構造と用途 */
{d:56,caps:[[0,"PET の繰り返し単位です。この形が、n 個、くり返しつながって、PET の長い鎖になります。"],[14,"繰り返し単位の式量は、192 です。分子量は、192 × n になります。"],[26,"PET は、透明で、軽くて、丈夫なので、ペットボトルに使われます。"],[38,"また、繊維にすると、ポリエステルとよばれ、衣類やフリースに使われます。"]],
 svg:function(){var o="",y=118;
  var u=ln19(0,0,28,0)+ln19(140,0,168,0)+ln19(252,0,280,0)+acid19(28,false,false)+glyc19(168,false,false);
  o+=G(2,'<g transform="translate(260,'+y+')"><path d="M14 -64 Q2 0 14 64" style="fill:none;stroke:var(--ink);stroke-width:3"/><path d="M266 -64 Q278 0 266 64" style="fill:none;stroke:var(--ink);stroke-width:3"/>'+u+'<text x="290" y="72" style="font:700 18px var(--sans);fill:'+OR13+'">n</text></g>');
  o+=G(14,'<rect x="140" y="188" width="320" height="34" rx="17" style="fill:'+OR13+';fill-opacity:.15;stroke:'+OR13+';stroke-width:1.6"/>')+tc12(300,211,"繰り返し単位 C₁₀H₈O₄ = 192",14.2,16,OR13)+G(15,tc12(300,248,"分子量 = 192n",15,18,INK13));
  o+=G(26,'<rect x="40" y="262" width="340" height="50" rx="12" class="card"/>')+tc12(210,284,"ペットボトル",26.2,16,INK13)+tc12(210,304,"透明・軽い・丈夫",26.4,12.5,"var(--muted)")+G(38,'<rect x="420" y="262" width="340" height="50" rx="12" class="card"/>')+tc12(590,284,"繊維(ポリエステル)",38.2,16,INK13)+tc12(590,304,"衣類・フリース",38.4,12.5,"var(--muted)");
  o+=G(26,'<rect x="640" y="62" width="54" height="130" rx="14" style="fill:#CFE8F7;fill-opacity:.7;stroke:var(--ink);stroke-width:2"/><rect x="654" y="48" width="26" height="16" rx="3" style="fill:#3F7FD0;stroke:var(--ink);stroke-width:1.6"/>')+tc12(667,212,"PET",26.2,13,INK13);
  return o;}},
/* 9 熱可塑性と熱硬化性 */
{d:58,caps:[[0,"プラスチックは、熱に対する性質で、2つに分けられます。"],[8,"鎖状の分子が、からみ合っているだけのものは、加熱すると、やわらかくなり、冷やすと、また固まります。これを、熱可塑性樹脂といいます。"],[26,"ポリエチレン、ポリ塩化ビニル、PET などが、あてはまります。"],[34,"鎖どうしが、網目状に、つながっているものは、加熱しても、やわらかくならず、さらに加熱すると、分解します。これを、熱硬化性樹脂といいます。"],[50,"フェノール樹脂などが、あてはまります。"]],
 svg:function(){var o="",i;
  o+=G(.6,'<rect x="20" y="44" width="370" height="262" rx="12" class="card"/><rect x="410" y="44" width="370" height="262" rx="12" class="card"/>')+tc12(205,72,"熱可塑性樹脂",8,17,BL13)+tc12(595,72,"熱硬化性樹脂",34,17,RD13);
  for(i=0;i<5;i++){var y=110+i*24;o+=G(8+i*.3,'<path d="M50 '+y+' q20 -16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" style="fill:none;stroke:#3F7FD0;stroke-width:3;stroke-linecap:round"/>');}
  o+=G(14,'<path d="M320 130 L346 130" style="stroke:'+OR13+';stroke-width:0"/>')+G(16,'<path d="M300 250 C310 232 296 222 308 206 C316 222 326 232 318 250 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(205,262,"加熱 → やわらかくなる(流れる)",16.2,13.5,OR13)+tc12(205,284,"冷やす → 固まる",18,13.5,BL13)+tc12(205,300,"PE・PVC・PET など",26.2,13,"var(--muted)");
  var gx=[440,500,560,620,680,740],gy=[110,148,186];
  gy.forEach(function(y,r){gx.forEach(function(x,c){if(c<5)o+=G(34+r*.3,'<path d="M'+x+' '+y+' H'+(x+60)+'" style="stroke:#E8793B;stroke-width:3"/>');if(r<2)o+=G(35+c*.1,'<path d="M'+x+' '+y+' V'+(y+38)+'" style="stroke:#E8793B;stroke-width:3"/>');o+=G(34,'<circle cx="'+x+'" cy="'+y+'" r="5" style="fill:#E8793B;stroke:var(--ink);stroke-width:1.2"/>');});});
  o+=G(42,'<path d="M570 258 C580 240 566 230 578 214 C586 230 596 240 588 258 Z" style="fill:'+OR13+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(595,276,"加熱してもやわらかくならない",42.2,13.5,OR13)+tc12(595,296,"フェノール樹脂など",50,13,"var(--muted)");
  return o;}},
/* 10 PETのリサイクル */
{d:52,caps:[[0,"使い終わった PET ボトルは、回収して、リサイクルされます。"],[8,"まず、細かく砕いて、フレークにします。これを融かして、繊維やシートにする方法を、マテリアルリサイクルといいます。"],[24,"また、化学反応で、テレフタル酸などの原料にまで、もどす方法を、ケミカルリサイクルといいます。縮合重合の、逆の反応にあたります。"],[40,"原料にもどせば、新品と同じ品質の、PET ボトルを、つくることができます。"]],
 svg:function(){var o="";
  o+=chip17(30,126,130,52,"PET ボトル",.6,"#3F7FD0",17)+a10(164,152,214,152,4,OR13,3)+chip17(218,126,130,52,"粉砕・洗浄",6,CB17,17)+tc12(283,198,"フレーク",6.4,13,"var(--muted)");
  o+=G(10,'<path d="M350 152 L410 90 H452" style="fill:none;stroke:'+BL13+';stroke-width:3;marker-end:url(#ar)"/>')+chip17(456,66,180,48,"マテリアル",10.2,BL13,16)+tc12(546,134,"融かして繊維・シートに",10.4,13,INK13)+G(12,a10(640,90,700,90,12,BL13,3))+chip17(704,66,76,48,"繊維",12.2,"#7FB3A5",15);
  o+=G(24,'<path d="M350 152 L410 216 H452" style="fill:none;stroke:'+RD13+';stroke-width:3;marker-end:url(#ar)"/>')+chip17(456,192,180,48,"ケミカル",24.2,RD13,16)+tc12(546,258,"分解して原料にもどす",24.4,13,INK13)+G(26,a10(640,216,700,216,26,RD13,3))+chip17(704,192,76,48,"原料",26.2,"#E8793B",15);
  o+=G(40,'<path d="M742 244 V292 H90 V186" style="fill:none;stroke:#3FA57A;stroke-width:3;stroke-dasharray:6 4;marker-end:url(#ar)"/>')+tc12(420,284,"原料 → 重合 → 新しい PET ボトル(水平リサイクル)",40.2,14,"#2E8F5B");
  return o;}}
];
addHd2(L20,1,[[0,58,"合金とは"]]);addHd2(L20,2,[[0,78,"おもな合金"]]);addHd2(L20,3,[[0,60,"合金の性質のしくみ"]]);addHd2(L20,4,[[0,66,"高分子とは"]]);addHd2(L20,5,[[0,70,"付加重合"]]);addHd2(L20,6,[[0,50,"付加重合の例"]]);addHd2(L20,7,[[0,76,"PET(縮合重合)"]]);addHd2(L20,8,[[0,56,"PET の構造と用途"]]);addHd2(L20,9,[[0,58,"熱可塑性と熱硬化性"]]);addHd2(L20,10,[[0,52,"PET のリサイクル"]]);
/* 問いかけ: 合金とは の直後 */
askAdd(L20,ask({ans:"原子の大きさがちがうから",q:"純粋な金属より、合金のほうが、一般に硬くなります。|金属の原子の並び方から、その理由を考えましょう。",cap:"純粋な金属より、合金のほうが、一般に硬くなります。金属の原子の並び方から、その理由を考えてみましょう。原子のならんだ層が、ずれにくくなる理由が、ポイントです。",
 ac:"答えは、大きさのちがう原子が混ざって、層のずれを、さまたげるから、です。純粋な金属では、同じ大きさの原子が、規則正しく並び、層がずれやすいので、やわらかくなります。",
 figQ:function(r){var o="",i,j;for(j=0;j<3;j++)for(i=0;i<9;i++)o+=G(.8,'<circle cx="'+(70+i*34+(j==0?18:0))+'" cy="'+(170+j*30)+'" r="15" style="fill:'+CU16+';stroke:var(--ink);stroke-width:1.4"/>');o+=a10(70,142,150,142,1.4,OR13,3)+tc12(250,146,"層がずれる",1.6,14,OR13,"start")+tc12(200,276,"純粋な金属: 同じ大きさの原子",2,14,INK13);return ko(r,o);},
 figA:function(r){var o="",i,j;for(j=0;j<3;j++)for(i=0;i<8;i++){var big=(i*2+j*3)%7==0;o+=G(r,'<circle cx="'+(470+i*34)+'" cy="'+(208+j*34)+'" r="'+(big?19:14)+'" style="fill:'+(big?"#7B828A":CU16)+';stroke:var(--ink);stroke-width:1.4"/>');}
   o+=tc12(40,168,"大きさのちがう原子が、層の間にはさまる",r,16,RD13,"start")+tc12(40,198,"→ 層がずれにくい",r+2,16,INK13,"start")+tc12(40,228,"→ 硬くなる",r+4,16,INK13,"start")+G(r+3,'<path d="M470 184 L560 184" style="stroke:'+RD13+';stroke-width:3;stroke-dasharray:5 4"/><path d="M548 172 l16 12 l-16 12" style="fill:none;stroke:'+RD13+';stroke-width:3"/>')+tc12(640,180,"✕ ずれない",r+3.4,14,RD13);return o;}}),2);
/* 11 まとめ */
L20.push({d:58,caps:[[0,"第20回のまとめです。"],[4,"合金は、金属に、ほかの元素を混ぜて、溶かし合わせたもので、硬くなる、さびにくくなる、融点が変わる、などの性質が出ます。"],[20,"高分子は、小さな分子が、たくさんつながったものです。つなぐ反応を、重合といいます。"],[32,"二重結合が開いてつながるのが、付加重合で、ポリエチレンなどです。小さな分子がとれながらつながるのが、縮合重合で、PET などです。"],[48,"プラスチックには、熱可塑性樹脂と、熱硬化性樹脂があります。"]],
 svg:function(){var R=[["合金","金属 + 他の元素 → 硬い・さびにくい・融点が変わる",4],["高分子","単量体 → 重合体 ・ 分子量 = 繰り返し単位の式量 × n",20],["重合の種類","付加重合: PE など ・ 縮合重合(H₂O がとれる): PET など",32],["プラスチック","熱可塑性(PE・PVC・PET)と 熱硬化性(フェノール樹脂)",48]],o="";
  R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,18,"nm","start")+tt(180,y+32,r[1],r[2]+.5,13.5,"cl","start");});
  o+=pill13(150,296,500,"PET の原料 = テレフタル酸 + エチレングリコール",52,14,OR13);return o;}});
addHd2(L20,L20.length-1,[[0,58,"まとめ"]]);

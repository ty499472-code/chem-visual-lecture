S1=r'''/* 1 金属結合のでき方 */
{d:58,caps:[[0,"金属の原子は価電子を放しやすい性質があります。たとえば、ナトリウムの価電子は1個です。"],[14,"金属の原子がたくさん集まると価電子はもとの原子から離れて、結晶全体を自由に動きまわります。この電子を自由電子といいます。"],[30,"電子を放した原子は陽イオンになります。"],[40,"この金属の陽イオンと自由電子の間の静電気的な引力による結合が、金属結合です。"],[50,"自由電子はどの原子のものでもなく、結晶全体で共有されています。"]],
 svg:function(){var o="",r=rnd(11),i,j,n=0,A="",C="",EL="",sp=60,R0=21,cols=6,rows=3,xs0=250,ys0=110;
  for(j=0;j<rows;j++)for(i=0;i<cols;i++){var x=xs0+i*sp,y=ys0+j*sp,up=(i%2===0),ex=x+16,ey=y+(up?-12:12),lane=up?-18:18;
    A+=ion(x,y,R0,"Na",AC.Na,.5+n*.08,17);
    C+=ion(x,y,R0,"Na⁺",C_CAT,14.6,16);
    var dir=r()<.5?-1:1,avail=dir>0?(572-ex):(ex-228),rx=dir*Math.round(Math.min(230,avail)*(.55+r()*.45)),px=(2.6+r()*2.4).toFixed(2),ph=(r()*1.2).toFixed(2);
    EL+=G(1+n*.08,'<g class="trv" style="--d:14s;--dur:2.6s;--mx:0px;--my:'+lane+'px"><g class="bx" style="--d:16.8s;--px:'+px+'s;--rx:'+rx+'px;--ph:'+ph+'s"><circle cx="'+ex+'" cy="'+ey+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g></g>');n++;}
  o+=G(14.2,'<rect x="215" y="65" width="370" height="210" rx="26" style="fill:rgba(63,127,208,.08);stroke:rgba(63,127,208,.38);stroke-width:1.6"/>');
  o+=ko(14.4,A)+C+EL;
  o+=G(.6,tt(400,38,"ナトリウムの結晶",.6,17,"hv"));
  o+=ko(14,G(.9,'<circle cx="300" cy="326" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/>')+tt(312,331,"価電子(1個)",.9,13,"cl","start"));
  o+=ko(40.5,G(18,'<rect x="215" y="288" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"自由電子 … 結晶全体を 動きまわる",18.4,15,"hv"));
  o+=G(31,'<circle cx="262" cy="326" r="8" style="fill:'+C_CAT+';stroke:var(--ink);stroke-width:1.4"/><circle cx="470" cy="326" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/>')+tt(276,331,"Na⁺ … 金属の陽イオン",31,13,"cl","start")+tt(482,331,"自由電子",31,13,"cl","start");
  o+=G(41,'<rect x="130" y="288" width="540" height="30" rx="15" style="fill:var(--accent);opacity:.18"/>')+tt(400,309,"金属陽イオン と 自由電子 の 静電気的な引力 = 金属結合",41.4,15,"hv");
  return o;}},
'''
S2=r'''/* 2 電気と熱 */
{d:52,caps:[[0,"金属に電圧をかけると自由電子が一方向に動きます。このため、金属は電気をよく通します。これを電気伝導性といいます。"],[16,"また、金属の一部を熱するとそこの自由電子が、激しく動き、熱を全体に運びます。このため、熱もよく伝えます。これを熱伝導性といいます。"],[34,"金属は自由電子が光を反射するので特有の輝きをもちます。これが金属光沢です。"]],
 svg:function(){var sp=60,R0=21,cols=6,rows=3,xs0=250,ys0=110,i,j,k,A="",B="",o="";
  var back=function(t,fill,stroke){return G(t,'<rect x="215" y="65" width="370" height="210" rx="26" style="fill:'+fill+';stroke:'+stroke+';stroke-width:1.6"/>');};
  var lat=function(t,vib){var s="";for(j=0;j<rows;j++)for(i=0;i<cols;i++){var x=xs0+i*sp,y=ys0+j*sp;
    s+=vib?G(t,'<g class="vib" style="--d:'+t+'s;--dur:'+(.1+i*.035).toFixed(2)+'s;--ax:'+(4.4-i*.7).toFixed(1)+'px;--ay:'+(4.4-i*.7).toFixed(1)+'px">'+ion(x,y,R0,"M⁺",C_CAT,0,15)+'</g>'):ion(x,y,R0,"M⁺",C_CAT,t,15);}return s;};
  /* 電気 */
  A+=tt(400,38,"電気を通す(電気伝導性)",.4,17,"hv")+back(.5,"rgba(63,127,208,.08)","rgba(63,127,208,.38)")+lat(.7,false);
  A+=G(1,'<rect x="150" y="70" width="14" height="200" rx="7" style="fill:#E0554F;stroke:var(--ink);stroke-width:1.4"/><rect x="636" y="70" width="14" height="200" rx="7" style="fill:#3F7FD0;stroke:var(--ink);stroke-width:1.4"/>')+tt(157,296,"−",1,26,"hv")+tt(643,296,"+",1,26,"hv");
  for(k=0;k<4;k++)for(i=0;i<3;i++)A+=G(3,'<g class="mv" style="--d:'+(2+k*.45+i*.05).toFixed(2)+'s;--dur:2.4s;--mx:120px;--my:0px"><circle cx="'+(232+i*120)+'" cy="'+(80+k*60)+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g>');
  A+=G(5,'<rect x="215" y="288" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"自由電子が 一方向に動く → 電流",5,15,"hv");
  o+=ko(15.6,A);
  /* 熱 */
  B+=tt(400,38,"熱を伝える(熱伝導性)",16.4,17,"hv");
  B+=G(16.6,'<defs><linearGradient id="hg11b" x1="0" x2="1"><stop offset="0" stop-color="#E8553B" stop-opacity=".5"/><stop offset="1" stop-color="#E8553B" stop-opacity=".02"/></linearGradient></defs><rect x="215" y="65" width="370" height="210" rx="26" style="fill:url(#hg11b);stroke:rgba(232,85,59,.4);stroke-width:1.6"/>');
  B+=lat(16.8,true);
  B+=tt(180,175,"高温",16.8,16,"hv")+tt(620,175,"低温",16.8,16,"hv");
  for(k=0;k<4;k++)for(i=0;i<3;i++)B+=G(18,'<g class="mv" style="--d:'+(18+k*.3).toFixed(2)+'s;--dur:'+(.9+i*.55).toFixed(2)+'s;--mx:'+(110-i*20)+'px;--my:'+((k%2?1:-1)*10)+'px"><circle cx="'+(232+i*120)+'" cy="'+(80+k*60)+'" r="5" style="fill:'+E11+';stroke:var(--ink);stroke-width:1"/></g>');
  B+=G(20,'<rect x="170" y="288" width="460" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,309,"熱いところの 電子が 激しく動いて 熱を運ぶ",20,15,"hv");
  o+=ko(33.4,B);
  /* 光沢 */
  o+=tt(400,38,"金属光沢",34,17,"hv");
  o+=G(34.4,'<defs><linearGradient id="mt11" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAFBFB"/><stop offset=".45" stop-color="#9FAAB1"/><stop offset=".6" stop-color="#EEF1F2"/><stop offset="1" stop-color="#8C979D"/></linearGradient></defs><polygon points="190,196 610,196 650,166 230,166" style="fill:#F4F7F8;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/><rect x="190" y="196" width="420" height="44" rx="4" style="fill:url(#mt11);stroke:var(--ink);stroke-width:1.6"/><polygon points="610,196 650,166 650,210 610,240" style="fill:#8C979D;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"/><polygon points="230,170 330,170 300,194 200,194" style="fill:#fff;opacity:.7"/>');
  o+=G(36,'<line x1="400" y1="176" x2="400" y2="76" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4"/><path d="M140 66 L394 172" style="fill:none;stroke:#F2A81E;stroke-width:4;stroke-linecap:round"/><path d="M394 172 L376 170 L384 154Z" style="fill:#F2A81E"/><path d="M406 172 L660 66" style="fill:none;stroke:#F2A81E;stroke-width:4;stroke-linecap:round;stroke-dasharray:1 0"/><path d="M660 66 L642 68 L650 84Z" style="fill:#F2A81E"/>')+tt(140,56,"入射光",36,15,"hv","start")+tt(660,56,"反射光",37,15,"hv","end");
  o+=G(38,'<rect x="215" y="272" width="370" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(400,293,"自由電子が 光を反射する",38,15,"hv");
  return o;}}
];
/* 3 電気・熱の伝わりやすさ(順位) */
var RANK11={d:48,caps:[[0,"金属の電気の通しやすさ、電気伝導性を、比べてみましょう。"],[8,"いちばん高いのは銀 Ag で、つぎに銅 Cu、金 Au、アルミニウム Al の順です。鉄 Fe はこれらよりずっと低くなります。"],[24,"熱の伝わりやすさ、熱伝導性も同じ順です。銀、銅、金、アルミニウムの順に高くなります。"],[38,"銅は銀の次に電気をよく通し、安いので電線に使われます。"]],
 svg:function(){var o="",D=[["銀 Ag","#C9D3D9",[100,100]],["銅 Cu","#DB8D5E",[95,93]],["金 Au","#EBC84A",[72,74]],["アルミニウム Al","#B0BDC6",[60,55]],["鉄 Fe","#7F8B93",[16,19]]],P=[["電気伝導性",30,2,0],["熱伝導性",420,24,1]];
  P.forEach(function(p){var px=p[1],t0=p[2],k=p[3];
    o+=cardR(px-10,40,370,262,t0-.2)+tt(px+175,74,p[0],t0,19,"hv")+tt(px+175,96,"銀を100とした比",t0+.2,13,"cl");
    D.forEach(function(d,idx){var y=116+idx*34,v=d[2][k],t=t0+(k?0:6)+idx*.6;
      o+=tt(px+116,y+17,d[0],t,14,"nm","end")+G(t,'<rect x="'+(px+124)+'" y="'+y+'" width="204" height="22" rx="11" style="fill:#EEF1F2"/>')+'<rect class="grow" x="'+(px+124)+'" y="'+y+'" width="'+(v*2.04).toFixed(0)+'" height="22" rx="11" style="--d:'+(t+.3).toFixed(1)+'s;fill:'+d[1]+';stroke:var(--ink);stroke-width:1.3"/>'+tt(px+338,y+17,v,t+.6,14,"hv","start");});});
  o+=G(38,'<rect x="170" y="308" width="460" height="28" rx="14" style="fill:var(--accent);opacity:.16"/>')+tt(400,327,"銅は 安くて よく通すので 電線に使われる",38.4,14,"hv");
  return o;}};
L11.splice(3,0,RANK11);
addHd2(L11,3,[[0,999,"電気・熱の伝わりやすさ"]]);
'''
S6=r'''/* 6 見分け方 */
{d:52,caps:[[0,"物質がどの結晶かは次の順で見分けられます。"],[8,"まず、金属元素だけでできていれば、金属結晶です。"],[18,"金属元素と非金属元素の組み合わせなら、イオン結晶です。"],[28,"非金属元素だけなら、分子をつくるかどうかで分かれます。分子をつくれば、分子結晶、つくらなければ、共有結合の結晶です。"],[42,"ダイヤモンドや、二酸化ケイ素は後者です。"]],
 svg:function(){var o="",LC="#5B6B73",bx=function(x,y,w,h,s,t,c){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" style="fill:'+(c||"var(--accent-soft)")+';stroke:var(--ink);stroke-width:1.6"/>')+tt(x+w/2,y+h/2+5,s,t+.2,15,"nm");};
  o+=bx(290,34,180,40,"どんな元素から?",.4);
  o+=line1(380,74,380,100,.8,LC,2.2);
  o+=line1(380,100,150,100,8,LC,2.2)+line1(150,100,150,124,8,LC,2.2)+line1(380,100,380,124,18,LC,2.2)+line1(380,100,620,100,28,LC,2.2)+line1(620,100,620,124,28,LC,2.2);
  o+=bx(60,124,180,42,"金属元素だけ",8.4)+bx(290,124,180,42,"金属 + 非金属",18.4)+bx(530,124,180,42,"非金属だけ",28.4);
  o+=line1(150,166,150,232,10,LC,2.2)+bx(75,232,150,42,"金属結晶",10.4,"#F4C95D");
  o+=line1(380,166,380,232,20,LC,2.2)+bx(305,232,150,42,"イオン結晶",20.4,"#7FCB8E");
  o+=line1(620,166,620,184,29,LC,2.2)+line1(545,184,705,184,29.4,LC,2.2)+line1(545,184,545,232,30,LC,2.2)+line1(705,184,705,232,42,LC,2.2);
  o+=tt(537,214,"分子をつくる",30.4,13,"cl","end")+tt(713,214,"つくらない",42.4,13,"cl","start");
  o+=bx(480,232,130,42,"分子結晶",31,"#7FB6E0")+bx(630,232,150,42,"共有結合の結晶",43,"#E8793B");
  o+=tt(150,298,"Fe ・ Cu ・ Na",11,14,"cl")+tt(380,298,"NaCl ・ MgO",21,14,"cl")+tt(545,298,"CO₂ ・ I₂",32,14,"cl")+tt(705,298,"C ・ SiO₂",44,14,"cl");
  return o;}},
'''
def patch(t):
    if 'RANK11' in t: print('already');return t
    a=t.index('/* 1 金属結合のでき方 */');b=t.index('/* 2 電気と熱 */')
    t=t[:a]+S1+t[b:]
    b=t.index('/* 2 電気と熱 */')
    mark='r+1.6,18,"nm");}}),3);\n'
    e=t.index(mark,b)+len(mark)
    t=t[:b]+S2+t[e:]
    a=t.index('/* 6 見分け方 */');b=t.index('/* 7 まとめ */',a)
    t=t[:a]+S6+t[b:]
    return t
for f in ['/home/claude/chem-all.html','web/content/kiso.js']:
    t=open(f,encoding='utf-8').read();t=patch(t);open(f,'w',encoding='utf-8').write(t);print(f)

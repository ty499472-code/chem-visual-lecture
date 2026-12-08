var alkane=[
 {d:7,caps:[[0,"炭素と水素だけでできていて、炭素どうしが単結合だけでつながった鎖状の化合物を、アルカンといいます。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">炭素どうしが単結合だけの鎖状の炭化水素</text>'+chain(6,70,302,1.8,.25,false));}},
 {d:12,caps:[[0,"炭素が1個のものがメタン、2個がエタン、3個がプロパン、4個がブタンです。"],[6.5,"炭素が1個増えるごとに、CH<sub>2</sub>ぶんだけ大きくなります。"]],
  svg:function(){
    var nm=["メタン","エタン","プロパン","ブタン"],F=["CH_{4}","C_{2}H_{6}","C_{3}H_{8}","C_{4}H_{10}"],o="";
    nm.forEach(function(n,i){
      var yc=55+i*75,d=(.3+i*2.6).toFixed(1);
      o+='<text class="nm fadein" x="30" y="'+(yc+9)+'" style="--d:'+d+'s">'+n+'</text>';
      o+=chain(i+1,220,yc,(+d+.2).toFixed(1),.15,i>0);
      o+='<text class="fx fadein" x="560" y="'+(yc+10)+'" style="--d:'+(+d+.6).toFixed(1)+'s">'+fm(F[i])+'</text>';
      if(i)o+='<text class="plus fadein" x="690" y="'+(yc+8)+'" style="--d:'+(+d+.9).toFixed(1)+'s">'+fm("+ CH_{2}")+'</text>';
    });
    return o;}},
 {d:8,caps:[[0,"炭素の数をnとすると、アルカンの分子式は C<sub>n</sub>H<sub>2n+2</sub> と表せます。"],[4.5,"炭素が4個なら、水素は 2×4+2 で10個です。"]],
  svg:function(){
    var o='<text class="fxl fadein" x="400" y="88" text-anchor="middle" style="--d:.2s">'+fm("C_{n}H_{2n+2}")+'</text>';
    var F=["CH_{4}","C_{2}H_{6}","C_{3}H_{8}","C_{4}H_{10}"],H=[4,6,8,10];
    for(var i=0;i<4;i++){
      var x=30+i*190,d=(1.5+i*.8).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="tile'+(i===3?' hi':'')+'" x="'+x+'" y="140" width="170" height="150" rx="10"/>'+
        '<text class="mono" x="'+(x+85)+'" y="174" text-anchor="middle">n = '+(i+1)+'</text>'+
        '<text class="fx" x="'+(x+85)+'" y="228" text-anchor="middle">'+fm(F[i])+'</text>'+
        '<text class="mono" font-size="15" x="'+(x+85)+'" y="266" text-anchor="middle">H = 2×'+(i+1)+'+2 = '+H[i]+'</text></g>';
    }
    return o;}},
 {d:9,caps:[[0,"C<sub>4</sub>H<sub>10</sub> には、炭素のつながり方が違う2種類があり、たがいに構造異性体といいます。"],[5.5,"炭素が枝分かれしたほうを、2-メチルプロパンといいます。"]],
  svg:function(){
    var o='<text class="nm fadein" x="200" y="62" text-anchor="middle" style="--d:.2s">ブタン</text>'+
      chain(4,115,175,.6,.35,false,56,14)+
      '<text class="fx fadein" x="200" y="290" text-anchor="middle" style="--d:2s">'+fm("C_{4}H_{10}")+'</text>';
    o+='<g class="fadein" style="--d:3s"><line class="arr" x1="368" y1="185" x2="432" y2="185"/><polygon class="arrh" points="432,185 420,178 420,192"/><polygon class="arrh" points="368,185 380,178 380,192"/><text class="mut" x="400" y="222" text-anchor="middle">構造異性体</text></g>';
    o+='<text class="nm fadein" x="600" y="62" text-anchor="middle" style="--d:3.6s">2-メチルプロパン</text>'+
      bond(600,170,600,108,4.2)+bond(600,170,546,201,4.2)+bond(600,170,654,201,4.2)+
      atom(600,170,4)+atom(546,201,4.2)+atom(654,201,4.2)+atom(600,108,5.4,true)+
      '<text class="fx fadein" x="600" y="290" text-anchor="middle" style="--d:5.6s">'+fm("C_{4}H_{10}")+'</text>';
    return o;}},
 {d:9,caps:[[0,"アルカンは反応しにくい物質ですが、光を当てると塩素と置換反応を起こします。"],[4.5,"メタンの水素原子が1個、塩素原子に置き換わり、クロロメタンと塩化水素ができます。"]],
  svg:function(){
    function t(x,s,d,cls){return '<text class="'+(cls||'eqt')+' fadein" x="'+x+'" y="'+(cls?'':'')+'150" text-anchor="middle" style="--d:'+d+'s">'+s+'</text>';}
    function n(x,s,d){return '<text class="mut fadein" x="'+x+'" y="205" text-anchor="middle" style="--d:'+d+'s">'+s+'</text>';}
    return t(95,fm("CH_{4}"),.4)+t(185,"+",.6)+t(265,fm("Cl_{2}"),.8)+n(95,"メタン",.8)+n(265,"塩素",1)+
      '<g class="fadein" style="--d:2s"><line class="arr" x1="330" y1="150" x2="468" y2="150"/><polygon class="arrh" points="474,150 460,142 460,158"/><text class="hv" x="400" y="124" text-anchor="middle">光</text></g>'+
      t(555,fm("CH_{3}Cl"),3.5)+t(645,"+",3.7)+t(715,"HCl",3.9)+n(555,"クロロメタン",4)+n(715,"塩化水素",4.2)+
      '<g class="fadein" style="--d:5.5s"><rect class="chip" x="320" y="250" width="160" height="42" rx="21"/><text class="chiptx" x="400" y="278" text-anchor="middle">置換反応</text></g>';}},
 {d:11,caps:[[0,"炭素が環状につながったものを、シクロアルカンといいます。"],[5.5,"環をつくると水素が2個少なくなるので、分子式は C<sub>n</sub>H<sub>2n</sub> になります。"]],
  svg:function(){
    var nm=["シクロプロパン","シクロブタン","シクロペンタン","シクロヘキサン"],F=["C_{3}H_{6}","C_{4}H_{8}","C_{5}H_{10}","C_{6}H_{12}"],o="";
    nm.forEach(function(s,i){
      var cx=100+i*200,d=(.3+i*1.2).toFixed(1);
      o+=ring(i+3,cx,108,42,d)+
        '<text class="mut fadein" x="'+cx+'" y="192" text-anchor="middle" style="--d:'+(+d+.3).toFixed(1)+'s">'+s+'</text>'+
        '<text class="fx fadein" x="'+cx+'" y="232" text-anchor="middle" style="--d:'+(+d+.5).toFixed(1)+'s">'+fm(F[i])+'</text>';
    });
    o+='<text class="mono fadein" x="400" y="274" text-anchor="middle" style="--d:6s">一般式</text><text class="fxa fadein" x="400" y="318" text-anchor="middle" style="--d:6.3s">'+fm("C_{n}H_{2n}")+'</text>';
    return o;}},
 {d:7,caps:[[0,"鎖状は C<sub>n</sub>H<sub>2n+2</sub>、環状は C<sub>n</sub>H<sub>2n</sub>。水素の数の違いが、見分けるポイントです。"]],
  svg:function(){
    function cardS(x,title,sub,f,d){
      return '<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+x+'" y="26" width="340" height="190" rx="12"/>'+
        '<text class="ttl" x="'+(x+170)+'" y="76" text-anchor="middle">'+title+'</text>'+
        '<text class="mut" x="'+(x+170)+'" y="108" text-anchor="middle">'+sub+'</text>'+
        '<text class="fxa" x="'+(x+170)+'" y="176" text-anchor="middle">'+fm(f)+'</text></g>';
    }
    function chipS(x,w,s,d){return '<g class="fadein" style="--d:'+d+'s"><rect class="chip" x="'+x+'" y="256" width="'+w+'" height="44" rx="22"/><text class="chiptx" x="'+(x+w/2)+'" y="285" text-anchor="middle">'+s+'</text></g>';}
    return cardS(40,"アルカン","鎖状・単結合のみ","C_{n}H_{2n+2}",.3)+cardS(420,"シクロアルカン","環状・単結合のみ","C_{n}H_{2n}",1.2)+
      chipS(70,300,"同じ分子式でも構造異性体がある",2.4)+chipS(430,300,"光を当てると置換反応が起こる",3.2);}}
];
/* ---- 描画ヘルパー ---- */
var basics=[
 {d:5,caps:[[0,"有機化学のはじまりは、炭素の「手」の数を知ることです。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">炭素の4本の手で、すべてが決まる</text>');}},
 {d:12,caps:[[0,"炭素原子は、ほかの原子と結びつく「手」を4本もっています。"],[4,"水素原子4個がそれぞれ手をつなぐと、メタン CH<sub>4</sub> ができます。"]],
  svg:function(){
    var o=T(130,150,"hv","炭素の手",.3,"middle")+T(130,188,"hv","4本",.3,"middle")+
      L(370,170,346,170,.3,"hand")+L(430,170,454,170,.3,"hand")+L(400,140,400,116,.3,"hand")+L(400,200,400,224,.3,"hand")+
      '<g class="fadein" style="--d:.1s"><circle class="atom hi" cx="400" cy="170" r="30"/><text class="atxb" x="400" y="179" text-anchor="middle" font-size="26">C</text></g>'+
      flyH(300,170,-170,0,1.2)+L(370,170,320,170,2.0)+
      flyH(400,70,0,-110,2.4)+L(400,140,400,90,3.2)+
      flyH(500,170,170,0,3.6)+L(430,170,480,170,4.4)+
      flyH(400,270,0,110,4.8)+L(400,200,400,250,5.6)+
      T(660,160,"fx",fm("CH_{4}"),6.5,"middle")+T(660,200,"nm","メタン",6.7,"middle");
    return o;}},
 {d:10,caps:[[0,"手の数は原子ごとに決まっていて、水素は1本、酸素は2本、窒素は3本、炭素は4本です。"],[6,"この数が、水やアンモニア、メタンの形を決めています。"]],
  svg:function(){
    var X=[110,290,470,650],A=["H","O","N","C"],F=["H_{2}","H_{2}O","NH_{3}","CH_{4}"],N=["水素","水","アンモニア","メタン"],o="";
    X.forEach(function(cx,i){
      var d=(.3+i*1.4).toFixed(1);
      o+=T(cx,36,"ttl","手 "+(i+1)+"本",d,"middle")+hatom(cx,130,i+1,A[i],(+d+.2).toFixed(1));
    });
    X.forEach(function(cx,i){
      var d=(6+i*.6).toFixed(1);
      o+=T(cx,262,"fx",fm(F[i]),d,"middle")+T(cx,296,"mut",N[i],(+d+.2).toFixed(1),"middle");
    });
    return o;}},
 {d:13,caps:[[0,"炭素どうしは、鎖、枝分かれ、環、二重結合と、いろいろな形でつながれます。"],[8,"このつながり方の多彩さが、有機化合物の種類が非常に多い理由です。"]],
  svg:function(){
    var C=[100,300,500,700],NM=["鎖状","枝分かれ","環状","二重結合"],o="";
    C.forEach(function(cx,i){var d=(.4+i*2).toFixed(1);o+=T(cx,46,"nm",NM[i],d,"middle");});
    o+=chain(4,38,150,.6,.3,false,52,9);
    o+=bond(300,150,300,92,2.6)+bond(300,150,252,184,2.6)+bond(300,150,348,184,2.6)+atom(300,150,2.6)+atom(300,92,2.8)+atom(252,184,2.8)+atom(348,184,2.8,true);
    o+=ring(5,500,150,46,4.6);
    o+=bond(681,144,719,144,6.6)+L(681,156,719,156,6.8,"hand")+atom(664,150,6.6)+atom(736,150,6.6);
    o+=T(400,312,"hv","この多彩さが、有機化合物が膨大な数になる理由",9,"middle");
    return o;}},
 {d:11,caps:[[0,"C<sub>4</sub>H<sub>10</sub> には、炭素のつながり方が違う2種類があります。"],[5.5,"分子式が同じでも、構造が違えば別の物質で、沸点などの性質も変わります。"]],
  svg:function(){
    var o=T(400,310,"fxa",fm("C_{4}H_{10}"),.2,"middle")+
      T(200,60,"nm","ブタン",.4,"middle")+chain(4,116,150,.8,.35,false,56,14)+T(200,252,"hv","沸点 約 −1 ℃",3.4,"middle")+
      T(600,60,"nm","2-メチルプロパン",.4,"middle")+bond(600,150,600,92,2)+bond(600,150,552,184,2)+bond(600,150,648,184,2)+atom(600,150,2)+atom(552,184,2.2)+atom(648,184,2.2)+atom(600,92,3,true)+T(600,252,"hv","沸点 約 −12 ℃",4.4,"middle");
    return o;}}
];
basics.push(
 {d:11,caps:[[0,"有機化合物の多くは水に溶けにくく、油のように水の上で分かれます。"],[6,"また、ほとんどが共有結合でできた分子なので、融点・沸点は比較的低めです。"]],
  svg:function(){
    var o='<rect class="water fadein" x="272" y="130" width="256" height="153" style="--d:.1s"/>';
    [[320,150,12],[370,162,16],[430,150,13],[480,160,15],[345,176,10],[455,176,11]].forEach(function(b,i){
      o+='<circle class="oil rise" cx="'+b[0]+'" cy="'+b[1]+'" r="'+b[2]+'" style="--d:'+(1+i*.5).toFixed(1)+'s;--ry:110px"/>';
    });
    o+='<rect class="oil fadein" x="272" y="104" width="256" height="30" style="--d:4.8s"/>'+
      '<path class="glass" d="M270 60 V268 Q270 284 286 284 H514 Q530 284 530 268 V60"/>'+
      T(650,125,"hv","油(有機化合物)",5,"middle")+T(650,225,"nm","水",5.2,"middle");
    return o;}},
 {d:11,caps:[[0,"有機化合物を燃やすと、炭素は二酸化炭素に、水素は水になります。"],[5.5,"二酸化炭素は石灰水を白くにごらせ、水は無水硫酸銅(Ⅱ)を白から青に変えます。"]],
  svg:function(){
    return '<rect class="atom fadein" x="126" y="272" width="88" height="10" rx="3" style="--d:.1s"/>'+
      '<g class="fadein" style="--d:.3s"><g class="flame"><path class="fl1" d="M170 270 C140 230 150 190 170 146 C190 190 200 230 170 270Z"/><path class="fl2" d="M170 270 C155 246 160 222 170 200 C180 222 185 246 170 270Z"/></g></g>'+
      T(170,314,"mut","有機化合物を燃やす",.4,"middle")+
      '<g class="fadein" style="--d:3s"><line class="arr" x1="240" y1="205" x2="356" y2="144"/><polygon class="arrh" points="368,138 358.9,150.7 352.3,138.3"/><line class="arr" x1="240" y1="235" x2="354" y2="250"/><polygon class="arrh" points="368,251 353.2,256.2 355,242.4"/></g>'+
      T(430,132,"fxa",fm("CO_{2}"),4,"middle")+T(430,166,"mut","二酸化炭素",4.2,"middle")+
      T(430,262,"fxa",fm("H_{2}O"),4.6,"middle")+T(430,296,"mut","水",4.8,"middle")+
      T(610,128,"gn","石灰水が白くにごる",6.5,"middle")+T(610,260,"gn","無水硫酸銅(Ⅱ)が白→青",8,"middle");}},
 {d:8,caps:[[0,"炭素を含む化合物が有機化合物です。"],[3.5,"ただし、二酸化炭素や炭酸塩などは例外として、無機化合物に入れます。"]],
  svg:function(){
    return '<g class="fadein" style="--d:.2s"><rect class="card" x="40" y="50" width="340" height="220" rx="12" style="stroke:var(--accent)"/></g>'+
      T(210,104,"ttl","有機化合物",.3,"middle")+T(210,144,"mut","炭素を含む化合物",.5,"middle")+
      '<text class="fx fadein" x="210" y="200" text-anchor="middle" style="--d:.9s;font-size:26px">'+fm("CH_{4} ・ C_{2}H_{5}OH")+'</text>'+
      '<text class="fx fadein" x="210" y="242" text-anchor="middle" style="--d:1.2s;font-size:26px">'+fm("C_{6}H_{6}")+'</text>'+
      '<g class="fadein" style="--d:3.5s"><rect class="card" x="420" y="50" width="340" height="220" rx="12"/></g>'+
      T(590,104,"ttl","例外",3.6,"middle")+T(590,144,"mut","炭素を含んでも無機化合物",3.8,"middle")+
      '<text class="fx fadein" x="590" y="200" text-anchor="middle" style="--d:4.2s;font-size:26px">'+fm("CO_{2} ・ CO")+'</text>'+
      '<text class="fx fadein" x="590" y="242" text-anchor="middle" style="--d:4.5s;font-size:26px">'+fm("CaCO_{3} ・ KCN")+'</text>';}},
 {d:8,caps:[[0,"炭素の手は4本。つながり方が多彩で種類が多く、性質は共有結合から説明できます。"]],
  svg:function(){
    var R=[["手","炭素の手は4本"],["形","つながり方が多彩で、種類が多い"],["性","共有結合 → 水に溶けにくく、燃えやすい"]],o="";
    R.forEach(function(r,i){
      var y=30+i*95,d=(.3+i*1.8).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="50" y="'+y+'" width="700" height="76" rx="12"/><circle class="atom hi" cx="102" cy="'+(y+38)+'" r="26"/><text class="atxb" x="102" y="'+(y+46)+'" text-anchor="middle" style="font-family:var(--sans)">'+r[0]+'</text></g>'+
        T(152,y+48,"nm",r[1],(+d+.2).toFixed(1));
    });
    return o;}}
);
/* ---- 2 構造式と分類 ---- */
function gT(x,y,s,d){return T(x,y+9,"gtx",s,d,"middle");}
var structs=[
 {d:5,caps:[[0,"物質を表す式には、いくつかの書き方があります。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">式の書き方 ・ 炭素骨格 ・ 官能基</text>');}},
 {d:17,caps:[[0,"同じ物質でも、書き方が3通りあります。まず分子式。分子に含まれる原子の種類と数だけを表した式です。"],[5,"次に示性式。官能基がわかるように書いた式で、エタノールなら CH₃CH₂OH と書きます。"],[10,"最後に構造式。原子のつながり方を、線ですべて表した式です。"]],
  svg:function(){
    var o=T(40,70,"nm","分子式",.3)+T(250,70,"fx",fm("C_{2}H_{6}O"),.5)+T(520,70,"mut","原子の種類と数だけ",.7)+
      T(40,140,"nm","示性式",5.2)+T(250,140,"fx",fm("CH_{3}CH_{2}OH"),5.4)+T(520,140,"mut","官能基がわかる",5.6)+
      T(40,248,"nm","構造式",10.2);
    o+=sfT(300,240,"C",10.4)+sfT(390,240,"C",10.4)+gT(480,240,"O",10.4)+gT(540,240,"H",10.4)+sfT(240,240,"H",10.4)+
      sfT(300,190,"H",10.4)+sfT(390,190,"H",10.4)+sfT(300,290,"H",10.4)+sfT(390,290,"H",10.4)+
      L(256,240,284,240,11)+L(316,240,374,240,11)+L(406,240,464,240,11)+L(496,240,524,240,11)+
      L(300,226,300,204,11)+L(390,226,390,204,11)+L(300,254,300,276,11)+L(390,254,390,276,11);
    return o;}},
 {d:27,caps:[[0,"炭素のつながり(炭素骨格)で分類します。炭素が輪になった部分を環といい、環をもたないものを鎖式化合物、環をもつものを環式化合物といいます。"],[4,"鎖式のうち、炭素どうしがすべて単結合のものを飽和化合物といいます。プロパン C₃H₈ が例です。"],[8,"二重結合や三重結合を含むものを不飽和化合物といいます。エテン(二重結合)やエチン(三重結合)が例です。"],[12,"環式のうち、ベンゼン環をもたないものを脂環式化合物といいます。シクロヘキサンは、6個の炭素が環になり、各炭素に水素が2個ずつついています。"],[17,"ベンゼン環とは、6個の炭素が環になり、二重結合と単結合が交互に並んだ構造です。ベンゼン環をもつ化合物を芳香族化合物といいます。"],[22,"炭素と水素を省いて六角形だけで書く骨格式は、頂点が炭素、水素は省略という約束の略記です。"]],
  svg:function(p,ed){
    function SK(A,B,d,extra,sz){sz=sz||18;
      var o='<g class="fadein" style="--d:'+d+'s">';
      B.forEach(function(b){
        var p=A[b[0]],q=A[b[1]],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.sqrt(dx*dx+dy*dy),ux=dx/len,uy=dy/len,sp=p[2]?sz*.6:0,sq=q[2]?sz*.6:0,n=b[2]||1,off=n==3?[-4,0,4]:n==2?[-2.5,2.5]:[0];
        off.forEach(function(k){o+='<line class="bond" x1="'+(p[0]+ux*sp-uy*k).toFixed(1)+'" y1="'+(p[1]+uy*sp+ux*k).toFixed(1)+'" x2="'+(q[0]-ux*sq-uy*k).toFixed(1)+'" y2="'+(q[1]-uy*sq+ux*k).toFixed(1)+'"/>';});
      });
      A.forEach(function(a){if(a[2])o+='<text class="fx" x="'+a[0]+'" y="'+a[1]+'" text-anchor="middle" dominant-baseline="central" style="font-size:'+sz+'px">'+a[2]+'</text>';});
      return o+(extra||'')+'</g>';
    }
    function hexa(cx,cy,r){var A=[],B=[],k;for(k=0;k<6;k++){var a=(-90+60*k)*Math.PI/180;A.push([cx+r*Math.cos(a),cy+r*Math.sin(a),""]);B.push([k,(k+1)%6]);}return [A,B];}
    var o='<g class="fadein" style="--d:.2s"><rect class="chip" x="110" y="22" width="200" height="40" rx="20"/><text class="chiptx" x="210" y="49" text-anchor="middle">鎖式化合物</text></g>'+
      '<g class="fadein" style="--d:.2s"><rect class="chip" x="490" y="22" width="200" height="40" rx="20"/><text class="chiptx" x="590" y="49" text-anchor="middle">環式化合物</text></g>';
    var C=[117,307,497,687],Q=[["単結合のみ","飽和","C_{3}H_{8}"],["二重・三重結合あり","不飽和","C_{2}H_{4}・C_{2}H_{2}"],["ベンゼン環なし","脂環式","C_{6}H_{12}"],["ベンゼン環あり","芳香族","C_{6}H_{6}"]];
    var P=[210,210,590,590],D=[4,8,12,17];
    Q.forEach(function(q,i){
      var cx=C[i],d=D[i],x=cx-87;
      o+=L(P[i],62,cx,100,d,"sep")+
        '<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+x+'" y="100" width="175" height="228" rx="10"/></g>'+
        T(cx,126,"mut",q[0],d+.2,"middle")+bl(cx-80,160,84,q[1],d+.5,ed,22)+T(cx+8,160,"nm",'<tspan font-size="18">化合物</tspan>',d+.5)+
        '<text class="fx fadein" x="'+cx+'" y="320" text-anchor="middle" style="--d:'+(d+2)+'s;font-size:20px">'+fm(q[2])+'</text>';
    });
    /* 飽和: プロパン */
    var m=C[0],pr=[[m-60,246,"H"],[m-30,246,"C"],[m,246,"C"],[m+30,246,"C"],[m+60,246,"H"],[m-30,216,"H"],[m,216,"H"],[m+30,216,"H"],[m-30,276,"H"],[m,276,"H"],[m+30,276,"H"]];
    o+=SK(pr,[[0,1],[1,2],[2,3],[3,4],[1,5],[2,6],[3,7],[1,8],[2,9],[3,10]],D[0]+1.2);
    /* 不飽和: エテン・エチン */
    m=C[1];
    o+=SK([[m-18,224,"C"],[m+18,224,"C"],[m-42,210,"H"],[m-42,238,"H"],[m+42,210,"H"],[m+42,238,"H"]],[[0,1,2],[0,2],[0,3],[1,4],[1,5]],D[1]+1.2)+
       SK([[m-54,276,"H"],[m-18,276,"C"],[m+18,276,"C"],[m+54,276,"H"]],[[0,1],[1,2,3],[2,3]],D[1]+2.2);
    /* 脂環式: シクロヘキサン (C と H を全部書く) */
    function ringFull(cx,cy,r,nH,dist){
      var A=[],B=[],k,a;
      for(k=0;k<6;k++){a=(-90+60*k)*Math.PI/180;A.push([cx+r*Math.cos(a),cy+r*Math.sin(a),"C"]);}
      for(k=0;k<6;k++)B.push([k,(k+1)%6]);
      for(k=0;k<6;k++){a=(-90+60*k)*Math.PI/180;
        if(nH==1){A.push([cx+dist*Math.cos(a),cy+dist*Math.sin(a),"H"]);B.push([k,A.length-1]);}
        else{[-.3,.3].forEach(function(o){A.push([cx+dist*Math.cos(a+o),cy+dist*Math.sin(a+o),"H"]);B.push([k,A.length-1]);});}}
      return [A,B];}
    var rf=ringFull(C[2],236,30,2,60);o+=SK(rf[0],rf[1],D[2]+1.2,"",14);
    /* 芳香族: ベンゼン */
    rf=ringFull(C[3],236,32,1,58);
    var ex="";
    [0,2,4].forEach(function(k){var a=rf[0][k],b=rf[0][(k+1)%6],cx=C[3],cy=236,f=.66,ax=cx+(a[0]-cx)*f,ay=cy+(a[1]-cy)*f,bx=cx+(b[0]-cx)*f,by=cy+(b[1]-cy)*f,mx=(ax+bx)/2,my=(ay+by)/2;
      ex+='<line class="bond" x1="'+(mx+(ax-mx)*.7).toFixed(1)+'" y1="'+(my+(ay-my)*.7).toFixed(1)+'" x2="'+(mx+(bx-mx)*.7).toFixed(1)+'" y2="'+(my+(by-my)*.7).toFixed(1)+'"/>';});
    o+=SK(rf[0],rf[1],D[3]+1.2,ex,15);
    return o;}},
 {d:22,caps:[[0,"炭素と水素だけでできた化合物を炭化水素といいます。エタン C₂H₆ は炭化水素です。"],[4,"エタンの水素原子が1個はずれ、かわりに −OH がつくと、エタノールになります。"],[8.5,"この −OH をヒドロキシ基といいます。残った炭素と水素の部分は、炭化水素から水素がとれた形なので、炭化水素基といいます。"],[14.5,"ヒドロキシ基のように、その化合物に特有の性質をあらわす原子団を、官能基といいます。"],[18.5,"炭化水素基の部分は性質が似ているので、官能基が何かで、化合物の性質が大きく決まります。"]],
  svg:function(){
    var o=T(30,78,"nm","エタン",.3)+sfT(250,78,fm("CH_{3}"),.4)+sfT(305,78,"–",.4)+sfT(360,78,fm("CH_{3}"),.4)+T(450,78,"hv","← 炭化水素(C と H だけ)",1,"start")+
      T(30,168,"nm","エタノール",4.2)+sfT(250,168,fm("CH_{3}"),4.4)+sfT(305,168,"–",4.4)+sfT(360,168,fm("CH_{2}"),4.4)+sfT(420,168,"–",4.4)+
      '<g class="fly" style="--d:5.2s;--fx:0px;--fy:-100px"><text class="gtx" x="480" y="177" text-anchor="middle">OH</text></g>'+
      '<ellipse class="hand fadein" cx="480" cy="168" rx="38" ry="24" style="--d:6.4s"/>'+T(480,214,"hv","ヒドロキシ基",8.6,"middle")+
      '<path class="arr fadein" d="M225 196 v8 h165 v-8" style="--d:10s;stroke-width:2"/>'+T(308,230,"mut","炭化水素基",10.2,"middle")+
      '<g class="fadein" style="--d:14.6s"><rect class="chip" x="40" y="262" width="720" height="42" rx="21"/><text class="chiptx" x="400" y="289" text-anchor="middle">官能基 ＝ その化合物に特有の性質をあらわす原子団</text></g>';
    return o;}},
 {d:1,caps:[[0,"(欠番)"]],svg:function(){return "";}},
 {d:6,caps:[[0,"有機化合物は、炭素骨格と官能基の二つで整理すると見通しがよくなります。"]],
  svg:function(){
    return '<g class="fadein" style="--d:.3s"><rect class="card" x="40" y="70" width="340" height="190" rx="12"/></g>'+T(210,130,"ttl","炭素骨格",.4,"middle")+T(210,175,"mut","炭素どうしのつながり方",.6,"middle")+T(210,215,"mut","鎖式 ・ 環式 ・ 飽和 ・ 不飽和",.8,"middle")+
      '<g class="fadein" style="--d:2s"><rect class="card" x="420" y="70" width="340" height="190" rx="12" style="stroke:var(--accent)"/></g>'+T(590,130,"ttl","官能基",2.1,"middle")+T(590,175,"mut","性質を決める原子団",2.3,"middle")+
      '<text class="gtx fadein" x="590" y="215" text-anchor="middle" font-size="22" style="--d:2.5s">–OH ・ –COOH ・ –NH<tspan dy="0.26em" font-size="68%">2</tspan></text>';}}
];
/* ---- 3 元素分析と構造決定 ---- */
var analysis=[
 {d:5,caps:[[0,"未知の物質の正体を、順番に絞り込んでいきます。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">元素を調べ、式を決める</text>');}},
 {d:9,caps:[[0,"構造式を決めるには、順番に手順を踏みます。"],[4,"まず純粋にして、元素を確かめ、組成式、分子式、構造式の順に絞り込みます。"]],
  svg:function(){
    var N=["分離・精製","成分元素の確認","組成式の決定","分子式の決定","構造式の決定"],S=["混ぜものを除く","どの元素か","原子の数の比","分子量が必要","異性体を区別"],o="";
    N.forEach(function(n,i){
      var x=35+i*150,d=(.3+i*1.2).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="tile'+(i===4?' hi':'')+'" x="'+x+'" y="135" width="130" height="70" rx="10"/><text class="gn" x="'+(x+65)+'" y="177" text-anchor="middle">'+n+'</text></g>'+T(x+65,236,"th",S[i],(+d+.3).toFixed(1),"middle");
      if(i<4)o+='<g class="fadein" style="--d:'+(+d+.6).toFixed(1)+'s"><line class="arr" x1="'+(x+134)+'" y1="170" x2="'+(x+144)+'" y2="170"/><polygon class="arrh" points="'+(x+149)+',170 '+(x+141)+',165 '+(x+141)+',175"/></g>';
    });
    return o;}},
 {d:14,caps:[[0,"炭素は燃やして二酸化炭素に、水素は水に変えて確かめます。"],[5,"窒素はアンモニア、硫黄は黒い硫化鉛(Ⅱ)の沈殿、塩素は銅の青緑色の炎色反応で調べます。"]],
  svg:function(){
    var R=[["C","CO_{2}","石灰水が白くにごる","#E9ECE4"],["H","H_{2}O","無水硫酸銅(Ⅱ)が白→青","#3B7DD8"],["N","NH_{3}","赤色リトマス紙が青変","#3B7DD8"],["S","PbS","黒色沈殿(酢酸鉛(Ⅱ)を加える)","#1D1D1D"],["Cl","CuCl_{2}","青緑色の炎色反応","#2FA58A"]],o="";
    R.forEach(function(r,i){
      var y=72+i*58,d=(.4+i*2).toFixed(1);
      o+=T(50,y,"gtx",r[0],d,"middle")+T(115,y,"mut","→",d,"middle")+
        '<text class="fx fadein" x="150" y="'+y+'" style="--d:'+d+'s">'+fm(r[1])+'</text>'+T(290,y,"gn",r[2],(+d+.3).toFixed(1))+
        '<circle class="fadein" cx="740" cy="'+(y-8)+'" r="14" style="--d:'+(+d+.6).toFixed(1)+'s;fill:'+r[3]+';stroke:var(--ink);stroke-width:2"/>';
    });
    return o;}},
 {d:14,caps:[[0,"試料を酸素の中で完全に燃やすと、水と二酸化炭素ができます。"],[5,"水は塩化カルシウム管、二酸化炭素はソーダ石灰管に吸収させ、増えた質量を量ります。"],[10,"順番を逆にすると、ソーダ石灰が水まで吸ってしまうので、逆にはできません。"]],
  svg:function(){
    var o=T(30,108,"hv",fm("O_{2}"),.2,"middle")+L(10,150,58,150,.2,"arr")+'<polygon class="arrh fadein" style="--d:.2s" points="62,150 52,144 52,156"/>'+
      '<rect class="glass fadein" x="60" y="128" width="290" height="44" rx="10" style="--d:.4s"/>'+
      '<rect class="hl fadein" x="200" y="131" width="80" height="38" style="--d:.8s"/>'+T(240,112,"mut","CuO",.8,"middle")+
      '<rect class="atom fadein" x="92" y="158" width="40" height="11" rx="3" style="--d:.6s"/>'+T(112,112,"mut","試料",.6,"middle")+
      '<g class="fadein" style="--d:1.2s"><g class="flame"><path class="fl1" d="M112 214 C102 200 106 190 112 178 C118 190 122 200 112 214Z"/></g><g class="flame"><path class="fl1" d="M240 214 C230 200 234 190 240 178 C246 190 250 200 240 214Z"/></g></g>'+
      L(350,150,400,150,1.6)+'<path class="glass fadein" d="M400 150 V225 Q420 250 440 225 V150" style="--d:1.6s"/><rect class="hl fadein" x="403" y="175" width="34" height="48" style="--d:1.6s"/>'+
      L(440,150,500,150,1.8)+'<path class="glass fadein" d="M500 150 V225 Q520 250 540 225 V150" style="--d:1.8s"/><rect class="hl fadein" x="503" y="175" width="34" height="48" style="--d:1.8s"/>'+
      L(540,150,590,150,2,"arr")+'<polygon class="arrh fadein" style="--d:2s" points="594,150 584,144 584,156"/>'+
      T(420,286,"mut","塩化カルシウム管",2.4,"middle")+T(520,316,"mut","ソーダ石灰管",2.6,"middle")+
      T(420,92,"hv",fm("H_{2}O")+"を吸収",5,"middle")+T(580,92,"hv",fm("CO_{2}")+"を吸収",7,"middle");
    for(var i=0;i<3;i++)o+='<circle class="flow" cx="70" cy="150" r="5" style="--fl:270px;--d:'+(i*.75).toFixed(2)+'s;fill:var(--accent)"/>';
    return o;}}
];
analysis.push(
 {d:12,caps:[[0,"試料4.6mgを燃やして、二酸化炭素8.8mgと水5.4mgが得られたとします。"],[4,"炭素はCO<sub>2</sub>の質量に12/44、水素はH<sub>2</sub>Oの質量に2.0/18をかけ、酸素は残りです。"]],
  svg:function(){
    var o=T(400,50,"eq",'試料 4.6 mg → '+fm("CO_{2}")+' 8.8 mg ＋ '+fm("H_{2}O")+' 5.4 mg',.2,"middle");
    var S=[["C = 8.8 × 12/44","= 2.4 mg"],["H = 5.4 × 2.0/18","= 0.6 mg"],["O = 4.6 − (2.4 + 0.6)","= 1.6 mg"]];
    S.forEach(function(s,i){
      var y=130+i*62,d=(.8+i*3.2).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><circle class="atom hi" cx="60" cy="'+(y-8)+'" r="18"/><text class="atxb" x="60" y="'+(y)+'" text-anchor="middle" style="font-family:var(--sans)">'+(i+1)+'</text></g>'+
        T(100,y,"eq",s[0],d)+T(500,y,"eqa",s[1],(+d+1.4).toFixed(1));
    });
    return o+T(400,318,"mut","原子量: H = 1.0, C = 12, O = 16",.4,"middle");}},
 {d:11,caps:[[0,"各元素の質量を原子量で割ると、物質量の比になります。"],[5,"整数比にして、組成式は C<sub>2</sub>H<sub>6</sub>O と決まります。"]],
  svg:function(){
    return T(400,48,"th","C : H : O の物質量の比",.2,"middle")+
      T(400,112,"eq","C : H : O ＝ 2.4/12 : 0.6/1.0 : 1.6/16",.5,"middle")+
      T(400,172,"eq","＝ 0.2 : 0.6 : 0.1",2.5,"middle")+
      T(400,232,"eqa","＝ 2 : 6 : 1",4.5,"middle")+
      T(400,306,"fxa","組成式 "+fm("C_{2}H_{6}O"),6.5,"middle");}},
 {d:12,caps:[[0,"組成式の整数倍が分子式です。分子量が46なら、組成式 C<sub>2</sub>H<sub>6</sub>O がそのまま分子式です。"],[6.5,"同じ分子式でも、エタノールとジメチルエーテルがあり、ナトリウムとの反応で見分けられます。"]],
  svg:function(){
    var o=T(400,46,"eq","分子量 46 → n = 1 → 分子式 "+fm("C_{2}H_{6}O"),.2,"middle")+
      '<g class="fadein" style="--d:1.4s"><rect class="card" x="40" y="80" width="340" height="200" rx="12" style="stroke:var(--accent)"/></g>'+
      T(210,122,"nm","エタノール",1.5,"middle")+T(210,172,"fx",fm("CH_{3}CH_{2}OH"),1.8,"middle")+T(210,212,"hv","–OH をもつ",2.2,"middle")+
      '<g class="fadein" style="--d:3.6s"><rect class="card" x="420" y="80" width="340" height="200" rx="12"/></g>'+
      T(590,122,"nm","ジメチルエーテル",3.7,"middle")+T(590,172,"fx",fm("CH_{3}OCH_{3}"),4,"middle")+T(590,212,"hv","–O– をもつ",4.4,"middle")+
      T(210,262,"gn","Na と反応して "+fm("H_{2}")+" が出る",6.6,"middle")+T(590,262,"gn","Na と反応しない",7.2,"middle");
    [[140,238],[210,232],[280,240]].forEach(function(b,i){o+='<circle class="atom hi rise" cx="'+b[0]+'" cy="'+b[1]+'" r="7" style="--d:'+(6.8+i*.3).toFixed(1)+'s;--ry:28px"/>';});
    return o;}},
 {d:8,caps:[[0,"元素を確かめ、質量比から組成式、分子量から分子式、反応から構造式へと絞り込みます。"]],
  svg:function(){
    var R=["燃焼などで成分元素を確かめる","質量÷原子量の比から組成式を出す","分子量で分子式、反応で構造式を決める"],o="";
    R.forEach(function(r,i){
      var y=30+i*95,d=(.3+i*1.8).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="50" y="'+y+'" width="700" height="76" rx="12"/><circle class="atom hi" cx="102" cy="'+(y+38)+'" r="26"/><text class="atxb" x="102" y="'+(y+46)+'" text-anchor="middle" style="font-family:var(--sans)">'+(i+1)+'</text></g>'+T(152,y+48,"nm",r,(+d+.2).toFixed(1));
    });
    return o;}}
);
/* ---- 5 アルケンとアルキン ---- */
/* C–C(結合数 nb)と H を描く。hs は中心からの H の相対位置 */
function cc(cx,cy,nb,hs,d){
  var xl=cx-35,xr=cx+35,o="",k;
  for(k=0;k<nb;k++)o+=L(xl+14,cy+(k-(nb-1)/2)*8,xr-14,cy+(k-(nb-1)/2)*8,d);
  o+=atom(xl,cy,d)+atom(xr,cy,d);
  hs.forEach(function(h){
    var cxC=h[0]<0?xl:xr,dx=cx+h[0]-cxC,dy=h[1],len=Math.sqrt(dx*dx+dy*dy),ux=dx/len,uy=dy/len;
    o+=L((cxC+ux*16).toFixed(1),(cy+uy*16).toFixed(1),(cx+h[0]-ux*14).toFixed(1),(cy+h[1]-uy*14).toFixed(1),d)+sfT(cx+h[0],cy+h[1],"H",d);
  });
  return o;
}
var alkenes=[
 {d:5,caps:[[0,"二重結合や三重結合をもつ炭化水素を、見ていきましょう。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">二重結合 ・ 三重結合 ・ 付加反応</text>');}},
 {d:12,caps:[[0,"炭素どうしの結合が、単結合、二重結合、三重結合と増えると、水素の数が減っていきます。"],[6.5,"二重結合を1個もつ鎖状の炭化水素がアルケン、三重結合を1個もつものがアルキンです。"]],
  svg:function(){
    var H1=[[-82,0],[-60,-45],[-60,45],[82,0],[60,-45],[60,45]],H2=[[-70,-42],[-70,42],[70,-42],[70,42]],H3=[[-85,0],[85,0]];
    var X=[130,400,670],NM=["エタン","エチレン","アセチレン"],G=["アルカン","アルケン","アルキン"],F=["C_{2}H_{6}","C_{2}H_{4}","C_{2}H_{2}"],Hs=[H1,H2,H3],o="";
    X.forEach(function(cx,i){
      var d=(.4+i*3).toFixed(1);
      o+=cc(cx,130,i+1,Hs[i],d)+T(cx,236,"nm",NM[i],(+d+.6).toFixed(1),"middle")+T(cx,268,"hv",G[i],(+d+.8).toFixed(1),"middle")+T(cx,312,"fx",fm(F[i]),(+d+1).toFixed(1),"middle");
    });
    return o;}},
 {d:9,caps:[[0,"炭素数nに対して、アルカンは C<sub>n</sub>H<sub>2n+2</sub>、アルケンは C<sub>n</sub>H<sub>2n</sub>、アルキンは C<sub>n</sub>H<sub>2n−2</sub> です。"],[5.5,"アルケンとシクロアルカンは同じ一般式なので、区別が必要です。"]],
  svg:function(){
    var N=["アルカン","アルケン","アルキン"],F=["C_{n}H_{2n+2}","C_{n}H_{2n}","C_{n}H_{2n−2}"],S=["単結合のみ","二重結合1個","三重結合1個"],o="";
    N.forEach(function(n,i){
      var x=30+i*255,d=(.3+i*1.3).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+x+'" y="50" width="230" height="180" rx="12"/></g>'+T(x+115,100,"ttl",n,(+d+.1).toFixed(1),"middle")+T(x+115,142,"mut",S[i],(+d+.2).toFixed(1),"middle")+T(x+115,200,"fxa",fm(F[i]),(+d+.4).toFixed(1),"middle");
    });
    return o+T(400,292,"hv","シクロアルカンも "+fm("C_{n}H_{2n}"),5.5,"middle");}}
];
function brStatic(x,y,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="atom hi" cx="'+x+'" cy="'+y+'" r="18"/><text class="atxb" x="'+x+'" y="'+(y+8)+'" text-anchor="middle" style="font-size:18px">Br</text></g>';}
function brFly(x,y,fx,fy,d){return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px"><circle class="atom hi" cx="'+x+'" cy="'+y+'" r="18"/><text class="atxb" x="'+x+'" y="'+(y+8)+'" text-anchor="middle" style="font-size:18px">Br</text></g>';}
alkenes.push(
 {d:13,caps:[[0,"二重結合や三重結合が開いて、ほかの原子を結びつける反応を、付加反応といいます。"],[7,"臭素が付加すると臭素水の赤褐色が消えるので、二重結合や三重結合の検出に使えます。"]],
  svg:function(){
    var o=cc(140,140,2,[[-70,-42],[-70,42],[70,-42],[70,42]],.3)+T(255,148,"eq","+",.6,"middle")+
      brStatic(300,140,1.2)+L(318,140,332,140,1.2)+brStatic(350,140,1.2)+
      '<g class="fadein" style="--d:3s"><line class="arr" x1="405" y1="140" x2="470" y2="140"/><polygon class="arrh" points="476,140 464,133 464,147"/></g>'+T(440,116,"hv","付加",3.2,"middle")+
      L(629,140,671,140,4.5)+atom(615,140,4.5)+atom(685,140,4.5)+
      brFly(615,85,-315,55,4.8)+L(615,126,615,103,5.8)+
      brFly(685,195,-335,-55,5.2)+L(685,154,685,177,6)+
      sfT(565,140,"H",5)+L(600,140,579,140,5.8)+sfT(615,195,"H",5)+L(615,154,615,181,5.8)+
      sfT(735,140,"H",5)+L(700,140,721,140,5.8)+sfT(685,85,"H",5)+L(685,126,685,99,5.8)+
      '<circle class="fadein" cx="100" cy="292" r="13" style="--d:8s;fill:#B5502A;stroke:var(--ink);stroke-width:2"/>'+T(124,299,"gn","臭素水(赤褐色)",8)+
      T(330,299,"mut","→",9,"middle")+'<circle class="atom fadein" cx="400" cy="292" r="13" style="--d:9.4s;fill:none"/>'+T(424,299,"gn","無色になる",9.4);
    return o;}},
 {d:11,caps:[[0,"エチレンに水素を付加するとエタン、水を付加するとエタノールができます。"],[6,"アセチレンに塩化水素を付加すると、塩化ビニルになります。"]],
  svg:function(){
    var R=[["水素付加",fm("C_{2}H_{4}")+" + "+fm("H_{2}")+" → "+fm("C_{2}H_{6}"),"触媒 Ni"],["水付加",fm("C_{2}H_{4}")+" + "+fm("H_{2}O")+" → "+fm("C_{2}H_{5}OH"),"触媒 リン酸"],["臭素付加",fm("C_{2}H_{4}")+" + "+fm("Br_{2}")+" → "+fm("C_{2}H_{4}Br_{2}"),"赤褐色が消える"],["塩化水素付加",fm("C_{2}H_{2}")+" + HCl → "+fm("CH_{2}=CHCl"),"塩化ビニルになる"]],o="";
    R.forEach(function(r,i){
      var y=70+i*72,d=(.3+i*2).toFixed(1);
      o+=T(30,y,"mut",r[0],d)+T(390,y,"eq",r[1],(+d+.2).toFixed(1),"middle")+T(580,y,"th",r[2],(+d+.5).toFixed(1));
    });
    return o;}},
 {d:12,caps:[[0,"エチレンは、エタノールに濃硫酸を加えて160〜170℃に熱してつくります。"],[6,"アセチレンは、炭化カルシウムに水を加えるだけでつくれます。"]],
  svg:function(){
    function flask(cx,d){
      var o='<g class="fadein" style="--d:'+d+'s"><path class="water" d="M'+(cx-62)+' 215 L'+(cx+62)+' 215 L'+(cx+70)+' 230 Q'+(cx+75)+' 245 '+(cx+55)+' 245 H'+(cx-55)+' Q'+(cx-75)+' 245 '+(cx-70)+' 230Z"/>'+
        '<path class="glass" d="M'+(cx-30)+' 80 V140 L'+(cx-70)+' 230 Q'+(cx-75)+' 245 '+(cx-55)+' 245 H'+(cx+55)+' Q'+(cx+75)+' 245 '+(cx+70)+' 230 L'+(cx+30)+' 140 V80"/></g>';
      [[-25,228],[5,222],[28,230],[-8,235]].forEach(function(b,i){o+='<circle class="atom hi rise" cx="'+(cx+b[0])+'" cy="'+(b[1]-60)+'" r="6" style="--d:'+(+d+.8+i*.35).toFixed(2)+'s;--ry:60px"/>';});
      return o;
    }
    return T(200,50,"nm","エチレンの製法",.2,"middle")+flask(200,.4)+T(200,278,"gn",fm("C_{2}H_{5}OH")+" → "+fm("C_{2}H_{4}")+" + "+fm("H_{2}O"),1.6,"middle")+T(200,308,"th","濃硫酸 ・ 160〜170 ℃",1.8,"middle")+
      T(600,50,"nm","アセチレンの製法",6,"middle")+flask(600,6.2)+T(600,278,"gn",fm("CaC_{2}")+" + 2"+fm("H_{2}O")+" → "+fm("C_{2}H_{2}")+" + Ca(OH)"+fm("_{2}"),7.4,"middle")+T(600,308,"th","炭化カルシウムに水を加える",7.6,"middle");}},
 {d:7,caps:[[0,"二重結合はアルケン、三重結合はアルキン。どちらも付加反応が起こりやすく、臭素水の色が消えます。"]],
  svg:function(){
    return '<g class="fadein" style="--d:.3s"><rect class="card" x="40" y="40" width="340" height="170" rx="12"/></g>'+T(210,92,"ttl","アルケン",.4,"middle")+T(210,134,"mut","二重結合を1個含む",.6,"middle")+T(210,184,"fxa",fm("C_{n}H_{2n}"),.8,"middle")+
      '<g class="fadein" style="--d:2s"><rect class="card" x="420" y="40" width="340" height="170" rx="12"/></g>'+T(590,92,"ttl","アルキン",2.1,"middle")+T(590,134,"mut","三重結合を1個含む",2.3,"middle")+T(590,184,"fxa",fm("C_{n}H_{2n−2}"),2.5,"middle")+
      '<g class="fadein" style="--d:4s"><rect class="chip" x="190" y="248" width="420" height="46" rx="23"/><text class="chiptx" x="400" y="278" text-anchor="middle">付加反応 → 臭素水の色が消える</text></g>';}}
);
/* ---- 6 異性体 ---- */
function ybr(cx,cy,d,hi){return bond(cx,cy,cx,cy-36,d)+bond(cx,cy,cx-38,cy+22,d)+bond(cx,cy,cx+38,cy+22,d)+atom(cx,cy,d)+atom(cx,cy-36,d)+atom(cx-38,cy+22,d)+atom(cx+38,cy+22,d,hi);}
function stereo(cx,cy,sub,d){
  var P=[[-80,-50],[80,-50],[-80,50],[80,50]],o="",k;
  for(k=0;k<2;k++)o+=L(cx-21,cy-4+k*8,cx+21,cy-4+k*8,d);
  o+=atom(cx-35,cy,d)+atom(cx+35,cy,d);
  P.forEach(function(p,i){
    var xc=p[0]<0?cx-35:cx+35,dx=cx+p[0]-xc,dy=p[1],len=Math.sqrt(dx*dx+dy*dy),ux=dx/len,uy=dy/len,m=sub[i]!=="H";
    o+=L((xc+ux*16).toFixed(1),(cy+uy*16).toFixed(1),(cx+p[0]-ux*(m?30:14)).toFixed(1),(cy+p[1]-uy*(m?30:14)).toFixed(1),d)+(m?gT(cx+p[0],cy+p[1],fm("CH_{3}"),d):sfT(cx+p[0],cy+p[1],"H",d));
  });
  return o;
}
function chiral(cx,cy,g,d){
  var o=L(cx,cy-16,cx,cy-40,d)+L(cx,cy+16,cx,cy+40,d)+L(cx-16,cy,cx-42,cy,d)+L(cx+16,cy,cx+42,cy,d)+
    '<g class="fadein" style="--d:'+d+'s"><circle class="atom hi" cx="'+cx+'" cy="'+cy+'" r="16"/><text class="atxb" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle">C</text></g>'+
    T(cx+22,cy-16,"hv","*",d);
  return o+sfT(cx,cy-55,g[0],d)+sfT(cx-70,cy,g[1],d)+sfT(cx+78,cy,g[2],d)+sfT(cx,cy+57,g[3],d);
}
var isomers=[
 {d:5,caps:[[0,"分子式が同じでも、構造が違えば別の物質です。"]],
  svg:function(p){return titleSVG(p,'<text class="sub fadein" x="60" y="248" style="--d:1.2s">構造異性体 ・ シスートランス ・ 鏡像</text>');}},
 {d:13,caps:[[0,"分子式が同じで、構造が違う物質を、異性体といいます。"],[3.5,"まず構造異性体。炭素骨格が違うもの、官能基の位置が違うもの、官能基そのものが違うものがあります。"]],
  svg:function(){
    var o=T(30,68,"nm","炭素骨格異性体",.4)+chain(4,252,60,.5,.25,false,52,9)+T(330,104,"th","ブタン",1.4,"middle")+ybr(600,52,1.8,true)+T(600,104,"th","2-メチルプロパン",2.2,"middle")+
      T(30,190,"nm","位置異性体",4.2)+chain(3,278,182,4.3,.25,false,52,9)+L(396,189,422,183,5)+gT(440,180,"OH",5)+T(330,234,"th","1-プロパノール",5.2,"middle")+
      chain(3,548,182,5.6,.25,false,52,9)+L(600,159,600,142,6.3)+gT(600,126,"OH",6.3)+T(600,234,"th","2-プロパノール",6.6,"middle")+
      T(30,288,"nm","官能基異性体",8.2)+T(330,292,"fx",fm("CH_{3}CH_{2}OH"),8.4,"middle")+T(330,324,"th","エタノール",8.6,"middle")+T(600,292,"fx",fm("CH_{3}OCH_{3}"),9,"middle")+T(600,324,"th","ジメチルエーテル",9.2,"middle");
    return o;}},
 {d:12,caps:[[0,"二重結合は回転できないので、同じ側に基がつくか、反対側につくかで別の物質になります。"],[6,"同じ側がシス形、反対側がトランス形で、これをシス-トランス異性体といいます。"]],
  svg:function(){
    return T(200,44,"nm","シス形",.2,"middle")+stereo(200,165,["CH3","CH3","H","H"],.4)+T(200,270,"hv","同じ側",2.4,"middle")+
      T(600,44,"nm","トランス形",4,"middle")+stereo(600,165,["CH3","H","H","CH3"],4.2)+T(600,270,"hv","反対側",6.2,"middle")+
      T(400,318,"mut","二重結合は回転できない",8,"middle");}},
 {d:13,caps:[[0,"炭素に4つの違う原子や基がつくと、鏡に映した関係の2つの分子ができます。"],[7,"この炭素を不斉炭素原子といい、鏡像異性体どうしは重ね合わせることができません。"]],
  svg:function(){
    return T(400,40,"eq","乳酸 "+fm("CH_{3}CH(OH)COOH"),.2,"middle")+
      chiral(200,170,["COOH","H",fm("CH_{3}"),"OH"],.5)+
      '<line class="sep fadein" x1="400" y1="62" x2="400" y2="290" style="--d:2s;stroke-dasharray:6 6;stroke:var(--muted)"/>'+T(400,310,"th","鏡",2,"middle")+
      chiral(600,170,["COOH",fm("CH_{3}"),"H","OH"],3.4)+
      T(200,262,"hv","不斉炭素原子 *",5.6,"middle")+T(400,330,"hv","重ね合わせられない",8,"middle").replace('y="330"','y="334"');}},
 {d:13,caps:[[0,"C<sub>4</sub>H<sub>10</sub>O のアルコールには、炭素骨格とOHの位置の違いで、4種類があります。"],[8.5,"エーテルも加えると、C<sub>4</sub>H<sub>10</sub>O の異性体は全部で7種類になります。"]],
  svg:function(){
    var X=[100,300,500,700],NM=["1-ブタノール","2-ブタノール","2-メチル-1-プロパノール","2-メチル-2-プロパノール"],o="";
    X.forEach(function(cx,i){
      var d=(.4+i*2.2).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+(cx-95)+'" y="30" width="190" height="270" rx="12"/></g>';
      if(i<2)o+=chain(4,cx-60,150,(+d+.2).toFixed(1),.12,false,40,8)+(i===0?L(cx+60,136,cx+60,104,+d+.8)+gT(cx+60,92,"OH",+d+.8):L(cx-20,136,cx-20,104,+d+.8)+gT(cx-20,92,"OH",+d+.8));
      if(i===2)o+=bond(cx,150,cx,110,d)+bond(cx,150,cx-40,172,d)+bond(cx,150,cx+40,172,d)+atom(cx,150,d)+atom(cx,110,d)+atom(cx-40,172,d)+atom(cx+40,172,d)+L(cx,96,cx,76,+d+.8)+gT(cx,64,"OH",+d+.8);
      if(i===3)o+=bond(cx,150,cx-40,172,d)+bond(cx,150,cx+40,172,d)+bond(cx,150,cx,196,d)+atom(cx,150,d)+atom(cx-40,172,d)+atom(cx+40,172,d)+atom(cx,196,d)+L(cx,136,cx,116,+d+.8)+gT(cx,104,"OH",+d+.8);
      o+=T(cx,274,"th",NM[i],(+d+.5).toFixed(1),"middle");
    });
    return o;}},
 {d:8,caps:[[0,"異性体は、構造異性体と立体異性体に分けて整理します。シス-トランス異性体と鏡像異性体が立体異性体です。"]],
  svg:function(){
    var R=["構造異性体:骨格・位置・官能基が違う","シス-トランス異性体:二重結合の同じ側か反対側か","鏡像異性体:不斉炭素原子をもつ"],o="";
    R.forEach(function(r,i){
      var y=30+i*95,d=(.3+i*1.8).toFixed(1);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="50" y="'+y+'" width="700" height="76" rx="12"/><circle class="atom hi" cx="102" cy="'+(y+38)+'" r="26"/><text class="atxb" x="102" y="'+(y+46)+'" text-anchor="middle" style="font-family:var(--sans)">'+(i+1)+'</text></g>'+T(152,y+47,"eq",r,(+d+.2).toFixed(1));
    });
    return o;}}
];
/* ---- 1 補足シーン ---- */
var M3D=null;
function lt(x,y,ch,d,sz,cls){return '<g class="fadein" style="--d:'+d+'s"><text class="fx'+(cls?' '+cls:'')+'" x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" style="font-size:'+(sz||40)+'px">'+ch+'</text></g>';}
function tg(label,d){
  var w=26+Array.from(label).length*20,x=780-w;
  return '<g class="fadein" style="--d:'+d+'s"><rect class="chip" x="'+x+'" y="6" width="'+w+'" height="32" rx="16"/><text class="chiptx" x="'+(x+w/2)+'" y="29" text-anchor="middle" style="font-size:17px">'+label+'</text></g>';
}
var b0=basics;
var HIST={d:20,caps:[[0,"昔は、生物の体からとれる物質(砂糖や尿素など)を有機化合物、鉱物などからとれる物質を無機化合物と呼び、有機化合物は生物の「生命力」がなければつくれないと考えられていました。"],[7,"1828年、ウェーラーが無機化合物のシアン酸アンモニウムを加熱して、有機化合物の尿素をつくることに成功しました。"],[14,"この発見で生命力は不要とわかり、現在は、炭素を含む化合物を有機化合物と呼ぶようになりました。"]],
  svg:function(){
    return tg("補足",.2)+T(40,60,"nm","〜1820年代の考え方",.3)+T(40,96,"mut","生物の体からとれる物質 → 有機化合物 / 鉱物などからとれる物質 → 無機化合物",1.2)+T(40,128,"mut","「有機化合物は、生物の生命力がないと作れない」と考えられていた",3.5)+
      T(40,176,"nm","1828年 ウェーラーの実験",7)+
      T(120,238,"fxa",fm("NH_{4}OCN"),8.2,"middle")+T(120,272,"mut","シアン酸アンモニウム",8.4,"middle")+T(120,296,"mut","(無機化合物)",8.4,"middle")+
      '<g class="fadein" style="--d:9.4s"><line class="arr" x1="235" y1="228" x2="325" y2="228"/><polygon class="arrh" points="333,228 321,220 321,236"/><text class="hv" x="280" y="206" text-anchor="middle">加熱</text></g>'+
      T(470,238,"fxa",fm("CO(NH_{2})_{2}"),10.2,"middle")+T(470,272,"mut","尿素",10.4,"middle")+T(470,296,"mut","(有機化合物)",10.4,"middle")+
      T(400,326,"hv","無機物から有機物ができた → 生命力は不要",14.5,"middle");}};
var MPBP={d:21,caps:[[0,"物質の沸点は、分子どうしを引きあわせる力で決まります。この力を分子間力といい、共有結合のように原子をつなぐ力にくらべると、ずっと弱い力です。"],[6,"とくに、すべての分子にはたらく分子間力をファンデルワールス力といいます。分子が大きいほど強くなります。"],[10,"炭素数が多い鎖ほど分子が大きいので分子間力が強く、沸点は高くなります。"],[16,"分子間力が強いほど、分子をばらばらにして気体にするのに熱が必要なので、沸点が高くなるのです。"]],
  svg:function(){
    var V=[-162,-89,-42,-1,36,69],Y=function(v){return 240-(v+170)/270*140;},X=function(i){return 510+i*50;};
    var o=tg("補足",.2)+'<g class="fadein" style="--d:.2s"><rect class="card" x="20" y="56" width="370" height="216" rx="12"/></g>'+
      T(205,92,"nm","分子間力",.4,"middle")+T(205,122,"mut","分子どうしを引きあわせる弱い力",1.2,"middle")+
      '<g class="fadein" style="--d:2.4s"><rect class="atom hi" x="44" y="142" width="90" height="48" rx="22"/><rect class="atom hi" x="276" y="142" width="90" height="48" rx="22"/>'+
      '<text class="mut" x="89" y="173" text-anchor="middle">分子</text><text class="mut" x="321" y="173" text-anchor="middle">分子</text></g>'+
      '<g class="fadein" style="--d:3.2s"><line class="arr" x1="160" y1="166" x2="250" y2="166" stroke-dasharray="6 5"/><polygon class="arrh" points="144,166 158,158 158,174"/><polygon class="arrh" points="266,166 252,158 252,174"/><text class="hv" x="205" y="152" text-anchor="middle">引きあう</text></g>'+
      T(205,222,"hv","ファンデルワールス力",6,"middle")+T(205,245,"mut","すべての分子にはたらく",6.4,"middle")+T(205,265,"mut","大きい分子ほど強い",6.8,"middle")+
      '<g class="fadein" style="--d:10s"><rect class="card" x="410" y="56" width="370" height="216" rx="12"/></g>'+T(595,92,"nm","炭素数と沸点",10.2,"middle")+
      L(490,Y(0),765,Y(0),10.4,"sep")+T(426,262,"mut","炭素数",10.4);
    V.forEach(function(v,i){
      var d=(10.9+i*.7).toFixed(1);
      if(i)o+=L(X(i-1),Y(V[i-1]),X(i),Y(v),d,"bond");
      o+='<g class="fadein" style="--d:'+d+'s"><circle class="atom hi" cx="'+X(i)+'" cy="'+Y(v)+'" r="6"/></g>'+T(X(i),Y(v)-14,"mut",String(v).replace("-","−"),(+d+.2).toFixed(1),"middle")+T(X(i),262,"mut",String(i+1),d,"middle");
    });
    return o+T(400,312,"hv","分子が大きいほど分子間力が強く、沸点は高い",15.5,"middle");}};
var SOLUB={d:15,caps:[[0,"水に溶けるかどうかは、ヒドロキシ基−OHのような親水基と、炭化水素基の大きさで決まります。"],[7,"炭素が2個のエタノールは水と自由に混ざりますが、炭化水素基が長い1-ヘキサノールは水にほとんど溶けません。"],[12,"炭化水素基が大きいほど水に溶けにくい、と覚えておきましょう。"]],
  svg:function(){
    var o=tg("補足",.2)+'<g class="fadein" style="--d:.3s"><rect class="card" x="20" y="56" width="370" height="260" rx="12"/><rect class="card" x="410" y="56" width="370" height="260" rx="12"/></g>';
    o+=T(205,100,"nm","エタノール",.5,"middle")+chain(2,120,150,1,.3,false,52,0)+bond(172,150,194,150,1.3)+atom(214,150,1.3,true,20,"OH")+
      T(205,212,"hv","親水基 −OH が主役",3,"middle")+T(205,262,"mut","水と任意の割合で混ざる",4,"middle");
    o+=T(595,100,"nm","1-ヘキサノール",7,"middle")+chain(6,430,150,7.4,.2,false,40,8)+bond(630,142,658,150,8.6)+atom(678,150,8.6,true,20,"OH")+
      T(595,212,"hv","炭化水素基が長い",9.5,"middle")+T(595,262,"mut","水にほとんど溶けない",10.5,"middle");
    return o;}};
var VAL={d:34,caps:[[0,"原子の中心には原子核があり、そのまわりを電子が、電子殻という層に分かれて回っています。"],[4,"いちばん外側の電子殻にある電子を最外殻電子といい、結合に関わるので価電子ともいいます。水素1個、炭素4個、窒素5個、酸素6個です。"],[11,"最外殻の電子には、ペアになっているものと、1個だけのものがあります。1個だけの電子を不対電子、ペアになった電子を電子対といいます。"],[19,"不対電子が、ほかの原子と結びつく「手」になります。手の数は、水素1本、炭素4本、窒素3本、酸素2本です。"],[27,"ペアのままで結合に使われない電子対を、非共有電子対といいます。窒素には1組、酸素には2組あります。"]],
  svg:function(){
    var X=[250,400,550,700],CY=118,N=["H","C","N","O"],NM=["水素","炭素","窒素","酸素"];
    function dt(x,y,cls,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="edot'+(cls?' '+cls:'')+'" cx="'+x+'" cy="'+y+'" r="5.5"/></g>';}
    var o=T(20,238,"mut","価電子",8.4)+T(20,274,"mut","不対電子(手)",19)+T(20,310,"mut","非共有電子対",27)+
      '<g class="fadein" style="--d:11s"><circle class="edot" cx="30" cy="32" r="6"/></g>'+T(44,38,"mut","不対電子(1個だけ)",11)+
      '<g class="fadein" style="--d:11s"><circle class="edot p" cx="236" cy="32" r="6"/><circle class="edot p" cx="252" cy="32" r="6"/></g>'+T(268,38,"mut","電子対(ペア)",11);
    X.forEach(function(x,i){
      var K=i?28:0,R=i?56:40,d0=.3+i*.2;
      o+='<g class="fadein" style="--d:'+(1.4+i*.2)+'s">'+(K?'<circle class="shell" cx="'+x+'" cy="'+CY+'" r="'+K+'"/>':'')+'<circle class="shell" cx="'+x+'" cy="'+CY+'" r="'+R+'"/></g>'+
        atom(x,CY,d0,true,13,N[i])+T(x,204,"nm",NM[i],.6+i*.2,"middle");
      if(K)o+=dt(x-7,CY-K,"p",3.2)+dt(x+7,CY-K,"p",3.2);
    });
    /* 最外殻の電子 */
    o+=dt(250-40,CY,"",5);
    var c=400,n=550,ox=700;
    o+=dt(c,CY-56,"",5.2)+dt(c+56,CY,"",5.2)+dt(c,CY+56,"",5.2)+dt(c-56,CY,"",5.2);
    o+=dt(n-7,CY-56,"p",5.4)+dt(n+7,CY-56,"p",5.4)+dt(n+56,CY,"",5.4)+dt(n,CY+56,"",5.4)+dt(n-56,CY,"",5.4);
    o+=dt(ox-7,CY-56,"p",5.6)+dt(ox+7,CY-56,"p",5.6)+dt(ox+56,CY-7,"p",5.6)+dt(ox+56,CY+7,"p",5.6)+dt(ox,CY+56,"",5.6)+dt(ox-56,CY,"",5.6);
    [["1個",1],["4個",4],["5個",5],["6個",6]].forEach(function(v,i){o+=T(X[i],240,"nm",v[0],8.6+i*.3,"middle");});
    ["1本","4本","3本","2本"].forEach(function(v,i){o+=T(X[i],276,"nm",v,19.2+i*.4,"middle");});
    ["0組","0組","1組","2組"].forEach(function(v,i){o+=T(X[i],312,"nm",v,27.2+i*.4,"middle");});
    return o;}};
var BAL={d:27,caps:[[0,"反応式の化学式の前につける数を係数といい、左右で各原子の数が等しくなるように決めます。プロパン C₃H₈ を、酸素が十分にある状態で燃やす完全燃焼で考えましょう。完全燃焼では、炭素がすべて CO₂、水素がすべて H₂O になります。"],[9,"まず炭素。C は3個なので、CO<sub>2</sub> の係数は3です。"],[13,"次に水素。H は8個なので、H<sub>2</sub>O の係数は4です。"],[17,"最後に酸素。右辺は 3×2+4=10 個なので、O<sub>2</sub> の係数は5。反応式の完成です。"],[21,"同じ仲間の化合物をまとめて表す式を一般式といいます。炭素と水素だけの化合物(炭化水素)C<sub>x</sub>H<sub>y</sub> では、必要な O<sub>2</sub> は (x + y/4) mol。計算問題で頻出です。"]],
  svg:function(){
    function E(str,dIn,dOut){var t='<g class="fadein" style="--d:'+dIn+'s"><text class="fxa" x="400" y="102" text-anchor="middle" style="font-size:40px">'+fm(str)+'</text></g>';return dOut?'<g class="out" style="--d:'+dOut+'s">'+t+'</g>':t;}
    var c=function(n){return '<tspan class="ans">'+n+'</tspan>';};
    return tg("入試ポイント",.2)+
      E("C_{3}H_{8} + □ O_{2} → □ CO_{2} + □ H_{2}O",.4,9)+
      E("C_{3}H_{8} + □ O_{2} → "+c(3)+" CO_{2} + □ H_{2}O",9,13)+
      E("C_{3}H_{8} + □ O_{2} → 3 CO_{2} + "+c(4)+" H_{2}O",13,17)+
      '<g class="fadein" style="--d:17s"><rect class="card" x="40" y="50" width="720" height="68" rx="12" style="stroke:var(--accent)"/></g>'+
      E("C_{3}H_{8} + "+c(5)+" O_{2} → 3 CO_{2} + 4 H_{2}O",17)+
      T(50,172,"nm","① C の数: 3 個 → CO₂ の係数は 3",9.2)+
      T(50,216,"nm","② H の数: 8 個 → H₂O の係数は 4",13.2)+
      T(50,260,"nm","③ O の数: 3×2+4=10 個 → O₂ の係数は 5",17.2)+
      '<g class="fadein" style="--d:21s"><rect class="card" x="40" y="280" width="720" height="48" rx="10" style="stroke:var(--accent)"/></g>'+
      '<text class="fx fadein" x="400" y="312" text-anchor="middle" style="--d:21.4s;font-size:24px">'+fm("C_{x}H_{y} + (x + y/4) O_{2} → x CO_{2} + y/2 H_{2}O")+'</text>';}};
/* メタンの結合: 電子2個のペア → 線1本 */
b0[1]={d:26,caps:[[0,"炭素原子の最外殻には、不対電子が4個あります。これが「手」4本にあたります。"],[1.4,"水素原子が近づくと、水素の電子1個と炭素の電子1個が、2個1組のペアになります。これが4か所で起こります。"],[8,"4組の電子のペアができました。"],[10.2,"この電子のペアを共有電子対といい、共有電子対でできる結合を共有結合といいます。結合のようすを線で表した式を構造式、その線1本を価標といいます。"],[16,"原子が共有結合でつながった粒を分子といい、メタン分子の原子の種類と数を表した CH<sub>4</sub> を、分子式といいます。"],[21,"構造式の線1本が、手1本ぶんです。この手の数を原子価といいます。"]],
  svg:function(){
    var o=T(130,60,"hv","炭素の手",.3,"middle")+T(130,92,"hv","= 不対電子 4個",.3,"middle")+
      lt(400,170,"C",.1,44)+
      '<g class="fadein" style="--d:.3s"><circle class="edot" cx="40" cy="296" r="6"/><circle class="edot h" cx="170" cy="296" r="6"/></g>'+T(54,302,"mut","炭素の電子",.3)+T(184,302,"mut","水素の電子",.3);
    [[-1,0],[0,-1],[1,0],[0,1]].forEach(function(v,i){
      var t=1.4+i*1.6,TL=10.2;
      function P(r){return [400+v[0]*r,170+v[1]*r];}
      function dot(r,cls){var p=P(r);return '<circle class="edot'+(cls?' h':'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="6"/>';}
      var a=P(88),b=P(26),q=[Math.abs(v[1])*9,Math.abs(v[0])*9],m=P(55);
      function pd(sg,cls){return '<circle class="edot'+(cls?' h':'')+'" cx="'+(m[0]+sg*q[0])+'" cy="'+(m[1]+sg*q[1])+'" r="6"/>';}
      o+='<g class="fly" style="--d:'+t+'s;--fx:'+(v[0]*170)+'px;--fy:'+(v[1]*170)+'px"><text class="fx" x="'+(400+v[0]*108)+'" y="'+(170+v[1]*108)+'" text-anchor="middle" dominant-baseline="central" style="font-size:40px">H</text></g>'+
        '<g class="out" style="--d:'+(t+1.5)+'s"><g class="fadein" style="--d:.3s">'+dot(36)+'</g></g>'+
        '<g class="out" style="--d:'+(t+1.5)+'s"><g class="fadein" style="--d:'+(t+.8)+'s">'+dot(74,1)+'</g></g>'+
        '<g class="out" style="--d:'+TL+'s"><g class="fadein" style="--d:'+(t+1.5)+'s">'+pd(-1)+pd(1,1)+'</g></g>'+
        L(a[0],a[1],b[0],b[1],TL);
    });
    return o+T(130,150,"hv","構造式",10.4,"middle")+T(424,116,"hv","← 価標",11,"start")+T(660,124,"hv","分子式",16,"middle")+T(660,160,"fx",fm("CH_{4}"),13,"middle")+T(660,198,"nm","メタン",13.2,"middle")+
      T(660,252,"hv","電子2個のペア",11.2,"middle")+T(660,282,"hv","= 結合の線1本",11.6,"middle");}};
/* 共有結合の補足 */
var COV={d:26,caps:[[0,"共有結合をもう少しくわしく見ましょう。原子どうしが電子を出し合い、できた電子のペアを共有する結合でしたね。"],[6,"水素分子 H<sub>2</sub> では、2個の電子を共有して、各原子が電子2個のヘリウムと同じ配置になります。ヘリウムやネオンなどの希ガスは最外殻が満員で安定で、このような配置を希ガス型の電子配置といいます。"],[11.5,"メタンでは、炭素のまわりに共有電子対が4組あり、電子8個でネオンと同じ配置になります。最外殻に電子8個で満員になる決まりを、オクテット則といいます。"],[17,"共有結合は、おもに非金属元素(H、C、N、O など)の原子どうしの結合です。有機化合物の多くが、この結合でできています。"]],
  svg:function(){
    function ds(x,y,h,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="edot'+(h?' h':'')+'" cx="'+x+'" cy="'+y+'" r="6"/></g>';}
    var o=tg("補足",.2)+'<g class="fadein" style="--d:.2s"><rect class="card" x="20" y="56" width="370" height="216" rx="12"/></g>'+
      T(205,92,"nm",fm("水素分子 H_{2}"),.4,"middle")+
      '<g class="fadein" style="--d:1s"><circle class="shell" cx="125" cy="170" r="62"/><circle class="shell" cx="235" cy="170" r="62"/></g>'+
      lt(125,170,"H",1.4,34)+lt(235,170,"H",1.4,34)+
      '<g class="out" style="--d:4.2s"><g class="fadein" style="--d:2.4s"><circle class="edot" cx="150" cy="170" r="6"/><circle class="edot h" cx="210" cy="170" r="6"/></g></g>'+
      '<g class="fadein" style="--d:4.2s"><circle class="edot" cx="180" cy="163" r="6"/><circle class="edot h" cx="180" cy="177" r="6"/></g>'+
      T(205,258,"mut","重なった部分の電子2個が共有電子対",4.6,"middle")+
      '<g class="fadein" style="--d:11s"><rect class="card" x="410" y="56" width="370" height="216" rx="12"/></g>'+
      T(595,92,"nm",fm("メタン CH_{4}"),11.2,"middle")+
      lt(595,185,"C",11.6,40);
    [[499,185],[691,185],[595,119],[595,251]].forEach(function(p){o+=lt(p[0],p[1],"H",12,34);});
    [[543,178],[543,192],[647,178],[647,192],[588,150],[602,150],[588,220],[602,220]].forEach(function(p,i){o+=ds(p[0],p[1],i%2,12.6+Math.floor(i/2)*.4);});
    return o+T(400,314,"hv","H は電子2個、C は電子8個で安定(希ガス型の電子配置)",17.5,"middle");}};
/* 3D 球モデル */
function spin3d(t){
  var g=document.getElementById("m3d");if(!g||!M3D)return;
  var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var th=0.6+(rm?0:t*0.75),ph=0.38,ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph),out="";
  M3D.forEach(function(m){
    if(m.sw){th=0.45+m.sw*Math.sin(t*0.8);ct=Math.cos(th);st=Math.sin(th);}
    var P=m.atoms.map(function(a){
      var x=a[1]*ct+a[3]*st,z=-a[1]*st+a[3]*ct,y=a[2]*cp-z*sp,z2=a[2]*sp+z*cp,f=1+z2*0.1;
      return {k:a[0],x:m.cx+m.s*x,y:m.cy+m.s*y,z:z2,f:f,r:a[4]*f};
    }),it=[];
    m.bonds.forEach(function(b){var p=P[b[0]],q=P[b[1]],n=b[2]||1,w=(p.f+q.f)/2,dx=q.x-p.x,dy=q.y-p.y,L=Math.sqrt(dx*dx+dy*dy)||1,k,s="",off=(n>1?7:0)*w;
      for(k=0;k<n;k++){var o=(k-(n-1)/2)*off,ox=-dy/L*o,oy=dx/L*o,a1=(p.x+ox).toFixed(1),b1=(p.y+oy).toFixed(1),a2=(q.x+ox).toFixed(1),b2=(q.y+oy).toFixed(1),bw=n>1?4.6:9;
        s+='<line x1="'+a1+'" y1="'+b1+'" x2="'+a2+'" y2="'+b2+'" stroke="#6F7A80" stroke-width="'+(bw*w).toFixed(1)+'" stroke-linecap="round"/><line x1="'+a1+'" y1="'+b1+'" x2="'+a2+'" y2="'+b2+'" stroke="#E2E8EA" stroke-width="'+(bw*.4*w).toFixed(1)+'" stroke-linecap="round"/>';}
      it.push({z:(p.z+q.z)/2,s:s});});
    P.forEach(function(p){it.push({z:p.z,s:'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/><circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#kSph)"/>'});});
    it.sort(function(a,b){return a.z-b.z});
    it.forEach(function(e){out+=e.s;});
  });
  g.innerHTML=out;
}
var BALL={d:24,caps:[[0,"実際の分子は立体です。原子を球で表した分子模型を、回しながら見てみましょう。"],[6,"メタンは、炭素を中心に、水素が正四面体の頂点の向きに並びます。結合のなす角は109.5°です。"],[12,"アンモニアは三角錐形、水は折れ線形です。窒素や酸素には、結合に使わない電子対(非共有電子対)があり、その反発で形が決まります。"],[19,"紙の上では平らに書く構造式も、本当は立体です。この立体のイメージが、異性体を考えるときに役立ちます。"]],
  svg:function(){
    var s=1/Math.sqrt(3),c=.373,sn=.928,hw=.79,hh=.612;
    M3D=[
      {cx:135,cy:130,s:74,atoms:[["C",0,0,0,26],["H",s,s,s,15],["H",s,-s,-s,15],["H",-s,s,-s,15],["H",-s,-s,s,15]],bonds:[[0,1],[0,2],[0,3],[0,4]]},
      {cx:400,cy:130,s:74,atoms:[["N",0,-.2,0,24],["H",sn,c,0,15],["H",sn*Math.cos(2.094),c,sn*Math.sin(2.094),15],["H",sn*Math.cos(4.189),c,sn*Math.sin(4.189),15]],bonds:[[0,1],[0,2],[0,3]]},
      {cx:665,cy:120,s:74,atoms:[["O",0,-.2,0,23],["H",hw,hh-.2,0,15],["H",-hw,hh-.2,0,15]],bonds:[[0,1],[0,2]]}
    ];
    var defs='<defs>'+[["H","#ffffff","#b8bcc0"],["C","#8a9096","#2f3338"],["N","#7fa6f0","#2a4fa8"],["O","#f08a80","#b4291f"]].map(function(g){return '<radialGradient id="g'+g[0]+'" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="'+g[1]+'"/><stop offset="1" stop-color="'+g[2]+'"/></radialGradient>';}).join("")+'</defs>';
    var X=[135,400,665],F=["CH_{4}","NH_{3}","H_{2}O"],N=["メタン","アンモニア","水"],A=["正四面体形 109.5°","三角錐形 約107°","折れ線形 104.5°"],o=tg("立体構造",.2)+defs+'<g class="fadein" style="--d:.4s"><g id="m3d"></g></g>';
    X.forEach(function(x,i){var d=(6+i*3).toFixed(1);o+=T(x,258,"fx",fm(F[i]),d,"middle")+T(x,294,"nm",N[i],(+d+.2).toFixed(1),"middle")+T(x,324,"mut",A[i],(+d+.4).toFixed(1),"middle");});
    return o;}};
b0[7].d=10;b0[7].caps=[[0,"炭素を含む化合物を有機化合物といい、それ以外の化合物を無機化合物といいます。"],[3.5,"ただし、二酸化炭素 CO₂ や一酸化炭素 CO、炭酸塩(CaCO₃ など)、シアン化カリウム KCN などは、炭素を含んでいても昔からの扱いで無機化合物に入れます。"]];
b0[3].d=13;b0[3].caps=[[0,"炭素の手は4本。炭素どうしは、手をつなぐ数で、単結合(線1本)、二重結合(線2本)、三重結合(線3本)と、つながり方が変わります。"],[3.5,"炭素が一列に並んだ形を鎖状、途中で枝分かれした形を枝分かれ、輪になった形を環状といいます。"],[7,"線が2本の二重結合は、電子対を2組共有しています。三重結合は3組共有です。"],[10,"このつながり方の多彩さが、有機化合物の種類が非常に多い理由です。"]];
b0[2].d=15;b0[2].caps.push([10,"原子価は H=1、O=2、N=3、C=4。構造式を書くとき、この数より多く線を引いてはいけません。"]);
basics=[b0[0],HIST,b0[7],VAL,b0[1],COV,b0[2],BALL,b0[3],MPBP,b0[5],b0[6],BAL,b0[8]];

function fgTable(rows,hdrD,t0,gap){
  var o=T(30,40,"mut","官能基",hdrD)+T(150,40,"mut","名称",hdrD)+T(330,40,"mut","この官能基をもつ化合物",hdrD)+T(610,40,"mut","例",hdrD);
  rows.forEach(function(r,i){
    var y=88+i*46,d=(t0+i*gap).toFixed(1);
    o+=L(24,y+14,776,y+14,d,"sep")+'<text class="gtx fadein" x="30" y="'+y+'" style="--d:'+d+'s">'+fm(r[0])+'</text>'+T(150,y,"nm",r[1],d)+T(330,y,"hv",r[2],d)+T(610,y,"mut",r[3],d);
  });
  return o;
}
var FG1={d:37,caps:[[0,"酸素を含む官能基を整理します。官能基ごとに、名前と、その官能基をもつ化合物の種類をセットで覚えましょう。"],[4,"−OH はヒドロキシ基。炭化水素基についたものをアルコール、ベンゼン環についたものをフェノール類といいます。"],[9.2,"−CHO はホルミル基。ホルミル基をもつ化合物を、アルデヒドといいます。"],[14.4,"炭素原子に酸素原子が二重結合でついた −CO− をカルボニル基といい、両側が炭化水素基の化合物をケトンといいます。"],[19.6,"−COOH はカルボキシ基。カルボキシ基をもつ化合物を、カルボン酸といいます。"],[24.8,"炭化水素基の間に酸素原子が入った −O− をエーテル結合といい、この化合物をエーテルといいます。"],[30,"カルボン酸とアルコールから水がとれてできる −COO− をエステル結合といい、この化合物をエステルといいます。"]],
  svg:function(){return fgTable([["–OH","ヒドロキシ基","アルコール・フェノール類","エタノール"],["–CHO","ホルミル基","アルデヒド","アセトアルデヒド"],["–CO–","カルボニル基","ケトン","アセトン"],["–COOH","カルボキシ基","カルボン酸","酢酸"],["–O–","エーテル結合","エーテル","ジエチルエーテル"],["–COO–","エステル結合","エステル","酢酸エチル"]],.3,4,5.2);}};
var FG2={d:26,caps:[[0,"窒素や硫黄を含む官能基です。ここでも、名前と化合物の種類をセットで整理します。"],[4,"−NH₂ はアミノ基。アミノ基をもつ化合物を、アミンといいます。"],[9,"−NO₂ はニトロ基。ニトロ基をもつ化合物を、ニトロ化合物といいます。"],[14,"−SO₃H はスルホ基。スルホ基をもつ化合物を、スルホン酸といいます。"],[19,"カルボン酸とアミンから水がとれてできる −CONH− をアミド結合といい、この化合物をアミドといいます。"]],
  svg:function(){return fgTable([["–NH_{2}","アミノ基","アミン","アニリン"],["–NO_{2}","ニトロ基","ニトロ化合物","ニトロベンゼン"],["–SO_{3}H","スルホ基","スルホン酸","ベンゼンスルホン酸"],["–CONH–","アミド結合","アミド","アセトアニリド"]],.3,4,5);}};
var s0=structs;
structs=[s0[0],s0[3],s0[1],s0[2],FG1,FG2,s0[5]];

function rework(sc,f,caps){
  return {d:+(sc.d*f).toFixed(1),
    caps:caps.map(function(c){return [+(c[0]*f).toFixed(2),c[1]];}),
    svg:function(p,ed){return sc.svg(p,ed).replace(/--d:([\d.]+)s/g,function(m,a){return '--d:'+(+a*f).toFixed(2)+'s';});}};
}
/* ---- 3 元素分析: 用語の定義を足して間を広げる ---- */
analysis[1]=rework(analysis[1],1.8,[[0,"構造式を決めるには、順番に手順を踏みます。"],[0.5,"まず、蒸留や再結晶などで混ぜものを除いて、純粋な物質にします。"],[1.7,"次に、どの元素が何%含まれるかを調べます。これを元素分析といいます。"],[2.9,"元素の質量の割合から、原子の数の最も簡単な整数比で表した式、組成式を決めます。"],[4.1,"組成式の整数倍が分子式なので、分子量を測って分子式を決めます。"],[5.3,"最後に、同じ分子式でも構造が違う化合物(異性体)があるので、反応の違いなどから構造式を決めます。"]]);
analysis[2]=rework(analysis[2],1.5,[[0,"元素の種類は、それぞれに特有の反応で確かめます。"],[0.4,"炭素 C は、燃やすと二酸化炭素になります。二酸化炭素は、石灰水を白くにごらせます。"],[2.4,"水素 H は、燃やすと水になります。水は、無水硫酸銅(Ⅱ)を白から青に変えます。"],[4.4,"窒素 N は、試料に強塩基を加えて熱し、発生するアンモニア NH₃ が赤色リトマス紙を青くすることで調べます。"],[6.4,"硫黄 S は、硫化鉛(Ⅱ) PbS の黒い沈殿として調べます。"],[8.4,"塩素 Cl は、焼いた銅線に試料をつけて燃やすと、銅の炎色反応で青緑色になります。これをバイルシュタイン試験といいます。"]]);
analysis[3]=rework(analysis[3],1.4,[[0,"炭素と水素の質量を量る装置です。試料を酸素の気流中で完全に燃やし、酸化銅(Ⅱ) CuO で不完全燃焼の CO も CO₂ にします。"],[2.4,"生じた水と二酸化炭素を、吸収管に通します。塩化カルシウム管は水を、ソーダ石灰管は二酸化炭素を吸収します。"],[5.0,"塩化カルシウムは、水だけを吸収する乾燥剤です。水を先に吸収させます。"],[7.0,"ソーダ石灰は、NaOH と CaO の混合物で、二酸化炭素を吸収します。管の質量の増加から、H と C の質量がわかります。"],[10,"順番を逆にすると、ソーダ石灰が水まで吸ってしまうので、逆にはできません。"]]);
analysis[4]=rework(analysis[4],1.3,[[0,"試料4.6mgを燃やして、二酸化炭素8.8mgと水5.4mgが得られたとします。"],[0.8,"炭素の質量は、CO₂ の質量に、CO₂ 中の C の質量の割合 12/44 をかけて求めます。"],[4.0,"水素の質量は、H₂O の質量に、H₂O 中の H の質量の割合 2.0/18 をかけて求めます。"],[7.2,"酸素の質量は、試料の質量から C と H の質量を引いた残りです。"]]);
analysis[5]=rework(analysis[5],1.4,[[0,"各元素の質量を原子量で割ると、物質量(mol)の比、つまり原子の数の比になります。"],[4.5,"これを、最も簡単な整数比にします。"],[6.5,"この整数比で表した式が組成式で、C₂H₆O と決まります。"]]);
analysis[6]=rework(analysis[6],1.5,[[0,"分子量は、分子を構成する原子の原子量の総和です。分子式は、組成式の整数倍(n倍)になります。"],[1.0,"分子量が46で、組成式 C₂H₆O の式量も46なので n=1。分子式は C₂H₆O です。"],[1.4,"ところが、C₂H₆O には、ヒドロキシ基をもつエタノールと、エーテル結合をもつジメチルエーテルの2つの構造があります。"],[6.5,"ナトリウムと反応して水素を発生するのは、−OH をもつエタノールだけです。この違いで構造式を決められます。"]]);
analysis[7]=rework(analysis[7],1.3,analysis[7].caps);
/* ---- 4 アルカン ---- */
alkane[0]=rework(alkane[0],1.6,[[0,"炭素と水素だけでできた炭化水素のうち、炭素どうしが単結合だけで鎖状につながったものを、アルカンといいます。"],[1.2,"アルカンは、炭素の骨格に水素が目いっぱいついた、飽和炭化水素です。"]]);
alkane[1]=rework(alkane[1],1.3,[[0,"アルカンの名前は、炭素の数で決まります。炭素が1個のものがメタン、2個がエタン、3個がプロパン、4個がブタンです。"],[6.5,"炭素が1個増えるごとに、CH₂ぶんだけ大きくなります。このように、構造が似ていて CH₂ ずつ違う化合物の一群を、同族体といいます。"],[10,"炭素5個以上は、ペンタン、ヘキサン、ヘプタン、オクタン……と、数をあらわす言葉をもとに名づけます。"]]);
alkane[2]=rework(alkane[2],1.4,[[0,"炭素の数をnとすると、アルカンの分子式は CₙH₂ₙ₊₂ と表せます。このように、同じ仲間の化合物をまとめて表す式を、一般式といいます。"],[4.5,"炭素が4個なら、水素は 2×4+2 で10個です。"]]);
alkane[3]=rework(alkane[3],1.5,[[0,"C₄H₁₀ には、炭素のつながり方が違う2種類があります。分子式が同じで構造が違う化合物を、異性体といいます。"],[3.4,"とくに、炭素のつながり方(炭素骨格)が違うものを、構造異性体といいます。くわしくは第6回で扱います。"],[5.5,"枝分かれしたほうは、炭素3個の鎖に −CH₃ がついた形です。この −CH₃ をメチル基といい、名前は 2-メチルプロパンです。"]]);
alkane[4]=rework(alkane[4],1.5,[[0,"アルカンは反応しにくい物質ですが、光を当てると塩素と反応します。このように、分子中の原子が別の原子や原子団に置き換わる反応を、置換反応といいます。"],[3.4,"メタンの水素原子が1個、塩素原子に置き換わり、クロロメタンと塩化水素ができます。"]]);
alkane[5]=rework(alkane[5],1.3,[[0,"炭素が環状につながったアルカンを、シクロアルカンといいます。炭素が3個以上で、環をつくります。"],[5.5,"環をつくると、水素が2個少なくなるので、分子式は CₙH₂ₙ になります。"]]);
alkane[6]=rework(alkane[6],1.2,alkane[6].caps);
/* ---- 5 アルケン ---- */
alkenes[1]=rework(alkenes[1],1.2,[[0,"炭素どうしの結合が、単結合、二重結合、三重結合と増えると、水素の数が減っていきます。"],[6.5,"二重結合を1個もつ鎖状の炭化水素をアルケン、三重結合を1個もつ鎖状の炭化水素をアルキンといいます。どちらも不飽和炭化水素です。"]]);
alkenes[3]=rework(alkenes[3],1.3,[[0,"二重結合や三重結合のうち1本が開いて、別の原子や原子団が結びつく反応を、付加反応といいます。"],[7.0,"臭素 Br₂ が付加すると、臭素水の赤褐色が消えます。この変化は、二重結合や三重結合の検出に使えます。"]]);
alkenes[4]=rework(alkenes[4],1.4,[[0,"付加反応の例です。エチレンに水素を付加するとエタン、水を付加するとエタノールができます。触媒は、自身は変化せずに反応を速める物質です。"],[4.2,"臭素を付加すると、臭素水の赤褐色が消えます。"],[6.0,"アセチレンに塩化水素を付加すると、塩化ビニルができます。塩化ビニルは、ポリ塩化ビニルの原料です。"]]);
alkenes[5]=rework(alkenes[5],1.4,[[0,"エチレンは、エタノールに濃硫酸を加えて160〜170℃に熱してつくります。エタノールから水 H₂O がとれる反応を、脱水反応といいます。"],[6.0,"アセチレンは、炭化カルシウム CaC₂ に水を加えるだけでつくれます。"]]);
/* ---- 6 異性体 ---- */
isomers[1]=rework(isomers[1],1.3,[[0,"分子式が同じで、構造が違う物質を、異性体といいます。まず、原子のつながり方が違う場合を見ます。"],[0.4,"炭素骨格が違うものを、炭素骨格異性体といいます。ブタンと2-メチルプロパンが例です。"],[4.2,"官能基の位置が違うものを、位置異性体といいます。1-プロパノールと2-プロパノールが例です。"],[8.2,"官能基そのものが違うものを、官能基異性体といいます。エタノールとジメチルエーテルが例です。"],[10.5,"これらをまとめて、構造異性体といいます。"]]);
isomers[2]=rework(isomers[2],1.3,[[0,"二重結合は、結合を軸にした回転ができません。そのため、二重結合の炭素についた原子や原子団の配置が固定されます。"],[2.2,"同じ側にあるものを、シス形といいます。"],[4.0,"反対側にあるものを、トランス形といいます。"],[6.2,"この2つを、シス-トランス異性体(幾何異性体)といいます。"],[8.0,"二重結合は回転できないので、シスとトランスは別の物質です。"]]);
isomers[3]=rework(isomers[3],1.3,[[0,"炭素に4つの異なる原子や原子団がつくと、鏡に映した関係の2つの分子ができます。乳酸が例です。"],[5.6,"このような炭素を、不斉炭素原子といいます。"],[7.0,"鏡像異性体(光学異性体)どうしは、重ね合わせることができません。"]]);
isomers[4]=rework(isomers[4],1.2,isomers[4].caps);
isomers[5]=rework(isomers[5],1.5,[[0,"異性体は、構造異性体と立体異性体に分けて整理します。立体異性体は、原子のつながり方は同じで、空間での配置が違うものです。"],[2.3,"シス-トランス異性体と鏡像異性体が、立体異性体です。"]]);

var VID_O={4:alkane,1:basics,2:structs,3:analysis,5:alkenes,6:isomers};
KW_O[3]=[
 ["元素分析",1,"物質に含まれる元素の種類と質量の割合を調べること。"],
 ["組成式",1,"原子の数の最も簡単な整数比で表した式。例:C₂H₆O。"],
 ["分子式",1,"分子を構成する原子の種類と数を表した式。組成式の整数倍。"],
 ["分子量",1,"分子を構成する原子の原子量の総和。"],
 ["異性体",1,"分子式が同じで構造が異なる化合物。"],
 ["炭素・水素の検出",2,"C は石灰水の白濁(CO₂)、H は無水硫酸銅(Ⅱ)の白→青(H₂O)で確認。"],
 ["バイルシュタイン試験",2,"焼いた銅線に試料をつけて燃やし、青緑色の炎色反応で塩素を検出する。"],
 ["塩化カルシウム管",3,"水だけを吸収する乾燥剤の管。ソーダ石灰管より先に置く。"],
 ["ソーダ石灰管",3,"NaOH と CaO の混合物で CO₂ を吸収する管。"],
 ["質量の割合 12/44, 2/18",4,"CO₂ 中の C、H₂O 中の H の質量の割合。生成物の質量から C・H の質量を求める。"]
];
KW_O[4]=[
 ["アルカン",1,"炭素どうしが単結合だけで鎖状につながった飽和炭化水素。一般式 CₙH₂ₙ₊₂。"],
 ["同族体",2,"構造が似ていて CH₂ ずつ違う化合物の一群。"],
 ["一般式",3,"同じ仲間の化合物をまとめて表す式。"],
 ["異性体",4,"分子式が同じで構造が違う化合物。"],
 ["構造異性体",4,"原子のつながり方が違う異性体。第6回で詳しく。"],
 ["メチル基",4,"−CH₃。アルカンから H を1個除いた炭化水素基。"],
 ["置換反応",5,"分子中の原子が別の原子や原子団に置き換わる反応。"],
 ["シクロアルカン",6,"炭素が環状につながったアルカン。一般式 CₙH₂ₙ。"]
];
KW_O[5]=[
 ["アルケン",2,"二重結合を1個もつ鎖状炭化水素。一般式 CₙH₂ₙ。"],
 ["アルキン",2,"三重結合を1個もつ鎖状炭化水素。一般式 CₙH₂ₙ₋₂。"],
 ["不飽和炭化水素",2,"炭素間に二重・三重結合をもつ炭化水素。"],
 ["付加反応",4,"二重・三重結合が開き、別の原子や原子団が結びつく反応。"],
 ["臭素水",4,"赤褐色。付加反応で色が消え、不飽和結合の検出に使う。"],
 ["触媒",5,"自身は変化せず反応を速める物質。"],
 ["脱水反応",6,"エタノールから H₂O がとれてエチレンができる反応。"]
];
KW_O[6]=[
 ["異性体",1,"分子式が同じで構造が違う物質。"],
 ["炭素骨格異性体",1,"炭素骨格が違う異性体。"],
 ["位置異性体",1,"官能基の位置が違う異性体。"],
 ["官能基異性体",1,"官能基そのものが違う異性体。"],
 ["構造異性体",1,"上の3つの総称。"],
 ["シス形・トランス形",2,"二重結合の同じ側(シス)、反対側(トランス)に原子団がある形。"],
 ["シス-トランス異性体",2,"幾何異性体ともいう。二重結合が回転できないために生じる。"],
 ["不斉炭素原子",3,"4つの異なる原子・原子団が結合した炭素。"],
 ["鏡像異性体",3,"光学異性体ともいう。鏡像の関係で重ね合わせられない。"],
 ["立体異性体",5,"つながり方は同じで空間配置が違う異性体。"]
];
KW_O[2]=[
 ["炭化水素",1,"炭素と水素だけでできた化合物。例:エタン C₂H₆。"],
 ["炭化水素基",1,"炭化水素から水素原子がとれた形の原子団。分子の「骨格」にあたる部分。"],
 ["ヒドロキシ基",1,"−OH。アルコールやフェノール類がもつ官能基。"],
 ["官能基",1,"その化合物に特有の性質をあらわす原子団。"],
 ["示性式",2,"官能基がわかるように書いた化学式。例:エタノール CH₃CH₂OH。"],
 ["構造式",2,"原子のつながり方を、線ですべて表した式。"],
 ["環",3,"炭素が輪になってつながった部分。"],
 ["鎖式化合物・環式化合物",3,"環をもたない化合物を鎖式、環をもつ化合物を環式という。"],
 ["飽和化合物",3,"炭素どうしの結合がすべて単結合の化合物。"],
 ["不飽和化合物",3,"二重結合や三重結合を含む化合物。"],
 ["脂環式化合物",3,"環式化合物のうち、ベンゼン環をもたないもの。"],
 ["ベンゼン環",3,"6個の炭素が環になり、二重結合と単結合が交互に並んだ構造。"],
 ["芳香族化合物",3,"ベンゼン環をもつ化合物。"],
 ["骨格式",3,"炭素・水素を省き、頂点を炭素とみなして書く略記。"],
 ["アルコール",4,"炭化水素基にヒドロキシ基 −OH がついた化合物。"],
 ["フェノール類",4,"ベンゼン環に直接ヒドロキシ基がついた化合物。"],
 ["ホルミル基・アルデヒド",4,"−CHO をホルミル基といい、これをもつ化合物がアルデヒド。"],
 ["カルボニル基・ケトン",4,"−CO− をカルボニル基といい、両側が炭化水素基の化合物がケトン。"],
 ["カルボキシ基・カルボン酸",4,"−COOH をカルボキシ基といい、これをもつ化合物がカルボン酸。"],
 ["エーテル結合・エーテル",4,"炭化水素基の間に O が入った −O− をエーテル結合といい、この化合物がエーテル。"],
 ["エステル結合・エステル",4,"−COO− をエステル結合といい、この化合物がエステル(カルボン酸とアルコールから水がとれる)。"],
 ["アミノ基・アミン",5,"−NH₂ をアミノ基といい、これをもつ化合物がアミン。"],
 ["ニトロ基",5,"−NO₂。ニトロ基をもつ化合物がニトロ化合物。"],
 ["スルホ基",5,"−SO₃H。スルホ基をもつ化合物がスルホン酸。"],
 ["アミド結合・アミド",5,"−CONH− をアミド結合といい、この化合物がアミド。"]
];

KW_O[1]=[
 ["有機化合物",1,"炭素を含む化合物。ただし CO₂・CO・炭酸塩・KCN などは例外として無機化合物に入れる。"],
 ["無機化合物",1,"有機化合物以外の化合物。"],
 ["電子殻",3,"原子核のまわりで、電子が入っている層。内側から K殻、L殻……。"],
 ["最外殻電子(価電子)",3,"いちばん外側の電子殻にある電子。結合に関わるので価電子ともいう。H1・C4・N5・O6個。"],
 ["不対電子",3,"最外殻で、ペアをつくらず1個だけでいる電子。結合の「手」になる。"],
 ["電子対",3,"ペアになっている2個の電子。"],
 ["非共有電子対",3,"結合に使われず、原子に残っている電子対。N に1組、O に2組。"],
 ["共有電子対",4,"2つの原子が共有している電子対。"],
 ["共有結合",4,"共有電子対でできる、原子どうしの結合。"],
 ["構造式",4,"原子のつながりを線で表した式。"],
 ["価標",4,"構造式で原子をつなぐ線1本(共有電子対1組)。"],
 ["分子",4,"原子が共有結合でつながってできた粒。"],
 ["分子式",4,"分子に含まれる原子の種類と数を表した式。例:メタン CH₄。"],
 ["原子価",4,"原子がもつ「手」の数(不対電子の数)。H=1、O=2、N=3、C=4。"],
 ["希ガス型の電子配置",5,"ヘリウムやネオンなど希ガスと同じ、最外殻が満員で安定な電子配置。"],
 ["オクテット則",5,"最外殻に電子8個(H は2個)をもつと安定になるという決まり。"],
 ["非金属元素",5,"H・C・N・O・Cl など。おもに非金属どうしが共有結合をつくる。"],
 ["単結合・二重結合・三重結合",8,"共有電子対を1組・2組・3組共有する結合(構造式の線1本・2本・3本)。"],
 ["鎖状・枝分かれ・環状",8,"炭素が一列につながった形・途中で枝分かれした形・輪になった形。"],
 ["分子間力",9,"分子どうしを引きあわせる弱い力。共有結合よりずっと弱い。"],
 ["ファンデルワールス力",9,"すべての分子にはたらく分子間力。分子が大きいほど強く、沸点が高くなる。"],
 ["係数",12,"反応式で化学式の前につける数。左右で各原子の数がそろうように決める。"],
 ["完全燃焼",12,"酸素が十分にあり、炭素がすべて CO₂、水素がすべて H₂O になる燃焼。"],
 ["一般式",12,"同じ仲間の化合物をまとめて表す式。例:炭化水素の CxHy。"],
 ["炭化水素",12,"炭素と水素だけでできた化合物。"]
];


BOOKS[3].vid=VID_O;

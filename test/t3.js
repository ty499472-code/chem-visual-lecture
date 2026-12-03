globalThis.document={querySelector:()=>null,querySelectorAll:()=>[],addEventListener:()=>{},documentElement:{setAttribute(){}},getElementById:()=>null};globalThis.window={};globalThis.localStorage={getItem(){return null},setItem(){}};


var ED={general:{name:"",note:""}};
var CH_O=[
 {roman:"Ⅰ",title:"有機化学のはじめに",pages:[[1,"有機化合物とは",0],[2,"構造式と分類",0],[3,"元素分析と構造決定",0]]},
 {roman:"Ⅱ",title:"炭化水素",pages:[[4,"アルカンとシクロアルカン",0],[5,"アルケンとアルキン",0],[6,"異性体",0]]},
 {roman:"Ⅲ",title:"酸素を含む化合物",pages:[[7,"アルコールとエーテル",0],[8,"アルデヒドとケトン",0],[9,"カルボン酸とエステル",0],[10,"油脂とセッケン",0]]},
 {roman:"Ⅳ",title:"芳香族化合物",pages:[[11,"ベンゼンと置換反応",0],[12,"フェノール類",0],[13,"芳香族カルボン酸",0],[14,"芳香族アミンとアゾ染料",0],[15,"混合物の分離",0]]},
 {roman:"Ⅴ",title:"入試で差がつく整理",pages:[[16,"反応のつながり図",0],[17,"構造決定の演習",0]]}
];
var KW_O={};

var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
/* 化学式: _{..} を添字にする(SVG用) */
function fm(s){
  var parts=s.split(/(_\{[^}]*\})/),out="",pend=false;
  parts.forEach(function(t){
    if(!t)return;
    if(t.indexOf("_{")===0){out+='<tspan dy="0.26em" font-size="68%">'+t.slice(2,-1)+'</tspan>';pend=true;}
    else{out+=pend?'<tspan dy="-0.177em">'+t+'</tspan>':t;pend=false;}
  });
  return out;
}
function bond(x1,y1,x2,y2,d){return '<line class="bond fadein" style="--d:'+d+'s" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}
function atom(x,y,d,hi,r,lab){
  r=r||14;lab=(lab===undefined)?"C":lab;
  return '<g class="fadein" style="--d:'+d+'s"><circle class="atom'+(hi?' hi':'')+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'+(lab?'<text class="atxt" x="'+x+'" y="'+(y+5)+'" text-anchor="middle">'+lab+'</text>':'')+'</g>';
}
function chain(n,x0,y0,d0,gap,hiLast,step,amp){
  step=step||52;amp=amp===undefined?9:amp;d0=+d0;
  var pts=[],b="",a="",i;
  for(i=0;i<n;i++)pts.push([x0+i*step,y0+(i%2?-amp:amp)]);
  for(i=0;i<n-1;i++)b+=bond(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],(d0+i*gap+gap/2).toFixed(2));
  for(i=0;i<n;i++)a+=atom(pts[i][0],pts[i][1],(d0+i*gap).toFixed(2),hiLast&&i===n-1);
  return b+a;
}
function ring(n,cx,cy,r,d){
  var pts=[],b="",a="",i;
  for(i=0;i<n;i++){var ang=(-90+360*i/n)*Math.PI/180;pts.push([cx+r*Math.cos(ang),cy+r*Math.sin(ang)]);}
  for(i=0;i<n;i++){var p=pts[i],q=pts[(i+1)%n];b+=bond(p[0].toFixed(1),p[1].toFixed(1),q[0].toFixed(1),q[1].toFixed(1),d);}
  for(i=0;i<n;i++)a+=atom(pts[i][0].toFixed(1),pts[i][1].toFixed(1),d,false,7,"");
  return b+a;
}
function titleSVG(page,extra){
  var ch=CHAPTERS[page.ch],len=Array.from(page.title).length,fs=Math.min(84,Math.floor(680/len));
  return '<text class="eyebrow fadein" x="60" y="80" style="--d:.1s">'+esc(ch.title)+'</text>'+
    '<text class="bigt fadein" x="60" y="'+(150+Math.round(fs/2))+'" font-size="'+fs+'" style="--d:.4s">'+esc(page.title)+'</text>'+(extra||"");
}

/* ---- 試作の動画: 3 アルカン・シクロアルカン ---- */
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
function T(x,y,cls,s,d,an){return '<text class="'+cls+' fadein" x="'+x+'" y="'+y+'"'+(an?' text-anchor="'+an+'"':'')+' style="--d:'+d+'s">'+s+'</text>';}
function L(x1,y1,x2,y2,d,cls){return '<line class="'+(cls||'bond')+' fadein" style="--d:'+d+'s" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}
/* 空欄つきの答え表示 */
function bl(x,y,w,ans,d,ed,fs){
  fs=fs||22;var cx=x+w/2,o="";
  if(ed==="sg"){
    o+='<g class="fadein" style="--d:'+d+'s"><rect class="blank" x="'+x+'" y="'+(y-fs-3)+'" width="'+w+'" height="'+(fs+14)+'" rx="6"/></g>';
    return o+'<text class="ans fadein" x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="'+fs+'" style="--d:'+(d+3)+'s">'+ans+'</text>';
  }
  return '<text class="ans fadein" x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="'+fs+'" style="--d:'+d+'s">'+ans+'</text>';
}
function hand(cx,cy,n,d){
  var o="";
  if(n>=1)o+=L(cx-22,cy,cx-50,cy,d,"hand");
  if(n>=2)o+=L(cx+22,cy,cx+50,cy,d,"hand");
  if(n>=3)o+=L(cx,cy-22,cx,cy-50,d,"hand");
  if(n>=4)o+=L(cx,cy+22,cx,cy+50,d,"hand");
  return o;
}
function hatom(cx,cy,n,lab,d){
  return hand(cx,cy,n,d)+'<g class="fadein" style="--d:'+d+'s"><circle class="atom" cx="'+cx+'" cy="'+cy+'" r="22"/><text class="atxb" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle">'+lab+'</text></g>';
}
function sfT(x,y,s,d){return T(x,y+9,"sf",s,d,"middle");}
/* ---- 1 有機化合物とは ---- */
function flyH(cx,cy,fx,fy,d){
  return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px"><circle class="atom" cx="'+cx+'" cy="'+cy+'" r="20"/><text class="atxb" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle">H</text></g>';
}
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
    var P=m.atoms.map(function(a){
      var x=a[1]*ct+a[3]*st,z=-a[1]*st+a[3]*ct,y=a[2]*cp-z*sp,z2=a[2]*sp+z*cp,f=1+z2*0.1;
      return {k:a[0],x:m.cx+m.s*x,y:m.cy+m.s*y,z:z2,f:f,r:a[4]*f};
    }),it=[];
    m.bonds.forEach(function(b){var p=P[b[0]],q=P[b[1]];it.push({z:(p.z+q.z)/2,s:'<line x1="'+p.x.toFixed(1)+'" y1="'+p.y.toFixed(1)+'" x2="'+q.x.toFixed(1)+'" y2="'+q.y.toFixed(1)+'" stroke="#9aa0a6" stroke-width="'+(8*(p.f+q.f)/2).toFixed(1)+'" stroke-linecap="round"/>'});});
    P.forEach(function(p){it.push({z:p.z,s:'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/>'});});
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


var CH_K=[
 {roman:"Ⅰ",title:"物質の構成",pages:[[1,"物質の分類",0],[2,"混合物の分離",0],["補2","混合物の分離【発展・補足】",0],[3,"構成元素の確認",0],["補3","構成元素の確認【発展・補足】",0],[4,"状態変化と熱運動",0],[5,"原子の構造",0],["補5","原子の構造【発展・補足】",0],[6,"電子配置",0],[7,"周期表と元素の性質",0]]},
 {roman:"Ⅱ",title:"化学結合",pages:[[8,"イオンとイオン結合",0],[9,"共有結合と分子",0],[10,"金属結合と結晶",0]]},
 {roman:"Ⅲ",title:"物質の変化",pages:[[11,"原子量と物質量",0],[12,"化学反応式と量的関係",0],[13,"酸と塩基",0],[14,"酸化還元反応",0],[15,"化学基礎のまとめ",0]]}
];
var KW_K={};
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
  else if(kind==="CO2")a=[["O",-19,0,9],["C",0,0,8],["O",19,0,9]];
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
/* ========== 実験器具の部品ライブラリ(ガラスの質感つき) ==========
   使い方: GW.beaker(cx,底y,幅,高さ,{lv:液面0-1,liq:色,anim:[d,dur,s0,s1],spout:1})
   どの部品も「底の中心 (cx, 底y)」を基準に置く。 */
var PDEFS='<defs>'
+'<linearGradient id="pgG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".78"/><stop offset=".16" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>'
+'<linearGradient id="pgL" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>'
+'<linearGradient id="pgM" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8B949A"/><stop offset=".35" stop-color="#E7EBED"/><stop offset=".7" stop-color="#B3BBC0"/><stop offset="1" stop-color="#7C858B"/></linearGradient>'
+'<linearGradient id="pgR" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#A9784B"/><stop offset=".4" stop-color="#D9B58C"/><stop offset="1" stop-color="#94673F"/></linearGradient>'
+'<linearGradient id="pgW" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#F1F1EC"/><stop offset="1" stop-color="#D8D8D0"/></linearGradient>'
+'<linearGradient id="gTmp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB6E8" stop-opacity=".4"/><stop offset="1" stop-color="#F08A4B" stop-opacity=".4"/></linearGradient><radialGradient id="pgS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
+'<pattern id="gz" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:var(--muted);stroke-width:.8;fill:none"/></pattern></defs>';
var PI="stroke:var(--ink);stroke-width:2;stroke-linejoin:round;stroke-linecap:round";
var PGL="fill:#DCEFF4;fill-opacity:.22;"+PI;   /* ガラスの本体 */
var PLQ="#BFE0F0";
function pLv(inner,a){return a?lvl(inner,a[0],a[1],a[2],a[3]):inner;}
function pShadow(cx,y,w){return '<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w*.62)+'" ry="'+(w*.09)+'" style="fill:url(#pgS)"/>';}
var GW={
 /* 影 */
 shadow:pShadow,
 /* ビーカー */
 beaker:function(cx,by,w,h,o){o=o||{};
  var l=cx-w/2,r=cx+w/2,t=by-h,rr=Math.min(10,w*.12),s="",lv=o.lv===undefined?0:o.lv,ly=by-h*lv+ (0);
  var body='M'+l+' '+t+' L'+l+' '+(by-rr)+' Q'+l+' '+by+' '+(l+rr)+' '+by+' L'+(r-rr)+' '+by+' Q'+r+' '+by+' '+r+' '+(by-rr)+' L'+r+' '+t;
  if(lv>0||o.anim){
    var top=o.anim?by-h*o.anim[3]:ly; /* アニメ時は最終液面を高さとして描き、lvl で伸縮 */
    var topA=o.anim?by-h*(o.lvTop||o.anim[3]):ly;
    var liq='<path d="M'+(l+1.5)+' '+topA+' L'+(l+1.5)+' '+(by-rr)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+rr)+' '+(by-1.5)+' L'+(r-rr)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+topA+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>'
      +'<path d="M'+(l+1.5)+' '+topA+' L'+(l+1.5)+' '+(by-rr)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+rr)+' '+(by-1.5)+' L'+(r-rr)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+topA+' Z" style="fill:url(#pgL)"/>'
      +'<ellipse cx="'+cx+'" cy="'+topA+'" rx="'+(w/2-2)+'" ry="2.6" style="fill:#fff;fill-opacity:.55"/>';
    s+=o.anim?'<g class="fadein" style="--d:'+o.anim[0]+'s">'+pLv(liq,o.anim)+'</g>':liq;
  }
  s=s?'<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>'+s:'<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  /* ふち(注ぎ口つき) */
  s+='<path d="M'+(l-3)+' '+(t-1)+' L'+(r+3)+' '+(t-1)+'" style="'+PI+';stroke-width:2.2"/>';
  if(o.spout)s+='<path d="M'+(l-3)+' '+(t-1)+' L'+(l-10)+' '+(t-4)+'" style="'+PI+'"/>';
  /* 目盛り */
  if(w>=60&&!o.nograd)for(var i=1;i<=4;i++){var yy=by-h*i/5,long=i%2===0;s+='<path d="M'+(r-1)+' '+yy+' L'+(r-(long?14:8))+' '+yy+'" style="stroke:var(--ink);stroke-width:1.3;opacity:.65"/>';}
  /* ガラスの反射 */
  s+='<rect x="'+(l+4)+'" y="'+(t+6)+'" width="'+Math.max(4,w*.06)+'" height="'+(h-rr-16)+'" rx="3" style="fill:#fff;fill-opacity:.55"/>';
  s+='<rect x="'+(l+3)+'" y="'+t+'" width="'+(w-6)+'" height="'+h+'" style="fill:url(#pgG);opacity:.55;pointer-events:none"/>';
  return s;},
 /* 三角フラスコ: 底幅wb・首幅wn・全高h・首の高さhn */
 flaskE:function(cx,by,wb,wn,h,hn,o){o=o||{};
  var l=cx-wb/2,r=cx+wb/2,nl=cx-wn/2,nr=cx+wn/2,t=by-h,sh=by-(h-hn),s="";
  var body='M'+nl+' '+t+' L'+nl+' '+sh+' L'+l+' '+(by-4)+' Q'+l+' '+by+' '+(l+6)+' '+by+' L'+(r-6)+' '+by+' Q'+r+' '+by+' '+r+' '+(by-4)+' L'+nr+' '+sh+' L'+nr+' '+t;
  var lv=o.lv||0;
  if(lv>0||o.anim){var f=o.anim?o.anim[3]:lv,y=by-(h-hn)*f;
    /* 液面での幅: 斜辺上の位置(y) */
    var k=(by-y)/(by-sh),wl=l+(nl-l)*k,wr=r-(r-nr)*k;
    var liq='<path d="M'+wl+' '+y+' L'+(l+1.5)+' '+(by-4)+' Q'+(l+1.5)+' '+(by-1.5)+' '+(l+7)+' '+(by-1.5)+' L'+(r-7)+' '+(by-1.5)+' Q'+(r-1.5)+' '+(by-1.5)+' '+(r-1.5)+' '+(by-4)+' L'+wr+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/><ellipse cx="'+cx+'" cy="'+y+'" rx="'+((wr-wl)/2)+'" ry="2.6" style="fill:#fff;fill-opacity:.5"/>';
    s+=pLv(liq,o.anim);}
  s='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>'+s;
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(nl-3)+' '+t+' L'+(nr+3)+' '+t+'" style="'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(l+10)+' '+(by-10)+' L'+(nl-3)+' '+(sh+4)+'" style="stroke:#fff;stroke-width:4;stroke-opacity:.55;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.5;stroke:none"/>';
  return s;},
 /* 丸底(平底)フラスコ: 中心(cx,cy)・半径r・首 */
 flaskR:function(cx,cy,r,nw,nh,o){o=o||{};
  var a=Math.asin(nw/2/r),dx=r*Math.cos(a),ny=cy-dx,s="",body='M'+(cx-nw/2)+' '+(ny-nh)+' L'+(cx-nw/2)+' '+ny+' A'+r+' '+r+' 0 1 0 '+(cx+nw/2)+' '+ny+' L'+(cx+nw/2)+' '+(ny-nh);
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  if(o.lv){var y=cy+r-2*r*o.lv,hw=Math.sqrt(Math.max(0,r*r-(y-cy)*(y-cy)));
    s+=pLv('<path d="M'+(cx-hw)+' '+y+' A'+r+' '+r+' 0 '+(o.lv>.5?1:0)+' 0 '+(cx+hw)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/><ellipse cx="'+cx+'" cy="'+y+'" rx="'+hw+'" ry="2.6" style="fill:#fff;fill-opacity:.5"/>',o.anim);}
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<path d="M'+(cx-r*.62)+' '+(cy+r*.32)+' A'+(r*.7)+' '+(r*.7)+' 0 0 1 '+(cx-r*.5)+' '+(cy-r*.5)+'" style="stroke:#fff;stroke-width:4.5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.45;stroke:none"/>';
  return s;},
 /* 試験管 */
 tube:function(cx,by,w,h,o){o=o||{};var l=cx-w/2,r=cx+w/2,t=by-h,rr=w/2,s="";
  var body='M'+l+' '+t+' L'+l+' '+(by-rr)+' A'+rr+' '+rr+' 0 0 0 '+r+' '+(by-rr)+' L'+r+' '+t;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.18;stroke:none"/>';
  if(o.lv||o.anim){var f=o.anim?(o.lvTop||o.anim[3]):o.lv,y=by-h*f;s+=o.anim?'<g class="fadein" style="--d:'+o.anim[0]+'s">'+pLv('<path d="M'+(l+1.5)+' '+y+' L'+(l+1.5)+' '+(by-rr)+' A'+(rr-1.5)+' '+(rr-1.5)+' 0 0 0 '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>',o.anim)+'</g>':pLv('<path d="M'+(l+1.5)+' '+y+' L'+(l+1.5)+' '+(by-rr)+' A'+(rr-1.5)+' '+(rr-1.5)+' 0 0 0 '+(r-1.5)+' '+(by-rr)+' L'+(r-1.5)+' '+y+' Z" style="fill:'+(o.liq||PLQ)+';fill-opacity:.88"/>',null);}
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/><path d="M'+(l-2)+' '+t+' L'+(r+2)+' '+t+'" style="'+PI+'"/>';
  s+='<rect x="'+(l+3)+'" y="'+(t+6)+'" width="3" height="'+(h-w-10)+'" rx="1.5" style="fill:#fff;fill-opacity:.6"/>';
  return s;},
 /* ろうと(円錐形): 上端中心 (cx,top)・上端幅w・錐の高さh・足の長さst */
 funnel:function(cx,top,w,h,st,o){o=o||{};var l=cx-w/2,r=cx+w/2,sw=o.sw||7,s="";
  var body='M'+l+' '+top+' L'+(cx-sw/2)+' '+(top+h)+' L'+(cx-sw/2)+' '+(top+h+st)+' L'+(cx+sw/2)+' '+(top+h+st+(o.cut?10:0))+' L'+(cx+sw/2)+' '+(top+h)+' L'+r+' '+top;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  if(o.paper)s+='<path d="M'+(l+6)+' '+(top+3)+' L'+(cx-1)+' '+(top+h-1)+' L'+(r-6)+' '+(top+3)+' Z" style="fill:#fff;fill-opacity:.9;stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/><path d="M'+(l-2)+' '+top+' L'+(r+2)+' '+top+'" style="'+PI+'"/>';
  s+='<path d="M'+(l+8)+' '+(top+4)+' L'+(cx-sw/2-1)+' '+(top+h-4)+'" style="stroke:#fff;stroke-width:3.5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  return s;},
 /* ゴム栓: 上端中心 (cx,top)・上幅wt・下幅wb・高さh */
 stopper:function(cx,top,wt,wb,h){return '<polygon points="'+(cx-wt/2)+','+top+' '+(cx+wt/2)+','+top+' '+(cx+wb/2)+','+(top+h)+' '+(cx-wb/2)+','+(top+h)+'" style="fill:url(#pgR);stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>';},
 /* 金属(スタンド・クランプの棒など)の長方形 */
 rod:function(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(3,w/2)+'" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/>';},
 /* スタンドの台(立体): 左上 (x,y)・幅w */
 base:function(x,y,w){return '<polygon points="'+x+','+y+' '+(x+w)+','+y+' '+(x+w+16)+','+(y-12)+' '+(x+16)+','+(y-12)+'" style="fill:#C9D0D4;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="11" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/><polygon points="'+(x+w)+','+y+' '+(x+w+16)+','+(y-12)+' '+(x+w+16)+','+(y-1)+' '+(x+w)+','+(y+11)+'" style="fill:#8B949A;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round"/>';},
 /* ガスバーナー: 底中心 (cx,by)・高さh。flame:true で炎 */
 burner:function(cx,by,h,o){o=o||{};var s='<ellipse cx="'+cx+'" cy="'+by+'" rx="26" ry="6" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/>';
  s+='<path d="M'+(cx-5)+' '+by+' L'+(cx-4)+' '+(by-h+12)+' L'+(cx+4)+' '+(by-h+12)+' L'+(cx+5)+' '+by+' Z" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.6"/>';
  s+='<rect x="'+(cx-7)+'" y="'+(by-h)+'" width="14" height="'+(h-10)+'" rx="2" style="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(cx-9)+'" y="'+(by-h+(h-10)*.58)+'" width="18" height="8" rx="2" style="fill:#6E767B;stroke:var(--ink);stroke-width:1.6"/>';
  s+='<path d="M'+(cx+5)+' '+(by-4)+' C'+(cx+30)+' '+(by+6)+' '+(cx+44)+' '+(by-6)+' '+(cx+60)+' '+(by-2)+'" style="stroke:var(--ink);stroke-width:5;fill:none;stroke-linecap:round"/>';
  if(o.flame!==false)s+='<g class="flame"><path d="M'+cx+' '+(by-h-2)+' C'+(cx-9)+' '+(by-h-12)+' '+(cx-7)+' '+(by-h-30)+' '+cx+' '+(by-h-42)+' C'+(cx+7)+' '+(by-h-30)+' '+(cx+9)+' '+(by-h-12)+' '+cx+' '+(by-h-2)+' Z" style="fill:#7FB2F5;stroke:#3C6FC4;stroke-width:1.2;fill-opacity:.9"/><path d="M'+cx+' '+(by-h-4)+' C'+(cx-4)+' '+(by-h-10)+' '+(cx-3)+' '+(by-h-20)+' '+cx+' '+(by-h-26)+' C'+(cx+3)+' '+(by-h-20)+' '+(cx+4)+' '+(by-h-10)+' '+cx+' '+(by-h-4)+' Z" style="fill:#F6E27A;stroke:none"/></g>';
  return o.flip?'<g transform="translate('+(2*cx)+' 0) scale(-1 1)">'+s+'</g>':s;},
 /* 三脚と金網 */
 tripod:function(cx,by,w,h){var l=cx-w/2,r=cx+w/2,t=by-h;return '<path d="M'+(l+6)+' '+t+' L'+l+' '+by+' M'+(cx)+' '+(t+4)+' L'+cx+' '+by+' M'+(r-6)+' '+t+' L'+r+' '+by+'" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round;fill:none"/><ellipse cx="'+cx+'" cy="'+t+'" rx="'+(w/2)+'" ry="6" style="fill:#D5DADD;fill-opacity:.9;stroke:var(--ink);stroke-width:2"/><ellipse cx="'+cx+'" cy="'+t+'" rx="'+(w/2-3)+'" ry="4" style="fill:url(#gz);stroke:none"/>';},
 /* 分液ろうと: 底(活栓の先)中心 (cx,by)・全高h */
 sep:function(cx,by,h,o){o=o||{};var s="",t=by-h,bw=44,bt=t+h*.14,bb=by-h*.16;
  var body='M'+(cx-6)+' '+t+' L'+(cx-6)+' '+bt+' C'+(cx-bw)+' '+(bt+h*.12)+' '+(cx-bw)+' '+(bb-h*.18)+' '+(cx-5)+' '+bb+' L'+(cx-5)+' '+(by-8)+' L'+(cx+5)+' '+(by-8)+' L'+(cx+5)+' '+bb+' C'+(cx+bw)+' '+(bb-h*.18)+' '+(cx+bw)+' '+(bt+h*.12)+' '+(cx+6)+' '+bt+' L'+(cx+6)+' '+t;
  s+='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  s+='<path d="'+body+'" style="fill:none;'+PI+';stroke-width:2.2"/>';
  s+='<rect x="'+(cx-14)+'" y="'+(by-h*.17)+'" width="28" height="10" rx="3" style="fill:url(#pgW);stroke:var(--ink);stroke-width:1.8"/><rect x="'+(cx-3)+'" y="'+(by-h*.17+10)+'" width="6" height="14" style="fill:url(#pgW);stroke:var(--ink);stroke-width:1.5"/>';
  s+='<path d="M'+(cx-bw+10)+' '+(bt+h*.2)+' C'+(cx-bw+6)+' '+(bt+h*.32)+' '+(cx-bw+10)+' '+(bb-h*.28)+' '+(cx-bw+18)+' '+(bb-h*.18)+'" style="stroke:#fff;stroke-width:5;stroke-opacity:.6;stroke-linecap:round;fill:none"/>';
  s+='<path d="'+body+' Z" style="fill:url(#pgG);opacity:.4;stroke:none"/>';
  return s;},
 /* ガラス管(ゴム管): パスと太さ */
 hose:function(d,w){return tube(d,w,"#C9BFAE");}
};
/* ========== 第1回 物質の分類 ========== */
var L1=[
{d:6,caps:[[0,"第1回は、物質をどう分類するかを学びます。"]],svg:title1("元素・単体・化合物・純物質・混合物・同素体")},
/* 1 原子と分子 */
{d:18,caps:[[0,"身のまわりの物質は、とても小さな粒でできています。物質をつくる基本の粒を、原子といいます。"],[5.5,"原子がいくつか結びついてできた粒を、分子といいます。水の分子は、酸素原子1個と水素原子2個からできています。"],[12.5,"原子の中身は、第5回でくわしく見ます。"]],
 svg:function(){
  var o=cardR(40,40,220,240,.2)+cardR(290,40,220,240,.2)+cardR(540,40,220,240,.2);
  o+=tt(150,84,"原子",.5,28,"ttl")+mol("Ar",150,170,2.6,1.2)+tt(150,250,"アルゴン原子 Ar",1.6,18,"mut");
  o+=tt(400,84,"分子",6,28,"ttl")+mol("H2O",400,165,2.4,6.4)+tt(400,250,"水分子 "+fm("H_{2}O"),7.2,18,"mut");
  o+=tt(650,84,"分子",9,28,"ttl")+mol("O2",650,170,2.4,9.4)+tt(650,250,"酸素分子 "+fm("O_{2}"),10,18,"mut");
  return o;}},
/* 2 元素 */
{d:28,caps:[[0,"物質を構成する基本的な成分を、元素といいます。元素は約120種類あり、そのうち約90種類が自然界に存在します。"],[9,"元素は、ラテン語名などの頭文字、またはそれに小文字を添えた、元素記号で表します。"],[15,"水素 H、炭素 C、窒素 N、酸素 O、ナトリウム Na、硫黄 S、リン P、鉄 Fe、銅 Cu は、よく出てくる元素です。"],[23,"原子は「粒」の名前、元素は「原子の種類」の名前です。"]],
 svg:function(){
  var N=["水素","炭素","窒素","酸素","ナトリウム","硫黄","リン","鉄","銅"],S=["H","C","N","O","Na","S","P","Fe","Cu"],o="";
  o+=tt(36,90,"元素名",.4,17,"mut","start")+tt(36,170,"元素記号",.6,17,"mut","start");
  N.forEach(function(n,i){var x=140+i*72,d=15.2+i*.6;o+=cardR(x-34,100,68,100,d)+tt(x,140,n,d+.1,i==4?13:17,"nm")+tt(x,182,S[i],d+.3,30,"fx");});
  return o;}},
/* 3 単体と化合物 */
{d:46,caps:[[0,"元素の組み合わせで、物質を分けてみます。1種類の元素だけからなる物質を、単体といいます。"],[7,"水素 H₂、酸素 O₂、塩素 Cl₂、ナトリウム Na、鉄 Fe などが単体です。"],[18,"2種類以上の元素からなる物質を、化合物といいます。"],[24,"水 H₂O、二酸化炭素 CO₂、塩化ナトリウム NaCl、エタノール C₂H₆O などが化合物です。"],[35,"「酸素」「水素」のように、元素と単体は同じ名前で呼ばれることが多いので、注意しましょう。"]],
 svg:function(){
  var o=cardR(30,36,360,264,.2)+cardR(410,36,360,264,17)+tt(210,78,"単体",.4,28,"ttl")+tt(590,78,"化合物",17.4,28,"ttl");
  o+=tt(210,106,"1種類の元素だけ",1,18,"mut")+tt(590,106,"2種類以上の元素",18,18,"mut");
  o+=mol("H2",80,160,1.6,7.4)+tt(80,206,fm("H_{2}"),7.6,22,"fx")+mol("O2",160,160,1.6,8.2)+tt(160,206,fm("O_{2}"),8.4,22,"fx")+mol("Cl2",250,160,1.5,9)+tt(250,206,fm("Cl_{2}"),9.2,22,"fx")+mol("Na",320,160,1.7,9.8)+tt(320,206,"Na",10,22,"fx")+mol("Fe",160,252,1.7,10.6)+tt(160,288,"Fe",10.8,22,"fx");
  o+=mol("H2O",480,165,1.7,24.4)+tt(480,216,fm("H_{2}O"),24.6,22,"fx")+mol("CO2",610,160,1.5,25.2)+tt(610,206,fm("CO_{2}"),25.4,22,"fx")+tt(520,262,"NaCl",26,26,"fx")+tt(680,262,fm("C_{2}H_{6}O"),26.6,26,"fx");
  o+=tg("注意",35)+tt(400,324,"「元素」と「単体」は同じ名前で呼ばれやすい",35.5,21,"hv");
  return o;}},
/* 4 純物質 */
{d:34,caps:[[0,"1種類の物質だけからなるものを、純物質といいます。純物質は、単体か化合物のどちらかです。"],[9,"酸素だけを集めた容器の中は、すべて同じ酸素分子 O₂ です。水だけを集めた容器の中は、すべて同じ水分子 H₂O です。"],[19,"純物質は、決まった融点・沸点・密度を示します。融点は固体が液体になる温度、沸点は液体が沸騰して気体になる温度、密度は体積1あたりの質量です。"]],
 svg:function(){
  var o=tt(200,32,"酸素(単体)",9,22,"nm")+tt(600,32,"水(化合物)",12,22,"nm");
  o+='<g class="fadein" style="--d:.3s"><rect class="glass" x="80" y="46" width="240" height="190" rx="14"/><rect class="glass" x="480" y="46" width="240" height="190" rx="14"/></g>';
  scatter(14,200,142,0,48,5,"rect",90,70).forEach(function(p,i){o+=mol("O2",p[0].toFixed(1),p[1].toFixed(1),1.4,9.4+i*.1,p[2]);});
  scatter(14,600,142,0,48,9,"rect",90,70).forEach(function(p,i){o+=mol("H2O",p[0].toFixed(1),p[1].toFixed(1),1.3,12.4+i*.1,p[2]);});
  o+=tt(200,262,"すべて同じ分子",13,19,"mut")+tt(600,262,"すべて同じ分子",13.4,19,"mut");
  o+=tg("補足",19)+tt(400,314,"純物質の水:融点 0℃・沸点 100℃(一定)",20,22,"hv");
  return o;}},
/* 5 混合物(空気) */
{d:44,caps:[[0,"2種類以上の物質が混じり合っているものを、混合物といいます。"],[5,"空気を、分子のレベルで見てみましょう。空気は、窒素 N₂ が約78%、酸素 O₂ が約21%、そのほかにアルゴン Ar などが混じった混合物です。"],[17,"混じっていても、それぞれの分子は、自分の性質を保っています。"],[24,"混合物では、混ざる割合が決まっていません。"],[31,"そのため、混合物の融点や沸点は、混ざる割合によって変わります。"]],
 svg:function(){
  var o="",cx=250,cy=186,R=138;
  o+='<g class="fadein" style="--d:.3s"><circle class="glass" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/></g>'+tt(cx,22,"空気(拡大したようす)",.4,18,"mut");
  var P=scatter(16,cx,cy,R-26,50,3),k=0;
  P.forEach(function(p,i){var kind=(i===5)?"Ar":(i%5===0)?"O2":"N2";o+=mol(kind,p[0].toFixed(1),p[1].toFixed(1),1.3,5.6+i*.18,p[2]);});
  o+=cardR(450,40,320,160,5)+mol("N2",486,80,1.4,6)+tt(526,87,"窒素 "+fm("N_{2}")+" 約78%",6.2,19,"nm","start")+mol("O2",486,130,1.4,7)+tt(526,137,"酸素 "+fm("O_{2}")+" 約21%",7.2,19,"nm","start")+mol("Ar",486,180,1.4,8)+tt(526,187,"アルゴン Ar など 約1%",8.2,17,"nm","start");
  o+=tt(610,236,"割合は決まっていない",24.5,22,"hv")+tt(610,282,"→ 沸点・融点も変わる",31.5,22,"hv");
  return o;}},
/* 6 溶液 */
{d:24,caps:[[0,"食塩水で、用語を確認します。"],[3,"物質を溶かしている液体を溶媒、溶けている物質を溶質、溶質が溶媒に溶けた液全体を溶液といいます。"],[9,"溶質の食塩 NaCl は固体で、ナトリウムイオン Na⁺ と塩化物イオン Cl⁻ が並んでできています。水に入れると、このイオンにばらばらに分かれて、全体に広がります。これを電離といいます。"],[18,"溶媒が水の溶液は、とくに水溶液といいます。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><path class="glass" d="M240 60 L240 250 Q240 275 265 275 L535 275 Q560 275 560 250 L560 60"/><path d="M243 120 L243 250 Q243 272 265 272 L535 272 Q557 272 557 250 L557 120Z" class="water"/></g>';
  /* 固体の NaCl(イオンが規則正しく並ぶ)→ 電離して広がる */
  var T=[[290,170],[350,150],[430,140],[500,175],[300,235],[375,200],[455,220],[510,240]],L=[],c,r,i;
  for(r=0;r<2;r++)for(c=0;c<4;c++){i=r*4+c;
    var x0=370+c*23,y0=237+r*23,na=((c+r)%2===0),tx=T[i][0]-x0,ty=T[i][1]-y0;
    o+='<g class="trv" style="--d:11s;--dur:5s;--mx:'+tx+'px;--my:'+ty+'px">'+dotl(x0,y0,11,na?AC.Na:AC.Cl,na?"Na⁺":"Cl⁻",3.4+i*.1,9)+'</g>';}
  o+=ko(10.5,tt(403,298,"食塩 NaCl(固体)",5,16,"mut"));
  o+=tt(150,150,"溶質",5,24,"hv")+tt(150,178,"食塩",5.2,18,"mut")+tt(650,150,"溶媒",3.6,24,"hv")+tt(650,178,"水",3.8,18,"mut")+tt(650,216,"溶液",6.5,24,"hv")+tt(650,244,"食塩水",6.8,18,"mut")+tt(650,286,"水溶液",18.4,24,"hv");
  return o;}},
/* 7 混合物の例 */
{d:24,caps:[[0,"混合物の例を確認します。空気、海水、岩石、石油、塩酸、食塩水などは、すべて混合物です。"],[8,"海水や食塩水は、水に塩化ナトリウムなどが溶けたものです。石油は、さまざまな炭化水素の混合物です。"],[16,"塩酸は、塩化水素という気体が水に溶けた水溶液で、これも混合物です。純物質の塩化水素とは別のものです。"]],
 svg:function(){
  var it=[["空気","N₂・O₂など",0],["海水","水・塩化ナトリウムなど",1],["岩石","いろいろな鉱物",2],["石油","いろいろな炭化水素",3],["塩酸","塩化水素の水溶液",4],["食塩水","塩化ナトリウムの水溶液",5]],o="";
  it.forEach(function(e,i){var x=40+(i%3)*240,y=40+Math.floor(i/3)*140,d=.4+i*.8;o+=cardR(x,y,220,120,d)+tt(x+110,y+50,e[0],d+.2,28,"nm")+tt(x+110,y+86,e[1],d+.4,15,"mut");});
  o+=tg("入試ポイント",16)+tt(400,326,"塩酸・食塩水・海水・空気 → 混合物",16.4,21,"hv");
  return o;}},
/* 8 同素体 */
{d:38,caps:[[0,"同じ元素からなる単体で、性質の異なる物質どうしを、同素体といいます。"],[4,"炭素 C には、ダイヤモンド、黒鉛、フラーレン C₆₀、カーボンナノチューブがあります。"],[12,"酸素 O には、酸素 O₂ とオゾン O₃ があります。"],[18,"リン P には、黄リン P₄ と赤リン P があります。"],[24,"硫黄 S には、斜方硫黄 S₈、単斜硫黄 S₈、ゴム状硫黄 S があります。"],[32,"S、C、O、P の4つは、頭文字から「SCOP(スコップ)」と覚えます。"]],
 svg:function(){
  var rows=[["C","ダイヤモンド・黒鉛・フラーレン C₆₀・カーボンナノチューブ",4],["O","酸素 O₂・オゾン O₃",12],["P","黄リン P₄・赤リン P",18],["S","斜方硫黄 S₈・単斜硫黄 S₈・ゴム状硫黄 S",24]],o="";
  rows.forEach(function(r,i){var y=46+i*60;o+=cardR(40,y,720,52,r[2]-.2)+dotl(86,y+26,20,[CK,CO,CE,CN][i],r[0],r[2],18)+tt(130,y+34,r[1],r[2]+.6,i%3==0?19:22,"nm","start");});
  o+=tt(400,26,"同じ元素の単体で、性質が異なるもの",.4,20,"hv")+tg("入試ポイント",32)+tt(400,316,"SCOP:S・C・O・P",32.4,22,"hv");
  return o;}},
/* 9 元素か単体か */
{d:56,caps:[[0,"入試では、「元素」と「単体」の区別がよく問われます。下線部は、どちらの意味でしょうか。"],[5,"判断の目安は、水に溶けにくいなどの具体的な性質を示していれば単体、物質を構成する成分を表していれば元素です。"],[14,"(1)酸素は、水に溶けにくい。これは性質なので、単体です。"],[20,"(2)食塩には、ナトリウムと塩素が含まれる。成分なので、元素です。"],[27,"(3)植物の生育には、窒素が欠かせない。成分としての窒素なので、元素です。"],[34,"(4)黄リンも赤リンも、リンの同素体である。成分としてのリンなので、元素です。"],[42,"(5)水を電気分解すると、水素と酸素を生じる。実際に得られる気体なので、単体です。"],[50,"迷ったら、「具体的な物質として取り出せるか」を考えます。"]],
 svg:function(){
  var Q=[["(1)","酸素は、水に溶けにくい。","単体",14],["(2)","食塩には、ナトリウムと塩素が含まれる。","元素",20],["(3)","植物の生育には、窒素が欠かせない。","元素",27],["(4)","黄リンも赤リンも、リンの同素体である。","元素",34],["(5)","水を電気分解すると、水素と酸素を生じる。","単体",42]],o="";
  Q.forEach(function(q,i){var y=40+i*52,dq=.4+i*.8;o+=cardR(40,y,720,44,dq)+tt(62,y+30,q[0],dq+.1,20,"mut","start")+tt(110,y+30,q[1],dq+.2,20,"nm","start")+tt(730,y+30,q[2],q[3]+2.5,24,"hv","end");});
  o+=tg("入試ポイント",5)+tt(400,328,"具体的な性質・取り出せる物質 → 単体  /  成分 → 元素",50.5,19,"hv");
  return o;}},
/* 10 まとめ */
{d:18,caps:[[0,"物質の分類をまとめます。物質は、純物質と混合物に分かれ、純物質は、単体と化合物に分かれます。"],[9,"同素体は、単体の中の分類です。"]],
 svg:function(){
  var o=cardR(300,18,200,54,.2)+tt(400,55,"物質",.3,26,"ttl");
  o+=line1(360,72,200,116,1.2)+line1(440,72,600,116,1.2);
  o+=cardR(100,116,200,54,1.5)+tt(200,152,"純物質",1.6,26,"nm")+cardR(500,116,200,54,1.5)+tt(600,152,"混合物",1.6,26,"nm")+tt(600,198,"空気・海水・食塩水",3,18,"mut");
  o+=line1(170,170,110,226,3.4)+line1(230,170,290,226,3.4);
  o+=cardR(30,226,160,50,3.6)+tt(110,260,"単体",3.8,24,"nm")+cardR(210,226,160,50,3.6)+tt(290,260,"化合物",3.8,24,"nm");
  o+=tt(110,300,fm("O_{2}")+"・Fe",4.6,18,"mut")+tt(290,304,fm("H_{2}O")+"・NaCl",4.6,18,"mut");
  o+=tt(110,334,"同素体",9.5,18,"hv");
  return o;}}
];
/* ===== 第1回 補足(図録): 融点・沸点 / 均一・不均一 ===== */
L1.splice(10,0,
/* 10 水の加熱曲線(-3℃の氷から)+水分子の拡大図(グラフに合わせて変わる) */
{d:72,caps:[[0,"氷を、−3℃から加熱して、水の温度の変化を調べます。右の図は、水分子のようすを拡大したものです。氷は固体、水は液体、水蒸気は気体です。"],[9,"−3℃の氷を加熱すると、温度が上がります。氷の分子は、決まった位置で振動していて、温度が上がるほど、その振動が激しくなります。"],[15,"0℃になると、激しく振動する分子が、氷を形づくっている分子どうしの引力を、ふり切りはじめます。氷が、とけはじめます。氷と水が混じっている間は、加熱を続けても、温度は0℃のまま上がりません。"],[28,"すべて水になると、ふたたび温度が上がります。液体の水では、温度が上がるほど、分子が速く動きまわります。"],[38,"100℃になると、液体の分子が、勢いよく飛び出して、気体の水蒸気になりはじめます。水と水蒸気が混じっている間も、加熱を続けて、温度は100℃のままです。"],[51,"すべて水蒸気になると、また温度が上がります。気体の分子は、温度が上がるほど、さらに速く飛びまわります。"],[62,"このように、状態が変わっている間は、加熱しても温度が上がりません。このわけは、第4回の「状態変化と熱運動」で、くわしく学びます。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  o+=tt(80,125,"100",.5,14,"mut","end")+tt(80,255,"0",.5,14,"mut","end")+tt(80,271,"−3",.5,12,"mut","end");
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/><line x1="90" y1="250" x2="520" y2="250" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+=G(15,'<rect x="130" y="241" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>')+G(38,'<rect x="330" y="111" width="120" height="18" rx="9" style="fill:#E8782A;opacity:.28"/>');
  var sg=function(d,dur,path,col){return '<path class="draw" pathLength="1" d="'+path+'" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:4.5;fill:none;stroke-linecap:round"/>';};
  o+=sg(9,3.5,"M90 254 L130 250","var(--accent)")+sg(15,12,"M130 250 L250 250","#E8782A")+sg(28,9,"M250 250 L330 120","var(--accent)")+sg(38,12,"M330 120 L450 120","#E8782A")+sg(51,10,"M450 120 L500 70","var(--accent)");
  o+=tt(104,236,"氷",9.2,14,"hv","middle")+tt(150,278,"氷と水が混じっている",16,14,"cl","start")+tt(318,214,"水",28.5,14,"hv","start")+tt(380,102,"水と水蒸気が混じっている",39,14,"cl","middle")+tt(440,70,"水蒸気",51.5,14,"hv","middle");
  o+=dotc(90,254,6,"#5AA0E0",.8,1)+ko(14,tt(112,276,"−3℃",.9,13,"cl","start"));
  /* 右: 水分子の拡大図 */
  var BX=552,BY=84,BW=218,BH=186,C=4,R=3,X0=BX+40+14,Y0=BY+44,DX=46,DY=50,r,c,i,n;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"水分子のようす(拡大)",.5,15,"nm");
  o+='<g class="fadein" style="--d:.7s"><rect class="glass" x="'+BX+'" y="'+BY+'" width="'+BW+'" height="'+BH+'" rx="12"/></g>';
  var rr=rnd(23),base=[],liq=[],gas=[];
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;base.push([x,y,0]);
    liq.push([x+(rr()-.5)*30,y+(rr()-.5)*30,Math.round((rr()-.5)*90)]);
    gas.push([BX+40+c*48+(rr()-.5)*24,BY+36+r*56+(rr()-.5)*30,Math.round((rr()-.5)*120)]);}
  var vb=function(ax,dur,d,inner){return '<g class="vib" style="--ax:'+ax+'px;--ay:'+ax+'px;--dur:'+dur+'s;--d:'+d+'s">'+inner+'</g>';};
  var set=function(P,t0,t1,ax,dur,rot){var q="";P.forEach(function(p,i){q+=vb(ax*(.8+.4*((i*7)%5)/4),dur*(.9+.2*((i*3)%4)/3),t0+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]));});return t1?ko(t1,G(t0,q)):G(t0,q);};
  /* 氷: 柵(引力の線)でとめられ、振動が激しくなる→柵がこわれ、分子がはなれる */
  var lines="";n=0;
  for(r=0;r<R;r++)for(c=0;c<C;c++){var x=X0+c*DX,y=Y0+r*DY;
    if(c<C-1)lines+=ko(16+(n++)*.62,'<line x1="'+(x+17)+'" y1="'+y+'" x2="'+(x+DX-17)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');
    if(r<R-1)lines+=ko(16+(n++)*.62,'<line x1="'+x+'" y1="'+(y+15)+'" x2="'+x+'" y2="'+(y+DY-15)+'" style="stroke:#3F7FD0;stroke-width:2.4;stroke-dasharray:5 4"/>');}
  o+=G(1.6,lines);
  o+=set(base,1.6,9,1.4,.9)+set(base,9,12,3,.5)+'';
  /* 12秒〜: 振動が激しい氷。16秒から分子がとけて液体の位置へ移る */
  var mv='';base.forEach(function(p,i){var dx=(liq[i][0]-p[0]).toFixed(1),dy=(liq[i][1]-p[1]).toFixed(1);
    mv+='<g class="trv" style="--d:'+(17+(i%6)*.9)+'s;--dur:7s;--mx:'+dx+'px;--my:'+dy+'px">'+vb(5*(.8+.4*((i*7)%5)/4),.34*(.9+.2*((i*3)%4)/3),12+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>';});
  o+=ko(28,G(12,mv));
  /* 液体: 温度が上がるほど速くなる。100℃から、1個ずつ気体になって飛び出す */
  o+=set(liq,28,31,4,.45)+set(liq,31,34,7,.3);
  var tl=[];liq.forEach(function(p,i){tl.push(39+i*.85);});
  liq.forEach(function(p,i){
    o+=ko(tl[i],G(34,vb(10*(.8+.4*((i*7)%5)/4),.2*(.9+.2*((i*3)%4)/3),34+i*.07,mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))));
    o+=ko(51,G(tl[i],'<g class="trv" style="--d:'+tl[i]+'s;--dur:1.8s;--mx:'+(gas[i][0]-p[0]).toFixed(1)+'px;--my:'+(gas[i][1]-p[1]).toFixed(1)+'px">'+vb(14,.17,tl[i],mol("H2O",p[0].toFixed(1),p[1].toFixed(1),.85,0,p[2]))+'</g>'));});
  /* 気体: 温度が上がるほど、さらに速く */
  o+=set(gas,51,55,14,.17)+set(gas,55,59,19,.13)+set(gas,59,0,24,.1);
  /* いまの状態(ラベル) */
  var lb=function(t0,t1,a,b){return G(t0,ko(t1,tt(661,298,a,t0,15,"nm")+tt(661,319,b,t0+.2,12.5,"cl")));};
  o+=lb(.9,9,"固体(氷)","引力の柵で、決まった位置に固定")+lb(9,15,"固体(氷)","振動が、激しくなる")+lb(15,28,"氷と水が混じっている","引力の柵が、こわれていく")+lb(28,38,"液体(水)","分子が、速く動きまわる");
  o+=lb(38,51,"水と水蒸気が混じっている","分子が、飛び出して気体になる")+G(51,tt(661,298,"気体(水蒸気)",51,15,"nm")+tt(661,319,"分子が、さらに速く飛びまわる",51.2,12.5,"cl"));
  return o;}},
/* 11 なぜ温度が上がらないのか(分子間の引力を切る) */
{d:64,caps:[[0,"状態が変わっている間は、なぜ、加熱しても温度が上がらないのでしょうか。"],[6,"水分子どうしは、たがいに引きつけ合っています。氷では、この分子間の引力で、分子が決まった位置に固定されています。"],[16,"加えた熱は、分子を速く動かすためではなく、この引力を断ち切るために使われます。引力が切れるにつれて、分子が動けるようになり、氷は水に変わっていきます。だから、温度は0℃のままです。"],[32,"引力がすべて切れて、全部が水になると、熱は分子の動きを激しくするために使われます。そこで、温度が上がりはじめます。"],[44,"沸騰も同じです。加えた熱は、液体の分子どうしを引き離して、気体にするために使われます。だから、温度は100℃のままです。"],[58,"状態変化の間は、熱が引力を切るのに使われるので、温度が一定になります。"]],
 svg:function(){
  var C=4,R=3,X0=116,Y0=106,DX=74,DY=56,r,c,k,o="";
  var cluster=function(t0,tb,spread,seed,jd){
    var rr=rnd(seed),lines="",mols="",n=0;
    for(r=0;r<R;r++)for(c=0;c<C;c++){
      var x=X0+c*DX,y=Y0+r*DY;
      if(c<C-1){lines+=ko(tb+(n++)*.65,'<line x1="'+(x+20)+'" y1="'+y+'" x2="'+(x+DX-20)+'" y2="'+y+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
      if(r<R-1){lines+=ko(tb+(n++)*.65,'<line x1="'+x+'" y1="'+(y+16)+'" x2="'+x+'" y2="'+(y+DY-16)+'" style="stroke:#3F7FD0;stroke-width:2.6;stroke-dasharray:5 4"/>');}
      var ox=((rr()-.5)*2*spread).toFixed(0),oy=((rr()-.5)*2*spread*.6).toFixed(0);
      mols+='<g class="trv" style="--d:'+(tb+4)+'s;--dur:'+(tb>40?5:6)+'s;--mx:'+ox+'px;--my:'+oy+'px"><g class="jit" style="--d:'+(tb+8)+'s;--dur:'+jd+'s">'+mol("H2O",x,y,1,t0,rr()*60-30)+'</g></g>';}
    return G(t0,lines)+mols;};
  /* 左: 氷→水(0〜42秒)、右ではなく同じ枠で沸騰(44秒〜) */
  o+='<g class="fadein" style="--d:.3s"><rect class="glass" x="60" y="52" width="340" height="226" rx="14"/></g>';
  o+=tt(230,40,"水分子のようす",.4,16,"mut");
  o+=ko(43,cluster(5,19,16,11,.5))+ko(28,tt(230,293,"氷(固体)",5,16,"nm"))+G(28,ko(43,tt(230,292,"とけて、水(液体)",28,16,"nm")));
  o+=G(44,tt(230,293,"液体の水",44,16,"nm")+cluster(44,48,52,5,.2));
  /* 熱(下から加わる) */
  var heat='';[150,230,310].forEach(function(x,i){heat+=flameIc(x,337,.85,"#F0A040",0,1);});
  o+=G(16,heat)+tt(60,322,"加える熱",16,14,"cl","start");
  /* 右: 温度表示 */
  o+=cardR(430,52,330,226,.4);
  o+=ko(30,tt(595,110,"いまの温度",5,16,"mut")+tt(595,180,"0℃",5,60,"hv")+G(18,tt(595,232,"熱を加えているのに、変わらない",18,15,"cl")));
  o+=G(32,ko(43.5,tt(595,110,"全部が水になった",32,16,"mut")+tt(595,180,"↗ 上がる",32.4,44,"hv")+tt(595,232,"熱で、分子の動きが激しくなる",33,15,"cl")));
  o+=G(44,tt(595,110,"いまの温度",44,16,"mut")+tt(595,180,"100℃",44,60,"hv")+G(47,tt(595,232,"熱を加えているのに、変わらない",47,15,"cl")));
  o+=G(6.5,ko(15.5,tt(230,268,"分子が、引力で固定されている",6.5,14,"cl")));
  o+=G(16.5,ko(31,tt(230,268,"熱が、引力を切るのに使われる",16.5,14,"cl")));
  o+=G(44.5,tt(230,268,"熱が、引力を切って、はなれる",44.5,14,"cl"));
  return o;}},
/* 12 純水と食塩水の沸点 */
{d:44,caps:[[0,"純物質と混合物は、沸点でも区別できます。水と食塩水を同じように加熱して、温度の変化を比べます。"],[10,"純水は、100℃で沸騰を始めると、温度が100℃のまま一定になります。純物質の沸点は、決まった値です。"],[24,"食塩水は、沸騰を始めても温度が上がり続けます。水だけが気体になって減り、食塩水が濃くなるためです。濃くなるほど沸点は高くなります。"],[38,"このように、混合物の沸点は、混ざる割合によって変わります。"]],
 svg:function(){
  var o='<g class="fadein" style="--d:.3s"><line x1="90" y1="40" x2="90" y2="290" style="stroke:var(--ink);stroke-width:2.5"/><line x1="90" y1="290" x2="520" y2="290" style="stroke:var(--ink);stroke-width:2.5"/></g>';
  o+=tt(100,52,"温度[℃]",.4,15,"mut","start")+tt(520,310,"加熱時間",.4,15,"mut","end");
  [[100,"100",120],[60,"60",180],[20,"20",250]].forEach(function(q){o+=tt(80,q[2]+5,q[1],.5,14,"mut","end");});
  o+=dotc(90,250,6,"#5AA0E0",1,1)+ko(10,tt(112,272,"いま 20℃",1.1,13,"cl","start"));
  o+='<g class="fadein" style="--d:.6s"><line x1="90" y1="120" x2="520" y2="120" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 5"/></g>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L440 120" style="--d:10s;--dur:10s;stroke:var(--accent);stroke-width:4;fill:none"/>';
  o+='<path class="draw" pathLength="1" d="M90 250 L230 120 L270 108 L480 62" style="--d:24s;--dur:10s;stroke:var(--flame);stroke-width:4;fill:none"/>';
  o+=tt(445,144,"純水:100℃で一定",16,15,"hv","middle")+tt(380,52,"食塩水:上がり続ける",34,15,"cl","middle");
  var bx=552,YG=84,YL=176,bw=118,bh=78;
  o+=cardR(536,36,250,292,.4)+tt(661,62,"沸騰中の食塩水",.5,16,"nm");
  [[YG,"気体","水蒸気"],[YL,"液体","食塩水"]].forEach(function(q,i){
    o+=G(.7+i*.2,'<rect class="glass" x="'+bx+'" y="'+q[0]+'" width="'+bw+'" height="'+bh+'" rx="8"/>')+tt(684,q[0]+34,q[1],.9+i*.2,15,"nm","start")+tt(684,q[0]+54,"("+q[2]+")",.9+i*.2,12.5,"mut","start");});
  [[bx+24,YG+22],[bx+88,YG+30],[bx+56,YG+56]].forEach(function(q,i){o+=G(10,'<g class="jit" style="--d:10s;--dur:.22s">'+mol("H2O",q[0],q[1],.6,10+i*.1,i*40)+'</g>');});
  var LW=[[bx+24,YL+22],[bx+60,YL+22],[bx+96,YL+24],[bx+24,YL+56],[bx+60,YL+56],[bx+96,YL+58]];
  LW.forEach(function(q,i){var m='<g class="jit" style="--d:1.2s;--dur:.7s">'+mol("H2O",q[0],q[1],.6,1.8+i*.1,i*30)+'</g>';if(i===2)m=ko(28,m);if(i===5)m=ko(32,m);if(i===0)m=ko(36,m);o+=m;});
  [[bx+42,YL+40,AC.Na],[bx+78,YL+42,AC.Cl],[bx+60,YL+68,AC.Na]].forEach(function(q,i){o+=dotc(q[0],q[1],6,q[2],3+i*.1,1);});
  [0,1.4,2.8,4.2].forEach(function(k,i){o+=mvd(bx+40+i*16,YL+6,(i%2?-4:6),-(YL-YG)+10,2.4,25+k,4.5,"#E8785A");});
  o+=tt(661,300,"●食塩の粒は残る → 濃くなる",30,12.5,"cl");
  o+=tg("補足",38)+tt(300,334,"混合物の沸点・融点は、混ざる割合で変わる",39,20,"hv");
  return o;}},
/* 11 均一混合物と不均一混合物 */
{d:44,caps:[[0,"混合物には、成分が均一に混じり合っているものと、そうでないものがあります。"],[8,"空気、海水、食塩水のように、どこをとっても同じ組成の混合物を、均一混合物といいます。"],[20,"岩石や牛乳のように、場所によって成分が偏っている混合物を、不均一混合物といいます。"],[32,"また、純物質は物質ごとに決まった密度をもちますが、混合物の密度は、成分の割合によって変わります。"]],
 svg:function(){
  var o=cardR(30,40,350,230,.2)+cardR(420,40,350,230,.2);
  o+=tt(205,76,"均一混合物",8,24,"ttl")+tt(595,76,"不均一混合物",20,24,"ttl");
  o+='<g class="fadein" style="--d:8s"><rect class="glass" x="80" y="96" width="250" height="110" rx="10"/></g>';
  o+='<g class="fadein" style="--d:20s"><rect class="glass" x="470" y="96" width="250" height="110" rx="10"/></g>';
  var k,x,y;
  for(k=0;k<30;k++){x=96+(k%10)*24;y=114+Math.floor(k/10)*30;o+=dotc(x+(k%3)*3,y,5,k%2?"#E8A03C":"#7FA2E8",8.5+k*.05,1);}
  var cl=[[500,120,"#E8A03C"],[520,170,"#E8A03C"],[490,180,"#E8A03C"],[640,115,"#7FA2E8"],[670,150,"#7FA2E8"],[690,185,"#7FA2E8"],[610,180,"#7FA2E8"]];
  cl.forEach(function(c,i){for(var j=0;j<4;j++)o+=dotc(c[0]+(j%2)*11,c[1]+Math.floor(j/2)*11,5,c[2],20.5+i*.2+j*.05,1);});
  o+=tt(205,236,"空気・海水・食塩水",10,17,"cl")+tt(595,236,"岩石・牛乳",22,17,"cl");
  o+=cardR(60,282,680,48,32)+tt(400,314,"純物質 → 固有の密度 / 混合物 → 割合で密度が変わる",33,20,"hv");
  return o;}}
);
/* 全場面に左上見出し */
(function(){var N=["","原子と分子","元素","単体と化合物","純物質","混合物","溶液","混合物の例","同素体","元素か単体か","沸点・融点","沸点・融点","沸点・融点","均一・不均一","まとめ"];
 for(var i=1;i<L1.length;i++)addHd2(L1,i,[[0,L1[i].d,N[i]]]);})();
/* 第1回: 「なぜ温度が上がらないのか」(11)と「純水と食塩水の沸点」(12)は、第4回(状態変化)・のちの回でくわしく扱うため外す */
L1.splice(11,2);
/* ========== 第2回 混合物の分離 ========== */
var KS="stroke:var(--ink);stroke-width:2;fill:none;stroke-linejoin:round;stroke-linecap:round";
var LQ="fill:#BFE0F0;opacity:.9";
function mvd(x,y,dx,dy,dur,d,r,fill){return '<g class="mv" style="--mx:'+dx+'px;--my:'+dy+'px;--dur:'+dur+'s;--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(r||2.4)+'" style="fill:'+(fill||"#7FB6E8")+';stroke:none"/></g>';}
function lvl(inner,d,dur,s0,s1){return '<g class="lvl" style="--d:'+d+'s;--dur:'+dur+'s;--s0:'+s0+';--s1:'+s1+'">'+inner+'</g>';}
function wrapT(tx,ty,s,inner){return '<g transform="translate('+tx+' '+ty+') scale('+s+')">'+inner+'</g>';}
function tube(d,w,col){return '<path d="'+d+'" style="stroke:var(--ink);stroke-width:'+(w+3)+';fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="'+d+'" style="stroke:'+(col||"var(--surface)")+';stroke-width:'+w+';fill:none;stroke-linecap:round;stroke-linejoin:round"/>';}
/* ろ過(教科書p.4の図) */
var FT={x:6,y:4,s:.93};
function FP(x,y){return [FT.x+FT.s*x,FT.y+FT.s*y];}
var FUN_X=190;
function filtApp(d0){
  var o="",SF="fill:url(#pgM);stroke:var(--ink);stroke-width:1.8";
  /* 台・支柱 */
  o+=G(d0,GW.base(30,338,220));
  o+=G(d0+.4,GW.rod(62,40,10,286));
  /* 受けビーカー(注ぎ口つき): 右の内壁にろうとの足の先がふれる */
  o+=G(d0+.8,GW.beaker(142.5,326,105,84,{spout:1,anim:[d0+4,36,.2,1],lvTop:.25,nograd:1}));
  /* ろうと台のアームと輪 */
  o+=G(d0+1.2,'<rect x="58" y="146" width="18" height="16" rx="2" style="'+SF+'"/><rect x="76" y="150" width="64" height="9" rx="2" style="'+SF+'"/><ellipse cx="'+FUN_X+'" cy="155" rx="52" ry="5" style="fill:none;stroke:var(--ink);stroke-width:3.2"/><rect x="240" y="150" width="18" height="9" rx="2" style="'+SF+'"/>');
  /* ろうと: 円すいの鉢と、ななめに切った足 */
  o+=G(d0+1.6,GW.funnel(FUN_X,92,100,84,86,{cut:1,sw:8}));
  /* ろ紙(円すい形) */
  o+=G(d0+2.2,'<path d="M146 96 L'+FUN_X+' 166 L234 96 Z" style="fill:#fff;fill-opacity:.92;stroke:var(--muted);stroke-width:1.5"/>');
  return o;
}
function pourBeaker(L,w,h,ang,cid){
  var P=[[0,0],[0,h],[w,h],[w,0]].map(function(p){return rotp(L,ang,p[0],p[1]);}),pp="M"+P.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" L");
  var l2=[[0,0],[0,h*.62],[w,h*.62],[w,0]].map(function(p){return rotp(L,ang,p[0],p[1]);}),lp="M"+l2.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" L");
  var sp=rotp(L,ang,-7,-4);
  return '<path d="'+pp+' Z" style="fill:#DCEFF4;fill-opacity:.22;stroke:none"/><path d="'+lp+' Z" style="'+LQ+'"/><path d="'+pp+' Z" style="'+KS+'"/><path d="M'+L[0].toFixed(1)+' '+L[1].toFixed(1)+' L'+sp[0].toFixed(1)+' '+sp[1].toFixed(1)+'" style="'+KS+'"/>';
}
/* ガラス棒: 上端 RODT → 先端 RODB(ろ紙の三重の側にあてる)。注ぎ口は棒にふれ、液は棒をつたう */
var RODT=[152,44],RODB=[186,152];
function rodX(y){return RODT[0]+(RODB[0]-RODT[0])*(y-RODT[1])/(RODB[1]-RODT[1]);}
var SPY=84,SPX=rodX(84);
function filtPour(d0){
  var o="",L=[SPX+3.25,SPY-7.38];
  o+=G(d0,pourBeaker(L,40,62,-96));
  o+=G(d0+.6,'<line x1="'+RODT[0]+'" y1="'+RODT[1]+'" x2="'+RODB[0]+'" y2="'+RODB[1]+'" style="stroke:var(--ink);stroke-width:4.5;stroke-linecap:round"/>');
  return o;
}
function filtFlow(d0){
  var o="";
  /* 注ぎ口 → ガラス棒 → ろ紙(棒の右がわをつたう) */
  o+=G(d0,'<path d="M'+(SPX+2.5)+' '+SPY+' L'+(RODB[0]-1)+' '+(RODB[1]-8)+'" style="stroke:#8EC5D6;stroke-width:3;fill:none;stroke-linecap:round"/>');
  [0,.5,1,1.5].forEach(function(k){o+=mvd(SPX+3,SPY+2,RODB[0]-SPX-4,RODB[1]-SPY-10,1.1,d0+.2+k*.3,2,"#7FB6E8");});
  /* ろうと内の液面(ろ紙の内側にだけ、液面はろ紙の縁より低く) */
  o+='<clipPath id="cpap"><polygon points="150,104 190,160 230,104"/></clipPath>'+G(d0,'<g clip-path="url(#cpap)">'+lvl('<path d="M146 114 L'+FUN_X+' 160 L234 114 Z" style="'+LQ+'"/>',d0,6,.2,.9)+'</g>');
  /* ろ紙の縁(液面はこれより低く) */
  o+=G(33,'<line x1="142" y1="96" x2="238" y2="96" style="stroke:var(--flame);stroke-width:2.4;stroke-dasharray:6 4"/>');
  /* ろ紙・足の先を強調 */
  o+=ko(28,G(19.5,'<ellipse cx="190" cy="266" rx="16" ry="14" style="fill:none;stroke:var(--flame);stroke-width:3"/>'));
  o+=ko(33,G(28,'<path d="M146 96 L'+FUN_X+' 166 L234 96 Z" style="fill:none;stroke:var(--flame);stroke-width:3.2;stroke-linejoin:round"/>'));
  /* 残渣 */
  [[178,150],[192,153],[204,148],[186,140],[198,138]].forEach(function(p,i){o+=dotc(p[0],p[1],3.4,CK,d0+.5+i*.2,1);});
  /* ろ液のしずく(足の先の長い側から、内壁をつたって落ちる) */
  [0,.6,1.2].forEach(function(k){o+=mvd(192,276,0,30,1.8,d0+1+k,2.3,"#7FB6E8");});
  return o;
}
/* 輪スタンド型のろ過(基本問題2) */
function ringFilt(ox,oy,rod,wall,d,ok,da){
  var o="";d=d;da=da||d;
  var f=function(inner){return '<g transform="translate('+ox+' '+oy+')">'+inner+'</g>';};
  var s="";
  s+='<polygon points="10,246 156,246 146,236 22,236" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/><rect x="10" y="246" width="146" height="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  s+='<rect x="32" y="8" width="6" height="228" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/><line x1="38" y1="118" x2="92" y2="118" style="'+KS+'"/><ellipse cx="104" cy="118" rx="14" ry="3" style="'+KS+'"/><line x1="118" y1="118" x2="136" y2="118" style="'+KS+'"/><rect x="29" y="112" width="12" height="12" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  /* 受けビーカー */
  var bl=wall?50:78,br=wall?108:136;
  s+='<path d="M'+bl+' 150 L'+bl+' 236 L'+br+' 236 L'+br+' 150" style="'+KS+'"/><rect x="'+(bl+1)+'" y="226" width="'+(br-bl-2)+'" height="9" style="'+LQ+'"/>';
  /* ろうと */

  s+='<path d="M84 84 L104 130 M124 84 L104 130" style="'+KS+'"/><ellipse cx="104" cy="84" rx="20" ry="3.5" style="'+KS+'"/><polygon points="101,130 107,130 107,184 101,176" style="fill:#DCEFF4;fill-opacity:.3;stroke:var(--ink);stroke-width:1.8"/>';
  s+=mvd(106,186,0,40,1.6,da+.5,2.2)+mvd(106,186,0,40,1.6,da+1.3,2.2);
  /* ろ液がはねる(足の先が内壁から離れているとき) */
  if(!wall)s+=mvd(104,226,-16,-18,.9,da+1.6,2,"#7FB6E8")+mvd(104,226,16,-18,.9,da+1.9,2,"#7FB6E8")+mvd(104,226,-9,-22,.9,da+2.2,2,"#7FB6E8");
  /* 注ぐビーカー */
  if(rod)s+=pourBeaker([95.75,54.6],30,46,-96);else s+=pourBeaker([112,60],36,58,-128);
  if(rod){s+='<line x1="80" y1="16" x2="106" y2="112" style="stroke:var(--ink);stroke-width:3.4;stroke-linecap:round"/>'+mvd(94,64,10,40,1.1,da+.2,2,"#7FB6E8")+mvd(94,64,10,40,1.1,da+.7,2,"#7FB6E8");}
  else{s+=mvd(96,74,-6,40,1.3,da+.2,2,"#7FB6E8")+mvd(98,74,-8,40,1.3,da+.8,2,"#7FB6E8")+mvd(86,86,-14,-10,.8,da+.9,2,"#7FB6E8")+mvd(122,86,14,-10,.8,da+1.1,2,"#7FB6E8")+mvd(100,84,-10,-16,.8,da+1.5,2,"#7FB6E8");}
  return G(d,f(s));
}

var L2=[
{d:6,caps:[[0,"第2回は、混合物から目的の物質を取り出す方法と、その実験装置を学びます。"]],svg:title1("ろ過・蒸留・昇華法・再結晶・抽出・クロマトグラフィー")},
/* 1 分離と精製 */
{d:40,caps:[[0,"混合物から、目的の物質を取り出す操作を、分離といいます。分離した物質を、さらに純粋なものにする操作を、精製といいます。"],[9,"分離の方法は、混合物の成分がもつ性質の違いを利用します。主な方法は6つあります。"],[16,"ろ過は、液体に溶けない固体を、ろ紙で分けます。蒸留は、沸点の違いで液体を分けます。"],[24,"昇華法は、固体が液体を経ずに直接気体になる性質を使います。再結晶は、温度によって溶ける量が変わる性質を使います。"],[32,"抽出は、液体への溶けやすさの違いを、クロマトグラフィーは、紙への付きやすさの違いを使います。"]],
 svg:function(){
  var R=[["ろ過","液体に溶けない固体を分ける",16],["蒸留","沸点の差で液体と溶けた固体を分ける",17],["昇華法","固体が直接気体になる性質",24.5],["再結晶","温度で溶ける量が変わる性質",26],["抽出","液体への溶けやすさの差",32.5],["クロマトグラフィー","紙への付きやすさの差",34]],o="";
  R.forEach(function(r,i){var y=76+i*38,dr=9.4+i*.4;o+=cardR(30,y,740,32,dr)+tt(54,y+23,r[0],dr+.1,18,"nm","start")+tt(300,y+23,r[1],r[2],16,"cl","start");});o+=tt(400,34,"分離:混合物から目的の物質を取り出す操作",.4,20,"hv")+tt(400,62,"精製:分離した物質をさらに純粋にする操作",4,20,"hv");
  return o;}},

/* 2 ろ過 */
{d:46,caps:[[0,"ろ過の装置です。ろうと台にろうとをのせ、ろ紙を入れます。下には、ろ液を受けるビーカーを置きます。"],[10,"ろ過する液は、ガラス棒に伝わらせて、静かに注ぎます。"],[19,"ろうとの足の先は、ななめに切ってあります。この先を、ビーカーの内壁につけます。こうすると、液がはねず、ろ液がきれいに流れ落ちます。"],[28,"ろ紙は水でぬらして、ろうとに密着させます。"],[33,"ろ液の液面は、ろ紙の縁より低くします。あふれると、固体が混ざってしまいます。"],[39,"ろ紙の上に残った固体を残渣、通り抜けた液をろ液といいます。"]],
 svg:function(){
  var o=wrapT(FT.x,FT.y,FT.s,filtApp(.3)+filtPour(8.6)+filtFlow(10.6));
  o+=lab(112,54,"ガラス棒",9.2,"end",15)+ldr(116,52,150,52,9.4);
  o+=lab(310,110,"ろ紙",28)+ldr(306,106,214,118,28.2)+lab(310,156,"ろうと",1.6)+ldr(306,152,222,134,1.8)+lab(310,204,"ろうと台",1.2)+ldr(306,200,262,138,1.4)+lab(310,300,"ろ液",39.2)+ldr(306,296,196,298,39.4)+lab(300,334,"ろうと台(支柱・棚・底板)",1.2,"start",13);
  o+=num(1,128,92,10.6)+num(2,214,262,19.6);
  var ord=[[1,"ガラス棒に伝わらせて注ぐ",10],[2,"ろうとの足の先を内壁につける",19],[3,"ろ紙は水でぬらして密着させる",28],[4,"液面はろ紙の縁より低くする",33]];
  o+=cardR(480,70,300,230,.4);
  ord.forEach(function(e,i){var y=112+i*52;o+=num(e[0],506,y,e[2])+tt(526,y+6,e[1],e[2]+.2,16,"cl","start");});
  o+=tg("出題ポイント",10);
  o+=lab(526,328,"残渣:ろ紙の上  ろ液:通った液",39,"start",15);
  return o;}},
/* 3 ろ過の誤り */
{d:40,caps:[[0,"ろ過の問題では、4つの装置から、正しいものを選ばせます。2つの点で比べます。ガラス棒を使っているか、ろうとの足の先が内壁についているか、です。"],[8,"ア:ガラス棒を使わず、足の先も内壁についていません。液がはね、ろ液もはねます。"],[15,"イ:足の先は内壁についていますが、ガラス棒を使っていません。液がはねてこぼれます。"],[22,"ウ:ガラス棒は使っていますが、足の先が内壁についていません。ろ液がはねます。"],[29,"エ:ガラス棒に伝わらせて注ぎ、足の先を内壁につけています。これが正しい装置です。"]],
 svg:function(){
  var S=[["ア","棒なし・先が離れる",8,0,0,0],["イ","棒なし・先が内壁",15,0,1,0],["ウ","棒あり・先が離れる",22,1,0,0],["エ","棒あり・先が内壁",29,1,1,1]],o="";
  S.forEach(function(s,i){
    var x0=18+i*196;
    o+=cardR(x0,34,184,292,.4+i*.4)+tt(x0+50,66,s[0],.6+i*.4,26,"ttl")+ringFilt(x0+0,44,s[3],s[4],.8+i*.4,s[5],s[2]);
    o+=tt(x0+92,322,s[1],s[2],15,"mut");
    o+=G(s[2]+.6,'<circle cx="'+(x0+88)+'" cy="56" r="14" style="fill:'+(s[5]?'var(--accent)':'#C8203F')+'"/><text x="'+(x0+88)+'" y="63" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(s[5]?'○':'×')+'</text>');
  });
  return o;}},
];
/* 蒸留装置(教科書の図に合わせた描画)。図の座標を DX/DY で最終座標に変換 */
var DK={x:100-450*.93,y:36-40*.93,s:.93};
function DP(x,y){return [DK.x+DK.s*x,DK.y+DK.s*y];}
function distAll(){
  var o="",R=12.73,L=277,cs=Math.cos(R*Math.PI/180),sn=Math.sin(R*Math.PI/180),OX=638,OY=152;
  var S1="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* --- 台・三脚・金網・ガスバーナー(0.3) --- */
  o+=G(.3,GW.base(452,344,144));
  o+=G(.8,'<path d="M520 254 L500 328 M545 256 L546 330 M566 254 L588 328" style="stroke:var(--ink);stroke-width:2.2;fill:none"/><ellipse cx="545" cy="294" rx="34" ry="5" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.2,'<defs><pattern id="gz" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" style="stroke:var(--muted);stroke-width:.8;fill:none"/></pattern></defs><polygon points="466,237 590,237 574,250 484,250" style="fill:url(#gz);stroke:var(--ink);stroke-width:2"/>');
  o+=G(1.6,GW.burner(546,324,52,{flame:false,flip:1}));
  o+=G(6,'<g class="flame"><path d="M546 246 L536 272 L556 272 Z" style="fill:#F4A6B8;stroke:#C84C6A;stroke-width:1.2"/></g>');
  /* --- スタンド・フラスコ・温度計(3) --- */
  o+='<clipPath id="cfl"><circle cx="541" cy="205" r="39"/></clipPath>';
  o+=G(3,GW.rod(558,44,9,282));
  o+=G(4,'<rect x="556" y="126" width="16" height="12" style="'+S1+'"/><rect x="549" y="128" width="9" height="12" style="'+S1+'"/>');
  o+=G(4.6,'<rect x="499" y="210" width="84" height="34" clip-path="url(#cfl)" style="'+LQ+'"/><path d="M531 168 L531 128 M551 168 L551 139" style="'+KS+'"/><circle cx="541" cy="205" r="40" style="'+KS+'"/><ellipse cx="541" cy="212" rx="36" ry="4" style="fill:none;stroke:var(--ink);stroke-width:1.2;opacity:.7"/>');
  o+=G(5.4,'<polygon points="529,106 553,106 551,128 531,128" style="fill:#8A6D52;stroke:var(--ink);stroke-width:2"/>');
  [[522,238],[536,243],[550,242],[561,236],[529,230],[546,234]].forEach(function(p,i){o+=dotc(p[0],p[1],2.4,"#fff",5.6+i*.1,1);});
  o+=G(9,'<line x1="541" y1="44" x2="541" y2="146" style="stroke:var(--ink);stroke-width:4.4;stroke-linecap:round"/><circle cx="541" cy="150" r="5.5" style="fill:#D8423B;stroke:var(--ink);stroke-width:1.6"/><path d="M546 62 L552 62 M546 72 L550 72 M546 82 L552 82 M546 92 L550 92 M546 102 L552 102" style="stroke:var(--ink);stroke-width:1;fill:none"/>');
  /* --- 枝・ゴム管・冷却器・台(14〜) --- */
  o+=G(14,'<g transform="translate(638 152) rotate('+R+')"><rect x="-92" y="-5" width="62" height="10" style="fill:var(--surface);stroke:none"/><path d="M-92 -5 L-30 -5 M-92 5 L-30 5" style="'+KS+'"/><rect x="-36" y="-8" width="40" height="16" rx="3" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>');
  o+=G(16,'<rect x="775" y="185" width="9" height="141" style="'+S1+'"/><polygon points="668,324 808,324 798,344 658,344" style="'+S1+'"/><rect x="658" y="344" width="140" height="12" style="'+S1+'"/><polygon points="798,344 808,324 808,336 798,356" style="'+S1+'"/>');
  var cond='<g transform="translate('+OX+' '+OY+') rotate('+R+')">';
  cond+='<rect x="8" y="-9" width="'+(L-20)+'" height="18" style="fill:#CBE6F5;opacity:.6"/><path d="M8 -9 L'+(L-12)+' -9 M8 9 L'+(L-12)+' 9" style="'+KS+'"/><rect x="4" y="-11" width="6" height="22" style="'+S1+'"/><rect x="'+(L-14)+'" y="-11" width="6" height="22" style="'+S1+'"/>';
  cond+='<rect x="-12" y="-3.6" width="'+(L+14)+'" height="7.2" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
  cond+='<rect x="'+(L-6)+'" y="-7" width="18" height="14" rx="2" style="fill:#555;stroke:var(--ink);stroke-width:2"/></g>';
  o+=G(16.6,cond);
  o+=G(17.4,'<polygon points="752,166 778,174 778,196 752,190" style="'+S1+'"/><line x1="765" y1="170" x2="765" y2="192" style="stroke:var(--ink);stroke-width:1.4"/>');
  /* --- 冷却水の管 A(出口)・B(入口) --- */
  o+=G(20,tube('M669 150 L669 124 Q669 111 682 111 Q695 111 695 124 L695 206',6.5)+tube('M892 219 L892 262',6.5));
  /* --- アダプター・三角フラスコ(25) --- */
  o+=G(25,tube('M926 217 L952 219 Q988 221 988 252 L988 274',7,"var(--surface)"));
  o+='<clipPath id="cer"><path d="M978 290 L954 358 L1022 358 L998 290 Z"/></clipPath>';
  o+=G(26,GW.flaskE(988,358,68,24,96,28)+'<polygon points="973,258 1003,258 1005,276 971,276" style="fill:#C9CDD2;stroke:var(--ink);stroke-width:1.8"/><path d="M973 266 L1004 266" style="stroke:var(--ink);stroke-width:1;opacity:.5"/>');
  o+=lvl('<rect x="950" y="328" width="76" height="30" clip-path="url(#cer)" style="'+LQ+'"/>',36,50,.12,1);
  return o;
}
function distAnim(){
  var o="",R=12.73,L=277;
  /* 沸騰の泡(フラスコ内) */
  [[522,238,0],[536,240,.5],[550,238,.9],[528,226,1.3],[544,230,.2],[558,226,.7]].forEach(function(b,i){o+=mvd(b[0],b[1],(i%2?3:-3),-22,1.5,29+b[2],2.2,"#fff");});
  /* 蒸気: 首→枝→冷却器 */
  [0,.7,1.4].forEach(function(k){o+=mvd(541,176,0,-34,1.8,31+k,3,"#C9CED2")+mvd(556,144,44,7,1.1,32.4+k*.5,3,"#C9CED2");});
  var cond='<g transform="translate(638 152) rotate('+R+')">';
  [0,.9,1.8,2.7].forEach(function(k){cond+='<g class="mv" style="--mx:150px;--my:0px;--dur:3s;--d:'+(33+k)+'s"><circle cx="4" cy="0" r="2.6" style="fill:#C9CED2"/></g>';});
  /* 凝縮した液滴(管の下側を右へ) */
  [0,1,2].forEach(function(k){cond+='<g class="mv" style="--mx:112px;--my:0px;--dur:2.6s;--d:'+(38+k*.9)+'s"><circle cx="150" cy="1.6" r="2.4" style="fill:#5CA8D8"/></g>';});
  /* 冷却水: ジャケット内を右→左 */
  [0,.8,1.6,2.4].forEach(function(k){cond+='<g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30+k)+'s"><path d="M255 -6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g><g class="mv" style="--mx:-230px;--my:0px;--dur:3.4s;--d:'+(30.4+k)+'s"><path d="M255 6 l-7 3 l7 3 z" style="fill:#2F78C4"/></g>';});
  cond+='</g>';
  o+=cond;
  /* 冷却水: B(下から入る) → A(上から出る) */
  [0,.6,1.2,1.8].forEach(function(k){o+=mvd(892,262,0,-40,1.4,30+k,2.6,"#2F78C4")+mvd(695,124,0,80,1.6,32+k,2.6,"#2F78C4");});
  /* 蒸留水のしずく */
  [0,.9,1.8].forEach(function(k){o+=mvd(988,278,0,64,1.5,38.6+k,2.6,"#5CA8D8");});
  return o;
}

L2.push(
/* 4 蒸留装置 */
{d:90,caps:[[0,"蒸留の装置を、部品ごとに見ていきます。まず、加熱する側です。ガスバーナーの上に、三脚と金網を置き、その上に、液体を入れた枝付きフラスコをのせて、スタンドで固定します。"],[11,"フラスコの口には、温度計をつけます。出ていく蒸気の温度をはかるためです。枝付きフラスコは、首の横に、はじめから枝がつながっているフラスコです。"],[17,"首から枝へ出た蒸気は、ゴム管を通って、リービッヒ冷却器の内側の管に入ります。冷却器の外側には、冷却水を流します。冷却器は、枝側を高く、出口側を低く傾けて、スタンドで固定します。"],[27,"冷却された液体は、アダプターを通って、三角フラスコに集まります。"],[33,"加熱を始めると、液体が沸騰し、蒸気が枝を通って冷却器へ進みます。蒸気は、冷却水に冷やされて、液体にもどります。"],[44,"ここからが出題のポイントです。全部で5つあります。"],[48,"①沸騰石を入れます。沸点をこえても沸騰しない状態から、急に激しく沸騰することを突沸といい、沸騰石は、これを防ぐために入れます。"],[57,"②液体の量は、フラスコの容量の半分以下にします。"],[63,"③温度計の球部は、枝のつけ根の高さに合わせます。はかりたいのは、出ていく蒸気の温度だからです。"],[71,"④冷却水は、冷却器の下の口Bから入れ、上の口Aから出します。下から上へ流すと、冷却器の中が水で満たされ、よく冷やせます。"],[81,"⑤三角フラスコは、密栓しません。アルミニウム箔などでゆるくおおいます。密閉すると、中の圧力が高くなって危険です。"]],
 svg:function(){
  var o=wrapT(DK.x,DK.y,DK.s,distAll()+distAnim());
  function LB(x,y,s,d,an,fs){var p=DP(x,y);return lab(p[0],p[1],s,d,an,fs);}
  function LD(x1,y1,x2,y2,d){var a=DP(x1,y1),b=DP(x2,y2);return ldr(a[0],a[1],b[0],b[1],d);}
  o+=LB(520,70,"温度計",11,"end")+LD(522,66,539,70,11.2);
  o+=LB(578,56,"スタンド",3.4,"start")+LB(500,200,"枝付きフラスコ",4.8,"end")+LD(502,196,505,196,4.9);
  o+=LB(500,228,"液体(海水など)",4.8,"end",14)+LB(500,262,"沸騰石",5.8,"end")+LD(502,258,528,242,5.9);
  o+=LB(500,306,"三脚",1,"end")+LD(502,302,506,302,1.2)+LB(598,246,"金網",1.4,"start",14)+LB(578,306,"ガスバーナー",1.8,"start",14);
  o+=LB(712,124,"リービッヒ冷却器",17.8,"start")+LD(790,130,760,166,18);
  o+=LB(704,236,"冷却水 出",72,"start",14)+LB(900,272,"冷却水 入",72,"start",14);
  o+=LB(1008,196,"アダプター",27.4,"start")+LD(1030,200,980,240,27.6);
  o+=LB(1032,338,"三角フラスコ",27.4,"start")+LB(1032,356,"蒸留水",27.6,"start")+LB(1032,262,"アルミニウム箔",27.8,"start",14);
  var m1=DP(528,246),m2=DP(594,206),m3=DP(572,158),m4=DP(905,244),m5=DP(1016,284);
  o+=num(1,m1[0],m1[1],48.4)+num(2,m2[0],m2[1],57.4)+num(3,m3[0],m3[1],63.4)+num(4,m4[0],m4[1],71.4)+num(5,m5[0],m5[1],81.4);
  var a=DP(500,205),b=DP(584,205);
  o+=G(57,'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  var c=DP(541,150),e=DP(604,150);
  o+=G(63,'<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+e[0]+'" y2="'+e[1]+'" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4"/>');
  o+=tg("出題ポイント",44);
  return o;}},

/* 5 冷却水の向き */
{d:56,caps:[[0,"冷却器は、蒸気が通る内側の管と、そのまわりの、冷却水を流す外側の部分でできています。この外側の部分を、ジャケットといいます。冷却水を、上と下のどちらから入れるのか、2つの場合を比べます。"],[10,"左は、上の口から入れた場合です。水は、重力で下へ流れ落ちるだけで、ジャケットの下側だけを流れます。"],[20,"ジャケットの上側には、空気が残り、水がふれません。蒸気が十分に冷えず、気体のまま出ていってしまいます。"],[30,"右は、下の口から入れた場合です。水は、下から押し上げられて、ジャケット全体を満たし、上の口から出ていきます。"],[40,"蒸気は、全体が冷たい水にふれるので、液体にもどります。"],[47,"冷却水は、蒸気の進む向きと、反対向きに流れます。このため、いつも水で満たされ、よく冷えます。だから、冷却水は、下から入れて上から出します。"]],
 svg:function(){
  var o="";
  function cond(ox,oy,good,d){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    s+=good?'<rect x="0" y="-14" width="300" height="28" style="fill:#BFE0F0;opacity:.9"/>':'<rect x="0" y="3" width="300" height="11" style="fill:#BFE0F0;opacity:.9"/>';
    s+='<rect x="0" y="-14" width="300" height="28" style="'+KS+'"/><rect x="-14" y="-4" width="328" height="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.8"/>';
    s+=tube('M40 -14 L40 -48',7)+tube('M262 14 L262 48',7)+'</g>';
    return G(d,s);
  }
  function an(ox,oy,good){
    var s='<g transform="translate('+ox+' '+oy+') rotate(10)">';
    if(!good){
      [0,.8,1.6].forEach(function(k){s+=mvd(40,-46,0,38,1.2,12+k,2.6,"#2F78C4")+mvd(48,10,200,0,2.6,13.2+k,2.6,"#2F78C4")+mvd(262,18,0,28,1,15.8+k,2.6,"#2F78C4");});
      [0,1,2,3].forEach(function(k){s+=mvd(-10,0,324,0,3,22+k*.8,2.6,"#8A9097");});
    }else{
      [0,.7,1.4].forEach(function(k){s+=mvd(262,46,0,-30,1,32+k,2.6,"#2F78C4")+mvd(250,-8,-200,0,2.6,33+k,2.6,"#2F78C4")+mvd(250,8,-200,0,2.6,33.4+k,2.6,"#2F78C4")+mvd(40,-14,0,-30,1,36.6+k,2.6,"#2F78C4");});
      [0,1,2].forEach(function(k){s+=mvd(-10,0,150,0,1.6,40+k*.8,2.6,"#8A9097")+mvd(150,0,160,0,1.8,41.6+k*.8,2.8,"#5CA8D8");});
    }
    return s+'</g>';
  }
  o+=cardR(14,44,380,262,.4)+cardR(406,44,380,262,.4);
  o+=cond(54,134,0,.8)+cond(446,134,1,.8)+an(54,134,0)+an(446,134,1);
  o+=tt(204,80,"上から入れる",.9,19,"hv")+tt(596,80,"下から入れる",.9,19,"hv");
  o+=G(10,'<circle cx="360" cy="80" r="14" style="fill:#C8203F"/><text x="360" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  o+=G(30,'<circle cx="752" cy="80" r="14" style="fill:var(--accent)"/><text x="752" y="87" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=lab(108,108,"冷却水 入(上)",10,"start",14)+lab(236,262,"冷却水 出(下)",12,"start",14);
  o+=lab(140,200,"空気がたまる",20,"start",14)+lab(110,236,"気体のまま出る",22,"start",14);
  o+=lab(500,108,"冷却水 出(上)",30,"start",14)+lab(630,262,"冷却水 入(下)",30,"start",14);
  o+=lab(540,200,"水で満たされる",34,"start",14)+lab(500,236,"液体になる",40,"start",14);
  o+=tg("出題ポイント",47);
  return o;}},

/* 5 分留 */
{d:36,caps:[[0,"分留は、沸点の異なる2種類以上の液体の混合物を、加熱して、異なる温度で蒸留して分ける方法です。蒸留の装置の枝付きフラスコのかわりに、分留管をつけます。"],[7,"例は、液体空気です。液体空気は、液体の窒素と酸素などの混合物です。"],[13,"窒素の沸点は −196℃、酸素の沸点は −183℃です。液体空気をゆっくり温めると、沸点の低い窒素が先に気体になって出てきます。そのあとで、酸素が出てきます。"],[23,"石油も、分留でガソリン、灯油、軽油などに分けます。沸点の低い成分から、順に取り出します。"]],
 svg:function(){
  var o="",i;
  /* --- 左: 分留の装置 --- */
  o+=G(.4,GW.flaskR(110,262,44,22,36,{lv:.38,liq:"#BFE0F0"}));
  o+=G(.8,'<rect x="99" y="70" width="22" height="116" style="fill:#DCEFF4;fill-opacity:.25;stroke:var(--ink);stroke-width:2.2"/><rect x="100" y="71" width="20" height="114" style="fill:url(#gTmp);stroke:none"/>');
  for(i=0;i<9;i++)o+='<g class="fadein" style="--d:1.2s">'+'<circle cx="'+(104+(i%2)*10)+'" cy="'+(84+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/><circle cx="'+(112+(i%2)*(-8))+'" cy="'+(90+i*11)+'" r="3.2" style="fill:#fff;stroke:var(--ink);stroke-width:1"/></g>';
  o+=G(1.6,GW.stopper(110,58,28,22,14)+'<line x1="110" y1="44" x2="110" y2="94" style="stroke:var(--ink);stroke-width:3"/><circle cx="110" cy="96" r="4.5" style="fill:#E8393B;stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(2,tube("M121 92 L174 92",9,"#DCEFF4")+'<path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:21;stroke-linecap:butt;fill:none"/><path d="M174 92 L300 170" style="stroke:#BFE0F0;stroke-width:18;fill:none"/><path d="M174 92 L300 170" style="stroke:var(--ink);stroke-width:9;fill:none"/><path d="M174 92 L300 170" style="stroke:#fff;stroke-width:6;fill:none"/>');
  /* ラベル */
  o+=lab(88,134,"分留管",3,"end")+ldr(92,132,99,132,3.2)+lab(88,52,"温度計",3.4,"end")+ldr(92,50,106,52,3.6);
  o+=lab(158,152,"上ほど低温",4,"start",14)+lab(204,66,"冷却器",4.4,"start")+ldr(220,72,226,104,4.6);
  o+=ko(23,lab(8,222,"液体空気",5,"start")+ldr(60,226,84,240,5.2));
  /* 加熱 */
  var ha="";for(i=0;i<3;i++)ha+='<path d="M'+(92+i*18)+' 332 L'+(92+i*18)+' 316 M'+(87+i*18)+' 322 L'+(92+i*18)+' 315 L'+(97+i*18)+' 322" style="stroke:#E8793B;stroke-width:2.6;fill:none;stroke-linecap:round"/>';
  o+=G(8,ha+tt(160,330,"ゆっくり加熱",8.2,14,"hv","start"));
  /* 蒸気の上昇と、フラスコの泡 */
  var v="";for(i=0;i<5;i++)v+=mvd(110,180,0,-88,1.8,10+i*.5,3,"#8FB6D6");for(i=0;i<4;i++)v+=mvd(96+i*9,274,0,-20,1.1,10+i*.4,2.6,"#fff");
  o+=ko(30,v);
  /* 受けの試験管(窒素→酸素)と、ずらし */
  o+=G(2.4,'<g class="trv" style="--d:19s;--dur:1.4s;--mx:-46px;--my:0px">'+GW.tube(298,300,28,96,{anim:[14,5,.05,1],lvTop:.42,liq:"#9CC8F0"})+GW.tube(344,300,28,96,{anim:[19.8,4,.05,1],lvTop:.42,liq:"#CFE9F5"})+'</g>');
  var d1="";for(i=0;i<6;i++)d1+=mvd(300,176,0,52,.8,14+i*.8,2.2,"#9CC8F0");
  var d2="";for(i=0;i<5;i++)d2+=mvd(300,176,0,52,.8,20+i*.8,2.2,"#CFE9F5");
  o+=ko(19,d1)+ko(24,d2);
  o+=G(14,'<g class="out" style="--d:19s"><text x="298" y="324" text-anchor="middle" class="hv" style="font-size:14px">窒素 N₂</text></g>')+G(20,ko(23,tt(298,324,"酸素 O₂",20,14,"hv")));
  /* --- 右: 沸点と温度の変化(液体空気) --- */
  var R="";
  R+=tt(600,56,"液体空気 = N₂ + O₂",7.2,17,"nm");
  R+='<g class="fadein" style="--d:13s"><line x1="460" y1="76" x2="460" y2="292" style="stroke:var(--ink);stroke-width:2.2"/><line x1="460" y1="292" x2="770" y2="292" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  R+=tt(462,72,"温度",13,14,"mut","start")+tt(770,312,"加熱時間",13,14,"mut","end");
  R+='<path class="draw" pathLength="1" d="M470 280 L500 236 L568 236 L596 156 L690 156 L720 112" style="--d:13.5s;--dur:9s;stroke:var(--accent);stroke-width:3.6;fill:none"/>';
  R+=G(15,tt(534,224,"N₂ −196℃",15,15,"hv"))+G(18.6,tt(642,144,"O₂ −183℃",18.6,15,"hv"));
  o+=ko(22.6,R);
  /* --- 右: 石油の分留塔 --- */
  var T="";
  T+=G(23,'<rect x="500" y="64" width="110" height="232" rx="8" style="fill:#DCEFF4;fill-opacity:.22;stroke:var(--ink);stroke-width:2.2"/>')+tt(430,70,"低温",23,14,"mut","start")+tt(430,292,"高温",23,14,"mut","start")+'<g class="fadein" style="--d:23s"><path d="M446 84 L446 270 M440 262 L446 272 L452 262" style="stroke:var(--flame);stroke-width:2.4;fill:none"/></g>';
  [[102,"ガソリン","30〜180℃",24],[152,"灯油","170〜250℃",25.4],[202,"軽油","240〜350℃",26.8],[252,"重油など","350℃〜",28.2]].forEach(function(r){
    T+=G(r[3],'<line x1="500" y1="'+(r[0]+22)+'" x2="610" y2="'+(r[0]+22)+'" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 3"/><path d="M610 '+r[0]+' L634 '+r[0]+'" style="stroke:var(--ink);stroke-width:2.2"/>')+tt(640,r[0]-2,r[1],r[3],16,"hv","start")+tt(640,r[0]+16,r[2],r[3]+.2,13,"mut","start");});
  T+=tt(555,312,"原油を加熱して入れる",23.6,13,"cl");
  o+=T;
  return o;}},
/* 6 昇華法 */
{d:50,caps:[[0,"昇華法の装置です。ヨウ素と砂の混合物をビーカーに入れ、金網をのせた三脚の上で加熱します。"],[8,"ビーカーの口には、冷水を入れた丸底フラスコをのせます。"],[15,"加熱すると、ヨウ素だけが固体から直接気体になります。この変化を昇華といいます。"],[26,"ヨウ素の気体は、冷たいフラスコの底に触れると、再び固体になって付着します。気体から直接固体になるこの変化も、昇華といいます。"],[40,"砂は昇華しないので、ビーカーの底に残ります。固体どうしの混合物でも、昇華する物質だけを取り出せます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<polygon points="60,322 330,322 346,310 76,310" style="'+SF+'"/><rect x="60" y="322" width="270" height="12" style="'+SF+'"/>');
  o+=G(.6,'<rect x="178" y="236" width="14" height="74" style="'+SF+'"/><rect x="156" y="300" width="58" height="10" style="'+SF+'"/>');
  o+=G(.9,'<path d="M110 236 L128 304 M270 236 L252 304 M190 236 L190 304" style="'+KS+'"/><line x1="108" y1="236" x2="272" y2="236" style="stroke:var(--ink);stroke-width:5"/><line x1="108" y1="232" x2="272" y2="232" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:4 3"/>');
  o+=G(1.2,'<rect x="172" y="286" width="26" height="26" rx="3" style="'+SF+'"/><path d="M185 262 Q176 280 185 290 Q194 280 185 262 Z" class="flame" style="fill:var(--flame)"/>');
  /* ビーカー+混合物 */
  o+=G(1.6,GW.beaker(190,230,104,110,{nograd:1})+'<rect x="139" y="200" width="102" height="29" style="fill:#E8D8B8;opacity:.9"/>');
  [[150,214],[168,208],[186,216],[204,210],[222,215],[158,222],[232,206]].forEach(function(p,i){o+=dotc(p[0],p[1],3,i%2?CK:"#6B4A9A",1.8+i*.1,1);});
  /* フラスコ(冷水) */
  o+=G(3,GW.flaskR(190,116,48,44,34,{lv:.62,liq:"#BFE0F0"}));
  o+=G(3.4,'<rect x="164" y="34" width="52" height="8" rx="2" style="'+SF+'"/>');
  /* 昇華(紫の気体)と付着 */
  [[160,196,0],[190,200,.7],[218,196,1.4],[176,190,2.1],[206,190,2.8]].forEach(function(p){o+='<g class="mv" style="--mx:'+((190-p[0])/2)+'px;--my:-62px;--dur:3.2s;--d:'+(15+p[2])+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#7A4AB0;stroke:none;opacity:.8"/></g>';});
  [[168,162],[184,166],[200,166],[214,162],[176,166],[192,168],[206,164]].forEach(function(p,i){o+=dotc(p[0],p[1],3,"#5B2E91",27+i*.6,1);});
  o+=lab(290,60,"冷水",3.4,"start")+ldr(286,56,222,100,3.6)+lab(290,100,"丸底フラスコ",8,"start")+ldr(286,96,252,120,8.2);
  o+=lab(290,150,"ヨウ素の結晶(付着)",27,"start",15)+ldr(286,146,214,164,27.2);
  o+=lab(290,206,"ヨウ素+砂",1.8,"start")+ldr(286,202,244,208,2);
  o+=lab(290,250,"金網",.9,"start")+ldr(286,246,272,238,1.1)+lab(290,292,"三脚",.9,"start")+ldr(286,288,252,286,1.1)+lab(14,300,"ガスバーナー",1.2,"start",15)+ldr(104,296,164,296,1.4);
  o+=cardR(480,40,300,250,.4)+tt(630,74,"昇華する物質の例",20,16,"hv");
  ["ヨウ素 I₂","ナフタレン","ドライアイス CO₂","パラジクロロベンゼン"].forEach(function(t,i){o+=num(i+1,506,112+i*46,20+i*.5)+tt(530,118+i*46,t,20+i*.5,16,"cl","start");});
  o+=tg("出題ポイント",15);
  return o;}},

/* 7 再結晶 */
{d:50,caps:[[0,"再結晶は、温度によって物質が溶ける量が変わることを利用して、固体を結晶として取り出す方法です。"],[8,"100gの水に溶ける物質の最大の質量(g)を、溶解度といいます。溶解度は、温度によって変わります。"],[18,"硝酸カリウムは、温度が高いほど、溶解度が大きく増えます。一方、少量の硫酸銅(Ⅱ)は、ほとんど増減しません。"],[28,"少量の硫酸銅(Ⅱ)五水和物をふくむ硝酸カリウムを、熱水に溶かして、冷やします。"],[36,"冷やすと、溶解度の大きく下がる硝酸カリウムだけが、結晶として出てきます。"],[43,"不純物は少量で、溶解度に達していないので、溶液に溶けたままです。ろ過すると、純粋な硝酸カリウムが得られます。"]],
 svg:function(){
  var o="",X0=80,Y0=290,XW=330,YH=240;
  o+=G(7.9,'<path d="M'+X0+' '+(Y0-YH-10)+' L'+X0+' '+Y0+' L'+(X0+XW+10)+' '+Y0+'" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>')+tt(X0+60,28,"溶解度(g/水100g)",8.4,15,"mut","start")+tt(X0+XW,Y0+34,"温度(℃)",8.6,15,"mut","end");
  /* 硝酸カリウム: 0,20,40,60,80 → 13,32,64,110,169 */
  var K=[[0,13],[20,32],[40,64],[60,110],[80,169]],C=[[0,14],[20,20],[40,29],[60,40],[80,55]];
  function pts(a){return a.map(function(p){return (X0+p[0]*4)+','+(Y0-p[1]*1.3);}).join(' ');}
  o+=G(18.4,'<polyline points="'+pts(K)+'" style="stroke:var(--flame);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+268,Y0-169*1.3-4,"硝酸カリウム",18.6,15,"hv","end");
  o+=G(19.4,'<polyline points="'+pts(C)+'" style="stroke:#3D7DCA;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round"/>')+tt(X0+250,Y0-22,"硫酸銅(Ⅱ)",19.6,15,"nm","end");
  [0,20,40,60,80].forEach(function(t,i){o+=tt(X0+t*4,Y0+18,t,8.8,13,"mut");});
  /* 右: 操作 */
  o+=cardR(470,30,150,150,28.2)+tt(545,56,"熱水(高温)",28.4,15,"nm")+G(28.6,'<path d="M495 76 L495 150 Q495 160 505 160 L585 160 Q595 160 595 150 L595 76" class="glass" style="stroke-width:2.5"/><path d="M497 100 L497 150 Q497 158 505 158 L585 158 Q593 158 593 150 L593 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  o+=arr1(626,105,672,34)+tt(650,90,"冷やす",34.2,14,"mut");
  o+=cardR(680,30,100,150,36)+tt(730,56,"冷却後",36.2,15,"nm")+G(36.4,'<path d="M696 76 L696 150 Q696 160 706 160 L754 160 Q764 160 764 150 L764 76" class="glass" style="stroke-width:2.5"/><path d="M698 100 L698 150 Q698 158 706 158 L754 158 Q762 158 762 150 L762 100Z" style="fill:#B6D5EE;opacity:.8"/>');
  [[712,150],[730,153],[746,150],[722,144],[738,145]].forEach(function(p,i){o+=dotc(p[0],p[1],4.5,"#fff",36.6+i*.1,1.2);});
  o+=tt(730,196,"KNO₃ 結晶",36.8,14,"hv")+tt(545,196,"全部溶けている",28.8,14,"mut");
  o+=cardR(470,220,310,76,43)+tt(625,250,"少量の不純物(CuSO₄)は",43.2,16,"nm")+tt(625,276,"溶液に残る → ろ過で分離",43.6,16,"nm");
  
  /* 導入: 再結晶の3ステップ(右側。あとで溶解度の図に入れかわる) */
  var iv="";
  iv+=cardR(440,60,340,230,.4)+tt(610,92,"再結晶のながれ",.6,17,"nm");
  iv+=G(1.2,GW.beaker(500,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(500,258,"① 熱水に溶かす",1.4,13,"cl");
  iv+=arr1(540,185,566,2.4);
  iv+=G(3,GW.beaker(610,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1}))+tt(610,258,"② 冷やす",3.2,13,"cl");
  iv+=arr1(650,185,676,4.4);
  iv+=G(5,GW.beaker(720,230,70,90,{lv:.6,liq:"#BFE0F0",nograd:1})+[[700,226],[712,222],[724,227],[736,223],[718,228]].map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>';}).join(''))+tt(720,258,"③ 結晶が出る",5.2,13,"cl");
  iv+=tt(610,280,"温度による溶解度の差を利用する",6.5,14,"hv");
  o+='<g transform="translate(-210 0)">'+ko(7.8,iv)+'</g>';
  return o;}},


{d:78,caps:[[0,"抽出の装置です。スタンドのリングに、分液ろうとをのせ、下にビーカーを置きます。リングは、ろうとの下のほうの細くなった部分を支えます。"],[9,"ヨウ素を溶かした水溶液を、分液ろうとに入れます。ヨウ素の水溶液は、褐色です。"],[16,"ここへ、ヘキサンを加えます。ヘキサンは、水と混ざらず、水より軽いので、上の層になります。"],[24,"手順1です。栓をして、ろうとを振ります。ヨウ素は、水よりヘキサンに溶けやすいので、ヘキサンの層へ移っていきます。このように、溶けやすさの差を利用して、目的の物質を、別の溶媒に溶かし出す操作を、抽出といいます。"],[37,"手順2です。静置すると、2つの層に分かれます。ヨウ素が移ったヘキサンの層は、紫色です。水の層は、色がうすくなります。"],[44,"手順3です。出題ポイント。栓をはずします。空気を入れて、下の液を流れやすくするためです。"],[50,"手順4です。コックを開いて、下の層の水を、ビーカーに出します。境目まで来たら、コックを閉じます。"],[57,"コックの向きに注意します。横向きなら閉じていて、縦向きなら開いています。下層を出し終えたら、必ず横向きにして閉じます。"],[62,"手順5です。上の層のヘキサンは、上の口から、別の容器に取り出します。下の口から出すと、下の口に残った水が混ざるからです。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var body='M168 44 L168 78 Q132 102 132 134 Q132 168 178 194 L178 214 L202 214 L202 194 Q248 168 248 134 Q248 102 212 78 L212 44 Z';
  /* スタンド(支柱は短く) */
  o+=G(.3,GW.base(60,322,240)+GW.rod(100,120,10,190));
  /* リングのうしろ半分(ろうとの後ろ) */
  o+=G(.8,'<rect x="96" y="176" width="18" height="18" style="'+SF+'"/><line x1="114" y1="182" x2="148" y2="182" style="'+KS+'"/><line x1="114" y1="190" x2="148" y2="190" style="'+KS+'"/><path d="M148 186 A42 7 0 0 1 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* ビーカー */
  o+=G(1.2,GW.beaker(191,322,82,70,{nograd:1}));
  o+=G(51,lvl('<rect x="152" y="296" width="78" height="25" style="fill:#BFE0F0;opacity:.9"/>',52,8,.05,1));
  /* ろうと本体(振る間ゆれる) */
  var g='<clipPath id="cfun"><path d="'+body+'"/></clipPath>';
  /* 水層(褐色)→ヨウ素が移り、うすくなる */
  g+=G(9,'<g clip-path="url(#cfun)"><g class="lvl" style="--d:52s;--dur:8s;--s0:1;--s1:.02"><rect x="120" y="132" width="140" height="84" style="fill:#BFE0F0;opacity:.9"/><rect x="120" y="132" width="140" height="84" class="out" style="fill:#B9803A;opacity:.6;--d:37s"/></g></g>');
  /* ヘキサン層(無色→紫) */
  g+=G(16,'<g clip-path="url(#cfun)"><g class="trv" style="--d:52s;--dur:8s;--mx:0px;--my:76px"><g class="lvl" style="--d:63s;--dur:9s;--s0:1;--s1:.02"><rect x="120" y="86" width="140" height="46" style="fill:#EAF2F5;opacity:.8"/><rect x="120" y="86" width="140" height="46" class="fadein" style="fill:#9A6BD1;opacity:.65;--d:37s"/></g></g></g><line x1="132" y1="132" x2="248" y2="132" class="out" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3;--d:52s"/>');
  g+=G(1.6,'<path d="'+body+'" style="fill:#DCEFF4;fill-opacity:.14;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/><path d="M146 108 Q138 134 158 164" style="stroke:#fff;stroke-width:5;stroke-opacity:.6;stroke-linecap:round;fill:none"/><path d="'+body+'" style="fill:url(#pgG);opacity:.4;stroke:none"/>');
  /* 混ざる粒 */
  [[150,120],[172,108],[196,114],[220,110],[236,126],[160,148],[210,152],[188,170]].forEach(function(p,i){g+='<g class="out" style="--d:36s"><g class="mv" style="--mx:'+(i%2?12:-12)+'px;--my:'+(i%3?10:-10)+'px;--dur:1.1s;--d:'+(25+i*.25)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" style="fill:#9A6BD1;stroke:none;opacity:.85"/></g></g>';});
  /* コック: 本体の横に短い取っ手。横=閉、縦=開 */
  var HD='stroke:var(--ink);stroke-width:5;stroke-linecap:round';
  g+=G(1.9,'<rect x="170" y="214" width="40" height="12" rx="3" style="'+SF+'"/><line x1="190" y1="226" x2="190" y2="246" style="stroke:var(--ink);stroke-width:5"/><circle cx="212" cy="220" r="3.4" style="fill:var(--ink);stroke:none"/><line x1="212" y1="220" x2="236" y2="220" class="out" style="'+HD+';--d:50s"/>');
  g+=G(50,ko(57,'<line x1="212" y1="220" x2="212" y2="244" style="'+HD+'"/>'));
  g+=G(57,'<line x1="212" y1="220" x2="236" y2="220" style="'+HD+'"/>')+G(57.4,'<g class="out" style="--d:61s"><rect x="244" y="246" width="96" height="24" rx="12" style="fill:#FDEBD9;stroke:#E8782A;stroke-width:1.6"/><text x="292" y="263" text-anchor="middle" style="font-size:12px;fill:#B5530F;font-weight:700">横 = 閉じている</text></g>');
  /* 栓: 手順3ではずす */
  g+=G(1.6,'<g class="trv" style="--d:44s;--dur:1.2s;--mx:70px;--my:-22px">'+GW.stopper(190,32,56,40,20)+'</g>');
  o+='<g class="trv" style="--d:62s;--dur:1.4s;--mx:150px;--my:0px"><g class="tilt" style="--d:63.6s;--dur:3s;--a:55deg;transform-origin:190px 100px"><g class="shk" style="--d:24s;--n:34;transform-origin:190px 150px">'+g+'</g></g></g>';
  /* リングの手前半分 */
  o+=G(1.2,'<path d="M148 186 A42 7 0 0 0 232 186" style="stroke:var(--ink);stroke-width:3;fill:none"/>');
  /* 流れ */
  var DR='';[0,.6,1.2,1.8,2.4,3,3.6,4.2,4.8,5.4,6,6.6].forEach(function(k){DR+=mvd(190,246,0,60,.9,52+k*.5,2.4);});o+=ko(57,DR);
  /* 上層を取り出す: ろうとを持ち上げて傾け、上の口からビーカーへ */
  o+=G(63,'<path d="M378 128 L378 186 L438 186 L438 128" style="'+KS+'"/>');
  o+=G(63,lvl('<rect x="379" y="170" width="58" height="15" style="fill:#C9B3E6;opacity:.9"/>',69,8,.05,1));
  [0,.8,1.6,2.4,3.2,4,4.8,5.6].forEach(function(k){o+=mvd(388,76,22,50,1,67+k,3,"#9A6BD1");});
  /* ラベル */
  var LB="";LB+=lab(330,126,"ヘキサン層",16.4,"start")+ldr(326,122,246,112,16.6)+lab(330,172,"水層",9.4,"start")+ldr(326,168,238,160,9.6);
  LB+=lab(330,200,"リング",1.2,"start")+ldr(326,196,234,188,1.4)+lab(330,238,"コック",2.2,"start")+ldr(326,234,212,222,2.4);
  LB+=lab(330,300,"ビーカー",1.4,"start")+ldr(326,296,234,296,1.6)+lab(330,44,"栓(上の口)",1.8,"start")+ldr(326,40,222,38,2);
  o+=lab(14,170,"スタンド",.6,"start")+ldr(70,166,98,200,.8);
  o+=ko(61,LB);
  /* 操作の順(順に表示) */
  o+=cardR(480,40,300,262,.4)+tt(630,72,"操作の順",3,16,"hv");
  [["栓をして振る",24],["静置して2層に分ける",37],["栓をはずす",44],["コックを開き下層を出す",50],["上層は上の口から出す",62]].forEach(function(e,i){o+=num(i+1,506,110+i*40,e[1])+tt(530,116+i*40,e[0],e[1]+.2,15,"cl","start");});
  o+=tg("出題ポイント",44);
  return o;}},

{d:52,caps:[[0,"クロマトグラフィーは、物質が、ろ紙などに吸着する強さの違いを利用した分離です。吸着とは、物質が、表面にくっつくことです。"],[8,"ろ紙の下のほうに、インクを点で付けます。これを原点とします。"],[14,"ろ紙の下の端を、展開溶媒につけます。原点は、溶媒の液面より、上にします。"],[22,"溶媒が、ろ紙を上へしみ上がります。それと同時に、インクの色素も、原点から上へ動き出します。"],[34,"吸着されにくい物質ほど、速く動いて、高い位置まで進みます。吸着されやすい物質は、あまり進みません。"],[44,"こうして、混合物が、成分ごとに別の位置に分かれます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=G(.3,'<path d="M150 70 L150 316 L330 316 L330 70" style="'+KS+'"/><rect x="144" y="62" width="192" height="10" rx="2" style="'+SF+'"/>');
  o+=lvl('<rect x="152" y="270" width="176" height="45" style="fill:#BFE0F0;opacity:.9"/>',14,.8,.2,1);
  o+=G(4,'<rect x="204" y="40" width="72" height="250" style="fill:#fff;stroke:var(--muted);stroke-width:1.5"/>');
  o+=lvl('<rect x="205" y="70" width="70" height="218" style="fill:#BFE0F0;opacity:.5"/>',22,20,.083,1);
  o+=G(8,'<line x1="204" y1="250" x2="276" y2="250" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>');
  o+=dotc(240,250,5,"#222",8,1);
  /* 黒点から3つの色素がまっすぐ上へ(溶媒と同時) */
  [["#2E7D32",-150,5.4],["#C8203F",-100,5],["#1F5FBF",-50,4.6]].forEach(function(c){o+=G(22,'<g class="trv" style="--d:22s;--dur:20s;--mx:0px;--my:'+c[1]+'px"><circle cx="240" cy="250" r="'+c[2]+'" style="fill:'+c[0]+';stroke:none"/></g>');});
  o+=lab(360,76,"展開溶媒の先端",36,"start")+ldr(356,72,278,76,36.2);
  o+=lab(360,254,"原点(インクの点)",8,"start")+ldr(356,250,282,250,8.2);
  o+=lab(360,300,"展開溶媒",1,"start")+ldr(356,296,330,296,1.2);
  o+=lab(360,160,"ろ紙",4,"start")+ldr(356,156,278,170,4.2);
  o+=cardR(560,100,220,190,.4)+tt(670,134,"吸着の強さ",34,16,"hv")+tt(582,172,"弱い→よく進む",34,15,"cl","start")+tt(582,210,"強い→あまり進まない",36,15,"cl","start")+tt(582,252,"Rf=色素の移動距離/溶媒の移動距離",40,12,"mut","start");
  return o;}},


/* 10 まとめ */
{d:56,caps:[[0,"最後に、分離法の選択問題です。(1)少量の硫酸銅(Ⅱ)五水和物を含む硝酸カリウムから、硝酸カリウムの結晶を取り出す。答えは、再結晶です。"],[11,"(2)海水を加熱して、水だけを気体にして集め、真水を取り出す。答えは、蒸留です。"],[21,"(3)水性ペンのインクを、ろ紙につけて、ろ紙の先端を水にひたし、色素を分離する。答えは、クロマトグラフィーです。"],[31,"(4)塩化銀の沈殿を含む水溶液から、塩化銀を取り出す。沈殿は水に溶けない固体なので、答えは、ろ過です。"],[41,"(5)茶葉に熱湯を加えて、お茶に含まれる成分を湯に溶かし出す。答えは、抽出です。"],[50,"キーワードは、沈殿ならろ過、温度による溶解度の差なら再結晶、沸点の差なら蒸留です。"]],
 svg:function(){
  var Q=[["(1)","少量の CuSO₄・5H₂O を含む KNO₃ から KNO₃ を取り出す","再結晶",11],["(2)","海水を加熱し、水だけを気体にして集める","蒸留",21],["(3)","水性ペンのインクを、ろ紙で色素に分ける","クロマトグラフィー",31],["(4)","塩化銀の沈殿を含む水溶液から AgCl を取り出す","ろ過",41],["(5)","茶葉に熱湯を加え、成分を湯に溶かし出す","抽出",50]],o="";
  Q.forEach(function(q,i){var y=48+i*54,d=q[3]-10.8;d=[.3,11,21,31,41][i];o+=cardR(30,y,740,46,d)+tt(48,y+31,q[0],d+.1,17,"mut","start")+tt(90,y+31,q[1],d+.2,17,"cl","start")+tt(752,y+31,q[2],[9.5,17.5,29.5,37.5,46][i],20,"hv","end");});
  o+=tg("入試ポイント",50);
  return o;}}
);

/* 左上の見出し(いま何の説明かを示す) */
function HDR(list){var o="";list.forEach(function(h){var w=h[2].length*15+34;o+='<g class="fadein" style="--d:'+h[0]+'s"><g class="out" style="--d:'+h[1]+'s"><rect x="8" y="6" width="'+w+'" height="26" rx="13" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.2"/><text x="22" y="24" class="hv" text-anchor="start" style="font-size:14px">'+h[2]+'</text></g></g>';});return o;}
function addHd(i,list){var f=L2[i].svg,D=L2[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});L2[i].svg=function(p,e){return f(p,e)+HDR(list);};}
addHd(1,[[0,9,"分離と精製"],[9,16,"分離の方法"],[16,24,"ろ過・蒸留"],[24,32,"昇華法・再結晶"],[32,60,"抽出・クロマト"]]);
addHd(2,[[0,10,"ろ過:装置"],[10,19,"ろ過:注ぎ方"],[19,28,"ろ過:足の先"],[28,33,"ろ過:ろ紙"],[33,39,"ろ過:液面"],[39,60,"残渣とろ液"]]);
addHd(3,[[0,8,"ろ過:選択問題"],[8,15,"ア:棒なし"],[15,22,"イ:棒なし"],[22,29,"ウ:先が離れる"],[29,60,"エ:正解"]]);
addHd(4,[[0,11,"蒸留:加熱部"],[11,17,"蒸留:温度計"],[17,27,"蒸留:冷却器"],[27,33,"蒸留:受け"],[33,44,"蒸留:動き"],[44,48,"出題ポイント"],[48,57,"ポイント1:沸騰石"],[57,63,"ポイント2:液量"],[63,71,"ポイント3:温度計"],[71,81,"ポイント4:冷却水"],[81,100,"ポイント5:密栓"]]);
addHd(5,[[0,10,"冷却水の向き"],[10,20,"上から:水の動き"],[20,30,"上から:結果"],[30,40,"下から:水の動き"],[40,47,"下から:結果"],[47,70,"まとめ"]]);
addHd(6,[[0,7,"分留とは"],[7,13,"分留:例"],[13,23,"分留:液体空気"],[23,40,"分留:石油"]]);
addHd(7,[[0,8,"昇華法:装置"],[8,15,"昇華法:準備"],[15,26,"昇華:気体に"],[26,40,"昇華:付着"],[40,60,"砂は残る"]]);
addHd(8,[[0,8,"再結晶とは"],[8,18,"溶解度"],[18,28,"溶解度曲線"],[28,36,"不純物"],[36,43,"冷やす"],[43,60,"ろ過して精製"]]);
addHd(9,[[0,9,"抽出:装置"],[9,16,"水溶液を入れる"],[16,24,"ヘキサンを加える"],[24,37,"手順1:振る"],[37,44,"手順2:静置"],[44,50,"手順3:栓をはずす"],[50,62,"手順4:コック"],[62,90,"手順5:上層"]]);
addHd(10,[[0,8,"クロマトとは"],[8,14,"原点をつける"],[14,22,"溶媒につける"],[22,34,"溶媒が上昇"],[34,44,"吸着の差"],[44,60,"分離できた"]]);
addHd(11,[[0,11,"選択問題(1)"],[11,21,"選択問題(2)"],[21,31,"選択問題(3)"],[31,41,"選択問題(4)"],[41,50,"選択問題(5)"],[50,70,"まとめ"]]);
/* ===== 第2回 補足(図録) ===== */
var SFC="fill:var(--surface);",RB="#CFC7B8";
function ko(d,inner){return '<g class="out" style="--d:'+d+'s">'+inner+'</g>';}
L2.splice(11,0,
/* 11 吸引ろ過 */
{d:66,caps:[[0,"ふつうのろ過では時間がかかるときは、吸引ろ過を行います。装置は、ブフナー漏斗、吸引瓶、アスピレーターなどでできています。"],[13,"アスピレーターに水を流すと、まわりの空気が水といっしょに流れ出ます。そのため、吸引瓶の中の空気が、次々と吸い出されます。吸引瓶とアスピレーターの間に、安全瓶をつけることもあります。"],[28,"まず、ろ紙を溶媒でぬらして吸引し、ろ紙を漏斗に密着させます。そして、吸引しながら、試料をガラス棒に伝わらせて注ぎます。"],[44,"ろ過が終わったら、沈殿を純水で洗います。"],[50,"吸引ろ過を終えるときは、先に吸引瓶からゴム管を外します。そのあとで、水を止めます。水を先に止めると、水が逆流してしまうからです。"]],
 svg:function(){
  var o="";
  /* ブフナー漏斗 */
  o+=G(.3,'<rect x="105" y="70" width="130" height="55" style="'+KS+';'+SFC+'"/><line x1="108" y1="118" x2="232" y2="118" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:3 3"/><rect x="160" y="125" width="20" height="26" style="'+KS+';'+SFC+'"/>');
  o+=G(3,GW.stopper(170,148,40,32,20));
  /* ろ紙 */
  o+=G(4,'<rect id="rp" x="110" y="112" width="120" height="5" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');
  /* 吸引瓶 */
  o+=G(.8,GW.flaskE(170,300,150,32,150,90,{anim:[34,10,.04,1],lv:.28}));
  /* 安全瓶 */
  o+=G(5,GW.flaskE(385,300,110,28,130,70,{})+GW.stopper(385,160,40,32,16));
  /* アスピレーター・蛇口・流し */
  o+=G(7,'<rect x="560" y="28" width="70" height="20" rx="4" style="'+KS+';'+SFC+'"/><rect x="580" y="48" width="20" height="38" style="'+KS+';'+SFC+'"/><path d="M575 86 L605 86 L605 240 L596 262 L584 262 L575 240 Z" style="'+KS+';'+SFC+'"/><rect x="520" y="300" width="140" height="18" rx="4" style="'+KS+';'+SFC+'"/>');
  /* ゴム管(吸引瓶→安全瓶:外せる) */
  o+=G(6,'<g class="trv" style="--d:50.5s;--dur:1.6s;--mx:0px;--my:-46px">'+tube("M186 190 L372 190",9,RB)+'</g>');
  o+=G(6,tube("M398 190 L575 190",9,RB));
  /* 水の流れ・空気の流れ */
  var w="",a="",i;
  for(i=0;i<7;i++)w+=mvd(590,92,0,206,1.4,13+i*.2,3.4,"#4FA0E0");
  w=ko(56,w);
  for(i=0;i<5;i++)a+=mvd(192,190,168,0,2.2,14+i*.44,3,"#8A8F94")+mvd(402,190,168,0,2.2,14+i*.44,3,"#8A8F94");
  a=ko(50.6,a);
  o+=w+a;
  /* ラベル */
  o+=lab(255,92,"ブフナー漏斗",1,"start")+ldr(236,92,252,90,1.2);
  o+=lab(255,128,"ろ紙",2,"start")+ldr(232,116,252,124,2.2);
  o+=lab(255,262,"吸引瓶",3,"start")+ldr(224,262,252,258,3.2);
  o+=lab(452,262,"安全瓶",4,"start")+ldr(440,260,449,258,4.2);
  o+=lab(275,176,"ゴム管",5,"middle");
  o+=lab(620,170,"アスピレーター",6,"start")+ldr(606,170,617,166,6.2);
  o+=lab(640,34,"水道水",7,"start");
  /* ろ紙をぬらす */
  o+=ko(34,G(28,'<rect x="112" y="108" width="116" height="9" style="fill:#7FB6E8;opacity:.8"/>')+lab(255,152,"溶媒でぬらして密着",28.4,"start"));
  /* 試料を注ぐ */
  var p="";
  p+=G(31,'<line x1="104" y1="34" x2="150" y2="102" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>');
  for(i=0;i<8;i++)p+=mvd(108,40,38,58,1.2,32+i*.7,3.5,"#7FB6E8");
  p+=lab(200,48,"試料をガラス棒に伝わらせて注ぐ",31.4,"start");
  o+=ko(44,p);
  o+=ko(51,G(33,'<rect x="112" y="92" width="116" height="20" style="'+LQ+'"/>'));
  /* 純水で洗う */
  var q="";for(i=0;i<5;i++)q+=mvd(140+i*16,58,0,52,1,44.3+i*.4,3,"#4FA0E0");
  q+=lab(200,48,"純水で沈殿を洗う",44.4,"start");
  o+=ko(49.5,q);
  /* 手順番号 */
  o+=num(1,300,222,51)+num(2,545,44,56.5);
  o+=tt(300,334,"①ゴム管を外す → ②水を止める",52,20,"hv");
  o+=ko(66,"");
  return o;}},
/* 12 ろ紙の折り方・選び方 */
{d:48,caps:[[0,"ろ紙は、円形のものを半分に折り、さらに4分の1に折ります。これを円錐状に開いて、漏斗にはめます。"],[14,"ひだ折りろ紙を使うと、ろ紙の表面積が大きくなるので、ろ過にかかる時間を短縮できます。"],[26,"ろ紙は、折ったときに漏斗より一回り小さくなるものを選びます。"],[36,"試料は、ろ紙の上端から1センチメートル程度の所をこえないように注ぎます。ろ過が終わったら、沈殿を純水で洗います。"]],
 svg:function(){
  var o=cardR(20,44,460,150,.2)+cardR(500,44,280,150,13)+cardR(20,206,760,126,25);
  var S="stroke:var(--ink);stroke-width:2;fill:#fff;stroke-linejoin:round";
  o+=G(1,'<circle cx="80" cy="110" r="34" style="'+S+'"/>')+tt(80,172,"円形のろ紙",1.2,15,"cl");
  o+=arr1(122,110,150,3)+G(4,'<path d="M178 110 A34 34 0 0 1 246 110 Z" style="'+S+'"/>')+tt(212,172,"半分に折る",4.2,15,"cl");
  o+=arr1(262,110,290,6.5)+G(7,'<path d="M330 120 L330 86 A34 34 0 0 1 364 120 Z" style="'+S+'"/>')+tt(338,172,"4分の1に折る",7.2,15,"cl");
  o+=arr1(382,110,404,9)+G(10,'<path d="M424 80 L444 130 L464 80" style="'+S+'"/><ellipse cx="444" cy="80" rx="20" ry="6" style="'+S+'"/>')+tt(444,172,"円錐に開く",10.2,15,"cl");
  /* ひだ折り */
  var pts=[],k;for(k=0;k<24;k++){var r=k%2?30:40,an=k*Math.PI/12;pts.push((640+r*Math.cos(an)).toFixed(1)+","+(120+r*Math.sin(an)).toFixed(1));}
  o+=tt(640,74,"ひだ折りろ紙",13.2,18,"nm")+G(14,'<polygon points="'+pts.join(" ")+'" style="'+S+'"/>');
  o+=tt(640,180,"表面積が大きい → 速い",16,15,"hv");
  /* 漏斗とろ紙 */
  o+=G(25.4,'<polygon points="70,222 250,222 170,300 170,324 150,324 150,300" style="'+KS+';'+SFC+'"/>');
  o+=G(26,'<polygon points="82,232 238,232 158,302" style="fill:#fff;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(36,'<line x1="90" y1="252" x2="230" y2="252" style="stroke:var(--flame);stroke-width:2.5;stroke-dasharray:6 4"/><path d="M262 232 L262 252 M256 238 L262 232 L268 238 M256 246 L262 252 L268 246" style="stroke:var(--ink);stroke-width:2;fill:none"/>');
  o+=lab(290,228,"ろ紙は漏斗より一回り小さく",26.5,"start",17)+lab(290,262,"試料は上端から約1cm下まで",36.4,"start",17)+lab(290,296,"ろ過後は沈殿を純水で洗う",41,"start",17);
  o+=tg("補足",40);
  return o;}},
/* 13 保温漏斗・水浴・油浴 */
{d:50,caps:[[0,"熱いうちにろ過したいときは、保温漏斗を使います。保温漏斗は、漏斗のまわりに熱い水を入れ、横から加熱できる構造になっています。"],[14,"熱水に溶かした試料を、保温漏斗でろ過します。冷めないので、漏斗の中で結晶が出てしまうことを防げます。ろ液は、冷却して結晶を析出させます。"],[28,"一定の温度で加熱し続けたいときは、水浴や油浴を使います。100℃以下なら水を、100℃以上なら油を入れます。"],[41,"引火しやすい物質を加熱するときは、直火や水浴ではなく、マントルヒーターを使います。"]],
 svg:function(){
  var o=cardR(20,44,290,286,.2)+cardR(325,44,185,286,27)+cardR(525,44,255,286,34);
  /* 保温漏斗 */
  o+=tt(165,76,"保温漏斗",1,20,"nm");
  o+=G(1.5,'<polygon points="50,96 280,96 185,236 185,288 145,288 145,236" style="fill:#BFE0F0;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/>');
  o+=G(2.5,'<polygon points="72,100 258,100 172,232 158,232" style="'+SFC+'stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>');
  o+=G(3,'<rect x="168" y="232" width="0" height="0"/><path d="M280 96 L300 86" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><path d="M62 128 L36 190" style="stroke:var(--ink);stroke-width:7;stroke-linecap:round"/>');
  o+=flameIc(34,230,.9,"var(--flame2)",3.5,1);
  o+=lab(220,90,"注水口",4,"start",14)+lab(56,252,"加熱部",5,"start",14);
  o+=lab(262,172,"熱水",6,"start",14)+ldr(258,166,230,160,6.2)+tt(175,122,"試料",14.2,15,"cl");
  /* ろ過 */
  o+=G(14,'<rect x="100" y="104" width="150" height="26" style="'+LQ+';opacity:.8"/>');
  for(var i=0;i<5;i++)o+=mvd(165,232,0,56,1,15+i*.5,3,"#7FB6E8");
  o+=G(14,'<path d="M110 306 L116 322 L184 322 L190 306" style="'+KS+'"/>');
  o+=lvl('<path d="M117 306 L120 321 L180 321 L183 306 Z" style="'+LQ+'"/>',16,12,.05,1);
  o+=lab(200,298,"ろ液",16,"start",14);
  for(i=0;i<5;i++)o+=dotc(132+i*9,316,3.2,"#E8E1D0",26,1);
  o+=lab(222,326,"結晶(冷却)",26,"start",13);
  /* 水浴 */
  o+=tt(417,76,"水浴・油浴",28,20,"nm");
  o+=G(28.2,GW.beaker(417,290,130,160,{lv:.76,nograd:1}));
  o+=G(29,'<circle cx="417" cy="236" r="36" style="'+KS+';fill:#fff"/><path d="M405 202 L405 120 M429 202 L429 120" style="'+KS+'"/><path d="M388 236 A30 30 0 0 0 446 236 Z" style="fill:#F4D9A0;opacity:.9"/>');
  o+=G(30,'<line x1="448" y1="112" x2="448" y2="236" style="stroke:var(--ink);stroke-width:2.5"/><circle cx="448" cy="238" r="4" style="fill:var(--flame);stroke:var(--ink);stroke-width:1"/>');
  o+=lab(458,106,"温度計",30,"start",13);
  o+=flameIc(417,330,.8,"var(--flame2)",30.5,1);
  /* ルール */
  o+=tt(652,76,"加熱のしかた",34,20,"nm");
  var R=[["100℃以下","水浴(水)",35],["100℃以上","油浴(油)",38],["引火性の物質","マントルヒーター",41]];
  R.forEach(function(r,i){var y=100+i*76;o+=cardR(542,y,222,64,r[2]-.4)+tt(653,y+26,r[0],r[2],16,"mut")+tt(653,y+52,r[1],r[2]+.3,r[1].length>8?19:22,"hv");});
  o+=tg("補足",44);
  return o;}},
/* 14 分液漏斗の栓の溝 */
{d:46,caps:[[0,"分液漏斗の上の口には、栓がしてあります。栓には溝があり、漏斗の首には、小さな空気孔があります。"],[10,"栓の溝を空気孔に合わせると、空気が出入りできるようになります。下層の液を流し出すときは、こうします。"],[24,"溝と空気孔をずらすと、すき間がふさがれ、密閉されます。液を振るときや、静置するときは、こうしておきます。"],[37,"溝を合わせないままコックを開くと、空気が入らないため、液が流れ出ません。流し出す前に、必ず溝を合わせます。"]],
 svg:function(){
  var o=cardR(30,40,360,290,.2)+cardR(410,40,360,290,.2);
  function fun(cx,d,al){
    var s="",liq='<path d="M'+(cx-42)+' 220 L'+(cx+42)+' 220 L'+(cx+57)+' 242 Q'+(cx+62)+' 262 '+(cx+30)+' 292 L'+(cx-30)+' 292 Q'+(cx-62)+' 262 '+(cx-57)+' 242 Z" style="fill:#BFE0F0;opacity:.8"/>';
    s+=G(d,liq+'<path d="M'+(cx-30)+' 100 L'+(cx-30)+' 108 M'+(cx-30)+' 128 L'+(cx-30)+' 176 L'+(cx-62)+' 242 Q'+(cx-70)+' 270 '+(cx-30)+' 296 L'+(cx-8)+' 310" style="'+KS+'"/><path d="M'+(cx+30)+' 100 L'+(cx+30)+' 176 L'+(cx+62)+' 242 Q'+(cx+70)+' 270 '+(cx+30)+' 296 L'+(cx+8)+' 310" style="'+KS+'"/><rect x="'+(cx-9)+'" y="310" width="18" height="14" style="'+KS+';'+SFC+'"/>');
    s+=G(d+1,'<polygon points="'+(cx-40)+',84 '+(cx+40)+',84 '+(cx+36)+',98 '+(cx-36)+',98" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/><polygon points="'+(cx-26)+',98 '+(cx+26)+',98 '+(cx+22)+',140 '+(cx-22)+',140" style="fill:#C8A27C;stroke:var(--ink);stroke-width:2"/>');
    var gx=al?cx-27:cx+19;
    s+=G(d+2,'<rect x="'+gx+'" y="98" width="8" height="42" style="fill:#fff"/>');
    return s;}
  o+=wrapT(210*.08,10,.92,fun(210,3,true))+wrapT(590*.08,10,.92,fun(590,3,false));
  o+=tt(210,66,"合わせる:空気が出入りできる",10,18,"hv")+tt(590,66,"ずらす:密閉される",24,18,"hv");
  /* ラベル */
  o+=lab(120,112,"栓の溝",3.8,"end",14)+ldr(124,110,186,114,3.9)+lab(120,142,"空気孔",3.5,"end",14)+ldr(124,140,178,128,3.6);
  o+=lab(500,112,"栓の溝",3.8,"end",14)+ldr(504,110,606,114,3.9)+lab(500,142,"空気孔",3.5,"end",14)+ldr(504,140,558,128,3.6);
  /* 空気の出入り(合わせた側のみ) */
  var a="",i;for(i=0;i<4;i++)a+=mvd(162,124,34,0,1.2,11+i*.4,3.2,"#8A8F94")+mvd(186,126,0,34,1.2,11.2+i*.4,3.2,"#8A8F94");
  o+=ko(24,a);
  /* ずらした側:×の印 */
  o+=G(25,'<g transform="translate(560 124)"><line x1="-7" y1="-7" x2="7" y2="7" style="stroke:#C8203F;stroke-width:3.5"/><line x1="-7" y1="7" x2="7" y2="-7" style="stroke:#C8203F;stroke-width:3.5"/></g>');
  o+=ko(46,"")+G(37,'<rect x="60" y="298" width="0" height="0"/>');
  /* 注意 */
  o+=G(37,'<g transform="translate(210 248)"><circle r="16" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/><text y="7" text-anchor="middle" style="font:700 22px var(--sans);fill:#fff">!</text></g>');
  return o;}},
/* 15 沸騰石を入れ忘れたとき */
{d:36,caps:[[0,"蒸留の加熱を始めてから、沸騰石を入れ忘れたことに気づいたら、どうすればよいでしょう。"],[8,"熱くなった液体に、そのまま沸騰石を入れてはいけません。液が急に沸騰して、吹きこぼれる突沸が起こり、危険です。"],[20,"加熱をいったん止めて、液の温度が十分に下がってから、沸騰石を入れます。そのあとで、もう一度加熱します。"]],
 svg:function(){
  var o=cardR(30,44,360,286,.2)+cardR(410,44,360,286,.2);
  function fl(cx,d,col){return G(d,GW.flaskE(cx,276,124,16,126,40,{lv:.44}));}
  o+=fl(210,.5,"#BFE0F0")+fl(590,.5,"#BFE0F0");
  o+=G(.5,'<rect x="190" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/><rect x="570" y="288" width="40" height="22" rx="4" style="'+KS+';'+SFC+'"/>');
  o+=flameIc(210,288,.9,"var(--flame2)",1,1)+tt(210,76,"×  加熱中に入れる",8,20,"nm")+tt(590,76,"○  冷ましてから入れる",20,20,"nm");
  /* 左:加熱したまま石を入れる → 突沸 */
  o+=G(9,'<g class="trv" style="--d:9s;--dur:1.4s;--mx:0px;--my:120px"><circle cx="210" cy="130" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  var b="",i;for(i=0;i<9;i++)b+=mvd(172+i*9,250,(i%3-1)*8,-70-(i%4)*12,.9,11+i*.12,5+(i%3),"#E6F3FA");
  o+=b+G(11,'<text x="210" y="124" text-anchor="middle" style="font:700 26px var(--sans);fill:#C8203F">突沸!</text>');
  o+=ko(20,"");
  /* 右:加熱を止める → 冷めてから石を入れる */
  o+=ko(20,flameIc(590,288,.9,"var(--flame2)",1,1));
  o+=ko(31,G(22,'<text x="590" y="116" text-anchor="middle" class="cl" style="font-size:16px">加熱を止める</text><text x="590" y="136" text-anchor="middle" class="cl" style="font-size:16px">液温が下がるまで待つ</text>'));
  o+=G(27,'<g class="trv" style="--d:27s;--dur:1.2s;--mx:0px;--my:100px"><circle cx="590" cy="150" r="7" style="fill:#B58A5A;stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=flameIc(590,288,.9,"var(--flame2)",31,1);
  o+=G(31.5,'<text x="590" y="126" text-anchor="middle" class="hv" style="font-size:17px">沸騰石を入れてから</text><text x="590" y="148" text-anchor="middle" class="hv" style="font-size:17px">もう一度加熱する</text>');
  return o;}},
/* 16 薄層クロマトグラフィー */
{d:52,caps:[[0,"ろ紙のかわりに、ガラス板などにシリカゲルなどの吸着剤を薄く塗ったプレートを使う方法を、薄層クロマトグラフィーといいます。TLCと略します。"],[10,"試料の溶液をプレートの下の方に少しつけて、プレートの下の端を溶媒にひたします。すると、溶媒が上がり、試料の成分が分かれていきます。"],[28,"試料が動いた距離を、溶媒が動いた距離で割った値を、Rf値といいます。"],[38,"条件が同じなら、Rf値は物質ごとに一定です。そのため、Rf値を使って、物質を確認できます。"]],
 svg:function(){
  var o=G(.3,'<path d="M60 70 L60 300 L300 300 L300 70" style="'+KS+'"/>');
  o+=lvl('<rect x="62" y="272" width="236" height="27" style="'+LQ+'"/>',.6,1,0,1);
  o+=G(1,'<rect x="130" y="50" width="110" height="246" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>');
  /* 溶媒の上昇 */
  o+=lvl('<rect x="132" y="108" width="106" height="164" style="fill:#7FB6E8;opacity:.35"/>',14,12,0,1);
  o+=G(3,'<line x1="130" y1="256" x2="240" y2="256" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>');
  o+=ko(14,dotc(165,256,5,"#2E7D32",8,1)+dotc(205,256,5,"#C8203F",8.2,1));
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-92px"><circle cx="165" cy="256" r="5" style="fill:#2E7D32;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=G(14,'<g class="trv" style="--d:14s;--dur:12s;--mx:0px;--my:-46px"><circle cx="205" cy="256" r="5" style="fill:#C8203F;stroke:var(--ink);stroke-width:1.2"/></g>');
  o+=lab(310,262,"原点",3.2,"start")+ldr(244,256,306,258,3.4);
  o+=lab(310,296,"溶媒",1,"start");
  o+=lab(310,106,"溶媒の先端",26,"start")+ldr(244,108,306,104,26.2);
  /* 距離の矢印 */
  var dx=(function(x,y1,y2,d,t){return G(d,'<path d="M'+x+' '+y1+' L'+x+' '+y2+' M'+(x-5)+' '+(y1-8)+' L'+x+' '+y1+' L'+(x+5)+' '+(y1-8)+' M'+(x-5)+' '+(y2+8)+' L'+x+' '+y2+' L'+(x+5)+' '+(y2+8)+'" style="stroke:var(--flame);stroke-width:2;fill:none"/>');});
  o+=dx(112,164,256,28.5)+tt(100,214,"a",29,20,"hv","end");
  o+=dx(252,108,256,28.8)+tt(268,190,"b",29,20,"hv","start");
  /* 右の説明 */
  o+=cardR(430,60,340,92,28)+tt(600,94,"Rf値 = a ÷ b",30,24,"hv")+tt(600,124,"a:試料の移動距離  b:溶媒の移動距離",30.4,16,"cl");
  o+=cardR(430,170,340,100,32)+tt(600,200,"例  溶媒 6.0cm 進んだとき",32.4,16,"mut")+tt(600,230,"A 3.6cm → Rf = 0.60",33,20,"nm")+tt(600,258,"B 1.8cm → Rf = 0.30",35,20,"nm");
  o+=G(38,'<rect x="430" y="286" width="340" height="40" rx="10" style="fill:var(--surface);stroke:var(--flame);stroke-width:2"/><text x="600" y="313" text-anchor="middle" class="hv" style="font-size:17px">条件が同じなら、物質ごとに一定</text>');
  o+=tg("補足",44);
  return o;}},
/* 17 身近な抽出 */
{d:34,caps:[[0,"抽出は、身近なところでも使われています。たとえば、紅茶のティーパックです。"],[8,"お湯に、茶葉から味や香りの成分が溶け出します。これが、抽出です。"],[20,"そして、ティーパックの袋が、茶葉をろ過して取り除いています。抽出とろ過が、いっしょに行われているのです。"]],
 svg:function(){
  var o=cardR(30,44,740,286,.2)+tt(400,80,"紅茶のティーパック",.5,22,"ttl");
  o+=G(1,'<path d="M270 130 L270 290 Q270 310 290 310 L430 310 Q450 310 450 290 L450 130" style="'+KS+';'+SFC+'"/><path d="M450 160 Q490 160 490 200 Q490 240 446 240" style="'+KS+'"/>');
  o+=G(2,'<rect x="272" y="170" width="176" height="138" style="fill:#BFE0F0;opacity:.85"/>');
  o+=G(8,'<rect x="272" y="170" width="176" height="138" style="fill:#B5651D;opacity:.38"/>');
  o+=G(3,'<path d="M330 120 L330 100 L390 100 L390 120" style="stroke:var(--ink);stroke-width:2;fill:none"/><rect x="330" y="116" width="60" height="70" rx="4" style="fill:#F3EBD8;stroke:var(--ink);stroke-width:2"/>');
  var i;for(i=0;i<6;i++)o+=dotc(340+(i%3)*18,134+Math.floor(i/3)*20,4,"#5C7A2E",3.4,1);
  for(i=0;i<8;i++)o+=mvd(360+(i%4-1.5)*14,190,(i%2?1:-1)*(30+i*5),30+(i%3)*14,2.4,8.5+i*.4,3.4,"#B5651D");
  o+=lab(520,150,"茶葉",4,"start",17)+ldr(396,140,516,146,4.2);
  o+=lab(520,206,"お湯に成分が溶け出す = 抽出",9,"start",17)+ldr(448,215,516,202,9.2);
  o+=lab(520,262,"袋が茶葉をろ過している",20,"start",17)+ldr(392,175,516,258,20.2);
  o+=tg("補足",24);
  return o;}}
);
/* 見出し(吸引ろ過〜)と、まとめの位置 */
addHd2(L2,11,[[0,13,"吸引ろ過:装置"],[13,28,"吸引ろ過:しくみ"],[28,44,"吸引ろ過:注ぎ方"],[44,50,"吸引ろ過:洗う"],[50,66,"吸引ろ過:終わり方"]]);
addHd2(L2,12,[[0,14,"ろ紙の折り方"],[14,26,"ひだ折りろ紙"],[26,36,"ろ紙の選び方"],[36,48,"ろ紙と液面"]]);
addHd2(L2,13,[[0,14,"保温漏斗"],[14,28,"熱時ろ過"],[28,41,"水浴・油浴"],[41,50,"マントルヒーター"]]);
addHd2(L2,14,[[0,10,"栓の溝と空気孔"],[10,24,"溝を合わせる"],[24,37,"溝をずらす"],[37,46,"注意"]]);
addHd2(L2,15,[[0,8,"沸騰石の入れ忘れ"],[8,20,"×突沸"],[20,36,"○冷ましてから"]]);
addHd2(L2,16,[[0,10,"薄層クロマト(TLC)"],[10,28,"展開"],[28,38,"Rf値"],[38,52,"Rf値の利用"]]);
addHd2(L2,17,[[0,8,"身近な抽出"],[8,20,"ティーパック:抽出"],[20,34,"ティーパック:ろ過"]]);
/* 第2回は10分に収めるため、発展・補足を別項目(補2)に分ける。17(抽出の身近な例)は本編に残す */
var L2S=[{d:8,caps:[[0,"ここは発展・補足です。本編の第2回で学んだ分離の方法を、さらに深めます。分留、吸引ろ過、ろ紙の折り方、保温漏斗、栓の溝、沸騰石、薄層クロマトグラフィーを見ていきます。"]],svg:title1("分留・吸引ろ過・保温漏斗・薄層クロマトグラフィー")}].concat([L2[6]],L2.slice(11,17));
L2.splice(11,6);
L2.splice(6,1);
/* ========== 第3回 構成元素の確認 ========== */
function addHd2(arr,i,list){var f=arr[i].svg,D=arr[i].d;list=list.map(function(h){return [h[0],Math.min(h[1],D),h[2]];});arr[i].svg=function(p,e){return f(p,e)+HDR(list);};}
function flameIc(x,y,s,col,d,op){return G(d,'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0 C-14 -4 -16 -22 -4 -38 C-2 -28 4 -26 6 -34 C16 -22 16 -6 0 0 Z" style="fill:'+col+';stroke:var(--ink);stroke-width:'+(1.4/s)+';opacity:'+(op||1)+'"/></g>');}
/* 本物らしい炎: 外側・中・芯の3層。(x,by)=底の中心, s=大きさ(高さ約100*s), sx=横の倍率 */
function fireF(x,by,s,c1,c2,c3,d,sx){
  var P='M0 0 C-24 0 -34 -26 -24 -50 C-18 -66 -6 -72 -4 -100 C8 -86 14 -76 20 -62 C34 -40 28 0 0 0 Z';
  var g='<g transform="translate('+x+' '+by+') scale('+((sx||1)*s)+' '+s+')"><g class="flame"><path d="'+P+'" style="fill:'+c1+';opacity:.94"/><path d="'+P+'" transform="scale(.62)" style="fill:'+c2+'"/><path d="'+P+'" transform="scale(.3)" style="fill:'+c3+'"/></g></g>';
  return d==null?g:G(d,g);}
/* 試験管(口は上): 中心x, 上端y, 長さ */
function tube2(x,y,len,liqTop,fill,d,w){
  w=w||17;var b=y+len,body='M'+(x-w)+' '+y+' L'+(x-w)+' '+b+' Q'+x+' '+(b+w+4)+' '+(x+w)+' '+b+' L'+(x+w)+' '+y;
  var o='<path d="'+body+' Z" style="fill:#DCEFF4;fill-opacity:.2;stroke:none"/>';
  if(fill)o+='<path d="M'+(x-w+1)+' '+liqTop+' L'+(x-w+1)+' '+b+' Q'+x+' '+(b+w+2)+' '+(x+w-1)+' '+b+' L'+(x+w-1)+' '+liqTop+' Z" style="'+fill+'"/><ellipse cx="'+x+'" cy="'+liqTop+'" rx="'+(w-1)+'" ry="2.4" style="fill:#fff;fill-opacity:.5"/>';
  o+='<path d="'+body+'" style="'+KS+';stroke-width:2.2"/><path d="M'+(x-w-2)+' '+y+' L'+(x+w+2)+' '+y+'" style="'+KS+'"/>';
  o+='<rect x="'+(x-w+4)+'" y="'+(y+8)+'" width="4" height="'+(len-14)+'" rx="2" style="fill:#fff;fill-opacity:.6"/><path d="'+body+' Z" style="fill:url(#pgG);opacity:.45;stroke:none"/>';
  return G(d,o);
}
var L3=[
{d:6,caps:[[0,"第3回は、物質にどんな元素が含まれているかを確かめる方法を学びます。"]],svg:title1("炎色反応・沈殿反応・加熱して調べる方法")},
/* 1 概要 */
{d:40,caps:[[0,"物質を構成している元素を、成分元素といいます。物質にどんな成分元素が含まれているかは、いくつかの方法で確かめられます。"],[12,"1つ目は、炎色反応です。物質を炎の中に入れたとき、成分元素に特有の色の炎になる現象です。"],[24,"2つ目は、沈殿ができたり、色が変わったりする反応を使う方法です。"],[34,"この回では、この2つの方法と、実験装置を、順に見ていきます。"]],
 svg:function(){
  var o="";
  o+=cardR(40,50,340,240,.4)+cardR(420,50,340,240,.8);
  o+=tt(210,92,"(a) 炎色反応",12,24,"nm")+tt(590,92,"(b) 沈殿・色の変化",24,24,"nm");
  o+=fireF(140,252,1.05,"#F2C200","#F7DC5A","#FFF6C8",13)+fireF(210,252,1.2,"#E0343B","#F07A7E","#FFE3E3",13.4)+fireF(282,252,1.05,"#B06AB3","#D3A0D6","#F5E6F7",13.8);
  o+=tt(210,276,"炎の色で元素がわかる",14,15,"cl");
  o+=tube2(540,130,110,196,"fill:#EFEFEF;opacity:.9",25)+tube2(640,130,110,196,"fill:#BFE0F0;opacity:.9",25);
  /* 沈殿: 液の中に粒ができて、底へ沈み、たまる */
  [[540,"#fff"],[640,"#2B2B2B"]].forEach(function(T,k){
    for(var i=0;i<12;i++){var sx=T[0]-12+(i%4)*8+((i*5)%3),sy=204+Math.floor(i/4)*9,fy=238-(i%3)*3-Math.floor(i/6)*2,dd=25+(i%4)*.35;
      o+=G(dd,'<g class="trv" style="--d:'+(dd+1+(i%5)*.5)+'s;--dur:'+(2.2+(i%3)*.4)+'s;--mx:0px;--my:'+(fy-sy)+'px"><circle cx="'+sx+'" cy="'+sy+'" r="3.4" style="fill:'+T[1]+';stroke:var(--ink);stroke-width:1"/></g>');}
    o+=G(30,'<path d="M'+(T[0]-15)+' 240 Q'+T[0]+' 252 '+(T[0]+15)+' 240 L'+(T[0]+14)+' 232 Q'+T[0]+' 228 '+(T[0]-14)+' 232 Z" style="fill:'+T[1]+';stroke:none;opacity:.55"/>');});
  o+=tt(540,176,"白い沈殿",30,12,"cl")+tt(640,176,"黒い沈殿",30.4,12,"cl");
  o+=tt(590,276,"沈殿や色の変化で元素がわかる",26,15,"cl");
  o+=tg("成分元素",1);
  return o;}},
/* 2 炎色反応の実験 */
{d:56,caps:[[0,"炎色反応の実験です。白金線の先に試料の水溶液をつけて、ガスバーナーの炎に入れます。"],[9,"手順1。白金線を、濃塩酸で洗います。前の試料の汚れを落とすためです。"],[18,"手順2。洗った白金線を炎に入れて、炎に色がつかないことを確かめます。"],[27,"手順3。試料の水溶液を白金線の先につけて、炎の外側の部分、外炎に入れます。外炎は、温度が高いからです。"],[38,"試料にふくまれる元素によって、白金線の先から、色のついた小さな炎が出ます。ここでは、緑色の炎の例です。"],[48,"このように、炎の色から、試料にふくまれる元素を推測できます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  /* ガスバーナー */
  o+=G(.4,'<ellipse cx="230" cy="302" rx="48" ry="9" style="'+SF+'"/><rect x="216" y="236" width="28" height="64" style="'+SF+'"/><rect x="210" y="262" width="40" height="12" rx="3" style="fill:#7A7F85;stroke:var(--ink);stroke-width:2"/><rect x="220" y="170" width="20" height="68" style="'+SF+'"/>');
  /* 炎(ガスバーナーの青い炎) */
  o+=fireF(230,170,.9,"#9CC4F2","#5C8FE0","#2F58B8",1,.62);
  o+=lab(290,100,"外炎",1.6,"start")+ldr(286,96,248,118,1.8)+lab(290,152,"内炎",1.6,"start")+ldr(286,148,238,150,1.8)+lab(290,250,"ガスバーナー",1.2,"start")+ldr(286,246,254,250,1.4);
  /* 塩酸のビーカー+白金線(手順1) */
  o+=G(9,GW.beaker(95,316,70,66,{lv:.5,liq:'#E4EEC8',nograd:1}));
  o+=lab(60,238,"濃塩酸",9.2,"start");
  o+='<g class="out" style="--d:18s">'+G(9.6,'<line x1="160" y1="206" x2="96" y2="286" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="94" cy="288" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>')+'</g>';
  /* 白金線(炎の中) */
  o+=G(18,'<line x1="320" y1="40" x2="236" y2="112" style="stroke:var(--ink);stroke-width:3;stroke-linecap:round"/><circle cx="233" cy="114" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>');
  o+=lab(322,46,"白金線",18.4,"start")+ldr(318,42,300,52,18.6)+'';
  o+=G(27,'<circle cx="233" cy="114" r="5" style="fill:#EDEFF2;stroke:var(--ink);stroke-width:2.4"/>')+'';
  /* 試料の色がついた小さな炎(例:緑)が、白金線の先から出る */
  o+=fireF(233,111,.4,"#2EAD6A","#86DFA8","#EFFFF4",38)+lab(196,66,"色のついた小さな炎",38.4,"end",14)+ldr(200,64,224,80,38.6);
  /* 手順カード */
  o+=cardR(470,50,300,240,.4);
  [["白金線を濃塩酸で洗う",9],["炎に入れ、色がつかないか確認",18],["試料をつけて外炎に入れる",27],["炎の色を観察する",38]].forEach(function(e,i){var y=100+i*46;o+=num(i+1,494,y,e[1])+tt(514,y+6,e[0],e[1]+.2,15,"cl","start");});
  o+=tt(620,76,"炎色反応の手順",1,16,"hv");
  return o;}},
/* 3 色(7つの元素に、同時に白金線を入れる) */
{d:64,caps:[[0,"炎色反応の色は、元素ごとに決まっています。7つの元素を、同時に炎に入れて、見比べましょう。"],[8,"リチウム Li は赤色です。"],[15,"ナトリウム Na は黄色です。"],[22,"カリウム K は赤紫色です。"],[29,"銅 Cu は青緑色です。"],[36,"カルシウム Ca は橙赤色です。"],[43,"ストロンチウム Sr は、紅色、赤色です。"],[51,"バリウム Ba は黄緑色です。"],[58,"この7つは、入試によく出ます。しっかり覚えましょう。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:1.8";
  var E=[["Li","リチウム","赤","#E0343B","#F07A7E","#FFE3E3",8],["Na","ナトリウム","黄","#F2C200","#F7DC5A","#FFF6C8",15],["K","カリウム","赤紫","#B06AB3","#D3A0D6","#F5E6F7",22],["Cu","銅","青緑","#1FAF9A","#6AD7C6","#DFF8F3",29],["Ca","カルシウム","橙赤","#F08A24","#F7B86A","#FFE9CC",36],["Sr","ストロンチウム","紅","#C2185B","#E16A97","#FADCE8",43],["Ba","バリウム","黄緑","#9CC23A","#C6DE7C","#F0F8D8",51]];
  E.forEach(function(e,i){var x0=14+i*110,cx=x0+51,te=e[6];
    o+=cardR(x0,50,102,250,.3+i*.1);
    o+=tt(cx,88,e[0],.5+i*.1,28,"nm")+tt(cx,110,e[1],.6+i*.1,e[1].length>5?10.5:12.5,"cl");
    /* ガスバーナー */
    o+=G(.8+i*.1,'<ellipse cx="'+cx+'" cy="290" rx="26" ry="5" style="'+SF+'"/><rect x="'+(cx-8)+'" y="236" width="16" height="52" style="'+SF+'"/><rect x="'+(cx-11)+'" y="258" width="22" height="8" rx="2" style="fill:#7A7F85;stroke:var(--ink);stroke-width:1.6"/>');
    o+=fireF(cx,236,.62,"#9CC4F2","#5C8FE0","#2F58B8",1+i*.1,.62);
    /* 白金線を、7本同時に炎へ入れる */
    o+=G(2,'<g class="trv" style="--d:2.6s;--dur:2.4s;--mx:-24px;--my:36px"><line x1="'+(cx+68)+'" y1="96" x2="'+(cx+30)+'" y2="150" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><circle cx="'+(cx+30)+'" cy="150" r="3.6" style="fill:none;stroke:var(--ink);stroke-width:2"/></g>');
    /* 色のついた小さな炎(7つ同時) */
    o+=fireF(cx+6,184,.34,e[3],e[4],e[5],5.4);
    /* いま説明している元素の枠と、色の名前 */
    o+=tt(cx,140,e[2],te,22,"hv");
    o+=(i<6)?ko(te+7,G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>')):G(te,'<rect x="'+(x0-3)+'" y="47" width="108" height="256" rx="14" style="fill:none;stroke:#E8782A;stroke-width:3"/>');
  });
  o+=tg("7つの元素",1);
  return o;}},
/* 4 しくみ */
{d:46,caps:[[0,"なぜ炎に色がつくのでしょうか。原子は、熱せられると、エネルギーの高い状態になります。"],[10,"そのあと、もとの安定した状態にもどるとき、受け取ったエネルギーを、光として放出します。"],[22,"放出されるエネルギーは、元素によって違うので、光の色も、元素によって変わります。"],[34,"花火の色は、この炎色反応を利用しています。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,480,250,.4);
  o+=G(1,'<line x1="70" y1="110" x2="290" y2="110" style="stroke:var(--ink);stroke-width:3"/><line x1="70" y1="250" x2="290" y2="250" style="stroke:var(--ink);stroke-width:3"/>');
  o+=lab(300,116,"エネルギーが高い状態",1.4,"start",14)+lab(300,256,"安定した状態",1.4,"start",14);
  o+=G(3,'<g class="jit" style="--d:3s;--mx:0px;--my:-132px;--dur:2s"><circle cx="190" cy="246" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.5"/></g>');
  o+=G(3,'<text x="110" y="286" class="cl" style="font-size:14px" text-anchor="middle">加熱</text>');
  o+=flameIc(110,240,1.2,"#E8651A",3.4);
  /* 光 */
  o+=G(10,'<g class="mv" style="--mx:150px;--my:0px;--dur:4s;--d:10s"><path d="M206 180 q8 -14 16 0 t16 0 t16 0" style="stroke:#F2C200;stroke-width:3;fill:none"/></g>');
  o+=tt(420,200,"光を放出",10.4,15,"cl","middle");
  /* 花火 */
  o+=cardR(530,50,240,250,.6);
  [[650,150,"#E0343B"],[600,208,"#F2C200"],[700,222,"#1FAF9A"],[660,106,"#B06AB3"]].forEach(function(f,i){
    for(var k=0;k<10;k++){var a=k/10*Math.PI*2;o+=G(34+i*.5,'<circle cx="'+(f[0]+Math.cos(a)*26).toFixed(1)+'" cy="'+(f[1]+Math.sin(a)*26).toFixed(1)+'" r="3.4" style="fill:'+f[2]+'"/><circle cx="'+f[0]+'" cy="'+f[1]+'" r="4" style="fill:'+f[2]+'"/>');}
  });
  o+=tt(650,288,"花火の色",34,16,"hv");
  return o;}},
/* 5 沈殿 */
{d:50,caps:[[0,"次は、沈殿を使った方法です。水溶液の中で反応が起きて、溶媒に溶けにくい固体が生じたとき、その固体を沈殿といいます。"],[10,"塩素 Cl を調べます。まず、試料を、塩化物イオン Cl⁻ を含む水溶液にします。"],[18,"ここへ、硝酸銀 AgNO₃ の水溶液を加えます。"],[25,"白色の沈殿が生じました。これは、塩化銀 AgCl です。Cl があったと確認できます。"],[34,"硫黄 S の場合は、硫化物イオン S²⁻ を含む水溶液にして、酢酸鉛(Ⅱ)の水溶液を加えます。"],[42,"黒色の沈殿、硫化鉛(Ⅱ) PbS が生じます。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,360,250,.4)+cardR(410,50,360,250,.6);
  o+=tt(210,80,"塩素 Cl の検出",10,18,"hv")+tt(590,80,"硫黄 S の検出",34,18,"hv");
  o+=tube2(210,150,90,186,"fill:#BFE0F0;opacity:.9",.8,26)+tube2(590,150,90,186,"fill:#BFE0F0;opacity:.9",34.4,26);
  o+=lab(50,220,"Cl⁻を含む水溶液",10.4,"start",14)+lab(430,220,"S²⁻を含む水溶液",34.6,"start",14);
  /* 滴下 */
  [0,1,2].forEach(function(k){o+=mvd(210,134,0,50,1.2,18+k*.9,3.4,"#8AA0B8");o+=mvd(590,134,0,50,1.2,36+k*.9,3.4,"#8A7A58");});
  o+=G(18,'<path d="M200 92 L220 92 L216 130 L204 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(236,118,"AgNO₃水溶液",18.2,"start",14);
  o+=G(36,'<path d="M580 92 L600 92 L596 130 L584 130 Z" style="fill:#DDE6EE;stroke:var(--ink);stroke-width:1.6"/>')+lab(616,118,"酢酸鉛(Ⅱ)水溶液",36.2,"start",14);
  /* 沈殿 */
  [[196,212],[206,216],[218,214],[226,208],[210,206],[200,202],[222,202]].forEach(function(p,i){o+=G(25+i*.25,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>');});
  [[576,212],[586,216],[598,214],[606,208],[590,206],[580,202],[602,202]].forEach(function(p,i){o+=G(42+i*.2,'<circle cx="'+p[0]+'" cy="'+(p[1]+22)+'" r="4.4" style="fill:#222;stroke:var(--ink);stroke-width:1.2"/>');});
  o+=tt(210,284,"AgCl(白色沈殿)",25.6,15,"cl")+tt(590,284,"PbS(黒色沈殿)",42.4,15,"cl");
  return o;}},
/* 6 加熱して調べる装置 */
{d:74,caps:[[0,"炭素 C と水素 H は、物質を加熱して調べます。炭酸水素ナトリウムの粉末を、試験管に入れて加熱する装置です。試験管の口は、少し下に向けます。"],[10,"炭酸水素ナトリウムを加熱すると、気体と液体が発生します。気体は、導管を通って、石灰水に入ります。石灰水は、水酸化カルシウムの飽和水溶液です。"],[24,"気体が通ると、石灰水が白く濁りました。この気体は二酸化炭素 CO₂ です。炭酸カルシウム CaCO₃ ができたからです。炭素 C が確認できます。"],[38,"試験管の口の近くには、液体がたまります。"],[44,"この液体を、白色の硫酸銅(Ⅱ)無水塩につけます。無水塩とは、水を含まない塩のことです。"],[54,"青色に変わりました。硫酸銅(Ⅱ)五水和物ができたからで、液体は水 H₂O です。水素 H が確認できます。"],[66,"水の確認には、青色の塩化コバルト紙も使えます。水にふれると、赤色に変わります。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/>';
  /* スタンド・クランプ */
  o+=G(.3,'<polygon points="30,326 260,326 276,314 46,314" style="'+SF+'"/><rect x="30" y="326" width="230" height="11" style="'+SF+'"/><rect x="52" y="96" width="9" height="218" style="'+SF+'"/><rect x="46" y="128" width="22" height="16" style="'+SF+'"/><line x1="68" y1="136" x2="134" y2="138" style="stroke:var(--ink);stroke-width:5"/>');
  /* 試験管(底が上、口が下がる) */
  o+=G(.8,'<g transform="translate(114 156) rotate(10)"><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6;stroke:none"/>'+TB+'<rect x="144" y="-15" width="16" height="30" rx="3" style="fill:#8A6D52;stroke:var(--ink);stroke-width:1.6"/></g>');
  /* 導管(栓からのびて石灰水へ) */
  o+=G(1.6,'<path d="M262 178 L338 178 L338 298" style="stroke:var(--ink);stroke-width:5.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/><path d="M262 178 L338 178 L338 298" style="stroke:var(--surface);stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round"/>');
  /* ガスバーナー */
  o+=G(2.4,'<rect x="116" y="214" width="26" height="92" style="'+SF+'"/><path d="M129 214 Q114 196 129 176 Q144 196 129 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/>');
  /* 石灰水の試験管 */
  o+=tube2(338,214,90,246,"fill:#EAF3F7;opacity:.95",3,22);
  o+=G(24,'<path d="M317 246 L317 304 Q338 322 359 304 L359 246 Z" style="fill:#FFF;opacity:.94"/>');
  [0,.8,1.6,2.4,3.2,4,4.8].forEach(function(k){o+=mvd(338,296,(k%2?5:-5),-26,1.5,13+k,2.4,"#BFE0F0");});
  /* 発生する気体: 試験管内→導管→石灰水 */
  [0,.9,1.8].forEach(function(k){o+=mvd(150,160,90,18,1.6,10+k,3,"#C9CED2")+mvd(266,178,70,0,1.2,12.4+k,3,"#C9CED2")+mvd(338,182,0,100,1.4,13.8+k,3,"#C9CED2");});
  /* 管口の水滴(試験管内の壁) */
  o+=G(38,'<g transform="translate(114 156) rotate(10)"><circle cx="128" cy="-12" r="3" style="fill:#6BB6E8"/><circle cx="138" cy="-14" r="3" style="fill:#6BB6E8"/><circle cx="122" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  /* 無水塩 */
  o+=G(44,'<ellipse cx="540" cy="292" rx="52" ry="12" style="'+SF+'"/><ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#fff;stroke:var(--muted);stroke-width:1.2"/>');
  o+=G(54,'<ellipse cx="540" cy="285" rx="38" ry="8" style="fill:#3C7AD8;opacity:.95"/>');
  o+=G(44,'<path d="M268 196 Q400 232 520 276" style="stroke:var(--flame);stroke-width:2;stroke-dasharray:5 4;fill:none"/>');
  o+=lab(602,288,"硫酸銅(Ⅱ)無水塩",44.4,"start",14)+lab(602,306,"白→青",54.4,"start",14);
  /* ラベル */
  o+=lab(400,150,"導管",2.8,"start")+ldr(396,146,340,178,3)+lab(400,254,"石灰水",3.8,"start")+ldr(396,250,364,262,4)+lab(400,300,"白濁する",24.4,"start",14);
  o+=lab(78,60,"試験管(NaHCO₃)",1,"start",15)+ldr(160,66,170,152,1.2)+lab(150,290,"ガスバーナー",2.6,"start",14)+lab(200,60,"口は少し下向き",.9,"start",14);
  return o;}},
/* 7 試験管の向き */
{d:46,caps:[[0,"出題されるポイントです。加熱する試験管の口は、どちら向きにしますか。2つを比べます。"],[8,"左は、口を水平よりも下に向けた場合です。管口にできた水は、口のほうへ流れて、外へ落ちます。"],[20,"右は、口を水平よりも上に向けた場合です。管口にできた水が、熱せられた試験管の底のほうへ流れもどります。"],[30,"熱い底に水がふれると、急に冷やされて、試験管が割れる危険があります。"],[40,"だから、試験管の口は、水平よりも下に向けます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  o+=cardR(30,50,360,246,.4)+cardR(410,50,360,246,.6);
  o+=tt(210,84,"口を下に向ける",1,18,"hv")+tt(590,84,"口を上に向ける",1,18,"hv");
  o+=G(8,'<circle cx="360" cy="84" r="14" style="fill:var(--accent)"/><text x="360" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">○</text>');
  o+=G(20,'<circle cx="740" cy="84" r="14" style="fill:#C8203F"/><text x="740" y="91" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">×</text>');
  var TB='<path d="M150 -18 L18 -18 A18 18 0 0 0 18 18 L150 18" style="'+KS+'"/><rect x="19" y="2" width="42" height="16" style="fill:#F4F0E6"/>';
  o+=G(.8,'<g transform="translate(70 150) rotate(12)">'+TB+'</g>');
  o+=G(.8,'<g transform="translate(450 215) rotate(-12)">'+TB+'</g>');
  o+=G(1.2,'<path d="M92 214 Q78 198 92 180 Q106 198 92 214 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="82" y="214" width="20" height="40" style="'+SF+'"/>');
  o+=G(1.2,'<path d="M472 258 Q458 242 472 224 Q486 242 472 258 Z" class="flame" style="fill:#F4A26B;stroke:#E8651A;stroke-width:1.2"/><rect x="462" y="258" width="20" height="24" style="'+SF+'"/>');
  /* 左: 管口の水滴が口から落ちる */
  o+=G(9,'<g transform="translate(70 150) rotate(12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="144" cy="10" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=mvd(222,176,12,34,1.5,12+k*1.2,3.2,"#6BB6E8");});
  /* 右: 水滴が壁をつたって底(左)へ */
  o+=G(21,'<g transform="translate(450 215) rotate(-12)"><circle cx="136" cy="14" r="3.2" style="fill:#6BB6E8"/><circle cx="128" cy="14" r="3" style="fill:#6BB6E8"/></g>');
  [0,1,2].forEach(function(k){o+=G(22+k*2,'<g class="trv" style="--d:'+(22+k*2)+'s;--dur:6s;--mx:-100px;--my:0px"><g transform="translate(450 215) rotate(-12)"><circle cx="130" cy="14" r="3.4" style="fill:#6BB6E8"/></g></g>');});
  o+=G(33,'<path d="M474 192 L484 202 L478 210 L490 220 L484 228" style="stroke:#C8203F;stroke-width:3;fill:none;stroke-linecap:round"/><text x="590" y="130" style="font:700 20px var(--sans);fill:#C8203F" text-anchor="middle">割れる!</text>');
  o+=lab(120,282,"水は口から外へ",9,"start")+lab(510,282,"水が熱い底へもどる",21,"start");
  return o;}},
/* 8 例題2 */
{d:44,caps:[[0,"基本例題2です。炭酸水素ナトリウムの水溶液で、炎色反応を調べると、黄色の炎になりました。"],[10,"ナトリウムの炎色反応は黄色です。だから、確認できる元素は Na です。"],[18,"次に、粉末を加熱して、出た気体を石灰水に通すと、白く濁りました。二酸化炭素ができたので、炭素 C です。"],[27,"管口の液体を、硫酸銅(Ⅱ)無水塩につけると、青くなりました。液体は水なので、水素 H です。"],[36,"試験管の口を水平よりも上にすると、水が底へ流れて、試験管が割れます。"]],
 svg:function(){
  var o="";
  var R=[["①","炎色反応で黄色の炎","Na","#F2C200",10],["②","気体が石灰水を白濁","C","#9CA3AB",18],["③","液体が無水塩を青変","H","#3C7AD8",27]];
  R.forEach(function(r,i){var y=60+i*78;
    o+=cardR(40,y,720,66,r[4]-.8)+tt(76,y+42,r[0],r[4]-.6,26,"nm")+tt(130,y+42,r[1],r[4]-.4,19,"cl","start");
    o+=G(r[4]+1,'<circle cx="640" cy="'+(y+33)+'" r="24" style="fill:'+r[3]+';stroke:var(--ink);stroke-width:1.6"/><text x="640" y="'+(y+43)+'" text-anchor="middle" style="font:700 26px var(--sans);fill:var(--ink)">'+r[2]+'</text>');
  });
  o+=cardR(40,296,720,36,36)+tt(400,320,"試験管の口は水平より下:生じた水が底に流れて割れるのを防ぐ",36.4,15,"cl");
  o+=tg("基本例題2",.4);
  return o;}},
/* 9 問題8・9 */
{d:60,caps:[[0,"問題8です。炎色反応の色を答えます。リチウムは赤、カルシウムは橙赤、カリウムは赤紫、銅は青緑です。"],[14,"問題9(a)です。化合物 X の炎色反応が黄緑色なので、バリウム Ba が含まれています。"],[24,"硝酸銀を加えて白色沈殿が生じたので、塩化物イオンがあります。塩素 Cl が含まれています。X は BaCl₂ です。"],[36,"問題9(b)です。化合物 Y を加熱して出た気体が、石灰水を白濁したので、炭素 C です。"],[44,"液体が、青色の塩化コバルト紙を赤変させたので、水素 H です。"],[51,"残った白色の固体の炎色反応が黄色なので、ナトリウム Na です。Y は NaHCO₃ とわかります。"]],
 svg:function(){
  var o="";
  var A=[["Li","赤","#E0343B"],["Ca","橙赤","#F08A24"],["K","赤紫","#B06AB3"],["Cu","青緑","#1FAF9A"]];
  o+=cardR(20,50,330,120,.4)+tt(185,80,"問題8",.5,18,"hv");
  A.forEach(function(a,i){var x=52+i*74;o+=G(3+i*2.5,'<circle cx="'+x+'" cy="112" r="22" style="fill:'+a[2]+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="119" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+a[0]+'</text>')+tt(x,152,a[1],3.2+i*2.5,15,"cl");});
  o+=cardR(20,184,330,130,.6)+tt(185,214,"問題9(a) 化合物X",14,17,"hv");
  o+=tt(40,246,"炎色反応:黄緑 → Ba",14.4,16,"cl","start")+tt(40,276,"AgNO₃で白色沈殿 → Cl",24.4,16,"cl","start")+tt(40,304,"X=BaCl₂",25,16,"nm","start");
  o+=cardR(370,50,410,264,.8)+tt(575,80,"問題9(b) 化合物Y",36,17,"hv");
  o+=tt(392,124,"気体が石灰水を白濁 → C",36.4,16,"cl","start")+tt(392,172,"液体が塩化コバルト紙を赤変 → H",44.4,16,"cl","start")+tt(392,220,"白色の固体の炎色反応:黄 → Na",51.4,16,"cl","start")+tt(392,276,"Y=NaHCO₃(H・C・Na)",54,19,"nm","start");
  return o;}},
/* 10 まとめ */
{d:40,caps:[[0,"構成元素の確認を、まとめます。"],[6,"炎色反応は、Li赤、Na黄、K赤紫、Cu青緑、Ca橙赤、Sr紅、Ba黄緑です。"],[18,"炭素は、石灰水の白濁。水素は、硫酸銅(Ⅱ)無水塩の青変です。"],[28,"塩素は、硝酸銀で白色沈殿。硫黄は、酢酸鉛(Ⅱ)で黒色沈殿です。"]],
 svg:function(){
  var o="";
  var R=[["炭素 C","CO₂にして石灰水へ","白濁",18],["水素 H","H₂Oにして無水塩へ","白→青",18.8],["塩素 Cl","Cl⁻にしてAgNO₃を加える","白色沈殿",28],["硫黄 S","S²⁻にして酢酸鉛(Ⅱ)を加える","黒色沈殿",28.8]];
  o+=cardR(30,50,740,108,.4)+tt(400,80,"炎色反応",.6,17,"hv")+tt(400,118,"Li赤 ・ Na黄 ・ K赤紫 ・ Cu青緑 ・ Ca橙赤 ・ Sr紅 ・ Ba黄緑",6.4,17,"cl");
  R.forEach(function(r,i){var y=172+i*32;o+=cardR(30,y,740,28,r[3]-.4)+tt(60,y+20,r[0],r[3],16,"nm","start")+tt(190,y+20,r[1],r[3]+.1,15,"cl","start")+tt(560,y+20,r[2],r[3]+.2,15,"hv","start");});
  return o;}}
];
addHd2(L3,1,[[0,12,"成分元素"],[12,24,"(a)炎色反応"],[24,40,"(b)沈殿・色"]]);
addHd2(L3,2,[[0,9,"炎色反応:装置"],[9,18,"手順1:洗う"],[18,27,"手順2:確認"],[27,38,"手順3:外炎へ"],[38,56,"結果:炎の色"]]);
addHd2(L3,3,[[0,62,"炎色反応の色"]]);
addHd2(L3,4,[[0,34,"炎色反応のしくみ"],[34,46,"花火"]]);
addHd2(L3,5,[[0,10,"沈殿とは"],[10,34,"塩素Clの検出"],[34,50,"硫黄Sの検出"]]);
addHd2(L3,6,[[0,10,"C・Hの確認:装置"],[10,38,"炭素Cの確認"],[38,66,"水素Hの確認"],[66,74,"塩化コバルト紙"]]);
addHd2(L3,7,[[0,8,"出題:試験管の向き"],[8,20,"口を下に向ける"],[20,40,"口を上に向ける"],[40,46,"結論"]]);
addHd2(L3,8,[[0,44,"基本例題2"]]);
addHd2(L3,9,[[0,14,"問題8"],[14,36,"問題9(a)"],[36,60,"問題9(b)"]]);
addHd2(L3,10,[[0,40,"まとめ"]]);
/* 第3回: 「炎色反応のしくみ」(4)は補足(補3)へ。例題・問題の場面(8,9)は、動画内で選んで答える最後の5問に組みこむため外す */
var L3S=[
{d:8,caps:[[0,"ここは発展・補足です。炎色反応が起こるしくみと、前の7つ以外の元素を紹介します。"]],svg:title1("炎色反応のしくみ・そのほかの元素")},
L3[4],
{d:42,caps:[[0,"炎色反応を示す元素は、ほかにもあります。入試では、前の7つを覚えれば十分ですが、いくつか紹介します。"],[8,"ルビジウム Rb は、赤紫色です。"],[14,"セシウム Cs は、青紫色です。"],[20,"インジウム In は、藍色です。"],[26,"タリウム Tl は、緑色です。"],[33,"いっぽう、マグネシウム Mg やアルミニウム Al は、炎色反応を示しません。"]],
 svg:function(){
  var o="",E=[["Rb","ルビジウム","赤紫","#B8326E","#DB78A6","#F8DCE9",8],["Cs","セシウム","青紫","#6A4FC8","#A290E8","#E8E2FA",14],["In","インジウム","藍","#2F4BB0","#7088DA","#DDE4F8",20],["Tl","タリウム","緑","#2EAD6A","#86DFA8","#EFFFF4",26]];
  o+=cardR(20,48,760,52,.3)+tt(40,82,"前の7つ",.5,15,"cl","start");
  [["Li","#E0343B"],["Na","#F2C200"],["K","#B06AB3"],["Cu","#1FAF9A"],["Ca","#F08A24"],["Sr","#C2185B"],["Ba","#9CC23A"]].forEach(function(e,i){var x=170+i*84;o+=G(.8+i*.1,'<circle cx="'+x+'" cy="74" r="17" style="fill:'+e[1]+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="80" text-anchor="middle" style="font:700 15px var(--sans);fill:#fff">'+e[0]+'</text>');});
  E.forEach(function(e,i){var x=20+i*152,cx=x+70,te=e[6];
    o+=cardR(x,112,140,190,te-.4)+tt(cx,148,e[0],te,26,"nm")+tt(cx,168,e[1],te+.1,e[1].length>5?11:12.5,"cl");
    o+=fireF(cx,262,.72,e[3],e[4],e[5],te+.4)+tt(cx,290,e[2],te+.6,18,"hv");});
  o+=cardR(628,112,140,190,32.6)+tt(698,148,"Mg・Al",33,22,"nm")+G(33.4,'<path d="M698 262 C674 262 664 236 674 212 C680 198 692 192 694 178 C706 192 712 200 718 214 C732 236 722 262 698 262 Z" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4"/>')+tt(698,290,"色がつかない",33.6,15,"hv");
  return o;}}
];
addHd2(L3S,2,[[0,42,"そのほかの元素"]]);
addHd2(L3S,0,[[0,8,"発展・補足"]]);
L3.splice(8,2);
L3.splice(4,1);
/* ========== 第4回 状態変化と熱運動 ========== */
function ptc(x,y,r,col,d,mx,my,dur){return G(d,'<g class="jit" style="--d:'+d+'s;--mx:'+mx+'px;--my:'+my+'px;--dur:'+dur+'s"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:var(--ink);stroke-width:1.3"/></g>');}
function lcg(seed){var s=seed;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
function ok(x,y,good,d){return G(d,'<circle cx="'+x+'" cy="'+y+'" r="14" style="fill:'+(good?'var(--accent)':'#C8203F')+'"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" style="font:700 20px var(--sans);fill:#fff">'+(good?'○':'×')+'</text>');}
var L4=[
{d:6,caps:[[0,"第4回は、物質の三態と、粒子の熱運動、そして水の状態変化を学びます。"]],svg:title1("三態・熱運動・絶対温度・加熱曲線")},
/* 1 三態 */
{d:54,caps:[[0,"物質は、温度や圧力によって、固体、液体、気体の3つの状態をとります。この3つの状態を、物質の三態といいます。"],[10,"固体では、粒子は一定の位置に固定されて、振動しています。粒子の間には強い引力がはたらいていて、体積も形も一定です。"],[24,"液体では、粒子は互いに引き合いながら、位置を変えて動いています。体積は一定ですが、形は容器に従います。"],[38,"気体では、粒子は自由に飛びまわっています。粒子の間の引力は小さく、体積も形も、容器に従います。"],[48,"三態の間で状態が変わることを、状態変化といいます。"]],
 svg:function(){
  var o="",R=lcg(7);
  var names=["固体","液体","気体"],T=[["位置が固定され、振動","引力が強い","体積も形も一定"],["位置を変えながら動く","引力がはたらく","体積は一定、形は容器"],["自由に飛びまわる","引力はほとんどない","体積も形も容器に従う"]];
  var D=[8,22,36];
  names.forEach(function(n,i){var x0=20+i*260;
    o+=cardR(x0,50,240,252,D[i]-8+.4)+tt(x0+120,84,n,D[i]-7,26,"nm");
    if(i===1)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104" style="'+KS+'"/><rect x="'+(x0+31)+'" y="140" width="178" height="77" style="fill:#BFE0F0;opacity:.6"/>');
    if(i===2)o+=G(D[i]-6,'<path d="M'+(x0+30)+' 104 L'+(x0+30)+' 218 L'+(x0+210)+' 218 L'+(x0+210)+' 104" style="'+KS+'"/>');
    if(i===0){for(var r=0;r<4;r++)for(var c=0;c<5;c++)o+=ptc(x0+48+c*36,122+r*26,9,"#9DB7E8",D[i]-5+(r*5+c)*.04,2.5,2,.25+((r+c)%3)*.05);}
    if(i===1){for(var k=0;k<14;k++)o+=ptc(x0+48+((k%5)*35)+(R()*10-5),156+Math.floor(k/5)*26+(R()*8-4),9,"#9DB7E8",D[i]-5+k*.04,7,5,.5+(k%4)*.1);}
    if(i===2){var P=[[60,120],[120,170],[170,130],[80,190],[190,190],[140,115]];P.forEach(function(p,k){o+=ptc(x0+p[0],p[1],8,"#9DB7E8",D[i]-5+k*.05,30,22,1.4+k*.15);});}
    T[i].forEach(function(t,k){o+=tt(x0+120,244+k*20,t,D[i]+.5+k*.5,14,"cl");});
  });
  o+=tg("物質の三態",.4);
  return o;}},
/* 2 状態変化の名称 */
{d:64,caps:[[0,"三態の間の状態変化には、それぞれ名前があります。状態変化では、物質の種類は変わりません。このような変化を、物理変化といいます。"],[12,"固体が液体になる変化を融解、その逆を凝固といいます。融解が起こる温度が融点、凝固が起こる温度が凝固点で、同じ温度です。"],[26,"液体が気体になる変化を蒸発、その逆を凝縮といいます。"],[36,"固体が、液体にならずに、直接気体になる変化を昇華といいます。その逆に、気体が直接固体になる変化は、凝華といいます。"],[50,"昇華しやすい物質は、ドライアイス、ヨウ素、ナフタレンです。入試で問われます。"]],
 svg:function(){
  var o="",SF="fill:var(--surface);stroke:var(--ink);stroke-width:2";
  var B=[[40,"固体","#9DB7E8"],[330,"液体","#BFE0F0"],[620,"気体","#EAF3F7"]];
  B.forEach(function(b,i){o+=G(.4+i*.4,'<rect x="'+b[0]+'" y="150" width="140" height="90" rx="12" style="fill:'+b[2]+';stroke:var(--ink);stroke-width:2"/><text x="'+(b[0]+70)+'" y="206" text-anchor="middle" class="nm" style="font-size:28px">'+b[1]+'</text>');});
  /* 融解/凝固 */
  o+=arr1(190,176,320,13)+tt(255,164,"融解",13.2,18,"hv")+G(13.4,'<path d="M320 214 L192 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M180 214 L192 207 L192 221 Z" style="fill:var(--ink)"/>')+tt(255,240,"凝固",13.6,18,"hv");
  o+=arr1(480,176,610,27)+tt(545,164,"蒸発",27.2,18,"hv")+G(27.4,'<path d="M610 214 L482 214" style="stroke:var(--ink);stroke-width:2.5"/><path d="M470 214 L482 207 L482 221 Z" style="fill:var(--ink)"/>')+tt(545,240,"凝縮",27.6,18,"hv");
  /* 昇華: 上の弧 / 凝華: 下の弧 */
  o+=G(38,'<path d="M110 146 C110 50 690 50 690 140" style="stroke:var(--flame);stroke-width:3;fill:none"/><path d="M690 148 L682 134 L698 134 Z" style="fill:var(--flame)"/>')+tt(400,76,"昇華(固体→気体)",38.4,20,"hv");
  o+=G(42,'<path d="M690 246 C690 340 110 340 110 252" style="stroke:var(--accent);stroke-width:3;fill:none"/><path d="M110 244 L102 258 L118 258 Z" style="fill:var(--accent)"/>')+tt(400,310,"凝華(気体→固体)",42.4,20,"hv");
  o+=tt(255,268,"(同じ温度: 融点=凝固点)",16,14,"cl");
  o+=tg("状態変化",1);
  return o;}},
/* 3 拡散 */
{d:46,caps:[[0,"物質をつくる粒子は、固体、液体、気体のどの状態でも、たえず動いています。粒子の振動や直進などの運動を、熱運動といいます。"],[12,"気体では、粒子が熱運動によって、空間へ広がっていきます。この現象を、拡散といいます。においが広がるのも、拡散です。"],[28,"熱運動は、気体の状態で最も激しくなります。固体では、位置は固定されたまま、振動する程度です。"],[38,"同じ状態であれば、温度が高いほど、熱運動は激しくなります。"]],
 svg:function(){
  var o="",R=lcg(11);
  o+=cardR(30,60,500,240,.4);
  o+=G(.6,'<rect x="50" y="76" width="460" height="208" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
  for(var k=0;k<22;k++){var sx=70+R()*70,sy=96+R()*168,tx=70+R()*430,ty=96+R()*168;
    o+=G(2+k*.05,'<g class="trv" style="--d:14s;--dur:'+(7+R()*4).toFixed(1)+';--mx:'+(tx-sx).toFixed(0)+'px;--my:'+(ty-sy).toFixed(0)+'px"><g class="jit" style="--d:2s;--mx:'+(8+R()*10).toFixed(0)+'px;--my:'+(6+R()*8).toFixed(0)+'px;--dur:'+(.5+R()*.6).toFixed(2)+'s"><circle cx="'+sx.toFixed(0)+'" cy="'+sy.toFixed(0)+'" r="7" style="fill:#C69B5E;stroke:var(--ink);stroke-width:1.2"/></g></g>');}
  o+=tt(280,52,"気体の粒子が広がる(拡散)",14,15,"cl");
  o+=cardR(550,60,230,240,.6);
  [["熱運動","粒子の振動・直進などの運動",1],["拡散","熱運動で粒子が広がる現象",14],["最も激しいのは","気体の状態",28],["同じ状態なら","高温ほど激しい",38]].forEach(function(r,i){var y=92+i*52;o+=tt(565,y,r[0],r[2]+.2,15,"hv","start")+tt(565,y+22,r[1],r[2]+.6,14,"cl","start");});
  return o;}},
/* 4 温度 */
{d:48,caps:[[0,"同じ状態でも、温度が高いほど、粒子の熱運動は激しくなります。"],[12,"熱運動の大きさを表す尺度が、絶対温度です。単位はケルビンで、記号は K です。"],[22,"セルシウス温度 t ℃ に 273 を足すと、絶対温度 T K になります。0℃は273 K、100℃は373 K です。"],[34,"−273℃は 0 K で、絶対零度といいます。熱運動が停止するとみなされる温度で、これより低い温度は存在しません。"]],
 svg:function(){
  var o="",R=lcg(5);
  [[30,"低温",.5,4,3,.9],[250,"高温",3,22,16,.25]].forEach(function(b,i){
    o+=cardR(b[0],60,200,230,b[2]-.2)+tt(b[0]+100,92,b[1],b[2],20,"hv");
    o+=G(b[2],'<rect x="'+(b[0]+14)+'" y="108" width="172" height="164" rx="6" style="fill:none;stroke:var(--ink);stroke-width:2"/>');
    for(var k=0;k<8;k++)o+=ptc(b[0]+40+(k%4)*38+R()*6,140+Math.floor(k/4)*72+R()*10,8,i?"#E8651A":"#9DB7E8",b[2]+.2+k*.05,b[3],b[4]*.8,b[5]+(k%3)*.05);
  });
  o+=cardR(470,60,310,230,12);
  o+=G(12.4,'<line x1="520" y1="80" x2="520" y2="270" style="stroke:var(--ink);stroke-width:3"/>');
  [[256,"0 K","−273℃ 絶対零度",34],[188,"273 K","(0℃)",22],[130,"373 K","(100℃)",22.6]].forEach(function(t,i){o+=G(t[3]-.4,'<line x1="510" y1="'+t[0]+'" x2="530" y2="'+t[0]+'" style="stroke:var(--ink);stroke-width:3"/>')+tt(545,t[0]-2,t[1],t[3],20,"nm","start")+tt(545,t[0]+18,t[2],t[3]+.3,14,"cl","start");});
  o+=tt(630,100,"T[K] = t[℃] + 273",22.8,18,"hv");
  return o;}},
/* 5 加熱曲線 */
{d:74,caps:[[0,"1.013×10⁵ Pa のもとで、一定量の氷に、熱を加え続けたときの、温度の変化を見ます。"],[8,"氷の温度は上がっていき、0℃になると、融解が始まります。この温度が融点です。"],[19,"融解しているあいだは、氷と水が混じっていて、温度は0℃のまま変わりません。加えた熱が、粒子を固定している引力にうち勝つために使われるからです。"],[34,"すべて水になると、再び温度が上がります。"],[43,"100℃になると、沸騰が始まります。この温度が沸点です。沸騰しているあいだも、温度は100℃で一定です。"],[56,"すべて水蒸気になると、また温度が上がります。"],[64,"融解に必要な熱を融解熱、蒸発に必要な熱を蒸発熱といいます。水では、1 mol あたり、融解熱は 6.01 kJ、蒸発熱は 40.7 kJ です。"]],
 svg:function(){
  var o="";
  o+=G(.3,'<line x1="76" y1="40" x2="76" y2="296" style="stroke:var(--ink);stroke-width:2.5"/><line x1="76" y1="296" x2="610" y2="296" style="stroke:var(--ink);stroke-width:2.5"/>')+tt(98,60,"温度",.5,15,"mut","middle")+tt(610,320,"加えた熱量",.5,15,"mut","end");
  o+=G(.6,'<line x1="70" y1="232" x2="610" y2="232" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/><line x1="70" y1="112" x2="610" y2="112" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>')+tt(66,237,"0℃",.7,15,"cl","end")+tt(66,117,"100℃",.7,15,"cl","end");
  function seg(d,dur,pts,col){return '<path d="'+pts+'" pathLength="1" class="draw" style="--d:'+d+'s;--dur:'+dur+'s;stroke:'+col+';stroke-width:5;fill:none;stroke-linecap:round"/>';}
  o+=seg(3,5,"M90 270 L170 232","#4A7FD6")+seg(10,9,"M170 232 L300 232","#2E9E6B")+seg(30,4,"M300 232 L390 112","#4A7FD6")+seg(44,10,"M390 112 L520 112","#2E9E6B")+seg(56,5,"M520 112 L600 52","#4A7FD6");
  o+=tt(112,240,"氷",3.5,16,"hv","middle")+tt(235,252,"氷+水(融解)",10,15,"hv","middle")+tt(385,200,"水",32,16,"hv","middle")+tt(455,134,"水+水蒸気(沸騰)",46,15,"hv","middle")+tt(535,84,"水蒸気",58,16,"hv","middle");
  o+=tt(250,278,"融点 0℃",19.5,15,"cl","middle")+tt(455,98,"沸点 100℃",44,15,"cl","middle");
  o+=cardR(630,100,150,176,64)+tt(705,130,"融解熱",64.4,15,"hv")+tt(705,152,"6.01 kJ/mol",64.8,15,"cl")+tt(705,196,"蒸発熱",66,15,"hv")+tt(705,218,"40.7 kJ/mol",66.4,15,"cl")+tt(705,252,"(水の場合)",67,13,"mut");
  return o;}},
/* 6 問題11 */
{d:54,caps:[[0,"問題11です。下線部の現象と、状態変化の名称の組み合わせで、正しいものをすべて選びます。"],[8,"ア。池の氷が昼になくなったのは、氷が水になったので、融解です。昇華は誤りです。"],[17,"イ。洗濯物が乾くのは、水が気体になるので、蒸発です。正しい組み合わせです。"],[25,"ウ。ドライアイスがなくなるのは、固体から直接気体になるので、昇華です。融解は誤りです。"],[34,"エ。熱いお茶で眼鏡が曇るのは、水蒸気が液体になるので、凝縮です。正しい組み合わせです。"],[43,"オ。濡れた指が製氷皿にくっつくのは、水が氷になるので、凝固です。正しい組み合わせです。答えは、イ、エ、オです。"]],
 svg:function(){
  var o="";
  var R=[["ア","池にはった氷が昼になくなった","昇華",0,8,"融解"],["イ","外に干した洗濯物が乾いた","蒸発",1,17,""],["ウ","箱のドライアイスがなくなった","融解",0,25,"昇華"],["エ","熱いお茶で眼鏡が曇った","凝縮",1,34,""],["オ","濡れた指が製氷皿にくっついた","凝固",1,43,""]];
  R.forEach(function(r,i){var y=54+i*50;
    o+=cardR(30,y,740,42,r[4]-.8)+tt(60,y+28,r[0],r[4]-.6,22,"nm","start")+tt(100,y+27,r[1],r[4]-.4,16,"cl","start")+tt(520,y+27,"― "+r[2],r[4]-.2,17,"hv","start");
    o+=ok(700,y+21,r[3],r[4]+.6);
    if(r[5])o+=tt(580,y+27,"→正しくは "+r[5],r[4]+1,13,"mut","start");
  });
  o+=tg("問題11",.4);
  return o;}},
/* 7 問題10・12〜14 */
{d:64,caps:[[0,"問題13です。誤りを含む記述を2つ選びます。"],[6,"イは誤りです。同じ温度でも、粒子ごとに熱運動のエネルギーは同じではありません。粒子によって、大きいものも小さいものもあります。"],[20,"ウも誤りです。固体の粒子も、位置は固定されたまま、熱運動として振動しています。"],[32,"問題10(3)です。同じ質量、同じ圧力のとき、密度が最も小さいのは気体です。粒子の間の距離が大きく、体積が最も大きいからです。"],[46,"問題14です。加熱曲線で、温度が上がらない部分は、状態変化をしている最中です。加えた熱が、状態変化に使われるからです。"],[56,"状態変化の最中の温度が、融点と沸点です。体積は、水蒸気のほうが水より大きくなります。"]],
 svg:function(){
  var o="";
  o+=cardR(20,50,380,160,.4)+tt(210,78,"問題13 誤りを含む記述",.6,17,"hv");
  [["イ","一定温度では、熱運動のエネルギーはすべて同じ",0,6],["ウ","固体の粒子は熱運動していない",0,20],["ア・エ・オ","正しい記述",1,26]].forEach(function(r,i){var y=108+i*34;o+=tt(34,y,r[0],r[3],16,"nm","start")+tt(34+(i<2?30:0)+(i==2?110:0),y,r[1],r[3]+.3,i==2?14:13,"cl","start");if(i<2)o+=ok(380,y-5,0,r[3]+.8);});
  o+=cardR(420,50,360,160,32)+tt(600,78,"問題10(3) 密度が最も小さい",32.4,17,"hv")+tt(600,132,"気体",33,36,"nm")+tt(600,172,"粒子間の距離が大きく、体積が大きい",34,14,"cl");
  o+=cardR(20,222,760,86,46)+tt(400,250,"問題14 加熱曲線",46.4,17,"hv");
  o+=tt(40,278,"平らな部分=状態変化の最中。その温度が融点・沸点。熱は状態変化に使われる。",47,15,"cl","start")+tt(40,298,"体積は 水蒸気がはるかに大きい。水は、氷より水のほうが体積が小さい",52,13,"mut","start");
  return o;}},
/* 8 まとめ */
{d:36,caps:[[0,"状態変化と熱運動を、まとめます。"],[5,"状態変化の名称は、融解、凝固、蒸発、凝縮、昇華、凝華の6つです。"],[16,"熱運動は、気体で最も激しく、同じ状態なら、高温ほど激しくなります。"],[26,"絶対温度は、T=t+273 です。加熱曲線の平らな部分は、状態変化の最中です。"]],
 svg:function(){
  var o="";
  o+=cardR(30,50,740,70,.4)+tt(400,78,"状態変化の6つの名称",.6,17,"hv")+tt(400,106,"融解 ・ 凝固 ・ 蒸発 ・ 凝縮 ・ 昇華 ・ 凝華",6,20,"nm");
  o+=cardR(30,134,740,62,15)+tt(400,160,"熱運動 ― 気体で最も激しい / 同じ状態なら高温ほど激しい",16,17,"cl")+tt(400,184,"拡散:熱運動で粒子が広がる現象",18,15,"mut");
  o+=cardR(30,210,740,86,25)+tt(400,238,"絶対温度 T[K] = t[℃] + 273  (絶対零度 = 0 K = −273℃)",26,18,"nm")+tt(400,276,"加熱曲線の平らな部分:状態変化の最中(融点・沸点)",28,16,"cl");
  return o;}}
];
addHd2(L4,1,[[0,10,"物質の三態"],[10,24,"固体"],[24,38,"液体"],[38,48,"気体"],[48,54,"状態変化"]]);
addHd2(L4,2,[[0,12,"物理変化"],[12,26,"融解・凝固"],[26,36,"蒸発・凝縮"],[36,50,"昇華・凝華"],[50,64,"出題:昇華"]]);
addHd2(L4,3,[[0,12,"熱運動"],[12,28,"拡散"],[28,46,"熱運動の激しさ"]]);
addHd2(L4,4,[[0,12,"温度と熱運動"],[12,22,"絶対温度"],[22,34,"換算"],[34,48,"絶対零度"]]);
addHd2(L4,5,[[0,8,"加熱曲線"],[8,19,"氷→融解"],[19,34,"融解中"],[34,43,"水の加熱"],[43,56,"沸騰"],[56,64,"水蒸気"],[64,74,"融解熱・蒸発熱"]]);
addHd2(L4,6,[[0,54,"問題11"]]);
addHd2(L4,7,[[0,32,"問題13"],[32,46,"問題10(3)"],[46,64,"問題14"]]);
addHd2(L4,8,[[0,36,"まとめ"]]);
/* ========== 第2回 原子の構造 ========== */
function nuc(cx,cy,np,nn,d,r){
  r=r||9;var out="",n=np+nn,i,pos=[];
  var R=n<=1?0:(n<=4?r*1.2:r*2.05);
  for(i=0;i<n;i++){var a=(i/n)*2*Math.PI+0.5,rr=(n>4&&i>=n-1&&n>6)?0:R;pos.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)]);}
  var kinds=[];for(i=0;i<np;i++)kinds.push(1);for(i=0;i<nn;i++)kinds.push(0);
  /* 交互に並べる */
  var order=[];var a1=np,a2=nn;for(i=0;i<n;i++){if((i%2==0&&a1>0)||a2==0){order.push(1);a1--;}else{order.push(0);a2--;}}
  order.forEach(function(k,i){out+=dotc(pos[i][0].toFixed(1),pos[i][1].toFixed(1),r,k?"var(--flame)":CK,d,1.3);});
  return out;
}

function pt(x,y,k,d,fx,fy,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px">'+s+'</g>';}
function ptS(x,y,k,d,r){r=r||10;var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+(k?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.3"/>';if(k)s+='<text class="atxb" x="'+x+'" y="'+(+y+r*.38)+'" text-anchor="middle" style="font-size:'+(r*1.3)+'px;fill:#fff">+</text>';return G(d,s);}
function ringO(cx,cy,R,d){return '<g class="fadein" style="--d:'+d+'s"><circle class="shell" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/></g>';}
function orbE(cx,cy,R,d,per,ph,r){var x=(R*Math.cos(ph)).toFixed(1),y=(R*Math.sin(ph)).toFixed(1);return '<g class="fadein" style="--d:'+d+'s"><g transform="translate('+cx+' '+cy+')"><g class="orb" style="--dur:'+per+'s;--d:'+d+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(r||6.5)+'" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/></g></g></g>';}
function hlR(x,y,w,h,d){return G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" style="fill:none;stroke:var(--flame);stroke-width:3"/>');}
/* 原子核の座標: 中心+外周6 (7個) */
function slot7(cx,cy,R){var a=[];for(var i=0;i<6;i++){var t=i*Math.PI/3+.5;a.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]);}a.push([cx,cy]);return a;}
function fl(p,cx,cy,k){var dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1;return [Math.round(dx/L*150+(k%2?60:-60)),Math.round(dy/L*110-40)];}

var L5=[
{d:6,caps:[[0,"第5回は、原子の中身を見ていきます。"]],svg:title1("陽子・中性子・電子・質量数・同位体・イオン")},
/* 1 原子の構造 */
{d:34,caps:[[0,"原子の中心には、原子核があります。"],[5,"原子核は、陽子と中性子でできています。"],[11,"陽子は正(+)の電気をもち、中性子は電気をもちません。"],[17,"原子核のまわりを、負(−)の電気をもつ電子が回っています。"],[25,"陽子の数と電子の数は等しいので、原子全体では、電気的に中性です。"]],
 svg:function(){
  var o="",cx=240,cy=170,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=G(.4,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>')+tt(cx,36,"原子核",.6,22,"hv")+line1(cx,44,cx,134,.8,"var(--muted)",1.4);
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,5.6+i*.8,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,8+i*.8,f[0],f[1],10);});
  o+=ringO(cx,cy,56,17)+ringO(cx,cy,92,17.4);
  o+=orbE(cx,cy,56,17.6,3,0,6.5)+orbE(cx,cy,56,17.9,3,Math.PI,6.5)+orbE(cx,cy,92,18.2,6,1.2,6.5);
  o+=cardR(470,50,290,230,11);
  o+=ptS(510,100,1,11.4,12)+tt(540,108,"陽子 (+)",11.4,22,"nm","start")+
     ptS(510,170,0,12.6,12)+tt(540,178,"中性子 (電気なし)",12.6,20,"nm","start")+
     dotc(510,240,7,"var(--accent)",18,1)+tt(540,248,"電子 (−)",18,22,"nm","start");
  o+=tt(400,322,"陽子(+)3個 と 電子(−)3個 がつり合って、中性",26,22,"hv");
  return o;}},
/* 2 質量(天秤) */
{d:30,caps:[[0,"陽子と中性子の質量は、ほぼ同じです。天秤にのせると、つり合います。"],[7,"電子をのせると、天秤は陽子のほうへ傾きます。電子の質量は、とても小さいのです。"],[15,"電子が約1840個で、やっと陽子1個ぶんの質量です。"],[22,"原子の質量は、ほとんど原子核の質量で決まります。そこで、陽子の数と中性子の数の和を、質量数といいます。"]],
 svg:function(){
  var o="",pan=function(x){return '<path d="M'+x+' 0 L'+(x-48)+' 66 M'+x+' 0 L'+(x+48)+' 66" style="stroke:var(--ink);stroke-width:2;fill:none"/><path d="M'+(x-58)+' 66 L'+(x+58)+' 66" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/>';};
  o+='<path d="M400 110 L378 262 L422 262Z" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:2.5"/><rect x="340" y="262" width="120" height="10" rx="4" style="fill:var(--ink)"/>';
  var inner='<line x1="-190" y1="0" x2="190" y2="0" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>'+pan(-170)+pan(170);
  inner+=ptS(-170,46,1,.8,17)+ko(7,ptS(170,46,0,.8,17))+G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>');
  var dots="";for(var r=0;r<3;r++)for(var c=0;c<12;c++)dots+='<circle cx="'+(137+c*6)+'" cy="'+(56-r*6)+'" r="2.6" style="fill:var(--accent)"/>';
  inner=inner.replace(G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>'),ko(15.4,G(7.6,'<circle cx="170" cy="59" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>')))+G(15.6,dots);
  o+='<g transform="translate(400 110)"><g class="tilt" style="--a:-9deg;--d:8.2s;--dur:1.6s"><g class="tilt" style="--a:9deg;--d:17s;--dur:1.8s">'+inner+'</g></g></g>';
  o+='<circle cx="400" cy="110" r="8" style="fill:var(--ink)"/>';
  o+=tt(230,296,"陽子",.8,22,"nm")+ko(7,tt(570,296,"中性子",.8,22,"nm"))+ko(15.4,tt(570,296,"電子",7.6,22,"nm"))+tt(570,296,"電子 約1840個",15.6,22,"hv");
  o+=tt(400,332,"質量数 = 陽子の数 + 中性子の数",23,24,"hv");
  return o;}},
/* 3 原子番号・質量数 */
{d:42,caps:[[0,"原子の中の陽子の数を、原子番号といいます。原子番号は、元素ごとに決まっています。"],[7.5,"リチウムの原子核を、つくってみましょう。まず、陽子が3個。"],[13,"陽子の数が、原子番号です。リチウムは、3です。"],[17,"つぎに、中性子が4個。"],[22.5,"陽子と中性子の数の和が、質量数です。3+4で、7です。"],[27,"電子は、陽子と同じ3個です。"],[33,"電子の数は、原子番号に等しいと覚えます。"]],
 svg:function(){
  var o="",cx=580,cy=150,P=slot7(cx,cy,21),pr=[0,2,4],nr=[1,3,5,6];
  o+=tt(110,126,"7",.4,46,"fx")+tt(110,196,"3",.4,46,"fx")+tt(200,186,"Li",.4,74,"fxl")+tt(110,80,"質量数",.6,17,"mut")+tt(110,238,"原子番号",.6,17,"mut");
  o+=G(.5,'<circle class="shell" cx="'+cx+'" cy="'+cy+'" r="31"/>');
  pr.forEach(function(s,i){var f=fl(P[s],cx,cy,i);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),1,8+i*1.1,f[0],f[1],10);});
  nr.forEach(function(s,i){var f=fl(P[s],cx,cy,i+1);o+=pt(P[s][0].toFixed(1),P[s][1].toFixed(1),0,17.6+i*1,f[0],f[1],10);});
  o+=tt(30,270,"陽子",8,17,"nm","start")+tt(30,298,"中性子",17.6,17,"nm","start")+tt(30,326,"電子",27,17,"nm","start");
  for(var i=0;i<3;i++)o+=dotc(112+i*22,264,8,"var(--flame)",8.6+i*1.1,1.2);
  for(i=0;i<4;i++)o+=dotc(112+i*22,292,8,CK,18.2+i*1,1.2);
  for(i=0;i<3;i++)o+=dotc(112+i*22,320,8,"var(--accent)",27.6+i*.5,1.2);
  o+=hlR(84,158,52,48,13)+tt(178,270,"= 3 (原子番号)",13,17,"hv","start");
  o+=hlR(84,88,52,46,24)+tt(206,298,"3 + 4 = 7 (質量数)",24,17,"hv","start");
  o+=tt(184,326,"= 3 (陽子と同じ)",29,17,"hv","start");
  o+=ringO(cx,cy,56,27)+ringO(cx,cy,92,27.2)+orbE(cx,cy,56,27.6,3,0,6.5)+orbE(cx,cy,56,28.1,3,Math.PI,6.5)+orbE(cx,cy,92,28.6,6,1.2,6.5);
  o+=tt(cx,292,"原子番号 = 陽子の数 = 電子の数",35,20,"hv");
  return o;}},
/* 4 同位体 */
{d:46,caps:[[0,"同じ元素でも、中性子の数が違う原子があります。"],[5,"水素の原子を、くらべましょう。どれも、陽子は1個、電子も1個です。"],[10.5,"水素の ¹H は、中性子が0個。質量数は1です。"],[15,"中性子が1個の水素は、質量数2の ²H です。"],[19,"中性子が2個なら、質量数3の ³H です。"],[24,"原子番号が同じで、質量数が異なる原子を、互いに同位体(アイソトープ)といいます。"],[31,"同位体どうしは、電子の数が同じなので、化学的性質はほぼ同じです。"],[37,"同位体の中には、放射線を出して別の原子に変わるものがあり、放射性同位体といいます。くわしくは、補足の動画で見ましょう。"]],
 svg:function(){
  var o="",X=[150,400,650],NM=["¹H","²H","³H"],cy=128;
  o+=ko(4.8,tt(400,160,"同じ元素でも、中性子の数がちがう原子がある?",.4,26,"hv"));
  var pos=[[[0,0,1]],[[-10,0,1],[10,0,0]],[[0,12,1],[-11,-7,0],[11,-7,0]]];
  X.forEach(function(x,i){
    o+=cardR(x-110,40,220,232,5+i*.3)+ringO(x,cy,52,6.4+i*.3)+orbE(x,cy,52,7+i*.3,3.5,i*1.3,6.5);
    pos[i].forEach(function(p,j){
      if(p[2])o+=ptS(x+p[0],cy+p[1],1,6+i*.3,10);
      else{var dd=[0,15.2,19.2+(j-1)*.7][i];o+=pt(x+p[0],cy+p[1],0,dd,(i%2?-70:70),-60,10);}
    });
    var t0=[10.8,15.8,20.4][i];
    o+=tt(x,216,NM[i],t0,32,"fx")+tt(x,240,"質量数 "+(i+1),t0+.3,17,"nm")+tt(x,262,"中性子 "+i+"個",t0+.6,17,"mut");
  });
  o+=G(24,'<rect x="24" y="34" width="752" height="244" rx="16" style="fill:none;stroke:var(--accent);stroke-width:2.4;stroke-dasharray:8 6"/>');
  o+=ko(31,tt(400,306,"原子番号(陽子の数)は同じ。質量数がちがう → 同位体",24.6,21,"hv"));
  o+=G(31.4,'<g>'+X.map(function(x){return '<circle cx="'+x+'" cy="'+cy+'" r="57" style="fill:none;stroke:var(--flame);stroke-width:3"/>';}).join('')+'</g>')+ko(36.5,tt(400,306,"電子の数が同じ → 化学的性質はほぼ同じ",31.6,21,"hv"));
  o+=tg("補足",37)+tt(400,308,"放射性同位体 → 補足の動画へ",37.4,21,"hv");
  return o;}},
/* 5 イオン */
{d:54,caps:[[0,"原子は電気的に中性ですが、電子を失ったり受け取ったりして、電気を帯びることがあります。"],[6,"電気を帯びた原子を、イオンといいます。"],[10,"ナトリウム原子と塩素原子で見てみましょう。どちらも、陽子と電子が同じ数で、中性です。"],[17,"ナトリウム原子が電子を1個失うと、ナトリウムイオン Na⁺ になります。"],[23,"塩素原子は、その電子を受け取って、塩化物イオン Cl⁻ になります。"],[30,"電子を失って、正(+)の電気を帯びたものを陽イオン、受け取って、負(−)の電気を帯びたものを陰イオンといいます。"],[38,"電子が2個出入りすれば、2+ や 2−になります。出入りした電子の数が、電荷の大きさです。"],[46,"陽子の数は変わらないので、イオンになっても元素は同じです。"]],
 svg:function(){
  var o="",nx=200,cx2=600,cy=142;
  o+=cardR(60,62,280,236,.3)+cardR(460,62,280,236,.3);
  o+=G(.4,'<circle cx="'+nx+'" cy="'+cy+'" r="50" style="fill:'+CE+';stroke:var(--ink);stroke-width:1.8"/><circle cx="'+cx2+'" cy="'+cy+'" r="56" style="fill:'+CO+';stroke:var(--ink);stroke-width:1.8"/>');
  o+=ringO(nx,cy,76,.5)+ringO(cx2,cy,82,.5);
  o+=ko(17.8,tt(nx,cy+8,"Na",.6,26,"atxb"))+tt(nx,cy+8,"Na⁺",18,26,"atxb")+ko(22.6,tt(cx2,cy+8,"Cl",.6,26,"atxb"))+tt(cx2,cy+8,"Cl⁻",22.8,26,"atxb");
  /* 電子: Naのまわりを回り、1周期4s、t=17.4で右端 → 塩素へ移動 */
  o+='<g class="fadein" style="--d:.4s"><g transform="translate('+nx+' '+cy+')"><g class="out" style="--d:17.4s"><g class="orb" style="--dur:4s;--d:.4s"><circle cx="0" cy="-76" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g></g>';
  o+='<g class="fadein" style="--d:17.4s"><g class="out" style="--d:22.4s"><g class="trv" style="--d:17.4s;--dur:5s;--mx:'+(cx2-82-(nx+76))+'px;--my:0px"><circle cx="'+(nx+76)+'" cy="'+cy+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g></g>';
  o+=orbE(cx2,cy,82,22.4,4,Math.PI,7);
  o+=ko(17.8,tt(nx,248,"陽子11 ・ 電子11",.8,18,"nm"))+tt(nx,248,"陽子11 ・ 電子10",18,18,"hv");
  o+=ko(22.8,tt(cx2,248,"陽子17 ・ 電子17",.8,18,"nm"))+tt(cx2,248,"陽子17 ・ 電子18",23,18,"hv");
  o+=ko(17.8,tt(nx,282,"電荷 0",1.2,22,"nm"))+tt(nx,282,"電荷 +1",18,22,"hv")+ko(22.8,tt(cx2,282,"電荷 0",1.2,22,"nm"))+tt(cx2,282,"電荷 −1",23,22,"hv");
  o+=ko(16,tt(400,112,"電気を帯びた原子 = イオン",6.4,22,"hv"));
  o+=tt(nx,44,"陽イオン",30.4,26,"hv")+tt(cx2,44,"陰イオン",33.6,26,"hv");
  o+=ko(45.6,tt(400,328,"電子2個の出入り → 2+ ・ 2−",38.4,22,"hv"));
  o+=hlR(104,226,192,28,46)+hlR(504,226,192,28,46.4)+tt(400,330,"陽子の数は変わらない → 元素は同じ",46.8,22,"hv");
  return o;}},
/* 6 まとめ */
{d:24,caps:[[0,"原子をつくる3つの粒子を整理します。"],[6,"陽子と中性子は原子核に、電子は原子核のまわりにあります。"],[13,"原子番号は陽子の数、質量数は陽子と中性子の数の和です。同位体は、原子番号が同じで、質量数がちがう原子です。"]],
 svg:function(){
  var rows=[["粒子","電気","質量(陽子=1)"],["陽子","+1","1"],["中性子","0","ほぼ 1"],["電子","−1","約 1/1840"]],o="";
  rows.forEach(function(r,i){var y=34+i*62;o+=cardR(60,y,680,54,.3+i*.5)+tt(150,y+36,r[0],.5+i*.5,i?24:19,i?"nm":"mut","start")+tt(400,y+36,r[1],.6+i*.5,i?26:19,i?"fx":"mut")+tt(560,y+36,r[2],.7+i*.5,i?22:19,i?"nm":"mut","start");});
  o+=ptS(105,34+62+27,1,1,13)+ptS(105,34+124+27,0,1.5,13)+orbE(105,34+186+27,16,2,2,0,6)+G(2,'<circle cx="105" cy="'+(34+186+27)+'" r="3" style="fill:var(--ink)"/>');
  o+=tt(400,316,"質量数 = 陽子 + 中性子  /  原子番号 = 陽子 = 電子",6.4,22,"hv");
  return o;}}
];
addHd2(L5,1,[[0,5,"原子核"],[5,17,"陽子・中性子"],[17,34,"電子"]]);
addHd2(L5,2,[[0,22,"粒子の質量"],[22,30,"質量数"]]);
addHd2(L5,3,[[0,7.5,"原子番号"],[7.5,22.5,"原子番号:陽子"],[22.5,27,"質量数"],[27,42,"電子の数"]]);
addHd2(L5,4,[[0,24,"水素の同位体"],[24,46,"同位体"]]);
addHd2(L5,5,[[0,17,"イオンとは"],[17,30,"電子の移動"],[30,38,"陽イオン・陰イオン"],[38,54,"電荷と元素"]]);
addHd2(L5,6,[[0,24,"まとめ"]]);
/* 補5: 放射性同位体と半減期【発展・補足】 */
function nuc14(cx,cy,np,d,sc,vibr){
  var P=[[0,0]],i,o="";for(i=0;i<6;i++){var t=i*Math.PI/3;P.push([14*Math.cos(t),14*Math.sin(t)]);}
  for(i=0;i<7;i++){var t2=i*2*Math.PI/7+.3;P.push([28*Math.cos(t2),28*Math.sin(t2)]);}
  /* 先頭np個を陽子に(散らして配置) */
  var ord=[0,2,4,7,10,13,9,12],pk={};for(i=0;i<np;i++)pk[ord[i]]=1;
  P.forEach(function(p,j){o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="6.6" style="fill:'+(pk[j]?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1"/>';});
  var g='<g transform="translate('+cx+' '+cy+') scale('+sc+')">'+(vibr?'<g class="vib" style="--ax:1.2px;--ay:1.2px;--dur:.12s">'+o+'</g>':o)+'</g>';
  return g;}
var L5S=[
{d:8,caps:[[0,"ここは発展・補足です。放射性同位体と、半減期について、まとめます。"]],svg:title1("放射性同位体・半減期・年代測定")},
/* 1 放射性同位体 */
{d:42,caps:[[0,"同位体の中には、原子核が不安定で、放射線を出して、別の原子に変わるものがあります。これを放射性同位体といいます。"],[10,"炭素14の原子核を見てみましょう。陽子6個、中性子8個で、ふるえています。"],[18,"あるとき、中性子が1個、陽子に変わり、電子が飛び出します。この電子の流れが、β線です。"],[28,"陽子が7個になったので、原子番号7の窒素14に変わりました。質量数は変わりません。"],[36,"放射線には、α線・β線・γ線などがあります。"]],
 svg:function(){
  var o="",cx=230,cy=172,sc=2.3;
  o+=ko(19.2,nuc14(cx,cy,6,0,sc,true))+G(19.2,nuc14(cx,cy,7,0,sc,false));
  o+=G(19,'<circle cx="'+cx+'" cy="'+cy+'" r="95" style="fill:none;stroke:var(--flame);stroke-width:3"/>');
  /* β線の電子 */
  o+='<g class="fadein" style="--d:19.2s"><g class="trv" style="--d:19.2s;--dur:2.6s;--mx:260px;--my:-80px"><circle cx="'+(cx+40)+'" cy="'+(cy-30)+'" r="7" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g></g>';
  o+=tt(cx+318,cy-96,"電子(β線)",21.5,20,"hv","start");
  o+=ko(28,tt(cx,48,"炭素14  ¹⁴C",.6,26,"hv"))+tt(cx,48,"窒素14  ¹⁴N",28.4,26,"hv");
  o+=cardR(470,196,300,110,.4)+ko(28,tt(620,232,"陽子 6 ・ 中性子 8",.8,20,"nm"))+tt(620,232,"陽子 7 ・ 中性子 7",28.4,20,"nm")+tt(620,264,"質量数 14(そのまま)",29,18,"mut")+tt(620,290,"原子番号 6 → 7",29.4,18,"hv");
  o+=tt(620,100,"α線 ・ β線 ・ γ線 など",36.4,22,"hv")+tt(620,132,"放射線を出す性質 = 放射能",38,18,"mut");
  return o;}},
/* 2 半減期 */
{d:46,caps:[[0,"放射性同位体の原子は、時間がたつと、決まった割合で別の原子に変わっていきます。"],[5,"はじめにある原子の半分が変わるまでの時間を、半減期といいます。"],[10,"たとえば、はじめに64個あるとします。半減期が1回たつと、残りは 1/2 の32個です。"],[19,"さらに1回たつと、1/2 の 1/2 で、はじめの 1/4、16個です。"],[28,"もう1回たつと、1/8、8個。"],[36,"半減期の回数が n のとき、残りは、はじめの (1/2)ⁿ です。"]],
 svg:function(){
  var o="",i,gx=40,gy=58,sp=23,E=[[12,32,"32個 (1/2)"],[21,48,"16個 (1/4)"],[30,56,"8個 (1/8)"]];
  o+=cardR(24,36,340,262,.2);
  for(i=0;i<64;i++){
    var x=gx+22+(i%8)*sp+ (i%8)*2,y=gy+16+Math.floor(i/8)*sp;x=gx+26+(i%8)*38;y=gy+14+Math.floor(i/8)*25;
    var step=i>=32?1:(i>=16?2:(i>=8?3:99));
    var red='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>';
    var gry='<circle cx="'+x+'" cy="'+y+'" r="9" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>';
    if(step===99)o+=G(.4+i*.01,red);
    else{var T=[0,12,21,30][step];o+=G(.4+i*.01,ko(T,red))+G(T,gry);}
  }
  o+=ko(12,tt(194,286,"残り 64個",.8,20,"nm"))+ko(21,tt(194,286,"残り 32個 (1/2)",12.4,20,"hv"))+ko(30,tt(194,286,"残り 16個 (1/4)",21.4,20,"hv"))+tt(194,286,"残り 8個 (1/8)",30.4,20,"hv");
  /* グラフ */
  var ox=430,oy=262,W=330,H=190,T=96;
  o+=G(3,'<path d="M'+ox+' '+(oy-H-16)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-22,"残りの割合",3.2,15,"mut","start")+tt(ox+W-30,oy+44,"経過時間",3.2,15,"mut");
  [[1,"1"],[.5,"1/2"],[.25,"1/4"],[.125,"1/8"]].forEach(function(r){var y=oy-H*r[0];o+=G(3.2,'<line x1="'+ox+'" y1="'+y+'" x2="'+(ox+W)+'" y2="'+y+'" style="stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 4"/>')+tt(ox-8,y+5,r[1],3.2,14,"mut","end");});
  [1,2,3].forEach(function(k){o+=tt(ox+k*T,oy+20,k+"回",3.2+k*.2,14,"mut");});
  var pts=[];for(i=0;i<=60;i++){var xx=i*T*3/60;pts.push((ox+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/T)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:3s;--dur:27s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  [[1,12],[2,21],[3,30]].forEach(function(p,j){var y=oy-H*Math.pow(.5,p[0]);o+=G(p[1],'<line x1="'+(ox+p[0]*T)+'" y1="'+oy+'" x2="'+(ox+p[0]*T)+'" y2="'+y+'" style="stroke:var(--flame);stroke-width:1.6;stroke-dasharray:4 3"/><circle cx="'+(ox+p[0]*T)+'" cy="'+y+'" r="6" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>');});
  o+=G(5,'<circle cx="'+ox+'" cy="'+(oy-H)+'" r="5" style="fill:var(--flame)"/>');
  o+=tt(ox+190,oy-H+4,"半減期 = 1回",5.4,18,"hv")+tt(560,330,"n回後: (1/2)ⁿ",36.4,24,"hv");
  return o;}},
/* 3 半減期の長さ */
{d:30,caps:[[0,"半減期は、放射性同位体の種類ごとに決まっていて、温度や圧力では変わりません。"],[8,"ヨウ素131は、約8日。医療に使われます。"],[15,"炭素14は、5730年。年代測定に使われます。"],[22,"ウラン238は、約45億年と、とても長い半減期です。"]],
 svg:function(){
  var o="",C=[[8,"ヨウ素131","¹³¹I","約8日","医療",.12],[15,"炭素14","¹⁴C","5730年","年代測定",.5],[22,"ウラン238","²³⁸U","約45億年","岩石の年代測定",1]];
  C.forEach(function(c,i){var x=40+i*250,te=c[0];
    o+=cardR(x,50,220,230,te)+tt(x+110,96,c[2],te+.2,38,"fx")+tt(x+110,124,c[1],te+.3,18,"nm");
    /* 半減期の長さ(時計ではなく棒) */
    o+=G(te+.6,'<rect x="'+(x+20)+'" y="146" width="180" height="16" rx="8" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:1.2"/>')+'<g class="grow" style="--d:'+(te+.8)+'s"><rect x="'+(x+20)+'" y="146" width="'+Math.max(6,Math.round(180*c[5]))+'" height="16" rx="8" style="fill:var(--flame)"/></g>';
    o+=tt(x+110,196,"半減期",te+1,15,"mut")+tt(x+110,230,c[3],te+1.2,28,"hv")+tt(x+110,264,c[4],te+1.6,17,"cl");});
  o+=tt(400,318,"半減期の長さは、種類ごとにちがう(棒は長さの目安)",.8,20,"hv");
  return o;}},
/* 4 年代測定のしくみ */
{d:38,caps:[[0,"宇宙線のはたらきで、大気中には、放射性同位体の炭素14が、つねに少しずつできています。"],[8,"植物は、二酸化炭素を取りこむので、生きている間、体内の炭素14の割合は、大気と同じで、一定です。"],[19,"枯れると、取りこみが止まり、体内の炭素14は、半減期5730年ごとに、半分になっていきます。"],[30,"残っている割合を測れば、枯れてからの年代がわかります。"]],
 svg:function(){
  var o="",tx=170,A=[[250,48,163,196],[300,86,177,214],[230,110,163,232],[330,70,177,246]];
  o+='<path d="M20 268 L420 268" style="stroke:var(--ink);stroke-width:3"/>';
  o+=G(.4,'<rect x="'+(tx-15)+'" y="170" width="30" height="98" style="fill:#9A6B43;stroke:var(--ink);stroke-width:1.6"/>');
  o+=ko(19,G(.4,'<circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx-38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+(tx+38)+'" cy="154" r="32" style="fill:#6FB877;stroke:var(--ink);stroke-width:1.6"/><circle cx="'+tx+'" cy="130" r="46" style="fill:#7FC386"/>'));
  o+=tt(300,28,"大気中の ¹⁴C",.8,17,"mut");
  A.forEach(function(a,i){var x=a[0],y=a[1],tx2=a[2],ty=a[3],te=8.6+i*1.8,dxx=tx2-x,dyy=ty-y;
    o+=ko(te,G(.6+i*.2,'<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/>'));});
  /* 取りこみ: 同じ位置から幹へ移動する別の点を重ねる */
  A.forEach(function(a,i){var te=8.6+i*1.8,dxx=a[2]-a[0],dyy=a[3]-a[1];
    o+='<g class="trv" style="--d:'+te+'s;--dur:1.6s;--mx:'+dxx+'px;--my:'+dyy+'px"><g class="fadein" style="--d:'+te+'s"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g></g>';});
    o+=G(19,'<rect x="40" y="276" width="260" height="1" style="fill:none"/>');
  /* 枯れた後: 半分が別の原子(灰色)に */
  o+=G(24,'<circle cx="163" cy="196" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/><circle cx="163" cy="232" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=G(30,'<circle cx="177" cy="246" r="7" style="fill:'+CK+';stroke:var(--ink);stroke-width:1.2"/>');
  o+=ko(19,tt(tx,296,"生きている木",8.4,18,"nm"));
  o+=tt(tx,296,"枯れた木",19.4,18,"nm");
  /* グラフ */
  var ox=470,oy=250,W=290,H=150;
  o+=G(.6,'<path d="M'+ox+' '+(oy-H-18)+' L'+ox+' '+oy+' L'+(ox+W)+' '+oy+'" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>')+tt(ox+8,oy-H-24,"体内の ¹⁴C の割合",.8,15,"mut","start")+tt(ox+W-24,oy+28,"時間",.8,15,"mut");
  o+='<path class="draw" pathLength="1" d="M'+ox+' '+(oy-H)+' L'+(ox+120)+' '+(oy-H)+'" style="--d:8s;--dur:11s;stroke:var(--accent);stroke-width:3;fill:none"/>';
  var pts=[];for(var i=0;i<=40;i++){var xx=i*170/40;pts.push((ox+120+xx).toFixed(1)+' '+(oy-H*Math.pow(.5,xx/60)).toFixed(1));}
  o+='<path class="draw" pathLength="1" d="M'+pts.join(' L')+'" style="--d:19s;--dur:11s;stroke:var(--flame);stroke-width:3;fill:none"/>';
  o+=tt(ox+60,oy-H+26,"一定",12,17,"hv")+G(19,'<line x1="'+(ox+120)+'" y1="'+(oy-H-12)+'" x2="'+(ox+120)+'" y2="'+oy+'" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>')+tt(ox+120,oy+20,"枯れる",19.4,14,"mut");
  o+=tt(ox+215,oy-H+40,"半分ずつ減る",22,17,"hv");
  return o;}},
/* 5 年代測定の計算 */
{d:40,caps:[[0,"木が枯れてからの時間と、炭素14の割合の関係です。5730年ごとに、半分になります。"],[22,"遺跡から出た木片の炭素14の割合が、生きている木の 1/4 だったとします。"],[29,"1/4 は、半減期2回分です。5730年 × 2 = 11460年前に枯れた木だとわかります。"]],
 svg:function(){
  var o="",S=[["生きている木","0年",1,.4],["半減期1回","5730年後",.5,5],["半減期2回","11460年後",.25,11],["半減期3回","17190年後",.125,17]];
  S.forEach(function(s,i){var x=20+i*192,te=s[3];
    o+=cardR(x,44,176,206,te)+tt(x+88,76,s[0],te+.2,17,"nm")+G(te+.3,'<rect x="'+(x+38)+'" y="88" width="100" height="26" rx="6" style="fill:#B68350;stroke:var(--ink);stroke-width:1.4"/><ellipse cx="'+(x+138)+'" cy="101" rx="6" ry="13" style="fill:#D9B58A;stroke:var(--ink);stroke-width:1.2"/>');
    var nr=Math.round(8*s[2]);
    for(var j=0;j<8;j++){var dx=x+36+(j%4)*34,dy=140+Math.floor(j/4)*34;
      o+=G(te+.5+j*.1,'<circle cx="'+dx+'" cy="'+dy+'" r="11" style="fill:'+(j<nr?'var(--flame)':CK)+';stroke:var(--ink);stroke-width:1.2"/>');}
    o+=tt(x+88,226,s[1],te+1.2,19,"hv");
    if(i<3)o+=arr1(x+178,150,x+190,te+1.4);});
  o+=hlR(404,40,184,214,23);
  o+=tt(400,284,"炭素14が 1/4 → 半減期2回分",23,22,"hv")+tt(400,320,"5730年 × 2 = 11460年前",30,24,"hv");
  return o;}},
/* 6 まとめ */
{d:20,caps:[[0,"放射性同位体と半減期を、まとめます。"],[5,"放射性同位体は、放射線を出して、別の原子に変わります。"],[11,"半減期は、原子の数が半分になる時間で、元素ごとに決まっています。n回後は (1/2)ⁿ です。"]],
 svg:function(){
  var o="";
  o+=cardR(60,40,680,70,.3)+tt(400,84,"放射性同位体 = 放射線を出して別の原子に変わる同位体",.6,22,"hv");
  o+=cardR(60,126,680,70,5)+tt(400,170,"半減期 = 原子の数が半分になるまでの時間",5.4,22,"hv");
  o+=cardR(60,212,680,70,11)+tt(400,256,"n回後の残り = はじめの (1/2)ⁿ   例: ¹⁴C は 5730年",11.4,22,"hv");
  return o;}}
];
addHd2(L5S,1,[[0,10,"放射性同位体"],[10,28,"炭素14の変化"],[28,42,"放射線"]]);
addHd2(L5S,2,[[0,10,"半減期とは"],[10,46,"半減期の変化"]]);
addHd2(L5S,3,[[0,30,"半減期の長さ"]]);
addHd2(L5S,4,[[0,19,"炭素14と木"],[19,38,"枯れたあと"]]);
addHd2(L5S,5,[[0,22,"年代測定"],[22,40,"問題例"]]);
addHd2(L5S,6,[[0,20,"まとめ"]]);
addHd2(L5S,0,[[0,8,"発展・補足"]]);
/* ========== 第3回 電子配置 ========== */
var L6=[
{d:6,caps:[[0,"第6回は、電子が原子の中でどう並んでいるかを学びます。"]],svg:title1("電子殻・電子配置・最外殻電子・価電子・貴ガス")},
/* 1 電子殻 */
{d:36,caps:[[0,"電子は、原子核のまわりのいくつかの層に分かれて存在します。この層を電子殻といい、原子核に近い内側から、K殻、L殻、M殻、N殻と呼びます。"],[10,"各電子殻に入れる電子の最大数は決まっていて、内側から n 番目の殻には、2n² 個まで入ります。"],[20,"K殻は2個、L殻は8個、M殻は18個、N殻は32個です。"],[29,"原子核に近い殻ほどエネルギーが低く、電子は内側の殻から順に入ります。"]],
 svg:function(){
  var o="",cx=190,cy=172,R=[34,72,110,148],N=["K","L","M","N"];
  o+='<g class="fadein" style="--d:.3s"><circle cx="'+cx+'" cy="'+cy+'" r="5" style="fill:var(--ink)"/></g>';
  R.forEach(function(r,i){o+='<g class="fadein" style="--d:'+(1.5+i*2)+'s"><circle class="shell" style="stroke-dasharray:none;stroke-width:2" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/></g>'+tt(cx+r*.707+2,cy-r*.707-4,N[i]+"殻",1.8+i*2,18,"hv","start");});
  var rows=[["K殻","n=1","2×1² = 2個"],["L殻","n=2","2×2² = 8個"],["M殻","n=3","2×3² = 18個"],["N殻","n=4","2×4² = 32個"]];
  rows.forEach(function(r,i){var y=42+i*70,d=10.5+i*2.2;o+=cardR(400,y,360,58,d)+tt(420,y+38,r[0],d+.2,24,"nm","start")+tt(500,y+37,r[1],d+.3,18,"mut","start")+tt(580,y+38,r[2],d+.5,22,"hv","start");});
  return o;}},
/* 2 電子配置のルール */
{d:50,caps:[[0,"電子は、内側の電子殻から順に入ります。K殻が満員になってから、L殻に入ります。"],[4.5,"ナトリウム Na は、電子が11個です。まずK殻に2個、次にL殻に8個、残りの1個がM殻に入ります。"],[13,"電子殻ごとの電子の数を並べたものを、電子配置といいます。Na は K殻2・L殻8・M殻1 です。"],[22,"いちばん外側の電子殻にある電子を、最外殻電子といいます。Na の最外殻電子は1個です。"],[31,"最外殻電子は、イオンになるときや、原子が結びつくときに重要なはたらきをするので、価電子ともいいます。"],[40,"原子番号19のカリウム K では、M殻に8個入ったあと、次の電子はN殻に入ります。"]],
 svg:function(){
  var o="",cx=210,cy=172;
  o+=bohr(cx,cy,11,34,4,{base:30,step:.5,nr:5,er:5.5,hl:true});
  o+=tt(cx,34,"ナトリウム Na(電子11個)",4,20,"mut");
  var rows=[["K殻","2個",6.4],["L殻","8個",8.4],["M殻","1個",10.4]];
  rows.forEach(function(r,i){var y=52+i*44;o+=cardR(440,y,320,38,r[2])+tt(460,y+28,r[0],r[2]+.2,22,"nm","start")+tt(620,y+28,r[1],r[2]+.4,22,"nm","start");});
  o+=tt(600,246,"電子配置  K2 L8 M1",14,24,"hv")+tt(600,280,"最外殻電子 = 1個",23,24,"hv")+tt(600,314,"= 価電子 1個",32,24,"hv");
  o+=tg("補足",40)+tt(600,214,"K(19)は K2 L8 M8 N1",41,18,"mut");
  return o;}},
/* 3 周期表 */
{d:68,caps:[[0,"原子番号1〜20の元素の電子配置を、並べて見てみましょう。縦の列を族、横の行を周期といいます。"],[7,"第1周期は、水素 H とヘリウム He です。K殻に電子が1個、2個と入ります。"],[14,"第2周期は、リチウム Li からネオン Ne までです。L殻に電子が1個ずつ増えて、Ne で8個になります。"],[25,"第3周期は、ナトリウム Na からアルゴン Ar までです。M殻に電子が入って、Ar で8個になります。"],[36,"第4周期は、カリウム K とカルシウム Ca です。M殻が8個のまま、N殻に電子が入ります。"],[45,"同じ族の元素は、最外殻電子の数が同じです。1族は1個、2族は2個、13族は3個、14族は4個、15族は5個、16族は6個、17族は7個です。"],[58,"18族は、He だけ2個、ほかは8個です。最外殻電子の数が同じ元素は、性質がよく似ています。"]],
 svg:function(){
  var G=["1","2","13","14","15","16","17","18"],X0=150,DX=84,Y0=[72,134,196,258],o="",i,j;
  var els=[["H","He"],["Li","Be","B","C","N","O","F","Ne"],["Na","Mg","Al","Si","P","S","Cl","Ar"],["K","Ca"]];
  var Z0=[1,3,11,19],rowD=[7,14.5,25.5,36.5];
  G.forEach(function(g,k){o+=tt(X0+k*DX,24,g+"族",.4,15,"th");});
  for(j=0;j<4;j++)o+=tt(46,Y0[j]+5,(j+1)+"周期",.4,15,"th");
  var cells=[];
  for(i=0;i<2;i++){cells.push([0,i?7:0,1+i,"H He".split(" ")[i]]);}
  /* 1周期は族1と18 */
  var cols=[[0,7],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7],[0,1]];
  for(j=0;j<4;j++){
    cols[j].forEach(function(c,idx){
      var Z=Z0[j]+(j===0?idx:idx),x=X0+c*DX,y=Y0[j],d=rowD[j]+idx*(j?.5:1.2);
      o+='<g class="fadein" style="--d:'+d+'s"><rect class="card" x="'+(x-38)+'" y="'+(y-29)+'" width="76" height="58" rx="5"/></g>'+tt(x-33,y-16,els[j][idx],d,13,"th","start")+bohr(x,y,Z,j===3?5.3:6.5,d,{base:j===3?4.5:5.5,nr:2.4,er:1.9});
    });
  }
  /* 矢印と最外殻電子数 */
  var NUM=["1","2","3","4","5","6","7","8(2)"];
  for(i=0;i<8;i++){var yb=(i<2)?(Y0[3]+29):(i===7?Y0[2]+29:Y0[2]+29);if(i===7)yb=Y0[2]+29;o+=arrD(X0+i*DX,yb+2,300,45+i*.6);o+=tt(X0+i*DX,326,NUM[i],45.2+i*.6,22,"nm");}
  o+=tt(44,300,"最外殻",45,14,"th")+tt(44,320,"電子数",45,14,"th");
  return o;}},
/* 4 貴ガスとイオン */
{d:44,caps:[[0,"ヘリウム He、ネオン Ne、アルゴン Ar などの18族の元素を、貴ガス(希ガス)といいます。"],[6,"貴ガスの電子配置は安定で、ほかの原子と結びつきにくく、イオンにもなりにくいので、価電子の数は0とします。"],[16,"ナトリウム Na は、電子を1個失うと、Ne と同じ電子配置の Na⁺ になって安定します。"],[26,"フッ素 F は、電子を1個受け取ると、Ne と同じ電子配置の F⁻ になって安定します。"],[36,"このように、原子は、貴ガスと同じ電子配置になろうとします。"]],
 svg:function(){
  var o="",Y=150,u=13,b=8;
  o+=bohr(400,Y,10,u,.3,{base:b,er:3,nr:3.5})+tt(400,236,"Ne",.5,24,"fx");
  o+=bohr(110,Y,11,u,16,{base:b,er:3,nr:3.5,hl:true})+tt(110,236,"Na",16.2,24,"fx");
  o+=arr1(166,Y,214,17)+tt(190,Y-16,"−e⁻",17,16,"mut");
  o+=bohr(260,Y,11,u,18,{sh:[2,8],base:b,er:3,nr:3.5})+tt(260,236,"Na⁺",18.2,24,"fx");
  o+=bohr(690,Y,9,u,26,{base:b,er:3,nr:3.5,hl:true})+tt(690,236,"F",26.2,24,"fx");
  o+=arr1(636,Y,586,27)+tt(611,Y-16,"+e⁻",27,16,"mut");
  o+=bohr(540,Y,9,u,28,{sh:[2,8],base:b,er:3,nr:3.5})+tt(540,236,"F⁻",28.2,24,"fx");
  o+='<g class="fadein" style="--d:36s"><path d="M218 262 L218 272 L582 272 L582 262" class="arr" style="stroke-width:2"/></g>'+tt(400,306,"どれも Ne と同じ電子配置",36.4,22,"hv");
  return o;}},
/* 5 まとめ */
{d:20,caps:[[0,"電子配置のポイントをまとめます。電子は内側の殻から順に入り、最外殻電子の数が、元素の性質を決めます。"],[10,"貴ガスは安定で、価電子0。ほかの原子は、電子を出し入れして貴ガスと同じ電子配置になろうとします。"]],
 svg:function(){
  var rows=[["電子殻","K・L・M・N … 最大 2n² 個"],["電子配置","内側の殻から順に入る"],["最外殻電子","価電子(貴ガスは 0)"],["安定な配置","貴ガスと同じ電子配置"]],o="";
  rows.forEach(function(r,i){var y=34+i*70;o+=cardR(60,y,680,58,.3+i*2.2)+tt(90,y+38,r[0],.5+i*2.2,24,"nm","start")+tt(330,y+38,r[1],.8+i*2.2,22,"cl","start");});
  return o;}}
];
/* ========== 第7回 周期表と元素の性質 ========== */
var T7=[
 [[1,"H"],[18,"He"]],
 [[1,"Li"],[2,"Be"],[13,"B"],[14,"C"],[15,"N"],[16,"O"],[17,"F"],[18,"Ne"]],
 [[1,"Na"],[2,"Mg"],[13,"Al"],[14,"Si"],[15,"P"],[16,"S"],[17,"Cl"],[18,"Ar"]],
 "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ").map(function(s,i){return [i+1,s];}),
 "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ").map(function(s,i){return [i+1,s];}),
 "Cs Ba".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"57-71"]]).concat("Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn".split(" ").map(function(s,i){return [i+4,s];})),
 "Fr Ra".split(" ").map(function(s,i){return [i+1,s];}).concat([[3,"89-103"]]).concat("Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ").map(function(s,i){return [i+4,s];}))
];
var NONM7="H He B C N O F Ne Si P S Cl Ar As Se Br Kr Te I Xe At Rn".split(" ");
var TX0=64,TY0=60,TW=40,TH=33;
function tx7(g){return TX0+(g-1)*TW;}
function ty7(p){return TY0+(p-1)*TH;}
/* 周期表の下地(タイル) */
function tblBase(d0,withNum){
  var o="",g;
  for(g=1;g<=18;g++)o+=tt(tx7(g)+19,TY0-8,g,d0,13,"th");
  for(var p=1;p<=7;p++)o+=tt(TX0-10,ty7(p)+21,p,d0,13,"th","end");
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><rect x="'+x+'" y="'+y+'" width="38" height="31" rx="4" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.2"/></g>';});});
  return o;}
function tblTint(d,pred,col,sel){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c){
    var k=pred(c[0],c[1],pi+1);if(!k)return;
    o+='<rect x="'+tx7(c[0])+'" y="'+ty7(pi+1)+'" width="38" height="31" rx="4" style="fill:'+(typeof k==="string"?k:col)+';stroke:none"/>';});});
  return '<g class="fadein" style="--d:'+d+'s">'+o+'</g>';}
function tblText(d0){
  var o="";
  T7.forEach(function(row,pi){row.forEach(function(c,ci){
    var d=d0+.3+pi*.35+ci*.04,x=tx7(c[0]),y=ty7(pi+1),box=c[1].indexOf("-")>0;
    o+='<g class="fadein" style="--d:'+d.toFixed(2)+'s"><text x="'+(x+19)+'" y="'+(y+(box?14:20))+'" text-anchor="middle" style="font:700 '+(box?9:14)+'px var(--sans);fill:#16262B">'+c[1].replace("-","–")+'</text>'+(box?'<text x="'+(x+19)+'" y="'+(y+26)+'" text-anchor="middle" style="font:700 8px var(--sans);fill:#16262B">'+(pi===5?"ランタノイド":"アクチノイド")+'</text>':'')+'</g>';});});
  return o;}
var C7={typ:"#BFE3D8",tra:"#F6DDA0",met:"#F6D2B8",non:"#C4DDF3",alk:"#F5B9A4",ear:"#F8D9A0",hal:"#BCD9F2",nob:"#D9C9EE"};
var L7=[
{d:6,caps:[[0,"第7回は、周期表と、元素の性質が周期的に変わるようすを学びます。"]],svg:title1("周期律・典型元素と遷移元素・イオン化エネルギー・電気陰性度")},
/* 1 周期律 */
{d:52,caps:[[0,"元素を原子番号の順に並べて、価電子の数を見てみましょう。原子番号1から20まで、価電子の数をグラフにします。"],[14,"価電子の数は、1から7まで増えて、貴ガスで0にもどります。これがくり返されます。"],[28,"このように、元素を原子番号の順に並べると、性質のよく似た元素が、一定の間隔でくり返し現れます。この規則性を、元素の周期律といいます。"],[40,"1869年、ロシアのメンデレーエフは、性質の似た元素が縦にならぶように周期表をつくり、まだ見つかっていない元素の場所を空けておきました。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=292,DY=29,V=[1,0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,0,1,2],i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,56,"価電子の数",.4,14,"mut","start")+tt(500,332,"原子番号",.4,14,"mut","end");
  for(i=0;i<=8;i+=2)o+=tt(X0-8,Y0-i*DY+5,i,.5,13,"mut","end");
  var EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" ");
  var pts="";
  for(i=0;i<20;i++){var x=X0+14+i*DX,y=Y0-V[i]*DY;pts+=(i?" L":"M")+x+" "+y;
    o+=tt(x,Y0+14,EL[i],1+i*.1,10,"mut");
    o+=dotc(x,y,4.5,V[i]===0?"#7A5CB5":(V[i]===1?"#E8793B":"#1F8F78"),2+i*.5,1);}
  o+='<path class="draw" pathLength="1" d="'+pts+'" style="--d:2s;--dur:11s;stroke:var(--accent);stroke-width:2.4;fill:none;opacity:.7"/>';
  o+=G(16,'<rect x="'+(X0+14+1*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+9*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/><rect x="'+(X0+14+17*DX-14)+'" y="'+(Y0-8*DY+6)+'" width="30" height="'+(8*DY-2)+'" rx="6" style="fill:#7A5CB5;opacity:.12"/>');
  o+=tt(300,60,"周期のくり返し",18,16,"hv");
  o+=cardR(530,52,250,236,40)+tt(655,84,"メンデレーエフ(1869年)",40.3,17,"nm")+tt(655,116,"性質の似た元素を縦にそろえる",41,14,"cl")+tt(655,144,"未発見の元素は空欄にする",43,14,"cl")+tt(655,178,"予言: エカケイ素",45,15,"hv")+tt(655,204,"→ のちに発見された",47,14,"cl")+tt(655,232,"ゲルマニウム Ge(原子番号32)",48.5,15,"hv")+tt(655,264,"予言どおりの性質だった",50,14,"cl");
  return o;}},
/* 2 周期表のつくり */
{d:56,caps:[[0,"元素を原子番号の順に並べて、性質の似た元素が縦にそろうようにしたものが、周期表です。いま、118種類の元素が知られています。"],[14,"横の行を周期といいます。周期は、第1周期から第7周期まであります。同じ周期の元素は、電子殻の数が同じです。"],[28,"縦の列を族といいます。族は、1族から18族まであります。同じ族の元素は、価電子の数が同じで、性質がよく似ています。"],[44,"ランタノイドとアクチノイドは、まとめて下に書くことが多く、ここでは枠で示しています。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1")+tblText(.3);
  /* 周期の強調 */
  o+=G(15,'<rect x="'+(TX0-2)+'" y="'+(ty7(3)-2)+'" width="'+(18*TW+2)+'" height="'+(TH)+'" rx="6" style="fill:none;stroke:var(--flame);stroke-width:3"/>')+'<g class="out" style="--d:27s"></g>';
  /* 族の強調 */
  o+=G(29,'<rect x="'+(tx7(17)-2)+'" y="'+(TY0-2)+'" width="'+(TW)+'" height="'+(7*TH+2)+'" rx="6" style="fill:none;stroke:var(--accent);stroke-width:3"/>');
  o+=G(30,tt(tx7(17)+19,TY0+7*TH+22,"17族",30,15,"hv"));
  o+=G(44,'<rect x="'+tx7(3)+'" y="'+ty7(6)+'" width="38" height="64" rx="4" style="fill:none;stroke:var(--flame);stroke-width:2.5;stroke-dasharray:5 3"/>');
  o+=tg("元素",50)+tt(400,326,"同じ周期 = 電子殻の数が同じ / 同じ族 = 価電子の数が同じ",52,18,"hv");
  return o;}},
/* 3 典型・遷移 / 金属・非金属 */
{d:60,caps:[[0,"周期表の元素は、いくつかに分けられます。1族、2族と、13族から18族の元素を、典型元素といいます。"],[14,"3族から12族の元素を、遷移元素といいます。遷移元素は、すべて金属元素です。"],[28,"もう一つの分け方です。周期表の左下に多いのが金属元素で、右上に多いのが非金属元素です。"],[42,"金属元素の単体は、金属光沢があり、電気をよく通します。金属元素は、電子を放出して陽イオンになりやすい元素です。"],[52,"非金属元素は、電子を受け取って陰イオンになりやすい元素です。ただし、貴ガスは、陰イオンにも陽イオンにもなりにくい元素です。"]],
 svg:function(){
  var typ=function(g,s,p){return g<=2||g>=13;};
  var o=tblBase(.3)+tblTint(2,function(g,s,p){return s.indexOf("-")>0?C7.tra:(typ(g)?C7.typ:C7.tra);}); 
  o+=tblTint(28,function(g,s,p){return NONM7.indexOf(s)>=0?C7.non:C7.met;});
  o+=tblText(.3);
  o+=ko(28,G(2,'<g><rect x="'+tx7(1)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.typ+'"/></g>')+tt(tx7(1)+20,308,"典型元素",2.2,14,"hv","start")+G(2.4,'<rect x="'+(tx7(5))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.tra+'"/>')+tt(tx7(5)+20,308,"遷移元素(3〜12族)",2.6,14,"hv","start"));
  o+='<g class="out" style="--d:28s">'+'</g>';
  o+=G(28,'<rect x="'+tx7(11)+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.met+'"/>')+tt(tx7(11)+20,308,"金属元素",28.2,14,"hv","start");
  o+=G(28.4,'<rect x="'+(tx7(15))+'" y="296" width="14" height="14" rx="3" style="fill:'+C7.non+'"/>')+tt(tx7(15)+20,308,"非金属元素",28.6,14,"hv","start");
  o+=G(.5,'<rect x="0" y="0" width="0" height="0"/>');
  return o;}},
/* 4 同族元素 */
{d:60,caps:[[0,"同じ族の元素は、価電子の数が同じなので、性質がよく似ています。そのため、いくつかの族には、特別な名前がついています。"],[12,"水素を除く1族の元素を、アルカリ金属といいます。価電子は1個で、1価の陽イオンになりやすい元素です。"],[24,"2族の元素を、アルカリ土類金属といいます。価電子は2個で、2価の陽イオンになりやすい元素です。ただし、ベリリウムとマグネシウムは、アルカリ土類金属に入れないこともあります。"],[38,"17族の元素を、ハロゲンといいます。価電子は7個で、1価の陰イオンになりやすい元素です。"],[48,"18族の元素を、貴ガスといいます。価電子は0で、ほかの原子と結びつきにくい、安定な元素です。"]],
 svg:function(){
  var o=tblBase(.3)+tblTint(.3,function(g,s){return "#EEF3F1";},"#EEF3F1");
  o+=tblTint(12,function(g,s){return (g===1&&s!=="H")?C7.alk:0;});
  o+=tblTint(24,function(g,s){return g===2?C7.ear:0;});
  o+=tblTint(38,function(g,s){return g===17?C7.hal:0;});
  o+=tblTint(48,function(g,s){return g===18?C7.nob:0;});
  o+=tblText(.3);
  var K=[[12,"アルカリ金属","価電子1 → 1価の陽イオン"],[24,"アルカリ土類金属","価電子2 → 2価の陽イオン"],[38,"ハロゲン","価電子7 → 1価の陰イオン"],[48,"貴ガス","価電子0 → 安定"]];
  K.forEach(function(k,i){var x=60+i*178;o+=G(k[0],'<rect x="'+x+'" y="294" width="170" height="40" rx="8" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.4"/>')+tt(x+85,311,k[1],k[0]+.2,15,"nm")+tt(x+85,328,k[2],k[0]+.4,12,"cl");});
  return o;}},
/* 5 原子半径(図で理解) */
{d:58,caps:[[0,"原子の大きさは、原子半径で表します。"],[10,"第2周期を、左から右へ並べます。電子殻の数は同じなのに、原子核の+は、3から9へ増えていきます。"],[21,"核の+が増えるほど、電子が強く引きつけられて、原子は小さくなります。"],[31,"同じ族では、下へいくほど電子殻が増えるので、原子は大きくなります。"]],
 svg:function(){
  var o="",SOFT="#F6E3B4";
  /* A: 原子半径とは */
  var A=G(.4,'<circle cx="400" cy="165" r="104" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.4"/><circle cx="400" cy="165" r="8" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.4"/>')+line1(408,165,504,165,1.6,"var(--flame)",4)+G(1.6,'<path d="M504 165 L490 157 L490 173Z" style="fill:var(--flame)"/>')+tt(456,150,"原子半径",2,22,"hv");
  A+=orbE(400,165,70,1.2,5,.4,7);
  o+=ko(9.6,A);
  /* B: 第2周期 */
  var B=[["Li",152,3],["Be",112,4],["B",85,5],["C",77,6],["N",75,7],["O",73,8],["F",72,9]],k=.33,cy=140,i;
  var Bo="";
  B.forEach(function(b,i){var cx=70+i*110,rf=b[1]*k,te=10.2+i*.35;
    var arr="";[0,90,180,270].forEach(function(a){arr+='<g transform="rotate('+a+')"><line x1="'+(rf*.86)+'" y1="0" x2="'+(rf*.42)+'" y2="0" style="stroke:var(--flame);stroke-width:'+(1.2+(b[2]-3)*.55).toFixed(2)+';stroke-linecap:round"/><path d="M'+(rf*.34)+' 0 L'+(rf*.5)+' -5 L'+(rf*.5)+' 5Z" style="fill:var(--flame)"/></g>';});
    Bo+=G(te,'<g transform="translate('+cx+' '+cy+')"><g class="sz" style="--d:21s;--dur:4s;--s0:'+(50/rf).toFixed(3)+';--s1:1"><circle r="'+rf.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke"/></g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
       +G(21.4,'<g transform="translate('+cx+' '+cy+')">'+arr+'</g>')
       +tt(cx,244,b[0],te+.2,22,"nm")+tt(cx,270,"+"+b[2],te+.3,20,"hv")+tt(cx,296,b[1]+" pm",24.5+i*.15,13,"mut");
  });
  Bo+=G(10.4,'<path d="M60 316 L740 316" style="stroke:var(--muted);stroke-width:1.2"/>')+tt(60,332,"原子核の+",10.4,12,"mut","start")+G(25,'<path d="M300 322 L560 322" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M572 322 L554 313 L554 331Z" style="fill:var(--flame)"/>')+tt(430,340,"小さくなる",25.4,13,"hv");
  o+=ko(30.6,Bo);
  /* C: 同じ族 */
  var C=[["Li",152,2,"第2周期"],["Na",186,3,"第3周期"],["K",227,4,"第4周期"]],k2=.4,cy2=160;
  C.forEach(function(c,i){var cx=170+i*230,R=c.length&&c[1]*k2,te=31.6+i*5.6,n=c[2],rg="";
    for(var j=1;j<=n;j++){var rr=R*j/n;
      rg+=(j===n?'<circle r="'+rr.toFixed(1)+'" style="fill:'+SOFT+';stroke:var(--ink);stroke-width:2.2"/>':'<circle r="'+rr.toFixed(1)+'" class="shell"/>');}
    o+=G(te,'<g transform="translate('+cx+' '+cy2+')"><g class="sz" style="--d:'+te+'s;--dur:1.4s;--s0:.55;--s1:1">'+rg+'</g><circle r="7" style="fill:var(--flame);stroke:var(--ink);stroke-width:1.2"/></g>')
      +orbE(cx,cy2,R*(n-1)/n,te+1,3+i,i,6.5)
      +tt(cx,cy2+R+34,c[0],te+.4,24,"nm")+tt(cx,cy2+R+58,c[3]+"・電子殻 "+n+"つ",te+.6,14,"mut")+tt(cx,cy2+R+78,c[1]+" pm",te+1,13,"mut");});
  o+=G(48,'<path d="M170 332 L610 332" style="stroke:var(--flame);stroke-width:3.5;stroke-linecap:round"/><path d="M624 332 L606 323 L606 341Z" style="fill:var(--flame)"/>')+tt(400,326,"1族(アルカリ金属) 下へいくほど 大きくなる",48.4,14,"hv");
  return o;}},
/* 6 イオン化エネルギー */
{d:62,caps:[[0,"原子から電子を1個とりさって、1価の陽イオンにするのに必要なエネルギーを、第一イオン化エネルギーといいます。たとえば、ナトリウムでは、1モルあたり496キロジュールです。"],[16,"原子番号1から20までのグラフです。貴ガスで最も大きく、アルカリ金属で最も小さくなっています。"],[34,"イオン化エネルギーが小さい原子ほど、電子を放出しやすく、陽イオンになりやすい原子です。"],[46,"同じ周期では、右へいくほど、おおむね大きくなります。同じ族では、下へいくほど小さくなります。"]],
 svg:function(){
  var o="",X0=62,DX=21,Y0=282,V=[1312,2372,520,899,801,1086,1402,1314,1681,2081,496,738,578,786,1012,1000,1251,1520,419,590],EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split(" "),i;
  o+='<g class="fadein" style="--d:.3s"><line x1="'+X0+'" y1="62" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/><line x1="'+X0+'" y1="'+Y0+'" x2="500" y2="'+Y0+'" style="stroke:var(--ink);stroke-width:2.2"/></g>';
  o+=tt(X0+8,56,"第一イオン化エネルギー[kJ/mol]",.4,13,"mut","start");
  [0,1000,2000].forEach(function(v){o+=tt(X0-8,Y0-v*.095+5,v,.5,11,"mut","end");});
  for(i=0;i<20;i++){var x=X0+8+i*DX,h=V[i]*.095,col=(i===0)?"#9AA8A6":([2,10,18].indexOf(i)>=0?"#E8793B":([1,9,17].indexOf(i)>=0?"#7A5CB5":"#3FA88F"));
    o+=lvl('<rect x="'+x+'" y="'+(Y0-h)+'" width="16" height="'+h+'" rx="2" style="fill:'+col+'"/>',16+i*.4,1,0,1)+tt(x+8,Y0+13,EL[i],16+i*.4,10,"mut");}
  o+=G(.8,tt(300,60,"",0,1,"mut"));
  o+=G(34,tt(X0+8+2*DX+8,Y0-520*.095-14,"Li",34,13,"hv")+tt(X0+8+10*DX+8,Y0-496*.095-14,"Na",34.2,13,"hv")+tt(X0+8+18*DX+8,Y0-419*.095-14,"K",34.4,13,"hv"));
  o+=cardR(530,48,250,114,.6)+tt(655,76,"Na → Na⁺ + e⁻",.8,22,"hv")+tt(655,104,"496 kJ/mol が必要",2,15,"cl")+tt(655,132,"小さいほど陽イオンになりやすい",36,13,"nm");
  o+=cardR(530,176,250,112,46)+tt(655,204,"周期表での傾向",46.2,16,"nm")+tt(655,232,"右へいくほど 大きい",46.6,16,"hv")+tt(655,258,"下へいくほど 小さい",48.5,16,"hv");
  return o;}},
/* 7 電子親和力・電気陰性度 */
{d:66,caps:[[0,"原子が電子を1個受け取って、1価の陰イオンになるときに放出されるエネルギーを、電子親和力といいます。大きいほど、陰イオンになりやすい原子です。"],[16,"ハロゲンは、電子親和力が大きく、塩素では1モルあたり349キロジュールです。陰イオンになりやすい元素です。"],[30,"もう一つ、電気陰性度があります。原子が、結びついた相手の電子を引きつける強さを表す値です。"],[42,"電気陰性度は、周期表の右上ほど大きく、フッ素が最大の4.0です。逆に、左下ほど小さくなります。"],[56,"電気陰性度は、このあと学ぶ共有結合や、分子の極性を考えるときに、使います。"]],
 svg:function(){
  var o=cardR(24,48,350,236,.3)+tt(199,80,"電子親和力",.5,20,"ttl");
  o+=G(2,'<circle cx="96" cy="170" r="30" style="fill:#F6E3B4;stroke:var(--ink);stroke-width:2"/><text x="96" y="176" text-anchor="middle" style="font:700 18px var(--sans);fill:#16262B">Cl</text>');
  o+=mvd(28,170,44,0,2,4,5,"#E8793B")+tt(60,214,"e⁻",4,14,"hv");
  o+=arr1(140,170,196,6)+G(7,'<circle cx="264" cy="170" r="34" style="fill:#BCD9F2;stroke:var(--ink);stroke-width:2"/><text x="264" y="176" text-anchor="middle" style="font:700 17px var(--sans);fill:#16262B">Cl⁻</text>');
  o+=tt(199,232,"Cl + e⁻ → Cl⁻ + 349 kJ/mol",8,16,"hv")+tt(199,262,"エネルギーを放出する",10,14,"cl");
  o+=tt(570,50,"電気陰性度(周期2・3)",30.2,17,"nm");
  var R=[[["H",2.2,1]],[["Li",1.0,1],["Be",1.6,2],["B",2.0,13],["C",2.6,14],["N",3.0,15],["O",3.4,16],["F",4.0,17]],[["Na",.9,1],["Mg",1.3,2],["Al",1.6,13],["Si",1.9,14],["P",2.2,15],["S",2.6,16],["Cl",3.2,17]]];
  var colx={1:0,2:1,13:2,14:3,15:4,16:5,17:6};
  R.forEach(function(row,ri){row.forEach(function(c,ci){var x=410+colx[c[2]]*52,y=62+ri*66,a=Math.min(.92,c[1]/4.0*.9),d=31+ci*.3+ri*1.4;
    o+=G(d,'<rect x="'+x+'" y="'+y+'" width="48" height="58" rx="6" style="fill:#E8793B;fill-opacity:'+a.toFixed(2)+';stroke:var(--line,#c9d3d0);stroke-width:1.2"/><text x="'+(x+24)+'" y="'+(y+24)+'" text-anchor="middle" style="font:700 16px var(--sans);fill:#16262B">'+c[0]+'</text><text x="'+(x+24)+'" y="'+(y+46)+'" text-anchor="middle" style="font:600 15px var(--sans);fill:#16262B">'+c[1].toFixed(1)+'</text>');});});
  o+=G(42,'<path d="M420 262 L760 262 M752 255 L763 262 L752 269" style="stroke:var(--flame);stroke-width:2.5;fill:none"/><path d="M780 240 L780 80 M773 90 L780 79 L787 90" style="stroke:var(--flame);stroke-width:2.5;fill:none"/>')+tt(590,282,"右ほど大きい",42.4,15,"hv")+tt(770,76,"上ほど大きい",42.6,14,"hv","end");
  o+=G(46,'<rect x="'+(410+6*52-3)+'" y="'+(62+66-3)+'" width="54" height="64" rx="8" style="fill:none;stroke:var(--accent);stroke-width:3.2"/>')+tt(746,120,"最大",46.4,13,"hv");
  o+=cardR(30,296,740,38,56)+tt(400,322,"電気陰性度 小(左下) ←→ 大(右上)。貴ガスは、ふつう値を考えない",56.4,16,"hv");
  return o;}},
/* 8 問題 */
{d:56,caps:[[0,"確認問題です。第1問。第3周期のナトリウムからアルゴンのうち、貴ガスをのぞいて、原子半径が最も大きい元素はどれでしょう。"],[14,"答えは、ナトリウムです。同じ周期では、左ほど原子半径が大きくなります。"],[18,"第2問。第2周期で、第一イオン化エネルギーが最も小さい元素はどれでしょう。"],[28,"答えは、リチウムです。アルカリ金属で、陽イオンになりやすい元素です。"],[32,"第3問。電気陰性度が最も大きい元素はどれでしょう。"],[40,"答えは、フッ素で、値は4.0です。"],[44,"第4問。ハロゲンの価電子の数と、できやすい陰イオンの価数は、それぞれいくつでしょう。"],[52,"価電子は7個で、1価の陰イオンになりやすい元素です。"]],
 svg:function(){
  var Q=[["第1問","第3周期(貴ガスを除く)で、原子半径が最大の元素は?","Na",0],["第2問","第2周期で、第一イオン化エネルギーが最小の元素は?","Li",18],["第3問","電気陰性度が最大の元素は?","F(4.0)",32],["第4問","ハロゲンの価電子の数と、できやすい陰イオンの価数は?","7個・1価",44]],o="";
  Q.forEach(function(q,i){var x=24+(i%2)*382,y=50+Math.floor(i/2)*138,d=q[3]+.3;
    o+=cardR(x,y,368,126,d)+tt(x+16,y+30,q[0],d+.2,18,"nm","start")+tt(x+184,y+66,q[1].length>20?q[1]:q[1],d+.5,14,"cl");
    o+=G(q[3]+(i===0?14:(i===1?28:(i===2?40:52))),'<rect x="'+(x+84)+'" y="'+(y+80)+'" width="200" height="34" rx="17" style="fill:var(--accent);opacity:.14"/><text x="'+(x+184)+'" y="'+(y+104)+'" text-anchor="middle" class="hv" style="font-size:19px">答え:'+q[2]+'</text>');});
  return o;}},
/* 9 まとめ */
{d:30,caps:[[0,"第7回のまとめです。周期表の見方と、元素の性質の周期的な変化を、整理しておきましょう。"]],
 svg:function(){
  var rows=[["周期表","横=周期(電子殻の数) 縦=族(価電子の数)"],["元素の分類","典型・遷移 / 金属・非金属"],["同族の名称","アルカリ金属・アルカリ土類・ハロゲン・貴ガス"],["周期的な変化","原子半径・イオン化エネルギー・電気陰性度"]],o="";
  rows.forEach(function(r,i){var y=34+i*70;o+=cardR(40,y,720,58,.3+i*2)+tt(70,y+38,r[0],.5+i*2,22,"nm","start")+tt(280,y+38,r[1],.8+i*2,19,"cl","start");});
  return o;}}
];
addHd2(L7,1,[[0,14,"周期律"],[14,28,"価電子のくり返し"],[28,40,"周期律"],[40,52,"メンデレーエフ"]]);
addHd2(L7,2,[[0,14,"周期表"],[14,28,"周期"],[28,44,"族"],[44,56,"f-ブロック"]]);
addHd2(L7,3,[[0,14,"典型元素"],[14,28,"遷移元素"],[28,42,"金属・非金属"],[42,52,"金属元素"],[52,60,"非金属元素"]]);
addHd2(L7,4,[[0,12,"同族元素"],[12,24,"アルカリ金属"],[24,38,"アルカリ土類"],[38,48,"ハロゲン"],[48,60,"貴ガス"]]);
addHd2(L7,5,[[0,10,"原子半径"],[10,31,"同じ周期"],[31,58,"同じ族"]]);
addHd2(L7,6,[[0,16,"イオン化エネルギー"],[16,34,"グラフ"],[34,46,"陽イオン"],[46,62,"周期的変化"]]);
addHd2(L7,7,[[0,30,"電子親和力"],[30,66,"電気陰性度"]]);
addHd2(L7,8,[[0,56,"確認問題"]]);
addHd2(L7,9,[[0,30,"まとめ"]]);
KW_K[1]=[
 ["原子",1,"物質をつくる基本の粒。"],
 ["分子",1,"原子がいくつか結びついてできた粒。例:水分子 H₂O。"],
 ["元素",2,"物質を構成する基本的な成分。約120種類。元素記号で表す。"],
 ["元素記号",2,"元素をラテン語名などの頭文字(+小文字)で表した記号。H、C、Naなど。"],
 ["単体",3,"1種類の元素だけからなる物質。H₂、O₂、Na、Fe など。"],
 ["化合物",3,"2種類以上の元素からなる物質。H₂O、CO₂、NaCl など。"],
 ["純物質",4,"1種類の物質だけからなるもの(単体か化合物)。一定の融点・沸点・密度を示す。"],
 ["融点・沸点・密度",4,"固体が液体になる温度が融点、液体が沸騰して気体になる温度が沸点、体積あたりの質量が密度。"],
 ["電離",6,"物質が水に溶けて、イオンに分かれること。例:NaCl → Na⁺ + Cl⁻"],
 ["イオン",6,"電気を帯びた粒。+ の電気を帯びたものが陽イオン(Na⁺)、- のものが陰イオン(Cl⁻)。くわしくは第5回で学ぶ。"],
 ["混合物",5,"2種類以上の物質が混じり合ったもの。混ざる割合により融点・沸点が変わる。"],
 ["溶媒・溶質・溶液・水溶液",6,"溶かす液体が溶媒、溶ける物質が溶質、全体が溶液。溶媒が水なら水溶液。"],
 ["同素体",8,"同じ元素からなる単体で性質の異なるもの。SCOP(S・C・O・P)。"],
 ["元素と単体の区別",9,"性質を表すなら単体、成分を表すなら元素。"],
 ["均一混合物・不均一混合物",11,"成分が均一に混じるのが均一混合物(空気・海水)、偏るのが不均一混合物(岩石・牛乳)。"]
];
KW_K[2]=[
 ["分離・精製",1,"混合物から目的の物質を取り出す操作が分離。さらに純粋にする操作が精製。"],
 ["ろ過",2,"液体に溶けない固体を、ろ紙で分ける。残渣=ろ紙に残るもの、ろ液=通り抜けた液。"],
 ["ろ過の装置",3,"ガラス棒に伝わらせて注ぐ、ろうとの先を内壁につける。"],
 ["蒸留",4,"沸点の差を利用し、気体にして冷やして集める。装置の5ポイント。"],
 ["突沸",4,"沸点をこえても沸騰しない状態から急に激しく沸騰すること。沸騰石で防ぐ。"],
 ["リービッヒ冷却器",4,"蒸気を冷やして液体にもどす器具。冷却水は下から上へ。"],
 ["冷却水の向き",5,"冷却水は下から入れて上から出す。ジャケットが満たされ、蒸気と反対向きに流れて、よく冷える。"],
 ["昇華法",6,"固体が直接気体になる昇華を利用。ヨウ素・ドライアイス・ナフタレン。"],
 ["再結晶・溶解度",7,"溶解度=水100gに溶ける最大質量(g)。温度による溶解度の差を利用して結晶を取り出す。"],
 ["抽出・分液ろうと",8,"溶媒への溶けやすさの差を利用。ヨウ素はヘキサンに溶けやすい。ヘキサンは上層。"],
 ["クロマトグラフィー・吸着",9,"吸着のされやすさの差を利用。原点は水面より上。"],
 ["分離法の選択問題",11,"沈殿→ろ過、溶解度差→再結晶、沸点差→蒸留。"],
];

KW_K["補2"]=[
 ["分留",1,"沸点の異なる2種類以上の液体を、温度を変えて順に蒸留して分ける。"],
 ["吸引ろ過",2,"アスピレーターで吸引瓶の空気を吸い出し、ろ過を速める方法。終わりは、先にゴム管をはずしてから水を止める。"],
 ["ひだ折りろ紙",3,"ろ紙をひだ状に折り、表面積を大きくしてろ過時間を短縮するもの。"],
 ["保温漏斗",4,"熱水を入れて漏斗を温めたまま行う、熱時ろ過用の漏斗。"],
 ["水浴・油浴",4,"一定温度で加熱・保温する方法。100℃以下は水、100℃以上は油を使う。"],
 ["栓の溝と空気孔",5,"分液漏斗の栓の溝と首の空気孔。合わせると空気が出入りし、ずらすと密閉される。"],
 ["沸騰石",6,"突沸を防ぐ。加熱を始めたあとに入れてはいけない。"],
 ["突沸",-1,""],
 ["Rf値",7,"薄層クロマトグラフィーで、試料の移動距離÷溶媒の移動距離。条件が同じなら物質ごとに一定。"]
];
KW_K[3]=[
 ["成分元素",1,"物質を構成している元素。炎色反応や沈殿反応などで確認する。"],
 ["炎色反応",2,"物質を炎に入れたとき、成分元素に特有の色がつく現象。"],
 ["炎色反応の色",3,"Li赤・Na黄・K赤紫・Cu青緑・Ca橙赤・Sr紅・Ba黄緑。"],
 ["沈殿",4,"溶液中の反応で生じた、溶媒に溶けにくい固体。Cl⁻+Ag⁺→AgCl(白)。"],
 ["石灰水",5,"水酸化カルシウムの飽和水溶液。CO₂を通すと白濁(CaCO₃)。"],
 ["硫酸銅(Ⅱ)無水塩",5,"白色。水にふれると青色の五水和物になる。H₂Oの検出に使う。"],
 ["試験管の口の向き",6,"加熱するときは水平よりも下。生じた水が底に流れて割れるのを防ぐ。"],
 ["溶媒・溶質・溶液・水溶液",-1,""]
];
KW_K["補3"]=[
 ["炎色反応のしくみ",1,"熱せられた原子が高いエネルギーの状態になり、もとにもどるときに光を出す。光の色は元素ごとに違う。"],
 ["そのほかの炎色反応の元素",2,"Rb赤紫・Cs青紫・In藍・Tl緑。Mg・Alは炎色反応を示さない。"]
];
KW_K[4]=[
 ["三態",1,"固体・液体・気体の3つの状態。"],
 ["状態変化・物理変化",1,"三態の間の変化。物質の種類は変わらない(物理変化)。"],
 ["融解・凝固・蒸発・凝縮",2,"固→液が融解、液→固が凝固。液→気が蒸発、気→液が凝縮。"],
 ["昇華・凝華",2,"固体→気体が昇華、気体→固体が凝華。ヨウ素・ナフタレン・ドライアイス。"],
 ["融点・凝固点・沸点",2,"融解が起こる温度が融点(凝固点と同じ)。沸騰が起こる温度が沸点。"],
 ["熱運動",3,"粒子の振動や直進などの運動。気体で最も激しく、高温ほど激しい。"],
 ["拡散",3,"粒子が熱運動によって空間に広がる現象。"],
 ["絶対温度",4,"熱運動の大きさを表す尺度。T[K]=t[℃]+273。0 K が絶対零度。"],
 ["加熱曲線・融解熱・蒸発熱",5,"状態変化の最中は温度が一定。加えた熱は状態変化に使われる。"]
];
KW_K[5]=[
 ["原子",-1,""],
 ["元素",-1,""],
 ["原子核",1,"原子の中心にあり、陽子と中性子でできている。"],
 ["陽子・中性子・電子",1,"陽子は+、電子は−の電気をもつ。中性子は電気をもたない。"],
 ["原子番号",3,"陽子の数。電子の数にも等しい。"],
 ["質量数",3,"陽子の数と中性子の数の和。"],
 ["同位体",4,"原子番号が同じで質量数が異なる原子(中性子の数が異なる)。"],
 ["放射性同位体",4,"放射線を出して別の原子に変わる同位体。くわしくは補5。"],
 ["イオン",5,"電子を失ったり受け取ったりして電気を帯びた原子。"],
 ["陽イオン・陰イオン",5,"電子を失う→陽イオン(+)、受け取る→陰イオン(−)。"]
];
KW_K["補5"]=[
 ["放射性同位体",1,"原子核が不安定で、放射線を出して別の原子に変わる同位体。例:炭素14。"],
 ["放射線・放射能",1,"α線・β線・γ線など。放射線を出す性質を放射能という。"],
 ["半減期",2,"放射性同位体の原子の数が、半分になるまでの時間。n回後の残りは(1/2)ⁿ。"],
 ["年代測定(炭素14)",5,"遺跡の木片などに残る炭素14の割合から、枯れてからの年代を求める。"]
];
KW_K[6]=[
 ["原子番号",-1,""],
 ["陽イオン・陰イオン",-1,""],
 ["電子殻",1,"原子核のまわりの電子の層。内側からK・L・M・N殻。"],
 ["電子殻の収容数",1,"n番目の殻には最大 2n² 個(K2・L8・M18・N32)。"],
 ["電子配置",2,"電子殻ごとの電子の数を並べたもの。内側の殻から入る。"],
 ["最外殻電子",2,"いちばん外側の電子殻にある電子。"],
 ["価電子",2,"最外殻電子のうち、イオンや結合に関わる電子(貴ガスは0)。"],
 ["周期・族",3,"周期表の横の行が周期、縦の列が族。"],
 ["貴ガス",4,"18族の元素。電子配置が安定で価電子は0。"]
];
KW_K[7]=[
 ["周期・族",-1,""],
 ["価電子",-1,""],
 ["貴ガス",-1,""],
 ["周期律",1,"元素を原子番号の順に並べると、性質の似た元素が一定の間隔でくり返し現れる規則性。"],
 ["メンデレーエフ",1,"1869年に周期表をつくり、未発見の元素(エカケイ素=ゲルマニウム)を予言したロシアの化学者。"],
 ["周期表",2,"元素を原子番号順に、性質の似たものが縦にそろうよう並べた表。現在118種。"],
 ["典型元素",3,"1・2族と13〜18族の元素。同族で性質が似る。"],
 ["遷移元素",3,"3〜12族の元素。すべて金属で、同周期でも性質が似る。"],
 ["金属元素・非金属元素",3,"周期表の左下に多いのが金属、右上に多いのが非金属。金属は陽イオン、非金属は陰イオンになりやすい。"],
 ["アルカリ金属",4,"水素を除く1族。価電子1で1価の陽イオンになりやすい。"],
 ["アルカリ土類金属",4,"2族。価電子2で2価の陽イオンになりやすい。"],
 ["ハロゲン",4,"17族。価電子7で1価の陰イオンになりやすい。"],
 ["原子半径",5,"原子の大きさ。同周期で右ほど小さく、同族で下ほど大きい。"],
 ["イオン化エネルギー",6,"原子から電子1個をとって1価の陽イオンにするのに必要なエネルギー。小さいほど陽イオンになりやすい。"],
 ["電子親和力",7,"原子が電子1個を受け取って1価の陰イオンになるとき放出するエネルギー。大きいほど陰イオンになりやすい。"],
 ["電気陰性度",7,"結びついた相手の電子を引きつける強さの目安。右上ほど大きく、Fが最大(4.0)。"]
];

var CHAPTERS=CH_O,PAGES=[],KWS=KW_O,VIDEOS=VID_O,BK=null;
var BOOKS=[
 {id:"kiso",name:"化学基礎",ch:CH_K,kw:KW_K,vid:{1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,5:L5,"補5":L5S,6:L6,7:L7},lead:"動く図で、原子の構造から酸化還元まで。章を開くと、各回の動画が順に再生されます。"},
 {id:"riron",name:"理論化学",soon:1},
 {id:"muki",name:"無機化学",soon:1},
 {id:"yuki",name:"有機化学",ch:CH_O,kw:KW_O,vid:VID_O,lead:"動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。"}
];

var PG=[];CH_K.forEach(function(c,ci){c.pages.forEach(function(p){PG.push({i:PG.length,ch:ci,tag:p[0],title:p[1]})})});var out=[];var V=BOOKS[0].vid;Object.keys(V).forEach(function(k){V[k].forEach(function(sc,n){var o={k:k,n:n,d:sc.d,caps:sc.caps};try{o.svg=sc.svg(PG[k-1],'general')}catch(e){o.err=String(e)}out.push(o)})});require('fs').writeFileSync('sc3.json',JSON.stringify(out));
# 第9回 電子式: 「酸素で見ると8個ですよね」と原子ごとに順に輪で示す(何度でも実行可)
R='/home/claude/chem-visual-lecture/'
EFR='''/* 原子ごとに、まわりの電子(共有電子対は両方の原子に数える)を輪で囲み、個数を示す。sel: "c"=中心の原子, "h"=水素, "all"=すべて */
function efr(kind,cx,cy,s,t0,t1,sel){var M=EFM[kind],o="",COL="#D6336C",mx=0,my=0;
  function dist(a,b){return Math.sqrt((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1]));}
  var rings=M.a.map(function(at){var pts=[[at[0],at[1]]],n=0;
    M.sh.forEach(function(q){var ds=M.a.map(function(b,i){return [dist(q,b),i];}).sort(function(x,y){return x[0]-y[0];});
      if(M.a[ds[0][1]]===at||M.a[ds[1][1]]===at){pts.push([q[0],q[1]]);n+=2;}});
    M.lp.forEach(function(q){var ds=M.a.map(function(b){return dist(q,b);});
      if(M.a[ds.indexOf(Math.min.apply(null,ds))]===at){pts.push([q[0],q[1]]);n+=2;}});
    var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});
    return {at:at,n:n,x0:x0-13,x1:x1+13,y0:y0-14,y1:y1+14};});
  M.a.forEach(function(a){mx+=a[0];my+=a[1];});mx/=M.a.length;my/=M.a.length;
  rings.forEach(function(r,k){var h=r.at[2]==="H",ax=r.at[0]-mx,ay=r.at[1]-my,lx,ly,an="middle";
    if(sel==="h"&&!h)return;if(sel==="c"&&(h||k!==rings.indexOf(rings.filter(function(q){return q.at[2]!=="H";})[0])))return;
    if(h){if(Math.abs(ax)>=Math.abs(ay)&&ax<0){lx=r.x0-3;ly=(r.y0+r.y1)/2+5;an="end";}else{lx=r.x1+3;ly=(r.y0+r.y1)/2+5;an="start";}}
    else{lx=r.x0-2;ly=r.y0-4;an="end";}
    var g='<rect x="'+(cx+r.x0*s).toFixed(1)+'" y="'+(cy+r.y0*s).toFixed(1)+'" width="'+((r.x1-r.x0)*s).toFixed(1)+'" height="'+((r.y1-r.y0)*s).toFixed(1)+'" rx="'+(16*s).toFixed(1)+'" style="fill:none;stroke:'+COL+';stroke-width:2.4;stroke-dasharray:2 5;stroke-linecap:round"/>'+
      '<text x="'+(cx+lx*s).toFixed(1)+'" y="'+(cy+ly*s).toFixed(1)+'" text-anchor="'+an+'" style="font:700 17px var(--sans);fill:'+COL+'">'+r.n+'個</text>';
    o+=G(t0,g);});
  return t1?ko(t1,o):o;}
'''
P=[
('o+=tt(X[0],300,"共有 2組 ・ 非共有 2組",B[0]+16,15,"cl")+efc("H2O",X[0],Ya,1,B[0]+16.5,328);','o+=tt(X[0],300,"共有 2組 ・ 非共有 2組",B[0]+16,15,"cl")+efr("H2O",X[0],Ya,1,16.5,19.5,"c")+efr("H2O",X[0],Ya,1,20,0,"h");'),
('o+=tt(X[1],314,"共有 3組 ・ 非共有 1組",B[1]+14,15,"cl")+efc("NH3",X[1],Ya,1,B[1]+14.5,333);','o+=tt(X[1],314,"共有 3組 ・ 非共有 1組",B[1]+14,15,"cl")+efr("NH3",X[1],Ya,1,B[1]+14.5,B[1]+18,"c")+efr("NH3",X[1],Ya,1,B[1]+18.5,0,"h");'),
('o+=tt(X[2],314,"共有 4組 ・ 非共有 0組",B[2]+9,15,"cl")+efc("CH4",X[2],Ya,1,B[2]+9.5,333);','o+=tt(X[2],314,"共有 4組 ・ 非共有 0組",B[2]+9,15,"cl")+efr("CH4",X[2],Ya,1,B[2]+9.5,B[2]+13,"c")+efr("CH4",X[2],Ya,1,B[2]+13.5,0,"h");'),
('+efc("CO2",225,Ya,1.15,17.5,322);','+efr("CO2",225,Ya,1.15,17.5,22,"c")+efr("CO2",225,Ya,1.15,22.5,0,"all").replace("","");'),
('+efc("N2",600,Ya,1.3,44.5,322);','+efr("N2",600,Ya,1.3,43.5,0,"all");'),
('var B=[0,22,43]','var B=[0,28,49]'),
('{d:64,caps:[[0,"水 H₂O です。','{d:70,caps:[[0,"水 H₂O です。'),
('[15,"酸素原子のまわりは電子8個、水素原子のまわりは電子2個になり、どちらも安定です。残った、対になっている電子は非共有電子対です。"],[22,"アンモニア NH₃ では窒素原子の不対電子が3個。水素3個と共有電子対を3組つくります。非共有電子対は1組です。"],[36,"窒素原子のまわりは電子8個、水素原子のまわりは電子2個です。"],[43,"メタン CH₄ では炭素原子の不対電子が4個。水素4個と共有電子対を4組つくります。非共有電子対はありません。"],[52,"炭素原子のまわりは電子8個、水素原子のまわりは電子2個です。"],[55,"どの原子も貴ガスと同じ',
 '[15,"できた水の電子式を、原子ごとに見てみましょう。酸素原子で見ると、まわりの電子は8個ですよね。"],[19.5,"水素原子で見ると、まわりの電子は2個です。どちらも安定です。"],[23,"残った、対になっている電子は非共有電子対です。"],[28,"アンモニア NH₃ では窒素原子の不対電子が3個。水素3個と共有電子対を3組つくります。非共有電子対は1組です。"],[42,"窒素原子で見ると、まわりの電子は8個ですよね。"],[46,"水素原子で見ると、まわりの電子は2個です。"],[49,"メタン CH₄ では炭素原子の不対電子が4個。水素4個と共有電子対を4組つくります。非共有電子対はありません。"],[58,"炭素原子で見ると、まわりの電子は8個ですよね。"],[62,"水素原子で見ると、まわりの電子は2個です。"],[65,"どの原子も貴ガスと同じ'),
('[18,"酸素原子も炭素原子も、まわりの電子は8個になり、安定です。"],','[17,"炭素原子で見ると、まわりの電子は8個ですよね。"],[21.5,"酸素原子で見ても、8個です。どちらも安定です。"],'),
('[42,"どちらの窒素原子もまわりに電子が8個あり、安定な電子配置です。"]','[42,"窒素原子で見ると、まわりの電子は8個ですよね。どちらの原子も安定な電子配置です。"]'),
]
for f in ['/home/claude/chem-all.html',R+'web/content/kiso.js']:
    s=open(f,encoding='utf8').read()
    i=s.index('/* 各原子のまわりの電子の数');j=s.index('var STF={')
    if 'function efr(' not in s:
        s=s[:i]+EFR+s[j:]
    for a,b in P:
        if a in s:s=s.replace(a,b,1)
        elif b in s:pass
        else:print('NOT FOUND',a[:50])
    open(f,'w',encoding='utf8').write(s);print('ok',f.split('/')[-1])

import re,sys
MK9=r'''
/* ===== 第9回: 席(四角の破線の箱)と、お互いの空席を埋める共有 ===== */
var SETP={T:[[-4.5,-19],[4.5,-19]],B:[[-4.5,19],[4.5,19]],L:[[-19,-4.5],[-19,4.5]],R:[[19,-4.5],[19,4.5]]};
function seatP(S,i,ex){var p=SETP[S][i];return [p[0]+(S==="R"?ex:(S==="L"?-ex:0)),p[1]];}
function seatAtom(cx,cy,s,sym,sets,els,d,de){
  var ex=sym.length>1?9:0,c=ECOL[sym]||"#444",o=tt(cx,cy+8.5*s,sym,d,24*s,"nm");
  sets.split("").forEach(function(S){[0,1].forEach(function(i){var p=seatP(S,i,ex);
    o+=G(d,'<rect x="'+(cx+(p[0]-4.5)*s).toFixed(1)+'" y="'+(cy+(p[1]-4.5)*s).toFixed(1)+'" width="'+(9*s).toFixed(1)+'" height="'+(9*s).toFixed(1)+'" rx="'+(1.8*s).toFixed(1)+'" style="fill:none;stroke:#9AA8A6;stroke-width:'+Math.max(1.3,s*1.1).toFixed(1)+';stroke-dasharray:3.4 2.6"/>');});});
  els.split(" ").forEach(function(t,k){if(!t)return;var p=seatP(t.charAt(0),+t.charAt(1),ex);
    o+=edot((cx+p[0]*s).toFixed(1),(cy+p[1]*s).toFixed(1),de+k*.1,c,3.3*s);});
  return o;}
function m3dDefs(){return '<defs>'+[["H","#ffffff","#aeb4b8"],["C","#8a9096","#2f3338"],["N","#7fa6f0","#2a4fa8"],["O","#f08a80","#b4291f"],["Cl","#8fe3a0","#1f7a3a"]].map(function(g){return '<radialGradient id="g'+g[0]+'" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="'+g[1]+'"/><stop offset="1" stop-color="'+g[2]+'"/></radialGradient>';}).join("")+'</defs>';}
var T3=1/Math.sqrt(3);
var M9={
 H2O:{c:"O",ce:"T0 T1 B0 B1 L0 R0",lg:[["H","L"],["H","R"]],s:1.8,tx:272,
  nm:"水 H₂O",cn:"酸素原子",ln:"水素原子",cE:"電子が6個で、空いている席が2つ",lE:"電子が1個で、空いている席が1つ",np:2,sh:2,
  lpc:"酸素原子に非共有電子対が2組できました。",
  mdl:{c:["O",0,-.2,0,30],a:[["H",.79,.412,0,19],["H",-.79,.412,0,19]],sc:96},form:"折れ線形"},
 NH3:{c:"N",ce:"T0 T1 L0 R0 B0",lg:[["H","L"],["H","R"],["H","B"]],s:1.6,tx:318,
  nm:"アンモニア NH₃",cn:"窒素原子",ln:"水素原子",cE:"電子が5個で、空いている席が3つ",lE:"電子が1個で、空いている席が1つ",np:1,sh:3,
  lpc:"窒素原子に非共有電子対が1組できました。",
  mdl:{c:["N",0,-.2,0,30],a:[["H",.928,.373,0,19],["H",.928*Math.cos(2.094),.373,.928*Math.sin(2.094),19],["H",.928*Math.cos(4.189),.373,.928*Math.sin(4.189),19]],sc:92},form:"三角錐形"},
 CH4:{c:"C",ce:"T0 B0 L0 R0",lg:[["H","T"],["H","L"],["H","R"],["H","B"]],s:1.6,tx:322,
  nm:"メタン CH₄",cn:"炭素原子",ln:"水素原子",cE:"電子が4個で、空いている席が4つ",lE:"電子が1個で、空いている席が1つ",np:0,sh:4,
  lpc:"メタンには非共有電子対がありません。",
  mdl:{c:["C",0,0,0,28],a:[["H",T3,T3,T3,18],["H",T3,-T3,-T3,18],["H",-T3,T3,-T3,18],["H",-T3,-T3,T3,18]],sc:82},form:"正四面体形"},
 CCl4:{c:"C",ce:"T0 B0 L0 R0",lg:[["Cl","T"],["Cl","L"],["Cl","R"],["Cl","B"]],s:1.45,tx:314,
  nm:"四塩化炭素 CCl₄",cn:"炭素原子",ln:"塩素原子",cE:"電子が4個で、空いている席が4つ",lE:"電子が7個で、空いている席が1つ",np:12,sh:4,
  lpc:"塩素原子1個につき非共有電子対が3組で、全部で12組できました。",
  mdl:{c:["C",0,0,0,20],a:[["Cl",1.5*T3,1.5*T3,1.5*T3,30],["Cl",1.5*T3,-1.5*T3,-1.5*T3,30],["Cl",-1.5*T3,1.5*T3,-1.5*T3,30],["Cl",-1.5*T3,-1.5*T3,1.5*T3,30]],sc:64},form:"正四面体形"}
};
function MK9(k){var M=M9[k],s=M.s,X1=200,X2=600,Yc=170,OP={L:"R",R:"L",T:"B",B:"T"},ex=function(sym){return sym.length>1?9:0;};
  var caps=[
   [0,M.nm+" です。破線の四角は、電子が入る席です。"+M.cn+"は"+M.cE+"。"+M.ln+"は"+M.lE+"。"],
   [10,"原子が近づいて、お互いの空いている席を、相手の電子で埋めます。電子を共有するのです。"],
   [17,"できた共有電子対は"+M.sh+"組です。"],
   [22,"できた電子式を、原子ごとに見てみましょう。"+M.cn+"で見ると、まわりの電子は8個ですよね。"],
   [27,(k==="CCl4"?"塩素原子で見ても、8個です。どれも安定です。":"水素原子で見ると、まわりの電子は2個です。どちらも安定です。")],
   [31.5,"残った、対になっている電子は非共有電子対です。"+M.lpc],
   [37.5,"左の図を、実際の分子模型にしてみます。"+M.form+"で、結合の棒が、共有電子対1組を表す価標です。"]];
  return {d:48,caps:caps,svg:function(){
    var o="",top="",mv=32*s,i;
    top+=seatAtom(X1,Yc,s,M.c,"TBLR",M.ce,.4,.8);
    M.lg.forEach(function(L,j){var sym=L[0],S=L[1],e=ex(sym),dd=(38+e)*s,fx=X1,fy=Yc,mx=0,my=0,sets,els;
      if(S==="L"){fx=X1-dd-mv;mx=mv;}else if(S==="R"){fx=X1+dd+mv;mx=-mv;}else if(S==="T"){fy=Yc-dd-mv;my=mv;}else{fy=Yc+dd+mv;my=-mv;}
      var F=OP[S];
      if(sym==="H"){sets=F;els=F+"1";}else{sets="TBLR";els=F+"1";"TBLR".split("").forEach(function(Q){if(Q!==F)els+=" "+Q+"0 "+Q+"1";});}
      top+='<g class="trv" style="--d:11s;--dur:3.2s;--mx:'+mx.toFixed(1)+'px;--my:'+my.toFixed(1)+'px">'+seatAtom(fx,fy,s,sym,sets,els,.4,.9+j*.15)+'</g>';});
    o+=ko(37.5,top);
    o+=arr1(344,Yc,396,17)+efm(k,X2,Yc,s,{a:17.5,s:18.5,h:19,l:31.5,L:32});
    o+=efr(k,X2,Yc,s,22.5,27,"c")+(k==="CCl4"?efr(k,X2,Yc,s,27.5,31,"1"):efr(k,X2,Yc,s,27.5,31,"h"));
    o+=tt(X2,M.tx,"共有 "+M.sh+"組 ・ 非共有 "+M.np+"組",32,15,"cl");
    /* 分子模型(回転) */
    var m=M.mdl,atoms=[[m.c[0],m.c[1],m.c[2],m.c[3],m.c[4]]].concat(M.mdl.a),bonds=[];for(i=1;i<atoms.length;i++)bonds.push([0,i]);
    M3D=[{cx:X1,cy:Yc,s:m.sc,atoms:atoms,bonds:bonds}];
    o+=m3dDefs()+'<g class="fadein" style="--d:37.5s"><g id="m3d"></g></g>'+G(38.5,'<rect x="'+(X1-70)+'" y="296" width="140" height="30" rx="15" style="fill:var(--accent);opacity:.16"/>')+tt(X1,317,"棒 = 価標",38.8,16,"hv");
    return o;}};}
'''
EFM_ADD='''
 CCl4:{a:[[-52,0,"Cl"],[0,0,"C"],[52,0,"Cl"],[0,-46,"Cl"],[0,46,"Cl"]],sh:[[-26,0,"v","Cl","C"],[26,0,"v","Cl","C"],[0,-23,"h","Cl","C"],[0,23,"h","Cl","C"]],lp:[[-52,-19,"h","Cl"],[-52,19,"h","Cl"],[-76,0,"v","Cl"],[52,-19,"h","Cl"],[52,19,"h","Cl"],[76,0,"v","Cl"],[-24,-46,"v","Cl"],[24,-46,"v","Cl"],[0,-65,"h","Cl"],[-24,46,"v","Cl"],[24,46,"v","Cl"],[0,65,"h","Cl"]],hl:[[-26,0,18,30],[26,0,18,30],[0,-23,30,18],[0,23,30,18]]},
'''
def patch(t):
    if 'function MK9' in t: print('already');return t
    # EFM entry
    k=' N2:{a:[[-32,0,"N"]'
    assert t.count(k)==1
    t=t.replace(k,EFM_ADD.strip('\n')+'\n'+k)
    # efr sel "1"
    a='var ce=(k===cI);if(sel==="c"&&!ce)return;'
    assert t.count(a)==1
    t=t.replace(a,'var ce=(k===cI);if(sel==="1"&&(ce||k!==fnI))return;if(sel==="c"&&!ce)return;')
    b='var cI=-1,cd=1e9;'
    assert t.count(b)==1
    t=t.replace(b,'var fnI=-1;var cI=-1,cd=1e9;')
    c='  rings.forEach(function(r,k){var h=r.at[2]==="H"'
    assert t.count(c)==1
    t=t.replace(c,'  M.a.forEach(function(a,i){if(fnI<0&&i!==cI)fnI=i;});\n'+c)
    # edN boxes
    i0=t.index('  /* 電子が入る4つの部屋(破線)を先に描いておき、空席を見せる */')
    i1=t.index('\n',t.index('stroke-dasharray:5 4"/>\');});',i0))
    new='''  /* 電子が入る席(四角の破線の箱)を、2席ずつのセットで4組、先に描いておく */
  ORD.forEach(function(q){var qx=q[0]+(q[0]>10?ex:(q[0]<-10?-ex:0));o+=G(sd,'<rect x="'+(cx+(qx-4.5)*s).toFixed(1)+'" y="'+(cy+(q[1]-4.5)*s).toFixed(1)+'" width="'+(9*s).toFixed(1)+'" height="'+(9*s).toFixed(1)+'" rx="'+(1.8*s).toFixed(1)+'" style="fill:none;stroke:#9AA8A6;stroke-width:'+Math.max(1.3,s*1.1).toFixed(1)+';stroke-dasharray:3.4 2.6"/>');});'''
    t=t[:i0]+new+t[i1:]
    # scene 2 captions + highlights
    t=t.replace('元素記号のまわりには、上下左右に電子が入る部屋が4つあります。','元素記号のまわりには、電子が入る席があります。破線の四角の箱で、2席ずつのセットが、上下左右に4組です。')
    t=t.replace('はじめの4個は、1つの部屋に1個ずつ入れます。5個目と6個目は、すでに電子がいる部屋に入れて対にします。','はじめの4個は、4組のセットに1個ずつ入れます。5個目と6個目は、すでに電子がいるセットの、空いている席に入れて対にします。')
    old1='''<ellipse cx="'+X+'" cy="'+(Y-19*s)+'" rx="24" ry="15" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/><ellipse cx="'+(X+19*s)+'" cy="'+Y+'" rx="15" ry="24" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/>'''
    new1='''<rect x="'+(X-9*s-6)+'" y="'+(Y-19*s-4.5*s-6)+'" width="'+(18*s+12)+'" height="'+(9*s+12)+'" rx="9" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/><rect x="'+(X+19*s-4.5*s-6)+'" y="'+(Y-9*s-6)+'" width="'+(9*s+12)+'" height="'+(18*s+12)+'" rx="9" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/>'''
    assert t.count(old1)==1; t=t.replace(old1,new1)
    old2='''<ellipse cx="340" cy="120" rx="22" ry="13" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/>'''
    assert t.count(old2)==1; t=t.replace(old2,'''<rect x="316" y="108" width="48" height="24" rx="8" style="fill:none;stroke:#E8742A;stroke-width:3;stroke-dasharray:6 4"/>''')
    # MK9 before L9
    assert t.count('var L9=[')==1
    t=t.replace('var L9=[',MK9+'var L9=[')
    # replace scene 3
    j0=t.index('/* 3 分子のでき方 */');j1=t.index('/* 4 二重結合・三重結合 */')
    t=t[:j0]+"/* 3-6 分子のでき方(席を埋め合う → 電子式 → 分子模型) */\nMK9('H2O'),MK9('NH3'),MK9('CH4'),MK9('CCl4'),\n"+t[j1:]
    # headings
    old='''addHd2(L9,3,[[0,999,"分子の電子式"]]);
addHd2(L9,4,[[0,999,"二重結合・三重結合"]]);
addHd2(L9,5,[[0,999,"分子の表し方"]]);
addHd2(L9,6,[[0,999,"配位結合"]]);
addHd2(L9,7,[[0,999,"まとめ"]]);'''
    assert t.count(old)==1
    t=t.replace(old,'''addHd2(L9,3,[[0,999,"分子の電子式"]]);addHd2(L9,4,[[0,999,"分子の電子式"]]);addHd2(L9,5,[[0,999,"分子の電子式"]]);addHd2(L9,6,[[0,999,"分子の電子式"]]);
addHd2(L9,7,[[0,999,"二重結合・三重結合"]]);
addHd2(L9,8,[[0,999,"分子の表し方"]]);
addHd2(L9,9,[[0,999,"配位結合"]]);
addHd2(L9,10,[[0,999,"まとめ"]]);''')
    # spin3d upgrade: sticks + highlight
    s1='''stroke="#9aa0a6" stroke-width="'+(8*(p.f+q.f)/2).toFixed(1)+'" stroke-linecap="round"/>'});});'''
    assert t.count(s1)==1
    t=t.replace(s1,'''stroke="#6F7A80" stroke-width="'+(9*(p.f+q.f)/2).toFixed(1)+'" stroke-linecap="round"/><line x1="'+p.x.toFixed(1)+'" y1="'+p.y.toFixed(1)+'" x2="'+q.x.toFixed(1)+'" y2="'+q.y.toFixed(1)+'" stroke="#E2E8EA" stroke-width="'+(3.6*(p.f+q.f)/2).toFixed(1)+'" stroke-linecap="round"/>'});});''')
    s2='''fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/>'});});'''
    assert t.count(s2)==1
    t=t.replace(s2,'''fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/><circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#kSph)"/>'});});''')
    return t
for f in ['/home/claude/chem-all.html']:
    t=open(f,encoding='utf-8').read();t=patch(t);open(f,'w',encoding='utf-8').write(t);print(f,'done')

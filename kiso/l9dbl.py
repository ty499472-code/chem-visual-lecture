def patch(t):
    if 'm3dDefs()+\'<g class="fadein" style="--d:55s">' in t: return t
    a='{d:58,caps:[[0,"二酸化炭素 CO₂ では'
    assert t.count(a)==1; t=t.replace(a,'{d:64,caps:[[0,"二酸化炭素 CO₂ では')
    c='[50,"共有電子対が1組なら単結合、2組なら二重結合、3組なら三重結合です。"]]'
    assert t.count(c)==1; t=t.replace(c,'[50,"共有電子対が1組なら単結合、2組なら二重結合、3組なら三重結合です。"],[55.5,"実際の分子模型では、二重結合は棒が2本、三重結合は棒が3本です。"]]')
    o1='o+=G(.4,edA(100,Yb,1,"O","T B R!",.5)+edA(225,Yb,1,"C","L! R!",.5)+edA(350,Yb,1,"O","T B L!",.5));'
    assert t.count(o1)==1; t=t.replace(o1,'o+=ko(55.5,G(.4,edA(100,Yb,1,"O","T B R!",.5)+edA(225,Yb,1,"C","L! R!",.5)+edA(350,Yb,1,"O","T B L!",.5)));')
    o2='o+=G(26,edA(545,Yb,1,"N","L t b r",26.5)+edA(655,Yb,1,"N","R t b l",26.5));'
    assert t.count(o2)==1; t=t.replace(o2,'o+=ko(55.5,G(26,edA(545,Yb,1,"N","L t b r",26.5)+edA(655,Yb,1,"N","R t b l",26.5)));')
    r='''  o+=G(50,'<rect x="150" y="30" width="500" height="34" rx="17" style="fill:var(--accent);opacity:.14"/>')+tt(400,54,"1組 = 単結合  /  2組 = 二重結合  /  3組 = 三重結合",50.4,17,"hv");
  return o;}},'''
    assert t.count(r)==1
    new=r.replace('  return o;}},','''  M3D=[{cx:225,cy:Yb,s:46,atoms:[["C",0,0,0,19],["O",-1.3,0,0,18],["O",1.3,0,0,18]],bonds:[[0,1,2],[0,2,2]]},{cx:600,cy:Yb,s:64,atoms:[["N",-.52,0,0,17],["N",.52,0,0,17]],bonds:[[0,1,3]]}];
  o+=m3dDefs()+'<g class="fadein" style="--d:55s"><g id="m3d"></g></g>'+tt(225,163,"二重結合 = 棒2本",56,15,"hv")+tt(600,163,"三重結合 = 棒3本",56.4,15,"hv");
  return o;}},''')
    t=t.replace(r,new)
    return t
for f in ['/home/claude/chem-all.html','web/content/kiso.js']:
    t=open(f,encoding='utf-8').read();t=patch(t);open(f,'w',encoding='utf-8').write(t);print(f,'ok')

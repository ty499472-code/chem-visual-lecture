# part_l2fix.js / part_l2fix2.js(第2回の図の描き直し)を、chem-all.html と web/content/kiso.js に差し込む(何度実行しても同じ)
import re
R='/home/claude/chem-visual-lecture/'
fix=open(R+'kiso/part_l2fix.js',encoding='utf8').read()
fix2='/* (補足の器具の図は削除) */'
fix3=open(R+'kiso/part_l2fix3.js',encoding='utf8').read()
blk='/*L2FIX*/\n'+fix+'\n/*L2FIXend*/\n'
blk2='/*L2FIX2*/\n'+fix2+'\n/*L2FIX2end*/\n'
blk3='/*L2FIX3*/\n'+fix3+'\n/*L2FIX3end*/\n'
ANCH3='/* 第2回は10分に収めるため'
ANCH='/* 左上の見出し(いま何の説明かを示す) */'
ANCH2='/* 見出し(吸引ろ過〜)と、まとめの位置 */'
for p in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(p,encoding='utf8').read()
    s=re.sub(r'/\*L2FIX\*/.*?/\*L2FIXend\*/\n','',s,flags=re.S)
    s=re.sub(r'/\*L2FIX2\*/.*?/\*L2FIX2end\*/\n','',s,flags=re.S)
    s=re.sub(r'/\*L2FIX3\*/.*?/\*L2FIX3end\*/\n','',s,flags=re.S)
    assert s.count(ANCH)==1 and s.count(ANCH2)==1 and s.count(ANCH3)==1,(p,s.count(ANCH),s.count(ANCH2),s.count(ANCH3))
    s=s.replace(ANCH,blk+ANCH).replace(ANCH2,blk2+ANCH2).replace(ANCH3,blk3+ANCH3)
    m=re.search(r'var L2S=\[\{d:8,caps:.*?\]\.concat\(\[L2\[6\]\],L2\.slice\(11,\d+\)\);',s,flags=re.S)
    if m:
        s=s[:m.start()]+'var L2S=SOLS;'+s[m.end():]
    assert s.count('var L2S=SOLS;')==1
    s=re.sub(r'L2\.splice\(11,\d+\);','L2.splice(11,6);',s,count=1)
    open(p,'w',encoding='utf8').write(s);print('l2fix',p)

# --- 第2回: 選択問題の場面を削除、補足のキーワードを溶解度に ---
KWN='KW_K["補2"]=[\n ["溶解度",1,"水100gに溶ける物質の最大の質量(g/100g水)。温度で決まる。"],\n ["飽和水溶液・溶解平衡",1,"溶けきれなくなった水溶液。溶け出す粒子の数ともどる粒子の数が等しい状態。"],\n ["溶解度曲線",2,"溶解度を温度ごとに表したグラフ。曲線の上は結晶が出る、下は不飽和。"],\n ["飽和水溶液の濃さ",3,"質量パーセント濃度=溶質/(水+溶質)×100。分母は溶液全体の質量。"],\n ["結晶の析出量(冷却)",4,"溶液の質量:析出量=高温の溶液:(溶解度の差) の比で求める。"],\n ["結晶の析出量(蒸発)",5,"温度が同じなら、減った水に溶けていた分が析出。蒸発→冷却の順に水の量を書き出す。"],\n ["水和物の問題",6,"60℃の飽和水溶液280 gを20℃に冷やすと、CuSO₄・5H₂Oは何g析出するか。"],\n ["水和物の組成",7,"CuSO₄・5H₂Oは結晶250 gのうちCuSO₄160 g・水90 g。"],\n ["水和物の析出量",8,"溶質をx、結晶中の水をyとおき、溶解度の比で式を立てる。"]\n];\n'
for p in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(p,encoding='utf8').read()
    a=s.index('KW_K["補2"]=[');b=s.index('];\n',a)+3
    s=s[:a]+KWN+s[b:]
    d=' ["分離法の選択問題",11,"沈殿→ろ過、溶解度差→再結晶、沸点差→蒸留。"],\n'
    if d in s: s=s.replace(d,'',1)
    if '/*L2POP*/' not in s:
        t='L2.splice(6,1);\n'
        assert s.count(t)==1
        s=s.replace(t,t+'L2.pop();/*L2POP*/\n',1)
    open(p,'w',encoding='utf8').write(s);print('kw/pop',p)

# --- 字幕のキーワード色 ---
CSS_A='.cap sub{font-size:.7em;line-height:0}'
for pth in ('/home/claude/chem-all.html',R+'web/public/index.html',R+'kiso/part_head.html'):
    z=open(pth,encoding='utf8').read()
    if '.ckw{' not in z:
        assert z.count(CSS_A)>=1,pth
        z=z.replace(CSS_A,CSS_A+'\n.cap .ckw{color:#FFD65C;font-weight:700}',1)
        open(pth,'w',encoding='utf8').write(z);print('css',pth)

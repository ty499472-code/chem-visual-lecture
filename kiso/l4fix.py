# 第4回の粒子(小さく・液体はゆっくり・気体は箱全体)の修正を、部品と chem-all.html / kiso.js に入れる(何度でも実行可)
import json
R='/home/claude/chem-visual-lecture/'
PAIRS=json.loads(open(R+'kiso/l4fix_pairs.json',encoding='utf8').read())
for tgt in (R+'kiso/part_l4.js',R+'kiso/part_l1c.js','/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(tgt,encoding='utf8').read();n=0
    for name,a,b in PAIRS:
        if a in s: s=s.replace(a,b);n+=1
        elif b in s: pass
        elif tgt.endswith(name) : raise SystemExit('NOT FOUND in '+tgt+': '+a[:60])
    open(tgt,'w',encoding='utf8').write(s);print('l4fix',tgt,n)

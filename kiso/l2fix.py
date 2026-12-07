# part_l2fix.js(第2回の図の描き直し)を、chem-all.html と web/content/kiso.js に差し込む(何度実行しても同じ)
import re
R='/home/claude/chem-visual-lecture/'
fix=open(R+'kiso/part_l2fix.js',encoding='utf8').read()
blk='/*L2FIX*/\n'+fix+'\n/*L2FIXend*/\n'
ANCH='/* 左上の見出し(いま何の説明かを示す) */'
for p in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(p,encoding='utf8').read()
    s=re.sub(r'/\*L2FIX\*/.*?/\*L2FIXend\*/\n','',s,flags=re.S)
    assert s.count(ANCH)==1,(p,s.count(ANCH))
    s=s.replace(ANCH,blk+ANCH)
    open(p,'w',encoding='utf8').write(s);print('l2fix',p)

# part_l2fix.js / part_l2fix2.js(第2回の図の描き直し)を、chem-all.html と web/content/kiso.js に差し込む(何度実行しても同じ)
import re
R='/home/claude/chem-visual-lecture/'
fix=open(R+'kiso/part_l2fix.js',encoding='utf8').read()
fix2=open(R+'kiso/part_l2fix2.js',encoding='utf8').read()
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
    if '.concat([L2[6]],L2.slice(11,17));' in s:
        s=s.replace('.concat([L2[6]],L2.slice(11,17));','.concat([L2[6]],L2.slice(11,19));',1)
        assert s.count('L2.splice(11,6);')==1
        s=s.replace('L2.splice(11,6);','L2.splice(11,8);',1)
    open(p,'w',encoding='utf8').write(s);print('l2fix',p)

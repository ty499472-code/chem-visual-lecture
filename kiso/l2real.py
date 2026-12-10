# part_l2real.js を web/content/kiso.js の L2POP の直後に差し込む(何度実行しても同じ)
import re
R='/home/claude/chem-visual-lecture/'
blk='/*L2REAL*/\n'+open(R+'kiso/part_l2real.js',encoding='utf8').read()+'\n'+open(R+'kiso/part_l2ext.js',encoding='utf8').read()+'\n/*L2REALend*/\n'
p=R+'web/content/kiso.js'
s=open(p,encoding='utf8').read()
s=re.sub(r'/\*L2REAL\*/.*?/\*L2REALend\*/\n','',s,flags=re.S)
t='L2.pop();/*L2POP*/\n'
assert s.count(t)==1
s=s.replace(t,t+blk,1)
open(p,'w',encoding='utf8').write(s);print('l2real ok')

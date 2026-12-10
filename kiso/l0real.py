# part_l0real.js を web/content/kiso.js の GW 定義の直後に差し込む(何度実行しても同じ)
import re
R='/home/claude/chem-visual-lecture/'
blk='/*L0REAL*/\n'+open(R+'kiso/part_kreal.js',encoding='utf8').read()+'\n'+open(R+'kiso/part_l0real.js',encoding='utf8').read()+'\n/*L0REALend*/\n'
p=R+'web/content/kiso.js'
s=open(p,encoding='utf8').read()
s=re.sub(r'/\*L0REAL\*/.*?/\*L0REALend\*/\n','',s,flags=re.S)
i=s.index('var GW={');j=s.index('\n};\n',i)+4
s=s[:j]+blk+s[j:]
open(p,'w',encoding='utf8').write(s);print('l0real ok')

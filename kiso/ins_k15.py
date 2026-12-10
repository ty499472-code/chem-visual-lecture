# 第15回ドリル(part_k15d.js)と中和カードバトル(part_kbat.js)を web/content/kiso.js に差し込む(何度実行してもよい)
import re,os
d='/home/claude/chem-visual-lecture/kiso/';f='/home/claude/chem-visual-lecture/web/content/kiso.js'
k=open(f,encoding='utf8').read()
def put(k,tag,src,before):
    a,b='/*%s*/'%tag,'/*%sEND*/'%tag
    if a in k:k=k[:k.index(a)]+k[k.index(b)+len(b):]
    i=k.index(before);return k[:i]+a+'\n'+src+'\n'+b+'\n'+k[i:]
k=put(k,'K15D',open(d+'part_k15d.js',encoding='utf8').read(),'BOOKS[0].vid={')
if os.path.exists(d+'part_kbat.js'):k=put(k,'KBAT',open(d+'part_kbat.js',encoding='utf8').read(),'BOOKS[0].vid={')
if os.path.exists(d+'part_ktool.js'):k=put(k,'KTOOL',open(d+'part_ktool.js',encoding='utf-8').read(),'BOOKS[0].vid={')
if '"ド15":L15DR' not in k:k=k.replace('15:L15,','15:L15,"ド15":L15DR,',1)
open(f,'w',encoding='utf8').write(k)
h='/home/claude/chem-visual-lecture/web/public/index.html';s=open(h,encoding='utf8').read()
if '"ド15"' not in s:s=s.replace('[15,"中和",0],','[15,"中和",0],["ド15","第15回 ドリル 中和滴定の計算",0],',1)
open(h,'w',encoding='utf8').write(s)
print('ok')

# 公開ページ(base_chem.html)を土台に、part_r*.js / part_rkw.js だけ差し替えて chem-all.html を作る
import re,glob,os,json,sys
d='/home/claude/kiso/'
B=open('/home/claude/base_chem.html',encoding='utf8').read()
def parts():
    fs=sorted(glob.glob(d+'part_r[0-9]*.js'))
    return fs
def vidline():
    items=[]
    for f in parts():
        m=re.match(r'part_r(\d+)(s?)\.js',os.path.basename(f));n,s=m.group(1),m.group(2)
        items.append((int(n),1 if s else 0,('"補%s":R%sS'%(n,n)) if s else '%s:R%s'%(n,n)))
    items.sort()
    return 'BOOKS[1].vid={'+','.join(i[2] for i in items)+'};'
lessons_r=''.join(open(f,encoding='utf8').read() for f in parts())
rkw=open(d+'part_rkw.js',encoding='utf8').read()
S0='/* ========== 理論化学 第1回 気体の性質 ========== */'
i0=B.index(S0);i1=B.index('\nKW_K[1]=[',i0)
out=B[:i0]+lessons_r+B[i1+1:]   # i1+1: 改行は lessons_r 末尾の改行と重複させない
shr=open(d+'part_l9zsiryo_r.js',encoding='utf8').read()
_a=out.index('var SHIRYO=SHIRYO||{};\nSHIRYO["物質の変化とエネルギー"]=[');_b=out.index(S0)
out=out[:_a]+shr+out[_b:]
out=re.sub(r'^BOOKS\[1\]\.vid=\{.*\};$',lambda m:vidline(),out,count=1,flags=re.M)
j0=out.index('KW_R[1]=[');j1=out.index('\nvar CHAPTERS=CH_O',j0)
out=out[:j0]+rkw+out[j1:]
open('/home/claude/chem-all.html','w',encoding='utf8').write(out)
# Web 用
W='/home/claude/chem-visual-lecture/web/content/'
open(W+'riron.js','w',encoding='utf8').write(lessons_r+'\n'+vidline()+'\n'+open(d+'part_rfix.js',encoding='utf8').read()+'\n'+open(d+'part_rgame.js',encoding='utf8').read()+'\n'+open(d+'part_rcell.js',encoding='utf8').read()+'\n')
k=open(W+'kiso.js',encoding='utf8').read()
a=k.index('KW_R[1]=[');b=k.index('/* ---- 問題データ ---- */',a)
k=k[:a]+rkw+k[b:]
open(W+'kiso.js','w',encoding='utf8').write(k)

# 無機化学(muki)
def parts_m():return sorted(glob.glob(d+'part_m[0-9]*.js'))
def vidline_m():
    items=[]
    for f in parts_m():
        m=re.match(r'part_m(\d+)(s?)\.js',os.path.basename(f))
        if int(m.group(1))>0:items.append((int(m.group(1)),1 if m.group(2) else 0,('"補%s":M%sS'%(m.group(1),m.group(1))) if m.group(2) else '%s:M%s'%(m.group(1),m.group(1))))
    items.sort()
    return 'BOOKS[2].vid={'+','.join(i[2] for i in items)+'};'
mles=''.join(open(f,encoding='utf8').read() for f in parts_m())
mkw=open(d+'part_mkw.js',encoding='utf8').read()
msh=open(d+'part_msh.js',encoding='utf8').read()+'\n'+open(d+'part_mind.js',encoding='utf8').read()+'\n'+open(d+'part_mcx.js',encoding='utf8').read()+'\n'+open(d+'part_mcg.js',encoding='utf8').read()+'\n'+open(d+'part_mion.js',encoding='utf8').read()
open(W+'muki.js','w',encoding='utf8').write(mles+'\n'+mkw+'\n'+vidline_m()+'\n'+msh+'\n')

# 有機化学(yuki): part_y0=共通部品, part_y1.. = 各回, part_ykw=用語
def parts_y():return sorted(glob.glob(d+'part_y[0-9]*.js'))
def vidline_y():
    items=[]
    for f in parts_y():
        m=re.match(r'part_y(\d+)(s?)\.js',os.path.basename(f))
        if int(m.group(1))>0:items.append((int(m.group(1)),1 if m.group(2) else 0,('"補%s":Y%sS'%(m.group(1),m.group(1))) if m.group(2) else '%s:Y%s'%(m.group(1),m.group(1))))
    items.sort()
    return 'BOOKS[3].vid={'+','.join(i[2] for i in items)+'};'
yles=''.join(open(f,encoding='utf8').read() for f in parts_y())
ykw=open(d+'part_ykw.js',encoding='utf8').read()
ysh=open(d+'part_ysh.js',encoding='utf8').read()+'\n'+open(d+'part_ynm.js',encoding='utf8').read()+'\n'+open(d+'part_yaa.js',encoding='utf8').read()+'\n'+open(d+'part_ysep.js',encoding='utf8').read()
open(W+'yuki.js','w',encoding='utf8').write(yles+'\n'+ykw+'\n'+vidline_y()+'\n'+ysh+'\n')
import subprocess;print(subprocess.check_output(['python3',d+'theme2.py']).decode());print(subprocess.check_output(['python3',d+'kzr.py']).decode())
print('BUILD ok',len(out),len(lessons_r))

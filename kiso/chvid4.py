# 挑戦問題の動画(図が主役版)を差し込む。chvid3.py の後に実行する。
#  化学基礎(chvid4〜6, 8) → web/content/kiso.js
#  理論(chvid7, 9, 10) → riron.js / 無機(chvid11) → muki.js / 有機(chvid12) → yuki.js
#  本ごとの部分は、化学基礎側で window.__CHX に出した道具を受け取って動く(kiso.js が先に読み込まれる)
import json,subprocess,os,re
D='/home/claude/chem-visual-lecture/'
K=D+'kiso/';W=D+'web/content/'
NODE=['node',K+'chx_names.cjs']
env=dict(os.environ,NODE_PATH='/home/claude/obf/node_modules')
def rd(n):return open(K+n,encoding='utf-8').read()
def names(path,mode):return json.loads(subprocess.check_output(NODE+[path,mode],env=env).decode())
f=W+'kiso.js'
t=open(f,encoding='utf-8').read()
if '/*CHVID4*/' in t:
    a=t.index('/*CHVID4*/');b=t.index('/*CHVID4END*/')+len('/*CHVID4END*/');t=t[:a]+t[b:]
a0="  return {d:d,caps:caps,svg:function(){"
if a0 in t: t=t.replace(a0,"  return {_h:h,_s:steps,_a:ans,_c:ansCap,d:d,caps:caps,svg:function(){",1)
BOOKS=[('riron',['chvid7.js','chvid9.js','chvid10.js','chvid13.js']),('muki',['chvid11.js']),('yuki',['chvid12.js','chvid_ez.js'])]
# 本をまたいで使われている関数は、化学基礎側(共通)へ移す
bodies={}
for book,files in BOOKS:bodies[book]=''.join(rd(x) for x in files)
shared=''
for book,_ in BOOKS:
    open('/tmp/_chx_d.js','w',encoding='utf-8').write(bodies[book])
    defs=json.loads(subprocess.check_output(['node',K+'chx_defs.cjs','/tmp/_chx_d.js'],env=env).decode())
    others=''.join(bodies[o] for o,_ in BOOKS if o!=book)
    mv=[d for d in defs if re.search(r'(?<![\w.$])'+re.escape(d['n'])+r'\(',others)]
    body=bodies[book]
    for d in sorted(mv,key=lambda d:-d['s']):
        shared=body[d['s']:d['e']]+'\n'+shared;body=body[:d['s']]+body[d['e']:]
    bodies[book]=body
    if mv:print(book,'→共通',[d['n'] for d in mv])
src=rd('chvid4.js')
kiso_parts=shared+rd('chvid5.js')+rd('chvid6.js')+rd('chvid8.js')
k=src.rindex('})();')
src=src[:k]+kiso_parts+'\n'+src[k:]
open('/tmp/_chx_kiso.js','w',encoding='utf-8').write(src.replace('/*CHVID4*/','').replace('/*CHVID4END*/',''))
ex=names('/tmp/_chx_kiso.js','iife')
k=src.rindex('})();')
src=src[:k]+'window.__CHX={'+','.join('%s:%s'%(n,n) for n in ex)+'};\n'+src[k:]
m=t.index('/*L2CHVID_ALL*/');e=t.index('})();',m)+5
t=t[:e]+'\n'+src+t[e:]
open(f,'w',encoding='utf-8').write(t);print('kiso inserted',len(src),'exports',len(ex))
for book,files in BOOKS:
    body=bodies[book]
    open('/tmp/_chx_b.js','w',encoding='utf-8').write(body)
    own=set(names('/tmp/_chx_b.js','body'))
    imp=[n for n in ex if n not in own]
    chunk='/*CHVIDB*/\n(function(){var X=window.__CHX;if(!X)return;var '+','.join('%s=X.%s'%(n,n) for n in imp)+';\n'+body+'\n})();\n/*CHVIDBEND*/\n'
    bf=W+book+'.js';s=open(bf,encoding='utf-8').read()
    if '/*CHVIDB*/' in s:s=s[:s.index('/*CHVIDB*/')]+s[s.index('/*CHVIDBEND*/')+len('/*CHVIDBEND*/')+1:]
    open(bf,'w',encoding='utf-8').write(s+'\n'+chunk);print(book,'chunk',len(chunk),'imports',len(imp))

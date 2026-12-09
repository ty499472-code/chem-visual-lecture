# 挑戦問題の動画(図が主役版)を web/content/kiso.js に差し込む。chvid3.py の後に実行する。
f='web/content/kiso.js'
t=open(f,encoding='utf-8').read()
if '/*CHVID4*/' in t:
    a=t.index('/*CHVID4*/');b=t.index('/*CHVID4END*/')+len('/*CHVID4END*/');t=t[:a]+t[b:]
a0="  return {d:d,caps:caps,svg:function(){"
if a0 in t: t=t.replace(a0,"  return {_h:h,_s:steps,_a:ans,_c:ansCap,d:d,caps:caps,svg:function(){",1)
src=open('kiso/chvid4.js',encoding='utf-8').read()
s5=open('kiso/chvid5.js',encoding='utf-8').read()+open('kiso/chvid6.js',encoding='utf-8').read()+open('kiso/chvid7.js',encoding='utf-8').read()+open('kiso/chvid8.js',encoding='utf-8').read()+open('kiso/chvid9.js',encoding='utf-8').read()+open('kiso/chvid10.js',encoding='utf-8').read()+open('kiso/chvid11.js',encoding='utf-8').read()+open('kiso/chvid12.js',encoding='utf-8').read()
k=src.rindex('})();')
src=src[:k]+s5+'\n'+src[k:]
m=t.index('/*L2CHVID_ALL*/');e=t.index('})();',m)+5
t=t[:e]+'\n'+src+t[e:]
open(f,'w',encoding='utf-8').write(t);print('inserted',len(src))

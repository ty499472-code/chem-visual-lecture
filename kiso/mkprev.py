# プレビュー用 chem-all.html を、Web版プレーヤー(web/public/index.html)+教材(web/content/*.js)から組み立てる
import json
R='/home/claude/chem-visual-lecture/web/'
s=open(R+'public/index.html',encoding='utf8').read()
def js(n):return json.dumps(open(R+'content/'+n+'.js',encoding='utf8').read()).replace('</','<\\/')
assert s.count('applyEd();GATE.start();')==1
boot=('GATE={book:function(id,cb){cb();},getDoc:function(){return Promise.reject(new Error("preview"));},email:function(){return "preview@example.com";},news:function(cb){cb([]);}};'
 'evalContent('+js('kiso')+');BOOKS.forEach(function(b){if(b.pk)b.pkLoaded=true;});window.__EV('+js('riron')+');window.__EV('+js('yuki')+');window.__EV('+js('muki')+');'
 'window.__pl={openPage:openPage,setBook:setBook,S:S,P:function(){return PAGES;}};window.__kz={BOOKS:BOOKS,CH_K:CH_K,kReal:kReal,kFix:kFix,spin:function(t){M3D&&spin3d(t)},CHAL:(typeof CHAL!=="undefined"?CHAL:null)};var sv0=null;try{sv0=localStorage.getItem("chem-book");}catch(e){}var id0=sv0||"kiso";setBook(id0);showHome();')
s=s.replace('applyEd();GATE.start();','applyEd();'+boot)
import os
td={f[:-5]:open(R+'public/tools/'+f,encoding='utf8').read() for f in os.listdir(R+'public/tools') if f.endswith('.html')}
if 'cell3d' in td:td['cell3d']=td['cell3d'].replace('<script src="three.min.js"></script>','<script>'+open(R+'public/tools/three.min.js',encoding='utf8').read().replace('</','<\\/')+'</script>')
s=s.replace('<script>','<script>var KZ_LOCAL={};window.TOOL_DOC='+json.dumps(td,ensure_ascii=False).replace('</','<\\/')+';',1)
open('/home/claude/chem-all.html','w',encoding='utf8').write(s)
print('ok',len(s))

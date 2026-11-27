import re,json,subprocess,sys
from xml.dom import minidom
s=open('/home/claude/chem-all.html').read()
js=re.search(r'<script>(.*?)</script>',s,re.S).group(1)
i=js.index('function renderTabs');pre=js[:i].replace("(function(){","",1)
h="globalThis.document={querySelector:()=>null,querySelectorAll:()=>[],addEventListener:()=>{},documentElement:{setAttribute(){}},getElementById:()=>null};globalThis.window={};globalThis.localStorage={getItem(){return null},setItem(){}};\n"
tail="\nvar PG=[];CH_K.forEach(function(c,ci){c.pages.forEach(function(p){PG.push({i:PG.length,ch:ci,tag:p[0],title:p[1]})})});var out=[];var V=BOOKS[0].vid;Object.keys(V).forEach(function(k){V[k].forEach(function(sc,n){var o={k:k,n:n,d:sc.d,caps:sc.caps};try{o.svg=sc.svg(PG[k-1],'general')}catch(e){o.err=String(e)}out.push(o)})});require('fs').writeFileSync('sc3.json',JSON.stringify(out));"
open('t3.js','w').write(h+pre+"\n"+s[s.index('var BOOKS=['):0]+tail) if False else None
# need BOOKS: include up to renderTabs
open('t3.js','w').write(h+pre+tail)
print(subprocess.run(['node','t3.js'],capture_output=True,text=True).stderr[:600])
d=json.load(open('sc3.json'))
tot={}
for o in d:
    if 'err' in o: print('ERR',o['k'],o['n'],o['err']);continue
    try: minidom.parseString('<svg xmlns="http://www.w3.org/2000/svg">'+o['svg']+'</svg>')
    except Exception as e: print('XML',o['k'],o['n'],e)
    ds=[float(x) for x in re.findall(r'--d:([\d.]+)s',o['svg'])]
    if ds and max(ds)+.8>o['d']: print('LATE',o['k'],o['n'],max(ds),o['d'])
    for t,_ in o['caps']:
        if t>=o['d']: print('CAP',o['k'],o['n'],t)
    tot[o['k']]=tot.get(o['k'],0)+o['d']
print(tot)

import re
HOOK='art.innerHTML=sc[si].svg(PAGES[S.pi],S.ed);'
NEW='art.innerHTML=kReal(sc[si].svg(PAGES[S.pi],S.ed));'
FN='''/* リアル表現: 陰影つきの球と、立体感のある結合棒 */
var K_SPH='<defs><radialGradient id="kSph" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".28" stop-color="#fff" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0A1432" stop-opacity=".38"/></radialGradient></defs>';
function kReal(s){
  if(typeof s!=="string")return s;
  s=s.replace(/<circle cx="([-\\d.]+)" cy="([-\\d.]+)" r="([\\d.]+)" style="fill:(#[0-9A-Fa-f]{3,6});stroke:var\\(--ink\\);stroke-width:[\\d.]+"\\/>/g,function(m,x,y,r,c){
    return +r>=6?m+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:url(#kSph);stroke:none;pointer-events:none"/>':m;});
  s=s.replace(/<line x1="([-\\d.]+)" y1="([-\\d.]+)" x2="([-\\d.]+)" y2="([-\\d.]+)" style="stroke:(#7C8B90|#9AA5AB);stroke-width:([\\d.]+)(;stroke-linecap:round)?"\\/>/g,function(m,a,b,c,d,col,w){
    return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" style="stroke:#5E6C72;stroke-width:'+(+w+1)+';stroke-linecap:round"/><line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" style="stroke:#DCE4E7;stroke-width:'+(+w*.42).toFixed(1)+';stroke-linecap:round"/>';});
  return K_SPH+s;}
'''
for f in ['/home/claude/chem-all.html','web/public/index.html']:
    t=open(f,encoding='utf-8').read()
    if 'function kReal' not in t:
        i=t.index(HOOK)
        # insert function before the enclosing "function" start: find last '\nfunction ' before i
        j=t.rfind('\nfunction ',0,i)+1
        t=t[:j]+FN+t[j:]
    t=t.replace(HOOK,NEW)
    open(f,'w',encoding='utf-8').write(t)
    print(f,'ok',t.count('kReal('))

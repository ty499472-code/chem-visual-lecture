HELP='''var _kwc={};
function kwHi(h,tag){
  var a=KWS&&KWS[tag];if(!a)a=[];
  var key=(BK&&BK.id||"")+"|"+tag,re=_kwc[key];
  if(re===undefined){
    var T=[];a.forEach(function(k){String(k[0]).split(/[・,、\\/]/).forEach(function(s){
      s=s.replace(/[((][^))]*[))]/g,"").replace(/^\\s+|\\s+$/g,"");
      if(s.length>=2&&T.indexOf(s)<0)T.push(s);});});
    T.sort(function(x,y){return y.length-x.length;});
    re=_kwc[key]=new RegExp("(「)([^」<]{1,14})(」)"+(T.length?"|("+T.map(function(s){return s.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&");}).join("|")+")":""),"g");
  }
  var inK=0;
  return h.split(/(<[^>]+>)/).map(function(p){
    if(p.charAt(0)==="<"){if(/^<b class="ckw"/.test(p))inK++;else if(inK&&p==="</b>")inK--;return p;}
    if(inK||!p)return p;
    return p.replace(re,function(m,l,q,r,t){return t?'<b class="ckw">'+t+'</b>':l+'<b class="ckw">'+q+'</b>'+r;});
  }).join("");
}
'''
for f in ['/home/claude/chem-all.html','web/public/index.html']:
    t=open(f,encoding='utf-8').read()
    if 'function kwHi(' not in t:
        i=t.index('function kwChips(p){')
        t=t[:i]+HELP+t[i:]
    old='cap.innerHTML="<span>"+sc[si].caps[ci][1]+"</span>";'
    assert t.count(old)==1,f
    t=t.replace(old,'cap.innerHTML="<span>"+kwHi(sc[si].caps[ci][1],PAGES[S.pi].tag)+"</span>";')
    open(f,'w',encoding='utf-8').write(t);print(f,'ok')

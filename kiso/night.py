import re
OLD_DARK='--bg:#0E1719;--surface:#142022;--ink:#E5EEEA;--muted:#93A6A5;--line:#2A3B3C;--grid:#1A292B;\n    --accent:#4DC2A9;--accent-ink:#06201B;--accent-soft:#1A3A35;--cap-bg:#050A0B;--cap-fg:#E9F1ED;--oil:#C99A3C;--water:#1E3A44;--flame:#F29B63;--flame2:#F7D27A;color-scheme:dark}'
OLD_DARK2=OLD_DARK.replace('\n    ','\n  ')
NEW='--bg:#0B1322;--surface:#13203A;--ink:#E9F0FF;--muted:#9DB0D3;--line:#26385C;--grid:rgba(130,160,220,.055);\n    --accent:#FFB454;--accent-ink:#1B1100;--accent-soft:rgba(255,180,84,.14);--cap-bg:#08101D;--cap-fg:#E9F0FF;--oil:#D9A441;--water:#1E3A5A;--flame:#F29B63;--flame2:#F7D27A;color-scheme:dark}'
CSS='''<style>
/* ===== 夜の質感: 深い紺・淡い発光・落ち着いた配色 ===== */
:root[data-theme="dark"] .stage{background:radial-gradient(120% 100% at 50% 0%,#18305A 0%,#0F1D37 55%,#0A1424 100%);border-color:#26385C;box-shadow:0 14px 44px rgba(0,0,0,.4),inset 0 1px 0 rgba(160,190,255,.08)}
:root[data-theme="dark"] .cap{background:linear-gradient(#0B1527,#070D18);border-top:1px solid #26385C}
:root[data-theme="dark"] .card{fill:rgba(19,32,58,.86);stroke:#2D4470}
:root[data-theme="dark"] .art svg{filter:saturate(1.05)}
:root[data-theme="dark"] body{background:radial-gradient(90% 60% at 50% -10%,#14264A 0%,#0B1322 60%)}
</style>
'''
THEME='try{if(localStorage.getItem("chem-theme")!=="light")document.documentElement.setAttribute("data-theme","dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}'
KR_OLD='  return K_SPH+s;}'
KR_NEW='''  if(document.documentElement.getAttribute("data-theme")==="dark"){
    s=s.replace(/<rect [^>]*>/g,function(m){
      var h=+(/ height="([\\d.]+)"/.exec(m)||[0,0])[1],w=+(/ width="([\\d.]+)"/.exec(m)||[0,0])[1],f=/fill:(#[0-9A-Fa-f]{3,6})[;"]/.exec(m);
      if(!f||h<28||w<40||m.indexOf(' rx="')<0)return m;
      var c=f[1];if(c.length===4)c="#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];
      var L=(parseInt(c.substr(1,2),16)*.299+parseInt(c.substr(3,2),16)*.587+parseInt(c.substr(5,2),16)*.114)/255;
      if(L<.42)return m;
      return m.replace(f[0],"fill:color-mix(in srgb,"+c+" 24%,#0F1B33)"+f[0].slice(-1)).replace("stroke:var(--ink)","stroke:"+c);});
  }
  return K_SPH+s;}'''
def patch(t,f):
    t=t.replace(OLD_DARK,NEW).replace(OLD_DARK2,NEW.replace('\n    ','\n  '))
    if 'data-theme","dark")' not in t and 'sv=localStorage.getItem("chem-book")' in t:
        t=t.replace('var sv=null;try{sv=localStorage.getItem("chem-book")',THEME+'var sv=null;try{sv=localStorage.getItem("chem-book")')
    if '夜の質感' not in t and '</head>' in t:
        t=t.replace('</head>',CSS+'</head>',1)
    if KR_OLD in t and 'color-mix(in srgb,"+c' not in t:
        t=t.replace(KR_OLD,KR_NEW)
    # ion / pcl: dark label on bright sphere
    t=t.replace("""text-anchor="middle" style="font:700 '+(sz||Math.round(r*.62))+'px var(--sans);fill:var(--ink)">'+lab+'</text>');}""","""text-anchor="middle" style="font:700 '+(sz||Math.round(r*.62))+'px var(--sans);fill:#0B1322">'+lab+'</text>');}""")
    t=t.replace("""text-anchor="middle" style="font:700 '+(r*1.05).toFixed(1)+'px var(--sans);fill:var(--ink)">'+t+'</text>';}""","""text-anchor="middle" style="font:700 '+(r*1.05).toFixed(1)+'px var(--sans);fill:#0B1322">'+t+'</text>';}""")
    return t
for f in ['/home/claude/chem-all.html','web/public/index.html','web/content/kiso.js','web/content/yuki.js','web/content/riron.js']:
    t=open(f,encoding='utf-8').read();n=patch(t,f)
    print(f,n!=t,n.count('#0B1322;">'),n.count('夜の質感'),n.count('color-mix(in srgb,"+c'),n.count('data-theme","dark")'))
    open(f,'w',encoding='utf-8').write(n)

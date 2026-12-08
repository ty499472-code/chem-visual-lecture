import re,sys
STAGE_VARS='--bg:#0B1322;--surface:#13203A;--ink:#E9F0FF;--muted:#9DB0D3;--line:#26385C;--grid:rgba(130,160,220,.055);--accent:#FFB454;--accent-ink:#1B1100;--accent-soft:rgba(255,180,84,.14);--cap-bg:#08101D;--cap-fg:#E9F0FF;--oil:#D9A441;--water:#1E3A5A;--flame:#F29B63;--flame2:#F7D27A;color-scheme:dark;color:var(--ink)'
NEWTOP='''/* ===== 画面全体はバナー基調(白・金・紺)、動画ステージだけ夜の質感 ===== */
:root{--bg:#F8F5EC;--surface:#FFFFFF;--ink:#14213D;--muted:#555F7A;--line:#E0D5B6;--grid:#EEE7D2;--accent:#27449B;--accent-ink:#FFFFFF;--accent-soft:#E4EAF8;--gold:#B8892B}
:root[data-book="kiso"],:root[data-book="riron"]{--accent:#27449B;--accent-soft:#E4EAF8}
:root[data-book="yuki"]{--accent:#B3322A;--accent-soft:#F8E1DD}
body{background:linear-gradient(#FFFFFF,#F8F5EC 420px) fixed,#F8F5EC}
.stage,.stage .cap{'''+STAGE_VARS+'''}
.stage{background:radial-gradient(120% 100% at 50% 0%,#18305A 0%,#0F1D37 55%,#0A1424 100%);border-color:#26385C;box-shadow:0 14px 44px rgba(10,20,50,.28),inset 0 1px 0 rgba(160,190,255,.08)}
.stage .cap{background:linear-gradient(#0B1527,#070D18);border-top:1px solid #26385C}
.stage .card{fill:rgba(19,32,58,.86);stroke:#2D4470}
.stage .atxb,.stage .atxt{fill:#0B1322}
:root[data-book="kiso"] .stage{--accent:#8FB0F5;--accent-ink:#0B1630;--accent-soft:#1B2A4A}
:root[data-book="yuki"] .stage{--accent:#F08A7C;--accent-ink:#2A0C08;--accent-soft:#43211C}
:root[data-book="riron"] .stage{--accent:#8FA6F5;--accent-ink:#0B1230;--accent-soft:#4A2E18}
'''
for f in ['/home/claude/chem-all.html','web/public/index.html']:
    t=open(f,encoding='utf-8').read()
    # top night block -> new block
    a=t.index('/* ===== 夜の質感')
    b=t.index('</style>',a)
    t=t[:a]+NEWTOP+'\n'+t[b:]
    t=t.replace('setAttribute("data-theme","dark")','setAttribute("data-theme","light")')
    t=t.replace('localStorage.getItem("chem-theme")!=="light"','true')
    t=t.replace('if(document.documentElement.getAttribute("data-theme")==="dark"){','if(true){')
    t=t.replace('<html>','<html data-theme="light">',1)
    open(f,'w',encoding='utf-8').write(t)
    print(f,t.count('data-theme="dark"'))

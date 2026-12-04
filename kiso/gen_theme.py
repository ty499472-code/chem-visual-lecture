import math,urllib.parse
def uri(svg): return "url(\"data:image/svg+xml,"+urllib.parse.quote(svg,safe="/:=,;'() ")+"\")"
def hexp(cx,cy,r):
    return " ".join(f"{cx+r*math.cos(math.radians(60*i+30)):.1f},{cy+r*math.sin(math.radians(60*i+30)):.1f}" for i in range(6))
def atom(cx,cy,s,col):
    o=f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{4*s:.1f}" fill="{col}"/>'
    for a in (0,60,120):
        o+=f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{13*s:.1f}" ry="{5*s:.1f}" transform="rotate({a} {cx:.1f} {cy:.1f})" fill="none" stroke="{col}" stroke-width="{1.6*s:.2f}"/>'
    return o
def trio(cx,cy,r,col,bg):
    d=r*1.76;pts=[(cx,cy-d*0.58),(cx-d/2,cy+d*0.29),(cx+d/2,cy+d*0.29)];o=""
    for x,y in pts:
        o+=f'<polygon points="{hexp(x,y,r)}" fill="{bg}" stroke="{col}" stroke-width="{r/11:.1f}"/><polygon points="{hexp(x,y,r*0.8)}" fill="none" stroke="{col}" stroke-width="{r/24:.1f}"/>'+atom(x,y,r/30,col)
    return o
def crescent(cx,cy,r,rot,col):
    i=1.12*r
    return f'<path transform="translate({cx:.1f} {cy:.1f}) rotate({rot})" d="M{-r:.1f} 0 A{r:.1f} {r:.1f} 0 0 1 {r:.1f} 0 A{i:.1f} {i:.1f} 0 0 0 {-r:.1f} 0Z" fill="{col}"/>'
def fan(cx,cy,r,rot,col):
    return "".join(crescent(cx,cy+k*r*.18,r*f,rot,col) for k,f in enumerate((1,.7,.42)))
def key(col,sw=1.5):
    return f'<g fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="-14" r="5.5"/><circle cx="0" cy="-14" r="2"/><path d="M0 -8.5 V17 M0 10 H6 M0 15 H4.5"/></g>'
R="#C23A2E";W="#FBF7F0";IN="#2F55A4";BK="#14161B";SV="#C3CAD6"
# banners 1200x150 (cover)
def band(top,bot,body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMid slice"><rect width="1200" height="150" fill="{top}"/><rect y="52" width="1200" height="98" fill="{bot}"/>{body}</svg>'
yb=band(W,R,trio(200,92,34,W,R)+trio(640,62,30,W,R)+trio(1010,98,36,W,R)+trio(1150,40,18,W,R))
kb=band("#EEF2FA",IN,"".join(fan(x,y,r,rot,c) for x,y,r,rot,c in [(120,125,46,-12,W),(300,100,40,8,W),(480,128,50,-6,W),(680,96,42,12,W),(860,126,48,-10,W),(1040,100,44,6,W),(1160,130,36,-8,W),(60,70,22,-10,IN),(560,40,24,6,IN),(960,36,22,-6,IN)]))
mb=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#23262E"/><stop offset="1" stop-color="#0D0F13"/></linearGradient></defs><rect width="1200" height="150" fill="url(#g)"/><rect x="6" y="6" width="1188" height="138" fill="none" stroke="{SV}" stroke-width="1.5" opacity=".7"/>'+"".join(f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{key(SV,1.8)}</g>' for x,y,r,s in [(160,86,-45,2.6),(470,70,40,2.2),(760,88,-40,2.8),(1040,66,35,2.4),(330,118,20,1.2),(930,120,-25,1.2)])+'</svg>'
# tiles
yt=f'<svg xmlns="http://www.w3.org/2000/svg" width="170" height="150" viewBox="0 0 170 150">{trio(85,78,20,R,"none")}</svg>'
kt=f'<svg xmlns="http://www.w3.org/2000/svg" width="150" height="110" viewBox="0 0 150 110">{fan(40,50,26,-10,IN)}{fan(115,95,26,-10,IN)}</svg>'
mt=f'<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90"><g transform="translate(24 40) rotate(-45)">{key(SV)}</g><g transform="translate(68 80) rotate(-45) scale(.8)">{key(SV)}</g></svg>'
css='''
body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-repeat:repeat}
body[data-v=video] .mast::before{content:"";display:block;grid-column:1/-1;height:128px;border-radius:16px;background:var(--banner) center/cover no-repeat;border:1px solid var(--line)}
:root[data-book="kiso"]{--accent:#2F55A4;--accent-ink:#fff;--accent-soft:#DDE6F6;--banner:%(kb)s}
:root[data-book="kiso"] body::after{background-image:%(kt)s;background-size:150px 110px;opacity:.10}
:root[data-book="yuki"]{--accent:#B8372C;--accent-ink:#fff;--accent-soft:#F6DDD8;--banner:%(yb)s}
:root[data-book="yuki"] body::after{background-image:%(yt)s;background-size:170px 150px;opacity:.12}
:root[data-book="muki"]{--bg:#121419;--surface:#1A1D24;--ink:#E7E9ED;--muted:#9AA1AC;--line:#2E333C;--grid:#1F232A;--accent:#C3CAD6;--accent-ink:#101217;--accent-soft:#262B34;color-scheme:dark;--banner:%(mb)s}
:root[data-book="muki"] body::after{background-image:%(mt)s;background-size:90px 90px;opacity:.14}
@media (prefers-color-scheme:dark){
:root:not([data-theme="light"])[data-book="kiso"]{--accent:#8FB0F5;--accent-ink:#0B1630;--accent-soft:#1B2A4A}
:root:not([data-theme="light"])[data-book="yuki"]{--accent:#F08A7C;--accent-ink:#2A0C08;--accent-soft:#43211C}}
:root[data-theme="dark"][data-book="kiso"]{--accent:#8FB0F5;--accent-ink:#0B1630;--accent-soft:#1B2A4A}
:root[data-theme="dark"][data-book="yuki"]{--accent:#F08A7C;--accent-ink:#2A0C08;--accent-soft:#43211C}
/* ホーム:金の縁と真珠色の円 */
.pearls{display:flex;gap:44px;justify-content:center;flex-wrap:wrap;margin:44px 0 30px}
.pearl{width:230px;height:230px;border-radius:50%%;border:9px solid transparent;cursor:pointer;font:inherit;color:#4A3A1E;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 34%% 28%%,#FFFFFF 0%%,#FBF7F1 38%%,#EFE8DD 72%%,#DDD3C4 100%%) padding-box,linear-gradient(135deg,#F7E39A 0%%,#C9A02F 32%%,#F3DC8B 55%%,#A87F1C 80%%,#E9CF76 100%%) border-box;
 box-shadow:0 10px 26px rgba(120,90,20,.25),inset 0 0 0 3px rgba(255,255,255,.7),inset 0 -10px 22px rgba(160,130,70,.18);transition:transform .15s,box-shadow .15s}
.pearl:hover{transform:translateY(-4px);box-shadow:0 16px 32px rgba(120,90,20,.32),inset 0 0 0 3px rgba(255,255,255,.7),inset 0 -10px 22px rgba(160,130,70,.18)}
.pearl span{font-family:var(--serif);font-size:32px;font-weight:700;letter-spacing:.08em}
'''%{'kb':uri(kb),'yb':uri(yb),'mb':uri(mb),'kt':uri(kt),'yt':uri(yt),'mt':uri(mt)}
open('part_theme.css','w').write(css)
for n,s in (('banner_yuki',yb),('banner_kiso',kb),('banner_muki',mb)):open('/home/claude/design/'+n+'.svg','w').write(s)

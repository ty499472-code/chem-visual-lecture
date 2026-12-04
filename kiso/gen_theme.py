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
def spiral(cx,cy,R,turns,rot,col,sw):
    pts=[];n=int(turns*40)
    for i in range(n+1):
        t=i/n;a=math.radians(rot)+t*turns*2*math.pi;r=R*(0.08+0.92*t)
        pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    d="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
def swirl(cx,cy,R,rot,c1,c2):
    return spiral(cx,cy,R,2.4,rot,c1,R*.17)+spiral(cx,cy,R*.62,1.6,rot+40,c2,R*.1)
SKY="#CFE4F3";B1="#7FB0D6";B2="#3F7DB4"
kb=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMid slice"><rect width="1200" height="150" fill="{SKY}"/>'+"".join(swirl(x,y,r,rot,B1,B2) for x,y,r,rot in [(150,78,62,0),(430,70,54,120),(700,82,66,240),(980,66,58,60),(1170,100,40,180)])+'</svg>'
def teeth(n,x0,y0,dx,dy,col,ang):
    o=""
    for i in range(n):
        x=x0+dx*i;y=y0+dy*i;o+=f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang})"><rect x="-1" y="{-7 if i%2==0 else 0}" width="11" height="7" rx="2.2" fill="{col}"/></g>'
    return o
def prism(cx,cy,s,col=SV):
    return f'<g transform="translate({cx} {cy}) scale({s})"><path d="M0 -50 L46 30 L-46 30Z" fill="rgba(200,215,235,.18)" stroke="{col}" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -50 L10 30" stroke="{col}" opacity=".4" stroke-width="1"/></g>'
rb=["#FF5A5A","#FFA23C","#FFE04A","#58D27A","#4AA8FF","#9B6CFF"]
fan_="".join(f'<path d="M868 80 L1200 {32+i*17} L1200 {46+i*17}Z" fill="{c}" opacity=".78"/>' for i,c in enumerate(rb))
mb=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#23262E"/><stop offset="1" stop-color="#0D0F13"/></linearGradient><linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F6FA"/><stop offset=".5" stop-color="#B7BFCC"/><stop offset="1" stop-color="#7C8594"/></linearGradient></defs>'
 f'<rect width="1200" height="150" fill="url(#g)"/><rect x="6" y="6" width="1188" height="138" fill="none" stroke="{SV}" stroke-width="1.5" opacity=".6"/>'
 f'<rect y="56" width="560" height="38" fill="#262A33"/><rect y="70" width="560" height="10" fill="#0E1014"/>'
 +teeth(52,6,76,10.5,0,"url(#sv)",0)+
 f'<path d="M552 56 L1200 6 L1200 20 L560 70Z" fill="#262A33"/><path d="M552 94 L1200 144 L1200 130 L560 80Z" fill="#262A33"/>'
 +teeth(30,566,70,20.6,-1.55,"url(#sv)",-4)+teeth(30,566,86,20.6,1.55,"url(#sv)",4)+
 f'<rect x="520" y="60" width="44" height="30" rx="8" fill="url(#sv)" stroke="#5C6472" stroke-width="1.5"/><circle cx="542" cy="75" r="6" fill="#121419"/><path d="M542 90 v22" stroke="url(#sv)" stroke-width="5" stroke-linecap="round"/><circle cx="542" cy="116" r="8" fill="none" stroke="url(#sv)" stroke-width="3.5"/>'
 f'<path d="M564 76 L812 84" stroke="#fff" stroke-width="4" opacity=".9"/>{fan_}{prism(840,78,1.15)}</svg>')
# tiles
yt=f'<svg xmlns="http://www.w3.org/2000/svg" width="170" height="150" viewBox="0 0 170 150">{trio(85,78,20,R,"none")}</svg>'
kt=f'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="260" viewBox="0 0 340 260">{swirl(95,85,70,0,B2,B2)}{swirl(250,185,58,150,B2,B2)}</svg>'
mt=f'<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="0 0 110 110"><g fill="{SV}">'+"".join(f'<rect x="{18 if i%2==0 else 24}" y="{8+i*11}" width="8" height="6" rx="2"/>' for i in range(9))+f'</g><path d="M74 28 L96 66 L52 66Z" fill="none" stroke="{SV}" stroke-width="1.6" stroke-linejoin="round"/><path d="M96 66 L110 62 M96 70 L110 72" stroke="{SV}" stroke-width="1.4" opacity=".6"/></svg>'
css='''
body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-repeat:repeat}
body[data-v=video] .mast::before{content:"";display:block;grid-column:1/-1;height:128px;border-radius:16px;background:var(--banner) center/cover no-repeat;border:1px solid var(--line)}
:root[data-book="kiso"]{--accent:#2C6AA6;--accent-ink:#fff;--accent-soft:#DCEBF6;--banner:%(kb)s}
:root[data-book="kiso"] body::after{background-image:%(kt)s;background-size:340px 260px;opacity:.13}
:root[data-book="yuki"]{--accent:#B8372C;--accent-ink:#fff;--accent-soft:#F6DDD8;--banner:%(yb)s}
:root[data-book="yuki"] body::after{background-image:%(yt)s;background-size:170px 150px;opacity:.12}
:root[data-book="muki"]{--bg:#121419;--surface:#1A1D24;--ink:#E7E9ED;--muted:#9AA1AC;--line:#2E333C;--grid:#1F232A;--accent:#C3CAD6;--accent-ink:#101217;--accent-soft:#262B34;color-scheme:dark;--banner:%(mb)s}
:root[data-book="muki"] body::after{background-image:%(mt)s;background-size:110px 110px;opacity:.15}
@media (prefers-color-scheme:dark){
:root:not([data-theme="light"])[data-book="kiso"]{--accent:#8FB0F5;--accent-ink:#0B1630;--accent-soft:#1B2A4A}
:root:not([data-theme="light"])[data-book="yuki"]{--accent:#F08A7C;--accent-ink:#2A0C08;--accent-soft:#43211C}}
:root[data-theme="dark"][data-book="kiso"]{--accent:#8FB0F5;--accent-ink:#0B1630;--accent-soft:#1B2A4A}
:root[data-theme="dark"][data-book="yuki"]{--accent:#F08A7C;--accent-ink:#2A0C08;--accent-soft:#43211C}
/* ホーム:金の縁と真珠色の円 */\nh1.logo{margin:6px auto 0;width:min(100%%,500px);aspect-ratio:1000/410;background:%(lg)s center/contain no-repeat;font-size:0;color:transparent}\n.mast:has(h1.logo){grid-template-columns:1fr;text-align:center}.mast:has(h1.logo) .lead{margin-inline:auto}
.pearls{display:flex;gap:44px;justify-content:center;flex-wrap:wrap;margin:44px 0 30px}
.pearl{width:230px;height:230px;border-radius:50%%;border:9px solid transparent;cursor:pointer;font:inherit;color:#4A3A1E;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 34%% 28%%,#FFFFFF 0%%,#FBF7F1 38%%,#EFE8DD 72%%,#DDD3C4 100%%) padding-box,linear-gradient(135deg,#F7E39A 0%%,#C9A02F 32%%,#F3DC8B 55%%,#A87F1C 80%%,#E9CF76 100%%) border-box;
 box-shadow:0 10px 26px rgba(120,90,20,.25),inset 0 0 0 3px rgba(255,255,255,.7),inset 0 -10px 22px rgba(160,130,70,.18);transition:transform .15s,box-shadow .15s}
.pearl:hover{transform:translateY(-4px);box-shadow:0 16px 32px rgba(120,90,20,.32),inset 0 0 0 3px rgba(255,255,255,.7),inset 0 -10px 22px rgba(160,130,70,.18)}
.pearl span{font-family:var(--serif);font-size:32px;font-weight:700;letter-spacing:.08em}
'''%{'kb':uri(kb),'yb':uri(yb),'mb':uri(mb),'kt':uri(kt),'yt':uri(yt),'mt':uri(mt),'lg':uri(open('/home/claude/design/logo.svg').read())}
open('part_theme.css','w').write(css)
for n,s in (('banner_yuki',yb),('banner_kiso',kb),('banner_muki',mb)):open('/home/claude/design/'+n+'.svg','w').write(s)

from fontTools.ttLib import TTCollection
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import glob
f=None
for p in ['/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc','/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc','/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc']:
    try:
        c=TTCollection(p)
        for ft in c.fonts:
            n=str(ft['name'].getDebugName(1))
            if 'JP' in n: f=ft;break
        if f:break
    except Exception as e: pass
gs=f.getGlyphSet();cm=f.getBestCmap();upm=f['head'].unitsPerEm
def text(s,x,y,size,skew=-0.16,gap=0):
    d="";sc=size/upm
    for ch in s:
        g=cm[ord(ch)];pen=SVGPathPen(gs)
        tp=TransformPen(pen,(sc,0,skew*sc*-1,-sc,x,y))  # y flip + skew
        gs[g].draw(tp);d+=pen.getCommands()
        x+=gs[g].width*sc+gap
    return d,x
d1,e1=text("化学",215,300,300,gap=-6)
d2,e2=text("ビジュアル講義",178,425,94,gap=4)

def text(s,x,y,size,skew=0,gap=0):
    d="";sc=size/upm
    for ch in s:
        g=cm[ord(ch)];pen=SVGPathPen(gs)
        tp=TransformPen(pen,(sc,0,0,-sc,x,y));gs[g].draw(tp);d+=pen.getCommands();x+=gs[g].width*sc+gap
    return d,x
def width(s,size,gap): 
    sc=size/upm;return sum(gs[cm[ord(c)]].width*sc+gap for c in s)-gap
W1=width("化学",250,30);d1,_=text("化学",500-W1/2,235,250,gap=30)
W2=width("ビジュアル講義",76,22);d2,_=text("ビジュアル講義",500-W2/2,350,76,gap=22)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410" width="1000" height="410">
<defs><linearGradient id="gd" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="700" y2="0"><stop offset="0" stop-color="#C9A24A"/><stop offset=".5" stop-color="#F2DC9B"/><stop offset="1" stop-color="#C9A24A"/></linearGradient></defs>
<rect x="6" y="6" width="988" height="398" rx="34" fill="#11191B" stroke="url(#gd)" stroke-width="4"/><rect x="18" y="18" width="964" height="374" rx="26" fill="none" stroke="#E2C171" stroke-opacity=".35" stroke-width="1.5"/>
<path d="{d1}" fill="#F3EEE3"/>
<path d="M300 268 H700" stroke="url(#gd)" stroke-width="3"/><circle cx="500" cy="268" r="6" fill="#0F1618" stroke="#E2C171" stroke-width="3"/>
<path d="{d2}" fill="#E2C171"/>
</svg>'''
open('logo.svg','w').write(svg)

from fontTools.ttLib import TTCollection
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import glob
f=None
for p in ['/usr/share/fonts/opentype/noto/NotoSerifCJK-Black.ttc','/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc','/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc']:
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
GOLD="#E9CB73"
def gem(cx,cy,s=1):
    return f'''<g transform="translate({cx} {cy}) scale({s})"><path d="M-64 14 Q-40 -2 -22 -12 L-30 8 Q-46 14 -64 14Z M64 14 Q40 -2 22 -12 L30 8 Q46 14 64 14Z" fill="url(#gd)" stroke="#8A6A1E" stroke-width="1.5"/><path d="M0 -42 L22 -8 L0 34 L-22 -8Z" fill="url(#pr)" stroke="url(#gd)" stroke-width="5"/><path d="M0 -42 L8 -8 L0 34 L-8 -8Z" fill="#fff" opacity=".35"/><path d="M-22 -8 H22" stroke="#fff" opacity=".5"/></g>'''
petals="".join(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="5" transform="rotate({r} {x} {y})" fill="#F7B7BE" opacity=".8"/>' for x,y,r in [(110,120,30),(210,60,-20),(880,90,25),(940,250,-35),(160,330,10),(820,330,40),(600,40,15)])
d1,e1=text("化学",244,262,270,gap=-6)
d2,e2=text("ビジュアル講義",178,362,92,gap=4)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410" width="1000" height="410">
<defs>
<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".5" stop-color="#D9AE3E"/><stop offset="1" stop-color="#9C7418"/></linearGradient>
<linearGradient id="pr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E0B8FF"/><stop offset=".5" stop-color="#9B4BE0"/><stop offset="1" stop-color="#5A1D9A"/></linearGradient>
<linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3261A"/><stop offset="1" stop-color="#6E0F0A"/></linearGradient>
</defs>
<path d="{d1}" fill="none" stroke="url(#gd)" stroke-width="18" stroke-linejoin="round"/><path d="{d2}" fill="none" stroke="url(#gd)" stroke-width="10" stroke-linejoin="round"/>
<path d="{d1}" fill="url(#rd)"/><path d="{d2}" fill="url(#rd)"/>
{gem(500,392,.5)}
</svg>'''
open('logo.svg','w').write(svg)

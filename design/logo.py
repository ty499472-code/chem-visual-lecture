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
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 480" width="1000" height="480">
<defs>
<radialGradient id="mn" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFF8DE"/><stop offset=".6" stop-color="#F0DFA6"/><stop offset="1" stop-color="#CDB57A"/></radialGradient>
<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".5" stop-color="#D9AE3E"/><stop offset="1" stop-color="#9C7418"/></linearGradient>
<linearGradient id="pr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E0B8FF"/><stop offset=".5" stop-color="#9B4BE0"/><stop offset="1" stop-color="#5A1D9A"/></linearGradient>
<filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter>
<filter id="tex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="4" seed="9" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 .6  0 0 0 0 .08  0 0 0 0 .05  0 0 0 1.4 -.35" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>
<filter id="smoke" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70"/><feGaussianBlur stdDeviation="5"/></filter>
<filter id="moonf"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .25  0 0 0 .9 -.35" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in" result="c"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="c"/></feMerge></filter>
</defs>
<g filter="url(#smoke)" opacity=".75"><ellipse cx="250" cy="150" rx="200" ry="38" fill="#8B7AA8"/><ellipse cx="780" cy="140" rx="190" ry="36" fill="#9A86B4"/><ellipse cx="200" cy="360" rx="190" ry="30" fill="#8B7AA8"/><ellipse cx="820" cy="372" rx="180" ry="30" fill="#7E6D9E"/><ellipse cx="520" cy="440" rx="260" ry="26" fill="#9A86B4"/></g>
<circle cx="500" cy="170" r="150" fill="none" stroke="#6C5A8C" stroke-width="14" opacity=".35" stroke-dasharray="520 420"/>
<circle cx="500" cy="170" r="135" fill="url(#mn)" filter="url(#moonf)"/>
{petals}
<g filter="url(#rough)"><path d="{d1}" fill="none" stroke="{GOLD}" stroke-width="16" stroke-linejoin="round"/><path d="{d2}" fill="none" stroke="{GOLD}" stroke-width="9" stroke-linejoin="round"/>
<path d="{d1}" fill="#7E160E"/><path d="{d2}" fill="#7E160E"/><path d="{d1}" fill="#fff" filter="url(#tex)"/><path d="{d2}" fill="#fff" filter="url(#tex)"/>
<path d="{d1}" fill="none" stroke="#F7E2A2" stroke-width="2"/><path d="{d2}" fill="none" stroke="#F7E2A2" stroke-width="1.4"/></g>
{gem(500,452,.55)}
</svg>'''
open('logo.svg','w').write(svg)

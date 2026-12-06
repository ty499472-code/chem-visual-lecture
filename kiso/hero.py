import math,random
random.seed(4)
OL="#1B1F3A"
def head(skin,hair,hs,eye="#2B3A67",mouth="smile",extra=""):
    h=f'<g stroke="{OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'
    # back hair
    if hs=="bob": h+=f'<path d="M-30 -2 Q-34 -58 0 -62 Q34 -58 30 -2 Q30 12 22 14 L-22 14 Q-30 12 -30 -2Z" fill="{hair}"/>'
    if hs=="buns": h+=f'<circle cx="-30" cy="-50" r="13" fill="{hair}"/><circle cx="30" cy="-50" r="13" fill="{hair}"/>'
    h+=f'<rect x="-6" y="18" width="12" height="14" fill="{skin}"/>'
    h+=f'<ellipse cx="0" cy="-8" rx="26" ry="28" fill="{skin}"/>'
    # front hair
    if hs=="spiky": h+=f'<path d="M-30 -14 L-34 -44 L-18 -34 L-14 -62 L0 -40 L12 -64 L18 -38 L36 -48 L30 -14 Q22 -34 0 -30 Q-18 -32 -30 -14Z" fill="{hair}"/>'
    if hs=="bob": h+=f'<path d="M-29 -10 Q-30 -48 0 -50 Q30 -48 29 -10 Q26 -30 8 -32 Q-12 -22 -29 -10Z" fill="{hair}"/>'
    if hs=="buns": h+=f'<path d="M-28 -8 Q-28 -46 0 -46 Q28 -46 28 -8 Q20 -30 2 -30 Q-18 -28 -28 -8Z" fill="{hair}"/>'
    if hs=="cap": h+=f'<path d="M-28 -16 Q-28 -50 0 -50 Q28 -50 28 -16Z" fill="{hair}"/><path d="M-4 -22 L40 -20 Q44 -14 36 -12 L-4 -14Z" fill="{hair}"/><path d="M-30 -16 Q-28 -26 -22 -30" fill="none"/>'
    h+='</g>'
    # eyes
    for ex in (-10,10):
        h+=f'<ellipse cx="{ex}" cy="-6" rx="5" ry="7" fill="{eye}" stroke="{OL}" stroke-width="2"/><circle cx="{ex+1.5}" cy="-8.5" r="2" fill="#fff"/>'
    if mouth=="smile": h+=f'<path d="M-8 8 Q0 17 8 8Z" fill="#fff" stroke="{OL}" stroke-width="2.6" stroke-linejoin="round"/>'
    else: h+=f'<ellipse cx="0" cy="10" rx="5" ry="6" fill="#B3263E" stroke="{OL}" stroke-width="2.6"/>'
    h+=f'<circle cx="-17" cy="4" r="4" fill="#FF8FA0" opacity=".55"/><circle cx="17" cy="4" r="4" fill="#FF8FA0" opacity=".55"/>'
    return h+extra
def body(coat,under,pants):
    return (f'<g stroke="{OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'
     f'<path d="M-24 32 L24 32 L30 88 L-30 88Z" fill="{pants}"/>'
     f'<path d="M-22 30 Q0 40 22 30 L26 80 L-26 80Z" fill="{under}"/>'
     f'<path d="M-24 30 L-10 30 L-8 84 L-34 92 Z" fill="{coat}"/><path d="M24 30 L10 30 L8 84 L34 92Z" fill="{coat}"/></g>')
def arm(pts,col,w=15,hand="#FFD9B8"):
    d="M"+" L".join(f"{x} {y}" for x,y in pts)
    x,y=pts[-1]
    return (f'<path d="{d}" fill="none" stroke="{OL}" stroke-width="{w+7}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{x}" cy="{y}" r="9" fill="{hand}" stroke="{OL}" stroke-width="3.5"/>')
def flask(x,y,liq,rot=0,s=1):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})" stroke="{OL}" stroke-width="3.5" stroke-linejoin="round">'
      f'<path d="M-8 -30 L-8 -10 L-24 18 Q-27 26 -18 26 L18 26 Q27 26 24 18 L8 -10 L8 -30Z" fill="#E8F8FF"/>'
      f'<path d="M-17 8 L17 8 L24 18 Q27 26 18 26 L-18 26 Q-27 26 -24 18Z" fill="{liq}"/>'
      f'<rect x="-11" y="-34" width="22" height="7" rx="3" fill="#fff"/><circle cx="-4" cy="16" r="3" fill="#fff" stroke="none" opacity=".8"/></g>')
def char(x,y,s,rot,skin,hair,hs,coat,under,pants,arms,mouth="smile",extra=""):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            +arms[0]+body(coat,under,pants)+head(skin,hair,hs,mouth=mouth,extra=extra)+arms[1]+'</g>')
SK="#FFDDBF"
def goggles():
    return f'<g stroke="{OL}" stroke-width="3"><rect x="-26" y="-34" width="52" height="9" rx="4" fill="#36C5F0"/><circle cx="-10" cy="-30" r="8" fill="#BDEBFF"/><circle cx="10" cy="-30" r="8" fill="#BDEBFF"/></g>'
def headphones():
    return f'<g stroke="{OL}" stroke-width="3.5" fill="none"><path d="M-30 -10 Q0 -64 30 -10"/></g><rect x="-35" y="-14" width="10" height="20" rx="4" fill="#FF5D73" stroke="{OL}" stroke-width="3"/><rect x="25" y="-14" width="10" height="20" rx="4" fill="#FF5D73" stroke="{OL}" stroke-width="3"/>'
def hexf(x,y,r,col,op=1,sw=0):
    p=" ".join(f"{x+r*math.cos(math.radians(60*i+30)):.1f},{y+r*math.sin(math.radians(60*i+30)):.1f}" for i in range(6))
    return f'<polygon points="{p}" fill="{col}" opacity="{op}" stroke="{OL}" stroke-width="{sw}"/>'
def building(x,y,w,h,col,roof):
    return f'<g stroke="{OL}" stroke-width="0"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}"/><path d="M{x-8} {y} L{x+w/2} {y-34} L{x+w+8} {y}Z" fill="{roof}"/>'+"".join(f'<rect x="{x+10+i*26}" y="{y+16+j*34}" width="14" height="20" fill="#FFF3B0" opacity=".85"/>' for i in range(int((w-14)//26)) for j in range(int((h-20)//34)))+'</g>'
parts=[]
parts.append('<defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2AB7F0"/><stop offset="1" stop-color="#8CE3FF"/></linearGradient>'
 '<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD83A"/><stop offset="1" stop-color="#FF9F1C"/></linearGradient>'
 '<pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.8" fill="#FFF3A6" opacity=".8"/></pattern>'
 '<clipPath id="rc"><rect width="1000" height="420" rx="26"/></clipPath></defs><g clip-path="url(#rc)">')
parts.append('<rect width="1000" height="420" fill="url(#sky)"/>')
# burst
for i in range(14):
    a=math.radians(i*360/14+7);a2=math.radians(i*360/14+7+12)
    parts.append(f'<path d="M690 230 L{690+900*math.cos(a):.0f} {230+900*math.sin(a):.0f} L{690+900*math.cos(a2):.0f} {230+900*math.sin(a2):.0f}Z" fill="#fff" opacity=".13"/>')
# left yellow town
parts.append('<path d="M0 0 H420 L330 420 H0Z" fill="url(#gl)"/><path d="M0 0 H420 L330 420 H0Z" fill="url(#dots)"/>')
parts.append(building(20,210,150,230,"#FFB326","#F08A00")+building(180,260,120,170,"#FFC83D","#F59E0B")+building(-30,120,90,120,"#FFA41B","#E37B00"))
for k in range(4):
    parts.append(f'<path d="M{60+k*70} 0 Q{150+k*40} 60 {260+k*30} 28" fill="none" stroke="#C97800" stroke-width="2.4" opacity=".7"/>')
parts.append('<rect x="272" y="0" width="7" height="190" fill="#C97800" opacity=".75"/><rect x="250" y="40" width="52" height="6" fill="#C97800" opacity=".75"/>')
# floating hexes & symbols
for (x,y,r,c,o) in [(455,60,26,"#FFFFFF",.35),(930,50,22,"#FFD83A",.9),(985,170,16,"#fff",.4),(600,36,14,"#FF5D73",.9),(470,330,18,"#FFD83A",.85),(390,170,13,"#fff",.5)]:
    parts.append(hexf(x,y,r,c,o,3 if o>.8 else 0))
for (x,y,t,c) in [(560,90,"H","#fff"),(905,300,"O","#FFE45E"),(520,215,"C","#fff"),(960,110,"N","#fff"),(430,262,"Na","#FFE45E")]:
    parts.append(f'<text x="{x}" y="{y}" font-family="Georgia,serif" font-weight="900" font-size="30" fill="{c}" stroke="{OL}" stroke-width="5" paint-order="stroke" transform="rotate(-8 {x} {y})">{t}</text>')
# characters: back to front
# D floating boy (upper right), rotated
armsD=(arm([(-24,40),(-62,10),(-78,-14)],"#2E3B72"),arm([(24,40),(60,58),(86,50)],"#2E3B72"))
parts.append(char(820,118,.8,-18,SK,"#27B39A","spiky","#fff","#2E3B72","#233057",armsD,"open",extra=headphones()))
# C pink buns girl right
armsC=(arm([(-24,40),(-50,70),(-44,100)],"#FFFFFF"),arm([(24,40),(60,30),(80,0)],"#fff"))
parts.append(char(905,254,1,6,SK,"#FF7BAC","buns","#FFD23F","#fff","#3A3560",armsC)+flask(978,224,"#B66BFF",12,.85))
# B purple bob girl left
armsB=(arm([(-24,40),(-52,58),(-58,32)],"#fff"),arm([(24,40),(54,34),(70,6)],"#fff"))
parts.append(char(545,268,1.05,-6,SK,"#8E5CF0","bob","#fff","#2E3B72","#233057",armsB,"open")+flask(614,246,"#47E08A",-14,1))
# A hero center big
armsA=(arm([(-24,40),(-58,22),(-92,-6)],"#fff",17),arm([(24,40),(62,66),(96,88)],"#fff",17))
parts.append(char(715,272,1.45,-9,SK,"#FF8A1F","spiky","#fff","#2E3B72","#233057",armsA,"open",extra=goggles())+flask(846,250,"#FF4F7B",20,1.15))
parts.append('</g>')
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420">'+"".join(parts)+'</svg>'
open('hero.svg','w').write(svg)

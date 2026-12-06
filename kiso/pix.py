import math,numpy as np
from PIL import Image,ImageDraw
W,H=320,134
OL=(26,21,48)
def hx(s):s=s.lstrip('#');return tuple(int(s[i:i+2],16) for i in (0,2,4))
def pal(b,sh,li):return (hx(b),hx(sh),hx(li))
SKIN=pal("#F7CBA6","#DB9A7C","#FFE6D0")
WHITE=pal("#F4F6FA","#B9C2DA","#FFFFFF")
NAVY=pal("#2D3A78","#1B2350","#4A5CA8")
canvas=np.zeros((H,W,3),np.uint8)
# ---------- background
bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0
def lerp(a,b,t):return tuple(a[i]+(b[i]-a[i])*t for i in range(3))
c1,c2=hx("#1FA3EC"),hx("#A6E9FF")
for y in range(H):
    for x in range(W):
        t=(x/W*0.55+y/H*0.45)
        # 5 band dithered quantisation
        q=t*5;i=int(q);f=q-i
        col=lerp(c1,c2,min(1,(i+(1 if f>bay[y%4][x%4] else 0))/5))
        canvas[y,x]=[int(v) for v in col]
img=Image.fromarray(canvas)
d=ImageDraw.Draw(img)
# sun rays
cx,cy=215,70
for i in range(16):
    a=math.radians(i*360/16+4);a2=math.radians(i*360/16+4+11)
    d.polygon([(cx,cy),(cx+400*math.cos(a),cy+400*math.sin(a)),(cx+400*math.cos(a2),cy+400*math.sin(a2))],fill=None)
arr=np.array(img)
ray=Image.new("L",(W,H),0);rd=ImageDraw.Draw(ray)
for i in range(16):
    a=math.radians(i*360/16+4);a2=math.radians(i*360/16+4+11)
    rd.polygon([(cx,cy),(cx+400*math.cos(a),cy+400*math.sin(a)),(cx+400*math.cos(a2),cy+400*math.sin(a2))],fill=255)
rm=np.array(ray)>0
arr[rm]=(arr[rm]*0.84+255*0.16).astype(np.uint8)
# yellow town (left)
town=Image.new("L",(W,H),0);td=ImageDraw.Draw(town)
td.polygon([(0,0),(140,0),(104,H),(0,H)],fill=255)
tm=np.array(town)>0
Y1,Y2=hx("#FFD93D"),hx("#FF9A1F")
for y in range(H):
    for x in range(W):
        if tm[y,x]:
            t=y/H*0.9+x/140*0.1
            arr[y,x]=Y1 if t<0.35+bay[y%4][x%4]*0.3 else hx("#FFC02B")
            if (x%3==0 and y%3==0) and t>0.2:arr[y,x]=Y2
img=Image.fromarray(arr);d=ImageDraw.Draw(img)
def bld(x,y,w,h,c,roof):
    d.rectangle([x,y,x+w,y+h],fill=hx(c))
    d.polygon([(x-3,y),(x+w//2,y-11),(x+w+3,y)],fill=hx(roof))
    for i in range(0,w-6,9):
        for j in range(5,h-6,12):
            d.rectangle([x+4+i,y+j,x+7+i,y+j+6],fill=hx("#FFF3B8"))
bld(8,62,52,80,"#F59A12","#C46A00");bld(64,82,40,60,"#FFB52E","#DB8000");bld(-10,30,30,40,"#E88708","#B35A00")
d.rectangle([92,0,94,70],fill=hx("#B86A00"));d.rectangle([84,14,102,15],fill=hx("#B86A00"))
for k in range(4):
    pts=[(10+k*22+t*3,2+math.sin(t/4+k)*5+t*0.6) for t in range(0,24)]
    d.line(pts,fill=hx("#B86A00"),width=1)
img=img.convert("RGB")
# ---------- sprite system
def items(x):
    if isinstance(x,tuple) and x and isinstance(x[0],str):yield x
    elif isinstance(x,list) and x and isinstance(x[0],tuple) and not isinstance(x[0][0],str):yield x
    elif isinstance(x,list):
        for y in x:yield from items(y)
def mk(polys):
    m=Image.new("L",(W,H),0);dd=ImageDraw.Draw(m)
    for p in items(polys):
        if p[0]=="c":dd.ellipse([p[1]-p[3],p[2]-p[3],p[1]+p[3],p[2]+p[3]],fill=255)
        elif p[0]=="e":dd.ellipse([p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]],fill=255)
        else:dd.polygon(p,fill=255)
    return np.array(m)>0
def shift(m,dx,dy):
    o=np.zeros_like(m)
    ys=slice(max(dy,0),H+min(dy,0));yd=slice(max(-dy,0),H+min(-dy,0))
    xs=slice(max(dx,0),W+min(dx,0));xd=slice(max(-dx,0),W+min(-dx,0))
    o[ys,xs]=m[yd,xd];return o
def dil(m):return m|shift(m,1,0)|shift(m,-1,0)|shift(m,0,1)|shift(m,0,-1)
A=np.array(img)
def paint(polys,p,outline=True,shade=True):
    m=mk(polys)
    if outline:A[dil(m)&~m]=OL
    A[m]=p[0]
    if shade:
        sh=m&~shift(m,-2,-2)   # pixel whose (+2,+2) neighbour lies outside
        sh=m&~shift(m,-1,-1)&False|(m&~shift(m,-2,-2))
        li=m&~shift(m,1,1)
        A[sh&m]=p[1];A[li]=p[2]
    return m
def solid(polys,col):
    m=mk(polys);A[m]=col;return m
# ---------- geometry helpers (with transform)
class T:
    def __init__(s,x,y,sc,rot):s.x,s.y,s.sc=x,y,sc;s.r=math.radians(rot)
    def p(s,px,py):
        c,si=math.cos(s.r),math.sin(s.r);return (s.x+(px*c-py*si)*s.sc,s.y+(px*si+py*c)*s.sc)
    def poly(s,pts):return [s.p(*q) for q in pts]
    def cap(s,a,b,wa,wb):
        (x1,y1),(x2,y2)=s.p(*a),s.p(*b);dx,dy=x2-x1,y2-y1;L=math.hypot(dx,dy) or 1;nx,ny=-dy/L,dx/L
        ra,rb=wa*s.sc/2,wb*s.sc/2
        return [[(x1+nx*ra,y1+ny*ra),(x2+nx*rb,y2+ny*rb),(x2-nx*rb,y2-ny*rb),(x1-nx*ra,y1-ny*ra)],("c",x1,y1,ra),("c",x2,y2,rb)]
    def ell(s,c,rx,ry,n=18,rot=0):
        pts=[];cr,sr=math.cos(math.radians(rot)),math.sin(math.radians(rot))
        for i in range(n):
            a=2*math.pi*i/n;ex,ey=rx*math.cos(a),ry*math.sin(a);pts.append((c[0]+ex*cr-ey*sr,c[1]+ex*sr+ey*cr))
        return s.poly(pts)
def hand(t,pos,ang,size=1.0,open_=True):
    # palm + fingers fan
    out=[]
    out.append(t.ell(pos,3.4*size,3.8*size,12))
    if open_:
        for k,a in enumerate([-40,-15,10,35,-85]):
            aa=math.radians(ang+a);L=(5.2 if k<4 else 3.6)*size
            e=(pos[0]+math.cos(aa)*L,pos[1]+math.sin(aa)*L)
            out+=t.cap(pos,e,2.2*size,1.6*size)
    return out
def head(t,hair,skin=SKIN,eye=hx("#2A3E8F"),mouth="smile",style="spiky",accessory=None,facing=0):
    parts=[]
    # back hair
    if style=="long":parts.append((t.poly([(-10,-9),(-11,10),(-9,26),(0,28),(9,26),(11,10),(10,-9),(0,-14)]),hair,True))
    if style=="buns":
        parts.append(([("c",*t.p(-10,-13),4.5*t.sc)] if False else [t.ell((-10,-13),4.2,4.2,12),t.ell((10,-13),4.2,4.2,12)],hair,True))
    parts.append(([[t.p(-3,6),t.p(3,6),t.p(3,13),t.p(-3,13)]],SKIN,True))
    face=t.poly([(-8.5,-5),(-8,3),(-5,9),(0,11),(5,9),(8,3),(8.5,-5),(6,-10),(0,-12),(-6,-10)])
    parts.append(([face],skin,True))
    # fringe
    if style=="spiky":
        parts.append(([t.poly([(-10,-1),(-12,-11),(-8,-15),(-9,-20),(-3,-16),(0,-23),(3,-16),(8,-21),(9,-15),(13,-12),(11,-1),(8,-8),(3,-5),(0,-9),(-3,-5),(-6,-9)])],hair,True))
    if style=="long":
        parts.append(([t.poly([(-10,2),(-11,-10),(-6,-15),(0,-17),(6,-15),(11,-10),(10,2),(7,-7),(2,-9),(-2,-4),(-7,-8)])],hair,True))
    if style=="buns":
        parts.append(([t.poly([(-9,-1),(-10,-10),(-5,-14),(0,-15),(5,-14),(10,-10),(9,-1),(6,-8),(1,-9),(-1,-5),(-6,-8)])],hair,True))
    if style=="bob":
        parts.append(([t.poly([(-11,8),(-12,-8),(-7,-15),(0,-17),(7,-15),(12,-8),(11,8),(8,2),(7,-7),(2,-9),(-1,-4),(-7,-8),(-8,2)])],hair,True))
    # eyes
    for ex in (-4,4):
        px,py=t.p(ex,-1)
        parts.append(([t.ell((ex,-0.3),1.9,2.6,10)],eye,False))
        parts.append(([t.poly([(ex-2.5,-2.5),(ex+2.5,-2.5),(ex+2.5,-1.7),(ex-2.5,-1.7)])],OL,False))
    for ex in (-4,4):
        parts.append(([t.ell((ex+0.6,-0.8),0.6,0.7,6)],(255,255,255),False))
    if mouth=="open":parts.append(([t.poly([(-2.6,4.6),(2.6,4.6),(1.7,7.8),(-1.7,7.8)])],hx("#8B1E3A"),False));parts.append(([t.poly([(-2.2,4.6),(2.2,4.6),(2.0,5.6),(-2.0,5.6)])],(255,255,255),False))
    else:parts.append(([t.poly([(-2,5.2),(2,5.2),(1,6.6),(-1,6.6)])],hx("#9A2A45"),False))
    parts.append(([t.ell((-6,3),1.4,0.9,8),t.ell((6,3),1.4,0.9,8)],hx("#F59A9A"),False))
    if accessory:parts+=accessory
    return parts
def render(parts):
    for polys,p,*rest in parts:
        o=rest[0] if rest else True
        if isinstance(p[0],int):solid(polys,p)
        else:paint(polys,p,outline=o)
def hair_hi(t,hair,pts):return ([t.poly(pts)],hair,False)

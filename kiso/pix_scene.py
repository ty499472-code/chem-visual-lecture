from pix import *
HAIR_O=pal("#F2761C","#B94A0A","#FFB05A")
HAIR_P=pal("#8A5CF0","#5A33B0","#B99BFF")
HAIR_T=pal("#1FB59A","#0B7F6D","#6EE8CF")
HAIR_K=pal("#FF74A8","#C93E78","#FFB0CE")
CORAL=pal("#FF5D73","#C42C48","#FF93A2")
YEL=pal("#FFD23F","#D49A12","#FFEB8C")
GRN=pal("#3FCB86","#1E8E58","#8FF0BE")
def torso(t,coat,under,tie=None):
    P=[]
    P.append((t.poly([(-10,15),(10,15),(11,70),(-11,70)]),under,True))
    if tie:P.append((t.poly([(-2,16),(2,16),(3,34),(0,38),(-3,34)]),tie,False))
    P.append((t.poly([(-13,15),(-4,15),(-3,40),(-6,72),(-19,72),(-15,38)]),coat,True))
    P.append((t.poly([(13,15),(4,15),(3,40),(6,72),(19,72),(15,38)]),coat,True))
    return P
def arm(t,pts,sleeve,w=(7.5,6.2),hand_ang=0,op=True):
    sp=[]
    for i in range(len(pts)-1):
        a=w[0]+(w[1]-w[0])*i/(len(pts)-1);b=w[0]+(w[1]-w[0])*(i+1)/(len(pts)-1)
        sp+=t.cap(pts[i],pts[i+1],a,b)
    return [(sp,sleeve,True),(hand(t,pts[-1],hand_ang,1.0,op),SKIN,True)]
def flask(t,pos,liq,rot=0,sc=1.0):
    u=T(*t.p(*pos),t.sc*sc,math.degrees(t.r)+rot)
    return [(u.poly([(-2.2,-9),(2.2,-9),(2.2,-3),(7.5,6),(6,8),(-6,8),(-7.5,6),(-2.2,-3)]),pal("#DDF5FF","#9CC6E0","#FFFFFF"),True),
            (u.poly([(-5,2),(5,2),(7.2,6),(6,7.6),(-6,7.6),(-7.2,6)]),liq,False),
            (u.poly([(-3,-11),(3,-11),(3,-9),(-3,-9)]),pal("#E7D6B5","#B59C6C","#FFFFFF"),True)]
def goggles(t):
    return [(t.poly([(-9.5,-9),(9.5,-9.8),(9.8,-7.2),(-9.5,-6.4)]),pal("#3A3F66","#22264A","#5A618F"),True),
            (t.ell((-4.5,-12),3.4,3.0,10),pal("#9BE7FF","#4FB6E0","#E4FAFF"),True),(t.ell((4.5,-12.4),3.4,3.0,10),pal("#9BE7FF","#4FB6E0","#E4FAFF"),True)]
def phones(t):
    arc=[(-10.5+i*21/8,-3-11*math.sin(math.pi*i/8)-2) for i in range(9)]
    sp=[]
    for i in range(8):sp+=t.cap(arc[i],arc[i+1],2.2,2.2)
    return [(sp,pal("#2B2F55","#1A1C38","#4A4F85"),True),(t.ell((-9.6,0),2.6,4,10),CORAL,True),(t.ell((9.6,0),2.6,4,10),CORAL,True)]
t=T(190,24,.82,14)
render(arm(t,[(-11,20),(-26,14),(-40,2)],WHITE,hand_ang=-150)+arm(t,[(11,20),(27,30),(40,44)],WHITE,hand_ang=40))
render(torso(t,pal("#3FCB86","#1E8E58","#8FF0BE"),pal("#FFFFFF","#C9D0E6","#FFFFFF")))
render(head(t,HAIR_T,mouth="open",style="spiky",accessory=phones(t)))
t=T(138,54,.95,-10)
render(arm(t,[(11,20),(27,6),(32,-14)],NAVY,hand_ang=-95)+flask(t,(33,-24),GRN,10,1.1))
render(torso(t,NAVY,WHITE,tie=CORAL))
render(arm(t,[(-11,20),(-24,38),(-14,50)],NAVY,hand_ang=0,op=False))
render(head(t,HAIR_P,mouth="smile",style="long"))
t=T(288,88,1.0,8)
render(arm(t,[(-11,20),(-30,28),(-44,16)],YEL,hand_ang=-150))
render(torso(t,YEL,WHITE))
render(arm(t,[(11,20),(26,40),(14,56)],YEL,hand_ang=60,op=False)+flask(t,(10,62),pal("#C27BFF","#8A44D6","#E6C4FF"),-20,1.1))
render(head(t,HAIR_K,mouth="smile",style="buns"))
t=T(232,60,1.5,-7)
render(arm(t,[(-11,20),(-32,34),(-50,54)],WHITE,w=(8.5,7),hand_ang=140))
render(torso(t,WHITE,NAVY,tie=CORAL))
render(arm(t,[(11,20),(30,6),(42,-16)],WHITE,w=(8.5,7),hand_ang=-80)+flask(t,(45,-27),pal("#FF4F7B","#B52250","#FF9DB5"),12,1.15))
render(head(t,HAIR_O,mouth="open",style="spiky",accessory=goggles(t)))
Image.fromarray(A).resize((W*3,H*3),Image.NEAREST).save("hero_pix.png");Image.fromarray(A).save("hero_pix1x.png")

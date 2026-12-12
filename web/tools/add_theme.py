# テーマ(バナー+背景)を追加する
#   python3 web/tools/add_theme.py <バナー画像> --name 表示名 [--book all|kiso|riron|muki|yuki] [--bg 背景画像] [--id 名前]
# ・バナーは横 1800px まで(横長の画像はそのまま、縦長ぎみなら 3:1 に切り出し)で web/public/themes/<id>_b.jpg
# ・背景は --bg の画像(なければバナーの画像)をぼかして web/public/themes/<id>_g.jpg
# ・画像の明るさで、明るい本用 / 暗い本(無機)用 を自動で判定
# ・index.html の THEMES に登録(同じ id なら置きかえ)
import sys,os,re,json,argparse
from PIL import Image,ImageFilter,ImageStat
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap=argparse.ArgumentParser();ap.add_argument('banner');ap.add_argument('--name',required=True);ap.add_argument('--book',default='all')
ap.add_argument('--bg');ap.add_argument('--id');ap.add_argument('--dark',choices=['auto','yes','no'],default='auto');ap.add_argument('--bh',type=int,default=190)
a=ap.parse_args()
tid=a.id or re.sub(r'[^a-z0-9]+','',os.path.splitext(os.path.basename(a.banner))[0].lower())[:24] or 'theme'
def cover(im,w,h):
    r=max(w/im.width,h/im.height);im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
    x=(im.width-w)//2;y=(im.height-h)//2;return im.crop((x,y,x+w,y+h))
src=Image.open(a.banner).convert('RGB')
W=min(1800,src.width);H=round(src.height*W/src.width) if src.width/src.height>=2 else W//3
ban=cover(src,W,H)
L=ImageStat.Stat(ban.convert('L')).mean[0]/255
dark=(L<0.42) if a.dark=='auto' else a.dark=='yes'
gsrc=Image.open(a.bg).convert('RGB') if a.bg else src
bg=cover(gsrc,1280,720).filter(ImageFilter.GaussianBlur(3 if a.bg else 6))
D=os.path.join(R,'public','themes');os.makedirs(D,exist_ok=True)
ban.save(os.path.join(D,tid+'_b.jpg'),quality=84,optimize=True,progressive=True)
bg.save(os.path.join(D,tid+'_g.jpg'),quality=72,optimize=True,progressive=True)
f=os.path.join(R,'public','index.html');s=open(f,encoding='utf-8').read()
m=re.search(r'/\*THEMES\*/var THEMES=(\[.*?\]);/\*THEMES_END\*/',s,re.S)
T=[t for t in json.loads(m.group(1)) if t['id']!=tid]
T.append({'id':tid,'name':a.name,'book':a.book,'dark':dark,'banner':'themes/'+tid+'_b.jpg','bg':'themes/'+tid+'_g.jpg','op':0.22 if dark else 0.12,'bh':a.bh})
s=s[:m.start()]+'/*THEMES*/var THEMES='+json.dumps(T,ensure_ascii=False)+';/*THEMES_END*/'+s[m.end():]
open(f,'w',encoding='utf-8').write(s)
print('added',tid,'dark' if dark else 'light','L=%.2f'%L,'banner',ban.size,'themes',len(T))

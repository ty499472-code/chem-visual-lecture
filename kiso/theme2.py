# 有機化学=白の画像、無機化学=黒の画像 をバナーと背景に使う(chem-all.html / web / part_theme.css に同じ変更)
import re,base64
R='/home/claude/chem-visual-lecture/';T=R+'kiso/theme_img/'
def b64(f):return base64.b64encode(open(T+f,'rb').read()).decode()
def jp(f):return 'url("data:image/jpeg;base64,'+b64(f)+'")'
def patch(s):
    s=re.sub(r'\n:root\[data-book="(?:yuki|muki)"\] body\[data-v=video\] \.mast::before\{height:190px\}','',s)
    def line(book,rep):
        nonlocal s
        pat=re.compile(r'^:root\[data-book="%s"\]\{[^\n]*$'%book,re.M)
        assert pat.search(s),book
        s=pat.sub(lambda m:rep,s,count=1)
    def bg(book,rep):
        nonlocal s
        pat=re.compile(r'^:root\[data-book="%s"\] body::after\{[^\n]*$'%book,re.M)
        assert pat.search(s),book+' bg'
        s=pat.sub(lambda m:rep,s,count=1)
    line('yuki',':root[data-book="yuki"]{--accent:#B8372C;--accent-ink:#fff;--accent-soft:#F6DDD8;--banner:'+jp('yuki_banner.jpg')+'}')
    bg('yuki',':root[data-book="yuki"] body::after{background-image:'+jp('yuki_bg.jpg')+';background-size:cover;background-position:center;opacity:.12}\n:root[data-book="yuki"] body[data-v=video] .mast::before{height:190px}')
    line('muki',':root[data-book="muki"]{--bg:#121419;--surface:#1A1D24;--ink:#E7E9ED;--muted:#9AA1AC;--line:#2E333C;--grid:#1F232A;--accent:#C3CAD6;--accent-ink:#101217;--accent-soft:#262B34;color-scheme:dark;--banner:'+jp('muki_banner.jpg')+'}')
    bg('muki',':root[data-book="muki"] body::after{background-image:'+jp('muki_bg.jpg')+';background-size:cover;background-position:center;opacity:.22}\n:root[data-book="muki"] body[data-v=video] .mast::before{height:190px}')
    return s
if __name__=='__main__':
    for p in (R+'kiso/part_theme.css','/home/claude/chem-all.html',R+'web/public/index.html'):
        s=open(p,encoding='utf8').read();s=patch(s);open(p,'w',encoding='utf8').write(s);print('ok',p)

# Chrome が repeating-linear-gradient を「関数型シェーディング(ShadingType 1)」で書き出すと、
# ブラウザ内の PDF 表示(pdf.js)でピンクに塗りつぶされる。同じ見た目の「タイル模様」に置きかえる。
import sys,re,pikepdf
from pikepdf import Name,Dictionary,Array
def conv(pdf,pat):
    sh=pat.get('/Shading')
    if pat.get('/PatternType')!=2 or sh is None or sh.get('/ShadingType')!=1:return None
    fn=sh.get('/Function')
    try:src=fn.read_bytes().decode('latin1')
    except Exception:return None
    m=re.search(r'dup ([\d.]+) le \{\s*0 sub pop [^}]*\}\{\s*[\d.]+ sub pop ([\d.]+) ([\d.]+) ([\d.]+)',src)
    if not m:return None
    t=float(m.group(1));c=[float(m.group(i)) for i in (2,3,4)]
    body=('%.4f %.4f %.4f rg %.5f -0.02 %.5f 1.04 re f'%(c[0],c[1],c[2],t,1-t)).encode()
    st=pikepdf.Stream(pdf,body)
    st.Type=Name.Pattern;st.PatternType=1;st.PaintType=1;st.TilingType=1
    st.BBox=Array([0,-0.02,1,1.02]);st.XStep=1;st.YStep=1;st.Resources=Dictionary()
    st.Matrix=pat.get('/Matrix') or Array([1,0,0,1,0,0])
    return st
def fix(path):
    pdf=pikepdf.open(path,allow_overwriting_input=True);n=0;done={}
    for obj in pdf.objects:
        if not isinstance(obj,(pikepdf.Dictionary,pikepdf.Stream)):continue
        try:res=obj.get('/Resources')
        except Exception:continue
        if res is None or not isinstance(res,pikepdf.Dictionary):continue
        pats=res.get('/Pattern')
        if pats is None:continue
        for k in list(pats.keys()):
            p=pats[k];key=p.objgen
            if key in done:
                if done[key] is not None:pats[k]=done[key]
                continue
            new=conv(pdf,p);done[key]=new
            if new is not None:pats[k]=new;n+=1
    if n:pdf.save(path)
    pdf.close();return n
if __name__=='__main__':
    for f in sys.argv[1:]:print(f,fix(f))

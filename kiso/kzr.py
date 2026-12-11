# 理論化学のワーク・解答を「教材」ページに出す。chem-all.html / web / part_home.js に同じ変更を入れる(何度実行しても同じ結果)
import re,os,json,base64,subprocess,glob
R='/home/claude/chem-visual-lecture/'
PD=R+'kyozai/riron/'
def key(n): return str(n).replace('補','s')
SETS=[('riron','r','理論化学'),('muki','m','無機化学'),('yuki','y','有機化学')]
def lessons(PD=PD,L='r'):
    ks=set()
    for f in glob.glob(PD+'ws'+L+'*.pdf'):
        ks.add(re.match(r'ws'+L+r'(.+)\.pdf',os.path.basename(f)).group(1))
    return sorted(ks,key=lambda k:(int(re.sub(r'\D','',k)),k.startswith('s')))
def meta_and_pack():
    local={};pack={};out=''
    for bid,L,BN in SETS:
        PDx=R+'kyozai/'+bid+'/';items=[]
        if not os.path.isdir(PDx):continue
        for k in lessons(PDx,L):
            for pre,fn,lab in ((L+'w','ws'+L,'ワーク'),(L+'a','ans'+L,'解答')):
                p=PDx+fn+k+'.pdf'
                if not os.path.exists(p):continue
                pg=int(re.search(r'Pages:\s+(\d+)',subprocess.check_output(['pdfinfo',p]).decode()).group(1))
                b=base64.b64encode(open(p,'rb').read()).decode()
                ch=[b[i:i+500000] for i in range(0,len(b),500000)]
                nm=('補'+k[1:]) if k.startswith('s') else '第'+k+'回'
                kid=pre+k
                for i,c in enumerate(ch):pack['kz%s_%d'%(kid,i)]={'d':c}
                local[kid]=b
                items.append('%s:{t:"%s %s",p:%d,c:%d,k:%s,f:%s}'%(json.dumps(kid),BN,nm,pg,len(ch),json.dumps(lab,ensure_ascii=False),json.dumps('%s_%s_%s.pdf'%(BN,nm,lab),ensure_ascii=False)))
        out+='(function(){var b=BOOKS.filter(function(x){return x.id==="%s";})[0];if(b)b.kz={'%bid+','.join(items)+'};})();'
    return out,local,pack
SHOW=r'''function kzM(n){return (BOOKS[0].kz&&BOOKS[0].kz[n])||(BOOKS[1].kz&&BOOKS[1].kz[n])||{};}
function kzSec(CH,kz,pre,all){
  return CH.map(function(c){
    var rows=c.pages.filter(function(p){return all?true:typeof p[0]==="number";});
    return '<section class="chap" style="display:block"><div class="roman">第'+c.roman+'章</div><h2 style="margin:2px 0 12px">'+esc(c.title)+'</h2>'+rows.map(function(p){
      var id=String(p[0]).replace("補","s"),m=pre?null:kz[p[0]],w=kz[pre+"w"+id],an=kz[pre+"a"+id],bt="";
      if(m)bt+='<button class="kzbtn" data-kz="'+p[0]+'">解説PDF</button>';
      if(w)bt+='<button class="kzbtn" data-kz="'+pre+'w'+id+'">ワーク(表裏1枚)</button>';
      if(an)bt+='<button class="kzbtn" data-kz="'+pre+'a'+id+'">解答</button>';
      return '<div class="kzrow"><span class="no">'+p[0]+'</span><span class="tl">'+esc(p[1])+((m||w)?'<small>'+(m?'解説('+m.p+'ページ)':'')+(m&&w?' ／ ':'')+(w?'ワーク(A4 表裏1枚 表:穴埋め 裏:類題)・解答は別紙':'')+'</small>':'')+'</span><span class="kzbts">'+(bt||'<span class="kzsoon">準備中</span>')+'</span></div>';}).join("")+'</section>';
  }).join("");
}
function showKyozai(){
  cancelAnimationFrame(S.raf);S.playing=false;S.view="kyozai";document.body.setAttribute("data-v","kyozai");
  var h='<main class="wrap"><header class="mast"><div><p class="eyebrow-h">大学受験 化学 ・ 化学基礎 / 理論化学</p><h1>教材</h1><p class="lead">各回のPDF教材です。「ワーク」は、表が穴埋めプリント、裏が類題の、A4 表裏1枚です。「解答」は別のPDFになっています。</p></div></header><div id="kzmsg" class="kzmsg"></div>';
  h+='<h2 class="kzbook" style="margin:18px 0 6px;font-size:22px">化学基礎</h2>'+kzSec(CH_K,BOOKS[0].kz||{},"",false);
  h+='<h2 class="kzbook" style="margin:28px 0 6px;font-size:22px">理論化学</h2>'+kzSec(CH_R,BOOKS[1].kz||{},"r",true);
  $("#app").innerHTML=h+'<p class="foot">ダウンロードしたPDFには、ご購入者のメールアドレスが透かしで入ります。無断での転載・再配布はご遠慮ください。</p></main>';
  window.scrollTo(0,0);
}
'''
def patch(s):
    a=s.index('function showKyozai(){');b=s.index('function kzB64')
    s=s[:a]+SHOW+s[b:]
    s=s.replace('var m=BOOKS[0].kz[n],ps=[],i;','var m=kzM(n),ps=[],i;').replace('var m=BOOKS[0].kz[n],msg=','var m=kzM(n),msg=')
    assert 'kzM(n),ps' in s and 'kzM(n),msg' in s
    return s
def rep_block(s,start,end,new):
    a=s.index(start);b=s.index(end,a)
    return s[:a]+new+s[b:]
if __name__=='__main__':
    meta,local,pack=meta_and_pack()
    # 1) part_home.js(元ファイル)
    p=R+'kiso/part_home.js';s=open(p,encoding='utf8').read()
    if 'function kzSec' not in s: open(p,'w',encoding='utf8').write(patch(s))
    # 2) プレビュー chem-all.html
    p='/home/claude/chem-all.html';s=open(p,encoding='utf8').read()
    if 'function kzSec' not in s:s=patch(s)
    mk='\n/*KZR*/'
    s=re.sub(r'\n/\*KZR\*/.*?/\*KZRend\*/','',s,flags=re.S)
    ins=mk+meta+'\nObject.assign(KZ_LOCAL,'+json.dumps(local)+');/*KZRend*/\n'
    s=s.replace('function kzM(n)',ins+'function kzM(n)',1)
    open(p,'w',encoding='utf8').write(s)
    # 3) Web
    p=R+'web/public/index.html';s=open(p,encoding='utf8').read()
    if 'function kzSec' not in s:s=patch(s)
    open(p,'w',encoding='utf8').write(s)
    p=R+'web/content/kiso.js';s=open(p,encoding='utf8').read()
    s=re.sub(r'\n/\*KZR\*/.*?/\*KZRend\*/','',s,flags=re.S)
    s+='\n/*KZR*/'+meta+'/*KZRend*/\n'
    # 資料(理論化学)
    sh=open(R+'kiso/part_l9zsiryo_r.js',encoding='utf8').read()
    s=re.sub(r'\n/\*SHR\*/.*?/\*SHRend\*/','',s,flags=re.S)
    s+='\n/*SHR*/'+sh+'/*SHRend*/\n'
    s=re.sub(r'\n/\*EXP\*/.*?/\*EXPend\*/','',s,flags=re.S)
    s+='\n/*EXP*/window.CHAL=CHAL;window.SHIRYO=SHIRYO;/*EXPend*/\n'
    open(p,'w',encoding='utf8').write(s)
    kp=R+'web/content/kyozai.pack';d=json.load(open(kp))
    for k in [k for k in d if re.match(r'kz(rw|ra|mw|ma|yw|ya)',k)]:del d[k]
    d.update(pack);json.dump(d,open(kp,'w'))
    print('KZR ok',len(local),'pdfs; pack docs',len(pack))

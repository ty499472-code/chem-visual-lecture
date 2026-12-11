# 計算ドリル(out/cd_*.pdf)を、各回のワークの後ろに、解答(out/cda_*.pdf)を解答の後ろにつなぐ。
# もとのワーク・解答は base/ に 1 回だけ保存し、毎回 base から作り直す(何度実行しても同じ結果)。
import os,re,shutil,subprocess,json,base64,glob
K='/home/claude/chem-visual-lecture/kyozai/';W='/home/claude/chem-visual-lecture/web/content/'
os.makedirs(K+'base',exist_ok=True);os.makedirs(K+'kiso',exist_ok=True)
keys=sorted(set(re.match(r'cd_(\w+)\.pdf',os.path.basename(f)).group(1) for f in glob.glob(K+'out/cd_*.pdf')))
def pdfpages(p):return int(re.search(r'Pages:\s+(\d+)',subprocess.check_output(['pdfinfo',p]).decode()).group(1))
pack=json.load(open(W+'kyozai.pack'))
def from_pack(kid,dst):
    idx=sorted(int(k.rsplit('_',1)[1]) for k in pack if re.match(r'^kz%s_\d+$'%kid,k))
    open(dst,'wb').write(base64.b64decode(''.join(pack['kz%s_%d'%(kid,i)]['d'] for i in idx)))
kiso_changed=[]
for key in keys:
    b,n=key[0],key[1:]
    if b=='k':
        fin={'ws':K+'kiso/ws%s.pdf'%n,'ans':K+'kiso/ans%s.pdf'%n}
        for t in ('ws','ans'):
            bp=K+'base/%s_k%s.pdf'%(t,n)
            if not os.path.exists(bp):
                src=K+'out/%s%s.pdf'%(t,n)
                if os.path.exists(src) and False:shutil.copy(src,bp)
                else:from_pack({'ws':'w','ans':'a'}[t]+n,bp)
        kiso_changed.append(n)
    else:
        d={'r':'riron','m':'muki','y':'yuki'}[b]
        fin={'ws':K+d+'/ws%s%s.pdf'%(b,n),'ans':K+d+'/ans%s%s.pdf'%(b,n)}
        for t in ('ws','ans'):
            bp=K+'base/%s_%s.pdf'%(t,key)
            if not os.path.exists(bp):shutil.copy(fin[t],bp)
    for t,c in (('ws','cd'),('ans','cda')):
        bp=K+'base/%s_%s.pdf'%(t,key)
        subprocess.check_call(['qpdf','--empty','--pages',bp,K+'out/%s_%s.pdf'%(c,key),'--',fin[t]])
    print(key,'ws',pdfpages(fin['ws']),'ans',pdfpages(fin['ans']))
# 化学基礎は kyozai.pack と kiso.js の目録を直接更新する
s=open(W+'kiso.js',encoding='utf8').read()
for n in kiso_changed:
    for t,kk in (('ws','w'),('ans','a')):
        p=K+'kiso/%s%s.pdf'%(t,n);b64=base64.b64encode(open(p,'rb').read()).decode();parts=[b64[i:i+500000] for i in range(0,len(b64),500000)]
        for k in [k for k in pack if re.match(r'^kz%s%s_\d+$'%(kk,n),k)]:del pack[k]
        for i,c in enumerate(parts):pack['kz%s%s_%d'%(kk,n,i)]={'d':c}
        pg=pdfpages(p)
        s,cnt=re.subn(r'("%s%s":\{t:"[^"]*",)p:\d+,c:\d+'%(kk,n),lambda m:m.group(1)+'p:%d,c:%d'%(pg,len(parts)),s)
        assert cnt==1,(kk,n)
json.dump(pack,open(W+'kyozai.pack','w'));open(W+'kiso.js','w',encoding='utf8').write(s)
print('kiso',kiso_changed)

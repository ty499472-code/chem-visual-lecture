# 生成した音声(out/*.m4a と durations.json)を、Web版に組み込む
# 使い方: python3 tts/mkaud.py <book> <captions.json> <outフォルダ>
import json,sys,os,re,shutil,subprocess
R='/home/claude/chem-visual-lecture/'
book,capf,outd=sys.argv[1:4]
def key(x):
    x=re.sub(r'<[^>]+>','',x);h=5381;b=x.encode('utf-16-le')
    for i in range(0,len(b),2):h=((h*33)&0xFFFFFFFF)^(b[i]|b[i+1]<<8)
    n=h;s=''
    while True:
        s='0123456789abcdefghijklmnopqrstuvwxyz'[n%36]+s;n//=36
        if not n:break
    return s
caps=json.load(open(capf,encoding='utf8'));dur=json.load(open(outd+'/durations.json'))
ad=R+'web/public/audio/'+book+'/';os.makedirs(ad,exist_ok=True)
mf=R+'tts/aud_'+book+'.json';M=json.load(open(mf)) if os.path.exists(mf) else {}
for c in caps:
    if c['id'] not in dur:continue
    k=key(c['text']);subprocess.run(['ffmpeg','-v','error','-y','-i',outd+'/'+c['id']+'.m4a','-ac','1','-ar','24000','-b:a','32k',ad+k+'.mp3'],check=True);M[k]=[k,dur[c['id']]]
json.dump(M,open(mf,'w'),ensure_ascii=False)
# すべての本の対応表を index.html に書き込む
A={}
for f in os.listdir(R+'tts'):
    m=re.match(r'aud_(\w+)\.json$',f)
    if m:A[m.group(1)]=json.load(open(R+'tts/'+f))
f=R+'web/public/index.html';s=open(f,encoding='utf8').read()
s=re.sub(r'/\*AUD\*/.*?/\*AUDEND\*/','/*AUD*/var AUD='+json.dumps(A,separators=(',',':'))+';/*AUDEND*/',s,count=1,flags=re.S)
open(f,'w',encoding='utf8').write(s);print(book,len(M),'files')

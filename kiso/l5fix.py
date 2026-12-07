# 第5回: 答え画面の電子殻(K殻2・L殻4)を正しく描き直し、挑戦問題(半減期)を入れる(何度でも実行可)
import re
R='/home/claude/chem-visual-lecture/'
CH=open(R+'kiso/part_l5fix.js',encoding='utf8').read()
FIGA_NEW='''figA:function(r){var s="",cx=230,cy=200,pl=function(Rr,n,off,d0){var t="",i;for(i=0;i<n;i++){var a=(off+360*i/n)*Math.PI/180;t+=edot((cx+Rr*Math.cos(a)).toFixed(1),(cy+Rr*Math.sin(a)).toFixed(1),d0+i*.15,"var(--accent)",6);}return t;};
  s+=G(r,'<circle cx="230" cy="200" r="60" style="fill:none;stroke:#7C8B90;stroke-width:1.4"/>')+pl(60,2,-45,r+.4)+G(r+1.2,'<circle cx="230" cy="200" r="90" style="fill:none;stroke:#7C8B90;stroke-width:1.4"/>')+pl(90,4,45,r+1.6);
  s+=tt(230,131,"K殻",r+.4,14,"cl")+tt(238+90,204,"L殻",r+1.6,14,"cl","start");
  return s+tt(608,170,"質量数 = 6 + 8 = 14",r+.6,20,"hv")+tt(608,206,"電子 = 陽子 = 6個",r+2,20,"hv")+tt(608,232,"(原子は電気的に中性)",r+3,15,"cl")+tt(608,268,"K殻 2個 ・ L殻 4個",r+4.2,19,"nm")+tt(608,300,"= 炭素14",r+5.4,18,"nm");}}),-1);})();'''
for pth in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(pth,encoding='utf8').read()
    # 電子殻
    for st,e in (('figA:function(r){var s="",i;for(i=0;i<6;i++){var a=(-90+60*i)','"= 炭素14",r+4,18,"nm");}}),-1);})();'),('figA:function(r){var s="",cx=230,cy=200,pl=','"= 炭素14",r+5.4,18,"nm");}}),-1);})();')):
        if st in s:
            a=s.index(st);b=s.index(e,a)+len(e);s=s[:a]+FIGA_NEW+s[b:];break
    s=s.replace('ac:"答えは質量数が14、電子が6個です。質量数は陽子と中性子の数の和です。中性の原子では電子の数は陽子の数に等しくなります。",','ac:"答えは質量数が14、電子が6個です。質量数は陽子と中性子の数の和です。中性の原子では電子の数は陽子の数に等しくなります。電子は、内側のK殻に2個、外側のL殻に4個入ります。",')
    # 挑戦問題
    s=re.sub(r'/\*L5CH\*/.*?/\*L5CHend\*/\n','',s,flags=re.S)
    i=s.index('CHAL[2]=[');j=s.index('\n];\n',i)+4
    s=s[:j]+'/*L5CH*/\n'+CH.replace('var CHAL=CHAL||{};','')+'/*L5CHend*/\n'+s[j:]
    open(pth,'w',encoding='utf8').write(s);print('l5fix',pth)

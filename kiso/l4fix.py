# 第4回の粒子(小さく・液体はゆっくり・気体は箱全体)の修正を、部品と chem-all.html / kiso.js に入れる(何度でも実行可)
import json
R='/home/claude/chem-visual-lecture/'
import re
PAIRS=json.loads(open(R+'kiso/l4fix_pairs.json',encoding='utf8').read())
RX=[
 # 熱運動: 低温・高温の比べは、次の「温度」の場面に任せる(同じ説明を2回しない)
 (r'\n  /\* 38秒〜: 同じ気体で、低温と高温 \*/\n.*?\n  \}\);\n(?=  o\+=cardR\(550,60,230,240,\.6\);)','\n'),
 (r',\[38,"同じ状態であれば、温度が高いほど、熱運動は激しくなります。"\]',''),
 (r'\{d:46,caps:\[\[0,"物質をつくる粒子','{d:40,caps:[[0,"物質をつくる粒子'),
 (r'o\+=ko\(38,q\);','o+=q;'),
 (r'o\+=ko\(38,tt\(280,288,("熱運動:  小 → 大",34,16,"hv")\)\);',r'o+=tt(280,288,\1);'),
 (r',\["同じ状態なら","高温ほど激しい",38\]',''),
 # 加熱曲線: 融解熱・蒸発熱(kJ/mol)は、まだ習っていないので出さない
 (r',\[64,"融解に必要な熱を融解熱[^"]*"\]',''),
 (r'\{d:74,caps:\[\[0,"1\.013×10⁵ Pa のもと','{d:64,caps:[[0,"1.013×10⁵ Pa のもと'),
 (r'  o\+=cardR\(630,100,150,176,64\)\+tt\(705,130,"融解熱".*?"\(水の場合\)",67,13,"mut"\);\n',''),
 # 「加える熱」の炎: 3層の炎にする
 (r'heat\+=flameIc\(x,337,\.85,"#F0A040",0,1\);','heat+=fireF(x,339,.45,"#F08A24","#F7C24A","#FFF3C4",null);'),
]

for tgt in (R+'kiso/part_l4.js',R+'kiso/part_l1c.js','/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(tgt,encoding='utf8').read();n=0
    for name,a,b in PAIRS:
        if a in s: s=s.replace(a,b);n+=1
        elif b in s: pass
        elif tgt.endswith(name): print('  (skip)',a[:40])
    for pat,rep in RX:
        s,k=re.subn(pat,rep,s,flags=re.S);n+=k
    open(tgt,'w',encoding='utf8').write(s);print('l4fix',tgt,n)

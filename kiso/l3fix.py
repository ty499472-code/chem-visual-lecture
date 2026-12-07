# 第3回の図の作り直しと語呂合わせ・資料を、chem-all.html と web/content/kiso.js に入れる(何度でも実行可)
import re,sys
R='/home/claude/chem-visual-lecture/'
fix=open(R+'kiso/part_l3fix.js',encoding='utf8').read()
HTML='''<h4 style="--c:#E8793B">炎色反応の色と語呂合わせ</h4>'''
def dot(c,t): return '<span class="cd" style="background:%s"></span>%s'%(c,t)
rows=[("Li","赤","#E0343B","リアカー","Li・赤(アカ)"),("Na","黄","#F2C200","なき","Na・黄(キ)"),("K","赤紫","#B06AB3","K村","K・紫(ムラ)"),("Cu","青緑","#1FAF9A","動力","銅(ドウ)・緑(リョク)"),("Ca","橙赤","#F08A24","借りようと","Ca・橙(トウ)"),("Sr","紅","#C2185B","するもくれない","Sr(スル)・紅(クレナイ)"),("Ba","黄緑","#9CC23A","馬力","Ba(バ)・緑(リョク)")]
t1=[["炎の色"]+[dot(r[2],r[1]) for r in rows],["語呂"]+[r[3] for r in rows],["読み方"]+[r[4].replace("・","<br>") for r in rows]]
sent=''.join('<b style="color:%s">%s</b> '%(r[2],r[3]) for r in rows)
SH1='''SHIRYO["物質の構成"]=SHIRYO["物質の構成"]||[];
SHIRYO["物質の構成"].push({t:"炎色反応の色と語呂合わせ",sub:"第3回で紹介",c:"#E8793B",
 html:SHT2("#E8793B",{},["元素","Li","Na","K","Cu","Ca","Sr","Ba"],%s,["","","","","","","",""])+
 '<p class="shn" style="font-size:1.05em">%s</p><p class="shn">炎色反応は、白金線に試料の水溶液をつけて、ガスバーナーの外炎に入れて調べる。色が元素ごとに決まっていることを利用する。</p>'});
SHIRYO["物質の構成"].push({t:"構成元素の確認のまとめ",sub:"第3回で紹介",c:"#3F7FD0",
 html:SHT2("#3F7FD0",{},["調べる元素","方法","結果"],[["炭素 C","加熱して生じた気体(CO₂)を石灰水に通す","石灰水が白濁(CaCO₃)"],["水素 H","生じた液体(H₂O)を硫酸銅(Ⅱ)無水塩につける","白 → 青(五水和物)"],["水素 H","生じた液体(H₂O)を塩化コバルト紙につける","青 → 赤"],["塩素 Cl","Cl⁻を含む水溶液に硝酸銀 AgNO₃ を加える","白色沈殿(AgCl)"],["硫黄 S","S²⁻を含む水溶液に酢酸鉛(Ⅱ)を加える","黒色沈殿(PbS)"],["金属元素","炎色反応","Li赤・Na黄・K赤紫・Cu青緑・Ca橙赤・Sr紅・Ba黄緑"]],["","","","","",""])+
''});
''' % (repr(t1).replace("'",'"') if False else __import__('json').dumps(t1,ensure_ascii=False), sent.replace("'","\\'"))
KW3='''KW_K[3]=[
 ["成分元素",1,"物質を構成している元素。炎色反応や沈殿反応などで確認する。"],
 ["炎色反応",2,"物質を炎に入れたとき、成分元素に特有の色がつく現象。"],
 ["炎色反応の色",3,"Li赤・Na黄・K赤紫・Cu青緑・Ca橙赤・Sr紅・Ba黄緑。"],
 ["炎色反応の語呂合わせ",4,"リアカー なき K村 動力 借りようと するもくれない 馬力。"],
 ["沈殿",5,"溶液中の反応で生じた、溶媒に溶けにくい固体。Cl⁻+Ag⁺→AgCl(白)。"],
 ["石灰水",6,"水酸化カルシウムの飽和水溶液。CO₂を通すと白濁(CaCO₃)。"],
 ["硫酸銅(Ⅱ)無水塩",6,"白色。水にふれると青色の五水和物になる。H₂Oの検出に使う。"],
 ["試験管の口の向き",7,"加熱するときは水平よりも下。生じた水が底に流れて割れるのを防ぐ。"],
 ["溶媒・溶質・溶液・水溶液",-1,""]
];
'''
for pth in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(pth,encoding='utf8').read()
    # 既存ブロックを除去してから入れ直す
    s=re.sub(r'/\*L3FIX\*/.*?/\*L3FIXend\*/\n','',s,flags=re.S)
    a='addHd2(L3,1,[[0,999,"成分元素"]]);'
    assert s.count(a)==1,pth
    s=s.replace(a,'/*L3FIX*/\n'+fix+'\n/*L3FIXend*/\n'+a,1)
    b='L3.splice(8,2);\nL3.splice(4,1);\n'
    assert s.count(b)==1,pth
    s=s.replace(b,b+'/*L3GORO*/L3.splice(4,0,GORO);addHd2(L3,4,[[0,999,"炎色反応の語呂合わせ"]]);\n',1) if '/*L3GORO*/' not in s else s
    i=s.index('KW_K[3]=[');j=s.index('];\n',i)+3
    s=s[:i]+KW3+s[j:]
    s=re.sub(r'/\*L3SH\*/.*?/\*L3SHend\*/\n','',s,flags=re.S)
    c='SHIRYO["物質の変化"]=['
    assert s.count(c)==1,pth
    s=s.replace(c,'/*L3SH*/\n'+SH1+'/*L3SHend*/\n'+c,1)
    open(pth,'w',encoding='utf8').write(s);print('l3fix',pth)

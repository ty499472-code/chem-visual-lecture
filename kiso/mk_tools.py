# 便利ツール: HTML を web/public/tools/ に置き(化学基礎の pack には入れない)、一覧を index.html の /*TOOLS*/ に書く
import json,os,shutil,re
d='/home/claude/chem-visual-lecture/kiso/';W='/home/claude/chem-visual-lecture/web/'
T=[("mw","式量計算ツール","化学式 → 式量 → 物質量・粒子の数・気体の体積","#E8793B","化学式を入れると式量(分子量)を計算。質量を入れると物質量に、物質量を入れると質量に換算します。"),
 ("org","有機物作成フィールド","原子をつないで有機化合物をつくる → 分子式・分子量・官能基","#3F7FD0","手の数が書かれた箱で原子を選んで置き、つなげよう。水素は自分でつけるか「残りに水素をつける」で。結合を押すと 1 → 2 → 3 本、手の数をこえると + がつきます。"),
 ("gas","気体の状態方程式ツール","PV = nRT → 圧力・体積・物質量・温度・分子量","#4FB3E8","求めたいものを選び、ほかの値を入れると計算します。容器の図は、粒子の数・速さ・体積の目安です。"),
 ("bp","溶液の温度ツール","沸点上昇・凝固点降下(Δt = K × m × i)","#E86B8A","溶媒と溶質を選んで量を入れると、沸点と凝固点がどれだけ変わるかを計算します。Δt から分子量も求められます。"),
 ("eq","平衡状態観察ツール","反応式・係数 → 平衡定数 K ⇄ 平衡の量を、容器の中の粒子で見る","#7BD389","反応式と量を入れると、平衡定数や平衡の量を計算し、容器の中で正反応と逆反応が進むようすを表示します。")]
os.makedirs(W+'public/tools',exist_ok=True)
for k,*_ in T:shutil.copy(d+'tool_%s.html'%k,W+'public/tools/%s.html'%k)
meta=json.dumps([{"f":k,"t":t,"sub":s,"c":c,"note":n} for k,t,s,c,n in T],ensure_ascii=False)
blk='/*TOOLS*/var TOOLS='+meta+';/*TOOLSEND*/\n'
h=W+'public/index.html';s=open(h,encoding='utf8').read()
if '/*TOOLS*/' in s:s=s[:s.index('/*TOOLS*/')]+s[s.index('/*TOOLSEND*/')+len('/*TOOLSEND*/')+1:]
i=s.index('/* 便利ツール:');s=s[:i]+blk+s[i:]
open(h,'w',encoding='utf8').write(s)
# 化学基礎の教材から古いツールの埋め込みを外す
f=W+'content/kiso.js';k=open(f,encoding='utf8').read()
if '/*KTOOL*/' in k:k=k[:k.index('/*KTOOL*/')]+k[k.index('/*KTOOLEND*/')+len('/*KTOOLEND*/')+1:];open(f,'w',encoding='utf8').write(k)
if os.path.exists(d+'part_ktool.js'):os.remove(d+'part_ktool.js')
print('tools',len(T))

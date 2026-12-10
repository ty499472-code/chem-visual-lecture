# 便利ツール(式量計算ツール・有機物作成フィールド)を part_ktool.js にして kiso.js に差し込む
import json,subprocess
d='/home/claude/chem-visual-lecture/kiso/'
def js(f):return json.dumps(open(d+f,encoding='utf8').read(),ensure_ascii=False).replace('</','<\\/')
out='''/* ========== 便利ツール(どの本からも使える) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
function esc(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");}
function mk(t,sub,c,note,pg){var it={t:t,sub:sub,c:c};Object.defineProperty(it,"html",{get:function(){return '<p class="shn" style="margin-top:0">'+note+'</p><iframe title="'+t+'" srcdoc="'+esc(pg)+'" style="width:100%;height:520px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';},enumerable:true});return it;}
SH["便利ツール"]=[
 mk("式量計算ツール","化学式 → 式量 → 物質量・粒子の数・気体の体積","#E8793B","化学式を入れると式量(分子量)を計算。質量を入れると物質量に、物質量を入れると質量に換算します。",'''+js('tool_mw.html')+'''),
 mk("有機物作成フィールド","原子をつないで有機化合物をつくる → 分子式・分子量・官能基","#3F7FD0","手の数が書かれた箱で原子を選んで置き、つなげよう。水素は自分でつけるか「残りに水素をつける」で。結合を押すと 1 → 2 → 3 本、手の数をこえると + がつきます。",'''+js('tool_org.html')+'''),
 mk("気体の状態方程式ツール","PV = nRT → 圧力・体積・物質量・温度・分子量","#4FB3E8","求めたいものを選び、ほかの値を入れると計算します。容器の図は、粒子の数・速さ・体積の目安です。",'''+js('tool_gas.html')+'''),
 mk("溶液の温度ツール","沸点上昇・凝固点降下(Δt = K × m × i)","#E86B8A","溶媒と溶質を選んで量を入れると、沸点と凝固点がどれだけ変わるかを計算します。Δt から分子量も求められます。",'''+js('tool_bp.html')+'''),
 mk("平衡状態観察ツール","反応式・係数 → 平衡定数 K ⇄ 平衡の量を、容器の中の粒子で見る","#7BD389","反応式と量を入れると、平衡定数や平衡の量を計算し、容器の中で正反応と逆反応が進むようすを表示します。",'''+js('tool_eq.html')+''')
];
})();
'''
open(d+'part_ktool.js','w',encoding='utf8').write(out)
print(subprocess.check_output(['python3',d+'ins_k15.py']).decode().strip(),len(out))

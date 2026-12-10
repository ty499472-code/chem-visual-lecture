# nbattle.html(中和カードバトル)を化学基礎の資料 part_kbat.js に埋め込み、ins_k15.py で kiso.js に差し込む
import json,subprocess
d='/home/claude/chem-visual-lecture/kiso/'
pg=open(d+'nbattle.html',encoding='utf8').read()
js=json.dumps(pg,ensure_ascii=False).replace('</','<\\/')
out='''/* ========== 化学基礎の資料: 中和カードバトル(CPU 対戦) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var PG='''+js+''';
function esc(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");}
var it={t:"中和カードバトル(CPU 対戦)",sub:"第15回 ・ 価数 × 濃度 × 体積 で勝負",c:"#D0453A"};
Object.defineProperty(it,"html",{get:function(){return '<p class="shn" style="margin-top:0">酸 side か 塩基 side を選んで CPU と対戦。ポイント = 価数 × 濃度 × 体積 は、H⁺(OH⁻)の物質量 [mmol] そのものです。</p><iframe title="中和カードバトル" srcdoc="'+esc(PG)+'" style="width:100%;height:1500px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';},enumerable:true});
SH["物質の変化"]=(SH["物質の変化"]||[]).concat([it]);
})();
'''
open(d+'part_kbat.js','w',encoding='utf8').write(out)
print(subprocess.check_output(['python3',d+'ins_k15.py']).decode().strip(),len(out))

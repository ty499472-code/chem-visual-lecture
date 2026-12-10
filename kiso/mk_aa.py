# アミノ酸20種の立体構造(aa_gen.py で座標 → aa_page.html に埋め込み → part_yaa.js)。有機「天然高分子」の資料
import json
d='/home/claude/chem-visual-lecture/kiso/'
pg=open(d+'aa3d.html',encoding='utf8').read()
js=json.dumps(pg,ensure_ascii=False).replace('</','<\\/')
out='''/* ========== 有機化学: アミノ酸20種の立体構造(章「天然高分子」の資料) ========== */
(function(){var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});var PG='''+js+''';
function esc(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");}
var it={t:"アミノ酸20種の立体構造",sub:"第18回 ・ 押すと回る分子模型 ・ 側鎖 R を色で",c:"#F0A04B"};
Object.defineProperty(it,"html",{get:function(){return '<p class="shn" style="margin-top:0">アミノ酸を押すと、立体構造が回りながら表示されます。ドラッグで好きな向きに回せます。</p><iframe title="アミノ酸20種の立体構造" srcdoc="'+esc(PG)+'" style="width:100%;height:560px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';},enumerable:true});
SH["天然高分子"]=(SH["天然高分子"]||[]).concat([it]);})();
'''
open(d+'part_yaa.js','w',encoding='utf8').write(out);print('aa',len(out))

# 単位格子 3D モデル: web/public/tools/cell3d.html(three.min.js も)に置き、理論「物質の状態」の資料から開く
import shutil,os
d='/home/claude/chem-visual-lecture/kiso/';W='/home/claude/chem-visual-lecture/web/'
shutil.copy(d+'cell3d.html',W+'public/tools/cell3d.html')
if not os.path.exists(W+'public/tools/three.min.js'):shutil.copy('/tmp/th/node_modules/three/build/three.min.js',W+'public/tools/three.min.js')
out='''/* ========== 理論化学: 単位格子 3D モデル(章「物質の状態」の資料)。中身は tools/cell3d.html ========== */
(function(){var SH=window.SHIRYO||(window.SHIRYO={});
var it={t:"単位格子 3D モデル",sub:"第6回 ・ 体心・面心を回す / 1/8・1/2 に切る / 取り出して数える",c:"#4C86D8"};
Object.defineProperty(it,"html",{get:function(){var D=window.TOOL_DOC&&TOOL_DOC.cell3d;
 return '<p class="shn" style="margin-top:0">ドラッグで回せます。「格子の中だけ」で切った形に、「取り出して数える」でかけらを集めて球にします。</p><iframe title="単位格子 3D モデル" '+(D?'srcdoc="'+D.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'"':'src="tools/cell3d.html"')+' style="width:100%;height:600px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';},enumerable:true});
SH["物質の状態"]=(SH["物質の状態"]||[]).concat([it]);})();
'''
open(d+'part_rcell.js','w',encoding='utf8').write(out);print('cell ok')

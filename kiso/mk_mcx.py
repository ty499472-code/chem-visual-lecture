# cuzn_page.html (銅と亜鉛の錯イオン・各種錯体) を無機の資料 part_mcx.js に埋め込む
import json
d='/home/claude/chem-visual-lecture/kiso/'
pg=open(d+'cuzn_page.html',encoding='utf8').read()
js=json.dumps(pg,ensure_ascii=False).replace('</','<\\/')
out='''/* ========== 無機化学の資料: 銅と亜鉛の錯イオン・いろいろな錯イオン(動く解説ページ) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var PG='''+js+''';
function esc(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");}
function fr(st,msg){var h=PG.replace("<head>","<head><script>window.__START="+st+"<\\/script>");
 return '<p class="shn" style="margin-top:0">'+msg+'</p><iframe title="錯イオンの解説" srcdoc="'+esc(h)+'" style="width:100%;height:900px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';}
function it(t,sub,c,st,msg){var x={t:t,sub:sub,c:c};Object.defineProperty(x,"html",{get:function(){return fr(st,msg);},enumerable:true});return x;}
SH["金属元素"]=(SH["金属元素"]||[]).concat([
 it("銅と亜鉛の錯イオンの形(d電子で考える)","第12回 ・ なぜ Cu は平面四角形?","#E8793B",0,"上の番号で場面を選べます。スライダーやボタンで動かして確かめよう。"),
 it("いろいろな錯イオンの形と色","第12回・補12 ・ キレートとビウレットも","#3F7FD0",7,"カードを押すと詳しい説明。⑨ ではキレート(EDTA)の着脱も試せます。")]);
})();
'''
open(d+'part_mcx.js','w',encoding='utf8').write(out)
print(len(out))

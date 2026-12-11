const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),W=require('./ws.js'),X=require('./ws2.js');
const only=process.argv.slice(2).map(Number);
const CIR='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'.split('');const cn=i=>i<20?CIR[i]:'('+(i+1)+')';
const strip=s=>s.replace(/<[^>]+>/g,'');
const CSS=`@page{size:A4;margin:0}
*{box-sizing:border-box}html,body{margin:0;background:#fff}
body{font-family:'Noto Sans CJK JP','Noto Sans JP',sans-serif;color:#16262B;font-size:10.4pt;line-height:1.8}
.pg{width:210mm;height:297mm;padding:11mm 13mm 10mm;display:flex;flex-direction:column;page-break-after:always;overflow:hidden;position:relative}
.pg:last-child{page-break-after:auto}
.hd{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5px solid #0D7A69;padding-bottom:5pt;margin-bottom:8pt}
.hd .e{color:#0D7A69;font-weight:700;font-size:9pt;letter-spacing:.05em}
.hd h1{font-size:17pt;margin:0;line-height:1.35;white-space:nowrap}.hd h1 small{font-size:10.5pt;font-weight:700;color:#0D7A69;margin-left:8pt}
.nm{font-size:9.5pt;color:#586A6F;white-space:nowrap}.nm{font-size:10pt;padding-bottom:2pt}.nm span{display:inline-block;border-bottom:1px solid #586A6F;margin:0 4pt 0 4pt}.nm .s1{width:11mm}.nm .s2{width:46mm}
.sec{font-size:11.5pt;border-left:6px solid #0D7A69;background:#F1F6F3;padding:1pt 9pt;margin:9pt 0 5pt;font-weight:700}
ol{margin:0;padding:0;list-style:none}
li.it{margin:0 0 7pt;padding-left:0;line-height:2.15;text-align:left}
.bl{display:inline-block;border-bottom:1.6px solid #0D7A69;text-align:left;vertical-align:baseline;margin:0 2pt;height:1.15em;line-height:1.15em;position:relative;font-size:.92em}
.bl i{font-style:normal;color:#0D7A69;font-size:.82em;font-weight:700}
.bl.a{border-bottom-color:transparent}.bl.a b{color:#C03A2B}
sup,sub{font-size:.68em;line-height:0}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 2pt;line-height:1.35}
.fr>span:first-child{border-bottom:1.3px solid #16262B;padding:0 3pt}.fr>span:last-child{padding:0 3pt}
.nuc{display:inline-flex;align-items:center}.nuc>span{display:inline-flex;flex-direction:column;line-height:.95;margin-right:1pt;font-size:.85em;text-align:right}.nuc sup,.nuc sub{font-size:.9em;line-height:1}
.pb{flex:1;border:1.4px solid #B7C9C2;border-radius:8px;padding:6pt 10pt;margin:0 0 8pt;display:flex;flex-direction:column;min-height:0}
.pb .q{line-height:1.75}.pb .no{display:inline-block;background:#0D7A69;color:#fff;border-radius:99px;padding:0 9pt;margin-right:6pt;font-weight:700;font-size:9.5pt}
.pb .sp{flex:1;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 8.4mm,#E3EBE7 8.4mm,#E3EBE7 8.7mm);margin-top:3pt}.pb .ans{font-size:9pt;color:#586A6F;border-top:1px dashed #B7C9C2;padding-top:2pt;text-align:right}
.top{flex:1;display:flex;flex-direction:column;min-height:0}.bot{flex:1;display:flex;flex-direction:column;min-height:0;margin-top:4pt}.dh{font-size:11pt;font-weight:700;border-left:6px solid #0D7A69;background:#F1F6F3;padding:1pt 9pt;margin:0 0 4pt}.dh span{font-size:8.5pt;font-weight:400;color:#586A6F;margin-left:8pt}.dg{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(6,1fr);column-gap:8mm;min-height:0}.dc{display:flex;flex-direction:column;justify-content:space-between;border-bottom:1px dashed #B7C9C2;padding:0 2pt 1pt;min-height:0}.dq{font-size:9.6pt;line-height:1.45}.dq b{color:#0D7A69;margin-right:4pt}.dl{border-bottom:1.5px solid #9DB8AF;height:9mm;margin:0 0 1pt 14pt}.ft{margin-top:auto;font-size:8pt;color:#586A6F;text-align:center;padding-top:3pt}
.an{margin:0 0 5pt;line-height:1.65}.an .no{font-weight:700;color:#0D7A69;margin-right:5pt}.an .ex{display:block;font-size:9pt;color:#33474D}
.ab{display:grid;grid-template-columns:1fr;gap:0}.ab p{margin:0 0 3pt}.ab b{color:#0D7A69}
.refbox{margin-top:8pt;border:1.5px solid #0D7A69;border-radius:8px;padding:6pt 10pt;background:#F6FAF8;break-inside:avoid;font-size:9.5pt}.refbox h4{margin:0 0 4pt;font-size:10.5pt;color:#0D7A69}.refbox table{border-collapse:collapse;width:100%}.refbox td,.refbox th{border-bottom:1px solid #CFD8D3;padding:2pt 6pt;text-align:left}.refbox th{color:#586A6F;font-weight:700;font-size:9pt}
.cols{display:grid;grid-template-columns:1fr 1.45fr;gap:10mm}`;
(async()=>{
const b=await chromium.launch();const meta=fs.existsSync('out/wsmeta.json')?JSON.parse(fs.readFileSync('out/wsmeta.json')):{};
for(const n of Object.keys(W).map(Number)){
  if(only.length&&!only.includes(n))continue;
  const D=Object.assign({},W[n]);D.p=X.PICK[n].map(i=>W[n].p[i]);D.dr=X.DR[n];let k=0;const ans=[];const secAns=[];
  const fill=s=>s.replace(/\{\{(.+?)\}\}/g,(m,a)=>{const i=k++;ans.push(a);const w=Math.max(5.4,strip(a).length*1.5+1.8);return '<span class="bl" style="width:'+w.toFixed(1)+'em"><i>'+cn(i)+'</i></span>';});
  const front=D.sec.map(s=>'<div class="sec">'+s.h+'</div><ol>'+s.items.map(t=>'<li class="it">'+fill(t)+'</li>').join('')+'</ol>').join('')+(D.ref?'<div class="refbox">'+D.ref+'</div>':'');
  const hd=(sub)=>'<div class="hd"><div><div class="e">大学受験 化学基礎 ・ 化学 ビジュアル講義 ワークシート</div><h1'+(D.title.length>9?' style="font-size:14.5pt"':'')+'>第'+n+'回 '+D.title+'<small>'+sub+'</small></h1></div><div class="nm">組<span class="s1"></span>番<span class="s1"></span>名前<span class="s2"></span></div></div>';
  const ft=(s)=>'<div class="ft">化学基礎 第'+n+'回「'+D.title+'」 ― '+s+'</div>';
  const drill='<div class="dh">ドリル(反復練習) <span>短い答えを、すばやく書こう</span></div><div class="dg">'+D.dr.map((d,j)=>'<div class="dc"><div class="dq"><b>'+(j+1)+'</b>'+d[0]+'</div><div class="dl"></div></div>').join('')+'</div>';
  const back='<div class="top">'+drill+'</div><div class="bot"><div class="dh">文章題・計算問題</div>'+D.p.map((q,j)=>'<div class="pb"><div class="q"><span class="no">問'+(j+1)+'</span>'+q.q+'</div><div class="sp"></div></div>').join('')+'</div>';
  const ws='<div class="pg">'+hd('穴埋めプリント')+'<div style="font-size:9pt;color:#586A6F;margin-bottom:2pt">動画の「第'+n+'回」で学んだことを、空欄をうめて確かめましょう。</div>'+front+ft('表(穴埋め)')+'</div><div class="pg">'+hd('類題')+back+ft('裏(類題)')+'</div>';
  const key=ans.map((a,i)=>'<span style="margin-right:9pt;white-space:nowrap"><b>'+cn(i)+'</b> '+a+'</span>').join(' ');
  const ak='<div class="pg">'+hd('解答')+'<div class="sec">表 穴埋めプリント</div><div class="ab"><p style="line-height:2">'+key+'</p></div><div class="sec">裏 類題</div>'+D.p.map((q,j)=>'<div class="an"><span class="no">問'+(j+1)+'</span><b>'+q.a+'</b>'+(q.e?'<span class="ex">'+q.e+'</span>':'')+'</div>').join('')+ft('解答')+'</div>';
  for(const [id,html,kind] of [['ws',ws,'ワーク'],['ans',ak,'解答']]){
    const full='<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>化学基礎 第'+n+'回 '+kind+'</title><style>'+CSS+'</style></head><body>'+html+'</body></html>';
    fs.writeFileSync('out/'+id+n+'.html',full);
    const q=await b.newPage({colorScheme:'light'});await q.setContent(full,{waitUntil:'load'});await q.waitForTimeout(300);
    if(id==='ws')await q.evaluate(()=>{const pg=document.querySelector('.pg');let f=10.4;const apply=v=>{pg.style.fontSize=v+'pt';pg.querySelectorAll('li.it').forEach(l=>{l.style.marginBottom=(v*0.95)+'pt';l.style.lineHeight=String(2.1+(v-10.4)*0.05)});};apply(f);while(f>8.6&&pg.scrollHeight>pg.clientHeight+1){f-=0.2;apply(f);}while(f<13.2){apply(f+0.2);if(pg.scrollHeight>pg.clientHeight+1){apply(f);break;}f+=0.2;}});
    await q.pdf({path:'out/'+id+n+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,margin:{top:0,bottom:0,left:0,right:0}});await q.close();
    cp.execSync('qpdf --object-streams=generate --compression-level=9 --recompress-flate out/'+id+n+'.pdf out/tmp.pdf && mv out/tmp.pdf out/'+id+n+'.pdf');cp.execSync('python3 fixpat.py out/'+id+n+'.pdf');
    const pg=+(cp.execSync('pdfinfo out/'+id+n+'.pdf').toString().match(/Pages:\s+(\d+)/)[1]),sz=fs.statSync('out/'+id+n+'.pdf').size;
    meta[(id==='ws'?'w':'a')+n]={t:D.title,k:kind,f:'化学基礎_第'+n+'回_'+kind+'.pdf',bytes:sz,pages:pg};
    console.log(id,n,'pages',pg,'bytes',sz,'blanks',k);
  }
}
fs.writeFileSync('out/wsmeta.json',JSON.stringify(meta));await b.close();})();

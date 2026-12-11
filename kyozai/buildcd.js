// 計算ドリル(ワークの 3 ページ目)と、その解答を作る。node buildcd.js [k12 r1 ...]
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),C=require('./cd.js');
const only=process.argv.slice(2);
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
const CSS2=`.gh{font-size:10.6pt;font-weight:700;margin:7pt 0 3pt;display:flex;gap:6pt;align-items:baseline}.gh b{display:inline-block;min-width:16pt;background:#0D7A69;color:#fff;border-radius:99px;text-align:center;font-size:9pt;padding:0 5pt}
.gg{display:grid;column-gap:5mm;row-gap:1pt}.gi{display:flex;flex-direction:column;justify-content:flex-start;border-bottom:1px dashed #B7C9C2;padding:1pt 2pt 2pt}
.gi .q{line-height:1.45}.gi .q i{font-style:normal;color:#0D7A69;font-weight:700;margin-right:3pt}.gi .ln{border-bottom:1.4px solid #9DB8AF;height:7.2mm;margin-left:14pt}
.note{font-size:8.6pt;color:#33474D;background:#F1F6F3;border-radius:6px;padding:3pt 8pt;margin:2pt 0 4pt}
.ag{margin:0 0 5pt}.ag .h{font-weight:700;color:#0D7A69;font-size:9.6pt}.ag span{display:inline-block;margin:0 10pt 1pt 0;font-size:9.4pt}.ag span i{font-style:normal;color:#0D7A69;font-weight:700;margin-right:2pt}`;
(async()=>{
const b=await chromium.launch();
for(const key of Object.keys(C)){
  if(only.length&&!only.includes(key))continue;
  const D=C[key],n=key.slice(1).replace(/^s/,'補'),lab=/^補/.test(n)?n:'第'+n+'回';
  const hd=(sub)=>'<div class="hd"><div><div class="e">大学受験 '+D.book+' ・ 化学 ビジュアル講義 ワークシート</div><h1'+(D.title.length>11?' style="font-size:11.5pt"':D.title.length>9?' style="font-size:14.5pt"':'')+'>'+lab+' '+D.title+'<small>'+sub+'</small></h1></div><div class="nm">組<span class="s1"></span>番<span class="s1"></span>名前<span class="s2"></span></div></div>';
  const ft=(s)=>'<div class="ft">'+D.book+' '+lab+'「'+D.title+'」 ― '+s+'</div>';
  const grp=(g,gi)=>'<div class="gh"><b>'+(gi+1)+'</b><span>'+g.h+'</span></div><div class="gg" style="grid-template-columns:repeat('+g.c+',1fr)">'+g.q.map((q,qi)=>'<div class="gi"><div class="q"><i>('+(qi+1)+')</i>'+q[0]+'</div><div class="ln"></div></div>').join('')+'</div>';
  const pageH=(gs,first,last)=>'<div class="pg">'+hd('計算ドリル')+(first?'<div style="font-size:9pt;color:#586A6F;margin-bottom:2pt">同じ型の問題をくり返して、計算と化学式に慣れよう。</div>'+(D.note?'<div class="note">'+D.note+'</div>':''):'')+gs.map(x=>grp(x[0],x[1])).join('')+ft('計算ドリル')+'</div>';
  /* 文字 10pt・解答欄 6.5mm で 1 ページに入るだけのグループを入れ、残りは次のページへ */
  const pages=[];{let i=0;const all=D.g.map((g,gi)=>[g,gi]);const t=await b.newPage();
   while(i<all.length){let j=all.length;
    for(;j>i+1;j--){await t.setContent('<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>'+CSS+CSS2+'</style></head><body>'+pageH(all.slice(i,j),i===0,false)+'</body></html>');
     const ok=await t.evaluate(()=>{const pg=document.querySelector('.pg');pg.style.fontSize='10pt';pg.querySelectorAll('.ln').forEach(x=>x.style.height='6.5mm');return pg.scrollHeight<=pg.clientHeight+1;});if(ok)break;}
    pages.push(all.slice(i,j));i=j;}
   await t.close();}
  const ws=pages.map((p,k)=>pageH(p,k===0,k===pages.length-1)).join('');
  const ak='<div class="pg">'+hd('計算ドリル 解答')+D.g.map((g,gi)=>'<div class="ag"><div class="h">'+(gi+1)+'</div>'+g.q.map((q,qi)=>'<span><i>('+(qi+1)+')</i>'+q[1]+'</span>').join('')+'</div>').join('')+ft('計算ドリル 解答')+'</div>';
  for(const [id,html] of [['cd',ws],['cda',ak]]){
    const full='<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>'+CSS+CSS2+'</style></head><body>'+html+'</body></html>';
    fs.writeFileSync('out/'+id+'_'+key+'.html',full);
    const q=await b.newPage({colorScheme:'light'});await q.setContent(full,{waitUntil:'load'});await q.waitForTimeout(200);
    /* 1 ページに収まるよう、文字と解答欄の高さを調整 */
    const fit=await q.evaluate(()=>{const R=[];document.querySelectorAll('.pg').forEach(pg=>{let f=10.6,l=7.2;const ap=()=>{pg.style.fontSize=f+'pt';pg.querySelectorAll('.ln').forEach(x=>x.style.height=l+'mm');};ap();
      while(pg.scrollHeight>pg.clientHeight+1&&(f>8.2||l>4.5)){if(l>4.5)l-=.3;else f-=.2;ap();}
      while(l<11){l+=.3;ap();if(pg.scrollHeight>pg.clientHeight+1){l-=.3;ap();break;}}
      R.push(f.toFixed(1)+'/'+l.toFixed(1)+'/'+(pg.scrollHeight<=pg.clientHeight+1));});return R;});
    await q.pdf({path:'out/'+id+'_'+key+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,margin:{top:0,bottom:0,left:0,right:0}});await q.close();
    cp.execSync('qpdf --object-streams=generate --compression-level=9 --recompress-flate out/'+id+'_'+key+'.pdf out/tmp.pdf && mv out/tmp.pdf out/'+id+'_'+key+'.pdf');
    const pg=+(cp.execSync('pdfinfo out/'+id+'_'+key+'.pdf').toString().match(/Pages:\s+(\d+)/)[1]);
    console.log(id,key,'pages',pg,'fit',fit.join(' '));
  }
}
await b.close();})();

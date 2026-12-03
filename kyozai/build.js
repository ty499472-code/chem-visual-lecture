const {chromium}=require('playwright'),fs=require('fs'),DATA=require('./data.js');
const only=process.argv.slice(2).map(Number);
const CSS2=`@page{size:A4;margin:14mm 13mm 17mm}
html,body{background:#fff!important}
body.kz{color:#16262B;font-family:var(--sans);font-size:10.3pt;line-height:1.75;margin:0}
.kz *{box-sizing:border-box}
.kz .eyebrow{color:#0D7A69;font-weight:700;letter-spacing:.06em;font-size:10pt}
.kz h1{font-size:25pt;margin:4pt 0 2pt;line-height:1.3}
.kz .meta{color:#586A6F;font-size:9.5pt;margin:0 0 12pt}
.kz .goal{border:1.5px solid #0D7A69;border-radius:10px;padding:8pt 14pt;background:#EEF7F4;margin:8pt 0 12pt;break-inside:avoid}
.kz .goal b{color:#0D7A69}.kz .goal ul{margin:3pt 0 0;padding-left:16pt}
.kz h2.sec{font-size:14.5pt;border-left:6px solid #0D7A69;padding:1pt 10pt;margin:16pt 0 9pt;break-after:avoid;background:#F1F6F3}
.kz .blk{margin:0 0 13pt}.kz .tx p{orphans:2;widows:2}
.kz .blk h3{font-size:11.5pt;margin:0 0 4pt;color:#0D7A69;break-after:avoid}
.kz .blk h3 span{display:inline-block;background:#0D7A69;color:#fff;border-radius:99px;padding:0 8pt;margin-right:6pt;font-size:9.5pt}
.kz .fig{break-inside:avoid;border:1px solid #CFD8D3;border-radius:6px;overflow:hidden;margin:0 0 5pt}
.kz .fig .stage{border:0;border-radius:0}
.kz .tx p{margin:3pt 0;text-align:justify}
.kz .q{break-inside:avoid;margin:0 0 9pt;padding:6pt 10pt;border:1px solid #CFD8D3;border-radius:8px}
.kz .q .no{display:inline-block;min-width:34pt;font-weight:700;color:#0D7A69}
.kz .chk{margin:0;padding:0;list-style:none}.kz .chk li{break-inside:avoid;margin:0 0 7pt;padding:4pt 8pt;border-bottom:1px dashed #CFD8D3}
.kz .chk .no{font-weight:700;color:#0D7A69;margin-right:6pt}
.kz .an{break-inside:avoid;margin:0 0 9pt}.kz .an .no{font-weight:700;color:#0D7A69;margin-right:6pt}
.kz .an .ans{font-weight:700}.kz .an .exp{color:#33474D;font-size:9.5pt;margin-top:1pt}
.kz .brk{break-before:page}
.kz .note{font-size:8.5pt;color:#586A6F;margin-top:20pt;border-top:1px solid #CFD8D3;padding-top:5pt}`;
(async()=>{
let html=fs.readFileSync('/home/claude/chem-all.html','utf8');const k='var sv=null;try{sv=localStorage.getItem("chem-book")';const i=html.lastIndexOf(k);
html=html.slice(0,i)+'window.__kz={BOOKS:BOOKS,CH_K:CH_K};\n'+html.slice(i);fs.writeFileSync('/home/claude/chem-dbg.html',html);
const b=await chromium.launch();const p=await b.newPage({colorScheme:'light'});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(500);
const css=await p.evaluate(()=>[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n'));
const meta={};
for(const n of Object.keys(DATA).map(Number)){
  if(only.length&&!only.includes(n))continue;
  const D=DATA[n];
  const sc=await p.evaluate(n=>__kz.BOOKS[0].vid[n].map((s,i)=>({d:s.d,caps:s.caps.map(c=>c[1]),svg:(i===0?'':s.svg({title:''},'general'))})),n);
  let body='<div class="eyebrow">大学受験 化学基礎 ・ 化学 ビジュアル講義 教材</div><h1>第'+n+'回 '+D.title+'</h1><p class="meta">'+D.ch+' ／ 動画学習の「第'+n+'回」に対応しています</p>';
  body+='<div class="goal"><b>この回のポイント</b><ul>'+D.goals.map(g=>'<li>'+g+'</li>').join('')+'</ul></div>';
  body+='<h2 class="sec">解説</h2>';
  sc.forEach((s,idx)=>{if(idx===0)return;const T=(D.snap&&D.snap[idx]!==undefined)?D.snap[idx]:s.d;
    body+='<div class="blk"><h3><span>'+idx+'</span>'+(D.heads[idx]||'')+'</h3><div class="fig"><div class="stage paused"><div class="art"><svg viewBox="0 0 800 340" style="--t:'+T+'s">'+s.svg+'</svg></div></div></div><div class="tx">'+s.caps.map(c=>'<p>'+c+'</p>').join('')+'</div></div>';});
  body+='<h2 class="sec brk">確認問題(穴埋め)</h2><ul class="chk">'+D.check.map((c,j)=>'<li><span class="no">確認'+(j+1)+'</span>'+c[0]+'</li>').join('')+'</ul>';
  body+='<h2 class="sec">演習問題</h2>'+D.probs.map((q,j)=>'<div class="q"><span class="no">問'+(j+1)+'</span>'+q.q+'</div>').join('');
  body+='<h2 class="sec brk">解答・解説</h2><h3 style="margin:4pt 0;color:#0D7A69">確認問題</h3>'+D.check.map((c,j)=>'<div class="an"><span class="no">確認'+(j+1)+'</span><span class="ans">'+c[1]+'</span></div>').join('');
  body+='<h3 style="margin:10pt 0 4pt;color:#0D7A69">演習問題</h3>'+D.probs.map((q,j)=>'<div class="an"><span class="no">問'+(j+1)+'</span><span class="ans">'+q.a+'</span>'+(q.e?'<div class="exp">'+q.e+'</div>':'')+'</div>').join('');
  body+='<p class="note">この教材は、動画学習「化学 ビジュアル講義」の購入者向けです。無断での転載・再配布はご遠慮ください。</p>';
  const full='<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>化学基礎 第'+n+'回 '+D.title+'</title><style>'+css+'</style><style>'+CSS2+'</style></head><body class="kz">'+body+'</body></html>';
  fs.writeFileSync('out/lesson'+n+'.html',full);
  const q=await b.newPage({colorScheme:'light'});await q.setContent(full,{waitUntil:'load'});await q.waitForTimeout(400);
  await q.pdf({path:'out/lesson'+n+'.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,margin:{top:'14mm',bottom:'17mm',left:'13mm',right:'13mm'},
    headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#586A6F;font-family:sans-serif">化学基礎 第'+n+'回「'+D.title+'」 ― <span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
  await q.close();
  require('child_process').execSync('qpdf --object-streams=generate --compression-level=9 --recompress-flate out/lesson'+n+'.pdf out/tmp.pdf && mv out/tmp.pdf out/lesson'+n+'.pdf');
  const sz=fs.statSync('out/lesson'+n+'.pdf').size;const pg=+(require('child_process').execSync('pdfinfo out/lesson'+n+'.pdf').toString().match(/Pages:\s+(\d+)/)[1]);meta[n]={t:D.title,bytes:sz,pages:pg};console.log('lesson',n,sz,pg);
}
if(only.length===0)fs.writeFileSync('out/meta.json',JSON.stringify(meta));
console.log(errs);await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(300);
for(const [row,name] of [[0,'1'],[1,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7']]){
  await p.click('[data-back]').catch(()=>{});
  await p.evaluate(()=>{});
  await p.click('.row[data-open="'+row+'"]');await p.waitForTimeout(200);
  console.log(name,await p.evaluate(()=>{const S=__dbg().S;return [PAGES0()]}).catch(()=>0));
}
await b.close();})();

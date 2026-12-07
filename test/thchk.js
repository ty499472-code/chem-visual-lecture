const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1200);
await p.click('button[data-go=video]');await p.waitForTimeout(600);
for(const id of ['yuki','muki']){await p.click('[data-book='+id+']');await p.waitForTimeout(900);await p.screenshot({path:'th_'+id+'.png'});}
await b.close();})();

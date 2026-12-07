const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1200);
await p.click('button[data-go=video]');await p.waitForTimeout(500);
console.log(errs);await b.close();})();

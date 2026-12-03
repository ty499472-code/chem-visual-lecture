const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('PE',String(e).slice(0,200)));
await p.goto('file:///home/claude/chem-visual-lecture/web/public/index.html');await p.waitForTimeout(500);
console.log(await p.evaluate(()=>[typeof title1,typeof tt,typeof GW,typeof CH_K,typeof BOOKS,typeof GATE,typeof titleSVG]));await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1500}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);await p.screenshot({path:'home.png'});await b.close();})();

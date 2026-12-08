const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1000}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelector('button[data-go=kyozai]').click());await p.waitForTimeout(1500);await p.screenshot({path:'ui1.png',fullPage:true});
await p.evaluate(()=>document.querySelector('button[data-go=home]').click());await p.waitForTimeout(500);
await p.evaluate(()=>document.querySelector('button[data-go=video]').click());await p.waitForTimeout(1500);await p.screenshot({path:'ui2.png',fullPage:true});
await b.close();})();

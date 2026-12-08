const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1000}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelector('button[data-go=video]').click());await p.waitForTimeout(1200);
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes('問題挑戦')&&!x.textContent.includes('準備'))[0];b.click();});
await p.waitForTimeout(1500);await p.evaluate(()=>{const b=[...document.querySelectorAll('button,a')].filter(x=>x.textContent.trim()==='問題挑戦')[0];b&&b.click();});await p.waitForTimeout(1200);await p.screenshot({path:'ui3.png'});await p.evaluate(()=>{const o=document.querySelector('.qz .qo button');o&&o.click();});await p.waitForTimeout(600);await p.screenshot({path:'ui4.png'});
await b.close();})();

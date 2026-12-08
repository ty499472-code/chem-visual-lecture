const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1000}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelector('button[data-go=video]').click());await p.waitForTimeout(1200);await p.evaluate(()=>[...document.querySelectorAll('a,button')].find(x=>x.textContent.trim()==='有機化学').click());await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelectorAll('[data-open]')[1].click());await p.waitForTimeout(1500);
await p.evaluate(()=>{const s=document.querySelector('#seek');});
await p.waitForTimeout(9000);await p.locator('#stage').screenshot({path:'kw2.png'});
await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1000}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelector('button[data-go=video]').click());await p.waitForTimeout(1200);
await p.evaluate(()=>{const e=[...document.querySelectorAll('button,a,div,li')].filter(x=>x.children.length<4&&x.textContent.includes('化学結合・分子間力・結晶のまとめ')).pop();e.click();});
await p.waitForTimeout(1200);await p.setViewportSize({width:1200,height:2600});await p.waitForTimeout(500);await p.screenshot({path:'sh8.png'});
await b.close();})();

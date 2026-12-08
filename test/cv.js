const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1400}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.evaluate(()=>document.querySelector('button[data-go=video]').click());await p.waitForTimeout(1200);
await p.evaluate(()=>document.querySelector('[data-chal]').click());await p.waitForTimeout(800);
await p.screenshot({path:'cv0.png'});
await p.evaluate(()=>{document.querySelector('details.dv').open=true;});
const times=[14,30,50,64];let prev=0;let i=1;
for(const t of times){await p.waitForTimeout((t-prev)*1000);prev=t;const el=await p.$('#chal .cvp .stage');await el.scrollIntoViewIfNeeded();await el.screenshot({path:'cv'+(i++)+'.png'});}
await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(400);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
for(const t of [150,200,220,250]){await p.evaluate(v=>{const e=document.querySelector('#seek');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},t*10);await p.waitForTimeout(200);
 console.log(t,await p.evaluate(()=>{const a=[...document.querySelectorAll('#art .bx circle')].map(c=>Math.round(c.getBoundingClientRect().x));return a.length+' max '+Math.max(...a)+' min '+Math.min(...a)+' st '+(document.querySelector('#time').textContent)}));}
await b.close();})();

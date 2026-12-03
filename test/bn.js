const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(400);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
const out=[];
for(const t of [38,39,40,41,42,43,44,45]){await p.evaluate(v=>{const e=document.querySelector('#seek');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},t*10);await p.waitForTimeout(120);
 out.push(await p.evaluate(()=>{const g=document.querySelector('#art .bx circle');if(!g)return null;const r=g.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y)]}));}
console.log(JSON.stringify(out));await b.close();})();

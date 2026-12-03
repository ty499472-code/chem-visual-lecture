const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
console.log(await p.$$eval('.supbtn',a=>a.map(x=>x.textContent)));
const which=process.argv[3]||'ドリル';
await p.evaluate(w=>{[...document.querySelectorAll('.supbtn')].find(b=>b.textContent.startsWith(w)||b.textContent.includes(w)).click()},which);await p.waitForTimeout(300);
console.log(await p.$eval('.tline h2',e=>e.textContent));
await p.click('#play');
const spec=(process.argv[4]||'').split(',').filter(Boolean);
for(const s of spec){const [t,n]=s.split('@');await p.evaluate(v=>{const e=document.querySelector('#seek');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},Math.round(+t*10));await p.waitForTimeout(250);await p.screenshot({path:'pq_'+n+'.png',clip:{x:0,y:60,width:1500,height:640}});}
console.log(errs);await b.close();})();

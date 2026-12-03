const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('.supbtn')].find(b=>b.textContent.startsWith('基礎問')).click()});await p.waitForTimeout(300);

// jump near first question reveal (scene0 6s + r)
await p.evaluate(v=>{const e=document.querySelector('#seek');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},305);
await p.waitForTimeout(2500);
console.log('overlay',await p.$$eval('#qz button[data-popt]',a=>a.length));
await p.screenshot({path:'pq2_a.png',clip:{x:0,y:60,width:1300,height:640}});
await p.click('#qz button[data-popt="0"]');await p.waitForTimeout(300);
await p.screenshot({path:'pq2_b.png',clip:{x:0,y:60,width:1300,height:640}});
await p.click('[data-qgo="done"]');await p.waitForTimeout(1800);
console.log('overlay after',await p.$$eval('#qz',a=>a.length),'time',await p.$eval('#time',e=>e.textContent));
await p.screenshot({path:'pq2_c.png',clip:{x:0,y:60,width:1300,height:640}});
console.log(errs);await b.close();})();

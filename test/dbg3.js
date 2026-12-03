const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('.supbtn')].find(b=>b.textContent.startsWith('基礎問')).click()});await p.waitForTimeout(300);
await p.evaluate(v=>{const e=document.querySelector('#seek');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},305);await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>{const b=document.querySelector('#qz button[data-popt="1"]'),c=getComputedStyle(b),r=b.getBoundingClientRect(),s=document.querySelector('#art').getBoundingClientRect(),st=document.querySelector('#stage').getBoundingClientRect();return JSON.stringify({btn:[r.top,r.height],minh:c.minHeight,svg:[s.top,s.height],stage:[st.top,st.height]})}));
await b.close();})();

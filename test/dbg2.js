const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
p.on('pageerror',e=>console.log('ERR',String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('.row')].find(b=>b.textContent.includes('状態変化と熱運動')).click()});await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('.supbtn')].find(b=>b.textContent.startsWith('基礎問')).click()});await p.waitForTimeout(300);
console.log(await p.evaluate(()=>{const d=window.__dbg();return JSON.stringify({trig:d.S.qz&&d.S.qz.trig.map(t=>t.t),n:d.S.scenes.length,pq:d.S.scenes.map(s=>!!s.pqd)})}));
await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(300);
await p.click('.row[data-open="0"]');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>{const S=__dbg().S;return [S.pi,S.qz.trig.length,JSON.stringify(S.qz.trig.map(t=>t.t)),S.scenes.length]}));
await p.evaluate(()=>{const s=document.querySelector('#seek');s.value=510;s.dispatchEvent(new Event('input',{bubbles:true}))});
await p.waitForTimeout(2500);
console.log('open',await p.evaluate(()=>!!document.querySelector('#qz')));
await b.close();})();

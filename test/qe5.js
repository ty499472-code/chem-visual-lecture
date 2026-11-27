const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(300);
await p.click('.row[data-open="6"]');await p.waitForTimeout(200);
console.log(await p.evaluate(()=>{const S=__dbg().S;return JSON.stringify([S.total,S.qz.trig.map(t=>t.t)])}));
await p.evaluate(()=>{const s=document.querySelector('#seek');s.value=s.max-12;s.dispatchEvent(new Event('input',{bubbles:true}))});
await p.waitForTimeout(2500);
console.log('open',await p.evaluate(()=>!!document.querySelector('#qz')));
for(let i=0;i<5;i++){const ok=await p.evaluate(()=>{const z=__dbg().S.qzs;return z.tr.qs[z.i].a});
 await p.click('#qz .qo button[data-qopt="'+ok+'"]');await p.waitForTimeout(100);await p.click(i==4?'[data-qgo="done"]':'[data-qgo="next"]');await p.waitForTimeout(100);}
await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{const S=__dbg().S;return JSON.stringify([S.playing,S.t,S.total,!!document.querySelector('#qz'),__dbg().CLR])}));
await p.screenshot({path:'qe.png'});console.log(errs);await b.close();})();

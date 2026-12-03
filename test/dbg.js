const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
p.on('pageerror',e=>console.log('ERR',String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(800);
console.log((await p.evaluate(()=>document.body.innerText)).slice(0,300));
console.log(await p.$$eval('.row',a=>a.length));await b.close();})();

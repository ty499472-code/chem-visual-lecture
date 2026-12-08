const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const r=await p.evaluate((ks)=>ks.map(k=>__kz.CHAL[k].map(q=>{const d=document.createElement('div');const tx=s=>{d.innerHTML=s;return d.textContent.replace(/\s+/g,' ');};return [q.t,tx(q.q),(q.sub||[]).map(tx),tx(q.ans),q.sol.map(tx)];})),JSON.parse(process.argv[2]));
console.log(JSON.stringify(r,null,1));await b.close();})();

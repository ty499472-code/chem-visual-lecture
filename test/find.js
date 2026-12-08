const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const r=await p.evaluate((q)=>{const B=__kz.BOOKS.find(x=>x.id==='kiso');const out=[];for(const n in B.vid){B.vid[n].forEach((s,i)=>{if(s.caps&&s.caps[0]&&s.caps.some(c=>c[1].indexOf(q)>=0))out.push([n,i])});}return out;},process.argv[2]);
console.log(JSON.stringify(r));await b.close();})();

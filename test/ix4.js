const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
console.log(JSON.stringify(await p.evaluate(()=>{const B=__kz.BOOKS.find(x=>x.id==='kiso');return B.vid[3].map((s,i)=>i+":d"+s.d+":"+s.caps.map(c=>c[0]+"|"+c[1].slice(0,30)).join(" / "))})));await b.close();})();

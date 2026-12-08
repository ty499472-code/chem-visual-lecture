const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>typeof CHAL+' '+(typeof CHAL!=='undefined'?Object.keys(CHAL):'')));await b.close()})()

const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:900}});await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const o={};o.keys=Object.keys(window.CHAL||{});return o});console.log(JSON.stringify(r));
await b.close();})();

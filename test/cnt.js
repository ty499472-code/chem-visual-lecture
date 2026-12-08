const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const o={};for(const B of __kz.BOOKS){const c=B.chal||(__kz.CHAL);}return Object.keys(__kz.CHAL||{}).map(k=>[k,__kz.CHAL[k].length,__kz.CHAL[k].map(q=>q.t.slice(0,18)+'|'+q.sol.length)]);});
console.log(JSON.stringify(r));await b.close();})();

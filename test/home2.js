const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1200);
await p.getByText('動画学習').first().scrollIntoViewIfNeeded();await p.getByText('動画学習').first().click();await p.waitForTimeout(1000);await p.screenshot({path:'home2.png',fullPage:false});
const r=await p.$$('.row');if(r.length){await r[2].click();await p.waitForTimeout(1500);await p.screenshot({path:'home3.png'});}
await b.close();})();

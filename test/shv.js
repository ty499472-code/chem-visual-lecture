const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1000}});
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.click('button[data-go=video]');await p.waitForTimeout(800);
const bs=await p.$$('.shbtn');const names=[];for(const x of bs)names.push((await x.textContent()).slice(0,20));console.log(JSON.stringify(names.slice(0,5)));
for(let k=0;k<bs.length;k++){const t=await bs[k].textContent();if(t.includes('炎色反応の色と語呂')){await bs[k].click();await p.waitForTimeout(600);await p.screenshot({path:'shv1.png'});break;}}
await b.close();})();

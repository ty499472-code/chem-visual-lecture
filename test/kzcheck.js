const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1300}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(1500);
await p.click('button[data-go=kyozai]');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{var rows=[].slice.call(document.querySelectorAll('.kzrow'));return {n:rows.length,rb:document.querySelectorAll('.kzbtn').length,txt:rows.slice(-8).map(x=>x.innerText.replace(/\n/g,' | '))};});
console.log(JSON.stringify(r,null,1));
await p.evaluate(()=>{var h=document.querySelectorAll('.kzbook');h[1].scrollIntoView();});
await p.screenshot({path:'kz1.png'});
// 資料
await p.evaluate(()=>{var h=document.querySelector('[data-go=home]');h&&h.click();});await p.waitForTimeout(300);await p.click('button[data-go=video]');await p.waitForTimeout(800);await p.click('[data-book=riron]');await p.waitForTimeout(1000);
const s=await p.evaluate(()=>[].map.call(document.querySelectorAll('.chap'),c=>c.querySelector('h2').textContent+': '+[].map.call(c.querySelectorAll('.shbtn'),x=>x.textContent).join(' / ')));
console.log(s);
// 資料を開く
await p.evaluate(()=>{var c=[].filter.call(document.querySelectorAll('.chap'),x=>x.querySelector('h2').textContent.trim()==='反応の速さと化学平衡')[0];c.querySelectorAll('.shbtn')[1].click();});await p.waitForTimeout(500);
await p.screenshot({path:'sh2.png'});
console.log(errs);await b.close();})();

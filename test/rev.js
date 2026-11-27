const {chromium}=require('playwright');const fs=require('fs');
const sc=JSON.parse(fs.readFileSync('sc3.json'));
const K=process.argv[2];const NS=process.argv[3].split(',').map(Number);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
for(const n of NS){
 await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(200);
 await p.click('.row[data-open="'+require('./rowmap')(K)+'"]');await p.waitForTimeout(300);await p.click('#play');
 const sl=sc.filter(o=>o.k==String(K));let acc=0;for(let i=0;i<n;i++)acc+=sl[i].d;
 const S=sl[n],caps=S.caps;
 for(let c=0;c<caps.length;c++){
  const t0=caps[c][0],t1=c+1<caps.length?caps[c+1][0]:S.d;const t=t0+(t1-t0)*0.8;
  await p.evaluate(v=>{const s=document.querySelector('#seek');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}))},Math.floor((acc+t)*10));
  await p.waitForTimeout(250);
  await (await p.$('#stage')).screenshot({path:`rv_${K}_${n}_${c}.png`});}
}
await b.close()})();

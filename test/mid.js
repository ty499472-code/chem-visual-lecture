const {chromium}=require('playwright');const fs=require('fs');
const sc=JSON.parse(fs.readFileSync('sc3.json'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});
for(const a of process.argv[2].split(',')){const m=a.match(/(補?\d+):(\d+)@([\d.]+)/);const k=m[1],n=+m[2],t=+m[3];
 await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(200);
 await p.click('.row[data-open="'+require('./rowmap')(k)+'"]');await p.waitForTimeout(300);await p.click('#play');
 const sl=sc.filter(o=>o.k==String(k));let acc=0;for(let i=0;i<n;i++)acc+=sl[i].d;
 await p.evaluate(v=>{const s=document.querySelector('#seek');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}))},Math.floor((acc+t)*10));
 await p.waitForTimeout(300);await (await p.$('#stage')).screenshot({path:'mid_'+k+'_'+n+'_'+t+'.png'});}
await b.close()})();

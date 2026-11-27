const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(300);
await p.click('.row[data-open="1"]');await p.waitForTimeout(300);
// seek to ~1s before first trigger of L2 (start of scene 4 = 6+40+46+40=132)
await p.evaluate(()=>{const s=document.querySelector('#seek');s.value=1310;s.dispatchEvent(new Event('input',{bubbles:true}))});
await p.waitForTimeout(2500);
console.log('open',await p.evaluate(()=>!!document.querySelector('#qz')), await p.evaluate(()=>__dbg().S.playing));
await p.screenshot({path:'qz1.png'});
// wrong answer
await p.click('#qz .qo button:not([data-qopt="0"])');await p.waitForTimeout(200);
await p.screenshot({path:'qz2.png'});
await p.click('[data-qgo="retry"]');await p.waitForTimeout(200);
await p.click('#qz .qo button[data-qopt="0"]');await p.waitForTimeout(200);
await p.click('[data-qgo="done"]');await p.waitForTimeout(1500);
console.log('resumed',await p.evaluate(()=>[__dbg().S.playing,__dbg().S.t.toFixed(1),!!document.querySelector('#qz')]));
// final quiz: seek to just before scene 11 start
const t11=await p.evaluate(()=>{let a=0;for(let i=0;i<11;i++)a+=__dbg().S.scenes[i].d;return a});
await p.evaluate(t=>{const s=document.querySelector('#seek');s.value=Math.round((t-1)*10);s.dispatchEvent(new Event('input',{bubbles:true}))},t11);
await p.waitForTimeout(2000);
for(let i=0;i<5;i++){
  const ok=await p.evaluate(()=>{const z=__dbg().S.qzs;return z.tr.qs[z.i].a});
  if(i==2&&!global.did){global.did=1;await p.click('#qz .qo button:not([data-qopt="'+ok+'"])');await p.waitForTimeout(100);await p.screenshot({path:'qz3.png'});await p.click('[data-qgo="restart"]');await p.waitForTimeout(100);console.log('idx after restart',await p.evaluate(()=>__dbg().S.qzs.i));i=-1;continue;}
  await p.click('#qz .qo button[data-qopt="'+ok+'"]');await p.waitForTimeout(100);
  if(i==4)await p.screenshot({path:'qz4.png'});
  await p.click(i==4?'[data-qgo="done"]':'[data-qgo="next"]');await p.waitForTimeout(100);
}
console.log('cleared',await p.evaluate(()=>JSON.stringify(__dbg().CLR)), await p.evaluate(()=>document.querySelector('.tline h2').innerText));
await p.click('[data-back]');await p.waitForTimeout(200);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.row .st')].slice(0,3).map(e=>e.innerText)));
console.log('errors',errs);
await b.close();})();

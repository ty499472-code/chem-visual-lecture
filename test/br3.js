const {chromium}=require('playwright');const fs=require('fs');
const sc=JSON.parse(fs.readFileSync('sc3.json'));
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(500);
const shots=(process.argv[2]||'').split(',').filter(Boolean);
for(const k of (process.env.LS||'1').split(',').map(String)){
  await p.goto('file:///home/claude/chem-all.html');await p.waitForTimeout(200);
  await p.click('.row[data-open="'+require('./rowmap')(k)+'"]');await p.waitForTimeout(300);
  await p.click('#play');
  const sl=sc.filter(o=>o.k==String(k));let acc=0;
  for(let n=0;n<sl.length;n++){
    const end=acc+sl[n].d-0.15;
    await p.evaluate(v=>{const s=document.querySelector('#seek');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}))},Math.floor(end*10));
    await p.waitForTimeout(250);
    const r=await p.evaluate(()=>{
      const svg=document.querySelector('#art'),sr=svg.getBoundingClientRect(),out=[];
      const vis=e=>{for(let x=e;x&&x!==svg;x=x.parentElement){if(parseFloat(getComputedStyle(x).opacity)<.05)return false}return true};
      const T=[...svg.querySelectorAll('text')].filter(vis).map(e=>({t:e.textContent.slice(0,16),r:e.getBoundingClientRect()}));
      T.forEach(a=>{if(a.r.left<sr.left-1||a.r.right>sr.right+1||a.r.top<sr.top-1||a.r.bottom>sr.bottom+1)out.push('OOB '+a.t)});
      for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i].r,c=T[j].r;const w=Math.min(a.right,c.right)-Math.max(a.left,c.left),h=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(w>3&&h>3)out.push('OVL '+T[i].t+' | '+T[j].t+' ('+Math.round(w)+'x'+Math.round(h)+')')}
      const C=[...svg.querySelectorAll('rect.card')].filter(vis).map(e=>e.getBoundingClientRect());
      T.forEach(a=>C.forEach(c=>{const ix=Math.min(a.r.right,c.right)-Math.max(a.r.left,c.left),iy=Math.min(a.r.bottom,c.bottom)-Math.max(a.r.top,c.top);if(ix>0&&iy>0){const inside=a.r.left>=c.left-1&&a.r.right<=c.right+1&&a.r.top>=c.top-1&&a.r.bottom<=c.bottom+1;if(!inside)out.push('CARD '+a.t)}}));
      return out});
    if(r.length)console.log('L'+k+' scene'+n,r.join(' ; '));
    if(shots.includes(k+':'+n)){await (await p.$('#stage')).screenshot({path:'shot_'+k+'_'+n+'.png'})}
    acc+=sl[n].d;
  }
}
console.log('errors',errs.filter(e=>!/ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();

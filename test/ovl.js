// BK=kiso node ovl.js '["補2",[1,2,3],[T,...]]' → テキスト同士の重なり・枠はみ出し・画面外を検出
const {chromium}=require('playwright');
(async()=>{const [n,idx,Ts]=JSON.parse(process.argv[2]);const bk=process.env.BK||'kiso';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:340}});
await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
for(const i of idx){const dd=await p.evaluate(([bk,n,i])=>__kz.BOOKS.find(x=>x.id===bk).vid[n][i].d,[bk,n,i]);
 for(const T0 of (Ts&&Ts.length?Ts:[dd-.5])){const T=Math.min(T0,dd-.5);
  const r=await p.evaluate(([bk,n,i,T])=>{const B=__kz.BOOKS.find(x=>x.id===bk);const s=B.vid[n][i];
   let o=document.getElementById('ykt');if(o)o.remove();o=document.createElement('div');o.id='ykt';o.style.cssText='position:fixed;left:0;top:0;width:800px;height:340px;z-index:99999;background:#fff';
   o.innerHTML='<div class="stage paused" style="width:800px;height:340px;position:relative"><div class="art" style="width:800px;height:340px"><svg id="art2" viewBox="0 0 800 340" style="--t:'+T+'s;width:800px;height:340px;display:block">'+s.svg({title:'T',ch:0},0)+'</svg></div></div>';document.body.appendChild(o);
   const svg=o.querySelector('svg');const vis=e=>{for(let x=e;x&&x!==svg;x=x.parentNode){if(+getComputedStyle(x).opacity<.5)return false;}return true;};
   const tx=[...svg.querySelectorAll('text')].filter(vis).map(e=>({t:e.textContent,r:e.getBoundingClientRect()}));
   const rc=[...svg.querySelectorAll('rect')].filter(vis).filter(e=>{const st=getComputedStyle(e);return st.stroke!=='none'&&parseFloat(st.strokeWidth)>=1.2&&e.getBoundingClientRect().width>30;}).map(e=>e.getBoundingClientRect());
   const I=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
   const out=[];
   tx.forEach((a,k)=>{if(a.r.left<0||a.r.right>800||a.r.top<0||a.r.bottom>340)out.push('画面外:'+a.t);
    for(let j=k+1;j<tx.length;j++){const c=I(a.r,tx[j].r);if(c>1)out.push('重なり:'+a.t+' / '+tx[j].t);}
    rc.forEach(r=>{const c=I(a.r,r);const ar=a.r.width*a.r.height;if(c>2&&c<ar-2&&!(r.width>a.r.width&&r.height>a.r.height&&a.r.left>=r.left-1&&a.r.right<=r.right+1&&a.r.top>=r.top-1&&a.r.bottom<=r.bottom+1))out.push('枠またぎ:'+a.t);});});
   return out;},[bk,n,i,T]);
  console.log(i,'T='+T.toFixed(1),r.length?JSON.stringify(r):'OK');}}
await b.close();})();

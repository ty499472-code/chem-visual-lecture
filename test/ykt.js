// BK=riron node ykt.js '[[lesson,sceneIdx,T],...]' → ykt_N.png
const {chromium}=require('playwright');
(async()=>{const list=JSON.parse(process.argv[2]);const bk=process.env.BK||'riron';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:340},deviceScaleFactor:1,colorScheme:'light'});
await p.addInitScript(t=>{window.__TH=t},process.env.TH||'');await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
for(let k=0;k<list.length;k++){const [n,i,T]=list[k];
 await p.evaluate(([bk,n,i,T])=>{const B=__kz.BOOKS.find(x=>x.id===bk);const s=B.vid[n][i];
  let o=document.getElementById('ykt');if(o)o.remove();o=document.createElement('div');o.id='ykt';o.style.cssText='position:fixed;left:0;top:0;width:800px;height:340px;z-index:99999;background:#F0F3EF';o.innerHTML='<div class="stage paused" style="width:800px;height:340px;position:relative"><div class="art" style="width:800px;height:340px"><svg id="art2" viewBox="0 0 800 340" style="--t:'+T+'s;width:800px;height:340px;display:block">'+__kz.kReal(s.svg({title:'T'},0))+'</svg></div></div>';document.body.appendChild(o);try{__kz.spin(T)}catch(e){};document.documentElement.setAttribute('data-book','riron');if(window.__TH)document.documentElement.setAttribute('data-theme',window.__TH);},[bk,n,i,T]);
 await p.waitForTimeout(250);await p.screenshot({path:'ykt_'+k+'.png'});}
await b.close();})();

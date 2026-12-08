const {chromium}=require('playwright');
(async()=>{const keys=JSON.parse(process.argv[2]);const bk=process.env.BK||'kiso';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:340},deviceScaleFactor:.75});
await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const list=await p.evaluate(([bk,keys])=>{const B=__kz.BOOKS.find(x=>x.id===bk);const out=[];keys.forEach(k=>{(B.vid[k]||[]).forEach((s,i)=>i>0&&out.push([k,i,Math.max(1,Math.min(s.d-1,s.d*.7))]));});return out;},[bk,keys]);
let n=0;const names=[];
for(const [k,i,T] of list){
 await p.evaluate(([bk,k,i,T])=>{const B=__kz.BOOKS.find(x=>x.id===bk);const s=B.vid[k][i];let o=document.getElementById('ykt');if(o)o.remove();o=document.createElement('div');o.id='ykt';o.style.cssText='position:fixed;left:0;top:0;width:800px;height:340px;z-index:99999;';
  o.innerHTML='<div class="stage paused" style="width:800px;height:340px;position:relative"><div class="art" style="width:800px;height:340px"><svg id="art2" viewBox="0 0 800 340" style="--t:'+T+'s;width:800px;height:340px;display:block">'+__kz.kReal(s.svg({title:'T',ch:0},0))+'</svg></div></div>';document.body.appendChild(o);try{__kz.spin(T)}catch(e){}},[bk,k,i,T]);
 await p.waitForTimeout(120);await p.screenshot({path:'au_'+n+'.png'});names.push(k+':'+i);n++;}
console.log(JSON.stringify(names));await b.close();})();

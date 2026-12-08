// 全挑戦動画の全場面を、場面の最後(答えカード表示後)でスクリーンショット
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:340}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const list=await p.evaluate(()=>{const o=[];for(const k in __kz.CHAL)__kz.CHAL[k].forEach((q,i)=>{if(q.vid)q.vid.sc.forEach((s,j)=>o.push([k,i,j,s.d]))});return o;});
console.log(list.length);
let n=0;const names=[];
for(const [k,i,j,d] of list){
 await p.evaluate(([k,i,j,d])=>{let o=document.getElementById('ykt');if(o)o.remove();o=document.createElement('div');o.id='ykt';o.style.cssText='position:fixed;left:0;top:0;width:800px;height:340px;z-index:99999';const s=__kz.CHAL[k][i].vid.sc[j];
  o.innerHTML='<div class="stage" style="width:800px;height:340px;position:relative"><div class="art"><svg id="art2" viewBox="0 0 800 340" style="--t:'+(d-0.2)+'s">'+__kz.kReal(s.svg())+'</svg></div></div>';document.body.appendChild(o);},[k,i,j,d]);
 await p.waitForTimeout(150);await p.screenshot({path:'cva_'+n+'.png'});names.push(k+'-'+i+'-'+j);n++;}
require('fs').writeFileSync('cva_names.json',JSON.stringify(names));
await b.close();})();

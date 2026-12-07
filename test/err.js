const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGE '+e.message));await p.goto('file:///home/claude/chem-dbg.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const out=[];const B=__kz.BOOKS.find(x=>x.id==='riron');
 for(const n in B.vid){B.vid[n].forEach((s,i)=>{if(i===0)return;try{const t=s.svg({title:'T'},0);if(/NaN|undefined|\[object/.test(t))out.push(n+':'+i+' bad '+(t.match(/.{20}(NaN|undefined|\[object).{20}/)||[''])[0]);
  const d=s.d;if(!(d>0))out.push(n+':'+i+' d');(s.caps||[]).forEach(c=>{if(c[0]>d)out.push(n+':'+i+' cap after d')});}catch(e){out.push(n+':'+i+' '+e.message)}});}
 return out;});
console.log(JSON.stringify(errs.concat(r)));await b.close();})();

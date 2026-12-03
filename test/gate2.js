const {chromium}=require('playwright');const fs=require('fs');
const code=fs.readFileSync('/home/claude/chem-visual-lecture/web/content/kiso.pack','utf8').trim();
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load'))errs.push(m.text())});
await p.addInitScript(({code})=>{window.firebase={initializeApp(){},auth(){return {isSignInWithEmailLink:()=>false,onAuthStateChanged(cb){setTimeout(()=>cb({email:'a@b.jp'}),30)},signOut(){}}},firestore(){return {doc(path){return {get(){return Promise.resolve(path.startsWith('members/')?{exists:true,data:()=>({})}:{exists:true,data:()=>({pack:code})});}}}}}};},{code});
await p.goto('file:///home/claude/chem-visual-lecture/web/public/index.html');await p.waitForTimeout(1200);
const rows=await p.evaluate(()=>[...document.querySelectorAll('.row[data-open]')].map(r=>r.dataset.open));
let ok=0;for(const r of rows){const has=await p.evaluate(i=>!!document.querySelector('.row[data-open="'+i+'"] .rd, .row[data-open="'+i+'"]'),r);
 await p.click('.row[data-open="'+r+'"]').catch(()=>{});await p.waitForTimeout(250);
 const tot=await p.evaluate(()=>{const d=window.__dbg&&window.__dbg();return d&&d.S?d.S.total:-1});
 if(tot>20){ok++;await p.evaluate(()=>{const d=window.__dbg();d.S.t=Math.min(30,d.S.total-1)});await p.waitForTimeout(150);}
 await p.evaluate(()=>{const b=document.querySelector('.back,#back');if(b)b.click();}).catch(()=>{});await p.waitForTimeout(100);
 if(!await p.$('.row[data-open]'))await p.goBack().catch(()=>{});}
console.log('opened videos',ok,'errors',errs.slice(0,3));await b.close();})();

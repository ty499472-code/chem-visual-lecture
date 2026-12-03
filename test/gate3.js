const {chromium}=require('playwright');const fs=require('fs');
const code=fs.readFileSync('/home/claude/chem-visual-lecture/web/content/kiso.pack','utf8').trim();
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(({code})=>{window.__W=[];window.firebase={initializeApp(){},auth(){return {isSignInWithEmailLink:()=>false,onAuthStateChanged(cb){setTimeout(()=>cb({email:'A@b.jp'}),30)},signOut(){}}},firestore(){return {doc(path){return {
 get(){if(path.endsWith('/progress/clear'))return Promise.resolve({exists:true,data:()=>({c:{'kiso:7':1}})});
  return Promise.resolve(path.startsWith('members/')?{exists:true,data:()=>({})}:{exists:true,data:()=>({pack:code})});},
 set(v){window.__W.push([path,JSON.stringify(v)]);return Promise.resolve();}}}}}};},{code});
await p.goto('file:///home/claude/chem-visual-lecture/web/public/index.html');await p.waitForTimeout(1500);
console.log('clear marks',await p.$$eval('.clr',a=>a.length), 'rows',await p.$$eval('.row',a=>a.length));
console.log('LS keys',await p.evaluate(()=>Object.keys(localStorage)));
console.log(errs);await b.close();})();

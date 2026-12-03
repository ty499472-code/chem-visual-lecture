const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>{window.__w=[];const store={'members/a@b.jp':{active:true}};
 window.firebase={initializeApp(){},auth(){return {isSignInWithEmailLink:()=>false,onAuthStateChanged(cb){setTimeout(()=>cb({email:'ty499472@gmail.com'}),20)},signOut(){}}},
  firestore(){return {doc(path){return {set(v,o){window.__w.push([path,Object.keys(v)]);store[path]=Object.assign(store[path]||{},v);return Promise.resolve();}}},
   collection(){return {get(){return Promise.resolve({forEach(f){Object.keys(store).forEach(k=>f({id:k.split('/')[1],data:()=>store[k]}))}})}}}}}};});
await p.goto('file:///home/claude/chem-visual-lecture/web/public/admin.html');await p.waitForTimeout(500);
await p.fill('#em','New@Buyer.jp');await p.click('#add');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>[document.getElementById('adm').style.display,document.getElementById('m2').textContent,document.getElementById('tb').innerText.replace(/\n/g,'|'),JSON.stringify(window.__w)]),errs);
await b.close();})();

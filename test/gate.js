const {chromium}=require('playwright');const fs=require('fs');
const code=fs.readFileSync('/home/claude/chem-visual-lecture/web/content/kiso.pack','utf8').trim();
async function run(name,user,member){
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(({code,user,member})=>{
    window.firebase={initializeApp(){},auth(){return {isSignInWithEmailLink:()=>false,onAuthStateChanged(cb){setTimeout(()=>cb(user?{email:user}:null),30)},sendSignInLinkToEmail:()=>Promise.resolve(),signOut:()=>Promise.resolve()}},
     firestore(){return {doc(path){return {get(){
       if(path.startsWith('members/'))return Promise.resolve({exists:member,data:()=>({active:true})});
       if(!member){const e=new Error('denied');e.code='permission-denied';return Promise.reject(e);}
       return Promise.resolve({exists:true,data:()=>({pack:code})});}};}};}};
  },{code,user,member});
  await p.goto('file:///home/claude/chem-visual-lecture/web/public/index.html');await p.waitForTimeout(800);
  const r=await p.evaluate(()=>({gate:document.getElementById('gate')&&document.getElementById('gate').style.display,text:(document.getElementById('gate')||{}).innerText||'',hasL1:typeof L1!=='undefined',rows:document.querySelectorAll('.row').length,hasQZ:typeof QZ!=='undefined'&&Object.keys(QZ).length}));
  console.log(name,JSON.stringify(r).slice(0,300),'ERR',JSON.stringify(errs.filter(x=>!x.includes('Failed to load'))));
  if(member){await p.click('.row[data-open="6"]');await p.waitForTimeout(300);await p.click('#play');await p.waitForTimeout(2500);const t=await p.evaluate(()=>{const d=window.__dbg();return [d.S.t,d.S.total]});console.log('play',t);await p.screenshot({path:'gate_play.png'});}await p.screenshot({path:'gate_'+name+'.png'});await b.close();}
(async()=>{await run('anon',null,false);await run('nonmember','x@y.jp',false);await run('member','a@b.jp',true);})();

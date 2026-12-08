const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});p.on('console',m=>console.log('C',m.text().slice(0,150)));p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///tmp/idx_old.html');await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>typeof GATE+' '+typeof showHome+' '+document.title));await p.evaluate(()=>{document.getElementById('gate')&&(document.getElementById('gate').style.display='none');GATE.news=function(cb){cb([{id:3,d:'2026/12/08',t:'第6回を追加しました',b:'電子配置の回を公開しました。\n感想をお待ちしています。'},{id:2,d:'2026/12/01',t:'無料公開を始めました',b:''}])};try{showHome()}catch(e){console.log('sh',e.message)}});
await p.waitForTimeout(500);await p.screenshot({path:'nw.png'});await b.close()})()

const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
await p.goto('file:///home/claude/chem-visual-lecture/web/public/_t.html');await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>{__G.news=function(cb){cb([{id:3,d:'2026/12/08',t:'第6回を追加しました',b:'電子配置の回を公開しました。\n感想をお待ちしています。'},{id:2,d:'2026/12/01',t:'無料公開を始めました',b:''}])};try{__sh();return 'shown'}catch(e){return 'sh '+e.message}}));
await p.waitForTimeout(500);await p.evaluate(()=>window.scrollTo(0,640));await p.waitForTimeout(200);await p.screenshot({path:'nw.png'});await b.close()})()

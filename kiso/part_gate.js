/* ================= 購入者ゲート(Firebase) =================
   ・授業の中身(lessons/kw/問題)は、ログイン済みの購入者にだけ Firestore から配信される
   ・ログインはメールリンク。購入者は members/{メール} に登録されている人 */
function evalContent(code){eval(code);}
function unpack(b64){var bin=atob(b64),u=new Uint8Array(bin.length),i;for(i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();}
var GATE=(function(){
  var fb=null,auth=null,db=null,box=null,curEmail="";
  function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstChild;}
  function show(html){
    if(!box){box=el('<div id="gate" style="position:fixed;inset:0;z-index:99999;background:#F1F3EE;display:flex;align-items:center;justify-content:center;padding:20px;font-family:var(--sans,sans-serif)"></div>');document.body.appendChild(box);}
    box.style.display="flex";box.innerHTML='<div style="max-width:420px;width:100%;background:#fff;border:1px solid #CBD6D0;border-radius:18px;padding:28px 26px;box-shadow:0 6px 24px rgba(0,0,0,.08)">'+html+'</div>';
  }
  function hide(){if(box)box.style.display="none";}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  var H='<h2 style="margin:0 0 6px;font-size:20px;color:#16262B">化学 ビジュアル講義</h2>';
  var BTN='style="width:100%;padding:12px;border:0;border-radius:10px;background:#1F7A66;color:#fff;font-size:16px;font-weight:700;cursor:pointer"';
  function loginForm(msg){
    show(H+'<p style="margin:0 0 16px;color:#52625E;font-size:14px;line-height:1.7">ご購入のメールアドレスを入力してください。ログイン用のリンクをお送りします。</p>'
      +'<input id="gMail" type="email" autocomplete="email" placeholder="メールアドレス" style="width:100%;box-sizing:border-box;padding:12px;font-size:16px;border:1.5px solid #9FB3AC;border-radius:10px;margin-bottom:12px">'
      +'<button id="gSend" '+BTN+'>ログインリンクを送る</button>'
      +'<p id="gMsg" style="margin:14px 0 0;font-size:14px;color:#B3412F;min-height:20px">'+(msg?esc(msg):'')+'</p>');
    document.getElementById("gSend").onclick=function(){
      var m=(document.getElementById("gMail").value||"").trim().toLowerCase(),g=document.getElementById("gMsg");
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){g.textContent="メールアドレスを確認してください。";return;}
      g.style.color="#52625E";g.textContent="送信中…";
      auth.sendSignInLinkToEmail(m,{url:location.origin+location.pathname,handleCodeInApp:true}).then(function(){
        try{localStorage.setItem("gateEmail",m);}catch(e){}
        show(H+'<p style="color:#16262B;font-size:15px;line-height:1.8">'+esc(m)+' にメールを送りました。<br>メール内のリンクを、この端末で開いてください。</p><p style="color:#52625E;font-size:13px">届かないときは、迷惑メールフォルダも確認してください。</p><button id="gBack" '+BTN+'>メールアドレスを入れなおす</button>');
        document.getElementById("gBack").onclick=function(){loginForm();};
      }).catch(function(e){g.style.color="#B3412F";g.textContent="送信できませんでした。しばらくしてからもう一度お試しください。";});
    };
  }
  function denied(email){
    show(H+'<p style="color:#16262B;font-size:15px;line-height:1.8">'+esc(email)+' は、購入者として登録されていません。</p><p style="color:#52625E;font-size:13px;line-height:1.7">ご購入時のメールアドレスでログインしているかを確認してください。</p><button id="gOut" '+BTN+'>別のメールアドレスでログイン</button>');
    document.getElementById("gOut").onclick=function(){auth.signOut();};
  }
  function loadContent(user){
    show(H+'<p style="color:#52625E;font-size:15px">読み込み中…</p>');
    var email=(user.email||"").toLowerCase();curEmail=email;
    db.doc("members/"+email).get().then(function(m){
      if(!m.exists||m.data().active===false){denied(email);return null;}
      return db.doc("content/kiso").get();
    }).then(function(c){
      if(c===null||c===undefined)return;
      if(!c.exists||!c.data().pack){show(H+'<p style="color:#B3412F">教材を取得できませんでした。</p>');return;}
      return Promise.all([unpack(c.data().pack),loadProgress(email)]).then(function(r){
        var code=r[0];
        evalContent(code);
        var sv=null;try{sv=localStorage.getItem("chem-book");}catch(e){}
        var id0=sv||"kiso";
        loadBook(id0,function(){setBook(id0);showHome();hide();addOut(email);setTimeout(prefetch,2500);});
      });
    }).catch(function(e){
      try{console.error("gate:",e&&e.message);}catch(x){}
      if(e&&e.code==="permission-denied")denied(email);
      else show(H+'<p style="color:#B3412F;font-size:15px">読み込めませんでした。通信を確認して、ページを更新してください。</p>');
    });
  }
  /* 本ごとの中身(content/<id>)を、開くときに読み込む。読み込み済みなら何もしない */
  function loadBook(id,cb,quiet){
    var b=BOOKS.filter(function(x){return x.id===id;})[0];
    if(!b||!b.pk||b.pkLoaded){cb();return;}
    (b.pkWait=b.pkWait||[]).push(cb);
    if(b.pkWait.length>1)return;
    db.doc("content/"+b.pk).get().then(function(c){
      if(!c.exists||!c.data().pack)throw new Error("none");
      return unpack(c.data().pack);
    }).then(function(code){
      window.__EV(code);b.pkLoaded=true;var w=b.pkWait;b.pkWait=null;w.forEach(function(f){f();});
    }).catch(function(e){
      b.pkWait=null;try{console.error("book:",e&&e.message);}catch(x){}
      if(!quiet)alert("この本の中身を読み込めませんでした。通信を確認して、もう一度お試しください。");
    });
  }
  function prefetch(){BOOKS.forEach(function(b){if(b.pk&&!b.pkLoaded&&!b.pkWait)loadBook(b.id,function(){},true);});}
  /* 学習の記録(Clear)は、メールアドレスごとに Firestore へ保存。端末が変わっても引き継がれる */
  function loadProgress(email){
    var loc={},path="members/"+email+"/progress/clear";
    CLR_KEY="chem-clear:"+email;
    try{loc=JSON.parse(localStorage.getItem(CLR_KEY)||"{}");}catch(e){loc={};}
    CLR_HOOK=function(c){db.doc(path).set({c:c}).catch(function(){});};
    return db.doc(path).get().then(function(d){
      var r=d.exists&&d.data().c?d.data().c:{},m={},k,more=false;
      for(k in r)m[k]=1;for(k in loc){if(!m[k])more=true;m[k]=1;}
      CLR=m;try{localStorage.setItem(CLR_KEY,JSON.stringify(m));}catch(e){}
      if(more)CLR_HOOK(m);
    },function(){CLR=loc;});
  }
  function addOut(email){
    if(document.getElementById("gLogout"))return;
    var b=el('<button id="gLogout" style="position:fixed;right:10px;bottom:10px;z-index:9999;font-size:12px;padding:6px 10px;border:1px solid #9FB3AC;border-radius:8px;background:#fff;color:#52625E;cursor:pointer">ログアウト</button>');
    b.title=email;b.onclick=function(){auth.signOut().then(function(){location.reload();});};document.body.appendChild(b);
  }
  return {book:loadBook,getDoc:function(p){return db.doc(p).get();},email:function(){return curEmail;},start:function(){
    fb=window.firebase;
    if(!fb||!window.FIREBASE_CONFIG){show(H+'<p style="color:#B3412F;font-size:15px">接続の設定が見つかりません。</p>');return;}
    fb.initializeApp(window.FIREBASE_CONFIG);auth=fb.auth();db=fb.firestore();
    show(H+'<p style="color:#52625E;font-size:15px">確認中…</p>');
    var go=function(){
      auth.onAuthStateChanged(function(u){if(u)loadContent(u);else loginForm();});
    };
    if(auth.isSignInWithEmailLink(location.href)){
      var em=null;try{em=localStorage.getItem("gateEmail");}catch(e){}
      if(!em)em=(prompt("確認のため、ログイン用メールを送ったメールアドレスを入力してください")||"").trim().toLowerCase();
      auth.signInWithEmailLink(em,location.href).then(function(){history.replaceState(null,"",location.pathname);try{localStorage.removeItem("gateEmail");}catch(e){}go();}).catch(function(){history.replaceState(null,"",location.pathname);go();});
    }else go();
  }};
})();

# 挑戦問題: 「解答を見る」と「解説を見る(動画)」に分ける。第2回 挑戦1 の解説動画を試作。
PLAYER = r'''
/* ---- 挑戦問題の解説動画(ミニプレイヤー) ---- */
(function(){
var st=document.createElement("style");st.textContent=
"#chal .cvp{margin:8px 0 10px}#chal .cvp .stage{border-radius:12px}"+
"#chal .cvc{display:flex;align-items:center;gap:10px;margin-top:8px}"+
"#chal .cvc button{font:inherit;font-weight:700;font-size:13px;padding:5px 14px;border-radius:99px;border:1.5px solid var(--accent);background:var(--surface);color:var(--accent);cursor:pointer}"+
"#chal .cvc button:hover{background:var(--accent);color:var(--accent-ink,#fff)}"+
"#chal .cvc .cvb{flex:1;height:6px;border-radius:9px;background:var(--line);overflow:hidden}#chal .cvc .cvb i{display:block;height:100%;width:0;background:var(--accent)}"+
"#chal .cvc .cvt{font:12px var(--mono);color:var(--muted)}";
document.head.appendChild(st);
var CV=null;
function cvStop(){if(CV){cancelAnimationFrame(CV.raf);CV=null;}}
window.cvStop=cvStop;
function cvStart(box,vid,tag){
  cvStop();
  var art=box.querySelector("svg"),cap=box.querySelector(".cap"),stage=box.querySelector(".stage"),bar=box.querySelector(".cvb i"),tm=box.querySelector(".cvt"),pb=box.querySelector("[data-cvp]");
  var sc=vid.sc,tot=0;sc.forEach(function(s){tot+=s.d;});
  var S={t:0,si:-1,ci:-1,last:performance.now(),play:true,tag:tag};CV=S;
  function fmt(x){x=Math.floor(x);return Math.floor(x/60)+":"+("0"+x%60).slice(-2);}
  function frame(now){
    if(CV!==S)return;
    if(S.play){S.t+=Math.min(.1,(now-S.last)/1000);}
    S.last=now;
    if(S.t>=tot){S.t=tot;S.play=false;stage.classList.add("paused");pb.textContent="↻ もう一度";}
    var acc=0,si=sc.length-1,start=0,i;
    for(i=0;i<sc.length;i++){if(S.t<acc+sc[i].d){si=i;start=acc;break;}acc+=sc[i].d;if(i===sc.length-1)start=acc-sc[i].d;}
    var local=Math.min(S.t-start,sc[si].d);
    if(si!==S.si){art.style.setProperty("--t",local.toFixed(2)+"s");art.innerHTML=kReal(sc[si].svg());S.si=si;S.ci=-1;}
    var ci=0;sc[si].caps.forEach(function(c,k){if(c[0]<=local)ci=k;});
    if(ci!==S.ci){cap.innerHTML="<span>"+kwHi(sc[si].caps[ci][1],S.tag)+"</span>";S.ci=ci;}
    bar.style.width=(S.t/tot*100).toFixed(1)+"%";tm.textContent=fmt(S.t)+" / "+fmt(tot);
    S.raf=requestAnimationFrame(frame);
  }
  stage.classList.remove("paused");pb.textContent="❚❚ 一時停止";
  S.toggle=function(){
    if(S.t>=tot){S.t=0;S.si=-1;S.play=true;stage.classList.remove("paused");pb.textContent="❚❚ 一時停止";return;}
    S.play=!S.play;stage.classList.toggle("paused",!S.play);pb.textContent=S.play?"❚❚ 一時停止":"▶ 再生";
  };
  S.raf=requestAnimationFrame(frame);
}
document.addEventListener("toggle",function(e){
  var d=e.target;if(!d||!d.classList||!d.classList.contains("dv"))return;
  var box=d.querySelector(".cvp");if(!box)return;
  if(d.open){var a=CH_CUR&&CH_CUR[+d.getAttribute("data-qi")];if(a&&a.vid)cvStart(box,a.vid,CH_TAG);}
  else cvStop();
},true);
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-cvp]");if(b&&CV){e.stopImmediatePropagation();CV.toggle();}
},true);
})();
'''
OLD_ITEM = """    h+='<details><summary>解答・解説を見る</summary><div class="an">'+q.ans+'</div><div class="sl">'+q.sol.map(function(s){return '<span class="ln">'+s+'</span>';}).join("")+'</div></details></section>';
  });"""
NEW_ITEM = """    h+='<details><summary>解答を見る</summary><div class="an">'+q.ans+'</div></details>';
    h+='<details class="dv" data-qi="'+qi+'"><summary>解説を見る'+(q.vid?'(動画)':'')+'</summary>'+(q.vid?'<div class="cvp"><div class="stage paused"><div class="art"><svg viewBox="0 0 800 340" role="img" aria-label="解説動画"></svg></div><div class="cap"></div></div><div class="cvc"><button type="button" data-cvp>▶ 再生</button><div class="cvb"><i></i></div><span class="cvt">0:00</span></div></div>':'')+'<div class="sl">'+q.sol.map(function(s){return '<span class="ln">'+s+'</span>';}).join("")+'</div></details></section>';
  });"""
OLD_HEAD = "  a.forEach(function(q){\n    h+='<section class=\"cq\">"
NEW_HEAD = "  CH_CUR=a;CH_TAG=p.tag;a.forEach(function(q,qi){\n    h+='<section class=\"cq\">"
for f in ['/home/claude/chem-all.html','web/public/index.html']:
    t=open(f,encoding='utf-8').read()
    assert t.count(OLD_ITEM)==1,f
    t=t.replace(OLD_ITEM,NEW_ITEM)
    assert t.count(OLD_HEAD)==1,f
    t=t.replace(OLD_HEAD,NEW_HEAD)
    t=t.replace('function closeCh(){var c=','var CH_CUR=null,CH_TAG=null;\nfunction closeCh(){if(window.cvStop)window.cvStop();var c=',1)
    t=t.replace('ヒントと解答・解説は、押すと開きます。','ヒント・解答・解説は、押すと開きます。')
    i=t.index('/* ---- 資料(章の一覧表) ---- */')
    t=t[:i]+PLAYER+t[i:]
    open(f,'w',encoding='utf-8').write(t);print(f)

import re,glob
d='/home/claude/kiso/'
org=open('/home/claude/organic-general.html').read().split('\n')
L=lambda a,b:'\n'.join(org[a-1:b])
head=L(1,189).replace('有機化学 ビジュアル講義','化学 ビジュアル講義').replace('<span class="brand">大学受験 化学 ・ 有機</span>','<span class="brand">大学受験 化学</span><nav class="tabs" id="tabs" aria-label="分野"></nav>')
head=head.replace('</style>','''.mv{animation:mv var(--dur,2s) linear infinite both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes mv{0%{transform:translate(0,0);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translate(var(--mx,0px),var(--my,0px));opacity:0}}
.lvl{transform-box:fill-box;transform-origin:50% 100%;animation:lvl var(--dur,10s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes lvl{from{transform:scaleY(var(--s0,.1))}to{transform:scaleY(var(--s1,1))}}
.bx{animation:bxk var(--px,3s) linear infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s) - var(--ph,0s))}@keyframes bxk{from{transform:translateX(0)}to{transform:translateX(var(--rx,0px))}}
.by{animation:byk var(--px,3s) linear infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s) - var(--ph,0s))}@keyframes byk{from{transform:translateY(0)}to{transform:translateY(var(--rx,0px))}}
.jit{animation:jit var(--dur,.4s) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes jit{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}
.draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw var(--dur,2s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.trv{animation:trv var(--dur,2s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes trv{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}
.shk{animation:shk .3s ease-in-out var(--n,10) alternate both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes tilt{from{transform:rotate(0)}to{transform:rotate(var(--a,50deg))}}
.tilt{animation:tilt var(--dur,2s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
text.atxb{font-family:var(--sans)}
@keyframes sz{from{transform:scale(var(--s0,1))}to{transform:scale(var(--s1,1))}}
.sz{animation:sz var(--dur,2s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes orb{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.orb{animation:orb var(--dur,4s) linear infinite;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes vib{from{transform:translate(calc(var(--ax,2px)*-1),calc(var(--ay,2px)*-.7))}to{transform:translate(var(--ax,2px),calc(var(--ay,2px)*.7))}}
.vib{animation:vib var(--dur,.4s) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes shk{from{transform:translate(0,0) rotate(0)}to{transform:translate(7px,-5px) rotate(5deg)}}
.stage.paused .mv,.stage.paused .lvl,.stage.paused .draw,.stage.paused .jit,.stage.paused .bx,.stage.paused .by,.stage.paused .trv,.stage.paused .vib,.stage.paused .orb,.stage.paused .sz,.stage.paused .tilt,.stage.paused .shk{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.mv,.lvl,.trv,.tilt,.vib,.orb,.sz,.shk,.jit,.draw,.bx,.by{animation:none}}
.kw.ref{border-style:dashed}
.retbar{margin:0 0 10px}
.tabs{display:flex;gap:4px;overflow-x:auto;max-width:100%}
.tabs button{border:0;background:none;padding:6px 14px;border-radius:999px;font-size:14px;font-weight:500;color:var(--muted);cursor:pointer;white-space:nowrap}
.tabs button:hover:not(:disabled){background:var(--accent-soft)}
.tabs button[aria-selected="true"]{background:var(--accent);color:var(--accent-ink)}
.tabs button:disabled{opacity:.45;cursor:default}
.tabs small{font-size:10px;margin-left:4px}
</style>''',1)
front=L(190,194)
o=L(195,1009)
o=o.replace('var CHAPTERS=[','var CH_O=[',1)
o=re.sub(r'var PAGES=\[\];\nvar KWS=\{\};\nCHAPTERS\.forEach[^\n]*\n','var KW_O={};\n',o,count=1)
o=o.replace('var VIDEOS={','var VID_O={',1).replace('KWS[','KW_O[')
assert 'CHAPTERS.forEach' not in o
k=open(d+'part_common.js').read()
k=k.replace('var CHAPTERS=[','var CH_K=[',1)
k=re.sub(r'var PAGES=\[\];\nvar KWS=\{\};\nCHAPTERS\.forEach[^\n]*\n','var KW_K={};\n',k,count=1)
assert 'CHAPTERS.forEach' not in k
lessons=''.join(open(f).read() for f in sorted(glob.glob(d+'part_l[0-9]*.js')))
kws=''.join(open(f).read() for f in sorted(glob.glob(d+'part_kw*.js'))).replace('KWS[','KW_K[')
books='''
var CHAPTERS=CH_O,PAGES=[],KWS=KW_O,VIDEOS=VID_O,BK=null;
var BOOKS=[
 {id:"kiso",name:"化学基礎",ch:CH_K,kw:KW_K,vid:{1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,"補4":L4S,"ド4":L4D,"基4":L4B,"発4":L4A,5:L5,"補5":L5S,6:L6,7:L7},lead:"動く図で、原子の構造から酸化還元まで。章を開くと、各回の動画が順に再生されます。"},
 {id:"riron",name:"理論化学",soon:1},
 {id:"muki",name:"無機化学",soon:1},
 {id:"yuki",name:"有機化学",ch:CH_O,kw:KW_O,vid:VID_O,lead:"動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。"}
];
function renderTabs(){
  var t=document.getElementById("tabs");if(!t)return;
  t.innerHTML=BOOKS.map(function(b){return '<button data-book="'+b.id+'" role="tab" aria-selected="'+(BK&&BK.id===b.id?'true':'false')+'"'+(b.soon?' disabled':'')+'>'+b.name+(b.soon?'<small>準備中</small>':'')+'</button>';}).join("");
}
function setBook(id){
  var b=BOOKS.filter(function(x){return x.id===id&&!x.soon})[0]||BOOKS[0];
  cancelAnimationFrame(S.raf);S.playing=false;
  BK=b;CHAPTERS=b.ch;KWS=b.kw;VIDEOS=b.vid;PAGES.length=0;
  CHAPTERS.forEach(function(c,ci){c.pages.forEach(function(p){PAGES.push({i:PAGES.length,ch:ci,tag:p[0],title:p[1],ref:p[2]});});});
  try{localStorage.setItem("chem-book",b.id);}catch(er){}
  renderTabs();showCover();
}
'''
tail=L(1010,len(org))
tail=tail.replace('<h1>有機化学</h1>',"<h1>'+BK.name+'</h1>").replace('動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。',"'+BK.lead+'")
tail=tail.replace("全5章 ・ '","全'+CHAPTERS.length+'章 ・ '").replace('制作中の試作版です。','制作中です。').replace('organic-ed','chem-ed')
tail=tail.replace('var t=e.target.closest("button");if(!t)return;','var t=e.target.closest("button");if(!t)return;\n  if(t.hasAttribute("data-book")){setBook(t.getAttribute("data-book"));return;}',1)
tail=tail.replace('applyEd();showCover();','var sv=null;try{sv=localStorage.getItem("chem-book");}catch(er){}\napplyEd();setBook(sv||"kiso");')
assert 'setBook(sv' in tail and 'BK.name' in tail and 'data-book' in tail
gl=open(d+'part_gloss.js').read()+open(d+'part_quiz.js').read()
open('/home/claude/chem-all.html','w').write(head+'\n'+front+'\n'+o+'\n'+k+lessons+kws+books+gl+tail)

# ===== WEB BUILD: 購入者ゲート版(中身は別配信) =====
import os,json
W='/home/claude/chem-visual-lecture/web/'
os.makedirs(W+'public',exist_ok=True)
q=open(d+'part_quiz.js').read()
qi=q.index('/* ---- 問題データ ---- */')
qeng,qdat=q[:qi],q[qi:]
dbgline='window.__dbg=function(){return {S:S,CLR:CLR};};'
qdat=qdat.replace(dbgline,'')
gl_eng=open(d+'part_gloss.js').read()+qeng+dbgline+'\n'
books_w=books.replace('vid:{1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,"補4":L4S,"ド4":L4D,"基4":L4B,"発4":L4A,5:L5,"補5":L5S,6:L6,7:L7}','vid:{}')
assert books_w!=books
gate=open(d+'part_gate.js').read()
tail_w=tail.replace('var sv=null;try{sv=localStorage.getItem("chem-book");}catch(er){}\napplyEd();setBook(sv||"kiso");','applyEd();GATE.start();')
assert 'GATE.start' in tail_w
content=lessons+kws+qdat+'\nBOOKS[0].vid={1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,5:L5,"補5":L5S,6:L6,7:L7};\n'
cdn='<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script><script src="config.js"></script>\n'
open(W+'public/index.html','w').write(head+'\n'+cdn+front+'\n'+o+'\n'+k+books_w+gl_eng+gate+tail_w)
os.makedirs(W+'content',exist_ok=True)
open(W+'content/kiso.js','w').write(content)
print('WEB',len(content),os.path.getsize(W+'public/index.html'))

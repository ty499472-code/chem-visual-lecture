import re,glob
d='/home/claude/kiso/'
org=open('/home/claude/organic-general.html').read().split('\n')
L=lambda a,b:'\n'.join(org[a-1:b])
head=L(1,189).replace('有機化学 ビジュアル講義','化学 ビジュアル講義').replace('<span class="brand">大学受験 化学 ・ 有機</span>','<span class="brand">大学受験 化学</span><nav class="tabs" id="tabs" aria-label="分野"></nav>')
head=head.replace('</style>',open('/home/claude/kiso/part_theme.css').read()+'</style>',1)
head=head.replace('</style>','''.mv{animation:mv var(--dur,2s) linear infinite both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes mv{0%{transform:translate(0,0);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translate(var(--mx,0px),var(--my,0px));opacity:0}}
.lvl{transform-box:fill-box;transform-origin:50% 100%;animation:lvl var(--dur,10s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes lvl{from{transform:scaleY(var(--s0,.1))}to{transform:scaleY(var(--s1,1))}}
.bx{animation:bxk var(--px,3s) linear infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s) - var(--ph,0s))}@keyframes bxk{from{transform:translateX(0)}to{transform:translateX(var(--rx,0px))}}
.by{animation:byk var(--px,3s) linear infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s) - var(--ph,0s))}@keyframes byk{from{transform:translateY(0)}to{transform:translateY(var(--rx,0px))}}
.sw{animation:swk .001s steps(1) both;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes swk{from{opacity:0}to{opacity:1}}
.swo{animation:swo .001s steps(1) both;animation-delay:calc(var(--d,0s) - var(--t,0s))}@keyframes swo{from{opacity:1}to{opacity:0}}
.zm{transform-origin:0 0;animation:zmk var(--dur,1.6s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes zmk{from{transform:scale(var(--s0,1))}to{transform:scale(var(--s1,1))}}
.tr1{animation:tr1 var(--dur,4s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes tr1{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}
.jit{animation:jit var(--dur,.4s) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes jit{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}
.draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw var(--dur,2s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.trv{animation:trv var(--dur,2s) linear both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes trv{from{transform:translate(0,0)}to{transform:translate(var(--mx,0px),var(--my,0px))}}
.shk{animation:shk .3s ease-in-out var(--n,10) alternate both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes tilt{from{transform:rotate(0)}to{transform:rotate(var(--a,50deg))}}
.rot3{transform-box:view-box;transform-origin:0 0;animation:rot3 var(--dur,3s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes rot3{from{transform:none}to{transform:var(--tf)}}
.stage.paused .rot3{animation-play-state:paused}
.tilt{animation:tilt var(--dur,2s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
text.atxb{font-family:var(--sans)}
@keyframes sz{from{transform:scale(var(--s0,1))}to{transform:scale(var(--s1,1))}}
.sz{animation:sz var(--dur,2s) ease-in-out both;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes orb{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.orb{animation:orb var(--dur,4s) linear infinite;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes vib{from{transform:translate(calc(var(--ax,2px)*-1),calc(var(--ay,2px)*-.7))}to{transform:translate(var(--ax,2px),calc(var(--ay,2px)*.7))}}
.vib{animation:vib var(--dur,.4s) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) - var(--t,0s))}
@keyframes shk{from{transform:translate(0,0) rotate(0)}to{transform:translate(7px,-5px) rotate(5deg)}}
.stage.paused .mv,.stage.paused .lvl,.stage.paused .draw,.stage.paused .jit,.stage.paused .tr1,.stage.paused .zm,.stage.paused .bx,.stage.paused .by,.stage.paused .trv,.stage.paused .vib,.stage.paused .orb,.stage.paused .sz,.stage.paused .tilt,.stage.paused .shk{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.mv,.lvl,.trv,.tilt,.vib,.orb,.sz,.shk,.jit,.tr1,.draw,.bx,.by{animation:none}}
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
o=L(195,1009).replace('動画あり','本編')
o=o.replace('var CHAPTERS=[','var CH_O=[',1)
_old='{roman:"Ⅴ",title:"入試で差がつく整理",pages:[[16,"反応のつながり図",0],[17,"構造決定の演習",0]]}'
assert _old in o
o=o.replace(_old,'{roman:"Ⅴ",title:"天然高分子",pages:[[16,"単糖と二糖",0],[17,"多糖",0],[18,"アミノ酸とタンパク質",0],[19,"核酸と酵素",0]]},\n {roman:"Ⅵ",title:"合成高分子",pages:[[20,"合成繊維",0],[21,"合成樹脂とゴム",0],[22,"機能性高分子",0]]},\n {roman:"Ⅶ",title:"入試で差がつく整理",pages:[[23,"反応のつながり図",0],[24,"構造決定の演習",0]]}',1)
o=re.sub(r'var PAGES=\[\];\nvar KWS=\{\};\nCHAPTERS\.forEach[^\n]*\n','var KW_O={};\n',o,count=1)
o=o.replace('var VIDEOS={','var VID_O={',1).replace('KWS[','KW_O[')
assert 'CHAPTERS.forEach' not in o
k=open(d+'part_common.js').read()
k=k.replace('var CHAPTERS=[','var CH_K=[',1)
k=re.sub(r'var PAGES=\[\];\nvar KWS=\{\};\nCHAPTERS\.forEach[^\n]*\n','var KW_K={};\n',k,count=1)
assert 'CHAPTERS.forEach' not in k
k=k+open(d+'part_rmcommon.js').read()
lessons_l=''.join(open(f).read() for f in sorted(glob.glob(d+'part_l[0-9]*.js')))
lessons_r=''.join(open(f).read() for f in sorted(glob.glob(d+'part_r[0-9]*.js')))
lessons=lessons_l+lessons_r
kws=''.join(open(f).read() for f in sorted(glob.glob(d+'part_kw*.js'))).replace('KWS[','KW_K[')+''.join(open(f).read() for f in sorted(glob.glob(d+'part_rkw*.js')))
books='''
var CHAPTERS=CH_O,PAGES=[],KWS=KW_O,VIDEOS=VID_O,BK=null;
var BOOKS=[
 {id:"kiso",name:"化学基礎",ch:CH_K,kw:KW_K,vid:{1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,"補4":L4S,"ド4":L4D,"基4":L4B,"発4":L4A,5:L5,"補5":L5S,6:L6,"ド6":L6D,"基6":L6B,"発6":L6A,7:L7,"補7":L7S,8:L8,"補8":L8S,"補8-2":L8S2,9:L9,"補9":L9S,10:L10,"補10":L10S,"補10-2":L10S2,11:L11,"補11":L11S,12:L12,"補12":L12S,"補12-2":L12S2,13:L13,"補13":L13S,14:L14,"補14":L14S,"補14-2":L14S2,15:L15,"補15":L15S,"補15-2":L15S2,"補15-3":L15S3,16:L16,17:L17,"補16":L16S,"補16-2":L16S2,"補17":L17S,18:L18,19:L19,20:L20,21:L21},lead:"動く図で、原子の構造から酸化還元まで。章を開くと、各回の動画が順に再生されます。"},
 {id:"riron",name:"理論化学",ch:CH_R,kw:KW_R,vid:{},lead:"気体・溶液・熱・平衡まで、動く粒子の図で理論化学を。章を開くと、各回の動画が順に再生されます。"},
 {id:"muki",name:"無機化学",ch:CH_M,kw:KW_M,vid:{},lead:"元素ごとの性質と反応を、色と変化で。章を開くと、各回の動画が順に再生されます。"},
 {id:"yuki",name:"有機化学",ch:CH_O,kw:KW_O,vid:VID_O,lead:"動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。"}
];
function renderTabs(){
  var t=document.getElementById("tabs");if(!t)return;
  t.innerHTML=BOOKS.map(function(b){return '<button data-book="'+b.id+'" role="tab" aria-selected="'+(BK&&BK.id===b.id?'true':'false')+'"'+'>'+b.name+(b.soon?'<small>準備中</small>':'')+'</button>';}).join("");
}
function showSoon(b){cancelAnimationFrame(S.raf);S.playing=false;document.documentElement.setAttribute("data-book",b.id);document.body.setAttribute("data-v","video");
  Array.prototype.forEach.call(document.querySelectorAll("#tabs button"),function(x){x.setAttribute("aria-selected",x.getAttribute("data-book")===b.id?"true":"false");});
  document.getElementById("app").innerHTML='<main class="wrap"><header class="mast"><div><p class="eyebrow-h">大学受験 化学</p><h1>'+b.name+'</h1><p class="lead">準備中です。公開までしばらくお待ちください。</p></div></header></main>';window.scrollTo(0,0);}
function setBook(id){
  var b=BOOKS.filter(function(x){return x.id===id&&!x.soon})[0]||BOOKS[0];
  cancelAnimationFrame(S.raf);S.playing=false;
  BK=b;document.documentElement.setAttribute("data-book",b.id);CHAPTERS=b.ch;KWS=b.kw;VIDEOS=b.vid;PAGES.length=0;
  CHAPTERS.forEach(function(c,ci){c.pages.forEach(function(p){PAGES.push({i:PAGES.length,ch:ci,tag:p[0],title:p[1],ref:p[2]});});});
  try{localStorage.setItem("chem-book",b.id);}catch(er){}
  renderTabs();showCover();
}
'''
tail=L(1010,len(org))
tail=tail.replace('<h1>有機化学</h1>',"<h1>'+BK.name+'</h1>").replace('動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。',"'+BK.lead+'")
tail=tail.replace("全5章 ・ '","全'+CHAPTERS.length+'章 ・ '").replace('制作中の試作版です。','制作中です。').replace('organic-ed','chem-ed')
tail=tail.replace("cap.innerHTML=sc[si].caps[ci][1];","cap.innerHTML=\"<span>\"+sc[si].caps[ci][1]+\"</span>\";")
tail=tail.replace('var t=e.target.closest("button");if(!t)return;','var t=e.target.closest("button");if(!t)return;\n  if(t.hasAttribute("data-book")){var bb=BOOKS.filter(function(x){return x.id===t.getAttribute("data-book");})[0];if(bb&&bb.soon)showSoon(bb);else setBook(t.getAttribute("data-book"));return;}',1)
tail=tail.replace('applyEd();showCover();','var sv=null;try{sv=localStorage.getItem("chem-book");}catch(er){}\napplyEd();setBook(sv||"kiso");')
assert 'setBook(sv' in tail and 'BK.name' in tail and 'data-book' in tail
SPDJS='var SPD=1.3;try{var _spq=parseFloat(localStorage.getItem("chem-spd"));if(_spq>0)SPD=_spq;}catch(e){}\nfunction applyRate(){var a=document.getElementById("art");if(a&&a.getAnimations)a.getAnimations({subtree:true}).forEach(function(x){x.playbackRate=SPD;});}\n'
def rp(a,b):
    global tail
    assert a in tail, a
    tail=tail.replace(a,b,1)
rp('var S={ed:"general"',SPDJS+'var S={ed:"general"')
rp('S.t+(ts-S.last)/1000)','S.t+(ts-S.last)/1000*SPD)')
rp('    S.si=si;S.ci=-1;\n','    S.si=si;S.ci=-1;applyRate();\n')
rp('$("#time").textContent=fmt(S.t)+" / "+fmt(S.total);','$("#time").textContent=fmt(S.t/SPD)+" / "+fmt(S.total/SPD);')
rp("'<input type=\"range\" id=\"seek\"","'<button class=\"ib spd\" id=\"spd\" data-spd aria-label=\"再生速度\">×'+SPD+'</button><input type=\"range\" id=\"seek\"")
rp("0:00 / '+fmt(S.total)+'</span>","0:00 / '+fmt(S.total/SPD)+'</span>")
rp('  if(t.hasAttribute("data-play")){','  if(t.hasAttribute("data-spd")){SPD=SPD<1.2?1.3:SPD<1.4?1.6:1;try{localStorage.setItem("chem-spd",SPD);}catch(e){}t.textContent="×"+SPD;applyRate();update(false);return;}\n  if(t.hasAttribute("data-play")){')
rp('S.last=performance.now();S.raf=requestAnimationFrame(tick);','S.last=performance.now();applyRate();S.raf=requestAnimationFrame(tick);')
gl=open(d+'part_gloss.js').read()+open(d+'part_quiz.js').read()+open(d+'part_hero.js').read()+open(d+'part_home.js').read()+open(d+'part_chal.js').read()
import os,json

# ===== 教材PDF(kyozai/out の meta.json と lessonN.pdf) =====
import base64,math
KZD='/home/claude/kyozai/out/'
kzmeta=json.load(open(KZD+'meta.json')) if os.path.exists(KZD+'meta.json') else {}
if os.path.exists(KZD+'wsmeta.json'):kzmeta.update(json.load(open(KZD+'wsmeta.json')))
kzpack={};kzlocal={};kzitems=[]
def _kzkey(x):
    k=x[0];return (int(k) if k.isdigit() else int(k[1:]), 0 if k.isdigit() else (1 if k[0]=='w' else 2))
for n,m in sorted(kzmeta.items(),key=_kzkey):
    fn=('lesson%s.pdf'%n) if n.isdigit() else (('ws%s.pdf'%n[1:]) if n[0]=='w' else ('ans%s.pdf'%n[1:]))
    pdf=base64.b64encode(open(KZD+fn,'rb').read()).decode()
    ch=[pdf[i:i+500000] for i in range(0,len(pdf),500000)]
    for i,c in enumerate(ch):kzpack['kz%s_%d'%(n,i)]={'d':c}
    if n.isdigit():kzlocal[n]=pdf
    kzitems.append('%s:{t:%s,p:%d,c:%d,k:%s,f:%s}'%(json.dumps(n),json.dumps(m['t'],ensure_ascii=False),m['pages'],len(ch),json.dumps(m.get('k',''),ensure_ascii=False),json.dumps(m.get('f',''),ensure_ascii=False)))
kzjs_k='\nBOOKS[0].kz={'+','.join(kzitems)+'};\n'
vid_r='\nBOOKS[1].vid={1:R1,2:R2,3:R3,4:R4,5:R5,6:R6};\n'
kzjs=kzjs_k+vid_r
tail2=tail.replace('applyEd();setBook(sv||"kiso");','applyEd();setBook(sv||"kiso");showHome();')
assert 'showHome();' in tail2
kzlocaljs='\nvar KZ_LOCAL='+json.dumps(kzlocal)+';\n'
open('/home/claude/chem-all.html','w').write(head+'\n'+front+'\n'+o+'\n'+k+lessons+kws+books+kzjs+kzlocaljs+gl+tail2)

# ===== WEB BUILD: 購入者ゲート版(中身は別配信) =====
import os,json
W='/home/claude/chem-visual-lecture/web/'
os.makedirs(W+'public',exist_ok=True)
q=open(d+'part_quiz.js').read()
qi=q.index('/* ---- 問題データ ---- */')
qeng,qdat=q[:qi],q[qi:]
dbgline='window.__dbg=function(){return {S:S,CLR:CLR};};'
qdat=qdat.replace(dbgline,'')
gl_eng=open(d+'part_gloss.js').read()+qeng+dbgline+'\n'+open(d+'part_hero.js').read()+open(d+'part_home.js').read()+open(d+'part_chal.js').read()
_c1=o.index('var alkane');_c2=o.index('function T(');_c3=o.index('var basics')
o_core=o[:_c1]+o[_c2:_c3]
o_les=o[_c1:_c2]+o[_c3:]
assert 'var VID_O={' in o_les and 'var CHAPTERS' not in o_les
books_w=books.replace('vid:{1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,"補4":L4S,"ド4":L4D,"基4":L4B,"発4":L4A,5:L5,"補5":L5S,6:L6,"ド6":L6D,"基6":L6B,"発6":L6A,7:L7,"補7":L7S,8:L8,"補8":L8S,"補8-2":L8S2,9:L9,"補9":L9S,10:L10,"補10":L10S,"補10-2":L10S2,11:L11,"補11":L11S,12:L12,"補12":L12S,"補12-2":L12S2,13:L13,"補13":L13S,14:L14,"補14":L14S,"補14-2":L14S2,15:L15,"補15":L15S,"補15-2":L15S2,"補15-3":L15S3,16:L16,17:L17,"補16":L16S,"補16-2":L16S2,"補17":L17S,18:L18,19:L19,20:L20,21:L21}','vid:{}')
assert books_w!=books
gate=open(d+'part_gate.js').read()
tail_w=tail.replace('var sv=null;try{sv=localStorage.getItem("chem-book");}catch(er){}\napplyEd();setBook(sv||"kiso");','applyEd();GATE.start();')
assert 'GATE.start' in tail_w
PK=['riron','yuki']  # 別配信にする本(content/<id> に登録する)
for _id in PK:
    _a='{id:"%s",'%_id
    assert _a in books_w
    books_w=books_w.replace(_a,'{id:"%s",pk:"%s",'%(_id,_id),1)
_old='else setBook(t.getAttribute("data-book"));return;}'
assert _old in tail_w
tail_w=tail_w.replace(_old,'else{var _bid=t.getAttribute("data-book");GATE.book(_bid,function(){setBook(_bid);});}return;}',1)
_old2='setBook(sv||"kiso");}'
assert _old2 in gl_eng
gl_eng=gl_eng.replace(_old2,'var _b0=sv||"kiso";GATE.book(_b0,function(){setBook(_b0);});}',1)
_old3='if(x.book.id!==BK.id)setBook(x.book.id);'
assert _old3 in gl_eng
gl_eng=gl_eng.replace(_old3,'if(x.book.id!==BK.id){if(x.book.pk&&!x.book.pkLoaded){GATE.book(x.book.id,function(){});e.stopPropagation();return;}setBook(x.book.id);}',1)
content=lessons_l+kws+qdat+kzjs_k+'\nBOOKS[0].vid={1:L1,2:L2,"補2":L2S,3:L3,"補3":L3S,4:L4,5:L5,"補5":L5S,6:L6,"ド6":L6D,"基6":L6B,"発6":L6A,7:L7,"補7":L7S,8:L8,"補8":L8S,"補8-2":L8S2,9:L9,"補9":L9S,10:L10,"補10":L10S,"補10-2":L10S2,11:L11,"補11":L11S,12:L12,"補12":L12S,"補12-2":L12S2,13:L13,"補13":L13S,14:L14,"補14":L14S,"補14-2":L14S2,15:L15,"補15":L15S,"補15-2":L15S2,"補15-3":L15S3,16:L16,17:L17,"補16":L16S,"補16-2":L16S2,"補17":L17S,18:L18,19:L19,20:L20,21:L21};\n'+'window.__EV=function(x){return eval(x);};\n'
cdn='<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script><script src="config.js"></script>\n'
open(W+'public/index.html','w').write(head+'\n'+cdn+front+'\n'+o_core+'\nvar VID_O={};\n'+k+books_w+gl_eng+gate+tail_w)
os.makedirs(W+'content',exist_ok=True)
open(W+'content/kiso.js','w').write(content)
open(W+'content/riron.js','w').write(lessons_r+vid_r)
open(W+'content/yuki.js','w').write(o_les+'\nBOOKS[3].vid=VID_O;\n')
json.dump(kzpack,open(W+'content/kyozai.pack','w'))
print('WEB',len(content),os.path.getsize(W+'public/index.html'))

function getScenes(p){
  return VIDEOS[p.tag]||[{d:6,caps:[[0,"この回の解説動画は、これから作成します。"]],
    svg:function(pg){return titleSVG(pg,'<text class="sub fadein" x="60" y="250" style="--d:1s">この回の解説動画は制作前です</text>');}}];
}

/* ---- state ---- */
var SPD=1.3;try{var _sp=parseFloat(localStorage.getItem("chem-spd"));if(_sp>0)SPD=_sp;}catch(e){}
function applyRate(){var a=document.getElementById("art");if(a&&a.getAnimations)a.getAnimations({subtree:true}).forEach(function(x){x.playbackRate=SPD;});}
var S={ed:"general",view:"cover",pi:0,playing:false,t:0,scenes:[],total:0,si:-1,ci:-1,raf:0,last:0};


function fmt(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+":"+("0"+(t%60)).slice(-2);}

/* ---- cover ---- */
function ornament(){
  var cx=60,cy=70,r=34,pts=[],i,d="";
  for(i=0;i<6;i++){var a=(-90+60*i)*Math.PI/180;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
  d+="M"+pts.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1)}).join("L")+"Z";
  [0,2,4].forEach(function(k){
    var a=pts[k],b=pts[(k+1)%6];
    var a2=[cx+(a[0]-cx)*.78,cy+(a[1]-cy)*.78],b2=[cx+(b[0]-cx)*.78,cy+(b[1]-cy)*.78];
    var q1=[a2[0]+(b2[0]-a2[0])*.15,a2[1]+(b2[1]-a2[1])*.15],q2=[a2[0]+(b2[0]-a2[0])*.85,a2[1]+(b2[1]-a2[1])*.85];
    d+="M"+q1[0].toFixed(1)+" "+q1[1].toFixed(1)+"L"+q2[0].toFixed(1)+" "+q2[1].toFixed(1);
  });
  var sx=cx+r*Math.cos(-Math.PI/6),sy=cy+r*Math.sin(-Math.PI/6);
  d+="M"+sx.toFixed(1)+" "+sy.toFixed(1);
  for(i=1;i<=5;i++)d+="L"+(sx+i*29.4).toFixed(1)+" "+(i%2?sy+17:sy).toFixed(1);
  return '<svg viewBox="0 0 250 130" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
}
function rowHTML(p){
  var ready=!!VIDEOS[p.tag],txt=typeof p.tag==="string";
  return '<button class="row" data-open="'+p.i+'"><span class="no'+(txt?' tg':'')+'">'+p.tag+'</span><span class="tt">'+esc(p.title)+'</span><span class="st'+(ready?' on':'')+'">'+(ready?'<i class="tri"></i>本編':'制作前')+'</span></button>';
}
function coverHTML(){
  var total=PAGES.length,ready=PAGES.filter(function(p){return VIDEOS[p.tag]}).length;
  return '<main class="wrap"><header class="mast"><div>'+
    '<p class="eyebrow-h">大学受験 化学</p><h1>有機化学</h1>'+
    '<p class="lead">動く図で、炭素の手の数から反応の見通しまで。章を開くと、各回の動画が順に再生されます。</p>'+
    '<p class="meta">全5章 ・ '+total+'回 ・ 本編 '+ready+'回(試作)</p>'+
    '<p class="ednote" id="edNote">'+ED[S.ed].note+'</p></div>'+
    '<div class="orn" aria-hidden="true">'+ornament()+'</div></header>'+
    CHAPTERS.map(function(c,ci){
      var pg=PAGES.filter(function(p){return p.ch===ci});
      return '<section class="chap"><div><div class="roman">第'+c.roman+'章</div><h2>'+esc(c.title)+'</h2><p class="cnt">'+pg.length+'回</p><button class="openchap" data-open="'+pg[0].i+'">この章を再生</button></div><div class="rows">'+pg.map(rowHTML).join("")+'</div></section>';
    }).join("")+
    '<p class="foot">制作中の試作版です。</p></main>';
}

/* ---- player ---- */
var IC={
  play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>',
  prev:'<svg viewBox="0 0 24 24"><path d="M6 4h2.5v16H6zM20 4.5v15L9.5 12z"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M15.5 4H18v16h-2.5zM4 4.5l10.5 7.5L4 19.5z"/></svg>'
};
function kwChips(p){
  var a=KWS[p.tag];if(!a)return '';
  return '<div class="kws">'+a.map(function(k){return '<button class="kw" data-kw="'+k[1]+'" title="'+esc(k[2])+'">#'+esc(k[0])+'</button>';}).join("")+'</div>';
}
function kwGloss(p){
  var a=KWS[p.tag];if(!a)return '';
  return '<section class="gloss"><h3>この回のキーワード(押すと説明の場面へ)</h3><dl>'+a.map(function(k){return '<dt><button class="kw" data-kw="'+k[1]+'">#'+esc(k[0])+'</button></dt><dd>'+esc(k[2])+'</dd>';}).join("")+'</dl></section>';
}
function playerHTML(){
  var p=PAGES[S.pi],c=CHAPTERS[p.ch];
  var list=PAGES.filter(function(x){return x.ch===p.ch}).map(function(x){
    var txt=typeof x.tag==="string";
    return '<button class="pi" data-open="'+x.i+'"'+(x.i===S.pi?' aria-current="true"':'')+'><span class="no'+(txt?' tg':'')+'">'+x.tag+'</span><span>'+esc(x.title)+'<small>'+(VIDEOS[x.tag]?'本編':'制作前')+'</small></span></button>';
  }).join("");
  return '<main class="wrap player"><div class="pbar"><button class="back" data-back>← 目次</button><span class="crumb">第'+c.roman+'章 '+esc(c.title)+'</span></div>'+
    '<div class="pgrid"><div class="pmain"><div class="stage paused" id="stage"><span class="badge" id="badge">'+ED[S.ed].name+'</span><div class="art"><svg id="art" viewBox="0 0 800 340" role="img" aria-label="'+esc(p.title)+'の解説アニメーション">'+PDEFS+'</svg></div><div class="cap" id="cap" aria-live="off"></div></div>'+
    '<div class="ctrl"><button class="ib" data-prev aria-label="前の回"'+(S.pi===0?' disabled':'')+'>'+IC.prev+'</button>'+
    '<button class="ib pl" id="play" data-play aria-label="再生">'+IC.play+'</button>'+
    '<button class="ib" data-next aria-label="次の回"'+(S.pi===PAGES.length-1?' disabled':'')+'>'+IC.next+'</button>'+
    '<button class="ib spd" id="spd" data-spd aria-label="再生速度">×'+SPD+'</button><input type="range" id="seek" min="0" max="'+Math.round(S.total*10)+'" value="0" step="1" aria-label="再生位置"><span id="time">0:00 / '+fmt(S.total/SPD)+'</span></div>'+
    '<div class="ptitle"><div class="tline"><h2>'+esc(p.title)+'</h2>'+kwChips(p)+'</div><p>第'+c.roman+'章 '+esc(c.title)+'</p>'+kwGloss(p)+'</div></div>'+
    '<nav class="plist" aria-label="この章の回"><h3>第'+c.roman+'章の回</h3>'+list+'</nav></div></main>';
}
function update(force){
  var sc=S.scenes,acc=0,si=sc.length-1,start=0,i;
  for(i=0;i<sc.length;i++){if(S.t<acc+sc[i].d){si=i;start=acc;break;}acc+=sc[i].d;if(i===sc.length-1)start=acc-sc[i].d;}
  var local=Math.min(S.t-start,sc[si].d);
  var art=$("#art"),cap=$("#cap");if(!art)return;
  if(force||si!==S.si){
    art.style.setProperty("--t",local.toFixed(2)+"s");
    M3D=null;
    art.innerHTML=sc[si].svg(PAGES[S.pi],S.ed);
    S.si=si;S.ci=-1;applyRate();
  }
  if(M3D)spin3d(local);
  var ci=0;sc[si].caps.forEach(function(c,k){if(c[0]<=local)ci=k;});
  if(ci!==S.ci){cap.innerHTML="<span>"+sc[si].caps[ci][1]+"</span>";S.ci=ci;}
  var sk=$("#seek");if(sk&&document.activeElement!==sk)sk.value=Math.round(S.t*10);
  $("#time").textContent=fmt(S.t/SPD)+" / "+fmt(S.total/SPD);
}
function setPlaying(v){
  S.playing=v;cancelAnimationFrame(S.raf);
  var st=$("#stage"),pl=$("#play");
  if(st)st.classList.toggle("paused",!v);
  if(pl){pl.innerHTML=v?IC.pause:IC.play;pl.setAttribute("aria-label",v?"一時停止":"再生");}
  if(v){
    if(S.t>=S.total){S.t=0;update(true);}
    S.last=performance.now();applyRate();S.raf=requestAnimationFrame(tick);
  }
}
function tick(ts){
  if(!S.playing)return;
  S.t=Math.min(S.total,S.t+(ts-S.last)/1000*SPD);S.last=ts;
  update(false);
  if(S.t>=S.total)setPlaying(false);else S.raf=requestAnimationFrame(tick);
}
function openPage(i,auto){
  cancelAnimationFrame(S.raf);
  S.pi=i;S.view="player";S.scenes=getScenes(PAGES[i]);
  S.total=S.scenes.reduce(function(a,s){return a+s.d},0);S.t=0;S.si=-1;S.ci=-1;
  $("#app").innerHTML=playerHTML();
  window.scrollTo(0,0);
  update(true);setPlaying(auto!==false);
}
function showCover(){
  cancelAnimationFrame(S.raf);S.playing=false;S.view="cover";
  $("#app").innerHTML=coverHTML();window.scrollTo(0,0);
}
function applyEd(){
  document.documentElement.setAttribute("data-ed",S.ed);
  document.querySelectorAll(".seg button").forEach(function(b){b.setAttribute("aria-checked",b.getAttribute("data-ed")===S.ed?"true":"false");});
  var n=$("#edNote");if(n)n.textContent=ED[S.ed].note;
  var b=$("#badge");if(b)b.textContent=ED[S.ed].name;
  if(S.view==="player"&&S.scenes.length)update(true);
}

document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-ed")){S.ed=t.getAttribute("data-ed");try{localStorage.setItem("organic-ed",S.ed);}catch(er){}applyEd();return;}
  if(t.hasAttribute("data-kw")){
    var k=+t.getAttribute("data-kw"),a=0,j;for(j=0;j<k&&j<S.scenes.length;j++)a+=S.scenes[j].d;
    S.t=a;update(true);setPlaying(true);var st=$("#stage");if(st)st.scrollIntoView({block:"nearest",behavior:"smooth"});return;
  }
  if(t.hasAttribute("data-open")){openPage(+t.getAttribute("data-open"));return;}
  if(t.hasAttribute("data-back")){showCover();return;}
  if(t.hasAttribute("data-spd")){SPD=SPD<1.2?1.3:SPD<1.4?1.6:1;try{localStorage.setItem("chem-spd",SPD);}catch(e){}t.textContent="×"+SPD;applyRate();update(false);return;}
  if(t.hasAttribute("data-play")){setPlaying(!S.playing);return;}
  if(t.hasAttribute("data-prev")&&S.pi>0){openPage(S.pi-1);return;}
  if(t.hasAttribute("data-next")&&S.pi<PAGES.length-1){openPage(S.pi+1);return;}
});
document.addEventListener("input",function(e){
  if(e.target.id==="seek"){S.t=(+e.target.value)/10;update(true);}
});

applyEd();showCover();
})();
</script>

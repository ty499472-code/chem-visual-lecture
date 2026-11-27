
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
/* 化学式: _{..} を添字にする(SVG用) */
function fm(s){
  var parts=s.split(/(_\{[^}]*\})/),out="",pend=false;
  parts.forEach(function(t){
    if(!t)return;
    if(t.indexOf("_{")===0){out+='<tspan dy="0.26em" font-size="68%">'+t.slice(2,-1)+'</tspan>';pend=true;}
    else{out+=pend?'<tspan dy="-0.177em">'+t+'</tspan>':t;pend=false;}
  });
  return out;
}
function bond(x1,y1,x2,y2,d){return '<line class="bond fadein" style="--d:'+d+'s" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}
function atom(x,y,d,hi,r,lab){
  r=r||14;lab=(lab===undefined)?"C":lab;
  return '<g class="fadein" style="--d:'+d+'s"><circle class="atom'+(hi?' hi':'')+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'+(lab?'<text class="atxt" x="'+x+'" y="'+(y+5)+'" text-anchor="middle">'+lab+'</text>':'')+'</g>';
}
function chain(n,x0,y0,d0,gap,hiLast,step,amp){
  step=step||52;amp=amp===undefined?9:amp;d0=+d0;
  var pts=[],b="",a="",i;
  for(i=0;i<n;i++)pts.push([x0+i*step,y0+(i%2?-amp:amp)]);
  for(i=0;i<n-1;i++)b+=bond(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],(d0+i*gap+gap/2).toFixed(2));
  for(i=0;i<n;i++)a+=atom(pts[i][0],pts[i][1],(d0+i*gap).toFixed(2),hiLast&&i===n-1);
  return b+a;
}
function ring(n,cx,cy,r,d){
  var pts=[],b="",a="",i;
  for(i=0;i<n;i++){var ang=(-90+360*i/n)*Math.PI/180;pts.push([cx+r*Math.cos(ang),cy+r*Math.sin(ang)]);}
  for(i=0;i<n;i++){var p=pts[i],q=pts[(i+1)%n];b+=bond(p[0].toFixed(1),p[1].toFixed(1),q[0].toFixed(1),q[1].toFixed(1),d);}
  for(i=0;i<n;i++)a+=atom(pts[i][0].toFixed(1),pts[i][1].toFixed(1),d,false,7,"");
  return b+a;
}
function titleSVG(page,extra){
  var ch=CHAPTERS[page.ch],len=Array.from(page.title).length,fs=Math.min(84,Math.floor(680/len));
  return '<text class="eyebrow fadein" x="60" y="80" style="--d:.1s">'+esc(ch.title)+'</text>'+
    '<text class="bigt fadein" x="60" y="'+(150+Math.round(fs/2))+'" font-size="'+fs+'" style="--d:.4s">'+esc(page.title)+'</text>'+(extra||"");
}

/* ---- 描画ヘルパー ---- */
function T(x,y,cls,s,d,an){return '<text class="'+cls+' fadein" x="'+x+'" y="'+y+'"'+(an?' text-anchor="'+an+'"':'')+' style="--d:'+d+'s">'+s+'</text>';}
function L(x1,y1,x2,y2,d,cls){return '<line class="'+(cls||'bond')+' fadein" style="--d:'+d+'s" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}
/* 空欄つきの答え表示 */
function bl(x,y,w,ans,d,ed,fs){
  fs=fs||22;var cx=x+w/2,o="";
  if(ed==="sg"){
    o+='<g class="fadein" style="--d:'+d+'s"><rect class="blank" x="'+x+'" y="'+(y-fs-3)+'" width="'+w+'" height="'+(fs+14)+'" rx="6"/></g>';
    return o+'<text class="ans fadein" x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="'+fs+'" style="--d:'+(d+3)+'s">'+ans+'</text>';
  }
  return '<text class="ans fadein" x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="'+fs+'" style="--d:'+d+'s">'+ans+'</text>';
}
function hand(cx,cy,n,d){
  var o="";
  if(n>=1)o+=L(cx-22,cy,cx-50,cy,d,"hand");
  if(n>=2)o+=L(cx+22,cy,cx+50,cy,d,"hand");
  if(n>=3)o+=L(cx,cy-22,cx,cy-50,d,"hand");
  if(n>=4)o+=L(cx,cy+22,cx,cy+50,d,"hand");
  return o;
}
function hatom(cx,cy,n,lab,d){
  return hand(cx,cy,n,d)+'<g class="fadein" style="--d:'+d+'s"><circle class="atom" cx="'+cx+'" cy="'+cy+'" r="22"/><text class="atxb" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle">'+lab+'</text></g>';
}
function sfT(x,y,s,d){return T(x,y+9,"sf",s,d,"middle");}
function flyH(cx,cy,fx,fy,d){
  return '<g class="fly" style="--d:'+d+'s;--fx:'+fx+'px;--fy:'+fy+'px"><circle class="atom" cx="'+cx+'" cy="'+cy+'" r="20"/><text class="atxb" x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle">H</text></g>';
}
var M3D=null;
function lt(x,y,ch,d,sz,cls){return '<g class="fadein" style="--d:'+d+'s"><text class="fx'+(cls?' '+cls:'')+'" x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" style="font-size:'+(sz||40)+'px">'+ch+'</text></g>';}
function tg(label,d){
  var w=26+Array.from(label).length*20,x=780-w;
  return '<g class="fadein" style="--d:'+d+'s"><rect class="chip" x="'+x+'" y="6" width="'+w+'" height="32" rx="16"/><text class="chiptx" x="'+(x+w/2)+'" y="29" text-anchor="middle" style="font-size:17px">'+label+'</text></g>';
}
function spin3d(t){
  var g=document.getElementById("m3d");if(!g||!M3D)return;
  var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var th=0.6+(rm?0:t*0.75),ph=0.38,ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph),out="";
  M3D.forEach(function(m){
    var P=m.atoms.map(function(a){
      var x=a[1]*ct+a[3]*st,z=-a[1]*st+a[3]*ct,y=a[2]*cp-z*sp,z2=a[2]*sp+z*cp,f=1+z2*0.1;
      return {k:a[0],x:m.cx+m.s*x,y:m.cy+m.s*y,z:z2,f:f,r:a[4]*f};
    }),it=[];
    m.bonds.forEach(function(b){var p=P[b[0]],q=P[b[1]];it.push({z:(p.z+q.z)/2,s:'<line x1="'+p.x.toFixed(1)+'" y1="'+p.y.toFixed(1)+'" x2="'+q.x.toFixed(1)+'" y2="'+q.y.toFixed(1)+'" stroke="#9aa0a6" stroke-width="'+(8*(p.f+q.f)/2).toFixed(1)+'" stroke-linecap="round"/>'});});
    P.forEach(function(p){it.push({z:p.z,s:'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="url(#g'+p.k+')" stroke="rgba(0,0,0,.3)" stroke-width="1"/>'});});
    it.sort(function(a,b){return a.z-b.z});
    it.forEach(function(e){out+=e.s;});
  });
  g.innerHTML=out;
}
function rework(sc,f,caps){
  return {d:+(sc.d*f).toFixed(1),
    caps:caps.map(function(c){return [+(c[0]*f).toFixed(2),c[1]];}),
    svg:function(p,ed){return sc.svg(p,ed).replace(/--d:([\d.]+)s/g,function(m,a){return '--d:'+(+a*f).toFixed(2)+'s';});}};
}

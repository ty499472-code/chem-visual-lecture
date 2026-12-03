/* ========== 問題ページ共通(選択 → 解説動画) ==========
   pq({k,q,cap,opts,ans,ac,fig}) : 問題文と選択肢 → 答えを選ぶ → 図で解説 */
function pqBox(x,y,w,h,kind,d,col){
  var q=G(d,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(kind==="l"?'#EAF3F9':'none')+';stroke:var(--ink);stroke-width:2"/>'),i,c=col||"#9DB7E8";
  if(kind==="s")for(i=0;i<9;i++)q+=ptc(x+w*.2+(i%3)*w*.3,y+h*.22+Math.floor(i/3)*h*.28,6,c,d+.2,1.3,1,.12+(i%3)*.02);
  if(kind==="l")for(i=0;i<8;i++)q+=ptc(x+w*.18+(i%4)*w*.22,y+h*.52+Math.floor(i/4)*h*.26,6,c,d+.2,(i%2?w*.09:-w*.09),(i%3?6:-6),.5+(i%3)*.12);
  if(kind==="g")[[.18,.22],[.8,.2],[.2,.78],[.8,.8],[.5,.15],[.5,.85]].forEach(function(p,k){q+=ptc(x+w*p[0],y+h*p[1],6,c,d+.2+k*.04,(p[0]<.5?1:-1)*w*(.3+.1*(k%3)),(p[1]<.5?1:-1)*h*(.3+.08*(k%2)),.7+(k%3)*.12);});
  return q;
}
function pq(o){
  var qcap=o.cap||o.q.replace("|",""),r=Math.max(10,Math.ceil(qcap.length/5)+3),d=r+Math.ceil(o.ac.length/5)+4,L="アイウエ";
  return {d:d,r:r,pqd:{opts:o.opts,a:o.ans},caps:[[0,qcap],[r,o.ac]],svg:function(){
    var s=cardR(24,36,752,66,.3),i;
    o.q.split("|").forEach(function(t,k){s+=tt(44,64+k*26,t,.5,17,"nm","start");});
    o.opts.forEach(function(t,i){var y=124+i*40,dd=1+i*.5;
      s+=G(dd,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:var(--surface);stroke:var(--line);stroke-width:1.5"/>')+tt(46,y+22,L.charAt(i)+"  "+t,dd,15,"nm","start");
      if(i===o.ans)s+=G(r,'<rect x="30" y="'+y+'" width="372" height="32" rx="10" style="fill:none;stroke:#1E9E5A;stroke-width:3.5"/>')+tt(386,y+24,"○",r,20,"hv","end");});
    s+=o.fig(r);
    return s;}};
}

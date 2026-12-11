/* ========== 有機化学 共通の部品 ========== */
function MS(head,texts,fn){var c=[],t=0,i;for(i=0;i<texts.length;i++){c.push(+t.toFixed(1));t+=Math.ceil(Array.from(texts[i]).length/4.2)+1.5;}
 var d=Math.ceil(t+3),caps=texts.map(function(s,i){return [c[i],s];});
 return {d:d,caps:caps,svg:function(p,e){return fn(c,d)+HDR([[0,d,head]]);}};}
function cd10(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" class="card"/>');}
/* ---- 構造式: 結合の長さはすべて同じ(YL)。座標は格子 (a,b): x = a×YL×cos30°, y = b×YL÷2 (o.sq なら x=a×YL, y=b×YL の正方格子)。
   使える結合の向きは (±1,±1) と (0,±2) だけで、どれも長さが YL になる。 ---- */
var YL=46,YCOL={C:"#EEF2F7",O:"#FF7B6B",N:"#7FB0FF",H:"#B8C0CC",Cl:"#6FD48A",Br:"#D9774E",S:"#F2C230"};
function yKey(s,left){var m=left?s.match(/(Cl|Br|[CONHS])$/):s.match(/^(Cl|Br|[CONHS])/);return m?m[1]:"C";}
/* A=[[a,b,ラベル,左向き(省略可)]...]  B=[[i,j,次数(1,2,3,"w"くさび,"d"破線)]...]  o={L,dt,fs,gap} */
function ymol(ox,oy,A,B,t,o){o=o||{};var L=o.L||YL,hx=o.sq?L:L*0.8660254,vy=o.sq?L:L/2,gap=o.gap||(L*.24),fs=o.fs||Math.round(L*.4),dt=o.dt||0,s="",P=[],k;
 A.forEach(function(a){P.push([ox+a[0]*hx,oy+a[1]*vy]);});
 B.forEach(function(b,n){var p=P[b[0]],q=P[b[1]],ord=b[2]||1,dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=-uy,ny=ux,tb=t+Math.max(b[0],b[1])*dt-(dt?dt/2:0);
  var ga=A[b[0]][2]?gap:0,gb=A[b[1]][2]?gap:0,x1=p[0]+ux*ga,y1=p[1]+uy*ga,x2=q[0]-ux*gb,y2=q[1]-uy*gb,g="",offs=ord===2?[-3.6,3.6]:ord===3?[-5.5,0,5.5]:[0];
  if(ord==="w"){g='<path d="M'+x1+' '+y1+' L'+(x2+nx*5)+' '+(y2+ny*5)+' L'+(x2-nx*5)+' '+(y2-ny*5)+' Z" style="fill:var(--ink)"/>';}
  else if(ord==="d"){for(k=1;k<=6;k++){var f=k/6.5,cx=x1+(x2-x1)*f,cy=y1+(y2-y1)*f,w=1+4.5*f;g+='<line x1="'+(cx+nx*w)+'" y1="'+(cy+ny*w)+'" x2="'+(cx-nx*w)+'" y2="'+(cy-ny*w)+'" style="stroke:var(--ink);stroke-width:2"/>';}}
  else offs.forEach(function(d){g+='<line x1="'+(x1+nx*d)+'" y1="'+(y1+ny*d)+'" x2="'+(x2+nx*d)+'" y2="'+(y2+ny*d)+'" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/>';});
  s+=G(tb,g);});
 A.forEach(function(a,i){if(!a[2])return;var left=a[3]==="L",key=yKey(a[2],left),col=YCOL[key]||"#EEF2F7",kw=fs*(key.length>1?.62:.36);
  s+=G(t+i*dt,'<text x="'+(P[i][0]+(left?kw:-kw))+'" y="'+(P[i][1]+fs*.36)+'" text-anchor="'+(left?"end":"start")+'" font-size="'+fs+'" font-weight="700" style="fill:'+col+';stroke:#0F1B33;stroke-width:3;paint-order:stroke;font-family:var(--sans)">'+a[2]+'</text>');});
 return s;}
/* 非共有電子対などの点 */
function yTube(x,y,h,col,t,op){op=op||{};var w=36,b=y+h-18,ly=y+h*(op.f===undefined?.38:op.f),o='',d='M'+x+' '+y+' V'+b+' A18 18 0 0 0 '+(x+w)+' '+b+' V'+y;
 if(col)o+='<path d="M'+x+' '+ly+' V'+b+' A18 18 0 0 0 '+(x+w)+' '+b+' V'+ly+' Z" style="fill:'+col+';fill-opacity:'+(op.a||.8)+'"/>';
 if(op.ppt)o+='<path d="M'+(x+1.5)+' '+(b-2)+' Q'+(x+w/2)+' '+(b-12)+' '+(x+w-1.5)+' '+(b-2)+' A16.5 16.5 0 0 1 '+(x+1.5)+' '+(b-2)+' Z" style="fill:'+op.ppt+'"/>';
 if(op.mir)o+='<path d="M'+(x+2.5)+' '+(ly-26)+' V'+b+' A15.5 15.5 0 0 0 '+(x+w-2.5)+' '+b+' V'+(ly-26)+'" style="fill:none;stroke:rgb(226,232,240);stroke-width:5;stroke-linecap:round"/><path d="M'+(x+3.5)+' '+(ly-18)+' V'+(b-4)+'" style="stroke:rgb(255,255,255);stroke-width:1.8;stroke-linecap:round"/>';
 o+='<path d="'+d+'" style="fill:rgb(170,205,240);fill-opacity:.1;stroke:rgb(190,214,240);stroke-width:2.2"/><rect x="'+(x-3.5)+'" y="'+(y-3)+'" width="'+(w+7)+'" height="5" rx="2.5" style="fill:rgb(190,214,240)"/><path d="M'+(x+7)+' '+(y+10)+' V'+(b-8)+'" style="stroke:rgb(255,255,255);stroke-opacity:.4;stroke-width:2.2;stroke-linecap:round"/>';
 return G(t,o);}
function yDot(x,y,t,col,r){return G(t,'<circle cx="'+x+'" cy="'+y+'" r="'+(r||3.2)+'" style="fill:'+(col||"#7FE0F0")+';stroke:#0F1B33;stroke-width:.8"/>');}
/* ジグザグ鎖 n 個の炭素: 原子と結合を返す。[A,B] */
function yZig(n,lab,order){var A=[],B=[],i;for(i=0;i<n;i++){A.push([i-(n-1)/2,(i%2)-.5,lab||"C"]);if(i)B.push([i-1,i,(order&&order[i-1])||1]);}return [A,B];}
/* 正 n 角形(辺の長さが L で等しい)。回転 rot(度)、ラベル lab、二重結合の位置 dbl=[辺番号...] */
function yPoly(n,L,rot,lab,dbl){var A=[],B=[],R=L/(2*Math.sin(Math.PI/n)),hx=L*.8660254,vy=L/2,i;
 for(i=0;i<n;i++){var a=(rot===undefined?-90:rot)*Math.PI/180+2*Math.PI*i/n;A.push([R*Math.cos(a)/hx,R*Math.sin(a)/vy,lab||"C"]);}
 for(i=0;i<n;i++)B.push([i,(i+1)%n,(dbl&&dbl.indexOf(i)>=0)?2:1]);return [A,B];}
/* 六員環: subs={頂点番号:ラベル}, dbl=二重結合する辺(既定 0,2,4)。頂点0=上、時計回り。置換基は外向きに環の辺と同じ長さ */
function yBz(subs,dbl){var P=[[0,-2],[1,-1],[1,1],[0,2],[-1,1],[-1,-1]],A=[],B=[],i,k;dbl=dbl||[0,2,4];
 for(i=0;i<6;i++)A.push([P[i][0],P[i][1],"C"]);
 for(i=0;i<6;i++)B.push([i,(i+1)%6,dbl.indexOf(i)>=0?2:1]);
 for(k in subs){k=+k;A.push(P[k][0]<0?[2*P[k][0],2*P[k][1],subs[k],"L"]:[2*P[k][0],2*P[k][1],subs[k]]);B.push([k,A.length-1,1]);}
 return [A,B];}

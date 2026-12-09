/* ========== 無機化学 共通の部品 ========== */
var MC={H:"#D0453A",alk:"#E8793B",ae:"#E8B93B",tm:"#3F7FD0",metal:"#9AA3AD",nm:"#3FA57A",hal:"#C45BA8",noble:"#8E6FD0"};
/* 字幕から場面を作る。texts=字幕の配列、fn(c,d)=図(c[i]=i番目の字幕が始まる秒)。見出しチップは自動 */
function MS(head,texts,fn){var c=[],t=0,i;for(i=0;i<texts.length;i++){c.push(+t.toFixed(1));t+=Math.ceil(Array.from(texts[i]).length/4.2)+1.5;}
 var d=Math.ceil(t+3),caps=texts.map(function(s,i){return [c[i],s];});
 return {d:d,caps:caps,svg:function(p,e){return fn(c,d)+HDR([[0,d,head]]);}};}
function cd10(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" class="card"/>');}
function ar11(x1,y1,x2,y2,col,t,w){var a=Math.atan2(y2-y1,x2-x1),h=11,p1=[x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45)],p2=[x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45)];return G(t,'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/><path d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' L'+x2+' '+y2+' L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'" style="fill:none;stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/>');}
/* 試験管(幅34): 上端 y、液の色 col、液面の位置 f(0〜1)、沈殿 ppt 色 */
function mTube(x,y,col,t,lab,h,f,ppt,sz){h=h||110;f=f===undefined?.4:f;var w=34,b=y+h-17,o="";
 o+=G(t,'<path d="M'+x+' '+(y+h*f)+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+(y+h*f)+' Z" style="fill:'+col+';fill-opacity:.8"/>');
 if(ppt){var i;for(i=0;i<9;i++)o+=G(t+.3+i*.05,'<circle cx="'+(x+7+(i*11)%21)+'" cy="'+(y+h-6-Math.floor(i/3)*5-(i%2)*2)+'" r="3.4" style="fill:'+ppt+';stroke:var(--ink);stroke-width:.6"/>');}
 o+=G(t,'<path d="M'+x+' '+y+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><path d="M'+(x-3)+' '+y+' H'+(x+w+3)+'" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/>');
 return o+tt(x+17,y+h+22,lab,t+.3,sz||14,"hv");}
/* ビーカー */
function mBeaker(x,y,w,h,col,t,lab,f,sz){f=f===undefined?.3:f;var o=G(t,'<rect x="'+(x+1.5)+'" y="'+(y+h*f)+'" width="'+(w-3)+'" height="'+(h*(1-f)-1.5)+'" style="fill:'+col+';fill-opacity:.75"/>');
 o+=G(t,'<path d="M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" style="fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round"/><path d="M'+(x-4)+' '+(y-3)+' L'+x+' '+y+' M'+(x+w+4)+' '+(y-3)+' L'+(x+w)+' '+y+'" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/>');
 return o+(lab?tt(x+w/2,y+h+22,lab,t+.3,sz||14,"hv"):"");}
/* 気体の入ったびん: 気体の色 col、粒子 n 個が跳ね回る */
function mJar(x,y,w,h,col,t,lab,sub,n){var o=G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+col+';fill-opacity:.42;stroke:var(--ink);stroke-width:2.6"/><rect x="'+(x+w*.12)+'" y="'+(y-9)+'" width="'+(w*.76)+'" height="10" rx="3" style="fill:#8E9AA6;stroke:var(--ink);stroke-width:2"/>'),i;
 for(i=0;i<(n||6);i++)o+=bnc(x+3,y+3,x+w-3,y+h-3,4.5,col,t+.2,40+(i%3)*18,34+(i%2)*14,x+10+(i*23)%(w-20),y+10+(i*31)%(h-20));
 return o+tt(x+w/2,y+h+22,lab,t+.3,16,"hv")+(sub?tt(x+w/2,y+h+42,sub,t+.5,13,"nm"):"");}
/* 角丸のラベルつきカード */
function mCard(x,y,w,h,t,head,body,col){return cd10(x,y,w,h,t)+G(t,'<rect x="'+x+'" y="'+y+'" width="7" height="'+h+'" rx="3" style="fill:'+(col||OR13)+'"/>')+tt(x+20,y+27,head,t+.2,17,"hv","start")+(body?tt(x+20,y+h-14,body,t+.5,13,"nm","start"):"");}
function mAr(x1,y1,x2,y2,t,col){return ar11(x1,y1,x2,y2,col||"var(--ink)",t,3);}

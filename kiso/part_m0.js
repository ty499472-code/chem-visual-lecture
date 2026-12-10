/* ========== 無機化学 共通の部品 ========== */
var MC={H:"#D0453A",alk:"#E8793B",ae:"#E8B93B",tm:"#3F7FD0",metal:"#9AA3AD",nm:"#3FA57A",hal:"#C45BA8",noble:"#8E6FD0"};
/* 字幕から場面を作る。texts=字幕の配列、fn(c,d)=図(c[i]=i番目の字幕が始まる秒)。見出しチップは自動 */
function MS(head,texts,fn){var c=[],t=0,i;for(i=0;i<texts.length;i++){c.push(+t.toFixed(1));t+=Math.ceil(Array.from(texts[i]).length/4.2)+1.5;}
 var d=Math.ceil(t+3),caps=texts.map(function(s,i){return [c[i],s];});
 return {d:d,caps:caps,svg:function(p,e){return fn(c,d)+HDR([[0,d,head]]);}};}
function cd10(x,y,w,h,t){return G(t,'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" class="card"/>');}
function ar11(x1,y1,x2,y2,col,t,w){var a=Math.atan2(y2-y1,x2-x1),h=11,p1=[x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45)],p2=[x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45)];return G(t,'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/><path d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' L'+x2+' '+y2+' L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'" style="fill:none;stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round"/>');}
/* ---- 実物らしい器具と物質(グラデーションで立体感) ---- */
var MDEF='<defs><linearGradient id="mgSh" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".42" stop-color="#fff" stop-opacity=".04"/><stop offset=".78" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>'
+'<linearGradient id="mgGl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#CFE3F5" stop-opacity=".22"/><stop offset=".3" stop-color="#CFE3F5" stop-opacity=".05"/><stop offset=".75" stop-color="#CFE3F5" stop-opacity=".03"/><stop offset="1" stop-color="#CFE3F5" stop-opacity=".18"/></linearGradient>'
+'<linearGradient id="mgMt" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".6" stop-color="#000" stop-opacity=".05"/><stop offset=".8" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>'
+'<radialGradient id="mgBl" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>'
+'<radialGradient id="mgGs" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="mgGw" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
+'<linearGradient id="mgSt" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5E6976"/><stop offset=".35" stop-color="#C9D1DA"/><stop offset=".6" stop-color="#8E9AA6"/><stop offset="1" stop-color="#4A535E"/></linearGradient></defs>';
var GLS="var(--ink)";
function mGlass(d,t,hl){return G(t,'<path d="'+d+'" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:2.3;stroke-opacity:.9;stroke-linejoin:round"/>'+(hl||''));}
function mHL(x1,y1,x2,y2,op,w){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" style="stroke:#fff;stroke-opacity:'+(op||.5)+';stroke-width:'+(w||2.4)+';stroke-linecap:round"/>';}
function mRnd(i){var v=Math.sin(i*12.9898+78.233)*43758.5453;return v-Math.floor(v);}
/* 沈殿の層: kind "pow"(細かい粉末) "gel"(水酸化物のゲル状) "cur"(AgCl などの凝乳状) */
function mPptL(x,yb,w,hh,col,t,kind,seed){var o='',i,n,top=[],s=seed||1;kind=kind||"pow";
 var d='M'+x+' '+(yb-hh);for(i=1;i<=6;i++){var px=x+w*i/6,py=yb-hh+(kind==="gel"?-4:-1)+mRnd(s+i)*(kind==="pow"?3:6);d+=' Q'+(px-w/12)+' '+(py-(kind==="gel"?5:2))+' '+px+' '+py;}
 d+=' V'+yb+' H'+x+' Z';
 o+='<path d="'+d+'" style="fill:'+col+';fill-opacity:'+(kind==="gel"?.78:.95)+';stroke:#000;stroke-opacity:.25;stroke-width:.8"/>';
 n=kind==="pow"?16:kind==="gel"?7:10;
 for(i=0;i<n;i++){var cx=x+3+mRnd(s*7+i)*(w-6),cy=yb-2-mRnd(s*3+i*5)*(hh-2),r=kind==="pow"?1.3:kind==="gel"?4.5:2.6;
  o+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+r+'" style="fill:'+(i%3?'#fff':'#000')+';fill-opacity:'+(i%3?(kind==="gel"?.22:.35):.18)+'"/>';}
 return o;}
/* 液中に浮かぶ沈殿の粒(ゆっくり沈む) */
function mSusp(x,y,w,h,col,t,n,seed){var o='',i;for(i=0;i<(n||7);i++){var cx=x+4+mRnd((seed||3)+i*3)*(w-8),cy=y+mRnd((seed||3)*5+i)*h*.7;
 o+='<g class="mv" style="--d:'+(t+i*.35).toFixed(2)+'s;--dur:'+(3.2+(i%3)*.6)+'s;--mx:0px;--my:'+(h*.35).toFixed(0)+'px"><circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(1.6+(i%3)*.6)+'" style="fill:'+col+';fill-opacity:.85"/></g>';}return o;}
/* 立ちのぼる気泡 */
function mBub(x,y,w,h,t,n,col){var o='',i;for(i=0;i<(n||6);i++){var cx=x+mRnd(i*7+2)*w,r=1.6+mRnd(i+9)*2.2;
 o+='<g class="mv" style="--d:'+(t+i*.3).toFixed(2)+'s;--dur:'+(1.6+mRnd(i*3)*1.2).toFixed(2)+'s;--mx:'+((mRnd(i*5)-.5)*6).toFixed(1)+'px;--my:-'+h+'px"><circle cx="'+cx.toFixed(1)+'" cy="'+y+'" r="'+r.toFixed(1)+'" style="fill:'+(col||'#fff')+';fill-opacity:.18;stroke:#fff;stroke-opacity:.75;stroke-width:1"/></g>';}return G(t,o);}
/* 試験管(幅34): 上端 y、液の色 col、液面の位置 f(0〜1)、沈殿 ppt 色。o={pk:沈殿の種類,bub:気泡数,sus:浮遊粒の数,ph:沈殿層の高さ} */
function mTube(x,y,col,t,lab,h,f,ppt,sz,op){op=op||{};h=h||110;f=f===undefined?.4:f;var w=34,b=y+h-17,o=MDEF,ly=y+h*f;
 var body='M'+x+' '+y+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+y;
 o+=mGlass(body,t);
 if(col&&col!=="none"&&f<1){var liq='M'+x+' '+ly+' Q'+(x+w/2)+' '+(ly+5)+' '+(x+w)+' '+ly+' V'+b+' A17 17 0 0 1 '+x+' '+b+' Z';
  o+=G(t,'<path d="'+liq+'" style="fill:'+col+';fill-opacity:.8"/><path d="'+liq+'" style="fill:url(#mgSh)"/><path d="M'+(x+1.5)+' '+ly+' Q'+(x+w/2)+' '+(ly+5)+' '+(x+w-1.5)+' '+ly+'" style="fill:none;stroke:#fff;stroke-opacity:.45;stroke-width:1.3"/>');}
 if(ppt){var ph=op.ph||Math.min(26,h*.2),k=op.pk||"pow";
  o+=G(t+.3,'<clipPath id="mcT'+Math.round(x)+'_'+Math.round(y)+'"><path d="M'+x+' '+(b-40)+' V'+b+' A17 17 0 0 0 '+(x+w)+' '+b+' V'+(b-40)+' Z"/></clipPath><g clip-path="url(#mcT'+Math.round(x)+'_'+Math.round(y)+')">'+mPptL(x,y+h,w,ph+6,ppt,t,k,Math.round(x))+'</g>');
  if(op.sus!==0)o+=G(t+.3,mSusp(x,ly+8,w,(b-ph)-(ly+8),ppt,t+.3,op.sus||6,Math.round(x)));}
 if(op.bub)o+=mBub(x+6,b-6,w-12,(b-6)-ly,t+.2,op.bub);
 o+=G(t,mHL(x+6,y+8,x+6,b-6,.5,2.4)+mHL(x+w-5,y+12,x+w-5,y+h*.45,.18,1.6)+'<rect x="'+(x-3.5)+'" y="'+(y-3)+'" width="'+(w+7)+'" height="5" rx="2.5" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:2"/>');
 return o+(lab?tt(x+17,y+h+22,lab,t+.3,sz||14,"hv"):"");}
/* ビーカー: 注ぎ口・目盛り・液面のだ円つき */
function mBeaker(x,y,w,h,col,t,lab,f,sz,op){op=op||{};f=f===undefined?.3:f;var o=MDEF,ly=y+h*f,r=7;
 var body='M'+(x-6)+' '+(y-5)+' Q'+x+' '+(y-2)+' '+x+' '+(y+6)+' V'+(y+h-r)+' Q'+x+' '+(y+h)+' '+(x+r)+' '+(y+h)+' H'+(x+w-r)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-r)+' V'+y;
 o+=mGlass(body,t);
 if(col&&col!=="none"&&f<1){var liq='M'+(x+1.5)+' '+ly+' H'+(x+w-1.5)+' V'+(y+h-r)+' Q'+(x+w-1.5)+' '+(y+h-1.5)+' '+(x+w-r)+' '+(y+h-1.5)+' H'+(x+r)+' Q'+(x+1.5)+' '+(y+h-1.5)+' '+(x+1.5)+' '+(y+h-r)+' Z';
  o+=G(t,'<path d="'+liq+'" style="fill:'+col+';fill-opacity:.78"/><path d="'+liq+'" style="fill:url(#mgSh)"/><ellipse cx="'+(x+w/2)+'" cy="'+ly+'" rx="'+(w/2-1.5)+'" ry="'+Math.max(3,w*.045).toFixed(1)+'" style="fill:'+col+';fill-opacity:.9;stroke:#fff;stroke-opacity:.4;stroke-width:1.2"/>');
  if(op.ppt)o+=G(t+.3,mPptL(x+2,y+h-2,w-4,op.ph||Math.min(18,h*.16),op.ppt,t,op.pk||"pow",Math.round(x)))+(op.sus!==0?G(t+.3,mSusp(x+2,ly+8,w-4,(y+h)-(ly+8)-14,op.ppt,t+.3,op.sus||8,Math.round(x))):'');
  if(op.bub)o+=mBub(x+8,y+h-8,w-16,(y+h-8)-ly,t+.2,op.bub);}
 var g='',i;for(i=1;i<=3;i++){var gy=y+h-h*i/4.2;g+='<path d="M'+(x+w-4)+' '+gy.toFixed(1)+' H'+(x+w-(i%2?16:11))+'" style="stroke:'+GLS+';stroke-opacity:.5;stroke-width:1.4"/>';}
 o+=G(t,g+mHL(x+7,y+8,x+7,y+h-9,.45,2.6)+mHL(x+w-7,y+10,x+w-7,y+h*.4,.15,1.8));
 return o+(lab?tt(x+w/2,y+h+22,lab,t+.3,sz||14,"hv"):"");}
/* 集気びん(ガラス板でふた): 気体の色 col、粒子 n 個が跳ね回る */
function mJar(x,y,w,h,col,t,lab,sub,n){var o=MDEF,i;
 var body='M'+(x+4)+' '+y+' V'+(y+h-8)+' Q'+(x+4)+' '+(y+h)+' '+(x+12)+' '+(y+h)+' H'+(x+w-12)+' Q'+(x+w-4)+' '+(y+h)+' '+(x+w-4)+' '+(y+h-8)+' V'+y;
 o+=G(t,'<rect x="'+(x+5)+'" y="'+(y+1)+'" width="'+(w-10)+'" height="'+(h-2)+'" rx="7" style="fill:'+col+';fill-opacity:.4"/><rect x="'+(x+5)+'" y="'+(y+1)+'" width="'+(w-10)+'" height="'+(h-2)+'" rx="7" style="fill:url(#mgGs)"/>');
 o+=mGlass(body,t,'<rect x="'+(x+4)+'" y="'+(y+h-7)+'" width="'+(w-8)+'" height="6" rx="3" style="fill:#CFE3F5;fill-opacity:.18"/>');
 for(i=0;i<(n||6);i++)o+=bnc(x+7,y+5,x+w-7,y+h-7,4.5,col,t+.2,40+(i%3)*18,34+(i%2)*14,x+12+(i*23)%(w-24),y+12+(i*31)%(h-24));
 o+=G(t,'<rect x="'+(x-6)+'" y="'+(y-7)+'" width="'+(w+12)+'" height="7" rx="1.5" style="fill:#BFE0F0;fill-opacity:.35;stroke:'+GLS+';stroke-width:1.6"/>'+mHL(x-2,y-4,x+w*.45,y-4,.55,1.4)+mHL(x+10,y+10,x+10,y+h-12,.45,2.6)+mHL(x+w-10,y+14,x+w-10,y+h*.4,.18,1.8));
 return o+tt(x+w/2,y+h+22,lab,t+.3,16,"hv")+(sub?tt(x+w/2,y+h+42,sub,t+.5,13,"nm"):"");}
/* 立体の玉(イオン・粒子) */
function mBall(x,y,r,col,t,lab,fs,tc){return G(t,MDEF+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:url(#mgBl);stroke:#000;stroke-opacity:.35;stroke-width:1"/>'+(lab?'<text x="'+x+'" y="'+(y+(fs||r*.8)*.36)+'" text-anchor="middle" style="font-size:'+(fs||Math.round(r*.8))+'px;font-weight:700;fill:'+(tc||'#10182A')+'">'+lab+'</text>':''));}
/* 金属片: shape "blk"(かたまり) "rod"(棒) "foil"(はく) "shot"(粒) */
function mMetal(x,y,w,h,col,t,shape){var d,o=MDEF;shape=shape||"blk";
 if(shape==="rod")d='M'+x+' '+(y+4)+' Q'+x+' '+y+' '+(x+4)+' '+y+' H'+(x+w-4)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+4)+' V'+(y+h)+' H'+x+' Z';
 else if(shape==="foil")d='M'+x+' '+(y+h*.3)+' L'+(x+w*.3)+' '+y+' L'+(x+w)+' '+(y+h*.15)+' L'+(x+w*.85)+' '+(y+h)+' L'+(x+w*.1)+' '+(y+h*.85)+' Z';
 else if(shape==="shot"){var i,s='';for(i=0;i<6;i++){var cx=x+8+(i%3)*(w-16)/2+(i>2?6:0),cy=y+h-6-(i>2?8:0);s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="7" ry="5.5" style="fill:'+col+'"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="7" ry="5.5" style="fill:url(#mgBl);stroke:#000;stroke-opacity:.3"/>';}return G(t,o+s);}
 else d='M'+x+' '+(y+h*.25)+' L'+(x+w*.22)+' '+y+' L'+(x+w*.8)+' '+(y+h*.08)+' L'+(x+w)+' '+(y+h*.4)+' L'+(x+w*.9)+' '+(y+h)+' L'+(x+w*.12)+' '+(y+h)+' Z';
 return G(t,o+'<path d="'+d+'" style="fill:'+col+'"/><path d="'+d+'" style="fill:url(#mgMt);stroke:#000;stroke-opacity:.35;stroke-width:1.2;stroke-linejoin:round"/>');}
/* 粉末の山(時計皿の上) */
function mPowder(x,y,w,col,t,dish){var o=MDEF,i,h=w*.32;
 if(dish!==false)o+='<path d="M'+(x-w*.62)+' '+(y-3)+' Q'+x+' '+(y+12)+' '+(x+w*.62)+' '+(y-3)+'" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:2"/>';
 o+='<path d="M'+(x-w/2)+' '+y+' Q'+(x-w*.25)+' '+(y-h*.9)+' '+x+' '+(y-h)+' Q'+(x+w*.25)+' '+(y-h*.9)+' '+(x+w/2)+' '+y+' Z" style="fill:'+col+';stroke:#000;stroke-opacity:.25"/>';
 for(i=0;i<14;i++){var px=x+(mRnd(i+w)-.5)*w*.8,py=y-mRnd(i*3+w)*h*.7;o+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="1.2" style="fill:'+(i%2?'#fff':'#000')+';fill-opacity:'+(i%2?.4:.2)+'"/>';}
 return G(t,o);}
/* 結晶: kind "cube"(立方体) "hex"(六角柱) "needle"(針状) "rhomb"(斜方) */
function mCrys(x,y,s,col,t,kind){var o=MDEF,f1,f2,f3;kind=kind||"cube";
 if(kind==="needle"){var i,g='';for(i=0;i<7;i++){var a=-70+i*22,l=s*(.8+mRnd(i)*.5),ex=x+l*Math.cos(a*Math.PI/180),ey=y-l*Math.abs(Math.sin(a*Math.PI/180));g+='<path d="M'+x+' '+y+' L'+ex.toFixed(1)+' '+ey.toFixed(1)+'" style="stroke:'+col+';stroke-width:3.2;stroke-linecap:round"/><path d="M'+x+' '+y+' L'+ex.toFixed(1)+' '+ey.toFixed(1)+'" style="stroke:#fff;stroke-opacity:.35;stroke-width:1"/>';}return G(t,g);}
 if(kind==="hex"){f1='M'+(x-s*.5)+' '+(y-s*.2)+' L'+(x-s*.25)+' '+(y-s*.42)+' L'+(x+s*.25)+' '+(y-s*.42)+' L'+(x+s*.5)+' '+(y-s*.2)+' L'+(x+s*.25)+' '+(y+.02*s)+' L'+(x-s*.25)+' '+(y+.02*s)+' Z';
  f2='M'+(x-s*.5)+' '+(y-s*.2)+' L'+(x-s*.25)+' '+(y+.02*s)+' V'+(y+s*.8)+' L'+(x-s*.5)+' '+(y+s*.58)+' Z';f3='M'+(x-s*.25)+' '+(y+.02*s)+' H'+(x+s*.25)+' V'+(y+s*.8)+' H'+(x-s*.25)+' Z M'+(x+s*.25)+' '+(y+.02*s)+' L'+(x+s*.5)+' '+(y-s*.2)+' V'+(y+s*.58)+' L'+(x+s*.25)+' '+(y+s*.8)+' Z';}
 else if(kind==="rhomb"){f1='M'+x+' '+(y-s*.6)+' L'+(x+s*.45)+' '+(y-s*.1)+' L'+x+' '+(y+s*.1)+' L'+(x-s*.45)+' '+(y-s*.1)+' Z';f2='M'+(x-s*.45)+' '+(y-s*.1)+' L'+x+' '+(y+s*.1)+' L'+x+' '+(y+s*.6)+' Z';f3='M'+x+' '+(y+s*.1)+' L'+(x+s*.45)+' '+(y-s*.1)+' L'+x+' '+(y+s*.6)+' Z';}
 else{var a=s*.5,k=s*.28;f1='M'+(x-a)+' '+(y-a+k)+' L'+(x-a+k)+' '+(y-a)+' H'+(x+a+k)+' L'+(x+a)+' '+(y-a+k)+' Z';f2='M'+(x-a)+' '+(y-a+k)+' H'+(x+a)+' V'+(y+a+k)+' H'+(x-a)+' Z';f3='M'+(x+a)+' '+(y-a+k)+' L'+(x+a+k)+' '+(y-a)+' V'+(y+a)+' L'+(x+a)+' '+(y+a+k)+' Z';}
 var st=';stroke:#000;stroke-opacity:.3;stroke-width:1;stroke-linejoin:round';
 return G(t,o+'<path d="'+f2+'" style="fill:'+col+st+'"/><path d="'+f3+'" style="fill:'+col+st+'"/><path d="'+f3+'" style="fill:#000;fill-opacity:.25"/><path d="'+f1+'" style="fill:'+col+st+'"/><path d="'+f1+'" style="fill:#fff;fill-opacity:.35"/>');}
/* ガスバーナー: 炎 fl="blue"(青い炎)/色(炎色反応)/null */
function mBurner(x,y,t,s,fl){s=s||1;var o=MDEF,u=function(v){return (v*s).toFixed(1);};
 o+='<g transform="translate('+x+' '+y+')"><path d="M-'+u(22)+' 0 L-'+u(16)+' -'+u(8)+' H'+u(16)+' L'+u(22)+' 0 Z" style="fill:url(#mgSt);stroke:#000;stroke-opacity:.4"/><rect x="-'+u(7)+'" y="-'+u(52)+'" width="'+u(14)+'" height="'+u(46)+'" style="fill:url(#mgSt);stroke:#000;stroke-opacity:.4"/><rect x="-'+u(9)+'" y="-'+u(22)+'" width="'+u(18)+'" height="'+u(8)+'" rx="2" style="fill:#6B7480;stroke:#000;stroke-opacity:.4"/></g>';
 if(fl)o+=mFlameB(x,y-52*s,t,s,fl==="blue"?null:fl);
 return G(t,o);}
function mFlameB(x,y,t,s,col){s=s||1;var o='<g transform="translate('+x+' '+y+') scale('+s+')">';
 if(col)o+='<ellipse cx="0" cy="-26" rx="24" ry="36" style="fill:url(#mgGw);opacity:.6"/><path d="M0 2 C-15 -10 -13 -34 0 -60 C13 -34 15 -10 0 2 Z" style="fill:'+col+';fill-opacity:.85"/><path d="M0 1 C-7 -7 -6 -20 0 -34 C6 -20 7 -7 0 1 Z" style="fill:#fff;fill-opacity:.45"/>';
 else o+='<path d="M0 2 C-12 -10 -11 -34 0 -56 C11 -34 12 -10 0 2 Z" style="fill:#7FA8FF;fill-opacity:.35;stroke:#9DBBFF;stroke-opacity:.6"/><path d="M0 1 C-6 -6 -5 -16 0 -26 C5 -16 6 -6 0 1 Z" style="fill:#4FD0FF;fill-opacity:.8"/>';
 return o+'</g>';}
/* スタンド(鉄製): 台・支柱・クランプ。cx,cy にクランプの先 */
function mStand(x,yb,cx,cy,t){return G(t,MDEF+'<rect x="'+(x-30)+'" y="'+(yb-8)+'" width="70" height="8" rx="2" style="fill:url(#mgSt);stroke:#000;stroke-opacity:.4"/><rect x="'+(x-3)+'" y="'+(cy-30)+'" width="6" height="'+(yb-cy+22)+'" style="fill:url(#mgSt);stroke:#000;stroke-opacity:.4"/><rect x="'+Math.min(x,cx)+'" y="'+(cy-3)+'" width="'+Math.abs(cx-x)+'" height="6" style="fill:url(#mgSt);stroke:#000;stroke-opacity:.4"/><rect x="'+(cx-6)+'" y="'+(cy-9)+'" width="12" height="18" rx="3" style="fill:#6B7480;stroke:#000;stroke-opacity:.4"/>');}
/* 試薬びん */
function mBottle(x,y,col,t,lab,sz){var o=MDEF,w=46,h=70;
 var d='M'+(x+14)+' '+y+' V'+(y+12)+' Q'+x+' '+(y+18)+' '+x+' '+(y+30)+' V'+(y+h-6)+' Q'+x+' '+(y+h)+' '+(x+6)+' '+(y+h)+' H'+(x+w-6)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-6)+' V'+(y+30)+' Q'+(x+w)+' '+(y+18)+' '+(x+w-14)+' '+(y+12)+' V'+y;
 o+=G(t,'<rect x="'+(x+1.5)+'" y="'+(y+30)+'" width="'+(w-3)+'" height="'+(h-31.5)+'" rx="5" style="fill:'+col+';fill-opacity:.8"/><rect x="'+(x+1.5)+'" y="'+(y+30)+'" width="'+(w-3)+'" height="'+(h-31.5)+'" rx="5" style="fill:url(#mgSh)"/>');
 o+=mGlass(d,t,'<rect x="'+(x+11)+'" y="'+(y-10)+'" width="24" height="12" rx="3" style="fill:#3B4250;stroke:'+GLS+';stroke-width:1.6"/><rect x="'+(x+8)+'" y="'+(y+38)+'" width="30" height="20" rx="2" style="fill:#F4F0E6;stroke:#000;stroke-opacity:.3"/>'+mHL(x+5,y+32,x+5,y+h-6,.45,2));
 return o+(lab?tt(x+w/2,y+h+20,lab,t+.3,sz||13,"hv"):"");}
/* 気体の雲(色のついた気体) */
function mCloud(x,y,w,h,col,t,op){var o='',i;for(i=0;i<5;i++)o+='<ellipse cx="'+(x+w*(.2+i*.15)).toFixed(1)+'" cy="'+(y+h*(.5+(i%2?.12:-.1))).toFixed(1)+'" rx="'+(w*.22).toFixed(1)+'" ry="'+(h*.4).toFixed(1)+'" style="fill:'+col+';fill-opacity:'+(op||.28)+'"/>';return G(t,o);}
/* ガラス管(パスに沿った細い管) */
function mGT(d,t){return G(t,'<path d="'+d+'" style="fill:none;stroke:'+GLS+';stroke-opacity:.9;stroke-width:7;stroke-linejoin:round;stroke-linecap:round"/><path d="'+d+'" style="fill:none;stroke:#1B2A44;stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/><path d="'+d+'" style="fill:none;stroke:#CFE3F5;stroke-opacity:.35;stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round"/>');}
/* 丸底フラスコ(中心 x,y 半径 r): 液色 col、液面 f(0=満杯 1=空) */
function mFlask(x,y,r,col,t,f,op){op=op||{};var o=MDEF,nk=r*.32,nh=r*1.05,ly=y+r*(1-2*(f===undefined?.55:f));
 var d='M'+(x-nk)+' '+(y-r-nh)+' V'+(y-r*.92)+' A'+r+' '+r+' 0 1 0 '+(x+nk)+' '+(y-r*.92)+' V'+(y-r-nh);
 if(col&&col!=="none"){var hw=Math.sqrt(Math.max(0,r*r-(ly-y)*(ly-y)))-1.5;
  o+=G(t,'<path d="M'+(x-hw)+' '+ly+' A'+(r-1.5)+' '+(r-1.5)+' 0 '+(ly<y?1:0)+' 0 '+(x+hw)+' '+ly+' Z" style="fill:'+col+';fill-opacity:.78"/><path d="M'+(x-hw)+' '+ly+' A'+(r-1.5)+' '+(r-1.5)+' 0 '+(ly<y?1:0)+' 0 '+(x+hw)+' '+ly+' Z" style="fill:url(#mgSh)"/><ellipse cx="'+x+'" cy="'+ly+'" rx="'+hw.toFixed(1)+'" ry="3" style="fill:'+col+';stroke:#fff;stroke-opacity:.4"/>');
  if(op.solid)o+=G(t+.2,mPptL(x-r*.5,y+r-3,r,r*.22,op.solid,t,"pow",Math.round(x)));
  if(op.bub)o+=mBub(x-r*.5,y+r*.7,r,y+r*.7-ly,t+.2,op.bub);}
 o+=mGlass(d,t,mHL(x-r*.62,y-r*.35,x-r*.45,y+r*.45,.4,2.6)+mHL(x-nk+3,y-r-nh+6,x-nk+3,y-r*.95,.4,1.8));
 return o;}
/* 三角フラスコ */
function mErl(x,y,w,h,col,t,f){var o=MDEF,nk=w*.16,ly=y+h*(f===undefined?.55:f),k=(ly-(y+h*.32))/(h*.68),hw=nk+(w/2-nk)*Math.max(0,k);
 var d='M'+(x-nk)+' '+y+' V'+(y+h*.32)+' L'+(x-w/2)+' '+(y+h-5)+' Q'+(x-w/2)+' '+(y+h)+' '+(x-w/2+6)+' '+(y+h)+' H'+(x+w/2-6)+' Q'+(x+w/2)+' '+(y+h)+' '+(x+w/2)+' '+(y+h-5)+' L'+(x+nk)+' '+(y+h*.32)+' V'+y;
 if(col&&col!=="none"&&ly<y+h){var lq='M'+(x-hw)+' '+ly+' H'+(x+hw)+' L'+(x+w/2-1.5)+' '+(y+h-5)+' Q'+(x+w/2-1.5)+' '+(y+h-1.5)+' '+(x+w/2-6)+' '+(y+h-1.5)+' H'+(x-w/2+6)+' Q'+(x-w/2+1.5)+' '+(y+h-1.5)+' '+(x-w/2+1.5)+' '+(y+h-5)+' Z';
  o+=G(t,'<path d="'+lq+'" style="fill:'+col+';fill-opacity:.78"/><path d="'+lq+'" style="fill:url(#mgSh)"/><ellipse cx="'+x+'" cy="'+ly+'" rx="'+hw.toFixed(1)+'" ry="2.6" style="fill:'+col+';stroke:#fff;stroke-opacity:.4"/>');}
 o+=mGlass(d,t,mHL(x-nk-6,y+h*.45,x-w/2+8,y+h-10,.4,2.4)+'<rect x="'+(x-nk-3)+'" y="'+(y-3)+'" width="'+(2*nk+6)+'" height="5" rx="2.5" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:1.8"/>');
 return o;}
/* こまごめピペット(先端 x,y)から液滴が落ちる */
function mDrop(x,y,col,t,n){var o=MDEF,i;
 o+=G(t,'<path d="M'+(x-7)+' '+(y-92)+' Q'+(x-7)+' '+(y-112)+' '+x+' '+(y-112)+' Q'+(x+7)+' '+(y-112)+' '+(x+7)+' '+(y-92)+' V'+(y-80)+' H'+(x-7)+' Z" style="fill:#C9493A;stroke:#000;stroke-opacity:.35"/><path d="M'+(x-5)+' '+(y-80)+' V'+(y-30)+' L'+(x-1.5)+' '+y+' H'+(x+1.5)+' L'+(x+5)+' '+(y-30)+' V'+(y-80)+' Z" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:1.6"/><path d="M'+(x-4)+' '+(y-56)+' V'+(y-30)+' L'+(x-1)+' '+(y-2)+' H'+(x+1)+' L'+(x+4)+' '+(y-30)+' V'+(y-56)+' Z" style="fill:'+col+';fill-opacity:.8"/>');
 for(i=0;i<(n||3);i++)o+='<g class="mv" style="--d:'+(t+.4+i*.7).toFixed(2)+'s;--dur:2.1s;--mx:0px;--my:34px"><path d="M'+x+' '+(y+2)+' Q'+(x+3.5)+' '+(y+8)+' '+x+' '+(y+10)+' Q'+(x-3.5)+' '+(y+8)+' '+x+' '+(y+2)+' Z" style="fill:'+col+';fill-opacity:.9;stroke:#fff;stroke-opacity:.5;stroke-width:.8"/></g>';
 return o;}
/* 白金線の炎色反応: 先端 x,y、炎の色 col */
function mWire(x,y,col,t,lab){var o=mBurner(x,y+150,t,1,col);o+=G(t+.2,'<path d="M'+(x-70)+' '+(y-30)+' L'+(x+2)+' '+(y+52)+'" style="stroke:#D8DEE6;stroke-width:2;stroke-linecap:round"/><rect x="'+(x-94)+'" y="'+(y-52)+'" width="34" height="10" rx="3" transform="rotate(48 '+(x-77)+' '+(y-47)+')" style="fill:#5A4636"/>');
 return o+(lab?tt(x,y+178,lab,t+.3,15,"hv"):"");}
/* 放電管(気体が光る) */
function mDisc(x,y,w,col,t,lab){var o=MDEF;
 o+=G(t,'<rect x="'+(x-6)+'" y="'+(y-14)+'" width="'+(w+12)+'" height="28" rx="14" style="fill:'+col+';fill-opacity:.25;filter:blur(4px)"/><rect x="'+x+'" y="'+(y-8)+'" width="'+w+'" height="16" rx="8" style="fill:'+col+';fill-opacity:.85"/><rect x="'+(x+4)+'" y="'+(y-4)+'" width="'+(w-8)+'" height="5" rx="2.5" style="fill:#fff;fill-opacity:.55"/><rect x="'+(x-10)+'" y="'+(y-6)+'" width="12" height="12" rx="2" style="fill:url(#mgSt)"/><rect x="'+(x+w-2)+'" y="'+(y-6)+'" width="12" height="12" rx="2" style="fill:url(#mgSt)"/>');
 return o+(lab?tt(x+w/2,y+32,lab,t+.3,14,"hv"):"");}
/* 蒸発皿 */
function mDish(x,y,w,col,t){var o=MDEF;return G(t,o+(col?'<path d="M'+(x-w*.42)+' '+(y-w*.12)+' Q'+x+' '+(y+w*.05)+' '+(x+w*.42)+' '+(y-w*.12)+' Q'+x+' '+(y-w*.04)+' '+(x-w*.42)+' '+(y-w*.12)+' Z" style="fill:'+col+'"/>':'')+'<path d="M'+(x-w/2)+' '+(y-w*.2)+' Q'+x+' '+(y+w*.22)+' '+(x+w/2)+' '+(y-w*.2)+'" style="fill:none;stroke:#E8E4DA;stroke-width:4;stroke-linecap:round"/><path d="M'+(x-w/2)+' '+(y-w*.2)+' Q'+x+' '+(y+w*.22)+' '+(x+w/2)+' '+(y-w*.2)+'" style="fill:none;stroke:#000;stroke-opacity:.2;stroke-width:1"/>');}
/* 保存びん(共栓つき): 液 liq を f の高さまで、上の空間に気体 vap(省略可)。sol=固体の色(底に固体) */
function mVial(x,y,w,h,liq,f,vap,t,op){op=op||{};var o=MDEF,ly=y+h*f,sh=26;
 var d='M'+(x+w*.3)+' '+y+' V'+(y+10)+' Q'+x+' '+(y+14)+' '+x+' '+(y+sh)+' V'+(y+h-7)+' Q'+x+' '+(y+h)+' '+(x+7)+' '+(y+h)+' H'+(x+w-7)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-7)+' V'+(y+sh)+' Q'+(x+w)+' '+(y+14)+' '+(x+w*.7)+' '+(y+10)+' V'+y;
 if(vap)o+=G(t,'<path d="M'+(x+1.5)+' '+(y+sh)+' H'+(x+w-1.5)+' V'+ly+' H'+(x+1.5)+' Z" style="fill:'+vap+';fill-opacity:.38"/><path d="M'+(x+1.5)+' '+(y+sh)+' H'+(x+w-1.5)+' V'+ly+' H'+(x+1.5)+' Z" style="fill:url(#mgGs)"/>');
 if(liq){var lq='M'+(x+1.5)+' '+ly+' H'+(x+w-1.5)+' V'+(y+h-7)+' Q'+(x+w-1.5)+' '+(y+h-1.5)+' '+(x+w-7)+' '+(y+h-1.5)+' H'+(x+7)+' Q'+(x+1.5)+' '+(y+h-1.5)+' '+(x+1.5)+' '+(y+h-7)+' Z';
  o+=G(t,'<path d="'+lq+'" style="fill:'+liq+';fill-opacity:.85"/><path d="'+lq+'" style="fill:url(#mgSh)"/><ellipse cx="'+(x+w/2)+'" cy="'+ly+'" rx="'+(w/2-1.5)+'" ry="3.5" style="fill:'+liq+';stroke:#fff;stroke-opacity:.4"/>');}
 if(op.inner)o+=op.inner;
 o+=mGlass(d,t,'<path d="M'+(x+w*.27)+' '+(y-14)+' H'+(x+w*.73)+' L'+(x+w*.68)+' '+(y+4)+' H'+(x+w*.32)+' Z" style="fill:url(#mgGl);stroke:'+GLS+';stroke-width:1.8"/><ellipse cx="'+(x+w/2)+'" cy="'+(y-15)+'" rx="'+(w*.26)+'" ry="5" style="fill:#CFE3F5;fill-opacity:.3;stroke:'+GLS+';stroke-width:1.8"/>'+mHL(x+7,y+sh+4,x+7,y+h-10,.45,2.6)+mHL(x+w-7,y+sh+6,x+w-7,y+h*.5,.16,1.8));
 return o;}
/* 実物の色をそのまま出す(画面側の自動の明るさ調整を受けないよう rgb() で書く) */
function mX(s){return s.replace(/((?:fill|stroke|stop-color)(?::|="))#([0-9A-Fa-f]{6})(?![0-9A-Fa-f])/g,function(m,p,c){return p+"rgb("+parseInt(c.substr(0,2),16)+","+parseInt(c.substr(2,2),16)+","+parseInt(c.substr(4,2),16)+")";});}
mTube=(function(f){return function(){return mX(f.apply(null,arguments));};})(mTube);
mBeaker=(function(f){return function(){return mX(f.apply(null,arguments));};})(mBeaker);
mJar=(function(f){return function(){return mX(f.apply(null,arguments));};})(mJar);
mBall=(function(f){return function(){return mX(f.apply(null,arguments));};})(mBall);
mMetal=(function(f){return function(){return mX(f.apply(null,arguments));};})(mMetal);
mPowder=(function(f){return function(){return mX(f.apply(null,arguments));};})(mPowder);
mCrys=(function(f){return function(){return mX(f.apply(null,arguments));};})(mCrys);
mBurner=(function(f){return function(){return mX(f.apply(null,arguments));};})(mBurner);
mBottle=(function(f){return function(){return mX(f.apply(null,arguments));};})(mBottle);
mCloud=(function(f){return function(){return mX(f.apply(null,arguments));};})(mCloud);
mFlask=(function(f){return function(){return mX(f.apply(null,arguments));};})(mFlask);
mErl=(function(f){return function(){return mX(f.apply(null,arguments));};})(mErl);
mDrop=(function(f){return function(){return mX(f.apply(null,arguments));};})(mDrop);
mWire=(function(f){return function(){return mX(f.apply(null,arguments));};})(mWire);
mDisc=(function(f){return function(){return mX(f.apply(null,arguments));};})(mDisc);
mDish=(function(f){return function(){return mX(f.apply(null,arguments));};})(mDish);
mVial=(function(f){return function(){return mX(f.apply(null,arguments));};})(mVial);
mStand=(function(f){return function(){return mX(f.apply(null,arguments));};})(mStand);
mGT=(function(f){return function(){return mX(f.apply(null,arguments));};})(mGT);
/* 角丸のラベルつきカード */
function mCard(x,y,w,h,t,head,body,col){return cd10(x,y,w,h,t)+G(t,'<rect x="'+x+'" y="'+y+'" width="7" height="'+h+'" rx="3" style="fill:'+(col||OR13)+'"/>')+tt(x+20,y+27,head,t+.2,17,"hv","start")+(body?tt(x+20,y+h-14,body,t+.5,13,"nm","start"):"");}
function mAr(x1,y1,x2,y2,t,col){return ar11(x1,y1,x2,y2,col||"var(--ink)",t,3);}

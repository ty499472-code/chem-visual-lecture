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
/* ========== 無機化学 第1回 無機化学の見取り図 ========== */
var PT_ROWS=[[["H",1],["He",18]],[["Li",1],["Be",2],["B",13],["C",14],["N",15],["O",16],["F",17],["Ne",18]],[["Na",1],["Mg",2],["Al",13],["Si",14],["P",15],["S",16],["Cl",17],["Ar",18]],
 [["K",1],["Ca",2],["Sc",3],["Ti",4],["V",5],["Cr",6],["Mn",7],["Fe",8],["Co",9],["Ni",10],["Cu",11],["Zn",12],["Ga",13],["Ge",14],["As",15],["Se",16],["Br",17],["Kr",18]],
 [["Rb",1],["Sr",2],["Y",3],["Zr",4],["Nb",5],["Mo",6],["Tc",7],["Ru",8],["Rh",9],["Pd",10],["Ag",11],["Cd",12],["In",13],["Sn",14],["Sb",15],["Te",16],["I",17],["Xe",18]],
 [["Cs",1],["Ba",2],["La-Lu",3],["Hf",4],["Ta",5],["W",6],["Re",7],["Os",8],["Ir",9],["Pt",10],["Au",11],["Hg",12],["Tl",13],["Pb",14],["Bi",15],["Po",16],["At",17],["Rn",18]]];
var PT_NM=["B","C","N","O","F","Si","P","S","Cl","As","Se","Br","Te","I","At"];
function ptCat(s,g){if(s==="H")return "H";if(g===1)return "alk";if(g===2)return "ae";if(g>=3&&g<=12)return "tm";if(g===17)return "hal";if(g===18)return "noble";return PT_NM.indexOf(s)>=0?"nm":"metal";}
/* 周期表。c[1]=金属/非金属、c[2]=ハロゲン・貴ガス、c[3]=1・2族、c[4]=遷移元素 の色が付く時刻 */
function mPT(c){var o="",X0=40,CW=40,Y0=46,CH=34;
 PT_ROWS.forEach(function(row,pi){row.forEach(function(e){var cat=ptCat(e[0],e[1]),x=X0+(e[1]-1)*CW,y=Y0+pi*CH,R='<rect x="'+(x+1)+'" y="'+(y+1)+'" width="'+(CW-2)+'" height="'+(CH-2)+'" style="fill:';
  o+=G(c[0]+.3+pi*.12,R+'var(--card,#fff);fill-opacity:.5;stroke:var(--ink);stroke-width:.8"/>');
  var base=(cat==="nm"||cat==="hal"||cat==="noble"||cat==="H")?MC.nm:MC.metal;o+=G(c[1],R+base+';fill-opacity:.7"/>');
  if(cat==="hal"||cat==="noble")o+=G(c[2],R+MC[cat]+';fill-opacity:.95"/>');
  if(cat==="alk"||cat==="ae")o+=G(c[3],R+MC[cat]+';fill-opacity:.85"/>');
  if(cat==="tm")o+=G(c[4],R+MC.tm+';fill-opacity:.85"/>');
  o+=G(c[0]+.4+pi*.12,'<text x="'+(x+CW/2)+'" y="'+(y+CH/2+5)+'" text-anchor="middle" style="font-size:'+(e[0].length>2?9:13)+'px;font-weight:700;fill:#fff;stroke:#0B1020;stroke-width:2.6px;paint-order:stroke">'+e[0]+'</text>');});});
 return o;}
function mLeg(items){var o="";items.forEach(function(it,i){var x=28+i*112;o+=G(it[0],'<rect x="'+x+'" y="280" width="16" height="16" rx="3" style="fill:'+it[1]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1"/>')+tt(x+22,293,it[2],it[0]+.2,13,"hv","start");});return o;}
var M1=[
{d:6,caps:[[0,"無機化学の第1回は、無機化学の見取り図です。周期表の見方と、典型元素、遷移元素の違いを整理します。"]],svg:title1("周期表の区分 ・ 典型元素と遷移元素 ・ 無機化学の学び方")},
MS("周期表と元素の仲間",["無機化学は、周期表の元素を、性質の似た仲間ごとに整理して学ぶ分野です。","周期表の左側から中央が金属元素で、右上に、非金属元素が集まっています。","非金属元素のうち、17 族をハロゲン、18 族を貴ガスといいます。","金属元素のうち、1 族の水素以外をアルカリ金属、2 族をアルカリ土類金属といいます。","3 族から 12 族までの元素は、遷移元素です。"],function(c){
 return mPT(c)+mLeg([[c[1],MC.metal,"金属"],[c[1]+.3,MC.nm,"非金属"],[c[2],MC.hal,"ハロゲン"],[c[2]+.3,MC.noble,"貴ガス"],[c[3],MC.alk,"アルカリ金属"],[c[3]+.3,MC.ae,"アルカリ土類"],[c[4],MC.tm,"遷移元素"]]);}),
MS("金属と非金属の単体",["金属元素の単体は、金属結合でできていて、金属光沢があり、電気や熱をよく通します。","非金属元素の単体は、ふつう分子でできていて、電気を通さないものが多いです。","炭素の黒鉛のように、電気を通す非金属の単体も、例外としてあります。"],function(c){var o="",i,j;
 o+=cd10(24,46,372,226,c[0]+.3)+tt(210,78,"金属",c[0]+.5,20,"hv");
 for(i=0;i<5;i++)for(j=0;j<3;j++)o+=dotc(80+i*52,116+j*46,17,MC.metal,c[0]+.6+(i+j)*.06);
 for(i=0;i<6;i++)o+=bnc(62,98,360,252,4,"#F2C230",c[0]+1.2,44+(i%3)*20,36+(i%2)*14,80+i*43,110+(i*37)%120);
 o+=tt(210,262,"自由電子が 動き回る → 電気を通す",c[0]+1.6,14,"nm");
 o+=cd10(404,46,372,226,c[1]-1)+tt(590,78,"非金属 (分子)",c[1]-.8,20,"hv");
 for(i=0;i<3;i++)for(j=0;j<2;j++){var x=470+i*100,y=130+j*80;o+=G(c[1]-.5+i*.1+j*.2,'<line x1="'+(x-14)+'" y1="'+y+'" x2="'+(x+14)+'" y2="'+y+'" style="stroke:var(--ink);stroke-width:3"/>')+dotc(x-14,y,14,MC.nm,c[1]-.5+i*.1+j*.2)+dotc(x+14,y,14,MC.nm,c[1]-.5+i*.1+j*.2);}
 o+=tt(590,262,"電子は 原子に とどまる → 電気を通さない",c[1]+.4,14,"nm");
 o+=pill13(430,282,320,"例外: 黒鉛は 電気を通す",c[2],15,OR13);return o;}),
MS("典型元素と遷移元素",["1・2 族と 13〜18 族の元素を、典型元素といいます。同じ族の元素は、価電子の数が同じで、性質がよく似ています。","3〜12 族の遷移元素は、最外殻電子が 1 個か 2 個で、隣り合う元素でも、性質が似ています。","また、イオンや化合物に、色のついたものが多いのも特徴です。Cu²⁺ は青色、Fe³⁺ は黄褐色、MnO₄⁻ は赤紫色です。","一方、Na⁺ や Zn²⁺ のように、典型元素のイオンは、ふつう無色です。"],function(c){var o="";
 o+=cd10(24,44,372,86,c[0]+.3)+tt(210,76,"典型元素",c[0]+.5,19,"hv")+tt(210,108,"1・2 族 ・ 13〜18 族",c[0]+.8,15,"nm");
 o+=cd10(404,44,372,86,c[1]-.5)+tt(590,76,"遷移元素",c[1]-.3,19,"hv")+tt(590,108,"3〜12 族 ・ 最外殻電子 1〜2 個",c[1],15,"nm");
 var T=[["Cu²⁺","青","#3D8FE0",c[2]],["Fe³⁺","黄褐","#C8902A",c[2]+1.2],["MnO₄⁻","赤紫","#86206E",c[2]+2.4],["Na⁺","無色","#E8F1F8",c[3]],["Zn²⁺","無色","#E8F1F8",c[3]+.8]];
 T.forEach(function(e,i){var x=110+i*130;o+=mTube(x,138,e[2],e[3],e[0],100,.35)+tt(x+17,290,e[1],e[3]+.4,15,"nm");});
 o+=tt(300,296,"",0,1,"nm");return o;}),
MS("気体の色",["気体の中には、色のついたものがあります。見た目が、見分けの手がかりになります。","フッ素 F₂ は淡黄色、塩素 Cl₂ は黄緑色、オゾン O₃ は淡青色です。","二酸化窒素 NO₂ は赤褐色、ヨウ素 I₂ の蒸気は紫色です。ほかの多くの気体は、無色です。"],function(c){var o="";
 o+=tt(400,66,"色のついた気体",c[0]+.3,18,"hv");
 var J=[["F₂","淡黄色","#E9E36A",c[1]],["Cl₂","黄緑色","#B2D63F",c[1]+.5],["O₃","淡青色","#9CCBEA",c[1]+1],["NO₂","赤褐色","#C0562B",c[2]],["I₂","紫色","#7A4AA8",c[2]+.6]];
 J.forEach(function(e,i){o+=mJar(40+i*150,92,100,130,e[2],e[3],e[0],e[1],7);});return o;}),
MS("無機化学の学び方",["無機化学は、次の 4 つの視点で整理すると、見通しが立ちます。","1 つ目は、単体の性質と製法です。2 つ目は、化合物の性質です。","3 つ目は、酸化還元や酸塩基、沈殿などの反応です。4 つ目は、イオンや気体の検出と確認です。"],function(c){var o="";
 var K=[["① 単体","色 ・ 状態 ・ つくり方",c[1],MC.alk],["② 化合物","酸 ・ 塩基 ・ 塩 ・ 酸化物",c[1]+1.5,MC.tm],["③ 反応","酸化還元 ・ 酸塩基 ・ 沈殿 ・ 錯イオン",c[2],MC.nm],["④ 検出","色 ・ 沈殿 ・ 気体 ・ 炎色反応",c[2]+1.8,MC.hal]];
 K.forEach(function(e,i){var x=24+(i%2)*388,y=52+Math.floor(i/2)*118,t=e[2]+.4;o+=mCard(x,y,364,102,e[2],e[0],e[1],e[3]);
  if(i===0)o+=mMetal(x+262,y+30,36,30,"#C87533",t,"blk")+mMetal(x+306,y+44,32,26,"#B9C2CC",t+.2,"blk");
  if(i===1)o+=mPowder(x+300,y+70,60,"#2F7FD0",t);
  if(i===2)o+=mTube(x+300,y+12,"#E8F1F8",t,"",78,.3,"#F4F4F4",12,{pk:"cur",ph:12,sus:3});
  if(i===3)o+=mBurner(x+300,y+98,t,.6,"#F2C230");});return o;})
];
askAdd(M1,askT({"q": "Na₂O・MgO・Al₂O₃・SiO₂・P₄O₁₀・SO₃ のうち、|水と反応して強い塩基性を示すもの、強い酸性を示すもの、両性酸化物はどれか。", "ans": "Na₂O・SO₃・Al₂O₃", "ac": "答えは、強い塩基性がNa₂O、強い酸性がSO₃、両性がAl₂O₃です。周期表の左の金属ほど塩基性酸化物、右の非金属ほど酸性酸化物で、その境目のアルミニウムが両性です。", "g": ["第 3 周期の酸化物", "左:金属 → 右:非金属"], "s": ["左の金属の酸化物 → 塩基性:Na₂O(NaOH になる)", "右の非金属の酸化物 → 酸性:SO₃(H₂SO₄ になる)", "境目の Al → 両性:Al₂O₃", "→ Na₂O ・ SO₃ ・ Al₂O₃"], "think": 12}),6);
M1.push(MS("まとめ",["第 1 回のまとめです。","元素は、金属と非金属、典型元素と遷移元素に分けて整理します。","遷移元素は色のついたイオンが多く、典型元素のイオンは、ふつう無色です。","これから、単体、化合物、反応、検出の 4 つの視点で、元素ごとに学んでいきます。"],function(c){var o="",R=[["周期表の区分","金属 ・ 非金属 ・ ハロゲン ・ 貴ガス",c[1]],["典型と遷移","典型: 1・2・13〜18 族 ・ 遷移: 3〜12 族",c[1]+1.6],["イオンの色","遷移元素: 有色が多い ・ 典型元素: 無色",c[2]],["学び方","単体 ・ 化合物 ・ 反応 ・ 検出",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第10回 遷移元素① Fe・Cr・Mn ========== */
var M10=[
{d:6,caps:[[0,"無機化学の第10回は、遷移元素の鉄、クロム、マンガンです。"]],svg:title1("遷移元素の特徴 ・ Fe ・ Cr ・ Mn")},
MS("遷移元素の特徴",["周期表の 3 族から 12 族の元素を、遷移元素といいます。最外殻電子の数が、1 個か 2 個で、隣り合う元素どうしの性質が、よく似ています。","複数の酸化数をとり、イオンや化合物は、色がついたものが多く、錯イオンをつくりやすいことも、特徴です。"],function(c){var o="",R=[["最外殻電子","1 個か 2 個 → 隣の元素と性質が似る",c[0]+.3],["酸化数","複数の酸化数をとる (Fe²⁺ ・ Fe³⁺ など)",c[1]],["色","イオンや化合物に 色がついたものが多い",c[1]+1.4],["錯イオン","錯イオンをつくりやすい",c[1]+2.6]];
 R.forEach(function(r,i){var y=48+i*60;o+=cardR(24,y,752,50,r[2])+tt(44,y+32,r[0],r[2]+.2,17,"hv","start")+tt(220,y+32,r[1],r[2]+.5,16,"nm","start");});
 o+=pill13(150,296,500,"12 族 (Zn ・ Cd ・ Hg) は 典型元素に入れる教科書もある",c[1]+3,13,OR13);return o;}),
MS("鉄の単体と酸化物",["鉄は、銀白色の金属で、湿った空気中では、さびます。希硫酸や塩酸には、水素を発生して溶けますが、濃硝酸では、不動態になります。","鉄の酸化物には、赤褐色の酸化鉄(Ⅲ)と、黒色の四酸化三鉄があります。鉄は、鉄鉱石を、コークスから生じた一酸化炭素で、還元してつくります。"],function(c){var o="",R=[["Fe₂O₃","酸化鉄(Ⅲ)","赤褐色 (赤さび)","#9A3A1E",c[1]],["Fe₃O₄","四酸化三鉄","黒色 (黒さび)","#1E2024",c[1]+1.2]];
 o+=cd10(24,48,376,236,c[0]+.3)+tt(212,80,"鉄 Fe",c[0]+.4,20,"hv")+tt(212,122,"Fe + 2HCl → FeCl₂ + H₂",c[0]+.7,16,"nm")+tt(212,160,"希硫酸 ・ 塩酸に溶ける",c[0]+1,15,"nm")+tt(212,206,"濃硝酸 → 不動態",c[0]+1.4,16,"hv")+tt(212,246,"湿った空気中でさびる",c[0]+1.8,15,"nm")+mMetal(52,60,70,10,"#8E969E",c[0]+.4,"rod");
 R.forEach(function(r,i){var y=48+i*120;o+=cd10(408,y,368,112,r[4])+mDish(452,y+76,64,null,r[4]+.3)+mPowder(452,y+72,46,r[3],r[4]+.4,false)+tt(498,y+42,r[0]+"  "+r[1],r[4]+.4,17,"hv","start")+tt(498,y+80,r[2],r[4]+.7,16,"nm","start");});
 o+=pill13(420,296,350,"製鉄: Fe₂O₃ + 3CO → 2Fe + 3CO₂",c[1]+2,14,OR13);return o;}),
MS("鉄イオンの反応",["鉄(Ⅱ)イオンは淡緑色、鉄(Ⅲ)イオンは黄褐色です。水酸化ナトリウム水溶液を加えると、鉄(Ⅱ)イオンは緑白色、鉄(Ⅲ)イオンは赤褐色の沈殿を生じます。","ヘキサシアニド鉄(Ⅱ)酸カリウムを加えると、鉄(Ⅲ)イオンは濃青色の沈殿になります。チオシアン酸カリウムを加えると、鉄(Ⅲ)イオンは、血赤色の溶液になります。"],function(c){var o="",R=[["Fe²⁺ (淡緑)","NaOH → Fe(OH)₂ ↓ 緑白色","#B8DDB0","#A8C8A0",c[0]+.3,false],["Fe³⁺ (黄褐)","NaOH → Fe(OH)₃ ↓ 赤褐色","#D8A850","#8E3418",c[0]+1.2,true],["Fe³⁺ + K₄[Fe(CN)₆]","濃青色の沈殿","#D8A850","#16307E",c[1],true],["Fe³⁺ + KSCN","血赤色の溶液","#D8A850","#8E0E1A",c[1]+1.4,true]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=48+Math.floor(i/2)*120;o+=cd10(x,y,376,112,r[4])+tt(x+188,y+30,r[0],r[4]+.2,i===2?15:17,"hv")+mTube(x+22,y+42,r[2],r[4]+.4,"",58,.25,null,12)+mAr(x+62,y+74,x+82,y+74,r[4]+.5)+(r[5]===true&&i===3?mTube(x+88,y+42,r[3],r[4]+.6,"",58,.25,null,12):mTube(x+88,y+42,r[2],r[4]+.6,"",58,.25,r[3],12,{pk:i<2?"gel":"pow",ph:18,sus:4}))+tt(x+132,y+80,r[1],r[4]+.7,i===0||i===1?13:15,"nm","start");});
 o+=tt(400,296,"Fe²⁺ + K₃[Fe(CN)₆] も 濃青色 (ターンブル青)",c[1]+2.4,13,"nm");return o;}),
MS("クロム",["クロムは、銀白色の硬い金属で、さびにくいので、めっきや、ステンレス鋼に使われます。","クロム酸イオンは黄色、二クロム酸イオンは赤橙色で、酸性にすると赤橙色、塩基性にすると黄色になります。2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O です。","クロム酸イオンは、銀イオンや鉛イオンと、それぞれ、赤褐色や黄色の沈殿をつくります。二クロム酸カリウムは、強い酸化剤です。"],function(c){var o="";
 o+=cd10(24,48,376,236,c[0]+.3)+tt(212,82,"Cr の単体",c[0]+.4,18,"hv")+tt(212,112,"銀白色 ・ 硬い ・ さびにくい",c[0]+.7,15,"nm")+tt(212,138,"めっき ・ ステンレス鋼",c[0]+1,15,"nm");
 o+=mTb(120,200,56,"#F2C230",.8,c[1]+.4,false)+mTb(304,200,56,"#E8793B",.85,c[1]+1.2,false);
 o+=tt(120,192,"CrO₄²⁻ 黄",c[1]+.4,13,"hv")+tt(304,192,"Cr₂O₇²⁻ 赤橙",c[1]+1.2,13,"hv")+tt(212,240,"⇌",c[1]+1,22,"hv")+tt(212,262,"酸性 →",c[1]+1.4,12,"nm")+tt(212,278,"← 塩基性",c[1]+1.6,12,"nm");
 o+=cd10(408,48,368,236,c[1]+.3)+tt(592,82,"2CrO₄²⁻ + 2H⁺",c[1]+.6,17,"nm")+tt(592,106,"⇌ Cr₂O₇²⁻ + H₂O",c[1]+.8,17,"hv")+tt(592,152,"CrO₄²⁻ + Ag⁺ → Ag₂CrO₄ ↓ 赤褐色",c[2]+.2,13,"nm")+tt(592,182,"CrO₄²⁻ + Pb²⁺ → PbCrO₄ ↓ 黄色",c[2]+.6,13,"nm")+tt(592,212,"CrO₄²⁻ + Ba²⁺ → BaCrO₄ ↓ 黄色",c[2]+1,13,"nm")+tt(592,256,"K₂Cr₂O₇ は 強い酸化剤",c[2]+1.4,15,"hv");return o;}),
MS("マンガン",["過マンガン酸カリウムは、赤紫色の結晶で、強い酸化剤です。酸性では、硫酸酸性にして、マンガン(Ⅱ)イオンに還元されます。このとき、溶液は、ほぼ無色になります。","中性や塩基性では、酸化マンガン(Ⅳ)になり、褐色の沈殿を生じます。酸化マンガン(Ⅳ)は、過酸化水素の分解の触媒になったり、塩素の発生に使われたりします。"],function(c){var o="",R=[["MnO₄⁻","過マンガン酸イオン","赤紫","#9B2D8C",c[0]+.3],["Mn²⁺","マンガン(Ⅱ)イオン","ほぼ無色 (淡桃)","#EBD0D8",c[0]+1.2],["MnO₂","酸化マンガン(Ⅳ)","黒褐色","#4A3426",c[1]]];
 R.forEach(function(r,i){var x=24+i*254;o+=cd10(x,48,244,150,r[4])+(i===0?mCrys(x+108,94,26,"#3A1440",r[4]+.3,"rhomb")+mCrys(x+136,98,20,"#3A1440",r[4]+.4,"rhomb"):i===1?mTube(x+105,56,"#F4DCE4",r[4]+.3,"",54,.3,null,12):mDish(x+122,108,70,null,r[4]+.3)+mPowder(x+122,104,50,"#2A2420",r[4]+.4,false))+tt(x+122,134,r[0],r[4]+.4,24,"hv")+tt(x+122,160,r[1],r[4]+.5,13,"nm")+tt(x+122,184,r[2],r[4]+.6,14,"hv");if(i<2)o+=tt(x+249,110,"→",r[4]+.5,22,"hv");});
 o+=tt(149,218,"酸性: 還元",c[0]+1.4,14,"nm")+tt(530,218,"中性・塩基性: 還元 (褐色沈殿)",c[1]+.4,13,"nm");
 o+=cd10(24,230,752,56,c[1]+1)+tt(400,266,"MnO₂ : H₂O₂ の分解の触媒 ・ MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂",c[1]+1.2,15,"hv");return o;})
];
askAdd(M10,askT({"q": "FeSO₄ 水溶液 20 mL を、硫酸酸性で 0.020 mol/L の KMnO₄ 水溶液で滴定すると、|10 mL で終点になった。Fe²⁺ の濃度は何 mol/L か。", "ans": "0.050 mol/L", "ac": "答えは、0.050 mol/L です。過マンガン酸イオン1個は電子を5個受け取り、鉄2イオン1個は電子を1個出すので、物質量の比は 1 対 5 です。", "g": ["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O", "Fe²⁺ → Fe³⁺ + e⁻"], "s": ["MnO₄⁻ = 0.020 × 10/1000 = 2.0×10⁻⁴ mol", "Fe²⁺ = 2.0×10⁻⁴ × 5 = 1.0×10⁻³ mol", "1.0×10⁻³ ÷ 0.020 L = 0.050", "→ 0.050 mol/L"], "think": 12}),6);
M10.push(MS("まとめ",["第 10 回のまとめです。","遷移元素は、色のついたイオンが多く、複数の酸化数をとります。","鉄は、Fe²⁺ が緑白色、Fe³⁺ が赤褐色の水酸化物を生じ、チオシアン酸カリウムで、Fe³⁺ は血赤色になります。","クロム酸イオンは黄色、二クロム酸イオンは赤橙色です。過マンガン酸カリウムは、強い酸化剤です。"],function(c){var o="",R=[["遷移元素","色つきイオン ・ 複数の酸化数 ・ 錯イオン",c[1]],["Fe","Fe(OH)₂ 緑白 ・ Fe(OH)₃ 赤褐 ・ KSCN で血赤色",c[2]],["Cr","CrO₄²⁻ 黄 ⇌ Cr₂O₇²⁻ 赤橙 (酸性で赤橙)",c[3]],["Mn","MnO₄⁻ 赤紫 → Mn²⁺ ほぼ無色 (酸性)",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第11回 遷移元素② Cu・Ag・Au ========== */
var M11=[
{d:6,caps:[[0,"無機化学の第11回は、遷移元素の、銅、銀、金です。"]],svg:title1("Cu ・ Ag ・ Au ・ 銅の化合物 ・ 銀の化合物")},
MS("銅 ・ 銀 ・ 金の単体",["銅、銀、金は、11 族の元素で、電気や熱をよく通し、展性、延性に富みます。電気の通しやすさは、銀、銅、金の順です。","イオン化傾向が小さいので、塩酸や希硫酸には溶けません。銅と銀は、硝酸や熱濃硫酸に溶けます。金は、王水にだけ溶けます。"],function(c){var o="",E=[["Cu","銅","赤色","#C46A30","Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O"],["Ag","銀","銀白色","#D8DEE6","3Ag + 4HNO₃ → 3AgNO₃ + NO + 2H₂O"],["Au","金","黄金色","#E2B11C","王水 (濃硝酸 : 濃塩酸 = 1 : 3) にだけ溶ける"]];
 E.forEach(function(e,i){var x=24+i*254,w=c[0]+.3+i*.2;o+=cd10(x,48,244,236,w)+mMetal(x+88,70,68,50,e[3],w+.3,"blk")+tt(x+122,152,e[0]+" "+e[1],w+.4,22,"hv")+tt(x+122,180,e[2],w+.5,15,"nm");});
 o+=tt(146,216,"硝酸 ・ 熱濃硫酸に溶ける",c[1]+.2,13,"nm")+tt(400,216,"硝酸 ・ 熱濃硫酸に溶ける",c[1]+.4,13,"nm")+tt(654,216,"王水にだけ溶ける",c[1]+.6,13,"hv");
 o+=tt(146,246,"塩酸 ・ 希硫酸には溶けない",c[1]+.8,12,"nm")+tt(400,246,"塩酸 ・ 希硫酸には溶けない",c[1]+1,12,"nm")+tt(654,246,"硝酸にも溶けない",c[1]+1.2,12,"nm");
 o+=pill13(150,296,500,"電気の通しやすさ: Ag > Cu > Au",c[0]+1.2,15,OR13);return o;}),
MS("銅の化合物",["銅の酸化物には、黒色の酸化銅(Ⅱ)と、赤色の酸化銅(Ⅰ)があります。銅を空気中で加熱すると、酸化銅(Ⅱ)になります。","銅(Ⅱ)イオンは青色で、水酸化ナトリウム水溶液を加えると、青白色の水酸化銅(Ⅱ)が沈殿します。加熱すると、黒色の酸化銅(Ⅱ)になります。","硫酸銅(Ⅱ)五水和物は青色の結晶で、加熱すると、水和水が失われ、白色の無水物になります。水を加えると、再び青くなります。"],function(c){var o="",B=[["Cu","赤色","#C87533",c[0]+.3],["CuO","黒色","#2A2E36",c[0]+1.2],["Cu(OH)₂","青白色","#7FB4E8",c[1]],["CuSO₄・5H₂O","青色","#2E6FD0",c[2]]];
 o+=cd10(24,48,752,92,c[0]+.2);
 o+=mMetal(50,80,60,26,"#C46A30",c[0]+.4,"foil")+tt(80,130,"Cu",c[0]+.4,14,"hv")+tt(166,100,"→",c[0]+1,22,"hv")+tt(166,122,"O₂ 加熱",c[0]+1,12,"nm")+mDish(252,108,64,null,c[0]+1.2)+mPowder(252,104,44,"#1E1F22",c[0]+1.3,false)+tt(252,130,"CuO 黒",c[0]+1.2,14,"hv");
 o+=tt(330,94,"2Cu + O₂ → 2CuO",c[0]+1.4,16,"nm","start")+tt(330,122,"高温では Cu₂O (赤色) も生じる",c[0]+1.8,13,"nm","start");
 o+=cd10(24,150,376,134,c[1]+.2)+tt(212,180,"Cu²⁺ (青) + NaOH",c[1]+.3,16,"hv")+mTube(53,192,"#3D8FE0",c[1]+.5,"",56,.28,null,12)+mTube(195,192,"#9CC6EA",c[1]+.7,"",56,.28,"#A8CCEE",12,{pk:"gel",ph:22,sus:4})+mTube(333,192,"#E8F1F8",c[1]+.9,"",56,.28,"#1E1F22",12,{ph:12,sus:3})+tt(112,230,"→",c[1]+.6,20,"hv")+tt(282,230,"→",c[1]+.9,20,"hv")+tt(212,262,"Cu(OH)₂ ↓ 青白 → 加熱 → CuO 黒",c[1]+.8,13,"nm");
 o+=cd10(408,150,368,134,c[2]+.2)+tt(592,180,"CuSO₄・5H₂O",c[2]+.3,16,"hv")+mCrys(452,230,28,"#2A6FD8",c[2]+.5,"rhomb")+mCrys(478,236,20,"#2A6FD8",c[2]+.6,"rhomb")+mDish(592,240,70,null,c[2]+.7)+mPowder(592,236,50,"#F4F2EC",c[2]+.8,false)+tt(526,230,"加熱 →",c[2]+.6,14,"hv")+tt(660,224,"← 水",c[2]+1.2,14,"hv")+tt(592,262,"青色 ⇄ 白色 (無水物)",c[2]+.9,14,"nm");return o;}),
MS("銅イオンとアンモニア水",["銅(Ⅱ)イオンに、アンモニア水を少し加えると、青白色の水酸化銅(Ⅱ)が沈殿します。","アンモニア水を過剰に加えると、テトラアンミン銅(Ⅱ)イオンができて、沈殿が溶け、深青色の溶液になります。"],function(c){var o="";
 for(var i=0;i<3;i++)o+=cd10(24+i*254,48,244,236,c[0]+.3+i*.2);
 o+=mTb(146,84,120,"#2E6FD0",.45,c[0]+.5,false)+mTb(400,84,120,"#7FB4E8",.6,c[0]+1.2,true)+mTb(654,84,120,"#1B3FA8",.75,c[1]+.4,false);
 o+=tt(146,76,"Cu²⁺ 水溶液",c[0]+.5,14,"hv")+tt(400,76,"NH₃ 水を少量",c[0]+1.2,14,"hv")+tt(654,76,"NH₃ 水を過剰に",c[1]+.4,14,"hv");
 o+=tt(146,246,"青色",c[0]+.7,14,"nm")+tt(400,236,"Cu²⁺ + 2OH⁻",c[0]+1.4,14,"nm")+tt(400,260,"→ Cu(OH)₂ ↓ 青白色",c[0]+1.6,14,"hv")+tt(654,236,"→ [Cu(NH₃)₄]²⁺",c[1]+.6,14,"hv")+tt(654,260,"深青色の溶液",c[1]+.8,14,"nm");
 o+=pill13(150,296,500,"沈殿が NH₃ 水で溶ける: Cu²⁺ ・ Zn²⁺ ・ Ag⁺",c[1]+1.2,14,OR13);return o;}),
MS("銅の電解精錬",["純粋な銅は、電解精錬でつくります。粗銅を陽極、純銅を陰極にして、硫酸銅(Ⅱ)水溶液を電気分解します。","陽極では、銅がイオンになって溶け出し、陰極に、銅が析出します。粗銅に含まれる、金や銀は、陽極の下に沈みます。この沈殿を、陽極泥といいます。"],function(c){var o="";
 o+=mBeaker(50,110,360,152,"#2E6FD0",c[0]+.3,"",.2,13);
 o+=G(c[0]+.8,MDEF+mX('<rect x="100" y="80" width="46" height="150" rx="2" style="fill:#9A5A2E"/><rect x="100" y="80" width="46" height="150" rx="2" style="fill:url(#mgMt);stroke:#000;stroke-opacity:.4"/><rect x="310" y="80" width="46" height="150" rx="2" style="fill:#D27A40"/><rect x="310" y="80" width="46" height="150" rx="2" style="fill:url(#mgMt);stroke:#000;stroke-opacity:.4"/>'))+G(c[1]+.6,mX(mPptL(64,258,120,10,"#5A4A3A",c[1]+.6,"pow",3)));
 o+=G(c[0]+.8,mX('<path d="M123 80 V54 H200 M333 80 V54 H260" style="fill:none;stroke:#C8484A;stroke-width:2.4"/><path d="M200 44 V64 M212 50 V58 M248 50 V58 M260 44 V64" style="stroke:var(--ink);stroke-width:3"/>'));
 o+=tt(80,72,"粗銅 (+)",c[0]+.9,14,"hv")+tt(380,72,"純銅 (−)",c[0]+.9,14,"hv")+tt(230,176,"CuSO₄ 水溶液",c[0]+1,13,"nm")+tt(125,282,"陽極泥 (Au ・ Ag)",c[1]+.8,13,"hv");
 o+=cd10(440,52,336,232,c[0]+.5)+tt(608,92,"陽極: Cu → Cu²⁺ + 2e⁻",c[0]+1,16,"hv")+tt(608,136,"陰極: Cu²⁺ + 2e⁻ → Cu",c[0]+1.6,16,"hv")+tt(608,190,"Au ・ Ag は 溶けず",c[1]+.2,15,"nm")+tt(608,216,"陽極泥として沈む",c[1]+.5,15,"nm")+tt(608,258,"Ni ・ Zn は イオンで溶け残る",c[1]+1.2,13,"nm");return o;}),
MS("銀の化合物",["銀イオンは、塩化物イオンと反応して、白色の塩化銀、臭化物イオンと淡黄色の臭化銀、ヨウ化物イオンと黄色のヨウ化銀が沈殿します。クロム酸イオンとは、赤褐色のクロム酸銀が沈殿します。","塩化銀は、アンモニア水に溶けます。ジアンミン銀(Ⅰ)イオンという錯イオンになるからです。塩化銀は、光で分解して黒くなる、感光性があります。"],function(c){var o="",R=[["Cl⁻","AgCl","白色","#F6F6F2",c[0]+.3],["Br⁻","AgBr","淡黄色","#EDE2A0",c[0]+1],["I⁻","AgI","黄色","#F0D030",c[0]+1.7],["CrO₄²⁻","Ag₂CrO₄","赤褐色","#8E2E1C",c[0]+2.4]];
 R.forEach(function(r,i){var x=24+i*190;o+=cd10(x,48,182,136,r[4])+tt(x+91,78,"Ag⁺ + "+r[0],r[4]+.2,13,"nm")+mTube(x+74,86,"#E8F1F8",r[4]+.4,"",50,.25,r[3],12,{pk:i<2?"cur":"pow",ph:14,sus:3})+tt(x+91,152,r[1]+" ↓",r[4]+.5,17,"hv")+tt(x+91,174,r[2],r[4]+.6,13,"nm");});
 o+=cd10(24,196,752,88,c[1]+.2)+tt(400,226,"AgCl + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻  (NH₃ 水に溶ける)",c[1]+.3,16,"hv")+tt(400,258,"2AgCl → 2Ag + Cl₂ (光で分解して黒くなる ・ 感光性)",c[1]+1.2,15,"nm");return o;})
];
askAdd(M11,askT({"q": "Ag⁺ を含む水溶液に NaCl 水溶液を加えると白色沈殿が生じた。この沈殿は|アンモニア水にも、チオ硫酸ナトリウム水溶液にも溶ける。それぞれ生じる錯イオンは?", "ans": "[Ag(NH₃)₂]⁺・[Ag(S₂O₃)₂]³⁻", "ac": "答えは、ジアンミン銀イオンと、ビスチオスルファト銀酸イオンです。塩化銀の銀イオンが、アンモニアや、チオ硫酸イオンと錯イオンをつくって溶けます。チオ硫酸ナトリウムは写真の定着に使われます。", "g": ["白色沈殿:AgCl", "Ag⁺ の配位数は 2"], "s": ["AgCl + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻", "AgCl + 2S₂O₃²⁻ → [Ag(S₂O₃)₂]³⁻ + Cl⁻", "どちらも 配位数 2 の錯イオン", "→ [Ag(NH₃)₂]⁺ ・ [Ag(S₂O₃)₂]³⁻"], "think": 12}),6);
M11.push(MS("まとめ",["第 11 回のまとめです。","銅、銀、金は、イオン化傾向が小さく、金は王水にだけ溶けます。","銅(Ⅱ)イオンは青色で、アンモニア水を過剰に加えると、深青色の溶液になります。銅は電解精錬で純度を高めます。","銀イオンは、ハロゲン化物イオンと沈殿をつくります。塩化銀は、アンモニア水に溶けます。"],function(c){var o="",R=[["Cu ・ Ag ・ Au","イオン化傾向が小さい ・ Au は王水にだけ溶ける",c[1]],["Cu²⁺","青色 → Cu(OH)₂ 青白 → [Cu(NH₃)₄]²⁺ 深青",c[2]],["電解精錬","粗銅 (+) → 純銅 (−) ・ 陽極泥 (Au ・ Ag)",c[2]+1.6],["Ag⁺","AgCl 白 ・ AgBr 淡黄 ・ AgI 黄 ・ Ag₂CrO₄ 赤褐",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(210,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第12回 錯イオンと配位結合 ========== */
function mLg(cx,cy,r,s,t,col){return mBall(cx,cy,r,col||"#6FA8D8",t,s||"",r>12?12:9);}
function mSp(cx,cy,pts,t){var o="";pts.forEach(function(p){o+=G(t,'<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+p[0])+'" y2="'+(cy+p[1])+'" style="stroke:#8E9AA6;stroke-width:5;stroke-linecap:round"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+p[0])+'" y2="'+(cy+p[1])+'" style="stroke:#E6ECF2;stroke-width:1.6;stroke-linecap:round"/>');});pts.slice().sort(function(a,b){return a[1]-b[1];}).forEach(function(p){o+=mLg(cx+p[0],cy+p[1],9,"",t);});o+=mLg(cx,cy,13,"",t,"#E8793B");return o;}
var M12=[
{d:6,caps:[[0,"無機化学の第12回は、錯イオンと、配位結合です。"]],svg:title1("配位結合 ・ 配位数 ・ 錯イオンの名称")},
MS("配位結合と錯イオン",["金属イオンに、アンモニアや水などの分子、または、シアン化物イオンなどの陰イオンが、非共有電子対を提供して、結合したイオンを、錯イオンといいます。","このとき、非共有電子対を提供する分子やイオンを、配位子、その結合を、配位結合といいます。結合した配位子の数を、配位数といいます。"],function(c){var o="",P=[[-86,0],[86,0],[0,-86],[0,86]],cx=200,cy=160;
 P.forEach(function(p){o+=G(c[0]+.4,'<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+p[0])+'" y2="'+(cy+p[1])+'" style="stroke:#8E9AA6;stroke-width:6;stroke-linecap:round"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+p[0])+'" y2="'+(cy+p[1])+'" style="stroke:#E6ECF2;stroke-width:2;stroke-linecap:round"/>');});
 o+=mTube(40,96,"#1B3FA8",c[0]+1.6,"深青色",120,.25);
 P.forEach(function(p,i){o+=mLg(cx+p[0],cy+p[1],26,"NH₃",c[0]+.6+i*.25,"#6FA8D8");});o+=mLg(cx,cy,28,"Cu²⁺",c[0]+.3,"#E8793B");
 o+=tt(cx,304,"[Cu(NH₃)₄]²⁺",c[0]+1.4,17,"hv");
 o+=cd10(400,48,376,236,c[0]+.3)+tt(588,84,"配位結合",c[1]+.2,20,"hv")+tt(588,120,"配位子の 非共有電子対を",c[1]+.4,15,"nm")+tt(588,144,"金属イオンと 共有してできる結合",c[1]+.6,15,"nm")+tt(588,190,"中心の金属イオン : Cu²⁺",c[1]+1.2,15,"nm")+tt(588,218,"配位子 : NH₃ (4 個)",c[1]+1.5,15,"hv")+tt(588,252,"配位数 = 配位子の数 = 4",c[1]+1.8,16,"hv");return o;}),
MS("おもな配位子",["配位子になるのは、非共有電子対をもつ、分子やイオンです。アンモニア、水、水酸化物イオン、シアン化物イオン、塩化物イオン、チオ硫酸イオンなどが、よく出てきます。"],function(c){var o="",L=[["NH₃","アンミン","分子"],["H₂O","アクア","分子"],["OH⁻","ヒドロキシド","陰イオン"],["CN⁻","シアニド","陰イオン"],["Cl⁻","クロリド","陰イオン"],["S₂O₃²⁻","チオスルファト","陰イオン"]];
 L.forEach(function(l,i){var x=24+(i%3)*254,y=50+Math.floor(i/3)*122,w=c[0]+.3+i*.5;o+=cd10(x,y,244,112,w)+tt(x+122,y+46,l[0],w+.2,28,"hv")+tt(x+122,y+76,"配位子名: "+l[1],w+.4,15,"nm")+tt(x+122,y+98,l[2],w+.5,12,"nm");});
 o+=pill13(150,296,500,"どれも 非共有電子対をもつ",c[0]+3.4,15,OR13);return o;}),
MS("配位数と立体構造",["配位数が 2 の錯イオンは直線形、4 の錯イオンは、正方形か正四面体、6 の錯イオンは、正八面体です。","ジアンミン銀(Ⅰ)イオンは直線形、テトラアンミン銅(Ⅱ)イオンは正方形、テトラアンミン亜鉛(Ⅱ)イオンは正四面体、ヘキサシアニド鉄(Ⅱ)酸イオンは、正八面体です。"],function(c){var o="",S=[["[Ag(NH₃)₂]⁺","直線形","配位数 2",[[-46,0],[46,0]]],["[Cu(NH₃)₄]²⁺","正方形","配位数 4",[[-42,0],[42,0],[0,-42],[0,42]]],["[Zn(NH₃)₄]²⁺","正四面体","配位数 4",[[0,-44],[-42,34],[42,34],[14,6]]],["[Fe(CN)₆]⁴⁻","正八面体","配位数 6",[[-46,0],[46,0],[0,-46],[0,46],[20,-16],[-20,16]]]];
 S.forEach(function(s,i){var x=24+i*190,cx=x+91,w=c[0]+.3+i*.4;o+=cd10(x,48,182,200,w)+tt(cx,76,s[0],w+.2,13,"hv")+mSp(cx,138,s[3],w+.4)+tt(cx,214,s[1],c[1]+.2+i*.3,15,"hv")+tt(cx,236,s[2],c[1]+.3+i*.3,13,"nm");});
 o+=pill13(60,262,680,"配位数 2 → 直線形 ・ 4 → 正方形 / 正四面体 ・ 6 → 正八面体",c[1]+1.8,14,OR13);return o;}),
MS("錯イオンの名称",["錯イオンの名前は、配位子の数、配位子の名前、中心の金属の名前、酸化数の順に、読みます。","陰イオンの錯イオンは、金属の名前の後に、酸をつけて、酸イオンとします。"],function(c){var o="",R=[["[Ag(NH₃)₂]⁺","ジアンミン銀(Ⅰ)イオン",c[0]+.3],["[Cu(NH₃)₄]²⁺","テトラアンミン銅(Ⅱ)イオン",c[0]+.6],["[Zn(NH₃)₄]²⁺","テトラアンミン亜鉛(Ⅱ)イオン",c[0]+.9],["[Fe(CN)₆]⁴⁻","ヘキサシアニド鉄(Ⅱ)酸イオン",c[1]],["[Fe(CN)₆]³⁻","ヘキサシアニド鉄(Ⅲ)酸イオン",c[1]+.4],["[Al(OH)₄]⁻","テトラヒドロキシドアルミン酸イオン",c[1]+.8]];
 R.forEach(function(r,i){var y=48+i*40;o+=cardR(24,y,752,34,r[2])+tt(44,y+24,r[0],r[2]+.2,18,"hv","start")+tt(250,y+24,r[1],r[2]+.4,16,"nm","start");});
 o+=pill13(110,296,580,"配位子の数 → 配位子名 → 金属名 (酸化数) ・ 陰イオンは「〜酸イオン」",c[1]+1.2,13,OR13);return o;}),
MS("沈殿が溶ける組み合わせ",["アンモニア水を過剰に加えると、銅(Ⅱ)イオン、亜鉛イオン、銀イオンの沈殿が、錯イオンになって溶けます。","水酸化ナトリウム水溶液を過剰に加えると、アルミニウム、亜鉛、スズ、鉛の沈殿が、溶けます。亜鉛は、どちらでも溶けます。"],function(c){var o="";
 o+=G(c[0]+.3,'<circle cx="330" cy="168" r="118" style="fill:#6FA8D8;fill-opacity:.2;stroke:#6FA8D8;stroke-width:2.4"/>')+tt(282,118,"NH₃ 水 過剰",c[0]+.4,15,"hv")+tt(282,160,"Cu²⁺",c[0]+.6,20,"hv")+tt(282,200,"Ag⁺",c[0]+.9,20,"hv");
 o+=G(c[1]+.3,'<circle cx="470" cy="168" r="118" style="fill:#E8793B;fill-opacity:.2;stroke:#E8793B;stroke-width:2.4"/>')+tt(518,118,"NaOH 過剰",c[1]+.4,15,"hv")+tt(518,150,"Al³⁺",c[1]+.6,20,"hv")+tt(518,180,"Sn²⁺",c[1]+.9,20,"hv")+tt(518,210,"Pb²⁺",c[1]+1.2,20,"hv");
 o+=tt(400,172,"Zn²⁺",c[1]+1.6,20,"hv")+tt(400,194,"(両方)",c[1]+1.6,12,"nm");
 o+=pill13(110,296,580,"Fe³⁺ ・ Ca²⁺ ・ Mg²⁺ などは どちらでも溶けない",c[1]+2.2,14,OR13);return o;})
];
askAdd(M12,askT({"q": "正八面体形の錯イオン [Co(NH₃)₄Cl₂]⁺ には、異性体が何種類あるか。|Cl⁻ 2 個の位置関係から考えよ。", "ans": "2 種類(シス・トランス)", "ac": "答えは、2種類です。正八面体の6か所のうち、塩化物イオン2個が、となり合う位置にあるシス形と、向かい合う位置にあるトランス形の2つです。", "g": ["正八面体:6 か所に配位", "NH₃ 4 個 ・ Cl⁻ 2 個"], "s": ["Cl⁻ 2 個が となり合う → シス形", "Cl⁻ 2 個が 向かい合う → トランス形", "ほかの置き方は どちらかと同じ", "→ 2 種類"], "think": 12}),6);
M12.push(MS("まとめ",["第 12 回のまとめです。","錯イオンは、金属イオンに、配位子が、配位結合してできたイオンです。","配位数が 2 なら直線形、4 なら正方形か正四面体、6 なら正八面体です。","アンモニア水の過剰で溶けるのは、銅、亜鉛、銀、水酸化ナトリウム水溶液の過剰で溶けるのは、アルミニウム、亜鉛、スズ、鉛です。"],function(c){var o="",R=[["錯イオン","金属イオン + 配位子 (非共有電子対) → 配位結合",c[1]],["配位数","2 直線形 ・ 4 正方形 / 正四面体 ・ 6 正八面体",c[2]],["NH₃ 水の過剰","Cu²⁺ ・ Zn²⁺ ・ Ag⁺ の沈殿が溶ける",c[3]],["NaOH の過剰","Al³⁺ ・ Zn²⁺ ・ Sn²⁺ ・ Pb²⁺ の沈殿が溶ける",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(210,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 補12 キレートとキレート滴定【発展・補足】 ========== */
function kTx(x,y,s,t,z,col,a){return G(t,'<text x="'+x+'" y="'+y+'" text-anchor="'+(a||"middle")+'" style="font-size:'+z+'px;font-weight:800;fill:'+col+'">'+s+'</text>');}
function kLn(x1,y1,x2,y2,t,col,w,da){return G(t,'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(col||"#C9D6F2")+';stroke-width:'+(w||2.4)+(da?';stroke-dasharray:'+da:'')+';stroke-linecap:round"/>');}
/* 正八面体の6か所(EDTA): N 2個(青)・O 4個(赤) */
function kOct(cx,cy,s,t,met,col,sh){var P=[[-1,0,"O"],[1+(sh?sh[0]:0),(sh?sh[1]:0),"O"],[0,-1,"N"],[0,1,"N"],[.42,-.34,"O"],[-.42,.34,"O"]],o="";
 o+=G(t+.2,'<path d="M'+(cx+P[2][0]*s)+' '+(cy+P[2][1]*s)+' Q'+(cx+P[0][0]*s*.9)+' '+(cy-s*.55)+' '+(cx+P[0][0]*s)+' '+(cy)+' M'+(cx+P[2][0]*s)+' '+(cy+P[2][1]*s)+' Q'+(cx+s*.8)+' '+(cy-s*.6)+' '+(cx+P[4][0]*s)+' '+(cy+P[4][1]*s)+' M'+(cx+P[3][0]*s)+' '+(cy+P[3][1]*s)+' Q'+(cx+s*.9)+' '+(cy+s*.55)+' '+(cx+P[1][0]*s)+' '+(cy+P[1][1]*s)+' M'+(cx+P[3][0]*s)+' '+(cy+P[3][1]*s)+' Q'+(cx-s*.8)+' '+(cy+s*.6)+' '+(cx+P[5][0]*s)+' '+(cy+P[5][1]*s)+' M'+(cx+P[2][0]*s)+' '+(cy+P[2][1]*s)+' Q'+(cx+s*.35)+' '+cy+' '+(cx+P[3][0]*s)+' '+(cy+P[3][1]*s)+'" style="fill:none;stroke:#F2A44A;stroke-width:3;stroke-linecap:round"/>');
 P.forEach(function(p,i){o+=(sh&&i===1)?kLn(cx,cy,cx+p[0]*s-16,cy+p[1]*s,t,"#E6ECF2",2,"4 5"):kLn(cx,cy,cx+p[0]*s,cy+p[1]*s,t,"#E6ECF2",3);});
 P.slice().sort(function(a,b){return a[1]-b[1];}).forEach(function(p){o+=mBall(cx+p[0]*s,cy+p[1]*s,p[2]==="N"?15:14,p[2]==="N"?"#4F7FE0":"#E05A5A",t+.1,p[2]==="N"?"N":"O⁻",11,"#fff");});
 return o+mBall(cx,cy,20,col||"#E8C547",t,met||"M",13);}
var M12S=[
{d:6,caps:[[0,"錯イオンの発展です。キレートと、キレート滴定を学びます。"]],svg:title1("キレート ・ EDTA ・ キレート滴定")},
MS("キレートとは",["アンモニアは、1 つの分子が、1 か所で金属イオンに結合します。これを、単座配位子といいます。","一方、エチレンジアミンは、両端の窒素の 2 か所で、1 つの金属イオンをはさむように結合します。このように、1 つの配位子が 2 か所以上で結合したものを、キレートといいます。","キレートは、ギリシャ語で、カニのはさみという意味です。"],function(c){var o="",cx=200,cy=166,P=[[-70,0],[70,0],[0,-70],[0,70]];
 o+=cd10(24,48,352,236,c[0]+.2);P.forEach(function(p){o+=kLn(cx,cy,cx+p[0],cy+p[1],c[0]+.4,"#E6ECF2",3);});P.forEach(function(p,i){o+=mBall(cx+p[0],cy+p[1],22,"#6FA8D8",c[0]+.5+i*.2,"NH₃",12);});
 o+=mBall(cx,cy,24,"#E8793B",c[0]+.3,"Cu²⁺",12)+tt(200,272,"単座配位子: 1 か所で結合",c[0]+1.2,15,"hv");
 var x=600,y=166,o2="";o+=cd10(392,48,384,236,c[1]+.2);
 [[-1],[1]].forEach(function(s,k){var d=s[0],nx=x+d*62,t=c[1]+.5+k*.6;
  o+=kLn(x,y,nx,y-52,t,"#F2A44A",3.4)+kLn(x,y,nx,y+52,t,"#F2A44A",3.4)+kLn(nx+d*12,y-46,x+d*106,y-30,t,"#C9D6F2",2.6)+kLn(x+d*112,y-18,x+d*112,y+18,t,"#C9D6F2",2.6)+kLn(x+d*106,y+30,nx+d*12,y+46,t,"#C9D6F2",2.6)+
   mBall(nx,y-52,16,"#4F7FE0",t,"N",12,"#fff")+mBall(nx,y+52,16,"#4F7FE0",t,"N",12,"#fff")+kTx(x+d*112,y-20,"C",t+.1,17,"#E6ECF2")+kTx(x+d*112,y+32,"C",t+.1,17,"#E6ECF2");});
 o+=mBall(x,y,24,"#E8793B",c[1]+.3,"Cu²⁺",12)+tt(600,252,"エチレンジアミン H₂N−CH₂−CH₂−NH₂",c[1]+1.6,13,"nm")+tt(600,274,"2 か所ではさむ = キレート",c[2]+.2,16,"hv");return o;}),
MS("EDTA は 6 か所でつかむ",["キレート滴定に使う EDTA、エチレンジアミン四酢酸は、窒素 2 個と、カルボキシ基の酸素 4 個の、合わせて 6 か所で、金属イオンを包みこみます。このような配位子を、六座配位子といいます。","6 か所で結合するので、正八面体の、とても安定な錯イオンになります。そして、金属イオンの価数に関係なく、EDTA と金属イオンは、物質量の比、1 対 1 で結合します。"],function(c){var o="",t=c[0]+.3;
 o+=cd10(24,48,440,236,c[0]+.2)+tt(244,76,"EDTA(4 価の陰イオン)",c[0]+.3,15,"hv");
 var Rd='<tspan style="fill:#FF7A7A">',Bl='<tspan style="fill:#7FA6FF">',E='</tspan>';
 o+=kTx(146,136,Rd+"⁻O"+E+"OC−CH₂",t+.2,17,"#E6ECF2","end")+kTx(146,236,Rd+"⁻O"+E+"OC−CH₂",t+.2,17,"#E6ECF2","end")+kTx(342,136,"CH₂−CO"+Rd+"O⁻"+E,t+.2,17,"#E6ECF2","start")+kTx(342,236,"CH₂−CO"+Rd+"O⁻"+E,t+.2,17,"#E6ECF2","start");
 o+=kTx(244,192,Bl+"N"+E+"−CH₂−CH₂−"+Bl+"N"+E,t+.4,18,"#E6ECF2")+kLn(130,144,176,174,t+.4,"#C9D6F2",2)+kLn(130,222,176,196,t+.4,"#C9D6F2",2)+kLn(358,144,312,174,t+.4,"#C9D6F2",2)+kLn(358,222,312,196,t+.4,"#C9D6F2",2);
 o+=tt(244,108,"青 = N ・ 赤 = O⁻ (金属イオンをつかむ原子)",c[0]+2,13,"nm");
 o+=tt(244,262,"N 2 個 + O⁻ 4 個 = 6 か所",c[0]+2.4,15,"hv");
 o+=cd10(476,48,300,236,c[1]+.1)+kOct(626,158,68,c[1]+.3,"M")+tt(626,262,"正八面体で包みこむ",c[1]+1.2,15,"hv");
 o+=pill13(150,296,500,"金属イオン : EDTA = 1 : 1 (価数に関係なし)",c[1]+2.4,15,OR13);return o;}),
MS("キレートはなぜ安定か",["単座配位子は、結合が 1 か所はずれると、配位子がそのまま離れていってしまいます。","キレートでは、1 か所がはずれても、残りの結合で金属イオンにつながったままなので、すぐに元に戻れます。そのため、キレートはこわれにくく、とても安定です。"],function(c){var o="",cx=200,cy=160;
 o+=cd10(24,48,352,236,c[0]+.2)+kLn(cx,cy,cx-70,cy,c[0]+.4,"#E6ECF2",3)+kLn(cx,cy,cx,cy-70,c[0]+.4,"#E6ECF2",3)+kLn(cx,cy,cx,cy+70,c[0]+.4,"#E6ECF2",3);
 o+=mBall(cx-70,cy,20,"#6FA8D8",c[0]+.5,"NH₃",11)+mBall(cx,cy-70,20,"#6FA8D8",c[0]+.5,"NH₃",11)+mBall(cx,cy+70,20,"#6FA8D8",c[0]+.5,"NH₃",11)+kLn(cx+26,cy,cx+64,cy,c[0]+.9,"#E6ECF2",2,"4 5")+mBall(cx+110,cy,20,"#6FA8D8",c[0]+.9,"NH₃",11)+ar11(cx+136,cy,cx+166,cy,"#E05A5A",c[0]+1.2,3);
 o+=mBall(cx,cy,24,"#E8793B",c[0]+.3,"M",13)+tt(200,272,"1 か所はずれる → 離れていく",c[0]+1.4,15,"hv");
 o+=cd10(392,48,384,236,c[1]+.2)+kOct(570,162,66,c[1]+.3,"M","#E8793B",[.5,-.2])+G(c[1]+1.4,'<path d="M690 112 Q726 140 694 170" style="fill:none;stroke:#3FA57A;stroke-width:3"/><path d="M694 170 l1 -11 l9 5 z" style="fill:#3FA57A"/>')+tt(722,196,"すぐ戻る",c[1]+1.6,14,"hv");
 o+=tt(584,272,"残りの 5 か所でつながったまま",c[1]+1.8,15,"hv");return o;}),
MS("キレート滴定のしくみ",["キレート滴定は、EDTA を使って、水に含まれるカルシウムイオンや、マグネシウムイオンの量を求める方法です。","試料の水に、pH 10 の緩衝液と、指示薬のエリオクロムブラック T、略して EBT を加えます。EBT は、金属イオンと結びつくと赤色になります。","EDTA の標準溶液を滴下すると、EDTA が金属イオンを EBT から奪います。すべての金属イオンが EDTA と結合すると、EBT が離れて、青色に変わります。ここが終点です。"],function(c){var o="";
 /* ビュレット */
 o+=defs15()+burette15(107,46,118,14,c[0]+.3);
  o+=tt(68,108,"EDTA",c[0]+.4,14,"hv","end")+tt(68,126,"標準溶液",c[0]+.4,12,"nm","end")+G(c[2]+.4,'<circle cx="107" cy="214" r="3.5" style="fill:#BFD8F2"><animate attributeName="cy" values="212;250" dur="1s" repeatCount="indefinite"/></circle>');
 o+=conical15(107,202,78,.45,"wr15",c[1]+.4)+tt(107,304,"試料 + EBT",c[1]+.6,12,"nm");
 /* 色の変化 */
 var S=[["滴定前","#B0306A","赤","金属イオン−EBT",c[1]+1.2],["滴定中","#B0306A","赤","EDTA が金属イオンを奪う",c[2]+.6],["終点","#2F5FD0","青","EBT が離れる",c[2]+2]];
 S.forEach(function(s,k){var x=200+k*196,t=s[4];o+=cd10(x,48,186,236,t)+tt(x+93,74,s[0],t+.1,16,"hv")+conical15(x+93,112,78,.5,s[1]==="#2F5FD0"?"bu15":"wr15",t+.2)+kTx(x+93,232,s[2]+"色",t+.3,20,s[1]==="#2F5FD0"?"#6E9BFF":"#E06A9A")+tt(x+93,262,s[3],t+.4,13,"nm");if(k<2)o+=ar11(x+188,166,x+194,166,"#F2A44A",t+.6,3);});
 o+=tt(494,306,"Ca²⁺ + EDTA⁴⁻ → [Ca(edta)]²⁻ (1 : 1)",c[2]+2.6,15,"hv");return o;}),
MS("計算は 1 : 1 で",["EDTA と金属イオンは 1 対 1 で結合するので、計算はかんたんです。滴下した EDTA の物質量が、そのまま金属イオンの物質量になります。","例えば、水 50.0 mL を、0.0100 mol/L の EDTA で滴定して、終点まで 10.0 mL かかったとします。EDTA は、1.00 かける 10 のマイナス 4 乗 mol なので、カルシウムイオンも同じ物質量です。濃度は、2.00 かける 10 のマイナス 3 乗 mol/L です。","水の硬度は、これを炭酸カルシウムの質量に換算して、1 L あたり 200 mg と表します。"],function(c){var o="",R=[["① EDTA の物質量",["0.0100 mol/L ×",["10.0","1000"],"L = 1.00×10⁻⁴ mol"],c[1]+.4],["② 金属イオンの物質量","1 : 1 なので 1.00×10⁻⁴ mol",c[1]+1.8],["③ 濃度",[["1.00×10⁻⁴ mol","0.0500 L"],"= 2.00×10⁻³ mol/L"],c[1]+3.4],["④ 硬度(CaCO₃ に換算)","2.00×10⁻³ mol × 100 g/mol = 0.200 g → 200 mg/L",c[2]+.4]];
 o+=tt(400,70,"水 50.0 mL を 0.0100 mol/L EDTA で滴定 → 終点 10.0 mL",c[0]+.4,16,"hv");
 R.forEach(function(r,i){var y=88+i*54,t=r[2];o+=cardR(24,y,752,46,t)+tt(44,y+29,r[0],t+.1,15,"hv","start")+(typeof r[1]==="string"?kTx(290,y+30,r[1],t+.3,16,"#F2C14A","start"):EQ(290,y+24,t+.3,15,"rgb(242,193,74)",r[1]));});
 o+=pill13(170,306,460,"EDTA の物質量 = 金属イオンの物質量",c[0]+1.4,15,OR13);return o;}),
MS("身近なキレート",["キレートは、身近なところや、体の中にもあります。血液のヘモグロビンでは、鉄イオンを、ポルフィリンという環状の分子が 4 か所でつかんでいます。植物の葉緑素、クロロフィルでは、マグネシウムイオンをつかんでいます。","EDTA などのキレート剤は、洗剤の中で、カルシウムイオンやマグネシウムイオンをつかまえて、水を軟水のようにはたらかせます。また、鉛中毒の治療で、鉛イオンをつかまえて体の外に出すのにも使われます。"],function(c){var o="",R=[["ヘモグロビン","Fe²⁺ を 4 か所でつかむ(ポルフィリン)","#E05A5A",c[0]+.4],["クロロフィル","Mg²⁺ を 4 か所でつかむ","#3FA57A",c[0]+1.6],["洗剤の軟水化","Ca²⁺・Mg²⁺ をつかまえる","#4F7FE0",c[1]+.3],["鉛中毒の治療","Pb²⁺ をつかまえて体外へ出す","#E8793B",c[1]+1.8]];
 R.forEach(function(r,i){var x=24+(i%2)*380,y=52+Math.floor(i/2)*124,t=r[3];o+=cd10(x,y,372,114,t)+G(t+.1,'<rect x="'+(x+14)+'" y="'+(y+18)+'" width="8" height="78" rx="4" style="fill:'+r[2]+'"/>')+tt(x+40,y+50,r[0],t+.2,20,"hv","start")+tt(x+40,y+84,r[1],t+.4,15,"nm","start");});
 o+=tt(400,306,"1 つの分子が何か所もでつかむ → はずれにくい",c[1]+2.6,15,"hv");return o;})
];
askAdd(M12S,askT({"q": "水 100 mL を、0.010 mol/L の EDTA 標準液で滴定すると 5.0 mL 必要だった。|Ca²⁺ の濃度は? これを CaCO₃ の mg/L で表すと?(CaCO₃ = 100)", "ans": "5.0×10⁻⁴ mol/L・50 mg/L", "ac": "答えは、5.0×10⁻⁴ mol/L、炭酸カルシウム換算で 50 mg/L です。EDTA は金属イオンと 1対1 で結合するので、EDTA の物質量が、カルシウムイオンの物質量です。", "g": ["EDTA : Ca²⁺ = 1 : 1", "水 100 mL"], "s": ["EDTA = 0.010 × 5.0/1000 = 5.0×10⁻⁵ mol", "[Ca²⁺] = 5.0×10⁻⁵ ÷ 0.100 L = 5.0×10⁻⁴ mol/L", "× 100 g/mol = 5.0×10⁻² g/L", "→ 5.0×10⁻⁴ mol/L ・ 50 mg/L"], "think": 12}),M12S.length);
M12S.push(MS("まとめ",["キレートと、キレート滴定のまとめです。","1 つの配位子が 2 か所以上で結合したものがキレートで、とても安定です。EDTA は 6 か所で結合し、金属イオンと 1 対 1 で結合します。","キレート滴定では、指示薬 EBT が、赤から青に変わったところが終点です。EDTA の物質量が、金属イオンの物質量になります。"],function(c){var o="",R=[["キレート","1 つの配位子が 2 か所以上で結合 → 安定",c[1]],["EDTA","N 2 個 + O⁻ 4 個 = 六座配位子 ・ 金属イオンと 1 : 1",c[1]+1.6],["キレート滴定","pH 10 ・ 指示薬 EBT : 赤 → 青 で終点",c[2]],["計算","EDTA の物質量 = 金属イオンの物質量",c[2]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第13回 沈殿反応と系統分離 ========== */
function mDot(x,y,col,t,r){return mBall(x,y,r||9,col,t);}
/* 小さな沈殿の山(時計皿) */
function mPile(x,y,col,t,w){w=w||34;return mDish(x,y+4,w*1.3,null,t)+mPowder(x,y,w,col,t+.1,false);}
var WH="#F6F6F2",BK="#1E1F22",YL="#F0D020",RB="#8E2E1C",RG="#8E3418";
var M13=[
{d:6,caps:[[0,"無機化学の第13回は、沈殿反応と、系統分離です。"]],svg:title1("陰イオンと沈殿 ・ 硫化物 ・ 金属イオンの分離")},
MS("沈殿をつくる陰イオン",["塩化物イオンは、銀イオンや鉛イオンと、白色の沈殿をつくります。硫酸イオンは、バリウム、鉛、カルシウムのイオンと、白色の沈殿をつくります。","炭酸イオンは、カルシウムやバリウムのイオンと、白色の沈殿をつくります。クロム酸イオンは、銀イオンと赤褐色、鉛イオンやバリウムイオンと黄色の沈殿をつくります。"],function(c){var o="",A=[["Cl⁻ と沈殿",[["Ag⁺","AgCl 白",WH],["Pb²⁺","PbCl₂ 白",WH]],c[0]+.3],["SO₄²⁻ と沈殿",[["Ba²⁺","BaSO₄ 白",WH],["Pb²⁺","PbSO₄ 白",WH],["Ca²⁺","CaSO₄ 白",WH]],c[0]+1],["CO₃²⁻ と沈殿",[["Ca²⁺","CaCO₃ 白",WH],["Ba²⁺","BaCO₃ 白",WH]],c[1]],["CrO₄²⁻ と沈殿",[["Ag⁺","Ag₂CrO₄ 赤褐",RB],["Pb²⁺","PbCrO₄ 黄",YL],["Ba²⁺","BaCrO₄ 黄",YL]],c[1]+1]];
 A.forEach(function(a,i){var x=24+(i%2)*388,y=48+Math.floor(i/2)*122;o+=cd10(x,y,376,114,a[2])+tt(x+16,y+30,a[0],a[2]+.2,17,"hv","start");a[1].forEach(function(e,j){var cx=x+70+j*112;o+=mTube(cx-17,y+38,"#E8F1F8",a[2]+.4+j*.2,"",46,.25,e[2],12,{pk:e[1].indexOf("AgCl")>=0?"cur":"pow",ph:10,sus:3})+tt(cx+24,y+66,e[0],a[2]+.4+j*.2,14,"hv","start")+tt(cx,y+104,e[1],a[2]+.5+j*.2,12,"nm");});});
 o+=pill13(150,296,500,"PbCl₂ は 熱水に溶ける ・ BaSO₄ は 酸にも溶けない",c[1]+2,14,OR13);return o;}),
MS("硫化物の沈殿",["硫化水素を通じると、金属イオンは、硫化物になって沈殿します。酸性の溶液では、硫化物イオンの濃度が小さいので、溶けにくい、銅、鉛、銀などの硫化物だけが沈殿します。","中性や塩基性の溶液では、硫化物イオンの濃度が大きいので、亜鉛、鉄、ニッケル、マンガンの硫化物も沈殿します。亜鉛の硫化物だけが、白色です。"],function(c){var o="",P=[[24,"酸性で沈殿","[S²⁻] 小",30,[["CuS","黒",BK],["PbS","黒",BK],["Ag₂S","黒",BK],["CdS","黄",YL]],c[0]],[408,"中性 ・ 塩基性で沈殿","[S²⁻] 大",140,[["ZnS","白",WH],["FeS","黒",BK],["NiS","黒",BK],["MnS","淡桃","#E8B8C4"]],c[1]]];
 P.forEach(function(p){var x=p[0];o+=cd10(x,48,368,236,p[5]+.3)+tt(x+184,78,p[1]+" (H₂S を通じる)",p[5]+.4,15,"hv")+G(p[5]+.6,'<rect x="'+(x+34)+'" y="'+(262-p[3])+'" width="40" height="'+p[3]+'" style="fill:#6FA8D8;fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x+54,278,p[2],p[5]+.6,12,"nm");p[4].forEach(function(e,j){var y=118+j*40;o+=mPile(x+128,y+6,e[2],p[5]+.8+j*.3,30)+tt(x+160,y+6,e[0]+" ↓ "+e[1],p[5]+.8+j*.3,18,"hv","start");});});
 o+=tt(400,310,"Al³⁺ ・ Cr³⁺ は 硫化物でなく 水酸化物が沈殿",c[1]+2,12,"nm");return o;}),
MS("金属イオンの系統分離",["いくつかの金属イオンを含む溶液から、試薬を順に加えて、イオンを 1 種類ずつ、沈殿として分ける操作を、系統分離といいます。","まず、希塩酸で、塩化銀を沈殿させます。次に、酸性にして硫化水素を通じ、硫化銅を沈殿させます。ろ液を煮沸して、硝酸を加え、鉄(Ⅱ)イオンを鉄(Ⅲ)イオンに戻してから、アンモニア水で、水酸化鉄(Ⅲ)を沈殿させます。","次に、塩基性にして硫化水素を通じ、硫化亜鉛を沈殿させます。炭酸アンモニウムで、炭酸カルシウムを沈殿させると、最後に、ナトリウムイオンが残ります。"],function(c){var o="",S=[["① 希塩酸","","AgCl","白色",WH,["Cu²⁺ Fe³⁺","Zn²⁺ Ca²⁺ Na⁺"],c[1]],["② H₂S","酸性で通じる","CuS","黒色",BK,["Fe²⁺ Zn²⁺","Ca²⁺ Na⁺"],c[1]+2.2],["③ NH₃ 水","HNO₃ で煮沸後","Fe(OH)₃","赤褐色",RG,["Zn²⁺ Ca²⁺","Na⁺"],c[1]+5.4],["④ H₂S","塩基性で通じる","ZnS","白色",WH,["Ca²⁺ Na⁺",""],c[2]],["⑤ (NH₄)₂CO₃","","CaCO₃","白色",WH,["Na⁺","→ 炎色反応 黄"],c[2]+2.4]];
 S.forEach(function(s,i){var x=24+i*152;o+=cd10(x,48,144,236,s[6]-1.6+(i?0:0))+tt(x+72,76,s[0],s[6]-1.2,s[0].length>6?13:15,"hv")+tt(x+72,96,s[1],s[6]-1.1,11,"nm")+mTube(x+55,102,"#E8F1F8",s[6]-.6,"",46,.22,s[4],12,{pk:i===2?"gel":i===0?"cur":"pow",ph:12,sus:3})+tt(x+72,162,s[2]+" ↓",s[6]-.5,s[2].length>6?16:18,"hv")+tt(x+72,184,s[3],s[6]-.4,13,"nm")+tt(x+72,214,"ろ液に残る",s[6]-.2,11,"nm")+tt(x+72,238,s[5][0],s[6]-.1,13,"hv")+tt(x+72,260,s[5][1],s[6],13,i===4?"hv":"hv");});
 o+=pill13(110,296,580,"試料: Ag⁺ ・ Cu²⁺ ・ Fe³⁺ ・ Zn²⁺ ・ Ca²⁺ ・ Na⁺",c[0]+1,14,OR13);return o;})
];
askAdd(M13,askT({"q": "Ag⁺・Cu²⁺・Fe³⁺・Ca²⁺ を含む水溶液に、①希塩酸 ②H₂S(酸性) ③煮沸後 HNO₃、|過剰のアンモニア水 ④(NH₄)₂CO₃ の順に加えた。各段階の沈殿は?", "ans": "AgCl・CuS・Fe(OH)₃・CaCO₃", "ac": "答えは、塩化銀、硫化銅2、水酸化鉄3、炭酸カルシウムの順です。③で煮沸するのは硫化水素を追い出すため、硝酸は、硫化水素で還元された鉄2イオンを、鉄3イオンに戻すためです。", "g": ["① Cl⁻ ② S²⁻(酸性) ③ OH⁻ ④ CO₃²⁻", "酸性で 硫化物が沈殿するのは Cu²⁺"], "s": ["① Ag⁺ → AgCl(白)", "② Cu²⁺ → CuS(黒)", "③ Fe³⁺ → Fe(OH)₃(赤褐)", "④ Ca²⁺ → CaCO₃(白)"], "think": 12}),4);
M13.push(MS("まとめ",["第 13 回のまとめです。","塩化物は Ag と Pb、硫酸塩は Ba、Pb、Ca、クロム酸塩は Ag、Pb、Ba が、沈殿します。","硫化水素を通じると、酸性では Cu、Pb、Ag などが、塩基性では、Zn、Fe なども沈殿します。","系統分離では、希塩酸、硫化水素、アンモニア水、の順などに試薬を加えて、イオンを分けます。"],function(c){var o="",R=[["陰イオン","Cl⁻ : Ag⁺ ・ Pb²⁺ / SO₄²⁻ : Ba²⁺ ・ Pb²⁺ ・ Ca²⁺",c[1]],["硫化物","酸性: CuS ・ PbS ・ Ag₂S / 塩基性: ZnS ・ FeS",c[2]],["系統分離","HCl → H₂S (酸性) → NH₃ 水 → H₂S (塩基性) → (NH₄)₂CO₃",c[3]],["Fe の扱い","H₂S で Fe²⁺ に還元 → HNO₃ で Fe³⁺ に戻す",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(170,y+32,r[1],r[2]+.5,14,"hv","start");});return o;}));
/* ========== 無機化学 第14回 金属イオンの確認 ========== */
var M14=[
{d:6,caps:[[0,"無機化学の第14回は、金属イオンの確認です。"]],svg:title1("炎色反応 ・ NaOH と NH₃ 水 ・ 確認反応")},
MS("炎色反応",["金属の化合物を、炎の中に入れると、元素に特有の色が現れます。これを、炎色反応といいます。","リチウムは赤、ナトリウムは黄、カリウムは赤紫、カルシウムは橙赤、ストロンチウムは紅、バリウムは黄緑、銅は青緑です。"],function(c){var o="",E=[["Li","リチウム","赤","#E8283C"],["Na","ナトリウム","黄","#FFC21A"],["K","カリウム","赤紫","#B57BE0"],["Ca","カルシウム","橙赤","#FF6A20"],["Sr","ストロンチウム","紅","#E0203C"],["Ba","バリウム","黄緑","#9ED83A"],["Cu","銅","青緑","#20C8A8"]];
 E.forEach(function(e,i){var x=24+i*108,w=c[1]+i*.4;o+=cd10(x,48,100,200,c[0]+.3+i*.1)+tt(x+50,88,e[0],c[0]+.4+i*.1,26,"hv")+tt(x+50,110,e[1],c[0]+.5+i*.1,e[1].length>5?10:12,"nm")+G(w,mX(mFlameB(x+50,196,w,.95,e[3]))+mX('<path d="M'+(x+18)+' 132 L'+(x+48)+' 182" style="stroke:#D8DEE6;stroke-width:1.6;stroke-linecap:round"/>'))+tt(x+50,222,e[2],w,16,"hv");});
 o+=pill13(150,266,500,"試料を白金線につけて 炎に入れる",c[0]+1.2,15,OR13);return o;}),
MS("NaOH 水溶液と NH₃ 水",["金属イオンの水溶液に、水酸化ナトリウム水溶液やアンモニア水を加えると、水酸化物などが沈殿します。さらに過剰に加えたときの変化は、イオンによって異なります。","水酸化ナトリウム水溶液の過剰で溶けるのは、亜鉛、アルミニウム、鉛です。アンモニア水の過剰で溶けるのは、銀、銅、亜鉛です。"],function(c){var o="",W="#F6F6F2",H=["","NaOH 少量","NaOH 過剰","NH₃ 水 少量","NH₃ 水 過剰"],X=[40,150,300,450,610],R=[["Ag⁺",[["褐","#8A5A3A"],"なし",["褐","#8A5A3A"],"溶"]],["Cu²⁺",[["青白","#7FB4E8"],"なし",["青白","#7FB4E8"],"溶"]],["Zn²⁺",[["白",W],"溶",["白",W],"溶"]],["Al³⁺",[["白",W],"溶",["白",W],"なし"]],["Fe²⁺",[["緑白","#BFE0C4"],"なし",["緑白","#BFE0C4"],"なし"]],["Fe³⁺",[["赤褐",RG],"なし",["赤褐",RG],"なし"]],["Pb²⁺",[["白",W],"溶",["白",W],"なし"]],["Mg²⁺",[["白",W],"なし",["白",W],"なし"]]],i,j;
 for(j=1;j<5;j++)o+=tt(X[j]+(j<3?50:60),66,H[j],c[0]+.2+j*.1,14,"hv");
 R.forEach(function(r,i){var y=76+i*27,t=i<4?c[0]+.5+i*.2:c[1]+(i-4)*.2;o+=cardR(24,y,752,24,t)+tt(44,y+18,r[0],t+.1,15,"hv","start");r[1].forEach(function(v,k){var x=X[k+1];if(typeof v==="string")o+=tt(x+50,y+18,v==="溶"?(k===1?"溶ける":"溶ける"):"変化なし",t+.2,13,v==="溶"?"hv":"nm");else o+=mBall(x+18,y+12,7,v[1],t+.2)+tt(x+34,y+18,v[0]+"色沈殿",t+.2,13,"nm","start");});});return o;}),
MS("確認反応",["特定の試薬で、特徴的な色の変化を示す反応は、イオンの確認に使えます。鉄(Ⅲ)イオンは、チオシアン酸カリウムで血赤色になります。鉄(Ⅱ)イオンは、ヘキサシアニド鉄(Ⅲ)酸カリウムで、濃青色の沈殿になります。","銅(Ⅱ)イオンは、アンモニア水を過剰に加えると、深青色になります。銀イオンは、塩化物イオンで白色の沈殿をつくり、この沈殿は、アンモニア水に溶けます。","アンモニウムイオンは、水酸化ナトリウムを加えて加熱すると、アンモニアが発生します。硫酸イオンは、塩化バリウムで白色の沈殿、炭酸イオンは、酸を加えると、二酸化炭素が発生します。"],function(c){var o="",R=[["Fe³⁺",["KSCN → 血赤色","K₄[Fe(CN)₆] → 濃青色沈殿"],c[0]],["Fe²⁺",["K₃[Fe(CN)₆] → 濃青色沈殿","KSCN では変化なし"],c[0]+1.4],["Cu²⁺",["NH₃ 水過剰 → 深青色","H₂S → CuS 黒色沈殿"],c[1]],["Ag⁺",["Cl⁻ → AgCl 白色沈殿","NH₃ 水に溶ける"],c[1]+1.4],["NH₄⁺",["NaOH + 加熱 → NH₃ 発生","濃塩酸で 白煙"],c[2]],["SO₄²⁻ ・ CO₃²⁻",["SO₄²⁻: BaCl₂ → 白色沈殿","CO₃²⁻: 酸 → CO₂ 発生"],c[2]+1.4]];
 R.forEach(function(r,i){var x=24+(i%3)*254,y=48+Math.floor(i/3)*122;o+=cd10(x,y,244,112,r[2])+tt(x+122,y+30,r[0],r[2]+.2,18,"hv")+tt(x+122,y+64,r[1][0],r[2]+.5,r[1][0].length>16?12:13,"nm")+tt(x+122,y+90,r[1][1],r[2]+.8,r[1][1].length>16?12:13,"nm");});return o;})
];
askAdd(M14,askT({"q": "ある水溶液は ①希塩酸で沈殿しない ②NaOH 水溶液を少量で白色沈殿、過剰で溶ける|③アンモニア水を過剰に加えても白色沈殿が残る。Al³⁺・Zn²⁺・Pb²⁺ のどれか。", "ans": "Al³⁺", "ac": "答えは、アルミニウムイオンです。①で塩化鉛が沈殿しないので鉛ではありません。②の性質は3つとも同じですが、③で亜鉛はアンモニアと錯イオンをつくって溶けるので、残るのはアルミニウムです。", "g": ["Pb²⁺ + Cl⁻ → PbCl₂(白)", "Zn²⁺ は NH₃ と 錯イオンをつくる"], "s": ["① 沈殿しない → Pb²⁺ ではない", "② 過剰の NaOH に溶ける → Al³⁺ か Zn²⁺", "③ 過剰の NH₃ で 溶けない → Zn²⁺ ではない", "→ Al³⁺"], "think": 12}),4);
M14.push(MS("まとめ",["第 14 回のまとめです。","炎色反応は、Li が赤、Na が黄、K が赤紫、Ca が橙赤、Sr が紅、Ba が黄緑、Cu が青緑です。","NaOH とアンモニア水の過剰で、沈殿が溶けるかどうかで、イオンを区別します。","Fe³⁺ は血赤色、Fe²⁺ と Fe³⁺ は、濃青色の沈殿で確認します。"],function(c){var o="",R=[["炎色反応","Li 赤 ・ Na 黄 ・ K 赤紫 ・ Ca 橙赤 ・ Sr 紅 ・ Ba 黄緑 ・ Cu 青緑",c[1]],["過剰で溶ける","NaOH: Zn ・ Al ・ Pb、NH₃ 水: Ag ・ Cu ・ Zn",c[2]],["Fe の確認","Fe³⁺ + KSCN → 血赤色 / 濃青色沈殿 (Fe²⁺ と Fe³⁺)",c[3]],["NH₄⁺","NaOH + 加熱 → NH₃ 発生",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,14,"hv","start");});return o;}));
/* ========== 無機化学 第15回 色と沈殿のまとめ ========== */
var M15=[
{d:6,caps:[[0,"無機化学の第15回は、色と沈殿のまとめです。"]],svg:title1("水溶液の色 ・ 沈殿の色 ・ 気体の色")},
MS("水溶液の色",["水溶液の色は、イオンの種類で決まります。銅(Ⅱ)イオンは青、鉄(Ⅱ)イオンは淡緑、鉄(Ⅲ)イオンは黄褐、ニッケルイオンは緑です。","クロム酸イオンは黄、二クロム酸イオンは赤橙、過マンガン酸イオンは赤紫です。亜鉛、アルミニウム、アルカリ金属などのイオンは、無色です。"],function(c){var o="",E=[["Cu²⁺","青","#2E7FE0"],["Fe²⁺","淡緑","#B8DDB0"],["Fe³⁺","黄褐","#D8A850"],["Ni²⁺","緑","#3FA864"],["CrO₄²⁻","黄","#F0C820"],["Cr₂O₇²⁻","赤橙","#E86A1A"],["MnO₄⁻","赤紫","#7A1E6E"],["Zn²⁺ ・ Al³⁺ など","無色","#DDE6EE"]];
 E.forEach(function(e,i){var x=24+(i%4)*190,y=48+Math.floor(i/4)*122,w=(i<4?c[0]:c[1])+.3+(i%4)*.3;o+=cd10(x,y,182,114,w)+mTb(x+36,y+14,64,e[2],e[0]==="Zn²⁺ ・ Al³⁺ など"?.12:.75,w+.2,false)+tt(x+122,y+58,e[0],w+.3,e[0].length>6?12:18,"hv")+tt(x+122,y+86,e[1],w+.4,16,"nm");});
 o+=pill13(150,296,500,"遷移元素のイオンは 色がついたものが多い",c[1]+1.6,14,OR13);return o;}),
MS("沈殿の色",["沈殿の色は、白、黒、青、赤褐色などに分けると、整理しやすくなります。","白色の沈殿が、最も多く、塩化銀、硫酸バリウム、炭酸カルシウム、水酸化アルミニウム、硫化亜鉛などがあります。黒色の沈殿には、硫化銅、硫化鉛、酸化銅(Ⅱ)があります。","黄色の沈殿は、クロム酸鉛、クロム酸バリウム、ヨウ化銀、硫化カドミウムです。赤褐色は、水酸化鉄(Ⅲ)、クロム酸銀です。"],function(c){var o="",R=[["白","#F6F6F2","AgCl ・ BaSO₄ ・ CaCO₃ ・ Al(OH)₃ ・ Zn(OH)₂ ・ ZnS",c[1]],["黒","#1E1F22","CuS ・ PbS ・ Ag₂S ・ CuO ・ FeS",c[1]+1.2],["黄","#F0D020","PbCrO₄ ・ BaCrO₄ ・ AgI ・ CdS",c[2]],["赤褐","#8E3418","Fe(OH)₃ ・ Ag₂CrO₄",c[2]+1.4],["青白","#A8CCEE","Cu(OH)₂",c[2]+2.2],["緑白","#B8D8B0","Fe(OH)₂",c[2]+2.6]];
 R.forEach(function(r,i){var y=48+i*40;o+=cardR(24,y,752,34,r[3])+mPile(54,y+20,r[1],r[3]+.2,26)+tt(82,y+24,r[0],r[3]+.2,17,"hv","start")+tt(170,y+24,r[2],r[3]+.4,16,"nm","start");});return o;}),
MS("気体の色とにおい",["色のついた気体は、塩素が黄緑色、フッ素が淡黄色、二酸化窒素が赤褐色、臭素の蒸気が赤褐色、ヨウ素の蒸気が紫色、オゾンが淡青色です。","それ以外の気体は、無色です。においがあるのは、塩素、アンモニア、塩化水素、硫化水素、二酸化硫黄、二酸化窒素などです。"],function(c){var o="",E=[["Cl₂","黄緑","#B2D63F","刺激臭"],["F₂","淡黄","#E9E36A","刺激臭"],["NO₂","赤褐","#C0562B","刺激臭"],["Br₂","赤褐","#B5502A","刺激臭"],["I₂","紫","#8E4FB0","―"],["O₃","淡青","#9CCBEA","特異臭"]];
 E.forEach(function(e,i){var x=24+(i%3)*254,y=48+Math.floor(i/3)*122,w=c[0]+.3+i*.3;o+=cd10(x,y,244,114,w)+mJar(x+24,y+34,52,62,e[2],w+.2,"","",3)+tt(x+96,y+52,e[0],w+.3,24,"hv","start")+tt(x+96,y+82,e[1]+"色",w+.4,16,"nm","start");});
 o+=pill13(60,296,680,"においのある気体: Cl₂ ・ NH₃ ・ HCl ・ H₂S ・ SO₂ ・ NO₂ (腐卵臭は H₂S)",c[1]+.4,14,OR13);return o;}),
MS("特徴的な反応で整理",["最後に、特徴的な反応を、まとめて確認しましょう。","アンモニア水を過剰に加えて溶けるのは、銅、亜鉛、銀です。水酸化ナトリウム水溶液を過剰に加えて溶けるのは、亜鉛、アルミニウム、鉛です。","硫酸バリウム、塩化銀、硫化銅などは、酸にも溶けません。炭酸カルシウムは、酸に溶けて、二酸化炭素を発生します。"],function(c){var o="",R=[["NH₃ 水の過剰で溶ける","Cu²⁺ ・ Zn²⁺ ・ Ag⁺",c[1]],["NaOH の過剰で溶ける","Zn²⁺ ・ Al³⁺ ・ Sn²⁺ ・ Pb²⁺",c[1]+1.6],["酸に溶けない沈殿","BaSO₄ ・ AgCl ・ CuS ・ PbS",c[2]],["酸に溶けて CO₂ 発生","CaCO₃ ・ BaCO₃",c[2]+1.6]];
 R.forEach(function(r,i){var y=48+i*60;o+=cardR(24,y,752,50,r[2])+tt(44,y+32,r[0],r[2]+.2,17,"nm","start")+tt(330,y+32,r[1],r[2]+.5,17,"hv","start");});return o;})
];
askAdd(M15,askT({"q": "白色沈殿 X は塩酸に溶けて気体を発生し、白色沈殿 Y は塩酸に溶けない。|X・Y は BaCO₃・BaSO₄ のどちらか。発生した気体は何か。", "ans": "X BaCO₃・Y BaSO₄・CO₂", "ac": "答えは、Xが炭酸バリウム、Yが硫酸バリウム、気体は二酸化炭素です。炭酸塩は、強い酸と反応して二酸化炭素を出して溶けます。硫酸バリウムは酸にも溶けません。", "g": ["弱酸の塩 + 強酸 → 弱酸が遊離", "炭酸 → CO₂ + H₂O"], "s": ["BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂", "→ X は BaCO₃、気体は CO₂", "BaSO₄ は 酸にも溶けない", "→ Y は BaSO₄"], "think": 12}),4);
M15.push(MS("まとめ",["第 15 回のまとめです。","色は、イオン、沈殿、気体の順に、整理します。","遷移元素のイオンには、色がついたものが多く、白色の沈殿が最も多くなります。","酸に溶けない沈殿や、過剰の試薬で溶ける沈殿は、系統立てて覚えましょう。"],function(c){var o="",R=[["水溶液の色","Cu²⁺ 青 ・ Fe²⁺ 淡緑 ・ Fe³⁺ 黄褐 ・ MnO₄⁻ 赤紫",c[1]],["沈殿の色","白が多い ・ 黒 (CuS ・ PbS) ・ 黄 (PbCrO₄) ・ 赤褐 (Fe(OH)₃)",c[2]],["気体の色","Cl₂ 黄緑 ・ NO₂ 赤褐 ・ Br₂ 赤褐 ・ I₂ 紫",c[2]+1.6],["溶解のきまり","酸に不溶: BaSO₄ ・ AgCl ・ CuS / 過剰で溶解: 錯イオン",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,14,"hv","start");});return o;}));
/* ========== 無機化学 第16回 無機工業化学 ========== */
var M16=[
{d:6,caps:[[0,"無機化学の第16回は、無機工業化学です。"]],svg:title1("製鉄 ・ 合金 ・ 食塩電解 ・ 工業的製法のまとめ")},
MS("鉄の製造",["鉄は、溶鉱炉で、鉄鉱石、コークス、石灰石を入れ、下から熱風を送って、つくります。","コークスが燃えて一酸化炭素ができ、この一酸化炭素が、鉄鉱石を還元します。石灰石は、不純物と反応して、スラグになります。"],function(c){var o="";
 o+=G(c[0]+.3,MDEF+mX('<path d="M162 60 H278 L312 150 L286 262 H154 L128 150 Z" style="fill:#5A3A2A;stroke:#000;stroke-opacity:.5"/><path d="M172 70 H268 L298 150 L276 252 H164 L142 150 Z" style="fill:#2A1E1A"/>'));
 var k,L=[["#8E3A20",76],["#1E1E22",92],["#E6E2D8",104],["#8E3A20",116],["#1E1E22",128]];for(k=0;k<L.length;k++)o+=G(c[0]+.4+k*.1,mX('<path d="M'+(172+(L[k][1]-70)*.37)+' '+L[k][1]+' H'+(268-(L[k][1]-70)*.37)+' L'+(268-(L[k][1]+10-70)*.37)+' '+(L[k][1]+10)+' H'+(172+(L[k][1]+10-70)*.37)+' Z" style="fill:'+L[k][0]+'"/>'));
 o+=G(c[0]+1.2,mX('<path d="M150 214 H290 L282 236 H158 Z" style="fill:#D8C890;fill-opacity:.9"/><path d="M158 236 H282 L276 252 H164 Z" style="fill:#FF8A1A"/><path d="M158 236 H282 L276 252 H164 Z" style="fill:url(#mgGs)"/>'))+G(c[0]+.8,mX('<path d="M90 200 H132 M132 200 l-9 -6 M132 200 l-9 6" style="stroke:#FF7A2A;stroke-width:3;fill:none;stroke-linecap:round"/>'));
 for(k=0;k<4;k++)o+=G(c[0]+1+k*.3,'<g class="mv" style="--d:'+(c[0]+1+k*.3)+'s;--dur:2.4s;--mx:0px;--my:-60px"><circle cx="'+(196+k*16)+'" cy="200" r="4" fill="#9DBBFF" fill-opacity=".6"/></g>');
 o+=tt(220,52,"鉄鉱石 ・ コークス ・ 石灰石",c[0]+.5,13,"hv")+tt(220,160,"CO ↑",c[0]+1,16,"hv")+tt(220,190,"約 2000 ℃",c[0]+1.2,13,"nm")+tt(72,190,"熱風",c[0]+.8,14,"hv")+tt(92,230,"スラグ",c[0]+1.4,13,"hv")+tt(92,252,"銑鉄 (融解)",c[0]+1.4,13,"hv");
 o+=cd10(340,48,436,236,c[0]+.5)+tt(358,86,"C + O₂ → CO₂",c[1]+.2,16,"nm","start")+tt(560,86,"コークスの燃焼",c[1]+.2,13,"nm","start")+tt(358,126,"CO₂ + C → 2CO",c[1]+.5,16,"nm","start")+tt(560,126,"CO が生じる",c[1]+.5,13,"nm","start")+tt(358,170,"Fe₂O₃ + 3CO → 2Fe + 3CO₂",c[1]+.9,18,"hv","start")+tt(358,206,"鉄鉱石の還元",c[1]+.9,13,"nm","start")+tt(358,248,"CaCO₃ → CaO + CO₂ → スラグ",c[1]+1.4,15,"nm","start");return o;}),
MS("銑鉄 ・ 鋼 ・ 合金",["溶鉱炉でできた銑鉄は、炭素を約 4 パーセント含み、硬くてもろい鉄です。転炉で酸素を吹き込み、炭素を減らすと、強くて粘り強い鋼になります。","合金は、2 種類以上の金属を混ぜたものです。ステンレス鋼、ジュラルミン、黄銅、青銅、はんだ、ニクロムなどがあります。"],function(c){var o="",B=[["銑鉄","C 約 4 % ・ 硬くてもろい",c[0]+.3],["転炉","O₂ を吹き込み C を除く",c[0]+1],["鋼","C 0.02〜2 % ・ 強くて粘り強い",c[0]+1.7]],A=[["ステンレス鋼","Fe + Cr + Ni"],["ジュラルミン","Al + Cu + Mg"],["黄銅","Cu + Zn"],["青銅","Cu + Sn"],["はんだ","Sn + Pb"],["ニクロム","Ni + Cr"]];
 B.forEach(function(b,i){var x=24+i*262;o+=cd10(x,48,236,84,b[2])+tt(x+146,80,b[0],b[2]+.2,20,"hv")+tt(x+146,108,b[1],b[2]+.4,12,"nm")+(i===1?G(b[2]+.3,mX('<path d="M'+(x+20)+' 66 H'+(x+62)+' L'+(x+56)+' 118 H'+(x+26)+' Z" style="fill:#5A5F66;stroke:#000;stroke-opacity:.4"/><path d="M'+(x+28)+' 100 H'+(x+54)+' L'+(x+52)+' 114 H'+(x+30)+' Z" style="fill:#FF8A1A"/>')):mMetal(x+14,64,50,40,i===0?"#5E6268":"#AEB6BE",b[2]+.3,"blk"));if(i<2)o+=tt(x+249,92,"→",b[2]+.6,24,"hv");});
 A.forEach(function(a,i){var x=24+(i%3)*254,y=148+Math.floor(i/3)*70,w=c[1]+.3+i*.4;o+=cd10(x,y,244,62,w)+mMetal(x+14,y+12,40,38,["#C8D0D8","#BCC2C8","#D4AF37","#A8743A","#9EA4AA","#8E949A"][i],w+.2,"blk")+tt(x+140,y+26,a[0],w+.2,16,"hv")+tt(x+140,y+50,a[1],w+.4,14,"nm");});return o;}),
MS("食塩水の電気分解",["水酸化ナトリウムは、陽イオン交換膜法で、つくります。陽イオン交換膜で、陽極室と陰極室に分けた装置で、塩化ナトリウム水溶液を電気分解します。","陽極では、塩素が発生し、陰極では、水素が発生します。陽イオン交換膜は、ナトリウムイオンだけを通すので、陰極室に、純度の高い水酸化ナトリウムができます。"],function(c){var o="";
 o+=mBeaker(50,96,380,156,"#CFE3F5",c[0]+.3,"",.13,13)+G(c[0]+.4,mX('<rect x="236" y="92" width="8" height="158" style="fill:#E8B060;fill-opacity:.7"/><line x1="240" y1="92" x2="240" y2="250" style="stroke:#E8793B;stroke-width:1.4;stroke-dasharray:4 3"/><rect x="52" y="117" width="184" height="132" style="fill:#B2D63F;fill-opacity:.12"/>'))+mBub(118,226,18,100,c[1]+.2,6,"#B2D63F")+mBub(344,226,18,100,c[1]+.4,6);
 o+=G(c[0]+.8,MDEF+mX('<rect x="120" y="96" width="14" height="140" rx="2" style="fill:#3A3E45"/><rect x="120" y="96" width="14" height="140" rx="2" style="fill:url(#mgMt);stroke:#000;stroke-opacity:.4"/><rect x="346" y="96" width="14" height="140" rx="2" style="fill:#AEB6BE"/><rect x="346" y="96" width="14" height="140" rx="2" style="fill:url(#mgMt);stroke:#000;stroke-opacity:.4"/>'));
 o+=tt(127,84,"陽極 (+)",c[0]+.9,13,"hv")+tt(353,84,"陰極 (−)",c[0]+.9,13,"hv")+tt(127,62,"Cl₂ ↑",c[1]+.4,16,"hv")+tt(353,62,"H₂ ↑",c[1]+.4,16,"hv")+tt(180,200,"NaCl 水溶液",c[0]+1,12,"nm")+tt(300,200,"NaOH 水溶液",c[1]+.8,12,"nm")+tt(240,276,"陽イオン交換膜",c[0]+1.2,13,"hv")+G(c[1]+1,'<rect x="204" y="142" width="72" height="26" style="fill:#0F1B33;fill-opacity:.92"/>')+tt(240,160,"Na⁺ →",c[1]+1,15,"hv");
 o+=cd10(470,48,306,236,c[0]+.5)+tt(623,86,"陽極: 2Cl⁻ → Cl₂ + 2e⁻",c[0]+1,15,"hv")+tt(623,126,"陰極: 2H₂O + 2e⁻",c[1]+.2,15,"hv")+tt(623,150,"→ H₂ + 2OH⁻",c[1]+.4,15,"hv")+tt(623,196,"膜は Na⁺ だけを通す",c[1]+1,15,"nm")+tt(623,230,"→ 純度の高い NaOH",c[1]+1.4,15,"hv");return o;}),
MS("新しい合金",["合金には、もとの金属にはない、すぐれた性質をもつものがあります。","水素吸蔵合金は、金属の結晶の隙間に水素原子を取りこみます。ニッケル水素電池の負極に使われます。","形状記憶合金は、変形しても温めるともとの形にもどります。アモルファス合金は、原子の並びに規則性がなく、強くてさびにくい合金です。","超伝導合金は、低い温度で電気抵抗が 0 になります。リニアモーターカーや MRI の強い電磁石に使われます。"],function(c){var o="",A=[["水素吸蔵合金","結晶の隙間に H 原子をためる","ニッケル水素電池",c[1],"#8FB8D8"],["形状記憶合金","温めると もとの形にもどる","眼鏡フレーム",c[2],"#C9B07A"],["アモルファス合金","原子の並びに規則性がない","強い ・ さびにくい",c[2]+1.5,"#A9B4BE"],["超伝導合金","低温で 電気抵抗 0","リニア ・ MRI",c[3],"#B9A3D6"]];
 A.forEach(function(a,i){var x=24+(i%2)*382,y=56+Math.floor(i/2)*120;o+=cd10(x,y,370,108,a[3])+mMetal(x+16,y+30,54,48,a[4],a[3]+.2,"blk")+tt(x+86,y+36,a[0],a[3]+.2,18,"hv","start")+tt(x+86,y+64,a[1],a[3]+.4,14,"nm","start")+tt(x+86,y+90,"例: "+a[2],a[3]+.6,13,"cl","start");});
 o+=pill13(150,300,500,"合金 = 2 種類以上の金属を融かし合わせたもの",c[0]+.4,14,OR13);return o;}),
MS("セラミックス",["ケイ砂や粘土など、金属以外の無機物質を、高温で焼き固めた材料を、セラミックスといいます。ガラス、陶磁器、セメントがその代表です。","かたくて、さびず、燃えないという長所があります。一方で、衝撃や急な温度変化に弱い短所があります。","陶磁器は、粘土を焼いて、粒子どうしを部分的に融かしてくっつけます。これを焼結といいます。","セメントは水と反応して固まります。砂や小石を加えて固めたものが、コンクリートです。","人工的な原料を使い、精密に焼いてつくるものを、ファインセラミックスといいます。人工骨や、エンジンの部品などに使われます。"],function(c){var o="",i,R=lcg(5);
 var K=[["ガラス","ケイ砂 SiO₂ など",c[0]+.6],["陶磁器","粘土を焼き固める",c[0]+1.2],["セメント","石灰石 ・ 粘土 ・ セッコウ",c[0]+1.8]];
 K.forEach(function(k,j){var x=24+j*254;o+=cd10(x,48,242,64,k[2])+tt(x+121,76,k[0],k[2]+.2,18,"hv")+tt(x+121,100,k[1],k[2]+.4,13,"nm");});
 o+=cd10(24,122,752,46,c[1])+tt(40,151,"長所: かたい ・ さびない ・ 燃えない",c[1]+.2,15,"nm","start")+tt(430,151,"短所: 衝撃 ・ 急な温度変化に弱い",c[1]+.6,15,"nm","start");
 /* 焼結: 粒子が部分的に融けてくっつく */
 var P=[[64,206],[96,200],[128,208],[160,202],[80,236],[112,232],[144,238],[176,230],[64,262],[100,264],[136,260],[168,266]];
 o+=cd10(24,178,250,108,c[2]);
 P.forEach(function(p,k){o+=G(c[2]+.2,'<g style="animation:sinter 1.6s ease-in-out both;animation-delay:calc('+(c[2]+1.4)+'s - var(--t,0s));transform-origin:'+p[0]+'px '+p[1]+'px"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" style="fill:#D9A877;stroke:#8A5A2E;stroke-width:1.4"/></g>');});
 o+=tc12(200,198,"焼結",c[2]+.4,14,OR13,"start")+tc12(200,218,"粒子が",c[2]+.4,12,INK13,"start")+tc12(200,236,"融けて",c[2]+.4,12,INK13,"start")+tc12(200,254,"くっつく",c[2]+.4,12,INK13,"start");
 o+=cd10(286,178,236,108,c[3])+tt(404,210,"セメント + 水 → 固まる",c[3]+.2,14,"nm")+tt(404,240,"+ 砂 ・ 小石",c[3]+.5,14,"nm")+tt(404,270,"→ コンクリート",c[3]+.8,16,"hv");
 o+=cd10(534,178,242,108,c[4])+tt(655,206,"ファインセラミックス",c[4]+.2,15,"hv")+tt(655,234,"Al₂O₃ ・ Si₃N₄ ・ SiC",c[4]+.4,13,"nm")+tt(655,262,"人工骨 ・ エンジン部品",c[4]+.6,13,"cl");
 return o;}),
MS("ガラス",["ガラスは、SiO₂ の結晶のつながりが一部切れて、そこに Na⁺ や Ca²⁺ が入りこんだまま固まったものです。粒子の並びに規則性がない、非晶質です。","そのため、決まった融点がなく、加熱するとだんだんやわらかくなります。その間に、形を整えることができます。","原料を変えると、性質のちがうガラスができます。窓や瓶のソーダ石灰ガラス、レンズの鉛ガラス、理化学器具のホウケイ酸ガラス、光ファイバーの石英ガラスです。"],function(c){var o="",R=lcg(11),L=24,a=L*Math.sqrt(3),i,j,P={},s="",q="",io="";
 function pt(i,j,k){var key=i+","+j+","+k;if(!P[key]){var x=40+i*a+j*a/2,y=62+j*1.5*L+(k?L:0);P[key]=[x+(R()-.5)*14,y+(R()-.5)*14,x,y];}return P[key];}
 var inn=function(p){return p[2]>32&&p[2]<300&&p[3]>52&&p[3]<214;},B=[];
 for(j=0;j<5;j++)for(i=-3;i<8;i++){var A=pt(i,j,0),Bp=pt(i,j,1);B.push([A,Bp],[Bp,pt(i,j+1,0)],[Bp,pt(i-1,j+1,0)]);}
 B.forEach(function(b,k){if(!inn(b[0])||!inn(b[1]))return;if(k%7===3){io+='<circle cx="'+((b[0][0]+b[1][0])/2).toFixed(1)+'" cy="'+((b[0][1]+b[1][1])/2).toFixed(1)+'" r="7" style="fill:'+(k%2?"#F2C14E":"#7CC88E")+';stroke:var(--ink);stroke-width:1"/>';return;}s+='<line x1="'+b[0][0].toFixed(1)+'" y1="'+b[0][1].toFixed(1)+'" x2="'+b[1][0].toFixed(1)+'" y2="'+b[1][1].toFixed(1)+'" style="stroke:#AFC0CB;stroke-width:1.6"/>';q+='<circle cx="'+((b[0][0]+b[1][0])/2).toFixed(1)+'" cy="'+((b[0][1]+b[1][1])/2).toFixed(1)+'" r="3.4" style="fill:#E0574A"/>';});
 for(var k in P){var p=P[k];if(inn(p))q+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="5.4" style="fill:#5B7FD6;stroke:var(--ink);stroke-width:1"/>';}
 o+=G(c[0]+.3,'<rect x="24" y="48" width="290" height="180" rx="12" style="fill:#fff;fill-opacity:.04;stroke:var(--line);stroke-width:1.4"/>'+s+q+io);
 o+=G(c[0]+.6,'<circle cx="40" cy="244" r="5.4" style="fill:#5B7FD6"/><circle cx="86" cy="244" r="3.4" style="fill:#E0574A"/><circle cx="126" cy="244" r="7" style="fill:#F2C14E"/><circle cx="196" cy="244" r="7" style="fill:#7CC88E"/>')+tc12(50,249,"Si",c[0]+.6,12,INK13,"start")+tc12(94,249,"O",c[0]+.6,12,INK13,"start")+tc12(138,249,"Na⁺",c[0]+.6,12,INK13,"start")+tc12(208,249,"Ca²⁺",c[0]+.6,12,INK13,"start");
 o+=pill13(24,262,290,"非晶質 → 決まった融点がない",c[1],13,OR13);
 var T=[["ソーダ石灰ガラス","SiO₂ ・ Na₂CO₃ ・ CaCO₃","窓 ・ 瓶(最も多い)"],["鉛ガラス","SiO₂ ・ K₂CO₃ ・ PbO","光学レンズ"],["ホウケイ酸ガラス","SiO₂ ・ ホウ砂","耐熱容器 ・ 理化学器具"],["石英ガラス","SiO₂","光ファイバー ・ プリズム"]];
 T.forEach(function(r,i){var y=50+i*62,w=c[2]+.3+i*.5;o+=cd10(330,y,446,54,w)+tt(346,y+24,r[0],w+.2,15.5,"hv","start")+tt(346,y+45,"原料: "+r[1],w+.3,12,"cl","start")+tt(762,y+34,r[2],w+.4,13.5,"nm","end");});
 return o;}),
MS("工業的製法のまとめ",["無機化学で出てきた、おもな工業的製法を、表にまとめます。"],function(c){var o="",R=[["NH₃","ハーバー・ボッシュ法","N₂ + 3H₂ → 2NH₃ (Fe₃O₄ 触媒)"],["HNO₃","オストワルト法","NH₃ → NO → NO₂ → HNO₃ (Pt 触媒)"],["H₂SO₄","接触法","SO₂ → SO₃ → H₂SO₄ (V₂O₅ 触媒)"],["Na₂CO₃","アンモニアソーダ法","NaCl + NH₃ + CO₂ + H₂O"],["NaOH","イオン交換膜法","NaCl 水溶液の電気分解"],["Al","溶融塩電解","Al₂O₃ (氷晶石を加える)"],["Cu","電解精錬","粗銅を陽極 ・ 純銅を陰極"],["Fe","溶鉱炉","Fe₂O₃ + CO (コークス)"]];
 R.forEach(function(r,i){var y=46+i*30;o+=cardR(24,y,752,26,c[0]+.3+i*.4)+tt(44,y+20,r[0],c[0]+.4+i*.4,17,"hv","start")+tt(150,y+20,r[1],c[0]+.5+i*.4,15,"nm","start")+tt(400,y+20,r[2],c[0]+.6+i*.4,14,"nm","start");});return o;})
];
askAdd(M16,askT({"q": "接触法で、硫黄 32 kg から、質量パーセント濃度 98 % の硫酸は|最大何 kg できるか。(S = 32、H₂SO₄ = 98)", "ans": "100 kg", "ac": "答えは、100 kg です。硫黄1 mol から硫酸1 mol ができるので、硫黄 1.0 kmol から硫酸 98 kg。これが 98 % の溶液の中に含まれるので、溶液は 98 割る 0.98 で 100 kg です。", "g": ["S → SO₂ → SO₃ → H₂SO₄", "S 1 mol → H₂SO₄ 1 mol"], "s": ["S 32 kg = 1.0 kmol", "H₂SO₄ 1.0 kmol = 98 kg", "98 % 硫酸 = 98 ÷ 0.98", "→ 100 kg"], "think": 12}),8);
M16.push(MS("まとめ",["第 16 回のまとめです。","鉄は、溶鉱炉で、一酸化炭素により、鉄鉱石を還元してつくります。銑鉄から、転炉で炭素を減らすと、鋼になります。","水酸化ナトリウムは、陽イオン交換膜法でつくります。","無機工業の製法は、物質と製法名を、セットで覚えましょう。"],function(c){var o="",R=[["製鉄","溶鉱炉: Fe₂O₃ + 3CO → 2Fe + 3CO₂",c[1]],["銑鉄 → 鋼","転炉で O₂ を吹き込み C を減らす",c[1]+1.6],["NaOH","陽イオン交換膜法: NaCl 水溶液の電気分解",c[2]],["製法名","NH₃ ハーバー・ボッシュ ・ HNO₃ オストワルト ・ H₂SO₄ 接触",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,14,"hv","start");});return o;}));
/* ========== 無機化学 第17回 無機の総合(物質の推定) ========== */
var M17=[
{d:6,caps:[[0,"無機化学の最終回、第17回は、無機の総合、物質の推定です。"]],svg:title1("手がかりから 物質を決める")},
MS("推定の手がかり",["物質の推定では、色、溶解性、気体の発生、炎色反応などを手がかりにして、候補を 1 つずつ、絞り込みます。","1 つの手がかりで決まらなくても、複数の手がかりを組み合わせると、1 つに決まります。"],function(c){var o="",R=[["色","Cu²⁺ 青 ・ Fe³⁺ 黄褐 ・ MnO₄⁻ 赤紫",c[0]+.3],["溶解性","水 ・ 酸 ・ 過剰の NH₃ 水 / NaOH に溶けるか",c[0]+.9],["気体の発生","においと性質 (NH₃ ・ H₂S ・ CO₂ など)",c[0]+1.5],["炎色反応","Na 黄 ・ K 赤紫 ・ Ca 橙赤 ・ Cu 青緑",c[1]]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=48+Math.floor(i/2)*110;o+=cd10(x,y,376,102,r[2])+tt(x+188,y+34,r[0],r[2]+.2,20,"hv")+tt(x+188,y+72,r[1],r[2]+.5,14,"nm");
  if(i===0)o+=mTube(x+300,y+8,"#2E7FE0",r[2]+.3,"",48,.25,null,12)+mTube(x+338,y+8,"#D8A850",r[2]+.4,"",48,.25,null,12);
  if(i===1)o+=mTube(x+330,y+8,"#E8F1F8",r[2]+.3,"",48,.25,"#F6F6F2",12,{ph:10,sus:2});
  if(i===2)o+=mTube(x+330,y+8,"#E8F1F8",r[2]+.3,"",48,.25,null,12,{bub:4});
  if(i===3)o+=G(r[2]+.3,mX(mFlameB(x+340,y+58,r[2]+.3,.75,"#FFC21A")));});
 o+=pill13(150,282,500,"手がかりを組み合わせて 候補を絞る",c[1]+.8,16,OR13);return o;}),
MS("例題 1 水溶液の推定",["Ag⁺、Cu²⁺、Fe³⁺、Zn²⁺ の水溶液が、A から D にあります。まず、色を見ると、A が青色、B が黄褐色です。A は銅(Ⅱ)イオン、B は鉄(Ⅲ)イオンです。","残りの C と D に、希塩酸を加えると、C だけに、白色沈殿ができます。C は銀イオンで、D は亜鉛イオンです。"],function(c){var o="",T=[["A","#2E6FD0",.75,"Cu²⁺",c[0]+.4],["B","#D9A84A",.75,"Fe³⁺",c[0]+.8],["C","#9CCBEA",.15,"Ag⁺",c[1]+.6],["D","#9CCBEA",.15,"Zn²⁺",c[1]+1.4]];
 T.forEach(function(t,i){var cx=64+i*96;o+=mTb(cx,86,70,t[1],t[2],t[4]-.3,false)+tt(cx,70,t[0],t[4]-.3,20,"hv")+tt(cx,226,t[3],t[4]+.4,18,"hv");});
 o+=tt(208,262,"Ag⁺ ・ Cu²⁺ ・ Fe³⁺ ・ Zn²⁺ の水溶液",c[0]+.2,13,"nm");
 o+=cd10(430,48,346,236,c[0]+.3)+tt(448,86,"① 色で判断",c[0]+.4,16,"hv","start")+tt(448,114,"A 青 → Cu²⁺ ・ B 黄褐 → Fe³⁺",c[0]+.9,14,"nm","start")+tt(448,158,"② C ・ D に希塩酸",c[1]+.2,16,"hv","start")+tt(448,186,"C だけ AgCl ↓ 白 → Ag⁺",c[1]+.7,14,"nm","start")+tt(448,230,"③ 残りの D は Zn²⁺",c[1]+1.4,16,"hv","start");return o;}),
MS("例題 2 気体の推定",["ある気体は、無色で刺激臭があり、空気より軽く、水に非常によく溶けて、水溶液は塩基性を示します。濃塩酸を近づけると、白煙を生じます。","これらの手がかりから、気体は、アンモニアと決まります。"],function(c){var o="",R=[["無色 ・ 刺激臭",c[0]+.3],["空気より軽い (上方置換)",c[0]+1],["水によく溶け 水溶液は塩基性",c[0]+1.7],["濃塩酸を近づけると 白煙",c[0]+2.4]];
 R.forEach(function(r,i){var y=50+i*58;o+=cardR(24,y,470,48,r[1])+tt(44,y+31,"✓",r[1]+.2,20,"hv","start")+tt(84,y+31,r[0],r[1]+.3,17,"nm","start");});
 o+=tt(512,160,"→",c[1]+.2,40,"hv")+cd10(560,70,216,150,c[1]+.3)+tt(668,140,"NH₃",c[1]+.5,44,"hv")+tt(668,176,"アンモニア",c[1]+.7,16,"nm")+tt(668,258,"NH₃ + HCl → NH₄Cl (白煙)",c[1]+1,13,"hv");return o;}),
MS("例題 3 白色粉末の推定",["塩化ナトリウム、炭酸ナトリウム、炭酸水素ナトリウム、炭酸カルシウムの、白色粉末があります。まず、水に溶かすと、炭酸カルシウムだけが、溶けません。","水に溶けた 3 種類に、塩酸を加えると、塩化ナトリウムは変化せず、他の 2 種類は、二酸化炭素が発生します。","この 2 種類を加熱すると、炭酸水素ナトリウムだけが、分解して、二酸化炭素を発生します。残りは、炭酸ナトリウムです。"],function(c){var o="",Q=[["① 水に溶かす",[["溶けない → CaCO₃",true],["溶ける → ② へ",false]],c[0]+.3],["② 塩酸を加える",[["気体なし → NaCl",true],["CO₂ 発生 → ③ へ",false]],c[1]],["③ 加熱する",[["CO₂ 発生 → NaHCO₃",true],["変化なし → Na₂CO₃",true]],c[2]]];
 Q.forEach(function(q,i){var x=24+i*262;o+=cd10(x,48,236,70,q[2])+tt(x+118,92,q[0],q[2]+.2,20,"hv");q[1].forEach(function(r,j){var y=138+j*56;o+=cardR(x,y,236,46,q[2]+.5+j*.4)+tt(x+118,y+30,r[0],q[2]+.6+j*.4,16,r[1]?"hv":"nm");});if(i<2)o+=tt(x+249,92,"→",q[2]+.5,22,"hv");});
 o+=pill13(110,262,580,"4 種類を 1 つずつ 分けていく",c[2]+1.4,15,OR13);return o;})
];
askAdd(M17,askT({"q": "金属 X は ①希塩酸に溶けて H₂ を発生 ②NaOH 水溶液にも溶けて H₂ を発生|③X のイオンにアンモニア水を過剰に加えると無色の溶液になる。X は何か。", "ans": "Zn", "ac": "答えは、亜鉛です。酸にも強塩基にも溶ける両性金属は、アルミニウム、亜鉛、スズ、鉛。そのうち、過剰のアンモニア水で、テトラアンミン亜鉛イオンをつくって溶けるのは亜鉛です。", "g": ["酸・強塩基の両方に溶ける → 両性金属", "Al・Zn・Sn・Pb"], "s": ["① ② → 両性金属", "③ 過剰の NH₃ で 錯イオン → 溶ける", "[Zn(NH₃)₄]²⁺(無色)", "→ X は Zn"], "think": 12}),5);
M17.push(MS("無機化学のまとめ",["無機化学の総まとめです。","周期表を土台にして、非金属元素、金属元素の順に、物質の性質と反応を学びました。","気体の発生と捕集、沈殿と錯イオン、金属イオンの分離と確認、そして工業的な製法まで、つながりを意識して、整理しましょう。","物質の推定では、色、溶解性、気体の発生を手がかりに、1 つずつ、絞り込んでいきます。"],function(c){var o="",R=[["非金属","ハロゲン ・ 酸素 ・ 硫黄 ・ 窒素 ・ リン ・ 炭素 ・ ケイ素",c[2]],["金属","アルカリ金属 ・ 2 族 ・ Al ・ 遷移元素 (Fe ・ Cu ・ Ag)",c[2]+1.2],["反応","気体の発生 ・ 沈殿 ・ 錯イオン ・ 系統分離 ・ 確認反応",c[2]+2.4],["推定","色 → 溶解性 → 気体 の手がかりで 1 つずつ絞る",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(150,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第2回 ハロゲン・貴ガス・水素 ========== */
function mBars(x0,sp,w,B,vals,labs,sc,t,cols,fmt,off){var o="",i;for(i=0;i<vals.length;i++){var h=(vals[i]+(off||0))*sc,t0=+(t+i*.3).toFixed(2);o+=G(t0,'<rect x="'+(x0+i*sp)+'" y="'+(B-h)+'" width="'+w+'" height="'+h+'" style="fill:'+cols[i]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x0+i*sp+w/2,B+20,labs[i],t0,15,"hv")+tt(x0+i*sp+w/2,B-h-8,fmt(vals[i]),t0+.3,13,"nm");}return o;}
var M2=[
{d:6,caps:[[0,"無機化学の第2回は、ハロゲン、貴ガス、水素です。"]],svg:title1("ハロゲンの単体と化合物 ・ 貴ガス ・ 水素")},
MS("ハロゲンの単体",["17 族のハロゲンは、価電子が 7 個で、1 価の陰イオンになりやすい元素です。単体は、二原子分子です。","フッ素 F₂ は淡黄色の気体、塩素 Cl₂ は黄緑色の気体、臭素 Br₂ は赤褐色の液体、ヨウ素 I₂ は黒紫色の固体です。","ヨウ素の固体は、加熱すると、液体にならずに気体になります。この性質を、昇華性といいます。"],function(c){var o="",i;
 o+=cd10(24,44,752,48,c[0]+.3)+tt(400,76,"F ・ Cl ・ Br ・ I : 価電子 7 個 → 1 価の陰イオン (X⁻) になりやすい",c[0]+.6,17,"hv");
 o+=mJar(50,116,100,120,"#E9E36A",c[1],"F₂","淡黄色 気体",6)+mJar(210,116,100,120,"#B2D63F",c[1]+.6,"Cl₂","黄緑色 気体",6);
 o+=mVial(395,130,90,106,"#6E1E10",.72,"#C0502A",c[1]+1.2)+mCloud(400,160,80,40,"#B5502A",c[1]+1.4,.22)+tt(440,258,"Br₂",c[1]+1.5,16,"hv")+tt(440,278,"赤褐色 液体",c[1]+1.7,13,"nm");
 o+=mDish(620,226,110,null,c[1]+1.8);[[592,212,22],[618,206,26],[644,212,20],[630,220,16],[604,222,15]].forEach(function(q,i){o+=mCrys(q[0],q[1],q[2],"#2E2340",c[1]+2+i*.1,"rhomb");});
 o+=tt(620,258,"I₂",c[1]+2.2,16,"hv")+tt(620,278,"黒紫色 固体",c[1]+2.4,13,"nm");
 for(i=0;i<6;i++)o+=G(c[2]+i*.3,'<g class="mv" style="--d:'+(c[2]+i*.3)+'s;--dur:2.6s;--mx:'+((i%2?10:-10))+'px;--my:-80px"><ellipse cx="'+(594+i*10)+'" cy="200" rx="9" ry="6" fill="#9A5FD0" fill-opacity=".45"/></g>');
 o+=pill13(560,292,230,"昇華性: 固体 → 気体",c[2]+.6,14,OR13);return o;}),
MS("酸化力と置換反応",["ハロゲンの単体は、相手から電子を奪う、酸化力が強い物質です。その強さは、F₂ > Cl₂ > Br₂ > I₂ の順です。","臭化カリウム水溶液に塩素を通すと、塩素が臭化物イオンを酸化して、臭素が遊離します。水溶液は、赤褐色になります。","2KBr + Cl₂ → 2KCl + Br₂ です。反対に、ヨウ素を臭化カリウム水溶液に加えても、反応は起こりません。"],function(c){var o="",V=[4,3,2,1],L=["F₂","Cl₂","Br₂","I₂"],i;
 o+=tt(80,62,"酸化力",c[0]+.2,16,"hv");
 for(i=0;i<4;i++)o+=G(c[0]+.4+i*.3,'<rect x="'+(50+i*72)+'" y="'+(250-V[i]*38)+'" width="56" height="'+(V[i]*38)+'" style="fill:'+["#E9E36A","#B2D63F","#B5502A","#7A4AA8"][i]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(78+i*72,272,L[i],c[0]+.4+i*.3,16,"hv");
 o+=mAr(60,90,300,90,c[0]+1.6,RD13)+tt(180,80,"強い → 弱い",c[0]+1.8,13,"nm");
 o+=mBeaker(380,110,110,100,"#E8F1F8",c[1],"KBr 水溶液",.3,14)+mGT("M340 92 H430 V196",c[1]+.2)+mBub(422,194,16,62,c[1]+.4,7,"#B2D63F")+tt(360,80,"Cl₂",c[1]+.3,14,"hv")+mAr(500,160,556,160,c[1]+.8)+mBeaker(566,110,110,100,"#C0602A",c[1]+1.2,"赤褐色 (Br₂)",.3,14);
 o+=tt(570,262,"2KBr + Cl₂ → 2KCl + Br₂",c[2]+.2,15,"hv")+pill13(400,282,360,"I₂ + KBr 水溶液 → 変化なし",c[2]+1.6,15,TL13);return o;}),
MS("ハロゲン化水素",["ハロゲンと水素の化合物を、ハロゲン化水素といいます。HF、HCl、HBr、HI があります。","水溶液は、HF だけが弱酸で、HCl、HBr、HI は強酸です。塩酸は、塩化水素の水溶液です。","沸点は、HCl、HBr、HI では、分子量が大きいほど高くなります。HF だけが飛びぬけて高いのは、分子間に水素結合ができるためです。","フッ化水素酸は、ガラスの主成分の二酸化ケイ素を溶かすので、ポリエチレンの容器に入れて保存します。"],function(c){var o="";
 o+=tt(200,62,"沸点 [℃]",c[2]+.2,14,"nm")+G(c[2],'<line x1="52" y1="250" x2="420" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 o+=mBars(70,86,56,250,[19.5,-85,-67,-35],["HF","HCl","HBr","HI"],1.1,c[2]+.4,[RD13,BL13,BL13,BL13],function(v){return v>0?"+"+Math.round(v):"−"+Math.abs(Math.round(v));},100);
 o+=tt(230,150,"← 水素結合で 沸点が高い",c[2]+1.5,14,"hv")+tt(230,292,"縦軸の起点は −100 ℃",c[2]+1.8,12,"nm");
 o+=cd10(440,50,336,104,c[1])+tt(608,80,"水溶液の強さ",c[1]+.2,16,"hv")+pill13(460,96,140,"HF 弱酸",c[1]+.6,15,RD13)+pill13(612,96,150,"HCl HBr HI 強酸",c[1]+1,13,TL13)+tt(608,140,"",0,1);
 o+=cd10(440,166,336,104,c[3])+tt(608,196,"HF + SiO₂ → ガラスを溶かす",c[3]+.2,15,"hv")+tt(608,230,"ポリエチレン容器で 保存",c[3]+.6,15,"nm");
 return o;}),
MS("ハロゲン化銀",["ハロゲン化物イオンに、硝酸銀水溶液を加えると、フッ化銀 AgF 以外は、沈殿ができます。","塩化銀 AgCl は白色、臭化銀 AgBr は淡黄色、ヨウ化銀 AgI は黄色の沈殿です。AgF は、水に溶けます。","アンモニア水に対しては、AgCl は溶けますが、AgBr は少ししか溶けず、AgI は溶けません。","これらは光で分解して銀を生じる感光性があり、臭化銀は、写真のフィルムに使われます。"],function(c){var o="",E=[["AgF","#E8F1F8",null,"溶ける"],["AgCl","#E8F1F8","#F4F4F4","溶ける"],["AgBr","#E8F1F8","#EFE59A","少し溶ける"],["AgI","#E8F1F8","#E8D23A","溶けない"]];
 E.forEach(function(e,i){var x=90+i*150;o+=mTube(x,66,e[1],c[0]+i*.3,"",110,.35,null);
  if(e[2])o+=mTube(x,66,e[1],c[1]+i*.2,"",110,.35,e[2],14,{pk:i<3?"cur":"pow",ph:20});o+=tt(x+17,206,e[0],c[1]+i*.2,17,"hv");
  o+=G(c[2]+i*.3,'<rect x="'+(x-32)+'" y="224" width="98" height="28" rx="14" style="fill:'+(i<2?TL13:i===2?OR13:RD13)+';fill-opacity:.18"/>')+tt(x+17,244,i===0?"水に溶ける":e[3],c[2]+i*.3,14,"hv");});
 o+=tt(400,276,"NH₃ 水 に対する 溶けやすさ",c[2]+1.4,14,"nm")+pill13(250,286,300,"感光性: 光で分解 → 銀 (写真フィルム)",c[3],14,OR13);return o;}),
MS("塩素の性質",["塩素は、水に少し溶けて、一部が水と反応します。Cl₂ + H₂O ⇌ HCl + HClO です。","生じる次亜塩素酸 HClO は、強い酸化力をもち、殺菌や漂白に使われます。水道水の消毒や、漂白剤に利用されます。"],function(c){var o="";
 o+=mBeaker(40,90,120,130,"#B2D63F",c[0],"塩素水",.3,16);
 o+=mAr(176,155,240,155,c[0]+1)+cd10(250,70,300,64,c[0]+1.4)+tt(400,110,"Cl₂ + H₂O ⇌ HCl + HClO",c[0]+1.6,20,"hv")+tt(400,128,"",0,1);
 o+=mCard(250,152,300,60,c[1],"HClO (次亜塩素酸)","強い酸化力",RD13);
 o+=pill13(580,86,180,"殺菌 (水道水の消毒)",c[1]+1,14,TL13)+pill13(580,126,180,"漂白 (漂白剤)",c[1]+1.6,14,OR13);
 o+=G(c[1]+2,mX('<path d="M590 186 Q605 180 620 186 T650 186 V226 Q635 232 620 226 T590 226 Z" style="fill:#D2384A;stroke:#000;stroke-opacity:.3"/>'))+mAr(660,206,690,206,c[1]+2.4)+G(c[1]+2.8,mX('<path d="M700 186 Q715 180 730 186 T760 186 V226 Q745 232 730 226 T700 226 Z" style="fill:#F4F0E6;stroke:#000;stroke-opacity:.3"/>'))+tt(675,254,"色が消える (漂白)",c[1]+3,13,"nm");return o;}),
MS("貴ガス",["18 族の貴ガスは、ヘリウム He、ネオン Ne、アルゴン Ar、クリプトン Kr、キセノン Xe などです。","最外殻電子の配置が安定で、ほとんど化合物をつくらず、1 個の原子で、分子としてふるまいます。価電子の数は 0 です。","沸点は非常に低く、He は −269 ℃ です。空気中には、アルゴンが約 0.93 % ふくまれます。","ヘリウムは気球、ネオンはネオンサイン、アルゴンは電球や溶接の保護ガスに使われます。"],function(c){var o="",i;
 o+=G(c[0]+.3,'<rect x="30" y="56" width="320" height="200" rx="8" class="card"/>');
 [["He","#FFB8C8"],["Ne","#FF5A2A"],["Ar","#B48CFF"],["Kr","#E0DAFF"],["Xe","#8FB0FF"]].forEach(function(e,i){var y=84+i*36;o+=tt(66,y+5,e[0],c[0]+.5+i*.2,16,"hv")+mDisc(96,y,220,e[1],c[0]+.5+i*.2);});
 o+=tt(190,262,"放電管で光らせた貴ガス",c[3],13,"nm");
 o+=tt(190,286,"1 原子で 安定 (単原子分子)",c[1],15,"hv");
 o+=tt(580,62,"沸点 [℃]",c[2]+.2,14,"nm")+G(c[2],'<line x1="396" y1="250" x2="776" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 o+=mBars(414,70,46,250,[-269,-246,-186,-153,-108],["He","Ne","Ar","Kr","Xe"],.55,c[2]+.4,["#C8A0E0","#E88B64","#7F95E8","#6CC0AC","#D4C060"],function(v){return "−"+Math.abs(v);},280);
 o+=pill13(396,284,380,"He 気球 ・ Ne ネオンサイン ・ Ar 電球 溶接",c[3],13,OR13);return o;}),
MS("水素",["水素 H₂ は、すべての気体の中で最も軽い、無色無臭の気体です。","亜鉛などに希硫酸を加えると、水素が発生します。Zn + H₂SO₄ → ZnSO₄ + H₂ です。","水素は、燃えて水になります。2H₂ + O₂ → 2H₂O です。空気と混ざった水素に点火すると、爆発的に燃えます。"],function(c){var o="",i;
 o+=mTube(80,70,"#E8F1F8",c[1]-.5,"希硫酸",160,.3,null,14,{bub:9})+mMetal(84,198,26,22,"#A9B3BE",c[1]-.2,"shot")+tt(98,270,"+ Zn",c[1],14,"nm");
 o+=tt(98,56,"H₂",c[0]+.4,20,"hv");
 o+=cd10(180,64,596,70,c[1]+.5)+tt(478,106,"Zn + H₂SO₄ → ZnSO₄ + H₂↑",c[1]+.8,22,"hv");
 o+=cd10(180,152,596,70,c[2])+tt(478,194,"2H₂ + O₂ → 2H₂O (燃焼)",c[2]+.3,22,"hv");
 o+=pill13(300,242,360,"最も軽い 気体 (密度 最小)",c[0]+1,16,TL13);return o;})
];
askAdd(M2,askT({"q": "①KBr 水溶液 + Cl₂ → 赤褐色 ②KI 水溶液 + Br₂ → 褐色|③KCl 水溶液 + I₂ → 変化なし。Cl₂・Br₂・I₂ を酸化力の強い順に並べよ。", "ans": "Cl₂ > Br₂ > I₂", "ac": "答えは、塩素、臭素、ヨウ素の順です。①では塩素が臭化物イオンを酸化して臭素ができ、②では臭素がヨウ化物イオンを酸化してヨウ素ができます。③でヨウ素は塩化物イオンを酸化できません。", "g": ["色:Br₂ 赤褐色 ・ I₂ 褐色", "③ は反応しない"], "s": ["① Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ → Cl₂ > Br₂", "② Br₂ + 2I⁻ → 2Br⁻ + I₂ → Br₂ > I₂", "③ I₂ は Cl⁻ を酸化できない", "→ Cl₂ > Br₂ > I₂"], "think": 12}),8);
M2.push(MS("まとめ",["第 2 回のまとめです。","ハロゲンは、F₂ から I₂ の順に、酸化力が弱くなります。酸化力の強いハロゲンが、弱いハロゲンのイオンを酸化します。","HF だけが弱酸で、沸点が高く、AgF 以外のハロゲン化銀は沈殿します。","貴ガスは、ほとんど化合物をつくらない単原子分子です。水素は、最も軽い気体です。"],function(c){var o="",R=[["酸化力","F₂ > Cl₂ > Br₂ > I₂",c[1]],["ハロゲン化水素","HF のみ 弱酸 ・ 沸点が高い (水素結合)",c[2]],["ハロゲン化銀","AgCl 白 ・ AgBr 淡黄 ・ AgI 黄 ・ AgF 可溶",c[2]+1.4],["貴ガス・水素","単原子分子 ・ 水素は最も軽い",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第3回 酸素・硫黄 ========== */
function mAt(x,y,r,col,t,lab){return dotc(x,y,r,col,t)+(lab?G(t,'<text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="font-size:'+Math.round(r*.9)+'px;font-weight:700;fill:#222">'+lab+'</text>'):"");}
function mBond(x1,y1,x2,y2,t){return G(t,'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:var(--ink);stroke-width:3"/>');}
function mS8(x,y,t,R,r){var o="",i,P=[];for(i=0;i<8;i++){var a=i*Math.PI/4;P.push([x+R*Math.cos(a),y+R*Math.sin(a)]);}
 for(i=0;i<8;i++)o+=mBond(P[i][0],P[i][1],P[(i+1)%8][0],P[(i+1)%8][1],t);for(i=0;i<8;i++)o+=mAt(P[i][0],P[i][1],r,"#E8C830",t);return o;}
var M3=[
{d:6,caps:[[0,"無機化学の第3回は、酸素と硫黄です。"]],svg:title1("酸素とオゾン ・ 硫黄の同素体 ・ 硫黄の化合物 ・ 硫酸")},
MS("酸素とオゾン",["16 族の酸素には、酸素 O₂ とオゾン O₃ という、2 種類の同素体があります。","酸素に、紫外線を当てたり、無声放電を行ったりすると、オゾンが生じます。3O₂ → 2O₃ です。","オゾンは、淡青色で特異臭のある気体で、強い酸化力があります。","湿らせたヨウ化カリウムデンプン紙を、青色に変えるので、オゾンの検出に使われます。"],function(c){var o="";
 o+=cd10(24,46,240,150,c[0]+.3)+mBond(116,110,152,110,c[0]+.6)+mAt(116,110,17,"#E86A5A",c[0]+.6,"O")+mAt(152,110,17,"#E86A5A",c[0]+.6,"O")+tt(144,170,"酸素 O₂ (無色 無臭)",c[0]+.8,15,"hv");
 o+=mAr(280,120,386,120,c[1])+tt(333,106,"紫外線 ・ 放電",c[1]+.2,13,"nm")+tt(333,146,"3O₂ → 2O₃",c[1]+.4,15,"hv");
 o+=cd10(400,46,376,150,c[1]+.8)+mBond(540,128,570,98,c[1]+1)+mBond(570,98,600,128,c[1]+1)+mAt(540,128,17,"#E86A5A",c[1]+1,"O")+mAt(570,98,17,"#E86A5A",c[1]+1,"O")+mAt(600,128,17,"#E86A5A",c[1]+1,"O")+tt(588,170,"オゾン O₃ (淡青色 特異臭)",c[1]+1.2,15,"hv");
 o+=mCard(24,214,752,70,c[3]-1,"O₃ + 2KI + H₂O → I₂ + O₂ + 2KOH","ヨウ素が遊離して、ヨウ化カリウムデンプン紙が 青くなる",OR13);
 o+=tt(588,190,"強い酸化力",c[2],14,"hv");
 o+=G(c[3]-.4,mX('<rect x="640" y="228" width="56" height="40" rx="2" style="fill:#F4F0E6;stroke:#000;stroke-opacity:.3"/>'))+G(c[3]+.4,mX('<rect x="640" y="228" width="56" height="40" rx="2" style="fill:#3B3FA8;fill-opacity:.92"/>'))+tt(735,254,"青紫色",c[3]+.6,13,"hv");return o;}),
MS("硫黄の同素体",["硫黄の単体には、斜方硫黄、単斜硫黄、ゴム状硫黄という、同素体があります。","斜方硫黄と単斜硫黄は、S₈ という、8 個の原子が環になった分子でできています。常温では、斜方硫黄が安定です。","約 96 ℃ 以上で、斜方硫黄は単斜硫黄に変わり、約 119 ℃ で融解します。","融解した硫黄を、さらに加熱してから、冷水に注ぐと、鎖状に長くつながった、ゴム状硫黄になります。"],function(c){var o="",i;
 o+=cd10(24,44,244,200,c[0]+.3)+cd10(278,44,244,200,c[0]+.8)+cd10(532,44,244,200,c[0]+1.3);
 o+=tt(146,72,"斜方硫黄",c[0]+.5,18,"hv")+tt(400,72,"単斜硫黄",c[0]+1,18,"hv")+tt(654,72,"ゴム状硫黄",c[0]+1.5,18,"hv");
 o+=mS8(146,130,c[1],34,9)+mS8(400,130,c[1]+.3,34,9)+tt(146,190,"八面体状 黄色",c[1]+.5,14,"nm")+tt(400,190,"針状 淡黄色",c[1]+.7,14,"nm");
 o+=mCrys(134,220,28,"#E8C424",c[1]+.6,"rhomb")+mCrys(164,226,20,"#E8C424",c[1]+.7,"rhomb");
 o+=mCrys(400,236,30,"#F0DC70",c[1]+.8,"needle");
 o+=G(c[3],mX('<path d="M572 110 C600 80 620 140 650 108 S700 84 730 120" style="fill:none;stroke:#8A4E16;stroke-width:13;stroke-linecap:round;stroke-opacity:.92"/><path d="M572 110 C600 80 620 140 650 108 S700 84 730 120" style="fill:none;stroke:#E0A050;stroke-width:4;stroke-linecap:round;stroke-opacity:.6"/><path d="M582 146 C610 128 640 168 676 140 S716 128 726 150" style="fill:none;stroke:#8A4E16;stroke-width:11;stroke-linecap:round;stroke-opacity:.92"/><path d="M582 146 C610 128 640 168 676 140 S716 128 726 150" style="fill:none;stroke:#E0A050;stroke-width:3.4;stroke-linecap:round;stroke-opacity:.6"/>'));
 o+=tt(654,170,"鎖状 ・ 黄褐色 ・ 弾性",c[3]+1,14,"nm");
 o+=pill13(50,258,700,"斜方 ⇄ (96 ℃) ⇄ 単斜 → (119 ℃ 融解) → 加熱して 冷水へ → ゴム状",c[2],15,OR13);return o;}),
MS("二酸化硫黄",["二酸化硫黄 SO₂ は、無色で刺激臭のある有毒な気体です。水に溶けると、弱い酸性を示します。","銅に熱した濃硫酸を加えたり、亜硫酸ナトリウムに希硫酸を加えたりしてつくります。","二酸化硫黄は、ふつう還元剤としてはたらきます。過マンガン酸カリウム水溶液に通すと、赤紫色が消えます。","また、還元作用で色素を無色にするので、漂白に使われます。"],function(c){var o="";
 o+=cd10(24,44,752,50,c[0]+.3)+tt(400,76,"無色 ・ 刺激臭 ・ 有毒 ・ 水に溶けやすい (弱い酸性)",c[0]+.6,17,"hv");
 o+=cd10(24,108,372,70,c[1])+tt(210,136,"Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O",c[1]+.3,15,"hv")+tt(210,162,"(加熱)",c[1]+.5,13,"nm");
 o+=cd10(404,108,372,70,c[1]+1)+tt(590,136,"Na₂SO₃ + H₂SO₄ → Na₂SO₄ + SO₂ + H₂O",c[1]+1.3,14,"hv")+tt(590,162,"(弱酸の塩に 強酸を加える)",c[1]+1.5,13,"nm");
 o+=mTube(130,196,"#7A1E6E",c[2],"KMnO₄ 水溶液",80,.3)+mAr(186,236,256,236,c[2]+.8)+tt(221,222,"+ SO₂",c[2]+.8,13,"nm")+mGT("M262 180 H307 V262",c[2]+1.2)+mTube(290,196,"#F2EAF0",c[2]+1.4,"赤紫色が消える",80,.3,null,14,{bub:5});
 o+=pill13(500,236,260,"還元作用 → 漂白",c[3],16,TL13);return o;}),
MS("硫化水素",["硫化水素 H₂S は、無色で腐卵臭のある有毒な気体です。水に溶けると、弱い酸性を示します。","硫化鉄(Ⅱ)に希硫酸を加えると、発生します。FeS + H₂SO₄ → FeSO₄ + H₂S です。","硫化水素は、金属イオンと結びついて、硫化物の沈殿をつくります。CuS と PbS は黒色、CdS は黄色です。","ZnS は、中性か塩基性の水溶液で、白色の沈殿になります。"],function(c){var o="";
 o+=cd10(24,44,752,48,c[0]+.3)+tt(400,76,"無色 ・ 腐卵臭 ・ 有毒 ・ 還元性",c[0]+.6,17,"hv");
 o+=cd10(24,104,752,46,c[1])+tt(400,134,"FeS + H₂SO₄ → FeSO₄ + H₂S↑",c[1]+.3,19,"hv");
 var E=[["Cu²⁺","#9CC6EA","#151515","CuS 黒",c[2]],["Pb²⁺","#E8F1F8","#151515","PbS 黒",c[2]+.8],["Cd²⁺","#E8F1F8","#F0C818","CdS 黄",c[2]+1.6],["Zn²⁺","#E8F1F8","#F4F4F4","ZnS 白",c[3]]];
 E.forEach(function(e,i){var x=150+i*140;o+=mTube(x,164,e[1],e[4],e[0],74,.3,e[2],14,{ph:14,sus:4})+tt(x+17,284,e[3],e[4]+.4,15,"hv");});return o;}),
MS("硫化水素と二酸化硫黄",["硫化水素と二酸化硫黄を混ぜると、硫黄が生じます。2H₂S + SO₂ → 3S + 2H₂O です。","硫化水素の硫黄原子は、酸化数が −2 から 0 に増えて、酸化されています。つまり、還元剤です。","二酸化硫黄の硫黄原子は、酸化数が +4 から 0 に減って、還元されています。この反応では、酸化剤としてはたらきます。"],function(c){var o="",i;
 o+=cd10(24,44,752,54,c[0]+.3)+tt(400,80,"2H₂S + SO₂ → 3S↓ + 2H₂O",c[0]+.6,24,"hv");
 o+=mJar(70,116,110,110,"#E8E0B0",c[0]+1,"H₂S","酸化数 −2",5)+tt(215,176,"+",c[0]+1,26,"hv")+mJar(250,116,110,110,"#DDE6EE",c[0]+1.4,"SO₂","酸化数 +4",5);
 o+=mAr(380,170,450,170,c[0]+2);
 o+=mJar(470,116,110,110,"#F4EDC8",c[0]+2.4,"","",-1)+G(c[0]+2.6,mX(mPptL(476,224,98,12,"#E8C424",c[0]+2.6,"pow",5)));
 o+=tt(525,248,"S (黄色の固体)",c[0]+2.8,15,"hv")+tt(525,268,"酸化数 0",c[0]+3,14,"nm");
 o+=pill13(610,130,160,"H₂S: 還元剤",c[1],15,TL13)+pill13(610,176,160,"SO₂: 酸化剤",c[2],15,RD13);return o;}),
MS("硫酸の工業的製法",["硫酸は、接触法という方法で、つくられます。まず、硫黄を燃やして、二酸化硫黄にします。","次に、酸化バナジウム(Ⅴ)V₂O₅ を触媒として、二酸化硫黄を酸化して、三酸化硫黄にします。","三酸化硫黄は、濃硫酸に吸収させて発煙硫酸とし、これを希硫酸でうすめて、濃硫酸にします。"],function(c){var o="";
 var B=[["S","硫黄"],["SO₂","二酸化硫黄"],["SO₃","三酸化硫黄"],["H₂SO₄","濃硫酸"]],T=[c[0],c[0]+.8,c[1],c[2]];
 B.forEach(function(b,i){var x=36+i*190,t=T[i];o+=cd10(x,52,130,112,t);
  if(i===0)o+=mPowder(x+65,134,70,"#E8C424",t+.2);
  if(i===1)o+=mJar(x+36,68,58,64,"#E8EEF2",t+.2,"","",3);
  if(i===2)o+=mDish(x+65,134,78,null,t+.2)+mCrys(x+65,132,28,"#F4F4F4",t+.3,"needle");
  if(i===3)o+=mBottle(x+42,72,"#EEE8D8",t+.2);
  o+=tt(x+65,186,b[0],t+.3,20,"hv")+tt(x+65,206,b[1],t+.4,13,"nm");
  if(i<3)o+=mAr(x+136,108,x+184,108,T[i+1]-.2);});
 o+=tt(196,232,"S + O₂ → SO₂",c[0]+.8,14,"nm")+tt(386,232,"2SO₂ + O₂ → 2SO₃ (V₂O₅)",c[1]+.4,14,"hv")+tt(586,232,"SO₃ + H₂O → H₂SO₄",c[2]+.4,14,"nm");
 o+=pill13(150,254,500,"SO₃ は 濃硫酸に吸収 (発煙硫酸) → 希硫酸でうすめる",c[2]+1.2,15,OR13);return o;}),
MS("濃硫酸の性質",["濃硫酸には、吸湿性があり、気体の乾燥に使われます。また、有機物から水素と酸素を水の形で奪う、脱水作用があります。","揮発しにくい性質があり、塩化ナトリウムに加熱すると、揮発性の塩化水素を発生します。","熱した濃硫酸は、酸化力が強く、銅を溶かします。濃硫酸をうすめるときは、水に濃硫酸を少しずつ加えます。"],function(c){var o="";
 o+=mCard(24,46,372,102,c[0],"吸湿性 ・ 脱水作用","砂糖 (C₁₂H₂₂O₁₁) が 水を奪われて 黒い炭に",MC.tm);
 o+=mBeaker(262,74,38,46,"#F4F0E6",c[0]+1,"",.45)+mAr(306,98,330,98,c[0]+1.4)+mBeaker(338,74,38,46,null,c[0]+1.8,"",1)+G(c[0]+2,mX('<path d="M342 118 V62 Q347 52 352 60 Q357 48 362 58 Q368 50 372 62 V118 Z" style="fill:#151515;stroke:#555;stroke-width:1"/>'));
 o+=mCard(404,46,372,102,c[1],"不揮発性","NaCl + H₂SO₄ → NaHSO₄ + HCl↑",MC.nm)+mTube(726,56,"#EEE8D8",c[1]+.4,"",80,.35,"#F4F4F4",12,{bub:5,ph:12,sus:0});
 o+=mCard(24,160,372,102,c[2],"酸化作用 (熱濃硫酸)","Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O",MC.H)+mTube(340,166,"#8FB8E0",c[2]+.4,"",80,.35,"#C87533",12,{pk:"cur",ph:10,sus:0,bub:4});
 o+=mCard(404,160,372,102,c[2]+2,"希釈の注意","水に 濃硫酸を 少しずつ 加える",MC.alk)+mBeaker(700,206,52,48,"#CFE3F5",c[2]+2.4,"",.4)+G(c[2]+2.6,mX('<path d="M726 168 L730 236" style="stroke:#CFE3F5;stroke-width:3.4;stroke-linecap:round;stroke-opacity:.85"/><path d="M745 178 Q735 186 729 196" style="fill:none;stroke:#EEE8D8;stroke-width:2.4"/>'));return o;})
];
askAdd(M3,askT({"q": "SO₂ を ①硫化水素水 ②ヨウ素溶液(褐色) にそれぞれ通じた。|SO₂ は、それぞれ酸化剤・還元剤のどちらとして働くか。", "ans": "①酸化剤 ②還元剤", "ac": "答えは、①では酸化剤、②では還元剤です。硫化水素とは、硫化水素を酸化して硫黄を生じます。ヨウ素とは、ヨウ素を還元してヨウ化物イオンにし、褐色が消えます。", "g": ["SO₂ の S の酸化数は +4", "H₂S の S は −2 ・ I₂ は 0"], "s": ["① SO₂ + 2H₂S → 3S + 2H₂O(白濁)", "S:+4 → 0 → SO₂ は 還元された → 酸化剤", "② SO₂ + I₂ + 2H₂O → H₂SO₄ + 2HI(褐色が消える)", "→ ①酸化剤 ②還元剤"], "think": 12}),8);
M3.push(MS("まとめ",["第 3 回のまとめです。","酸素の同素体はオゾンで、硫黄には、斜方硫黄、単斜硫黄、ゴム状硫黄があります。","二酸化硫黄は還元剤、硫化水素も還元剤で、両者が反応すると、硫黄が生じます。","硫酸は接触法でつくります。濃硫酸は、吸湿性、脱水作用、不揮発性、酸化作用をもちます。"],function(c){var o="",R=[["同素体","酸素 ↔ オゾン ・ 斜方 ・ 単斜 ・ ゴム状硫黄",c[1]],["SO₂ と H₂S","どちらも 還元剤 ・ 混ぜると S が生じる",c[2]],["硫酸の製法","接触法: S → SO₂ → SO₃ → H₂SO₄ (V₂O₅)",c[3]],["濃硫酸","吸湿 ・ 脱水 ・ 不揮発性 ・ 酸化作用",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第4回 窒素・リン ========== */
var NC="#5B7CE8",HC4="#F2F2F2";
var M4=[
{d:6,caps:[[0,"無機化学の第4回は、窒素とリンです。"]],svg:title1("窒素とアンモニア ・ 窒素酸化物と硝酸 ・ リンとその化合物")},
MS("窒素とアンモニアの合成",["窒素 N₂ は、空気の体積の約 78 % を占める、無色無臭の気体です。三重結合をもち、とても安定で、反応しにくい物質です。","その窒素と水素から、アンモニアをつくる方法を、ハーバー・ボッシュ法といいます。","四酸化三鉄 Fe₃O₄ を主成分とする触媒を使い、高温、高圧で反応させます。N₂ + 3H₂ ⇌ 2NH₃ です。"],function(c){var o="";
 o+=cd10(24,44,300,170,c[0]+.3)+tt(174,70,"空気の体積",c[0]+.4,14,"nm");
 o+=G(c[0]+.6,'<rect x="44" y="90" width="'+(260*.78)+'" height="30" style="fill:'+NC+';fill-opacity:.9;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(44+260*.78)+'" y="90" width="'+(260*.21)+'" height="30" style="fill:#E86A5A;fill-opacity:.9;stroke:var(--ink);stroke-width:1.2"/>')+tt(150,111,"N₂ 約 78 %",c[0]+.8,14,"hv")+tt(262,150,"O₂ 約 21 %",c[0]+1,13,"hv");
 o+=mBond(120,190,152,190,c[0]+1.4)+mBond(120,185,152,185,c[0]+1.4)+mBond(120,195,152,195,c[0]+1.4)+mAt(120,190,14,NC,c[0]+1.4,"N")+mAt(152,190,14,NC,c[0]+1.4,"N")+tt(236,196,"三重結合",c[0]+1.6,14,"hv");
 o+=cd10(344,44,432,170,c[1])+tt(560,76,"ハーバー・ボッシュ法",c[1]+.2,19,"hv")+tt(560,120,"N₂ + 3H₂ ⇌ 2NH₃",c[2]+.2,24,"hv")+tt(560,156,"触媒 Fe₃O₄ ・ 高温 ・ 高圧",c[2]+.6,15,"nm")+mMetal(526,170,70,26,"#2E2E30",c[2]+.8,"shot");
 o+=pill13(344,230,432,"空気中の N₂ と 水素から アンモニアを大量に生産",c[2]+1.2,14,OR13);return o;}),
MS("アンモニア",["アンモニア NH₃ は、無色で刺激臭のある気体です。水に非常によく溶けて、弱い塩基性を示します。","塩化アンモニウムに、水酸化カルシウムを混ぜて加熱すると、発生します。弱い塩基の塩に、強い塩基を加えて、弱い塩基を追い出す反応です。","アンモニアで満たしたフラスコを水に向けて、水を少し入れると、水が吸い上げられて、噴水ができます。フェノールフタレインを加えた水は、塩基性で赤くなります。"],function(c){var o="";
 o+=mAt(110,92,17,NC,c[0]+.4,"N")+mAt(80,132,11,HC4,c[0]+.4,"H")+mAt(110,142,11,HC4,c[0]+.4,"H")+mAt(140,132,11,HC4,c[0]+.4,"H")+tt(46,100,"NH₃",c[0]+.6,17,"hv");
 o+=cd10(190,44,586,62,c[0]+.8)+tt(483,82,"NH₃ + H₂O ⇌ NH₄⁺ + OH⁻  (弱塩基性)",c[0]+1,18,"hv");
 o+=cd10(190,116,586,62,c[1])+tt(483,142,"2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O",c[1]+.3,17,"hv")+tt(483,166,"(加熱)",c[1]+.6,13,"nm");
 o+=G(c[2],'<g transform="rotate(180 130 196)">'+mFlask(130,196,40,null,c[2])+'</g>')+mStand(52,300,108,176,c[2]);
 o+=mBeaker(80,262,100,56,"#E85A8A",c[2]+.4,"",.35,13);
 o+=G(c[2]+1,mX('<path d="M130 290 V180" style="stroke:#E85A8A;stroke-width:3;stroke-linecap:round"/><path d="M130 180 Q122 166 108 176 M130 180 Q138 166 152 176 M130 180 Q130 164 130 160" style="fill:none;stroke:#E85A8A;stroke-width:3.4;stroke-linecap:round"/>'));
 o+=G(c[2]+1.6,mX('<path d="M100 206 A38 38 0 0 0 160 206 Z" style="fill:#E85A8A;fill-opacity:.7"/>'));
 o+=tt(300,226,"噴水: NH₃ が水に溶け フラスコ内の圧力が下がる",c[2]+.4,15,"hv","start")+tt(300,262,"フェノールフタレイン → 赤色 (塩基性)",c[2]+1.4,15,"nm","start"); return o;}),
MS("アンモニアの検出",["アンモニアは、濃塩酸を近づけると、塩化アンモニウムの白煙を生じます。NH₃ + HCl → NH₄Cl です。","また、湿らせた赤色リトマス紙を、青色に変えます。"],function(c){var o="",i;
 o+=mJar(70,70,100,130,"#DDE6EE",c[0]-.5,"NH₃","",5)+mJar(250,70,100,130,"#F0E6C8",c[0]-.2,"濃塩酸 (HCl)","",5);
 for(i=0;i<10;i++)o+=G(c[0]+.4+i*.2,'<g class="mv" style="--d:'+(c[0]+.4+i*.2)+'s;--dur:3s;--mx:'+((i%3-1)*16)+'px;--my:-56px"><ellipse cx="'+(186+(i*7)%22)+'" cy="160" rx="13" ry="9" fill="#fff" fill-opacity=".6"/></g>');
 o+=tt(190,270,"NH₃ + HCl → NH₄Cl (白煙)",c[0]+1.2,17,"hv");
 o+=G(c[1],mX('<path d="M480 92 L570 96 L568 146 L478 142 Z" style="fill:#D8453A;stroke:#000;stroke-opacity:.3"/>'))+mAr(592,119,650,119,c[1]+.6)+G(c[1]+1.2,mX('<path d="M672 92 L762 96 L760 146 L670 142 Z" style="fill:#3D6FD1;stroke:#000;stroke-opacity:.3"/><path d="M672 92 L700 93 L698 143 L670 142 Z" style="fill:#D8453A"/>'));
 o+=tt(525,168,"赤色リトマス紙",c[1]+.2,14,"nm")+tt(717,168,"青色に変わる",c[1]+1.4,14,"nm")+tt(620,214,"NH₃ が水に溶けて 塩基性",c[1]+1.6,15,"hv");return o;}),
MS("窒素酸化物",["一酸化窒素 NO は無色の気体で、空気に触れると、すぐに酸化されて、赤褐色の二酸化窒素 NO₂ になります。2NO + O₂ → 2NO₂ です。","銅に希硝酸を加えると、一酸化窒素が発生します。3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O です。","銅に濃硝酸を加えると、二酸化窒素が発生します。Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O です。"],function(c){var o="";
 o+=mJar(60,60,100,120,"#DDE6EE",c[0],"NO","無色",5)+mAr(176,120,246,120,c[0]+1)+tt(211,106,"+ O₂",c[0]+1,14,"nm")+mJar(262,60,100,120,"#C0562B",c[0]+1.6,"NO₂","赤褐色",6);
 o+=cd10(400,50,376,68,c[1])+tt(588,76,"希硝酸",c[1]+.2,15,"hv")+tt(588,102,"3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O",c[1]+.5,13,"nm");
 o+=cd10(400,130,376,68,c[2])+tt(588,156,"濃硝酸",c[2]+.2,15,"hv")+tt(588,182,"Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O",c[2]+.5,13,"nm");
 o+=pill13(400,224,376,"希硝酸 → NO ・ 濃硝酸 → NO₂",c[2]+1.4,15,OR13);return o;}),
MS("硝酸の工業的製法",["硝酸は、オストワルト法でつくられます。まず、白金を触媒に、アンモニアを酸化して、一酸化窒素にします。","一酸化窒素を、さらに酸化して二酸化窒素にし、これを水と反応させて、硝酸にします。"],function(c){var o="",B=[["NH₃","アンモニア",NC],["NO","一酸化窒素",MC.tm],["NO₂","二酸化窒素",MC.alk],["HNO₃","硝酸",MC.H]];
 B.forEach(function(b,i){var x=36+i*190,t0=i<2?c[0]+i*.4:c[1]+(i-2)*.4;o+=cd10(x,48,130,98,t0);
  if(i<3)o+=mJar(x+36,64,58,66,["#E8EEF2","#E8EEF2","#C0562B"][i],t0+.2,"","",3);else o+=mBottle(x+42,62,"#E8E4CC",t0+.2).replace(/F4F0E6/,"F4F0E6");
  o+=tt(x+65,166,b[0],t0+.2,18,"hv")+tt(x+65,184,b[1],t0+.3,12,"nm");if(i<3)o+=mAr(x+136,97,x+184,97,t0+.5);});
 o+=tt(196,210,"4NH₃ + 5O₂ → 4NO + 6H₂O (Pt)",c[0]+.8,13,"nm")+tt(386,228,"2NO + O₂ → 2NO₂",c[1]+.2,13,"nm")+tt(596,210,"3NO₂ + H₂O → 2HNO₃ + NO",c[1]+.8,13,"nm");
 o+=pill13(200,252,400,"全体: NH₃ + 2O₂ → HNO₃ + H₂O",c[1]+1.6,16,OR13);return o;}),
MS("硝酸の性質",["硝酸は強酸で、酸化力が強く、水素よりイオン化傾向の小さい銅や銀も溶かします。","光や熱で分解して、二酸化窒素を生じるので、褐色のびんに入れて保存します。4HNO₃ → 4NO₂ + O₂ + 2H₂O です。","鉄、アルミニウム、ニッケルは、濃硝酸に入れると、表面に緻密な酸化被膜ができて、溶けなくなります。この状態を、不動態といいます。"],function(c){var o="";
 o+=mCard(24,46,372,100,c[0],"強酸 ・ 強い酸化力","Cu や Ag も 溶かす",MC.H)+mCard(404,46,372,100,c[1],"光・熱で分解","4HNO₃ → 4NO₂ + O₂ + 2H₂O (褐色びんで保存)",MC.alk);
 o+=mCard(24,160,752,100,c[2],"不動態","Fe ・ Al ・ Ni は 濃硝酸で 表面に酸化被膜ができ 溶けない",MC.tm);
 o+=mTube(322,54,"#6FB08A",c[0]+.4,"",80,.32,null,12,{bub:4})+mCloud(318,40,40,20,"#C0562B",c[0]+.8,.35);
 o+=mBottle(712,58,"#E8E4CC",c[1]+.4).replace(/#CFE3F5" stop-opacity="\.22/,'#CFE3F5" stop-opacity=".22');
 o+=G(c[1]+.4,'<path d="M714 88 V124 Q714 130 720 130 H752 Q758 130 758 124 V88 Q758 76 742 70 H730 Q714 76 714 88 Z" style="fill:#6B3A12;fill-opacity:.45"/>');
 o+=mTube(700,166,"#EEE8D8",c[2]+.4,"",86,.3,null,12)+mMetal(711,176,12,62,"#8E9AA6",c[2]+.5,"rod");return o;}),
MS("リン",["15 族のリンの単体には、黄リンと赤リンという、同素体があります。","黄リンは、P₄ の分子からできた淡黄色の固体で、猛毒です。空気中で自然発火するため、水中に保存します。","赤リンは、多数の原子が結合した、赤褐色の粉末で、毒性は小さく、マッチの側薬に使われます。"],function(c){var o="",i;
 o+=cd10(24,44,372,200,c[0]+.3)+cd10(404,44,372,200,c[0]+.8)+tt(210,72,"黄リン (白リン)",c[1]-.4,18,"hv")+tt(590,72,"赤リン",c[2]-.4,18,"hv");
 o+=mBond(180,160,240,160,c[1])+mBond(180,160,210,110,c[1])+mBond(240,160,210,110,c[1])+mBond(180,160,210,138,c[1])+mBond(240,160,210,138,c[1])+mBond(210,110,210,138,c[1]);
 o+=mAt(180,160,13,"#F0D86A",c[1],"P")+mAt(240,160,13,"#F0D86A",c[1],"P")+mAt(210,110,13,"#F0D86A",c[1],"P")+mAt(210,138,13,"#F0D86A",c[1],"P");
 o+=tt(210,200,"P₄ (正四面体) ・ 猛毒",c[1]+.4,14,"nm")+pill13(60,214,160,"水中に保存",c[1]+1.2,14,TL13);
 o+=mVial(300,112,70,110,"#9CC6EA",.35,null,c[1]+1,{inner:mX('<rect x="312" y="196" width="22" height="12" rx="5" style="fill:#F2E6A8;stroke:#000;stroke-opacity:.3"/><rect x="332" y="200" width="26" height="11" rx="5" style="fill:#EFE0A0;stroke:#000;stroke-opacity:.3"/><rect x="320" y="186" width="18" height="10" rx="4" style="fill:#F4EAB4;stroke:#000;stroke-opacity:.3"/>')});
 for(i=0;i<7;i++)o+=mBond(436+i*30,150+(i%2)*30,466+i*30,150+((i+1)%2)*30,c[2]);for(i=0;i<8;i++)o+=mAt(436+i*30,150+(i%2)*30,11,"#B8433A",c[2],"P");
 o+=mDish(718,184,84,null,c[2]+.4)+mPowder(718,180,60,"#9A2E22",c[2]+.6,false);
 o+=tt(590,214,"多数の原子が 結合 ・ 毒性 小",c[2]+.4,14,"nm")+tt(590,236,"マッチの側薬",c[2]+.8,14,"nm");return o;}),
MS("リンの化合物",["リンを燃やすと、十酸化四リン P₄O₁₀ の白い粉末が生じます。吸湿性が強く、乾燥剤に使われます。","十酸化四リンを水に加えて、加熱すると、リン酸 H₃PO₄ になります。P₄O₁₀ + 6H₂O → 4H₃PO₄ です。","リン酸は 3 価の酸で、リン酸カルシウムなどが、窒素やカリウムとともに、肥料の三要素として使われます。"],function(c){var o="";
 o+=mCard(24,46,372,100,c[0],"十酸化四リン P₄O₁₀","白色粉末 ・ 吸湿性が強い → 乾燥剤",MC.nm)+mDish(330,100,70,null,c[0]+.4)+mPowder(330,96,50,"#F6F6F2",c[0]+.6,false);
 o+=mCard(404,46,372,100,c[1],"リン酸 H₃PO₄","P₄O₁₀ + 6H₂O → 4H₃PO₄",MC.tm)+mBottle(716,58,"#F0EEE4",c[1]+.4);
 o+=cd10(24,160,752,100,c[2])+tt(400,192,"肥料の三要素",c[2]+.2,17,"hv");
 [["N","窒素",NC],["P","リン","#E8793B"],["K","カリウム","#8E6FD0"]].forEach(function(e,i){o+=mAt(240+i*160,230,20,e[2],c[2]+.6+i*.4,e[0])+tt(240+i*160+34,236,e[1],c[2]+.7+i*.4,15,"hv","start");});return o;})
];
askAdd(M4,askT({"q": "オストワルト法で、アンモニア 1.0 kg から硝酸は最大何 kg できるか。|(NH₃ = 17、HNO₃ = 63)", "ans": "3.7 kg", "ac": "答えは、3.7 kg です。オストワルト法では、全体として、アンモニア1 mol から硝酸1 mol ができます。1000 割る 17 で 58.8 mol、かける63 で約 3.7 kg です。", "g": ["NH₃ → NO → NO₂ → HNO₃", "全体:NH₃ + 2O₂ → HNO₃ + H₂O"], "s": ["NH₃ 1 mol → HNO₃ 1 mol", "1000 g ÷ 17 = 58.8 mol", "58.8 × 63 = 3.7×10³ g", "→ 3.7 kg"], "think": 12}),9);
M4.push(MS("まとめ",["第 4 回のまとめです。","アンモニアは、ハーバー・ボッシュ法でつくり、濃塩酸で白煙を生じます。","硝酸は、オストワルト法でつくります。強い酸化力をもち、Fe、Al、Ni は不動態になります。","リンには、黄リンと赤リンがあり、十酸化四リンは乾燥剤になります。"],function(c){var o="",R=[["アンモニア","N₂ + 3H₂ ⇌ 2NH₃ ・ 濃塩酸で 白煙",c[1]],["窒素酸化物","希硝酸 → NO ・ 濃硝酸 → NO₂",c[2]],["硝酸","オストワルト法 ・ Fe Al Ni は不動態",c[2]+1.6],["リン","黄リン ・ 赤リン ・ P₄O₁₀ は乾燥剤",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第5回 炭素・ケイ素 ========== */
var CC="#6E7480";
var M5=[
{d:6,caps:[[0,"無機化学の第5回は、炭素とケイ素です。"]],svg:title1("炭素の同素体 ・ 一酸化炭素と二酸化炭素 ・ ケイ素とその化合物")},
MS("炭素の同素体",["14 族の炭素には、ダイヤモンド、黒鉛、フラーレン、カーボンナノチューブなどの、同素体があります。","ダイヤモンドは、1 個の炭素原子が、ほかの 4 個と共有結合した、立体的な構造で、非常に硬く、電気を通しません。","黒鉛は、炭素原子が平面状につながった層が重なった構造で、軟らかく、電気を通します。","フラーレンは C₆₀ などの球状の分子、カーボンナノチューブは、筒状の構造です。"],function(c){var o="",i,cx;
 for(i=0;i<4;i++)o+=cd10(24+i*190,44,178,214,c[0]+.3+i*.2);
 o+=tt(113,72,"ダイヤモンド",c[0]+.6,16,"hv")+tt(303,72,"黒鉛",c[0]+.8,16,"hv")+tt(493,72,"フラーレン",c[0]+1,16,"hv")+tt(683,72,"ナノチューブ",c[0]+1.2,16,"hv");
 cx=113;[[-34,-26],[34,-26],[-24,34],[26,30]].forEach(function(p){o+=mBond(cx,130,cx+p[0],130+p[1],c[1]);});o+=mAt(cx,130,12,CC,c[1],"C");[[-34,-26],[34,-26],[-24,34],[26,30]].forEach(function(p){o+=mAt(cx+p[0],130+p[1],10,CC,c[1],"C");});
 cx=303;for(i=0;i<6;i++){var a=i*Math.PI/3,x1=cx+30*Math.cos(a),y1=130+30*Math.sin(a),a2=(i+1)*Math.PI/3;o+=mBond(x1,y1,cx+30*Math.cos(a2),130+30*Math.sin(a2),c[2]);o+=mBond(x1,y1,cx+50*Math.cos(a),130+50*Math.sin(a),c[2]);}for(i=0;i<6;i++){o+=mAt(cx+30*Math.cos(i*Math.PI/3),130+30*Math.sin(i*Math.PI/3),9,CC,c[2],"C");}
 o+=G(c[3],'<circle cx="493" cy="130" r="44" style="fill:#6E7480;fill-opacity:.25;stroke:var(--ink);stroke-width:2.4"/><path d="M493 108 L513 122 L505 146 L481 146 L473 122 Z M493 108 V86 M513 122 L535 116 M505 146 L518 166 M481 146 L468 166 M473 122 L451 116" style="fill:none;stroke:var(--ink);stroke-width:1.8"/>');
 o+=G(c[3]+.6,'<ellipse cx="683" cy="94" rx="30" ry="9" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><path d="M653 94 V164 M713 94 V164" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><ellipse cx="683" cy="164" rx="30" ry="9" style="fill:#6E7480;fill-opacity:.25;stroke:var(--ink);stroke-width:2.4"/><path d="M653 118 Q683 128 713 118 M653 140 Q683 150 713 140" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>');
 o+=tt(113,210,"非常に硬い",c[1]+.4,14,"nm")+tt(113,232,"電気を通さない",c[1]+.6,14,"nm")+tt(303,210,"軟らかい",c[2]+.4,14,"nm")+tt(303,232,"電気を通す",c[2]+.6,14,"nm")+tt(493,210,"球状 (C₆₀ など)",c[3]+.4,14,"nm")+tt(683,210,"筒状 ・ 軽くて強い",c[3]+.8,14,"nm");return o;}),
MS("黒鉛の構造と性質",["黒鉛では、各炭素原子が、3 個の原子と共有結合して、平面状の層をつくっています。","層と層の間は、弱い力で引き合っているだけなので、層がすべりやすく、軟らかい性質があります。鉛筆の芯や、潤滑剤に使われます。","1 個の炭素原子には、結合に使われない価電子が 1 個ずつあり、層に沿って自由に動けるので、電気を通します。"],function(c){var o="",i,j;
 for(j=0;j<3;j++){var y=96+j*52;o+=G(c[0]+.3+j*.3,'<polygon points="'+(110+j*14)+','+y+' '+(430+j*14)+','+y+' '+(480+j*14)+','+(y+34)+' '+(160+j*14)+','+(y+34)+'" style="fill:#6E7480;fill-opacity:.4;stroke:var(--ink);stroke-width:2"/>');for(i=0;i<5;i++)o+=mAt(150+i*58+j*14,y+17,7,CC,c[0]+.6+j*.3);}
 o+=tt(300,262,"層状構造 (各 C は 3 個と共有結合)",c[0]+1,15,"hv");
 o+=G(c[1],'<path d="M530 130 V176 M524 130 H536 M524 176 H536" style="fill:none;stroke:'+RD13+';stroke-width:2"/>')+tt(548,158,"弱い力",c[1]+.2,14,"hv","start")+tt(640,196,"→ すべりやすい",c[1]+.5,14,"nm");
 o+=pill13(520,76,250,"鉛筆の芯 ・ 潤滑剤",c[1]+1,14,OR13);
 for(i=0;i<4;i++)o+=bnc(160,96,470,128,4,"#F2C230",c[2]+.4,60+i*14,30,200+i*60,110);
 o+=pill13(520,226,250,"自由に動く電子 → 電気を通す",c[2]+.4,14,TL13);return o;}),
MS("一酸化炭素",["一酸化炭素 CO は、無色無臭の、有毒な気体です。血液中のヘモグロビンと強く結びついて、酸素の運搬を妨げます。","ギ酸に濃硫酸を加えて加熱すると、発生します。HCOOH → CO + H₂O です。濃硫酸が、脱水剤としてはたらきます。","空気中では、青白い炎をあげて燃えて、二酸化炭素になります。2CO + O₂ → 2CO₂ です。また、還元作用があり、鉄の製錬に使われます。"],function(c){var o="";
 o+=cd10(24,44,752,50,c[0]+.3)+tt(400,76,"無色 ・ 無臭 ・ 有毒 (ヘモグロビンと強く結合)",c[0]+.6,17,"hv");
 o+=cd10(24,108,372,62,c[1])+tt(210,138,"HCOOH → CO + H₂O",c[1]+.3,20,"hv")+tt(210,160,"(濃硫酸を加えて 加熱)",c[1]+.6,13,"nm");
 o+=cd10(404,108,372,62,c[2])+tt(590,138,"2CO + O₂ → 2CO₂ (青白い炎)",c[2]+.3,17,"hv")+tt(590,160,"還元作用",c[2]+.6,13,"nm")+G(c[2]+.4,mX(mFlameB(750,166,c[2]+.4,.5,"#7FA8FF")));
 o+=cd10(24,184,752,60,c[2]+1.5)+tt(400,222,"Fe₂O₃ + 3CO → 2Fe + 3CO₂ (鉄の製錬)",c[2]+1.8,19,"hv");return o;}),
MS("二酸化炭素",["二酸化炭素 CO₂ は、無色無臭の気体で、空気より重く、水に少し溶けて、弱い酸性を示します。","固体は、ドライアイスです。常圧では、液体にならずに、昇華します。","石灰石に塩酸を加えると、発生します。CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ です。弱い酸の塩に、強い酸を加える反応です。"],function(c){var o="",i;
 o+=cd10(24,44,372,100,c[0]+.3)+tt(210,74,"無色 ・ 無臭 ・ 空気より重い",c[0]+.5,16,"hv")+tt(210,104,"CO₂ + H₂O ⇌ H₂CO₃ (弱い酸性)",c[0]+1,15,"nm")+tt(210,130,"",0,1);
 o+=mCrys(470,140,38,"#F2F6FA",c[1],"cube")+mCrys(512,146,32,"#EEF3F8",c[1]+.1,"cube")+tt(492,200,"ドライアイス",c[1]+.3,15,"hv");
 for(i=0;i<6;i++)o+=G(c[1]+.6+i*.3,'<g class="mv" style="--d:'+(c[1]+.6+i*.3)+'s;--dur:2.8s;--mx:'+((i%2?1:-1)*(18+i*4))+'px;--my:20px"><ellipse cx="'+(480+i*8)+'" cy="160" rx="16" ry="7" fill="#fff" fill-opacity=".35"/></g>');
 o+=tt(492,222,"昇華 (固体 → 気体)",c[1]+.8,14,"nm");
 o+=mTube(600,96,"#E8F1F8",c[2],"石灰石 + 塩酸",104,.35,null,13,{bub:7})+mMetal(604,168,26,22,"#E6E2D8",c[2]+.1,"shot")+mGT("M617 90 V72 H710 V180",c[2]+.4)+mTube(693,96,"#F2F2F2",c[2]+.8,"石灰水",104,.35,"#F6F6F6",13,{bub:4,ph:8,sus:10});
 o+=cd10(24,160,372,74,c[2])+tt(210,194,"CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",c[2]+.3,15,"hv")+tt(210,220,"(弱酸の塩 + 強酸)",c[2]+.6,13,"nm");return o;}),
MS("二酸化炭素と石灰水",["二酸化炭素を石灰水に通すと、炭酸カルシウムの白色沈殿が生じて、白く濁ります。CO₂ + Ca(OH)₂ → CaCO₃ + H₂O です。","さらに二酸化炭素を通し続けると、沈殿が、炭酸水素カルシウムになって溶けて、再び透明になります。CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ です。"],function(c){var o="";
 o+=mTube(100,84,"#E8F1F8",c[0],"石灰水",120,.3)+mAr(158,150,238,150,c[0]+.8)+tt(198,136,"+ CO₂",c[0]+.8,14,"nm")+mTube(250,84,"#F2F2F2",c[0]+1.4,"白濁",120,.3,"#F6F6F6",14,{ph:8,sus:12,bub:4})+tt(267,250,"CaCO₃ の沈殿",c[0]+1.6,13,"nm");
 o+=mAr(308,150,388,150,c[1])+tt(348,136,"さらに CO₂",c[1],14,"nm")+mTube(400,84,"#E8F1F8",c[1]+.8,"再び透明",120,.3,null,14,{bub:5})+tt(417,250,"Ca(HCO₃)₂ (溶ける)",c[1]+1,13,"nm");
 o+=cd10(500,70,276,60,c[0]+.4)+tt(638,106,"CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O",c[0]+.6,14,"hv");
 o+=cd10(500,146,276,60,c[1]+.4)+tt(638,182,"CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂",c[1]+.6,14,"hv");return o;}),
MS("ケイ素の単体",["ケイ素 Si は、地殻中に、酸素に次いで多く存在する元素で、単体は、天然には存在しません。","単体は灰色で金属光沢があり、ダイヤモンドと同じ構造の、共有結合の結晶です。電気伝導性が、金属と絶縁体の中間なので、半導体として、集積回路や太陽電池に使われます。","二酸化ケイ素をコークスで還元して得られます。SiO₂ + 2C → Si + 2CO です。"],function(c){var o="",i,j;
 o+=cd10(24,44,300,200,c[0]+.3)+tt(174,72,"地殻中の元素",c[0]+.5,15,"nm");
 o+=G(c[0]+.8,'<rect x="44" y="90" width="'+(260*.47)+'" height="26" style="fill:#E86A5A;fill-opacity:.9;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(44+260*.47)+'" y="90" width="'+(260*.28)+'" height="26" style="fill:#8E96A4;fill-opacity:.9;stroke:var(--ink);stroke-width:1.2"/><rect x="'+(44+260*.75)+'" y="90" width="'+(260*.25)+'" height="26" style="fill:#4A5060;stroke:var(--ink);stroke-width:1.2"/>')+tt(100,108,"O 約 46 %",c[0]+1,12,"hv")+tt(200,108,"Si 約 28 %",c[0]+1,12,"hv");
 for(i=0;i<4;i++)for(j=0;j<3;j++)o+=mAt(90+i*52,150+j*28,9,"#8E96A4",c[1]-.4+(i+j)*.06,"Si");
 o+=tt(174,236,"ダイヤモンド型 共有結合の結晶",c[1],13,"nm");
 o+=cd10(336,44,440,100,c[1]+.4)+mMetal(690,60,70,54,"#7E8794",c[1]+.8,"blk")+tt(520,76,"灰色 ・ 金属光沢 ・ 半導体",c[1]+.6,17,"hv")+tt(520,108,"集積回路 ・ 太陽電池",c[1]+1,15,"nm")+tt(556,132,"",0,1);
 o+=cd10(336,158,440,86,c[2])+tt(556,194,"SiO₂ + 2C → Si + 2CO",c[2]+.3,22,"hv")+tt(556,224,"(電気炉で 還元)",c[2]+.6,14,"nm");return o;}),
MS("二酸化ケイ素とケイ酸",["二酸化ケイ素 SiO₂ は、石英や水晶、ケイ砂として存在する、共有結合の結晶です。酸に溶けませんが、フッ化水素酸には溶けます。","水酸化ナトリウムと融解すると、ケイ酸ナトリウムになります。SiO₂ + 2NaOH → Na₂SiO₃ + H₂O です。これに水を加えて熱したものが、水ガラスです。","水ガラスに塩酸を加えると、白色ゲル状のケイ酸 H₂SiO₃ が生じます。これを加熱して脱水したものが、シリカゲルで、乾燥剤に使われます。"],function(c){var o="";
 o+=cd10(24,40,752,40,c[0]+.3)+tt(400,66,"SiO₂ + 4HF → SiF₄ + 2H₂O (HF には 溶ける)",c[0]+.6,16,"hv");
 var B=["SiO₂","Na₂SiO₃","H₂SiO₃","SiO₂·nH₂O"],L=["石英 (シリカ)","水ガラス","ケイ酸 (ゲル)","シリカゲル"],T=[c[1],c[1]+.5,c[2],c[2]+.8];
 B.forEach(function(b,i){var x=36+i*190,t0=T[i];o+=cd10(x,104,130,92,t0);
  if(i===0)o+=mCrys(x+50,150,30,"#E8EEF4",t0+.2,"hex")+mCrys(x+82,158,22,"#E0E8F0",t0+.3,"hex");
  if(i===1)o+=mBeaker(x+40,118,50,64,"#D8E8D0",t0+.2,"",.35);
  if(i===2)o+=mBeaker(x+40,118,50,64,"#E8F1F8",t0+.2,"",.3,14,{ppt:"#F4F4F0",pk:"gel",ph:30,sus:0});
  if(i===3)o+=mDish(x+65,182,96,null,t0+.2)+mMetal(x+30,150,70,26,"#9CC6EA",t0+.3,"shot");
  o+=tt(x+65,216,b,t0+.2,i==3?14:17,"hv")+tt(x+65,234,L[i],t0+.3,12,"nm");if(i<3)o+=mAr(x+136,150,x+184,150,T[i+1]-.2);});
 o+=tt(209,92,"+ 2NaOH (融解)",c[1]+.6,13,"nm")+tt(400,92,"+ HCl",c[2]+.2,13,"nm")+tt(590,92,"加熱して 脱水",c[2]+1,13,"nm");
 o+=pill13(250,256,300,"シリカゲル → 乾燥剤",c[2]+1.6,15,OR13);return o;}),
MS("ガラスとセラミックス",["ガラスは、ケイ砂、炭酸ナトリウム、石灰石などを融解してつくります。規則正しい結晶ではない、非晶質で、決まった融点がありません。","高純度の二酸化ケイ素は、光ファイバーに使われます。粘土などを焼き固めた、陶磁器やセメントも、ケイ素の化合物をおもな成分とします。"],function(c){var o="";
 o+=mCard(24,50,372,120,c[0],"ガラス","SiO₂ + Na₂CO₃ + CaCO₃ を融解 ・ 非晶質 ・ 融点なし",MC.tm);
 o+=mCard(404,50,372,120,c[1],"光ファイバー","高純度の SiO₂ ・ 光を通して 通信",MC.nm);
 o+=mCard(24,184,752,80,c[1]+1.4,"陶磁器 ・ セメント","粘土など ケイ素の化合物が おもな成分 (ファインセラミックスも)",MC.ae);
 o+=mBeaker(320,66,44,52,null,c[0]+.4,"",1)+mErl(276,66,40,54,null,c[0]+.5);
 o+=G(c[1]+.4,mX('<path d="M610 100 C660 60 700 130 760 84" style="fill:none;stroke:#2B3A55;stroke-width:9;stroke-linecap:round"/><path d="M610 100 C660 60 700 130 760 84" style="fill:none;stroke:#7FE0FF;stroke-width:3;stroke-linecap:round"/><circle cx="760" cy="84" r="6" style="fill:#BFF2FF;fill-opacity:.85"/>'));
 o+=G(c[1]+1.8,mX('<path d="M672 202 H736 Q734 246 704 248 Q674 246 672 202 Z" style="fill:#F4F0E6;stroke:#000;stroke-opacity:.3"/><path d="M736 212 Q752 214 748 226 Q744 236 732 232" style="fill:none;stroke:#F4F0E6;stroke-width:4"/><path d="M676 212 H732" style="stroke:#3F7FD0;stroke-width:3"/>'));return o;})
];
askAdd(M5,askT({"q": "ケイ酸ナトリウム水溶液に二酸化炭素を通じると、白色の沈殿が生じた。|沈殿は何か。また、この反応が起こる理由を説明せよ。", "ans": "ケイ酸(炭酸のほうが強い酸)", "ac": "答えは、ケイ酸です。炭酸は、ケイ酸より強い酸なので、弱い酸の塩であるケイ酸ナトリウムから、弱い酸のケイ酸を追い出します。弱酸の遊離です。", "g": ["Na₂SiO₃ 水溶液", "CO₂ を水に溶かすと 炭酸"], "s": ["酸の強さ:炭酸 > ケイ酸", "弱酸の塩 + 強い酸 → 弱い酸が遊離", "Na₂SiO₃ + CO₂ + H₂O → H₂SiO₃ + Na₂CO₃", "→ ケイ酸 H₂SiO₃"], "think": 12}),9);
M5.push(MS("まとめ",["第 5 回のまとめです。","炭素の同素体には、ダイヤモンド、黒鉛、フラーレンなどがあります。黒鉛は、電気を通します。","一酸化炭素は有毒で還元性があり、二酸化炭素は石灰水を白濁させます。通し続けると、再び透明になります。","ケイ素は半導体の材料です。二酸化ケイ素は、フッ化水素酸に溶け、ケイ酸やシリカゲルの原料になります。"],function(c){var o="",R=[["炭素の同素体","ダイヤモンド ・ 黒鉛 (電気を通す) ・ フラーレン",c[1]],["CO と CO₂","CO: 有毒 ・ 還元性 ・ CO₂: 石灰水を白濁",c[2]],["ケイ素","半導体 ・ SiO₂ + 2C → Si + 2CO",c[3]],["二酸化ケイ素","HF に溶ける ・ 水ガラス → ケイ酸 → シリカゲル",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第6回 気体の発生と捕集 ========== */
function mFlame(x,y,t,s){s=s||1;return G(t,'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0 C-14 -10 -14 -30 0 -52 C4 -36 16 -30 12 -12 C10 -4 6 0 0 0 Z" style="fill:#F28C28"/><path d="M0 0 C-7 -6 -7 -16 0 -28 C3 -18 9 -14 6 -6 C5 -2 3 0 0 0 Z" style="fill:#F7D23A"/></g>');}
function mStroke(d,t,w){return G(t,'<path d="'+d+'" style="fill:none;stroke:var(--ink);stroke-width:'+(w||2.6)+';stroke-linecap:round;stroke-linejoin:round"/>');}
/* 発生装置(実物らしく): kind A=固体の加熱 B=常温で固体+液体 C=加熱をともなう液体+固体。x,y はフラスコ(試験管)の中心 */
function mApp(kind,x,y,t,op){op=op||{};var o="";
 if(kind==="A"){
  o+=mStand(x+92,y+96,x+40,y-6,t);
  o+=G(t,'<g transform="rotate(-100 '+x+' '+y+')">'+mTube(x-17,y-62,null,t,"",124,1)+'</g>');
  o+=G(t+.2,mX('<path d="M'+(x-14)+' '+(y+12)+' Q'+(x+16)+' '+(y+4)+' '+(x+52)+' '+(y+2)+' L'+(x+54)+' '+(y+12)+' Q'+(x+20)+' '+(y+20)+' '+(x-14)+' '+(y+20)+' Z" style="fill:#F2EEE2;stroke:#000;stroke-opacity:.25"/>'));
  o+=G(t,mX('<rect x="'+(x-70)+'" y="'+(y-14)+'" width="14" height="24" rx="3" transform="rotate(-10 '+(x-63)+' '+(y-2)+')" style="fill:#8A6A4A;stroke:#000;stroke-opacity:.3"/>'))+mGT('M'+(x-70)+' '+(y-2)+' H'+(x-92)+' V'+(y-70),t);
  o+=mBurner(x+20,y+96,t+.2,.8,"blue");}
 else{
  if(kind==="C")o+=mStand(x+66,y+92,x+24,y-46,t)+G(t,mX('<path d="M'+(x-34)+' '+(y+34)+' H'+(x+34)+'" style="stroke:#9AA3AD;stroke-width:3"/><path d="M'+(x-30)+' '+(y+36)+' L'+(x-36)+' '+(y+92)+' M'+(x+30)+' '+(y+36)+' L'+(x+36)+' '+(y+92)+'" style="stroke:#6B7480;stroke-width:3"/>'))+mBurner(x,y+92,t+.2,.5,"blue");
  o+=mFlask(x,y,30,op.liq||"#6FA8D8",t,.62,{solid:op.sol||"#5E6670",bub:5});
  if(kind==="B")o+=mGT('M'+(x-8)+' '+(y-100)+' V'+(y+18),t)+G(t,mX('<path d="M'+(x-26)+' '+(y-122)+' Q'+(x-8)+' '+(y-116)+' '+(x-8)+' '+(y-100)+' H'+(x-8)+' M'+(x+10)+' '+(y-122)+' Q'+(x-8)+' '+(y-116)+' '+(x-8)+' '+(y-100)+'" style="fill:none;stroke:var(--ink);stroke-width:2"/><path d="M'+(x-26)+' '+(y-122)+' Q'+(x-8)+' '+(y-96)+' '+(x+10)+' '+(y-122)+' Z" style="fill:#CFE3F5;fill-opacity:.2;stroke:var(--ink);stroke-width:2"/>'));
  else o+=mGT('M'+(x-6)+' '+(y-76)+' V'+(y-36),t)+G(t,mX('<path d="M'+(x-20)+' '+(y-104)+' H'+(x+8)+' V'+(y-94)+' L'+(x-2)+' '+(y-82)+' H'+(x-10)+' L'+(x-20)+' '+(y-94)+' Z" style="fill:#CFE3F5;fill-opacity:.2;stroke:var(--ink);stroke-width:2"/><path d="M'+(x-19)+' '+(y-98)+' H'+(x+7)+' V'+(y-94)+' L'+(x-2)+' '+(y-84)+' H'+(x-10)+' L'+(x-19)+' '+(y-94)+' Z" style="fill:#E8D8A0;fill-opacity:.8"/><rect x="'+(x-15)+'" y="'+(y-80)+'" width="18" height="5" rx="2" style="fill:#3B4250"/>'));
  o+=G(t,mX('<rect x="'+(x-12)+'" y="'+(y-66)+'" width="24" height="10" rx="3" style="fill:#8A6A4A;stroke:#000;stroke-opacity:.3"/>'))+mGT('M'+(x+6)+' '+(y-60)+' V'+(y-76)+' H'+(x+56),t);}
 return o;}
/* 集気びん(ふたなし): inv=逆さ、wf=水の割合(上から) */
function mCyl(x,y,w,h,t,inv,wf,gas){var o=MDEF,d=inv?'M'+x+' '+(y+h)+' V'+(y+8)+' Q'+x+' '+y+' '+(x+8)+' '+y+' H'+(x+w-8)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+8)+' V'+(y+h):'M'+x+' '+y+' V'+(y+h-8)+' Q'+x+' '+(y+h)+' '+(x+8)+' '+(y+h)+' H'+(x+w-8)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-8)+' V'+y;
 if(gas)o+=G(t,'<rect x="'+(x+1.5)+'" y="'+(y+1.5)+'" width="'+(w-3)+'" height="'+(h-3)+'" rx="6" style="fill:'+gas+';fill-opacity:.35"/>');
 if(wf)o+=G(t,'<rect x="'+(x+1.5)+'" y="'+(y+h*(1-wf))+'" width="'+(w-3)+'" height="'+(h*wf-1.5)+'" style="fill:#6FA8D8;fill-opacity:.55"/>');
 return mX(o+mGlass(d,t,mHL(x+6,y+10,x+6,y+h-10,.45,2.4)));}
/* 水槽 */
function mTrough(x,y,w,h,t,f){var o=MDEF,ly=y+h*(f||.35);return mX(o+G(t,'<rect x="'+(x+1.5)+'" y="'+ly+'" width="'+(w-3)+'" height="'+(y+h-ly-1.5)+'" style="fill:#6FA8D8;fill-opacity:.55"/><path d="M'+x+' '+ly+' H'+(x+w)+'" style="stroke:#fff;stroke-opacity:.4"/>')+mGlass('M'+x+' '+y+' V'+(y+h)+' H'+(x+w)+' V'+y,t));}
/* 洗気びん: 長い管から入り、短い管から出る */
function mWash(x,y,col,t){var o=mVial(x,y,52,74,col,.4,null,t);return o+mGT('M'+(x+18)+' '+(y-30)+' V'+(y+64),t)+mGT('M'+(x+34)+' '+(y-30)+' V'+(y+4),t)+G(t+.3,mBub(x+12,y+62,12,30,t+.3,4));}
var M6=[
{d:6,caps:[[0,"無機化学の第6回は、気体の発生と捕集です。"]],svg:title1("発生装置 ・ 捕集法 ・ 乾燥剤 ・ 気体のつくり方")},
MS("気体の発生装置",["気体の発生装置は、反応物の状態と、加熱するかどうかで選びます。","固体どうしを加熱する場合は、水が生じて試験管の底にたまらないように、試験管の口を、少し下げます。","固体に液体を加える場合は、常温で反応させます。液体を加える場合は、加熱するかどうかを、反応ごとに確かめます。"],function(c){var o="";
 for(var i=0;i<3;i++)o+=cd10(24+i*254,44,244,270,c[0]+.3+i*.2);
 o+=mApp("A",140,150,c[1])+mApp("B",390,202,c[2],{sol:"#9AA3AD",liq:"#CFE3F5"})+mApp("C",640,172,c[2]+1,{sol:"#2E2E30",liq:"#E8E2C0"});
 o+=tt(146,64,"固体の加熱",c[1]+.2,16,"hv")+tt(400,64,"固体 + 液体",c[2]+.2,16,"hv")+tt(654,64,"加熱をともなう",c[2]+1.2,16,"hv");
 o+=tt(146,288,"NH₄Cl + Ca(OH)₂ → NH₃",c[1]+.6,13,"nm")+tt(146,306,"口を下げる",c[1]+.8,13,"hv");
 o+=tt(400,288,"Zn + H₂SO₄ → H₂",c[2]+.6,13,"nm")+tt(400,306,"CaCO₃ + HCl → CO₂",c[2]+.8,13,"nm");
 o+=tt(654,288,"MnO₂ + HCl → Cl₂",c[2]+1.6,13,"nm")+tt(654,306,"Cu + 濃H₂SO₄ → SO₂",c[2]+1.8,13,"nm");return o;}),
MS("気体の捕集法",["水に溶けにくい気体は、水上置換で集めます。","水に溶けやすく、空気より軽い気体は、上方置換で集めます。","水に溶けやすく、空気より重い気体は、下方置換で集めます。"],function(c){var o="",i,cx;
 for(i=0;i<3;i++)o+=cd10(24+i*254,44,244,230,c[0]+.3+i*.2);
 cx=146;o+=mTrough(cx-60,150,120,60,c[0]+.6,.25)+mCyl(cx-16,92,32,104,c[0]+.6,true,.45,null)+mGT('M'+(cx-96)+' 120 V200 H'+(cx-4)+' V180',c[0]+.8)+mBub(cx-10,178,12,50,c[0]+1,5);
 cx=400;o+=mCyl(cx-26,92,52,108,c[1]+.6,true,0,"#E8EEF2")+mGT('M'+(cx-96)+' 222 H'+cx+' V110',c[1]+.8);
 for(i=0;i<4;i++)o+=bnc(cx-23,95,cx+23,190,4,"#9CCBEA",c[1]+1,24+i*7,30+i*5,cx-10+i*8,110+i*14);
 o+=tt(cx,84,"↑ 軽い",c[1]+1,13,"hv");
 cx=654;o+=mCyl(cx-26,100,52,108,c[2]+.6,false,0,null)+G(c[2]+1,mX('<rect x="'+(cx-24.5)+'" y="150" width="49" height="56" rx="6" style="fill:#B2D63F;fill-opacity:.45"/>'))+mGT('M'+(cx-96)+' 88 H'+cx+' V196',c[2]+.8);
 for(i=0;i<4;i++)o+=bnc(cx-23,150,cx+23,205,4,"#B2D63F",c[2]+1,24+i*7,20+i*5,cx-10+i*8,170+i*6);

 o+=tt(146,244,"水上置換",c[0]+.6,16,"hv")+tt(146,266,"水に溶けにくい",c[0]+.8,13,"nm")+tt(400,244,"上方置換",c[1]+.6,16,"hv")+tt(400,266,"水に溶けやすく 空気より軽い",c[1]+.8,12,"nm")+tt(654,244,"下方置換",c[2]+.6,16,"hv")+tt(654,266,"水に溶けやすく 空気より重い",c[2]+.8,12,"nm");
 o+=tt(146,64,"H₂ ・ O₂ ・ N₂ ・ NO",c[0]+.4,13,"nm")+tt(400,64,"NH₃ (H₂ も可)",c[1]+.4,13,"nm")+tt(654,64,"Cl₂ ・ HCl ・ SO₂ ・ CO₂ ・ H₂S ・ NO₂",c[2]+.4,12,"nm");return o;}),
MS("気体の軽さと重さ",["空気の平均分子量は、約 29 です。これより分子量が小さい気体は、空気より軽く、大きい気体は、空気より重くなります。","アンモニア NH₃ だけが、水に溶けやすく、空気より軽い気体です。塩化水素、硫化水素、二酸化炭素、二酸化窒素、二酸化硫黄、塩素は、空気より重い気体です。"],function(c){var o="",D=[["H₂",2,"#6FBF8E"],["N₂",28,"#6FBF8E"],["CO",28,"#6FBF8E"],["NO",30,"#6FBF8E"],["O₂",32,"#6FBF8E"],["NH₃",17,"#6FA8D8"],["H₂S",34,"#E8793B"],["HCl",36.5,"#E8793B"],["CO₂",44,"#E8793B"],["NO₂",46,"#E8793B"],["SO₂",64,"#E8793B"],["Cl₂",71,"#E8793B"]],i;
 o+=G(c[0],'<line x1="40" y1="250" x2="770" y2="250" style="stroke:var(--ink);stroke-width:2"/>');
 for(i=0;i<D.length;i++){var h=D[i][1]*2.2,x=48+i*60;o+=G(c[0]+.3+i*.1,'<rect x="'+x+'" y="'+(250-h)+'" width="44" height="'+h+'" style="fill:'+D[i][2]+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x+22,270,D[i][0],c[0]+.3+i*.1,14,"hv")+tt(x+22,244-h,String(D[i][1]),c[0]+.5+i*.1,11,"nm");}
 o+=G(c[0]+1.2,'<line x1="40" y1="'+(250-29*2.2)+'" x2="770" y2="'+(250-29*2.2)+'" style="stroke:'+RD13+';stroke-width:2;stroke-dasharray:7 5"/>')+tt(48,150,"赤い破線: 空気 (平均分子量 約 29)",c[0]+1.4,14,"hv","start");
 o+=tt(100,68,"",0,1)+pill13(40,52,230,"緑: 水上置換 (水に溶けにくい)",c[1],13,TL13)+pill13(290,52,200,"青: 上方置換",c[1]+.4,13,BL13)+pill13(510,52,250,"橙: 下方置換 (空気より重い)",c[1]+.8,13,OR13);return o;}),
MS("乾燥剤",["気体を乾燥させる乾燥剤は、気体の性質に合わせて選びます。酸性の気体には、塩基性の乾燥剤は使えません。","濃硫酸は、酸性と中性の気体に使えますが、塩基性のアンモニアには使えません。硫化水素も、濃硫酸に酸化されるので、使えません。","ソーダ石灰は、塩基性と中性の気体に使えます。塩化カルシウムは、アンモニアには使えません。"],function(c){var o="",R=[["濃硫酸 (酸性)",["○","○","×"],c[1]],["十酸化四リン (酸性)",["○","○","×"],c[1]+1.6],["塩化カルシウム (中性)",["○","○","×"],c[2]],["ソーダ石灰 (塩基性)",["×","○","○"],c[2]+1.2]],H=["酸性の気体","中性の気体","塩基性の気体"],i,j;
 for(j=0;j<3;j++)o+=tt(450+j*110,70,H[j],c[0]+.3+j*.2,14,"hv");
 o+=tt(450,88,"CO₂ SO₂ HCl Cl₂",c[0]+.6,10,"nm")+tt(560,88,"H₂ O₂ N₂ CO NO",c[0]+.8,10,"nm")+tt(670,88,"NH₃",c[0]+1,10,"nm");
 R.forEach(function(r,i){var y=100+i*40;o+=cardR(24,y,752,34,r[2])+tt(40,y+23,r[0],r[2]+.2,15,"hv","start");r[1].forEach(function(m,j){o+=tt(450+j*110,y+25,m,r[2]+.3+j*.15,22,"hv");});});
 o+=pill13(160,268,480,"濃硫酸は H₂S にも使えない (H₂S が酸化される)",c[1]+1,14,OR13);return o;}),
MS("気体のつくり方のまとめ",["おもな気体のつくり方を、反応式と一緒に整理しましょう。"],function(c){var o="",R=[["H₂","Zn + H₂SO₄ → ZnSO₄ + H₂","水上"],["O₂","2H₂O₂ → 2H₂O + O₂ (MnO₂)","水上"],["CO₂","CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂","下方"],["H₂S","FeS + H₂SO₄ → FeSO₄ + H₂S","下方"],["NH₃","2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O","上方"],["Cl₂","MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂","下方"],["HCl","NaCl + H₂SO₄ → NaHSO₄ + HCl","下方"],["SO₂","Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O","下方"]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=44+Math.floor(i/2)*58;o+=cardR(x,y,376,50,c[0]+.3+i*.4)+tt(x+16,y+32,r[0],c[0]+.4+i*.4,19,"hv","start")+tt(x+66,y+30,r[1],c[0]+.5+i*.4,11,"nm","start")+tt(x+356,y+44,r[2]+"置換",c[0]+.6+i*.4,10,"hv","end");});return o;}),
MS("塩素の発生と精製",["塩素は、酸化マンガン(Ⅳ)に濃塩酸を加えて、加熱して発生させます。MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ です。","発生した気体には、塩化水素と水蒸気が混ざっています。まず、水に通して、水に溶けやすい塩化水素を取り除きます。","次に、濃硫酸に通して、水蒸気を取り除きます。順序を逆にすると、水蒸気が再び混ざってしまいます。最後に、塩素は空気より重いので、下方置換で集めます。"],function(c){var o="";
 o+=mApp("C",86,166,c[0],{sol:"#2E2E30",liq:"#E8E2C0"})+tt(86,288,"MnO₂ + 濃塩酸 (加熱)",c[0]+.4,13,"hv");
 o+=mGT('M142 90 H240 V142',c[1]-.4)+mWash(222,172,"#6FA8D8",c[1]);
 o+=tt(248,274,"水",c[1]+.2,15,"hv")+tt(248,294,"HCl を除く",c[1]+.4,13,"nm");
 o+=mGT('M256 142 V100 H340 V142',c[2]-.4)+mWash(322,172,"#E8E0B8",c[2])+tt(348,274,"濃硫酸",c[2]+.2,15,"hv")+tt(348,294,"水蒸気を除く",c[2]+.4,13,"nm");
 o+=mGT('M356 142 V96 H470 V232',c[2]+.8)+mCyl(444,140,52,112,c[2]+1.2,false,0,null)+G(c[2]+1.4,mX('<rect x="445.5" y="176" width="49" height="74" rx="6" style="fill:#B2D63F;fill-opacity:.5"/>'));
 for(var i=0;i<5;i++)o+=bnc(447,180,493,249,4,"#B2D63F",c[2]+1.6,24+i*6,18+i*4,455+i*8,220+i*4);
 o+=tt(470,274,"下方置換",c[2]+1.6,15,"hv")+tt(470,294,"Cl₂ (空気より重い)",c[2]+1.8,13,"nm");
 o+=pill13(580,100,190,"水 → 濃硫酸 の順",c[2]+.6,15,RD13);return o;})
];
askAdd(M6,askT({"q": "塩化アンモニウムと水酸化カルシウムを加熱して NH₃ を得る。|①試験管の口を少し下げる理由 ②捕集法 ③乾燥剤 を答えよ。", "ans": "①水の逆流防止 ②上方置換 ③ソーダ石灰", "ac": "答えは、①生じた水が加熱部に流れて試験管が割れるのを防ぐため、②上方置換、③ソーダ石灰です。アンモニアは水に溶けやすく空気より軽い塩基性の気体なので、酸性の乾燥剤や塩化カルシウムは使えません。", "g": ["2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃", "固体どうしを加熱"], "s": ["① 生じた H₂O が 加熱部に流れると 割れる", "② 水に溶けやすく 空気より軽い → 上方置換", "③ 塩基性 → 酸性の乾燥剤・CaCl₂ は不可", "→ ソーダ石灰"], "think": 12}),7);
M6.push(MS("まとめ",["第 6 回のまとめです。","捕集法は、水に溶けにくい気体は水上置換、水に溶けやすい気体は、空気より軽ければ上方置換、重ければ下方置換です。","乾燥剤は、気体の性質に合わせて選びます。アンモニアには、ソーダ石灰を使います。","塩素は、水、濃硫酸の順に通して精製し、下方置換で集めます。"],function(c){var o="",R=[["発生装置","固体の加熱 ・ 固体 + 液体 ・ 加熱をともなう",c[1]],["捕集法","水上 ・ 上方 (NH₃) ・ 下方 (空気より重い)",c[1]+1.6],["乾燥剤","酸性: 濃H₂SO₄ ・ 塩基性: ソーダ石灰",c[2]],["塩素","水 → 濃硫酸 → 下方置換",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第7回 アルカリ金属 ========== */
var M7=[
{d:6,caps:[[0,"無機化学の第7回は、アルカリ金属です。"]],svg:title1("1 族元素 ・ ナトリウムの反応 ・ 炭酸ナトリウムの製法")},
MS("アルカリ金属の性質",["周期表の 1 族のうち、水素を除く、リチウム、ナトリウム、カリウム、ルビジウム、セシウムを、アルカリ金属といいます。価電子が 1 個で、1 価の陽イオンになりやすい元素です。","単体は、やわらかく、融点が低い金属です。原子番号が大きいほど、融点は低く、反応性は大きくなります。炎色反応は、リチウムが赤、ナトリウムが黄、カリウムが赤紫です。"],function(c){var o="",E=[["Li","リチウム","#E8283C","赤",181,"0.53"],["Na","ナトリウム","#FFC21A","黄",98,"0.97"],["K","カリウム","#B57BE0","赤紫",64,"0.86"],["Rb","ルビジウム","#C8284C","深赤",39,"1.53"],["Cs","セシウム","#5A78F0","青紫",28,"1.87"]];
 E.forEach(function(e,i){var x=24+i*152,m=i===0?c[0]:c[1]+i*.25,w=c[0]+.3+i*.2;o+=cardR(x,48,144,236,w)+tt(x+72,96,e[0],w+.2,32,"hv")+tt(x+72,122,e[1],w+.3,13,"nm")+G(c[1]+.6+i*.2,mX(mFlameB(x+72,184,c[1]+.6+i*.2,.8,e[2])))+tt(x+72,196,"炎色 "+e[3],c[1]+.6+i*.2,14,"hv")+tt(x+72,228,"融点 "+e[4]+" ℃",c[1]+.4+i*.2,14,"nm")+tt(x+72,254,"密度 "+e[5],c[1]+.5+i*.2,13,"nm");});
 o+=pill13(150,296,500,"価電子 1 個 → 1 価の陽イオン M⁺ になりやすい",c[0]+1.2,14,OR13);return o;}),
MS("水との反応",["ナトリウムは、水と激しく反応して、水素を発生します。2Na + 2H₂O → 2NaOH + H₂ です。","反応の熱で、ナトリウムは融けて小さな球になり、水面を走り回ります。","生じた水酸化ナトリウムの水溶液は、強い塩基性を示します。フェノールフタレインを加えておくと、赤色になります。"],function(c){var o="",i;
 o+=mBeaker(50,100,210,150,"#D878A8",c[0],"",.72,13);
 o+=G(c[2],mX('<path d="M80 214 Q120 236 150 212" style="fill:none;stroke:#E8287A;stroke-width:14;stroke-opacity:.45;stroke-linecap:round"/>'));
 o+=mBall(150,206,10,"#C8CFD8",c[1])+G(c[1]+.3,mX('<ellipse cx="150" cy="194" rx="12" ry="4" style="fill:#fff;fill-opacity:.35"/>'));
 o+=G(c[1],'<g class="mv" style="--d:'+c[1]+'s;--dur:2.4s;--mx:40px;--my:0px">'+'<circle cx="150" cy="190" r="5" fill="#fff" fill-opacity=".5"/></g>');
 for(i=0;i<6;i++)o+=G(c[0]+.8+i*.3,'<g class="mv" style="--d:'+(c[0]+.8+i*.3)+'s;--dur:1.6s;--mx:'+((i%2?6:-6))+'px;--my:-40px"><circle cx="'+(140+i*5)+'" cy="200" r="3" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-opacity=".8"/></g>');
 o+=tt(155,276,"水 + フェノールフタレイン",c[0]+.4,13,"nm");
 o+=cardR(300,52,476,232,c[0]+.3)+tt(322,100,"2Na + 2H₂O → 2NaOH + H₂",c[0]+.5,22,"hv","start")+tt(322,142,"激しく反応し 発熱する",c[1],16,"nm","start")+tt(322,174,"融けた Na が 水面を動く",c[1]+.5,16,"nm","start")+tt(322,206,"発生する気体は H₂",c[1]+1,16,"hv","start")+tt(322,250,"水溶液は 強塩基性 → 赤色",c[2],16,"hv","start");return o;}),
MS("保存のしかた",["ナトリウムは、空気中の酸素や水蒸気とすぐに反応するので、灯油の中に保存します。","リチウムは、密度が小さく、灯油に浮いてしまうので、ワセリンの中に保存します。"],function(c){var o="";
 o+=mVial(40,110,110,140,"#E8D8A0",.3,null,c[0],{inner:mMetal(56,212,34,26,"#B8C0C8",c[0]+.8,"blk")+mMetal(96,220,40,22,"#C4CAD2",c[0]+.9,"blk")})+tt(95,276,"Na: 灯油中",c[0]+.4,14,"hv");
 o+=mVial(170,150,100,100,"#F2EEDC",.2,null,c[1],{inner:mMetal(196,196,30,22,"#C8CED6",c[1]+.4,"blk")})+tt(220,276,"Li: ワセリン中",c[1]+.4,14,"hv");
 o+=cardR(300,52,476,232,c[0]+.3)+tt(322,96,"空気中では すぐ酸化される",c[0]+.5,17,"hv","start")+tt(322,134,"4Na + O₂ → 2Na₂O",c[0]+1,20,"nm","start")+tt(322,168,"切り口は 銀白色 → すぐ曇る",c[0]+1.4,15,"nm","start")+tt(322,214,"Li は 灯油に浮く",c[1],17,"hv","start")+tt(322,248,"→ ワセリン中に保存",c[1]+.6,17,"hv","start");return o;}),
MS("水酸化ナトリウム",["水酸化ナトリウムは、白色の固体で、強い塩基です。空気中の水蒸気を吸収して、溶ける性質があります。これを、潮解といいます。","空気中の二酸化炭素も吸収して、炭酸ナトリウムになります。2NaOH + CO₂ → Na₂CO₃ + H₂O です。","工業的には、塩化ナトリウム水溶液の電気分解で、つくります。2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ です。"],function(c){var o="",R=[["潮解性","空気中の水蒸気を吸って 溶ける",c[0]],["CO₂ を吸収","2NaOH + CO₂ → Na₂CO₃ + H₂O",c[1]],["強塩基","水に溶かすと 完全に電離",c[0]+1.6],["工業的製法","NaCl 水溶液の 電気分解",c[2]]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=50+Math.floor(i/2)*124;o+=cardR(x,y,376,112,r[2])+tt(x+188,y+34,r[0],r[2]+.2,19,"hv")+tt(x+188,y+72,r[1],r[2]+.5,i===1?15:14,"nm");});
 o+=mDish(360,152,52,null,c[0]+.5)+mMetal(340,128,40,14,"#F6F6F2",c[0]+.7,"shot")+G(c[0]+1.4,mX('<ellipse cx="360" cy="142" rx="18" ry="4" style="fill:#CFE3F5;fill-opacity:.6"/>'));
 o+=tt(400,306,"2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂",c[2]+1,14,"hv");return o;}),
MS("アンモニアソーダ法",["炭酸ナトリウムは、アンモニアソーダ法で、つくります。塩化ナトリウムの飽和水溶液に、アンモニアと二酸化炭素を吹き込むと、溶解度の小さい炭酸水素ナトリウムが沈殿します。","この沈殿を加熱すると、炭酸ナトリウムが得られます。2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ です。","このとき発生した二酸化炭素は、最初の反応に再利用されます。"],function(c){var o="",B=[["NaCl 飽和水溶液","+ NH₃",c[0]+.3],["+ CO₂","NaHCO₃ ↓",c[0]+1.2],["加熱","Na₂CO₃",c[1]]];
 B.forEach(function(b,i){var x=24+i*262;o+=cd10(x,56,236,100,b[2])+tt(x+150,96,b[0],b[2]+.2,b[0].length>8?14:18,"hv")+tt(x+150,130,b[1],b[2]+.5,18,"nm");if(i<2)o+=tt(x+249,110,"→",b[2]+.6,24,"hv");
  if(i===0)o+=mBeaker(x+18,76,50,62,"#E8F1F8",b[2]+.3,"",.2,13,{bub:5});
  if(i===1)o+=mBeaker(x+18,76,50,62,"#EEF2F6",b[2]+.3,"",.2,13,{ppt:"#F6F6F2",ph:14,sus:8,bub:4});
  if(i===2)o+=mDish(x+46,134,64,null,b[2]+.3)+mPowder(x+46,130,44,"#F6F6F2",b[2]+.4,false);});
 o+=tt(400,196,"NaCl + NH₃ + H₂O + CO₂ → NaHCO₃ + NH₄Cl",c[0]+1.6,17,"nm")+tt(400,232,"2NaHCO₃ → Na₂CO₃ + H₂O + CO₂",c[1]+.6,19,"hv");
 o+=mStroke("M668 160 V176 H150 V160",c[2],2.2)+pill13(250,262,300,"CO₂ は再利用される",c[2]+.4,15,OR13);return o;}),
MS("炭酸ナトリウムと炭酸水素ナトリウム",["炭酸ナトリウムは、水によく溶け、水溶液は、強い塩基性を示します。加熱しても、分解しません。","炭酸水素ナトリウムは、水に溶けにくく、水溶液は、弱い塩基性を示します。加熱すると、分解して、二酸化炭素が発生します。どちらも、酸を加えると、二酸化炭素が発生します。"],function(c){var o="",R=[["","Na₂CO₃","NaHCO₃",c[0]],["水への溶解","溶けやすい","溶けにくい",c[0]+.6],["水溶液","強い塩基性","弱い塩基性",c[0]+1.2],["加熱","分解しない","分解して CO₂",c[1]],["酸を加える","CO₂ 発生","CO₂ 発生",c[1]+1.6]];
 R.forEach(function(r,i){var y=48+i*50;if(i>0)o+=cardR(24,y,752,42,r[3]);o+=tt(44,y+29,r[0],r[3]+.1,15,"nm","start")+tt(300,y+29,r[1],r[3]+.3,i===0?20:16,"hv","start")+tt(560,y+29,r[2],r[3]+.5,i===0?20:16,"hv","start");});
 return o;}),
];
askAdd(M7,askT({"q": "アンモニアソーダ法で、炭酸ナトリウム 53 kg をつくるには、|塩化ナトリウムは何 kg 必要か。(NaCl = 58.5、Na₂CO₃ = 106)", "ans": "58.5 kg", "ac": "答えは、58.5 kg です。全体の反応では、塩化ナトリウム2 mol から炭酸ナトリウム1 mol ができます。炭酸ナトリウム 53 kg は 0.50 kmol なので、塩化ナトリウムは 1.0 kmol、58.5 kg です。", "g": ["全体:2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂", "Na₂CO₃ 53 kg"], "s": ["Na₂CO₃:53 kg ÷ 106 = 0.50 kmol", "NaCl = 0.50 × 2 = 1.0 kmol", "1.0 kmol × 58.5 = 58.5 kg", "→ 58.5 kg"], "think": 12}),7);
M7.push(MS("まとめ",["第 7 回のまとめです。","アルカリ金属は、1 価の陽イオンになりやすく、水と激しく反応します。ナトリウムは灯油中に保存します。","水酸化ナトリウムは、潮解性のある強塩基です。炭酸ナトリウムは、アンモニアソーダ法でつくります。","炭酸水素ナトリウムは、水に溶けにくく、加熱すると分解して、二酸化炭素が発生します。"],function(c){var o="",R=[["アルカリ金属","1 価の陽イオン ・ 水と反応 ・ 灯油中に保存",c[1]],["NaOH","潮解性 ・ 強塩基 ・ CO₂ を吸収",c[2]],["Na₂CO₃","アンモニアソーダ法 ・ 水に溶けやすい",c[2]+1.6],["NaHCO₃","水に溶けにくい ・ 加熱で CO₂ 発生",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(250,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第8回 2族元素(アルカリ土類金属) ========== */
var M8=[
{d:6,caps:[[0,"無機化学の第8回は、2 族元素、アルカリ土類金属です。"]],svg:title1("2 族元素 ・ 石灰石の変化 ・ 硫酸バリウム")},
MS("2 族元素の性質",["周期表の 2 族の元素は、価電子が 2 個で、2 価の陽イオンになりやすい元素です。2 族の元素をすべて、アルカリ土類金属といいます。","炎色反応は、カルシウムが橙赤、ストロンチウムが紅、バリウムが黄緑です。ベリリウムとマグネシウムは、炎色反応を示しません。水とは、下の元素ほど反応しやすくなります。"],function(c){var o="",E=[["Be","ベリリウム","#555F6E","なし","反応しない"],["Mg","マグネシウム","#555F6E","なし","熱水と反応"],["Ca","カルシウム","#FF6A20","橙赤","常温で反応"],["Sr","ストロンチウム","#E0203C","紅","常温で反応"],["Ba","バリウム","#9ED83A","黄緑","常温で反応"]];
 E.forEach(function(e,i){var x=24+i*152,w=c[0]+.3+i*.2;o+=cardR(x,48,144,236,w)+tt(x+72,96,e[0],w+.2,32,"hv")+tt(x+72,122,e[1],w+.3,e[1].length>5?12:13,"nm")+G(c[1]+.2+i*.2,mX(mFlameB(x+72,186,c[1]+.2+i*.2,.8,e[3]==="なし"?null:e[2])))+tt(x+72,202,"炎色 "+e[3],c[1]+.2+i*.2,14,"hv")+tt(x+72,240,e[4],c[1]+.8+i*.2,14,"nm");});
 o+=pill13(150,296,500,"価電子 2 個 → 2 価の陽イオン M²⁺ になりやすい",c[0]+1.2,14,OR13);return o;}),
MS("水・酸素との反応",["カルシウムは、常温の水と反応して、水素を発生します。マグネシウムは、冷水とは反応しにくく、熱水と反応します。","マグネシウムは、空気中で燃えると、強い光を出して、酸化マグネシウムになります。二酸化炭素の中でも、燃え続けて、炭素が生じます。"],function(c){var o="",i;
 for(i=0;i<3;i++)o+=cd10(24+i*254,48,244,236,c[0]+.3+i*.2);
 o+=mBeaker(96,100,100,100,"#CFE3F5",c[0],"",.3,13,{bub:8})+mMetal(116,178,60,18,"#D8D8D0",c[0]+.3,"shot");
 o+=tt(146,76,"Ca + 冷水",c[0]+.4,16,"hv")+tt(146,236,"Ca + 2H₂O",c[0]+.8,14,"nm")+tt(146,260,"→ Ca(OH)₂ + H₂",c[0]+1,14,"nm");
 o+=mBeaker(350,100,100,100,"#CFE3F5",c[0]+1.2,"",.3,13,{bub:3})+G(c[0]+1.4,mX('<path d="M372 196 Q390 150 404 180 Q414 200 430 160" style="fill:none;stroke:#B8C0C8;stroke-width:5;stroke-linecap:round"/>'));
 for(i=0;i<3;i++)o+=G(c[0]+1.4+i*.4,'<g class="mv" style="--d:'+(c[0]+1.4+i*.4)+'s;--dur:2.4s;--mx:'+(i*6-6)+'px;--my:-26px"><path d="M'+(380+i*20)+' 126 q6 -8 0 -16 q-6 -8 0 -16" style="fill:none;stroke:#fff;stroke-opacity:.45;stroke-width:3"/></g>');
 o+=tt(400,76,"Mg + 熱水",c[0]+1.4,16,"hv")+tt(400,236,"Mg + 2H₂O",c[0]+1.6,14,"nm")+tt(400,260,"→ Mg(OH)₂ + H₂",c[0]+1.8,14,"nm");
 o+=G(c[1]+.4,MDEF+'<circle cx="640" cy="150" r="56" style="fill:url(#mgGw)"/><circle cx="640" cy="150" r="22" style="fill:#fff;fill-opacity:.95"/>'+mX('<path d="M640 158 L700 204" style="stroke:#B8C0C8;stroke-width:4;stroke-linecap:round"/><path d="M700 204 L744 200 M700 204 L740 214" style="stroke:#5A4636;stroke-width:4;stroke-linecap:round"/>'));
 o+=tt(654,76,"Mg の燃焼",c[1]+.4,16,"hv")+tt(654,236,"2Mg + O₂ → 2MgO",c[1]+.8,14,"nm")+tt(654,260,"2Mg + CO₂ → 2MgO + C",c[1]+1,13,"hv");return o;}),
MS("水酸化物と硫酸塩の溶解性",["水酸化物は、原子番号が大きいほど、水に溶けやすくなります。水酸化マグネシウムは難溶、水酸化カルシウムは少し溶け、水酸化バリウムはよく溶けます。","反対に、硫酸塩は、原子番号が大きいほど、溶けにくくなります。硫酸バリウムは、ほとんど溶けません。"],function(c){var o="",P=[[24,"水酸化物 M(OH)₂",["Mg(OH)₂","Ca(OH)₂","Ba(OH)₂"],[18,80,150],["難溶","やや溶ける","溶けやすい"],c[0]],[408,"硫酸塩 MSO₄",["MgSO₄","CaSO₄","BaSO₄"],[150,50,8],["溶けやすい","微溶","ほぼ溶けない"],c[1]]];
 P.forEach(function(p){o+=cd10(p[0],48,368,236,p[5]+.3)+tt(p[0]+184,76,p[1],p[5]+.4,16,"hv");for(var i=0;i<3;i++){var x=p[0]+34+i*114,h=p[3][i];o+=G(p[5]+.6+i*.3,'<rect x="'+x+'" y="'+(248-h)+'" width="70" height="'+h+'" style="fill:'+(p[1][0]==="水"?"#6FA8D8":"#E8793B")+';fill-opacity:.85;stroke:var(--ink);stroke-width:1.2"/>')+tt(x+35,240-h,p[4][i],p[5]+.8+i*.3,12,"hv")+tt(x+35,268,p[2][i],p[5]+.6+i*.3,13,"nm");}});
 o+=pill13(110,296,580,"水酸化物は 下ほど溶けやすく 硫酸塩は 下ほど溶けにくい",c[1]+1,14,OR13);return o;}),
MS("Ca²⁺ ・ Ba²⁺ の沈殿",["カルシウムイオンは、炭酸イオンと反応して、白色の炭酸カルシウムが沈殿します。硫酸イオンとは、硫酸カルシウムが、少し沈殿します。","バリウムイオンは、硫酸イオンと反応して、白色の硫酸バリウムが沈殿します。この沈殿は、酸にも溶けません。クロム酸イオンとは、黄色のクロム酸バリウムが沈殿します。"],function(c){var o="",R=[["Ca²⁺ + CO₃²⁻","CaCO₃ ↓ 白色","#F6F6F2",c[0]],["Ca²⁺ + SO₄²⁻","CaSO₄ 微溶 (石こう)","#F6F6F2",c[0]+1.6],["Ba²⁺ + SO₄²⁻","BaSO₄ ↓ 白色 (酸にも不溶)","#F6F6F2",c[1]],["Ba²⁺ + CrO₄²⁻","BaCrO₄ ↓ 黄色","#F2D020",c[1]+2]];
 R.forEach(function(r,i){var x=24+(i%2)*388,y=50+Math.floor(i/2)*124;o+=cardR(x,y,376,112,r[3])+tt(x+188,y+34,r[0],r[3]+.2,19,"hv")+mTube(x+22,y+44,"#E8F1F8",r[3]+.5,"",62,.25,r[2],12,{ph:i===1?6:12,sus:i===1?3:5})+tt(x+70,y+86,r[1],r[3]+.6,i===2?14:15,"nm","start");});return o;}),
MS("石灰石の変化",["石灰石の主成分は、炭酸カルシウムです。強熱すると、酸化カルシウム、生石灰になります。","生石灰に水を加えると、発熱して、水酸化カルシウム、消石灰になります。消石灰の水溶液、石灰水に二酸化炭素を通すと、炭酸カルシウムが沈殿して、白く濁ります。","さらに二酸化炭素を通し続けると、炭酸水素カルシウムになって溶け、透明に戻ります。鍾乳洞は、この反応でできます。"],function(c){var o="",B=[["石灰石","CaCO₃",c[0]+.3],["生石灰","CaO",c[0]+1.2],["消石灰","Ca(OH)₂",c[1]]];
 B.forEach(function(b,i){var x=24+i*262;o+=cd10(x,48,236,86,b[2])+tt(x+150,80,b[0],b[2]+.2,15,"nm")+tt(x+150,116,b[1],b[2]+.4,22,"hv");if(i<2)o+=tt(x+249,100,"→",b[2]+.6,24,"hv");
  if(i===0)o+=mMetal(x+16,68,58,48,"#D8D4C8",b[2]+.3,"blk");
  if(i===1)o+=mMetal(x+14,78,30,26,"#F6F6F2",b[2]+.3,"blk")+mMetal(x+44,86,30,24,"#F2F2EE",b[2]+.4,"blk");
  if(i===2)o+=mDish(x+46,122,66,null,b[2]+.3)+mPowder(x+46,118,48,"#F6F6F2",b[2]+.4,false);});
 o+=mStroke("M668 138 V154 H150 V138",c[1]+.8,2.2)+tt(400,176,"+ CO₂ (石灰水の白濁)",c[1]+1,14,"hv");
 o+=tt(400,200,"CaCO₃ → CaO + CO₂ (強熱)",c[0]+1.6,15,"nm")+tt(400,224,"CaO + H₂O → Ca(OH)₂ (発熱)",c[0]+2,15,"nm")+tt(400,254,"Ca(OH)₂ + CO₂ → CaCO₃ + H₂O",c[1]+1.4,17,"hv")+tt(400,288,"CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂ (溶ける)",c[2],17,"hv");return o;}),
MS("石こうと硫酸バリウム",["硫酸カルシウム二水和物を、石こうといいます。加熱すると、焼きセッコウになり、水を加えると、再び固まります。像やギプスに使われます。","硫酸バリウムは、水にも酸にも溶けず、X 線を通しにくいので、胃の X 線撮影の造影剤に使われます。バリウムイオンは有毒ですが、硫酸バリウムは溶けないので、安全です。"],function(c){var o="",B=[["石こう","CaSO₄・2H₂O",c[0]+.3],["焼きセッコウ","2CaSO₄・H₂O",c[0]+1.2],["再び固まる","CaSO₄・2H₂O",c[0]+2]];
 B.forEach(function(b,i){var x=24+i*262;o+=cd10(x,52,236,92,b[2])+tt(x+150,86,b[0],b[2]+.2,16,"nm")+tt(x+150,124,b[1],b[2]+.4,i===1?16:17,"hv");if(i<2)o+=tt(x+249,106,"→",b[2]+.6,24,"hv");
  if(i===0)o+=mCrys(x+36,104,30,"#F4F2EC",b[2]+.3,"rhomb")+mCrys(x+62,112,22,"#EFEDE6",b[2]+.4,"rhomb");
  if(i===1)o+=mDish(x+46,128,66,null,b[2]+.3)+mPowder(x+46,124,48,"#F6F6F2",b[2]+.4,false);
  if(i===2)o+=G(b[2]+.3,mX('<path d="M'+(x+20)+' 128 V84 Q'+(x+46)+' 66 '+(x+72)+' 84 V128 Z" style="fill:#F2F0EA;stroke:#000;stroke-opacity:.3"/><path d="M'+(x+30)+' 96 Q'+(x+46)+' 84 '+(x+62)+' 96" style="fill:none;stroke:#C8C4BA;stroke-width:2"/>'));});
 o+=tt(143,166,"加熱",c[0]+1.2,14,"hv")+tt(405,166,"+ 水",c[0]+2,14,"hv");
 o+=cd10(24,196,752,88,c[1]+.3)+tt(48,230,"BaSO₄",c[1]+.4,24,"hv","start")+tt(170,226,"水にも酸にも溶けない ・ X 線を通しにくい",c[1]+.6,17,"nm","start")+tt(170,258,"→ 胃の X 線撮影の造影剤 (安全)",c[1]+1.2,17,"hv","start")+mBeaker(690,208,58,64,"#F4F4F0",c[1]+.4,"",.25);return o;})
];
askAdd(M8,askT({"q": "石灰岩地帯の鍾乳洞は、二酸化炭素を含む水が石灰岩を溶かしてできる。|このときの反応式と、つらら石(鍾乳石)ができるしくみを答えよ。", "ans": "CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂", "ac": "答えは、炭酸カルシウムが、二酸化炭素を含む水と反応して、水に溶ける炭酸水素カルシウムになる反応です。洞窟の中で水から二酸化炭素が抜けると、逆向きに反応して、炭酸カルシウムが析出します。", "g": ["石灰岩:CaCO₃(水に溶けにくい)", "Ca(HCO₃)₂ は 水に溶ける"], "s": ["溶ける:CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂", "洞窟内:CO₂ が抜ける → 逆反応", "Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O", "→ CaCO₃ が析出して つらら石になる"], "think": 12}),7);
M8.push(MS("まとめ",["第 8 回のまとめです。","2 族元素は 2 価の陽イオンになり、Ca は橙赤、Sr は紅、Ba は黄緑の炎色反応を示します。","水酸化物は下ほど溶けやすく、硫酸塩は下ほど溶けにくくなります。","石灰石は、生石灰、消石灰、炭酸カルシウムと変化します。硫酸バリウムは、造影剤に使われます。"],function(c){var o="",R=[["2 族元素","2 価の陽イオン ・ 炎色: Ca 橙赤 / Sr 紅 / Ba 黄緑",c[1]],["溶解性","水酸化物は下ほど溶けやすい ・ 硫酸塩は下ほど溶けにくい",c[2]],["石灰石","CaCO₃ → CaO → Ca(OH)₂ → CaCO₃",c[3]],["BaSO₄","水にも酸にも溶けない ・ X 線造影剤",c[3]+1.6]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));
/* ========== 無機化学 第9回 アルミニウムと両性金属 ========== */
function mMix(a,b,k){var p=function(c,i){return parseInt(c.substr(1+i*2,2),16);},r=[0,1,2].map(function(i){return Math.round(p(a,i)*(1-k)+p(b,i)*k).toString(16).padStart(2,"0");});return "#"+r.join("");}
/* 試験管(中心 cx, 上端 y, 長さ h): 液色 col、濃さ op(0〜1)、ppt=true でゲル状の沈殿 */
function mTb(cx,y,h,col,op,t,ppt){var cc=op>=.7?col:mMix(col,"#E8F1F8",Math.max(0,.75-op));return mTube(cx-17,y,cc,t,"",h+17,34/(h+17),ppt?mMix(col,"#FFFFFF",.25):null,14,{pk:"gel",ph:Math.max(12,h*.45),sus:ppt?6:0});}
var M9=[
{d:6,caps:[[0,"無機化学の第9回は、アルミニウムと、両性金属です。"]],svg:title1("Al ・ Zn ・ Sn ・ Pb ・ 溶融塩電解")},
MS("アルミニウムの単体",["アルミニウムは、銀白色の軽い金属です。展性、延性が大きく、電気や熱をよく通します。","空気中では、表面に、緻密な酸化被膜ができて、内部を守ります。濃硝酸には、この被膜のため、溶けません。このような状態を、不動態といいます。鉄やニッケルも、不動態になります。"],function(c){var o="",R=[["性質",["銀白色の軽い金属","密度 2.7 g/cm³","展性 ・ 延性が大きい","電気 ・ 熱をよく通す"],c[0]+.3],["酸化被膜",["4Al + 3O₂ → 2Al₂O₃","表面に 緻密な被膜","内部を保護","人工的に厚く → アルマイト"],c[1]],["不動態",["濃硝酸には溶けない","表面の酸化被膜が保護","Al ・ Fe ・ Ni","(希硝酸には溶ける)"],c[1]+2]];
 R.forEach(function(r,i){var x=24+i*254;o+=cd10(x,48,244,236,r[2])+tt(x+122,84,r[0],r[2]+.2,20,"hv");r[1].forEach(function(s,j){o+=tt(x+122,134+j*38,s,r[2]+.5+j*.3,s.length>11?13:14,j===0?"hv":"nm");});});return o;}),
MS("両性金属",["アルミニウム、亜鉛、スズ、鉛は、酸とも、強塩基の水溶液とも反応して、水素を発生します。これらを、両性金属といいます。","強塩基との反応では、錯イオンができます。アルミニウムは、テトラヒドロキシドアルミン酸イオン、亜鉛は、テトラヒドロキシド亜鉛酸イオンになります。"],function(c){var o="";
 o+=tt(400,80,"両性金属 : Al ・ Zn ・ Sn ・ Pb",c[0]+.2,22,"hv");
 o+=cd10(24,104,376,180,c[0]+.5)+cd10(408,104,368,180,c[1]);
 o+=tt(212,138,"酸と反応 (H₂ 発生)",c[0]+.6,17,"hv")+tt(212,188,"2Al + 6HCl → 2AlCl₃ + 3H₂",c[0]+.9,16,"nm")+tt(212,236,"Zn + 2HCl → ZnCl₂ + H₂",c[0]+1.2,16,"nm")+mTube(350,150,"#E8F1F8",c[0]+.8,"",100,.3,null,14,{bub:7})+mMetal(354,222,26,14,"#C8CED6",c[0]+1,"foil");
 o+=tt(592,138,"強塩基と反応 (H₂ 発生)",c[1]+.2,17,"hv")+tt(592,174,"2Al + 2NaOH + 6H₂O",c[1]+.5,15,"nm")+tt(592,196,"→ 2Na[Al(OH)₄] + 3H₂",c[1]+.7,15,"hv")+tt(592,232,"Zn + 2NaOH + 2H₂O",c[1]+1.2,15,"nm")+tt(592,254,"→ Na₂[Zn(OH)₄] + H₂",c[1]+1.4,15,"hv")+mTube(718,150,"#E8F1F8",c[1]+.4,"",100,.3,null,14,{bub:7})+mMetal(722,222,26,14,"#C8CED6",c[1]+.6,"foil");return o;}),
MS("水酸化アルミニウム",["アルミニウムイオンに、水酸化ナトリウム水溶液を少し加えると、白色ゲル状の、水酸化アルミニウムが沈殿します。","さらに、水酸化ナトリウム水溶液を過剰に加えると、錯イオンになって、沈殿が溶けます。水酸化アルミニウムは、酸にも強塩基にも溶ける、両性水酸化物です。"],function(c){var o="";
 for(var i=0;i<3;i++)o+=cd10(24+i*254,48,244,236,c[0]+.3+i*.2);
 o+=mTb(146,84,120,"#9CCBEA",.3,c[0]+.5,false)+mTb(400,84,120,"#F4F0E6",.55,c[0]+1.2,true)+mTb(654,84,120,"#9CCBEA",.3,c[1]+.4,false);
 o+=tt(146,76,"Al³⁺ 水溶液",c[0]+.5,14,"hv")+tt(400,76,"NaOH を少量",c[0]+1.2,14,"hv")+tt(654,76,"NaOH を過剰に",c[1]+.4,14,"hv");
 o+=tt(146,246,"無色透明",c[0]+.7,14,"nm")+tt(400,236,"Al³⁺ + 3OH⁻",c[0]+1.4,14,"nm")+tt(400,260,"→ Al(OH)₃ ↓ 白色",c[0]+1.6,14,"hv")+tt(654,236,"Al(OH)₃ + OH⁻",c[1]+.6,14,"nm")+tt(654,260,"→ [Al(OH)₄]⁻ 溶ける",c[1]+.8,14,"hv");
 o+=pill13(110,296,580,"Al(OH)₃ は 酸にも 強塩基にも溶ける (両性水酸化物)",c[1]+1.2,14,OR13);return o;}),
MS("アルミニウムの製法",["アルミニウムは、ボーキサイトから、酸化アルミニウムを取り出し、溶融塩電解で、つくります。","酸化アルミニウムは融点が高いので、氷晶石を加えて、融点を下げて融かします。陰極では、アルミニウムイオンが還元されて、アルミニウムが析出します。","陽極の炭素は、酸素と反応して、少しずつ消耗します。"],function(c){var o="";
 o+=G(c[0]+.3,MDEF+mX('<rect x="42" y="104" width="376" height="164" rx="6" style="fill:#4A535E;stroke:#000;stroke-opacity:.4"/><rect x="52" y="112" width="356" height="148" style="fill:#1E2126"/><rect x="60" y="150" width="340" height="104" style="fill:#F08A2A;fill-opacity:.85"/><rect x="60" y="150" width="340" height="104" style="fill:url(#mgGs)"/><rect x="60" y="232" width="340" height="22" style="fill:#C8CED6"/><rect x="60" y="232" width="340" height="22" style="fill:url(#mgMt)"/>'));
 o+=G(c[1]+.2,mX('<rect x="126" y="72" width="52" height="134" rx="3" style="fill:#3A3E45;stroke:#000;stroke-opacity:.5"/><rect x="282" y="72" width="52" height="134" rx="3" style="fill:#3A3E45;stroke:#000;stroke-opacity:.5"/><rect x="132" y="76" width="8" height="126" style="fill:#fff;fill-opacity:.12"/><rect x="288" y="76" width="8" height="126" style="fill:#fff;fill-opacity:.12"/>'));
 o+=mBub(130,200,44,46,c[2],5)+mBub(286,200,44,46,c[2]+.3,5);
 o+=tt(152,64,"陽極 C (+)",c[1]+.4,13,"hv")+tt(308,64,"陽極 C (+)",c[1]+.4,13,"hv")+G(c[1]+.6,'<text x="230" y="186" text-anchor="middle" style="font-size:13px;font-weight:700;fill:rgb(40,20,8)">融解した氷晶石</text><text x="230" y="204" text-anchor="middle" style="font-size:13px;font-weight:700;fill:rgb(40,20,8)">+ Al₂O₃</text><text x="230" y="248" text-anchor="middle" style="font-size:14px;font-weight:700;fill:rgb(20,28,40)">Al (融解)</text>')+tt(230,290,"陰極 C (−) (槽の内側)",c[1]+.8,13,"nm");
 o+=cd10(440,52,336,232,c[0]+.5)+tt(608,86,"ボーキサイト → Al₂O₃",c[0]+.6,15,"nm")+tt(608,124,"氷晶石 Na₃AlF₆ を加え",c[1]+.2,15,"nm")+tt(608,148,"融点を下げる",c[1]+.4,15,"nm")+tt(608,188,"陰極: Al³⁺ + 3e⁻ → Al",c[1]+.9,16,"hv")+tt(608,232,"陽極: C + O²⁻ → CO + 2e⁻",c[2],16,"hv")+tt(608,262,"→ 炭素が消耗する",c[2]+.6,15,"nm");return o;}),
MS("亜鉛 ・ スズ ・ 鉛",["亜鉛は、鉄にめっきしたトタンに使われます。傷がついても、亜鉛が先に溶けるので、鉄は腐食しにくくなります。銅との合金は、黄銅です。","スズは、鉄にめっきしたブリキに使われます。傷がつくと、鉄が先に溶けるので、トタンとは反対に、腐食しやすくなります。","鉛のイオンは、塩化物、硫酸塩、クロム酸塩などが沈殿します。鉛は、鉛蓄電池の電極に使われます。"],function(c){var o="",R=[["Zn",["トタン","Fe に Zn めっき","傷つくと Zn が先に溶け","Fe は腐食しにくい","黄銅 = Cu + Zn"],c[0]],["Sn",["ブリキ","Fe に Sn めっき","傷つくと Fe が先に溶け","腐食しやすい","はんだ = Sn + Pb"],c[1]],["Pb",["Pb²⁺ の沈殿","PbCl₂ 白 (熱水に溶ける)","PbSO₄ 白 ・ PbS 黒","PbCrO₄ 黄","鉛蓄電池の電極"],c[2]]];
 R.forEach(function(r,i){var x=24+i*254;o+=cd10(x,48,244,236,r[2]+.2)+mMetal(x+26,62,48,36,["#B8C4CC","#D8DCE0","#7C838C"][i],r[2]+.3,"blk")+tt(x+122,90,r[0],r[2]+.3,30,"hv")+tt(x+122,122,r[1][0],r[2]+.5,16,"hv");for(var j=1;j<5;j++)o+=tt(x+122,154+(j-1)*30,r[1][j],r[2]+.7+j*.25,13,"nm");});return o;})
];
askAdd(M9,askT({"q": "2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂|Al 2.7 g を十分な NaOH 水溶液に溶かすと、H₂ は標準状態で何 L 発生するか。", "ans": "3.36 L", "ac": "答えは、3.36 L です。アルミニウム 2.7 g は 0.10 mol。反応式から、アルミニウム2 mol で水素3 mol なので、水素は 0.15 mol、かける 22.4 で 3.36 L です。", "g": ["Al = 27", "Al 2 mol → H₂ 3 mol"], "s": ["Al:2.7 g ÷ 27 = 0.10 mol", "H₂ = 0.10 × 3/2 = 0.15 mol", "0.15 × 22.4 L = 3.36 L", "→ 3.36 L"], "think": 12}),6);
M9.push(MS("まとめ",["第 9 回のまとめです。","両性金属は、Al、Zn、Sn、Pb で、酸にも強塩基にも溶けて、水素を発生します。","アルミニウムは、酸化被膜をもち、濃硝酸では不動態になります。製法は、氷晶石を加えた溶融塩電解です。","トタンは亜鉛、ブリキはスズのめっきです。傷がついたときの腐食のしかたが、反対になります。"],function(c){var o="",R=[["両性金属","Al ・ Zn ・ Sn ・ Pb : 酸 ・ 強塩基に溶けて H₂",c[1]],["Al","酸化被膜 ・ 不動態 (濃硝酸) ・ Al(OH)₃ は両性",c[2]],["Al の製法","氷晶石を加えた Al₂O₃ の溶融塩電解",c[2]+1.6],["めっき","トタン (Zn) は腐食しにくい ・ ブリキ (Sn) は腐食しやすい",c[3]]];
 R.forEach(function(r,i){var y=44+i*62;o+=cardR(24,y,752,52,r[2])+tt(40,y+33,r[0],r[2]+.2,17,"nm","start")+tt(190,y+32,r[1],r[2]+.5,15,"hv","start");});return o;}));

KW_M[1]=[
 ["周期表の区分",1,"金属・非金属、ハロゲン(17 族)、貴ガス(18 族)、アルカリ金属(1 族)、アルカリ土類金属(2 族)、遷移元素(3〜11 族)。"],
 ["金属と非金属の単体",2,"金属は金属結合で電気・熱をよく通す。非金属は分子が多く電気を通さない(黒鉛は例外)。"],
 ["典型元素と遷移元素",3,"典型元素: 1・2 族と 13〜18 族。遷移元素: 3〜12 族で有色のイオンが多い。"],
 ["気体の色",4,"F₂ 淡黄、Cl₂ 黄緑、O₃ 淡青、NO₂ 赤褐、I₂ 蒸気 紫。多くの気体は無色。"],
 ["無機化学の学び方",5,"単体・化合物・反応・検出の 4 つの視点で整理する。"],
 ["思考問題",6,"Na₂O・MgO・Al₂O₃・SiO₂・P₄O₁₀・SO₃ のうち、水と反応して強い塩基性を示すもの、強い酸性を示すもの、両性酸化物はどれか。 → Na₂O・SO₃・Al₂O₃"]
];
KW_M[2]=[
 ["ハロゲンの単体",1,"F₂ 淡黄色気体、Cl₂ 黄緑色気体、Br₂ 赤褐色液体、I₂ 黒紫色固体(昇華性)。"],
 ["酸化力と置換反応",2,"酸化力 F₂ > Cl₂ > Br₂ > I₂。2KBr + Cl₂ → 2KCl + Br₂。"],
 ["ハロゲン化水素",3,"HF だけ弱酸で沸点が高い(水素結合)。HF はガラスを溶かす。"],
 ["ハロゲン化銀",4,"AgCl 白、AgBr 淡黄、AgI 黄。AgF は可溶。感光性がある。"],
 ["塩素の性質",5,"Cl₂ + H₂O ⇌ HCl + HClO。HClO は殺菌・漂白に使う。"],
 ["貴ガス",6,"単原子分子で化合物をつくりにくい。沸点が非常に低い。"],
 ["水素",7,"最も軽い気体。Zn + H₂SO₄ → ZnSO₄ + H₂。燃えて水になる。"],
 ["思考問題",8,"①KBr 水溶液 + Cl₂ → 赤褐色 ②KI 水溶液 + Br₂ → 褐色③KCl 水溶液 + I₂ → 変化なし。Cl₂・Br₂・I₂ を酸化力の強い順に並べよ。 → Cl₂ > Br₂ > I₂"]
];
KW_M[3]=[
 ["酸素とオゾン",1,"O₂ と O₃ は同素体。3O₂ → 2O₃(紫外線・放電)。O₃ は強い酸化力で、KI デンプン紙を青変させる。"],
 ["硫黄の同素体",2,"斜方・単斜・ゴム状硫黄。斜方と単斜は S₈ の環状分子。約 96 ℃ で斜方 → 単斜、約 119 ℃ で融解。"],
 ["二酸化硫黄",3,"無色・刺激臭・有毒。還元剤としてはたらき、漂白作用がある。Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O。"],
 ["硫化水素",4,"無色・腐卵臭・有毒。FeS + H₂SO₄ → FeSO₄ + H₂S。CuS・PbS 黒、CdS 黄、ZnS 白。"],
 ["硫化水素と二酸化硫黄",5,"2H₂S + SO₂ → 3S + 2H₂O。H₂S は還元剤、SO₂ は酸化剤。"],
 ["硫酸の工業的製法",6,"接触法。S → SO₂ → SO₃(V₂O₅ 触媒)→ 発煙硫酸 → 希硫酸でうすめる。"],
 ["濃硫酸の性質",7,"吸湿性・脱水作用・不揮発性・酸化作用(熱濃硫酸)。水に濃硫酸を少しずつ加える。"],
 ["思考問題",8,"SO₂ を ①硫化水素水 ②ヨウ素溶液(褐色) にそれぞれ通じた。SO₂ は、それぞれ酸化剤・還元剤のどちらとして働くか。 → ①酸化剤 ②還元剤"]
];
KW_M[4]=[
 ["窒素とアンモニアの合成",1,"N₂ は空気の約 78 %。三重結合で安定。ハーバー・ボッシュ法: N₂ + 3H₂ ⇌ 2NH₃(Fe₃O₄ 触媒)。"],
 ["アンモニア",2,"無色・刺激臭・水に非常に溶けやすい弱塩基。2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O。噴水実験。"],
 ["アンモニアの検出",3,"濃塩酸で NH₄Cl の白煙。湿らせた赤色リトマス紙が青変。"],
 ["窒素酸化物",4,"NO は無色、NO₂ は赤褐色。希硝酸 + Cu → NO、濃硝酸 + Cu → NO₂。"],
 ["硝酸の工業的製法",5,"オストワルト法。NH₃ → NO → NO₂ → HNO₃(Pt 触媒)。"],
 ["硝酸の性質",6,"強酸で酸化力が強い。光で分解するため褐色びん。Fe・Al・Ni は濃硝酸で不動態。"],
 ["リン",7,"黄リン(P₄・猛毒・水中保存)と赤リン(毒性小・マッチ)。"],
 ["リンの化合物",8,"P₄O₁₀ は乾燥剤。P₄O₁₀ + 6H₂O → 4H₃PO₄。肥料の三要素は N・P・K。"],
 ["思考問題",9,"オストワルト法で、アンモニア 1.0 kg から硝酸は最大何 kg できるか。(NH₃ = 17、HNO₃ = 63) → 3.7 kg"]
];
KW_M[5]=[
 ["炭素の同素体",1,"ダイヤモンド・黒鉛・フラーレン・カーボンナノチューブ。ダイヤモンドは硬く電気を通さない。"],
 ["黒鉛の構造と性質",2,"平面の層状構造。層間は弱い力で軟らかい。自由に動く電子があり電気を通す。"],
 ["一酸化炭素",3,"無色無臭・有毒・還元性。HCOOH → CO + H₂O(濃硫酸)。青白い炎で燃える。"],
 ["二酸化炭素",4,"無色無臭・空気より重い・弱酸性。固体はドライアイス(昇華)。CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂。"],
 ["二酸化炭素と石灰水",5,"CO₂ で白濁(CaCO₃)。通し続けると Ca(HCO₃)₂ になって再び透明。"],
 ["ケイ素の単体",6,"半導体。ダイヤモンド型の共有結合の結晶。SiO₂ + 2C → Si + 2CO。"],
 ["二酸化ケイ素とケイ酸",7,"HF に溶ける。SiO₂ + 2NaOH → Na₂SiO₃ + H₂O(水ガラス)。塩酸でケイ酸、脱水でシリカゲル。"],
 ["ガラスとセラミックス",8,"ガラスは非晶質で融点がない。光ファイバーは高純度 SiO₂。"],
 ["思考問題",9,"ケイ酸ナトリウム水溶液に二酸化炭素を通じると、白色の沈殿が生じた。沈殿は何か。また、この反応が起こる理由を説明せよ。 → ケイ酸(炭酸のほうが強い酸)"]
];
KW_M[6]=[
 ["気体の発生装置",1,"固体の加熱は試験管の口を下げる。固体 + 液体は常温。加熱をともなう液体 + 固体もある。"],
 ["気体の捕集法",2,"水に溶けにくい → 水上置換。溶けやすく軽い → 上方置換、重い → 下方置換。"],
 ["気体の軽さと重さ",3,"空気の平均分子量は約 29。NH₃ だけが水に溶けやすく空気より軽い。"],
 ["乾燥剤",4,"濃硫酸・十酸化四リン: 酸性・中性。ソーダ石灰: 塩基性・中性。CaCl₂ と NH₃ は不可。濃硫酸は H₂S にも不可。"],
 ["気体のつくり方のまとめ",5,"H₂・O₂・CO₂・H₂S・NH₃・Cl₂・HCl・SO₂ の製法と捕集法。"],
 ["塩素の発生と精製",6,"MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂(加熱)。水 → 濃硫酸の順に通し、下方置換。"],
 ["思考問題",7,"塩化アンモニウムと水酸化カルシウムを加熱して NH₃ を得る。①試験管の口を少し下げる理由 ②捕集法 ③乾燥剤 を答えよ。 → ①水の逆流防止 ②上方置換 ③ソーダ石灰"]
];
KW_M[7]=[
 ["アルカリ金属の性質",1,"1族(H除く)。価電子1個、1価の陽イオン。やわらかく融点が低い。炎色: Li赤・Na黄・K赤紫。"],
 ["水との反応",2,"2Na + 2H₂O → 2NaOH + H₂。発熱し、水溶液は強塩基性。"],
 ["保存のしかた",3,"Na・K は灯油中。Li は灯油に浮くのでワセリン中。"],
 ["水酸化ナトリウム",4,"潮解性。CO₂ を吸収して Na₂CO₃ に。NaCl 水溶液の電気分解でつくる。"],
 ["アンモニアソーダ法",5,"NaCl + NH₃ + H₂O + CO₂ → NaHCO₃ + NH₄Cl。2NaHCO₃ → Na₂CO₃ + H₂O + CO₂。CO₂ は再利用。"],
 ["炭酸ナトリウムと炭酸水素ナトリウム",6,"Na₂CO₃: 溶けやすい・強塩基性・加熱で分解しない。NaHCO₃: 溶けにくい・弱塩基性・加熱で分解。"],
 ["思考問題",7,"アンモニアソーダ法で、炭酸ナトリウム 53 kg をつくるには、塩化ナトリウムは何 kg 必要か。(NaCl = 58.5、Na₂CO₃ = 106) → 58.5 kg"]
];
KW_M[8]=[
 ["2 族元素の性質",1,"価電子2個、2価の陽イオン。炎色: Ca橙赤・Sr紅・Ba黄緑。Be・Mgは炎色なし。"],
 ["水・酸素との反応",2,"Caは常温の水と反応。Mgは熱水。Mgは燃えてMgO、CO₂中でも燃える。"],
 ["水酸化物と硫酸塩の溶解性",3,"水酸化物は下ほど溶けやすい。硫酸塩は下ほど溶けにくい。"],
 ["Ca²⁺・Ba²⁺の沈殿",4,"CaCO₃白、BaSO₄白(酸に不溶)、BaCrO₄黄、CaSO₄微溶。"],
 ["石灰石の変化",5,"CaCO₃→CaO→Ca(OH)₂→CaCO₃。CO₂を通し続けるとCa(HCO₃)₂となり溶ける。"],
 ["石こうと硫酸バリウム",6,"CaSO₄・2H₂O→焼きセッコウ。BaSO₄はX線造影剤。"],
 ["思考問題",7,"石灰岩地帯の鍾乳洞は、二酸化炭素を含む水が石灰岩を溶かしてできる。このときの反応式と、つらら石(鍾乳石)ができるしくみを答えよ。 → CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂"]
];
KW_M[9]=[
 ["アルミニウムの単体",1,"軽い金属。酸化被膜。濃硝酸で不動態(Al・Fe・Ni)。"],
 ["両性金属",2,"Al・Zn・Sn・Pb は酸にも強塩基水溶液にも溶けて H₂。"],
 ["水酸化アルミニウム",3,"Al(OH)₃ 白色ゲル状沈殿。過剰の NaOH で [Al(OH)₄]⁻ となり溶ける。"],
 ["アルミニウムの製法",4,"ボーキサイト→Al₂O₃→氷晶石を加えて溶融塩電解。陽極の炭素が消耗。"],
 ["亜鉛・スズ・鉛",5,"トタン(Zn)は腐食しにくい、ブリキ(Sn)は傷で腐食しやすい。Pb²⁺ の沈殿。"],
 ["思考問題",6,"2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂Al 2.7 g を十分な NaOH 水溶液に溶かすと、H₂ は標準状態で何 L 発生するか。 → 3.36 L"]
];
KW_M[10]=[
 ["遷移元素の特徴",1,"3〜11族。最外殻電子1〜2個、隣と性質が似る。複数の酸化数、色つきイオン、錯イオン。"],
 ["鉄の単体と酸化物",2,"希酸に溶ける。濃硝酸で不動態。Fe₂O₃ 赤褐色、Fe₃O₄ 黒色。製鉄は CO による還元。"],
 ["鉄イオンの反応",3,"Fe²⁺ 淡緑・Fe³⁺ 黄褐。NaOH で Fe(OH)₂ 緑白・Fe(OH)₃ 赤褐。K₄[Fe(CN)₆] で濃青色沈殿、KSCN で血赤色。"],
 ["クロム",4,"CrO₄²⁻ 黄 ⇌ Cr₂O₇²⁻ 赤橙(酸性で赤橙)。Ag₂CrO₄ 赤褐、PbCrO₄ 黄、BaCrO₄ 黄。K₂Cr₂O₇ は酸化剤。"],
 ["マンガン",5,"MnO₄⁻ 赤紫は強い酸化剤。酸性で Mn²⁺、中性・塩基性で MnO₂ 褐色沈殿。"],
 ["思考問題",6,"FeSO₄ 水溶液 20 mL を、硫酸酸性で 0.020 mol/L の KMnO₄ 水溶液で滴定すると、10 mL で終点になった。Fe²⁺ の濃度は何 mol/L か。 → 0.050 mol/L"]
];
KW_M[11]=[
 ["銅・銀・金の単体",1,"11族。イオン化傾向が小さい。Cu・Ag は硝酸・熱濃硫酸に溶け、Au は王水にだけ溶ける。"],
 ["銅の化合物",2,"CuO 黒・Cu₂O 赤。Cu(OH)₂ 青白→加熱で CuO。CuSO₄・5H₂O 青⇄無水物 白。"],
 ["銅イオンとアンモニア水",3,"Cu(OH)₂ 青白沈殿。NH₃ 水過剰で [Cu(NH₃)₄]²⁺ 深青色。"],
 ["銅の電解精錬",4,"粗銅を陽極・純銅を陰極、CuSO₄ 水溶液。Au・Ag は陽極泥。"],
 ["銀の化合物",5,"AgCl 白・AgBr 淡黄・AgI 黄・Ag₂CrO₄ 赤褐。AgCl は NH₃ 水に溶け、感光性。"],
 ["思考問題",6,"Ag⁺ を含む水溶液に NaCl 水溶液を加えると白色沈殿が生じた。この沈殿はアンモニア水にも、チオ硫酸ナトリウム水溶液にも溶ける。それぞれ生じる錯イオンは? → [Ag(NH₃)₂]⁺・[Ag(S₂O₃)₂]³⁻"]
];
KW_M[12]=[
 ["配位結合と錯イオン",1,"配位子の非共有電子対を金属イオンと共有する結合。配位子の数が配位数。"],
 ["おもな配位子",2,"NH₃(アンミン)・H₂O(アクア)・OH⁻(ヒドロキシド)・CN⁻(シアニド)・Cl⁻(クロリド)・S₂O₃²⁻(チオスルファト)。"],
 ["配位数と立体構造",3,"2 直線形、4 正方形または正四面体、6 正八面体。"],
 ["錯イオンの名称",4,"配位子の数→配位子名→金属名(酸化数)。陰イオンは「〜酸イオン」。"],
 ["沈殿が溶ける組み合わせ",5,"NH₃水過剰: Cu²⁺・Zn²⁺・Ag⁺。NaOH過剰: Al³⁺・Zn²⁺・Sn²⁺・Pb²⁺。"],
 ["思考問題",6,"正八面体形の錯イオン [Co(NH₃)₄Cl₂]⁺ には、異性体が何種類あるか。Cl⁻ 2 個の位置関係から考えよ。 → 2 種類(シス・トランス)"]
];
KW_M[13]=[
 ["沈殿をつくる陰イオン",1,"Cl⁻: AgCl・PbCl₂ 白。SO₄²⁻: Ba・Pb・Ca 白。CO₃²⁻: Ca・Ba 白。CrO₄²⁻: Ag₂CrO₄ 赤褐・PbCrO₄・BaCrO₄ 黄。"],
 ["硫化物の沈殿",2,"酸性: CuS・PbS・Ag₂S 黒、CdS 黄。中性・塩基性: ZnS 白、FeS・NiS 黒、MnS 淡桃。"],
 ["金属イオンの系統分離",3,"HCl→AgCl、酸性 H₂S→CuS、HNO₃煮沸後 NH₃水→Fe(OH)₃、塩基性 H₂S→ZnS、(NH₄)₂CO₃→CaCO₃、Na⁺ は残る。"],
 ["思考問題",4,"Ag⁺・Cu²⁺・Fe³⁺・Ca²⁺ を含む水溶液に、①希塩酸 ②H₂S(酸性) ③煮沸後 HNO₃、過剰のアンモニア水 ④(NH₄)₂CO₃ の順に加えた。各段階の沈殿は? → AgCl・CuS・Fe(OH)₃・CaCO₃"]
];
KW_M[14]=[
 ["炎色反応",1,"Li赤・Na黄・K赤紫・Ca橙赤・Sr紅・Ba黄緑・Cu青緑。"],
 ["NaOH水溶液とNH₃水",2,"NaOH過剰で溶ける: Zn・Al・Pb。NH₃水過剰で溶ける: Ag・Cu・Zn。Fe・Mgは溶けない。"],
 ["確認反応",3,"Fe³⁺: KSCN で血赤色。Fe²⁺: K₃[Fe(CN)₆] で濃青。Cu²⁺: NH₃水過剰で深青。Ag⁺: Cl⁻で白。NH₄⁺: NaOH＋加熱で NH₃。"],
 ["思考問題",4,"ある水溶液は ①希塩酸で沈殿しない ②NaOH 水溶液を少量で白色沈殿、過剰で溶ける③アンモニア水を過剰に加えても白色沈殿が残る。Al³⁺・Zn²⁺・Pb²⁺ のどれか。 → Al³⁺"]
];
KW_M[15]=[
 ["水溶液の色",1,"Cu²⁺青・Fe²⁺淡緑・Fe³⁺黄褐・Ni²⁺緑・CrO₄²⁻黄・Cr₂O₇²⁻赤橙・MnO₄⁻赤紫。Zn²⁺・Al³⁺は無色。"],
 ["沈殿の色",2,"白が最多。黒: CuS・PbS・CuO。黄: PbCrO₄・BaCrO₄・AgI。赤褐: Fe(OH)₃・Ag₂CrO₄。"],
 ["気体の色とにおい",3,"Cl₂黄緑・F₂淡黄・NO₂赤褐・Br₂赤褐・I₂紫・O₃淡青。ほかは無色。"],
 ["特徴的な反応で整理",4,"NH₃水過剰で溶: Cu・Zn・Ag。NaOH過剰で溶: Zn・Al・Pb。酸に不溶: BaSO₄・AgCl・CuS。"],
 ["思考問題",5,"白色沈殿 X は塩酸に溶けて気体を発生し、白色沈殿 Y は塩酸に溶けない。X・Y は BaCO₃・BaSO₄ のどちらか。発生した気体は何か。 → X BaCO₃・Y BaSO₄・CO₂"]
];
KW_M[16]=[
 ["鉄の製造",1,"溶鉱炉。Fe₂O₃ + 3CO → 2Fe + 3CO₂。石灰石はスラグに。"],
 ["銑鉄・鋼・合金",2,"銑鉄 C約4%、転炉で C を減らして鋼(0.02〜2%)。ステンレス鋼・ジュラルミン・黄銅・青銅・はんだ・ニクロム。"],
 ["食塩水の電気分解",3,"陽イオン交換膜法。陽極 Cl₂、陰極 H₂ と NaOH。"],
 ["新しい合金",4,"水素吸蔵合金(ニッケル水素電池)・形状記憶合金・アモルファス合金・超伝導合金(リニア・MRI)。"],
 ["セラミックス",5,"金属以外の無機物質を高温で焼き固めた材料。ガラス・陶磁器(焼結)・セメント(コンクリート)。ファインセラミックス(Al₂O₃・Si₃N₄)。"],
 ["ガラス",6,"非晶質で決まった融点がない。ソーダ石灰ガラス(窓・瓶)・鉛ガラス(レンズ)・ホウケイ酸ガラス(理化学器具)・石英ガラス(光ファイバー)。"],
 ["工業的製法のまとめ",7,"NH₃ ハーバー・ボッシュ、HNO₃ オストワルト、H₂SO₄ 接触法、Na₂CO₃ アンモニアソーダ、Al 溶融塩電解、Cu 電解精錬。"],
 ["思考問題",8,"接触法で、硫黄 32 kg から、質量パーセント濃度 98 % の硫酸は最大何 kg できるか。(S = 32、H₂SO₄ = 98) → 100 kg"]
];
KW_M[17]=[
 ["推定の手がかり",1,"色・溶解性・気体の発生・炎色反応を組み合わせて候補を絞る。"],
 ["例題1 水溶液の推定",2,"色で Cu²⁺(青)・Fe³⁺(黄褐)、希塩酸で AgCl 白 → Ag⁺、残りは Zn²⁺。"],
 ["例題2 気体の推定",3,"無色・刺激臭・水に溶けて塩基性・濃塩酸で白煙 → NH₃。"],
 ["例題3 白色粉末の推定",4,"水に溶けない→CaCO₃。塩酸で気体なし→NaCl。加熱で CO₂ → NaHCO₃、残りは Na₂CO₃。"],
 ["思考問題",5,"金属 X は ①希塩酸に溶けて H₂ を発生 ②NaOH 水溶液にも溶けて H₂ を発生③X のイオンにアンモニア水を過剰に加えると無色の溶液になる。X は何か。 → Zn"]
];
KW_M["補12"]=[
 ["単座配位子と多座配位子",1,"NH₃ は 1 か所で結合する単座配位子。エチレンジアミンは 2 か所でつかむ多座配位子。"],
 ["キレート",1,"多座配位子が金属イオンを、はさむように何か所もでつかんでできた錯体。"],
 ["EDTA",2,"エチレンジアミン四酢酸。N 2 個と、カルボキシ基の O 4 個の、6 か所で金属イオンを包みこむ。"],
 ["キレートの安定性",3,"1 か所はずれても、ほかの結合が残るので離れにくい。単座配位子の錯体より安定。"],
 ["キレート滴定",4,"EDTA の標準溶液で、Ca²⁺ や Mg²⁺ などの金属イオンの量を求める滴定。"],
 ["EBT(エリオクロムブラック T)",4,"キレート滴定の指示薬。金属イオンと結びつくと赤、終点で離れて青。"],
 ["1 : 1 で結合",5,"EDTA と金属イオンは価数によらず 1 : 1。滴下した EDTA の mol = 金属イオンの mol。"],
 ["水の硬度",5,"Ca²⁺・Mg²⁺ の量を CaCO₃ の質量に換算し、1 L あたりの mg で表す。"],
 ["ヘモグロビン・クロロフィル",6,"体の中や植物のキレート。ヘモグロビンは Fe²⁺、クロロフィルは Mg²⁺ をつかむ。"]
];

BOOKS[2].vid={1:M1,2:M2,3:M3,4:M4,5:M5,6:M6,7:M7,8:M8,9:M9,10:M10,11:M11,12:M12,"補12":M12S,13:M13,14:M14,15:M15,16:M16,17:M17};
/* ========== 無機化学の資料(章の「この章を再生」の下) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var CD={"白":"#F4F4F0","黒":"#222","褐":"#8B5A2B","赤褐":"#A0422A","黄":"#F2D12E","青白":"#9CC8EE","青緑":"#3FA59A","深青":"#2A5BD0","淡赤":"#F2B5C0","緑白":"#BFD9B5","無色":"#FFFFFF","淡緑":"#9BD08A","青紫":"#5B4FC8","赤":"#D33"};
function dot(c){return '<span class="cd" style="background:'+(CD[c]||"#ccc")+';box-shadow:0 0 0 1px #9AA1AC"></span>';}
/* 「AgCl 白」→ 色の丸つき */
function PC(x){if(!x||x==="−")return '<span style="color:#999">−</span>';return x.split("|").map(function(p){var m=p.match(/^(.*) (白|黒|褐|赤褐|黄|青白|青緑|深青|淡赤|緑白|無色|淡緑|青紫|赤)(.*)$/);return m?m[1]+' '+dot(m[2])+m[2]+m[3]:p;}).join("<br>");}

/* ---------- 1 工業的製法 ---------- */
function flow(st,col){/* st: [物質, 矢印の上, 物質, ...] */var n=Math.ceil(st.length/2),bw=118,gap=(720-n*bw)/(n-1||1),s="",i;
 for(i=0;i<n;i++){var x=i*(bw+gap),t=st[i*2];s+=rc(x,26,bw,40,col+"22",col,10)+tx(x+bw/2,51,t,t.length>10?11:13,0,0,1);
  if(i<n-1){var a=st[i*2+1],x1=x+bw+3,x2=x+bw+gap-5;s+='<line x1="'+x1+'" y1="46" x2="'+x2+'" y2="46" stroke="currentColor" stroke-opacity=".6" stroke-width="2" marker-end="url(#shar)"/>';
   a.split("|").forEach(function(l,k,arr){s+=tx((x1+x2)/2,40-(arr.length-1-k)*12,l,10.5,0,"currentColor",1);});}}
 return SF(720,72,s);}
var IND=[
 ["ハーバー・ボッシュ法","アンモニア NH₃","#3F7FD0",["N₂ + H₂","Fe₃O₄ が主成分の触媒|高温・高圧","NH₃"],"N₂ + 3H₂ ⇄ 2NH₃","触媒: 四酸化三鉄 Fe₃O₄ が主成分 ・ 約 500 ℃ ・ 約 2×10⁷〜3×10⁷ Pa。発熱反応なので、低温ほど NH₃ が多くなるが、反応を速くするため高温にする。"],
 ["オストワルト法","硝酸 HNO₃","#2AA198",["NH₃","O₂ ・ Pt 触媒|約 800 ℃","NO","O₂","NO₂","H₂O","HNO₃"],"4NH₃ + 5O₂ → 4NO + 6H₂O|2NO + O₂ → 2NO₂|3NO₂ + H₂O → 2HNO₃ + NO","まとめると NH₃ + 2O₂ → HNO₃ + H₂O。最後にできた NO は、また NO₂ にもどして使う。"],
 ["接触法","硫酸 H₂SO₄","#C9A227",["S","O₂","SO₂","O₂ ・ V₂O₅ 触媒","SO₃","濃硫酸に吸収|→ 発煙硫酸","H₂SO₄"],"S + O₂ → SO₂|2SO₂ + O₂ → 2SO₃|SO₃ + H₂O → H₂SO₄","触媒: 酸化バナジウム(Ⅴ) V₂O₅。SO₃ は水に直接吸収させると霧になるので、濃硫酸に吸収させて発煙硫酸にし、希硫酸でうすめる。"],
 ["アンモニアソーダ法(ソルベー法)","炭酸ナトリウム Na₂CO₃","#E8793B",["NaCl 飽和水溶液","NH₃ → CO₂","NaHCO₃(沈殿)","加熱","Na₂CO₃"],"NaCl + H₂O + NH₃ + CO₂ → NaHCO₃ + NH₄Cl|2NaHCO₃ → Na₂CO₃ + H₂O + CO₂|CaCO₃ → CaO + CO₂|CaO + H₂O → Ca(OH)₂|2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃","溶けにくい NaHCO₃ を沈殿させる。CO₂ は石灰石から、NH₃ は回収して再利用。全体では 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂。"],
 ["イオン交換膜法","水酸化ナトリウム NaOH ・ 塩素 Cl₂","#8A6FD0",["NaCl 水溶液","電気分解|(陽イオン交換膜)","NaOH ・ Cl₂ ・ H₂"],"陽極: 2Cl⁻ → Cl₂ + 2e⁻|陰極: 2H₂O + 2e⁻ → H₂ + 2OH⁻|全体: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂","陽イオン交換膜は Na⁺ だけを通すので、陰極側に純度の高い NaOH ができる。"],
 ["溶鉱炉(高炉)","鉄 Fe(銑鉄)","#A0422A",["鉄鉱石 Fe₂O₃","コークス C → CO|で還元","Fe₃O₄ → FeO","CO","Fe(銑鉄)","転炉で O₂","鋼"],"Fe₂O₃ + 3CO → 2Fe + 3CO₂(段階的に Fe₃O₄・FeO を経る)","石灰石 CaCO₃ はスラグ(不純物)をつくる。銑鉄は C を約 4 % 含みもろい。転炉で O₂ を吹きこみ C を減らすと、ねばり強い鋼になる。"],
 ["溶融塩電解(ホール・エルー法)","アルミニウム Al","#5A6B7A",["ボーキサイト","NaOH で溶かす|→ 精製","Al₂O₃(アルミナ)","氷晶石と融解|電気分解","Al"],"陰極: Al³⁺ + 3e⁻ → Al|陽極: C + O²⁻ → CO + 2e⁻ ・ C + 2O²⁻ → CO₂ + 4e⁻","Al はイオン化傾向が大きく、水溶液の電気分解では得られない。融点の高い Al₂O₃ を、氷晶石 Na₃AlF₆ に溶かして約 1000 ℃ で電気分解する。陽極の炭素は消耗する。"],
 ["電解精錬","銅 Cu(純銅)","#D98B4C",["粗銅(陽極)","CuSO₄ 水溶液|電気分解","純銅(陰極)"],"陽極: Cu → Cu²⁺ + 2e⁻|陰極: Cu²⁺ + 2e⁻ → Cu","粗銅中の Ag・Au は溶けずに陽極の下にたまる(陽極泥)。Zn・Fe などは溶けて水溶液に残る。"],
 ["ケイ素の製法","ケイ素 Si","#6D5BD0",["ケイ砂 SiO₂","コークス C|電気炉で強熱","Si"],"SiO₂ + 2C → Si + 2CO","半導体や太陽電池の材料。"]];
var indHtml='<p class="shn" style="margin-top:0">流れ図の矢印の上は、加えるもの・条件。</p>'+IND.map(function(p){return '<h4 style="--c:'+p[2]+'">'+p[0]+' ― '+p[1]+'</h4>'+flow(p[3],p[2])+SHT2(p[2],{},["反応式","ポイント"],[[p[4].split("|").join("<br>"),p[5]]]);}).join("");

/* ---------- 2 沈殿の生成一覧 ---------- */
var PPT=[
 ["Ag⁺","AgCl 白","−","Ag₂S 黒","Ag₂S 黒","Ag₂O 褐 → 溶けない","Ag₂O 褐 → 溶ける(無色の [Ag(NH₃)₂]⁺)","Ag₂CrO₄ 赤褐","Ag₂CO₃ 白"],
 ["Pb²⁺","PbCl₂ 白(熱水に溶ける)","PbSO₄ 白","PbS 黒","PbS 黒","Pb(OH)₂ 白 → 溶ける","Pb(OH)₂ 白 → 溶けない","PbCrO₄ 黄","PbCO₃ 白"],
 ["Cu²⁺","−","−","CuS 黒","CuS 黒","Cu(OH)₂ 青白 → 溶けない","Cu(OH)₂ 青白 → 溶ける(深青 [Cu(NH₃)₄]²⁺)","−","CuCO₃ 青緑"],
 ["Fe³⁺","−","−","−(Fe²⁺ に還元され S が白濁)","FeS 黒","Fe(OH)₃ 赤褐 → 溶けない","Fe(OH)₃ 赤褐 → 溶けない","−","−"],
 ["Fe²⁺","−","−","−","FeS 黒","Fe(OH)₂ 緑白 → 溶けない","Fe(OH)₂ 緑白 → 溶けない","−","FeCO₃ 白"],
 ["Al³⁺","−","−","−","Al(OH)₃ 白","Al(OH)₃ 白 → 溶ける","Al(OH)₃ 白 → 溶けない","−","−"],
 ["Zn²⁺","−","−","−","ZnS 白","Zn(OH)₂ 白 → 溶ける","Zn(OH)₂ 白 → 溶ける(無色 [Zn(NH₃)₄]²⁺)","−","ZnCO₃ 白"],
 ["Ni²⁺","−","−","−","NiS 黒","Ni(OH)₂ 淡緑 → 溶けない","Ni(OH)₂ 淡緑 → 溶ける(青紫)","−","−"],
 ["Mn²⁺","−","−","−","MnS 淡赤","Mn(OH)₂ 白 → 溶けない","Mn(OH)₂ 白 → 溶けない","−","MnCO₃ 白"],
 ["Ba²⁺","−","BaSO₄ 白","−","−","−","−","BaCrO₄ 黄","BaCO₃ 白"],
 ["Ca²⁺","−","CaSO₄ 白(少し溶ける)","−","−","−","−","−","CaCO₃ 白"],
 ["Na⁺ ・ K⁺","−","−","−","−","−","−","−","−"]];
var pptHtml='<p class="shn" style="margin-top:0">沈殿の化学式と色。NaOH・NH₃ は「少量で沈殿 → 過剰に加えると」の順。</p>'+SHT2("#3F7FD0",{},["イオン","Cl⁻(塩酸)","SO₄²⁻(希硫酸)","H₂S(酸性)","H₂S(中性・塩基性)","NaOH 少量 → 過剰","NH₃ 少量 → 過剰","CrO₄²⁻","CO₃²⁻"],PPT.map(function(r){return [r[0]].concat(r.slice(1).map(PC));}))+
 '<p class="shn">黒い硫化物: Ag₂S・PbS・CuS・FeS・NiS(白は ZnS、淡赤は MnS)。酸性でも沈殿するのは、イオン化傾向の小さい Ag⁺・Pb²⁺・Cu²⁺(Sn²⁺・Hg²⁺ も)。<br>NaOH 過剰で溶ける = 両性(Al・Zn・Pb・Sn) ・ NH₃ 過剰で溶ける = アンミン錯イオン(Ag・Cu・Zn・Ni)。</p>';

/* ---------- 3 系統分離の流れ ---------- */
var sepHtml=SHT2("#8A6FD0",{},["順","加えるもの","沈殿する(分けられる)","ろ液に残る"],[
 ["①","希塩酸 HCl","AgCl 白 ・ PbCl₂ 白(熱水で PbCl₂ だけ溶ける)","そのほか"],
 ["②","H₂S(酸性のまま)","CuS 黒(ほかに HgS・CdS など)","そのほか"],
 ["③","煮沸して H₂S を除く → 希硝酸で Fe²⁺ を Fe³⁺ に → NH₃ 水を過剰","Fe(OH)₃ 赤褐 ・ Al(OH)₃ 白(NaOH 過剰で Al(OH)₃ だけ溶ける)","Zn²⁺(錯イオン)など"],
 ["④","H₂S(塩基性)","ZnS 白(ほかに NiS・MnS)","そのほか"],
 ["⑤","(NH₄)₂CO₃","BaCO₃ 白 ・ CaCO₃ 白(溶かして K₂CrO₄ で BaCrO₄ 黄)","Na⁺・K⁺(炎色反応で確認)"]]);

/* ---------- 4 沈殿分離ミニゲーム ---------- */
var IONS={Ag:["Ag⁺","#B8C0C8"],Pb:["Pb²⁺","#7A8691"],Cu:["Cu²⁺","#3D8FE0"],Fe:["Fe³⁺","#C8743A"],Al:["Al³⁺","#A0A8B8"],Zn:["Zn²⁺","#8C9BAA"],Ba:["Ba²⁺","#7FB86A"],Ca:["Ca²⁺","#E0703A"],Na:["Na⁺","#E8C33A"]};
var PF={Ag:{Cl:["AgCl","白"],S:["Ag₂S","黒"],OH:["Ag₂O","褐"],CrO4:["Ag₂CrO₄","赤褐"],CO3:["Ag₂CO₃","白"]},Pb:{Cl:["PbCl₂","白"],SO4:["PbSO₄","白"],S:["PbS","黒"],OH:["Pb(OH)₂","白"],CrO4:["PbCrO₄","黄"],CO3:["PbCO₃","白"]},
 Cu:{S:["CuS","黒"],OH:["Cu(OH)₂","青白"],CO3:["CuCO₃","青緑"]},Fe:{S:["FeS","黒"],OH:["Fe(OH)₃","赤褐"],CO3:["Fe(OH)₃","赤褐"]},Al:{OH:["Al(OH)₃","白"],CO3:["Al(OH)₃","白"]},
 Zn:{S:["ZnS","白"],OH:["Zn(OH)₂","白"],CO3:["ZnCO₃","白"]},Ba:{SO4:["BaSO₄","白"],CrO4:["BaCrO₄","黄"],CO3:["BaCO₃","白"]},Ca:{SO4:["CaSO₄","白"],CO3:["CaCO₃","白"]}};
/* ろ液(溶液)に加えるもの: 沈殿するイオンと、その形 */
var RS=[["希塩酸 HCl",{Ag:"Cl",Pb:"Cl"}],["希硫酸 H₂SO₄",{Pb:"SO4",Ba:"SO4",Ca:"SO4"}],["H₂S(酸性)",{Ag:"S",Pb:"S",Cu:"S"}],["NH₃ 水(過剰)",{Fe:"OH",Al:"OH",Pb:"OH"}],["NaOH 水溶液(過剰)",{Fe:"OH",Cu:"OH",Ag:"OH"}],
 ["H₂S(塩基性)",{Ag:"S",Pb:"S",Cu:"S",Fe:"S",Zn:"S",Al:"OH"}],["K₂CrO₄",{Ag:"CrO4",Pb:"CrO4",Ba:"CrO4"}],["(NH₄)₂CO₃",{Ag:"CO3",Pb:"CO3",Cu:"CO3",Fe:"CO3",Al:"CO3",Zn:"CO3",Ba:"CO3",Ca:"CO3"}]];
/* 沈殿に加えるもの: 溶けるイオン(形の条件つき) */
var RP=[["熱水",function(i,f){return i==="Pb"&&f==="Cl";},"PbCl₂ は熱水に溶ける"],["NH₃ 水(過剰)",function(i,f){return (i==="Ag"&&(f==="Cl"||f==="OH"))||((i==="Cu"||i==="Zn")&&f==="OH");},"アンミン錯イオンになって溶ける"],
 ["NaOH 水溶液(過剰)",function(i,f){return (i==="Al"||i==="Zn"||i==="Pb")&&f==="OH";},"両性: ヒドロキシド錯イオンになって溶ける"],["希塩酸",function(i,f){return (f==="OH"||f==="CO3")&&i!=="Ag"&&i!=="Pb";},"水酸化物・炭酸塩が溶ける(Ag・Pb は塩化物になって残る)"]];
window.__sg={lv:1,
 nw:function(lv){if(lv)this.lv=lv;var pool=["Ag","Pb","Cu","Fe","Al","Zn","Ba","Ca","Na"],n=this.lv+2,i,j,x;for(i=pool.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=pool[i];pool[i]=pool[j];pool[j]=x;}
  var pick=pool.slice(0,n),ord=["Ag","Pb","Cu","Fe","Al","Zn","Ba","Ca","Na"];pick.sort(function(a,b){return ord.indexOf(a)-ord.indexOf(b);});
  this.C=[{k:"sol",ions:pick.map(function(i){return [i,null];})}];this.sel=0;this.hist=[];this.msg="容器を選んで、加えるものを押そう。";this.steps=0;},
 snap:function(){return JSON.stringify([this.C,this.sel,this.steps,this.msg]);},
 un:function(){if(!this.hist.length)return;var a=JSON.parse(this.hist.pop());this.C=a[0];this.sel=a[1];this.steps=a[2];this.msg="1つ前にもどしました。";this.draw();},
 act:function(r){var c=this.C[this.sel],self=this;if(!c)return;this.hist.push(this.snap());var pr=[],rest=[],t;
  if(c.k==="sol"){t=RS[r];c.ions.forEach(function(q){var f=t[1][q[0]];if(f)pr.push([q[0],f]);else rest.push([q[0],null]);});
   if(!pr.length){this.hist.pop();this.msg=t[0]+" を加えても、沈殿はできない。";this.draw();return;}
   this.steps++;var nm=pr.map(function(q){var p=PF[q[0]][q[1]];return p[0]+"("+p[1]+")";}).join("・");
   this.C.splice(this.sel,1,{k:"ppt",ions:pr,by:t[0]});if(rest.length)this.C.splice(this.sel+1,0,{k:"sol",ions:rest,by:"ろ液"});
   this.msg=t[0]+" → "+nm+" が沈殿。ろ過して分けた。";}
  else{t=RP[r];c.ions.forEach(function(q){if(t[1](q[0],q[1]))rest.push([q[0],null]);else pr.push(q);});
   if(!rest.length){this.hist.pop();this.msg=t[0]+" では、この沈殿は溶けない。";this.draw();return;}
   this.steps++;this.C.splice(this.sel,1);if(pr.length)this.C.splice(this.sel,0,{k:"ppt",ions:pr,by:c.by});this.C.splice(this.sel+(pr.length?1:0),0,{k:"sol",ions:rest,by:t[0]+" に溶けた"});
   this.msg=t[0]+" → "+rest.map(function(q){return IONS[q[0]][0];}).join("・")+" が溶けた("+t[2]+")。";}
  var mi=-1;this.C.forEach(function(x,i){if(x.ions.length>1&&mi<0)mi=i;});this.sel=mi<0?0:mi;this.draw();},
 done:function(){return this.C.every(function(c){return c.ions.length===1;});},
 card:function(c,i){var on=i===this.sel,h='<button class="sgc'+(on?' on':'')+(c.ions.length===1?' one':'')+'" onclick="__sg.sel='+i+';__sg.msg=\'\';__sg.draw()">';
  if(c.k==="sol"){var col=c.ions.length===1&&c.ions[0][0]==="Cu"?"#7FB6F0":"#CFE6F7";h+='<svg viewBox="0 0 60 60" width="54" height="54"><path d="M10 8 V50 Q10 56 16 56 H44 Q50 56 50 50 V8" fill="none" stroke="#8AA3B8" stroke-width="2.4"/><rect x="11.5" y="24" width="37" height="30" rx="4" fill="'+col+'" opacity=".85"/></svg><span class="sgk">溶液</span>';}
  else{var p=PF[c.ions[0][0]][c.ions[0][1]];h+='<svg viewBox="0 0 60 60" width="54" height="54"><path d="M8 12 L52 12 L30 50 Z" fill="#F6F2E6" stroke="#B8A27A" stroke-width="2"/>'+c.ions.map(function(q,k){var pp=PF[q[0]][q[1]];return '<circle cx="'+(22+k*9)+'" cy="'+(22+(k%2)*6)+'" r="6" fill="'+(CD[pp[1]]||"#ccc")+'" stroke="#666" stroke-width=".8"/>';}).join("")+'</svg><span class="sgk">沈殿</span>';}
  h+='<span class="sgi">'+c.ions.map(function(q){var t=IONS[q[0]][0];if(q[1]){var p=PF[q[0]][q[1]];t=p[0]+'<small> '+p[1]+'</small>';}return '<b>'+t+'</b>';}).join(" ")+'</span>';
  if(c.ions.length===1)h+='<span class="sgok">分離 ✓</span>';
  return h+'</button>';},
 box:function(){var self=this,c=this.C[this.sel],h='<div class="sglv">'+[1,2,3,4,5,6,7].map(function(l){return '<button class="sgl'+(l===self.lv?' on':'')+'" onclick="__sg.nw('+l+');__sg.draw()">Lv'+l+'<small>'+(l+2)+'種</small></button>';}).join("")+'</div>';
  h+='<div class="sgtop">金属イオンを1種類ずつに分けよう。<span>操作 <b>'+this.steps+'</b> 回</span></div><div class="sggrid">'+this.C.map(function(c,i){return self.card(c,i);}).join("")+'</div>';
  if(this.done()){h+='<div class="sgwin">クリア! '+this.steps+' 回の操作ですべて分離できた</div><div class="sgbt"><button class="sgb" onclick="__sg.nw('+Math.min(7,this.lv+1)+');__sg.draw()">'+(this.lv<7?'次のレベルへ':'もう一度')+'</button><button class="sgu" onclick="__sg.nw();__sg.draw()">同じレベルで別の問題</button></div>';return h;}
  h+='<p class="sgmsg">'+this.msg+'</p>';
  if(c){var L=c.k==="sol"?RS:RP;h+='<div class="sgh">'+(c.k==="sol"?"選んだ溶液に加える":"選んだ沈殿に加える")+'</div><div class="sgr">'+L.map(function(r,i){return '<button class="sgrb" onclick="__sg.act('+i+')">'+r[0]+'</button>';}).join("")+'</div>';}
  h+='<div class="sgbt"><button class="sgu" onclick="__sg.un()">1つもどす</button><button class="sgu" onclick="__sg.nw();__sg.draw()">はじめから</button></div>';
  return h;},
 draw:function(){var e=document.getElementById("sgbox");if(e)e.innerHTML=this.box();}};
var SGCSS='<style>.sglv{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:10px}.sgl{font:inherit;font-weight:800;font-size:14px;padding:6px 10px;border-radius:10px;border:1.5px solid #8A94A0;background:#fff;color:#333;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.2}.sgl small{font-weight:500;font-size:11px}.sgl.on{background:#3F7FD0;border-color:#3F7FD0;color:#fff}.sgtop{display:flex;justify-content:space-between;font-size:15px;font-weight:700;margin-bottom:8px}.sggrid{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.sgc{font:inherit;color:#222;min-width:150px;max-width:260px;padding:8px 10px;border-radius:12px;border:2px solid #C8CDD3;background:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}.sgc.on{border-color:#E8793B;box-shadow:0 0 0 3px rgba(232,121,59,.25)}.sgc.one{border-color:#3FA57A;background:#EEF8F2}.sgc.one.on{border-color:#E8793B}.sgk{font-size:12px;color:#666}.sgi{font-size:15px;text-align:center}.sgi b{margin:0 3px;white-space:nowrap}.sgi small{font-weight:500;font-size:11px;color:#666}.sgok{font-size:12px;font-weight:800;color:#2E8B57}.sgmsg{text-align:center;margin:12px 0 6px;font-size:15px;color:#333;background:#F4F6F8;border-radius:10px;padding:8px}.sgh{text-align:center;font-weight:800;font-size:14px;color:#E8793B;margin:6px 0}.sgr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.sgrb{font:inherit;font-size:14px;padding:8px 12px;border-radius:10px;border:1.5px solid #3F7FD0;background:#fff;color:#1F4F9A;cursor:pointer}.sgrb:hover{background:#E8F0FC}.sgbt{display:flex;gap:8px;justify-content:center;margin-top:12px}.sgu{font:inherit;font-size:13px;padding:6px 14px;border-radius:99px;border:1.5px solid #8A94A0;background:#fff;color:#444;cursor:pointer}.sgb{font:inherit;font-weight:800;font-size:15px;padding:9px 24px;border-radius:99px;border:0;background:#3FA57A;color:#fff;cursor:pointer}.sgwin{text-align:center;font-size:20px;font-weight:800;color:#2E8B57;margin-top:14px}</style>';
function sgHtml(){__sg.nw(__sg.lv||1);return SGCSS+'<p class="shn" style="margin-top:0">容器(溶液・沈殿)を選んで、加えるものを押す。沈殿はろ過して分けられる。沈殿にも試薬を加えて溶かし分けられる。すべての容器が1種類のイオンになればクリア。レベルが上がるたびに金属イオンが1種類ふえる。</p><div id="sgbox">'+__sg.box()+'</div>';}

SH["金属イオンの分離と確認"]=[
 {t:"沈殿の生成一覧",sub:"第13〜15回",c:"#3F7FD0",html:pptHtml},
 {t:"系統分離の流れ",sub:"第13回で紹介",c:"#8A6FD0",html:sepHtml},
 {t:"沈殿分離ミニゲーム",sub:"Lv1〜7 ・ 金属イオンを分けよう",c:"#E8793B",html:""}];
(function(){var x=SH["金属イオンの分離と確認"][2];delete x.html;Object.defineProperty(x,"html",{get:function(){return sgHtml();},enumerable:true});})();
})();

/* ========== 無機化学: 工業的製法(1つずつ・動く装置図) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var W=760,H=330;
var ST={g:"☁",l:"💧",aq:"💧",s:"□"};
/* ---- 部品 ---- */
var DEF='<defs>'+
 '<linearGradient id="ipSt" x1="0" x2="1"><stop offset="0" stop-color="#55606C"/><stop offset=".3" stop-color="#C9D2DB"/><stop offset=".55" stop-color="#97A3AF"/><stop offset="1" stop-color="#46505B"/></linearGradient>'+
 '<linearGradient id="ipBr" x1="0" x2="1"><stop offset="0" stop-color="#6E3524"/><stop offset=".4" stop-color="#B0583A"/><stop offset="1" stop-color="#5A2A1C"/></linearGradient>'+
 '<linearGradient id="ipMolt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".5" stop-color="#FF9A2E"/><stop offset="1" stop-color="#D2481A"/></linearGradient>'+
 '<linearGradient id="ipAl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F2F5F8"/><stop offset="1" stop-color="#9AA6B2"/></linearGradient>'+
 '<radialGradient id="ipFire" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".5" stop-color="#FF9A2E" stop-opacity=".9"/><stop offset="1" stop-color="#D2481A" stop-opacity="0"/></radialGradient>'+
 '<pattern id="ipPk" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="#C9B48A" stroke="#7A6A4A" stroke-width=".6"/></pattern>'+
 '<pattern id="ipCat" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2.6" fill="#3A3A40" stroke="#888" stroke-width=".5"/></pattern>'+
 '<pattern id="ipMesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" stroke="#E8E2C8" stroke-width=".9"/></pattern>'+
 '<pattern id="ipBk" width="16" height="9" patternUnits="userSpaceOnUse"><rect width="16" height="9" fill="#8E4630"/><path d="M0 0.5H16M0 4.5H16M8 0.5V4.5M0 4.5V8.5M16 4.5V8.5" stroke="#4A2214" stroke-width="1"/></pattern>'+
 '<pattern id="ipTray" width="10" height="24" patternUnits="userSpaceOnUse"><path d="M0 22H10" stroke="#3A4450" stroke-width="2"/><path d="M3 22v-3h4v3" fill="#55606C"/></pattern>'+
 '<linearGradient id="ipDome" x1="0" x2="1"><stop offset="0" stop-color="#4A5560"/><stop offset=".35" stop-color="#D5DCE3"/><stop offset=".6" stop-color="#9AA6B2"/><stop offset="1" stop-color="#3E4852"/></linearGradient>'+
 '<marker id="ipAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9AA6B2"/></marker></defs>';
function T(x,y,s,z,col,a,w){return '<text x="'+x+'" y="'+y+'" font-size="'+(z||12)+'" text-anchor="'+(a||"middle")+'" fill="'+(col||"currentColor")+'"'+(w===0?'':' font-weight="700"')+'>'+s+'</text>';}
function V(x,y,w,h,col,lab,sub){/* 縦の容器(鋼鉄の塔): 上下の鏡板・溶接線・マンホール・脚 */var d=Math.min(16,w*.18),o="",k;
 o+='<rect x="'+(x+w*.18)+'" y="'+(y+h-2)+'" width="'+(w*.1)+'" height="'+(10)+'" fill="#3A4450"/><rect x="'+(x+w*.72)+'" y="'+(y+h-2)+'" width="'+(w*.1)+'" height="10" fill="#3A4450"/><rect x="'+(x+w*.1)+'" y="'+(y+h+7)+'" width="'+(w*.8)+'" height="3" fill="#2A3038"/>';
 o+='<path d="M'+x+' '+(y+d)+' Q'+x+' '+y+' '+(x+w/2)+' '+(y-d*.4)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+d)+' V'+(y+h-d)+' Q'+(x+w)+' '+(y+h)+' '+(x+w/2)+' '+(y+h+d*.4)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-d)+' Z" fill="url(#ipSt)" stroke="#2A3038" stroke-width="1.4"/>';
 o+='<path d="M'+x+' '+(y+d)+' Q'+x+' '+y+' '+(x+w/2)+' '+(y-d*.4)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+d)+' V'+(y+h-d)+' Q'+(x+w)+' '+(y+h)+' '+(x+w/2)+' '+(y+h+d*.4)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-d)+' Z" fill="'+col+'" fill-opacity=".26"/>';
 o+='<path d="M'+x+' '+(y+d)+' H'+(x+w)+' M'+x+' '+(y+h-d)+' H'+(x+w)+'" stroke="#2A3038" stroke-opacity=".7" stroke-width="1.2"/>';
 for(k=y+d+46;k<y+h-d-20;k+=46)o+='<path d="M'+x+' '+k+' H'+(x+w)+'" stroke="#fff" stroke-opacity=".18" stroke-width="1"/><path d="M'+x+' '+(k+1.2)+' H'+(x+w)+'" stroke="#000" stroke-opacity=".25" stroke-width="1"/>';
 o+='<rect x="'+(x+w*.2)+'" y="'+(y+d)+'" width="'+(w*.06)+'" height="'+(h-2*d)+'" fill="#fff" opacity=".18"/>';
 o+='<rect x="'+(x+w/2-6)+'" y="'+(y-d*.4-7)+'" width="12" height="8" fill="#55606C" stroke="#2A3038"/>';
 if(h>120)o+='<circle cx="'+(x+w-11)+'" cy="'+(y+h-d-16)+'" r="6.5" fill="#55606C" stroke="#2A3038"/><circle cx="'+(x+w-11)+'" cy="'+(y+h-d-16)+'" r="3.5" fill="#2A3038"/>';
 if(lab)o+='<rect x="'+(x+w/2-Math.max(30,lab.length*7.5))+'" y="'+(y+h+12)+'" width="'+Math.max(60,lab.length*15)+'" height="18" rx="9" fill="'+col+'"/>'+T(x+w/2,y+h+25,lab,11.5,"#fff");
 if(sub)o+=T(x+w/2,y+h+42,sub,10,"currentColor","middle",0);
 return o;}
function P(d,valve){var o='<path d="'+d+'" fill="none" stroke="#2A3038" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#7D8894" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#C9D2DB" stroke-width="1.6" stroke-opacity=".7" stroke-linejoin="round"/>';
 /* 長い直線の中ほどにフランジ */
 var m=d.match(/[MHV]\s*-?[\d.]+(\s+-?[\d.]+)?/g)||[],x=0,y=0,pts=[];m.forEach(function(t){var c=t[0],v=t.slice(1).trim().split(/\s+/).map(Number);if(c==="M"){x=v[0];y=v[1];}else if(c==="H")x=v[0];else y=v[0];pts.push([x,y]);});
 for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],L=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(L<44)continue;var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,hz=a[1]===b[1];
  o+=hz?'<rect x="'+(mx-2.5)+'" y="'+(my-7)+'" width="5" height="14" rx="1" fill="#9AA6B2" stroke="#2A3038" stroke-width=".8"/>':'<rect x="'+(mx-7)+'" y="'+(my-2.5)+'" width="14" height="5" rx="1" fill="#9AA6B2" stroke="#2A3038" stroke-width=".8"/>';
  if(valve&&i===1){var vx=a[0]+(b[0]-a[0])*.3,vy=a[1]+(b[1]-a[1])*.3;o+=hz?'<path d="M'+(vx-7)+' '+(vy-6)+' L'+(vx+7)+' '+(vy+6)+' V'+(vy-6)+' L'+(vx-7)+' '+(vy+6)+'Z" fill="#C8303A" stroke="#2A1010"/><path d="M'+vx+' '+vy+' V'+(vy-11)+' M'+(vx-5)+' '+(vy-11)+' H'+(vx+5)+'" stroke="#2A1010" stroke-width="2"/>':'<path d="M'+(vx-6)+' '+(vy-7)+' L'+(vx+6)+' '+(vy+7)+' H'+(vx-6)+' L'+(vx+6)+' '+(vy-7)+'Z" fill="#C8303A" stroke="#2A1010"/>';}}
 return o;}
/* 圧力計・温度計 */
function GA(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="11" fill="#F4F4F0" stroke="#2A3038" stroke-width="2"/><path d="M'+(x-7)+' '+(y+4)+' A8 8 0 1 1 '+(x+7)+' '+(y+4)+'" fill="none" stroke="#999" stroke-width="1"/><line x1="'+x+'" y1="'+y+'" x2="'+(x+5)+'" y2="'+(y-6)+'" stroke="#C8303A" stroke-width="1.6"><animateTransform attributeName="transform" type="rotate" values="-8 '+x+' '+y+';8 '+x+' '+y+';-8 '+x+' '+y+'" dur="2.4s" repeatCount="indefinite"/></line><circle cx="'+x+'" cy="'+y+'" r="1.6" fill="#2A3038"/>'+(t?T(x,y+21,t,8.5,"currentColor","middle",0):"");}
function TH(x,y,h,t){return '<rect x="'+(x-3)+'" y="'+y+'" width="6" height="'+h+'" rx="3" fill="#F4F4F0" stroke="#2A3038"/><rect x="'+(x-1.5)+'" y="'+(y+h*.3)+'" width="3" height="'+(h*.7)+'" fill="#D0453A"/><circle cx="'+x+'" cy="'+(y+h)+'" r="4.5" fill="#D0453A" stroke="#2A3038"/>'+(t?T(x+8,y+8,t,8.5,"currentColor","start",0):"");}
/* 散水ノズルと落ちるしずく */
function SPR(x,y,w,col){var o='<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="5" rx="2" fill="#55606C"/>',i;for(i=0;i<6;i++){var dx=x-w/2+6+i*(w-12)/5;o+='<path d="M'+dx+' '+(y+5)+' l-3 5 h6z" fill="#55606C"/><circle cx="'+dx+'" cy="'+(y+12)+'" r="1.8" fill="'+(col||"#7FC0F0")+'"><animate attributeName="cy" values="'+(y+12)+';'+(y+60)+'" dur="'+(.8+i%3*.25)+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="'+(.8+i%3*.25)+'s" repeatCount="indefinite"/></circle>';}return o;}
/* 床 */
function FLOOR(y){return '<rect x="0" y="'+y+'" width="760" height="4" fill="#3A4450"/><path d="'+Array.apply(null,Array(48)).map(function(_,i){return "M"+(i*16)+" "+(y+4)+" l-8 8";}).join(" ")+'" stroke="#3A4450" stroke-width="1"/>';}
function F(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="-6" rx="16" ry="20" fill="url(#ipFire)"/><path d="M0 4 C-10 -4 -8 -16 0 -28 C8 -16 10 -4 0 4Z" fill="#FF8A2A" fill-opacity=".9"/><path d="M0 3 C-5 -2 -4 -9 0 -16 C4 -9 5 -2 0 3Z" fill="#FFE38A"/></g>';}
function COIL(x,y,w,h){var d="M"+(x+6)+" "+y,i,n=8;for(i=1;i<=n;i++)d+=" L"+(x+(i%2?w-6:6))+" "+(y+h*i/n);return '<path d="'+d+'" fill="none" stroke="#5BB8F0" stroke-width="3"/>';}
function BUB(x,y,w,h,n,col){var o="",i;for(i=0;i<n;i++){var cx=x+((i*37)%w),cy=y+((i*53)%h);o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(2+(i%3))+'" fill="none" stroke="'+(col||"#E8F4FF")+'" stroke-width="1.2"><animate attributeName="cy" values="'+cy+';'+(y-4)+'" dur="'+(1.6+(i%4)*.4)+'s" repeatCount="indefinite"/></circle>';}return o;}
function TANK(x,y,w,h,liq,lab){var o='<rect x="'+(x+4)+'" y="'+(y+h-2)+'" width="6" height="8" fill="#3A4450"/><rect x="'+(x+w-10)+'" y="'+(y+h-2)+'" width="6" height="8" fill="#3A4450"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="url(#ipSt)" stroke="#2A3038"/><ellipse cx="'+(x+w/2)+'" cy="'+(y+2)+'" rx="'+(w/2-2)+'" ry="4" fill="url(#ipDome)" stroke="#2A3038" stroke-width=".8"/>';
 if(liq)o+='<rect x="'+(x+5)+'" y="'+(y+h*.35)+'" width="'+(w-10)+'" height="'+(h*.65-5)+'" rx="5" fill="'+liq+'"/><rect x="'+(x+5)+'" y="'+(y+h*.35)+'" width="'+(w-10)+'" height="2" fill="#fff" opacity=".6"/><rect x="'+(x+w-9)+'" y="'+(y+8)+'" width="4" height="'+(h-16)+'" rx="2" fill="#fff" fill-opacity=".35" stroke="#2A3038" stroke-width=".6"/>';
 o+='<rect x="'+(x+w*.16)+'" y="'+(y+4)+'" width="'+(w*.06)+'" height="'+(h-8)+'" fill="#fff" opacity=".2"/>';
 return o+(lab?T(x+w/2,y+h+19,lab,11.5):"");}
function PILE(x,y,w,col){var o="",i;for(i=0;i<14;i++)o+='<rect x="'+(x+(i*13)%w)+'" y="'+(y-(i%3)*6-((i*7)%5))+'" width="9" height="7" rx="1.5" fill="'+col+'" stroke="#222" stroke-width=".5" transform="rotate('+((i*23)%40-20)+' '+(x+(i*13)%w)+' '+y+')"/>';return o;}

/* ---- 9つの製法: svg(背景の装置) ・ p(流れの道筋 [d, 中=1 は配管を描かない]) ・ e(反応式・説明) ・ s(流れ: [道筋, 物質, 状態, 式, 秒]) ---- */
var IP={};
IP.haber={t:"ハーバー・ボッシュ法",sub:"アンモニア NH₃",c:"#3F7FD0",
 p:[["M110 68 H160 V150 H172",0,1],["M110 228 H160 V150 H172",0,1],["M228 150 H262 V292 H345 V270"],["M345 268 V58",1],["M345 40 V30 H505 V62"],["M505 64 V196",1],["M505 210 V236 H570 V140 H600"],["M645 196 V252"],["M645 60 V14 H200 V122"]],
 svg:function(){return V(20,32,90,72,"#3F7FD0","N₂","空気を液化・分留")+V(20,192,90,72,"#E8793B","H₂","天然ガス + 水蒸気")+
  '<circle cx="200" cy="150" r="28" fill="url(#ipSt)" stroke="#2A3038"/><g><path d="M200 128 L207 150 L200 172 L193 150Z M178 150 L200 143 L222 150 L200 157Z" fill="#3A4450"><animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="1.2s" repeatCount="indefinite"/></path></g>'+T(200,194,"圧縮機",11)+
  V(290,40,110,230,"#D0453A","反応塔","Fe₃O₄ 触媒 ・ 約500 ℃ ・ 2〜3×10⁷ Pa")+'<rect x="302" y="90" width="86" height="140" rx="6" fill="url(#ipCat)"/>'+T(345,82,"触媒層",10)+
  V(460,70,90,140,"#5BB8F0","冷却器")+COIL(470,80,70,118)+
  V(600,60,90,136,"#8A6FD0","分離器")+'<rect x="606" y="160" width="78" height="30" rx="5" fill="#9CCBEA"/>'+
  TANK(612,252,66,60,"#9CCBEA","液体の NH₃")+GA(418,96,"圧力")+TH(418,128,46,"約500 ℃")+'<path d="M404 96 H400 M404 146 H400" stroke="#2A3038" stroke-width="3"/>'+
  '<path d="M550 180 H578 M550 92 H578" stroke="#3F7FD0" stroke-width="5"/><path d="M578 180 h8" stroke="#3F7FD0" stroke-width="2" marker-end="url(#ipAr)"/>'+T(566,206,"冷却水",9,"#5BB8F0","middle",0)+
  '<rect x="686" y="90" width="6" height="96" rx="3" fill="#fff" fill-opacity=".3" stroke="#2A3038"/><rect x="687" y="160" width="4" height="25" fill="#9CCBEA"/>'+
  T(430,9,"未反応の N₂・H₂ を循環",10,"#9AA6B2","middle",0);},
 e:["原料: N₂ は空気を液化して分留、H₂ は天然ガス(CH₄)と水蒸気からつくる","N₂ + 3H₂ ⇄ 2NH₃ (発熱反応。四酸化三鉄 Fe₃O₄ を主成分とする触媒・約 500 ℃・2×10⁷〜3×10⁷ Pa)","冷却すると、沸点の高い NH₃ だけが液体になって分かれる","反応しなかった N₂・H₂ は、もう一度反応塔へもどす(循環)"],
 s:[[0,"N₂","g",0,1.6],[1,"H₂","g",0,1.6],[2,"N₂ + H₂(圧縮)","g",0,1.8],[3,"N₂ + 3H₂ → 2NH₃","g",1,2.8],[4,"NH₃ ・ N₂ ・ H₂","g",1,1.8],[5,"NH₃ が液体に","l",2,2],[6,"NH₃ + N₂・H₂","l",2,1.6],[7,"NH₃","l",2,1.4],[8,"N₂ ・ H₂(未反応)","g",3,2.8]],
 k:[[-1,65,68,"☁ N₂"],[-1,65,228,"☁ H₂"],[3,345,240,["☁ N₂ ・ H₂"]],[4,345,240,["☁ NH₃","☁ N₂ ・ H₂"]],[5,345,240,""],[5,505,176,["☁ NH₃","☁ N₂ ・ H₂"]],[6,505,176,["💧 NH₃","☁ N₂ ・ H₂"]],[7,505,176,""],[7,645,124,["💧 NH₃","☁ N₂ ・ H₂"]],[8,645,124,["☁ N₂ ・ H₂"]],[9,645,124,""],[8,645,282,"💧 NH₃"]]};
IP.ostwald={t:"オストワルト法",sub:"硝酸 HNO₃",c:"#2AA198",
 p:[["M100 100 H140 V160 H170",0,1],["M100 230 H140 V160 H170",0,1],["M172 160 H278",1],["M280 160 H310 V285 H390 V266"],["M390 264 V82",1],["M390 60 V40 H470 V262 H512"],["M565 4 V40"],["M565 262 V64",1],["M565 280 V300 H650",0,1],["M600 40 V16 H420 V60"]],
 svg:function(){return V(20,60,80,80,"#3F7FD0","NH₃")+V(20,190,80,80,"#9AA6B2","空気(O₂)")+
  V(170,60,110,200,"#E8793B","反応器","白金網 Pt ・ 約 800 ℃")+'<rect x="206" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="221" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="236" y="72" width="8" height="176" fill="url(#ipMesh)" stroke="#E8E2C8"/><rect x="210" y="72" width="30" height="176" fill="#FFB84A" opacity=".25"><animate attributeName="opacity" values=".15;.45;.15" dur="1.4s" repeatCount="indefinite"/></rect>'+
  V(340,60,100,200,"#C9A227","酸化塔","NO + O₂ → NO₂")+'<rect x="352" y="80" width="76" height="160" rx="6" fill="#B0562C" fill-opacity=".35"/>'+
  V(512,40,110,240,"#2AA198","吸収塔","上から水を流す")+'<rect x="524" y="66" width="86" height="186" rx="6" fill="url(#ipPk)"/>'+T(574,12,"H₂O 💧",11,"#5BB8F0","start")+SPR(565,62,80)+GA(296,88,"")+
  TANK(650,250,90,50,"#F2E6A0","硝酸 HNO₃")+T(410,12,"吸収塔で出た NO を酸化塔へもどす",10,"#9AA6B2","end",0);},
 e:["4NH₃ + 5O₂ → 4NO + 6H₂O (白金 Pt 網を触媒にして、約 800 ℃ で一瞬だけ接触させる)","2NO + O₂ → 2NO₂ (空気中ですぐに酸化され、赤褐色の NO₂ になる)","3NO₂ + H₂O → 2HNO₃ + NO (吸収塔で水に吸収させる。このとき NO が出てくる)","③で出た NO は酸化塔にもどして、また NO₂ にする。全体: NH₃ + 2O₂ → HNO₃ + H₂O"],
 s:[[0,"NH₃","g",0,1.4],[1,"O₂(空気)","g",0,1.4],[2,"NH₃ + O₂ → NO","g",0,2.4],[3,"NO","g",0,1.8],[4,"NO + O₂ → NO₂","g",1,2.4],[5,"NO₂","g",1,2],[6,"H₂O","l",2,1.2],[7,"3NO₂ + H₂O → 2HNO₃ + NO","aq",2,3],[8,"HNO₃","aq",2,1.4],[9,"吸収塔で出た NO","g",3,2.6]],
 k:[[-1,60,100,"☁ NH₃"],[-1,60,230,"☁ 空気"],[2,225,215,["☁ NH₃ ・ O₂"]],[3,225,215,["☁ NO","☁ H₂O"]],[4,225,215,""],[4,390,220,["☁ NO ・ O₂"]],[5,390,220,"☁ NO₂"],[6,390,220,""],[10,390,220,["☁ NO(もどり)"]],[6,565,250,"☁ NO₂"],[7,565,250,["☁ NO₂","💧 H₂O"]],[8,565,250,["💧 HNO₃","☁ NO"]],[9,565,250,"☁ NO"],[10,565,250,""],[9,695,276,"💧 HNO₃"]]};
IP.contact={t:"接触法",sub:"硫酸 H₂SO₄",c:"#C9A227",
 p:[["M80 30 V98"],["M140 160 H180"],["M182 170 H248",1],["M250 170 H268 V296 H345 V282"],["M345 280 V58",1],["M345 40 V26 H440 V262 H460"],["M510 262 V74",1],["M510 280 V300 H630 V276",0,1],["M672 240 H692"]],
 svg:function(){return '<rect x="104" y="40" width="22" height="62" fill="url(#ipBk)" stroke="#2A1810"/><path d="M20 100 H140 V250 H20Z" fill="url(#ipBk)" stroke="#2A1810"/><rect x="34" y="150" width="92" height="86" rx="6" fill="#2A1810"/>'+F(80,232,1.3)+'<rect x="54" y="208" width="52" height="16" fill="#F2D12E" stroke="#8A6A10"/>'+T(80,268,"燃焼炉",11.5)+T(80,22,"S □",11,"#F2D12E")+
  V(180,120,70,110,"#9AA6B2","精製・乾燥")+
  V(290,40,110,240,"#C9A227","転化器","V₂O₅ 触媒 ・ 約 450 ℃")+[70,140,210].map(function(y){return '<rect x="302" y="'+y+'" width="86" height="40" rx="5" fill="url(#ipCat)"/>';}).join("")+
  V(460,50,100,230,"#D0453A","吸収塔","濃硫酸に吸収")+'<rect x="472" y="86" width="76" height="170" rx="6" fill="url(#ipPk)"/>'+SPR(510,66,72,"#F2E6A0")+T(510,40,"濃硫酸 💧",10.5,"#F2E6A0")+
  TANK(600,206,72,68,"#E8D9A0","発煙硫酸")+TANK(692,206,62,68,"#F2E6A0","H₂SO₄")+T(721,198,"希硫酸でうすめる",9.5,"currentColor","middle",0);},
 e:["S + O₂ → SO₂ (硫黄を燃やす。不純物を除き、乾燥させる)","2SO₂ + O₂ ⇄ 2SO₃ (酸化バナジウム(Ⅴ) V₂O₅ 触媒・約 450 ℃)","SO₃ を濃硫酸に吸収させて発煙硫酸にする(水に直接吸収させると霧になる)","発煙硫酸を希硫酸でうすめて濃硫酸にする。SO₃ + H₂O → H₂SO₄"],
 s:[[0,"S","s",0,1.4],[1,"SO₂","g",0,1.4],[2,"SO₂(精製・乾燥)","g",0,1.6],[3,"SO₂ + O₂","g",1,1.8],[4,"2SO₂ + O₂ → 2SO₃","g",1,2.6],[5,"SO₃","g",1,2],[6,"SO₃ → 濃硫酸に吸収","l",2,2.2],[7,"発煙硫酸","l",2,1.6],[8,"H₂SO₄","l",3,1.6]],
 k:[[1,80,128,"□ S ＋ ☁ O₂"],[2,80,128,"☁ SO₂"],[3,80,128,""],[2,215,195,"☁ SO₂"],[3,215,195,""],[4,345,140,["☁ SO₂ ・ O₂"]],[5,345,140,"☁ SO₃"],[6,345,140,""],[6,510,250,"☁ SO₃"],[7,510,250,["💧 濃硫酸","＋ SO₃"]],[8,510,250,""],[8,636,250,"💧 発煙硫酸"],[9,723,250,"💧 H₂SO₄"]]};
IP.solvay={t:"アンモニアソーダ法(ソルベー法)",sub:"炭酸ナトリウム Na₂CO₃",c:"#E8793B",
 p:[["M75 22 V64"],["M75 70 V250",1],["M120 240 H150 V70 H182"],["M230 74 V252",1],["M280 250 H306 V232 H330"],["M375 206 V132"],["M440 80 H482"],["M385 42 V12 H162 V272 H182"],["M530 148 V174"],["M482 236 H458 V314 H200 V280"],["M580 246 H622"],["M656 212 V172"],["M420 246 H446 V160 H622"],["M672 60 V6 H12 V240 H30"]],
 svg:function(){return V(30,60,90,200,"#3F7FD0","NH₃ 吸収塔")+'<rect x="40" y="110" width="70" height="140" rx="6" fill="#9CCBEA" opacity=".7"/><rect x="40" y="110" width="70" height="140" fill="url(#ipTray)" opacity=".7"/>'+T(84,40,"NaCl 飽和水溶液 💧",10,"#9CCBEA","start")+
  V(180,40,100,240,"#E8793B","炭酸化塔")+T(330,328,"CO₂ を通す",9.5,"currentColor","middle",0)+'<rect x="190" y="90" width="80" height="180" rx="6" fill="#CFE6F5" opacity=".6"/><rect x="190" y="90" width="80" height="180" fill="url(#ipTray)" opacity=".85"/>'+BUB(196,120,68,140,10)+
  '<rect x="330" y="206" width="90" height="56" rx="6" fill="url(#ipSt)" stroke="#2A3038"/><path d="M340 214 H410 L375 248Z" fill="#F4F2EC" stroke="#999"/><path d="M350 218 H400" stroke="#ccc" stroke-dasharray="2 2"/>'+T(375,278,"ろ過",11)+
  '<rect x="330" y="40" width="110" height="90" rx="8" fill="url(#ipBk)" stroke="#2A1810"/><rect x="344" y="58" width="82" height="40" rx="6" fill="#2A1810"/>'+F(385,122,.9)+T(385,30,"焼成炉(加熱)",10.5)+
  TANK(482,40,90,78,null,"")+PILE(492,106,70,"#F4F4F0")+T(527,134,"Na₂CO₃ □",11)+
  '<path d="M482 170 H582 V280 H482Z" fill="url(#ipBk)" stroke="#2A1810"/><rect x="496" y="196" width="72" height="60" rx="6" fill="#2A1810"/>'+F(532,272,1)+T(532,186,"石灰炉",10.5,"#fff")+T(532,296,"CaCO₃ → CaO",9.5,"#fff","middle",0)+
  TANK(622,212,68,62,"#E8E2D0","")+T(656,290,"CaO + H₂O",9.5,"currentColor","middle",0)+
  V(622,60,100,110,"#8A6FD0","NH₃ 回収塔")+T(738,190,"CaCl₂",10,"#9AA6B2","middle",0)+'<path d="M722 150 H738 V176" fill="none" stroke="#9AA6B2" marker-end="url(#ipAr)"/>';},
 e:["NaCl + H₂O + NH₃ + CO₂ → NaHCO₃ + NH₄Cl (溶けにくい NaHCO₃ が沈殿する)","2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ (焼いて Na₂CO₃。CO₂ は炭酸化塔へもどす)","CaCO₃ → CaO + CO₂ (石灰石を焼き、CO₂ を炭酸化塔へ)","CaO + H₂O → Ca(OH)₂","2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃ (NH₃ を回収して再利用)。全体: 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂"],
 s:[[0,"NaCl","aq",0,1.2],[1,"NaCl + NH₃","aq",0,1.8],[2,"NaCl ・ NH₃","aq",0,1.8],[3,"NaHCO₃ が沈殿","s",0,2.4],[4,"NaHCO₃ □ + NH₄Cl 💧","s",0,1.8],[5,"NaHCO₃","s",1,1.4],[6,"Na₂CO₃","s",1,1.4],[7,"CO₂(もどす)","g",1,2.4],[8,"CaCO₃","s",2,1.2],[9,"CO₂","g",2,2.4],[10,"CaO","s",3,1.2],[11,"Ca(OH)₂","s",3,1.2],[12,"NH₄Cl","aq",4,2],[13,"NH₃(回収)","g",4,2.8]],
 k:[[1,75,232,"💧 NaCl"],[2,75,232,["💧 NaCl","＋ NH₃"]],[3,75,232,""],[14,75,232,"☁ NH₃"],[3,230,250,["💧 NaCl","＋ NH₃"]],[4,230,250,["□ NaHCO₃","💧 NH₄Cl"]],[5,230,250,""],[8,230,250,"☁ CO₂"],[10,230,250,"☁ CO₂"],[5,375,224,"□ NaHCO₃"],[6,375,224,""],[6,385,78,"□ NaHCO₃"],[7,385,78,["□ Na₂CO₃","☁ CO₂ ・ H₂O"]],[8,385,78,""],[9,532,212,"□ CaCO₃"],[10,532,212,"□ CaO ・ ☁ CO₂"],[11,532,212,""],[11,656,242,"□ CaO"],[12,656,242,"Ca(OH)₂"],[13,656,242,""],[12,672,124,"Ca(OH)₂"],[13,672,124,["Ca(OH)₂","💧 NH₄Cl"]],[14,672,124,"💧 CaCl₂"]]};
IP.membrane={t:"イオン交換膜法",sub:"水酸化ナトリウム NaOH ・ 塩素 Cl₂",c:"#8A6FD0",
 p:[["M20 280 H134",0,1],["M300 220 H184",1],["M176 160 V30 H70"],["M300 240 H520",1],["M740 280 H626",0,1],["M596 160 V30 H700"],["M520 150 H740"]],
 svg:function(){return '<rect x="290" y="6" width="180" height="26" rx="6" fill="#2A3038" stroke="#9AA6B2"/>'+T(330,24,"＋",14,"#E85A5A")+T(430,24,"−",16,"#5BB8F0")+T(380,24,"直流電源",11,"#fff")+
  '<path d="M300 32 V44 H176 V70 M460 32 V44 H596 V70" fill="none" stroke="#C9A227" stroke-width="2.4"/>'+
  '<rect x="120" y="60" width="520" height="250" rx="10" fill="url(#ipSt)" stroke="#2A3038"/><rect x="130" y="100" width="245" height="200" fill="#E9F5D0" opacity=".85"/><rect x="385" y="100" width="245" height="200" fill="#CFE6F5" opacity=".85"/>'+
  '<rect x="376" y="70" width="8" height="234" fill="#C9A227" opacity=".85"/><path d="M380 74 V300" stroke="#2A3038" stroke-dasharray="6 4"/>'+T(380,322,"陽イオン交換膜(Na⁺ だけ通す)",11,"#C9A227")+
  '<rect x="170" y="70" width="12" height="230" fill="#7A8694" stroke="#2A3038"/><rect x="170" y="100" width="12" height="196" fill="url(#ipMesh)" opacity=".7"/><rect x="590" y="70" width="12" height="230" fill="#9AA6B2" stroke="#2A3038"/><rect x="590" y="100" width="12" height="196" fill="url(#ipMesh)" opacity=".7"/>'+
  '<path d="M130 60 H372 V100 H130Z M388 60 H630 V100 H388Z" fill="#fff" fill-opacity=".06" stroke="#9AA6B2" stroke-dasharray="4 3"/>'+T(250,84,"気体だまり",9,"#9AA6B2","middle",0)+T(508,84,"気体だまり",9,"#9AA6B2","middle",0)+T(176,92,"陽極",10,"#fff")+T(596,92,"陰極",10,"#fff")+
  BUB(186,110,40,180,8,"#C9E86A")+BUB(560,110,30,180,8,"#fff")+T(252,120,"NaCl 水溶液",11,"#3A5A1A")+T(507,120,"水(NaOH 水溶液)",11,"#1A3A5A")+T(20,272,"NaCl 水溶液 💧",10.5,"#C9E86A","start")+T(70,22,"Cl₂ ☁",11,"#C9E86A","start")+T(700,22,"H₂ ☁",11,"#fff","start")+T(740,272,"H₂O 💧",10.5,"#9CCBEA","end")+T(740,142,"NaOH 💧",10.5,"#9CCBEA","end");},
 e:["陽極: 2Cl⁻ → Cl₂ + 2e⁻ (黄緑色の Cl₂ が出る)","Na⁺ だけが陽イオン交換膜を通って陰極側へ移る(Cl⁻ は通らない)","陰極: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (陰極側に Na⁺ と OH⁻ → NaOH)","全体: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ (膜のおかげで、純度の高い NaOH が得られる)"],
 s:[[0,"NaCl","aq",3,1.4],[1,"Cl⁻","aq",0,1.6],[2,"Cl₂","g",0,2],[3,"Na⁺","aq",1,2.4],[4,"H₂O","l",2,1.4],[5,"H₂","g",2,2],[6,"NaOH","aq",3,1.8]],
 k:[[1,280,286,"💧 Na⁺ ・ Cl⁻"],[3,280,286,"💧 Cl⁻ が減る"],[4,280,286,"💧 うすい NaCl"],[4,480,286,"💧 Na⁺"],[6,480,286,"💧 Na⁺ ・ OH⁻"]]};
IP.blast={t:"溶鉱炉(高炉)と転炉",sub:"鉄 Fe ・ 鋼",c:"#A0422A",
 p:[["M230 4 V58"],["M84 230 H162"],["M230 232 V76",1],["M214 84 V258",1],["M312 260 H352"],["M300 284 H428 V256"],["M590 24 V160"],["M640 250 H710"]],
 svg:function(){return '<path d="M30 90 Q30 60 56 60 Q82 60 82 90 V290 H30Z" fill="url(#ipBk)" stroke="#2A1810"/>'+T(56,304,"熱風炉",10)+'<path d="M82 120 H112 V228 H128" fill="none" stroke="#C8743A" stroke-width="7"/><ellipse cx="230" cy="229" rx="104" ry="9" fill="none" stroke="#7A8694" stroke-width="6"/><path d="M200 40 V18 H150" fill="none" stroke="#7A8694" stroke-width="7"/>'+T(144,22,"高炉ガス",9,"#9AA6B2","end",0)+'<path d="M190 40 H270 L312 190 L292 300 H168 L148 190Z" fill="url(#ipBk)" stroke="#2A1810"/><path d="M200 50 H260 L298 188 L282 292 H178 L162 188Z" fill="#2A1810"/>'+
  [60,82,104,126,148].map(function(y,i){var w=60+(y-50)*.6;return '<rect x="'+(230-w/2)+'" y="'+y+'" width="'+w+'" height="11" fill="'+(i%2?"#2E2E32":"#8A4A34")+'"/>';}).join("")+
  '<path d="M164 200 H296 L288 262 H172Z" fill="url(#ipFire)" opacity=".9"/><rect x="176" y="256" width="108" height="12" fill="#C8B86A"/><rect x="172" y="268" width="116" height="24" fill="url(#ipMolt)"/>'+T(230,264,"スラグ",9,"#3A3010")+T(230,286,"銑鉄(液体)",10,"#5A1A00")+
  '<rect x="186" y="0" width="88" height="14" fill="#55606C"/>'+T(310,14,"鉄鉱石 Fe₂O₃ □ ・ コークス C □ ・ 石灰石 CaCO₃ □",10,"currentColor","start",0)+
  '<rect x="128" y="222" width="34" height="14" fill="#7A8694"/><rect x="298" y="222" width="34" height="14" fill="#7A8694"/>'+T(96,212,"熱風(O₂)",10,"#FFB84A")+
  '<rect x="508" y="186" width="164" height="10" rx="4" fill="#3A4450"/><circle cx="514" cy="191" r="9" fill="#55606C" stroke="#2A3038"/><circle cx="666" cy="191" r="9" fill="#55606C" stroke="#2A3038"/><path d="M520 120 L540 270 Q590 300 640 270 L660 120 Z" fill="url(#ipSt)" stroke="#2A3038"/><path d="M536 200 L544 262 Q590 288 636 262 L644 200Z" fill="url(#ipMolt)"/>'+T(664,128,"転炉",11.5,"currentColor","start")+'<rect x="586" y="10" width="8" height="150" fill="#9AA6B2"/>'+T(600,20,"O₂",11,"#5BB8F0","start")+
  '<path d="M700 240 L708 290 H750 L758 240Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="706" y="256" width="46" height="30" fill="url(#ipMolt)"/>'+T(729,308,"鋼",11.5)+'<path d="M428 256 H440 Q470 240 500 230 H520" fill="none" stroke="#FF9A2E" stroke-width="3" stroke-dasharray="4 3"/>';},
 e:["C + O₂ → CO₂ ・ CO₂ + C → 2CO (下から熱風を送り、コークスを燃やして CO をつくる)","3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂ → FeO → Fe (CO で段階的に還元。まとめると Fe₂O₃ + 3CO → 2Fe + 3CO₂)","CaCO₃ → CaO + CO₂ ・ CaO が不純物の SiO₂ と結びつきスラグ CaSiO₃ になる(銑鉄の上に浮く)","銑鉄(C を約 4 % 含み、もろい) → 転炉で O₂ を吹きこみ C を燃やして減らす → ねばり強い鋼"],
 s:[[0,"Fe₂O₃ ・ C ・ CaCO₃","s",1,1.6],[1,"O₂(熱風)","g",0,1.6],[2,"C → CO","g",0,2.4],[3,"Fe₂O₃ → Fe","s",1,2.8],[4,"スラグ","l",2,1.6],[5,"銑鉄 Fe","l",3,2],[6,"O₂","g",3,2],[7,"鋼","l",3,1.6]],
 k:[[1,230,118,["□ Fe₂O₃ ・ C","□ CaCO₃"]],[4,230,118,""],[3,230,200,"☁ CO"],[4,230,200,["☁ CO₂","💧 Fe"]],[5,230,200,""],[6,590,236,["💧 銑鉄","(C を含む)"]],[7,590,236,["💧 Fe","(C が減る)"]],[8,590,236,""]]};
IP.hall={t:"溶融塩電解(ホール・エルー法)",sub:"アルミニウム Al",c:"#5A6B7A",
 p:[["M100 90 H132"],["M170 64 V134",1],["M210 100 H242"],["M285 64 V134",1],["M330 110 H356 V42 H550 V152"],["M500 196 V266",1],["M620 232 V186",1],["M620 120 V60 H740"],["M712 278 H756",0,1]],
 svg:function(){return PILE(24,116,70,"#B8704A")+T(60,140,"ボーキサイト □",10.5)+
  V(132,50,76,90,"#3F7FD0","NaOH に溶かす")+'<rect x="140" y="80" width="60" height="54" rx="5" fill="#CFE6F5" opacity=".8"/>'+
  '<rect x="242" y="50" width="86" height="90" rx="8" fill="url(#ipBr)" stroke="#2A1810"/>'+F(285,134,.8)+T(285,160,"加熱して Al₂O₃",10.5)+
  '<path d="M360 140 H720 V300 H360Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="372" y="150" width="336" height="140" fill="#2A2A30"/><rect x="380" y="168" width="320" height="86" fill="#F2B86A" opacity=".8"/><rect x="380" y="254" width="320" height="30" fill="url(#ipAl)"/>'+
  T(540,212,"融解した氷晶石 Na₃AlF₆ + Al₂O₃(約 1000 ℃)",11,"#5A2A00")+T(540,274,"融解した Al(陰極側)",10.5,"#2A3038")+
  '<path d="M520 4 H580 L560 28 H540Z" fill="url(#ipSt)" stroke="#2A3038"/>'+T(600,14,"Al₂O₃ 供給",9,"currentColor","start",0)+'<rect x="380" y="160" width="320" height="8" fill="#E8E2D0" opacity=".85"/>'+'<rect x="420" y="76" width="260" height="12" fill="#C9A227"/>'+[440,540,630].map(function(x){return '<rect x="'+(x-4)+'" y="88" width="8" height="34" fill="#9AA6B2"/><rect x="'+(x-30)+'" y="120" width="60" height="70" rx="3" fill="#2E2E34" stroke="#555"/><rect x="'+(x-10)+'" y="112" width="20" height="10" fill="#55606C" stroke="#2A3038"/><path d="M'+(x-26)+' 140 H'+(x+26)+' M'+(x-26)+' 160 H'+(x+26)+'" stroke="#444" stroke-width="1"/>';}).join("")+T(424,70,"陽極(炭素) ＋",10.5,"#E85A5A","start")+T(540,318,"陰極(炭素の内張り) −",10.5,"#5BB8F0")+BUB(600,160,60,30,6,"#fff");},
 e:["ボーキサイトを NaOH 水溶液に溶かし、不純物(Fe₂O₃ など)を除く: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]","Na[Al(OH)₄] から Al(OH)₃ を沈殿させ、加熱して酸化アルミニウム Al₂O₃(アルミナ)にする","融点の高い Al₂O₃ を、融解した氷晶石 Na₃AlF₆ に溶かして電気分解する(水溶液では H₂ が出て Al は得られない)","陰極: Al³⁺ + 3e⁻ → Al (液体の Al が底にたまる)","陽極: C + O²⁻ → CO + 2e⁻ ・ C + 2O²⁻ → CO₂ + 4e⁻ (陽極の炭素が消耗する)"],
 s:[[0,"ボーキサイト","s",0,1.4],[1,"Na[Al(OH)₄]","aq",0,1.6],[2,"Al(OH)₃","s",1,1.4],[3,"Al₂O₃","s",1,1.6],[4,"Al₂O₃","s",2,2.4],[5,"Al³⁺ → Al","l",3,2.4],[6,"O²⁻","l",4,1.8],[7,"CO ・ CO₂","g",4,2.2],[8,"Al","l",3,1.4]],
 k:[[1,170,112,["□ Al₂O₃","💧 NaOH"]],[2,170,112,""],[3,285,108,"□ Al(OH)₃"],[4,285,108,"□ Al₂O₃"],[5,285,108,""],[5,432,238,"💧 Al³⁺ ・ O²⁻"]]};
IP.copper={t:"銅の電解精錬",sub:"純銅 Cu",c:"#D98B4C",still:1,
 p:[],
 svg:function(){var D="10s",o='<rect x="300" y="8" width="160" height="26" rx="6" fill="#2A3038" stroke="#9AA6B2"/>'+T(380,26,"直流電源",11,"#fff")+'<rect x="180" y="58" width="420" height="10" fill="#C9A227"/>'+T(170,66,"＋",14,"#E85A5A","end")+'<rect x="180" y="78" width="420" height="10" fill="#9AA6B2"/>'+T(170,88,"−",16,"#5BB8F0","end")+
  '<path d="M144 96 H616 V306 H144Z" fill="#3A4450" stroke="#2A3038"/><path d="M150 100 H610 V300 H150Z" fill="url(#ipSt)" stroke="#2A3038"/><rect x="160" y="110" width="440" height="180" fill="#5AA6E0" opacity=".75"/>'+T(620,236,"CuSO₄ 水溶液",11,"currentColor","start")+T(620,252,"(硫酸酸性)",10,"currentColor","start",0);
  function an(at,v){return '<animate attributeName="'+at+'" values="'+v+'" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/>';}
  /* 粗銅(陽極)はやせる・純銅(陰極)は太る */
  [[232,0],[322,1],[432,0],[522,1]].forEach(function(a){var x=a[0];
   o+=a[1]?'<path d="M'+(x-9)+' 112 q0 -8 9 -8 q9 0 9 8" fill="none" stroke="#9AA6B2" stroke-width="2.4"/><rect x="'+(x-4)+'" y="78" width="8" height="40" fill="#9AA6B2"/><rect y="112" height="150" fill="#E07B3A" stroke="#8A3A10" x="'+(x-4)+'" width="8">'+an("x",(x-4)+";"+(x-13)+";"+(x-13))+an("width","8;26;26")+'</rect>'
    :'<path d="M'+(x-14)+' 112 q0 -10 14 -10 q14 0 14 10" fill="none" stroke="#C9A227" stroke-width="2.4"/><rect x="'+(x-4)+'" y="58" width="8" height="60" fill="#C9A227"/><rect y="112" height="150" fill="#A0623A" stroke="#4A2A10" x="'+(x-13)+'" width="26">'+an("x",(x-13)+";"+(x-4)+";"+(x-4))+an("width","26;8;8")+'</rect>';
   o+=T(x,316,a[1]?"純銅(陰極)":"粗銅(陽極)",10)+T(x,329,a[1]?"だんだん太る":"だんだんやせる",8.5,a[1]?"#F2A66A":"#C9A27A","middle",0);});
  /* 陽極泥: Ag・Au が下に積もる */
  [232,432].forEach(function(x){o+='<path fill="#6A6450" stroke="#3A3428" d="M'+(x-8)+' 290 Q'+x+' 289 '+(x+8)+' 290Z">'+'<animate attributeName="d" values="M'+(x-8)+' 290 Q'+x+' 289 '+(x+8)+' 290Z;M'+(x-30)+' 290 Q'+x+' 270 '+(x+30)+' 290Z;M'+(x-30)+' 290 Q'+x+' 270 '+(x+30)+' 290Z" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/></path>';
   [[-6,"#E8C547",0],[4,"#D8DDE3",.7],[-2,"#E8C547",1.4],[7,"#D8DDE3",2.1],[0,"#E8C547",2.8]].forEach(function(q){o+='<circle r="2.6" cy="262" opacity="0" fill="'+q[1]+'" stroke="#5A4A20" stroke-width=".6" cx="'+(x+q[0])+'"><animate attributeName="cy" values="262;286" dur="1.6s" begin="'+q[2]+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.6s" begin="'+q[2]+'s" repeatCount="indefinite"/></circle>';});});
  /* Cu²⁺: 陽極から陰極へ */
  function ion(x1,x2,y,b,lab,col){return '<g opacity="0"><circle r="9" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text y="2.6" font-size="7.5" font-weight="800" text-anchor="middle" fill="#fff">'+lab+'</text><animateMotion path="M'+x1+' '+y+' Q'+((x1+x2)/2)+' '+(y-10)+' '+x2+' '+y+'" dur="2.6s" begin="'+b+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.6s" begin="'+b+'s" repeatCount="indefinite"/></g>';}
  [[246,309],[418,335],[446,509]].forEach(function(g,i){[[140,0],[185,.9],[230,1.7]].forEach(function(q,j){o+=ion(g[0],g[1],q[0]+(i%2)*12,q[1]+i*.4,"Cu²⁺","#2F7FD8");});});
  /* Zn²⁺・Ni²⁺: 溶け出すだけで陰極へは行かない */
  function drift(x,y,dx,lab,col,b){return '<g opacity="0"><circle r="9" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text y="2.6" font-size="7.5" font-weight="800" text-anchor="middle" fill="#1A2030">'+lab+'</text><animateMotion path="M'+x+' '+y+' q'+(dx*.5)+' -14 '+dx+' -6 t'+(dx*.4)+' 8" dur="4s" begin="'+b+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="4s" begin="'+b+'s" repeatCount="indefinite"/></g>';}
  o+=drift(218,170,-34,"Zn²⁺","#C9D1DA",.3)+drift(218,236,-30,"Ni²⁺","#7BD88F",2.2)+drift(446,250,40,"Zn²⁺","#C9D1DA",1.2)+drift(418,124,-36,"Ni²⁺","#7BD88F",3);
  /* 凡例 */
  o+='<circle cx="628" cy="126" r="5.5" fill="#2F7FD8" stroke="#fff"/>'+T(638,130,"Cu²⁺ → 陰極で Cu に",9.5,"currentColor","start")+
   '<circle cx="628" cy="152" r="5.5" fill="#C9D1DA" stroke="#fff"/><circle cx="640" cy="152" r="5.5" fill="#7BD88F" stroke="#fff"/>'+T(650,148,"Zn²⁺・Ni²⁺",9.5,"currentColor","start")+T(650,160,"溶けたまま残る",9,"currentColor","start",0)+
   '<circle cx="628" cy="182" r="4" fill="#E8C547" stroke="#5A4A20"/><circle cx="638" cy="182" r="4" fill="#D8DDE3" stroke="#5A4A20"/>'+T(648,178,"Ag・Au",9.5,"currentColor","start")+T(648,190,"下に沈む(陽極泥)",9,"currentColor","start",0);
  return o;},
 e:["陽極(粗銅): Cu → Cu²⁺ + 2e⁻ (不純物の Zn・Fe・Ni もイオンになって溶ける)","陰極(純銅): Cu²⁺ + 2e⁻ → Cu (純度 99.99 % 以上の銅)","Ag・Au はイオンにならず、陽極の下に沈む(陽極泥)","Zn²⁺・Fe²⁺・Ni²⁺ は水溶液に残る(イオン化傾向が Cu より大きく、陰極に析出しない)"],
 s:[],k:[]};
IP.si={t:"ケイ素の製法",sub:"ケイ素 Si",c:"#6D5BD0",
 p:[["M110 60 H262 V140"],["M330 150 V262",1],["M498 132 V40 H600"],["M522 284 H650",0,1],["M652 284 H724"]],
 svg:function(){return PILE(30,74,70,"#E8E2C8")+PILE(46,92,60,"#2E2E32")+T(70,112,"ケイ砂 SiO₂ □ + コークス C □",10.5,"currentColor","start",0)+
  '<path d="M220 120 H520 L500 300 H240Z" fill="url(#ipBk)" stroke="#2A1810"/><path d="M236 132 H504 L488 290 H252Z" fill="#2A1810"/><path d="M246 170 H494 L486 250 H254Z" fill="url(#ipFire)"/><rect x="254" y="258" width="232" height="30" fill="url(#ipMolt)"/>'+T(370,278,"液体の Si",10.5,"#5A1A00")+
  '<rect x="560" y="40" width="70" height="56" rx="6" fill="#3A4450" stroke="#9AA6B2"/>'+COIL(570,48,50,40)+T(595,110,"変圧器",9.5,"currentColor","middle",0)+'<path d="M560 60 H452 M560 72 H382 M560 84 H312" fill="none" stroke="#C9A227" stroke-width="2"/>'+[300,370,440].map(function(x){return '<rect x="'+(x-16)+'" y="54" width="32" height="12" rx="3" fill="#7A8694" stroke="#2A3038"/><rect x="'+(x-12)+'" y="20" width="24" height="170" fill="#2E2E34" stroke="#666"/><path d="M'+(x-8)+' 192 L'+x+' 214 L'+(x+8)+' 192" fill="none" stroke="#FFF3B0" stroke-width="2"><animate attributeName="opacity" values="1;.3;1" dur=".5s" repeatCount="indefinite"/></path>';}).join("")+T(370,14,"炭素電極(アーク放電 ・ 約 2000 ℃)",10.5)+T(604,36,"CO ☁",11,"#9AA6B2","start")+
  TANK(650,262,74,40,null,"Si □(固体)")+'<rect x="658" y="276" width="58" height="20" fill="#8A93A8"/>';},
 e:["原料: ケイ砂(二酸化ケイ素 SiO₂)とコークス C を電気炉に入れる","SiO₂ + 2C → Si + 2CO (アーク放電の熱で約 2000 ℃。C が SiO₂ を還元する)","液体の Si を取り出し、冷やして固体にする(さらに精製して、半導体・太陽電池用の高純度 Si にする)"],
 s:[[0,"SiO₂ + C","s",0,1.8],[1,"SiO₂ + 2C → Si","l",1,2.6],[2,"CO","g",1,2],[3,"Si","l",2,1.6],[4,"Si","s",2,1.4]],
 k:[[1,370,214,"□ SiO₂ ＋ □ C"],[2,370,214,["💧 Si","☁ CO"]],[3,370,214,"💧 Si"],[4,370,214,""]]};

function ipHtml(id){var d=IP[id];
 var svg='<svg class="ipsvg" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block" font-family="inherit">'+DEF+d.p.map(function(p,k){return p[1]?"":P(p[0],p[2]);}).join("")+d.svg()+
  d.p.map(function(p,k){return '<path data-p="'+k+'" d="'+p[0]+'" fill="none" stroke="'+d.c+'" stroke-width="2.4" stroke-dasharray="5 5" opacity="0"/>';}).join("")+
  '<g class="ipin"></g><g class="iptk"><rect x="-60" y="-13" width="120" height="26" rx="13" fill="#fff" stroke="'+d.c+'" stroke-width="2.4"/><text x="0" y="5" font-size="13" font-weight="800" text-anchor="middle" fill="#1A2030"></text></g></svg>';
 var eq='<div class="ipeq">'+d.e.map(function(e,i){return '<div class="ipe" data-i="'+i+'" onclick="__ip.jump(this)"><span class="ipn">'+"①②③④⑤⑥"[i]+'</span>'+e.replace(/□/g,CUBEH)+'</div>';}).join("")+'</div>';
 return '<style>.ipw{border-radius:14px;padding:8px;background:rgba(127,140,160,.08)}.iplg{font-size:13px;text-align:right;margin:0 0 4px}.ipeq{margin-top:10px}.ipe{cursor:pointer;padding:8px 12px;margin:5px 0;border-radius:10px;border:1.5px solid rgba(127,140,160,.35);font-size:15.5px;line-height:1.7;transition:background .25s,border-color .25s,transform .25s}.ipe .ipn{font-weight:800;margin-right:8px;color:'+d.c+'}.ipe.on{background:'+d.c+'33;border-color:'+d.c+';transform:translateX(4px);font-weight:700}</style>'+
  '<p class="iplg">☁ 気体 ・ 💧 液体・水溶液 ・ '+CUBEH+' 固体 ・ 下の式を押すと、その段階に移ります</p><div class="ipw" data-ip="'+id+'">'+svg+'</div>'+eq;}
/* 固体の印: □ の文字を立方体の絵に置きかえる */
function CUBEP(cx,cy,r){var a=r*.87,b=r*.5;function q(p){return p.map(function(v){return v[0].toFixed(1)+" "+v[1].toFixed(1);}).join(" L");}
 var T=[cx,cy-r],L=[cx-a,cy-b],Rr=[cx+a,cy-b],C=[cx,cy],BL=[cx-a,cy+b],BR=[cx+a,cy+b],B=[cx,cy+r];
 return '<path class="cbx" d="M'+q([T,Rr,C,L])+'Z" fill="#F1F3F6"/><path class="cbx" d="M'+q([L,C,B,BL])+'Z" fill="#B9C2CE"/><path class="cbx" d="M'+q([C,Rr,BR,B])+'Z" fill="#8792A2"/><path class="cbx" d="M'+q([T,Rr,BR,B,BL,L])+'Z M'+q([L,C,Rr])+' M'+q([C,B])+'" fill="none" stroke="#2A3038" stroke-width=".9" stroke-linejoin="round"/>';}
var CUBEH='<svg viewBox="-9 -10 18 20" style="width:1.2em;height:1.2em;vertical-align:-.22em">'+CUBEP(0,0,8.4)+'</svg>';
function cubeify(root){if(!root)return;var ns="http://www.w3.org/2000/svg";
 root.querySelectorAll("text").forEach(function(t){var s=t.textContent,par=t.parentNode;
  par.querySelectorAll('[data-cbf]').forEach(function(x){if(x._f===t)x.remove();});if(s.indexOf("□")<0)return;
  var g=document.createElementNS(ns,"g");g.setAttribute("data-cbf","1");g._f=t;var o="";
  for(var i=0;i<s.length;i++)if(s[i]==="□"){try{var e=t.getExtentOfChar(i),r=e.height*.4;o+=CUBEP(e.x+e.width/2,e.y+e.height*.52,r);}catch(z){}}
  if(!t._cb){t._cb=1;t.innerHTML=t.innerHTML.replace(/□/g,'<tspan fill-opacity="0" stroke-opacity="0">□</tspan>');}
  g.innerHTML=o;par.insertBefore(g,t.nextSibling);});}
/* 装置に入ったものを、その装置の中に札(チップ)で残す。d.k=[[完了したステップ(-1=最初から),x,y,文字 or [行...]],...] */
function ipChips(w,d){var g=w.querySelector(".ipin");if(!g||!d.k)return;var k=w._k,m={},o="",i;
 d.k.forEach(function(c){var key=c[1]+","+c[2];if(!m[key])m[key]=[];m[key].push(c);});
 var N=d.s.length+1;for(i in m){var best=null,bv=-1e9;m[i].forEach(function(c){var v=c[0]<=k?c[0]:(w._cyc&&c[0]>=0?c[0]-N:-1e9);if(v>bv){bv=v;best=c;}});if(!best||bv<-1e8)continue;
  var L=typeof best[3]==="string"?[best[3]]:best[3];if(!L.length||!L[0])continue;
  var wd=Math.max.apply(null,L.map(function(t){return t.length;}))*9.4+18,h=L.length*16+6;
  o+='<g transform="translate('+best[1]+' '+best[2]+')"><rect x="'+(-wd/2)+'" y="'+(-h/2)+'" width="'+wd+'" height="'+h+'" rx="9" fill="#fff" fill-opacity=".9" stroke="'+d.c+'" stroke-width="1.6"/>'+
   L.map(function(t,j){return '<text y="'+(-h/2+15+j*16)+'" font-size="11.5" font-weight="800" text-anchor="middle" fill="#1A2030">'+t+'</text>';}).join("")+'</g>';}
 g.innerHTML=o;cubeify(g);}
/* 動かす(資料の画面に .ipw があるあいだだけ) */
window.__ip={tot:function(w){return IP[w.getAttribute("data-ip")].s.reduce(function(a,b){return a+b[4];},0);},jump:function(el){var w=document.querySelector(".ipw");if(!w)return;var d=IP[w.getAttribute("data-ip")];if(d.still)return;var i=+el.getAttribute("data-i"),t=0,k;for(k=0;k<d.s.length;k++){if(d.s[k][3]===i)break;t+=d.s[k][4];}w._t0=performance.now()-t*1000;}};
if(!window.__ipTick)window.__ipTick=setInterval(function(){var w=document.querySelector(".ipw");if(!w)return;var d=IP[w.getAttribute("data-ip")];if(!d)return;
 if(!w._t0)w._t0=performance.now();if(!w._cbd){w._cbd=1;cubeify(w.querySelector("svg"));}if(d.still){if(!w._st){w._st=1;var t0=w.querySelector(".iptk");if(t0)t0.style.display="none";w.parentNode.querySelectorAll(".ipe").forEach(function(e){e.classList.add("on");});}return;}var tot=d.s.reduce(function(a,b){return a+b[4];},0),t=((performance.now()-w._t0)/1000)%tot,k=0;while(k<d.s.length-1&&t>=d.s[k][4]){t-=d.s[k][4];k++;}
 var st=d.s[k],path=w.querySelector('[data-p="'+st[0]+'"]'),tk=w.querySelector(".iptk");if(!path||!tk)return;var L=path.getTotalLength(),f=Math.min(1,t/(st[4]*.85)),pt=path.getPointAtLength(L*f);
 tk.setAttribute("transform","translate("+pt.x.toFixed(1)+" "+pt.y.toFixed(1)+")");
 if(w._k!==k){w._k=k;var tx=tk.querySelector("text"),lab=ST[st[2]]+" "+st[1],wd=Math.max(56,lab.length*12.5+14);tx.textContent=lab;tx._cb=0;cubeify(tk);var r=tk.querySelector("rect");r.setAttribute("x",-wd/2);r.setAttribute("width",wd);
  w.querySelectorAll("[data-p]").forEach(function(p){p.setAttribute("opacity",+p.getAttribute("data-p")===st[0]?".9":"0");});
  if(w._pk!=null&&k<w._pk)w._cyc=1;w._pk=k;ipChips(w,d);
  var eqs=w.parentNode.querySelectorAll(".ipe");eqs.forEach(function(e){e.classList.toggle("on",+e.getAttribute("data-i")===st[3]);});}},40);

var order=["haber","ostwald","contact","solvay","membrane","blast","hall","copper","si"];
SH["工業と材料"]=order.map(function(id){var d=IP[id],x={t:d.t+" ― "+d.sub,sub:"第16回で紹介 ・ 動く装置図",c:d.c};Object.defineProperty(x,"html",{get:function(){return ipHtml(id);},enumerable:true});return x;});
})();

/* ========== 無機化学の資料: 銅と亜鉛の錯イオン・いろいろな錯イオン(動く解説ページ) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var PG="<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>銅の錯イオンが正四面体にならない理由(亜鉛との比較アニメーション)<\/title>\n<style>\n:root{--bg:#0b1322;--panel:#13203a;--line:#26385c;--tx:#e9f0ff;--mu:#9db0d3;--ac:#ffb454;--zn:#8fd0ff;--cu:#ff9a56}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--tx);font-family:\"Noto Sans JP\",\"Hiragino Sans\",\"Yu Gothic\",system-ui,sans-serif;line-height:1.8}\nheader{padding:16px 20px 2px;max-width:1280px;margin:auto}\nh1{font-size:20px;margin:0}\n.sub{color:var(--mu);font-size:13px}\nnav{display:flex;gap:6px;flex-wrap:wrap;padding:10px 20px 4px;max-width:1280px;margin:auto}\nnav button{background:var(--panel);color:var(--mu);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer}\nnav button.on{background:var(--ac);color:#201400;border-color:var(--ac);font-weight:700}\n.main{display:grid;grid-template-columns:minmax(0,1fr) 370px;gap:16px;padding:8px 20px 12px;max-width:1280px;margin:auto}\n@media(max-width:920px){.main{grid-template-columns:1fr}}\n.stage{background:#0e1a30;border:1px solid var(--line);border-radius:14px;overflow:hidden}\ncanvas{display:block;width:100%;aspect-ratio:800/520}\n#cv2{display:none;aspect-ratio:800/360;border-top:1px solid var(--line)}\n.ctl{padding:10px 14px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:14px}\n.ctl[hidden],.ctl .opt[hidden]{display:none}\n.btn{background:var(--panel);color:var(--tx);border:1px solid var(--line);border-radius:8px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer}\n.btn:hover{border-color:var(--ac)}\n.btn.on{border-color:var(--ac);background:#2a2110}\ninput[type=range]{width:min(320px,60vw);accent-color:#ffb454}\n.side{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px 18px;align-self:start}\n.side h2{font-size:17px;margin:0 0 8px;color:var(--ac)}\n.side p{margin:0 0 10px;font-size:14.5px}\n.key{background:#1d2e52;border-left:4px solid var(--ac);padding:8px 12px;border-radius:6px;margin:10px 0 0;font-size:14.5px}\n.dl{margin:8px 0;font-size:14px}.dl div{display:flex;gap:8px;padding:3px 0;border-bottom:1px dashed #26385c}.dl b{min-width:5.2em;color:#9db0d3;font-weight:500}\n.zn{color:var(--zn);font-weight:700}.cu{color:var(--cu);font-weight:700}\n.bar{display:flex;gap:10px;align-items:center;padding:4px 20px 24px;max-width:1280px;margin:auto}\n.bar .grow{flex:1;height:6px;background:var(--line);border-radius:3px;overflow:hidden}\n.bar .grow i{display:block;height:100%;background:var(--ac);width:0}\n<\/style>\n<\/head>\n<body>\n<header>\n  <h1>銅の錯イオンはなぜ正四面体にならないのか — 亜鉛との比較<\/h1>\n  <div class=\"sub\">[Zn(NH₃)₄]²⁺(正四面体)と [Cu(NH₃)₄]²⁺(平面四角形)の違いを、d電子から読み解く<\/div>\n<\/header>\n<nav id=\"nav\"><\/nav>\n<div class=\"main\">\n  <div class=\"stage\">\n    <canvas id=\"cv\" width=\"800\" height=\"520\"><\/canvas>\n    <canvas id=\"cv2\" width=\"800\" height=\"360\"><\/canvas>\n    <div class=\"ctl\" id=\"ctl2\" hidden>\n      <button class=\"btn\" id=\"bRand\">ランダムに置きなおす<\/button>\n      <button class=\"btn\" id=\"bPlanar\">平面四角形から始める<\/button>\n    <\/div>\n    <div class=\"ctl\" id=\"ctl4\" hidden>\n      <span>配位子の並び:<\/span>\n      <button class=\"btn on\" id=\"bArrP\">平面四角形<\/button>\n      <button class=\"btn\" id=\"bArrT\">正四面体<\/button>\n    <\/div>\n    <div class=\"ctl\" id=\"ctl8\" hidden>\n      <span>形で絞り込み:<\/span>\n      <button class=\"btn on\" data-f=\"all\">すべて<\/button>\n      <button class=\"btn\" data-f=\"linear\">直線形<\/button>\n      <button class=\"btn\" data-f=\"tetra\">正四面体<\/button>\n      <button class=\"btn\" data-f=\"planar\">平面四角形<\/button>\n      <button class=\"btn\" data-f=\"octa\">正八面体<\/button>\n    <\/div>\n    <div class=\"ctl\" id=\"ctl56\" hidden>\n      <span>正四面体<\/span><input type=\"range\" id=\"sl\" min=\"0\" max=\"1000\" value=\"0\"><span>平面四角形<\/span>\n      <label><input type=\"checkbox\" id=\"auto\" checked> 自動で往復<\/label>\n      <span class=\"opt\" id=\"metalOpt\"><button class=\"btn on\" id=\"mZn\">Zn²⁺(3d¹⁰)<\/button> <button class=\"btn\" id=\"mCu\">Cu²⁺(3d⁹)<\/button><\/span>\n    <\/div>\n  <\/div>\n  <aside class=\"side\" id=\"side\"><\/aside>\n<\/div>\n<div class=\"bar\">\n  <button class=\"btn\" id=\"prev\">◀ 戻る<\/button>\n  <button class=\"btn\" id=\"play\">▶ 自動再生<\/button>\n  <button class=\"btn\" id=\"next\">次へ ▶<\/button>\n  <div class=\"grow\"><i id=\"prog\"><\/i><\/div>\n  <span class=\"sub\" id=\"cnt\">1 / 7<\/span>\n<\/div>\n\n<script>\n(()=>{\nconst W=800,H=520;\nconst cv=document.getElementById('cv'),ctx1=cv.getContext('2d');let ctx=ctx1;\nconst cv2=document.getElementById('cv2'),ctx2=cv2.getContext('2d');const W2=800,H2=360;\nlet dpr=1;\nfunction fit(){dpr=Math.min(window.devicePixelRatio||1,2);const w=cv.clientWidth||800;cv.width=Math.round(w*dpr);cv.height=Math.round(w*dpr*H/W);}\nwindow.addEventListener('resize',fit);fit();\nconst FONT='\"Noto Sans JP\",\"Hiragino Sans\",\"Yu Gothic\",sans-serif';\nconst C={zn:'#8fd0ff',cu:'#ff9a56',lig:'#5d8dff',tx:'#e9f0ff',mu:'#9db0d3',ac:'#ffb454',ok:'#6ee7a8',bad:'#ff6b6b',dk:'#0b1322'};\nconst clamp=(v,a,b)=>Math.max(a,Math.min(b,v));\nconst ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);\nconst seg=(t,a,b)=>ease((t-a)/(b-a));\nfunction T(s,x,y,size=16,col=C.tx,al='center',wt=500){ctx.font=`${wt} ${size}px ${FONT}`;ctx.fillStyle=col;ctx.textAlign=al;ctx.textBaseline='middle';ctx.fillText(s,x,y);}\nfunction RR(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}\nfunction line(x1,y1,x2,y2,col,w=1,dash){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();}\nfunction arrow(x,y,up,col){const h=11;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=2;const y1=up?y+h:y-h,y2=up?y-h:y+h;ctx.beginPath();ctx.moveTo(x,y1);ctx.lineTo(x,y2);ctx.stroke();const s=up?1:-1;ctx.beginPath();ctx.moveTo(x,y2);ctx.lineTo(x-4.5,y2+s*7);ctx.lineTo(x+4.5,y2+s*7);ctx.closePath();ctx.fill();ctx.restore();}\n\n/* ---------- 3D ---------- */\nconst TH0=Math.acos(1/Math.sqrt(3));\nconst thOf=t=>TH0+(Math.PI/2-TH0)*t;\nfunction ligPos(th){const s=Math.sin(th),c=Math.cos(th);return [[s,c,0],[0,-c,s],[-s,c,0],[0,-c,-s]];}\nfunction proj(p,a,b,cx,cy,S){\n  const x=p[0]*Math.cos(a)+p[2]*Math.sin(a),z=-p[0]*Math.sin(a)+p[2]*Math.cos(a),y=p[1];\n  const y2=y*Math.cos(b)-z*Math.sin(b),z2=y*Math.sin(b)+z*Math.cos(b);\n  const f=1/(1-z2*0.18);\n  return {x:cx+x*S*f,y:cy-y2*S*f,z:z2,f};\n}\nfunction sphere(x,y,r,col,alpha=1){\n  ctx.save();ctx.globalAlpha=alpha;\n  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=col;ctx.fill();\n  const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);\n  g.addColorStop(0,'rgba(255,255,255,.65)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,40,.45)');\n  ctx.fillStyle=g;ctx.fill();ctx.restore();\n}\nfunction complex(o){\n  const {cx,cy,S,pos,a,b,metal,mcol,aura,alpha=1}=o;\n  const P=pos.map(p=>proj(p,a,b,cx,cy,S)),M={x:cx,y:cy,z:0,f:1};\n  ctx.save();ctx.globalAlpha=alpha;\n  if(aura){const g=ctx.createRadialGradient(cx,cy,5,cx,cy,S*1.6);g.addColorStop(0,aura+'66');g.addColorStop(1,aura+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,S*1.6,0,7);ctx.fill();}\n  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)line(P[i].x,P[i].y,P[j].x,P[j].y,'rgba(157,176,211,.35)',1.2,[4,4]);\n  const items=[{m:true,z:0},...P.map((p,i)=>({m:false,z:p.z,i}))].sort((u,v)=>u.z-v.z);\n  const rm=.2*S,rl=.17*S;\n  for(const it of items){\n    if(it.m){sphere(cx,cy,rm,mcol);T(metal,cx,cy+1,Math.max(10,rm*.8),C.dk,'center',700);}\n    else{\n      const p=P[it.i];const dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy)||1;\n      line(cx+dx/d*rm*.8,cy+dy/d*rm*.8,p.x,p.y,'#c9d6f2',Math.max(2,S*.03));\n      sphere(p.x,p.y,rl*p.f,C.lig);T('NH₃',p.x,p.y+1,Math.max(8,rl*p.f*.72),'#fff','center',700);\n    }\n  }\n  ctx.restore();\n}\n\n/* ---------- 状態 ---------- */\nlet step=0,lt=0,animT=0,playing=false;\nconst morph={t:0,auto:true,dir:1,hold:1};\nlet metal='Zn';\nlet arr='planar';\nconst norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];};\nconst dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];\n\n/* 配位子間反発 */\nfunction Rep(P){let r=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){r+=1/Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1],P[i][2]-P[j][2]);}return r;}\nconst R0=Rep(ligPos(TH0)),R1=Rep(ligPos(Math.PI/2));\n/* d軌道エネルギー(模式) */\nconst ORB=['dz²','dxy','dxz','dyz','dx²−y²'];\nconst E0=[-.6,-.6,.4,.4,.4],E1=[-.5,.3,-.8,-.8,1.8];\nconst levels=t=>E0.map((e,i)=>e+(E1[i]-e)*t);\nfunction fillOrb(n,E){const ord=[0,1,2,3,4].sort((i,j)=>E[i]-E[j]||i-j);const c=[0,0,0,0,0];let k=n;for(const i of ord){const m=Math.min(2,k);c[i]=m;k-=m;}return c;}\nfunction dSum(n,t){const E=levels(t),c=fillOrb(n,E);return c.reduce((s,v,i)=>s+v*E[i],0);}\nconst K=10,KD=2;\nconst eRep=t=>K*(Rep(ligPos(thOf(t)))-R0);\nconst eCu=t=>eRep(t)+KD*(dSum(9,t)-dSum(9,0));\n\n/* ---------- step1 ---------- */\nfunction s1(){\n  const k=seg(lt,0,1.2),a=animT*.6,b=.5;\n  T('どちらも NH₃ が4個結合した「4配位」の錯イオン',400,30,18,C.tx);\n  complex({cx:200,cy:215,S:100*k,pos:ligPos(TH0),a,b,metal:'Zn',mcol:C.zn});\n  complex({cx:600,cy:215,S:100*k,pos:ligPos(Math.PI/2),a,b,metal:'Cu',mcol:C.cu,aura:'#3b6dff'});\n  const f1=seg(lt,1,2),f2=seg(lt,2.2,3.2),f3=seg(lt,3.6,4.6);\n  ctx.globalAlpha=f1;\n  T('[Zn(NH₃)₄]²⁺',200,345,22,C.zn,'center',700);T('[Cu(NH₃)₄]²⁺',600,345,22,C.cu,'center',700);\n  ctx.globalAlpha=f2;\n  T('正四面体',200,383,22,C.tx,'center',700);T('平面四角形(正方形)',600,383,22,C.tx,'center',700);\n  T('無色',200,412,15,C.mu);T('深青色',600,412,15,'#7fa6ff');\n  ctx.globalAlpha=f3;\n  T('配位子どうしの角度 109.5°',200,440,15,C.ok);T('配位子どうしの角度 90°(同一平面)',600,440,15,C.ok);\n  ctx.globalAlpha=1;\n  const pulse=.7+.3*Math.sin(animT*3);\n  ctx.globalAlpha=seg(lt,5,6)*pulse+(seg(lt,5,6)>0?0:0);\n  T('同じ4配位なのに、なぜ銅だけ四面体にならない?',400,490,19,C.ac,'center',700);\n  ctx.globalAlpha=1;\n}\n\n/* ---------- step2 ---------- */\nlet sim={pts:[]};\nfunction simReset(mode){\n  if(mode==='planar')sim.pts=ligPos(Math.PI/2).map(p=>norm(p.map(v=>v+(Math.random()-.5)*.1)));\n  else{sim.pts=[];for(let i=0;i<4;i++){let p;do{p=norm([Math.random()-.5,Math.random()-.5,Math.random()-.5]);}while(sim.pts.some(q=>dot(p,q)>.85));sim.pts.push(p);}}\n}\nfunction simStep(dt){\n  const eta=Math.min(2.6*dt,.08),P=sim.pts,F=P.map(()=>[0,0,0]);\n  for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(i===j)continue;const d=[P[i][0]-P[j][0],P[i][1]-P[j][1],P[i][2]-P[j][2]];const r2=Math.max(dot(d,d),.02);const inv=1/(r2*Math.sqrt(r2));for(let k=0;k<3;k++)F[i][k]+=d[k]*inv;}\n  for(let i=0;i<4;i++){const rad=dot(F[i],P[i]);const f=F[i].map((v,k)=>v-rad*P[i][k]);P[i]=norm(P[i].map((v,k)=>v+eta*f[k]));}\n}\nfunction s2(){\n  complex({cx:230,cy:255,S:150,pos:sim.pts,a:animT*.45,b:.45,metal:'Zn',mcol:C.zn});\n  T('配位子どうしは負電荷(非共有電子対)で反発し合う',400,30,17,C.tx);\n  const R=Rep(sim.pts);let mn=180,mx=0;\n  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const ang=Math.acos(clamp(dot(sim.pts[i],sim.pts[j]),-1,1))*180/Math.PI;mn=Math.min(mn,ang);mx=Math.max(mx,ang);}\n  const bx=470,bw=290,lo=3.5,hi=5.0,X=v=>bx+(clamp(v,lo,hi)-lo)/(hi-lo)*bw;\n  T('配位子間の反発エネルギー(Σ 1/r)',bx+bw/2,95,15,C.mu);\n  RR(bx,115,bw,22,6);ctx.fillStyle='#1b2b4d';ctx.fill();\n  const g=ctx.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#6ee7a8');g.addColorStop(1,'#ff6b6b');\n  RR(bx,115,X(R)-bx,22,6);ctx.fillStyle=g;ctx.fill();\n  line(X(R0),108,X(R0),145,C.ok,2);T('正四面体',X(R0),160,13,C.ok);\n  line(X(R1),108,X(R1),145,C.bad,2);T('平面四角形',X(R1)+8,180,13,C.bad);\n  T('いまの値 '+R.toFixed(2),bx+bw/2,215,18,C.tx,'center',700);\n  T('配位子どうしの角度  最小 '+mn.toFixed(0)+'° 〜 最大 '+mx.toFixed(0)+'°',bx+bw/2,250,15,C.mu);\n  const done=R<R0+.012;\n  if(done){T('✔ 正四面体(すべて 109.5°)に落ち着いた',bx+bw/2,295,17,C.ok,'center',700);\n    T('4点を最も離す配置 = 反発が最小',bx+bw/2,325,15,C.tx);}\n  else{T('反発を減らすように動いている…',bx+bw/2,295,16,C.ac);}\n  RR(470,355,290,120,10);ctx.fillStyle='#142443';ctx.fill();\n  T('Zn²⁺ は d電子が満杯(次ページ)で',615,382,14.5,C.tx);T('向きによる得も損もない。',615,406,14.5,C.tx);\n  T('→ 反発だけで形が決まり',615,436,14.5,C.tx);T('正四面体になる',615,458,16,C.zn,'center',700);\n}\n\n/* ---------- step3 ---------- */\nfunction drawBoxes(cx,y,n,t0,col){\n  const bw=44,gap=8,x0=cx-(5*bw+4*gap)/2;\n  const ord=[];for(let i=0;i<5;i++)ord.push([i,true]);for(let i=0;i<5;i++)ord.push([i,false]);\n  for(let i=0;i<5;i++){RR(x0+i*(bw+gap),y-24,bw,48,6);ctx.strokeStyle='#4a6194';ctx.lineWidth=1.5;ctx.stroke();}\n  for(let k=0;k<n;k++){const [i,up]=ord[k];const f=seg(lt,t0+k*.28,t0+k*.28+.3);if(f<=0)continue;\n    ctx.globalAlpha=f;const bx=x0+i*(bw+gap)+(up?bw*.33:bw*.67);arrow(bx,y+(1-f)*-8,up,col);ctx.globalAlpha=1;}\n  if(n===9){const f=seg(lt,t0+9*.28,t0+9*.28+.4);if(f>0){const i=4;const bx=x0+i*(bw+gap)+bw*.67;ctx.globalAlpha=f;ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle=C.bad;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(bx,y,10,0,7);ctx.stroke();ctx.restore();ctx.globalAlpha=1;}}\n}\nfunction s3(){\n  T('Zn²⁺ と Cu²⁺ の d電子',400,28,18,C.tx);\n  T('Zn²⁺',200,70,24,C.zn,'center',700);T('Cu²⁺',600,70,24,C.cu,'center',700);\n  T('[Ar] 3d¹⁰ 4s²  →  4s の2個を失う',200,105,14,C.mu);\n  T('[Ar] 3d¹⁰ 4s¹  →  4s の1個と 3d の1個を失う',600,105,14,C.mu);\n  T('3d¹⁰',200,152,26,C.zn,'center',700);T('3d⁹',600,152,26,C.cu,'center',700);\n  drawBoxes(200,215,10,.8,C.zn);drawBoxes(600,215,9,.8,C.cu);\n  T('5つの 3d軌道',200,258,13,C.mu);T('5つの 3d軌道',600,258,13,C.mu);\n  const f=seg(lt,4.2,5.4);ctx.globalAlpha=f;\n  // Zn: sphere\n  const g=ctx.createRadialGradient(200,360,5,200,360,58);g.addColorStop(0,'#cfeaff');g.addColorStop(1,'#3c7fb0');\n  ctx.beginPath();ctx.arc(200,360,56,0,7);ctx.fillStyle=g;ctx.fill();\n  T('満杯 → 電子雲は',200,440,15,C.tx);T('どの方向も同じ(球対称)',200,462,15,C.tx);\n  // Cu: lumpy with hole\n  const g2=ctx.createRadialGradient(600,360,5,600,360,58);g2.addColorStop(0,'#ffd9bd');g2.addColorStop(1,'#c26a2a');\n  ctx.beginPath();ctx.arc(600,360,56,0,7);ctx.fillStyle=g2;ctx.fill();\n  ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.fillStyle='rgba(11,19,34,.82)';\n  ctx.beginPath();for(let k=0;k<=360;k+=3){const ph=k*Math.PI/180;const r=56*Math.abs(Math.cos(2*ph));const x=600+r*Math.cos(ph),y=360-r*Math.sin(ph);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();\n  T('空席',600,360,15,C.ac,'center',700);\n  T('1つ空席 → 電子雲は',600,440,15,C.tx);T('向きによって偏る(球対称でない)',600,462,15,C.tx);\n  ctx.globalAlpha=1;\n  line(400,130,400,480,'#26385c',1,[4,6]);\n}\n\n/* ---------- step4 ---------- */\nfunction lobe(cx,cy,R,phi0,rgb,alpha){\n  ctx.beginPath();\n  for(let k=0;k<=360;k+=3){const ph=k*Math.PI/180,r=R*Math.abs(Math.cos(2*(ph-phi0)));const x=cx+r*Math.cos(ph),y=cy-r*Math.sin(ph);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}\n  ctx.closePath();ctx.fillStyle=`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;ctx.fill();\n  ctx.strokeStyle=`rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`;ctx.lineWidth=2;ctx.stroke();\n}\nconst OV={planar:{dx2:1,dxy:0},tetra:{dx2:.35,dxy:0}};\nlet arrK=1,DT=.016;\nfunction ligAt(p,S,alpha=1){sphere(p.x,p.y,.17*S*p.f,C.lig,alpha);T('NH₃',p.x,p.y+1,Math.max(8,.17*S*p.f*.72),'#fff','center',700);}\nfunction orbScene(cx,cy,S,phi0,rgb,o,p,a,b){\n  const sc=1.45-.5*p;\n  const pos=ligPos(thOf(arrK)).map(q=>q.map(v=>v*sc));\n  const P=pos.map(q=>proj(q,a,b,cx,cy,S)),PL=pos.map(q=>proj([q[0],0,q[2]],a,b,cx,cy,S));\n  const Q=(x,y,z)=>proj([x,y,z],a,b,cx,cy,S);\n  // 基準面(円)と軸\n  ctx.save();ctx.fillStyle='rgba(90,120,190,.10)';ctx.strokeStyle='rgba(120,150,210,.5)';ctx.setLineDash([4,4]);ctx.lineWidth=1.2;\n  ctx.beginPath();for(let k=0;k<=64;k++){const ph=k/64*Math.PI*2,q=Q(1.35*Math.cos(ph),0,1.35*Math.sin(ph));k?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);}ctx.fill();ctx.stroke();ctx.restore();\n  const ax=(x1,y1,z1,x2,y2,z2,lab,lx,ly,lz)=>{const u=Q(x1,y1,z1),v=Q(x2,y2,z2);line(u.x,u.y,v.x,v.y,'#3a5084',1);const l=Q(lx,ly,lz);T(lab,l.x,l.y,13,C.mu);};\n  ax(-1.35,0,0,1.35,0,0,'x',1.55,0,0);ax(0,0,-1.35,0,0,1.35,'y',0,0,1.55);ax(0,-1.1,0,0,1.1,0,'z',0,1.28,0);\n  // 面からの高さ(点線)\n  if(arrK<.97)for(let i=0;i<4;i++)line(P[i].x,P[i].y,PL[i].x,PL[i].y,'rgba(255,180,84,.7)',1.5,[3,3]);\n  P.filter(q=>q.z<0).forEach(q=>ligAt(q,S,.85));\n  // d軌道の花びら\n  ctx.beginPath();\n  for(let k=0;k<=360;k+=3){const ph=k*Math.PI/180,r=.74*Math.abs(Math.cos(2*(ph-phi0)));const q=Q(r*Math.cos(ph),0,r*Math.sin(ph));k?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);}\n  ctx.closePath();ctx.fillStyle=`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${.4+.3*o})`;ctx.fill();ctx.strokeStyle=`rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;ctx.lineWidth=2;ctx.stroke();\n  sphere(cx,cy,.13*S,C.cu);\n  P.filter(q=>q.z>=0).forEach(q=>ligAt(q,S));\n}\nfunction orbPanel(cx,name,phi0,ov,statTxt,statCol){\n  const cy=205,S=86,p=.5+.5*Math.sin(animT*1.6-Math.PI/2),o=ov*p;\n  const rgb=[Math.round(80+175*o),Math.round(140-50*o),Math.round(255-175*o)];\n  orbScene(cx,cy,S,phi0,rgb,o,p,animT*.5,.62);\n  T(name,cx,cy+158,20,C.tx,'center',700);\n  RR(cx-100,cy+178,200,12,6);ctx.fillStyle='#1b2b4d';ctx.fill();\n  if(o>.02){RR(cx-100,cy+178,Math.max(8,200*o),12,6);ctx.fillStyle=`rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;ctx.fill();}\n  T(statTxt,cx,cy+206,14,statCol,'center',700);\n}\nfunction s4(){\n  arrK+=((arr==='planar'?1:0)-arrK)*Math.min(1,DT*3);\n  T(arrK>.5?'配位子が同じ平面内の x・y 軸上から近づく':'配位子が面の上下(z方向)に浮いて近づく(橙の点線 = 面からの高さ)',400,26,16,C.tx);\n  const ox=OV.tetra.dx2+(OV.planar.dx2-OV.tetra.dx2)*arrK;\n  orbPanel(200,'dx²−y² 軌道',0,ox,ox>.8?'大きく不安定化 ↑↑':'少しだけ不安定化 ↑',ox>.8?C.bad:C.ac);\n  orbPanel(600,'dxy 軌道',Math.PI/4,0,'ほとんど影響なし',C.ok);\n  T('(ゆっくり回転します。配位子が近づくほど反発が大きく、エネルギーが上がる)',400,500,13,C.mu);\n}\n\n/* ---------- step5 ---------- */\nfunction metalInfo(){return metal==='Zn'?{n:10,col:C.zn,name:'Zn²⁺',aura:null}:{n:9,col:C.cu,name:'Cu²⁺',aura:'#3b6dff'};}\nfunction s5(){\n  const t=morph.t,mi=metalInfo();\n  complex({cx:175,cy:225,S:105,pos:ligPos(thOf(t)),a:animT*.5,b:.45,metal:metal,mcol:mi.col,aura:mi.aura});\n  T(mi.name+(metal==='Zn'?'(3d¹⁰)':'(3d⁹)'),175,70,20,mi.col,'center',700);\n  T(t<.04?'正四面体':t>.96?'平面四角形':'ゆがんでいく…',175,365,18,C.tx,'center',700);\n  T('∠(上の2個)= '+(2*thOf(t)*180/Math.PI).toFixed(0)+'°',175,392,14,C.mu);\n  // energy diagram\n  const E=levels(t),cnt=fillOrb(mi.n,E),X0=365,dx=75,Y=e=>285-e*92;\n  T('d軌道のエネルギー(模式図)',580,28,16,C.tx);\n  line(X0-20,Y(0),X0+5*dx-30,Y(0),'#3b4f7c',1,[3,4]);T('球対称の基準',X0-14,Y(0)-10,11,C.mu,'left');\n  const hole=(mi.n===9)?[0,1,2,3,4].filter(i=>cnt[i]===1)[0]:-1;\n  for(let i=0;i<5;i++){\n    const x=X0+i*dx,y=Y(E[i]);\n    line(x,y,x+50,y,i===hole?C.cu:'#cfe0ff',4);\n    for(let k=0;k<cnt[i];k++)arrow(x+(k===0?16:34),y-14,k===0,mi.col);\n    T(ORB[i],x+25,Y(-1.05)+22,13,i===4?C.ac:C.mu,'center',i===4?700:500);\n    ctx.save();ctx.setLineDash([2,4]);ctx.strokeStyle='rgba(120,150,200,.25)';ctx.beginPath();ctx.moveTo(x+25,y);ctx.lineTo(x+25,Y(-1.05)+6);ctx.stroke();ctx.restore();\n  }\n  if(t<.06){T('e(低)',X0+25+dx*.5,Y(-.6)+22,13,C.ok);T('t₂(高)',X0+dx*3,Y(.4)-46,13,C.ok);}\n  if(t>.9)T('配位子が真正面にくる → 一気に上昇',X0+4*dx-12,Y(1.8)+1,12,C.ac,'right');\n  // gauge\n  const tot=dSum(mi.n,t),gy=472,gx=480;\n  T('d電子の合計エネルギー(球対称 = 0)',580,438,14,C.mu);\n  line(gx,gy,gx+200,gy,'#3b4f7c',1);line(gx+100,gy-12,gx+100,gy+12,'#6c82b0',1.5);\n  const w=tot/1.8*100;\n  RR(Math.min(gx+100,gx+100+w),gy-9,Math.max(2,Math.abs(w)),18,4);ctx.fillStyle=tot<-.01?C.ok:'#6c82b0';ctx.fill();\n  T(tot<-.005?'−'+Math.abs(tot).toFixed(2)+'(安定化)':'±0(得も損もない)',gx+100,gy+27,15,tot<-.005?C.ok:C.tx,'center',700);\n  if(metal==='Cu'&&t<.12){RR(20,415,330,88,10);ctx.fillStyle='#2a1a1a';ctx.fill();ctx.strokeStyle=C.bad;ctx.lineWidth=1.5;ctx.stroke();\n    T('t₂軌道に5個 → 空席の置き場所が3通り',185,440,13.5,C.tx);T('(縮退)= 不安定のサイン',185,462,13.5,C.tx);T('→ 形がゆがむ(ヤーン・テラー効果)',185,486,13.5,C.ac,'center',700);}\n  if(metal==='Zn'&&t>.5){T('全部詰まっているので上がった分と',185,440,13.5,C.tx);T('下がった分が打ち消し合う',185,462,13.5,C.tx);}\n  if(metal==='Cu'&&t>.5){T('下がった軌道は満杯、上がった軌道は',185,440,13.5,C.tx);T('電子1個だけ → 差し引きで得!',185,462,13.5,C.ok,'center',700);}\n}\n\n/* ---------- step6 ---------- */\nfunction s6(){\n  const t=morph.t;\n  const px=80,py=60,pw=430,ph=310,Ymin=-1.6,Ymax=2.1;\n  const X=u=>px+u*pw,Y=e=>py+(Ymax-e)/(Ymax-Ymin)*ph;\n  T('全体のエネルギー = 配位子どうしの反発 + d電子のエネルギー(模式)',400,26,15,C.tx);\n  line(px,py,px,py+ph,'#4a6194',1.5);line(px,Y(0),px+pw,Y(0),'#4a6194',1);\n  T('相対エネルギー',px-4,py-14,12,C.mu,'left');\n  T('正四面体',px,py+ph+20,13,C.mu);T('平面四角形',px+pw,py+ph+20,13,C.mu);\n  const curve=(fn,col,w,dash)=>{ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;if(dash)ctx.setLineDash(dash);ctx.beginPath();for(let i=0;i<=60;i++){const u=i/60;const x=X(u),y=Y(fn(u));i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.restore();};\n  curve(eRep,'#8a98b8',2,[5,4]);curve(u=>eRep(u),C.zn,3.5);curve(eCu,C.cu,3.5);\n  T('Zn²⁺ = 反発のみ',X(.62),Y(eRep(.62))-26,14,C.zn,'center',700);\n  T('Cu²⁺',X(.48),Y(eCu(.48))+22,14,C.cu,'center',700);\n  const dot1=(u,e,col)=>{ctx.beginPath();ctx.arc(X(u),Y(e),7,0,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();};\n  dot1(t,eRep(t),C.zn);dot1(t,eCu(t),C.cu);\n  line(X(t),py,X(t),py+ph,'rgba(255,255,255,.18)',1,[3,4]);\n  // minima\n  T('★最安定',X(0),Y(eRep(0))+22,13,C.zn,'center',700);\n  T('★最安定',X(1)-52,Y(eCu(1))+14,13,C.cu,'center',700);\n  complex({cx:660,cy:150,S:78,pos:ligPos(thOf(t)),a:animT*.5,b:.45,metal:'M',mcol:'#cfd8ee'});\n  T('現在の形',660,50,13,C.mu);\n  // table\n  const rows=[['Zn²⁺',C.zn,eRep(t),0],['Cu²⁺',C.cu,eRep(t),KD*(dSum(9,t)-dSum(9,0))]];\n  T('反発(増)',600,295,12,C.mu);T('d電子',680,295,12,C.mu);T('合計',755,295,12,C.mu);\n  rows.forEach((r,i)=>{const y=325+i*34;T(r[0],520,y,15,r[1],'left',700);\n    T('+'+r[2].toFixed(2),600,y,15,C.tx);T(r[3]===0?'0':r[3].toFixed(2),680,y,15,r[3]<0?C.ok:C.tx);\n    const tot=r[2]+r[3];T((tot>=0?'+':'')+tot.toFixed(2),755,y,16,tot<0?C.ok:C.bad,'center',700);});\n  RR(20,415,760,92,10);ctx.fillStyle='#142443';ctx.fill();\n  T('Zn²⁺ :d電子の項は常に 0 → 反発が最小の「正四面体」が最安定',400,442,15,C.zn,'center',700);\n  T('Cu²⁺ :平面にすると d電子の得(−)が反発の損(+)を上回る → 「平面四角形」が最安定',400,472,15,C.cu,'center',700);\n  T('※ 数値は傾向を示すための模式的なものです',400,497,11.5,C.mu);\n}\n\n/* ---------- step7 ---------- */\nfunction s7(){\n  T('まとめ:Zn²⁺ と Cu²⁺ の比較',400,28,19,C.tx,'center',700);\n  const rows=[['d電子','3d¹⁰','3d⁹'],['d軌道の空席','なし(球対称)','1つあり'],['平面にしたときの d電子','±0(相殺)','安定化(得)'],['形を決めるもの','配位子の反発だけ','反発 + d電子の得'],['できる形','正四面体','平面四角形(正方形)'],['色','無色','深青色']];\n  const x0=30,w0=230,w1=255,w2=255,y0=60,rh=46;\n  ctx.globalAlpha=1;\n  RR(x0+w0+4,y0-6,w1-8,rh,8);ctx.fillStyle='#17395a';ctx.fill();T('[Zn(NH₃)₄]²⁺',x0+w0+w1/2,y0+17,18,C.zn,'center',700);\n  RR(x0+w0+w1+4,y0-6,w2-8,rh,8);ctx.fillStyle='#4a2d17';ctx.fill();T('[Cu(NH₃)₄]²⁺',x0+w0+w1+w2/2,y0+17,18,C.cu,'center',700);\n  rows.forEach((r,i)=>{const f=seg(lt,.6+i*.9,1.3+i*.9);if(f<=0)return;ctx.globalAlpha=f;const y=y0+(i+1)*rh+17;\n    RR(x0,y-rh/2+4,w0+w1+w2,rh-6,8);ctx.fillStyle=i%2?'#122240':'#152852';ctx.fill();\n    T(r[0],x0+14,y+1,14.5,C.mu,'left',700);T(r[1],x0+w0+w1/2,y+1,16,C.tx);T(r[2],x0+w0+w1+w2/2,y+1,16,C.tx,'center',i===4?700:500);\n    if(i===4){ctx.fillStyle='rgba(255,180,84,.0)';}\n  });\n  ctx.globalAlpha=1;\n  const f=seg(lt,6.4,7.6);ctx.globalAlpha=f;\n  complex({cx:200,cy:445,S:42,pos:ligPos(TH0),a:animT*.6,b:.5,metal:'Zn',mcol:C.zn});\n  complex({cx:600,cy:445,S:42,pos:ligPos(Math.PI/2),a:animT*.6,b:.5,metal:'Cu',mcol:C.cu,aura:'#3b6dff'});\n  T('d電子が「得も損もしない」',200,497,14,C.zn,'center',700);T('d電子が「平面だと得をする」',600,497,14,C.cu,'center',700);\n  ctx.globalAlpha=1;\n}\n\n/* ---------- step8 ---------- */\nconst SN={linear:'直線形',tetra:'正四面体',planar:'平面四角形',octa:'正八面体'};\nconst SHAPES={linear:{n:'直線形',pts:[[1,0,0],[-1,0,0]]},tetra:{n:'正四面体',pts:ligPos(TH0)},planar:{n:'平面四角形(正方形)',pts:ligPos(Math.PI/2)},octa:{n:'正八面体',pts:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]}};\nconst CN={linear:2,tetra:4,planar:4,octa:6};\nconst GEN_COLOR='d軌道の間で電子が移るとき、可視光の一部が吸収され、残りの色(補色)が見えます。';\nconst D10_COLOR='d¹⁰ は d軌道がすべて満杯で、電子が移る先(空席)がないため、可視光を吸収せず無色になります。';\nconst IONS=[\n {f:'[Ag(NH₃)₂]⁺',name:'ジアンミン銀(Ⅰ)イオン',m:'Ag',mc:'#d5dae3',ion:'Ag⁺(4d¹⁰)',d10:1,s:'linear',col:'無色',hex:null,\n  why:'d¹⁰ で球対称なので、形による得損はありません。配位子が2個なら、反発が最小になるのは正反対の位置、つまり<b>直線形(180°)<\/b>です。',note:'AgCl の沈殿はアンモニア水に溶けて、この錯イオンになります。'},\n {f:'[Zn(NH₃)₄]²⁺',name:'テトラアンミン亜鉛(Ⅱ)イオン',m:'Zn',mc:C.zn,ion:'Zn²⁺(3d¹⁰)',d10:1,s:'tetra',col:'無色',hex:null,\n  why:'本編の主役です。d¹⁰ で得損がなく、<b>配位子の反発だけ<\/b>で形が決まるので正四面体になります。',note:'Zn(OH)₂ の沈殿は、過剰のアンモニア水に溶けます。'},\n {f:'[Zn(OH)₄]²⁻',name:'テトラヒドロキシド亜鉛(Ⅱ)酸イオン',m:'Zn',mc:C.zn,ion:'Zn²⁺(3d¹⁰)',d10:1,s:'tetra',col:'無色',hex:null,\n  why:'中心が Zn²⁺(d¹⁰)なので、配位子が変わっても理屈は同じ。反発だけで決まり、<b>正四面体<\/b>です。',note:'Zn(OH)₂ は両性水酸化物で、過剰の NaOH 水溶液にも溶けます。'},\n {f:'[Cu(NH₃)₄]²⁺',name:'テトラアンミン銅(Ⅱ)イオン',m:'Cu',mc:C.cu,ion:'Cu²⁺(3d⁹)',d10:0,s:'planar',col:'深青色',hex:'#2a4fd6',\n  why:'本編の主役その2。d⁹ で空席があり、平面にすると d電子が得をします。その得が反発の損を上回るので<b>平面四角形<\/b>になります。',note:'Cu(OH)₂ の青白色沈殿は、過剰のアンモニア水に溶けて深青色になります。'},\n {f:'[Cu(H₂O)₄]²⁺',name:'テトラアクア銅(Ⅱ)イオン',m:'Cu',mc:C.cu,ion:'Cu²⁺(3d⁹)',d10:0,s:'planar',col:'青色',hex:'#3fa0e8',\n  why:'同じ d⁹ なので、教科書では平面四角形(正方形)として扱います。',note:'実際の水溶液では、上下にさらに2個の H₂O が弱く結合したゆがんだ八面体に近い状態です。硫酸銅(Ⅱ)水溶液の青色がこれです。'},\n {f:'[Ni(CN)₄]²⁻',name:'テトラシアニドニッケル(Ⅱ)酸イオン',m:'Ni',mc:'#7fd1a0',ion:'Ni²⁺(3d⁸)',d10:0,s:'planar',col:'黄色',hex:'#ffd84a',\n  why:'d⁸ です。CN⁻ のように d軌道を大きく分けてしまう配位子だと、8個の電子が下の4軌道に入り、一番上の dx²−y² が空になります。平面にすると大きく得をするので<b>平面四角形<\/b>になります(Cu²⁺ と同じ発想)。',note:'d⁸ の Pd²⁺・Pt²⁺ も平面四角形になりやすい金属イオンです。'},\n {f:'[Fe(CN)₆]⁴⁻',name:'ヘキサシアニド鉄(Ⅱ)酸イオン',m:'Fe',mc:'#c0675a',ion:'Fe²⁺(3d⁶)',d10:0,s:'octa',col:'黄色',hex:'#ffd84a',\n  why:'配位子が6個のとき、互いに最も離れる配置は<b>正八面体<\/b>です。6配位の錯イオンはほとんどこの形です。',note:'Fe³⁺ を加えると濃青色の沈殿(ベルリン青)ができます。'},\n {f:'[Fe(CN)₆]³⁻',name:'ヘキサシアニド鉄(Ⅲ)酸イオン',m:'Fe',mc:'#c0675a',ion:'Fe³⁺(3d⁵)',d10:0,s:'octa',col:'黄赤色',hex:'#f2a21f',\n  why:'6配位なので、配位子の反発が最小になる<b>正八面体<\/b>です。',note:'Fe²⁺ を加えると濃青色の沈殿ができます。'},\n {f:'[Ni(NH₃)₆]²⁺',name:'ヘキサアンミンニッケル(Ⅱ)イオン',m:'Ni',mc:'#7fd1a0',ion:'Ni²⁺(3d⁸)',d10:0,s:'octa',col:'青紫色',hex:'#7a5cff',\n  why:'6配位なので<b>正八面体<\/b>。Ni(NH₃)₄ のような4配位ではなく、アンモニアが6個結合します。',note:'Ni(OH)₂ の緑色沈殿は、過剰のアンモニア水に溶けて青紫色になります。'},\n {f:'[Fe(H₂O)₆]²⁺',name:'ヘキサアクア鉄(Ⅱ)イオン',m:'Fe',mc:'#c0675a',ion:'Fe²⁺(3d⁶)',d10:0,s:'octa',col:'淡緑色',hex:'#a6e3a1',\n  why:'6配位なので<b>正八面体<\/b>です。',note:'Fe²⁺ は空気中で酸化されて Fe³⁺ になりやすい性質があります。'},\n {f:'[Fe(H₂O)₆]³⁺',name:'ヘキサアクア鉄(Ⅲ)イオン',m:'Fe',mc:'#c0675a',ion:'Fe³⁺(3d⁵)',d10:0,s:'octa',col:'黄褐色',hex:'#c9962f',\n  why:'6配位なので<b>正八面体<\/b>です。',note:'SCN⁻ を加えると、血赤色の錯イオンができます。'},\n {f:'[Co(NH₃)₆]³⁺',name:'ヘキサアンミンコバルト(Ⅲ)イオン',m:'Co',mc:'#6a8cff',ion:'Co³⁺(3d⁶)',d10:0,s:'octa',col:'黄橙色',hex:'#ffbb55',\n  why:'6配位なので<b>正八面体<\/b>です。',note:'教科書によって「黄色」「黄褐色」などと書かれることがあります。'}\n];\nIONS.push(\n {f:'[Ag(S₂O₃)₂]³⁻',name:'ビス(チオスルファト)銀(Ⅰ)酸イオン',m:'Ag',mc:'#d5dae3',ion:'Ag⁺(4d¹⁰)',d10:1,s:'linear',col:'無色',hex:null,\n  why:'Ag⁺ は d¹⁰ で球対称。配位子が2個なので、反発が最小になる<b>直線形<\/b>です。',note:'写真の「定着」では、チオ硫酸ナトリウムで未反応の AgBr を溶かしてこの錯イオンにします。'},\n {f:'[Al(OH)₄]⁻',name:'テトラヒドロキシドアルミン酸イオン',m:'Al',mc:'#b9c4d8',ion:'Al³⁺(d電子なし)',d10:0,s:'tetra',col:'無色',hex:null,cr:'Al³⁺ は d電子をもたないので、電子が移ることがなく、可視光を吸収せず無色です。',\n  why:'Al³⁺ には d電子がないので、d電子による得損は生じません。Zn²⁺ と同じく、配位子4個の反発だけで決まり<b>正四面体<\/b>です。',note:'Al(OH)₃ は両性水酸化物で、過剰の NaOH 水溶液に溶けてこの錯イオンになります。'},\n {f:'[Co(H₂O)₆]²⁺',name:'ヘキサアクアコバルト(Ⅱ)イオン',m:'Co',mc:'#6a8cff',ion:'Co²⁺(3d⁷)',d10:0,s:'octa',col:'淡赤色',hex:'#ff8fa3',\n  why:'6配位なので<b>正八面体<\/b>です。',note:'塩化コバルト紙は乾燥すると青色で、水を吸うとこの錯イオンができて淡赤色(桃色)になります。水の検出に使われます。'}\n);\nconst EDTA_EX={arcs:[[0,1],[0,2],[0,3],[1,4],[1,5]],lc:['#5d8dff','#5d8dff','#ff6b6b','#ff6b6b','#ff6b6b','#ff6b6b'],ll:['N','N','O','O','O','O']};\nconst EDTA_PTS=[[1,0,0],[0,1,0],[0,-1,0],[0,0,1],[-1,0,0],[0,0,-1]];\nconst EDTA_WHY='EDTA の6個の原子(N 2個・O 4個)が金属イオンを取り囲み、6配位の<b>正八面体<\/b>になります。';\nconst EDTA_NOTE='EDTA は1分子で6か所から金属イオンにつかみかかる「六座配位子」。カニのはさみ(chele)のようにつかむので<b>キレート<\/b>と呼ばれ、とても安定な錯イオンをつくります。';\nIONS.push(\n {f:'[Cu(edta)]²⁻',name:'EDTA銅(Ⅱ)錯イオン',m:'Cu',mc:C.cu,ion:'Cu²⁺(3d⁹)',d10:0,s:'octa',chel:1,col:'青色',hex:'#3fa0e8',pts:EDTA_PTS,ex:EDTA_EX,kind:'キレート',cn:'6(EDTA 1分子が6か所で結合)',legend:'青球 = N、赤球 = O、橙の線 = EDTA の骨格',all:['6か所でがっちり結合','(だから安定で、はずれにくい)'],why:EDTA_WHY,note:EDTA_NOTE+'ただし Cu²⁺(d⁹)なので、実際はヤーン・テラー効果で少しゆがんだ八面体になります。'},\n {f:'[Ca(edta)]²⁻',name:'EDTAカルシウム錯イオン',m:'Ca',mc:'#e8d9a8',ion:'Ca²⁺(d電子なし)',d10:0,s:'octa',chel:1,col:'無色',hex:null,pts:EDTA_PTS,ex:EDTA_EX,kind:'キレート',cn:'6(EDTA 1分子が6か所で結合)',legend:'青球 = N、赤球 = O、橙の線 = EDTA の骨格',all:['6か所でがっちり結合','(だから安定で、はずれにくい)'],cr:'Ca²⁺ は d電子をもたないので、電子が移ることがなく、可視光を吸収せず無色です。',why:EDTA_WHY,note:EDTA_NOTE+'Ca²⁺ や Mg²⁺ と錯イオンをつくる性質は、水の硬度を調べるキレート滴定に利用されます。'},\n {f:'[Fe(edta)]⁻',name:'EDTA鉄(Ⅲ)錯イオン',m:'Fe',mc:'#c0675a',ion:'Fe³⁺(3d⁵)',d10:0,s:'octa',chel:1,col:'黄色',hex:'#ffd84a',pts:EDTA_PTS,ex:EDTA_EX,kind:'キレート',cn:'6(EDTA 1分子が6か所で結合)',legend:'青球 = N、赤球 = O、橙の線 = EDTA の骨格',all:['6か所でがっちり結合','(だから安定で、はずれにくい)'],why:EDTA_WHY,note:EDTA_NOTE+'植物用の鉄肥料(キレート鉄)などに利用されます。'}\n);\nconst ORDER=['[Ag(NH₃)₂]⁺','[Ag(S₂O₃)₂]³⁻','[Zn(NH₃)₄]²⁺','[Zn(OH)₄]²⁻','[Al(OH)₄]⁻','[Cu(NH₃)₄]²⁺','[Cu(H₂O)₄]²⁺','[Ni(CN)₄]²⁻','[Fe(CN)₆]⁴⁻','[Fe(CN)₆]³⁻','[Ni(NH₃)₆]²⁺','[Co(NH₃)₆]³⁺','[Fe(H₂O)₆]²⁺','[Fe(H₂O)₆]³⁺','[Co(H₂O)₆]²⁺','[Cu(edta)]²⁻','[Ca(edta)]²⁻','[Fe(edta)]⁻'];\nIONS.sort((u,v)=>ORDER.indexOf(u.f)-ORDER.indexOf(v.f));\nconst SPEC=[];for(let i=IONS.length-1;i>=0;i--)if(IONS[i].chel)SPEC.unshift(IONS.splice(i,1)[0]);\nfunction A(x,y,e,l,d){return {x,y,e,l,d};}\nfunction edtaStruct(){\n  const at=[A(300,180,'N','N',0),A(500,180,'N','N',1),A(367,180,'C','C'),A(433,180,'C','C'),\n   A(260,140,'C','C'),A(215,110,'C','C'),A(170,136,'O','O⁻',2),A(215,58,'Oc','O'),\n   A(260,220,'C','C'),A(215,250,'C','C'),A(170,224,'O','O⁻',3),A(215,302,'Oc','O'),\n   A(540,140,'C','C'),A(585,110,'C','C'),A(630,136,'O','O⁻',4),A(585,58,'Oc','O'),\n   A(540,220,'C','C'),A(585,250,'C','C'),A(630,224,'O','O⁻',5),A(585,302,'Oc','O')];\n  const bd=[[0,2],[2,3],[3,1],[0,4],[4,5],[5,6],[5,7,2],[0,8],[8,9],[9,10],[9,11,2],[1,12],[12,13],[13,14],[13,15,2],[1,16],[16,17],[17,18],[17,19,2]];\n  const tx=[['−CH₂CH₂−',400,152,13],['エチレン基が2個の N をつなぎ、',400,244,12.5],['4本の酢酸の腕(−CH₂COO⁻)が',400,264,12.5],['金属イオンを取り囲んでつかむ',400,284,12.5]];\n  return {title:'EDTA(エチレンジアミン四酢酸)の構造',atoms:at,bonds:bd,metal:null,tx,\n    legend:'橙のリング = いま金属をつかんでいる原子(クリックで着脱)/ 灰 = C、青 = N、明るい赤 = つかむ O⁻、暗い赤 = つかまない O(H は省略)'};\n}\nfunction pepStruct(){\n  const at=[A(345,130,'N','NH₂',0),A(455,130,'N','N⁻',1),A(455,240,'N','N⁻',2),A(345,240,'O','O⁻',3),\n   A(378,86,'C','C'),A(422,86,'C','C'),A(422,42,'Oc','O'),\n   A(505,155,'C','C'),A(505,215,'C','C'),A(555,215,'Oc','O'),\n   A(422,284,'C','C'),A(378,284,'C','C'),A(378,328,'Oc','O')];\n  const bd=[[0,4],[4,5],[5,6,2],[5,1],[1,7],[7,8],[8,9,2],[8,2],[2,10],[10,11],[11,12,2],[11,3]];\n  const tx=[['グリシルグリシルグリシン(トリペプチドの例)',24,56,13.5,C.tx],['H₂N−CH₂−CO−NH−CH₂−CO−NH−CH₂−COOH',24,80,12.5,C.mu],\n    ['Cu²⁺ をつかむ4原子',24,128,13,C.ac],['① 末端のアミノ基の N',24,152,12.5,C.mu],['②③ ペプチド結合の N(H がとれた N⁻)',24,174,12.5,C.mu],['④ 末端のカルボキシ基の O⁻',24,196,12.5,C.mu]];\n  return {title:'トリペプチドと Cu²⁺ の錯体の構造',atoms:at,bonds:bd,metal:{x:400,y:185,l:'Cu',col:C.cu},tx,\n    legend:'橙のリング = いま Cu²⁺ をつかんでいる原子(クリックで着脱)/ 灰 = C、青 = N、赤 = O(H は省略)'};\n}\nSPEC.push({f:'ビウレット錯体',name:'トリペプチド(トリグリシン)と Cu²⁺ の錯体',short:'トリペプチド–Cu²⁺ 錯体',m:'Cu',mc:C.cu,ion:'Cu²⁺(3d⁹)',d10:0,s:'planar',chel:1,kind:'ビウレット',col:'赤紫色',hex:'#c04fd0',pts:ligPos(Math.PI/2),\n  ex:{arcs:[[0,1],[1,2],[2,3]],lc:['#5d8dff','#5d8dff','#5d8dff','#ff6b6b'],ll:['N','N','N','O']},cn:'4(N 3個 + O 1個)',legend:'青 = N、赤 = O、橙の線 = ペプチド鎖',all:['N 3個 + O 1個で Cu²⁺ を囲む','(Cu²⁺ は平面四角形が安定)'],\n  why:'Cu²⁺(d⁹)は、4個の配位原子を平面四角形に並べると d電子が得をします(本編と同じ理由)。トリペプチドの例では、末端のアミノ基の N、ペプチド結合の N 2個(H がとれた N⁻)、末端のカルボキシ基の O の4個が Cu²⁺ をつかみます。',\n  cr:'N などが配位すると d軌道の分裂が大きくなり、吸収する光の波長が変わります。そのため、水中の Cu²⁺ の青色が赤紫色に変わります。',\n  note:'タンパク質水溶液に NaOH 水溶液と CuSO₄ 水溶液を加えると赤紫色になる反応です。ペプチド結合の N が Cu²⁺ に配位するためで、トリペプチド以上(ペプチド結合が2個以上)で呈色し、アミノ酸やジペプチドは呈色しません。実際の構造は、ペプチドの長さや pH で変わります。'});\nSPEC.forEach(o=>{o.struct=o.kind==='キレート'?edtaStruct():pepStruct();});\nIONS.forEach(o=>{o.L=o.f.includes('S₂O₃')?'S₂O₃':o.f.includes('NH₃')?'NH₃':o.f.includes('H₂O')?'H₂O':o.f.includes('CN')?'CN':o.f.includes('edta')?'':'OH';});\nconst ANG={linear:'180°',tetra:'すべて 109.5°',planar:'隣どうし 90°',octa:'隣どうし 90°・向かい 180°'};\nconst cur=()=>step===8?SPEC:IONS;\nconst inSpec=()=>step===7||step===8;\nconst view={a:.6,b:.45,drag:false,lx:0,ly:0,moved:0};\nlet sel=-1,filt='all';\nconst CARD={x0:13,y0:54,w:124,h:144,gx:6,gy:8};\nconst cardRect=i=>step===8?({x:20+i*195,y:56,w:185,h:244}):({x:CARD.x0+(i%6)*(CARD.w+CARD.gx),y:CARD.y0+Math.floor(i/6)*(CARD.h+CARD.gy),w:CARD.w,h:CARD.h});\nlet lastMini={P:[],rl:0};\nfunction mini(cx,cy,S,pts0,a,b,m,mc,hex,lab,ex){\n  const K=ex&&ex.k;\n  const pts=pts0.map((q,i)=>K?q.map(v=>v*(1+.55*(1-K[i]))):q);\n  const P=pts.map(q=>proj(q,a,b,cx,cy,S));\n  if(hex){const g=ctx.createRadialGradient(cx,cy,3,cx,cy,S*1.7);g.addColorStop(0,hex+'aa');g.addColorStop(1,hex+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,S*1.7,0,7);ctx.fill();}\n  else{ctx.save();ctx.setLineDash([3,4]);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,S*1.45,0,7);ctx.stroke();ctx.restore();}\n  if(ex&&ex.arcs){ctx.save();ctx.strokeStyle='#ffb454';ctx.lineWidth=S>60?3.5:1.8;ctx.lineCap='round';\n    for(const [u,v] of ex.arcs){const p=pts[u],q=pts[v],mid=[(p[0]+q[0])*.775,(p[1]+q[1])*.775,(p[2]+q[2])*.775],Cc=proj(mid,a,b,cx,cy,S);ctx.beginPath();ctx.moveTo(P[u].x,P[u].y);ctx.quadraticCurveTo(Cc.x,Cc.y,P[v].x,P[v].y);ctx.stroke();}ctx.restore();}\n  const items=[{m:1,z:0},...P.map((p,i)=>({m:0,z:p.z,p,i}))].sort((u,v)=>u.z-v.z);\n  const rm=.26*S,rl=.2*S;\n  for(const it of items){\n    if(it.m){sphere(cx,cy,rm,mc);T(m,cx,cy+1,Math.max(9,rm*.85),C.dk,'center',700);}\n    else{const p=it.p,dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy)||1,k=K?K[it.i]:1;\n      if(k>.97)line(cx+dx/d*rm*.7,cy+dy/d*rm*.7,p.x,p.y,'#c9d6f2',2);\n      else line(cx+dx/d*rm*.7,cy+dy/d*rm*.7,p.x,p.y,'rgba(201,214,242,.35)',1.5,[4,5]);\n      sphere(p.x,p.y,rl*p.f,ex&&ex.lc?ex.lc[it.i]:C.lig,.55+.45*k);\n      const lb=ex&&ex.ll?ex.ll[it.i]:lab;if(lb&&S>60)T(lb,p.x,p.y+1,rl*p.f*.62,'#fff','center',700);}\n  }\n  lastMini={P,rl};\n}\nfunction chip(x,y,o,r=6){ctx.beginPath();ctx.arc(x,y,r,0,7);if(o.hex){ctx.fillStyle=o.hex;ctx.fill();}else{ctx.save();ctx.setLineDash([2,2]);ctx.strokeStyle='#cfd8ee';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();}}\nlet bindT=[1,1,1,1,1,1],bk=[1,1,1,1,1,1],demo={on:false,t:0};\nfunction resetBind(){bindT=[1,1,1,1,1,1];bk=[1,1,1,1,1,1];demo.on=false;demo.t=0;}\nconst BTNS=[[184,130,'すべてはずす'],[324,130,'すべてつかむ'],[464,110,'デモ']];\nfunction btn(x,w,label,on){RR(x,474,w,34,8);ctx.fillStyle=on?'#3a2d10':'#1f3563';ctx.fill();ctx.strokeStyle=on?C.ac:'#4a6194';ctx.lineWidth=1.5;ctx.stroke();T(label,x+w/2,491,14,C.tx,'center',700);}\nfunction zoom8(){\n  const o=cur()[sel],sh=SHAPES[o.s],N=(o.pts||sh.pts).length;\n  if(!view.drag)view.a+=DT*.6;\n  T(o.f,30,46,32,C.tx,'left',700);T(o.name,30,80,15,C.mu,'left');\n  if(o.chel){\n    if(demo.on){demo.t+=DT;const st=Math.floor(demo.t/.9)%(2*N+2);for(let i=0;i<N;i++)bindT[i]=st<N?(i<=st?0:1):st===N?0:st<=2*N?(i<=st-(N+1)?1:0):1;}\n    for(let i=0;i<6;i++)bk[i]+=(bindT[i]-bk[i])*Math.min(1,DT*4);\n    mini(300,285,100,o.pts,view.a,view.b,o.m,o.mc,o.hex,o.L,{...o.ex,k:bk});\n    T('ドラッグで回転 / 球(または下の構造図の原子)をクリックで1か所ずつ着脱',30,106,13,C.ac,'left');\n  }else mini(335,282,132,o.pts||sh.pts,view.a,view.b,o.m,o.mc,o.hex,o.L,o.ex);\n  RR(520,120,270,262,12);ctx.fillStyle='#132243';ctx.fill();ctx.strokeStyle='#2b4070';ctx.lineWidth=1;ctx.stroke();\n  const rows=[['色',o.col],['配位数',o.cn||String(CN[o.s])],['形',sh.n],['配位子どうしの角度',ANG[o.s]]];\n  rows.forEach((r,i)=>{const y=148+i*60;T(r[0],538,y,12.5,C.mu,'left');\n    if(i===0){chip(546,y+25,o,7);T(r[1],562,y+25,17,C.tx,'left',700);}\n    else T(r[1],538,y+25,i===3?15:(i===1&&o.chel)?14:17,i===2?C.ac:C.tx,'left',700);});\n  RR(24,474,150,34,8);ctx.fillStyle='#1f3563';ctx.fill();ctx.strokeStyle=C.ac;ctx.lineWidth=1.5;ctx.stroke();T('← 一覧にもどる',99,491,14,C.tx,'center',700);\n  if(o.chel){\n    BTNS.forEach((b,i)=>btn(b[0],b[1],i===2?(demo.on?'デモ停止':'デモ開始'):b[2],i===2&&demo.on));\n    const n=bk.slice(0,N).filter(v=>v>.5).length;\n    T(o.legend,655,398,12,C.ac);\n    T('金属をつかんでいる原子: '+n+' / '+N,655,424,16,n===N?C.ok:C.tx,'center',700);\n    const msg=n===N?o.all:n===0?['すべてはずれた状態','球をクリックして戻してみよう']:['はずれても骨格(橙)でつながったまま','残りの原子が金属をつかみ続けます'];\n    T(msg[0],655,447,12.5,C.tx);T(msg[1],655,464,12.5,C.tx);\n  }else T('ドラッグで回転できます',360,491,13,C.mu);\n}\nfunction s8(){\n  if(sel>=0){zoom8();return;}\n  T('他の錯イオンの形と色(カードをクリックで詳しい説明)',400,26,17,C.tx,'center',700);\n  IONS.forEach((o,i)=>{\n    const q=cardRect(i),on=(filt==='all'||o.s===filt||(filt==='chelate'&&o.chel)),cx=q.x+q.w/2;\n    ctx.globalAlpha=(on?1:.25)*seg(lt,i*.09,i*.09+.5);\n    RR(q.x,q.y,q.w,q.h,10);ctx.fillStyle='#132243';ctx.fill();ctx.strokeStyle='#2b4070';ctx.lineWidth=1;ctx.stroke();\n    mini(cx,q.y+62,29,o.pts||SHAPES[o.s].pts,animT*.6+i,.45,o.m,o.mc,o.hex,undefined,o.ex);\n    chip(q.x+13,q.y+16,o);\n    T(o.col,q.x+24,q.y+16,11.5,C.mu,'left');\n    if(o.chel)T('キレート',q.x+q.w-8,q.y+16,11,C.ac,'right',700);\n    T(o.f,cx,q.y+114,14.5,C.tx,'center',700);\n    T(SN[o.s],cx,q.y+132,12.5,C.ac,'center',700);\n  });\n  ctx.globalAlpha=1;\n}\nfunction s9(){\n  if(sel>=0){zoom8();return;}\n  T('特殊な錯体:キレートとビウレット反応(カードをクリックで拡大)',400,26,17,C.tx,'center',700);\n  SPEC.forEach((o,i)=>{\n    const q=cardRect(i),cx=q.x+q.w/2;\n    ctx.globalAlpha=seg(lt,i*.2,i*.2+.6);\n    RR(q.x,q.y,q.w,q.h,12);ctx.fillStyle='#132243';ctx.fill();ctx.strokeStyle='#2b4070';ctx.lineWidth=1;ctx.stroke();\n    mini(cx,q.y+112,44,o.pts,animT*.6+i,.5,o.m,o.mc,o.hex,undefined,o.ex);\n    chip(q.x+14,q.y+18,o);T(o.col,q.x+26,q.y+18,12.5,C.mu,'left');\n    T(o.kind,q.x+q.w-10,q.y+18,12,C.ac,'right',700);\n    T(o.f,cx,q.y+196,17,C.tx,'center',700);T(o.short||o.name,cx,q.y+221,11.5,C.mu);\n  });\n  const f=seg(lt,1.2,2.2);ctx.globalAlpha=f;\n  RR(20,318,575,182,12);ctx.fillStyle='#0f1d38';ctx.fill();ctx.strokeStyle='#2b4070';ctx.stroke();\n  T('キレート(EDTA など)',38,342,16,C.ac,'left',700);\n  ['1つの分子(配位子)が、複数か所で金属イオンをつかむこと。','・EDTA は N 2個 + O 4個 の6か所でつかむ(六座配位子)','・1か所はずれても残りが保持 → 安定で、はずれにくい','・Ca²⁺・Mg²⁺ をつかまえるので、水の硬度を測る','  キレート滴定に利用される'].forEach((t,i)=>T(t,38,376+i*26,14,C.tx,'left'));\n  RR(605,318,175,182,12);ctx.fillStyle='#0f1d38';ctx.fill();ctx.strokeStyle='#2b4070';ctx.stroke();\n  T('ビウレット反応',620,342,16,C.ac,'left',700);\n  ['タンパク質に NaOH と','CuSO₄ を加えると','赤紫色になる。','ペプチド結合の N が','Cu²⁺ に配位した錯体。'].forEach((t,i)=>T(t,620,372+i*24,13,C.tx,'left'));\n  ctx.globalAlpha=1;\n}\nfunction draw2(){\n  const o=cur()[sel],st=o.struct;\n  T(st.title,20,18,15,C.tx,'left',700);\n  const rad=e=>e==='N'?15:e==='C'?10:13;\n  const col=e=>e==='N'?'#5d8dff':e==='C'?'#8a98b8':'#ff6b6b';\n  const pos=st.atoms;\n  // bonds\n  for(const b of st.bonds){const p=pos[b[0]],q=pos[b[1]];\n    if(b[2]===2){const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),nx=-dy/d*3,ny=dx/d*3;line(p.x+nx,p.y+ny,q.x+nx,q.y+ny,'#c9d6f2',2.5);line(p.x-nx,p.y-ny,q.x-nx,q.y-ny,'#c9d6f2',2.5);}\n    else line(p.x,p.y,q.x,q.y,'#c9d6f2',3);}\n  // metal bonds\n  if(st.metal){for(const a of pos){if(a.d===undefined)continue;const on=bk[a.d]>.5;\n    if(on)line(st.metal.x,st.metal.y,a.x,a.y,'#ffb454',3);else line(st.metal.x,st.metal.y,a.x,a.y,'rgba(255,180,84,.35)',2,[4,5]);}\n    sphere(st.metal.x,st.metal.y,24,st.metal.col);T(st.metal.l,st.metal.x,st.metal.y+1,15,C.dk,'center',700);}\n  // atoms\n  for(const a of pos){const r=rad(a.e==='Oc'?'O':a.e);\n    const dim=a.e==='Oc'?.55:1;\n    if(a.d!==undefined){const on=bk[a.d]>.5;ctx.save();ctx.lineWidth=3;if(on){ctx.strokeStyle=C.ac;}else{ctx.strokeStyle='rgba(255,180,84,.4)';ctx.setLineDash([3,3]);}ctx.beginPath();ctx.arc(a.x,a.y,r+7,0,7);ctx.stroke();ctx.restore();}\n    sphere(a.x,a.y,r,col(a.e==='Oc'?'O':a.e),dim);\n    T(a.l,a.x,a.y+1,a.l.length>1?10.5:12,a.e==='C'?C.dk:'#fff','center',700);}\n  for(const t of st.tx)T(t[0],t[1],t[2],t[3],t[4]||C.mu,t[1]<100?'left':'center');\n  T(st.legend,400,348,12,C.ac);\n}\nfunction ionDetail(i){\n  const o=cur()[i];\n  return `<h2>${o.f}<\/h2><p style=\"color:#9db0d3;margin-bottom:6px\">${o.name}<\/p>\n  <div class=\"dl\"><div><b>中心イオン<\/b><span>${o.ion}<\/span><\/div><div><b>配位数<\/b><span>${o.cn||CN[o.s]}<\/span><\/div><div><b>形<\/b><span>${SHAPES[o.s].n}<\/span><\/div><div><b>色<\/b><span>${o.col}<\/span><\/div><\/div>\n  <p><b>形の理由:<\/b>${o.why}<\/p>\n  <p><b>色の理由:<\/b>${o.cr||(o.d10?D10_COLOR:GEN_COLOR)}<\/p>\n  ${o.chel?'<p><b>つけはずししてみよう:<\/b>拡大図の球をクリックすると、その原子だけが金属からはずれます。「デモ」で、1か所ずつはずれて戻る様子が見られます。1か所はずれても、残りが金属をつかんでいるのですぐ戻れる。これがキレートが安定な理由です。<\/p>':''}\n  <div class=\"key\">${o.note}<\/div>`;\n}\nfunction ion8Intro(){return STEPS[7].title&&('<h2>'+STEPS[7].title+'<\/h2>'+STEPS[7].html);}\nfunction selectIon(i){sel=(sel===i?-1:i);resetBind();$('side').innerHTML=sel<0?ion8Intro():ionDetail(sel);}\n\n/* ---------- 説明パネル ---------- */\nconst STEPS=[\n {nav:'事実',dur:11,draw:s1,title:'① 同じ「4配位」なのに形がちがう',\n  html:`<p><span class=\"zn\">亜鉛イオン<\/span>も<span class=\"cu\">銅(II)イオン<\/span>も、アンモニア NH₃ を4個結びつけた「4配位」の錯イオンをつくります。<\/p>\n  <p>ところが形は違います。<br>・[Zn(NH₃)₄]²⁺ … <b>正四面体<\/b>(無色)<br>・[Cu(NH₃)₄]²⁺ … <b>平面四角形<\/b>(正方形・深青色)<\/p>\n  <div class=\"key\">カギは中心イオンの <b>d電子<\/b>。まず基準として「亜鉛が正四面体になる理由」から見ていきましょう。<\/div>`},\n {nav:'反発',dur:16,draw:s2,title:'② 配位子どうしは離れたい(亜鉛が四面体になる理由)',\n  html:`<p>NH₃ の窒素には負電荷をもつ<b>非共有電子対<\/b>があるので、4個の配位子は<b>互いに反発<\/b>します。できるだけ遠ざかりたい、ということです。<\/p>\n  <p>4点を球面上でいちばん離すと<b>正四面体(∠109.5°)<\/b>。平面四角形(∠90°)は近すぎて、反発エネルギーが高くなります。<\/p>\n  <p>下のボタンで、ばらばらの位置や平面の配置から始めて、自然に正四面体へ落ち着く様子を確かめてください。<\/p>\n  <div class=\"key\">もし d電子の影響が無ければ、<b>反発だけで形が決まり、正四面体<\/b>になります。<\/div>`},\n {nav:'電子数',dur:14,draw:s3,title:'③ 電子の数が違う:3d¹⁰ と 3d⁹',\n  html:`<p><span class=\"zn\">Zn²⁺<\/span>:[Ar]3d¹⁰4s² から 4s電子2個を失い <b>3d¹⁰<\/b>。5つの d軌道がすべて満杯で、電子雲はどの方向から見ても同じ(<b>球対称<\/b>)。<\/p>\n  <p><span class=\"cu\">Cu²⁺<\/span>:[Ar]3d¹⁰4s¹ から 4s の1個と 3d の1個を失い <b>3d⁹<\/b>。d軌道に<b>1つだけ空席<\/b>ができ、電子雲は球対称ではありません。<\/p>\n  <div class=\"key\">d軌道に<b>空席があるか<\/b>どうか。これが運命の分かれ道です。<\/div>`},\n {nav:'d軌道',dur:17,draw:s4,title:'④ d軌道の形と配位子の向き',\n  html:`<p>d軌道は方向性のある花びら形。負電荷の配位子が電子のいる<b>花びらの先に近づく<\/b>と反発して、その軌道は<b>エネルギーが上がります<\/b>。<\/p>\n  <p>平面四角形では配位子が x・y 軸上に並ぶため、<b>dx²−y²<\/b>(花びらが軸方向)を直撃して大きく上昇。花びらが軸の間にある <b>dxy<\/b> はほぼ影響を受けません。<\/p>\n  <p>正四面体では配位子が面の<b>上下に浮く<\/b>ため(橙の点線が面からの高さ)、花びらとの重なりが小さく、上昇も控えめです。下のボタンで切り替えると、配位子が面から浮き上がる様子が見られます。<\/p>\n  <div class=\"key\">配位子の並べ方しだいで、5つの d軌道のエネルギーが<b>不均等<\/b>になります。<\/div>`},\n {nav:'ゆがみ',dur:20,draw:s5,title:'⑤ 四面体を平面にゆがめると?',\n  html:`<p>スライダーで正四面体 → 平面四角形へ動かしてみましょう。dx²−y² がぐんぐん上昇し、dxz・dyz は下がります。<b>上がる分と下がる分の合計は 0<\/b> です。<\/p>\n  <p><span class=\"zn\">Zn²⁺(10個)<\/span>はすべて満杯なので、上がった分と下がった分が<b>相殺して ±0<\/b>。平面にしても得も損もしません。<\/p>\n  <p><span class=\"cu\">Cu²⁺(9個)<\/span>は一番上の dx²−y² に電子が<b>1個しかない<\/b>ので、下がった軌道は満杯・上がった軌道はほぼ空。差し引きで<b>安定化(得)<\/b>します。<\/p>\n  <p>さらに、正四面体のままだと t₂ に5個で空席の置き場所が3通りあり不安定。この<b>ヤーン・テラー効果<\/b>もゆがみを後押しします。<\/p>`},\n {nav:'エネルギー',dur:17,draw:s6,title:'⑥ 反発と電子の得を足し算する',\n  html:`<p>全体のエネルギーは「<b>配位子どうしの反発<\/b>」と「<b>d電子のエネルギー<\/b>」の合計で考えます。<\/p>\n  <p>平面に近づくほど配位子が接近して<b>反発は増えます<\/b>(損)。<\/p>\n  <p><span class=\"zn\">Zn²⁺<\/span>:d電子の項はいつも 0。損しかないので、反発が最小の<b>正四面体<\/b>が最安定。<\/p>\n  <p><span class=\"cu\">Cu²⁺<\/span>:d電子の<b>得が反発の損を上回る<\/b>ので、合計は平面に近づくほど下がり、<b>平面四角形<\/b>が最安定。<\/p>\n  <div class=\"key\">スライダーを動かして、2本の曲線の最安定の位置を比べてください。<\/div>`},\n {nav:'まとめ',dur:12,draw:s7,title:'⑦ まとめ',\n  html:`<p><span class=\"zn\">Zn²⁺(3d¹⁰)<\/span>は d電子が満杯で球対称。形による得損が無く、配位子どうしの反発だけで決まるので<b>正四面体<\/b>。<\/p>\n  <p><span class=\"cu\">Cu²⁺(3d⁹)<\/span>は d軌道に空席があり、平面にすると d電子が得をします。その得が反発の損より大きいので<b>平面四角形<\/b>。<\/p>\n  <div class=\"key\">つまり「d電子の数(空席の有無)」が形を決めます。<\/div>\n  <p style=\"margin-top:10px;font-size:13px;color:#9db0d3\">補足:ここで使ったのは結晶場理論に基づく定性的なモデルです。実際の水溶液中の Cu²⁺ は、上下から H₂O が弱く結合した「ゆがんだ八面体」に近い状態です。Pd²⁺・Pt²⁺(d⁸)なども平面四角形になりやすいことが知られています。<\/p>`},\n {nav:'他の錯イオン',dur:25,draw:s8,title:'⑧ 他の錯イオンの形と色',\n  html:`<p>代表的な錯イオン15種を、形ごとにまとめました。<b>カードをクリック<\/b>すると詳しい説明が表示されます。下のボタンで形ごとに絞り込めます。<\/p>\n  <p>形の目安:<br>・配位数2 → <b>直線形<\/b><br>・配位数4 → <b>正四面体<\/b>(d¹⁰ など)または<b>平面四角形<\/b>(d⁸・d⁹ など)<br>・配位数6 → <b>正八面体<\/b><\/p>\n  <p>キレート(EDTA)やビウレット反応のような特殊な錯体は、次の⑨で扱います。<\/p>\n  <div class=\"key\">色にも d電子が関わります。<b>d¹⁰ の Zn²⁺・Ag⁺ の錯イオンは無色<\/b>、d電子に空席がある Cu²⁺ や Ni²⁺ は色がつきます。<\/div>`},\n {nav:'特殊な錯体',dur:25,draw:s9,title:'⑨ 特殊な錯体:キレートとビウレット反応',\n  html:`<p>ここまでの配位子は、1個の配位子が<b>1か所<\/b>で金属に結合するものでした。<\/p>\n  <p>配位子が<b>複数か所<\/b>で金属をつかむと、はずれにくく安定な錯体になります。これが<b>キレート<\/b>です。身近な例が EDTA で、ビウレット反応の錯体も同じ発想で理解できます。<\/p>\n  <p><b>カードをクリック<\/b>すると構造が拡大され、球をクリックして1か所ずつ金属からはずせます。<\/p>\n  <div class=\"key\">どれも「d電子の数」と「配位子の並び」で形が決まる、という本編の考え方がそのまま使えます。<\/div>`}\n];\n\n/* ---------- UI ---------- */\nconst $=id=>document.getElementById(id);\nconst nav=$('nav');\nSTEPS.forEach((s,i)=>{const b=document.createElement('button');b.textContent=(i+1)+' '+s.nav;b.onclick=()=>{playing=false;$('play').textContent='▶ 自動再生';go(i);};nav.appendChild(b);});\nfunction go(n){\n  step=clamp(n,0,STEPS.length-1);lt=0;\n  [...nav.children].forEach((b,i)=>b.classList.toggle('on',i===step));\n  $('side').innerHTML='<h2>'+STEPS[step].title+'<\/h2>'+STEPS[step].html;\n  $('ctl2').hidden=step!==1;$('ctl4').hidden=step!==3;$('ctl56').hidden=!(step===4||step===5);$('ctl8').hidden=step!==7;\n  $('metalOpt').hidden=step!==4;\n  $('cnt').textContent=(step+1)+' / '+STEPS.length;\n  if(step===8){sel=-1;resetBind();}\n  if(step===7){sel=-1;resetBind();filt='all';document.querySelectorAll('#ctl8 .btn').forEach(b=>b.classList.toggle('on',b.dataset.f==='all'));}\n  if(step===1)simReset('rand');\n  if(step===4||step===5){morph.t=0;morph.dir=1;morph.hold=1;if($('auto').checked)morph.auto=true;$('sl').value=0;}\n}\n$('prev').onclick=()=>{playing=false;$('play').textContent='▶ 自動再生';go(step-1);};\n$('next').onclick=()=>{playing=false;$('play').textContent='▶ 自動再生';go(step+1);};\n$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'⏸ 一時停止':'▶ 自動再生';if(playing&&lt>STEPS[step].dur-1)lt=0;};\n$('bRand').onclick=()=>simReset('rand');\n$('bPlanar').onclick=()=>simReset('planar');\n$('bArrP').onclick=()=>{arr='planar';$('bArrP').classList.add('on');$('bArrT').classList.remove('on');};\n$('bArrT').onclick=()=>{arr='tetra';$('bArrT').classList.add('on');$('bArrP').classList.remove('on');};\n$('sl').oninput=e=>{morph.t=e.target.value/1000;morph.auto=false;$('auto').checked=false;};\n$('auto').onchange=e=>{morph.auto=e.target.checked;if(morph.auto){morph.hold=.5;}};\n$('mZn').onclick=()=>{metal='Zn';$('mZn').classList.add('on');$('mCu').classList.remove('on');};\n$('mCu').onclick=()=>{metal='Cu';$('mCu').classList.add('on');$('mZn').classList.remove('on');};\ndocument.querySelectorAll('#ctl8 .btn').forEach(b=>b.onclick=()=>{filt=b.dataset.f;document.querySelectorAll('#ctl8 .btn').forEach(x=>x.classList.toggle('on',x===b));});\nfunction hitCard(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;for(let i=0;i<cur().length;i++){const q=cardRect(i);if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h)return i;}return -1;}\nconst lp=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];};\nconst overChel=e=>{const [x,y]=lp(e);if(y>=474&&y<=508&&BTNS.some(b=>x>=b[0]&&x<=b[0]+b[1]))return true;return lastMini.P.some(p=>Math.hypot(x-p.x,y-p.y)<lastMini.rl*p.f*1.3);};\nconst onBack=e=>{const [x,y]=lp(e);return x>=24&&x<=174&&y>=474&&y<=508;};\ncv.addEventListener('pointerdown',e=>{if(!inSpec()||sel<0)return;view.drag=true;view.lx=e.clientX;view.ly=e.clientY;view.moved=0;try{cv.setPointerCapture(e.pointerId);}catch(_){}});\ncv.addEventListener('pointermove',e=>{\n  if(!inSpec()){return;}\n  if(view.drag){const dx=e.clientX-view.lx,dy=e.clientY-view.ly;view.lx=e.clientX;view.ly=e.clientY;view.moved+=Math.abs(dx)+Math.abs(dy);view.a+=dx*.012;view.b=clamp(view.b+dy*.012,-1.3,1.3);cv.style.cursor='grabbing';return;}\n  cv.style.cursor=sel>=0?(onBack(e)||(cur()[sel].chel&&overChel(e))?'pointer':'grab'):(hitCard(e)>=0?'pointer':'default');});\ncv.addEventListener('pointerup',()=>{view.drag=false;});\nconst lp2=e=>{const r=cv2.getBoundingClientRect();return [(e.clientX-r.left)*W2/r.width,(e.clientY-r.top)*H2/r.height];};\nfunction atomAt2(e){if(!(inSpec()&&sel>=0))return null;const st=cur()[sel].struct;if(!st)return null;const [x,y]=lp2(e);for(const a of st.atoms){if(a.d===undefined)continue;if(Math.hypot(x-a.x,y-a.y)<24)return a;}return null;}\ncv2.addEventListener('click',e=>{const a=atomAt2(e);if(a){demo.on=false;bindT[a.d]=bindT[a.d]?0:1;}});\ncv2.addEventListener('pointermove',e=>{cv2.style.cursor=atomAt2(e)?'pointer':'default';});\nfunction chelClick(x,y){\n  for(let b=0;b<BTNS.length;b++){const [bx,bw]=BTNS[b];if(x>=bx&&x<=bx+bw&&y>=474&&y<=508){\n    if(b===0){demo.on=false;bindT=[0,0,0,0,0,0];}else if(b===1){demo.on=false;bindT=[1,1,1,1,1,1];}else{demo.on=!demo.on;demo.t=0;if(!demo.on)bindT=[1,1,1,1,1,1];}\n    return;}}\n  const L=lastMini;for(let i=0;i<L.P.length;i++){const p=L.P[i];if(Math.hypot(x-p.x,y-p.y)<L.rl*p.f*1.3){demo.on=false;bindT[i]=bindT[i]?0:1;return;}}\n}\ncv.addEventListener('click',e=>{\n  if(!inSpec())return;\n  if(sel>=0){if(view.moved<5){const [x,y]=lp(e);if(onBack(e))selectIon(sel);else if(cur()[sel].chel)chelClick(x,y);}view.moved=0;return;}\n  const i=hitCard(e);if(i>=0){playing=false;$('play').textContent='▶ 自動再生';selectIon(i);}\n});\nwindow.addEventListener('keydown',e=>{if(e.key==='Escape'&&inSpec()&&sel>=0)selectIon(sel);if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click();});\n\nlet last=performance.now();\nfunction frame(now){\n  const dt=Math.min((now-last)/1000,.05);last=now;DT=dt;\n  animT+=dt;lt+=dt;\n  if(step===1)simStep(dt);\n  if((step===4||step===5)&&morph.auto){\n    if(morph.hold>0)morph.hold-=dt;\n    else{morph.t+=morph.dir*dt*.2;if(morph.t>=1){morph.t=1;morph.dir=-1;morph.hold=1.2;}if(morph.t<=0){morph.t=0;morph.dir=1;morph.hold=1;}}\n    $('sl').value=Math.round(morph.t*1000);\n  }\n  if(playing&&lt>STEPS[step].dur){if(step<STEPS.length-1)go(step+1);else{playing=false;$('play').textContent='▶ 自動再生';}}\n  $('prog').style.width=((step+clamp(lt/STEPS[step].dur,0,1))/STEPS.length*100)+'%';\n  const sc=cv.width/W;ctx.setTransform(sc,0,0,sc,0,0);ctx.clearRect(0,0,W,H);\n  ctx.globalAlpha=1;\n  try{STEPS[step].draw();}catch(e){console.error(e);}\n  ctx.globalAlpha=1;\n  const show2=inSpec()&&sel>=0&&cur()[sel].struct;\n  cv2.style.display=show2?'block':'none';\n  if(show2){\n    const w=cv2.clientWidth;if(w&&Math.abs(cv2.width-Math.round(w*dpr))>1){cv2.width=Math.round(w*dpr);cv2.height=Math.round(w*dpr*H2/W2);}\n    const sc2=cv2.width/W2;ctx2.setTransform(sc2,0,0,sc2,0,0);ctx2.clearRect(0,0,W2,H2);\n    ctx=ctx2;ctx.globalAlpha=1;try{draw2();}catch(err){console.error(err);}ctx.globalAlpha=1;ctx=ctx1;\n  }\n  requestAnimationFrame(frame);\n}\ngo(window.__START||0);requestAnimationFrame(frame);\n})();\n<\/script>\n<\/body>\n<\/html>\n";
function esc(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");}
function fr(st,msg){var h=PG.replace("<head>","<head><script>window.__START="+st+"<\/script>");
 return '<p class="shn" style="margin-top:0">'+msg+'</p><iframe title="錯イオンの解説" srcdoc="'+esc(h)+'" style="width:100%;height:900px;border:0;border-radius:12px;display:block;background:#0b1322"></iframe>';}
function it(t,sub,c,st,msg){var x={t:t,sub:sub,c:c};Object.defineProperty(x,"html",{get:function(){return fr(st,msg);},enumerable:true});return x;}
SH["金属元素"]=(SH["金属元素"]||[]).concat([
 it("銅と亜鉛の錯イオンの形(d電子で考える)","第12回 ・ なぜ Cu は平面四角形?","#E8793B",0,"上の番号で場面を選べます。スライダーやボタンで動かして確かめよう。"),
 it("いろいろな錯イオンの形と色","第12回・補12 ・ キレートとビウレットも","#3F7FD0",7,"カードを押すと詳しい説明。⑨ ではキレート(EDTA)の着脱も試せます。")]);
})();

/* ========== 無機化学の資料: 錯イオン名前ゲーム(名前 ⇄ 化学式) ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var MET={Ag:{n:"銀",ox:[1],c:"#C9D1DA"},Cu:{n:"銅",ox:[2],c:"#E8793B"},Zn:{n:"亜鉛",ox:[2],c:"#8FD0FF"},Fe:{n:"鉄",ox:[2,3],c:"#C0675A"},Ni:{n:"ニッケル",ox:[2],c:"#7FD1A0"},Co:{n:"コバルト",ox:[2,3],c:"#6A8CFF"},Al:{n:"アルミン",ox:[3],c:"#B9C4D8"}},
 MK=["Ag","Cu","Zn","Fe","Ni","Co","Al"],
 LIG={NH3:{f:"NH₃",p:1,q:0,n:"アンミン"},H2O:{f:"H₂O",p:1,q:0,n:"アクア"},OH:{f:"OH",p:1,q:-1,n:"ヒドロキシド"},CN:{f:"CN",p:1,q:-1,n:"シアニド"},Cl:{f:"Cl",p:0,q:-1,n:"クロリド"},S2O3:{f:"S₂O₃",p:1,q:-2,n:"チオスルファト"}},
 LK=["NH3","H2O","OH","CN","Cl","S2O3"],
 NUM=["ジ","トリ","テトラ","ペンタ","ヘキサ"],RO=["Ⅰ","Ⅱ","Ⅲ","なし"],
 /* [金属,酸化数,配位子,数,名前] */
 Q=[["Ag",1,"NH3",2,"ジアンミン銀(Ⅰ)イオン"],["Cu",2,"NH3",4,"テトラアンミン銅(Ⅱ)イオン"],["Zn",2,"NH3",4,"テトラアンミン亜鉛(Ⅱ)イオン"],["Cu",2,"H2O",4,"テトラアクア銅(Ⅱ)イオン"],
  ["Zn",2,"OH",4,"テトラヒドロキシド亜鉛(Ⅱ)酸イオン"],["Al",3,"OH",4,"テトラヒドロキシドアルミン酸イオン"],["Fe",2,"CN",6,"ヘキサシアニド鉄(Ⅱ)酸イオン"],["Fe",3,"CN",6,"ヘキサシアニド鉄(Ⅲ)酸イオン"],
  ["Fe",2,"H2O",6,"ヘキサアクア鉄(Ⅱ)イオン"],["Fe",3,"H2O",6,"ヘキサアクア鉄(Ⅲ)イオン"],["Ni",2,"NH3",6,"ヘキサアンミンニッケル(Ⅱ)イオン"],["Co",3,"NH3",6,"ヘキサアンミンコバルト(Ⅲ)イオン"],
  ["Co",2,"H2O",6,"ヘキサアクアコバルト(Ⅱ)イオン"],["Ag",1,"CN",2,"ジシアニド銀(Ⅰ)酸イオン"],["Ni",2,"CN",4,"テトラシアニドニッケル(Ⅱ)酸イオン"],["Cu",2,"Cl",4,"テトラクロリド銅(Ⅱ)酸イオン"],
  ["Zn",2,"CN",4,"テトラシアニド亜鉛(Ⅱ)酸イオン"],["Ag",1,"S2O3",2,"ビス(チオスルファト)銀(Ⅰ)酸イオン",1]];
var SUP={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"},SUB={"2":"₂","3":"₃","4":"₄","5":"₅","6":"₆"};
function chg(m,ox,l,n){return ox+LIG[l].q*n;}
function fml(m,ox,l,n){var L=LIG[l],z=chg(m,ox,l,n),s="["+m+(L.p?"("+L.f+")":L.f)+(n>1?SUB[n]:"")+"]";if(z)s+=(Math.abs(z)>1?SUP[Math.abs(z)]:"")+(z>0?"⁺":"⁻");return s;}
function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
/* 図: 中心金属のまわりに配位子 n 個 */
function fig(m,ox,l,n){var o='',cx=200,cy=120,R=78,i;
 if(l&&n){for(i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#9AA6B2" stroke-width="4"/>';}
  for(i=0;i<n;i++){var a2=-Math.PI/2+i*2*Math.PI/n,x2=cx+R*Math.cos(a2),y2=cy+R*Math.sin(a2),L=LIG[l];o+='<circle cx="'+x2.toFixed(1)+'" cy="'+y2.toFixed(1)+'" r="24" fill="#5D8DFF" stroke="#fff" stroke-width="2"/><text x="'+x2.toFixed(1)+'" y="'+(y2+5).toFixed(1)+'" font-size="'+(L.f.length>3?11:14)+'" font-weight="800" text-anchor="middle" fill="#fff">'+L.f+(L.q?(L.q===-2?"²⁻":"⁻"):"")+'</text>';}}
 if(m){o+='<circle cx="'+cx+'" cy="'+cy+'" r="32" fill="'+MET[m].c+'" stroke="#fff" stroke-width="2.4"/><text x="'+cx+'" y="'+(cy+6)+'" font-size="18" font-weight="800" text-anchor="middle" fill="#1A2030">'+m+(ox>1?SUP[ox]:"")+'⁺</text>';}
 else o+='<circle cx="'+cx+'" cy="'+cy+'" r="32" fill="none" stroke="#9AA6B2" stroke-width="2" stroke-dasharray="5 4"/><text x="'+cx+'" y="'+(cy+5)+'" font-size="13" text-anchor="middle" fill="#9AA6B2">中心金属</text>';
 return '<svg viewBox="0 0 400 240" style="width:100%;max-width:420px;display:block;margin:0 auto">'+o+'</svg>';}
window.__cg={mode:0,
 start:function(m){this.mode=m;this.ord=sh(Q.map(function(x,i){return i;}).filter(function(i){return m===0||!Q[i][5];}));this.k=0;this.ok=0;this.done=0;this.reset();},
 reset:function(){this.st={m:"",ox:0,l:"",n:0,num:-1,ln:-1,mn:-1,ro:-1,acid:0,res:null};},
 q:function(){return Q[this.ord[this.k]];},
 name:function(){var s=this.st;if(s.num<0&&s.ln<0&&s.mn<0)return "";return (s.num>=0?NUM[s.num]:"□")+(s.ln>=0?LIG[LK[s.ln]].n:"□")+(s.mn>=0?MET[MK[s.mn]].n:"□")+(s.ro>=0&&s.ro<3?"("+RO[s.ro]+")":"")+(s.acid===1?"酸":"")+"イオン";},
 box:function(){var s=this.st,q=this.q(),self=this,h='<div class="cgtab"><button class="cgt'+(this.mode===0?" on":"")+'" onclick="__cg.sw(0)">名前 → 化学式</button><button class="cgt'+(this.mode===1?" on":"")+'" onclick="__cg.sw(1)">化学式 → 名前</button></div>';
  h+='<div class="cgtop"><span>第 <b>'+(this.k+1)+'</b> / '+this.ord.length+' 問</span><span>正解 <b>'+this.ok+'</b> / '+this.done+'</span></div>';
  if(this.mode===0){
   h+='<div class="cgq">'+q[4]+'</div><p class="cgsub">この錯イオンをつくろう</p>';
   h+=fig(s.m,s.ox,s.l,s.n)+'<div class="cgans'+(s.res?(s.res==="ok"?" ok":" ng"):"")+'">'+(s.m&&s.l?fml(s.m,s.ox,s.l,s.n):'<span style="opacity:.45">化学式がここにできる</span>')+'</div>';
   if(!s.res){
    h+='<div class="cgst"><span class="cgn">①</span><b>中心金属</b><small>Fe・Co は押すたびに酸化数(Ⅱ・Ⅲ)が変わる</small></div><div class="cgrow">'+MK.map(function(k){var M=MET[k],on=s.m===k;return '<button class="cgc'+(on?" on":"")+'" onclick="__cg.met(\''+k+'\')">'+k+(on?(s.ox>1?SUP[s.ox]:"")+"⁺":(M.ox.length>1?"²⁺/³⁺":(M.ox[0]>1?SUP[M.ox[0]]:"")+"⁺"))+'<small>'+M.n+(k==="Al"?"(アルミニウム)":"")+'</small></button>';}).join("")+'</div>';
    h+='<div class="cgst"><span class="cgn">②</span><b>配位子</b><small>押すたびに 2 → 3 → 4 → 5 → 6 個とくっつく</small></div><div class="cgrow">'+LK.map(function(k){var L=LIG[k],on=s.l===k;return '<button class="cgc'+(on?" on":"")+'" onclick="__cg.lig(\''+k+'\')">'+L.f+(L.q?(L.q===-2?"²⁻":"⁻"):"")+(on?' ×'+s.n:'')+'<small>'+L.n+'</small></button>';}).join("")+'</div>';}
  }else{
   h+='<div class="cgq">'+fml(q[0],q[1],q[2],q[3])+'</div><p class="cgsub">この錯イオンの名前をつくろう(押すたびに切り替わる)</p>';
   h+='<div class="cgans'+(s.res?(s.res==="ok"?" ok":" ng"):"")+'">'+(this.name()||'<span style="opacity:.45">名前がここにできる</span>')+'</div>';
   if(!s.res){
    var B=[["num","数",s.num>=0?NUM[s.num]:"数を選ぶ"],["ln","配位子",s.ln>=0?LIG[LK[s.ln]].n:"配位子を選ぶ"],["mn","中心元素",s.mn>=0?MET[MK[s.mn]].n:"元素を選ぶ"],["ro","酸化数",s.ro>=0?(s.ro<3?"("+RO[s.ro]+")":"なし"):"酸化数を選ぶ"],["acid","酸",s.acid===1?"酸":"なし"]];
    h+='<div class="cgrow cgbig">'+B.map(function(b){return '<button class="cgc tg'+((s[b[0]]>=0&&!(b[0]==="acid"&&!s.acid))?" on":"")+'" onclick="__cg.tg(\''+b[0]+'\')"><small>'+b[1]+'</small>'+b[2]+'</button>';}).join("")+'</div><p class="cgsub" style="margin-top:6px">数 → 配位子 → 中心元素 → (酸化数) → (酸) → イオン の順に並ぶ</p>';}
  }
  if(s.res){h+='<div class="cgres">'+(s.res==="ok"?"○ 正解!":"× 正しくは <b>"+(this.mode===0?fml(q[0],q[1],q[2],q[3]):q[4])+"</b>")+'</div><p class="cgexp">'+this.exp(q)+'</p><div class="cgbt"><button class="cgb" onclick="__cg.nx()">'+(this.k<this.ord.length-1?"次の問題":"もう一度")+'</button></div>';}
  else h+='<div class="cgbt"><button class="cgb" onclick="__cg.jd()">決定</button><button class="cgb sub" onclick="__cg.reset();__cg.draw()">やり直す</button></div>';
  return h;},
 exp:function(q){var L=LIG[q[2]],z=chg(q[0],q[1],q[2],q[3]);return fml(q[0],q[1],q[2],q[3])+' = '+q[4]+'<br>電荷: '+q[0]+'('+(q[0]==="Al"?"+3":"+"+q[1])+') + '+L.f+'('+(L.q||0)+') × '+q[3]+' = '+(z>0?"+":"")+z+(z<0?' → 陰イオンなので「酸」をつける':'');},
 draw:function(){var e=document.getElementById("cgbox");if(e)e.innerHTML=this.box();},
 sw:function(m){this.start(m);this.draw();},
 met:function(k){var s=this.st,M=MET[k];if(s.m===k&&M.ox.length>1){var i=M.ox.indexOf(s.ox);s.ox=M.ox[(i+1)%M.ox.length];}else{s.m=k;s.ox=M.ox[0];}this.draw();},
 lig:function(k){var s=this.st;if(s.l===k)s.n=s.n>=6?2:s.n+1;else{s.l=k;s.n=2;}this.draw();},
 tg:function(k){var s=this.st,N={num:5,ln:5,mn:7,ro:4,acid:2}[k];s[k]=(s[k]+1)%N;this.draw();},
 jd:function(){var s=this.st,q=this.q(),ok;
  if(this.mode===0)ok=s.m===q[0]&&s.ox===q[1]&&s.l===q[2]&&s.n===q[3];else ok=this.name()===q[4];
  if(this.mode===0&&!(s.m&&s.l))return;if(this.mode===1&&!this.name())return;
  s.res=ok?"ok":"ng";this.done++;if(ok)this.ok++;this.draw();},
 nx:function(){if(this.k>=this.ord.length-1)this.start(this.mode);else{this.k++;this.reset();}this.draw();}};
var CGCSS='<style>.cgtab{display:flex;gap:8px;justify-content:center;margin-bottom:10px}.cgt{font:inherit;font-weight:800;font-size:15px;padding:8px 18px;border-radius:999px;border:2px solid #C8CDD3;background:#fff;color:#1A2030;cursor:pointer}.cgt.on{background:#E8793B;border-color:#E8793B;color:#fff}.cgtop{display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px}.cgq{font-size:24px;font-weight:800;text-align:center;padding:12px;border-radius:12px;border:2px solid #E8793B;background:rgba(232,121,59,.1)}.cgsub{text-align:center;margin:6px 0;font-size:14px;opacity:.85}.cgans{margin:8px 0;text-align:center;font-size:26px;font-weight:800;padding:10px;border-radius:12px;border:2px dashed #9AA6B2;min-height:30px}.cgans.ok{border:2px solid #3FA57A;background:rgba(63,165,122,.15)}.cgans.ng{border:2px solid #D0453A;background:rgba(208,69,58,.12)}.cgst{display:flex;align-items:baseline;gap:8px;margin:10px 0 6px;font-size:15px}.cgst small{font-size:12.5px;opacity:.75}.cgn{color:#E8793B;font-weight:800;font-size:18px}.cgrow{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}.cgc{font:inherit;font-weight:800;font-size:16px;padding:7px 12px;border-radius:10px;border:2px solid #C8CDD3;background:#fff;color:#1A2030;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.25;min-width:64px}.cgc small{font-size:11px;font-weight:600;color:#666}.cgc.on{border-color:#E8793B;background:#FDEBDD}.cgbig .cgc{font-size:19px;min-width:110px;padding:10px 14px}.cgbt{text-align:center;margin-top:14px;display:flex;gap:10px;justify-content:center}.cgb{font:inherit;font-weight:800;font-size:17px;padding:10px 28px;border-radius:12px;border:none;background:#E8793B;color:#fff;cursor:pointer}.cgb.sub{background:#8A93A8}.cgres{text-align:center;font-size:20px;font-weight:800;margin:6px 0}.cgexp{text-align:center;margin:4px 0;font-size:15px;line-height:1.8}</style>';
function cgHtml(){__cg.start(0);return CGCSS+'<p class="shn" style="margin-top:0">名前から錯イオンをつくる・化学式から名前をつくる、の 2 つのモード。陰イオンになる錯イオンは「〜酸イオン」。</p><div id="cgbox">'+__cg.box()+'</div>';}
var it={t:"錯イオン名前ゲーム",sub:"名前 ⇄ 化学式 ・ 押して組み立てる",c:"#D0453A"};Object.defineProperty(it,"html",{get:function(){return cgHtml();},enumerable:true});
SH["金属元素"]=(SH["金属元素"]||[]).concat([it]);
})();

/* ========== 無機化学: 金属イオン別まとめ(反応経路・色・状態を 1 枚に)。章「金属イオンの分離と確認」の資料 ========== */
(function(){
var SH=(typeof SHIRYO!=="undefined")?SHIRYO:(window.SHIRYO=window.SHIRYO||{});
var C={"白":"#F6F6F1","黒":"#232323","褐":"#6E3F1C","赤褐":"#9A3B1E","黄":"#F2D12E","淡黄":"#F1E49A","青白":"#A9CFEF","深青":"#1F4FC4","濃青":"#1B3A8C","緑白":"#CFE3C6",
 "淡緑":"#BFE3A8","淡桃":"#F4C6CF","無色":"#EAF2FA","血赤":"#A3101E","青":"#3D8FE0","黄褐":"#D9A441","赤橙":"#E1572A","緑":"#3E9E5A","青紫":"#6A5BD8","赤紫":"#9B2D8E",
 "橙赤":"#F06A2A","紅":"#D61F45","赤":"#E0342E","黄緑":"#9CCB2E","青緑":"#22A699"};
/* 行: [加えるもの, [化学式, 色, 状態], [次に加えるもの, [化学式, 色, 状態]], ...]  状態 p=沈殿 s=溶液 c=固体 f=炎 x=変化なし */
var M=[
 {k:"Ag",ion:"Ag⁺",nm:"銀イオン",sol:"無色",rows:[
  ["塩酸|(Cl⁻)",["AgCl","白","p"],"NH₃ 水|過剰",["[Ag(NH₃)₂]⁺","無色","s"]],
  ["NaOH|水溶液",["Ag₂O","褐","p"],"NH₃ 水|過剰",["[Ag(NH₃)₂]⁺","無色","s"]],
  ["NH₃ 水|少量",["Ag₂O","褐","p"],"NH₃ 水|過剰",["[Ag(NH₃)₂]⁺","無色","s"]],
  ["H₂S|(酸性でも)",["Ag₂S","黒","p"]],
  ["K₂CrO₄|(CrO₄²⁻)",["Ag₂CrO₄","赤褐","p"]],
  ["Br⁻",["AgBr","淡黄","p"]],
  ["I⁻",["AgI","黄","p"]]],
  pt:["AgCl・AgBr に光を当てると分解して Ag(黒)が出る(感光性)。","AgBr はチオ硫酸ナトリウム水溶液に [Ag(S₂O₃)₂]³⁻ となって溶ける。","[Ag(NH₃)₂]⁺ はアルデヒドで還元されて Ag が出る(銀鏡反応)。"]},
 {k:"Pb",ion:"Pb²⁺",nm:"鉛(Ⅱ)イオン",sol:"無色",rows:[
  ["塩酸|(Cl⁻)",["PbCl₂","白","p"],"熱水",["Pb²⁺","無色","s"]],
  ["希硫酸|(SO₄²⁻)",["PbSO₄","白","p"]],
  ["K₂CrO₄|(CrO₄²⁻)",["PbCrO₄","黄","p"]],
  ["H₂S|(酸性でも)",["PbS","黒","p"]],
  ["NaOH|少量",["Pb(OH)₂","白","p"],"NaOH|過剰",["[Pb(OH)₄]²⁻","無色","s"]],
  ["NH₃ 水",["Pb(OH)₂","白","p"],"NH₃ 水|過剰",["溶けない","","x"]]],
  pt:["PbCl₂ は熱水に溶ける → AgCl と区別できる。","両性金属: Pb(OH)₂ は NaOH 過剰に溶ける(NH₃ 水には溶けない)。","PbSO₄ は鉛蓄電池の放電でできる白い物質。"]},
 {k:"Cu",ion:"Cu²⁺",nm:"銅(Ⅱ)イオン",sol:"青",rows:[
  ["NaOH|水溶液",["Cu(OH)₂","青白","p"],"加熱",["CuO","黒","c"]],
  ["NH₃ 水|少量",["Cu(OH)₂","青白","p"],"NH₃ 水|過剰",["[Cu(NH₃)₄]²⁺","深青","s"]],
  ["H₂S|(酸性でも)",["CuS","黒","p"]],
  ["Fe・Zn を|入れる",["Cu","赤","c"]]],
  pt:["炎色反応は青緑。","無水硫酸銅(Ⅱ) CuSO₄ は白、水を吸うと青(CuSO₄・5H₂O)→ 水の検出に使う。","Cu よりイオン化傾向の大きい金属を入れると、Cu(赤)が出る。"]},
 {k:"Zn",ion:"Zn²⁺",nm:"亜鉛イオン",sol:"無色",rows:[
  ["NaOH|少量",["Zn(OH)₂","白","p"],"NaOH|過剰",["[Zn(OH)₄]²⁻","無色","s"]],
  ["NH₃ 水|少量",["Zn(OH)₂","白","p"],"NH₃ 水|過剰",["[Zn(NH₃)₄]²⁺","無色","s"]],
  ["H₂S|(中性・塩基性)",["ZnS","白","p"]],
  ["H₂S|(酸性)",["沈殿しない","","x"]]],
  pt:["両性金属。Zn(OH)₂ は NaOH 過剰にも NH₃ 水過剰にも溶ける → Al(OH)₃ と区別できる。","ZnS は、硫化物の沈殿でただ一つの白。"]},
 {k:"Al",ion:"Al³⁺",nm:"アルミニウムイオン",sol:"無色",rows:[
  ["NaOH|少量",["Al(OH)₃","白","p"],"NaOH|過剰",["[Al(OH)₄]⁻","無色","s"]],
  ["NH₃ 水",["Al(OH)₃","白","p"],"NH₃ 水|過剰",["溶けない","","x"]],
  ["H₂S",["沈殿しない","","x"]]],
  pt:["両性金属。Al(OH)₃ は白いゲル状の沈殿。","NH₃ 水過剰には溶けない → Zn(OH)₂ と区別できる。","濃硝酸には不動態になって溶けない。ミョウバン AlK(SO₄)₂・12H₂O。"]},
 {k:"Fe2",ion:"Fe²⁺",nm:"鉄(Ⅱ)イオン",sol:"淡緑",rows:[
  ["NaOH・|NH₃ 水",["Fe(OH)₂","緑白","p"],"空気で|酸化",["Fe(OH)₃","赤褐","p"]],
  ["K₃[Fe(CN)₆]",["ターンブル青","濃青","p"]],
  ["H₂S|(塩基性)",["FeS","黒","p"]],
  ["酸化剤|(H₂O₂ など)",["Fe³⁺","黄褐","s"]]],
  pt:["Fe²⁺ の確認: ヘキサシアニド鉄(Ⅲ)酸カリウム K₃[Fe(CN)₆] で濃青色の沈殿。","Fe²⁺ は酸化されやすく、空気中でしだいに Fe³⁺ になる。"]},
 {k:"Fe3",ion:"Fe³⁺",nm:"鉄(Ⅲ)イオン",sol:"黄褐",rows:[
  ["NaOH・|NH₃ 水",["Fe(OH)₃","赤褐","p"]],
  ["K₄[Fe(CN)₆]",["紺青","濃青","p"]],
  ["KSCN|(SCN⁻)",["錯イオン","血赤","s"]],
  ["H₂S|(塩基性)",["FeS","黒","p"]],
  ["還元剤|(Sn²⁺ など)",["Fe²⁺","淡緑","s"]]],
  pt:["Fe³⁺ の確認: K₄[Fe(CN)₆] で濃青色の沈殿、KSCN で血赤色の溶液。","水酸化鉄(Ⅲ)は FeO(OH) などの混じったもので、Fe(OH)₃ と書くことが多い。"]},
 {k:"Ca",ion:"Ca²⁺",nm:"カルシウムイオン",sol:"無色",rows:[
  ["CO₂・|CO₃²⁻",["CaCO₃","白","p"],"CO₂|過剰",["Ca(HCO₃)₂","無色","s"]],
  ["希硫酸|(SO₄²⁻)",["CaSO₄","白","p"]],
  ["シュウ酸イオン|C₂O₄²⁻",["CaC₂O₄","白","p"]],
  ["炎色反応",["","橙赤","f"]]],
  pt:["石灰水 Ca(OH)₂ に CO₂ を通すと白く濁り、さらに通すと Ca(HCO₃)₂ になって透明にもどる。","CaSO₄・2H₂O はセッコウ。"]},
 {k:"Ba",ion:"Ba²⁺",nm:"バリウムイオン",sol:"無色",rows:[
  ["希硫酸|(SO₄²⁻)",["BaSO₄","白","p"]],
  ["CO₃²⁻",["BaCO₃","白","p"],"塩酸",["Ba²⁺(CO₂ 発生)","無色","s"]],
  ["K₂CrO₄|(CrO₄²⁻)",["BaCrO₄","黄","p"]],
  ["炎色反応",["","黄緑","f"]]],
  pt:["BaSO₄ は酸にも溶けない(X 線の造影剤)。","BaCO₃ は塩酸に CO₂ を出して溶ける。"]},
 {k:"Mn",ion:"Mn²⁺",nm:"マンガン(Ⅱ)イオン",sol:"淡桃",rows:[
  ["NaOH|水溶液",["Mn(OH)₂","淡桃","p"],"空気で|酸化",["褐色に変わる","褐","p"]],
  ["H₂S|(塩基性)",["MnS","淡桃","p"]]],
  pt:["MnO₄⁻(赤紫)は酸性で還元されて Mn²⁺(淡桃・ほぼ無色)になる → 酸化還元滴定の終点がわかる。","MnO₂(黒)は過酸化水素の分解の触媒、乾電池の正極。"]},
 {k:"Cr",ion:"CrO₄²⁻",nm:"クロム酸イオン",sol:"黄",rows:[
  ["H⁺|(酸性に)",["Cr₂O₇²⁻","赤橙","s"],"還元剤|(酸性)",["Cr³⁺","緑","s"]],
  ["Ag⁺",["Ag₂CrO₄","赤褐","p"]],
  ["Pb²⁺",["PbCrO₄","黄","p"]],
  ["Ba²⁺",["BaCrO₄","黄","p"]]],
  pt:["2CrO₄²⁻(黄)+ 2H⁺ ⇄ Cr₂O₇²⁻(赤橙)+ H₂O。塩基性にすると黄にもどる。","Cr₂O₇²⁻ は酸性で強い酸化剤。働いたあとは Cr³⁺(緑)。"]},
 {k:"Ni",ion:"Ni²⁺",nm:"ニッケル(Ⅱ)イオン",sol:"緑",rows:[
  ["NaOH・|NH₃ 水 少量",["Ni(OH)₂","緑","p"],"NH₃ 水|過剰",["[Ni(NH₃)₆]²⁺","青紫","s"]],
  ["H₂S|(塩基性)",["NiS","黒","p"]]],
  pt:["Ni(OH)₂ は NH₃ 水過剰に溶ける(アンミン錯イオン)。NaOH 過剰には溶けない。"]},
 {k:"Sn",ion:"Sn²⁺",nm:"スズ(Ⅱ)イオン",sol:"無色",rows:[
  ["NaOH|少量",["Sn(OH)₂","白","p"],"NaOH|過剰",["[Sn(OH)₄]²⁻","無色","s"]],
  ["H₂S",["SnS","褐","p"]],
  ["還元剤として|働くと",["Sn⁴⁺","無色","s"]]],
  pt:["両性金属。SnCl₂ は還元剤(Sn²⁺ → Sn⁴⁺)。"]},
 {k:"NaK",ion:"Na⁺・K⁺",nm:"ナトリウム・カリウムイオン",sol:"無色",rows:[
  ["ふつうの|試薬",["沈殿しない","","x"]],
  ["炎色反応|(Na⁺)",["","黄","f"]],
  ["炎色反応|(K⁺)",["","赤紫","f"]]],
  pt:["Na⁺・K⁺ の塩はほとんど水に溶け、沈殿をつくらない → 系統分離の最後に残り、炎色反応で確認する。","NaOH は潮解性があり、空気中の CO₂ を吸収して Na₂CO₃ になる。"]},
 {k:"Fl",ion:"炎色反応",nm:"Na⁺・K⁺ など",sol:"無色",rows:[
  ["Li⁺",["","赤","f"]],["Na⁺",["","黄","f"]],["K⁺",["","赤紫","f"]],["Ca²⁺",["","橙赤","f"]],["Sr²⁺",["","紅","f"]],["Ba²⁺",["","黄緑","f"]],["Cu²⁺",["","青緑","f"]]],
  pt:["Na⁺・K⁺ は、ふつうの試薬では沈殿をつくらない → 炎色反応で確認する。","白金線の先に水溶液をつけて、ガスバーナーの外炎に入れる。"]}
];
var ST={p:"沈殿",s:"溶液",c:"固体",f:"炎",x:""};
function wid(t,fs){var w=0;for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);w+=c>0x3000?fs:c>=0x2070&&c<0x20A0||c===0xB2||c===0xB3||c===0xB9?fs*.4:fs*.62;}return w;}
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function T(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||13)+'" font-weight="'+(o.w||700)+'" text-anchor="'+(o.a||"middle")+'" fill="'+(o.f||"#1F2937")+'">'+esc(t)+'</text>';}
/* 試験管: 沈殿=下に色、溶液=液に色、炎=炎の形 */
function tube(x,y,col,st){var c=C[col]||"#ccc",s='';
 if(st==="f")return '<path d="M'+(x+12)+' '+(y+4)+' C'+(x+24)+' '+(y+20)+' '+(x+22)+' '+(y+34)+' '+(x+12)+' '+(y+42)+' C'+(x+2)+' '+(y+34)+' '+x+' '+(y+20)+' '+(x+12)+' '+(y+4)+' Z" fill="'+c+'" stroke="#7a6a50" stroke-width=".8"/><rect x="'+(x+8)+'" y="'+(y+42)+'" width="8" height="5" fill="#9AA1AC"/>';
 if(st==="c")return '<rect x="'+(x+1)+'" y="'+(y+18)+'" width="22" height="16" rx="3" fill="'+c+'" stroke="#666" stroke-width=".8"/>';
 var liq=st==="s"?c:"#EEF4FA";
 s+='<path d="M'+x+' '+(y+12)+' V'+(y+40)+' a12 12 0 0 0 24 0 V'+(y+12)+'" fill="'+liq+'" fill-opacity="'+(st==="s"?.95:.9)+'"/>';
 if(st==="p")s+='<path d="M'+x+' '+(y+38)+' V'+(y+40)+' a12 12 0 0 0 24 0 V'+(y+38)+' Z" fill="'+c+'" stroke="#888" stroke-width=".5"/>';
 return s+'<path d="M'+x+' '+(y+2)+' V'+(y+40)+' a12 12 0 0 0 24 0 V'+(y+2)+'" fill="none" stroke="#7D8794" stroke-width="1.6"/>';}
function card(x,y,p){var f=p[0],col=p[1],st=p[2],w=148,h=56,s='';
 if(st==="x")return '<rect x="'+x+'" y="'+(y+6)+'" width="'+w+'" height="'+(h-12)+'" rx="9" fill="#fff" stroke="#AAB2BD" stroke-dasharray="4 3"/>'+T(x+w/2,y+33,f,{s:13,f:"#6B7280"});
 s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="#fff" stroke="'+(st==="p"?"#9AA1AC":"#C9D0D8")+'"/>';
 s+=tube(x+8,y+2,col,st);
 if(st==="f")return s+T(x+44,y+35,col+"色",{s:19,w:800,a:"start"});
 var fs=f.length>11?12:f.length>8?13.5:15;
 s+=T(x+40,y+24,f,{s:fs,w:800,a:"start"});
 s+='<circle cx="'+(x+46)+'" cy="'+(y+40)+'" r="5" fill="'+(C[col]||"#ccc")+'" stroke="#888" stroke-width=".7"/>'+T(x+56,y+44,(col==="無色"?"無色":col+"色")+" ・ "+ST[st],{s:11.5,w:700,a:"start",f:"#4B5563"});
 return s;}
function arrow(x1,x2,y,lab){var s='<line x1="'+x1+'" y1="'+y+'" x2="'+(x2-7)+'" y2="'+y+'" stroke="#55606E" stroke-width="2"/><path d="M'+(x2-8)+' '+(y-5)+' L'+x2+' '+y+' L'+(x2-8)+' '+(y+5)+' Z" fill="#55606E"/>';
 var L=String(lab).split("|");L.forEach(function(t,i){s+=T((x1+x2)/2,y-6-(L.length-1-i)*13,t,{s:11.5,w:700,f:"#374151"});});return s;}
function sheet(m){var RH=66,top=78,n=m.rows.length,H=top+n*RH+6,W=820,s='';
 /* 見出し */
 s+='<rect x="0" y="0" width="'+W+'" height="62" rx="12" fill="#F3F6FA"/>'+tube(18,6,m.k==="Fl"?"黄":m.sol,m.k==="Fl"?"f":"s");
 s+=T(56,38,m.ion,{s:26,w:900,a:"start"})+T(56+wid(m.ion,26)+18,37,m.nm,{s:15,w:700,a:"start",f:"#4B5563"});
 if(m.k!=="Fl")s+=T(W-14,37,"水溶液の色: "+m.sol+(m.sol==="無色"?"":"色"),{s:14,w:700,a:"end",f:"#374151"});
 /* 左の起点から各行へ */
 var x0=96,cy0=top+((n-1)*RH)/2+28;
 s+='<rect x="8" y="'+(cy0-20)+'" width="'+(x0-14)+'" height="40" rx="10" fill="#1F2937"/>'+T(8+(x0-14)/2,cy0+6,m.k==="Fl"?"炎に入れる":m.ion,{s:m.k==="Fl"?12:17,w:800,f:"#fff"});
 m.rows.forEach(function(r,i){var y=top+i*RH,cy=y+28;
  s+='<path d="M'+(x0-6)+' '+cy0+' C'+(x0+14)+' '+cy0+' '+(x0+4)+' '+cy+' '+(x0+24)+' '+cy+'" fill="none" stroke="#55606E" stroke-width="2"/>';
  s+=arrow(x0+24,x0+128,cy,r[0])+card(x0+130,y,r[1]);
  var x=x0+130+148;
  for(var k=2;k+1<r.length;k+=2){s+=arrow(x+2,x+104,cy,r[k])+card(x+106,y,r[k+1]);x+=106+148;}});
 return '<div class="misheet"><svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block;font-family:inherit">'+s+'</svg>'+
  '<ul class="mipt">'+m.pt.map(function(t){return '<li>'+t+'</li>';}).join("")+'</ul></div>';}
function mk(k){for(var i=0;i<M.length;i++)if(M[i].k===k)return M[i];}
var G=[{t:"鉄・銅・銀イオンのまとめ",sub:"Fe²⁺・Fe³⁺・Cu²⁺・Ag⁺(+ Ni²⁺)",c:"#B5652A",ks:["Fe2","Fe3","Cu","Ag","Ni"]},
 {t:"亜鉛・アルミニウムイオンのまとめ",sub:"両性金属 Zn²⁺・Al³⁺(+ Pb²⁺・Sn²⁺)",c:"#6F86A6",ks:["Zn","Al","Pb","Sn"]},
 {t:"ナトリウム・カルシウムイオンのまとめ",sub:"Na⁺・K⁺・Ca²⁺・Ba²⁺ と炎色反応",c:"#E0A12E",ks:["NaK","Ca","Ba","Fl"]},
 {t:"クロム・マンガンのまとめ",sub:"CrO₄²⁻・Cr₂O₇²⁻・Mn²⁺",c:"#8A4FB0",ks:["Cr","Mn"]}];
window.__mion={sel:{},show:function(g,i){this.sel[g]=i;var b=document.getElementById("mionbox");if(!b)return;b.innerHTML=sheet(mk(G[g].ks[i]));
 [].forEach.call(document.querySelectorAll(".mitab"),function(e,k){e.classList.toggle("on",k===i);});}};
var CSS='<style>.mitabs{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}.mitab{font:inherit;font-weight:800;font-size:14px;padding:5px 10px;border-radius:9px;border:1.5px solid #9AA1AC;background:#fff;color:#1F2937;cursor:pointer}.mitab.on{background:#2F6FD0;border-color:#2F6FD0;color:#fff}.misheet{background:#fff;color:#1F2937;border-radius:14px;padding:12px 14px}.mipt{margin:8px 0 0;padding-left:1.3em;font-size:14px;line-height:1.75}.mipt li::marker{color:#2F6FD0}</style>';
function html(g){var i=__mion.sel[g]||0,ks=G[g].ks;return CSS+'<p class="shn" style="margin-top:0">加えるもの → できる物質(色・状態)の流れ。試験管の下に色 = 沈殿、液に色 = 溶液。</p>'+
 (ks.length>1?'<div class="mitabs">'+ks.map(function(k,j){return '<button class="mitab'+(j===i?' on':'')+'" onclick="__mion.show('+g+','+j+')">'+mk(k).ion+'</button>';}).join("")+'</div>':'')+'<div id="mionbox">'+sheet(mk(ks[i]))+'</div>';}
var A=SH["金属イオンの分離と確認"]=SH["金属イオンの分離と確認"]||[];
G.slice().reverse().forEach(function(x){var g=G.indexOf(x),it={t:x.t,sub:x.sub,c:x.c};Object.defineProperty(it,"html",{get:function(){return html(g);},enumerable:true});A.unshift(it);});
})();



















/*CHVIDB*/
(function(){var X=window.__CHX;if(!X)return;var st=X.st,C=X.C,W_=X.W_,fzz=X.fzz,GV=X.GV,GP=X.GP,GM=X.GM,GW=X.GW,RC=X.RC,TX=X.TX,CI=X.CI,LN=X.LN,AR=X.AR,BX=X.BX,BK=X.BK,GRID=X.GRID,DOTS=X.DOTS,STK=X.STK,HB=X.HB,NB=X.NB,XX=X.XX,OK=X.OK,SC=X.SC,FG=X.FG,FGS=X.FGS,HC=X.HC,HALF=X.HALF,DECAY=X.DECAY,MARK=X.MARK,FILM=X.FILM,PHS=X.PHS,IONS=X.IONS,CELL=X.CELL,FLOW=X.FLOW,FL=X.FL,BOHR=X.BOHR,PR=X.PR,AT=X.AT,BD=X.BD,MOL=X.MOL,MX=X.MX,MN=X.MN,PM=X.PM,EL=X.EL,TSET=X.TSET,TCV=X.TCV,BARS=X.BARS,HLR=X.HLR,DT=X.DT,CUBE=X.CUBE,CORN=X.CORN,FACE=X.FACE,EDGE=X.EDGE,PTS=X.PTS,CHP=X.CHP,HCV=X.HCV;
/* ===== 無機化学 挑戦問題(第1〜17回)キーは "muki:回" ===== */
/* 入試問題のテーマを参考にした類題 */

function MLB(y,txt,t,col){return TX(400,y,txt,t,15,col||"var(--ink)");}
CHAL["muki:1"]=[
{t:"挑戦1 第3周期の元素とイオン",
 q:"第 3 周期の元素 Na、Mg、Al、S、Cl について答えよ。",
 sub:["Na、Mg、Al、S、Cl の価電子の数を、この順に答えよ。","Na<sup>+</sup>、Mg<sup>2+</sup>、Al<sup>3+</sup> を、イオン半径の大きい順に並べよ。","S<sup>2−</sup> と Cl<sup>−</sup> では、どちらのイオン半径が大きいか。","5 つの元素のうち、最も陽イオンになりやすい元素と、最も陰イオンになりやすい元素を答えよ。"],
 hints:["第 3 周期の元素は、価電子の数が族番号の一の位と同じ(典型元素)。","Na<sup>+</sup>、Mg<sup>2+</sup>、Al<sup>3+</sup> は、どれもネオンと同じ電子配置。","S<sup>2−</sup> と Cl<sup>−</sup> は、どちらもアルゴンと同じ電子配置。","陽イオンになりやすいのは、価電子が少ない元素。陰イオンになりやすいのは、あと少しで閉殻になる元素。"],
 ans:"(1) 1・2・3・6・7　(2) Na<sup>+</sup> > Mg<sup>2+</sup> > Al<sup>3+</sup>　(3) S<sup>2−</sup>　(4) 陽イオン: Na、陰イオン: Cl",
 sol:["<b>(1)</b> 1 族・2 族・13 族・16 族・17 族なので、<b>1・2・3・6・7</b>","<b>(2)</b> 電子配置は同じ(Ne 型)。原子核の正電荷が大きいほど、電子が強く引かれて小さくなる。<b>Na<sup>+</sup> > Mg<sup>2+</sup> > Al<sup>3+</sup></b>","<b>(3)</b> 電子配置は同じ(Ar 型)。原子番号が小さい S の方が核の正電荷が小さく、<b>S<sup>2−</sup></b> の方が大きい。","<b>(4)</b> 価電子が 1 個の <b>Na</b> が最も陽イオンになりやすい。あと 1 個で閉殻になる <b>Cl</b> が最も陰イオンになりやすい。"],
 vid:{sc:[
  SC("(1) 価電子の数",[["Na 1 ・ Mg 2 ・ Al 3 ・ S 6 ・ Cl 7","典型元素の価電子の数は、族番号の一の位と同じです。1族、2族、13族、16族、17族なので、1、2、3、6、7です。"]],"(1) 1・2・3・6・7","(1)の答えです。",function(ts){var o='',e=[["Na",1,C.or],["Mg",2,C.yl],["Al",3,C.gy],["S",6,C.yl],["Cl",7,C.pk]],i,k;
   for(i=0;i<5;i++){var x=40+i*148;o+=BX(x,70,110,44,e[i][0],e[i][2],ts[0]+i*.3,20);
    for(k=0;k<e[i][1];k++)o+=CI(x+55-(e[i][1]-1)*9+k*18,150,6,"#3F7FD0",ts[0]+i*.3+.2);
    o+=TX(x+55,190,e[i][1]+" 個",ts[0]+i*.3+.3,18,e[i][2]);}
   o+=NB(400,234,"1 ・ 2 ・ 3 ・ 6 ・ 7",ts[1],C.or,18);return o;}),
  SC("(2)(3) イオン半径",[["Na⁺ > Mg²⁺ > Al³⁺(どれも Ne 型) ・ S²⁻ > Cl⁻(どちらも Ar 型)","同じ電子配置なら、原子番号が大きいほど、核の正電荷が大きく、電子が強く引かれて小さくなります。"]],"(2) Na⁺ > Mg²⁺ > Al³⁺ ・ (3) S²⁻","(2)と(3)の答えです。",function(ts){var o='';
   o+=BARS(70,90,60,214,[102,72,54,184,181],["Na⁺","Mg²⁺","Al³⁺","S²⁻","Cl⁻"],.55,ts[0],[C.bl,C.bl,C.bl,C.rd,C.rd],function(x){return x+" pm";},14);
   o+=TX(250,76,"Ne 型 (10 電子)",ts[0]+.4,14,C.bl)+TX(560,76,"Ar 型 (18 電子)",ts[0]+.4,14,C.rd);
   o+=NB(690,130,"S²⁻ が大",ts[1],C.rd,18);return o;}),
  SC("(4) イオンになりやすさ",[["Na: 価電子 1 個 → 陽イオンになりやすい ・ Cl: あと 1 個で閉殻 → 陰イオンになりやすい","価電子が1個のナトリウムは、1個放して、ネオン型になります。塩素は、1個受け取って、アルゴン型になります。"]],"(4) Na と Cl","(4)の答えは、ナトリウムと塩素です。",function(ts){var o='';
   o+=BX(80,80,200,60,"Na  価電子 1",C.or,ts[0],20)+AR(290,110,400,110,ts[0]+.4)+BX(410,80,150,60,"Na⁺ (Ne 型)",C.bl,ts[0]+.8,18);
   o+=BX(80,160,200,60,"Cl  価電子 7",C.pk,ts[0]+1.2,20)+AR(290,190,400,190,ts[0]+1.6)+BX(410,160,150,60,"Cl⁻ (Ar 型)",C.tl,ts[0]+2,18);
   o+=NB(680,130,"Na と Cl",ts[1],C.rd,20);return o;})
 ]}}
];
CHAL["muki:2"]=[
{t:"挑戦1 塩素の発生とヨウ素",
 q:"酸化マンガン(IV) MnO<sub>2</sub> 8.7 g に濃塩酸を加えて加熱すると、塩素が発生した。MnO<sub>2</sub> + 4HCl → MnCl<sub>2</sub> + 2H<sub>2</sub>O + Cl<sub>2</sub>。原子量は Mn = 55、O = 16、I = 127。標準状態の気体 1 mol の体積は 22.4 L とする。",
 sub:["発生した塩素は何 mol か。","標準状態で何 L か。","反応した HCl は何 mol か。濃塩酸が 12 mol/L のとき、何 mL か。","発生した塩素をヨウ化カリウム水溶液に通すと、何 g のヨウ素が生じるか。Cl<sub>2</sub> + 2KI → 2KCl + I<sub>2</sub>。"],
 hints:["MnO<sub>2</sub> の式量は 55 + 16 × 2 = 87。物質量 = 質量 ÷ モル質量。","係数比より、MnO<sub>2</sub> 1 mol から Cl<sub>2</sub> 1 mol。","HCl は MnO<sub>2</sub> の 4 倍の物質量が必要。体積 = 物質量 ÷ モル濃度。","Cl<sub>2</sub> 1 mol から I<sub>2</sub> 1 mol。I<sub>2</sub> のモル質量は 254 g/mol。"],
 ans:"(1) 0.10 mol　(2) 2.24 L　(3) 0.40 mol、33 mL　(4) 25.4 g",
 sol:["<b>(1)</b> MnO<sub>2</sub> = "+FR("8.7","87")+" = 0.10 mol。係数比 1 : 1 より Cl<sub>2</sub> も <b>0.10 mol</b>","<b>(2)</b> 22.4 × 0.10 = <b>2.24 L</b>","<b>(3)</b> HCl は 0.10 × 4 = <b>0.40 mol</b>。体積は "+FR("0.40","12")+" = 0.0333 L ≒ <b>33 mL</b>","<b>(4)</b> Cl<sub>2</sub> : I<sub>2</sub> = 1 : 1 なので I<sub>2</sub> は 0.10 mol。254 × 0.10 = <b>25.4 g</b>"],
 vid:{sc:[
  SC("(1)(2) 塩素の物質量と体積",[["MnO₂ 8.7 g ÷ 87 g/mol = 0.10 mol ・ 係数比 1 : 1 → Cl₂ 0.10 mol","酸化マンガン(IV)の式量は87です。8.7 gは0.10 molです。係数比は1対1なので、塩素も0.10 molです。"],["22.4 L/mol × 0.10 mol = 2.24 L","標準状態では、1 molが22.4 Lです。0.10 molは、2.24 Lです。"]],"(1) 0.10 mol ・ (2) 2.24 L","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["MnO₂ 8.7 g",C.bl],["0.10 mol",C.tl],["Cl₂ 0.10 mol",C.or]],ts[0],18);
   o+=FL(160,[["Cl₂ 0.10 mol",C.or],["× 22.4 L/mol",C.gy],["2.24 L",C.rd]],ts[1],18);return o;}),
  SC("(3) 必要な塩酸",[["HCl = 0.10 × 4 = 0.40 mol","係数は4なので、塩化水素は、酸化マンガンの4倍、0.40 molです。"],["0.40 mol ÷ 12 mol/L = 0.033 L ≒ 33 mL","12 mol/Lの濃塩酸は、1 Lに12 molです。0.40 molなら、約33 mLです。"]],"(3) 0.40 mol ・ 33 mL","(3)の答えです。",function(ts){var o='';
   o+=BARS(130,150,80,214,[0.10,0.40],["MnO₂ 0.10 mol","HCl 0.40 mol"],260,ts[0],[C.bl,C.rd],function(x){return x.toFixed(2)+" mol";},15);
   o+=BX(470,100,260,50,"濃塩酸 12 mol/L",C.pu,ts[1],17)+AR(600,156,600,184,ts[1]+.4)+NB(600,226,"0.40 ÷ 12 ≒ 33 mL",ts[1]+.6,C.rd,18);return o;}),
  SC("(4) 生じるヨウ素",[["Cl₂ + 2KI → 2KCl + I₂ ・ Cl₂ 0.10 mol → I₂ 0.10 mol","塩素は、ヨウ化物イオンを酸化して、ヨウ素にします。係数比は1対1です。"],["I₂ = 254 g/mol × 0.10 mol = 25.4 g","ヨウ素の分子量は254です。0.10 molは、25.4 gです。"]],"(4) 25.4 g","(4)の答えは、25.4 gです。",function(ts){var o='';
   o+=FL(90,[["Cl₂ 0.10 mol",C.or],["＋ 2KI",C.gy],["I₂ 0.10 mol",C.pu]],ts[0],18);
   o+=FL(160,[["I₂ 0.10 mol",C.pu],["× 254 g/mol",C.gy],["25.4 g",C.rd]],ts[1],18);return o;})
 ]}}
];
CHAL["muki:3"]=[
{t:"挑戦1 接触法で硫酸をつくる",
 q:"硫黄 S 16 g から、接触法で硫酸をつくる。S + O<sub>2</sub> → SO<sub>2</sub>、2SO<sub>2</sub> + O<sub>2</sub> → 2SO<sub>3</sub>、SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>。原子量は S = 32、O = 16、H = 1。標準状態の気体 1 mol の体積は 22.4 L とする。",
 sub:["燃焼で生じる SO<sub>2</sub> は、標準状態で何 L か。","SO<sub>2</sub> を SO<sub>3</sub> にするのに必要な O<sub>2</sub> は、標準状態で何 L か。","すべて硫酸になったとすると、質量パーセント濃度 98 % の濃硫酸は何 g できるか。","実際の収率が 80 % のとき、98 % の濃硫酸は何 g できるか。"],
 hints:["S の物質量は 16 ÷ 32。S 1 mol から SO<sub>2</sub> 1 mol。","2SO<sub>2</sub> + O<sub>2</sub> → 2SO<sub>3</sub> の係数比に注意。","S 1 mol から H<sub>2</sub>SO<sub>4</sub> 1 mol。H<sub>2</sub>SO<sub>4</sub> = 98 g/mol。","収率 80 % は、理論量の 0.80 倍。"],
 ans:"(1) 11.2 L　(2) 5.6 L　(3) 50 g　(4) 40 g",
 sol:["<b>(1)</b> S は 0.50 mol。SO<sub>2</sub> も 0.50 mol。22.4 × 0.50 = <b>11.2 L</b>","<b>(2)</b> 係数比 SO<sub>2</sub> : O<sub>2</sub> = 2 : 1 より、O<sub>2</sub> は 0.25 mol。22.4 × 0.25 = <b>5.6 L</b>","<b>(3)</b> 硫黄の原子が保存されるので、H<sub>2</sub>SO<sub>4</sub> は 0.50 mol = 49 g。98 % 溶液なら 49 ÷ 0.98 = <b>50 g</b>","<b>(4)</b> 50 × 0.80 = <b>40 g</b>"],
 vid:{sc:[
  SC("(1)(2) SO₂ と O₂ の体積",[["S 16 g ÷ 32 = 0.50 mol → SO₂ 0.50 mol → 22.4 × 0.50 = 11.2 L","硫黄は0.50 molです。係数比は1対1なので、二酸化硫黄も0.50 molで、標準状態で11.2 Lです。"],["2SO₂ + O₂ → 2SO₃ ・ O₂ = 0.50 ÷ 2 = 0.25 mol → 5.6 L","酸素は、二酸化硫黄の半分の0.25 molです。標準状態で5.6 Lです。"]],"(1) 11.2 L ・ (2) 5.6 L","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["S 0.50 mol",C.yl],["SO₂ 0.50 mol",C.or],["11.2 L",C.rd]],ts[0],18);
   o+=FL(160,[["SO₂ 0.50 mol",C.or],["÷ 2 = O₂ 0.25 mol",C.bl],["5.6 L",C.rd]],ts[1],18);return o;}),
  SC("(3) 理論量の濃硫酸",[["S 0.50 mol → H₂SO₄ 0.50 mol = 98 × 0.50 = 49 g","硫黄の原子は、途中で増えも減りもしません。0.50 molの硫黄から、0.50 molの硫酸、49 gができます。"],["98 % の濃硫酸 = 49 ÷ 0.98 = 50 g","濃硫酸は、水を2 %含みます。49 gの硫酸を含む98 %の溶液は、50 gです。"]],"(3) 50 g","(3)の答えは、50 gです。",function(ts){var o='';
   o+=FL(90,[["S 0.50 mol",C.yl],["H₂SO₄ 0.50 mol",C.or],["純硫酸 49 g",C.pu]],ts[0],18);
   o+=FL(160,[["純硫酸 49 g",C.pu],["÷ 0.98",C.gy],["98 % 溶液 50 g",C.rd]],ts[1],18);return o;}),
  SC("(4) 収率 80 %",[["50 g × 0.80 = 40 g","収率が80 %なら、理論量の0.80倍しかできません。50 gの0.80倍は、40 gです。"]],"(4) 40 g","(4)の答えは、40 gです。",function(ts){var o='';
   o+=BARS(180,200,100,214,[50,40],["理論量 (100 %)","実際 (収率 80 %)"],2.1,ts[0],[C.bl,C.rd],function(x){return x+" g";},16);
   o+=NB(620,130,"40 g",ts[0]+.8,C.rd,24);return o;})
 ]}}
];
CHAL["muki:4"]=[
{t:"挑戦1 オストワルト法で硝酸をつくる",
 q:"アンモニア NH<sub>3</sub> 3.4 g から、オストワルト法で硝酸をつくる。全体の反応は NH<sub>3</sub> + 2O<sub>2</sub> → HNO<sub>3</sub> + H<sub>2</sub>O である。原子量は H = 1、N = 14、O = 16。標準状態の気体 1 mol の体積は 22.4 L とする。",
 sub:["NH<sub>3</sub> は何 mol か。","できる HNO<sub>3</sub> は何 g か。","質量パーセント濃度 63 % の硝酸は何 g できるか。","必要な O<sub>2</sub> は、標準状態で何 L か。"],
 hints:["NH<sub>3</sub> = 17 g/mol。","係数比 NH<sub>3</sub> : HNO<sub>3</sub> = 1 : 1。HNO<sub>3</sub> = 63 g/mol。","純硝酸の質量 ÷ 0.63。","係数比 NH<sub>3</sub> : O<sub>2</sub> = 1 : 2。"],
 ans:"(1) 0.20 mol　(2) 12.6 g　(3) 20 g　(4) 8.96 L",
 sol:["<b>(1)</b> "+FR("3.4","17")+" = <b>0.20 mol</b>","<b>(2)</b> HNO<sub>3</sub> も 0.20 mol。63 × 0.20 = <b>12.6 g</b>","<b>(3)</b> 12.6 ÷ 0.63 = <b>20 g</b>","<b>(4)</b> O<sub>2</sub> は 0.20 × 2 = 0.40 mol。22.4 × 0.40 = <b>8.96 L</b>"],
 vid:{sc:[
  SC("オストワルト法の流れ",[["NH₃ → NO → NO₂ → HNO₃ ・ 全体: NH₃ + 2O₂ → HNO₃ + H₂O","アンモニアを酸化して一酸化窒素、さらに二酸化窒素にして、水と反応させ、硝酸にします。全体では、アンモニア1に酸素2です。"]],null,null,function(ts){var o='';
   o+=FL(100,[["NH₃",C.tl],["NO",C.or],["NO₂",C.rd],["HNO₃",C.pu]],ts[0],20,1);
   o+=TX(400,190,"全体  NH₃ ＋ 2O₂ → HNO₃ ＋ H₂O",ts[0]+3.5,20,C.bl);return o;}),
  SC("(1)(2)(3) 硝酸の量",[["NH₃ 3.4 g ÷ 17 = 0.20 mol → HNO₃ 0.20 mol = 63 × 0.20 = 12.6 g","アンモニアは0.20 molです。係数比は1対1なので、硝酸も0.20 molで、12.6 gです。"],["63 % の硝酸 = 12.6 ÷ 0.63 = 20 g","63 %の硝酸の質量は、純硝酸の質量を0.63で割って、20 gです。"]],"(1) 0.20 mol ・ (2) 12.6 g ・ (3) 20 g","(1)から(3)の答えです。",function(ts){var o='';
   o+=FL(90,[["NH₃ 0.20 mol",C.tl],["HNO₃ 0.20 mol",C.pu],["12.6 g",C.or]],ts[0],18);
   o+=FL(160,[["純硝酸 12.6 g",C.or],["÷ 0.63",C.gy],["63 % 硝酸 20 g",C.rd]],ts[1],18);return o;}),
  SC("(4) 必要な酸素",[["O₂ = 0.20 × 2 = 0.40 mol → 22.4 × 0.40 = 8.96 L","酸素は、アンモニアの2倍、0.40 molです。標準状態で、8.96 Lです。"]],"(4) 8.96 L","(4)の答えは、8.96 Lです。",function(ts){var o='';
   o+=BARS(180,200,100,214,[0.20,0.40],["NH₃ 0.20 mol","O₂ 0.40 mol"],260,ts[0],[C.tl,C.bl],function(x){return x.toFixed(2)+" mol";},16);
   o+=NB(620,130,"8.96 L",ts[0]+.8,C.rd,24);return o;})
 ]}}
];
CHAL["muki:5"]=[
{t:"挑戦1 石灰水に二酸化炭素を通す",
 q:"水酸化カルシウム Ca(OH)<sub>2</sub> 0.10 mol を含む石灰水に、二酸化炭素 CO<sub>2</sub> を通じる。Ca(OH)<sub>2</sub> + CO<sub>2</sub> → CaCO<sub>3</sub> + H<sub>2</sub>O、CaCO<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O → Ca(HCO<sub>3</sub>)<sub>2</sub>。CaCO<sub>3</sub> = 100。",
 sub:["CO<sub>2</sub> を 0.050 mol 通じたとき、沈殿は何 g か。","沈殿の質量が最大になるのは、CO<sub>2</sub> を何 mol 通じたときか。また、そのときの沈殿は何 g か。","CO<sub>2</sub> を 0.15 mol 通じたとき、沈殿は何 g か。","沈殿がすべて溶けるのは、CO<sub>2</sub> を何 mol 通じたときか。"],
 hints:["最初は、CO<sub>2</sub> 1 mol につき CaCO<sub>3</sub> 1 mol ができる。","Ca(OH)<sub>2</sub> がすべて CaCO<sub>3</sub> になったときが最大。","最大の後は、CO<sub>2</sub> 1 mol につき CaCO<sub>3</sub> 1 mol が溶ける。","CaCO<sub>3</sub> 0.10 mol を溶かすのに、CO<sub>2</sub> がさらに 0.10 mol 必要。"],
 ans:"(1) 5.0 g　(2) 0.10 mol、10 g　(3) 5.0 g　(4) 0.20 mol",
 sol:["<b>(1)</b> CaCO<sub>3</sub> は 0.050 mol。100 × 0.050 = <b>5.0 g</b>","<b>(2)</b> Ca(OH)<sub>2</sub> 0.10 mol がすべて変わる <b>0.10 mol</b> のとき最大。100 × 0.10 = <b>10 g</b>","<b>(3)</b> 0.10 mol を超えた 0.050 mol 分で、CaCO<sub>3</sub> 0.050 mol が溶ける。0.10 − 0.050 = 0.050 mol = <b>5.0 g</b>","<b>(4)</b> 0.10 mol(沈殿生成)+ 0.10 mol(溶解)= <b>0.20 mol</b>"],
 vid:{sc:[
  SC("(1)(2) 沈殿が増える",[["Ca(OH)₂ + CO₂ → CaCO₃ ↓ + H₂O ・ CO₂ 0.050 mol → CaCO₃ 0.050 mol = 5.0 g","最初は、二酸化炭素1 molにつき、炭酸カルシウム1 molが沈殿します。0.050 molでは5.0 gです。"],["CO₂ 0.10 mol のとき最大: 100 × 0.10 = 10 g","水酸化カルシウム0.10 molが、すべて沈殿になる0.10 molのとき、沈殿は最大の10 gです。"]],"(1) 5.0 g ・ (2) 0.10 mol、10 g","(1)と(2)の答えです。",function(ts){var o='',X=function(m){return 140+m*2500;},Y=function(g){return 215-g*12;};
   o+=LN(140,215,660,215,ts[0]-.2,"var(--ink)",2)+LN(140,215,140,80,ts[0]-.2,"var(--ink)",2);
   [0,.05,.10,.15,.20].forEach(function(m){o+=TX(X(m),236,m.toFixed(2),ts[0]-.1,13,C.gy);});
   o+=TX(690,219,"mol",ts[0],13,C.gy)+TX(140,72,"CaCO₃ (g)",ts[0],13,C.gy);
   o+=LN(X(0),Y(0),X(.10),Y(10),ts[0]+.2,C.rd,4)+CI(X(.05),Y(5),6,C.or,ts[0]+.6)+TX(X(.05)-30,Y(5)-6,"5.0 g",ts[0]+.6,14,C.or);
   o+=CI(X(.10),Y(10),7,C.rd,ts[1])+TX(X(.10),Y(10)-14,"最大 10 g",ts[1],15,C.rd);return o;}),
  SC("(3)(4) 沈殿が溶ける",[["CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ ・ 0.15 mol のとき 0.10 − 0.050 = 0.050 mol = 5.0 g","最大のあとは、二酸化炭素1 molにつき、炭酸カルシウム1 molが溶けます。0.15 molでは、5.0 gが残ります。"],["全部溶ける: 0.10 + 0.10 = 0.20 mol","沈殿0.10 molを溶かすのに、さらに0.10 mol必要なので、合計0.20 molで、すべて溶けます。"]],"(3) 5.0 g ・ (4) 0.20 mol","(3)と(4)の答えです。",function(ts){var o='',X=function(m){return 140+m*2500;},Y=function(g){return 215-g*12;};
   o+=LN(140,215,660,215,0,"var(--ink)",2)+LN(140,215,140,80,0,"var(--ink)",2);
   [0,.05,.10,.15,.20].forEach(function(m){o+=TX(X(m),236,m.toFixed(2),0,13,C.gy);});
   o+=TX(690,219,"mol",0,13,C.gy)+TX(140,72,"CaCO₃ (g)",0,13,C.gy)+LN(X(0),Y(0),X(.10),Y(10),0,C.rd,4);
   o+=LN(X(.10),Y(10),X(.20),Y(0),ts[0]+.2,C.bl,4)+CI(X(.15),Y(5),6,C.or,ts[0]+.6)+TX(X(.15)+34,Y(5)-6,"5.0 g",ts[0]+.6,14,C.or);
   o+=CI(X(.20),Y(0),7,C.bl,ts[1])+TX(X(.20)-20,Y(0)-34,"0.20 mol で消える",ts[1],15,C.bl);return o;})
 ]}}
];
CHAL["muki:6"]=[
{t:"挑戦1 アンモニアの発生と捕集",
 q:"塩化アンモニウム NH<sub>4</sub>Cl 5.35 g と水酸化カルシウム Ca(OH)<sub>2</sub> の混合物を加熱して、アンモニア NH<sub>3</sub> を発生させる。2NH<sub>4</sub>Cl + Ca(OH)<sub>2</sub> → CaCl<sub>2</sub> + 2NH<sub>3</sub> + 2H<sub>2</sub>O。原子量は H = 1、N = 14、Cl = 35.5。Ca(OH)<sub>2</sub> は十分あるとする。標準状態の気体 1 mol の体積は 22.4 L、空気の平均分子量は 29 とする。",
 sub:["発生する NH<sub>3</sub> は、標準状態で何 L か。","乾燥剤として使えるのは、濃硫酸、塩化カルシウム、ソーダ石灰のうちどれか。","捕集法は、上方置換、下方置換、水上置換のどれか。","NH<sub>3</sub> の密度は、同じ条件の空気の何倍か。"],
 hints:["NH<sub>4</sub>Cl = 53.5 g/mol。係数比 NH<sub>4</sub>Cl : NH<sub>3</sub> = 1 : 1。","NH<sub>3</sub> は塩基性の気体。酸や、NH<sub>3</sub> と反応する物質は使えない。","NH<sub>3</sub> は水によく溶け、空気より軽い。","同じ条件の気体の密度は、分子量に比例する。"],
 ans:"(1) 2.24 L　(2) ソーダ石灰　(3) 上方置換　(4) 0.59 倍",
 sol:["<b>(1)</b> NH<sub>4</sub>Cl = "+FR("5.35","53.5")+" = 0.100 mol。NH<sub>3</sub> も 0.100 mol。22.4 × 0.100 = <b>2.24 L</b>","<b>(2)</b> 濃硫酸は NH<sub>3</sub> と中和し、塩化カルシウムは NH<sub>3</sub> と結合する。塩基性のソーダ石灰なら使える。<b>ソーダ石灰</b>","<b>(3)</b> 水に溶けやすく(水上置換は不可)、空気(29)より軽い(17)ので、<b>上方置換</b>","<b>(4)</b> "+FR("17","29")+" ≒ <b>0.59 倍</b>"],
 vid:{sc:[
  SC("(1) 発生するアンモニア",[["NH₄Cl 5.35 g ÷ 53.5 = 0.100 mol ・ 係数比 1 : 1 → NH₃ 0.100 mol → 2.24 L","塩化アンモニウムは0.100 molです。係数比は1対1なので、アンモニアも0.100 molで、標準状態で2.24 Lです。"]],"(1) 2.24 L","(1)の答えは、2.24 Lです。",function(ts){var o='';
   o+=FL(110,[["NH₄Cl 0.100 mol",C.bl],["NH₃ 0.100 mol",C.tl],["2.24 L",C.rd]],ts[0],18);return o;}),
  SC("(2) 乾燥剤の選び方",[["NH₃ は塩基性の気体 → 酸性・中性の乾燥剤は不可 → ソーダ石灰","濃硫酸は、アンモニアと中和します。塩化カルシウムは、アンモニアと結合します。塩基性のソーダ石灰を使います。"]],"(2) ソーダ石灰","(2)の答えは、ソーダ石灰です。",function(ts){var o='';
   o+=BX(80,90,200,50,"濃硫酸  ×",C.rd,ts[0],19)+TX(180,166,"中和してしまう",ts[0]+.2,14,C.rd);
   o+=BX(300,90,200,50,"塩化カルシウム  ×",C.rd,ts[0]+.6,19)+TX(400,166,"CaCl₂·8NH₃ ができる",ts[0]+.8,14,C.rd);
   o+=BX(520,90,200,50,"ソーダ石灰  ○",C.tl,ts[0]+1.2,19)+TX(620,166,"塩基性で使える",ts[0]+1.4,14,C.tl);return o;}),
  SC("(3)(4) 捕集と密度",[["水に溶けやすく、空気より軽い → 上方置換 ・ 17 ÷ 29 ≒ 0.59 倍","アンモニアは、水に非常によく溶けるので、水上置換はできません。分子量17は空気の29より小さいので、上方置換です。密度は、約0.59倍です。"]],"(3) 上方置換 ・ (4) 0.59 倍","(3)と(4)の答えです。",function(ts){var o='';
   o+=BARS(180,200,100,214,[29,17],["空気 (29)","NH₃ (17)"],5,ts[0],[C.bl,C.tl],function(x){return x;},16);
   o+=NB(620,120,"上方置換",ts[0]+.6,C.rd,22)+NB(620,170,"0.59 倍",ts[0]+1,C.or,22);return o;})
 ]}}
];
CHAL["muki:7"]=[
{t:"挑戦1 炭酸水素ナトリウムの熱分解",
 q:"炭酸水素ナトリウム NaHCO<sub>3</sub> と炭酸ナトリウム Na<sub>2</sub>CO<sub>3</sub> の混合物 20.0 g を十分に加熱したところ、質量が 6.2 g 減った。2NaHCO<sub>3</sub> → Na<sub>2</sub>CO<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O。式量は NaHCO<sub>3</sub> = 84、Na<sub>2</sub>CO<sub>3</sub> = 106、CO<sub>2</sub> = 44、H<sub>2</sub>O = 18 とする。",
 sub:["発生した CO<sub>2</sub> は何 mol か。","混合物中の NaHCO<sub>3</sub> は何 g か。","混合物中の Na<sub>2</sub>CO<sub>3</sub> は何 g か。","加熱後に残った固体は何 g か。"],
 hints:["減った質量は、CO<sub>2</sub> と H<sub>2</sub>O の質量の合計。CO<sub>2</sub> 1 mol につき、44 + 18 = 62 g 減る。","係数比より、NaHCO<sub>3</sub> は CO<sub>2</sub> の 2 倍の物質量。","混合物の質量から NaHCO<sub>3</sub> の質量を引く。","加熱後の質量 = もとの質量 − 減った質量。"],
 ans:"(1) 0.10 mol　(2) 16.8 g　(3) 3.2 g　(4) 13.8 g",
 sol:["<b>(1)</b> CO<sub>2</sub> 1 mol につき 62 g 減る。"+FR("6.2","62")+" = <b>0.10 mol</b>","<b>(2)</b> NaHCO<sub>3</sub> は 0.10 × 2 = 0.20 mol。84 × 0.20 = <b>16.8 g</b>","<b>(3)</b> 20.0 − 16.8 = <b>3.2 g</b>","<b>(4)</b> 20.0 − 6.2 = <b>13.8 g</b>(確認: Na<sub>2</sub>CO<sub>3</sub> は 106 × 0.10 + 3.2 = 13.8 g)"],
 vid:{sc:[
  SC("(1) 発生した二酸化炭素",[["2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O ・ CO₂ 1 mol につき減る質量 = 44 + 18 = 62 g","加熱で減るのは、二酸化炭素と水蒸気です。二酸化炭素1 molにつき、水も1 molで、62 g減ります。"],["6.2 g ÷ 62 g/mol = 0.10 mol","減った質量6.2 gを62で割って、二酸化炭素は0.10 molです。"]],"(1) 0.10 mol","(1)の答えは、0.10 molです。",function(ts){var o='';
   o+=FL(90,[["NaHCO₃ 2 mol",C.bl],["Na₂CO₃ 1 mol",C.tl],["＋ CO₂ 1 mol ＋ H₂O 1 mol",C.or]],ts[0],17);
   o+=FL(160,[["減少 6.2 g",C.rd],["÷ 62 g/mol",C.gy],["CO₂ 0.10 mol",C.or]],ts[1],18);return o;}),
  SC("(2)(3) もとの混合物の内訳",[["NaHCO₃ = 0.10 × 2 = 0.20 mol = 84 × 0.20 = 16.8 g","炭酸水素ナトリウムは、二酸化炭素の2倍の0.20 molです。16.8 gです。"],["Na₂CO₃ = 20.0 − 16.8 = 3.2 g","残りが、もとから入っていた炭酸ナトリウムで、3.2 gです。"]],"(2) 16.8 g ・ (3) 3.2 g","(2)と(3)の答えです。",function(ts){var o='';
   o+=G(ts[0],RC(100,100,504,56,C.bl,{op:.35,st:C.bl,sw:2}))+TX(352,134,"NaHCO₃ 16.8 g",ts[0],19)+G(ts[1],RC(604,100,96,56,C.yl,{op:.35,st:C.yl,sw:2}))+TX(652,134,"Na₂CO₃ 3.2 g",ts[1],14);
   o+=TX(400,86,"混合物 20.0 g",ts[0],16,C.gy);return o;}),
  SC("(4) 加熱後の固体",[["20.0 − 6.2 = 13.8 g","加熱後の質量は、もとの質量から減少分を引いて、13.8 gです。"],["確認: 新しくできた Na₂CO₃ = 106 × 0.10 = 10.6 g ・ 10.6 + 3.2 = 13.8 g","新しくできた炭酸ナトリウム10.6 gと、もとの3.2 gを足しても、13.8 gです。"]],"(4) 13.8 g","(4)の答えは、13.8 gです。",function(ts){var o='';
   o+=G(ts[0],RC(100,100,106*3.8,56,C.tl,{op:.35,st:C.tl,sw:2}))+TX(100+106*1.9,134,"新しい Na₂CO₃ 10.6 g",ts[1],16)+G(ts[0],RC(100+106*3.8,100,3.2*30,56,C.yl,{op:.35,st:C.yl,sw:2}))+TX(100+106*3.8+48,134,"3.2 g",ts[1],15);
   o+=TX(400,86,"加熱後の固体 13.8 g",ts[0],16,C.gy);return o;})
 ]}}
];
CHAL["muki:8"]=[
{t:"挑戦1 石灰石の熱分解と消石灰",
 q:"炭酸カルシウム CaCO<sub>3</sub> を 80 % 含む石灰石 25 g を強熱すると、CaCO<sub>3</sub> → CaO + CO<sub>2</sub> の反応が完全に進んだ。式量は CaCO<sub>3</sub> = 100、CaO = 56、Ca(OH)<sub>2</sub> = 74、CO<sub>2</sub> = 44 とする。標準状態の気体 1 mol の体積は 22.4 L とする。",
 sub:["石灰石に含まれる CaCO<sub>3</sub> は何 mol か。","発生した CO<sub>2</sub> は、標準状態で何 L か。","生じた CaO に水を加えて、すべて Ca(OH)<sub>2</sub> にした。Ca(OH)<sub>2</sub> は何 g か。","別に、純粋な CaCO<sub>3</sub> 10.0 g を加熱したところ、固体の質量が 7.8 g になった。CaCO<sub>3</sub> の何 % が分解したか。"],
 hints:["CaCO<sub>3</sub> の質量 = 25 × 0.80 = 20 g。","係数比 CaCO<sub>3</sub> : CO<sub>2</sub> = 1 : 1。","CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub>。CaO の物質量 = CaCO<sub>3</sub> の物質量。","質量の減少は、発生した CO<sub>2</sub> の質量に等しい。"],
 ans:"(1) 0.20 mol　(2) 4.48 L　(3) 14.8 g　(4) 50 %",
 sol:["<b>(1)</b> 25 × 0.80 = 20 g。"+FR("20","100")+" = <b>0.20 mol</b>","<b>(2)</b> CO<sub>2</sub> も 0.20 mol。22.4 × 0.20 = <b>4.48 L</b>","<b>(3)</b> CaO は 0.20 mol。Ca(OH)<sub>2</sub> も 0.20 mol。74 × 0.20 = <b>14.8 g</b>","<b>(4)</b> 減少は 10.0 − 7.8 = 2.2 g = CO<sub>2</sub> "+FR("2.2","44")+" = 0.050 mol。分解した CaCO<sub>3</sub> も 0.050 mol。もとは 0.10 mol なので、"+FR("0.050","0.10")+" × 100 = <b>50 %</b>"],
 vid:{sc:[
  SC("(1)(2) 炭酸カルシウムと二酸化炭素",[["25 g × 0.80 = 20 g ・ 20 ÷ 100 = 0.20 mol","石灰石の80 %が炭酸カルシウムなので、20 gです。式量100で割って、0.20 molです。"],["CO₂ = 0.20 mol → 22.4 × 0.20 = 4.48 L","係数比は1対1なので、二酸化炭素も0.20 molで、標準状態で4.48 Lです。"]],"(1) 0.20 mol ・ (2) 4.48 L","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["石灰石 25 g",C.gy],["CaCO₃ 20 g",C.bl],["0.20 mol",C.tl]],ts[0],18);
   o+=FL(160,[["CaCO₃ 0.20 mol",C.bl],["CO₂ 0.20 mol",C.or],["4.48 L",C.rd]],ts[1],18);return o;}),
  SC("(3) 消石灰になる",[["CaCO₃ → CaO + CO₂ ・ CaO + H₂O → Ca(OH)₂ ・ 係数はすべて 1","炭酸カルシウム、酸化カルシウム、水酸化カルシウムの物質量は、すべて等しく0.20 molです。"],["Ca(OH)₂ = 74 × 0.20 = 14.8 g","水酸化カルシウムの式量は74です。0.20 molは、14.8 gです。"]],"(3) 14.8 g","(3)の答えは、14.8 gです。",function(ts){var o='';
   o+=FL(90,[["CaCO₃ 0.20 mol",C.bl],["CaO 0.20 mol",C.or],["Ca(OH)₂ 0.20 mol",C.tl]],ts[0],17,.9);
   o+=FL(160,[["Ca(OH)₂ 0.20 mol",C.tl],["× 74 g/mol",C.gy],["14.8 g",C.rd]],ts[1],18);return o;}),
  SC("(4) 分解率",[["減少 10.0 − 7.8 = 2.2 g = CO₂ ・ 2.2 ÷ 44 = 0.050 mol","固体の減少分は、発生した二酸化炭素の質量です。2.2 gは0.050 molです。"],["分解した CaCO₃ = 0.050 mol ・ もとの 10.0 g = 0.10 mol → 0.050 ÷ 0.10 = 50 %","分解した炭酸カルシウムも0.050 molです。もとの0.10 molの半分なので、50 %です。"]],"(4) 50 %","(4)の答えは、50 %です。",function(ts){var o='';
   o+=BARS(170,170,90,214,[10.0,7.8,2.2],["加熱前","加熱後","減少 (CO₂)"],11,ts[0],[C.bl,C.tl,C.rd],function(x){return x.toFixed(1)+" g";},16);
   o+=NB(690,130,"分解率 50 %",ts[1],C.rd,20);return o;})
 ]}}
];
CHAL["muki:9"]=[
{t:"挑戦1 アルミニウムの溶融塩電解",
 q:"酸化アルミニウムを氷晶石とともに融解し、炭素電極を用いて、1.0 × 10<sup>4</sup> A の電流を 9.65 × 10<sup>3</sup> 秒間流して電気分解した。ファラデー定数は 9.65 × 10<sup>4</sup> C/mol、原子量は Al = 27 とする。陰極では Al<sup>3+</sup> + 3e<sup>−</sup> → Al、陽極では C + 2O<sup>2−</sup> → CO<sub>2</sub> + 4e<sup>−</sup> の反応だけが起こるものとする。標準状態の気体 1 mol の体積は 22.4 L とする。",
 sub:["流れた電気量は何 C か。","流れた電子は何 mol か。","陰極で得られる Al は何 kg か。","陽極で発生する CO<sub>2</sub> は、標準状態で何 L か。"],
 hints:["電気量 (C) = 電流 (A) × 時間 (s)。","電子の物質量 = 電気量 ÷ ファラデー定数。","Al<sup>3+</sup> 1 mol は、電子 3 mol で Al 1 mol になる。","CO<sub>2</sub> 1 mol につき、電子 4 mol が流れる。"],
 ans:"(1) 9.65 × 10<sup>7</sup> C　(2) 1.0 × 10<sup>3</sup> mol　(3) 9.0 kg　(4) 5.6 × 10<sup>3</sup> L",
 sol:["<b>(1)</b> 1.0 × 10<sup>4</sup> × 9.65 × 10<sup>3</sup> = <b>9.65 × 10<sup>7</sup> C</b>","<b>(2)</b> "+FR("9.65 × 10<sup>7</sup>","9.65 × 10<sup>4</sup>")+" = <b>1.0 × 10<sup>3</sup> mol</b>","<b>(3)</b> Al は "+FR("1.0 × 10<sup>3</sup>","3")+" mol。27 × "+FR("1.0 × 10<sup>3</sup>","3")+" = 9.0 × 10<sup>3</sup> g = <b>9.0 kg</b>","<b>(4)</b> CO<sub>2</sub> は "+FR("1.0 × 10<sup>3</sup>","4")+" = 250 mol。22.4 × 250 = <b>5.6 × 10<sup>3</sup> L</b>"],
 vid:{sc:[
  SC("(1)(2) 電気量と電子",[["電気量 = 1.0×10⁴ A × 9.65×10³ s = 9.65×10⁷ C","電気量は、電流と時間の積で、9.65 × 10の7乗クーロンです。"],["電子 = 9.65×10⁷ ÷ 9.65×10⁴ = 1.0×10³ mol","ファラデー定数で割って、流れた電子は、1000 molです。"]],"(1) 9.65×10⁷ C ・ (2) 1.0×10³ mol","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["1.0×10⁴ A",C.bl],["× 9.65×10³ s",C.gy],["9.65×10⁷ C",C.or]],ts[0],18);
   o+=FL(160,[["9.65×10⁷ C",C.or],["÷ 9.65×10⁴ C/mol",C.gy],["e⁻ 1.0×10³ mol",C.rd]],ts[1],18);return o;}),
  SC("(3) 陰極のアルミニウム",[["Al³⁺ + 3e⁻ → Al ・ Al = 1.0×10³ ÷ 3 mol","アルミニウムイオン1 molが、電子3 molを受け取って、アルミニウム1 molになります。"],["27 g/mol × 1.0×10³ ÷ 3 mol = 9.0×10³ g = 9.0 kg","質量は、9000 gつまり9.0 kgです。"]],"(3) 9.0 kg","(3)の答えは、9.0 kgです。",function(ts){var o='';
   o+=FL(90,[["e⁻ 1000 mol",C.rd],["÷ 3",C.gy],["Al 1000/3 mol",C.ag]],ts[0],18);
   o+=FL(160,[["Al 1000/3 mol",C.ag],["× 27 g/mol",C.gy],["9.0 kg",C.rd]],ts[1],18);return o;}),
  SC("(4) 陽極の二酸化炭素",[["C + 2O²⁻ → CO₂ + 4e⁻ ・ CO₂ = 1.0×10³ ÷ 4 = 250 mol","二酸化炭素1 molにつき、電子4 molが流れます。1000 molの電子では、250 molです。"],["22.4 × 250 = 5.6×10³ L","標準状態で、5600 Lです。"]],"(4) 5.6×10³ L","(4)の答えは、5600 Lです。",function(ts){var o='';
   o+=FL(90,[["e⁻ 1000 mol",C.rd],["÷ 4",C.gy],["CO₂ 250 mol",C.or]],ts[0],18);
   o+=FL(160,[["CO₂ 250 mol",C.or],["× 22.4 L/mol",C.gy],["5.6×10³ L",C.rd]],ts[1],18);return o;})
 ]}}
];
CHAL["muki:10"]=[
{t:"挑戦1 過マンガン酸カリウムによる鉄(II)の滴定",
 q:"硫酸酸性にした鉄(II)イオン Fe<sup>2+</sup> の水溶液 20.0 mL に、0.020 mol/L の過マンガン酸カリウム KMnO<sub>4</sub> 水溶液を滴下したところ、16.0 mL 加えたところで終点になった。MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O。FeSO<sub>4</sub>·7H<sub>2</sub>O の式量は 278 とする。",
 sub:["終点では、溶液の色はどのように変わるか。","反応した Fe<sup>2+</sup> は何 mol か。","Fe<sup>2+</sup> 水溶液のモル濃度は何 mol/L か。","この濃度の Fe<sup>2+</sup> 水溶液 100 mL をつくるには、FeSO<sub>4</sub>·7H<sub>2</sub>O が何 g 必要か。"],
 hints:["MnO<sub>4</sub><sup>−</sup> の赤紫色は、Mn<sup>2+</sup> になると、ほぼ無色になる。","KMnO<sub>4</sub> の物質量 = 濃度 × 体積(L)。係数比は MnO<sub>4</sub><sup>−</sup> : Fe<sup>2+</sup> = 1 : 5。","モル濃度 = 物質量 ÷ 体積(L)。","物質量 × 式量 = 質量。"],
 ans:"(1) 無色(淡緑色)から薄い赤紫色になる　(2) 1.6 × 10<sup>−3</sup> mol　(3) 0.080 mol/L　(4) 2.2 g",
 sol:["<b>(1)</b> 終点までは、滴下した MnO<sub>4</sub><sup>−</sup> が Mn<sup>2+</sup> になるので、赤紫色が消える。終点を過ぎると、MnO<sub>4</sub><sup>−</sup> が残り、<b>薄い赤紫色</b>が消えなくなる。","<b>(2)</b> KMnO<sub>4</sub> は 0.020 × "+FR("16.0","1000")+" = 3.2 × 10<sup>−4</sup> mol。Fe<sup>2+</sup> は 5 倍で <b>1.6 × 10<sup>−3</sup> mol</b>","<b>(3)</b> "+FR("1.6 × 10<sup>−3</sup> mol","0.0200 L")+" = <b>0.080 mol/L</b>","<b>(4)</b> 0.080 × 0.100 = 8.0 × 10<sup>−3</sup> mol。278 × 8.0 × 10<sup>−3</sup> = 2.22 ≒ <b>2.2 g</b>"],
 vid:{sc:[
  SC("(1) 終点の色の変化",[["滴下前 Fe²⁺: 淡緑色 ・ 終点まで: MnO₄⁻ → Mn²⁺ で色が消える ・ 終点: 薄い赤紫色が残る","終点までは、加えた赤紫色が消えます。終点では、反応する鉄(II)イオンがなくなり、薄い赤紫色が消えなくなります。"]],"(1) 薄い赤紫色が残る","(1)の答えです。",function(ts){var o='';
   o+=CI(160,120,42,"#BFD9A8",ts[0])+TX(160,190,"滴下前",ts[0],16)+TX(160,212,"Fe²⁺ 淡緑色",ts[0],14,C.gy);
   o+=AR(220,120,310,120,ts[0]+.6)+CI(400,120,42,"#E6E6E6",ts[0]+1)+TX(400,190,"終点まで",ts[0]+1,16)+TX(400,212,"色が消える",ts[0]+1,14,C.gy);
   o+=AR(460,120,550,120,ts[0]+1.6)+CI(640,120,42,"#D99BD0",ts[0]+2)+TX(640,190,"終点",ts[0]+2,16)+TX(640,212,"薄い赤紫色",ts[0]+2,14,C.pu);return o;}),
  SC("(2)(3) 鉄(II)イオンの量と濃度",[["KMnO₄ = 0.020 × 16.0/1000 = 3.2×10⁻⁴ mol ・ Fe²⁺ = 3.2×10⁻⁴ × 5 = 1.6×10⁻³ mol","過マンガン酸イオン1 molは、鉄(II)イオン5 molと反応します。鉄(II)イオンは、その5倍です。"],["1.6×10⁻³ mol ÷ 0.0200 L = 0.080 mol/L","試料は20.0 mLなので、0.0200 Lで割って、0.080 mol/Lです。"]],"(2) 1.6×10⁻³ mol ・ (3) 0.080 mol/L","(2)と(3)の答えです。",function(ts){var o='';
   o+=FL(90,[["MnO₄⁻ 3.2×10⁻⁴ mol",C.pu],["× 5",C.gy],["Fe²⁺ 1.6×10⁻³ mol",C.tl]],ts[0],17);
   o+=FL(160,[["Fe²⁺ 1.6×10⁻³ mol",C.tl],["÷ 0.0200 L",C.gy],["0.080 mol/L",C.rd]],ts[1],17);return o;}),
  SC("(4) 試薬の質量",[["0.080 mol/L × 0.100 L = 8.0×10⁻³ mol ・ 278 × 8.0×10⁻³ = 2.2 g","100 mLにはFe²⁺が8.0 × 10のマイナス3乗mol必要で、七水和物の式量278をかけると、約2.2 gです。"]],"(4) 2.2 g","(4)の答えは、2.2 gです。",function(ts){var o='';
   o+=FL(110,[["0.080 mol/L × 0.100 L",C.tl],["8.0×10⁻³ mol",C.or],["× 278 → 2.2 g",C.rd]],ts[0],17);return o;})
 ]}}
];
CHAL["muki:11"]=[
{t:"挑戦1 硫酸銅(II)五水和物の変化",
 q:"硫酸銅(II)五水和物 CuSO<sub>4</sub>·5H<sub>2</sub>O 25.0 g を考える。式量は CuSO<sub>4</sub>·5H<sub>2</sub>O = 250、CuSO<sub>4</sub> = 160、Cu(OH)<sub>2</sub> = 98、CuO = 80 とする。",
 sub:["これを加熱して水をすべて失わせると、無水塩は何 g か。","25.0 g を水 75.0 g に溶かした水溶液の質量パーセント濃度は何 % か。(CuSO<sub>4</sub> として)","この水溶液に NaOH 水溶液を十分に加えると、沈殿は何 g 生じるか。また、沈殿の色は何か。","(3) の沈殿を加熱すると、黒色の固体が得られた。化学式と質量を答えよ。"],
 hints:["CuSO<sub>4</sub>·5H<sub>2</sub>O 1 mol には、CuSO<sub>4</sub> 1 mol が含まれる。","溶液の質量 = 25.0 + 75.0 = 100 g。溶質は CuSO<sub>4</sub> だけ。","Cu<sup>2+</sup> + 2OH<sup>−</sup> → Cu(OH)<sub>2</sub>。Cu の物質量は変わらない。","Cu(OH)<sub>2</sub> → CuO + H<sub>2</sub>O。"],
 ans:"(1) 16.0 g　(2) 16 %　(3) 9.8 g、青白色　(4) CuO、8.0 g",
 sol:["<b>(1)</b> "+FR("25.0","250")+" = 0.100 mol。160 × 0.100 = <b>16.0 g</b>","<b>(2)</b> "+FR("16.0","100")+" × 100 = <b>16 %</b>","<b>(3)</b> Cu<sup>2+</sup> 0.100 mol から Cu(OH)<sub>2</sub> 0.100 mol。98 × 0.100 = <b>9.8 g</b>。色は<b>青白色</b>","<b>(4)</b> Cu(OH)<sub>2</sub> → CuO + H<sub>2</sub>O より、<b>CuO</b> 0.100 mol。80 × 0.100 = <b>8.0 g</b>"],
 vid:{sc:[
  SC("(1)(2) 無水塩と濃度",[["CuSO₄·5H₂O 25.0 g ÷ 250 = 0.100 mol ・ CuSO₄ = 160 × 0.100 = 16.0 g","五水和物は0.100 molで、無水塩も0.100 molです。16.0 gです。"],["溶液 25.0 + 75.0 = 100 g ・ 16.0 ÷ 100 × 100 = 16 %","溶液の質量は100 gで、溶質は16.0 gなので、16 %です。"]],"(1) 16.0 g ・ (2) 16 %","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["CuSO₄·5H₂O 0.100 mol",C.bl],["CuSO₄ 0.100 mol",C.tl],["16.0 g",C.or]],ts[0],17);
   o+=FL(160,[["溶質 16.0 g",C.or],["÷ 溶液 100 g",C.gy],["16 %",C.rd]],ts[1],18);return o;}),
  SC("(3) 水酸化銅(II)の沈殿",[["Cu²⁺ + 2OH⁻ → Cu(OH)₂ ↓ ・ 0.100 mol × 98 = 9.8 g","銅(II)イオン1 molから、水酸化銅(II)1 molができます。0.100 molで、9.8 gの青白色の沈殿です。"]],"(3) 9.8 g ・ 青白色","(3)の答えです。",function(ts){var o='';
   o+=FL(100,[["Cu²⁺ (青色の水溶液)",C.bl],["＋ 2OH⁻",C.gy],["Cu(OH)₂ ↓ 青白色",C.tl]],ts[0],17);
   o+=NB(400,200,"0.100 mol × 98 = 9.8 g",ts[0]+2,C.rd,20);return o;}),
  SC("(4) 加熱で黒色の酸化銅(II)",[["Cu(OH)₂ → CuO + H₂O ・ CuO 0.100 mol = 80 × 0.100 = 8.0 g","水酸化銅(II)を加熱すると、水を失って、黒色の酸化銅(II)になります。0.100 molで、8.0 gです。"]],"(4) CuO ・ 8.0 g","(4)の答えです。",function(ts){var o='';
   o+=FL(100,[["Cu(OH)₂ 青白色",C.tl],["加熱  − H₂O",C.or],["CuO 黒色",C.gy]],ts[0],17);
   o+=NB(400,200,"0.100 mol × 80 = 8.0 g",ts[0]+2,C.rd,20);return o;})
 ]}}
];
function CXL(cx,cy,pos,dash,lab,cen,col,t){var o='',i;for(i=0;i<pos.length;i++){var px=cx+pos[i][0],py=cy+pos[i][1];o+=LN(cx,cy,px,py,t+i*.2,"var(--ink)",3,dash&&dash[i]?"5 4":null);}
 o+=CI(cx,cy,24,col,t,{lab:cen,fs:13});for(i=0;i<pos.length;i++)o+=CI(cx+pos[i][0],cy+pos[i][1],17,"#6C7A89",t+.3+i*.2,{lab:lab,fs:10});return o;}
CHAL["muki:12"]=[
{t:"挑戦1 錯イオンの形と配位数",
 q:"次の錯イオンについて答えよ。[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>、[Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>、[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>、[Fe(CN)<sub>6</sub>]<sup>3−</sup>。",
 sub:["[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> の配位数と、形を答えよ。","[Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> の配位数と、形を答えよ。","[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> の色と、形を答えよ。","[Fe(CN)<sub>6</sub>]<sup>3−</sup> の中心イオンの電荷と、配位数と、形を答えよ。"],
 hints:["配位数は、中心の金属イオンに結合している配位子の数。","Zn<sup>2+</sup> は、正四面体形の錯イオンをつくる。","Cu<sup>2+</sup> は、アンモニア水を過剰に加えると、深青色の溶液になる。","錯イオンの電荷 = 中心イオンの電荷 + 配位子の電荷の合計。CN<sup>−</sup> は 1 価の陰イオン。"],
 ans:"(1) 2、直線形　(2) 4、正四面体形　(3) 深青色、正方形　(4) Fe<sup>3+</sup>、6、正八面体形",
 sol:["<b>(1)</b> NH<sub>3</sub> が 2 個結合して、配位数は <b>2</b>。<b>直線形</b>","<b>(2)</b> NH<sub>3</sub> が 4 個で、配位数は <b>4</b>。<b>正四面体形</b>(無色)","<b>(3)</b> <b>深青色</b>。形は<b>正方形</b>","<b>(4)</b> 中心イオンの電荷を <i>x</i> とすると、<i>x</i> + (−1) × 6 = −3 より <i>x</i> = +3。<b>Fe<sup>3+</sup></b>、配位数は <b>6</b>、形は<b>正八面体形</b>"],
 vid:{sc:[
  SC("(1)(2) 直線形と正四面体形",[["[Ag(NH₃)₂]⁺: 配位数 2 ・ 直線形","銀イオンに、アンモニアが2個結合し、直線形です。"],["[Zn(NH₃)₄]²⁺: 配位数 4 ・ 正四面体形","亜鉛イオンに、アンモニアが4個結合し、正四面体形です。無色です。"]],"(1) 2、直線形 ・ (2) 4、正四面体形","(1)と(2)の答えです。",function(ts){var o='';
   o+=TX(210,56,"[Ag(NH₃)₂]⁺",ts[0],17,C.gy)+CXL(210,150,[[-75,0],[75,0]],null,"NH₃","Ag⁺",C.ag,ts[0]);
   o+=TX(590,56,"[Zn(NH₃)₄]²⁺",ts[1],17,C.gy)+CXL(590,158,[[-8,-66],[-62,36],[40,52],[64,-30]],[0,0,0,1],"NH₃","Zn²⁺",C.gy,ts[1]);return o;}),
  SC("(3) 深青色の正方形",[["[Cu(NH₃)₄]²⁺: 深青色 ・ 正方形","銅(II)イオンに、アンモニアが4個、同じ平面で正方形につき、深青色の溶液になります。"]],"(3) 深青色、正方形","(3)の答えです。",function(ts){var o='';
   o+=TX(400,56,"[Cu(NH₃)₄]²⁺",ts[0],17,C.gy)+CXL(400,150,[[-78,0],[78,0],[0,-62],[0,62]],null,"NH₃","Cu²⁺",C.bl,ts[0]);
   o+=NB(640,145,"深青色",ts[0]+1.5,C.bl,22);return o;}),
  SC("(4) 正八面体形",[["[Fe(CN)₆]³⁻: Fe の電荷 x + (−1)×6 = −3 → x = +3 ・ 配位数 6 ・ 正八面体形","配位子のシアン化物イオンは、1価の陰イオンが6個です。全体が3価の陰イオンなので、鉄は3価です。配位数は6で、正八面体形です。"]],"(4) Fe³⁺、6、正八面体形","(4)の答えです。",function(ts){var o='';
   o+=TX(400,56,"[Fe(CN)₆]³⁻",ts[0],17,C.gy)+CXL(400,154,[[0,-70],[0,70],[-82,0],[82,0],[-40,40],[40,-40]],[0,0,0,0,0,1],"CN","Fe³⁺",C.or,ts[0]);
   o+=NB(640,150,"Fe³⁺ ・ 6",ts[0]+2,C.rd,22);return o;})
 ]}}
];
CHAL["muki:13"]=[
{t:"挑戦1 金属イオンの分離",
 q:"Ag<sup>+</sup>、Cu<sup>2+</sup>、Fe<sup>3+</sup>、Zn<sup>2+</sup>、Na<sup>+</sup> を含む水溶液がある。次の操作で分離した。<br>① 希塩酸を加えると、沈殿 A が生じた。ろ過した。<br>② ろ液に硫化水素 H<sub>2</sub>S を通じると、沈殿 B が生じた。ろ過した。このとき Fe<sup>3+</sup> は Fe<sup>2+</sup> に変わった。<br>③ ろ液を煮沸して H<sub>2</sub>S を除き、希硝酸を加えて加熱したあと、アンモニア水を過剰に加えると、沈殿 C が生じた。ろ過した。<br>④ ろ液に H<sub>2</sub>S を通じると、沈殿 D が生じた。",
 sub:["沈殿 A の化学式と色を答えよ。","沈殿 B の化学式と色を答えよ。","沈殿 C の化学式と色を答えよ。③で希硝酸を加える理由も述べよ。","沈殿 D の化学式と色を答えよ。また、②で Zn<sup>2+</sup> が沈殿しなかった理由を述べよ。"],
 hints:["塩化物イオンで沈殿するのは、Ag<sup>+</sup>(と Pb<sup>2+</sup>)。","酸性でも硫化物が沈殿するのは、Cu<sup>2+</sup> など、溶解度積が非常に小さい金属イオン。","Fe<sup>2+</sup> のままでは、アンモニア水で沈殿しにくい。酸化して Fe<sup>3+</sup> にする。","酸性では S<sup>2−</sup> の濃度が非常に小さい。塩基性にすると S<sup>2−</sup> の濃度が大きくなる。"],
 ans:"(1) AgCl、白色　(2) CuS、黒色　(3) Fe(OH)<sub>3</sub>、赤褐色。Fe<sup>2+</sup> を Fe<sup>3+</sup> に酸化するため　(4) ZnS、白色。酸性では [S<sup>2−</sup>] が小さく、ZnS の溶解度積を超えないため",
 sol:["<b>(1)</b> Ag<sup>+</sup> + Cl<sup>−</sup> → <b>AgCl</b>(<b>白色</b>)","<b>(2)</b> 酸性で [S<sup>2−</sup>] が小さくても、溶解度積が非常に小さい Cu<sup>2+</sup> は沈殿する。<b>CuS</b>(<b>黒色</b>)","<b>(3)</b> ② で Fe<sup>3+</sup> は Fe<sup>2+</sup> に還元されている。希硝酸で Fe<sup>3+</sup> に戻す(酸化する)と、アンモニア水で <b>Fe(OH)<sub>3</sub></b>(<b>赤褐色</b>)が沈殿する。Zn<sup>2+</sup> は過剰のアンモニア水で [Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> となって溶ける。","<b>(4)</b> 塩基性では [S<sup>2−</sup>] が大きく、<b>ZnS</b>(<b>白色</b>)が沈殿する。酸性では [S<sup>2−</sup>] が小さく、[Zn<sup>2+</sup>][S<sup>2−</sup>] が ZnS の溶解度積に届かない。最後に残る Na<sup>+</sup> は、炎色反応(黄色)で確認する。"],
 vid:{sc:[
  SC("(1)(2) 塩酸と硫化水素(酸性)",[["① 希塩酸 → AgCl ↓ 白色","塩化物イオンと反応して沈殿するのは、銀イオンです。塩化銀は、白色です。"],["② H₂S (酸性) → CuS ↓ 黒色(Fe³⁺ は Fe²⁺ に還元される)","酸性でも、硫化銅(II)は、溶解度積が非常に小さいので沈殿します。黒色です。"]],"(1) AgCl、白色 ・ (2) CuS、黒色","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["混合水溶液",C.gy],["① ＋ 希HCl",C.gy],["AgCl ↓ 白色",C.ag]],ts[0],17);
   o+=FL(160,[["ろ液",C.gy],["② ＋ H₂S (酸性)",C.gy],["CuS ↓ 黒色",C.pu]],ts[1],17);return o;}),
  SC("(3) 煮沸、希硝酸、アンモニア水",[["③ 煮沸 + 希HNO₃: Fe²⁺ → Fe³⁺ ・ NH₃水(過剰) → Fe(OH)₃ ↓ 赤褐色 ・ Zn²⁺ は [Zn(NH₃)₄]²⁺ で溶ける","硝酸で鉄(II)イオンを鉄(III)イオンに酸化します。アンモニア水で、水酸化鉄(III)が赤褐色の沈殿になります。亜鉛は、過剰のアンモニア水に溶けます。"]],"(3) Fe(OH)₃、赤褐色","(3)の答えです。",function(ts){var o='';
   o+=FL(90,[["ろ液",C.gy],["煮沸 ＋ 希HNO₃",C.or],["Fe²⁺ → Fe³⁺",C.or]],ts[0],17);
   o+=FL(160,[["＋ NH₃水 (過剰)",C.gy],["Fe(OH)₃ ↓ 赤褐色",C.rd],["Zn²⁺ は溶ける",C.tl]],ts[0]+2.2,17);return o;}),
  SC("(4) 塩基性で硫化水素",[["④ H₂S (塩基性) → ZnS ↓ 白色 ・ 酸性では [S²⁻] が小さく、ZnS は沈殿しない","塩基性では硫化物イオンの濃度が大きく、硫化亜鉛が白色の沈殿になります。酸性では、濃度が小さくて、沈殿しません。"]],"(4) ZnS、白色","(4)の答えです。",function(ts){var o='';
   o+=FL(85,[["ろ液 (塩基性)",C.gy],["④ ＋ H₂S",C.gy],["ZnS ↓ 白色",C.ag]],ts[0],17);
   o+=FL(150,[["酸性",C.rd],["[S²⁻] が小さい",C.bl],["ZnS は沈殿せず",C.rd]],ts[0]+2.4,17);
   o+=NB(400,218,"残る Na⁺ → 炎色反応 黄色",ts[0]+4.4,C.yl,18);return o;})
 ]}}
];
function CEL(x,y,w,s,col,t){return BX(x,y,w,38,s,col,t,13);}
CHAL["muki:14"]=[
{t:"挑戦1 NaOH 水溶液とアンモニア水による判別",
 q:"4 本の水溶液 A〜D には、Cu<sup>2+</sup>、Zn<sup>2+</sup>、Al<sup>3+</sup>、Ag<sup>+</sup> のどれか 1 種類ずつが含まれている。それぞれに NaOH 水溶液を少量、続いて過剰に加え、別の試料にはアンモニア水を過剰に加えた。<br>A: 少量の NaOH で青白色の沈殿。NaOH 過剰で変化なし。アンモニア水過剰で深青色の溶液。<br>B: 少量の NaOH で白色の沈殿。NaOH 過剰で溶ける。アンモニア水過剰でも溶ける。<br>C: 少量の NaOH で白色の沈殿。NaOH 過剰で溶ける。アンモニア水過剰では溶けない。<br>D: 少量の NaOH で褐色の沈殿。NaOH 過剰で変化なし。アンモニア水過剰で溶ける。",
 sub:["A に含まれるイオンは何か。","B に含まれるイオンは何か。","C に含まれるイオンは何か。","D に含まれるイオンは何か。また、D の褐色の沈殿の化学式を答えよ。"],
 hints:["深青色の溶液は、[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>。","NaOH 水溶液に溶ける水酸化物は、Al(OH)<sub>3</sub> と Zn(OH)<sub>2</sub>(両性)。","アンモニア水に溶けるのは、Zn(OH)<sub>2</sub>(錯イオンをつくる)。Al(OH)<sub>3</sub> は溶けない。","Ag<sup>+</sup> に OH<sup>−</sup> を加えると、褐色の酸化銀(I)の沈殿。"],
 ans:"(1) Cu<sup>2+</sup>　(2) Zn<sup>2+</sup>　(3) Al<sup>3+</sup>　(4) Ag<sup>+</sup>、Ag<sub>2</sub>O",
 sol:["<b>(1)</b> 青白色の Cu(OH)<sub>2</sub> が、NH<sub>3</sub> 過剰で深青色の [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>。<b>Cu<sup>2+</sup></b>","<b>(2)</b> 両性で、NH<sub>3</sub> 水にも溶ける [Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>。<b>Zn<sup>2+</sup></b>","<b>(3)</b> 両性だが、NH<sub>3</sub> 水には溶けない。<b>Al<sup>3+</sup></b>","<b>(4)</b> 褐色の沈殿は <b>Ag<sub>2</sub>O</b>。NH<sub>3</sub> 過剰で [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> となって溶ける。<b>Ag<sup>+</sup></b>"],
 vid:{sc:[
  SC("(1)(2) A と B",[["A: 青白色↓ ・ NaOH 過剰 変化なし ・ NH₃ 過剰 深青色 → Cu²⁺","青白色の沈殿が、アンモニア水で深青色の溶液になるのは、銅(II)イオンです。"],["B: 白色↓ ・ NaOH 過剰 溶ける ・ NH₃ 過剰 溶ける → Zn²⁺","水酸化ナトリウム水溶液にも、アンモニア水にも溶ける白色の沈殿は、亜鉛イオンです。"]],"(1) Cu²⁺ ・ (2) Zn²⁺","(1)と(2)の答えです。",function(ts){var o='';
   o+=TX(190,70,"NaOH 少量",ts[0],14,C.gy)+TX(340,70,"NaOH 過剰",ts[0],14,C.gy)+TX(490,70,"NH₃ 過剰",ts[0],14,C.gy);
   o+=TX(60,112,"A",ts[0],20,C.bl)+CEL(120,90,140,"青白色 ↓",C.bl,ts[0]+.2)+CEL(270,90,140,"変化なし",C.gy,ts[0]+.5)+CEL(420,90,140,"深青色の溶液",C.bl,ts[0]+.8)+BX(590,90,110,38,"Cu²⁺",C.rd,ts[0]+1.2,17);
   o+=TX(60,182,"B",ts[0],20,C.tl)+CEL(120,160,140,"白色 ↓",C.ag,ts[1]+.2)+CEL(270,160,140,"溶ける",C.tl,ts[1]+.5)+CEL(420,160,140,"溶ける",C.tl,ts[1]+.8)+BX(590,160,110,38,"Zn²⁺",C.rd,ts[1]+1.2,17);return o;}),
  SC("(3)(4) C と D",[["C: 白色↓ ・ NaOH 過剰 溶ける ・ NH₃ 過剰 溶けない → Al³⁺","水酸化ナトリウム水溶液に溶けても、アンモニア水には溶けない白色の沈殿は、アルミニウムイオンです。"],["D: 褐色↓(Ag₂O) ・ NaOH 過剰 変化なし ・ NH₃ 過剰 溶ける → Ag⁺","褐色の酸化銀(I)の沈殿は、アンモニア水に、錯イオンとなって溶けます。銀イオンです。"]],"(3) Al³⁺ ・ (4) Ag⁺、Ag₂O","(3)と(4)の答えです。",function(ts){var o='';
   o+=TX(190,70,"NaOH 少量",ts[0],14,C.gy)+TX(340,70,"NaOH 過剰",ts[0],14,C.gy)+TX(490,70,"NH₃ 過剰",ts[0],14,C.gy);
   o+=TX(60,112,"C",ts[0],20,C.or)+CEL(120,90,140,"白色 ↓",C.ag,ts[0]+.2)+CEL(270,90,140,"溶ける",C.tl,ts[0]+.5)+CEL(420,90,140,"溶けない",C.gy,ts[0]+.8)+BX(590,90,110,38,"Al³⁺",C.rd,ts[0]+1.2,17);
   o+=TX(60,182,"D",ts[0],20,C.cu)+CEL(120,160,140,"褐色 ↓ Ag₂O",C.cu,ts[1]+.2)+CEL(270,160,140,"変化なし",C.gy,ts[1]+.5)+CEL(420,160,140,"溶ける",C.tl,ts[1]+.8)+BX(590,160,110,38,"Ag⁺",C.rd,ts[1]+1.2,17);return o;})
 ]}}
];
CHAL["muki:15"]=[
{t:"挑戦1 色から物質を決める",
 q:"次の問いに答えよ。",
 sub:["淡緑色の水溶液に含まれる、鉄のイオンは何か。","Pb<sup>2+</sup> の水溶液に K<sub>2</sub>CrO<sub>4</sub> 水溶液を加えると、沈殿が生じた。化学式と色を答えよ。","酸性にした Cu<sup>2+</sup> の水溶液に H<sub>2</sub>S を通じると、沈殿が生じた。化学式と色を答えよ。","銅に濃硝酸を加えると、赤褐色の気体が発生した。化学式を答えよ。"],
 hints:["Fe<sup>2+</sup> は淡緑色、Fe<sup>3+</sup> は黄褐色。","クロム酸塩で沈殿する代表的なイオンは、Pb<sup>2+</sup>、Ba<sup>2+</sup>、Ag<sup>+</sup>。Pb<sup>2+</sup> の沈殿は黄色。","酸性でも沈殿する硫化物。黒色。","濃硝酸は酸化剤。窒素の酸化物のうち、赤褐色の気体。"],
 ans:"(1) Fe<sup>2+</sup>　(2) PbCrO<sub>4</sub>、黄色　(3) CuS、黒色　(4) NO<sub>2</sub>",
 sol:["<b>(1)</b> <b>Fe<sup>2+</sup></b>(淡緑色)。Fe<sup>3+</sup> は黄褐色。","<b>(2)</b> Pb<sup>2+</sup> + CrO<sub>4</sub><sup>2−</sup> → <b>PbCrO<sub>4</sub></b>(<b>黄色</b>)","<b>(3)</b> Cu<sup>2+</sup> + S<sup>2−</sup> → <b>CuS</b>(<b>黒色</b>)","<b>(4)</b> Cu + 4HNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2H<sub>2</sub>O + 2<b>NO<sub>2</sub></b>。NO<sub>2</sub> は赤褐色の気体。"],
 vid:{sc:[
  SC("(1)(2) 水溶液の色と黄色の沈殿",[["Fe²⁺: 淡緑色 ・ Fe³⁺: 黄褐色","鉄のイオンの色は、2価が淡緑色、3価が黄褐色です。"],["Pb²⁺ + CrO₄²⁻ → PbCrO₄ ↓ 黄色","鉛(II)イオンは、クロム酸イオンと反応して、黄色の沈殿になります。"]],"(1) Fe²⁺ ・ (2) PbCrO₄、黄色","(1)と(2)の答えです。",function(ts){var o='';
   o+=CI(200,110,44,"#BFD9A8",ts[0])+TX(200,182,"Fe²⁺ の水溶液",ts[0],16)+TX(200,206,"淡緑色",ts[0],15,C.gy);
   o+=CI(330,110,44,"#C9A56A",ts[0]+.6)+TX(330,182,"Fe³⁺",ts[0]+.6,16)+TX(330,206,"黄褐色",ts[0]+.6,15,C.gy);
   o+=CI(560,110,44,"#E8C83A",ts[1])+TX(560,182,"PbCrO₄ ↓",ts[1],16)+TX(560,206,"黄色",ts[1],15,C.yl);return o;}),
  SC("(3)(4) 黒色の沈殿と赤褐色の気体",[["Cu²⁺ + S²⁻ → CuS ↓ 黒色","硫化銅(II)は、酸性でも沈殿する、黒色の沈殿です。"],["Cu + 4HNO₃ → Cu(NO₃)₂ + 2H₂O + 2NO₂ ・ NO₂ は赤褐色","濃硝酸と銅からは、赤褐色の二酸化窒素が発生します。"]],"(3) CuS、黒色 ・ (4) NO₂","(3)と(4)の答えです。",function(ts){var o='';
   o+=CI(240,110,44,"#1B1B1F",ts[0],{st:"#9AA3AD",sw:2})+TX(240,182,"CuS ↓",ts[0],16)+TX(240,206,"黒色",ts[0],15,C.gy);
   o+=CI(560,110,44,"#B5532A",ts[1])+TX(560,182,"NO₂ (気体)",ts[1],16)+TX(560,206,"赤褐色",ts[1],15,C.or);return o;})
 ]}}
];
CHAL["muki:16"]=[
{t:"挑戦1 鉄の製錬",
 q:"赤鉄鉱(主成分 Fe<sub>2</sub>O<sub>3</sub>、含有率 80 %)1.0 t(= 1.0 × 10<sup>3</sup> kg)を、コークスから生じた一酸化炭素で還元して、鉄をつくる。Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub>。原子量は Fe = 56、O = 16。標準状態の気体 1 kmol の体積は 22.4 m<sup>3</sup> とする。",
 sub:["赤鉄鉱に含まれる Fe<sub>2</sub>O<sub>3</sub> は何 kg か。","得られる純粋な鉄は何 kg か。","鉄の含有率が 95 % の銑鉄にすると、何 kg か。","必要な CO は、標準状態で何 m<sup>3</sup> か。"],
 hints:["赤鉄鉱の 80 % が Fe<sub>2</sub>O<sub>3</sub>。","Fe<sub>2</sub>O<sub>3</sub> = 160 kg/kmol。係数比 Fe<sub>2</sub>O<sub>3</sub> : Fe = 1 : 2。","銑鉄の質量 × 0.95 = 純鉄の質量。","係数比 Fe<sub>2</sub>O<sub>3</sub> : CO = 1 : 3。"],
 ans:"(1) 800 kg　(2) 560 kg　(3) 5.9 × 10<sup>2</sup> kg　(4) 3.4 × 10<sup>2</sup> m<sup>3</sup>",
 sol:["<b>(1)</b> 1.0 × 10<sup>3</sup> × 0.80 = <b>800 kg</b>","<b>(2)</b> Fe<sub>2</sub>O<sub>3</sub> = "+FR("800","160")+" = 5.0 kmol。Fe は 10 kmol。56 × 10 = <b>560 kg</b>","<b>(3)</b> "+FR("560","0.95")+" ≒ 589 kg ≒ <b>5.9 × 10<sup>2</sup> kg</b>","<b>(4)</b> CO は 5.0 × 3 = 15 kmol。22.4 × 15 = 336 m<sup>3</sup> ≒ <b>3.4 × 10<sup>2</sup> m<sup>3</sup></b>"],
 vid:{sc:[
  SC("(1)(2) 酸化鉄(III)と純鉄",[["1.0×10³ kg × 0.80 = 800 kg","赤鉄鉱の80 %が酸化鉄(III)なので、800 kgです。"],["Fe₂O₃ 800 ÷ 160 = 5.0 kmol → Fe 10 kmol → 56 × 10 = 560 kg","酸化鉄(III)1に対して、鉄は2です。鉄は10 kmolで、560 kgです。"]],"(1) 800 kg ・ (2) 560 kg","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["赤鉄鉱 1000 kg",C.gy],["× 0.80",C.gy],["Fe₂O₃ 800 kg",C.rd]],ts[0],18);
   o+=FL(160,[["Fe₂O₃ 5.0 kmol",C.rd],["× 2  Fe 10 kmol",C.gy],["560 kg",C.ag]],ts[1],17);return o;}),
  SC("(3) 銑鉄の質量",[["560 kg ÷ 0.95 ≒ 589 kg ≒ 5.9×10² kg","銑鉄は、鉄を95 %含みます。560 kgを0.95で割って、約590 kgです。"]],"(3) 5.9×10² kg","(3)の答えは、約590 kgです。",function(ts){var o='';
   o+=FL(110,[["純鉄 560 kg",C.ag],["÷ 0.95",C.gy],["銑鉄 約 590 kg",C.rd]],ts[0],18);return o;}),
  SC("(4) 必要な一酸化炭素",[["Fe₂O₃ + 3CO → 2Fe + 3CO₂ ・ CO = 5.0 × 3 = 15 kmol","酸化鉄(III)1に対して、一酸化炭素は3です。5.0 kmolなら、15 kmolです。"],["22.4 m³/kmol × 15 kmol = 336 m³ ≒ 3.4×10² m³","標準状態の体積は、336立方メートルです。"]],"(4) 3.4×10² m³","(4)の答えです。",function(ts){var o='';
   o+=FL(90,[["Fe₂O₃ 5.0 kmol",C.rd],["× 3",C.gy],["CO 15 kmol",C.or]],ts[0],18);
   o+=FL(160,[["CO 15 kmol",C.or],["× 22.4 m³/kmol",C.gy],["336 m³",C.rd]],ts[1],18);return o;})
 ]}}
];
CHAL["muki:17"]=[
{t:"挑戦1 白色固体を決める",
 q:"白色の固体 A 8.4 g がある。次の実験を行った。<br>・A の炎色反応は、黄色であった。<br>・A に希塩酸を加えると、無色無臭の気体が発生した。この気体を石灰水に通じると、白く濁った。<br>・A を十分に加熱すると、水と、石灰水を白く濁らせる気体が発生し、白色の固体 B 5.3 g が残った。B にも、同じように希塩酸を加えると、石灰水を白濁させる気体が発生した。B は、ナトリウム、炭素、酸素だけからなり、式量は 106 である。原子量は Na = 23、C = 12、O = 16、H = 1。",
 sub:["A に含まれる金属元素は何か。","A に希塩酸を加えて発生した気体は何か。","B の化学式を答えよ。","A の物質量は、B の物質量の何倍か。また、A の化学式を答えよ。"],
 hints:["黄色の炎色反応は、ナトリウム。","石灰水を白濁させる気体は、二酸化炭素。","B の式量 106 を、Na(23)、C(12)、O(16) の組み合わせで作る。","加熱でナトリウムの原子は失われない。A の Na の物質量は、B の Na の物質量と同じ。"],
 ans:"(1) Na　(2) CO<sub>2</sub>　(3) Na<sub>2</sub>CO<sub>3</sub>　(4) 2 倍、NaHCO<sub>3</sub>",
 sol:["<b>(1)</b> 黄色の炎色反応は<b>ナトリウム</b>。","<b>(2)</b> 石灰水を白濁させる気体は<b>二酸化炭素 CO<sub>2</sub></b>。","<b>(3)</b> 23 × 2 + 12 + 16 × 3 = 106 より、<b>Na<sub>2</sub>CO<sub>3</sub></b>","<b>(4)</b> B は "+FR("5.3","106")+" = 0.050 mol で、Na は 0.10 mol。A の Na も 0.10 mol。A の式量を 84 とすると A は "+FR("8.4","84")+" = 0.10 mol で、B(0.050 mol)の <b>2 倍</b>。A は Na を 1 個ずつ含み、<b>NaHCO<sub>3</sub></b>(23 + 1 + 12 + 48 = 84)。2NaHCO<sub>3</sub> → Na<sub>2</sub>CO<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O"],
 vid:{sc:[
  SC("(1)(2) 炎色反応と気体",[["炎色反応 黄色 → Na ・ 塩酸 → 気体 → 石灰水 白濁 → CO₂","黄色の炎色反応は、ナトリウムです。石灰水を白く濁らせる気体は、二酸化炭素です。"]],"(1) Na ・ (2) CO₂","(1)と(2)の答えです。",function(ts){var o='';
   o+=FL(90,[["A の炎色反応",C.gy],["黄色",C.yl],["Na を含む",C.rd]],ts[0],18);
   o+=FL(160,[["A ＋ 希HCl",C.gy],["気体 → 石灰水が白濁",C.gy],["CO₂",C.rd]],ts[0]+2.2,17);return o;}),
  SC("(3) B の化学式",[["Na₂CO₃ = 23 × 2 + 12 + 16 × 3 = 106","ナトリウム2個、炭素1個、酸素3個で、46足す12足す48で、式量は106になります。B は炭酸ナトリウムです。"]],"(3) Na₂CO₃","(3)の答えは、炭酸ナトリウムです。",function(ts){var o='';
   o+=BARS(180,150,70,214,[46,12,48],["Na × 2","C × 1","O × 3"],2.2,ts[0],[C.or,C.gy,C.rd],function(x){return x;},16);
   o+=NB(650,120,"合計 106",ts[0]+1,C.rd,22);return o;}),
  SC("(4) A の物質量と化学式",[["B 5.3 g ÷ 106 = 0.050 mol ・ A 8.4 g ÷ 84 = 0.10 mol → A は B の 2 倍","Bは0.050 molです。Aの式量を84とすると、Aは0.10 molで、Bの2倍です。"],["Na の物質量は A も B も同じ → A は Na を 1 個ずつ含む NaHCO₃ ・ 2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O","加熱でナトリウムは失われません。Aは、ナトリウムを1個ずつ含む炭酸水素ナトリウムで、熱分解で炭酸ナトリウムと二酸化炭素と水になります。"]],"(4) 2 倍、NaHCO₃","(4)の答えです。",function(ts){var o='';
   o+=BARS(170,200,100,214,[8.4,5.3],["A 8.4 g (0.10 mol)","B 5.3 g (0.050 mol)"],16,ts[0],[C.bl,C.tl],function(x){return x.toFixed(1)+" g";},15);
   o+=NB(640,120,"A = NaHCO₃",ts[1],C.rd,22);return o;})
 ]}}
];

})();
/*CHVIDBEND*/

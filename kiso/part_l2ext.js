/* ===== 第2回: 抽出(分液ろうと)を描き直し
   ・液量は球部の6割ほど(入れすぎない)
   ・振るときはスタンドから外し、手で栓とコックを押さえて振る
   ・抽出後の水層も水の色をつける
   ・上の口から注ぐ液は、太さのある流れとして描く ===== */
(function(){
 var ex=null,i;for(i=0;i<L2.length;i++)if(L2[i].caps&&L2[i].caps[0]&&L2[i].caps[0][1].indexOf("抽出の装置")===0)ex=L2[i];
 if(!ex)return;
 function rgbx(s){return kX(s);}
 ex.svg=function(){
  var body='M179 54 L179 82 C179 98 140 108 140 144 C140 176 172 196 183 214 L183 226 L197 226 L197 214 C208 196 240 176 240 144 C240 108 201 98 201 82 L201 54 Z';
  var PV='translate(150 0) rotate(110 190 100)';/* 注ぐときの姿勢(ろうとの位置) */
  var o=SPD+RDEF+'<defs><clipPath id="exB"><path d="'+body+'"/></clipPath><clipPath id="exW"><path transform="'+PV+'" d="'+body+'"/></clipPath>'
   +'<linearGradient id="exSt" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="rgb(120,78,180)"/><stop offset=".45" stop-color="rgb(186,150,232)"/><stop offset="1" stop-color="rgb(110,70,170)"/></linearGradient>'
   +'<pattern id="exFr" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" style="fill:rgb(150,160,168)"/></pattern></defs>';
  /* スタンド */
  o+=G(.3,spBase(52,322,210)+spRod(100,118,316,9));
  o+=G(.8,spBoss(104,180)+spArm(104,150,180)+spRingBack(190,180,38));
  /* 下のビーカー(水層を受ける) */
  o+=G(51,lvl(rgbx('<path d="M179 300 H251 V314 Q251 320 245 320 H185 Q179 320 179 314 Z" style="fill:rgb(150,200,235);fill-opacity:.8"/><rect x="179" y="300" width="72" height="3" style="fill:rgb(220,238,250);opacity:.8"/>'),52,6,.05,1));
  o+=kBeaker(176,250,78,72,"none",1.2,"",1);
  /* ---- ろうと本体(液は ろうとの中で描く) ---- */
  var g='',L='';
  /* 水層: はじめは ヨウ素水溶液(褐色) → 振ったあとは うすい水の色 */
  L+='<g class="lvl" style="--d:50.6s;--dur:6s;--s0:1;--s1:.02">'
    +lvl(rgbx('<rect x="120" y="160" width="140" height="74" style="fill:rgb(150,200,235);fill-opacity:.78"/><rect x="120" y="160" width="140" height="74" class="out" style="fill:rgb(176,112,44);fill-opacity:.95;--d:36s"/>'),9,2.2,.02,1)
    +'</g>';
  /* ヘキサン層: はじめは無色 → 振ったあとは紫(ヨウ素) */
  L+='<g class="trv" style="--d:50.6s;--dur:6s;--mx:0px;--my:58px"><g class="out" style="--d:64.2s">'
    +G(16,lvl(rgbx('<rect x="120" y="124" width="140" height="36" style="fill:rgb(226,236,242);fill-opacity:.5"/><rect x="120" y="124" width="140" height="36" class="fadein" style="fill:rgb(150,98,210);fill-opacity:.82;--d:36s"/><rect x="120" y="124" width="140" height="2.2" style="fill:#fff;opacity:.55"/>'),16,2,.05,1))
    +'</g></g>';
  /* 振っている間: 2つの液が混ざって濁る */
  L+=G(24.6,'<g class="out" style="--d:36.2s">'+rgbx('<rect x="120" y="60" width="140" height="180" style="fill:rgb(160,112,150);fill-opacity:.92"/>')+'</g>');
  g+='<g clip-path="url(#exB)">'+L+'</g>';
  /* 液の粒(振るとヨウ素がヘキサンへ移る) */
  [[150,124],[172,110],[196,112],[220,118],[230,136],[158,150],[212,152],[188,168]].forEach(function(q,k){g+='<g class="out" style="--d:35s"><g class="mv" style="--mx:'+(k%2?12:-12)+'px;--my:'+(k%3?10:-10)+'px;--dur:1.1s;--d:'+(26+k*.25)+'s">'+rgbx('<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" style="fill:#9A6BD1;opacity:.85"/>')+'</g></g>';});
  /* ガラス */
  g+=G(1.6,'<path d="'+body+'" style="fill:url(#rgGl);stroke:#D6E6F4;stroke-opacity:.95;stroke-width:2.2;stroke-linejoin:round"/><path d="M152 134 Q148 154 162 172" style="stroke:#fff;stroke-width:4;stroke-opacity:.55;stroke-linecap:round;fill:none"/><path d="M186 64 L186 80" style="stroke:#fff;stroke-width:2;stroke-opacity:.7"/><rect x="180" y="60" width="20" height="20" style="fill:url(#exFr);opacity:.7"/>');
  /* コック */
  var HD='fill:url(#spV);stroke:rgb(40,50,60);stroke-width:1.2';
  g+=G(1.9,rgbx('<path d="M185.5 243 L185.5 258 L190 265 L194.5 258 L194.5 243" style="fill:#DDEBF4;fill-opacity:.5;stroke:#D6E6F4;stroke-width:1.6;stroke-linejoin:round"/><rect x="170" y="226" width="40" height="18" rx="5" style="fill:#DDEBF4;fill-opacity:.35;stroke:#D6E6F4;stroke-width:1.8"/><rect x="164" y="231" width="62" height="9" rx="3" style="fill:#EEF2F4;stroke:#8A949B;stroke-width:1.2"/><rect x="224" y="228" width="7" height="15" rx="2.5" style="fill:#EEF2F4;stroke:#8A949B;stroke-width:1.2"/>'));
  g+=G(1.9,'<g class="out" style="--d:50s"><rect x="231" y="231.5" width="26" height="8" rx="4" style="'+HD+'"/></g>');
  g+=G(50,ko(57,'<rect x="227" y="243" width="8" height="26" rx="4" style="'+HD+'"/>'));
  g+=G(57,'<rect x="231" y="231.5" width="26" height="8" rx="4" style="'+HD+'"/>');
  /* 栓 */
  var stp=rgbx('<path d="M181 52 L199 52 L197 80 L183 80 Z" style="fill:#DDEBF4;fill-opacity:.55;stroke:#D6E6F4;stroke-width:1.6"/><path d="M166 40 Q166 28 190 28 Q214 28 214 40 L210 52 L170 52 Z" style="fill:#DDEBF4;fill-opacity:.6;stroke:#D6E6F4;stroke-width:1.8;stroke-linejoin:round"/><path d="M174 36 Q180 31 190 31" style="stroke:#fff;stroke-width:3;fill:none;stroke-linecap:round;opacity:.8"/>');
  g+=G(1.6,ko(44,stp));
  /* 振るときの手(栓とコックを押さえる) */
  function hand(x,y,r){return '<g transform="rotate('+r+' '+x+' '+y+')">'+rgbx('<path d="M'+(x-16)+' '+(y-8)+' Q'+(x-18)+' '+(y+12)+' '+(x)+' '+(y+13)+' Q'+(x+18)+' '+(y+12)+' '+(x+16)+' '+(y-6)+' Q'+(x+8)+' '+(y-14)+' '+x+' '+(y-12)+' Q'+(x-8)+' '+(y-14)+' '+(x-16)+' '+(y-8)+' Z" style="fill:#F1C9A5;stroke:#B9825C;stroke-width:1.4"/><path d="M'+(x-8)+' '+(y-10)+' V'+(y+6)+' M'+x+' '+(y-11)+' V'+(y+7)+' M'+(x+8)+' '+(y-9)+' V'+(y+6)+'" style="stroke:#B9825C;stroke-width:1;opacity:.7"/>')+'</g>';}
  g+=G(24.4,'<g class="out" style="--d:35.6s">'+hand(190,34,0)+hand(244,236,90)+'</g>');
  /* 動き: 24秒 持ち上げて外す → 横にして振る → 36秒 もどす / 62秒 外して上の口から注ぐ */
  g='<g class="shk" style="--d:26s;--n:28;transform-origin:190px 140px">'+g+'</g>';
  g='<g class="tilt" style="--d:25.2s;--dur:.9s;--a:-115deg;transform-origin:190px 140px">'+g+'</g>';
  g='<g class="tilt" style="--d:34.8s;--dur:.9s;--a:115deg;transform-origin:190px 140px">'+g+'</g>';
  g='<g class="trv" style="--d:23.8s;--dur:1.2s;--mx:140px;--my:-36px">'+g+'</g>';
  g='<g class="trv" style="--d:35.8s;--dur:1.2s;--mx:-140px;--my:36px">'+g+'</g>';
  g='<g class="tilt" style="--d:63.4s;--dur:1.6s;--a:110deg;transform-origin:190px 100px">'+g+'</g>';
  g='<g class="trv" style="--d:62s;--dur:1.4s;--mx:150px;--my:0px">'+g+'</g>';
  o+=g;
  o+=G(1.2,spRingFront(190,180,38));
  /* はずした栓は台の上へ */
  o+=G(44,'<g class="trv" style="--d:44s;--dur:1.4s;--mx:-128px;--my:262px">'+stp+'</g>');
  /* 下層を出す: しずく */
  var DR='';[0,.6,1.2,1.8,2.4,3,3.6,4.2,4.8,5.4].forEach(function(k){DR+=mvd(190,266,0,32,.8,52+k*.5,2.4,"rgb(150,200,235)");});o+=ko(57,DR);
  /* 振る操作の注記 */
  o+=G(24.8,ko(35.4,'<rect x="214" y="270" width="200" height="30" rx="15" style="fill:rgb(232,120,42);fill-opacity:.18;stroke:rgb(232,120,42);stroke-width:1.4"/>'+tt(314,290,"スタンドから外して振る",25,14,"hv")));
  /* ---- 手順5: 上の口から注ぐ(注ぐ姿勢の ろうとの中の液は水平) ---- */
  o+=G(64.2,'<g clip-path="url(#exW)">'+lvl(rgbx('<rect x="260" y="104" width="160" height="40" style="fill:rgb(150,98,210);fill-opacity:.85"/><rect x="260" y="104" width="160" height="2" style="fill:#fff;opacity:.5"/>'),65,8,1,.12)+'</g>');
  /* 受けるビーカー */
  o+=G(66.6,lvl(rgbx('<path d="M397 282 H465 V306 Q465 312 459 312 H403 Q397 312 397 306 Z" style="fill:rgb(150,98,210);fill-opacity:.85"/><rect x="397" y="282" width="68" height="2.4" style="fill:rgb(214,190,245)"/>'),66.8,7,.04,1));
  o+=kBeaker(394,236,74,78,"none",62.6,"",1);
  /* 流れ: 口の下のふちから、太さのある流れとして落ちる */
  var stream='M381 121 Q388 119 393 124 C401 146 412 190 419 252 L425 300 L417 300 L411 252 C405 196 392 152 381 121 Z';
  o+=G(65.2,ko(73,rgbx('<path d="'+stream+'" style="fill:url(#exSt);opacity:.92"/><path d="M389 126 C396 150 405 196 413 260" style="fill:none;stroke:#fff;stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round"/><ellipse cx="421" cy="301" rx="9" ry="2.6" style="fill:rgb(214,190,245);opacity:.85"/>')));
  /* ラベル(振るときは隠す) */
  function LB1(t){return lab(330,140,"ヘキサン層",t,"start")+ldr(326,136,234,142,t+.2);}
  function LB2(t){return lab(330,200,"水層",t,"start")+ldr(326,196,234,196,t+.2);}
  var LB=lab(330,232,"リング",1.2,"start")+ldr(326,228,226,182,1.4)+lab(330,262,"コック",2.2,"start")+ldr(326,258,232,238,2.4)+lab(330,312,"ビーカー",1.4,"start")+ldr(326,308,256,300,1.6),ST=lab(330,44,"栓(上の口)",1.8,"start")+ldr(326,40,216,38,2);
  o+=ko(23.6,LB+ST+LB1(16.4)+LB2(9.4))+G(37.2,ko(44,ST));
  o+=ko(50,G(37.2,LB+LB1(37.4)+LB2(37.6)));
  o+=ko(61,G(50,lab(330,200,"水層",50.2,"start")+ldr(326,196,234,196,50.4)+lab(330,262,"コック",50.2,"start")+ldr(326,258,232,238,50.4)+lab(330,150,"ヘキサン層",50.2,"start")+ldr(326,146,236,190,50.4)));
  o+=G(57.4,ko(61,'<rect x="262" y="276" width="110" height="24" rx="12" style="fill:rgb(232,120,42);fill-opacity:.18;stroke:rgb(232,120,42);stroke-width:1.4"/>'+tt(317,293,"横 = 閉じている",57.6,12.5,"hv")));
  o+=lab(14,170,"スタンド",.6,"start")+ldr(70,166,98,200,.8);
  o+=cardR(480,40,300,262,.4)+tt(630,72,"操作の順",3,16,"hv");
  [["栓をして振る",24],["静置して2層に分ける",37],["栓をはずす",44],["コックを開き下層を出す",50],["上層は上の口から出す",62]].forEach(function(e,k){o+=num(k+1,506,110+k*40,e[1])+tt(530,116+k*40,e[0],e[1]+.2,15,"cl","start");});
  o+=tg("出題ポイント",44);
  return o;};
})();

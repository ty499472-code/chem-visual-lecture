/* ===== 第2回: 再結晶・クロマトグラフィー・紅茶の図を実物らしく(L2 の並びが決まったあとに上書き) ===== */
(function(){
 function steam(x,y,t,n,my){my=my||30;var o='',i;for(i=0;i<(n||3);i++)o+='<g class="mv" style="--d:'+(t+i*.6).toFixed(1)+'s;--dur:3s;--mx:'+(i%2?6:-6)+'px;--my:-'+my+'px"><path d="M'+(x+i*16)+' '+y+' q5 -6 0 -12 q-5 -6 0 -12" style="fill:none;stroke:#fff;stroke-opacity:.4;stroke-width:3;stroke-linecap:round"/></g>';return o;}
 /* 再結晶 */
 var f7=L2[7].svg;
 L2[7].svg=function(){var o=f7.apply(this,arguments);
  o=o.replace(/(<path d="M(497|698) 100 L\2 150 Q[^"]*Z") style="fill:#B6D5EE;opacity:.8"\/>/g,function(m,d){return d+' style="fill:#9CCBEA;opacity:.85"/>'+d+' style="fill:url(#rgSh)"/>';});
  o+=RDEF+G(28.8,'<ellipse cx="545" cy="100" rx="48" ry="3.4" style="fill:#9CCBEA;stroke:#fff;stroke-opacity:.6;stroke-width:1.2"/>'+steam(524,98,28.8,3,8))+G(36.4,'<ellipse cx="730" cy="100" rx="32" ry="3" style="fill:#9CCBEA;stroke:#fff;stroke-opacity:.6;stroke-width:1.2"/>');
  [[712,150],[730,153],[746,150],[722,144],[738,145],[706,156],[752,156]].forEach(function(p,i){o+=G(36.6+i*.1,spXtal(p[0],p[1],i+2,1.5));});
  return o;};
 /* クロマトグラフィー */
 var f9=L2[9].svg;
 L2[9].svg=function(){var o=f9.apply(this,arguments);
  o=o.replace('<rect x="152" y="270" width="176" height="45" style="fill:#BFE0F0;opacity:.9"/>','<rect x="152" y="270" width="176" height="45" style="fill:#9CCBEA;opacity:.85"/><rect x="152" y="270" width="176" height="45" style="fill:url(#rgSh)"/><ellipse cx="240" cy="270" rx="87" ry="4" style="fill:#9CCBEA;stroke:#fff;stroke-opacity:.6;stroke-width:1.2"/>');
  o=o.replace('<rect x="204" y="40" width="72" height="250" style="fill:#fff;stroke:var(--muted);stroke-width:1.5"/>','<rect x="204" y="40" width="72" height="250" style="fill:#F6F4EE;stroke:#C8C2B4;stroke-width:1.2"/><rect x="204" y="40" width="72" height="250" style="fill:url(#rgPp)"/>');
  o=o.replace(/<circle cx="240" cy="250" r="([\d.]+)" style="fill:(#[0-9A-F]{6});stroke:none"\/>/g,function(m,r,c){r=+r;return '<ellipse cx="240" cy="250" rx="'+(r*2.2)+'" ry="'+(r*1.4)+'" style="fill:'+c+';fill-opacity:.35"/><ellipse cx="240" cy="250" rx="'+(r*1.5)+'" ry="'+(r*.95)+'" style="fill:'+c+';fill-opacity:.85"/>';});
  return RDEF+'<defs><linearGradient id="rgPp" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".25" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient></defs>'+o;};
 /* 紅茶のティーパック: 耐熱ガラスのカップ・紅茶の色・袋の網目・湯気 */
 var f10=L2[10].svg;
 L2[10].svg=function(){var o=f10.apply(this,arguments);
  o=o.replace(/<path d="M270 130 L270 290 Q270 310 290 310 L430 310 Q450 310 450 290 L450 130" style="[^"]*"\/><path d="M450 160 Q490 160 490 200 Q490 240 446 240" style="[^"]*"\/>/,
   '<path d="M450 160 Q494 160 494 200 Q494 244 446 244" style="fill:none;stroke:#D6E6F4;stroke-opacity:.9;stroke-width:9;stroke-linecap:round"/><path d="M450 160 Q494 160 494 200 Q494 244 446 244" style="fill:none;stroke:#1B2A44;stroke-width:4;stroke-linecap:round"/>');
  o=o.replace('<rect x="272" y="170" width="176" height="138" style="fill:#BFE0F0;opacity:.85"/>','<path d="M272 170 H448 V290 Q448 308 430 308 H290 Q272 308 272 290 Z" style="fill:#CFE3F5;opacity:.45"/><ellipse cx="360" cy="170" rx="88" ry="5" style="fill:#CFE3F5;fill-opacity:.5;stroke:#fff;stroke-opacity:.6"/>');
  o=o.replace('<rect x="272" y="170" width="176" height="138" style="fill:#B5651D;opacity:.38"/>','<path d="M272 170 H448 V290 Q448 308 430 308 H290 Q272 308 272 290 Z" style="fill:#9A4A14;opacity:.82"/><path d="M272 170 H448 V290 Q448 308 430 308 H290 Q272 308 272 290 Z" style="fill:url(#rgSh)"/><ellipse cx="360" cy="170" rx="88" ry="5" style="fill:#B0601E;stroke:#fff;stroke-opacity:.5"/>');
  o=o.replace('<rect x="330" y="116" width="60" height="70" rx="4" style="fill:#F3EBD8;stroke:var(--ink);stroke-width:2"/>','<rect x="330" y="116" width="60" height="70" rx="4" style="fill:#F3EBD8;fill-opacity:.9;stroke:#C8BCA0;stroke-width:1.6"/><rect x="330" y="116" width="60" height="70" rx="4" style="fill:url(#rgMesh)"/>');
  var glass='<path d="M270 130 L270 290 Q270 310 290 310 L430 310 Q450 310 450 290 L450 130" style="fill:url(#rgGl);stroke:#D6E6F4;stroke-opacity:.9;stroke-width:2.4;stroke-linejoin:round"/><path d="M280 140 V292" style="stroke:#fff;stroke-opacity:.5;stroke-width:3;stroke-linecap:round"/><path d="M440 146 V220" style="stroke:#fff;stroke-opacity:.18;stroke-width:2;stroke-linecap:round"/><path d="M266 130 H454" style="stroke:#D6E6F4;stroke-width:3;stroke-linecap:round"/>';
  return RDEF+'<defs><pattern id="rgMesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0 L5 5 M5 0 L0 5" style="stroke:#A89878;stroke-width:.5;stroke-opacity:.6"/></pattern></defs>'+o+G(1,glass)+G(8,steam(286,164,8,2,24)+steam(412,164,8.6,2,24))+G(3,'<path d="M390 104 Q420 100 430 118" style="fill:none;stroke:#E8E0CC;stroke-width:1.4"/><rect x="424" y="116" width="22" height="16" rx="2" style="fill:#D23A3A;stroke:#000;stroke-opacity:.3"/>');};
})();

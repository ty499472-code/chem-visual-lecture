/* ========== 理論化学: 表示の仕上げ(小文字の添字・上付きの 0) ========== */
(function(){if(typeof BOOKS==="undefined"||!BOOKS[1]||!BOOKS[1].vid)return;
 var SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+"};
 var reSub=/(Δt|K)_(b|f)/g,reSup=/[⁻⁺]?[¹²³⁴⁵⁶⁷⁸⁹]*⁰[⁰¹²³⁴⁵⁶⁷⁸⁹]*/g;
 function dig(m){return m.split("").map(function(c){return SUP[c]||c;}).join("");}
 function fixSvg(h){return h.replace(reSub,function(m,a,b){return a+'<tspan dy="0.26em" font-size="68%">'+b+'</tspan><tspan dy="-0.26em">​</tspan>';})
  .replace(/>([^<]*)</g,function(m,t){return t.indexOf("⁰")<0?m:">"+t.replace(reSup,function(x){return '<tspan dy="-0.42em" font-size="66%">'+dig(x)+'</tspan><tspan dy="0.42em">​</tspan>';})+"<";});}
 function fixCap(t){return t.replace(reSub,"$1<sub>$2</sub>").replace(reSup,function(x){return "<sup>"+dig(x)+"</sup>";});}
 Object.keys(BOOKS[1].vid).forEach(function(k){var v=BOOKS[1].vid[k];(v.sc||v).forEach(function(s){
  if(s.__fx)return;s.__fx=1;
  if(typeof s.svg==="function"){var f=s.svg;s.svg=function(p,e){var h=f.apply(this,arguments);return typeof h==="string"?fixSvg(h):h;};}
  if(s.caps)s.caps=s.caps.map(function(c){return typeof c[1]==="string"?[c[0],fixCap(c[1])].concat(c.slice(2)):c;});});});
})();

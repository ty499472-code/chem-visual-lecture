/* ===== 器具を実物らしく(ガラスの青み・液の立体感・液面のだ円)。GW の出力を描き直す ===== */
var RDEF='<defs><linearGradient id="rgGl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#CFE3F5" stop-opacity=".26"/><stop offset=".3" stop-color="#CFE3F5" stop-opacity=".06"/><stop offset=".75" stop-color="#CFE3F5" stop-opacity=".04"/><stop offset="1" stop-color="#CFE3F5" stop-opacity=".2"/></linearGradient>'
+'<linearGradient id="rgSh" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".42" stop-color="#fff" stop-opacity=".04"/><stop offset=".78" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".36"/></linearGradient></defs>';
var PLQ="#8EC3EA";
function rReal(s){
 s=s.replace(/fill:#DCEFF4;fill-opacity:\.(18|2|22);stroke:none/g,'fill:url(#rgGl);stroke:none');
 s=s.replace(/(<path d="[^"]*") style="fill:(#[0-9A-Fa-f]{6});fill-opacity:\.88"\/>/g,function(m,d,c){return d+' style="fill:'+c+';fill-opacity:.8"/>'+d+' style="fill:url(#rgSh)"/>';});
 s=s.replace(/<ellipse ([^>]*) style="fill:#fff;fill-opacity:\.(55|5)"\/>/g,'<ellipse $1 style="fill:#fff;fill-opacity:.22;stroke:#fff;stroke-opacity:.6;stroke-width:1.2"/>');
 s=s.replace(/stroke:var\(--ink\);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;stroke-width:2\.2/g,'stroke:var(--ink);stroke-opacity:.88;stroke-width:2;stroke-linejoin:round;stroke-linecap:round');
 return s;}
["beaker","flaskE","flaskR","tube","funnel","sep"].forEach(function(k){var f=GW[k];GW[k]=function(){return PDEFS+RDEF+rReal(f.apply(null,arguments));};});
/* 金属(スタンド)を鋼の色に */
PDEFS=PDEFS.replace('<linearGradient id="pgM" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8B949A"/><stop offset=".35" stop-color="#E7EBED"/><stop offset=".7" stop-color="#B3BBC0"/><stop offset="1" stop-color="#7C858B"/></linearGradient>','<linearGradient id="pgM" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5E6976"/><stop offset=".35" stop-color="#C9D1DA"/><stop offset=".62" stop-color="#8E9AA6"/><stop offset="1" stop-color="#4A535E"/></linearGradient>');
(function(){var f=GW.base;GW.base=function(){return PDEFS+f.apply(null,arguments).replace('fill:#C9D0D4','fill:#8E98A3').replace('fill:#8B949A','fill:#4E5864');};})();
/* ガラスの線を、白ではなく淡い青みのガラス色に */
["beaker","flaskE","flaskR","tube","funnel","sep"].forEach(function(k){var f=GW[k];GW[k]=function(){return f.apply(null,arguments).replace(/fill:none;stroke:var\(--ink\);stroke-opacity:\.88/g,'fill:none;stroke:#D6E6F4;stroke-opacity:.9');};});
/* ビーカー: 太い白い反射と強い縁のつやを外し、右寄りの細い反射に(左の内壁にふれる足の先が見えるように) */
(function(){var f=GW.beaker;GW.beaker=function(cx,by,w,h,o){var s=f.apply(null,arguments),l=cx-w/2,r=cx+w/2,t=by-h;
 s=s.replace(/<rect x="[\d.\-]+" y="[\d.\-]+" width="[\d.]+" height="[\d.\-]+" rx="3" style="fill:#fff;fill-opacity:\.55"\/>/,'').replace(/<rect [^>]*style="fill:url\(#pgG\);opacity:\.55;pointer-events:none"\/>/,'');
 return s+'<path d="M'+(r-w*.24)+' '+(t+8)+' V'+(by-10)+'" style="stroke:#fff;stroke-opacity:.38;stroke-width:3;stroke-linecap:round;pointer-events:none"/><path d="M'+(r-w*.16)+' '+(t+12)+' V'+(t+h*.45)+'" style="stroke:#fff;stroke-opacity:.18;stroke-width:1.6;stroke-linecap:round;pointer-events:none"/>';};})();

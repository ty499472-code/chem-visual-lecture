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

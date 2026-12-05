/* ========== 第15回 追加: 二段階中和 / 逆滴定 ========== */
function fl15(cx,top,w,liq,t,liqTop){var hw=function(y){return 15+(w/2-15)*((y-(top+30))/80);},ly=liqTop||top+66,P='M'+(cx-15)+' '+top+' L'+(cx-15)+' '+(top+30)+' L'+(cx-w/2)+' '+(top+110)+' L'+(cx+w/2)+' '+(top+110)+' L'+(cx+15)+' '+(top+30)+' L'+(cx+15)+' '+top;
  return G(t,'<path d="'+P+' Z" style="fill:#fff"/><path d="M'+(cx-hw(ly))+' '+ly+' L'+(cx-w/2)+' '+(top+110)+' L'+(cx+w/2)+' '+(top+110)+' L'+(cx+hw(ly))+' '+ly+' Z" style="fill:'+liq+';opacity:.9"/><path d="'+P+'" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round"/>');}
var L15D=[
/* 二段階中和 */
{d:68,caps:[[0,"炭酸ナトリウム Na₂CO₃ を、塩酸で滴定すると、中和が、2段階で起こります。"],[9,"まず、Na₂CO₃ + HCl → NaHCO₃ + NaCl で、炭酸水素ナトリウム NaHCO₃ ができます。この第1中和点は、約 pH 8 で、フェノールフタレインの色が、赤から無色に変わります。"],[28,"さらに塩酸を加えると、NaHCO₃ + HCl → NaCl + H₂O + CO₂ と進みます。第2中和点は、約 pH 4 で、メチルオレンジの色が、黄から赤に変わります。"],[46,"第1段階と第2段階で使う塩酸の量は、同じです。"],[53,"NaOH と Na₂CO₃ の混合水溶液では、第1中和点までに、NaOH と、Na₂CO₃ の第1段階の分が使われ、そのあとの第2段階の分は、Na₂CO₃ だけです。"]],
 svg:function(){var o="",Y=function(p){return 290-p*16;};
  o+=G(1,'<path d="M60 56 V290 H430" style="fill:none;stroke:var(--ink);stroke-width:2"/>')+tc12(40,66,"pH",1.2,14,"var(--muted)")+tc12(410,314,"加えた塩酸の体積",1.2,12.5,"var(--muted)");
  [4,8,12].forEach(function(p){o+=G(1.4,'<path d="M56 '+Y(p)+' H64" style="stroke:var(--ink);stroke-width:1.6"/>')+tc12(46,Y(p)+5,String(p),1.4,12,"var(--muted)","end");});
  o+=dr15('M60 104 C90 110 110 118 128 125 C150 134 170 142 182 150 C188 156 192 164 198 172 C230 186 270 192 295 196 C305 200 312 212 320 224 C330 236 350 246 420 256',3,34,OR13,3.6);
  o+=G(14,'<path d="M190 60 V290 M322 60 V290" style="stroke:var(--line);stroke-width:1.4;stroke-dasharray:4 3"/><circle cx="190" cy="'+Y(8.3)+'" r="6" style="fill:'+PP15+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(190,52,"V₁",14.2,15,PP15)+tc12(190,310,"第1中和点",14.4,12,PP15);
  o+=G(32,'<circle cx="322" cy="'+Y(4)+'" r="6" style="fill:'+MO15+';stroke:var(--ink);stroke-width:1.4"/>')+tc12(322,52,"V₂",32.2,15,MO15)+tc12(322,310,"第2中和点",32.4,12,MO15);
  o+=G(48,'<path d="M60 74 H190" style="stroke:'+PP15+';stroke-width:3"/><path d="M190 74 H322" style="stroke:'+MO15+';stroke-width:3"/>')+tc12(125,92,"V₁",48.2,13,PP15)+tc12(256,92,"V₂ − V₁",48.4,13,MO15)+tc12(256,110,"(= V₁ と同じ長さ)",48.6,11.5,"var(--muted)");
  o+=G(9,'<rect x="450" y="52" width="330" height="96" rx="12" class="card" style="stroke:'+PP15+';stroke-width:1.8"/>')+tc12(615,76,"第1中和点 約 pH 8",9.2,15,PP15)+tc12(615,100,"Na₂CO₃ + HCl → NaHCO₃ + NaCl",9.4,14,INK13)+G(12,'<rect x="500" y="114" width="64" height="24" rx="12" style="fill:#E0589A"/><rect x="636" y="114" width="64" height="24" rx="12" style="fill:#fff;stroke:var(--ink);stroke-width:1.4"/>')+tc12(600,131,"→",12.2,16,INK13)+tc12(532,131,"赤",12.2,13,"#fff")+tc12(668,131,"無色",12.4,13,INK13);
  o+=G(28,'<rect x="450" y="158" width="330" height="96" rx="12" class="card" style="stroke:'+MO15+';stroke-width:1.8"/>')+tc12(615,182,"第2中和点 約 pH 4",28.2,15,MO15)+tc12(615,206,"NaHCO₃ + HCl → NaCl + H₂O + CO₂",28.4,13.5,INK13)+G(31,'<rect x="500" y="220" width="64" height="24" rx="12" style="fill:#F2D03B"/><rect x="636" y="220" width="64" height="24" rx="12" style="fill:#E0402F"/>')+tc12(600,237,"→",31.2,16,INK13)+tc12(532,237,"黄",31.2,13,INK13)+tc12(668,237,"赤",31.4,13,"#fff");
  o+=G(53,'<rect x="450" y="266" width="80" height="26" style="fill:'+RD13+'"/><rect x="530" y="266" width="90" height="26" style="fill:'+PP15+'"/><rect x="620" y="266" width="90" height="26" style="fill:'+MO15+'"/>')+tc12(490,284,"NaOH",53.2,12,"#fff")+tc12(575,284,"Na₂CO₃ ①",53.2,12,"#fff")+tc12(665,284,"Na₂CO₃ ②",53.2,12,"#fff")+tc12(540,310,"V₁ までに使う塩酸",53.5,11.5,INK13)+tc12(665,310,"V₂ − V₁",53.5,11.5,INK13);
  return o;}},
/* 逆滴定 */
{d:62,caps:[[0,"アンモニアのような気体や、水に溶けにくい固体は、そのままでは、滴定しにくいことがあります。"],[10,"そこで、物質量のわかっている、過剰の酸にすべて反応させ、残った酸を、塩基の水溶液で滴定します。これを、逆滴定といいます。"],[26,"例として、0.10 mol/L の塩酸 50 mL に、アンモニアを吸収させ、残った塩酸を、0.10 mol/L の水酸化ナトリウム水溶液で滴定すると、20 mL を要しました。"],[44,"酸が出せる H⁺ の物質量は、アンモニアと水酸化ナトリウムが受け取る分の合計に、等しくなります。"],[54,"5.0 = n + 2.0 より、アンモニアは 3.0 mmol です。"]],
 svg:function(){var o="",k;
  o+=fl15(110,66,110,"#EAF4FA",1)+G(1.4,tc12(110,206,"塩酸 0.10 mol/L 50 mL",1.4,13,INK13)+tc12(110,224,"(H⁺ 5.0 mmol)",1.5,12,RD13));
  o+=G(10,tc12(34,70,"NH₃",10,14,"#2F8F5B")+a10(60,84,100,100,10.2,"#2F8F5B",2));
  [0,1.2,2.4].forEach(function(d,i){o+=dot18(50,96+i*6,5,"#7AD0A2",12+d,50,10,2.6,"",0);});
  o+=G(26,a10(180,150,252,150,26,OR13,3)+tc12(216,138,"残った HCl",26.2,12.5,OR13));
  o+=G(26,'<rect x="326" y="34" width="16" height="70" rx="3" style="fill:#fff;stroke:var(--ink);stroke-width:1.8"/><rect x="327.5" y="52" width="13" height="50" style="fill:'+BL13+';opacity:.55"/><path d="M334 104 v10" style="stroke:var(--ink);stroke-width:2"/>')+tc12(334,28,"NaOH 0.10 mol/L",26.4,12.5,BL13)+fl15(334,118,100,"#F4C9C0",26.3,176)+tc12(334,260,"メチルオレンジ(赤 → 黄)",26.6,12,"var(--muted)")+tc12(334,278,"NaOH 20 mL(OH⁻ 2.0 mmol)",27,12,BL13);
  o+=G(44,'<rect x="440" y="40" width="340" height="38" rx="10" style="fill:'+RD13+';fill-opacity:.12;stroke:'+RD13+';stroke-width:1.6"/>')+tc12(610,64,"酸の H⁺ の総量 = 5.0 mmol",44.2,15,RD13);
  o+=G(44.6,'<rect x="440" y="96" width="204" height="38" rx="10" style="fill:#2F8F5B;fill-opacity:.15;stroke:#2F8F5B;stroke-width:1.6"/><rect x="644" y="96" width="136" height="38" rx="10" style="fill:'+BL13+';fill-opacity:.15;stroke:'+BL13+';stroke-width:1.6"/>')+tc12(542,120,"NH₃ n mmol",44.8,14,"#2F8F5B")+tc12(712,120,"NaOH 2.0",45,14,BL13)+tc12(610,150,"= 合計が等しい",45.2,13,"var(--muted)");
  o+=G(54,'<rect x="440" y="170" width="340" height="96" rx="12" class="card"/>')+tc12(610,200,"0.10 × 50 = n + 0.10 × 20",54.2,16,INK13)+tc12(610,226,"5.0 = n + 2.0",54.6,16,INK13)+tc12(610,254,"n = 3.0 mmol(NH₃)",55,18,OR13);
  return o;}}
];
(function(){var at=L15.length-1;L15.splice.apply(L15,[at,0].concat(L15D));addHd2(L15,at,[[0,68,"二段階中和"]]);addHd2(L15,at+1,[[0,62,"逆滴定"]]);})();

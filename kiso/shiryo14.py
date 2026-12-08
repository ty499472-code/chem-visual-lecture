import re
def box(c,big,txt):
    return ('<p class="shn" style="border-left:5px solid %s;background:color-mix(in srgb,%s 10%%,#fff);padding:8px 14px;border-radius:0 10px 10px 0;margin:6px 0 10px"><b style="font-size:1.45em;color:%s;letter-spacing:.12em">%s</b>　%s</p>'%(c,c,c,big,txt))
H=[]
H.append("'<h2 style=\"--c:#14213D;font-size:1.15em;margin:2px 0 4px\">① 強弱ごと</h2>'+")
H.append("'<h4 style=\"--c:#D0453A\">強酸(酸の3強)</h4>'+'%s'+"%box('#D0453A','昇竜拳','<b>昇</b>=硝酸 HNO₃ ・ <b>竜</b>=硫酸 H₂SO₄ ・ <b>拳</b>=塩酸 HCl　→ ほぼ完全に電離する酸はこの3つ'))
H.append('''SHT2("#D0453A",{},["語呂","名称","化学式","価数","電離のようす"],[["昇","硝酸","HNO₃","1","HNO₃ → H⁺ + NO₃⁻"],["竜","硫酸","H₂SO₄","2","H₂SO₄ → 2H⁺ + SO₄²⁻"],["拳","塩酸","HCl","1","HCl → H⁺ + Cl⁻"]],["s","s","s"])+''')
H.append('''\'<h4 style="--c:#D0453A">弱酸</h4>\'+SHT2("#D0453A",{},["","名称","化学式","価数","電離のようす"],[["","酢酸","CH₃COOH","1","CH₃COOH ⇌ CH₃COO⁻ + H⁺"],["","炭酸","H₂CO₃","2","一部だけ電離"],["","シュウ酸","(COOH)₂","2","一部だけ電離"],["","硫化水素","H₂S","2","一部だけ電離"],["","リン酸","H₃PO₄","3","一部だけ電離(中程度)"]],["w","w","w","w","w"])+''')
H.append("'<h4 style=\"--c:#3F7FD0\">強塩基(塩基の4強)</h4>'+'%s'+"%box('#3F7FD0','バカかな','<b>バ</b>=Ba(OH)₂ ・ <b>カ</b>=KOH ・ <b>か</b>=Ca(OH)₂ ・ <b>な</b>=NaOH　→ バリウム・カリウム・カルシウム・ナトリウムの水酸化物'))
H.append('''SHT2("#3F7FD0",{},["語呂","名称","化学式","価数","電離のようす"],[["バ","水酸化バリウム","Ba(OH)₂","2","Ba(OH)₂ → Ba²⁺ + 2OH⁻"],["カ","水酸化カリウム","KOH","1","KOH → K⁺ + OH⁻"],["か","水酸化カルシウム","Ca(OH)₂","2","Ca(OH)₂ → Ca²⁺ + 2OH⁻"],["な","水酸化ナトリウム","NaOH","1","NaOH → Na⁺ + OH⁻"]],["s","s","s","s"])+''')
H.append('''\'<h4 style="--c:#3F7FD0">弱塩基</h4>\'+SHT2("#3F7FD0",{},["","名称","化学式","価数","電離のようす"],[["","アンモニア","NH₃","1","NH₃ + H₂O ⇌ NH₄⁺ + OH⁻"],["","水酸化マグネシウム","Mg(OH)₂","2","水に溶けにくい"],["","水酸化銅(Ⅱ)","Cu(OH)₂","2","水に溶けにくい"],["","水酸化鉄(Ⅲ)","Fe(OH)₃","3","水に溶けにくい"]],["w","w","w","w"])+''')
H.append("""'<h2 style="--c:#14213D;font-size:1.15em;margin:18px 0 4px">② 価数ごと</h2>'+""")
H.append('''SHT2("#14213D",{},["価数","強酸","弱酸","強塩基","弱塩基"],[["1価","HCl(塩酸)<br>HNO₃(硝酸)","CH₃COOH(酢酸)","NaOH<br>KOH","NH₃(アンモニア)"],["2価","H₂SO₄(硫酸)","H₂CO₃(炭酸)<br>(COOH)₂(シュウ酸)<br>H₂S(硫化水素)","Ca(OH)₂<br>Ba(OH)₂","Mg(OH)₂<br>Cu(OH)₂"],["3価","―","H₃PO₄(リン酸)","―","Fe(OH)₃"]],["","",""])+''')
H.append("""'<p class="shn">強い = 電離度が 1 に近い(ほぼ完全に電離)。価数 = 1 分子が出せる H⁺ の数、または受け取れる H⁺ の数(OH⁻ の数)。<b>強弱と価数は別のこと</b>(例: 硫酸は強酸で2価、酢酸は弱酸で1価)。</p>'""")
new='{t:"酸・塩基の強弱と価数",sub:"第14回で紹介",\n html:'+'\n  '.join(H)+'},\n'
for f in ['/home/claude/chem-all.html','web/content/kiso.js']:
    t=open(f,encoding='utf-8').read()
    a=t.index('{t:"酸・塩基の強弱と価数",sub:"第14回で紹介",')
    b=t.index('{t:"指示薬の変色域と色"',a)
    t=t[:a]+new+t[b:]
    open(f,'w',encoding='utf-8').write(t);print(f)

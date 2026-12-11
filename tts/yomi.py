# 字幕の文を VOICEVOX が正しく読める形(読み)に直す
import re,json,sys
RULES=[
 (r'ΔH','デルタエイチ'),(r'J/\(g\s*[·・]\s*K\)','ジュール毎グラム毎ケルビン'),(r'kJ/mol','キロジュール毎モル'),
 (r'CO₂','シーオーツー'),(r'H₂O','エイチツーオー'),(r'O₂','オーツー'),(r'H₂','エイチツー'),(r'NH₄NO₃','硝酸アンモニウム'),(r'NaOH','水酸化ナトリウム'),(r'HCl','塩化水素'),(r'Cl₂','シーエルツー'),(r'CH₄','メタン'),(r'C₂H₄','エチレン'),
 (r'(?<=[\d\s])kJ','キロジュール'),(r'(?<=[\d\s])mL','ミリリットル'),(r'(?<=[\d\s])mol','モル'),(r'(?<=[\d\s])g(?![a-z])','グラム'),(r'(?<=[\d\s])K(?![a-zA-Z])','ケルビン'),(r'(?<=[\d\s])J(?![a-zA-Z])','ジュール'),
 (r'×\s*10³','かける10の3乗'),(r'×\s*10²','かける10の2乗'),(r'10³','10の3乗'),(r'10²','10の2乗'),(r'\bJ\b','ジュール'),(r'=','イコール'),(r'×','かける'),(r'−','マイナス'),(r'\bC\b','シー'),(r'\bQ\b','キュー'),(r'\bH\b','エイチ'),
]
def yomi(s):
    for a,b in RULES:s=re.sub(a,b,s)
    return re.sub(r'\s+',' ',s).strip()
if __name__=='__main__':
    d=json.load(open(sys.argv[1]))
    for x in d:x['yomi']=yomi(x['text'])
    json.dump(d,open(sys.argv[1],'w'),ensure_ascii=False,indent=1)
    for x in d:
        if x['yomi']!=x['text']:print(x['id'],x['yomi'])

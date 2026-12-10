"""Web版(web/public/index.html + web/content/*.pack)から、Firebase なしで動く同梱用ファイルを ios/ChemVisual/Web/ に作る。
使い方: python3 build_bundle.py [pdf-lib.min.js のパス]"""
import json, re, shutil, sys, pathlib
R = pathlib.Path(__file__).resolve().parent
W = R.parent / "web"
OUT = R / "ChemVisual" / "Web"
OUT.mkdir(parents=True, exist_ok=True)

h = (W / "public" / "index.html").read_text(encoding="utf8")
h = re.sub(r'<script src="https://www\.gstatic\.com/firebasejs/[^"]+"></script>', "", h)
h = h.replace('<script src="config.js"></script>', '<script src="shim.js"></script><script src="packs.js"></script>')
h = re.sub(r'https://cdn\.jsdelivr\.net/npm/pdf-lib@1\.17\.1/dist/pdf-lib\.min\.js', "pdf-lib.min.js", h)
# 無料は「化学基礎 第1回」だけ。それ以外の回・教材・挑戦問題は、購入前なら購入画面(アプリ側)を出す
def patch(old, new):
    global h
    assert h.count(old) == 1, old
    h = h.replace(old, new)
PAY = 'if(!window.__PAID){window.__paywall();return;}'
patch('function openPage(i,auto){', 'function openPage(i,auto){if(!window.__PAID&&!(BK&&BK.id==="kiso"&&PAGES[i]&&PAGES[i].tag===1)){window.__paywall();return;}')
patch('function showKyozai(){', 'function showKyozai(){' + PAY)
patch('function openCh(i){', 'function openCh(i){' + PAY)
assert "shim.js" in h, "config.js のタグが見つかりません"
h = '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + h   # 文字コードの指定(WebView が file で読むと推測を誤り文字化けする)
(OUT / "index.html").write_text(h, encoding="utf8")

packs = {n: (W / "content" / f"{n}.pack").read_text(encoding="utf8") for n in ["kiso", "riron", "yuki", "muki"] if (W / "content" / f"{n}.pack").exists()}
(OUT / "packs.js").write_text("window.__PK=" + json.dumps(packs) + ";", encoding="utf8")
(OUT / "kyozai.js").write_text("window.__KZ=" + (W / "content" / "kyozai.pack").read_text(encoding="utf8") + ";", encoding="utf8")
shutil.copy(R / "shim.js", OUT / "shim.js")
if len(sys.argv) > 1: shutil.copy(sys.argv[1], OUT / "pdf-lib.min.js")
print({p.name: p.stat().st_size for p in OUT.iterdir()})

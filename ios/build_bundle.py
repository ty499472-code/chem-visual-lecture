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
assert "shim.js" in h, "config.js のタグが見つかりません"
(OUT / "index.html").write_text(h, encoding="utf8")

packs = {n: (W / "content" / f"{n}.pack").read_text(encoding="utf8") for n in ["kiso", "riron", "yuki", "muki"] if (W / "content" / f"{n}.pack").exists()}
(OUT / "packs.js").write_text("window.__PK=" + json.dumps(packs) + ";", encoding="utf8")
(OUT / "kyozai.js").write_text("window.__KZ=" + (W / "content" / "kyozai.pack").read_text(encoding="utf8") + ";", encoding="utf8")
shutil.copy(R / "shim.js", OUT / "shim.js")
if len(sys.argv) > 1: shutil.copy(sys.argv[1], OUT / "pdf-lib.min.js")
print({p.name: p.stat().st_size for p in OUT.iterdir()})

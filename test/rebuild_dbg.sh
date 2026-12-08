#!/bin/bash
python3 - <<'P'
s=open('/home/claude/chem-all.html',encoding='utf8').read()
k='var sv=null;try{sv=localStorage.getItem("chem-book")'
assert k in s
i=s.rindex(k);s=s[:i]+'window.__kz={BOOKS:BOOKS,CH_K:CH_K,kReal:kReal,spin:function(t){M3D&&spin3d(t)},CHAL:(typeof CHAL!=="undefined"?CHAL:null)};'+s[i:]
open('/home/claude/chem-dbg.html','w',encoding='utf8').write(s)
P

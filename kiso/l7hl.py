# 第7回 4 同族元素: 話している内容に合わせて、該当する族・カードを強調する(何度でも実行可)
import re
f='/home/claude/chem-visual-lecture/web/content/kiso.js'
s=open(f,encoding='utf-8').read()
a=s.index('/* 4 同族元素 */')
b=s.index('/* 5 原子半径',a)
blk=s[a:b]
i0=blk.index('  o+=tblTint(12,function(g,s){return (g===1&&s!=="H")?C7.alk:0;});') if '  o+=tblTint(12,function(g,s){return (g===1' in blk else blk.index('/*HL7*/')
i1=blk.index('  return o;}},',i0)
NEW=r'''/*HL7*/
  var GR=[[12,24,function(g,s){return g===1&&s!=="H";},C7.alk,"#E8793B","アルカリ金属","1族","価電子 1個","→ 1価の陽イオンになりやすい","Na → Na⁺ + e⁻",1],
          [24,38,function(g,s){return g===2;},C7.ear,"#C98E12","アルカリ土類金属","2族","価電子 2個","→ 2価の陽イオンになりやすい","Mg → Mg²⁺ + 2e⁻",2],
          [38,48,function(g,s){return g===17;},C7.hal,"#3F7FD0","ハロゲン","17族","価電子 7個","→ 1価の陰イオンになりやすい","Cl + e⁻ → Cl⁻",17],
          [48,60,function(g,s){return g===18;},C7.nob,"#7B5CC4","貴ガス","18族","価電子 0","ほかの原子と結びつきにくい","安定な元素",18]];
  function tn(pred,col,op,d){var r="";T7.forEach(function(row,pi){row.forEach(function(c){if(!pred(c[0],c[1],pi+1))return;r+='<rect x="'+tx7(c[0])+'" y="'+ty7(pi+1)+'" width="38" height="31" style="fill:'+col+';fill-opacity:'+op+'"/>';});});return G(d,r);}
  function outl(pred,col,d){var r="";T7.forEach(function(row,pi){row.forEach(function(c){if(!pred(c[0],c[1],pi+1))return;r+='<rect x="'+(tx7(c[0])-1.5)+'" y="'+(ty7(pi+1)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:'+col+';stroke-width:3.2"/>';});});return G(d,'<g class="hpul" style="--d:0s">'+r+'</g>');}
  /* 導入: 縦の列(族)をひとつずつ見せる */
  var intro="";
  GR.forEach(function(g,k){var t=3+k*2.2;intro+=tn(g[2],g[4],.5,t);});
  intro+=tt(372,92,"同じ族(縦の列)は",1,20,"nm")+tt(372,120,"価電子の数が同じ → 性質が似ている",1.6,20,"hv")+tt(372,150,"特別な名前がついた族",9,16,"cl");
  o+=ko(12,intro);
  GR.forEach(function(g,k){
    var s0=g[0],e0=g[1],last=(k===GR.length-1),gx=tx7(g[10])+19,
        anc="middle",lx=372;
    var L=tn(g[2],g[4],.55,s0)+outl(g[2],g[4],s0);
    L+=tt(372,78,g[5]+"("+g[6]+")",s0+.2,22,"hv")+tt(372,114,g[7],s0+5,30,"hv")+tt(372,138,g[8],s0+8,18,"nm");
    if(g[10]===18)L+=tt(372,156,g[9],s0+10,15,"cl");else if(g[10]!==2)L+=tt(372,156,g[9],s0+11,15,"cl");
    if(g[10]===2){
      L+=G(s0+9.5,'<rect x="'+(tx7(2)-1.5)+'" y="'+(ty7(2)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:var(--muted);stroke-width:2.4;stroke-dasharray:5 4"/><rect x="'+(tx7(2)-1.5)+'" y="'+(ty7(3)-1.5)+'" width="41" height="34" rx="5" style="fill:none;stroke:var(--muted);stroke-width:2.4;stroke-dasharray:5 4"/>');
      L+=tt(372,156,"Be・Mg は入れないこともある",s0+9.5,15,"hv");}
    o+=last?L:ko(e0,L);
    if(!last)o+=tn(g[2],g[4],.32,e0);
  });
  o+=tblText(.3);
  var K=[[12,"アルカリ金属","価電子1 → 1価の陽イオン"],[24,"アルカリ土類金属","価電子2 → 2価の陽イオン"],[38,"ハロゲン","価電子7 → 1価の陰イオン"],[48,"貴ガス","価電子0 → 安定"]];
  K.forEach(function(k,i){var x=60+i*178,g=GR[i];o+=G(k[0],'<rect x="'+x+'" y="294" width="170" height="40" rx="8" style="fill:var(--surface);stroke:var(--line,#c9d3d0);stroke-width:1.4"/>')+tt(x+85,311,k[1],k[0]+.2,15,"nm")+tt(x+85,328,k[2],k[0]+.4,12,"cl");
    var H=G(k[0],'<g class="hpul" style="--d:0s"><rect x="'+(x-2)+'" y="292" width="174" height="44" rx="9" style="fill:'+g[3]+';fill-opacity:.35;stroke:'+g[4]+';stroke-width:3.2"/></g>');
    o+=(i===K.length-1)?H:ko(g[1],H);});
'''
blk=blk[:i0]+NEW+blk[i1:]
s=s[:a]+blk+s[b:]
open(f,'w',encoding='utf-8').write(s)
print('ok')

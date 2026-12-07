# 第1回補足(加熱曲線)の気体: 壁で跳ね返りながら飛びまわる動きに(温度が上がるほど速く)
R='/home/claude/chem-visual-lecture/'
OLD="o+=set(gas,51,55,14,.17)+set(gas,55,59,19,.13)+set(gas,59,0,24,.1);"
NEW=r'''(function(){var X0=BX+3,X1=BX+BW-3,Y0=BY+3,Y1=BY+BH-3,rr2=19,seg=[[51,55,1],[55,59,1.5],[59,0,2.1]],pos=gas.map(function(p){return [p[0],p[1]];}),ELP=0;
    seg.forEach(function(sg,k){var q="";
      pos.forEach(function(p,i){var vx=(80+((i*37)%55))*sg[2],vy=(70+((i*53)%60))*sg[2],mx=i%2,my=(i%3)==0,sx=mx?X0+X1-p[0]:p[0],sy=my?Y0+Y1-p[1]:p[1],
        inner=mol("H2O",0,0,.85,0,gas[i][2]),b=bncG(X0,Y0,X1,Y1,rr2,sg[0],vx,vy,sx,sy,inner);
        q+='<g transform="translate('+(mx?X0+X1:0)+' '+(my?Y0+Y1:0)+') scale('+(mx?-1:1)+' '+(my?-1:1)+')">'+b+'</g>';});
      o+=sg[1]?ko(sg[1],q):q;
      if(sg[1]){var T=sg[1]-sg[0];pos=pos.map(function(p,i){var vx=(80+((i*37)%55))*sg[2],vy=(70+((i*53)%60))*sg[2],mx=i%2,my=(i%3)==0,sx=mx?X0+X1-p[0]:p[0],sy=my?Y0+Y1-p[1]:p[1],nx=bpos(X0,X1,rr2,vx,sx,T),ny=bpos(Y0,Y1,rr2,vy,sy,T);return [mx?X0+X1-nx:nx,my?Y0+Y1-ny:ny];});}});})();'''
for p in ('/home/claude/chem-all.html',R+'web/content/kiso.js'):
    s=open(p,encoding='utf8').read()
    if OLD in s:
        assert s.count(OLD)==1
        s=s.replace(OLD,NEW);open(p,'w',encoding='utf8').write(s);print('patched',p)
    else: print('skip',p,'(NEW' ,NEW[:30] in s,')')

module.exports=function(k){k=String(k);if(k==='補2')return 2;if(k==='補3')return 4;if(k==='補5')return 7;k=+k;if(k<=2)return k-1;if(k===3)return 3;if(k<=5)return k+1;return k+2;};

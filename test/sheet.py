import sys,glob,re
from PIL import Image
K,n=sys.argv[1],sys.argv[2]
fs=sorted(glob.glob(f'rv_{K}_{n}_*.png'),key=lambda f:int(re.search(r'_(\d+)\.png',f).group(1)))
ims=[Image.open(f).convert('RGB') for f in fs];w,h=ims[0].size;s=.42;W=int(w*s);H=int(h*s)
cols=3;rows=(len(ims)+cols-1)//cols
big=Image.new('RGB',(W*cols,H*rows),'white')
for k,i in enumerate(ims):big.paste(i.resize((W,H)),((k%cols)*W,(k//cols)*H))
big.save(f'sheet_{K}_{n}.png')

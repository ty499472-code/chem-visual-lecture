import glob
d='/home/claude/kiso/'
r=lambda f:open(d+f).read()
tail=r('part_tail.js')
tail=tail.replace('<h1>有機化学</h1>','<h1>化学基礎</h1>').replace('動く図で、炭素の手の数から反応の見通しまで。','動く図で、原子の構造から酸化還元まで。').replace('全5章 ・ ','全'+'3章 ・ ').replace('organic-ed','kiso-ed').replace('制作中の試作版です。','制作中です。')
lessons=''.join(open(f).read() for f in sorted(glob.glob(d+'part_l[0-9]*.js')))
kws=''.join(open(f).read() for f in sorted(glob.glob(d+'part_kw*.js')))
vids=open(d+'vids.txt').read()
out=r('part_head.html')+r('part_front.js')+r('part_helpers.js')+r('part_common.js')+lessons+vids+kws+tail
open('/home/claude/chem-kiso.html','w').write(out)

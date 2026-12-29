import sys
from PIL import Image
W=Image.new('RGB',(2000,2000))
for i,(b,v) in enumerate([('winter','rot'),('fruehling','blau'),('abend','star'),('feld','buss')]):
    B=Image.open(f'/tmp/p/bg-{b}.png').convert('RGBA');B.alpha_composite(Image.open(f'/tmp/p/s-{v}.png').convert('RGBA'));W.paste(B.convert('RGB'),(i%2*1000,i//2*1000))
W.save('/tmp/p/szenen.png')

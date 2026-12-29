from PIL import Image,ImageDraw,ImageFont
import sys; sys.path.insert(0,'/tmp/p'); import bg
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
A=[('rotkehlchen','Rotkehlchen'),('blaumeise','Blaumeise'),('star','Star'),('maeusebussard','Mäusebussard')]
for pre,aus in(('','vorher-nachher'),('k','vorher-nachher-kopf')):
    W=Image.new('RGB',(2800,1400))
    for r,(p,t) in enumerate((('a','Heute'),('n','Idee'))):
        for i,(id,n) in enumerate(A):
            B=bg.bg(700,700,[(0,'#b9c9cc'),(1,'#a9bba8')],[],1).convert('RGBA');B.alpha_composite(Image.open(f'/tmp/p/{p}{pre}-{id}.png').convert('RGBA'))
            d=ImageDraw.Draw(B);d.text((24,20),f'{t}',font=F(30),fill='#1d2b2f');d.text((24,58),n,font=F(20),fill='#40524f');W.paste(B.convert('RGB'),(i*700,r*700))
    W.save(f'/tmp/p/{aus}.png')

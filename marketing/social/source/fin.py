import sys,glob,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
OUT='/tmp/w/out/';os.makedirs(OUT,exist_ok=True)
LB=Image.open('/tmp/w/f/logoa.png').convert('RGBA')
LS=Image.open('/home/user/nxtlevelscreening/public/logo.png').convert('RGBA')
_a=np.asarray(LS).astype(float);_l=_a[...,:3].max(-1,keepdims=True);_k=np.clip((150-_l)/150,0,1);_a[...,:3]=_a[...,:3]*(1-_k)+np.array([120,150,190])*_k;LS=Image.fromarray(_a.astype('uint8'),'RGBA')
def logo(im,h):im=im.crop(im.getchannel('A').getbbox());return im.resize((int(im.width*h/im.height),h),Image.LANCZOS)
F=lambda w,s:ImageFont.truetype(f'/tmp/w/f/dm{w}.ttf',s)
def finish(f):
    k=os.path.basename(f)[:-4];im=Image.open(f).convert('RGB');W,H=im.size;bz=k[0];l=k.endswith('_l');bar=104 if l else 150
    a=np.asarray(im).astype(float);y=np.arange(H)[:,None,None];g=np.clip((y-(H-bar*1.7))/(bar*.9),0,1)*.94;a=a*(1-g)+np.array([4,7,14])*g;im=Image.fromarray(a.astype('uint8'))
    d=ImageDraw.Draw(im);lg=logo(LB if bz=='b' else LS,60 if l else 84);cy=H-bar//2-(4 if l else 10);im.paste(lg,(56,cy-lg.height//2),lg)
    if bz=='b':big='nxtlevelbuilds.com' if l else '(386) 316-4008';sm='Daytona Beach web design' if l else 'Call Cory  |  nxtlevelbuilds.com'
    else:big='nxtlevelscreening.com' if l else '(386) 259-0178';sm='Volusia County screen repair' if l else 'Call or text  |  nxtlevelscreening.com'
    fb,fs=F(700,34 if l else 46),F(500,20 if l else 25)
    d.text((W-56,cy-2),big,font=fb,fill='white',anchor='rs');d.text((W-56,cy+(10 if l else 12)),sm,font=fs,fill=(168,188,222),anchor='rt')
    im.save(OUT+k+'.jpg',quality=92,subsampling=0)
for f in sys.argv[1:]:finish(f)

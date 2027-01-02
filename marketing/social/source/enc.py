import sys,glob,subprocess
from PIL import Image,ImageDraw,ImageFont
sys.argv,av=sys.argv[:1],sys.argv
from fin import LB,LS,logo,F
k,out,wav=av[1:4];b=k=='b';lg=logo(LB if b else LS,92)
big='(386) 316-4008' if b else '(386) 259-0178';sm='nxtlevelbuilds.com' if b else 'Free quotes, Volusia County'
ov=Image.new('RGBA',(1080,130));d=ImageDraw.Draw(ov);w=max(d.textlength(big,F(700,58)),d.textlength(sm,F(500,30)));x0=int((1080-lg.width-40-w)/2)
ov.paste(lg,(x0,15),lg);x=x0+lg.width+40;d.text((x,62),big,font=F(700,58),fill='white',anchor='ls');d.text((x,76),sm,font=F(500,30),fill=(178,198,230),anchor='lt')
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-i',wav,'-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
L=sorted(glob.glob(f'rf_{k}/*.png'));assert len(L)==168,len(L)
for i,f in enumerate(L):
    m=Image.open(f).convert('RGB').resize((1080,1920),Image.LANCZOS);a=min(max((i-104)/12,0),1)
    if a>0:o=ov.copy();o.putalpha(ov.getchannel('A').point(lambda v:int(v*a)));m.paste(o,(0,int(612+(1-a)*24)),o)
    p.stdin.write(m.tobytes())
p.stdin.close();print(p.wait())

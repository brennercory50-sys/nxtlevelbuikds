import sys,json;sys.path.insert(0,'/tmp/w')
from lib import *
import os
from PIL import Image
R='/home/user/nxtlevelbuikds/public/images/';P='/tmp/w/p/';OUT='/tmp/w/r/';os.makedirs(OUT,exist_ok=True)
DET=R+'work/detailing-home.webp';BM='/tmp/w/bld_m.png';SD='/tmp/w/scr_d2.png';CO='/tmp/w/cory_c.jpg'
def crop(src,ar,cy=.5,cx=.5,out=None):
    i=Image.open(src).convert('RGB');w,h=i.size
    if w/h>ar:nw=int(h*ar);x=int((w-nw)*cx);i=i.crop((x,0,x+nw,h))
    else:nh=int(w/ar);y=int((h-nh)*cy);i=i.crop((0,y,w,y+nh))
    o=f'/tmp/w/c_{os.path.basename(src)}_{ar:.2f}_{cy}.png';i.save(o);return o
# each: lines (text, style c|b), object
S={
'b02':dict(l=[('WOULD YOU','c'),('CALL YOU?','b')],o=('phone',BM)),
'b03':dict(l=[('REAL BUSINESS.','c'),('REAL WEBSITE.','b')],o=('phone',DET)),
'b04':dict(l=[('TIME FOR','c'),('A NEW SITE?','b')],o=('slabs',['SLOW ON A PHONE','NO CALL BUTTON','YOU CANNOT EDIT IT'])),
'b05':dict(l=[('ONE PRICE.','c'),('BEFORE WE START.','b')],o=('slabs',['WE TALK','YOU GET A PRICE','THEN I BUILD'])),
'b06':dict(l=[('WHAT HOMEOWNERS','c'),('LOOK FOR FIRST','b')],o=('slabs',['A PHONE NUMBER','PHOTOS OF YOUR WORK','THE TOWNS YOU COVER'])),
'b07':dict(l=[('YOU TALK','c'),('TO ME.','b')],o=('photo',CO,.8,.3)),
'b08':dict(l=[('MISSED CALL?','c'),('THEY CALL THE NEXT GUY.','b')],o=('phone','/tmp/w/missed.png')),
'b09':dict(l=[('I BUILT THIS FOR','c'),('MY OWN COMPANY','b')],o=('monitor',SD)),
'b10':dict(l=[('FREE','c'),('WEBSITE CHECK','b')],o=('monitor','/tmp/w/bld_d.png')),
'b01':dict(l=[('MAKE IT EASY','c'),('TO CALL YOU','b')],o=('phone','/tmp/w/scr_m2.png')),
's01':dict(l=[('WHEN DID YOU','c'),('LAST LOOK UP?','b')],o=('photo',P+'08.jpg',1.0,.4)),
's02':dict(l=[('18/14 OR 20/20?','c'),('PICK THE RIGHT MESH','b')],o=('mesh',)),
's03':dict(l=[('MAKE IT A PLACE','c'),('TO UNWIND','b')],o=('photo',P+'07.jpg',1.0,.35)),
's04':dict(l=[('ONE BAD PANEL?','c'),('FIX ONE PANEL.','b')],o=('photo',P+'10.jpg',1.0,.55)),
's05':dict(l=[('A PATIO YOU','c'),('ACTUALLY USE','b')],o=('photo',P+'11.jpg',1.3,.5)),
's06':dict(l=[('3 THINGS FOR','c'),('A FAST QUOTE','b')],o=('slabs',['A PHOTO','YOUR TOWN','WHAT IS WRONG'])),
's07':dict(l=[('MOST RESCREENS','c'),('DONE IN A DAY','b')],o=('photo',P+'06.jpg',1.0,.45)),
's08':dict(l=[('SCREEN DOOR','c'),('DRAGGING?','b')],o=('photo',P+'door.jpg',.86,.38)),
's09':dict(l=[('REPAIR IT','c'),('OR RESCREEN IT?','b')],o=('photo',P+'02.jpg',1.0,.3)),
's10':dict(l=[('SEE A TEAR?','c'),('TEXT US A PHOTO','b')],o=('photo',P+'03.jpg',1.35,.5)),
}
def fit(s,style,width,maxsize,loc,align='CENTER'):
    m=chrome() if style=='c' else blue();o=text(s,1,loc,m,align=align,extr=.11,bev=.009);bpy.context.view_layer.update();w=o.dimensions.x
    k=min(maxsize,width/w);o.scale=(k,k,k);return k
def slabs(items,w):
    e=bpy.data.objects.new('sl',None);bpy.context.collection.objects.link(e);m=mat('slab',(.02,.028,.045),.6,.28,coat=1)
    for i,t in enumerate(items):
        z=(len(items)-1)/2*1.05-i*1.05
        b=rbox(w,.86,.22,.12,m,bevel=.02);b.parent=e;b.rotation_euler=(math.pi/2,0,0);b.location=(0,0,z)
        n=text(str(i+1),.68,(-w/2+.42,-.14,z-.235),blue(),extr=.06);n.parent=e
        o=text(t,.5,(-w/2+.95,-.14,z-.17),chrome(),align='LEFT',extr=.05,bev=.01);o.parent=e;bpy.context.view_layer.update()
        if o.dimensions.x>w-1.25:k=(w-1.25)/o.dimensions.x;o.scale=(k,k,k)
        g=tube((0,-.06,z-.47),w*.94,(.03,.25,1),9,r=.012);g.parent=e
    return e
def mesh():
    e=bpy.data.objects.new('me',None);bpy.context.collection.objects.link(e);al=mat('al',(.6,.63,.68),1,.25);fib=mat('fib',(.20,.22,.25),.3,.4)
    for side,(nx,nz,lab) in enumerate(((18,14,'18/14'),(20,20,'20/20'))):
        cx=-1.25 if side==0 else 1.25;s=2.1
        for(a,b,x,z)in((s+.24,.12,cx,s/2+.06),(s+.24,.12,cx,-s/2-.06),(.12,s,cx-s/2-.06,0),(.12,s,cx+s/2+.06,0)):
            q=rbox(a,b,.16,.02,al,bevel=.01,seg=3);q.parent=e;q.rotation_euler=(math.pi/2,0,0);q.location=(x,0,z)
        for n,vert in((nx,1),(nz,0)):
            for i in range(n):
                p=-s/2+s*(i+.5)/n;c=tube((0,0,0),s,(0,0,0),0,r=.017);c.data.materials[0]=fib;c.parent=e
                c.location=(cx+p,0,0) if vert else (cx,0.01,p)
                if vert:c.rotation_euler=(0,math.pi/2,0)
        g=screen(s,s,.01,mat('glow',(0,0,0),0,1,(.004,.03,.16),1));g.parent=e;g.rotation_euler=(math.pi/2,0,0);g.location=(cx,.5,0)
        t=text(lab,.5,(cx,-.1,-s/2-.62),chrome(),extr=.08);t.parent=e
    return e
def scene(k,lay,samples,pct):
    d=S[k];W,H={'p':(1080,1350),'l':(1200,900)}[lay];reset(W,H,samples);chromeworld();backdrop(tone=k[0]);studio(.55);floor(0,.07)
    o=d['o'];kind=o[0]
    if lay=='p':
        tw=6.0;tx=0;al='CENTER';top=7.95;maxs=1.7;L=d['l']
    else:tw=5.3 if kind=='phone' else 4.3;tx=-4.75;al='LEFT';maxs=2.1;L=d.get('ll',d['l'])
    obs=[]
    for t,st in L:
        kk=fit(t,st,tw,maxs,(tx,0.6,0),al);obs.append((bpy.context.collection.objects[-1],kk*.70))
    gap=.24;H0=sum(h for _,h in obs)+gap*(len(obs)-1);z=top if lay=='p' else 2.95+H0/2
    for ob,h in obs:z-=h;ob.location.z=z;z-=gap
    avail=z-.2 if lay=='p' else 4.7
    if kind=='phone':
        h=min(avail,4.9) if lay=='p' else 4.5;e=phone(o[1],h);e.rotation_euler=(0,0,math.radians(-20 if lay=='p' else -17));e.location=(0.0 if lay=='p' else 2.6,-.5,h/2+.06)
    elif kind=='monitor':
        w=5.2 if lay=='p' else 4.6;e=monitor(o[1],w);e.location=(0 if lay=='p' else 2.35,-.3,w*.3125+.95);e.rotation_euler=(0,0,math.radians(-9 if lay=='p' else -12))
    elif kind=='photo':
        ar=o[2]
        if lay=='p':h=min(avail-.1,5.3/ar)
        else:h=min(4.1,4.4/ar)
        w=h*ar;e=frame3d(crop(o[1],ar,o[3]),w,h);e.location=(0 if lay=='p' else 2.4,0,h/2+.2);e.rotation_euler=(0,0,math.radians(-7 if lay=='p' else -13))
    elif kind=='slabs':
        w=5.0 if lay=='p' else 4.5;e=slabs(o[1],w);e.scale=(1.18 if lay=='p' else .95,)*3;e.location=(0 if lay=='p' else 2.35,0,2.3);e.rotation_euler=(0,0,math.radians(-8 if lay=='p' else -12))
    elif kind=='mesh':
        e=mesh();e.location=(0 if lay=='p' else 2.6,0,2.35 if lay=='l' else 3.1);e.scale=(1.3,)*3;e.rotation_euler=(0,0,math.radians(-6 if lay=='p' else -10))
        if lay=='l':e.scale=(.9,)*3
    if lay=='l' : pass
    area((0,-7,5),(0,0,3),3,160,(1,1,1),1.5)
    tube((0,4.2,.05),30,(.04,.28,1),10,r=.035)
    if lay=='p':cam((0,-17.5,3.5),(0,0,3.78),83)
    else:cam((0,-15,2.9),(0,0,2.72),54)
    render(OUT+f'{k}_{lay}.png',pct)
LL={'b03':[('REAL','c'),('BUSINESS.','c'),('REAL WEBSITE.','b')],'b05':[('ONE PRICE.','c'),('BEFORE','b'),('WE START.','b')],'b06':[('WHAT','c'),('HOMEOWNERS','c'),('LOOK FOR','b')],'b08':[('MISSED','c'),('CALL?','c'),('TEXT BACK.','b')],'b09':[('BUILT FOR','c'),('MY OWN','b'),('COMPANY','b')],'b10':[('FREE','c'),('WEBSITE','b'),('CHECK','b')],'s01':[('WHEN DID','c'),('YOU LAST','c'),('LOOK UP?','b')],'s02':[('18/14','c'),('OR 20/20?','b')],'s03':[('MAKE IT','c'),('A PLACE','c'),('TO UNWIND','b')],'s04':[('ONE BAD','c'),('PANEL?','c'),('FIX ONE.','b')],'s05':[('A PATIO','c'),('YOU','b'),('ACTUALLY USE','b')],'s06':[('3 THINGS','c'),('FOR A FAST','b'),('QUOTE','b')],'s07':[('MOST','c'),('RESCREENS:','c'),('ONE DAY','b')],'s08':[('SCREEN','c'),('DOOR','c'),('DRAGGING?','b')],'s09':[('REPAIR IT','c'),('OR','b'),('RESCREEN?','b')],'s10':[('SEE A','c'),('TEAR?','c'),('SEND A PHOTO','b')]}
for q,w in LL.items():S[q]['ll']=w
if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
    ks,lays,samples,pct=a[0].split(','),a[1],int(a[2]),int(a[3])
    for k in (S if ks==['all'] else ks):
        for l in lays:scene(k,l,samples,pct)

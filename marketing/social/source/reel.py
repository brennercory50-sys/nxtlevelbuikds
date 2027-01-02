import sys;sys.path.insert(0,'/tmp/w')
from lib import *
import os
which,a,b,step,pct=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
N=168;OUT=f'/tmp/w/rf_{which}/';os.makedirs(OUT,exist_ok=True)
reset(1080,1920,20);chromeworld();backdrop(tone=which);studio(.55);floor(0,.07)
def T(s,st,w,z):
    o=text(s,1,(0,.6,z),chrome() if st=='c' else blue(),extr=.11,bev=.009);bpy.context.view_layer.update();k=w/o.dimensions.x;o.scale=(k,)*3;o['k']=k;o['z']=z;return o
ease=lambda x:1-(1-min(max(x,0),1))**3
if which=='b':
    e=phone('/tmp/w/vf/0001.png',5.2);L=[T('YOUR WORK','c',4.9,8.75),T('IS GOOD.','c',4.0,7.35),T('DOES YOUR SITE','b',4.9,8.6),T('SHOW IT?','b',4.4,7.2)]
    im=[i for i in bpy.data.images if i.name.startswith('0001')]
else:
    P='/tmp/w/p/';e=[frame3d(P+'06.jpg',3.9,5.2),frame3d(P+'10.jpg',3.99,5.2),frame3d(P+'08.jpg',3.99,5.2)]
    L=[T('HOW LONG DOES','c',4.9,8.75),T('A RESCREEN TAKE?','c',4.9,7.55),T('MOST ARE DONE','b',4.9,8.75),T('IN A DAY','b',4.6,7.25)]
area((0,-7,6),(0,0,4),3,200,(1,1,1),1.5).visible_glossy=False;tube((0,4.2,.05),30,(.04,.28,1),10,r=.035)
c=cam((0,-20,4.6),(0,0,4.75),100)
def show(o,f,i,out):
    x=ease((f-i)/16)*(1-ease((f-out)/8) if out else 1);o.hide_render=x<.01;o.scale=(o['k']*max(x,.001),)*3 if False else (o['k'],)*3
    o.location.y=.6-(1-x)*0+(1-x)*6;o.location.z=o['z']+(1-x)*.8;o.rotation_euler=(math.pi/2-(1-x)*1.3,0,0)
for f in range(a,b,step):
    p=f/N
    c.location=(math.sin(p*2.2-1.1)*2.2,-20.5+ease(p)*2.2,4.5);c.rotation_euler=(Vector((0,0,4.35))-c.location).to_track_quat('-Z','Y').to_euler()
    show(L[0],f,-20 if which=='b' else -20,70);show(L[1],f,-12,74);show(L[2],f,80,None);show(L[3],f,92,None)
    if which=='b':
        e.location=(0,-.5,2.85+math.sin(p*6.28)*.05);e.rotation_euler=(0,0,math.radians(-62+ease(p*1.6)*52+math.sin(p*5)*4))
        for i in im:i.filepath=f'/tmp/w/vf/{min(204,f+20):04d}.png';i.reload()
    else:
        for j,q in enumerate(e):
            s0=j*56;x=ease((f-s0)/18) if j else 1;y=ease((f-s0-56)/18) if j<2 else 0
            q.location=(7.5*(1-x)-7.5*y,(1-x)*2+y*2,2.85);q.rotation_euler=(0,0,math.radians(-8+(1-x)*50-y*50+math.sin(p*6)*3))
            for ch in q.children:ch.hide_render=(j and f<s0) or y>.995
    render(OUT+f'{f:04d}.png',pct)

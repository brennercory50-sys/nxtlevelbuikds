import bpy,math,sys
from mathutils import Vector
bpy.ops.preferences.addon_enable(module='cycles')
def reset(w,h,samples=96,alpha=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=samples
    s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03
    s.cycles.max_bounces=8;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=alpha
    s.view_settings.view_transform='AgX'
    try:s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e:print(e)
    wd=bpy.data.worlds.new('w');s.world=wd;wd.use_nodes=True
    b=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(.004,.007,.016,1);b.inputs[1].default_value=1
    return s
def mat(name,col=(.8,.8,.8),metal=0,rough=.3,emit=None,es=0,coat=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*col,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
    if 'Coat Weight' in p.inputs:p.inputs['Coat Weight'].default_value=coat
    if emit:p.inputs['Emission Color'].default_value=(*emit,1);p.inputs['Emission Strength'].default_value=es
    return m
def imgmat(path,strength=1.0,movie=False,frames=0,offset=0,gl=.05):
    m=bpy.data.materials.new('img');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links
    for x in list(n):
        n.remove(x)
    o=n.new('ShaderNodeOutputMaterial');t=n.new('ShaderNodeTexImage');t.extension='EXTEND'
    im=bpy.data.images.load(path)
    if movie:
        im.source='SEQUENCE';t.image_user.frame_duration=frames;t.image_user.frame_start=1;t.image_user.frame_offset=offset;t.image_user.use_auto_refresh=True
    t.image=im
    e=n.new('ShaderNodeEmission');e.inputs[1].default_value=strength;g=n.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.05;g.inputs[0].default_value=(.9,.95,1,1)
    mx=n.new('ShaderNodeMixShader');mx.inputs[0].default_value=gl
    l.new(t.outputs[0],e.inputs[0]);l.new(e.outputs[0],mx.inputs[1]);l.new(g.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);return m
def area(loc,tgt,size,power,col=(1,1,1),sy=None):
    d=bpy.data.lights.new('a','AREA');d.energy=power;d.color=col;d.size=size
    if sy:d.shape='RECTANGLE';d.size_y=sy
    o=bpy.data.objects.new('a',d);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def text(s,size,loc,m,ms=None,extr=.09,bev=.018,align='CENTER',font='/tmp/w/f/bebas.ttf',rot=(math.pi/2,0,0),space=1.0):
    c=bpy.data.curves.new(s,'FONT');c.body=s;c.font=bpy.data.fonts.load(font,check_existing=True);c.size=size;c.extrude=extr*size;c.bevel_depth=bev*size;c.bevel_resolution=3
    c.align_x=align;c.space_character=space;c.resolution_u=8
    o=bpy.data.objects.new(s,c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(m);return o
def rbox(w,h,d,r,m,loc=(0,0,0),rot=(0,0,0),seg=12,bevel=.02):
    # rounded slab, face toward -Y, built from a curve
    c=bpy.data.curves.new('rb','CURVE');c.dimensions='2D';c.fill_mode='BOTH';sp=c.splines.new('POLY');pts=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg);pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts):p.co=(*q,0,1)
    sp.use_cyclic_u=True;c.extrude=d/2;c.bevel_depth=bevel;c.bevel_resolution=3
    o=bpy.data.objects.new('rb',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.location=loc;o.rotation_euler=rot;return o
def screen(w,h,r,m,seg=12):
    import bmesh
    me=bpy.data.meshes.new('s');bm=bmesh.new();vs=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg);vs.append(bm.verts.new((cx+r*math.cos(a),cy+r*math.sin(a),0)))
    f=bm.faces.new(vs);uv=bm.loops.layers.uv.new('u')
    for lp in f.loops:lp[uv].uv=(lp.vert.co.x/w+.5,lp.vert.co.y/h+.5)
    bm.to_mesh(me);o=bpy.data.objects.new('s',me);bpy.context.collection.objects.link(o);me.materials.append(m);return o
def phone(path,height=3,movie=False,frames=0,strength=1.15,aspect=None):
    """returns an empty parent; screen faces -Y when parent rot is zero"""
    im=bpy.data.images.load(path);a=aspect or im.size[0]/im.size[1]
    sh=height*.955;sw=sh*a;w=sw+height*.045;e=bpy.data.objects.new('phone',None);bpy.context.collection.objects.link(e)
    b=rbox(w,height,height*.035,height*.075,mat('frame',(.16,.17,.19),1,.22),bevel=height*.006);b.parent=e;b.rotation_euler=(math.pi/2,0,0)
    g=screen(w-.02,height-.02,height*.07,mat('glass',(.002,.002,.003),0,.04));g.parent=e;g.rotation_euler=(math.pi/2,0,0);g.location=(0,-height*.0245,0)
    s=screen(sw,sh,height*.055,imgmat(path,strength,movie,frames,gl=.012));s.parent=e;s.rotation_euler=(math.pi/2,0,0);s.location=(0,-height*.0255,0);return e
def monitor(path,width=5,strength=1.1,stand=True,movie=False,frames=0):
    im=bpy.data.images.load(path);h=width*im.size[1]/im.size[0];e=bpy.data.objects.new('mon',None);bpy.context.collection.objects.link(e)
    fm=mat('mf',(.10,.105,.12),1,.25)
    b=rbox(width+.14,h+.14,.10,.07,fm,bevel=.012);b.parent=e;b.rotation_euler=(math.pi/2,0,0)
    s=screen(width,h,.03,imgmat(path,strength,movie,frames,gl=.012));s.parent=e;s.rotation_euler=(math.pi/2,0,0);s.location=(0,-.066,0)
    if stand:
        n=rbox(.5,1.2,.06,.03,fm,bevel=.01);n.parent=e;n.rotation_euler=(math.pi/2,0,0);n.location=(0,.16,-h/2-.3)
        t=rbox(1.9,1.1,.05,.12,fm,bevel=.012);t.parent=e;t.location=(0,.15,-h/2-.9)
    return e
def floor(z=0,rough=.12,col=(.008,.011,.018),size=60):
    import bmesh
    me=bpy.data.meshes.new('f');bm=bmesh.new();s=size
    bm.faces.new([bm.verts.new(v) for v in((-s,-s,0),(s,-s,0),(s,s,0),(-s,s,0))]);bm.to_mesh(me);o=bpy.data.objects.new('floor',me);bpy.context.collection.objects.link(o);o.location.z=z
    m=mat('floor',col,.0,rough,coat=1);nt=m.node_tree;p=nt.nodes['Principled BSDF'];nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=2.2;nz.inputs['Detail'].default_value=6
    r=nt.nodes.new('ShaderNodeMapRange');r.inputs[3].default_value=rough*.5;r.inputs[4].default_value=rough*2.1;nt.links.new(nz.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],p.inputs['Roughness']);me.materials.append(m);return o
def tube(loc,length,col,es=14,rot=(0,0,0),r=.03):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';sp=c.splines.new('POLY');sp.points.add(1);sp.points[0].co=(-length/2,0,0,1);sp.points[1].co=(length/2,0,0,1);c.bevel_depth=r
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(mat('neon',(0,0,0),0,.5,col,es));o.location=loc;o.rotation_euler=rot;return o
def cam(loc,tgt,lens=50,fstop=None,focus=None):
    d=bpy.data.cameras.new('c');d.lens=lens;d.sensor_fit='HORIZONTAL';o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o
    if fstop:d.dof.use_dof=True;d.dof.aperture_fstop=fstop;d.dof.focus_distance=focus or (Vector(tgt)-Vector(loc)).length
    return o
def chrome():return mat('chrome',(.78,.81,.86),1,.13)
def blue():return mat('blue',(.01,.10,.85),1,.16,(.0,.06,.6),.25)
def studio(k=1):
    area((-5,-5,7),(0,0,2),1.2,500*k,(.9,.95,1),7);area((6,-3,4),(0,0,2),1.0,420*k,(.15,.4,1),7);area((-6,3,3),(0,0,2),1.5,600*k,(.05,.25,1),6).visible_glossy=False;area((0,-3,9),(0,0,1),5,260*k,(1,1,1),.6)
    area((0,6,6),(0,0,2),8,350*k,(.1,.35,1),1)
def render(path,pct=100):
    s=bpy.context.scene;s.render.resolution_percentage=pct;s.render.filepath=path;s.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
def chromeworld():
    # glossy rays see a classic chrome sky/horizon; camera sees near black
    w=bpy.context.scene.world;n=w.node_tree.nodes;l=w.node_tree.links;n.clear()
    o=n.new('ShaderNodeOutputWorld');mx=n.new('ShaderNodeMixShader');lp=n.new('ShaderNodeLightPath')
    a=n.new('ShaderNodeBackground');a.inputs[0].default_value=(.004,.008,.02,1)
    b=n.new('ShaderNodeBackground');b.inputs[1].default_value=1.0
    tc=n.new('ShaderNodeTexCoord');sp=n.new('ShaderNodeSeparateXYZ');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;mr.inputs[2].default_value=1
    cr=n.new('ShaderNodeValToRGB');e=cr.color_ramp.elements
    stops=[(0,(.02,.03,.06)),(.40,(.10,.16,.30)),(.485,(.01,.012,.02)),(.50,(.02,.025,.04)),(.515,(.55,.75,1.0)),(.60,(1,1,1)),(.72,(.35,.45,.6)),(1,(.05,.08,.15))]
    e[0].position,e[0].color=stops[0][0],(*stops[0][1],1);e[1].position,e[1].color=1,(*stops[-1][1],1)
    for p,c in stops[1:-1]:
        x=e.new(p);x.color=(*c,1)
    nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.6;ad=n.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.16
    sub=n.new('ShaderNodeMath');sub.operation='SUBTRACT';sub.inputs[1].default_value=.08
    l.new(tc.outputs['Generated'],sp.inputs[0]);l.new(sp.outputs[2],mr.inputs[0]);l.new(tc.outputs['Generated'],nz.inputs[0]);l.new(nz.outputs[0],ad.inputs[0]);l.new(mr.outputs[0],ad.inputs[2]);l.new(ad.outputs[0],sub.inputs[0]);l.new(sub.outputs[0],cr.inputs[0]);l.new(cr.outputs[0],b.inputs[0])
    l.new(lp.outputs['Is Glossy Ray'],mx.inputs[0]);l.new(a.outputs[0],mx.inputs[1]);l.new(b.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0])
def frame3d(path,w,h,col=(.55,.58,.62),strength=1.0):
    """real photo set in an extruded aluminium screen frame, facing -Y"""
    e=bpy.data.objects.new('fr',None);bpy.context.collection.objects.link(e);m=mat('alu',col,1,.25);t=.13
    for (sx,sz,x,z) in((w+2*t,t,0,h/2+t/2),(w+2*t,t,0,-h/2-t/2),(t,h,-w/2-t/2,0),(t,h,w/2+t/2,0)):
        b=rbox(sx,sz,.16,.02,m,bevel=.012,seg=3);b.parent=e;b.rotation_euler=(math.pi/2,0,0);b.location=(x,0,z)
    s=screen(w,h,.005,imgmat(path,strength,gl=0));s.parent=e;s.rotation_euler=(math.pi/2,0,0);s.location=(0,.02,0);return e
def grad(name,stops,rough=.16,emit=0):
    m=mat(name,(.8,.8,.8),1,rough);n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord');sp=n.new('ShaderNodeSeparateXYZ');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=0;mr.inputs[2].default_value=.70
    cr=n.new('ShaderNodeValToRGB');e=cr.color_ramp.elements
    e[0].position,e[0].color=stops[0][0],(*stops[0][1],1);e[1].position,e[1].color=stops[-1][0],(*stops[-1][1],1)
    for q,c in stops[1:-1]:
        x=e.new(q);x.color=(*c,1)
    l.new(tc.outputs['Object'],sp.inputs[0]);l.new(sp.outputs[1],mr.inputs[0]);l.new(mr.outputs[0],cr.inputs[0]);l.new(cr.outputs[0],p.inputs['Base Color'])
    if emit:l.new(cr.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=emit
    return m
def chrome():return grad('chrome',[(0,(.42,.50,.62)),(.30,(.95,.97,1)),(.44,(1,1,1)),(.47,(.10,.14,.22)),(.60,(.30,.38,.50)),(.85,(.92,.95,1)),(1,(1,1,1))],.14,.06)
def blue():return grad('blue',[(0,(.0,.10,.62)),(.32,(.06,.36,1)),(.45,(.25,.62,1)),(.48,(.0,.04,.34)),(.65,(.0,.14,.85)),(1,(.12,.46,1))],.16,.35)
def backdrop(y=9,tone='b'):
    import bmesh
    me=bpy.data.meshes.new('b');bm=bmesh.new()
    bm.faces.new([bm.verts.new(v) for v in((-60,y,-1),(60,y,-1),(60,y,40),(-60,y,40))]);bm.to_mesh(me);o=bpy.data.objects.new('bd',me);bpy.context.collection.objects.link(o)
    m=bpy.data.materials.new('bd');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    out=n.new('ShaderNodeOutputMaterial');em=n.new('ShaderNodeEmission');g=n.new('ShaderNodeNewGeometry');mp=n.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(0,0,-.28);mp.inputs['Scale'].default_value=(.085,0,.10)
    gr=n.new('ShaderNodeTexGradient');gr.gradient_type='SPHERICAL';cr=n.new('ShaderNodeValToRGB');e=cr.color_ramp.elements
    e[0].color=(.0012,.0025,.007,1);e[1].color=(.010,.055,.23,1) if tone=='b' else (.055,.07,.095,1);x=e.new(.5);x.color=(.0025,.010,.04,1) if tone=='b' else (.010,.013,.019,1)
    l.new(g.outputs['Position'],mp.inputs[0]);l.new(mp.outputs[0],gr.inputs[0]);l.new(gr.outputs[1],cr.inputs[0]);l.new(cr.outputs[0],em.inputs[0]);l.new(em.outputs[0],out.inputs[0]);me.materials.append(m)

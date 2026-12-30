# Bäume einzeln ansehen: python baumprobe.py sommer|winter|herbst ziel.png
import bpy,sys,math,time,types
import gehoelz
from mathutils import Euler
j,z=sys.argv[1:3];src=open('matte.py').read();sz=bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def farb(h): return tuple((int(h[i:i+2],16)/255)**2.2 for i in(1,3,5))+(1,)
def st(n,f):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];b.inputs[0].default_value=farb(f);b.inputs['Roughness'].default_value=.9;return m
import json;TON=json.loads(open('baumfarben.json').read());S={k:st(k,(v.get(j) or v['']) [len(v.get(j) or v[''])//2]) for k,v in TON.items()};S['schnee']=st('schnee','#f3f6fb');t=time.time();C=gehoelz.baue(bpy,sz,S,j=='winter');print('gebaut',time.time()-t)
L=[('fichte1',8),('fichte2',7),('fichte3',3.5),('laerche1',8),('laerche2',7),('laerche3',4),('zirbe1',8),('zirbe2',6.5),('zirbe3',3.5),('wetterbaum',7),('latsche1',1.2),('latsche2',1.2)];x=-19
for n,h in L: o=bpy.data.objects.new(n,None);o.instance_type='COLLECTION';o.instance_collection=C[n];o.location=(x,0,0);o.scale=(h,)*3;sz.collection.objects.link(o);x+=3.5
bpy.ops.mesh.primitive_plane_add(size=200);bpy.context.object.data.materials.append(st('g','#7d8f55' if j!='winter' else '#f3f6fb'))
cam=bpy.data.cameras.new('k');k=bpy.data.objects.new('k',cam);sz.collection.objects.link(k);sz.camera=k;k.location=(0,-60,4);k.rotation_euler=(math.pi/2,0,0);cam.lens=50;cam.type='ORTHO';cam.ortho_scale=44
so=bpy.data.lights.new('s','SUN');s=bpy.data.objects.new('s',so);sz.collection.objects.link(s);s.rotation_euler=Euler((math.radians(50),0,math.radians(-45)));so.energy=4;w=bpy.data.worlds.new('w');sz.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.45,.62,.85,1)
r=sz.render;r.engine='CYCLES';r.resolution_x=2200;r.resolution_y=560;sz.cycles.samples=16;sz.cycles.use_denoising=False;sz.cycles.max_bounces=2;sz.view_settings.view_transform='Standard';r.filepath='/tmp/alpen/'+z;bpy.ops.render.render(write_still=True);print('fertig',time.time()-t)

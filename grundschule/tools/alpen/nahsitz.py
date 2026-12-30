# Sitzplätze von Nahem (Felsblock, Felswand, Baumwipfel) für das Heranzoomen: python nahsitz.py was sommer|herbst|winter ziel.png
import sys;WAS,JA,ZI=sys.argv[1:4];sys.argv=['x','breit','schnee' if JA=='winter' else 'gruen','/tmp/alpen/m/nah','8']
q=open('/tmp/alpen/matte.py').read();assert 'f/.085' in q and '/.10)' in q;q=q.replace("rausch((11*d,11*d,11*d),3,.4),.63,.68,0,.60)","rausch((26*d,26*d,26*d),9,.8),.57,.72,0,.62)").replace("rausch((17*d,17*d,17*d),2,.3),.66,.70,0,.55)","rausch((38*d,38*d,38*d),9,.6),.60,.75,0,.45)").replace("'MULTIPLY');x.name='Aus'","'MULTIPLY');x=misch(x.outputs[0],'#6d685e',rampe(rausch((95,95,95),10,.3),.46,.68,0,.75),'MULTIPLY');kl=rausch((2.2,2.2,3.4),7,1.6);ab=n.new('ShaderNodeMath');ab.operation='SUBTRACT';ab.inputs[1].default_value=.5;l.new(kl,ab.inputs[0]);ab2=n.new('ShaderNodeMath');ab2.operation='ABSOLUTE';l.new(ab.outputs[0],ab2.inputs[0]);x=misch(x.outputs[0],'#3a372f',rampe(ab2.outputs[0],.002,.009,.75,0));x.name='Aus'");assert '#6d685e' in q and '26*d' in q and '38*d' in q
q=q.replace('f/.085','f/.19').replace('(D[1]-D[0])/.10)','(D[1]-D[0])/.24)').replace("set('use_smooth',[False]","set('use_smooth',[True]");exec(q[:q.index("bo=lambda x,y")].replace("sz=bpy.context.scene","WINTER=KLEID=='schnee';sz=bpy.context.scene",1) if 'WINTER=' not in q[:q.index('def fels(')] else q[:q.index("bo=lambda x,y")])
import json,gehoelz
NAH=len(__import__('os').environ.get('NAH',''))>0;PX,PCM=(1500,30.) if NAH else (1500,10.) if WAS!='wand' else (2000,8.)   # Bildbreite, Bildpunkte je cm
M=lambda cm:cm/33.   # Felsen: 1 Einheit = 33 cm, damit die Fugen von Nahem passen
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
E=1/33. if WAS in('fels','wand') else .01   # Einheiten je cm
if WAS=='fels':
    fels('a',0,0,-1.05,1.75,1.3,2.2,41,5,7);fels('b',-1.85,.35,-1.6,.95,.9,1.5,43,5,6);fels('c',1.95,.5,-1.8,.85,.8,1.4,44,5,6)
elif WAS=='wand':
    fels('a',4.05,.6,-.3,4.2,1.6,3.6,51,5,7);fels('c',4.6,2.6,1.5,4.0,1.4,4.4,52,5,7)   # Kante links: dort hängt der Mauerläufer
else:
    S={}
    for k,v in json.load(open('/tmp/alpen/baumfarben.json')).items(): S[k]=neu(k,v,14,4,.3)
    r=np.random.default_rng(5);w_=JA=='winter'
    def netz(n,V,F,Mi,mats):
        me=bpy.data.meshes.new(n);me.from_pydata([tuple(map(float,p)) for p in V],[],F);me.update()
        for m in mats: me.materials.append(m)
        me.polygons.foreach_set('material_index',Mi);return me
    _p=gehoelz.polster;gehoelz.polster=lambda V,F,M,P,r,b,m,h:_p(V,F,M,gehoelz.linie(P,14)[0],r,b*.5,m,h*1.1)
    A=[netz(f'a{i}',*gehoelz.ast(WAS,7*i+3,w_),[S['rinde_'+WAS],S['nadel_'+WAS],SCHNEE]) for i in range(5)]
    def setze(me,z,az,ne,l,roll=0): o=bpy.data.objects.new('o',me);o.matrix_world=Matrix.Translation((0,0,z))@Matrix.Rotation(az,4,'Z')@Matrix.Rotation(-math.radians(ne),4,'Y')@Matrix.Rotation(roll,4,'X')@Matrix.Scale(l,4);sz.collection.objects.link(o)
    V,F_,Mi=[],[],[];u=np.linspace(0,1,14);gehoelz.rohr(V,F_,Mi,np.stack([.012*np.sin(u*5)*(1-u),.01*np.cos(u*4)*(1-u),-1.5+1.5*u],1),.027*(1-u)**.95+.0022,0,14);sz.collection.objects.link(bpy.data.objects.new('s',netz('s',V,F_,Mi,[S['rinde_'+WAS]])))
    zi=WAS=='zirbe'
    for i in range(3): setze(A[i%5],-.21 if zi else -.18,i*2.1,88,.21 if zi else .17,i*1.05)
    if not zi:
        for i in range(26): setze(A[i%5],-.012-i*.0085,i*2.4,52+r.normal(0,8),.022+.0009*i)   # Leittrieb: darauf sitzt der Vogel
    for i in range(6 if zi else 5): setze(A[i%5],-.27 if zi else -.18,i*2.4,60+r.normal(0,5) if zi else 44+r.normal(0,5),.22 if zi else .105)
    for q_ in range(9):
        z=(-.30 if zi else -.26)-q_*.125
        for j in range(6): setze(A[r.integers(5)],z+r.normal(0,.02),q_*.8+6.283*j/6+r.normal(0,.2),(58-q_*4 if zi else 38-q_*4)+r.normal(0,5),(.26+.050*q_ if zi else .13+.075*q_)*r.uniform(.85,1.15),r.normal(0,.2))
bpy.context.view_layer.update();jahr(JA)
dg=bpy.context.evaluated_depsgraph_get();ob=0.
if WAS in('fels','wand'):
    a=bpy.data.objects['a'];v=np.array([p.co[:] for p in a.data.vertices]);ob=v[np.abs(v[:,0])<.35][:,2].max()
HI=1000 if WAS!='wand' or NAH else 1500;OBEN=(HI*.5 if WAS=='wand' else 200 if NAH else 150 if WAS=='fels' else 80)
cam=bpy.data.cameras.new('k');k=bpy.data.objects.new('k',cam);sz.collection.objects.link(k);sz.camera=k;cam.type='ORTHO';cam.ortho_scale=PX/PCM*E;cam.clip_end=300
zm=(ob if WAS=='fels' else 0)-(HI/2-OBEN)/PCM*E;ne=math.radians(6);k.location=(0,-40*math.cos(ne),zm+40*math.sin(ne));k.rotation_euler=(math.pi/2-ne,0,0)
so=bpy.data.lights.new('s','SUN');s=bpy.data.objects.new('so',so);sz.collection.objects.link(s);s.rotation_euler=Euler((math.radians(46),0,math.radians(-38)));so.energy=3.1 if JA!='winter' else 1.75;so.angle=math.radians(6)
wo=bpy.data.worlds.new('w');sz.world=wo;wo.use_nodes=True;b=wo.node_tree.nodes['Background'];b.inputs[0].default_value=(.86,.93,1,1);b.inputs[1].default_value=.8 if JA!='winter' else .5
for m in ST:   # feine Körnung
    if m.name in('kalk',):
        n=m.node_tree.nodes;l=m.node_tree.links;d=[x for x in n if x.type=='BSDF_DIFFUSE'][0];g=n.new('ShaderNodeNewGeometry');t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=26;t.inputs['Detail'].default_value=10;t.inputs['Roughness'].default_value=.7;u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.9;u.inputs['Distance'].default_value=.03;l.new(g.outputs['Position'],t.inputs[0]);l.new(t.outputs[0],u.inputs['Height']);l.new(u.outputs[0],d.inputs['Normal'])
r_=sz.render;r_.engine='CYCLES';r_.resolution_x=PX;r_.resolution_y=HI;r_.film_transparent=True;sz.cycles.samples=int(__import__("os").environ.get("SP","24"));sz.cycles.use_denoising=True;sz.cycles.max_bounces=3;sz.view_settings.view_transform='Standard';r_.image_settings.color_mode='RGBA';r_.filepath=ZI;bpy.ops.render.render(write_still=True)
print('>> anker',WAS,JA,PX/2,OBEN,PCM)

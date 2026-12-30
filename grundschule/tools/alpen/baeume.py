# Standorte der Bäume: python baeume.py  -> baum-breit.json, baum-handy.json. Welt in Metern (x quer, y Entfernung, h Höhe), Fuß auf dem Gelände von matte.py
import sys,json,re,math,numpy as np
BREIT=[ # [Kennung, x, y, Höhe, gespiegelt]
 ("zirbe1",-31,37,8.6,0),("fichte2",-27.5,40,7.8,0),("laerche1",-24.5,38,8.4,1),("fichte1",-29,43,8.8,0),("fichte3",-22.2,41,4.6,0),("zirbe2",-19.4,40,6.2,0),("laerche3",-17.2,43,5.2,0),("fichte3",-15.6,40,3.0,1),("latsche1",-13.4,38,1.7,0),
 ("laerche2",-17.2,27.5,6.6,0),("fichte3",-19.2,28.4,3.3,0),("zirbe3",-14.6,29.4,3.4,0),
 ("latsche1",-12.8,19.4,1.25,0),("latsche2",-8.9,25.6,1.35,1),("latsche1",-10.9,26.6,1.5,0),("latsche2",-5.2,30.4,1.2,0),
 ("fichte3",4.6,42,3.1,0),("laerche3",6.6,44,4.4,0),("latsche2",2.2,36,1.4,0),
 ("latsche2",6.1,21.6,1.25,0),("latsche1",4.6,24.6,1.1,1),("latsche1",15.6,18.4,1.2,1),
 ("zirbe3",15.4,24.5,4.4,0),("wetterbaum",18.0,25.5,5.4,0),("latsche1",20.4,24.6,1.5,0),
 ("fichte1",24.5,37,8.2,0),("zirbe1",28.5,38,8.8,1),("laerche1",31.5,41,8.6,0),("fichte2",35,42,8.0,0),("laerche3",21.6,40,5.2,1),("fichte3",19.2,39,3.6,0),("zirbe2",33.5,36,6.8,0)]
HANDY=[
 ("zirbe1",-7.9,14.2,4.9,0),("fichte2",-9.6,15.5,5.4,0),("laerche1",-6.5,15.2,4.7,1),("fichte3",-5.2,14.6,2.4,0),("laerche3",-4.2,16,2.9,0),("latsche1",-3.6,13,.95,0),
 ("latsche2",-3.4,8.7,.62,0),("latsche1",-2.5,10.4,.75,0),("latsche2",.75,9.9,.55,0),("latsche1",3.5,8.1,.62,1),
 ("zirbe3",3.9,10.6,2.3,0),("wetterbaum",5.2,11.2,3.0,0),("fichte1",7.0,14.8,4.8,0),("laerche2",8.3,15.6,5.2,0),("zirbe2",9.6,14.6,4.6,0),("fichte3",5.4,14.4,2.2,0),("laerche3",2.2,16.8,2.3,0)]
# RAND: Bäume hinter der Kante etwas heranholen, sonst verdeckt sie der Hang
BREIT=[(i,x*.89,y*.89,m,u) if y>=36 else (i,x,y,m,u) for i,x,y,m,u in BREIT]
HANDY=[(i,x*.88,y*.88,m,u) if y>=14 else (i,x,y,m,u) for i,x,y,m,u in HANDY]
# --
q=open('/tmp/alpen/matte.py').read()
def plan(art):
    kopf=q[:q.index('sz=bpy.context.scene')].replace('import bpy,bmesh,','import ');kopf='\n'.join(z for z in kopf.split('\n') if 'mathutils' not in z);sys.argv=['matte.py',art,'gruen','/tmp','1','plan'];g={};exec(kopf,g)
    W,HO,F,C,h=g['W'],g['HO'],g['F'],g['C'],g['hoehe'];o=[]
    for i,x,y,m,um in sorted(HANDY if art=='handy' else BREIT,key=lambda b:-b[2]):
        py=HO-F*(float(h(x,y))-C)/y;yy=np.linspace(3,y-.3,300);davor=float(np.min(HO-F*(h(x/y*yy,yy)-C)/yy));o.append([i,round(W/2+F*x/y),round(py),round(m*F/y),um,int(davor<py-2)])
    return o
for a in('breit','handy'): r=plan(a);json.dump(r,open(f'/tmp/alpen/baum-{a}.json','w'));print(a,r)

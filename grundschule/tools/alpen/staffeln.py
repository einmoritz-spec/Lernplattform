# Gipfel staffeln: je Blickrichtung wird die Höhe über 1450 m gestreckt oder gestaucht. Die Form jedes Bergs bleibt, nur der Grat liegt nicht mehr überall gleich hoch
import numpy as np,math
from blick import xy
q=np.load('fein_meta.npz');M=float(q['M']);H,W=q['N'];F=np.fromfile('fein.f32',np.float32).reshape(H,W);x,y=xy(47.5345,12.3155,6.447386911630108,int(q['X0']),int(q['Y0']))
S=[0,130,300,480,620,735,860,1000,1150,1270,1390,1500,1650,1800,1950,2110,2230,2330,2450,2600];E=[.62,.86,.80,.98,1.22,1.36,1.20,.86,.78,1.0,.92,.70,.80,.70,.84,1.04,1.16,1.0,.78,.60]
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter1d
t=gaussian_filter1d(PchipInterpolator(S,E)(np.arange(-600,3200).clip(0,2600)),28)
j=np.arange(H)[:,None]*M;i=np.arange(W)[None]*M;a=np.arctan2(i-x,y-j)-math.radians(2);a=(a+math.pi)%(2*math.pi)-math.pi;c=(a/math.radians(90)+.5)*2600;f=np.interp(c,np.arange(-600,3200),t).astype(np.float32)
# auf der Rückseite und ganz nah bleibt alles, wie es ist
Z=1450.;G=np.where(F>Z,Z+(F-Z)*f,F);G.astype(np.float32).tofile('staffel.f32')

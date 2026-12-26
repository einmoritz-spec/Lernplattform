# Lage der Schattenachse gegen den Erdmittelpunkt (Erdradien): x zur Sonne, z = nach Osten entgegen (Bild: rechts), y Norden der Erdbahn
import numpy as np, warnings; warnings.filterwarnings('ignore')
from astropy.time import Time; import astropy.units as u
from astropy.coordinates import get_body, GeocentricTrueEcliptic
from astropy.utils import iers; iers.conf.auto_download=False
R=6378.137
for name,mitte,art in (("2027-08-02","2027-08-02T10:07",'s'),("2028-12-31","2028-12-31T16:52",'m')):
    t=Time(mitte)+np.arange(-240,241,1)*u.min; f=GeocentricTrueEcliptic(equinox=t)
    s=get_body('sun',t).transform_to(f);m=get_body('moon',t).transform_to(f)
    dl=(m.lon-s.lon).wrap_at(360*u.deg).rad;b=m.lat.rad;d=m.distance.to(u.km).value/R
    x=np.cos(b)*np.cos(dl)*d;y=np.sin(b)*d-0*s.lat.rad;z=-np.cos(b)*np.sin(dl)*d
    k=np.argmin(np.hypot(y,z));h=(np.arange(-240,241)/60)
    pz=np.polyfit(h-h[k],z,1);py=np.polyfit(h-h[k],y,1)
    ds=s.distance.to(u.km).value[k]/R
    print(name,'groesste',t[k].iso,'abst',np.hypot(y,z)[k].round(4),'z',pz,'y',py,'D',d[k],'Ds',ds,'sonnenlaenge',s.lon.deg[k])
    rm=1737.4/R;rs=695700/R
    print(' umbra Mond an Erde',rm-(rs-rm)*(d[k])/(ds-d[k]),'penumbra',rm+(rs+rm)*d[k]/(ds-d[k]),' Erdschatten am Mond: umbra',1-(rs-1)*d[k]/ds,'pen',1+(rs+1)*d[k]/ds)

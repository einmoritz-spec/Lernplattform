/* Schattierer für das Magnetfeld-Modell: Feldlinien, Sonnenwind, Grenzflächen, Sonnenwolke, Polarlicht, Nachbearbeitung */
export const RAUSCH = `
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f)*2.-1.; }
/* Zufallsbild 256×256: r = Wert, g = derselbe Zufall um (37, 17) verschoben. So kostet Rauschen im Raum nur einen Zugriff */
uniform sampler2D rau;
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return textureLod(rau,(i+f+.5)/256.,0.).r; }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 w=textureLod(rau,(i.xy+i.z*vec2(37.,17.)+f.xy+.5)/256.,0.).rg; return mix(w.x,w.y,f.z); }
float wolke(vec3 p){ return n3(p)*.5+n3(p*2.1+7.)*.27+n3(p*4.3+3.)*.15+n3(p*8.7)*.08; }`;

/* ---------- Feldlinien ----------
   netz: je Zeile eine halbe Linie in einem Zustand (Spalte 0 am Boden). s = Zustand 0..3, tilt = Achsneigung −1..1 */
const LINIE = `uniform highp sampler2D netz; uniform float s, tilt, dehnung, zeit, sturm, riss; uniform mat3 gsm; const float NL=ZEILEN., LETZT=47.; float blende;
vec3 stelle(float z, float n, float l, float h, float k){ return texelFetch(netz, ivec2(int(k), int(((z*2.+n)*NL+l)*2.+h)), 0).xyz; }
/* Zustand einer Linie: Auf der Nachtseite dehnt und entspannt sich der Schweif im Takt der Teilstürme */
float lage(float mlt){ float nacht=smoothstep(6.5,2.,mlt); return clamp(s-nacht*(1.-dehnung)*min(s,1.2),0.,2.9999); }
vec4 linie(float l, float h, float k, float mlt, float spiegel, out float neu){
  float q=lage(mlt), z=floor(q), f=q-z, t=tilt*.5+.5; vec4 zu; for(int i=0;i<4;i++) zu[i]=texelFetch(netz,ivec2(0,int((((z+float(i/2))*2.+float(i-i/2*2))*NL+l)*2.+h)),0).w;
  /* offen oder geschlossen: Dazwischen gibt es nichts, die Linie blendet kurz aus und erscheint in der neuen Form */
  float da=1.; neu=0.; if(abs(zu.x-zu.y)+abs(zu.z-zu.w)>.5){ da*=smoothstep(.0,.12,abs(t-.5)); t=step(.5,t); } if(abs(mix(zu.x,zu.y,t)-mix(zu.z,zu.w,t))>.5){ da*=smoothstep(.0,.08,abs(f-.5)); neu=riss*step(mlt,5.)*step(min(abs(zu.x-1.),min(abs(zu.y-1.),min(abs(zu.z-1.),abs(zu.w-1.)))),.5); f=step(.5,f); }
  float k0=min(floor(k),LETZT-1.), kf=k-k0; vec3 p=mix(mix(stelle(z,0.,l,h,k0),stelle(z,1.,l,h,k0),t),mix(stelle(z+1.,0.,l,h,k0),stelle(z+1.,1.,l,h,k0),t),f);
  if(kf>0.){ vec3 p2=mix(mix(stelle(z,0.,l,h,k0+1.),stelle(z,1.,l,h,k0+1.),t),mix(stelle(z+1.,0.,l,h,k0+1.),stelle(z+1.,1.,l,h,k0+1.),t),f); p=mix(p,p2,kf); }
  p.y*=spiegel; float r=length(p); p+=normalize(p+1e-4)*sin(r*.9-zeit*3.+mlt)*smoothstep(2.,9.,r)*.09*sturm; blende=da; return vec4(gsm*p,mix(mix(zu.x,zu.y,t),mix(zu.z,zu.w,t),f)); }`;
/* Die Erde ist gegenüber dem Magnetfeld dreimal zu groß: außen gilt der Maßstab O, zum Boden hin geht er in 1 über */
const NAH = `const float O=.33; vec3 bild(vec3 p){ float r=length(p); return p*(O+(1.-O)*exp(-(r-1.)/6.)/r); }`;
export const linienTeil = n => NAH + LINIE.replace("ZEILEN", n);
const BAND = `uniform vec2 feld; uniform float dicke;
vec4 band(vec3 a, vec3 b, float seite, float breit){ vec4 p=projectionMatrix*viewMatrix*vec4(a,1.), q=projectionMatrix*viewMatrix*vec4(b,1.); vec2 d=(q.xy/max(q.w,1e-3)-p.xy/max(p.w,1e-3))*feld; d=normalize(d+vec2(1e-5,0.)); p.xy+=vec2(-d.y,d.x)*seite*breit*dicke/feld*p.w; return p; }`;
export const FELD_E = n => linienTeil(n) + BAND + `attribute vec4 wo; attribute float punkt; attribute float seite; varying vec4 vF; varying float vS; uniform float kraft, front, alle; uniform vec2 blickG, grenze;
/* Ruhiges Bild: Hell ist nur die Schnittebene, die am ehesten quer zum Blick steht; von den anderen bleiben wenige zarte Linien */
float quer(float w){ return abs(dot(vec2(-sin(w),cos(w)),blickG))*(abs(sin(w))<.01?1.15:1.); }
float ebene(){ float w=(wo.z-12.)*.261799*1., m=0.; w*=wo.w; for(int i=0;i<4;i++) m=max(m,quer(float(i)*.785398)); float l=floor(wo.x/MLTS+.01), zart=l==2.||l==5.||l==7.?.1:0.; return mix(max(zart,smoothstep(.84,.99,quer(w)/max(m,1e-3))),.45,alle); }
void main(){ float neu, x; vec4 p=linie(wo.x,wo.y,punkt,wo.z,wo.w,neu); float r=length(p.xyz); vec4 q=linie(wo.x,wo.y,punkt<LETZT-.5?punkt+1.:punkt-1.,wo.z,wo.w,x);
  gl_Position=band(bild(p.xyz),bild(q.xyz),punkt<LETZT-.5?seite:-seite,1.); float bl=blende; vS=seite;
  vec3 zu=mix(vec3(.12,.42,1.),vec3(.35,.85,1.),exp(-(r-1.)*.22)), auf=mix(vec3(.42,.3,1.),vec3(.55,.62,1.),exp(-(r-1.)*.2));
  float haupt=ebene(); vec3 c=mix(auf,zu,1.-min(abs(p.w-1.),1.));
  float a=bl*haupt*(.4+.6*exp(-(r-1.)*.07))*mix(.22,1.,smoothstep(1.,5.5,r))*smoothstep(-56.,-18.,p.x)*smoothstep(1.,1.06,r)*(1.-smoothstep(24.,31.,length(p.yz)));
  a*=p.w>.5&&p.w<1.5?1.:.8; c+=neu*vec3(1.,.75,.5)*1.6*smoothstep(3.,8.,r); a*=1.+neu*1.2;
  a*=smoothstep(.12,.55,gl_Position.w/length(cameraPosition));   // was dicht vor der Kamera liegt, würde das Bild zustellen
  /* außerhalb des Magnetfelds, im Sonnenwind, enden die Linien */ float zurGrenze=r/(grenze.x*pow(2./(1.+max(p.x/r,-.96)),grenze.y)), hinaus=smoothstep(2.,3.,p.w); a*=1.-smoothstep(mix(1.,.45,hinaus),mix(1.06,.8,hinaus),zurGrenze);
  float welle=exp(-abs(p.x-front)*.5)*step(front,40.)*smoothstep(-60.,-40.,front); c+=welle*vec3(1.,.6,.3); vF=vec4(c,a*(1.+welle)*kraft); }`;
export const FELD_F = `varying vec4 vF; varying float vS; void main(){ float k=1.-abs(vS); float g=smoothstep(.55,1.,k)*.9+k*k*.28; gl_FragColor=vec4(vF.rgb*g*vF.a*1.1,1.); }`;

/* Teilchen, die aus dem Schweif an den Feldlinien entlang zur Erde rasen */
export const REGEN_E = n => linienTeil(n) + BAND + `attribute vec4 wo; attribute vec4 zufall; attribute float seite; attribute float ende; varying vec4 vF; varying float vS; varying float vE; uniform float kraft, schub, uhr, nah;
vec3 ort(float q){ float k=(LETZT-1.)*max(1.-q,0.), n; vec4 a=linie(wo.x,wo.y,k,wo.z,wo.w,n), b=linie(wo.x+1.,wo.y,k,wo.z+1.5,wo.w,n), c=linie(wo.x+MLTS,wo.y,k,wo.z,wo.w,n); vec3 p=a.xyz+(b.xyz-a.xyz)*zufall.x+(c.xyz-a.xyz)*zufall.y*.9; return p; }
void main(){ float q=fract(uhr*(.30+.12*zufall.z)+zufall.w), l=mix(.035,.012,q); vec3 a=ort(max(q-l*ende,0.)), b=ort(min(max(q-l*ende,0.)+.01,1.)); float r=length(a);
  gl_Position=band(bild(a),bild(b),seite,mix(1.5,1.1,q)*nah); vS=seite; vE=ende;
  vec3 c=mix(vec3(1.,.55,.25),mix(vec3(1.,.85,.6),vec3(.5,1.,.65),smoothstep(5.,1.4,r)),smoothstep(0.,.5,q));
  float da=step(zufall.z*.999,clamp(schub,0.,1.)); vF=vec4(c,da*kraft*smoothstep(.45,.9,gl_Position.w/length(cameraPosition))*smoothstep(0.,.08,q)*smoothstep(1.,1.05,r)*step(r,40.)*(1.-ende)); }`;
/* Sonnenwind: wenige weiche Ströme von der Sonne um das Magnetfeld herum, in denen helle Stücke mitfließen.
   wo = Ort (x, Abstand von der Achse, Winkel) und Laufzeit, nach = nächster Punkt, art = Hitze, frei, Versatz, Lage 0..1 */
export const STROM_E = BAND + `uniform float mass, kraft, stark, front, vorher; uniform vec3 auge; attribute vec4 wo; attribute vec2 nach; attribute vec4 art; attribute float seite; varying vec4 vF; varying vec3 vS;
const float O=.33; vec3 ort(vec2 p){ p*=mix(mass,1.,smoothstep(9.,24.,p.x)); return vec3(p.x,p.y*cos(wo.z),p.y*sin(wo.z))*O; }
void main(){ vec3 p=ort(wo.xy); float an=smoothstep(-3.,3.,wo.x-front), st=mix(vorher,stark,an); gl_Position=band(p,ort(nach),seite,mix(3.4,6.5,st)*(1.+art.x*.5));
  float c1=dot(vec2(cos(wo.z),sin(wo.z)),auge.yz), frei=mix(1.,mix(1.,.07,smoothstep(.3,.62,abs(c1))),smoothstep(15.,6.,wo.x)*auge.x);
  vec3 c=mix(vec3(1.,.66,.26),vec3(1.,.45,.14),st*.8); c=mix(c,vec3(1.,.86,.62),art.x*.5);
  vF=vec4(c,kraft*frei*mix(.5,1.,st)*smoothstep(0.,.06,art.w)*smoothstep(1.,.72,art.w)); vS=vec3(seite,wo.w,art.z); }`;
export const STROM_F = `uniform float uhr; varying vec4 vF; varying vec3 vS; void main(){ float k=1.-abs(vS.x), q=fract((uhr-vS.y)/13.+vS.z), kopf=smoothstep(0.,.05,q)*exp(-q*5.5); gl_FragColor=vec4(vF.rgb*vF.a*(k*k*(.10+.55*kopf)+smoothstep(.62,1.,k)*(.10+1.15*kopf)),1.); }`;
export const TEIL_F = `varying vec4 vF; varying float vS; varying float vE; void main(){ float k=1.-abs(vS); gl_FragColor=vec4(vF.rgb*vF.a*(k*k*.7+smoothstep(.5,1.,k)*.8),1.); }`;

/* Grenzflächen: Magnetopause (art 0) und Bugstoßwelle (art 1), nur am Rand als feiner Schimmer */
export const HAUT_E = `uniform float r0, al; varying vec3 vP, vN; varying float vT; vec3 f(float t,float w){ float r=r0*pow(2./(1.+cos(t)),al); return vec3(r*cos(t),r*sin(t)*cos(w),r*sin(t)*sin(w)); }
void main(){ float t=(uv.y*.985+.0002)*2.62, w=uv.x*6.28318; vec3 p=f(t,w), a=f(t+.01,w)-p, b=vec3(0.,-sin(w),cos(w)); vN=normalize(cross(b,a)); vP=p; vT=t; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const HAUT_F = RAUSCH + `uniform float art, zeit, kraft, sturm, front; varying vec3 vP, vN; varying float vT;
void main(){ vec3 V=normalize(cameraPosition-vP); float m=abs(dot(normalize(vN),V)), rand=pow(1.-m,art>.5?3.5:2.6); float w=atan(vP.z,vP.y); vec3 q=vec3(cos(w)*2.,sin(w)*2.,vT*4.-zeit*.5);
  float n=n3(q*2.2)*.65+n3(q*5.)*.35, vorn=exp(-vT*vT*(art>.5?1.4:.8)); vec3 c=art>.5?mix(vec3(1.,.55,.2),vec3(1.,.8,.55),vorn):mix(vec3(.2,.45,1.),vec3(.45,.75,1.),vorn);
  float a=(rand*.75+.05*vorn)*(.35+1.1*n*n*2.)*(vorn*.85+.1)*(1.+sturm*.9); a*=mix(1.,smoothstep(-2.,2.,vP.x-front),art);
  float stoss=exp(-abs(vP.x-front)*.8)*step(front,14.)*step(-45.,front); a+=stoss*.35*(.3+rand); gl_FragColor=vec4(c*a*kraft*.95,1.); }`;

/* Himmel: Milchstraße als Kugel, helle Sterne als Punkte */
export const STERN_E = `attribute vec4 farbe; uniform float dichte, kraft; varying vec4 vF; void main(){ vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position*500.,1.); gl_Position=p.xyww; float h=farbe.w; gl_PointSize=dichte*(1.1+3.6*h*h); vF=vec4(farbe.rgb,(.1+1.5*h*h*h)*kraft); }`;
export const STERN_F = `varying vec4 vF; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vF.rgb*vF.a*exp(-r*r*3.2)*1.6,1.); }`;
export const HIMMEL_E = `varying vec3 vR; void main(){ vR=position; vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position*400.,1.); gl_Position=p.xyww; }`;
export const HIMMEL_F = `varying vec3 vR; uniform sampler2D bild; uniform float kraft; void main(){ vec3 r=normalize(vR); vec2 q=vec2(atan(-r.z,r.x)/6.28319+.5,asin(r.y)/3.14159+.5); vec3 c=textureLod(bild,q,0.).rgb; gl_FragColor=vec4(max(c-.006,0.)*.17*kraft,1.); }`;

/* ---------- Sonne: Korona und Strahlungsausbruch auf einer Fläche, die zur Kamera zeigt ---------- */
export const KORONA_E = `uniform vec3 mitte; uniform float gross; varying vec2 vQ; varying vec3 vR, vO; void main(){ vQ=position.xy*2.; vec3 z=normalize(cameraPosition-mitte), x=normalize(cross(vec3(0.,1.,0.),z)), y=cross(z,x); vR=x; vO=y; gl_Position=projectionMatrix*viewMatrix*vec4(mitte+(x*position.x+y*position.y)*2.*gross,1.); }`;
export const KORONA_F = RAUSCH + `uniform float zeit, kraft, blitz; uniform vec2 herd; varying vec2 vQ; varying vec3 vR, vO;
void main(){ float r=length(vQ)*3.4; vec2 e=vQ/max(length(vQ),1e-4); float d=max(r-1.,0.), n=n2(e*3.1+4.)*.6+n2(e*5.+vec2(zeit*.02,9.))*.4, aequator=1.+.9*pow(abs(e.x),3.);
  float a=(exp(-d*6.)*.62+exp(-d*2.1)*.22*(.55+.9*n)*mix(1.,aequator,.4))*smoothstep(3.4,1.2,r)*smoothstep(.985,1.03,r);
  vec3 c=mix(vec3(1.,.5,.16),vec3(1.,.82,.6),smoothstep(0.,.6,d)); float b=length(vQ*3.4-herd); vec3 f=c*a*kraft+blitz*vec3(1.,.86,.7)*(exp(-b*b*30.)*6.+exp(-b*5.)*1.1+exp(-abs(vQ.y*3.4-herd.y)*42.)*exp(-abs(vQ.x*3.4-herd.x)*1.6)*.6);
  gl_FragColor=vec4(f,1.); }`;

/* ---------- Vollbild ---------- */
export const VOLL_E = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy*2.,0.,1.); }`;
const STRAHL = `varying vec2 vUv; uniform vec3 kam; uniform mat4 inv; vec3 blick(){ vec4 q=inv*vec4(vUv*2.-1.,1.,1.); return normalize(q.xyz/q.w-kam); }
vec2 kugel(vec3 o,vec3 d,float r){ float b=dot(o,d), q=b*b-dot(o,o)+r*r; if(q<0.) return vec2(1e9,-1e9); q=sqrt(q); return vec2(-b-q,-b+q); }`;

/* Sonnenwolke: verdrillter Schlauch aus Magnetfeld und Gas, dessen Enden noch an der Sonne hängen, davor die Stoßfront.
   h = Abstand von der Sonnenmitte, hoch = Vorderkante. Form angelehnt an das „graduated cylindrical shell“ von Thernisien */
export const WOLKE_F = STRAHL + RAUSCH + `uniform vec3 mitte; uniform mat3 dreh; uniform float hoch, zeit, kraft, rs, jitter; uniform vec2 grenze;
void main(){ vec3 d=blick(), o=(kam-mitte); vec2 t=kugel(o,d,hoch*1.16), s=kugel(o,d,rs); t.x=max(t.x,0.); if(t.y<=t.x) discard; if(s.x>0.&&s.x<1e8) t.y=min(t.y,s.x); { vec2 e=kugel(kam,d,1.); if(e.x>0.&&e.x<1e8) t.y=min(t.y,e.x); } if(t.y<=t.x) discard;
  float dt=(t.y-t.x)/float(STUFEN), x=t.x+dt*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))+jitter); vec3 f=vec3(0.); float durch=1.; float gross=hoch/26.;
  for(int i=0;i<STUFEN;i++,x+=dt){ vec3 e=kam+d*x, p=dreh*(o+d*x); float r=length(p); if(r<rs*.98||p.x<=0.||r>hoch*1.12) continue;
    /* innerhalb des Magnetfelds ist nichts von der Wolke, davor staut sie sich */
    float re=length(e), aussen=re/(grenze.x*pow(2./(1.+max(e.x/re,-.97)),grenze.y)); if(aussen<1.) continue; float stau=smoothstep(1.,1.08,aussen)*(1.+2.2*exp(-(aussen-1.)*5.)*smoothstep(-6.,2.,e.x));
    float w=atan(p.y,p.x), q=p.z/r, br=.62, ac=cos(clamp(w/br,-1.,1.)*1.5708); float achse=mix(rs*.9,hoch*.80,pow(max(ac,0.),.55)); float a=.2*achse+.6;   // Schlauchachse und Dicke
    vec2 u=vec2(r-achse,p.z*1.0)/a; float l=length(u); float n=wolke(vec3(p*.42/gross)+vec3(-zeit*.12,0.,3.));
    /* Schlauch mit Verdrillung */
    float dreher=atan(u.y,u.x)+w*7.+n*2.4-zeit*.25, faden=pow(.5+.5*sin(dreher*3.),3.)*.8+pow(.5+.5*sin(dreher*7.+n*5.),5.)*.6;
    float rohr=smoothstep(1.25,.75,l)*(.16+faden*smoothstep(.25,.95,l))*(.15+2.6*pow(1.-abs(2.*n-1.),4.)*n)*step(abs(w),br*1.02);
    /* helle Vorderkante aus aufgesammeltem Gas, dahinter Hohlraum und heller Kern */
    float bl=length(vec2(w/.72,q/.44)), kante=hoch*(1.-.16*bl*bl), dv=(r-kante)/(hoch*.035); float hut=exp(-dv*dv)*smoothstep(1.15,.55,bl)*(.12+3.4*pow(1.-abs(2.*n-1.),5.)*n);
    float rauch=smoothstep(kante,kante-hoch*.05,r)*smoothstep(hoch*.42,hoch*.9,r)*smoothstep(1.15,.7,bl)*n*n*.18;
    float kern=exp(-pow(length(vec3(r-hoch*.5,w*r*1.1,p.z*1.1))/(hoch*.1),2.))*(.25+2.*n*n);
    vec3 c=rohr*vec3(1.,.42,.12)*1.1+hut*vec3(1.,.74,.45)*1.15+rauch*vec3(1.,.4,.16)+kern*vec3(1.,.3,.12)*1.2; float di=(rohr*.5+hut*.45+rauch*.3+kern*.8);
    float nahe=(smoothstep(rs,rs*1.25,r)*.75+.25)*stau; f+=durch*c*nahe*dt/gross*.07; durch*=exp(-di*dt/gross*.05); }
  gl_FragColor=vec4(f*kraft,1.); }`;

/* ---------- Polarlicht ----------
   Muster: Karte über Ortszeit (x) und Abstand vom magnetischen Pol (y, 5° bis 45°). r = Vorhänge, g = gleichmäßiger Schein, b = Streifung */
export const MUSTER_F = `varying vec2 vUv; ` + RAUSCH + `uniform float oval[21]; uniform float zeit, staerke, schub, sturm;
float rd(int i,float t){ float g=.2617994; return oval[i]+oval[i+1]*cos(g*(t+oval[i+2]))+oval[i+3]*cos(g*(2.*t+oval[i+4]))+oval[i+5]*cos(g*(3.*t+oval[i+6])); }
float ring(float x,float n){ return n1(x*n); }
void main(){ float mlt=vUv.x*24., th=5.+vUv.y*40., tag=smoothstep(4.5,9.,mlt)*smoothstep(20.5,16.,mlt); vec2 e=vec2(cos(vUv.x*6.28319),sin(vUv.x*6.28319));
  float dm=mod(mlt+12.,24.)-12.; /* Stunden ab Mitternacht */
  /* Falten: erst weit, dann fein verbogen, zieht am Abend nach Westen, am Morgen nach Osten */
  float zug=zeit*.05*sign(dm)*smoothstep(0.,2.,abs(dm)); vec2 b=e*9.; float f1=n3(vec3(b+zug*e.yx,zeit*.09))-.5;
  float unruhe=.55+sturm*.5+schub*.6*exp(-dm*dm*.08); float th2=th+f1*3.*unruhe, wild=smoothstep(.3,.75,n3(vec3(e*4.+zug*.4,zeit*.06+9.)));
  float p=rd(0,mlt), a=rd(7,mlt), di=rd(14,mlt); p-=schub*1.8*exp(-dm*dm*.12); float vor=0., hell=0.;
  /* drei lange Vorhänge mit weichen Falten */
  for(int i=0;i<3;i++){ float k=float(i), m=mix(p,a,(k+.4)/3.), q=th2-m-(n3(vec3(e*(4.+k),k*7.+zeit*.05))-.5)*2.6-(n3(vec3(e*(11.+k*3.)+zug,zeit*.14+k*5.3))-.5)*(.7+1.3*wild)*unruhe-(n3(vec3(e*(34.+k*7.)+zug*2.,zeit*.3+k*3.1))-.5)*.55*unruhe; float s=n3(vec3(e*(4.+k*1.7),zeit*.09+k*13.)); s=smoothstep(.2,.55,s); float br=.2+.05*k; vor+=exp(-abs(q)/br)*s*1.25; }
  float nacht=mix(1.,.16,tag)*(1.+1.5*exp(-pow((dm+.8)/3.2,2.)))*.6; float strahlen=n3(vec3(e*150.,zeit*.9))*.6+n3(vec3(e*310.,zeit*1.7+3.))*.4;
  float schein=smoothstep(p-1.,p+1.2,th)*smoothstep(di+.6,a-.4,th)*(.5+.5*n3(vec3(e*11.,zeit*.13)));
  /* pulsierende Flecken am Morgen */
  float fleck=smoothstep(.55,.8,n3(vec3(e*46.+zug*3.,th*1.1)))*(.5+.5*sin(zeit*2.2+n2(e*9.)*20.))*smoothstep(a-2.,a+1.,th)*smoothstep(di+1.,di-1.,th)*smoothstep(.5,3.,dm)*smoothstep(9.,6.,dm);
  float st=staerke*(.55+.75*schub); gl_FragColor=vec4(vor*nacht*st*1.55*(.1+2.2*strahlen*strahlen*1.6),(schein*.05*nacht+fleck*.12)*staerke,strahlen,1.); }`;
/* Durch die leuchtende Luft: je Schritt Höhe, Lage am Boden der Feldlinie (Dipol: sin²θ/r bleibt gleich) und Farbe nach Höhe.
   ueber = Überhöhung, damit man die 100 bis 400 km dünne Schicht auch von weitem sieht */
export const LICHT_F = STRAHL + `uniform sampler2D muster; uniform vec3 pol, mittag, abend; uniform float ueber, kraft, rot, jitter, rauh, welche;
const float KM=1./6371.;
vec2 karte(vec3 p, float r, float h){ float c=abs(dot(p,pol))/r, s2=clamp((1.-c*c)*(1.+110.*KM)/(1.+h*KM),0.,1.), th=degrees(asin(sqrt(s2))); return vec2(fract(atan(dot(p,abend),dot(p,mittag))/6.283185+.5),(th-5.)/40.); }
void main(){ vec3 d=blick(); float oben=1.+420.*KM*ueber, unten=1.+92.*KM*ueber; vec2 t=kugel(kam,d,oben), e=kugel(kam,d,1.), u=kugel(kam,d,unten); if(t.y<0.) discard; float a=max(t.x,0.), b=t.y; bool boden=e.x>0.&&e.x<1e8; if(boden) b=min(b,max(u.x,0.)); if(b<=a) discard;
  float dt=(b-a)/float(STUFEN), j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))+jitter), x=a+dt*j; vec3 f=vec3(0.);
  for(int i=0;i<STUFEN;i++,x+=dt){ vec3 p=kam+d*x; float r=length(p), h=(r-1.)/KM/ueber; if(h<90.||h>420.) continue; vec2 q=karte(p,r,h); if(q.y<0.||q.y>1.) continue;
    float quer=length(d-p*(dot(d,p)/(r*r)))*dt; float lod=clamp(log2(quer*57.3/40.*512.*rauh+1e-3),0.,5.); vec4 m=textureLod(muster,q,lod); if(m.r+m.g<.002) continue;
    float gr=smoothstep(92.,112.,h)*exp(-max(h-112.,0.)/(18.+62.*m.b*m.b)), ro=smoothstep(170.,250.,h)*exp(-max(h-250.,0.)/75.), un=smoothstep(90.,97.,h)*exp(-max(h-99.,0.)/7.5), bl=smoothstep(105.,170.,h)*exp(-max(h-170.,0.)/90.);
    /* starke Strahlen reichen höher und tiefer */
    float st=m.r; vec3 c=vec3(.10,1.,.34)*gr*(st+m.g)+vec3(1.,.07,.10)*ro*(st*.075+m.g*.3)*rot+vec3(.95,.22,.85)*un*st*st*.34+vec3(.30,.18,1.)*bl*st*.10*rot; f+=c*dt; }
  f*=26./ueber*kraft; f=f/(1.+max(max(f.r,f.g),f.b)*.16);
  if(boden){ vec3 p=kam+d*e.x; vec2 q=karte(p,1.,110.); if(q.y>0.&&q.y<1.){ vec4 m=textureLod(muster,q,5.); f+=vec3(.06,.62,.24)*(m.r+m.g)*.045*kraft*smoothstep(.0,.35,dot(normalize(kam-p),p)); } }
  gl_FragColor=vec4(f,1.); }`;

/* ---------- Nachbearbeitung: Überstrahlen und Ausgabe ---------- */
export const KLEINER_F = `varying vec2 vUv; uniform sampler2D bild; uniform vec2 px; uniform float ab; void main(){ vec3 c=(texture2D(bild,vUv+px*vec2(-.5,-.5)).rgb+texture2D(bild,vUv+px*vec2(.5,-.5)).rgb+texture2D(bild,vUv+px*vec2(-.5,.5)).rgb+texture2D(bild,vUv+px*vec2(.5,.5)).rgb)*.25; float m=max(c.r,max(c.g,c.b)); c*=mix(1.,smoothstep(.12,.9,m),ab); gl_FragColor=vec4(min(c,vec3(12.)),1.); }`;
export const GROSSER_F = `varying vec2 vUv; uniform sampler2D bild; uniform vec2 px; uniform float an; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) c+=texture2D(bild,vUv+px*vec2(x,y)).rgb*(2.-abs(float(x)))*(2.-abs(float(y)))/16.; gl_FragColor=vec4(c*an,1.); }`;
export const AUSGABE_F = `varying vec2 vUv; uniform sampler2D bild, licht, schein; uniform float zeit, glanz;
float h(vec2 p){ return fract(52.9829*fract(dot(p,vec2(.06711056,.00583715)))); }
/* vier Nachbarn mitteln: glättet das Korn der Volumen */
vec3 weichesLicht(){ vec2 e=.9/vec2(textureSize(licht,0)); return (texture2D(licht,vUv+e*vec2(.5,1.)).rgb+texture2D(licht,vUv+e*vec2(-1.,.5)).rgb+texture2D(licht,vUv+e*vec2(-.5,-1.)).rgb+texture2D(licht,vUv+e*vec2(1.,-.5)).rgb)*.25; }
void main(){ vec3 c=texture2D(bild,vUv).rgb+weichesLicht()+texture2D(schein,vUv).rgb*glanz; float m=max(c.r,max(c.g,c.b)), z=m<.7?m:.7+.3*(1.-exp(-(m-.7)/.45)); c*=z/max(m,1e-5); c=mix(c,vec3(z),smoothstep(1.2,6.,m)*.6);   // sehr Helles wird weiß
  vec2 q=vUv-.5; c*=1.-dot(q,q)*.35; c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.); }`;
